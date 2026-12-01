/* Rust course settings: runs on the Mac (outputs verified with the real Rust compiler, edition 2021, debug build), error explanations, keys, Mac setup. */
window.COURSE = {
  file: "main.rs",
  fixedFile: "main.rs",
  runCmd: "rustc --edition 2021 -o main main.rs && ./main",
  noInput: true,
  keys: ["⇥", "⇤", "{", "}", "(", ")", "[", "]", ";", "=", "<", ">", '"', "'", "&", "*", "::", "->", "=>", "!", ".", ",", "+", "-", "/", "|", "?", ":", "_"],
  playground: "fn main() {\n    let names = [\"Ada\", \"Grace\", \"Graydon\"];\n    for name in names {\n        println!(\"Hello, {name}!\");\n    }\n}",
  playNote: "A scratchpad for Rust you'll compile on your Mac. Your code is saved on this device and synced. Copy it into main.rs and run the command shown.",
  playFoot: "Rust runs on your Mac (install it from On your Mac). Every example's output in the lessons was produced by the real Rust compiler (edition 2021, debug build), and your exercises are checked against what your Mac prints.",
  exams: {mid: "Levels 0–3: Rust syntax and types, ownership and borrowing, structs, enums and pattern matching, collections, traits and generics."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>Rust on your MacBook</h1>
<p class="lede">Rust compiles to fast native code and checks memory safety at compile time. rustup installs everything you need in a couple of minutes.</p>
<div class="prose"><ol>
 <li><strong>Install the Apple tools</strong> (the linker Rust uses): in Terminal run <code>xcode-select --install</code> (skip if you did this for C or C++).</li>
 <li><strong>Install Rust.</strong> Go to <code>rustup.rs</code> and run the command it shows: <code>curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh</code>, accept the defaults, then open a new Terminal window.</li>
 <li><strong>Check it.</strong> <code>rustc --version</code> should print 1.80 or newer. Update any time with <code>rustup update</code>.</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/rust &amp;&amp; cd ~/code/rust</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code, save it as <code>main.rs</code>, then run <code>rustc --edition 2021 -o main main.rs &amp;&amp; ./main</code>. The <code>--edition 2021</code> flag matters: without it rustc uses the old 2015 rules.</li>
 <li><strong>Check your work.</strong> Copy everything the program printed, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Projects with Cargo.</strong> From Level 7 you'll use Cargo, Rust's build tool: <code>cargo new shop</code>, then <code>cargo run</code>, <code>cargo test</code> and <code>cargo clippy</code>.</li>
 <li><strong>Editor.</strong> In VS Code install the <em>rust-analyzer</em> extension. RustRover is the full JetBrains IDE.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>rustc --edition 2021 -o main main.rs</code></td><td>compile one file (debug build)</td></tr><tr><td><code>./main</code></td><td>run it</td></tr><tr><td><code>cargo run</code> / <code>cargo run --release</code></td><td>build and run a project (Level 7)</td></tr><tr><td><code>cargo test</code>, <code>cargo clippy</code>, <code>cargo fmt</code></td><td>test, lint and format (Level 7)</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Writing and running Rust needs your Mac.</div>
<div class="callout"><strong>Debug versus release</strong>The lesson outputs come from debug builds, where integer overflow stops the program with a clear panic. Release builds (<code>-O</code> or <code>cargo run --release</code>) wrap around silently instead, so a lesson about overflow can print differently there.</div></div>`,
};
