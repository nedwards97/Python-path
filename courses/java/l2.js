/* generated from course-src/java/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Arrays, characters and text",
"blurb": "Fixed-size arrays and the classic array algorithms, the Arrays utility class, 2D arrays, chars and character arithmetic, StringBuilder, wrapper classes and autoboxing, and text formatting with text blocks, ending with a text-statistics tool.",
"lessons": [
{
"t": "Arrays",
"m": 14,
"b": "<p>An <strong>array</strong> holds a fixed number of values of one type, numbered from 0:</p>\n<pre><code>int[] reps = {8, 8, 6, 5};          // literal\ndouble[] weights = new double[3];    // three 0.0 values\nreps[2] = 7;                         // change an element\nSystem.out.println(reps.length);     // 4 (a field, no parentheses)</code></pre>\n<ul><li>New arrays are filled with defaults: 0 for numbers, false for booleans, null for objects.</li><li>The size is fixed when created. For growable lists, use <code>ArrayList</code> (Level 5).</li><li>Accessing <code>arr[arr.length]</code> or a negative index throws <code>ArrayIndexOutOfBoundsException</code>: Java checks every access, so you get a clear error instead of silent memory corruption (as in C).</li><li>Arrays are objects: a variable holds a reference, so <code>int[] b = a;</code> makes two names for the same array.</li></ul>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        String[] days = {\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\"};\n        int[] minutes = new int[days.length];\n        minutes[0] = 45;\n        minutes[2] = 30;\n        minutes[4] = 60;\n        for (int i = 0; i < days.length; i++) {\n            System.out.println(days[i] + \": \" + minutes[i] + \" min\");\n        }\n        int[] alias = minutes;\n        alias[1] = 20;\n        System.out.println(\"Tue via original: \" + minutes[1]);\n    }\n}",
"task": "<p>Create <code>double[] prices = {3.50, 2.25, 4.75, 1.99}</code>. Apply a 10% discount to every element in place (loop by index), then print each discounted price with <code>%.2f</code> on one line separated by spaces, and finally <code>Items: 4</code> using <code>prices.length</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/double\\[\\]\\s+prices\\s*=\\s*\\{/.test(code), \"Declare double[] prices = { ... }.\");\nassert(/prices\\[i\\]\\s*\\*=\\s*0\\.9|prices\\[i\\]\\s*=\\s*prices\\[i\\]\\s*\\*\\s*0\\.9/.test(code), \"Discount each element in place: prices[i] *= 0.9.\");\nassert(/prices\\.length/.test(code), \"Use prices.length.\");\nassert(out.trim() === \"3.15 2.03 4.28 1.79\\nItems: 4\", \"Print 3.15 2.03 4.28 1.79 then Items: 4\");",
"h": "for (int i = 0; i < prices.length; i++) prices[i] *= 0.9;",
"s": "public class Main {\n    public static void main(String[] args) {\n        double[] prices = {3.50, 2.25, 4.75, 1.99};\n        for (int i = 0; i < prices.length; i++) {\n            prices[i] *= 0.9;\n        }\n        for (int i = 0; i < prices.length; i++) {\n            System.out.printf(\"%.2f\", prices[i]);\n            System.out.print(i < prices.length - 1 ? \" \" : \"\\n\");\n        }\n        System.out.println(\"Items: \" + prices.length);\n    }\n}",
"deeper": "<p>Note 2.25 × 0.9 = 2.025 prints as 2.03 but 4.75 × 0.9 = 4.275 prints as 4.28: the stored doubles are slightly above those values. Formatting rounds what's stored, not the decimal you had in mind, which is again why money uses integer cents.</p>\n<p>Array access is constant time: element i is at a computed memory offset, so <code>arr[999999]</code> is as fast as <code>arr[0]</code>. That's the core advantage of arrays.</p>\n<p>Java also allows <code>int reps[]</code> (C-style), but <code>int[] reps</code> keeps the type together and is the standard style.</p>",
"terms": [
[
"array",
"A fixed-size, indexed sequence of values of one type."
],
[
"index",
"An element's position, from 0 to length - 1."
],
[
"length",
"An array's size, a field (no parentheses)."
],
[
"ArrayIndexOutOfBoundsException",
"Thrown for an invalid index."
],
[
"default value",
"The value new array elements start with."
]
],
"mistakes": [
"Using arr.length() (it's a field: arr.length).",
"Indexing at length (out of bounds).",
"Assuming b = a copies an array."
],
"recap": [
"int[] a = {…} or new int[n].",
"Indexes 0 to length - 1.",
"Fixed size; ArrayList grows.",
"Variables hold references."
],
"qs": [
{
"q": "What's printed?",
"w": "Default value for int.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = new int[3];\n        System.out.println(a[1]);\n    }\n}",
"a": "0"
},
{
"q": "What's printed?",
"w": "Default for objects.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        String[] s = new String[2];\n        System.out.println(s[0]);\n    }\n}",
"a": "null"
},
{
"q": "What's printed?",
"w": "Same array, two names.",
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] b = a;\n        b[0] = 9;\n        System.out.println(a[0]);\n    }\n}",
"o": [
"9",
"1"
],
"a": 0
},
{
"q": "How do you get an array's size?",
"w": "A field.",
"o": [
"arr.length",
"arr.length()",
"arr.size()"
],
"a": 0
},
{
"q": "What's the last valid index of an array of length 5?",
"w": "length - 1.",
"a": "4"
},
{
"q": "What's printed?",
"w": "Length then the last char.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        char[] c = {'j', 'a', 'v', 'a'};\n        System.out.println(c.length + \"\" + c[c.length - 1]);\n    }\n}",
"a": "4a"
}
],
"exOut": "Mon: 45 min\nTue: 0 min\nWed: 30 min\nThu: 0 min\nFri: 60 min\nTue via original: 20"
},
{
"t": "Classic array algorithms",
"m": 14,
"b": "<p>Most array work is a handful of patterns. Learn them as shapes:</p>\n<ul><li><strong>Accumulate</strong>: start a total at 0, add each element.</li><li><strong>Count</strong>: start at 0, add 1 when a condition holds.</li><li><strong>Find max/min</strong>: start with the <em>first element</em> (not 0, which fails for all-negative data), update when a better one appears; track the index if you need the position.</li><li><strong>Linear search</strong>: loop until found; return the index or -1.</li><li><strong>Filter into a new array</strong>: count first, allocate, then fill.</li><li><strong>Reverse in place</strong>: swap elements i and length-1-i up to the middle.</li></ul>\n<p>Write each as a small static method taking the array as a parameter: it's then reusable and testable.</p>",
"ex": "public class Main {\n    static int indexOfMax(int[] a) {\n        int best = 0;\n        for (int i = 1; i < a.length; i++) if (a[i] > a[best]) best = i;\n        return best;\n    }\n    static void reverse(int[] a) {\n        for (int i = 0, j = a.length - 1; i < j; i++, j--) {\n            int tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n        }\n    }\n    public static void main(String[] args) {\n        int[] steps = {8200, 11450, 6300, 12010, 9900};\n        int i = indexOfMax(steps);\n        System.out.println(\"Best day: \" + i + \" with \" + steps[i]);\n        reverse(steps);\n        System.out.println(java.util.Arrays.toString(steps));\n    }\n}",
"task": "<p>Write <code>static int countAbove(int[] a, int threshold)</code>, <code>static double average(int[] a)</code> and <code>static int[] above(int[] a, int threshold)</code> (a new array of the elements above threshold, in order: count, allocate, fill). For the scores <code>{72, 95, 88, 61, 99, 84}</code> and threshold 85, print <code>3</code>, <code>83.2</code> (printf <code>%.1f</code>) and <code>[95, 88, 99]</code> (with <code>java.util.Arrays.toString</code>).</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        int[] scores = {72, 95, 88, 61, 99, 84};\n\n    }\n}",
"ck": "assert(/static\\s+int\\s+countAbove\\s*\\(\\s*int\\[\\]\\s+a\\s*,\\s*int\\s+threshold\\s*\\)/.test(code), \"Declare static int countAbove(int[] a, int threshold).\");\nassert(/static\\s+double\\s+average\\s*\\(\\s*int\\[\\]\\s+a\\s*\\)/.test(code), \"Declare static double average(int[] a).\");\nassert(/static\\s+int\\[\\]\\s+above\\s*\\(\\s*int\\[\\]\\s+a\\s*,\\s*int\\s+threshold\\s*\\)/.test(code), \"Declare static int[] above(int[] a, int threshold).\");\nassert(out.trim() === \"3\\n83.2\\n[95, 88, 99]\", \"Print 3, 83.2 and [95, 88, 99].\");",
"h": "In above: int[] result = new int[countAbove(a, threshold)]; int k = 0; for (int x : a) if (x > threshold) result[k++] = x;",
"s": "import java.util.Arrays;\n\npublic class Main {\n    static int countAbove(int[] a, int threshold) {\n        int count = 0;\n        for (int x : a) if (x > threshold) count++;\n        return count;\n    }\n    static double average(int[] a) {\n        int sum = 0;\n        for (int x : a) sum += x;\n        return (double) sum / a.length;\n    }\n    static int[] above(int[] a, int threshold) {\n        int[] result = new int[countAbove(a, threshold)];\n        int k = 0;\n        for (int x : a) if (x > threshold) result[k++] = x;\n        return result;\n    }\n    public static void main(String[] args) {\n        int[] scores = {72, 95, 88, 61, 99, 84};\n        System.out.println(countAbove(scores, 85));\n        System.out.printf(\"%.1f%n\", average(scores));\n        System.out.println(Arrays.toString(above(scores, 85)));\n    }\n}",
"deeper": "<p><code>result[k++] = x</code> uses the post-increment: it stores at index k, then increments k. A compact, common idiom; spell it out (<code>result[k] = x; k++;</code>) if it reads more clearly to you.</p>\n<p><code>average</code> on an empty array divides by zero: for doubles that gives <code>NaN</code> (not an exception). Decide what an empty input should mean and handle it, for example by returning <code>OptionalDouble</code> (Level 6) or throwing.</p>\n<p>These loops are what streams (<code>Arrays.stream(a).filter(x -&gt; x &gt; 85).toArray()</code>) do under the hood (Level 6).</p>",
"terms": [
[
"accumulator",
"A variable that builds a total across a loop."
],
[
"linear search",
"Checking elements one by one for a target."
],
[
"in-place",
"Changing the original array instead of creating a new one."
]
],
"mistakes": [
"Starting max at 0 instead of the first element.",
"Forgetting the empty-array case.",
"Allocating the result array with the wrong size."
],
"recap": [
"Accumulate, count, max/min, search, filter, reverse.",
"Write each as a static method.",
"Start max/min with the first element.",
"Handle empty arrays deliberately."
],
"qs": [
{
"q": "What's printed?",
"w": "The bug: max should start at a[0].",
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {-5, -2, -9};\n        int max = 0;\n        for (int x : a) if (x > max) max = x;\n        System.out.println(max);\n    }\n}",
"o": [
"0",
"-2"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two ones.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 4, 1, 5};\n        int c = 0;\n        for (int x : a) if (x == 1) c++;\n        System.out.println(c);\n    }\n}",
"a": "2"
},
{
"q": "What does a linear search conventionally return when the item isn't found?",
"w": "No valid index is negative.",
"a": "-1"
},
{
"q": "What's printed?",
"w": "2 + 4.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int k = 0;\n        int[] b = new int[2];\n        for (int x : a) if (x % 2 == 0) b[k++] = x;\n        System.out.println(b[0] + b[1]);\n    }\n}",
"a": "6"
},
{
"q": "What's printed?",
"w": "0.0 / 0 is Not a Number.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        double avg = 0.0 / 0;\n        System.out.println(avg);\n    }\n}",
"a": "NaN"
},
{
"q": "How many swaps does reversing a 7-element array in place take?",
"w": "Up to the middle.",
"o": [
"3",
"7",
"6"
],
"a": 0
}
],
"exOut": "Best day: 3 with 12010\n[9900, 12010, 6300, 11450, 8200]"
},
{
"t": "The Arrays utility class",
"m": 12,
"b": "<p><code>java.util.Arrays</code> has static helpers you'd otherwise write by hand:</p>\n<table><tr><td><code>Arrays.toString(a)</code></td><td><code>[1, 2, 3]</code> for printing (printing an array directly gives something like <code>[I@1b6d3586</code>)</td></tr>\n<tr><td><code>Arrays.sort(a)</code></td><td>sorts in place (numbers ascending, strings alphabetically)</td></tr>\n<tr><td><code>Arrays.binarySearch(a, key)</code></td><td>fast search in a <em>sorted</em> array</td></tr>\n<tr><td><code>Arrays.fill(a, v)</code></td><td>sets every element</td></tr>\n<tr><td><code>Arrays.copyOf(a, n)</code>, <code>copyOfRange(a, from, to)</code></td><td>new arrays (real copies)</td></tr>\n<tr><td><code>Arrays.equals(a, b)</code></td><td>compares contents (<code>a == b</code> compares references)</td></tr>\n<tr><td><code>Arrays.asList(...)</code> / <code>List.of(...)</code></td><td>views and lists (Level 5)</td></tr></table>\n<p>Sorting strings is case-sensitive by default (uppercase before lowercase); <code>Arrays.sort(names, String.CASE_INSENSITIVE_ORDER)</code> fixes that.</p>",
"ex": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] times = {42, 17, 58, 23, 17};\n        System.out.println(times);\n        System.out.println(Arrays.toString(times));\n        int[] sorted = Arrays.copyOf(times, times.length);\n        Arrays.sort(sorted);\n        System.out.println(Arrays.toString(sorted) + \" original: \" + Arrays.toString(times));\n        System.out.println(Arrays.binarySearch(sorted, 42));\n        String[] names = {\"linus\", \"Ada\", \"grace\"};\n        Arrays.sort(names);\n        System.out.println(Arrays.toString(names));\n        Arrays.sort(names, String.CASE_INSENSITIVE_ORDER);\n        System.out.println(Arrays.toString(names));\n    }\n}",
"task": "<p>Given lap times, print the three fastest without changing the original array: copy it with <code>Arrays.copyOf</code>, sort the copy, take the first three with <code>Arrays.copyOfRange</code>, and print <code>[58.2, 59.0, 60.4]</code>. Then print whether the original is unchanged by comparing it with <code>Arrays.equals</code> to a second literal copy: <code>true</code>.</p>",
"st": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        double[] laps = {61.3, 58.2, 60.4, 59.0, 62.8};\n        double[] expectedOriginal = {61.3, 58.2, 60.4, 59.0, 62.8};\n\n    }\n}",
"ck": "assert(/Arrays\\.copyOf\\s*\\(/.test(code) && /Arrays\\.sort\\s*\\(/.test(code) && /Arrays\\.copyOfRange\\s*\\(/.test(code), \"Use Arrays.copyOf, Arrays.sort and Arrays.copyOfRange.\");\nassert(/Arrays\\.equals\\s*\\(/.test(code), \"Compare with Arrays.equals.\");\nassert(out.trim() === \"[58.2, 59.0, 60.4]\\ntrue\", \"Print [58.2, 59.0, 60.4] then true.\");",
"h": "double[] copy = Arrays.copyOf(laps, laps.length); Arrays.sort(copy); System.out.println(Arrays.toString(Arrays.copyOfRange(copy, 0, 3)));",
"s": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        double[] laps = {61.3, 58.2, 60.4, 59.0, 62.8};\n        double[] expectedOriginal = {61.3, 58.2, 60.4, 59.0, 62.8};\n        double[] copy = Arrays.copyOf(laps, laps.length);\n        Arrays.sort(copy);\n        System.out.println(Arrays.toString(Arrays.copyOfRange(copy, 0, 3)));\n        System.out.println(Arrays.equals(laps, expectedOriginal));\n    }\n}",
"deeper": "<p>Printing an array directly shows its type code and identity hash (<code>[I</code> means \"array of int\"), not its contents: a rite-of-passage confusion. <code>Arrays.toString</code> (or <code>deepToString</code> for 2D arrays) is what you want.</p>\n<p><code>Arrays.sort</code> on primitives uses a highly tuned dual-pivot quicksort (O(n log n) on average); on objects it uses TimSort, which is <em>stable</em> (equal elements keep their order), a property that matters when sorting by several keys.</p>\n<p>binarySearch on an unsorted array returns garbage, not an error: preconditions you must guarantee are common in algorithms libraries.</p>",
"terms": [
[
"Arrays.toString",
"Readable text of an array's contents."
],
[
"Arrays.sort",
"Sorts an array in place."
],
[
"Arrays.copyOf",
"Creates a real copy, optionally resized."
],
[
"Arrays.equals",
"Compares arrays element by element."
],
[
"stable sort",
"A sort keeping equal elements in original order."
]
],
"mistakes": [
"Printing arrays directly.",
"Comparing arrays with ==.",
"Binary searching an unsorted array."
],
"recap": [
"toString to print; sort to sort.",
"copyOf / copyOfRange to copy.",
"equals to compare contents.",
"binarySearch needs sorted data."
],
"qs": [
{
"q": "What's printed?",
"w": "Ascending.",
"p": 1,
"c": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 2};\n        Arrays.sort(a);\n        System.out.println(Arrays.toString(a));\n    }\n}",
"a": "[1, 2, 3]"
},
{
"q": "What's printed?",
"w": "Different arrays, equal contents.",
"p": 1,
"c": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2}, b = {1, 2};\n        System.out.println((a == b) + \" \" + Arrays.equals(a, b));\n    }\n}",
"a": "false true"
},
{
"q": "What's printed?",
"w": "Uppercase letters sort before lowercase.",
"c": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] s = {\"b\", \"B\", \"a\"};\n        Arrays.sort(s);\n        System.out.println(String.join(\"\", s));\n    }\n}",
"o": [
"Bab",
"aBb",
"abB"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Filled, then copied to length 2.",
"p": 1,
"c": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = new int[4];\n        Arrays.fill(a, 7);\n        System.out.println(Arrays.toString(Arrays.copyOf(a, 2)));\n    }\n}",
"a": "[7, 7]"
},
{
"q": "Which method prints a 2D array readably?",
"w": "toString shows inner array references.",
"a": [
"Arrays.deepToString",
"deepToString"
]
},
{
"q": "What must be true before Arrays.binarySearch?",
"w": "Otherwise results are meaningless.",
"o": [
"The array is sorted",
"The array has no duplicates",
"The array is a String[]"
],
"a": 0
}
],
"exOut": "[I@7c417213\n[42, 17, 58, 23, 17]\n[17, 17, 23, 42, 58] original: [42, 17, 58, 23, 17]\n3\n[Ada, grace, linus]\n[Ada, grace, linus]"
},
{
"t": "2D arrays",
"m": 12,
"b": "<p>A 2D array is an array of arrays: rows and columns.</p>\n<pre><code>int[][] grid = new int[3][4];          // 3 rows, 4 columns\nint[][] table = {{1, 2, 3}, {4, 5, 6}};\ntable[1][2]                             // row 1, column 2 → 6\ntable.length                            // rows: 2\ntable[0].length                         // columns in row 0: 3</code></pre>\n<p>Process with nested loops, rows outside, columns inside. Because each row is its own array, rows can have different lengths (\"jagged\" arrays), so use <code>table[r].length</code> for the inner bound.</p>\n<p>2D arrays model spreadsheets, game boards, images (pixels), seating charts and weekly schedules (days × hours).</p>",
"ex": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] weekly = {\n            {30, 0, 45, 0, 60, 20, 0},\n            {40, 25, 0, 50, 0, 60, 30},\n        };\n        for (int week = 0; week < weekly.length; week++) {\n            int total = 0;\n            for (int day = 0; day < weekly[week].length; day++) total += weekly[week][day];\n            System.out.println(\"Week \" + (week + 1) + \": \" + total + \" min\");\n        }\n        System.out.println(Arrays.deepToString(weekly));\n        int[][] jagged = {{1}, {1, 1}, {1, 2, 1}};\n        System.out.println(jagged[2].length);\n    }\n}",
"task": "<p>Build a 5×5 multiplication table in an <code>int[][]</code> (entry [r][c] = (r+1)×(c+1)), then print it with each number right-aligned in width 4 (<code>%4d</code>), one row per line. Finally print the sum of the main diagonal: <code>Diagonal: 55</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/int\\[\\]\\[\\]\\s+\\w+\\s*=\\s*new\\s+int\\[\\s*5\\s*\\]\\[\\s*5\\s*\\]/.test(code), \"Create an int[5][5] array.\");\nassert(/%4d/.test(code), \"Print each number with %4d.\");\nassert(out.replace(/\\s+$/, \"\") === \"   1   2   3   4   5\\n   2   4   6   8  10\\n   3   6   9  12  15\\n   4   8  12  16  20\\n   5  10  15  20  25\\nDiagonal: 55\", \"Check the table and Diagonal: 55.\");",
"h": "for (int r = 0; r < 5; r++) for (int c = 0; c < 5; c++) table[r][c] = (r + 1) * (c + 1);",
"s": "public class Main {\n    public static void main(String[] args) {\n        int[][] table = new int[5][5];\n        for (int r = 0; r < 5; r++) {\n            for (int c = 0; c < 5; c++) {\n                table[r][c] = (r + 1) * (c + 1);\n            }\n        }\n        int diagonal = 0;\n        for (int r = 0; r < table.length; r++) {\n            for (int c = 0; c < table[r].length; c++) {\n                System.out.printf(\"%4d\", table[r][c]);\n            }\n            System.out.println();\n            diagonal += table[r][r];\n        }\n        System.out.println(\"Diagonal: \" + diagonal);\n    }\n}",
"deeper": "<p>The diagonal of a multiplication table is the squares 1 + 4 + 9 + 16 + 25 = 55; in general, n(n + 1)(2n + 1)/6.</p>\n<p>Java stores each row as a separate object, so iterating row by row (rows outside) is faster than column by column: it walks memory in order, which CPU caches love. With big images or matrices the difference can be several times.</p>\n<p>Higher dimensions work the same way (<code>int[][][]</code>), but beyond 2D, a class modelling the data is usually clearer.</p>",
"terms": [
[
"2D array",
"An array of arrays, indexed [row][column]."
],
[
"jagged array",
"A 2D array whose rows have different lengths."
],
[
"row-major order",
"Processing row by row."
]
],
"mistakes": [
"Swapping row and column indexes.",
"Using table.length for the column count.",
"Printing a 2D array with toString instead of deepToString."
],
"recap": [
"int[][] a = new int[rows][cols].",
"a[r][c]; a.length rows; a[r].length columns.",
"Nested loops, rows outside.",
"Rows can differ in length."
],
"qs": [
{
"q": "What's printed?",
"w": "3 rows, 2 columns, row 2 column 1.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = {{1, 2}, {3, 4}, {5, 6}};\n        System.out.println(g.length + \" \" + g[0].length + \" \" + g[2][1]);\n    }\n}",
"a": "3 2 6"
},
{
"q": "What's printed?",
"w": "Everything else is 0.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = new int[2][3];\n        g[1][2] = 5;\n        int sum = 0;\n        for (int[] row : g) for (int x : row) sum += x;\n        System.out.println(sum);\n    }\n}",
"a": "5"
},
{
"q": "What's a 2D array whose rows have different lengths called?",
"w": "Each row is its own array.",
"a": [
"jagged",
"jagged array",
"a jagged array"
]
},
{
"q": "Which index comes first in a[r][c]?",
"w": "Row, then column.",
"o": [
"The row",
"The column"
],
"a": 0
},
{
"q": "What's printed?",
"w": "deepToString shows nested contents.",
"p": 1,
"c": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] g = {{1}, {2, 3}};\n        System.out.println(Arrays.deepToString(g));\n    }\n}",
"a": "[[1], [2, 3]]"
},
{
"q": "Why iterate rows in the outer loop?",
"w": "Cache-friendly.",
"o": [
"It walks memory in order, which is faster",
"Java requires it",
"Columns can't be looped"
],
"a": 0
}
],
"exOut": "Week 1: 155 min\nWeek 2: 205 min\n[[30, 0, 45, 0, 60, 20, 0], [40, 25, 0, 50, 0, 60, 30]]\n3"
},
{
"t": "Characters and string algorithms",
"m": 14,
"b": "<p>A <code>char</code> is a single UTF-16 code unit, stored as a number. That makes character arithmetic possible:</p>\n<pre><code>char c = 'A';\nc + 1           // 66 (an int)\n(char) (c + 1)  // 'B'\n'7' - '0'       // 7: a digit character to its number\nc - 'A'         // position in the alphabet (0 for A)</code></pre>\n<p>The <code>Character</code> class classifies and converts: <code>isLetter</code>, <code>isDigit</code>, <code>isWhitespace</code>, <code>isUpperCase</code>, <code>toUpperCase</code>, <code>toLowerCase</code>. Loop over a string with <code>for (int i = 0; i &lt; s.length(); i++) s.charAt(i)</code> or <code>for (char ch : s.toCharArray())</code>.</p>\n<p>Counting letters with an array indexed by <code>ch - 'a'</code> (26 counters) is a classic technique: frequency analysis, anagram checks, ciphers.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        String s = \"Gym 24/7!\";\n        int letters = 0, digits = 0, other = 0;\n        for (char ch : s.toCharArray()) {\n            if (Character.isLetter(ch)) letters++;\n            else if (Character.isDigit(ch)) digits++;\n            else other++;\n        }\n        System.out.println(letters + \" letters, \" + digits + \" digits, \" + other + \" other\");\n        System.out.println((char) ('a' + 2) + \" \" + ('9' - '0') + \" \" + (int) 'A');\n    }\n}",
"task": "<p>Write <code>static String caesar(String text, int shift)</code>: shift each letter by <code>shift</code> positions, wrapping around the alphabet and keeping its case; leave other characters unchanged. Print <code>caesar(\"Hello, World!\", 3)</code> and then decode it with a shift of -3 (use <code>Math.floorMod</code> for negative shifts): <code>Khoor, Zruog!</code> then <code>Hello, World!</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/static\\s+String\\s+caesar\\s*\\(\\s*String\\s+text\\s*,\\s*int\\s+shift\\s*\\)/.test(code), \"Declare static String caesar(String text, int shift).\");\nassert(/Math\\.floorMod/.test(code), \"Use Math.floorMod so negative shifts wrap correctly.\");\nassert(out.trim() === \"Khoor, Zruog!\\nHello, World!\", \"Print Khoor, Zruog! then Hello, World!\");",
"h": "char base = Character.isUpperCase(ch) ? 'A' : 'a'; sb.append((char) (base + Math.floorMod(ch - base + shift, 26)));",
"s": "public class Main {\n    static String caesar(String text, int shift) {\n        StringBuilder sb = new StringBuilder();\n        for (char ch : text.toCharArray()) {\n            if (Character.isLetter(ch)) {\n                char base = Character.isUpperCase(ch) ? 'A' : 'a';\n                sb.append((char) (base + Math.floorMod(ch - base + shift, 26)));\n            } else {\n                sb.append(ch);\n            }\n        }\n        return sb.toString();\n    }\n    public static void main(String[] args) {\n        String secret = caesar(\"Hello, World!\", 3);\n        System.out.println(secret);\n        System.out.println(caesar(secret, -3));\n    }\n}",
"deeper": "<p>A Caesar cipher is trivially broken by frequency analysis (E is the most common English letter), which is why it's a teaching example, not security. Real encryption uses <code>javax.crypto</code> with vetted algorithms like AES-GCM.</p>\n<p><code>Character.isLetter</code> also returns true for letters like é and ß, which the A–Z arithmetic doesn't handle; checking <code>ch &gt;= 'a' &amp;&amp; ch &lt;= 'z'</code> is stricter when you mean only ASCII.</p>\n<p>Emoji and some Asian characters need two chars (a surrogate pair), so <code>length()</code> counts them as 2. <code>s.codePoints()</code> iterates real Unicode characters.</p>",
"terms": [
[
"char",
"A single UTF-16 character, stored as a number."
],
[
"Character class",
"Static methods to classify and convert chars."
],
[
"code point",
"A Unicode character's number."
],
[
"frequency analysis",
"Counting how often each character appears."
]
],
"mistakes": [
"Forgetting char + int is an int (cast back to char).",
"Using % with negative shifts (use floorMod).",
"Assuming every visible character is one char."
],
"recap": [
"chars are numbers: 'a' + 1, '7' - '0'.",
"Character.isLetter, isDigit, toUpperCase.",
"ch - 'a' indexes a 26-counter array.",
"floorMod for wrap-around."
],
"qs": [
{
"q": "What's printed?",
"w": "Alphabet position.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println('c' - 'a');\n    }\n}",
"a": "2"
},
{
"q": "What's printed?",
"w": "x + 3 is '{' in ASCII; it doesn't wrap without floorMod.",
"c": "public class Main {\n    public static void main(String[] args) {\n        char c = 'x';\n        c += 3;\n        System.out.println(c);\n    }\n}",
"o": [
"{",
"a",
"123"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Converted, then classified.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Character.toUpperCase('q') + \"\" + Character.isDigit('5'));\n    }\n}",
"a": "Qtrue"
},
{
"q": "Which expression turns the character '8' into the number 8?",
"w": "(int) '8' is 56.",
"o": [
"'8' - '0'",
"(int) '8'",
"'8' + 0"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Three a's, two n's.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] counts = new int[26];\n        for (char ch : \"banana\".toCharArray()) counts[ch - 'a']++;\n        System.out.println(counts['a' - 'a'] + \"\" + counts['n' - 'a']);\n    }\n}",
"a": "32"
},
{
"q": "What's printed?",
"w": "A surrogate pair.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"😀\".length());\n    }\n}",
"a": "2"
}
],
"exOut": "3 letters, 3 digits, 3 other\nc 9 65"
},
{
"t": "StringBuilder",
"m": 12,
"b": "<p>Strings are immutable, so <code>s += x</code> in a loop creates a brand-new string every time: building a 10,000-character string that way copies roughly 50 million characters. <code>StringBuilder</code> is a mutable buffer designed for building text:</p>\n<pre><code>StringBuilder sb = new StringBuilder();\nfor (int i = 1; i &lt;= 5; i++) {\n    sb.append(i).append(\", \");\n}\nsb.setLength(sb.length() - 2);   // remove the trailing \", \"\nString result = sb.toString();   // \"1, 2, 3, 4, 5\"</code></pre>\n<p>Useful methods: <code>append</code> (chainable), <code>insert(i, x)</code>, <code>reverse()</code>, <code>deleteCharAt(i)</code>, <code>setCharAt(i, c)</code>, <code>length()</code>, <code>toString()</code>. For simple joins, <code>String.join(\", \", parts)</code> or <code>StringJoiner</code> are even clearer.</p>\n<p>The compiler already optimises a single expression like <code>\"a\" + b + \"c\"</code>; StringBuilder matters for loops.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder bar = new StringBuilder();\n        int percent = 65;\n        bar.append('[');\n        for (int i = 0; i < 20; i++) bar.append(i < percent / 5 ? '#' : '.');\n        bar.append(\"] \").append(percent).append('%');\n        System.out.println(bar);\n        System.out.println(new StringBuilder(\"stressed\").reverse());\n        StringBuilder sb = new StringBuilder(\"2026-11-29\");\n        sb.replace(4, 5, \"/\").replace(7, 8, \"/\");\n        System.out.println(sb);\n    }\n}",
"task": "<p>Write <code>static String compress(String s)</code> doing run-length encoding with a StringBuilder: consecutive repeats become the character followed by the count (count omitted when it's 1). Print <code>compress(\"aaabccdddd\")</code> → <code>a3bc2d4</code> and <code>compress(\"abc\")</code> → <code>abc</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        System.out.println(compress(\"aaabccdddd\"));\n        System.out.println(compress(\"abc\"));\n    }\n}",
"ck": "assert(/StringBuilder/.test(code), \"Build the result with a StringBuilder.\");\nassert(/static\\s+String\\s+compress\\s*\\(\\s*String\\s+s\\s*\\)/.test(code), \"Declare static String compress(String s).\");\nassert(out.trim() === \"a3bc2d4\\nabc\", \"Print a3bc2d4 then abc.\");",
"h": "int i = 0; while (i < s.length()) { char c = s.charAt(i); int j = i; while (j < s.length() && s.charAt(j) == c) j++; sb.append(c); if (j - i > 1) sb.append(j - i); i = j; }",
"s": "public class Main {\n    static String compress(String s) {\n        StringBuilder sb = new StringBuilder();\n        int i = 0;\n        while (i < s.length()) {\n            char c = s.charAt(i);\n            int j = i;\n            while (j < s.length() && s.charAt(j) == c) j++;\n            sb.append(c);\n            if (j - i > 1) sb.append(j - i);\n            i = j;\n        }\n        return sb.toString();\n    }\n    public static void main(String[] args) {\n        System.out.println(compress(\"aaabccdddd\"));\n        System.out.println(compress(\"abc\"));\n    }\n}",
"deeper": "<p>Run-length encoding is a real compression technique (fax machines, BMP and TIFF images, parts of JPEG), effective when data has long runs and counterproductive otherwise (\"abc\" doesn't shrink).</p>\n<p><code>StringBuilder</code> isn't thread-safe; its older sibling <code>StringBuffer</code> is synchronised and slower. Use StringBuilder unless you truly share one between threads.</p>\n<p>The two-pointer pattern in the solution (i marks the start of a run, j scans to its end) appears in many string and array algorithms.</p>",
"terms": [
[
"StringBuilder",
"A mutable buffer for efficiently building strings."
],
[
"append",
"Adds to the end of a StringBuilder (chainable)."
],
[
"run-length encoding",
"Compressing runs of repeated values."
],
[
"two pointers",
"Using two indexes that move through data together."
]
],
"mistakes": [
"Building long strings with += in loops.",
"Forgetting toString() when a String is required.",
"Trailing separators left at the end."
],
"recap": [
"StringBuilder for building text in loops.",
"append, insert, reverse, setLength, toString.",
"String.join for simple joins.",
"Mutable and fast; not thread-safe."
],
"qs": [
{
"q": "What's printed?",
"w": "Inserted at index 1.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"abc\");\n        sb.insert(1, \"-\").append(\"!\");\n        System.out.println(sb);\n    }\n}",
"a": "a-bc!"
},
{
"q": "What's printed?",
"w": "Joined with a separator.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(String.join(\"/\", \"2026\", \"11\", \"29\"));\n    }\n}",
"a": "2026/11/29"
},
{
"q": "Why is += on a String in a loop slow?",
"w": "Quadratic copying.",
"o": [
"Each += creates a new string and copies the old one",
"Strings can't be modified at all",
"The compiler forbids it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A palindrome.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"level\");\n        System.out.println(sb.reverse().toString().equals(\"level\"));\n    }\n}",
"a": "true"
},
{
"q": "Which class is the synchronised (thread-safe) version?",
"w": "Slower; rarely needed.",
"o": [
"StringBuffer",
"StringBuilder",
"StringJoiner"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The trailing comma is removed.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < 3; i++) sb.append(i).append(\",\");\n        sb.setLength(sb.length() - 1);\n        System.out.println(sb);\n    }\n}",
"a": "0,1,2"
}
],
"exOut": "[#############.......] 65%\ndesserts\n2026/11/29"
},
{
"t": "Wrapper classes and autoboxing",
"m": 12,
"b": "<p>Each primitive has a <strong>wrapper class</strong> that represents it as an object: <code>Integer</code>, <code>Double</code>, <code>Boolean</code>, <code>Character</code>, <code>Long</code>… They're needed wherever objects are required, notably in collections (<code>ArrayList&lt;Integer&gt;</code>, not <code>ArrayList&lt;int&gt;</code>), and they provide helpers:</p>\n<ul><li><code>Integer.parseInt(\"42\")</code>, <code>Double.parseDouble(\"2.5\")</code>, <code>Integer.valueOf</code>.</li><li><code>Integer.MAX_VALUE</code>, <code>Integer.toBinaryString(10)</code>, <code>Integer.compare(a, b)</code>.</li></ul>\n<p>Java converts automatically: <strong>autoboxing</strong> (<code>Integer x = 5;</code>) and <strong>unboxing</strong> (<code>int y = x;</code>). Two traps:</p>\n<ul><li>Comparing wrappers with <code>==</code> compares object identity. It \"works\" for small values (-128 to 127 are cached) and silently fails for larger ones. Use <code>equals</code> or compare unboxed ints.</li><li>Unboxing <code>null</code> throws <code>NullPointerException</code>: a wrapper can be null; a primitive can't.</li></ul>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        Integer a = 100, b = 100;\n        Integer c = 1000, d = 1000;\n        System.out.println((a == b) + \" \" + (c == d) + \" \" + c.equals(d));\n        int sum = c + d;\n        System.out.println(sum);\n        System.out.println(Integer.toBinaryString(42) + \" \" + Integer.parseInt(\"101\", 2));\n        System.out.println(Double.compare(0.1 + 0.2, 0.3));\n    }\n}",
"task": "<p>Parse the strings in <code>raw</code> into ints, skipping invalid ones by catching <code>NumberFormatException</code> around <code>Integer.parseInt</code> (try/catch is covered in Level 4; the shape is given in the hint). Store valid values in an <code>Integer[]</code> of the same length (invalid → <code>null</code>), then print the array with <code>Arrays.toString</code> and the sum of non-null values: <code>[12, null, 7, null, 30]</code> and <code>Sum: 49</code>.</p>",
"st": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] raw = {\"12\", \"twelve\", \"7\", \"\", \"30\"};\n\n    }\n}",
"ck": "assert(/Integer\\[\\]/.test(code), \"Use an Integer[] so invalid entries can be null.\");\nassert(/NumberFormatException/.test(code), \"Catch NumberFormatException.\");\nassert(out.trim() === \"[12, null, 7, null, 30]\\nSum: 49\", \"Print [12, null, 7, null, 30] then Sum: 49.\");",
"h": "try { values[i] = Integer.parseInt(raw[i]); } catch (NumberFormatException e) { values[i] = null; }",
"s": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] raw = {\"12\", \"twelve\", \"7\", \"\", \"30\"};\n        Integer[] values = new Integer[raw.length];\n        for (int i = 0; i < raw.length; i++) {\n            try {\n                values[i] = Integer.parseInt(raw[i]);\n            } catch (NumberFormatException e) {\n                values[i] = null;\n            }\n        }\n        int sum = 0;\n        for (Integer v : values) {\n            if (v != null) sum += v;\n        }\n        System.out.println(Arrays.toString(values));\n        System.out.println(\"Sum: \" + sum);\n    }\n}",
"deeper": "<p>The Integer cache (-128 to 127) is a performance optimisation in <code>Integer.valueOf</code>, which autoboxing uses. Code relying on <code>==</code> works in tests with small numbers and breaks in production with order IDs over 127: a famous class of Java bug.</p>\n<p>Boxed values cost memory (an object header plus the value) and indirection. For large numeric data, primitive arrays or specialised collections are much faster than <code>ArrayList&lt;Integer&gt;</code>.</p>\n<p>Project Valhalla (in progress for future Java versions) aims to let value-like classes behave like primitives in memory, eventually allowing generic collections of primitives without boxing.</p>",
"terms": [
[
"wrapper class",
"An object version of a primitive, like Integer."
],
[
"autoboxing",
"Automatic primitive-to-wrapper conversion."
],
[
"unboxing",
"Automatic wrapper-to-primitive conversion."
],
[
"Integer cache",
"Reused Integer objects for -128 to 127."
],
[
"NumberFormatException",
"Thrown when text isn't a valid number."
]
],
"mistakes": [
"Comparing Integer objects with ==.",
"Unboxing a null wrapper.",
"Using wrappers for big numeric arrays."
],
"recap": [
"Wrappers make primitives into objects.",
"Autoboxing and unboxing are automatic.",
"equals, not ==, for wrappers.",
"null wrappers throw when unboxed."
],
"qs": [
{
"q": "What's printed?",
"w": "Cached range.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Integer x = 127, y = 127;\n        System.out.println(x == y);\n    }\n}",
"a": "true"
},
{
"q": "What's printed?",
"w": "Outside the cache: different objects.",
"c": "public class Main {\n    public static void main(String[] args) {\n        Integer x = 128, y = 128;\n        System.out.println(x == y);\n    }\n}",
"o": [
"false",
"true"
],
"a": 0
},
{
"q": "What happens when you unbox a null Integer?",
"w": "Primitives can't be null.",
"o": [
"NullPointerException",
"It becomes 0",
"It becomes -1"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Hexadecimal.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.parseInt(\"ff\", 16));\n    }\n}",
"a": "255"
},
{
"q": "Which wrapper does a char use?",
"w": "Not Char.",
"a": "Character"
},
{
"q": "What's printed?",
"w": "The int range.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.MAX_VALUE + \" \" + Integer.MIN_VALUE);\n    }\n}",
"a": "2147483647 -2147483648"
}
],
"exOut": "true false true\n2000\n101010 5\n1"
},
{
"t": "Formatting text and text blocks",
"m": 12,
"b": "<p>Professional output needs alignment and consistent number formats. <code>String.format</code> and <code>printf</code> share one mini-language: <code>%[flags][width][.precision]type</code>.</p>\n<table><tr><td><code>%d</code>, <code>%s</code>, <code>%c</code>, <code>%b</code>, <code>%f</code>, <code>%e</code>, <code>%x</code></td><td>integer, string, char, boolean, decimal, scientific, hex</td></tr>\n<tr><td><code>%8s</code> / <code>%-8s</code></td><td>right / left aligned in 8 characters</td></tr>\n<tr><td><code>%08.2f</code></td><td>zero-padded, 2 decimals</td></tr>\n<tr><td><code>%,d</code></td><td>thousands separators: 1,234,567</td></tr>\n<tr><td><code>%+d</code></td><td>always show the sign</td></tr>\n<tr><td><code>%%</code>, <code>%n</code></td><td>a literal %, a new line</td></tr></table>\n<p><code>\"...\".formatted(args)</code> (Java 15+) is a shorter instance form. <strong>Text blocks</strong> (<code>\"\"\"</code>) hold multi-line text such as JSON, SQL or reports, with indentation trimmed to the closing delimiter.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(String.format(\"|%-10s|%8.2f|%,10d|\", \"Revenue\", 1234.5, 9876543));\n        System.out.println(\"|%+d|%05d|%x|%.1e|\".formatted(42, 42, 255, 12345.678));\n        String json = \"\"\"\n            {\n              \"member\": \"%s\",\n              \"visits\": %d\n            }\n            \"\"\".formatted(\"Nigel\", 40);\n        System.out.print(json);\n    }\n}",
"task": "<p>Print a sales report with a text block header and formatted rows. The header text block is:</p>\n<pre><code>SALES REPORT\n============</code></pre>\n<p>Then one row per product with name left-aligned in 12, units right-aligned in 6 with thousands separators, and revenue right-aligned in 12 with 2 decimals and separators: for <code>{\"Water\", 12450, 1.25}</code> and <code>{\"Protein bar\", 3120, 2.5}</code>, giving <code>Water       12,450   15,562.50</code> and <code>Protein bar  3,120    7,800.00</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        String[] names = {\"Water\", \"Protein bar\"};\n        int[] units = {12450, 3120};\n        double[] prices = {1.25, 2.5};\n\n    }\n}",
"ck": "assert(/\"\"\"/.test(code), \"Use a text block for the header.\");\nassert(/%-12s/.test(code) && /%,6d/.test(code) && /%,12\\.2f/.test(code), \"Use %-12s, %,6d and %,12.2f.\");\nassert(out.replace(/\\s+$/, \"\") === \"SALES REPORT\\n============\\nWater       12,450   15,562.50\\nProtein bar  3,120    7,800.00\", \"Match the report exactly.\");",
"h": "System.out.printf(\"%-12s%,6d%,12.2f%n\", names[i], units[i], units[i] * prices[i]);",
"s": "public class Main {\n    public static void main(String[] args) {\n        String[] names = {\"Water\", \"Protein bar\"};\n        int[] units = {12450, 3120};\n        double[] prices = {1.25, 2.5};\n        String header = \"\"\"\n            SALES REPORT\n            ============\n            \"\"\";\n        System.out.print(header);\n        for (int i = 0; i < names.length; i++) {\n            System.out.printf(\"%-12s%,6d%,12.2f%n\", names[i], units[i], units[i] * prices[i]);\n        }\n    }\n}",
"deeper": "<p>Number formatting depends on locale: <code>%,d</code> prints <code>12.450</code> in Germany. For predictable output (files, APIs), pass a locale: <code>String.format(Locale.US, ...)</code>; for user-facing text, the user's locale is usually right.</p>\n<p>Text blocks keep line breaks and strip common indentation; a trailing <code>\\</code> joins lines, and <code>\\s</code> keeps trailing spaces. They make embedded SQL and JSON in Java code far more readable.</p>\n<p><code>java.text.NumberFormat.getCurrencyInstance(Locale.US)</code> formats money with the right symbol and grouping for any locale.</p>",
"terms": [
[
"format specifier",
"%[flags][width][.precision]type."
],
[
"width / precision",
"Minimum characters / digits after the decimal point."
],
[
"text block",
"A \"\"\" multi-line string literal (Java 15+)."
],
[
"locale",
"Regional settings affecting number and date formats."
]
],
"mistakes": [
"Hard-coding spaces instead of using widths.",
"Forgetting %n at the end of printf.",
"Ignoring locale for machine-readable output."
],
"recap": [
"%-10s, %8.2f, %,d, %05d, %+d.",
"String.format, printf, .formatted().",
"Text blocks for multi-line text.",
"Pass a Locale for predictable output."
],
"qs": [
{
"q": "What's printed?",
"w": "Width 6, two decimals.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"[%6.2f]%n\", 3.14159);\n    }\n}",
"a": "[  3.14]"
},
{
"q": "What's printed?",
"w": "Thousands separators.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(String.format(\"%,d\", 1234567));\n    }\n}",
"a": "1,234,567"
},
{
"q": "What's printed?",
"w": "Zero-padded to width 3.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"%03d\".formatted(7));\n    }\n}",
"a": "007"
},
{
"q": "Which specifier prints a literal percent sign?",
"w": "%n is a new line.",
"o": [
"%%",
"%n",
"\\%"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Common indentation is stripped.",
"c": "public class Main {\n    public static void main(String[] args) {\n        String t = \"\"\"\n            a\n              b\n            \"\"\";\n        System.out.print(t);\n    }\n}",
"o": [
"a, then b indented by two spaces",
"a and b both indented by 12 spaces",
"a b on one line"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Always show the sign.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%+d %+d%n\", 5, -5);\n    }\n}",
"a": "+5 -5"
}
],
"exOut": "|Revenue   | 1234.50| 9,876,543|\n|+42|00042|ff|1.2e+04|\n{\n  \"member\": \"Nigel\",\n  \"visits\": 40\n}"
},
{
"t": "Level project: a text-statistics tool",
"m": 30,
"project": true,
"b": "<p>Build a text analyser like a word processor's \"statistics\" panel. Requirements (arrays, chars and StringBuilder; no collections yet):</p>\n<ul><li>The input is a text block (given in the starter).</li><li><code>static String[] words(String text)</code>: lower-case words, splitting on anything that isn't a letter or apostrophe (<code>text.toLowerCase().split(\"[^a-z']+\")</code>), skipping empty strings (count, then copy into an exact-size array).</li><li><code>static int[] letterCounts(String text)</code>: 26 counters for a–z (case-insensitive).</li><li><code>static String longestWord(String[] words)</code>: the first longest.</li><li><code>static String histogram(int[] counts, int top)</code>: the <code>top</code> most frequent letters, one per line as <code>e | ########## 10</code> (one # per occurrence), ties broken alphabetically.</li><li>Print: <code>Words: N</code>, <code>Characters: N</code> (text length without the trailing newline: use <code>strip()</code>), <code>Longest: WORD</code>, <code>Average word length: X.X</code>, then the histogram of the top 3.</li></ul>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        String[] parts = \"Don't stop, keep going!\".toLowerCase().split(\"[^a-z']+\");\n        System.out.println(String.join(\"|\", parts));\n    }\n}",
"task": "<p>Build the analyser. For the given text the output starts with <code>Words: 23</code>, and the most frequent letter is <code>s</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        String text = \"\"\"\n            Consistency beats intensity. Show up, do the work,\n            and the results will follow. Small steps every day\n            add up to a stronger you.\n            \"\"\";\n\n    }\n}",
"ck": "assert(/static\\s+String\\[\\]\\s+words\\s*\\(\\s*String\\s+text\\s*\\)/.test(code) && /static\\s+int\\[\\]\\s+letterCounts\\s*\\(\\s*String\\s+text\\s*\\)/.test(code), \"Declare words(String text) and letterCounts(String text).\");\nassert(/static\\s+String\\s+longestWord\\s*\\(\\s*String\\[\\]\\s+words\\s*\\)/.test(code) && /static\\s+String\\s+histogram\\s*\\(\\s*int\\[\\]\\s+counts\\s*,\\s*int\\s+top\\s*\\)/.test(code), \"Declare longestWord(String[] words) and histogram(int[] counts, int top).\");\nassert(!/ArrayList|HashMap|List</.test(code), \"Use arrays only (collections come in Level 5).\");\nassert(out.replace(/\\s+$/, \"\") === \"Words: 23\\nCharacters: 127\\nLongest: consistency\\nAverage word length: 4.3\\ns | ########### 11\\ne | ########## 10\\nt | ########## 10\", \"Check every line of the report.\");",
"h": "For the histogram: repeat top times: find the index with the highest count not yet used (strictly greater keeps alphabetical ties), print it, then mark it used.",
"s": "public class Main {\n    static String[] words(String text) {\n        String[] raw = text.toLowerCase().split(\"[^a-z']+\");\n        int n = 0;\n        for (String w : raw) if (!w.isEmpty()) n++;\n        String[] result = new String[n];\n        int k = 0;\n        for (String w : raw) if (!w.isEmpty()) result[k++] = w;\n        return result;\n    }\n    static int[] letterCounts(String text) {\n        int[] counts = new int[26];\n        for (char ch : text.toLowerCase().toCharArray()) {\n            if (ch >= 'a' && ch <= 'z') counts[ch - 'a']++;\n        }\n        return counts;\n    }\n    static String longestWord(String[] words) {\n        String best = \"\";\n        for (String w : words) if (w.length() > best.length()) best = w;\n        return best;\n    }\n    static String histogram(int[] counts, int top) {\n        boolean[] used = new boolean[26];\n        StringBuilder sb = new StringBuilder();\n        for (int t = 0; t < top; t++) {\n            int best = -1;\n            for (int i = 0; i < 26; i++) {\n                if (!used[i] && (best == -1 || counts[i] > counts[best])) best = i;\n            }\n            used[best] = true;\n            sb.append((char) ('a' + best)).append(\" | \").append(\"#\".repeat(counts[best])).append(' ').append(counts[best]).append('\\n');\n        }\n        return sb.toString();\n    }\n    public static void main(String[] args) {\n        String text = \"\"\"\n            Consistency beats intensity. Show up, do the work,\n            and the results will follow. Small steps every day\n            add up to a stronger you.\n            \"\"\";\n        String[] ws = words(text);\n        int letters = 0;\n        for (String w : ws) letters += w.length();\n        System.out.println(\"Words: \" + ws.length);\n        System.out.println(\"Characters: \" + text.strip().length());\n        System.out.println(\"Longest: \" + longestWord(ws));\n        System.out.printf(\"Average word length: %.1f%n\", (double) letters / ws.length);\n        System.out.print(histogram(letterCounts(text), 3));\n    }\n}",
"deeper": "<p>Selecting the top k by repeatedly scanning is O(k × 26) here: perfectly fine for 26 letters. For large data, sorting (O(n log n)) or a priority queue (O(n log k), Level 5) is the scalable approach.</p>\n<p>The regular expression <code>[^a-z']+</code> means \"one or more characters that are not a–z or an apostrophe\", so punctuation and line breaks become separators. Regex is a compact power tool worth learning gradually.</p>\n<p>In Level 5 you'll rewrite this with a <code>HashMap&lt;String, Integer&gt;</code> for word frequencies, and in Level 6 with streams in a few lines; doing it with arrays first shows what those tools do for you.</p>",
"terms": [
[
"regular expression",
"A pattern describing text, used by split and matches."
],
[
"histogram",
"A chart of how often each value occurs."
],
[
"selection (top-k)",
"Repeatedly picking the next best item."
]
],
"mistakes": [
"Counting empty strings from split as words.",
"Counting the trailing newline of a text block as a character.",
"Breaking ties inconsistently."
],
"recap": [
"split with a regex to get words.",
"26-counter arrays for letters.",
"Repeated selection for top-k.",
"StringBuilder for multi-line output."
],
"mac": "<p>Read the text from a file instead: <code>String text = java.nio.file.Files.readString(java.nio.file.Path.of(\"essay.txt\"));</code> (and add <code>throws Exception</code> to main). Run it on a few of your own documents.</p>",
"qs": [
{
"q": "What's printed?",
"w": "hi, there, you.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hi, there! You.\".toLowerCase().split(\"[^a-z']+\").length);\n    }\n}",
"a": "3"
},
{
"q": "What's printed?",
"w": "Four hashes then the count.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"#\".repeat(4) + 4);\n    }\n}",
"a": "####4"
},
{
"q": "What's printed?",
"w": "The text block ends with a newline.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        String t = \"\"\"\n            ab\n            \"\"\";\n        System.out.println(t.length() + \" \" + t.strip().length());\n    }\n}",
"a": "3 2"
},
{
"q": "What does [^a-z']+ match?",
"w": "^ inside brackets negates.",
"o": [
"One or more characters that aren't lowercase letters or apostrophes",
"Any lowercase word",
"Exactly one letter"
],
"a": 0
},
{
"q": "Which data structure will replace the 26-counter array for word counts in Level 5?",
"w": "Arbitrary keys.",
"o": [
"HashMap<String, Integer>",
"int[][]",
"StringBuilder"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The first longest wins (strictly greater).",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        String best = \"\";\n        for (String w : new String[]{\"go\", \"run\", \"lift\", \"swim\"}) if (w.length() > best.length()) best = w;\n        System.out.println(best);\n    }\n}",
"a": "lift"
}
],
"exOut": "don't|stop|keep|going"
}
],
"predict": [
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 3, 8};\n        int t = a[0]; a[0] = a[2]; a[2] = t;\n        System.out.println(a[0] + \"\" + a[2]);\n    }\n}",
"o": [
"85",
"58",
"88"
],
"a": "85",
"why": "Swapped."
},
{
"c": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 2, 9};\n        int[] b = Arrays.copyOf(a, 5);\n        System.out.println(Arrays.toString(b));\n    }\n}",
"o": [
"[4, 2, 9, 0, 0]",
"[4, 2, 9]",
"[4, 2, 9, null, null]"
],
"a": "[4, 2, 9, 0, 0]",
"why": "Padded with zeros."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((char) ('A' + 25));\n    }\n}",
"o": [
"Z",
"90",
"Y"
],
"a": "Z",
"why": "A + 25 is Z."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = {{1, 2, 3}, {4, 5, 6}};\n        System.out.println(g[1][0] + g[0][2]);\n    }\n}",
"o": [
"7",
"6",
"43"
],
"a": "7",
"why": "4 + 3."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"abc\");\n        sb.deleteCharAt(1);\n        System.out.println(sb);\n    }\n}",
"o": [
"ac",
"ab",
"bc"
],
"a": "ac",
"why": "Index 1 is b."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        Integer a = 5;\n        int b = 5;\n        System.out.println(a == b);\n    }\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "a is unboxed for the comparison."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        System.out.println(a.length + a[a.length - 1]);\n    }\n}",
"o": [
"6",
"33",
"4"
],
"a": "6",
"why": "3 + 3."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"A1b2\".chars().filter(Character::isDigit).count());\n    }\n}",
"o": [
"2",
"4",
"1"
],
"a": "2",
"why": "Two digit characters."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"[%5s][%-5s]%n\", \"ab\", \"cd\");\n    }\n}",
"o": [
"[   ab][cd   ]",
"[ab][cd]",
"[ab   ][   cd]"
],
"a": "[   ab][cd   ]",
"why": "Right then left aligned."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.valueOf(7).equals(7L));\n    }\n}",
"o": [
"false",
"true"
],
"a": "false",
"why": "An Integer never equals a Long."
}
],
"bugs": [
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 9, 4};\n        System.out.println(a);\n    }\n}",
"o": "[3, 9, 4]",
"tip": "Print arrays with java.util.Arrays.toString.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 9, 4};\n        System.out.println(java.util.Arrays.toString(a));\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int[] temps = {-4, -9, -1};\n        int max = 0;\n        for (int t : temps) if (t > max) max = t;\n        System.out.println(max);\n    }\n}",
"o": "-1",
"tip": "Start max with the first element.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int[] temps = {-4, -9, -1};\n        int max = temps[0];\n        for (int t : temps) if (t > max) max = t;\n        System.out.println(max);\n    }\n}"
},
{
"c": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] original = {3, 1, 2};\n        int[] sorted = original;\n        Arrays.sort(sorted);\n        System.out.println(Arrays.toString(original));\n    }\n}",
"o": "[3, 1, 2]",
"tip": "Assignment doesn't copy: use Arrays.copyOf.",
"fix": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] original = {3, 1, 2};\n        int[] sorted = Arrays.copyOf(original, original.length);\n        Arrays.sort(sorted);\n        System.out.println(Arrays.toString(original));\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        Integer orderA = 1500, orderB = 1500;\n        System.out.println(orderA == orderB ? \"same order\" : \"different\");\n    }\n}",
"o": "same order",
"tip": "Compare Integer objects with equals.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        Integer orderA = 1500, orderB = 1500;\n        System.out.println(orderA.equals(orderB) ? \"same order\" : \"different\");\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        char c = 'a';\n        System.out.println(c + 1);\n    }\n}",
"o": "b",
"tip": "char + int is an int: cast back to char.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        char c = 'a';\n        System.out.println((char) (c + 1));\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = {{1, 2, 3}, {4, 5, 6}};\n        int sum = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g.length; c++)\n                sum += g[r][c];\n        System.out.println(sum);\n    }\n}",
"o": "21",
"tip": "The column bound should be g[r].length.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int[][] g = {{1, 2, 3}, {4, 5, 6}};\n        int sum = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[r].length; c++)\n                sum += g[r][c];\n        System.out.println(sum);\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        String s = \"\";\n        for (int i = 0; i < 3; i++) s.concat(\"ab\");\n        System.out.println(s);\n    }\n}",
"o": "ababab",
"tip": "Strings are immutable: use a StringBuilder (or assign the result).",
"fix": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder s = new StringBuilder();\n        for (int i = 0; i < 3; i++) s.append(\"ab\");\n        System.out.println(s);\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        int digit = '7';\n        System.out.println(digit * 2);\n    }\n}",
"o": "14",
"tip": "Convert the character to its numeric value with - '0'.",
"fix": "public class Main {\n    public static void main(String[] args) {\n        int digit = '7' - '0';\n        System.out.println(digit * 2);\n    }\n}"
}
]
});
