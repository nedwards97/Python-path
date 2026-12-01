/* generated from course-src/bash/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Processes, jobs and automation",
"blurb": "Running many things at once: processes and PIDs, background jobs with wait and exit statuses, bounded parallelism with xargs -P and wait -n, deterministic merging of parallel results, signals, timeouts and cleanup of children, lock directories for safe concurrent writes, and scheduling with cron and launchd, ending with a parallel order-batch processor.",
"lessons": [
{
"t": "Processes",
"m": 12,
"b": "<p>Every running program is a <strong>process</strong> with a numeric ID (PID). When your script runs a command, the shell creates a child process for it and waits for it to finish:</p>\n<pre><code>echo \"my PID: $$\"               # the script's PID ($$ stays the same in subshells)\necho \"this subshell: $BASHPID\"   # the actual current process\nsleep 5 &amp;                        # run in the background\necho \"child PID: $!\"             # PID of the last background job\nps -o pid,ppid,command -p $$     # inspect a process (output differs slightly on macOS)\nexec other-program               # REPLACE this shell with another program (no return)</code></pre>\n<ul><li>Child processes inherit exported variables, the current directory and open file descriptors, but nothing flows back to the parent except the exit status and whatever they print.</li><li>Builtins (<code>cd</code>, <code>echo</code>, <code>read</code>, <code>printf</code>) run inside the shell; external commands (<code>grep</code>, <code>awk</code>) start a process. In tight loops, prefer builtins and parameter expansion: starting processes is the main cost in slow scripts.</li><li><code>type cmd</code> tells you which kind a command is.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\necho \"\\$\\$ and BASHPID match at the top: $([[ $$ == \"$BASHPID\" ]] && echo yes || echo no)\"\n( [[ $$ != \"$BASHPID\" ]] && echo \"in a subshell they differ\" )\nsleep 0.1 &\nchild=$!\n[[ $child =~ ^[0-9]+$ ]] && echo \"started a background child\"\nwait \"$child\"\necho \"child finished with status $?\"\nfor c in cd echo printf grep awk; do\n    printf '%-6s %s\\n' \"$c\" \"$(type -t \"$c\")\"\ndone\nstart=$SECONDS\nfor i in {1..200}; do x=$(( i * 2 )); done\necho \"200 builtin iterations: fast\"\nbash -c 'exec echo \"exec replaced the child shell\"'\necho \"parent continues\"",
"task": "<p>Write a script that starts three background jobs (<code>sleep 0.1</code>, <code>sleep 0.2</code>, <code>sleep 0.1</code>), stores each <code>$!</code> in an array, then waits for them in order with <code>wait \"$pid\"</code> and counts how many finished successfully: <code>3 jobs, 3 succeeded</code>. Then use <code>type -t</code> to print the kinds of <code>read</code> and <code>sort</code>: <code>read builtin, sort file</code>.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/\\$!/.test(code) && /wait\\s+\"\\$/.test(code), \"Collect $! and wait on each PID.\");\nassert(/type -t/.test(code), \"Use type -t.\");\nassert(out.trim() === \"3 jobs, 3 succeeded\\nread builtin, sort file\", \"Check both lines.\");",
"h": "pids=(); for d in 0.1 0.2 0.1; do sleep \"$d\" & pids+=(\"$!\"); done",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\npids=()\nfor d in 0.1 0.2 0.1; do\n    sleep \"$d\" &\n    pids+=(\"$!\")\ndone\nok=0\nfor pid in \"${pids[@]}\"; do\n    if wait \"$pid\"; then\n        (( ++ok ))\n    fi\ndone\necho \"${#pids[@]} jobs, $ok succeeded\"\necho \"read $(type -t read), sort $(type -t sort)\"",
"deeper": "<p>Process creation is cheap on modern systems, but not free: a bash loop that runs <code>$(echo \"$x\" | cut -d, -f1)</code> ten thousand times starts twenty thousand processes and can take many seconds, while <code>${x%%,*}</code> does the same in microseconds. This is the single biggest performance lesson for shell scripts.</p>\n<p><code>exec</code> is used at the end of wrapper scripts (<code>exec java -jar app.jar \"$@\"</code>) so the real program takes over the process and receives signals directly.</p>",
"terms": [
[
"process",
"A running program with its own PID and memory."
],
[
"PID",
"Process ID."
],
[
"$$ / $! / $BASHPID",
"Script PID / last background PID / current process PID."
],
[
"builtin",
"A command implemented inside the shell itself."
],
[
"exec",
"Replaces the shell with another program."
]
],
"mistakes": [
"Expecting a child to change the parent's variables.",
"Spawning processes in hot loops.",
"Using $$ to identify a subshell."
],
"recap": [
"cmd & and $!.",
"wait \"$pid\" for its status.",
"Builtins are fast; processes cost.",
"type -t cmd."
],
"qs": [
{
"q": "What's printed?",
"w": "wait returns the job's status.",
"p": 1,
"c": "( exit 3 ) &\nwait $!\necho $?",
"a": "3"
},
{
"q": "What's printed?",
"w": "cd must change the shell itself.",
"p": 1,
"c": "type -t cd",
"a": "builtin"
},
{
"q": "Why must cd be a builtin rather than an external program?",
"w": "Children don't affect parents.",
"o": [
"A child process can't change its parent's current directory",
"External programs can't take arguments",
"It's faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The child's change stays in the child.",
"p": 1,
"c": "x=1\nbash -c 'x=2'\necho \"$x\"",
"a": "1"
},
{
"q": "Which variable holds the PID of the most recent background job?",
"w": "$$ is the script itself.",
"a": "$!"
},
{
"q": "What does exec do?",
"w": "No return.",
"o": [
"Replaces the current shell with the given program",
"Runs the program in the background",
"Runs the program in a subshell and returns"
],
"a": 0
}
],
"exOut": "$$ and BASHPID match at the top: no\nin a subshell they differ\nstarted a background child\nchild finished with status 0\ncd     builtin\necho   builtin\nprintf builtin\ngrep   file\nawk    file\n200 builtin iterations: fast\nexec replaced the child shell\nparent continues"
},
{
"t": "Background jobs and wait",
"m": 14,
"b": "<p>Put <code>&amp;</code> after a command to run it in the background, then <code>wait</code> to collect it:</p>\n<pre><code>fetch east &gt; east.txt &amp;   p1=$!\nfetch west &gt; west.txt &amp;   p2=$!\nwait \"$p1\" || echo \"east failed\"\nwait \"$p2\" || echo \"west failed\"\ncat east.txt west.txt                  # merge in a FIXED order\n\nwait                                   # wait for all children (status of the last)\nwait -n                                # wait for the next one to finish (bash 4.3+)</code></pre>\n<ul><li><strong>Output order from parallel jobs is unpredictable.</strong> Have each job write its own file and combine them afterwards in a fixed order; never let jobs append to one shared file without a lock.</li><li><code>wait \"$pid\"</code> returns that job's exit status, the only reliable way to know whether a background job succeeded.</li><li>Background jobs inherit <code>set -e</code> but a failure there doesn't stop the parent; check statuses.</li><li>Jobs still running when the script exits keep running (orphaned) unless you clean them up (next lessons).</li><li>In an interactive shell, <code>jobs</code>, <code>fg</code>, <code>bg</code> and Ctrl-Z manage jobs by hand.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\n\njob() {\n    local name=$1 delay=$2 status=$3\n    sleep \"$delay\"\n    echo \"$name done after ${delay}s\"\n    return \"$status\"\n}\n\njob slow 0.3 0 > \"$work/slow.out\" & p1=$!\njob fast 0.1 0 > \"$work/fast.out\" & p2=$!\njob broken 0.2 4 > \"$work/broken.out\" & p3=$!\nfor pid in \"$p1\" \"$p2\" \"$p3\"; do\n    if wait \"$pid\"; then s=0; else s=$?; fi\n    echo \"pid status $s\"\ndone\ncat \"$work/slow.out\" \"$work/fast.out\" \"$work/broken.out\"\nsleep 0.1 &\nsleep 0.2 &\nwait\necho \"all background jobs finished\"",
"task": "<p>Simulate fetching three stores' sales in parallel with a function <code>fetch STORE</code> that sleeps 0.1–0.3 seconds and prints <code>STORE TOTAL</code> using the starter's totals (and returns 1 for the unknown store <code>south</code>). Start <code>east</code>, <code>west</code>, <code>south</code> and <code>north</code> in the background, each writing to its own file in a temp directory, wait on each PID to record failures, then print the successful results sorted by store and the failures: <code>east 2704</code>, <code>north 610</code>, <code>west 3316</code>, <code>failed: south</code>.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail\n\ndeclare -A totals=([east]=2704 [west]=3316 [north]=610)",
"ck": "assert(/&\\s*$/m.test(code) || /&\\s+\\w+=\\$!/.test(code) || /&\\s*\\n/.test(code), \"Run the fetches in the background.\");\nassert(/wait\\s+\"\\$/.test(code), \"Wait on each PID.\");\nassert(out.trim() === \"east 2704\\nnorth 610\\nwest 3316\\nfailed: south\", \"Check the four lines.\");",
"h": "for s in east west south north; do fetch \"$s\" > \"$work/$s.out\" & pids[$s]=$!; done",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\ndeclare -A totals=([east]=2704 [west]=3316 [north]=610)\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\n\nfetch() {\n    local store=$1\n    sleep \"0.$(( ${#store} % 3 + 1 ))\"\n    [[ -v totals[$store] ]] || return 1\n    echo \"$store ${totals[$store]}\"\n}\n\ndeclare -A pids=()\nfor store in east west south north; do\n    fetch \"$store\" > \"$work/$store.out\" &\n    pids[$store]=$!\ndone\nfailed=()\nfor store in east west south north; do\n    wait \"${pids[$store]}\" || failed+=(\"$store\")\ndone\ncat \"$work\"/*.out | grep -v '^$' | sort\necho \"failed: ${failed[*]}\"",
"deeper": "<p>The four fetches take about 0.3 seconds in total instead of 0.8 sequentially. For I/O-bound work (downloads, API calls, remote commands over SSH), running in parallel is often the biggest speed-up a script can get.</p>\n<p>Writing each job's output to its own file is what makes the result deterministic. If the four jobs had all printed straight to the terminal, the order would depend on timing and could differ on every run.</p>",
"terms": [
[
"background job",
"A command started with & that runs while the script continues."
],
[
"wait",
"Waits for background jobs and returns their status."
],
[
"wait -n",
"Waits for the next job to finish."
],
[
"orphan",
"A child process left running after its parent exits."
]
],
"mistakes": [
"Parallel jobs printing straight to the terminal (random order).",
"Not checking each job's status.",
"Shared output files without locking."
],
"recap": [
"cmd > own-file & pid=$!.",
"wait \"$pid\" per job.",
"Merge outputs in a fixed order.",
"wait with no arguments waits for all."
],
"qs": [
{
"q": "What's printed?",
"w": "Merged in file order, not finishing order.",
"p": 1,
"c": "( sleep 0.2; echo slow ) > /tmp/o1.$$ &\n( echo fast ) > /tmp/o2.$$ &\nwait\ncat /tmp/o1.$$ /tmp/o2.$$ | paste -sd' ' -\nrm -f /tmp/o1.$$ /tmp/o2.$$",
"a": "slow fast"
},
{
"q": "What does a plain wait (no arguments) do?",
"w": "All of them.",
"o": [
"Waits for all background children to finish",
"Waits for one second",
"Waits for the most recent job only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The job's status comes back through wait.",
"p": 1,
"c": "false &\nwait $! && echo ok || echo failed",
"a": "failed"
},
{
"q": "Why should each parallel job write to its own file?",
"w": "Deterministic merging.",
"o": [
"Output order from parallel jobs depends on timing",
"Files are faster than pipes",
"Background jobs can't print"
],
"a": 0
},
{
"q": "Does a failure in a background job stop a set -e parent script?",
"w": "Check statuses explicitly.",
"o": [
"No, the parent only learns of it through wait",
"Yes, immediately"
],
"a": 0
},
{
"q": "Which option waits for whichever job finishes next?",
"w": "bash 4.3+.",
"o": [
"wait -n",
"wait -a",
"wait --next-only"
],
"a": 0
}
],
"exOut": "pid status 0\npid status 0\npid status 4\nslow done after 0.3s\nfast done after 0.1s\nbroken done after 0.2s\nall background jobs finished"
},
{
"t": "Bounded parallelism",
"m": 14,
"b": "<p>Starting a job per item is fine for four stores, not for ten thousand files. Limit how many run at once:</p>\n<pre><code># xargs: -P N jobs at a time, -n 1 item each\nprintf '%s\\0' \"${files[@]}\" | xargs -0 -P 4 -n 1 ./process-one.sh\n\n# pure bash: a job slot counter with wait -n\nmax=4\nfor item in \"${items[@]}\"; do\n    work \"$item\" &gt; \"out/$item\" &amp;\n    if (( $(jobs -rp | wc -l) &gt;= max )); then\n        wait -n                        # free a slot\n    fi\ndone\nwait                                   # the rest</code></pre>\n<ul><li>CPU-bound work: use about as many workers as CPU cores (<code>sysctl -n hw.ncpu</code> on a Mac, <code>nproc</code> on Linux). I/O-bound work can use more.</li><li>Split big inputs into <strong>chunks</strong> (ranges, or <code>split -l 1000 big.csv part-</code>) so each worker has a meaningful amount to do; a process per tiny item is dominated by startup cost.</li><li>Each worker writes a partial result; a final <strong>merge</strong> step combines them (sum counts, take maxima). This map-reduce shape works for any associative aggregation.</li><li>Verify parallel code by comparing with a sequential run on the same data.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\n\nsquare_sum() {\n    awk -v lo=\"$1\" -v hi=\"$2\" 'BEGIN { for (i = lo; i < hi; i++) s += i * i; print s }'\n}\nexport -f square_sum\n\nfor (( lo = 0; lo < 1000; lo += 250 )); do\n    square_sum \"$lo\" $(( lo + 250 )) > \"$work/part-$lo\" &\ndone\nwait\nparallel_total=$(cat \"$work\"/part-* | awk '{ s += $1 } END { print s }')\nsequential_total=$(square_sum 0 1000)\necho \"parallel $parallel_total, sequential $sequential_total, match: $([[ $parallel_total == \"$sequential_total\" ]] && echo yes || echo no)\"\n\nprintf '%s\\n' 0 250 500 750 | xargs -P 2 -I{} bash -c 'square_sum {} $(( {} + 250 )) > '\"$work\"'/x-{}'\necho \"xargs parts: $(ls \"$work\" | grep -c '^x-')\"\n\nmax=2\nrunning=0\nfor d in 0.1 0.1 0.1 0.1; do\n    sleep \"$d\" &\n    (( ++running ))\n    if (( running >= max )); then\n        wait -n\n        (( running-- )) || true\n    fi\ndone\nwait\necho \"bounded loop finished\"",
"task": "<p>Count the multiples of 7 below 40,000 in parallel: split the range into 4 chunks of 10,000 (<code>for (( lo = 0; lo &lt; 40000; lo += 10000 ))</code>), run an awk worker per chunk in the background writing <code>count</code> to <code>part-$lo</code>, <code>wait</code>, merge with awk, and compare with one sequential awk over the whole range. Print <code>parallel 5715, sequential 5715, match: yes</code>.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/&\\s*$/m.test(code) && /\\bwait\\b/.test(code), \"Run chunk workers in the background and wait.\");\nassert(/lo \\+= 10000/.test(code), \"Split into chunks of 10000.\");\nassert(out.trim() === \"parallel 5715, sequential 5715, match: yes\", \"Check the line.\");",
"h": "count7() { awk -v lo=\"$1\" -v hi=\"$2\" 'BEGIN { for (i = lo; i < hi; i++) if (i % 7 == 0) c++; print c + 0 }'; }",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\n\ncount7() {\n    awk -v lo=\"$1\" -v hi=\"$2\" 'BEGIN { for (i = lo; i < hi; i++) if (i % 7 == 0) c++; print c + 0 }'\n}\n\nfor (( lo = 0; lo < 40000; lo += 10000 )); do\n    count7 \"$lo\" $(( lo + 10000 )) > \"$work/part-$lo\" &\ndone\nwait\nparallel=$(cat \"$work\"/part-* | awk '{ s += $1 } END { print s }')\nsequential=$(count7 0 40000)\nmatch=no\n[[ $parallel == \"$sequential\" ]] && match=yes\necho \"parallel $parallel, sequential $sequential, match: $match\"",
"deeper": "<p>0, 7, 14 … 39998: that's ⌊39999 / 7⌋ + 1 = 5714 + 1 = 5715 multiples, counting 0. Each chunk's count differs slightly (1429 or 1428), and because counting is associative, the merge is a plain sum. Averages, by contrast, can't be merged by averaging the parts; merge sums and counts instead.</p>\n<p><code>export -f square_sum</code> in the example makes a bash function available to the child bash that <code>xargs</code> starts; without it the child wouldn't know the function.</p>",
"terms": [
[
"bounded parallelism",
"Limiting how many jobs run at once."
],
[
"xargs -P",
"Runs up to N commands in parallel."
],
[
"chunking",
"Splitting work into ranges for workers."
],
[
"map-reduce",
"Compute partial results in parallel, then merge them."
],
[
"export -f",
"Exports a function to child bash processes."
]
],
"mistakes": [
"One process per tiny item.",
"Merging averages by averaging.",
"Unlimited background jobs on large inputs."
],
"recap": [
"Chunk, run workers with &, wait, merge.",
"xargs -0 -P N -n 1.",
"wait -n for a job-slot limit.",
"Compare with a sequential run."
],
"qs": [
{
"q": "What's printed?",
"w": "Parallel order varies; sort makes it deterministic.",
"p": 1,
"c": "printf '%s\\n' 1 2 3 4 | xargs -P 2 -n 1 echo | sort | paste -sd' ' -",
"a": "1 2 3 4"
},
{
"q": "Why does the merge step sum partial counts?",
"w": "Map-reduce.",
"o": [
"Counting is associative, so partial counts add up to the total",
"awk can only add",
"It's faster than averaging"
],
"a": 0
},
{
"q": "How do you find the number of CPU cores on a Mac?",
"w": "nproc is Linux.",
"o": [
"sysctl -n hw.ncpu",
"nproc",
"cat /proc/cpuinfo"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The exported function exists in the child.",
"p": 1,
"c": "f() { echo \"hi $1\"; }\nexport -f f\nbash -c 'f there'",
"a": "hi there"
},
{
"q": "Can you get an overall average by averaging the averages of unequal chunks?",
"w": "Weighted by size.",
"o": [
"No, merge the sums and counts instead",
"Yes, always"
],
"a": 0
},
{
"q": "Why compare a parallel result with a sequential run?",
"w": "Verification.",
"o": [
"It proves the chunking and merge didn't lose or double-count anything",
"Parallel results are always approximate",
"To measure memory"
],
"a": 0
}
],
"exOut": "parallel 332833500, sequential 332833500, match: yes\nxargs parts: 4\nbounded loop finished"
},
{
"t": "Signals, timeouts and cleaning up children",
"m": 14,
"b": "<p>Processes communicate through <strong>signals</strong>:</p>\n<table><tr><th>Signal</th><th>Number</th><th>Meaning</th></tr>\n<tr><td>INT</td><td>2</td><td>Ctrl-C: interrupt</td></tr><tr><td>TERM</td><td>15</td><td>polite request to stop (default for <code>kill</code>)</td></tr><tr><td>KILL</td><td>9</td><td>immediate stop; can't be caught or cleaned up</td></tr><tr><td>HUP</td><td>1</td><td>terminal closed; often \"reload config\"</td></tr></table>\n<pre><code>kill \"$pid\"                     # send TERM\nkill -0 \"$pid\" 2&gt;/dev/null       # just test whether it's still running\ntrap 'echo \"stopping\"; kill $(jobs -p) 2&gt;/dev/null; exit 130' INT TERM\ntrap 'kill $(jobs -p) 2&gt;/dev/null || true' EXIT   # don't leave orphaned workers</code></pre>\n<p><strong>Timeouts</strong>: GNU's <code>timeout 5 cmd</code> doesn't exist on a stock Mac (it's <code>gtimeout</code> from Homebrew's coreutils). A portable pattern runs the command in the background with a watchdog:</p>\n<pre><code>run_with_timeout() {            # run_with_timeout SECONDS cmd args...\n    local secs=$1; shift\n    \"$@\" &amp; local pid=$!\n    ( sleep \"$secs\"; kill \"$pid\" 2&gt;/dev/null ) &amp; local watchdog=$!\n    wait \"$pid\"; local status=$?\n    kill \"$watchdog\" 2&gt;/dev/null; wait \"$watchdog\" 2&gt;/dev/null\n    return \"$status\"            # 143 = 128 + 15 when TERM killed it\n}</code></pre>\n<ul><li>Never start with <code>kill -9</code>: TERM lets the program clean up; KILL is the last resort.</li><li>A process killed by signal N exits with status 128 + N.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -uo pipefail\n\nrun_with_timeout() {\n    local secs=$1\n    shift\n    \"$@\" &\n    local pid=$!\n    ( sleep \"$secs\"; kill \"$pid\" 2>/dev/null ) &\n    local watchdog=$!\n    wait \"$pid\"\n    local status=$?\n    kill \"$watchdog\" 2>/dev/null\n    wait \"$watchdog\" 2>/dev/null\n    return \"$status\"\n}\n\nrun_with_timeout 1 sleep 0.1\necho \"quick command status $?\"\nrun_with_timeout 0.2 sleep 5\necho \"slow command status $? (128 + 15 = TERM)\"\n\nsleep 5 &\npid=$!\nkill -0 \"$pid\" && echo \"child is running\"\nkill \"$pid\"\nwait \"$pid\" 2>/dev/null\necho \"after kill, status $?\"\nkill -0 \"$pid\" 2>/dev/null || echo \"child is gone\"\necho \"kill -l 15 is $(kill -l 15)\"",
"task": "<p>Write <code>run_with_timeout</code> as in the lesson. Run three \"jobs\" through it with a 0.3-second limit: <code>sleep 0.1</code>, <code>sleep 2</code> and <code>false</code>, printing for each <code>job N: ok</code>, <code>job N: timed out</code> (status 143) or <code>job N: failed (status S)</code>. Finally start a <code>sleep 10</code> in the background, register <code>trap 'kill $(jobs -p) 2&gt;/dev/null' EXIT</code>, and print <code>leaving 1 job to the trap</code> using <code>jobs -p</code> to count.</p>\n<pre><code>job 1: ok\njob 2: timed out\njob 3: failed (status 1)\nleaving 1 job to the trap</code></pre>",
"st": "#!/usr/bin/env bash\nset -uo pipefail",
"ck": "assert(/run_with_timeout\\s*\\(\\)/.test(code), \"Write run_with_timeout.\");\nassert(/143/.test(code), \"Recognise status 143 as a timeout.\");\nassert(/trap\\s+'kill \\$\\(jobs -p\\)/.test(code), \"Clean up background jobs with an EXIT trap.\");\nassert(out.trim() === \"job 1: ok\\njob 2: timed out\\njob 3: failed (status 1)\\nleaving 1 job to the trap\", \"Check the four lines.\");",
"h": "run_with_timeout 0.3 \"${cmd[@]}\"; status=$?; case $status in 0) ...;; 143) ...;; *) ...;; esac",
"s": "#!/usr/bin/env bash\nset -uo pipefail\n\nrun_with_timeout() {\n    local secs=$1\n    shift\n    \"$@\" &\n    local pid=$!\n    ( sleep \"$secs\"; kill \"$pid\" 2>/dev/null ) &\n    local watchdog=$!\n    wait \"$pid\"\n    local status=$?\n    kill \"$watchdog\" 2>/dev/null\n    wait \"$watchdog\" 2>/dev/null\n    return \"$status\"\n}\n\nn=0\nfor job in \"sleep 0.1\" \"sleep 2\" \"false\"; do\n    (( ++n ))\n    read -r -a cmd <<< \"$job\"\n    run_with_timeout 0.3 \"${cmd[@]}\"\n    status=$?\n    case $status in\n        0) echo \"job $n: ok\" ;;\n        143) echo \"job $n: timed out\" ;;\n        *) echo \"job $n: failed (status $status)\" ;;\n    esac\ndone\nsleep 10 &\ntrap 'kill $(jobs -p) 2>/dev/null' EXIT\necho \"leaving $(jobs -p | wc -l | tr -d ' ') job to the trap\"",
"deeper": "<p>Note the script uses <code>set -uo pipefail</code> without <code>-e</code>: this level's code deliberately runs commands that fail and inspects their statuses, and <code>-e</code> would stop at the first one. Choosing strict-mode options to fit the script, rather than cargo-culting all three, is part of writing shell well.</p>\n<p>Without the EXIT trap, the <code>sleep 10</code> would keep running for ten seconds after the script ended. Real scripts that start workers, tunnels (<code>ssh -L</code>) or servers in the background need the same cleanup or they leak processes.</p>",
"terms": [
[
"signal",
"An asynchronous notification sent to a process."
],
[
"TERM / KILL / INT",
"Polite stop / forced stop / interrupt."
],
[
"kill -0",
"Tests whether a process exists."
],
[
"watchdog",
"A helper that stops a task that runs too long."
]
],
"mistakes": [
"kill -9 as a first resort.",
"Assuming timeout exists on a Mac.",
"Leaving background jobs running after the script exits."
],
"recap": [
"kill PID sends TERM; status 128 + N.",
"trap ... INT TERM EXIT.",
"Portable timeout with a watchdog.",
"kill $(jobs -p) on exit."
],
"qs": [
{
"q": "What exit status does a process killed by TERM (15) have?",
"w": "128 + 15.",
"a": "143"
},
{
"q": "What's printed?",
"w": "Killed by TERM.",
"p": 1,
"c": "sleep 5 &\np=$!\nkill \"$p\"\nwait \"$p\" 2>/dev/null\necho $?",
"a": "143"
},
{
"q": "Which signal can't be caught or trapped?",
"w": "No cleanup possible.",
"o": [
"KILL (9)",
"TERM (15)",
"INT (2)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Signal number to name.",
"p": 1,
"c": "kill -l 2",
"a": "INT"
},
{
"q": "Is the timeout command available on a stock Mac?",
"w": "GNU-only.",
"o": [
"No; it's gtimeout from Homebrew's coreutils, or write a watchdog",
"Yes"
],
"a": 0
},
{
"q": "What does kill -0 \"$pid\" do?",
"w": "A liveness test.",
"o": [
"Checks whether the process exists without sending a real signal",
"Kills the process immediately",
"Pauses the process"
],
"a": 0
}
],
"exOut": "quick command status 0\nslow command status 143 (128 + 15 = TERM)\nchild is running\nafter kill, status 143\nchild is gone\nkill -l 15 is TERM"
},
{
"t": "Locks and safe concurrent writes",
"m": 12,
"b": "<p>When several processes write to the same file, or two copies of a cron job overlap, you need coordination. Two portable tools:</p>\n<pre><code># 1. Atomic rename: readers see either the old file or the new one, never half\ntmp=$(mktemp \"$dir/.report.XXXXXX\")\ngenerate &gt; \"$tmp\" &amp;&amp; mv \"$tmp\" \"$dir/report.txt\"\n\n# 2. A lock directory: mkdir is atomic, so only one process can create it\nlock=\"/tmp/nightly.lock\"\nif mkdir \"$lock\" 2&gt;/dev/null; then\n    trap 'rmdir \"$lock\"' EXIT\n    run_job\nelse\n    echo \"another run is in progress\" &gt;&amp;2; exit 1\nfi</code></pre>\n<ul><li>Linux's <code>flock</code> command isn't on macOS; <code>mkdir</code>-based locks work everywhere.</li><li>Appending short lines with <code>&gt;&gt;</code> from parallel jobs is usually safe for single writes smaller than a few KB, but anything larger or multi-step needs a lock.</li><li>Stale locks (left by a crash, or <code>kill -9</code>) need handling: write the PID into the lock directory and check with <code>kill -0</code> whether that process still exists.</li><li>Use <code>mktemp</code> in the <em>same directory</em> as the target so <code>mv</code> is a rename, not a copy across filesystems.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\nlock=\"$work/job.lock\"\n\nacquire() {\n    if mkdir \"$lock\" 2>/dev/null; then\n        echo $$ > \"$lock/pid\"\n        return 0\n    fi\n    return 1\n}\nrelease() { rm -rf \"$lock\"; }\n\nacquire && echo \"first run got the lock\"\nacquire || echo \"second run refused: lock held by a live process: $(kill -0 \"$(cat \"$lock/pid\")\" 2>/dev/null && echo yes || echo no)\"\nrelease\nacquire && echo \"after release, the lock is free again\"\nrelease\n\ncounter=\"$work/counter\"\necho 0 > \"$counter\"\nincrement() {\n    until mkdir \"$lock\" 2>/dev/null; do sleep 0.01; done\n    local n\n    n=$(< \"$counter\")\n    echo $(( n + 1 )) > \"$counter\"\n    rmdir \"$lock\"\n}\nfor i in {1..20}; do increment & done\nwait\necho \"counter after 20 parallel locked increments: $(< \"$counter\")\"",
"task": "<p>Make 30 parallel \"sales\" safely update a running total in a file: each background job adds its amount (amounts 1 to 30 cents, so the total is 465) using a <code>mkdir</code> lock spin loop around the read-modify-write, then <code>rmdir</code>. After <code>wait</code>, print <code>total 465</code>. Then write a report atomically (<code>mktemp</code> in the same directory, then <code>mv</code>) and print its contents: <code>report: 30 sales, 465 cents</code>.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/mkdir\\s+\"\\$\\w+\"\\s+2>\\s*\\/dev\\/null/.test(code), \"Lock with mkdir.\");\nassert(/rmdir/.test(code), \"Release with rmdir.\");\nassert(/mv\\s+\"\\$/.test(code), \"Write the report atomically with mv.\");\nassert(out.trim() === \"total 465\\nreport: 30 sales, 465 cents\", \"Check both lines.\");",
"h": "add() { until mkdir \"$lock\" 2>/dev/null; do sleep 0.01; done; echo $(( $(< \"$total_file\") + $1 )) > \"$total_file\"; rmdir \"$lock\"; }",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\nlock=\"$work/total.lock\"\ntotal_file=\"$work/total\"\necho 0 > \"$total_file\"\n\nadd() {\n    until mkdir \"$lock\" 2>/dev/null; do\n        sleep 0.01\n    done\n    local current\n    current=$(< \"$total_file\")\n    echo $(( current + $1 )) > \"$total_file\"\n    rmdir \"$lock\"\n}\n\nfor amount in {1..30}; do\n    add \"$amount\" &\ndone\nwait\ntotal=$(< \"$total_file\")\necho \"total $total\"\ntmp=$(mktemp \"$work/.report.XXXXXX\")\necho \"report: 30 sales, $total cents\" > \"$tmp\"\nmv \"$tmp\" \"$work/report.txt\"\ncat \"$work/report.txt\"",
"deeper": "<p>Remove the lock and run the task a few times: the total comes out lower than 465 on some runs, because two jobs read the same old value and one update overwrites the other. That's a <strong>race condition</strong>, the same bug the Go course's mutex lesson prevents, and the same reason Level 5 of the PHP course used a conditional SQL update. Bugs like this pass tests on quiet machines and fail under load.</p>\n<p><code>$(&lt; file)</code> reads a file without starting <code>cat</code>, a small builtin speed-up.</p>",
"terms": [
[
"race condition",
"A bug whose outcome depends on the timing of concurrent operations."
],
[
"lock directory",
"A directory created with mkdir as an atomic lock."
],
[
"read-modify-write",
"Reading a value, changing it and writing it back."
],
[
"stale lock",
"A lock left behind by a process that died."
]
],
"mistakes": [
"Unlocked read-modify-write from parallel jobs.",
"Locks never released on error (use trap).",
"mktemp in /tmp for a file you'll mv elsewhere."
],
"recap": [
"mkdir lock; trap rmdir.",
"Spin with sleep until acquired.",
"mktemp in the target dir + mv.",
"Store a PID to detect stale locks."
],
"qs": [
{
"q": "Why is mkdir suitable as a lock?",
"w": "Atomic test-and-create.",
"o": [
"Creating a directory is atomic: only one process can succeed",
"Directories are faster than files",
"mkdir waits automatically"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The second mkdir fails because the directory exists.",
"p": 1,
"c": "d=$(mktemp -d)\nmkdir \"$d/l\" && r=first\nmkdir \"$d/l\" 2>/dev/null || r=\"$r refused\"\necho \"$r\"\nrm -rf \"$d\"",
"a": "first refused"
},
{
"q": "What's printed?",
"w": "$(< f) reads the file.",
"p": 1,
"c": "f=$(mktemp)\necho 41 > \"$f\"\necho $(( $(< \"$f\") + 1 ))\nrm -f \"$f\"",
"a": "42"
},
{
"q": "What is a race condition?",
"w": "Lost updates.",
"o": [
"A result that depends on the timing of concurrent operations",
"A fast loop",
"A signal arriving twice"
],
"a": 0
},
{
"q": "Why create the temp file in the same directory as the target before mv?",
"w": "Same filesystem.",
"o": [
"So mv is an atomic rename rather than a copy across filesystems",
"mktemp only works there",
"To keep permissions"
],
"a": 0
},
{
"q": "Is flock available on a stock Mac?",
"w": "Linux util-linux tool.",
"o": [
"No; use mkdir-based locks",
"Yes"
],
"a": 0
}
],
"exOut": "first run got the lock\nsecond run refused: lock held by a live process: yes\nafter release, the lock is free again\ncounter after 20 parallel locked increments: 20"
},
{
"t": "Scheduling: cron and launchd",
"m": 12,
"b": "<p>Automation means running scripts without you. Unix systems use <strong>cron</strong>; macOS prefers <strong>launchd</strong> (cron still works, but launchd runs missed jobs after the Mac wakes from sleep).</p>\n<pre><code># crontab -e     minute hour day-of-month month day-of-week  command\n15 6 * * 1-5     /Users/nigel/bin/report.sh &gt;&gt; /Users/nigel/logs/report.log 2&gt;&amp;1\n*/10 * * * *     /Users/nigel/bin/check-orders.sh</code></pre>\n<p>A launchd job is a property list in <code>~/Library/LaunchAgents</code>, loaded with <code>launchctl bootstrap gui/$(id -u) file.plist</code>:</p>\n<pre><code>&lt;key&gt;Label&lt;/key&gt;&lt;string&gt;com.nigel.report&lt;/string&gt;\n&lt;key&gt;ProgramArguments&lt;/key&gt;&lt;array&gt;&lt;string&gt;/opt/homebrew/bin/bash&lt;/string&gt;&lt;string&gt;/Users/nigel/bin/report.sh&lt;/string&gt;&lt;/array&gt;\n&lt;key&gt;StartCalendarInterval&lt;/key&gt;&lt;dict&gt;&lt;key&gt;Hour&lt;/key&gt;&lt;integer&gt;6&lt;/integer&gt;&lt;key&gt;Minute&lt;/key&gt;&lt;integer&gt;15&lt;/integer&gt;&lt;/dict&gt;</code></pre>\n<p>Scheduled scripts run in a minimal environment, which breaks scripts that worked in Terminal:</p>\n<ul><li><strong>PATH is short</strong> (<code>/usr/bin:/bin</code>): Homebrew tools aren't found. Set <code>PATH</code> at the top of the script or use full paths.</li><li><strong>The working directory</strong> is your home (or <code>/</code>): use absolute paths built from the script's location.</li><li><strong>No terminal</strong>: output goes nowhere unless redirected to a log; nobody sees errors, so log them and exit non-zero.</li><li><strong>Overlap</strong>: a slow run can still be going when the next starts; use a lock (previous lesson).</li><li>On macOS, scripts touching Documents, Desktop or Downloads may need Full Disk Access for <code>cron</code> or <code>bash</code> in System Settings → Privacy &amp; Security.</li></ul>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\ndescribe_cron() {\n    local min hour dom mon dow\n    read -r min hour dom mon dow _ <<< \"$1\"\n    local when\n    case $dow in\n        '*') when=\"every day\" ;;\n        1-5) when=\"on weekdays\" ;;\n        0|7) when=\"on Sundays\" ;;\n        *) when=\"on days $dow\" ;;\n    esac\n    if [[ $min == '*/'* && $hour == '*' ]]; then\n        echo \"every ${min#*/} minutes\"\n    else\n        printf 'at %02d:%02d %s\\n' \"$hour\" \"$min\" \"$when\"\n    fi\n}\n\ndescribe_cron \"15 6 * * 1-5 /Users/nigel/bin/report.sh\"\ndescribe_cron \"0 22 * * * /Users/nigel/bin/backup.sh\"\ndescribe_cron \"*/10 * * * * /Users/nigel/bin/check.sh\"\n\nlabel=\"com.nigel.report\"\ncat <<EOF | head -n 4\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<plist version=\"1.0\"><dict>\n<key>Label</key><string>$label</string>\n<key>StartCalendarInterval</key><dict><key>Hour</key><integer>6</integer><key>Minute</key><integer>15</integer></dict>\nEOF\nenv -i PATH=/usr/bin:/bin bash -c 'command -v brew > /dev/null || echo \"in a cron-like environment, brew is not on PATH\"'",
"task": "<p>Write <code>make_plist LABEL SCRIPT HOUR MINUTE</code> that prints a complete launchd property list (use a here-doc) running <code>/opt/homebrew/bin/bash SCRIPT</code> daily at the given time, with <code>StandardOutPath</code> and <code>StandardErrorPath</code> set to <code>/tmp/LABEL.log</code>. Validate that HOUR is 0–23 and MINUTE 0–59 (else print <code>error: bad time HH:MM</code> to stderr and return 2). Print the plist for <code>com.nigel.report /Users/nigel/bin/report.sh 6 15</code> through <code>grep -c '&lt;key&gt;'</code> to count its keys (<code>7 keys</code>), then call it with <code>25 0</code> using <code>2&gt;&amp;1 || true</code>.</p>\n<pre><code>7 keys\nerror: bad time 25:00</code></pre>",
"st": "#!/usr/bin/env bash\nset -euo pipefail",
"ck": "assert(/<<\\s*-?'?EOF'?/.test(code), \"Generate the plist with a here-doc.\");\nassert(/StartCalendarInterval/.test(code) && /StandardOutPath/.test(code), \"Include StartCalendarInterval and StandardOutPath.\");\nassert(out.trim() === \"7 keys\\nerror: bad time 25:00\", \"Check both lines.\");",
"h": "The keys: Label, ProgramArguments, StartCalendarInterval, Hour, Minute, StandardOutPath, StandardErrorPath = 7.",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nmake_plist() {\n    local label=$1 script=$2 hour=$3 minute=$4\n    if [[ ! $hour =~ ^[0-9]+$ || ! $minute =~ ^[0-9]+$ ]] || (( 10#$hour > 23 || 10#$minute > 59 )); then\n        printf 'error: bad time %02d:%02d\\n' \"$hour\" \"$minute\" >&2\n        return 2\n    fi\n    cat <<EOF\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE plist PUBLIC \"-//Apple//DTD PLIST 1.0//EN\" \"http://www.apple.com/DTDs/PropertyList-1.0.dtd\">\n<plist version=\"1.0\">\n<dict>\n    <key>Label</key>\n    <string>$label</string>\n    <key>ProgramArguments</key>\n    <array>\n        <string>/opt/homebrew/bin/bash</string>\n        <string>$script</string>\n    </array>\n    <key>StartCalendarInterval</key>\n    <dict>\n        <key>Hour</key>\n        <integer>$(( 10#$hour ))</integer>\n        <key>Minute</key>\n        <integer>$(( 10#$minute ))</integer>\n    </dict>\n    <key>StandardOutPath</key>\n    <string>/tmp/$label.log</string>\n    <key>StandardErrorPath</key>\n    <string>/tmp/$label.log</string>\n</dict>\n</plist>\nEOF\n}\n\necho \"$(make_plist com.nigel.report /Users/nigel/bin/report.sh 6 15 | grep -c '<key>') keys\"\nmake_plist com.nigel.report /Users/nigel/bin/report.sh 25 0 2>&1 || true",
"deeper": "<p>On your Mac, save the generated plist to <code>~/Library/LaunchAgents/com.nigel.report.plist</code>, check it with <code>plutil -lint</code>, load it with <code>launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.nigel.report.plist</code>, and test immediately with <code>launchctl kickstart gui/$(id -u)/com.nigel.report</code>. The log file shows what happened.</p>\n<p>Generating configuration from a template with a here-doc, after validating inputs, is how many deployment scripts produce nginx configs, systemd units and Kubernetes manifests.</p>",
"terms": [
[
"cron",
"The Unix scheduler, configured with crontab."
],
[
"crontab line",
"minute hour day-of-month month day-of-week command."
],
[
"launchd",
"macOS's service and scheduling manager."
],
[
"LaunchAgent",
"A per-user launchd job defined by a plist."
]
],
"mistakes": [
"Relying on Terminal's PATH in scheduled jobs.",
"Relative paths in cron scripts.",
"No log redirection, so failures vanish."
],
"recap": [
"Cron fields: m h dom mon dow.",
"launchd plists in ~/Library/LaunchAgents.",
"Set PATH, use absolute paths, log, lock.",
"Generate configs with here-docs."
],
"qs": [
{
"q": "In the cron line 30 2 * * 0, when does the job run?",
"w": "minute hour dom month dow.",
"o": [
"02:30 every Sunday",
"30 minutes past every hour on day 2",
"Every 30 minutes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Every 15 minutes.",
"p": 1,
"c": "read -r m h _ <<< \"*/15 * * * * job.sh\"\necho \"${m#*/}\"",
"a": "15"
},
{
"q": "Why do scheduled scripts often fail to find Homebrew tools?",
"w": "Set PATH explicitly.",
"o": [
"Cron and launchd run with a minimal PATH that doesn't include /opt/homebrew/bin",
"Homebrew tools need a terminal",
"They're blocked by macOS"
],
"a": 0
},
{
"q": "What's printed?",
"w": "env -i starts with an empty environment.",
"p": 1,
"c": "env -i bash -c 'echo \"[${HOME:-}]\"'",
"a": "[]"
},
{
"q": "Which macOS scheduler runs jobs missed while the Mac was asleep?",
"w": "StartCalendarInterval catches up after wake.",
"o": [
"launchd",
"cron"
],
"a": 0
},
{
"q": "Where do per-user launchd job definitions live?",
"w": "As .plist files.",
"o": [
"~/Library/LaunchAgents",
"/etc/crontab",
"~/.launchd"
],
"a": 0
}
],
"exOut": "at 06:15 on weekdays\nat 22:00 every day\nevery 10 minutes\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<plist version=\"1.0\"><dict>\n<key>Label</key><string>com.nigel.report</string>\n<key>StartCalendarInterval</key><dict><key>Hour</key><integer>6</integer><key>Minute</key><integer>15</integer></dict>\nin a cron-like environment, brew is not on PATH"
},
{
"t": "Level project: a parallel order-batch processor",
"m": 45,
"project": true,
"b": "<p>The end-of-day batch job from the C++, Go and Rust courses: price 10,000 orders in parallel and prove the result matches a sequential run. Requirements:</p>\n<ul><li>Orders are generated deterministically: order <code>i</code> (0–9999) has <code>items = 1 + i % 5</code>, <code>unit = 199 + (i * 73) % 1800</code> cents and <code>zone = i % 4</code>.</li><li>Price: subtotal = items × unit; 10% off (half up) if the subtotal is at least $50.00; 7.25% tax (half up); plus <code>zone × 150</code>.</li><li>A worker is an awk program that prices a range of order numbers and prints partial stats: <code>count revenue z0 z1 z2 z3 max</code>.</li><li>Run 8 workers in the background over 8 chunks (1250 orders each), each writing its own file in a <code>mktemp -d</code> directory cleaned by <code>trap</code>; <code>wait</code> on each PID and fail if any worker fails.</li><li>Merge the partial stats with awk (sum counts and revenues, max of maxima), compare with one sequential worker over all orders, and print.</li></ul>\n<pre><code>orders 10000\nrevenue $358982.40\nzone 0 $84018.47\nzone 1 $87997.47\nzone 2 $91461.22\nzone 3 $95505.24\nlargest order $100.35\nparallel matches sequential: yes</code></pre>",
"ex": "#!/usr/bin/env bash\nset -euo pipefail\n\nawk 'BEGIN {\n    for (i = 0; i < 3; i++) {\n        items = 1 + i % 5; unit = 199 + (i * 73) % 1800; zone = i % 4\n        sub_total = items * unit\n        if (sub_total >= 5000) sub_total -= int((sub_total * 10 + 50) / 100)\n        tax = int((sub_total * 725 + 5000) / 10000)\n        print i, items, unit, zone, sub_total + tax + zone * 150\n    }\n}'",
"task": "<p>Implement the batch processor.</p>",
"st": "#!/usr/bin/env bash\nset -euo pipefail\n\nreadonly ORDERS=10000\nreadonly WORKERS=8",
"ck": "assert(/mktemp -d/.test(code) && /trap/.test(code), \"Use a temp directory cleaned up by trap.\");\nassert(/&\\s*$/m.test(code) && /wait\\s+\"\\$/.test(code), \"Run workers in the background and wait on each PID.\");\nassert(/awk/.test(code), \"Price orders with awk workers.\");\nassert(out.trim() === \"orders 10000\\nrevenue $358982.40\\nzone 0 $84018.47\\nzone 1 $87997.47\\nzone 2 $91461.22\\nzone 3 $95505.24\\nlargest order $100.35\\nparallel matches sequential: yes\", \"Check the output line by line.\");",
"h": "worker() { awk -v lo=\"$1\" -v hi=\"$2\" 'BEGIN { for (i = lo; i < hi; i++) { ...; n++; rev += p; z[i % 4] += p; if (p > max) max = p } print n, rev, z[0] + 0, z[1] + 0, z[2] + 0, z[3] + 0, max }'; }",
"s": "#!/usr/bin/env bash\nset -euo pipefail\n\nreadonly ORDERS=10000\nreadonly WORKERS=8\n\nwork=$(mktemp -d)\ntrap 'rm -rf \"$work\"' EXIT\n\nworker() {\n    awk -v lo=\"$1\" -v hi=\"$2\" 'BEGIN {\n        for (i = lo; i < hi; i++) {\n            items = 1 + i % 5\n            unit = 199 + (i * 73) % 1800\n            zone = i % 4\n            s = items * unit\n            if (s >= 5000) s -= int((s * 10 + 50) / 100)\n            p = s + int((s * 725 + 5000) / 10000) + zone * 150\n            n++\n            rev += p\n            z[zone] += p\n            if (p > max) max = p\n        }\n        print n + 0, rev + 0, z[0] + 0, z[1] + 0, z[2] + 0, z[3] + 0, max + 0\n    }'\n}\n\nmerge() {\n    awk '{ n += $1; rev += $2; for (k = 0; k < 4; k++) z[k] += $(k + 3); if ($7 > max) max = $7 }\n         END { print n, rev, z[0], z[1], z[2], z[3], max }'\n}\n\nmoney() {\n    printf '$%d.%02d' $(( $1 / 100 )) $(( $1 % 100 ))\n}\n\nchunk=$(( ORDERS / WORKERS ))\npids=()\nfor (( w = 0; w < WORKERS; w++ )); do\n    lo=$(( w * chunk ))\n    hi=$(( w == WORKERS - 1 ? ORDERS : lo + chunk ))\n    worker \"$lo\" \"$hi\" > \"$work/part-$w\" &\n    pids+=(\"$!\")\ndone\nfor pid in \"${pids[@]}\"; do\n    wait \"$pid\" || { echo \"a worker failed\" >&2; exit 1; }\ndone\n\nparallel=$(cat \"$work\"/part-* | merge)\nsequential=$(worker 0 \"$ORDERS\" | merge)\nread -r n rev z0 z1 z2 z3 max <<< \"$parallel\"\necho \"orders $n\"\necho \"revenue $(money \"$rev\")\"\nzones=(\"$z0\" \"$z1\" \"$z2\" \"$z3\")\nfor k in 0 1 2 3; do\n    echo \"zone $k $(money \"${zones[$k]}\")\"\ndone\necho \"largest order $(money \"$max\")\"\n[[ $parallel == \"$sequential\" ]] && same=yes || same=no\necho \"parallel matches sequential: $same\"",
"deeper": "<p>Four languages with real threads (C++, Go, Rust) and now bash with processes: same 10,000 orders, same $358,982.40. The shell version uses process-level parallelism, which needs no locks at all because workers share nothing: each gets a range, writes its own file, and the merge happens after <code>wait</code>. That's the design that scales from one laptop to a cluster.</p>\n<p>The largest revenue here, 35,898,240 cents, is far below 2<sup>53</sup>, so awk's floating-point numbers hold it exactly. Printing with <code>print</code> is safe for integers this size; very large values would need <code>printf \"%d\"</code> or splitting.</p>",
"terms": [
[
"batch job",
"A program that processes a large set of records in one run."
],
[
"shared-nothing parallelism",
"Workers that don't share state, merged afterwards."
],
[
"partial stats",
"A worker's subtotal, combined in the merge."
]
],
"mistakes": [
"Workers appending to one shared file.",
"Not checking each worker's status.",
"Merging maxima by summing them."
],
"recap": [
"Chunk the range; one awk worker per chunk.",
"& and wait \"$pid\" per worker.",
"Merge sums and maxima.",
"Verify against a sequential run."
],
"mac": "<p>On your Mac, time it: <code>time bash main.sh</code> with <code>WORKERS=1</code> and with <code>WORKERS=$(sysctl -n hw.ncpu)</code>, and raise <code>ORDERS</code> to 2,000,000 to see the speed-up from using every core.</p>",
"qs": [
{
"q": "How many orders does each of the 8 workers price?",
"w": "10000 / 8.",
"a": "1250"
},
{
"q": "Why don't the workers need locks?",
"w": "Shared-nothing.",
"o": [
"Each writes its own file and shares nothing until the merge",
"awk is thread-safe",
"bash locks files automatically"
],
"a": 0
},
{
"q": "How is the largest order merged across workers?",
"w": "max is associative too.",
"o": [
"The maximum of the workers' maxima",
"The sum of the maxima",
"The last worker's maximum"
],
"a": 0
},
{
"q": "What's the discount on a subtotal of 5500 cents, rounded half up?",
"w": "(55000 + 50) / 100.",
"a": "550"
},
{
"q": "What does wait \"$pid\" || exit 1 protect against?",
"w": "Check every status.",
"o": [
"Reporting totals when a worker crashed or failed",
"Workers finishing too fast",
"Zombie processes"
],
"a": 0
},
{
"q": "What's the zone surcharge for zone 3, in cents?",
"w": "3 × 150.",
"a": "450"
}
],
"exOut": "0 1 199 0 213\n1 2 272 1 733\n2 3 345 2 1410"
}
],
"predict": [
{
"c": "( sleep 0.2; printf a ) &\nprintf b\nwait\necho",
"o": [
"ba",
"ab"
],
"a": "ba",
"why": "The background job finishes later."
},
{
"c": "for i in 1 2 3; do ( exit $i ) & done\nwait\necho \"wait status $?\"",
"o": [
"wait status 0",
"wait status 3"
],
"a": "wait status 0",
"why": "wait with no arguments returns 0."
},
{
"c": "sleep 0.3 & p=$!\nkill -0 \"$p\" && echo running || echo gone",
"o": [
"running",
"gone"
],
"a": "running",
"why": "It's still sleeping when kill -0 checks."
},
{
"c": "x=0\nfor i in 1 2 3; do (( x += i )) & done\nwait\necho \"$x\"",
"o": [
"0",
"6"
],
"a": "0",
"why": "Each background job is a separate process."
},
{
"c": "printf '%s\\n' 3 1 2 | xargs -n 1 -P 3 sh -c 'sleep 0.$1; echo $1' _ | paste -sd' ' -",
"o": [
"1 2 3",
"3 1 2"
],
"a": "1 2 3",
"why": "Finishing order follows the sleep lengths."
},
{
"c": "echo $(( 128 + 9 ))",
"o": [
"137",
"9"
],
"a": "137",
"why": "The status of a process killed by KILL."
},
{
"c": "d=$(mktemp -d)\nmkdir \"$d/lock\" 2>/dev/null && echo got || echo busy\nrm -rf \"$d\"",
"o": [
"got",
"busy"
],
"a": "got",
"why": "The first mkdir succeeds."
},
{
"c": "f() { echo \"in $BASHPID\" > /dev/null; echo ok; }\nf & wait",
"o": [
"ok",
"Nothing"
],
"a": "ok",
"why": "The background function still prints to the terminal."
},
{
"c": "read -r m h dom mon dow _ <<< \"0 22 * * 1-5 backup.sh\"\necho \"$h:$m on $dow\"",
"o": [
"22:0 on 1-5",
"22:00 on 1-5"
],
"a": "22:0 on 1-5",
"why": "No padding without printf."
},
{
"c": "env -i X=1 bash -c 'echo \"${X}-${PATH:-nopath}\"' | cut -d- -f1",
"o": [
"1",
"An error"
],
"a": "1",
"why": "X was passed explicitly."
}
],
"bugs": [
{
"c": "#!/usr/bin/env bash\ntotal=0\nfor amount in 450 875 300; do\n    (( total += amount )) &\ndone\nwait\necho \"total $total\"",
"o": "total 1625",
"tip": "Each background job is a separate process, so its change to total is lost. Do the arithmetic in the main shell (or have jobs write results to files and merge).",
"fix": "#!/usr/bin/env bash\ntotal=0\nfor amount in 450 875 300; do\n    (( total += amount ))\ndone\necho \"total $total\""
},
{
"c": "#!/usr/bin/env bash\nwork=$(mktemp -d)\nfor z in 1 2 3; do\n    ( sleep \"0.$(( 4 - z ))\"; echo \"zone $z\" >> \"$work/all.txt\" ) &\ndone\nwait\npaste -sd' ' \"$work/all.txt\"\nrm -rf \"$work\"",
"o": "zone 1 zone 2 zone 3",
"tip": "Jobs append in the order they finish, not zone order. Write one file per job and concatenate them in order.",
"fix": "#!/usr/bin/env bash\nwork=$(mktemp -d)\nfor z in 1 2 3; do\n    ( sleep \"0.$(( 4 - z ))\"; echo \"zone $z\" > \"$work/part-$z\" ) &\ndone\nwait\ncat \"$work\"/part-1 \"$work\"/part-2 \"$work\"/part-3 | paste -sd' ' -\nrm -rf \"$work\""
},
{
"c": "#!/usr/bin/env bash\n( exit 5 ) &\nwait\necho \"worker status $?\"",
"o": "worker status 5",
"tip": "wait with no arguments always returns 0. Wait on the PID to get the job's status.",
"fix": "#!/usr/bin/env bash\n( exit 5 ) &\npid=$!\nwait \"$pid\"\necho \"worker status $?\""
},
{
"c": "#!/usr/bin/env bash\nparts=$'3 100\\n5 80'\necho \"$parts\" | awk '{ n += $1; max += $2 } END { print n \" orders, largest \" max }'",
"o": "8 orders, largest 100",
"tip": "Counts merge by summing, but maxima must merge by taking the maximum.",
"fix": "#!/usr/bin/env bash\nparts=$'3 100\\n5 80'\necho \"$parts\" | awk '{ n += $1; if ($2 > max) max = $2 } END { print n \" orders, largest \" max }'"
},
{
"c": "#!/usr/bin/env bash\nmsg=\"old price\"\n( sleep 0.1; echo \"$msg\" ) &\nmsg=\"new price\"\nwait",
"o": "new price",
"tip": "The background job got a copy of the variables when it started, so it never sees the later change. Set msg before starting the job (or pass it via a file).",
"fix": "#!/usr/bin/env bash\nmsg=\"new price\"\n( sleep 0.1; echo \"$msg\" ) &\nwait"
},
{
"c": "#!/usr/bin/env bash\nd=$(mktemp -d)\necho 0 > \"$d/n\"\ninc() { n=$(< \"$d/n\"); sleep 0.05; echo $(( n + 1 )) > \"$d/n\"; }\nfor i in 1 2 3 4 5; do inc & done\nwait\necho \"count $(< \"$d/n\")\"\nrm -rf \"$d\"",
"o": "count 5",
"tip": "Five jobs read 0 at nearly the same time and each writes 1: lost updates. Lock the read-modify-write.",
"fix": "#!/usr/bin/env bash\nd=$(mktemp -d)\necho 0 > \"$d/n\"\ninc() {\n    until mkdir \"$d/lock\" 2>/dev/null; do sleep 0.01; done\n    n=$(< \"$d/n\"); sleep 0.05; echo $(( n + 1 )) > \"$d/n\"\n    rmdir \"$d/lock\"\n}\nfor i in 1 2 3 4 5; do inc & done\nwait\necho \"count $(< \"$d/n\")\"\nrm -rf \"$d\""
},
{
"c": "#!/usr/bin/env bash\nrun() { \"$@\" & local pid=$!; ( sleep 0.3; kill \"$pid\" 2>/dev/null ) & wait; }\nrun false\necho \"status $?\"",
"o": "status 1",
"tip": "A plain wait waits for the watchdog too and always returns 0, losing the job's status. Wait on the job's PID, then stop the watchdog.",
"fix": "#!/usr/bin/env bash\nrun() {\n    \"$@\" & local pid=$!\n    ( sleep 0.3; kill \"$pid\" 2>/dev/null ) & local watchdog=$!\n    wait \"$pid\"; local status=$?\n    kill \"$watchdog\" 2>/dev/null; wait \"$watchdog\" 2>/dev/null\n    return \"$status\"\n}\nrun false\necho \"status $?\""
},
{
"c": "#!/usr/bin/env bash\nhour=24\nprintf '%d * * * * report.sh\\n' 0 | sed \"s/^0 \\*/0 $hour/\"",
"o": "error: hour must be 0-23",
"tip": "The cron line is generated without validating the hour, producing an invalid schedule. Validate first.",
"fix": "#!/usr/bin/env bash\nhour=24\nif (( hour < 0 || hour > 23 )); then\n    echo \"error: hour must be 0-23\"\nelse\n    printf '0 %d * * * report.sh\\n' \"$hour\"\nfi"
}
]
});
