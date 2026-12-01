/* generated from course-src/bash/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Data wrangling with awk",
"blurb": "Treating awk as the real programming language it is: multi-line programs with functions, string functions and regex matching, validating records and reporting errors, joining files and lookup tables, working with real-world CSV (headers by name, Windows line endings, quoted fields), and formatted reports, ending with a CSV sales report.",
"lessons": [
{
"t": "awk programs and functions",
"m": 14,
"b": "<p>Beyond one-liners, awk programs are ordinary code: variables, <code>if</code>/<code>else</code>, <code>for</code>/<code>while</code> loops, and user-defined functions. Keep longer programs readable with a quoted here-doc or a separate <code>.awk</code> file:</p>\n<pre><code>awk -F, '\nfunction money(c) {                 # functions: parameters are local\n    return sprintf(\"$%d.%02d\", int(c / 100), c % 100)\n}\nBEGIN { tax_bp = 725 }\nNR &gt; 1 {\n    sub_total = $2 * $3\n    tax = int((sub_total * tax_bp + 5000) / 10000)\n    printf \"%-6s %8s\\n\", $1, money(sub_total + tax)\n}' orders.csv\n\nawk -f report.awk orders.csv       # program in a file</code></pre>\n<ul><li>awk has no <code>local</code> keyword. The convention: extra parameters, listed after some spaces, act as local variables: <code>function f(a, b,    tmp, i)</code>.</li><li>Variables are global otherwise, and uninitialised ones are <code>\"\"</code> or 0.</li><li><code>exit</code> stops reading input (the END block still runs); <code>exit 2</code> sets awk's exit status.</li><li>Arrays are passed to functions by reference; scalars by value.</li></ul>",
"ex": "#!/usr/bin/env bash\n\norders=\"sku,qty,cents,taxable\nOATS,2,349,no\nBREAD,1,599,yes\nSOAP,2,1349,yes\"\necho \"$orders\" | awk -F, '\nfunction money(c) {\n    return sprintf(\"$%d.%02d\", int(c / 100), c % 100)\n}\nfunction tax_on(cents, taxable,    t) {\n    t = 0\n    if (taxable == \"yes\") t = int((cents * 725 + 5000) / 10000)\n    return t\n}\nBEGIN { print \"receipt\" }\nNR > 1 {\n    line = $2 * $3\n    tax = tax_on(line, $4)\n    total += line + tax\n    printf \"%-6s %2d x %4d %8s tax %s\\n\", $1, $2, $3, money(line), money(tax)\n}\nEND {\n    printf \"TOTAL %s over %d lines\\n\", money(total), NR - 1\n}'\nprintf '5\\n3\\n9\\n' | awk '{ if ($1 > max) max = $1 } END { print \"max\", max }'\nprintf 'a\\nb\\nSTOP\\nc\\n' | awk '$1 == \"STOP\" { exit } { print \"read\", $1 } END { print \"end block still runs\" }'",
"task": "<p>Write an awk program (with an awk function <code>pay(minutes, deliveries, weekend)</code>) for the shifts in the starter: base pay is <code>int((minutes * 1850 + 30) / 60)</code>, or <code>int((minutes * 1850 * 3 / 2 + 30) / 60)</code> on weekends (<code>Sat</code>/<code>Sun</code>), plus 125 per delivery. Print each shift with <code>printf \"%-3s %4d min %8s\\n\"</code> and the total in END: <code>TOTAL $483.75</code>.</p>\n<pre><code>Mon  510 min  $162.25\nSat  420 min  $205.50\nSun  240 min  $116.00\nTOTAL $483.75</code></pre>",
"st": "#!/usr/bin/env bash\n\nshifts=\"Mon 510 4\nSat 420 9\nSun 240 4\"",
"ck": "assert(/function\\s+pay\\s*\\(/.test(code), \"Write an awk function pay.\");\nassert(/END/.test(code), \"Print the total in END.\");\nassert(out.replace(/\\s+$/, \"\") === \"Mon  510 min  $162.25\\nSat  420 min  $205.50\\nSun  240 min  $116.00\\nTOTAL $483.75\", \"Check the four lines.\");",
"h": "function pay(minutes, deliveries, weekend,    base) { base = weekend ? int((minutes * 1850 * 3 / 2 + 30) / 60) : int((minutes * 1850 + 30) / 60); return base + deliveries * 125 }",
"s": "#!/usr/bin/env bash\n\nshifts=\"Mon 510 4\nSat 420 9\nSun 240 4\"\necho \"$shifts\" | awk '\nfunction pay(minutes, deliveries, weekend,    base) {\n    if (weekend) base = int((minutes * 1850 * 3 / 2 + 30) / 60)\n    else base = int((minutes * 1850 + 30) / 60)\n    return base + deliveries * 125\n}\nfunction money(c) {\n    return sprintf(\"$%d.%02d\", int(c / 100), c % 100)\n}\n{\n    p = pay($2, $3, $1 == \"Sat\" || $1 == \"Sun\")\n    total += p\n    printf \"%-3s %4d min %8s\\n\", $1, $2, money(p)\n}\nEND { printf \"TOTAL %s\\n\", money(total) }'",
"deeper": "<p>Monday: 510 minutes is $157.25 base plus $5.00 for four deliveries, matching the Level 0 project. awk's numbers are double-precision floats, but because every value here is an integer number of cents below 2<sup>53</sup>, and every division goes through <code>int()</code>, the results are exact.</p>\n<p>Brian Kernighan wrote that awk was designed for \"programs that are one or two lines long\"; the function syntax came later and turned it into a language people write thousand-line reporting tools in.</p>",
"terms": [
[
"awk function",
"function name(params) { ... }, with extra parameters as locals."
],
[
"-f",
"Runs an awk program from a file."
],
[
"exit (awk)",
"Stops reading input; END still runs."
]
],
"mistakes": [
"Forgetting extra parameters for locals (globals leak between calls).",
"Division without int() for cents.",
"Huge one-line programs instead of readable multi-line ones."
],
"recap": [
"function f(a,    local) { }.",
"BEGIN, rules, END.",
"if/else, loops, return.",
"awk -f file.awk."
],
"qs": [
{
"q": "What's printed?",
"w": "int() truncates.",
"p": 1,
"c": "awk 'BEGIN { x = 7; y = 2; print int(x / y), x % y }'",
"a": "3 1"
},
{
"q": "What's printed?",
"w": "A user function.",
"p": 1,
"c": "awk 'function sq(n) { return n * n } BEGIN { print sq(9) }'",
"a": "81"
},
{
"q": "What's printed?",
"w": "t inside f is local.",
"p": 1,
"c": "awk 'function f(a,    t) { t = a * 2; return t } BEGIN { t = 5; f(1); print t }'",
"a": "5"
},
{
"q": "How do you make a local variable in an awk function?",
"w": "A convention.",
"o": [
"List it as an extra parameter after the real ones",
"Use the local keyword",
"Prefix it with an underscore"
],
"a": 0
},
{
"q": "What's printed?",
"w": "exit after line 1 was counted; END runs.",
"p": 1,
"c": "printf '1\\n2\\n3\\n' | awk '$1 == 2 { exit } { n++ } END { print n }'",
"a": "1"
},
{
"q": "Which option runs an awk program stored in a file?",
"w": "awk -f report.awk data.csv.",
"o": [
"-f",
"-p",
"-x"
],
"a": 0
}
],
"exOut": "receipt\nOATS    2 x  349    $6.98 tax $0.00\nBREAD   1 x  599    $5.99 tax $0.43\nSOAP    2 x 1349   $26.98 tax $1.96\nTOTAL $42.34 over 3 lines\nmax 9\nread a\nread b\nend block still runs"
},
{
"t": "String functions and regex in awk",
"m": 14,
"b": "<p>awk's built-in string functions:</p>\n<table><tr><th>Function</th><th>Does</th></tr>\n<tr><td><code>length(s)</code></td><td>length</td></tr><tr><td><code>substr(s, start, len)</code></td><td>substring (1-based!)</td></tr><tr><td><code>index(s, t)</code></td><td>position of t in s, or 0</td></tr><tr><td><code>split(s, arr, sep)</code></td><td>split into arr (1-based), returns count; sep can be a regex</td></tr><tr><td><code>sub(re, repl, target)</code></td><td>replace first match (in $0 by default)</td></tr><tr><td><code>gsub(re, repl, target)</code></td><td>replace all; returns the number replaced</td></tr><tr><td><code>match(s, re)</code></td><td>sets <code>RSTART</code> and <code>RLENGTH</code></td></tr><tr><td><code>sprintf(fmt, ...)</code></td><td>formatted string</td></tr><tr><td><code>toupper</code>, <code>tolower</code></td><td>case</td></tr></table>\n<pre><code>$3 ~ /^[0-9]+$/                 # regex match on a field\n$1 !~ /^#/                      # doesn't match\nif (match($0, /ord-[0-9]+/)) id = substr($0, RSTART, RLENGTH)\ngsub(/,/, \"\", amount)           # strip thousands separators\ns = s sep $1; sep = \", \"         # join with separators (concatenation is juxtaposition)</code></pre>\n<ul><li>In <code>sub</code>/<code>gsub</code> replacements, <code>&amp;</code> means \"the matched text\"; write <code>\\\\&amp;</code> for a literal ampersand.</li><li>Regex in awk is POSIX extended (like <code>grep -E</code>): no <code>\\d</code>, and <code>{n}</code> intervals work in modern awks.</li><li>Strings compare as strings and numbers as numbers; a field that looks numeric compares numerically. Force one or the other with <code>x \"\"</code> (string) or <code>x + 0</code> (number).</li></ul>",
"ex": "#!/usr/bin/env bash\n\nawk 'BEGIN {\n    s = \"SKU-1042 rolled oats\"\n    print length(s), substr(s, 5, 4), index(s, \"oats\")\n    n = split(\"2026-11-30\", d, \"-\")\n    print n, d[1], d[3]\n    t = s\n    sub(/oats/, \"OATS\", t)\n    print t\n    amount = \"1,234,567\"\n    c = gsub(/,/, \"\", amount)\n    print amount, c \" commas removed\"\n    if (match(\"ref ord-1007 paid\", /ord-[0-9]+/)) print substr(\"ref ord-1007 paid\", RSTART, RLENGTH), RSTART, RLENGTH\n    x = \"fish\"\n    gsub(/fish/, \"& and chips\", x)\n    print x\n    print (\"10\" < \"9\"), (10 < 9), (\"10\" + 0 < \"9\" + 0)\n}'\nprintf 'OATS 3\\nTEA x\\n#note 1\\nRICE 12\\n' | awk '$1 !~ /^#/ && $2 ~ /^[0-9]+$/ { out = out sep $1; sep = \", \" } END { print out }'",
"task": "<p>The starter's free-text delivery notes each mention an order id like <code>ord-1042</code> and an amount like <code>$12.50</code>. With awk, for each note print <code>ord-1042 1250</code> (use <code>match</code> with <code>RSTART</code>/<code>RLENGTH</code> for each, then convert the amount to cents by removing <code>$</code> and <code>.</code> with <code>gsub</code>); notes missing either print <code>skip: line N</code>. Finish with <code>total 3125</code>.</p>",
"st": "#!/usr/bin/env bash\n\nnotes=\"Delivered ord-1042, tip \\$12.50 cash\nLeft at door, no tip recorded\nord-1077 card tip \\$8.75\nTip \\$10.00 for ord-1090, thanks!\"",
"ck": "assert(/match\\(/.test(code) && /RSTART/.test(code) && /RLENGTH/.test(code), \"Use match with RSTART and RLENGTH.\");\nassert(/gsub\\(/.test(code), \"Convert with gsub.\");\nassert(out.trim() === \"ord-1042 1250\\nskip: line 2\\nord-1077 875\\nord-1090 1000\\ntotal 3125\", \"Check the five lines.\");",
"h": "if (!match($0, /ord-[0-9]+/)) { print \"skip: line \" NR; next } id = substr($0, RSTART, RLENGTH)",
"s": "#!/usr/bin/env bash\n\nnotes=\"Delivered ord-1042, tip \\$12.50 cash\nLeft at door, no tip recorded\nord-1077 card tip \\$8.75\nTip \\$10.00 for ord-1090, thanks!\"\necho \"$notes\" | awk '\n{\n    if (!match($0, /ord-[0-9]+/)) { print \"skip: line \" NR; next }\n    id = substr($0, RSTART, RLENGTH)\n    if (!match($0, /\\$[0-9]+\\.[0-9][0-9]/)) { print \"skip: line \" NR; next }\n    amount = substr($0, RSTART, RLENGTH)\n    gsub(/[$.]/, \"\", amount)\n    cents = amount + 0\n    total += cents\n    print id, cents\n}\nEND { print \"total\", total }'",
"deeper": "<p>Inside the double-quoted shell string, <code>\\$12.50</code> keeps the shell from expanding <code>$1</code>; inside the single-quoted awk program, <code>\\$</code> in the regex matches a literal dollar sign. Two languages, two escaping rules, in one line: this is why awk programs always go in single quotes.</p>\n<p><code>[0-9][0-9]</code> is used instead of <code>[0-9]{2}</code> because some older awks (including versions shipped on older Macs) don't support interval expressions; spelling it out works everywhere.</p>",
"terms": [
[
"~ / !~",
"Regex match / non-match operators."
],
[
"match",
"Finds a regex, setting RSTART and RLENGTH."
],
[
"sub / gsub",
"Replace the first / every match."
],
[
"RSTART / RLENGTH",
"Position and length of the last match()."
]
],
"mistakes": [
"0-based thinking with substr (it's 1-based).",
"Comparing numeric-looking strings when you meant numbers.",
"Forgetting & is special in replacements."
],
"recap": [
"length, substr, index, split.",
"~, match, RSTART, RLENGTH.",
"sub, gsub, sprintf.",
"Concatenate by writing values side by side."
],
"qs": [
{
"q": "What's printed?",
"w": "1-based start.",
"p": 1,
"c": "awk 'BEGIN { print substr(\"hello\", 2, 3) }'",
"a": "ell"
},
{
"q": "What's printed?",
"w": "gsub returns the count.",
"p": 1,
"c": "awk 'BEGIN { s = \"a-b-c\"; n = gsub(/-/, \"+\", s); print s, n }'",
"a": "a+b+c 2"
},
{
"q": "What's printed?",
"w": "The first run of digits.",
"p": 1,
"c": "echo \"x12y345\" | awk '{ match($0, /[0-9]+/); print RSTART, RLENGTH }'",
"a": "2 2"
},
{
"q": "Which operator tests a field against a regex?",
"w": "$2 ~ /^[0-9]+$/.",
"o": [
"~",
"==",
"=~"
],
"a": 0
},
{
"q": "What's printed?",
"w": "& is the matched text.",
"p": 1,
"c": "awk 'BEGIN { x = \"cat\"; sub(/cat/, \"[&]\", x); print x }'",
"a": "[cat]"
},
{
"q": "Is awk's substr 0-based or 1-based?",
"w": "substr(s, 1, n) is the start.",
"o": [
"1-based",
"0-based"
],
"a": 0
}
],
"exOut": "20 1042 17\n3 2026 30\nSKU-1042 rolled OATS\n1234567 2 commas removed\nord-1007 5 8\nfish and chips\n1 0 0\nOATS, RICE"
},
{
"t": "Validating records and reporting errors",
"m": 14,
"b": "<p>Real data is messy. A robust awk program validates every record, reports problems with their line numbers on <strong>stderr</strong>, keeps going, and exits with a status that tells the caller whether anything was rejected:</p>\n<pre><code>awk -F, '\nNR == 1 { next }                                  # header\nNF != 4 { err(\"expected 4 fields, got \" NF); next }\n$1 !~ /^ord-[0-9]+$/ { err(\"bad id \\\"\" $1 \"\\\"\"); next }\n$3 !~ /^[0-9]+$/ || $3 &lt; 1 { err(\"bad quantity \\\"\" $3 \"\\\"\"); next }\n{ total += $3 * $4 }\nfunction err(msg) { printf \"line %d: %s\\n\", NR, msg &gt; \"/dev/stderr\"; bad++ }\nEND { print \"total\", total; exit bad &gt; 0 }\n' orders.csv</code></pre>\n<ul><li><code>print ... &gt; \"/dev/stderr\"</code> writes to stderr in all modern awks (macOS and Linux).</li><li>Order rules from the most basic check (field count) to the most specific; each failure does <code>next</code>.</li><li><code>exit bad &gt; 0</code> makes awk's status 1 when anything was rejected, so the shell can react: <code>if ! awk ...; then</code>.</li><li>Separate concerns: validation produces clean records; a second stage aggregates them. Then each stage is easy to test.</li></ul>",
"ex": "#!/usr/bin/env bash\n\ndata=\"id,sku,qty,cents\nord-1,OATS,2,349\nord-2,TEA,two,450\nORD-3,RICE,1,899\nord-4,MILK,0,389\nord-5,SOAP,1\nord-6,BREAD,1,599\"\necho \"$data\" | awk -F, '\nfunction err(msg) { printf \"line %d: %s\\n\", NR, msg > \"/dev/stderr\"; bad++ }\nNR == 1 { next }\nNF != 4 { err(\"expected 4 fields, got \" NF); next }\n$1 !~ /^ord-[0-9]+$/ { err(\"bad id \\\"\" $1 \"\\\"\"); next }\n$3 !~ /^[0-9]+$/ { err(\"bad quantity \\\"\" $3 \"\\\"\"); next }\n$3 < 1 { err(\"quantity must be at least 1\"); next }\n{ good++; total += $3 * $4 }\nEND {\n    printf \"%d good, %d rejected, total %d\\n\", good, bad, total\n    exit bad > 0\n}' 2>&1\necho \"awk status: ${PIPESTATUS[1]}\"",
"task": "<p>Validate the driver sign-up CSV in the starter with awk (header skipped): exactly 3 fields; a name matching <code>/^[A-Z][a-z]+$/</code>; a 5-digit ZIP; an age (third field) that's a whole number from 18 to 99. Print rejections to stderr as <code>line N: message</code> with the messages shown, print accepted names to stdout, and exit 1 if anything was rejected. Send stdout and stderr to two temp files (<code>&gt; \"$ok\" 2&gt; \"$errors\"</code>), save the status, then print the accepted list, the rejections and <code>status 1</code>.</p>\n<pre><code>Ana accepted\nCy accepted\nline 3: bad zip \"9370\"\nline 4: age must be 18-99\nline 5: bad name \"ben\"\nline 7: expected 3 fields, got 2\nstatus 1</code></pre>",
"st": "#!/usr/bin/env bash\n\nsignups=\"name,zip,age\nAna,93701,29\nDee,9370,31\nEve,93702,17\nben,93703,40\nCy,93704,52\nFay,93705\"",
"ck": "assert(/\\/dev\\/stderr/.test(code), \"Print rejections to /dev/stderr.\");\nassert(/exit/.test(code), \"Exit with a failure status when anything is rejected.\");\nassert(/2>\\s*\"\\$\\w+\"/.test(code), \"Capture stderr in a file with 2> \\\"$file\\\".\");\nassert(out.trim() === \"Ana accepted\\nCy accepted\\nline 3: bad zip \\\"9370\\\"\\nline 4: age must be 18-99\\nline 5: bad name \\\"ben\\\"\\nline 7: expected 3 fields, got 2\\nstatus 1\", \"Check the output.\");",
"h": "echo \"$signups\" | awk -F, '...' > \"$ok\" 2> \"$errors\"; status=$?",
"s": "#!/usr/bin/env bash\n\nsignups=\"name,zip,age\nAna,93701,29\nDee,9370,31\nEve,93702,17\nben,93703,40\nCy,93704,52\nFay,93705\"\nok=$(mktemp)\nerrors=$(mktemp)\ntrap 'rm -f \"$ok\" \"$errors\"' EXIT\necho \"$signups\" | awk -F, '\nfunction err(msg) { printf \"line %d: %s\\n\", NR, msg > \"/dev/stderr\"; bad++ }\nNR == 1 { next }\nNF != 3 { err(\"expected 3 fields, got \" NF); next }\n$1 !~ /^[A-Z][a-z]+$/ { err(\"bad name \\\"\" $1 \"\\\"\"); next }\n$2 !~ /^[0-9][0-9][0-9][0-9][0-9]$/ { err(\"bad zip \\\"\" $2 \"\\\"\"); next }\n$3 !~ /^[0-9]+$/ || $3 < 18 || $3 > 99 { err(\"age must be 18-99\"); next }\n{ print $1 \" accepted\" }\nEND { exit bad > 0 }' > \"$ok\" 2> \"$errors\"\nstatus=$?\ncat \"$ok\" \"$errors\"\necho \"status $status\"",
"deeper": "<p>Why two files instead of <code>2&gt;&amp;1</code>? When stdout goes to a pipe or file, awk buffers it, while stderr is written immediately; merged into one stream, the rejections and accepted lines can come out in a different order on different systems. Keeping the streams separate makes the order deterministic, and it's how real pipelines keep data and diagnostics apart.</p>\n<p>The example's <code>${PIPESTATUS[1]}</code> is the exit status of the second command in the last pipeline (index 0 is <code>echo</code>); Level 5's <code>pipefail</code> builds on the same idea. Its output is safe to merge because awk writes stdout only in END, after all the errors.</p>",
"terms": [
[
"validation stage",
"A step that turns raw input into clean records or errors."
],
[
"/dev/stderr",
"A path for writing to standard error."
],
[
"PIPESTATUS",
"Array of exit statuses of the last pipeline's commands."
]
],
"mistakes": [
"Errors printed to stdout and mixed into data.",
"Stopping at the first bad record without reporting the rest.",
"Success status even when records were rejected."
],
"recap": [
"Check field count, then format, then ranges.",
"err() to /dev/stderr with NR.",
"next after each rejection.",
"exit bad > 0."
],
"qs": [
{
"q": "What's printed?",
"w": "stderr was discarded.",
"p": 1,
"c": "printf 'a\\n' | awk '{ print \"oops\" > \"/dev/stderr\" }' 2>/dev/null; echo done",
"a": "done"
},
{
"q": "What's printed?",
"w": "awk's exit status.",
"p": 1,
"c": "echo x | awk '{ exit 3 }'; echo $?",
"a": "3"
},
{
"q": "What's printed?",
"w": "The middle command's status.",
"p": 1,
"c": "true | false | true; echo \"${PIPESTATUS[1]}\"",
"a": "1"
},
{
"q": "Why validate the field count before anything else?",
"w": "Most basic check first.",
"o": [
"Later checks on missing fields would give misleading messages",
"awk can't read short lines",
"It's faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Only one field.",
"p": 1,
"c": "printf 'x,1\\ny\\n' | awk -F, 'NF != 2 { print \"line \" NR \" bad\" }'",
"a": "line 2 bad"
},
{
"q": "What does exit bad > 0 do in an END block?",
"w": "A comparison as the status.",
"o": [
"Exits with status 1 if anything was rejected, 0 otherwise",
"Exits only when bad is negative",
"Prints the number of bad lines"
],
"a": 0
}
],
"exOut": "line 3: bad quantity \"two\"\nline 4: bad id \"ORD-3\"\nline 5: quantity must be at least 1\nline 6: expected 4 fields, got 3\n2 good, 4 rejected, total 1297\nawk status: 1"
},
{
"t": "Joining files and lookup tables",
"m": 14,
"b": "<p>Reports often combine data: orders with a price list, deliveries with driver names. awk's classic join pattern loads the first file into an array, then processes the second:</p>\n<pre><code>awk -F, '\nNR == FNR { price[$1] = $2; next }          # file 1: sku,cents\n($1 in price) { print $1, $2 * price[$1]; next }\n{ print \"unknown sku \" $1 &gt; \"/dev/stderr\" }\n' prices.csv orders.csv</code></pre>\n<ul><li><code>FILENAME</code> holds the current file's name; <code>FNR</code> is the line number within it.</li><li>For a small lookup that's naturally in the script, build it in BEGIN or pass it with <code>-v</code> and <code>split</code>: <code>-v rates=\"east=299,west=499\"</code>.</li><li>The shell's <code>join</code> command does the same for files sorted on the key, but awk doesn't need sorting and handles missing keys more flexibly.</li><li>Process substitution lets you join command output: <code>awk '...' &lt;(make_prices) &lt;(make_orders)</code>.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nprices=\"OATS,349\nTEA,450\nRICE,899\"\norders=\"OATS,2\nCOFFEE,1\nRICE,1\nTEA,3\"\nawk -F, '\nNR == FNR { price[$1] = $2; next }\n($1 in price) { line = $2 * price[$1]; total += line; printf \"%-5s %d x %d = %d\\n\", $1, $2, price[$1], line; next }\n{ printf \"%s: unknown sku %s\\n\", FILENAME == \"-\" ? \"stdin\" : \"orders\", $1 }\nEND { print \"total\", total }\n' <(echo \"$prices\") <(echo \"$orders\") | sed 's|/dev/fd/[0-9]*|orders|'\nawk -v rates=\"east=299,west=499,north=399\" '\nBEGIN {\n    n = split(rates, pairs, \",\")\n    for (i = 1; i <= n; i++) { split(pairs[i], kv, \"=\"); fee[kv[1]] = kv[2] }\n}\n{ print $1, ($1 in fee) ? fee[$1] : \"no rate\" }' <<< $'west\\nsouth\\neast'",
"task": "<p>Join the deliveries (<code>driver_id,zone,tip</code>) with the drivers file (<code>id,name</code>) using <code>NR == FNR</code> and process substitution, and print each delivery as <code>Ana east 450</code>; deliveries for an unknown driver print <code>unknown driver d9</code>. Then print each driver's total tips sorted by name (pipe a second awk's output to <code>sort</code>): <code>Ana 1325</code>, <code>Ben 300</code>.</p>\n<pre><code>Ana east 450\nBen west 300\nunknown driver d9\nAna east 875\nAna 1325\nBen 300</code></pre>",
"st": "#!/usr/bin/env bash\n\ndrivers=\"d1,Ana\nd2,Ben\nd3,Cy\"\ndeliveries=\"d1,east,450\nd2,west,300\nd9,north,610\nd1,east,875\"",
"ck": "assert(/NR\\s*==\\s*FNR/.test(code), \"Load the drivers with NR == FNR.\");\nassert(/<\\(/.test(code), \"Use process substitution for the inputs.\");\nassert(out.trim() === \"Ana east 450\\nBen west 300\\nunknown driver d9\\nAna east 875\\nAna 1325\\nBen 300\", \"Check the output.\");",
"h": "awk -F, 'NR == FNR { name[$1] = $2; next } ($1 in name) { print name[$1], $3 }' <(echo \"$drivers\") <(echo \"$deliveries\") | awk '{ s[$1] += $2 } END { for (d in s) print d, s[d] }' | sort",
"s": "#!/usr/bin/env bash\n\ndrivers=\"d1,Ana\nd2,Ben\nd3,Cy\"\ndeliveries=\"d1,east,450\nd2,west,300\nd9,north,610\nd1,east,875\"\nawk -F, '\nNR == FNR { name[$1] = $2; next }\n($1 in name) { print name[$1], $2, $3; next }\n{ print \"unknown driver \" $1 }\n' <(echo \"$drivers\") <(echo \"$deliveries\")\nawk -F, '\nNR == FNR { name[$1] = $2; next }\n($1 in name) { tips[name[$1]] += $3 }\nEND { for (d in tips) print d, tips[d] }\n' <(echo \"$drivers\") <(echo \"$deliveries\") | sort",
"deeper": "<p>This is a <strong>hash join</strong>, the same algorithm databases use for joining a small table to a big one: build a hash table from the small side, stream the big side past it. The SQL equivalent is <code>SELECT d.name, x.zone, x.tip FROM deliveries x LEFT JOIN drivers d ON d.id = x.driver_id</code>.</p>\n<p>Cy has no deliveries and doesn't appear in the totals, an inner-join result. To list every driver including zeros, loop over <code>name</code> in END instead of <code>tips</code>.</p>",
"terms": [
[
"hash join",
"Joining by loading one side into a lookup table."
],
[
"NR == FNR",
"True while awk reads its first file."
],
[
"FILENAME",
"The name of the file awk is reading."
],
[
"lookup table",
"An array mapping keys to values."
]
],
"mistakes": [
"Testing membership with arr[k] != \"\" (creates keys).",
"Swapping file order (the lookup file must come first).",
"Assuming every key exists."
],
"recap": [
"NR == FNR { load; next }.",
"(key in arr) to test.",
"v plus split for small tables.",
"<(cmd) for command output as files."
],
"qs": [
{
"q": "What's printed?",
"w": "Lines of the second input whose key is in the first.",
"p": 1,
"c": "awk 'NR == FNR { a[$1]; next } ($1 in a)' <(printf 'x\\ny\\n') <(printf 'y\\nz\\n')",
"a": "y"
},
{
"q": "What's printed?",
"w": "NR counts across all files.",
"p": 1,
"c": "awk 'END { print NR }' <(printf 'a\\nb\\n') <(printf 'c\\n')",
"a": "3"
},
{
"q": "Which file must come first in the NR == FNR join?",
"w": "It's loaded before the second is streamed.",
"o": [
"The lookup table",
"The larger file",
"Either"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Splitting a -v table.",
"p": 1,
"c": "awk -v list=\"a:1,b:2\" 'BEGIN { split(list, p, \",\"); split(p[2], kv, \":\"); print kv[1] kv[2] }'",
"a": "b2"
},
{
"q": "What happens with arr[k] when k isn't a key?",
"w": "Use (k in arr) to test.",
"o": [
"awk creates the key with an empty value",
"awk raises an error",
"Nothing"
],
"a": 0
},
{
"q": "What is this join pattern called in database terms?",
"w": "Build a table, stream the other side.",
"o": [
"A hash join",
"A merge join",
"A cross join"
],
"a": 0
}
],
"exOut": "OATS  2 x 349 = 698\norders: unknown sku COFFEE\nRICE  1 x 899 = 899\nTEA   3 x 450 = 1350\ntotal 2947\nwest 499\nsouth no rate\neast 299"
},
{
"t": "Real-world CSV",
"m": 14,
"b": "<p>CSV from spreadsheets and other systems brings complications that a plain <code>-F,</code> doesn't handle:</p>\n<ul><li><strong>Columns by name, not number</strong>: read the header into an array so the program survives reordered columns.</li><li><strong>Windows line endings</strong>: strip <code>\\r</code> with <code>sub(/\\r$/, \"\")</code> before splitting.</li><li><strong>Quoted fields</strong>: <code>\"Oats, rolled\",349</code> has a comma inside quotes. POSIX awk has no CSV mode; either use a proper tool (<code>mlr</code>/Miller, <code>csvkit</code>, Python), or parse fields with a small function.</li><li><strong>Byte order marks</strong> at the start of Excel exports, and blank lines at the end.</li></ul>\n<pre><code>NR == 1 { sub(/\\r$/, \"\"); for (i = 1; i &lt;= NF; i++) col[$i] = i; next }\n{ sub(/\\r$/, \"\"); qty = $(col[\"qty\"]) }          # $(expression) selects a field by number</code></pre>\n<p>A minimal quoted-CSV splitter in portable awk walks the line character by character, tracking whether it's inside quotes (the example's <code>csv_split</code>). It handles commas and doubled quotes inside quoted fields, which covers most spreadsheet exports.</p>",
"ex": "#!/usr/bin/env bash\n\ncsv=$(printf 'sku,name,qty\\r\\nOATS,\"Oats, rolled\",2\\r\\nTEA,\"Tea \"\"green\"\"\",1\\r\\nRICE,Rice,3\\r\\n')\necho \"$csv\" | awk '\nfunction csv_split(line, out,    n, i, c, field, inq) {\n    n = 0; field = \"\"; inq = 0\n    for (i = 1; i <= length(line); i++) {\n        c = substr(line, i, 1)\n        if (inq) {\n            if (c == \"\\\"\") {\n                if (substr(line, i + 1, 1) == \"\\\"\") { field = field \"\\\"\"; i++ }\n                else inq = 0\n            } else field = field c\n        } else if (c == \"\\\"\") inq = 1\n        else if (c == \",\") { out[++n] = field; field = \"\" }\n        else field = field c\n    }\n    out[++n] = field\n    return n\n}\n{ sub(/\\r$/, \"\") }\nNR == 1 { n = csv_split($0, h); for (i = 1; i <= n; i++) col[h[i]] = i; next }\n{\n    n = csv_split($0, f)\n    printf \"%d fields: sku=%s name=[%s] qty=%s\\n\", n, f[col[\"sku\"]], f[col[\"name\"]], f[col[\"qty\"]]\n}'\necho \"naive -F, sees $(echo \"$csv\" | sed -n 2p | awk -F, '{ print NF }') fields on line 2\"\nprintf 'qty,sku\\n2,OATS\\n' | awk -F, 'NR == 1 { for (i = 1; i <= NF; i++) col[$i] = i; next } { print $(col[\"sku\"]), $(col[\"qty\"]) }'",
"task": "<p>The starter's export has columns in an unexpected order, Windows line endings and a trailing blank line. With awk: strip <code>\\r</code>, map the header to column numbers, skip blank lines, and print <code>sku qty cents</code> for each row using the column map (not fixed numbers), then <code>total 3153</code> (qty × cents summed). No field contains a quoted comma, so <code>-F,</code> is fine here.</p>\n<pre><code>OATS 2 349\nRICE 1 899\nMILK 4 389\ntotal 3153</code></pre>",
"st": "#!/usr/bin/env bash\n\nexport=$(printf 'cents,store,qty,sku\\r\\n349,east,2,OATS\\r\\n899,west,1,RICE\\r\\n389,east,4,MILK\\r\\n\\r\\n')",
"ck": "assert(/sub\\(\\s*\\/\\\\r\\$\\//.test(code), \"Strip carriage returns with sub(/\\\\r$/, \\\"\\\").\");\nassert(/col\\[/.test(code) && /\\$\\(col\\[/.test(code), \"Map the header and select fields with $(col[...]).\");\nassert(out.trim() === \"OATS 2 349\\nRICE 1 899\\nMILK 4 389\\ntotal 3153\", \"Check the four lines.\");",
"h": "NR == 1 { for (i = 1; i <= NF; i++) col[$i] = i; next } $0 == \"\" { next }",
"s": "#!/usr/bin/env bash\n\nexport=$(printf 'cents,store,qty,sku\\r\\n349,east,2,OATS\\r\\n899,west,1,RICE\\r\\n389,east,4,MILK\\r\\n\\r\\n')\necho \"$export\" | awk -F, '\n{ sub(/\\r$/, \"\") }\nNR == 1 { for (i = 1; i <= NF; i++) col[$i] = i; next }\n$0 == \"\" { next }\n{\n    qty = $(col[\"qty\"]); cents = $(col[\"cents\"])\n    print $(col[\"sku\"]), qty, cents\n    total += qty * cents\n}\nEND { print \"total\", total }'",
"deeper": "<p>Mapping columns by name is what made this work: the export put <code>cents</code> first and <code>sku</code> last, and a program written for <code>sku,qty,cents</code> with fixed field numbers would have silently multiplied the wrong columns.</p>\n<p>Modifying <code>$0</code> with <code>sub</code> makes awk re-split the fields, so the <code>\\r</code> is gone from the last field too. For serious CSV work, Miller (<code>brew install miller</code>) understands quoting, headers and many formats: <code>mlr --icsv --opprint sort -nr qty orders.csv</code>.</p>",
"terms": [
[
"column map",
"An array from header names to field numbers."
],
[
"$(expr)",
"Selects the field whose number is expr."
],
[
"quoted CSV",
"Fields wrapped in quotes, allowing commas and quotes inside."
],
[
"Miller (mlr)",
"A command-line tool for CSV, TSV and JSON."
]
],
"mistakes": [
"Hard-coded column numbers.",
"Forgetting \\r on Windows exports.",
"F, on files with quoted commas."
],
"recap": [
"Header → col[\"name\"] = i.",
"sub(/\\r$/, \"\") first.",
"Skip blank lines.",
"Real CSV tools for quoted data."
],
"qs": [
{
"q": "What's printed?",
"w": "Column a is field 2.",
"p": 1,
"c": "printf 'b,a\\n2,1\\n' | awk -F, 'NR == 1 { for (i = 1; i <= NF; i++) c[$i] = i; next } { print $(c[\"a\"]) }'",
"a": "1"
},
{
"q": "What's printed?",
"w": "The \\r is part of the last field.",
"p": 1,
"c": "printf 'x,y\\r\\n' | awk -F, '{ print length($2) }'",
"a": "2"
},
{
"q": "What's printed?",
"w": "Stripped, and the fields re-split.",
"p": 1,
"c": "printf 'x,y\\r\\n' | awk -F, '{ sub(/\\r$/, \"\"); print length($2) }'",
"a": "1"
},
{
"q": "Why can't plain -F, parse \"Oats, rolled\",349?",
"w": "Quoted CSV needs a real parser.",
"o": [
"The comma inside the quotes is treated as a separator",
"awk can't read quotes",
"-F only accepts single letters"
],
"a": 0
},
{
"q": "What does $(col[\"qty\"]) do?",
"w": "Fields by computed number.",
"o": [
"Selects the field whose number is stored in col[\"qty\"]",
"Runs a command named col",
"Creates a column"
],
"a": 0
},
{
"q": "Which tool is a dedicated command-line CSV processor?",
"w": "brew install miller.",
"o": [
"Miller (mlr)",
"tr",
"comm"
],
"a": 0
}
],
"exOut": "3 fields: sku=OATS name=[Oats, rolled] qty=2\n3 fields: sku=TEA name=[Tea \"green\"] qty=1\n3 fields: sku=RICE name=[Rice] qty=3\nnaive -F, sees 4 fields on line 2\nOATS 2"
},
{
"t": "Formatted reports",
"m": 12,
"b": "<p>A report's value is in its presentation: aligned columns, totals, percentages and clear headings. awk's <code>printf</code> handles it:</p>\n<pre><code>printf \"%-10s %8s %6s\\n\", \"store\", \"revenue\", \"share\"\nprintf \"%-10s %8s %5d%%\\n\", store, money(rev), int((rev * 100 + total / 2) / total)\nprintf \"%s\\n\", sep                 # a separator built in BEGIN</code></pre>\n<ul><li>Two passes: totals must be known before percentages, so collect in the main rules and print everything in END.</li><li>Sort inside awk by building a \"sort key\" output and piping to <code>sort</code>, then format in a second awk; or keep the order of a known key list.</li><li>Integer percentages, rounded half up: <code>int((part * 100 + total / 2) / total)</code>. Shares may then not add to exactly 100; say so or show one decimal.</li><li>Build repeated characters with a loop: <code>for (i = 0; i &lt; 30; i++) line = line \"-\"</code>.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nsales=\"east,1250\nwest,875\neast,2010\nnorth,610\nwest,300\"\necho \"$sales\" | awk -F, '\nfunction money(c) { return sprintf(\"$%d.%02d\", int(c / 100), c % 100) }\nBEGIN { for (i = 0; i < 26; i++) line = line \"-\" }\n{ rev[$1] += $2; n[$1]++; total += $2 }\nEND {\n    printf \"%-6s %6s %9s %6s\\n\", \"zone\", \"orders\", \"revenue\", \"share\"\n    print line\n    split(\"east north west\", order, \" \")\n    for (i = 1; i <= 3; i++) {\n        z = order[i]\n        printf \"%-6s %6d %9s %5d%%\\n\", z, n[z], money(rev[z]), int((rev[z] * 100 + total / 2) / total)\n    }\n    print line\n    printf \"%-6s %6d %9s\\n\", \"total\", NR, money(total)\n}'",
"task": "<p>Produce the report below from the starter's tips (<code>driver,tip</code>): drivers sorted by total tips descending (use awk to total, <code>sort -k2,2nr</code>, then a second awk to format), each with their number of tips, total and integer share of all tips (rounded half up); a dashed line of 28 characters; and the total row.</p>\n<pre><code>driver  tips     total share\n----------------------------\nAna        3    $25.70   59%\nBen        2    $11.75   27%\nCy         1     $6.10   14%\n----------------------------\nall        6    $43.55</code></pre>",
"st": "#!/usr/bin/env bash\n\ntips=\"Ana,450\nBen,300\nAna,875\nCy,610\nAna,1245\nBen,875\"",
"ck": "assert(/sort -k2,2nr/.test(code), \"Sort the totals with sort -k2,2nr.\");\nassert((code.match(/awk/g) || []).length >= 2, \"Use one awk to total and another to format.\");\nassert(out.replace(/\\s+$/, \"\") === \"driver  tips     total share\\n----------------------------\\nAna        3    $25.70   59%\\nBen        2    $11.75   27%\\nCy         1     $6.10   14%\\n----------------------------\\nall        6    $43.55\", \"Check the report's alignment.\");",
"h": "echo \"$tips\" | awk -F, '{ s[$1] += $2; n[$1]++ } END { for (d in s) print d, s[d], n[d] }' | sort -k2,2nr | awk '...'",
"s": "#!/usr/bin/env bash\n\ntips=\"Ana,450\nBen,300\nAna,875\nCy,610\nAna,1245\nBen,875\"\necho \"$tips\" | awk -F, '{ s[$1] += $2; n[$1]++ } END { for (d in s) print d, s[d], n[d] }' \\\n    | sort -k2,2nr \\\n    | awk '\nfunction money(c) { return sprintf(\"$%d.%02d\", int(c / 100), c % 100) }\nBEGIN { for (i = 0; i < 28; i++) line = line \"-\" }\n{ name[NR] = $1; total[NR] = $2; count[NR] = $3; all += $2; tips += $3 }\nEND {\n    printf \"%-6s %5s %9s %5s\\n\", \"driver\", \"tips\", \"total\", \"share\"\n    print line\n    for (i = 1; i <= NR; i++)\n        printf \"%-6s %5d %9s %4d%%\\n\", name[i], count[i], money(total[i]), int((total[i] * 100 + all / 2) / all)\n    print line\n    printf \"%-6s %5d %9s\\n\", \"all\", tips, money(all)\n}'",
"deeper": "<p>Here the shares happen to add to 100% (59 + 27 + 14), but they don't have to: each is rounded on its own, so three equal parts come out as 33 + 33 + 33 = 99. Financial reports handle this with the \"largest remainder\" method, giving the leftover point to the share with the biggest fractional part; for an operations report, a note or one decimal place is usually enough.</p>\n<p>Splitting the work (aggregate → sort → format) keeps each awk program tiny and each step testable, the same staged-pipeline design as Level 2's project.</p>",
"terms": [
[
"two-pass report",
"Collecting data first, printing in END once totals are known."
],
[
"share",
"A part as a percentage of the total."
],
[
"largest remainder method",
"Rounding shares so they add to exactly 100%."
]
],
"mistakes": [
"Percentages computed before the total is known.",
"%d on a float share (truncates instead of rounding).",
"Columns misaligned because widths don't match the header."
],
"recap": [
"printf with fixed widths for header and rows.",
"Collect, then print in END.",
"Integer half-up percentages.",
"Aggregate | sort | format."
],
"qs": [
{
"q": "What's printed?",
"w": "Left then right aligned.",
"p": 1,
"c": "awk 'BEGIN { printf \"[%-4s][%4s]\\n\", \"ab\", \"cd\" }'",
"a": "[ab  ][  cd]"
},
{
"q": "What's printed?",
"w": "33.33 rounds to 33.",
"p": 1,
"c": "awk 'BEGIN { part = 1; total = 3; print int((part * 100 + total / 2) / total) }'",
"a": "33"
},
{
"q": "What's printed?",
"w": "%% is a literal percent sign.",
"p": 1,
"c": "awk 'BEGIN { printf \"%d%%\\n\", 50 }'",
"a": "50%"
},
{
"q": "Why are percentages printed in the END block?",
"w": "Two passes over the data.",
"o": [
"The total is only known after all lines have been read",
"printf only works in END",
"To sort them"
],
"a": 0
},
{
"q": "Three equal shares each round to 33%, adding to 99%. Why?",
"w": "Rounding error accumulates.",
"o": [
"Each share is rounded separately",
"awk arithmetic is wrong",
"One driver was skipped"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Repeated characters.",
"p": 1,
"c": "awk 'BEGIN { for (i = 0; i < 5; i++) s = s \"=\"; print s }'",
"a": "====="
}
],
"exOut": "zone   orders   revenue  share\n--------------------------\neast        2    $32.60    65%\nnorth       1     $6.10    12%\nwest        2    $11.75    23%\n--------------------------\ntotal       5    $50.45"
},
{
"t": "Level project: a CSV sales report",
"m": 40,
"project": true,
"b": "<p>The day's-orders report from the Rust, Go and PHP courses, as a bash script built on awk. Requirements:</p>\n<ul><li>Write the starter's CSV to a temp file (<code>mktemp</code>, with <code>trap</code> cleanup).</li><li>A validation awk program: map columns by header name; strip <code>\\r</code>; reject bad rows to stderr as <code>line N: message</code>: id must match <code>ORD-</code> plus four digits (<code>bad id \"ORD-77\"</code>), numbers must be digits (<code>bad number \"x\"</code>), qty must be at least 1 (<code>quantity must be at least 1</code>). It writes clean records <code>id hour store total</code> to a second temp file, where total is qty × cents minus 10% (half up) for coupon <code>SAVE10</code>.</li><li>Capture the rejections (stderr) separately: <code>2&gt; \"$rejects\"</code>.</li><li>A report awk program over the clean records: revenue and distinct orders; revenue per store (sorted); busiest hour by distinct orders, ties to the earliest.</li></ul>\n<pre><code>revenue $60.20 across 4 orders\nstore east $27.04\nstore west $33.16\nbusiest hour 12:00\nrejected 2\nline 4: bad id \"ORD-77\"\nline 7: quantity must be at least 1</code></pre>",
"ex": "#!/usr/bin/env bash\n\nprintf 'ORD-1 9\\nORD-1 9\\nORD-2 12\\nORD-3 12\\nORD-4 17\\n' | awk '\n!seen[$1 \" \" $2]++ { orders[$2]++ }\nEND { for (h in orders) print h, orders[h] }' | sort -k2,2nr -k1,1n | head -n 1",
"task": "<p>Implement the report for the CSV in the starter.</p>",
"st": "#!/usr/bin/env bash\n\ncsv=\"id,hour,store,sku,qty,cents,coupon\nORD-1001,9,east,OATS,2,349,\nORD-1001,9,east,TEA,1,450,\nORD-77,12,west,TEA,1,450,\nORD-1002,12,west,RICE,2,899,SAVE10\nORD-1004,12,east,MILK,4,389,\nORD-1006,18,east,TEA,0,450,\nORD-1005,17,west,SOAP,1,1349,\nORD-1005,17,west,OATS,1,349,\"",
"ck": "assert(/mktemp/.test(code) && /trap/.test(code), \"Use mktemp files cleaned up by trap.\");\nassert(/col\\[/.test(code), \"Map columns by header name.\");\nassert(/2>\\s*\"\\$\\w+\"/.test(code), \"Capture rejections from stderr into a file.\");\nassert(out.trim() === \"revenue $60.20 across 4 orders\\nstore east $27.04\\nstore west $33.16\\nbusiest hour 12:00\\nrejected 2\\nline 4: bad id \\\"ORD-77\\\"\\nline 7: quantity must be at least 1\", \"Check the report line by line.\");",
"h": "total = qty * cents; if ($(col[\"coupon\"]) == \"SAVE10\") total -= int((total + 5) / 10)",
"s": "#!/usr/bin/env bash\n\ncsv=\"id,hour,store,sku,qty,cents,coupon\nORD-1001,9,east,OATS,2,349,\nORD-1001,9,east,TEA,1,450,\nORD-77,12,west,TEA,1,450,\nORD-1002,12,west,RICE,2,899,SAVE10\nORD-1004,12,east,MILK,4,389,\nORD-1006,18,east,TEA,0,450,\nORD-1005,17,west,SOAP,1,1349,\nORD-1005,17,west,OATS,1,349,\"\n\ninput=$(mktemp)\nclean=$(mktemp)\nrejects=$(mktemp)\ntrap 'rm -f \"$input\" \"$clean\" \"$rejects\"' EXIT\nprintf '%s\\n' \"$csv\" > \"$input\"\n\nmoney() {\n    printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 ))\n}\n\nawk -F, '\nfunction reject(msg) { printf \"line %d: %s\\n\", NR, msg > \"/dev/stderr\" }\n{ sub(/\\r$/, \"\") }\nNR == 1 { for (i = 1; i <= NF; i++) col[$i] = i; next }\n$0 == \"\" { next }\n{\n    id = $(col[\"id\"]); hour = $(col[\"hour\"]); qty = $(col[\"qty\"]); cents = $(col[\"cents\"])\n    if (id !~ /^ORD-[0-9][0-9][0-9][0-9]$/) { reject(\"bad id \\\"\" id \"\\\"\"); next }\n    if (hour !~ /^[0-9]+$/) { reject(\"bad number \\\"\" hour \"\\\"\"); next }\n    if (qty !~ /^[0-9]+$/) { reject(\"bad number \\\"\" qty \"\\\"\"); next }\n    if (cents !~ /^[0-9]+$/) { reject(\"bad number \\\"\" cents \"\\\"\"); next }\n    if (qty < 1) { reject(\"quantity must be at least 1\"); next }\n    total = qty * cents\n    if ($(col[\"coupon\"]) == \"SAVE10\") total -= int((total + 5) / 10)\n    print id, hour, $(col[\"store\"]), total\n}' \"$input\" > \"$clean\" 2> \"$rejects\"\n\nread -r revenue orders < <(awk '{ rev += $4; ids[$1] = 1 } END { print rev, length(ids) }' \"$clean\")\necho \"revenue $(money \"$revenue\") across $orders orders\"\nwhile read -r store cents; do\n    echo \"store $store $(money \"$cents\")\"\ndone < <(awk '{ s[$3] += $4 } END { for (k in s) print k, s[k] }' \"$clean\" | sort)\nbusiest=$(awk '!seen[$1 \" \" $2]++ { n[$2]++ } END { for (h in n) print h, n[h] }' \"$clean\" | sort -k2,2nr -k1,1n | head -n 1)\necho \"busiest hour ${busiest%% *}:00\"\necho \"rejected $(( $(wc -l < \"$rejects\") ))\"\ncat \"$rejects\"",
"deeper": "<p>Same input and the same seven lines as the Rust, Go and PHP versions. Each rule calls <code>reject</code> and then <code>next</code> in the main program: some awks (gawk, BWK) also allow <code>next</code> inside a function, but mawk rejects it, so the portable form keeps it outside.</p>\n<p>Separating the clean-records file from the report means a second report (revenue by SKU, say) is one more small awk program over <code>$clean</code>, with no re-validation. That's the same separation the PHP version made with SQLite, achieved here with an intermediate file.</p>",
"terms": [
[
"intermediate file",
"A temp file passing clean data between pipeline stages."
],
[
"stderr capture",
"2> file, collecting diagnostics separately from data."
],
[
"distinct count",
"length(ids) after ids[$1] = 1."
]
],
"mistakes": [
"Counting order lines instead of distinct orders.",
"Rejections mixed into the clean data.",
"Busiest-hour ties broken by hash order instead of the earliest hour."
],
"recap": [
"Validate → clean file, rejections → stderr file.",
"Column map by header.",
"Report stages over the clean file.",
"trap cleans all temp files."
],
"mac": "<p>On your Mac, save the CSV as <code>orders.csv</code> (try exporting one from Numbers or Excel, which adds <code>\\r\\n</code> endings) and change the script to read <code>\"$1\"</code> instead of the embedded data: <code>bash main.sh orders.csv</code>.</p>",
"qs": [
{
"q": "Which line has a bad id?",
"w": "ORD-77 (the header is line 1).",
"a": "4"
},
{
"q": "Why are rejections written to stderr and captured with 2>?",
"w": "Separate streams.",
"o": [
"So they never mix with the clean records on stdout",
"awk can't write two files",
"stderr is faster"
],
"a": 0
},
{
"q": "What's ORD-1002's total after SAVE10, in cents?",
"w": "1798 minus 180.",
"a": "1618"
},
{
"q": "How does the busiest-hour command break ties?",
"w": "Deterministic tie-break.",
"o": [
"sort -k1,1n puts the earliest hour first among equal counts",
"By revenue",
"awk's array order"
],
"a": 0
},
{
"q": "Why does the report count distinct ids rather than lines?",
"w": "4 orders, 6 valid lines.",
"o": [
"Orders can have several lines (ORD-1001 and ORD-1005 have two)",
"Lines may be blank",
"To skip the header"
],
"a": 0
},
{
"q": "What's the west store's revenue in cents?",
"w": "1618 + 1698.",
"a": "3316"
}
],
"exOut": "12 2"
}
],
"predict": [
{
"c": "echo \"a b c\" | awk '{ $2 = \"\"; print NF }'",
"o": [
"3",
"2"
],
"a": "3",
"why": "Emptying a field doesn't remove it."
},
{
"c": "awk 'BEGIN { x[\"k\"]; print length(x) }'",
"o": [
"1",
"0"
],
"a": "1",
"why": "Referencing creates the key."
},
{
"c": "echo \"10 9\" | awk '{ print ($1 > $2), ($1 \"\" > $2 \"\") }'",
"o": [
"1 0",
"1 1"
],
"a": "1 0",
"why": "Numbers versus strings."
},
{
"c": "awk 'BEGIN { n = split(\"a,,b\", p, \",\"); print n, \"[\" p[2] \"]\" }'",
"o": [
"3 []",
"2 [b]"
],
"a": "3 []",
"why": "Empty fields are kept."
},
{
"c": "printf 'x\\n' | awk '{ print NR, FNR }' - <(printf 'y\\n') | tail -n 1",
"o": [
"2 1",
"2 2"
],
"a": "2 1",
"why": "FNR restarts for the second input."
},
{
"c": "awk 'BEGIN { s = \"aXbXc\"; sub(/X/, \"-\", s); print s }'",
"o": [
"a-bXc",
"a-b-c"
],
"a": "a-bXc",
"why": "sub replaces the first match."
},
{
"c": "awk 'BEGIN { printf \"[%5.1f][%-3d]\\n\", 2.5, 7 }'",
"o": [
"[  2.5][7  ]",
"[2.5  ][  7]"
],
"a": "[  2.5][7  ]",
"why": "Numbers right-aligned by default, - for left."
},
{
"c": "awk 'BEGIN { print index(\"banana\", \"an\"), index(\"banana\", \"x\") }'",
"o": [
"2 0",
"1 -1"
],
"a": "2 0",
"why": "1-based; 0 means not found."
},
{
"c": "printf '3\\n1\\n2\\n' | awk '{ a[NR] = $1 } END { for (i = NR; i >= 1; i--) printf \"%s\", a[i]; print \"\" }'",
"o": [
"213",
"312"
],
"a": "213",
"why": "Reversed."
},
{
"c": "echo \"Oats,2\" | awk -F, '{ print toupper(substr($1, 1, 1)) tolower(substr($1, 2)), $2 * 2 }'",
"o": [
"Oats 4",
"OATS 4"
],
"a": "Oats 4",
"why": "Capitalised; arithmetic on field 2."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\nprintf 'cents,qty\\n349,2\\n' | awk -F, 'NR > 1 { print $2 * $3 }'",
"o": "698",
"tip": "The columns are cents and qty, fields 1 and 2; $3 doesn't exist (empty, so 0). Use the right fields, or better, a header map.",
"fix": "#!/usr/bin/env bash\nprintf 'cents,qty\\n349,2\\n' | awk -F, 'NR == 1 { for (i = 1; i <= NF; i++) c[$i] = i; next } { print $(c[\"cents\"]) * $(c[\"qty\"]) }'"
},
{
"c": "#!/usr/bin/env bash\nprintf 'OATS,2\\r\\nTEA,1\\r\\n' | awk -F, '$2 == 2 { print $1 }'",
"o": "OATS",
"tip": "The \\r stays on the last field, so \"2\\r\" isn't equal to 2. Strip it first.",
"fix": "#!/usr/bin/env bash\nprintf 'OATS,2\\r\\nTEA,1\\r\\n' | awk -F, '{ sub(/\\r$/, \"\") } $2 == 2 { print $1 }'"
},
{
"c": "#!/usr/bin/env bash\nawk '\nfunction total(a, b) { t = a + b; return t }\nBEGIN { t = 100; x = total(1, 2); print t }'",
"o": "100",
"tip": "t isn't listed as an extra parameter, so it's global and total() overwrote it. Make it local.",
"fix": "#!/usr/bin/env bash\nawk '\nfunction total(a, b,    t) { t = a + b; return t }\nBEGIN { t = 100; x = total(1, 2); print t }'"
},
{
"c": "#!/usr/bin/env bash\nawk -F, 'NR == FNR { name[$1] = $2; next } { print name[$1], $2 }' <(printf 'd1,450\\n') <(printf 'd1,Ana\\n')",
"o": "Ana 450",
"tip": "The files are in the wrong order: the lookup (drivers) must come first.",
"fix": "#!/usr/bin/env bash\nawk -F, 'NR == FNR { name[$1] = $2; next } { print name[$1], $2 }' <(printf 'd1,Ana\\n') <(printf 'd1,450\\n')"
},
{
"c": "#!/usr/bin/env bash\nprintf 'a,2\\nb,x\\nc,3\\n' | awk -F, '{ total += $2 } END { print \"total\", total }'",
"o": "total 5 (1 rejected)",
"tip": "\"x\" counts as 0 silently. Validate with a regex and count rejections.",
"fix": "#!/usr/bin/env bash\nprintf 'a,2\\nb,x\\nc,3\\n' | awk -F, '$2 !~ /^[0-9]+$/ { bad++; next } { total += $2 } END { print \"total\", total, \"(\" bad \" rejected)\" }'"
},
{
"c": "#!/usr/bin/env bash\nprintf 'west 1\\neast 2\\n' | awk '{ s[$1] += $2; t += $2; if ($1 == \"west\") printf \"west %d%%\\n\", s[$1] * 100 / t }'",
"o": "west 33%",
"tip": "The share is printed while reading line 1, when the total is only 1. Compute shares in END.",
"fix": "#!/usr/bin/env bash\nprintf 'west 1\\neast 2\\n' | awk '{ s[$1] += $2; t += $2 } END { printf \"west %d%%\\n\", int((s[\"west\"] * 100 + t / 2) / t) }'"
},
{
"c": "#!/usr/bin/env bash\nprintf 'ord-1,10\\n' | awk -F, '{ if ($2 \"\" < \"9\") print \"bad\"; else print \"ok\" }'",
"o": "ok",
"tip": "$2 \"\" forces a string comparison, and \"10\" < \"9\" as text. Compare numerically.",
"fix": "#!/usr/bin/env bash\nprintf 'ord-1,10\\n' | awk -F, '{ if ($2 + 0 < 9) print \"bad\"; else print \"ok\" }'"
},
{
"c": "#!/usr/bin/env bash\nprintf 'x,1\\ny,2\\n' | awk -F, '{ print \"line \" NR \": checked\" > \"stderr\" }'\necho \"files left behind: $(ls stderr 2>/dev/null | grep -c .)\"\nrm -f stderr",
"o": "files left behind: 0",
"tip": "> \"stderr\" writes to a file named stderr in the current directory. Use \"/dev/stderr\".",
"fix": "#!/usr/bin/env bash\nprintf 'x,1\\ny,2\\n' | awk -F, '{ print \"line \" NR \": checked\" > \"/dev/stderr\" }' 2>/dev/null\necho \"files left behind: $(ls stderr 2>/dev/null | grep -c .)\"\nrm -f stderr"
}
]
});
