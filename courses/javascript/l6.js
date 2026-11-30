/* generated from course-src/javascript/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Node.js and full-stack JavaScript",
"blurb": "JavaScript on the server: Node.js, files, command-line tools, HTTP servers, Express-style middleware, REST APIs, databases, authentication, testing with mocks, how front-end frameworks work, and deployment.",
"lessons": [
{
"t": "Node.js: JavaScript outside the browser",
"m": 16,
"b": "<p><strong>Node.js</strong> (2009, Ryan Dahl) took Chrome's V8 engine out of the browser and gave it access to files, networks and processes. Now the same language runs the front end, the server, command-line tools, build tools and even desktop apps (VS Code is built with Electron, which embeds Node).</p>\n<p>What's different from the browser:</p>\n<ul><li>No <code>document</code> or <code>window</code>. Instead: <code>process</code> (arguments, environment, exit), <code>globalThis</code>, and built-in modules like <code>node:fs</code>, <code>node:path</code>, <code>node:http</code>, <code>node:crypto</code>.</li><li><strong>Modules</strong> are how files share code. Modern Node uses ES modules (<code>import</code>/<code>export</code>) when <code>package.json</code> has <code>\"type\": \"module\"</code> or files end in <code>.mjs</code>. Older code uses CommonJS (<code>require</code>, <code>module.exports</code>).</li><li>Same event loop and promises, so everything you learned in Level 5 applies; most I/O APIs come in promise form.</li></ul>\n<pre><code>// greet.js           run with:  node greet.js Ada --loud\nimport { argv } from \"node:process\";\nconst [name = \"world\", ...flags] = argv.slice(2);   // argv[0] is node, argv[1] is the script\nconst msg = `Hello, ${name}!`;\nconsole.log(flags.includes(\"--loud\") ? msg.toUpperCase() : msg);</code></pre>\n<p>Command-line arguments arrive as an array of strings. Tools parse them into <em>positional</em> arguments and <em>flags</em> (<code>--port 3000</code>, <code>--verbose</code>, <code>--name=Ada</code>). Node 18+ includes <code>util.parseArgs</code>; you'll write your own to see how it works. (Lessons in this app run in the browser, so they pass <code>argv</code> arrays in directly.)</p>",
"ex": "function describe(argv) {\n  const [node, script, ...rest] = argv;\n  return `script=${script.split(\"/\").pop()} args=${JSON.stringify(rest)}`;\n}\nconsole.log(describe([\"/usr/local/bin/node\", \"/Users/nigel/tools/greet.js\", \"Ada\", \"--loud\"]));\nconsole.log(describe([\"node\", \"server.js\"]));\nconst env = { PORT: \"8080\", NODE_ENV: \"production\" };\nconst port = Number(env.PORT ?? 3000);\nconsole.log(`listening on ${port} in ${env.NODE_ENV} mode`, typeof port);",
"task": "<p>Write <code>parseArgs(args)</code> for an array of arguments (without node and the script). Return <code>{ _: [...positional], ...flags }</code>: <code>--name=Ada</code> sets <code>name: \"Ada\"</code>; <code>--port 3000</code> sets <code>port: \"3000\"</code> (the next argument, if it doesn't start with <code>--</code>); a flag with no value, like <code>--verbose</code>, is <code>true</code>; anything else is positional.</p>",
"st": "function parseArgs(args) {\n}",
"ck": "assert(typeof parseArgs === \"function\", \"Keep the function name parseArgs.\");\nconst r1 = parseArgs([\"build\", \"--out=dist\", \"src/app.js\", \"--minify\"]);\nassert(eq(r1, { _: [\"build\", \"src/app.js\"], out: \"dist\", minify: true }) || (eq(r1._, [\"build\", \"src/app.js\"]) && r1.out === \"dist\" && r1.minify === true), \"parseArgs([\\\"build\\\", \\\"--out=dist\\\", \\\"src/app.js\\\", \\\"--minify\\\"]) → { _: [\\\"build\\\", \\\"src/app.js\\\"], out: \\\"dist\\\", minify: true }. Got \" + JSON.stringify(r1));\nconst r2 = parseArgs([\"--port\", \"3000\", \"--verbose\"]);\nassert(r2.port === \"3000\" && r2.verbose === true && eq(r2._, []), \"--port 3000 --verbose → port \\\"3000\\\", verbose true. Got \" + JSON.stringify(r2));\nconst r3 = parseArgs([\"--a\", \"--b\", \"x\"]);\nassert(r3.a === true && r3.b === \"x\", \"A flag followed by another flag has no value: --a --b x → a: true, b: \\\"x\\\".\");\nassert(eq(parseArgs([]), { _: [] }), \"No arguments → { _: [] }.\");",
"h": "Loop with an index: if arg starts with \"--\", strip it; if it contains \"=\", split once; else if the next arg exists and doesn't start with \"--\", use it and i++; else true. Otherwise push to _.",
"s": "function parseArgs(args) {\n  const result = { _: [] };\n  for (let i = 0; i < args.length; i++) {\n    const arg = args[i];\n    if (!arg.startsWith(\"--\")) { result._.push(arg); continue; }\n    const body = arg.slice(2);\n    const eqAt = body.indexOf(\"=\");\n    if (eqAt >= 0) result[body.slice(0, eqAt)] = body.slice(eqAt + 1);\n    else if (i + 1 < args.length && !args[i + 1].startsWith(\"--\")) result[body] = args[++i];\n    else result[body] = true;\n  }\n  return result;\n}",
"deeper": "<p>Node's non-blocking I/O model came from a bet: most servers spend their time <em>waiting</em> (for databases, disks, networks), so one thread juggling thousands of waiting connections with an event loop beats one thread per connection. The waiting is done by <strong>libuv</strong>, a C library with a thread pool for file operations and OS facilities like epoll/kqueue for sockets.</p>\n<p>The flip side: CPU-heavy work (image resizing, big JSON parsing) blocks every request on that process. Move it to <code>worker_threads</code>, a queue and separate workers, or another service.</p>\n<p>Alternatives exist: <strong>Deno</strong> (by Node's creator: secure by default, TypeScript built in) and <strong>Bun</strong> (focused on speed, with a bundler, test runner and package manager in one). Both run most npm packages. Node remains the most deployed.</p>",
"terms": [
[
"Node.js",
"A JavaScript runtime for servers and tools, built on V8."
],
[
"process.argv",
"The command-line arguments array."
],
[
"process.env",
"Environment variables, always strings."
],
[
"ES modules",
"import/export: the standard module system."
],
[
"CommonJS",
"Node's older require/module.exports module system."
],
[
"libuv",
"The C library behind Node's event loop and async I/O."
]
],
"mistakes": [
"Using document or window in Node code.",
"Forgetting that argv values and environment variables are strings.",
"Mixing require and import in the same file without knowing which module system you're in."
],
"recap": [
"Node runs JavaScript with access to files, networks and processes.",
"process.argv and process.env carry input; both are strings.",
"ES modules (import/export) are the modern standard.",
"One thread + event loop: great for I/O, bad for heavy CPU work."
],
"mac": "<p>Create <code>greet.mjs</code> with the code from the lesson and run <code>node greet.mjs Nigel --loud</code>. Then try Node's own parser: <code>import { parseArgs } from \"node:util\"</code> with <code>{ options: { loud: { type: \"boolean\" } }, allowPositionals: true }</code>. Run <code>node --watch greet.mjs</code> to rerun automatically on save.</p>",
"qs": [
{
"q": "What are argv[0] and argv[1] in Node?",
"w": "User arguments start at argv[2].",
"o": [
"The node executable and the script path",
"The first two user arguments",
"The script and the first argument"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Environment variables are strings; convert with Number().",
"p": 1,
"c": "const env = { PORT: \"3000\" };\nconsole.log(typeof env.PORT, env.PORT + 1);",
"a": "string 30001"
},
{
"q": "What does this print?",
"w": "Skip the first two with empty destructuring slots.",
"p": 1,
"c": "const argv = [\"node\", \"app.js\", \"add\", \"milk\"];\nconst [, , command, ...items] = argv;\nconsole.log(command, items.length);",
"a": "add 1"
},
{
"q": "Which keyword loads an ES module?",
"w": "CommonJS uses require.",
"a": "import"
},
{
"q": "Which global object exists in Node but not in the browser?",
"w": "process holds argv, env, exit and more.",
"o": [
"process",
"document",
"window"
],
"a": 0
},
{
"q": "Which C library powers Node's event loop and async I/O?",
"w": "It uses a thread pool for file operations.",
"a": "libuv"
}
]
},
{
"t": "Files and paths",
"m": 16,
"b": "<p>Servers and tools read and write files constantly: configs, uploads, logs, data. Node's <code>node:fs/promises</code> module gives promise-based file functions:</p>\n<pre><code>import { readFile, writeFile, mkdir, readdir } from \"node:fs/promises\";\nimport path from \"node:path\";\n\nconst file = path.join(import.meta.dirname, \"data\", \"notes.json\");\nconst notes = JSON.parse(await readFile(file, \"utf8\"));\nnotes.push({ text: \"Buy chalk\" });\nawait mkdir(path.dirname(file), { recursive: true });\nawait writeFile(file, JSON.stringify(notes, null, 2));</code></pre>\n<ul><li>Pass <code>\"utf8\"</code> to get a string; otherwise you get a <code>Buffer</code> of raw bytes.</li><li>Errors carry a <strong>code</strong>: <code>ENOENT</code> (no such file), <code>EACCES</code> (permission denied), <code>EEXIST</code> (already exists). Check <code>err.code</code>, not the message.</li><li>Build paths with <code>path.join</code>/<code>path.resolve</code>, never string concatenation, so separators and <code>..</code> are handled on every OS.</li><li>Relative paths are relative to the current working directory, not the script. Use <code>import.meta.dirname</code> (Node 20.11+) for paths next to your code.</li></ul>\n<p>For big files, <strong>streams</strong> process data in chunks instead of loading it all: <code>createReadStream(file)</code> piped through transforms into a <code>createWriteStream</code>.</p>\n<p>The lessons use <code>fakeFs</code>, an in-memory stand-in with the same promise-based shape and real error codes.</p>",
"ex": "function makeFakeFs(files = {}) {\n  const notFound = (p) => Object.assign(new Error(`ENOENT: no such file or directory, open '${p}'`), { code: \"ENOENT\" });\n  return {\n    async readFile(p) { if (!(p in files)) throw notFound(p); return files[p]; },\n    async writeFile(p, text) { files[p] = String(text); },\n    async readdir(dir) { return Object.keys(files).filter((p) => p.startsWith(dir + \"/\")).map((p) => p.slice(dir.length + 1)); },\n  };\n}\nconst fs = makeFakeFs({ \"data/a.txt\": \"alpha\", \"data/b.txt\": \"beta\" });\nconsole.log(await fs.readdir(\"data\"));\nconsole.log(await fs.readFile(\"data/a.txt\", \"utf8\"));\ntry {\n  await fs.readFile(\"data/missing.txt\", \"utf8\");\n} catch (err) {\n  console.log(err.code, \"-\", err.message);\n}\nawait fs.writeFile(\"data/c.txt\", 42);\nconsole.log(await fs.readdir(\"data\"));",
"task": "<p>Write <code>loadJSON(fs, file, fallback)</code>: read and parse the file; if it doesn't exist (<code>err.code === \"ENOENT\"</code>), return <code>fallback</code>; rethrow other errors, including invalid JSON. Then write <code>saveJSON(fs, file, data)</code> that writes it pretty-printed with 2-space indentation.</p>",
"st": "function makeFakeFs(files = {}) {\n  const fail = (p, code) => Object.assign(new Error(`${code}: ${p}`), { code });\n  return {\n    files,\n    async readFile(p) { if (p.startsWith(\"/root\")) throw fail(p, \"EACCES\"); if (!(p in files)) throw fail(p, \"ENOENT\"); return files[p]; },\n    async writeFile(p, text) { files[p] = String(text); },\n  };\n}\n\nasync function loadJSON(fs, file, fallback) {\n}\n\nasync function saveJSON(fs, file, data) {\n}",
"ck": "assert(typeof loadJSON === \"function\" && typeof saveJSON === \"function\", \"Define loadJSON and saveJSON.\");\nconst disk = makeFakeFs({ \"cfg.json\": '{\"theme\":\"dark\"}', \"bad.json\": \"{oops\" });\nconst cfg = await loadJSON(disk, \"cfg.json\", {});\nassert(cfg && cfg.theme === \"dark\", \"loadJSON should parse an existing file.\");\nconst fb = await loadJSON(disk, \"missing.json\", { items: [] });\nassert(fb && Array.isArray(fb.items), \"A missing file should return the fallback.\");\nlet e1 = null; try { await loadJSON(disk, \"/root/secret.json\", {}); } catch (err) { e1 = err; }\nassert(e1 && e1.code === \"EACCES\", \"Other errors (like EACCES) must be rethrown, not hidden.\");\nlet e2 = null; try { await loadJSON(disk, \"bad.json\", {}); } catch (err) { e2 = err; }\nassert(e2 instanceof SyntaxError, \"Invalid JSON should throw (a SyntaxError), not return the fallback.\");\nawait saveJSON(disk, \"out.json\", { a: [1, 2] });\nassert(disk.files[\"out.json\"] === JSON.stringify({ a: [1, 2] }, null, 2), \"saveJSON should write JSON with 2-space indentation.\");",
"h": "let text; try { text = await fs.readFile(file, \"utf8\"); } catch (err) { if (err.code === \"ENOENT\") return fallback; throw err; } return JSON.parse(text);",
"s": "function makeFakeFs(files = {}) {\n  const fail = (p, code) => Object.assign(new Error(`${code}: ${p}`), { code });\n  return {\n    files,\n    async readFile(p) { if (p.startsWith(\"/root\")) throw fail(p, \"EACCES\"); if (!(p in files)) throw fail(p, \"ENOENT\"); return files[p]; },\n    async writeFile(p, text) { files[p] = String(text); },\n  };\n}\n\nasync function loadJSON(fs, file, fallback) {\n  let text;\n  try {\n    text = await fs.readFile(file, \"utf8\");\n  } catch (err) {\n    if (err.code === \"ENOENT\") return fallback;\n    throw err;\n  }\n  return JSON.parse(text);\n}\n\nasync function saveJSON(fs, file, data) {\n  await fs.writeFile(file, JSON.stringify(data, null, 2));\n}",
"deeper": "<p>Writing a file isn't atomic: if the process crashes halfway, you get a corrupted file. Robust programs write to a temporary file and then <code>rename</code> it over the original, because rename is atomic on the same disk. Databases exist largely to solve this (and concurrent writers) properly.</p>\n<p><strong>Path traversal</strong> is a classic vulnerability: a server that does <code>readFile(\"uploads/\" + req.query.name)</code> will happily serve <code>../../etc/passwd</code>. Resolve the full path with <code>path.resolve</code> and check it still starts with the allowed folder.</p>\n<p>The synchronous versions (<code>readFileSync</code>) block the event loop; they're fine in startup scripts and CLIs, but never inside a server's request handler.</p>",
"terms": [
[
"fs/promises",
"Node's promise-based file system API."
],
[
"ENOENT",
"The error code for \"no such file or directory\"."
],
[
"path.join",
"Combines path segments with the right separators."
],
[
"Buffer",
"Node's type for raw bytes."
],
[
"stream",
"Processing data piece by piece instead of all at once."
],
[
"path traversal",
"An attack using ../ to escape an allowed folder."
]
],
"mistakes": [
"Matching error messages instead of err.code.",
"Building paths with string concatenation.",
"Using readFileSync inside a server's request handler."
],
"recap": [
"await readFile(file, \"utf8\") and writeFile(file, text).",
"Handle ENOENT specifically; rethrow everything else.",
"Build paths with path.join; guard against ../.",
"Stream large files."
],
"mac": "<p>In a folder, create <code>notes.mjs</code> that loads <code>notes.json</code> with your <code>loadJSON</code> (using the real <code>node:fs/promises</code>), appends <code>process.argv[2]</code> as a new note with <code>new Date().toISOString()</code>, and saves it. Run it a few times and open the JSON file.</p>",
"qs": [
{
"q": "Which error code means a file doesn't exist?",
"w": "Short for \"Error NO ENTry\".",
"a": "ENOENT"
},
{
"q": "What does readFile return if you don't pass an encoding like \"utf8\"?",
"w": "Pass \"utf8\" for text.",
"o": [
"A Buffer of raw bytes",
"A string",
"An error"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Check the code, not the message.",
"p": 1,
"c": "const err = Object.assign(new Error(\"open failed\"), { code: \"EACCES\" });\nconsole.log(err.code === \"ENOENT\" ? \"missing\" : \"other: \" + err.code);",
"a": "other: EACCES"
},
{
"q": "What does this print?",
"w": "In real code, path.join handles separators and .. for you.",
"p": 1,
"c": "const parts = [\"data\", \"2026\", \"log.txt\"];\nconsole.log(parts.join(\"/\"));",
"a": "data/2026/log.txt"
},
{
"q": "What's it called when an attacker uses ../ to read files outside an allowed folder?",
"w": "Resolve and verify paths before reading.",
"a": [
"path traversal",
"directory traversal"
]
},
{
"q": "Why avoid readFileSync in a server's request handler?",
"w": "Use the promise API instead.",
"o": [
"It blocks the event loop, stalling every other request",
"It doesn't work in servers",
"It returns the wrong type"
],
"a": 0
}
]
},
{
"t": "Building command-line tools",
"m": 16,
"b": "<p>Command-line tools are the fastest way to automate your own work: rename photos, back up files, check prices, generate reports. A good CLI:</p>\n<ul><li>Has <strong>subcommands</strong> (<code>todo add</code>, <code>todo list</code>, <code>todo done 3</code>) and a <code>--help</code> that explains them.</li><li>Prints results to <strong>stdout</strong> and errors to <strong>stderr</strong> (<code>console.error</code>), so output can be piped into other tools.</li><li>Exits with code <strong>0 on success</strong> and non-zero on failure (<code>process.exitCode = 1</code>), so scripts can tell whether it worked.</li><li>Reads input from arguments, environment variables, files, or stdin; never hard-codes paths.</li></ul>\n<p>Structuring the tool as a pure <code>run(args, store)</code> function that <em>returns</em> output, with a thin wrapper that does the real printing and file access, makes it easy to test, which is exactly how you'll build one here.</p>\n<pre><code>#!/usr/bin/env node\nconst { output, code } = await run(process.argv.slice(2), store);\nconsole.log(output);\nprocess.exitCode = code;</code></pre>\n<p>The first line (a <strong>shebang</strong>) plus <code>chmod +x</code> lets you run the file directly; a <code>\"bin\"</code> entry in <code>package.json</code> makes <code>npm install -g</code> put it on your PATH.</p>",
"ex": "function run(args, store) {\n  const [cmd, ...rest] = args;\n  if (cmd === \"add\") { store.push(rest.join(\" \")); return { output: `Added #${store.length}`, code: 0 }; }\n  if (cmd === \"list\") return { output: store.map((t, i) => `${i + 1}. ${t}`).join(\"\\n\") || \"Nothing to do!\", code: 0 };\n  return { output: `Unknown command: ${cmd ?? \"(none)\"}\\nUsage: todo add <text> | todo list`, code: 1 };\n}\nconst store = [];\nfor (const args of [[\"list\"], [\"add\", \"Buy\", \"chalk\"], [\"add\", \"Leg\", \"day\"], [\"list\"], [\"fly\"]]) {\n  const { output, code } = run(args, store);\n  console.log(`$ todo ${args.join(\" \")}  (exit ${code})\\n${output}`);\n}",
"task": "<p>Extend the todo tool. Write <code>run(args, store)</code> where <code>store</code> is an array of <code>{ text, done }</code>. Support: <code>add &lt;words...&gt;</code> → <code>\"Added #N\"</code>; <code>list</code> → lines like <code>\"1. [ ] Buy chalk\"</code> / <code>\"2. [x] Leg day\"</code> (or <code>\"Nothing to do!\"</code>); <code>done &lt;n&gt;</code> → marks it done, <code>\"Completed #n\"</code>; <code>help</code> or no command → output starting <code>\"Usage:\"</code> with code 0. Errors (unknown command, missing text, a bad number) return code 1 with a helpful message.</p>",
"st": "function run(args, store) {\n  return { output: \"\", code: 0 };\n}",
"ck": "assert(typeof run === \"function\", \"Keep the function name run.\");\nconst st = [];\nlet r = run([\"add\", \"Buy\", \"chalk\"], st);\nassert(r.output === \"Added #1\" && r.code === 0 && st[0] && st[0].text === \"Buy chalk\" && st[0].done === false, \"add should store { text: \\\"Buy chalk\\\", done: false } and print \\\"Added #1\\\".\");\nrun([\"add\", \"Leg\", \"day\"], st);\nr = run([\"done\", \"2\"], st);\nassert(r.output === \"Completed #2\" && st[1].done === true, \"done 2 should mark item 2 done and print \\\"Completed #2\\\".\");\nr = run([\"list\"], st);\nassert(r.output === \"1. [ ] Buy chalk\\n2. [x] Leg day\", \"list should print \\\"1. [ ] Buy chalk\\\" and \\\"2. [x] Leg day\\\" on separate lines. Got \" + JSON.stringify(r.output));\nassert(run([\"list\"], []).output === \"Nothing to do!\", \"An empty list prints \\\"Nothing to do!\\\".\");\nassert(run([], st).output.startsWith(\"Usage:\") && run([\"help\"], st).code === 0, \"No command or help → usage text, exit code 0.\");\nfor (const bad of [[\"fly\"], [\"add\"], [\"done\", \"9\"], [\"done\", \"abc\"], [\"done\", \"0\"]]) {\n  const b = run(bad, st);\n  assert(b.code === 1 && b.output.length > 0, \"todo \" + bad.join(\" \") + \" should fail with exit code 1 and a message.\");\n}",
"h": "Use a switch on cmd. For done: const n = Number(rest[0]); if (!Number.isInteger(n) || n < 1 || n > store.length) return { output: `No task #${rest[0]}`, code: 1 };",
"s": "const USAGE = \"Usage: todo add <text> | todo list | todo done <number>\";\n\nfunction run(args, store) {\n  const [cmd, ...rest] = args;\n  switch (cmd) {\n    case undefined:\n    case \"help\":\n      return { output: USAGE, code: 0 };\n    case \"add\": {\n      const text = rest.join(\" \").trim();\n      if (!text) return { output: \"Please give the task text: todo add <text>\", code: 1 };\n      store.push({ text, done: false });\n      return { output: `Added #${store.length}`, code: 0 };\n    }\n    case \"list\":\n      if (!store.length) return { output: \"Nothing to do!\", code: 0 };\n      return { output: store.map((t, i) => `${i + 1}. [${t.done ? \"x\" : \" \"}] ${t.text}`).join(\"\\n\"), code: 0 };\n    case \"done\": {\n      const n = Number(rest[0]);\n      if (!Number.isInteger(n) || n < 1 || n > store.length) return { output: `No task #${rest[0] ?? \"\"}`, code: 1 };\n      store[n - 1].done = true;\n      return { output: `Completed #${n}`, code: 0 };\n    }\n    default:\n      return { output: `Unknown command: ${cmd}\\n${USAGE}`, code: 1 };\n  }\n}",
"deeper": "<p>The Unix philosophy: small tools that do one thing well and combine through text streams. Because your tool writes plain lines to stdout and errors to stderr, it composes: <code>todo list | grep -v \"\\[x\\]\" | wc -l</code> counts unfinished tasks.</p>\n<p>Separating <em>logic</em> (pure, testable <code>run</code>) from <em>effects</em> (printing, files, exit codes) is sometimes called \"functional core, imperative shell\". You'll see the same shape in servers (handlers return responses) and UIs (render from state).</p>\n<p>Libraries like Commander, yargs and oclif handle parsing, help text and subcommands for big CLIs; Ink renders CLIs with React components. For small tools, <code>util.parseArgs</code> is enough.</p>",
"terms": [
[
"CLI",
"Command-line interface: a program used from the terminal."
],
[
"subcommand",
"A verb after the tool name, like todo add."
],
[
"stdout / stderr",
"Standard output for results; standard error for problems."
],
[
"exit code",
"0 for success, non-zero for failure."
],
[
"shebang",
"The #! first line telling the OS which interpreter runs the file."
]
],
"mistakes": [
"Printing errors to stdout, mixing them into piped output.",
"Exiting 0 even when something failed.",
"Putting all logic in the print/exit code, making it untestable."
],
"recap": [
"Subcommands, --help, clear errors.",
"stdout for results, stderr for errors.",
"Exit code 0 = success, non-zero = failure.",
"Keep a pure core and a thin shell."
],
"mac": "<p>Turn the solution into a real tool: save it as <code>todo.mjs</code> with a shell that loads/saves <code>~/.todo.json</code> (use <code>os.homedir()</code>), prints with <code>console.log</code>/<code>console.error</code> and sets <code>process.exitCode</code>. Add <code>#!/usr/bin/env node</code>, run <code>chmod +x todo.mjs</code>, and try <code>./todo.mjs add Study chemistry</code>.</p>",
"qs": [
{
"q": "What exit code signals success?",
"w": "Anything else means failure.",
"a": "0"
},
{
"q": "Where should a CLI print error messages?",
"w": "So piped output stays clean.",
"o": [
"stderr (console.error)",
"stdout (console.log)",
"A file only"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The rest collects the remaining words.",
"p": 1,
"c": "const [cmd, ...rest] = [\"add\", \"Study\", \"chem\"];\nconsole.log(cmd, rest.join(\" \"));",
"a": "add Study chem"
},
{
"q": "What does this print?",
"w": "Number(\"abc\") is NaN.",
"p": 1,
"c": "const n = Number(\"abc\");\nconsole.log(Number.isInteger(n) ? \"ok\" : \"bad number\");",
"a": "bad number"
},
{
"q": "What's the #!/usr/bin/env node first line called?",
"w": "It tells the OS how to run the file.",
"a": [
"shebang",
"a shebang"
]
},
{
"q": "Why write a CLI's logic as a function that returns output?",
"w": "Functional core, imperative shell.",
"o": [
"It's easy to test without a terminal",
"It runs faster",
"Node requires it"
],
"a": 0
}
]
},
{
"t": "HTTP servers from scratch",
"m": 18,
"b": "<p>A web server listens for HTTP requests and sends responses. Node's built-in <code>node:http</code> does it in a few lines:</p>\n<pre><code>import http from \"node:http\";\nconst server = http.createServer((req, res) => {\n  if (req.method === \"GET\" &amp;&amp; req.url === \"/health\") {\n    res.writeHead(200, { \"Content-Type\": \"application/json\" });\n    res.end(JSON.stringify({ ok: true }));\n  } else {\n    res.writeHead(404, { \"Content-Type\": \"text/plain\" });\n    res.end(\"Not found\");\n  }\n});\nserver.listen(3000, () => console.log(\"http://localhost:3000\"));</code></pre>\n<p>Every request goes through one handler, which looks at the <strong>method</strong> and <strong>URL</strong> and decides what to do: that's <strong>routing</strong>. Real routes have parameters (<code>/users/42</code>) and query strings (<code>/search?q=tea&amp;page=2</code>); <code>new URL(req.url, \"http://localhost\")</code> parses them and <code>url.searchParams.get(\"q\")</code> reads them.</p>\n<p>A clean design: route matching turns <code>/users/:id</code> patterns into parameters, and handlers are functions that take a request description and return <code>{ status, headers, body }</code>. That's the model you'll build (and the same shape serverless platforms like Netlify Functions use).</p>",
"ex": "const url = new URL(\"/search?q=green%20tea&page=2\", \"http://localhost\");\nconsole.log(url.pathname, url.searchParams.get(\"q\"), Number(url.searchParams.get(\"page\")));\n\nfunction match(pattern, path) {\n  const p = pattern.split(\"/\"), a = path.split(\"/\");\n  if (p.length !== a.length) return null;\n  const params = {};\n  for (let i = 0; i < p.length; i++) {\n    if (p[i].startsWith(\":\")) params[p[i].slice(1)] = decodeURIComponent(a[i]);\n    else if (p[i] !== a[i]) return null;\n  }\n  return params;\n}\nconsole.log(match(\"/users/:id\", \"/users/42\"));\nconsole.log(match(\"/users/:id/posts/:postId\", \"/users/7/posts/99\"));\nconsole.log(match(\"/users/:id\", \"/teams/42\"));",
"task": "<p>Build a tiny router. <code>createRouter()</code> returns an object with <code>add(method, pattern, handler)</code> and <code>handle(req)</code>. <code>req</code> is <code>{ method, url }</code> (the url may include a query string). <code>handle</code> finds the first route whose method and pattern match, calls <code>handler({ ...req, params, query })</code> where <code>query</code> is a plain object from the query string, and returns its result. If no pattern matches, return <code>{ status: 404, body: \"Not found\" }</code>; if a pattern matches but not the method, return <code>{ status: 405, body: \"Method not allowed\" }</code>.</p>",
"st": "function createRouter() {\n  const routes = [];\n  return {\n    add(method, pattern, handler) {},\n    handle(req) {},\n  };\n}",
"ck": "assert(typeof createRouter === \"function\", \"Keep the function name createRouter.\");\nconst router = createRouter();\nrouter.add(\"GET\", \"/users/:id\", (r) => ({ status: 200, body: `user ${r.params.id}` }));\nrouter.add(\"GET\", \"/search\", (r) => ({ status: 200, body: `q=${r.query.q} page=${r.query.page}` }));\nrouter.add(\"POST\", \"/users\", () => ({ status: 201, body: \"created\" }));\nconst a = router.handle({ method: \"GET\", url: \"/users/42\" });\nassert(a && a.status === 200 && a.body === \"user 42\", \"GET /users/42 should reach the handler with params.id = \\\"42\\\". Got \" + JSON.stringify(a));\nconst b = router.handle({ method: \"GET\", url: \"/search?q=tea&page=2\" });\nassert(b && b.body === \"q=tea page=2\", \"Query strings should be parsed into req.query. Got \" + JSON.stringify(b));\nassert(router.handle({ method: \"POST\", url: \"/users\" }).status === 201, \"POST /users should match the POST route.\");\nconst c = router.handle({ method: \"GET\", url: \"/nowhere\" });\nassert(c && c.status === 404, \"An unknown path should give 404.\");\nconst d = router.handle({ method: \"DELETE\", url: \"/users/42\" });\nassert(d && d.status === 405, \"A known path with the wrong method should give 405.\");",
"h": "In handle: const u = new URL(req.url, \"http://x\"); const query = Object.fromEntries(u.searchParams); loop routes, computing params = match(route.pattern, u.pathname); track whether any pattern matched.",
"s": "function match(pattern, path) {\n  const p = pattern.split(\"/\"), a = path.split(\"/\");\n  if (p.length !== a.length) return null;\n  const params = {};\n  for (let i = 0; i < p.length; i++) {\n    if (p[i].startsWith(\":\")) params[p[i].slice(1)] = decodeURIComponent(a[i]);\n    else if (p[i] !== a[i]) return null;\n  }\n  return params;\n}\n\nfunction createRouter() {\n  const routes = [];\n  return {\n    add(method, pattern, handler) {\n      routes.push({ method, pattern, handler });\n    },\n    handle(req) {\n      const u = new URL(req.url, \"http://localhost\");\n      const query = Object.fromEntries(u.searchParams);\n      let pathMatched = false;\n      for (const route of routes) {\n        const params = match(route.pattern, u.pathname);\n        if (!params) continue;\n        pathMatched = true;\n        if (route.method === req.method) return route.handler({ ...req, params, query });\n      }\n      return pathMatched ? { status: 405, body: \"Method not allowed\" } : { status: 404, body: \"Not found\" };\n    },\n  };\n}",
"deeper": "<p>HTTP is a text protocol at heart. A request is literally lines like <code>GET /users/42 HTTP/1.1</code>, then headers (<code>Host: example.com</code>), a blank line, and an optional body. HTTP/2 and HTTP/3 encode the same meaning in binary frames for speed, but your code sees the same method, URL, headers and body.</p>\n<p>Request bodies arrive as a stream of chunks, so with raw <code>node:http</code> you collect them before parsing JSON (and must cap the size to stop memory attacks). Frameworks do this for you.</p>\n<p>Modern runtimes are converging on the web's own <code>Request</code>/<code>Response</code> classes on the server too: Deno, Bun, Cloudflare Workers and Netlify Functions all use <code>(request) =&gt; new Response(...)</code>. That's why the <code>fetch</code> skills from Level 5 transfer directly.</p>",
"terms": [
[
"server",
"A program that listens for requests and returns responses."
],
[
"routing",
"Choosing a handler based on method and path."
],
[
"route parameter",
"A variable part of a path like :id."
],
[
"query string",
"Key=value pairs after ? in a URL."
],
[
"handler",
"The function that produces a response for a request."
],
[
"405 Method Not Allowed",
"The path exists but not for this method."
]
],
"mistakes": [
"Comparing req.url directly when it might contain a query string.",
"Forgetting to set Content-Type.",
"Never sending a response, leaving the client hanging."
],
"recap": [
"A server maps (method, path) to handlers: routing.",
"Parse URLs with new URL; read searchParams.",
"Patterns like /users/:id capture params.",
"404 = no such path; 405 = wrong method."
],
"mac": "<p>Save the <code>node:http</code> example as <code>server.mjs</code>, run <code>node server.mjs</code>, and visit <code>http://localhost:3000/health</code>. Wire in your router: call <code>router.handle({ method: req.method, url: req.url })</code> and write the result with <code>res.writeHead(result.status)</code> and <code>res.end(result.body)</code>. Test with <code>curl -i localhost:3000/users/7</code>.</p>",
"qs": [
{
"q": "What does this print?",
"w": "pathname excludes the query string.",
"p": 1,
"c": "const u = new URL(\"/shop?item=tea&qty=3\", \"http://localhost\");\nconsole.log(u.pathname, u.searchParams.get(\"qty\"));",
"a": "/shop 3"
},
{
"q": "What does this print?",
"w": "Query values are always strings.",
"p": 1,
"c": "const q = Object.fromEntries(new URL(\"/x?a=1&b=two\", \"http://h\").searchParams);\nconsole.log(JSON.stringify(q));",
"a": "{\"a\":\"1\",\"b\":\"two\"}"
},
{
"q": "Which status means the path exists but not for this HTTP method?",
"w": "Method Not Allowed.",
"o": [
"405",
"404",
"400"
],
"a": 0
},
{
"q": "What's the variable part of a route like /users/:id called?",
"w": "Its value arrives in req.params.",
"a": [
"route parameter",
"parameter",
"params",
"a route parameter"
]
},
{
"q": "What's choosing a handler based on method and path called?",
"w": "Every web framework centres on it.",
"a": "routing"
},
{
"q": "In /search?q=tea, what is ?q=tea called?",
"w": "The fragment is the part after #.",
"o": [
"The query string",
"The path",
"The fragment"
],
"a": 0
}
]
},
{
"t": "Middleware and Express",
"m": 18,
"b": "<p><strong>Express</strong> is the most widely used Node web framework. Its big idea is <strong>middleware</strong>: functions that run in order for each request, each able to read or change the request, send a response, or pass control on with <code>next()</code>.</p>\n<pre><code>import express from \"express\";\nconst app = express();\napp.use(express.json());                     // parse JSON bodies\napp.use((req, res, next) => {                // log every request\n  const start = Date.now();\n  res.on(\"finish\", () => console.log(req.method, req.url, res.statusCode, Date.now() - start + \"ms\"));\n  next();\n});\napp.get(\"/users/:id\", async (req, res) => {\n  const user = await db.findUser(req.params.id);\n  if (!user) return res.status(404).json({ error: \"Not found\" });\n  res.json(user);\n});\napp.use((err, req, res, next) => {           // error handler: 4 arguments\n  console.error(err);\n  res.status(500).json({ error: \"Something went wrong\" });\n});\napp.listen(3000);</code></pre>\n<p>Logging, JSON parsing, authentication, rate limiting, CORS and error handling are all middleware, written once and applied to many routes. The order matters: middleware runs in the order you <code>use</code> it.</p>\n<p>Other frameworks (Fastify, Hono, Koa, and full-stack ones like Next.js) use the same idea. You'll build the engine: a function that runs a list of middleware with <code>next</code>.</p>",
"ex": "function compose(middleware) {\n  return function (ctx) {\n    function dispatch(i) {\n      const fn = middleware[i];\n      if (!fn) return;\n      return fn(ctx, () => dispatch(i + 1));\n    }\n    return dispatch(0);\n  };\n}\nconst app = compose([\n  (ctx, next) => { ctx.log.push(\"logger in\"); next(); ctx.log.push(\"logger out\"); },\n  (ctx, next) => { if (!ctx.user) { ctx.status = 401; return; } next(); },\n  (ctx) => { ctx.status = 200; ctx.body = `hi ${ctx.user}`; },\n]);\nconst a = { user: \"nigel\", log: [] };\napp(a);\nconsole.log(a.status, a.body, a.log);\nconst b = { log: [] };\napp(b);\nconsole.log(b.status, b.body, b.log);",
"task": "<p>Write an async <code>compose(middleware)</code> where each middleware is <code>async (ctx, next) =&gt; ...</code> and <code>next()</code> returns a promise that resolves when all later middleware finish (the \"onion\" model, like Koa). If any middleware throws or rejects, the returned function rejects. Calling <code>next()</code> twice in one middleware must reject with an <code>Error</code> whose message is <code>next() called multiple times</code>.</p>",
"st": "function compose(middleware) {\n  return async function (ctx) {\n  };\n}",
"ck": "assert(typeof compose === \"function\", \"Keep the function name compose.\");\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst order = [];\nconst run1 = compose([\n  async (ctx, next) => { order.push(1); await next(); order.push(6); },\n  async (ctx, next) => { order.push(2); await wait(20); await next(); order.push(5); },\n  async (ctx, next) => { order.push(3); ctx.body = \"done\"; order.push(4); },\n]);\nconst ctx = {};\nawait run1(ctx);\nassert(order.join(\"\") === \"123456\" && ctx.body === \"done\", \"Middleware should run like an onion: 1 2 3 4 5 6. Got \" + order.join(\" \"));\nlet e1 = null; try { await compose([async (c, next) => next(), async () => { throw new Error(\"boom\"); }])({}); } catch (err) { e1 = err; }\nassert(e1 && e1.message === \"boom\", \"Errors from later middleware should reject the composed function.\");\nlet e2 = null; try { await compose([async (c, next) => { await next(); await next(); }])({}); } catch (err) { e2 = err; }\nassert(e2 && e2.message === \"next() called multiple times\", \"Calling next twice should reject with \\\"next() called multiple times\\\".\");\nconst caught = [];\nawait compose([async (c, next) => { try { await next(); } catch (err) { caught.push(err.message); c.status = 500; } }, async () => { throw new Error(\"db down\"); }])({});\nassert(caught[0] === \"db down\", \"An earlier middleware should be able to catch a later one's error with try/await next().\");",
"h": "let last = -1; async function dispatch(i) { if (i <= last) throw new Error(\"next() called multiple times\"); last = i; const fn = middleware[i]; if (!fn) return; await fn(ctx, () => dispatch(i + 1)); } return dispatch(0);",
"s": "function compose(middleware) {\n  return async function (ctx) {\n    let last = -1;\n    async function dispatch(i) {\n      if (i <= last) throw new Error(\"next() called multiple times\");\n      last = i;\n      const fn = middleware[i];\n      if (!fn) return;\n      await fn(ctx, () => dispatch(i + 1));\n    }\n    return dispatch(0);\n  };\n}",
"deeper": "<p>Error-handling middleware in Express is identified by having four parameters <code>(err, req, res, next)</code>. Express 5 (released 2024) finally forwards rejected promises from async handlers to it automatically; in Express 4 an async handler's error would hang the request unless you wrapped it.</p>\n<p>Middleware is an instance of the <strong>chain of responsibility</strong> design pattern. The Koa-style onion (code before and after <code>await next()</code>) makes things like timing, transactions and error boundaries natural: wrap the rest of the pipeline in a <code>try</code> or a timer.</p>\n<p>Security-focused middleware you'll use in real apps: <code>helmet</code> (security headers), <code>cors</code>, rate limiters, and body size limits. Most production incidents in small apps come from missing one of these, not from clever attacks.</p>",
"terms": [
[
"Express",
"The most widely used Node web framework."
],
[
"middleware",
"A function in the request pipeline that can act and call next()."
],
[
"next()",
"Passes control to the next middleware."
],
[
"onion model",
"Code runs before and after next(), wrapping later middleware."
],
[
"error-handling middleware",
"Express middleware with (err, req, res, next)."
]
],
"mistakes": [
"Forgetting to call next() (the request hangs) or calling it twice.",
"Registering middleware after the routes that need it.",
"Sending a response and then calling next() so another handler also responds."
],
"recap": [
"Middleware = functions run in order per request.",
"next() continues the chain; await next() wraps the rest.",
"Order matters: use() middleware before routes.",
"Put a catch-all error handler last."
],
"mac": "<p>In a new folder: <code>npm init -y</code>, <code>npm pkg set type=module</code>, <code>npm install express</code>. Build the server from the lesson with a <code>/health</code> route and a logger. Run <code>node --watch server.js</code> and hit it with <code>curl</code>. Then add <code>app.use(express.static(\"public\"))</code> to serve an HTML page.</p>",
"qs": [
{
"q": "What does this print?",
"w": "Code after next() runs once later middleware finish.",
"p": 1,
"c": "const log = [];\nconst mw = [(n) => { log.push(\"a\"); n(); log.push(\"c\"); }, (n) => log.push(\"b\")];\nconst run = (i) => mw[i] && mw[i](() => run(i + 1));\nrun(0);\nconsole.log(log.join(\"\"));",
"a": "abc"
},
{
"q": "What happens if a middleware never calls next() and never responds?",
"w": "Every path must respond or call next.",
"o": [
"The request hangs until it times out",
"Express calls next automatically",
"The server crashes"
],
"a": 0
},
{
"q": "How does Express recognise error-handling middleware?",
"w": "The arity marks it.",
"o": [
"It has four parameters (err, req, res, next)",
"It's named errorHandler",
"It's registered with app.error"
],
"a": 0
},
{
"q": "Which function passes control to the next middleware?",
"w": "Call it once.",
"a": [
"next",
"next()"
]
},
{
"q": "Does middleware order matter in Express?",
"w": "Parse bodies before routes that read them.",
"o": [
"Yes, it runs in the order it's registered",
"No, Express sorts it"
],
"a": 0
},
{
"q": "Which Express middleware parses JSON request bodies?",
"w": "app.use(express.json()).",
"a": [
"express.json()",
"express.json"
]
}
]
},
{
"t": "Designing REST APIs",
"m": 18,
"b": "<p>A well-designed API is predictable: once you know one endpoint, you can guess the rest. REST conventions:</p>\n<table><tr><th>Method</th><th>Path</th><th>Meaning</th><th>Success</th></tr>\n<tr><td>GET</td><td>/notes</td><td>List (with ?limit, ?sort, filters)</td><td>200</td></tr>\n<tr><td>POST</td><td>/notes</td><td>Create</td><td>201 + the new resource</td></tr>\n<tr><td>GET</td><td>/notes/7</td><td>Read one</td><td>200, or 404</td></tr>\n<tr><td>PATCH</td><td>/notes/7</td><td>Update some fields</td><td>200</td></tr>\n<tr><td>DELETE</td><td>/notes/7</td><td>Remove</td><td>204 (no body)</td></tr></table>\n<ul><li>URLs are <strong>nouns</strong> (resources), methods are the verbs. Avoid <code>/getNotes</code> or <code>/deleteNote?id=7</code>.</li><li><strong>Validate</strong> every input on the server; return <code>400</code> with a clear message listing what's wrong. Never trust the client, even your own front end.</li><li>Use consistent error shapes: <code>{ \"error\": \"title is required\" }</code>.</li><li>Paginate lists; version breaking changes (<code>/v2/notes</code>); document with OpenAPI.</li></ul>\n<p><code>401</code> means \"who are you?\" (not logged in); <code>403</code> means \"I know who you are, and no\"; <code>409</code> means a conflict (like a duplicate username); <code>422</code> is sometimes used for validation errors; <code>429</code> means too many requests.</p>",
"ex": "function validateNote(body) {\n  const errors = [];\n  if (typeof body?.title !== \"string\" || !body.title.trim()) errors.push(\"title is required\");\n  else if (body.title.length > 100) errors.push(\"title must be 100 characters or fewer\");\n  if (body?.tags !== undefined && !Array.isArray(body.tags)) errors.push(\"tags must be an array\");\n  return errors;\n}\nconsole.log(validateNote({ title: \"Leg day\", tags: [\"gym\"] }));\nconsole.log(validateNote({ title: \"  \" }));\nconsole.log(validateNote({ title: \"x\".repeat(101), tags: \"gym\" }));\nconsole.log(validateNote(null));",
"task": "<p>Implement <code>notesApi(store)</code>, returning a <code>handle(method, path, body)</code> function for these routes, all returning <code>{ status, body }</code>: <code>GET /notes</code> (all notes), <code>POST /notes</code> (requires a non-empty string <code>title</code>, else 400 with <code>{ error }</code>; creates <code>{ id, title }</code> with ids 1, 2, 3...; 201), <code>GET /notes/:id</code> (200 or 404 with <code>{ error }</code>), <code>PATCH /notes/:id</code> (updates title with the same validation; 200, 400 or 404), <code>DELETE /notes/:id</code> (204 with body <code>null</code>, or 404). Any other path is 404.</p>",
"st": "function notesApi(store) {\n  let nextId = 1;\n  return function handle(method, path, body) {\n    return { status: 404, body: { error: \"Not found\" } };\n  };\n}",
"ck": "assert(typeof notesApi === \"function\", \"Keep the function name notesApi.\");\nconst api = notesApi([]);\nlet r = api(\"POST\", \"/notes\", { title: \"Leg day\" });\nassert(r.status === 201 && r.body && r.body.id === 1 && r.body.title === \"Leg day\", \"POST /notes should return 201 with { id: 1, title: \\\"Leg day\\\" }. Got \" + JSON.stringify(r));\napi(\"POST\", \"/notes\", { title: \"Chem lab\" });\nr = api(\"POST\", \"/notes\", { title: \"  \" });\nassert(r.status === 400 && r.body && typeof r.body.error === \"string\", \"A blank title should give 400 with { error }.\");\nassert(api(\"POST\", \"/notes\", {}).status === 400 && api(\"POST\", \"/notes\", null).status === 400, \"Missing body or title should give 400.\");\nr = api(\"GET\", \"/notes\");\nassert(r.status === 200 && Array.isArray(r.body) && r.body.length === 2, \"GET /notes should list the 2 notes.\");\nr = api(\"GET\", \"/notes/2\");\nassert(r.status === 200 && r.body.title === \"Chem lab\", \"GET /notes/2 should return note 2.\");\nassert(api(\"GET\", \"/notes/99\").status === 404, \"GET /notes/99 should be 404.\");\nr = api(\"PATCH\", \"/notes/1\", { title: \"Leg day (heavy)\" });\nassert(r.status === 200 && r.body.title === \"Leg day (heavy)\", \"PATCH should update the title.\");\nassert(api(\"PATCH\", \"/notes/1\", { title: \"\" }).status === 400, \"PATCH validates too.\");\nassert(api(\"PATCH\", \"/notes/42\", { title: \"x\" }).status === 404, \"PATCH on a missing note is 404.\");\nr = api(\"DELETE\", \"/notes/1\");\nassert(r.status === 204 && r.body === null, \"DELETE should give 204 with body null.\");\nassert(api(\"GET\", \"/notes\").body.length === 1 && api(\"DELETE\", \"/notes/1\").status === 404, \"The note should be gone; deleting again is 404.\");\nassert(api(\"GET\", \"/users\").status === 404, \"Unknown paths are 404.\");",
"h": "const m = path.match(/^\\/notes(?:\\/(\\d+))?$/); if (!m) return 404; const id = m[1] && Number(m[1]); const note = id && store.find((n) => n.id === id); then branch on method and whether id is present.",
"s": "function notesApi(store) {\n  let nextId = 1;\n  const notFound = { status: 404, body: { error: \"Not found\" } };\n  const badTitle = (body) => typeof body?.title !== \"string\" || !body.title.trim();\n  return function handle(method, path, body) {\n    const m = path.match(/^\\/notes(?:\\/(\\d+))?$/);\n    if (!m) return notFound;\n    if (!m[1]) {\n      if (method === \"GET\") return { status: 200, body: store };\n      if (method === \"POST\") {\n        if (badTitle(body)) return { status: 400, body: { error: \"title is required\" } };\n        const note = { id: nextId++, title: body.title.trim() };\n        store.push(note);\n        return { status: 201, body: note };\n      }\n      return { status: 405, body: { error: \"Method not allowed\" } };\n    }\n    const id = Number(m[1]);\n    const index = store.findIndex((n) => n.id === id);\n    if (index < 0) return notFound;\n    if (method === \"GET\") return { status: 200, body: store[index] };\n    if (method === \"PATCH\") {\n      if (badTitle(body)) return { status: 400, body: { error: \"title is required\" } };\n      store[index].title = body.title.trim();\n      return { status: 200, body: store[index] };\n    }\n    if (method === \"DELETE\") {\n      store.splice(index, 1);\n      return { status: 204, body: null };\n    }\n    return { status: 405, body: { error: \"Method not allowed\" } };\n  };\n}",
"deeper": "<p>Roy Fielding defined REST in his 2000 PhD thesis as the architecture of the web itself: stateless requests, resources with URLs, standard methods, cacheable responses. Most \"REST APIs\" follow the spirit loosely; that's fine, consistency matters more than purity.</p>\n<p>Validation libraries (Zod, Valibot, Joi) declare the expected shape once and produce precise error messages; with TypeScript they also give you types. OpenAPI documents generated from those schemas power interactive docs and client code generators.</p>\n<p>Alternatives: <strong>GraphQL</strong> (one endpoint, client-specified queries; great for complex front ends), <strong>tRPC</strong> (typed function calls between a TypeScript client and server), and <strong>gRPC</strong> (binary, between services). REST stays the default for public APIs.</p>",
"terms": [
[
"REST",
"An API style using resource URLs and standard HTTP methods."
],
[
"resource",
"A thing the API exposes, like a note or user."
],
[
"validation",
"Checking input is the right shape before using it."
],
[
"201 Created",
"Success status for creating a resource."
],
[
"204 No Content",
"Success with no response body."
],
[
"401 vs 403",
"Not authenticated vs not allowed."
]
],
"mistakes": [
"Verbs in URLs (/createNote) instead of methods.",
"Returning 200 for every response, with errors hidden in the body.",
"Trusting client-side validation alone."
],
"recap": [
"Nouns in URLs, verbs as methods.",
"201 for creates, 204 for deletes, 404 for missing.",
"Validate every input; 400 with clear messages.",
"Consistent error shapes; paginate lists."
],
"qs": [
{
"q": "Which status code fits a successful POST that created something?",
"w": "Include the new resource in the body.",
"o": [
"201",
"200",
"204"
],
"a": 0
},
{
"q": "What does this print?",
"w": "2xx codes are successes.",
"p": 1,
"c": "const statuses = { created: 201, noContent: 204, notFound: 404, forbidden: 403 };\nconsole.log(Object.values(statuses).filter((s) => s < 300).join(\",\"));",
"a": "201,204"
},
{
"q": "A logged-in user tries to delete someone else's note. Which status?",
"w": "401 means not logged in at all.",
"o": [
"401",
"403",
"404"
],
"a": 1
},
{
"q": "Which is the RESTful way to delete note 7?",
"w": "The method carries the verb.",
"o": [
"DELETE /notes/7",
"POST /deleteNote?id=7",
"GET /notes/7/delete"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The capture group grabs the id.",
"p": 1,
"c": "const m = \"/notes/12\".match(/^\\/notes(?:\\/(\\d+))?$/);\nconsole.log(Number(m[1]) + 1);",
"a": "13"
},
{
"q": "Which status means \"too many requests\"?",
"w": "Often with a Retry-After header.",
"a": "429"
}
]
},
{
"t": "Databases from JavaScript",
"m": 18,
"b": "<p>Real apps store data in a <strong>database</strong>, which handles concurrency, crashes, indexes and queries far better than JSON files. Two big families:</p>\n<ul><li><strong>Relational (SQL)</strong>: PostgreSQL, MySQL, SQLite. Data lives in tables with defined columns; you query with SQL; relationships use foreign keys; transactions keep data consistent. The default choice for most apps.</li><li><strong>Document (NoSQL)</strong>: MongoDB, Firestore. Stores JSON-like documents; flexible shapes; scales horizontally easily.</li></ul>\n<p>From Node you talk to PostgreSQL with a driver like <code>pg</code>:</p>\n<pre><code>const { rows } = await pool.query(\n  \"SELECT id, title FROM notes WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2\",\n  [userId, 20]\n);</code></pre>\n<p>The single most important rule: <strong>never build SQL by gluing user input into strings</strong>. <code>\"... WHERE name = '\" + name + \"'\"</code> lets an attacker type <code>' OR '1'='1</code> and read every row (<strong>SQL injection</strong>). Use <strong>parameterized queries</strong>: placeholders like <code>$1</code> with values passed separately, so data can never become code.</p>\n<p>ORMs and query builders (Prisma, Drizzle, Knex) generate safe SQL and map rows to objects. (The SQL course in this app teaches the language itself.)</p>",
"ex": "function unsafe(name) {\n  return `SELECT * FROM users WHERE name = '${name}'`;\n}\nconsole.log(unsafe(\"Ada\"));\nconsole.log(unsafe(\"x' OR '1'='1\"));\n\nfunction safe(name) {\n  return { text: \"SELECT * FROM users WHERE name = $1\", values: [name] };\n}\nconsole.log(safe(\"x' OR '1'='1\"));",
"task": "<p>Write <code>buildInsert(table, row)</code> and <code>buildSelect(table, where)</code> that produce parameterized queries. <code>buildInsert(\"notes\", { title: \"Hi\", user_id: 3 })</code> → <code>{ text: \"INSERT INTO notes (title, user_id) VALUES ($1, $2) RETURNING *\", values: [\"Hi\", 3] }</code>. <code>buildSelect(\"notes\", { user_id: 3, done: false })</code> → <code>{ text: \"SELECT * FROM notes WHERE user_id = $1 AND done = $2\", values: [3, false] }</code> (no <code>WHERE</code> if <code>where</code> is empty). Table and column names can't be parameters, so throw an <code>Error</code> if any name isn't a simple identifier (<code>/^[a-z_][a-z0-9_]*$/i</code>).</p>",
"st": "const IDENT = /^[a-z_][a-z0-9_]*$/i;\n\nfunction buildInsert(table, row) {\n}\n\nfunction buildSelect(table, where = {}) {\n}",
"ck": "assert(typeof buildInsert === \"function\" && typeof buildSelect === \"function\", \"Define buildInsert and buildSelect.\");\nconst ins = buildInsert(\"notes\", { title: \"Hi\", user_id: 3 });\nassert(ins && ins.text === \"INSERT INTO notes (title, user_id) VALUES ($1, $2) RETURNING *\" && eq(ins.values, [\"Hi\", 3]), \"buildInsert gave \" + JSON.stringify(ins));\nconst sel = buildSelect(\"notes\", { user_id: 3, done: false });\nassert(sel && sel.text === \"SELECT * FROM notes WHERE user_id = $1 AND done = $2\" && eq(sel.values, [3, false]), \"buildSelect gave \" + JSON.stringify(sel));\nconst all = buildSelect(\"notes\");\nassert(all && all.text === \"SELECT * FROM notes\" && eq(all.values, []), \"No conditions → \\\"SELECT * FROM notes\\\" with values [].\");\nconst evil = buildSelect(\"users\", { name: \"x' OR '1'='1\" });\nassert(!evil.text.includes(\"OR\"), \"User data must go in values, never in the SQL text.\");\nfor (const [t, row] of [[\"notes; DROP TABLE users\", { a: 1 }], [\"notes\", { \"title) VALUES (1); --\": \"x\" }]]) {\n  let e = null; try { buildInsert(t, row); } catch (err) { e = err; }\n  assert(e instanceof Error, \"Unsafe table or column names should throw.\");\n}",
"h": "const cols = Object.keys(row); [table, ...cols].forEach(check); const placeholders = cols.map((_, i) => `$${i + 1}`).join(\", \");",
"s": "const IDENT = /^[a-z_][a-z0-9_]*$/i;\n\nfunction checkName(name) {\n  if (!IDENT.test(name)) throw new Error(`Unsafe identifier: ${name}`);\n  return name;\n}\n\nfunction buildInsert(table, row) {\n  const cols = Object.keys(row).map(checkName);\n  const placeholders = cols.map((_, i) => `$${i + 1}`).join(\", \");\n  return {\n    text: `INSERT INTO ${checkName(table)} (${cols.join(\", \")}) VALUES (${placeholders}) RETURNING *`,\n    values: Object.values(row),\n  };\n}\n\nfunction buildSelect(table, where = {}) {\n  const cols = Object.keys(where).map(checkName);\n  let text = `SELECT * FROM ${checkName(table)}`;\n  if (cols.length) text += \" WHERE \" + cols.map((c, i) => `${c} = $${i + 1}`).join(\" AND \");\n  return { text, values: Object.values(where) };\n}",
"deeper": "<p>SQL injection has topped vulnerability lists for over two decades and still appears in breaches. Parameterized queries fix it completely because the database receives the query structure and the data separately; the data is never parsed as SQL. The same principle (keep code and data separate) defeats XSS (Level 4) and command injection.</p>\n<p><strong>Transactions</strong> group statements so they all succeed or all fail (moving money between accounts). <strong>Indexes</strong> make lookups fast at the cost of slower writes. The <strong>N+1 query problem</strong> (one query for a list, then one per item) is the most common ORM performance bug; fix it with joins or batched queries.</p>\n<p>Connection pools reuse a handful of database connections across requests. Serverless functions open many short-lived connections, so hosted databases (Neon, Supabase) provide poolers or HTTP drivers. SQLite, a database in a single file, has become popular for servers too (Turso, Cloudflare D1).</p>",
"terms": [
[
"relational database",
"Tables of rows and columns queried with SQL."
],
[
"parameterized query",
"SQL with placeholders; values sent separately."
],
[
"SQL injection",
"An attack where input is executed as SQL."
],
[
"ORM",
"Object-relational mapper: maps tables to objects."
],
[
"transaction",
"Statements that succeed or fail together."
],
[
"N+1 problem",
"One query per item instead of one query for all."
]
],
"mistakes": [
"Building SQL with string concatenation or template literals.",
"Opening a new database connection per request instead of using a pool.",
"Querying inside a loop (N+1)."
],
"recap": [
"Use a real database for anything important.",
"Always parameterize: $1, $2 with values separate.",
"Identifiers can't be parameters: whitelist them.",
"Use transactions, indexes and pools."
],
"mac": "<p>Try SQLite from Node with no install: Node 22.5+ includes <code>node:sqlite</code>. <code>import { DatabaseSync } from \"node:sqlite\"; const db = new DatabaseSync(\"notes.db\"); db.exec(\"CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, title TEXT)\"); db.prepare(\"INSERT INTO notes (title) VALUES (?)\").run(\"Hello\");</code> then <code>console.log(db.prepare(\"SELECT * FROM notes\").all())</code>.</p>",
"qs": [
{
"q": "What's the fix for SQL injection?",
"w": "Data is sent separately from the SQL.",
"o": [
"Parameterized queries",
"Escaping quotes by hand",
"Using POST instead of GET"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The input became part of the SQL: injection.",
"p": 1,
"c": "const name = \"x' OR '1'='1\";\nconst sql = `SELECT * FROM users WHERE name = '${name}'`;\nconsole.log(sql.includes(\"OR '1'='1'\"));",
"a": "true"
},
{
"q": "What does this print?",
"w": "One placeholder per value.",
"p": 1,
"c": "const cols = [\"title\", \"user_id\", \"done\"];\nconsole.log(cols.map((_, i) => `$${i + 1}`).join(\", \"));",
"a": "$1, $2, $3"
},
{
"q": "What's a group of statements that succeed or fail together called?",
"w": "Like moving money between accounts.",
"a": [
"transaction",
"a transaction"
]
},
{
"q": "Which problem is one query for a list, then one more query per item?",
"w": "Fix with joins or batching.",
"a": [
"N+1",
"N+1 problem",
"the N+1 problem"
]
},
{
"q": "Can table names be passed as query parameters like $1?",
"w": "Placeholders are only for values.",
"o": [
"Yes",
"No, validate them against a whitelist instead"
],
"a": 1
}
]
},
{
"t": "Authentication and security",
"m": 20,
"b": "<p><strong>Authentication</strong> proves who someone is; <strong>authorization</strong> decides what they may do. The essentials:</p>\n<ul><li><strong>Never store passwords.</strong> Store a slow, salted hash made with <strong>bcrypt</strong>, <strong>scrypt</strong> or <strong>Argon2</strong>. A <strong>salt</strong> (random bytes per user) makes identical passwords hash differently. Fast hashes like SHA-256 alone are too quick to brute-force.</li><li>After login, the server issues a <strong>session</strong>: either a random session ID stored server-side and sent as a cookie, or a signed token (like a JWT). Cookies should be <code>HttpOnly</code> (JavaScript can't read them), <code>Secure</code> (HTTPS only) and <code>SameSite=Lax</code> (resists CSRF).</li><li>Check authorization on <em>every</em> request on the server: \"is this note's owner the current user?\"</li><li>Limit login attempts (rate limiting), use HTTPS everywhere, keep secrets in environment variables, and keep dependencies updated.</li></ul>\n<p>Most teams use a provider (Auth.js, Clerk, Supabase Auth, passkeys) rather than hand-rolling auth. Understanding the pieces still matters, both to use them correctly and to spot mistakes. (This app's sync server uses scrypt hashes, signed tokens and lockouts.)</p>\n<p>The OWASP Top 10 lists the most common web vulnerabilities; broken access control is number one.</p>",
"ex": "async function sha256(text) {\n  const bytes = await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(text));\n  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, \"0\")).join(\"\");\n}\nconsole.log((await sha256(\"hunter2\")).slice(0, 16));\nconsole.log((await sha256(\"hunter2\")).slice(0, 16));\nconsole.log((await sha256(\"salt-A:\" + \"hunter2\")).slice(0, 16));\nconsole.log((await sha256(\"salt-B:\" + \"hunter2\")).slice(0, 16));\nconsole.log(\"Same password, different salts, different hashes. Real apps use slow hashes like scrypt.\");",
"task": "<p>Write <code>createRateLimiter(limit, windowMs)</code> returning <code>allow(key)</code>: it returns <code>true</code> if <code>key</code> (like an IP address or username) has made fewer than <code>limit</code> attempts in the last <code>windowMs</code> milliseconds (use <code>Date.now()</code>), recording the attempt; otherwise <code>false</code>. Each key is tracked separately. Use a sliding window: keep timestamps and drop old ones.</p>",
"st": "function createRateLimiter(limit, windowMs) {\n  const hits = new Map();\n  return function allow(key) {\n  };\n}",
"ck": "assert(typeof createRateLimiter === \"function\", \"Keep the function name createRateLimiter.\");\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst allow = createRateLimiter(3, 1000);\nconst first = [allow(\"1.2.3.4\"), allow(\"1.2.3.4\"), allow(\"1.2.3.4\"), allow(\"1.2.3.4\")];\nassert(eq(first, [true, true, true, false]), \"The 4th attempt within the window should be refused. Got \" + JSON.stringify(first));\nassert(allow(\"5.6.7.8\") === true, \"Different keys are tracked separately.\");\nawait wait(600);\nassert(allow(\"1.2.3.4\") === false, \"Still inside the window after 600 ms: refused.\");\nawait wait(500);\nassert(allow(\"1.2.3.4\") === true, \"After the window passes, attempts are allowed again.\");\nconst two = createRateLimiter(2, 500);\ntwo(\"k\"); await wait(300); two(\"k\");\nawait wait(250);\nassert(two(\"k\") === true, \"Sliding window: only the first attempt has expired, so one more is allowed.\");\nassert(two(\"k\") === false, \"...and then the limit is hit again.\");",
"h": "const now = Date.now(); const recent = (hits.get(key) || []).filter((t) => now - t < windowMs); if (recent.length >= limit) { hits.set(key, recent); return false; } recent.push(now); hits.set(key, recent); return true;",
"s": "function createRateLimiter(limit, windowMs) {\n  const hits = new Map();\n  return function allow(key) {\n    const now = Date.now();\n    const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);\n    if (recent.length >= limit) {\n      hits.set(key, recent);\n      return false;\n    }\n    recent.push(now);\n    hits.set(key, recent);\n    return true;\n  };\n}",
"deeper": "<p>A <strong>JWT</strong> (JSON Web Token) is base64url-encoded JSON plus a signature. Anyone can read its contents; the signature only proves the server issued it. JWTs are hard to revoke before they expire, which is why many apps prefer server-side sessions or short-lived tokens with refresh tokens.</p>\n<p><strong>Passkeys</strong> (WebAuthn) replace passwords with a key pair stored on your device, unlocked with Face ID or Touch ID. Nothing secret is sent to the server, so phishing and database leaks don't expose credentials. Apple, Google and Microsoft all support them.</p>\n<p>Timing attacks: comparing secrets with <code>===</code> can leak how many leading characters matched. Node's <code>crypto.timingSafeEqual</code> compares in constant time. Small details like this are why security code deserves review and well-tested libraries.</p>",
"terms": [
[
"authentication",
"Verifying who a user is."
],
[
"authorization",
"Deciding what an authenticated user may do."
],
[
"password hash",
"A one-way transformation stored instead of the password."
],
[
"salt",
"Random data mixed in so identical passwords hash differently."
],
[
"session",
"Server-side login state identified by a cookie."
],
[
"rate limiting",
"Capping attempts per user or IP over time."
]
],
"mistakes": [
"Storing passwords in plain text or with a fast unsalted hash.",
"Checking permissions only in the front end.",
"Putting secrets in source code or browser JavaScript."
],
"recap": [
"Hash passwords with bcrypt, scrypt or Argon2 (salted, slow).",
"HttpOnly, Secure, SameSite cookies for sessions.",
"Authorize every request on the server.",
"Rate-limit logins; use HTTPS; prefer proven providers."
],
"qs": [
{
"q": "How should passwords be stored?",
"w": "Hashes can't be reversed.",
"o": [
"As slow, salted hashes (bcrypt, scrypt, Argon2)",
"Encrypted with a key on the server",
"As plain text in a protected table"
],
"a": 0
},
{
"q": "What does a salt do?",
"w": "It defeats precomputed tables.",
"o": [
"Makes identical passwords produce different hashes",
"Encrypts the password",
"Speeds up hashing"
],
"a": 0
},
{
"q": "Which cookie flag stops JavaScript from reading the cookie?",
"w": "It protects sessions from XSS theft.",
"a": "HttpOnly"
},
{
"q": "What does this print?",
"w": "Token payloads are encoded, not encrypted: anyone can read them.",
"p": 1,
"c": "const payload = btoa(JSON.stringify({ user: \"nigel\", admin: false }));\nconsole.log(JSON.parse(atob(payload)).user);",
"a": "nigel"
},
{
"q": "Authorization answers which question?",
"w": "Authentication answers \"who\".",
"o": [
"What is this user allowed to do?",
"Who is this user?",
"Is the connection encrypted?"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Only 900 and 1500 are within the last second.",
"p": 1,
"c": "const hits = [100, 400, 900, 1500];\nconst now = 1600, windowMs = 1000;\nconsole.log(hits.filter((t) => now - t < windowMs).length);",
"a": "2"
}
]
},
{
"t": "Testing with mocks and fakes",
"m": 16,
"b": "<p>Server code talks to databases, email services, payment providers and clocks. Tests shouldn't send real emails or charge real cards, so you replace those dependencies with <strong>test doubles</strong>:</p>\n<ul><li>A <strong>fake</strong> is a working lightweight version (an in-memory database).</li><li>A <strong>stub</strong> returns canned answers (\"the payment API always says OK\").</li><li>A <strong>mock</strong> or <strong>spy</strong> records how it was called so the test can check (\"the mailer was called once with ada@example.com\").</li></ul>\n<p>This works best with <strong>dependency injection</strong>: pass dependencies in, rather than importing them inside your functions.</p>\n<pre><code>export function makeSignup({ users, mailer, now = Date.now }) {\n  return async function signup(email) { ... };\n}\n// in tests\nconst mailer = { send: vi.fn() };\nconst signup = makeSignup({ users: new FakeUsers(), mailer });</code></pre>\n<p>Node has a built-in test runner (<code>node --test</code>, with <code>node:test</code> and <code>node:assert</code>); Vitest and Jest add mocking helpers like <code>vi.fn()</code>. A healthy suite is mostly fast unit tests, some integration tests (real database in a container), and a few end-to-end tests driving a real browser (Playwright).</p>",
"ex": "function spy(impl = () => undefined) {\n  const fn = (...args) => { fn.calls.push(args); return impl(...args); };\n  fn.calls = [];\n  return fn;\n}\nfunction makeWelcome({ mailer }) {\n  return (user) => mailer.send(user.email, `Welcome, ${user.name}!`);\n}\nconst send = spy(() => \"queued\");\nconst welcome = makeWelcome({ mailer: { send } });\nconsole.log(welcome({ name: \"Ada\", email: \"ada@example.com\" }));\nconsole.log(send.calls.length, send.calls[0]);",
"task": "<p>Write <code>makeSignup({ users, mailer })</code> returning an async <code>signup(email)</code> that: trims and lowercases the email; throws <code>Error(\"Invalid email\")</code> if it doesn't match <code>/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/</code>; throws <code>Error(\"Email already registered\")</code> if <code>await users.findByEmail(email)</code> returns a user; otherwise <code>await users.create({ email })</code>, sends a welcome with <code>await mailer.send(email, \"Welcome!\")</code>, and returns the created user. Then <strong>write tests</strong>: create a fake <code>users</code> store and a spy <code>mailer</code>, and use <code>console.log</code> to print <code>PASS</code> lines; your tests must print at least 3 lines containing <code>PASS</code>.</p>",
"st": "function makeSignup({ users, mailer }) {\n  return async function signup(rawEmail) {\n  };\n}\n\n// Tests: build a fake users store and a spy mailer, then print PASS lines.",
"ck": "assert(typeof makeSignup === \"function\", \"Keep the function name makeSignup.\");\nassert(lines.filter((l) => l.includes(\"PASS\")).length >= 3, \"Write tests that print at least 3 PASS lines.\");\nconst db = []; const sent = [];\nconst users = { findByEmail: async (e) => db.find((u) => u.email === e) ?? null, create: async (u) => { const user = { id: db.length + 1, ...u }; db.push(user); return user; } };\nconst mailer = { send: async (to, msg) => { sent.push([to, msg]); } };\nconst signup = makeSignup({ users, mailer });\nconst u = await signup(\"  Ada@Example.com \");\nassert(u && u.email === \"ada@example.com\" && db.length === 1, \"signup should normalise the email and create the user.\");\nassert(sent.length === 1 && sent[0][0] === \"ada@example.com\" && sent[0][1] === \"Welcome!\", \"It should send one welcome email.\");\nlet e1 = null; try { await signup(\"ADA@example.com\"); } catch (err) { e1 = err; }\nassert(e1 && e1.message === \"Email already registered\" && sent.length === 1, \"A duplicate should throw \\\"Email already registered\\\" without sending email.\");\nlet e2 = null; try { await signup(\"not-an-email\"); } catch (err) { e2 = err; }\nassert(e2 && e2.message === \"Invalid email\" && db.length === 1, \"An invalid email should throw \\\"Invalid email\\\".\");",
"h": "In tests: const sent = []; const mailer = { send: async (...a) => sent.push(a) }; await signup(\"x@y.com\"); console.log(sent.length === 1 ? \"PASS sends email\" : \"FAIL ...\");",
"s": "function makeSignup({ users, mailer }) {\n  return async function signup(rawEmail) {\n    const email = String(rawEmail).trim().toLowerCase();\n    if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)) throw new Error(\"Invalid email\");\n    if (await users.findByEmail(email)) throw new Error(\"Email already registered\");\n    const user = await users.create({ email });\n    await mailer.send(email, \"Welcome!\");\n    return user;\n  };\n}\n\n// Tests\nconst db = [];\nconst users = {\n  findByEmail: async (email) => db.find((u) => u.email === email) ?? null,\n  create: async (u) => { const user = { id: db.length + 1, ...u }; db.push(user); return user; },\n};\nconst sent = [];\nconst mailer = { send: async (...args) => { sent.push(args); } };\nconst signup = makeSignup({ users, mailer });\n\nconst check = (name, ok) => console.log(`${ok ? \"PASS\" : \"FAIL\"} ${name}`);\nconst user = await signup(\" Grace@Navy.mil \");\ncheck(\"creates a normalised user\", user.email === \"grace@navy.mil\");\ncheck(\"sends one welcome email\", sent.length === 1 && sent[0][0] === \"grace@navy.mil\");\nlet dup = null;\ntry { await signup(\"grace@navy.mil\"); } catch (err) { dup = err.message; }\ncheck(\"rejects duplicates\", dup === \"Email already registered\" && sent.length === 1);\nlet bad = null;\ntry { await signup(\"nope\"); } catch (err) { bad = err.message; }\ncheck(\"rejects invalid emails\", bad === \"Invalid email\");",
"deeper": "<p>Over-mocking is a real risk: if every collaborator is mocked, tests only check that your code calls the mocks the way you assumed, which can pass while the real system is broken. Prefer fakes for things you own (an in-memory repository) and save mocks for boundaries you don't control (email, payments). Kent C. Dodds' advice: \"The more your tests resemble the way your software is used, the more confidence they can give you.\"</p>\n<p>Time is a dependency too. Code calling <code>Date.now()</code> directly is hard to test; inject a clock or use fake timers (<code>vi.useFakeTimers()</code>), which is how this app's lessons run timers instantly.</p>\n<p>Contract tests check that your fake and the real service agree on behaviour, so fakes don't silently drift from reality.</p>",
"terms": [
[
"test double",
"Any stand-in for a real dependency in tests."
],
[
"fake",
"A simplified working implementation, like an in-memory store."
],
[
"stub",
"A double returning canned responses."
],
[
"spy / mock",
"A double that records calls for assertions."
],
[
"dependency injection",
"Passing dependencies in instead of creating them inside."
]
],
"mistakes": [
"Hard-coding imports of real services, making code untestable.",
"Mocking everything, so tests pass while the real system breaks.",
"Letting tests share state, so they pass or fail depending on order."
],
"recap": [
"Fakes, stubs and spies replace real dependencies.",
"Inject dependencies to make code testable.",
"Mock boundaries you don't own; fake what you do.",
"Inject time too, or use fake timers."
],
"qs": [
{
"q": "Which test double records how it was called?",
"w": "Then the test asserts on the calls.",
"o": [
"A spy (or mock)",
"A fake",
"A stub"
],
"a": 0
},
{
"q": "What does this print?",
"w": "A hand-made spy.",
"p": 1,
"c": "const calls = [];\nconst send = (...args) => calls.push(args);\nsend(\"a@b.com\", \"hi\");\nsend(\"c@d.com\", \"yo\");\nconsole.log(calls.length, calls[1][0]);",
"a": "2 c@d.com"
},
{
"q": "What's passing dependencies into a function instead of importing them inside called?",
"w": "It makes swapping in test doubles easy.",
"a": "dependency injection"
},
{
"q": "Which command runs Node's built-in test runner?",
"w": "With node:test and node:assert.",
"a": "node --test"
},
{
"q": "What's the risk of mocking every dependency?",
"w": "Prefer fakes for code you own.",
"o": [
"Tests can pass while the real system is broken",
"Tests become too slow",
"Mocks can't return values"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Injected time makes edge cases easy to test.",
"p": 1,
"c": "const makeClock = (t) => ({ now: () => t });\nconst isExpired = (clock, expires) => clock.now() > expires;\nconsole.log(isExpired(makeClock(500), 400), isExpired(makeClock(300), 400));",
"a": "true false"
}
]
},
{
"t": "How front-end frameworks work",
"m": 18,
"b": "<p>As UIs grow, manually updating the DOM (Level 4) gets tangled. Frameworks like <strong>React</strong>, <strong>Vue</strong>, <strong>Svelte</strong>, <strong>Angular</strong> and <strong>Solid</strong> share one idea: <strong>UI is a function of state</strong>. You describe what the screen should look like for the current data; the framework figures out the DOM changes.</p>\n<pre><code>function TaskList({ tasks, onToggle }) {\n  return (\n    &lt;ul&gt;\n      {tasks.map((t) =&gt; (\n        &lt;li key={t.id} onClick={() =&gt; onToggle(t.id)}&gt;{t.done ? \"✓ \" : \"\"}{t.text}&lt;/li&gt;\n      ))}\n    &lt;/ul&gt;\n  );\n}</code></pre>\n<ul><li><strong>Components</strong> are reusable functions taking <strong>props</strong> and returning UI. They compose like LEGO.</li><li><strong>State</strong> (<code>useState</code> in React) holds data that changes; updating it re-renders the component.</li><li><strong>JSX</strong> is syntax that compiles to function calls like <code>h(\"li\", { key }, text)</code>, producing a tree of plain objects (a <strong>virtual DOM</strong>).</li><li>The framework <strong>diffs</strong> the new tree against the old one and applies minimal DOM updates. <strong>Keys</strong> identify list items across renders.</li><li>Text is escaped automatically, which prevents XSS (unless you bypass it with <code>dangerouslySetInnerHTML</code>).</li></ul>\n<p>Meta-frameworks (Next.js, Remix/React Router, Nuxt, SvelteKit, Astro) add routing, server rendering and data loading on top.</p>",
"ex": "function h(type, props, ...children) {\n  return { type, props: props || {}, children: children.flat() };\n}\nconst TaskItem = ({ task }) => h(\"li\", { class: task.done ? \"done\" : \"\" }, task.text);\nconst TaskList = ({ tasks }) => h(\"ul\", null, tasks.map((t) => TaskItem({ task: t })));\nconst tree = TaskList({ tasks: [{ text: \"Squats\", done: true }, { text: \"Study\", done: false }] });\nconsole.log(JSON.stringify(tree));\nconsole.log(tree.children.length, tree.children[0].props.class);",
"task": "<p>Write <code>render(node)</code> that turns a virtual DOM node into an HTML string. A node is a string or number (text, which must be escaped: <code>&amp; &lt; &gt; \"</code>), <code>null</code>/<code>false</code> (renders nothing), or <code>{ type, props, children }</code>. If <code>type</code> is a function (a component), call it with <code>{ ...props, children }</code> and render the result. Otherwise output <code>&lt;type attr=\"value\"&gt;children&lt;/type&gt;</code>: attributes in props order, values escaped, skipping props that are <code>false</code>, <code>null</code>, <code>undefined</code> or functions (event handlers), with <code>true</code> rendered as just the name. The provided <code>h</code> builds nodes.</p>",
"st": "function h(type, props, ...children) {\n  return { type, props: props || {}, children: children.flat() };\n}\n\nconst escape = (s) => String(s).replace(/&/g, \"&amp;\").replace(/</g, \"&lt;\").replace(/>/g, \"&gt;\").replace(/\"/g, \"&quot;\");\n\nfunction render(node) {\n}",
"ck": "assert(typeof render === \"function\", \"Keep the function name render.\");\nassert(render(h(\"p\", null, \"Hi\")) === \"<p>Hi</p>\", \"render(h(\\\"p\\\", null, \\\"Hi\\\")) → <p>Hi</p>. Got \" + render(h(\"p\", null, \"Hi\")));\nassert(render(h(\"a\", { href: \"/x?a=1&b=2\", class: \"btn\" }, \"Go\")) === '<a href=\"/x?a=1&amp;b=2\" class=\"btn\">Go</a>', \"Attributes in order, values escaped. Got \" + render(h(\"a\", { href: \"/x?a=1&b=2\", class: \"btn\" }, \"Go\")));\nassert(render(h(\"p\", null, \"<script>alert(1)</script>\")) === \"<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>\", \"Text must be escaped.\");\nassert(render(h(\"input\", { disabled: true, hidden: false, onClick: () => {}, value: 5 })) === '<input disabled value=\"5\"></input>', \"true → bare name; skip false and functions. Got \" + render(h(\"input\", { disabled: true, hidden: false, onClick: () => {}, value: 5 })));\nconst Item = ({ label, children }) => h(\"li\", null, label, \": \", ...children);\nassert(render(h(\"ul\", null, h(Item, { label: \"Sets\" }, 3), null, false, h(Item, { label: \"Reps\" }, 8))) === \"<ul><li>Sets: 3</li><li>Reps: 8</li></ul>\", \"Components are called with props and children; null/false render nothing. Got \" + render(h(\"ul\", null, h(Item, { label: \"Sets\" }, 3), null, false, h(Item, { label: \"Reps\" }, 8))));",
"h": "if (node == null || node === false) return \"\"; if (typeof node !== \"object\") return escape(node); if (typeof node.type === \"function\") return render(node.type({ ...node.props, children: node.children })); build attrs with Object.entries(node.props).",
"s": "function h(type, props, ...children) {\n  return { type, props: props || {}, children: children.flat() };\n}\n\nconst escape = (s) => String(s).replace(/&/g, \"&amp;\").replace(/</g, \"&lt;\").replace(/>/g, \"&gt;\").replace(/\"/g, \"&quot;\");\n\nfunction render(node) {\n  if (node == null || node === false || node === true) return \"\";\n  if (typeof node !== \"object\") return escape(node);\n  if (typeof node.type === \"function\") return render(node.type({ ...node.props, children: node.children }));\n  let attrs = \"\";\n  for (const [name, value] of Object.entries(node.props)) {\n    if (value == null || value === false || typeof value === \"function\") continue;\n    attrs += value === true ? ` ${name}` : ` ${name}=\"${escape(value)}\"`;\n  }\n  return `<${node.type}${attrs}>${node.children.map(render).join(\"\")}</${node.type}>`;\n}",
"deeper": "<p>You just wrote <strong>server-side rendering</strong> (SSR): producing HTML on the server so pages appear fast and search engines can read them. The browser then <strong>hydrates</strong> the HTML, attaching event handlers so it becomes interactive. React Server Components and \"islands\" (Astro) go further, sending JavaScript only for the interactive parts.</p>\n<p>Not every framework uses a virtual DOM. Svelte compiles components into direct DOM updates; Solid and Vue's \"Vapor mode\" use <strong>signals</strong>, fine-grained reactive values that update exactly the text nodes that depend on them. A TC39 proposal aims to standardise signals in JavaScript itself.</p>\n<p>Which to learn? React has by far the most jobs and learning material; Vue and Svelte are often considered gentler. The concepts (components, props, state, effects, keys) transfer between them, which is why understanding them from scratch pays off.</p>",
"terms": [
[
"component",
"A reusable function that returns UI from props."
],
[
"props",
"Inputs passed to a component."
],
[
"state",
"Data that changes and triggers re-rendering."
],
[
"JSX",
"HTML-like syntax that compiles to function calls."
],
[
"virtual DOM",
"A tree of plain objects describing the UI."
],
[
"hydration",
"Making server-rendered HTML interactive in the browser."
]
],
"mistakes": [
"Mutating state directly instead of creating new values, so the UI doesn't update.",
"Using array indexes as keys for lists that reorder.",
"Bypassing automatic escaping with raw HTML."
],
"recap": [
"UI = f(state): describe the screen, let the framework update the DOM.",
"Components take props; state changes trigger re-renders.",
"JSX compiles to h(type, props, ...children).",
"Keys identify list items; text is escaped by default."
],
"mac": "<p>Create a React app with Vite: <code>npm create vite@latest workout-ui -- --template react</code>, then <code>npm install</code> and <code>npm run dev</code>. Build a <code>TaskList</code> component with <code>useState</code> holding tasks and a button to toggle them. Install the React Developer Tools browser extension to inspect components and state.</p>",
"qs": [
{
"q": "What's the core idea shared by React, Vue and Svelte?",
"w": "You describe the UI for the current data.",
"o": [
"UI is a function of state",
"All DOM updates are manual",
"Components must be classes"
],
"a": 0
},
{
"q": "What does JSX compile to?",
"w": "Usually React.createElement or jsx().",
"o": [
"Function calls like h(type, props, ...children)",
"HTML strings",
"CSS"
],
"a": 0
},
{
"q": "What does this print?",
"w": "A virtual DOM is just nested objects.",
"p": 1,
"c": "const h = (type, props, ...children) => ({ type, children });\nconst node = h(\"ul\", null, h(\"li\", null, \"a\"), h(\"li\", null, \"b\"));\nconsole.log(node.children.length, node.children[1].children[0]);",
"a": "2 b"
},
{
"q": "What's making server-rendered HTML interactive in the browser called?",
"w": "Event handlers are attached after load.",
"a": [
"hydration",
"hydrating"
]
},
{
"q": "What are a component's inputs called in React?",
"w": "Short for properties.",
"a": "props"
},
{
"q": "Why do list items need stable keys?",
"w": "Indexes break when items move.",
"o": [
"So the framework can match items across renders when they reorder",
"To style them",
"Browsers require them"
],
"a": 0
}
]
},
{
"t": "Configuration and deployment",
"m": 16,
"b": "<p>Code that works on your Mac has to run somewhere others can reach it. Key ideas:</p>\n<ul><li><strong>Configuration lives in environment variables</strong>, not code: <code>DATABASE_URL</code>, <code>API_KEY</code>, <code>PORT</code>. Locally they come from a <code>.env</code> file (never committed; Node 20.6+ loads it with <code>node --env-file=.env</code>); in production, from your host's dashboard. This is a core rule of the <strong>Twelve-Factor App</strong>.</li><li><strong>Validate config at startup</strong> and fail fast with a clear message, rather than crashing later at 2 a.m. when a missing key is first used.</li><li><strong>Build and deploy</strong>: front ends are built (<code>npm run build</code>) into static files served from a CDN (Netlify, Vercel, Cloudflare Pages); servers run on platforms (Render, Railway, Fly.io), as serverless functions (Netlify Functions, AWS Lambda), or in <strong>Docker containers</strong> on any cloud.</li><li><strong>CI/CD</strong>: every push runs tests; merges to main deploy automatically. Preview deploys give each pull request its own URL.</li><li>In production: <strong>logs</strong> (structured JSON), <strong>monitoring</strong> and error tracking (Sentry), health checks, and backups you've actually tested restoring.</li></ul>",
"ex": "const env = { PORT: \"8080\", NODE_ENV: \"production\", FEATURE_SYNC: \"true\", MAX_UPLOAD_MB: \"25\" };\nconst config = {\n  port: Number(env.PORT ?? 3000),\n  production: env.NODE_ENV === \"production\",\n  syncEnabled: env.FEATURE_SYNC === \"true\",\n  maxUploadBytes: Number(env.MAX_UPLOAD_MB ?? 10) * 1024 * 1024,\n};\nconsole.log(config);\nconsole.log(JSON.stringify({ level: \"info\", msg: \"server started\", port: config.port }));",
"task": "<p>Write <code>loadConfig(env)</code> that returns <code>{ port, databaseUrl, debug, allowedOrigins }</code>. <code>PORT</code> is optional (default 3000) but must be an integer between 1 and 65535; <code>DATABASE_URL</code> is required and must start with <code>postgres://</code> or <code>postgresql://</code>; <code>DEBUG</code> is <code>true</code> only for <code>\"true\"</code> or <code>\"1\"</code>; <code>ALLOWED_ORIGINS</code> is an optional comma-separated list (trim each, drop empties; default <code>[]</code>). If anything is wrong, throw one <code>Error</code> whose message starts <code>Invalid configuration:</code> and lists <em>every</em> problem, each mentioning the variable name.</p>",
"st": "function loadConfig(env) {\n}",
"ck": "assert(typeof loadConfig === \"function\", \"Keep the function name loadConfig.\");\nconst ok = loadConfig({ DATABASE_URL: \"postgres://u:p@db/app\", ALLOWED_ORIGINS: \" https://a.com, ,https://b.com \" });\nassert(ok.port === 3000 && ok.databaseUrl === \"postgres://u:p@db/app\" && ok.debug === false && eq(ok.allowedOrigins, [\"https://a.com\", \"https://b.com\"]), \"Defaults and parsing are wrong. Got \" + JSON.stringify(ok));\nconst ok2 = loadConfig({ PORT: \"8080\", DATABASE_URL: \"postgresql://x\", DEBUG: \"1\" });\nassert(ok2.port === 8080 && ok2.debug === true && eq(ok2.allowedOrigins, []), \"PORT=8080 → 8080; DEBUG=1 → true.\");\nassert(loadConfig({ DATABASE_URL: \"postgres://x\", DEBUG: \"yes\" }).debug === false, \"Only \\\"true\\\" or \\\"1\\\" enable DEBUG.\");\nlet e = null; try { loadConfig({ PORT: \"99999\" }); } catch (err) { e = err; }\nassert(e && e.message.startsWith(\"Invalid configuration:\"), \"Problems should throw an Error starting \\\"Invalid configuration:\\\".\");\nassert(e && e.message.includes(\"PORT\") && e.message.includes(\"DATABASE_URL\"), \"List every problem: both PORT and DATABASE_URL here. Got \" + (e && e.message));\nlet e2 = null; try { loadConfig({ DATABASE_URL: \"mysql://x\", PORT: \"80.5\" }); } catch (err) { e2 = err; }\nassert(e2 && e2.message.includes(\"DATABASE_URL\") && e2.message.includes(\"PORT\"), \"A non-postgres URL and a non-integer port are both errors.\");",
"h": "const problems = []; const port = env.PORT === undefined ? 3000 : Number(env.PORT); if (!Number.isInteger(port) || port < 1 || port > 65535) problems.push(`PORT must be ...`); ... if (problems.length) throw new Error(\"Invalid configuration: \" + problems.join(\"; \"));",
"s": "function loadConfig(env) {\n  const problems = [];\n  const port = env.PORT === undefined ? 3000 : Number(env.PORT);\n  if (!Number.isInteger(port) || port < 1 || port > 65535) problems.push(`PORT must be an integer from 1 to 65535 (got \"${env.PORT}\")`);\n  const databaseUrl = env.DATABASE_URL;\n  if (!databaseUrl) problems.push(\"DATABASE_URL is required\");\n  else if (!/^postgres(ql)?:\\/\\//.test(databaseUrl)) problems.push(\"DATABASE_URL must start with postgres:// or postgresql://\");\n  if (problems.length) throw new Error(\"Invalid configuration: \" + problems.join(\"; \"));\n  return {\n    port,\n    databaseUrl,\n    debug: env.DEBUG === \"true\" || env.DEBUG === \"1\",\n    allowedOrigins: (env.ALLOWED_ORIGINS ?? \"\").split(\",\").map((s) => s.trim()).filter(Boolean),\n  };\n}",
"deeper": "<p>Docker packages your app with its exact runtime and dependencies into an <strong>image</strong>; a running image is a <strong>container</strong>. \"It works on my machine\" stops being a problem because the machine ships with the app. Kubernetes orchestrates many containers across servers, which is overkill for most small apps; managed platforms handle it for you.</p>\n<p>Serverless functions scale to zero (you pay nothing when idle) and up automatically, but have cold starts, time limits and no long-lived connections. Edge functions run in data centres near each user for low latency. Choose based on your workload, not hype.</p>\n<p>Observability is how you understand production: <strong>logs</strong> (what happened), <strong>metrics</strong> (how much, how fast) and <strong>traces</strong> (a request's path across services). OpenTelemetry is the vendor-neutral standard for collecting all three.</p>",
"terms": [
[
"environment variable",
"A named setting provided by the environment, not code."
],
[
".env file",
"Local file of environment variables; never committed."
],
[
"Twelve-Factor App",
"A methodology for portable, deployable services."
],
[
"container",
"A packaged app with its runtime and dependencies."
],
[
"serverless",
"Functions run on demand by a platform, scaling automatically."
],
[
"observability",
"Logs, metrics and traces for understanding production."
]
],
"mistakes": [
"Committing .env files or hard-coding secrets.",
"Discovering missing config only when the code path first runs.",
"Deploying without logs or error tracking."
],
"recap": [
"Config in environment variables; secrets never in Git.",
"Validate config at startup; fail fast with every problem listed.",
"Static front ends on CDNs; servers on platforms, serverless or containers.",
"CI/CD, logs and monitoring are part of shipping."
],
"mac": "<p>Create <code>.env</code> with <code>DATABASE_URL=postgres://localhost/dev</code>, add it to <code>.gitignore</code>, and run <code>node --env-file=.env -e \"console.log(process.env.DATABASE_URL)\"</code>. Then use your <code>loadConfig</code> at the top of the Express server from the middleware lesson and deploy it to Render's free tier from GitHub, setting the variables in Render's dashboard.</p>",
"qs": [
{
"q": "Where should an API key for production live?",
"w": "Never in Git or the browser.",
"o": [
"In an environment variable set on the host",
"In a constant in the source code",
"In the front-end bundle"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The string \"false\" is truthy; compare explicitly.",
"p": 1,
"c": "const env = { DEBUG: \"false\" };\nconsole.log(Boolean(env.DEBUG), env.DEBUG === \"true\");",
"a": "true false"
},
{
"q": "What does this print?",
"w": "Trim, then drop empty strings.",
"p": 1,
"c": "const origins = \" a.com, ,b.com \".split(\",\").map((s) => s.trim()).filter(Boolean);\nconsole.log(origins.length, origins[1]);",
"a": "2 b.com"
},
{
"q": "Which methodology says config belongs in the environment?",
"w": "12factor.net.",
"a": [
"Twelve-Factor App",
"twelve-factor",
"12-factor",
"the twelve-factor app"
]
},
{
"q": "What's a packaged app with its runtime and dependencies called?",
"w": "Built from an image.",
"a": [
"container",
"a container",
"Docker container"
]
},
{
"q": "Why validate configuration at startup?",
"w": "Problems surface at deploy, not at 2 a.m.",
"o": [
"To fail fast with a clear message instead of crashing later",
"It makes the app faster",
"Hosts require it"
],
"a": 0
}
]
},
{
"t": "Level project: notes API with auth",
"m": 40,
"project": true,
"b": "<p>Put the level together: a small but properly structured API server, built as pure functions so it runs here and drops into Node with a thin <code>node:http</code> wrapper.</p>\n<p>Write <code>createApp({ now })</code> returning <code>handle(req)</code>, where <code>req</code> is <code>{ method, path, headers, body }</code> and the result is <code>{ status, body }</code>. Routes:</p>\n<ul><li><code>POST /signup</code> with <code>{ username, password }</code>: username 3–20 letters/digits, password at least 8 characters, else 400 <code>{ error }</code>; duplicate username 409; success 201 <code>{ username }</code>. Store a <strong>salted SHA-256 hash</strong> (use the provided <code>hash(salt, password)</code> and <code>randomSalt()</code>), never the password.</li><li><code>POST /login</code>: wrong username or password → 401 <code>{ error: \"Invalid username or password\" }</code> (same message either way); success 200 <code>{ token }</code>, a random token stored in a sessions map.</li><li><code>GET /notes</code> and <code>POST /notes</code> (<code>{ text }</code>, non-empty, else 400): require <code>headers.authorization</code> equal to <code>\"Bearer \" + token</code>, else 401. Each user sees only their own notes. Created notes are <code>{ id, text }</code> with 201.</li><li><code>DELETE /notes/:id</code>: 204 if it's yours; 404 if it doesn't exist <em>or</em> belongs to someone else (don't reveal it exists).</li></ul>",
"ex": "async function hash(salt, password) {\n  const bytes = await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(salt + \":\" + password));\n  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, \"0\")).join(\"\");\n}\nconst stored = { salt: \"a1b2\", hash: await hash(\"a1b2\", \"correct horse\") };\nconst check = async (pw) => (await hash(stored.salt, pw)) === stored.hash;\nconsole.log(await check(\"correct horse\"), await check(\"Correct horse\"));\nconst auth = \"Bearer abc123\";\nconsole.log(auth.startsWith(\"Bearer \") ? auth.slice(7) : null);",
"task": "<p>Implement <code>createApp</code>. Async handlers are fine: <code>handle</code> may return a promise.</p>",
"st": "async function hash(salt, password) {\n  const bytes = await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(salt + \":\" + password));\n  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, \"0\")).join(\"\");\n}\nconst randomSalt = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, \"0\")).join(\"\");\n\nfunction createApp() {\n  const users = new Map();     // username -> { salt, hash }\n  const sessions = new Map();  // token -> username\n  const notes = [];            // { id, owner, text }\n  let nextId = 1;\n\n  return async function handle(req) {\n    return { status: 404, body: { error: \"Not found\" } };\n  };\n}",
"ck": "assert(typeof createApp === \"function\", \"Keep the function name createApp.\");\nconst app = createApp();\nconst call = (method, path, body, token) => app({ method, path, body, headers: token ? { authorization: \"Bearer \" + token } : {} });\nlet r = await call(\"POST\", \"/signup\", { username: \"nigel\", password: \"squats4life\" });\nassert(r.status === 201 && r.body.username === \"nigel\", \"Signup should give 201 { username }. Got \" + JSON.stringify(r));\nassert((await call(\"POST\", \"/signup\", { username: \"nigel\", password: \"another-pass\" })).status === 409, \"A duplicate username should give 409.\");\nassert((await call(\"POST\", \"/signup\", { username: \"ab\", password: \"longenough\" })).status === 400, \"A 2-character username should give 400.\");\nassert((await call(\"POST\", \"/signup\", { username: \"pip\", password: \"short\" })).status === 400, \"A short password should give 400.\");\nassert((await call(\"POST\", \"/signup\", { username: \"bad name!\", password: \"longenough\" })).status === 400, \"Usernames are letters and digits only.\");\nawait call(\"POST\", \"/signup\", { username: \"pip\", password: \"dinosaurs!\" });\nconst badPw = await call(\"POST\", \"/login\", { username: \"nigel\", password: \"wrong-pass\" });\nconst badUser = await call(\"POST\", \"/login\", { username: \"nobody\", password: \"wrong-pass\" });\nassert(badPw.status === 401 && badUser.status === 401 && badPw.body.error === badUser.body.error, \"Wrong password and unknown user should both be 401 with the same message.\");\nconst t1 = (await call(\"POST\", \"/login\", { username: \"nigel\", password: \"squats4life\" })).body.token;\nconst t2 = (await call(\"POST\", \"/login\", { username: \"pip\", password: \"dinosaurs!\" })).body.token;\nassert(typeof t1 === \"string\" && t1.length >= 16 && t1 !== t2, \"Login should return a random token (16+ characters).\");\nassert((await call(\"GET\", \"/notes\")).status === 401 && (await call(\"GET\", \"/notes\", null, \"made-up\")).status === 401, \"/notes without a valid token should be 401.\");\nr = await call(\"POST\", \"/notes\", { text: \"Deadlift 315\" }, t1);\nassert(r.status === 201 && r.body.text === \"Deadlift 315\" && typeof r.body.id === \"number\", \"Creating a note should give 201 { id, text }.\");\nconst nigelNote = r.body.id;\nassert((await call(\"POST\", \"/notes\", { text: \" \" }, t1)).status === 400, \"Blank note text should give 400.\");\nawait call(\"POST\", \"/notes\", { text: \"T. rex facts\" }, t2);\nconst mine = await call(\"GET\", \"/notes\", null, t1);\nassert(mine.status === 200 && mine.body.length === 1 && mine.body[0].text === \"Deadlift 315\", \"Users should only see their own notes.\");\nassert((await call(\"DELETE\", \"/notes/\" + nigelNote, null, t2)).status === 404, \"Deleting someone else's note should give 404.\");\nassert((await call(\"DELETE\", \"/notes/\" + nigelNote, null, t1)).status === 204, \"Deleting your own note should give 204.\");\nassert((await call(\"GET\", \"/notes\", null, t1)).body.length === 0, \"The note should be gone.\");",
"h": "Write a helper const currentUser = (req) => sessions.get((req.headers?.authorization ?? \"\").replace(/^Bearer /, \"\")); for login: const u = users.get(username); if (!u || (await hash(u.salt, password)) !== u.hash) return 401.",
"s": "async function hash(salt, password) {\n  const bytes = await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(salt + \":\" + password));\n  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, \"0\")).join(\"\");\n}\nconst randomSalt = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, \"0\")).join(\"\");\n\nfunction createApp() {\n  const users = new Map();     // username -> { salt, hash }\n  const sessions = new Map();  // token -> username\n  const notes = [];            // { id, owner, text }\n  let nextId = 1;\n\n  const reply = (status, body) => ({ status, body });\n  const currentUser = (req) => {\n    const auth = req.headers?.authorization ?? \"\";\n    return auth.startsWith(\"Bearer \") ? sessions.get(auth.slice(7)) : undefined;\n  };\n\n  return async function handle(req) {\n    const { method, path } = req;\n    const body = req.body ?? {};\n\n    if (method === \"POST\" && path === \"/signup\") {\n      const { username, password } = body;\n      if (typeof username !== \"string\" || !/^[a-z0-9]{3,20}$/i.test(username)) return reply(400, { error: \"Username must be 3-20 letters or digits\" });\n      if (typeof password !== \"string\" || password.length < 8) return reply(400, { error: \"Password must be at least 8 characters\" });\n      if (users.has(username)) return reply(409, { error: \"Username taken\" });\n      const salt = randomSalt();\n      users.set(username, { salt, hash: await hash(salt, password) });\n      return reply(201, { username });\n    }\n\n    if (method === \"POST\" && path === \"/login\") {\n      const user = users.get(body.username);\n      if (!user || (await hash(user.salt, String(body.password))) !== user.hash) return reply(401, { error: \"Invalid username or password\" });\n      const token = randomSalt() + randomSalt();\n      sessions.set(token, body.username);\n      return reply(200, { token });\n    }\n\n    const m = path.match(/^\\/notes(?:\\/(\\d+))?$/);\n    if (!m) return reply(404, { error: \"Not found\" });\n    const username = currentUser(req);\n    if (!username) return reply(401, { error: \"Log in first\" });\n\n    if (!m[1] && method === \"GET\") {\n      return reply(200, notes.filter((n) => n.owner === username).map(({ id, text }) => ({ id, text })));\n    }\n    if (!m[1] && method === \"POST\") {\n      const text = typeof body.text === \"string\" ? body.text.trim() : \"\";\n      if (!text) return reply(400, { error: \"text is required\" });\n      const note = { id: nextId++, owner: username, text };\n      notes.push(note);\n      return reply(201, { id: note.id, text });\n    }\n    if (m[1] && method === \"DELETE\") {\n      const index = notes.findIndex((n) => n.id === Number(m[1]) && n.owner === username);\n      if (index < 0) return reply(404, { error: \"Not found\" });\n      notes.splice(index, 1);\n      return reply(204, null);\n    }\n    return reply(405, { error: \"Method not allowed\" });\n  };\n}",
"deeper": "<p>Production differences from this project: use a deliberately slow hash (scrypt via <code>node:crypto</code>, or bcrypt/Argon2) instead of SHA-256; compare hashes with <code>crypto.timingSafeEqual</code>; give sessions expiry times; store everything in a database; and add rate limiting to <code>/login</code> (your limiter from the security lesson).</p>\n<p>Returning 404 rather than 403 for other users' resources avoids leaking which IDs exist, a small detail that stops attackers enumerating data. Using the same error for \"no such user\" and \"wrong password\" does the same for usernames.</p>\n<p>To run it for real, wrap it: <code>http.createServer(async (req, res) =&gt; { const body = await readJsonBody(req); const r = await handle({ method: req.method, path: new URL(req.url, \"http://x\").pathname, headers: req.headers, body }); res.writeHead(r.status, { \"Content-Type\": \"application/json\" }); res.end(r.body == null ? \"\" : JSON.stringify(r.body)); })</code>.</p>",
"terms": [
[
"bearer token",
"A token sent as Authorization: Bearer <token>."
],
[
"salted hash",
"A hash of salt + password, unique per user."
],
[
"enumeration",
"An attacker discovering which users or IDs exist."
],
[
"ownership check",
"Verifying a resource belongs to the requesting user."
],
[
"409 Conflict",
"The request conflicts with existing data, like a taken username."
]
],
"mistakes": [
"Different error messages for unknown user vs wrong password.",
"Returning 403 for other users' resources, revealing they exist.",
"Forgetting to filter lists by owner."
],
"recap": [
"Validate input; 400 for bad data, 409 for conflicts.",
"Store salted hashes; issue random tokens.",
"Authenticate every protected route; authorize by ownership.",
"Don't leak which users or records exist."
],
"mac": "<p>Wrap your <code>createApp</code> with <code>node:http</code> as shown in Going deeper, run it, and drive it with curl: <code>curl -X POST localhost:3000/signup -H \"Content-Type: application/json\" -d '{\"username\":\"nigel\",\"password\":\"squats4life\"}'</code>, then log in, copy the token, and <code>curl localhost:3000/notes -H \"Authorization: Bearer &lt;token&gt;\"</code>.</p>",
"qs": [
{
"q": "What does this print?",
"w": "Strip the \"Bearer \" prefix.",
"p": 1,
"c": "const auth = \"Bearer tok_42\";\nconst token = auth.startsWith(\"Bearer \") ? auth.slice(7) : null;\nconsole.log(token);",
"a": "tok_42"
},
{
"q": "Why give the same error for \"unknown user\" and \"wrong password\"?",
"w": "It prevents user enumeration.",
"o": [
"So attackers can't discover which usernames exist",
"It's simpler to code",
"HTTP requires it"
],
"a": 0
},
{
"q": "Which status fits \"username already taken\"?",
"w": "Conflict with existing data.",
"o": [
"400",
"409",
"403"
],
"a": 1
},
{
"q": "What does this print?",
"w": "Always filter by owner.",
"p": 1,
"c": "const notes = [{ id: 1, owner: \"a\" }, { id: 2, owner: \"b\" }, { id: 3, owner: \"a\" }];\nconsole.log(notes.filter((n) => n.owner === \"a\").map((n) => n.id).join(\",\"));",
"a": "1,3"
},
{
"q": "What does this print?",
"w": "The i flag allows capitals; spaces aren't allowed.",
"p": 1,
"c": "console.log(/^[a-z0-9]{3,20}$/i.test(\"Nigel99\"), /^[a-z0-9]{3,20}$/i.test(\"no spaces\"));",
"a": "true false"
},
{
"q": "Which header carries a bearer token?",
"w": "Authorization: Bearer <token>.",
"a": [
"Authorization",
"authorization"
]
}
]
}
],
"predict": [
{
"c": "const argv = [\"node\", \"app.js\", \"--port\", \"8080\"];\nconsole.log(argv.indexOf(\"--port\") + 1 < argv.length ? argv[argv.indexOf(\"--port\") + 1] : \"3000\");",
"o": [
"8080",
"3000",
"--port"
],
"a": "8080",
"why": "The value follows the flag."
},
{
"c": "const env = {};\nconsole.log(Number(env.PORT ?? 3000) + 1);",
"o": [
"3001",
"30001",
"NaN"
],
"a": "3001",
"why": "?? supplies the default before Number()."
},
{
"c": "const u = new URL(\"/a/b?x=1\", \"http://localhost:3000\");\nconsole.log(u.host, u.pathname);",
"o": [
"localhost:3000 /a/b",
"localhost /a/b?x=1",
"http://localhost:3000 /a/b"
],
"a": "localhost:3000 /a/b",
"why": "host includes the port."
},
{
"c": "const err = Object.assign(new Error(\"nope\"), { code: \"ENOENT\" });\nconsole.log(err.code === \"ENOENT\" ? \"use default\" : \"crash\");",
"o": [
"use default",
"crash"
],
"a": "use default",
"why": "A missing file can fall back to a default."
},
{
"c": "const steps = [];\nconst mw = [(next) => { steps.push(\"A\"); next(); }, (next) => { steps.push(\"B\"); }, (next) => { steps.push(\"C\"); }];\nconst run = (i) => mw[i]?.(() => run(i + 1));\nrun(0);\nconsole.log(steps.join(\"\"));",
"o": [
"AB",
"ABC",
"A"
],
"a": "AB",
"why": "B never calls next, so C never runs."
},
{
"c": "const q = Object.fromEntries(new URLSearchParams(\"page=2&page=3&sort=new\"));\nconsole.log(q.page, q.sort);",
"o": [
"3 new",
"2 new",
"2,3 new"
],
"a": "3 new",
"why": "fromEntries keeps the last duplicate key."
},
{
"c": "const values = [5, \"x' OR 1=1 --\"];\nconsole.log({ text: \"SELECT * FROM t WHERE id = $1 AND name = $2\", values }.values.length);",
"o": [
"2",
"1",
"0"
],
"a": "2",
"why": "Values travel separately from the SQL."
},
{
"c": "const status = 204;\nconsole.log(status >= 200 && status < 300 ? \"success\" : \"failure\");",
"o": [
"success",
"failure"
],
"a": "success",
"why": "204 No Content is a success."
},
{
"c": "const DEBUG = \"0\";\nconsole.log(DEBUG ? \"debugging\" : \"quiet\");",
"o": [
"debugging",
"quiet"
],
"a": "debugging",
"why": "Any non-empty string is truthy, even \"0\"."
},
{
"c": "const tokenA = crypto.randomUUID(), tokenB = crypto.randomUUID();\nconsole.log(tokenA === tokenB, tokenA.length);",
"o": [
"false 36",
"true 36",
"false 32"
],
"a": "false 36",
"why": "Random UUIDs are 36 characters with dashes."
}
],
"bugs": [
{
"c": "const env = { PORT: \"8080\" };\nconst port = env.PORT + 1;\nconsole.log(`next port: ${port}`);",
"o": "next port: 8081",
"tip": "Environment variables are strings.",
"fix": "const env = { PORT: \"8080\" };\nconst port = Number(env.PORT) + 1;\nconsole.log(`next port: ${port}`);"
},
{
"c": "const routes = { \"/users\": \"users list\" };\nconst reqUrl = \"/users?page=2\";\nconsole.log(routes[reqUrl] ?? \"404\");",
"o": "users list",
"tip": "The URL includes the query string; match on the pathname.",
"fix": "const routes = { \"/users\": \"users list\" };\nconst reqUrl = \"/users?page=2\";\nconsole.log(routes[new URL(reqUrl, \"http://x\").pathname] ?? \"404\");"
},
{
"c": "const name = \"O'Brien\";\nconst query = { text: `SELECT * FROM users WHERE name = '${name}'`, values: [] };\nconsole.log(query.text.includes(\"$1\") ? \"safe\" : \"unsafe\");",
"o": "safe",
"tip": "User data belongs in values with a placeholder.",
"fix": "const name = \"O'Brien\";\nconst query = { text: \"SELECT * FROM users WHERE name = $1\", values: [name] };\nconsole.log(query.text.includes(\"$1\") ? \"safe\" : \"unsafe\");"
},
{
"c": "function loadOrDefault(err) {\n  if (err.message === \"File missing\") return \"default\";\n  throw err;\n}\nconsole.log(loadOrDefault(Object.assign(new Error(\"ENOENT: no such file\"), { code: \"ENOENT\" })));",
"o": "default",
"tip": "Check the error's code, not its message.",
"fix": "function loadOrDefault(err) {\n  if (err.code === \"ENOENT\") return \"default\";\n  throw err;\n}\nconsole.log(loadOrDefault(Object.assign(new Error(\"ENOENT: no such file\"), { code: \"ENOENT\" })));"
},
{
"c": "const log = [];\nconst auth = (ctx, next) => { if (!ctx.user) ctx.status = 401; next(); };\nconst route = (ctx) => { ctx.status = 200; log.push(\"secret data sent\"); };\nconst ctx = {};\nauth(ctx, () => route(ctx));\nconsole.log(ctx.status, log.length);",
"o": "401 0",
"tip": "The auth middleware must stop the chain.",
"fix": "const log = [];\nconst auth = (ctx, next) => { if (!ctx.user) { ctx.status = 401; return; } next(); };\nconst route = (ctx) => { ctx.status = 200; log.push(\"secret data sent\"); };\nconst ctx = {};\nauth(ctx, () => route(ctx));\nconsole.log(ctx.status, log.length);"
},
{
"c": "const notes = [{ id: 1, owner: \"ada\" }, { id: 2, owner: \"bob\" }];\nconst user = \"ada\";\nconst visible = notes;\nconsole.log(visible.length);",
"o": "1",
"tip": "Users should only see their own notes.",
"fix": "const notes = [{ id: 1, owner: \"ada\" }, { id: 2, owner: \"bob\" }];\nconst user = \"ada\";\nconst visible = notes.filter((n) => n.owner === user);\nconsole.log(visible.length);"
},
{
"c": "const env = { DEBUG: \"false\" };\nconst debug = Boolean(env.DEBUG);\nconsole.log(debug);",
"o": "false",
"tip": "The string \"false\" is truthy.",
"fix": "const env = { DEBUG: \"false\" };\nconst debug = env.DEBUG === \"true\";\nconsole.log(debug);"
},
{
"c": "const escape = (s) => String(s).replace(/</g, \"&lt;\");\nconst comment = '<img src=x onerror=\"alert(1)\">';\nconsole.log(`<p>${comment}</p>`.includes(\"<img\") ? \"XSS!\" : \"safe\");",
"o": "safe",
"tip": "The comment is inserted without escaping.",
"fix": "const escape = (s) => String(s).replace(/</g, \"&lt;\");\nconst comment = '<img src=x onerror=\"alert(1)\">';\nconsole.log(`<p>${escape(comment)}</p>`.includes(\"<img\") ? \"XSS!\" : \"safe\");"
}
]
});
