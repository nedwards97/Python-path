/* generated from course-src/java/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Loops and methods",
"blurb": "Repetition with while, do-while and for loops, nested loops, break and continue, then organising code into methods with parameters and return values, overloading, scope, recursion, the Math class and seeded random numbers, ending with a number-guessing game engine.",
"lessons": [
{
"t": "while and do-while loops",
"m": 12,
"b": "<p>A <code>while</code> loop repeats as long as its condition is true:</p>\n<pre><code>int balance = 100;\nwhile (balance &gt; 0) {\n    balance -= 30;\n}</code></pre>\n<p>The condition is checked <em>before</em> each pass, so the body may run zero times. A <code>do-while</code> loop checks <em>after</em>, so its body always runs at least once (handy for \"ask until valid\" input):</p>\n<pre><code>do {\n    guess = in.nextInt();\n} while (guess &lt; 1 || guess &gt; 10);</code></pre>\n<p>Every loop needs something that eventually makes the condition false; otherwise it's an <strong>infinite loop</strong> and the program hangs (on your Mac, stop it with Ctrl+C).</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        double weight = 200;\n        int weeks = 0;\n        while (weight > 185) {\n            weight -= 1.5;\n            weeks++;\n        }\n        System.out.println(\"Reached \" + weight + \" lb after \" + weeks + \" weeks\");\n        int n = 0;\n        do {\n            System.out.println(\"do-while ran with n = \" + n);\n        } while (n > 0);\n    }\n}",
"task": "<p>The Collatz sequence: start from n; if n is even, halve it; if odd, make it 3n + 1; stop at 1. Using a <code>while</code> loop, print the sequence starting from 6 on one line separated by spaces, then the number of steps: <code>6 3 10 5 16 8 4 2 1</code> and <code>Steps: 8</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n\n    }\n}",
"ck": "assert(/while\\s*\\(/.test(code), \"Use a while loop.\");\nassert(out.trim() === \"6 3 10 5 16 8 4 2 1\\nSteps: 8\", \"Print the sequence then Steps: 8\");",
"h": "System.out.print(n); while (n != 1) { n = n % 2 == 0 ? n / 2 : 3 * n + 1; System.out.print(\" \" + n); steps++; }",
"s": "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int steps = 0;\n        System.out.print(n);\n        while (n != 1) {\n            n = n % 2 == 0 ? n / 2 : 3 * n + 1;\n            System.out.print(\" \" + n);\n            steps++;\n        }\n        System.out.println();\n        System.out.println(\"Steps: \" + steps);\n    }\n}",
"deeper": "<p>Whether every starting number eventually reaches 1 (the Collatz conjecture) is a famous unsolved problem in mathematics; it's been checked by computer for every number up to about 2.95 × 10<sup>20</sup>.</p>\n<p><code>while (true)</code> with a <code>break</code> inside is a legitimate pattern for loops whose exit is in the middle (read, check, break, process), but make the exit obvious.</p>\n<p>Printing the first value before the loop and <code>\" \" + n</code> inside is the standard way to put separators <em>between</em> items without a trailing space.</p>",
"terms": [
[
"while loop",
"Repeats while a condition is true, checking first."
],
[
"do-while loop",
"Runs the body first, then checks the condition."
],
[
"iteration",
"One pass through a loop body."
],
[
"infinite loop",
"A loop whose condition never becomes false."
]
],
"mistakes": [
"Forgetting to change the variable the condition depends on.",
"Using do-while when the body shouldn't run for an empty case.",
"Off-by-one conditions (< vs <=)."
],
"recap": [
"while checks before; do-while after.",
"Something must move toward the exit.",
"Ctrl+C stops a runaway program.",
"Separators between items, not after."
],
"qs": [
{
"q": "What's printed?",
"w": "0 + 1 + 2 + 3.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int i = 0, sum = 0;\n        while (i < 4) { sum += i; i++; }\n        System.out.println(sum);\n    }\n}",
"a": "6"
},
{
"q": "What's printed?",
"w": "The body never runs.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int i = 10;\n        while (i < 5) { i++; }\n        System.out.println(i);\n    }\n}",
"a": "10"
},
{
"q": "How many times does a do-while body run at minimum?",
"w": "The check comes after.",
"o": [
"Once",
"Zero times",
"Twice"
],
"a": 0
},
{
"q": "What's printed?",
"w": "3, 9, 27, 81.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int n = 1;\n        do { n *= 3; } while (n < 50);\n        System.out.println(n);\n    }\n}",
"a": "81"
},
{
"q": "Which keyboard shortcut stops a runaway program in Terminal?",
"w": "Sends an interrupt.",
"a": [
"Ctrl+C",
"control c",
"ctrl c"
]
},
{
"q": "Which loop suits \"ask again until the input is valid\"?",
"w": "It always asks at least once.",
"o": [
"do-while",
"while with a false condition",
"for with a fixed count"
],
"a": 0
}
],
"exOut": "Reached 185.0 lb after 10 weeks\ndo-while ran with n = 0"
},
{
"t": "for loops",
"m": 12,
"b": "<p>When you know how many times to repeat, the <code>for</code> loop packs the three parts on one line:</p>\n<pre><code>for (int i = 0; i &lt; 5; i++) {\n    System.out.println(i);     // 0 1 2 3 4\n}</code></pre>\n<ol><li><strong>Initialise</strong> (<code>int i = 0</code>): runs once.</li><li><strong>Condition</strong> (<code>i &lt; 5</code>): checked before each pass.</li><li><strong>Update</strong> (<code>i++</code>): runs after each pass.</li></ol>\n<p>The loop variable exists only inside the loop. Count down with <code>i--</code>, step by 2 with <code>i += 2</code>. The <strong>enhanced for</strong> (for-each) loop visits every element of an array or collection without an index: <code>for (String name : names)</code>.</p>\n<p>Starting at 0 and using <code>&lt;</code> the length is the Java convention, because indexes start at 0.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(\"Set \" + i);\n        }\n        for (int i = 10; i > 0; i -= 3) {\n            System.out.print(i + \" \");\n        }\n        System.out.println();\n        String[] lifts = {\"Squat\", \"Bench\", \"Row\"};\n        for (String lift : lifts) {\n            System.out.println(\"- \" + lift);\n        }\n    }\n}",
"task": "<p>Print a multiplication row and a running total with <code>for</code> loops: first <code>7 14 21 28 35</code> (multiples of 7 from 1× to 5×, separated by spaces), then the sum of the odd numbers from 1 to 99 as <code>Sum of odds: 2500</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert((code.match(/for\\s*\\(/g) || []).length >= 2, \"Use for loops for both parts.\");\nassert(out.trim() === \"7 14 21 28 35\\nSum of odds: 2500\", \"Print 7 14 21 28 35 then Sum of odds: 2500\");",
"h": "for (int i = 1; i <= 99; i += 2) sum += i;",
"s": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.print(7 * i);\n            if (i < 5) System.out.print(\" \");\n        }\n        System.out.println();\n        int sum = 0;\n        for (int i = 1; i <= 99; i += 2) {\n            sum += i;\n        }\n        System.out.println(\"Sum of odds: \" + sum);\n    }\n}",
"deeper": "<p>The sum of the first n odd numbers is always n² (here 50² = 2500). Spotting patterns like that can replace a loop with a formula, which matters when n is in the billions.</p>\n<p>Any of the three parts can be omitted: <code>for (;;)</code> is an infinite loop. Several variables are allowed: <code>for (int i = 0, j = 10; i &lt; j; i++, j--)</code>.</p>\n<p>Modifying the loop variable inside the body (besides the update part) makes loops hard to follow; avoid it.</p>",
"terms": [
[
"for loop",
"A loop with initialisation, condition and update on one line."
],
[
"loop variable",
"The counter declared in a for loop."
],
[
"enhanced for loop",
"for (T x : collection), visiting each element."
]
],
"mistakes": [
"Using <= length with arrays (index out of bounds).",
"Changing the loop variable inside the body.",
"Using the loop variable after the loop (it's out of scope)."
],
"recap": [
"for (init; condition; update).",
"Start at 0, use < length.",
"for-each for visiting every element.",
"The loop variable is local to the loop."
],
"qs": [
{
"q": "What's printed?",
"w": "0, 1, 2.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) System.out.print(i);\n        System.out.println();\n    }\n}",
"a": "012"
},
{
"q": "How many times does this loop run?",
"w": "2, 4, 6, 8, 10.",
"c": "for (int i = 2; i <= 10; i += 2) { }",
"o": [
"5",
"4",
"10"
],
"a": 0
},
{
"q": "What's printed?",
"w": "5 factorial.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int p = 1;\n        for (int i = 1; i <= 5; i++) p *= i;\n        System.out.println(p);\n    }\n}",
"a": "120"
},
{
"q": "What's printed?",
"w": "Counting down.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 3; i > 0; i--) System.out.print(i);\n        System.out.println(\"go\");\n    }\n}",
"a": "321go"
},
{
"q": "Which loop visits each element without an index?",
"w": "The enhanced for loop.",
"o": [
"for (String s : arr)",
"for (int i = 0; ; )",
"while (arr)"
],
"a": 0
},
{
"q": "What is the sum of the odd numbers from 1 to 19?",
"w": "10 odd numbers: 10² = 100.",
"a": "100"
}
],
"exOut": "Set 1\nSet 2\nSet 3\n10 7 4 1 \n- Squat\n- Bench\n- Row"
},
{
"t": "Nested loops, break and continue",
"m": 14,
"b": "<p>A loop inside a loop runs the inner loop completely for <em>each</em> pass of the outer one: grids, tables, comparing every pair.</p>\n<pre><code>for (int row = 1; row &lt;= 3; row++) {\n    for (int col = 1; col &lt;= 4; col++) {\n        System.out.print(row * col + \"\\t\");\n    }\n    System.out.println();\n}</code></pre>\n<p>Two keywords change a loop's flow:</p>\n<ul><li><code>break</code> exits the innermost loop immediately.</li><li><code>continue</code> skips the rest of this pass and moves to the next.</li></ul>\n<p>To break out of an outer loop, label it: <code>outer: for (...) { for (...) { if (found) break outer; } }</code>. Use sparingly; a method with <code>return</code> (next lessons) is often clearer.</p>\n<p>Nested loops multiply work: 1,000 × 1,000 iterations is a million. That's the beginning of thinking about efficiency (Level 7).</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        for (int row = 1; row <= 4; row++) {\n            for (int s = 0; s < row; s++) System.out.print(\"*\");\n            System.out.println();\n        }\n        for (int n = 1; n <= 10; n++) {\n            if (n % 3 == 0) continue;\n            if (n > 8) break;\n            System.out.print(n + \" \");\n        }\n        System.out.println();\n    }\n}",
"task": "<p>Print all primes below 30 on one line separated by spaces, using a nested loop: for each n from 2 to 29, test divisors d from 2 while d × d ≤ n, and <code>break</code> as soon as one divides n. Output: <code>2 3 5 7 11 13 17 19 23 29</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert((code.match(/for\\s*\\(/g) || []).length >= 2, \"Use nested loops.\");\nassert(/break/.test(code), \"Stop testing divisors with break once one divides n.\");\nassert(out.trim() === \"2 3 5 7 11 13 17 19 23 29\", \"Print the primes below 30.\");",
"h": "boolean prime = true; for (int d = 2; d * d <= n; d++) { if (n % d == 0) { prime = false; break; } }",
"s": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder();\n        for (int n = 2; n < 30; n++) {\n            boolean prime = true;\n            for (int d = 2; d * d <= n; d++) {\n                if (n % d == 0) {\n                    prime = false;\n                    break;\n                }\n            }\n            if (prime) {\n                if (sb.length() > 0) sb.append(\" \");\n                sb.append(n);\n            }\n        }\n        System.out.println(sb);\n    }\n}",
"deeper": "<p>Why stop at d × d ≤ n? If n = a × b with a ≤ b, then a ≤ √n. So if no divisor exists up to √n, none exists at all. That cuts work dramatically for large n.</p>\n<p>The solution uses <code>StringBuilder</code> (Level 2) to collect output with separators; printing as you go with a first-item flag works too.</p>\n<p>For finding all primes up to a large limit, the Sieve of Eratosthenes (crossing out multiples in an array) is much faster than testing each number.</p>",
"terms": [
[
"nested loop",
"A loop inside another loop."
],
[
"break",
"Exits the innermost loop immediately."
],
[
"continue",
"Skips to the next iteration."
],
[
"labelled break",
"break label; exits an outer labelled loop."
]
],
"mistakes": [
"Expecting break to exit all loops.",
"Resetting (or not resetting) inner-loop variables incorrectly.",
"Accidentally quadratic code on large inputs."
],
"recap": [
"Inner loop runs fully per outer pass.",
"break exits; continue skips.",
"Labels exit outer loops.",
"Nested loops multiply work."
],
"qs": [
{
"q": "How many stars are printed?",
"w": "3 × 4.",
"c": "for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 4; j++)\n        System.out.print(\"*\");",
"o": [
"12",
"7",
"4"
],
"a": 0
},
{
"q": "What's printed?",
"w": "3 is skipped.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i == 3) continue;\n            System.out.print(i);\n        }\n        System.out.println();\n    }\n}",
"a": "1245"
},
{
"q": "What's printed?",
"w": "The loop stops at 3.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i == 3) break;\n            System.out.print(i);\n        }\n        System.out.println();\n    }\n}",
"a": "12"
},
{
"q": "What's printed?",
"w": "Stops at i = 2, j = 3: 10 + 3 iterations.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int count = 0;\n        outer:\n        for (int i = 0; i < 5; i++) {\n            for (int j = 0; j < 5; j++) {\n                if (i * j == 6) break outer;\n                count++;\n            }\n        }\n        System.out.println(count);\n    }\n}",
"a": "13"
},
{
"q": "Which keyword skips the rest of the current iteration?",
"w": "The loop moves on.",
"a": "continue"
},
{
"q": "Why test divisors only up to √n?",
"w": "Big efficiency win.",
"o": [
"Any factor pair has one factor ≤ √n",
"Larger numbers aren't divisors",
"It's a Java rule"
],
"a": 0
}
],
"exOut": "*\n**\n***\n****\n1 2 4 5 7 8 "
},
{
"t": "Writing methods",
"m": 14,
"b": "<p>A <strong>method</strong> is a named, reusable block of code. You've been writing one (<code>main</code>) all along. Define your own inside the class:</p>\n<pre><code>public class Main {\n    static double kgToLb(double kg) {\n        return kg * 2.20462;\n    }\n    public static void main(String[] args) {\n        System.out.println(kgToLb(100));\n    }\n}</code></pre>\n<ul><li>The <strong>return type</strong> comes first (<code>double</code>), or <code>void</code> for methods that return nothing.</li><li><strong>Parameters</strong> are typed: <code>(double kg)</code>. Callers pass <strong>arguments</strong> that must match.</li><li><code>return</code> sends a value back and ends the method.</li><li>For now, write <code>static</code> methods (they belong to the class, not an object; Level 3 explains).</li></ul>\n<p>Good methods do one thing, have a verb name (<code>calculateTax</code>, <code>isValid</code>), and are short enough to read at a glance. Methods are how big programs stay understandable.</p>",
"ex": "public class Main {\n    static int pace(int minutes, double km) {\n        return (int) Math.round(minutes * 60 / km);\n    }\n    static String formatSeconds(int total) {\n        return total / 60 + \":\" + String.format(\"%02d\", total % 60);\n    }\n    static void printSplit(String label, int minutes, double km) {\n        System.out.println(label + \": \" + formatSeconds(pace(minutes, km)) + \" per km\");\n    }\n    public static void main(String[] args) {\n        printSplit(\"Easy run\", 33, 5.0);\n        printSplit(\"Tempo\", 26, 5.0);\n    }\n}",
"task": "<p>Write <code>static boolean isLeapYear(int year)</code> (divisible by 4, except centuries unless divisible by 400) and <code>static int daysInMonth(int month, int year)</code> using it. Print <code>daysInMonth(2, 2024)</code>, <code>daysInMonth(2, 1900)</code>, <code>daysInMonth(2, 2000)</code> and <code>daysInMonth(9, 2026)</code> on separate lines: 29, 28, 29, 30.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        System.out.println(daysInMonth(2, 2024));\n        System.out.println(daysInMonth(2, 1900));\n        System.out.println(daysInMonth(2, 2000));\n        System.out.println(daysInMonth(9, 2026));\n    }\n}",
"ck": "assert(/static\\s+boolean\\s+isLeapYear\\s*\\(\\s*int\\s+year\\s*\\)/.test(code), \"Declare static boolean isLeapYear(int year).\");\nassert(/static\\s+int\\s+daysInMonth\\s*\\(\\s*int\\s+month\\s*,\\s*int\\s+year\\s*\\)/.test(code), \"Declare static int daysInMonth(int month, int year).\");\nassert(/isLeapYear\\s*\\(\\s*year\\s*\\)/.test(code), \"Call isLeapYear inside daysInMonth.\");\nassert(out.trim() === \"29\\n28\\n29\\n30\", \"Print 29, 28, 29, 30.\");",
"h": "return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;",
"s": "public class Main {\n    static boolean isLeapYear(int year) {\n        return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;\n    }\n    static int daysInMonth(int month, int year) {\n        return switch (month) {\n            case 2 -> isLeapYear(year) ? 29 : 28;\n            case 4, 6, 9, 11 -> 30;\n            default -> 31;\n        };\n    }\n    public static void main(String[] args) {\n        System.out.println(daysInMonth(2, 2024));\n        System.out.println(daysInMonth(2, 1900));\n        System.out.println(daysInMonth(2, 2000));\n        System.out.println(daysInMonth(9, 2026));\n    }\n}",
"deeper": "<p>Java passes arguments <strong>by value</strong>: a method gets a copy of each primitive, so changing a parameter inside doesn't affect the caller's variable. For objects, the copy is of the <em>reference</em>, so the method can change the object's contents (but not which object the caller's variable points to). This trips up even experienced developers.</p>\n<p>A method's <strong>signature</strong> is its name plus parameter types; the compiler uses it to check every call. That's why passing a String where an int is expected is caught before running.</p>\n<p>The order of methods in a class doesn't matter: <code>main</code> can call a method defined below it.</p>",
"terms": [
[
"method",
"A named block of code that can take parameters and return a value."
],
[
"parameter / argument",
"The variable in the definition / the value passed in a call."
],
[
"return type",
"The type of value a method gives back, or void."
],
[
"static method",
"A method that belongs to the class rather than an object."
],
[
"pass by value",
"Methods receive copies of arguments."
]
],
"mistakes": [
"Forgetting return in a non-void method (compile error).",
"Trying to change a caller's variable through a parameter.",
"Methods that do several unrelated things."
],
"recap": [
"returnType name(params) { ... }.",
"void returns nothing.",
"Arguments must match parameter types.",
"Small, single-purpose, verb-named methods."
],
"qs": [
{
"q": "What's printed?",
"w": "3² = 9, 9² = 81.",
"p": 1,
"c": "public class Main {\n    static int square(int x) { return x * x; }\n    public static void main(String[] args) {\n        System.out.println(square(square(3)));\n    }\n}",
"a": "81"
},
{
"q": "What's printed?",
"w": "Primitives are passed by value.",
"c": "public class Main {\n    static void bump(int x) { x = x + 1; }\n    public static void main(String[] args) {\n        int n = 5;\n        bump(n);\n        System.out.println(n);\n    }\n}",
"o": [
"5",
"6"
],
"a": 0
},
{
"q": "Which return type means a method returns nothing?",
"w": "static void log(String s).",
"a": "void"
},
{
"q": "What's printed?",
"w": "repeat, then trim the trailing space.",
"p": 1,
"c": "public class Main {\n    static String greet(String name, int times) { return (\"Hi \" + name + \"! \").repeat(times).trim(); }\n    public static void main(String[] args) {\n        System.out.println(greet(\"Ada\", 2));\n    }\n}",
"a": "Hi Ada! Hi Ada!"
},
{
"q": "Does the order of methods in a class matter for calling them?",
"w": "Unlike some languages.",
"o": [
"No",
"Yes, define before use"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The reference is copied; the array itself is shared.",
"p": 1,
"c": "public class Main {\n    static int[] arr = {1, 2};\n    static void change(int[] a) { a[0] = 99; }\n    public static void main(String[] args) {\n        change(arr);\n        System.out.println(arr[0]);\n    }\n}",
"a": "99"
}
],
"exOut": "Easy run: 6:36 per km\nTempo: 5:12 per km"
},
{
"t": "Overloading and scope",
"m": 12,
"b": "<p><strong>Overloading</strong>: several methods can share a name if their parameter lists differ. The compiler picks the right one from the arguments:</p>\n<pre><code>static double area(double r) { return Math.PI * r * r; }            // circle\nstatic double area(double w, double h) { return w * h; }            // rectangle</code></pre>\n<p><code>System.out.println</code> itself is overloaded for ints, doubles, strings, chars and more. Overloads must differ in parameter types or count; a different return type alone isn't enough.</p>\n<p><strong>Scope</strong> is where a variable can be used: from its declaration to the end of the block (<code>{ }</code>) it's declared in. Variables in different methods are completely separate, even with the same name. A variable declared inside an <code>if</code> or loop disappears after it.</p>\n<p>Class-level <code>static</code> variables (fields) are visible to all methods in the class; use them sparingly (shared mutable state makes programs hard to reason about).</p>",
"ex": "public class Main {\n    static int calls = 0;\n    static String describe(int n) { calls++; return \"int \" + n; }\n    static String describe(double d) { calls++; return \"double \" + d; }\n    static String describe(String s) { calls++; return \"text \\\"\" + s + \"\\\"\"; }\n    static String describe(int a, int b) { calls++; return \"pair \" + a + \",\" + b; }\n    public static void main(String[] args) {\n        System.out.println(describe(5));\n        System.out.println(describe(5.0));\n        System.out.println(describe(\"5\"));\n        System.out.println(describe(5, 6));\n        for (int i = 0; i < 2; i++) {\n            int squared = i * i;\n            System.out.println(squared);\n        }\n        System.out.println(\"calls: \" + calls);\n    }\n}",
"task": "<p>Overload <code>formatMoney</code>: <code>formatMoney(double dollars)</code> returns <code>$X.XX</code>; <code>formatMoney(long cents)</code> converts cents to dollars first; <code>formatMoney(double dollars, String currency)</code> uses the given symbol. Print <code>formatMoney(4.5)</code>, <code>formatMoney(1299L)</code> and <code>formatMoney(20, \"€\")</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        System.out.println(formatMoney(4.5));\n        System.out.println(formatMoney(1299L));\n        System.out.println(formatMoney(20, \"€\"));\n    }\n}",
"ck": "assert((code.match(/static\\s+String\\s+formatMoney\\s*\\(/g) || []).length === 3, \"Write three overloads of formatMoney.\");\nassert(/formatMoney\\s*\\(\\s*long\\s+cents\\s*\\)/.test(code), \"One overload takes long cents.\");\nassert(out.trim() === \"$4.50\\n$12.99\\n€20.00\", \"Print $4.50, $12.99, €20.00.\");",
"h": "static String formatMoney(double dollars, String currency) { return currency + String.format(\"%.2f\", dollars); } and have the others call it.",
"s": "public class Main {\n    static String formatMoney(double dollars, String currency) {\n        return currency + String.format(\"%.2f\", dollars);\n    }\n    static String formatMoney(double dollars) {\n        return formatMoney(dollars, \"$\");\n    }\n    static String formatMoney(long cents) {\n        return formatMoney(cents / 100.0);\n    }\n    public static void main(String[] args) {\n        System.out.println(formatMoney(4.5));\n        System.out.println(formatMoney(1299L));\n        System.out.println(formatMoney(20, \"€\"));\n    }\n}",
"deeper": "<p>Note <code>formatMoney(20, \"€\")</code>: 20 is an int, and Java widens it to double to match the two-parameter overload. Overload resolution prefers exact matches, then widening, then boxing (int → Integer), then varargs. Ambiguous calls are compile errors.</p>\n<p>Having simpler overloads call the most general one (as in the solution) keeps the logic in one place: a classic way to avoid duplicated code.</p>\n<p>A local variable with the same name as a field <em>shadows</em> it inside that block; IDEs warn about this because it's a common source of confusion.</p>",
"terms": [
[
"overloading",
"Several methods with the same name and different parameters."
],
[
"signature",
"A method's name plus its parameter types."
],
[
"scope",
"The region of code where a variable exists."
],
[
"shadowing",
"A local variable hiding a field with the same name."
],
[
"static field",
"A class-level variable shared by all methods."
]
],
"mistakes": [
"Overloads that differ only in return type.",
"Using a variable outside the block it was declared in.",
"Duplicating logic across overloads instead of delegating."
],
"recap": [
"Same name, different parameters.",
"The compiler picks by argument types.",
"Variables live until the end of their block.",
"Delegate overloads to one implementation."
],
"qs": [
{
"q": "What's printed?",
"w": "Exact matches win.",
"p": 1,
"c": "public class Main {\n    static String f(int x) { return \"int\"; }\n    static String f(long x) { return \"long\"; }\n    public static void main(String[] args) {\n        System.out.println(f(5) + \" \" + f(5L));\n    }\n}",
"a": "int long"
},
{
"q": "What's printed?",
"w": "int widens to double.",
"c": "public class Main {\n    static String f(double x) { return \"double\"; }\n    static String f(String s) { return \"String\"; }\n    public static void main(String[] args) {\n        System.out.println(f(3));\n    }\n}",
"o": [
"double",
"String"
],
"a": 0
},
{
"q": "Can two overloads differ only in return type?",
"w": "Parameters must differ.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The local shadows the field.",
"p": 1,
"c": "public class Main {\n    static int x = 10;\n    public static void main(String[] args) {\n        int x = 3;\n        System.out.println(x);\n    }\n}",
"a": "3"
},
{
"q": "What's printed?",
"w": "A shared static field.",
"p": 1,
"c": "public class Main {\n    static int total = 0;\n    static void add(int n) { total += n; }\n    public static void main(String[] args) {\n        add(4); add(6);\n        System.out.println(total);\n    }\n}",
"a": "10"
},
{
"q": "Where does a variable declared inside a for loop's body stop existing?",
"w": "Block scope.",
"o": [
"At the end of the loop body",
"At the end of main",
"Never"
],
"a": 0
}
],
"exOut": "int 5\ndouble 5.0\ntext \"5\"\npair 5,6\n0\n1\ncalls: 4"
},
{
"t": "Recursion",
"m": 14,
"b": "<p>A <strong>recursive</strong> method calls itself on a smaller version of the problem. Every recursive method needs:</p>\n<ol><li>A <strong>base case</strong> that returns without recursing.</li><li>A <strong>recursive case</strong> that moves toward the base case.</li></ol>\n<pre><code>static int factorial(int n) {\n    if (n &lt;= 1) return 1;            // base case\n    return n * factorial(n - 1);     // recursive case\n}</code></pre>\n<p>Each call waits on the <strong>call stack</strong> until the inner call returns. Without a reachable base case, calls pile up until Java throws <code>StackOverflowError</code>.</p>\n<p>Recursion shines on problems that contain smaller copies of themselves: tree structures (folders, comments, menus), divide-and-conquer algorithms (merge sort, binary search), and backtracking (puzzles). For simple counting loops, a loop is usually clearer and cheaper.</p>",
"ex": "public class Main {\n    static int sumDigits(int n) {\n        if (n < 10) return n;\n        return n % 10 + sumDigits(n / 10);\n    }\n    static String reverse(String s) {\n        if (s.length() <= 1) return s;\n        return reverse(s.substring(1)) + s.charAt(0);\n    }\n    static long fib(int n) {\n        return n < 2 ? n : fib(n - 1) + fib(n - 2);\n    }\n    public static void main(String[] args) {\n        System.out.println(sumDigits(2026));\n        System.out.println(reverse(\"stressed\"));\n        System.out.println(fib(20));\n    }\n}",
"task": "<p>Write recursive <code>static int power(int base, int exp)</code> (exp ≥ 0, no loops, no Math.pow) and <code>static boolean isPalindrome(String s)</code> (compare first and last characters, recurse on the middle). Print <code>power(2, 10)</code>, <code>isPalindrome(\"racecar\")</code> and <code>isPalindrome(\"gym\")</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        System.out.println(power(2, 10));\n        System.out.println(isPalindrome(\"racecar\"));\n        System.out.println(isPalindrome(\"gym\"));\n    }\n}",
"ck": "assert(!/for\\s*\\(|while\\s*\\(|Math\\.pow/.test(code), \"Use recursion: no loops or Math.pow.\");\nassert(/power\\s*\\([^)]*exp\\s*-\\s*1/.test(code) || /power\\s*\\([^)]*exp\\s*\\/\\s*2/.test(code), \"power should call itself with a smaller exponent.\");\nassert(/isPalindrome\\s*\\(\\s*s\\.substring/.test(code), \"isPalindrome should call itself on the middle substring.\");\nassert(out.trim() === \"1024\\ntrue\\nfalse\", \"Print 1024, true, false.\");",
"h": "if (s.length() <= 1) return true; return s.charAt(0) == s.charAt(s.length() - 1) && isPalindrome(s.substring(1, s.length() - 1));",
"s": "public class Main {\n    static int power(int base, int exp) {\n        if (exp == 0) return 1;\n        return base * power(base, exp - 1);\n    }\n    static boolean isPalindrome(String s) {\n        if (s.length() <= 1) return true;\n        return s.charAt(0) == s.charAt(s.length() - 1) && isPalindrome(s.substring(1, s.length() - 1));\n    }\n    public static void main(String[] args) {\n        System.out.println(power(2, 10));\n        System.out.println(isPalindrome(\"racecar\"));\n        System.out.println(isPalindrome(\"gym\"));\n    }\n}",
"deeper": "<p>The naive <code>fib</code> in the example recomputes the same values exponentially many times (fib(40) makes over 300 million calls). Storing computed results (<strong>memoization</strong>) or a simple loop makes it linear: a first taste of dynamic programming.</p>\n<p>Exponentiation by squaring (<code>power(b, e/2)</code> squared) needs only about log₂(e) multiplications instead of e: the same idea that makes RSA encryption feasible with huge exponents.</p>\n<p>Java doesn't optimise tail calls, so very deep recursion (tens of thousands of levels) overflows the stack where a loop wouldn't.</p>",
"terms": [
[
"recursion",
"A method solving a problem by calling itself on a smaller version."
],
[
"base case",
"The case that returns without recursing."
],
[
"call stack",
"The stack of method calls waiting to return."
],
[
"StackOverflowError",
"Thrown when calls nest too deeply."
],
[
"memoization",
"Caching results to avoid recomputation."
]
],
"mistakes": [
"Missing or unreachable base case.",
"Recursive calls that don't shrink the problem.",
"Using naive recursion where it recomputes exponentially."
],
"recap": [
"Base case + smaller recursive case.",
"Each call waits on the stack.",
"Great for trees and divide-and-conquer.",
"Watch for exponential recomputation."
],
"qs": [
{
"q": "What's printed?",
"w": "5 + 4 + 3 + 2 + 1.",
"p": 1,
"c": "public class Main {\n    static int f(int n) { return n == 0 ? 0 : n + f(n - 1); }\n    public static void main(String[] args) {\n        System.out.println(f(5));\n    }\n}",
"a": "15"
},
{
"q": "What's printed?",
"w": "One star per level.",
"p": 1,
"c": "public class Main {\n    static String stars(int n) { return n == 0 ? \"\" : \"*\" + stars(n - 1); }\n    public static void main(String[] args) {\n        System.out.println(stars(4));\n    }\n}",
"a": "****"
},
{
"q": "What happens if a recursive method never reaches its base case?",
"w": "The stack fills up.",
"o": [
"StackOverflowError",
"It returns 0",
"An infinite loop with no error"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Three a's.",
"p": 1,
"c": "public class Main {\n    static int count(String s, char c) {\n        if (s.isEmpty()) return 0;\n        return (s.charAt(0) == c ? 1 : 0) + count(s.substring(1), c);\n    }\n    public static void main(String[] args) {\n        System.out.println(count(\"banana\", 'a'));\n    }\n}",
"a": "3"
},
{
"q": "What's the name for caching results of recursive calls?",
"w": "Avoids recomputation.",
"a": [
"memoization",
"memoisation"
]
},
{
"q": "Which problem suits recursion best?",
"w": "Self-similar structure.",
"o": [
"Walking a folder tree",
"Summing 1 to 10",
"Printing hello"
],
"a": 0
}
],
"exOut": "10\ndesserts\n6765"
},
{
"t": "The Math class and random numbers",
"m": 12,
"b": "<p><code>java.lang.Math</code> (no import needed) provides static methods:</p>\n<table><tr><td><code>Math.abs</code>, <code>Math.max</code>, <code>Math.min</code></td><td>absolute value, larger, smaller</td></tr>\n<tr><td><code>Math.pow(b, e)</code>, <code>Math.sqrt</code>, <code>Math.cbrt</code>, <code>Math.hypot</code></td><td>powers and roots (return doubles)</td></tr>\n<tr><td><code>Math.round</code>, <code>Math.floor</code>, <code>Math.ceil</code></td><td>rounding</td></tr>\n<tr><td><code>Math.PI</code>, <code>Math.E</code></td><td>constants</td></tr>\n<tr><td><code>Math.floorMod</code>, <code>Math.clamp</code> (Java 21)</td><td>positive remainder, clamp to a range</td></tr></table>\n<p>For random numbers, use <code>java.util.Random</code>: <code>rng.nextInt(6) + 1</code> rolls a die (0–5 plus 1). Creating it with a <strong>seed</strong> (<code>new Random(42)</code>) makes the sequence reproducible, essential for tests and simulations you want to replay. <code>Math.random()</code> gives a double in [0, 1) without a seed.</p>",
"ex": "import java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(3, 9) + \" \" + Math.abs(-4.5) + \" \" + Math.pow(2, 8));\n        System.out.println(Math.sqrt(144) + \" \" + Math.ceil(4.1) + \" \" + Math.floor(4.9));\n        System.out.printf(\"%.4f%n\", Math.PI);\n        Random rng = new Random(7);\n        for (int i = 0; i < 5; i++) System.out.print((rng.nextInt(6) + 1) + \" \");\n        System.out.println();\n    }\n}",
"task": "<p>Simulate rolling two dice 1,000 times with <code>new Random(2026)</code> (use <code>nextInt(6) + 1</code> for each die). Count how often the total is 7, and print <code>Sevens: N</code> and the percentage <code>That's P%</code> rounded to one decimal. Because the seed is fixed, the result is the same on every run (and on your Mac).</p>",
"st": "import java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        Random rng = new Random(2026);\n\n    }\n}",
"ck": "assert(/nextInt\\(\\s*6\\s*\\)\\s*\\+\\s*1/.test(code), \"Roll each die with nextInt(6) + 1.\");\nassert(/new\\s+Random\\(\\s*2026\\s*\\)/.test(code), \"Keep the seed 2026.\");\nconst m = out.trim().match(/^Sevens: (\\d+)\\nThat's (\\d+\\.\\d)%$/);\nassert(m, \"Print Sevens: N then That's P% (one decimal).\");\nassert(Math.abs(Number(m[1]) / 10 - Number(m[2])) < 0.06, \"The percentage should match the count.\");\nassert(Number(m[1]) > 120 && Number(m[1]) < 220, \"About 1 in 6 rolls should total 7: check your loop runs 1,000 times.\");",
"h": "for (int i = 0; i < 1000; i++) { int total = rng.nextInt(6) + 1 + rng.nextInt(6) + 1; if (total == 7) sevens++; }",
"s": "import java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        Random rng = new Random(2026);\n        int sevens = 0;\n        for (int i = 0; i < 1000; i++) {\n            int total = (rng.nextInt(6) + 1) + (rng.nextInt(6) + 1);\n            if (total == 7) sevens++;\n        }\n        System.out.println(\"Sevens: \" + sevens);\n        System.out.printf(\"That's %.1f%%%n\", sevens / 10.0);\n    }\n}",
"deeper": "<p>The checker accepts any count consistent with the percentage rather than one exact number, but Java's <code>Random</code> algorithm is specified precisely, so with seed 2026 your Mac prints exactly the same count as anyone else's. That determinism is why seeds are used in tests and games with replays.</p>\n<p>Theory says 7 is the most likely total: 6 of the 36 combinations, about 16.7%. Simulation (the Monte Carlo method) estimates probabilities that are hard to compute directly.</p>\n<p><code>Random</code> isn't secure: never use it for passwords or tokens. Use <code>java.security.SecureRandom</code> for anything security-related.</p>",
"terms": [
[
"Math class",
"Built-in static methods for common mathematics."
],
[
"Random",
"A pseudo-random number generator."
],
[
"seed",
"The starting value that determines a random sequence."
],
[
"Monte Carlo simulation",
"Estimating results by random sampling."
],
[
"SecureRandom",
"A cryptographically strong random generator."
]
],
"mistakes": [
"Using Random for security tokens.",
"Forgetting nextInt(n) is 0 to n-1.",
"Expecting Math.pow to return an int."
],
"recap": [
"Math.max, abs, pow, sqrt, round, floor, ceil.",
"new Random(seed) for reproducible sequences.",
"nextInt(6) + 1 for a die.",
"SecureRandom for security."
],
"qs": [
{
"q": "What's printed?",
"w": "pow returns a double.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.pow(3, 2));\n    }\n}",
"a": "9.0"
},
{
"q": "What range does new Random().nextInt(10) produce?",
"w": "The bound is exclusive.",
"o": [
"0 to 9",
"1 to 10",
"0 to 10"
],
"a": 0
},
{
"q": "What's printed?",
"w": "ceil up, floor down.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.ceil(2.01) + \" \" + Math.floor(-2.5));\n    }\n}",
"a": "3.0 -3.0"
},
{
"q": "What's printed?",
"w": "Same seed, same sequence.",
"p": 1,
"c": "import java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        Random a = new Random(5), b = new Random(5);\n        System.out.println(a.nextInt(100) == b.nextInt(100));\n    }\n}",
"a": "true"
},
{
"q": "Which class should generate a password reset token?",
"w": "Cryptographically strong.",
"o": [
"SecureRandom",
"Random",
"Math"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A positive remainder, like a clock.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.floorMod(-1, 7));\n    }\n}",
"a": "6"
}
],
"exOut": "9 4.5 256.0\n12.0 5.0 4.0\n3.1416\n5 3 4 5 5 "
},
{
"t": "Level project: a number-guessing game engine",
"m": 30,
"project": true,
"b": "<p>Build the engine of a number-guessing game, written so it can be tested automatically. Requirements:</p>\n<ul><li><code>static int secretNumber(long seed, int max)</code>: <code>new Random(seed).nextInt(max) + 1</code>.</li><li><code>static String feedback(int guess, int secret)</code>: <code>\"too low\"</code>, <code>\"too high\"</code> or <code>\"correct\"</code>.</li><li><code>static int playOptimally(int secret, int max)</code>: plays the game by <strong>binary search</strong> (guess the middle of the remaining range, narrow it using feedback, recursively or with a loop) and returns the number of guesses taken. Print each guess and its feedback.</li><li>In main, use seed 99 and max 100: print the secret's guesses, then <code>Found in N guesses</code>, then the worst case for max 100 computed with <code>(int) Math.ceil(Math.log(max + 1) / Math.log(2))</code> as <code>Worst case: 7</code>.</li></ul>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        int low = 1, high = 100, secret = 37, guesses = 0;\n        while (true) {\n            int mid = (low + high) / 2;\n            guesses++;\n            if (mid == secret) break;\n            if (mid < secret) low = mid + 1; else high = mid - 1;\n        }\n        System.out.println(guesses);\n    }\n}",
"task": "<p>Build the engine. Your output starts with lines like <code>Guess 50: too high</code> and ends with <code>Found in N guesses</code> and <code>Worst case: 7</code>.</p>",
"st": "import java.util.Random;\n\npublic class Main {\n\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/static\\s+int\\s+secretNumber\\s*\\(\\s*long\\s+seed\\s*,\\s*int\\s+max\\s*\\)/.test(code), \"Declare static int secretNumber(long seed, int max).\");\nassert(/static\\s+String\\s+feedback\\s*\\(\\s*int\\s+guess\\s*,\\s*int\\s+secret\\s*\\)/.test(code), \"Declare static String feedback(int guess, int secret).\");\nassert(/static\\s+int\\s+playOptimally\\s*\\(\\s*int\\s+secret\\s*,\\s*int\\s+max\\s*\\)/.test(code), \"Declare static int playOptimally(int secret, int max).\");\nconst outLines = out.trim().split(\"\\n\");\nassert(outLines[0] === \"Guess 50: too high\" || outLines[0] === \"Guess 50: too low\" || outLines[0] === \"Guess 50: correct\", \"The first guess should be the middle: Guess 50: ...\");\nconst found = outLines.find((l) => /^Found in \\d+ guesses$/.test(l));\nassert(found, \"Print Found in N guesses.\");\nconst n = Number(found.match(/\\d+/)[0]);\nassert(n >= 1 && n <= 7 && outLines.filter((l) => /^Guess \\d+: /.test(l)).length === n, \"The number of Guess lines should match N, at most 7.\");\nassert(/: correct$/.test(outLines[n - 1]), \"The last guess should be correct.\");\nassert(outLines[outLines.length - 1] === \"Worst case: 7\", \"End with Worst case: 7.\");",
"h": "int low = 1, high = max, count = 0; while (low <= high) { int mid = (low + high) / 2; count++; String f = feedback(mid, secret); System.out.println(\"Guess \" + mid + \": \" + f); if (f.equals(\"correct\")) return count; if (f.equals(\"too low\")) low = mid + 1; else high = mid - 1; }",
"s": "import java.util.Random;\n\npublic class Main {\n    static int secretNumber(long seed, int max) {\n        return new Random(seed).nextInt(max) + 1;\n    }\n    static String feedback(int guess, int secret) {\n        if (guess < secret) return \"too low\";\n        if (guess > secret) return \"too high\";\n        return \"correct\";\n    }\n    static int playOptimally(int secret, int max) {\n        int low = 1, high = max, count = 0;\n        while (low <= high) {\n            int mid = (low + high) / 2;\n            count++;\n            String f = feedback(mid, secret);\n            System.out.println(\"Guess \" + mid + \": \" + f);\n            if (f.equals(\"correct\")) return count;\n            if (f.equals(\"too low\")) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n    public static void main(String[] args) {\n        int max = 100;\n        int secret = secretNumber(99, max);\n        int guesses = playOptimally(secret, max);\n        System.out.println(\"Found in \" + guesses + \" guesses\");\n        System.out.println(\"Worst case: \" + (int) Math.ceil(Math.log(max + 1) / Math.log(2)));\n    }\n}",
"deeper": "<p>Binary search halves the remaining range each guess, so it needs at most ⌈log₂(n + 1)⌉ guesses: 7 for 100 numbers, 20 for a million, 30 for a billion. That logarithmic growth is why sorted data can be searched so fast (Level 7 and every database index).</p>\n<p>Separating the game logic (<code>feedback</code>, <code>playOptimally</code>) from input and output is what made it testable: a human player and the automatic player use the same <code>feedback</code> method.</p>\n<p><code>(low + high) / 2</code> can overflow for huge ints; production code writes <code>low + (high - low) / 2</code> (a bug famously present in Java's own Arrays.binarySearch for nine years).</p>",
"terms": [
[
"binary search",
"Repeatedly halving a sorted range to find a target."
],
[
"logarithmic time",
"Work growing like log n as input grows."
],
[
"separation of concerns",
"Keeping logic separate from input/output."
]
],
"mistakes": [
"Off-by-one updates (low = mid instead of mid + 1) causing infinite loops.",
"Mixing game logic with printing and input.",
"Computing the midpoint in a way that can overflow."
],
"recap": [
"Halve the range each guess.",
"At most ⌈log₂(n + 1)⌉ guesses.",
"Keep logic in small testable methods.",
"Seeded Random for reproducible games."
],
"mac": "<p>Add a human mode: read guesses with <code>Scanner(System.in)</code> in a do-while loop, print <code>feedback(guess, secret)</code>, and stop when correct. Use <code>System.nanoTime()</code> as the seed for a different number each game.</p>",
"qs": [
{
"q": "How many guesses does binary search need at most for 1,000 numbers?",
"w": "2¹⁰ = 1024.",
"o": [
"10",
"100",
"500"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Integer division.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int low = 1, high = 10;\n        System.out.println((low + high) / 2);\n    }\n}",
"a": "5"
},
{
"q": "What's printed?",
"w": "⌈log₂ 1001⌉.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((int) Math.ceil(Math.log(1001) / Math.log(2)));\n    }\n}",
"a": "10"
},
{
"q": "Why separate feedback() from printing and input?",
"w": "Separation of concerns.",
"o": [
"So the logic can be reused and tested automatically",
"Java requires it",
"It runs faster"
],
"a": 0
},
{
"q": "What's the safe midpoint formula for huge ints?",
"w": "Avoids overflow.",
"o": [
"low + (high - low) / 2",
"(low + high) / 2",
"high / 2 + low"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Nested ternaries.",
"p": 1,
"c": "public class Main {\n    static String fb(int g, int s) { return g < s ? \"low\" : g > s ? \"high\" : \"ok\"; }\n    public static void main(String[] args) {\n        System.out.println(fb(3, 7) + \" \" + fb(9, 7) + \" \" + fb(7, 7));\n    }\n}",
"a": "low high ok"
}
],
"exOut": "3"
}
],
"predict": [
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int i = 0;\n        while (i < 10) i += 3;\n        System.out.println(i);\n    }\n}",
"o": [
"12",
"9",
"10"
],
"a": "12",
"why": "0, 3, 6, 9, 12."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int c = 0;\n        for (int i = 0; i < 4; i++) for (int j = i; j < 4; j++) c++;\n        System.out.println(c);\n    }\n}",
"o": [
"10",
"16",
"8"
],
"a": "10",
"why": "4 + 3 + 2 + 1."
},
{
"c": "public class Main {\n    static int f(int n) { return n <= 1 ? 1 : f(n - 1) + f(n - 2); }\n    public static void main(String[] args) {\n        System.out.println(f(5));\n    }\n}",
"o": [
"8",
"5",
"13"
],
"a": "8",
"why": "1, 1, 2, 3, 5, 8."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 5; i++) {\n            if (i % 2 == 0) continue;\n            System.out.print(i);\n        }\n        System.out.println();\n    }\n}",
"o": [
"13",
"024",
"1234"
],
"a": "13",
"why": "Odd numbers only."
},
{
"c": "public class Main {\n    static double avg(int a, int b) { return (a + b) / 2; }\n    public static void main(String[] args) {\n        System.out.println(avg(3, 4));\n    }\n}",
"o": [
"3.0",
"3.5",
"3"
],
"a": "3.0",
"why": "Integer division before the return converts to double."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        do { n--; } while (n > 10);\n        System.out.println(n);\n    }\n}",
"o": [
"4",
"5",
"10"
],
"a": "4",
"why": "The body runs once."
},
{
"c": "public class Main {\n    static String f(Object o) { return \"Object\"; }\n    static String f(String s) { return \"String\"; }\n    public static void main(String[] args) {\n        System.out.println(f(\"x\"));\n    }\n}",
"o": [
"String",
"Object"
],
"a": "String",
"why": "The most specific overload wins."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(Math.min(15, 10), 3));\n    }\n}",
"o": [
"10",
"15",
"3"
],
"a": "10",
"why": "min(15, 10) = 10, max(10, 3) = 10."
},
{
"c": "public class Main {\n    static int digits(int n) { return n < 10 ? 1 : 1 + digits(n / 10); }\n    public static void main(String[] args) {\n        System.out.println(digits(90210));\n    }\n}",
"o": [
"5",
"4",
"6"
],
"a": "5",
"why": "Five digits."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        String s = \"\";\n        for (int i = 3; i >= 1; i--) s += i;\n        System.out.println(s);\n    }\n}",
"o": [
"321",
"6",
"123"
],
"a": "321",
"why": "String concatenation."
}
],
"bugs": [
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int i = 0;\n        int sum = 0;\n        while (i < 5) {\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}",
"o": "10",
"tip": "The loop never ends: increment i.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int i = 0;\n        int sum = 0;\n        while (i < 5) {\n            sum += i;\n            i++;\n        }\n        System.out.println(sum);\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {90, 85, 77};\n        for (int i = 0; i <= scores.length; i++) {\n            System.out.println(scores[i]);\n        }\n    }\n}",
"o": "90\n85\n77",
"tip": "Use < length, not <=.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {90, 85, 77};\n        for (int i = 0; i < scores.length; i++) {\n            System.out.println(scores[i]);\n        }\n    }\n}"
},
{
"c": "public class Main {\n    static int factorial(int n) {\n        return n * factorial(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}",
"o": "120",
"tip": "Add a base case.",
"fix": "public class Main {\n    static int factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}"
},
{
"c": "public class Main {\n    static int max(int a, int b) {\n        if (a > b) return a;\n    }\n    public static void main(String[] args) {\n        System.out.println(max(3, 8));\n    }\n}",
"o": "8",
"tip": "Every path must return a value.",
"fix": "public class Main {\n    static int max(int a, int b) {\n        if (a > b) return a;\n        return b;\n    }\n    public static void main(String[] args) {\n        System.out.println(max(3, 8));\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            int square = i * i;\n        }\n        System.out.println(square);\n    }\n}",
"o": "9",
"tip": "square only exists inside the loop: declare it before the loop.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int square = 0;\n        for (int i = 1; i <= 3; i++) {\n            square = i * i;\n        }\n        System.out.println(square);\n    }\n}"
},
{
"c": "public class Main {\n    static boolean isTeen(int age) {\n        return age > 13 && age < 19;\n    }\n    public static void main(String[] args) {\n        System.out.println(isTeen(13) + \" \" + isTeen(19));\n    }\n}",
"o": "true true",
"tip": "Teens are 13 through 19 inclusive: use >= and <=.",
"fix": "public class Main {\n    static boolean isTeen(int age) {\n        return age >= 13 && age <= 19;\n    }\n    public static void main(String[] args) {\n        System.out.println(isTeen(13) + \" \" + isTeen(19));\n    }\n}"
},
{
"c": "public class Main {\n    static void addBonus(int points) {\n        points += 10;\n    }\n    public static void main(String[] args) {\n        int points = 50;\n        addBonus(points);\n        System.out.println(points);\n    }\n}",
"o": "60",
"tip": "Primitives are copied: return the new value and assign it.",
"fix": "public class Main {\n    static int addBonus(int points) {\n        return points + 10;\n    }\n    public static void main(String[] args) {\n        int points = 50;\n        points = addBonus(points);\n        System.out.println(points);\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i == 3) break;\n            System.out.print(i);\n        }\n        System.out.println();\n    }\n}",
"o": "1245",
"tip": "Skip 3 rather than stopping: use continue.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i == 3) continue;\n            System.out.print(i);\n        }\n        System.out.println();\n    }\n}"
}
]
});
