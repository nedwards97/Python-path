/* C course settings: runs on the Mac (outputs verified with GCC, -std=c17), error explanations, keys, Mac setup. */
window.COURSE = {
  file: "main.c",
  fixedFile: "main.c",
  runCmd: "cc -std=c17 -Wall -Wextra -o main main.c && ./main",
  noInput: true,
  keys: ["⇥", "⇤", "{", "}", "(", ")", "[", "]", ";", "=", "<", ">", '"', "'", "*", "&", "#", "%", "\\", ".", ",", "+", "-", "/", "!", "|", "?", ":", "->"],
  playground: "#include <stdio.h>\n\nint main(void) {\n    const char *names[] = {\"Ada\", \"Grace\", \"Linus\"};\n    for (int i = 0; i < 3; i++) {\n        printf(\"Hello, %s!\\n\", names[i]);\n    }\n    return 0;\n}",
  playNote: "A scratchpad for C you'll compile on your Mac. Your code is saved on this device and synced. Copy it into main.c and run the command shown.",
  playFoot: "C runs on your Mac (with Apple's command line tools from On your Mac). Every example's output in the lessons was produced by a real C compiler (GCC, C17 standard), and your exercises are checked against what your Mac prints.",
  exams: {mid: "Levels 0–3: C syntax and types, control flow, functions, arrays, pointers, strings, dynamic memory and structs."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>C on your MacBook</h1>
<p class="lede">C is compiled straight to machine code. Your Mac already has an excellent C compiler (Clang) once you install Apple's free command line tools.</p>
<div class="prose"><ol>
 <li><strong>Install the tools.</strong> In Terminal run <code>xcode-select --install</code> and click Install. (You don't need the full Xcode app.)</li>
 <li><strong>Check it.</strong> <code>cc --version</code> should print Apple clang. On a Mac, <code>gcc</code> is also Clang under another name.</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/c &amp;&amp; cd ~/code/c</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code (the copy button above each editor), save it as <code>main.c</code> in VS Code, then run <code>cc -std=c17 -Wall -Wextra -o main main.c &amp;&amp; ./main</code>. The first part compiles <code>main.c</code> into a program named <code>main</code>; <code>./main</code> runs it.</li>
 <li><strong>Check your work.</strong> Copy everything the program printed, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Catch memory bugs.</strong> From Level 3, add <code>-g -fsanitize=address,undefined</code> to the compile command: the program then stops with a clear report the moment it misuses memory.</li>
 <li><strong>Editor.</strong> In VS Code, install Microsoft's <em>C/C++</em> extension (or <em>clangd</em>) for autocomplete and error highlighting.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>cc -std=c17 -Wall -Wextra -o main main.c</code></td><td>compile with warnings on</td></tr><tr><td><code>./main</code></td><td>run the compiled program</td></tr><tr><td><code>cc -g -fsanitize=address,undefined ...</code></td><td>compile with memory and undefined-behaviour checks</td></tr><tr><td><code>lldb ./main</code></td><td>the debugger (Level 6)</td></tr><tr><td><code>make</code></td><td>build multi-file projects from a Makefile (Level 6)</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Writing and running C needs your Mac.</div>
<div class="callout"><strong>Small differences</strong>Outputs here come from GCC on Linux; Apple Clang prints the same results for everything in this course except where a lesson says otherwise (for example, the exact text of compiler warnings, or the address values that change on every run).</div></div>`,
};
