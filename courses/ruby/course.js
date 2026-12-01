/* Ruby course settings: runs on the Mac (outputs verified with Ruby 3.3; programs avoid version-dependent inspect formats), error explanations, keys, Mac setup. */
window.COURSE = {
  file: "main.rb",
  fixedFile: "main.rb",
  runCmd: "ruby main.rb",
  noInput: true,
  keys: ["⇥", "⇤", "|", "{", "}", "(", ")", "[", "]", ":", "=", "=>", "->", "<", ">", '"', "'", "#", "@", ".", ",", "?", "!", "&", "+", "-", "*", "/", "%"],
  playground: "names = %w[Ada Grace Matz]\nnames.each do |name|\n  puts \"Hello, #{name}!\"\nend\n",
  playNote: "A scratchpad for Ruby you'll run on your Mac. Your code is saved on this device and synced. Copy it into main.rb and run the command shown.",
  playFoot: "Ruby runs on your Mac (install it from On your Mac). Every example's output in the lessons was produced by real Ruby, and your exercises are checked against what your Mac prints.",
  exams: {mid: "Levels 0–3: Ruby syntax and types, collections and blocks, methods, strings, regular expressions and procs, classes, modules and mixins."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>Ruby on your MacBook</h1>
<p class="lede">macOS includes an old system Ruby (2.6) that Apple keeps for its own tools. Install a current Ruby with Homebrew and use that.</p>
<div class="prose"><ol>
 <li><strong>Install Homebrew</strong> if you don't have it: follow the one-line command at <code>brew.sh</code>.</li>
 <li><strong>Install Ruby.</strong> In Terminal run <code>brew install ruby</code>. Homebrew prints a line to add to <code>~/.zshrc</code> so its Ruby comes first on your PATH (<code>/opt/homebrew/opt/ruby/bin</code>); add it and open a new Terminal window.</li>
 <li><strong>Check it.</strong> <code>ruby --version</code> should print 3.3 or newer. If it says 2.6, the PATH line is missing.</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/ruby &amp;&amp; cd ~/code/ruby</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code, save it as <code>main.rb</code>, then run <code>ruby main.rb</code>.</li>
 <li><strong>Check your work.</strong> Copy everything the program printed, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Experiment.</strong> <code>irb</code> is Ruby's interactive console: type expressions and see results immediately.</li>
 <li><strong>Projects.</strong> From Level 7, <code>bundle init</code> and <code>bundle add</code> manage gems; <code>gem install rubocop</code> adds the linter.</li>
 <li><strong>Editor.</strong> In VS Code install the <em>Ruby LSP</em> extension (Shopify). RubyMine is the full JetBrains IDE.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>ruby main.rb</code></td><td>run a program</td></tr><tr><td><code>ruby -c main.rb</code></td><td>check syntax</td></tr><tr><td><code>irb</code></td><td>interactive Ruby</td></tr><tr><td><code>ruby -w main.rb</code></td><td>run with warnings enabled</td></tr><tr><td><code>ri Array#map</code></td><td>documentation in Terminal</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Writing and running Ruby needs your Mac.</div>
<div class="callout"><strong>Ruby versions</strong>The lessons were verified with Ruby 3.3; Homebrew may give you a newer version. Programs print values explicitly rather than with <code>p</code> on hashes, because Ruby 3.4 changed how hashes are displayed (<code>{"a" =&gt; 1}</code> instead of <code>{"a"=&gt;1}</code>).</div></div>`,
};
