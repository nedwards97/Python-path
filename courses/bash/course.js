/* Bash course settings: runs on the Mac with Homebrew's bash 5 (outputs verified with GNU bash 5.2, stderr shown like Terminal, POSIX-portable tool options only). */
window.COURSE = {
  file: "main.sh",
  fixedFile: "main.sh",
  runCmd: "bash main.sh",
  noInput: true,
  keys: ["⇥", "⇤", "$", "{", "}", "(", ")", "[", "]", '"', "'", "|", "&", ";", "<", ">", "=", "#", "*", "?", "!", "-", "/", "\\", "`", "~", "%", ":"],
  playground: "#!/usr/bin/env bash\n\nnames=(Ada Grace Linus)\nfor name in \"${names[@]}\"; do\n    echo \"Hello, $name!\"\ndone\n",
  playNote: "A scratchpad for shell scripts you'll run on your Mac. Your code is saved on this device and synced. Copy it into main.sh and run the command shown.",
  playFoot: "Scripts run in Terminal on your Mac with bash 5 from Homebrew (see On your Mac). Every example's output in the lessons was produced by real bash 5, using only command options that behave the same on macOS and Linux.",
  exams: {mid: "Levels 0–3: commands, variables and quoting, arithmetic, conditions and loops, functions and arrays, text tools and pipelines, files, redirection and globbing."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>The shell on your MacBook</h1>
<p class="lede">Your Mac already has a shell: Terminal opens <strong>zsh</strong>, and macOS includes an old <strong>bash 3.2</strong> from 2007. This course teaches <strong>bash 5</strong>, the version on Linux servers, which Homebrew installs in a minute.</p>
<div class="prose"><ol>
 <li><strong>Open Terminal</strong> (Applications → Utilities, or Spotlight: "Terminal").</li>
 <li><strong>Install Homebrew</strong> if you don't have it: follow the one-line command at <code>brew.sh</code>.</li>
 <li><strong>Install bash 5.</strong> Run <code>brew install bash</code>, then open a new Terminal window.</li>
 <li><strong>Check it.</strong> <code>bash --version</code> should say version 5. If it says 3.2, run <code>which -a bash</code>: <code>/opt/homebrew/bin/bash</code> must come before <code>/bin/bash</code> (Homebrew's install message shows how to add it to your PATH).</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/bash &amp;&amp; cd ~/code/bash</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code, save it as <code>main.sh</code> (in VS Code, or with <code>pbpaste &gt; main.sh</code>), then run <code>bash main.sh</code>.</li>
 <li><strong>Check your work.</strong> Copy everything the script printed, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Lint as you go.</strong> <code>brew install shellcheck</code>, then <code>shellcheck main.sh</code> finds quoting bugs and other classic mistakes (Level 5).</li>
 <li><strong>Editor.</strong> In VS Code install the <em>ShellCheck</em> and <em>Bash IDE</em> extensions.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>bash main.sh</code></td><td>run a script with bash 5</td></tr><tr><td><code>chmod +x main.sh</code> then <code>./main.sh</code></td><td>run it as a program (uses the <code>#!</code> line)</td></tr><tr><td><code>bash -n main.sh</code></td><td>check syntax without running</td></tr><tr><td><code>bash -x main.sh</code></td><td>trace every command as it runs</td></tr><tr><td><code>shellcheck main.sh</code></td><td>lint for common bugs</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Running scripts needs your Mac.</div>
<div class="callout"><strong>macOS versus Linux tools</strong>macOS ships BSD versions of <code>sed</code>, <code>date</code>, <code>stat</code>, <code>wc</code> and friends, which differ from the GNU versions on Linux. The lessons only use options that work the same on both, and point out the differences where they matter (for example, <code>sed -i</code> and the padding <code>wc</code> adds on a Mac).</div></div>`,
};
