/* generated from course-src/java/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional Java",
"blurb": "The tools and libraries of working Java developers: packages, modules and build tools, unit testing with JUnit-style tests, dates and times with java.time, files and I/O, concurrency with executors and futures, virtual threads, and algorithmic complexity, ending with a capstone store-operations system.",
"lessons": [
{
"t": "Packages, modules and build tools",
"m": 12,
"b": "<p>Real Java projects are many files organised into <strong>packages</strong>, built by a <strong>build tool</strong>.</p>\n<ul><li>A package is a namespace matching a folder: <code>package com.codepath.store;</code> at the top of <code>src/main/java/com/codepath/store/Order.java</code>. Reverse domain names keep packages globally unique.</li><li><code>import com.codepath.store.Order;</code> (or <code>.*</code>) lets you use a class by its short name; without it you write the <strong>fully qualified name</strong>.</li><li>Access levels: <code>public</code> (everywhere), <code>protected</code> (package + subclasses), no modifier (package-private: same package only), <code>private</code> (same class).</li><li><strong>Maven</strong> (<code>pom.xml</code>) and <strong>Gradle</strong> (<code>build.gradle.kts</code>) compile code, download dependencies from Maven Central, run tests and package JARs. Their standard layout: <code>src/main/java</code>, <code>src/test/java</code>.</li><li>The <strong>module system</strong> (Java 9, <code>module-info.java</code>) declares which packages a JAR exports and which modules it requires, enforcing encapsulation between libraries.</li></ul>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        java.util.List<String> items = java.util.List.of(\"oats\", \"rice\");\n        java.time.LocalDate today = java.time.LocalDate.of(2026, 11, 29);\n        System.out.println(items + \" on \" + today);\n        System.out.println(\"String lives in \" + String.class.getPackageName());\n        System.out.println(\"List lives in \" + java.util.List.class.getPackageName());\n        System.out.println(\"Module of String: \" + String.class.getModule().getName());\n    }\n}",
"task": "<p>Without any <code>import</code> statements, use fully qualified names to: build a <code>java.util.TreeMap&lt;String, Integer&gt;</code> with oats=3 and rice=12, print it, and print the package name of <code>java.util.TreeMap</code> and the module name of <code>java.time.LocalDate</code>. Expected: <code>{oats=3, rice=12}</code>, <code>java.util</code>, <code>java.base</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(!/^\\s*import\\s/m.test(code), \"Don't use import statements: write fully qualified names.\");\nassert(/java\\.util\\.TreeMap/.test(code), \"Use java.util.TreeMap by its full name.\");\nassert(out.trim() === \"{oats=3, rice=12}\\njava.util\\njava.base\", \"Print {oats=3, rice=12}, java.util, java.base.\");",
"h": "java.time.LocalDate.class.getModule().getName()",
"s": "public class Main {\n    public static void main(String[] args) {\n        java.util.Map<String, Integer> stock = new java.util.TreeMap<>();\n        stock.put(\"rice\", 12);\n        stock.put(\"oats\", 3);\n        System.out.println(stock);\n        System.out.println(java.util.TreeMap.class.getPackageName());\n        System.out.println(java.time.LocalDate.class.getModule().getName());\n    }\n}",
"deeper": "<p>A minimal Maven project is just a <code>pom.xml</code> naming the group, artifact, version and Java release, plus dependencies such as JUnit. <code>mvn test</code> compiles and runs tests; <code>mvn package</code> builds a JAR. Gradle does the same with a Kotlin or Groovy build script and is the default for Android.</p>\n<p>Dependencies are identified by coordinates <code>groupId:artifactId:version</code> (for example <code>org.junit.jupiter:junit-jupiter:5.11.0</code>) and downloaded from Maven Central, Java's package registry (like npm or PyPI).</p>\n<p><code>java.base</code> is the one module every program gets automatically: it contains java.lang, java.util, java.time, java.io and java.nio.</p>",
"terms": [
[
"package",
"A namespace grouping related classes, mirroring folders."
],
[
"fully qualified name",
"A class name including its package."
],
[
"package-private",
"Default access: visible only within the package."
],
[
"Maven / Gradle",
"Build tools that compile, test, package and manage dependencies."
],
[
"module",
"A named set of packages with declared exports and requirements."
]
],
"mistakes": [
"Package declaration not matching the folder.",
"Making everything public.",
"Committing compiled classes or downloaded JARs to git."
],
"recap": [
"package com.example.app; import others.",
"Four access levels.",
"Maven/Gradle: src/main/java, src/test/java.",
"Dependencies come from Maven Central."
],
"qs": [
{
"q": "What does a class with no access modifier mean?",
"w": "The default level.",
"o": [
"Package-private: visible only in its package",
"Public",
"Private"
],
"a": 0
},
{
"q": "Which file configures a Maven project?",
"w": "Project Object Model.",
"a": "pom.xml"
},
{
"q": "What's printed?",
"w": "Simple vs package name.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.util.ArrayList.class.getSimpleName() + \" \" + java.util.ArrayList.class.getPackageName());\n    }\n}",
"a": "ArrayList java.util"
},
{
"q": "Why do packages use reverse domain names like com.codepath?",
"w": "You own your domain.",
"o": [
"To keep names globally unique",
"The JVM requires it",
"For speed"
],
"a": 0
},
{
"q": "Where do tests go in the standard Maven/Gradle layout?",
"w": "Separate from main code.",
"o": [
"src/test/java",
"src/main/test",
"tests/"
],
"a": 0
},
{
"q": "Which module is available to every Java program automatically?",
"w": "java.lang, java.util and friends.",
"a": "java.base"
}
],
"exOut": "[oats, rice] on 2026-11-29\nString lives in java.lang\nList lives in java.util\nModule of String: java.base"
},
{
"t": "Unit testing",
"m": 14,
"b": "<p>A <strong>unit test</strong> is code that checks a small piece of your code automatically. Java's standard is <strong>JUnit 5</strong>:</p>\n<pre><code>class PriceCalculatorTest {\n    @Test\n    void appliesTenPercentDiscount() {\n        assertEquals(900, PriceCalculator.discounted(1000, 10));\n    }\n    @Test\n    void rejectsNegativePercent() {\n        assertThrows(IllegalArgumentException.class, () -&gt; PriceCalculator.discounted(1000, -5));\n    }\n    @ParameterizedTest\n    @CsvSource({\"1000,0,1000\", \"999,50,500\"})\n    void roundsHalfUp(long in, int pct, long expected) { assertEquals(expected, PriceCalculator.discounted(in, pct)); }\n}</code></pre>\n<ul><li>Arrange, act, assert: set up inputs, call the code, check the result.</li><li>Test behaviour at the edges: zero, negatives, empty collections, rounding, the biggest values.</li><li>Good tests are fast, independent and deterministic. Name them for the behaviour they protect.</li><li><strong>Test-driven development</strong> (TDD): write a failing test, make it pass, refactor.</li></ul>\n<p>JUnit needs a build tool, so here we write a tiny harness with the same idea.</p>",
"ex": "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static int passed = 0, failed = 0;\n    static void check(String name, boolean ok) {\n        if (ok) passed++; else failed++;\n        System.out.println((ok ? \"PASS \" : \"FAIL \") + name);\n    }\n    static void checkThrows(String name, Class<? extends Throwable> type, Runnable r) {\n        try { r.run(); check(name, false); }\n        catch (Throwable t) { check(name, type.isInstance(t)); }\n    }\n    static long discounted(long cents, int pct) {\n        if (pct < 0 || pct > 100) throw new IllegalArgumentException(\"pct \" + pct);\n        return Math.round(cents * (100 - pct) / 100.0);\n    }\n    public static void main(String[] args) {\n        check(\"ten percent\", discounted(1000, 10) == 900);\n        check(\"zero percent\", discounted(1000, 0) == 1000);\n        check(\"rounds half up\", discounted(999, 50) == 500);\n        checkThrows(\"negative rejected\", IllegalArgumentException.class, () -> discounted(1000, -5));\n        System.out.println(passed + \" passed, \" + failed + \" failed\");\n    }\n}",
"task": "<p><code>isValidSku</code> in the starter has bugs. Write at least six checks with the provided <code>check</code> helper covering: <code>\"PB-12\"</code> valid, <code>\"WTR-024\"</code> valid, lowercase <code>\"pb-12\"</code> invalid, <code>\"P-12\"</code> invalid (prefix too short), <code>\"PB-\"</code> invalid, and <code>null</code> invalid (no exception). Run them, see the failures, then fix <code>isValidSku</code> (2–4 capital letters, a dash, 2–5 digits) so the final line is <code>6 passed, 0 failed</code> (or more passed if you add extra tests).</p>",
"st": "public class Main {\n    static int passed = 0, failed = 0;\n    static void check(String name, boolean ok) {\n        if (ok) passed++; else failed++;\n        System.out.println((ok ? \"PASS \" : \"FAIL \") + name);\n    }\n    static boolean isValidSku(String s) {\n        return s.contains(\"-\") && s.length() >= 4;\n    }\n    public static void main(String[] args) {\n        // your checks here\n\n        System.out.println(passed + \" passed, \" + failed + \" failed\");\n    }\n}",
"ck": "const n = (code.match(/check\\s*\\(\\s*\"/g) || []).length;\nassert(n >= 6, \"Write at least six check(...) calls.\");\nassert(/isValidSku\\s*\\(\\s*null\\s*\\)/.test(code), \"Test the null case.\");\nassert(/isValidSku\\s*\\(\\s*\"pb-12\"\\s*\\)/.test(code) && /isValidSku\\s*\\(\\s*\"P-12\"\\s*\\)/.test(code), \"Test \\\"pb-12\\\" and \\\"P-12\\\".\");\nassert(/(\\d+) passed, 0 failed\\s*$/.test(out.trim()) && Number(out.trim().match(/(\\d+) passed, 0 failed\\s*$/)[1]) >= 6, \"All tests should pass after your fix: N passed, 0 failed.\");\nassert(!/FAIL /.test(out), \"No FAIL lines once fixed.\");",
"h": "return s != null && s.matches(\"[A-Z]{2,4}-\\\\d{2,5}\");",
"s": "public class Main {\n    static int passed = 0, failed = 0;\n    static void check(String name, boolean ok) {\n        if (ok) passed++; else failed++;\n        System.out.println((ok ? \"PASS \" : \"FAIL \") + name);\n    }\n    static boolean isValidSku(String s) {\n        return s != null && s.matches(\"[A-Z]{2,4}-\\\\d{2,5}\");\n    }\n    public static void main(String[] args) {\n        check(\"simple sku is valid\", isValidSku(\"PB-12\"));\n        check(\"three letters, leading zero\", isValidSku(\"WTR-024\"));\n        check(\"lowercase rejected\", !isValidSku(\"pb-12\"));\n        check(\"one-letter prefix rejected\", !isValidSku(\"P-12\"));\n        check(\"missing digits rejected\", !isValidSku(\"PB-\"));\n        check(\"null rejected without exception\", !isValidSku(null));\n        check(\"too many digits rejected\", !isValidSku(\"PB-123456\"));\n        System.out.println(passed + \" passed, \" + failed + \" failed\");\n    }\n}",
"deeper": "<p>The buggy version throws on <code>null</code> (NullPointerException from <code>s.contains</code>), accepts lowercase and accepts \"P-12\". Each test names one rule; when a future change breaks a rule, the failing test's name says which.</p>\n<p>Beyond JUnit: <strong>AssertJ</strong> for fluent assertions (<code>assertThat(list).containsExactly(...)</code>), <strong>Mockito</strong> for replacing collaborators (a payment gateway) with fakes, <strong>Testcontainers</strong> for real databases in tests, and code-coverage tools like JaCoCo.</p>\n<p>Coverage measures which lines ran, not whether behaviour is right: 100% coverage with weak assertions proves little. Aim for meaningful edge cases.</p>",
"terms": [
[
"unit test",
"An automated check of a small piece of code."
],
[
"assertion",
"A statement that must hold, or the test fails."
],
[
"edge case",
"An input at the boundary of valid behaviour."
],
[
"TDD",
"Test-driven development: test first, then code."
],
[
"mock",
"A fake object standing in for a real dependency."
]
],
"mistakes": [
"Testing only the happy path.",
"Tests depending on each other or on the current time.",
"Asserting nothing (\"it didn't crash\")."
],
"recap": [
"Arrange, act, assert.",
"Edges: null, empty, zero, boundaries.",
"@Test, assertEquals, assertThrows in JUnit 5.",
"Name tests for behaviour."
],
"qs": [
{
"q": "Which JUnit 5 assertion checks that code throws?",
"w": "Takes the exception type and a lambda.",
"a": "assertThrows"
},
{
"q": "What's printed?",
"w": "All three checks pass.",
"p": 1,
"c": "public class Main {\n    static boolean even(int n) { return n % 2 == 0; }\n    public static void main(String[] args) {\n        int fails = 0;\n        if (!even(4)) fails++;\n        if (even(7)) fails++;\n        if (!even(-2)) fails++;\n        System.out.println(fails + \" failures\");\n    }\n}",
"a": "0 failures"
},
{
"q": "What does TDD's cycle look like?",
"w": "Red, green, refactor.",
"o": [
"Failing test, make it pass, refactor",
"Write code, then tests at the end",
"Refactor, then test"
],
"a": 0
},
{
"q": "Which library creates fake collaborators for tests?",
"w": "Mocks and stubs.",
"o": [
"Mockito",
"Maven",
"Jackson"
],
"a": 0
},
{
"q": "Does 100% code coverage prove your code is correct?",
"w": "It only shows lines ran.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "&& short-circuits before the NPE.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        String s = null;\n        System.out.println(s != null && s.isEmpty());\n    }\n}",
"a": "false"
}
],
"exOut": "PASS ten percent\nPASS zero percent\nPASS rounds half up\nPASS negative rejected\n4 passed, 0 failed"
},
{
"t": "Dates and times with java.time",
"m": 14,
"b": "<p><code>java.time</code> (Java 8) replaced the old, error-prone <code>Date</code> and <code>Calendar</code>. Its types are immutable and say exactly what they mean:</p>\n<table><tr><th>Type</th><th>Meaning</th><th>Example</th></tr>\n<tr><td><code>LocalDate</code></td><td>A calendar date</td><td>2026-11-29</td></tr>\n<tr><td><code>LocalTime</code></td><td>A wall-clock time</td><td>17:30</td></tr>\n<tr><td><code>LocalDateTime</code></td><td>Date + time, no zone</td><td>2026-11-29T17:30</td></tr>\n<tr><td><code>ZonedDateTime</code></td><td>Date + time in a zone</td><td>…[America/Los_Angeles]</td></tr>\n<tr><td><code>Instant</code></td><td>A point on the UTC timeline</td><td>for logs and timestamps</td></tr>\n<tr><td><code>Duration</code> / <code>Period</code></td><td>Time-based / date-based amounts</td><td>PT45M / P1M</td></tr></table>\n<ul><li>Arithmetic returns new objects: <code>date.plusDays(30)</code>, <code>time.minusMinutes(15)</code>.</li><li><code>ChronoUnit.DAYS.between(a, b)</code>, <code>Duration.between(t1, t2)</code>.</li><li>Format and parse with <code>DateTimeFormatter.ofPattern(\"MMM d, yyyy\")</code>.</li><li>Store <code>Instant</code>s (UTC); convert to a zone only to display.</li></ul>",
"ex": "import java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate received = LocalDate.of(2026, 11, 20);\n        LocalDate expires = received.plusDays(14);\n        LocalDate today = LocalDate.of(2026, 11, 29);\n        System.out.println(\"Expires \" + expires + \", in \" + ChronoUnit.DAYS.between(today, expires) + \" days, a \" + expires.getDayOfWeek());\n\n        LocalTime shiftStart = LocalTime.of(9, 30), shiftEnd = LocalTime.of(17, 45);\n        Duration worked = Duration.between(shiftStart, shiftEnd).minusMinutes(30);\n        System.out.println(\"Worked \" + worked.toHours() + \"h \" + worked.toMinutesPart() + \"m (\" + worked + \")\");\n\n        ZonedDateTime order = ZonedDateTime.of(2026, 11, 29, 18, 5, 0, 0, ZoneId.of(\"America/Los_Angeles\"));\n        System.out.println(\"In New York: \" + order.withZoneSameInstant(ZoneId.of(\"America/New_York\")).toLocalTime());\n        System.out.println(DateTimeFormatter.ofPattern(\"EEE, MMM d yyyy 'at' h:mm a\").format(order));\n    }\n}",
"task": "<p>A store sells items with a sell-by date. Write <code>static String status(LocalDate sellBy, LocalDate today)</code>: <code>EXPIRED</code> if before today, <code>MARKDOWN</code> if within 2 days (today, tomorrow or the day after), else <code>OK (N days)</code>. Parse the dates in the starter with <code>DateTimeFormatter.ofPattern(\"MM/dd/yyyy\")</code> and print <code>NAME: STATUS</code> for each, with today = 11/29/2026. Expected: <code>milk: MARKDOWN</code>, <code>yogurt: EXPIRED</code>, <code>cheese: OK (12 days)</code>, <code>bread: MARKDOWN</code>.</p>",
"st": "import java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        String[][] items = {{\"milk\", \"11/30/2026\"}, {\"yogurt\", \"11/27/2026\"}, {\"cheese\", \"12/11/2026\"}, {\"bread\", \"12/01/2026\"}};\n\n    }\n}",
"ck": "assert(/DateTimeFormatter\\.ofPattern\\s*\\(\\s*\"MM\\/dd\\/yyyy\"\\s*\\)/.test(code), \"Parse with DateTimeFormatter.ofPattern(\\\"MM/dd/yyyy\\\").\");\nassert(/ChronoUnit\\.DAYS\\.between|until\\s*\\(/.test(code), \"Compute days with ChronoUnit.DAYS.between.\");\nassert(out.trim() === \"milk: MARKDOWN\\nyogurt: EXPIRED\\ncheese: OK (12 days)\\nbread: MARKDOWN\", \"Check the four statuses.\");",
"h": "long days = ChronoUnit.DAYS.between(today, sellBy); if (days < 0) return \"EXPIRED\"; if (days <= 2) return \"MARKDOWN\"; return \"OK (\" + days + \" days)\";",
"s": "import java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\n\npublic class Main {\n    static String status(LocalDate sellBy, LocalDate today) {\n        long days = ChronoUnit.DAYS.between(today, sellBy);\n        if (days < 0) return \"EXPIRED\";\n        if (days <= 2) return \"MARKDOWN\";\n        return \"OK (\" + days + \" days)\";\n    }\n    public static void main(String[] args) {\n        String[][] items = {{\"milk\", \"11/30/2026\"}, {\"yogurt\", \"11/27/2026\"}, {\"cheese\", \"12/11/2026\"}, {\"bread\", \"12/01/2026\"}};\n        DateTimeFormatter fmt = DateTimeFormatter.ofPattern(\"MM/dd/yyyy\");\n        LocalDate today = LocalDate.parse(\"11/29/2026\", fmt);\n        for (String[] it : items) {\n            System.out.println(it[0] + \": \" + status(LocalDate.parse(it[1], fmt), today));\n        }\n    }\n}",
"deeper": "<p>Passing <code>today</code> in rather than calling <code>LocalDate.now()</code> inside the method makes it testable: tests can use any date. In larger systems, inject a <code>java.time.Clock</code> and call <code>LocalDate.now(clock)</code>.</p>\n<p>Time zones are political and change: daylight saving rules shift, countries move zones. The JDK ships the IANA time-zone database and updates it; never hard-code offsets like -08:00 for a region.</p>\n<p>Pattern letters are case-sensitive: <code>MM</code> is month, <code>mm</code> is minutes; <code>yyyy</code> is year-of-era, <code>YYYY</code> is week-based year (which gives wrong years around New Year, a classic bug).</p>",
"terms": [
[
"LocalDate",
"A date without time or zone."
],
[
"Instant",
"A point on the UTC timeline."
],
[
"Duration / Period",
"Time-based (hours, minutes) / date-based (days, months) amounts."
],
[
"DateTimeFormatter",
"Formats and parses dates and times."
],
[
"Clock",
"An injectable source of the current time."
]
],
"mistakes": [
"Using the legacy Date/Calendar API.",
"YYYY instead of yyyy; mm instead of MM.",
"Calling now() deep inside logic (untestable)."
],
"recap": [
"LocalDate, LocalTime, ZonedDateTime, Instant.",
"Immutable: plusX/minusX return new values.",
"ChronoUnit.between, Duration.between.",
"Store UTC; display in a zone."
],
"qs": [
{
"q": "What's printed?",
"w": "Clamped to the last valid day.",
"p": 1,
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 1, 31).plusMonths(1));\n    }\n}",
"a": "2026-02-28"
},
{
"q": "What's printed?",
"w": "Immutable: the result was discarded.",
"p": 1,
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate d = LocalDate.of(2026, 11, 29);\n        d.plusDays(1);\n        System.out.println(d);\n    }\n}",
"a": "2026-11-29"
},
{
"q": "Which type should store a timestamp in a database or log?",
"w": "An unambiguous UTC moment.",
"o": [
"Instant",
"LocalDateTime",
"LocalTime"
],
"a": 0
},
{
"q": "What's printed?",
"w": "135 minutes.",
"p": 1,
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        Duration d = Duration.ofMinutes(135);\n        System.out.println(d.toHours() + \":\" + d.toMinutesPart());\n    }\n}",
"a": "2:15"
},
{
"q": "In DateTimeFormatter patterns, what does lowercase mm mean?",
"w": "MM is month.",
"o": [
"Minutes",
"Months"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Negative when the end is earlier.",
"p": 1,
"c": "import java.time.*;\nimport java.time.temporal.ChronoUnit;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(ChronoUnit.DAYS.between(LocalDate.of(2026, 12, 25), LocalDate.of(2026, 12, 20)));\n    }\n}",
"a": "-5"
}
],
"exOut": "Expires 2026-12-04, in 5 days, a FRIDAY\nWorked 7h 45m (PT7H45M)\nIn New York: 21:05\nSun, Nov 29 2026 at 6:05 PM"
},
{
"t": "Files and I/O",
"m": 14,
"b": "<p>Modern file handling uses <code>java.nio.file</code>:</p>\n<pre><code>Path p = Path.of(\"data\", \"inventory.csv\");\nList&lt;String&gt; lines = Files.readAllLines(p);          // small files\nString text = Files.readString(p);\nFiles.writeString(p, \"sku,qty\\n\");                     // creates or overwrites\nFiles.write(p, lines, StandardOpenOption.APPEND);\ntry (Stream&lt;String&gt; s = Files.lines(p)) {             // large files, lazily\n    long n = s.filter(l -&gt; l.startsWith(\"PB\")).count();\n}\ntry (BufferedWriter w = Files.newBufferedWriter(p)) { w.write(\"...\"); w.newLine(); }</code></pre>\n<ul><li>File operations throw the checked <code>IOException</code>: handle or declare it.</li><li><code>Files.exists</code>, <code>createDirectories</code>, <code>delete</code>, <code>copy</code>, <code>move</code>, <code>list</code>, <code>walk</code>, <code>size</code>.</li><li><code>Files.lines</code> holds the file open: always use it with try-with-resources.</li><li>Text uses UTF-8 by default since Java 18.</li></ul>",
"ex": "import java.io.IOException;\nimport java.nio.file.*;\nimport java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path dir = Files.createTempDirectory(\"codepath\");\n        Path csv = dir.resolve(\"inventory.csv\");\n        Files.writeString(csv, \"sku,qty\\nPB-12,4\\nOAT-1,0\\nWTR-24,18\\n\");\n        Files.writeString(csv, \"RCE-5,7\\n\", StandardOpenOption.APPEND);\n\n        List<String> lines = Files.readAllLines(csv);\n        System.out.println(lines.size() + \" lines, header \" + lines.get(0));\n        try (Stream<String> s = Files.lines(csv)) {\n            List<String> outOfStock = s.skip(1).filter(l -> l.endsWith(\",0\")).map(l -> l.split(\",\")[0]).toList();\n            System.out.println(\"Out of stock: \" + outOfStock);\n        }\n        System.out.println(\"Size: \" + Files.size(csv) + \" bytes, exists: \" + Files.exists(csv));\n        Files.delete(csv);\n        Files.delete(dir);\n        System.out.println(\"Cleaned up: \" + !Files.exists(dir));\n    }\n}",
"task": "<p>Write <code>static Map&lt;String, Integer&gt; loadStock(Path p) throws IOException</code> that reads <code>sku,qty</code> lines (skip the header and blank lines; skip lines whose qty isn't a number), returning a <code>TreeMap</code>. Write <code>static void saveReorder(Path out, Map&lt;String, Integer&gt; stock, int threshold) throws IOException</code> writing <code>SKU,ORDER_QTY</code> lines for items below the threshold, ordering enough to reach <code>threshold * 2</code>. The demo writes a temp file, runs both and prints the reorder file. Expected: <code>OAT-1,20</code>, <code>PB-12,16</code>, <code>loaded 4</code>.</p>",
"st": "import java.io.IOException;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) throws IOException {\n        Path dir = Files.createTempDirectory(\"stock\");\n        Path in = dir.resolve(\"stock.csv\"), out = dir.resolve(\"reorder.csv\");\n        Files.writeString(in, \"sku,qty\\nPB-12,4\\n\\nOAT-1,0\\nWTR-24,18\\nBAD-1,lots\\nRCE-5,10\\n\");\n        Map<String, Integer> stock = loadStock(in);\n        saveReorder(out, stock, 10);\n        System.out.print(Files.readString(out));\n        System.out.println(\"loaded \" + stock.size());\n    }\n}",
"ck": "assert(/Map\\s*<\\s*String\\s*,\\s*Integer\\s*>\\s+loadStock\\s*\\(\\s*Path\\s+\\w+\\s*\\)\\s*throws\\s+IOException/.test(code), \"Write Map<String, Integer> loadStock(Path p) throws IOException.\");\nassert(/void\\s+saveReorder\\s*\\(\\s*Path\\s+\\w+\\s*,\\s*Map\\s*<\\s*String\\s*,\\s*Integer\\s*>\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)\\s*throws\\s+IOException/.test(code), \"Write void saveReorder(Path out, Map<String, Integer> stock, int threshold) throws IOException.\");\nassert(/Files\\.(readAllLines|lines|newBufferedReader)/.test(code) && /Files\\.(write|writeString|newBufferedWriter)/.test(code), \"Use Files to read and write.\");\nassert(out.trim() === \"OAT-1,20\\nPB-12,16\\nloaded 4\", \"Expected OAT-1,20, PB-12,16, loaded 4.\");",
"h": "for (String line : Files.readAllLines(p).subList(1, ...)) { if (line.isBlank()) continue; String[] parts = line.split(\",\"); try { m.put(parts[0], Integer.parseInt(parts[1])); } catch (NumberFormatException e) { } }",
"s": "import java.io.IOException;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    static Map<String, Integer> loadStock(Path p) throws IOException {\n        Map<String, Integer> stock = new TreeMap<>();\n        List<String> lines = Files.readAllLines(p);\n        for (String line : lines.subList(1, lines.size())) {\n            if (line.isBlank()) continue;\n            String[] parts = line.split(\",\");\n            if (parts.length != 2) continue;\n            try {\n                stock.put(parts[0].trim(), Integer.parseInt(parts[1].trim()));\n            } catch (NumberFormatException e) {\n                // skip lines with a non-numeric quantity\n            }\n        }\n        return stock;\n    }\n    static void saveReorder(Path out, Map<String, Integer> stock, int threshold) throws IOException {\n        List<String> lines = new ArrayList<>();\n        for (Map.Entry<String, Integer> e : stock.entrySet()) {\n            if (e.getValue() < threshold) lines.add(e.getKey() + \",\" + (threshold * 2 - e.getValue()));\n        }\n        Files.write(out, lines);\n    }\n    public static void main(String[] args) throws IOException {\n        Path dir = Files.createTempDirectory(\"stock\");\n        Path in = dir.resolve(\"stock.csv\"), out = dir.resolve(\"reorder.csv\");\n        Files.writeString(in, \"sku,qty\\nPB-12,4\\n\\nOAT-1,0\\nWTR-24,18\\nBAD-1,lots\\nRCE-5,10\\n\");\n        Map<String, Integer> stock = loadStock(in);\n        saveReorder(out, stock, 10);\n        System.out.print(Files.readString(out));\n        System.out.println(\"loaded \" + stock.size());\n    }\n}",
"deeper": "<p>Real CSV has quoted fields with commas inside (<code>\"Oats, rolled\",4</code>), so production code uses a library like Apache Commons CSV or Jackson's CSV module rather than <code>split(\",\")</code>. JSON is handled with Jackson or Gson.</p>\n<p>Silently skipping bad lines (as the task does) is convenient but risky in production: log or count them so data problems surface.</p>\n<p><code>Files.write</code> writes each string followed by the platform line separator; <code>Files.writeString</code> writes exactly what you pass. The older <code>java.io.File</code>/<code>FileReader</code> classes still work but have weaker error reporting.</p>",
"terms": [
[
"Path",
"A file system location (java.nio.file)."
],
[
"Files",
"Static methods for reading, writing and managing files."
],
[
"IOException",
"The checked exception for I/O failures."
],
[
"CSV",
"Comma-separated values, a simple tabular text format."
]
],
"mistakes": [
"Files.lines without try-with-resources (leaks the file handle).",
"Reading huge files with readAllLines.",
"split(\",\") on real-world CSV with quoted fields."
],
"recap": [
"Path.of + Files.readString/readAllLines/lines/write.",
"IOException is checked.",
"try-with-resources for streams and writers.",
"Use libraries for real CSV/JSON."
],
"qs": [
{
"q": "Which exception do most Files methods declare?",
"w": "A checked exception.",
"a": "IOException"
},
{
"q": "Why must Files.lines be used with try-with-resources?",
"w": "Resource leak otherwise.",
"o": [
"It keeps the file open until the stream is closed",
"It's faster",
"It won't compile otherwise"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Three name elements.",
"p": 1,
"c": "import java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) {\n        Path p = Path.of(\"data\", \"2026\", \"sales.csv\");\n        System.out.println(p.getFileName() + \" \" + p.getNameCount());\n    }\n}",
"a": "sales.csv 3"
},
{
"q": "What does Files.writeString(p, text) do if the file exists?",
"w": "Pass StandardOpenOption.APPEND to append.",
"o": [
"Overwrites it",
"Appends to it",
"Throws"
],
"a": 0
},
{
"q": "What's printed?",
"w": "resolve joins paths (with / on Mac and Linux).",
"p": 1,
"c": "import java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Path.of(\"reports\").resolve(\"nov.csv\"));\n    }\n}",
"a": "reports/nov.csv"
},
{
"q": "Which is the best choice to read a 20 GB log file?",
"w": "Lazy, line by line.",
"o": [
"Files.lines in a try-with-resources",
"Files.readAllLines",
"Files.readString"
],
"a": 0
}
],
"exOut": "5 lines, header sku,qty\nOut of stock: [OAT-1]\nSize: 42 bytes, exists: true\nCleaned up: true"
},
{
"t": "Concurrency: threads, executors and futures",
"m": 14,
"b": "<p><strong>Concurrency</strong> means doing several things at overlapping times: handling many requests, calling several services at once. Java has had threads since 1.0; modern code uses higher-level tools.</p>\n<ul><li><code>ExecutorService</code> runs tasks on a pool of threads: <code>try (var pool = Executors.newFixedThreadPool(4)) { Future&lt;Long&gt; f = pool.submit(() -&gt; work()); f.get(); }</code></li><li><code>Future.get()</code> waits for the result. <code>CompletableFuture</code> chains async steps: <code>supplyAsync(...).thenApply(...).thenCombine(...)</code>.</li><li>Shared mutable state needs protection: <code>AtomicInteger</code>/<code>AtomicLong</code>, <code>synchronized</code> blocks, locks, or concurrent collections (<code>ConcurrentHashMap</code>, <code>ConcurrentLinkedQueue</code>).</li><li>The safest shared state is no shared state: give each task its own data and combine results at the end.</li></ul>\n<p>Concurrency bugs (race conditions, deadlocks) are timing-dependent and may not appear in testing. Brian Goetz's <em>Java Concurrency in Practice</em> is the classic text.</p>",
"ex": "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.AtomicLong;\n\npublic class Main {\n    static long slowPrice(String sku) throws InterruptedException {\n        Thread.sleep(100);\n        return switch (sku) { case \"PB-12\" -> 449; case \"OAT-1\" -> 389; default -> 999; };\n    }\n    public static void main(String[] args) throws Exception {\n        List<String> skus = List.of(\"PB-12\", \"OAT-1\", \"WTR-24\", \"RCE-5\");\n        long start = System.nanoTime();\n        AtomicLong total = new AtomicLong();\n        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {\n            List<Future<Long>> futures = new ArrayList<>();\n            for (String s : skus) futures.add(pool.submit(() -> slowPrice(s)));\n            for (Future<Long> f : futures) total.addAndGet(f.get());\n        }\n        long ms = (System.nanoTime() - start) / 1_000_000;\n        System.out.println(\"Total \" + total.get() + (ms < 300 ? \" (fetched in parallel)\" : \" (slow)\"));\n\n        CompletableFuture<Long> price = CompletableFuture.supplyAsync(() -> 449L);\n        CompletableFuture<Integer> qty = CompletableFuture.supplyAsync(() -> 3);\n        System.out.println(\"Line total \" + price.thenCombine(qty, (p, q) -> p * q).get());\n    }\n}",
"task": "<p>The starter counts deliveries from 4 threads with a plain <code>int</code> field, which loses updates. Fix it using an <code>AtomicInteger</code> for the counter and a <code>ConcurrentHashMap&lt;String, Integer&gt;</code> with <code>merge</code> for per-driver counts, submitting the work to an <code>ExecutorService</code> (try-with-resources) instead of raw threads. Print <code>40000</code> and the per-driver map as a <code>TreeMap</code>: <code>{Ana=10000, Ben=10000, Cy=10000, Dee=10000}</code>.</p>",
"st": "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n\npublic class Main {\n    static int count = 0;\n    static Map<String, Integer> perDriver = new HashMap<>();\n\n    public static void main(String[] args) throws Exception {\n        List<Thread> threads = new ArrayList<>();\n        for (String d : List.of(\"Ana\", \"Ben\", \"Cy\", \"Dee\")) {\n            Thread t = new Thread(() -> {\n                for (int i = 0; i < 10_000; i++) {\n                    count++;\n                    perDriver.merge(d, 1, Integer::sum);\n                }\n            });\n            threads.add(t);\n            t.start();\n        }\n        for (Thread t : threads) t.join();\n        System.out.println(count);\n        System.out.println(new TreeMap<>(perDriver));\n    }\n}",
"ck": "assert(/AtomicInteger/.test(code) && /incrementAndGet|getAndIncrement|addAndGet/.test(code), \"Count with an AtomicInteger.\");\nassert(/ConcurrentHashMap/.test(code), \"Use a ConcurrentHashMap for per-driver counts.\");\nassert(/ExecutorService|Executors\\./.test(code) && !/new\\s+Thread\\s*\\(/.test(code), \"Use an ExecutorService instead of new Thread.\");\nassert(out.trim() === \"40000\\n{Ana=10000, Ben=10000, Cy=10000, Dee=10000}\", \"Print 40000 and the four counts of 10000.\");",
"h": "static final AtomicInteger count = new AtomicInteger(); static final Map<String, Integer> perDriver = new ConcurrentHashMap<>(); try (ExecutorService pool = Executors.newFixedThreadPool(4)) { for (...) pool.submit(() -> {...}); }",
"s": "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n\npublic class Main {\n    static final AtomicInteger count = new AtomicInteger();\n    static final Map<String, Integer> perDriver = new ConcurrentHashMap<>();\n\n    public static void main(String[] args) throws Exception {\n        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {\n            for (String d : List.of(\"Ana\", \"Ben\", \"Cy\", \"Dee\")) {\n                pool.submit(() -> {\n                    for (int i = 0; i < 10_000; i++) {\n                        count.incrementAndGet();\n                        perDriver.merge(d, 1, Integer::sum);\n                    }\n                });\n            }\n        }\n        System.out.println(count.get());\n        System.out.println(new TreeMap<>(perDriver));\n    }\n}",
"deeper": "<p><code>count++</code> is three steps (read, add, write); two threads can read the same value and both write back value+1, losing an increment. A plain <code>HashMap</code> under concurrent writes can lose entries or even corrupt its internal structure.</p>\n<p>Since Java 19, <code>ExecutorService</code> is <code>AutoCloseable</code>: closing waits for submitted tasks to finish, which is why the try-with-resources block is enough here.</p>\n<p>Atomic classes use CPU compare-and-swap instructions instead of locks. Under heavy contention, <code>LongAdder</code> scales better than <code>AtomicLong</code> by spreading updates across cells.</p>",
"terms": [
[
"thread",
"An independent path of execution."
],
[
"ExecutorService",
"A managed pool that runs submitted tasks."
],
[
"Future",
"A handle to a result that will be available later."
],
[
"AtomicInteger",
"An integer with thread-safe atomic operations."
],
[
"ConcurrentHashMap",
"A thread-safe, high-performance map."
],
[
"deadlock",
"Threads waiting on each other forever."
]
],
"mistakes": [
"Shared counters as plain fields.",
"HashMap shared between threads.",
"Forgetting to shut down executors (the program may not exit)."
],
"recap": [
"Executors over raw threads.",
"Futures and CompletableFuture for results.",
"Atomics, concurrent collections, or no sharing.",
"Races are timing-dependent: design them out."
],
"qs": [
{
"q": "Why is count++ unsafe across threads?",
"w": "Updates get lost.",
"o": [
"It's a non-atomic read-modify-write",
"ints can't be shared",
"It throws an exception"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Old value, then new value.",
"p": 1,
"c": "import java.util.concurrent.atomic.*;\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger n = new AtomicInteger(5);\n        System.out.println(n.getAndIncrement() + \" \" + n.incrementAndGet());\n    }\n}",
"a": "5 7"
},
{
"q": "What does Future.get() do?",
"w": "It blocks until done.",
"o": [
"Waits for the task and returns its result",
"Starts the task",
"Cancels the task"
],
"a": 0
},
{
"q": "Which map is safe for concurrent updates?",
"w": "Fine-grained locking and CAS.",
"a": "ConcurrentHashMap"
},
{
"q": "What's printed?",
"w": "Chained transformations.",
"p": 1,
"c": "import java.util.concurrent.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        System.out.println(CompletableFuture.supplyAsync(() -> 20).thenApply(x -> x + 1).thenApply(x -> x * 2).get());\n    }\n}",
"a": "42"
},
{
"q": "What's the name for two threads each waiting forever for a lock the other holds?",
"w": "Avoid by ordering locks consistently.",
"a": "deadlock"
}
],
"exOut": "Total 2836 (fetched in parallel)\nLine total 1347"
},
{
"t": "Virtual threads",
"m": 12,
"b": "<p>Platform threads are expensive (about 1 MB of stack each, managed by the OS), so servers used to cap them at a few hundred and switched to complex asynchronous code for scale. <strong>Virtual threads</strong> (Java 21, Project Loom) are lightweight threads managed by the JVM: you can run millions, and a virtual thread that blocks on I/O or <code>sleep</code> simply parks, freeing its carrier thread for others.</p>\n<pre><code>try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n    List&lt;Future&lt;Quote&gt;&gt; quotes = suppliers.stream()\n            .map(s -&gt; executor.submit(() -&gt; s.fetchQuote()))     // one virtual thread each\n            .toList();\n    ...\n}\nThread.ofVirtual().start(() -&gt; ...);</code></pre>\n<ul><li>Write ordinary blocking code (call a service, wait, continue); scalability comes from cheap threads, not callbacks.</li><li>Don't pool virtual threads: create one per task.</li><li>They help I/O-bound work (waiting on networks, databases); CPU-bound work still needs as many cores as it uses.</li><li>Spring Boot, Helidon and Quarkus can run each request on a virtual thread with a configuration switch.</li></ul>",
"ex": "import java.time.Duration;\nimport java.util.*;\nimport java.util.concurrent.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        long start = System.nanoTime();\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            List<Future<Integer>> futures = IntStream.range(0, 10_000)\n                .mapToObj(i -> executor.submit(() -> {\n                    Thread.sleep(Duration.ofMillis(200));\n                    return i % 7;\n                }))\n                .toList();\n            int sum = 0;\n            for (Future<Integer> f : futures) sum += f.get();\n            long ms = (System.nanoTime() - start) / 1_000_000;\n            System.out.println(\"10,000 sleeping tasks, sum \" + sum + (ms < 5000 ? \", finished in well under 10,000 x 200 ms\" : \", slow\"));\n        }\n        Thread vt = Thread.ofVirtual().unstarted(() -> {});\n        System.out.println(\"virtual? \" + vt.isVirtual());\n    }\n}",
"task": "<p>Simulate checking stock at 50 stores, each \"network call\" taking 100 ms (use the provided <code>checkStore</code>). Using <code>Executors.newVirtualThreadPerTaskExecutor()</code>, submit one task per store id 1..50, collect the results in store order, and print the total units and which stores have zero stock (stores whose id is divisible by 10). Expected: <code>Total units: 1125</code> and <code>Out of stock: [10, 20, 30, 40, 50]</code>.</p>",
"st": "import java.time.Duration;\nimport java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static int checkStore(int id) throws InterruptedException {\n        Thread.sleep(Duration.ofMillis(100));\n        return id % 10 == 0 ? 0 : id;\n    }\n    public static void main(String[] args) throws Exception {\n\n    }\n}",
"ck": "assert(/newVirtualThreadPerTaskExecutor/.test(code), \"Use Executors.newVirtualThreadPerTaskExecutor().\");\nassert(/Future\\s*<\\s*Integer\\s*>/.test(code), \"Collect Future<Integer> results.\");\nassert(out.trim() === \"Total units: 1125\\nOut of stock: [10, 20, 30, 40, 50]\", \"Print the total and the out-of-stock stores.\");",
"h": "List<Future<Integer>> fs = new ArrayList<>(); for (int id = 1; id <= 50; id++) { int s = id; fs.add(ex.submit(() -> checkStore(s))); }",
"s": "import java.time.Duration;\nimport java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static int checkStore(int id) throws InterruptedException {\n        Thread.sleep(Duration.ofMillis(100));\n        return id % 10 == 0 ? 0 : id;\n    }\n    public static void main(String[] args) throws Exception {\n        List<Integer> units = new ArrayList<>();\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            List<Future<Integer>> futures = new ArrayList<>();\n            for (int id = 1; id <= 50; id++) {\n                int store = id;\n                futures.add(executor.submit(() -> checkStore(store)));\n            }\n            for (Future<Integer> f : futures) units.add(f.get());\n        }\n        int total = units.stream().mapToInt(Integer::intValue).sum();\n        List<Integer> out = new ArrayList<>();\n        for (int i = 0; i < units.size(); i++) if (units.get(i) == 0) out.add(i + 1);\n        System.out.println(\"Total units: \" + total);\n        System.out.println(\"Out of stock: \" + out);\n    }\n}",
"deeper": "<p>Sequentially, 50 calls of 100 ms take 5 seconds; with one virtual thread each they take about 100 ms. That's the scaling win for I/O-heavy servers: the code still reads top to bottom.</p>\n<p><code>int store = id;</code> creates an effectively final copy for the lambda to capture; the loop variable itself changes each iteration.</p>\n<p><strong>Structured concurrency</strong> (<code>StructuredTaskScope</code>, previewing in recent releases) treats a group of subtasks as one unit: if one fails, the others are cancelled, and none outlive their parent. <strong>Scoped values</strong> replace many uses of ThreadLocal. Both build on virtual threads.</p>",
"terms": [
[
"virtual thread",
"A lightweight JVM-managed thread (Java 21)."
],
[
"platform thread",
"A thread backed one-to-one by an OS thread."
],
[
"carrier thread",
"The platform thread a virtual thread runs on."
],
[
"I/O-bound",
"Limited by waiting on input/output, not CPU."
],
[
"structured concurrency",
"Managing related subtasks as a single unit."
]
],
"mistakes": [
"Pooling virtual threads.",
"Expecting virtual threads to speed up CPU-bound work.",
"Capturing a changing loop variable in a lambda (compile error)."
],
"recap": [
"Executors.newVirtualThreadPerTaskExecutor().",
"One cheap thread per task; blocking code is fine.",
"Best for I/O-bound workloads.",
"Structured concurrency is next."
],
"qs": [
{
"q": "Which Java version made virtual threads final?",
"w": "Project Loom.",
"o": [
"Java 21",
"Java 8",
"Java 17"
],
"a": 0
},
{
"q": "Should you pool virtual threads?",
"w": "They're cheap.",
"o": [
"No, create one per task",
"Yes, always"
],
"a": 0
},
{
"q": "What kind of work benefits most from virtual threads?",
"w": "Waiting is what they make cheap.",
"o": [
"I/O-bound work like network calls",
"CPU-bound number crunching"
],
"a": 0
},
{
"q": "What's printed?",
"w": "join waits for it.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = Thread.ofVirtual().start(() -> System.out.print(\"hi \"));\n        t.join();\n        System.out.println(t.isVirtual());\n    }\n}",
"a": "hi true"
},
{
"q": "Which project brought virtual threads to Java?",
"w": "Led by Ron Pressler.",
"a": [
"Loom",
"Project Loom"
]
},
{
"q": "Roughly how long would 50 sequential 100 ms calls take?",
"w": "With virtual threads, about 100 ms.",
"o": [
"5 seconds",
"100 ms",
"50 ms"
],
"a": 0
}
],
"exOut": "10,000 sleeping tasks, sum 29994, finished in well under 10,000 x 200 ms\nvirtual? true"
},
{
"t": "Algorithms and complexity",
"m": 14,
"b": "<p>Big-O notation describes how running time grows with input size n. Knowing the costs of your operations prevents most performance problems:</p>\n<table><tr><th>Cost</th><th>Examples</th></tr>\n<tr><td>O(1)</td><td>array index, HashMap get/put, ArrayList add at end</td></tr>\n<tr><td>O(log n)</td><td>binary search, TreeMap get, PriorityQueue offer/poll</td></tr>\n<tr><td>O(n)</td><td>scanning a list, <code>list.contains</code>, ArrayList insert at front</td></tr>\n<tr><td>O(n log n)</td><td>sorting</td></tr>\n<tr><td>O(n²)</td><td>nested loops over the same data, contains inside a loop</td></tr></table>\n<ul><li><strong>Binary search</strong> halves a sorted range each step: <code>Arrays.binarySearch</code>, <code>Collections.binarySearch</code>.</li><li><strong>Memoization</strong> caches results of repeated subproblems, turning exponential recursion into linear (dynamic programming).</li><li>Trade memory for time: a HashSet or HashMap index often turns O(n²) into O(n).</li></ul>",
"ex": "import java.util.*;\n\npublic class Main {\n    static int binarySearch(int[] a, int target) {\n        int lo = 0, hi = a.length - 1, steps = 0;\n        while (lo <= hi) {\n            steps++;\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] == target) { System.out.println(\"  found in \" + steps + \" steps\"); return mid; }\n            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n    static Map<Integer, Long> memo = new HashMap<>();\n    static long ways(int n) {\n        if (n <= 1) return 1;\n        Long cached = memo.get(n);\n        if (cached != null) return cached;\n        long r = ways(n - 1) + ways(n - 2);\n        memo.put(n, r);\n        return r;\n    }\n    public static void main(String[] args) {\n        int[] ids = new int[1_000_000];\n        for (int i = 0; i < ids.length; i++) ids[i] = i * 3;\n        System.out.println(\"index \" + binarySearch(ids, 2_999_997));\n        System.out.println(\"Ways to climb 80 stairs (1 or 2 at a time): \" + ways(80));\n    }\n}",
"task": "<p><code>hasPairWithSum</code> in the starter checks every pair (O(n²)). Rewrite it in O(n) using a <code>HashSet</code>: for each number, check whether <code>target - n</code> was seen. Also write <code>static int firstAtLeast(int[] sorted, int x)</code> returning the index of the first element ≥ x (or <code>sorted.length</code>) using binary search, not a scan. Expected: <code>true false</code> and <code>3 0 6</code>.</p>",
"st": "import java.util.*;\n\npublic class Main {\n    static boolean hasPairWithSum(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[] prices = {449, 389, 1250, 599, 129};\n        System.out.println(hasPairWithSum(prices, 728) + \" \" + hasPairWithSum(prices, 1000));\n        int[] times = {900, 930, 1015, 1100, 1300, 1645};\n        System.out.println(firstAtLeast(times, 1030) + \" \" + firstAtLeast(times, 800) + \" \" + firstAtLeast(times, 1700));\n    }\n}",
"ck": "assert(/HashSet/.test(code), \"Use a HashSet in hasPairWithSum.\");\nassert(!/for\\s*\\([^)]*\\)\\s*\\n?\\s*for\\s*\\(/.test(code), \"Remove the nested loop.\");\nassert(/static\\s+int\\s+firstAtLeast\\s*\\(\\s*int\\[\\]\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)/.test(code) && /while\\s*\\(\\s*lo\\s*<\\s*hi\\s*\\)|while\\s*\\(\\s*lo\\s*<=\\s*hi\\s*\\)|binarySearch/.test(code), \"Write firstAtLeast with binary search (lo/hi).\");\nassert(out.trim() === \"true false\\n3 0 6\", \"Print true false then 3 0 6.\");",
"h": "int lo = 0, hi = sorted.length; while (lo < hi) { int mid = (lo + hi) >>> 1; if (sorted[mid] < x) lo = mid + 1; else hi = mid; } return lo;",
"s": "import java.util.*;\n\npublic class Main {\n    static boolean hasPairWithSum(int[] nums, int target) {\n        Set<Integer> seen = new HashSet<>();\n        for (int n : nums) {\n            if (seen.contains(target - n)) return true;\n            seen.add(n);\n        }\n        return false;\n    }\n    static int firstAtLeast(int[] sorted, int x) {\n        int lo = 0, hi = sorted.length;\n        while (lo < hi) {\n            int mid = (lo + hi) >>> 1;\n            if (sorted[mid] < x) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n    public static void main(String[] args) {\n        int[] prices = {449, 389, 1250, 599, 129};\n        System.out.println(hasPairWithSum(prices, 728) + \" \" + hasPairWithSum(prices, 1000));\n        int[] times = {900, 930, 1015, 1100, 1300, 1645};\n        System.out.println(firstAtLeast(times, 1030) + \" \" + firstAtLeast(times, 800) + \" \" + firstAtLeast(times, 1700));\n    }\n}",
"deeper": "<p><code>(lo + hi) &gt;&gt;&gt; 1</code> avoids the overflow bug that hid in the JDK's own binary search for nine years (fixed in 2006, documented by Joshua Bloch): <code>(lo + hi) / 2</code> overflows when both are above a billion.</p>\n<p>\"Lower bound\" searches like <code>firstAtLeast</code> answer range questions: the first delivery slot after 10:30, the first price above a budget. TreeMap's <code>ceilingKey</code> does the same on a tree.</p>\n<p>For interviews and deeper study: <em>Algorithms</em> by Sedgewick and Wayne (Princeton, written in Java), plus practice on LeetCode or similar. The patterns (hashing, two pointers, sliding window, binary search, BFS/DFS, dynamic programming) recur constantly.</p>",
"terms": [
[
"big-O",
"How cost grows with input size, ignoring constants."
],
[
"binary search",
"Halving a sorted range to find a value in O(log n)."
],
[
"memoization",
"Caching results of function calls."
],
[
"dynamic programming",
"Solving problems by combining cached subproblem results."
],
[
"lower bound",
"The first position whose value is ≥ x."
]
],
"mistakes": [
"contains inside a loop (accidental O(n²)).",
"Binary search on unsorted data.",
"(lo + hi) / 2 overflow."
],
"recap": [
"Know your operations' costs.",
"HashSet/HashMap to remove nested scans.",
"Binary search sorted data.",
"Memoize repeated subproblems."
],
"qs": [
{
"q": "What's the cost of binary search on n sorted items?",
"w": "Halving each step.",
"o": [
"O(log n)",
"O(n)",
"O(1)"
],
"a": 0
},
{
"q": "About how many steps does binary search need for 1,000,000 items?",
"w": "2^20 ≈ 1,000,000.",
"o": [
"About 20",
"About 1,000",
"About 500,000"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Negative means not found.",
"p": 1,
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {2, 5, 9, 14};\n        System.out.println(Arrays.binarySearch(a, 9) + \" \" + (Arrays.binarySearch(a, 6) < 0));\n    }\n}",
"a": "2 true"
},
{
"q": "What's the term for caching results of a recursive function?",
"w": "Dynamic programming's core trick.",
"a": "memoization"
},
{
"q": "What's the overall cost of calling list.contains inside a loop over the same n-item list?",
"w": "n scans of n items.",
"o": [
"O(n²)",
"O(n)",
"O(log n)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The sum overflows; unsigned shift fixes it.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        int lo = 2_000_000_000, hi = 2_100_000_000;\n        System.out.println(((lo + hi) / 2 > 0) + \" \" + ((lo + hi) >>> 1));\n    }\n}",
"a": "false 2050000000"
}
],
"exOut": "  found in 20 steps\nindex 999999\nWays to climb 80 stairs (1 or 2 at a time): 37889062373143906"
},
{
"t": "Capstone: a store-operations system",
"m": 60,
"project": true,
"b": "<p>Your capstone pulls the whole course together: the kind of back-office system that runs behind a retail store's POS, inventory and waste reporting. Requirements:</p>\n<ul><li><strong>Domain</strong>: <code>record Product(String sku, String name, long priceCents, LocalDate sellBy)</code> whose compact constructor validates the SKU (<code>[A-Z]{2,4}-\\d{2,5}</code>) and a positive price. A sealed <code>Event</code> interface with records <code>Received(sku, qty)</code>, <code>Sold(sku, qty, LocalDateTime at)</code> and <code>Wasted(sku, qty, reason)</code>.</li><li><strong>Errors</strong>: a checked <code>InsufficientStockException</code> with the message <code>Cannot sell Q of SKU (have H)</code>.</li><li><strong>Store</strong>: TreeMaps for catalog and stock, an event log, and <code>apply(Event)</code> using an exhaustive pattern switch (selling or wasting more than you have throws, and the event isn't logged).</li><li><strong>Reports with streams</strong>: <code>revenueCents()</code>, <code>unitsByHour()</code> (TreeMap), <code>wasteByReason()</code> and <code>markdowns(LocalDate today)</code> (in stock, sell-by within 2 days).</li><li><strong>Files</strong>: <code>exportStock(Path)</code> writing a <code>sku,qty</code> CSV.</li><li><strong>Self-tests</strong>: the demo ends with five checks using a <code>check</code> helper that prints only failures.</li></ul>\n<p>The demo must print:</p>\n<pre><code>Rejected: Bad SKU bad\nRejected: Cannot sell 25 of MLK-10 (have 17)\nStock: {BRD-20=8, MLK-10=11, YGT-30=12}\nRevenue: $47.84\nUnits by hour: {9=5, 10=6, 11=5}\nWaste: {damaged=6, expired=1}\nMarkdowns: [MLK-10 Milk x11, YGT-30 Yogurt x12]\nExported 3 rows on Sun Nov 29\nSelf-tests: 5 passed, 0 failed</code></pre>",
"ex": "import java.time.*;\nimport java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    sealed interface Ev permits In, Out {}\n    record In(int qty) implements Ev {}\n    record Out(int qty, LocalTime at) implements Ev {}\n    public static void main(String[] args) {\n        List<Ev> log = List.of(new In(10), new Out(3, LocalTime.of(9, 5)), new Out(2, LocalTime.of(9, 40)), new Out(4, LocalTime.of(11, 0)));\n        int stock = 0;\n        for (Ev e : log) stock += switch (e) { case In i -> i.qty(); case Out o -> -o.qty(); };\n        Map<Integer, Integer> byHour = log.stream().filter(e -> e instanceof Out).map(e -> (Out) e)\n            .collect(Collectors.groupingBy(o -> o.at().getHour(), TreeMap::new, Collectors.summingInt(Out::qty)));\n        System.out.println(\"stock \" + stock + \", sold by hour \" + byHour);\n    }\n}",
"task": "<p>Build the system above the demo in the starter.</p>",
"st": "import java.io.IOException;\nimport java.nio.file.*;\nimport java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\nimport java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    // Product, Event (Received/Sold/Wasted), InsufficientStockException, Store, money, check\n\n    public static void main(String[] args) throws IOException {\n        LocalDate today = LocalDate.of(2026, 11, 29);\n        Store store = new Store();\n        store.addProduct(new Product(\"MLK-10\", \"Milk\", 389, today.plusDays(1)));\n        store.addProduct(new Product(\"BRD-20\", \"Bread\", 449, today.plusDays(3)));\n        store.addProduct(new Product(\"YGT-30\", \"Yogurt\", 129, today.plusDays(2)));\n        try {\n            store.addProduct(new Product(\"bad\", \"Nope\", 100, today));\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Rejected: \" + e.getMessage());\n        }\n\n        LocalDateTime t = today.atTime(9, 0);\n        List<Event> events = List.of(\n            new Received(\"MLK-10\", 20), new Received(\"BRD-20\", 10), new Received(\"YGT-30\", 24),\n            new Sold(\"MLK-10\", 3, t.plusMinutes(15)), new Sold(\"BRD-20\", 2, t.plusMinutes(50)),\n            new Sold(\"YGT-30\", 6, t.plusHours(1).plusMinutes(5)), new Wasted(\"YGT-30\", 4, \"damaged\"),\n            new Sold(\"MLK-10\", 25, t.plusHours(2)), new Sold(\"MLK-10\", 5, t.plusHours(2).plusMinutes(30)),\n            new Wasted(\"MLK-10\", 1, \"expired\"), new Wasted(\"YGT-30\", 2, \"damaged\"));\n        int rejected = 0;\n        for (Event e : events) {\n            try {\n                store.apply(e);\n            } catch (InsufficientStockException ex) {\n                rejected++;\n                System.out.println(\"Rejected: \" + ex.getMessage());\n            }\n        }\n\n        System.out.println(\"Stock: \" + store.stock);\n        System.out.println(\"Revenue: \" + money(store.revenueCents()));\n        System.out.println(\"Units by hour: \" + store.unitsByHour());\n        System.out.println(\"Waste: \" + store.wasteByReason());\n        System.out.println(\"Markdowns: \" + store.markdowns(today));\n\n        Path dir = Files.createTempDirectory(\"store\");\n        Path out = dir.resolve(\"stock.csv\");\n        store.exportStock(out);\n        List<String> exported = Files.readAllLines(out);\n        System.out.println(\"Exported \" + (exported.size() - 1) + \" rows on \" + DateTimeFormatter.ofPattern(\"EEE MMM d\").format(today));\n\n        check(\"one oversell rejected\", rejected == 1);\n        check(\"milk left\", store.stock.get(\"MLK-10\") == 11);\n        check(\"revenue\", store.revenueCents() == 8*389 + 2*449 + 6*129);\n        check(\"csv header\", exported.get(0).equals(\"sku,qty\"));\n        check(\"bread not marked down\", store.markdowns(today).stream().noneMatch(s -> s.startsWith(\"BRD\")));\n        System.out.println(\"Self-tests: \" + passed + \" passed, \" + failed + \" failed\");\n        Files.delete(out);\n        Files.delete(dir);\n    }\n}",
"ck": "assert(/record\\s+Product\\s*\\(/.test(code) && /LocalDate\\s+sellBy/.test(code), \"Declare record Product with a LocalDate sellBy.\");\nassert(/sealed\\s+interface\\s+Event\\s+permits/.test(code), \"Declare sealed interface Event permits Received, Sold, Wasted.\");\nassert(/class\\s+InsufficientStockException\\s+extends\\s+Exception/.test(code), \"InsufficientStockException should be checked.\");\nassert(/switch\\s*\\(\\s*e\\s*\\)/.test(code) && /case\\s+Received/.test(code) && /case\\s+Sold/.test(code) && /case\\s+Wasted/.test(code), \"apply should switch over the event types.\");\nassert(/groupingBy/.test(code) && /ChronoUnit\\.DAYS\\.between/.test(code), \"Use groupingBy for reports and ChronoUnit.DAYS.between for markdowns.\");\nassert(/Files\\.(write|writeString|newBufferedWriter)/.test(code), \"Export the CSV with Files.\");\nassert(out.trim() === \"Rejected: Bad SKU bad\\nRejected: Cannot sell 25 of MLK-10 (have 17)\\nStock: {BRD-20=8, MLK-10=11, YGT-30=12}\\nRevenue: $47.84\\nUnits by hour: {9=5, 10=6, 11=5}\\nWaste: {damaged=6, expired=1}\\nMarkdowns: [MLK-10 Milk x11, YGT-30 Yogurt x12]\\nExported 3 rows on Sun Nov 29\\nSelf-tests: 5 passed, 0 failed\", \"Check the output line by line.\");",
"h": "apply: switch (e) { case Received r -> stock.merge(r.sku(), r.qty(), Integer::sum); case Sold s -> take(s.sku(), s.qty()); case Wasted w -> take(w.sku(), w.qty()); } log.add(e);",
"s": "import java.io.IOException;\nimport java.nio.file.*;\nimport java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\nimport java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    // ---- domain ----\n    record Product(String sku, String name, long priceCents, LocalDate sellBy) {\n        Product {\n            if (!sku.matches(\"[A-Z]{2,4}-\\\\d{2,5}\")) throw new IllegalArgumentException(\"Bad SKU \" + sku);\n            if (priceCents <= 0) throw new IllegalArgumentException(\"Bad price for \" + sku);\n        }\n    }\n\n    sealed interface Event permits Received, Sold, Wasted {}\n    record Received(String sku, int qty) implements Event {}\n    record Sold(String sku, int qty, LocalDateTime at) implements Event {}\n    record Wasted(String sku, int qty, String reason) implements Event {}\n\n    static class InsufficientStockException extends Exception {\n        InsufficientStockException(String sku, int wanted, int have) {\n            super(\"Cannot sell \" + wanted + \" of \" + sku + \" (have \" + have + \")\");\n        }\n    }\n\n    // ---- store ----\n    static class Store {\n        private final Map<String, Product> catalog = new TreeMap<>();\n        private final Map<String, Integer> stock = new TreeMap<>();\n        private final List<Event> log = new ArrayList<>();\n\n        void addProduct(Product p) { catalog.put(p.sku(), p); stock.putIfAbsent(p.sku(), 0); }\n\n        void apply(Event e) throws InsufficientStockException {\n            switch (e) {\n                case Received r -> stock.merge(r.sku(), r.qty(), Integer::sum);\n                case Sold s -> take(s.sku(), s.qty());\n                case Wasted w -> take(w.sku(), w.qty());\n            }\n            log.add(e);\n        }\n        private void take(String sku, int qty) throws InsufficientStockException {\n            int have = stock.getOrDefault(sku, 0);\n            if (qty > have) throw new InsufficientStockException(sku, qty, have);\n            stock.put(sku, have - qty);\n        }\n\n        long revenueCents() {\n            return log.stream().filter(e -> e instanceof Sold)\n                .map(e -> (Sold) e)\n                .mapToLong(s -> s.qty() * catalog.get(s.sku()).priceCents())\n                .sum();\n        }\n        Map<Integer, Integer> unitsByHour() {\n            return log.stream().filter(e -> e instanceof Sold).map(e -> (Sold) e)\n                .collect(Collectors.groupingBy(s -> s.at().getHour(), TreeMap::new, Collectors.summingInt(Sold::qty)));\n        }\n        Map<String, Integer> wasteByReason() {\n            return log.stream().filter(e -> e instanceof Wasted).map(e -> (Wasted) e)\n                .collect(Collectors.groupingBy(Wasted::reason, TreeMap::new, Collectors.summingInt(Wasted::qty)));\n        }\n        List<String> markdowns(LocalDate today) {\n            return catalog.values().stream()\n                .filter(p -> stock.get(p.sku()) > 0)\n                .filter(p -> ChronoUnit.DAYS.between(today, p.sellBy()) <= 2)\n                .map(p -> p.sku() + \" \" + p.name() + \" x\" + stock.get(p.sku()))\n                .toList();\n        }\n        void exportStock(Path out) throws IOException {\n            List<String> lines = new ArrayList<>();\n            lines.add(\"sku,qty\");\n            stock.forEach((k, v) -> lines.add(k + \",\" + v));\n            Files.write(out, lines);\n        }\n    }\n\n    static String money(long c) { return String.format(\"$%d.%02d\", c / 100, c % 100); }\n\n    // ---- tiny test harness ----\n    static int passed = 0, failed = 0;\n    static void check(String name, boolean ok) { if (ok) passed++; else { failed++; System.out.println(\"FAIL \" + name); } }\n\n    public static void main(String[] args) throws IOException {\n        LocalDate today = LocalDate.of(2026, 11, 29);\n        Store store = new Store();\n        store.addProduct(new Product(\"MLK-10\", \"Milk\", 389, today.plusDays(1)));\n        store.addProduct(new Product(\"BRD-20\", \"Bread\", 449, today.plusDays(3)));\n        store.addProduct(new Product(\"YGT-30\", \"Yogurt\", 129, today.plusDays(2)));\n        try {\n            store.addProduct(new Product(\"bad\", \"Nope\", 100, today));\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Rejected: \" + e.getMessage());\n        }\n\n        LocalDateTime t = today.atTime(9, 0);\n        List<Event> events = List.of(\n            new Received(\"MLK-10\", 20), new Received(\"BRD-20\", 10), new Received(\"YGT-30\", 24),\n            new Sold(\"MLK-10\", 3, t.plusMinutes(15)), new Sold(\"BRD-20\", 2, t.plusMinutes(50)),\n            new Sold(\"YGT-30\", 6, t.plusHours(1).plusMinutes(5)), new Wasted(\"YGT-30\", 4, \"damaged\"),\n            new Sold(\"MLK-10\", 25, t.plusHours(2)), new Sold(\"MLK-10\", 5, t.plusHours(2).plusMinutes(30)),\n            new Wasted(\"MLK-10\", 1, \"expired\"), new Wasted(\"YGT-30\", 2, \"damaged\"));\n        int rejected = 0;\n        for (Event e : events) {\n            try {\n                store.apply(e);\n            } catch (InsufficientStockException ex) {\n                rejected++;\n                System.out.println(\"Rejected: \" + ex.getMessage());\n            }\n        }\n\n        System.out.println(\"Stock: \" + store.stock);\n        System.out.println(\"Revenue: \" + money(store.revenueCents()));\n        System.out.println(\"Units by hour: \" + store.unitsByHour());\n        System.out.println(\"Waste: \" + store.wasteByReason());\n        System.out.println(\"Markdowns: \" + store.markdowns(today));\n\n        Path dir = Files.createTempDirectory(\"store\");\n        Path out = dir.resolve(\"stock.csv\");\n        store.exportStock(out);\n        List<String> exported = Files.readAllLines(out);\n        System.out.println(\"Exported \" + (exported.size() - 1) + \" rows on \" + DateTimeFormatter.ofPattern(\"EEE MMM d\").format(today));\n\n        check(\"one oversell rejected\", rejected == 1);\n        check(\"milk left\", store.stock.get(\"MLK-10\") == 11);\n        check(\"revenue\", store.revenueCents() == 8*389 + 2*449 + 6*129);\n        check(\"csv header\", exported.get(0).equals(\"sku,qty\"));\n        check(\"bread not marked down\", store.markdowns(today).stream().noneMatch(s -> s.startsWith(\"BRD\")));\n        System.out.println(\"Self-tests: \" + passed + \" passed, \" + failed + \" failed\");\n        Files.delete(out);\n        Files.delete(dir);\n    }\n}",
"deeper": "<p>Storing events and deriving stock and reports from them is <strong>event sourcing</strong>: the log is the source of truth, so you can rebuild state, audit every change and answer new questions later (\"waste by hour?\") without changing what you recorded. Banks and inventory systems use it for exactly those reasons.</p>\n<p>In a production version, each type would live in its own file in packages like <code>com.yourname.store.domain</code>, the self-tests would be JUnit tests under <code>src/test/java</code>, events would be persisted to a database, and the reports might run on virtual threads behind a web API (Spring Boot or Javalin).</p>\n<p>The <code>filter(e -&gt; e instanceof Sold).map(e -&gt; (Sold) e)</code> pairs could be written with <code>mapMulti</code> or a pattern-matching helper; the explicit version is clearer for now.</p>",
"terms": [
[
"event sourcing",
"Storing every change as an event and deriving current state from the log."
],
[
"capstone",
"A final project integrating a course's skills."
],
[
"audit trail",
"A record of who changed what and when."
]
],
"mistakes": [
"Logging an event that was rejected.",
"Using doubles for money.",
"Reports that depend on HashMap ordering."
],
"recap": [
"Records + sealed events model the domain.",
"Checked exceptions guard business rules.",
"Streams and collectors build reports.",
"java.time for dates; Files for export; tests for confidence."
],
"mac": "<p>Make it a real project on your Mac: install IntelliJ IDEA Community, create a Gradle or Maven project, move each type into its own file under a package, turn the self-tests into JUnit 5 tests, and run them with <code>./gradlew test</code> or <code>mvn test</code>. Then put it on GitHub: it's a portfolio piece.</p>",
"qs": [
{
"q": "What's the architecture called where current state is derived from a log of events?",
"w": "The log is the source of truth.",
"a": "event sourcing"
},
{
"q": "Why isn't a rejected sale added to the event log?",
"w": "Order of statements matters.",
"o": [
"apply throws before log.add runs",
"The log filters it later",
"Exceptions delete log entries"
],
"a": 0
},
{
"q": "What's 8 * 389 + 2 * 449 + 6 * 129?",
"w": "$47.84.",
"a": "4784"
},
{
"q": "Which type represents \"the day and time of a sale\" with no zone?",
"w": "Date plus time.",
"o": [
"LocalDateTime",
"LocalDate",
"Duration"
],
"a": 0
},
{
"q": "What would happen if you added a Returned record to the permits list?",
"w": "Exhaustiveness.",
"o": [
"apply's switch would fail to compile until it handles Returned",
"Nothing",
"A runtime error on startup"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Within the markdown window.",
"p": 1,
"c": "import java.time.*;\nimport java.time.temporal.ChronoUnit;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate today = LocalDate.of(2026, 11, 29);\n        System.out.println(ChronoUnit.DAYS.between(today, today.plusDays(2)) <= 2);\n    }\n}",
"a": "true"
}
],
"exOut": "stock 1, sold by hour {9=5, 11=4}"
}
],
"predict": [
{
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        LocalTime t = LocalTime.of(23, 30).plusMinutes(45);\n        System.out.println(t);\n    }\n}",
"o": [
"00:15",
"24:15",
"23:75"
],
"a": "00:15",
"why": "LocalTime wraps around midnight."
},
{
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2028, 2, 28).plusDays(1));\n    }\n}",
"o": [
"2028-02-29",
"2028-03-01"
],
"a": "2028-02-29",
"why": "2028 is a leap year."
},
{
"c": "import java.util.concurrent.atomic.*;\npublic class Main {\n    public static void main(String[] args) {\n        AtomicLong a = new AtomicLong(10);\n        a.addAndGet(5);\n        System.out.println(a.compareAndSet(15, 0) + \" \" + a.get());\n    }\n}",
"o": [
"true 0",
"false 15"
],
"a": "true 0",
"why": "The expected value matched."
},
{
"c": "import java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) {\n        Path p = Path.of(\"/store/reports/../data/stock.csv\").normalize();\n        System.out.println(p);\n    }\n}",
"o": [
"/store/data/stock.csv",
"/store/reports/data/stock.csv"
],
"a": "/store/data/stock.csv",
"why": ".. removes the previous element."
},
{
"c": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 4, 9, 16, 25};\n        System.out.println(Arrays.binarySearch(a, 16));\n    }\n}",
"o": [
"3",
"4"
],
"a": "3",
"why": "Zero-based index."
},
{
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Duration.ofSeconds(3725));\n    }\n}",
"o": [
"PT1H2M5S",
"1:02:05"
],
"a": "PT1H2M5S",
"why": "ISO-8601 duration format."
},
{
"c": "import java.util.concurrent.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (ExecutorService ex = Executors.newSingleThreadExecutor()) {\n            Future<String> f = ex.submit(() -> \"done\");\n            System.out.println(f.get() + \" \" + f.isDone());\n        }\n    }\n}",
"o": [
"done true",
"done false"
],
"a": "done true",
"why": "get waited for completion."
},
{
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        ZonedDateTime la = ZonedDateTime.of(2026, 11, 29, 21, 0, 0, 0, ZoneId.of(\"America/Los_Angeles\"));\n        System.out.println(la.withZoneSameInstant(ZoneId.of(\"UTC\")).toLocalDate());\n    }\n}",
"o": [
"2026-11-30",
"2026-11-29"
],
"a": "2026-11-30",
"why": "9 pm Pacific is 5 am the next day UTC."
},
{
"c": "import java.util.*;\npublic class Main {\n    static Map<Integer, Long> memo = new HashMap<>();\n    static long fib(int n) {\n        if (n < 2) return n;\n        Long c = memo.get(n);\n        if (c != null) return c;\n        long r = fib(n - 1) + fib(n - 2);\n        memo.put(n, r);\n        return r;\n    }\n    public static void main(String[] args) {\n        System.out.println(fib(10));\n    }\n}",
"o": [
"55",
"89"
],
"a": "55",
"why": "fib(10) = 55. (Recursive computeIfAbsent on a HashMap throws ConcurrentModificationException, which is why this uses get/put.)"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.time.Month.NOVEMBER.plus(3) + \" \" + java.time.DayOfWeek.SUNDAY.plus(1));\n    }\n}",
"o": [
"FEBRUARY MONDAY",
"JANUARY MONDAY"
],
"a": "FEBRUARY MONDAY",
"why": "Enums that wrap around."
}
],
"bugs": [
{
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate due = LocalDate.of(2026, 11, 29);\n        due.plusWeeks(2);\n        System.out.println(\"Due \" + due);\n    }\n}",
"o": "Due 2026-12-13",
"tip": "LocalDate is immutable; plusWeeks returns a new date that was thrown away.",
"fix": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate due = LocalDate.of(2026, 11, 29);\n        due = due.plusWeeks(2);\n        System.out.println(\"Due \" + due);\n    }\n}"
},
{
"c": "import java.time.*;\nimport java.time.format.DateTimeFormatter;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate d = LocalDate.of(2026, 12, 29);\n        System.out.println(DateTimeFormatter.ofPattern(\"YYYY-MM-dd\").format(d));\n    }\n}",
"o": "2026-12-29",
"tip": "YYYY is the week-based year (2027 for this date). Use yyyy.",
"fix": "import java.time.*;\nimport java.time.format.DateTimeFormatter;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate d = LocalDate.of(2026, 12, 29);\n        System.out.println(DateTimeFormatter.ofPattern(\"yyyy-MM-dd\").format(d));\n    }\n}"
},
{
"c": "import java.util.concurrent.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {\n            Future<Integer> answer = ex.submit(() -> 6 * 7);\n            System.out.println(answer);\n        }\n    }\n}",
"o": "42",
"tip": "Printing the Future shows the handle, not the value. Call get().",
"fix": "import java.util.concurrent.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {\n            Future<Integer> answer = ex.submit(() -> 6 * 7);\n            System.out.println(answer.get());\n        }\n    }\n}"
},
{
"c": "public class Main {\n    static int firstAtLeast(int[] a, int x) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = (lo + hi) / 2;\n            if (a[mid] < x) lo = mid;\n            else hi = mid;\n        }\n        return lo;\n    }\n    public static void main(String[] args) {\n        System.out.println(firstAtLeast(new int[]{1, 3, 5, 7}, 6));\n    }\n}",
"o": "3",
"tip": "lo = mid never advances past mid, so the loop can run forever. Use lo = mid + 1.",
"fix": "public class Main {\n    static int firstAtLeast(int[] a, int x) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = (lo + hi) >>> 1;\n            if (a[mid] < x) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n    public static void main(String[] args) {\n        System.out.println(firstAtLeast(new int[]{1, 3, 5, 7}, 6));\n    }\n}"
},
{
"c": "import java.io.IOException;\nimport java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path f = Files.createTempFile(\"log\", \".txt\");\n        Files.writeString(f, \"line 1\\n\");\n        Files.writeString(f, \"line 2\\n\");\n        System.out.print(Files.readString(f));\n        Files.delete(f);\n    }\n}",
"o": "line 1\nline 2",
"tip": "writeString overwrites by default. Append with StandardOpenOption.APPEND.",
"fix": "import java.io.IOException;\nimport java.nio.file.*;\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path f = Files.createTempFile(\"log\", \".txt\");\n        Files.writeString(f, \"line 1\\n\");\n        Files.writeString(f, \"line 2\\n\", StandardOpenOption.APPEND);\n        System.out.print(Files.readString(f));\n        Files.delete(f);\n    }\n}"
},
{
"c": "import java.util.*;\npublic class Main {\n    static boolean hasDuplicate(List<String> ids) {\n        List<String> seen = new ArrayList<>();\n        for (String id : ids) {\n            if (seen.contains(id)) return true;\n        }\n        return false;\n    }\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(List.of(\"A1\", \"B2\", \"A1\")) + \" \" + hasDuplicate(List.of(\"A1\", \"B2\")));\n    }\n}",
"o": "true false",
"tip": "Nothing is ever added to seen, and a List makes each check O(n). Use a HashSet and add as you go.",
"fix": "import java.util.*;\npublic class Main {\n    static boolean hasDuplicate(List<String> ids) {\n        Set<String> seen = new HashSet<>();\n        for (String id : ids) {\n            if (!seen.add(id)) return true;\n        }\n        return false;\n    }\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(List.of(\"A1\", \"B2\", \"A1\")) + \" \" + hasDuplicate(List.of(\"A1\", \"B2\")));\n    }\n}"
},
{
"c": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        LocalTime open = LocalTime.of(22, 0), close = LocalTime.of(2, 0);\n        Duration d = Duration.between(open, close);\n        System.out.println(d.toHours() + \" hours\");\n    }\n}",
"o": "4 hours",
"tip": "Across midnight, times alone give -20 hours. Use LocalDateTime with the next day for the close.",
"fix": "import java.time.*;\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate day = LocalDate.of(2026, 11, 29);\n        LocalDateTime open = day.atTime(22, 0), close = day.plusDays(1).atTime(2, 0);\n        Duration d = Duration.between(open, close);\n        System.out.println(d.toHours() + \" hours\");\n    }\n}"
},
{
"c": "import java.util.concurrent.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (ExecutorService ex = Executors.newFixedThreadPool(2)) {\n            Future<Integer> f = ex.submit(() -> Integer.parseInt(\"12x\"));\n            System.out.println(\"parsed \" + f.get());\n        } catch (ExecutionException e) {\n            System.out.println(\"failed: \" + e.getCause().getClass().getSimpleName());\n        }\n        System.out.println(\"parsed 12\");\n    }\n}",
"o": "failed: NumberFormatException",
"tip": "The extra println at the end always prints a misleading success line. Remove it.",
"fix": "import java.util.concurrent.*;\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (ExecutorService ex = Executors.newFixedThreadPool(2)) {\n            Future<Integer> f = ex.submit(() -> Integer.parseInt(\"12x\"));\n            System.out.println(\"parsed \" + f.get());\n        } catch (ExecutionException e) {\n            System.out.println(\"failed: \" + e.getCause().getClass().getSimpleName());\n        }\n    }\n}"
}
]
});
