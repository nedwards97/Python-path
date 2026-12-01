/* generated from course-src/bash/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Robust scripts",
"blurb": "Writing scripts that fail safely: strict mode (set -euo pipefail) and its traps, arguments and options with getopts, exit codes and a die function, the ERR trap with line numbers, validating input defensively, debugging with set -x and logging, configuration and environment variables, and ShellCheck, ending with a loyalty-points command-line tool that keeps its state in a file.",
"lessons": [
{
"t": "Strict mode",
"m": 14,
"b": "<p>By default, bash keeps going after errors, treats unset variables as empty, and hides failures inside pipelines. <strong>Strict mode</strong> changes all three:</p>\n<pre><code>#!/usr/bin/env bash\nset -euo pipefail\n# -e           exit as soon as a command fails (non-zero status)\n# -u           error on unset variables\n# -o pipefail  a pipeline fails if ANY part fails, not just the last</code></pre>\n<p>It catches real bugs, but it has well-known traps you must know:</p>\n<ul><li><code>(( count++ ))</code> when count is 0 returns status 1, so <code>-e</code> exits. Write <code>(( ++count ))</code> or <code>count=$(( count + 1 ))</code>.</li><li><code>grep</code> finding nothing returns 1: <code>matches=$(grep x file)</code> exits the script. Use <code>|| true</code> when \"no match\" is fine.</li><li><code>-e</code> is ignored inside conditions: in <code>if f; then</code>, <code>f || ...</code>, and <code>f &amp;&amp; ...</code>, failures in <code>f</code> don't exit.</li><li><code>local x=$(cmd)</code> hides <code>cmd</code>'s failure (the status is <code>local</code>'s). Declare and assign separately: <code>local x; x=$(cmd)</code>.</li><li>With <code>-u</code>, use <code>${var:-}</code> for variables that may legitimately be unset, and <code>\"${arr[@]}\"</code> on empty arrays is fine in bash 4.4+.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\ncount=0\n(( ++count ))\necho \"count $count (pre-increment is safe)\"\nmatches=$(printf 'oats\\ntea\\n' | grep -c rice || true)\necho \"rice matches: $matches\"\nif grep -q milk <<< \"oats\"; then echo \"found\"; else echo \"no milk (failure inside if is fine)\"; fi\necho \"optional: [${NOT_SET:-}]\"\nprintf 'a\\nb\\n' | head -n 1 > /dev/null\necho \"pipeline ok\"\n( set -o pipefail; false | true ) || echo \"pipefail caught the false in the middle\"\n( set +o pipefail; false | true ) && echo \"without pipefail it was hidden\"\nf() { local out; out=$(false); echo \"never printed\"; }\n( f ) || echo \"separate local and assignment: failure seen\"\ng() { local out=$(false); echo \"local masked the failure\"; }\ng\n( echo \"$UNDEFINED_THING\" ) 2>&1 | sed 's/.*: //' || true\necho \"end\"",
"task": "<p>Start a script with <code>set -euo pipefail</code>. Count the error lines in the starter's log with <code>grep -c ERROR</code>, and the FATAL lines with <code>grep -c FATAL || true</code> (there are none; without <code>|| true</code> the script would stop). Use <code>(( ++n ))</code> in a loop over the log lines to count all lines. Print <code>errors 2, fatal 0, lines 4</code>, then <code>owner: ${OWNER:-unknown}</code> for an unset variable.</p>",
"st": "#!/usr/bin/env bash\n\nlog=\"INFO start\nERROR db timeout\nINFO retry\nERROR db timeout\"",
"ck": "assert(/set -euo pipefail/.test(code), \"Start with set -euo pipefail.\");\nassert(/grep -c FATAL[^\\n]*\\|\\|\\s*true/.test(code), \"Allow zero FATAL matches with || true.\");\nassert(/\\(\\(\\s*\\+\\+n\\s*\\)\\)/.test(code), \"Count with (( ++n )).\");\nassert(out.trim() === \"errors 2, fatal 0, lines 4\\nowner: unknown\", \"Check both lines.\");",
"h": "fatal=$(grep -c FATAL <<< \"$log\" || true)",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nlog=\"INFO start\nERROR db timeout\nINFO retry\nERROR db timeout\"\nerrors=$(grep -c ERROR <<< \"$log\")\nfatal=$(grep -c FATAL <<< \"$log\" || true)\nn=0\nwhile read -r _; do\n    (( ++n ))\ndone <<< \"$log\"\necho \"errors $errors, fatal $fatal, lines $n\"\necho \"owner: ${OWNER:-unknown}\"",
"deeper": "<p>Strict mode is controversial among shell experts precisely because of these traps: <code>set -e</code>'s rules are subtle enough that some recommend explicit checks instead. The pragmatic consensus for application scripts (deploys, CI, data jobs) is to use it, learn the traps, and test failure paths, because silently continuing after a failed <code>cd</code> or <code>cp</code> is worse.</p>\n<p><code>grep -c</code> prints 0 <em>and</em> exits with status 1 when nothing matches, so <code>|| true</code> keeps the 0 and discards the failure.</p>",
"terms": [
[
"strict mode",
"set -euo pipefail: stop on errors, unset variables and pipeline failures."
],
[
"set -e (errexit)",
"Exit when a command fails outside a condition."
],
[
"set -u (nounset)",
"Treat unset variables as errors."
],
[
"pipefail",
"A pipeline's status is the last non-zero status of any command in it."
]
],
"mistakes": [
"(( x++ )) from zero under -e.",
"grep with no matches stopping the script.",
"local x=$(cmd) masking failures."
],
"recap": [
"set -euo pipefail at the top.",
"(( ++n )), || true where failure is expected.",
"${var:-} for optional variables.",
"local x; x=$(cmd)."
],
"qs": [
{
"q": "What's printed?",
"w": "The || handles the failure, so -e doesn't exit.",
"p": 1,
"c": "set -e\nx=0\n(( x++ )) || printf 'nonzero '\necho \"x=$x\"",
"a": "nonzero x=1"
},
{
"q": "What's printed?",
"w": "pipefail reports the failure.",
"p": 1,
"c": "set -o pipefail\nfalse | true\necho $?",
"a": "1"
},
{
"q": "What's printed?",
"w": "A default avoids the unset error.",
"p": 1,
"c": "set -u\necho \"[${MAYBE:-}]\"",
"a": "[]"
},
{
"q": "Why does local out=$(cmd) hide cmd's failure?",
"w": "Declare, then assign.",
"o": [
"The line's status is that of local, which succeeds",
"local runs cmd in the background",
"-e ignores functions"
],
"a": 0
},
{
"q": "What's printed?",
"w": "-e doesn't apply to conditions.",
"p": 1,
"c": "set -e\nif false; then r=yes; else r=no; fi\necho \"$r after\"",
"a": "no after"
},
{
"q": "What does set -u do?",
"w": "nounset.",
"o": [
"Makes using an unset variable an error",
"Sets all variables to uppercase",
"Unsets all variables"
],
"a": 0
}
],
"exOut": "count 1 (pre-increment is safe)\nrice matches: 0\nno milk (failure inside if is fine)\noptional: []\npipeline ok\npipefail caught the false in the middle\nwithout pipefail it was hidden\nnever printed\nlocal masked the failure\nunbound variable\nend"
},
{
"t": "Arguments and options",
"m": 14,
"b": "<p>A script's arguments work like a function's: <code>$0</code> is the script name, <code>$1</code>… the arguments, <code>$#</code> the count, <code>\"$@\"</code> all of them. For options, bash has the built-in <code>getopts</code>:</p>\n<pre><code>usage() { echo \"usage: ${0##*/} [-v] [-n count] [-o file] input...\" &gt;&amp;2; exit 2; }\n\nverbose=0 count=10 output=\"\"\nwhile getopts \":vn:o:h\" opt; do      # leading : = handle errors yourself; n: = takes a value\n    case $opt in\n        v) verbose=1 ;;\n        n) count=$OPTARG ;;\n        o) output=$OPTARG ;;\n        h) usage ;;\n        :) echo \"option -$OPTARG needs a value\" &gt;&amp;2; usage ;;\n        \\?) echo \"unknown option -$OPTARG\" &gt;&amp;2; usage ;;\n    esac\ndone\nshift $(( OPTIND - 1 ))             # the remaining arguments are the inputs\n(( $# &gt; 0 )) || usage</code></pre>\n<ul><li><code>getopts</code> handles short options only (<code>-v -n 5</code>, also <code>-vn5</code>). For long options (<code>--count=5</code>), loop over arguments with <code>case</code> and <code>shift</code>.</li><li><code>--</code> conventionally ends options: <code>rm -- \"$file\"</code> is safe even if the file name starts with <code>-</code>.</li><li>Exit status 2 is the convention for usage errors.</li><li>Functions can be tested with fake arguments using <code>set -- -v -n 3 a.txt</code>, which replaces <code>$@</code>.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nparse() {\n    local OPTIND opt verbose=0 count=10\n    while getopts \":vn:\" opt; do\n        case $opt in\n            v) verbose=1 ;;\n            n) count=$OPTARG ;;\n            :) echo \"error: -$OPTARG needs a value\"; return 2 ;;\n            \\?) echo \"error: unknown option -$OPTARG\"; return 2 ;;\n        esac\n    done\n    shift $(( OPTIND - 1 ))\n    echo \"verbose=$verbose count=$count rest=[$*]\"\n}\n\nparse -v -n 3 a.txt b.txt\nparse -vn5 notes.txt\nparse a.txt\nparse -x a.txt || true\nparse -n || true\n\nlong() {\n    local dry_run=0 zone=all\n    while (( $# > 0 )); do\n        case $1 in\n            --dry-run) dry_run=1 ;;\n            --zone=*) zone=${1#*=} ;;\n            --zone) zone=$2; shift ;;\n            --) shift; break ;;\n            -*) echo \"unknown option $1\"; return 2 ;;\n            *) break ;;\n        esac\n        shift\n    done\n    echo \"dry_run=$dry_run zone=$zone files=[$*]\"\n}\nlong --dry-run --zone=east a.csv\nlong --zone west -- -weird-name.csv",
"task": "<p>Write a function <code>report_args</code> that uses <code>getopts \":s:t:q\"</code> for <code>-s store</code> (default <code>all</code>), <code>-t top-N</code> (default 3, must be a positive whole number, else print <code>error: -t needs a number</code> and return 2) and <code>-q</code> (quiet flag), then shifts and requires at least one file argument (else <code>error: no input files</code>, return 2). It prints <code>store=east top=5 quiet=1 files=a.csv b.csv</code>. Call it with <code>-q -s east -t 5 a.csv b.csv</code>, <code>-t five a.csv</code> and <code>-s west</code>, using <code>|| true</code> for the failing calls. Remember <code>local OPTIND</code>.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/getopts\\s+\":s:t:q\"/.test(code), \"Use getopts \\\":s:t:q\\\".\");\nassert(/local OPTIND/.test(code), \"Declare local OPTIND.\");\nassert(/shift \\$\\(\\(\\s*OPTIND - 1\\s*\\)\\)/.test(code), \"Shift away the options.\");\nassert(out.trim() === \"store=east top=5 quiet=1 files=a.csv b.csv\\nerror: -t needs a number\\nerror: no input files\", \"Check the three lines.\");",
"h": "t) [[ $OPTARG =~ ^[1-9][0-9]*$ ]] || { echo \"error: -t needs a number\"; return 2; }; top=$OPTARG ;;",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nreport_args() {\n    local OPTIND opt store=all top=3 quiet=0\n    while getopts \":s:t:q\" opt; do\n        case $opt in\n            s) store=$OPTARG ;;\n            t)\n                [[ $OPTARG =~ ^[1-9][0-9]*$ ]] || { echo \"error: -t needs a number\"; return 2; }\n                top=$OPTARG\n                ;;\n            q) quiet=1 ;;\n            :) echo \"error: -$OPTARG needs a value\"; return 2 ;;\n            \\?) echo \"error: unknown option -$OPTARG\"; return 2 ;;\n        esac\n    done\n    shift $(( OPTIND - 1 ))\n    if (( $# == 0 )); then\n        echo \"error: no input files\"\n        return 2\n    fi\n    echo \"store=$store top=$top quiet=$quiet files=$*\"\n}\n\nreport_args -q -s east -t 5 a.csv b.csv\nreport_args -t five a.csv || true\nreport_args -s west || true",
"deeper": "<p><code>local OPTIND</code> matters because getopts keeps its position in the global <code>OPTIND</code>; without resetting it, a second call to the function starts where the first left off and silently skips options. In a script's main body (called once) it doesn't matter, which is why many examples omit it.</p>\n<p>Following conventions (<code>-h</code> for help, <code>--</code> ending options, status 2 for usage errors, messages on stderr) makes your scripts behave like every other Unix tool, so they compose and surprise nobody.</p>",
"terms": [
[
"getopts",
"Bash's built-in short-option parser."
],
[
"OPTARG / OPTIND",
"The current option's value / the index of the next argument."
],
[
"usage message",
"A short description of how to call the program."
],
[
"--",
"Marks the end of options."
]
],
"mistakes": [
"Forgetting shift $((OPTIND - 1)).",
"Not resetting OPTIND when parsing inside a function.",
"Usage errors on stdout or with exit 1."
],
"recap": [
"while getopts \":ab:\" opt; case $opt.",
"OPTARG, OPTIND, shift.",
"Long options with a case loop.",
"usage() >&2; exit 2."
],
"qs": [
{
"q": "What's printed?",
"w": "set -- replaces the arguments.",
"p": 1,
"c": "set -- -a x y\necho \"$# $2\"",
"a": "3 x"
},
{
"q": "What's printed?",
"w": "The option is consumed; the file remains.",
"p": 1,
"c": "f() { local OPTIND o n=; while getopts \"n:\" o; do n=$OPTARG; done; shift $((OPTIND-1)); echo \"n=$n rest $*\"; }\nf -n 4 file",
"a": "n=4 rest file"
},
{
"q": "In the getopts spec \":vn:\", what does the colon after n mean?",
"w": "Stored in OPTARG.",
"o": [
"-n takes a value",
"-n is optional",
"-n is a long option"
],
"a": 0
},
{
"q": "What's printed?",
"w": "-- is just an argument here; the function doesn't parse options.",
"p": 1,
"c": "f() { echo \"$#\"; }\nf -- -x",
"a": "2"
},
{
"q": "Which exit status conventionally means \"wrong usage\"?",
"w": "1 is a general failure.",
"a": "2"
},
{
"q": "Why use rm -- \"$file\"?",
"w": "End of options.",
"o": [
"So a file name starting with - isn't treated as an option",
"It deletes faster",
"-- means recursive"
],
"a": 0
}
],
"exOut": "verbose=1 count=3 rest=[a.txt b.txt]\nverbose=1 count=5 rest=[notes.txt]\nverbose=0 count=10 rest=[a.txt]\nerror: unknown option -x\nerror: -n needs a value\ndry_run=1 zone=east files=[a.csv]\ndry_run=0 zone=west files=[-weird-name.csv]"
},
{
"t": "Exit codes, die and the ERR trap",
"m": 14,
"b": "<p>Good scripts fail loudly, with a clear message and a meaningful status:</p>\n<pre><code>die() {                              # die STATUS MESSAGE...\n    local status=$1; shift\n    printf '%s: error: %s\\n' \"${0##*/}\" \"$*\" &gt;&amp;2\n    exit \"$status\"\n}\n\n[[ -r $config ]] || die 3 \"can't read config $config\"\ncd \"$work\" || die 4 \"can't enter $work\"\n\ntrap 'echo \"failed at line $LINENO: $BASH_COMMAND\" &gt;&amp;2' ERR   # report unexpected failures</code></pre>\n<ul><li>Use distinct exit codes for distinct failures (document them); 0 is success, 1 general, 2 usage, 126 \"not executable\", 127 \"command not found\", 128+N \"killed by signal N\" (130 for Ctrl-C).</li><li>The <strong>ERR trap</strong> runs when a command fails (under the same rules as <code>set -e</code>). With <code>set -E</code> it's inherited by functions. <code>$LINENO</code> and <code>$BASH_COMMAND</code> say where and what.</li><li>For library-style functions, <code>return</code> a status and let the caller decide; only top-level code should <code>exit</code>.</li><li>A command's status is reset by the next command: save it immediately (<code>status=$?</code>).</li></ul>",
"ex": "#!/usr/bin/env bash\nset -Eeuo pipefail\n\ndie() {\n    local status=$1\n    shift\n    printf 'error: %s\\n' \"$*\" >&2\n    exit \"$status\"\n}\n\ntrap 'echo \"trap: line $LINENO failed: $BASH_COMMAND\" >&2' ERR\n\n( die 3 \"can't read config\" ) 2>&1 || echo \"die exited with $?\"\nnosuchcommand 2>/dev/null || echo \"missing command status: $?\"\n( exit 130 ) || echo \"interrupted-style status: $?\"\ncheck() { [[ $1 =~ ^[0-9]+$ ]]; }\ncheck 42 && echo \"42 is a number\"\ncheck abc || echo \"abc is not (status $?)\"\n( false; echo \"not reached\" ) 2>&1 | sed 's/line [0-9]*/line N/' || true\necho \"script continues\"",
"task": "<p>With <code>set -Eeuo pipefail</code>, write <code>die STATUS MESSAGE</code> (prints <code>error: MESSAGE</code> to stderr and exits with STATUS) and <code>require_file PATH</code> that dies with status 3 and <code>missing PATH</code> when the file doesn't exist. Create a temp file with <code>mktemp</code> and call <code>require_file</code> on it (no output), then call <code>( require_file /no/such/orders.csv )</code> in a subshell with <code>2&gt;&amp;1</code>, saving its status with <code>|| status=$?</code>, and print <code>status 3</code>. Remove the temp file.</p>\n<pre><code>error: missing /no/such/orders.csv\nstatus 3</code></pre>",
"st": "#!/usr/bin/env bash\nset -Eeuo pipefail",
"ck": "assert(/die\\s*\\(\\)/.test(code) && /require_file\\s*\\(\\)/.test(code), \"Write die and require_file.\");\nassert(/>&2/.test(code), \"die writes to stderr.\");\nassert(/\\|\\|\\s*status=\\$\\?/.test(code), \"Capture the status with || status=$?.\");\nassert(out.trim() === \"error: missing /no/such/orders.csv\\nstatus 3\", \"Check both lines.\");",
"h": "status=0; ( require_file /no/such/orders.csv ) 2>&1 || status=$?",
"s": "#!/usr/bin/env bash\nset -Eeuo pipefail\n\ndie() {\n    local status=$1\n    shift\n    printf 'error: %s\\n' \"$*\" >&2\n    exit \"$status\"\n}\n\nrequire_file() {\n    [[ -e $1 ]] || die 3 \"missing $1\"\n}\n\ntmp=$(mktemp)\nrequire_file \"$tmp\"\nstatus=0\n( require_file /no/such/orders.csv ) 2>&1 || status=$?\necho \"status $status\"\nrm -f \"$tmp\"",
"deeper": "<p>Exit codes are how scripts talk to the programs that run them: CI systems mark a build failed on non-zero, <code>make</code> stops, cron emails you, and other scripts branch with <code>if</code>. A script that prints \"ERROR\" but exits 0 breaks all of that.</p>\n<p>Running <code>require_file</code> in a subshell <code>( )</code> contains its <code>exit</code>, which is how the task observes a failure without ending the whole script; in real code you'd simply let it exit.</p>",
"terms": [
[
"exit status / code",
"A program's 0-255 result; 0 means success."
],
[
"die",
"A conventional helper that prints an error and exits."
],
[
"ERR trap",
"A trap run whenever a command fails."
],
[
"$LINENO / $BASH_COMMAND",
"The current line / the command being run."
]
],
"mistakes": [
"exit 0 after printing an error.",
"exit inside library functions.",
"Checking $? after another command overwrote it."
],
"recap": [
"die status message >&2.",
"Meaningful, documented codes.",
"trap ... ERR with set -E.",
"status=$? immediately."
],
"qs": [
{
"q": "What's printed?",
"w": "The subshell's status.",
"p": 1,
"c": "( exit 7 ); echo $?",
"a": "7"
},
{
"q": "What status does a shell give for a command that doesn't exist?",
"w": "Command not found.",
"o": [
"127",
"1",
"255"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Captured right away.",
"p": 1,
"c": "f() { return 3; }\nf || s=$?\necho \"${s:-0}\"",
"a": "3"
},
{
"q": "What does exit status 130 usually mean?",
"w": "128 + SIGINT.",
"o": [
"The program was interrupted with Ctrl-C (128 + signal 2)",
"A usage error",
"Out of memory"
],
"a": 0
},
{
"q": "What's printed?",
"w": "$? is the most recent command's status.",
"p": 1,
"c": "false\ntrue\necho $?",
"a": "0"
},
{
"q": "Which set option makes functions inherit the ERR trap?",
"w": "errtrace.",
"o": [
"-E",
"-e",
"-x"
],
"a": 0
}
],
"exOut": "error: can't read config\ndie exited with 3\nmissing command status: 127\ninterrupted-style status: 130\n42 is a number\nabc is not (status 1)\nnot reached\nscript continues"
},
{
"t": "Defensive input handling",
"m": 14,
"b": "<p>Scripts often process input from users, files and other programs. Treat all of it as untrusted:</p>\n<ul><li><strong>Quote everything</strong>: <code>\"$var\"</code>, <code>\"${arr[@]}\"</code>, <code>\"$(cmd)\"</code>.</li><li><strong>Validate with whitelists</strong>: <code>[[ $sku =~ ^[A-Z]{2,8}$ ]]</code>, not \"reject bad characters\".</li><li><strong>Never <code>eval</code> input</strong>, and never build commands as strings; use arrays: <code>cmd=(grep -c -- \"$pattern\" \"$file\"); \"${cmd[@]}\"</code>.</li><li><strong>Arithmetic is code</strong>: <code>$(( input ))</code> evaluates expressions, and in bash even array subscripts in them can run commands. Validate digits first: <code>[[ $n =~ ^[0-9]+$ ]]</code>.</li><li><strong>File names</strong> can start with <code>-</code>, contain spaces, newlines or globs: use <code>--</code>, quotes and null separators.</li><li><strong>Don't parse <code>ls</code></strong>; use globs or <code>find -print0</code>.</li><li><strong>Read config as data</strong>, not by <code>source</code>-ing an untrusted file (which executes it).</li></ul>\n<pre><code>is_uint()  { [[ $1 =~ ^[0-9]+$ ]]; }\nis_money() { [[ $1 =~ ^[0-9]+\\.[0-9]{2}$ ]]; }\nis_sku()   { [[ $1 =~ ^[A-Z]{2,8}$ ]]; }</code></pre>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nis_uint() { [[ $1 =~ ^[0-9]+$ ]]; }\nis_money() { [[ $1 =~ ^[0-9]+\\.[0-9]{2}$ ]]; }\nis_sku() { [[ $1 =~ ^[A-Z]{2,8}$ ]]; }\n\nfor input in 42 \"4 2\" \"-1\" \"7*6\" \"08\"; do\n    if is_uint \"$input\"; then\n        echo \"[$input] ok -> $(( 10#$input ))\"\n    else\n        echo \"[$input] rejected\"\n    fi\ndone\nfor amount in 12.50 12.5 \"12.50; rm -rf ~\" 0.99; do\n    is_money \"$amount\" && echo \"money ok: $amount\" || echo \"money rejected: $amount\"\ndone\npattern=\"-v\"\nfile=$(mktemp)\nprintf 'tea\\n-v\\n' > \"$file\"\ncmd=(grep -c -- \"$pattern\" \"$file\")\necho \"count of lines containing -v: $(\"${cmd[@]}\")\"\nx=\"2 + 3\"\necho \"arithmetic evaluated user text: $(( x ))\"\nrm -f -- \"$file\"",
"task": "<p>Write validators <code>is_qty</code> (1–99: <code>^[1-9][0-9]?$</code>), <code>is_sku</code> and <code>is_money</code> (as in the example), and a function <code>add_line SKU QTY PRICE</code> that returns 1 with a message on stderr naming the first invalid field (<code>bad sku \"oats\"</code>, <code>bad qty \"0\"</code>, <code>bad price \"3.5\"</code>) and otherwise prints the line total in cents (price as cents from the two regex groups). Run it on the four lines in the starter, printing <code>ok 698</code> or <code>rejected: …</code>.</p>\n<pre><code>ok 698\nrejected: bad sku \"oats\"\nrejected: bad qty \"0\"\nrejected: bad price \"3.5\"</code></pre>",
"st": "#!/usr/bin/env bash\nset -euo pipefail\n\nlines=(\"OATS 2 3.49\" \"oats 2 3.49\" \"TEA 0 4.50\" \"RICE 1 3.5\")",
"ck": "assert(/is_qty\\s*\\(\\)/.test(code) && /is_sku\\s*\\(\\)/.test(code) && /is_money\\s*\\(\\)/.test(code), \"Write the three validators.\");\nassert(/>&2/.test(code), \"Report the invalid field on stderr.\");\nassert(out.trim() === \"ok 698\\nrejected: bad sku \\\"oats\\\"\\nrejected: bad qty \\\"0\\\"\\nrejected: bad price \\\"3.5\\\"\", \"Check the four lines.\");",
"h": "if total=$(add_line $line 2>/tmp/err); then ... — simpler: if msg=$(add_line \"$sku\" \"$qty\" \"$price\" 2>&1); then echo \"ok $msg\"; else echo \"rejected: $msg\"; fi",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nlines=(\"OATS 2 3.49\" \"oats 2 3.49\" \"TEA 0 4.50\" \"RICE 1 3.5\")\n\nis_qty() { [[ $1 =~ ^[1-9][0-9]?$ ]]; }\nis_sku() { [[ $1 =~ ^[A-Z]{2,8}$ ]]; }\nis_money() { [[ $1 =~ ^([0-9]+)\\.([0-9]{2})$ ]]; }\n\nadd_line() {\n    local sku=$1 qty=$2 price=$3\n    is_sku \"$sku\" || { echo \"bad sku \\\"$sku\\\"\" >&2; return 1; }\n    is_qty \"$qty\" || { echo \"bad qty \\\"$qty\\\"\" >&2; return 1; }\n    is_money \"$price\" || { echo \"bad price \\\"$price\\\"\" >&2; return 1; }\n    local cents=$(( 10#${BASH_REMATCH[1]} * 100 + 10#${BASH_REMATCH[2]} ))\n    echo $(( qty * cents ))\n}\n\nfor line in \"${lines[@]}\"; do\n    read -r sku qty price <<< \"$line\"\n    if msg=$(add_line \"$sku\" \"$qty\" \"$price\" 2>&1); then\n        echo \"ok $msg\"\n    else\n        echo \"rejected: $msg\"\n    fi\ndone",
"deeper": "<p>The example's <code>$(( x ))</code> with <code>x=\"2 + 3\"</code> printing 5 shows why validation must come before arithmetic: the shell evaluates the <em>contents</em> of the variable as an expression. With array subscripts, crafted input like <code>a[$(command)]</code> can even run commands in some contexts, a real class of vulnerabilities in scripts that do math on untrusted input.</p>\n<p><code>BASH_REMATCH</code> still holds the groups from <code>is_money</code>'s match after the function returns, because it's a global set by the last successful <code>=~</code>.</p>",
"terms": [
[
"whitelist validation",
"Accepting only input that matches a known-good pattern."
],
[
"eval",
"Executes a string as shell code (avoid with input)."
],
[
"command array",
"A command and its arguments stored as an array."
]
],
"mistakes": [
"Arithmetic on unvalidated input.",
"Building commands in strings and eval-ing them.",
"Sourcing files you don't control."
],
"recap": [
"Quote everything.",
"Validate with ^...$ regexes.",
"Arrays for commands.",
"before file arguments."
],
"qs": [
{
"q": "What's printed?",
"w": "The variable's text was evaluated.",
"p": 1,
"c": "x=\"3 * 4\"\necho $(( x ))",
"a": "12"
},
{
"q": "What's printed?",
"w": "Anchored whitelist.",
"p": 1,
"c": "[[ \"12a\" =~ ^[0-9]+$ ]] && echo ok || echo no",
"a": "no"
},
{
"q": "Why store a command in an array instead of a string?",
"w": "\"${cmd[@]}\".",
"o": [
"Each argument stays exactly one word, with no re-parsing or eval",
"Arrays run faster",
"Strings can't hold commands"
],
"a": 0
},
{
"q": "What's printed?",
"w": "-- makes -n a pattern, which matches nothing.",
"p": 1,
"c": "f=\"-n\"\nprintf '%s\\n' a b | grep -c -- \"$f\" || true",
"a": "0"
},
{
"q": "What's the danger of source settings.conf on a file someone else can edit?",
"w": "Parse config as data.",
"o": [
"Sourcing executes it as code",
"It's slow",
"source can't read .conf files"
],
"a": 0
},
{
"q": "Which is safer for processing file names in a directory?",
"w": "Don't parse ls.",
"o": [
"A glob like for f in dir/* with quoted \"$f\"",
"for f in $(ls dir)"
],
"a": 0
}
],
"exOut": "[42] ok -> 42\n[4 2] rejected\n[-1] rejected\n[7*6] rejected\n[08] ok -> 8\nmoney ok: 12.50\nmoney rejected: 12.5\nmoney rejected: 12.50; rm -rf ~\nmoney ok: 0.99\ncount of lines containing -v: 1\narithmetic evaluated user text: 5"
},
{
"t": "Debugging and logging",
"m": 12,
"b": "<p>When a script misbehaves, make it show its work:</p>\n<pre><code>bash -x main.sh                 # trace every command (after expansion)\nset -x; ...; set +x             # trace just a section\nPS4='+ ${BASH_SOURCE##*/}:${LINENO}: '   # prefix trace lines with file:line\ndeclare -p stock                # print a variable exactly, including type and quoting\nbash -n main.sh                 # syntax check without running\nshellcheck main.sh              # static analysis (brew install shellcheck)</code></pre>\n<p>A small logging helper with levels and timestamps on stderr:</p>\n<pre><code>LOG_LEVEL=${LOG_LEVEL:-info}\nlog() {                                       # log LEVEL MESSAGE...\n    local level=$1; shift\n    declare -A rank=([debug]=0 [info]=1 [warn]=2 [error]=3)\n    (( rank[$level] &gt;= rank[$LOG_LEVEL] )) || return 0\n    printf '%s [%s] %s\\n' \"$(date +%H:%M:%S)\" \"$level\" \"$*\" &gt;&amp;2\n}</code></pre>\n<ul><li>Trace output goes to stderr, so it doesn't corrupt your script's data on stdout.</li><li><code>declare -p</code> is the best way to see what's really in a variable: invisible <code>\\r</code>, leading spaces, whether it's an array.</li><li><code>caller</code> inside a function prints the line and function it was called from.</li><li>Fix every ShellCheck warning you can; they flag real bugs (unquoted variables, <code>cd</code> without checks, useless <code>cat</code>).</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\ndeclare -A stock=([OATS]=14 [TEA]=2)\nname=$'Nigel\\r'\nitems=(a \"b c\")\ndeclare -p items\ndeclare -p name\necho \"stock has ${#stock[@]} keys: $(declare -p stock | grep -o '\\[[A-Z]*\\]' | sort | paste -sd' ' -)\"\nPS4='+ line ${LINENO}: '\ntrace=$(mktemp)\n{\n    set -x\n    total=$(( 2 * 349 ))\n    set +x\n} 2> \"$trace\"\ngrep -v 'set +x' \"$trace\"\nrm -f \"$trace\"\necho \"total $total\"\n\nLOG_LEVEL=info\nlog() {\n    local level=$1\n    shift\n    local -A rank=([debug]=0 [info]=1 [warn]=2 [error]=3)\n    (( rank[$level] >= rank[$LOG_LEVEL] )) || return 0\n    printf '[%s] %s\\n' \"$level\" \"$*\" >&2\n}\nlog debug \"hidden at info level\"\nlog info \"processing 3 files\" 2>&1\nlog error \"disk full\" 2>&1\nwhere() { caller 0 | awk '{ print \"called from function \" $2 }'; }\nouter() { where; }\nouter",
"task": "<p>Write <code>log LEVEL MESSAGE</code> with levels debug &lt; info &lt; warn &lt; error, filtering by <code>LOG_LEVEL</code> (default <code>warn</code> via <code>${LOG_LEVEL:-warn}</code>), printing <code>[LEVEL] message</code> in uppercase (<code>${level^^}</code>) to stderr. Call it with one message at each level, redirecting the script's stderr into stdout for the whole block with <code>{ ...; } 2&gt;&amp;1</code>, then print <code>declare -p</code> of a variable <code>sku</code> holding <code>OATS</code> with a trailing space, to reveal it: <code>declare -- sku=\"OATS \"</code>.</p>\n<pre><code>[WARN] stock low for TEA\n[ERROR] payment gateway down\ndeclare -- sku=\"OATS \"</code></pre>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/\\$\\{LOG_LEVEL:-warn\\}/.test(code), \"Default LOG_LEVEL to warn.\");\nassert(/\\^\\^/.test(code), \"Uppercase the level with ^^.\");\nassert(/declare -p sku/.test(code), \"Reveal sku with declare -p.\");\nassert(out.trim() === \"[WARN] stock low for TEA\\n[ERROR] payment gateway down\\ndeclare -- sku=\\\"OATS \\\"\", \"Check the three lines.\");",
"h": "local -A rank=([debug]=0 [info]=1 [warn]=2 [error]=3); (( rank[$level] >= rank[${LOG_LEVEL:-warn}] )) || return 0",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nlog() {\n    local level=$1\n    shift\n    local -A rank=([debug]=0 [info]=1 [warn]=2 [error]=3)\n    local threshold=${LOG_LEVEL:-warn}\n    (( rank[$level] >= rank[$threshold] )) || return 0\n    printf '[%s] %s\\n' \"${level^^}\" \"$*\" >&2\n}\n\n{\n    log debug \"cache warmed\"\n    log info \"processing orders\"\n    log warn \"stock low for TEA\"\n    log error \"payment gateway down\"\n} 2>&1\nsku=\"OATS \"\ndeclare -p sku",
"deeper": "<p><code>bash -x</code> is the single most useful debugging tool for shell scripts: seeing each command after expansion shows exactly where quoting went wrong or a variable was empty. A custom <code>PS4</code> with <code>${LINENO}</code> (single-quoted so it's expanded per line) makes long traces navigable.</p>\n<p>Logging to stderr with levels lets the same script be quiet in cron (<code>LOG_LEVEL=error</code>) and chatty while you develop (<code>LOG_LEVEL=debug ./main.sh</code>), without editing it.</p>",
"terms": [
[
"bash -x / set -x",
"Trace commands as they run."
],
[
"PS4",
"The prefix printed before each traced command."
],
[
"declare -p",
"Prints a variable's exact definition."
],
[
"ShellCheck",
"A static analyser for shell scripts."
],
[
"log levels",
"Severity labels for filtering messages."
]
],
"mistakes": [
"Debug output on stdout mixed with data.",
"echo \"$var\" hiding invisible characters (use declare -p).",
"Ignoring ShellCheck warnings."
],
"recap": [
"bash -x, set -x/+x, PS4.",
"declare -p var.",
"log() to stderr with levels.",
"shellcheck main.sh."
],
"qs": [
{
"q": "What's printed?",
"w": "Exact definition.",
"p": 1,
"c": "v=\"a b\"\ndeclare -p v",
"a": "declare -- v=\"a b\""
},
{
"q": "What's printed?",
"w": "-a marks an indexed array.",
"p": 1,
"c": "a=(x y)\ndeclare -p a",
"a": "declare -a a=([0]=\"x\" [1]=\"y\")"
},
{
"q": "Where does set -x print its trace?",
"w": "So data stays clean.",
"o": [
"stderr",
"stdout",
"A log file"
],
"a": 0
},
{
"q": "Which command checks a script's syntax without running it?",
"w": "No execution.",
"o": [
"bash -n main.sh",
"bash -x main.sh",
"bash -c main.sh"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Uppercase.",
"p": 1,
"c": "level=warn\necho \"${level^^}\"",
"a": "WARN"
},
{
"q": "Which tool finds common shell bugs by reading the script?",
"w": "brew install shellcheck.",
"a": "shellcheck"
}
],
"exOut": "declare -a items=([0]=\"a\" [1]=\"b c\")\ndeclare -- name=$'Nigel\\r'\nstock has 2 keys: [OATS] [TEA]\n+ line 14: total=698\ntotal 698\n[info] processing 3 files\n[error] disk full\ncalled from function outer"
},
{
"t": "Configuration and the environment",
"m": 12,
"b": "<p>Scripts are configured through <strong>environment variables</strong>, arguments and config files. Exported variables are passed to child processes:</p>\n<pre><code>export STORE=downtown            # visible to programs this script runs\nTAX_BP=725 ./report.sh           # set for one command only\nenv | grep '^STORE='             # list the environment\n: \"${API_KEY:?API_KEY must be set}\"      # require a variable\nSTORE=${STORE:-main}              # default</code></pre>\n<p>Reading a <code>key=value</code> config file <strong>as data</strong> (safer than <code>source</code>, which executes it):</p>\n<pre><code>declare -A config=()\nwhile IFS='=' read -r key value; do\n    [[ -z $key || $key == \\#* ]] &amp;&amp; continue\n    [[ $key =~ ^[a-z_]+$ ]] || continue\n    config[$key]=$value\ndone &lt; settings.conf</code></pre>\n<ul><li>Precedence convention: command-line options override environment variables, which override the config file, which overrides built-in defaults.</li><li>Shell variables aren't exported unless you <code>export</code> them: a child script won't see them.</li><li>Never put secrets in scripts or commit <code>.env</code> files; read them from the environment or macOS Keychain (<code>security find-generic-password -w -s name</code>).</li><li><code>source lib.sh</code> (or <code>. lib.sh</code>) loads functions from your own trusted library files.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nSTORE=downtown\nbash -c 'echo \"child sees STORE=[${STORE:-}]\"'\nexport STORE\nbash -c 'echo \"after export child sees STORE=[$STORE]\"'\nTAX_BP=900 bash -c 'echo \"one-off TAX_BP=$TAX_BP\"'\necho \"parent TAX_BP=[${TAX_BP:-unset}]\"\n( : \"${API_KEY:?API_KEY must be set}\" ) 2>&1 | sed 's/.*: //' || true\n\nconf=$(mktemp)\ncat > \"$conf\" <<'EOF'\n# settings\nstore=uptown\ntax_bp=725\nbad key=oops\nreorder_point=5\nEOF\ndeclare -A config=()\nwhile IFS='=' read -r key value; do\n    [[ -z $key || $key == \\#* ]] && continue\n    [[ $key =~ ^[a-z_]+$ ]] || { echo \"ignoring line: $key=$value\"; continue; }\n    config[$key]=$value\ndone < \"$conf\"\nrm -f \"$conf\"\nfor k in $(printf '%s\\n' \"${!config[@]}\" | sort); do echo \"$k=${config[$k]}\"; done",
"task": "<p>Implement settings precedence for a report script: defaults (<code>store=main</code>, <code>top=3</code>, <code>currency=USD</code>), overridden by the config file in the starter (read as data, not sourced), overridden by environment variables <code>REPORT_STORE</code> and <code>REPORT_TOP</code> when set. Simulate the environment by running the resolution in a child with <code>REPORT_TOP=5 bash -c ...</code>? Simpler: set <code>REPORT_TOP=5</code> as a normal variable before resolving. Print the final settings sorted: <code>currency=USD</code>, <code>store=uptown</code>, <code>top=5</code>.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail\n\nconfig_text=\"# report settings\nstore=uptown\ntop=10\"\nREPORT_TOP=5",
"ck": "assert(/declare -A/.test(code), \"Keep settings in an associative array.\");\nassert(/IFS='?='?\\s*read -r/.test(code) || /IFS=\"=\"\\s*read -r/.test(code), \"Read the config as key=value data.\");\nassert(!/source|\\.\\s+\\S+\\.conf/.test(code), \"Don't source the config.\");\nassert(out.trim() === \"currency=USD\\nstore=uptown\\ntop=5\", \"Check the three lines.\");",
"h": "[[ -n ${REPORT_TOP:-} ]] && settings[top]=$REPORT_TOP",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nconfig_text=\"# report settings\nstore=uptown\ntop=10\"\nREPORT_TOP=5\n\ndeclare -A settings=([store]=main [top]=3 [currency]=USD)\nwhile IFS='=' read -r key value; do\n    [[ -z $key || $key == \\#* ]] && continue\n    [[ -v settings[$key] ]] && settings[$key]=$value\ndone <<< \"$config_text\"\n[[ -n ${REPORT_STORE:-} ]] && settings[store]=$REPORT_STORE\n[[ -n ${REPORT_TOP:-} ]] && settings[top]=$REPORT_TOP\nfor k in $(printf '%s\\n' \"${!settings[@]}\" | sort); do\n    echo \"$k=${settings[$k]}\"\ndone",
"deeper": "<p>Only keys that already exist in the defaults are accepted from the file (<code>[[ -v settings[$key] ]]</code>), so a typo like <code>stroe=uptown</code> is ignored rather than creating a setting nobody reads; a stricter script would warn about it.</p>\n<p>The twelve-factor app methodology popularised \"config in the environment\" for web services; Docker, CI systems and cloud platforms all pass settings this way, which is why every language's standard library has a <code>getenv</code>.</p>",
"terms": [
[
"environment variable",
"A variable exported to child processes."
],
[
"export",
"Marks a variable for inclusion in the environment."
],
[
"precedence",
"The order in which configuration sources override each other."
],
[
"source",
"Runs a file in the current shell (for trusted code only)."
]
],
"mistakes": [
"Expecting unexported variables in child processes.",
"Sourcing config files from untrusted places.",
"Secrets hard-coded in scripts."
],
"recap": [
"export VAR, VAR=value cmd.",
"${VAR:-default}, ${VAR:?error}.",
"Read key=value as data.",
"Options > env > file > defaults."
],
"qs": [
{
"q": "What's printed?",
"w": "Not exported.",
"p": 1,
"c": "X=1\nbash -c 'echo \"[${X:-}]\"'",
"a": "[]"
},
{
"q": "What's printed?",
"w": "Exported to the child.",
"p": 1,
"c": "export X=1\nbash -c 'echo \"[$X]\"'",
"a": "[1]"
},
{
"q": "What's printed?",
"w": "Set for that command only.",
"p": 1,
"c": "Y=2 bash -c 'printf \"%s \" \"$Y\"'\necho \"[${Y:-}]\"",
"a": "2 []"
},
{
"q": "Why read a config file as key=value data instead of using source?",
"w": "Data, not code.",
"o": [
"source executes the file, so anything in it would run",
"source is slower",
"source can't read files with equals signs"
],
"a": 0
},
{
"q": "What does : \"${API_KEY:?missing}\" do when API_KEY is unset?",
"w": "A required variable.",
"o": [
"Prints an error and stops the script",
"Sets API_KEY to missing",
"Nothing"
],
"a": 0
},
{
"q": "Which usually wins when both are set: a command-line option or an environment variable?",
"w": "Most specific wins.",
"o": [
"The command-line option",
"The environment variable"
],
"a": 0
}
],
"exOut": "child sees STORE=[]\nafter export child sees STORE=[downtown]\none-off TAX_BP=900\nparent TAX_BP=[unset]\nAPI_KEY must be set\nignoring line: bad key=oops\nreorder_point=5\nstore=uptown\ntax_bp=725"
},
{
"t": "Level project: a loyalty-points command",
"m": 40,
"project": true,
"b": "<p>The loyalty program from the Go, Rust and PHP courses, as a command-line tool. Each call is a separate run (a subshell standing in for a new process), so state lives in a file, as it would for a real CLI. Requirements:</p>\n<ul><li>Strict mode, a <code>die</code> helper with distinct exit statuses, and errors on stderr.</li><li><code>loyalty COMMAND ARGS</code>: <code>open NAME EMAIL</code> (name required; email must contain exactly one <code>@</code>, else <code>invalid email \"…\"</code>), <code>greet</code>, <code>purchase AMOUNT</code> (like <code>120.00</code>), <code>redeem POINTS</code>, <code>history</code>, <code>summary</code>, dispatched to <code>cmd_*</code> functions checked with <code>declare -F</code>.</li><li>State in a <code>key=value</code> file, read as data and written atomically (temp file + <code>mv</code>).</li><li>Rules: 1 point per whole dollar, doubled at Gold (at the tier <em>before</em> the purchase); Silver at $250 spend, Gold at $1000 (tier changes recorded in history); redeem in multiples of 100, not more than the balance, 100 points = $5.00.</li><li>The demo prints error messages prefixed with the command, as below.</li></ul>\n<pre><code>Welcome back, Nigel!\ninvalid email \"nigel.example.com\"\nredeemed $15.00\nredeem 250: points must be a multiple of 100\nredeem 5000: only 1170 points available\nhistory: purchase $120.00, purchase $150.00, tier -&gt; Silver, purchase $800.00, tier -&gt; Gold, redeem 300, purchase $200.00\nNigel: Gold, spent $1270.00, 1170 points</code></pre>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nstate=$(mktemp)\ntrap 'rm -f \"$state\"' EXIT\nsave() {\n    local tmp\n    tmp=$(mktemp)\n    printf '%s=%s\\n' points \"$1\" tier \"$2\" > \"$tmp\"\n    mv \"$tmp\" \"$state\"\n}\nload() {\n    local key value\n    while IFS='=' read -r key value; do\n        case $key in points|tier) printf -v \"$key\" '%s' \"$value\" ;; esac\n    done < \"$state\"\n}\nsave 120 Silver\n( load; echo \"loaded points=$points tier=$tier\" )",
"task": "<p>Implement the tool and the demo calls. A <code>try LABEL COMMAND...</code> helper that runs <code>( loyalty ... )</code> capturing stderr, and prints <code>LABEL</code> plus the message on failure, keeps the demo short.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/set -euo pipefail/.test(code), \"Use strict mode.\");\nassert(/die\\s*\\(\\)/.test(code) && /declare -F/.test(code), \"Use die and dispatch with declare -F.\");\nassert(/mv\\s+\"\\$\\w+\"\\s+\"\\$\\w+\"/.test(code), \"Write the state file atomically with mv.\");\nassert(out.trim() === \"Welcome back, Nigel!\\ninvalid email \\\"nigel.example.com\\\"\\nredeemed $15.00\\nredeem 250: points must be a multiple of 100\\nredeem 5000: only 1170 points available\\nhistory: purchase $120.00, purchase $150.00, tier -> Silver, purchase $800.00, tier -> Gold, redeem 300, purchase $200.00\\nNigel: Gold, spent $1270.00, 1170 points\", \"Check the output line by line.\");",
"h": "cmd_purchase() { is_money \"$1\" || die 2 \"bad amount \\\"$1\\\"\"; local cents=$(( 10#${BASH_REMATCH[1]} * 100 + 10#${BASH_REMATCH[2]} )); points=$(( points + cents / 100 * $(multiplier) )); ... }",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nSTATE=$(mktemp)\ntrap 'rm -f \"$STATE\"' EXIT\n\ndie() {\n    local status=$1\n    shift\n    printf '%s\\n' \"$*\" >&2\n    exit \"$status\"\n}\n\nmoney() {\n    printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 ))\n}\n\nis_money() { [[ $1 =~ ^([0-9]+)\\.([0-9]{2})$ ]]; }\n\nname=\"\" email=\"\" points=0 tier=Standard spend=0 history=\"\"\n\nload_state() {\n    local key value\n    [[ -s $STATE ]] || return 0\n    while IFS='=' read -r key value; do\n        case $key in\n            name|email|points|tier|spend|history) printf -v \"$key\" '%s' \"$value\" ;;\n        esac\n    done < \"$STATE\"\n}\n\nsave_state() {\n    local tmp\n    tmp=$(mktemp)\n    printf '%s=%s\\n' name \"$name\" email \"$email\" points \"$points\" tier \"$tier\" spend \"$spend\" history \"$history\" > \"$tmp\"\n    mv \"$tmp\" \"$STATE\"\n}\n\nrecord() {\n    history=${history:+$history|}$1\n}\n\ntier_for() {\n    if (( $1 >= 100000 )); then echo Gold\n    elif (( $1 >= 25000 )); then echo Silver\n    else echo Standard\n    fi\n}\n\ncmd_open() {\n    (( $# == 2 )) || die 2 \"usage: open NAME EMAIL\"\n    [[ -n $1 ]] || die 3 \"name required\"\n    local ats=${2//[^@]/}\n    (( ${#ats} == 1 )) || die 3 \"invalid email \\\"$2\\\"\"\n    name=$1 email=$2 points=0 tier=Standard spend=0 history=\"\"\n    save_state\n}\n\ncmd_greet() {\n    echo \"Welcome back, $name!\"\n}\n\ncmd_purchase() {\n    is_money \"${1:-}\" || die 2 \"bad amount \\\"${1:-}\\\"\"\n    local cents=$(( 10#${BASH_REMATCH[1]} * 100 + 10#${BASH_REMATCH[2]} ))\n    local mult=1\n    [[ $tier == Gold ]] && mult=2\n    points=$(( points + cents / 100 * mult ))\n    spend=$(( spend + cents ))\n    record \"purchase $(money \"$cents\")\"\n    local new_tier\n    new_tier=$(tier_for \"$spend\")\n    if [[ $new_tier != \"$tier\" ]]; then\n        tier=$new_tier\n        record \"tier -> $tier\"\n    fi\n    save_state\n}\n\ncmd_redeem() {\n    local p=${1:-}\n    [[ $p =~ ^[0-9]+$ ]] && (( 10#$p > 0 && 10#$p % 100 == 0 )) || die 4 \"points must be a multiple of 100\"\n    p=$(( 10#$p ))\n    (( p <= points )) || die 5 \"only $points points available\"\n    points=$(( points - p ))\n    record \"redeem $p\"\n    save_state\n    echo \"redeemed $(money $(( p / 100 * 500 )))\"\n}\n\ncmd_history() {\n    echo \"history: ${history//|/, }\"\n}\n\ncmd_summary() {\n    echo \"$name: $tier, spent $(money \"$spend\"), $points points\"\n}\n\nloyalty() {\n    local cmd=${1:-}\n    shift || true\n    declare -F \"cmd_$cmd\" > /dev/null || die 2 \"unknown command \\\"$cmd\\\"\"\n    [[ $cmd == open ]] || load_state\n    \"cmd_$cmd\" \"$@\"\n}\n\ntry() {\n    local label=$1 out\n    shift\n    if out=$( (loyalty \"$@\") 2>&1 ); then\n        [[ -z $out ]] || echo \"$out\"\n    else\n        echo \"$label$out\"\n    fi\n}\n\ntry \"\" open Nigel nigel@example.com\ntry \"\" greet\ntry \"\" open Nigel nigel.example.com\ntry \"\" purchase 120.00\ntry \"\" purchase 150.00\ntry \"\" purchase 800.00\ntry \"\" redeem 300\ntry \"\" purchase 200.00\ntry \"redeem 250: \" redeem 250\ntry \"redeem 5000: \" redeem 5000\ntry \"\" history\ntry \"\" summary",
"deeper": "<p>Same rules and output as the Go, Rust and PHP versions. What's different is the architecture: every command is a fresh run that loads state from a file and saves it back, exactly how a real CLI like <code>git</code> works between invocations. That forces the good habits from this level: state read as data (never <code>source</code>d), atomic writes so a crash can't leave half a file, distinct exit codes, and messages on stderr.</p>\n<p>The failed <code>open</code> with a bad email exits before touching the state file, so Nigel's account is untouched: validation before mutation, in shell form.</p>",
"terms": [
[
"CLI",
"A command-line interface: a program driven by arguments."
],
[
"atomic write",
"Writing a temp file and renaming it over the original."
],
[
"state file",
"A file that keeps data between runs."
]
],
"mistakes": [
"Sourcing the state file.",
"Writing the state file in place (a crash corrupts it).",
"Updating the tier before awarding points."
],
"recap": [
"Strict mode, die, distinct statuses.",
"Dispatch with declare -F.",
"Load/save state as key=value data.",
"Each command a separate run."
],
"mac": "<p>On your Mac, turn it into a real tool: replace the demo with <code>loyalty \"$@\"</code>, set <code>STATE=${LOYALTY_STATE:-$HOME/.loyalty}</code> (and drop the trap that deletes it), <code>chmod +x</code> it, and run <code>./loyalty purchase 42.00</code> several times; the points persist between runs.</p>",
"qs": [
{
"q": "How many points does the $800.00 purchase earn?",
"w": "Earned at Silver (1×) before the upgrade to Gold.",
"a": "800"
},
{
"q": "Why is the state written to a temp file and moved into place?",
"w": "Atomic replace.",
"o": [
"A crash mid-write can't leave a half-written state file",
"mv is faster than >",
"To keep a backup"
],
"a": 0
},
{
"q": "What's Nigel's point balance right after redeem 300?",
"w": "120 + 150 + 800 = 1070, minus 300.",
"a": "770"
},
{
"q": "Why does each command run in a subshell?",
"w": "Simulates real CLI runs.",
"o": [
"To behave like a separate process, so state must come from the file",
"Subshells are faster",
"set -e requires it"
],
"a": 0
},
{
"q": "Which helper reads the state file safely?",
"w": "Data, not code.",
"o": [
"A while IFS='=' read loop that only accepts known keys",
"source \"$STATE\"",
"eval \"$(cat \"$STATE\")\""
],
"a": 0
},
{
"q": "What exit status does an invalid redeem amount use here?",
"w": "Distinct from usage (2) and validation of open (3).",
"a": "4"
}
],
"exOut": "loaded points=120 tier=Silver"
}
],
"predict": [
{
"c": "set -e\nf() { false; echo \"inside\"; }\nf || echo \"f failed\"",
"o": [
"inside",
"f failed"
],
"a": "inside",
"why": "-e is disabled inside a function called as part of ||."
},
{
"c": "set -o pipefail\nprintf 'a\\n' | grep -q b | cat\necho \"status $?\"",
"o": [
"status 1",
"status 0"
],
"a": "status 1",
"why": "grep's failure is reported."
},
{
"c": "set -u\narr=()\necho \"count ${#arr[@]}\"",
"o": [
"count 0",
"An unbound variable error"
],
"a": "count 0",
"why": "Counting an empty array is fine."
},
{
"c": "f() { local OPTIND o; while getopts \"ab\" o; do printf '%s' \"$o\"; done; echo; }\nf -ba",
"o": [
"ba",
"ab"
],
"a": "ba",
"why": "Options in the order given."
},
{
"c": "x=5\n(( x > 3 )) && echo big || echo small",
"o": [
"big",
"small"
],
"a": "big",
"why": "Arithmetic as a condition."
},
{
"c": "v=$'a\\tb'\ndeclare -p v",
"o": [
"declare -- v=$'a\\tb'",
"declare -- v=\"a b\""
],
"a": "declare -- v=$'a\\tb'",
"why": "declare -p shows control characters."
},
{
"c": "export A=1\nunset A\nbash -c 'echo \"[${A:-gone}]\"'",
"o": [
"[gone]",
"[1]"
],
"a": "[gone]",
"why": "unset removes it from the environment too."
},
{
"c": "die() { printf '%s ' \"$2\"; return \"$1\"; }\ndie 3 oops || echo \"status $?\"",
"o": [
"oops status 3",
"status 3"
],
"a": "oops status 3",
"why": "The message prints, then the failure is handled."
},
{
"c": "is_qty() { [[ $1 =~ ^[1-9][0-9]?$ ]]; }\nok=()\nfor q in 0 7 99 100; do is_qty \"$q\" && ok+=(\"$q\"); done\necho \"${ok[*]}\"",
"o": [
"7 99",
"0 7 99 100"
],
"a": "7 99",
"why": "1-99 only."
},
{
"c": "h=\"purchase \\$120.00|tier -> Silver\"\necho \"${h//|/, }\"",
"o": [
"purchase $120.00, tier -> Silver",
"purchase $120.00|tier -> Silver"
],
"a": "purchase $120.00, tier -> Silver",
"why": "Replace every |."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\nset -euo pipefail\ncount=0\nfor sku in OATS TEA; do\n    (( count++ ))\ndone\necho \"counted $count\"",
"o": "counted 2",
"tip": "(( count++ )) evaluates to 0 the first time, which is a failure status, so set -e exits immediately. Use pre-increment.",
"fix": "#!/usr/bin/env bash\nset -euo pipefail\ncount=0\nfor sku in OATS TEA; do\n    (( ++count ))\ndone\necho \"counted $count\""
},
{
"c": "#!/usr/bin/env bash\nset -euo pipefail\nfatal=$(printf 'INFO ok\\n' | grep -c FATAL)\necho \"fatal lines: $fatal\"",
"o": "fatal lines: 0",
"tip": "grep -c finds nothing and exits 1, so set -e (with pipefail) stops the script. Add || true.",
"fix": "#!/usr/bin/env bash\nset -euo pipefail\nfatal=$(printf 'INFO ok\\n' | grep -c FATAL || true)\necho \"fatal lines: $fatal\""
},
{
"c": "#!/usr/bin/env bash\nset -euo pipefail\nload() {\n    local data=$(cat /no/such/state.txt 2>/dev/null)\n    echo \"loaded: [$data]\"\n}\nload || echo \"load failed\"",
"o": "load failed",
"tip": "local masks cat's failure (the line's status is local's), so load carries on with empty data. Declare and assign separately, and return on failure (set -e is off inside a function called with ||).",
"fix": "#!/usr/bin/env bash\nset -euo pipefail\nload() {\n    local data\n    data=$(cat /no/such/state.txt 2>/dev/null) || return 1\n    echo \"loaded: [$data]\"\n}\nload || echo \"load failed\""
},
{
"c": "#!/usr/bin/env bash\nseen=()\nparse() {\n    while getopts \"n:\" opt; do\n        case $opt in n) seen+=(\"n=$OPTARG\") ;; esac\n    done\n}\nparse -n 1\nparse -n 2\necho \"${seen[*]}\"",
"o": "n=1 n=2",
"tip": "OPTIND is global, so the second call starts after the first call's options and parses nothing. Make it local.",
"fix": "#!/usr/bin/env bash\nseen=()\nparse() {\n    local OPTIND opt\n    while getopts \"n:\" opt; do\n        case $opt in n) seen+=(\"n=$OPTARG\") ;; esac\n    done\n}\nparse -n 1\nparse -n 2\necho \"${seen[*]}\""
},
{
"c": "#!/usr/bin/env bash\ndie() { echo \"error: $*\"; exit 0; }\n( die \"missing file\" ) > /dev/null\necho \"status $?\"",
"o": "status 1",
"tip": "die exits with 0 (success) and prints to stdout, so callers can't tell it failed. Exit non-zero and use stderr.",
"fix": "#!/usr/bin/env bash\ndie() { echo \"error: $*\" >&2; exit 1; }\n( die \"missing file\" ) 2> /dev/null\necho \"status $?\""
},
{
"c": "#!/usr/bin/env bash\nqty=\"2+3\"\necho \"line total: $(( qty * 349 ))\"",
"o": "error: bad quantity \"2+3\"",
"tip": "The input is evaluated as arithmetic (and as 2 + 3 * 349 = 1049). Validate before computing.",
"fix": "#!/usr/bin/env bash\nqty=\"2+3\"\nif [[ $qty =~ ^[0-9]+$ ]]; then\n    echo \"line total: $(( qty * 349 ))\"\nelse\n    echo \"error: bad quantity \\\"$qty\\\"\"\nfi"
},
{
"c": "#!/usr/bin/env bash\nSTORE=uptown\nbash -c 'echo \"store: ${STORE:-none}\"'",
"o": "store: uptown",
"tip": "STORE isn't exported, so the child process doesn't see it.",
"fix": "#!/usr/bin/env bash\nexport STORE=uptown\nbash -c 'echo \"store: ${STORE:-none}\"'"
},
{
"c": "#!/usr/bin/env bash\nconf=$(mktemp)\nprintf 'store=uptown\\ntouch /tmp/pwned-$$\\n' > \"$conf\"\nsource \"$conf\"\necho \"store=$store, side effect: $([[ -e /tmp/pwned-$$ ]] && echo yes || echo no)\"\nrm -f \"$conf\" \"/tmp/pwned-$$\"",
"o": "store=uptown, side effect: no",
"tip": "source executes every line, so the config ran a command. Read it as key=value data instead.",
"fix": "#!/usr/bin/env bash\nconf=$(mktemp)\nprintf 'store=uptown\\ntouch /tmp/pwned-$$\\n' > \"$conf\"\nwhile IFS='=' read -r key value; do\n    [[ $key == store ]] && store=$value\ndone < \"$conf\"\necho \"store=$store, side effect: $([[ -e /tmp/pwned-$$ ]] && echo yes || echo no)\"\nrm -f \"$conf\" \"/tmp/pwned-$$\""
}
]
});
