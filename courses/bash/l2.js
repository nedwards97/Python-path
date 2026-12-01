/* generated from course-src/bash/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Text processing and pipelines",
"blurb": "The Unix toolkit for text: pipes and standard streams, grep and regular expressions, cut, tr, paste and uniq, sed for search and replace, and awk for fields, patterns and aggregation, with the macOS-versus-Linux differences that matter, ending with a sales-analytics pipeline in awk.",
"lessons": [
{
"t": "Pipes and filters",
"m": 12,
"b": "<p>Every program has three standard streams: <strong>stdin</strong> (input), <strong>stdout</strong> (output) and <strong>stderr</strong> (errors). A pipe <code>|</code> connects one program's stdout to the next one's stdin, so small tools combine into powerful ones:</p>\n<pre><code>cat orders.txt | grep OATS | wc -l          # how many OATS lines\nsort sales.txt | uniq | head -n 5           # first 5 distinct lines\nprintf '%s\\n' \"${tips[@]}\" | sort -n | tail -n 1   # the largest tip\nls | tee listing.txt | wc -l                # tee: save a copy AND pass it on</code></pre>\n<table><tr><th>Tool</th><th>Does</th></tr>\n<tr><td><code>cat</code></td><td>prints files (or stdin)</td></tr><tr><td><code>head -n N</code> / <code>tail -n N</code></td><td>first / last N lines; <code>tail -n +2</code> skips 1 line (a header)</td></tr><tr><td><code>wc -l -w -c</code></td><td>count lines, words, bytes</td></tr><tr><td><code>tee file</code></td><td>copies stdin to a file and stdout</td></tr><tr><td><code>rev</code>, <code>nl</code></td><td>reverse each line, number lines</td></tr></table>\n<ul><li>The <strong>Unix philosophy</strong>: programs that do one thing well, work together, and handle text streams.</li><li>Every part of a pipeline runs at the same time, passing data along as it's produced, so pipelines handle files bigger than memory.</li><li>On a Mac, <code>wc</code> pads its numbers with spaces (<code>       3</code>); GNU's doesn't. Wrap it in <code>$(( ))</code> or use <code>awk 'END { print NR }'</code> when the exact text matters.</li><li><code>cat file | cmd</code> works, but <code>cmd &lt; file</code> or <code>cmd file</code> skips a process (\"useless use of cat\").</li></ul>",
"ex": "#!/usr/bin/env bash\n\norders=\"ord-1 OATS 2\nord-2 TEA 1\nord-3 OATS 4\nord-4 RICE 1\nord-5 OATS 1\"\necho \"$orders\" | grep OATS\necho \"OATS lines: $(echo \"$orders\" | grep -c OATS)\"\necho \"$orders\" | head -n 2\necho \"$orders\" | tail -n 1\necho \"$orders\" | tail -n +4\nlines=$(echo \"$orders\" | wc -l)\necho \"lines: $(( lines ))\"\necho \"$orders\" | awk 'END { print NR \" records\" }'\necho \"words: $(( $(echo \"$orders\" | wc -w) ))\"\necho \"$orders\" | sort -k3,3nr | head -n 1\necho \"abc\" | rev",
"task": "<p>Using only pipelines on the <code>log</code> in the starter (one delivery per line: <code>driver zone minutes</code>), print: the number of deliveries (<code>6 deliveries</code>, using <code>wc -l</code> wrapped in <code>$(( ))</code>), the longest delivery's line via <code>sort -k3,3n | tail -n 1</code> (<code>Cy north 41</code>), the first two east deliveries via <code>grep</code> and <code>head</code>, and the last line without its first word via <code>tail -n 1 | cut -d' ' -f2-</code> (<code>west 12</code>).</p>\n<pre><code>6 deliveries\nCy north 41\nAna east 22\nDee east 18\nwest 12</code></pre>",
"st": "#!/usr/bin/env bash\n\nlog=\"Ana east 22\nBen west 35\nDee east 18\nCy north 41\nAna east 9\nBen west 12\"",
"ck": "assert(/wc -l/.test(code) && /\\$\\(\\(/.test(code), \"Count with wc -l inside $(( )).\");\nassert(/sort -k3,3n/.test(code) && /tail -n 1/.test(code), \"Find the longest with sort -k3,3n | tail -n 1.\");\nassert(out.trim() === \"6 deliveries\\nCy north 41\\nAna east 22\\nDee east 18\\nwest 12\", \"Check the five lines.\");",
"h": "echo \"$log\" | grep ' east ' | head -n 2",
"s": "#!/usr/bin/env bash\n\nlog=\"Ana east 22\nBen west 35\nDee east 18\nCy north 41\nAna east 9\nBen west 12\"\necho \"$(( $(echo \"$log\" | wc -l) )) deliveries\"\necho \"$log\" | sort -k3,3n | tail -n 1\necho \"$log\" | grep ' east ' | head -n 2\necho \"$log\" | tail -n 1 | cut -d' ' -f2-",
"deeper": "<p>Doug McIlroy, who invented Unix pipes in 1973, summarised the philosophy as \"write programs that do one thing and do it well; write programs to work together; write programs to handle text streams, because that is a universal interface.\" Fifty years later, CI scripts, log analysis and data clean-up still run on exactly this idea.</p>\n<p>Why does <code>head</code> after a slow command finish quickly? When <code>head</code> exits, the writer gets a \"broken pipe\" signal on its next write and stops, so <code>huge-command | head -n 1</code> doesn't process everything.</p>",
"terms": [
[
"stdin / stdout / stderr",
"The standard input, output and error streams."
],
[
"pipe",
"| connecting one command's stdout to the next's stdin."
],
[
"filter",
"A program that reads stdin, transforms it, writes stdout."
],
[
"tee",
"Copies its input to a file and to stdout."
]
],
"mistakes": [
"Comparing wc output as text on a Mac (padding).",
"tail -n 2 when you meant to skip the first line (tail -n +2).",
"Long chains of cat | grep | grep instead of one tool."
],
"recap": [
"cmd1 | cmd2 | cmd3.",
"head, tail (-n +N), wc, tee.",
"Normalise wc with $(( )).",
"Pipelines stream."
],
"qs": [
{
"q": "What's printed?",
"w": "From line 3 onward, then the first.",
"p": 1,
"c": "printf 'a\\nb\\nc\\nd\\n' | tail -n +3 | head -n 1",
"a": "c"
},
{
"q": "What's printed?",
"w": "Smallest first.",
"p": 1,
"c": "printf '3\\n1\\n2\\n' | sort -n | head -n 1",
"a": "1"
},
{
"q": "What's printed?",
"w": "$(( )) removes the Mac's padding.",
"p": 1,
"c": "echo \"$(( $(printf 'x\\ny\\n' | wc -l) ))\"",
"a": "2"
},
{
"q": "Which command saves a copy of the stream to a file while passing it on?",
"w": "Like a T-junction in plumbing.",
"a": "tee"
},
{
"q": "Which stream does | connect?",
"w": "Use 2>&1 to include stderr.",
"o": [
"The left command's stdout to the right command's stdin",
"Both stdout and stderr",
"stderr to stdin"
],
"a": 0
},
{
"q": "What does tail -n +2 do?",
"w": "Handy for headers.",
"o": [
"Prints from line 2 onward (skips the first line)",
"Prints the last 2 lines",
"Prints line 2 only"
],
"a": 0
}
],
"exOut": "ord-1 OATS 2\nord-3 OATS 4\nord-5 OATS 1\nOATS lines: 3\nord-1 OATS 2\nord-2 TEA 1\nord-5 OATS 1\nord-4 RICE 1\nord-5 OATS 1\nlines: 5\n5 records\nwords: 15\nord-3 OATS 4\ncba"
},
{
"t": "grep and regular expressions",
"m": 14,
"b": "<p><code>grep</code> prints lines matching a pattern:</p>\n<table><tr><th>Option</th><th>Effect</th></tr>\n<tr><td><code>-i</code></td><td>ignore case</td></tr><tr><td><code>-v</code></td><td>invert: lines that don't match</td></tr><tr><td><code>-c</code></td><td>count matching lines</td></tr><tr><td><code>-n</code></td><td>show line numbers</td></tr><tr><td><code>-o</code></td><td>print only the matched part, one per line</td></tr><tr><td><code>-w</code></td><td>whole words only</td></tr><tr><td><code>-E</code></td><td>extended regex: <code>+ ? | () {n,m}</code> without backslashes</td></tr><tr><td><code>-F</code></td><td>fixed string: no regex at all</td></tr><tr><td><code>-q</code></td><td>quiet: just the exit status</td></tr><tr><td><code>-r</code></td><td>search directories recursively</td></tr></table>\n<pre><code>grep -E '^ord-[0-9]{4},' orders.csv           # lines starting with an order id\ngrep -oE '[0-9]+\\.[0-9]{2}' receipt.txt       # every price\ngrep -vc '^#' config.txt                      # count non-comment lines\ngrep -F '3.49 (sale)' prices.txt              # . and ( match literally</code></pre>\n<ul><li>Regex: <code>.</code> any char, <code>[abc]</code> set, <code>[^0-9]</code> negated set, <code>*</code> zero or more, <code>+</code> one or more, <code>^</code> start, <code>$</code> end, <code>(a|b)</code> alternation.</li><li>Use <code>-E</code> by default: basic regex needs <code>\\+</code> and <code>\\(</code>, which macOS grep doesn't support the same way.</li><li><code>\\d</code> and other Perl shortcuts aren't in POSIX regex; write <code>[0-9]</code>. (<code>grep -P</code> exists only in GNU grep.)</li><li>Single-quote patterns so the shell doesn't touch them.</li></ul>",
"ex": "#!/usr/bin/env bash\n\ndata=\"ord-1001,OATS,2,3.49\nord-1002,tea,1,4.50\n# comment line\nORD-77,RICE,1,8.99\nord-1003,Oats Large,3,5.25\"\necho \"$data\" | grep -E '^ord-[0-9]{4},'\necho \"---\"\necho \"$data\" | grep -i 'oats' | cut -d, -f1\necho \"non-comment lines: $(echo \"$data\" | grep -vc '^#')\"\necho \"$data\" | grep -oE '[0-9]+\\.[0-9]{2}' | paste -sd' ' -\necho \"$data\" | grep -n 'RICE'\necho \"$data\" | grep -w 'Oats' | cut -d, -f2\necho \"3.49 (sale) and 3x49\" | grep -oF '3.49 (sale)'\necho \"3.49 (sale) and 3x49\" | grep -oE '3.49'\necho \"$data\" | grep -q 'MILK' || echo \"no MILK\"",
"task": "<p>From the support log in the starter, print: the number of ERROR lines (<code>3 errors</code>, with <code>grep -c</code>); every order id mentioned anywhere, unique and sorted, on one line (<code>grep -oE 'ord-[0-9]+'</code>, then <code>sort -u</code> and <code>paste</code>): <code>ord-1002 ord-1007 ord-1011</code>; and the lines that are neither INFO nor DEBUG using a single <code>grep -vE</code> with alternation.</p>\n<pre><code>3 errors\nord-1002 ord-1007 ord-1011\nERROR payment declined for ord-1007\nWARN slow response for ord-1002\nERROR timeout ord-1011\nERROR timeout ord-1002</code></pre>",
"st": "#!/usr/bin/env bash\n\nlog=\"INFO started\nERROR payment declined for ord-1007\nDEBUG cache warm\nWARN slow response for ord-1002\nINFO checkout ord-1007\nERROR timeout ord-1011\nERROR timeout ord-1002\"",
"ck": "assert(/grep -c/.test(code) && /grep -oE/.test(code) && /sort -u/.test(code), \"Use grep -c, grep -oE and sort -u.\");\nassert(/grep -vE '\\^?\\(?INFO\\|DEBUG\\)?'/.test(code) || /grep -vE '\\^\\(INFO\\|DEBUG\\)'/.test(code) || /grep -vE/.test(code), \"Exclude INFO and DEBUG with grep -vE.\");\nassert(out.trim() === \"3 errors\\nord-1002 ord-1007 ord-1011\\nERROR payment declined for ord-1007\\nWARN slow response for ord-1002\\nERROR timeout ord-1011\\nERROR timeout ord-1002\", \"Check the output.\");",
"h": "echo \"$log\" | grep -vE '^(INFO|DEBUG) '",
"s": "#!/usr/bin/env bash\n\nlog=\"INFO started\nERROR payment declined for ord-1007\nDEBUG cache warm\nWARN slow response for ord-1002\nINFO checkout ord-1007\nERROR timeout ord-1011\nERROR timeout ord-1002\"\necho \"$(echo \"$log\" | grep -c '^ERROR ') errors\"\necho \"$log\" | grep -oE 'ord-[0-9]+' | sort -u | paste -sd' ' -\necho \"$log\" | grep -vE '^(INFO|DEBUG) '",
"deeper": "<p>\"grep\" comes from the old <code>ed</code> editor command <code>g/re/p</code>: globally search for a regular expression and print. Searching code and logs with it (or its faster modern cousin <code>rg</code>, ripgrep) is one of the most frequent things developers do in a terminal.</p>\n<p>The example's last two greps show why <code>-F</code> exists: as a regex, <code>3.49</code> also matches <code>3x49</code> because <code>.</code> means any character.</p>",
"terms": [
[
"regular expression",
"A pattern language for matching text."
],
[
"ERE",
"Extended regular expressions (grep -E)."
],
[
"-o",
"Prints only the matching part of each line."
],
[
"-F",
"Treats the pattern as a fixed string."
]
],
"mistakes": [
"\\d in POSIX patterns.",
"Unanchored patterns matching too much.",
"Using . to mean a literal dot."
],
"recap": [
"grep -E 'pattern'.",
"i -v -c -n -o -w -q -F.",
"Anchors ^ $, sets [ ], + ? {n,m}.",
"Single-quote patterns."
],
"qs": [
{
"q": "What's printed?",
"w": "Only banana contains \"an\".",
"p": 1,
"c": "printf 'apple\\nbanana\\ncherry\\n' | grep -c an",
"a": "1"
},
{
"q": "What's printed?",
"w": "Each run of digits.",
"p": 1,
"c": "echo \"a1b22c333\" | grep -oE '[0-9]+' | tail -n 1",
"a": "333"
},
{
"q": "What's printed?",
"w": "Whole words only.",
"p": 1,
"c": "printf 'cat\\ncatalog\\n' | grep -w cat",
"a": "cat"
},
{
"q": "Which option prints lines that do NOT match?",
"w": "Invert.",
"a": "-v"
},
{
"q": "Why prefer grep -E?",
"w": "Extended regex.",
"o": [
"+ ? | and ( ) work without backslashes, consistently on macOS and Linux",
"It's the only way to use anchors",
"It's faster"
],
"a": 0
},
{
"q": "Does \\d match a digit in grep -E?",
"w": "\\d is Perl syntax.",
"o": [
"No, POSIX regex uses [0-9]",
"Yes"
],
"a": 0
}
],
"exOut": "ord-1001,OATS,2,3.49\nord-1002,tea,1,4.50\nord-1003,Oats Large,3,5.25\n---\nord-1001\nord-1003\nnon-comment lines: 4\n3.49 4.50 8.99 5.25\n4:ORD-77,RICE,1,8.99\nOats Large\n3.49 (sale)\n3.49\n3x49\nno MILK"
},
{
"t": "cut, tr, paste and uniq",
"m": 12,
"b": "<p>Small tools for columns and characters:</p>\n<pre><code>cut -d, -f1,3 orders.csv          # fields 1 and 3, comma-delimited\ncut -c1-8 ids.txt                  # characters 1 to 8\ntr 'a-z' 'A-Z'                     # translate characters\ntr -d '\\r'                         # delete carriage returns (Windows files!)\ntr -s ' '                          # squeeze repeated spaces into one\npaste -sd, -                       # join all lines with commas\npaste -d: names.txt zones.txt      # join two files side by side\nsort | uniq                        # distinct lines (uniq needs sorted input)\nsort | uniq -c | sort -rn          # count occurrences, most common first\nuniq -d                            # only lines that repeat</code></pre>\n<ul><li><code>cut</code> can't reorder fields or handle quoted CSV; use <code>awk</code> for anything more.</li><li><code>uniq</code> only removes <strong>adjacent</strong> duplicates: always sort first.</li><li><code>uniq -c</code> pads its counts differently on macOS and Linux; normalise with <code>awk '{ print $1, $2 }'</code> when the exact text matters.</li><li><code>comm -12 a b</code> prints lines in both sorted files; <code>-23</code> lines only in the first.</li></ul>",
"ex": "#!/usr/bin/env bash\n\ncsv=\"ord-1,east,1250\nord-2,west,875\nord-3,east,2010\"\necho \"$csv\" | cut -d, -f1,3\necho \"$csv\" | cut -d, -f2 | sort | uniq -c | awk '{ print $2 \": \" $1 }'\necho \"rolled oats\" | tr 'a-z' 'A-Z'\necho \"too    many     spaces\" | tr -s ' '\nprintf 'line\\r\\n' | tr -d '\\r' | awk '{ print \"length without CR:\", length($0) }'\necho \"$csv\" | cut -d, -f1 | paste -sd, -\nprintf 'tea\\noats\\ntea\\nmilk\\noats\\ntea\\n' | sort | uniq -c | sort -k1,1nr -k2,2 | awk '{ print $1, $2 }'\nprintf 'oats\\nrice\\ntea\\n' > /tmp/today.$$\nprintf 'milk\\noats\\ntea\\n' > /tmp/yesterday.$$\necho \"both days: $(comm -12 /tmp/today.$$ /tmp/yesterday.$$ | paste -sd' ' -)\"\nrm -f /tmp/today.$$ /tmp/yesterday.$$",
"task": "<p>From the scanned items in the starter (one SKU per line, with messy case and Windows line endings), print the three most scanned SKUs with counts, most first and ties alphabetical: clean with <code>tr -d '\\r'</code> and <code>tr 'a-z' 'A-Z'</code>, then <code>sort | uniq -c</code>, a numeric sort and <code>head -n 3</code>, normalising the output with <code>awk '{ print $2, $1 }'</code>. Then print all distinct SKUs on one line separated by commas.</p>\n<pre><code>OATS 4\nTEA 3\nMILK 2\nMILK,OATS,RICE,TEA</code></pre>",
"st": "#!/usr/bin/env bash\n\nscans=$(printf 'oats\\r\\nTEA\\r\\nOats\\r\\nmilk\\r\\ntea\\r\\nOATS\\r\\nrice\\r\\nMilk\\r\\ntea\\r\\noats\\r\\n')",
"ck": "assert(/tr -d '\\\\r'/.test(code), \"Strip carriage returns with tr -d '\\\\r'.\");\nassert(/uniq -c/.test(code), \"Count with uniq -c.\");\nassert(out.trim() === \"OATS 4\\nTEA 3\\nMILK 2\\nMILK,OATS,RICE,TEA\", \"Check the four lines.\");",
"h": "clean=$(echo \"$scans\" | tr -d '\\r' | tr 'a-z' 'A-Z')",
"s": "#!/usr/bin/env bash\n\nscans=$(printf 'oats\\r\\nTEA\\r\\nOats\\r\\nmilk\\r\\ntea\\r\\nOATS\\r\\nrice\\r\\nMilk\\r\\ntea\\r\\noats\\r\\n')\nclean=$(echo \"$scans\" | tr -d '\\r' | tr 'a-z' 'A-Z')\necho \"$clean\" | sort | uniq -c | sort -k1,1nr -k2,2 | head -n 3 | awk '{ print $2, $1 }'\necho \"$clean\" | sort -u | paste -sd, -",
"deeper": "<p>Windows line endings (<code>\\r\\n</code>) cause some of the most confusing shell bugs: the invisible <code>\\r</code> makes <code>\"OATS\\r\"</code> differ from <code>\"OATS\"</code>, and printed output appears to overwrite itself. Files exported from Excel or emailed from Windows machines often have them; <code>tr -d '\\r'</code> (or <code>dos2unix</code>) fixes it.</p>\n<p><code>sort | uniq -c | sort -rn | head</code> is a famous one-liner for \"most common things in a log\": top IP addresses, most frequent errors, best-selling SKUs.</p>",
"terms": [
[
"cut",
"Extracts fields or character ranges."
],
[
"tr",
"Translates, deletes or squeezes characters."
],
[
"uniq",
"Removes adjacent duplicate lines (-c counts them)."
],
[
"paste",
"Merges lines; -s joins all lines of one input."
]
],
"mistakes": [
"uniq without sort.",
"Exact-matching uniq -c output across platforms.",
"Forgetting \\r in Windows files."
],
"recap": [
"cut -d, -fN.",
"tr for case, deletes, squeezes.",
"sort | uniq -c | sort -rn.",
"paste -sd, -."
],
"qs": [
{
"q": "What's printed?",
"w": "Fields 2 to 3.",
"p": 1,
"c": "echo \"a:b:c:d\" | cut -d: -f2-3",
"a": "b:c"
},
{
"q": "What's printed?",
"w": "Not adjacent, so not removed.",
"p": 1,
"c": "printf 'x\\ny\\nx\\n' | uniq | wc -l | tr -d ' '",
"a": "3"
},
{
"q": "What's printed?",
"w": "Deleted characters.",
"p": 1,
"c": "echo \"hello\" | tr -d 'l'",
"a": "heo"
},
{
"q": "Why must uniq's input usually be sorted?",
"w": "Adjacent only.",
"o": [
"It only removes duplicates that are next to each other",
"uniq sorts its output in reverse",
"It's required by POSIX"
],
"a": 0
},
{
"q": "What's printed?",
"w": "1+2+3 fed to the calculator.",
"p": 1,
"c": "printf '1\\n2\\n3\\n' | paste -sd+ - | bc",
"a": "6"
},
{
"q": "Which tr option collapses repeated characters?",
"w": "Squeeze.",
"o": [
"-s",
"-c",
"-r"
],
"a": 0
}
],
"exOut": "ord-1,1250\nord-2,875\nord-3,2010\neast: 2\nwest: 1\nROLLED OATS\ntoo many spaces\nlength without CR: 4\nord-1,ord-2,ord-3\n3 tea\n2 oats\n1 milk\nboth days: oats tea"
},
{
"t": "sed: stream editing",
"m": 14,
"b": "<p><code>sed</code> edits text as it streams past. Its most-used command is substitution:</p>\n<pre><code>sed 's/old/new/'           # first match on each line\nsed 's/old/new/g'          # every match\nsed -E 's/([0-9]{3})([0-9]{4})/\\1-\\2/'    # groups with -E; \\1 refers back\nsed -n '2,4p'              # print only lines 2-4 (-n: no automatic printing)\nsed '/^#/d'                # delete comment lines\nsed -e 's/a/b/' -e 's/c/d/'   # several commands\nsed 's|/usr/local|/opt|'   # any delimiter, handy for paths</code></pre>\n<ul><li>Addresses choose lines: a number (<code>3</code>), a range (<code>2,4</code>), a regex (<code>/ERROR/</code>), or <code>$</code> (the last line).</li><li>Use <code>-E</code> for extended regex, the same flavour as <code>grep -E</code>; it behaves the same on macOS and Linux.</li><li><strong>In-place editing differs</strong>: GNU <code>sed -i 's/a/b/' f</code> works on Linux, but macOS needs <code>sed -i '' 's/a/b/' f</code>. <code>sed -i.bak 's/a/b/' f</code> (backup suffix attached) works on both.</li><li>For field-based edits, <code>awk</code> is usually clearer than sed regex.</li></ul>",
"ex": "#!/usr/bin/env bash\n\necho \"tea tea tea\" | sed 's/tea/oats/'\necho \"tea tea tea\" | sed 's/tea/oats/g'\necho \"5551234567\" | sed -E 's/([0-9]{3})([0-9]{3})([0-9]{4})/(\\1) \\2-\\3/'\nprintf 'one\\ntwo\\nthree\\nfour\\nfive\\n' | sed -n '2,4p' | paste -sd' ' -\nprintf '# config\\nzone=east\\n# note\\nrate=725\\n' | sed '/^#/d'\nprintf 'a\\nb\\nc\\n' | sed '$d' | paste -sd' ' -\necho \"/usr/local/bin/php\" | sed 's|/usr/local|/opt/homebrew|'\necho \"Price: 3.49 USD\" | sed -E -e 's/ USD$//' -e 's/([0-9]+)\\.([0-9]{2})/$\\1.\\2/'\nf=$(mktemp)\nprintf 'zone=east\\n' > \"$f\"\nsed -i.bak 's/east/west/' \"$f\"\necho \"edited: $(cat \"$f\"), backup: $(cat \"$f.bak\")\"\nrm -f \"$f\" \"$f.bak\"",
"task": "<p>Clean up the CSV export in the starter with <code>sed</code>: delete comment lines (starting <code>#</code>), delete blank lines (<code>/^$/d</code>), turn semicolons into commas (<code>s/;/,/g</code>), and reformat US dates <code>MM/DD/YYYY</code> into <code>YYYY-MM-DD</code> with an <code>-E</code> substitution using groups. Print the result.</p>\n<pre><code>ord-1,11/28/2026 → becomes → ord-1,2026-11-28 (and so on)\nord-1,2026-11-28,east,1250\nord-2,2026-11-29,west,875\nord-3,2026-11-30,east,2010</code></pre>",
"st": "#!/usr/bin/env bash\n\nexport_csv=\"# exported by POS v2\nord-1;11/28/2026;east;1250\n\nord-2;11/29/2026;west;875\n# end of day 2\nord-3;11/30/2026;east;2010\"",
"ck": "assert(/sed/.test(code) && /-E/.test(code), \"Use sed with -E.\");\nassert(/\\\\3-\\\\1-\\\\2/.test(code), \"Reorder the date groups as \\\\3-\\\\1-\\\\2.\");\nassert(out.trim() === \"ord-1,2026-11-28,east,1250\\nord-2,2026-11-29,west,875\\nord-3,2026-11-30,east,2010\", \"Check the three lines.\");",
"h": "sed -E -e '/^#/d' -e '/^$/d' -e 's/;/,/g' -e 's|([0-9]{2})/([0-9]{2})/([0-9]{4})|\\3-\\1-\\2|'",
"s": "#!/usr/bin/env bash\n\nexport_csv=\"# exported by POS v2\nord-1;11/28/2026;east;1250\n\nord-2;11/29/2026;west;875\n# end of day 2\nord-3;11/30/2026;east;2010\"\necho \"$export_csv\" | sed -E -e '/^#/d' -e '/^$/d' -e 's/;/,/g' -e 's|([0-9]{2})/([0-9]{2})/([0-9]{4})|\\3-\\1-\\2|'",
"deeper": "<p>Using <code>|</code> as the delimiter in the date substitution avoids escaping every <code>/</code> in the pattern. Any character works: <code>s#a#b#</code>, <code>s,a,b,</code>.</p>\n<p>The <code>sed -i</code> difference has broken countless scripts copied from Linux tutorials onto Macs (macOS treats the next argument as the backup suffix, so the sed script itself gets eaten). <code>-i.bak</code>, or writing to a temp file and moving it, works everywhere.</p>",
"terms": [
[
"sed",
"The stream editor."
],
[
"substitution",
"s/pattern/replacement/flags."
],
[
"address",
"A line number, range or regex selecting which lines a command applies to."
],
[
"backreference",
"\\1, \\2... referring to captured groups."
]
],
"mistakes": [
"sed -i 's/...' on a Mac.",
"Forgetting g to replace every match.",
"Basic-regex \\+ and \\( instead of -E."
],
"recap": [
"s/a/b/g, -E with \\1.",
"n with p to select lines.",
"/regex/d to delete.",
"i.bak for portable in-place edits."
],
"qs": [
{
"q": "What's printed?",
"w": "First match only.",
"p": 1,
"c": "echo \"aaa\" | sed 's/a/b/'",
"a": "baa"
},
{
"q": "What's printed?",
"w": "Groups reordered.",
"p": 1,
"c": "echo \"2026-11-30\" | sed -E 's/([0-9]+)-([0-9]+)-([0-9]+)/\\3.\\2.\\1/'",
"a": "30.11.2026"
},
{
"q": "What's printed?",
"w": "-n plus p prints just line 2.",
"p": 1,
"c": "printf 'a\\nb\\nc\\n' | sed -n '2p'",
"a": "b"
},
{
"q": "Which form of in-place editing works on both macOS and Linux sed?",
"w": "Attached backup suffix.",
"o": [
"sed -i.bak 's/a/b/' file",
"sed -i 's/a/b/' file",
"sed --in-place file"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Comment line deleted.",
"p": 1,
"c": "printf 'x\\n#y\\nz\\n' | sed '/^#/d' | paste -sd' ' -",
"a": "x z"
},
{
"q": "Which flag makes s/// replace every match on a line?",
"w": "Global.",
"o": [
"g",
"a",
"e"
],
"a": 0
}
],
"exOut": "oats tea tea\noats oats oats\n(555) 123-4567\ntwo three four\nzone=east\nrate=725\na b\n/opt/homebrew/bin/php\nPrice: $3.49\nedited: zone=west, backup: zone=east"
},
{
"t": "awk basics",
"m": 14,
"b": "<p><code>awk</code> is a small programming language for columns of text. It reads input line by line, splits each line into fields <code>$1</code>, <code>$2</code>…, and runs <code>pattern { action }</code> rules:</p>\n<pre><code>awk '{ print $2 }'                       # second field of every line\nawk -F, '$3 &gt; 1000 { print $1 }'          # comma-separated; a condition as the pattern\nawk '/ERROR/ { n++ } END { print n }'     # count matching lines\nawk 'NR &gt; 1'                             # skip the header (default action: print the line)\nawk -F, '{ total += $3 } END { printf \"%.2f\\n\", total / 100 }'\nawk -v rate=725 '{ print $1 * rate }'    # pass shell values in with -v</code></pre>\n<table><tr><th>Variable</th><th>Meaning</th></tr>\n<tr><td><code>$0</code></td><td>the whole line</td></tr><tr><td><code>$1</code>…<code>$NF</code></td><td>fields; <code>$NF</code> is the last</td></tr><tr><td><code>NR</code> / <code>NF</code></td><td>record (line) number / number of fields</td></tr><tr><td><code>FS</code> / <code>OFS</code></td><td>input / output field separator</td></tr><tr><td><code>BEGIN</code> / <code>END</code></td><td>rules run before the first line / after the last</td></tr></table>\n<ul><li>awk numbers are floating point, but integers up to 2<sup>53</sup> are exact; for cents use <code>int()</code> when dividing.</li><li>Built-ins: <code>length</code>, <code>substr</code>, <code>index</code>, <code>split</code>, <code>sub</code>, <code>gsub</code>, <code>match</code>, <code>toupper</code>, <code>tolower</code>, <code>sprintf</code>.</li><li>Put awk programs in single quotes and pass shell variables with <code>-v</code>, never by splicing them into the program text.</li><li>macOS has the original \"one true awk\"; Linux usually has gawk or mawk. Plain POSIX awk, as used here, behaves the same in all of them.</li></ul>",
"ex": "#!/usr/bin/env bash\n\norders=\"id,zone,cents\nord-1,east,1250\nord-2,west,875\nord-3,east,2010\nord-4,north,610\"\necho \"$orders\" | awk -F, 'NR > 1 { print $1, $3 }'\necho \"$orders\" | awk -F, 'NR > 1 && $3 > 1000 { print $1 \" is big\" }'\necho \"$orders\" | awk -F, 'NR > 1 { total += $3; n++ } END { printf \"%d orders, $%d.%02d\\n\", n, int(total / 100), total % 100 }'\necho \"$orders\" | awk -F, 'NR == 1 { print NF \" columns: \" $0 }'\necho \"rolled oats large\" | awk '{ print $NF, length($0), toupper(substr($1, 1, 1)) substr($1, 2) }'\necho \"$orders\" | awk -F, -v OFS=' | ' 'NR > 1 { $1 = $1; print }'\nmin=1000\necho \"$orders\" | awk -F, -v min=\"$min\" 'NR > 1 && $3 >= min { c++ } END { print c \" orders >= \" min }'\necho \"a-b-c\" | awk '{ n = split($0, parts, \"-\"); print n, parts[2] }'\necho \"SKU-1042 costs 3.49\" | awk '{ gsub(/[0-9]/, \"#\"); print }'",
"task": "<p>The starter's shifts have columns <code>driver,minutes,deliveries</code> with a header. With one awk program (<code>-F,</code>, skipping the header with <code>NR &gt; 1</code>), print each driver's line as <code>Ana 240 min 7 deliveries $82.75</code> using <code>printf</code>, where pay is <code>int((minutes * 1850 + 30) / 60) + deliveries * 125</code> cents; and in <code>END</code> print <code>2 shifts, total $134.00</code>.</p>",
"st": "#!/usr/bin/env bash\n\nshifts=\"driver,minutes,deliveries\nAna,240,7\nBen,150,4\"",
"ck": "assert(/awk -F,/.test(code) && /NR\\s*>\\s*1/.test(code) && /END/.test(code), \"Use awk -F, with NR > 1 and an END block.\");\nassert(out.trim() === \"Ana 240 min 7 deliveries $82.75\\nBen 150 min 4 deliveries $51.25\\n2 shifts, total $134.00\", \"Check the three lines.\");",
"h": "pay = int(($2 * 1850 + 30) / 60) + $3 * 125; total += pay; printf \"%s %d min %d deliveries $%d.%02d\\n\", $1, $2, $3, int(pay / 100), pay % 100",
"s": "#!/usr/bin/env bash\n\nshifts=\"driver,minutes,deliveries\nAna,240,7\nBen,150,4\"\necho \"$shifts\" | awk -F, '\nNR > 1 {\n    pay = int(($2 * 1850 + 30) / 60) + $3 * 125\n    total += pay\n    n++\n    printf \"%s %d min %d deliveries $%d.%02d\\n\", $1, $2, $3, int(pay / 100), pay % 100\n}\nEND {\n    printf \"%d shifts, total $%d.%02d\\n\", n, int(total / 100), total % 100\n}'",
"deeper": "<p>awk is named after its authors, Alfred Aho, Peter Weinberger and Brian Kernighan (the K of K&amp;R C), who wrote it at Bell Labs in 1977. It's still the fastest way to answer \"sum column 3 grouped by column 2\" about a file, and it's available on every Mac and Linux machine without installing anything.</p>\n<p>In the example, <code>$1 = $1</code> forces awk to rebuild the line with the new <code>OFS</code>; just printing <code>$0</code> would show the original separators.</p>",
"terms": [
[
"awk",
"A pattern-action language for processing fields in text."
],
[
"field",
"A column of a line, $1, $2... ($0 is the whole line)."
],
[
"NR / NF",
"The current line number / field count."
],
[
"BEGIN / END",
"Rules run before input / after all input."
],
[
"-v",
"Passes a shell value into an awk variable."
]
],
"mistakes": [
"Double-quoting awk programs (the shell eats $1).",
"Splicing shell variables into the program instead of -v.",
"Forgetting int() when dividing cents."
],
"recap": [
"awk -F, 'pattern { action }'.",
"$1..$NF, NR, NF.",
"BEGIN/END, accumulators.",
"v name=\"$value\"."
],
"qs": [
{
"q": "What's printed?",
"w": "Last field and field count.",
"p": 1,
"c": "echo \"a b c d\" | awk '{ print $NF, NF }'",
"a": "d 4"
},
{
"q": "What's printed?",
"w": "The average.",
"p": 1,
"c": "printf '5\\n10\\n15\\n' | awk '{ s += $1 } END { print s / NR }'",
"a": "10"
},
{
"q": "What's printed?",
"w": "Comma-separated.",
"p": 1,
"c": "echo \"x,y,z\" | awk -F, '{ print $2 }'",
"a": "y"
},
{
"q": "How should a shell variable be passed into awk?",
"w": "Safe and clear.",
"o": [
"With -v name=\"$value\"",
"By putting $value inside the single-quoted program",
"awk reads shell variables automatically"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A pattern with the default action (print).",
"p": 1,
"c": "printf 'a\\nb\\nc\\n' | awk 'NR == 2'",
"a": "b"
},
{
"q": "Which awk variable holds the current line number?",
"w": "Number of records.",
"o": [
"NR",
"NF",
"FS"
],
"a": 0
}
],
"exOut": "ord-1 1250\nord-2 875\nord-3 2010\nord-4 610\nord-1 is big\nord-3 is big\n4 orders, $47.45\n3 columns: id,zone,cents\nlarge 17 Rolled\nord-1 | east | 1250\nord-2 | west | 875\nord-3 | east | 2010\nord-4 | north | 610\n2 orders >= 1000\n3 b\nSKU-#### costs #.##"
},
{
"t": "awk for aggregation",
"m": 14,
"b": "<p>awk's arrays are associative (like bash's <code>declare -A</code>, but built in), which makes \"group by\" reports one-liners:</p>\n<pre><code>awk -F, '{ sum[$2] += $3 } END { for (z in sum) print z, sum[z] }' orders.csv | sort\nawk '{ count[$1]++ } END { for (k in count) print count[k], k }' | sort -k1,1nr -k2,2\nawk -F, '!seen[$1]++' orders.csv            # first line for each id (dedupe by a field)\nawk -F, 'NR == FNR { price[$1] = $2; next } { print $1, $2 * price[$1] }' prices.csv orders.csv   # join two files</code></pre>\n<ul><li><code>for (k in arr)</code> visits keys in an unspecified order: pipe the output to <code>sort</code>.</li><li><code>(k in arr)</code> tests membership without creating the key; <code>arr[k]</code> on its own creates it (empty).</li><li><code>NR == FNR</code> is true only while reading the first file (FNR resets per file): the standard idiom for loading a lookup table.</li><li><code>next</code> skips to the next line; <code>delete arr[k]</code> removes a key.</li><li>Rounding half up in awk: <code>int(x + 0.5)</code> for positive values, or keep integers and use <code>int((a + b / 2) / b)</code>.</li></ul>",
"ex": "#!/usr/bin/env bash\n\norders=\"ord-1,east,1250\nord-2,west,875\nord-3,east,2010\nord-4,north,610\nord-2,west,875\"\necho \"$orders\" | awk -F, '{ sum[$2] += $3; n[$2]++ } END { for (z in sum) print z, n[z], sum[z] }' | sort\necho \"---\"\necho \"$orders\" | awk -F, '!seen[$1]++' | cut -d, -f1 | paste -sd' ' -\necho \"$orders\" | awk -F, '!seen[$1]++ { total += $3 } END { print \"deduped total\", total }'\nprices=$(printf 'OATS,349\\nTEA,450\\n')\ncart=$(printf 'OATS,2\\nTEA,1\\nRICE,1\\n')\nawk -F, 'NR == FNR { price[$1] = $2; next }\n         ($1 in price) { print $1, $2 * price[$1]; next }\n         { print $1, \"unknown sku\" }' <(echo \"$prices\") <(echo \"$cart\")\necho \"$orders\" | awk -F, '{ c[$2]++ } END { for (z in c) print c[z], z }' | sort -k1,1nr -k2,2 | head -n 1",
"task": "<p>From the tips log (<code>driver,zone,tip</code>), with awk arrays: print total tips per zone sorted by zone (<code>east 2570</code>, <code>north 610</code>, <code>west 1175</code>); then the average tip per driver, rounded half up with integer arithmetic (<code>int((sum + n / 2) / n)</code> is fine for these values), sorted by driver: <code>Ana 857</code>, <code>Ben 588</code>, <code>Cy 610</code>.</p>",
"st": "#!/usr/bin/env bash\n\ntips=\"Ana,east,450\nBen,west,300\nAna,east,875\nCy,north,610\nAna,east,1245\nBen,west,875\"",
"ck": "assert(/awk -F,/.test(code) && /\\[\\$2\\]/.test(code) && /\\[\\$1\\]/.test(code), \"Group by $2 and by $1 with awk arrays.\");\nassert(/sort/.test(code), \"Sort the awk output.\");\nassert(out.trim() === \"east 2570\\nnorth 610\\nwest 1175\\nAna 857\\nBen 588\\nCy 610\", \"Check the six lines.\");",
"h": "awk -F, '{ s[$1] += $3; n[$1]++ } END { for (d in s) print d, int((s[d] + n[d] / 2) / n[d]) }' | sort",
"s": "#!/usr/bin/env bash\n\ntips=\"Ana,east,450\nBen,west,300\nAna,east,875\nCy,north,610\nAna,east,1245\nBen,west,875\"\necho \"$tips\" | awk -F, '{ zone[$2] += $3 } END { for (z in zone) print z, zone[z] }' | sort\necho \"$tips\" | awk -F, '{ s[$1] += $3; n[$1]++ } END { for (d in s) print d, int((s[d] + n[d] / 2) / n[d]) }' | sort",
"deeper": "<p>Ana's average is 2570 / 3 = 856.67, which rounds to 857; Ben's 1175 / 2 = 587.5 rounds half up to 588. The formula adds half the divisor before truncating, the same half-up rule used in every course's money code.</p>\n<p><code>!seen[$1]++</code> is a beloved awk idiom: the first time a key appears, <code>seen[$1]</code> is 0 (false), so <code>!</code> makes the pattern true and the line prints; the <code>++</code> then makes later lines with that key false.</p>",
"terms": [
[
"awk array",
"A built-in associative array."
],
[
"(k in arr)",
"Membership test without creating the key."
],
[
"NR == FNR",
"True only while reading the first file."
],
[
"!seen[k]++",
"Prints only the first line for each key."
]
],
"mistakes": [
"Expecting for (k in arr) to be ordered.",
"Testing membership with arr[k] (creates the key).",
"Floating-point rounding surprises with printf \"%.0f\" (banker's rounding on some systems)."
],
"recap": [
"sum[$2] += $3, count[$1]++.",
"for (k in arr) ... | sort.",
"NR == FNR for lookups.",
"Integer half-up rounding."
],
"qs": [
{
"q": "What's printed?",
"w": "Grouped sum.",
"p": 1,
"c": "printf 'a 1\\nb 2\\na 3\\n' | awk '{ s[$1] += $2 } END { print s[\"a\"] }'",
"a": "4"
},
{
"q": "What's printed?",
"w": "First occurrence of each.",
"p": 1,
"c": "printf 'x\\ny\\nx\\nz\\nx\\n' | awk '!seen[$0]++' | paste -sd' ' -",
"a": "x y z"
},
{
"q": "What's printed?",
"w": "Two distinct keys.",
"p": 1,
"c": "printf 'a\\nb\\na\\n' | awk '{ c[$1]++ } END { print length(c) }'",
"a": "2"
},
{
"q": "In what order does for (k in arr) visit keys?",
"w": "Like bash's associative arrays.",
"o": [
"Unspecified; sort the output if order matters",
"Insertion order",
"Alphabetical"
],
"a": 0
},
{
"q": "What does the pattern NR == FNR select when awk reads two files?",
"w": "FNR restarts per file.",
"o": [
"Lines of the first file only",
"Lines that are identical in both files",
"The last line of each file"
],
"a": 0
},
{
"q": "Which statement skips to the next input line in awk?",
"w": "next.",
"o": [
"next",
"continue",
"skip"
],
"a": 0
}
],
"exOut": "east 2 3260\nnorth 1 610\nwest 2 1750\n---\nord-1 ord-2 ord-3 ord-4\ndeduped total 4745\nOATS 698\nTEA 450\nRICE unknown sku\n2 east"
},
{
"t": "Level project: a sales-analytics pipeline",
"m": 40,
"project": true,
"b": "<p>The analytics pipeline from the C++, Rust and PHP courses, as a shell pipeline built around awk. Input is the same raw sales log the PHP course parsed with a regex. Requirements:</p>\n<ul><li>Validate lines with <code>grep -E</code> against the full line format and count any that don't match (the log has none, but the script must cope).</li><li>Parse with awk: split the <code>category/item</code> field with <code>split</code>, convert <code>1.29</code> to cents without floating point (split on the dot), and skip refunds (qty ≤ 0).</li><li>Reports, each a small awk program piped to <code>sort</code>: revenue by category; top 3 items by units (descending, ties by name); average receipt value over distinct receipts, rounded half up; categories over $20 or <code>none</code>.</li></ul>\n<pre><code>bakery $17.97\ndairy $19.41\nproduce $15.30\ntop items: apples 8, yogurt 6, milk 3\naverage receipt $8.78\nover $20: none</code></pre>",
"ex": "#!/usr/bin/env bash\n\nline=\"2026-11-27 09:14 #1 produce/apples 3 @ 1.29\"\necho \"$line\" | awk '{\n    split($4, ci, \"/\")\n    split($7, money, \".\")\n    cents = money[1] * 100 + money[2]\n    print ci[1], ci[2], $5, cents, substr($3, 2)\n}'",
"task": "<p>Implement the pipeline for the log in the starter. A good structure: one awk program that normalises valid sale lines into <code>receipt category item qty cents</code> records (stored in a variable), then a separate awk + sort command per report.</p>",
"st": "#!/usr/bin/env bash\n\nlog=\"2026-11-27 09:14 #1 produce/apples 3 @ 1.29\n2026-11-27 09:14 #1 dairy/milk 1 @ 3.89\n2026-11-27 10:02 #2 bakery/bagels 2 @ 5.99\n2026-11-27 11:30 #3 produce/kale 2 @ 2.49\n2026-11-27 12:05 #4 dairy/yogurt -1 @ 1.29\n2026-11-27 12:40 #5 dairy/yogurt 6 @ 1.29\n2026-11-28 08:55 #6 bakery/bread 1 @ 5.99\n2026-11-28 08:55 #6 produce/apples 5 @ 1.29\n2026-11-28 09:20 #7 dairy/milk 2 @ 3.89\"",
"ck": "assert(/grep -E/.test(code), \"Validate lines with grep -E.\");\nassert(/awk/.test(code) && /split\\(/.test(code), \"Parse with awk and split().\");\nassert(/sort -k2,2nr -k1,1/.test(code) || /sort -k1,1nr -k2,2/.test(code) || /sort -k3,3nr/.test(code) || /sort -k2,2nr/.test(code), \"Rank items with a numeric sort.\");\nassert(out.trim() === \"bakery $17.97\\ndairy $19.41\\nproduce $15.30\\ntop items: apples 8, yogurt 6, milk 3\\naverage receipt $8.78\\nover $20: none\", \"Check the report line by line.\");",
"h": "avg=$(echo \"$sales\" | awk '{ t += $4 * $5; r[$1] = 1 } END { n = length(r); print int((t + int(n / 2)) / n) }')",
"s": "#!/usr/bin/env bash\n\nlog=\"2026-11-27 09:14 #1 produce/apples 3 @ 1.29\n2026-11-27 09:14 #1 dairy/milk 1 @ 3.89\n2026-11-27 10:02 #2 bakery/bagels 2 @ 5.99\n2026-11-27 11:30 #3 produce/kale 2 @ 2.49\n2026-11-27 12:05 #4 dairy/yogurt -1 @ 1.29\n2026-11-27 12:40 #5 dairy/yogurt 6 @ 1.29\n2026-11-28 08:55 #6 bakery/bread 1 @ 5.99\n2026-11-28 08:55 #6 produce/apples 5 @ 1.29\n2026-11-28 09:20 #7 dairy/milk 2 @ 3.89\"\n\nreadonly LINE_RE='^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2} #[0-9]+ [a-z]+/[a-z]+ -?[0-9]+ @ [0-9]+\\.[0-9]{2}$'\n\nmoney() {\n    printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 ))\n}\n\nbad=$(echo \"$log\" | grep -cvE \"$LINE_RE\")\n(( bad > 0 )) && echo \"skipped $bad malformed lines\" >&2\n\nsales=$(echo \"$log\" | grep -E \"$LINE_RE\" | awk '{\n    split($4, ci, \"/\")\n    split($7, m, \".\")\n    if ($5 > 0) print substr($3, 2), ci[1], ci[2], $5, m[1] * 100 + m[2]\n}')\n\nwhile read -r category cents; do\n    echo \"$category $(money \"$cents\")\"\ndone < <(echo \"$sales\" | awk '{ rev[$2] += $4 * $5 } END { for (c in rev) print c, rev[c] }' | sort)\n\ntop=$(echo \"$sales\" | awk '{ units[$3] += $4 } END { for (i in units) print i, units[i] }' \\\n    | sort -k2,2nr -k1,1 | head -n 3 | paste -sd, - | sed 's/,/, /g')\necho \"top items: $top\"\n\navg=$(echo \"$sales\" | awk '{ t += $4 * $5; r[$1] = 1 } END { n = length(r); print int((t + int(n / 2)) / n) }')\necho \"average receipt $(money \"$avg\")\"\n\nover=$(echo \"$sales\" | awk '{ rev[$2] += $4 * $5 } END { for (c in rev) if (rev[c] > 2000) print c }' | sort | paste -sd, -)\necho \"over \\$20: ${over:-none}\"",
"deeper": "<p>Same log, same report as the C++, Rust and PHP versions. The shell design is a pipeline of single-purpose stages: validate (grep), normalise (awk), aggregate (awk), order (sort), format (bash). Each stage can be tested on its own by running the script up to that point, which is how shell pipelines are usually debugged.</p>\n<p>Splitting <code>1.29</code> on the dot and computing <code>1 * 100 + 29</code> avoids floating point entirely; the regex guarantees exactly two decimals, so the arithmetic is exact.</p>",
"terms": [
[
"normalisation",
"Converting raw input into a clean, regular record format."
],
[
"staged pipeline",
"A process built from small, independently testable steps."
],
[
"distinct count",
"length(r) after r[key] = 1 for each record."
]
],
"mistakes": [
"Counting the refund's receipt.",
"Parsing prices with floating point.",
"Forgetting to sort awk's for-in output."
],
"recap": [
"grep -E to validate.",
"awk split() to parse.",
"Group with awk arrays, order with sort.",
"Format money in bash."
],
"mac": "<p>On your Mac, save the log as <code>sales.log</code> and replace <code>echo \"$log\"</code> with <code>&lt; sales.log</code>. Add a report of revenue by day using the date field (<code>$1</code>).</p>",
"qs": [
{
"q": "How many units of apples were sold?",
"w": "3 + 5.",
"a": "8"
},
{
"q": "Why split 1.29 on the dot instead of multiplying by 100?",
"w": "Exactness.",
"o": [
"Integer arithmetic on the two parts is exact; floating point can be off by a cent",
"awk can't multiply decimals",
"It's faster"
],
"a": 0
},
{
"q": "How many distinct receipts are counted for the average?",
"w": "Receipt 4 was a refund.",
"a": "6"
},
{
"q": "Why is sort needed after awk's END loop?",
"w": "Deterministic output.",
"o": [
"for (k in arr) visits keys in an unspecified order",
"awk prints in reverse",
"sort removes duplicates"
],
"a": 0
},
{
"q": "What does ${over:-none} print when no category is over $20?",
"w": "Default for empty.",
"o": [
"none",
"An empty line",
"over"
],
"a": 0
},
{
"q": "What's the produce revenue in cents?",
"w": "387 + 498 + 645.",
"a": "1530"
}
],
"exOut": "produce apples 3 129 1"
}
],
"predict": [
{
"c": "echo \"a,b,,d\" | awk -F, '{ print NF }'",
"o": [
"4",
"3"
],
"a": "4",
"why": "Empty fields count."
},
{
"c": "echo \"hello world\" | sed 's/o/0/g' | tr 'a-z' 'A-Z'",
"o": [
"HELL0 W0RLD",
"HELLO WORLD"
],
"a": "HELL0 W0RLD",
"why": "sed first, then tr."
},
{
"c": "printf 'b\\na\\nb\\n' | uniq | paste -sd' ' -",
"o": [
"b a b",
"a b"
],
"a": "b a b",
"why": "Adjacent duplicates only."
},
{
"c": "echo \"x=1;y=2\" | awk -F';' '{ split($2, kv, \"=\"); print kv[2] }'",
"o": [
"2",
"y"
],
"a": "2",
"why": "The second field, split on =."
},
{
"c": "printf '3\\n1\\n2\\n' | awk '{ s = s $1 } END { print s }'",
"o": [
"312",
"6"
],
"a": "312",
"why": "Juxtaposition concatenates strings."
},
{
"c": "echo \"ord-77,ord-1002\" | grep -oE 'ord-[0-9]{4}'",
"o": [
"ord-1002",
"ord-77"
],
"a": "ord-1002",
"why": "Exactly four digits."
},
{
"c": "printf 'a b\\n' | awk '{ $1 = \"X\"; print }'",
"o": [
"X b",
"X"
],
"a": "X b",
"why": "Assigning a field rebuilds the line."
},
{
"c": "echo \"3.49\" | awk '{ split($1, p, \".\"); print p[1] * 100 + p[2] }'",
"o": [
"349",
"349.00"
],
"a": "349",
"why": "Integer parts."
},
{
"c": "printf 'x\\n#y\\n' | grep -v '^#' | wc -l | tr -d ' '",
"o": [
"1",
"2"
],
"a": "1",
"why": "The comment is removed."
},
{
"c": "echo \"AbC\" | tr 'A-Z' 'a-z' | rev",
"o": [
"cba",
"abc"
],
"a": "cba",
"why": "Lowercase, then reversed."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\nprintf 'tea\\noats\\ntea\\nmilk\\ntea\\n' | uniq -c | sort -rn | head -n 1 | awk '{ print $2, $1 }'",
"o": "tea 3",
"tip": "uniq only merges adjacent lines, so tea is counted in pieces. Sort before uniq -c.",
"fix": "#!/usr/bin/env bash\nprintf 'tea\\noats\\ntea\\nmilk\\ntea\\n' | sort | uniq -c | sort -rn | head -n 1 | awk '{ print $2, $1 }'"
},
{
"c": "#!/usr/bin/env bash\nmin=1000\nprintf 'ord-1 1250\\nord-3 875\\n' | awk '$2 > $min { print $1 }'",
"o": "ord-1",
"tip": "Inside single quotes, $min is awk's field number min (unset, so 0): $2 is compared with the whole line, and nothing prints. Pass the shell value with -v.",
"fix": "#!/usr/bin/env bash\nmin=1000\nprintf 'ord-1 1250\\nord-3 875\\n' | awk -v min=\"$min\" '$2 > min { print $1 }'"
},
{
"c": "#!/usr/bin/env bash\necho \"price 3x49 and 3.49\" | grep -oE '3.49' | paste -sd' ' -",
"o": "3.49",
"tip": ". matches any character, so 3x49 matches too. Escape the dot (or use grep -F).",
"fix": "#!/usr/bin/env bash\necho \"price 3x49 and 3.49\" | grep -oE '3\\.49' | paste -sd' ' -"
},
{
"c": "#!/usr/bin/env bash\nprintf 'MILK\\r\\nOATS\\r\\n' | grep -c '^OATS$'",
"o": "1",
"tip": "The Windows \\r at the end of each line stops $ from matching. Strip it with tr -d '\\r'.",
"fix": "#!/usr/bin/env bash\nprintf 'MILK\\r\\nOATS\\r\\n' | tr -d '\\r' | grep -c '^OATS$'"
},
{
"c": "#!/usr/bin/env bash\necho \"tea tea tea\" | sed 's/tea/oats/'",
"o": "oats oats oats",
"tip": "Without the g flag only the first match on each line is replaced.",
"fix": "#!/usr/bin/env bash\necho \"tea tea tea\" | sed 's/tea/oats/g'"
},
{
"c": "#!/usr/bin/env bash\nprintf 'id,cents\\nord-1,1250\\nord-2,875\\n' | awk -F, '{ total += $2 } END { print \"orders \" NR \", total \" total }'",
"o": "orders 2, total 2125",
"tip": "The header line is counted as an order. Skip it with NR > 1 and count rows yourself.",
"fix": "#!/usr/bin/env bash\nprintf 'id,cents\\nord-1,1250\\nord-2,875\\n' | awk -F, 'NR > 1 { total += $2; n++ } END { print \"orders \" n \", total \" total }'"
},
{
"c": "#!/usr/bin/env bash\nprintf 'a 10\\nb 9\\nc 100\\n' | sort -k2 | head -n 1",
"o": "b 9",
"tip": "Without n, the numbers sort as text, so 10 comes first. Sort numerically on that field.",
"fix": "#!/usr/bin/env bash\nprintf 'a 10\\nb 9\\nc 100\\n' | sort -k2,2n | head -n 1"
},
{
"c": "#!/usr/bin/env bash\necho 1205 | awk '{ printf \"$%d.%d\\n\", $1 / 100, $1 % 100 }'",
"o": "$12.05",
"tip": "%d for the cents drops the leading zero (12.5). Pad with %02d.",
"fix": "#!/usr/bin/env bash\necho 1205 | awk '{ printf \"$%d.%02d\\n\", $1 / 100, $1 % 100 }'"
}
]
});
