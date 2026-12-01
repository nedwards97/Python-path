/* generated from course-src/bash/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Files, redirection and the filesystem",
"blurb": "Working with files safely: paths and directories, creating, copying, moving and deleting, file tests and permissions, redirection of every stream, globbing and its options, find with xargs, subshells and process substitution, and temporary files cleaned up by trap, ending with a downloads organizer.",
"lessons": [
{
"t": "Paths and directories",
"m": 12,
"b": "<p>Every process has a <strong>current directory</strong>. Paths are either <strong>absolute</strong> (from the root <code>/</code>) or <strong>relative</strong> (from the current directory):</p>\n<pre><code>pwd                         # print working directory\ncd ~/code/bash              # ~ is your home directory (/Users/nigel on a Mac)\ncd ..                       # parent; . is the current directory\ncd -                        # back to the previous directory\nmkdir -p data/raw/2026      # create, including missing parents; no error if it exists\nbasename /a/b/report.csv    # report.csv      (or ${path##*/})\ndirname /a/b/report.csv     # /a/b            (or ${path%/*})</code></pre>\n<ul><li>Scripts shouldn't assume where they're run from. Find the script's own folder with <code>script_dir=$(cd \"$(dirname \"${BASH_SOURCE[0]}\")\" &amp;&amp; pwd)</code> and build paths from it.</li><li><code>cd</code> in a script changes directory for the rest of the script; check it worked: <code>cd \"$dir\" || exit 1</code>.</li><li>macOS paths often contain spaces (\"Application Support\", iCloud's \"Mobile Documents\"), so quote every path.</li><li>The lessons work inside a fresh temporary directory from <code>mktemp -d</code>, so they never touch your real files and print only relative paths.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\nmkdir -p data/raw/2026 \"data/My Reports\"\ncd data/raw || exit 1\necho \"inside: ${PWD#\"$work\"/}\"\ncd ../..\necho \"back to the top: [${PWD#\"$work\"}]\"\npath=\"/Users/nigel/Library/Application Support/notes.txt\"\necho \"$(basename \"$path\") | $(dirname \"$path\")\"\necho \"${path##*/} | ${path%/*}\"\nfor d in data/*/; do\n    echo \"dir: $d\"\ndone\ncd /nonexistent 2>/dev/null || echo \"cd failed, staying put\"\nrm -rf \"$work\"",
"task": "<p>In a temp directory (<code>mktemp -d</code>, <code>cd</code> into it with <code>|| exit 1</code>), create the tree <code>shop/{receipts,reports}/2026</code> in one <code>mkdir -p</code> using brace expansion, then print each directory exactly two levels below <code>shop</code>, found by the glob <code>shop/*/*/</code> (one per line, without the trailing slash, using <code>${d%/}</code>), then print the base name and directory of <code>shop/reports/2026/daily.csv</code> using parameter expansion: <code>daily.csv in shop/reports/2026</code>. Remove the temp directory at the end.</p>\n<pre><code>shop/receipts/2026\nshop/reports/2026\ndaily.csv in shop/reports/2026</code></pre>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/mktemp -d/.test(code) && /cd\\s+\"\\$\\w+\"\\s*\\|\\|\\s*exit/.test(code), \"Work in a mktemp -d directory and cd with || exit.\");\nassert(/mkdir -p shop\\/\\{receipts,reports\\}\\/2026/.test(code), \"Create the tree with one mkdir -p and brace expansion.\");\nassert(/rm -rf/.test(code), \"Remove the temp directory.\");\nassert(out.trim() === \"shop/receipts/2026\\nshop/reports/2026\\ndaily.csv in shop/reports/2026\", \"Check the three lines.\");",
"h": "for d in shop/*/*/; do echo \"${d%/}\"; done",
"s": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\nmkdir -p shop/{receipts,reports}/2026\nfor d in shop/*/*/; do\n    echo \"${d%/}\"\ndone\nfile=\"shop/reports/2026/daily.csv\"\necho \"${file##*/} in ${file%/*}\"\ncd / && rm -rf \"$work\"",
"deeper": "<p>A glob ending in <code>/</code> matches only directories, which makes <code>shop/*/*/</code> a quick way to list a level of a tree; the trailing slash is then removed with <code>${d%/}</code>.</p>\n<p>Leaving the temp directory before deleting it (<code>cd /</code>) is good hygiene: deleting the directory you're standing in works on macOS and Linux, but leaves the shell in a vanished directory.</p>",
"terms": [
[
"absolute path",
"A path starting from / (the root)."
],
[
"relative path",
"A path from the current directory."
],
[
"working directory",
"The directory a process is \"in\" ($PWD)."
],
[
"mkdir -p",
"Creates a directory and any missing parents."
]
],
"mistakes": [
"Unquoted paths with spaces.",
"cd without checking it succeeded.",
"Scripts that only work when run from one folder."
],
"recap": [
"pwd, cd, ~, ., ..",
"mkdir -p with brace expansion.",
"basename / dirname or ${p##*/} / ${p%/*}.",
"Work in mktemp -d for experiments."
],
"qs": [
{
"q": "What's printed?",
"w": "basename can strip a suffix.",
"p": 1,
"c": "p=\"/a/b/c.txt\"\necho \"$(basename \"$p\" .txt)\"",
"a": "c"
},
{
"q": "What's printed?",
"w": "Like dirname.",
"p": 1,
"c": "p=\"/a/b/c.txt\"\necho \"${p%/*}\"",
"a": "/a/b"
},
{
"q": "What does mkdir -p do if the directory already exists?",
"w": "Idempotent.",
"o": [
"Nothing, and it succeeds",
"It fails with an error",
"It empties the directory"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The last path component.",
"p": 1,
"c": "d=$(mktemp -d)\ncd \"$d\" && mkdir -p x/y && cd x/y && echo \"${PWD##*/}\"\nrm -rf \"$d\"",
"a": "y"
},
{
"q": "Which character is shorthand for your home directory?",
"w": "/Users/you on a Mac.",
"a": "~"
},
{
"q": "Why write cd \"$dir\" || exit 1 in scripts?",
"w": "Fail safely.",
"o": [
"If cd fails, later commands would run in the wrong directory",
"cd needs a status to work",
"exit 1 makes cd faster"
],
"a": 0
}
],
"exOut": "inside: data/raw\nback to the top: []\nnotes.txt | /Users/nigel/Library/Application Support\nnotes.txt | /Users/nigel/Library/Application Support\ndir: data/My Reports/\ndir: data/raw/\ncd failed, staying put"
},
{
"t": "Creating, copying, moving and deleting",
"m": 14,
"b": "<p>The core file commands:</p>\n<table><tr><th>Command</th><th>Does</th></tr>\n<tr><td><code>touch f</code></td><td>create an empty file (or update its time)</td></tr><tr><td><code>cp src dst</code></td><td>copy; <code>cp -R dir dst</code> copies a directory</td></tr><tr><td><code>mv src dst</code></td><td>move or rename</td></tr><tr><td><code>rm f</code></td><td>delete (no Trash, no undo!)</td></tr><tr><td><code>rm -r dir</code></td><td>delete a directory and everything in it</td></tr><tr><td><code>cp -n</code> / <code>mv -n</code></td><td>never overwrite an existing file</td></tr><tr><td><code>chmod +x f</code></td><td>make executable; <code>chmod 600 f</code>: owner read/write only</td></tr></table>\n<p>Test files before acting on them:</p>\n<pre><code>[[ -e $p ]]   # exists        [[ -f $p ]]  regular file    [[ -d $p ]]  directory\n[[ -s $p ]]   # non-empty     [[ -r $p ]]  readable        [[ -x $p ]]  executable\n[[ $a -nt $b ]]               # a is newer than b</code></pre>\n<ul><li><strong><code>rm -rf \"$dir/\"*</code> with an empty <code>$dir</code> becomes <code>rm -rf /*</code></strong>. Guard with <code>${dir:?}</code>, which stops the script if the variable is empty: <code>rm -rf \"${dir:?}/\"*</code>.</li><li><code>mv</code> silently overwrites an existing target; check first or use <code>-n</code>.</li><li><code>cp -p</code> keeps timestamps and permissions; macOS's <code>cp -R</code> and GNU's <code>cp -r</code> both copy directories (<code>-R</code> works on both).</li></ul>",
"ex": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\ntouch notes.txt\nprintf 'zone=east\\n' > config.txt\ncp config.txt config.bak\nmv notes.txt todo.txt\nmkdir -p archive\ncp -R archive archive-copy\nfor p in todo.txt config.txt config.bak archive missing.txt; do\n    if [[ -d $p ]]; then kind=\"directory\"\n    elif [[ -f $p && -s $p ]]; then kind=\"file with content\"\n    elif [[ -f $p ]]; then kind=\"empty file\"\n    else kind=\"missing\"\n    fi\n    echo \"$p: $kind\"\ndone\nprintf 'new\\n' > other.txt\nmv -n other.txt config.txt 2>/dev/null\necho \"config still: $(cat config.txt)\"\nchmod +x todo.txt\n[[ -x todo.txt ]] && echo \"todo.txt is executable\"\nempty=\"\"\n( rm -rf \"${empty:?refusing to delete with an empty path}/\"* ) 2>&1 | sed 's/.*: //'\ncd / && rm -rf \"$work\"",
"task": "<p>In a temp directory, create <code>receipts/</code> with three files: <code>r1.txt</code> (content <code>12.50</code>), <code>r2.txt</code> (empty, via <code>touch</code>) and <code>r3.txt</code> (content <code>8.75</code>). Move every non-empty receipt into <code>receipts/filed/</code> (test with <code>-s</code>), delete the empty ones, then print what's left: <code>filed: r1.txt r3.txt</code> and <code>remaining: 0</code> (count regular files directly in <code>receipts/</code>). Use <code>${work:?}</code> when cleaning up.</p>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/touch/.test(code) && /-s/.test(code), \"Create with touch and test with -s.\");\nassert(/\\$\\{work:\\?/.test(code), \"Guard the cleanup with ${work:?}.\");\nassert(out.trim() === \"filed: r1.txt r3.txt\\nremaining: 0\", \"Check both lines.\");",
"h": "for f in receipts/*.txt; do if [[ -s $f ]]; then mv \"$f\" receipts/filed/; else rm \"$f\"; fi; done",
"s": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\nmkdir -p receipts/filed\nprintf '12.50\\n' > receipts/r1.txt\ntouch receipts/r2.txt\nprintf '8.75\\n' > receipts/r3.txt\nfor f in receipts/*.txt; do\n    if [[ -s $f ]]; then\n        mv \"$f\" receipts/filed/\n    else\n        rm \"$f\"\n    fi\ndone\nfiled=()\nfor f in receipts/filed/*; do filed+=(\"${f##*/}\"); done\necho \"filed: ${filed[*]}\"\nremaining=0\nfor f in receipts/*; do [[ -f $f ]] && (( ++remaining )); done\necho \"remaining: $remaining\"\ncd / && rm -rf \"${work:?}\"",
"deeper": "<p>Valve's Steam client for Linux once shipped a script containing <code>rm -rf \"$STEAMROOT/\"*</code>; when <code>STEAMROOT</code> was empty, it deleted users' entire home directories. <code>${var:?}</code> turns that disaster into an error message, and Level 5's <code>set -u</code> catches unset variables everywhere.</p>\n<p>On a Mac, deleting with <code>rm</code> skips the Trash. If you want recoverable deletes in personal scripts, macOS 14+ has a <code>trash</code> command (or move files into <code>~/.Trash</code>).</p>",
"terms": [
[
"touch",
"Creates an empty file or updates its timestamp."
],
[
"mv -n",
"Moves without overwriting an existing file."
],
[
"file test",
"[[ -f ]], [[ -d ]], [[ -s ]] and friends."
],
[
"${var:?}",
"Stops the script if var is unset or empty."
]
],
"mistakes": [
"rm -rf \"$dir/\"* with a possibly empty $dir.",
"mv overwriting files silently.",
"Forgetting rm has no undo."
],
"recap": [
"touch, cp (-R), mv (-n), rm (-r).",
"[[ -e -f -d -s -x ]].",
"chmod +x.",
"Guard deletes with ${var:?}."
],
"qs": [
{
"q": "Which test is true for a non-empty regular file?",
"w": "-s checks size > 0.",
"o": [
"-s",
"-e",
"-z"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Exists, zero size.",
"p": 1,
"c": "d=$(mktemp -d)\ntouch \"$d/a\"\n[[ -f $d/a && ! -s $d/a ]] && echo \"empty file\"\nrm -rf \"$d\"",
"a": "empty file"
},
{
"q": "What happens with rm -rf \"${dir:?}/\"* when dir is empty?",
"w": "The :? guard.",
"o": [
"The script stops with an error instead of deleting from /",
"It deletes the current directory",
"It does nothing silently"
],
"a": 0
},
{
"q": "What's printed?",
"w": "mv overwrote b.",
"p": 1,
"c": "d=$(mktemp -d)\necho one > \"$d/a\"; echo two > \"$d/b\"\nmv \"$d/a\" \"$d/b\"\ncat \"$d/b\"\nrm -rf \"$d\"",
"a": "one"
},
{
"q": "Which command makes a script executable?",
"w": "Then ./script.sh.",
"o": [
"chmod +x script.sh",
"chmod -x script.sh",
"exec script.sh"
],
"a": 0
},
{
"q": "Does rm move files to the Trash on a Mac?",
"w": "No undo.",
"o": [
"No, they're deleted immediately",
"Yes"
],
"a": 0
}
],
"exOut": "todo.txt: empty file\nconfig.txt: file with content\nconfig.bak: file with content\narchive: directory\nmissing.txt: missing\nconfig still: zone=east\ntodo.txt is executable\nrefusing to delete with an empty path"
},
{
"t": "Redirection",
"m": 14,
"b": "<p>Redirection connects a command's streams to files:</p>\n<table><tr><th>Syntax</th><th>Effect</th></tr>\n<tr><td><code>cmd &gt; f</code></td><td>stdout to f (truncate)</td></tr><tr><td><code>cmd &gt;&gt; f</code></td><td>stdout appended to f</td></tr><tr><td><code>cmd &lt; f</code></td><td>stdin from f</td></tr><tr><td><code>cmd 2&gt; f</code></td><td>stderr to f</td></tr><tr><td><code>cmd &gt; f 2&gt;&amp;1</code></td><td>stdout and stderr to f (order matters!)</td></tr><tr><td><code>cmd &amp;&gt; f</code></td><td>same, bash shorthand</td></tr><tr><td><code>cmd 2&gt;/dev/null</code></td><td>discard errors</td></tr><tr><td><code>cmd | tee -a log</code></td><td>see output and append it to a log</td></tr><tr><td><code>echo \"error\" &gt;&amp;2</code></td><td>write to stderr</td></tr></table>\n<ul><li>Streams are numbered file descriptors: 0 stdin, 1 stdout, 2 stderr. <code>2&gt;&amp;1</code> means \"make 2 go wherever 1 goes <em>now</em>\", so <code>cmd 2&gt;&amp;1 &gt; f</code> sends errors to the terminal and output to f.</li><li><code>&gt;</code> truncates the file before the command runs: <code>sort f &gt; f</code> empties f. Write to a temp file and <code>mv</code> it.</li><li><code>set -o noclobber</code> makes <code>&gt;</code> refuse to overwrite; <code>&gt;|</code> forces it.</li><li><code>exec &gt; log 2&gt;&amp;1</code> redirects the rest of the whole script.</li><li>A <code>{ ...; } &gt; f</code> block redirects several commands at once.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\necho \"first\" > log.txt\necho \"second\" >> log.txt\nwc -l < log.txt | tr -d ' '\nls missing-file 2> errors.txt\necho \"errors captured: $(grep -c . errors.txt)\"\n{ echo \"out\"; echo \"err\" >&2; } > both.txt 2>&1\necho \"both.txt has $(grep -c . both.txt) lines\"\n{ echo \"out\"; echo \"err\" >&2; } 2>&1 > only-out.txt | sed 's/^/terminal saw: /'\necho \"only-out.txt: $(cat only-out.txt)\"\nls missing-file 2>/dev/null || echo \"quietly failed\"\n{\n    echo \"report header\"\n    echo \"line 1\"\n} > report.txt\necho \"report has $(grep -c . report.txt) lines\"\nprintf 'c\\na\\nb\\n' > data.txt\nsort data.txt > data.txt\necho \"sorted in place: [$(cat data.txt)]\"\nprintf 'c\\na\\nb\\n' > data.txt\nsort data.txt > data.tmp && mv data.tmp data.txt\necho \"via temp file: $(paste -sd' ' data.txt)\"\ncd / && rm -rf \"$work\"",
"task": "<p>Write a function <code>check_stock</code> that, for each SKU given as an argument, prints <code>SKU ok</code> to stdout if it's in the starter's stock list and <code>error: unknown SKU</code> to stderr otherwise. In a temp directory, call it with <code>OATS TEAX MILK RICE2</code>, sending stdout to <code>ok.log</code> and stderr to <code>err.log</code>; then append a second call with <code>TEA</code> to <code>ok.log</code> with <code>&gt;&gt;</code>. Print the two logs' line counts and contents: <code>ok.log 3: OATS ok, MILK ok, TEA ok</code> and <code>err.log 2: error: unknown TEAX, error: unknown RICE2</code>.</p>",
"st": "#!/usr/bin/env bash\n\nstock=\"OATS MILK TEA RICE\"",
"ck": "assert(/>&2/.test(code), \"Write errors with >&2.\");\nassert(/2>\\s*err\\.log/.test(code) && />>\\s*ok\\.log/.test(code), \"Redirect stderr to err.log and append to ok.log.\");\nassert(out.trim() === \"ok.log 3: OATS ok, MILK ok, TEA ok\\nerr.log 2: error: unknown TEAX, error: unknown RICE2\", \"Check both lines.\");",
"h": "summary() { echo \"$1 $(( $(wc -l < \"$1\") )): $(paste -sd, \"$1\" | sed 's/,/, /g')\"; }",
"s": "#!/usr/bin/env bash\n\nstock=\"OATS MILK TEA RICE\"\n\ncheck_stock() {\n    local sku\n    for sku in \"$@\"; do\n        if [[ \" $stock \" == *\" $sku \"* ]]; then\n            echo \"$sku ok\"\n        else\n            echo \"error: unknown $sku\" >&2\n        fi\n    done\n}\n\nsummary() {\n    echo \"$1 $(( $(wc -l < \"$1\") )): $(paste -sd, \"$1\" | sed 's/,/, /g')\"\n}\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\ncheck_stock OATS TEAX MILK RICE2 > ok.log 2> err.log\ncheck_stock TEA >> ok.log 2>> err.log\nsummary ok.log\nsummary err.log\ncd / && rm -rf \"${work:?}\"",
"deeper": "<p><code>[[ \" $stock \" == *\" $sku \"* ]]</code> checks membership in a space-separated list; the spaces added around both sides stop <code>RICE</code> from matching inside <code>RICE2</code> (an array or associative array is cleaner for anything bigger).</p>\n<p>Separating stdout (data) from stderr (diagnostics) is what lets scripts be combined: <code>./report.sh | sort</code> sorts only the report, while warnings still reach your screen. Programs that mix errors into stdout break every pipeline they're used in.</p>",
"terms": [
[
"file descriptor",
"A numbered stream: 0 stdin, 1 stdout, 2 stderr."
],
[
"> / >>",
"Redirect stdout, truncating / appending."
],
[
"2>&1",
"Send stderr wherever stdout currently goes."
],
[
"/dev/null",
"A file that discards everything written to it."
]
],
"mistakes": [
"cmd 2>&1 > f, expecting both in f.",
"sort f > f (empties f).",
"Errors written to stdout."
],
"recap": [
"> >> < 2> &> 2>&1.",
"Order of redirections matters.",
">&2 for messages.",
"Temp file + mv for in-place edits."
],
"qs": [
{
"q": "What's printed?",
"w": "> truncates.",
"p": 1,
"c": "d=$(mktemp -d)\necho a > \"$d/f\"; echo b > \"$d/f\"\ncat \"$d/f\"\nrm -rf \"$d\"",
"a": "b"
},
{
"q": "What's printed?",
"w": "stderr discarded.",
"p": 1,
"c": "{ echo out; echo err >&2; } 2>/dev/null",
"a": "out"
},
{
"q": "Where does stderr go in cmd 2>&1 > file?",
"w": "Order matters.",
"o": [
"To the terminal, because 2 was pointed at stdout before stdout moved to the file",
"To the file",
"Nowhere"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The shell truncated f before sort read it.",
"p": 1,
"c": "d=$(mktemp -d)\nprintf 'b\\na\\n' > \"$d/f\"\nsort \"$d/f\" > \"$d/f\"\necho \"[$(cat \"$d/f\")]\"\nrm -rf \"$d\"",
"a": "[]"
},
{
"q": "Which file discards everything written to it?",
"w": "The bit bucket.",
"a": "/dev/null"
},
{
"q": "Which file descriptor number is stderr?",
"w": "0 in, 1 out, 2 err.",
"o": [
"2",
"1",
"0"
],
"a": 0
}
],
"exOut": "2\nerrors captured: 1\nboth.txt has 2 lines\nterminal saw: err\nonly-out.txt: out\nquietly failed\nreport has 2 lines\nsorted in place: []\nvia temp file: a b c"
},
{
"t": "Globbing",
"m": 12,
"b": "<p>Before running a command, the shell expands <strong>glob patterns</strong> into matching file names, sorted:</p>\n<table><tr><th>Pattern</th><th>Matches</th></tr>\n<tr><td><code>*</code></td><td>any characters (not a leading dot)</td></tr><tr><td><code>?</code></td><td>exactly one character</td></tr><tr><td><code>[abc]</code> <code>[0-9]</code> <code>[!x]</code></td><td>one character from a set (or not)</td></tr><tr><td><code>**</code></td><td>any depth of directories (with <code>shopt -s globstar</code>)</td></tr><tr><td><code>*.@(jpg|png)</code></td><td>extended patterns (with <code>shopt -s extglob</code>)</td></tr></table>\n<ul><li>If nothing matches, bash leaves the pattern <strong>as-is</strong>: <code>for f in *.csv</code> runs once with <code>f='*.csv'</code>. Fix with <code>shopt -s nullglob</code> (no match → nothing) or test <code>[[ -e $f ]]</code> in the loop.</li><li>Hidden files (starting with <code>.</code>) aren't matched by <code>*</code> unless <code>shopt -s dotglob</code>.</li><li>Quoted patterns don't expand: <code>\"*.txt\"</code> is literal. That's why <code>find -name '*.txt'</code> quotes it: find does its own matching.</li><li><code>shopt -s nocaseglob</code> matches case-insensitively (handy for <code>*.jpg</code> vs <code>*.JPG</code>).</li><li>Globs are not regex: <code>*</code> means \"anything\", not \"repeat\".</li></ul>",
"ex": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\ntouch a1.txt a2.txt b1.txt notes.md photo.jpg scan.png .hidden\nmkdir -p deep/er\ntouch deep/x.txt deep/er/y.txt\necho \"*.txt:    \" *.txt\necho \"?1.txt:   \" ?1.txt\necho \"[ab]2.*:  \" [ab]2.*\necho \"quoted:   \" \"*.txt\"\nfor f in *.csv; do echo \"no nullglob, loop ran with f=$f\"; done\nshopt -s nullglob\nfor f in *.csv; do echo \"never printed\"; done\necho \"with nullglob: csv count $(( $(printf '%s\\n' *.csv | grep -c .) ))\"\nshopt -s globstar\necho \"**/*.txt: \" **/*.txt\nshopt -s extglob\necho \"images:   \" *.@(jpg|png)\necho \"not txt:  \" !(*.txt|deep)\nshopt -s dotglob\necho \"dotglob:  \" .h*\ncd / && rm -rf \"$work\"",
"task": "<p>In a temp directory with the files <code>beach.JPG img_2.jpg doc.pdf song.mp3 clip.MOV readme.txt</code>, use <code>shopt -s nullglob nocaseglob extglob</code> and one extended glob to collect all images and videos (<code>jpg</code>, <code>png</code>, <code>mov</code>, any case) into an array, then print the count and the names: <code>3 media: beach.JPG clip.MOV img_2.jpg</code>. Then show nullglob's effect by counting <code>*.csv</code> matches with an array: <code>0 csv</code>.</p>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/shopt -s/.test(code) && /nullglob/.test(code) && /nocaseglob/.test(code) && /extglob/.test(code), \"Enable nullglob, nocaseglob and extglob.\");\nassert(/@\\(/.test(code), \"Use an @(...) extended glob.\");\nassert(out.trim() === \"3 media: beach.JPG clip.MOV img_2.jpg\\n0 csv\", \"Check both lines.\");",
"h": "media=(*.@(jpg|png|mov)); echo \"${#media[@]} media: ${media[*]}\"",
"s": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\ntouch beach.JPG img_2.jpg doc.pdf song.mp3 clip.MOV readme.txt\nshopt -s nullglob nocaseglob extglob\nmedia=(*.@(jpg|png|mov))\necho \"${#media[@]} media: ${media[*]}\"\ncsv=(*.csv)\necho \"${#csv[@]} csv\"\ncd / && rm -rf \"${work:?}\"",
"deeper": "<p>Glob results are sorted using the locale's collation rules, and systems disagree about mixed case (is <code>IMG.jpg</code> before or after <code>clip.mov</code>?). The lesson's names all start in lowercase so the order is the same everywhere; in your own scripts, when order matters with mixed case, sort explicitly with <code>LC_ALL=C sort</code>.</p>\n<p>Storing glob results in an array (<code>files=(*.txt)</code>) is the safe way to hold a list of file names: every name, including ones with spaces, stays one element.</p>",
"terms": [
[
"glob",
"A filename pattern expanded by the shell."
],
[
"nullglob",
"Option making non-matching globs expand to nothing."
],
[
"extglob",
"Option enabling @(a|b), !(x) and similar patterns."
],
[
"globstar",
"Option making ** match any depth."
]
],
"mistakes": [
"Loops running once with the literal pattern.",
"Quoting a glob you wanted expanded.",
"Expecting * to match dotfiles."
],
"recap": [
"* ? [ ] ** @( ) !( ).",
"nullglob, dotglob, nocaseglob.",
"files=(pattern) arrays.",
"Quote patterns meant for other programs."
],
"qs": [
{
"q": "What's printed?",
"w": "Sorted matches.",
"p": 1,
"c": "d=$(mktemp -d); cd \"$d\" || exit\ntouch a.txt b.txt c.md\necho *.txt\ncd / && rm -rf \"$d\"",
"a": "a.txt b.txt"
},
{
"q": "What's printed?",
"w": "No match: the pattern stays as-is.",
"p": 1,
"c": "d=$(mktemp -d); cd \"$d\" || exit\nfor f in *.csv; do echo \"$f\"; done\ncd / && rm -rf \"$d\"",
"a": "*.csv"
},
{
"q": "What's printed?",
"w": "? is exactly one character.",
"p": 1,
"c": "d=$(mktemp -d); cd \"$d\" || exit\ntouch x1 x2 x10\necho x?\ncd / && rm -rf \"$d\"",
"a": "x1 x2"
},
{
"q": "Which option makes * match hidden files?",
"w": "Leading dots.",
"o": [
"dotglob",
"nullglob",
"globstar"
],
"a": 0
},
{
"q": "Why is the pattern quoted in find . -name '*.txt'?",
"w": "find matches names itself.",
"o": [
"So the shell passes it to find unexpanded",
"find requires quotes",
"To match hidden files"
],
"a": 0
},
{
"q": "Which option makes a glob with no matches expand to nothing?",
"w": "shopt -s nullglob.",
"a": "nullglob"
}
],
"exOut": "*.txt:     a1.txt a2.txt b1.txt\n?1.txt:    a1.txt b1.txt\n[ab]2.*:   a2.txt\nquoted:    *.txt\nno nullglob, loop ran with f=*.csv\nwith nullglob: csv count 0\n**/*.txt:  a1.txt a2.txt b1.txt deep/er/y.txt deep/x.txt\nimages:    photo.jpg scan.png\nnot txt:   notes.md photo.jpg scan.png\ndotglob:   .hidden"
},
{
"t": "find and xargs",
"m": 14,
"b": "<p><code>find</code> walks a directory tree and selects files by name, type, size or age:</p>\n<pre><code>find . -name '*.csv'                    # by name (quote the pattern!)\nfind . -iname '*.jpg' -type f           # case-insensitive, files only\nfind . -type d -name node_modules       # directories\nfind . -mtime +30                       # modified more than 30 days ago\nfind . -maxdepth 1 -type f              # don't descend\nfind . -name '*.tmp' -delete            # delete matches (careful!)\nfind . -name '*.log' -exec gzip {} +    # run a command on the matches, in batches</code></pre>\n<p><code>xargs</code> turns lines of input into command arguments. With file names, always use null separators so spaces and newlines in names are safe:</p>\n<pre><code>find . -name '*.txt' -print0 | xargs -0 grep -l TODO\nprintf '%s\\0' \"${files[@]}\" | xargs -0 -n 2 echo      # 2 arguments per command\nfind . -name '*.png' -print0 | xargs -0 -P 4 -n 1 optimize   # 4 at a time (Level 6)</code></pre>\n<ul><li>find's output order is the directory order on disk, which differs between machines: pipe to <code>sort</code> when order matters.</li><li>Test a <code>-delete</code> or <code>-exec rm</code> by running the same find with <code>-print</code> first.</li><li>Expressions combine: <code>-a</code> (and, implicit), <code>-o</code> (or), <code>!</code> (not), with <code>\\( \\)</code> for grouping.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\nmkdir -p src/lib docs \"my photos\"\ntouch src/main.sh src/lib/util.sh docs/guide.md \"my photos/Beach Day.JPG\" \"my photos/cat.jpg\" notes.tmp src/old.tmp\necho \"--- *.sh\"\nfind . -name '*.sh' | sort\necho \"--- images, any case\"\nfind . -iname '*.jpg' -type f | sort\necho \"--- directories\"\nfind . -mindepth 1 -type d | sort\necho \"--- top level files\"\nfind . -maxdepth 1 -type f | sort\necho \"--- .sh or .md\"\nfind . -type f \\( -name '*.sh' -o -name '*.md' \\) | sort\necho \"--- word counts via xargs -0\"\nfind . -iname '*.jpg' -print0 | xargs -0 -n 1 basename | sort\nfind . -name '*.tmp' -print | sort\nfind . -name '*.tmp' -delete\necho \"tmp files left: $(find . -name '*.tmp' | grep -c .)\"\ncd / && rm -rf \"$work\"",
"task": "<p>In a temp directory, create <code>logs/app.log</code>, <code>logs/old/app-1.log</code>, <code>logs/old/app-2.log</code>, <code>logs/notes.txt</code> and <code>\"logs/old/crash report.log\"</code>, writing the text <code>ERROR</code> into the crash report and <code>INFO</code> into the others. Then: list all <code>.log</code> files sorted (paths relative to the temp dir, like <code>./logs/app.log</code>); print the count of <code>.log</code> files under <code>logs/old</code>; and list the files containing ERROR using <code>find ... -print0 | xargs -0 grep -l ERROR</code>.</p>\n<pre><code>./logs/app.log\n./logs/old/app-1.log\n./logs/old/app-2.log\n./logs/old/crash report.log\n3 old logs\n./logs/old/crash report.log</code></pre>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/find/.test(code) && /-print0/.test(code) && /xargs -0/.test(code), \"Use find -print0 | xargs -0.\");\nassert(/sort/.test(code), \"Sort find's output.\");\nassert(out.trim() === \"./logs/app.log\\n./logs/old/app-1.log\\n./logs/old/app-2.log\\n./logs/old/crash report.log\\n3 old logs\\n./logs/old/crash report.log\", \"Check the output.\");",
"h": "find . -name '*.log' -print0 | xargs -0 grep -l ERROR",
"s": "#!/usr/bin/env bash\n\nwork=$(mktemp -d)\ncd \"$work\" || exit 1\nmkdir -p logs/old\nfor f in logs/app.log logs/old/app-1.log logs/old/app-2.log logs/notes.txt; do\n    echo \"INFO\" > \"$f\"\ndone\necho \"ERROR\" > \"logs/old/crash report.log\"\nfind . -name '*.log' | sort\necho \"$(find logs/old -name '*.log' | grep -c .) old logs\"\nfind . -name '*.log' -print0 | xargs -0 grep -l ERROR\ncd / && rm -rf \"${work:?}\"",
"deeper": "<p>Without <code>-print0</code>/<code>-0</code>, xargs splits on spaces, so \"crash report.log\" would become two arguments, <code>crash</code> and <code>report.log</code>, and grep would complain that neither exists. File names on macOS can legally contain spaces, quotes and even newlines; null bytes are the only character a name can't contain, which is why they're the safe separator.</p>\n<p><code>-exec cmd {} +</code> passes many files per command (fast); <code>-exec cmd {} \\;</code> runs the command once per file (slow, but sometimes needed).</p>",
"terms": [
[
"find",
"Searches a directory tree for files matching tests."
],
[
"-print0 / xargs -0",
"Null-separated names, safe for any file name."
],
[
"-exec ... {} +",
"Runs a command on batches of found files."
],
[
"-maxdepth / -mindepth",
"Limit how deep find goes."
]
],
"mistakes": [
"Unquoted -name patterns.",
"find | xargs without -print0/-0.",
"Running -delete before checking with -print."
],
"recap": [
"find path tests actions.",
"name -iname -type -maxdepth -mtime.",
"print0 | xargs -0.",
"Sort find's output."
],
"qs": [
{
"q": "What's printed?",
"w": "Any depth.",
"p": 1,
"c": "d=$(mktemp -d)\nmkdir -p \"$d/a/b\"; touch \"$d/a/x.sh\" \"$d/a/b/y.sh\" \"$d/z.txt\"\nfind \"$d\" -name '*.sh' | grep -c .\nrm -rf \"$d\"",
"a": "2"
},
{
"q": "What's printed?",
"w": "y.sh is three levels down.",
"p": 1,
"c": "d=$(mktemp -d)\nmkdir -p \"$d/a/b\"; touch \"$d/a/x.sh\" \"$d/a/b/y.sh\"\nfind \"$d\" -maxdepth 2 -name '*.sh' | grep -c .\nrm -rf \"$d\"",
"a": "1"
},
{
"q": "Why use -print0 with xargs -0?",
"w": "Safe separators.",
"o": [
"Null bytes are the only character that can't appear in a file name",
"It's faster",
"xargs requires it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two arguments per command.",
"p": 1,
"c": "printf 'a b c d\\n' | xargs -n 2 echo | tail -n 1",
"a": "c d"
},
{
"q": "Is find's output order guaranteed?",
"w": "Machine-dependent.",
"o": [
"No, it follows directory order on disk; sort it",
"Yes, alphabetical"
],
"a": 0
},
{
"q": "How should you check a find -delete before running it?",
"w": "Preview first.",
"o": [
"Run the same find with -print and look at the list",
"Add -dry-run",
"Use -delete -n"
],
"a": 0
}
],
"exOut": "--- *.sh\n./src/lib/util.sh\n./src/main.sh\n--- images, any case\n./my photos/Beach Day.JPG\n./my photos/cat.jpg\n--- directories\n./docs\n./my photos\n./src\n./src/lib\n--- top level files\n./notes.tmp\n--- .sh or .md\n./docs/guide.md\n./src/lib/util.sh\n./src/main.sh\n--- word counts via xargs -0\nBeach Day.JPG\ncat.jpg\n./notes.tmp\n./src/old.tmp\ntmp files left: 0"
},
{
"t": "Subshells, grouping and process substitution",
"m": 14,
"b": "<p>Parentheses and braces both group commands, with one crucial difference:</p>\n<pre><code>( cd /tmp; ls )            # a SUBSHELL: a child copy of the shell; cd and variables don't leak out\n{ cd /tmp; ls; }           # a group in the CURRENT shell (note the spaces and the final ;)\n( IFS=,; echo \"${a[*]}\" )  # temporarily change settings</code></pre>\n<p>Things that create subshells (where variable changes are lost): <code>( )</code>, <code>$( )</code>, every part of a pipeline, and background jobs.</p>\n<p><strong>Process substitution</strong> <code>&lt;( cmd )</code> presents a command's output as a file name, which avoids the pipe-subshell problem and lets commands that expect files read command output:</p>\n<pre><code>while read -r line; do (( n++ )); done &lt; &lt;(grep ERROR app.log)   # n survives\ndiff &lt;(sort a.txt) &lt;(sort b.txt)                                   # compare two sorted outputs\ncomm -13 &lt;(sort old.txt) &lt;(sort new.txt)                           # lines only in new</code></pre>\n<ul><li><code>shopt -s lastpipe</code> runs the last part of a pipeline in the current shell (scripts only).</li><li><code>&gt;( cmd )</code> is the output version: <code>tee &gt;(gzip &gt; log.gz) &gt; /dev/null</code>.</li><li><code>$BASH_SUBSHELL</code> tells you how deeply nested you are.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nx=1\n( x=2; echo \"inside subshell x=$x, depth $BASH_SUBSHELL\" )\necho \"after ( ): x=$x\"\n{ x=3; echo \"inside braces x=$x\"; }\necho \"after { }: x=$x\"\nstart=$PWD\n( cd / && echo \"subshell in ${PWD}\" )\n[[ $PWD == \"$start\" ]] && echo \"still where we started\"\n\ncount=0\nprintf 'a\\nb\\nc\\n' | while read -r _; do (( count++ )); done\necho \"piped loop count: $count\"\ncount=0\nwhile read -r _; do (( count++ )); done < <(printf 'a\\nb\\nc\\n')\necho \"process substitution count: $count\"\n\ndiff <(printf 'oats\\ntea\\n') <(printf 'oats\\nrice\\n') | grep '^[<>]'\necho \"only today: $(comm -13 <(printf 'oats\\ntea\\n') <(printf 'oats\\nrice\\ntea\\n'))\"\necho \"it's a file name: $(echo <(true) | sed 's/[0-9]*$/N/')\"",
"task": "<p>Yesterday's and today's stock SKUs are produced by two commands in the starter (<code>yesterday</code> and <code>today</code> functions). Using process substitution with <code>comm</code> (both sides sorted), print the SKUs that are new today (<code>new: COFFEE</code>) and the ones discontinued (<code>gone: MILK</code>). Then count today's SKUs with a <code>while read</code> loop fed by <code>&lt; &lt;(today)</code> so the count survives: <code>today: 4</code>.</p>",
"st": "#!/usr/bin/env bash\n\nyesterday() { printf 'TEA\\nOATS\\nMILK\\nRICE\\n'; }\ntoday() { printf 'RICE\\nCOFFEE\\nTEA\\nOATS\\n'; }",
"ck": "assert(/comm/.test(code) && /<\\(/.test(code), \"Use comm with process substitution.\");\nassert(/done\\s*<\\s*<\\(today\\)/.test(code), \"Feed the while loop with < <(today).\");\nassert(out.trim() === \"new: COFFEE\\ngone: MILK\\ntoday: 4\", \"Check the three lines.\");",
"h": "echo \"new: $(comm -13 <(yesterday | sort) <(today | sort))\"",
"s": "#!/usr/bin/env bash\n\nyesterday() { printf 'TEA\\nOATS\\nMILK\\nRICE\\n'; }\ntoday() { printf 'RICE\\nCOFFEE\\nTEA\\nOATS\\n'; }\necho \"new: $(comm -13 <(yesterday | sort) <(today | sort) | paste -sd' ' -)\"\necho \"gone: $(comm -23 <(yesterday | sort) <(today | sort) | paste -sd' ' -)\"\nn=0\nwhile read -r _; do\n    (( ++n ))\ndone < <(today)\necho \"today: $n\"",
"deeper": "<p>The pipe-subshell rule explains a whole family of \"my variable is empty after the loop\" bugs. Bash runs each part of a pipeline in its own process so they can run at the same time; a <code>while</code> loop on the right side of <code>|</code> therefore updates a copy of your variables that disappears when the pipeline ends. zsh, interestingly, runs the last part in the current shell, so the same code \"works\" in zsh and fails in bash.</p>\n<p>Behind <code>&lt;( )</code> is a named pipe or a <code>/dev/fd/N</code> path, which is why the example prints something like <code>/dev/fd/N</code>.</p>",
"terms": [
[
"subshell",
"A child copy of the shell whose changes don't affect the parent."
],
[
"command group",
"{ cmds; } run in the current shell."
],
[
"process substitution",
"<(cmd) or >(cmd), a command's output or input as a file name."
],
[
"lastpipe",
"Option running a pipeline's last command in the current shell."
]
],
"mistakes": [
"Expecting variables set in ( ) or a pipeline to persist.",
"{ cmd } without the space and final ;.",
"comm on unsorted input."
],
"recap": [
"( ) subshell vs { ; } group.",
"Pipelines and $( ) are subshells.",
"< <(cmd) keeps loops in the current shell.",
"diff/comm <(sort a) <(sort b)."
],
"qs": [
{
"q": "What's printed?",
"w": "The subshell's change is lost.",
"p": 1,
"c": "v=a\n(v=b)\necho \"$v\"",
"a": "a"
},
{
"q": "What's printed?",
"w": "Braces run in the current shell.",
"p": 1,
"c": "v=a\n{ v=b; }\necho \"$v\"",
"a": "b"
},
{
"q": "What's printed?",
"w": "The loop ran in the current shell.",
"p": 1,
"c": "n=0\nwhile read -r _; do (( n++ )); done < <(printf '1\\n2\\n')\necho \"$n\"",
"a": "2"
},
{
"q": "Which of these does NOT create a subshell?",
"w": "Braces group in the current shell.",
"o": [
"{ cmd; }",
"( cmd )",
"$(cmd)",
"cmd | while read"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Lines in both.",
"p": 1,
"c": "comm -12 <(printf 'a\\nb\\nc\\n') <(printf 'b\\nc\\nd\\n') | paste -sd' ' -",
"a": "b c"
},
{
"q": "What does <(cmd) give the command that uses it?",
"w": "Process substitution.",
"o": [
"A file name (like /dev/fd/63) to read the output from",
"The output text as an argument",
"An array"
],
"a": 0
}
],
"exOut": "inside subshell x=2, depth 1\nafter ( ): x=1\ninside braces x=3\nafter { }: x=3\nsubshell in /\nstill where we started\npiped loop count: 0\nprocess substitution count: 3\n< tea\n> rice\nonly today: rice\nit's a file name: /dev/fd/N"
},
{
"t": "Temporary files and trap",
"m": 12,
"b": "<p>Scripts often need scratch files. Create them safely with <code>mktemp</code> and remove them reliably with <code>trap</code>:</p>\n<pre><code>tmp=$(mktemp)                 # a new, unique, private file\ndir=$(mktemp -d)              # a new directory\ntrap 'rm -rf \"$dir\" \"$tmp\"' EXIT      # runs when the script exits, however it exits\n\ntrap 'echo \"interrupted\"; exit 130' INT    # Ctrl-C\ntrap - EXIT                                 # remove a trap</code></pre>\n<ul><li><strong>Never</strong> use fixed names like <code>/tmp/output.txt</code>: two runs collide, and on shared machines an attacker can pre-create the file. <code>mktemp</code> makes unpredictable names with safe permissions.</li><li>The EXIT trap runs on normal exit, on <code>exit N</code>, and on errors that stop the script (with <code>set -e</code>), but not on <code>kill -9</code>.</li><li>Single-quote the trap command so variables are expanded when it runs, not when it's set.</li><li>One trap per signal: setting a new EXIT trap replaces the old one, so collect cleanup in one function.</li><li>Use <code>trap cleanup EXIT</code> with a <code>cleanup()</code> function for anything non-trivial.</li></ul>",
"ex": "#!/usr/bin/env bash\n\ndir=$(mktemp -d)\ncleanup() {\n    rm -rf \"$dir\"\n    echo \"cleanup ran, dir exists: $([[ -d $dir ]] && echo yes || echo no)\"\n}\ntrap cleanup EXIT\n\nprintf 'oats\\ntea\\n' > \"$dir/a.txt\"\necho \"working with $(grep -c . \"$dir/a.txt\") lines\"\n\nresult=$( (\n    inner=$(mktemp -d)\n    trap 'rm -rf \"$inner\"; echo \"inner trap\"' EXIT\n    echo \"inner work done\"\n    exit 3\n) )\nstatus=$?\necho \"subshell said: $(echo \"$result\" | paste -sd'|' -), status $status\"\nf=$(mktemp)\n[[ -f $f && ! -s $f ]] && echo \"mktemp made an empty private file\"\nrm -f \"$f\"\necho \"script ending normally\"",
"task": "<p>Write a script that creates a temp directory, sets <code>trap cleanup EXIT</code> where <code>cleanup</code> removes it and prints <code>cleaned up</code>, writes three order files into it (<code>ord-1.txt</code> to <code>ord-3.txt</code> containing 1250, 875 and 2010), prints <code>total 4135</code> by reading them with <code>cat</code> and <code>awk</code>, and then exits with <code>exit 0</code> from inside an <code>if</code> when the total exceeds 4000 (printing <code>big day, stopping early</code> first). The trap must still run.</p>\n<pre><code>total 4135\nbig day, stopping early\ncleaned up</code></pre>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/trap\\s+cleanup\\s+EXIT/.test(code), \"Set trap cleanup EXIT.\");\nassert(/mktemp -d/.test(code), \"Use mktemp -d.\");\nassert(out.trim() === \"total 4135\\nbig day, stopping early\\ncleaned up\", \"Check the three lines.\");",
"h": "total=$(cat \"$dir\"/ord-*.txt | awk '{ s += $1 } END { print s }')",
"s": "#!/usr/bin/env bash\n\ndir=$(mktemp -d)\ncleanup() {\n    rm -rf \"$dir\"\n    echo \"cleaned up\"\n}\ntrap cleanup EXIT\n\ni=0\nfor cents in 1250 875 2010; do\n    (( ++i ))\n    echo \"$cents\" > \"$dir/ord-$i.txt\"\ndone\ntotal=$(cat \"$dir\"/ord-*.txt | awk '{ s += $1 } END { print s }')\necho \"total $total\"\nif (( total > 4000 )); then\n    echo \"big day, stopping early\"\n    exit 0\nfi\necho \"never printed\"",
"deeper": "<p>The trap turns cleanup from \"remember to delete the temp dir at every exit point\" into one declaration at the top. It's the shell's version of Go's <code>defer</code>, PHP's <code>finally</code> and C++'s RAII destructors, and the same idea: cleanup tied to scope, not to the happy path.</p>\n<p>In the example, the subshell's own EXIT trap runs when the subshell exits (with status 3), before the outer script continues; traps belong to the shell process that set them.</p>",
"terms": [
[
"mktemp",
"Creates a unique temporary file or directory."
],
[
"trap",
"Runs a command when the shell receives a signal or exits."
],
[
"EXIT trap",
"Cleanup that runs whenever the script exits."
],
[
"INT",
"The interrupt signal sent by Ctrl-C."
]
],
"mistakes": [
"Fixed /tmp file names.",
"Cleanup only at the end of the happy path.",
"Double-quoted trap commands expanding too early."
],
"recap": [
"tmp=$(mktemp), dir=$(mktemp -d).",
"trap cleanup EXIT.",
"One cleanup function.",
"exit anywhere: the trap still runs."
],
"qs": [
{
"q": "What's printed?",
"w": "The EXIT trap runs as the script ends.",
"c": "trap 'echo bye' EXIT\necho hi",
"o": [
"hi, then bye",
"hi only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The subshell's trap runs when it exits.",
"p": 1,
"c": "( trap 'echo inner-exit' EXIT; echo work ) | paste -sd' ' -",
"a": "work inner-exit"
},
{
"q": "Why use mktemp instead of /tmp/myscript.txt?",
"w": "mktemp doesn't delete them; your trap does.",
"o": [
"Unique names prevent collisions and attacks on predictable paths",
"/tmp is read-only",
"mktemp files are deleted automatically"
],
"a": 0
},
{
"q": "Does the EXIT trap run when the script calls exit 2?",
"w": "Any exit.",
"o": [
"Yes",
"No, only at the end of the file"
],
"a": 0
},
{
"q": "Why single-quote the trap command?",
"w": "Late expansion.",
"o": [
"So variables are expanded when the trap runs, not when it's set",
"Double quotes are not allowed",
"To make it run faster"
],
"a": 0
},
{
"q": "Which signal does Ctrl-C send?",
"w": "SIGINT.",
"a": "INT"
}
],
"exOut": "working with 2 lines\nsubshell said: inner work done|inner trap, status 3\nmktemp made an empty private file\nscript ending normally\ncleanup ran, dir exists: no"
},
{
"t": "Level project: a downloads organizer",
"m": 40,
"project": true,
"b": "<p>Build a script that tidies a messy downloads folder, the kind of everyday automation the shell is best at. It works in a sandbox created by the script itself, so it's safe to run anywhere. Requirements:</p>\n<ul><li>Create a temp sandbox (<code>mktemp -d</code>) with <code>trap</code> cleanup, and fill <code>downloads/</code> with the files in the starter (including names with spaces, a hidden file, an upper-case extension and a duplicate name).</li><li>Classify by lower-cased extension with <code>case</code>: <code>jpg|jpeg|png|heic</code> → <code>images</code>, <code>pdf|docx|txt|md</code> → <code>documents</code>, <code>mp3|m4a|wav</code> → <code>audio</code>, <code>zip|gz|dmg</code> → <code>archives</code>, anything else → <code>other</code>. Hidden files are left alone.</li><li>Move with <code>mv -n</code>; if the target name exists, add <code>-1</code>, <code>-2</code>… before the extension.</li><li>A <code>--dry-run</code> mode (a variable here) prints what would happen without moving; run the dry run first, then the real run.</li><li>Print a summary sorted by folder with counts, and the files left in <code>downloads/</code>.</li></ul>\n<pre><code>dry run: 10 files would move\nmoved: archives 2, audio 1, documents 3, images 3, other 1\nrenamed: documents/report-1.pdf\nleft behind: .DS_Store</code></pre>",
"ex": "#!/usr/bin/env bash\n\ncategory() {\n    local ext=${1##*.}\n    [[ $1 == *.* ]] || ext=\"\"\n    case \"${ext,,}\" in\n        jpg|jpeg|png|heic) echo images ;;\n        pdf|docx|txt|md) echo documents ;;\n        mp3|m4a|wav) echo audio ;;\n        zip|gz|dmg) echo archives ;;\n        *) echo other ;;\n    esac\n}\n\nfor f in \"Beach Day.JPG\" report.pdf song.m4a backup.tar.gz LICENSE; do\n    echo \"$f -> $(category \"$f\")\"\ndone",
"task": "<p>Implement the organizer. The summary counts how many files went into each folder; \"renamed\" lists any file that needed a numbered name; \"left behind\" lists what remains in <code>downloads/</code> (with <code>dotglob</code> on).</p>",
"st": "#!/usr/bin/env bash\n\nfiles=(\n    \"Beach Day.JPG\"\n    \"IMG_2041.heic\"\n    \"cat.png\"\n    \"report.pdf\"\n    \"notes.txt\"\n    \"Report Draft.docx\"\n    \"song.m4a\"\n    \"photos.zip\"\n    \"backup.tar.gz\"\n    \"LICENSE\"\n)",
"ck": "assert(/mktemp -d/.test(code) && /trap/.test(code), \"Use a mktemp -d sandbox with trap cleanup.\");\nassert(/mv -n/.test(code), \"Move with mv -n.\");\nassert(/case/.test(code) && /,,/.test(code), \"Classify with case on the lowercased extension.\");\nassert(out.trim() === \"dry run: 10 files would move\\nmoved: archives 2, audio 1, documents 3, images 3, other 1\\nrenamed: documents/report-1.pdf\\nleft behind: .DS_Store\", \"Check the summary.\");",
"h": "target=\"$dest/$name\"; n=1; while [[ -e $target ]]; do target=\"$dest/${base}-$n.$ext\"; (( n++ )); done",
"s": "#!/usr/bin/env bash\n\nfiles=(\n    \"Beach Day.JPG\"\n    \"IMG_2041.heic\"\n    \"cat.png\"\n    \"report.pdf\"\n    \"notes.txt\"\n    \"Report Draft.docx\"\n    \"song.m4a\"\n    \"photos.zip\"\n    \"backup.tar.gz\"\n    \"LICENSE\"\n)\n\nsandbox=$(mktemp -d)\ncleanup() { rm -rf \"$sandbox\"; }\ntrap cleanup EXIT\ncd \"$sandbox\" || exit 1\nmkdir -p downloads documents\nfor f in \"${files[@]}\"; do\n    printf 'data\\n' > \"downloads/$f\"\ndone\ntouch downloads/.DS_Store\nprintf 'old\\n' > documents/report.pdf\n\ncategory() {\n    local ext=${1##*.}\n    [[ $1 == *.* ]] || ext=\"\"\n    case \"${ext,,}\" in\n        jpg|jpeg|png|heic) echo images ;;\n        pdf|docx|txt|md) echo documents ;;\n        mp3|m4a|wav) echo audio ;;\n        zip|gz|dmg) echo archives ;;\n        *) echo other ;;\n    esac\n}\n\ndeclare -A moved=()\nrenamed=()\n\norganize() {\n    local dry_run=$1 count=0 f name dest target base ext n\n    shopt -s nullglob\n    for f in downloads/*; do\n        [[ -f $f ]] || continue\n        name=${f##*/}\n        dest=$(category \"$name\")\n        (( ++count ))\n        (( dry_run )) && continue\n        mkdir -p \"$dest\"\n        target=\"$dest/$name\"\n        if [[ -e $target ]]; then\n            if [[ $name == *.* ]]; then base=${name%.*} ext=\".${name##*.}\"; else base=$name ext=\"\"; fi\n            n=1\n            while [[ -e $dest/$base-$n$ext ]]; do (( ++n )); done\n            target=\"$dest/$base-$n$ext\"\n            renamed+=(\"$target\")\n        fi\n        mv -n \"$f\" \"$target\"\n        (( ++moved[$dest] ))\n    done\n    (( dry_run )) && echo \"dry run: $count files would move\"\n    return 0\n}\n\norganize 1\norganize 0\nsummary=$(for d in \"${!moved[@]}\"; do echo \"$d ${moved[$d]}\"; done | sort | paste -sd, - | sed 's/,/, /g')\necho \"moved: $summary\"\necho \"renamed: ${renamed[*]:-none}\"\nshopt -s dotglob nullglob\nleft=(downloads/*)\necho \"left behind: $(printf '%s\\n' \"${left[@]##*/}\" | paste -sd' ' -)\"",
"deeper": "<p>The dry-run flag is the most valuable habit in this project: any script that moves or deletes files should be able to show what it would do first. Combined with <code>mv -n</code> (never overwrite), the collision renaming, and a sandbox cleaned up by <code>trap</code>, the script can't lose data even when run twice.</p>\n<p>The ten files split as: images 3 (JPG, heic, png), documents 3 (pdf, txt, docx), audio 1 (m4a), archives 2 (zip, gz) and other 1 (LICENSE, no extension). The <code>documents/report.pdf</code> already in the sandbox forces the rename.</p>",
"terms": [
[
"dry run",
"A mode that reports actions without performing them."
],
[
"idempotent",
"Safe to run more than once with the same result."
],
[
"collision",
"Two files wanting the same target name."
]
],
"mistakes": [
"Overwriting files on name collisions.",
"Treating the last dot of \"backup.tar.gz\" as the only extension that matters (fine here: gz is an archive).",
"Moving hidden system files like .DS_Store."
],
"recap": [
"Sandbox with mktemp -d and trap.",
"case on ${ext,,}.",
"mv -n plus numbered names.",
"Dry run first."
],
"mac": "<p>On your Mac, point the script at a copy of a real folder: change the sandbox setup to <code>cp -R ~/Downloads ~/Downloads-test</code> and organise that. Run the dry run, read the list, and only then the real run. Then try it on <code>~/Downloads</code> itself if you're happy.</p>",
"qs": [
{
"q": "Which folder does \"Beach Day.JPG\" go to?",
"w": "jpg, after lowercasing.",
"o": [
"images",
"other",
"documents"
],
"a": 0
},
{
"q": "Why does LICENSE go to other?",
"w": "No dot in the name.",
"o": [
"It has no extension, so ext is empty and only the * case matches",
"Licenses are always \"other\"",
"Upper-case names are skipped"
],
"a": 0
},
{
"q": "How many files go to documents?",
"w": "report.pdf, notes.txt and Report Draft.docx.",
"a": "3"
},
{
"q": "What does mv -n protect against?",
"w": "No clobber.",
"o": [
"Overwriting an existing file",
"Moving hidden files",
"Moving directories"
],
"a": 0
},
{
"q": "Why is .DS_Store left behind?",
"w": "Dotfiles are skipped.",
"o": [
"The glob downloads/* doesn't match hidden files without dotglob",
"It's in the other category",
"mv refuses system files"
],
"a": 0
},
{
"q": "What name does the second report.pdf get?",
"w": "Numbered before the extension.",
"a": "report-1.pdf"
}
],
"exOut": "Beach Day.JPG -> images\nreport.pdf -> documents\nsong.m4a -> audio\nbackup.tar.gz -> archives\nLICENSE -> other"
}
],
"predict": [
{
"c": "v=x\necho \"$(v=y; echo \"$v\") $v\"",
"o": [
"y x",
"y y"
],
"a": "y x",
"why": "Command substitution is a subshell."
},
{
"c": "d=$(mktemp -d); cd \"$d\" || exit\ntouch b a c\necho *\ncd / && rm -rf \"$d\"",
"o": [
"a b c",
"b a c"
],
"a": "a b c",
"why": "Globs are sorted."
},
{
"c": "{ echo a; echo b; } | wc -l | tr -d ' '",
"o": [
"2",
"1"
],
"a": "2",
"why": "The group's combined output."
},
{
"c": "echo \"start\" > /dev/null\necho \"done\"",
"o": [
"done",
"start then done"
],
"a": "done",
"why": "The first line went to /dev/null."
},
{
"c": "f=\"archive.tar.gz\"\necho \"${f%.*} | ${f##*.}\"",
"o": [
"archive.tar | gz",
"archive | tar.gz"
],
"a": "archive.tar | gz",
"why": "Shortest from the end, longest from the start."
},
{
"c": "d=$(mktemp -d); cd \"$d\" || exit\nshopt -s nullglob\nx=(*.none)\necho \"${#x[@]}\"\ncd / && rm -rf \"$d\"",
"o": [
"0",
"1"
],
"a": "0",
"why": "nullglob: no matches, no elements."
},
{
"c": "( exit 4 ); echo $?",
"o": [
"4",
"0"
],
"a": "4",
"why": "The subshell's exit status."
},
{
"c": "printf 'b\\na\\n' | sort | head -n 1",
"o": [
"a",
"b"
],
"a": "a",
"why": "Sorted first."
},
{
"c": "echo \"a b\" | { read -r x y; echo \"$y $x\"; }",
"o": [
"b a",
"a b"
],
"a": "b a",
"why": "The group reads from the pipe."
},
{
"c": "diff <(echo same) <(echo same) && echo identical",
"o": [
"identical",
"Nothing"
],
"a": "identical",
"why": "diff succeeds when equal."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\nd=$(mktemp -d)\nprintf 'c\\na\\nb\\n' > \"$d/list.txt\"\nsort \"$d/list.txt\" > \"$d/list.txt\"\necho \"lines: $(grep -c . \"$d/list.txt\")\"\nrm -rf \"$d\"",
"o": "lines: 3",
"tip": "> truncates list.txt before sort reads it, so the file ends up empty. Sort into a temp file, then move it.",
"fix": "#!/usr/bin/env bash\nd=$(mktemp -d)\nprintf 'c\\na\\nb\\n' > \"$d/list.txt\"\nsort \"$d/list.txt\" > \"$d/list.tmp\" && mv \"$d/list.tmp\" \"$d/list.txt\"\necho \"lines: $(grep -c . \"$d/list.txt\")\"\nrm -rf \"$d\""
},
{
"c": "#!/usr/bin/env bash\nd=$(mktemp -d)\ncd \"$d\" || exit 1\ncount=0\nfor f in *.csv; do\n    (( ++count ))\ndone\necho \"$count csv files\"\ncd / && rm -rf \"$d\"",
"o": "0 csv files",
"tip": "With no matches the loop runs once with the literal *.csv. Enable nullglob (or test [[ -e $f ]]).",
"fix": "#!/usr/bin/env bash\nd=$(mktemp -d)\ncd \"$d\" || exit 1\nshopt -s nullglob\ncount=0\nfor f in *.csv; do\n    (( ++count ))\ndone\necho \"$count csv files\"\ncd / && rm -rf \"$d\""
},
{
"c": "#!/usr/bin/env bash\nd=$(mktemp -d)\ntouch \"$d/crash report.log\"\nfind \"$d\" -name '*.log' | xargs -n 1 basename\nrm -rf \"$d\"",
"o": "crash report.log",
"tip": "xargs splits the name on the space, giving two arguments. Use -print0 and xargs -0.",
"fix": "#!/usr/bin/env bash\nd=$(mktemp -d)\ntouch \"$d/crash report.log\"\nfind \"$d\" -name '*.log' -print0 | xargs -0 -n 1 basename\nrm -rf \"$d\""
},
{
"c": "#!/usr/bin/env bash\ntotal=0\nprintf '450\\n875\\n' | while read -r tip; do (( total += tip )); done\necho \"total $total\"",
"o": "total 1325",
"tip": "The loop runs in a pipeline subshell, so total is lost. Use process substitution.",
"fix": "#!/usr/bin/env bash\ntotal=0\nwhile read -r tip; do (( total += tip )); done < <(printf '450\\n875\\n')\necho \"total $total\""
},
{
"c": "#!/usr/bin/env bash\n{ echo \"report\"; echo \"warning: slow\" >&2; } > /dev/null 2>&1 | sed 's/^/log: /'",
"o": "log: warning: slow",
"tip": "2>&1 comes after > /dev/null, so stderr follows stdout into /dev/null and nothing reaches the pipe. Put 2>&1 first to send stderr down the pipe while discarding stdout.",
"fix": "#!/usr/bin/env bash\n{ echo \"report\"; echo \"warning: slow\" >&2; } 2>&1 > /dev/null | sed 's/^/log: /'"
},
{
"c": "#!/usr/bin/env bash\nx=1\n( x=5 )\necho \"x is $x\"",
"o": "x is 5",
"tip": "( ) runs a subshell, so the assignment is lost. Use braces (or no grouping).",
"fix": "#!/usr/bin/env bash\nx=1\n{ x=5; }\necho \"x is $x\""
},
{
"c": "#!/usr/bin/env bash\ntmp=$(mktemp)\ndir=$(mktemp -d)\ntrap 'rm -f \"$tmp\"; echo -n \"removed temp file\"' EXIT\ntrap 'rm -rf \"$dir\"; echo \" and dir\"' EXIT",
"o": "removed temp file and dir",
"tip": "The second trap replaces the first, so the temp file is never removed. Put all cleanup in one function and trap it once.",
"fix": "#!/usr/bin/env bash\ntmp=$(mktemp)\ndir=$(mktemp -d)\ncleanup() {\n    rm -f \"$tmp\"\n    rm -rf \"$dir\"\n    echo \"removed temp file and dir\"\n}\ntrap cleanup EXIT"
},
{
"c": "#!/usr/bin/env bash\nd=$(mktemp -d)\necho old > \"$d/report.pdf\"\necho new > \"$d/incoming.pdf\"\nmv \"$d/incoming.pdf\" \"$d/report.pdf\"\necho \"report says: $(cat \"$d/report.pdf\"), files: $(ls \"$d\" | grep -c .)\"\nrm -rf \"$d\"",
"o": "report says: old, files: 2",
"tip": "mv silently overwrote report.pdf. Use mv -n (and handle the collision). Newer GNU mv prints a \"not replacing\" note on stderr where macOS stays silent, hence 2>/dev/null.",
"fix": "#!/usr/bin/env bash\nd=$(mktemp -d)\necho old > \"$d/report.pdf\"\necho new > \"$d/incoming.pdf\"\nmv -n \"$d/incoming.pdf\" \"$d/report.pdf\" 2>/dev/null\necho \"report says: $(cat \"$d/report.pdf\"), files: $(ls \"$d\" | grep -c .)\"\nrm -rf \"$d\""
}
]
});
