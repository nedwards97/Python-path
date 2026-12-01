/* generated from course-src/php/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional PHP",
"blurb": "The habits and tools of working PHP developers: namespaces, Composer and PSR-4 autoloading, PSR coding standards and interfaces, automated tests in the PHPUnit style, dependency injection with test doubles, static analysis with PHPStan-style generics, and attributes with reflection, ending with a point-of-sale engine capstone.",
"lessons": [
{
"t": "Namespaces, Composer and autoloading",
"m": 14,
"b": "<p>Real projects have hundreds of classes in many files. <strong>Namespaces</strong> prevent name clashes, and <strong>Composer</strong> (PHP's package manager) loads classes automatically:</p>\n<pre><code>// src/Domain/Money.php\nnamespace Shop\\Domain;\n\nfinal readonly class Money { ... }\n\n// src/Checkout/Ticket.php\nnamespace Shop\\Checkout;\n\nuse Shop\\Domain\\Money;                 // import, then use the short name\nuse Shop\\Domain\\{Product, Sku};        // group import\nuse function Shop\\Support\\money_format_cents;</code></pre>\n<pre><code>// composer.json\n{\n    \"require\": { \"php\": \"&gt;=8.3\" },\n    \"require-dev\": { \"phpunit/phpunit\": \"^11\", \"phpstan/phpstan\": \"^2\" },\n    \"autoload\": { \"psr-4\": { \"Shop\\\\\": \"src/\" } },\n    \"autoload-dev\": { \"psr-4\": { \"Shop\\\\Tests\\\\\": \"tests/\" } }\n}</code></pre>\n<ul><li><strong>PSR-4</strong>: the namespace maps to a folder and the class name to a file: <code>Shop\\Checkout\\Ticket</code> lives in <code>src/Checkout/Ticket.php</code>.</li><li><code>composer install</code> downloads dependencies into <code>vendor/</code> (never edit or commit it); <code>composer.lock</code> pins exact versions (commit it for apps).</li><li>Your entry point does <code>require __DIR__ . '/vendor/autoload.php';</code> once; every class then loads on first use.</li><li>Under the hood, autoloading is <code>spl_autoload_register(fn($class) =&gt; ...)</code>, which the example implements by hand.</li><li><code>::class</code> gives a class's fully qualified name: <code>Money::class</code> is <code>\"Shop\\Domain\\Money\"</code>.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nnamespace Shop\\Domain {\n    final readonly class Money\n    {\n        public function __construct(public int $cents)\n        {\n        }\n\n        public function __toString(): string\n        {\n            return sprintf('$%d.%02d', intdiv($this->cents, 100), $this->cents % 100);\n        }\n    }\n\n    function sku(string $s): string\n    {\n        return strtoupper(trim($s));\n    }\n}\n\nnamespace Shop\\Checkout {\n    use Shop\\Domain\\Money;\n    use function Shop\\Domain\\sku;\n\n    final class Line\n    {\n        public function __construct(public string $sku, public Money $price)\n        {\n        }\n\n        public static function of(string $raw, int $cents): self\n        {\n            return new self(sku($raw), new Money($cents));\n        }\n    }\n}\n\nnamespace {\n    use Shop\\Checkout\\Line;\n    use Shop\\Domain\\Money;\n\n    $line = Line::of(' oats ', 349);\n    echo $line->sku, \" \", $line->price, \"\\n\";\n    echo Money::class, \" | \", Line::class, \" | \", get_class($line->price), \"\\n\";\n\n    function psr4Path(string $class, string $prefix, string $baseDir): ?string\n    {\n        if (!str_starts_with($class, $prefix)) {\n            return null;\n        }\n        $relative = substr($class, strlen($prefix));\n        return $baseDir . str_replace('\\\\', '/', $relative) . '.php';\n    }\n\n    echo psr4Path('Shop\\\\Checkout\\\\Ticket', 'Shop\\\\', 'src/'), \"\\n\";\n    var_dump(psr4Path('Vendor\\\\Thing', 'Shop\\\\', 'src/'));\n\n    spl_autoload_register(function (string $class): void {\n        echo \"(autoloader asked for $class)\\n\";\n    });\n    var_dump(class_exists('Shop\\\\Reports\\\\Daily'));\n}",
"task": "<p>Implement <code>function psr4Path(string $class, array $map): ?string</code> where <code>$map</code> is a composer-style <code>autoload.psr-4</code> array (prefix =&gt; directory). Choose the <strong>longest</strong> matching prefix, so <code>Shop\\Tests\\</code> beats <code>Shop\\</code>. Return null when nothing matches. Print the paths for <code>Shop\\Checkout\\Ticket</code>, <code>Shop\\Tests\\Checkout\\TicketTest</code> and <code>Acme\\Logger</code> (printing <code>no mapping</code>), using the map in the starter.</p>\n<pre><code>src/Checkout/Ticket.php\ntests/Checkout/TicketTest.php\nno mapping</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$map = ['Shop\\\\' => 'src/', 'Shop\\\\Tests\\\\' => 'tests/'];",
"ck": "assert(/function\\s+psr4Path\\s*\\(\\s*string\\s+\\$class\\s*,\\s*array\\s+\\$map\\s*\\)\\s*:\\s*\\?string/.test(code), \"Use the given signature.\");\nassert(out.trim() === \"src/Checkout/Ticket.php\\ntests/Checkout/TicketTest.php\\nno mapping\", \"Check the three lines.\");",
"h": "uksort($map, fn($a, $b) => strlen($b) <=> strlen($a)); foreach ($map as $prefix => $dir) { if (str_starts_with($class, $prefix)) { ... } }",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$map = ['Shop\\\\' => 'src/', 'Shop\\\\Tests\\\\' => 'tests/'];\n\nfunction psr4Path(string $class, array $map): ?string\n{\n    uksort($map, fn($a, $b) => strlen($b) <=> strlen($a));\n    foreach ($map as $prefix => $dir) {\n        if (str_starts_with($class, $prefix)) {\n            return $dir . str_replace('\\\\', '/', substr($class, strlen($prefix))) . '.php';\n        }\n    }\n    return null;\n}\n\nforeach (['Shop\\\\Checkout\\\\Ticket', 'Shop\\\\Tests\\\\Checkout\\\\TicketTest', 'Acme\\\\Logger'] as $class) {\n    echo psr4Path($class, $map) ?? 'no mapping', \"\\n\";\n}",
"deeper": "<p>Before Composer (2012), PHP projects bundled libraries by hand or used PEAR, and every framework had its own loading conventions. Composer plus PSR-4 is why any modern PHP package works with any other, and Packagist hosts over 400,000 of them.</p>\n<p>Semantic versioning constraints: <code>^11.2</code> means \"at least 11.2, below 12.0\" (no breaking changes). The tilde is subtler: <code>~11.2</code> also means below 12.0, but <code>~11.2.3</code> means below 11.3.0. Prefer <code>^</code>, the clear default. Run <code>composer outdated</code> and <code>composer audit</code> (known security advisories) regularly.</p>",
"terms": [
[
"namespace",
"A prefix grouping related names, like Shop\\Checkout."
],
[
"Composer",
"PHP's dependency manager and autoloader generator."
],
[
"PSR-4",
"The standard mapping namespaces to directories."
],
[
"autoloading",
"Loading a class file automatically on first use."
],
[
"composer.lock",
"The file pinning exact installed versions."
]
],
"mistakes": [
"require_once chains instead of autoloading.",
"Editing files in vendor/.",
"Namespaces that don't match the folder layout."
],
"recap": [
"namespace + use.",
"composer.json with psr-4 autoload.",
"require vendor/autoload.php once.",
"::class for names."
],
"qs": [
{
"q": "What's printed?",
"w": "The fully qualified name.",
"p": 1,
"c": "<?php\nnamespace App\\Models;\nclass User {}\necho User::class, \"\\n\";",
"a": "App\\Models\\User"
},
{
"q": "Under PSR-4 with \"Shop\\\\\" => \"src/\", where does Shop\\Domain\\Money live?",
"w": "The prefix maps to src/.",
"o": [
"src/Domain/Money.php",
"src/Shop/Domain/Money.php",
"Domain/Money.php"
],
"a": 0
},
{
"q": "Should you commit the vendor/ directory?",
"w": "It's generated.",
"o": [
"No, commit composer.json and composer.lock; vendor is rebuilt by composer install",
"Yes, always"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Function imports need use function.",
"p": 1,
"c": "<?php\nnamespace A { function f(): string { return \"A\"; } }\nnamespace B { use function A\\f; echo f(), \"\\n\"; }",
"a": "A"
},
{
"q": "Which file pins the exact versions of installed packages?",
"w": "Commit it for applications.",
"a": "composer.lock"
},
{
"q": "What does the constraint ^11.2 allow?",
"w": "Caret: compatible releases.",
"o": [
"11.2 up to (not including) 12.0",
"Exactly 11.2",
"Any version from 11.2 upward, including 12"
],
"a": 0
}
],
"exOut": "OATS $3.49\nShop\\Domain\\Money | Shop\\Checkout\\Line | Shop\\Domain\\Money\nsrc/Checkout/Ticket.php\nNULL\n(autoloader asked for Shop\\Reports\\Daily)\nbool(false)"
},
{
"t": "Coding standards and PSR interfaces",
"m": 12,
"b": "<p>The PHP Framework Interop Group (PHP-FIG) publishes <strong>PSRs</strong> (PHP Standards Recommendations) so code and libraries fit together:</p>\n<table><tr><th>PSR</th><th>Covers</th></tr>\n<tr><td>PSR-1, PSR-12 / PER Coding Style</td><td>formatting: 4-space indents, braces on new lines for classes and methods, one class per file, StudlyCase classes, camelCase methods</td></tr><tr><td>PSR-3</td><td><code>LoggerInterface</code>: <code>$logger-&gt;warning('Low stock {sku}', ['sku' =&gt; 'TEA'])</code></td></tr><tr><td>PSR-4</td><td>autoloading</td></tr><tr><td>PSR-7, 15, 17</td><td>HTTP messages, middleware, factories</td></tr><tr><td>PSR-11</td><td>container interface (<code>get</code>, <code>has</code>)</td></tr><tr><td>PSR-14</td><td>event dispatcher</td></tr><tr><td>PSR-20</td><td>clock (<code>now(): DateTimeImmutable</code>)</td></tr></table>\n<ul><li>Don't format by hand: <strong>PHP-CS-Fixer</strong> or <strong>PHP_CodeSniffer</strong> (<code>phpcs</code>/<code>phpcbf</code>) apply the standard automatically, in your editor and in CI.</li><li>Depending on PSR interfaces (<code>Psr\\Log\\LoggerInterface</code>) rather than a library's classes means you can swap Monolog for something else without touching your code.</li><li>PSR-3 messages use <code>{placeholders}</code> filled from the context array; never interpolate user data into the message itself.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\ninterface LoggerInterface\n{\n    public function log(string $level, string $message, array $context = []): void;\n}\n\nabstract class AbstractLogger implements LoggerInterface\n{\n    public function info(string $message, array $context = []): void\n    {\n        $this->log('info', $message, $context);\n    }\n\n    public function warning(string $message, array $context = []): void\n    {\n        $this->log('warning', $message, $context);\n    }\n}\n\nfinal class MemoryLogger extends AbstractLogger\n{\n    public array $lines = [];\n\n    public function log(string $level, string $message, array $context = []): void\n    {\n        $replace = [];\n        foreach ($context as $key => $value) {\n            $replace['{' . $key . '}'] = is_scalar($value) || $value instanceof Stringable ? (string) $value : get_debug_type($value);\n        }\n        $this->lines[] = strtoupper($level) . ' ' . strtr($message, $replace);\n    }\n}\n\nfinal class Restocker\n{\n    public function __construct(private LoggerInterface $logger)\n    {\n    }\n\n    public function check(array $stock, int $reorderAt): void\n    {\n        foreach ($stock as $sku => $qty) {\n            if ($qty < $reorderAt) {\n                $this->logger->log('warning', 'Low stock {sku}: {qty} left', ['sku' => $sku, 'qty' => $qty]);\n            }\n        }\n    }\n}\n\n$logger = new MemoryLogger();\n(new Restocker($logger))->check(['OATS' => 14, 'TEA' => 2, 'MILK' => 3], 5);\n$logger->info('Check finished for {store}', ['store' => 'Downtown', 'extra' => [1, 2]]);\necho implode(\"\\n\", $logger->lines), \"\\n\";",
"task": "<p>Write a PSR-20-style <code>interface ClockInterface { public function now(): DateTimeImmutable; }</code>, a <code>FrozenClock</code> implementing it (constructed with a fixed time), and a <code>ShiftTimer</code> class that takes a ClockInterface and a start time and reports <code>elapsed(): string</code> as <code>\"H:MM\"</code>. With a frozen clock at <code>2026-11-30 14:05</code> UTC and a start of <code>09:30</code>, print <code>elapsed 4:35</code>. Format the code in PSR-12 style (the check looks for a brace on its own line after the class declaration).</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/interface\\s+ClockInterface/.test(code) && /implements\\s+ClockInterface/.test(code), \"Implement ClockInterface.\");\nassert(/class\\s+ShiftTimer\\s*\\n\\{/.test(code), \"PSR-12: put the class brace on its own line.\");\nassert(/ClockInterface\\s+\\$clock/.test(code), \"Inject the clock.\");\nassert(out.trim() === \"elapsed 4:35\", \"Print elapsed 4:35.\");",
"h": "$d = $this->start->diff($this->clock->now()); return sprintf('%d:%02d', $d->h + $d->days * 24, $d->i);",
"s": "<?php\n\ndeclare(strict_types=1);\n\ninterface ClockInterface\n{\n    public function now(): DateTimeImmutable;\n}\n\nfinal class FrozenClock implements ClockInterface\n{\n    public function __construct(private DateTimeImmutable $at)\n    {\n    }\n\n    public function now(): DateTimeImmutable\n    {\n        return $this->at;\n    }\n}\n\nfinal class ShiftTimer\n{\n    public function __construct(private ClockInterface $clock, private DateTimeImmutable $start)\n    {\n    }\n\n    public function elapsed(): string\n    {\n        $d = $this->start->diff($this->clock->now());\n        return sprintf('%d:%02d', $d->days * 24 + $d->h, $d->i);\n    }\n}\n\n$utc = new DateTimeZone('UTC');\n$clock = new FrozenClock(new DateTimeImmutable('2026-11-30 14:05', $utc));\n$timer = new ShiftTimer($clock, new DateTimeImmutable('2026-11-30 09:30', $utc));\necho \"elapsed \", $timer->elapsed(), \"\\n\";",
"deeper": "<p>Real projects install the interfaces from Packagist (<code>composer require psr/log psr/clock</code>) instead of redeclaring them; this lesson writes them out because the runner has no Composer. Monolog implements PSR-3, Symfony's Clock component implements PSR-20, and a frozen clock in tests makes time-dependent code fully deterministic.</p>\n<p>Coding standards aren't about taste: consistent formatting makes diffs show only real changes, which makes code review faster and merge conflicts rarer.</p>",
"terms": [
[
"PSR",
"A PHP Standards Recommendation from PHP-FIG."
],
[
"PSR-12 / PER",
"The common PHP coding style."
],
[
"PSR-3",
"The logger interface with {placeholder} context."
],
[
"PSR-20",
"The clock interface."
]
],
"mistakes": [
"Hand-formatting instead of running a fixer.",
"Interpolating user data into log messages.",
"Depending on concrete logger classes."
],
"recap": [
"PHP-FIG PSRs for interop.",
"Format with PHP-CS-Fixer / phpcs.",
"Type against PSR interfaces.",
"Inject clocks and loggers."
],
"qs": [
{
"q": "Which PSR defines the logger interface?",
"w": "LoggerInterface.",
"o": [
"PSR-3",
"PSR-4",
"PSR-12"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Placeholder interpolation.",
"p": 1,
"c": "<?php\necho strtr('Low stock {sku}', ['{sku}' => 'TEA']), \"\\n\";",
"a": "Low stock TEA"
},
{
"q": "Where does PSR-12 put the opening brace of a class?",
"w": "Methods too; control structures keep it on the same line.",
"o": [
"On its own line after the declaration",
"On the same line",
"Either"
],
"a": 0
},
{
"q": "Which tool automatically reformats code to a standard?",
"w": "Or phpcbf.",
"o": [
"PHP-CS-Fixer",
"Composer",
"Xdebug"
],
"a": 0
},
{
"q": "Why depend on Psr\\Log\\LoggerInterface instead of a specific logger class?",
"w": "Interop.",
"o": [
"Any PSR-3 logger can be swapped in without code changes",
"It's faster",
"Concrete classes can't be injected"
],
"a": 0
},
{
"q": "Which PSR is the clock interface?",
"w": "now(): DateTimeImmutable.",
"a": "PSR-20"
}
],
"exOut": "WARNING Low stock TEA: 2 left\nWARNING Low stock MILK: 3 left\nINFO Check finished for Downtown"
},
{
"t": "Automated tests",
"m": 14,
"b": "<p><strong>PHPUnit</strong> is PHP's standard test framework (Pest is a popular alternative built on it). A test class extends <code>TestCase</code>; each public <code>test*</code> method (or one marked <code>#[Test]</code>) is one test:</p>\n<pre><code>use PHPUnit\\Framework\\TestCase;\nuse PHPUnit\\Framework\\Attributes\\DataProvider;\n\nfinal class TicketTest extends TestCase\n{\n    public function testSave10TakesTenPercentRoundedHalfUp(): void\n    {\n        $ticket = new Ticket();\n        $ticket-&gt;add(new Line('OATS', 2, 349));\n        $ticket-&gt;applyCoupon('SAVE10');\n        self::assertSame(70, $ticket-&gt;discount());\n    }\n\n    #[DataProvider('quantities')]\n    public function testRejectsBadQuantities(int $qty): void\n    {\n        $this-&gt;expectException(InvalidArgumentException::class);\n        new Line('OATS', $qty, 349);\n    }\n\n    public static function quantities(): array { return [[0], [100], [-1]]; }\n}\n// vendor/bin/phpunit   →   ...   OK (4 tests, 4 assertions)</code></pre>\n<ul><li><code>assertSame</code> (strict ===) is almost always right; <code>assertEquals</code> uses loose comparison.</li><li>Arrange, act, assert: set up, do one thing, check the result. Name tests after the behaviour.</li><li>Data providers run one test over many inputs (Go's table-driven tests).</li><li>The runner here has no Composer, so the example builds a 40-line PHPUnit look-alike with reflection, which shows how the real one works.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfinal class AssertionFailed extends Exception\n{\n}\n\nabstract class TestCase\n{\n    protected static function assertSame(mixed $expected, mixed $actual): void\n    {\n        if ($expected !== $actual) {\n            throw new AssertionFailed('expected ' . var_export($expected, true) . ', got ' . var_export($actual, true));\n        }\n    }\n\n    protected static function assertThrows(string $class, callable $fn): void\n    {\n        try {\n            $fn();\n        } catch (Throwable $e) {\n            if ($e instanceof $class) {\n                return;\n            }\n            throw new AssertionFailed(\"expected $class, got \" . get_class($e));\n        }\n        throw new AssertionFailed(\"expected $class, nothing thrown\");\n    }\n\n    public static function run(): string\n    {\n        $results = [];\n        $failures = [];\n        foreach (get_class_methods(static::class) as $method) {\n            if (!str_starts_with($method, 'test')) {\n                continue;\n            }\n            try {\n                (new static())->$method();\n                $results[] = '.';\n            } catch (AssertionFailed $e) {\n                $results[] = 'F';\n                $failures[] = \"$method: \" . $e->getMessage();\n            }\n        }\n        $summary = implode('', $results) . \"\\n\" . implode(\"\\n\", $failures);\n        return rtrim($summary) . \"\\n\" . ($failures === [] ? 'OK' : 'FAILURES') . ' (' . count($results) . ' tests)';\n    }\n}\n\nfunction save10(int $subtotal): int\n{\n    return intdiv($subtotal * 10 + 50, 100);\n}\n\nfinal class CouponTest extends TestCase\n{\n    public function testSave10RoundsHalfUp(): void\n    {\n        self::assertSame(169, save10(1686));\n    }\n\n    public function testSave10OfZeroIsZero(): void\n    {\n        self::assertSame(0, save10(0));\n    }\n\n    public function testDeliberatelyWrongExpectation(): void\n    {\n        self::assertSame(170, save10(1686));\n    }\n\n    public function testIntdivByZeroThrows(): void\n    {\n        self::assertThrows(DivisionByZeroError::class, fn() => intdiv(1, 0));\n    }\n}\n\necho CouponTest::run(), \"\\n\";",
"task": "<p>Using the mini TestCase from the example (copy it), write <code>function apportion(int $discount, int $part, int $whole): int</code> returning the discount share for a part of the subtotal, rounded half up (<code>intdiv($discount * $part + intdiv($whole, 2), $whole)</code>), and a <code>ApportionTest</code> class with four passing tests: the capstone's ticket-1 case (<code>apportion(169, 599, 1686)</code> is 60), the whole amount (<code>apportion(500, 3396, 3396)</code> is 500), a zero part (0), and that a zero whole throws <code>DivisionByZeroError</code>. Print the run result: <code>....</code>, then <code>OK (4 tests)</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/class\\s+ApportionTest\\s+extends\\s+TestCase/.test(code), \"Write ApportionTest extending TestCase.\");\nassert((code.match(/public\\s+function\\s+test\\w+/g) || []).length >= 4, \"Write four test methods.\");\nassert(out.trim() === \"....\\nOK (4 tests)\", \"All four tests should pass.\");",
"h": "public function testZeroWholeThrows(): void { self::assertThrows(DivisionByZeroError::class, fn() => apportion(100, 1, 0)); }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfinal class AssertionFailed extends Exception\n{\n}\n\nabstract class TestCase\n{\n    protected static function assertSame(mixed $expected, mixed $actual): void\n    {\n        if ($expected !== $actual) {\n            throw new AssertionFailed('expected ' . var_export($expected, true) . ', got ' . var_export($actual, true));\n        }\n    }\n\n    protected static function assertThrows(string $class, callable $fn): void\n    {\n        try {\n            $fn();\n        } catch (Throwable $e) {\n            if ($e instanceof $class) {\n                return;\n            }\n            throw new AssertionFailed(\"expected $class, got \" . get_class($e));\n        }\n        throw new AssertionFailed(\"expected $class, nothing thrown\");\n    }\n\n    public static function run(): string\n    {\n        $results = [];\n        $failures = [];\n        foreach (get_class_methods(static::class) as $method) {\n            if (!str_starts_with($method, 'test')) {\n                continue;\n            }\n            try {\n                (new static())->$method();\n                $results[] = '.';\n            } catch (AssertionFailed $e) {\n                $results[] = 'F';\n                $failures[] = \"$method: \" . $e->getMessage();\n            }\n        }\n        $summary = implode('', $results) . \"\\n\" . implode(\"\\n\", $failures);\n        return rtrim($summary) . \"\\n\" . ($failures === [] ? 'OK' : 'FAILURES') . ' (' . count($results) . ' tests)';\n    }\n}\n\nfunction apportion(int $discount, int $part, int $whole): int\n{\n    return intdiv($discount * $part + intdiv($whole, 2), $whole);\n}\n\nfinal class ApportionTest extends TestCase\n{\n    public function testTicketOneCase(): void\n    {\n        self::assertSame(60, apportion(169, 599, 1686));\n    }\n\n    public function testWholeAmount(): void\n    {\n        self::assertSame(500, apportion(500, 3396, 3396));\n    }\n\n    public function testZeroPart(): void\n    {\n        self::assertSame(0, apportion(169, 0, 1686));\n    }\n\n    public function testZeroWholeThrows(): void\n    {\n        self::assertThrows(DivisionByZeroError::class, fn() => apportion(100, 1, 0));\n    }\n}\n\necho ApportionTest::run(), \"\\n\";",
"deeper": "<p>On your Mac the real thing is three commands: <code>composer require --dev phpunit/phpunit</code>, write <code>tests/ApportionTest.php</code> extending <code>PHPUnit\\Framework\\TestCase</code> with the same methods, and run <code>vendor/bin/phpunit tests</code>. Add <code>--coverage-text</code> (with Xdebug or PCOV installed) to see which lines your tests never execute.</p>\n<p>The deliberately failing test in the example shows the value of a precise message: \"expected 170, got 169\" points straight at a rounding question.</p>",
"terms": [
[
"PHPUnit",
"The standard PHP testing framework."
],
[
"assertion",
"A check that fails the test when false."
],
[
"data provider",
"A method supplying several input sets to one test."
],
[
"arrange-act-assert",
"The setup, action, check structure of a test."
],
[
"code coverage",
"Which lines tests execute."
]
],
"mistakes": [
"assertEquals where assertSame is meant.",
"Tests that test several behaviours at once.",
"Tests depending on the current time or each other's order."
],
"recap": [
"TestCase, test methods, assertions.",
"assertSame by default.",
"expectException / data providers.",
"vendor/bin/phpunit."
],
"qs": [
{
"q": "Why prefer assertSame over assertEquals?",
"w": "Strictness catches type bugs.",
"o": [
"assertSame compares strictly (===), so \"1\" doesn't equal 1",
"It's faster",
"assertEquals is deprecated"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Only test* methods.",
"p": 1,
"c": "<?php\nclass T { public function testA() {} public function helper() {} public function testB() {} }\necho count(array_filter(get_class_methods('T'), fn($m) => str_starts_with($m, 'test'))), \"\\n\";",
"a": "2"
},
{
"q": "What does a data provider do?",
"w": "Table-driven testing.",
"o": [
"Runs one test method with several sets of inputs",
"Mocks the database",
"Measures coverage"
],
"a": 0
},
{
"q": "What's printed?",
"w": "var_export shows types, useful in failure messages.",
"p": 1,
"c": "<?php\necho var_export(1.0, true), \" \", var_export(\"1\", true), \"\\n\";",
"a": "1.0 '1'"
},
{
"q": "Which command runs PHPUnit in a Composer project?",
"w": "Installed as a dev dependency.",
"o": [
"vendor/bin/phpunit",
"php test",
"composer phpunit-run"
],
"a": 0
},
{
"q": "What are the three parts of a well-structured test?",
"w": "One behaviour per test.",
"o": [
"Arrange, act, assert",
"Setup, teardown, report",
"Mock, stub, spy"
],
"a": 0
}
],
"exOut": "..F.\ntestDeliberatelyWrongExpectation: expected 170, got 169\nFAILURES (4 tests)"
},
{
"t": "Dependency injection and test doubles",
"m": 14,
"b": "<p>Code that creates its own collaborators (<code>new SmtpMailer()</code>, <code>new DateTimeImmutable()</code>) is hard to test. <strong>Dependency injection</strong> passes them in, usually through the constructor, typed as interfaces:</p>\n<pre><code>final class ReceiptService\n{\n    public function __construct(\n        private Mailer $mailer,          // interface\n        private ClockInterface $clock,   // interface\n    ) {}\n}\n\n// production:  new ReceiptService(new SmtpMailer($config), new SystemClock())\n// test:        new ReceiptService($spy = new SpyMailer(), new FrozenClock($noon))</code></pre>\n<table><tr><th>Double</th><th>Purpose</th></tr>\n<tr><td>Stub</td><td>returns canned answers</td></tr><tr><td>Fake</td><td>a working lightweight implementation (in-memory repository)</td></tr><tr><td>Spy</td><td>records calls so the test can check them</td></tr><tr><td>Mock</td><td>pre-programmed expectations (PHPUnit's <code>createMock</code>)</td></tr></table>\n<ul><li>A <strong>container</strong> (PSR-11) builds the object graph for you in larger apps: Symfony and Laravel auto-wire constructor parameters by type.</li><li>Prefer hand-written fakes for your own interfaces; they're clearer than mock expectations and survive refactoring.</li><li>Don't inject everything: value objects and pure functions don't need doubles.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\ninterface Mailer\n{\n    public function send(string $to, string $subject, string $body): void;\n}\n\ninterface ClockInterface\n{\n    public function now(): DateTimeImmutable;\n}\n\nfinal class SpyMailer implements Mailer\n{\n    public array $sent = [];\n\n    public function send(string $to, string $subject, string $body): void\n    {\n        $this->sent[] = compact('to', 'subject', 'body');\n    }\n}\n\nfinal class FrozenClock implements ClockInterface\n{\n    public function __construct(private DateTimeImmutable $at)\n    {\n    }\n\n    public function now(): DateTimeImmutable\n    {\n        return $this->at;\n    }\n}\n\nfinal class ReceiptService\n{\n    public function __construct(private Mailer $mailer, private ClockInterface $clock)\n    {\n    }\n\n    public function email(string $to, string $orderId, int $cents): void\n    {\n        $when = $this->clock->now()->format('M j, g:i a');\n        $this->mailer->send($to, \"Receipt $orderId\", sprintf('Paid $%d.%02d on %s', intdiv($cents, 100), $cents % 100, $when));\n    }\n}\n\nfinal class Container\n{\n    private array $factories = [];\n    private array $instances = [];\n\n    public function set(string $id, callable $factory): void\n    {\n        $this->factories[$id] = $factory;\n    }\n\n    public function get(string $id): object\n    {\n        return $this->instances[$id] ??= ($this->factories[$id])($this);\n    }\n}\n\n$c = new Container();\n$c->set(Mailer::class, fn() => new SpyMailer());\n$c->set(ClockInterface::class, fn() => new FrozenClock(new DateTimeImmutable('2026-11-30 12:15', new DateTimeZone('UTC'))));\n$c->set(ReceiptService::class, fn(Container $c) => new ReceiptService($c->get(Mailer::class), $c->get(ClockInterface::class)));\n\n$c->get(ReceiptService::class)->email('nigel@example.com', 'ord-7', 1556);\n$spy = $c->get(Mailer::class);\necho count($spy->sent), \" sent: \", json_encode($spy->sent[0]), \"\\n\";\nvar_dump($c->get(Mailer::class) === $spy);",
"task": "<p>Define <code>interface OrderRepository { public function find(string $id): ?array; public function save(array $order): void; }</code>, an <code>InMemoryOrderRepository</code> fake, and a <code>RefundService</code> that takes the repository and a <code>Mailer</code> (use the spy from the example). <code>refund(string $id): string</code> returns <code>\"no such order\"</code> for unknown IDs, <code>\"already refunded\"</code> when status is refunded, and otherwise saves the order with status <code>refunded</code>, emails the customer subject <code>\"Refund ord-1\"</code>, and returns <code>\"refunded $11.48\"</code>. Seed ord-1 (customer nigel@example.com, 1148 cents, status paid); call refund on ord-1 twice and ord-9 once, then print the repository's ord-1 status and the spy's count and first subject.</p>\n<pre><code>refunded $11.48\nalready refunded\nno such order\nstatus refunded, emails 1, subject Refund ord-1</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\ninterface Mailer\n{\n    public function send(string $to, string $subject, string $body): void;\n}\n\nfinal class SpyMailer implements Mailer\n{\n    public array $sent = [];\n\n    public function send(string $to, string $subject, string $body): void\n    {\n        $this->sent[] = compact('to', 'subject', 'body');\n    }\n}",
"ck": "assert(/interface\\s+OrderRepository/.test(code) && /implements\\s+OrderRepository/.test(code), \"Define and implement OrderRepository.\");\nassert(/__construct\\(\\s*private\\s+OrderRepository\\s+\\$\\w+\\s*,\\s*private\\s+Mailer/.test(code), \"Inject the repository and mailer through the constructor.\");\nassert(out.trim() === \"refunded $11.48\\nalready refunded\\nno such order\\nstatus refunded, emails 1, subject Refund ord-1\", \"Check the four lines.\");",
"h": "$order['status'] = 'refunded'; $this->orders->save($order); $this->mailer->send($order['customer'], \"Refund $id\", \"...\");",
"s": "<?php\n\ndeclare(strict_types=1);\n\ninterface Mailer\n{\n    public function send(string $to, string $subject, string $body): void;\n}\n\nfinal class SpyMailer implements Mailer\n{\n    public array $sent = [];\n\n    public function send(string $to, string $subject, string $body): void\n    {\n        $this->sent[] = compact('to', 'subject', 'body');\n    }\n}\n\ninterface OrderRepository\n{\n    public function find(string $id): ?array;\n    public function save(array $order): void;\n}\n\nfinal class InMemoryOrderRepository implements OrderRepository\n{\n    private array $orders = [];\n\n    public function find(string $id): ?array\n    {\n        return $this->orders[$id] ?? null;\n    }\n\n    public function save(array $order): void\n    {\n        $this->orders[$order['id']] = $order;\n    }\n}\n\nfinal class RefundService\n{\n    public function __construct(private OrderRepository $orders, private Mailer $mailer)\n    {\n    }\n\n    public function refund(string $id): string\n    {\n        $order = $this->orders->find($id);\n        if ($order === null) {\n            return \"no such order\";\n        }\n        if ($order['status'] === 'refunded') {\n            return \"already refunded\";\n        }\n        $order['status'] = 'refunded';\n        $this->orders->save($order);\n        $amount = sprintf('$%d.%02d', intdiv($order['cents'], 100), $order['cents'] % 100);\n        $this->mailer->send($order['customer'], \"Refund $id\", \"We refunded $amount.\");\n        return \"refunded $amount\";\n    }\n}\n\n$repo = new InMemoryOrderRepository();\n$repo->save(['id' => 'ord-1', 'customer' => 'nigel@example.com', 'cents' => 1148, 'status' => 'paid']);\n$spy = new SpyMailer();\n$service = new RefundService($repo, $spy);\necho $service->refund('ord-1'), \"\\n\";\necho $service->refund('ord-1'), \"\\n\";\necho $service->refund('ord-9'), \"\\n\";\necho \"status \", $repo->find('ord-1')['status'], \", emails \", count($spy->sent), \", subject \", $spy->sent[0]['subject'], \"\\n\";",
"deeper": "<p>Swap <code>InMemoryOrderRepository</code> for a <code>PdoOrderRepository</code> (Level 5) and <code>SpyMailer</code> for a real SMTP mailer, and <code>RefundService</code> doesn't change at all. That's the payoff: business logic tested in milliseconds without a database or mail server, and infrastructure tested separately.</p>\n<p>The container in the example is a toy, but it shows the two jobs of real ones: knowing how to build each service, and sharing one instance (<code>??=</code> caches it).</p>",
"terms": [
[
"dependency injection",
"Supplying an object's collaborators from outside."
],
[
"test double",
"A stand-in for a real dependency in tests."
],
[
"fake",
"A simple working implementation for tests."
],
[
"spy",
"A double that records how it was called."
],
[
"container",
"An object that builds and shares services (PSR-11)."
]
],
"mistakes": [
"new-ing infrastructure inside business classes.",
"Injecting concrete classes instead of interfaces.",
"Over-mocking value objects."
],
"recap": [
"Constructor injection of interfaces.",
"Fakes and spies for tests.",
"Containers wire the graph.",
"Business logic free of infrastructure."
],
"qs": [
{
"q": "What is dependency injection?",
"w": "Usually via the constructor.",
"o": [
"Passing an object's collaborators in from outside rather than creating them inside",
"Injecting SQL into queries",
"Loading classes automatically"
],
"a": 0
},
{
"q": "Which double records the calls made to it so a test can inspect them?",
"w": "Spies record.",
"o": [
"A spy",
"A stub",
"A fake"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Cached shared instance.",
"p": 1,
"c": "<?php\n$cache = [];\n$get = function (string $k) use (&$cache) { return $cache[$k] ??= new stdClass(); };\nvar_dump($get('a') === $get('a'));",
"a": "bool(true)"
},
{
"q": "What's printed?",
"w": "An anonymous class implementing an interface: a quick stub.",
"p": 1,
"c": "<?php\ninterface Clock { public function now(): string; }\n$fixed = new class implements Clock { public function now(): string { return \"12:00\"; } };\necho $fixed->now(), \"\\n\";",
"a": "12:00"
},
{
"q": "Which PSR defines the container interface?",
"w": "get() and has().",
"a": "PSR-11"
},
{
"q": "Why inject a clock instead of calling new DateTimeImmutable() inside a class?",
"w": "Deterministic tests.",
"o": [
"Tests can freeze time and get deterministic results",
"It's faster",
"DateTimeImmutable can't be created inside classes"
],
"a": 0
}
],
"exOut": "1 sent: {\"to\":\"nigel@example.com\",\"subject\":\"Receipt ord-7\",\"body\":\"Paid $15.56 on Nov 30, 12:15 pm\"}\nbool(true)"
},
{
"t": "Static analysis and generics in docblocks",
"m": 14,
"b": "<p>PHP checks types at run time, only on the lines that actually run. <strong>Static analysers</strong> (PHPStan, Psalm) read your code without running it and find bugs on every path: calling methods on possibly-null values, wrong argument types, dead code, missing returns.</p>\n<pre><code>composer require --dev phpstan/phpstan\nvendor/bin/phpstan analyse src --level 8     # levels 0 (lenient) to 10 (strictest)</code></pre>\n<p>Docblock types express what PHP's syntax can't, especially <strong>generics</strong>:</p>\n<pre><code>/** @template T */\nfinal class TypedList implements IteratorAggregate, Countable\n{\n    /** @var list&lt;T&gt; */\n    private array $items = [];\n\n    /** @param T $item */\n    public function add(mixed $item): void { ... }\n\n    /** @return T|null */\n    public function first(): mixed { ... }\n}\n\n/** @var TypedList&lt;Money&gt; $prices */\n/** @param array{sku: string, qty: int} $line */      // array shape\n/** @return non-empty-list&lt;string&gt; */\n/** @param positive-int $qty */</code></pre>\n<ul><li>Adopt gradually: start at a low level with a <strong>baseline</strong> file listing existing errors, and raise the level as you fix them.</li><li>Run the analyser in CI on every pull request, alongside tests and the code style fixer.</li><li>Rector automates upgrades (e.g. adding types, moving to newer PHP syntax).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n/**\n * @template T of object\n * @implements IteratorAggregate<int, T>\n */\nfinal class TypedList implements IteratorAggregate, Countable\n{\n    /** @var list<T> */\n    private array $items = [];\n\n    /** @param class-string<T> $type */\n    public function __construct(private string $type)\n    {\n    }\n\n    /** @param T $item */\n    public function add(object $item): void\n    {\n        if (!$item instanceof $this->type) {\n            throw new InvalidArgumentException(\"expected {$this->type}, got \" . get_debug_type($item));\n        }\n        $this->items[] = $item;\n    }\n\n    /** @return T|null */\n    public function first(): ?object\n    {\n        return $this->items[0] ?? null;\n    }\n\n    /**\n     * @template R\n     * @param callable(T): R $fn\n     * @return list<R>\n     */\n    public function map(callable $fn): array\n    {\n        return array_map($fn, $this->items);\n    }\n\n    public function getIterator(): ArrayIterator\n    {\n        return new ArrayIterator($this->items);\n    }\n\n    public function count(): int\n    {\n        return count($this->items);\n    }\n}\n\nfinal readonly class Money\n{\n    public function __construct(public int $cents)\n    {\n    }\n}\n\n/** @var TypedList<Money> $prices */\n$prices = new TypedList(Money::class);\n$prices->add(new Money(349));\n$prices->add(new Money(450));\necho count($prices), \" prices, first \", $prices->first()?->cents, \", doubled \", implode(\",\", $prices->map(fn(Money $m) => $m->cents * 2)), \"\\n\";\ntry {\n    $prices->add(new DateTimeImmutable('2026-11-30'));\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage(), \"\\n\";\n}\n\n/**\n * @param array{sku: string, qty: positive-int} $line\n */\nfunction describeLine(array $line): string\n{\n    return \"{$line['qty']} x {$line['sku']}\";\n}\necho describeLine(['sku' => 'OATS', 'qty' => 2]), \"\\n\";",
"task": "<p>Write a generic <code>/** @template K of array-key @template V */ final class Index</code> built from a list of records and a key callable (<code>@param callable(V): K $key</code>), with <code>get(int|string $k): mixed</code> (<code>@return V|null</code>), <code>has(int|string $k): bool</code> and <code>keys(): array</code> (<code>@return list&lt;K&gt;</code>). Index the drivers in the starter by id and print <code>Ana</code> (get d1's name), <code>missing</code> (get d9 with <code>?-&gt;</code>/<code>??</code> on an array result: use <code>$index-&gt;get('d9')['name'] ?? 'missing'</code>), and the keys joined: <code>d1,d2,d3</code>. The docblocks must include <code>@template</code> and <code>@param callable(V): K</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$drivers = [\n    ['id' => 'd1', 'name' => 'Ana'],\n    ['id' => 'd2', 'name' => 'Ben'],\n    ['id' => 'd3', 'name' => 'Cy'],\n];",
"ck": "assert(/@template\\s+K/.test(code) && /@template\\s+V/.test(code), \"Declare @template K and V.\");\nassert(/@param\\s+callable\\(V\\):\\s*K/.test(code), \"Document the key callable as callable(V): K.\");\nassert(out.trim() === \"Ana\\nmissing\\nd1,d2,d3\", \"Check the three lines.\");",
"h": "foreach ($records as $r) { $this->items[$key($r)] = $r; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$drivers = [\n    ['id' => 'd1', 'name' => 'Ana'],\n    ['id' => 'd2', 'name' => 'Ben'],\n    ['id' => 'd3', 'name' => 'Cy'],\n];\n\n/**\n * @template K of array-key\n * @template V\n */\nfinal class Index\n{\n    /** @var array<K, V> */\n    private array $items = [];\n\n    /**\n     * @param iterable<V> $records\n     * @param callable(V): K $key\n     */\n    public function __construct(iterable $records, callable $key)\n    {\n        foreach ($records as $r) {\n            $this->items[$key($r)] = $r;\n        }\n    }\n\n    /** @return V|null */\n    public function get(int|string $k): mixed\n    {\n        return $this->items[$k] ?? null;\n    }\n\n    public function has(int|string $k): bool\n    {\n        return array_key_exists($k, $this->items);\n    }\n\n    /** @return list<K> */\n    public function keys(): array\n    {\n        return array_keys($this->items);\n    }\n}\n\n$index = new Index($drivers, fn(array $d) => $d['id']);\necho $index->get('d1')['name'], \"\\n\";\necho $index->get('d9')['name'] ?? 'missing', \"\\n\";\necho implode(\",\", $index->keys()), \"\\n\";",
"deeper": "<p>PHP itself ignores these docblocks at run time: <code>TypedList&lt;Money&gt;</code> exists only for the analyser and your editor (PhpStorm and VS Code's Intelephense read them too). That's why the example also checks <code>instanceof</code> at run time; the analyser catches mistakes before deployment, the runtime check catches whatever slips through.</p>\n<p>Native generics have been discussed for PHP for years; the engine's design makes them expensive, so docblock generics are the de facto standard and well supported.</p>",
"terms": [
[
"static analysis",
"Finding bugs by reading code without running it."
],
[
"PHPStan / Psalm",
"PHP's main static analysers."
],
[
"@template",
"A docblock tag declaring a generic type parameter."
],
[
"array shape",
"A docblock type like array{sku: string, qty: int}."
],
[
"baseline",
"A file of known errors, letting you adopt strict levels gradually."
]
],
"mistakes": [
"Treating docblock types as runtime checks.",
"Turning on the strictest level on a legacy codebase without a baseline.",
"mixed everywhere."
],
"recap": [
"PHPStan/Psalm in CI.",
"@template, list<T>, array<K, V>, shapes.",
"Baselines for gradual adoption.",
"Runtime checks still matter."
],
"qs": [
{
"q": "Does PHP enforce @param list<Money> at run time?",
"w": "Add runtime checks if needed.",
"o": [
"No, only static analysers and editors use docblock types",
"Yes, like native types"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The docblock isn't enforced at run time.",
"p": 1,
"c": "<?php\n/** @param positive-int $n */\nfunction f(int $n): int { return $n; }\necho f(-5), \"\\n\";",
"a": "-5"
},
{
"q": "Which docblock tag declares a generic type parameter?",
"w": "@template T.",
"a": "@template"
},
{
"q": "What's a PHPStan baseline for?",
"w": "Gradual adoption.",
"o": [
"Recording existing errors so new code is checked strictly while old code is fixed gradually",
"Speeding up analysis",
"Defining the minimum PHP version"
],
"a": 0
},
{
"q": "What's printed?",
"w": "ArrayIterator is Countable.",
"p": 1,
"c": "<?php\necho count(new ArrayIterator([1, 2, 3])), \"\\n\";",
"a": "3"
},
{
"q": "What does the docblock type array{sku: string, qty: int} describe?",
"w": "An array shape.",
"o": [
"An array with exactly those keys and value types",
"A list of strings and ints",
"An object"
],
"a": 0
}
],
"exOut": "2 prices, first 349, doubled 698,900\nexpected Money, got DateTimeImmutable\n2 x OATS"
},
{
"t": "Attributes and reflection",
"m": 12,
"b": "<p><strong>Attributes</strong> (PHP 8) attach structured metadata to classes, methods, properties and parameters. Frameworks read them with <strong>reflection</strong>:</p>\n<pre><code>#[Attribute(Attribute::TARGET_METHOD)]\nfinal class Route\n{\n    public function __construct(public string $method, public string $path) {}\n}\n\nfinal class OrderController\n{\n    #[Route('GET', '/orders/{id}')]\n    public function show(string $id): string { ... }\n}\n\n$ref = new ReflectionClass(OrderController::class);\nforeach ($ref-&gt;getMethods() as $m) {\n    foreach ($m-&gt;getAttributes(Route::class) as $attr) {\n        $route = $attr-&gt;newInstance();          // a real Route object\n    }\n}</code></pre>\n<ul><li>Symfony routes, Doctrine ORM mappings, validation constraints (<code>#[Assert\\Email]</code>), PHPUnit's <code>#[DataProvider]</code> and <code>#[Test]</code> all use attributes.</li><li>Built-in attributes: <code>#[Override]</code> (8.3: error if the parent has no such method), <code>#[SensitiveParameter]</code> (hides values in stack traces), <code>#[Deprecated]</code> (8.4).</li><li>Reflection also inspects types, parameters and properties: <code>ReflectionMethod::getParameters()</code>, <code>ReflectionNamedType::getName()</code>. Containers use it to auto-wire constructors.</li><li>Use reflection in infrastructure code (frameworks, tests), not in business logic.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n#[Attribute(Attribute::TARGET_METHOD)]\nfinal class Route\n{\n    public function __construct(public string $method, public string $path)\n    {\n    }\n}\n\n#[Attribute(Attribute::TARGET_PROPERTY)]\nfinal class Range\n{\n    public function __construct(public int $min, public int $max)\n    {\n    }\n}\n\nfinal class OrderController\n{\n    #[Route('GET', '/orders')]\n    public function index(): string\n    {\n        return \"list\";\n    }\n\n    #[Route('GET', '/orders/{id}')]\n    public function show(string $id): string\n    {\n        return \"show $id\";\n    }\n\n    public function helper(): void\n    {\n    }\n}\n\nfinal class LineInput\n{\n    public function __construct(\n        public string $sku,\n        #[Range(1, 99)] public int $qty,\n    ) {\n    }\n}\n\n$routes = [];\nforeach ((new ReflectionClass(OrderController::class))->getMethods() as $method) {\n    foreach ($method->getAttributes(Route::class) as $attr) {\n        $r = $attr->newInstance();\n        $routes[] = \"{$r->method} {$r->path} -> {$method->getName()}\";\n    }\n}\necho implode(\"\\n\", $routes), \"\\n\";\n\nfunction validate(object $o): array\n{\n    $errors = [];\n    foreach ((new ReflectionObject($o))->getProperties() as $prop) {\n        foreach ($prop->getAttributes(Range::class) as $attr) {\n            $range = $attr->newInstance();\n            $v = $prop->getValue($o);\n            if ($v < $range->min || $v > $range->max) {\n                $errors[] = \"{$prop->getName()} must be {$range->min}-{$range->max}\";\n            }\n        }\n    }\n    return $errors;\n}\n\necho json_encode(validate(new LineInput('OATS', 2))), \" \", json_encode(validate(new LineInput('OATS', 150))), \"\\n\";\n$params = (new ReflectionMethod(OrderController::class, 'show'))->getParameters();\necho $params[0]->getName(), \": \", $params[0]->getType(), \"\\n\";",
"task": "<p>Create an attribute <code>#[Attribute(Attribute::TARGET_METHOD)] final class Command</code> with a <code>string $name</code> and <code>string $help</code>. Write a <code>RegisterCommands</code> class with three methods, two marked <code>#[Command('scan', 'Add an item: scan SKU QTY')]</code> and <code>#[Command('pay', 'Close the ticket')]</code>, and one unmarked helper. Use <code>ReflectionClass</code> to build a help screen listing each command as <code>name - help</code> sorted by name, then dispatch the command name <code>\"pay\"</code> by finding the method through its attribute and calling it (it returns <code>\"ticket closed\"</code>).</p>\n<pre><code>pay - Close the ticket\nscan - Add an item: scan SKU QTY\nticket closed</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/#\\[Attribute\\(/.test(code) && /#\\[Command\\(/.test(code), \"Declare and use the Command attribute.\");\nassert(/ReflectionClass/.test(code) && /getAttributes\\(/.test(code) && /newInstance\\(\\)/.test(code), \"Read attributes with reflection.\");\nassert(out.trim() === \"pay - Close the ticket\\nscan - Add an item: scan SKU QTY\\nticket closed\", \"Check the three lines.\");",
"h": "$commands[$cmd->name] = [$cmd->help, $method->getName()]; ksort($commands);",
"s": "<?php\n\ndeclare(strict_types=1);\n\n#[Attribute(Attribute::TARGET_METHOD)]\nfinal class Command\n{\n    public function __construct(public string $name, public string $help)\n    {\n    }\n}\n\nfinal class RegisterCommands\n{\n    #[Command('scan', 'Add an item: scan SKU QTY')]\n    public function scan(): string\n    {\n        return \"item scanned\";\n    }\n\n    #[Command('pay', 'Close the ticket')]\n    public function pay(): string\n    {\n        return \"ticket closed\";\n    }\n\n    public function helper(): string\n    {\n        return \"not a command\";\n    }\n}\n\n$commands = [];\nforeach ((new ReflectionClass(RegisterCommands::class))->getMethods() as $method) {\n    foreach ($method->getAttributes(Command::class) as $attr) {\n        $cmd = $attr->newInstance();\n        $commands[$cmd->name] = [$cmd->help, $method->getName()];\n    }\n}\nksort($commands);\nforeach ($commands as $name => [$help]) {\n    echo \"$name - $help\\n\";\n}\n$register = new RegisterCommands();\n[, $methodName] = $commands['pay'];\necho $register->$methodName(), \"\\n\";",
"deeper": "<p>Before PHP 8, frameworks parsed special comments (Doctrine \"annotations\" like <code>@ORM\\Column</code>) with their own parsers: slow, fragile, and invisible to the language. Attributes are real syntax, validated by the engine, and <code>newInstance()</code> runs their constructors, so a typo in an attribute argument is a normal error.</p>\n<p><code>$register-&gt;$methodName()</code> calls a method whose name is in a variable. It's how routers and command buses dispatch, and it's why reflection-driven code should only call methods it found via a whitelist (here, the attribute).</p>",
"terms": [
[
"attribute",
"Structured metadata attached to code with #[...]."
],
[
"reflection",
"Inspecting classes, methods and types at run time."
],
[
"newInstance",
"Creates the attribute object from its arguments."
],
[
"#[Override]",
"Marks a method as overriding a parent method (8.3)."
]
],
"mistakes": [
"Reflection in hot business code paths.",
"Calling arbitrary method names from user input.",
"Forgetting the #[Attribute] declaration on the attribute class."
],
"recap": [
"#[Attribute] classes.",
"ReflectionClass / getAttributes / newInstance.",
"Frameworks use them for routes, mapping, validation.",
"#[Override], #[SensitiveParameter]."
],
"qs": [
{
"q": "What's printed?",
"w": "Reading a class attribute.",
"p": 1,
"c": "<?php\n#[Attribute]\nclass Tag { public function __construct(public string $v) {} }\n#[Tag('hot')]\nclass Tea {}\necho (new ReflectionClass('Tea'))->getAttributes()[0]->newInstance()->v, \"\\n\";",
"a": "hot"
},
{
"q": "What does #[Override] do?",
"w": "Catches renamed parent methods.",
"o": [
"Errors if the method doesn't actually override a parent method",
"Forces subclasses to override the method",
"Makes the method final"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Reflection sees types.",
"p": 1,
"c": "<?php\nfunction f(int $a, ?string $b = null) {}\n$p = (new ReflectionFunction('f'))->getParameters();\necho count($p), \" \", $p[1]->getType(), \"\\n\";",
"a": "2 ?string"
},
{
"q": "Which method turns a ReflectionAttribute into an object?",
"w": "Runs the attribute's constructor.",
"a": "newInstance"
},
{
"q": "What did frameworks use before attributes?",
"w": "Doctrine annotations.",
"o": [
"Parsed docblock comments (\"annotations\")",
"XML only",
"Nothing; routes were always files"
],
"a": 0
},
{
"q": "What does #[SensitiveParameter] protect?",
"w": "Passwords in traces.",
"o": [
"The parameter's value is hidden in stack traces and logs",
"The parameter is encrypted in memory",
"The parameter can't be null"
],
"a": 0
}
],
"exOut": "GET /orders -> index\nGET /orders/{id} -> show\n[] [\"qty must be 1-99\"]\nid: string"
},
{
"t": "Capstone: a point-of-sale engine",
"m": 60,
"project": true,
"b": "<p>Bring the course together in the point-of-sale engine from the C++, Go and Rust courses, implementing the same rules so the designs can be compared. Requirements:</p>\n<ul><li>Namespaced code in bracketed namespace blocks: <code>Pos\\Domain</code> (Money, Product, Catalog), <code>Pos\\Inventory</code> (Inventory and <code>OutOfStockException</code> with readonly <code>sku</code> and <code>left</code>), <code>Pos\\Checkout</code> (Ticket, a <code>Coupon</code> interface and coupons), and a global block that runs the script.</li><li><code>final readonly class Money</code>; <code>Product</code> with name, price and taxable flag.</li><li><code>Ticket</code>: lines merge repeated SKUs; <code>subtotal()</code>, <code>discount()</code>, <code>tax()</code>, <code>total()</code>. Tax: apportion the discount across lines by value (half up), then charge 7.25% (half up) on what remains of the taxable lines.</li><li>Coupons as classes implementing <code>Coupon</code>: <code>SAVE10</code> = 10% of subtotal half up; <code>FIVEOFF</code> = $5.00 off if subtotal ≥ $25.00.</li><li>Commands read through a generator: <code>scan SKU QTY</code>, <code>coupon CODE</code>, <code>pay</code>, <code>report</code>. Unknown SKUs, quantities outside 1–99 and out-of-stock scans print an error and the ticket continues; stock is reserved at scan time.</li><li>The report: tickets, gross, best seller by units (ties by SKU).</li></ul>\n<pre><code>error: unknown sku TEAX\nerror: only 2 left of MILK\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\nerror: quantity must be 1-99\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\ntickets 2, gross $46.19, best seller OATS (4)</code></pre>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$lines = [['OATS', 698, false], ['MILK', 389, false], ['BREAD', 599, true]];\n$sub = array_sum(array_column($lines, 1));\n$discount = intdiv($sub * 10 + 50, 100);\n$taxable = array_sum(array_map(fn($l) => $l[2] ? $l[1] : 0, $lines));\n$after = $taxable - intdiv($discount * $taxable + intdiv($sub, 2), $sub);\necho \"sub $sub discount $discount taxable $taxable after $after tax \", intdiv($after * 725 + 5000, 10000), \"\\n\";",
"task": "<p>Implement the engine for the script and data in the starter so the output matches.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n// Catalog (SKU, name, price in cents, taxable):\n//   OATS \"Rolled oats\" 349 no; MILK \"Whole milk\" 389 no; BREAD \"Sourdough\" 599 yes;\n//   SOAP \"Hand soap\" 1349 yes; TEA \"Green tea\" 450 no.\n// Opening stock: OATS 10, MILK 2, BREAD 5, SOAP 4, TEA 6.\n\nconst SCRIPT = \"scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport\";",
"ck": "assert(/namespace\\s+Pos\\\\Domain\\s*\\{/.test(code) && /namespace\\s+Pos\\\\Checkout\\s*\\{/.test(code), \"Use bracketed namespaces Pos\\\\Domain and Pos\\\\Checkout.\");\nassert(/interface\\s+Coupon/.test(code) && /implements\\s+Coupon/.test(code), \"Model coupons with a Coupon interface.\");\nassert(/class\\s+OutOfStockException/.test(code) && /readonly\\s+class\\s+Money/.test(code), \"Use an OutOfStockException and a readonly Money.\");\nassert(/:\\s*\\\\?Generator/.test(code) && /yield/.test(code), \"Read commands through a generator.\");\nassert(out.trim() === \"error: unknown sku TEAX\\nerror: only 2 left of MILK\\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\\nerror: quantity must be 1-99\\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\\ntickets 2, gross $46.19, best seller OATS (4)\", \"Check the output line by line.\");",
"h": "public function tax(): int { $sub = $this->subtotal(); if ($sub === 0) return 0; $taxable = ...; $after = $taxable - intdiv($this->discount() * $taxable + intdiv($sub, 2), $sub); return intdiv($after * 725 + 5000, 10000); }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nnamespace Pos\\Domain {\n    final readonly class Money implements \\Stringable\n    {\n        public function __construct(public int $cents)\n        {\n        }\n\n        public function __toString(): string\n        {\n            return sprintf('$%d.%02d', intdiv($this->cents, 100), $this->cents % 100);\n        }\n    }\n\n    final readonly class Product\n    {\n        public function __construct(public string $sku, public string $name, public int $price, public bool $taxable)\n        {\n        }\n    }\n\n    final class Catalog\n    {\n        /** @var array<string, Product> */\n        private array $products = [];\n\n        public function add(Product $p): void\n        {\n            $this->products[$p->sku] = $p;\n        }\n\n        public function find(string $sku): ?Product\n        {\n            return $this->products[$sku] ?? null;\n        }\n    }\n}\n\nnamespace Pos\\Inventory {\n    final class OutOfStockException extends \\DomainException\n    {\n        public function __construct(public readonly string $sku, public readonly int $left)\n        {\n            parent::__construct(\"only $left left of $sku\");\n        }\n    }\n\n    final class Inventory\n    {\n        /** @param array<string, int> $stock */\n        public function __construct(private array $stock)\n        {\n        }\n\n        public function reserve(string $sku, int $qty): void\n        {\n            $left = $this->stock[$sku] ?? 0;\n            if ($qty > $left) {\n                throw new OutOfStockException($sku, $left);\n            }\n            $this->stock[$sku] = $left - $qty;\n        }\n    }\n}\n\nnamespace Pos\\Checkout {\n    use Pos\\Domain\\Product;\n\n    interface Coupon\n    {\n        public function discount(int $subtotal): int;\n    }\n\n    final class PercentOff implements Coupon\n    {\n        public function __construct(private int $percent)\n        {\n        }\n\n        public function discount(int $subtotal): int\n        {\n            return intdiv($subtotal * $this->percent + 50, 100);\n        }\n    }\n\n    final class AmountOff implements Coupon\n    {\n        public function __construct(private int $off, private int $minimum)\n        {\n        }\n\n        public function discount(int $subtotal): int\n        {\n            return $subtotal >= $this->minimum ? min($this->off, $subtotal) : 0;\n        }\n    }\n\n    final class Ticket\n    {\n        /** @var array<string, array{product: Product, qty: int}> */\n        private array $lines = [];\n        private ?Coupon $coupon = null;\n\n        public function add(Product $p, int $qty): void\n        {\n            if (isset($this->lines[$p->sku])) {\n                $this->lines[$p->sku]['qty'] += $qty;\n            } else {\n                $this->lines[$p->sku] = ['product' => $p, 'qty' => $qty];\n            }\n        }\n\n        public function applyCoupon(Coupon $c): void\n        {\n            $this->coupon = $c;\n        }\n\n        public function lineCount(): int\n        {\n            return count($this->lines);\n        }\n\n        /** @return array<string, int> */\n        public function units(): array\n        {\n            return array_map(fn(array $l) => $l['qty'], $this->lines);\n        }\n\n        private function sum(?bool $taxable = null): int\n        {\n            $total = 0;\n            foreach ($this->lines as $l) {\n                if ($taxable === null || $l['product']->taxable === $taxable) {\n                    $total += $l['qty'] * $l['product']->price;\n                }\n            }\n            return $total;\n        }\n\n        public function subtotal(): int\n        {\n            return $this->sum();\n        }\n\n        public function discount(): int\n        {\n            return $this->coupon?->discount($this->subtotal()) ?? 0;\n        }\n\n        public function tax(): int\n        {\n            $sub = $this->subtotal();\n            if ($sub === 0) {\n                return 0;\n            }\n            $taxable = $this->sum(true);\n            $after = $taxable - intdiv($this->discount() * $taxable + intdiv($sub, 2), $sub);\n            return intdiv($after * 725 + 5000, 10000);\n        }\n\n        public function total(): int\n        {\n            return $this->subtotal() - $this->discount() + $this->tax();\n        }\n    }\n\n    function couponFor(string $code): ?Coupon\n    {\n        return match ($code) {\n            'SAVE10' => new PercentOff(10),\n            'FIVEOFF' => new AmountOff(500, 2500),\n            default => null,\n        };\n    }\n}\n\nnamespace {\n    use Pos\\Checkout\\Ticket;\n    use Pos\\Domain\\{Catalog, Money, Product};\n    use Pos\\Inventory\\{Inventory, OutOfStockException};\n    use function Pos\\Checkout\\couponFor;\n\n    const SCRIPT = \"scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport\";\n\n    /** @return Generator<int, list<string>> */\n    function commands(string $script): Generator\n    {\n        foreach (explode(\"\\n\", $script) as $n => $line) {\n            $fields = preg_split('/\\s+/', trim($line), -1, PREG_SPLIT_NO_EMPTY);\n            if ($fields !== []) {\n                yield $n + 1 => $fields;\n            }\n        }\n    }\n\n    $catalog = new Catalog();\n    foreach ([\n        ['OATS', 'Rolled oats', 349, false],\n        ['MILK', 'Whole milk', 389, false],\n        ['BREAD', 'Sourdough', 599, true],\n        ['SOAP', 'Hand soap', 1349, true],\n        ['TEA', 'Green tea', 450, false],\n    ] as [$sku, $name, $price, $taxable]) {\n        $catalog->add(new Product($sku, $name, $price, $taxable));\n    }\n    $inventory = new Inventory(['OATS' => 10, 'MILK' => 2, 'BREAD' => 5, 'SOAP' => 4, 'TEA' => 6]);\n\n    $ticket = new Ticket();\n    $tickets = 0;\n    $gross = 0;\n    $units = [];\n\n    foreach (commands(SCRIPT) as $fields) {\n        switch ($fields[0]) {\n            case 'scan':\n                [, $sku, $qtyText] = $fields + [null, '', ''];\n                $product = $catalog->find($sku);\n                if ($product === null) {\n                    echo \"error: unknown sku $sku\\n\";\n                    break;\n                }\n                $qty = filter_var($qtyText, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 99]]);\n                if ($qty === false) {\n                    echo \"error: quantity must be 1-99\\n\";\n                    break;\n                }\n                try {\n                    $inventory->reserve($sku, $qty);\n                    $ticket->add($product, $qty);\n                } catch (OutOfStockException $e) {\n                    echo \"error: \", $e->getMessage(), \"\\n\";\n                }\n                break;\n            case 'coupon':\n                $coupon = couponFor($fields[1] ?? '');\n                if ($coupon === null) {\n                    echo \"error: unknown coupon\\n\";\n                    break;\n                }\n                $ticket->applyCoupon($coupon);\n                break;\n            case 'pay':\n                $tickets++;\n                printf(\n                    \"ticket %d: %d lines, subtotal %s, discount %s, tax %s, total %s\\n\",\n                    $tickets,\n                    $ticket->lineCount(),\n                    new Money($ticket->subtotal()),\n                    new Money($ticket->discount()),\n                    new Money($ticket->tax()),\n                    new Money($ticket->total()),\n                );\n                $gross += $ticket->total();\n                foreach ($ticket->units() as $sku => $n) {\n                    $units[$sku] = ($units[$sku] ?? 0) + $n;\n                }\n                $ticket = new Ticket();\n                break;\n            case 'report':\n                uksort($units, fn($a, $b) => [$units[$b], $a] <=> [$units[$a], $b]);\n                $best = array_key_first($units);\n                printf(\"tickets %d, gross %s, best seller %s (%d)\\n\", $tickets, new Money($gross), $best, $units[$best]);\n                break;\n            default:\n                echo \"error: unknown command {$fields[0]}\\n\";\n        }\n    }\n}",
"deeper": "<p>Four languages, one specification, identical output to the cent. Comparing the designs is the real lesson: C++ used RAII and value types, Go used small interfaces and error values, Rust used enums and the borrow checker, and PHP uses value objects, an interface per strategy, exceptions for out-of-stock, a generator for input, and namespaces for structure.</p>\n<p>The tax rule is where real point-of-sale systems differ: apportioning a ticket-level discount across lines before computing tax is what makes the $1.69 discount reduce tax on the $5.99 bread by the right share. Write PHPUnit tests for <code>Ticket::tax</code> next (the \"Automated tests\" lesson's apportion cases are a start).</p>",
"terms": [
[
"capstone",
"A project combining a course's skills."
],
[
"strategy pattern",
"Interchangeable algorithms behind one interface (coupons)."
],
[
"bracketed namespaces",
"Several namespace { } blocks in one file."
],
[
"apportionment",
"Splitting a ticket-level amount across lines by value."
]
],
"mistakes": [
"Taxing before subtracting the apportioned discount.",
"Reserving stock after adding the line (an out-of-stock line would stay on the ticket).",
"Counting units for tickets that were never paid."
],
"recap": [
"Namespaced domain, inventory and checkout code.",
"Value objects, interfaces, exceptions.",
"A generator feeds commands.",
"Same rules, same output as the other courses."
],
"mac": "<p>On your Mac, split the capstone into a real Composer project: <code>src/Domain/Money.php</code> and friends under PSR-4 <code>\"Pos\\\\\": \"src/\"</code>, a <code>bin/pos</code> script that reads the command script from a file given as an argument (<code>$argv[1]</code>), PHPUnit tests for <code>Ticket</code> and the coupons, and PHPStan at level 8. Run <code>composer dump-autoload</code>, <code>vendor/bin/phpunit</code> and <code>vendor/bin/phpstan analyse src</code>.</p>",
"qs": [
{
"q": "What's ticket 1's subtotal in cents?",
"w": "698 + 389 + 599.",
"a": "1686"
},
{
"q": "Why is MILK 3 rejected but MILK 1 accepted?",
"w": "OutOfStockException.",
"o": [
"Only 2 are in stock, and stock is reserved at scan time",
"MILK has a 1-per-ticket limit",
"Quantities over 2 are invalid"
],
"a": 0
},
{
"q": "How much of ticket 1's discount is apportioned to the taxable bread?",
"w": "(169 × 599 + 843) / 1686, rounded.",
"a": "60"
},
{
"q": "Which design pattern do the coupon classes follow?",
"w": "Coupon::discount().",
"o": [
"Strategy: interchangeable algorithms behind one interface",
"Singleton",
"Observer"
],
"a": 0
},
{
"q": "Why does FIVEOFF give no discount on a $16.86 ticket?",
"w": "AmountOff's minimum.",
"o": [
"Its minimum subtotal is $25.00",
"It only applies to taxable items",
"Coupons can't combine with stock errors"
],
"a": 0
},
{
"q": "What is the day's gross in cents?",
"w": "1556 + 3063.",
"a": "4619"
}
],
"exOut": "sub 1686 discount 169 taxable 599 after 539 tax 39"
}
],
"predict": [
{
"c": "<?php\nnamespace Shop;\necho strlen(\"abc\"), \" \", __NAMESPACE__, \"\\n\";",
"o": [
"3 Shop",
"An error: strlen isn't in Shop"
],
"a": "3 Shop",
"why": "Unqualified functions fall back to the global one."
},
{
"c": "<?php\nnamespace Shop;\nclass DateTime {}\necho get_class(new DateTime()), \"\\n\";",
"o": [
"Shop\\DateTime",
"DateTime"
],
"a": "Shop\\DateTime",
"why": "Classes don't fall back; this is Shop's class."
},
{
"c": "<?php\n$o = new class { public int $n = 3; };\n$p = new ReflectionProperty($o, 'n');\necho $p->getType(), \" \", $p->getValue($o), \"\\n\";",
"o": [
"int 3",
"mixed 3"
],
"a": "int 3",
"why": "Reflection reads the declared type."
},
{
"c": "<?php\ninterface C { public function d(int $s): int; }\n$c = new class implements C { public function d(int $s): int { return intdiv($s * 10 + 50, 100); } };\necho $c->d(3396), \"\\n\";",
"o": [
"340",
"339"
],
"a": "340",
"why": "33960 + 50 = 34010; / 100 = 340."
},
{
"c": "<?php\n$units = ['OATS' => 4, 'MILK' => 1, 'SOAP' => 4];\nuksort($units, fn($a, $b) => [$units[$b], $a] <=> [$units[$a], $b]);\necho implode(\",\", array_keys($units)), \"\\n\";",
"o": [
"OATS,SOAP,MILK",
"SOAP,OATS,MILK"
],
"a": "OATS,SOAP,MILK",
"why": "Ties broken by SKU ascending."
},
{
"c": "<?php\nfunction g(): Generator { $x = yield 1; yield \"got $x\"; }\n$gen = g();\n$a = $gen->current();\n$b = $gen->send(\"hi\");\necho \"$a $b\\n\";",
"o": [
"1 got hi",
"1 got"
],
"a": "1 got hi",
"why": "send() resumes the generator with \"hi\" as the value of the yield expression."
},
{
"c": "<?php\n$after = 599 - intdiv(169 * 599 + 843, 1686);\necho $after, \" \", intdiv($after * 725 + 5000, 10000), \"\\n\";",
"o": [
"539 39",
"540 39"
],
"a": "539 39",
"why": "The ticket-1 tax calculation."
},
{
"c": "<?php\n#[Attribute]\nclass Note { public function __construct(public string $t) {} }\nclass A { #[Note('x')] public function f() {} public function g() {} }\necho count((new ReflectionMethod('A', 'f'))->getAttributes()), count((new ReflectionMethod('A', 'g'))->getAttributes()), \"\\n\";",
"o": [
"10",
"11"
],
"a": "10",
"why": "Only f has the attribute."
},
{
"c": "<?php\n$x = ['b' => 1] + ['a' => 2, 'b' => 3];\necho json_encode($x), \"\\n\";",
"o": [
"{\"b\":1,\"a\":2}",
"{\"a\":2,\"b\":3}"
],
"a": "{\"b\":1,\"a\":2}",
"why": "Union keeps left values and order."
},
{
"c": "<?php\n$m = new class { public function __toString(): string { return '$1.50'; } };\nprintf(\"total %s\\n\", $m);",
"o": [
"total $1.50",
"An error"
],
"a": "total $1.50",
"why": "%s converts Stringable objects."
}
],
"bugs": [
{
"c": "<?php\nnamespace Shop;\n\nfunction parse(string $json): array\n{\n    try {\n        return json_decode($json, true, flags: JSON_THROW_ON_ERROR);\n    } catch (JsonException $e) {\n        return [];\n    }\n}\n\necho count(parse('{bad')), \"\\n\";",
"o": "0",
"tip": "Inside namespace Shop, JsonException means Shop\\JsonException, which doesn't exist, so the real \\JsonException isn't caught. Import it or use \\JsonException.",
"fix": "<?php\nnamespace Shop;\n\nfunction parse(string $json): array\n{\n    try {\n        return json_decode($json, true, flags: JSON_THROW_ON_ERROR);\n    } catch (\\JsonException $e) {\n        return [];\n    }\n}\n\necho count(parse('{bad')), \"\\n\";"
},
{
"c": "<?php\nfinal class Ticket\n{\n    private array $lines = [];\n\n    public function add(string $sku, int $qty): void\n    {\n        $this->lines[] = ['sku' => $sku, 'qty' => $qty];\n    }\n\n    public function lineCount(): int\n    {\n        return count($this->lines);\n    }\n}\n\n$t = new Ticket();\n$t->add('OATS', 2);\n$t->add('OATS', 1);\necho $t->lineCount(), \" line, \", 3, \" units\\n\";",
"o": "1 line, 3 units",
"tip": "Repeated SKUs should merge into one line; appending creates two. Key lines by SKU and add quantities.",
"fix": "<?php\nfinal class Ticket\n{\n    private array $lines = [];\n\n    public function add(string $sku, int $qty): void\n    {\n        $this->lines[$sku] = ($this->lines[$sku] ?? 0) + $qty;\n    }\n\n    public function lineCount(): int\n    {\n        return count($this->lines);\n    }\n}\n\n$t = new Ticket();\n$t->add('OATS', 2);\n$t->add('OATS', 1);\necho $t->lineCount(), \" line, \", 3, \" units\\n\";"
},
{
"c": "<?php\n$sub = 1686;\n$discount = 169;\n$taxable = 599;\n$tax = intdiv($taxable * 725 + 5000, 10000);\necho $tax, \"\\n\";",
"o": "39",
"tip": "Tax is charged on the full taxable amount, ignoring the discount's share (60 of it). Apportion first.",
"fix": "<?php\n$sub = 1686;\n$discount = 169;\n$taxable = 599;\n$after = $taxable - intdiv($discount * $taxable + intdiv($sub, 2), $sub);\n$tax = intdiv($after * 725 + 5000, 10000);\necho $tax, \"\\n\";"
},
{
"c": "<?php\n$stock = ['MILK' => 2];\n$ticket = [];\nfunction scan(array &$stock, array &$ticket, string $sku, int $qty): string\n{\n    $ticket[$sku] = ($ticket[$sku] ?? 0) + $qty;\n    if ($qty > $stock[$sku]) {\n        return \"error: only {$stock[$sku]} left of $sku\";\n    }\n    $stock[$sku] -= $qty;\n    return \"ok\";\n}\necho scan($stock, $ticket, 'MILK', 3), \"; ticket has \", $ticket['MILK'] ?? 0, \"\\n\";",
"o": "error: only 2 left of MILK; ticket has 0",
"tip": "The line is added before the stock check, so the rejected scan stays on the ticket. Reserve first, then add.",
"fix": "<?php\n$stock = ['MILK' => 2];\n$ticket = [];\nfunction scan(array &$stock, array &$ticket, string $sku, int $qty): string\n{\n    if ($qty > $stock[$sku]) {\n        return \"error: only {$stock[$sku]} left of $sku\";\n    }\n    $stock[$sku] -= $qty;\n    $ticket[$sku] = ($ticket[$sku] ?? 0) + $qty;\n    return \"ok\";\n}\necho scan($stock, $ticket, 'MILK', 3), \"; ticket has \", $ticket['MILK'] ?? 0, \"\\n\";"
},
{
"c": "<?php\ninterface Coupon { public function discount(int $subtotal): int; }\n\nfinal class AmountOff implements Coupon\n{\n    public function __construct(private int $off, private int $minimum) {}\n\n    public function discount(int $subtotal): int\n    {\n        return $subtotal > $this->minimum ? $this->off : 0;\n    }\n}\n\necho (new AmountOff(500, 2500))->discount(2500), \"\\n\";",
"o": "500",
"tip": "The rule is \"at least $25.00\", but > excludes exactly 2500. Use >=.",
"fix": "<?php\ninterface Coupon { public function discount(int $subtotal): int; }\n\nfinal class AmountOff implements Coupon\n{\n    public function __construct(private int $off, private int $minimum) {}\n\n    public function discount(int $subtotal): int\n    {\n        return $subtotal >= $this->minimum ? $this->off : 0;\n    }\n}\n\necho (new AmountOff(500, 2500))->discount(2500), \"\\n\";"
},
{
"c": "<?php\nabstract class TestCase\n{\n    public static function run(): string\n    {\n        $n = 0;\n        foreach (get_class_methods(static::class) as $m) {\n            if (str_starts_with($m, 'Test')) {\n                (new static())->$m();\n                $n++;\n            }\n        }\n        return \"$n tests\";\n    }\n}\n\nfinal class MoneyTest extends TestCase\n{\n    public function testAdds(): void {}\n    public function testFormats(): void {}\n}\n\necho MoneyTest::run(), \"\\n\";",
"o": "2 tests",
"tip": "str_starts_with is case-sensitive, and the methods start with lowercase \"test\", so no tests run. Match \"test\".",
"fix": "<?php\nabstract class TestCase\n{\n    public static function run(): string\n    {\n        $n = 0;\n        foreach (get_class_methods(static::class) as $m) {\n            if (str_starts_with($m, 'test')) {\n                (new static())->$m();\n                $n++;\n            }\n        }\n        return \"$n tests\";\n    }\n}\n\nfinal class MoneyTest extends TestCase\n{\n    public function testAdds(): void {}\n    public function testFormats(): void {}\n}\n\necho MoneyTest::run(), \"\\n\";"
},
{
"c": "<?php\nfinal class Container\n{\n    private array $factories = [];\n\n    public function set(string $id, callable $f): void { $this->factories[$id] = $f; }\n    public function get(string $id): object { return ($this->factories[$id])(); }\n}\n\n$c = new Container();\n$c->set('logger', fn() => new ArrayObject());\n$c->get('logger')->append('started');\necho count($c->get('logger')), \" log entries\\n\";",
"o": "1 log entries",
"tip": "Every get() builds a new logger, so the entry went to a throwaway instance. Cache shared services.",
"fix": "<?php\nfinal class Container\n{\n    private array $factories = [];\n    private array $instances = [];\n\n    public function set(string $id, callable $f): void { $this->factories[$id] = $f; }\n    public function get(string $id): object { return $this->instances[$id] ??= ($this->factories[$id])(); }\n}\n\n$c = new Container();\n$c->set('logger', fn() => new ArrayObject());\n$c->get('logger')->append('started');\necho count($c->get('logger')), \" log entries\\n\";"
},
{
"c": "<?php\n$totals = [1556, 3063];\n$gross = 0;\nforeach ($totals as $t) {\n    $gross = $t;\n}\nprintf(\"gross $%d.%02d\\n\", intdiv($gross, 100), $gross % 100);",
"o": "gross $46.19",
"tip": "= replaces the running total instead of adding to it. Use +=.",
"fix": "<?php\n$totals = [1556, 3063];\n$gross = 0;\nforeach ($totals as $t) {\n    $gross += $t;\n}\nprintf(\"gross $%d.%02d\\n\", intdiv($gross, 100), $gross % 100);"
}
]
});
