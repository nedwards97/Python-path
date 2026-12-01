/* generated from course-src/php/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Files, JSON, generators and databases",
"blurb": "Working with persistent data: reading and writing files safely, CSV with fgetcsv and header mapping, JSON encoding and decoding with validation, generators for lazy, memory-friendly pipelines, and SQL databases through PDO with prepared statements, transactions and aggregates, ending with a CSV-to-SQLite sales report.",
"lessons": [
{
"t": "Reading and writing files",
"m": 14,
"b": "<p>PHP's file functions come in two styles. Whole-file helpers are simplest:</p>\n<pre><code>file_put_contents($path, \"line 1\\n\");                     // write (replace)\nfile_put_contents($path, \"line 2\\n\", FILE_APPEND | LOCK_EX); // append, with a lock\n$text = file_get_contents($path);                          // read everything (false on failure)\n$lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);</code></pre>\n<p>Handles stream a file piece by piece (essential for big files):</p>\n<pre><code>$h = fopen($path, 'r');            // 'r' read, 'w' write/truncate, 'a' append, 'x' create new only\nwhile (($line = fgets($h)) !== false) { ... }\nfclose($h);</code></pre>\n<ul><li>Build paths from <code>__DIR__</code> (the current file's directory), not the working directory: <code>__DIR__ . '/data/orders.csv'</code>.</li><li><code>file_exists</code>, <code>is_file</code>, <code>is_dir</code>, <code>filesize</code>, <code>unlink</code> (delete), <code>rename</code>, <code>mkdir($d, 0775, true)</code>, <code>basename</code>, <code>pathinfo</code>.</li><li>Temporary files: <code>tempnam(sys_get_temp_dir(), 'rep')</code> or <code>tmpfile()</code>.</li><li>Failed file functions return <code>false</code> and emit a warning; check results (or use an error handler, Level 4). Close handles in <code>finally</code>.</li><li>Safe writes: write to a temporary file, then <code>rename</code> it over the target, so readers never see a half-written file.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$dir = sys_get_temp_dir() . '/codepath-' . getmypid();\nmkdir($dir, 0775, true);\n$path = \"$dir/notes.txt\";\n\nfile_put_contents($path, \"scan OATS\\n\");\nfile_put_contents($path, \"scan TEA\\npay\\n\", FILE_APPEND | LOCK_EX);\necho filesize($path), \" bytes\\n\";\necho json_encode(file($path, FILE_IGNORE_NEW_LINES)), \"\\n\";\n\n$h = fopen($path, 'r');\ntry {\n    $n = 0;\n    while (($line = fgets($h)) !== false) {\n        $n++;\n        echo $n, \": \", rtrim($line), \"\\n\";\n    }\n} finally {\n    fclose($h);\n}\n\n$info = pathinfo('/var/data/report-2026-11.json');\necho $info['basename'], \" \", $info['extension'], \" \", $info['filename'], \"\\n\";\n\n$tmp = \"$path.tmp\";\nfile_put_contents($tmp, \"replaced safely\\n\");\nrename($tmp, $path);\necho trim(file_get_contents($path)), \"\\n\";\n\nvar_dump(file_exists(\"$dir/missing.txt\"));\nunlink($path);\nrmdir($dir);\necho is_dir($dir) ? \"still there\" : \"cleaned up\", \"\\n\";",
"task": "<p>Write a shift log: create a temp file with <code>tempnam(sys_get_temp_dir(), 'log')</code>, append three lines with <code>FILE_APPEND</code> (<code>Mon 510</code>, <code>Tue 540</code>, <code>Thu 615</code>, minutes worked), then read it back with <code>fopen</code>/<code>fgets</code> in a <code>try/finally</code> that closes the handle, summing the minutes. Print <code>3 shifts, 1665 minutes</code>, then delete the file and print <code>deleted: yes</code> using <code>file_exists</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/tempnam/.test(code) && /FILE_APPEND/.test(code), \"Create a temp file and append with FILE_APPEND.\");\nassert(/fopen/.test(code) && /fgets/.test(code) && /finally[\\s\\S]*fclose/.test(code), \"Read with fopen/fgets and close in finally.\");\nassert(/unlink/.test(code), \"Delete the file with unlink.\");\nassert(out.trim() === \"3 shifts, 1665 minutes\\ndeleted: yes\", \"Check both lines.\");",
"h": "while (($line = fgets($h)) !== false) { [, $mins] = explode(\" \", trim($line)); $total += (int) $mins; $count++; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$path = tempnam(sys_get_temp_dir(), 'log');\nforeach ([\"Mon 510\", \"Tue 540\", \"Thu 615\"] as $entry) {\n    file_put_contents($path, \"$entry\\n\", FILE_APPEND);\n}\n$h = fopen($path, 'r');\n$count = 0;\n$total = 0;\ntry {\n    while (($line = fgets($h)) !== false) {\n        [, $mins] = explode(\" \", trim($line));\n        $total += (int) $mins;\n        $count++;\n    }\n} finally {\n    fclose($h);\n}\necho \"$count shifts, $total minutes\\n\";\nunlink($path);\necho \"deleted: \", file_exists($path) ? \"no\" : \"yes\", \"\\n\";",
"deeper": "<p><code>LOCK_EX</code> matters on web servers, where two requests can append to the same log at the same moment; without a lock, lines can interleave. The rename trick works because renaming within one filesystem is atomic on macOS and Linux.</p>\n<p><code>[, $mins] = explode(...)</code> skips the first element in destructuring, a handy way to ignore fields.</p>",
"terms": [
[
"file handle",
"A resource for reading or writing a file piece by piece."
],
[
"__DIR__",
"The directory of the current PHP file."
],
[
"atomic rename",
"Replacing a file in one step so readers never see partial content."
],
[
"LOCK_EX",
"An exclusive lock while writing."
]
],
"mistakes": [
"Relative paths that depend on the working directory.",
"Not checking for false from file functions.",
"Reading huge files with file_get_contents."
],
"recap": [
"file_put_contents / file_get_contents / file().",
"fopen, fgets, fclose in finally.",
"__DIR__ for paths.",
"Write temp, then rename."
],
"qs": [
{
"q": "Which mode opens a file for appending?",
"w": "'w' truncates the file.",
"o": [
"'a'",
"'w'",
"'r+'"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Without FILE_APPEND the file is replaced.",
"p": 1,
"c": "<?php\n$p = tempnam(sys_get_temp_dir(), 't');\nfile_put_contents($p, \"ab\");\nfile_put_contents($p, \"cd\");\necho file_get_contents($p), \"\\n\";\nunlink($p);",
"a": "cd"
},
{
"q": "What's printed?",
"w": "The last extension.",
"p": 1,
"c": "<?php\necho pathinfo(\"/data/orders.2026.csv\", PATHINFO_EXTENSION), \"\\n\";",
"a": "csv"
},
{
"q": "Which constant gives the directory of the current PHP file?",
"w": "Build paths from it.",
"a": "__DIR__"
},
{
"q": "What does fgets return at the end of a file?",
"w": "Loop while it's !== false.",
"o": [
"false",
"An empty string",
"null"
],
"a": 0
},
{
"q": "Why write to a temporary file and then rename it?",
"w": "Atomic replacement.",
"o": [
"Readers never see a half-written file",
"rename is faster than writing",
"PHP can't overwrite files directly"
],
"a": 0
}
],
"exOut": "23 bytes\n[\"scan OATS\",\"scan TEA\",\"pay\"]\n1: scan OATS\n2: scan TEA\n3: pay\nreport-2026-11.json json report-2026-11\nreplaced safely\nbool(false)\ncleaned up"
},
{
"t": "CSV files",
"m": 14,
"b": "<p>CSV looks trivial until a field contains a comma or quotes. Use PHP's CSV functions, never <code>explode(\",\")</code>:</p>\n<pre><code>$h = fopen($path, 'r');\n$header = fgetcsv($h, escape: '');                 // first row: column names\nwhile (($row = fgetcsv($h, escape: '')) !== false) {\n    if ($row === [null]) continue;                  // blank line\n    $record = array_combine($header, $row);         // ['id' =&gt; 'ORD-1001', 'qty' =&gt; '2', ...]\n}\n\n$out = fopen('php://output', 'w');                  // or a file, or php://memory\nfputcsv($out, ['sku', 'name'], escape: '');\nfputcsv($out, ['OATS', 'Oats, rolled \"large\"'], escape: '');   // quoted automatically\n\nstr_getcsv('a,\"b,c\",d', escape: '');               // parse one line from a string</code></pre>\n<ul><li>Pass <code>escape: ''</code>: the legacy backslash escape is non-standard, and relying on its default is deprecated in PHP 8.4+, which your Mac's PHP will warn about.</li><li>Every field arrives as a string: validate and convert (Level 0's filter_var, Level 4's exceptions).</li><li><code>array_combine</code> throws a <code>ValueError</code> if a row has the wrong number of columns: check <code>count($row)</code> first and report the line number.</li><li><code>php://memory</code> and <code>php://temp</code> are in-memory streams, handy for tests.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$csv = \"sku,name,cents\\nOATS,\\\"Oats, rolled \\\"\\\"large\\\"\\\"\\\",349\\n\\nTEA,Green tea,450\\nRICE,Rice\\n\";\n$h = fopen('php://memory', 'w+');\nfwrite($h, $csv);\nrewind($h);\n\n$header = fgetcsv($h, escape: '');\n$line = 1;\nwhile (($row = fgetcsv($h, escape: '')) !== false) {\n    $line++;\n    if ($row === [null]) {\n        continue;\n    }\n    if (count($row) !== count($header)) {\n        echo \"line $line: expected \", count($header), \" columns, got \", count($row), \"\\n\";\n        continue;\n    }\n    $r = array_combine($header, $row);\n    echo $r['sku'], \" | \", $r['name'], \" | \", (int) $r['cents'], \"\\n\";\n}\nfclose($h);\n\n$out = fopen('php://output', 'w');\nfputcsv($out, ['sku', 'name'], escape: '');\nfputcsv($out, ['OATS', 'Oats, rolled \"large\"'], escape: '');\nfclose($out);\necho json_encode(str_getcsv('a,\"b,c\",d', escape: '')), \"\\n\";",
"task": "<p>Parse the driver CSV in the starter (in a <code>php://memory</code> stream) with <code>fgetcsv</code> and <code>array_combine</code>. Skip rows whose <code>deliveries</code> isn't a whole number (print <code>line 4: bad deliveries \"n/a\"</code>). Then write a summary CSV to <code>php://output</code> with <code>fputcsv</code>: a header <code>driver,deliveries,note</code> and one row per valid driver, where note is <code>\"top, 12+\"</code> for 12 or more deliveries (it contains a comma, so fputcsv quotes it) and empty otherwise.</p>\n<pre><code>line 4: bad deliveries \"n/a\"\ndriver,deliveries,note\nAna,14,\"top, 12+\"\nBen,9,\nCy,12,\"top, 12+\"</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$csv = \"driver,zone,deliveries\\nAna,east,14\\nBen,west,9\\nDee,east,n/a\\nCy,north,12\\n\";\n$in = fopen('php://memory', 'w+');\nfwrite($in, $csv);\nrewind($in);",
"ck": "assert(/fgetcsv\\(/.test(code) && /fputcsv\\(/.test(code), \"Read with fgetcsv and write with fputcsv.\");\nassert(/escape:\\s*''/.test(code), \"Pass escape: ''.\");\nassert(/array_combine/.test(code), \"Map rows to the header with array_combine.\");\nassert(out.trim() === \"line 4: bad deliveries \\\"n/a\\\"\\ndriver,deliveries,note\\nAna,14,\\\"top, 12+\\\"\\nBen,9,\\nCy,12,\\\"top, 12+\\\"\", \"Check the output.\");",
"h": "fputcsv($out, [$r['driver'], $n, $n >= 12 ? 'top, 12+' : ''], escape: '');",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$csv = \"driver,zone,deliveries\\nAna,east,14\\nBen,west,9\\nDee,east,n/a\\nCy,north,12\\n\";\n$in = fopen('php://memory', 'w+');\nfwrite($in, $csv);\nrewind($in);\n\n$header = fgetcsv($in, escape: '');\n$valid = [];\n$line = 1;\nwhile (($row = fgetcsv($in, escape: '')) !== false) {\n    $line++;\n    $r = array_combine($header, $row);\n    $n = filter_var($r['deliveries'], FILTER_VALIDATE_INT);\n    if ($n === false) {\n        echo \"line $line: bad deliveries \\\"{$r['deliveries']}\\\"\\n\";\n        continue;\n    }\n    $valid[] = [$r['driver'], $n];\n}\nfclose($in);\n\n$out = fopen('php://output', 'w');\nfputcsv($out, ['driver', 'deliveries', 'note'], escape: '');\nforeach ($valid as [$driver, $n]) {\n    fputcsv($out, [$driver, $n, $n >= 12 ? 'top, 12+' : ''], escape: '');\n}\nfclose($out);",
"deeper": "<p>Spreadsheets exported from Excel or Google Sheets often include a UTF-8 byte order mark (BOM) at the start of the file, which ends up glued to the first header name (<code>\"\\u{FEFF}driver\"</code>). If <code>$r['driver']</code> mysteriously doesn't exist, strip it: <code>$header[0] = preg_replace('/^\\x{FEFF}/u', '', $header[0]);</code>.</p>\n<p>For large exports in web apps, writing CSV straight to <code>php://output</code> streams the file to the browser without building it in memory.</p>",
"terms": [
[
"CSV",
"Comma-separated values, a plain-text table format."
],
[
"fgetcsv / fputcsv",
"Read and write one CSV row with correct quoting."
],
[
"php://memory",
"An in-memory stream."
],
[
"BOM",
"A byte order mark some tools put at the start of UTF-8 files."
]
],
"mistakes": [
"explode(\",\") on CSV lines.",
"Omitting escape: '' (deprecation warnings on PHP 8.4+).",
"Trusting column counts without checking."
],
"recap": [
"fgetcsv + array_combine with the header.",
"fputcsv quotes for you.",
"Validate every field.",
"escape: ''."
],
"qs": [
{
"q": "Why not split CSV lines with explode(\",\")?",
"w": "Use fgetcsv.",
"o": [
"Fields can contain quoted commas and quotes",
"explode is too slow",
"explode can't handle numbers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The quoted comma doesn't split.",
"p": 1,
"c": "<?php\necho count(str_getcsv('x,\"y,z\",w', escape: '')), \"\\n\";",
"a": "3"
},
{
"q": "What's printed?",
"w": "CSV fields are strings.",
"p": 1,
"c": "<?php\n$r = str_getcsv('7,OATS', escape: '');\necho get_debug_type($r[0]), \"\\n\";",
"a": "string"
},
{
"q": "What does array_combine do with a header and a row?",
"w": "Column names to values.",
"o": [
"Builds an associative array using the header as keys",
"Concatenates them",
"Merges them into a list"
],
"a": 0
},
{
"q": "What does fgetcsv return for a blank line?",
"w": "Check for it and skip.",
"o": [
"[null]",
"false",
"[]"
],
"a": 0
},
{
"q": "Which stream writes directly to the script's output?",
"w": "Useful for CSV downloads.",
"a": "php://output"
}
],
"exOut": "OATS | Oats, rolled \"large\" | 349\nTEA | Green tea | 450\nline 5: expected 3 columns, got 2\nsku,name\nOATS,\"Oats, rolled \"\"large\"\"\"\n[\"a\",\"b,c\",\"d\"]"
},
{
"t": "JSON",
"m": 14,
"b": "<p>JSON is how PHP talks to JavaScript front ends, APIs and config files:</p>\n<pre><code>json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);\njson_decode($json, true, flags: JSON_THROW_ON_ERROR);    // true: associative arrays\njson_decode($json, flags: JSON_THROW_ON_ERROR);          // stdClass objects: $o-&gt;sku</code></pre>\n<table><tr><th>PHP</th><th>JSON</th></tr>\n<tr><td>list array <code>[1, 2]</code></td><td>array <code>[1,2]</code></td></tr><tr><td>assoc array / object</td><td>object <code>{\"a\":1}</code></td></tr><tr><td><code>[]</code> (empty)</td><td><code>[]</code> (use <code>new stdClass</code> or <code>JSON_FORCE_OBJECT</code> for <code>{}</code>)</td></tr><tr><td>float <code>10.0</code></td><td><code>10</code> (add <code>JSON_PRESERVE_ZERO_FRACTION</code> to keep <code>10.0</code>)</td></tr><tr><td><code>null</code>, bools</td><td><code>null</code>, <code>true</code>/<code>false</code></td></tr></table>\n<ul><li>Decoded data is <strong>untrusted</strong>: check that keys exist and have the right types before using them. Convert to your own objects at the boundary.</li><li><code>JsonSerializable</code> (Level 3) controls how your objects encode.</li><li>Money in JSON: send integer cents (or decimal strings), never floats.</li><li><code>JSON_UNESCAPED_UNICODE</code> keeps \"é\" readable instead of <code>é</code>.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$order = [\n    'id' => 'ord-1',\n    'customer' => 'José',\n    'lines' => [['sku' => 'OATS', 'qty' => 2, 'cents' => 349]],\n    'notes' => [],\n    'url' => 'https://example.com/orders/1',\n];\necho json_encode($order), \"\\n\";\necho json_encode($order, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), \"\\n\";\necho json_encode(['lines' => [1, 2]], JSON_PRETTY_PRINT), \"\\n\";\n\n$json = '{\"sku\": \"TEA\", \"qty\": 3, \"tags\": [\"hot\", \"drink\"]}';\n$a = json_decode($json, true, flags: JSON_THROW_ON_ERROR);\n$o = json_decode($json, flags: JSON_THROW_ON_ERROR);\necho $a['sku'], \" \", $o->qty, \" \", $o->tags[1], \" \", get_debug_type($o), \"\\n\";\n\nfunction lineFromJson(array $d): array\n{\n    if (!is_string($d['sku'] ?? null) || !is_int($d['qty'] ?? null) || $d['qty'] < 1) {\n        throw new UnexpectedValueException('line needs a sku string and a positive int qty');\n    }\n    return [$d['sku'], $d['qty']];\n}\n\nforeach (['{\"sku\":\"OATS\",\"qty\":2}', '{\"sku\":\"OATS\",\"qty\":\"2\"}', '{\"qty\":2}'] as $input) {\n    try {\n        [$sku, $qty] = lineFromJson(json_decode($input, true, flags: JSON_THROW_ON_ERROR));\n        echo \"ok $sku x$qty\\n\";\n    } catch (UnexpectedValueException $e) {\n        echo \"rejected $input\\n\";\n    }\n}",
"task": "<p>The starter has a JSON payload of delivery stops. Decode it with <code>JSON_THROW_ON_ERROR</code>, validate each stop (an <code>id</code> string and a <code>miles</code> number that is int or float and positive; print <code>skip stop 2: bad miles</code> for invalid ones), and encode a summary with <code>JSON_PRETTY_PRINT</code>: <code>{\"stops\": 2, \"miles\": 7.7, \"ids\": [\"s1\", \"s3\"]}</code>. Compute miles with <code>round(..., 1)</code>.</p>\n<pre><code>skip stop 2: bad miles\n{\n    \"stops\": 2,\n    \"miles\": 7.7,\n    \"ids\": [\n        \"s1\",\n        \"s3\"\n    ]\n}</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$payload = '{\"route\": \"east\", \"stops\": [{\"id\": \"s1\", \"miles\": 3.2}, {\"id\": \"s2\", \"miles\": \"far\"}, {\"id\": \"s3\", \"miles\": 4.5}]}';",
"ck": "assert(/JSON_THROW_ON_ERROR/.test(code) && /JSON_PRETTY_PRINT/.test(code), \"Decode with JSON_THROW_ON_ERROR and encode with JSON_PRETTY_PRINT.\");\nassert(/is_int|is_float|is_numeric/.test(code), \"Check the miles type.\");\nassert(out.trim() === \"skip stop 2: bad miles\\n{\\n    \\\"stops\\\": 2,\\n    \\\"miles\\\": 7.7,\\n    \\\"ids\\\": [\\n        \\\"s1\\\",\\n        \\\"s3\\\"\\n    ]\\n}\", \"Check the output.\");",
"h": "$ok = is_string($s['id'] ?? null) && (is_int($s['miles'] ?? null) || is_float($s['miles'] ?? null)) && $s['miles'] > 0;",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$payload = '{\"route\": \"east\", \"stops\": [{\"id\": \"s1\", \"miles\": 3.2}, {\"id\": \"s2\", \"miles\": \"far\"}, {\"id\": \"s3\", \"miles\": 4.5}]}';\n$data = json_decode($payload, true, flags: JSON_THROW_ON_ERROR);\n$ids = [];\n$miles = 0.0;\nforeach ($data['stops'] as $i => $s) {\n    $m = $s['miles'] ?? null;\n    if (!is_string($s['id'] ?? null) || !(is_int($m) || is_float($m)) || $m <= 0) {\n        echo \"skip stop \", $i + 1, \": bad miles\\n\";\n        continue;\n    }\n    $ids[] = $s['id'];\n    $miles += $m;\n}\necho json_encode(['stops' => count($ids), 'miles' => round($miles, 1), 'ids' => $ids], JSON_PRETTY_PRINT), \"\\n\";",
"deeper": "<p>Validating decoded JSON by hand gets repetitive. Production code uses a mapper or validator (Symfony Serializer, Valinor, or a JSON Schema library) to turn untrusted arrays into typed objects in one step; the principle is the same as the hand-written checks: nothing unvalidated gets past the boundary.</p>\n<p>Note <code>3.2 + 4.5</code> is <code>7.7</code> in binary floating point only approximately; <code>round(..., 1)</code> makes the encoded value clean. For money, the earlier rule stands: integer cents.</p>",
"terms": [
[
"json_encode / json_decode",
"Convert between PHP values and JSON text."
],
[
"stdClass",
"PHP's generic object, produced by json_decode without true."
],
[
"JSON_PRETTY_PRINT",
"Encodes with indentation and newlines."
],
[
"boundary validation",
"Checking external data where it enters the program."
]
],
"mistakes": [
"Trusting decoded data's shape and types.",
"Floats for money in JSON.",
"Forgetting that [] encodes as [] not {}."
],
"recap": [
"JSON_THROW_ON_ERROR both ways.",
"true for associative arrays.",
"Validate decoded data.",
"Pretty print and unescaped flags."
],
"qs": [
{
"q": "What's printed?",
"w": "Not 0-based, so it's an object.",
"p": 1,
"c": "<?php\necho json_encode([1 => 'a', 2 => 'b']), \"\\n\";",
"a": "{\"1\":\"a\",\"2\":\"b\"}"
},
{
"q": "What's printed?",
"w": "Slashes are escaped by default.",
"p": 1,
"c": "<?php\necho json_encode(['a/b', true, null]), \"\\n\";",
"a": "[\"a\\/b\",true,null]"
},
{
"q": "What does json_decode($json, true) return for a JSON object?",
"w": "Without true, stdClass.",
"o": [
"An associative array",
"A stdClass object",
"A string"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Nested stdClass objects.",
"p": 1,
"c": "<?php\n$o = json_decode('{\"a\":{\"b\":5}}');\necho $o->a->b, \"\\n\";",
"a": "5"
},
{
"q": "Which flag keeps \"é\" as-is instead of é?",
"w": "Readable output.",
"o": [
"JSON_UNESCAPED_UNICODE",
"JSON_PRETTY_PRINT",
"JSON_UTF8"
],
"a": 0
},
{
"q": "Why validate JSON after decoding?",
"w": "Untrusted input.",
"o": [
"Its keys and types come from outside and may be wrong",
"json_decode can't detect syntax errors",
"Validation speeds up access"
],
"a": 0
}
],
"exOut": "{\"id\":\"ord-1\",\"customer\":\"Jos\\u00e9\",\"lines\":[{\"sku\":\"OATS\",\"qty\":2,\"cents\":349}],\"notes\":[],\"url\":\"https:\\/\\/example.com\\/orders\\/1\"}\n{\"id\":\"ord-1\",\"customer\":\"José\",\"lines\":[{\"sku\":\"OATS\",\"qty\":2,\"cents\":349}],\"notes\":[],\"url\":\"https://example.com/orders/1\"}\n{\n    \"lines\": [\n        1,\n        2\n    ]\n}\nTEA 3 drink stdClass\nok OATS x2\nrejected {\"sku\":\"OATS\",\"qty\":\"2\"}\nrejected {\"qty\":2}"
},
{
"t": "Generators",
"m": 14,
"b": "<p>A <strong>generator</strong> is a function that <code>yield</code>s values one at a time instead of building a whole array. Callers loop over it with <code>foreach</code>; the function pauses at each <code>yield</code> and resumes when the next value is requested:</p>\n<pre><code>function readLines(string $path): Generator\n{\n    $h = fopen($path, 'r');\n    try {\n        while (($line = fgets($h)) !== false) {\n            yield rtrim($line, \"\\n\");        // one line at a time: constant memory\n        }\n    } finally {\n        fclose($h);                          // runs even if the caller stops early\n    }\n}\n\nfunction filterLines(iterable $lines, callable $keep): Generator\n{\n    foreach ($lines as $i =&gt; $line) {\n        if ($keep($line)) yield $i =&gt; $line;   // keys too\n    }\n}</code></pre>\n<ul><li>Generators are <strong>lazy</strong>: nothing runs until you iterate, and only as much as you consume.</li><li>Chain them into pipelines that process a 5 GB log with a few kilobytes of memory.</li><li><code>yield from other()</code> delegates to another generator; <code>iterator_to_array($gen, false)</code> collects results (false = ignore keys).</li><li>A generator can be iterated only once.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction numbers(int $from, int $to): Generator\n{\n    for ($i = $from; $i <= $to; $i++) {\n        echo \"(make $i)\";\n        yield $i;\n    }\n}\n\nfunction mapG(iterable $xs, callable $f): Generator\n{\n    foreach ($xs as $k => $x) {\n        yield $k => $f($x);\n    }\n}\n\nfunction take(iterable $xs, int $n): Generator\n{\n    if ($n <= 0) {\n        return;\n    }\n    foreach ($xs as $k => $x) {\n        yield $k => $x;\n        if (--$n === 0) {\n            return;\n        }\n    }\n}\n\nforeach (take(mapG(numbers(1, 1000000), fn($x) => $x * $x), 3) as $sq) {\n    echo \" $sq\\n\";\n}\n\nfunction evens(): Generator\n{\n    yield 2;\n    yield 4;\n}\n\nfunction all(): Generator\n{\n    yield 1;\n    yield from evens();\n    yield 5;\n}\n\necho implode(\",\", iterator_to_array(all(), false)), \"\\n\";\n\n$gen = numbers(1, 2);\necho \"\\ncreated, nothing made yet\\n\";\necho json_encode(iterator_to_array($gen)), \"\\n\";",
"task": "<p>Write three generators: <code>orderLines(string $text): Generator</code> yielding <code>[sku, qty, cents]</code> arrays parsed from <code>\"SKU qty cents\"</code> lines; <code>onlyValid(iterable $rows): Generator</code> skipping rows with qty &lt; 1; and <code>withTotals(iterable $rows): Generator</code> yielding each row's sku as the key and qty × cents as the value. Iterate the pipeline and print each <code>SKU total</code> line (<code>OATS 698</code>, <code>RICE 899</code>, <code>MILK 1556</code>), then <code>sum 3153</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$text = \"OATS 2 349\\nTEA 0 450\\nRICE 1 899\\nMILK 4 389\";",
"ck": "assert((code.match(/:\\s*Generator/g) || []).length >= 3, \"Write three generators.\");\nassert(/yield\\s+\\$\\w+(\\[\\d\\])?\\s*=>/.test(code), \"Yield keys with yield $key => $value.\");\nassert(out.trim() === \"OATS 698\\nRICE 899\\nMILK 1556\\nsum 3153\", \"Check the four lines.\");",
"h": "function withTotals(iterable $rows): Generator { foreach ($rows as [$sku, $qty, $cents]) { yield $sku => $qty * $cents; } }",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$text = \"OATS 2 349\\nTEA 0 450\\nRICE 1 899\\nMILK 4 389\";\n\nfunction orderLines(string $text): Generator\n{\n    foreach (explode(\"\\n\", $text) as $line) {\n        [$sku, $qty, $cents] = explode(\" \", $line);\n        yield [$sku, (int) $qty, (int) $cents];\n    }\n}\n\nfunction onlyValid(iterable $rows): Generator\n{\n    foreach ($rows as $row) {\n        if ($row[1] >= 1) {\n            yield $row;\n        }\n    }\n}\n\nfunction withTotals(iterable $rows): Generator\n{\n    foreach ($rows as [$sku, $qty, $cents]) {\n        yield $sku => $qty * $cents;\n    }\n}\n\n$sum = 0;\nforeach (withTotals(onlyValid(orderLines($text))) as $sku => $total) {\n    echo \"$sku $total\\n\";\n    $sum += $total;\n}\necho \"sum $sum\\n\";",
"deeper": "<p>The example's output shows laziness directly: only three \"(make N)\" messages appear even though <code>numbers</code> was asked for a million values, because <code>take</code> stopped asking. An array version would have built a million-element array first.</p>\n<p>Generators are PHP's version of Rust's iterators and Python's generators. Laravel's <code>LazyCollection</code> and database <code>cursor()</code> methods are built on them.</p>",
"terms": [
[
"generator",
"A function using yield that produces values lazily."
],
[
"yield",
"Produces a value and pauses the generator."
],
[
"lazy evaluation",
"Computing values only when requested."
],
[
"yield from",
"Delegates to another iterable."
]
],
"mistakes": [
"Iterating a generator twice.",
"iterator_to_array losing values with duplicate keys (pass false).",
"Building huge arrays where a generator would stream."
],
"recap": [
"function f(): Generator { yield $x; }.",
"yield $k => $v for keys.",
"Chain generators into pipelines.",
"finally for cleanup."
],
"qs": [
{
"q": "What's printed?",
"w": "Collected and summed.",
"p": 1,
"c": "<?php\nfunction g() { yield 1; yield 2; yield 3; }\necho array_sum(iterator_to_array(g())), \"\\n\";",
"a": "6"
},
{
"q": "What's printed?",
"w": "The body doesn't run until iteration.",
"p": 1,
"c": "<?php\nfunction g() { echo \"A\"; yield 1; }\n$x = g();\necho \"B\\n\";",
"a": "B"
},
{
"q": "What's printed?",
"w": "Delegation.",
"p": 1,
"c": "<?php\nfunction a() { yield 1; yield 2; }\nfunction b() { yield 0; yield from a(); }\necho implode(\"\", iterator_to_array(b(), false)), \"\\n\";",
"a": "012"
},
{
"q": "Why pass false to iterator_to_array?",
"w": "yield from reuses keys.",
"o": [
"To ignore keys, so duplicate keys don't overwrite values",
"To reverse the order",
"To make it lazy"
],
"a": 0
},
{
"q": "Can a generator be iterated twice?",
"w": "Create a new generator.",
"o": [
"No, it throws an exception on the second traversal",
"Yes, it restarts"
],
"a": 0
},
{
"q": "What's the main benefit of generators for large files?",
"w": "Streaming.",
"o": [
"Constant memory: one item at a time",
"Faster disk reads",
"Automatic parallelism"
],
"a": 0
}
],
"exOut": "(make 1) 1\n(make 2) 4\n(make 3) 9\n1,2,4,5\n\ncreated, nothing made yet\n(make 1)(make 2)[1,2]"
},
{
"t": "Databases with PDO",
"m": 14,
"b": "<p><strong>PDO</strong> is PHP's database layer: the same API for SQLite, MySQL, PostgreSQL and others. SQLite needs no server, so it's perfect for learning (and many real apps):</p>\n<pre><code>$db = new PDO('sqlite::memory:');                 // or 'sqlite:' . __DIR__ . '/shop.db'\n$db-&gt;setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);       // default in PHP 8\n$db-&gt;setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);\n\n$db-&gt;exec('CREATE TABLE products (sku TEXT PRIMARY KEY, name TEXT NOT NULL, cents INTEGER NOT NULL)');\n\n$insert = $db-&gt;prepare('INSERT INTO products (sku, name, cents) VALUES (:sku, :name, :cents)');\n$insert-&gt;execute(['sku' =&gt; 'OATS', 'name' =&gt; 'Rolled oats', 'cents' =&gt; 349]);\n\n$stmt = $db-&gt;prepare('SELECT * FROM products WHERE cents &lt; ? ORDER BY cents');\n$stmt-&gt;execute([500]);\nforeach ($stmt as $row) { echo $row['sku']; }\n$one = $db-&gt;query('SELECT COUNT(*) FROM products')-&gt;fetchColumn();</code></pre>\n<ul><li><strong>Always use prepared statements</strong> with placeholders (<code>:name</code> or <code>?</code>) for values. Never build SQL by concatenating input.</li><li><code>fetch()</code> one row, <code>fetchAll()</code> all, <code>fetchColumn()</code> one value; <code>PDO::FETCH_KEY_PAIR</code> gives a <code>[col1 =&gt; col2]</code> array.</li><li><code>$db-&gt;lastInsertId()</code> after inserting into an autoincrement table.</li><li>On a Mac, PHP from Homebrew includes the SQLite driver; MySQL and PostgreSQL need a running server.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$db = new PDO('sqlite::memory:');\n$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);\n$db->exec('CREATE TABLE products (sku TEXT PRIMARY KEY, name TEXT NOT NULL, cents INTEGER NOT NULL)');\n$db->exec('CREATE TABLE orders (id INTEGER PRIMARY KEY AUTOINCREMENT, sku TEXT NOT NULL, qty INTEGER NOT NULL)');\n\n$insert = $db->prepare('INSERT INTO products (sku, name, cents) VALUES (:sku, :name, :cents)');\nforeach ([['OATS', 'Rolled oats', 349], ['TEA', 'Green tea', 450], ['RICE', 'Rice', 899]] as [$sku, $name, $cents]) {\n    $insert->execute(['sku' => $sku, 'name' => $name, 'cents' => $cents]);\n}\n\n$stmt = $db->prepare('SELECT sku, cents FROM products WHERE cents < ? ORDER BY cents');\n$stmt->execute([500]);\nforeach ($stmt as $row) {\n    echo $row['sku'], \" \", $row['cents'], \"\\n\";\n}\n\necho $db->query('SELECT COUNT(*) FROM products')->fetchColumn(), \" products\\n\";\necho json_encode($db->query('SELECT sku, cents FROM products ORDER BY sku')->fetchAll(PDO::FETCH_KEY_PAIR)), \"\\n\";\n\n$order = $db->prepare('INSERT INTO orders (sku, qty) VALUES (?, ?)');\n$order->execute(['OATS', 2]);\n$order->execute(['TEA', 1]);\necho \"last order id \", $db->lastInsertId(), \"\\n\";\n\ntry {\n    $insert->execute(['sku' => 'OATS', 'name' => 'Duplicate', 'cents' => 1]);\n} catch (PDOException $e) {\n    echo \"PDOException: \", str_contains($e->getMessage(), 'UNIQUE') ? \"duplicate sku\" : $e->getMessage(), \"\\n\";\n}",
"task": "<p>Create an in-memory SQLite database with a table <code>drivers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, zone TEXT NOT NULL, deliveries INTEGER NOT NULL)</code>. Insert the rows from the starter with one prepared statement and named placeholders. Then, with prepared statements: print the drivers in zone <code>east</code> ordered by deliveries descending (<code>Ana 14</code>, <code>Dee 11</code>); print the total deliveries with <code>fetchColumn</code> (<code>total 46</code>); and print a key-pair map of name to zone for drivers with at least 10 deliveries ordered by name: <code>{\"Ana\":\"east\",\"Cy\":\"north\",\"Dee\":\"east\"}</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$rows = [['Ana', 'east', 14], ['Ben', 'west', 9], ['Cy', 'north', 12], ['Dee', 'east', 11]];",
"ck": "assert(/new\\s+PDO\\(\\s*'sqlite::memory:'/.test(code), \"Use an in-memory SQLite database.\");\nassert(/prepare\\(/.test(code) && /:name/.test(code), \"Insert with a prepared statement and named placeholders.\");\nassert(/FETCH_KEY_PAIR/.test(code) && /fetchColumn/.test(code), \"Use fetchColumn and FETCH_KEY_PAIR.\");\nassert(out.trim() === \"Ana 14\\nDee 11\\ntotal 46\\n{\\\"Ana\\\":\\\"east\\\",\\\"Cy\\\":\\\"north\\\",\\\"Dee\\\":\\\"east\\\"}\", \"Check the four lines.\");",
"h": "$s = $db->prepare('SELECT name, deliveries FROM drivers WHERE zone = ? ORDER BY deliveries DESC'); $s->execute(['east']);",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$rows = [['Ana', 'east', 14], ['Ben', 'west', 9], ['Cy', 'north', 12], ['Dee', 'east', 11]];\n\n$db = new PDO('sqlite::memory:');\n$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);\n$db->exec('CREATE TABLE drivers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, zone TEXT NOT NULL, deliveries INTEGER NOT NULL)');\n\n$insert = $db->prepare('INSERT INTO drivers (name, zone, deliveries) VALUES (:name, :zone, :deliveries)');\nforeach ($rows as [$name, $zone, $n]) {\n    $insert->execute(['name' => $name, 'zone' => $zone, 'deliveries' => $n]);\n}\n\n$east = $db->prepare('SELECT name, deliveries FROM drivers WHERE zone = ? ORDER BY deliveries DESC');\n$east->execute(['east']);\nforeach ($east as $row) {\n    echo $row['name'], \" \", $row['deliveries'], \"\\n\";\n}\n\necho \"total \", $db->query('SELECT SUM(deliveries) FROM drivers')->fetchColumn(), \"\\n\";\n\n$busy = $db->prepare('SELECT name, zone FROM drivers WHERE deliveries >= ? ORDER BY name');\n$busy->execute([10]);\necho json_encode($busy->fetchAll(PDO::FETCH_KEY_PAIR)), \"\\n\";",
"deeper": "<p>PDO in PHP 8 throws <code>PDOException</code> on errors by default; older code had to set <code>ERRMODE_EXCEPTION</code> explicitly, and many tutorials still do, which doesn't hurt. Older PHP silently returned <code>false</code>, and countless apps carried on after failed queries.</p>\n<p>A prepared statement is parsed once and executed many times, which is also faster for bulk inserts. The real reason to use it, though, is safety, covered next.</p>",
"terms": [
[
"PDO",
"PHP Data Objects, a uniform database API."
],
[
"prepared statement",
"SQL with placeholders, compiled once and run with bound values."
],
[
"placeholder",
"A ? or :name in SQL replaced safely by a value."
],
[
"DSN",
"The connection string, like sqlite::memory:."
]
],
"mistakes": [
"Concatenating values into SQL strings.",
"Forgetting ORDER BY (row order is otherwise unspecified).",
"Ignoring that SQLite returns numbers as strings in older PHP (8.1+ returns ints)."
],
"recap": [
"new PDO($dsn); exceptions on errors.",
"prepare + execute with placeholders.",
"fetch, fetchAll, fetchColumn, FETCH_KEY_PAIR.",
"lastInsertId."
],
"qs": [
{
"q": "Which placeholder styles does PDO support?",
"w": "Don't mix them in one statement.",
"o": [
"? (positional) and :name (named)",
"$1 only",
"%s only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "SQLite computes it.",
"p": 1,
"c": "<?php\n$db = new PDO('sqlite::memory:');\necho $db->query('SELECT 2 + 3')->fetchColumn(), \"\\n\";",
"a": "5"
},
{
"q": "What's printed?",
"w": "One statement, three executions.",
"p": 1,
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE t (n INTEGER)');\n$s = $db->prepare('INSERT INTO t VALUES (?)');\nforeach ([4, 5, 6] as $n) { $s->execute([$n]); }\necho $db->query('SELECT MAX(n) FROM t')->fetchColumn(), \"\\n\";",
"a": "6"
},
{
"q": "What does PDO throw on a failed query in PHP 8 by default?",
"w": "ERRMODE_EXCEPTION is the default.",
"a": "PDOException"
},
{
"q": "Which fetch mode returns [first column => second column]?",
"w": "Handy for lookups.",
"o": [
"PDO::FETCH_KEY_PAIR",
"PDO::FETCH_ASSOC",
"PDO::FETCH_NUM"
],
"a": 0
},
{
"q": "Why does SQL need ORDER BY when order matters?",
"w": "Unspecified, not random.",
"o": [
"Without it, the database may return rows in any order",
"ORDER BY is required syntax",
"Results are random otherwise every time"
],
"a": 0
}
],
"exOut": "OATS 349\nTEA 450\n3 products\n{\"OATS\":349,\"RICE\":899,\"TEA\":450}\nlast order id 2\nPDOException: duplicate sku"
},
{
"t": "SQL injection, transactions and aggregates",
"m": 14,
"b": "<p>Building SQL from input is the classic security hole:</p>\n<pre><code>// NEVER: input \"x' OR '1'='1\" turns the WHERE clause into \"always true\"\n$db-&gt;query(\"SELECT * FROM users WHERE email = '$email'\");\n// ALWAYS:\n$s = $db-&gt;prepare('SELECT * FROM users WHERE email = ?'); $s-&gt;execute([$email]);</code></pre>\n<p><strong>Transactions</strong> make several changes all-or-nothing:</p>\n<pre><code>$db-&gt;beginTransaction();\ntry {\n    $db-&gt;prepare('UPDATE stock SET qty = qty - ? WHERE sku = ? AND qty &gt;= ?')-&gt;execute([...]);\n    $db-&gt;prepare('INSERT INTO sales ...')-&gt;execute([...]);\n    $db-&gt;commit();\n} catch (Throwable $e) {\n    $db-&gt;rollBack();                 // undo everything since beginTransaction\n    throw $e;\n}</code></pre>\n<p><strong>Aggregates</strong> let the database do the reporting: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code> with <code>GROUP BY</code> and <code>HAVING</code>:</p>\n<pre><code>SELECT zone, COUNT(*) AS orders, SUM(cents) AS revenue\nFROM orders GROUP BY zone HAVING revenue &gt; 1000 ORDER BY revenue DESC</code></pre>\n<ul><li>Placeholders work for values only, not table or column names; whitelist those in PHP.</li><li><code>$stmt-&gt;rowCount()</code> after UPDATE/DELETE tells you how many rows changed: a conditional update that changes 0 rows is how you detect \"not enough stock\" without a race.</li><li>Transactions are also much faster for bulk inserts.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$db = new PDO('sqlite::memory:');\n$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);\n$db->exec('CREATE TABLE users (email TEXT, role TEXT)');\n$db->exec(\"INSERT INTO users VALUES ('ana@example.com', 'admin'), ('ben@example.com', 'staff')\");\n\n$evil = \"x' OR '1'='1\";\n$unsafe = $db->query(\"SELECT COUNT(*) FROM users WHERE email = '$evil'\")->fetchColumn();\n$safe = $db->prepare('SELECT COUNT(*) FROM users WHERE email = ?');\n$safe->execute([$evil]);\necho \"unsafe matched $unsafe, safe matched \", $safe->fetchColumn(), \"\\n\";\n\n$db->exec('CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER NOT NULL)');\n$db->exec('CREATE TABLE sales (sku TEXT, qty INTEGER)');\n$db->exec(\"INSERT INTO stock VALUES ('MILK', 2), ('OATS', 10)\");\n\nfunction sell(PDO $db, string $sku, int $qty): string\n{\n    $db->beginTransaction();\n    try {\n        $u = $db->prepare('UPDATE stock SET qty = qty - ? WHERE sku = ? AND qty >= ?');\n        $u->execute([$qty, $sku, $qty]);\n        if ($u->rowCount() === 0) {\n            throw new DomainException(\"not enough $sku\");\n        }\n        $db->prepare('INSERT INTO sales VALUES (?, ?)')->execute([$sku, $qty]);\n        $db->commit();\n        return \"sold $qty $sku\";\n    } catch (Throwable $e) {\n        $db->rollBack();\n        return \"rolled back: \" . $e->getMessage();\n    }\n}\n\necho sell($db, 'OATS', 4), \"\\n\", sell($db, 'MILK', 3), \"\\n\", sell($db, 'OATS', 2), \"\\n\";\necho json_encode($db->query('SELECT sku, qty FROM stock ORDER BY sku')->fetchAll(PDO::FETCH_KEY_PAIR)), \"\\n\";\nforeach ($db->query('SELECT sku, COUNT(*) AS n, SUM(qty) AS units FROM sales GROUP BY sku HAVING units > 0') as $r) {\n    echo \"{$r['sku']}: {$r['n']} sales, {$r['units']} units\\n\";\n}",
"task": "<p>Load the deliveries in the starter into a SQLite table inside <strong>one transaction</strong> (<code>beginTransaction</code>/<code>commit</code>). Then with one aggregate query (<code>GROUP BY zone</code>, <code>HAVING COUNT(*) &gt;= 2</code>, <code>ORDER BY tips DESC</code>) print each busy zone's order count and total tips: <code>east 3 $25.70</code>, <code>west 2 $11.75</code>. Finally, look up the zone requested by the untrusted input <code>\"east' OR '1'='1\"</code> with a prepared statement and print <code>matches 0</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$deliveries = [['east', 450], ['west', 300], ['east', 875], ['north', 610], ['east', 1245], ['west', 875]];",
"ck": "assert(/beginTransaction/.test(code) && /commit\\(\\)/.test(code), \"Insert inside a transaction.\");\nassert(/GROUP\\s+BY/i.test(code) && /HAVING/i.test(code), \"Aggregate with GROUP BY and HAVING.\");\nassert(/prepare\\(/.test(code), \"Use prepared statements.\");\nassert(out.trim() === \"east 3 $25.70\\nwest 2 $11.75\\nmatches 0\", \"Check the three lines.\");",
"h": "SELECT zone, COUNT(*) AS n, SUM(tip) AS tips FROM deliveries GROUP BY zone HAVING COUNT(*) >= 2 ORDER BY tips DESC",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$deliveries = [['east', 450], ['west', 300], ['east', 875], ['north', 610], ['east', 1245], ['west', 875]];\n\n$db = new PDO('sqlite::memory:');\n$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);\n$db->exec('CREATE TABLE deliveries (zone TEXT NOT NULL, tip INTEGER NOT NULL)');\n\n$insert = $db->prepare('INSERT INTO deliveries (zone, tip) VALUES (?, ?)');\n$db->beginTransaction();\ntry {\n    foreach ($deliveries as [$zone, $tip]) {\n        $insert->execute([$zone, $tip]);\n    }\n    $db->commit();\n} catch (Throwable $e) {\n    $db->rollBack();\n    throw $e;\n}\n\n$sql = 'SELECT zone, COUNT(*) AS n, SUM(tip) AS tips FROM deliveries GROUP BY zone HAVING COUNT(*) >= 2 ORDER BY tips DESC';\nforeach ($db->query($sql) as $r) {\n    printf(\"%s %d $%d.%02d\\n\", $r['zone'], $r['n'], intdiv($r['tips'], 100), $r['tips'] % 100);\n}\n\n$s = $db->prepare('SELECT COUNT(*) FROM deliveries WHERE zone = ?');\n$s->execute([\"east' OR '1'='1\"]);\necho \"matches \", $s->fetchColumn(), \"\\n\";",
"deeper": "<p>The conditional <code>UPDATE ... WHERE qty &gt;= ?</code> plus <code>rowCount()</code> is the right way to sell stock in a web app. \"SELECT the quantity, check it in PHP, then UPDATE\" has a race: two requests can both read 2, both decide to sell, and stock goes negative. The database checks and changes in one atomic step.</p>\n<p>SQL injection has been on the OWASP Top 10 list of web vulnerabilities for two decades. Prepared statements eliminate it for values; the remaining risk is dynamic identifiers (sort columns from a query string), which you whitelist: <code>in_array($col, ['name', 'deliveries'], true)</code>.</p>",
"terms": [
[
"SQL injection",
"Input altering a query's structure because it was concatenated into SQL."
],
[
"transaction",
"A group of changes committed or rolled back together."
],
[
"rollBack",
"Undoes all changes since beginTransaction."
],
[
"GROUP BY / HAVING",
"Aggregate rows per group and filter groups."
],
[
"rowCount",
"The number of rows affected by the last statement."
]
],
"mistakes": [
"String-concatenated SQL.",
"Check-then-update races.",
"Forgetting rollBack in the catch block."
],
"recap": [
"Prepared statements for every value.",
"beginTransaction / commit / rollBack.",
"GROUP BY, HAVING, aggregates.",
"rowCount for conditional updates."
],
"qs": [
{
"q": "What's printed?",
"w": "Summed per group.",
"p": 1,
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE t (z TEXT, n INTEGER)');\n$db->exec(\"INSERT INTO t VALUES ('a', 1), ('b', 2), ('a', 3)\");\necho json_encode($db->query(\"SELECT z, SUM(n) FROM t GROUP BY z ORDER BY z\")->fetchAll(PDO::FETCH_KEY_PAIR)), \"\\n\";",
"a": "{\"a\":4,\"b\":2}"
},
{
"q": "What does rollBack() do?",
"w": "All or nothing.",
"o": [
"Undoes every change since beginTransaction",
"Undoes only the last statement",
"Closes the connection"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two rows deleted.",
"p": 1,
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE t (n INTEGER)');\n$db->exec('INSERT INTO t VALUES (1), (2), (3)');\n$s = $db->prepare('DELETE FROM t WHERE n > ?');\n$s->execute([1]);\necho $s->rowCount(), \"\\n\";",
"a": "2"
},
{
"q": "Can a placeholder stand in for a column name in ORDER BY?",
"w": "Values only.",
"o": [
"No, placeholders are for values; whitelist identifiers instead",
"Yes, with :name"
],
"a": 0
},
{
"q": "Which clause filters groups after aggregation?",
"w": "WHERE filters rows before grouping.",
"a": "HAVING"
},
{
"q": "Why is UPDATE ... WHERE qty >= ? safer than reading, checking, then updating?",
"w": "No race.",
"o": [
"The check and change happen atomically, so concurrent requests can't both pass the check",
"It uses less memory",
"It avoids needing a transaction for reads"
],
"a": 0
}
],
"exOut": "unsafe matched 2, safe matched 0\nsold 4 OATS\nrolled back: not enough MILK\nsold 2 OATS\n{\"MILK\":2,\"OATS\":4}\nOATS: 2 sales, 6 units"
},
{
"t": "Level project: a CSV-to-SQLite sales report",
"m": 40,
"project": true,
"b": "<p>The day's-orders report from the Rust and Go courses, built the PHP way: CSV in, SQLite in the middle, JSON out. Requirements:</p>\n<ul><li>Write the starter's CSV to a temp file, then stream it back with a <strong>generator</strong> <code>readRows(string $path): Generator</code> that uses <code>fgetcsv</code> (with <code>escape: ''</code>), skips the header, and yields <code>line =&gt; record</code> (records via <code>array_combine</code>).</li><li>Validate each record into an order line, throwing <code>InvalidArgumentException</code>: id must match <code>/^ORD-\\d{4}$/</code> (<code>bad id \"ORD-77\"</code>), qty must be ≥ 1 (<code>quantity must be at least 1</code>), numbers must be digits. Collect rejections as <code>line N: message</code>.</li><li>Insert valid lines into an in-memory SQLite table in one transaction, storing each line's total: qty × cents, minus 10% (half up) for coupon <code>SAVE10</code>.</li><li>Compute with SQL: revenue and distinct order count; revenue per store; busiest hour by distinct orders, ties to the earliest hour.</li><li>Write the report as pretty JSON to a second temp file, read it back, and print it in the format below; clean up both files.</li></ul>\n<pre><code>revenue $60.20 across 4 orders\nstore east $27.04\nstore west $33.16\nbusiest hour 12:00\nrejected 2\nline 4: bad id \"ORD-77\"\nline 7: quantity must be at least 1</code></pre>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE lines (id TEXT, hour INTEGER)');\n$db->exec(\"INSERT INTO lines VALUES ('A', 9), ('A', 9), ('B', 12), ('C', 12), ('D', 17)\");\n$sql = 'SELECT hour, COUNT(DISTINCT id) AS n FROM lines GROUP BY hour ORDER BY n DESC, hour ASC LIMIT 1';\n$row = $db->query($sql)->fetch(PDO::FETCH_ASSOC);\necho $row['hour'], \" (\", $row['n'], \" orders)\\n\";",
"task": "<p>Implement the report for the CSV in the starter.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\nconst CSV = \"id,hour,store,sku,qty,cents,coupon\nORD-1001,9,east,OATS,2,349,\nORD-1001,9,east,TEA,1,450,\nORD-77,12,west,TEA,1,450,\nORD-1002,12,west,RICE,2,899,SAVE10\nORD-1004,12,east,MILK,4,389,\nORD-1006,18,east,TEA,0,450,\nORD-1005,17,west,SOAP,1,1349,\nORD-1005,17,west,OATS,1,349,\n\";",
"ck": "assert(/function\\s+readRows\\s*\\([^)]*\\)\\s*:\\s*Generator/.test(code) && /yield/.test(code), \"Stream rows with a readRows generator.\");\nassert(/fgetcsv\\(/.test(code) && /escape:\\s*''/.test(code), \"Use fgetcsv with escape: ''.\");\nassert(/sqlite::memory:/.test(code) && /beginTransaction/.test(code), \"Load into SQLite inside a transaction.\");\nassert(/COUNT\\(\\s*DISTINCT/i.test(code), \"Count distinct orders in SQL.\");\nassert(/JSON_PRETTY_PRINT/.test(code), \"Write the report as pretty JSON.\");\nassert(out.trim() === \"revenue $60.20 across 4 orders\\nstore east $27.04\\nstore west $33.16\\nbusiest hour 12:00\\nrejected 2\\nline 4: bad id \\\"ORD-77\\\"\\nline 7: quantity must be at least 1\", \"Check the report line by line.\");",
"h": "$total = $qty * $cents; if ($coupon === 'SAVE10') { $total -= intdiv($total + 5, 10); }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nconst CSV = \"id,hour,store,sku,qty,cents,coupon\nORD-1001,9,east,OATS,2,349,\nORD-1001,9,east,TEA,1,450,\nORD-77,12,west,TEA,1,450,\nORD-1002,12,west,RICE,2,899,SAVE10\nORD-1004,12,east,MILK,4,389,\nORD-1006,18,east,TEA,0,450,\nORD-1005,17,west,SOAP,1,1349,\nORD-1005,17,west,OATS,1,349,\n\";\n\nfunction money(int $c): string\n{\n    return sprintf('$%d.%02d', intdiv($c, 100), $c % 100);\n}\n\nfunction readRows(string $path): Generator\n{\n    $h = fopen($path, 'r');\n    try {\n        $header = fgetcsv($h, escape: '');\n        $line = 1;\n        while (($row = fgetcsv($h, escape: '')) !== false) {\n            $line++;\n            if ($row === [null]) {\n                continue;\n            }\n            if (count($row) !== count($header)) {\n                throw new UnexpectedValueException(\"line $line: expected \" . count($header) . \" columns\");\n            }\n            yield $line => array_combine($header, $row);\n        }\n    } finally {\n        fclose($h);\n    }\n}\n\nfunction toLine(array $r): array\n{\n    if (!preg_match('/^ORD-\\d{4}$/', $r['id'])) {\n        throw new InvalidArgumentException(\"bad id \\\"{$r['id']}\\\"\");\n    }\n    foreach (['hour', 'qty', 'cents'] as $field) {\n        if (!ctype_digit($r[$field])) {\n            throw new InvalidArgumentException(\"bad number \\\"{$r[$field]}\\\"\");\n        }\n    }\n    $qty = (int) $r['qty'];\n    if ($qty < 1) {\n        throw new InvalidArgumentException('quantity must be at least 1');\n    }\n    $total = $qty * (int) $r['cents'];\n    if ($r['coupon'] === 'SAVE10') {\n        $total -= intdiv($total + 5, 10);\n    }\n    return ['id' => $r['id'], 'hour' => (int) $r['hour'], 'store' => $r['store'], 'total' => $total];\n}\n\n$csvPath = tempnam(sys_get_temp_dir(), 'csv');\n$reportPath = tempnam(sys_get_temp_dir(), 'rep');\nfile_put_contents($csvPath, CSV);\n\ntry {\n    $db = new PDO('sqlite::memory:');\n    $db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);\n    $db->exec('CREATE TABLE lines (id TEXT NOT NULL, hour INTEGER NOT NULL, store TEXT NOT NULL, total INTEGER NOT NULL)');\n    $insert = $db->prepare('INSERT INTO lines (id, hour, store, total) VALUES (:id, :hour, :store, :total)');\n\n    $rejected = [];\n    $db->beginTransaction();\n    try {\n        foreach (readRows($csvPath) as $line => $record) {\n            try {\n                $insert->execute(toLine($record));\n            } catch (InvalidArgumentException $e) {\n                $rejected[] = \"line $line: \" . $e->getMessage();\n            }\n        }\n        $db->commit();\n    } catch (Throwable $e) {\n        $db->rollBack();\n        throw $e;\n    }\n\n    $totals = $db->query('SELECT SUM(total) AS revenue, COUNT(DISTINCT id) AS orders FROM lines')->fetch();\n    $stores = $db->query('SELECT store, SUM(total) FROM lines GROUP BY store ORDER BY store')->fetchAll(PDO::FETCH_KEY_PAIR);\n    $busiest = $db->query('SELECT hour, COUNT(DISTINCT id) AS n FROM lines GROUP BY hour ORDER BY n DESC, hour ASC LIMIT 1')->fetch();\n\n    $report = [\n        'revenue' => (int) $totals['revenue'],\n        'orders' => (int) $totals['orders'],\n        'stores' => array_map('intval', $stores),\n        'busiestHour' => (int) $busiest['hour'],\n        'rejected' => $rejected,\n    ];\n    file_put_contents($reportPath, json_encode($report, JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR));\n\n    $r = json_decode(file_get_contents($reportPath), true, flags: JSON_THROW_ON_ERROR);\n    echo \"revenue \", money($r['revenue']), \" across {$r['orders']} orders\\n\";\n    foreach ($r['stores'] as $store => $cents) {\n        echo \"store $store \", money($cents), \"\\n\";\n    }\n    printf(\"busiest hour %d:00\\n\", $r['busiestHour']);\n    echo \"rejected \", count($r['rejected']), \"\\n\";\n    foreach ($r['rejected'] as $msg) {\n        echo $msg, \"\\n\";\n    }\n} finally {\n    unlink($csvPath);\n    unlink($reportPath);\n}",
"deeper": "<p>Same input, same numbers as the Rust and Go versions: $60.20 across 4 orders. The PHP design hands the arithmetic of reporting (sums, distinct counts, grouping, tie-breaking) to SQL, which is how most PHP applications work: the database is the reporting engine, and PHP validates, orchestrates and formats.</p>\n<p>The generator means the CSV could be a million lines; memory use stays flat, and the transaction makes the bulk insert fast and all-or-nothing.</p>",
"terms": [
[
"ETL",
"Extract, transform, load: reading, validating and storing data."
],
[
"COUNT(DISTINCT ...)",
"Counts unique values."
],
[
"tie-break",
"A secondary ORDER BY deciding equal rows."
]
],
"mistakes": [
"Counting lines instead of distinct orders.",
"Applying the coupon to the unit price instead of the line total.",
"Leaving temp files behind on errors (clean up in finally)."
],
"recap": [
"Generator over fgetcsv.",
"Validate with exceptions, collect rejections.",
"SQLite + transaction for loading.",
"SQL aggregates for the report; JSON for output."
],
"mac": "<p>On your Mac, write the database to a file instead (<code>new PDO('sqlite:' . __DIR__ . '/sales.db')</code>) and open it with <code>sqlite3 sales.db</code> in Terminal to run your own queries.</p>",
"qs": [
{
"q": "How many distinct valid orders are there?",
"w": "ORD-1001, 1002, 1004 and 1005.",
"a": "4"
},
{
"q": "What is ORD-1002's total after the SAVE10 coupon, in cents?",
"w": "1798 minus 180.",
"a": "1618"
},
{
"q": "Why is the busiest hour query ordered by n DESC, hour ASC?",
"w": "Deterministic tie-break.",
"o": [
"Most orders first, and ties go to the earliest hour",
"To sort alphabetically",
"SQLite requires two sort keys"
],
"a": 0
},
{
"q": "Why insert inside a transaction?",
"w": "Speed and atomicity.",
"o": [
"The load is all-or-nothing and much faster",
"PDO requires transactions for INSERT",
"To prevent SQL injection"
],
"a": 0
},
{
"q": "Why does readRows yield line => record?",
"w": "Keys carry context.",
"o": [
"So rejection messages can report the original line number",
"Generators must yield keys",
"For faster iteration"
],
"a": 0
},
{
"q": "What's the east store's revenue in cents?",
"w": "1148 + 1556.",
"a": "2704"
}
],
"exOut": "12 (2 orders)"
}
],
"predict": [
{
"c": "<?php\n$h = fopen('php://memory', 'w+');\nfwrite($h, \"a\\nb\\n\");\nrewind($h);\n$n = 0;\nwhile (fgets($h) !== false) { $n++; }\necho $n, \"\\n\";",
"o": [
"2",
"3"
],
"a": "2",
"why": "Two lines."
},
{
"c": "<?php\necho json_encode(['a' => 1.0, 'b' => [], 'c' => null]), \"\\n\";",
"o": [
"{\"a\":1,\"b\":[],\"c\":null}",
"{\"a\":1.0,\"b\":{},\"c\":null}"
],
"a": "{\"a\":1,\"b\":[],\"c\":null}",
"why": "1.0 loses its .0 unless you pass JSON_PRESERVE_ZERO_FRACTION; [] stays an array."
},
{
"c": "<?php\nfunction g() { foreach ([1, 2, 3] as $x) { yield $x * 10; } }\n$s = 0;\nforeach (g() as $k => $v) { $s += $k; }\necho $s, \"\\n\";",
"o": [
"3",
"60"
],
"a": "3",
"why": "Keys are 0, 1, 2."
},
{
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE t (n INTEGER)');\n$db->beginTransaction();\n$db->exec('INSERT INTO t VALUES (1)');\n$db->rollBack();\necho $db->query('SELECT COUNT(*) FROM t')->fetchColumn(), \"\\n\";",
"o": [
"0",
"1"
],
"a": "0",
"why": "Rolled back."
},
{
"c": "<?php\necho json_encode(str_getcsv('\"a \"\"b\"\"\",c', escape: '')), \"\\n\";",
"o": [
"[\"a \\\"b\\\"\",\"c\"]",
"[\"a \\\"\\\"b\\\"\\\"\",\"c\"]"
],
"a": "[\"a \\\"b\\\"\",\"c\"]",
"why": "Doubled quotes become one."
},
{
"c": "<?php\n$d = json_decode('{\"n\": 10}');\necho get_debug_type($d->n), \"\\n\";",
"o": [
"int",
"string"
],
"a": "int",
"why": "JSON numbers decode to int or float."
},
{
"c": "<?php\nfunction g() { yield 'a' => 1; yield 'a' => 2; }\necho json_encode(iterator_to_array(g())), \"\\n\";",
"o": [
"{\"a\":2}",
"{\"a\":1}"
],
"a": "{\"a\":2}",
"why": "The duplicate key overwrites."
},
{
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$s = $db->prepare('SELECT ? || ?');\n$s->execute(['ab', 'cd']);\necho $s->fetchColumn(), \"\\n\";",
"o": [
"abcd",
"ab||cd"
],
"a": "abcd",
"why": "|| concatenates in SQL."
},
{
"c": "<?php\necho basename(\"/tmp/reports/day.json\", \".json\"), \"\\n\";",
"o": [
"day",
"day.json"
],
"a": "day",
"why": "The suffix is removed."
},
{
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE t (z TEXT, n INTEGER)');\n$db->exec(\"INSERT INTO t VALUES ('a', 5), ('b', 1), ('a', 2)\");\necho $db->query('SELECT z FROM t GROUP BY z ORDER BY SUM(n) DESC LIMIT 1')->fetchColumn(), \"\\n\";",
"o": [
"a",
"b"
],
"a": "a",
"why": "a sums to 7."
}
],
"bugs": [
{
"c": "<?php\n$h = fopen('php://memory', 'w+');\nfwrite($h, \"sku,qty\\nOATS,2\\nTEA,1\\n\");\nrewind($h);\n$skus = [];\nwhile (($row = fgetcsv($h, escape: '')) !== false) {\n    $skus[] = $row[0];\n}\necho implode(\",\", $skus), \"\\n\";",
"o": "OATS,TEA",
"tip": "The header row is treated as data, so \"sku\" appears in the list. Read the header first.",
"fix": "<?php\n$h = fopen('php://memory', 'w+');\nfwrite($h, \"sku,qty\\nOATS,2\\nTEA,1\\n\");\nrewind($h);\n$header = fgetcsv($h, escape: '');\n$skus = [];\nwhile (($row = fgetcsv($h, escape: '')) !== false) {\n    $skus[] = $row[0];\n}\necho implode(\",\", $skus), \"\\n\";"
},
{
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE users (email TEXT)');\n$db->exec(\"INSERT INTO users VALUES ('ana@example.com')\");\n$input = \"nobody' OR '1'='1\";\n$n = $db->query(\"SELECT COUNT(*) FROM users WHERE email = '$input'\")->fetchColumn();\necho \"matches $n\\n\";",
"o": "matches 0",
"tip": "The input is concatenated into SQL and rewrites the WHERE clause (SQL injection). Use a prepared statement.",
"fix": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE users (email TEXT)');\n$db->exec(\"INSERT INTO users VALUES ('ana@example.com')\");\n$input = \"nobody' OR '1'='1\";\n$s = $db->prepare('SELECT COUNT(*) FROM users WHERE email = ?');\n$s->execute([$input]);\necho \"matches \", $s->fetchColumn(), \"\\n\";"
},
{
"c": "<?php\nfunction lines(): Generator\n{\n    yield \"a\";\n    yield \"b\";\n}\n\n$g = lines();\necho count(iterator_to_array($g)), \" \";\necho count(iterator_to_array($g)), \"\\n\";",
"o": "2 2",
"tip": "A generator can only be traversed once; the second call throws. Create a new generator each time.",
"fix": "<?php\nfunction lines(): Generator\n{\n    yield \"a\";\n    yield \"b\";\n}\n\necho count(iterator_to_array(lines())), \" \";\necho count(iterator_to_array(lines())), \"\\n\";"
},
{
"c": "<?php\n$p = tempnam(sys_get_temp_dir(), 'log');\nfile_put_contents($p, \"first\\n\");\nfile_put_contents($p, \"second\\n\");\necho count(file($p)), \" lines\\n\";\nunlink($p);",
"o": "2 lines",
"tip": "The second write replaces the file. Append with FILE_APPEND.",
"fix": "<?php\n$p = tempnam(sys_get_temp_dir(), 'log');\nfile_put_contents($p, \"first\\n\");\nfile_put_contents($p, \"second\\n\", FILE_APPEND);\necho count(file($p)), \" lines\\n\";\nunlink($p);"
},
{
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE stock (sku TEXT, qty INTEGER)');\n$db->exec(\"INSERT INTO stock VALUES ('MILK', 2)\");\n$db->beginTransaction();\ntry {\n    $db->exec(\"UPDATE stock SET qty = qty - 3 WHERE sku = 'MILK'\");\n    throw new DomainException(\"payment failed\");\n} catch (DomainException $e) {\n    $db->commit();\n}\necho $db->query(\"SELECT qty FROM stock\")->fetchColumn(), \"\\n\";",
"o": "2",
"tip": "The catch block commits the half-finished change. Roll back on failure.",
"fix": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE stock (sku TEXT, qty INTEGER)');\n$db->exec(\"INSERT INTO stock VALUES ('MILK', 2)\");\n$db->beginTransaction();\ntry {\n    $db->exec(\"UPDATE stock SET qty = qty - 3 WHERE sku = 'MILK'\");\n    throw new DomainException(\"payment failed\");\n} catch (DomainException $e) {\n    $db->rollBack();\n}\necho $db->query(\"SELECT qty FROM stock\")->fetchColumn(), \"\\n\";"
},
{
"c": "<?php\n$data = json_decode('{\"sku\": \"OATS\", \"qty\": 2}');\necho $data['sku'], \" x\", $data['qty'], \"\\n\";",
"o": "OATS x2",
"tip": "Without true, json_decode returns a stdClass object, which can't be indexed like an array (fatal Error). Pass true.",
"fix": "<?php\n$data = json_decode('{\"sku\": \"OATS\", \"qty\": 2}', true);\necho $data['sku'], \" x\", $data['qty'], \"\\n\";"
},
{
"c": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE lines (id TEXT, total INTEGER)');\n$db->exec(\"INSERT INTO lines VALUES ('A', 500), ('A', 300), ('B', 400)\");\necho $db->query('SELECT COUNT(id) FROM lines')->fetchColumn(), \" orders\\n\";",
"o": "2 orders",
"tip": "COUNT(id) counts lines, not orders. Count distinct ids.",
"fix": "<?php\n$db = new PDO('sqlite::memory:');\n$db->exec('CREATE TABLE lines (id TEXT, total INTEGER)');\n$db->exec(\"INSERT INTO lines VALUES ('A', 500), ('A', 300), ('B', 400)\");\necho $db->query('SELECT COUNT(DISTINCT id) FROM lines')->fetchColumn(), \" orders\\n\";"
},
{
"c": "<?php\n$totals = ['east' => 2704, 'west' => 3316];\necho json_encode(['revenue' => array_sum($totals) / 100]), \"\\n\";",
"o": "{\"revenue\":6020}",
"tip": "Dividing by 100 turns cents into a float (60.2) in the JSON. Keep integer cents in data; format only for display.",
"fix": "<?php\n$totals = ['east' => 2704, 'west' => 3316];\necho json_encode(['revenue' => array_sum($totals)]), \"\\n\";"
}
]
});
