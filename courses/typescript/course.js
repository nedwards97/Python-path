/* TypeScript course settings: error explanations, editor keys, playground, Mac setup and exam descriptions. */
window.COURSE = {
  file: "main.ts",
  inputRe: "prompt\\(",
  inputLabel: "one line per prompt() call",
  keys: ["⇥", "⇤", "{", "}", "(", ")", "[", "]", "<", ">", ":", ";", "=", "|", "&", "?", '"', "'", "`", ".", ",", "!", "=>", "+", "-", "*", "/", "$"],
  playground: "// Try anything: hover over nothing, just run it and read the type errors.\ntype User = { name: string; age: number };\n\nconst users: User[] = [\n  { name: \"Ada\", age: 36 },\n  { name: \"Linus\", age: 28 },\n];\n\nfunction oldest(list: User[]): User | undefined {\n  return list.toSorted((a, b) => b.age - a.age)[0];\n}\n\nconsole.log(oldest(users)?.name);",
  playNote: "A scratchpad for experiments. Your code is type-checked in strict mode with the real TypeScript compiler, then run. Your code is saved on this device.",
  playFoot: "The first run downloads the TypeScript compiler once (about 3 MB) and keeps it for offline use. Timers run on a fast clock. Files, the network and npm packages need Node.js on your Mac.",
  exams: {mid: "Levels 0–3: type annotations and inference, object types and unions, narrowing, typed functions, generics and utility types."},
  friendly: {
    "TypeScript error": "The compiler found a type error before running anything: a value doesn't match the type the code promised. Read the message carefully: it names the types on both sides. Fix the type or the value; the code number (TS2322 and so on) can be searched online.",
    ReferenceError: "A name isn't defined at run time. Check the spelling and that it was declared before use.",
    TypeError: "A value was used in a way its type doesn't allow at run time. TypeScript usually catches these; when it doesn't, an any, a type assertion or unchecked outside data is often the cause.",
    SyntaxError: "The code couldn't be read. Usually a missing bracket, quote, comma or brace.",
    RangeError: "A number was out of range, or something repeated too many times (a loop or recursion with no end).",
    TimeoutError: "Your code never finished. Look for a loop whose condition never becomes false, or a promise that never resolves.",
    UnhandledRejection: "A promise was rejected and nothing caught it. Add try/catch around await, or .catch() to the promise.",
    Error: "Your code threw an error. The message below explains what went wrong.",
  },
  mac: `<h1>TypeScript on your MacBook</h1>
<p class="lede">In the app, your code is type-checked by the real TypeScript compiler and then run. On your Mac you'll use the same compiler from Terminal and get live type checking in VS Code as you type.</p>
<div class="prose"><ol>
 <li><strong>Install Node.js</strong> (if you did the JavaScript course you already have it): download the LTS installer from <a href="https://nodejs.org/">nodejs.org</a>. Check with <code>node --version</code>.</li>
 <li><strong>Install VS Code</strong> from <a href="https://code.visualstudio.com/">code.visualstudio.com</a>. TypeScript support is built in: red squiggles show type errors as you type, and hovering shows every type.</li>
 <li><strong>Make a project.</strong> In Terminal: <code>mkdir -p ~/code/ts-hello &amp;&amp; cd ~/code/ts-hello &amp;&amp; npm init -y &amp;&amp; npm install -D typescript</code>.</li>
 <li><strong>Create a config.</strong> <code>npx tsc --init</code> writes a <code>tsconfig.json</code> with strict mode on.</li>
 <li><strong>Write and run.</strong> Create <code>hello.ts</code> with <code>const n: number = 42; console.log(n);</code>. Recent Node versions run TypeScript files directly by stripping the types: <code>node hello.ts</code>. To type-check, run <code>npx tsc --noEmit</code>.</li>
 <li><strong>Compile to JavaScript.</strong> <code>npx tsc</code> writes <code>hello.js</code> next to your file (or into the <code>outDir</code> from tsconfig).</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>npx tsc --noEmit</code></td><td>type-check the project without writing files</td></tr><tr><td><code>npx tsc --watch</code></td><td>re-check every time you save</td></tr><tr><td><code>node file.ts</code></td><td>run a TypeScript file (types are stripped, not checked)</td></tr><tr><td><code>npm install -D @types/node</code></td><td>add type definitions for Node's built-in modules</td></tr></table>
<div class="callout blue"><strong>Running isn't checking</strong>Node (and tools like Vite and esbuild) only <em>remove</em> types; they never check them. Always run <code>tsc --noEmit</code> (or watch VS Code's Problems panel) to catch type errors. The app does both for you.</div></div>`,
};
