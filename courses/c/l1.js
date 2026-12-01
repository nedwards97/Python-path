/* generated from course-src/c/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Functions and arrays",
"blurb": "Breaking programs into functions with prototypes, scope, lifetime and static, recursion, arrays and how they're passed to functions, strings as character arrays, 2D arrays, the math library and random numbers, and splitting code across header and source files, ending with a weekly sales report.",
"lessons": [
{
"t": "Writing functions",
"m": 14,
"b": "<p>A <strong>function</strong> packages a task under a name:</p>\n<pre><code>int line_total(int unit_cents, int qty) {   // return type, name, parameters\n    return unit_cents * qty;\n}\n\nvoid print_money(int cents) {                // void: returns nothing\n    printf(\"$%d.%02d\\n\", cents / 100, cents % 100);\n}</code></pre>\n<ul><li>C reads files top to bottom: a function must be <strong>declared</strong> before it's called. Either define it above <code>main</code>, or put a <strong>prototype</strong> (<code>int line_total(int unit_cents, int qty);</code>) near the top.</li><li>Arguments are <strong>passed by value</strong>: the function receives copies, so changing a parameter doesn't change the caller's variable. (Level 2's pointers are how a function changes the caller's data.)</li><li>A function with no parameters is declared <code>(void)</code> in C; empty <code>()</code> means \"unspecified parameters\" in older C.</li><li>Small functions with clear names make code read like a description of what it does.</li></ul>",
"ex": "#include <stdio.h>\n\nint line_total(int unit_cents, int qty);\nvoid print_money(const char *label, int cents);\n\nint main(void) {\n    int subtotal = line_total(449, 2) + line_total(389, 1);\n    print_money(\"Subtotal\", subtotal);\n    print_money(\"Tax\", subtotal * 725 / 10000);\n    return 0;\n}\n\nint line_total(int unit_cents, int qty) {\n    return unit_cents * qty;\n}\n\nvoid print_money(const char *label, int cents) {\n    printf(\"%-9s $%d.%02d\\n\", label, cents / 100, cents % 100);\n}",
"task": "<p>Write <code>int max3(int a, int b, int c)</code>, <code>int clamp(int x, int lo, int hi)</code> and <code>void bar(int n)</code> (prints n <code>#</code> characters then a newline). Declare prototypes above <code>main</code> and define the functions below it. The demo should print <code>9 0 10</code> and then bars of 3 and 5.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%d %d %d\\n\", max3(4, 9, 2), clamp(-5, 0, 10), clamp(42, 0, 10));\n    bar(3);\n    bar(5);\n    return 0;\n}",
"ck": "assert(/int\\s+max3\\s*\\(\\s*int\\s+a\\s*,\\s*int\\s+b\\s*,\\s*int\\s+c\\s*\\)\\s*;/.test(code), \"Add a prototype for max3 above main.\");\nassert(/void\\s+bar\\s*\\(\\s*int\\s+n\\s*\\)\\s*\\{/.test(code), \"Define void bar(int n).\");\nassert(code.indexOf(\"int main\") < code.search(/int\\s+max3\\s*\\([^)]*\\)\\s*\\{/), \"Define the functions below main (with prototypes above).\");\nassert(out.trim() === \"9 0 10\\n###\\n#####\", \"Print 9 0 10, then ### and #####.\");",
"h": "int clamp(int x, int lo, int hi) { if (x < lo) return lo; if (x > hi) return hi; return x; }",
"s": "#include <stdio.h>\n\nint max3(int a, int b, int c);\nint clamp(int x, int lo, int hi);\nvoid bar(int n);\n\nint main(void) {\n    printf(\"%d %d %d\\n\", max3(4, 9, 2), clamp(-5, 0, 10), clamp(42, 0, 10));\n    bar(3);\n    bar(5);\n    return 0;\n}\n\nint max3(int a, int b, int c) {\n    int m = a;\n    if (b > m) m = b;\n    if (c > m) m = c;\n    return m;\n}\n\nint clamp(int x, int lo, int hi) {\n    if (x < lo) return lo;\n    if (x > hi) return hi;\n    return x;\n}\n\nvoid bar(int n) {\n    for (int i = 0; i < n; i++) putchar('#');\n    putchar('\\n');\n}",
"deeper": "<p>Calling a function you haven't declared used to be allowed (an \"implicit declaration\" assumed to return int); since C99 it's an error in principle, and modern compilers reject or warn loudly. This course compiles with <code>-Werror=implicit-function-declaration</code> so you see it immediately.</p>\n<p>Each call creates a <strong>stack frame</strong> holding the parameters and local variables; returning discards it. Level 3 explains the stack in detail.</p>\n<p><code>putchar(c)</code> prints one character, cheaper than <code>printf(\"%c\", c)</code>.</p>",
"terms": [
[
"function",
"A named, reusable block of code."
],
[
"prototype",
"A declaration of a function's name, return type and parameters."
],
[
"pass by value",
"The function gets copies of the arguments."
],
[
"void",
"No return value, or no parameters in (void)."
]
],
"mistakes": [
"Calling a function before declaring it.",
"Expecting a function to change the caller's variable.",
"Forgetting to return a value from a non-void function."
],
"recap": [
"type name(params) { ... return value; }",
"Prototypes before use.",
"Arguments are copies.",
"(void) for no parameters."
],
"qs": [
{
"q": "What's printed?",
"w": "bump changed its own copy.",
"p": 1,
"c": "#include <stdio.h>\nvoid bump(int n) { n++; }\nint main(void) {\n    int x = 5;\n    bump(x);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"a": "5"
},
{
"q": "What's printed?",
"w": "16 + 9.",
"p": 1,
"c": "#include <stdio.h>\nint sq(int n) { return n * n; }\nint main(void) {\n    printf(\"%d\\n\", sq(sq(2)) + sq(3));\n    return 0;\n}",
"a": "25"
},
{
"q": "What is a prototype?",
"w": "int f(int);",
"o": [
"A declaration of a function's signature before its definition",
"A first draft of a function",
"A function with no body that can't be called"
],
"a": 0
},
{
"q": "What does a void return type mean?",
"w": "Nothing to return.",
"o": [
"The function returns no value",
"The function returns 0",
"The function can return anything"
],
"a": 0
},
{
"q": "Which keyword sends a value back to the caller?",
"w": "Ends the function.",
"a": "return"
},
{
"q": "How do you declare a C function that takes no parameters?",
"w": "Empty () means unspecified in older C.",
"o": [
"int f(void);",
"int f(none);",
"int f(null);"
],
"a": 0
}
],
"exOut": "Subtotal  $12.87\nTax       $0.93"
},
{
"t": "Scope, lifetime and static",
"m": 12,
"b": "<p><strong>Scope</strong> is where a name is visible; <strong>lifetime</strong> is how long the variable exists.</p>\n<ul><li><strong>Local</strong> variables live inside a block <code>{ }</code>: created when the block starts, destroyed when it ends. Inner blocks can <em>shadow</em> outer names (confusing; avoid).</li><li><strong>Global</strong> (file-scope) variables are visible to every function after their declaration and live for the whole program. They're initialised to 0 automatically. Use sparingly: any function can change them.</li><li>A <code>static</code> local variable keeps its value between calls: it lives for the whole program but is visible only inside its function.</li><li><code>static</code> on a global variable or function limits it to the current file (internal linkage), the C way to make things private.</li></ul>",
"ex": "#include <stdio.h>\n\nint orders_today = 0;          /* global: whole program */\n\nstatic int next_ticket(void) { /* static function: private to this file */\n    static int ticket = 100;   /* initialised once, kept between calls */\n    return ticket++;\n}\n\nvoid place_order(const char *item) {\n    int local_count = 0;       /* recreated every call */\n    local_count++;\n    orders_today++;\n    printf(\"ticket %d: %s (local %d, total %d)\\n\", next_ticket(), item, local_count, orders_today);\n}\n\nint main(void) {\n    place_order(\"latte\");\n    place_order(\"bagel\");\n    place_order(\"tea\");\n    int x = 1;\n    {\n        int x = 2;             /* shadows the outer x */\n        printf(\"inner x = %d\\n\", x);\n    }\n    printf(\"outer x = %d\\n\", x);\n    return 0;\n}",
"task": "<p>Write <code>int running_total(int add)</code> that keeps a <code>static</code> total, adds <code>add</code> to it and returns the new total, and <code>int calls(void)</code> that returns how many times it has been called (also with a static counter). Call <code>running_total</code> with 450, 1200 and 375, printing each result, then print <code>calls(); calls(); calls()</code>'s last value. Expected: <code>450</code>, <code>1650</code>, <code>2025</code>, <code>3</code>. Use no global variables.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert((code.match(/static\\s+int\\s+\\w+\\s*=?/g) || []).length >= 2, \"Use static local variables in both functions.\");\nconst beforeMain = code.slice(0, code.indexOf(\"int main\"));\nassert(!/^\\s*(int|long|double)\\s+\\w+\\s*(=[^;]*)?;\\s*$/m.test(beforeMain.replace(/\\{[\\s\\S]*?\\}/g, \"\")), \"Don't use global variables.\");\nassert(out.trim() === \"450\\n1650\\n2025\\n3\", \"Print 450, 1650, 2025 and 3.\");",
"h": "int running_total(int add) { static int total = 0; total += add; return total; }",
"s": "#include <stdio.h>\n\nint running_total(int add) {\n    static int total = 0;\n    total += add;\n    return total;\n}\n\nint calls(void) {\n    static int n = 0;\n    return ++n;\n}\n\nint main(void) {\n    printf(\"%d\\n\", running_total(450));\n    printf(\"%d\\n\", running_total(1200));\n    printf(\"%d\\n\", running_total(375));\n    calls();\n    calls();\n    printf(\"%d\\n\", calls());\n    return 0;\n}",
"deeper": "<p>Globals and statics live in the program's data segment (or the zero-initialised \"BSS\" segment), not on the stack. That's why they survive between calls and start at 0.</p>\n<p>Static locals make a function remember things, which also makes it harder to test and unsafe to call from multiple threads at once. <code>strtok</code> (Level 4) is a famous library example of this problem.</p>\n<p>The word <code>static</code> has two unrelated meanings in C (lifetime for locals, visibility for file-level names), a well-known wart of the language.</p>",
"terms": [
[
"scope",
"The region of code where a name is visible."
],
[
"lifetime",
"How long a variable exists in memory."
],
[
"global variable",
"A variable declared outside any function."
],
[
"static local",
"A local variable that keeps its value between calls."
],
[
"internal linkage",
"Visible only within one source file (static at file level)."
]
],
"mistakes": [
"Using globals to pass data between functions.",
"Shadowing a variable and changing the wrong one.",
"Expecting a normal local to remember its value."
],
"recap": [
"Locals live in their block.",
"Globals live forever and start at 0.",
"static local: remembered between calls.",
"static global/function: private to the file."
],
"qs": [
{
"q": "What's printed?",
"w": "The static keeps counting.",
"p": 1,
"c": "#include <stdio.h>\nint count(void) { static int n = 0; return ++n; }\nint main(void) {\n    count(); count();\n    printf(\"%d\\n\", count());\n    return 0;\n}",
"a": "3"
},
{
"q": "What's printed?",
"w": "A fresh n each call.",
"p": 1,
"c": "#include <stdio.h>\nint count(void) { int n = 0; return ++n; }\nint main(void) {\n    count(); count();\n    printf(\"%d\\n\", count());\n    return 0;\n}",
"a": "1"
},
{
"q": "What's the initial value of a global int with no initialiser?",
"w": "Globals and statics are zeroed.",
"a": "0"
},
{
"q": "What does static on a top-level function do?",
"w": "Internal linkage.",
"o": [
"Makes it visible only within that source file",
"Makes it run once",
"Makes it faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The local shadows the global.",
"p": 1,
"c": "#include <stdio.h>\nint x = 10;\nint main(void) {\n    int x = 3;\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"a": "3"
},
{
"q": "Why are global variables discouraged?",
"w": "Hidden coupling.",
"o": [
"Any function can change them, making bugs hard to trace",
"They're slower",
"They can't be initialised"
],
"a": 0
}
],
"exOut": "ticket 100: latte (local 1, total 1)\nticket 101: bagel (local 1, total 2)\nticket 102: tea (local 1, total 3)\ninner x = 2\nouter x = 1"
},
{
"t": "Recursion",
"m": 12,
"b": "<p>A <strong>recursive</strong> function calls itself on a smaller version of the problem. Every recursive function needs a <strong>base case</strong> that stops, and a <strong>recursive case</strong> that moves toward it:</p>\n<pre><code>long factorial(int n) {\n    if (n &lt;= 1) return 1;          // base case\n    return n * factorial(n - 1);   // recursive case\n}</code></pre>\n<ul><li>Each call gets its own stack frame; too many nested calls cause a <strong>stack overflow</strong> crash (typically after tens of thousands of levels).</li><li>Recursion shines for naturally recursive structures: trees, nested folders, divide-and-conquer algorithms like merge sort and binary search.</li><li>Simple recursions (factorial, sum) are usually clearer and safer as loops in C.</li><li>Naive recursion can repeat work exponentially (Fibonacci); caching results fixes it.</li></ul>",
"ex": "#include <stdio.h>\n\nlong factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nint digit_sum(int n) {\n    if (n < 10) return n;\n    return n % 10 + digit_sum(n / 10);\n}\n\nvoid countdown(int n) {\n    if (n == 0) {\n        printf(\"go!\\n\");\n        return;\n    }\n    printf(\"%d... \", n);\n    countdown(n - 1);\n}\n\nint main(void) {\n    printf(\"10! = %ld\\n\", factorial(10));\n    printf(\"digit sum of 98765 = %d\\n\", digit_sum(98765));\n    countdown(3);\n    return 0;\n}",
"task": "<p>Write recursive functions <code>long power(long base, int exp)</code> (base case exp 0; use the trick: if exp is even, compute <code>power(base, exp / 2)</code> once and square it), <code>int gcd(int a, int b)</code> (Euclid: <code>gcd(a, b) = gcd(b, a % b)</code>, base case b == 0) and <code>void binary(int n)</code> that prints n in binary (recurse on <code>n / 2</code> first, then print <code>n % 2</code>). Expected: <code>1024 59049</code>, <code>gcd 6</code>, <code>binary 101101</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%ld %ld\\n\", power(2, 10), power(3, 10));\n    printf(\"gcd %d\\n\", gcd(84, 18));\n    printf(\"binary \");\n    binary(45);\n    printf(\"\\n\");\n    return 0;\n}",
"ck": "assert(/power\\s*\\([^)]*exp\\s*\\/\\s*2\\s*\\)/.test(code), \"Use power(base, exp / 2) for the even case.\");\nassert(/gcd\\s*\\(\\s*b\\s*,\\s*a\\s*%\\s*b\\s*\\)/.test(code), \"Recurse with gcd(b, a % b).\");\nassert(/binary\\s*\\(\\s*n\\s*\\/\\s*2\\s*\\)/.test(code), \"Recurse with binary(n / 2).\");\nassert(out.trim() === \"1024 59049\\ngcd 6\\nbinary 101101\", \"Check the three lines.\");",
"h": "void binary(int n) { if (n >= 2) binary(n / 2); printf(\"%d\", n % 2); }",
"s": "#include <stdio.h>\n\nlong power(long base, int exp) {\n    if (exp == 0) return 1;\n    if (exp % 2 == 0) {\n        long half = power(base, exp / 2);\n        return half * half;\n    }\n    return base * power(base, exp - 1);\n}\n\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nvoid binary(int n) {\n    if (n >= 2) binary(n / 2);\n    printf(\"%d\", n % 2);\n}\n\nint main(void) {\n    printf(\"%ld %ld\\n\", power(2, 10), power(3, 10));\n    printf(\"gcd %d\\n\", gcd(84, 18));\n    printf(\"binary \");\n    binary(45);\n    printf(\"\\n\");\n    return 0;\n}",
"deeper": "<p>Squaring the half (fast exponentiation) needs about log<sub>2</sub>(exp) calls instead of exp: power(3, 1000000) takes about 30 steps. The same idea, done modulo a number, powers RSA encryption.</p>\n<p>Euclid's algorithm (around 300 BC) is one of the oldest algorithms still in daily use. It's tail-recursive: the recursive call is the last thing done, so optimising compilers (at -O2) turn it into a loop, though the C standard doesn't guarantee that.</p>\n<p>Printing binary by recursing first, then printing, reverses the order of the remainders naturally; doing it with a loop would need an array.</p>",
"terms": [
[
"recursion",
"A function calling itself."
],
[
"base case",
"The condition where recursion stops."
],
[
"stack overflow",
"A crash from too many nested calls."
],
[
"tail call",
"A recursive call that is the function's final action."
]
],
"mistakes": [
"No base case (infinite recursion, then a crash).",
"A recursive case that doesn't shrink the problem.",
"Exponential recursion like naive Fibonacci on big inputs."
],
"recap": [
"Base case + recursive case.",
"Each call has its own frame.",
"Great for trees and divide-and-conquer.",
"Prefer loops for simple linear recursion in C."
],
"qs": [
{
"q": "What's printed?",
"w": "5 + 4 + 3 + 2 + 1.",
"p": 1,
"c": "#include <stdio.h>\nint f(int n) { return n == 0 ? 0 : n + f(n - 1); }\nint main(void) {\n    printf(\"%d\\n\", f(5));\n    return 0;\n}",
"a": "15"
},
{
"q": "What's printed?",
"w": "Printing after the recursive call reverses the order.",
"p": 1,
"c": "#include <stdio.h>\nvoid p(int n) { if (n == 0) return; p(n - 1); printf(\"%d\", n); }\nint main(void) {\n    p(4);\n    printf(\"\\n\");\n    return 0;\n}",
"a": "1234"
},
{
"q": "What happens with infinite recursion?",
"w": "Each call uses stack space.",
"o": [
"A stack overflow crash",
"An infinite loop that runs forever harmlessly",
"A compile error"
],
"a": 0
},
{
"q": "What's gcd(12, 18)?",
"w": "The largest common divisor.",
"a": "6"
},
{
"q": "Roughly how many calls does fast exponentiation make for exp = 1024?",
"w": "log2(1024) = 10, plus one.",
"o": [
"About 11",
"About 1024",
"About 512"
],
"a": 0
},
{
"q": "What must every recursive function have?",
"w": "Otherwise it never stops.",
"a": [
"a base case",
"base case"
]
}
],
"exOut": "10! = 3628800\ndigit sum of 98765 = 35\n3... 2... 1... go!"
},
{
"t": "Arrays",
"m": 14,
"b": "<p>An <strong>array</strong> is a fixed-size row of elements of one type, stored next to each other in memory:</p>\n<pre><code>int sales[7] = {12, 15, 9, 20, 18, 25, 30};\ndouble prices[] = {4.49, 3.89, 7.99};      // size inferred: 3\nint zeros[100] = {0};                       // all elements 0\nsales[0] = 14;                              // indexes run 0 .. size-1\nsize_t n = sizeof(sales) / sizeof(sales[0]);   // number of elements: 7</code></pre>\n<ul><li>C does <strong>no bounds checking</strong>: <code>sales[7]</code> or <code>sales[-1]</code> reads or writes whatever memory is there. That's undefined behaviour and the root of countless security holes (\"buffer overflows\").</li><li>The size must be known when the array is created and can't change. (Level 3's <code>malloc</code> gives resizable storage.)</li><li>Arrays can't be assigned or compared with <code>=</code>/<code>==</code>; copy element by element (or with <code>memcpy</code>).</li><li><code>sizeof(arr) / sizeof(arr[0])</code> only works where the array itself is visible, not inside a function it was passed to (next lesson).</li></ul>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    int sales[] = {12, 15, 9, 20, 18, 25, 30};\n    size_t n = sizeof(sales) / sizeof(sales[0]);\n    int total = 0, best = 0;\n    for (size_t i = 0; i < n; i++) {\n        total += sales[i];\n        if (sales[i] > sales[best]) best = (int) i;\n    }\n    printf(\"%zu days, total %d, average %.2f, best day %d (%d)\\n\", n, total, (double) total / n, best + 1, sales[best]);\n\n    int copy[7];\n    for (size_t i = 0; i < n; i++) copy[i] = sales[i];\n    copy[0] = 0;\n    printf(\"original[0] = %d, copy[0] = %d\\n\", sales[0], copy[0]);\n\n    int counts[5] = {0};\n    int ratings[] = {5, 3, 4, 5, 2, 5, 4};\n    for (size_t i = 0; i < sizeof(ratings) / sizeof(ratings[0]); i++) counts[ratings[i] - 1]++;\n    for (int s = 0; s < 5; s++) printf(\"%d stars: %d\\n\", s + 1, counts[s]);\n    return 0;\n}",
"task": "<p>Given hourly order counts for a 12-hour shift, compute with loops: the total; the busiest hour (1-based); the longest run of consecutive hours with at least 10 orders; and a reversed copy stored in a second array. Print <code>total 111</code>, <code>busiest hour 7</code>, <code>longest busy run 4</code> and <code>reversed: 4 6 13 10 12 16 9 14 11 8 5 3</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int orders[] = {3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4};\n    size_t n = sizeof(orders) / sizeof(orders[0]);\n\n    return 0;\n}",
"ck": "assert(/for\\s*\\(/.test(code), \"Use loops.\");\nassert(/int\\s+\\w+\\s*\\[\\s*(12|n)?\\s*\\]/.test(code.replace(/int\\s+orders\\s*\\[\\s*\\]/, \"\")), \"Store the reversed copy in a second array.\");\nconst L = out.trim().split(\"\\n\");\nassert(L[0] === \"total 111\", \"First line: total 111.\");\nassert(L[1] === \"busiest hour 7\", \"Second line: busiest hour 7.\");\nassert(L[2] === \"longest busy run 4\", \"Third line: longest busy run 4 (hours 7 to 10).\");\nassert(L[3] === \"reversed: 4 6 13 10 12 16 9 14 11 8 5 3\", \"Fourth line: reversed: 4 6 13 10 12 16 9 14 11 8 5 3\");",
"h": "Run: if (orders[i] >= 10) { run++; if (run > longest) longest = run; } else run = 0;",
"s": "#include <stdio.h>\n\nint main(void) {\n    int orders[] = {3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4};\n    size_t n = sizeof(orders) / sizeof(orders[0]);\n    int total = 0, busiest = 0, run = 0, longest = 0;\n    int reversed[12];\n    for (size_t i = 0; i < n; i++) {\n        total += orders[i];\n        if (orders[i] > orders[busiest]) busiest = (int) i;\n        if (orders[i] >= 10) {\n            run++;\n            if (run > longest) longest = run;\n        } else {\n            run = 0;\n        }\n        reversed[n - 1 - i] = orders[i];\n    }\n    printf(\"total %d\\n\", total);\n    printf(\"busiest hour %d\\n\", busiest + 1);\n    printf(\"longest busy run %d\\n\", longest);\n    printf(\"reversed:\");\n    for (size_t i = 0; i < n; i++) printf(\" %d\", reversed[i]);\n    printf(\"\\n\");\n    return 0;\n}",
"deeper": "<p>Arrays are contiguous: element i lives at the start address plus <code>i * sizeof(element)</code>. That makes indexing O(1) and scanning very cache-friendly, which is why arrays are the fastest general data structure on real hardware.</p>\n<p>The 1988 Morris worm, Heartbleed (2014) and many modern exploits trace back to out-of-bounds memory access in C. Compile with <code>-fsanitize=address</code> while learning: it turns silent out-of-bounds bugs into immediate, clear crashes.</p>\n<p>C99 added variable-length arrays (<code>int a[n];</code> with n known only at run time). They're optional since C11 and risky (a large n overflows the stack); prefer <code>malloc</code>.</p>",
"terms": [
[
"array",
"A fixed-size sequence of same-typed elements in contiguous memory."
],
[
"index",
"An element's position, starting at 0."
],
[
"bounds checking",
"Verifying an index is valid (C doesn't)."
],
[
"buffer overflow",
"Writing past the end of an array."
],
[
"contiguous",
"Stored side by side in memory."
]
],
"mistakes": [
"Indexing from 1 or going one past the end.",
"Assuming C will catch out-of-range indexes.",
"Using sizeof(arr)/sizeof(arr[0]) on a parameter."
],
"recap": [
"int a[N]; indexes 0..N-1.",
"{0} initialises everything to zero.",
"No bounds checking: be careful.",
"Element count via sizeof only where declared."
],
"qs": [
{
"q": "What's printed?",
"w": "Six elements; index 3 is the fourth.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {4, 8, 15, 16, 23, 42};\n    printf(\"%zu %d\\n\", sizeof(a) / sizeof(a[0]), a[3]);\n    return 0;\n}",
"a": "6 16"
},
{
"q": "What's printed?",
"w": "Missing initialisers become 0.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a[5] = {1, 2};\n    printf(\"%d %d\\n\", a[1], a[4]);\n    return 0;\n}",
"a": "2 0"
},
{
"q": "What does C do if you access a[10] in a 5-element array?",
"w": "No bounds checking.",
"o": [
"Nothing checks it: undefined behaviour",
"Throws an exception",
"Returns 0"
],
"a": 0
},
{
"q": "What's the last valid index of int a[8]?",
"w": "0 to 7.",
"a": "7"
},
{
"q": "Can you copy an array with b = a;?",
"w": "Arrays aren't assignable.",
"o": [
"No, copy element by element or with memcpy",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The minimum.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {3, 1, 4, 1, 5};\n    int m = a[0];\n    for (int i = 1; i < 5; i++) if (a[i] < m) m = a[i];\n    printf(\"%d\\n\", m);\n    return 0;\n}",
"a": "1"
}
],
"exOut": "7 days, total 129, average 18.43, best day 7 (30)\noriginal[0] = 12, copy[0] = 0\n1 stars: 0\n2 stars: 1\n3 stars: 1\n4 stars: 2\n5 stars: 3"
},
{
"t": "Arrays and functions",
"m": 12,
"b": "<p>When you pass an array to a function, C passes the <strong>address of its first element</strong>, not a copy. Two consequences:</p>\n<ul><li>The function can change the caller's array.</li><li>The function doesn't know the length: <code>sizeof</code> inside gives the size of an address (8 bytes). Always pass the length too.</li></ul>\n<pre><code>int sum(const int values[], size_t n);    // const: promises not to modify\nvoid scale(int values[], size_t n, int factor);</code></pre>\n<p>The parameter <code>int values[]</code> really means <code>int *values</code> (a pointer), which Level 2 explores. Marking read-only parameters <code>const</code> documents intent and lets the compiler catch accidental writes.</p>\n<p>Functions can't return arrays directly; they fill an array the caller provides (an \"output parameter\"), the standard C pattern.</p>",
"ex": "#include <stdio.h>\n\nint sum(const int values[], size_t n) {\n    int total = 0;\n    for (size_t i = 0; i < n; i++) total += values[i];\n    return total;\n}\n\nvoid apply_discount(int prices[], size_t n, int pct) {\n    for (size_t i = 0; i < n; i++) prices[i] = prices[i] * (100 - pct) / 100;\n}\n\nvoid size_inside(const int values[]) {\n    printf(\"inside the function sizeof gives %zu (an address)\\n\", sizeof(values));\n}\n\nint main(void) {\n    int prices[] = {1000, 2500, 499};\n    size_t n = sizeof(prices) / sizeof(prices[0]);\n    printf(\"before %d\\n\", sum(prices, n));\n    apply_discount(prices, n, 20);\n    printf(\"after %d: %d %d %d\\n\", sum(prices, n), prices[0], prices[1], prices[2]);\n    printf(\"in main sizeof gives %zu\\n\", sizeof(prices));\n    size_inside(prices);\n    return 0;\n}",
"task": "<p>Write <code>double average(const int a[], size_t n)</code>, <code>int count_above(const int a[], size_t n, int limit)</code> and <code>void running_sums(const int in[], int out[], size_t n)</code> (out[i] = in[0] + ... + in[i]). For the weekly deliveries in the starter print <code>avg 14.43</code>, <code>above 15: 3</code> and <code>running: 12 27 36 56 74 92 101</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int week[] = {12, 15, 9, 20, 18, 18, 9};\n    size_t n = sizeof(week) / sizeof(week[0]);\n    int sums[7];\n\n    return 0;\n}",
"ck": "assert(/average\\s*\\(\\s*const\\s+int\\s+\\w+\\s*\\[\\s*\\]\\s*,\\s*size_t\\s+n\\s*\\)/.test(code), \"Write double average(const int a[], size_t n).\");\nassert(/running_sums\\s*\\(\\s*const\\s+int\\s+\\w+\\s*\\[\\s*\\]\\s*,\\s*int\\s+\\w+\\s*\\[\\s*\\]\\s*,\\s*size_t\\s+n\\s*\\)/.test(code), \"Write void running_sums(const int in[], int out[], size_t n).\");\nassert(out.trim() === \"avg 14.43\\nabove 15: 3\\nrunning: 12 27 36 56 74 92 101\", \"Check the three lines.\");",
"h": "for (size_t i = 0; i < n; i++) { total += in[i]; out[i] = total; }",
"s": "#include <stdio.h>\n\ndouble average(const int a[], size_t n) {\n    int total = 0;\n    for (size_t i = 0; i < n; i++) total += a[i];\n    return (double) total / n;\n}\n\nint count_above(const int a[], size_t n, int limit) {\n    int c = 0;\n    for (size_t i = 0; i < n; i++) if (a[i] > limit) c++;\n    return c;\n}\n\nvoid running_sums(const int in[], int out[], size_t n) {\n    int total = 0;\n    for (size_t i = 0; i < n; i++) {\n        total += in[i];\n        out[i] = total;\n    }\n}\n\nint main(void) {\n    int week[] = {12, 15, 9, 20, 18, 18, 9};\n    size_t n = sizeof(week) / sizeof(week[0]);\n    int sums[7];\n    printf(\"avg %.2f\\n\", average(week, n));\n    printf(\"above 15: %d\\n\", count_above(week, n, 15));\n    running_sums(week, sums, n);\n    printf(\"running:\");\n    for (size_t i = 0; i < n; i++) printf(\" %d\", sums[i]);\n    printf(\"\\n\");\n    return 0;\n}",
"deeper": "<p>\"Array decay\": in most expressions an array's name converts to a pointer to its first element. The exceptions are <code>sizeof</code>, <code>&amp;</code> and string-literal initialisers. That's why sizeof differs inside and outside the function.</p>\n<p>GCC warns about <code>sizeof</code> on an array parameter (<code>-Wsizeof-array-argument</code>), a common bug in real code.</p>\n<p>Passing <code>(pointer, length)</code> pairs everywhere is error-prone; newer languages bundle them (Go and Rust slices, C++ <code>std::span</code>).</p>",
"terms": [
[
"array decay",
"An array converting to a pointer to its first element."
],
[
"output parameter",
"A parameter the function fills in for the caller."
],
[
"const parameter",
"A promise that the function won't modify the data."
]
],
"mistakes": [
"Calculating the length with sizeof inside the function.",
"Forgetting that changes affect the caller's array.",
"Returning a local array from a function."
],
"recap": [
"Arrays are passed as addresses.",
"Always pass the length.",
"const for read-only inputs.",
"Fill caller-provided arrays instead of returning them."
],
"qs": [
{
"q": "What's printed?",
"w": "The function changed the caller's array.",
"p": 1,
"c": "#include <stdio.h>\nvoid zero(int a[], int n) { for (int i = 0; i < n; i++) a[i] = 0; }\nint main(void) {\n    int a[] = {1, 2, 3};\n    zero(a, 2);\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    return 0;\n}",
"a": "0 0 3"
},
{
"q": "What does sizeof give for an int array parameter on a 64-bit Mac?",
"w": "The parameter is a pointer.",
"o": [
"8, the size of an address",
"The array's total size",
"The number of elements"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Index n - 1.",
"p": 1,
"c": "#include <stdio.h>\nint last(const int a[], int n) { return a[n - 1]; }\nint main(void) {\n    int a[] = {7, 8, 9};\n    printf(\"%d\\n\", last(a, 3));\n    return 0;\n}",
"a": "9"
},
{
"q": "Why mark an array parameter const?",
"w": "Documentation plus checking.",
"o": [
"To promise and enforce that the function won't modify it",
"To make it faster",
"To copy it"
],
"a": 0
},
{
"q": "Can a C function return an array directly?",
"w": "A classic C limitation.",
"o": [
"No; fill a caller's array or return a pointer to allocated memory",
"Yes"
],
"a": 0
},
{
"q": "What's the name for an array turning into a pointer to its first element?",
"w": "Most expressions do it.",
"a": [
"decay",
"array decay"
]
}
],
"exOut": "before 3999\nafter 3199: 800 2000 399\nin main sizeof gives 12\ninside the function sizeof gives 8 (an address)"
},
{
"t": "Strings as character arrays",
"m": 14,
"b": "<p>C has no string type. A <strong>string</strong> is an array of <code>char</code> ending with the <strong>null terminator</strong> <code>'\\0'</code> (the byte 0):</p>\n<pre><code>char name[] = \"Nigel\";          // 6 bytes: N i g e l \\0\nchar buf[32];                   // room for up to 31 characters + \\0\nconst char *greeting = \"hello\"; // pointer to a read-only string literal</code></pre>\n<ul><li>Every string function finds the end by searching for <code>'\\0'</code>: forgetting it makes them run off into other memory.</li><li><code>&lt;string.h&gt;</code>: <code>strlen</code> (length without \\0), <code>strcmp</code> (0 if equal), <code>strcpy</code>/<code>strcat</code> (copy/append, no bounds checks!), <code>strchr</code>, <code>strstr</code>.</li><li>Compare strings with <code>strcmp(a, b) == 0</code>, never <code>a == b</code> (which compares addresses).</li><li><code>&lt;ctype.h&gt;</code>: <code>toupper</code>, <code>tolower</code>, <code>isdigit</code>, <code>isalpha</code>, <code>isspace</code>.</li></ul>",
"ex": "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    char name[] = \"Nigel\";\n    printf(\"'%s' has length %zu but occupies %zu bytes\\n\", name, strlen(name), sizeof(name));\n    for (size_t i = 0; name[i] != '\\0'; i++) printf(\"[%c]\", name[i]);\n    printf(\"\\n\");\n\n    char shout[32];\n    size_t i = 0;\n    for (; name[i] != '\\0'; i++) shout[i] = (char) toupper((unsigned char) name[i]);\n    shout[i] = '\\0';\n    printf(\"%s!\\n\", shout);\n\n    printf(\"strcmp: %d %d %d\\n\", strcmp(\"apple\", \"apple\") == 0, strcmp(\"apple\", \"banana\") < 0, strcmp(\"pear\", \"Pear\") > 0);\n    const char *msg = \"order PB-12 is ready\";\n    const char *found = strstr(msg, \"PB-\");\n    printf(\"found at index %td: %s\\n\", found - msg, found);\n    return 0;\n}",
"task": "<p>Write these without using <code>&lt;string.h&gt;</code>: <code>size_t my_strlen(const char *s)</code>, <code>void reverse(char s[])</code> (in place) and <code>int count_vowels(const char *s)</code> (a, e, i, o, u in either case; use <code>tolower</code>). Then use them on a copy of <code>\"Delivery\"</code> stored in <code>char word[] = \"Delivery\";</code>: print <code>8 3 yreviled</code>, lowercase after reversing (so convert the whole word to lowercase too, with a loop).</p>",
"st": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char word[] = \"Delivery\";\n\n    return 0;\n}",
"ck": "assert(!/#include\\s*<string\\.h>/.test(code), \"Don't include string.h: write the functions yourself.\");\nassert(/size_t\\s+my_strlen\\s*\\(\\s*const\\s+char\\s*\\*\\s*s\\s*\\)/.test(code), \"Write size_t my_strlen(const char *s).\");\nassert(/void\\s+reverse\\s*\\(\\s*char\\s+s\\s*\\[\\s*\\]\\s*\\)|void\\s+reverse\\s*\\(\\s*char\\s*\\*\\s*s\\s*\\)/.test(code), \"Write void reverse(char s[]).\");\nassert(out.trim() === \"8 3 yreviled\", \"Print 8 3 yreviled.\");",
"h": "reverse: swap s[i] and s[len - 1 - i] for i < len / 2.",
"s": "#include <stdio.h>\n#include <ctype.h>\n\nsize_t my_strlen(const char *s) {\n    size_t n = 0;\n    while (s[n] != '\\0') n++;\n    return n;\n}\n\nvoid reverse(char s[]) {\n    size_t len = my_strlen(s);\n    for (size_t i = 0; i < len / 2; i++) {\n        char tmp = s[i];\n        s[i] = s[len - 1 - i];\n        s[len - 1 - i] = tmp;\n    }\n}\n\nint count_vowels(const char *s) {\n    int count = 0;\n    for (size_t i = 0; s[i] != '\\0'; i++) {\n        char c = (char) tolower((unsigned char) s[i]);\n        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;\n    }\n    return count;\n}\n\nint main(void) {\n    char word[] = \"Delivery\";\n    size_t len = my_strlen(word);\n    int vowels = count_vowels(word);\n    reverse(word);\n    for (size_t i = 0; word[i] != '\\0'; i++) word[i] = (char) tolower((unsigned char) word[i]);\n    printf(\"%zu %d %s\\n\", len, vowels, word);\n    return 0;\n}",
"deeper": "<p>Null-terminated strings make <code>strlen</code> O(n) and buffer sizes easy to get wrong; Tony Hoare's null reference and Dennis Ritchie's terminator are both on the shortlist of costly design decisions. Pascal stored the length up front instead; most modern languages store length and data together.</p>\n<p>Casting to <code>unsigned char</code> before calling <code>toupper</code> or <code>isdigit</code> matters: passing a negative <code>char</code> (possible with accented letters) is undefined behaviour.</p>\n<p>String literals like <code>\"hello\"</code> live in read-only memory. <code>char *s = \"hi\"; s[0] = 'H';</code> compiles but crashes or misbehaves; use <code>char s[] = \"hi\";</code> for a modifiable copy, or <code>const char *</code> to make the read-only nature explicit.</p>",
"terms": [
[
"string",
"A char array ending with '\\0' in C."
],
[
"null terminator",
"The '\\0' byte marking the end of a string."
],
[
"string literal",
"Text in double quotes, stored read-only."
],
[
"strcmp",
"Compares strings; returns 0 when equal."
]
],
"mistakes": [
"Forgetting room for '\\0' in buffers.",
"Comparing strings with ==.",
"Modifying a string literal."
],
"recap": [
"Strings are char arrays ending in '\\0'.",
"strlen excludes '\\0'; sizeof includes it.",
"strcmp(a, b) == 0 for equality.",
"char s[] to modify; const char * for literals."
],
"qs": [
{
"q": "What's printed?",
"w": "sizeof counts the terminator.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"code\";\n    printf(\"%zu %zu\\n\", strlen(s), sizeof(s));\n    return 0;\n}",
"a": "4 5"
},
{
"q": "What's printed?",
"w": "The string now ends at index 2.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    char s[] = \"hello\";\n    s[2] = '\\0';\n    printf(\"%s\\n\", s);\n    return 0;\n}",
"a": "he"
},
{
"q": "How do you check that two strings are equal in C?",
"w": "== compares addresses.",
"o": [
"strcmp(a, b) == 0",
"a == b",
"a.equals(b)"
],
"a": 0
},
{
"q": "What's the character that ends every C string?",
"w": "The null terminator.",
"o": [
"'\\0'",
"'\\n'",
"EOF"
],
"a": 0
},
{
"q": "What's printed?",
"w": "c - '0' converts a digit character to its value.",
"p": 1,
"c": "#include <stdio.h>\n#include <ctype.h>\nint main(void) {\n    const char *s = \"a1b2c3\";\n    int d = 0;\n    for (int i = 0; s[i]; i++) if (isdigit((unsigned char) s[i])) d += s[i] - '0';\n    printf(\"%d\\n\", d);\n    return 0;\n}",
"a": "6"
},
{
"q": "How many bytes does char buf[] = \"PB-12\"; occupy?",
"w": "Five characters plus the terminator.",
"a": "6"
}
],
"exOut": "'Nigel' has length 5 but occupies 6 bytes\n[N][i][g][e][l]\nNIGEL!\nstrcmp: 1 1 1\nfound at index 6: PB-12 is ready"
},
{
"t": "2D arrays",
"m": 10,
"b": "<p>A 2D array is an array of arrays, stored row after row:</p>\n<pre><code>int sales[3][7];                   // 3 stores x 7 days\nint grid[2][3] = {{1, 2, 3}, {4, 5, 6}};\ngrid[1][2] = 9;                    // row 1, column 2</code></pre>\n<ul><li>Loop rows on the outside and columns on the inside: that walks memory in order, which is much faster for big arrays (cache locality).</li><li>When passing to a function, every dimension except the first must be given: <code>void print(int rows, int cols, int g[rows][cols])</code> or <code>void print(int g[][7], int rows)</code>.</li><li>An array of strings is often a 2D char array (<code>char names[3][16]</code>) or an array of pointers (<code>const char *names[3]</code>).</li></ul>",
"ex": "#include <stdio.h>\n\n#define STORES 3\n#define DAYS 4\n\nvoid print_table(int rows, int cols, int t[rows][cols]) {\n    for (int r = 0; r < rows; r++) {\n        for (int c = 0; c < cols; c++) printf(\"%5d\", t[r][c]);\n        printf(\"\\n\");\n    }\n}\n\nint main(void) {\n    int sales[STORES][DAYS] = {\n        {120, 95, 140, 160},\n        {80, 110, 90, 130},\n        {200, 180, 210, 190},\n    };\n    print_table(STORES, DAYS, sales);\n    for (int d = 0; d < DAYS; d++) {\n        int day_total = 0;\n        for (int s = 0; s < STORES; s++) day_total += sales[s][d];\n        printf(\"day %d total %d\\n\", d + 1, day_total);\n    }\n    const char *stores[] = {\"Downtown\", \"Airport\", \"Mall\"};\n    printf(\"%s is store %d\\n\", stores[2], 3);\n    return 0;\n}",
"task": "<p>A 4×4 grid of shelf stock levels is given. Print each row's total at the end of the row (format <code>%4d</code> for values, then <code> | %d</code> for the total), then a final line of column totals (each <code>%4d</code>), and finally the coordinates of every empty shelf as <code>empty: (1,2) (3,0)</code> (row, column, 0-based).</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int stock[4][4] = {\n        {5, 3, 8, 1},\n        {2, 7, 0, 4},\n        {6, 6, 6, 6},\n        {0, 9, 2, 3},\n    };\n\n    return 0;\n}",
"ck": "assert(/for\\s*\\([^)]*\\)\\s*\\{?\\s*[\\s\\S]*for\\s*\\(/.test(code), \"Use nested loops.\");\nassert(out.replace(/\\s+$/, \"\") === \"   5   3   8   1 | 17\\n   2   7   0   4 | 13\\n   6   6   6   6 | 24\\n   0   9   2   3 | 14\\n  13  25  16  14\\nempty: (1,2) (3,0)\", \"Check the table, totals and empty list exactly.\");",
"h": "Column totals: an int cols[4] = {0}; add stock[r][c] to cols[c] inside the main loop.",
"s": "#include <stdio.h>\n\nint main(void) {\n    int stock[4][4] = {\n        {5, 3, 8, 1},\n        {2, 7, 0, 4},\n        {6, 6, 6, 6},\n        {0, 9, 2, 3},\n    };\n    int cols[4] = {0};\n    for (int r = 0; r < 4; r++) {\n        int row_total = 0;\n        for (int c = 0; c < 4; c++) {\n            printf(\"%4d\", stock[r][c]);\n            row_total += stock[r][c];\n            cols[c] += stock[r][c];\n        }\n        printf(\" | %d\\n\", row_total);\n    }\n    for (int c = 0; c < 4; c++) printf(\"%4d\", cols[c]);\n    printf(\"\\nempty:\");\n    for (int r = 0; r < 4; r++)\n        for (int c = 0; c < 4; c++)\n            if (stock[r][c] == 0) printf(\" (%d,%d)\", r, c);\n    printf(\"\\n\");\n    return 0;\n}",
"deeper": "<p>Element <code>[r][c]</code> of an R×C array lives at offset <code>r * C + c</code>. Many programs store 2D data in a 1D array and compute that index themselves, especially with <code>malloc</code>.</p>\n<p>Walking column by column (outer loop over columns) jumps C elements each step; for a 4000×4000 array that can be several times slower than walking rows, purely because of the CPU cache.</p>\n<p>The <code>int t[rows][cols]</code> parameter uses C99 variably-modified types so one function handles any size.</p>",
"terms": [
[
"2D array",
"An array of arrays, stored row by row."
],
[
"row-major order",
"Storing a 2D array one row after another."
],
[
"cache locality",
"Accessing memory in order so the CPU cache helps."
]
],
"mistakes": [
"Swapping row and column indexes.",
"Omitting the column size in a parameter.",
"Column-first loops over large arrays."
],
"recap": [
"int a[R][C]; a[r][c].",
"Rows outside, columns inside.",
"Functions need all but the first dimension.",
"Index r * C + c in flat storage."
],
"qs": [
{
"q": "What's printed?",
"w": "[row][column].",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int g[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf(\"%d %d\\n\", g[1][0], g[0][2]);\n    return 0;\n}",
"a": "4 3"
},
{
"q": "How many ints does int a[3][5] hold?",
"w": "3 × 5.",
"a": "15"
},
{
"q": "In row-major storage, where is a[r][c] of an R×C array?",
"w": "Rows are laid out one after another.",
"o": [
"At offset r * C + c",
"At offset c * R + r",
"At offset r + c"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The diagonal.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int g[3][3] = {{1, 0, 0}, {0, 1, 0}, {0, 0, 1}};\n    int t = 0;\n    for (int i = 0; i < 3; i++) t += g[i][i];\n    printf(\"%d\\n\", t);\n    return 0;\n}",
"a": "3"
},
{
"q": "Which loop order is faster for big 2D arrays in C?",
"w": "It walks memory in order.",
"o": [
"Rows outer, columns inner",
"Columns outer, rows inner"
],
"a": 0
},
{
"q": "Which dimension may be left empty in a 2D array parameter?",
"w": "int g[][7].",
"o": [
"The first",
"The second",
"Both"
],
"a": 0
}
],
"exOut": "  120   95  140  160\n   80  110   90  130\n  200  180  210  190\nday 1 total 400\nday 2 total 385\nday 3 total 440\nday 4 total 480\nMall is store 3"
},
{
"t": "The math library and random numbers",
"m": 10,
"b": "<p><code>&lt;math.h&gt;</code> provides <code>sqrt</code>, <code>pow</code>, <code>fabs</code>, <code>floor</code>, <code>ceil</code>, <code>round</code>, <code>fmin</code>/<code>fmax</code>, <code>sin</code>/<code>cos</code>, <code>log</code>, <code>exp</code>, all on doubles. On Linux, link with <code>-lm</code>; on a Mac it's automatic.</p>\n<p>Random numbers come from <code>&lt;stdlib.h&gt;</code>:</p>\n<pre><code>srand(42);                       // seed: same seed, same sequence\nint roll = rand() % 6 + 1;       // 1..6 (slightly biased, fine for games)\nsrand((unsigned) time(NULL));    // a different sequence each run</code></pre>\n<ul><li><code>rand()</code> returns 0 to <code>RAND_MAX</code>. Its quality and sequence differ between platforms, so outputs on your Mac won't match Linux for the same seed.</li><li>Never use <code>rand()</code> for security (passwords, tokens): use <code>arc4random_uniform</code> on a Mac or the OS's secure source.</li><li>For reproducible tests and simulations, seed with a fixed number or write your own small generator, as below.</li></ul>",
"ex": "#include <stdio.h>\n#include <math.h>\n#include <stdint.h>\n\nstatic uint32_t state = 12345;\nuint32_t next_random(void) {           /* a tiny linear congruential generator */\n    state = state * 1664525u + 1013904223u;\n    return state;\n}\n\nint main(void) {\n    printf(\"sqrt(2) = %.4f, pow(2, 10) = %.0f\\n\", sqrt(2), pow(2, 10));\n    printf(\"floor(-2.5) = %.0f, ceil(-2.5) = %.0f, round(2.5) = %.0f\\n\", floor(-2.5), ceil(-2.5), round(2.5));\n    double a = 3, b = 4;\n    printf(\"hypotenuse %.1f, distance %.3f\\n\", hypot(a, b), sqrt(pow(5 - 1, 2) + pow(7 - 4, 2)));\n    printf(\"dice:\");\n    for (int i = 0; i < 10; i++) printf(\" %u\", next_random() % 6 + 1);\n    printf(\"\\n\");\n    return 0;\n}",
"task": "<p>Write <code>double distance(double x1, double y1, double x2, double y2)</code> using <code>sqrt</code>, and use it to find the nearest of the drivers to a customer at (3, 4). Then compute a delivery's surge price: base 599 cents times 1.35, rounded to the nearest cent with <code>round</code>. Print <code>nearest Ben at 1.41</code> and <code>surge price 809</code>.</p>",
"st": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    const char *names[] = {\"Ana\", \"Ben\", \"Cy\"};\n    double xs[] = {0, 4, 7};\n    double ys[] = {0, 5, 1};\n\n    return 0;\n}",
"ck": "assert(/double\\s+distance\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)/.test(code), \"Write double distance(double x1, double y1, double x2, double y2).\");\nassert(/sqrt\\s*\\(/.test(code) && /round\\s*\\(/.test(code), \"Use sqrt and round.\");\nassert(out.trim() === \"nearest Ben at 1.41\\nsurge price 809\", \"Print nearest Ben at 1.41 then surge price 809.\");",
"h": "int surge = (int) round(599 * 1.35);",
"s": "#include <stdio.h>\n#include <math.h>\n\ndouble distance(double x1, double y1, double x2, double y2) {\n    double dx = x2 - x1, dy = y2 - y1;\n    return sqrt(dx * dx + dy * dy);\n}\n\nint main(void) {\n    const char *names[] = {\"Ana\", \"Ben\", \"Cy\"};\n    double xs[] = {0, 4, 7};\n    double ys[] = {0, 5, 1};\n    int best = 0;\n    double best_d = distance(3, 4, xs[0], ys[0]);\n    for (int i = 1; i < 3; i++) {\n        double d = distance(3, 4, xs[i], ys[i]);\n        if (d < best_d) {\n            best_d = d;\n            best = i;\n        }\n    }\n    printf(\"nearest %s at %.2f\\n\", names[best], best_d);\n    printf(\"surge price %d\\n\", (int) round(599 * 1.35));\n    return 0;\n}",
"deeper": "<p><code>rand() % 6</code> is slightly biased unless RAND_MAX + 1 is a multiple of 6, and some old implementations had poor low bits. Serious simulations use better generators (PCG, xoshiro) and techniques like rejection sampling.</p>\n<p>The generator in the example (constants from <em>Numerical Recipes</em>) shows how simple many pseudo-random generators are: deterministic arithmetic that looks random. That determinism is a feature for testing and replays.</p>\n<p><code>round</code> rounds halves away from zero (2.5 → 3, -2.5 → -3); <code>rint</code>/<code>nearbyint</code> use the current rounding mode (banker's rounding by default).</p>",
"terms": [
[
"math.h",
"The standard math library header."
],
[
"seed",
"The starting value that determines a random sequence."
],
[
"pseudo-random",
"Deterministic numbers that look random."
],
[
"LCG",
"Linear congruential generator, a simple PRNG."
]
],
"mistakes": [
"Forgetting -lm on Linux.",
"Using rand() for security-sensitive values.",
"Expecting the same rand() sequence on every platform."
],
"recap": [
"math.h works on doubles.",
"srand(seed); rand() % n.",
"Fixed seeds for reproducibility.",
"Secure sources for secrets."
],
"qs": [
{
"q": "What's printed?",
"w": "round goes away from zero on halves.",
"p": 1,
"c": "#include <stdio.h>\n#include <math.h>\nint main(void) {\n    printf(\"%.0f %.0f %.0f\\n\", floor(3.7), ceil(3.2), round(-1.5));\n    return 0;\n}",
"a": "3 4 -2"
},
{
"q": "What's printed?",
"w": "4 + 8.",
"p": 1,
"c": "#include <stdio.h>\n#include <math.h>\nint main(void) {\n    printf(\"%.1f\\n\", sqrt(16) + pow(2, 3));\n    return 0;\n}",
"a": "12.0"
},
{
"q": "What does seeding with the same value do?",
"w": "Deterministic.",
"o": [
"Produces the same sequence of random numbers",
"Produces truly random numbers",
"Resets RAND_MAX"
],
"a": 0
},
{
"q": "Should rand() be used to generate a password reset token?",
"w": "It's predictable.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What range does rand() % 6 + 1 produce?",
"w": "% 6 gives 0..5.",
"o": [
"1 to 6",
"0 to 6",
"0 to 5"
],
"a": 0
},
{
"q": "What's the type of value math.h functions like sqrt take and return?",
"w": "They work on doubles.",
"a": "double"
}
],
"exOut": "sqrt(2) = 1.4142, pow(2, 10) = 1024\nfloor(-2.5) = -3, ceil(-2.5) = -2, round(2.5) = 3\nhypotenuse 5.0, distance 5.000\ndice: 3 2 3 2 1 4 1 2 5 4"
},
{
"t": "Header files and multi-file programs",
"m": 12,
"b": "<p>Real C programs are split into modules. Each module has a <strong>header</strong> (<code>.h</code>: declarations, the public interface) and a <strong>source file</strong> (<code>.c</code>: definitions):</p>\n<pre><code>/* money.h */\n#ifndef MONEY_H              /* include guard: process this file once */\n#define MONEY_H\nvoid print_money(int cents);\nint apply_tax(int cents, int rate_bp);\n#endif\n\n/* money.c */\n#include &lt;stdio.h&gt;\n#include \"money.h\"            /* quotes: your own headers */\nvoid print_money(int cents) { printf(\"$%d.%02d\\n\", cents / 100, cents % 100); }\nint apply_tax(int cents, int rate_bp) { return cents + cents * rate_bp / 10000; }\n\n/* main.c */\n#include \"money.h\"\nint main(void) { print_money(apply_tax(4999, 725)); }</code></pre>\n<p>Compile all the sources together: <code>cc -std=c17 -Wall -o shop main.c money.c</code>. Each <code>.c</code> file is compiled separately into an object file, then the linker joins them.</p>\n<ul><li>Headers contain declarations (prototypes, types, macros), not function bodies or variable definitions.</li><li>Use <code>static</code> for helpers that shouldn't be visible outside their file.</li><li>A global shared between files is <em>defined</em> in one .c file and <em>declared</em> <code>extern int x;</code> in the header.</li></ul>",
"ex": "#include <stdio.h>\n\n/* ---- what money.h would declare ---- */\nvoid print_money(const char *label, int cents);\nint apply_tax(int cents, int rate_bp);\n\n/* ---- main.c ---- */\nint main(void) {\n    int subtotal = 4999;\n    print_money(\"Subtotal\", subtotal);\n    print_money(\"Total\", apply_tax(subtotal, 725));\n    return 0;\n}\n\n/* ---- what money.c would define ---- */\nstatic int round_div(int a, int b) { return (a + b / 2) / b; }   /* private helper */\n\nvoid print_money(const char *label, int cents) {\n    printf(\"%-9s $%d.%02d\\n\", label, cents / 100, cents % 100);\n}\n\nint apply_tax(int cents, int rate_bp) {\n    return cents + round_div(cents * rate_bp, 10000);\n}",
"task": "<p>Simulate a module in one file. Above <code>main</code>, write a \"header\" section with an include guard (<code>#ifndef INVENTORY_H</code>, <code>#define INVENTORY_H</code>, <code>#endif</code>) containing prototypes for <code>int restock(int current, int target)</code> and <code>const char *stock_label(int qty)</code>. Below <code>main</code>, define them, plus a <code>static</code> helper <code>int max0(int x)</code>. <code>restock</code> returns how many to order (never negative); <code>stock_label</code> returns <code>\"out\"</code> for 0, <code>\"low\"</code> under 5, else <code>\"ok\"</code>. Expected: <code>order 7 low</code>, <code>order 0 ok</code>, <code>order 10 out</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int levels[] = {3, 12, 0};\n    for (int i = 0; i < 3; i++) {\n        printf(\"order %d %s\\n\", restock(levels[i], 10), stock_label(levels[i]));\n    }\n    return 0;\n}",
"ck": "assert(/#ifndef\\s+INVENTORY_H/.test(code) && /#define\\s+INVENTORY_H/.test(code) && /#endif/.test(code), \"Wrap the prototypes in an INVENTORY_H include guard.\");\nassert(/static\\s+int\\s+max0\\s*\\(/.test(code), \"Write the static helper max0.\");\nassert(/const\\s+char\\s*\\*\\s*stock_label\\s*\\(\\s*int\\s+qty\\s*\\)\\s*;/.test(code), \"Declare const char *stock_label(int qty); in the header section.\");\nassert(out.trim() === \"order 7 low\\norder 0 ok\\norder 10 out\", \"Check the three lines.\");",
"h": "int restock(int current, int target) { return max0(target - current); }",
"s": "#include <stdio.h>\n\n#ifndef INVENTORY_H\n#define INVENTORY_H\nint restock(int current, int target);\nconst char *stock_label(int qty);\n#endif\n\nint main(void) {\n    int levels[] = {3, 12, 0};\n    for (int i = 0; i < 3; i++) {\n        printf(\"order %d %s\\n\", restock(levels[i], 10), stock_label(levels[i]));\n    }\n    return 0;\n}\n\nstatic int max0(int x) {\n    return x > 0 ? x : 0;\n}\n\nint restock(int current, int target) {\n    return max0(target - current);\n}\n\nconst char *stock_label(int qty) {\n    if (qty == 0) return \"out\";\n    if (qty < 5) return \"low\";\n    return \"ok\";\n}",
"deeper": "<p>Returning a string literal (<code>return \"low\";</code>) is safe because literals live for the whole program. Returning a pointer to a local char array is not (it disappears when the function returns), a Level 2 topic.</p>\n<p><code>#pragma once</code> is a widely supported non-standard alternative to include guards.</p>\n<p>Separate compilation is why big C projects build incrementally: change one .c file and only it is recompiled before relinking. Level 6 automates this with <code>make</code>.</p>",
"terms": [
[
"header file",
"A .h file with declarations shared between source files."
],
[
"include guard",
"#ifndef/#define/#endif preventing double inclusion."
],
[
"translation unit",
"One .c file after preprocessing, compiled on its own."
],
[
"extern",
"Declares a variable defined in another file."
],
[
"linker",
"Joins object files into one program."
]
],
"mistakes": [
"Putting function definitions in headers (duplicate symbol errors).",
"Missing include guards.",
"Forgetting to compile every .c file."
],
"recap": [
".h declares; .c defines.",
"Include guards in every header.",
"static for file-private helpers.",
"cc main.c other.c compiles them together."
],
"qs": [
{
"q": "What does an include guard prevent?",
"w": "#ifndef / #define / #endif.",
"o": [
"A header's contents being processed twice in one file",
"Other files from including the header",
"Compiling without warnings"
],
"a": 0
},
{
"q": "Which include form is used for your own headers?",
"w": "Quotes search your project first.",
"o": [
"#include \"money.h\"",
"#include <money.h>"
],
"a": 0
},
{
"q": "What belongs in a header file?",
"w": "Definitions go in .c files.",
"o": [
"Declarations: prototypes, types, macros",
"Function bodies",
"main"
],
"a": 0
},
{
"q": "Which keyword declares a variable defined in another file?",
"w": "The definition lives in exactly one .c file.",
"a": "extern"
},
{
"q": "What's printed?",
"w": "String literals live for the whole program.",
"p": 1,
"c": "#include <stdio.h>\nconst char *label(int q) { return q ? \"in stock\" : \"sold out\"; }\nint main(void) {\n    printf(\"%s, %s\\n\", label(3), label(0));\n    return 0;\n}",
"a": "in stock, sold out"
},
{
"q": "What's the term for one .c file after preprocessing?",
"w": "Compiled on its own.",
"a": "translation unit"
}
],
"exOut": "Subtotal  $49.99\nTotal     $53.61"
},
{
"t": "Level project: a weekly sales report",
"m": 30,
"project": true,
"b": "<p>Produce a store manager's weekly report from a 2D array of daily sales (in cents) per department, using functions for every calculation. Requirements:</p>\n<ul><li><code>#define DEPTS 4</code> and <code>#define DAYS 7</code>; department names in <code>const char *</code> array; day names likewise.</li><li>Functions: <code>int row_total(const int row[], int n)</code>, <code>int col_total(int rows, int cols, const int t[rows][cols], int col)</code>, <code>int best_index(const int a[], int n)</code>, <code>void print_money(int cents)</code> (prints <code>$X.XX</code> with no newline) and <code>void print_bar(int cents, int cents_per_char)</code>.</li><li>Print each department's total with a bar of <code>#</code> (one per $100), the best day and its total, and the week's grand total.</li></ul>\n<p>The demo must print:</p>\n<pre><code>Produce   $1622.00 ################\nDairy     $1170.00 ###########\nBakery    $878.00  ########\nDeli      $1408.00 ##############\nBest day: Sat $926.00\nWeek total: $5078.00</code></pre>",
"ex": "#include <stdio.h>\n\nint best_index(const int a[], int n) {\n    int b = 0;\n    for (int i = 1; i < n; i++) if (a[i] > a[b]) b = i;\n    return b;\n}\n\nint main(void) {\n    int a[] = {5, 9, 2, 9};\n    printf(\"best at %d\\n\", best_index(a, 4));\n    return 0;\n}",
"task": "<p>Write the functions and main so the report matches exactly. Money is in cents; use <code>printf(\"$%d.%02d\", ...)</code> inside <code>print_money</code>.</p>",
"st": "#include <stdio.h>\n\n#define DEPTS 4\n#define DAYS 7\n\nint main(void) {\n    const char *depts[DEPTS] = {\"Produce\", \"Dairy\", \"Bakery\", \"Deli\"};\n    const char *days[DAYS] = {\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"};\n    const int sales[DEPTS][DAYS] = {\n        {21000, 19500, 18000, 22000, 26000, 30000, 25700},\n        {15000, 14000, 16000, 15500, 17000, 21000, 18500},\n        {11000, 10500, 9800, 12000, 13500, 16000, 15000},\n        {18000, 17500, 16800, 19000, 22000, 25600, 21900},\n    };\n\n    return 0;\n}",
"ck": "assert(/int\\s+row_total\\s*\\(/.test(code) && /int\\s+col_total\\s*\\(/.test(code) && /int\\s+best_index\\s*\\(/.test(code), \"Write row_total, col_total and best_index.\");\nassert(/void\\s+print_money\\s*\\(\\s*int\\s+cents\\s*\\)/.test(code) && /void\\s+print_bar\\s*\\(/.test(code), \"Write print_money and print_bar.\");\nassert(out.replace(/\\s+$/, \"\") === \"Produce   $1622.00 ################\\nDairy     $1170.00 ###########\\nBakery    $878.00  ########\\nDeli      $1408.00 ##############\\nBest day: Sat $926.00\\nWeek total: $5078.00\", \"Match the report exactly.\");",
"h": "The money column: print_money then pad: if the total is under $1000 print an extra space (or build the text first with snprintf, covered in Level 4).",
"s": "#include <stdio.h>\n\n#define DEPTS 4\n#define DAYS 7\n\nint row_total(const int row[], int n) {\n    int t = 0;\n    for (int i = 0; i < n; i++) t += row[i];\n    return t;\n}\n\nint col_total(int rows, int cols, const int t[rows][cols], int col) {\n    int sum = 0;\n    for (int r = 0; r < rows; r++) sum += t[r][col];\n    return sum;\n}\n\nint best_index(const int a[], int n) {\n    int b = 0;\n    for (int i = 1; i < n; i++) if (a[i] > a[b]) b = i;\n    return b;\n}\n\nvoid print_money(int cents) {\n    printf(\"$%d.%02d\", cents / 100, cents % 100);\n}\n\nvoid print_bar(int cents, int cents_per_char) {\n    for (int i = 0; i < cents / cents_per_char; i++) putchar('#');\n}\n\nint main(void) {\n    const char *depts[DEPTS] = {\"Produce\", \"Dairy\", \"Bakery\", \"Deli\"};\n    const char *days[DAYS] = {\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"};\n    const int sales[DEPTS][DAYS] = {\n        {21000, 19500, 18000, 22000, 26000, 30000, 25700},\n        {15000, 14000, 16000, 15500, 17000, 21000, 18500},\n        {11000, 10500, 9800, 12000, 13500, 16000, 15000},\n        {18000, 17500, 16800, 19000, 22000, 25600, 21900},\n    };\n    int grand = 0;\n    for (int d = 0; d < DEPTS; d++) {\n        int t = row_total(sales[d], DAYS);\n        grand += t;\n        printf(\"%-9s \", depts[d]);\n        print_money(t);\n        printf(t < 100000 ? \"  \" : \" \");\n        print_bar(t, 10000);\n        printf(\"\\n\");\n    }\n    int day_totals[DAYS];\n    for (int c = 0; c < DAYS; c++) day_totals[c] = col_total(DEPTS, DAYS, sales, c);\n    int b = best_index(day_totals, DAYS);\n    printf(\"Best day: %s \", days[b]);\n    print_money(day_totals[b]);\n    printf(\"\\nWeek total: \");\n    print_money(grand);\n    printf(\"\\n\");\n    return 0;\n}",
"deeper": "<p>Each function does one job and can be tested on its own, and <code>main</code> reads like the report's outline. That's the payoff of decomposition, even in a 60-line program.</p>\n<p>Passing a <code>const int t[rows][cols]</code> from a non-const array is fine for 1D arrays but a known C wart for 2D arrays (some compilers warn about the qualifier on nested arrays); C23 fixes the rule.</p>\n<p>Padding the money column by hand is clumsy. Level 4's <code>snprintf</code> formats into a buffer first so <code>%-9s</code> can align the result.</p>",
"terms": [
[
"decomposition",
"Splitting a program into small, single-purpose functions."
],
[
"report",
"Summarised output for a human reader."
],
[
"grand total",
"The sum across all rows and columns."
]
],
"mistakes": [
"One huge main doing everything.",
"Mixing up rows (departments) and columns (days).",
"Printing inside calculation functions (harder to reuse)."
],
"recap": [
"One function per job.",
"Row totals vs column totals.",
"best_index pattern for maximums.",
"Formatting helpers keep main readable."
],
"mac": "<p>On your Mac, split it for real: put the helpers in <code>report.c</code> with prototypes in <code>report.h</code> (with an include guard), keep <code>main</code> in <code>main.c</code>, and build with <code>cc -std=c17 -Wall -Wextra -o report main.c report.c</code>.</p>",
"qs": [
{
"q": "What's 21000 + 19500 + 18000 + 22000 + 26000 + 30000 + 25700 in dollars?",
"w": "162200 cents.",
"a": [
"1622",
"1622.00",
"$1622.00"
]
},
{
"q": "How many # characters does print_bar(87800, 10000) print?",
"w": "Integer division.",
"a": "8"
},
{
"q": "Which function computes a day's total across departments?",
"w": "Days are columns.",
"o": [
"col_total",
"row_total",
"best_index"
],
"a": 0
},
{
"q": "What's printed?",
"w": "%02d pads the cents.",
"p": 1,
"c": "#include <stdio.h>\nvoid money(int c) { printf(\"$%d.%02d\", c / 100, c % 100); }\nint main(void) {\n    money(5);\n    printf(\"\\n\");\n    return 0;\n}",
"a": "$0.05"
},
{
"q": "Why keep printing out of calculation functions?",
"w": "Separation of concerns.",
"o": [
"So the calculations can be reused and tested",
"printf is slow",
"Functions can't call printf"
],
"a": 0
},
{
"q": "Which day had the highest total?",
"w": "92600 cents.",
"o": [
"Saturday",
"Friday",
"Sunday"
],
"a": 0
}
],
"exOut": "best at 1"
}
],
"predict": [
{
"c": "#include <stdio.h>\nint f(int n) { return n <= 1 ? n : f(n - 1) + f(n - 2); }\nint main(void) {\n    printf(\"%d\\n\", f(10));\n    return 0;\n}",
"o": [
"55",
"89",
"10"
],
"a": "55",
"why": "Fibonacci."
},
{
"c": "#include <stdio.h>\nvoid inc(int a[]) { a[0]++; }\nint main(void) {\n    int a[] = {1};\n    int b = 1;\n    inc(a);\n    b++;\n    printf(\"%d %d\\n\", a[0], b);\n    return 0;\n}",
"o": [
"2 2",
"1 2"
],
"a": "2 2",
"why": "The array was changed through its address."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    char s[] = \"abc\";\n    printf(\"%c%c\\n\", s[2], s[0] + 1);\n    return 0;\n}",
"o": [
"cb",
"c98"
],
"a": "cb",
"why": "s[0] + 1 is 'b' printed with %c."
},
{
"c": "#include <stdio.h>\nint counter(void) { static int c = 10; return c--; }\nint main(void) {\n    counter();\n    counter();\n    printf(\"%d\\n\", counter());\n    return 0;\n}",
"o": [
"8",
"10",
"7"
],
"a": "8",
"why": "10, 9, then 8 (returned before decrementing)."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[] = \"cat\", b[] = \"cat\";\n    printf(\"%d %d\\n\", a == b, strcmp(a, b) == 0);\n    return 0;\n}",
"o": [
"0 1",
"1 1"
],
"a": "0 1",
"why": "Two arrays at different addresses with equal contents."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int g[2][2] = {{1, 2}, {3, 4}};\n    int *flat = &g[0][0];\n    printf(\"%d\\n\", flat[3]);\n    return 0;\n}",
"o": [
"4",
"3"
],
"a": "4",
"why": "Row-major: 1, 2, 3, 4."
},
{
"c": "#include <stdio.h>\nint sum(int n) { if (n == 0) return 0; return n % 10 + sum(n / 10); }\nint main(void) {\n    printf(\"%d\\n\", sum(4096));\n    return 0;\n}",
"o": [
"19",
"4096",
"13"
],
"a": "19",
"why": "4 + 0 + 9 + 6."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[10] = \"hi\";\n    printf(\"%zu %zu\\n\", strlen(s), sizeof(s));\n    return 0;\n}",
"o": [
"2 10",
"2 3",
"10 10"
],
"a": "2 10",
"why": "strlen counts characters; sizeof the whole buffer."
},
{
"c": "#include <stdio.h>\nint x = 1;\nvoid f(void) { x *= 10; }\nint main(void) {\n    f();\n    int x = 5;\n    f();\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"o": [
"5",
"100",
"50"
],
"a": "5",
"why": "main's local x shadows the global; f changes the global."
},
{
"c": "#include <stdio.h>\n#include <math.h>\nint main(void) {\n    printf(\"%d\\n\", (int) pow(2, 0.5) * 10);\n    return 0;\n}",
"o": [
"10",
"14"
],
"a": "10",
"why": "The cast applies to pow(...) first: (int) 1.414 is 1."
}
],
"bugs": [
{
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d\\n\", triple(14));\n    return 0;\n}\nint triple(int n) { return n * 3; }",
"o": "42",
"tip": "triple is used before it's declared. Add a prototype above main.",
"fix": "#include <stdio.h>\nint triple(int n);\nint main(void) {\n    printf(\"%d\\n\", triple(14));\n    return 0;\n}\nint triple(int n) { return n * 3; }"
},
{
"c": "#include <stdio.h>\nvoid swap(int a, int b) { int t = a; a = b; b = t; }\nint main(void) {\n    int x = 1, y = 2;\n    swap(x, y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
"o": "2 1",
"tip": "Arguments are copies; swap changes only its own. Swap within main here (Level 2 shows the pointer version).",
"fix": "#include <stdio.h>\nint main(void) {\n    int x = 1, y = 2;\n    int t = x;\n    x = y;\n    y = t;\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint total(const int a[]) {\n    int t = 0;\n    for (size_t i = 0; i < sizeof(a) / sizeof(a[0]); i++) t += a[i];\n    return t;\n}\nint main(void) {\n    int a[] = {10, 20, 30, 40};\n    printf(\"%d\\n\", total(a));\n    return 0;\n}",
"o": "100",
"tip": "Inside the function a is a pointer, so sizeof gives the wrong length. Pass the length.",
"fix": "#include <stdio.h>\nint total(const int a[], size_t n) {\n    int t = 0;\n    for (size_t i = 0; i < n; i++) t += a[i];\n    return t;\n}\nint main(void) {\n    int a[] = {10, 20, 30, 40};\n    printf(\"%d\\n\", total(a, sizeof(a) / sizeof(a[0])));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char code[] = \"PB-12\";\n    if (code == \"PB-12\") printf(\"match\\n\");\n    else printf(\"no match\\n\");\n    return 0;\n}",
"o": "match",
"tip": "== compares addresses. Use strcmp.",
"fix": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char code[] = \"PB-12\";\n    if (strcmp(code, \"PB-12\") == 0) printf(\"match\\n\");\n    else printf(\"no match\\n\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nlong fact(int n) {\n    return n * fact(n - 1);\n}\nint main(void) {\n    printf(\"%ld\\n\", fact(5));\n    return 0;\n}",
"o": "120",
"tip": "No base case: the recursion never stops. Return 1 when n <= 1.",
"fix": "#include <stdio.h>\nlong fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\nint main(void) {\n    printf(\"%ld\\n\", fact(5));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    char word[] = \"stop\";\n    char rev[4];\n    for (int i = 0; i < 4; i++) rev[i] = word[3 - i];\n    printf(\"%s\\n\", rev);\n    return 0;\n}",
"o": "pots",
"tip": "rev has no room for '\\0' and isn't terminated. Make it 5 bytes and add rev[4] = '\\0'.",
"fix": "#include <stdio.h>\nint main(void) {\n    char word[] = \"stop\";\n    char rev[5];\n    for (int i = 0; i < 4; i++) rev[i] = word[3 - i];\n    rev[4] = '\\0';\n    printf(\"%s\\n\", rev);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint next_id(void) {\n    int id = 100;\n    return ++id;\n}\nint main(void) {\n    next_id();\n    next_id();\n    printf(\"%d\\n\", next_id());\n    return 0;\n}",
"o": "103",
"tip": "A normal local restarts at 100 each call. Make it static.",
"fix": "#include <stdio.h>\nint next_id(void) {\n    static int id = 100;\n    return ++id;\n}\nint main(void) {\n    next_id();\n    next_id();\n    printf(\"%d\\n\", next_id());\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int total = 0;\n    for (int r = 0; r < 3; r++)\n        for (int c = 0; c < 2; c++)\n            total += grid[r][c];\n    printf(\"%d\\n\", total);\n    return 0;\n}",
"o": "21",
"tip": "The loop bounds are swapped: 2 rows and 3 columns.",
"fix": "#include <stdio.h>\nint main(void) {\n    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int total = 0;\n    for (int r = 0; r < 2; r++)\n        for (int c = 0; c < 3; c++)\n            total += grid[r][c];\n    printf(\"%d\\n\", total);\n    return 0;\n}"
}
]
});
