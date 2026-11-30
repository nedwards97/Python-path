/* generated from course-src/java/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Lambdas, streams and Optional",
"blurb": "Functional Java: lambdas and the java.util.function interfaces, method references, Optional instead of null, the Stream API (filter, map, reduce), collectors for grouping and summarising, primitive streams and statistics, flatMap, and stream laziness and pitfalls, ending with a sales-analytics report.",
"lessons": [
{
"t": "Lambdas and functional interfaces",
"m": 14,
"b": "<p>A <strong>lambda</strong> is a short anonymous function: <code>(params) -&gt; expression</code> or <code>(params) -&gt; { statements }</code>. It can be used wherever a <strong>functional interface</strong> (one abstract method) is expected. <code>java.util.function</code> provides the common shapes:</p>\n<table><tr><th>Interface</th><th>Method</th><th>Shape</th></tr>\n<tr><td><code>Function&lt;T, R&gt;</code></td><td><code>apply</code></td><td>T → R</td></tr>\n<tr><td><code>Predicate&lt;T&gt;</code></td><td><code>test</code></td><td>T → boolean</td></tr>\n<tr><td><code>Consumer&lt;T&gt;</code></td><td><code>accept</code></td><td>T → nothing</td></tr>\n<tr><td><code>Supplier&lt;T&gt;</code></td><td><code>get</code></td><td>nothing → T</td></tr>\n<tr><td><code>BiFunction&lt;T, U, R&gt;</code></td><td><code>apply</code></td><td>(T, U) → R</td></tr>\n<tr><td><code>UnaryOperator&lt;T&gt;</code> / <code>BinaryOperator&lt;T&gt;</code></td><td><code>apply</code></td><td>T → T / (T, T) → T</td></tr></table>\n<p>They compose: <code>isCheap.and(inStock)</code>, <code>isCheap.negate()</code>, <code>addTax.andThen(round)</code>. Lambdas can use local variables from the enclosing method only if those are <strong>effectively final</strong> (never reassigned).</p>",
"ex": "import java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Long, Long> addTax = c -> c + Math.round(c * 0.0725);\n        Function<Long, String> fmt = c -> String.format(\"$%d.%02d\", c / 100, c % 100);\n        Predicate<Long> overFifty = c -> c > 5000;\n        Supplier<String> greeting = () -> \"Next customer!\";\n        BinaryOperator<Long> bigger = (a, b) -> a >= b ? a : b;\n\n        System.out.println(addTax.andThen(fmt).apply(4999L));\n        System.out.println(overFifty.test(4999L) + \" \" + overFifty.negate().test(4999L));\n        System.out.println(greeting.get() + \" \" + bigger.apply(300L, 1200L));\n        Consumer<String> shout = s -> System.out.println(s.toUpperCase() + \"!\");\n        shout.andThen(s -> System.out.println(\"(\" + s.length() + \" chars)\")).accept(\"restock aisle 4\");\n    }\n}",
"task": "<p>Write <code>static Predicate&lt;String&gt; startsWithAny(String... prefixes)</code> that returns a predicate true when the string starts with any prefix. Then build <code>Function&lt;String, String&gt; clean</code> (trim) and <code>Function&lt;String, String&gt; sku</code> (uppercase), and compose them with <code>andThen</code>. Print, for each raw input, the cleaned SKU and whether it starts with <code>PB</code> or <code>WTR</code>: <code>PB-12 true</code>, <code>OAT-1 false</code>, <code>WTR-24 true</code>.</p>",
"st": "import java.util.function.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        String[] raw = {\"  pb-12 \", \"oat-1\", \" wtr-24\"};\n\n    }\n}",
"ck": "assert(/static\\s+Predicate\\s*<\\s*String\\s*>\\s+startsWithAny\\s*\\(\\s*String\\.\\.\\.\\s*prefixes\\s*\\)/.test(code), \"Write static Predicate<String> startsWithAny(String... prefixes).\");\nassert(/andThen/.test(code), \"Compose the functions with andThen.\");\nassert(out.trim() === \"PB-12 true\\nOAT-1 false\\nWTR-24 true\", \"Print PB-12 true, OAT-1 false, WTR-24 true.\");",
"h": "return s -> { for (String p : prefixes) if (s.startsWith(p)) return true; return false; };",
"s": "import java.util.function.*;\n\npublic class Main {\n    static Predicate<String> startsWithAny(String... prefixes) {\n        return s -> {\n            for (String p : prefixes) if (s.startsWith(p)) return true;\n            return false;\n        };\n    }\n    public static void main(String[] args) {\n        String[] raw = {\"  pb-12 \", \"oat-1\", \" wtr-24\"};\n        Function<String, String> clean = String::trim;\n        Function<String, String> sku = String::toUpperCase;\n        Function<String, String> normalize = clean.andThen(sku);\n        Predicate<String> tracked = startsWithAny(\"PB\", \"WTR\");\n        for (String r : raw) {\n            String s = normalize.apply(r);\n            System.out.println(s + \" \" + tracked.test(s));\n        }\n    }\n}",
"deeper": "<p>A function that returns a function (like <code>startsWithAny</code>) is a <strong>higher-order function</strong>; the returned lambda \"closes over\" <code>prefixes</code>, making it a closure.</p>\n<p>The boxed interfaces have primitive versions (<code>IntPredicate</code>, <code>ToLongFunction</code>, <code>IntBinaryOperator</code>) that avoid boxing overhead in hot code.</p>\n<p>Java requires effectively-final captures to avoid confusing behaviour with threads and to keep lambdas simple. To accumulate inside a lambda, use a stream reduction, an <code>AtomicInteger</code>, or a one-element array as a last resort.</p>",
"terms": [
[
"lambda",
"An anonymous function expression."
],
[
"functional interface",
"An interface with one abstract method."
],
[
"effectively final",
"A local variable never reassigned after initialisation."
],
[
"higher-order function",
"A function that takes or returns functions."
],
[
"closure",
"A function that captures variables from its surrounding scope."
]
],
"mistakes": [
"Reassigning a captured local variable (compile error).",
"Writing custom interfaces when java.util.function has one.",
"Long multi-statement lambdas that should be named methods."
],
"recap": [
"(x) -> expr; any functional interface.",
"Function, Predicate, Consumer, Supplier, BiFunction.",
"Compose with andThen, and, negate.",
"Captures must be effectively final."
],
"qs": [
{
"q": "What's printed?",
"w": "andThen runs after; compose runs before.",
"p": 1,
"c": "import java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> dbl = x -> x * 2, inc = x -> x + 1;\n        System.out.println(dbl.andThen(inc).apply(5) + \" \" + dbl.compose(inc).apply(5));\n    }\n}",
"a": "11 12"
},
{
"q": "Which interface takes a value and returns a boolean?",
"w": "test(T).",
"o": [
"Predicate",
"Supplier",
"Consumer"
],
"a": 0
},
{
"q": "Which interface takes nothing and returns a value?",
"w": "get().",
"a": "Supplier"
},
{
"q": "What's printed?",
"w": "Not empty and short.",
"p": 1,
"c": "import java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<String> empty = String::isEmpty;\n        System.out.println(empty.negate().and(s -> s.length() < 4).test(\"abc\"));\n    }\n}",
"a": "true"
},
{
"q": "Can a lambda modify a local variable from the enclosing method?",
"w": "Fields are different.",
"o": [
"No, captured locals must be effectively final",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "(2*3)^2.",
"p": 1,
"c": "import java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        BiFunction<Integer, Integer, Integer> area = (w, h) -> w * h;\n        UnaryOperator<Integer> sq = x -> x * x;\n        System.out.println(area.andThen(sq).apply(2, 3));\n    }\n}",
"a": "36"
}
],
"exOut": "$53.61\nfalse true\nNext customer! 1200\nRESTOCK AISLE 4!\n(15 chars)"
},
{
"t": "Method references",
"m": 10,
"b": "<p>When a lambda just calls an existing method, a <strong>method reference</strong> says so more directly:</p>\n<table><tr><th>Kind</th><th>Reference</th><th>Lambda equivalent</th></tr>\n<tr><td>Static method</td><td><code>Integer::parseInt</code></td><td><code>s -&gt; Integer.parseInt(s)</code></td></tr>\n<tr><td>Instance method of the argument</td><td><code>String::toUpperCase</code></td><td><code>s -&gt; s.toUpperCase()</code></td></tr>\n<tr><td>Instance method of a specific object</td><td><code>System.out::println</code></td><td><code>x -&gt; System.out.println(x)</code></td></tr>\n<tr><td>Constructor</td><td><code>ArrayList::new</code></td><td><code>() -&gt; new ArrayList&lt;&gt;()</code></td></tr></table>\n<p>Record accessors make excellent method references: <code>Comparator.comparing(Order::total)</code>. Use whichever form reads better; a lambda with logic is clearer than a contrived reference.</p>",
"ex": "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    record Item(String name, int qty) {\n        static boolean isLow(Item i) { return i.qty() < 5; }\n    }\n    public static void main(String[] args) {\n        Function<String, Integer> parse = Integer::parseInt;\n        Function<String, String> upper = String::toUpperCase;\n        BiFunction<String, Integer, Item> make = Item::new;\n        Predicate<Item> low = Item::isLow;\n        Supplier<List<Item>> fresh = ArrayList::new;\n\n        List<Item> items = fresh.get();\n        items.add(make.apply(upper.apply(\"oats\"), parse.apply(\"3\")));\n        items.add(make.apply(\"RICE\", 12));\n        items.sort(Comparator.comparing(Item::qty));\n        items.forEach(System.out::println);\n        System.out.println(\"low: \" + low.test(items.get(0)));\n    }\n}",
"task": "<p>Replace every lambda in the starter with a method reference (static, instance-of-argument, specific-object or constructor as appropriate) without changing the output.</p>",
"st": "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    record Driver(String name, int deliveries) {}\n    public static void main(String[] args) {\n        Function<String, Integer> toInt = s -> Integer.parseInt(s);\n        BiFunction<String, Integer, Driver> make = (n, d) -> new Driver(n, d);\n        Function<String, String> trim = s -> s.trim();\n        List<Driver> ds = new ArrayList<>();\n        ds.add(make.apply(trim.apply(\" Ana \"), toInt.apply(\"14\")));\n        ds.add(make.apply(trim.apply(\"Ben\"), toInt.apply(\"9\")));\n        ds.sort(Comparator.comparing(d -> d.deliveries()));\n        ds.forEach(d -> System.out.println(d));\n    }\n}",
"ck": "assert(!/->/.test(code), \"Replace every lambda (->) with a method reference.\");\nassert(/Integer::parseInt/.test(code) && /Driver::new/.test(code) && /String::trim/.test(code) && /Driver::deliveries/.test(code) && /System\\.out::println/.test(code), \"Use Integer::parseInt, Driver::new, String::trim, Driver::deliveries and System.out::println.\");\nassert(out.trim() === \"Driver[name=Ben, deliveries=9]\\nDriver[name=Ana, deliveries=14]\", \"The output should be unchanged.\");",
"h": "Comparator.comparing(Driver::deliveries); ds.forEach(System.out::println);",
"s": "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    record Driver(String name, int deliveries) {}\n    public static void main(String[] args) {\n        Function<String, Integer> toInt = Integer::parseInt;\n        BiFunction<String, Integer, Driver> make = Driver::new;\n        Function<String, String> trim = String::trim;\n        List<Driver> ds = new ArrayList<>();\n        ds.add(make.apply(trim.apply(\" Ana \"), toInt.apply(\"14\")));\n        ds.add(make.apply(trim.apply(\"Ben\"), toInt.apply(\"9\")));\n        ds.sort(Comparator.comparing(Driver::deliveries));\n        ds.forEach(System.out::println);\n    }\n}",
"deeper": "<p>The compiler picks the reference kind from the target interface's shape. <code>String::compareTo</code> fits a <code>Comparator&lt;String&gt;</code> because the first argument becomes the receiver: <code>(a, b) -&gt; a.compareTo(b)</code>.</p>\n<p>Overloaded methods can make references ambiguous (<code>Integer::toString</code> matches both the static and instance version for a <code>Function&lt;Integer, String&gt;</code>); a lambda resolves it.</p>\n<p><code>forEach(System.out::println)</code> is convenient for debugging, but in real code prefer collecting results and printing once.</p>",
"terms": [
[
"method reference",
"Class::method shorthand for a lambda calling that method."
],
[
"constructor reference",
"Class::new."
],
[
"bound reference",
"A reference to a method of a specific object (System.out::println)."
]
],
"mistakes": [
"Forcing a reference where a lambda is clearer.",
"Ambiguous references to overloaded methods.",
"Confusing static and instance references."
],
"recap": [
"Four kinds: static, argument instance, bound instance, constructor.",
"Record accessors pair with Comparator.comparing.",
"Readability decides."
],
"qs": [
{
"q": "What does String::length mean as a Function<String, Integer>?",
"w": "The argument is the receiver.",
"o": [
"s -> s.length()",
"() -> String.length()",
"s -> String.length(s)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A constructor reference.",
"p": 1,
"c": "import java.util.*;\nimport java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        Supplier<StringBuilder> sb = StringBuilder::new;\n        System.out.println(sb.get().append(\"hi\").reverse());\n    }\n}",
"a": "ih"
},
{
"q": "Which is a bound method reference?",
"w": "It's tied to the System.out object.",
"o": [
"System.out::println",
"Integer::parseInt",
"String::trim"
],
"a": 0
},
{
"q": "What's printed?",
"w": "(a, b) -> a.compareToIgnoreCase(b).",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> w = new ArrayList<>(List.of(\"pear\", \"Apple\", \"fig\"));\n        w.sort(String::compareToIgnoreCase);\n        System.out.println(w);\n    }\n}",
"a": "[Apple, fig, pear]"
},
{
"q": "How do you write a constructor reference for Item?",
"w": "Constructor references use ::new.",
"a": "Item::new"
},
{
"q": "What's printed?",
"w": "Static method reference.",
"p": 1,
"c": "import java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> p = Integer::parseInt;\n        System.out.println(p.apply(\"41\") + 1);\n    }\n}",
"a": "42"
}
],
"exOut": "Item[name=OATS, qty=3]\nItem[name=RICE, qty=12]\nlow: true"
},
{
"t": "Optional",
"m": 12,
"b": "<p><code>Optional&lt;T&gt;</code> is a container that either holds a value or is empty. It makes \"might be missing\" explicit in a method's return type, instead of returning <code>null</code> and hoping callers check:</p>\n<pre><code>static Optional&lt;Driver&gt; findDriver(String name) { ... return Optional.empty(); }\n\nString zone = findDriver(\"Ana\")\n        .map(Driver::zone)               // transform if present\n        .filter(z -&gt; !z.isBlank())\n        .orElse(\"unassigned\");           // fallback</code></pre>\n<ul><li>Create: <code>Optional.of(x)</code> (x must not be null), <code>Optional.ofNullable(x)</code>, <code>Optional.empty()</code>.</li><li>Use: <code>map</code>, <code>flatMap</code>, <code>filter</code>, <code>orElse</code>, <code>orElseGet(supplier)</code>, <code>orElseThrow()</code>, <code>ifPresent</code>, <code>ifPresentOrElse</code>.</li><li>Avoid <code>get()</code> without checking; <code>orElseThrow()</code> says the same thing honestly.</li><li>Intended for return values: don't use Optional for fields, parameters or collections (return an empty list instead).</li></ul>",
"ex": "import java.util.*;\n\npublic class Main {\n    record Driver(String name, String zone, Integer rating) {}\n    static final List<Driver> DRIVERS = List.of(new Driver(\"Ana\", \"north\", 5), new Driver(\"Ben\", \"\", null));\n\n    static Optional<Driver> find(String name) {\n        for (Driver d : DRIVERS) if (d.name().equalsIgnoreCase(name)) return Optional.of(d);\n        return Optional.empty();\n    }\n    public static void main(String[] args) {\n        for (String n : List.of(\"ana\", \"ben\", \"zed\")) {\n            String zone = find(n).map(Driver::zone).filter(z -> !z.isBlank()).orElse(\"unassigned\");\n            String rating = find(n).map(Driver::rating).map(r -> r + \" stars\").orElse(\"no rating\");\n            System.out.println(n + \": \" + zone + \", \" + rating);\n        }\n        find(\"zed\").ifPresentOrElse(d -> System.out.println(\"found\"), () -> System.out.println(\"zed not found\"));\n    }\n}",
"task": "<p>Write <code>static Optional&lt;Long&gt; priceOf(Map&lt;String, Long&gt; prices, String sku)</code> (use <code>Optional.ofNullable</code>) and <code>static Optional&lt;Integer&gt; parseQty(String s)</code> (empty for non-numbers or quantities below 1). For each line in the starter, print the line total like <code>PB-12 x3 = $13.47</code>, or <code>skip LINE</code> if either part is missing, using <code>flatMap</code>/<code>map</code> rather than <code>isPresent</code> checks.</p>",
"st": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Map<String, Long> prices = Map.of(\"PB-12\", 449L, \"OAT-1\", 389L);\n        String[][] lines = {{\"PB-12\", \"3\"}, {\"XYZ\", \"1\"}, {\"OAT-1\", \"zero\"}, {\"OAT-1\", \"2\"}};\n\n    }\n}",
"ck": "assert(/Optional\\s*<\\s*Long\\s*>\\s+priceOf/.test(code) && /ofNullable/.test(code), \"Write Optional<Long> priceOf using Optional.ofNullable.\");\nassert(/Optional\\s*<\\s*Integer\\s*>\\s+parseQty/.test(code), \"Write Optional<Integer> parseQty(String s).\");\nassert(/flatMap/.test(code) && !/isPresent\\s*\\(/.test(code) && !/\\.get\\s*\\(\\s*\\)/.test(code), \"Use flatMap/map, not isPresent() or get().\");\nassert(out.trim() === \"PB-12 x3 = $13.47\\nskip XYZ\\nskip OAT-1\\nOAT-1 x2 = $7.78\", \"Check the four lines.\");",
"h": "priceOf(prices, sku).flatMap(p -> parseQty(q).map(n -> p * n)).map(t -> ...).orElse(\"skip \" + sku)",
"s": "import java.util.*;\n\npublic class Main {\n    static Optional<Long> priceOf(Map<String, Long> prices, String sku) {\n        return Optional.ofNullable(prices.get(sku));\n    }\n    static Optional<Integer> parseQty(String s) {\n        try {\n            int q = Integer.parseInt(s);\n            return q >= 1 ? Optional.of(q) : Optional.empty();\n        } catch (NumberFormatException e) {\n            return Optional.empty();\n        }\n    }\n    public static void main(String[] args) {\n        Map<String, Long> prices = Map.of(\"PB-12\", 449L, \"OAT-1\", 389L);\n        String[][] lines = {{\"PB-12\", \"3\"}, {\"XYZ\", \"1\"}, {\"OAT-1\", \"zero\"}, {\"OAT-1\", \"2\"}};\n        for (String[] line : lines) {\n            String sku = line[0], q = line[1];\n            String out = priceOf(prices, sku)\n                .flatMap(p -> parseQty(q).map(n -> String.format(\"%s x%d = $%d.%02d\", sku, n, p * n / 100, p * n % 100)))\n                .orElse(\"skip \" + sku);\n            System.out.println(out);\n        }\n    }\n}",
"deeper": "<p>Tony Hoare called null references his \"billion-dollar mistake\". Optional (Java 8) is a library-level fix; Kotlin and Swift build nullability into the type system, and Java is exploring null-restricted types (<code>String!</code>) in Project Valhalla.</p>\n<p><code>orElse(x)</code> always evaluates x, even when the value is present; <code>orElseGet(() -&gt; expensive())</code> only calls the supplier when needed.</p>\n<p><code>map</code> wraps the result in a new Optional; if your function already returns an Optional, <code>map</code> would give <code>Optional&lt;Optional&lt;T&gt;&gt;</code>, so use <code>flatMap</code>. The same distinction appears in streams.</p>",
"terms": [
[
"Optional",
"A container that holds a value or is empty."
],
[
"orElse / orElseGet",
"Fallback value (eager / lazy)."
],
[
"flatMap",
"Map with a function that itself returns an Optional."
],
[
"billion-dollar mistake",
"Hoare's description of null references."
]
],
"mistakes": [
"Calling get() without checking.",
"Optional fields and parameters.",
"Returning null from a method declared to return Optional."
],
"recap": [
"Return Optional for maybe-missing results.",
"map, filter, flatMap, orElse.",
"orElseThrow() over get().",
"Empty collections, not Optional<List>."
],
"qs": [
{
"q": "What's printed?",
"w": "4 + 0.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> o = Optional.of(\"java\");\n        System.out.println(o.map(String::length).orElse(0) + Optional.<String>empty().map(String::length).orElse(0));\n    }\n}",
"a": "4"
},
{
"q": "What does Optional.of(null) do?",
"w": "Use ofNullable.",
"o": [
"Throws NullPointerException",
"Returns an empty Optional",
"Returns Optional containing null"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Filtered out.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.of(7).filter(n -> n > 10).isPresent());\n    }\n}",
"a": "false"
},
{
"q": "Which fallback is evaluated only when the Optional is empty?",
"w": "orElse evaluates its argument eagerly.",
"o": [
"orElseGet(supplier)",
"orElse(value)"
],
"a": 0
},
{
"q": "When the function passed to map returns an Optional, what should you use instead?",
"w": "Avoids Optional<Optional<T>>.",
"a": "flatMap"
},
{
"q": "Where is Optional intended to be used?",
"w": "Its designers' guidance.",
"o": [
"Method return types",
"Fields",
"Method parameters"
],
"a": 0
}
],
"exOut": "ana: north, 5 stars\nben: unassigned, no rating\nzed: unassigned, no rating\nzed not found"
},
{
"t": "Streams: filter, map and reduce",
"m": 14,
"b": "<p>A <strong>stream</strong> is a pipeline of operations over a sequence of elements:</p>\n<pre><code>long revenue = orders.stream()\n        .filter(o -&gt; o.status() == Status.DELIVERED)   // keep some\n        .mapToLong(Order::totalCents)                  // transform\n        .sum();                                        // terminal: produce a result\n\nList&lt;String&gt; names = drivers.stream()\n        .map(Driver::name)\n        .sorted()\n        .toList();</code></pre>\n<ul><li><strong>Intermediate</strong> operations return a new stream: <code>filter</code>, <code>map</code>, <code>sorted</code>, <code>distinct</code>, <code>limit</code>, <code>skip</code>, <code>peek</code>.</li><li><strong>Terminal</strong> operations produce a result and end the stream: <code>toList</code>, <code>count</code>, <code>forEach</code>, <code>reduce</code>, <code>anyMatch</code>/<code>allMatch</code>/<code>noneMatch</code>, <code>findFirst</code>, <code>min</code>/<code>max</code>.</li><li>Streams don't modify the source collection, and a stream can be consumed only once.</li><li><code>reduce(identity, accumulator)</code> folds elements into one value: <code>reduce(0, Integer::sum)</code>.</li></ul>",
"ex": "import java.util.*;\n\npublic class Main {\n    record Order(int id, String driver, long cents, boolean delivered) {}\n    public static void main(String[] args) {\n        List<Order> orders = List.of(\n            new Order(1, \"Ana\", 2450, true), new Order(2, \"Ben\", 1800, false),\n            new Order(3, \"Ana\", 3125, true), new Order(4, \"Cy\", 990, true));\n\n        long delivered = orders.stream().filter(Order::delivered).mapToLong(Order::cents).sum();\n        List<Integer> bigIds = orders.stream().filter(o -> o.cents() > 2000).map(Order::id).toList();\n        boolean anyUndelivered = orders.stream().anyMatch(o -> !o.delivered());\n        Optional<Order> biggest = orders.stream().max(Comparator.comparingLong(Order::cents));\n        int idSum = orders.stream().map(Order::id).reduce(0, Integer::sum);\n\n        System.out.println(delivered + \" \" + bigIds + \" \" + anyUndelivered);\n        System.out.println(biggest.map(Order::id).orElse(-1) + \" \" + idSum);\n    }\n}",
"task": "<p>Using streams only (no loops), compute from the list of words: the distinct words longer than 3 letters, lowercased and sorted; the count of words starting with <code>s</code> (any case); and the total letters via <code>reduce</code>. Print <code>[pantry, shelf, stock, stocked]</code>, <code>4</code>, <code>39</code>.</p>",
"st": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = List.of(\"Stock\", \"the\", \"shelf\", \"and\", \"PANTRY\", \"stock\", \"is\", \"Stocked\", \"now\");\n\n    }\n}",
"ck": "assert(!/\\bfor\\s*\\(|\\bwhile\\s*\\(/.test(code), \"Use streams, not loops.\");\nassert(/\\.distinct\\s*\\(\\s*\\)/.test(code) && /\\.sorted\\s*\\(/.test(code), \"Use distinct() and sorted().\");\nassert(/\\.reduce\\s*\\(/.test(code), \"Total the letters with reduce.\");\nassert(out.trim() === \"[pantry, shelf, stock, stocked]\\n4\\n39\", \"Print [pantry, shelf, stock, stocked], 4, 39.\");",
"h": "words.stream().map(String::length).reduce(0, Integer::sum)",
"s": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = List.of(\"Stock\", \"the\", \"shelf\", \"and\", \"PANTRY\", \"stock\", \"is\", \"Stocked\", \"now\");\n        List<String> longWords = words.stream()\n            .map(String::toLowerCase)\n            .filter(w -> w.length() > 3)\n            .distinct()\n            .sorted()\n            .toList();\n        long sCount = words.stream().filter(w -> w.toLowerCase().startsWith(\"s\")).count();\n        int letters = words.stream().map(String::length).reduce(0, Integer::sum);\n        System.out.println(longWords);\n        System.out.println(sCount);\n        System.out.println(letters);\n    }\n}",
"deeper": "<p>Always verify expected outputs by running them: this course's build runs every example and solution through a real JDK before publishing.</p><p>Streams express <em>what</em> you want rather than <em>how</em> to loop, which makes pipelines easy to read and change. Loops remain fine, and are clearer when you need early exits with complex state or to mutate several things at once.</p>\n<p><code>toList()</code> (Java 16) returns an unmodifiable list; <code>collect(Collectors.toList())</code> returns a mutable ArrayList in practice but promises nothing.</p>",
"terms": [
[
"stream",
"A pipeline of operations over a sequence of elements."
],
[
"intermediate operation",
"Returns a new stream (filter, map)."
],
[
"terminal operation",
"Produces a result and ends the stream."
],
[
"reduce",
"Combine all elements into one value."
]
],
"mistakes": [
"Reusing a consumed stream (IllegalStateException).",
"Expecting a stream to modify its source.",
"Side effects inside map/filter."
],
"recap": [
"source.stream() → intermediates → terminal.",
"filter, map, sorted, distinct, limit.",
"toList, count, reduce, anyMatch, max.",
"One use per stream."
],
"qs": [
{
"q": "What's printed?",
"w": "Odd numbers squared.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(1, 2, 3, 4, 5).stream().filter(n -> n % 2 == 1).map(n -> n * n).toList());\n    }\n}",
"a": "[1, 9, 25]"
},
{
"q": "What's printed?",
"w": "Unique then sorted.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(3, 1, 3, 2, 1).stream().distinct().sorted().toList());\n    }\n}",
"a": "[1, 2, 3]"
},
{
"q": "Which of these is a terminal operation?",
"w": "It produces a result.",
"o": [
"count()",
"filter()",
"map()"
],
"a": 0
},
{
"q": "What's printed?",
"w": "1*2*3*4.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(2, 3, 4).stream().reduce(1, (a, b) -> a * b));\n    }\n}",
"a": "24"
},
{
"q": "What happens if you call a terminal operation twice on the same stream?",
"w": "Streams are single-use.",
"o": [
"IllegalStateException",
"It works again",
"It returns empty"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The source is unchanged.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> a = new ArrayList<>(List.of(\"b\", \"a\"));\n        List<String> s = a.stream().sorted().toList();\n        System.out.println(a + \" \" + s);\n    }\n}",
"a": "[b, a] [a, b]"
}
],
"exOut": "6565 [1, 3] true\n3 10"
},
{
"t": "Collectors: grouping and summarising",
"m": 14,
"b": "<p><code>collect(...)</code> with the <code>Collectors</code> class turns a stream into maps, strings and summaries:</p>\n<pre><code>Map&lt;String, List&lt;Order&gt;&gt; byDriver = orders.stream()\n        .collect(Collectors.groupingBy(Order::driver));\n\nMap&lt;String, Long&gt; countByDriver = orders.stream()\n        .collect(Collectors.groupingBy(Order::driver, TreeMap::new, Collectors.counting()));\n\nMap&lt;String, Long&gt; revenueByDriver = orders.stream()\n        .collect(Collectors.groupingBy(Order::driver, Collectors.summingLong(Order::cents)));\n\nMap&lt;Boolean, List&lt;Order&gt;&gt; split = orders.stream()\n        .collect(Collectors.partitioningBy(o -&gt; o.cents() &gt; 2000));\n\nString csv = names.stream().collect(Collectors.joining(\", \", \"[\", \"]\"));\nMap&lt;Integer, String&gt; byId = orders.stream().collect(Collectors.toMap(Order::id, Order::driver));</code></pre>\n<p>The second argument to <code>groupingBy</code> is a <strong>downstream collector</strong> applied to each group: <code>counting()</code>, <code>summingLong</code>, <code>averagingDouble</code>, <code>mapping(f, toList())</code>, <code>maxBy(comparator)</code>. This is SQL's GROUP BY in Java.</p>",
"ex": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    record Sale(String category, String item, long cents) {}\n    public static void main(String[] args) {\n        List<Sale> sales = List.of(\n            new Sale(\"produce\", \"apples\", 399), new Sale(\"dairy\", \"milk\", 389),\n            new Sale(\"produce\", \"kale\", 249), new Sale(\"bakery\", \"bagels\", 599),\n            new Sale(\"dairy\", \"yogurt\", 129), new Sale(\"produce\", \"apples\", 399));\n\n        Map<String, Long> totals = sales.stream()\n            .collect(Collectors.groupingBy(Sale::category, TreeMap::new, Collectors.summingLong(Sale::cents)));\n        Map<String, Set<String>> items = sales.stream()\n            .collect(Collectors.groupingBy(Sale::category, TreeMap::new, Collectors.mapping(Sale::item, Collectors.toCollection(TreeSet::new))));\n        Map<Boolean, Long> bigSmall = sales.stream()\n            .collect(Collectors.partitioningBy(s -> s.cents() >= 300, Collectors.counting()));\n\n        System.out.println(totals);\n        System.out.println(items);\n        System.out.println(bigSmall);\n        System.out.println(sales.stream().map(Sale::item).distinct().collect(Collectors.joining(\" | \")));\n    }\n}",
"task": "<p>From the shift records (<code>name:hours</code>), use collectors to print: total hours per person (a TreeMap, summing), the list of people who worked more than 20 hours in total (sorted, joined with <code>, </code>), and the partition of individual shifts into long (≥ 8 hours) and short with counts. Expected: <code>{Ana=26, Ben=14, Cy=21}</code>, <code>Ana, Cy</code>, <code>{false=4, true=4}</code>.</p>",
"st": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    record Shift(String name, int hours) {}\n    public static void main(String[] args) {\n        List<Shift> shifts = Stream.of(\"Ana:8\", \"Ben:6\", \"Ana:10\", \"Cy:7\", \"Ben:8\", \"Cy:7\", \"Ana:8\", \"Cy:7\")\n            .map(s -> s.split(\":\"))\n            .map(p -> new Shift(p[0], Integer.parseInt(p[1])))\n            .toList();\n\n    }\n}",
"ck": "assert(/groupingBy/.test(code) && /summingInt|summingLong/.test(code), \"Use groupingBy with summingInt.\");\nassert(/joining/.test(code), \"Join the names with Collectors.joining.\");\nassert(/partitioningBy/.test(code) && /counting/.test(code), \"Use partitioningBy with counting().\");\nassert(out.trim() === \"{Ana=26, Ben=14, Cy=21}\\nAna, Cy\\n{false=4, true=4}\", \"Check the three lines.\");",
"h": "Map<String, Integer> totals = shifts.stream().collect(Collectors.groupingBy(Shift::name, TreeMap::new, Collectors.summingInt(Shift::hours)));",
"s": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    record Shift(String name, int hours) {}\n    public static void main(String[] args) {\n        List<Shift> shifts = Stream.of(\"Ana:8\", \"Ben:6\", \"Ana:10\", \"Cy:7\", \"Ben:8\", \"Cy:7\", \"Ana:8\", \"Cy:7\")\n            .map(s -> s.split(\":\"))\n            .map(p -> new Shift(p[0], Integer.parseInt(p[1])))\n            .toList();\n        Map<String, Integer> totals = shifts.stream()\n            .collect(Collectors.groupingBy(Shift::name, TreeMap::new, Collectors.summingInt(Shift::hours)));\n        String overtime = totals.entrySet().stream()\n            .filter(e -> e.getValue() > 20)\n            .map(Map.Entry::getKey)\n            .sorted()\n            .collect(Collectors.joining(\", \"));\n        Map<Boolean, Long> longShort = shifts.stream()\n            .collect(Collectors.partitioningBy(s -> s.hours() >= 8, Collectors.counting()));\n        System.out.println(totals);\n        System.out.println(overtime);\n        System.out.println(longShort);\n    }\n}",
"deeper": "<p><code>toMap</code> throws <code>IllegalStateException</code> on duplicate keys unless you pass a merge function: <code>toMap(Order::driver, Order::cents, Long::sum)</code>. That's a common production surprise.</p>\n<p><code>groupingBy</code> returns a HashMap by default; pass a map factory (<code>TreeMap::new</code>) for sorted output, as in the examples.</p>\n<p>You can write your own collectors with <code>Collector.of(supplier, accumulator, combiner, finisher)</code>, though the built-ins cover nearly everything. Java 22+ adds <strong>gatherers</strong> (<code>Stream.gather</code>) for custom intermediate operations like sliding windows.</p>",
"terms": [
[
"collector",
"A recipe for accumulating stream elements into a result."
],
[
"groupingBy",
"Groups elements into a map by a key function."
],
[
"downstream collector",
"A collector applied to each group."
],
[
"partitioningBy",
"Splits elements into true and false groups."
],
[
"joining",
"Concatenates strings with a separator."
]
],
"mistakes": [
"toMap with duplicate keys and no merge function.",
"Expecting groupingBy maps to be sorted.",
"Collecting to a list and then looping to group manually."
],
"recap": [
"groupingBy(key, mapFactory, downstream).",
"counting, summingX, averagingX, mapping.",
"partitioningBy for two groups.",
"joining for strings; toMap with merge."
],
"qs": [
{
"q": "What's printed?",
"w": "Grouped by length.",
"p": 1,
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<Integer, Long> m = Stream.of(\"a\", \"bb\", \"cc\", \"d\").collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));\n        System.out.println(m);\n    }\n}",
"a": "{1=2, 2=2}"
},
{
"q": "What's printed?",
"w": "Separator, prefix, suffix.",
"p": 1,
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"x\", \"y\", \"z\").collect(Collectors.joining(\"-\", \"<\", \">\")));\n    }\n}",
"a": "<x-y-z>"
},
{
"q": "What does toMap do on a duplicate key without a merge function?",
"w": "Pass a merge function.",
"o": [
"Throws IllegalStateException",
"Keeps the first value",
"Keeps the last value"
],
"a": 0
},
{
"q": "What's printed?",
"w": "false first.",
"p": 1,
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3, 4, 5).collect(Collectors.partitioningBy(n -> n > 3)));\n    }\n}",
"a": "{false=[1, 2, 3], true=[4, 5]}"
},
{
"q": "Which SQL clause does groupingBy most resemble?",
"w": "Aggregation per group.",
"o": [
"GROUP BY",
"ORDER BY",
"WHERE"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The merge function adds.",
"p": 1,
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> m = Stream.of(\"ana\", \"ben\", \"ana\").collect(Collectors.toMap(s -> s, s -> 1, Integer::sum, TreeMap::new));\n        System.out.println(m);\n    }\n}",
"a": "{ana=2, ben=1}"
}
],
"exOut": "{bakery=599, dairy=518, produce=1047}\n{bakery=[bagels], dairy=[milk, yogurt], produce=[apples, kale]}\n{false=2, true=4}\napples | milk | kale | bagels | yogurt"
},
{
"t": "Primitive streams and statistics",
"m": 12,
"b": "<p><code>IntStream</code>, <code>LongStream</code> and <code>DoubleStream</code> work on primitives without boxing and add numeric operations:</p>\n<pre><code>IntStream.range(0, 5)            // 0,1,2,3,4\nIntStream.rangeClosed(1, 5)      // 1..5\norders.stream().mapToLong(Order::cents).sum();\nprices.stream().mapToDouble(d -&gt; d).average();          // OptionalDouble\nLongSummaryStatistics st = orders.stream().mapToLong(Order::cents).summaryStatistics();\nst.getMin(); st.getMax(); st.getAverage(); st.getCount(); st.getSum();</code></pre>\n<ul><li>Convert: <code>mapToInt</code>/<code>mapToLong</code>/<code>mapToDouble</code> from objects; <code>boxed()</code> or <code>mapToObj</code> back.</li><li><code>average()</code>, <code>max()</code>, <code>min()</code> return Optional variants, since an empty stream has none.</li><li><code>range</code> replaces many counting loops: <code>IntStream.range(0, list.size()).filter(i -&gt; i % 2 == 0)</code>.</li><li><code>Arrays.stream(int[])</code> streams a primitive array.</li></ul>",
"ex": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] tips = {350, 0, 1200, 475, 800, 0, 225};\n        IntSummaryStatistics st = Arrays.stream(tips).summaryStatistics();\n        System.out.println(st);\n        System.out.printf(\"Average tip $%.2f across %d deliveries%n\", st.getAverage() / 100, st.getCount());\n        System.out.println(\"Non-zero average: \" + Arrays.stream(tips).filter(t -> t > 0).average().orElse(0));\n\n        String squares = IntStream.rangeClosed(1, 5).mapToObj(i -> i + \"²=\" + i * i).collect(Collectors.joining(\" \"));\n        System.out.println(squares);\n        System.out.println(\"Sum 1..100 = \" + IntStream.rangeClosed(1, 100).sum());\n    }\n}",
"task": "<p>Given daily delivery counts for two weeks, print with primitive streams: the summary line <code>min=3 max=19 avg=10.29 total=144</code> (use <code>summaryStatistics</code>, two decimals), the number of days at or above the average, and the best 3-day stretch total using <code>IntStream.range</code> over start indexes. Expected: the summary line, <code>7</code>, <code>48</code>.</p>",
"st": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] daily = {8, 12, 3, 15, 19, 14, 5, 9, 11, 4, 7, 13, 16, 8};\n\n    }\n}",
"ck": "assert(/summaryStatistics/.test(code), \"Use summaryStatistics().\");\nassert(/IntStream\\.range/.test(code), \"Use IntStream.range for the 3-day windows.\");\nassert(/^min=3 max=19 avg=10\\.29 total=144$/m.test(out), \"First line: min=3 max=19 avg=10.29 total=144.\");\nassert(out.trim().split(\"\\n\").length === 3, \"Print three lines.\");",
"h": "IntStream.range(0, daily.length - 2).map(i -> daily[i] + daily[i + 1] + daily[i + 2]).max().getAsInt()",
"s": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] daily = {8, 12, 3, 15, 19, 14, 5, 9, 11, 4, 7, 13, 16, 8};\n        IntSummaryStatistics st = Arrays.stream(daily).summaryStatistics();\n        System.out.printf(\"min=%d max=%d avg=%.2f total=%d%n\", st.getMin(), st.getMax(), st.getAverage(), st.getSum());\n        double avg = st.getAverage();\n        System.out.println(Arrays.stream(daily).filter(d -> d >= avg).count());\n        int best = IntStream.range(0, daily.length - 2)\n            .map(i -> daily[i] + daily[i + 1] + daily[i + 2])\n            .max()\n            .getAsInt();\n        System.out.println(best);\n    }\n}",
"deeper": "<p>Boxing every number in a <code>Stream&lt;Integer&gt;</code> allocates objects; for millions of elements, primitive streams are several times faster and use less memory.</p>\n<p>The sliding window here is O(n·k). A running-sum version (add the new day, subtract the one leaving) is O(n), the standard trick for moving averages in sales dashboards.</p>\n<p><code>getAsInt()</code> on an empty <code>OptionalInt</code> throws; prefer <code>orElse</code> when the input could be empty.</p>",
"terms": [
[
"IntStream",
"A stream of primitive ints."
],
[
"summaryStatistics",
"min, max, average, count and sum in one pass."
],
[
"boxed",
"Converts a primitive stream to a stream of wrapper objects."
],
[
"sliding window",
"A fixed-size range moved across a sequence."
]
],
"mistakes": [
"Stream<Integer> for heavy numeric work.",
"getAsInt() on possibly empty results.",
"range(0, n) vs rangeClosed(0, n) off-by-one."
],
"recap": [
"mapToInt/Long/Double for numbers.",
"range/rangeClosed replace counting loops.",
"summaryStatistics in one pass.",
"OptionalInt/Double for empty-safe results."
],
"qs": [
{
"q": "What's printed?",
"w": "range excludes the end.",
"p": 1,
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(IntStream.range(1, 4).sum() + \" \" + IntStream.rangeClosed(1, 4).sum());\n    }\n}",
"a": "6 10"
},
{
"q": "What does average() return on an IntStream?",
"w": "The stream might be empty.",
"o": [
"OptionalDouble",
"double",
"Integer"
],
"a": 0
},
{
"q": "What's printed?",
"w": "OptionalInt.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Arrays.stream(new int[]{4, 8, 6}).max().getAsInt());\n    }\n}",
"a": "8"
},
{
"q": "Which method converts an IntStream to a Stream<Integer>?",
"w": "Or mapToObj.",
"a": "boxed"
},
{
"q": "What's printed?",
"w": "A double average.",
"p": 1,
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(IntStream.of(3, 5, 7).summaryStatistics().getAverage());\n    }\n}",
"a": "5.0"
},
{
"q": "Why prefer IntStream over Stream<Integer> for big numeric work?",
"w": "No wrapper objects.",
"o": [
"It avoids boxing overhead",
"It's the only stream with sum()",
"It's sorted automatically"
],
"a": 0
}
],
"exOut": "IntSummaryStatistics{count=7, sum=3050, min=0, average=435.714286, max=1200}\nAverage tip $4.36 across 7 deliveries\nNon-zero average: 610.0\n1²=1 2²=4 3²=9 4²=16 5²=25\nSum 1..100 = 5050"
},
{
"t": "flatMap, sorting and slicing",
"m": 12,
"b": "<p><code>flatMap</code> turns each element into a stream and flattens the results into one stream: orders → their line items, sentences → words, drivers → their stops.</p>\n<pre><code>List&lt;String&gt; allItems = orders.stream()\n        .flatMap(o -&gt; o.items().stream())\n        .toList();</code></pre>\n<p>More pipeline tools:</p>\n<ul><li><code>sorted(comparator)</code>, <code>distinct()</code>.</li><li><code>limit(n)</code>, <code>skip(n)</code> for top-N and paging.</li><li><code>takeWhile(pred)</code> / <code>dropWhile(pred)</code> on ordered streams.</li><li><code>Stream.iterate(seed, hasNext, next)</code> and <code>Stream.generate(supplier)</code> create streams (use <code>limit</code> with infinite ones).</li><li><code>findFirst()</code> and <code>anyMatch</code> short-circuit: they stop as soon as the answer is known.</li></ul>",
"ex": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    record Order(int id, List<String> items) {}\n    public static void main(String[] args) {\n        List<Order> orders = List.of(\n            new Order(1, List.of(\"milk\", \"eggs\", \"bread\")),\n            new Order(2, List.of(\"eggs\", \"oats\")),\n            new Order(3, List.of(\"milk\", \"eggs\", \"coffee\", \"oats\")));\n\n        Map<String, Long> popularity = orders.stream()\n            .flatMap(o -> o.items().stream())\n            .collect(Collectors.groupingBy(i -> i, TreeMap::new, Collectors.counting()));\n        System.out.println(popularity);\n\n        List<String> top2 = popularity.entrySet().stream()\n            .sorted(Map.Entry.<String, Long>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey()))\n            .limit(2)\n            .map(Map.Entry::getKey)\n            .toList();\n        System.out.println(\"Top 2: \" + top2);\n\n        System.out.println(Stream.iterate(1, n -> n <= 100, n -> n * 3).toList());\n        System.out.println(Stream.of(2, 4, 6, 7, 8).takeWhile(n -> n % 2 == 0).toList());\n    }\n}",
"task": "<p>Given the routes (each driver's list of stops), print: every distinct stop sorted alphabetically (flatMap); page 2 of that list with a page size of 3 (skip/limit); and the first stop alphabetically that starts with <code>M</code> (findFirst, or <code>none</code>). Expected: <code>[Bakery, Elm St, Library, Maple Ave, Oak Ave, Park, School]</code>, <code>[Maple Ave, Oak Ave, Park]</code>, <code>Maple Ave</code>.</p>",
"st": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, List<String>> routes = Map.of(\n            \"Ana\", List.of(\"Elm St\", \"Bakery\", \"Park\"),\n            \"Ben\", List.of(\"Oak Ave\", \"Elm St\", \"School\"),\n            \"Cy\", List.of(\"Library\", \"Maple Ave\", \"Park\"));\n\n    }\n}",
"ck": "assert(/flatMap/.test(code), \"Use flatMap to combine the routes.\");\nassert(/\\.skip\\s*\\(\\s*3\\s*\\)/.test(code) && /\\.limit\\s*\\(\\s*3\\s*\\)/.test(code), \"Page with skip(3).limit(3).\");\nassert(/findFirst/.test(code), \"Use findFirst.\");\nassert(out.trim() === \"[Bakery, Elm St, Library, Maple Ave, Oak Ave, Park, School]\\n[Maple Ave, Oak Ave, Park]\\nMaple Ave\", \"Check the three lines.\");",
"h": "List<String> stops = routes.values().stream().flatMap(List::stream).distinct().sorted().toList();",
"s": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, List<String>> routes = Map.of(\n            \"Ana\", List.of(\"Elm St\", \"Bakery\", \"Park\"),\n            \"Ben\", List.of(\"Oak Ave\", \"Elm St\", \"School\"),\n            \"Cy\", List.of(\"Library\", \"Maple Ave\", \"Park\"));\n        List<String> stops = routes.values().stream()\n            .flatMap(List::stream)\n            .distinct()\n            .sorted()\n            .toList();\n        System.out.println(stops);\n        System.out.println(stops.stream().skip(3).limit(3).toList());\n        System.out.println(stops.stream().filter(s -> s.startsWith(\"M\")).findFirst().orElse(\"none\"));\n    }\n}",
"deeper": "<p><code>Map.Entry.comparingByValue()</code> needs explicit type arguments when chained (<code>Map.Entry.&lt;String, Long&gt;comparingByValue()</code>) because Java's type inference can't see through the chain; it's one of the clunkier corners of the API.</p>\n<p>Because <code>Map.of</code> iteration order is unspecified, sorting after flatMap is what makes the output deterministic. Always sort before printing anything derived from a HashMap or Set.of.</p>\n<p><code>flatMap</code> appears everywhere in functional programming (Optional, streams, CompletableFuture's <code>thenCompose</code>): it's the operation that \"unwraps one level\" while chaining.</p>",
"terms": [
[
"flatMap",
"Maps each element to a stream and flattens them."
],
[
"short-circuiting",
"Stopping as soon as the result is known."
],
[
"skip / limit",
"Drop the first n / keep the first n elements."
],
[
"takeWhile",
"Keep elements while a condition holds."
]
],
"mistakes": [
"map where flatMap was needed (Stream<List<T>>).",
"Infinite streams without limit.",
"Relying on Map.of or Set.of order."
],
"recap": [
"flatMap flattens nested data.",
"sorted, distinct, skip, limit for shaping.",
"findFirst/anyMatch short-circuit.",
"iterate/generate with limits."
],
"qs": [
{
"q": "What's printed?",
"w": "Flattened, then mapped.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(List.of(1, 2), List.of(3)).stream().flatMap(List::stream).map(n -> n * 10).toList());\n    }\n}",
"a": "[10, 20, 30]"
},
{
"q": "What's printed?",
"w": "1, 2, then 4, 8, 16.",
"p": 1,
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.iterate(1, n -> n * 2).skip(2).limit(3).toList());\n    }\n}",
"a": "[4, 8, 16]"
},
{
"q": "What's printed?",
"w": "Drops until the condition first fails.",
"p": 1,
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 3, 4, 5).dropWhile(n -> n % 2 == 1).toList());\n    }\n}",
"a": "[4, 5]"
},
{
"q": "What would map(o -> o.items().stream()) produce instead of flatMap?",
"w": "Nested streams.",
"o": [
"A Stream<Stream<String>>",
"A Stream<String>",
"A List<String>"
],
"a": 0
},
{
"q": "What does findFirst return?",
"w": "The stream may be empty.",
"o": [
"An Optional",
"The element or null",
"A List"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Strings to characters.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(\"ab\", \"cd\").stream().flatMap(s -> s.chars().mapToObj(c -> (char) c)).toList());\n    }\n}",
"a": "[a, b, c, d]"
}
],
"exOut": "{bread=1, coffee=1, eggs=3, milk=2, oats=2}\nTop 2: [eggs, milk]\n[1, 3, 9, 27, 81]\n[2, 4, 6]"
},
{
"t": "Laziness, side effects and parallel streams",
"m": 12,
"b": "<p>Streams are <strong>lazy</strong>: intermediate operations do nothing until a terminal operation runs, and then elements flow through the whole pipeline one at a time. That's why <code>filter(...).findFirst()</code> on a million items may examine only a few.</p>\n<p>Rules for correct pipelines:</p>\n<ul><li>Functions passed to <code>map</code>/<code>filter</code> should be <strong>pure</strong>: no modifying outside state. Use collectors to build results, not <code>forEach(list::add)</code>.</li><li><code>peek</code> exists for debugging, not for logic.</li><li><code>.parallel()</code> splits work across CPU cores. It helps only for large, CPU-heavy, side-effect-free work on splittable sources (arrays, ArrayList); for small lists or I/O it's usually slower, and with shared mutable state it's simply wrong.</li><li>Order-sensitive operations (<code>findFirst</code>, <code>limit</code>, <code>forEachOrdered</code>) cost more in parallel; <code>findAny</code> and <code>unordered()</code> relax that.</li></ul>",
"ex": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> log = new ArrayList<>();\n        Optional<Integer> first = Stream.of(5, 12, 7, 30, 18)\n            .peek(n -> log.add(\"saw \" + n))\n            .filter(n -> n > 10)\n            .map(n -> n * 2)\n            .findFirst();\n        System.out.println(first.orElse(-1) + \" after \" + log);\n\n        Stream<String> lazy = Stream.of(\"a\", \"b\").map(s -> { System.out.println(\"mapping \" + s); return s.toUpperCase(); });\n        System.out.println(\"nothing mapped yet\");\n        System.out.println(lazy.toList());\n\n        long primes = IntStream.rangeClosed(2, 50_000).parallel()\n            .filter(n -> IntStream.rangeClosed(2, (int) Math.sqrt(n)).noneMatch(d -> n % d == 0))\n            .count();\n        System.out.println(\"primes up to 50,000: \" + primes);\n    }\n}",
"task": "<p>The starter builds a total with side effects inside <code>forEach</code> on a parallel stream, which can give wrong answers. Rewrite it as a pure pipeline (no parallel, no outside mutation): the sum of the squares of numbers 1 to 1000 divisible by 3 or 5, and a list of the first five such squares. Print <code>156390386</code> and <code>[9, 25, 36, 81, 100]</code>.</p>",
"st": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        long[] total = {0};\n        List<Long> firstFive = new ArrayList<>();\n        LongStream.rangeClosed(1, 1000).parallel().forEach(n -> {\n            if (n % 3 == 0 || n % 5 == 0) {\n                total[0] += n * n;\n                if (firstFive.size() < 5) firstFive.add(n * n);\n            }\n        });\n        System.out.println(total[0]);\n        System.out.println(firstFive);\n    }\n}",
"ck": "assert(!/parallel/.test(code), \"Remove parallel().\");\nassert(!/total\\s*\\[\\s*0\\s*\\]\\s*\\+=/.test(code) && !/firstFive\\.add/.test(code), \"No mutation of outside variables inside the stream.\");\nassert(/\\.limit\\s*\\(\\s*5\\s*\\)/.test(code), \"Use limit(5) for the first five squares.\");\nassert(out.trim() === \"156390386\\n[9, 25, 36, 81, 100]\", \"Print 156390386 then [9, 25, 36, 81, 100].\");",
"h": "long total = LongStream.rangeClosed(1, 1000).filter(n -> n % 3 == 0 || n % 5 == 0).map(n -> n * n).sum();",
"s": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        long total = LongStream.rangeClosed(1, 1000)\n            .filter(n -> n % 3 == 0 || n % 5 == 0)\n            .map(n -> n * n)\n            .sum();\n        List<Long> firstFive = LongStream.rangeClosed(1, 1000)\n            .filter(n -> n % 3 == 0 || n % 5 == 0)\n            .map(n -> n * n)\n            .limit(5)\n            .boxed()\n            .toList();\n        System.out.println(total);\n        System.out.println(firstFive);\n    }\n}",
"deeper": "<p>The starter has two concurrency bugs: <code>total[0] += ...</code> is a read-modify-write race (updates get lost), and <code>ArrayList.add</code> from several threads can corrupt the list or throw. Worse, \"first five\" has no meaning when elements are processed in arbitrary order. It might print the right answer on your machine today and the wrong one tomorrow; that's what makes race conditions dangerous.</p>\n<p>Parallel streams use the common ForkJoinPool, shared by the whole JVM: one slow parallel stream can starve others. Measure with a benchmark harness (JMH) before parallelising.</p>\n<p>The prime counter in the example is a good fit for parallel: independent, CPU-bound work over a range that splits evenly.</p>",
"terms": [
[
"lazy evaluation",
"Work deferred until a result is needed."
],
[
"pure function",
"No side effects; same input, same output."
],
[
"side effect",
"Changing state outside the function."
],
[
"parallel stream",
"A stream processed on multiple threads."
],
[
"race condition",
"A bug where the result depends on thread timing."
]
],
"mistakes": [
"Mutating shared state from stream lambdas.",
"Adding parallel() hoping for speed without measuring.",
"Using peek for real logic."
],
"recap": [
"Intermediate ops are lazy; terminal ops pull.",
"Keep lambdas pure; collect results.",
"parallel() only for big, CPU-bound, pure work.",
"Measure before optimising."
],
"qs": [
{
"q": "What's printed?",
"w": "No terminal operation, so nothing ran.",
"p": 1,
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        int[] count = {0};\n        Stream<Integer> s = Stream.of(1, 2, 3).peek(n -> count[0]++);\n        System.out.println(count[0]);\n    }\n}",
"a": "0"
},
{
"q": "What's printed?",
"w": "anyMatch short-circuits.",
"p": 1,
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> seen = new ArrayList<>();\n        Stream.of(1, 2, 3, 4).peek(seen::add).anyMatch(n -> n == 2);\n        System.out.println(seen);\n    }\n}",
"a": "[1, 2]"
},
{
"q": "When is parallel() most likely to help?",
"w": "Splitting must pay for itself.",
"o": [
"Large, CPU-heavy, side-effect-free work on an array or ArrayList",
"Small lists",
"Reading files one line at a time"
],
"a": 0
},
{
"q": "What is a pure function?",
"w": "Predictable and safe to parallelise.",
"o": [
"One with no side effects whose output depends only on its input",
"One with no parameters",
"A static method"
],
"a": 0
},
{
"q": "What's the bug in total[0] += x inside a parallel forEach?",
"w": "Read-modify-write isn't atomic.",
"o": [
"A race condition loses updates",
"It doesn't compile",
"Integer overflow"
],
"a": 0
},
{
"q": "What's printed?",
"w": "sum is a safe parallel reduction.",
"p": 1,
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(IntStream.rangeClosed(1, 5).parallel().sum());\n    }\n}",
"a": "15"
}
],
"exOut": "24 after [saw 5, saw 12]\nnothing mapped yet\nmapping a\nmapping b\n[A, B]\nprimes up to 50,000: 5133"
},
{
"t": "Level project: a sales-analytics report",
"m": 40,
"project": true,
"b": "<p>Turn a day's raw point-of-sale export into the summary a store manager reads, using streams, collectors and Optional instead of loops. Requirements:</p>\n<ul><li><code>record Sale(int receipt, String day, String category, String item, int qty, long unitCents, String cashier)</code> with a <code>totalCents()</code> method.</li><li><code>static Optional&lt;Sale&gt; parse(String line)</code>: empty for lines without 7 fields or with bad numbers. Parse all lines with <code>map(Main::parse).flatMap(Optional::stream)</code>.</li><li>Report lines, built with collectors: revenue per category (sorted); the best day by revenue (keep day order with <code>LinkedHashMap::new</code>); receipt statistics (group line totals by receipt, then <code>summaryStatistics</code>; round the average to the nearest cent); the top 3 items by units (ties alphabetical); and the count of line items worth $5.00 or more per cashier, using a named <code>Predicate&lt;Sale&gt;</code>.</li><li>A <code>money(long)</code> helper.</li></ul>\n<p>The demo must print:</p>\n<pre><code>Parsed 8 of 10 lines\n  bakery $16.47\n  dairy $19.41\n  produce $15.30\nBest day: Mon $19.74\nReceipts: 6, average $8.53, largest $11.98\nTop items: apples x8, yogurt x6, milk x3\nLines of $5+ by cashier: {Ana=1, Ben=2, Cy=1}</code></pre>",
"ex": "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    static Optional<Integer> num(String s) {\n        try { return Optional.of(Integer.parseInt(s)); } catch (NumberFormatException e) { return Optional.empty(); }\n    }\n    public static void main(String[] args) {\n        List<Integer> ok = Stream.of(\"4\", \"x\", \"10\", \"\").map(Main::num).flatMap(Optional::stream).toList();\n        System.out.println(ok + \" sum \" + ok.stream().mapToInt(Integer::intValue).sum());\n    }\n}",
"task": "<p>Build the report below the data in the starter.</p>",
"st": "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    // record Sale (with totalCents()), parse, money\n\n    public static void main(String[] args) {\n        List<String> raw = List.of(\n            \"1,Mon,produce,apples,3,129,Ana\",\n            \"1,Mon,dairy,milk,1,389,Ana\",\n            \"2,Mon,bakery,bagels,2,599,Ben\",\n            \"3,Tue,produce,kale,2,249,Ana\",\n            \"bad line\",\n            \"4,Tue,dairy,yogurt,six,129,Ben\",\n            \"5,Tue,dairy,yogurt,6,129,Ben\",\n            \"6,Wed,bakery,bread,1,449,Cy\",\n            \"6,Wed,produce,apples,5,129,Cy\",\n            \"7,Wed,dairy,milk,2,389,Ana\");\n\n        // build the report\n    }\n}",
"ck": "assert(/record\\s+Sale\\s*\\(/.test(code) && /long\\s+totalCents\\s*\\(\\s*\\)/.test(code), \"Declare record Sale with a totalCents() method.\");\nassert(/Optional\\s*<\\s*Sale\\s*>\\s+parse/.test(code) && /flatMap\\s*\\(\\s*Optional::stream\\s*\\)/.test(code), \"Parse with Optional<Sale> parse and flatMap(Optional::stream).\");\nassert(/groupingBy/.test(code) && /summaryStatistics/.test(code) && /joining/.test(code), \"Use groupingBy, summaryStatistics and joining.\");\nassert(/Predicate\\s*<\\s*Sale\\s*>/.test(code), \"Name the $5+ rule as a Predicate<Sale>.\");\nassert(!/\\bfor\\s*\\(|\\bwhile\\s*\\(/.test(code), \"Build the report with streams, not loops.\");\nassert(out.trim() === \"Parsed 8 of 10 lines\\n  bakery $16.47\\n  dairy $19.41\\n  produce $15.30\\nBest day: Mon $19.74\\nReceipts: 6, average $8.53, largest $11.98\\nTop items: apples x8, yogurt x6, milk x3\\nLines of $5+ by cashier: {Ana=1, Ben=2, Cy=1}\", \"Check the report line by line.\");",
"h": "Receipt totals: sales.stream().collect(Collectors.groupingBy(Sale::receipt, Collectors.summingLong(Sale::totalCents))), then values().stream().mapToLong(Long::longValue).summaryStatistics().",
"s": "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    record Sale(int receipt, String day, String category, String item, int qty, long unitCents, String cashier) {\n        long totalCents() { return qty * unitCents; }\n    }\n\n    static Optional<Sale> parse(String line) {\n        String[] p = line.split(\",\");\n        if (p.length != 7) return Optional.empty();\n        try {\n            return Optional.of(new Sale(Integer.parseInt(p[0]), p[1], p[2], p[3], Integer.parseInt(p[4]), Long.parseLong(p[5]), p[6]));\n        } catch (NumberFormatException e) {\n            return Optional.empty();\n        }\n    }\n\n    static String money(long cents) {\n        return String.format(\"$%d.%02d\", cents / 100, cents % 100);\n    }\n\n    public static void main(String[] args) {\n        List<String> raw = List.of(\n            \"1,Mon,produce,apples,3,129,Ana\",\n            \"1,Mon,dairy,milk,1,389,Ana\",\n            \"2,Mon,bakery,bagels,2,599,Ben\",\n            \"3,Tue,produce,kale,2,249,Ana\",\n            \"bad line\",\n            \"4,Tue,dairy,yogurt,six,129,Ben\",\n            \"5,Tue,dairy,yogurt,6,129,Ben\",\n            \"6,Wed,bakery,bread,1,449,Cy\",\n            \"6,Wed,produce,apples,5,129,Cy\",\n            \"7,Wed,dairy,milk,2,389,Ana\");\n\n        List<Sale> sales = raw.stream().map(Main::parse).flatMap(Optional::stream).toList();\n        System.out.println(\"Parsed \" + sales.size() + \" of \" + raw.size() + \" lines\");\n\n        Map<String, Long> byCategory = sales.stream()\n            .collect(Collectors.groupingBy(Sale::category, TreeMap::new, Collectors.summingLong(Sale::totalCents)));\n        byCategory.forEach((c, t) -> System.out.println(\"  \" + c + \" \" + money(t)));\n\n        Map<String, Long> byDay = sales.stream()\n            .collect(Collectors.groupingBy(Sale::day, LinkedHashMap::new, Collectors.summingLong(Sale::totalCents)));\n        String bestDay = byDay.entrySet().stream().max(Map.Entry.comparingByValue()).map(Map.Entry::getKey).orElse(\"none\");\n        System.out.println(\"Best day: \" + bestDay + \" \" + money(byDay.get(bestDay)));\n\n        Map<Integer, Long> receipts = sales.stream()\n            .collect(Collectors.groupingBy(Sale::receipt, Collectors.summingLong(Sale::totalCents)));\n        LongSummaryStatistics st = receipts.values().stream().mapToLong(Long::longValue).summaryStatistics();\n        System.out.println(\"Receipts: \" + st.getCount() + \", average \" + money(Math.round(st.getAverage())) + \", largest \" + money(st.getMax()));\n\n        Map<String, Integer> units = sales.stream()\n            .collect(Collectors.groupingBy(Sale::item, Collectors.summingInt(Sale::qty)));\n        String top3 = units.entrySet().stream()\n            .sorted(Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey()))\n            .limit(3)\n            .map(e -> e.getKey() + \" x\" + e.getValue())\n            .collect(Collectors.joining(\", \"));\n        System.out.println(\"Top items: \" + top3);\n\n        Predicate<Sale> bigLine = s -> s.totalCents() >= 500;\n        Map<String, Long> bigLinesByCashier = sales.stream().filter(bigLine)\n            .collect(Collectors.groupingBy(Sale::cashier, TreeMap::new, Collectors.counting()));\n        System.out.println(\"Lines of $5+ by cashier: \" + bigLinesByCashier);\n    }\n}",
"deeper": "<p><code>flatMap(Optional::stream)</code> (Java 9) is the idiomatic \"keep the successes\" step: each Optional becomes a stream of zero or one elements. A production importer would also report <em>which</em> lines failed and why, perhaps with a result type holding either a Sale or an error.</p>\n<p>Notice how each report line is one pipeline answering one question. That mirrors SQL: the category totals are <code>SELECT category, SUM(qty*unit) ... GROUP BY category</code>. Many teams prototype analytics in streams and move them to SQL as data grows.</p>\n<p><code>LinkedHashMap::new</code> preserves the first-seen order of days, which matters when \"first\" breaks ties or when the report should list days chronologically.</p>",
"terms": [
[
"ETL",
"Extract, transform, load: moving raw data into a useful shape."
],
[
"aggregation",
"Combining many records into summary values."
],
[
"average order value",
"Revenue divided by number of receipts, a key retail metric."
]
],
"mistakes": [
"Silently dropping bad input without counting it.",
"Grouping into HashMap and printing in random order.",
"Averaging line items instead of receipts for order value."
],
"recap": [
"Optional + flatMap to parse safely.",
"groupingBy with downstream collectors for each question.",
"summaryStatistics for receipt metrics.",
"Sort entries with comparingByValue for top-N."
],
"mac": "<p>On your Mac, put the raw lines in <code>sales.csv</code> and read them with <code>Files.readAllLines(Path.of(\"sales.csv\"))</code> (you'll need <code>import java.nio.file.*;</code> and to handle <code>IOException</code>). Level 7 covers files properly.</p>",
"qs": [
{
"q": "What's printed?",
"w": "Empties disappear.",
"p": 1,
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Optional<String>> xs = List.of(Optional.of(\"a\"), Optional.empty(), Optional.of(\"b\"));\n        System.out.println(xs.stream().flatMap(Optional::stream).toList());\n    }\n}",
"a": "[a, b]"
},
{
"q": "Why group by receipt before computing the average order value?",
"w": "Average per order, not per line.",
"o": [
"A receipt can have several line items",
"Receipts are unsorted",
"summaryStatistics needs a map"
],
"a": 0
},
{
"q": "Which map factory keeps the order keys were first seen?",
"w": "Insertion order.",
"a": [
"LinkedHashMap::new",
"LinkedHashMap"
]
},
{
"q": "What's printed?",
"w": "The largest value's key.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> m = Map.of(\"a\", 3, \"b\", 7);\n        System.out.println(m.entrySet().stream().max(Map.Entry.comparingByValue()).get().getKey());\n    }\n}",
"a": "b"
},
{
"q": "What's 5118 / 6.0 rounded to the nearest whole number?",
"w": "853.0.",
"a": "853"
},
{
"q": "Which SQL query matches revenue per category?",
"w": "GROUP BY with SUM.",
"o": [
"SELECT category, SUM(total) FROM sales GROUP BY category",
"SELECT * FROM sales ORDER BY category",
"SELECT DISTINCT category FROM sales"
],
"a": 0
}
],
"exOut": "[4, 10] sum 14"
}
],
"predict": [
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(1, 2, 3, 4).stream().map(n -> n * n).filter(n -> n > 4).findFirst().orElse(0));\n    }\n}",
"o": [
"9",
"16",
"4"
],
"a": "9",
"why": "1, 4 fail; 9 is first."
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"b\", \"a\", \"c\").sorted(Comparator.reverseOrder()).collect(Collectors.joining()));\n    }\n}",
"o": [
"cba",
"abc"
],
"a": "cba",
"why": "Reverse order, joined."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> o = Optional.empty();\n        System.out.println(o.map(String::toUpperCase).orElse(\"none\"));\n    }\n}",
"o": [
"none",
"NONE",
"null"
],
"a": "none",
"why": "Mapping an empty Optional stays empty."
},
{
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(IntStream.range(0, 5).filter(i -> i % 2 == 0).count());\n    }\n}",
"o": [
"3",
"2",
"5"
],
"a": "3",
"why": "0, 2, 4."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(5, 3, 8).stream().reduce(Integer::max).get());\n    }\n}",
"o": [
"8",
"5"
],
"a": "8",
"why": "reduce without identity returns Optional."
},
{
"c": "import java.util.function.*;\npublic class Main {\n    public static void main(String[] args) {\n        Supplier<Integer> s = () -> 6 * 7;\n        Function<Integer, String> f = n -> \"#\" + n;\n        System.out.println(f.apply(s.get()));\n    }\n}",
"o": [
"#42",
"42"
],
"a": "#42",
"why": "Supplier, then function."
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        Map<Boolean, Long> m = Stream.of(1, 2, 3, 4, 5, 6).collect(Collectors.partitioningBy(n -> n > 4, Collectors.counting()));\n        System.out.println(m.get(true) + \" \" + m.get(false));\n    }\n}",
"o": [
"2 4",
"4 2"
],
"a": "2 4",
"why": "5 and 6 are greater than 4."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> a = List.of(\"apple\", \"fig\", \"kiwi\");\n        System.out.println(a.stream().allMatch(s -> s.length() > 2) + \" \" + a.stream().noneMatch(s -> s.startsWith(\"k\")));\n    }\n}",
"o": [
"true false",
"true true",
"false false"
],
"a": "true false",
"why": "kiwi starts with k."
},
{
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"a\", \"b\", \"c\").skip(1).map(String::toUpperCase).toList());\n    }\n}",
"o": [
"[B, C]",
"[A, B]"
],
"a": "[B, C]",
"why": "Skip the first."
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(IntStream.of().average().isPresent() + \" \" + IntStream.of().sum());\n    }\n}",
"o": [
"false 0",
"true 0",
"An exception"
],
"a": "false 0",
"why": "Empty average is absent; empty sum is 0."
}
],
"bugs": [
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        int total = 0;\n        List.of(3, 4, 5).forEach(n -> total += n);\n        System.out.println(total);\n    }\n}",
"o": "12",
"tip": "Lambdas can't modify captured locals (compile error). Use a stream sum.",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        int total = List.of(3, 4, 5).stream().mapToInt(Integer::intValue).sum();\n        System.out.println(total);\n    }\n}"
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        Stream<String> s = Stream.of(\"a\", \"b\", \"c\");\n        long n = s.count();\n        List<String> up = s.map(String::toUpperCase).toList();\n        System.out.println(n + \" \" + up);\n    }\n}",
"o": "3 [A, B, C]",
"tip": "A stream can be used once (IllegalStateException). Create a new stream from the source each time.",
"fix": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> src = List.of(\"a\", \"b\", \"c\");\n        long n = src.stream().count();\n        List<String> up = src.stream().map(String::toUpperCase).toList();\n        System.out.println(n + \" \" + up);\n    }\n}"
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    record Sale(String driver, long cents) {}\n    public static void main(String[] args) {\n        List<Sale> sales = List.of(new Sale(\"Ana\", 500), new Sale(\"Ben\", 300), new Sale(\"Ana\", 200));\n        Map<String, Long> m = sales.stream().collect(Collectors.toMap(Sale::driver, Sale::cents));\n        System.out.println(new TreeMap<>(m));\n    }\n}",
"o": "{Ana=700, Ben=300}",
"tip": "Duplicate key Ana throws IllegalStateException. Pass a merge function.",
"fix": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    record Sale(String driver, long cents) {}\n    public static void main(String[] args) {\n        List<Sale> sales = List.of(new Sale(\"Ana\", 500), new Sale(\"Ben\", 300), new Sale(\"Ana\", 200));\n        Map<String, Long> m = sales.stream().collect(Collectors.toMap(Sale::driver, Sale::cents, Long::sum));\n        System.out.println(new TreeMap<>(m));\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> nick = Optional.empty();\n        System.out.println(\"Hi \" + nick.get());\n    }\n}",
"o": "Hi friend",
"tip": "get() on an empty Optional throws NoSuchElementException. Provide a fallback.",
"fix": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> nick = Optional.empty();\n        System.out.println(\"Hi \" + nick.orElse(\"friend\"));\n    }\n}"
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<List<String>> routes = List.of(List.of(\"Elm\", \"Oak\"), List.of(\"Pine\"));\n        List<String> stops = routes.stream().map(List::stream).map(Object::toString).toList();\n        System.out.println(stops);\n    }\n}",
"o": "[Elm, Oak, Pine]",
"tip": "map(List::stream) gives a stream of streams. Use flatMap.",
"fix": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<List<String>> routes = List.of(List.of(\"Elm\", \"Oak\"), List.of(\"Pine\"));\n        List<String> stops = routes.stream().flatMap(List::stream).toList();\n        System.out.println(stops);\n    }\n}"
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> nums = List.of(4, 1, 3);\n        List<Integer> sorted = nums.stream().sorted().toList();\n        sorted.add(0);\n        System.out.println(sorted);\n    }\n}",
"o": "[1, 3, 4, 0]",
"tip": "toList() returns an unmodifiable list. Copy into an ArrayList to change it.",
"fix": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> nums = List.of(4, 1, 3);\n        List<Integer> sorted = new ArrayList<>(nums.stream().sorted().toList());\n        sorted.add(0);\n        System.out.println(sorted);\n    }\n}"
},
{
"c": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.iterate(1, n -> n * 2).filter(n -> n < 100).toList());\n    }\n}",
"o": "[1, 2, 4, 8, 16, 32, 64]",
"tip": "filter never ends an infinite stream (it runs forever). Use takeWhile or the three-argument iterate.",
"fix": "import java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.iterate(1, n -> n < 100, n -> n * 2).toList());\n    }\n}"
},
{
"c": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = List.of(\"Oats\", \"rice\", \"Tea\");\n        System.out.println(words.stream().sorted().toList());\n    }\n}",
"o": "[Oats, rice, Tea]",
"tip": "Natural String order puts all capitals before lowercase. Sort case-insensitively.",
"fix": "import java.util.*;\nimport java.util.stream.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<String> words = List.of(\"Oats\", \"rice\", \"Tea\");\n        System.out.println(words.stream().sorted(String.CASE_INSENSITIVE_ORDER).toList());\n    }\n}"
}
]
});
