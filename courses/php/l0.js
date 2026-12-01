/* generated from course-src/php/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "PHP basics",
"blurb": "Your first PHP programs: echo and the <?php tag, variables and types, arithmetic and PHP's type juggling (== versus ===), strings with interpolation and heredoc, formatted output with printf and number_format, if, match and the null-coalescing operator, loops, and constants and safe parsing of text, ending with a shift-pay calculator.",
"lessons": [
{
"t": "What PHP is",
"m": 10,
"b": "<p><strong>PHP</strong> was created by Rasmus Lerdorf in 1994 to build his personal home page; it now runs a large share of the web, including WordPress (about 40% of all websites), Wikipedia, and apps built with Laravel and Symfony. Modern PHP (version 8) is fast, has a strong type system you can opt into, and runs both web pages and command-line scripts.</p>\n<pre><code>&lt;?php                         // every PHP file starts in PHP mode with this tag\n\necho \"Hello, Nigel!\\n\";        // echo prints; \\n is a newline in double quotes\nprint \"print works too\\n\";</code></pre>\n<ul><li>Code lives between <code>&lt;?php</code> and the end of the file (pure PHP files omit the closing <code>?&gt;</code> tag).</li><li>Statements end with semicolons. Variables start with <code>$</code>.</li><li><code>echo</code> takes several comma-separated values; <code>.</code> joins strings (<code>\"a\" . \"b\"</code>).</li><li>PHP is <strong>interpreted</strong>: <code>php main.php</code> runs the file directly, with no build step. OPcache keeps compiled bytecode in memory on servers, so it's fast.</li><li>Comments: <code>//</code> and <code>#</code> for one line, <code>/* ... */</code> for blocks.</li></ul>",
"ex": "<?php\n\necho \"Hello, Nigel!\\n\";\necho \"PHP runs \", \"comma-separated \", \"values\", \"\\n\";\necho \"Strings join \" . \"with a dot\\n\";\necho 6 * 7, \" is the answer\\n\";\nprint \"print works too\\n\";\n$language = \"PHP\";\necho \"Learning $language \" . PHP_MAJOR_VERSION . \"\\n\";",
"task": "<p>Print exactly two lines: <code>I am learning PHP</code> and <code>Version 8</code>, where the 8 comes from the constant <code>PHP_MAJOR_VERSION</code> joined with <code>.</code> or passed as a separate echo argument (not typed as text).</p>",
"st": "<?php",
"ck": "assert(/echo|print/.test(code), \"Use echo.\");\nassert(/PHP_MAJOR_VERSION/.test(code), \"Use PHP_MAJOR_VERSION for the version number.\");\nassert(out.trim() === \"I am learning PHP\\nVersion 8\", \"Print exactly:\\nI am learning PHP\\nVersion 8\");",
"h": "echo \"Version \" . PHP_MAJOR_VERSION . \"\\n\";",
"s": "<?php\n\necho \"I am learning PHP\\n\";\necho \"Version \" . PHP_MAJOR_VERSION . \"\\n\";",
"deeper": "<p>PHP began as a templating language embedded in HTML, which is why files start with an opening tag: anything outside <code>&lt;?php ... ?&gt;</code> is sent to the browser as-is. Command-line scripts and modern frameworks keep everything inside PHP mode.</p>\n<p>The language changed a lot in PHP 7 (2015: roughly twice as fast, scalar type declarations) and PHP 8 (2020: JIT compiler, match, named arguments, enums, readonly properties). Old tutorials can teach outdated habits; this course uses PHP 8.3 style throughout.</p>",
"terms": [
[
"<?php",
"The tag that switches a file into PHP mode."
],
[
"echo",
"Outputs one or more values."
],
[
". (concatenation)",
"Joins strings."
],
[
"interpreter",
"A program that runs source code directly."
]
],
"mistakes": [
"Forgetting the $ on variables.",
"Using + to join strings (that's arithmetic).",
"A closing ?> followed by stray whitespace (sends unwanted output)."
],
"recap": [
"<?php at the top.",
"echo a, b; and \"x\" . \"y\".",
"$variables.",
"php main.php runs it."
],
"qs": [
{
"q": "What's printed?",
"w": "echo prints its arguments back to back.",
"p": 1,
"c": "<?php\necho \"a\", 1, \"b\", \"\\n\";",
"a": "a1b"
},
{
"q": "Which operator joins two strings in PHP?",
"w": "+ adds numbers.",
"o": [
".",
"+",
"&"
],
"a": 0
},
{
"q": "What's printed?",
"w": "* binds before .",
"p": 1,
"c": "<?php\n$x = 5;\necho \"x is \" . $x * 2 . \"\\n\";",
"a": "x is 10"
},
{
"q": "Who created PHP?",
"w": "1994.",
"o": [
"Rasmus Lerdorf",
"Guido van Rossum",
"Brendan Eich"
],
"a": 0
},
{
"q": "Which character starts every variable name?",
"w": "$name.",
"a": "$"
},
{
"q": "Does PHP need a separate compile step before running a script?",
"w": "Interpreted (with bytecode caching).",
"o": [
"No, php main.php runs it directly",
"Yes, phpc main.php first"
],
"a": 0
}
],
"exOut": "Hello, Nigel!\nPHP runs comma-separated values\nStrings join with a dot\n42 is the answer\nprint works too\nLearning PHP 8"
},
{
"t": "Variables and types",
"m": 12,
"b": "<p>PHP variables don't declare types; values do. The basic types:</p>\n<table><tr><th>Type</th><th>Examples</th></tr>\n<tr><td>int</td><td><code>42</code>, <code>-7</code>, <code>1_000_000</code></td></tr><tr><td>float</td><td><code>18.5</code>, <code>1.5e3</code></td></tr><tr><td>string</td><td><code>'oats'</code>, <code>\"oats\"</code></td></tr><tr><td>bool</td><td><code>true</code>, <code>false</code></td></tr><tr><td>null</td><td><code>null</code> (no value)</td></tr><tr><td>array</td><td><code>[1, 2]</code>, <code>['sku' =&gt; 'OATS']</code> (Level 1)</td></tr></table>\n<ul><li><code>gettype($x)</code> and <code>get_debug_type($x)</code> report the type; <code>var_dump($x)</code> shows type and value, the standard debugging tool.</li><li>A variable can hold different types over time (dynamic typing). From Level 4 you'll add <strong>type declarations</strong> to functions so PHP checks them.</li><li>Using a variable that was never assigned raises a warning; check with <code>isset($x)</code> or use <code>$x ?? 'default'</code>.</li><li>Constants: <code>const TAX_BP = 725;</code> (UPPER_CASE by convention).</li></ul>",
"ex": "<?php\n\n$tips = 1250;\n$rate = 18.50;\n$name = \"Nigel\";\n$onShift = true;\n$manager = null;\necho get_debug_type($tips), \" \", get_debug_type($rate), \" \", get_debug_type($name), \" \",\n     get_debug_type($onShift), \" \", get_debug_type($manager), \"\\n\";\nvar_dump($tips, $rate, $onShift);\n$tips = \"twelve fifty\";\necho get_debug_type($tips), \"\\n\";\necho isset($manager) ? \"has manager\" : \"no manager\", \"\\n\";\necho $missing ?? \"default\", \"\\n\";\nconst MAX_ORDERS = 40;\necho MAX_ORDERS, \"\\n\";",
"task": "<p>Create <code>$store = \"Downtown\"</code>, <code>$deliveries = 14</code>, <code>$rating = 4.8</code> and <code>$late = null</code>. Add 3 to deliveries with <code>+=</code>. Print <code>Downtown 17 4.8</code>, then the types of the four variables with <code>get_debug_type</code> separated by spaces (<code>string int float null</code>), then <code>late: none</code> using <code>??</code>.</p>",
"st": "<?php",
"ck": "assert(/\\+=\\s*3/.test(code), \"Add 3 with +=.\");\nassert(/get_debug_type/.test(code), \"Use get_debug_type.\");\nassert(/\\?\\?/.test(code), \"Use ?? for the late value.\");\nassert(out.trim() === \"Downtown 17 4.8\\nstring int float null\\nlate: none\", \"Check the three lines.\");",
"h": "echo \"late: \", $late ?? \"none\", \"\\n\";",
"s": "<?php\n\n$store = \"Downtown\";\n$deliveries = 14;\n$rating = 4.8;\n$late = null;\n$deliveries += 3;\necho \"$store $deliveries $rating\\n\";\necho get_debug_type($store), \" \", get_debug_type($deliveries), \" \", get_debug_type($rating), \" \", get_debug_type($late), \"\\n\";\necho \"late: \", $late ?? \"none\", \"\\n\";",
"deeper": "<p><code>get_debug_type</code> (PHP 8) returns modern names like <code>int</code> and <code>float</code>; the older <code>gettype</code> says <code>integer</code> and <code>double</code>. <code>var_dump</code> is what you reach for when a value isn't what you expect: it shows the exact type and length of strings.</p>\n<p><code>??</code> (null coalescing) returns the left side unless it's null or unset, without a warning. It's the PHP way to supply defaults.</p>",
"terms": [
[
"dynamic typing",
"Types belong to values, not variables."
],
[
"var_dump",
"Prints a value's type and contents for debugging."
],
[
"null",
"The value meaning \"nothing\"."
],
[
"??",
"Null coalescing: the left value, or the right one if the left is null or unset."
]
],
"mistakes": [
"Reading unset variables (warnings).",
"Relying on gettype names (integer, double) in comparisons.",
"Typos in variable names creating new variables."
],
"recap": [
"int, float, string, bool, null, array.",
"get_debug_type, var_dump.",
"isset and ??.",
"const for constants."
],
"qs": [
{
"q": "What's printed?",
"w": "3.0 is a float; \"3\" is a string.",
"p": 1,
"c": "<?php\necho get_debug_type(3.0), \" \", get_debug_type(\"3\"), \"\\n\";",
"a": "float string"
},
{
"q": "What does $x ?? 'none' return when $x is null?",
"w": "Null coalescing.",
"o": [
"'none'",
"null",
"A warning"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A variable can change type.",
"p": 1,
"c": "<?php\n$a = 10;\n$a = \"ten\";\necho strlen($a), \"\\n\";",
"a": "3"
},
{
"q": "Which function shows both a value's type and its contents?",
"w": "The standard debug tool.",
"a": "var_dump"
},
{
"q": "What's printed?",
"w": "isset is false for null.",
"p": 1,
"c": "<?php\n$name = null;\necho isset($name) ? \"set\" : \"unset\", \"\\n\";",
"a": "unset"
},
{
"q": "What's the naming convention for constants?",
"w": "const TAX_BP = 725.",
"o": [
"UPPER_CASE",
"camelCase",
"$prefixed"
],
"a": 0
}
],
"exOut": "int float string bool null\nint(1250)\nfloat(18.5)\nbool(true)\nstring\nno manager\ndefault\n40"
},
{
"t": "Numbers, == and ===",
"m": 12,
"b": "<p>PHP converts between types automatically in many places (\"type juggling\"), which is convenient and occasionally surprising:</p>\n<pre><code>\"5\" + 3          // 8 (the string is converted)\n7 / 2            // 3.5 (/ always gives a float unless exact)\nintdiv(7, 2)     // 3\n7 % 2            // 1\nround(2.675, 2)  // 2.68, number_format(1234.5, 2) // \"1,234.50\"\n\n0 == \"0\"         // true   loose comparison converts types\n\"abc\" == 0       // false  (PHP 8; it was true in PHP 7!)\n\"1\" === 1        // false  strict comparison: type AND value</code></pre>\n<ul><li>Always prefer <code>===</code> and <code>!==</code>: they never convert, so no surprises.</li><li>Integer overflow turns into a float silently (<code>PHP_INT_MAX + 1</code> is a float).</li><li>Floats are binary, so <code>0.1 + 0.2 == 0.3</code> is false. Keep money in integer cents.</li><li>Casts: <code>(int)</code>, <code>(float)</code>, <code>(string)</code>, <code>(bool)</code>; <code>(int) 9.99</code> is 9 (truncates).</li></ul>",
"ex": "<?php\n\nvar_dump(\"5\" + 3, 7 / 2, 6 / 2, intdiv(7, 2), 7 % 2);\nvar_dump(0 == \"0\", \"abc\" == 0, \"1\" === 1, 1 === 1);\nvar_dump(0.1 + 0.2 == 0.3, abs(0.1 + 0.2 - 0.3) < 1e-9);\necho round(2.675, 2), \" \", number_format(1234.5, 2), \" \", (int) 9.99, \"\\n\";\nvar_dump(PHP_INT_MAX + 1 > PHP_INT_MAX, is_float(PHP_INT_MAX + 1));\n$cents = 1999 * 3;\necho intdiv($cents, 100), \".\", str_pad((string) ($cents % 100), 2, \"0\", STR_PAD_LEFT), \"\\n\";",
"task": "<p>A delivery pays 250 cents plus 62 cents per mile, with miles 8.4. Compute the pay in whole cents with <code>round()</code> and cast it to <code>int</code>: print <code>771</code>. Print it as dollars and cents using <code>intdiv</code> and <code>%</code>: <code>$7.71</code>. Then compare the form input <code>\"771\"</code> with the int: print <code>loose: true, strict: false</code> using <code>var_export</code>-style text (write <code>true</code>/<code>false</code> with a ternary).</p>",
"st": "<?php\n\n$miles = 8.4;",
"ck": "assert(/round\\(/.test(code) && /\\(int\\)/.test(code), \"Round, then cast with (int).\");\nassert(/intdiv\\(/.test(code), \"Use intdiv for the dollars.\");\nassert(/===/.test(code) && /[^=!]==[^=]/.test(code), \"Compare with both == and ===.\");\nassert(out.trim() === \"771\\n$7.71\\nloose: true, strict: false\", \"Check the three lines.\");",
"h": "$pay = (int) round(250 + 62 * $miles);",
"s": "<?php\n\n$miles = 8.4;\n$pay = (int) round(250 + 62 * $miles);\necho $pay, \"\\n\";\necho \"$\" . intdiv($pay, 100) . \".\" . str_pad((string) ($pay % 100), 2, \"0\", STR_PAD_LEFT), \"\\n\";\n$input = \"771\";\necho \"loose: \" . ($input == $pay ? \"true\" : \"false\") . \", strict: \" . ($input === $pay ? \"true\" : \"false\"), \"\\n\";",
"deeper": "<p>Form fields, URL parameters and database results often arrive as strings, so <code>\"771\" == 771</code> being true looks helpful. But loose comparison has caused real security bugs (for example, password hashes compared with <code>==</code> that look like numbers). Convert input explicitly once, then compare strictly.</p>\n<p>PHP 8 made string-to-number comparisons saner: a non-numeric string compared with a number is now compared as strings, so <code>\"abc\" == 0</code> is false.</p>",
"terms": [
[
"type juggling",
"PHP's automatic conversion between types."
],
[
"loose comparison",
"== comparing after converting types."
],
[
"strict comparison",
"=== comparing type and value."
],
[
"intdiv",
"Integer division discarding the remainder."
]
],
"mistakes": [
"== where === is meant.",
"Floats for money.",
"Expecting / to truncate like other languages."
],
"recap": [
"/ gives floats; intdiv for integers.",
"=== and !== by default.",
"(int) truncates; round() rounds.",
"Money in cents."
],
"qs": [
{
"q": "What's printed?",
"w": "/ gives a float.",
"p": 1,
"c": "<?php\necho 7 / 2, \" \", intdiv(7, 2), \"\\n\";",
"a": "3.5 3"
},
{
"q": "What does \"1\" === 1 evaluate to?",
"w": "Different types.",
"o": [
"false",
"true"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The leading number is used.",
"p": 1,
"c": "<?php\necho (int) \"42 apples\" + 8, \"\\n\";",
"a": "50"
},
{
"q": "Which operator compares both type and value?",
"w": "And !== for not-identical.",
"a": "==="
},
{
"q": "What's printed?",
"w": "PHP 8 rules.",
"p": 1,
"c": "<?php\nvar_dump(\"abc\" == 0);",
"a": "bool(false)"
},
{
"q": "What happens when an int exceeds PHP_INT_MAX?",
"w": "Silent conversion.",
"o": [
"It becomes a float",
"It wraps to negative",
"PHP throws an error"
],
"a": 0
}
],
"exOut": "int(8)\nfloat(3.5)\nint(3)\nint(3)\nint(1)\nbool(true)\nbool(false)\nbool(false)\nbool(true)\nbool(false)\nbool(true)\n2.68 1,234.50 9\nbool(false)\nbool(true)\n59.97"
},
{
"t": "Strings",
"m": 14,
"b": "<p>PHP has rich string support:</p>\n<pre><code>$item = 'oat milk';                  // single quotes: literal, no interpolation\necho \"Buy $item\\n\";                   // double quotes: variables and \\n escapes\necho \"Total: {$order['total']}\\n\";    // braces for array elements and expressions\n$note = &lt;&lt;&lt;TXT\n    Order for $name\n    Deliver by 6pm\n    TXT;                              // heredoc: multi-line, interpolated (closing indent is removed)\n\nstrlen($s); strtoupper($s); ucwords($s); trim($s); str_pad($s, 8);\nstr_contains($s, \"milk\"); str_starts_with($s, \"SKU-\"); str_replace(\"a\", \"b\", $s);\nexplode(\",\", \"a,b,c\"); implode(\", \", $parts); substr($s, 0, 3); strpos($s, \"-\");</code></pre>\n<ul><li><code>strlen</code> counts <strong>bytes</strong>; for UTF-8 text use the <code>mb_</code> functions: <code>mb_strlen</code>, <code>mb_strtoupper</code>, <code>mb_substr</code>.</li><li>Strings are mutable values but copied on assignment (copy-on-write).</li><li><code>$s[0]</code> gives the first byte; <code>$s[-1]</code> the last.</li><li><code>strpos</code> returns <code>false</code> when not found and <code>0</code> when found at the start: always compare with <code>=== false</code>.</li></ul>",
"ex": "<?php\n\n$item = 'oat milk';\n$name = \"Nigel\";\n$order = ['total' => 1299];\necho 'Single: $item\\n', \"\\n\";\necho \"Double: $item, total {$order['total']}\\n\";\n$note = <<<TXT\n    Order for $name\n    Deliver by 6pm\n    TXT;\necho $note, \"\\n\";\n$s = \"café\";\necho strlen($s), \" \", mb_strlen($s), \" \", mb_strtoupper($s), \"\\n\";\n$parts = explode(\",\", \" SKU-1042, oat milk , 3 \");\n$parts = array_map('trim', $parts);\necho implode(\"|\", $parts), \"\\n\";\nvar_dump(str_starts_with($parts[0], \"SKU-\"), strpos(\"SKU-1042\", \"S\"), strpos(\"SKU\", \"x\"));\necho ucwords(\"rolled oats\"), \" \", str_pad(\"7\", 3, \"0\", STR_PAD_LEFT), \" \", substr(\"SKU-1042\", 4), \"\\n\";",
"task": "<p>Clean up a customer name and make a pickup code. Given <code>$raw = \"  josé ramírez \";</code>: trim it, capitalise each word with <code>mb_convert_case($s, MB_CASE_TITLE)</code> and print <code>José Ramírez</code>; print its byte length and character count (<code>14 12</code>); then build a pickup code from the first character of each word (<code>mb_substr</code>) plus the character count: <code>JR12</code>.</p>",
"st": "<?php\n\n$raw = \"  josé ramírez \";",
"ck": "assert(/mb_convert_case/.test(code) && /mb_strlen/.test(code) && /mb_substr/.test(code), \"Use the mb_ functions for UTF-8 text.\");\nassert(out.trim() === \"José Ramírez\\n14 12\\nJR12\", \"Check the three lines.\");",
"h": "foreach (explode(\" \", $name) as $w) { $code .= mb_substr($w, 0, 1); }",
"s": "<?php\n\n$raw = \"  josé ramírez \";\n$name = mb_convert_case(trim($raw), MB_CASE_TITLE);\necho $name, \"\\n\";\n$chars = mb_strlen($name);\necho strlen($name), \" \", $chars, \"\\n\";\n$code = \"\";\nforeach (explode(\" \", $name) as $word) {\n    $code .= mb_substr($word, 0, 1);\n}\necho $code . $chars, \"\\n\";",
"deeper": "<p>Using <code>ucwords</code> or <code>substr</code> on UTF-8 text works for plain English but breaks on accented letters: <code>substr(\"é\", 0, 1)</code> returns half a character. Anywhere user names, addresses or product descriptions appear, use the <code>mb_</code> functions.</p>\n<p>The same exercise appears in the Go and Rust courses: 12 characters, 14 bytes, because é and í take two bytes each in UTF-8.</p>",
"terms": [
[
"interpolation",
"Inserting variables into double-quoted strings."
],
[
"heredoc",
"A multi-line string literal with interpolation (<<<TAG)."
],
[
"multibyte (mb_) functions",
"String functions aware of UTF-8 characters."
],
[
"copy-on-write",
"Copies are made only when a value is modified."
]
],
"mistakes": [
"strpos(...) == false instead of === false.",
"strlen on UTF-8 text.",
"Expecting interpolation in single quotes."
],
"recap": [
"'literal' vs \"interpolated $vars\".",
"heredoc for multi-line text.",
"explode, implode, trim, str_contains.",
"mb_ functions for Unicode."
],
"qs": [
{
"q": "What's printed?",
"w": "Single quotes don't interpolate.",
"p": 1,
"c": "<?php\n$x = 5;\necho '$x', \" $x\", \"\\n\";",
"a": "$x 5"
},
{
"q": "Why compare strpos(...) with === false?",
"w": "Position 0 is falsy.",
"o": [
"It returns 0 when found at the start, and 0 == false is true",
"strpos returns a string",
"== doesn't work on functions"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Bytes versus characters.",
"p": 1,
"c": "<?php\necho strlen(\"héllo\"), \" \", mb_strlen(\"héllo\"), \"\\n\";",
"a": "6 5"
},
{
"q": "Which function splits a string into an array by a delimiter?",
"w": "implode joins.",
"a": "explode"
},
{
"q": "What's printed?",
"w": "Split then join.",
"p": 1,
"c": "<?php\necho implode(\"-\", explode(\" \", \"oat milk bar\")), \"\\n\";",
"a": "oat-milk-bar"
},
{
"q": "What does $s[-1] give?",
"w": "Negative offsets count from the end.",
"o": [
"The last byte of the string",
"An error",
"The string reversed"
],
"a": 0
}
],
"exOut": "Single: $item\\n\nDouble: oat milk, total 1299\nOrder for Nigel\nDeliver by 6pm\n5 4 CAFÉ\nSKU-1042|oat milk|3\nbool(true)\nint(0)\nbool(false)\nRolled Oats 007 1042"
},
{
"t": "Formatted output",
"m": 12,
"b": "<p><code>printf</code> prints with a format; <code>sprintf</code> returns the string; <code>number_format</code> adds thousands separators:</p>\n<table><tr><th>Format</th><th>Meaning</th></tr>\n<tr><td><code>%d</code></td><td>integer</td></tr><tr><td><code>%s</code></td><td>string</td></tr><tr><td><code>%.2f</code></td><td>float with 2 decimals</td></tr><tr><td><code>%5d</code> <code>%-10s</code></td><td>right/left aligned in a width</td></tr><tr><td><code>%05d</code></td><td>zero-padded</td></tr><tr><td><code>%x</code> <code>%b</code></td><td>hex, binary</td></tr><tr><td><code>%%</code></td><td>a literal %</td></tr><tr><td><code>%1$s</code></td><td>argument by position</td></tr></table>\n<pre><code>printf(\"%-10s %3d %8.2f\\n\", \"bananas\", 6, 1.5);\n$line = sprintf(\"$%d.%02d\", intdiv($c, 100), $c % 100);\nnumber_format(1234567.891, 2)        // \"1,234,567.89\"\nnumber_format(1234.5, 2, ',', '.')   // \"1.234,50\" (European style)</code></pre>\n<ul><li><code>str_pad</code> pads strings; <code>str_repeat(\"-\", 20)</code> draws lines.</li><li><code>printf</code> returns the number of bytes written.</li></ul>",
"ex": "<?php\n\n$item = \"oat milk\";\n$qty = 3;\n$price = 4.29;\nprintf(\"%s x%d at $%.2f\\n\", $item, $qty, $price);\nprintf(\"|%-10s|%6.2f|%04d|\\n\", \"rice\", 8.5, 42);\nprintf(\"%1\\$s and %1\\$s again, %2\\$d%%\\n\", \"echo\", 50);\n$line = sprintf(\"total $%.2f\", $qty * $price);\necho $line, \" (\", strlen($line), \" chars)\\n\";\necho number_format(1234567.891, 2), \" \", number_format(1234.5, 2, ',', '.'), \"\\n\";\necho str_repeat(\"-\", 12), \"\\n\";\n$c = 1205;\necho sprintf(\"$%d.%02d\", intdiv($c, 100), $c % 100), \"\\n\";",
"task": "<p>Print an aligned receipt with <code>printf</code>: names left-aligned in 10, quantity right-aligned in 3, price right-aligned in 8 with 2 decimals, single spaces between, then a total line built with <code>sprintf</code>. Items: bananas ×6 at 0.25, coffee ×1 at 11.99, eggs ×2 at 3.49.</p>\n<pre><code>bananas      6     1.50\ncoffee       1    11.99\neggs         2     6.98\nTOTAL $20.47</code></pre>",
"st": "<?php\n\n$items = [[\"bananas\", 6, 0.25], [\"coffee\", 1, 11.99], [\"eggs\", 2, 3.49]];",
"ck": "assert(/printf\\(\\s*\"%-10s %3d %8\\.2f\\\\n\"/.test(code), \"Use the format \\\"%-10s %3d %8.2f\\\\n\\\".\");\nassert(/sprintf\\(/.test(code), \"Build the total with sprintf.\");\nassert(out.replace(/\\s+$/, \"\") === \"bananas      6     1.50\\ncoffee       1    11.99\\neggs         2     6.98\\nTOTAL $20.47\", \"Check the alignment and totals.\");",
"h": "foreach ($items as [$name, $qty, $price]) { printf(\"%-10s %3d %8.2f\\n\", $name, $qty, $qty * $price); }",
"s": "<?php\n\n$items = [[\"bananas\", 6, 0.25], [\"coffee\", 1, 11.99], [\"eggs\", 2, 3.49]];\n$total = 0;\nforeach ($items as [$name, $qty, $price]) {\n    $line = $qty * $price;\n    $total += $line;\n    printf(\"%-10s %3d %8.2f\\n\", $name, $qty, $line);\n}\necho \"TOTAL \" . sprintf(\"$%.2f\", $total), \"\\n\";",
"deeper": "<p><code>foreach ($items as [$name, $qty, $price])</code> destructures each inner array into variables, a PHP 7.1 feature that keeps loops readable.</p>\n<p>In a format string, <code>$</code> followed by a letter would start a variable inside double quotes; <code>$%.2f</code> is safe because <code>%</code> isn't a valid variable-name character. When in doubt, use single quotes for format strings.</p>",
"terms": [
[
"printf",
"Prints formatted output."
],
[
"sprintf",
"Returns a formatted string."
],
[
"number_format",
"Formats a number with grouped thousands."
],
[
"format specifier",
"A % directive like %d or %.2f."
]
],
"mistakes": [
"%d for floats (truncates).",
"Variables accidentally interpolated in double-quoted format strings.",
"number_format results used in arithmetic (they're strings with commas)."
],
"recap": [
"printf / sprintf with %d %s %.2f %-10s %05d.",
"number_format for display.",
"str_pad, str_repeat."
],
"qs": [
{
"q": "What's printed?",
"w": "Right then left aligned.",
"p": 1,
"c": "<?php\nprintf(\"[%5s][%-5s]\\n\", \"ab\", \"ab\");",
"a": "[   ab][ab   ]"
},
{
"q": "Which function returns a formatted string instead of printing it?",
"w": "printf prints.",
"a": "sprintf"
},
{
"q": "What's printed?",
"w": "Zero-padded width 3; one decimal.",
"p": 1,
"c": "<?php\necho sprintf(\"%03d-%.1f\", 7, 2.75), \"\\n\";",
"a": "007-2.8"
},
{
"q": "What's printed?",
"w": "Grouped thousands.",
"p": 1,
"c": "<?php\necho number_format(9876543.2, 2), \"\\n\";",
"a": "9,876,543.20"
},
{
"q": "How do you print a literal percent sign with printf?",
"w": "One % starts a specifier.",
"o": [
"%%",
"\\%",
"%p"
],
"a": 0
},
{
"q": "Can number_format's result be used safely in arithmetic?",
"w": "Format last.",
"o": [
"No, it's a display string with separators",
"Yes, it's a float"
],
"a": 0
}
],
"exOut": "oat milk x3 at $4.29\n|rice      |  8.50|0042|\necho and echo again, 50%\ntotal $12.87 (12 chars)\n1,234,567.89 1.234,50\n------------\n$12.05"
},
{
"t": "if, match and null handling",
"m": 12,
"b": "<p>PHP's conditionals:</p>\n<pre><code>if ($cents &gt;= 10000) {\n    $tier = \"gold\";\n} elseif ($cents &gt;= 5000) {\n    $tier = \"silver\";\n} else {\n    $tier = \"standard\";\n}\n\n$rate = match ($day) {              // PHP 8: an expression, strict (===), no fall-through\n    \"Sat\", \"Sun\" =&gt; 1.5,\n    default =&gt; 1.0,\n};\n\n$fee = match (true) {               // ranges with match(true)\n    $miles &lt; 3 =&gt; 299,\n    $miles &lt; 8 =&gt; 499,\n    default =&gt; 799,\n};\n\n$label = $vip ? \"VIP\" : \"standard\"; // ternary\n$name = $input ?? \"guest\";          // null coalescing\n$name ??= \"guest\";                  // assign if null</code></pre>\n<ul><li><code>match</code> compares strictly and throws an <code>UnhandledMatchError</code> if nothing matches and there's no <code>default</code>; prefer it to <code>switch</code>, which compares loosely and falls through without <code>break</code>.</li><li>Falsy values: <code>false</code>, <code>0</code>, <code>0.0</code>, <code>\"\"</code>, <code>\"0\"</code>, <code>[]</code>, <code>null</code>. Be explicit (<code>$x !== null</code>, <code>$s !== \"\"</code>) when <code>\"0\"</code> or <code>0</code> are valid.</li><li><code>?-&gt;</code> (nullsafe) calls a method only if the object isn't null (Level 3).</li></ul>",
"ex": "<?php\n\nfunction tier(int $cents): string\n{\n    if ($cents >= 10000) {\n        return \"gold\";\n    } elseif ($cents >= 5000) {\n        return \"silver\";\n    }\n    return \"standard\";\n}\n\necho tier(12000), \" \", tier(5000), \" \", tier(4999), \"\\n\";\nforeach ([\"Mon\", \"Sat\"] as $day) {\n    $rate = match ($day) {\n        \"Sat\", \"Sun\" => 1.5,\n        default => 1.0,\n    };\n    echo \"$day $rate\\n\";\n}\nforeach ([1, 5, 12] as $miles) {\n    echo match (true) {\n        $miles < 3 => 299,\n        $miles < 8 => 499,\n        default => 799,\n    }, \" \";\n}\necho \"\\n\";\n$input = null;\n$name = $input ?? \"guest\";\necho $name, \" \", (bool) \"0\" ? \"truthy\" : \"falsy\", \"\\n\";\ntry {\n    echo match (\"Tue\") { \"Sat\" => 1.5 };\n} catch (\\UnhandledMatchError $e) {\n    echo \"no match for Tue\\n\";\n}",
"task": "<p>Write <code>function deliveryFee(float $miles, bool $rush, bool $member): int</code> using <code>match (true)</code> for distance (under 3: 299, under 8: 499, otherwise 799), adding 200 for rush and halving with <code>intdiv</code> for members; and <code>function dayType(string $day): string</code> using <code>match</code> with <code>\"Sat\", \"Sun\"</code> in one arm. Print <code>299 699 499 weekend weekday</code> for (2.5, false, false), (5, true, false), (12, true, true), \"Sun\", \"Tue\".</p>",
"st": "<?php",
"ck": "assert(/match\\s*\\(\\s*true\\s*\\)/.test(code), \"Use match (true) for distance.\");\nassert(/\"Sat\"\\s*,\\s*\"Sun\"\\s*=>/.test(code), \"List \\\"Sat\\\", \\\"Sun\\\" in one arm.\");\nassert(out.trim() === \"299 699 499 weekend weekday\", \"Print 299 699 499 weekend weekday.\");",
"h": "$fee = match (true) { $miles < 3 => 299, $miles < 8 => 499, default => 799 };",
"s": "<?php\n\nfunction deliveryFee(float $miles, bool $rush, bool $member): int\n{\n    $fee = match (true) {\n        $miles < 3 => 299,\n        $miles < 8 => 499,\n        default => 799,\n    };\n    if ($rush) {\n        $fee += 200;\n    }\n    return $member ? intdiv($fee, 2) : $fee;\n}\n\nfunction dayType(string $day): string\n{\n    return match ($day) {\n        \"Sat\", \"Sun\" => \"weekend\",\n        default => \"weekday\",\n    };\n}\n\necho deliveryFee(2.5, false, false), \" \", deliveryFee(5, true, false), \" \", deliveryFee(12, true, true), \" \",\n     dayType(\"Sun\"), \" \", dayType(\"Tue\"), \"\\n\";",
"deeper": "<p>Same pricing rules as the Go and Rust lessons, same answers. <code>match</code> is closer to Rust's match than to C's switch: it's an expression, compares with <code>===</code> (so <code>\"1\"</code> won't match <code>1</code>), and fails loudly when no arm applies instead of silently doing nothing.</p>\n<p>The string <code>\"0\"</code> is falsy in PHP, a classic trap with form input: <code>if ($qty)</code> treats a typed \"0\" as missing. Check what you mean: <code>$qty !== \"\"</code>, <code>is_numeric($qty)</code>, <code>$qty !== null</code>.</p>",
"terms": [
[
"match",
"A PHP 8 expression comparing strictly, with no fall-through."
],
[
"UnhandledMatchError",
"Thrown when no match arm applies."
],
[
"ternary",
"cond ? a : b."
],
[
"falsy",
"A value treated as false in a condition."
]
],
"mistakes": [
"switch where match is clearer (loose comparison, fall-through).",
"Relying on truthiness when \"0\" or 0 is valid.",
"Forgetting default in match."
],
"recap": [
"if / elseif / else.",
"match (value) and match (true).",
"?:, ??, ??=.",
"Know the falsy values."
],
"qs": [
{
"q": "What's printed?",
"w": "3 is in the second arm.",
"p": 1,
"c": "<?php\necho match (3) { 1, 2 => \"low\", 3, 4 => \"mid\", default => \"high\" }, \"\\n\";",
"a": "mid"
},
{
"q": "Does match(\"1\") match an arm written as 1?",
"w": "Types must match.",
"o": [
"No, match compares strictly (===)",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "\"0\" is falsy.",
"p": 1,
"c": "<?php\n$qty = \"0\";\necho $qty ? \"has qty\" : \"empty\", \"\\n\";",
"a": "empty"
},
{
"q": "What happens when no match arm applies and there's no default?",
"w": "Fails loudly.",
"o": [
"An UnhandledMatchError is thrown",
"null is returned",
"The first arm runs"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Assigned because it was null.",
"p": 1,
"c": "<?php\n$name = null;\n$name ??= \"guest\";\necho $name, \"\\n\";",
"a": "guest"
},
{
"q": "Which operator returns the right side only when the left is null or unset?",
"w": "Null coalescing.",
"a": "??"
}
],
"exOut": "gold silver standard\nMon 1\nSat 1.5\n299 499 799 \nguest falsy\nno match for Tue"
},
{
"t": "Loops",
"m": 12,
"b": "<p>PHP's loops:</p>\n<pre><code>for ($i = 0; $i &lt; 5; $i++) { }\nwhile ($balance &lt; $goal) { }\ndo { } while ($tries &lt; 3);\nforeach ($tips as $tip) { }                 // values\nforeach ($tips as $i =&gt; $tip) { }           // keys and values\nforeach (range(1, 10, 3) as $n) { }         // 1, 4, 7, 10\nforeach ($prices as &amp;$p) { $p += 50; } unset($p);   // by reference to modify</code></pre>\n<ul><li><code>break</code> and <code>continue</code> take an optional number to affect outer loops: <code>break 2</code>.</li><li><code>range(a, b, step)</code> builds an array of numbers (or letters: <code>range('a', 'e')</code>).</li><li>Looping by value works on a copy of each element; to modify the array, loop by reference (<code>&amp;$p</code>) and <code>unset</code> the reference afterwards, or write back via the key (<code>$prices[$i] = ...</code>), which is clearer.</li><li>Array functions (<code>array_sum</code>, <code>array_filter</code>, <code>array_map</code>) replace many loops (Level 1).</li></ul>",
"ex": "<?php\n\nfor ($i = 0; $i < 3; $i++) {\n    echo $i, \" \";\n}\necho \"\\n\";\n$balance = 100;\n$weeks = 0;\nwhile ($balance < 200) {\n    $balance += 35;\n    $weeks++;\n}\necho \"$weeks weeks to reach $balance\\n\";\nforeach (range(1, 10, 3) as $n) {\n    echo $n, \" \";\n}\necho \"\\n\";\n$prices = [349, 899, 120];\nforeach ($prices as $i => $p) {\n    $prices[$i] = $p * 2;\n}\necho implode(\",\", $prices), \"\\n\";\nforeach ([1, 2, 3] as $a) {\n    foreach ([1, 2, 3] as $b) {\n        if ($a * $b === 4) {\n            echo \"found $a $b\\n\";\n            break 2;\n        }\n    }\n}\n$tries = 0;\ndo {\n    $tries++;\n} while ($tries < 3);\necho \"tries $tries\\n\";",
"task": "<p>A courier's tips: <code>$tips = [450, 0, 320, 875, 0, 610, 200];</code>. Count tipped deliveries (skip zeros with <code>continue</code>); find the first delivery number (1-based, using the key in <code>foreach ($tips as $i =&gt; $t)</code>) at which the running total reaches 1500 (<code>break</code>); then with a <code>while</code> loop count how many more 300-cent tips reach 4000 total. Print <code>5 tipped</code>, <code>1500 reached at delivery 4</code>, <code>need 6 more</code>.</p>",
"st": "<?php\n\n$tips = [450, 0, 320, 875, 0, 610, 200];",
"ck": "assert(/continue/.test(code) && /break/.test(code), \"Use continue and break.\");\nassert(/while\\s*\\(/.test(code), \"Use a while loop.\");\nassert(out.trim() === \"5 tipped\\n1500 reached at delivery 4\\nneed 6 more\", \"Check the three lines.\");",
"h": "$total = array_sum($tips); $more = 0; while ($total < 4000) { $total += 300; $more++; }",
"s": "<?php\n\n$tips = [450, 0, 320, 875, 0, 610, 200];\n$tipped = 0;\nforeach ($tips as $t) {\n    if ($t === 0) {\n        continue;\n    }\n    $tipped++;\n}\necho \"$tipped tipped\\n\";\n$running = 0;\nforeach ($tips as $i => $t) {\n    $running += $t;\n    if ($running >= 1500) {\n        echo \"1500 reached at delivery \" . ($i + 1) . \"\\n\";\n        break;\n    }\n}\n$total = array_sum($tips);\n$more = 0;\nwhile ($total < 4000) {\n    $total += 300;\n    $more++;\n}\necho \"need $more more\\n\";",
"deeper": "<p>Same data and answers as the Go and Rust loop lessons. Arrays in PHP are ordered maps, so the \"index\" in <code>foreach ($tips as $i =&gt; $t)</code> is really the key: 0, 1, 2… for a plain list.</p>\n<p>The by-reference loop <code>foreach ($a as &amp;$v)</code> leaves <code>$v</code> pointing at the last element after the loop. Reusing the name in a later loop then silently overwrites that element, one of PHP's best-known traps; hence <code>unset($v)</code> or writing back through the key.</p>",
"terms": [
[
"foreach",
"Loops over each element (and optionally key) of an array."
],
[
"range",
"Builds an array of numbers or letters."
],
[
"break N / continue N",
"Affect the Nth enclosing loop."
],
[
"by-reference loop",
"foreach ($a as &$v), letting the loop modify elements."
]
],
"mistakes": [
"Modifying $v in a by-value foreach and expecting the array to change.",
"Forgetting unset after a by-reference foreach.",
"Off-by-one with < versus <=."
],
"recap": [
"for, while, do-while, foreach.",
"foreach with keys.",
"break / continue (with levels).",
"range() for sequences."
],
"qs": [
{
"q": "What's printed?",
"w": "range is inclusive.",
"p": 1,
"c": "<?php\n$s = 0;\nforeach (range(1, 4) as $n) {\n    $s += $n;\n}\necho $s, \"\\n\";",
"a": "10"
},
{
"q": "How do you break out of two nested loops at once?",
"w": "The number counts enclosing loops.",
"a": "break 2"
},
{
"q": "What's printed?",
"w": "$v is a copy.",
"p": 1,
"c": "<?php\n$a = [1, 2, 3];\nforeach ($a as $v) {\n    $v *= 10;\n}\necho implode(\",\", $a), \"\\n\";",
"a": "1,2,3"
},
{
"q": "How many times does a do-while body run when its condition is false from the start?",
"w": "The check comes after the body.",
"o": [
"Once",
"Zero times",
"Until a break"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Letters with a step.",
"p": 1,
"c": "<?php\necho implode(\" \", range('a', 'e', 2)), \"\\n\";",
"a": "a c e"
},
{
"q": "Why unset($v) after foreach ($a as &$v)?",
"w": "A classic trap.",
"o": [
"$v still references the last element; reusing it can overwrite that element",
"To free memory",
"PHP requires it"
],
"a": 0
}
],
"exOut": "0 1 2 \n3 weeks to reach 205\n1 4 7 10 \n698,1798,240\nfound 2 2\ntries 3"
},
{
"t": "Constants, functions and parsing input",
"m": 12,
"b": "<p>Real programs read text: form fields, CSV files, command arguments. PHP has tools to parse it safely:</p>\n<pre><code>is_numeric(\"4.29\")                            // true for int or float text\n(int) \"42abc\"                                 // 42: lenient, often too lenient\nfilter_var(\"42\", FILTER_VALIDATE_INT)         // 42, or false if invalid\nfilter_var(\"4.2\", FILTER_VALIDATE_FLOAT)      // 4.2\nfilter_var(\"yes\", FILTER_VALIDATE_BOOL, FILTER_NULL_ON_FAILURE)   // true; null if not a bool word\nctype_digit(\"1042\")                            // true only for all-digit strings\n[$sku, $qty] = explode(\",\", \"OATS,3\");        // destructure parts</code></pre>\n<ul><li>Casting with <code>(int)</code> never fails, which hides bad data (\"4a\" becomes 4). Validate first with <code>filter_var</code> or <code>ctype_digit</code>, then convert.</li><li>Define your own functions with <code>function name($a, $b) { ... }</code>; Level 1 covers them fully.</li><li><code>define('NAME', value)</code> also creates constants, at run time; <code>const</code> is preferred at the top level and inside classes.</li></ul>",
"ex": "<?php\n\nconst TAX_BP = 725;\n\nforeach ([\"42\", \"4a2\", \"-7\", \" 9\", \"1e3\"] as $s) {\n    $v = filter_var($s, FILTER_VALIDATE_INT);\n    echo str_pad(\"\\\"$s\\\"\", 7), \" int: \", var_export($v, true), \", cast: \", (int) $s, \"\\n\";\n}\nvar_dump(ctype_digit(\"1042\"), ctype_digit(\"10.4\"), is_numeric(\"4.29\"));\nvar_dump(filter_var(\"yes\", FILTER_VALIDATE_BOOL, FILTER_NULL_ON_FAILURE), filter_var(\"maybe\", FILTER_VALIDATE_BOOL, FILTER_NULL_ON_FAILURE));\n[$sku, $qty] = explode(\",\", \"OATS,3\");\n$cents = 2000;\necho $sku, \" x\", $qty, \" tax \", intdiv($cents * TAX_BP + 5000, 10000), \"\\n\";",
"task": "<p>Parse the scanner line <code>\"SKU-1042,3,4.29,true\"</code>: split with <code>explode</code> and destructure into <code>[$sku, $qtyText, $priceText, $taxText]</code>; validate the quantity with <code>filter_var(..., FILTER_VALIDATE_INT)</code>, the price with <code>FILTER_VALIDATE_FLOAT</code> and taxable with <code>FILTER_VALIDATE_BOOL</code> (with <code>FILTER_NULL_ON_FAILURE</code>), printing an error and stopping on failure. Convert the price to cents with <code>(int) round($price * 100)</code>, compute the subtotal and tax (const <code>TAX_BP = 725</code>, half up) and print <code>SKU-1042 3 x 429 = 1287 + tax 93</code>. Then validate <code>\"three\"</code> as a quantity and print <code>error: bad quantity</code>.</p>",
"st": "<?php\n\n$line = \"SKU-1042,3,4.29,true\";",
"ck": "assert(/const\\s+TAX_BP\\s*=\\s*725/.test(code), \"Declare const TAX_BP = 725.\");\nassert(/FILTER_VALIDATE_INT/.test(code) && /FILTER_VALIDATE_FLOAT/.test(code) && /FILTER_VALIDATE_BOOL/.test(code), \"Validate with filter_var.\");\nassert(out.trim() === \"SKU-1042 3 x 429 = 1287 + tax 93\\nerror: bad quantity\", \"Check both lines.\");",
"h": "$qty = filter_var($qtyText, FILTER_VALIDATE_INT); if ($qty === false) { echo \"error: bad quantity\\n\"; exit; }",
"s": "<?php\n\nconst TAX_BP = 725;\n\n$line = \"SKU-1042,3,4.29,true\";\n[$sku, $qtyText, $priceText, $taxText] = explode(\",\", $line);\n$qty = filter_var($qtyText, FILTER_VALIDATE_INT);\n$price = filter_var($priceText, FILTER_VALIDATE_FLOAT);\n$taxable = filter_var($taxText, FILTER_VALIDATE_BOOL, FILTER_NULL_ON_FAILURE);\nif ($qty === false || $price === false || $taxable === null) {\n    echo \"error: bad line\\n\";\n} else {\n    $unit = (int) round($price * 100);\n    $sub = $unit * $qty;\n    $tax = $taxable ? intdiv($sub * TAX_BP + 5000, 10000) : 0;\n    echo \"$sku $qty x $unit = $sub + tax $tax\\n\";\n}\nif (filter_var(\"three\", FILTER_VALIDATE_INT) === false) {\n    echo \"error: bad quantity\\n\";\n}",
"deeper": "<p>Note the checks use <code>=== false</code>: <code>filter_var(\"0\", FILTER_VALIDATE_INT)</code> returns <code>0</code>, which is falsy but valid. That's why FILTER_VALIDATE_BOOL needs FILTER_NULL_ON_FAILURE: otherwise \"false\" (valid, returns false) and \"banana\" (invalid, also false) look the same.</p>\n<p>4.29 × 100 is 428.999… in binary floating point, so <code>(int) ($price * 100)</code> would give 428. Rounding first is essential when converting money from text.</p>",
"terms": [
[
"filter_var",
"Validates and converts input according to a filter."
],
[
"FILTER_NULL_ON_FAILURE",
"Makes filters return null (not false) for invalid input."
],
[
"ctype_digit",
"True if every character is a digit."
],
[
"destructuring",
"Assigning array parts to variables with [$a, $b] = ...."
]
],
"mistakes": [
"(int) casts that silently accept garbage.",
"== false checks that treat 0 as invalid.",
"Truncating parsed prices instead of rounding."
],
"recap": [
"Validate with filter_var / ctype_digit, then convert.",
"Compare filter results with === false.",
"round() before (int) for money.",
"const at the top level."
],
"qs": [
{
"q": "What does filter_var(\"4a\", FILTER_VALIDATE_INT) return?",
"w": "Invalid input fails.",
"o": [
"false",
"4",
"0"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Casting reads the leading digits.",
"p": 1,
"c": "<?php\necho (int) \"12 boxes\", \"\\n\";",
"a": "12"
},
{
"q": "What's printed?",
"w": "Valid zero, which is falsy.",
"p": 1,
"c": "<?php\nvar_dump(filter_var(\"0\", FILTER_VALIDATE_INT));",
"a": "int(0)"
},
{
"q": "Why compare filter_var results with === false rather than !?",
"w": "Strict checks.",
"o": [
"A valid 0 is falsy and would be mistaken for failure",
"! doesn't work on ints",
"filter_var returns strings"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The minus sign isn't a digit.",
"p": 1,
"c": "<?php\necho ctype_digit(\"123\") ? \"yes\" : \"no\", \" \", ctype_digit(\"-123\") ? \"yes\" : \"no\", \"\\n\";",
"a": "yes no"
},
{
"q": "Which keyword declares a constant at the top level?",
"w": "define() works at run time too.",
"a": "const"
}
],
"exOut": "\"42\"    int: 42, cast: 42\n\"4a2\"   int: false, cast: 4\n\"-7\"    int: -7, cast: -7\n\" 9\"    int: 9, cast: 9\n\"1e3\"   int: false, cast: 1000\nbool(true)\nbool(false)\nbool(true)\nbool(true)\nNULL\nOATS x3 tax 145"
},
{
"t": "Level project: a shift-pay calculator",
"m": 35,
"project": true,
"b": "<p>The shift-pay calculator from the Go and Rust courses, in PHP. Each record is <code>day,start,end,deliveries,tips</code> with times as <code>HH:MM</code> and tips in cents. Rules:</p>\n<ul><li>Base $18.50/hour (1850 cents) per minute, rounded half up: <code>intdiv(minutes * 1850 + 30, 60)</code>.</li><li>Weekend shifts (Sat, Sun) pay 1.5×.</li><li>125 cents per delivery.</li><li>Minutes over 40 hours get an extra 0.5× base.</li><li>Unparseable lines print <code>skip: &lt;line&gt;</code>.</li></ul>\n<p>The output must match the other courses exactly:</p>\n<pre><code>Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\nskip: Wed,9:00,17:xx,4,500\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\nweek 44:30, overtime 4:30, overtime pay $41.63\nTOTAL $1034.34</code></pre>",
"ex": "<?php\n\nfunction parseHHMM(string $s): ?int\n{\n    $parts = explode(\":\", $s);\n    if (count($parts) !== 2 || !ctype_digit($parts[0]) || !ctype_digit($parts[1])) {\n        return null;\n    }\n    [$h, $m] = array_map('intval', $parts);\n    return ($h > 23 || $m > 59) ? null : $h * 60 + $m;\n}\n\nforeach ([\"09:30\", \"17:xx\", \"25:00\"] as $s) {\n    echo $s, \" \", var_export(parseHHMM($s), true), \"\\n\";\n}",
"task": "<p>Implement the calculator for the records in the starter. Helpers: <code>parseHHMM</code> (as in the example; the <code>?int</code> return type means \"int or null\"), <code>money(int $c): string</code> and <code>hm(int $m): string</code>.</p>",
"st": "<?php\n\nconst RECORDS = \"Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800\";",
"ck": "assert(/explode\\(/.test(code) && /function\\s+money\\s*\\(/.test(code), \"Split the records and write a money helper.\");\nassert(/intdiv\\(/.test(code), \"Use intdiv for half-up rounding.\");\nassert(out.trim() === \"Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\\nskip: Wed,9:00,17:xx,4,500\\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\\nweek 44:30, overtime 4:30, overtime pay $41.63\\nTOTAL $1034.34\", \"Check the report line by line.\");",
"h": "$base = in_array($day, [\"Sat\", \"Sun\"], true) ? intdiv($minutes * BASE * 3 / 2 + 30, 60) : intdiv($minutes * BASE + 30, 60); careful: 3 / 2 is a float in PHP, so multiply by 3 then intdiv by 2.",
"s": "<?php\n\nconst RECORDS = \"Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800\";\n\nconst BASE_CENTS_PER_HOUR = 1850;\n\nfunction parseHHMM(string $s): ?int\n{\n    $parts = explode(\":\", $s);\n    if (count($parts) !== 2 || !ctype_digit($parts[0]) || !ctype_digit($parts[1])) {\n        return null;\n    }\n    [$h, $m] = array_map('intval', $parts);\n    return ($h > 23 || $m > 59) ? null : $h * 60 + $m;\n}\n\nfunction money(int $c): string\n{\n    return sprintf(\"$%d.%02d\", intdiv($c, 100), $c % 100);\n}\n\nfunction hm(int $m): string\n{\n    return sprintf(\"%d:%02d\", intdiv($m, 60), $m % 60);\n}\n\n$weekMinutes = 0;\n$total = 0;\nforeach (explode(\"\\n\", RECORDS) as $line) {\n    $f = explode(\",\", $line);\n    if (count($f) !== 5) {\n        echo \"skip: $line\\n\";\n        continue;\n    }\n    [$day, $startText, $endText, $delText, $tipText] = $f;\n    $start = parseHHMM($startText);\n    $end = parseHHMM($endText);\n    if ($start === null || $end === null || $end <= $start || !ctype_digit($delText) || !ctype_digit($tipText)) {\n        echo \"skip: $line\\n\";\n        continue;\n    }\n    $minutes = $end - $start;\n    $weekend = in_array($day, [\"Sat\", \"Sun\"], true);\n    $base = $weekend\n        ? intdiv(intdiv($minutes * BASE_CENTS_PER_HOUR * 3, 2) + 30, 60)\n        : intdiv($minutes * BASE_CENTS_PER_HOUR + 30, 60);\n    $deliveries = (int) $delText * 125;\n    $tips = (int) $tipText;\n    printf(\"%s %5s base %s deliveries %s tips %s\\n\", $day, hm($minutes), money($base), money($deliveries), money($tips));\n    $weekMinutes += $minutes;\n    $total += $base + $deliveries + $tips;\n}\n$overtime = max(0, $weekMinutes - 40 * 60);\n$otPay = intdiv(intdiv($overtime * BASE_CENTS_PER_HOUR, 2) + 30, 60);\n$total += $otPay;\nprintf(\"week %s, overtime %s, overtime pay %s\\n\", hm($weekMinutes), hm($overtime), money($otPay));\necho \"TOTAL \", money($total), \"\\n\";",
"deeper": "<p>In PHP, <code>3 / 2</code> is 1.5 (a float), not 1, so integer formulas must use <code>intdiv</code> at each step to stay exact. That's the main difference from the Go and Rust versions, where integer division truncates automatically. Getting the same total to the cent in four languages confirms the arithmetic is right in each.</p>\n<p><code>in_array($day, [...], true)</code> with the third argument <code>true</code> compares strictly; without it, PHP's loose comparison can match unexpected values.</p>",
"terms": [
[
"?int",
"A nullable type: int or null."
],
[
"in_array strict mode",
"Passing true to compare with ===."
],
[
"half-up rounding",
"Adding half the divisor before integer division."
]
],
"mistakes": [
"/ instead of intdiv in money formulas.",
"(int) casts that accept \"17:xx\" partially.",
"Loose in_array checks."
],
"recap": [
"explode + destructuring to parse.",
"?int helpers returning null on bad input.",
"intdiv for exact integer maths.",
"printf for aligned output."
],
"mac": "<p>On your Mac, read the records from a file: <code>$lines = file(\"shifts.csv\", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);</code>, then loop over <code>$lines</code>. Add a Sunday shift.</p>",
"qs": [
{
"q": "How many minutes is 07:45 to 18:00?",
"w": "10 h 15 min.",
"a": "615"
},
{
"q": "Why use intdiv instead of / in the pay formulas?",
"w": "7 / 2 is 3.5 in PHP.",
"o": [
"In PHP, / returns a float, so exact integer cents need intdiv",
"/ is slower",
"intdiv rounds half up automatically"
],
"a": 0
},
{
"q": "How many overtime minutes is a 44:30 week?",
"w": "4 h 30 min.",
"a": "270"
},
{
"q": "What does the return type ?int mean?",
"w": "Nullable type.",
"o": [
"The function returns an int or null",
"An optional parameter",
"An unsigned int"
],
"a": 0
},
{
"q": "Why is the Wed line skipped?",
"w": "ctype_digit rejects \"xx\".",
"o": [
"17:xx fails parseHHMM's digit check",
"Wednesday isn't paid",
"Too many fields"
],
"a": 0
},
{
"q": "Which in_array argument makes the comparison strict?",
"w": "in_array($x, $list, true).",
"o": [
"The third argument, true",
"The second argument",
"There isn't one"
],
"a": 0
}
],
"exOut": "09:30 570\n17:xx NULL\n25:00 NULL"
}
],
"predict": [
{
"c": "<?php\necho 7 / 2, \" \", intdiv(7, 2), \" \", 7 % 2, \"\\n\";",
"o": [
"3.5 3 1",
"3 3 1"
],
"a": "3.5 3 1",
"why": "/ gives a float."
},
{
"c": "<?php\n$a = \"5\";\n$b = 5;\necho ($a == $b ? \"eq\" : \"ne\"), \" \", ($a === $b ? \"id\" : \"not\"), \"\\n\";",
"o": [
"eq not",
"eq id"
],
"a": "eq not",
"why": "Loose vs strict."
},
{
"c": "<?php\n$n = 10;\nwhile ($n > 1) {\n    $n = intdiv($n, 3);\n}\necho $n, \"\\n\";",
"o": [
"1",
"0"
],
"a": "1",
"why": "10, 3, 1."
},
{
"c": "<?php\necho match (true) { 3 > 5 => \"a\", 3 > 2 => \"b\", default => \"c\" }, \"\\n\";",
"o": [
"b",
"c"
],
"a": "b",
"why": "First true arm."
},
{
"c": "<?php\nprintf(\"%5.1f|%-4d|\\n\", 3.14159, 7);",
"o": [
"  3.1|7   |",
" 3.14|7   |"
],
"a": "  3.1|7   |",
"why": "Width 5, one decimal."
},
{
"c": "<?php\necho \"Total: \" . 2 + 3, \"\\n\";",
"o": [
"Total: 5",
"Total: 23"
],
"a": "Total: 5",
"why": "In PHP 8, + binds tighter than . (\"Total: \" . 5)."
},
{
"c": "<?php\necho strlen(\"Zoë\"), \" \", mb_strlen(\"Zoë\"), \"\\n\";",
"o": [
"4 3",
"3 3"
],
"a": "4 3",
"why": "ë is 2 bytes."
},
{
"c": "<?php\n$x = null;\necho $x ?? \"a\" ?? \"b\", \"\\n\";",
"o": [
"a",
"b"
],
"a": "a",
"why": "The first non-null value."
},
{
"c": "<?php\n$total = 0;\nforeach (range(1, 5) as $i) {\n    if ($i === 3) {\n        continue;\n    }\n    $total += $i;\n}\necho $total, \"\\n\";",
"o": [
"12",
"15"
],
"a": "12",
"why": "3 is skipped."
},
{
"c": "<?php\necho (int) \"4.99\", \" \", (int) round(4.99), \"\\n\";",
"o": [
"4 5",
"5 5"
],
"a": "4 5",
"why": "Cast truncates; round rounds."
}
],
"bugs": [
{
"c": "<?php\n$hours = 7;\n$rate = 1850;\n$pay = intdiv($hours, 2) * $rate;\necho $pay, \"\\n\";",
"o": "6475",
"tip": "intdiv($hours, 2) is 3, dropping the half hour before multiplying. Multiply first: intdiv($hours * $rate, 2).",
"fix": "<?php\n$hours = 7;\n$rate = 1850;\n$pay = intdiv($hours * $rate, 2);\necho $pay, \"\\n\";"
},
{
"c": "<?php\n$prices = [100, 250, 400];\nforeach ($prices as $p) {\n    $p += 50;\n}\necho implode(\",\", $prices), \"\\n\";",
"o": "150,300,450",
"tip": "$p is a copy. Write back through the key.",
"fix": "<?php\n$prices = [100, 250, 400];\nforeach ($prices as $i => $p) {\n    $prices[$i] = $p + 50;\n}\necho implode(\",\", $prices), \"\\n\";"
},
{
"c": "<?php\n$name = \"Zoë\";\necho strlen($name), \" letters\\n\";",
"o": "3 letters",
"tip": "strlen counts bytes; ë is 2 bytes. Use mb_strlen.",
"fix": "<?php\n$name = \"Zoë\";\necho mb_strlen($name), \" letters\\n\";"
},
{
"c": "<?php\n$code = \"SKU-1042\";\nif (strpos($code, \"SKU\") == false) {\n    echo \"not a SKU\\n\";\n} else {\n    echo \"SKU ok\\n\";\n}",
"o": "SKU ok",
"tip": "strpos returns 0 (found at the start), and 0 == false is true. Compare with === false (or use str_starts_with).",
"fix": "<?php\n$code = \"SKU-1042\";\nif (strpos($code, \"SKU\") === false) {\n    echo \"not a SKU\\n\";\n} else {\n    echo \"SKU ok\\n\";\n}"
},
{
"c": "<?php\nfunction fee(int $miles): int\n{\n    return match (true) {\n        $miles < 8 => 499,\n        $miles < 3 => 299,\n        default => 799,\n    };\n}\n\necho fee(2), \"\\n\";",
"o": "299",
"tip": "The first true arm wins, and $miles < 8 is true for 2. Order the arms from narrowest to widest.",
"fix": "<?php\nfunction fee(int $miles): int\n{\n    return match (true) {\n        $miles < 3 => 299,\n        $miles < 8 => 499,\n        default => 799,\n    };\n}\n\necho fee(2), \"\\n\";"
},
{
"c": "<?php\n$price = 4.35;\n$cents = (int) ($price * 100);\necho $cents, \"\\n\";",
"o": "435",
"tip": "4.35 × 100 is 434.999… and (int) truncates. Round first.",
"fix": "<?php\n$price = 4.35;\n$cents = (int) round($price * 100);\necho $cents, \"\\n\";"
},
{
"c": "<?php\n$qty = \"0\";\nif (!$qty) {\n    echo \"quantity missing\\n\";\n} else {\n    echo \"quantity $qty\\n\";\n}",
"o": "quantity 0",
"tip": "\"0\" is falsy, so a real zero is treated as missing. Check for an empty string explicitly.",
"fix": "<?php\n$qty = \"0\";\nif ($qty === \"\") {\n    echo \"quantity missing\\n\";\n} else {\n    echo \"quantity $qty\\n\";\n}"
},
{
"c": "<?php\n$c = 1205;\necho \"$\" . intdiv($c, 100) . \".\" . $c % 100, \"\\n\";",
"o": "$12.05",
"tip": "5 cents prints as \"5\", giving $12.5. Pad to two digits with sprintf(\"%02d\").",
"fix": "<?php\n$c = 1205;\necho \"$\" . intdiv($c, 100) . \".\" . sprintf(\"%02d\", $c % 100), \"\\n\";"
}
]
});
