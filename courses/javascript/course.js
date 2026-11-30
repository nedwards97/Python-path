/* JavaScript course settings: error explanations, editor keys, playground, Mac setup and exam descriptions. */
window.COURSE = {
  file: "main.js",
  inputRe: "prompt\\(",
  inputLabel: "one line per prompt() call",
  keys: ["⇥", "⇤", "{", "}", "(", ")", "[", "]", ";", ":", "=", ">", '"', "'", "`", ".", ",", "+", "-", "*", "/", "!", "&", "|", "?", "$", "<", "%"],
  playground: "// Try anything\nconst names = [\"Ada\", \"Grace\", \"Linus\"];\nfor (const name of names) {\n  console.log(`Hello, ${name}!`);\n}",
  playNote: "A scratchpad for experiments. Everything from the lessons works here except web-page code (that needs a lesson's page preview). Your code is saved on this device.",
  playFoot: "For prompt(), type answers in Program input. Timers run on a fast clock, so setTimeout(fn, 5000) finishes instantly. Files, the network and servers need Node.js on your Mac.",
  exams: {mid: "Levels 0–3: foundations, core JavaScript, problem solving and intermediate JavaScript."},
  friendly: {
    ReferenceError: "JavaScript doesn't know a name you used. Check the spelling (capitals count), that you declared it with let or const, and that it's in scope here.",
    TypeError: "A value was used in a way its type doesn't allow: calling something that isn't a function, or reading a property of undefined or null. Check what the value really is with console.log.",
    SyntaxError: "JavaScript couldn't read your code. Usually a missing bracket, quote, comma or brace. The real mistake is often just before the place it points to.",
    RangeError: "A number was out of the allowed range, or something repeated too many times (a loop or a function calling itself forever).",
    TimeoutError: "Your code never finished. Look for a loop whose condition never becomes false, or a promise that never resolves.",
    UnhandledRejection: "A promise was rejected and nothing caught it. Add try/catch around await, or .catch() to the promise.",
    Error: "Your code threw an error. The message below explains what went wrong.",
  },
  mac: `<h1>JavaScript on your MacBook</h1>
<p class="lede">Lessons run in the app. On your Mac you'll run JavaScript with <strong>Node.js</strong> (for programs and servers) and in <strong>Safari or Chrome</strong> (for web pages). Set this up once; every Mac mission builds on it.</p>
<div class="prose"><ol>
 <li><strong>Open Terminal.</strong> Press <code>⌘ Space</code>, type <code>Terminal</code>, press Enter.</li>
 <li><strong>Install Node.js.</strong> Download the <em>LTS</em> installer for macOS from <a href="https://nodejs.org/">nodejs.org</a> and run it. Then check it worked: <code>node --version</code> and <code>npm --version</code> should each print a version number.</li>
 <li><strong>Install a code editor.</strong> Get <a href="https://code.visualstudio.com/">Visual Studio Code</a>. JavaScript support is built in.</li>
 <li><strong>Make a projects folder.</strong> In Terminal: <code>mkdir -p ~/code/js</code> then <code>cd ~/code/js</code>.</li>
 <li><strong>Run your first file.</strong> Create <code>hello.js</code> containing <code>console.log("Hello from Node");</code>, then run <code>node hello.js</code>.</li>
 <li><strong>Try the browser console.</strong> In Safari, turn on <em>Settings → Advanced → Show features for web developers</em>; then <code>⌥ ⌘ C</code> opens the console on any page. In Chrome it's <code>⌥ ⌘ J</code>.</li>
</ol>
<h2>Terminal basics you'll use</h2>
<table><tr><td><code>pwd</code></td><td>which folder you're in</td></tr><tr><td><code>ls</code></td><td>list files</td></tr><tr><td><code>cd name</code> / <code>cd ..</code></td><td>go into a folder / go up one</td></tr><tr><td><code>node file.js</code></td><td>run a JavaScript file</td></tr><tr><td><code>node</code></td><td>open the interactive console (type <code>.exit</code> to leave)</td></tr><tr><td><code>npm init -y</code></td><td>start a project with a package.json</td></tr><tr><td><code>npm install name</code></td><td>add a package to the project</td></tr></table>
<div class="callout blue"><strong>One difference to know</strong>In the app, <code>prompt()</code> reads from Program input. Node has no <code>prompt()</code>; the Mac missions show you Node's <code>readline</code> instead. Everything else in Levels 0–3 runs the same in both.</div></div>`,
};
