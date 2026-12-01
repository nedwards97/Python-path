/* C++ course settings: runs on the Mac (outputs verified with GCC, -std=c++20), error explanations, keys, Mac setup. */
window.COURSE = {
  file: "main.cpp",
  fixedFile: "main.cpp",
  runCmd: "c++ -std=c++20 -Wall -Wextra -o main main.cpp && ./main",
  noInput: true,
  keys: ["⇥", "⇤", "{", "}", "(", ")", "[", "]", ";", "=", "<", ">", '"', "'", "::", "&", "*", "#", "<<", ".", ",", "+", "-", "/", "!", "|", "?", ":", "->"],
  playground: "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> names{\"Ada\", \"Grace\", \"Bjarne\"};\n    for (const auto& name : names) {\n        std::cout << \"Hello, \" << name << \"!\\n\";\n    }\n}",
  playNote: "A scratchpad for C++ you'll compile on your Mac. Your code is saved on this device and synced. Copy it into main.cpp and run the command shown.",
  playFoot: "C++ runs on your Mac (with Apple's command line tools from On your Mac). Every example's output in the lessons was produced by a real C++ compiler (GCC, C++20 standard), and your exercises are checked against what your Mac prints.",
  exams: {mid: "Levels 0–3: C++ types and control flow, strings and vectors, functions and references, classes, RAII and operator overloading."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>C++ on your MacBook</h1>
<p class="lede">C++ compiles to native machine code. Your Mac's free command line tools include Apple Clang, a complete C++20 compiler.</p>
<div class="prose"><ol>
 <li><strong>Install the tools.</strong> In Terminal run <code>xcode-select --install</code> and click Install (skip if you already did this for C).</li>
 <li><strong>Check it.</strong> <code>c++ --version</code> should print Apple clang 15 or newer (needed for <code>std::format</code>). Run <code>softwareupdate --list</code> if it's older.</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/cpp &amp;&amp; cd ~/code/cpp</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code, save it as <code>main.cpp</code>, then run <code>c++ -std=c++20 -Wall -Wextra -o main main.cpp &amp;&amp; ./main</code>.</li>
 <li><strong>Check your work.</strong> Copy everything the program printed, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Catch bugs early.</strong> Add <code>-g -fsanitize=address,undefined</code> while learning; from Level 7, <code>-fsanitize=thread</code> for concurrency.</li>
 <li><strong>Editor.</strong> In VS Code install the <em>clangd</em> extension (or Microsoft's C/C++ extension). CLion is the most popular full C++ IDE.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>c++ -std=c++20 -Wall -Wextra -o main main.cpp</code></td><td>compile with warnings on</td></tr><tr><td><code>./main</code></td><td>run it</td></tr><tr><td><code>-O2</code></td><td>optimise (Level 7 timing)</td></tr><tr><td><code>cmake -B build &amp;&amp; cmake --build build</code></td><td>build multi-file projects (Level 7)</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Writing and running C++ needs your Mac.</div>
<div class="callout"><strong>Small differences</strong>Outputs here come from GCC 13 on Linux; Apple Clang prints the same results for everything in this course except where a lesson says otherwise (for example compiler message wording, or the order of an unordered_map).</div></div>`,
};
