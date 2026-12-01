/* generated from course-src/php/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Text, patterns, dates and data pipelines",
"blurb": "Working with real-world text: string search and replace, regular expressions with preg_match, capture groups and preg_replace_callback, dates and times with DateTimeImmutable and time zones, reusable grouping helpers built from callables, and recursion over nested data, ending with a sales-analytics pipeline that parses a sales log.",
"lessons": [
{
"t": "Searching and replacing text",
"m": 12,
"b": "<p>Beyond the basics from Level 0, PHP's string toolkit covers most text clean-up without regular expressions:</p>\n<pre><code>str_replace(\"-\", \"\", \"SKU-10-42\");                  // \"SKU1042\"\nstr_replace([\"\\r\\n\", \"\\r\"], \"\\n\", $text);          // arrays of searches\nstr_ireplace(\"oz\", \"ounce\", $s);                   // case-insensitive\nstrtr(\"2026/11/30\", \"/\", \"-\");                     // character translation\nstrtr($tpl, ['{name}' =&gt; 'Nigel', '{n}' =&gt; 3]);    // placeholder templates\nsubstr_count(\"banana\", \"an\");                       // 2\nucfirst(\"oats\"); lcfirst(\"Oats\"); strrev(\"abc\");\nwordwrap($long, 30, \"\\n\", true);\nstr_word_count(\"fresh rolled oats\");                // 3\nstrcmp(\"a\", \"b\"); strcasecmp(\"OATS\", \"oats\");      // 0 means equal\nstr_contains, str_starts_with, str_ends_with        // PHP 8 readability wins</code></pre>\n<ul><li><code>str_replace</code> also takes a fourth argument by reference that receives the number of replacements.</li><li><code>strtr</code> with an array replaces longest keys first and never re-replaces already-replaced text, making it the safe choice for templates.</li><li>For case-insensitive comparison of user input, compare <code>mb_strtolower</code> of both sides.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\necho str_replace(\"-\", \"\", \"SKU-10-42\"), \"\\n\";\n$clean = str_replace([\"\\r\\n\", \"\\r\"], \"\\n\", \"a\\r\\nb\\rc\");\necho json_encode($clean), \"\\n\";\necho str_ireplace(\"OZ\", \"ounce\", \"12 oz bag\"), \"\\n\";\necho strtr(\"2026/11/30\", \"/\", \"-\"), \"\\n\";\n$tpl = \"Hi {name}, your order of {n} items ships today.\";\necho strtr($tpl, ['{name}' => 'Nigel', '{n}' => 3]), \"\\n\";\necho substr_count(\"banana\", \"an\"), \" \", str_word_count(\"fresh rolled oats\"), \"\\n\";\nstr_replace(\"a\", \"o\", \"banana\", $count);\necho \"replaced $count\\n\";\necho wordwrap(\"Leave the order with the front desk if nobody answers\", 20, \"\\n\", true), \"\\n\";\necho strcasecmp(\"OATS\", \"oats\") === 0 ? \"same\" : \"different\", \"\\n\";",
"task": "<p>Normalise a product label and fill a receipt template. Given <code>$label = \"  Rolled--OATS (Large) \";</code>: trim, lowercase, replace <code>\"--\"</code> with <code>\" \"</code>, and remove the parentheses with <code>str_replace([\"(\", \")\"], \"\", ...)</code>, then <code>ucwords</code>: print <code>Rolled Oats Large</code>. Then use <code>strtr</code> with the array <code>['{item}' =&gt; ..., '{qty}' =&gt; 2, '{total}' =&gt; '$6.98']</code> on the template <code>\"{qty} x {item} = {total}\"</code>: print <code>2 x Rolled Oats Large = $6.98</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$label = \"  Rolled--OATS (Large) \";",
"ck": "assert(/str_replace\\(\\s*\\[/.test(code), \"Remove the parentheses with an array of searches.\");\nassert(/strtr\\(/.test(code), \"Fill the template with strtr.\");\nassert(out.trim() === \"Rolled Oats Large\\n2 x Rolled Oats Large = $6.98\", \"Check both lines.\");",
"h": "$item = ucwords(str_replace([\"(\", \")\"], \"\", str_replace(\"--\", \" \", strtolower(trim($label)))));",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$label = \"  Rolled--OATS (Large) \";\n$item = strtolower(trim($label));\n$item = str_replace(\"--\", \" \", $item);\n$item = ucwords(str_replace([\"(\", \")\"], \"\", $item));\necho $item, \"\\n\";\necho strtr(\"{qty} x {item} = {total}\", ['{item}' => $item, '{qty}' => 2, '{total}' => '$6.98']), \"\\n\";",
"deeper": "<p>Why not <code>str_replace</code> for templates? It applies each pair in turn over the whole string, so if a value contains another placeholder (a customer named \"{total}\"), it gets replaced too. <code>strtr</code> scans once and never touches text it already inserted, which also makes it a little faster.</p>\n<p>Real templating (HTML pages) needs escaping as well; Level 6 covers <code>htmlspecialchars</code> and template safety.</p>",
"terms": [
[
"str_replace",
"Replaces all occurrences of search strings."
],
[
"strtr",
"Translates characters or replaces substrings in one pass."
],
[
"strcasecmp",
"Case-insensitive comparison returning 0 when equal."
],
[
"wordwrap",
"Breaks text into lines of a given width."
]
],
"mistakes": [
"Template filling with chained str_replace (double replacement).",
"Case-insensitive checks with strtolower on UTF-8 text (use mb_).",
"Comparing strcmp results to true."
],
"recap": [
"str_replace with arrays.",
"strtr for templates.",
"substr_count, wordwrap, ucfirst.",
"strcasecmp for case-insensitive equality."
],
"qs": [
{
"q": "What's printed?",
"w": "\"a\" becomes \"b\", then both b's become \"c\".",
"p": 1,
"c": "<?php\necho str_replace([\"a\", \"b\"], [\"b\", \"c\"], \"ab\"), \"\\n\";",
"a": "cc"
},
{
"q": "What's printed?",
"w": "strtr never re-replaces.",
"p": 1,
"c": "<?php\necho strtr(\"ab\", [\"a\" => \"b\", \"b\" => \"c\"]), \"\\n\";",
"a": "bc"
},
{
"q": "What's printed?",
"w": "Non-overlapping matches.",
"p": 1,
"c": "<?php\necho substr_count(\"aaaa\", \"aa\"), \"\\n\";",
"a": "2"
},
{
"q": "What does strcasecmp return when two strings are equal ignoring case?",
"w": "Like strcmp.",
"o": [
"0",
"true",
"1"
],
"a": 0
},
{
"q": "Which function fills a {placeholder} template safely in one pass?",
"w": "One pass, longest keys first.",
"o": [
"strtr with an array",
"str_replace in a loop",
"sprintf"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Lowercase, then capitalise.",
"p": 1,
"c": "<?php\necho ucfirst(strtolower(\"OATS\")), \"\\n\";",
"a": "Oats"
}
],
"exOut": "SKU1042\n\"a\\nb\\nc\"\n12 ounce bag\n2026-11-30\nHi Nigel, your order of 3 items ships today.\n2 3\nreplaced 3\nLeave the order with\nthe front desk if\nnobody answers\nsame"
},
{
"t": "Regular expressions",
"m": 14,
"b": "<p>PHP's <code>preg_</code> functions use PCRE, the same regex dialect as most languages. Patterns are strings wrapped in delimiters, usually <code>/.../</code>, with flags after:</p>\n<pre><code>preg_match('/^SKU-(\\d{4})$/', \"SKU-1042\", $m);    // 1 if matched; $m[1] = \"1042\"\npreg_match('/(?&lt;h&gt;\\d{1,2}):(?&lt;m&gt;\\d{2})/', $s, $m);  // named groups: $m['h']\npreg_match('/oats/i', \"Rolled OATS\");              // i = case-insensitive</code></pre>\n<table><tr><th>Syntax</th><th>Matches</th></tr>\n<tr><td><code>\\d \\w \\s</code></td><td>digit, word character, whitespace</td></tr><tr><td><code>. [abc] [^abc] [a-z]</code></td><td>any char, sets, ranges</td></tr><tr><td><code>* + ? {2,4}</code></td><td>repetition (greedy); add <code>?</code> for lazy</td></tr><tr><td><code>^ $ \\b</code></td><td>start, end, word boundary</td></tr><tr><td><code>( ) (?:) (?&lt;name&gt;)</code></td><td>capture, non-capture, named group</td></tr><tr><td><code>a|b</code></td><td>alternation</td></tr></table>\n<ul><li>Use <strong>single quotes</strong> for patterns so <code>\\d</code> and <code>$</code> reach PCRE untouched.</li><li><code>preg_match</code> returns 1, 0, or <code>false</code> on a pattern error; it finds the first match only.</li><li>Flags: <code>i</code> case-insensitive, <code>u</code> UTF-8 aware (use it for user text), <code>x</code> allows whitespace and comments.</li><li>Anchor validation patterns with <code>^...$</code>, or they match anywhere in the string.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nforeach ([\"SKU-1042\", \"sku-1042\", \"SKU-10423\", \"XSKU-1042\"] as $code) {\n    $ok = preg_match('/^SKU-(\\d{4})$/', $code, $m);\n    echo str_pad($code, 10), $ok ? \"number \" . $m[1] : \"no match\", \"\\n\";\n}\necho preg_match('/^sku-\\d{4}$/i', \"SKU-1042\"), \"\\n\";\nif (preg_match('/(?<h>\\d{1,2}):(?<m>\\d{2})\\s*(?<ap>am|pm)/i', \"Deliver at 6:45 PM please\", $t)) {\n    echo $t['h'], \" \", $t['m'], \" \", strtolower($t['ap']), \"\\n\";\n}\necho preg_match('/\\bTEA\\b/', \"GREEN TEA\"), preg_match('/\\bTEA\\b/', \"TEAPOT\"), \"\\n\";\npreg_match('/<(.+)>/', \"<b>bold</b>\", $greedy);\npreg_match('/<(.+?)>/', \"<b>bold</b>\", $lazy);\necho $greedy[1], \" | \", $lazy[1], \"\\n\";\necho preg_match('/^\\p{Lu}/u', \"Élise\"), \"\\n\";",
"task": "<p>Validate and parse order lines of the form <code>QTY x SKU @ PRICE</code>, like <code>\"3 x OATS @ 3.49\"</code>. Write one anchored pattern with named groups <code>qty</code> (1–2 digits), <code>sku</code> (2–8 capital letters) and <code>price</code> (digits, a dot, exactly two digits), allowing any spaces around <code>x</code> and <code>@</code>. For each line in the starter print either <code>OATS 3 @ 349</code> (price as cents via <code>str_replace('.', '', ...)</code> and <code>(int)</code>) or <code>bad: &lt;line&gt;</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$lines = [\"3 x OATS @ 3.49\", \"12x TEA@4.50\", \"3 x oats @ 3.49\", \"100 x RICE @ 8.99\", \"2 x MILK @ 3.9\"];",
"ck": "assert(/\\?<qty>/.test(code) && /\\?<sku>/.test(code) && /\\?<price>/.test(code), \"Use named groups qty, sku and price.\");\nassert(/'\\/\\^/.test(code) && /\\$\\/'/.test(code), \"Anchor the pattern with ^ and $.\");\nassert(out.trim() === \"OATS 3 @ 349\\nTEA 12 @ 450\\nbad: 3 x oats @ 3.49\\nbad: 100 x RICE @ 8.99\\nbad: 2 x MILK @ 3.9\", \"Check the five lines.\");",
"h": "'/^(?<qty>\\d{1,2})\\s*x\\s*(?<sku>[A-Z]{2,8})\\s*@\\s*(?<price>\\d+\\.\\d{2})$/'",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$lines = [\"3 x OATS @ 3.49\", \"12x TEA@4.50\", \"3 x oats @ 3.49\", \"100 x RICE @ 8.99\", \"2 x MILK @ 3.9\"];\n$pattern = '/^(?<qty>\\d{1,2})\\s*x\\s*(?<sku>[A-Z]{2,8})\\s*@\\s*(?<price>\\d+\\.\\d{2})$/';\nforeach ($lines as $line) {\n    if (preg_match($pattern, $line, $m)) {\n        $cents = (int) str_replace('.', '', $m['price']);\n        echo \"{$m['sku']} {$m['qty']} @ $cents\\n\";\n    } else {\n        echo \"bad: $line\\n\";\n    }\n}",
"deeper": "<p>Requiring exactly two decimals in the pattern means the string-to-cents conversion can't go wrong: no floats are involved at all. Validating the <em>shape</em> of input with a regex and then converting is safer than converting first and checking afterwards.</p>\n<p>Regexes are powerful but easy to make unreadable. The <code>x</code> flag lets you spread a pattern over several lines with comments; for anything more complex than one line, consider a small hand-written parser instead.</p>",
"terms": [
[
"PCRE",
"Perl Compatible Regular Expressions, PHP's regex engine."
],
[
"capture group",
"Parentheses that save the matched text."
],
[
"named group",
"(?<name>...), available by name in the matches array."
],
[
"anchor",
"^ or $ tying a match to the start or end."
]
],
"mistakes": [
"Double-quoted patterns where \\ and $ are interpreted by PHP.",
"Unanchored validation patterns.",
"Forgetting the u flag for UTF-8 text."
],
"recap": [
"preg_match($pattern, $s, $m).",
"Groups: () and (?<name>).",
"Anchors and \\b.",
"Flags i, u, x."
],
"qs": [
{
"q": "What's printed?",
"w": "The second group.",
"p": 1,
"c": "<?php\npreg_match('/(\\d+)-(\\d+)/', \"order 12-345\", $m);\necho $m[2], \"\\n\";",
"a": "345"
},
{
"q": "What's printed?",
"w": "Only two digits in a row.",
"p": 1,
"c": "<?php\necho preg_match('/\\d{3}/', \"ab12cd\"), \"\\n\";",
"a": "0"
},
{
"q": "Why should validation patterns be anchored with ^ and $?",
"w": "\"XSKU-1042\" would pass.",
"o": [
"Without anchors the pattern can match part of the string",
"Anchors make matching faster only",
"PHP requires them"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Lazy repetition stops early.",
"p": 1,
"c": "<?php\npreg_match('/<(.+?)>/', \"<a><b>\", $m);\necho $m[1], \"\\n\";",
"a": "a"
},
{
"q": "Which flag makes a pattern case-insensitive?",
"w": "/oats/i.",
"o": [
"i",
"c",
"u"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Named group.",
"p": 1,
"c": "<?php\npreg_match('/(?<sku>[A-Z]+)/', \"buy TEA now\", $m);\necho $m['sku'], \"\\n\";",
"a": "TEA"
}
],
"exOut": "SKU-1042  number 1042\nsku-1042  no match\nSKU-10423 no match\nXSKU-1042 no match\n1\n6 45 pm\n10\nb>bold</b | b\n1"
},
{
"t": "Find all, replace and split",
"m": 14,
"b": "<p>The rest of the preg_ family:</p>\n<pre><code>preg_match_all('/\\d+/', \"3 oats, 12 tea\", $m);          // $m[0] = [\"3\", \"12\"]\npreg_match_all('/(\\w+)=(\\d+)/', $s, $m, PREG_SET_ORDER); // one array per match\npreg_replace('/\\s+/', ' ', $text);                       // collapse whitespace\npreg_replace('/(\\d{3})(\\d{3})(\\d{4})/', '($1) $2-$3', \"5551234567\");\npreg_replace_callback('/\\$(\\d+)\\.(\\d{2})/', fn($m) =&gt; ..., $s);   // compute replacements\npreg_split('/[\\s,;]+/', \"oats, tea; rice  milk\");         // split on a pattern\npreg_quote(\"3.49 (sale)\");                                // escape user text for use in a pattern</code></pre>\n<ul><li>By default <code>preg_match_all</code> groups results by capture group (<code>$m[1]</code> = all first groups); <code>PREG_SET_ORDER</code> groups by match, which is usually handier.</li><li>Replacement strings refer to groups as <code>$1</code> or <code>${1}</code>; use single quotes so PHP doesn't interpolate them.</li><li><code>preg_split(..., -1, PREG_SPLIT_NO_EMPTY)</code> drops empty pieces.</li><li>Never insert user input into a pattern without <code>preg_quote</code>.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\npreg_match_all('/\\d+/', \"3 oats, 12 tea, 1 rice\", $m);\necho implode(\"|\", $m[0]), \"\\n\";\npreg_match_all('/(\\w+)=(\\d+)/', \"oats=3 tea=12\", $pairs, PREG_SET_ORDER);\nforeach ($pairs as [$whole, $sku, $qty]) {\n    echo \"$sku:$qty \";\n}\necho \"\\n\";\necho preg_replace('/\\s+/', ' ', \"too   many \\n  spaces\"), \"\\n\";\necho preg_replace('/(\\d{3})(\\d{3})(\\d{4})/', '($1) $2-$3', \"5551234567\"), \"\\n\";\n$withTax = preg_replace_callback('/\\$(\\d+)\\.(\\d{2})/', function (array $m): string {\n    $cents = (int) $m[1] * 100 + (int) $m[2];\n    $taxed = $cents + intdiv($cents * 725 + 5000, 10000);\n    return sprintf('$%d.%02d', intdiv($taxed, 100), $taxed % 100);\n}, \"soap $13.49, bread $5.99\");\necho $withTax, \"\\n\";\necho implode(\"|\", preg_split('/[\\s,;]+/', \"oats, tea; rice  milk\", -1, PREG_SPLIT_NO_EMPTY)), \"\\n\";\n$search = \"3.49 (sale)\";\necho preg_quote($search, '/'), \" \", preg_match('/' . preg_quote($search, '/') . '/', \"now 3.49 (sale)!\"), \"\\n\";",
"task": "<p>A courier's notes contain amounts like <code>$12.50</code> and phone numbers as ten digits. From the note in the starter: print all amounts in cents with <code>preg_match_all</code> (<code>1250 875 300</code>), their total (<code>total 2425</code>), and the note with phone numbers masked to their last four digits using <code>preg_replace</code> with a group (<code>***-***-4567</code>).</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$note = \"Tip $12.50 from 5551234567, then $8.75 and a $3.00 tip; call 5559876543 if late.\";",
"ck": "assert(/preg_match_all/.test(code) && /preg_replace\\(/.test(code), \"Use preg_match_all and preg_replace.\");\nassert(out.trim() === \"1250 875 300\\ntotal 2425\\nTip $12.50 from ***-***-4567, then $8.75 and a $3.00 tip; call ***-***-6543 if late.\", \"Check the three lines.\");",
"h": "preg_replace('/\\b\\d{6}(\\d{4})\\b/', '***-***-$1', $note)",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$note = \"Tip $12.50 from 5551234567, then $8.75 and a $3.00 tip; call 5559876543 if late.\";\npreg_match_all('/\\$(\\d+)\\.(\\d{2})/', $note, $m, PREG_SET_ORDER);\n$cents = array_map(fn($x) => (int) $x[1] * 100 + (int) $x[2], $m);\necho implode(\" \", $cents), \"\\n\";\necho \"total \", array_sum($cents), \"\\n\";\necho preg_replace('/\\b\\d{6}(\\d{4})\\b/', '***-***-$1', $note), \"\\n\";",
"deeper": "<p>Masking data before it's logged or displayed is a real requirement in retail and delivery systems (customer phone numbers, card numbers). Doing it with one well-tested regex in one helper function is far safer than ad-hoc substr calls scattered around the code.</p>\n<p><code>preg_replace_callback</code> is the escape hatch when the replacement needs logic: the example adds tax to every price in a sentence.</p>",
"terms": [
[
"preg_match_all",
"Finds every match of a pattern."
],
[
"PREG_SET_ORDER",
"Groups preg_match_all results per match."
],
[
"preg_replace_callback",
"Replaces matches with a function's result."
],
[
"preg_quote",
"Escapes regex special characters in text."
]
],
"mistakes": [
"\"$1\" in double quotes (PHP tries to interpolate).",
"User text in patterns without preg_quote.",
"Forgetting PREG_SPLIT_NO_EMPTY."
],
"recap": [
"preg_match_all with PREG_SET_ORDER.",
"preg_replace with $1 references.",
"preg_replace_callback for computed replacements.",
"preg_split, preg_quote."
],
"qs": [
{
"q": "What's printed?",
"w": "It returns the number of matches.",
"p": 1,
"c": "<?php\necho preg_match_all('/a/', \"banana\"), \"\\n\";",
"a": "3"
},
{
"q": "What's printed?",
"w": "Groups swapped.",
"p": 1,
"c": "<?php\necho preg_replace('/(\\w+) (\\w+)/', '$2 $1', \"hello world\"), \"\\n\";",
"a": "world hello"
},
{
"q": "What's printed?",
"w": "An empty piece in the middle.",
"p": 1,
"c": "<?php\necho count(preg_split('/,/', \"a,,b\")), \"\\n\";",
"a": "3"
},
{
"q": "Why use preg_quote on user text placed into a pattern?",
"w": "Escaping.",
"o": [
"So characters like . ( + are matched literally",
"To make the pattern case-insensitive",
"To speed up matching"
],
"a": 0
},
{
"q": "Which function computes each replacement with a callback?",
"w": "The callback gets the matches array.",
"o": [
"preg_replace_callback",
"preg_replace_each",
"preg_map"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Every digit.",
"p": 1,
"c": "<?php\necho preg_replace('/\\d/', '#', \"a1b22\"), \"\\n\";",
"a": "a#b##"
}
],
"exOut": "3|12|1\noats:3 tea:12 \ntoo many spaces\n(555) 123-4567\nsoap $14.47, bread $6.42\noats|tea|rice|milk\n3\\.49 \\(sale\\) 1"
},
{
"t": "Dates and times",
"m": 14,
"b": "<p>Use the <strong>DateTimeImmutable</strong> class for dates; every change returns a new object, so values never change behind your back:</p>\n<pre><code>$tz = new DateTimeZone('America/Los_Angeles');\n$t = new DateTimeImmutable('2026-11-30 09:15', $tz);\n$t-&gt;format('D Y-m-d H:i');             // \"Mon 2026-11-30 09:15\"\n$t-&gt;format('l, F j, g:i a');           // \"Monday, November 30, 9:15 am\"\n$later = $t-&gt;modify('+90 minutes');     // or -&gt;add(new DateInterval('PT90M'))\n$diff = $t-&gt;diff($later);              // DateInterval: -&gt;h, -&gt;i, -&gt;days\n$t &lt; $later;                            // objects compare chronologically\nDateTimeImmutable::createFromFormat('m/d/Y H:i', '11/30/2026 09:15', $tz);\n$t-&gt;setTimezone(new DateTimeZone('UTC'));</code></pre>\n<ul><li>Format letters: <code>Y</code> year, <code>m</code>/<code>n</code> month, <code>d</code>/<code>j</code> day, <code>D</code>/<code>l</code> weekday, <code>H</code> 24-hour, <code>g</code> 12-hour, <code>i</code> minutes, <code>a</code> am/pm, <code>N</code> ISO weekday (1 = Monday).</li><li>Always pass an explicit time zone (or set <code>date.timezone</code>); servers often run in UTC.</li><li>Daylight saving time makes some days 23 or 25 hours long: <code>diff</code> handles it; adding 86400 seconds doesn't.</li><li>Avoid the mutable <code>DateTime</code> class: <code>$t-&gt;modify()</code> changes it in place, so shared objects change unexpectedly.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$tz = new DateTimeZone('America/Los_Angeles');\n$t = new DateTimeImmutable('2026-11-30 09:15', $tz);\necho $t->format('D Y-m-d H:i'), \" | \", $t->format('l, F j, g:i a'), \"\\n\";\n$later = $t->modify('+90 minutes');\necho $later->format('H:i'), \" original still \", $t->format('H:i'), \"\\n\";\n$d = $t->diff($later);\necho $d->h, \"h \", $d->i, \"m, earlier? \", var_export($t < $later, true), \"\\n\";\n$parsed = DateTimeImmutable::createFromFormat('m/d/Y H:i', '12/24/2026 18:00', $tz);\necho $parsed->format('Y-m-d'), \" is \", $t->diff($parsed)->days, \" days away\\n\";\necho $t->setTimezone(new DateTimeZone('UTC'))->format('H:i e'), \"\\n\";\n$before = new DateTimeImmutable('2026-03-07 12:00', $tz);\n$after = new DateTimeImmutable('2026-03-08 12:00', $tz);\necho \"DST weekend: \", ($after->getTimestamp() - $before->getTimestamp()) / 3600, \" hours\\n\";\necho $t->modify('next friday')->format('D M j'), \", ISO weekday \", $t->format('N'), \"\\n\";",
"task": "<p>A delivery was placed at <code>2026-11-28 17:40</code> Los Angeles time with a promised window of 45 minutes. Print the deadline (<code>Sat 6:25 pm</code>, format <code>'D g:i a'</code>); the actual drop-off <code>2026-11-28 18:31</code> parsed with <code>createFromFormat('Y-m-d H:i', ...)</code>; whether it was late and by how many minutes using <code>diff</code> (<code>late by 6 min</code>); and whether the order day is a weekend using the <code>'N'</code> format (<code>weekend: yes</code>).</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$tz = new DateTimeZone('America/Los_Angeles');",
"ck": "assert(/DateTimeImmutable/.test(code), \"Use DateTimeImmutable.\");\nassert(/createFromFormat/.test(code) && /->diff\\(/.test(code), \"Parse with createFromFormat and compare with diff.\");\nassert(out.trim() === \"Sat 6:25 pm\\nlate by 6 min\\nweekend: yes\", \"Check the three lines.\");",
"h": "$late = $deadline->diff($dropped); $minutes = $late->h * 60 + $late->i;",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$tz = new DateTimeZone('America/Los_Angeles');\n$placed = new DateTimeImmutable('2026-11-28 17:40', $tz);\n$deadline = $placed->modify('+45 minutes');\necho $deadline->format('D g:i a'), \"\\n\";\n$dropped = DateTimeImmutable::createFromFormat('Y-m-d H:i', '2026-11-28 18:31', $tz);\nif ($dropped > $deadline) {\n    $late = $deadline->diff($dropped);\n    echo \"late by \", $late->h * 60 + $late->i, \" min\\n\";\n} else {\n    echo \"on time\\n\";\n}\necho \"weekend: \", (int) $placed->format('N') >= 6 ? \"yes\" : \"no\", \"\\n\";",
"deeper": "<p>The DST line in the example prints 23 hours: on 8 March 2026 clocks in Los Angeles jump forward, so \"noon to noon\" is an hour short. Payroll systems that compute shift lengths with timestamps get overnight shifts on DST weekends wrong unless they use real time-zone-aware arithmetic, which DateTimeImmutable provides.</p>\n<p>Store timestamps in UTC (in databases and logs) and convert to the user's zone only for display. It avoids ambiguity, especially during the repeated hour when clocks fall back.</p>",
"terms": [
[
"DateTimeImmutable",
"A date-time value whose methods return new objects."
],
[
"DateInterval",
"A duration, returned by diff."
],
[
"time zone",
"A region's rules for offset from UTC, including DST."
],
[
"createFromFormat",
"Parses a date string using an explicit format."
]
],
"mistakes": [
"Using DateTime and mutating shared objects.",
"Omitting the time zone.",
"Adding 86400 seconds to mean \"one day\"."
],
"recap": [
"new DateTimeImmutable($s, $tz).",
"format, modify, diff, createFromFormat.",
"Compare with < and >.",
"Store UTC, display local."
],
"qs": [
{
"q": "What's printed?",
"w": "31 January 2026 is a Saturday.",
"p": 1,
"c": "<?php\n$t = new DateTimeImmutable('2026-01-31 10:00', new DateTimeZone('UTC'));\necho $t->format('D j M'), \"\\n\";",
"a": "Sat 31 Jan"
},
{
"q": "What's printed?",
"w": "It rolls over to the next day.",
"p": 1,
"c": "<?php\n$t = new DateTimeImmutable('2026-05-01 23:30', new DateTimeZone('UTC'));\necho $t->modify('+45 minutes')->format('Y-m-d H:i'), \"\\n\";",
"a": "2026-05-02 00:15"
},
{
"q": "Why prefer DateTimeImmutable to DateTime?",
"w": "Immutability.",
"o": [
"Its methods return new objects, so shared values never change unexpectedly",
"It's faster",
"DateTime doesn't support time zones"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Days between.",
"p": 1,
"c": "<?php\n$z = new DateTimeZone('UTC');\n$a = new DateTimeImmutable('2026-12-01', $z);\n$b = new DateTimeImmutable('2026-12-25', $z);\necho $a->diff($b)->days, \"\\n\";",
"a": "24"
},
{
"q": "Which format letter gives the ISO weekday number (1 = Monday)?",
"w": "6 and 7 are the weekend.",
"a": "N"
},
{
"q": "Where should timestamps be stored?",
"w": "Unambiguous.",
"o": [
"In UTC, converted to local time for display",
"In the server's local time",
"As formatted strings"
],
"a": 0
}
],
"exOut": "Mon 2026-11-30 09:15 | Monday, November 30, 9:15 am\n10:45 original still 09:15\n1h 30m, earlier? true\n2026-12-24 is 24 days away\n17:15 UTC\nDST weekend: 23 hours\nFri Dec 4, ISO weekday 1"
},
{
"t": "Reusable grouping with callables",
"m": 14,
"b": "<p>Reports keep asking the same question: \"total X grouped by Y\". Instead of writing a new loop each time, write one function that takes the <em>key</em> and the <em>value</em> as callables:</p>\n<pre><code>function groupSum(iterable $rows, callable $key, callable $value): array\n{\n    $out = [];\n    foreach ($rows as $row) {\n        $k = $key($row);\n        $out[$k] = ($out[$k] ?? 0) + $value($row);\n    }\n    ksort($out);\n    return $out;\n}\n\ngroupSum($sales, fn($s) =&gt; $s['category'], fn($s) =&gt; $s['qty'] * $s['unit']);\ngroupSum($sales, fn($s) =&gt; $s['item'], fn($s) =&gt; $s['qty']);</code></pre>\n<ul><li>This is the same idea as Rust's generic <code>group_sum</code> and C++'s template version; in PHP, any callable works.</li><li><code>iterable</code> accepts arrays and generators (Level 5).</li><li>Small composable helpers (<code>groupSum</code>, <code>topN</code>, <code>pluck</code>) beat one giant reporting function.</li><li><code>array_walk($arr, fn(&amp;$v, $k) =&gt; ...)</code> modifies elements in place; <code>array_map</code> with keys: <code>array_map($fn, array_keys($a), $a)</code>.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction groupSum(iterable $rows, callable $key, callable $value): array\n{\n    $out = [];\n    foreach ($rows as $row) {\n        $k = $key($row);\n        $out[$k] = ($out[$k] ?? 0) + $value($row);\n    }\n    ksort($out);\n    return $out;\n}\n\nfunction topN(array $totals, int $n): array\n{\n    uksort($totals, fn($a, $b) => [$totals[$b], $a] <=> [$totals[$a], $b]);\n    return array_slice($totals, 0, $n, true);\n}\n\n$orders = [\n    ['driver' => 'Ana', 'zone' => 'east', 'tip' => 450],\n    ['driver' => 'Ben', 'zone' => 'west', 'tip' => 300],\n    ['driver' => 'Ana', 'zone' => 'west', 'tip' => 875],\n    ['driver' => 'Cy', 'zone' => 'east', 'tip' => 300],\n];\necho json_encode(groupSum($orders, fn($o) => $o['driver'], fn($o) => $o['tip'])), \"\\n\";\necho json_encode(groupSum($orders, fn($o) => $o['zone'], fn($o) => 1)), \"\\n\";\necho json_encode(topN(groupSum($orders, fn($o) => $o['driver'], fn($o) => $o['tip']), 2)), \"\\n\";\n$labels = array_map(fn($k, $v) => \"$k=$v\", array_keys(['a' => 1, 'b' => 2]), ['a' => 1, 'b' => 2]);\necho implode(\",\", $labels), \"\\n\";\n$prices = ['OATS' => 349, 'TEA' => 450];\narray_walk($prices, function (int &$p, string $sku): void {\n    $p += 25;\n});\necho json_encode($prices), \"\\n\";",
"task": "<p>Using a <code>groupSum</code> helper like the example's, from the shifts in the starter print: minutes worked per driver (<code>{\"Ana\":480,\"Ben\":390,\"Cy\":270}</code>); deliveries per weekday name, where the key callable formats the date with <code>'D'</code> (<code>{\"Fri\":11,\"Sat\":21}</code>); and the driver with the most deliveries, by passing a deliveries grouping to a <code>topN</code> helper with n = 1 (<code>top: Ana 18</code>).</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$shifts = [\n    ['driver' => 'Ana', 'date' => '2026-11-27', 'minutes' => 240, 'deliveries' => 7],\n    ['driver' => 'Ben', 'date' => '2026-11-27', 'minutes' => 150, 'deliveries' => 4],\n    ['driver' => 'Ana', 'date' => '2026-11-28', 'minutes' => 240, 'deliveries' => 11],\n    ['driver' => 'Ben', 'date' => '2026-11-28', 'minutes' => 240, 'deliveries' => 6],\n    ['driver' => 'Cy', 'date' => '2026-11-28', 'minutes' => 270, 'deliveries' => 4],\n];",
"ck": "assert(/function\\s+groupSum\\s*\\(/.test(code) && /callable/.test(code), \"Write groupSum taking callables.\");\nassert(/format\\(\\s*'D'\\s*\\)/.test(code), \"Group by the 'D' weekday format.\");\nassert(out.trim() === \"{\\\"Ana\\\":480,\\\"Ben\\\":390,\\\"Cy\\\":270}\\n{\\\"Fri\\\":11,\\\"Sat\\\":21}\\ntop: Ana 18\", \"Check the three lines.\");",
"h": "groupSum($shifts, fn($s) => (new DateTimeImmutable($s['date']))->format('D'), fn($s) => $s['deliveries'])",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$shifts = [\n    ['driver' => 'Ana', 'date' => '2026-11-27', 'minutes' => 240, 'deliveries' => 7],\n    ['driver' => 'Ben', 'date' => '2026-11-27', 'minutes' => 150, 'deliveries' => 4],\n    ['driver' => 'Ana', 'date' => '2026-11-28', 'minutes' => 240, 'deliveries' => 11],\n    ['driver' => 'Ben', 'date' => '2026-11-28', 'minutes' => 240, 'deliveries' => 6],\n    ['driver' => 'Cy', 'date' => '2026-11-28', 'minutes' => 270, 'deliveries' => 4],\n];\n\nfunction groupSum(iterable $rows, callable $key, callable $value): array\n{\n    $out = [];\n    foreach ($rows as $row) {\n        $k = $key($row);\n        $out[$k] = ($out[$k] ?? 0) + $value($row);\n    }\n    ksort($out);\n    return $out;\n}\n\nfunction topN(array $totals, int $n): array\n{\n    uksort($totals, fn($a, $b) => [$totals[$b], $a] <=> [$totals[$a], $b]);\n    return array_slice($totals, 0, $n, true);\n}\n\necho json_encode(groupSum($shifts, fn($s) => $s['driver'], fn($s) => $s['minutes'])), \"\\n\";\necho json_encode(groupSum($shifts, fn($s) => (new DateTimeImmutable($s['date']))->format('D'), fn($s) => $s['deliveries'])), \"\\n\";\n$top = topN(groupSum($shifts, fn($s) => $s['driver'], fn($s) => $s['deliveries']), 1);\necho \"top: \", array_key_first($top), \" \", $top[array_key_first($top)], \"\\n\";",
"deeper": "<p>Passing behaviour as arguments (\"higher-order functions\") is the core idea of functional programming. Once <code>groupSum</code> exists, every new report is one line, and the grouping logic has been tested once.</p>\n<p>Note that <code>ksort</code> sorts the weekday keys alphabetically (Fri before Sat), not in week order. For calendar order, key by <code>'N'</code> (1–7) and map to names when printing.</p>",
"terms": [
[
"higher-order function",
"A function that takes or returns functions."
],
[
"callable",
"Any value PHP can call: closures, function names, [obj, 'method']."
],
[
"iterable",
"A type accepting arrays and Traversable objects."
],
[
"array_walk",
"Applies a callback to each element, optionally modifying it by reference."
]
],
"mistakes": [
"Copy-pasted grouping loops with subtle differences.",
"Expecting ksort to sort weekday names chronologically.",
"array_walk callbacks without & when modifying."
],
"recap": [
"groupSum($rows, $key, $value).",
"topN with uksort and <=>.",
"array_walk for in-place updates.",
"Compose small helpers."
],
"qs": [
{
"q": "What's printed?",
"w": "1 + 3 + 3.",
"p": 1,
"c": "<?php\nfunction apply(callable $f, int $x): int { return $f($f($x)); }\necho apply(fn($n) => $n + 3, 1), \"\\n\";",
"a": "7"
},
{
"q": "What's printed?",
"w": "Grouped by length.",
"p": 1,
"c": "<?php\n$g = [];\nforeach ([\"ab\", \"c\", \"de\", \"f\"] as $w) {\n    $g[strlen($w)][] = $w;\n}\necho implode(\",\", $g[2]), \"\\n\";",
"a": "ab,de"
},
{
"q": "What's printed?",
"w": "By reference.",
"p": 1,
"c": "<?php\n$a = [1, 2, 3];\narray_walk($a, function (&$v) { $v *= 10; });\necho implode(\",\", $a), \"\\n\";",
"a": "10,20,30"
},
{
"q": "What is a higher-order function?",
"w": "groupSum takes two.",
"o": [
"A function that takes or returns other functions",
"A function defined inside a class",
"A recursive function"
],
"a": 0
},
{
"q": "Which type accepts both arrays and generators?",
"w": "And Traversable objects.",
"o": [
"iterable",
"array",
"mixed[]"
],
"a": 0
},
{
"q": "Does ksort put the keys \"Sat\", \"Fri\", \"Mon\" in weekday order?",
"w": "Key by 'N' for week order.",
"o": [
"No, it sorts them alphabetically: Fri, Mon, Sat",
"Yes, PHP knows weekday names"
],
"a": 0
}
],
"exOut": "{\"Ana\":1325,\"Ben\":300,\"Cy\":300}\n{\"east\":2,\"west\":2}\n{\"Ana\":1325,\"Ben\":300}\na=1,b=2\n{\"OATS\":374,\"TEA\":475}"
},
{
"t": "Recursion and nested data",
"m": 12,
"b": "<p>Category trees, nested menus and JSON documents are recursive structures, and recursive functions handle them naturally:</p>\n<pre><code>$catalog = [\n    'Grocery' =&gt; [\n        'Pantry' =&gt; ['OATS' =&gt; 349, 'RICE' =&gt; 899],\n        'Drinks' =&gt; ['TEA' =&gt; 450, 'Coffee' =&gt; ['BEANS' =&gt; 1199]],\n    ],\n    'Household' =&gt; ['SOAP' =&gt; 1349],\n];\n\nfunction countItems(array $node): int\n{\n    $n = 0;\n    foreach ($node as $child) {\n        $n += is_array($child) ? countItems($child) : 1;   // recurse or count a leaf\n    }\n    return $n;\n}</code></pre>\n<ul><li>Every recursive function needs a <strong>base case</strong> (here: a leaf price) and a step towards it.</li><li>Pass extra parameters to carry context down (the path so far, the depth).</li><li><code>array_walk_recursive</code> visits every leaf; <code>json_encode($x, JSON_PRETTY_PRINT)</code> shows structure.</li><li>PHP has no tail-call optimisation; deep recursion (tens of thousands of levels) can exhaust the stack, but data trees are rarely that deep.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$catalog = [\n    'Grocery' => [\n        'Pantry' => ['OATS' => 349, 'RICE' => 899],\n        'Drinks' => ['TEA' => 450, 'Coffee' => ['BEANS' => 1199]],\n    ],\n    'Household' => ['SOAP' => 1349],\n];\n\nfunction countItems(array $node): int\n{\n    $n = 0;\n    foreach ($node as $child) {\n        $n += is_array($child) ? countItems($child) : 1;\n    }\n    return $n;\n}\n\nfunction printTree(array $node, int $depth = 0): void\n{\n    foreach ($node as $name => $child) {\n        echo str_repeat(\"  \", $depth), $name, is_array($child) ? \"\" : \" \" . $child, \"\\n\";\n        if (is_array($child)) {\n            printTree($child, $depth + 1);\n        }\n    }\n}\n\necho countItems($catalog), \" items\\n\";\nprintTree($catalog);\n$sum = 0;\narray_walk_recursive($catalog, function (int $price) use (&$sum): void {\n    $sum += $price;\n});\necho \"sum $sum\\n\";\nfunction factorial(int $n): int\n{\n    return $n <= 1 ? 1 : $n * factorial($n - 1);\n}\necho factorial(10), \"\\n\";",
"task": "<p>Write <code>function paths(array $node, string $prefix = \"\"): array</code> that returns every leaf as <code>\"Grocery/Pantry/OATS\"</code> mapped to its price, recursing into sub-arrays and building the path as it goes. Print each path and price for the catalog in the starter, one per line (<code>Grocery/Pantry/OATS 349</code> …), then the most expensive leaf using <code>arsort</code> (<code>max: Household/SOAP 1349</code>).</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$catalog = [\n    'Grocery' => [\n        'Pantry' => ['OATS' => 349, 'RICE' => 899],\n        'Drinks' => ['TEA' => 450, 'Coffee' => ['BEANS' => 1199]],\n    ],\n    'Household' => ['SOAP' => 1349],\n];",
"ck": "assert(/function\\s+paths\\s*\\([\\s\\S]*paths\\(/.test(code), \"paths must call itself.\");\nassert(/arsort/.test(code), \"Find the maximum with arsort.\");\nassert(out.trim() === \"Grocery/Pantry/OATS 349\\nGrocery/Pantry/RICE 899\\nGrocery/Drinks/TEA 450\\nGrocery/Drinks/Coffee/BEANS 1199\\nHousehold/SOAP 1349\\nmax: Household/SOAP 1349\", \"Check the six lines.\");",
"h": "$path = $prefix === \"\" ? $name : \"$prefix/$name\"; $out = is_array($child) ? $out + paths($child, $path) : $out + [$path => $child];",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$catalog = [\n    'Grocery' => [\n        'Pantry' => ['OATS' => 349, 'RICE' => 899],\n        'Drinks' => ['TEA' => 450, 'Coffee' => ['BEANS' => 1199]],\n    ],\n    'Household' => ['SOAP' => 1349],\n];\n\nfunction paths(array $node, string $prefix = \"\"): array\n{\n    $out = [];\n    foreach ($node as $name => $child) {\n        $path = $prefix === \"\" ? $name : \"$prefix/$name\";\n        if (is_array($child)) {\n            $out += paths($child, $path);\n        } else {\n            $out[$path] = $child;\n        }\n    }\n    return $out;\n}\n\n$all = paths($catalog);\nforeach ($all as $path => $price) {\n    echo \"$path $price\\n\";\n}\narsort($all);\necho \"max: \", array_key_first($all), \" \", $all[array_key_first($all)], \"\\n\";",
"deeper": "<p><code>$out += paths(...)</code> uses the array union operator: it adds keys from the right that the left doesn't have. Unlike <code>array_merge</code>, it never renumbers integer keys and never overwrites, which is what you want when merging maps with distinct keys.</p>\n<p>Rebuilding the tree from paths (splitting on \"/\") is the reverse problem, and a good extra exercise: it's how many CMSs store nested categories in flat database tables.</p>",
"terms": [
[
"recursion",
"A function calling itself on a smaller part of the problem."
],
[
"base case",
"The input a recursive function handles without recursing."
],
[
"array union (+)",
"Adds keys from the right array missing on the left."
],
[
"array_walk_recursive",
"Applies a callback to every leaf of a nested array."
]
],
"mistakes": [
"Missing base case (infinite recursion).",
"array_merge where + (union) is meant, or the reverse.",
"Losing the path context by not passing it down."
],
"recap": [
"Base case + recursive step.",
"Pass context as parameters.",
"is_array to detect branches.",
"+ to merge distinct-key maps."
],
"qs": [
{
"q": "What's printed?",
"w": "Head plus the sum of the rest.",
"p": 1,
"c": "<?php\nfunction sum(array $a): int { return $a === [] ? 0 : $a[0] + sum(array_slice($a, 1)); }\necho sum([4, 5, 6]), \"\\n\";",
"a": "15"
},
{
"q": "What's printed?",
"w": "Three levels of nesting.",
"p": 1,
"c": "<?php\nfunction depth(array $a): int {\n    $d = 0;\n    foreach ($a as $v) { if (is_array($v)) { $d = max($d, depth($v)); } }\n    return $d + 1;\n}\necho depth([1, [2, [3]]]), \"\\n\";",
"a": "3"
},
{
"q": "What's printed?",
"w": "Union keeps the left value.",
"p": 1,
"c": "<?php\necho json_encode(['a' => 1] + ['a' => 9, 'b' => 2]), \"\\n\";",
"a": "{\"a\":1,\"b\":2}"
},
{
"q": "What does every recursive function need to stop?",
"w": "Otherwise it recurses forever.",
"o": [
"A base case",
"A static variable",
"A return type"
],
"a": 0
},
{
"q": "Which function applies a callback to every leaf of a nested array?",
"w": "Leaves only, not the sub-arrays.",
"a": "array_walk_recursive"
},
{
"q": "Does PHP optimise tail calls?",
"w": "Fine for normal data trees.",
"o": [
"No, so very deep recursion can exhaust the stack",
"Yes, always"
],
"a": 0
}
],
"exOut": "5 items\nGrocery\n  Pantry\n    OATS 349\n    RICE 899\n  Drinks\n    TEA 450\n    Coffee\n      BEANS 1199\nHousehold\n  SOAP 1349\nsum 4246\n3628800"
},
{
"t": "Level project: a sales-analytics pipeline",
"m": 40,
"project": true,
"b": "<p>The analytics pipeline from the C++ and Rust courses, in PHP, starting from a raw text log. Requirements:</p>\n<ul><li>Parse each log line like <code>2026-11-27 09:14 #1 produce/apples 3 @ 1.29</code> with one anchored regex using named groups (date, time, receipt, category, item, signed qty, price), converting prices to cents without floats.</li><li>Lines that don't match are skipped silently (the log has none, but the parser must not crash on one).</li><li>Filter out refunds (qty ≤ 0) with <code>array_filter</code>.</li><li>Use a <code>groupSum(iterable $rows, callable $key, callable $value): array</code> helper for revenue by category and units by item, and a <code>topN</code> helper for the top 3 items.</li><li>Average receipt value: total revenue divided by the number of distinct receipts, rounded half up. Categories over $20: list them or print <code>none</code>.</li></ul>\n<p>The output must match the C++ and Rust versions:</p>\n<pre><code>bakery $17.97\ndairy $19.41\nproduce $15.30\ntop items: apples 8, yogurt 6, milk 3\naverage receipt $8.78\nover $20: none</code></pre>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$pattern = '/^(?<date>\\d{4}-\\d{2}-\\d{2}) (?<time>\\d{2}:\\d{2}) #(?<receipt>\\d+) (?<cat>[a-z]+)\\/(?<item>[a-z]+) (?<qty>-?\\d+) @ (?<dollars>\\d+)\\.(?<cents>\\d{2})$/';\npreg_match($pattern, \"2026-11-27 09:14 #1 produce/apples 3 @ 1.29\", $m);\necho $m['cat'], \" \", $m['item'], \" \", (int) $m['qty'], \" \", (int) $m['dollars'] * 100 + (int) $m['cents'], \"\\n\";\necho preg_match($pattern, \"2026-11-27 #1 apples\"), \"\\n\";",
"task": "<p>Implement the pipeline for the log in the starter.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\nconst LOG = \"2026-11-27 09:14 #1 produce/apples 3 @ 1.29\n2026-11-27 09:14 #1 dairy/milk 1 @ 3.89\n2026-11-27 10:02 #2 bakery/bagels 2 @ 5.99\n2026-11-27 11:30 #3 produce/kale 2 @ 2.49\n2026-11-27 12:05 #4 dairy/yogurt -1 @ 1.29\n2026-11-27 12:40 #5 dairy/yogurt 6 @ 1.29\n2026-11-28 08:55 #6 bakery/bread 1 @ 5.99\n2026-11-28 08:55 #6 produce/apples 5 @ 1.29\n2026-11-28 09:20 #7 dairy/milk 2 @ 3.89\";",
"ck": "assert(/\\?<\\w+>/.test(code) && /preg_match/.test(code), \"Parse with a named-group regex.\");\nassert(/function\\s+groupSum\\s*\\(/.test(code) && /callable/.test(code), \"Write a groupSum helper taking callables.\");\nassert(/array_filter/.test(code), \"Filter refunds with array_filter.\");\nassert(out.trim() === \"bakery $17.97\\ndairy $19.41\\nproduce $15.30\\ntop items: apples 8, yogurt 6, milk 3\\naverage receipt $8.78\\nover $20: none\", \"Check the report line by line.\");",
"h": "$receipts = count(array_unique(array_column($sales, 'receipt'))); $avg = intdiv($revenue + intdiv($receipts, 2), $receipts);",
"s": "<?php\n\ndeclare(strict_types=1);\n\nconst LOG = \"2026-11-27 09:14 #1 produce/apples 3 @ 1.29\n2026-11-27 09:14 #1 dairy/milk 1 @ 3.89\n2026-11-27 10:02 #2 bakery/bagels 2 @ 5.99\n2026-11-27 11:30 #3 produce/kale 2 @ 2.49\n2026-11-27 12:05 #4 dairy/yogurt -1 @ 1.29\n2026-11-27 12:40 #5 dairy/yogurt 6 @ 1.29\n2026-11-28 08:55 #6 bakery/bread 1 @ 5.99\n2026-11-28 08:55 #6 produce/apples 5 @ 1.29\n2026-11-28 09:20 #7 dairy/milk 2 @ 3.89\";\n\nconst LINE = '/^(?<date>\\d{4}-\\d{2}-\\d{2}) (?<time>\\d{2}:\\d{2}) #(?<receipt>\\d+) (?<cat>[a-z]+)\\/(?<item>[a-z]+) (?<qty>-?\\d+) @ (?<dollars>\\d+)\\.(?<cents>\\d{2})$/';\n\nfunction money(int $c): string\n{\n    return sprintf('$%d.%02d', intdiv($c, 100), $c % 100);\n}\n\nfunction parseSales(string $log): array\n{\n    $sales = [];\n    foreach (explode(\"\\n\", $log) as $line) {\n        if (!preg_match(LINE, $line, $m)) {\n            continue;\n        }\n        $sales[] = [\n            'receipt' => (int) $m['receipt'],\n            'category' => $m['cat'],\n            'item' => $m['item'],\n            'qty' => (int) $m['qty'],\n            'unit' => (int) $m['dollars'] * 100 + (int) $m['cents'],\n        ];\n    }\n    return $sales;\n}\n\nfunction groupSum(iterable $rows, callable $key, callable $value): array\n{\n    $out = [];\n    foreach ($rows as $row) {\n        $k = $key($row);\n        $out[$k] = ($out[$k] ?? 0) + $value($row);\n    }\n    ksort($out);\n    return $out;\n}\n\nfunction topN(array $totals, int $n): array\n{\n    uksort($totals, fn($a, $b) => [$totals[$b], $a] <=> [$totals[$a], $b]);\n    return array_slice($totals, 0, $n, true);\n}\n\n$sales = array_filter(parseSales(LOG), fn($s) => $s['qty'] > 0);\n$total = fn(array $s): int => $s['qty'] * $s['unit'];\n\n$byCategory = groupSum($sales, fn($s) => $s['category'], $total);\nforeach ($byCategory as $cat => $cents) {\n    echo $cat, \" \", money($cents), \"\\n\";\n}\n\n$top = topN(groupSum($sales, fn($s) => $s['item'], fn($s) => $s['qty']), 3);\n$parts = [];\nforeach ($top as $item => $units) {\n    $parts[] = \"$item $units\";\n}\necho \"top items: \", implode(\", \", $parts), \"\\n\";\n\n$revenue = array_sum(array_map($total, $sales));\n$receipts = count(array_unique(array_column($sales, 'receipt')));\necho \"average receipt \", money(intdiv($revenue + intdiv($receipts, 2), $receipts)), \"\\n\";\n\n$over = array_keys(array_filter($byCategory, fn($c) => $c > 2000));\necho \"over $20: \", $over === [] ? \"none\" : implode(\", \", $over), \"\\n\";",
"deeper": "<p>The regex does the validation and the type conversion's groundwork at once: because the pattern only accepts <code>\\d+\\.\\d{2}</code>, building cents from the two integer groups is exact. The C++ and Rust versions began from structs already in memory; parsing text first is closer to what real reporting code does.</p>\n<p>Average receipt: the refund (receipt 4) is filtered out before counting receipts, so 5268 cents over 6 receipts is 878, rounded half up with <code>intdiv($revenue + intdiv($n, 2), $n)</code>.</p>",
"terms": [
[
"pipeline",
"Data flowing through parse, filter, group and report steps."
],
[
"distinct count",
"count(array_unique(...))."
],
[
"half-up rounding",
"Adding half the divisor before integer division."
]
],
"mistakes": [
"Floats when converting \"1.29\" to cents.",
"Counting the refund's receipt in the average.",
"Forgetting the escaped / inside the pattern."
],
"recap": [
"Regex with named groups to parse.",
"array_filter for refunds.",
"groupSum and topN helpers.",
"array_unique for distinct receipts."
],
"mac": "<p>On your Mac, save the log as <code>sales.log</code>, read it with <code>file_get_contents</code>, and add a report of revenue by weekday using DateTimeImmutable on the date group.</p>",
"qs": [
{
"q": "How many units of apples were sold in total?",
"w": "3 + 5.",
"a": "8"
},
{
"q": "Why does the pattern contain \\/ in the middle?",
"w": "Or choose another delimiter like #...#.",
"o": [
"/ is the pattern delimiter, so a literal slash must be escaped",
"\\/ means \"any character\"",
"To match a backslash"
],
"a": 0
},
{
"q": "How many distinct receipts remain after filtering out the refund?",
"w": "Receipts 1, 2, 3, 5, 6, 7.",
"a": "6"
},
{
"q": "Why build cents from the dollars and cents groups rather than (float) \"1.29\" * 100?",
"w": "Avoid floats for money.",
"o": [
"Integer arithmetic is exact; the float route can give 128.99999",
"floats can't be parsed from strings",
"It's required by preg_match"
],
"a": 0
},
{
"q": "What does topN use to break ties between equal unit counts?",
"w": "The second key in the <=> arrays.",
"o": [
"The item name, ascending",
"Insertion order",
"Revenue"
],
"a": 0
},
{
"q": "What's the dairy revenue in cents?",
"w": "389 + 774 + 778.",
"a": "1941"
}
],
"exOut": "produce apples 3 129\n0"
}
],
"predict": [
{
"c": "<?php\necho preg_match('/^\\d+$/', \"12a\"), preg_match('/\\d+/', \"12a\"), \"\\n\";",
"o": [
"01",
"11"
],
"a": "01",
"why": "The anchored pattern fails on \"a\"."
},
{
"c": "<?php\necho preg_replace('/(\\d+)/', '[$1]', \"a1b23\"), \"\\n\";",
"o": [
"a[1]b[23]",
"a[1]b[2][3]"
],
"a": "a[1]b[23]",
"why": "\\d+ is greedy."
},
{
"c": "<?php\necho str_replace(\"aa\", \"a\", \"aaaa\"), \"\\n\";",
"o": [
"aa",
"a"
],
"a": "aa",
"why": "One pass, non-overlapping."
},
{
"c": "<?php\n$t = new DateTimeImmutable('2026-11-30', new DateTimeZone('UTC'));\n$t->modify('+1 day');\necho $t->format('d'), \"\\n\";",
"o": [
"30",
"01"
],
"a": "30",
"why": "modify returns a new object, which was discarded."
},
{
"c": "<?php\necho implode(\"|\", preg_split('/\\s*,\\s*/', \"a , b,c\")), \"\\n\";",
"o": [
"a|b|c",
"a |b|c"
],
"a": "a|b|c",
"why": "Spaces around commas are part of the delimiter."
},
{
"c": "<?php\n$z = new DateTimeZone('UTC');\n$a = new DateTimeImmutable('2026-11-30 22:00', $z);\necho $a->modify('+3 hours')->format('D H:i'), \"\\n\";",
"o": [
"Tue 01:00",
"Mon 25:00"
],
"a": "Tue 01:00",
"why": "Rolls into Tuesday."
},
{
"c": "<?php\nfunction f(int $n): string { return $n < 2 ? (string) $n : f(intdiv($n, 2)) . ($n % 2); }\necho f(6), \"\\n\";",
"o": [
"110",
"011"
],
"a": "110",
"why": "Binary of 6."
},
{
"c": "<?php\npreg_match_all('/(\\w)(\\d)/', \"a1 b2\", $m);\necho implode(\"\", $m[2]), \"\\n\";",
"o": [
"12",
"a1b2"
],
"a": "12",
"why": "Default order groups by capture group."
},
{
"c": "<?php\necho strtr(\"cat\", \"act\", \"ACT\"), \"\\n\";",
"o": [
"CAT",
"cat"
],
"a": "CAT",
"why": "Character-by-character translation."
},
{
"c": "<?php\n$t = DateTimeImmutable::createFromFormat('d/m/Y', '03/04/2026', new DateTimeZone('UTC'));\necho $t->format('M j'), \"\\n\";",
"o": [
"Apr 3",
"Mar 4"
],
"a": "Apr 3",
"why": "d/m/Y puts the day first."
}
],
"bugs": [
{
"c": "<?php\n$tags = preg_split('/\\s*,\\s*/', \"oats, , tea,\");\necho count($tags), \" tags\\n\";",
"o": "2 tags",
"tip": "Empty pieces between and after the commas are counted. Pass -1 and PREG_SPLIT_NO_EMPTY (and allow the blank between commas).",
"fix": "<?php\n$tags = preg_split('/[\\s,]+/', \"oats, , tea,\", -1, PREG_SPLIT_NO_EMPTY);\necho count($tags), \" tags\\n\";"
},
{
"c": "<?php\n$code = \"XSKU-1042Z\";\necho preg_match('/SKU-\\d{4}/', $code) ? \"valid\" : \"invalid\", \"\\n\";",
"o": "invalid",
"tip": "Without anchors the pattern matches inside the string. Anchor it with ^ and $.",
"fix": "<?php\n$code = \"XSKU-1042Z\";\necho preg_match('/^SKU-\\d{4}$/', $code) ? \"valid\" : \"invalid\", \"\\n\";"
},
{
"c": "<?php\n$tz = new DateTimeZone('UTC');\n$t = new DateTime('2026-11-30 09:00', $tz);\n$deadline = $t;\n$deadline->modify('+45 minutes');\necho $t->format('H:i'), \" to \", $deadline->format('H:i'), \"\\n\";",
"o": "09:00 to 09:45",
"tip": "DateTime is mutable and both variables hold the same object, so the start time changed too. Use DateTimeImmutable.",
"fix": "<?php\n$tz = new DateTimeZone('UTC');\n$t = new DateTimeImmutable('2026-11-30 09:00', $tz);\n$deadline = $t->modify('+45 minutes');\necho $t->format('H:i'), \" to \", $deadline->format('H:i'), \"\\n\";"
},
{
"c": "<?php\n$tpl = \"{a} and {b}\";\n$out = str_replace(\"{a}\", \"{b}\", $tpl);\n$out = str_replace(\"{b}\", \"tea\", $out);\necho $out, \"\\n\";",
"o": "{b} and tea",
"tip": "The first replacement inserted text that the second replacement then changed. Use strtr with an array (one pass).",
"fix": "<?php\n$tpl = \"{a} and {b}\";\necho strtr($tpl, [\"{a}\" => \"{b}\", \"{b}\" => \"tea\"]), \"\\n\";"
},
{
"c": "<?php\n$item = \"3.49\";\necho preg_match('/^' . $item . '$/', \"3249\") ? \"match\" : \"no match\", \"\\n\";",
"o": "no match",
"tip": ". in the price means \"any character\", so 3249 matches. Escape the text with preg_quote.",
"fix": "<?php\n$item = \"3.49\";\necho preg_match('/^' . preg_quote($item, '/') . '$/', \"3249\") ? \"match\" : \"no match\", \"\\n\";"
},
{
"c": "<?php\nfunction countLeaves(array $node): int\n{\n    $n = 0;\n    foreach ($node as $child) {\n        $n += is_array($child) ? 1 : 1;\n    }\n    return $n;\n}\n\necho countLeaves(['a' => 1, 'b' => ['c' => 2, 'd' => 3]]), \"\\n\";",
"o": "3",
"tip": "Branches count as 1 instead of recursing. Call countLeaves on sub-arrays.",
"fix": "<?php\nfunction countLeaves(array $node): int\n{\n    $n = 0;\n    foreach ($node as $child) {\n        $n += is_array($child) ? countLeaves($child) : 1;\n    }\n    return $n;\n}\n\necho countLeaves(['a' => 1, 'b' => ['c' => 2, 'd' => 3]]), \"\\n\";"
},
{
"c": "<?php\n$sales = [['r' => 1, 't' => 500], ['r' => 1, 't' => 300], ['r' => 2, 't' => 400]];\n$avg = intdiv(array_sum(array_column($sales, 't')), count($sales));\necho $avg, \"\\n\";",
"o": "600",
"tip": "The average is per receipt, but count($sales) counts lines. Count distinct receipts.",
"fix": "<?php\n$sales = [['r' => 1, 't' => 500], ['r' => 1, 't' => 300], ['r' => 2, 't' => 400]];\n$avg = intdiv(array_sum(array_column($sales, 't')), count(array_unique(array_column($sales, 'r'))));\necho $avg, \"\\n\";"
},
{
"c": "<?php\npreg_match_all('/(\\w+)=(\\d+)/', \"oats=3 tea=12\", $m);\nforeach ($m as [$whole, $sku, $qty]) {\n    echo \"$sku:$qty \";\n}\necho \"\\n\";",
"o": "oats:3 tea:12",
"tip": "Without PREG_SET_ORDER, $m is grouped by capture group, not by match. Pass the flag.",
"fix": "<?php\npreg_match_all('/(\\w+)=(\\d+)/', \"oats=3 tea=12\", $m, PREG_SET_ORDER);\n$out = [];\nforeach ($m as [$whole, $sku, $qty]) {\n    $out[] = \"$sku:$qty\";\n}\necho implode(\" \", $out), \"\\n\";"
}
]
});
