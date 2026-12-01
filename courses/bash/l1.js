/* generated from course-src/bash/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Arrays, input and functions",
"blurb": "Structuring scripts: indexed arrays and the \"${arr[@]}\" rule, associative arrays as maps, reading lines and fields safely with read, here-docs and mapfile, functions with arguments, local variables and return statuses, returning values through output, printf -v and namerefs, and sorting with sort, ending with an inventory tracker.",
"lessons": [
{
"t": "Indexed arrays",
"m": 14,
"b": "<p>An array holds a list of strings, so values with spaces stay intact:</p>\n<pre><code>tips=(450 320 875)\ntips+=(610)                       # append\necho \"${tips[0]}\"                 # first element\necho \"${#tips[@]}\"                # count: 4\necho \"${tips[-1]}\"                # last (bash 4.3+)\nfor t in \"${tips[@]}\"; do ...     # every element, each as one word\necho \"${tips[@]:1:2}\"             # slice: 320 875\nunset 'tips[1]'                   # remove: leaves a gap in the indexes\necho \"${!tips[@]}\"                # the indexes: 0 2 3</code></pre>\n<ul><li><strong>Always write <code>\"${arr[@]}\"</code></strong> with quotes to pass elements as separate words; it's the array version of quoting variables.</li><li><code>\"${arr[*]}\"</code> joins elements into one string, separated by the first character of <code>IFS</code> (a space by default): <code>(IFS=,; echo \"${arr[*]}\")</code> prints a CSV line.</li><li><code>$arr</code> alone means <code>${arr[0]}</code>, a common accident.</li><li>Arrays can't be nested, and a function can't return one directly (later this level).</li></ul>",
"ex": "#!/usr/bin/env bash\n\ntips=(450 320 875)\ntips+=(610)\necho \"first ${tips[0]}, last ${tips[-1]}, count ${#tips[@]}\"\necho \"slice ${tips[@]:1:2}\"\nnames=(\"Ana Ruiz\" \"Ben Ng\")\nprintf '[%s]\\n' \"${names[@]}\"\nprintf '(%s)\\n' ${names[@]}\necho \"just \\$names: $names\"\n(IFS=,; echo \"${tips[*]}\")\nunset 'tips[1]'\necho \"indexes now: ${!tips[*]}\"\ntips=(\"${tips[@]}\")\necho \"renumbered: ${!tips[*]} -> ${tips[*]}\"\ntotal=0\nfor t in \"${tips[@]}\"; do (( total += t )); done\necho \"total $total\"",
"task": "<p>Today's deliveries in tenths of a mile: <code>miles=(32 75 11 120 44)</code>. Append 28. Print the count and total in tenths (<code>6 310</code>); remove the longest trip (find its index with a loop, then <code>unset</code> and renumber with <code>miles=(\"${miles[@]}\")</code>) and print the list joined with commas using <code>IFS</code> in a subshell (<code>32,75,11,44,28</code>); then print the first two: <code>first 32 second 75</code>.</p>",
"st": "#!/usr/bin/env bash\n\nmiles=(32 75 11 120 44)",
"ck": "assert(/miles\\+=\\(/.test(code), \"Append with miles+=(...).\");\nassert(/unset/.test(code) && /miles=\\(\"\\$\\{miles\\[@\\]\\}\"\\)/.test(code), \"Remove with unset and renumber with miles=(\\\"${miles[@]}\\\").\");\nassert(/IFS=,/.test(code), \"Join with IFS=,.\");\nassert(out.trim() === \"6 310\\n32,75,11,44,28\\nfirst 32 second 75\", \"Check the three lines.\");",
"h": "max_i=0; for i in \"${!miles[@]}\"; do (( miles[i] > miles[max_i] )) && max_i=$i; done",
"s": "#!/usr/bin/env bash\n\nmiles=(32 75 11 120 44)\nmiles+=(28)\ntotal=0\nfor m in \"${miles[@]}\"; do (( total += m )); done\necho \"${#miles[@]} $total\"\nmax_i=0\nfor i in \"${!miles[@]}\"; do\n    (( miles[i] > miles[max_i] )) && max_i=$i\ndone\nunset \"miles[$max_i]\"\nmiles=(\"${miles[@]}\")\n(IFS=,; echo \"${miles[*]}\")\necho \"first ${miles[0]} second ${miles[1]}\"",
"deeper": "<p>Arrays exist precisely to solve word splitting. Building a command's arguments as an array (<code>args=(-n \"$name\" --zone \"$zone\")</code>, then <code>cmd \"${args[@]}\"</code>) is the safe way to assemble options that may contain spaces; stuffing them into one string variable and expanding it unquoted is the classic broken alternative.</p>\n<p>The parentheses around <code>(IFS=,; echo ...)</code> run it in a subshell, so the changed <code>IFS</code> doesn't leak into the rest of the script.</p>",
"terms": [
[
"indexed array",
"A list of strings addressed by integer index."
],
[
"\"${arr[@]}\"",
"Expands to each element as a separate word."
],
[
"\"${arr[*]}\"",
"Joins elements with the first character of IFS."
],
[
"${!arr[@]}",
"The array's indexes (or keys)."
]
],
"mistakes": [
"Unquoted ${arr[@]}.",
"$arr meaning only the first element.",
"Assuming indexes stay contiguous after unset."
],
"recap": [
"arr=(a b c), arr+=(d).",
"\"${arr[@]}\", ${#arr[@]}, ${arr[@]:i:n}.",
"unset 'arr[i]' leaves gaps.",
"IFS join with [*] in a subshell."
],
"qs": [
{
"q": "What's printed?",
"w": "Count and second element.",
"p": 1,
"c": "a=(x y z)\necho \"${#a[@]} ${a[1]}\"",
"a": "3 y"
},
{
"q": "What's printed?",
"w": "Quoted [@] keeps elements whole.",
"p": 1,
"c": "a=(\"a b\" c)\nfor x in \"${a[@]}\"; do echo -n \"[$x]\"; done\necho",
"a": "[a b][c]"
},
{
"q": "What's printed?",
"w": "unset leaves a gap.",
"p": 1,
"c": "a=(1 2 3)\nunset 'a[0]'\necho \"${!a[*]}\"",
"a": "1 2"
},
{
"q": "What does $arr (no index) expand to?",
"w": "A common accident.",
"o": [
"The first element, ${arr[0]}",
"All elements",
"The element count"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Joined with IFS's first character.",
"p": 1,
"c": "a=(red green blue)\n(IFS=-; echo \"${a[*]}\")",
"a": "red-green-blue"
},
{
"q": "Why build command arguments in an array instead of a string?",
"w": "\"${args[@]}\".",
"o": [
"Each argument stays one word even if it contains spaces",
"Arrays run faster",
"Strings can't hold dashes"
],
"a": 0
}
],
"exOut": "first 450, last 610, count 4\nslice 320 875\n[Ana Ruiz]\n[Ben Ng]\n(Ana)\n(Ruiz)\n(Ben)\n(Ng)\njust $names: Ana Ruiz\n450,320,875,610\nindexes now: 0 2 3\nrenumbered: 0 1 2 -> 450 875 610\ntotal 1935"
},
{
"t": "Associative arrays",
"m": 14,
"b": "<p>Bash 4+ has <strong>associative arrays</strong> (maps from string keys to values). They must be declared:</p>\n<pre><code>declare -A stock=([OATS]=20 [RICE]=6)\nstock[MILK]=10\n(( stock[OATS] -= 8 ))\necho \"${stock[OATS]}\"\n[[ -v stock[TEA] ]] || echo \"no TEA key\"\nunset 'stock[RICE]'\nfor sku in \"${!stock[@]}\"; do ...     # keys: in NO particular order\necho \"${#stock[@]}\"                    # number of keys</code></pre>\n<ul><li><strong>Key order is unspecified</strong>, and may change between bash versions. For any output, sort the keys: <code>printf '%s\\n' \"${!stock[@]}\" | sort</code>.</li><li>Reading a missing key gives an empty string; in arithmetic it counts as 0, so <code>(( counts[$w]++ ))</code> works as a counter.</li><li>Forgetting <code>declare -A</code> silently creates an <em>indexed</em> array where every text key evaluates to index 0, a confusing bug.</li><li>Inside functions, <code>local -A</code> declares a local map.</li></ul>",
"ex": "#!/usr/bin/env bash\n\ndeclare -A stock=([OATS]=20 [RICE]=6)\nstock[MILK]=10\n(( stock[OATS] -= 8 ))\necho \"OATS ${stock[OATS]}, keys ${#stock[@]}\"\n[[ -v stock[TEA] ]] || echo \"no TEA key\"\nunset 'stock[RICE]'\nfor sku in $(printf '%s\\n' \"${!stock[@]}\" | sort); do\n    echo \"$sku=${stock[$sku]}\"\ndone\ndeclare -A counts=()\nfor w in oats tea oats milk oats tea; do\n    (( counts[$w]++ ))\ndone\nprintf '%s\\n' \"${!counts[@]}\" | sort | while read -r w; do\n    echo \"$w ${counts[$w]}\"\ndone\noops=()\noops[OATS]=1\noops[TEA]=2\necho \"without declare -A: ${#oops[@]} element, OATS=${oops[OATS]}\"",
"task": "<p>Count deliveries per zone from <code>zones=(north east north west east north)</code> in a <code>declare -A</code> map with <code>(( ))</code>, then print each zone and count with the keys sorted alphabetically (<code>east 2</code>, <code>north 3</code>, <code>west 1</code>), then <code>south: no</code> using <code>[[ -v ]]</code>.</p>",
"st": "#!/usr/bin/env bash\n\nzones=(north east north west east north)",
"ck": "assert(/declare -A/.test(code), \"Declare the map with declare -A.\");\nassert(/sort/.test(code), \"Sort the keys.\");\nassert(/\\[\\[\\s*-v/.test(code), \"Test the key with [[ -v ]].\");\nassert(out.trim() === \"east 2\\nnorth 3\\nwest 1\\nsouth: no\", \"Check the four lines.\");",
"h": "for z in $(printf '%s\\n' \"${!counts[@]}\" | sort); do echo \"$z ${counts[$z]}\"; done",
"s": "#!/usr/bin/env bash\n\nzones=(north east north west east north)\ndeclare -A counts=()\nfor z in \"${zones[@]}\"; do\n    (( counts[$z]++ ))\ndone\nfor z in $(printf '%s\\n' \"${!counts[@]}\" | sort); do\n    echo \"$z ${counts[$z]}\"\ndone\n[[ -v counts[south] ]] && echo \"south: yes\" || echo \"south: no\"",
"deeper": "<p><code>for z in $(... | sort)</code> relies on word splitting, which is safe here only because zone names contain no spaces. For keys that might, read the sorted keys line by line: <code>while IFS= read -r z; do ...; done &lt; &lt;(printf '%s\\n' \"${!counts[@]}\" | sort)</code>. That <code>&lt;(...)</code> is process substitution, covered in Level 3.</p>\n<p>Associative arrays don't exist in macOS's built-in bash 3.2, which is one of the main reasons this course needs Homebrew's bash 5.</p>",
"terms": [
[
"associative array",
"A map from string keys to values (declare -A)."
],
[
"[[ -v name[key] ]]",
"Tests whether a key exists."
],
[
"${!map[@]}",
"The map's keys, in unspecified order."
]
],
"mistakes": [
"Missing declare -A.",
"Printing keys without sorting.",
"Unquoted keys with spaces in subscripts."
],
"recap": [
"declare -A m=([k]=v).",
"m[k]=v, ${m[k]}, (( m[k]++ )).",
"[[ -v m[k] ]], unset 'm[k]'.",
"Sort keys for output."
],
"qs": [
{
"q": "What's printed?",
"w": "Replacing doesn't add a key.",
"p": 1,
"c": "declare -A m=([a]=1 [b]=2)\nm[a]=5\necho \"${m[a]} ${#m[@]}\"",
"a": "5 2"
},
{
"q": "What's printed?",
"w": "Missing keys count as 0.",
"p": 1,
"c": "declare -A c=()\nfor x in a b a a; do (( c[$x]++ )); done\necho \"${c[a]}\"",
"a": "3"
},
{
"q": "In what order does \"${!map[@]}\" list keys?",
"w": "Hash order.",
"o": [
"Unspecified; sort them for predictable output",
"Insertion order",
"Alphabetical"
],
"a": 0
},
{
"q": "What's printed?",
"w": "No y key.",
"p": 1,
"c": "declare -A m=([x]=1)\n[[ -v m[y] ]] && echo has || echo missing",
"a": "missing"
},
{
"q": "What happens if you use text keys without declare -A?",
"w": "Silent bug.",
"o": [
"bash makes an indexed array and every text key becomes index 0",
"An error is shown",
"It works the same"
],
"a": 0
},
{
"q": "Which declare option creates an associative array?",
"w": "Lowercase -a is indexed.",
"a": "-A"
}
],
"exOut": "OATS 12, keys 3\nno TEA key\nMILK=10\nOATS=12\nmilk 1\noats 3\ntea 2\nwithout declare -A: 1 element, OATS=2"
},
{
"t": "Reading input: read, here-docs and mapfile",
"m": 14,
"b": "<p><code>read</code> reads one line from standard input into variables:</p>\n<pre><code>read -r name                               # whole line into name\nIFS=, read -r sku qty price &lt;&lt;&lt; \"OATS,2,349\"   # split on commas; the last variable gets the rest\nread -r -a parts &lt;&lt;&lt; \"a b c\"              # into an array\n\nwhile IFS= read -r line; do                # THE way to process lines\n    ...\ndone &lt; orders.txt\n\nmapfile -t lines &lt; orders.txt              # all lines into an array (bash 4+), -t strips newlines</code></pre>\n<p>A <strong>here-doc</strong> feeds a block of text to a command:</p>\n<pre><code>cat &lt;&lt;EOF                 # expands $vars\nOrder for $name\nEOF\ncat &lt;&lt;'EOF'               # quoted delimiter: completely literal\n$literal\nEOF\ncat &lt;&lt;-EOF                # - strips leading TABS (not spaces)</code></pre>\n<ul><li>Always use <code>-r</code>, or backslashes in the input are treated as escapes.</li><li><code>IFS= read -r line</code> keeps leading and trailing spaces; plain <code>read</code> trims them.</li><li>A final line without a newline is read but <code>read</code> returns failure: <code>while IFS= read -r line || [[ -n $line ]]</code> handles it.</li><li>Piping into <code>while read</code> runs the loop in a subshell, so variables set inside are lost (Level 3 shows the fix); redirecting with <code>&lt;</code> or <code>&lt;&lt;&lt;</code> doesn't.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nIFS=, read -r sku qty price <<< \"OATS,2,349\"\necho \"$sku x$qty at $price\"\nIFS=, read -r first rest <<< \"a,b,c,d\"\necho \"first=$first rest=$rest\"\nread -r -a parts <<< \"rolled oats large\"\necho \"${#parts[@]} words, last ${parts[-1]}\"\nread -r raw <<< 'C:\\new\\tips'\necho \"with -r: $raw\"\nn=0\nwhile IFS= read -r line; do\n    (( n++ ))\n    printf '%d: [%s]\\n' \"$n\" \"$line\"\ndone <<'EOF'\n  indented line\n$NOT_EXPANDED\nEOF\nname=\"Nigel\"\ncat <<EOF\nOrder for $name: $(( 2 * 349 )) cents\nEOF\nmapfile -t lines <<< $'oats\\ntea\\nrice'\necho \"mapfile read ${#lines[@]} lines: ${lines[*]}\"\nprintf 'no newline at end' | { while IFS= read -r l || [[ -n $l ]]; do echo \"got: $l\"; done; }",
"task": "<p>Parse the driver roster in the starter (a here-doc with lines <code>name|zone|deliveries</code>) with <code>while IFS='|' read -r ...</code>. Skip blank lines and comment lines starting with <code>#</code>. Print each driver as <code>Ana (east): 14</code> and keep a running total, then <code>total 35 across 3 drivers</code>.</p>",
"st": "#!/usr/bin/env bash\n\nroster=$(cat <<'EOF'\n# name|zone|deliveries\nAna|east|14\n\nBen|west|9\nCy|north|12\nEOF\n)",
"ck": "assert(/IFS='\\|'\\s*read -r/.test(code) || /IFS=\"\\|\"\\s*read -r/.test(code), \"Split on | with IFS='|' read -r.\");\nassert(out.trim() === \"Ana (east): 14\\nBen (west): 9\\nCy (north): 12\\ntotal 35 across 3 drivers\", \"Check the four lines.\");",
"h": "[[ -z $name || $name == \\#* ]] && continue",
"s": "#!/usr/bin/env bash\n\nroster=$(cat <<'EOF'\n# name|zone|deliveries\nAna|east|14\n\nBen|west|9\nCy|north|12\nEOF\n)\ntotal=0\ncount=0\nwhile IFS='|' read -r name zone deliveries; do\n    [[ -z $name || $name == \\#* ]] && continue\n    echo \"$name ($zone): $deliveries\"\n    (( total += deliveries ))\n    (( ++count ))\ndone <<< \"$roster\"\necho \"total $total across $count drivers\"",
"deeper": "<p>The while-read loop is the shell's fundamental data-processing pattern: it handles files far larger than memory, one line at a time. For heavy numeric work on big files, though, <code>awk</code> (Level 2) is much faster, because bash executes each loop iteration in its interpreter.</p>\n<p><code>$'oats\\ntea'</code> is ANSI-C quoting: inside <code>$'...'</code>, backslash escapes like <code>\\n</code> and <code>\\t</code> become real characters.</p>",
"terms": [
[
"read -r",
"Reads a line without treating backslashes as escapes."
],
[
"here-doc",
"<<EOF ... EOF, inline text fed to a command."
],
[
"mapfile / readarray",
"Reads lines into an array."
],
[
"$'...'",
"ANSI-C quoting with backslash escapes."
]
],
"mistakes": [
"read without -r.",
"Forgetting IFS= when spaces matter.",
"Losing variables set in a piped while loop."
],
"recap": [
"IFS=, read -r a b c <<< \"$s\".",
"while IFS= read -r line; do ...; done < file.",
"<<EOF versus <<'EOF'.",
"mapfile -t arr."
],
"qs": [
{
"q": "What's printed?",
"w": "The last variable gets the rest.",
"p": 1,
"c": "IFS=: read -r a b <<< \"x:y:z\"\necho \"$b\"",
"a": "y:z"
},
{
"q": "What's printed?",
"w": "Quoted delimiter: literal.",
"p": 1,
"c": "v=5\ncat <<'EOF'\n$v\nEOF",
"a": "$v"
},
{
"q": "What's printed?",
"w": "One element per line.",
"p": 1,
"c": "mapfile -t a <<< $'1\\n2\\n3'\necho \"${#a[@]}\"",
"a": "3"
},
{
"q": "Why use read -r?",
"w": "Raw input.",
"o": [
"Without it, backslashes in the input are treated as escape characters",
"It reads faster",
"It's required for IFS to work"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Default IFS trims whitespace.",
"p": 1,
"c": "read -r x <<< \"   padded   \"\necho \"[$x]\"",
"a": "[padded]"
},
{
"q": "What does <<- do in a here-doc?",
"w": "Tabs only.",
"o": [
"Strips leading tab characters from each line",
"Strips leading spaces",
"Makes the here-doc literal"
],
"a": 0
}
],
"exOut": "OATS x2 at 349\nfirst=a rest=b,c,d\n3 words, last large\nwith -r: C:\\new\\tips\n1: [  indented line]\n2: [$NOT_EXPANDED]\nOrder for Nigel: 698 cents\nmapfile read 3 lines: oats tea rice\ngot: no newline at end"
},
{
"t": "Functions",
"m": 14,
"b": "<p>Functions group commands and take arguments like little scripts:</p>\n<pre><code>line_total() {\n    local cents=$1 qty=${2:-1}       # local: visible only inside the function\n    echo $(( cents * qty ))\n}\n\nline_total 349 2                     # prints 698\ntotal=$(line_total 349 2)            # capture the output</code></pre>\n<table><tr><th>Inside a function</th><th>Meaning</th></tr>\n<tr><td><code>$1</code> … <code>$9</code>, <code>${10}</code></td><td>positional arguments</td></tr><tr><td><code>$#</code></td><td>number of arguments</td></tr><tr><td><code>\"$@\"</code></td><td>all arguments, each as one word (always quote it)</td></tr><tr><td><code>shift</code></td><td>drop <code>$1</code>, moving the others down</td></tr><tr><td><code>return N</code></td><td>exit status 0–255 (not a value!)</td></tr><tr><td><code>$FUNCNAME</code></td><td>the function's name</td></tr></table>\n<ul><li>Variables are <strong>global by default</strong>, even inside functions. Declare everything with <code>local</code>.</li><li>Functions \"return\" data by printing it (captured with <code>$( )</code>), and success or failure with their status. Don't confuse the two: <code>return 698</code> gives status 186 (698 mod 256).</li><li>Define functions before calling them; the script runs top to bottom.</li><li>Errors go to standard error: <code>echo \"error: ...\" &gt;&amp;2</code>.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nline_total() {\n    local cents=$1 qty=${2:-1}\n    echo $(( cents * qty ))\n}\n\ncount_args() {\n    echo \"$FUNCNAME got $# args: $(printf '<%s>' \"$@\")\"\n}\n\nsum_all() {\n    local total=0\n    while (( $# > 0 )); do\n        (( total += $1 ))\n        shift\n    done\n    echo \"$total\"\n}\n\nleak() { leaked=\"I am global\"; local kept=\"I am local\"; }\n\necho \"$(line_total 349 2) $(line_total 450)\"\ncount_args \"a b\" c\nsum_all 100 200 300\nleak\necho \"leaked=[$leaked] kept=[$kept]\"\nwrong() { return 698; }\nwrong\necho \"status $?\"\nis_sku() { [[ $1 =~ ^[A-Z]{2,8}$ ]]; }\nis_sku OATS && echo \"OATS is a sku\"\nis_sku oats || echo \"oats is not\"",
"task": "<p>Write <code>tip_share()</code> taking <code>pool hours total_hours [round_up]</code> (all integers) that prints <code>pool * hours / total_hours</code>, adding 1 when the fourth argument is <code>up</code> and there's a remainder; and <code>pool_total()</code> that sums any number of arguments with a <code>for t in \"$@\"</code> loop. Use <code>local</code> for every variable. Print <code>pool_total 1250 875 2010</code> (<code>4135</code>), then the share for 6 of 17 hours (<code>1459</code>), then with <code>up</code> (<code>1460</code>).</p>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/local/.test(code), \"Use local variables.\");\nassert(/\"\\$@\"/.test(code), \"Loop over \\\"$@\\\".\");\nassert(out.trim() === \"4135\\n1459\\n1460\", \"Print 4135, 1459, 1460.\");",
"h": "local pool=$1 hours=$2 total=$3 mode=${4:-}; local share=$(( pool * hours / total )); [[ $mode == up ]] && (( pool * hours % total )) && (( share++ ))",
"s": "#!/usr/bin/env bash\n\ntip_share() {\n    local pool=$1 hours=$2 total=$3 mode=${4:-}\n    local share=$(( pool * hours / total ))\n    if [[ $mode == up ]] && (( pool * hours % total != 0 )); then\n        (( ++share ))\n    fi\n    echo \"$share\"\n}\n\npool_total() {\n    local sum=0 t\n    for t in \"$@\"; do\n        (( sum += t ))\n    done\n    echo \"$sum\"\n}\n\npool=$(pool_total 1250 875 2010)\necho \"$pool\"\ntip_share \"$pool\" 6 17\ntip_share \"$pool\" 6 17 up",
"deeper": "<p>Same numbers as the function lessons in the other courses. The shell's model, though, is unlike theirs: a function is a mini program with arguments, an output stream and an exit status, which is why it composes so naturally with pipes: <code>pool_total 1 2 3 | tee total.txt</code>.</p>\n<p>Capturing output with <code>$( )</code> runs the function in a <strong>subshell</strong>: any global it changes is lost. That's usually what you want for \"pure\" helpers; the next lesson covers the alternatives when it isn't.</p>",
"terms": [
[
"positional parameters",
"$1, $2... the arguments to a script or function."
],
[
"\"$@\"",
"All arguments, each preserved as one word."
],
[
"local",
"Declares a variable visible only inside the function."
],
[
"return",
"Sets a function's exit status (0-255)."
]
],
"mistakes": [
"Missing local (functions clobber globals).",
"Using return for data.",
"Unquoted $@ or $*."
],
"recap": [
"name() { ...; }.",
"$1, $#, \"$@\", shift.",
"local everything.",
"Print data, return status."
],
"qs": [
{
"q": "What's printed?",
"w": "\"b c\" is one argument.",
"p": 1,
"c": "f() { echo \"$#\"; }\nf a \"b c\" d",
"a": "3"
},
{
"q": "What's printed?",
"w": "Variables are global by default.",
"p": 1,
"c": "x=1\nf() { x=2; }\nf\necho \"$x\"",
"a": "2"
},
{
"q": "What's printed?",
"w": "local keeps it inside.",
"p": 1,
"c": "x=1\nf() { local x=2; }\nf\necho \"$x\"",
"a": "1"
},
{
"q": "What does return 300 set the status to?",
"w": "Statuses are 0-255.",
"o": [
"44 (300 mod 256)",
"300",
"An error"
],
"a": 0
},
{
"q": "What's printed?",
"w": "shift drops the first argument.",
"p": 1,
"c": "f() { shift; echo \"$1\"; }\nf a b c",
"a": "b"
},
{
"q": "How should a function give back a computed value?",
"w": "return is for status.",
"o": [
"Print it and capture with $(...)",
"return the value",
"Set $?"
],
"a": 0
}
],
"exOut": "698 450\ncount_args got 2 args: <a b><c>\n600\nleaked=[I am global] kept=[]\nstatus 186\nOATS is a sku\noats is not"
},
{
"t": "Returning values without subshells",
"m": 12,
"b": "<p><code>$(func)</code> is clean but has costs: it starts a subshell (slow in big loops) and the function can't change the caller's variables. Two alternatives:</p>\n<pre><code># printf -v / a variable name passed in\nmoney() {                      # money VAR CENTS\n    printf -v \"$1\" '$%d.%02d' $(( $2 / 100 )) $(( $2 % 100 ))\n}\nmoney label 1205; echo \"$label\"        # $12.05\n\n# namerefs (bash 4.3+): a local name that IS the caller's variable\nadd_item() {\n    local -n cart_ref=$1               # cart_ref now refers to the caller's array\n    cart_ref+=(\"$2\")\n}\ncart=(); add_item cart OATS; add_item cart TEA\necho \"${#cart[@]}\"                    # 2</code></pre>\n<ul><li>Namerefs are how a function \"returns\" or modifies an array or associative array.</li><li>Pick nameref names unlikely to clash with the caller's variable (<code>local -n out=$1</code> breaks if the caller's variable is also called <code>out</code>: a circular reference).</li><li>For most helpers, <code>$( )</code> is simpler and fine; reach for these in hot loops or when updating collections.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nmoney() {\n    printf -v \"$1\" '$%d.%02d' $(( $2 / 100 )) $(( $2 % 100 ))\n}\n\nadd_item() {\n    local -n cart_ref=$1\n    cart_ref+=(\"$2\")\n}\n\nsplit_hm() {\n    local -n h_ref=$1 m_ref=$2\n    h_ref=$(( $3 / 60 ))\n    m_ref=$(( $3 % 60 ))\n}\n\nstock_add() {\n    local -n stock_ref=$1\n    (( stock_ref[$2] += $3 ))\n}\n\nmoney label 1205\necho \"$label\"\ncart=()\nadd_item cart OATS\nadd_item cart \"TEA BAGS\"\nprintf '[%s]' \"${cart[@]}\"\necho\nsplit_hm hours mins 515\necho \"${hours}h ${mins}m\"\ndeclare -A stock=([OATS]=10)\nstock_add stock OATS 5\nstock_add stock MILK 2\necho \"OATS ${stock[OATS]} MILK ${stock[MILK]}\"\ncounter=0\nbump() { (( counter++ )); }\nx=$(bump)\necho \"after \\$(bump): $counter\"\nbump\necho \"after bump: $counter\"",
"task": "<p>Write <code>record_sale()</code> taking the names of two associative arrays (stock and sold) plus a SKU and quantity, using namerefs: if stock is short it prints <code>only N on hand</code> to standard error (<code>&gt;&amp;2</code>) and returns 1, otherwise it subtracts from stock, adds to sold and returns 0. Starting from <code>stock=([OATS]=20 [MILK]=2)</code>, sell OATS 8, MILK 3 and OATS 4 (printing <code>sell MILK 3: only 2 on hand</code> for the failure by prefixing the error in the caller), then print <code>OATS 8 MILK 2 sold OATS 12</code>.</p>",
"st": "#!/usr/bin/env bash\n\ndeclare -A stock=([OATS]=20 [MILK]=2)\ndeclare -A sold=()",
"ck": "assert(/local -n/.test(code), \"Use namerefs (local -n).\");\nassert(/>&2/.test(code), \"Print the error to standard error.\");\nassert(out.trim() === \"sell MILK 3: only 2 on hand\\nOATS 8 MILK 2 sold OATS 12\", \"Check both lines.\");",
"h": "if ! err=$(record_sale stock sold \"$sku\" \"$qty\" 2>&1); then ... — careful: $( ) runs in a subshell, so call it directly and capture stderr another way: record_sale stock sold MILK 3 2> >(...) or print the prefix inside.",
"s": "#!/usr/bin/env bash\n\ndeclare -A stock=([OATS]=20 [MILK]=2)\ndeclare -A sold=()\n\nrecord_sale() {\n    local -n stock_ref=$1 sold_ref=$2\n    local sku=$3 qty=$4\n    local have=${stock_ref[$sku]:-0}\n    if (( have < qty )); then\n        echo \"sell $sku $qty: only $have on hand\" >&2\n        return 1\n    fi\n    (( stock_ref[$sku] -= qty ))\n    (( sold_ref[$sku] += qty ))\n    return 0\n}\n\nrecord_sale stock sold OATS 8\nrecord_sale stock sold MILK 3\nrecord_sale stock sold OATS 4\necho \"OATS ${stock[OATS]} MILK ${stock[MILK]} sold OATS ${sold[OATS]}\"",
"deeper": "<p>The task's trap is deliberate: calling <code>record_sale</code> inside <code>$( )</code> to capture its message would run it in a subshell, so its changes to <code>stock</code> and <code>sold</code> would vanish. That's why the error message goes to stderr (which Terminal shows) while the function is called directly. The example's <code>bump</code> shows the same effect with a counter.</p>\n<p>Namerefs arrived in bash 4.3 (2014); macOS's bash 3.2 lacks them, another reason for Homebrew's bash.</p>",
"terms": [
[
"nameref",
"A variable (local -n) that refers to another variable by name."
],
[
"printf -v VAR",
"Writes formatted output into the named variable."
],
[
"subshell",
"A child copy of the shell; its variable changes don't return."
]
],
"mistakes": [
"Capturing a function that must modify globals with $( ).",
"Nameref names that clash with the caller's variable.",
"Writing errors to stdout where they get captured as data."
],
"recap": [
"printf -v \"$1\" for scalar results.",
"local -n ref=$1 for arrays and maps.",
"$( ) runs a subshell.",
"Errors to >&2."
],
"qs": [
{
"q": "What's printed?",
"w": "The subshell's change is lost.",
"p": 1,
"c": "n=0\ninc() { (( n++ )); }\nx=$(inc)\necho \"$n\"",
"a": "0"
},
{
"q": "What's printed?",
"w": "printf -v into the named variable.",
"p": 1,
"c": "set_it() { printf -v \"$1\" '%s!' \"$2\"; }\nset_it msg hi\necho \"$msg\"",
"a": "hi!"
},
{
"q": "What's printed?",
"w": "The nameref modified the caller's array.",
"p": 1,
"c": "push() { local -n a=$1; a+=(\"$2\"); }\nlist=(x)\npush list y\necho \"${list[*]}\"",
"a": "x y"
},
{
"q": "Which option makes a local variable a nameref?",
"w": "local -n ref=$1.",
"a": "-n"
},
{
"q": "Why is $(func) a problem for functions that update global state?",
"w": "Subshell isolation.",
"o": [
"It runs the function in a subshell, so the changes are discarded",
"It's slower only",
"$( ) can't call functions"
],
"a": 0
},
{
"q": "Where should a function send error messages?",
"w": "So they aren't captured as data.",
"o": [
"Standard error, with >&2",
"Standard output",
"A global variable only"
],
"a": 0
}
],
"exOut": "$12.05\n[OATS][TEA BAGS]\n8h 35m\nOATS 15 MILK 2\nafter $(bump): 0\nafter bump: 1"
},
{
"t": "Sorting and dispatching",
"m": 14,
"b": "<p>The <code>sort</code> command orders lines, and its options make it a small database engine:</p>\n<pre><code>sort                       # alphabetical\nsort -n                    # numeric          sort -r   reverse\nsort -u                    # unique lines\nsort -t, -k3,3n            # by the 3rd comma-separated field, numerically\nsort -k2,2nr -k1,1         # by field 2 descending numerically, then field 1\nprintf '%s\\n' \"${arr[@]}\" | sort         # sorting an array's elements\nmapfile -t sorted &lt; &lt;(printf '%s\\n' \"${arr[@]}\" | sort -n)</code></pre>\n<p><strong>Dispatch</strong>: turning a command name into a function call. A <code>case</code> works; so does calling a function whose name is built from input, after checking it exists:</p>\n<pre><code>on_recv() { ...; }\non_sell() { ...; }\nif declare -F \"on_$event\" &gt; /dev/null; then\n    \"on_$event\" \"$sku\" \"$qty\"\nelse\n    echo \"unknown event $event\" &gt;&amp;2\nfi</code></pre>\n<ul><li>Always give <code>-k</code> a start <em>and</em> end field (<code>-k2,2</code>); <code>-k2</code> sorts from field 2 to the end of the line.</li><li><code>sort</code> order for mixed case and punctuation depends on the locale; set <code>LC_ALL=C</code> for byte order when it matters.</li><li><code>head -n 3</code> after a sort gives \"top N\".</li></ul>",
"ex": "#!/usr/bin/env bash\n\nprintf '%s\\n' 349 899 120 1000 | sort | tr '\\n' ' '\necho\nprintf '%s\\n' 349 899 120 1000 | sort -n | tr '\\n' ' '\necho\nprintf 'TEA 4\\nOATS 8\\nMILK 8\\nRICE 1\\n' | sort -k2,2nr -k1,1 | head -n 3\nprintf 'ord-2,east,875\\nord-1,west,1250\\nord-3,east,300\\n' | sort -t, -k3,3n | cut -d, -f1 | tr '\\n' ' '\necho\nprintf 'b\\na\\nb\\nc\\na\\n' | sort -u | tr '\\n' ' '\necho\nprices=(349 899 120)\nmapfile -t sorted < <(printf '%s\\n' \"${prices[@]}\" | sort -n)\necho \"sorted array: ${sorted[*]}\"\n\non_hello() { echo \"hello, $1\"; }\non_bye() { echo \"bye, $1\"; }\nfor cmd in hello bye shout; do\n    if declare -F \"on_$cmd\" > /dev/null; then\n        \"on_$cmd\" Nigel\n    else\n        echo \"unknown command $cmd\"\n    fi\ndone",
"task": "<p>Given drivers and deliveries in <code>declare -A drivers=([Ana]=42 [Ben]=57 [Cy]=42 [Dee]=61)</code>, print the names alphabetically on one line (<code>Ana Ben Cy Dee</code>), then a leaderboard sorted by deliveries descending and name ascending using <code>sort -k2,2nr -k1,1</code>, one per line: <code>Dee 61</code>, <code>Ben 57</code>, <code>Ana 42</code>, <code>Cy 42</code>. Then dispatch the commands <code>top</code> and <code>bottom</code> to functions <code>cmd_top</code> (prints the leader's name) and <code>cmd_bottom</code> (prints the last name), and print <code>unknown: middle</code> for a third, using <code>declare -F</code>.</p>",
"st": "#!/usr/bin/env bash\n\ndeclare -A drivers=([Ana]=42 [Ben]=57 [Cy]=42 [Dee]=61)",
"ck": "assert(/sort -k2,2nr -k1,1/.test(code), \"Sort with sort -k2,2nr -k1,1.\");\nassert(/declare -F/.test(code), \"Check functions with declare -F.\");\nassert(out.trim() === \"Ana Ben Cy Dee\\nDee 61\\nBen 57\\nAna 42\\nCy 42\\nDee\\nCy\\nunknown: middle\", \"Check the output.\");",
"h": "mapfile -t board < <(for n in \"${!drivers[@]}\"; do echo \"$n ${drivers[$n]}\"; done | sort -k2,2nr -k1,1)",
"s": "#!/usr/bin/env bash\n\ndeclare -A drivers=([Ana]=42 [Ben]=57 [Cy]=42 [Dee]=61)\nprintf '%s\\n' \"${!drivers[@]}\" | sort | paste -sd' ' -\nmapfile -t board < <(for n in \"${!drivers[@]}\"; do echo \"$n ${drivers[$n]}\"; done | sort -k2,2nr -k1,1)\nprintf '%s\\n' \"${board[@]}\"\n\ncmd_top() { echo \"${board[0]% *}\"; }\ncmd_bottom() { echo \"${board[-1]% *}\"; }\nfor cmd in top bottom middle; do\n    if declare -F \"cmd_$cmd\" > /dev/null; then\n        \"cmd_$cmd\"\n    else\n        echo \"unknown: $cmd\"\n    fi\ndone",
"deeper": "<p>Shell sorting works on <em>text lines</em>, so the trick is always the same: print one record per line with the sort key in a known field, sort, then read the lines back. It's the shell version of Go's <code>slices.SortFunc</code> and PHP's <code>uksort</code> with the spaceship operator, and multi-key sorts are just several <code>-k</code> options.</p>\n<p><code>paste -sd' ' -</code> joins lines with spaces; the trailing <code>-</code> (standard input) is required by macOS's paste.</p>",
"terms": [
[
"sort -k",
"Sorts by a key field range."
],
[
"-n / -r / -u",
"Numeric, reverse, unique."
],
[
"declare -F",
"Lists or tests defined functions."
],
[
"dispatch",
"Calling a handler chosen by a name at run time."
]
],
"mistakes": [
"k2 without an end field.",
"Sorting numbers without -n.",
"Calling \"on_$input\" without checking the function exists."
],
"recap": [
"printf one record per line | sort | read back.",
"t, -k2,2nr -k1,1.",
"mapfile -t arr < <(...).",
"declare -F for safe dispatch."
],
"qs": [
{
"q": "What's printed?",
"w": "Alphabetical: \"10\" < \"100\" < \"9\".",
"p": 1,
"c": "printf '10\\n9\\n100\\n' | sort | head -n 1",
"a": "10"
},
{
"q": "What's printed?",
"w": "Numeric order.",
"p": 1,
"c": "printf '10\\n9\\n100\\n' | sort -n | tail -n 1",
"a": "100"
},
{
"q": "What's printed?",
"w": "Field 2, numeric, descending.",
"p": 1,
"c": "printf 'a 2\\nb 3\\nc 1\\n' | sort -k2,2nr | head -n 1",
"a": "b 3"
},
{
"q": "Why give -k both a start and an end, as in -k2,2?",
"w": "Precise keys.",
"o": [
"-k2 alone sorts from field 2 to the end of the line",
"-k2 is invalid",
"It's faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "f is defined.",
"p": 1,
"c": "f() { :; }\ndeclare -F f > /dev/null && echo yes || echo no",
"a": "yes"
},
{
"q": "Which sort option removes duplicate lines?",
"w": "Unique.",
"o": [
"-u",
"-d",
"-x"
],
"a": 0
}
],
"exOut": "1000 120 349 899 \n120 349 899 1000 \nMILK 8\nOATS 8\nTEA 4\nord-3 ord-2 ord-1 \na b c \nsorted array: 120 349 899\nhello, Nigel\nbye, Nigel\nunknown command shout"
},
{
"t": "Level project: an inventory tracker",
"m": 35,
"project": true,
"b": "<p>The stockroom tracker from the Go, Rust and PHP courses, in bash. Each log line is <code>EVENT SKU QTY</code>: <code>recv</code>, <code>sell</code>, <code>adjust</code> (signed correction) or <code>count</code> (a recount). Requirements:</p>\n<ul><li>Stock and units sold in associative arrays.</li><li>Dispatch each event to a function <code>on_recv</code>, <code>on_sell</code>, <code>on_adjust</code>, <code>on_count</code>, checked with <code>declare -F</code>. A handler prints an error message and returns 1 on failure; selling more than on hand changes nothing.</li><li>Validate quantities with a regex (<code>adjust</code> may be negative). Errors print as <code>line N: message</code>, and processing continues.</li><li>Report SKUs alphabetically with <code>LOW</code> under 5, the top 2 sellers (units descending, then SKU) with <code>sort</code>, and the error count.</li></ul>\n<pre><code>line 4: sell RICE 9: only 6 on hand\nline 7: unknown event \"restock\"\nline 9: bad quantity \"two\"\nMILK 3 LOW\nOATS 14\nRICE 6\nTEA 2 LOW\ntop sellers: OATS 8, MILK 7\n3 errors</code></pre>",
"ex": "#!/usr/bin/env bash\n\ndeclare -A stock=()\non_recv() { (( stock[$1] += $2 )); }\non_sell() {\n    local have=${stock[$1]:-0}\n    if (( have < $2 )); then\n        echo \"only $have on hand\"\n        return 1\n    fi\n    (( stock[$1] -= $2 ))\n}\non_recv OATS 5\nmsg=$(on_sell OATS 9) || echo \"failed: $msg\"\necho \"OATS ${stock[OATS]}\"",
"task": "<p>Implement the tracker for the log in the starter so the report matches. Note the example's <code>msg=$(on_sell ...)</code> captures the message, which is fine for a <em>failed</em> sale (nothing changes), but a successful one would be lost in the subshell: call handlers directly and have them print their message to a variable another way, or print the whole error line inside the handler.</p>",
"st": "#!/usr/bin/env bash\n\nevents=\"recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2\"",
"ck": "assert(/declare -A/.test(code), \"Keep stock in an associative array.\");\nassert(/declare -F/.test(code), \"Dispatch with declare -F.\");\nassert(/sort -k2,2nr -k1,1/.test(code), \"Rank sellers with sort -k2,2nr -k1,1.\");\nassert(out.trim() === \"line 4: sell RICE 9: only 6 on hand\\nline 7: unknown event \\\"restock\\\"\\nline 9: bad quantity \\\"two\\\"\\nMILK 3 LOW\\nOATS 14\\nRICE 6\\nTEA 2 LOW\\ntop sellers: OATS 8, MILK 7\\n3 errors\", \"Check the report line by line.\");",
"h": "Let handlers set a global error variable: on_sell() { if ...; then err=\"only $have on hand\"; return 1; fi ... } and print \"line $n: $line: $err\" in the loop.",
"s": "#!/usr/bin/env bash\n\nevents=\"recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2\"\n\nreadonly REORDER_POINT=5\ndeclare -A stock=() sold=()\nerr=\"\"\n\non_recv() { (( stock[$1] += $2 )); return 0; }\non_adjust() { (( stock[$1] += $2 )); return 0; }\non_count() { stock[$1]=$2; return 0; }\non_sell() {\n    local have=${stock[$1]:-0}\n    if (( have < $2 )); then\n        err=\"only $have on hand\"\n        return 1\n    fi\n    (( stock[$1] -= $2 ))\n    (( sold[$1] += $2 ))\n    return 0\n}\n\nerrors=0\nn=0\nwhile read -r event sku qty; do\n    (( ++n ))\n    if ! declare -F \"on_$event\" > /dev/null; then\n        echo \"line $n: unknown event \\\"$event\\\"\"\n        (( ++errors ))\n        continue\n    fi\n    if [[ ! $qty =~ ^-?[0-9]+$ ]]; then\n        echo \"line $n: bad quantity \\\"$qty\\\"\"\n        (( ++errors ))\n        continue\n    fi\n    if [[ $qty == -* ]]; then\n        q=$(( -10#${qty#-} ))\n    else\n        q=$(( 10#$qty ))\n    fi\n    if ! \"on_$event\" \"$sku\" \"$q\"; then\n        echo \"line $n: $event $sku $qty: $err\"\n        (( ++errors ))\n    fi\ndone <<< \"$events\"\n\nfor sku in $(printf '%s\\n' \"${!stock[@]}\" | sort); do\n    if (( stock[$sku] < REORDER_POINT )); then\n        echo \"$sku ${stock[$sku]} LOW\"\n    else\n        echo \"$sku ${stock[$sku]}\"\n    fi\ndone\ntop=$(for sku in \"${!sold[@]}\"; do echo \"$sku ${sold[$sku]}\"; done | sort -k2,2nr -k1,1 | head -n 2 | paste -sd, - | sed 's/,/, /g')\necho \"top sellers: $top\"\necho \"$errors errors\"",
"deeper": "<p>Compare the dispatch tables: Go's map of funcs, PHP's array of closures, and here functions named by convention and found with <code>declare -F</code>. The shell has no first-class functions, but function names are just strings, which is enough.</p>\n<p>The <code>$(( -10#${qty#-} ))</code> line applies the leading-zero rule safely to signed quantities: <code>10#</code> can't follow a minus sign inside the digits, so the sign is stripped, the digits forced to base 10, and the sign put back as unary minus. Handlers end with <code>return 0</code> because <code>(( stock[x] += 0 ))</code> would otherwise \"fail\" when the result is 0.</p>",
"terms": [
[
"dispatch by name",
"Building a function name from input and calling it."
],
[
"reorder point",
"The stock level that triggers a reorder."
],
[
"paste -sd, -",
"Joins lines with commas."
]
],
"mistakes": [
"Running state-changing handlers inside $( ).",
"Associative keys printed unsorted.",
"Arithmetic on unvalidated \"two\"."
],
"recap": [
"declare -A for state.",
"declare -F before calling \"on_$event\".",
"Validate with =~, convert with 10#.",
"sort -k for rankings."
],
"mac": "<p>On your Mac, save the events in <code>events.txt</code> and change the loop's input to <code>done &lt; events.txt</code>. Add a <code>return</code> event (customer returns add stock back): one new function, no other changes.</p>",
"qs": [
{
"q": "How much OATS stock is left after recv 20, sell 8 and adjust 2?",
"w": "20 - 8 + 2.",
"a": "14"
},
{
"q": "Why must handlers not run inside $( ) here?",
"w": "State lives in the main shell.",
"o": [
"The subshell would discard their changes to the stock arrays",
"$( ) can't call functions",
"It would print twice"
],
"a": 0
},
{
"q": "What's TEA's stock after recv 6 and count 2?",
"w": "count replaces.",
"a": "2"
},
{
"q": "Why do handlers end with return 0?",
"w": "(( x += 0 )) fails when x is 0.",
"o": [
"An arithmetic command whose result is 0 returns status 1, which would look like a failure",
"bash requires it",
"To print a newline"
],
"a": 0
},
{
"q": "Which command checks that on_restock exists before calling it?",
"w": "-F lists functions.",
"o": [
"declare -F on_restock",
"type -q on_restock",
"test -f on_restock"
],
"a": 0
},
{
"q": "How is the tie between equal units broken in top sellers?",
"w": "The second key.",
"o": [
"By SKU alphabetically, with -k1,1",
"By line order",
"Randomly"
],
"a": 0
}
],
"exOut": "failed: only 5 on hand\nOATS 5"
}
],
"predict": [
{
"c": "a=(3 1 2)\nb=(\"${a[@]}\")\nb[0]=9\necho \"${a[0]} ${b[0]}\"",
"o": [
"3 9",
"9 9"
],
"a": "3 9",
"why": "Arrays are copied."
},
{
"c": "declare -A m=([x]=1)\necho \"[${m[y]}] $(( m[y] + 5 ))\"",
"o": [
"[] 5",
"An error"
],
"a": "[] 5",
"why": "Missing keys are empty, or 0 in arithmetic."
},
{
"c": "f() { local v=inner; g; }\ng() { echo \"$v\"; }\nv=outer\nf",
"o": [
"inner",
"outer"
],
"a": "inner",
"why": "bash uses dynamic scope: g sees f's local."
},
{
"c": "printf 'b 2\\na 2\\nc 1\\n' | sort -k2,2n -k1,1 | head -n 1",
"o": [
"c 1",
"a 2"
],
"a": "c 1",
"why": "Smallest second field first."
},
{
"c": "set -- a b c\necho \"$# $2\"",
"o": [
"3 b",
"3 a"
],
"a": "3 b",
"why": "set -- sets the positional parameters."
},
{
"c": "a=(x y z)\necho \"${a[@]: -2}\"",
"o": [
"y z",
"x y"
],
"a": "y z",
"why": "The last two elements."
},
{
"c": "n=0\nprintf '1\\n2\\n3\\n' | while read -r x; do (( n += x )); done\necho \"$n\"",
"o": [
"0",
"6"
],
"a": "0",
"why": "The piped loop runs in a subshell."
},
{
"c": "n=0\nwhile read -r x; do (( n += x )); done <<< $'1\\n2\\n3'\necho \"$n\"",
"o": [
"6",
"0"
],
"a": "6",
"why": "A here-string keeps the loop in the main shell."
},
{
"c": "f() { echo \"out\"; return 3; }\nv=$(f)\necho \"$v $?\"",
"o": [
"out 3",
"out 0"
],
"a": "out 3",
"why": "The assignment's status is the substitution's."
},
{
"c": "IFS=, read -r -a parts <<< \"a,,c\"\necho \"${#parts[@]}\"",
"o": [
"3",
"2"
],
"a": "3",
"why": "The empty middle field is kept."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\nnames=(\"Ana Ruiz\" \"Ben Ng\")\nfor n in ${names[@]}; do\n    printf '[%s]' \"$n\"\ndone\necho",
"o": "[Ana Ruiz][Ben Ng]",
"tip": "Unquoted ${names[@]} splits each name in two. Quote it.",
"fix": "#!/usr/bin/env bash\nnames=(\"Ana Ruiz\" \"Ben Ng\")\nfor n in \"${names[@]}\"; do\n    printf '[%s]' \"$n\"\ndone\necho"
},
{
"c": "#!/usr/bin/env bash\nstock=()\nstock[OATS]=10\nstock[TEA]=4\necho \"OATS ${stock[OATS]}\"",
"o": "OATS 10",
"tip": "Without declare -A, text keys all mean index 0, so TEA overwrote OATS. Declare an associative array.",
"fix": "#!/usr/bin/env bash\ndeclare -A stock=()\nstock[OATS]=10\nstock[TEA]=4\necho \"OATS ${stock[OATS]}\""
},
{
"c": "#!/usr/bin/env bash\ntotal=0\nprintf '450\\n320\\n875\\n' | while read -r tip; do\n    (( total += tip ))\ndone\necho \"total $total\"",
"o": "total 1645",
"tip": "The piped while loop runs in a subshell, so total is lost. Feed the loop with a here-string or redirection instead.",
"fix": "#!/usr/bin/env bash\ntotal=0\nwhile read -r tip; do\n    (( total += tip ))\ndone <<< $'450\\n320\\n875'\necho \"total $total\""
},
{
"c": "#!/usr/bin/env bash\nline_total() {\n    return $(( $1 * $2 ))\n}\nline_total 349 2\necho \"total $?\"",
"o": "total 698",
"tip": "return sets a status (0-255), so 698 wraps to 186. Print the value and capture it.",
"fix": "#!/usr/bin/env bash\nline_total() {\n    echo $(( $1 * $2 ))\n}\necho \"total $(line_total 349 2)\""
},
{
"c": "#!/usr/bin/env bash\ncount=5\nreset_counter() {\n    count=0\n}\nshow() {\n    for count in 1 2 3; do :; done\n}\nshow\necho \"count is $count\"",
"o": "count is 5",
"tip": "show's loop variable isn't local, so it overwrote the global count. Declare it local.",
"fix": "#!/usr/bin/env bash\ncount=5\nreset_counter() {\n    count=0\n}\nshow() {\n    local count\n    for count in 1 2 3; do :; done\n}\nshow\necho \"count is $count\""
},
{
"c": "#!/usr/bin/env bash\nread raw <<< 'C:\\new\\tips'\necho \"$raw\"",
"o": "C:\\new\\tips",
"tip": "Without -r, read treats backslashes as escapes and removes them. Use read -r.",
"fix": "#!/usr/bin/env bash\nread -r raw <<< 'C:\\new\\tips'\necho \"$raw\""
},
{
"c": "#!/usr/bin/env bash\nprintf 'MILK 7\\nOATS 8\\nTEA 10\\n' | sort -k2 -r | head -n 1",
"o": "TEA 10",
"tip": "Without -n the counts sort as text, so \"8\" beats \"10\". Sort the field numerically.",
"fix": "#!/usr/bin/env bash\nprintf 'MILK 7\\nOATS 8\\nTEA 10\\n' | sort -k2,2nr | head -n 1"
},
{
"c": "#!/usr/bin/env bash\ncart=()\nadd() {\n    local -n c=$1\n    c+=(\"$2\")\n}\nitems=$(add cart OATS; add cart TEA; echo \"${#cart[@]}\")\necho \"cart has ${#cart[@]} items\"",
"o": "cart has 2 items",
"tip": "The adds run inside $( ), a subshell, so the real cart stays empty. Call them directly.",
"fix": "#!/usr/bin/env bash\ncart=()\nadd() {\n    local -n c=$1\n    c+=(\"$2\")\n}\nadd cart OATS\nadd cart TEA\necho \"cart has ${#cart[@]} items\""
}
]
});
