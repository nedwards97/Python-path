/* generated from course-src/bash/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional shell scripting",
"blurb": "The habits of people who write shell for a living: a standard script structure with main and a source guard, reusable libraries with namespaced functions, automated tests for shell functions, ShellCheck-clean code, portability between bash, zsh, sh, macOS and Linux, and knowing when to reach for another language, ending with a point-of-sale engine capstone.",
"lessons": [
{
"t": "Script structure and style",
"m": 14,
"b": "<p>Professional scripts share a recognisable layout, popularised by the Google Shell Style Guide:</p>\n<pre><code>#!/usr/bin/env bash\n#\n# report.sh: summarise a day's orders.\n# Usage: report.sh [-s store] orders.csv\nset -euo pipefail\n\nreadonly TAX_BP=725                 # constants: UPPER_CASE, readonly, at the top\n\nusage() { ... }                     # functions: lower_snake_case, small, local variables\nparse_args() { ... }\nsummarise() { ... }\n\nmain() {\n    parse_args \"$@\"\n    summarise \"$input\"\n}\n\n# run main only when executed, not when sourced (so tests can load the functions)\nif [[ ${BASH_SOURCE[0]} == \"$0\" ]]; then\n    main \"$@\"\nfi</code></pre>\n<ul><li>Everything lives in functions; the only top-level code is constants and the call to <code>main</code>. That makes the script readable top-down and testable.</li><li>4-space indentation (or 2, consistently), <code>then</code>/<code>do</code> on the same line as <code>if</code>/<code>for</code>, lines under ~100 characters.</li><li>Prefer <code>[[ ]]</code>, <code>$( )</code>, <code>(( ))</code> and <code>\"${var}\"</code> over their older forms.</li><li>A header comment says what the script does, how to call it, and what it needs.</li><li>The Google guide's rule of thumb: if a script grows past about 100 lines or needs complex data structures, consider rewriting it in another language.</li></ul>",
"ex": "#!/usr/bin/env bash\n#\n# fees.sh: delivery fees by distance.\n# Usage: fees.sh TENTHS...\nset -euo pipefail\n\nreadonly SHORT_TENTHS=30\nreadonly MEDIUM_TENTHS=80\n\nfee_for() {\n    local tenths=$1\n    if (( tenths < SHORT_TENTHS )); then\n        echo 299\n    elif (( tenths < MEDIUM_TENTHS )); then\n        echo 499\n    else\n        echo 799\n    fi\n}\n\nmain() {\n    local t\n    for t in \"$@\"; do\n        printf '%3d tenths -> %d cents\\n' \"$t\" \"$(fee_for \"$t\")\"\n    done\n}\n\nif [[ ${BASH_SOURCE[0]} == \"$0\" ]]; then\n    main 25 50 120\nfi\necho \"sourced? $([[ ${BASH_SOURCE[0]} == \"$0\" ]] && echo no || echo yes)\"",
"task": "<p>Restructure the messy script in the starter into the standard layout: a header comment, <code>set -euo pipefail</code>, <code>readonly</code> constants (<code>BASE_CENTS_PER_HOUR=1850</code>, <code>DELIVERY_CENTS=125</code>), functions <code>shift_pay MINUTES DELIVERIES</code> and <code>money CENTS</code> using <code>local</code>, a <code>main</code> that prints the two shifts, and the source guard. Output: <code>Ana $82.75</code>, <code>Ben $51.25</code>.</p>",
"st": "#!/usr/bin/env bash\n# messy version: works, but everything is global and top-level\nfor s in \"Ana 240 7\" \"Ben 150 4\"; do\n  set -- $s\n  p=$(( ($2 * 1850 + 30) / 60 + $3 * 125 ))\n  echo \"$1 \\$$(( p / 100 )).$(printf '%02d' $(( p % 100 )))\"\ndone",
"ck": "assert(/set -euo pipefail/.test(code), \"Use strict mode.\");\nassert(/readonly BASE_CENTS_PER_HOUR=1850/.test(code) && /readonly DELIVERY_CENTS=125/.test(code), \"Declare the readonly constants.\");\nassert(/main\\s*\\(\\)/.test(code) && /BASH_SOURCE\\[0\\]/.test(code), \"Add main and the source guard.\");\nassert(/local/.test(code), \"Use local variables in functions.\");\nassert(out.trim() === \"Ana $82.75\\nBen $51.25\", \"Check both lines.\");",
"h": "if [[ ${BASH_SOURCE[0]} == \"$0\" ]]; then main \"$@\"; fi",
"s": "#!/usr/bin/env bash\n#\n# shifts.sh: pay for a list of shifts.\n# Usage: shifts.sh\nset -euo pipefail\n\nreadonly BASE_CENTS_PER_HOUR=1850\nreadonly DELIVERY_CENTS=125\n\nshift_pay() {\n    local minutes=$1 deliveries=$2\n    echo $(( (minutes * BASE_CENTS_PER_HOUR + 30) / 60 + deliveries * DELIVERY_CENTS ))\n}\n\nmoney() {\n    local cents=$1\n    printf '$%d.%02d' $(( cents / 100 )) $(( cents % 100 ))\n}\n\nmain() {\n    local entry name minutes deliveries\n    for entry in \"Ana 240 7\" \"Ben 150 4\"; do\n        read -r name minutes deliveries <<< \"$entry\"\n        echo \"$name $(money \"$(shift_pay \"$minutes\" \"$deliveries\")\")\"\n    done\n}\n\nif [[ ${BASH_SOURCE[0]} == \"$0\" ]]; then\n    main \"$@\"\nfi",
"deeper": "<p>The source guard is the shell's version of Python's <code>if __name__ == \"__main__\":</code>. When a test file runs <code>source shifts.sh</code>, <code>BASH_SOURCE[0]</code> is <code>shifts.sh</code> but <code>$0</code> is the test runner, so <code>main</code> doesn't run and the test can call <code>shift_pay</code> directly.</p>\n<p>The messy version's <code>set -- $s</code> relies on unquoted word splitting to unpack fields: it works for these inputs but is exactly the pattern ShellCheck warns about. <code>read -r a b c &lt;&lt;&lt; \"$s\"</code> says what it means.</p>",
"terms": [
[
"main function",
"A function containing the script's top-level logic."
],
[
"source guard",
"[[ ${BASH_SOURCE[0]} == \"$0\" ]], true only when executed directly."
],
[
"style guide",
"Shared conventions for formatting and naming."
]
],
"mistakes": [
"Top-level code mixed with function definitions.",
"Global variables everywhere.",
"Scripts that run their main logic when sourced."
],
"recap": [
"Header, strict mode, constants, functions, main, guard.",
"local in every function.",
"Modern syntax: [[ ]], $( ), (( )).",
"Consider another language past ~100 complex lines."
],
"qs": [
{
"q": "What's printed?",
"w": "FUNCNAME is the call stack.",
"p": 1,
"c": "f() { echo \"${FUNCNAME[0]} from ${FUNCNAME[1]}\"; }\nmain() { f; }\nmain",
"a": "f from main"
},
{
"q": "When is [[ ${BASH_SOURCE[0]} == \"$0\" ]] false?",
"w": "Lets tests load functions.",
"o": [
"When the file is being sourced by another script",
"When the script has no arguments",
"Never"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Assigning to a readonly variable fails.",
"p": 1,
"c": "readonly X=1\n( X=2 ) 2>/dev/null || echo \"readonly\"",
"a": "readonly"
},
{
"q": "What does the Google Shell Style Guide suggest for scripts over about 100 lines with complex logic?",
"w": "Use the right tool.",
"o": [
"Consider rewriting them in a more structured language",
"Split them into 100-line files",
"Add more comments"
],
"a": 0
},
{
"q": "What's printed?",
"w": "main \"$@\" passes the script's arguments.",
"p": 1,
"c": "main() { echo \"args: $#\"; }\nmain a b c",
"a": "args: 3"
},
{
"q": "Which naming style is conventional for bash functions?",
"w": "Constants are UPPER_CASE.",
"o": [
"lower_snake_case",
"UPPER_CASE",
"camelCase"
],
"a": 0
}
],
"exOut": " 25 tenths -> 299 cents\n 50 tenths -> 499 cents\n120 tenths -> 799 cents\nsourced? no"
},
{
"t": "Libraries and sourcing",
"m": 12,
"b": "<p>Shared functions belong in library files that scripts <code>source</code>:</p>\n<pre><code># lib/money.sh\n[[ -n ${_MONEY_SH:-} ]] &amp;&amp; return 0     # include guard: load once\n_MONEY_SH=1\n\nmoney::format() { printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 )); }\nmoney::parse()  { ... }\n\n# report.sh\nscript_dir=$(cd \"$(dirname \"${BASH_SOURCE[0]}\")\" &amp;&amp; pwd)\nsource \"$script_dir/lib/money.sh\"\nmoney::format 1250</code></pre>\n<ul><li>Bash has one global function namespace. Prefix library functions (<code>money::</code>, <code>pos_</code>) so they don't collide with each other or with commands.</li><li>Locate libraries relative to the script with <code>BASH_SOURCE</code>, never relative to the current directory.</li><li>Libraries should only define things: no top-level actions, no <code>set -e</code> changes, no <code>exit</code> (use <code>return</code>).</li><li><code>return</code> at the top level of a sourced file stops sourcing it; that's how the include guard works.</li><li>Only source files you trust: sourcing runs them.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nlibdir=$(mktemp -d)\ntrap 'rm -rf \"$libdir\"' EXIT\ncat > \"$libdir/money.sh\" <<'EOF'\n[[ -n ${_MONEY_SH:-} ]] && return 0\n_MONEY_SH=1\nloads=$(( ${loads:-0} + 1 ))\n\nmoney::format() {\n    printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 ))\n}\n\nmoney::parse() {\n    [[ $1 =~ ^\\$?([0-9]+)\\.([0-9]{2})$ ]] || return 1\n    echo $(( 10#${BASH_REMATCH[1]} * 100 + 10#${BASH_REMATCH[2]} ))\n}\nEOF\nsource \"$libdir/money.sh\"\nsource \"$libdir/money.sh\"\necho \"library loaded $loads time(s)\"\necho \"$(money::format 1205) $(money::parse '$4.29') $(money::parse 3.5 || echo invalid)\"\ndeclare -F | awk '{ print $3 }' | grep '^money::' | sort | paste -sd' ' -",
"task": "<p>Write a library (as a here-doc into a temp file) named <code>stock.sh</code> with an include guard, a namespaced associative array <code>STOCK_LEVELS</code> and functions <code>stock::add SKU N</code>, <code>stock::take SKU N</code> (returns 1 with <code>only N left of SKU</code> on stderr when short) and <code>stock::show</code> (sorted <code>SKU N</code> lines). Source it twice, then add OATS 10 and MILK 2, take MILK 3 (printing the error via <code>2&gt;&amp;1 || true</code>) and OATS 4, and show.</p>\n<pre><code>only 2 left of MILK\nMILK 2\nOATS 6</code></pre>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/stock::add\\s*\\(\\)/.test(code) && /stock::take\\s*\\(\\)/.test(code) && /stock::show\\s*\\(\\)/.test(code), \"Write the three namespaced functions.\");\nassert(/return 0/.test(code) && /_STOCK/.test(code), \"Add an include guard.\");\nassert((code.match(/source\\s/g) || []).length >= 2, \"Source the library twice.\");\nassert(out.trim() === \"only 2 left of MILK\\nMILK 2\\nOATS 6\", \"Check the three lines.\");",
"h": "stock::take() { local have=${STOCK_LEVELS[$1]:-0}; if (( have < $2 )); then echo \"only $have left of $1\" >&2; return 1; fi; STOCK_LEVELS[$1]=$(( have - $2 )); }",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nlibdir=$(mktemp -d)\ntrap 'rm -rf \"$libdir\"' EXIT\ncat > \"$libdir/stock.sh\" <<'EOF'\n[[ -n ${_STOCK_SH:-} ]] && return 0\n_STOCK_SH=1\ndeclare -gA STOCK_LEVELS=()\n\nstock::add() {\n    STOCK_LEVELS[$1]=$(( ${STOCK_LEVELS[$1]:-0} + $2 ))\n}\n\nstock::take() {\n    local have=${STOCK_LEVELS[$1]:-0}\n    if (( have < $2 )); then\n        echo \"only $have left of $1\" >&2\n        return 1\n    fi\n    STOCK_LEVELS[$1]=$(( have - $2 ))\n}\n\nstock::show() {\n    local sku\n    for sku in \"${!STOCK_LEVELS[@]}\"; do\n        echo \"$sku ${STOCK_LEVELS[$sku]}\"\n    done | sort\n}\nEOF\nsource \"$libdir/stock.sh\"\nsource \"$libdir/stock.sh\"\nstock::add OATS 10\nstock::add MILK 2\nstock::take MILK 3 2>&1 || true\nstock::take OATS 4\nstock::show",
"deeper": "<p><code>declare -gA</code> makes the array global even if the library is sourced from inside a function (plain <code>declare</code> in a function creates a local). Small details like this are why shell libraries need care; it's also why the second <code>source</code> mustn't reset <code>STOCK_LEVELS</code>, which the include guard prevents.</p>\n<p>The <code>::</code> in names is just a convention (bash allows colons in function names); it reads like a namespace and makes <code>declare -F | grep '^stock::'</code> list a library's API.</p>",
"terms": [
[
"library",
"A file of functions meant to be sourced."
],
[
"include guard",
"A check that stops a file being loaded twice."
],
[
"namespace prefix",
"A name prefix like money:: to avoid collisions."
],
[
"declare -g",
"Declares a global variable from inside a function."
]
],
"mistakes": [
"Libraries with side effects at load time.",
"Unprefixed function names colliding.",
"Sourcing libraries relative to the current directory."
],
"recap": [
"source \"$script_dir/lib/x.sh\".",
"Guard: [[ -n ${_X:-} ]] && return 0.",
"Prefix functions.",
"Libraries define; scripts act."
],
"qs": [
{
"q": "What's printed?",
"w": "Sourcing defines the function here.",
"p": 1,
"c": "f=$(mktemp)\necho 'greet() { echo \"hi $1\"; }' > \"$f\"\nsource \"$f\"\ngreet Nigel\nrm -f \"$f\"",
"a": "hi Nigel"
},
{
"q": "What's printed?",
"w": "return stops the sourcing.",
"p": 1,
"c": "f=$(mktemp)\necho 'return 0; echo never' > \"$f\"\nsource \"$f\"\necho after\nrm -f \"$f\"",
"a": "after"
},
{
"q": "Why prefix library functions with names like money::?",
"w": "A naming convention.",
"o": [
"Bash has one global function namespace, so prefixes prevent collisions",
":: makes them faster",
"It's required for sourcing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The later definition replaces the earlier.",
"p": 1,
"c": "x() { echo one; }\nx() { echo two; }\nx",
"a": "two"
},
{
"q": "Should a library call exit on an error?",
"w": "exit would kill the caller.",
"o": [
"No, it should return a status and let the caller decide",
"Yes, always"
],
"a": 0
},
{
"q": "Which declare option creates a global variable from inside a function?",
"w": "declare -gA for maps.",
"a": "-g"
}
],
"exOut": "library loaded 1 time(s)\n$12.05 429 invalid\nmoney::format money::parse"
},
{
"t": "Testing shell scripts",
"m": 14,
"b": "<p>Shell scripts deserve tests too. <strong>Bats</strong> (Bash Automated Testing System, <code>brew install bats-core</code>) is the standard framework:</p>\n<pre><code># test/shifts.bats\nsetup() { source \"$BATS_TEST_DIRNAME/../shifts.sh\"; }   # the source guard keeps main from running\n\n@test \"weekday pay rounds half up\" {\n    run shift_pay 510 4\n    [ \"$status\" -eq 0 ]\n    [ \"$output\" = \"16225\" ]\n}\n\n@test \"rejects a bad time\" {\n    run to_minutes \"17:xx\"\n    [ \"$status\" -ne 0 ]\n}\n# bats test/   →   ✓ weekday pay rounds half up   ✓ rejects a bad time   2 tests, 0 failures</code></pre>\n<ul><li><code>run cmd</code> captures <code>$status</code> and <code>$output</code> without stopping the test on failure.</li><li>Test functions, not whole scripts: that's what the structure from the first lesson is for.</li><li>Use temp directories for anything touching files; never test against real data.</li><li>Run ShellCheck and the tests in CI on every change.</li><li>Without bats, a dozen lines of bash give you <code>assert_eq</code> and a runner, as the example shows.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -uo pipefail\n\npassed=0 failed=0\nassert_eq() {\n    local name=$1 expected=$2 actual=$3\n    if [[ $expected == \"$actual\" ]]; then\n        (( ++passed ))\n        echo \"ok   $name\"\n    else\n        (( ++failed ))\n        echo \"FAIL $name: expected [$expected], got [$actual]\"\n    fi\n}\nrun() {\n    output=$(\"$@\" 2>&1)\n    status=$?\n}\n\nto_minutes() {\n    [[ $1 =~ ^([0-9]{1,2}):([0-9]{2})$ ]] || return 1\n    echo $(( 10#${BASH_REMATCH[1]} * 60 + 10#${BASH_REMATCH[2]} ))\n}\nshift_pay() { echo $(( ($1 * 1850 + 30) / 60 + $2 * 125 )); }\n\nrun shift_pay 510 4\nassert_eq \"weekday pay\" 16225 \"$output\"\nrun to_minutes 08:30\nassert_eq \"leading zero hour\" 510 \"$output\"\nrun to_minutes 17:xx\nassert_eq \"bad time fails\" 1 \"$status\"\nrun shift_pay 1 0\nassert_eq \"deliberately wrong\" 99 \"$output\"\necho \"$passed passed, $failed failed\"",
"task": "<p>Using an <code>assert_eq</code> and <code>run</code> helper like the example's, test a function <code>fee_for TENTHS</code> (299 under 30 tenths, 499 under 80, else 799; returns 2 with <code>bad distance</code> on stderr for non-numeric input) at the boundaries 29, 30, 79 and 80, plus the input <code>abc</code> (status 2). Print each <code>ok …</code> line and <code>5 passed, 0 failed</code>, then exit with status 0 only if nothing failed (the final line can be <code>exit $(( failed &gt; 0 ))</code>).</p>\n<pre><code>ok   29 tenths\nok   30 tenths\nok   79 tenths\nok   80 tenths\nok   rejects abc\n5 passed, 0 failed</code></pre>",
"st": "#!/usr/bin/env bash\nset -uo pipefail",
"ck": "assert(/assert_eq\\s*\\(\\)/.test(code) && /run\\s*\\(\\)/.test(code), \"Write assert_eq and run helpers.\");\nassert((code.match(/assert_eq\\s+\"/g) || []).length >= 2, \"Assert with assert_eq (a loop over a table of cases is fine).\");\nassert(/exit \\$\\(\\(\\s*failed > 0\\s*\\)\\)/.test(code), \"Exit non-zero when any test fails.\");\nassert(out.trim() === \"ok   29 tenths\\nok   30 tenths\\nok   79 tenths\\nok   80 tenths\\nok   rejects abc\\n5 passed, 0 failed\", \"Check the output.\");",
"h": "for t in 29:299 30:499 79:499 80:799; do run fee_for \"${t%:*}\"; assert_eq \"${t%:*} tenths\" \"${t#*:}\" \"$output\"; done",
"s": "#!/usr/bin/env bash\nset -uo pipefail\n\npassed=0 failed=0\nassert_eq() {\n    local name=$1 expected=$2 actual=$3\n    if [[ $expected == \"$actual\" ]]; then\n        (( ++passed ))\n        echo \"ok   $name\"\n    else\n        (( ++failed ))\n        echo \"FAIL $name: expected [$expected], got [$actual]\"\n    fi\n}\nrun() {\n    output=$(\"$@\" 2>&1)\n    status=$?\n}\n\nfee_for() {\n    [[ $1 =~ ^[0-9]+$ ]] || { echo \"bad distance\" >&2; return 2; }\n    if (( $1 < 30 )); then echo 299\n    elif (( $1 < 80 )); then echo 499\n    else echo 799\n    fi\n}\n\nfor t in 29:299 30:499 79:499 80:799; do\n    run fee_for \"${t%:*}\"\n    assert_eq \"${t%:*} tenths\" \"${t#*:}\" \"$output\"\ndone\nrun fee_for abc\nassert_eq \"rejects abc\" 2 \"$status\"\necho \"$passed passed, $failed failed\"\nexit $(( failed > 0 ))",
"deeper": "<p>Boundary tests (29/30 and 79/80) are where off-by-one bugs live: a <code>&lt;=</code> instead of <code>&lt;</code> passes every \"typical\" test and fails exactly at the boundary. Table-driven loops like <code>for t in 29:299 30:499 ...</code> make adding cases cheap, like Go's table tests and PHPUnit's data providers.</p>\n<p>The exit status matters: CI systems only know tests failed if the runner exits non-zero. <code>exit $(( failed &gt; 0 ))</code> exits 1 on any failure and 0 otherwise.</p>",
"terms": [
[
"Bats",
"The Bash Automated Testing System."
],
[
"run (bats)",
"Captures a command's status and output for assertions."
],
[
"boundary test",
"A test at the edges of a rule's ranges."
],
[
"table-driven test",
"One test loop over a list of inputs and expectations."
]
],
"mistakes": [
"Testing only typical values, not boundaries.",
"A test runner that exits 0 after failures.",
"Tests that depend on real files or the current directory."
],
"recap": [
"Source the script (guard keeps main quiet), test functions.",
"run → $status, $output.",
"Boundaries and error cases.",
"Exit non-zero on failure."
],
"qs": [
{
"q": "What's printed?",
"w": "run captures the status.",
"p": 1,
"c": "run() { output=$(\"$@\" 2>&1); status=$?; }\nrun false\necho \"$status\"",
"a": "1"
},
{
"q": "Why test at 29 and 30 tenths rather than at 10 and 50?",
"w": "Edges hide bugs.",
"o": [
"Off-by-one mistakes only show up at the boundaries",
"Small numbers run faster",
"10 and 50 are invalid"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Any failure means status 1.",
"p": 1,
"c": "failed=2\n( exit $(( failed > 0 )) ); echo $?",
"a": "1"
},
{
"q": "Which command installs bats on a Mac?",
"w": "bats-core is the maintained fork.",
"o": [
"brew install bats-core",
"brew install bash-test",
"npm install bats"
],
"a": 0
},
{
"q": "What's printed?",
"w": "stderr was captured too.",
"p": 1,
"c": "run() { output=$(\"$@\" 2>&1); status=$?; }\nrun sh -c 'echo oops >&2; exit 3'\necho \"$status $output\"",
"a": "3 oops"
},
{
"q": "Why does the source guard matter for testing?",
"w": "Load, don't run.",
"o": [
"Tests can source the script to get its functions without running main",
"It speeds up tests",
"bats requires it"
],
"a": 0
}
],
"exOut": "ok   weekday pay\nok   leading zero hour\nok   bad time fails\nFAIL deliberately wrong: expected [99], got [31]\n3 passed, 1 failed"
},
{
"t": "ShellCheck and code review",
"m": 14,
"b": "<p>ShellCheck (<code>brew install shellcheck</code>; also in VS Code) finds the bugs this course has warned about, by number. The ones you'll see most:</p>\n<table><tr><th>Code</th><th>Problem</th><th>Fix</th></tr>\n<tr><td>SC2086</td><td>unquoted <code>$var</code> (splitting, globbing)</td><td><code>\"$var\"</code></td></tr><tr><td>SC2046</td><td>unquoted <code>$(cmd)</code></td><td><code>\"$(cmd)\"</code> or <code>mapfile</code></td></tr><tr><td>SC2155</td><td><code>local x=$(cmd)</code> masks failures</td><td><code>local x; x=$(cmd)</code></td></tr><tr><td>SC2164</td><td><code>cd dir</code> without a check</td><td><code>cd dir || exit</code></td></tr><tr><td>SC2181</td><td><code>if [ $? -eq 0 ]</code></td><td><code>if cmd; then</code></td></tr><tr><td>SC2045</td><td><code>for f in $(ls)</code></td><td><code>for f in *</code></td></tr><tr><td>SC2162</td><td><code>read</code> without <code>-r</code></td><td><code>read -r</code></td></tr><tr><td>SC2034</td><td>variable assigned but never used</td><td>remove it, or fix the typo</td></tr><tr><td>SC2128</td><td><code>$arr</code> instead of <code>\"${arr[@]}\"</code></td><td>expand the array</td></tr></table>\n<ul><li>Silence a specific, understood warning with a directive comment on the line above: <code># shellcheck disable=SC2086</code>, with a reason.</li><li>Code review checklist for shell: quoting, error handling (strict mode, statuses checked), cleanup (traps), input validation, portability assumptions, and whether it should be shell at all.</li><li>Formatting: <code>shfmt -i 4 -w script.sh</code> (<code>brew install shfmt</code>) applies consistent style, like gofmt or PHP-CS-Fixer.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -uo pipefail\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\ncd \"$work\" || exit 1\ntouch \"monthly report.csv\" daily.csv\n\necho \"SC2086 unquoted:\"\nf=\"monthly report.csv\"\nls $f 2>&1 | sed 's/^ls: //' | sort\necho \"quoted: $(ls \"$f\")\"\n\necho \"SC2045 for f in \\$(ls):\"\nfor x in $(ls); do printf '[%s]' \"$x\"; done; echo\necho \"glob instead:\"\nfor x in *; do printf '[%s]' \"$x\"; done; echo\n\necho \"SC2181 checking \\$? afterwards:\"\ngrep -q daily <<< \"daily.csv\"\nif [ $? -eq 0 ]; then echo \"works, but\"; fi\nif grep -q daily <<< \"daily.csv\"; then echo \"this says it directly\"; fi\n\nitems=(oats \"rolled oats\")\necho \"SC2128 \\$items is just: $items\"",
"task": "<p>The starter has a working-but-flawed function with four ShellCheck problems: an unquoted variable (SC2086), <code>local</code> combined with a command substitution (SC2155), <code>read</code> without <code>-r</code> (SC2162) and a <code>$?</code> check (SC2181). Rewrite it to fix all four; the behaviour on the test input stays the same except that the path with spaces and the backslash now survive: <code>found 2 lines in My Orders\\2026.txt</code>.</p>",
"st": "#!/usr/bin/env bash\nset -uo pipefail\n\ncount_lines() {\n    local name=$(printf '%s' \"$1\")\n    local n=0\n    while read line; do\n        n=$(( n + 1 ))\n    done < $2\n    grep -q . $2\n    if [ $? -eq 0 ]; then\n        echo \"found $n lines in $name\"\n    fi\n}\n\nwork=$(mktemp -d)\nprintf 'a\\nb\\n' > \"$work/My Orders.txt\"\ncount_lines 'My Orders\\2026.txt' \"$work/My Orders.txt\"\nrm -rf \"$work\"",
"ck": "assert(/local name\\s*\\n\\s*name=/.test(code) || /local name;\\s*name=/.test(code), \"Declare local name, then assign it separately.\");\nassert(/read -r/.test(code), \"Use read -r.\");\nassert(/<\\s*\"\\$2\"/.test(code) && /grep -q \\. \"\\$2\"/.test(code), \"Quote $2.\");\nassert(/if grep -q/.test(code), \"Test grep directly in the if.\");\nassert(out.trim() === \"found 2 lines in My Orders\\\\2026.txt\", \"Check the line.\");",
"h": "if grep -q . \"$2\"; then echo \"found $n lines in $name\"; fi",
"s": "#!/usr/bin/env bash\nset -uo pipefail\n\ncount_lines() {\n    local name\n    name=$(printf '%s' \"$1\")\n    local n=0 line\n    while read -r line; do\n        n=$(( n + 1 ))\n    done < \"$2\"\n    if grep -q . \"$2\"; then\n        echo \"found $n lines in $name\"\n    fi\n}\n\nwork=$(mktemp -d)\nprintf 'a\\nb\\n' > \"$work/My Orders.txt\"\ncount_lines 'My Orders\\2026.txt' \"$work/My Orders.txt\"\nrm -rf \"$work\"",
"deeper": "<p>The flawed version fails outright on this input: <code>done &lt; $2</code> with a path containing a space is an \"ambiguous redirect\" error. That's the useful thing about ShellCheck: every warning in the table corresponds to a real failure that happens with the right (or wrong) input, usually in production.</p>\n<p>Run <code>shellcheck</code> on every lesson solution in this course and you'll find them clean; the bug programs are a good exercise in predicting which SC codes they trigger.</p>",
"terms": [
[
"ShellCheck",
"A static analysis tool for shell scripts."
],
[
"SC code",
"A ShellCheck warning identifier like SC2086."
],
[
"shfmt",
"A formatter for shell scripts."
],
[
"directive",
"A # shellcheck comment controlling warnings."
]
],
"mistakes": [
"Disabling warnings without understanding them.",
"Unquoted redirect targets.",
"Treating \"it works on my files\" as tested."
],
"recap": [
"SC2086, SC2046, SC2155, SC2164, SC2181, SC2162.",
"Fix, don't silence.",
"shfmt for formatting.",
"Review: quoting, errors, cleanup, validation."
],
"qs": [
{
"q": "Which ShellCheck code flags an unquoted variable?",
"w": "Double quote to prevent globbing and word splitting.",
"o": [
"SC2086",
"SC2181",
"SC2164"
],
"a": 0
},
{
"q": "What's printed?",
"w": "An unquoted redirect target with a space.",
"p": 1,
"c": "f=\"a b\"\n{ cat < $f; } 2>&1 | sed 's/.*: //'",
"a": "ambiguous redirect"
},
{
"q": "What does SC2155 warn about?",
"w": "Declare and assign separately.",
"o": [
"local x=$(cmd) hiding the command's failure",
"Unused variables",
"Missing shebang"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Without -r the backslash is eaten (SC2162).",
"p": 1,
"c": "read v <<< 'a\\b'\necho \"$v\"",
"a": "ab"
},
{
"q": "Which tool formats shell scripts consistently?",
"w": "Like gofmt.",
"a": "shfmt"
},
{
"q": "What's the better form of grep -q x f; if [ $? -eq 0 ]; then?",
"w": "Test the command directly (SC2181).",
"o": [
"if grep -q x f; then",
"if [[ $(grep x f) ]]; then",
"if [ grep -q x f ]; then"
],
"a": 0
}
],
"exOut": "SC2086 unquoted:\ncannot access 'monthly': No such file or directory\ncannot access 'report.csv': No such file or directory\nquoted: monthly report.csv\nSC2045 for f in $(ls):\n[daily.csv][monthly][report.csv]\nglob instead:\n[daily.csv][monthly report.csv]\nSC2181 checking $? afterwards:\nworks, but\nthis says it directly\nSC2128 $items is just: oats"
},
{
"t": "Portability: bash, zsh, sh, macOS and Linux",
"m": 14,
"b": "<p>\"Shell script\" can mean several languages, and \"Unix tools\" two families:</p>\n<table><tr><th>Shell</th><th>Where</th><th>Notes</th></tr>\n<tr><td><code>sh</code> (POSIX)</td><td>everywhere; <code>dash</code> on Debian/Ubuntu, bash in sh mode on macOS</td><td>no arrays, no <code>[[ ]]</code>, no <code>(( ))</code>, no <code>local</code> (in strict POSIX)</td></tr><tr><td>bash 5</td><td>Linux, Homebrew</td><td>what this course teaches</td></tr><tr><td>bash 3.2</td><td><code>/bin/bash</code> on macOS</td><td>no associative arrays, <code>mapfile</code>, <code>${x,,}</code>, namerefs, <code>wait -n</code></td></tr><tr><td>zsh</td><td>macOS Terminal default</td><td>arrays start at 1; unquoted <code>$var</code> doesn't split</td></tr></table>\n<p>macOS (BSD) versus Linux (GNU) tool differences that break scripts:</p>\n<table><tr><th>Task</th><th>Portable form</th></tr>\n<tr><td>edit in place</td><td><code>sed -i.bak 's/a/b/' f</code> (not <code>sed -i 's/...'</code>)</td></tr><tr><td>date arithmetic</td><td>avoid <code>date -d</code> (GNU) / <code>date -v</code> (BSD); use bash's <code>printf '%(%F)T'</code> or another language</td></tr><tr><td>file size / mtime</td><td><code>stat</code> options differ completely; use <code>wc -c &lt; f</code> or <code>find -newer</code></td></tr><tr><td>regex</td><td><code>grep -E</code>, <code>sed -E</code>; no <code>grep -P</code>, no <code>\\d</code></td></tr><tr><td>counts</td><td><code>$(( $(wc -l &lt; f) ))</code> (macOS pads)</td></tr><tr><td>absolute path</td><td><code>cd \"$(dirname \"$f\")\" &amp;&amp; pwd</code> (not <code>readlink -f</code> on older Macs)</td></tr><tr><td>timeouts, CPU count</td><td>watchdog (Level 6); <code>sysctl -n hw.ncpu</code> vs <code>nproc</code></td></tr></table>\n<ul><li>Detect the platform with <code>uname -s</code> (<code>Darwin</code> or <code>Linux</code>) and check tools with <code>command -v gsed</code> rather than assuming.</li><li>Say what you need: <code>#!/usr/bin/env bash</code> plus a version check (<code>(( BASH_VERSINFO[0] &gt;= 4 )) || die \"needs bash 4+\"</code>), or write strict POSIX <code>sh</code> if the script must run anywhere (Docker images, routers).</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\ncase $(uname -s) in\n    Darwin) os=\"macOS\" ;;\n    Linux) os=\"Linux\" ;;\n    *) os=\"something else\" ;;\nesac\n[[ -n $os ]] && echo \"platform detected\"\n(( BASH_VERSINFO[0] >= 4 )) && echo \"bash 4+ features available\"\nexport TZ=UTC\nprintf 'epoch 1764500000 is %(%Y-%m-%d %H:%M)T UTC, no date command needed\\n' 1764500000\nf=$(mktemp)\nprintf 'abc' > \"$f\"\necho \"size via wc: $(( $(wc -c < \"$f\") )) bytes\"\nrm -f \"$f\"\nfor tool in sed awk gsed gawk; do\n    command -v \"$tool\" > /dev/null && echo \"$tool: found\" || echo \"$tool: not installed\"\ndone | sort | grep -E '^(sed|awk):'\nsh -c 'x=\"a b\"; set -- $x; echo \"POSIX sh splits unquoted too: $# words\"'\nzsh_note='zsh would print 1 word for an unquoted $x'\necho \"$zsh_note\"",
"task": "<p>Date handling without <code>date -d</code> (GNU) or <code>date -v</code> (BSD): the starter's order ledger stores epoch timestamps. Using bash's built-in <code>printf '%(%Y-%m-%d)T'</code> with <code>TZ=UTC</code> exported, print each order's date and its age in whole days relative to <code>now=1764547200</code> (2025-12-01 00:00 UTC):</p>\n<pre><code>ord-1 2025-11-28 3 days\nord-2 2025-11-30 1 days\nord-3 2025-12-01 0 days</code></pre>",
"st": "#!/usr/bin/env bash\nset -euo pipefail\n\nnow=1764547200\nledger=\"ord-1 1764288000\nord-2 1764460800\nord-3 1764547200\"",
"ck": "assert(/printf\\s+(-v\\s+\\w+\\s+)?'%\\(%Y-%m-%d\\)T'/.test(code), \"Format dates with printf '%(%Y-%m-%d)T'.\");\nassert(/TZ=UTC/.test(code), \"Use TZ=UTC.\");\nassert(!/date -d|stat /.test(code), \"Avoid date -d and stat.\");\nassert(out.trim() === \"ord-1 2025-11-28 3 days\\nord-2 2025-11-30 1 days\\nord-3 2025-12-01 0 days\", \"Check the three lines.\");",
"h": "TZ=UTC printf -v day '%(%Y-%m-%d)T' \"$epoch\"; echo \"$id $day $(( (now - epoch) / 86400 )) days\"",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nnow=1764547200\nledger=\"ord-1 1764288000\nord-2 1764460800\nord-3 1764547200\"\nexport TZ=UTC\nwhile read -r id epoch; do\n    printf -v day '%(%Y-%m-%d)T' \"$epoch\"\n    echo \"$id $day $(( (now - epoch) / 86400 )) days\"\ndone <<< \"$ledger\"",
"deeper": "<p>Dates are the most common portability trap: <code>date -d \"3 days ago\"</code> works on Linux and fails on a Mac, <code>date -v-3d</code> is the reverse. Bash's built-in <code>printf '%(fmt)T' EPOCH</code> (bash 4.2+) formats timestamps identically everywhere, and epoch arithmetic in <code>$(( ))</code> handles differences. For calendar maths (months, time zones, DST), switch to a language with a real date library.</p>\n<p>Setting <code>TZ=UTC</code> makes the output independent of the machine's time zone; drop it on your Mac to see local dates (which may differ by a day near midnight).</p>",
"terms": [
[
"POSIX sh",
"The standard shell language every Unix system supports."
],
[
"BSD vs GNU tools",
"macOS and Linux versions of utilities, with different options."
],
[
"uname -s",
"Prints the operating system name (Darwin, Linux)."
],
[
"epoch time",
"Seconds since 1970-01-01 00:00 UTC."
]
],
"mistakes": [
"sed -i, date -d, stat -c, grep -P in \"portable\" scripts.",
"Assuming /bin/bash is modern on a Mac.",
"Writing bash features under #!/bin/sh."
],
"recap": [
"Pick the shell explicitly; check its version.",
"Avoid GNU-only and BSD-only options.",
"uname and command -v to adapt.",
"printf '%()T' for dates."
],
"qs": [
{
"q": "What does uname -s print on a Mac?",
"w": "The kernel's name.",
"o": [
"Darwin",
"macOS",
"BSD"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Epoch zero.",
"p": 1,
"c": "TZ=UTC printf '%(%Y-%m-%d)T\\n' 0",
"a": "1970-01-01"
},
{
"q": "Which sed in-place form works on both macOS and Linux?",
"w": "The attached suffix.",
"o": [
"sed -i.bak 's/a/b/' file",
"sed -i 's/a/b/' file",
"sed -i '' 's/a/b/' file"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Seconds per day.",
"p": 1,
"c": "echo $(( (1764547200 - 1764288000) / 86400 ))",
"a": "3"
},
{
"q": "Do associative arrays work in macOS's /bin/bash 3.2?",
"w": "Use Homebrew's bash.",
"o": [
"No, they need bash 4+",
"Yes"
],
"a": 0
},
{
"q": "In zsh, does an unquoted $var split on spaces by default?",
"w": "One of the main bash/zsh differences.",
"o": [
"No",
"Yes"
],
"a": 0
}
],
"exOut": "platform detected\nbash 4+ features available\nepoch 1764500000 is 2025-11-30 10:53 UTC, no date command needed\nsize via wc: 3 bytes\nawk: found\nsed: found\nPOSIX sh splits unquoted too: 2 words\nzsh would print 1 word for an unquoted $x"
},
{
"t": "When to use another language",
"m": 12,
"b": "<p>Knowing bash well includes knowing where it stops. Shell is excellent at <strong>orchestration</strong>: running programs, moving files, connecting tools with pipes, gluing steps together. It's poor at:</p>\n<ul><li><strong>Data structures</strong>: no nested arrays, no records, no objects; everything is strings.</li><li><strong>Numbers</strong>: integers only (awk and bc help, up to a point).</li><li><strong>Structured formats</strong>: JSON, XML, quoted CSV need real parsers (<code>jq</code>, Python, Miller).</li><li><strong>Large programs</strong>: no modules, weak error handling, dynamic scope, subtle quoting.</li><li><strong>Speed in loops</strong>: each iteration is interpreted; each external command is a process.</li></ul>\n<p>A good pattern is a bash script that orchestrates and a focused program in another language that computes:</p>\n<pre><code>#!/usr/bin/env bash\nset -euo pipefail\nawk -f clean.awk raw.csv &gt; clean.csv                  # awk for columns\npython3 analyse.py clean.csv &gt; report.json            # Python for data\njq -r '.top[] | \"\\(.sku) \\(.units)\"' report.json      # jq for JSON\nrsync -a report.json server:/var/reports/             # shell for moving things</code></pre>\n<ul><li>Rules of thumb: switch when you need floating-point maths, nested data, more than a few hundred lines, or parsing a structured format.</li><li><code>python3</code> ships with macOS developer tools; <code>jq</code> is in recent macOS versions and Homebrew.</li><li>The other courses in this app cover exactly those languages.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\necho \"integer division in bash: $(( 10 / 4 ))\"\necho \"awk for decimals: $(awk 'BEGIN { printf \"%.2f\", 10 / 4 }')\"\necho \"bc for arbitrary precision: $(echo 'scale=4; 22 / 7' | bc)\"\n\ndeclare -A order=([id]=ord-1 [sku]=OATS)\necho \"a 'record' is a flat map: ${order[id]} ${order[sku]}\"\necho \"nested lines would need naming tricks like order_lines_0_sku\"\n\nstart=$SECONDS\nn=0\nfor (( i = 0; i < 20000; i++ )); do n=$(( n + i % 7 )); done\necho \"20000 bash iterations: n=$n\"\necho \"same in awk: n=$(awk 'BEGIN { for (i = 0; i < 20000; i++) n += i % 7; print n }')\"",
"task": "<p>Decide, for each task in the starter, whether bash alone is the right tool (<code>shell</code>) or whether it should hand the work to awk or another language (<code>other</code>), by writing a <code>case</code> on the task number that prints <code>N: shell</code> or <code>N: other</code>, matching the expected answers: rename photos by date (shell), compute averages with decimals (other), back up a folder nightly (shell), parse nested JSON from an API (other), run four builds in parallel (shell).</p>\n<pre><code>1: shell\n2: other\n3: shell\n4: other\n5: shell</code></pre>",
"st": "#!/usr/bin/env bash\nset -euo pipefail\n\ntasks=(\"rename photos by date\" \"compute averages with decimals\" \"back up a folder nightly\" \"parse nested JSON from an API\" \"run four builds in parallel\")",
"ck": "assert(/case/.test(code), \"Use a case statement.\");\nassert(out.trim() === \"1: shell\\n2: other\\n3: shell\\n4: other\\n5: shell\", \"Check the five answers.\");",
"h": "case $n in 2|4) echo \"$n: other\" ;; *) echo \"$n: shell\" ;; esac",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\ntasks=(\"rename photos by date\" \"compute averages with decimals\" \"back up a folder nightly\" \"parse nested JSON from an API\" \"run four builds in parallel\")\nfor i in \"${!tasks[@]}\"; do\n    n=$(( i + 1 ))\n    case $n in\n        2|4) echo \"$n: other\" ;;\n        *) echo \"$n: shell\" ;;\n    esac\ndone",
"deeper": "<p>The judgement matters more than the code: averages with decimals are awk's or Python's job (bash has no floats); nested JSON needs <code>jq</code> or a language with a JSON parser; renaming, backups and running builds in parallel are orchestration, which is what the shell was made for.</p>\n<p>Many teams adopt a simple policy: shell for glue under ~100 lines, everything else in the team's main language. It keeps scripts small enough that their quirks stay manageable.</p>",
"terms": [
[
"orchestration",
"Coordinating programs, files and steps."
],
[
"glue code",
"Code connecting other tools rather than computing itself."
],
[
"jq",
"A command-line JSON processor."
],
[
"bc",
"An arbitrary-precision calculator."
]
],
"mistakes": [
"Parsing JSON with grep and sed.",
"Floating-point maths in bash with string tricks.",
"Thousand-line bash programs."
],
"recap": [
"Shell: orchestration, files, processes, pipes.",
"awk: columns and numbers.",
"jq / Python: structured data.",
"Switch languages before the script becomes a burden."
],
"qs": [
{
"q": "What's printed?",
"w": "Integers only.",
"p": 1,
"c": "echo $(( 7 / 2 ))",
"a": "3"
},
{
"q": "What's printed?",
"w": "awk has floats.",
"p": 1,
"c": "awk 'BEGIN { printf \"%.1f\\n\", 7 / 2 }'",
"a": "3.5"
},
{
"q": "Which tool is the right choice for extracting fields from nested JSON in a script?",
"w": "A real JSON parser.",
"o": [
"jq",
"grep",
"cut"
],
"a": 0
},
{
"q": "Which task is shell best at?",
"w": "Orchestration.",
"o": [
"Running several programs in order and moving their output files around",
"Statistical analysis",
"Parsing XML"
],
"a": 0
},
{
"q": "What's printed?",
"w": "bc with two decimal places.",
"p": 1,
"c": "echo 'scale=2; 10 / 3' | bc",
"a": "3.33"
},
{
"q": "Why are bash loops slow for heavy computation?",
"w": "Use awk or another language.",
"o": [
"Each iteration is interpreted, and external commands start new processes",
"bash has no loops",
"Loops are limited to 1000 iterations"
],
"a": 0
}
],
"exOut": "integer division in bash: 2\nawk for decimals: 2.50\nbc for arbitrary precision: 3.1428\na 'record' is a flat map: ord-1 OATS\nnested lines would need naming tricks like order_lines_0_sku\n20000 bash iterations: n=59997\nsame in awk: n=59997"
},
{
"t": "Capstone: a point-of-sale engine",
"m": 60,
"project": true,
"b": "<p>The point-of-sale engine from the C++, Go, Rust and PHP courses, in bash, with the same rules so the output matches theirs exactly. Requirements:</p>\n<ul><li>The standard structure: header, strict mode, <code>readonly</code> constants, functions with <code>local</code>, <code>main</code>, source guard.</li><li>Catalog and stock in associative arrays (<code>PRICE</code>, <code>TAXABLE</code>, <code>STOCK</code>); a ticket as an associative array of quantities plus an indexed array of SKUs in scan order; a coupon code.</li><li>Commands read with <code>while read -r</code>: <code>scan SKU QTY</code>, <code>coupon CODE</code>, <code>pay</code>, <code>report</code>. Unknown SKUs, quantities outside 1–99 and out-of-stock scans print an error and the ticket continues; stock is reserved at scan time; repeated SKUs merge.</li><li>Coupons: <code>SAVE10</code> = 10% of subtotal, half up; <code>FIVEOFF</code> = $5.00 off when the subtotal is at least $25.00.</li><li>Tax: apportion the discount across lines by value (half up), then 7.25% (half up) on what remains of the taxable lines.</li><li>The report: tickets, gross, best seller by units (ties by SKU).</li></ul>\n<pre><code>error: unknown sku TEAX\nerror: only 2 left of MILK\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\nerror: quantity must be 1-99\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\ntickets 2, gross $46.19, best seller OATS (4)</code></pre>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nsub=1686 discount=169 taxable=599\nafter=$(( taxable - (discount * taxable + sub / 2) / sub ))\necho \"taxable after discount share: $after, tax $(( (after * 725 + 5000) / 10000 ))\"",
"task": "<p>Implement the engine for the script and data in the starter.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Catalog (SKU, price in cents, taxable):\n#   OATS 349 no; MILK 389 no; BREAD 599 yes; SOAP 1349 yes; TEA 450 no.\n# Opening stock: OATS 10, MILK 2, BREAD 5, SOAP 4, TEA 6.\n\nreadonly SCRIPT=\"scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport\"",
"ck": "assert(/declare -A/.test(code), \"Use associative arrays for the catalog and stock.\");\nassert(/main\\s*\\(\\)/.test(code) && /BASH_SOURCE\\[0\\]/.test(code), \"Use main and the source guard.\");\nassert(/while\\s+read -r/.test(code), \"Read commands with while read -r.\");\nassert(out.trim() === \"error: unknown sku TEAX\\nerror: only 2 left of MILK\\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\\nerror: quantity must be 1-99\\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\\ntickets 2, gross $46.19, best seller OATS (4)\", \"Check the output line by line.\");",
"h": "ticket_tax() { local sub taxable discount; sub=$(ticket_subtotal); (( sub == 0 )) && { echo 0; return; }; ... }",
"s": "#!/usr/bin/env bash\n#\n# pos.sh: a point-of-sale engine driven by a command script.\n# Commands: scan SKU QTY | coupon CODE | pay | report\nset -euo pipefail\n\nreadonly SCRIPT=\"scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport\"\n\nreadonly TAX_BP=725\n\ndeclare -A PRICE=([OATS]=349 [MILK]=389 [BREAD]=599 [SOAP]=1349 [TEA]=450)\ndeclare -A TAXABLE=([OATS]=0 [MILK]=0 [BREAD]=1 [SOAP]=1 [TEA]=0)\ndeclare -A STOCK=([OATS]=10 [MILK]=2 [BREAD]=5 [SOAP]=4 [TEA]=6)\ndeclare -A QTY=()\ndeclare -A SOLD=()\nLINES=()\nCOUPON=\"\"\nTICKETS=0\nGROSS=0\n\nmoney() {\n    printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 ))\n}\n\nnew_ticket() {\n    QTY=()\n    LINES=()\n    COUPON=\"\"\n}\n\nscan() {\n    local sku=${1:-} qty=${2:-}\n    if [[ ! -v PRICE[$sku] ]]; then\n        echo \"error: unknown sku $sku\"\n        return 0\n    fi\n    if [[ ! $qty =~ ^[0-9]+$ ]] || (( 10#$qty < 1 || 10#$qty > 99 )); then\n        echo \"error: quantity must be 1-99\"\n        return 0\n    fi\n    qty=$(( 10#$qty ))\n    if (( qty > STOCK[$sku] )); then\n        echo \"error: only ${STOCK[$sku]} left of $sku\"\n        return 0\n    fi\n    STOCK[$sku]=$(( STOCK[$sku] - qty ))\n    [[ -v QTY[$sku] ]] || LINES+=(\"$sku\")\n    QTY[$sku]=$(( ${QTY[$sku]:-0} + qty ))\n}\n\nline_sum() {\n    local only_taxable=$1 sum=0 sku\n    for sku in \"${LINES[@]}\"; do\n        if (( only_taxable == 0 || TAXABLE[$sku] == 1 )); then\n            sum=$(( sum + QTY[$sku] * PRICE[$sku] ))\n        fi\n    done\n    echo \"$sum\"\n}\n\ndiscount_for() {\n    local sub=$1\n    case $COUPON in\n        SAVE10) echo $(( (sub * 10 + 50) / 100 )) ;;\n        FIVEOFF) (( sub >= 2500 )) && echo 500 || echo 0 ;;\n        *) echo 0 ;;\n    esac\n}\n\npay() {\n    local sub discount taxable after tax total sku\n    sub=$(line_sum 0)\n    discount=$(discount_for \"$sub\")\n    taxable=$(line_sum 1)\n    tax=0\n    if (( sub > 0 )); then\n        after=$(( taxable - (discount * taxable + sub / 2) / sub ))\n        tax=$(( (after * TAX_BP + 5000) / 10000 ))\n    fi\n    total=$(( sub - discount + tax ))\n    TICKETS=$(( TICKETS + 1 ))\n    GROSS=$(( GROSS + total ))\n    for sku in \"${LINES[@]}\"; do\n        SOLD[$sku]=$(( ${SOLD[$sku]:-0} + QTY[$sku] ))\n    done\n    printf 'ticket %d: %d lines, subtotal %s, discount %s, tax %s, total %s\\n' \\\n        \"$TICKETS\" \"${#LINES[@]}\" \"$(money \"$sub\")\" \"$(money \"$discount\")\" \"$(money \"$tax\")\" \"$(money \"$total\")\"\n    new_ticket\n}\n\nreport() {\n    local best\n    best=$(for sku in \"${!SOLD[@]}\"; do echo \"$sku ${SOLD[$sku]}\"; done | sort -k2,2nr -k1,1 | head -n 1)\n    printf 'tickets %d, gross %s, best seller %s (%d)\\n' \"$TICKETS\" \"$(money \"$GROSS\")\" \"${best% *}\" \"${best#* }\"\n}\n\nmain() {\n    local cmd a b\n    while read -r cmd a b; do\n        case $cmd in\n            scan) scan \"$a\" \"$b\" ;;\n            coupon) COUPON=$a ;;\n            pay) pay ;;\n            report) report ;;\n            '') ;;\n            *) echo \"error: unknown command $cmd\" ;;\n        esac\n    done <<< \"$SCRIPT\"\n}\n\nif [[ ${BASH_SOURCE[0]} == \"$0\" ]]; then\n    main \"$@\"\nfi",
"deeper": "<p>Five languages, one specification, identical output. The bash version shows both what shell can do (associative arrays for the catalog, integer arithmetic exact to the cent, a dispatch loop over a command script) and where it strains: the ticket needs two parallel structures (<code>QTY</code> for amounts, <code>LINES</code> for scan order) because bash has no ordered map or record type, and every \"return value\" goes through <code>echo</code> and a subshell. That strain is the signal the previous lesson described; at this size it's still manageable.</p>\n<p>The <code>pay</code> function computes tax exactly like the others: ticket 1's $1.69 discount is apportioned 60 cents to the $5.99 bread, leaving $5.39 taxable, and 7.25% of that is 39 cents.</p>",
"terms": [
[
"capstone",
"A final project combining a course's skills."
],
[
"parallel arrays",
"Separate arrays kept in step to simulate a record."
],
[
"apportionment",
"Splitting a ticket-level discount across lines by value."
]
],
"mistakes": [
"Losing scan order by iterating the associative array.",
"Forgetting 10# on scanned quantities.",
"Taxing before subtracting the discount's share."
],
"recap": [
"Standard structure with main and guard.",
"Associative arrays for catalog, stock and ticket.",
"Integer money maths throughout.",
"Same rules, same output as every other course."
],
"mac": "<p>On your Mac, make it a real tool: read commands from <code>\"${1:-/dev/stdin}\"</code> instead of <code>$SCRIPT</code> so you can type commands interactively (<code>bash main.sh</code>) or pipe a file in (<code>bash main.sh &lt; shift.txt</code>). Add Bats tests for <code>discount_for</code> and <code>pay</code>'s tax by sourcing the script, and run ShellCheck on it.</p>",
"qs": [
{
"q": "What's ticket 1's subtotal in cents?",
"w": "698 + 389 + 599.",
"a": "1686"
},
{
"q": "Why does the ticket keep a LINES array as well as the QTY map?",
"w": "Parallel structures.",
"o": [
"Associative arrays have no order, and lines should keep scan order",
"Bash maps can't hold numbers",
"For speed only"
],
"a": 0
},
{
"q": "How much of ticket 1's discount is apportioned to the bread?",
"w": "(169 × 599 + 843) / 1686.",
"a": "60"
},
{
"q": "Why is MILK 3 rejected but MILK 1 accepted?",
"w": "Stock check.",
"o": [
"Only 2 are in stock and stock is reserved at scan time",
"MILK has a one-per-ticket limit",
"3 is outside 1-99"
],
"a": 0
},
{
"q": "How is the best seller's tie broken?",
"w": "Same rule as the other courses.",
"o": [
"sort -k1,1 puts the alphabetically first SKU first",
"By revenue",
"By scan order"
],
"a": 0
},
{
"q": "What's the gross for the day in cents?",
"w": "1556 + 3063.",
"a": "4619"
}
],
"exOut": "taxable after discount share: 539, tax 39"
}
],
"predict": [
{
"c": "main() { echo \"main ran\"; }\n[[ ${BASH_SOURCE[0]} == \"$0\" ]] && main",
"o": [
"main ran",
"Nothing"
],
"a": "main ran",
"why": "Executed directly, so the guard is true."
},
{
"c": "declare -A q=([B]=1 [A]=2)\nlines=(B A)\nout=()\nfor s in \"${lines[@]}\"; do out+=(\"$s${q[$s]}\"); done\necho \"${out[*]}\"",
"o": [
"B1 A2",
"A2 B1"
],
"a": "B1 A2",
"why": "Scan order comes from the indexed array."
},
{
"c": "echo $(( (169 * 599 + 1686 / 2) / 1686 ))",
"o": [
"60",
"61"
],
"a": "60",
"why": "Half-up apportionment."
},
{
"c": "x() { echo \"$1\"; }\ny=$(x \"a b\")\necho \"[$y]\"",
"o": [
"[a b]",
"[a]"
],
"a": "[a b]",
"why": "Quoted argument."
},
{
"c": "printf 'OATS 4\\nSOAP 4\\nMILK 1\\n' | sort -k2,2nr -k1,1 | head -n 1",
"o": [
"OATS 4",
"SOAP 4"
],
"a": "OATS 4",
"why": "Tie broken alphabetically."
},
{
"c": "echo $(( (3396 * 10 + 50) / 100 ))",
"o": [
"340",
"339"
],
"a": "340",
"why": "10% of 33.96, half up."
},
{
"c": "COUPON=\"\"\ncase $COUPON in SAVE10) echo save ;; *) echo none ;; esac",
"o": [
"none",
"save"
],
"a": "none",
"why": "Empty matches only *."
},
{
"c": "qty=08\n(( 10#$qty > 5 )) && echo big",
"o": [
"big",
"An error"
],
"a": "big",
"why": "10# avoids the octal trap."
},
{
"c": "LINES=(A B)\nLINES=()\necho \"${#LINES[@]}\"",
"o": [
"0",
"2"
],
"a": "0",
"why": "Reset to empty."
},
{
"c": "best=\"OATS 4\"\necho \"${best% *}/${best#* }\"",
"o": [
"OATS/4",
"OATS 4/"
],
"a": "OATS/4",
"why": "Split on the space."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\ndeclare -A qty=()\nlines=()\nfor sku in OATS MILK OATS; do\n    qty[$sku]=$(( ${qty[$sku]:-0} + 1 ))\n    lines+=(\"$sku\")\ndone\necho \"${#lines[@]} lines: ${lines[*]}\"",
"o": "2 lines: OATS MILK",
"tip": "Every scan adds a line, so the repeated OATS appears twice. Add a line only for a SKU not yet on the ticket.",
"fix": "#!/usr/bin/env bash\ndeclare -A qty=()\nlines=()\nfor sku in OATS MILK OATS; do\n    [[ -v qty[$sku] ]] || lines+=(\"$sku\")\n    qty[$sku]=$(( ${qty[$sku]:-0} + 1 ))\ndone\necho \"${#lines[@]} lines: ${lines[*]}\""
},
{
"c": "#!/usr/bin/env bash\nsub=1686 discount=169 taxable=599\ntax=$(( (taxable * 725 + 5000) / 10000 ))\necho \"tax $tax\"",
"o": "tax 39",
"tip": "The discount's share isn't removed before tax, giving 43. Apportion first.",
"fix": "#!/usr/bin/env bash\nsub=1686 discount=169 taxable=599\nafter=$(( taxable - (discount * taxable + sub / 2) / sub ))\ntax=$(( (after * 725 + 5000) / 10000 ))\necho \"tax $tax\""
},
{
"c": "#!/usr/bin/env bash\nsub=2500\ncoupon_off=$(( sub > 2500 ? 500 : 0 ))\necho \"FIVEOFF takes $coupon_off\"",
"o": "FIVEOFF takes 500",
"tip": "The rule is \"at least $25.00\": > excludes exactly 2500. Use >=.",
"fix": "#!/usr/bin/env bash\nsub=2500\ncoupon_off=$(( sub >= 2500 ? 500 : 0 ))\necho \"FIVEOFF takes $coupon_off\""
},
{
"c": "#!/usr/bin/env bash\ndeclare -A stock=([MILK]=2)\ndeclare -A ticket=()\nerr=\"\"\nscan() {\n    ticket[$1]=$(( ${ticket[$1]:-0} + $2 ))\n    if (( $2 > stock[$1] )); then err=\"only ${stock[$1]} left of $1\"; return; fi\n    stock[$1]=$(( stock[$1] - $2 ))\n}\nscan MILK 3\necho \"$err; ticket has ${ticket[MILK]:-0} MILK\"",
"o": "only 2 left of MILK; ticket has 0 MILK",
"tip": "The line is added before the stock check, so the rejected scan stays on the ticket. Check first.",
"fix": "#!/usr/bin/env bash\ndeclare -A stock=([MILK]=2)\ndeclare -A ticket=()\nerr=\"\"\nscan() {\n    if (( $2 > stock[$1] )); then err=\"only ${stock[$1]} left of $1\"; return; fi\n    stock[$1]=$(( stock[$1] - $2 ))\n    ticket[$1]=$(( ${ticket[$1]:-0} + $2 ))\n}\nscan MILK 3\necho \"$err; ticket has ${ticket[MILK]:-0} MILK\""
},
{
"c": "#!/usr/bin/env bash\ngross=0\nadd_ticket() { gross=$(( gross + $1 )); echo \"added $1\"; }\nmsg=$(add_ticket 1556)\nmsg=$(add_ticket 3063)\necho \"gross $gross\"",
"o": "gross 4619",
"tip": "add_ticket runs inside $( ), a subshell, so gross is never updated. Call it directly.",
"fix": "#!/usr/bin/env bash\ngross=0\nadd_ticket() { gross=$(( gross + $1 )); echo \"added $1\"; }\nadd_ticket 1556 > /dev/null\nadd_ticket 3063 > /dev/null\necho \"gross $gross\""
},
{
"c": "#!/usr/bin/env bash\nqty=09\nif (( qty < 1 || qty > 99 )); then echo \"bad\"; else echo \"ok $(( qty ))\"; fi",
"o": "ok 9",
"tip": "09 is read as octal, which fails with \"value too great for base\". Validate digits, then force base 10.",
"fix": "#!/usr/bin/env bash\nqty=09\nif [[ ! $qty =~ ^[0-9]+$ ]] || (( 10#$qty < 1 || 10#$qty > 99 )); then echo \"bad\"; else echo \"ok $(( 10#$qty ))\"; fi"
},
{
"c": "#!/usr/bin/env bash\nmain() { echo \"processing\"; }\nif [[ ${BASH_SOURCE[0]} != \"$0\" ]]; then\n    main\nfi",
"o": "processing",
"tip": "The guard is inverted: main runs only when the file is sourced, never when executed. Use ==.",
"fix": "#!/usr/bin/env bash\nmain() { echo \"processing\"; }\nif [[ ${BASH_SOURCE[0]} == \"$0\" ]]; then\n    main\nfi"
},
{
"c": "#!/usr/bin/env bash\nunits=\"OATS 4\nSOAP 4\nMILK 1\"\nbest=$(echo \"$units\" | sort -k2,2n | tail -n 1)\necho \"best seller ${best% *} (${best#* })\"",
"o": "best seller OATS (4)",
"tip": "Sorting ascending and taking the last line breaks the tie the wrong way (SOAP). Sort descending by units, then by SKU, and take the first.",
"fix": "#!/usr/bin/env bash\nunits=\"OATS 4\nSOAP 4\nMILK 1\"\nbest=$(echo \"$units\" | sort -k2,2nr -k1,1 | head -n 1)\necho \"best seller ${best% *} (${best#* })\""
}
]
});
