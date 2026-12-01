/* Go course settings: runs on the Mac (outputs verified with the real Go toolchain), error explanations, keys, Mac setup. */
window.COURSE = {
  file: "main.go",
  fixedFile: "main.go",
  runCmd: "go run main.go",
  noInput: true,
  keys: ["⇥", "⇤", "{", "}", "(", ")", "[", "]", ":=", "=", "<", ">", '"', "`", "&", "*", "<-", ".", ",", "+", "-", "/", "!", "|", ":", "_", "%"],
  playground: "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnames := []string{\"Ada\", \"Grace\", \"Rob\"}\n\tfor _, name := range names {\n\t\tfmt.Printf(\"Hello, %s!\\n\", name)\n\t}\n}",
  playNote: "A scratchpad for Go you'll run on your Mac. Your code is saved on this device and synced. Copy it into main.go and run the command shown.",
  playFoot: "Go runs on your Mac (install it from On your Mac). Every example's output in the lessons was produced by the real Go toolchain, and your exercises are checked against what your Mac prints.",
  exams: {mid: "Levels 0–3: Go syntax and types, slices and maps, functions and errors, structs, methods and interfaces."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>Go on your MacBook</h1>
<p class="lede">Go compiles to a single fast native program. Installing it takes a couple of minutes.</p>
<div class="prose"><ol>
 <li><strong>Install Go.</strong> Download the macOS installer (Apple silicon: arm64) from <code>go.dev/dl</code> and run it, or with Homebrew run <code>brew install go</code>.</li>
 <li><strong>Check it.</strong> Open a new Terminal window and run <code>go version</code>; it should print go1.23 or newer.</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/go &amp;&amp; cd ~/code/go</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code, save it as <code>main.go</code>, then run <code>go run main.go</code>.</li>
 <li><strong>Check your work.</strong> Copy everything the program printed, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Projects.</strong> From Level 7, make a module with <code>go mod init example.com/shop</code> and use <code>go test</code>, <code>go vet</code> and <code>go run -race</code>.</li>
 <li><strong>Editor.</strong> In VS Code install the official <em>Go</em> extension (it installs gopls and formats on save). GoLand is the full JetBrains IDE.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>go run main.go</code></td><td>compile and run</td></tr><tr><td><code>gofmt -w main.go</code></td><td>format the file the standard way</td></tr><tr><td><code>go vet</code></td><td>find suspicious code</td></tr><tr><td><code>go test ./...</code></td><td>run tests (Level 7)</td></tr><tr><td><code>go run -race main.go</code></td><td>detect data races (Level 6)</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Writing and running Go needs your Mac.</div>
<div class="callout"><strong>Map order</strong>Go deliberately randomises the order of a range over a map, so every program in this course sorts keys before printing. Do the same in your own code whenever output order matters.</div></div>`,
};
