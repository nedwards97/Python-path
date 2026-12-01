/* generated from course-src/bash/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Shell basics",
"blurb": "Your first shell scripts: commands and arguments, echo and printf, variables and the quoting rules that prevent most shell bugs, integer arithmetic and the leading-zero trap, parameter expansion for slicing and defaults, command substitution and exit status, conditions with [[ ]] and case, and loops, ending with a shift-pay calculator.",
"lessons": [
{
"t": "What the shell is",
"m": 10,
"b": "<p>A <strong>shell</strong> is a program that reads commands and runs other programs. When you type in Terminal, a shell (zsh by default on a Mac; bash on most Linux servers) splits your line into words, finds the program named by the first word, and passes the rest as <strong>arguments</strong>. A <strong>script</strong> is the same commands saved in a file.</p>\n<pre><code>#!/usr/bin/env bash\n# main.sh: anything after # is a comment\n\necho \"Hello, Nigel!\"            # print a line\nprintf '%s has %d letters\\n' \"Nigel\" 5   # formatted output (no automatic newline)\ndate +%Y                         # run another program</code></pre>\n<ul><li>The first line, the <strong>shebang</strong>, says which interpreter runs the file when you execute it directly (<code>./main.sh</code> after <code>chmod +x</code>). <code>bash main.sh</code> ignores it.</li><li>Words are separated by spaces, so spaces matter: <code>echo  a   b</code> prints <code>a b</code> (two arguments, joined by one space).</li><li>Prefer <code>printf</code> to <code>echo</code> for anything beyond simple text: it behaves identically everywhere, while <code>echo</code>'s options vary between shells.</li><li>Commands can be chained: <code>;</code> runs one after another; a newline does the same.</li><li>Bash is the language of servers, CI pipelines, Docker files and install scripts. Knowing it well pays off in every other language you use.</li></ul>",
"ex": "#!/usr/bin/env bash\n\necho \"Hello, Nigel!\"\necho  spaces    between   words   collapse\necho \"spaces    inside   quotes   stay\"\nprintf '%s has %d letters\\n' \"Nigel\" 5\nprintf 'no newline yet... '\nprintf 'now one\\n'\necho one; echo two\necho \"Arithmetic too: $((6 * 7)) is the answer\"",
"task": "<p>Print exactly two lines with <code>printf</code>: <code>I am learning Bash</code>, then <code>Version 5</code>, where 5 is the first element of bash's built-in <code>BASH_VERSINFO</code> array, written as <code>\"${BASH_VERSINFO[0]}\"</code> (not typed as text).</p>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/printf/.test(code), \"Use printf.\");\nassert(/BASH_VERSINFO\\[0\\]/.test(code), \"Use ${BASH_VERSINFO[0]} for the version.\");\nassert(out.trim() === \"I am learning Bash\\nVersion 5\", \"Print exactly:\\nI am learning Bash\\nVersion 5\\n(If you see Version 3, your Mac is running the old /bin/bash: see On your Mac.)\");",
"h": "printf 'Version %s\\n' \"${BASH_VERSINFO[0]}\"",
"s": "#!/usr/bin/env bash\n\nprintf 'I am learning Bash\\n'\nprintf 'Version %s\\n' \"${BASH_VERSINFO[0]}\"",
"deeper": "<p>Bash (\"Bourne-again shell\") was written by Brian Fox for the GNU project in 1989 as a free replacement for Stephen Bourne's 1979 <code>sh</code>. macOS switched its default interactive shell to zsh in 2019 because newer bash versions use the GPLv3 license, which is also why macOS still includes bash 3.2. zsh and bash share most syntax, but scripts should say which shell they need and be run with it.</p>\n<p>If this task prints <code>Version 3</code> on your Mac, you're running Apple's old <code>/bin/bash</code>; later lessons use bash 4+ features (associative arrays, <code>mapfile</code>, case conversion), so fix your PATH now.</p>",
"terms": [
[
"shell",
"A program that reads commands and runs programs."
],
[
"argument",
"A word passed to a command."
],
[
"shebang",
"The #! first line naming a script's interpreter."
],
[
"script",
"A file of shell commands."
]
],
"mistakes": [
"Running a bash script with zsh or sh.",
"Relying on echo options like -e or -n (they vary).",
"Forgetting printf adds no newline."
],
"recap": [
"Commands are words: program then arguments.",
"#!/usr/bin/env bash.",
"printf 'format' args.",
"bash main.sh runs a script."
],
"qs": [
{
"q": "What's printed?",
"w": "Three arguments, joined by single spaces.",
"p": 1,
"c": "echo a    b     c",
"a": "a b c"
},
{
"q": "What's printed?",
"w": "Two %s placeholders.",
"p": 1,
"c": "printf '%s-%s\\n' x y",
"a": "x-y"
},
{
"q": "What does the shebang line #!/usr/bin/env bash do?",
"w": "bash main.sh ignores it.",
"o": [
"Picks the interpreter when the file is run directly as ./main.sh",
"It's a comment with no effect",
"It installs bash"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Quotes keep the spaces.",
"p": 1,
"c": "echo \"a    b\"",
"a": "a    b"
},
{
"q": "Which shell does Terminal open by default on a modern Mac?",
"w": "Since macOS Catalina (2019).",
"o": [
"zsh",
"bash 5",
"sh"
],
"a": 0
},
{
"q": "Which character starts a comment?",
"w": "To the end of the line.",
"a": "#"
}
],
"exOut": "Hello, Nigel!\nspaces between words collapse\nspaces    inside   quotes   stay\nNigel has 5 letters\nno newline yet... now one\none\ntwo\nArithmetic too: 42 is the answer"
},
{
"t": "Variables and quoting",
"m": 14,
"b": "<p>Variables hold strings. Assign with <code>name=value</code> (<strong>no spaces</strong> around <code>=</code>) and read with <code>$name</code> or <code>${name}</code>:</p>\n<pre><code>store=\"Downtown store\"\ncount=14\necho \"$store has $count drivers\"\necho \"${count}th\"                 # braces separate the name from following text</code></pre>\n<p>Quoting is the most important rule in shell scripting:</p>\n<table><tr><th>Form</th><th>Effect</th></tr>\n<tr><td><code>\"double\"</code></td><td>expands <code>$vars</code> and <code>$(commands)</code>; keeps spaces; no glob expansion</td></tr><tr><td><code>'single'</code></td><td>completely literal</td></tr><tr><td>unquoted <code>$var</code></td><td>the value is <strong>split on spaces</strong> into separate words and each word is expanded as a filename pattern</td></tr></table>\n<ul><li><strong>Always double-quote variable expansions</strong>: <code>\"$file\"</code>, not <code>$file</code>. Unquoted, a file named <code>my notes.txt</code> becomes two arguments.</li><li><code>name = value</code> runs a command called <code>name</code> with arguments <code>=</code> and <code>value</code>.</li><li>Unset variables expand to nothing silently (Level 5's <code>set -u</code> makes that an error).</li><li>Names: letters, digits, underscores; lowercase for your own variables, UPPERCASE for environment variables (<code>HOME</code>, <code>PATH</code>).</li><li><code>readonly TAX_BP=725</code> makes a constant.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nstore=\"Downtown store\"\ncount=14\necho \"$store has $count drivers\"\necho \"${count}th week\"\necho 'single quotes: $store stays literal'\nfile=\"my notes.txt\"\nprintf '[%s]\\n' \"$file\"\nprintf '[%s]\\n' $file\necho \"missing: [$nothing_here]\"\nreadonly TAX_BP=725\necho \"tax rate $TAX_BP basis points\"\ngreeting=\"Hi\"\ngreeting=\"$greeting, Nigel\"\necho \"$greeting\"\necho \"home is set: ${HOME:+yes}\"",
"task": "<p>Set <code>driver=\"Ana Ruiz\"</code>, <code>zone=east</code> and <code>deliveries=12</code>. Print, with <code>printf '[%s]\\n'</code>, the driver quoted (<code>[Ana Ruiz]</code>) and then unquoted (<code>[Ana]</code> and <code>[Ruiz]</code> on separate lines) to see word splitting; then print <code>Ana Ruiz: 12 deliveries in east-zone</code> using <code>${zone}</code> braces before <code>-zone</code>.</p>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/driver=\"Ana Ruiz\"/.test(code), \"Assign driver=\\\"Ana Ruiz\\\" with no spaces around =.\");\nassert(/\\$\\{zone\\}-zone/.test(code), \"Use ${zone}-zone.\");\nassert(out.trim() === \"[Ana Ruiz]\\n[Ana]\\n[Ruiz]\\nAna Ruiz: 12 deliveries in east-zone\", \"Check the four lines.\");",
"h": "printf '[%s]\\n' $driver",
"s": "#!/usr/bin/env bash\n\ndriver=\"Ana Ruiz\"\nzone=east\ndeliveries=12\nprintf '[%s]\\n' \"$driver\"\nprintf '[%s]\\n' $driver\necho \"$driver: $deliveries deliveries in ${zone}-zone\"",
"deeper": "<p><code>printf</code> reuses its format for extra arguments, which is why unquoted <code>$driver</code> printed two bracketed lines: the variable became two words. That splitting, plus filename expansion of unquoted values containing <code>*</code>, is behind a huge share of real shell bugs, including scripts that deleted the wrong files when a path contained a space.</p>\n<p>The rare cases where you <em>want</em> splitting are better served by arrays (Level 1).</p>",
"terms": [
[
"variable",
"A named string value."
],
[
"expansion",
"Replacing $name with its value."
],
[
"word splitting",
"Breaking unquoted expansions into separate words on spaces."
],
[
"quoting",
"Using \" or ' to control expansion and splitting."
]
],
"mistakes": [
"Spaces around = in assignments.",
"Unquoted \"$var\" expansions.",
"Single quotes where you wanted expansion."
],
"recap": [
"name=value, no spaces.",
"\"$name\" and \"${name}\".",
"'literal' versus \"expanded\".",
"Quote every expansion."
],
"qs": [
{
"q": "What's printed?",
"w": "Single quotes are literal.",
"p": 1,
"c": "x=5\necho '$x' \"$x\"",
"a": "$x 5"
},
{
"q": "What's printed?",
"w": "Unquoted: split into two words.",
"p": 1,
"c": "s=\"a   b\"\necho $s",
"a": "a b"
},
{
"q": "What's printed?",
"w": "Quoted: kept as one word.",
"p": 1,
"c": "s=\"a   b\"\necho \"$s\"",
"a": "a   b"
},
{
"q": "What does count = 5 do?",
"w": "No spaces in assignments.",
"o": [
"Runs a command named count with arguments = and 5",
"Assigns 5 to count",
"Compares count to 5"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Braces separate the name.",
"p": 1,
"c": "n=3\necho \"${n}rd\"",
"a": "3rd"
},
{
"q": "What does an unset variable expand to by default?",
"w": "Until you enable set -u.",
"o": [
"Nothing (an empty string)",
"An error",
"The word null"
],
"a": 0
}
],
"exOut": "Downtown store has 14 drivers\n14th week\nsingle quotes: $store stays literal\n[my notes.txt]\n[my]\n[notes.txt]\nmissing: []\ntax rate 725 basis points\nHi, Nigel\nhome is set: yes"
},
{
"t": "Arithmetic",
"m": 12,
"b": "<p>Shell variables are strings, but <code>$(( ))</code> evaluates integer arithmetic, and <code>(( ))</code> runs it as a command:</p>\n<pre><code>total=$(( 349 * 2 + 450 ))      # 1148\n(( count++ ))                    # increment\n(( total += 125 ))\necho $(( 7 / 2 )) $(( 7 % 2 )) $(( 2 ** 10 ))   # 3 1 1024: integer division truncates\ncents=1205\nprintf '$%d.%02d\\n' $(( cents / 100 )) $(( cents % 100 ))   # $12.05</code></pre>\n<ul><li>Inside <code>$(( ))</code> variables don't need <code>$</code>: <code>$(( count * 2 ))</code>.</li><li><strong>Integers only</strong>: bash has no floats. Keep money in cents (you'd do that anyway) and format at the end; for real decimals use <code>awk</code> (Level 2) or <code>bc</code>.</li><li><strong>The leading-zero trap</strong>: numbers starting with 0 are octal, so <code>$(( 08 ))</code> is an error (\"value too great for base\"). Times like <code>08:30</code> need <code>10#08</code> to force base 10.</li><li>Comparisons inside <code>(( ))</code> use normal operators: <code>(( total &gt;= 5000 ))</code>.</li><li>Integers are 64-bit signed; overflow wraps silently.</li></ul>",
"ex": "#!/usr/bin/env bash\n\ntotal=$(( 349 * 2 + 450 ))\necho \"total $total\"\ncount=0\n(( count++ ))\n(( count += 5 ))\necho \"count $count\"\necho $(( 7 / 2 )) $(( 7 % 2 )) $(( 2 ** 10 )) $(( -7 / 2 ))\ncents=1205\nprintf '$%d.%02d\\n' $(( cents / 100 )) $(( cents % 100 ))\nhour=\"08\"\necho \"base 10: $(( 10#$hour + 1 ))\"\necho \"octal 017 is $(( 017 ))\"\nmiles=84\necho \"half-up pay: $(( (miles * 62 + 5) / 10 )) cents per 10 miles\"\n(( total >= 1000 )) && echo \"big order\"\necho \"max int: $(( 2**63 - 1 )), wraps to $(( 2**63 ))\"",
"task": "<p>A delivery pays 250 cents plus 62 cents per mile, and miles are given in tenths: <code>tenths=84</code> (8.4 miles). Compute the pay in cents, rounded half up, as <code>250 + (tenths * 62 + 5) / 10</code> with <code>$(( ))</code> and print <code>771</code>; print it as dollars with <code>printf '$%d.%02d\\n'</code> (<code>$7.71</code>); then convert the start time <code>start=\"09:05\"</code> to minutes after midnight using <code>10#</code> on both parts (split with <code>${start%:*}</code> and <code>${start#*:}</code>): <code>545</code>.</p>",
"st": "#!/usr/bin/env bash\n\ntenths=84\nstart=\"09:05\"",
"ck": "assert(/\\$\\(\\(/.test(code), \"Use $(( )) arithmetic.\");\nassert(/10#/.test(code), \"Force base 10 with 10#.\");\nassert(out.trim() === \"771\\n$7.71\\n545\", \"Check the three lines.\");",
"h": "echo $(( 10#${start%:*} * 60 + 10#${start#*:} ))",
"s": "#!/usr/bin/env bash\n\ntenths=84\nstart=\"09:05\"\npay=$(( 250 + (tenths * 62 + 5) / 10 ))\necho \"$pay\"\nprintf '$%d.%02d\\n' $(( pay / 100 )) $(( pay % 100 ))\necho $(( 10#${start%:*} * 60 + 10#${start#*:} ))",
"deeper": "<p>Without <code>10#</code>, <code>$(( 09 * 60 ))</code> fails with \"value too great for base (error token is \"09\")\", because 9 isn't an octal digit. Every shell script that parses times, dates or zero-padded IDs eventually meets this; the fix is to always prefix parsed numbers with <code>10#</code>.</p>\n<p><code>${start%:*}</code> and <code>${start#*:}</code> are parameter expansions (next lesson): \"remove the shortest <code>:*</code> from the end\" leaves the hours, \"remove the shortest <code>*:</code> from the start\" leaves the minutes.</p>",
"terms": [
[
"arithmetic expansion",
"$(( expr )), replaced by the integer result."
],
[
"arithmetic command",
"(( expr )), which succeeds when the result is non-zero."
],
[
"octal",
"Base 8, used for numbers with a leading 0."
],
[
"10#",
"Forces a number to be read in base 10."
]
],
"mistakes": [
"Expecting decimals from /.",
"Leading-zero values without 10#.",
"Using $ on variables where it's optional and spaces matter (fine either way inside (( )))."
],
"recap": [
"$(( )) for integer maths.",
"/ truncates; % is remainder.",
"Cents and printf '%d.%02d'.",
"10# for zero-padded input."
],
"qs": [
{
"q": "What's printed?",
"w": "Integer division and remainder.",
"p": 1,
"c": "echo $(( 17 / 5 )) $(( 17 % 5 ))",
"a": "3 2"
},
{
"q": "What's printed?",
"w": "Compound assignment.",
"p": 1,
"c": "x=4\n(( x *= 3 ))\necho \"$x\"",
"a": "12"
},
{
"q": "Why does $(( 08 + 1 )) fail?",
"w": "Use 10#08.",
"o": [
"A leading 0 means octal, and 8 isn't an octal digit",
"08 is too large",
"Arithmetic needs $ on numbers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Forced base 10.",
"p": 1,
"c": "echo $(( 10#09 * 2 ))",
"a": "18"
},
{
"q": "Does bash arithmetic support decimals like 2.5?",
"w": "Use cents, awk or bc.",
"o": [
"No, integers only",
"Yes, always",
"Only with $(( ))"
],
"a": 0
},
{
"q": "What's printed?",
"w": "%02d pads the cents.",
"p": 1,
"c": "c=905\nprintf '$%d.%02d\\n' $(( c / 100 )) $(( c % 100 ))",
"a": "$9.05"
}
],
"exOut": "total 1148\ncount 6\n3 1 1024 -3\n$12.05\nbase 10: 9\noctal 017 is 15\nhalf-up pay: 521 cents per 10 miles\nbig order\nmax int: 9223372036854775807, wraps to -9223372036854775808"
},
{
"t": "Strings and parameter expansion",
"m": 14,
"b": "<p><code>${...}</code> can do much more than read a variable. These expansions run inside bash, with no extra programs:</p>\n<table><tr><th>Expansion</th><th>Result for <code>f=\"report.2026.csv\"</code></th></tr>\n<tr><td><code>${#f}</code></td><td>length: 15</td></tr><tr><td><code>${f:0:6}</code></td><td>substring: <code>report</code></td></tr><tr><td><code>${f%.*}</code></td><td>remove shortest match from end: <code>report.2026</code></td></tr><tr><td><code>${f%%.*}</code></td><td>remove longest match from end: <code>report</code></td></tr><tr><td><code>${f#*.}</code></td><td>remove shortest from start: <code>2026.csv</code></td></tr><tr><td><code>${f##*.}</code></td><td>remove longest from start: <code>csv</code></td></tr><tr><td><code>${f/2026/2027}</code></td><td>replace first; <code>${f//./_}</code> replace all</td></tr><tr><td><code>${f^^}</code> / <code>${f,,}</code></td><td>upper / lower case (bash 4+)</td></tr><tr><td><code>${name:-guest}</code></td><td>default if unset or empty</td></tr><tr><td><code>${name:=guest}</code></td><td>default and assign</td></tr><tr><td><code>${name:?message}</code></td><td>error and exit if unset or empty</td></tr></table>\n<ul><li>Memory aid: <code>#</code> is on the left of <code>$</code> on a US keyboard (start), <code>%</code> on the right (end). Doubled means \"longest\".</li><li>Patterns use glob syntax (<code>*</code>, <code>?</code>, <code>[abc]</code>), not regular expressions.</li><li>These are much faster than calling <code>sed</code> or <code>cut</code> for single values.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nf=\"report.2026.csv\"\necho \"${#f} ${f:0:6} ${f: -3}\"\necho \"${f%.*} | ${f%%.*} | ${f#*.} | ${f##*.}\"\necho \"${f/2026/2027} | ${f//./_}\"\nsku=\"rolled-oats\"\necho \"${sku^^} ${sku^} SHOUT=${sku,,}\"\npath=\"/Users/nigel/code/bash/main.sh\"\necho \"dir ${path%/*} file ${path##*/}\"\nunset name\necho \"hello ${name:-guest}\"\necho \"after :- name is [${name}]\"\necho \"hello ${name:=guest}\"\necho \"after := name is [${name}]\"",
"task": "<p>Given <code>file=\"IMG_2026-11-30_delivery.JPG\"</code>, print: the extension lowercased (<code>jpg</code>) using <code>##*.</code> and <code>,,</code>; the base name without extension (<code>IMG_2026-11-30_delivery</code>); the date part (<code>2026-11-30</code>) using <code>${file:4:10}</code>; and a new name with the prefix <code>IMG_</code> removed, underscores replaced by dashes and a lowercase extension: <code>2026-11-30-delivery.jpg</code>. Then print <code>by ${user:-unknown}</code> where <code>user</code> is unset: <code>by unknown</code>.</p>",
"st": "#!/usr/bin/env bash\n\nfile=\"IMG_2026-11-30_delivery.JPG\"",
"ck": "assert(/##\\*\\./.test(code) && /,,/.test(code), \"Use ##*. and ,, for the extension.\");\nassert(/\\/\\/_\\/-/.test(code), \"Replace every underscore with ${...//_/-}.\");\nassert(out.trim() === \"jpg\\nIMG_2026-11-30_delivery\\n2026-11-30\\n2026-11-30-delivery.jpg\\nby unknown\", \"Check the five lines.\");",
"h": "base=\"${file%.*}\"; ext=\"${file##*.}\"; new=\"${base#IMG_}\"; new=\"${new//_/-}.${ext,,}\"",
"s": "#!/usr/bin/env bash\n\nfile=\"IMG_2026-11-30_delivery.JPG\"\next=\"${file##*.}\"\next=\"${ext,,}\"\nbase=\"${file%.*}\"\necho \"$ext\"\necho \"$base\"\necho \"${file:4:10}\"\nnew=\"${base#IMG_}\"\necho \"${new//_/-}.$ext\"\necho \"by ${user:-unknown}\"",
"deeper": "<p>Renaming batches of files (photos from a phone, exported reports) is one of the most common things people automate with the shell, and it's almost entirely parameter expansion inside a loop (Level 3). No <code>sed</code> needed.</p>\n<p><code>${f: -3}</code> needs the space (or parentheses, <code>${f:(-3)}</code>): <code>${f:-3}</code> would be the \"default\" expansion instead.</p>",
"terms": [
[
"parameter expansion",
"${...} forms that transform a variable's value."
],
[
"prefix removal",
"${var#pattern} / ${var##pattern}."
],
[
"suffix removal",
"${var%pattern} / ${var%%pattern}."
],
[
"default value",
"${var:-default}."
]
],
"mistakes": [
"${f:-3} when ${f: -3} was meant.",
"Expecting regex syntax in ${var/pattern/}.",
"Calling sed or cut for a single value."
],
"recap": [
"${#v}, ${v:start:len}.",
"# ## from the start, % %% from the end.",
"${v/a/b}, ${v//a/b}, ${v^^}, ${v,,}.",
"${v:-default}, ${v:?error}."
],
"qs": [
{
"q": "What's printed?",
"w": "Shortest versus longest from the end.",
"p": 1,
"c": "f=\"a.tar.gz\"\necho \"${f%.*} ${f%%.*}\"",
"a": "a.tar a"
},
{
"q": "What's printed?",
"w": "Like basename.",
"p": 1,
"c": "p=\"/var/log/app.log\"\necho \"${p##*/}\"",
"a": "app.log"
},
{
"q": "What's printed?",
"w": "Replace all.",
"p": 1,
"c": "s=\"banana\"\necho \"${s//a/o}\"",
"a": "bonono"
},
{
"q": "Which expansion gives a variable's length?",
"w": "${#f}.",
"o": [
"${#var}",
"${var#}",
"${len var}"
],
"a": 0
},
{
"q": "What's printed?",
"w": ":- also covers empty values.",
"p": 1,
"c": "x=\"\"\necho \"[${x:-empty}]\"",
"a": "[empty]"
},
{
"q": "Do ${var#pattern} patterns use regular expressions?",
"w": "Shell patterns.",
"o": [
"No, glob patterns like * and ?",
"Yes, extended regex"
],
"a": 0
}
],
"exOut": "15 report csv\nreport.2026 | report | 2026.csv | csv\nreport.2027.csv | report_2026_csv\nROLLED-OATS Rolled-oats SHOUT=rolled-oats\ndir /Users/nigel/code/bash file main.sh\nhello guest\nafter :- name is []\nhello guest\nafter := name is [guest]"
},
{
"t": "printf formatting",
"m": 12,
"b": "<p><code>printf</code> is the shell's precise output tool, with the same format codes as C, Go and PHP:</p>\n<table><tr><th>Format</th><th>Meaning</th></tr>\n<tr><td><code>%s</code> <code>%d</code></td><td>string, integer</td></tr><tr><td><code>%5d</code> <code>%-10s</code></td><td>right / left aligned in a width</td></tr><tr><td><code>%05d</code> <code>%02d</code></td><td>zero-padded</td></tr><tr><td><code>%x</code> <code>%o</code></td><td>hex, octal</td></tr><tr><td><code>%%</code></td><td>a literal %</td></tr><tr><td><code>%q</code></td><td>quoted for reuse as shell input (bash)</td></tr><tr><td><code>\\n</code> <code>\\t</code></td><td>newline, tab (in the format)</td></tr></table>\n<pre><code>printf '%-10s %3d %8s\\n' \"bananas\" 6 '$1.50'\nprintf -v line 'ord-%04d' 7        # store in a variable instead of printing: ord-0007\nprintf '%s\\n' \"${items[@]}\"         # the format repeats for every argument</code></pre>\n<ul><li>Use single quotes for the format so <code>$</code> and <code>\\</code> reach printf untouched.</li><li>Money: keep cents as integers and print with <code>'%d.%02d'</code>. <code>%.2f</code> works for display but uses the locale's decimal separator, so avoid it for data.</li><li><code>printf -v</code> is the fast way to format into a variable (no subshell).</li></ul>",
"ex": "#!/usr/bin/env bash\n\nprintf '%-10s %3d %8s\\n' \"bananas\" 6 '$1.50'\nprintf '%-10s %3d %8s\\n' \"coffee\" 1 '$11.99'\nprintf '|%5s|%-5s|%05d|\\n' ab ab 42\nprintf -v id 'ord-%04d' 7\necho \"$id\"\nprintf '%s\\n' oats tea rice\nprintf '%s=%s ' a 1 b 2\nprintf '\\n'\nprintf '%d%% done, hex %x\\n' 75 255\nprintf '%q\\n' \"it's a file name.txt\"\ncents=2047\nprintf -v total '$%d.%02d' $(( cents / 100 )) $(( cents % 100 ))\necho \"TOTAL $total\"",
"task": "<p>Print an aligned receipt. Items are given in cents: bananas ×6 at 25, coffee ×1 at 1199, eggs ×2 at 349. For each line use <code>printf '%-10s %3d %8s\\n'</code> with the line total formatted as dollars (build it with <code>printf -v</code>), then print <code>TOTAL $20.47</code>.</p>\n<pre><code>bananas      6     1.50\ncoffee       1    11.99\neggs         2     6.98\nTOTAL $20.47</code></pre>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/printf\\s+'%-10s %3d %8s\\\\n'/.test(code), \"Use the format '%-10s %3d %8s\\\\n'.\");\nassert(/printf\\s+-v/.test(code), \"Format the money with printf -v.\");\nassert(out.replace(/\\s+$/, \"\") === \"bananas      6     1.50\\ncoffee       1    11.99\\neggs         2     6.98\\nTOTAL $20.47\", \"Check the alignment and totals.\");",
"h": "line=$(( qty * cents )); printf -v money '%d.%02d' $(( line / 100 )) $(( line % 100 ))",
"s": "#!/usr/bin/env bash\n\ntotal=0\nfor item in \"bananas 6 25\" \"coffee 1 1199\" \"eggs 2 349\"; do\n    read -r name qty cents <<< \"$item\"\n    line=$(( qty * cents ))\n    total=$(( total + line ))\n    printf -v money '%d.%02d' $(( line / 100 )) $(( line % 100 ))\n    printf '%-10s %3d %8s\\n' \"$name\" \"$qty\" \"$money\"\ndone\nprintf 'TOTAL $%d.%02d\\n' $(( total / 100 )) $(( total % 100 ))",
"deeper": "<p><code>read -r name qty cents &lt;&lt;&lt; \"$item\"</code> splits a string into variables using a here-string; Level 1 covers <code>read</code> fully. It's the shell's equivalent of destructuring.</p>\n<p>The receipt matches the Go, Rust and PHP courses' printf lesson exactly, which is the nice thing about printf: the same format string means the same output in almost every language.</p>",
"terms": [
[
"format string",
"The first printf argument, containing % directives."
],
[
"printf -v",
"Stores the formatted result in a variable."
],
[
"%q",
"Quotes a value so it can be reused as shell input."
]
],
"mistakes": [
"Double-quoted formats with $ in them.",
"%.2f for money (floating point and locale).",
"Forgetting \\n."
],
"recap": [
"%s %d %5d %-10s %05d %%.",
"Format repeats for extra arguments.",
"printf -v var.",
"Cents with %d.%02d."
],
"qs": [
{
"q": "What's printed?",
"w": "Right-aligned in 4.",
"p": 1,
"c": "printf '[%4s]\\n' ab",
"a": "[  ab]"
},
{
"q": "What's printed?",
"w": "The format repeats.",
"p": 1,
"c": "printf '%s,' a b c\nprintf '\\n'",
"a": "a,b,c,"
},
{
"q": "What's printed?",
"w": "Stored, then printed.",
"p": 1,
"c": "printf -v x '%03d' 7\necho \"$x\"",
"a": "007"
},
{
"q": "How do you print a literal percent sign with printf?",
"w": "One % starts a directive.",
"o": [
"%%",
"\\%",
"%p"
],
"a": 0
},
{
"q": "Why prefer single quotes around printf formats?",
"w": "Literal format.",
"o": [
"So $ and \\ reach printf without the shell changing them",
"Double quotes are slower",
"printf rejects double quotes"
],
"a": 0
},
{
"q": "Which option stores printf's output in a variable?",
"w": "printf -v name 'fmt' args.",
"a": "-v"
}
],
"exOut": "bananas      6    $1.50\ncoffee       1   $11.99\n|   ab|ab   |00042|\nord-0007\noats\ntea\nrice\na=1 b=2 \n75% done, hex ff\nit\\'s\\ a\\ file\\ name.txt\nTOTAL $20.47"
},
{
"t": "Command substitution and exit status",
"m": 14,
"b": "<p><code>$(command)</code> runs a command and substitutes its output (with trailing newlines removed):</p>\n<pre><code>today=$(date +%Y-%m-%d)\nlines=$(wc -l &lt; orders.csv)\ncount=$(printf '%s\\n' a b c | grep -c .)</code></pre>\n<p>Every command also returns an <strong>exit status</strong>: 0 means success, 1–255 mean failure. <code>$?</code> holds the last one:</p>\n<pre><code>grep -q OATS stock.txt\necho $?                    # 0 if found, 1 if not\nmkdir reports &amp;&amp; echo \"created\"        # run the second only if the first succeeds\ncd /missing || echo \"can't cd\"          # run the second only if the first fails\ntrue; false                              # commands that just succeed / fail</code></pre>\n<ul><li>Quote substitutions: <code>\"$(command)\"</code>, for the same reasons as variables.</li><li>Functions and scripts return statuses too: <code>return 1</code> and <code>exit 1</code>.</li><li><code>if</code> tests a command's status, not a boolean (next lesson): <code>if grep -q OATS stock.txt; then</code>.</li><li>Pipelines report the status of the last command (Level 5's <code>pipefail</code> changes that).</li><li>The old backtick form <code>`command`</code> still works but doesn't nest well; use <code>$( )</code>.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nitems=$(printf '%s\\n' oats tea rice)\necho \"items: $items\" | head -1\ncount=$(printf '%s\\n' oats tea rice | grep -c a)\necho \"with an a: $count\"\nupper=$(echo \"rolled oats\" | tr 'a-z' 'A-Z')\necho \"$upper\"\nnested=\"$(echo \"outer $(echo inner)\")\"\necho \"$nested\"\n\nprintf 'OATS 14\\nTEA 2\\n' | grep -q TEA\necho \"found TEA: $?\"\nprintf 'OATS 14\\n' | grep -q MILK\necho \"found MILK: $?\"\ntrue && echo \"true succeeded\"\nfalse || echo \"false failed, so this ran\"\nfalse && echo \"never printed\"\nstatus_of() { return \"$1\"; }\nstatus_of 3\necho \"function returned $?\"",
"task": "<p>Use command substitution and statuses on a stock list made with <code>printf 'OATS 14\\nTEA 2\\nMILK 3\\n'</code> (store it in <code>stock=$(...)</code>). Print the number of lines with <code>grep -c .</code> (<code>3 items</code>); the line for TEA via <code>grep '^TEA '</code> (<code>TEA 2</code>); then use <code>grep -q</code> with <code>&amp;&amp;</code> and <code>||</code> to print <code>MILK listed</code> and <code>RICE missing</code>.</p>",
"st": "#!/usr/bin/env bash",
"ck": "assert(/\\$\\(printf/.test(code), \"Store the list with $(printf ...).\");\nassert(/grep -q/.test(code) && /&&/.test(code) && /\\|\\|/.test(code), \"Use grep -q with && and ||.\");\nassert(out.trim() === \"3 items\\nTEA 2\\nMILK listed\\nRICE missing\", \"Check the four lines.\");",
"h": "echo \"$stock\" | grep -q '^RICE ' && echo \"RICE listed\" || echo \"RICE missing\"",
"s": "#!/usr/bin/env bash\n\nstock=$(printf 'OATS 14\\nTEA 2\\nMILK 3\\n')\necho \"$(echo \"$stock\" | grep -c .) items\"\necho \"$stock\" | grep '^TEA '\necho \"$stock\" | grep -q '^MILK ' && echo \"MILK listed\" || echo \"MILK missing\"\necho \"$stock\" | grep -q '^RICE ' && echo \"RICE listed\" || echo \"RICE missing\"",
"deeper": "<p><code>a &amp;&amp; b || c</code> is not a true if/else: if <code>b</code> itself fails, <code>c</code> runs too. With <code>echo</code> as <code>b</code> that never happens, so the idiom is fine here; for anything that can fail, write a real <code>if</code>.</p>\n<p>Why does <code>wc -l &lt; file</code> appear in many scripts? On a Mac, <code>wc</code> pads its number with spaces (\"       3\"), and with a file argument it adds the file name. Reading from stdin drops the name; wrapping in <code>$(( ))</code> drops the padding: <code>$(( $(wc -l &lt; f) ))</code>.</p>",
"terms": [
[
"command substitution",
"$(cmd), replaced by the command's output."
],
[
"exit status",
"A command's 0 (success) to 255 result code."
],
[
"$?",
"The exit status of the last command."
],
[
"&& / ||",
"Run the next command on success / on failure."
]
],
"mistakes": [
"Unquoted $(...) results.",
"Treating a && b || c as if/else when b can fail.",
"Checking $? after another command has already run."
],
"recap": [
"\"$(command)\".",
"0 = success.",
"&& and ||.",
"grep -q for silent tests."
],
"qs": [
{
"q": "What's printed?",
"w": "Trailing newlines are removed.",
"p": 1,
"c": "x=$(printf 'a\\n\\n\\n')\necho \"[$x]\"",
"a": "[a]"
},
{
"q": "What's printed?",
"w": "false fails with status 1.",
"p": 1,
"c": "false\necho $?",
"a": "1"
},
{
"q": "What's printed?",
"w": "true succeeds.",
"p": 1,
"c": "true && echo yes || echo no",
"a": "yes"
},
{
"q": "What exit status means success?",
"w": "Anything else is failure.",
"a": "0"
},
{
"q": "Why prefer $(...) to backticks?",
"w": "Both still work.",
"o": [
"It nests cleanly and is easier to read",
"Backticks are removed in bash 5",
"$(...) is faster"
],
"a": 0
},
{
"q": "In a && b || c, when does c run?",
"w": "Not a true if/else.",
"o": [
"When a fails, or when a succeeds but b fails",
"Only when a fails",
"Never if a succeeds"
],
"a": 0
}
],
"exOut": "items: oats\nwith an a: 2\nROLLED OATS\nouter inner\nfound TEA: 0\nfound MILK: 1\ntrue succeeded\nfalse failed, so this ran\nfunction returned 3"
},
{
"t": "Conditions: if, [[ ]] and case",
"m": 14,
"b": "<p><code>if</code> runs a command and branches on its exit status. <code>[[ ... ]]</code> is bash's test command:</p>\n<pre><code>if [[ $zone == east ]]; then\n    fee=299\nelif [[ $zone == north || $zone == south ]]; then\n    fee=399\nelse\n    fee=499\nfi\n\nif (( miles &gt;= 8 )); then echo \"long trip\"; fi        # numbers: use (( ))\nif [[ -f orders.csv &amp;&amp; -s orders.csv ]]; then ...    # file exists and isn't empty\nif [[ $sku =~ ^[A-Z]{2,8}$ ]]; then ...              # regex match (bash)\nif grep -q OATS stock.txt; then ...                  # any command</code></pre>\n<table><tr><th>Test</th><th>Meaning</th></tr>\n<tr><td><code>== != </code> (in <code>[[ ]]</code>)</td><td>string equal / not (right side is a glob pattern unless quoted)</td></tr><tr><td><code>-z \"$s\"</code> / <code>-n \"$s\"</code></td><td>empty / non-empty</td></tr><tr><td><code>-eq -ne -lt -le -gt -ge</code></td><td>numeric comparison in <code>[[ ]]</code> (or use <code>(( ))</code>)</td></tr><tr><td><code>-f -d -e -s -r -w -x</code></td><td>file, directory, exists, non-empty, readable, writable, executable</td></tr></table>\n<p><code>case</code> matches a value against glob patterns, cleaner than long elif chains:</p>\n<pre><code>case \"$day\" in\n    Sat|Sun) rate=150 ;;\n    Mon|Tue|Wed|Thu|Fri) rate=100 ;;\n    *) echo \"bad day: $day\" ;;\nesac</code></pre>\n<ul><li>Inside <code>[[ ]]</code>, <code>&lt;</code> and <code>&gt;</code> compare <strong>strings</strong> alphabetically: <code>[[ 10 &lt; 9 ]]</code> is true! Use <code>(( ))</code> or <code>-lt</code> for numbers.</li><li><code>[ ]</code> (single brackets) is the older POSIX test; it needs every variable quoted. Use <code>[[ ]]</code> in bash scripts.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nfor zone in east north west mars; do\n    if [[ $zone == east ]]; then\n        fee=299\n    elif [[ $zone == north || $zone == south ]]; then\n        fee=399\n    elif [[ $zone == west ]]; then\n        fee=499\n    else\n        echo \"unknown zone $zone\"\n        continue\n    fi\n    echo \"$zone $fee\"\ndone\n[[ 10 < 9 ]] && echo \"as strings, 10 < 9\"\n(( 10 < 9 )) || echo \"as numbers, 10 is not < 9\"\nsku=\"SKU-1042\"\n[[ $sku == SKU-* ]] && echo \"glob match\"\n[[ $sku =~ ^SKU-([0-9]{4})$ ]] && echo \"regex match, number ${BASH_REMATCH[1]}\"\nempty=\"\"\n[[ -z $empty ]] && echo \"empty is empty\"\nfor day in Sat Tue Xyz; do\n    case \"$day\" in\n        Sat|Sun) echo \"$day weekend\" ;;\n        Mon|Tue|Wed|Thu|Fri) echo \"$day weekday\" ;;\n        *) echo \"$day unknown\" ;;\n    esac\ndone",
"task": "<p>Write the delivery-fee rules from the other courses: for each trip <code>\"tenths rush member\"</code> in the starter, the distance fee is 299 under 3.0 miles, 499 under 8.0, else 799 (compare tenths with <code>(( ))</code>); add 200 when rush is <code>yes</code> (test with <code>[[ ]]</code>); halve for members (integer division). Then classify days with <code>case</code>. Print <code>299 699 499 weekend weekday</code> on one line.</p>",
"st": "#!/usr/bin/env bash\n\ntrips=(\"25 no no\" \"50 yes no\" \"120 yes yes\")\ndays=(Sun Tue)",
"ck": "assert(/\\(\\(\\s*tenths\\s*<\\s*30\\s*\\)\\)/.test(code) || /\\(\\(\\s*tenths\\s*<\\s*30/.test(code), \"Compare tenths with (( )).\");\nassert(/case\\s+\"\\$\\w+\"\\s+in/.test(code) && /Sat\\|Sun\\)/.test(code), \"Use case with a Sat|Sun) pattern.\");\nassert(out.trim() === \"299 699 499 weekend weekday\", \"Print 299 699 499 weekend weekday.\");",
"h": "if (( tenths < 30 )); then fee=299; elif (( tenths < 80 )); then fee=499; else fee=799; fi",
"s": "#!/usr/bin/env bash\n\ntrips=(\"25 no no\" \"50 yes no\" \"120 yes yes\")\ndays=(Sun Tue)\nout=()\nfor trip in \"${trips[@]}\"; do\n    read -r tenths rush member <<< \"$trip\"\n    if (( tenths < 30 )); then\n        fee=299\n    elif (( tenths < 80 )); then\n        fee=499\n    else\n        fee=799\n    fi\n    [[ $rush == yes ]] && (( fee += 200 ))\n    [[ $member == yes ]] && (( fee /= 2 ))\n    out+=(\"$fee\")\ndone\nfor day in \"${days[@]}\"; do\n    case \"$day\" in\n        Sat|Sun) out+=(weekend) ;;\n        *) out+=(weekday) ;;\n    esac\ndone\necho \"${out[*]}\"",
"deeper": "<p>Same rules and answers as the Go, Rust and PHP lessons (Level 0's match). Note how the shell's design shows through: <code>if</code> doesn't evaluate an expression, it runs a command (<code>[[</code>, <code>((</code> or <code>grep</code>) and checks whether it succeeded.</p>\n<p>The <code>out+=(...)</code> and <code>\"${out[*]}\"</code> lines preview arrays (Level 1): <code>[*]</code> joins elements with spaces inside quotes.</p>",
"terms": [
[
"[[ ]]",
"Bash's conditional command for strings, files and regex."
],
[
"(( ))",
"Arithmetic evaluation, true when non-zero."
],
[
"case",
"Matches a value against glob patterns."
],
[
"BASH_REMATCH",
"The array of regex capture groups from =~."
]
],
"mistakes": [
"< in [[ ]] for numbers.",
"Missing spaces inside [[ and ]].",
"Quoting the regex on the right of =~ (makes it literal)."
],
"recap": [
"if cmd; then ...; elif ...; else ...; fi.",
"[[ ]] for strings and files; (( )) for numbers.",
"=~ with BASH_REMATCH.",
"case with | patterns and *)."
],
"qs": [
{
"q": "What's printed?",
"w": "String comparison: \"1\" sorts before \"2\".",
"p": 1,
"c": "if [[ 100 < 20 ]]; then echo str; else echo num; fi",
"a": "str"
},
{
"q": "What's printed?",
"w": "Non-zero is true.",
"p": 1,
"c": "x=7\nif (( x % 2 )); then echo odd; else echo even; fi",
"a": "odd"
},
{
"q": "What's printed?",
"w": "Glob patterns.",
"p": 1,
"c": "f=\"photo.JPG\"\ncase \"$f\" in *.jpg|*.JPG) echo image ;; *) echo other ;; esac",
"a": "image"
},
{
"q": "Which test checks that a string is empty?",
"w": "-n is non-empty.",
"o": [
"-z",
"-n",
"-e"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The captured group.",
"p": 1,
"c": "[[ \"ab12\" =~ ([0-9]+) ]] && echo \"${BASH_REMATCH[1]}\"",
"a": "12"
},
{
"q": "What does if actually test?",
"w": "[[ and (( are commands.",
"o": [
"A command's exit status",
"A boolean expression's value",
"Whether a variable is set"
],
"a": 0
}
],
"exOut": "east 299\nnorth 399\nwest 499\nunknown zone mars\nas strings, 10 < 9\nas numbers, 10 is not < 9\nglob match\nregex match, number 1042\nempty is empty\nSat weekend\nTue weekday\nXyz unknown"
},
{
"t": "Loops",
"m": 12,
"b": "<p>Bash has three loops:</p>\n<pre><code>for name in Ana Ben Cy; do echo \"$name\"; done        # over words\nfor n in {1..5}; do ...; done                       # brace expansion: 1 2 3 4 5\nfor n in {0..20..5}; do ...; done                   # with a step: 0 5 10 15 20\nfor (( i = 0; i &lt; 3; i++ )); do ...; done           # C style\nwhile (( balance &lt; goal )); do ...; done\nuntil grep -q READY status.txt; do sleep 1; done\nwhile read -r line; do ...; done &lt; file.txt         # line by line (Level 1)</code></pre>\n<ul><li><code>break</code> and <code>continue</code> work as in other languages, with an optional count for nested loops (<code>break 2</code>).</li><li>Brace expansion happens before variables are expanded, so <code>{1..$n}</code> does <strong>not</strong> work; use <code>for (( i = 1; i &lt;= n; i++ ))</code> or <code>seq 1 \"$n\"</code>.</li><li>Brace expansion also makes lists of words: <code>mkdir -p data/{raw,clean,reports}</code>.</li><li>Never write <code>for line in $(cat file)</code>: it splits on every space, not on lines.</li></ul>",
"ex": "#!/usr/bin/env bash\n\nfor name in Ana Ben Cy; do\n    printf '%s ' \"$name\"\ndone\necho\necho {1..5} / {0..20..5} / {a..e}\necho report-{jan,feb,mar}.csv\nfor (( i = 0; i < 3; i++ )); do\n    printf '%d ' \"$i\"\ndone\necho\nbalance=100\nweeks=0\nwhile (( balance < 200 )); do\n    (( balance += 35 ))\n    (( weeks++ ))\ndone\necho \"$weeks weeks to reach $balance\"\nn=3\necho \"brace with variable: {1..$n}\"\nfor a in 1 2 3; do\n    for b in 1 2 3; do\n        if (( a * b == 4 )); then\n            echo \"found $a $b\"\n            break 2\n        fi\n    done\ndone",
"task": "<p>A courier's tips in cents: <code>tips=(450 0 320 875 0 610 200)</code>. Using loops: count the tipped deliveries (skip zeros with <code>continue</code>): <code>5 tipped</code>; find the delivery number (1-based, with a C-style loop over indexes <code>${#tips[@]}</code>) at which the running total reaches 1500 (<code>break</code>): <code>1500 reached at delivery 4</code>; then with a <code>while</code> loop count how many more 300-cent tips reach 4000 in total: <code>need 6 more</code>.</p>",
"st": "#!/usr/bin/env bash\n\ntips=(450 0 320 875 0 610 200)",
"ck": "assert(/continue/.test(code) && /break/.test(code), \"Use continue and break.\");\nassert(/for\\s*\\(\\(/.test(code) && /while\\s*\\(\\(/.test(code), \"Use a C-style for and a while loop.\");\nassert(out.trim() === \"5 tipped\\n1500 reached at delivery 4\\nneed 6 more\", \"Check the three lines.\");",
"h": "for (( i = 0; i < ${#tips[@]}; i++ )); do (( running += tips[i] )); if (( running >= 1500 )); then echo \"1500 reached at delivery $(( i + 1 ))\"; break; fi; done",
"s": "#!/usr/bin/env bash\n\ntips=(450 0 320 875 0 610 200)\ntipped=0\ntotal=0\nfor t in \"${tips[@]}\"; do\n    (( total += t ))\n    (( t == 0 )) && continue\n    (( tipped++ ))\ndone\necho \"$tipped tipped\"\nrunning=0\nfor (( i = 0; i < ${#tips[@]}; i++ )); do\n    (( running += tips[i] ))\n    if (( running >= 1500 )); then\n        echo \"1500 reached at delivery $(( i + 1 ))\"\n        break\n    fi\ndone\nmore=0\nwhile (( total < 4000 )); do\n    (( total += 300 ))\n    (( more++ ))\ndone\necho \"need $more more\"",
"deeper": "<p>Same data and answers as the loop lessons in the other courses. One shell-specific trap hides in <code>(( tipped++ ))</code>: when <code>tipped</code> is 0, the expression's value is 0, so the command \"fails\" (status 1). That's harmless here, but under Level 5's <code>set -e</code> it would stop the script. Prefer <code>(( ++tipped ))</code> or <code>tipped=$(( tipped + 1 ))</code> in strict scripts.</p>\n<p>Inside <code>(( ))</code>, array elements need no <code>$</code> either: <code>tips[i]</code>.</p>",
"terms": [
[
"brace expansion",
"{1..5} or {a,b} generating words before other expansions."
],
[
"C-style for",
"for (( init; cond; step ))."
],
[
"break N / continue N",
"Affect the Nth enclosing loop."
]
],
"mistakes": [
"{1..$n} expecting a variable range.",
"for line in $(cat file).",
"(( x++ )) returning failure when x was 0 (matters with set -e)."
],
"recap": [
"for word in list; for (( ; ; )); while; until.",
"{1..5}, {a,b,c}.",
"break / continue.",
"Read lines with while read (Level 1)."
],
"qs": [
{
"q": "What's printed?",
"w": "Counting down works too.",
"p": 1,
"c": "echo {3..1}",
"a": "3 2 1"
},
{
"q": "What's printed?",
"w": "Brace expansion happens before $n is expanded.",
"p": 1,
"c": "n=3\necho {1..$n}",
"a": "{1..3}"
},
{
"q": "What's printed?",
"w": "1+2+3+4.",
"p": 1,
"c": "s=0\nfor (( i = 1; i <= 4; i++ )); do (( s += i )); done\necho \"$s\"",
"a": "10"
},
{
"q": "What's printed?",
"w": "A word list.",
"p": 1,
"c": "echo file{A,B}.txt",
"a": "fileA.txt fileB.txt"
},
{
"q": "Why is for line in $(cat file) wrong for reading lines?",
"w": "Use while read -r.",
"o": [
"It splits on every space and expands globs, not on lines",
"cat is too slow",
"for can't read files"
],
"a": 0
},
{
"q": "How do you exit two nested loops at once?",
"w": "Count the loops.",
"o": [
"break 2",
"exit 2",
"return 2"
],
"a": 0
}
],
"exOut": "Ana Ben Cy \n1 2 3 4 5 / 0 5 10 15 20 / a b c d e\nreport-jan.csv report-feb.csv report-mar.csv\n0 1 2 \n3 weeks to reach 205\nbrace with variable: {1..3}\nfound 2 2"
},
{
"t": "Level project: a shift-pay calculator",
"m": 35,
"project": true,
"b": "<p>The shift-pay calculator from the Go, Rust and PHP courses, as a bash script. Each record is <code>day,start,end,deliveries,tips</code> with times as <code>HH:MM</code> and tips in cents. Rules:</p>\n<ul><li>Base $18.50/hour per minute, half up: <code>(minutes * 1850 + 30) / 60</code>.</li><li>Weekend shifts (Sat, Sun) pay 1.5×: <code>(minutes * 1850 * 3 / 2 + 30) / 60</code>.</li><li>125 cents per delivery.</li><li>Minutes over 40 hours get an extra 0.5× base.</li><li>Lines that don't parse print <code>skip: &lt;line&gt;</code>.</li></ul>\n<pre><code>Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\nskip: Wed,9:00,17:xx,4,500\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\nweek 44:30, overtime 4:30, overtime pay $41.63\nTOTAL $1034.34</code></pre>",
"ex": "#!/usr/bin/env bash\n\nto_minutes() {\n    [[ $1 =~ ^([0-9]{1,2}):([0-9]{2})$ ]] || return 1\n    local h=$(( 10#${BASH_REMATCH[1]} )) m=$(( 10#${BASH_REMATCH[2]} ))\n    (( h <= 23 && m <= 59 )) || return 1\n    echo $(( h * 60 + m ))\n}\n\nfor t in 09:30 17:xx 25:00 08:05; do\n    if mins=$(to_minutes \"$t\"); then\n        echo \"$t -> $mins\"\n    else\n        echo \"$t -> invalid\"\n    fi\ndone",
"task": "<p>Implement the calculator for the records in the starter, reading them with <code>while IFS=, read -r day start end deliveries tips; do ... done &lt;&lt;&lt; \"$records\"</code>. Write helper functions <code>to_minutes</code> (as in the example), <code>money</code> (prints <code>$12.50</code> from cents) and <code>hm</code> (prints <code>8:30</code> from minutes).</p>",
"st": "#!/usr/bin/env bash\n\nrecords=\"Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800\"",
"ck": "assert(/IFS=,\\s*read -r/.test(code), \"Read records with IFS=, read -r.\");\nassert(/10#/.test(code), \"Parse times with 10# to avoid the octal trap.\");\nassert(/money\\s*\\(\\)/.test(code) && /hm\\s*\\(\\)/.test(code), \"Write money and hm functions.\");\nassert(out.trim() === \"Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\\nskip: Wed,9:00,17:xx,4,500\\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\\nweek 44:30, overtime 4:30, overtime pay $41.63\\nTOTAL $1034.34\", \"Check the report line by line.\");",
"h": "case \"$day\" in Sat|Sun) base=$(( (minutes * 1850 * 3 / 2 + 30) / 60 )) ;; *) base=$(( (minutes * 1850 + 30) / 60 )) ;; esac",
"s": "#!/usr/bin/env bash\n\nrecords=\"Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800\"\n\nreadonly BASE_CENTS_PER_HOUR=1850\n\nto_minutes() {\n    [[ $1 =~ ^([0-9]{1,2}):([0-9]{2})$ ]] || return 1\n    local h=$(( 10#${BASH_REMATCH[1]} )) m=$(( 10#${BASH_REMATCH[2]} ))\n    (( h <= 23 && m <= 59 )) || return 1\n    echo $(( h * 60 + m ))\n}\n\nmoney() {\n    printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 ))\n}\n\nhm() {\n    printf '%d:%02d' $(( $1 / 60 )) $(( $1 % 60 ))\n}\n\nweek_minutes=0\ntotal=0\nwhile IFS=, read -r day start end deliveries tips; do\n    line=\"$day,$start,$end,$deliveries,$tips\"\n    if ! s=$(to_minutes \"$start\") || ! e=$(to_minutes \"$end\") || (( e <= s )) \\\n        || [[ ! $deliveries =~ ^[0-9]+$ || ! $tips =~ ^[0-9]+$ ]]; then\n        echo \"skip: $line\"\n        continue\n    fi\n    minutes=$(( e - s ))\n    case \"$day\" in\n        Sat|Sun) base=$(( (minutes * BASE_CENTS_PER_HOUR * 3 / 2 + 30) / 60 )) ;;\n        *) base=$(( (minutes * BASE_CENTS_PER_HOUR + 30) / 60 )) ;;\n    esac\n    delivery_pay=$(( 10#$deliveries * 125 ))\n    tip_cents=$(( 10#$tips ))\n    printf '%s %5s base %s deliveries %s tips %s\\n' \"$day\" \"$(hm \"$minutes\")\" \"$(money \"$base\")\" \"$(money \"$delivery_pay\")\" \"$(money \"$tip_cents\")\"\n    week_minutes=$(( week_minutes + minutes ))\n    total=$(( total + base + delivery_pay + tip_cents ))\ndone <<< \"$records\"\n\novertime=$(( week_minutes > 2400 ? week_minutes - 2400 : 0 ))\not_pay=$(( (overtime * BASE_CENTS_PER_HOUR / 2 + 30) / 60 ))\ntotal=$(( total + ot_pay ))\nprintf 'week %s, overtime %s, overtime pay %s\\n' \"$(hm \"$week_minutes\")\" \"$(hm \"$overtime\")\" \"$(money \"$ot_pay\")\"\necho \"TOTAL $(money \"$total\")\"",
"deeper": "<p>Bash's integer-only arithmetic is no handicap here: the formulas are the same integer formulas the Go and Rust versions use, and the result matches to the cent. Where bash needs extra care is input: <code>10#</code> on every parsed number (a time of <code>08:15</code> or a tip of <code>0800</code> would otherwise be read as octal) and validation with <code>[[ =~ ]]</code> before any arithmetic, because <code>$(( ))</code> treats unknown words as variable names (<code>$(( xx ))</code> is silently 0).</p>\n<p><code>if mins=$(to_minutes \"$t\")</code> uses the status of a command substitution in an assignment: the function's <code>return 1</code> makes the whole assignment \"fail\".</p>",
"terms": [
[
"here-string",
"<<< \"text\", feeding a string to a command's standard input."
],
[
"IFS",
"The characters read uses to split fields."
],
[
"ternary",
"cond ? a : b inside $(( ))."
]
],
"mistakes": [
"Forgetting 10# on 08:15.",
"Arithmetic on unvalidated input.",
"read without -r (backslashes get eaten)."
],
"recap": [
"while IFS=, read -r ...; done <<< \"$data\".",
"Functions that echo results and return statuses.",
"Validate with =~, convert with 10#.",
"printf for the report."
],
"mac": "<p>On your Mac, put the records in <code>shifts.csv</code> and change the loop's last line to <code>done &lt; shifts.csv</code>. Add a Sunday shift and check the weekend rate.</p>",
"qs": [
{
"q": "How many minutes is 07:45 to 18:00?",
"w": "10 h 15 min.",
"a": "615"
},
{
"q": "Why does the script use 10# on parsed times?",
"w": "The leading-zero trap.",
"o": [
"Values like 08 and 09 would otherwise be read as invalid octal numbers",
"To round to 10 minutes",
"bash requires it for all arithmetic"
],
"a": 0
},
{
"q": "How many overtime minutes is a 44:30 week?",
"w": "2670 - 2400.",
"a": "270"
},
{
"q": "What does $(( xx )) evaluate to when xx is an unset name?",
"w": "Hence validation first.",
"o": [
"0",
"An error",
"The text xx"
],
"a": 0
},
{
"q": "Why is the Wed line skipped?",
"w": "The regex rejects it.",
"o": [
"17:xx fails the time pattern, so to_minutes returns 1",
"Wednesday isn't paid",
"It has too many fields"
],
"a": 0
},
{
"q": "What does IFS=, do in front of read?",
"w": "A temporary assignment.",
"o": [
"Splits the line into fields on commas, for that read only",
"Sets a global separator for the whole script",
"Removes commas from the line"
],
"a": 0
}
],
"exOut": "09:30 -> 570\n17:xx -> invalid\n25:00 -> invalid\n08:05 -> 485"
}
],
"predict": [
{
"c": "echo $(( 7 / 2 )) $(( -7 / 2 ))",
"o": [
"3 -3",
"3 -4"
],
"a": "3 -3",
"why": "Truncates toward zero."
},
{
"c": "x=\"a b\"\nprintf '<%s>' $x\necho",
"o": [
"<a><b>",
"<a b>"
],
"a": "<a><b>",
"why": "Unquoted: two words."
},
{
"c": "f=\"archive.tar.gz\"\necho \"${f#*.}\"",
"o": [
"tar.gz",
"gz"
],
"a": "tar.gz",
"why": "Shortest from the start."
},
{
"c": "[[ 9 -lt 10 ]] && a=num\n[[ 9 < 10 ]] || b=str\necho \"$a $b\"",
"o": [
"num str",
"num"
],
"a": "num str",
"why": "As strings, \"9\" > \"1\"."
},
{
"c": "n=0\n(( n++ ))\necho \"status $? value $n\"",
"o": [
"status 1 value 1",
"status 0 value 1"
],
"a": "status 1 value 1",
"why": "The expression's value was 0."
},
{
"c": "echo {1..3}{a,b} | wc -w | tr -d ' '",
"o": [
"6",
"5"
],
"a": "6",
"why": "1a 1b 2a 2b 3a 3b."
},
{
"c": "s=\"Hello\"\necho \"${s:1:3} ${#s}\"",
"o": [
"ell 5",
"Hel 5"
],
"a": "ell 5",
"why": "Zero-based offset."
},
{
"c": "printf '%5.1f|\\n' 3",
"o": [
"  3.0|",
"3.0  |"
],
"a": "  3.0|",
"why": "Width 5, one decimal."
},
{
"c": "v=\"\"\necho \"[${v-dash}] [${v:-colon}]\"",
"o": [
"[] [colon]",
"[dash] [colon]"
],
"a": "[] [colon]",
"why": "Without the colon, only unset triggers the default."
},
{
"c": "case \"Sat\" in S*) echo S ;; *at) echo at ;; esac",
"o": [
"S",
"S then at"
],
"a": "S",
"why": "The first matching pattern wins; no fall-through."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\nhours = 7\necho \"hours: $hours\"",
"o": "hours: 7",
"tip": "Spaces around = run a command named hours. Write hours=7.",
"fix": "#!/usr/bin/env bash\nhours=7\necho \"hours: $hours\""
},
{
"c": "#!/usr/bin/env bash\nstart=\"08:30\"\necho $(( ${start%:*} * 60 + ${start#*:} ))",
"o": "510",
"tip": "08 is read as octal and fails. Force base 10 with 10#.",
"fix": "#!/usr/bin/env bash\nstart=\"08:30\"\necho $(( 10#${start%:*} * 60 + 10#${start#*:} ))"
},
{
"c": "#!/usr/bin/env bash\nfile=\"my notes.txt\"\nprintf '[%s]\\n' $file",
"o": "[my notes.txt]",
"tip": "Unquoted, the name splits into two arguments. Quote the expansion.",
"fix": "#!/usr/bin/env bash\nfile=\"my notes.txt\"\nprintf '[%s]\\n' \"$file\""
},
{
"c": "#!/usr/bin/env bash\ntotal=1205\necho \"\\$$(( total / 100 )).$(( total % 100 ))\"",
"o": "$12.05",
"tip": "5 cents prints as .5. Pad with printf '%02d'.",
"fix": "#!/usr/bin/env bash\ntotal=1205\nprintf '$%d.%02d\\n' $(( total / 100 )) $(( total % 100 ))"
},
{
"c": "#!/usr/bin/env bash\ndeliveries=12\nif [[ $deliveries > 9 ]]; then\n    echo \"busy\"\nelse\n    echo \"quiet\"\nfi",
"o": "busy",
"tip": "> in [[ ]] compares strings, and \"12\" sorts before \"9\". Compare numbers with (( )).",
"fix": "#!/usr/bin/env bash\ndeliveries=12\nif (( deliveries > 9 )); then\n    echo \"busy\"\nelse\n    echo \"quiet\"\nfi"
},
{
"c": "#!/usr/bin/env bash\nn=4\ntotal=0\nfor i in {1..$n}; do\n    (( total += i ))\ndone\necho \"$total\"",
"o": "10",
"tip": "Brace expansion runs before $n is expanded, so the loop sees the literal word {1..4} (an arithmetic error). Use a C-style loop.",
"fix": "#!/usr/bin/env bash\nn=4\ntotal=0\nfor (( i = 1; i <= n; i++ )); do\n    (( total += i ))\ndone\necho \"$total\""
},
{
"c": "#!/usr/bin/env bash\nprice='$4.29'\necho 'Price: $price'",
"o": "Price: $4.29",
"tip": "Single quotes stop expansion. Use double quotes.",
"fix": "#!/usr/bin/env bash\nprice='$4.29'\necho \"Price: $price\""
},
{
"c": "#!/usr/bin/env bash\nday=\"Sun\"\ncase \"$day\" in\n    Sat) rate=150 ;;\n    *) rate=100 ;;\n    Sun) rate=150 ;;\nesac\necho \"$rate\"",
"o": "150",
"tip": "* matches everything, so the Sun pattern after it is never reached. Put Sat|Sun before the catch-all.",
"fix": "#!/usr/bin/env bash\nday=\"Sun\"\ncase \"$day\" in\n    Sat|Sun) rate=150 ;;\n    *) rate=100 ;;\nesac\necho \"$rate\""
}
]
});
