/* PHP course settings: runs on the Mac (outputs verified with PHP 8.3, all errors displayed), error explanations, keys, Mac setup. */
window.COURSE = {
  file: "main.php",
  fixedFile: "main.php",
  runCmd: "php main.php",
  noInput: true,
  keys: ["⇥", "⇤", "$", "{", "}", "(", ")", "[", "]", ";", "=", "=>", "->", "<", ">", '"', "'", ".", ",", "?", ":", "!", "&", "|", "+", "-", "*", "/", "::"],
  playground: "<?php\n\n$names = ['Ada', 'Grace', 'Rasmus'];\nforeach ($names as $name) {\n    echo \"Hello, $name!\\n\";\n}\n",
  playNote: "A scratchpad for PHP you'll run on your Mac. Your code is saved on this device and synced. Copy it into main.php and run the command shown.",
  playFoot: "PHP runs on your Mac (install it from On your Mac). Every example's output in the lessons was produced by real PHP 8.3 with every warning switched on, and your exercises are checked against what your Mac prints.",
  exams: {mid: "Levels 0–3: PHP syntax and types, arrays and functions, strings, regular expressions and dates, classes, interfaces, traits and enums."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>PHP on your MacBook</h1>
<p class="lede">PHP runs scripts directly, with no compile step. Homebrew installs a current version in a few minutes.</p>
<div class="prose"><ol>
 <li><strong>Install Homebrew</strong> if you don't have it: follow the one-line command at <code>brew.sh</code>.</li>
 <li><strong>Install PHP.</strong> In Terminal run <code>brew install php</code>.</li>
 <li><strong>Check it.</strong> <code>php --version</code> should print 8.3 or newer.</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/php &amp;&amp; cd ~/code/php</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code, save it as <code>main.php</code>, then run <code>php main.php</code>.</li>
 <li><strong>Check your work.</strong> Copy everything the program printed, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Web lessons.</strong> From Level 6, run PHP's built-in web server with <code>php -S localhost:8000</code> in your folder and open <code>http://localhost:8000/main.php</code> in Safari.</li>
 <li><strong>Projects.</strong> From Level 7, install Composer with <code>brew install composer</code> for packages, autoloading and PHPUnit.</li>
 <li><strong>Editor.</strong> In VS Code install the <em>PHP Intelephense</em> extension. PhpStorm is the full JetBrains IDE.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>php main.php</code></td><td>run a script</td></tr><tr><td><code>php -l main.php</code></td><td>check syntax without running</td></tr><tr><td><code>php -S localhost:8000</code></td><td>local web server (Level 6)</td></tr><tr><td><code>composer require phpunit/phpunit --dev</code></td><td>add a test framework (Level 7)</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Writing and running PHP needs your Mac.</div>
<div class="callout"><strong>Warnings</strong>Homebrew's PHP shows warnings and notices in your output. The lesson programs never trigger any; if you see "Warning:" in yours, that's PHP pointing at a real problem in the code.</div></div>`,
};
