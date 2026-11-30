/* generated from course-src/java/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Collections and generics",
"blurb": "The Java Collections Framework: List and ArrayList, generics with bounded types and wildcards, Map and HashMap, Set implementations, sorting with Comparable and Comparator, queues, deques and priority queues, immutable collections and the equals/hashCode contract in practice, ending with a delivery-dispatch board.",
"lessons": [
{
"t": "Lists and ArrayList",
"m": 14,
"b": "<p>Arrays have a fixed size. A <code>List</code> grows and shrinks as needed:</p>\n<pre><code>import java.util.ArrayList;\nimport java.util.List;\n\nList&lt;String&gt; cart = new ArrayList&lt;&gt;();   // declare as the interface\ncart.add(\"oats\");\ncart.add(0, \"milk\");                     // insert at index\ncart.set(1, \"rolled oats\");\ncart.remove(\"milk\");                     // by value\nString first = cart.get(0);\nint n = cart.size();\nboolean has = cart.contains(\"rice\");</code></pre>\n<ul><li><code>&lt;String&gt;</code> is a <strong>type argument</strong>: this list holds Strings only, checked at compile time. <code>&lt;&gt;</code> (the diamond) infers it on the right.</li><li>Collections hold objects, so primitives are boxed: <code>List&lt;Integer&gt;</code>, not <code>List&lt;int&gt;</code>.</li><li><code>List.of(a, b, c)</code> makes a small <strong>immutable</strong> list; <code>new ArrayList&lt;&gt;(List.of(...))</code> makes a mutable copy.</li><li>Careful: on a <code>List&lt;Integer&gt;</code>, <code>remove(1)</code> removes <em>index</em> 1; <code>remove(Integer.valueOf(1))</code> removes the value.</li></ul>",
"ex": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> stops = new ArrayList<>(List.of(\"Depot\", \"Elm St\", \"Oak Ave\"));\n        stops.add(\"Pine Rd\");\n        stops.add(1, \"Bakery\");\n        stops.remove(\"Oak Ave\");\n        System.out.println(stops + \" size \" + stops.size());\n        for (int i = 0; i < stops.size(); i++) System.out.println((i + 1) + \". \" + stops.get(i));\n        System.out.println(\"Has Elm St? \" + stops.contains(\"Elm St\") + \", index \" + stops.indexOf(\"Elm St\"));\n    }\n}",
"task": "<p>Write <code>static List&lt;Integer&gt; evensSquared(List&lt;Integer&gt; nums)</code> returning a new list of the squares of the even numbers, in order. Then, in main, build a mutable list from <code>List.of(5, 2, 8, 3, 6)</code>, remove the <em>value</em> 3 and the element at <em>index</em> 0, and print the list and <code>evensSquared</code> of it: <code>[2, 8, 6] [4, 64, 36]</code>.</p>",
"st": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/static\\s+List\\s*<\\s*Integer\\s*>\\s+evensSquared\\s*\\(\\s*List\\s*<\\s*Integer\\s*>\\s+nums\\s*\\)/.test(code), \"Write static List<Integer> evensSquared(List<Integer> nums).\");\nassert(/remove\\s*\\(\\s*Integer\\.valueOf\\s*\\(\\s*3\\s*\\)\\s*\\)|remove\\s*\\(\\s*\\(\\s*Integer\\s*\\)\\s*3\\s*\\)/.test(code), \"Remove the value 3 with Integer.valueOf(3).\");\nassert(out.trim() === \"[2, 8, 6] [4, 64, 36]\", \"Print [2, 8, 6] [4, 64, 36].\");",
"h": "List<Integer> nums = new ArrayList<>(List.of(5, 2, 8, 3, 6)); nums.remove(Integer.valueOf(3)); nums.remove(0);",
"s": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static List<Integer> evensSquared(List<Integer> nums) {\n        List<Integer> result = new ArrayList<>();\n        for (int n : nums) {\n            if (n % 2 == 0) result.add(n * n);\n        }\n        return result;\n    }\n    public static void main(String[] args) {\n        List<Integer> nums = new ArrayList<>(List.of(5, 2, 8, 3, 6));\n        nums.remove(Integer.valueOf(3));\n        nums.remove(0);\n        System.out.println(nums + \" \" + evensSquared(nums));\n    }\n}",
"deeper": "<p>An ArrayList wraps an array; when it fills, it allocates a bigger one (about 1.5 times) and copies. Adding at the end is amortised O(1); inserting or removing at the front is O(n) because everything shifts. <code>LinkedList</code> exists but is rarely faster in practice because of poor memory locality; ArrayList is the default.</p>\n<p>Declaring variables as <code>List</code> (the interface) rather than <code>ArrayList</code> lets you change the implementation later without touching the code that uses it.</p>\n<p>Calling <code>add</code> on <code>List.of(...)</code> throws <code>UnsupportedOperationException</code>: immutable lists are safer to share and pass around.</p>",
"terms": [
[
"List",
"An ordered collection allowing duplicates, accessed by index."
],
[
"ArrayList",
"A resizable-array implementation of List."
],
[
"type argument",
"The type in angle brackets, like List<String>."
],
[
"diamond",
"<> letting the compiler infer type arguments."
],
[
"boxing",
"Wrapping a primitive in its object type (int to Integer)."
]
],
"mistakes": [
"remove(int) when you meant to remove a value.",
"Modifying List.of(...) results.",
"Declaring ArrayList everywhere instead of List."
],
"recap": [
"List<T> list = new ArrayList<>().",
"add, get, set, remove, size, contains.",
"List.of is immutable.",
"Boxed types in collections."
],
"qs": [
{
"q": "What's printed?",
"w": "remove(int) removes by index.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> a = new ArrayList<>(List.of(10, 20, 30));\n        a.remove(1);\n        System.out.println(a);\n    }\n}",
"a": "[10, 30]"
},
{
"q": "What's printed?",
"w": "[a, b, c].",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> a = new ArrayList<>();\n        a.add(\"b\"); a.add(0, \"a\"); a.add(\"c\");\n        System.out.println(a.get(1) + a.size());\n    }\n}",
"a": "b3"
},
{
"q": "What happens when you call add on List.of(\"x\")?",
"w": "It's immutable.",
"o": [
"UnsupportedOperationException",
"It adds normally",
"Compile error"
],
"a": 0
},
{
"q": "Can you write List<int>?",
"w": "Type arguments must be reference types.",
"o": [
"No, use List<Integer>",
"Yes"
],
"a": 0
},
{
"q": "What's the time cost of inserting at the front of an ArrayList with n elements?",
"w": "Everything shifts.",
"o": [
"O(n)",
"O(1)",
"O(log n)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "-1 means not found.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> a = List.of(\"x\", \"y\", \"x\");\n        System.out.println(a.indexOf(\"x\") + \" \" + a.lastIndexOf(\"x\") + \" \" + a.indexOf(\"z\"));\n    }\n}",
"a": "0 2 -1"
}
],
"exOut": "[Depot, Bakery, Elm St, Pine Rd] size 4\n1. Depot\n2. Bakery\n3. Elm St\n4. Pine Rd\nHas Elm St? true, index 2"
},
{
"t": "Generics",
"m": 14,
"b": "<p><strong>Generics</strong> let you write classes and methods that work for any type while keeping type safety:</p>\n<pre><code>record Pair&lt;A, B&gt;(A first, B second) {}\n\nstatic &lt;T&gt; T firstOrDefault(List&lt;T&gt; list, T fallback) {\n    return list.isEmpty() ? fallback : list.get(0);\n}</code></pre>\n<ul><li><strong>Type parameters</strong> (<code>T</code>, <code>A</code>, <code>B</code>) are placeholders filled in at use: <code>Pair&lt;String, Integer&gt;</code>.</li><li><strong>Bounded</strong> type parameters restrict them: <code>&lt;T extends Comparable&lt;T&gt;&gt; T max(List&lt;T&gt; xs)</code> works for anything comparable.</li><li><strong>Wildcards</strong> describe unknown types in parameters: <code>List&lt;? extends Number&gt;</code> (read Numbers out), <code>List&lt;? super Integer&gt;</code> (put Integers in). Mnemonic: <strong>PECS</strong>, producer extends, consumer super.</li></ul>\n<p>Before generics (Java 5), collections held <code>Object</code> and every read needed a cast that could fail at run time. Generics move those errors to compile time.</p>",
"ex": "import java.util.List;\n\npublic class Main {\n    record Pair<A, B>(A first, B second) {\n        <C> Pair<A, C> withSecond(C c) { return new Pair<>(first, c); }\n    }\n    static <T extends Comparable<T>> T max(List<T> xs) {\n        T best = xs.get(0);\n        for (T x : xs) if (x.compareTo(best) > 0) best = x;\n        return best;\n    }\n    static double sum(List<? extends Number> xs) {\n        double t = 0;\n        for (Number n : xs) t += n.doubleValue();\n        return t;\n    }\n    public static void main(String[] args) {\n        Pair<String, Integer> p = new Pair<>(\"oats\", 3);\n        System.out.println(p + \" -> \" + p.withSecond(4.99));\n        System.out.println(max(List.of(3, 9, 4)) + \" \" + max(List.of(\"pear\", \"apple\", \"plum\")));\n        System.out.println(sum(List.of(1, 2, 3)) + \" \" + sum(List.of(1.5, 2.5)));\n    }\n}",
"task": "<p>Write a generic class <code>static class Box&lt;T&gt;</code> holding one optional item: <code>put(T item)</code> (throws <code>IllegalStateException(\"Box is full\")</code> if occupied), <code>T take()</code> (returns and empties; throws <code>IllegalStateException(\"Box is empty\")</code>), <code>boolean isEmpty()</code>. Also write <code>static &lt;T extends Comparable&lt;T&gt;&gt; T minOf(List&lt;T&gt; xs)</code>. The demo should print <code>oats true Box is empty 2 apple</code>.</p>",
"st": "import java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Box<String> box = new Box<>();\n        box.put(\"oats\");\n        String taken = box.take();\n        String msg;\n        try { box.take(); msg = \"?\"; } catch (IllegalStateException e) { msg = e.getMessage(); }\n        System.out.println(taken + \" \" + box.isEmpty() + \" \" + msg + \" \" + minOf(List.of(5, 2, 9)) + \" \" + minOf(List.of(\"pear\", \"apple\")));\n    }\n}",
"ck": "assert(/class\\s+Box\\s*<\\s*T\\s*>/.test(code), \"Declare class Box<T>.\");\nassert(/<\\s*T\\s+extends\\s+Comparable\\s*<\\s*T\\s*>\\s*>\\s*T\\s+minOf/.test(code), \"Declare static <T extends Comparable<T>> T minOf(List<T> xs).\");\nassert(out.trim() === \"oats true Box is empty 2 apple\", \"Print oats true Box is empty 2 apple.\");",
"h": "class Box<T> { private T item; void put(T x) { if (item != null) throw new IllegalStateException(\"Box is full\"); item = x; } T take() { if (item == null) throw ...; T x = item; item = null; return x; } }",
"s": "import java.util.List;\n\npublic class Main {\n    static class Box<T> {\n        private T item;\n        void put(T x) {\n            if (item != null) throw new IllegalStateException(\"Box is full\");\n            item = x;\n        }\n        T take() {\n            if (item == null) throw new IllegalStateException(\"Box is empty\");\n            T x = item;\n            item = null;\n            return x;\n        }\n        boolean isEmpty() { return item == null; }\n    }\n    static <T extends Comparable<T>> T minOf(List<T> xs) {\n        T best = xs.get(0);\n        for (T x : xs) if (x.compareTo(best) < 0) best = x;\n        return best;\n    }\n    public static void main(String[] args) {\n        Box<String> box = new Box<>();\n        box.put(\"oats\");\n        String taken = box.take();\n        String msg;\n        try { box.take(); msg = \"?\"; } catch (IllegalStateException e) { msg = e.getMessage(); }\n        System.out.println(taken + \" \" + box.isEmpty() + \" \" + msg + \" \" + minOf(List.of(5, 2, 9)) + \" \" + minOf(List.of(\"pear\", \"apple\")));\n    }\n}",
"deeper": "<p>Java generics use <strong>type erasure</strong>: the type arguments exist only at compile time, and at run time a <code>List&lt;String&gt;</code> is just a <code>List</code>. Consequences: you can't write <code>new T()</code> or <code>new T[10]</code>, can't overload on <code>List&lt;String&gt;</code> vs <code>List&lt;Integer&gt;</code>, and <code>instanceof List&lt;String&gt;</code> isn't allowed.</p>\n<p><code>List&lt;Integer&gt;</code> is <em>not</em> a subtype of <code>List&lt;Number&gt;</code> (otherwise you could add a Double to a list of Integers). Wildcards are how you write methods that accept both.</p>\n<p>Naming conventions: <code>T</code> type, <code>E</code> element, <code>K</code>/<code>V</code> key/value, <code>R</code> result.</p>",
"terms": [
[
"generic",
"Parameterised by types."
],
[
"type parameter",
"A placeholder type like T."
],
[
"bounded type",
"A type parameter with a constraint (T extends X)."
],
[
"wildcard",
"? in a type argument, an unknown type."
],
[
"PECS",
"Producer extends, consumer super."
],
[
"type erasure",
"Generic types removed at run time."
]
],
"mistakes": [
"Using raw types (List with no <>), losing type safety.",
"Expecting List<Integer> to be a List<Number>.",
"Trying new T()."
],
"recap": [
"Generic classes and methods: <T>.",
"Bounds: <T extends Comparable<T>>.",
"Wildcards: ? extends to read, ? super to write.",
"Erasure: no runtime type arguments."
],
"qs": [
{
"q": "What's printed?",
"w": "T is inferred per call.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    static <T> T last(List<T> xs) { return xs.get(xs.size() - 1); }\n    public static void main(String[] args) {\n        System.out.println(last(List.of(\"a\", \"b\", \"c\")) + last(List.of(1, 2)));\n    }\n}",
"a": "c2"
},
{
"q": "Is List<Integer> a subtype of List<Number>?",
"w": "Generics are invariant.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Which wildcard lets a method read Numbers from a list of Integers or Doubles?",
"w": "Producer extends.",
"o": [
"List<? extends Number>",
"List<? super Number>",
"List<Number>"
],
"a": 0
},
{
"q": "Why can't you write new T() in a generic class?",
"w": "Pass a factory instead.",
"o": [
"Type erasure: T isn't known at run time",
"T is always abstract",
"It's allowed"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Typed accessors, no casts.",
"p": 1,
"c": "public class Main {\n    record Pair<A, B>(A a, B b) {}\n    public static void main(String[] args) {\n        Pair<String, Integer> p = new Pair<>(\"x\", 2);\n        System.out.println(p.a().repeat(p.b()));\n    }\n}",
"a": "xx"
},
{
"q": "What does the PECS mnemonic stand for?",
"w": "From Effective Java.",
"o": [
"Producer extends, consumer super",
"Public extends, class super",
"Primitive equals, class same"
],
"a": 0
}
],
"exOut": "Pair[first=oats, second=3] -> Pair[first=oats, second=4.99]\n9 plum\n6.0 4.0"
},
{
"t": "Maps and HashMap",
"m": 14,
"b": "<p>A <strong>Map</strong> stores key-value pairs with fast lookup by key:</p>\n<pre><code>Map&lt;String, Integer&gt; stock = new HashMap&lt;&gt;();\nstock.put(\"oats\", 12);\nstock.put(\"rice\", 3);\nint oats = stock.get(\"oats\");                 // 12\nint beans = stock.getOrDefault(\"beans\", 0);   // 0 instead of null\nstock.merge(\"oats\", 5, Integer::sum);          // add 5 (or insert 5)\nstock.computeIfAbsent(\"tea\", k -&gt; 0);\nfor (Map.Entry&lt;String, Integer&gt; e : stock.entrySet()) {\n    System.out.println(e.getKey() + \"=\" + e.getValue());\n}</code></pre>\n<ul><li>Keys are unique; <code>put</code> on an existing key replaces the value (and returns the old one).</li><li><code>get</code> returns <code>null</code> for missing keys: unboxing that null into an <code>int</code> throws NullPointerException.</li><li><strong>HashMap</strong> has no guaranteed order; <strong>LinkedHashMap</strong> keeps insertion order; <strong>TreeMap</strong> keeps keys sorted.</li><li>Counting and grouping are the classic map jobs: word counts, totals per category, items per driver.</li></ul>",
"ex": "import java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] sales = {\"oats\", \"rice\", \"oats\", \"tea\", \"oats\", \"rice\"};\n        Map<String, Integer> counts = new TreeMap<>();\n        for (String s : sales) counts.merge(s, 1, Integer::sum);\n        System.out.println(counts);\n        for (var e : counts.entrySet()) System.out.println(e.getKey() + \" \" + \"*\".repeat(e.getValue()));\n        System.out.println(\"beans: \" + counts.getOrDefault(\"beans\", 0));\n    }\n}",
"task": "<p>Write <code>static Map&lt;String, Long&gt; totalsByDriver(String[] deliveries)</code> where each entry looks like <code>\"Ana:1250\"</code> (driver and tip in cents). Return a <code>TreeMap</code> of total cents per driver, using <code>merge</code>. Print each driver as <code>Ana $X.XX</code> on its own line, then <code>Top: NAME</code> for the highest total.</p>",
"st": "import java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        String[] deliveries = {\"Ana:1250\", \"Ben:800\", \"Ana:300\", \"Cy:2100\", \"Ben:950\"};\n\n    }\n}",
"ck": "assert(/static\\s+Map\\s*<\\s*String\\s*,\\s*Long\\s*>\\s+totalsByDriver/.test(code), \"Write static Map<String, Long> totalsByDriver(String[] deliveries).\");\nassert(/\\.merge\\s*\\(/.test(code), \"Use merge to accumulate.\");\nassert(out.trim() === \"Ana $15.50\\nBen $17.50\\nCy $21.00\\nTop: Cy\", \"Expected Ana $15.50, Ben $17.50, Cy $21.00, Top: Cy.\");",
"h": "String[] parts = d.split(\":\"); totals.merge(parts[0], Long.parseLong(parts[1]), Long::sum);",
"s": "import java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n    static Map<String, Long> totalsByDriver(String[] deliveries) {\n        Map<String, Long> totals = new TreeMap<>();\n        for (String d : deliveries) {\n            String[] parts = d.split(\":\");\n            totals.merge(parts[0], Long.parseLong(parts[1]), Long::sum);\n        }\n        return totals;\n    }\n    public static void main(String[] args) {\n        String[] deliveries = {\"Ana:1250\", \"Ben:800\", \"Ana:300\", \"Cy:2100\", \"Ben:950\"};\n        Map<String, Long> totals = totalsByDriver(deliveries);\n        String top = null;\n        for (Map.Entry<String, Long> e : totals.entrySet()) {\n            System.out.printf(\"%s $%d.%02d%n\", e.getKey(), e.getValue() / 100, e.getValue() % 100);\n            if (top == null || e.getValue() > totals.get(top)) top = e.getKey();\n        }\n        System.out.println(\"Top: \" + top);\n    }\n}",
"deeper": "<p>A HashMap stores entries in buckets chosen by <code>key.hashCode()</code>, then compares with <code>equals</code>. Average get/put is O(1); a bucket with many collisions becomes a balanced tree (since Java 8), keeping the worst case O(log n). This is why keys must have consistent <code>equals</code> and <code>hashCode</code>, and must not be mutated while in the map.</p>\n<p><code>Integer::sum</code> and <code>Long::sum</code> are method references: shorthand for <code>(a, b) -&gt; a + b</code>. Level 6 covers them.</p>\n<p>TreeMap offers navigation methods too: <code>firstKey</code>, <code>floorKey</code>, <code>headMap</code>, handy for ranges like \"all orders before 5pm\".</p>",
"terms": [
[
"Map",
"A collection of unique keys mapped to values."
],
[
"HashMap",
"A hash-table Map with no ordering guarantee."
],
[
"TreeMap",
"A Map with keys kept sorted."
],
[
"LinkedHashMap",
"A Map preserving insertion order."
],
[
"merge",
"Combine a new value with an existing one, or insert it."
]
],
"mistakes": [
"Unboxing get(...) of a missing key into an int (NullPointerException).",
"Relying on HashMap iteration order.",
"Mutating an object while it's a map key."
],
"recap": [
"put/get/getOrDefault/merge/containsKey.",
"entrySet() to iterate pairs.",
"HashMap fast, TreeMap sorted, LinkedHashMap ordered.",
"Counting: merge(key, 1, Integer::sum)."
],
"qs": [
{
"q": "What's printed?",
"w": "put replaces and returns the old value.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> m = new HashMap<>();\n        m.put(\"a\", 1);\n        Integer old = m.put(\"a\", 2);\n        System.out.println(old + \" \" + m.get(\"a\") + \" \" + m.size());\n    }\n}",
"a": "1 2 1"
},
{
"q": "What does get return for a missing key?",
"w": "Use getOrDefault.",
"o": [
"null",
"0",
"It throws"
],
"a": 0
},
{
"q": "What's printed?",
"w": "TreeMap sorts keys.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> m = new TreeMap<>();\n        for (String w : \"b a c a b a\".split(\" \")) m.merge(w, 1, Integer::sum);\n        System.out.println(m);\n    }\n}",
"a": "{a=3, b=2, c=1}"
},
{
"q": "Which map keeps insertion order?",
"w": "A linked list through the entries.",
"o": [
"LinkedHashMap",
"HashMap",
"TreeMap"
],
"a": 0
},
{
"q": "What's the average time for HashMap.get?",
"w": "Hashing.",
"o": [
"O(1)",
"O(n)",
"O(log n)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Created once, reused after.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, List<String>> byDriver = new TreeMap<>();\n        byDriver.computeIfAbsent(\"Ana\", k -> new ArrayList<>()).add(\"#1\");\n        byDriver.computeIfAbsent(\"Ana\", k -> new ArrayList<>()).add(\"#2\");\n        System.out.println(byDriver);\n    }\n}",
"a": "{Ana=[#1, #2]}"
}
],
"exOut": "{oats=3, rice=2, tea=1}\noats ***\nrice **\ntea *\nbeans: 0"
},
{
"t": "Sets",
"m": 12,
"b": "<p>A <strong>Set</strong> holds unique elements, with fast membership tests:</p>\n<pre><code>Set&lt;String&gt; seen = new HashSet&lt;&gt;();\nif (!seen.add(orderId)) System.out.println(\"duplicate \" + orderId);   // add returns false if present</code></pre>\n<ul><li><strong>HashSet</strong>: O(1) operations, no order. <strong>LinkedHashSet</strong>: insertion order. <strong>TreeSet</strong>: sorted, with <code>first()</code>, <code>ceiling()</code>, <code>headSet()</code>.</li><li>Set algebra with bulk methods: <code>a.retainAll(b)</code> (intersection), <code>a.addAll(b)</code> (union), <code>a.removeAll(b)</code> (difference). They modify <code>a</code>, so copy first.</li><li>Uniqueness uses <code>equals</code>/<code>hashCode</code> (TreeSet uses <code>compareTo</code>).</li></ul>\n<p>Use a set whenever the question is \"have I seen this?\" or \"which items are in both?\": deduplicating scans, finding missing SKUs, checking permissions.</p>",
"ex": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> scanned = List.of(\"PB-12\", \"WTR-24\", \"PB-12\", \"OAT-1\", \"WTR-24\");\n        Set<String> unique = new LinkedHashSet<>(scanned);\n        System.out.println(\"Scanned \" + scanned.size() + \", unique \" + unique);\n\n        Set<String> expected = new TreeSet<>(List.of(\"OAT-1\", \"PB-12\", \"RCE-5\", \"TEA-9\"));\n        Set<String> missing = new TreeSet<>(expected);\n        missing.removeAll(unique);\n        Set<String> unexpected = new TreeSet<>(unique);\n        unexpected.removeAll(expected);\n        System.out.println(\"Missing \" + missing + \", unexpected \" + unexpected);\n    }\n}",
"task": "<p>Write <code>static List&lt;String&gt; duplicates(List&lt;String&gt; ids)</code> returning each id that appears more than once, in the order its <em>second</em> occurrence appears, each listed once (use two sets). Also print the sorted intersection of the two shift rosters. Expected output: <code>[A7, C3]</code> then <code>[Ana, Cy]</code>.</p>",
"st": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<String> ids = List.of(\"A7\", \"B2\", \"A7\", \"C3\", \"A7\", \"C3\", \"D9\");\n        Set<String> morning = Set.of(\"Ana\", \"Ben\", \"Cy\");\n        Set<String> evening = Set.of(\"Cy\", \"Dee\", \"Ana\");\n\n    }\n}",
"ck": "assert(/static\\s+List\\s*<\\s*String\\s*>\\s+duplicates\\s*\\(\\s*List\\s*<\\s*String\\s*>\\s+ids\\s*\\)/.test(code), \"Write static List<String> duplicates(List<String> ids).\");\nassert(/retainAll/.test(code), \"Use retainAll for the intersection.\");\nassert(out.trim() === \"[A7, C3]\\n[Ana, Cy]\", \"Print [A7, C3] then [Ana, Cy].\");",
"h": "Set<String> seen = new HashSet<>(), reported = new HashSet<>(); for (id : ids) if (!seen.add(id) && reported.add(id)) result.add(id);",
"s": "import java.util.*;\n\npublic class Main {\n    static List<String> duplicates(List<String> ids) {\n        Set<String> seen = new HashSet<>();\n        Set<String> reported = new HashSet<>();\n        List<String> result = new ArrayList<>();\n        for (String id : ids) {\n            if (!seen.add(id) && reported.add(id)) result.add(id);\n        }\n        return result;\n    }\n    public static void main(String[] args) {\n        List<String> ids = List.of(\"A7\", \"B2\", \"A7\", \"C3\", \"A7\", \"C3\", \"D9\");\n        Set<String> morning = Set.of(\"Ana\", \"Ben\", \"Cy\");\n        Set<String> evening = Set.of(\"Cy\", \"Dee\", \"Ana\");\n        System.out.println(duplicates(ids));\n        Set<String> both = new TreeSet<>(morning);\n        both.retainAll(evening);\n        System.out.println(both);\n    }\n}",
"deeper": "<p>A HashSet is literally a HashMap whose values are a dummy object; the set's elements are the map's keys. That's why the same equals/hashCode rules apply.</p>\n<p><code>Set.of(...)</code> is immutable, rejects duplicates at creation (IllegalArgumentException) and deliberately randomises iteration order between runs so code can't accidentally depend on it. Copy into a TreeSet or LinkedHashSet when order matters.</p>\n<p>Checking <code>list.contains(x)</code> inside a loop is O(n) each time, O(n²) overall; converting the list to a HashSet first makes it O(n). This is one of the most common real-world performance fixes.</p>",
"terms": [
[
"Set",
"A collection with no duplicate elements."
],
[
"HashSet",
"A hash-based Set with no order."
],
[
"TreeSet",
"A sorted Set."
],
[
"intersection",
"Elements in both sets (retainAll)."
],
[
"difference",
"Elements in one set but not the other (removeAll)."
]
],
"mistakes": [
"Calling retainAll on a set you still need unchanged.",
"Depending on Set.of iteration order.",
"Using list.contains in hot loops."
],
"recap": [
"add returns false for duplicates.",
"HashSet fast, LinkedHashSet ordered, TreeSet sorted.",
"retainAll / addAll / removeAll for set algebra.",
"Copy before mutating."
],
"qs": [
{
"q": "What's printed?",
"w": "add reports whether it changed the set.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> s = new HashSet<>();\n        System.out.println(s.add(1) + \" \" + s.add(1) + \" \" + s.size());\n    }\n}",
"a": "true false 1"
},
{
"q": "What's printed?",
"w": "Sorted and unique.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> s = new TreeSet<>(List.of(\"pear\", \"apple\", \"fig\", \"apple\"));\n        System.out.println(s);\n    }\n}",
"a": "[apple, fig, pear]"
},
{
"q": "Which method computes an intersection in place?",
"w": "Keeps only elements also in the argument.",
"a": "retainAll"
},
{
"q": "What does Set.of(\"a\", \"a\") do?",
"w": "Duplicates are rejected at creation.",
"o": [
"Throws IllegalArgumentException",
"Creates a set of one element",
"Creates a set of two elements"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Navigable sets find neighbours.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<Integer> slots = new TreeSet<>(List.of(9, 11, 14, 16));\n        System.out.println(slots.ceiling(12) + \" \" + slots.floor(12) + \" \" + slots.first());\n    }\n}",
"a": "14 11 9"
},
{
"q": "Turning an O(n²) contains loop into O(n) usually means:",
"w": "O(1) lookups.",
"o": [
"Putting the items in a HashSet first",
"Sorting the list",
"Using a LinkedList"
],
"a": 0
}
],
"exOut": "Scanned 5, unique [PB-12, WTR-24, OAT-1]\nMissing [RCE-5, TEA-9], unexpected [WTR-24]"
},
{
"t": "Sorting with Comparable and Comparator",
"m": 14,
"b": "<p>Objects have a <strong>natural order</strong> if their class implements <code>Comparable&lt;T&gt;</code> (<code>compareTo</code> returns negative, zero or positive). Strings, numbers and dates already do.</p>\n<p>A <strong>Comparator</strong> defines an order from outside the class, so you can sort the same objects many ways:</p>\n<pre><code>orders.sort(Comparator.comparing(Order::driver));\norders.sort(Comparator.comparingLong(Order::totalCents).reversed());\norders.sort(Comparator.comparing(Order::driver)\n        .thenComparing(Order::placedAt)\n        .thenComparingLong(Order::id));</code></pre>\n<ul><li><code>Collections.sort(list)</code> / <code>list.sort(null)</code> use the natural order.</li><li>Java's sort is <strong>stable</strong>: equal elements keep their relative order, which is what makes multi-key sorting work.</li><li>Never write <code>return a - b</code> in a comparator: it overflows for large values. Use <code>Integer.compare(a, b)</code>.</li></ul>",
"ex": "import java.util.*;\n\npublic class Main {\n    record Order(int id, String driver, long totalCents) implements Comparable<Order> {\n        public int compareTo(Order o) { return Integer.compare(id, o.id); }\n    }\n    public static void main(String[] args) {\n        List<Order> orders = new ArrayList<>(List.of(\n            new Order(3, \"Ben\", 2599), new Order(1, \"Ana\", 1250),\n            new Order(4, \"Ana\", 4000), new Order(2, \"Ben\", 900)));\n        Collections.sort(orders);\n        System.out.println(orders.stream().map(Order::id).toList());\n        orders.sort(Comparator.comparingLong(Order::totalCents).reversed());\n        System.out.println(orders.stream().map(Order::id).toList());\n        orders.sort(Comparator.comparing(Order::driver).thenComparingLong(Order::totalCents));\n        for (Order o : orders) System.out.println(o.driver() + \" \" + o.totalCents());\n    }\n}",
"task": "<p>Make <code>record Product(String name, String aisle, long priceCents)</code> implement <code>Comparable&lt;Product&gt;</code> by name. Sort the list three ways, printing names joined by <code>,</code>: natural order; by price descending; by aisle, then price ascending. Expected: <code>bread,eggs,milk,oats,rice</code>, <code>eggs,oats,milk,rice,bread</code>, <code>bread,rice,oats,milk,eggs</code>.</p>",
"st": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // List<Product> ps = new ArrayList<>(List.of(new Product(\"milk\", \"B\", 389), new Product(\"bread\", \"A\", 299), new Product(\"eggs\", \"B\", 549), new Product(\"oats\", \"A\", 449), new Product(\"rice\", \"A\", 349)));\n    }\n}",
"ck": "assert(/record\\s+Product\\s*\\([^)]*\\)\\s*implements\\s+Comparable\\s*<\\s*Product\\s*>/.test(code), \"Product should implement Comparable<Product>.\");\nassert(/Comparator\\.comparing/.test(code) && /thenComparing/.test(code), \"Use Comparator.comparing and thenComparing.\");\nassert(!/return\\s+[\\w.()]+\\s*-\\s*[\\w.()]+\\s*;/.test(code.replace(/priceCents\\s*\\/\\s*100/g, \"\")), \"Don't subtract in compareTo: use compare methods.\");\nassert(out.trim() === \"bread,eggs,milk,oats,rice\\neggs,oats,milk,rice,bread\\nbread,rice,oats,milk,eggs\", \"Check the three orders.\");",
"h": "ps.sort(Comparator.comparing(Product::aisle).thenComparingLong(Product::priceCents));",
"s": "import java.util.*;\n\npublic class Main {\n    record Product(String name, String aisle, long priceCents) implements Comparable<Product> {\n        public int compareTo(Product o) { return name.compareTo(o.name); }\n    }\n    static String names(List<Product> ps) {\n        StringJoiner j = new StringJoiner(\",\");\n        for (Product p : ps) j.add(p.name());\n        return j.toString();\n    }\n    public static void main(String[] args) {\n        List<Product> ps = new ArrayList<>(List.of(new Product(\"milk\", \"B\", 389), new Product(\"bread\", \"A\", 299), new Product(\"eggs\", \"B\", 549), new Product(\"oats\", \"A\", 449), new Product(\"rice\", \"A\", 349)));\n        Collections.sort(ps);\n        System.out.println(names(ps));\n        ps.sort(Comparator.comparingLong(Product::priceCents).reversed());\n        System.out.println(names(ps));\n        ps.sort(Comparator.comparing(Product::aisle).thenComparingLong(Product::priceCents));\n        System.out.println(names(ps));\n    }\n}",
"deeper": "<p>Java sorts objects with TimSort (a merge sort / insertion sort hybrid, O(n log n), very fast on partly sorted data, stable). Primitive arrays use dual-pivot quicksort, which isn't stable, but stability doesn't matter for indistinguishable primitives.</p>\n<p>A comparator should be <em>consistent with equals</em> for use in TreeSet/TreeMap: if compare says two different products are equal (same name), a TreeSet keeps only one of them. That's a real bug source when you sort by a non-unique field.</p>\n<p><code>Comparator.nullsFirst(...)</code> and <code>nullsLast(...)</code> handle null fields without NullPointerExceptions.</p>",
"terms": [
[
"Comparable",
"Interface giving a class its natural order (compareTo)."
],
[
"Comparator",
"A separate object defining an ordering."
],
[
"stable sort",
"Equal elements keep their original relative order."
],
[
"natural order",
"The ordering defined by compareTo."
]
],
"mistakes": [
"return a - b (overflow).",
"Sorting by a non-unique key in a TreeSet and losing items.",
"Forgetting reversed() applies to the whole chain before it."
],
"recap": [
"Comparable for one natural order.",
"Comparator.comparing(...).thenComparing(...).",
"reversed() for descending.",
"Use Integer.compare / Long.compare."
],
"qs": [
{
"q": "What does compareTo return when this comes before the other?",
"w": "Negative, zero, positive.",
"o": [
"A negative number",
"A positive number",
"Zero"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Length, then alphabetical.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> w = new ArrayList<>(List.of(\"kiwi\", \"fig\", \"banana\", \"apple\"));\n        w.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(w);\n    }\n}",
"a": "[fig, kiwi, apple, banana]"
},
{
"q": "Why is return a - b dangerous in a comparator?",
"w": "Use Integer.compare.",
"o": [
"It can overflow and give the wrong sign",
"It's slower",
"It doesn't compile"
],
"a": 0
},
{
"q": "What does stable sorting guarantee?",
"w": "Essential for multi-key sorts.",
"o": [
"Equal elements keep their relative order",
"The sort never throws",
"The sort is O(n)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Descending.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> n = new ArrayList<>(List.of(3, 1, 2));\n        n.sort(Comparator.reverseOrder());\n        System.out.println(n);\n    }\n}",
"a": "[3, 2, 1]"
},
{
"q": "What's printed?",
"w": "Same age compares equal, so Ben is dropped.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    record P(String name, int age) {}\n    public static void main(String[] args) {\n        Set<P> s = new TreeSet<>(Comparator.comparingInt(P::age));\n        s.add(new P(\"Ana\", 30)); s.add(new P(\"Ben\", 30)); s.add(new P(\"Cy\", 25));\n        System.out.println(s.size());\n    }\n}",
"a": "2"
}
],
"exOut": "[1, 2, 3, 4]\n[4, 3, 1, 2]\nAna 1250\nAna 4000\nBen 900\nBen 2599"
},
{
"t": "Iterating safely",
"m": 12,
"b": "<p>Removing from a collection while looping over it with for-each throws <code>ConcurrentModificationException</code>:</p>\n<pre><code>for (String s : list) if (s.isBlank()) list.remove(s);   // throws (usually)</code></pre>\n<p>Safe alternatives:</p>\n<ul><li><code>list.removeIf(s -&gt; s.isBlank());</code>: the clearest.</li><li>An explicit <code>Iterator</code> with <code>it.remove()</code>.</li><li>Build a new list of what you keep.</li><li>Loop backwards by index when removing by index.</li></ul>\n<p>The <code>Iterator</code> interface (<code>hasNext()</code>, <code>next()</code>, <code>remove()</code>) is what for-each uses behind the scenes; any class implementing <code>Iterable&lt;T&gt;</code> works in a for-each loop. <code>map.entrySet().removeIf(...)</code> and <code>map.values().removeIf(...)</code> filter maps the same way.</p>",
"ex": "import java.util.*;\n\npublic class Main {\n    static class Countdown implements Iterable<Integer> {\n        private final int from;\n        Countdown(int from) { this.from = from; }\n        public Iterator<Integer> iterator() {\n            return new Iterator<>() {\n                int n = from;\n                public boolean hasNext() { return n > 0; }\n                public Integer next() { return n--; }\n            };\n        }\n    }\n    public static void main(String[] args) {\n        List<String> notes = new ArrayList<>(List.of(\"call Ana\", \"\", \"restock oats\", \"  \", \"count drawer\"));\n        notes.removeIf(String::isBlank);\n        System.out.println(notes);\n\n        Map<String, Integer> stock = new TreeMap<>(Map.of(\"oats\", 0, \"rice\", 4, \"tea\", 0));\n        stock.values().removeIf(q -> q == 0);\n        System.out.println(stock);\n\n        for (int n : new Countdown(3)) System.out.print(n + \" \");\n        System.out.println(\"go\");\n    }\n}",
"task": "<p>Write <code>static void dropExpired(List&lt;String&gt; items, int today)</code> where each item is like <code>\"milk@27\"</code> (expiry day). Remove items whose day is less than <code>today</code> using an explicit <code>Iterator</code> and <code>it.remove()</code>. Then write <code>static void dropZero(Map&lt;String, Integer&gt; stock)</code> using <code>removeIf</code>. The demo should print <code>[bread@29, eggs@28]</code> and <code>{rice=4}</code>.</p>",
"st": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<String> items = new ArrayList<>(List.of(\"milk@26\", \"bread@29\", \"yogurt@25\", \"eggs@28\"));\n        dropExpired(items, 28);\n        Map<String, Integer> stock = new TreeMap<>(Map.of(\"oats\", 0, \"rice\", 4));\n        dropZero(stock);\n        System.out.println(items);\n        System.out.println(stock);\n    }\n}",
"ck": "assert(/Iterator\\s*<\\s*String\\s*>\\s+\\w+\\s*=\\s*items\\.iterator\\s*\\(\\s*\\)/.test(code) && /\\.remove\\s*\\(\\s*\\)/.test(code), \"Use Iterator<String> it = items.iterator() and it.remove().\");\nassert(/removeIf/.test(code), \"Use removeIf in dropZero.\");\nassert(out.trim() === \"[bread@29, eggs@28]\\n{rice=4}\", \"Print [bread@29, eggs@28] then {rice=4}.\");",
"h": "int day = Integer.parseInt(s.substring(s.indexOf('@') + 1)); if (day < today) it.remove();",
"s": "import java.util.*;\n\npublic class Main {\n    static void dropExpired(List<String> items, int today) {\n        Iterator<String> it = items.iterator();\n        while (it.hasNext()) {\n            String s = it.next();\n            int day = Integer.parseInt(s.substring(s.indexOf('@') + 1));\n            if (day < today) it.remove();\n        }\n    }\n    static void dropZero(Map<String, Integer> stock) {\n        stock.values().removeIf(q -> q == 0);\n    }\n    public static void main(String[] args) {\n        List<String> items = new ArrayList<>(List.of(\"milk@26\", \"bread@29\", \"yogurt@25\", \"eggs@28\"));\n        dropExpired(items, 28);\n        Map<String, Integer> stock = new TreeMap<>(Map.of(\"oats\", 0, \"rice\", 4));\n        dropZero(stock);\n        System.out.println(items);\n        System.out.println(stock);\n    }\n}",
"deeper": "<p>Collections keep a modification counter; iterators remember it and throw if it changes behind their back. This is \"fail-fast\" behaviour, a best-effort bug detector rather than a guarantee: some removals near the end of a list slip through silently, which makes the bug intermittent.</p>\n<p>\"Concurrent\" in the exception's name is misleading: it happens in single-threaded code. For real multi-threaded access, use <code>java.util.concurrent</code> collections (Level 7).</p>\n<p>Anonymous classes (<code>new Iterator&lt;&gt;() { ... }</code>) create a one-off implementation inline; lambdas replaced most of them, but they're still needed for interfaces with more than one abstract method.</p>",
"terms": [
[
"Iterator",
"An object stepping through a collection (hasNext, next, remove)."
],
[
"Iterable",
"Anything usable in a for-each loop."
],
[
"ConcurrentModificationException",
"Thrown when a collection changes during iteration."
],
[
"removeIf",
"Removes all elements matching a condition."
],
[
"fail-fast",
"Detecting misuse early by throwing."
]
],
"mistakes": [
"list.remove inside for-each.",
"Removing by index while looping forward (skips elements).",
"Assuming the exception means threads are involved."
],
"recap": [
"removeIf is the clean way.",
"Iterator.remove for custom logic.",
"Iterable makes for-each work.",
"Map views support removeIf."
],
"qs": [
{
"q": "What's thrown by removing from a list inside its for-each loop?",
"w": "Fail-fast iterators.",
"o": [
"ConcurrentModificationException",
"IndexOutOfBoundsException",
"Nothing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Keeps the odds.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> a = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));\n        a.removeIf(n -> n % 2 == 0);\n        System.out.println(a);\n    }\n}",
"a": "[1, 3, 5]"
},
{
"q": "What's printed?",
"w": "Forward index removal skips the next element.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> a = new ArrayList<>(List.of(2, 2, 3));\n        for (int i = 0; i < a.size(); i++) if (a.get(i) == 2) a.remove(i);\n        System.out.println(a);\n    }\n}",
"a": "[2, 3]"
},
{
"q": "Which interface makes a class usable in a for-each loop?",
"w": "It returns an Iterator.",
"a": "Iterable"
},
{
"q": "What's printed?",
"w": "Step by step.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Iterator<String> it = List.of(\"a\", \"b\").iterator();\n        System.out.println(it.next() + it.hasNext() + it.next() + it.hasNext());\n    }\n}",
"a": "atruebfalse"
},
{
"q": "Is ConcurrentModificationException only about multiple threads?",
"w": "The name misleads.",
"o": [
"No, it usually happens in single-threaded code",
"Yes"
],
"a": 0
}
],
"exOut": "[call Ana, restock oats, count drawer]\n{rice=4}\n3 2 1 go"
},
{
"t": "Queues, deques and priority queues",
"m": 14,
"b": "<p>Queues process items in a particular order:</p>\n<ul><li><strong>FIFO queue</strong> (first in, first out): <code>Queue&lt;Order&gt; q = new ArrayDeque&lt;&gt;(); q.offer(o); q.poll();</code>: orders waiting for a driver.</li><li><strong>Stack</strong> (last in, first out): <code>Deque&lt;String&gt; stack = new ArrayDeque&lt;&gt;(); stack.push(x); stack.pop();</code>: undo history, bracket matching. (Avoid the legacy <code>Stack</code> class.)</li><li><strong>Deque</strong>: add or remove at both ends (<code>offerFirst</code>, <code>pollLast</code>).</li><li><strong>PriorityQueue</strong>: <code>poll()</code> always returns the smallest element by natural order or a comparator: urgent deliveries first, the next event in a simulation, Dijkstra's shortest path.</li></ul>\n<p><code>offer</code>/<code>poll</code>/<code>peek</code> return false or null on failure; <code>add</code>/<code>remove</code>/<code>element</code> throw instead.</p>",
"ex": "import java.util.*;\n\npublic class Main {\n    record Delivery(String id, int priority, int minutesWaiting) {}\n    public static void main(String[] args) {\n        Deque<String> undo = new ArrayDeque<>();\n        undo.push(\"add oats\"); undo.push(\"add rice\"); undo.push(\"remove oats\");\n        System.out.println(\"Undo \" + undo.pop() + \", then \" + undo.pop());\n\n        PriorityQueue<Delivery> pq = new PriorityQueue<>(\n            Comparator.comparingInt(Delivery::priority).thenComparing(Comparator.comparingInt(Delivery::minutesWaiting).reversed()));\n        pq.offer(new Delivery(\"D1\", 2, 10));\n        pq.offer(new Delivery(\"D2\", 1, 5));\n        pq.offer(new Delivery(\"D3\", 2, 25));\n        pq.offer(new Delivery(\"D4\", 1, 12));\n        while (!pq.isEmpty()) System.out.print(pq.poll().id() + \" \");\n        System.out.println();\n    }\n}",
"task": "<p>Write <code>static boolean balanced(String s)</code> that checks brackets <code>()[]{}</code> are balanced using an <code>ArrayDeque</code> as a stack, ignoring other characters. Then use a <code>PriorityQueue&lt;Integer&gt;</code> to print the 3 smallest wait times from the array, in order. Expected output: <code>true false false</code> then <code>2 4 7</code>.</p>",
"st": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        System.out.println(balanced(\"{a[b(c)]d}\") + \" \" + balanced(\"(]\") + \" \" + balanced(\"(()\"));\n        int[] waits = {12, 7, 30, 2, 9, 4};\n\n    }\n}",
"ck": "assert(/ArrayDeque/.test(code) && /\\.push\\s*\\(/.test(code) && /\\.pop\\s*\\(/.test(code), \"Use an ArrayDeque with push and pop.\");\nassert(/PriorityQueue\\s*<\\s*Integer\\s*>/.test(code), \"Use a PriorityQueue<Integer>.\");\nassert(out.trim() === \"true false false\\n2 4 7\", \"Print true false false then 2 4 7.\");",
"h": "For a closer, the stack must be non-empty and pop() must be the matching opener; at the end the stack must be empty.",
"s": "import java.util.*;\n\npublic class Main {\n    static boolean balanced(String s) {\n        Deque<Character> stack = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '[' || c == '{') {\n                stack.push(c);\n            } else if (c == ')' || c == ']' || c == '}') {\n                if (stack.isEmpty()) return false;\n                char open = stack.pop();\n                if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{')) return false;\n            }\n        }\n        return stack.isEmpty();\n    }\n    public static void main(String[] args) {\n        System.out.println(balanced(\"{a[b(c)]d}\") + \" \" + balanced(\"(]\") + \" \" + balanced(\"(()\"));\n        int[] waits = {12, 7, 30, 2, 9, 4};\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int w : waits) pq.offer(w);\n        StringJoiner j = new StringJoiner(\" \");\n        for (int i = 0; i < 3; i++) j.add(String.valueOf(pq.poll()));\n        System.out.println(j);\n    }\n}",
"deeper": "<p>A PriorityQueue is a binary heap stored in an array: <code>offer</code> and <code>poll</code> are O(log n), <code>peek</code> O(1). Iterating over it (or printing it) does <em>not</em> give sorted order; only repeated <code>poll</code> does.</p>\n<p>For the \"k smallest of n\" problem, a max-heap of size k is O(n log k), better than sorting when k is small; that's a classic interview question.</p>\n<p>ArrayDeque is a circular array, faster than both <code>Stack</code> (synchronised, legacy) and <code>LinkedList</code> for stack and queue work. It doesn't allow null elements, since poll uses null to mean \"empty\".</p>",
"terms": [
[
"queue",
"First in, first out."
],
[
"stack",
"Last in, first out."
],
[
"deque",
"Double-ended queue."
],
[
"PriorityQueue",
"Always yields the smallest element first."
],
[
"heap",
"A tree structure in an array behind PriorityQueue."
]
],
"mistakes": [
"Printing a PriorityQueue and expecting sorted output.",
"Using the legacy Stack class.",
"Calling remove()/element() on an empty queue (throws) when poll()/peek() was meant."
],
"recap": [
"ArrayDeque for queues and stacks.",
"push/pop for stacks; offer/poll for queues.",
"PriorityQueue with a comparator for \"most urgent first\".",
"Heaps poll in order; iteration isn't sorted."
],
"qs": [
{
"q": "What's printed?",
"w": "FIFO; peek doesn't remove.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> q = new ArrayDeque<>();\n        q.offer(\"a\"); q.offer(\"b\"); q.offer(\"c\");\n        System.out.println(q.poll() + q.peek() + q.size());\n    }\n}",
"a": "ab2"
},
{
"q": "What's printed?",
"w": "3 + 2.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> s = new ArrayDeque<>();\n        s.push(1); s.push(2); s.push(3);\n        System.out.println(s.pop() + s.pop());\n    }\n}",
"a": "5"
},
{
"q": "What does poll() return on an empty queue?",
"w": "remove() would throw.",
"o": [
"null",
"It throws",
"0"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A max-heap with reverseOrder.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.reverseOrder());\n        pq.addAll(List.of(4, 9, 1));\n        System.out.println(pq.poll());\n    }\n}",
"a": "9"
},
{
"q": "What's the cost of PriorityQueue.poll()?",
"w": "Re-heapify.",
"o": [
"O(log n)",
"O(1)",
"O(n)"
],
"a": 0
},
{
"q": "Which structure suits undo history?",
"w": "The last action is undone first.",
"o": [
"A stack",
"A FIFO queue",
"A HashSet"
],
"a": 0
}
],
"exOut": "Undo remove oats, then add rice\nD4 D2 D3 D1 "
},
{
"t": "Immutability, equality and collections",
"m": 12,
"b": "<p>Collections rely on the contracts from Level 3:</p>\n<ul><li><code>HashSet</code>/<code>HashMap</code> need <code>equals</code> and <code>hashCode</code> to agree. A class that overrides <code>equals</code> but not <code>hashCode</code> \"loses\" objects in hash collections.</li><li>Changing a field that affects <code>hashCode</code> after inserting an object makes it unfindable. Records with immutable fields avoid this.</li></ul>\n<p>Defensive copying protects your objects' state:</p>\n<pre><code>record Route(String driver, List&lt;String&gt; stops) {\n    Route { stops = List.copyOf(stops); }    // immutable snapshot\n}</code></pre>\n<ul><li><code>List.copyOf</code>, <code>Set.copyOf</code>, <code>Map.copyOf</code> make immutable copies (and reject nulls).</li><li><code>Collections.unmodifiableList(list)</code> makes a read-only <em>view</em>: it can't be changed through the view, but changes to the original show through.</li><li>Returning internal mutable lists from getters lets callers break your invariants.</li></ul>",
"ex": "import java.util.*;\n\npublic class Main {\n    record Route(String driver, List<String> stops) {\n        Route { stops = List.copyOf(stops); }\n    }\n    static class BadKey {\n        int id;\n        BadKey(int id) { this.id = id; }\n        @Override public boolean equals(Object o) { return o instanceof BadKey b && b.id == id; }\n        @Override public int hashCode() { return id; }\n    }\n    public static void main(String[] args) {\n        List<String> stops = new ArrayList<>(List.of(\"Elm\", \"Oak\"));\n        Route r = new Route(\"Ana\", stops);\n        stops.add(\"Pine\");\n        System.out.println(r.stops() + \" vs original \" + stops);\n\n        Set<BadKey> set = new HashSet<>();\n        BadKey k = new BadKey(1);\n        set.add(k);\n        k.id = 2;\n        System.out.println(\"contains after mutation: \" + set.contains(k) + \", size \" + set.size());\n\n        List<String> view = Collections.unmodifiableList(stops);\n        stops.add(\"Birch\");\n        System.out.println(\"view sees \" + view.size() + \" stops\");\n    }\n}",
"task": "<p>The <code>Shift</code> class leaks its internal list. Fix it: the constructor should store a copy (<code>List.copyOf</code>), <code>workers()</code> should return an unmodifiable list, and <code>addWorker</code> should be the only way to add (store the workers in a private <code>ArrayList</code>). The demo should print <code>[Ana, Ben] [Ana, Ben, Cy] blocked</code>.</p>",
"st": "import java.util.*;\n\npublic class Main {\n    static class Shift {\n        private List<String> workers;\n        Shift(List<String> workers) { this.workers = workers; }\n        List<String> workers() { return workers; }\n        void addWorker(String w) { workers.add(w); }\n    }\n    public static void main(String[] args) {\n        List<String> initial = new ArrayList<>(List.of(\"Ana\", \"Ben\"));\n        Shift s = new Shift(initial);\n        initial.add(\"Intruder\");\n        String before = s.workers().toString();\n        s.addWorker(\"Cy\");\n        String result;\n        try { s.workers().add(\"Hacker\"); result = \"leaked\"; } catch (UnsupportedOperationException e) { result = \"blocked\"; }\n        System.out.println(before + \" \" + s.workers() + \" \" + result);\n    }\n}",
"ck": "assert(/private\\s+final\\s+List\\s*<\\s*String\\s*>\\s+workers\\s*=\\s*new\\s+ArrayList|private\\s+final\\s+ArrayList\\s*<\\s*String\\s*>\\s+workers/.test(code) || /this\\.workers\\s*=\\s*new\\s+ArrayList\\s*<\\s*>\\s*\\(\\s*List\\.copyOf/.test(code), \"Store workers in a private ArrayList copied from List.copyOf(...).\");\nassert(/List\\.copyOf/.test(code), \"Copy the input with List.copyOf.\");\nassert(/unmodifiableList|List\\.copyOf\\s*\\(\\s*workers\\s*\\)/.test(code), \"Return an unmodifiable list from workers().\");\nassert(out.trim() === \"[Ana, Ben] [Ana, Ben, Cy] blocked\", \"Print [Ana, Ben] [Ana, Ben, Cy] blocked.\");",
"h": "private final List<String> workers; Shift(List<String> w) { this.workers = new ArrayList<>(List.copyOf(w)); } List<String> workers() { return Collections.unmodifiableList(workers); }",
"s": "import java.util.*;\n\npublic class Main {\n    static class Shift {\n        private final List<String> workers;\n        Shift(List<String> workers) { this.workers = new ArrayList<>(List.copyOf(workers)); }\n        List<String> workers() { return Collections.unmodifiableList(workers); }\n        void addWorker(String w) { workers.add(Objects.requireNonNull(w)); }\n    }\n    public static void main(String[] args) {\n        List<String> initial = new ArrayList<>(List.of(\"Ana\", \"Ben\"));\n        Shift s = new Shift(initial);\n        initial.add(\"Intruder\");\n        String before = s.workers().toString();\n        s.addWorker(\"Cy\");\n        String result;\n        try { s.workers().add(\"Hacker\"); result = \"leaked\"; } catch (UnsupportedOperationException e) { result = \"blocked\"; }\n        System.out.println(before + \" \" + s.workers() + \" \" + result);\n    }\n}",
"deeper": "<p>Returning an unmodifiable view is cheap (no copying) and stays live: callers see later additions. Returning <code>List.copyOf(workers)</code> gives a frozen snapshot instead. Choose based on whether callers should observe changes.</p>\n<p>Immutability makes code easier to reason about and safe to share between threads: an object that can't change can't be corrupted by concurrent access. That's why records, <code>String</code>, <code>LocalDate</code> and <code>List.of</code> are immutable.</p>\n<p>Bloch's <em>Effective Java</em> Items 17 (\"Minimize mutability\") and 50 (\"Make defensive copies when needed\") are the classic references.</p>",
"terms": [
[
"defensive copy",
"Copying input or output to protect internal state."
],
[
"unmodifiable view",
"A read-only wrapper over a collection that still reflects changes."
],
[
"immutable collection",
"A collection that can never change (List.of, List.copyOf)."
],
[
"invariant",
"A rule about an object's state that must always hold."
]
],
"mistakes": [
"Storing a caller's list directly.",
"Returning internal mutable collections from getters.",
"Mutating hash keys after insertion."
],
"recap": [
"Copy in (List.copyOf), protect out (unmodifiable).",
"Records + immutable fields = safe keys.",
"Views stay live; copies are snapshots.",
"equals and hashCode together."
],
"qs": [
{
"q": "What's printed?",
"w": "Copies freeze; views follow.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> a = new ArrayList<>(List.of(\"x\"));\n        List<String> copy = List.copyOf(a);\n        List<String> view = Collections.unmodifiableList(a);\n        a.add(\"y\");\n        System.out.println(copy.size() + \" \" + view.size());\n    }\n}",
"a": "1 2"
},
{
"q": "What happens when an object's hashCode changes while it's in a HashSet?",
"w": "Keys must not change.",
"o": [
"contains may no longer find it",
"The set rehashes it automatically",
"It's removed"
],
"a": 0
},
{
"q": "What does List.copyOf do with null elements?",
"w": "Immutable collections reject nulls.",
"o": [
"Throws NullPointerException",
"Keeps them",
"Drops them"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Records implement equals and hashCode.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    record Tag(String name) {}\n    public static void main(String[] args) {\n        Set<Tag> s = new HashSet<>(List.of(new Tag(\"a\"), new Tag(\"a\"), new Tag(\"b\")));\n        System.out.println(s.size());\n    }\n}",
"a": "2"
},
{
"q": "Why are immutable objects safe to share between threads?",
"w": "No writes, no races.",
"o": [
"They can't be changed, so there's nothing to corrupt",
"The JVM locks them",
"They're copied automatically"
],
"a": 0
},
{
"q": "Which Effective Java item says \"Minimize mutability\"?",
"w": "Classic advice.",
"o": [
"Item 17",
"Item 1",
"Item 90"
],
"a": 0
}
],
"exOut": "[Elm, Oak] vs original [Elm, Oak, Pine]\ncontains after mutation: false, size 1\nview sees 4 stops"
},
{
"t": "Level project: a delivery dispatch board",
"m": 40,
"project": true,
"b": "<p>Build the dispatch board behind a store's delivery screen, choosing the right collection for each job. Requirements:</p>\n<ul><li><code>enum Priority { URGENT, NORMAL, LOW }</code> and <code>record Order(int id, String zone, Priority priority, int placedMinute, long totalCents)</code>.</li><li>A generic <code>record Assignment&lt;T&gt;(String driver, List&lt;T&gt; items)</code> that stores an immutable copy of its list.</li><li><code>class DispatchBoard</code> with:<ul><li>a <code>PriorityQueue&lt;Order&gt;</code> of waiting orders: priority first, then earliest <code>placedMinute</code>, then id;</li><li>a <code>TreeMap</code> from driver to the <code>Set</code> of zones they cover, and from driver to their assigned orders;</li><li>a <code>HashSet</code> of seen ids so <code>place(Order)</code> rejects duplicates (returns false).</li></ul></li><li><code>dispatch(int maxPerDriver)</code> polls orders in priority order and gives each to the eligible driver (covers the zone, under the limit) with the fewest orders, ties going to the first driver alphabetically; orders nobody can take go back into the queue. It returns one <code>Assignment&lt;Integer&gt;</code> of order ids per driver, alphabetically.</li><li><code>stillWaiting()</code> (ids sorted) and <code>revenueByZone()</code> (a TreeMap built with <code>merge</code>).</li></ul>\n<p>The demo must print:</p>\n<pre><code>Duplicates rejected: 1\nAna -> [103, 102]\nBen -> [106, 101]\nCy -> [105]\nWaiting: [104, 107]\nRevenue by zone: {east=7775, north=1800, south=1575}</code></pre>",
"ex": "import java.util.*;\n\npublic class Main {\n    record Job(String name, int prio) {}\n    public static void main(String[] args) {\n        PriorityQueue<Job> q = new PriorityQueue<>(Comparator.comparingInt(Job::prio).thenComparing(Job::name));\n        q.addAll(List.of(new Job(\"b\", 2), new Job(\"a\", 2), new Job(\"z\", 1)));\n        Map<String, List<String>> byLetter = new TreeMap<>();\n        while (!q.isEmpty()) {\n            Job j = q.poll();\n            byLetter.computeIfAbsent(j.prio() == 1 ? \"first\" : \"later\", k -> new ArrayList<>()).add(j.name());\n        }\n        System.out.println(byLetter);\n    }\n}",
"task": "<p>Build the dispatch board above the demo in the starter.</p>",
"st": "import java.util.*;\n\npublic class Main {\n    // enum Priority, record Order, record Assignment<T>, class DispatchBoard\n\n    public static void main(String[] args) {\n        DispatchBoard board = new DispatchBoard();\n        board.addDriver(\"Ana\", \"north\", \"east\");\n        board.addDriver(\"Ben\", \"east\");\n        board.addDriver(\"Cy\", \"south\");\n        Order[] orders = {\n            new Order(101, \"east\", Priority.NORMAL, 5, 2450),\n            new Order(102, \"north\", Priority.URGENT, 9, 1800),\n            new Order(103, \"east\", Priority.URGENT, 7, 3125),\n            new Order(101, \"east\", Priority.NORMAL, 5, 2450),\n            new Order(104, \"west\", Priority.LOW, 2, 990),\n            new Order(105, \"south\", Priority.LOW, 1, 1575),\n            new Order(106, \"east\", Priority.NORMAL, 3, 2200),\n            new Order(107, \"north\", Priority.NORMAL, 11, 1340)\n        };\n        int rejected = 0;\n        for (Order o : orders) if (!board.place(o)) rejected++;\n        System.out.println(\"Duplicates rejected: \" + rejected);\n        for (Assignment<Integer> a : board.dispatch(2)) System.out.println(a.driver() + \" -> \" + a.items());\n        System.out.println(\"Waiting: \" + board.stillWaiting());\n        System.out.println(\"Revenue by zone: \" + board.revenueByZone());\n    }\n}",
"ck": "assert(/enum\\s+Priority/.test(code) && /record\\s+Order\\s*\\(/.test(code), \"Declare enum Priority and record Order.\");\nassert(/record\\s+Assignment\\s*<\\s*T\\s*>/.test(code) && /List\\.copyOf/.test(code), \"Declare generic record Assignment<T> storing List.copyOf(items).\");\nassert(/PriorityQueue\\s*<\\s*Order\\s*>/.test(code), \"Keep waiting orders in a PriorityQueue<Order>.\");\nassert(/TreeMap/.test(code) && /HashSet/.test(code), \"Use TreeMaps for drivers and a HashSet for seen ids.\");\nassert(/\\.merge\\s*\\(/.test(code), \"Build revenueByZone with merge.\");\nassert(out.trim() === \"Duplicates rejected: 1\\nAna -> [103, 102]\\nBen -> [106, 101]\\nCy -> [105]\\nWaiting: [104, 107]\\nRevenue by zone: {east=7775, north=1800, south=1575}\", \"Check the demo output line by line.\");",
"h": "The comparator: Comparator.comparing(Order::priority).thenComparingInt(Order::placedMinute).thenComparingInt(Order::id). Enums compare by declaration order, so URGENT comes first.",
"s": "import java.util.*;\n\npublic class Main {\n    enum Priority { URGENT, NORMAL, LOW }\n\n    record Order(int id, String zone, Priority priority, int placedMinute, long totalCents) {}\n\n    record Assignment<T>(String driver, List<T> items) {\n        Assignment { items = List.copyOf(items); }\n    }\n\n    static class DispatchBoard {\n        private final PriorityQueue<Order> waiting = new PriorityQueue<>(\n            Comparator.comparing(Order::priority).thenComparingInt(Order::placedMinute).thenComparingInt(Order::id));\n        private final Map<String, Set<String>> driverZones = new TreeMap<>();\n        private final Map<String, List<Order>> assigned = new TreeMap<>();\n        private final Set<Integer> seenIds = new HashSet<>();\n\n        void addDriver(String name, String... zones) {\n            driverZones.put(name, new TreeSet<>(List.of(zones)));\n            assigned.put(name, new ArrayList<>());\n        }\n\n        boolean place(Order o) {\n            if (!seenIds.add(o.id())) return false;\n            waiting.offer(o);\n            return true;\n        }\n\n        List<Assignment<Integer>> dispatch(int maxPerDriver) {\n            List<Order> unassigned = new ArrayList<>();\n            while (!waiting.isEmpty()) {\n                Order o = waiting.poll();\n                String best = null;\n                for (Map.Entry<String, Set<String>> e : driverZones.entrySet()) {\n                    int load = assigned.get(e.getKey()).size();\n                    if (e.getValue().contains(o.zone()) && load < maxPerDriver\n                            && (best == null || load < assigned.get(best).size())) {\n                        best = e.getKey();\n                    }\n                }\n                if (best == null) unassigned.add(o);\n                else assigned.get(best).add(o);\n            }\n            waiting.addAll(unassigned);\n            List<Assignment<Integer>> result = new ArrayList<>();\n            for (Map.Entry<String, List<Order>> e : assigned.entrySet()) {\n                List<Integer> ids = new ArrayList<>();\n                for (Order o : e.getValue()) ids.add(o.id());\n                result.add(new Assignment<>(e.getKey(), ids));\n            }\n            return result;\n        }\n\n        List<Integer> stillWaiting() {\n            List<Order> copy = new ArrayList<>(waiting);\n            copy.sort(Comparator.comparingInt(Order::id));\n            List<Integer> ids = new ArrayList<>();\n            for (Order o : copy) ids.add(o.id());\n            return ids;\n        }\n\n        Map<String, Long> revenueByZone() {\n            Map<String, Long> totals = new TreeMap<>();\n            for (List<Order> os : assigned.values())\n                for (Order o : os) totals.merge(o.zone(), o.totalCents(), Long::sum);\n            return totals;\n        }\n    }\n\n    public static void main(String[] args) {\n        DispatchBoard board = new DispatchBoard();\n        board.addDriver(\"Ana\", \"north\", \"east\");\n        board.addDriver(\"Ben\", \"east\");\n        board.addDriver(\"Cy\", \"south\");\n        Order[] orders = {\n            new Order(101, \"east\", Priority.NORMAL, 5, 2450),\n            new Order(102, \"north\", Priority.URGENT, 9, 1800),\n            new Order(103, \"east\", Priority.URGENT, 7, 3125),\n            new Order(101, \"east\", Priority.NORMAL, 5, 2450),\n            new Order(104, \"west\", Priority.LOW, 2, 990),\n            new Order(105, \"south\", Priority.LOW, 1, 1575),\n            new Order(106, \"east\", Priority.NORMAL, 3, 2200),\n            new Order(107, \"north\", Priority.NORMAL, 11, 1340)\n        };\n        int rejected = 0;\n        for (Order o : orders) if (!board.place(o)) rejected++;\n        System.out.println(\"Duplicates rejected: \" + rejected);\n        for (Assignment<Integer> a : board.dispatch(2)) System.out.println(a.driver() + \" -> \" + a.items());\n        System.out.println(\"Waiting: \" + board.stillWaiting());\n        System.out.println(\"Revenue by zone: \" + board.revenueByZone());\n    }\n}",
"deeper": "<p>Every structure here was chosen for an operation: the priority queue for \"next most urgent\", the hash set for O(1) duplicate checks, tree maps for stable alphabetical output, sets for zone membership. Choosing data structures by the operations you need is most of practical algorithm design.</p>\n<p>The greedy rule (fewest orders first) is simple and fair but not optimal: real dispatch systems weigh travel time, batching nearby drops and promised windows, which turns into vehicle-routing optimisation, a famously hard problem.</p>\n<p>Polling the priority queue empties it; that's why unassigned orders are collected and re-added. Iterating the queue directly wouldn't give priority order.</p>",
"terms": [
[
"greedy algorithm",
"Making the locally best choice at each step."
],
[
"dispatch",
"Assigning work (orders) to resources (drivers)."
],
[
"load balancing",
"Spreading work evenly across workers."
]
],
"mistakes": [
"Iterating a PriorityQueue instead of polling it.",
"Losing unassigned orders after polling.",
"Using HashMap and getting unpredictable driver order."
],
"recap": [
"Pick collections by operation.",
"PriorityQueue + comparator for urgency.",
"Sets for membership and duplicates.",
"TreeMap for sorted output; merge for totals."
],
"mac": "<p>On your Mac, try changing <code>dispatch(2)</code> to <code>dispatch(3)</code> and predict the new assignment before running. Then add a fourth driver covering \"west\" and check order 104 leaves the waiting list.</p>",
"qs": [
{
"q": "What's printed?",
"w": "Enums compare by declaration order.",
"p": 1,
"c": "public class Main {\n    enum P { URGENT, NORMAL, LOW }\n    public static void main(String[] args) {\n        System.out.println(P.LOW.compareTo(P.URGENT) > 0);\n    }\n}",
"a": "true"
},
{
"q": "Which Set implementation gives O(1) duplicate checks?",
"w": "Hash lookups.",
"a": "HashSet"
},
{
"q": "Why are unassigned orders re-added to the queue?",
"w": "Polling consumes.",
"o": [
"poll() removed them, so they'd otherwise be lost",
"PriorityQueue requires it",
"To sort them"
],
"a": 0
},
{
"q": "Why use TreeMap for drivers?",
"w": "Sorted keys.",
"o": [
"Alphabetical, predictable iteration order",
"It's faster than HashMap",
"It allows duplicate keys"
],
"a": 0
},
{
"q": "What's the cost of polling all n orders from the priority queue?",
"w": "n polls at O(log n).",
"o": [
"O(n log n)",
"O(n)",
"O(n²)"
],
"a": 0
},
{
"q": "What's the one-word name for algorithms like \"give each order to the least-loaded driver\"?",
"w": "Locally best choices.",
"a": "greedy"
}
],
"exOut": "{first=[z], later=[a, b]}"
}
],
"predict": [
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> a = new ArrayList<>(List.of(1, 2, 3));\n        List<Integer> b = a;\n        b.add(4);\n        System.out.println(a.size());\n    }\n}",
"o": [
"4",
"3"
],
"a": "4",
"why": "b and a are the same list."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> m = new HashMap<>();\n        m.merge(\"x\", 5, Integer::sum);\n        m.merge(\"x\", 5, Integer::sum);\n        System.out.println(m.get(\"x\"));\n    }\n}",
"o": [
"10",
"5"
],
"a": "10",
"why": "Inserted, then combined."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Integer a = 1000, b = 1000;\n        System.out.println(a.equals(b) + \" \" + (a.intValue() == b.intValue()));\n    }\n}",
"o": [
"true true",
"false true"
],
"a": "true true",
"why": "equals and unboxed == both compare values."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> a = new ArrayList<>(List.of(\"b\", \"a\"));\n        Collections.sort(a);\n        a.add(\"0\");\n        System.out.println(a);\n    }\n}",
"o": [
"[a, b, 0]",
"[0, a, b]"
],
"a": "[a, b, 0]",
"why": "Sorting doesn't keep the list sorted afterwards."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> d = new ArrayDeque<>();\n        d.offerFirst(1); d.offerLast(2); d.offerFirst(0);\n        System.out.println(d.pollLast() + \" \" + d.peekFirst());\n    }\n}",
"o": [
"2 0",
"0 2",
"1 0"
],
"a": "2 0",
"why": "[0, 1, 2]."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> s = new TreeSet<>(Comparator.reverseOrder());\n        s.addAll(List.of(\"a\", \"c\", \"b\"));\n        System.out.println(s);\n    }\n}",
"o": [
"[c, b, a]",
"[a, b, c]"
],
"a": "[c, b, a]",
"why": "The comparator decides the order."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> m = new TreeMap<>(Map.of(\"b\", 2, \"a\", 1));\n        m.put(\"a\", m.get(\"a\") + 10);\n        System.out.println(m);\n    }\n}",
"o": [
"{a=11, b=2}",
"{b=2, a=11}"
],
"a": "{a=11, b=2}",
"why": "Sorted keys."
},
{
"c": "import java.util.*;\npublic class Main {\n    static <T> List<T> twice(T x) { return List.of(x, x); }\n    public static void main(String[] args) {\n        System.out.println(twice(\"hi\").size() + twice(3).get(1));\n    }\n}",
"o": [
"5",
"23",
"2 3"
],
"a": "5",
"why": "int 2 + Integer 3 = 5 (numeric addition happens first)."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> a = new ArrayList<>(List.of(5, 1, 4));\n        List<Integer> sorted = new ArrayList<>(a);\n        sorted.sort(null);\n        System.out.println(a + \" \" + sorted);\n    }\n}",
"o": [
"[5, 1, 4] [1, 4, 5]",
"[1, 4, 5] [1, 4, 5]"
],
"a": "[5, 1, 4] [1, 4, 5]",
"why": "The copy was sorted, not the original."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<Character, Integer> m = new TreeMap<>();\n        for (char c : \"banana\".toCharArray()) m.merge(c, 1, Integer::sum);\n        System.out.println(m);\n    }\n}",
"o": [
"{a=3, b=1, n=2}",
"{b=1, a=3, n=2}"
],
"a": "{a=3, b=1, n=2}",
"why": "Character counts, sorted."
}
],
"bugs": [
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> stock = new HashMap<>(Map.of(\"oats\", 3));\n        int beans = stock.get(\"beans\");\n        System.out.println(beans);\n    }\n}",
"o": "0",
"tip": "get returns null for a missing key; unboxing it throws NullPointerException. Use getOrDefault.",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> stock = new HashMap<>(Map.of(\"oats\", 3));\n        int beans = stock.getOrDefault(\"beans\", 0);\n        System.out.println(beans);\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(List.of(\"Ana\", \"\", \"Ben\", \"\"));\n        for (String n : names) {\n            if (n.isEmpty()) names.remove(n);\n        }\n        System.out.println(names);\n    }\n}",
"o": "[Ana, Ben]",
"tip": "Removing inside for-each throws ConcurrentModificationException. Use removeIf.",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(List.of(\"Ana\", \"\", \"Ben\", \"\"));\n        names.removeIf(String::isEmpty);\n        System.out.println(names);\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> ids = new ArrayList<>(List.of(7, 3, 9));\n        ids.remove(3);\n        System.out.println(ids);\n    }\n}",
"o": "[7, 9]",
"tip": "remove(3) means index 3 (out of bounds). Remove the value with Integer.valueOf(3).",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> ids = new ArrayList<>(List.of(7, 3, 9));\n        ids.remove(Integer.valueOf(3));\n        System.out.println(ids);\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    static class Sku {\n        final String code;\n        Sku(String code) { this.code = code; }\n        @Override public boolean equals(Object o) { return o instanceof Sku s && s.code.equals(code); }\n    }\n    public static void main(String[] args) {\n        Set<Sku> s = new HashSet<>();\n        s.add(new Sku(\"PB-12\"));\n        s.add(new Sku(\"PB-12\"));\n        System.out.println(s.size());\n    }\n}",
"o": "1",
"tip": "equals without hashCode: equal objects land in different buckets. Override hashCode too (or use a record).",
"fix": "import java.util.*;\npublic class Main {\n    record Sku(String code) {}\n    public static void main(String[] args) {\n        Set<Sku> s = new HashSet<>();\n        s.add(new Sku(\"PB-12\"));\n        s.add(new Sku(\"PB-12\"));\n        System.out.println(s.size());\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    record Order(int id, int cents) {}\n    public static void main(String[] args) {\n        List<Order> os = new ArrayList<>(List.of(new Order(1, Integer.MAX_VALUE), new Order(2, -500), new Order(3, 100)));\n        os.sort((a, b) -> a.cents() - b.cents());\n        System.out.println(os.get(0).id() + \" \" + os.get(2).id());\n    }\n}",
"o": "2 1",
"tip": "MAX_VALUE - (-500) overflows to a negative number, so the order is wrong. Use Integer.compare / comparingInt.",
"fix": "import java.util.*;\npublic class Main {\n    record Order(int id, int cents) {}\n    public static void main(String[] args) {\n        List<Order> os = new ArrayList<>(List.of(new Order(1, Integer.MAX_VALUE), new Order(2, -500), new Order(3, 100)));\n        os.sort(Comparator.comparingInt(Order::cents));\n        System.out.println(os.get(0).id() + \" \" + os.get(2).id());\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(List.of(9, 4, 7, 1, 3));\n        StringBuilder sb = new StringBuilder();\n        for (int x : pq) sb.append(x).append(\" \");\n        System.out.println(sb.toString().trim());\n    }\n}",
"o": "1 3 4 7 9",
"tip": "Iterating a heap isn't sorted; poll repeatedly instead.",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(List.of(9, 4, 7, 1, 3));\n        StringBuilder sb = new StringBuilder();\n        while (!pq.isEmpty()) sb.append(pq.poll()).append(\" \");\n        System.out.println(sb.toString().trim());\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> base = List.of(\"oats\", \"rice\");\n        base.add(\"tea\");\n        System.out.println(base);\n    }\n}",
"o": "[oats, rice, tea]",
"tip": "List.of is immutable (UnsupportedOperationException). Copy into an ArrayList first.",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> base = new ArrayList<>(List.of(\"oats\", \"rice\"));\n        base.add(\"tea\");\n        System.out.println(base);\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> morning = new TreeSet<>(List.of(\"Ana\", \"Ben\", \"Cy\"));\n        Set<String> evening = Set.of(\"Cy\", \"Ana\");\n        Set<String> both = morning;\n        both.retainAll(evening);\n        System.out.println(both + \" \" + morning.size());\n    }\n}",
"o": "[Ana, Cy] 3",
"tip": "both is the same object as morning, so retainAll shrinks morning too. Copy first.",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> morning = new TreeSet<>(List.of(\"Ana\", \"Ben\", \"Cy\"));\n        Set<String> evening = Set.of(\"Cy\", \"Ana\");\n        Set<String> both = new TreeSet<>(morning);\n        both.retainAll(evening);\n        System.out.println(both + \" \" + morning.size());\n    }\n}"
}
]
});
