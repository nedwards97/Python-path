/* generated from course-src/java/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Java foundations",
"blurb": "How Java programs are built and run, printing, variables and primitive types, arithmetic and integer division, casting, strings, booleans and comparisons, if/else and modern switch, ending with a receipt calculator. No experience needed.",
"lessons": [
{
"t": "What Java is",
"m": 12,
"b": "<p><strong>Java</strong> is one of the most used programming languages in the world: banking systems, airline bookings, Android apps, Minecraft, and the back ends of companies like Amazon, Netflix and LinkedIn run on it. It's also the language of AP Computer Science A and many university courses.</p>\n<p>Java is <strong>compiled</strong>: the <code>javac</code> compiler checks your whole program and turns it into <em>bytecode</em>, which the <strong>Java Virtual Machine (JVM)</strong> runs. The same bytecode runs on a Mac, Windows or Linux: \"write once, run anywhere\". Because the compiler checks types before running, many mistakes are caught early (like TypeScript, but built in).</p>\n<p>Every Java program lives in a <strong>class</strong>, and starts running at the <code>main</code> method:</p>\n<pre><code>public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}</code></pre>\n<p>For now, treat the first two lines and the closing braces as the required frame; you'll understand every word by Level 3. Statements end with <code>;</code>, and blocks are wrapped in <code>{ }</code>. <code>System.out.println</code> prints a line.</p>\n<p>In this course Java runs on your Mac (see <a href=\"#mac\">On your Mac</a>). Every example's output shown in the app came from the real Java compiler.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Nigel!\");\n        System.out.println(\"Java runs one statement at a time.\");\n    }\n}",
"task": "<p>Write a program that prints exactly two lines: <code>I am learning Java</code> and then <code>It runs on the JVM</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        // print two lines here\n    }\n}",
"ck": "assert(/System\\.out\\.println/.test(code), \"Use System.out.println.\");\nassert(out.trim() === \"I am learning Java\\nIt runs on the JVM\", \"Print exactly:\\nI am learning Java\\nIt runs on the JVM\");",
"h": "Two statements: System.out.println(\"I am learning Java\"); then System.out.println(\"It runs on the JVM\");",
"s": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"I am learning Java\");\n        System.out.println(\"It runs on the JVM\");\n    }\n}",
"deeper": "<p>Java was created by James Gosling at Sun Microsystems and released in 1995; Oracle bought Sun in 2010. A new version ships every six months, and every two years one becomes a <strong>Long-Term Support (LTS)</strong> release: Java 17 (2021), 21 (2023) and 25 (2025). This course uses features available in Java 21 and later.</p>\n<p>The JVM doesn't just interpret bytecode: its <strong>just-in-time (JIT) compiler</strong> watches which code runs most and compiles it to optimised machine code while the program runs, which is why long-running Java servers are very fast.</p>\n<p>Other languages run on the JVM too: Kotlin (Android's preferred language), Scala and Clojure all compile to the same bytecode and can use Java libraries.</p>",
"terms": [
[
"Java",
"A compiled, statically typed, object-oriented language that runs on the JVM."
],
[
"JVM",
"The Java Virtual Machine, which runs compiled bytecode."
],
[
"bytecode",
"The portable instructions the Java compiler produces."
],
[
"class",
"The unit every Java program is organised into."
],
[
"main method",
"Where a Java program starts running."
]
],
"mistakes": [
"Forgetting the semicolon at the end of a statement.",
"Writing system.out.println (Java is case-sensitive: System).",
"Missing a closing brace, so the compiler reports an error far from the real problem."
],
"recap": [
"Java compiles to bytecode that runs on the JVM.",
"Programs live in classes and start at main.",
"System.out.println prints a line.",
"Statements end with ; and blocks use { }."
],
"qs": [
{
"q": "What does the Java compiler produce?",
"w": "The JVM runs it on any OS.",
"o": [
"Bytecode for the JVM",
"Python code",
"HTML"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Statements run top to bottom.",
"p": 1,
"pl": "1",
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"A\");\n        System.out.println(\"B\");\n    }\n}",
"a": "A"
},
{
"q": "Which method does every Java program start at?",
"w": "public static void main(String[] args).",
"a": "main"
},
{
"q": "Which current Java version is the newest LTS release?",
"w": "LTS: 17, 21, 25.",
"o": [
"Java 25",
"Java 8",
"Java 19"
],
"a": 0
},
{
"q": "What's printed on the second line?",
"w": "+ joins text and numbers.",
"p": 1,
"pl": "2",
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello\");\n        System.out.println(\"Java \" + 21);\n    }\n}",
"a": "Java 21"
},
{
"q": "What character ends most Java statements?",
"w": "Forgetting it is a compile error.",
"a": [
";",
"semicolon"
]
}
],
"exOut": "Hello, Nigel!\nJava runs one statement at a time."
},
{
"t": "Printing and strings",
"m": 12,
"b": "<p>Text in Java is a <code>String</code>, written in double quotes. A few printing tools:</p>\n<ul><li><code>System.out.println(x)</code>: prints x and then a new line.</li><li><code>System.out.print(x)</code>: prints without a new line.</li><li><code>+</code> joins strings (and converts numbers to text): <code>\"Reps: \" + 12</code>.</li><li><strong>Escape sequences</strong> inside strings: <code>\\n</code> new line, <code>\\t</code> tab, <code>\\\"</code> a quote, <code>\\\\</code> a backslash.</li><li><code>System.out.printf</code> / <code>String.format</code> format values: <code>printf(\"%.2f%n\", 3.14159)</code> prints <code>3.14</code>.</li></ul>\n<p>Single quotes are for single characters (<code>char</code>): <code>'A'</code>. A string uses double quotes, even for one letter: <code>\"A\"</code>.</p>\n<p>Careful with <code>+</code> and numbers: <code>\"1\" + 2 + 3</code> is <code>\"123\"</code> (left to right, text first), but <code>1 + 2 + \"3\"</code> is <code>\"33\"</code>.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"Squat \");\n        System.out.println(\"5x5\");\n        System.out.println(\"Name:\\tNigel\\nGoal:\\t\\\"consistency\\\"\");\n        System.out.println(\"Total: \" + 3 + 4);\n        System.out.println(\"Total: \" + (3 + 4));\n        System.out.printf(\"Price: $%.2f%n\", 4.5);\n    }\n}",
"task": "<p>Print this receipt exactly (use <code>\\t</code> between item and price, and <code>printf</code> with <code>%.2f</code> for the total):</p>\n<pre><code>Coffee\t$3.50\nBagel\t$2.25\nTotal: $5.75</code></pre>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/printf|String\\.format/.test(code) && /%\\.2f/.test(code), \"Print the total with printf and %.2f.\");\nassert(/\\\\t/.test(code), \"Use \\\\t for the tabs.\");\nassert(out.replace(/\\s+$/, \"\") === \"Coffee\\t$3.50\\nBagel\\t$2.25\\nTotal: $5.75\", \"Match the receipt exactly (tabs between item and price).\");",
"h": "System.out.println(\"Coffee\\t$3.50\"); ... System.out.printf(\"Total: $%.2f%n\", 3.50 + 2.25);",
"s": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Coffee\\t$3.50\");\n        System.out.println(\"Bagel\\t$2.25\");\n        System.out.printf(\"Total: $%.2f%n\", 3.50 + 2.25);\n    }\n}",
"deeper": "<p><code>%n</code> in printf is a platform-independent new line (always prefer it over <code>\\n</code> in format strings). Common format codes: <code>%d</code> integers, <code>%s</code> strings, <code>%.2f</code> two decimals, <code>%,d</code> thousands separators, <code>%5d</code> right-aligned in 5 characters.</p>\n<p><strong>Text blocks</strong> (Java 15+) write multi-line strings naturally: <code>\"\"\"</code> on its own line, then the text, then <code>\"\"\"</code>. Indentation is trimmed automatically.</p>\n<p>Strings are immutable in Java: methods like <code>toUpperCase()</code> return a new String rather than changing the original.</p>",
"terms": [
[
"String",
"A sequence of characters, in double quotes."
],
[
"println / print",
"Print with or without a new line."
],
[
"escape sequence",
"A backslash code like \\n or \\t inside a string."
],
[
"printf",
"Formatted printing with codes like %d and %.2f."
],
[
"concatenation",
"Joining strings with +."
]
],
"mistakes": [
"Using single quotes for strings.",
"Forgetting parentheses around arithmetic inside string concatenation.",
"Using \\n instead of %n in printf format strings."
],
"recap": [
"println adds a new line; print doesn't.",
"+ joins strings, left to right.",
"\\n, \\t, \\\", \\\\ escape sequences.",
"printf/String.format for formatting."
],
"qs": [
{
"q": "What's printed?",
"w": "Text first, so everything is joined as text.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"1\" + 2 + 3);\n    }\n}",
"a": "123"
},
{
"q": "What's printed?",
"w": "1 + 2 is 3 first, then \"3\" is joined.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(1 + 2 + \"3\");\n    }\n}",
"a": "33"
},
{
"q": "What's printed?",
"w": "printf rounds half up for this value.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%.1f%n\", 2.25);\n    }\n}",
"o": [
"2.3",
"2.2",
"2.25"
],
"a": 0
},
{
"q": "Which escape sequence is a tab?",
"w": "\\n is a new line.",
"a": "\\t"
},
{
"q": "What's printed?",
"w": "print doesn't add new lines.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"A\");\n        System.out.print(\"B\");\n        System.out.println(\"C\");\n    }\n}",
"a": "ABC"
},
{
"q": "Which literal is a char rather than a String?",
"w": "Single quotes, one character.",
"o": [
"'A'",
"\"A\"",
"\"AB\""
],
"a": 0
}
],
"exOut": "Squat 5x5\nName:\tNigel\nGoal:\t\"consistency\"\nTotal: 34\nTotal: 7\nPrice: $4.50"
},
{
"t": "Variables and primitive types",
"m": 14,
"b": "<p>A <strong>variable</strong> stores a value. In Java every variable has a fixed <strong>type</strong>, declared when it's created:</p>\n<pre><code>int reps = 8;\ndouble weightKg = 82.5;\nboolean completed = false;\nchar grade = 'A';\nString name = \"Nigel\";    // String is a class, not a primitive</code></pre>\n<p>The eight <strong>primitive types</strong>:</p>\n<table><tr><th>Type</th><th>Holds</th></tr>\n<tr><td><code>int</code></td><td>whole numbers, about ±2.1 billion (the default choice)</td></tr>\n<tr><td><code>long</code></td><td>bigger whole numbers (suffix <code>L</code>: <code>9_000_000_000L</code>)</td></tr>\n<tr><td><code>double</code></td><td>decimals (the default for decimals)</td></tr>\n<tr><td><code>float</code></td><td>less precise decimals (suffix <code>f</code>)</td></tr>\n<tr><td><code>boolean</code></td><td><code>true</code> / <code>false</code></td></tr>\n<tr><td><code>char</code></td><td>one character</td></tr>\n<tr><td><code>byte</code>, <code>short</code></td><td>small whole numbers (rarely needed)</td></tr></table>\n<p>A variable's type can't change: assigning a String to an int is a compile error. <code>var</code> (Java 10+) lets the compiler infer the type from the initial value: <code>var count = 0;</code> is still an int. <code>final</code> makes a variable a constant: <code>final double TAX_RATE = 0.0875;</code>.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        int sets = 4;\n        int reps = 8;\n        double weight = 135.5;\n        final String EXERCISE = \"Bench press\";\n        var volume = sets * reps * weight;\n        System.out.println(EXERCISE + \": \" + volume + \" lb total\");\n        sets = sets + 1;\n        System.out.println(\"Now \" + sets + \" sets\");\n        System.out.println(Integer.MAX_VALUE);\n    }\n}",
"task": "<p>Declare <code>int steps = 8432</code>, <code>int goal = 10000</code>, <code>double distanceKm = 6.1</code> and <code>boolean goalMet = steps &gt;= goal</code>. Make the goal a constant with <code>final</code>. Print <code>8432 steps, 6.1 km, goal met: false</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/int\\s+steps\\s*=\\s*8432/.test(code) && /final\\s+int\\s+goal\\s*=\\s*10000/.test(code), \"Declare int steps = 8432 and final int goal = 10000.\");\nassert(/double\\s+distanceKm\\s*=\\s*6\\.1/.test(code) && /boolean\\s+goalMet\\s*=/.test(code), \"Declare double distanceKm and boolean goalMet.\");\nassert(out.trim() === \"8432 steps, 6.1 km, goal met: false\", \"Print: 8432 steps, 6.1 km, goal met: false\");",
"h": "boolean goalMet = steps >= goal; System.out.println(steps + \" steps, \" + distanceKm + \" km, goal met: \" + goalMet);",
"s": "public class Main {\n    public static void main(String[] args) {\n        int steps = 8432;\n        final int goal = 10000;\n        double distanceKm = 6.1;\n        boolean goalMet = steps >= goal;\n        System.out.println(steps + \" steps, \" + distanceKm + \" km, goal met: \" + goalMet);\n    }\n}",
"deeper": "<p>Java's naming conventions: <code>camelCase</code> for variables and methods, <code>PascalCase</code> for classes, <code>UPPER_SNAKE_CASE</code> for constants. Underscores in numbers are allowed for readability: <code>1_000_000</code>.</p>\n<p>Primitives hold the value directly; everything else (String, arrays, your own classes) is a <strong>reference</strong> to an object. That difference matters for <code>==</code> (next lessons) and for how values are passed to methods.</p>\n<p>Local variables must be assigned before use: <code>int x; System.out.println(x);</code> is a compile error (\"variable x might not have been initialized\"), one of many mistakes javac catches for you.</p>",
"terms": [
[
"variable",
"A named storage location with a fixed type."
],
[
"primitive type",
"One of Java's eight basic value types, like int and double."
],
[
"var",
"Lets the compiler infer a local variable's type."
],
[
"final",
"Makes a variable impossible to reassign."
],
[
"reference type",
"A type whose variables point to objects, like String."
]
],
"mistakes": [
"Assigning a value of the wrong type.",
"Using a variable before giving it a value.",
"Using float or long without the f or L suffix."
],
"recap": [
"Every variable has a fixed type.",
"int and double are the defaults for numbers.",
"var infers; final makes constants.",
"String is a class, not a primitive."
],
"qs": [
{
"q": "Which type should you use for a count of people?",
"w": "Whole numbers.",
"o": [
"int",
"double",
"String"
],
"a": 0
},
{
"q": "What's printed?",
"w": "a is updated.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        a = a + 3;\n        System.out.println(a);\n    }\n}",
"a": "8"
},
{
"q": "What's printed?",
"w": "var infers double, so the result prints with .0.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        var price = 2.5;\n        System.out.println(price * 2);\n    }\n}",
"a": "5.0"
},
{
"q": "Which keyword makes a variable a constant?",
"w": "final double TAX = 0.08;",
"a": "final"
},
{
"q": "How many primitive types does Java have?",
"w": "byte, short, int, long, float, double, boolean, char.",
"o": [
"8",
"4",
"12"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Underscores are just for readability.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        long big = 3_000_000_000L;\n        System.out.println(big / 1_000_000);\n    }\n}",
"a": "3000"
}
],
"exOut": "Bench press: 4336.0 lb total\nNow 5 sets\n2147483647"
},
{
"t": "Arithmetic, integer division and casting",
"m": 14,
"b": "<p>Java's arithmetic operators: <code>+ - * /</code> and <code>%</code> (remainder). The big surprise for beginners: <strong>integer division</strong>. When both sides are ints, <code>/</code> drops the decimal part:</p>\n<pre><code>7 / 2      // 3   (not 3.5)\n7 % 2      // 1   (the remainder)\n7.0 / 2    // 3.5 (one double makes it decimal division)</code></pre>\n<p><strong>Casting</strong> converts between types: <code>(double) total / count</code> makes the division decimal; <code>(int) 3.99</code> truncates to 3 (it doesn't round; use <code>Math.round</code> for that). Java widens automatically when it's safe (int → double), but narrowing (double → int) needs an explicit cast because data can be lost.</p>\n<p>Shortcuts: <code>x += 5</code>, <code>x -= 1</code>, <code>x *= 2</code>, <code>x++</code>, <code>x--</code>. And beware <strong>overflow</strong>: <code>Integer.MAX_VALUE + 1</code> silently wraps to a large negative number; use <code>long</code> (or <code>Math.addExact</code>, which throws) for big values.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        int totalMinutes = 137;\n        int hours = totalMinutes / 60;\n        int minutes = totalMinutes % 60;\n        System.out.println(hours + \"h \" + minutes + \"m\");\n        int scoreSum = 263, tests = 3;\n        System.out.println(scoreSum / tests);\n        System.out.println((double) scoreSum / tests);\n        System.out.println((int) 9.99 + \" vs \" + Math.round(9.99));\n        System.out.println(Integer.MAX_VALUE + 1);\n    }\n}",
"task": "<p>A shift ran 467 minutes. Print it as hours and minutes (<code>7h 47m</code>) using <code>/</code> and <code>%</code>. Then compute the average of the scores 88, 92 and 79 as a decimal (cast so it isn't integer division) and print it rounded to one decimal with printf: <code>Average: 86.3</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        int shiftMinutes = 467;\n        int a = 88, b = 92, c = 79;\n\n    }\n}",
"ck": "assert(/%\\s*60/.test(code) && /\\/\\s*60/.test(code), \"Use / 60 and % 60.\");\nassert(/\\(double\\)/.test(code), \"Cast to double for the average.\");\nassert(out.trim() === \"7h 47m\\nAverage: 86.3\", \"Print 7h 47m then Average: 86.3\");",
"h": "double avg = (double) (a + b + c) / 3; System.out.printf(\"Average: %.1f%n\", avg);",
"s": "public class Main {\n    public static void main(String[] args) {\n        int shiftMinutes = 467;\n        int a = 88, b = 92, c = 79;\n        System.out.println(shiftMinutes / 60 + \"h \" + shiftMinutes % 60 + \"m\");\n        double avg = (double) (a + b + c) / 3;\n        System.out.printf(\"Average: %.1f%n\", avg);\n    }\n}",
"deeper": "<p>Why does Java do integer division? Because ints have no fractional part, and the CPU's integer division instruction is fast and exact. It's often exactly what you want (pages of results, minutes to hours); just be deliberate.</p>\n<p><code>%</code> with negative numbers keeps the sign of the left side: <code>-7 % 3</code> is <code>-1</code>. <code>Math.floorMod(-7, 3)</code> gives <code>2</code>, which is what you want for things like wrapping around a clock.</p>\n<p>Floating-point numbers can't represent most decimals exactly: <code>0.1 + 0.2</code> prints <code>0.30000000000000004</code>. For money, professional Java code uses <code>long</code> cents or <code>java.math.BigDecimal</code>.</p>",
"terms": [
[
"integer division",
"Division of two ints, which drops the remainder."
],
[
"modulo (%)",
"The remainder after division."
],
[
"cast",
"Converting a value to another type, like (double) x."
],
[
"widening / narrowing",
"Safe automatic conversion / lossy explicit conversion."
],
[
"overflow",
"A result too big for its type, wrapping around."
]
],
"mistakes": [
"Expecting 7 / 2 to be 3.5.",
"Casting after the division: (double) (a / b) is already truncated.",
"Using (int) to round."
],
"recap": [
"int / int drops decimals.",
"% gives the remainder.",
"Cast before dividing for decimals.",
"Watch for overflow; use long or BigDecimal."
],
"qs": [
{
"q": "What's printed?",
"w": "Integer division.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(17 / 5);\n    }\n}",
"a": "3"
},
{
"q": "What's printed?",
"w": "17 = 3 × 5 + 2.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(17 % 5);\n    }\n}",
"a": "2"
},
{
"q": "What's printed?",
"w": "The int division happens first.",
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((double) (7 / 2));\n    }\n}",
"o": [
"3.0",
"3.5",
"3"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Casting truncates.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((int) 4.99);\n    }\n}",
"a": "4"
},
{
"q": "What's printed?",
"w": "(10 + 5) × 2.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int x = 10;\n        x += 5;\n        x *= 2;\n        System.out.println(x);\n    }\n}",
"a": "30"
},
{
"q": "Which is the safe way to round 2.5 to the nearest whole number?",
"w": "Casting truncates.",
"o": [
"Math.round(2.5)",
"(int) 2.5",
"2.5 / 1"
],
"a": 0
}
],
"exOut": "2h 17m\n87\n87.66666666666667\n9 vs 10\n-2147483648"
},
{
"t": "Strings and their methods",
"m": 14,
"b": "<p><code>String</code> is a class with dozens of useful methods. Characters are numbered from <strong>0</strong>:</p>\n<table><tr><td><code>s.length()</code></td><td>number of characters</td></tr>\n<tr><td><code>s.charAt(i)</code></td><td>the char at index i</td></tr>\n<tr><td><code>s.substring(a, b)</code></td><td>characters from a up to (not including) b</td></tr>\n<tr><td><code>s.indexOf(\"x\")</code></td><td>first position of x, or -1</td></tr>\n<tr><td><code>s.toUpperCase()</code>, <code>toLowerCase()</code>, <code>trim()</code>, <code>strip()</code></td><td>new, transformed strings</td></tr>\n<tr><td><code>s.contains(\"x\")</code>, <code>startsWith</code>, <code>endsWith</code></td><td>tests</td></tr>\n<tr><td><code>s.replace(\"a\", \"b\")</code>, <code>s.split(\",\")</code>, <code>String.join(\"-\", parts)</code></td><td>transform, split, join</td></tr>\n<tr><td><code>s.repeat(3)</code>, <code>s.isBlank()</code></td><td>Java 11+ helpers</td></tr></table>\n<p><strong>Comparing strings:</strong> use <code>a.equals(b)</code> (or <code>equalsIgnoreCase</code>), never <code>==</code>. <code>==</code> checks whether two variables refer to the <em>same object</em>, which can be false even when the text is identical. This is a classic Java bug.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        String email = \"  Nigel.Romero@Example.com \";\n        String clean = email.strip().toLowerCase();\n        int at = clean.indexOf(\"@\");\n        System.out.println(clean);\n        System.out.println(\"User: \" + clean.substring(0, at));\n        System.out.println(\"Domain: \" + clean.substring(at + 1));\n        System.out.println(clean.length() + \" chars, first: \" + clean.charAt(0));\n        String typed = new String(\"yes\");\n        System.out.println(typed == \"yes\");\n        System.out.println(typed.equals(\"yes\"));\n    }\n}",
"task": "<p>Given <code>String sku = \"pb-0012-choc\"</code>, print the parts in this format using string methods (not by typing the answers): <code>Category: PB</code>, <code>Number: 12</code> (parse it with <code>Integer.parseInt</code> to drop the leading zeros), <code>Flavor: choc</code>, and <code>Valid: true</code> where valid means it <code>startsWith(\"pb-\")</code> and the flavor <code>equals</code> one of <code>\"choc\"</code> or <code>\"vanilla\"</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        String sku = \"pb-0012-choc\";\n\n    }\n}",
"ck": "assert(/split\\(|substring\\(/.test(code), \"Use split or substring.\");\nassert(/Integer\\.parseInt/.test(code), \"Use Integer.parseInt for the number.\");\nassert(/\\.equals\\(/.test(code) && !/==\\s*\"/.test(code), \"Compare strings with equals, not ==.\");\nassert(out.trim() === \"Category: PB\\nNumber: 12\\nFlavor: choc\\nValid: true\", \"Print the four lines.\");",
"h": "String[] parts = sku.split(\"-\"); parts[0].toUpperCase(), Integer.parseInt(parts[1]), parts[2]",
"s": "public class Main {\n    public static void main(String[] args) {\n        String sku = \"pb-0012-choc\";\n        String[] parts = sku.split(\"-\");\n        String flavor = parts[2];\n        System.out.println(\"Category: \" + parts[0].toUpperCase());\n        System.out.println(\"Number: \" + Integer.parseInt(parts[1]));\n        System.out.println(\"Flavor: \" + flavor);\n        boolean valid = sku.startsWith(\"pb-\") && (flavor.equals(\"choc\") || flavor.equals(\"vanilla\"));\n        System.out.println(\"Valid: \" + valid);\n    }\n}",
"deeper": "<p>Why does <code>==</code> sometimes \"work\" for strings? String literals are <em>interned</em> (Java reuses one object for identical literals), so <code>\"yes\" == \"yes\"</code> is true. But strings built at run time (from input, files, concatenation, <code>new String</code>) are separate objects. Code that relies on <code>==</code> works in tests and fails in production.</p>\n<p><code>split</code> takes a regular expression: splitting on <code>\".\"</code> needs <code>\"\\\\.\"</code>, because <code>.</code> means \"any character\" in regex.</p>\n<p>Because strings are immutable, building a long string in a loop with <code>+=</code> creates many temporary objects; <code>StringBuilder</code> (Level 2) is the efficient tool.</p>",
"terms": [
[
"index",
"A character's position, starting at 0."
],
[
"substring",
"Part of a string, from a start index up to an end index."
],
[
"equals",
"Compares string contents; == compares object identity."
],
[
"immutable",
"Can't be changed after creation; methods return new strings."
],
[
"Integer.parseInt",
"Converts text like \"12\" to the int 12."
]
],
"mistakes": [
"Comparing strings with ==.",
"Off-by-one: substring's end index is excluded.",
"Splitting on \".\" without escaping it."
],
"recap": [
"Indexes start at 0.",
"substring(a, b) excludes b.",
"equals for contents, never ==.",
"Methods return new strings."
],
"qs": [
{
"q": "What's printed?",
"w": "Indexes 0, 1, 2.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"protein\".substring(0, 3));\n    }\n}",
"a": "pro"
},
{
"q": "What's printed?",
"w": "The first \"na\" starts at index 2.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"banana\".indexOf(\"na\"));\n    }\n}",
"a": "2"
},
{
"q": "How should you compare two strings' text?",
"w": "== compares object identity.",
"o": [
"a.equals(b)",
"a == b",
"a = b"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Strings are immutable; the result was discarded.",
"c": "public class Main {\n    public static void main(String[] args) {\n        String s = \"Gym\";\n        s.toUpperCase();\n        System.out.println(s);\n    }\n}",
"o": [
"Gym",
"GYM"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The empty piece between the commas counts.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"a,b,,c\".split(\",\").length);\n    }\n}",
"a": "4"
},
{
"q": "What's printed?",
"w": "repeat, then the length 1 joined as text.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"ha\".repeat(3) + \"!\".length());\n    }\n}",
"a": "hahaha1"
}
],
"exOut": "nigel.romero@example.com\nUser: nigel.romero\nDomain: example.com\n24 chars, first: n\nfalse\ntrue"
},
{
"t": "Booleans and comparisons",
"m": 12,
"b": "<p>A <code>boolean</code> is <code>true</code> or <code>false</code>. Comparison operators produce booleans: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code> (for numbers and chars; use <code>equals</code> for strings and objects).</p>\n<p>Combine them with logical operators:</p>\n<ul><li><code>&amp;&amp;</code> and: true only if both are true.</li><li><code>||</code> or: true if at least one is true.</li><li><code>!</code> not: flips true and false.</li></ul>\n<p>Java <strong>short-circuits</strong>: in <code>a &amp;&amp; b</code>, if a is false, b isn't evaluated at all (and in <code>a || b</code>, if a is true). That makes guards safe: <code>name != null &amp;&amp; name.length() &gt; 0</code> never crashes on a null name.</p>\n<p>Unlike JavaScript or Python, Java has no \"truthy\" values: <code>if (count)</code> is a compile error; you must write <code>if (count &gt; 0)</code>.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        int age = 19;\n        boolean member = true;\n        double total = 42.0;\n        boolean discount = member && total >= 40;\n        boolean freeDelivery = total >= 50 || member;\n        System.out.println(discount + \" \" + freeDelivery + \" \" + !member);\n        System.out.println(age >= 18 && age < 21);\n        String coupon = null;\n        System.out.println(coupon != null && coupon.startsWith(\"SAVE\"));\n    }\n}",
"task": "<p>A gym day pass is allowed if the person is 16 or older <em>and</em> (has signed the waiver <em>or</em> is with a member). Write the rule as a boolean <code>allowed</code> using <code>&amp;&amp;</code> and <code>||</code>, and print it for each of three people on separate lines: age 17 signed (true), age 15 with a member (false), age 30 not signed and no member (false).</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        int age1 = 17; boolean signed1 = true; boolean withMember1 = false;\n        int age2 = 15; boolean signed2 = false; boolean withMember2 = true;\n        int age3 = 30; boolean signed3 = false; boolean withMember3 = false;\n\n    }\n}",
"ck": "assert(/&&/.test(code) && /\\|\\|/.test(code), \"Use && and ||.\");\nassert(out.trim() === \"true\\nfalse\\nfalse\", \"Print true, false, false on separate lines.\");",
"h": "boolean allowed1 = age1 >= 16 && (signed1 || withMember1);",
"s": "public class Main {\n    public static void main(String[] args) {\n        int age1 = 17; boolean signed1 = true; boolean withMember1 = false;\n        int age2 = 15; boolean signed2 = false; boolean withMember2 = true;\n        int age3 = 30; boolean signed3 = false; boolean withMember3 = false;\n        System.out.println(age1 >= 16 && (signed1 || withMember1));\n        System.out.println(age2 >= 16 && (signed2 || withMember2));\n        System.out.println(age3 >= 16 && (signed3 || withMember3));\n    }\n}",
"deeper": "<p>Operator precedence: <code>!</code> binds tightest, then comparisons, then <code>&amp;&amp;</code>, then <code>||</code>. So <code>a || b &amp;&amp; c</code> means <code>a || (b &amp;&amp; c)</code>. Parentheses make intent obvious; use them.</p>\n<p>Single <code>&amp;</code> and <code>|</code> also work on booleans but don't short-circuit (both sides always run). They're mostly used for bitwise operations on integers.</p>\n<p>Comparing doubles with <code>==</code> is risky because of rounding: <code>0.1 + 0.2 == 0.3</code> is false. Compare with a tolerance: <code>Math.abs(a - b) &lt; 1e-9</code>.</p>",
"terms": [
[
"boolean",
"A true or false value."
],
[
"comparison operator",
"==, !=, <, >, <=, >= producing a boolean."
],
[
"logical operators",
"&& (and), || (or), ! (not)."
],
[
"short-circuit",
"Skipping the right side when the left decides the result."
]
],
"mistakes": [
"Writing if (count) as in JavaScript or Python.",
"Forgetting parentheses with mixed && and ||.",
"Comparing doubles with ==."
],
"recap": [
"Comparisons produce booleans.",
"&&, ||, ! combine them.",
"Short-circuiting guards against null.",
"No truthy values in Java."
],
"qs": [
{
"q": "What's printed?",
"w": "&& first: true || false.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(true || false && false);\n    }\n}",
"a": "true"
},
{
"q": "What's printed?",
"w": "Floating-point rounding.",
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(0.1 + 0.2 == 0.3);\n    }\n}",
"o": [
"false",
"true"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Both are true.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        System.out.println(x > 3 && x < 10);\n    }\n}",
"a": "true"
},
{
"q": "Is if (count) { } valid Java when count is an int?",
"w": "No truthy values.",
"o": [
"No, a boolean is required",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Short-circuit: isEmpty is never called.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        String s = null;\n        System.out.println(s == null || s.isEmpty());\n    }\n}",
"a": "true"
},
{
"q": "Which operator means \"not\"?",
"w": "!member flips it.",
"a": "!"
}
],
"exOut": "true true false\ntrue\nfalse"
},
{
"t": "if, else if and else",
"m": 12,
"b": "<p><code>if</code> runs a block when a condition is true; <code>else if</code> checks further conditions in order; <code>else</code> catches everything left:</p>\n<pre><code>if (score &gt;= 90) {\n    grade = 'A';\n} else if (score &gt;= 80) {\n    grade = 'B';\n} else {\n    grade = 'C';\n}</code></pre>\n<p>Only the <em>first</em> matching branch runs. Conditions must be booleans, in parentheses. Always use braces, even for one line: braceless ifs are a famous source of bugs (Apple's 2014 \"goto fail\" SSL bug was exactly this).</p>\n<p>For simple either/or values, the <strong>ternary</strong> operator is compact: <code>String label = qty == 1 ? \"item\" : \"items\";</code></p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        double bmi = 24.3;\n        String category;\n        if (bmi < 18.5) {\n            category = \"Underweight\";\n        } else if (bmi < 25) {\n            category = \"Healthy range\";\n        } else if (bmi < 30) {\n            category = \"Overweight\";\n        } else {\n            category = \"Obese range\";\n        }\n        System.out.println(category);\n        int qty = 3;\n        System.out.println(qty + \" \" + (qty == 1 ? \"item\" : \"items\"));\n    }\n}",
"task": "<p>Delivery fees: orders of $50 or more are free; orders from $25 up to $50 cost $2.99; smaller orders cost $5.99; and an order of $0 or less is invalid. Write the rule with if / else if / else in a variable <code>fee</code> and print each result with printf <code>%.2f</code>, or <code>invalid</code>, for totals 62.0, 25.0, 9.5 and 0.0 (one per line).</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        double[] totals = {62.0, 25.0, 9.5, 0.0};\n        for (double total : totals) {\n            // decide and print here\n        }\n    }\n}",
"ck": "assert(/else\\s+if/.test(code) && /else\\s*\\{/.test(code), \"Use if / else if / else.\");\nassert(out.trim() === \"0.00\\n2.99\\n5.99\\ninvalid\", \"Print 0.00, 2.99, 5.99 and invalid.\");",
"h": "if (total <= 0) System.out.println(\"invalid\"); else if (total >= 50) ... else if (total >= 25) ... else ...",
"s": "public class Main {\n    public static void main(String[] args) {\n        double[] totals = {62.0, 25.0, 9.5, 0.0};\n        for (double total : totals) {\n            if (total <= 0) {\n                System.out.println(\"invalid\");\n            } else {\n                double fee;\n                if (total >= 50) {\n                    fee = 0;\n                } else if (total >= 25) {\n                    fee = 2.99;\n                } else {\n                    fee = 5.99;\n                }\n                System.out.printf(\"%.2f%n\", fee);\n            }\n        }\n    }\n}",
"deeper": "<p>The starter uses a loop and an array (Levels 1–2) so you can test four cases at once; reading code slightly ahead of what you've learned is normal and useful.</p>\n<p>Order matters in else-if chains: checking <code>total &gt;= 25</code> before <code>total &gt;= 50</code> would charge $2.99 for a $60 order. Write conditions from most specific (or highest threshold) to least.</p>\n<p>Java checks that every path assigns a variable before it's used (<em>definite assignment</em>): if <code>fee</code> could be unassigned on some branch, the program doesn't compile.</p>",
"terms": [
[
"if statement",
"Runs a block only when its condition is true."
],
[
"else if",
"An additional condition checked if earlier ones failed."
],
[
"ternary operator",
"condition ? a : b, choosing a value."
],
[
"definite assignment",
"The compiler's check that variables are set before use."
]
],
"mistakes": [
"Omitting braces.",
"Putting a lower threshold before a higher one.",
"Using = (assignment) instead of == in a condition."
],
"recap": [
"if / else if / else: first match wins.",
"Braces always.",
"Order thresholds carefully.",
"Ternary for simple choices."
],
"qs": [
{
"q": "What's printed?",
"w": "72 > 60.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int t = 72;\n        if (t > 80) System.out.println(\"hot\");\n        else if (t > 60) System.out.println(\"mild\");\n        else System.out.println(\"cold\");\n    }\n}",
"a": "mild"
},
{
"q": "What's printed?",
"w": "7 % 2 is 1.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int n = 7;\n        System.out.println(n % 2 == 0 ? \"even\" : \"odd\");\n    }\n}",
"a": "odd"
},
{
"q": "How many branches of an if / else if / else chain can run?",
"w": "The first match only.",
"o": [
"At most one",
"All that match",
"Exactly two"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two separate ifs: both run.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int score = 95;\n        String g = \"F\";\n        if (score >= 60) g = \"D\";\n        if (score >= 90) g = \"A\";\n        System.out.println(g);\n    }\n}",
"a": "A"
},
{
"q": "Which bug did Apple's 2014 \"goto fail\" involve?",
"w": "Always use braces.",
"o": [
"A braceless if that ran a line unconditionally",
"Integer overflow",
"A missing semicolon"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Not a member.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        boolean member = false;\n        double price = member ? 8.0 : 10.0;\n        System.out.println(price);\n    }\n}",
"a": "10.0"
}
],
"exOut": "Healthy range\n3 items"
},
{
"t": "switch expressions",
"m": 12,
"b": "<p>When one value selects among many cases, modern Java's <strong>switch expression</strong> (Java 14+) is clean and safe:</p>\n<pre><code>String dayType = switch (day) {\n    case \"SAT\", \"SUN\" -&gt; \"weekend\";\n    case \"MON\", \"TUE\", \"WED\", \"THU\", \"FRI\" -&gt; \"weekday\";\n    default -&gt; \"unknown\";\n};</code></pre>\n<ul><li>Arrow cases (<code>-&gt;</code>) don't fall through to the next case.</li><li>Several values can share a case.</li><li>As an <em>expression</em>, it produces a value, and the compiler requires it to cover every possibility (with <code>default</code>, or every enum constant).</li><li>For multi-line cases, use a block with <code>yield</code>: <code>case 3 -&gt; { log(); yield \"three\"; }</code>.</li></ul>\n<p>You'll still see the old style (<code>case 1: ... break;</code>) in existing code; forgetting <code>break</code> there causes \"fall-through\" bugs, which arrow cases eliminate.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        int month = 2;\n        int year = 2028;\n        int days = switch (month) {\n            case 4, 6, 9, 11 -> 30;\n            case 2 -> {\n                boolean leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;\n                yield leap ? 29 : 28;\n            }\n            default -> 31;\n        };\n        System.out.println(\"Days: \" + days);\n    }\n}",
"task": "<p>Use a switch expression to turn a size code into ounces: <code>\"S\"</code> → 12, <code>\"M\"</code> → 16, <code>\"L\"</code> and <code>\"XL\"</code> → 20, anything else → 0. Print the result for each code in the array on its own line.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        String[] codes = {\"S\", \"L\", \"XL\", \"Q\"};\n        for (String code : codes) {\n            int ounces = 0;\n            System.out.println(ounces);\n        }\n    }\n}",
"ck": "assert(/switch\\s*\\(\\s*code\\s*\\)\\s*\\{/.test(code) && /->/.test(code), \"Use a switch expression with arrow cases.\");\nassert(/case\\s+\"L\"\\s*,\\s*\"XL\"/.test(code), \"Share one case between \\\"L\\\" and \\\"XL\\\".\");\nassert(out.trim() === \"12\\n20\\n20\\n0\", \"Print 12, 20, 20, 0.\");",
"h": "int ounces = switch (code) { case \"S\" -> 12; case \"M\" -> 16; case \"L\", \"XL\" -> 20; default -> 0; };",
"s": "public class Main {\n    public static void main(String[] args) {\n        String[] codes = {\"S\", \"L\", \"XL\", \"Q\"};\n        for (String code : codes) {\n            int ounces = switch (code) {\n                case \"S\" -> 12;\n                case \"M\" -> 16;\n                case \"L\", \"XL\" -> 20;\n                default -> 0;\n            };\n            System.out.println(ounces);\n        }\n    }\n}",
"deeper": "<p>Switch works on ints, chars, strings, enums and (since Java 21) any object with <strong>pattern matching</strong>: <code>case Integer i when i &gt; 0 -&gt; ...</code>. You'll use that with sealed types in Level 4.</p>\n<p>The leap-year rule in the example (divisible by 4, except centuries, except every 400 years) is the Gregorian calendar's; Java's <code>java.time.Year.isLeap(year)</code> already implements it.</p>\n<p>Switch on strings compares with <code>equals</code> internally (via hash codes), so it's safe in a way <code>==</code> isn't.</p>",
"terms": [
[
"switch expression",
"A switch that produces a value, with arrow cases."
],
[
"arrow case",
"case X -> ..., which never falls through."
],
[
"yield",
"Returns a value from a block inside a switch expression."
],
[
"fall-through",
"Old-style cases running into the next without break."
]
],
"mistakes": [
"Missing default in a switch expression.",
"Forgetting break in old-style switches.",
"Using switch for range checks (use if/else)."
],
"recap": [
"switch (x) { case A, B -> ...; default -> ...; }",
"Arrow cases don't fall through.",
"yield for block cases.",
"Exhaustiveness is checked."
],
"qs": [
{
"q": "What's printed?",
"w": "3 matches the shared case.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int n = 3;\n        String s = switch (n) { case 1 -> \"one\"; case 2, 3 -> \"few\"; default -> \"many\"; };\n        System.out.println(s);\n    }\n}",
"a": "few"
},
{
"q": "What's printed?",
"w": "Old-style cases fall through without break.",
"c": "public class Main {\n    public static void main(String[] args) {\n        int n = 1;\n        switch (n) {\n            case 1: System.out.print(\"a\");\n            case 2: System.out.print(\"b\");\n            default: System.out.print(\"c\");\n        }\n        System.out.println();\n    }\n}",
"o": [
"abc",
"a",
"ac"
],
"a": 0
},
{
"q": "Which keyword returns a value from a block case?",
"w": "case X -> { ...; yield value; }",
"a": "yield"
},
{
"q": "Do arrow cases fall through?",
"w": "That's their main advantage.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "chars work in switch.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        char g = 'B';\n        int pts = switch (g) { case 'A' -> 4; case 'B' -> 3; case 'C' -> 2; default -> 0; };\n        System.out.println(pts);\n    }\n}",
"a": "3"
},
{
"q": "Why must a switch expression have a default here?",
"w": "Exhaustiveness.",
"o": [
"It must produce a value for every possible input",
"Java requires default everywhere",
"For speed"
],
"a": 0
}
],
"exOut": "Days: 29"
},
{
"t": "Reading input with Scanner",
"m": 12,
"b": "<p>Interactive programs read input with <code>java.util.Scanner</code>:</p>\n<pre><code>import java.util.Scanner;\n\nScanner in = new Scanner(System.in);\nSystem.out.print(\"Your name: \");\nString name = in.nextLine();\nint age = in.nextInt();</code></pre>\n<ul><li><code>nextLine()</code> reads a whole line; <code>next()</code> one word; <code>nextInt()</code>, <code>nextDouble()</code> numbers.</li><li><code>hasNextInt()</code> checks before reading, so bad input doesn't crash with <code>InputMismatchException</code>.</li><li><code>import</code> statements go at the top of the file, before the class.</li></ul>\n<p>A classic gotcha: <code>nextInt()</code> leaves the newline behind, so a following <code>nextLine()</code> returns an empty string. Read whole lines and parse them (<code>Integer.parseInt(in.nextLine().trim())</code>) to avoid it.</p>\n<p>A Scanner can also read from a String, which is how this lesson's checked exercises stay predictable: <code>new Scanner(\"12 7\\n\")</code>. On your Mac, swap in <code>System.in</code> and type the input yourself.</p>",
"ex": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"Nigel\\n3\\n45 50 40\\n\");\n        String name = in.nextLine();\n        int sessions = Integer.parseInt(in.nextLine().trim());\n        int total = 0;\n        for (int i = 0; i < sessions; i++) {\n            total += in.nextInt();\n        }\n        System.out.println(name + \" trained \" + total + \" minutes in \" + sessions + \" sessions\");\n    }\n}",
"task": "<p>Read a list of prices from the Scanner (it contains <code>\"4.50 2.25 abc 3.00\"</code>). Use <code>hasNext()</code> in a loop with <code>hasNextDouble()</code> to add up the valid prices and count skipped tokens (skip invalid ones with <code>next()</code>). Print <code>Total: 9.75 (skipped 1)</code> using printf.</p>",
"st": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"4.50 2.25 abc 3.00\");\n\n    }\n}",
"ck": "assert(/hasNextDouble\\(\\)/.test(code) && /nextDouble\\(\\)/.test(code), \"Use hasNextDouble() and nextDouble().\");\nassert(/while\\s*\\(\\s*in\\.hasNext\\(\\)\\s*\\)/.test(code), \"Loop with while (in.hasNext()).\");\nassert(out.trim() === \"Total: 9.75 (skipped 1)\", \"Print Total: 9.75 (skipped 1)\");",
"h": "while (in.hasNext()) { if (in.hasNextDouble()) total += in.nextDouble(); else { in.next(); skipped++; } }",
"s": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"4.50 2.25 abc 3.00\");\n        double total = 0;\n        int skipped = 0;\n        while (in.hasNext()) {\n            if (in.hasNextDouble()) {\n                total += in.nextDouble();\n            } else {\n                in.next();\n                skipped++;\n            }\n        }\n        System.out.printf(\"Total: %.2f (skipped %d)%n\", total, skipped);\n    }\n}",
"deeper": "<p>The example and starter use a <code>for</code> and a <code>while</code> loop, covered properly in Level 1. Input handling is where programs meet messy reality: validating before parsing is a habit worth forming now.</p>\n<p>Scanner's number parsing is locale-sensitive: on a Mac set to a European region, <code>nextDouble()</code> may expect <code>4,50</code>. <code>in.useLocale(java.util.Locale.US)</code> makes it predictable.</p>\n<p>For larger programs, input usually comes from files, command-line arguments (<code>args</code>) or web requests rather than typing; you'll read files in Level 7.</p>",
"terms": [
[
"Scanner",
"A class for reading text input token by token or line by line."
],
[
"import",
"Makes a class from another package available."
],
[
"token",
"A piece of input separated by whitespace."
],
[
"InputMismatchException",
"Thrown when input doesn't match the type requested."
]
],
"mistakes": [
"Mixing nextInt() and nextLine() and getting an empty line.",
"Reading numbers without checking hasNextInt().",
"Forgetting import java.util.Scanner."
],
"recap": [
"new Scanner(System.in) for keyboard input.",
"nextLine, next, nextInt, nextDouble.",
"hasNextX() before reading.",
"Read lines and parse to avoid newline bugs."
],
"qs": [
{
"q": "What's printed?",
"w": "The second number is skipped.",
"p": 1,
"c": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"10 20 30\");\n        int a = in.nextInt();\n        in.nextInt();\n        System.out.println(a + in.nextInt());\n    }\n}",
"a": "40"
},
{
"q": "What's printed?",
"w": "next() reads one word.",
"c": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"Ada Lovelace\\nLondon\");\n        System.out.println(in.next());\n    }\n}",
"o": [
"Ada",
"Ada Lovelace",
"London"
],
"a": 0
},
{
"q": "Which method checks whether the next token is an int?",
"w": "Check before reading.",
"a": [
"hasNextInt",
"hasNextInt()"
]
},
{
"q": "Where do import statements go?",
"w": "Before the class declaration.",
"o": [
"At the top of the file, before the class",
"Inside main",
"At the end of the file"
],
"a": 0
},
{
"q": "What's printed?",
"w": "nextLine returns the rest of the \"5\" line: empty.",
"p": 1,
"c": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"5\\nhello\");\n        int n = in.nextInt();\n        String rest = in.nextLine();\n        System.out.println(\"[\" + rest + \"]\");\n    }\n}",
"a": "[]"
},
{
"q": "Which exception does nextInt() throw on \"abc\"?",
"w": "parseInt throws NumberFormatException instead.",
"o": [
"InputMismatchException",
"NumberFormatException",
"NullPointerException"
],
"a": 0
}
],
"exOut": "Nigel trained 135 minutes in 3 sessions"
},
{
"t": "Level project: a receipt calculator",
"m": 30,
"project": true,
"b": "<p>Build a receipt calculator for a small café. Requirements:</p>\n<ul><li>Constants: <code>final double TAX_RATE = 0.0875</code> and <code>final double MEMBER_DISCOUNT = 0.10</code>.</li><li>Read the order from a Scanner over this text (each line: item name, quantity, unit price):<br><code>Latte 2 4.50</code><br><code>Bagel 1 2.25</code><br><code>Oat cookie 3 1.75</code><br>Item names may contain spaces: the last two tokens are the quantity and price (use <code>lastIndexOf(' ')</code> or split and join).</li><li>Print each line as <code>%-12s x%d %7.2f</code> (name, quantity, line total).</li><li>The customer is a member (<code>boolean member = true</code>): apply the discount to the subtotal before tax.</li><li>Print the summary with a switch expression choosing a thank-you message by the number of items (1 → \"Enjoy!\", 2–5 → \"Thanks for visiting!\", more → \"That's a feast!\").</li></ul>\n<p>Expected output:</p>\n<pre><code>Latte        x2    9.00\nBagel        x1    2.25\nOat cookie   x3    5.25\nSubtotal: 16.50\nDiscount: -1.65\nTax: 1.30\nTotal: 16.15\nThat's a feast!</code></pre>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        String line = \"Oat cookie 3 1.75\";\n        int last = line.lastIndexOf(' ');\n        int prev = line.lastIndexOf(' ', last - 1);\n        System.out.println(\"[\" + line.substring(0, prev) + \"] [\" + line.substring(prev + 1, last) + \"] [\" + line.substring(last + 1) + \"]\");\n        System.out.printf(\"%-12s|%7.2f|%n\", \"Bagel\", 2.25);\n    }\n}",
"task": "<p>Build the receipt calculator.</p>",
"st": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"Latte 2 4.50\\nBagel 1 2.25\\nOat cookie 3 1.75\\n\");\n\n    }\n}",
"ck": "assert(/final\\s+double\\s+TAX_RATE\\s*=\\s*0\\.0875/.test(code) && /final\\s+double\\s+MEMBER_DISCOUNT\\s*=\\s*0\\.10?/.test(code), \"Declare the two final constants.\");\nassert(/%-12s/.test(code), \"Format lines with %-12s x%d %7.2f.\");\nassert(/switch\\s*\\(/.test(code) && /->/.test(code), \"Choose the message with a switch expression.\");\nassert(out.replace(/\\s+$/, \"\") === \"Latte        x2    9.00\\nBagel        x1    2.25\\nOat cookie   x3    5.25\\nSubtotal: 16.50\\nDiscount: -1.65\\nTax: 1.30\\nTotal: 16.15\\nThat's a feast!\", \"Match the expected receipt exactly.\");",
"h": "Tax is applied to (subtotal - discount): 14.85 × 0.0875 = 1.299…, printed as 1.30; total = 14.85 + tax.",
"s": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(\"Latte 2 4.50\\nBagel 1 2.25\\nOat cookie 3 1.75\\n\");\n        final double TAX_RATE = 0.0875;\n        final double MEMBER_DISCOUNT = 0.10;\n        boolean member = true;\n        double subtotal = 0;\n        int itemCount = 0;\n        while (in.hasNextLine()) {\n            String line = in.nextLine().strip();\n            if (line.isEmpty()) continue;\n            int last = line.lastIndexOf(' ');\n            int prev = line.lastIndexOf(' ', last - 1);\n            String name = line.substring(0, prev);\n            int qty = Integer.parseInt(line.substring(prev + 1, last));\n            double price = Double.parseDouble(line.substring(last + 1));\n            double lineTotal = qty * price;\n            System.out.printf(\"%-12s x%d %7.2f%n\", name, qty, lineTotal);\n            subtotal += lineTotal;\n            itemCount += qty;\n        }\n        double discount = member ? subtotal * MEMBER_DISCOUNT : 0;\n        double tax = (subtotal - discount) * TAX_RATE;\n        double total = subtotal - discount + tax;\n        System.out.printf(\"Subtotal: %.2f%n\", subtotal);\n        System.out.printf(\"Discount: -%.2f%n\", discount);\n        System.out.printf(\"Tax: %.2f%n\", tax);\n        System.out.printf(\"Total: %.2f%n\", total);\n        String message = switch (itemCount) {\n            case 1 -> \"Enjoy!\";\n            case 2, 3, 4, 5 -> \"Thanks for visiting!\";\n            default -> \"That's a feast!\";\n        };\n        System.out.println(message);\n    }\n}",
"deeper": "<p>Printing <code>%.2f</code> rounds for display while the double keeps full precision, so the printed parts can differ from the printed total by a cent. Real POS systems compute in integer cents (or <code>BigDecimal</code>) and round each step by a written rule; you'll do that in later levels.</p>\n<p>Parsing from the right (<code>lastIndexOf</code>) is a neat trick when the left part (names) can contain the separator but the right parts (numbers) can't.</p>\n<p>The default case covers 0 items too (\"That's a feast!\" for an empty order); a real program would handle that separately. Edge cases like that are exactly what testing (Level 7) is for.</p>",
"terms": [
[
"constant",
"A final variable with a fixed value, named in UPPER_CASE."
],
[
"format specifier",
"Codes like %-12s and %7.2f controlling printf output."
],
[
"parsing",
"Converting text into numbers and structured data."
]
],
"mistakes": [
"Applying tax before the discount (check the rules).",
"Splitting on spaces and breaking multi-word names.",
"Hard-coding results instead of computing them."
],
"recap": [
"final constants for rates.",
"Scanner + string methods to parse lines.",
"printf for aligned columns.",
"switch expression for message tiers."
],
"mac": "<p>Change the Scanner to read from <code>System.in</code>, run <code>java Main.java</code>, and type the order lines yourself; press <code>Ctrl+D</code> to end input. Then try a non-member order by setting <code>member = false</code>.</p>",
"qs": [
{
"q": "What's printed?",
"w": "Left-aligned in 5 characters.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"[%-5s]%n\", \"ab\");\n    }\n}",
"a": "[ab   ]"
},
{
"q": "What's printed?",
"w": "Right-aligned, width 5, one decimal.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"[%5.1f]%n\", 3.14159);\n    }\n}",
"a": "[  3.1]"
},
{
"q": "What's printed?",
"w": "After the last space.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        String line = \"Iced tea 2 3.25\";\n        System.out.println(line.substring(line.lastIndexOf(' ') + 1));\n    }\n}",
"a": "3.25"
},
{
"q": "Is the discount applied before or after tax in this project?",
"w": "Tax is on the discounted subtotal.",
"o": [
"Before tax",
"After tax"
],
"a": 0
},
{
"q": "Which method converts \"4.50\" to a double?",
"w": "Integer.parseInt for ints.",
"a": [
"Double.parseDouble",
"Double.parseDouble()"
]
},
{
"q": "Why is computing money in integer cents preferred in real systems?",
"w": "BigDecimal or long cents.",
"o": [
"doubles can't represent most decimal amounts exactly",
"ints are always faster",
"Java has no decimal type"
],
"a": 0
}
],
"exOut": "[Oat cookie] [3] [1.75]\nBagel       |   2.25|"
}
],
"predict": [
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(10 / 4);\n    }\n}",
"o": [
"2",
"2.5",
"3"
],
"a": "2",
"why": "Integer division."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(10 / 4.0);\n    }\n}",
"o": [
"2.5",
"2",
"2.0"
],
"a": "2.5",
"why": "One double makes it decimal."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java\".charAt(2));\n    }\n}",
"o": [
"v",
"a",
"J"
],
"a": "v",
"why": "Index 2 of J-a-v-a."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        x++;\n        x += x;\n        System.out.println(x);\n    }\n}",
"o": [
"12",
"11",
"10"
],
"a": "12",
"why": "6 + 6."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"A\" + 'B' + 1);\n    }\n}",
"o": [
"AB1",
"67",
"A67"
],
"a": "AB1",
"why": "String first: everything joins as text."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println('A' + 'B' + \"1\");\n    }\n}",
"o": [
"1311",
"AB1",
"131"
],
"a": "1311",
"why": "chars add as numbers first: 65 + 66 = 131."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int n = 4;\n        String s = switch (n % 3) { case 0 -> \"fizz\"; case 1 -> \"one\"; default -> \"two\"; };\n        System.out.println(s);\n    }\n}",
"o": [
"one",
"fizz",
"two"
],
"a": "one",
"why": "4 % 3 is 1."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.round(2.5) + Math.round(-2.5));\n    }\n}",
"o": [
"1",
"0",
"2"
],
"a": "1",
"why": "3 + (-2): Java rounds half up."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        String a = \"gym\";\n        String b = \"GYM\".toLowerCase();\n        System.out.println(a.equals(b) + \" \" + (a == b));\n    }\n}",
"o": [
"true false",
"true true",
"false false"
],
"a": "true false",
"why": "Same text, different objects."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(-7 % 3);\n    }\n}",
"o": [
"-1",
"2",
"1"
],
"a": "-1",
"why": "The sign follows the left side."
}
],
"bugs": [
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int total = 7, people = 2;\n        double each = total / people;\n        System.out.println(each);\n    }\n}",
"o": "3.5",
"tip": "Integer division happens before the assignment: cast first.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int total = 7, people = 2;\n        double each = (double) total / people;\n        System.out.println(each);\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Sum: \" + 2 + 3);\n    }\n}",
"o": "Sum: 5",
"tip": "Add parentheses so the numbers add before joining.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Sum: \" + (2 + 3));\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        String plan = \"PRO\".toLowerCase();\n        if (plan == \"pro\") {\n            System.out.println(\"Pro features on\");\n        } else {\n            System.out.println(\"Basic\");\n        }\n    }\n}",
"o": "Pro features on",
"tip": "Compare strings with equals.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        String plan = \"PRO\".toLowerCase();\n        if (plan.equals(\"pro\")) {\n            System.out.println(\"Pro features on\");\n        } else {\n            System.out.println(\"Basic\");\n        }\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int score = 85;\n        if (score >= 60) {\n            System.out.println(\"D\");\n        } else if (score >= 80) {\n            System.out.println(\"B\");\n        }\n    }\n}",
"o": "B",
"tip": "Check the higher threshold first.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int score = 85;\n        if (score >= 80) {\n            System.out.println(\"B\");\n        } else if (score >= 60) {\n            System.out.println(\"D\");\n        }\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        String word = \"gym\";\n        System.out.println(word.substring(1, 4));\n    }\n}",
"o": "ym",
"tip": "The end index can be at most the length (3).",
"fix": "public class Main {\n    public static void main(String[] args) {\n        String word = \"gym\";\n        System.out.println(word.substring(1, 3));\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int day = 6;\n        String type = switch (day) {\n            case 6, 7 -> \"weekend\";\n            case 1, 2, 3, 4, 5 -> \"weekday\";\n        };\n        System.out.println(type);\n    }\n}",
"o": "weekend",
"tip": "A switch expression over an int needs a default.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int day = 6;\n        String type = switch (day) {\n            case 6, 7 -> \"weekend\";\n            case 1, 2, 3, 4, 5 -> \"weekday\";\n            default -> \"invalid\";\n        };\n        System.out.println(type);\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int count;\n        if (Math.random() > 2) count = 1;\n        System.out.println(count);\n    }\n}",
"o": "0",
"tip": "count might not be initialized: give it a starting value of 0.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int count = 0;\n        if (Math.random() > 2) count = 1;\n        System.out.println(count);\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        double price = 4.99;\n        int cents = (int) price * 100;\n        System.out.println(cents);\n    }\n}",
"o": "499",
"tip": "The cast applies to price before multiplying: round the product instead.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        double price = 4.99;\n        int cents = (int) Math.round(price * 100);\n        System.out.println(cents);\n    }\n}"
}
]
});
