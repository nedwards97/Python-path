/* generated from course-src/php/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Errors, exceptions and types",
"blurb": "Making failure explicit: throwing and catching exceptions, the Throwable hierarchy with finally and multi-catch, custom exception classes with extra data and chaining, turning PHP warnings into exceptions, the type system in depth (union, intersection, never, mixed, static), and null-safe code with result values, ending with a payment processor.",
"lessons": [
{
"t": "Throwing and catching",
"m": 14,
"b": "<p>When a function can't do its job, it <strong>throws</strong> an exception. Execution jumps to the nearest matching <code>catch</code>; if nothing catches it, the script stops with a fatal \"Uncaught\" error:</p>\n<pre><code>function parseQty(string $s): int\n{\n    $q = filter_var($s, FILTER_VALIDATE_INT);\n    if ($q === false || $q &lt; 1 || $q &gt; 99) {\n        throw new InvalidArgumentException(\"bad quantity \\\"$s\\\"\");\n    }\n    return $q;\n}\n\ntry {\n    $qty = parseQty($input);\n    echo \"ok $qty\";\n} catch (InvalidArgumentException $e) {\n    echo \"error: \" . $e-&gt;getMessage();\n}</code></pre>\n<ul><li>Code after the throwing line (inside <code>try</code>) is skipped.</li><li>Exceptions travel up through function calls until caught, so low-level code can throw and high-level code decides what to do.</li><li><code>$e-&gt;getMessage()</code>, <code>getCode()</code>, <code>getLine()</code>, <code>getFile()</code>, <code>getPrevious()</code>, <code>getTraceAsString()</code>.</li><li><code>throw</code> is an expression in PHP 8: <code>$x = $y ?? throw new LogicException('missing');</code></li><li>Catch exceptions where you can actually handle them (show a message, retry, use a default), not everywhere.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction parseQty(string $s): int\n{\n    $q = filter_var($s, FILTER_VALIDATE_INT);\n    if ($q === false || $q < 1 || $q > 99) {\n        throw new InvalidArgumentException(\"bad quantity \\\"$s\\\"\");\n    }\n    return $q;\n}\n\nfunction lineTotal(string $qtyText, int $unit): int\n{\n    return parseQty($qtyText) * $unit;\n}\n\nforeach ([\"3\", \"0\", \"two\", \"12\"] as $input) {\n    try {\n        $total = lineTotal($input, 349);\n        echo \"ok $total\\n\";\n    } catch (InvalidArgumentException $e) {\n        echo \"error: \", $e->getMessage(), \"\\n\";\n    }\n}\n\n$config = ['tax_bp' => 725];\n$rate = $config['tax_bp'] ?? throw new LogicException('tax rate missing');\necho \"rate $rate\\n\";\ntry {\n    $zone = $config['zone'] ?? throw new LogicException('zone missing');\n} catch (LogicException $e) {\n    echo get_class($e), \": \", $e->getMessage(), \"\\n\";\n}",
"task": "<p>Write <code>function parsePrice(string $s): int</code> that accepts <code>\"4.29\"</code> or <code>\"$4.29\"</code> (regex <code>/^\\$?(\\d+)\\.(\\d{2})$/</code>) and returns cents, throwing <code>InvalidArgumentException(\"bad price \\\"$s\\\"\")</code> otherwise, and <code>function parseLine(string $line): array</code> that splits <code>\"SKU,price\"</code> and throws <code>InvalidArgumentException(\"expected 2 fields, got N\")</code> for the wrong field count. For the lines in the starter print <code>OATS 349</code>, <code>TEA 450</code>, <code>error: bad price \"4.5\"</code>, <code>error: expected 2 fields, got 1</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$lines = [\"OATS,3.49\", \"TEA,$4.50\", \"RICE,4.5\", \"MILK\"];",
"ck": "assert((code.match(/throw\\s+new\\s+InvalidArgumentException/g) || []).length >= 2, \"Throw InvalidArgumentException in both functions.\");\nassert(/catch\\s*\\(\\s*InvalidArgumentException/.test(code), \"Catch InvalidArgumentException.\");\nassert(out.trim() === \"OATS 349\\nTEA 450\\nerror: bad price \\\"4.5\\\"\\nerror: expected 2 fields, got 1\", \"Check the four lines.\");",
"h": "$parts = explode(\",\", $line); if (count($parts) !== 2) { throw new InvalidArgumentException(\"expected 2 fields, got \" . count($parts)); }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction parsePrice(string $s): int\n{\n    if (!preg_match('/^\\$?(\\d+)\\.(\\d{2})$/', $s, $m)) {\n        throw new InvalidArgumentException(\"bad price \\\"$s\\\"\");\n    }\n    return (int) $m[1] * 100 + (int) $m[2];\n}\n\nfunction parseLine(string $line): array\n{\n    $parts = explode(\",\", $line);\n    if (count($parts) !== 2) {\n        throw new InvalidArgumentException(\"expected 2 fields, got \" . count($parts));\n    }\n    return [$parts[0], parsePrice($parts[1])];\n}\n\n$lines = [\"OATS,3.49\", \"TEA,$4.50\", \"RICE,4.5\", \"MILK\"];\nforeach ($lines as $line) {\n    try {\n        [$sku, $cents] = parseLine($line);\n        echo \"$sku $cents\\n\";\n    } catch (InvalidArgumentException $e) {\n        echo \"error: \", $e->getMessage(), \"\\n\";\n    }\n}",
"deeper": "<p>Compare Go, where every function returns <code>(value, error)</code> and the caller checks immediately, and Rust's <code>Result</code> with <code>?</code>. PHP exceptions are invisible in signatures: nothing in <code>parseLine(string): array</code> says it can throw. Document it with a <code>@throws</code> docblock, and let static analysers (Level 7) check it.</p>\n<p>The upside is less boilerplate: <code>parseLine</code> doesn't need to catch and re-return <code>parsePrice</code>'s error; it simply propagates.</p>",
"terms": [
[
"exception",
"An object representing an error, thrown to abort normal flow."
],
[
"throw",
"Raises an exception (an expression in PHP 8)."
],
[
"try / catch",
"Runs code and handles matching exceptions."
],
[
"propagation",
"An uncaught exception moving up the call stack."
]
],
"mistakes": [
"Catching exceptions you can't handle (and hiding them).",
"Empty catch blocks.",
"Validating after using the value."
],
"recap": [
"throw new SomeException(\"message\").",
"try { } catch (Type $e) { }.",
"Exceptions propagate up.",
"throw as an expression with ??."
],
"qs": [
{
"q": "What's printed?",
"w": "The rest of the try block is skipped.",
"p": 1,
"c": "<?php\ntry {\n    echo \"a\";\n    throw new Exception(\"x\");\n    echo \"b\";\n} catch (Exception $e) {\n    echo \"c\";\n}\necho \"\\n\";",
"a": "ac"
},
{
"q": "What's printed?",
"w": "It propagates through g.",
"p": 1,
"c": "<?php\nfunction f(): int { throw new RuntimeException(\"deep\"); }\nfunction g(): int { return f() + 1; }\ntry { g(); } catch (RuntimeException $e) { echo $e->getMessage(), \"\\n\"; }",
"a": "deep"
},
{
"q": "What happens to an exception nobody catches?",
"w": "Always fatal.",
"o": [
"The script stops with a fatal \"Uncaught\" error",
"It's silently ignored",
"PHP retries the function"
],
"a": 0
},
{
"q": "Which method returns the text an exception was created with?",
"w": "$e->getMessage().",
"a": "getMessage"
},
{
"q": "What's printed?",
"w": "throw is an expression.",
"p": 1,
"c": "<?php\n$x = null;\ntry { $y = $x ?? throw new LogicException(\"none\"); } catch (LogicException $e) { echo \"caught \", $e->getMessage(), \"\\n\"; }",
"a": "caught none"
},
{
"q": "Where should exceptions usually be caught?",
"w": "Handle, don't hide.",
"o": [
"Where the code can actually do something about them",
"Immediately in every function",
"Only at the top of the script"
],
"a": 0
}
],
"exOut": "ok 1047\nerror: bad quantity \"0\"\nerror: bad quantity \"two\"\nok 4188\nrate 725\nLogicException: zone missing"
},
{
"t": "The exception hierarchy",
"m": 14,
"b": "<p>Everything throwable implements <code>Throwable</code>, split into two families:</p>\n<pre><code>Throwable\n├── Error                       // engine problems: usually bugs\n│   ├── TypeError, ValueError, ArgumentCountError\n│   ├── ArithmeticError → DivisionByZeroError\n│   └── UnhandledMatchError ...\n└── Exception                   // conditions your program can expect\n    ├── LogicException          // bugs in calling code\n    │   ├── InvalidArgumentException, DomainException, LengthException, OutOfRangeException\n    └── RuntimeException        // things that go wrong at run time\n        ├── OutOfBoundsException, UnexpectedValueException, OverflowException, ...\n    └── JsonException, PDOException, ...</code></pre>\n<ul><li>A <code>catch (ParentType $e)</code> also catches all subtypes. Order catch blocks from most to least specific.</li><li>Multi-catch: <code>catch (TypeError | ValueError $e)</code>.</li><li><code>finally</code> always runs, whether the try succeeded, threw, or returned: use it for cleanup (closing files, releasing locks).</li><li><code>catch (Exception $e)</code> does <strong>not</strong> catch <code>Error</code>s; <code>catch (Throwable $t)</code> catches both (use only at the top level, to log and show a friendly error page).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction risky(int $kind): int\n{\n    return match ($kind) {\n        1 => intdiv(10, 0),\n        2 => throw new OutOfRangeException(\"kind 2 out of range\"),\n        3 => throw new UnexpectedValueException(\"kind 3 unexpected\"),\n        4 => strlen([]),\n        default => 42,\n    };\n}\n\nforeach ([0, 1, 2, 3, 4] as $k) {\n    try {\n        echo \"result \", risky($k), \"\\n\";\n    } catch (LogicException $e) {\n        echo \"logic (\", get_class($e), \")\\n\";\n    } catch (RuntimeException $e) {\n        echo \"runtime (\", get_class($e), \")\\n\";\n    } catch (DivisionByZeroError | TypeError $e) {\n        echo \"engine (\", get_class($e), \")\\n\";\n    } finally {\n        echo \"  finally for $k\\n\";\n    }\n}\n\nfunction withCleanup(): string\n{\n    try {\n        return \"returned\";\n    } finally {\n        echo \"cleanup runs before the return completes\\n\";\n    }\n}\necho withCleanup(), \"\\n\";\nvar_dump(new DomainException() instanceof LogicException, new TypeError() instanceof Exception);",
"task": "<p>Write <code>function percentOf(int $part, int $whole): int</code> returning <code>intdiv($part * 100, $whole)</code> (which throws <code>DivisionByZeroError</code> when <code>$whole</code> is 0) and throwing <code>DomainException(\"part exceeds whole\")</code> when part &gt; whole. For the pairs in the starter, catch <code>DomainException</code> and <code>DivisionByZeroError</code> in one multi-catch block printing <code>error: &lt;class&gt;</code>, and use <code>finally</code> to count attempts. Print <code>40</code>, <code>error: DomainException</code>, <code>error: DivisionByZeroError</code>, <code>100</code>, <code>4 attempts</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$pairs = [[4, 10], [12, 10], [3, 0], [7, 7]];",
"ck": "assert(/catch\\s*\\(\\s*\\w+\\s*\\|\\s*\\w+/.test(code), \"Use a multi-catch block.\");\nassert(/finally/.test(code), \"Count attempts in finally.\");\nassert(out.trim() === \"40\\nerror: DomainException\\nerror: DivisionByZeroError\\n100\\n4 attempts\", \"Check the five lines.\");",
"h": "} catch (DomainException | DivisionByZeroError $e) { echo \"error: \", get_class($e), \"\\n\"; } finally { $attempts++; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction percentOf(int $part, int $whole): int\n{\n    if ($whole !== 0 && $part > $whole) {\n        throw new DomainException(\"part exceeds whole\");\n    }\n    return intdiv($part * 100, $whole);\n}\n\n$pairs = [[4, 10], [12, 10], [3, 0], [7, 7]];\n$attempts = 0;\nforeach ($pairs as [$part, $whole]) {\n    try {\n        echo percentOf($part, $whole), \"\\n\";\n    } catch (DomainException | DivisionByZeroError $e) {\n        echo \"error: \", get_class($e), \"\\n\";\n    } finally {\n        $attempts++;\n    }\n}\necho \"$attempts attempts\\n\";",
"deeper": "<p>The split between <code>LogicException</code> (the caller did something wrong; fix the code) and <code>RuntimeException</code> (the world did something unexpected; handle it) is a useful habit even when you write your own exception classes: it tells the reader whether a catch block is handling a real-world condition or papering over a bug.</p>\n<p><code>finally</code> runs even when the try block <code>return</code>s, as the example shows. Avoid returning from <code>finally</code> itself: it silently discards any exception in flight.</p>",
"terms": [
[
"Throwable",
"The interface all exceptions and errors implement."
],
[
"Error",
"Engine-level problems like TypeError, usually bugs."
],
[
"SPL exceptions",
"PHP's standard LogicException and RuntimeException subclasses."
],
[
"finally",
"A block that always runs after try/catch."
],
[
"multi-catch",
"catch (A | B $e) handling several types."
]
],
"mistakes": [
"catch (Exception) expecting to catch TypeError.",
"General catch blocks before specific ones.",
"return inside finally."
],
"recap": [
"Throwable → Error / Exception.",
"LogicException vs RuntimeException.",
"Multi-catch and specific-first order.",
"finally for cleanup."
],
"qs": [
{
"q": "What's printed?",
"w": "InvalidArgumentException extends LogicException.",
"p": 1,
"c": "<?php\ntry { throw new InvalidArgumentException(\"x\"); }\ncatch (LogicException $e) { echo \"logic\\n\"; }",
"a": "logic"
},
{
"q": "Does catch (Exception $e) catch a TypeError?",
"w": "Catch Throwable for both.",
"o": [
"No, TypeError is an Error, not an Exception",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "finally runs before the return value is used.",
"p": 1,
"c": "<?php\nfunction f(): string { try { return \"t\"; } finally { echo \"f\"; } }\necho f(), \"\\n\";",
"a": "ft"
},
{
"q": "What's printed?",
"w": "intdiv by zero throws.",
"p": 1,
"c": "<?php\ntry { echo intdiv(1, 0); }\ncatch (DivisionByZeroError $e) { echo \"div\\n\"; }",
"a": "div"
},
{
"q": "Which interface do both Error and Exception implement?",
"w": "catch (Throwable $t) catches everything.",
"a": "Throwable"
},
{
"q": "In which order should catch blocks go?",
"w": "The first matching block wins.",
"o": [
"Most specific types first",
"Most general first",
"Alphabetical"
],
"a": 0
}
],
"exOut": "result 42\n  finally for 0\nresult engine (DivisionByZeroError)\n  finally for 1\nresult logic (OutOfRangeException)\n  finally for 2\nresult runtime (UnexpectedValueException)\n  finally for 3\nresult engine (TypeError)\n  finally for 4\ncleanup runs before the return completes\nreturned\nbool(true)\nbool(false)"
},
{
"t": "Custom exceptions",
"m": 14,
"b": "<p>Your own exception classes carry domain meaning and extra data, and let callers catch exactly what they can handle:</p>\n<pre><code>final class InsufficientStockException extends DomainException\n{\n    public function __construct(\n        public readonly string $sku,\n        public readonly int $requested,\n        public readonly int $available,\n        ?Throwable $previous = null,\n    ) {\n        parent::__construct(\"only $available of $sku available\", 0, $previous);\n    }\n}\n\ntry {\n    $inventory-&gt;sell('MILK', 3);\n} catch (InsufficientStockException $e) {\n    $offer = $e-&gt;available;                 // structured data, not message parsing\n}</code></pre>\n<ul><li>Extend the SPL type that fits (DomainException, RuntimeException…), or your own base class: <code>abstract class CheckoutException extends RuntimeException</code> lets callers catch every checkout problem at once.</li><li><strong>Chaining</strong>: pass the original exception as <code>$previous</code> when you translate a low-level error into a domain one; <code>getPrevious()</code> keeps the root cause for logs.</li><li>Static factories make throws readable: <code>throw OrderNotFound::withId($id);</code></li><li>Never make callers parse <code>getMessage()</code>; put data in properties.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nabstract class CheckoutException extends RuntimeException\n{\n}\n\nfinal class InsufficientStockException extends CheckoutException\n{\n    public function __construct(\n        public readonly string $sku,\n        public readonly int $requested,\n        public readonly int $available,\n    ) {\n        parent::__construct(\"only $available of $sku available\");\n    }\n}\n\nfinal class UnknownSkuException extends CheckoutException\n{\n    public static function for(string $sku, ?Throwable $previous = null): self\n    {\n        return new self(\"unknown sku $sku\", 0, $previous);\n    }\n}\n\n$stock = ['MILK' => 2, 'OATS' => 10];\n\nfunction sell(array $stock, string $sku, int $qty): int\n{\n    if (!array_key_exists($sku, $stock)) {\n        try {\n            throw new OutOfBoundsException(\"no key $sku in stock array\");\n        } catch (OutOfBoundsException $low) {\n            throw UnknownSkuException::for($sku, $low);\n        }\n    }\n    if ($stock[$sku] < $qty) {\n        throw new InsufficientStockException($sku, $qty, $stock[$sku]);\n    }\n    return $stock[$sku] - $qty;\n}\n\nforeach ([['OATS', 2], ['MILK', 3], ['TEAX', 1]] as [$sku, $qty]) {\n    try {\n        echo \"$sku left: \", sell($stock, $sku, $qty), \"\\n\";\n    } catch (InsufficientStockException $e) {\n        echo $e->getMessage(), \"; offer {$e->available} instead of {$e->requested}\\n\";\n    } catch (CheckoutException $e) {\n        echo $e->getMessage(), \" (cause: \", $e->getPrevious()?->getMessage(), \")\\n\";\n    }\n}",
"task": "<p>Create <code>abstract class DeliveryException extends RuntimeException</code> with two subclasses: <code>OutOfRangeAddressException</code> (readonly <code>float $miles</code>, message <code>\"address 12.5 miles away, max 10\"</code>, built with <code>sprintf('%.1f')</code>) and <code>StoreClosedException</code> (readonly <code>string $opensAt</code>, message <code>\"store closed until 08:00\"</code>). Write <code>function quote(float $miles, int $hour): int</code> (closed before 8 or from 22; over 10 miles out of range; otherwise <code>299 + (int) round($miles * 62)</code>). For the requests in the starter print <code>quote 609</code>, <code>closed: reopens 08:00</code> (catching StoreClosedException and using its property), and <code>failed: address 12.5 miles away, max 10</code> (catching the base class).</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$requests = [[5.0, 14], [3.0, 6], [12.5, 12]];",
"ck": "assert(/abstract\\s+class\\s+DeliveryException\\s+extends\\s+RuntimeException/.test(code), \"Declare the abstract base class.\");\nassert((code.match(/extends\\s+DeliveryException/g) || []).length === 2, \"Two subclasses extend DeliveryException.\");\nassert(/->opensAt/.test(code), \"Use the opensAt property.\");\nassert(out.trim() === \"quote 609\\nclosed: reopens 08:00\\nfailed: address 12.5 miles away, max 10\", \"Check the three lines.\");",
"h": "} catch (StoreClosedException $e) { echo \"closed: reopens {$e->opensAt}\\n\"; } catch (DeliveryException $e) { echo \"failed: \", $e->getMessage(), \"\\n\"; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nabstract class DeliveryException extends RuntimeException\n{\n}\n\nfinal class OutOfRangeAddressException extends DeliveryException\n{\n    public function __construct(public readonly float $miles)\n    {\n        parent::__construct(sprintf('address %.1f miles away, max 10', $miles));\n    }\n}\n\nfinal class StoreClosedException extends DeliveryException\n{\n    public function __construct(public readonly string $opensAt)\n    {\n        parent::__construct(\"store closed until $opensAt\");\n    }\n}\n\nfunction quote(float $miles, int $hour): int\n{\n    if ($hour < 8 || $hour >= 22) {\n        throw new StoreClosedException('08:00');\n    }\n    if ($miles > 10) {\n        throw new OutOfRangeAddressException($miles);\n    }\n    return 299 + (int) round($miles * 62);\n}\n\n$requests = [[5.0, 14], [3.0, 6], [12.5, 12]];\nforeach ($requests as [$miles, $hour]) {\n    try {\n        $q = quote($miles, $hour);\n        echo \"quote $q\\n\";\n    } catch (StoreClosedException $e) {\n        echo \"closed: reopens {$e->opensAt}\\n\";\n    } catch (DeliveryException $e) {\n        echo \"failed: \", $e->getMessage(), \"\\n\";\n    }\n}",
"deeper": "<p>Note the solution computes <code>$q</code> before echoing: <code>echo \"quote \", quote(...)</code> would print \"quote \" before the exception is thrown, because echo outputs its arguments one at a time.</p>\n<p>Catching <code>DeliveryException</code> handles every delivery problem, including subclasses added next year, while letting unrelated errors (a database outage) propagate to code that knows about those. That's the reason to build a small hierarchy rather than throwing <code>RuntimeException</code> everywhere.</p>\n<p>The example's <code>getPrevious()?-&gt;getMessage()</code> uses the nullsafe operator: if there's no previous exception, the whole expression is <code>null</code> instead of an error.</p>",
"terms": [
[
"custom exception",
"An exception class you define for a specific failure."
],
[
"exception chaining",
"Wrapping a cause as $previous when rethrowing."
],
[
"getPrevious",
"Returns the wrapped cause."
],
[
"exception hierarchy",
"Base classes letting callers catch families of errors."
]
],
"mistakes": [
"Parsing getMessage() for data.",
"Losing the cause when translating exceptions.",
"Echoing a prefix before a call that may throw.",
"One giant exception class for everything."
],
"recap": [
"class X extends DomainException/RuntimeException.",
"Readonly properties for data.",
"Pass $previous when wrapping.",
"Abstract base for families."
],
"qs": [
{
"q": "What's printed?",
"w": "The subclass is caught by its parent type.",
"p": 1,
"c": "<?php\nclass MyEx extends RuntimeException {}\ntry { throw new MyEx(\"boom\"); } catch (RuntimeException $e) { echo get_class($e), \" \", $e->getMessage(), \"\\n\"; }",
"a": "MyEx boom"
},
{
"q": "What's printed?",
"w": "The chained cause.",
"p": 1,
"c": "<?php\n$low = new Exception(\"disk full\");\n$high = new RuntimeException(\"save failed\", 0, $low);\necho $high->getPrevious()->getMessage(), \"\\n\";",
"a": "disk full"
},
{
"q": "Why give custom exceptions readonly properties?",
"w": "e.g. $e->available.",
"o": [
"Callers read structured data instead of parsing the message",
"Messages can't be translated otherwise",
"PHP requires it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "No cause was given.",
"p": 1,
"c": "<?php\n$e = new Exception(\"x\");\necho var_export($e->getPrevious(), true), \"\\n\";",
"a": "NULL"
},
{
"q": "Which constructor argument position holds the previous exception in Exception's constructor?",
"w": "new Exception($msg, 0, $previous).",
"o": [
"The third (message, code, previous)",
"The first",
"The second"
],
"a": 0
},
{
"q": "What's the advantage of an abstract base exception for a module?",
"w": "Families of errors.",
"o": [
"Callers can catch every error from that module in one catch block",
"It makes exceptions faster",
"Abstract exceptions can't be thrown by accident"
],
"a": 0
}
],
"exOut": "OATS left: 8\nMILK left: only 2 of MILK available; offer 2 instead of 3\nTEAX left: unknown sku TEAX (cause: no key TEAX in stock array)"
},
{
"t": "Warnings, notices and ErrorException",
"m": 12,
"b": "<p>Not every PHP problem is an exception. Many built-in functions emit <strong>warnings</strong> and return <code>false</code> or <code>null</code> instead:</p>\n<pre><code>$x = $undefined;              // Warning: Undefined variable, then continues with null\n$a = []; echo $a['k'];        // Warning: Undefined array key\nfile_get_contents('nope.txt'); // Warning, returns false</code></pre>\n<p>Warnings are easy to miss in production. Converting them into exceptions makes them impossible to ignore:</p>\n<pre><code>set_error_handler(function (int $severity, string $message, string $file, int $line): bool {\n    throw new ErrorException($message, 0, $severity, $file, $line);\n});</code></pre>\n<ul><li>Frameworks like Laravel and Symfony install this kind of handler for you.</li><li>Error levels: <code>E_WARNING</code>, <code>E_NOTICE</code>, <code>E_DEPRECATED</code>, <code>E_USER_*</code> (from <code>trigger_error</code>). <code>error_reporting</code> chooses which are reported; <code>display_errors</code> whether they're shown (off in production; log them instead).</li><li>Prefer functions that throw: <code>json_decode(..., flags: JSON_THROW_ON_ERROR)</code>, PDO in exception mode (Level 5).</li><li>The <code>@</code> operator suppresses warnings; avoid it (it hides real problems).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nset_error_handler(function (int $severity, string $message, string $file, int $line): bool {\n    throw new ErrorException($message, 0, $severity, $file, $line);\n});\n\n$stock = ['OATS' => 10];\ntry {\n    echo $stock['TEA'], \"\\n\";\n} catch (ErrorException $e) {\n    echo \"caught: \", $e->getMessage(), \" (warning: \", var_export($e->getSeverity() === E_WARNING, true), \")\\n\";\n}\n\ntry {\n    $data = json_decode('{\"qty\": 3', true, flags: JSON_THROW_ON_ERROR);\n} catch (JsonException $e) {\n    echo \"JsonException: \", $e->getMessage(), \"\\n\";\n}\n\n$ok = json_decode('{\"qty\": 3}', true, flags: JSON_THROW_ON_ERROR);\necho \"qty \", $ok['qty'], \"\\n\";\n\ntry {\n    trigger_error(\"stock count is stale\", E_USER_WARNING);\n} catch (ErrorException $e) {\n    echo \"user warning: \", $e->getMessage(), \"\\n\";\n}\nrestore_error_handler();\necho \"handler restored\\n\";",
"task": "<p>Install an error handler that throws <code>ErrorException</code>. Then write <code>function priceOf(array $catalog, string $sku): int</code> that simply returns <code>$catalog[$sku]</code> (no checks). For the SKUs <code>[\"OATS\", \"COFFEE\", \"TEA\"]</code> against <code>['OATS' =&gt; 349, 'TEA' =&gt; 450]</code>, print each price or <code>error: Undefined array key \"COFFEE\"</code> using <code>$e-&gt;getMessage()</code>. Then decode the JSON <code>'{\"sku\": \"OATS\", \"qty\": }'</code> with <code>JSON_THROW_ON_ERROR</code> and print <code>bad json: Syntax error</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/set_error_handler/.test(code) && /ErrorException/.test(code), \"Convert warnings with set_error_handler and ErrorException.\");\nassert(/JSON_THROW_ON_ERROR/.test(code), \"Use JSON_THROW_ON_ERROR.\");\nassert(out.trim() === \"349\\nerror: Undefined array key \\\"COFFEE\\\"\\n450\\nbad json: Syntax error\", \"Check the four lines.\");",
"h": "set_error_handler(fn(int $s, string $m, string $f, int $l) => throw new ErrorException($m, 0, $s, $f, $l));",
"s": "<?php\n\ndeclare(strict_types=1);\n\nset_error_handler(function (int $severity, string $message, string $file, int $line): bool {\n    throw new ErrorException($message, 0, $severity, $file, $line);\n});\n\nfunction priceOf(array $catalog, string $sku): int\n{\n    return $catalog[$sku];\n}\n\n$catalog = ['OATS' => 349, 'TEA' => 450];\nforeach ([\"OATS\", \"COFFEE\", \"TEA\"] as $sku) {\n    try {\n        echo priceOf($catalog, $sku), \"\\n\";\n    } catch (ErrorException $e) {\n        echo \"error: \", $e->getMessage(), \"\\n\";\n    }\n}\ntry {\n    json_decode('{\"sku\": \"OATS\", \"qty\": }', true, flags: JSON_THROW_ON_ERROR);\n} catch (JsonException $e) {\n    echo \"bad json: \", $e->getMessage(), \"\\n\";\n}",
"deeper": "<p>Without the handler, <code>priceOf($catalog, \"COFFEE\")</code> would print a warning (or log it, in production) and then return... nothing valid: the <code>null</code> fails the <code>int</code> return type with a TypeError a line later, far from the real cause. Turning the warning into an exception reports the actual problem at the actual line.</p>\n<p>This course's test runner shows warnings in the output (like PHP's development settings on your Mac), so code in the lessons is written to produce none.</p>",
"terms": [
[
"warning",
"A non-fatal diagnostic; execution continues."
],
[
"set_error_handler",
"Installs a function called for warnings and notices."
],
[
"ErrorException",
"An exception representing a PHP error, with a severity."
],
[
"JSON_THROW_ON_ERROR",
"Makes json_decode/json_encode throw JsonException."
]
],
"mistakes": [
"Using @ to silence warnings.",
"Ignoring false returns from file and JSON functions.",
"display_errors on in production."
],
"recap": [
"Warnings don't stop execution.",
"set_error_handler → ErrorException.",
"JSON_THROW_ON_ERROR.",
"Log errors; don't display them in production."
],
"qs": [
{
"q": "Does a PHP warning stop the script?",
"w": "That's why they're easy to miss.",
"o": [
"No, execution continues after it",
"Yes, always"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The warning became an exception.",
"p": 1,
"c": "<?php\nset_error_handler(fn($s, $m) => throw new ErrorException($m));\ntry { $a = []; echo $a[5]; } catch (ErrorException $e) { echo \"caught\\n\"; }",
"a": "caught"
},
{
"q": "What's printed?",
"w": "Without the flag, failure is a quiet null.",
"p": 1,
"c": "<?php\nvar_dump(json_decode('{bad'));",
"a": "NULL"
},
{
"q": "Which flag makes json_decode throw on invalid input?",
"w": "JsonException.",
"a": "JSON_THROW_ON_ERROR"
},
{
"q": "Why avoid the @ operator?",
"w": "Suppression hides bugs.",
"o": [
"It hides warnings that point to real problems",
"It's deprecated",
"It slows down every function"
],
"a": 0
},
{
"q": "What should display_errors be in production?",
"w": "Never show internals to users.",
"o": [
"Off, with errors logged instead",
"On, so users can report bugs"
],
"a": 0
}
],
"exOut": "caught: Undefined array key \"TEA\" (warning: true)\nJsonException: Syntax error\nqty 3\nuser warning: stock count is stale\nhandler restored"
},
{
"t": "The type system in depth",
"m": 14,
"b": "<p>PHP's types have grown into a capable system. Declare them everywhere and let the engine check:</p>\n<table><tr><th>Type</th><th>Meaning</th></tr>\n<tr><td><code>?string</code></td><td>string or null</td></tr><tr><td><code>int|float</code></td><td>union</td></tr><tr><td><code>Countable&amp;ArrayAccess</code></td><td>intersection: must implement both</td></tr><tr><td><code>(A&amp;B)|null</code></td><td>DNF type (8.2)</td></tr><tr><td><code>mixed</code></td><td>anything (be explicit about not knowing)</td></tr><tr><td><code>void</code> / <code>never</code></td><td>returns nothing / never returns (always throws or exits)</td></tr><tr><td><code>static</code> / <code>self</code></td><td>the called class / the declaring class</td></tr><tr><td><code>iterable</code>, <code>callable</code>, <code>object</code></td><td>broad pseudo-types</td></tr><tr><td><code>true</code>, <code>false</code>, <code>null</code></td><td>literal standalone types (8.2)</td></tr></table>\n<ul><li>Typed class constants arrived in 8.3: <code>const int TAX_BP = 725;</code></li><li>Arrays can't say what they contain (<code>array</code> only). Docblocks fill the gap for static analysers: <code>/** @param list&lt;LineItem&gt; $lines */</code>, <code>@return array&lt;string, int&gt;</code>.</li><li>A <code>never</code> function is perfect for \"fail with a message\" helpers: the analyser knows code after it is unreachable.</li><li><code>get_debug_type</code> helps write precise error messages.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction fail(string $msg): never\n{\n    throw new UnexpectedValueException($msg);\n}\n\nfunction toCents(int|float|string $amount): int\n{\n    return match (true) {\n        is_int($amount) => $amount,\n        is_float($amount) => (int) round($amount * 100),\n        is_string($amount) && preg_match('/^\\d+\\.\\d{2}$/', $amount) === 1 => (int) str_replace('.', '', $amount),\n        default => fail(\"can't convert \" . get_debug_type($amount) . \" \\\"$amount\\\"\"),\n    };\n}\n\nfunction firstOf(Countable&ArrayAccess $c): mixed\n{\n    return count($c) > 0 ? $c[0] : null;\n}\n\nclass Model\n{\n    public static function create(): static\n    {\n        return new static();\n    }\n}\n\nfinal class Order extends Model\n{\n    const int MAX_LINES = 50;\n}\n\nforeach ([349, 4.5, \"12.99\", \"abc\"] as $v) {\n    try {\n        echo toCents($v), \"\\n\";\n    } catch (UnexpectedValueException $e) {\n        echo $e->getMessage(), \"\\n\";\n    }\n}\necho firstOf(new ArrayObject(['first', 'second'])), \"\\n\";\necho get_class(Order::create()), \" max \", Order::MAX_LINES, \"\\n\";\ntry {\n    toCents(null);\n} catch (TypeError $e) {\n    echo \"TypeError for null\\n\";\n}",
"task": "<p>Write <code>function parseQuantity(int|string $q): int</code> that accepts an int, or a digit string (<code>ctype_digit</code>), returning an int from 1 to 99; any other value calls a <code>function invalid(string $why): never</code> helper that throws <code>InvalidArgumentException</code>. Messages: <code>quantity 0 out of range</code>, <code>not a number: \"3x\"</code>. For <code>[3, \"12\", 0, \"3x\"]</code> print <code>3</code>, <code>12</code>, <code>quantity 0 out of range</code>, <code>not a number: \"3x\"</code>; then call it with <code>4.5</code> inside a try and print <code>TypeError</code> by catching it (strict types rejects floats here).</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/int\\s*\\|\\s*string\\s+\\$q/.test(code), \"Type the parameter int|string.\");\nassert(/:\\s*never/.test(code), \"Write a never-returning helper.\");\nassert(out.trim() === \"3\\n12\\nquantity 0 out of range\\nnot a number: \\\"3x\\\"\\nTypeError\", \"Check the five lines.\");",
"h": "$n = is_int($q) ? $q : (ctype_digit($q) ? (int) $q : invalid(\"not a number: \\\"$q\\\"\"));",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction invalid(string $why): never\n{\n    throw new InvalidArgumentException($why);\n}\n\nfunction parseQuantity(int|string $q): int\n{\n    $n = is_int($q) ? $q : (ctype_digit($q) ? (int) $q : invalid(\"not a number: \\\"$q\\\"\"));\n    if ($n < 1 || $n > 99) {\n        invalid(\"quantity $n out of range\");\n    }\n    return $n;\n}\n\nforeach ([3, \"12\", 0, \"3x\"] as $q) {\n    try {\n        echo parseQuantity($q), \"\\n\";\n    } catch (InvalidArgumentException $e) {\n        echo $e->getMessage(), \"\\n\";\n    }\n}\ntry {\n    parseQuantity(4.5);\n} catch (TypeError $e) {\n    echo \"TypeError\\n\";\n}",
"deeper": "<p>Even with <code>strict_types</code>, an int is accepted where a float is expected (widening is safe), but not the reverse: a float with a fractional part would lose data, so <code>4.5</code> for <code>int|string</code> is a TypeError.</p>\n<p>Return type <code>static</code> lets a parent method declare \"returns an instance of whichever subclass it was called on\", which fluent builders and ORMs rely on (<code>Order::create()</code> gives an Order, not a Model).</p>",
"terms": [
[
"union type",
"A|B accepting either type."
],
[
"intersection type",
"A&B requiring both interfaces."
],
[
"never",
"A return type for functions that never return normally."
],
[
"mixed",
"Any type at all."
],
[
"static return type",
"The class the method was called on."
]
],
"mistakes": [
"mixed or no type where a precise type is possible.",
"Arrays as untyped grab-bags instead of classes or docblock shapes.",
"void for functions that always throw (use never)."
],
"recap": [
"?T, A|B, A&B, mixed, never, static.",
"Typed constants (8.3).",
"Docblocks for array element types.",
"get_debug_type in messages."
],
"qs": [
{
"q": "What's printed?",
"w": "int is accepted for float even in strict mode.",
"p": 1,
"c": "<?php\ndeclare(strict_types=1);\nfunction f(float $x): float { return $x * 2; }\necho f(3), \"\\n\";",
"a": "6"
},
{
"q": "What does the return type never mean?",
"w": "No normal return.",
"o": [
"The function always throws or exits",
"The function returns null",
"The function is never called"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Union types keep the original type.",
"p": 1,
"c": "<?php\nfunction t(int|string $x): string { return get_debug_type($x); }\necho t(5), \" \", t(\"5\"), \"\\n\";",
"a": "int string"
},
{
"q": "What does the type Countable&ArrayAccess require?",
"w": "Intersection.",
"o": [
"An object implementing both interfaces",
"Either interface",
"An array"
],
"a": 0
},
{
"q": "What's printed?",
"w": "static is the called class.",
"p": 1,
"c": "<?php\nclass A { public static function make(): static { return new static(); } }\nclass B extends A {}\necho get_class(B::make()), \"\\n\";",
"a": "B"
},
{
"q": "How do you tell static analysers what an array contains?",
"w": "PHP signatures can't express it.",
"o": [
"With docblock types like @param list<LineItem>",
"With array<LineItem> in the signature",
"It isn't possible"
],
"a": 0
}
],
"exOut": "349\n450\n1299\ncan't convert string \"abc\"\nfirst\nOrder max 50\nTypeError for null"
},
{
"t": "Null safety and result values",
"m": 12,
"b": "<p><code>null</code> is the most common source of runtime errors (\"Call to a member function on null\"). PHP gives you tools to handle it deliberately:</p>\n<pre><code>$city = $order?-&gt;customer?-&gt;address?-&gt;city;   // nullsafe: null if any link is null\n$name = $customer?-&gt;name ?? 'guest';         // combine with ??\n$item = $repo-&gt;find($id) ?? throw new OrderNotFound($id);</code></pre>\n<p>For operations that fail <em>normally</em> (a coupon that doesn't apply, a lookup that misses), an exception can be heavy. Alternatives:</p>\n<ul><li>Return <code>?T</code> (null for \"not found\") and let the caller decide.</li><li>Return a small <strong>result object</strong> carrying either a value or a reason: <code>CouponResult::applied(500)</code> / <code>CouponResult::rejected('minimum $25')</code>.</li><li>Rule of thumb: exceptions for things that shouldn't happen in a correct flow (bad input, broken invariants, outages); return values for expected outcomes the caller must branch on.</li><li>Guard clauses (return early on bad cases) keep the happy path unindented.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfinal class Address\n{\n    public function __construct(public string $city)\n    {\n    }\n}\n\nfinal class Customer\n{\n    public function __construct(public string $name, public ?Address $address = null)\n    {\n    }\n}\n\nfinal readonly class CouponResult\n{\n    private function __construct(public bool $ok, public int $discount, public string $reason)\n    {\n    }\n\n    public static function applied(int $discount): self\n    {\n        return new self(true, $discount, '');\n    }\n\n    public static function rejected(string $reason): self\n    {\n        return new self(false, 0, $reason);\n    }\n}\n\nfunction applyCoupon(string $code, int $subtotal): CouponResult\n{\n    if ($code === 'FIVEOFF') {\n        return $subtotal >= 2500 ? CouponResult::applied(500) : CouponResult::rejected('minimum $25.00');\n    }\n    if ($code === 'SAVE10') {\n        return CouponResult::applied(intdiv($subtotal + 5, 10));\n    }\n    return CouponResult::rejected(\"unknown code $code\");\n}\n\n$customers = [new Customer('Nigel', new Address('Fresno')), new Customer('Ana'), null];\nforeach ($customers as $c) {\n    echo $c?->address?->city ?? 'no city', \" / \", $c?->name ?? 'guest', \"\\n\";\n}\nforeach ([['FIVEOFF', 3396], ['FIVEOFF', 1686], ['SAVE10', 1686], ['BOGUS', 100]] as [$code, $sub]) {\n    $r = applyCoupon($code, $sub);\n    echo $code, \": \", $r->ok ? \"-{$r->discount}\" : \"rejected ({$r->reason})\", \"\\n\";\n}",
"task": "<p>Write <code>function findDriver(array $drivers, string $id): ?array</code> returning the driver or <code>null</code>, and <code>function assign(array $drivers, string $id, string $order): string</code> using guard clauses: unknown driver → <code>\"no driver $id\"</code>; driver with <code>'active' =&gt; false</code> → <code>\"$name is off shift\"</code>; driver already holding 3 orders → <code>\"$name is full\"</code>; otherwise <code>\"$order -&gt; $name\"</code>. Then print the vehicle of driver d2 using <code>?-&gt;</code> on a nullable object (the starter's <code>vehicleOf</code>) with <code>?? 'on foot'</code>. Expected: <code>ord-7 -&gt; Ana</code>, <code>Ben is off shift</code>, <code>Cy is full</code>, <code>no driver d9</code>, <code>on foot</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\nfinal class Vehicle\n{\n    public function __construct(public string $kind)\n    {\n    }\n}\n\nfunction vehicleOf(string $id): ?Vehicle\n{\n    return $id === 'd1' ? new Vehicle('van') : null;\n}\n\n$drivers = [\n    'd1' => ['name' => 'Ana', 'active' => true, 'orders' => 1],\n    'd2' => ['name' => 'Ben', 'active' => false, 'orders' => 0],\n    'd3' => ['name' => 'Cy', 'active' => true, 'orders' => 3],\n];",
"ck": "assert(/\\?array/.test(code), \"findDriver returns ?array.\");\nassert(/\\?->/.test(code), \"Use the nullsafe operator.\");\nassert(out.trim() === \"ord-7 -> Ana\\nBen is off shift\\nCy is full\\nno driver d9\\non foot\", \"Check the five lines.\");",
"h": "echo vehicleOf('d2')?->kind ?? 'on foot', \"\\n\";",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfinal class Vehicle\n{\n    public function __construct(public string $kind)\n    {\n    }\n}\n\nfunction vehicleOf(string $id): ?Vehicle\n{\n    return $id === 'd1' ? new Vehicle('van') : null;\n}\n\n$drivers = [\n    'd1' => ['name' => 'Ana', 'active' => true, 'orders' => 1],\n    'd2' => ['name' => 'Ben', 'active' => false, 'orders' => 0],\n    'd3' => ['name' => 'Cy', 'active' => true, 'orders' => 3],\n];\n\nfunction findDriver(array $drivers, string $id): ?array\n{\n    return $drivers[$id] ?? null;\n}\n\nfunction assign(array $drivers, string $id, string $order): string\n{\n    $d = findDriver($drivers, $id);\n    if ($d === null) {\n        return \"no driver $id\";\n    }\n    if (!$d['active']) {\n        return \"{$d['name']} is off shift\";\n    }\n    if ($d['orders'] >= 3) {\n        return \"{$d['name']} is full\";\n    }\n    return \"$order -> {$d['name']}\";\n}\n\nforeach ([['d1', 'ord-7'], ['d2', 'ord-8'], ['d3', 'ord-9'], ['d9', 'ord-10']] as [$id, $order]) {\n    echo assign($drivers, $id, $order), \"\\n\";\n}\necho vehicleOf('d2')?->kind ?? 'on foot', \"\\n\";",
"deeper": "<p>Tony Hoare called null references his \"billion-dollar mistake\". PHP's answer is to make nullability visible in types (<code>?Vehicle</code>) so you, your editor and static analysers know exactly where a null can appear, and then to make handling it concise with <code>?-&gt;</code> and <code>??</code>.</p>\n<p>The private constructor plus two named constructors in <code>CouponResult</code> guarantees a result is either applied (with a discount) or rejected (with a reason), never a confusing mix.</p>",
"terms": [
[
"nullsafe operator (?->)",
"Short-circuits to null when the left side is null."
],
[
"guard clause",
"An early return handling an edge case."
],
[
"result object",
"A return value representing success or a reason for failure."
],
[
"nullable type",
"A type that also allows null, written ?T."
]
],
"mistakes": [
"Calling methods on possibly-null values without ?-> or checks.",
"Exceptions for routine, expected outcomes.",
"Deeply nested ifs instead of guard clauses."
],
"recap": [
"?-> and ??.",
"?T return for \"not found\".",
"Result objects for expected failures.",
"Guard clauses."
],
"qs": [
{
"q": "What's printed?",
"w": "Short-circuits to null.",
"p": 1,
"c": "<?php\n$o = null;\necho $o?->name ?? \"none\", \"\\n\";",
"a": "none"
},
{
"q": "What's printed?",
"w": "next is null.",
"p": 1,
"c": "<?php\nclass A { public ?A $next = null; public string $v = \"x\"; }\n$a = new A();\nvar_dump($a->next?->v);",
"a": "NULL"
},
{
"q": "When is a result value usually better than an exception?",
"w": "Exceptions for the exceptional.",
"o": [
"For expected outcomes the caller must branch on, like a rejected coupon",
"For database outages",
"For broken invariants"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A strict null check treats 0 as a value.",
"p": 1,
"c": "<?php\nfunction f(?int $x): string {\n    if ($x === null) { return \"missing\"; }\n    return \"got $x\";\n}\necho f(null), \" \", f(0), \"\\n\";",
"a": "missing got 0"
},
{
"q": "Which symbol makes a type nullable?",
"w": "?string.",
"a": "?"
},
{
"q": "What is a guard clause?",
"w": "Keeps the happy path flat.",
"o": [
"An early return that handles an edge case before the main logic",
"A try/catch around a function",
"A type declaration"
],
"a": 0
}
],
"exOut": "Fresno / Nigel\nno city / Ana\nno city / guest\nFIVEOFF: -500\nFIVEOFF: rejected (minimum $25.00)\nSAVE10: -169\nBOGUS: rejected (unknown code BOGUS)"
},
{
"t": "Level project: a payment processor",
"m": 40,
"project": true,
"b": "<p>The checkout payment processor from the Go course, using PHP exceptions. Requirements:</p>\n<ul><li><code>interface PaymentMethod { name(): string; charge(int $cents): string; }</code> with <code>GiftCard</code> (a balance; charges what it can and throws <code>InsufficientFundsException</code> with readonly <code>charged</code> and <code>remaining</code>), <code>Card</code> (throws <code>CardDeclinedException</code> with readonly <code>reason</code> (not <code>code</code>, which Exception already uses) and <code>retryable</code>: numbers ending 0000 are \"stolen\", charges over $500 a retryable \"limit\"; implements <code>Refundable</code>) and <code>Cash</code> (always succeeds).</li><li>Both exceptions extend an abstract <code>PaymentException</code>. <code>PaymentFailedException</code> is thrown when methods run out, chaining the last decline as <code>$previous</code>.</li><li><code>pay(int $total, array $methods): Receipt</code>: on InsufficientFunds record the partial charge and continue; on a non-retryable decline skip remaining cards but continue with other methods; declines are noted on the receipt.</li><li><code>Receipt</code> implements <code>Stringable</code>.</li></ul>\n<pre><code>order 1: gift card $20.00, card 4417 $42.50\norder 2: cash $35.00 (card 0000 declined: stolen)\norder 3: failed: pay: card 4417 declined: limit (retryable): no payment methods left, $700.00 owed\nvoid order 1: refunded ch-4417-4250</code></pre>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfinal class InsufficientFundsException extends RuntimeException\n{\n    public function __construct(public readonly int $charged, public readonly int $remaining)\n    {\n        parent::__construct(\"charged $charged, $remaining remaining\");\n    }\n}\n\ntry {\n    throw new InsufficientFundsException(2000, 4250);\n} catch (InsufficientFundsException $e) {\n    echo $e->charged, \" \", $e->remaining, \" | \", $e->getMessage(), \"\\n\";\n}",
"task": "<p>Implement the processor and the demo: order 1 pays 6250 with a $20 gift card then card 4111111111114417; order 2 pays 3500 with card 4000000000000000 then cash; order 3 pays 70000 with card 4417 only; finally void order 1 by refunding every payment whose method is <code>Refundable</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/interface\\s+PaymentMethod/.test(code) && /interface\\s+Refundable/.test(code), \"Declare PaymentMethod and Refundable.\");\nassert(/abstract\\s+class\\s+PaymentException/.test(code), \"Use an abstract PaymentException base.\");\nassert(/instanceof\\s+Refundable/.test(code), \"Discover refunds with instanceof.\");\nassert(out.trim() === \"order 1: gift card $20.00, card 4417 $42.50\\norder 2: cash $35.00 (card 0000 declined: stolen)\\norder 3: failed: pay: card 4417 declined: limit (retryable): no payment methods left, $700.00 owed\\nvoid order 1: refunded ch-4417-4250\", \"Check the four lines.\");",
"h": "} catch (CardDeclinedException $e) { $last = new RuntimeException(\"{$m->name()} {$e->getMessage()}\", 0, $e); $notes[] = $last->getMessage(); if (!$e->retryable) { $cardsBlocked = true; } }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction money(int $c): string\n{\n    return sprintf('$%d.%02d', intdiv($c, 100), $c % 100);\n}\n\ninterface PaymentMethod\n{\n    public function name(): string;\n    public function charge(int $cents): string;\n}\n\ninterface Refundable\n{\n    public function refund(string $ref): string;\n}\n\nabstract class PaymentException extends RuntimeException\n{\n}\n\nfinal class InsufficientFundsException extends PaymentException\n{\n    public function __construct(public readonly int $charged, public readonly int $remaining, public readonly string $ref)\n    {\n        parent::__construct(sprintf('charged %s, %s remaining', money($charged), money($remaining)));\n    }\n}\n\nfinal class CardDeclinedException extends PaymentException\n{\n    public function __construct(public readonly string $reason, public readonly bool $retryable = false)\n    {\n        parent::__construct(\"declined: $reason\" . ($retryable ? \" (retryable)\" : \"\"));\n    }\n}\n\nfinal class PaymentFailedException extends PaymentException\n{\n}\n\nfinal class GiftCard implements PaymentMethod\n{\n    public function __construct(private int $balance)\n    {\n    }\n\n    public function name(): string\n    {\n        return \"gift card\";\n    }\n\n    public function charge(int $cents): string\n    {\n        if ($this->balance >= $cents) {\n            $this->balance -= $cents;\n            return \"gc\";\n        }\n        $charged = $this->balance;\n        $this->balance = 0;\n        throw new InsufficientFundsException($charged, $cents - $charged, \"gc\");\n    }\n}\n\nfinal class Card implements PaymentMethod, Refundable\n{\n    public function __construct(private string $number)\n    {\n    }\n\n    private function last4(): string\n    {\n        return substr($this->number, -4);\n    }\n\n    public function name(): string\n    {\n        return \"card \" . $this->last4();\n    }\n\n    public function charge(int $cents): string\n    {\n        if (str_ends_with($this->number, \"0000\")) {\n            throw new CardDeclinedException(\"stolen\");\n        }\n        if ($cents > 50000) {\n            throw new CardDeclinedException(\"limit\", true);\n        }\n        return \"ch-{$this->last4()}-$cents\";\n    }\n\n    public function refund(string $ref): string\n    {\n        return \"refunded $ref\";\n    }\n}\n\nfinal class Cash implements PaymentMethod\n{\n    public function name(): string\n    {\n        return \"cash\";\n    }\n\n    public function charge(int $cents): string\n    {\n        return \"cash\";\n    }\n}\n\nfinal class Receipt implements Stringable\n{\n    /** @var list<array{method: PaymentMethod, cents: int, ref: string}> */\n    public array $payments = [];\n    /** @var list<string> */\n    public array $notes = [];\n\n    public function __toString(): string\n    {\n        $parts = array_map(fn(array $p) => $p['method']->name() . \" \" . money($p['cents']), $this->payments);\n        $s = implode(\", \", $parts);\n        return $this->notes === [] ? $s : $s . \" (\" . implode(\"; \", $this->notes) . \")\";\n    }\n}\n\nfunction pay(int $total, array $methods): Receipt\n{\n    $receipt = new Receipt();\n    $remaining = $total;\n    $cardsBlocked = false;\n    $last = null;\n    foreach ($methods as $m) {\n        if ($remaining === 0) {\n            break;\n        }\n        if ($m instanceof Card && $cardsBlocked) {\n            continue;\n        }\n        try {\n            $ref = $m->charge($remaining);\n            $receipt->payments[] = ['method' => $m, 'cents' => $remaining, 'ref' => $ref];\n            $remaining = 0;\n        } catch (InsufficientFundsException $e) {\n            $receipt->payments[] = ['method' => $m, 'cents' => $e->charged, 'ref' => $e->ref];\n            $remaining = $e->remaining;\n        } catch (CardDeclinedException $e) {\n            $last = new RuntimeException(\"{$m->name()} {$e->getMessage()}\", 0, $e);\n            $receipt->notes[] = $last->getMessage();\n            if (!$e->retryable) {\n                $cardsBlocked = true;\n            }\n        }\n    }\n    if ($remaining > 0) {\n        $prefix = $last === null ? \"pay: \" : \"pay: {$last->getMessage()}: \";\n        throw new PaymentFailedException($prefix . \"no payment methods left, \" . money($remaining) . \" owed\", 0, $last);\n    }\n    return $receipt;\n}\n\n$card = new Card(\"4111111111114417\");\n$r1 = pay(6250, [new GiftCard(2000), $card]);\necho \"order 1: $r1\\n\";\n$r2 = pay(3500, [new Card(\"4000000000000000\"), new Cash()]);\necho \"order 2: $r2\\n\";\ntry {\n    pay(70000, [$card]);\n} catch (PaymentFailedException $e) {\n    echo \"order 3: failed: \", $e->getMessage(), \"\\n\";\n}\nforeach ($r1->payments as $p) {\n    if ($p['method'] instanceof Refundable) {\n        echo \"void order 1: \", $p['method']->refund($p['ref']), \"\\n\";\n    }\n}",
"deeper": "<p>The Go version used error values and <code>errors.As</code>; here the same decisions are catch blocks. The trade-off is visible: PHP's control flow is shorter, but nothing in <code>charge(int): string</code> tells you it can throw two kinds of exception. That's what the <code>PaymentException</code> base and docblocks (<code>@throws</code>) are for.</p>\n<p>The partial gift-card charge is modelled as an exception carrying data. Arguably it's an expected outcome, and a result object (previous lesson) would be cleaner. Try refactoring <code>charge</code> to return a <code>ChargeResult</code> and compare the two designs.</p>",
"terms": [
[
"exception as control flow",
"Using exceptions to signal outcomes the caller handles."
],
[
"@throws",
"A docblock tag documenting exceptions a function may throw."
],
[
"chained cause",
"The previous exception carried by a wrapping exception."
]
],
"mistakes": [
"Catching PaymentException before its subclasses.",
"Forgetting to skip cards after a non-retryable decline.",
"Losing the decline when throwing PaymentFailedException."
],
"recap": [
"Interfaces for methods, instanceof for capabilities.",
"Custom exceptions with readonly data.",
"Chaining with $previous.",
"Receipt as Stringable."
],
"mac": "<p>On your Mac, add a <code>StoreCredit</code> method that implements both interfaces, and a retry: when a card's decline is retryable, try once more for half the amount before moving on.</p>",
"qs": [
{
"q": "How much does the gift card cover in order 1?",
"w": "Its whole balance.",
"a": "$20.00"
},
{
"q": "Why does order 2 succeed with cash?",
"w": "Cards blocked; cash continues.",
"o": [
"A non-retryable decline only blocks further cards, not other methods",
"Cash is always tried first",
"The stolen card is retried"
],
"a": 0
},
{
"q": "Which exception's message starts \"pay:\"?",
"w": "Thrown when methods run out.",
"o": [
"PaymentFailedException",
"CardDeclinedException",
"InsufficientFundsException"
],
"a": 0
},
{
"q": "How is the refundable payment found when voiding?",
"w": "Capability discovery.",
"o": [
"$p['method'] instanceof Refundable",
"By checking the name string",
"By catching an exception"
],
"a": 0
},
{
"q": "What would $e->getPrevious() return for order 3's exception?",
"w": "Chained cause.",
"o": [
"The RuntimeException wrapping the card decline",
"null",
"The gift card"
],
"a": 0
},
{
"q": "How many cents does order 3 still owe?",
"w": "Nothing was charged.",
"a": "70000"
}
],
"exOut": "2000 4250 | charged 2000, 4250 remaining"
}
],
"predict": [
{
"c": "<?php\ntry { throw new DomainException(\"d\"); }\ncatch (RuntimeException $e) { echo \"runtime\"; }\ncatch (LogicException $e) { echo \"logic\"; }\necho \"\\n\";",
"o": [
"logic",
"runtime"
],
"a": "logic",
"why": "DomainException is a LogicException."
},
{
"c": "<?php\nfunction f(): int {\n    try { throw new Exception(\"x\"); }\n    catch (Exception $e) { return 1; }\n    finally { echo \"F\"; }\n}\necho f(), \"\\n\";",
"o": [
"F1",
"1F"
],
"a": "F1",
"why": "finally runs before the value is printed."
},
{
"c": "<?php\n$e = new RuntimeException(\"outer\", 0, new LogicException(\"inner\"));\necho get_class($e->getPrevious()), \"\\n\";",
"o": [
"LogicException",
"RuntimeException"
],
"a": "LogicException",
"why": "The chained cause."
},
{
"c": "<?php\n$r = null;\necho $r?->total() ?? 0, \"\\n\";",
"o": [
"0",
"An error"
],
"a": "0",
"why": "Nullsafe skips the call."
},
{
"c": "<?php\ntry { [] > 0 ? throw new Exception(\"a\") : throw new Exception(\"b\"); }\ncatch (Exception $e) { echo $e->getMessage(), \"\\n\"; }",
"o": [
"a",
"b"
],
"a": "a",
"why": "An array compares greater than an int."
},
{
"c": "<?php\ndeclare(strict_types=1);\nfunction f(int $x): int { return $x; }\ntry { f(\"5\"); } catch (TypeError $e) { echo \"TypeError\\n\"; }",
"o": [
"TypeError",
"5"
],
"a": "TypeError",
"why": "Strict types."
},
{
"c": "<?php\n$count = 0;\nforeach ([1, 0, 2] as $d) {\n    try { intdiv(10, $d); } catch (DivisionByZeroError) { $count++; }\n}\necho $count, \"\\n\";",
"o": [
"1",
"0"
],
"a": "1",
"why": "A catch without a variable (PHP 8)."
},
{
"c": "<?php\necho json_encode(json_decode('[1, 2', true)), \"\\n\";",
"o": [
"null",
"[1,2]"
],
"a": "null",
"why": "Invalid JSON decodes to null without the throw flag."
},
{
"c": "<?php\nclass E1 extends Exception {}\nclass E2 extends E1 {}\ntry { throw new E2(); } catch (E1 $e) { echo get_class($e), \"\\n\"; }",
"o": [
"E2",
"E1"
],
"a": "E2",
"why": "The real class is E2."
},
{
"c": "<?php\nfunction g(): never { throw new LogicException(\"stop\"); }\ntry { g(); echo \"after\"; } catch (LogicException $e) { echo $e->getMessage(); }\necho \"\\n\";",
"o": [
"stop",
"afterstop"
],
"a": "stop",
"why": "never returns."
}
],
"bugs": [
{
"c": "<?php\nfunction parseQty(string $s): int\n{\n    $q = filter_var($s, FILTER_VALIDATE_INT);\n    if ($q === false) {\n        new InvalidArgumentException(\"bad quantity\");\n    }\n    return $q;\n}\n\ntry {\n    echo parseQty(\"two\"), \"\\n\";\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage(), \"\\n\";\n}",
"o": "bad quantity",
"tip": "The exception is created but never thrown, so false reaches the int return type (TypeError). Add throw.",
"fix": "<?php\nfunction parseQty(string $s): int\n{\n    $q = filter_var($s, FILTER_VALIDATE_INT);\n    if ($q === false) {\n        throw new InvalidArgumentException(\"bad quantity\");\n    }\n    return $q;\n}\n\ntry {\n    echo parseQty(\"two\"), \"\\n\";\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage(), \"\\n\";\n}"
},
{
"c": "<?php\ntry {\n    throw new InvalidArgumentException(\"bad sku\");\n} catch (Exception $e) {\n    echo \"general: \", $e->getMessage(), \"\\n\";\n} catch (InvalidArgumentException $e) {\n    echo \"invalid: \", $e->getMessage(), \"\\n\";\n}",
"o": "invalid: bad sku",
"tip": "The general catch comes first and matches everything. Put the specific type first.",
"fix": "<?php\ntry {\n    throw new InvalidArgumentException(\"bad sku\");\n} catch (InvalidArgumentException $e) {\n    echo \"invalid: \", $e->getMessage(), \"\\n\";\n} catch (Exception $e) {\n    echo \"general: \", $e->getMessage(), \"\\n\";\n}"
},
{
"c": "<?php\nfunction load(string $json): array\n{\n    return json_decode($json, true);\n}\n\ntry {\n    $data = load('{\"qty\": }');\n    echo $data['qty'], \"\\n\";\n} catch (JsonException $e) {\n    echo \"bad json\\n\";\n}",
"o": "bad json",
"tip": "Without JSON_THROW_ON_ERROR, json_decode returns null (and the array return type fails with a TypeError). Pass the flag.",
"fix": "<?php\nfunction load(string $json): array\n{\n    return json_decode($json, true, flags: JSON_THROW_ON_ERROR);\n}\n\ntry {\n    $data = load('{\"qty\": }');\n    echo $data['qty'], \"\\n\";\n} catch (JsonException $e) {\n    echo \"bad json\\n\";\n}"
},
{
"c": "<?php\ntry {\n    echo strlen([]), \"\\n\";\n} catch (Exception $e) {\n    echo \"caught\\n\";\n}",
"o": "caught",
"tip": "TypeError is an Error, not an Exception, so it escapes. Catch TypeError (or Throwable).",
"fix": "<?php\ntry {\n    echo strlen([]), \"\\n\";\n} catch (TypeError $e) {\n    echo \"caught\\n\";\n}"
},
{
"c": "<?php\nfinal class StockException extends RuntimeException\n{\n    public function __construct(public readonly int $available)\n    {\n    }\n}\n\ntry {\n    throw new StockException(2);\n} catch (StockException $e) {\n    echo \"only \", $e->available, \": \", $e->getMessage(), \"\\n\";\n}",
"o": "only 2: insufficient stock",
"tip": "The constructor never calls parent::__construct, so the message is empty. Pass the message to the parent.",
"fix": "<?php\nfinal class StockException extends RuntimeException\n{\n    public function __construct(public readonly int $available)\n    {\n        parent::__construct(\"insufficient stock\");\n    }\n}\n\ntry {\n    throw new StockException(2);\n} catch (StockException $e) {\n    echo \"only \", $e->available, \": \", $e->getMessage(), \"\\n\";\n}"
},
{
"c": "<?php\nfunction save(): string\n{\n    try {\n        throw new RuntimeException(\"disk full\");\n    } catch (RuntimeException $e) {\n        throw new LogicException(\"save failed\");\n    }\n}\n\ntry {\n    save();\n} catch (LogicException $e) {\n    echo $e->getMessage(), \" (\", $e->getPrevious()?->getMessage() ?? \"cause lost\", \")\\n\";\n}",
"o": "save failed (disk full)",
"tip": "The wrapping exception doesn't pass $previous, so the cause is lost. Chain it.",
"fix": "<?php\nfunction save(): string\n{\n    try {\n        throw new RuntimeException(\"disk full\");\n    } catch (RuntimeException $e) {\n        throw new LogicException(\"save failed\", 0, $e);\n    }\n}\n\ntry {\n    save();\n} catch (LogicException $e) {\n    echo $e->getMessage(), \" (\", $e->getPrevious()?->getMessage() ?? \"cause lost\", \")\\n\";\n}"
},
{
"c": "<?php\nclass Customer { public function __construct(public ?string $city = null) {} }\n\nfunction cityOf(?Customer $c): string\n{\n    if ($c->city === null) {\n        return \"unknown\";\n    }\n    return $c->city;\n}\n\necho cityOf(null), \"\\n\";",
"o": "unknown",
"tip": "$c itself can be null, and reading a property on null raises a warning (\"Attempt to read property on null\"). Use ?-> so a missing customer is handled too.",
"fix": "<?php\nclass Customer { public function __construct(public ?string $city = null) {} }\n\nfunction cityOf(?Customer $c): string\n{\n    return $c?->city ?? \"unknown\";\n}\n\necho cityOf(null), \"\\n\";"
},
{
"c": "<?php\nfunction divide(int $a, int $b): int\n{\n    try {\n        return intdiv($a, $b);\n    } finally {\n        return -1;\n    }\n}\n\necho divide(10, 2), \"\\n\";",
"o": "5",
"tip": "A return in finally overrides the try's return (and would swallow exceptions). Remove it.",
"fix": "<?php\nfunction divide(int $a, int $b): int\n{\n    return intdiv($a, $b);\n}\n\necho divide(10, 2), \"\\n\";"
}
]
});
