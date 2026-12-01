/* generated from course-src/php/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Arrays and functions",
"blurb": "PHP's one do-everything collection, the ordered array: lists, key-value maps, sorting with the spaceship operator, the array_ function toolkit, then functions with type declarations, defaults, named and variadic arguments, closures and arrow functions, and PHP's copy-on-assignment value semantics, ending with an inventory tracker.",
"lessons": [
{
"t": "Lists",
"m": 14,
"b": "<p>PHP has one collection type, the <strong>array</strong>, an ordered map. Used with automatic integer keys 0, 1, 2… it's a list:</p>\n<pre><code>$tips = [450, 320, 875];\n$tips[] = 610;                 // append\necho count($tips);             // 4\necho $tips[0], $tips[count($tips) - 1];\nin_array(320, $tips, true);    // true (strict)\narray_search(875, $tips);      // 2 (index), or false\narray_slice($tips, 1, 2);      // [320, 875]: a new array\narray_splice($tips, 1, 1);     // removes 1 element at index 1, in place\n[$first, $second] = $tips;     // destructuring\narray_is_list($tips);          // true if keys are exactly 0..n-1</code></pre>\n<ul><li>Reading a missing index gives a warning and <code>null</code>; check with <code>isset($a[$i])</code> or use <code>$a[$i] ?? 0</code>.</li><li><code>unset($a[1])</code> removes an element but <strong>leaves a gap</strong> in the keys; <code>array_values</code> renumbers.</li><li><code>array_push</code>, <code>array_pop</code>, <code>array_shift</code>, <code>array_unshift</code> treat the array as a stack or queue.</li><li><code>...$a</code> spreads an array into another: <code>[...$a, ...$b]</code>.</li></ul>",
"ex": "<?php\n\n$tips = [450, 320, 875];\n$tips[] = 610;\necho count($tips), \" \", $tips[0], \" \", $tips[count($tips) - 1], \"\\n\";\nvar_dump(in_array(320, $tips, true), array_search(875, $tips), array_search(1, $tips));\necho implode(\",\", array_slice($tips, 1, 2)), \"\\n\";\n$removed = array_splice($tips, 1, 1);\necho \"removed \", $removed[0], \" -> \", implode(\",\", $tips), \"\\n\";\n[$first, $second] = $tips;\necho \"$first $second\\n\";\nunset($tips[0]);\necho json_encode(array_is_list($tips)), \" \", implode(\",\", array_keys($tips)), \"\\n\";\n$tips = array_values($tips);\necho implode(\",\", array_keys($tips)), \"\\n\";\necho $tips[10] ?? \"none\", \"\\n\";\n$queue = [\"ord-1\", \"ord-2\"];\narray_push($queue, \"ord-3\");\necho array_shift($queue), \" then \", implode(\",\", $queue), \"\\n\";\necho implode(\",\", [...[1, 2], ...[3]]), \"\\n\";",
"task": "<p>Today's deliveries in miles: <code>$miles = [3.2, 7.5, 1.1, 12.0, 4.4];</code>. Append 2.8. Print the count and total (<code>6 31.0</code>, formatting the total with <code>number_format($t, 1)</code>); remove the longest trip with <code>array_search(max($miles), $miles)</code> and <code>array_splice</code>, then print the remaining list joined with commas (<code>3.2,7.5,1.1,4.4,2.8</code>); finally print the first two with destructuring: <code>first 3.2 second 7.5</code>.</p>",
"st": "<?php\n\n$miles = [3.2, 7.5, 1.1, 12.0, 4.4];",
"ck": "assert(/\\$miles\\[\\]\\s*=/.test(code), \"Append with $miles[] = ....\");\nassert(/array_splice/.test(code) && /array_search/.test(code), \"Find and remove with array_search and array_splice.\");\nassert(/\\[\\s*\\$first\\s*,\\s*\\$second\\s*\\]\\s*=/.test(code), \"Destructure [$first, $second].\");\nassert(out.trim() === \"6 31.0\\n3.2,7.5,1.1,4.4,2.8\\nfirst 3.2 second 7.5\", \"Check the three lines.\");",
"h": "array_splice($miles, array_search(max($miles), $miles), 1);",
"s": "<?php\n\n$miles = [3.2, 7.5, 1.1, 12.0, 4.4];\n$miles[] = 2.8;\necho count($miles), \" \", number_format(array_sum($miles), 1), \"\\n\";\narray_splice($miles, array_search(max($miles), $miles), 1);\necho implode(\",\", $miles), \"\\n\";\n[$first, $second] = $miles;\necho \"first $first second $second\\n\";",
"deeper": "<p>Because every PHP array is an ordered hash map, a \"list\" is just an array whose keys happen to be 0..n-1. That's why <code>unset</code> leaves a hole (key 0 gone, keys 1, 2… remain) and why <code>array_is_list</code> (PHP 8.1) exists. JSON encoding shows the difference: a list becomes <code>[...]</code>, an array with gaps becomes an object <code>{\"1\":...}</code>.</p>\n<p>Compare Go slices and Rust Vecs: those are contiguous arrays with true indices. PHP trades some memory for one flexible structure.</p>",
"terms": [
[
"array",
"PHP's ordered map, used as both list and dictionary."
],
[
"list",
"An array whose keys are 0..n-1 in order."
],
[
"array_splice",
"Removes or replaces a section of an array in place."
],
[
"spread (...)",
"Expands an array's elements in place."
]
],
"mistakes": [
"unset in a list, then indexing as if renumbered.",
"in_array without strict mode.",
"Reading past the end without ?? or isset."
],
"recap": [
"[] literal, $a[] = append, count.",
"in_array, array_search, array_slice, array_splice.",
"Destructuring [$a, $b] = ....",
"array_values renumbers."
],
"qs": [
{
"q": "What's printed?",
"w": "Append adds index 3.",
"p": 1,
"c": "<?php\n$a = [10, 20, 30];\n$a[] = 40;\necho count($a), \" \", $a[3], \"\\n\";",
"a": "4 40"
},
{
"q": "What's printed?",
"w": "unset leaves a gap.",
"p": 1,
"c": "<?php\n$a = [10, 20, 30];\nunset($a[1]);\necho implode(\",\", array_keys($a)), \"\\n\";",
"a": "0,2"
},
{
"q": "Which function renumbers an array's keys to 0..n-1?",
"w": "Use after unset.",
"a": "array_values"
},
{
"q": "What's printed?",
"w": "Offset 1, length 3.",
"p": 1,
"c": "<?php\necho implode(\",\", array_slice([1, 2, 3, 4, 5], 1, 3)), \"\\n\";",
"a": "2,3,4"
},
{
"q": "What does array_search return when the value isn't found?",
"w": "Compare with === false.",
"o": [
"false",
"-1",
"null"
],
"a": 0
},
{
"q": "What's the difference between array_slice and array_splice?",
"w": "splice mutates.",
"o": [
"slice returns a new piece; splice changes the array in place",
"They're aliases",
"slice works only on strings"
],
"a": 0
}
],
"exOut": "4 450 610\nbool(true)\nint(2)\nbool(false)\n320,875\nremoved 320 -> 450,875,610\n450 875\nfalse 1,2\n0,1\nnone\nord-1 then ord-2,ord-3\n1,2,3"
},
{
"t": "Associative arrays",
"m": 14,
"b": "<p>Arrays with string keys are PHP's maps (dictionaries):</p>\n<pre><code>$stock = ['OATS' =&gt; 20, 'RICE' =&gt; 6];\n$stock['MILK'] = 10;                   // add or replace\n$stock['OATS'] -= 8;\nisset($stock['TEA']);                  // false (also false if the value is null)\narray_key_exists('TEA', $stock);       // false (true even for null values)\nunset($stock['RICE']);\nforeach ($stock as $sku =&gt; $qty) { }   // insertion order!\narray_keys($stock); array_values($stock);\n$stock['TEA'] = ($stock['TEA'] ?? 0) + 4;   // count with a default</code></pre>\n<ul><li>Keys are strings or ints. Numeric strings like <code>\"42\"</code> become int keys automatically.</li><li>Arrays keep <strong>insertion order</strong> (unlike Go maps), so iteration is deterministic.</li><li>Nested arrays model records: <code>$order = ['id' =&gt; 'ord-1', 'lines' =&gt; [['sku' =&gt; 'OATS', 'qty' =&gt; 2]]];</code> (Level 3 replaces these with classes).</li><li>Incrementing a missing key (<code>$counts[$w]++</code>) raises a warning; use <code>??</code> or initialise it first.</li></ul>",
"ex": "<?php\n\n$stock = ['OATS' => 20, 'RICE' => 6];\n$stock['MILK'] = 10;\n$stock['OATS'] -= 8;\nvar_dump(isset($stock['TEA']), array_key_exists('OATS', $stock));\nunset($stock['RICE']);\nforeach ($stock as $sku => $qty) {\n    echo \"$sku=$qty \";\n}\necho \"\\n\";\n$words = explode(\" \", \"oats tea oats milk oats tea\");\n$counts = [];\nforeach ($words as $w) {\n    $counts[$w] = ($counts[$w] ?? 0) + 1;\n}\necho json_encode($counts), \"\\n\";\n$keys = [\"42\" => \"int key\", \"4.2\" => \"string key\"];\nvar_dump(array_keys($keys));\n$order = ['id' => 'ord-1', 'lines' => [['sku' => 'OATS', 'qty' => 2]]];\necho $order['lines'][0]['sku'], \" x\", $order['lines'][0]['qty'], \"\\n\";",
"task": "<p>Count deliveries per zone from <code>$zones = [\"north\", \"east\", \"north\", \"west\", \"east\", \"north\"];</code> using <code>?? 0</code>, then print each zone and count in insertion order (<code>north 3</code>, <code>east 2</code>, <code>west 1</code>), then whether the key <code>\"south\"</code> exists, written with a ternary (<code>south: no</code>).</p>",
"st": "<?php\n\n$zones = [\"north\", \"east\", \"north\", \"west\", \"east\", \"north\"];",
"ck": "assert(/\\?\\?\\s*0/.test(code), \"Count with ?? 0.\");\nassert(/foreach\\s*\\(\\s*\\$\\w+\\s+as\\s+\\$\\w+\\s*=>\\s*\\$\\w+/.test(code), \"Loop with foreach ($counts as $zone => $n).\");\nassert(out.trim() === \"north 3\\neast 2\\nwest 1\\nsouth: no\", \"Check the four lines.\");",
"h": "$counts[$z] = ($counts[$z] ?? 0) + 1;",
"s": "<?php\n\n$zones = [\"north\", \"east\", \"north\", \"west\", \"east\", \"north\"];\n$counts = [];\nforeach ($zones as $z) {\n    $counts[$z] = ($counts[$z] ?? 0) + 1;\n}\nforeach ($counts as $zone => $n) {\n    echo \"$zone $n\\n\";\n}\necho \"south: \", array_key_exists(\"south\", $counts) ? \"yes\" : \"no\", \"\\n\";",
"deeper": "<p><code>array_count_values($zones)</code> does this count in one call, and you'll use the array_ toolkit later in this level. Writing the loop once shows the pattern behind it.</p>\n<p>The automatic conversion of numeric-string keys means <code>$a[\"7\"]</code> and <code>$a[7]</code> are the same element. That's usually what you want for IDs read from text, but it surprises people who later call <code>array_merge</code>, which renumbers integer keys.</p>",
"terms": [
[
"associative array",
"An array with meaningful (often string) keys."
],
[
"array_key_exists",
"True if a key exists, even when its value is null."
],
[
"insertion order",
"The order elements were added, kept by PHP arrays."
]
],
"mistakes": [
"isset to test keys whose value may be null.",
"$a[$k]++ on a missing key (warning).",
"Expecting sorted iteration without sorting."
],
"recap": [
"['key' => value].",
"isset vs array_key_exists.",
"foreach ($a as $k => $v).",
"Insertion order is preserved."
],
"qs": [
{
"q": "What's printed?",
"w": "Replacing keeps the original position.",
"p": 1,
"c": "<?php\n$a = ['x' => 1];\n$a['y'] = 2;\n$a['x'] = 3;\necho json_encode($a), \"\\n\";",
"a": "{\"x\":3,\"y\":2}"
},
{
"q": "What's printed?",
"w": "isset is false for null values.",
"p": 1,
"c": "<?php\n$a = ['k' => null];\necho isset($a['k']) ? \"set\" : \"unset\", \" \", array_key_exists('k', $a) ? \"exists\" : \"missing\", \"\\n\";",
"a": "unset exists"
},
{
"q": "What's printed?",
"w": "Numeric string keys become ints.",
"p": 1,
"c": "<?php\n$a = [];\n$a[\"7\"] = \"seven\";\nvar_dump(array_keys($a)[0]);",
"a": "int(7)"
},
{
"q": "Do PHP arrays keep insertion order when you loop over them?",
"w": "Deterministic iteration.",
"o": [
"Yes",
"No, order is random like Go maps",
"Only for integer keys"
],
"a": 0
},
{
"q": "Which removes a key from an array?",
"w": "unset($a['k']).",
"o": [
"unset($a['k'])",
"array_remove($a, 'k')",
"$a['k'] = null"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Counts with a default.",
"p": 1,
"c": "<?php\n$c = [];\nforeach ([\"a\", \"b\", \"a\"] as $w) {\n    $c[$w] = ($c[$w] ?? 0) + 1;\n}\necho $c[\"a\"], $c[\"b\"], \"\\n\";",
"a": "21"
}
],
"exOut": "bool(false)\nbool(true)\nOATS=12 MILK=10 \n{\"oats\":3,\"tea\":2,\"milk\":1}\narray(2) {\n  [0]=>\n  int(42)\n  [1]=>\n  string(3) \"4.2\"\n}\nOATS x2"
},
{
"t": "Sorting",
"m": 14,
"b": "<p>PHP's sort functions sort <strong>in place</strong> and differ in what they do with keys:</p>\n<table><tr><th>Function</th><th>Sorts by</th><th>Keys</th></tr>\n<tr><td><code>sort</code> / <code>rsort</code></td><td>value</td><td>renumbered</td></tr><tr><td><code>asort</code> / <code>arsort</code></td><td>value</td><td>kept</td></tr><tr><td><code>ksort</code> / <code>krsort</code></td><td>key</td><td>kept</td></tr><tr><td><code>usort</code></td><td>your comparison</td><td>renumbered</td></tr><tr><td><code>uasort</code> / <code>uksort</code></td><td>your comparison</td><td>kept</td></tr></table>\n<p>Comparison functions return negative, zero or positive. The <strong>spaceship operator</strong> <code>&lt;=&gt;</code> does exactly that, and comparing arrays element by element gives multi-key sorts:</p>\n<pre><code>usort($items, fn($a, $b) =&gt; $a['price'] &lt;=&gt; $b['price']);\n// by units descending, then SKU ascending:\nuasort($sold, fn($a, $b) =&gt; [$b['units'], $a['sku']] &lt;=&gt; [$a['units'], $b['sku']]);\nuksort($stock, fn($a, $b) =&gt; strcmp($a, $b));</code></pre>\n<ul><li>Sort functions return <code>true</code>, not the sorted array: <code>$s = sort($a)</code> is a common mistake.</li><li>PHP's sort is stable since PHP 8.0: equal elements keep their order.</li><li>Mixed types sort confusingly; keep arrays homogeneous.</li></ul>",
"ex": "<?php\n\n$prices = [349, 899, 120, 450];\nsort($prices);\necho implode(\",\", $prices), \"\\n\";\nrsort($prices);\necho implode(\",\", $prices), \"\\n\";\n$stock = ['TEA' => 2, 'OATS' => 14, 'MILK' => 3];\nksort($stock);\necho json_encode($stock), \"\\n\";\narsort($stock);\necho json_encode($stock), \"\\n\";\n$sold = [\n    ['sku' => 'TEA', 'units' => 4],\n    ['sku' => 'OATS', 'units' => 8],\n    ['sku' => 'MILK', 'units' => 8],\n];\nusort($sold, fn($a, $b) => [$b['units'], $a['sku']] <=> [$a['units'], $b['sku']]);\nforeach ($sold as $s) {\n    echo $s['sku'], \" \", $s['units'], \"; \";\n}\necho \"\\n\";\nvar_dump(1 <=> 2, \"b\" <=> \"a\", [1, 2] <=> [1, 2]);\n$result = sort($prices);\nvar_dump($result);",
"task": "<p>Given <code>$drivers = ['Ana' =&gt; 42, 'Ben' =&gt; 57, 'Cy' =&gt; 42, 'Dee' =&gt; 61];</code> (deliveries), print the names alphabetically with <code>ksort</code> (<code>Ana,Ben,Cy,Dee</code>), then a leaderboard sorted by deliveries descending and name ascending using <code>uksort</code> with the spaceship operator on arrays, one per line: <code>Dee 61</code>, <code>Ben 57</code>, <code>Ana 42</code>, <code>Cy 42</code>.</p>",
"st": "<?php\n\n$drivers = ['Ana' => 42, 'Ben' => 57, 'Cy' => 42, 'Dee' => 61];",
"ck": "assert(/ksort\\(/.test(code) && /uksort\\(/.test(code), \"Use ksort and uksort.\");\nassert(/<=>/.test(code), \"Compare with <=>.\");\nassert(out.trim() === \"Ana,Ben,Cy,Dee\\nDee 61\\nBen 57\\nAna 42\\nCy 42\", \"Check the five lines.\");",
"h": "uksort($board, fn($a, $b) => [$board[$b], $a] <=> [$board[$a], $b]);",
"s": "<?php\n\n$drivers = ['Ana' => 42, 'Ben' => 57, 'Cy' => 42, 'Dee' => 61];\n$byName = $drivers;\nksort($byName);\necho implode(\",\", array_keys($byName)), \"\\n\";\n$board = $drivers;\nuksort($board, fn($a, $b) => [$board[$b], $a] <=> [$board[$a], $b]);\nforeach ($board as $name => $n) {\n    echo \"$name $n\\n\";\n}",
"deeper": "<p><code>[$b['units'], $a['sku']] &lt;=&gt; [$a['units'], $b['sku']]</code> swaps <code>$a</code> and <code>$b</code> in the first position only, which reverses that key (descending) while the second stays ascending. It's the PHP version of Go's <code>cmp.Or</code> chain and Rust's <code>.then_with</code>.</p>\n<p>Sorting a copy (<code>$byName = $drivers;</code>) leaves the original untouched because arrays are copied on assignment, a point the \"Values, references and scope\" lesson covers.</p>",
"terms": [
[
"<=> (spaceship)",
"Returns -1, 0 or 1 comparing two values."
],
[
"stable sort",
"Equal elements keep their original relative order."
],
[
"usort / uasort / uksort",
"Sorts with a user comparison function."
]
],
"mistakes": [
"$sorted = sort($a) (sort returns true).",
"sort() on an associative array (keys are lost).",
"Comparators returning booleans instead of <=> results."
],
"recap": [
"sort/rsort renumber; asort/arsort/ksort keep keys.",
"usort with <=>.",
"Array <=> for multi-key sorts.",
"Sorting is in place."
],
"qs": [
{
"q": "What's printed?",
"w": "Sorted by value, keys kept.",
"p": 1,
"c": "<?php\n$a = ['b' => 2, 'a' => 3, 'c' => 1];\nasort($a);\necho implode(\",\", array_keys($a)), \"\\n\";",
"a": "c,b,a"
},
{
"q": "What's printed?",
"w": "1, 0, -1.",
"p": 1,
"c": "<?php\necho (5 <=> 3), (3 <=> 3), (1 <=> 3), \"\\n\";",
"a": "10-1"
},
{
"q": "What does sort($a) return?",
"w": "In place.",
"o": [
"true (it sorts $a in place)",
"The sorted array",
"A sorted copy"
],
"a": 0
},
{
"q": "Which function sorts by key and keeps the key-value pairs?",
"w": "krsort for descending.",
"a": "ksort"
},
{
"q": "What's printed?",
"w": "Swapped operands: descending.",
"p": 1,
"c": "<?php\n$a = [3, 1, 2];\nusort($a, fn($x, $y) => $y <=> $x);\necho implode(\"\", $a), \"\\n\";",
"a": "321"
},
{
"q": "Is PHP's sort stable (equal elements keep their order)?",
"w": "Stable since 8.0.",
"o": [
"Yes, since PHP 8.0",
"No",
"Only usort"
],
"a": 0
}
],
"exOut": "120,349,450,899\n899,450,349,120\n{\"MILK\":3,\"OATS\":14,\"TEA\":2}\n{\"OATS\":14,\"MILK\":3,\"TEA\":2}\nMILK 8; OATS 8; TEA 4; \nint(-1)\nint(1)\nint(0)\nbool(true)"
},
{
"t": "The array_ toolkit",
"m": 14,
"b": "<p>PHP's array functions replace most hand-written loops:</p>\n<pre><code>array_map(fn($p) =&gt; $p * 2, $prices);        // transform each\narray_filter($tips, fn($t) =&gt; $t &gt; 0);        // keep matching (KEYS KEPT)\narray_reduce($xs, fn($carry, $x) =&gt; $carry + $x, 0);\narray_sum($xs); array_product($xs); max($xs); min($xs);\narray_column($orders, 'total');               // pull one field from records\narray_column($orders, 'total', 'id');         // ... keyed by another field\narray_count_values($words);                   // value =&gt; count\narray_unique($xs); array_merge($a, $b); array_combine($keys, $values);\narray_fill_keys(['a', 'b'], 0); array_flip($a); array_reverse($a);\narray_key_first($a); array_key_last($a);</code></pre>\n<ul><li><code>array_filter</code> keeps the original keys, so a filtered list may have gaps: wrap it in <code>array_values</code> if you need a list.</li><li><code>array_map</code>'s callback comes <strong>first</strong>; <code>array_filter</code>'s comes <strong>second</strong>. Yes, it's inconsistent.</li><li><code>array_filter($a, $fn, ARRAY_FILTER_USE_KEY)</code> or <code>ARRAY_FILTER_USE_BOTH</code> passes keys to the callback.</li></ul>",
"ex": "<?php\n\n$orders = [\n    ['id' => 'ord-1', 'zone' => 'east', 'total' => 1250],\n    ['id' => 'ord-2', 'zone' => 'west', 'total' => 875],\n    ['id' => 'ord-3', 'zone' => 'east', 'total' => 2010],\n];\n$totals = array_column($orders, 'total');\necho implode(\",\", $totals), \" sum \", array_sum($totals), \" max \", max($totals), \"\\n\";\necho json_encode(array_column($orders, 'total', 'id')), \"\\n\";\n$big = array_filter($orders, fn($o) => $o['total'] > 1000);\necho json_encode(array_keys($big)), \" \", json_encode(array_keys(array_values($big))), \"\\n\";\n$doubled = array_map(fn($t) => $t * 2, $totals);\necho implode(\",\", $doubled), \"\\n\";\n$byZone = array_reduce($orders, function ($carry, $o) {\n    $carry[$o['zone']] = ($carry[$o['zone']] ?? 0) + $o['total'];\n    return $carry;\n}, []);\necho json_encode($byZone), \"\\n\";\necho json_encode(array_count_values(['tea', 'oats', 'tea'])), \"\\n\";\necho json_encode(array_combine(['a', 'b'], [1, 2])), \" \", json_encode(array_unique([3, 1, 3, 2])), \"\\n\";\necho array_key_first($byZone), \" \", array_key_last($byZone), \"\\n\";",
"task": "<p>From <code>$items</code> (in the starter) compute, without explicit loops: the names of items over $3.00 as a list (<code>array_filter</code> + <code>array_column</code>, joined: <code>coffee,eggs</code>), the total value of stock (<code>array_map</code> of price × qty, then <code>array_sum</code>: <code>5816</code>), and counts per category with <code>array_count_values</code> on <code>array_column</code> (<code>{\"drinks\":2,\"pantry\":2}</code>).</p>",
"st": "<?php\n\n$items = [\n    ['name' => 'coffee', 'cat' => 'drinks', 'price' => 1199, 'qty' => 3],\n    ['name' => 'tea', 'cat' => 'drinks', 'price' => 299, 'qty' => 2],\n    ['name' => 'eggs', 'cat' => 'pantry', 'price' => 349, 'qty' => 4],\n    ['name' => 'rice', 'cat' => 'pantry', 'price' => 225, 'qty' => 1],\n];",
"ck": "assert(/array_filter/.test(code) && /array_map/.test(code) && /array_count_values/.test(code) && /array_column/.test(code), \"Use array_filter, array_map, array_column and array_count_values.\");\nassert(!/foreach|for\\s*\\(|while/.test(code), \"No explicit loops.\");\nassert(out.trim() === \"coffee,eggs\\n5816\\n{\\\"drinks\\\":2,\\\"pantry\\\":2}\", \"Check the three lines.\");",
"h": "echo array_sum(array_map(fn($i) => $i['price'] * $i['qty'], $items)), \"\\n\";",
"s": "<?php\n\n$items = [\n    ['name' => 'coffee', 'cat' => 'drinks', 'price' => 1199, 'qty' => 3],\n    ['name' => 'tea', 'cat' => 'drinks', 'price' => 299, 'qty' => 2],\n    ['name' => 'eggs', 'cat' => 'pantry', 'price' => 349, 'qty' => 4],\n    ['name' => 'rice', 'cat' => 'pantry', 'price' => 225, 'qty' => 1],\n];\n$pricey = array_filter($items, fn($i) => $i['price'] > 300);\necho implode(\",\", array_column($pricey, 'name')), \"\\n\";\necho array_sum(array_map(fn($i) => $i['price'] * $i['qty'], $items)), \"\\n\";\necho json_encode(array_count_values(array_column($items, 'cat'))), \"\\n\";",
"deeper": "<p>The pipeline style (filter, map, reduce) appears in every modern language: JavaScript's array methods, Rust's iterators, Java's streams. PHP's version builds a full intermediate array at each step, which is fine for thousands of items; for huge data you'll meet generators in Level 5, which process one item at a time.</p>\n<p>When a loop is clearer (several outputs at once, early exits), write the loop. The goal is readable code, not avoiding <code>foreach</code>.</p>",
"terms": [
[
"array_map",
"Applies a callback to each element, returning a new array."
],
[
"array_filter",
"Keeps elements for which the callback returns true (keys preserved)."
],
[
"array_reduce",
"Folds an array into a single value."
],
[
"array_column",
"Extracts one field from an array of records."
]
],
"mistakes": [
"Assuming array_filter renumbers keys.",
"Swapping callback argument positions between map and filter.",
"Using array_merge on int-keyed maps (renumbers)."
],
"recap": [
"map, filter, reduce.",
"sum, max, min, count_values.",
"array_column for records.",
"array_values after filter."
],
"qs": [
{
"q": "What's printed?",
"w": "Squares.",
"p": 1,
"c": "<?php\necho implode(\",\", array_map(fn($x) => $x * $x, [1, 2, 3])), \"\\n\";",
"a": "1,4,9"
},
{
"q": "What's printed?",
"w": "Without a callback, falsy values are dropped; keys are kept.",
"p": 1,
"c": "<?php\n$f = array_filter([5, 0, 7, 0, 9]);\necho implode(\",\", array_keys($f)), \"\\n\";",
"a": "0,2,4"
},
{
"q": "What's printed?",
"w": "A product fold.",
"p": 1,
"c": "<?php\necho array_reduce([1, 2, 3, 4], fn($c, $x) => $c * $x, 1), \"\\n\";",
"a": "24"
},
{
"q": "Which function pulls one field out of every record in an array?",
"w": "Optionally keyed by another field.",
"o": [
"array_column",
"array_pluck",
"array_field"
],
"a": 0
},
{
"q": "Where does the callback go in array_map versus array_filter?",
"w": "Famously inconsistent.",
"o": [
"First in array_map, second in array_filter",
"First in both",
"Second in both"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Value => count.",
"p": 1,
"c": "<?php\necho json_encode(array_count_values([\"a\", \"b\", \"a\"])), \"\\n\";",
"a": "{\"a\":2,\"b\":1}"
}
],
"exOut": "1250,875,2010 sum 4135 max 2010\n{\"ord-1\":1250,\"ord-2\":875,\"ord-3\":2010}\n[0,2] [0,1]\n2500,1750,4020\n{\"east\":3260,\"west\":875}\n{\"tea\":2,\"oats\":1}\n{\"a\":1,\"b\":2} {\"0\":3,\"1\":1,\"3\":2}\neast west"
},
{
"t": "Functions",
"m": 14,
"b": "<p>Functions with type declarations make PHP check arguments and results:</p>\n<pre><code>declare(strict_types=1);   // first statement in the file: no silent type conversion\n\nfunction lineTotal(int $cents, int $qty = 1): int\n{\n    return $cents * $qty;\n}\n\nlineTotal(349, 2);                 // positional\nlineTotal(qty: 3, cents: 349);     // named arguments (PHP 8)\nfunction total(int ...$cents): int { return array_sum($cents); }   // variadic\ntotal(100, 200, 300);\ntotal(...[100, 200]);              // spread an array as arguments\n\nfunction describe(?string $note = null): string { ... }   // nullable\nfunction find(array $xs, int $id): int|false { ... }       // union type\nfunction log(string $msg): void { echo $msg; }             // no result</code></pre>\n<ul><li>Without <code>strict_types</code>, PHP converts compatible scalars: <code>lineTotal(\"349\")</code> works. With it, passing a string to an int parameter throws a <code>TypeError</code>. Use strict types in all new code.</li><li>Functions can be called before they're defined in the file (they're hoisted).</li><li>Returning several values: return an array and destructure it, <code>[$q, $r] = divmod(17, 5);</code>.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction lineTotal(int $cents, int $qty = 1): int\n{\n    return $cents * $qty;\n}\n\nfunction total(int ...$cents): int\n{\n    return array_sum($cents);\n}\n\nfunction divmod(int $a, int $b): array\n{\n    return [intdiv($a, $b), $a % $b];\n}\n\nfunction describe(?string $note = null): string\n{\n    return $note ?? \"(no note)\";\n}\n\necho lineTotal(349), \" \", lineTotal(349, 2), \" \", lineTotal(qty: 3, cents: 349), \"\\n\";\necho total(100, 200, 300), \" \", total(...[5, 6]), \" \", total(), \"\\n\";\n[$q, $r] = divmod(17, 5);\necho \"$q r $r\\n\";\necho describe(), \" \", describe(\"leave at door\"), \"\\n\";\ntry {\n    echo lineTotal(\"349\");\n} catch (TypeError $e) {\n    echo \"TypeError: \", explode(\",\", $e->getMessage())[0], \"\\n\";\n}",
"task": "<p>With <code>declare(strict_types=1);</code>, write <code>function tipShare(int $poolCents, int $hours, int $totalHours, bool $roundUp = false): int</code> returning <code>intdiv($poolCents * $hours, $totalHours)</code>, adding 1 when <code>$roundUp</code> and there's a remainder; and a variadic <code>function poolTotal(int ...$tips): int</code>. Print <code>poolTotal(1250, 875, 2010)</code> (<code>4135</code>), then <code>tipShare</code> for 6 of 17 hours (<code>1459</code>), then the same with the named argument <code>roundUp: true</code> (<code>1460</code>).</p>",
"st": "<?php",
"ck": "assert(/declare\\(strict_types=1\\)/.test(code), \"Start with declare(strict_types=1);.\");\nassert(/int\\s+\\.\\.\\.\\$/.test(code), \"Make poolTotal variadic.\");\nassert(/roundUp:\\s*true/.test(code), \"Call with the named argument roundUp: true.\");\nassert(out.trim() === \"4135\\n1459\\n1460\", \"Print 4135, 1459, 1460.\");",
"h": "$share = intdiv($poolCents * $hours, $totalHours); if ($roundUp && ($poolCents * $hours) % $totalHours !== 0) { $share++; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction tipShare(int $poolCents, int $hours, int $totalHours, bool $roundUp = false): int\n{\n    $share = intdiv($poolCents * $hours, $totalHours);\n    if ($roundUp && ($poolCents * $hours) % $totalHours !== 0) {\n        $share++;\n    }\n    return $share;\n}\n\nfunction poolTotal(int ...$tips): int\n{\n    return array_sum($tips);\n}\n\n$pool = poolTotal(1250, 875, 2010);\necho $pool, \"\\n\";\necho tipShare($pool, 6, 17), \"\\n\";\necho tipShare($pool, 6, 17, roundUp: true), \"\\n\";",
"deeper": "<p>Named arguments let you skip optional parameters and make boolean flags readable: <code>tipShare($pool, 6, 17, roundUp: true)</code> says what <code>true</code> means. The catch: parameter names become part of your public API, so renaming one breaks callers.</p>\n<p><code>strict_types</code> is per file and affects calls made <em>from</em> that file. It's the single most effective setting for catching bugs in PHP, and frameworks like Symfony and Laravel use it throughout.</p>",
"terms": [
[
"strict_types",
"A per-file declaration disabling scalar type coercion."
],
[
"named arguments",
"Passing arguments by parameter name."
],
[
"variadic",
"A parameter (...$xs) collecting any number of arguments."
],
[
"union type",
"A type like int|false allowing several types."
]
],
"mistakes": [
"Forgetting strict_types and getting silent conversions.",
"Optional parameters before required ones.",
"Returning several values without destructuring the array."
],
"recap": [
"Typed params and returns.",
"Defaults, named args, variadics.",
"?type and union types.",
"declare(strict_types=1)."
],
"qs": [
{
"q": "What's printed?",
"w": "Named arguments in any order.",
"p": 1,
"c": "<?php\nfunction f(int $a, int $b = 10): int { return $a - $b; }\necho f(b: 3, a: 20), \"\\n\";",
"a": "17"
},
{
"q": "What's printed?",
"w": "Variadics can be empty.",
"p": 1,
"c": "<?php\nfunction s(int ...$n): int { return count($n); }\necho s(), s(1, 2, 3), \"\\n\";",
"a": "03"
},
{
"q": "What's printed?",
"w": "Without strict_types, \"9\" is converted to 9.",
"p": 1,
"c": "<?php\nfunction half(int $n): int { return intdiv($n, 2); }\necho half(\"9\"), \"\\n\";",
"a": "4"
},
{
"q": "What does declare(strict_types=1) change?",
"w": "Per-file strict scalar typing.",
"o": [
"Scalar arguments of the wrong type throw a TypeError instead of being converted",
"Variables must be declared before use",
"Functions must have return types"
],
"a": 0
},
{
"q": "Which return type means a function returns nothing?",
"w": "And never for functions that never return.",
"a": "void"
},
{
"q": "What does the type int|false mean?",
"w": "A union type.",
"o": [
"The value is either an int or false",
"An int that can't be false",
"A bitwise OR of two ints"
],
"a": 0
}
],
"exOut": "349 698 1047\n600 11 0\n3 r 2\n(no note) leave at door\nTypeError: lineTotal(): Argument #1 ($cents) must be of type int"
},
{
"t": "Closures and callables",
"m": 14,
"b": "<p>Functions are values in PHP:</p>\n<pre><code>$taxed = function (int $c) use ($rateBp): int {     // closure capturing $rateBp BY VALUE\n    return $c + intdiv($c * $rateBp + 5000, 10000);\n};\n$double = fn($x) =&gt; $x * 2;                // arrow function: captures automatically, one expression\n$count = 0;\n$inc = function () use (&amp;$count) { $count++; };   // capture by reference to modify\n$len = strlen(...);                         // first-class callable syntax (PHP 8.1)\narray_map('trim', $parts);                  // string callable (older style)\nfunction apply(callable $f, int $x): int { return $f($x); }</code></pre>\n<ul><li>A <code>function () use ($x)</code> closure copies <code>$x</code> when the closure is <strong>created</strong>; later changes to <code>$x</code> aren't seen. Use <code>use (&amp;$x)</code> to share it.</li><li>Arrow functions (<code>fn</code>) capture any outer variable they mention, by value, and can't modify them.</li><li>Type hint callbacks with <code>callable</code> or <code>Closure</code>.</li><li>Closures can be stored in arrays, so a map of names to handlers dispatches commands (this level's project).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$rateBp = 725;\n$taxed = function (int $c) use ($rateBp): int {\n    return $c + intdiv($c * $rateBp + 5000, 10000);\n};\n$rateBp = 1000;\necho $taxed(2000), \"\\n\";\n\n$double = fn(int $x): int => $x * 2;\necho implode(\",\", array_map($double, [1, 2, 3])), \"\\n\";\n\n$count = 0;\n$inc = function () use (&$count): void {\n    $count++;\n};\n$inc();\n$inc();\necho \"count $count\\n\";\n\nfunction makeCounter(): Closure\n{\n    $n = 0;\n    return function () use (&$n): int {\n        return ++$n;\n    };\n}\n$c = makeCounter();\n$c();\necho \"counter \", $c(), \"\\n\";\n\n$len = strlen(...);\necho $len(\"oats\"), \" \", implode(\"|\", array_map('strtoupper', [\"a\", \"b\"])), \"\\n\";\n\n$handlers = [\n    'add' => fn(int $a, int $b): int => $a + $b,\n    'mul' => fn(int $a, int $b): int => $a * $b,\n];\nforeach ($handlers as $name => $h) {\n    echo \"$name \", $h(6, 7), \"\\n\";\n}",
"task": "<p>Write <code>function discounter(int $percent): Closure</code> returning an arrow function that takes cents and returns <code>$cents - intdiv($cents * $percent + 50, 100)</code>. Create <code>$tenOff</code> and <code>$quarterOff</code>; print both applied to 1999 (<code>1799 1499</code>). Then build a <code>$log</code> array and a closure <code>$record</code> that appends messages to it via <code>use (&amp;$log)</code>; record <code>\"scan OATS\"</code> and <code>\"pay\"</code> and print <code>2 entries: scan OATS, pay</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/fn\\s*\\(/.test(code), \"Return an arrow function.\");\nassert(/use\\s*\\(\\s*&\\s*\\$log\\s*\\)/.test(code), \"Capture $log by reference.\");\nassert(out.trim() === \"1799 1499\\n2 entries: scan OATS, pay\", \"Check both lines.\");",
"h": "return fn(int $cents): int => $cents - intdiv($cents * $percent + 50, 100);",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction discounter(int $percent): Closure\n{\n    return fn(int $cents): int => $cents - intdiv($cents * $percent + 50, 100);\n}\n\n$tenOff = discounter(10);\n$quarterOff = discounter(25);\necho $tenOff(1999), \" \", $quarterOff(1999), \"\\n\";\n\n$log = [];\n$record = function (string $msg) use (&$log): void {\n    $log[] = $msg;\n};\n$record(\"scan OATS\");\n$record(\"pay\");\necho count($log), \" entries: \", implode(\", \", $log), \"\\n\";",
"deeper": "<p>The example shows the capture rule clearly: <code>$taxed</code> was created when <code>$rateBp</code> was 725, so changing it to 1000 afterwards doesn't affect the result (2145, not 2200). JavaScript closures capture variables live; PHP's <code>use</code> captures a snapshot unless you ask for a reference.</p>\n<p>The counter factory is the classic closure: each call to <code>makeCounter</code> creates a fresh <code>$n</code> that lives on inside the returned closure.</p>",
"terms": [
[
"closure",
"A function value that captures variables from where it was created."
],
[
"use clause",
"Lists the outer variables a closure captures."
],
[
"arrow function",
"fn(...) => expr, capturing outer variables by value automatically."
],
[
"first-class callable",
"strlen(...) creating a Closure from a function."
]
],
"mistakes": [
"Expecting use ($x) to see later changes to $x.",
"Trying to modify outer variables inside fn.",
"Calling a closure stored in an array property without parentheses ($this->f)()."
],
"recap": [
"function () use ($x) {} and use (&$x).",
"fn($x) => expr.",
"strlen(...) and 'strlen'.",
"Arrays of handlers."
],
"qs": [
{
"q": "What's printed?",
"w": "Captured by value at creation.",
"p": 1,
"c": "<?php\n$x = 1;\n$f = function () use ($x) { return $x; };\n$x = 2;\necho $f(), \"\\n\";",
"a": "1"
},
{
"q": "What's printed?",
"w": "Captured by reference.",
"p": 1,
"c": "<?php\n$x = 1;\n$f = function () use (&$x) { return $x; };\n$x = 2;\necho $f(), \"\\n\";",
"a": "2"
},
{
"q": "What's printed?",
"w": "Arrow functions capture automatically.",
"p": 1,
"c": "<?php\n$k = 3;\n$f = fn($n) => $n * $k;\necho $f(5), \"\\n\";",
"a": "15"
},
{
"q": "Can an arrow function (fn) modify an outer variable?",
"w": "Use a closure with use (&$x).",
"o": [
"No, it captures by value",
"Yes",
"Only arrays"
],
"a": 0
},
{
"q": "What's printed?",
"w": "First-class callable syntax.",
"p": 1,
"c": "<?php\n$up = strtoupper(...);\necho $up(\"tea\"), \"\\n\";",
"a": "TEA"
},
{
"q": "Which keyword lists the variables a classic closure captures?",
"w": "function () use ($x) {}.",
"o": [
"use",
"with",
"capture"
],
"a": 0
}
],
"exOut": "2145\n2,4,6\ncount 2\ncounter 2\n4 A|B\nadd 13\nmul 42"
},
{
"t": "Values, references and scope",
"m": 12,
"b": "<p>PHP arrays and strings are <strong>values</strong>: assignment and passing to functions copy them (cheaply, with copy-on-write). This is different from JavaScript and Python, where lists are shared:</p>\n<pre><code>$a = [1, 2];\n$b = $a;          // a copy\n$b[] = 3;         // $a is still [1, 2]\n\nfunction addItem(array $cart, string $sku): array { $cart[] = $sku; return $cart; }  // return the new array\nfunction addItemRef(array &amp;$cart, string $sku): void { $cart[] = $sku; }           // or take a reference\n\n$r = &amp;$a;         // a reference: $r and $a are the same variable</code></pre>\n<ul><li><strong>Objects</strong> (Level 3) are different: variables hold a handle, so two variables can point to the same object.</li><li>Function bodies have their own scope: outer variables aren't visible inside (no implicit globals). Pass what you need as parameters. (<code>global $x</code> exists, but avoid it.)</li><li><code>static $n = 0;</code> inside a function keeps a value between calls.</li><li>Prefer returning new values to by-reference parameters: it's clearer what changes.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$a = [1, 2];\n$b = $a;\n$b[] = 3;\necho json_encode($a), \" \", json_encode($b), \"\\n\";\n\nfunction addItem(array $cart, string $sku): array\n{\n    $cart[] = $sku;\n    return $cart;\n}\n\nfunction addItemRef(array &$cart, string $sku): void\n{\n    $cart[] = $sku;\n}\n\n$cart = [\"OATS\"];\naddItem($cart, \"TEA\");\necho count($cart), \" \";\n$cart = addItem($cart, \"TEA\");\necho count($cart), \" \";\naddItemRef($cart, \"RICE\");\necho count($cart), \"\\n\";\n\n$r = &$a;\n$r[] = 99;\necho json_encode($a), \"\\n\";\n\n$store = \"Downtown\";\nfunction storeName(): string\n{\n    return isset($store) ? $store : \"not visible\";\n}\necho storeName(), \"\\n\";\n\nfunction nextTicket(): int\n{\n    static $n = 0;\n    return ++$n;\n}\nnextTicket();\nnextTicket();\necho \"ticket \", nextTicket(), \"\\n\";",
"task": "<p>Write <code>function restock(array $stock, string $sku, int $qty): array</code> that returns an updated copy, and <code>function sellInPlace(array &amp;$stock, string $sku, int $qty): bool</code> that subtracts and returns true, or returns false without changing anything when there isn't enough. Starting from <code>['OATS' =&gt; 4]</code>, show that calling <code>restock</code> without using its result changes nothing (print <code>4</code>), then assign the result (print <code>10</code>), then sell 7 (print <code>ok 3</code>) and try to sell 5 (print <code>refused 3</code>).</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$stock = ['OATS' => 4];",
"ck": "assert(/array\\s+&\\s*\\$stock/.test(code), \"Take $stock by reference in sellInPlace.\");\nassert(/function\\s+restock\\s*\\(\\s*array\\s+\\$stock/.test(code), \"restock takes the array by value.\");\nassert(out.trim() === \"4\\n10\\nok 3\\nrefused 3\", \"Check the four lines.\");",
"h": "function sellInPlace(array &$stock, string $sku, int $qty): bool { if (($stock[$sku] ?? 0) < $qty) { return false; } $stock[$sku] -= $qty; return true; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction restock(array $stock, string $sku, int $qty): array\n{\n    $stock[$sku] = ($stock[$sku] ?? 0) + $qty;\n    return $stock;\n}\n\nfunction sellInPlace(array &$stock, string $sku, int $qty): bool\n{\n    if (($stock[$sku] ?? 0) < $qty) {\n        return false;\n    }\n    $stock[$sku] -= $qty;\n    return true;\n}\n\n$stock = ['OATS' => 4];\nrestock($stock, 'OATS', 6);\necho $stock['OATS'], \"\\n\";\n$stock = restock($stock, 'OATS', 6);\necho $stock['OATS'], \"\\n\";\necho sellInPlace($stock, 'OATS', 7) ? \"ok\" : \"refused\", \" \", $stock['OATS'], \"\\n\";\necho sellInPlace($stock, 'OATS', 5) ? \"ok\" : \"refused\", \" \", $stock['OATS'], \"\\n\";",
"deeper": "<p>Copy-on-write means <code>$b = $a</code> is instant even for a million-element array: PHP shares the memory until one of them is modified, then copies. So passing big arrays to functions by value is not a performance problem, and references are rarely needed for speed.</p>\n<p>This value behaviour is close to Go arrays and Rust's ownership with <code>.clone()</code>, and opposite to JavaScript, where <code>const b = a</code> shares one array. When you move between languages, \"does assignment copy or share?\" is the first question to ask.</p>",
"terms": [
[
"value semantics",
"Assignment and passing copy the value."
],
[
"copy-on-write",
"Copying is deferred until one copy is modified."
],
[
"reference (&)",
"An alias: two names for the same variable."
],
[
"static variable",
"A function-local variable that keeps its value between calls."
]
],
"mistakes": [
"Calling a function that returns a modified array and ignoring the result.",
"Expecting outer variables to be visible inside functions.",
"Overusing references where returning a value is clearer."
],
"recap": [
"Arrays copy on assignment.",
"Return new arrays or take &$param.",
"Functions don't see outer variables.",
"static for per-function state."
],
"qs": [
{
"q": "What's printed?",
"w": "$b is a copy.",
"p": 1,
"c": "<?php\n$a = [1];\n$b = $a;\n$b[] = 2;\necho count($a), count($b), \"\\n\";",
"a": "12"
},
{
"q": "What's printed?",
"w": "The function changed its own copy.",
"p": 1,
"c": "<?php\nfunction add(array $xs): void { $xs[] = 9; }\n$xs = [1];\nadd($xs);\necho count($xs), \"\\n\";",
"a": "1"
},
{
"q": "What's printed?",
"w": "By reference.",
"p": 1,
"c": "<?php\nfunction add(array &$xs): void { $xs[] = 9; }\n$xs = [1];\nadd($xs);\necho count($xs), \"\\n\";",
"a": "2"
},
{
"q": "Can a function see variables defined outside it without parameters?",
"w": "Constants and superglobals are visible; ordinary variables aren't.",
"o": [
"No, function scope is separate",
"Yes, all outer variables are visible",
"Only constants and superglobals"
],
"a": 0
},
{
"q": "What's printed?",
"w": "static keeps its value.",
"p": 1,
"c": "<?php\nfunction tick(): int { static $n = 10; return $n++; }\ntick();\necho tick(), \"\\n\";",
"a": "11"
},
{
"q": "Which symbol makes a parameter a reference?",
"w": "array &$cart.",
"o": [
"&",
"*",
"ref"
],
"a": 0
}
],
"exOut": "[1,2] [1,2,3]\n1 2 3\n[1,2,99]\nnot visible\nticket 3"
},
{
"t": "Level project: an inventory tracker",
"m": 35,
"project": true,
"b": "<p>The stockroom tracker from the Go and Rust courses, in PHP. Each log line is <code>EVENT SKU QTY</code>: <code>recv</code>, <code>sell</code>, <code>adjust</code> (signed correction) or <code>count</code> (a recount replacing the quantity). Requirements:</p>\n<ul><li>Keep stock and units sold in associative arrays.</li><li>Dispatch events through an array of closures (<code>'recv' =&gt; function (string $sku, int $qty) use (&amp;$stock): ?string</code>) that return an error message or <code>null</code>. Selling more than on hand is an error and changes nothing; unknown events and bad quantities are errors too. Errors print as <code>line N: message</code> and processing continues.</li><li>Report SKUs alphabetically with <code>LOW</code> under 5, the top 2 sellers by units descending then SKU (<code>uksort</code> or <code>usort</code> with <code>&lt;=&gt;</code>), and the error count.</li></ul>\n<pre><code>line 4: sell RICE 9: only 6 on hand\nline 7: unknown event \"restock\"\nline 9: bad quantity \"two\"\nMILK 3 LOW\nOATS 14\nRICE 6\nTEA 2 LOW\ntop sellers: OATS 8, MILK 7\n3 errors</code></pre>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$stock = [];\n$handlers = [\n    'recv' => function (string $sku, int $qty) use (&$stock): ?string {\n        $stock[$sku] = ($stock[$sku] ?? 0) + $qty;\n        return null;\n    },\n    'sell' => function (string $sku, int $qty) use (&$stock): ?string {\n        $have = $stock[$sku] ?? 0;\n        if ($have < $qty) {\n            return \"only $have on hand\";\n        }\n        $stock[$sku] = $have - $qty;\n        return null;\n    },\n];\nvar_dump($handlers['recv'](\"OATS\", 5), $handlers['sell'](\"OATS\", 9));\necho $stock[\"OATS\"], \"\\n\";",
"task": "<p>Implement the tracker for the log in the starter so the report matches. Validate quantities with <code>filter_var(..., FILTER_VALIDATE_INT)</code> (<code>adjust</code> may be negative).</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\nconst EVENTS = \"recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2\";",
"ck": "assert(/use\\s*\\(\\s*&\\s*\\$stock/.test(code), \"Handlers capture $stock by reference.\");\nassert(/<=>/.test(code), \"Sort sellers with <=>.\");\nassert(out.trim() === \"line 4: sell RICE 9: only 6 on hand\\nline 7: unknown event \\\"restock\\\"\\nline 9: bad quantity \\\"two\\\"\\nMILK 3 LOW\\nOATS 14\\nRICE 6\\nTEA 2 LOW\\ntop sellers: OATS 8, MILK 7\\n3 errors\", \"Check the report line by line.\");",
"h": "foreach (explode(\"\\n\", EVENTS) as $i => $line) { [$event, $sku, $qtyText] = explode(\" \", $line); ... }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nconst EVENTS = \"recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2\";\n\nconst REORDER_POINT = 5;\n\n$stock = [];\n$sold = [];\n$handlers = [\n    'recv' => function (string $sku, int $qty) use (&$stock): ?string {\n        $stock[$sku] = ($stock[$sku] ?? 0) + $qty;\n        return null;\n    },\n    'sell' => function (string $sku, int $qty) use (&$stock, &$sold): ?string {\n        $have = $stock[$sku] ?? 0;\n        if ($have < $qty) {\n            return \"only $have on hand\";\n        }\n        $stock[$sku] = $have - $qty;\n        $sold[$sku] = ($sold[$sku] ?? 0) + $qty;\n        return null;\n    },\n    'adjust' => function (string $sku, int $qty) use (&$stock): ?string {\n        $stock[$sku] = ($stock[$sku] ?? 0) + $qty;\n        return null;\n    },\n    'count' => function (string $sku, int $qty) use (&$stock): ?string {\n        $stock[$sku] = $qty;\n        return null;\n    },\n];\n\n$errors = 0;\nforeach (explode(\"\\n\", EVENTS) as $i => $line) {\n    [$event, $sku, $qtyText] = explode(\" \", $line);\n    $n = $i + 1;\n    if (!isset($handlers[$event])) {\n        echo \"line $n: unknown event \\\"$event\\\"\\n\";\n        $errors++;\n        continue;\n    }\n    $qty = filter_var($qtyText, FILTER_VALIDATE_INT);\n    if ($qty === false) {\n        echo \"line $n: bad quantity \\\"$qtyText\\\"\\n\";\n        $errors++;\n        continue;\n    }\n    $err = $handlers[$event]($sku, $qty);\n    if ($err !== null) {\n        echo \"line $n: $line: $err\\n\";\n        $errors++;\n    }\n}\n\nksort($stock);\nforeach ($stock as $sku => $qty) {\n    echo $sku, \" \", $qty, $qty < REORDER_POINT ? \" LOW\" : \"\", \"\\n\";\n}\nuksort($sold, fn($a, $b) => [$sold[$b], $a] <=> [$sold[$a], $b]);\n$top = [];\nforeach (array_slice($sold, 0, 2, true) as $sku => $units) {\n    $top[] = \"$sku $units\";\n}\necho \"top sellers: \", implode(\", \", $top), \"\\n\";\necho \"$errors errors\\n\";",
"deeper": "<p>Compare with Go's <code>map[string]func(string, int) error</code> and Rust's <code>HashMap&lt;&amp;str, Box&lt;dyn Fn&gt;&gt;</code>: PHP's version needs no type ceremony, but it does need <code>use (&amp;$stock)</code> so the closures share the array instead of each changing a private copy. Forgetting the <code>&amp;</code> is the bug where everything \"works\" but stock never changes.</p>\n<p><code>array_slice($sold, 0, 2, true)</code> passes <code>true</code> for preserve_keys, so the SKU keys survive slicing.</p>",
"terms": [
[
"dispatch table",
"An array mapping names to handler functions."
],
[
"preserve_keys",
"array_slice's fourth argument keeping original keys."
],
[
"reorder point",
"The stock level that triggers a reorder."
]
],
"mistakes": [
"Closures capturing $stock by value (changes vanish).",
"Dropping keys with array_slice.",
"Validating quantities with (int), which turns \"two\" into 0."
],
"recap": [
"Arrays of closures dispatch events.",
"use (&$x) to share state.",
"ksort / uksort with <=> for reports.",
"filter_var for safe parsing."
],
"mac": "<p>On your Mac, read the events from <code>events.txt</code> with <code>file('events.txt', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES)</code> and add a <code>return</code> event (customer returns add stock back).</p>",
"qs": [
{
"q": "How much OATS stock is there after recv 20, sell 8 and adjust 2?",
"w": "20 - 8 + 2.",
"a": "14"
},
{
"q": "Why do the handlers use use (&$stock) rather than use ($stock)?",
"w": "Arrays are values.",
"o": [
"So they modify the shared array instead of their own copies",
"For speed only",
"PHP requires & for arrays in closures"
],
"a": 0
},
{
"q": "What's the count for TEA after recv 6 and count 2?",
"w": "count replaces the quantity.",
"a": "2"
},
{
"q": "Why validate \"two\" with filter_var instead of (int)?",
"w": "Casting hides bad data.",
"o": [
"(int) \"two\" silently gives 0",
"filter_var is faster",
"(int) throws an error"
],
"a": 0
},
{
"q": "What does array_slice's fourth argument true do?",
"w": "preserve_keys.",
"o": [
"Keeps the original keys",
"Reverses the slice",
"Slices in place"
],
"a": 0
},
{
"q": "How is the top-sellers tie between equal units broken?",
"w": "The second key in the <=> arrays.",
"o": [
"By SKU alphabetically",
"By insertion order",
"Randomly"
],
"a": 0
}
],
"exOut": "NULL\nstring(14) \"only 5 on hand\"\n5"
}
],
"predict": [
{
"c": "<?php\n$a = [3, 1, 2];\n$b = $a;\nsort($b);\necho implode(\"\", $a), implode(\"\", $b), \"\\n\";",
"o": [
"312123",
"123123"
],
"a": "312123",
"why": "$b is a sorted copy."
},
{
"c": "<?php\n$f = array_filter([1, 2, 3, 4], fn($x) => $x % 2 === 0);\necho json_encode($f), \"\\n\";",
"o": [
"{\"1\":2,\"3\":4}",
"[2,4]"
],
"a": "{\"1\":2,\"3\":4}",
"why": "Keys are kept, so it's not a list."
},
{
"c": "<?php\n$x = 10;\n$f = fn() => $x + 1;\n$x = 20;\necho $f(), \"\\n\";",
"o": [
"11",
"21"
],
"a": "11",
"why": "Arrow functions capture by value at creation."
},
{
"c": "<?php\n$m = ['b' => 1, 'a' => 2];\n$m['c'] = 0;\necho implode(\",\", array_keys($m)), \"\\n\";",
"o": [
"b,a,c",
"a,b,c"
],
"a": "b,a,c",
"why": "Insertion order."
},
{
"c": "<?php\nfunction f(array $a): array { $a[0] = 'X'; return $a; }\n$orig = ['a', 'b'];\n$new = f($orig);\necho $orig[0], $new[0], \"\\n\";",
"o": [
"aX",
"XX"
],
"a": "aX",
"why": "Value semantics."
},
{
"c": "<?php\necho implode(\",\", array_map(null, [1, 2], ['a', 'b'])[1]), \"\\n\";",
"o": [
"2,b",
"1,a"
],
"a": "2,b",
"why": "array_map(null, ...) zips arrays."
},
{
"c": "<?php\n$counts = array_count_values(str_split(\"banana\"));\narsort($counts);\necho array_key_first($counts), \"\\n\";",
"o": [
"a",
"n"
],
"a": "a",
"why": "a appears 3 times."
},
{
"c": "<?php\nfunction g(int $n = 5, int ...$rest): int { return $n + count($rest); }\necho g(), \" \", g(1, 2, 3), \"\\n\";",
"o": [
"5 3",
"5 6"
],
"a": "5 3",
"why": "Default 5; then 1 + two extras."
},
{
"c": "<?php\n$a = [5, 3, 8];\necho max($a) - min($a), \" \", array_sum($a) / count($a), \"\\n\";",
"o": [
"5 5.3333333333333",
"5 5"
],
"a": "5 5.3333333333333",
"why": "/ gives a float."
},
{
"c": "<?php\n$stock = ['OATS' => 2];\n$stock['OATS']--;\n$stock['TEA'] = ($stock['TEA'] ?? 0) + 1;\necho json_encode($stock), \"\\n\";",
"o": [
"{\"OATS\":1,\"TEA\":1}",
"{\"OATS\":2,\"TEA\":1}"
],
"a": "{\"OATS\":1,\"TEA\":1}",
"why": "Both updated."
}
],
"bugs": [
{
"c": "<?php\n$prices = [349, 899, 120];\n$sorted = sort($prices);\necho implode(\",\", (array) $sorted), \"\\n\";",
"o": "120,349,899",
"tip": "sort() sorts in place and returns true; (array) true is [true], printed as 1. Sort, then use $prices.",
"fix": "<?php\n$prices = [349, 899, 120];\nsort($prices);\necho implode(\",\", $prices), \"\\n\";"
},
{
"c": "<?php\n$total = 0;\n$add = function (int $c) use ($total): void {\n    $total += $c;\n};\n$add(500);\n$add(250);\necho $total, \"\\n\";",
"o": "750",
"tip": "use ($total) captures a copy. Capture by reference with use (&$total).",
"fix": "<?php\n$total = 0;\n$add = function (int $c) use (&$total): void {\n    $total += $c;\n};\n$add(500);\n$add(250);\necho $total, \"\\n\";"
},
{
"c": "<?php\n$tips = [450, 0, 320, 0, 610];\n$paid = array_filter($tips);\necho $paid[1], \"\\n\";",
"o": "320",
"tip": "array_filter keeps keys, so index 1 no longer exists (warning, empty output). Renumber with array_values.",
"fix": "<?php\n$tips = [450, 0, 320, 0, 610];\n$paid = array_values(array_filter($tips));\necho $paid[1], \"\\n\";"
},
{
"c": "<?php\nfunction addFee(array $order): void\n{\n    $order['total'] += 299;\n}\n\n$order = ['total' => 1000];\naddFee($order);\necho $order['total'], \"\\n\";",
"o": "1299",
"tip": "The function changes its own copy. Return the new array (or take &$order).",
"fix": "<?php\nfunction addFee(array $order): array\n{\n    $order['total'] += 299;\n    return $order;\n}\n\n$order = ['total' => 1000];\n$order = addFee($order);\necho $order['total'], \"\\n\";"
},
{
"c": "<?php\n$stock = ['TEA' => 2, 'OATS' => 14, 'MILK' => 3];\nsort($stock);\n$lines = [];\nforeach ($stock as $sku => $qty) {\n    $lines[] = \"$sku $qty\";\n}\necho implode(\", \", $lines), \"\\n\";",
"o": "MILK 3, OATS 14, TEA 2",
"tip": "sort() discards keys (they become 0, 1, 2). Sort by key with ksort.",
"fix": "<?php\n$stock = ['TEA' => 2, 'OATS' => 14, 'MILK' => 3];\nksort($stock);\n$lines = [];\nforeach ($stock as $sku => $qty) {\n    $lines[] = \"$sku $qty\";\n}\necho implode(\", \", $lines), \"\\n\";"
},
{
"c": "<?php\n$sold = ['TEA' => 4, 'OATS' => 8, 'MILK' => 7];\nuasort($sold, fn($a, $b) => $a <=> $b);\necho array_key_first($sold), \"\\n\";",
"o": "OATS",
"tip": "$a <=> $b sorts ascending, so TEA comes first. Swap the operands for descending.",
"fix": "<?php\n$sold = ['TEA' => 4, 'OATS' => 8, 'MILK' => 7];\nuasort($sold, fn($a, $b) => $b <=> $a);\necho array_key_first($sold), \"\\n\";"
},
{
"c": "<?php\n$counts = [];\nforeach ([\"oats\", \"tea\", \"oats\"] as $w) {\n    $counts[$w] = 1;\n}\necho $counts[\"oats\"], \"\\n\";",
"o": "2",
"tip": "Each sighting overwrites the count with 1. Add to the existing value.",
"fix": "<?php\n$counts = [];\nforeach ([\"oats\", \"tea\", \"oats\"] as $w) {\n    $counts[$w] = ($counts[$w] ?? 0) + 1;\n}\necho $counts[\"oats\"], \"\\n\";"
},
{
"c": "<?php\ndeclare(strict_types=1);\n\nfunction lineTotal(int $cents, int $qty): int\n{\n    return $cents * $qty;\n}\n\n[$sku, $qty] = explode(\",\", \"OATS,3\");\necho lineTotal(349, $qty), \"\\n\";",
"o": "1047",
"tip": "explode returns strings, and strict_types rejects \"3\" for an int parameter (TypeError). Convert after validating.",
"fix": "<?php\ndeclare(strict_types=1);\n\nfunction lineTotal(int $cents, int $qty): int\n{\n    return $cents * $qty;\n}\n\n[$sku, $qtyText] = explode(\",\", \"OATS,3\");\n$qty = filter_var($qtyText, FILTER_VALIDATE_INT);\necho lineTotal(349, $qty), \"\\n\";"
}
]
});
