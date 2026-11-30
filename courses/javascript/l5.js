/* generated from course-src/javascript/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Asynchronous JavaScript and tooling",
"blurb": "The event loop, promises and async/await, talking to servers with fetch, cancellation, retries, concurrency, plus the professional toolchain: types, npm and Git.",
"lessons": [
{
"t": "The event loop",
"m": 16,
"b": "<p>JavaScript runs on a <strong>single thread</strong>: one thing at a time. Yet pages handle clicks, timers and network responses \"at the same time\". The trick is the <strong>event loop</strong>:</p>\n<ol><li>Run the current script to completion (the <strong>call stack</strong> empties).</li><li>Run every queued <strong>microtask</strong> (promise callbacks, <code>await</code> continuations, <code>queueMicrotask</code>).</li><li>Let the browser render if needed.</li><li>Take one <strong>task</strong> (macrotask) from the queue: a timer callback, a click handler, a network message. Run it to completion. Go back to step 2.</li></ol>\n<p>Slow operations (timers, network, file reads) are handed to the browser or Node, which do the waiting <em>outside</em> JavaScript and queue a callback when they finish. Your code never blocks waiting; it says \"call me back later\".</p>\n<p>Consequences you can predict:</p>\n<ul><li>Synchronous code always finishes before any callback runs.</li><li>Promise callbacks (microtasks) run before timers, even <code>setTimeout(fn, 0)</code>.</li><li>A long synchronous loop blocks <em>everything</em>: clicks, rendering, timers.</li></ul>",
"ex": "const log = [];\nsetTimeout(() => log.push(\"timeout 0\"), 0);\nPromise.resolve().then(() => log.push(\"promise 1\")).then(() => log.push(\"promise 2\"));\nqueueMicrotask(() => log.push(\"microtask\"));\nlog.push(\"sync 1\");\n(async () => {\n  log.push(\"async start (sync part)\");\n  await null;\n  log.push(\"after await\");\n})();\nlog.push(\"sync 2\");\nsetTimeout(() => console.log(log.join(\"\\n\")), 10);",
"task": "<p>Predict the order, then prove it. Write <code>order()</code>, an async function that returns an array recording when each of these runs: a <code>setTimeout</code> callback (push <code>\"T\"</code>), a <code>Promise.resolve().then</code> callback (push <code>\"P\"</code>), and plain synchronous code (push <code>\"S\"</code>), written in that order. Wait for all three before returning (await a 20 ms timer).</p>",
"st": "async function order() {\n  const seen = [];\n  // schedule T, P and S in that order\n  await new Promise((resolve) => setTimeout(resolve, 20));\n  return seen;\n}",
"ck": "assert(typeof order === \"function\", \"Keep the async function order.\");\nconst r = await order();\nassert(Array.isArray(r) && r.join(\"\") === \"SPT\", \"Expected [\\\"S\\\", \\\"P\\\", \\\"T\\\"]: sync first, then the promise (microtask), then the timer. Got \" + JSON.stringify(r));\nassert(/setTimeout\\(\\s*\\(\\)\\s*=>\\s*seen\\.push\\(\"T\"\\)/.test(src.replace(/\\s+/g, \" \")) || /setTimeout/.test(src.split(\"const seen\")[1] || \"\"), \"Schedule T with setTimeout.\");",
"h": "setTimeout(() => seen.push(\"T\"), 0); Promise.resolve().then(() => seen.push(\"P\")); seen.push(\"S\");",
"s": "async function order() {\n  const seen = [];\n  setTimeout(() => seen.push(\"T\"), 0);\n  Promise.resolve().then(() => seen.push(\"P\"));\n  seen.push(\"S\");\n  await new Promise((resolve) => setTimeout(resolve, 20));\n  return seen;\n}",
"deeper": "<p>Microtasks run until the microtask queue is completely empty, including microtasks queued by other microtasks. So an endless chain of promise callbacks starves rendering and timers just like an infinite loop.</p>\n<p>Node's event loop has named phases (timers, poll for I/O, check for <code>setImmediate</code>, close callbacks) plus <code>process.nextTick</code>, which runs even before promise microtasks. The browser and Node agree on the big picture: sync code, then microtasks, then the next task.</p>\n<p>Philip Roberts' talk \"What the heck is the event loop anyway?\" (JSConf EU 2014) and the visualizer <em>Loupe</em> are classic ways to see this in motion. Jake Archibald's \"In the Loop\" goes deeper into rendering.</p>",
"terms": [
[
"single-threaded",
"Only one piece of JavaScript runs at a time."
],
[
"event loop",
"The cycle that runs scripts, microtasks, rendering and queued tasks."
],
[
"call stack",
"The functions currently running."
],
[
"microtask",
"A high-priority callback (promise reactions, await), run before the next task."
],
[
"task (macrotask)",
"A queued callback like a timer or event handler."
]
],
"mistakes": [
"Expecting setTimeout(fn, 0) to run before promise callbacks.",
"Assuming code after an async call waits for it to finish.",
"Blocking the thread with long loops and wondering why clicks don't respond."
],
"recap": [
"One thread; the environment does the waiting.",
"Order: sync code, then all microtasks, then one task, repeat.",
"Promises beat timers.",
"Long synchronous work blocks everything."
],
"qs": [
{
"q": "What is the last value printed?",
"w": "C (sync), B (microtask), then A (timer).",
"p": 1,
"pl": "last",
"c": "setTimeout(() => console.log(\"A\"), 0);\nPromise.resolve().then(() => console.log(\"B\"));\nconsole.log(\"C\");",
"a": "A"
},
{
"q": "What is the first value printed?",
"w": "Synchronous code always runs first.",
"p": 1,
"pl": "1",
"c": "setTimeout(() => console.log(\"A\"), 0);\nPromise.resolve().then(() => console.log(\"B\"));\nconsole.log(\"C\");",
"a": "C"
},
{
"q": "What does this print?",
"w": "Code before the first await runs synchronously.",
"p": 1,
"c": "const out = [];\n(async () => { out.push(1); await null; out.push(3); })();\nout.push(2);\nsetTimeout(() => console.log(out.join(\"\")), 0);",
"a": "123"
},
{
"q": "Which runs first: a promise callback or a setTimeout(fn, 0) callback?",
"w": "Microtasks run before the next task.",
"o": [
"The promise callback",
"The setTimeout callback",
"Whichever was scheduled first"
],
"a": 0
},
{
"q": "Why does a long synchronous loop freeze a web page?",
"w": "Clicks, timers and rendering all wait.",
"o": [
"Nothing else can run on the single thread until it finishes",
"Loops use all the memory",
"The browser pauses JavaScript during loops"
],
"a": 0
},
{
"q": "What are promise callbacks and await continuations queued as?",
"w": "They run before the next macrotask.",
"a": [
"microtasks",
"microtask"
]
}
]
},
{
"t": "Callbacks and their limits",
"m": 12,
"b": "<p>The original way to handle \"do this, then later do that\" was to pass a <strong>callback</strong> that runs when the work finishes. Node popularised the <strong>error-first callback</strong>: the first argument is an error (or <code>null</code>), the second is the result.</p>\n<pre><code>readFile(\"data.json\", (err, text) => {\n  if (err) return console.error(err);\n  console.log(text);\n});</code></pre>\n<p>It works, but sequences of steps nest deeper and deeper (\"callback hell\", or the \"pyramid of doom\"):</p>\n<pre><code>login(user, (err, session) => {\n  getProfile(session, (err, profile) => {\n    getPosts(profile, (err, posts) => {\n      // ...and every level must handle err separately\n    });\n  });\n});</code></pre>\n<p>Problems: errors must be checked at every level, it's easy to forget a callback or call it twice, and running things in parallel or adding timeouts gets messy. <strong>Promises</strong> (next lesson) solve these, and <code>async</code>/<code>await</code> makes them read like normal code. You'll still meet callbacks in event listeners, array methods and older Node APIs.</p>",
"ex": "function fakeRead(name, callback) {\n  setTimeout(() => {\n    if (name === \"missing.txt\") callback(new Error(`No such file: ${name}`));\n    else callback(null, `contents of ${name}`);\n  }, 100);\n}\nfakeRead(\"notes.txt\", (err, text) => {\n  if (err) return console.log(\"Error:\", err.message);\n  console.log(text);\n  fakeRead(\"missing.txt\", (err2, text2) => {\n    if (err2) return console.log(\"Error:\", err2.message);\n    console.log(text2);\n  });\n});\nconsole.log(\"Reading started...\");",
"task": "<p>Write <code>readBoth(a, b, done)</code> using the provided <code>fakeRead</code>: read file <code>a</code>, then file <code>b</code>, then call <code>done(null, [textA, textB])</code>. If either read fails, call <code>done(err)</code> once and stop.</p>",
"st": "function fakeRead(name, callback) {\n  setTimeout(() => {\n    if (name.startsWith(\"missing\")) callback(new Error(`No such file: ${name}`));\n    else callback(null, name.toUpperCase());\n  }, 50);\n}\n\nfunction readBoth(a, b, done) {\n}",
"ck": "assert(typeof readBoth === \"function\", \"Keep the function name readBoth.\");\nconst result = (a, b) => new Promise((resolve) => readBoth(a, b, (err, value) => resolve({ err, value })));\nconst r1 = await result(\"x.txt\", \"y.txt\");\nassert(!r1.err && JSON.stringify(r1.value) === '[\"X.TXT\",\"Y.TXT\"]', \"readBoth(\\\"x.txt\\\", \\\"y.txt\\\") should give [\\\"X.TXT\\\", \\\"Y.TXT\\\"].\");\nlet calls = 0, lastErr = null;\nreadBoth(\"missing-1.txt\", \"y.txt\", (err) => { calls++; lastErr = err; });\nawait new Promise((r) => setTimeout(r, 200));\nassert(calls === 1 && lastErr instanceof Error, \"If the first read fails, call done(err) exactly once.\");\nconst r3 = await result(\"x.txt\", \"missing-2.txt\");\nassert(r3.err instanceof Error && /missing-2/.test(r3.err.message), \"If the second read fails, pass that error to done.\");",
"h": "fakeRead(a, (err, textA) => { if (err) return done(err); fakeRead(b, (err2, textB) => { if (err2) return done(err2); done(null, [textA, textB]); }); });",
"s": "function fakeRead(name, callback) {\n  setTimeout(() => {\n    if (name.startsWith(\"missing\")) callback(new Error(`No such file: ${name}`));\n    else callback(null, name.toUpperCase());\n  }, 50);\n}\n\nfunction readBoth(a, b, done) {\n  fakeRead(a, (err, textA) => {\n    if (err) return done(err);\n    fakeRead(b, (err2, textB) => {\n      if (err2) return done(err2);\n      done(null, [textA, textB]);\n    });\n  });\n}",
"deeper": "<p>Callbacks hand control to someone else's code (<strong>inversion of control</strong>): you trust the library to call your function once, at the right time, with the right arguments. Buggy libraries call callbacks twice or never, and you can't easily protect against it. Promises fix this: a promise settles exactly once, and you decide what to do with it.</p>\n<p>Node's <code>util.promisify</code> converts error-first callback functions into promise-returning ones, and most Node APIs now have promise versions (<code>fs/promises</code>).</p>\n<p>Callbacks aren't bad in themselves: synchronous callbacks (<code>map</code>, <code>sort</code>) and event listeners are exactly the right tool. The pain is specifically with chains of asynchronous steps.</p>",
"terms": [
[
"callback",
"A function passed in to be called when work finishes."
],
[
"error-first callback",
"A Node convention: callback(err, result)."
],
[
"callback hell",
"Deeply nested callbacks for sequential async steps."
],
[
"inversion of control",
"Handing your code to another function to call."
],
[
"promisify",
"Converting a callback API into a promise API."
]
],
"mistakes": [
"Forgetting to return after calling done(err), so the success path also runs.",
"Ignoring the error argument.",
"Calling the callback twice."
],
"recap": [
"Callbacks run when async work completes.",
"Error-first: callback(err, result).",
"Nesting grows fast and errors repeat at every level.",
"Promises and async/await are the modern fix."
],
"qs": [
{
"q": "In an error-first callback, what is the first argument?",
"w": "callback(err, result).",
"o": [
"The error, or null if none",
"The result",
"The callback itself"
],
"a": 0
},
{
"q": "What does this print?",
"w": "A buggy function can call your callback twice: one reason promises were invented.",
"p": 1,
"c": "function work(done) { done(null, 1); done(null, 2); }\nlet calls = 0;\nwork(() => calls++);\nconsole.log(calls);",
"a": "2"
},
{
"q": "What's the nickname for deeply nested callbacks?",
"w": "The code drifts right with every step.",
"a": [
"callback hell",
"pyramid of doom"
]
},
{
"q": "What does this print?",
"w": "return stops the success path from running too.",
"p": 1,
"c": "function check(n, done) {\n  if (n < 0) return done(\"negative\");\n  done(null, n * 2);\n}\ncheck(-1, (err, v) => console.log(err ?? v));",
"a": "negative"
},
{
"q": "Which Node utility converts callback functions into promise functions?",
"w": "Most Node APIs also offer promise versions now.",
"a": [
"util.promisify",
"promisify"
]
},
{
"q": "Which of these is a callback used synchronously?",
"w": "Callbacks aren't only for async work.",
"o": [
"The function passed to array.map",
"A setTimeout callback",
"A file-read callback"
],
"a": 0
}
]
},
{
"t": "Promises",
"m": 16,
"b": "<p>A <strong>promise</strong> is an object representing a value that isn't ready yet. It's in one of three states: <strong>pending</strong>, then either <strong>fulfilled</strong> (with a value) or <strong>rejected</strong> (with an error). It settles exactly once.</p>\n<pre><code>const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\nfunction getUser(id) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => (id > 0 ? resolve({ id, name: \"Ada\" }) : reject(new Error(\"Bad id\"))), 100);\n  });\n}</code></pre>\n<p>Use the result with <code>.then</code>, handle errors with <code>.catch</code>, and clean up with <code>.finally</code>:</p>\n<pre><code>getUser(1)\n  .then((user) => getPosts(user.id))   // return a promise to chain the next step\n  .then((posts) => console.log(posts.length))\n  .catch((err) => console.log(\"Failed:\", err.message)) // catches any step above\n  .finally(() => hideSpinner());</code></pre>\n<p>Each <code>.then</code> returns a <em>new</em> promise, so chains stay flat, and one <code>.catch</code> at the end handles errors from every step. Return values become the next step's input; returning a promise waits for it.</p>\n<p><code>Promise.resolve(x)</code> and <code>Promise.reject(err)</code> make already-settled promises.</p>",
"ex": "const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\nfunction getUser(id) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => (id > 0 ? resolve({ id, name: \"Ada\" }) : reject(new Error(`Bad id ${id}`))), 100);\n  });\n}\ngetUser(1)\n  .then((user) => {\n    console.log(\"Got\", user.name);\n    return wait(50).then(() => user.name.toUpperCase());\n  })\n  .then((loud) => console.log(\"Then\", loud))\n  .catch((err) => console.log(\"Error:\", err.message))\n  .finally(() => console.log(\"Done 1\"));\ngetUser(-5)\n  .then(() => console.log(\"never runs\"))\n  .catch((err) => console.log(\"Error:\", err.message));\nconst p = getUser(2);\nconsole.log(p);",
"task": "<p>Write <code>delay(ms, value)</code> that returns a promise resolving to <code>value</code> after <code>ms</code> milliseconds, and <code>timeout(promise, ms)</code> that returns a promise which rejects with an <code>Error(\"Timed out\")</code> if <code>promise</code> takes longer than <code>ms</code>, or otherwise settles the same way <code>promise</code> does.</p>",
"st": "function delay(ms, value) {\n}\n\nfunction timeout(promise, ms) {\n}",
"ck": "assert(typeof delay === \"function\" && typeof timeout === \"function\", \"Define delay and timeout.\");\nassert(delay(10, 1) instanceof Promise, \"delay should return a promise.\");\nassert((await delay(100, \"hi\")) === \"hi\", \"delay(100, \\\"hi\\\") should resolve to \\\"hi\\\".\");\nassert((await timeout(delay(50, \"fast\"), 200)) === \"fast\", \"A promise that finishes in time should pass its value through.\");\nlet e1 = null; try { await timeout(delay(500, \"slow\"), 100); } catch (e) { e1 = e; }\nassert(e1 instanceof Error && e1.message === \"Timed out\", \"A slow promise should reject with Error(\\\"Timed out\\\").\");\nlet e2 = null; try { await timeout(Promise.reject(new Error(\"boom\")), 100); } catch (e) { e2 = e; }\nassert(e2 && e2.message === \"boom\", \"If the original promise rejects, timeout should reject with the same error.\");",
"h": "delay: return new Promise((resolve) => setTimeout(() => resolve(value), ms));  timeout: return new Promise((resolve, reject) => { setTimeout(() => reject(new Error(\"Timed out\")), ms); promise.then(resolve, reject); });",
"s": "function delay(ms, value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), ms));\n}\n\nfunction timeout(promise, ms) {\n  return new Promise((resolve, reject) => {\n    const timer = setTimeout(() => reject(new Error(\"Timed out\")), ms);\n    promise.then(\n      (value) => { clearTimeout(timer); resolve(value); },\n      (err) => { clearTimeout(timer); reject(err); },\n    );\n  });\n}",
"deeper": "<p>A promise can only settle once: calling <code>resolve</code> after it's settled does nothing. That's why <code>timeout</code> works even though both a timer and the original promise try to settle it; the first wins. (<code>Promise.race</code>, a few lessons on, does exactly this.)</p>\n<p>A rejected promise with no <code>.catch</code> is an <strong>unhandled rejection</strong>. Browsers log it; Node crashes the process by default. Always end chains with <code>.catch</code> or use <code>try...catch</code> with <code>await</code>.</p>\n<p>Promises/A+ was a community specification (2012) that unified competing promise libraries; ES2015 made promises part of the language. \"Thenables\" (any object with a <code>then</code> method) are treated like promises, which is how libraries interoperate.</p>",
"terms": [
[
"promise",
"An object for a value that will be ready later."
],
[
"pending / fulfilled / rejected",
"A promise's three states."
],
[
"then",
"Runs a callback with the fulfilled value; returns a new promise."
],
[
"catch",
"Handles a rejection anywhere earlier in the chain."
],
[
"finally",
"Runs whether the promise fulfilled or rejected."
],
[
"unhandled rejection",
"A rejected promise nobody caught."
]
],
"mistakes": [
"Forgetting to return the inner promise inside then, breaking the chain.",
"Nesting thens inside thens (recreating callback hell).",
"Leaving out catch, causing unhandled rejections."
],
"recap": [
"Promises are pending, then fulfilled or rejected, once.",
"then chains steps; returning a promise waits for it.",
"One catch at the end handles every step.",
"finally cleans up either way."
],
"qs": [
{
"q": "What does this print?",
"w": "The return value feeds the next then.",
"p": 1,
"c": "Promise.resolve(2)\n  .then((n) => n * 10)\n  .then((n) => console.log(n));",
"a": "20"
},
{
"q": "What does this print?",
"w": "The then is skipped; catch handles the rejection.",
"p": 1,
"c": "Promise.reject(new Error(\"x\"))\n  .then(() => console.log(\"A\"))\n  .catch((e) => console.log(\"B\", e.message));",
"a": "B x"
},
{
"q": "What does this print?",
"w": "A promise settles only once.",
"p": 1,
"c": "const p = new Promise((resolve) => { resolve(1); resolve(2); });\np.then((v) => console.log(v));",
"o": [
"1",
"2",
"1 and 2"
],
"a": 0
},
{
"q": "What does this print?",
"w": "finally passes the value through.",
"c": "Promise.resolve(\"ok\")\n  .finally(() => console.log(\"cleanup\"))\n  .then((v) => console.log(v));",
"o": [
"cleanup, then ok (two lines)",
"ok, then cleanup",
"cleanup only"
],
"a": 0
},
{
"q": "What are a promise's three states?",
"w": "It settles once: fulfilled or rejected.",
"o": [
"pending, fulfilled, rejected",
"waiting, done, failed",
"new, running, finished"
],
"a": 0
},
{
"q": "What's a rejected promise with no catch called?",
"w": "Node crashes on these by default.",
"a": [
"unhandled rejection",
"an unhandled rejection",
"unhandled promise rejection"
]
}
]
},
{
"t": "async and await",
"m": 16,
"b": "<p><code>async</code> and <code>await</code> let you write promise-based code that reads top to bottom, like normal code:</p>\n<pre><code>async function showPosts(id) {\n  const user = await getUser(id);       // pause here until it's ready\n  const posts = await getPosts(user.id);\n  return posts.length;\n}</code></pre>\n<ul><li>An <code>async</code> function <strong>always returns a promise</strong>. Returning a value fulfils it; throwing rejects it.</li><li><code>await</code> pauses <em>this function</em> (not the whole program) until the promise settles, then gives you its value, or throws its error.</li><li>You can only use <code>await</code> inside <code>async</code> functions, or at the top level of modules (and in this app's lessons).</li><li>Arrow functions and methods can be async: <code>const load = async () => { ... }</code>.</li></ul>\n<p>While one function is paused at <code>await</code>, other code runs: clicks, timers, other async functions. That's what keeps apps responsive.</p>\n<p>Watch for accidentally sequential code. Two independent <code>await</code>s in a row wait one after another; start both first, then await (or use <code>Promise.all</code>, coming soon).</p>",
"ex": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nasync function getUser(id) {\n  await wait(100);\n  return { id, name: id === 1 ? \"Ada\" : \"Grace\" };\n}\nasync function greet(id) {\n  const user = await getUser(id);\n  return `Hello, ${user.name}!`;\n}\nconsole.log(greet(1));\nconsole.log(await greet(1));\n\nconst t0 = Date.now();\nconst a = await getUser(1);\nconst b = await getUser(2);\nconsole.log(\"sequential:\", Date.now() - t0, \"ms\");\n\nconst t1 = Date.now();\nconst [c, d] = await Promise.all([getUser(1), getUser(2)]);\nconsole.log(\"parallel:\", Date.now() - t1, \"ms\", c.name, d.name);",
"task": "<p>Rewrite <code>loadDashboard</code> with <code>async</code>/<code>await</code> instead of <code>.then</code>. It should return <code>\"Ada has 3 posts\"</code> for user 1. Keep the same behaviour.</p>",
"st": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst getUser = async (id) => { await wait(50); return { id, name: \"Ada\" }; };\nconst getPosts = async (userId) => { await wait(50); return [\"a\", \"b\", \"c\"]; };\n\nfunction loadDashboard(id) {\n  return getUser(id).then((user) =>\n    getPosts(user.id).then((posts) => `${user.name} has ${posts.length} posts`)\n  );\n}",
"ck": "assert(typeof loadDashboard === \"function\", \"Keep the function name loadDashboard.\");\nassert(/async\\s+function\\s+loadDashboard|loadDashboard\\s*=\\s*async/.test(src), \"Make loadDashboard an async function.\");\nassert(!/\\.then\\(/.test(src.split(\"loadDashboard\")[1] || \"\"), \"Use await instead of .then inside loadDashboard.\");\nconst p = loadDashboard(1);\nassert(p instanceof Promise, \"An async function returns a promise.\");\nassert((await p) === \"Ada has 3 posts\", \"It should resolve to \\\"Ada has 3 posts\\\".\");",
"h": "async function loadDashboard(id) { const user = await getUser(id); const posts = await getPosts(user.id); return `${user.name} has ${posts.length} posts`; }",
"s": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst getUser = async (id) => { await wait(50); return { id, name: \"Ada\" }; };\nconst getPosts = async (userId) => { await wait(50); return [\"a\", \"b\", \"c\"]; };\n\nasync function loadDashboard(id) {\n  const user = await getUser(id);\n  const posts = await getPosts(user.id);\n  return `${user.name} has ${posts.length} posts`;\n}",
"deeper": "<p><code>async</code>/<code>await</code> (ES2017) is built on promises and generators: each <code>await</code> is a point where the function yields and resumes later as a microtask. Under the hood it's still the event loop; the syntax just hides the plumbing.</p>\n<p>Forgetting <code>await</code> is the most common async bug: <code>const user = getUser(1)</code> gives you a pending promise, so <code>user.name</code> is <code>undefined</code>. TypeScript and ESLint's <code>no-floating-promises</code> rule catch it.</p>\n<p><code>array.forEach(async (x) => { await ... })</code> does <em>not</em> wait for the callbacks. Use <code>for...of</code> with <code>await</code> for one-at-a-time, or <code>await Promise.all(array.map(async ...))</code> for all-at-once.</p>",
"terms": [
[
"async function",
"A function that returns a promise and may use await."
],
[
"await",
"Pauses the async function until a promise settles."
],
[
"top-level await",
"Using await outside functions, at the top of a module."
],
[
"sequential vs parallel",
"One await after another vs starting work together."
]
],
"mistakes": [
"Forgetting await, so you get a promise instead of a value.",
"Using await inside forEach and expecting it to wait.",
"Awaiting independent tasks one by one when they could run together."
],
"recap": [
"async functions always return promises.",
"await gives you the value (or throws the error).",
"Code reads top to bottom like synchronous code.",
"Start independent work together, then await."
],
"qs": [
{
"q": "What does this print?",
"w": "async functions always return a promise.",
"p": 1,
"c": "async function f() { return 5; }\nconsole.log(f() instanceof Promise);",
"a": "true"
},
{
"q": "What does this print?",
"w": "await unwraps the value.",
"p": 1,
"c": "async function f() { return 5; }\nconsole.log(await f() + 1);",
"a": "6"
},
{
"q": "What does this print?",
"w": "Without await, user is a promise.",
"p": 1,
"c": "const get = async () => ({ name: \"Ada\" });\nconst user = get();\nconsole.log(user.name);",
"o": [
"undefined",
"Ada",
"Error"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Both waits run at the same time.",
"p": 1,
"c": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst t = Date.now();\nawait Promise.all([wait(100), wait(100)]);\nconsole.log(Date.now() - t >= 100 && Date.now() - t < 190 ? \"parallel\" : \"sequential\");",
"a": "parallel"
},
{
"q": "Which keyword pauses an async function until a promise settles?",
"w": "It only pauses that function, not the program.",
"a": "await"
},
{
"q": "Does array.forEach(async (x) => await save(x)) wait for all the saves?",
"w": "Use for...of with await, or Promise.all with map.",
"o": [
"Yes",
"No, forEach ignores the returned promises"
],
"a": 1
}
]
},
{
"t": "Handling errors in async code",
"m": 14,
"b": "<p>With <code>await</code>, a rejected promise <strong>throws</strong> at the <code>await</code>, so ordinary <code>try...catch</code> works:</p>\n<pre><code>async function loadProfile(id) {\n  try {\n    const user = await getUser(id);\n    return await getProfile(user);\n  } catch (err) {\n    showError(\"Couldn't load your profile. Try again.\");\n    return null;\n  } finally {\n    hideSpinner();\n  }\n}</code></pre>\n<ul><li>Errors thrown inside an <code>async</code> function reject its promise; the caller can catch them with <code>try...catch</code> around <code>await</code>, or <code>.catch()</code>.</li><li>Catch where you can do something useful: show a message, try a fallback, retry. Otherwise let it propagate.</li><li>Every promise must be handled somewhere. Fire-and-forget calls (no <code>await</code>, no <code>.catch</code>) turn errors into unhandled rejections.</li></ul>\n<p>Inside <code>try</code>, use <code>return await</code> (not just <code>return</code>) if you want that <code>catch</code> to handle the returned promise's rejection; a bare <code>return promise</code> leaves the <code>try</code> block before the promise settles.</p>",
"ex": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nasync function getUser(id) {\n  await wait(50);\n  if (id <= 0) throw new Error(`User ${id} not found`);\n  return { id, name: \"Ada\" };\n}\nasync function show(id) {\n  try {\n    const user = await getUser(id);\n    console.log(\"Hello\", user.name);\n  } catch (err) {\n    console.log(\"Problem:\", err.message);\n  } finally {\n    console.log(\"done loading\", id);\n  }\n}\nawait show(1);\nawait show(0);\ngetUser(-1).catch((err) => console.log(\"Caught with .catch:\", err.message));\nawait wait(100);",
"task": "<p>Write <code>loadWithFallback(primary, backup)</code>: both arguments are functions returning promises. Return the result of <code>primary()</code>; if it rejects, return the result of <code>backup()</code> instead; if that also rejects, throw an <code>Error</code> with the message <code>Both sources failed</code> whose <code>cause</code> is the backup's error.</p>",
"st": "async function loadWithFallback(primary, backup) {\n}",
"ck": "assert(typeof loadWithFallback === \"function\", \"Keep the function name loadWithFallback.\");\nconst ok = () => Promise.resolve(\"primary data\");\nconst bad = () => Promise.reject(new Error(\"down\"));\nconst bak = () => Promise.resolve(\"backup data\");\nconst bad2 = () => Promise.reject(new Error(\"backup down\"));\nassert((await loadWithFallback(ok, bak)) === \"primary data\", \"Use the primary result when it works.\");\nassert((await loadWithFallback(bad, bak)) === \"backup data\", \"Fall back to backup() when primary() rejects.\");\nlet e = null; try { await loadWithFallback(bad, bad2); } catch (err) { e = err; }\nassert(e && e.message === \"Both sources failed\", \"When both fail, throw Error(\\\"Both sources failed\\\").\");\nassert(e && e.cause && e.cause.message === \"backup down\", \"Attach the backup's error as the cause.\");\nlet backupCalls = 0;\nawait loadWithFallback(ok, () => { backupCalls++; return bak(); });\nassert(backupCalls === 0, \"Don't call backup() if primary() works.\");",
"h": "try { return await primary(); } catch { try { return await backup(); } catch (err) { throw new Error(\"Both sources failed\", { cause: err }); } }",
"s": "async function loadWithFallback(primary, backup) {\n  try {\n    return await primary();\n  } catch {\n    try {\n      return await backup();\n    } catch (err) {\n      throw new Error(\"Both sources failed\", { cause: err });\n    }\n  }\n}",
"deeper": "<p>Error handling is about deciding <em>where</em> errors are handled. A useful split: low-level functions throw specific errors; mid-level code adds context (wrapping with <code>cause</code>); top-level code (a route handler, a UI event handler) catches, logs with full detail, and shows the user something friendly.</p>\n<p>Browsers fire an <code>unhandledrejection</code> event on <code>window</code> for rejections nobody caught: production apps listen for it (and <code>error</code>) to report bugs to monitoring tools like Sentry.</p>\n<p>Not every failure should be retried: a 404 (not found) won't fix itself, while a network blip or a 503 (temporarily unavailable) might. The retries lesson builds on this distinction.</p>",
"terms": [
[
"try...catch with await",
"Catches rejected promises at the await."
],
[
"propagate",
"Let an error pass up to the caller."
],
[
"fallback",
"An alternative used when the main approach fails."
],
[
"fire-and-forget",
"Starting async work without awaiting or catching it."
],
[
"return await",
"Awaiting inside try so catch can handle the rejection."
]
],
"mistakes": [
"Forgetting that an async function's thrown error becomes a rejection the caller must handle.",
"return promise inside try (the catch can't see its rejection); use return await.",
"Catching errors and silently returning undefined, hiding failures."
],
"recap": [
"await + try...catch handles async errors like sync ones.",
"Catch where you can act; otherwise let errors propagate.",
"Every promise needs a handler somewhere.",
"Wrap with { cause } to add context."
],
"qs": [
{
"q": "What does this print?",
"w": "The thrown error rejects f's promise, and await rethrows it.",
"p": 1,
"c": "async function f() { throw new Error(\"nope\"); }\ntry { await f(); } catch (e) { console.log(\"caught\", e.message); }",
"a": "caught nope"
},
{
"q": "What does this print?",
"w": "Throwing in an async function rejects its promise rather than throwing immediately.",
"p": 1,
"c": "async function f() { throw new Error(\"x\"); }\nconst p = f();\nconsole.log(p instanceof Promise);\np.catch(() => {});",
"a": "true"
},
{
"q": "What does this print?",
"w": "Only return await lets the local catch see the rejection.",
"p": 1,
"c": "async function risky() { throw new Error(\"bad\"); }\nasync function a() { try { return risky(); } catch { return \"handled\"; } }\nasync function b() { try { return await risky(); } catch { return \"handled\"; } }\nconsole.log(await b(), await a().catch(() => \"escaped\"));",
"a": "handled escaped"
},
{
"q": "Where should you catch an async error?",
"w": "Otherwise let it propagate.",
"o": [
"Where you can do something useful about it",
"Immediately, in every function",
"Never; let the app crash"
],
"a": 0
},
{
"q": "Which window event reports promise rejections nobody handled?",
"w": "Monitoring tools listen for it.",
"a": "unhandledrejection"
},
{
"q": "Should a 404 Not Found response usually be retried?",
"w": "Retry temporary failures like timeouts and 503s.",
"o": [
"Yes, always retry errors",
"No, it won't fix itself"
],
"a": 1
}
]
},
{
"t": "Running tasks together",
"m": 14,
"b": "<p>When tasks don't depend on each other, start them all and wait for them together. JavaScript has four combinators:</p>\n<ul><li><code>Promise.all(promises)</code>: waits for all; resolves to an array of results <em>in the original order</em>. Rejects as soon as any one rejects (\"fail fast\").</li><li><code>Promise.allSettled(promises)</code>: waits for all, never rejects; gives <code>{ status: \"fulfilled\", value }</code> or <code>{ status: \"rejected\", reason }</code> for each.</li><li><code>Promise.race(promises)</code>: settles like whichever settles first (useful for timeouts).</li><li><code>Promise.any(promises)</code>: resolves with the first <em>success</em>; rejects with an <code>AggregateError</code> only if all fail (useful for \"fastest mirror\").</li></ul>\n<pre><code>const [user, posts, settings] = await Promise.all([\n  getUser(id), getPosts(id), getSettings(id),\n]);</code></pre>\n<p>Use <code>all</code> when you need every result; <code>allSettled</code> when partial results are fine (a dashboard where one widget can fail); <code>any</code> for redundancy; <code>race</code> for deadlines.</p>\n<p>Starting hundreds of requests at once can overwhelm a server or get you rate-limited. For big lists, limit how many run at a time (you'll build that in the retries lesson).</p>",
"ex": "const wait = (ms, v, fail) => new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error(v)) : res(v)), ms));\nconst t = Date.now();\nconsole.log(await Promise.all([wait(300, \"a\"), wait(100, \"b\"), wait(200, \"c\")]), Date.now() - t, \"ms\");\nconst settled = await Promise.allSettled([wait(50, \"ok\"), wait(80, \"down\", true)]);\nconsole.log(settled.map((s) => (s.status === \"fulfilled\" ? s.value : `failed: ${s.reason.message}`)));\nconsole.log(await Promise.race([wait(200, \"slow\"), wait(50, \"fast\")]));\nconsole.log(await Promise.any([wait(50, \"mirror 1 down\", true), wait(120, \"mirror 2\")]));\ntry {\n  await Promise.all([wait(50, \"fine\"), wait(60, \"broken\", true)]);\n} catch (err) {\n  console.log(\"all failed fast:\", err.message);\n}",
"task": "<p>Write <code>loadWidgets(loaders)</code>: <code>loaders</code> is an object like <code>{ weather: fn, news: fn }</code> where each value returns a promise. Run them all <strong>in parallel</strong> and return an object with the same keys: the value if it succeeded, or <code>{ error: message }</code> if it failed. One failure mustn't stop the others.</p>",
"st": "async function loadWidgets(loaders) {\n}",
"ck": "assert(typeof loadWidgets === \"function\", \"Keep the function name loadWidgets.\");\nconst wait = (ms, v, fail) => new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error(v)) : res(v)), ms));\nconst t0 = Date.now();\nconst r = await loadWidgets({ weather: () => wait(100, \"Sunny\"), news: () => wait(100, \"Offline\", true), steps: () => wait(100, 8000) });\nconst took = Date.now() - t0;\nassert(r.weather === \"Sunny\" && r.steps === 8000, \"Successful widgets should hold their values.\");\nassert(r.news && r.news.error === \"Offline\", \"A failed widget should become { error: \\\"Offline\\\" }.\");\nassert(took < 180, \"Run the loaders in parallel (took \" + took + \" ms; three 100 ms loaders should take about 100 ms).\");\nassert(JSON.stringify(await loadWidgets({})) === \"{}\", \"No loaders → {}.\");",
"h": "const keys = Object.keys(loaders); const results = await Promise.allSettled(keys.map((k) => loaders[k]())); then build the object from keys and results.",
"s": "async function loadWidgets(loaders) {\n  const keys = Object.keys(loaders);\n  const results = await Promise.allSettled(keys.map((k) => loaders[k]()));\n  const out = {};\n  keys.forEach((k, i) => {\n    const r = results[i];\n    out[k] = r.status === \"fulfilled\" ? r.value : { error: r.reason.message };\n  });\n  return out;\n}",
"deeper": "<p><code>Promise.all</code> doesn't cancel the other tasks when one fails; they keep running, their results are just ignored. To actually stop work, pass an <code>AbortSignal</code> (two lessons on) and abort it on failure.</p>\n<p>The results array keeps input order, not completion order. If you want results as they arrive, loop and handle each promise's <code>then</code> separately, or use an async iterator.</p>\n<p>Browsers limit simultaneous connections per server (about six with HTTP/1.1; HTTP/2 multiplexes many requests over one connection). Even so, servers rate-limit clients, so production code caps concurrency, typically 4–10 requests at a time.</p>",
"terms": [
[
"Promise.all",
"All results in order, or the first rejection."
],
[
"Promise.allSettled",
"Every outcome, never rejects."
],
[
"Promise.race",
"The first to settle, success or failure."
],
[
"Promise.any",
"The first success; AggregateError if all fail."
],
[
"concurrency",
"Several tasks in progress at once."
],
[
"fail fast",
"Stopping at the first error."
]
],
"mistakes": [
"Awaiting independent requests one by one.",
"Using Promise.all when partial failure is acceptable.",
"Expecting Promise.all to cancel the remaining work on failure."
],
"recap": [
"all: everything or nothing; allSettled: every outcome.",
"race: first to settle; any: first success.",
"Results come back in input order.",
"Cap concurrency for large batches."
],
"qs": [
{
"q": "What does this print?",
"w": "Non-promise values are treated as already resolved.",
"p": 1,
"c": "const r = await Promise.all([Promise.resolve(1), 2, Promise.resolve(3)]);\nconsole.log(r.join(\"\"));",
"a": "123"
},
{
"q": "What does this print?",
"w": "allSettled never rejects; it reports each outcome.",
"p": 1,
"c": "const r = await Promise.allSettled([Promise.resolve(\"a\"), Promise.reject(new Error(\"b\"))]);\nconsole.log(r.map((x) => x.status).join(\",\"));",
"a": "fulfilled,rejected"
},
{
"q": "What does this print?",
"w": "race settles with the first one.",
"p": 1,
"c": "const slow = new Promise((r) => setTimeout(() => r(\"slow\"), 100));\nconst fast = new Promise((r) => setTimeout(() => r(\"fast\"), 10));\nconsole.log(await Promise.race([slow, fast]));",
"a": "fast"
},
{
"q": "Which combinator resolves with the first success and ignores failures unless all fail?",
"w": "race would settle with a failure if it came first.",
"o": [
"Promise.race",
"Promise.any",
"Promise.all"
],
"a": 1
},
{
"q": "In what order are Promise.all's results?",
"w": "Input order, regardless of timing.",
"o": [
"The order the promises were given",
"The order they finished",
"Random"
],
"a": 0
},
{
"q": "What error does Promise.any reject with when every promise fails?",
"w": "It holds all the individual errors.",
"a": "AggregateError"
}
]
},
{
"t": "Talking to servers: HTTP and fetch",
"m": 18,
"b": "<p>Web apps get data from servers over <strong>HTTP</strong>. A request has a <strong>method</strong> (<code>GET</code> to read, <code>POST</code> to create, <code>PUT</code>/<code>PATCH</code> to update, <code>DELETE</code> to remove), a <strong>URL</strong>, <strong>headers</strong> (metadata like <code>Content-Type</code> or an auth token) and sometimes a <strong>body</strong>. The response has a <strong>status code</strong> (<code>200</code> OK, <code>201</code> Created, <code>404</code> Not Found, <code>401</code> Unauthorized, <code>500</code> Server Error), headers, and a body, usually JSON.</p>\n<p><code>fetch</code> is the browser's (and Node's) built-in way to make requests:</p>\n<pre><code>const res = await fetch(\"https://api.example.com/users/1\");\nif (!res.ok) throw new Error(`HTTP ${res.status}`);   // fetch doesn't throw on 404/500!\nconst user = await res.json();\n\nawait fetch(\"/api/posts\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ title: \"Hello\" }),\n});</code></pre>\n<p>Two traps: <code>fetch</code> only rejects on <em>network</em> failure; HTTP errors like 404 resolve normally, so <strong>always check <code>res.ok</code></strong>. And <code>res.json()</code> is itself async.</p>\n<p>These lessons use <code>mockFetch</code>, a stand-in that behaves like <code>fetch</code> (same <code>Response</code> objects, simulated delays) so they work offline. The Mac mission uses the real thing.</p>",
"ex": "const db = { \"/users/1\": { id: 1, name: \"Ada\" } };\nasync function mockFetch(url, options = {}) {\n  await new Promise((r) => setTimeout(r, 150));\n  if (options.method === \"POST\") {\n    return new Response(JSON.stringify({ id: 2, ...JSON.parse(options.body) }), { status: 201, headers: { \"Content-Type\": \"application/json\" } });\n  }\n  if (!(url in db)) return new Response(JSON.stringify({ error: \"Not found\" }), { status: 404 });\n  return new Response(JSON.stringify(db[url]), { status: 200, headers: { \"Content-Type\": \"application/json\" } });\n}\n\nconst res = await mockFetch(\"/users/1\");\nconsole.log(res.status, res.ok, res.headers.get(\"Content-Type\"));\nconsole.log(await res.json());\n\nconst missing = await mockFetch(\"/users/99\");\nconsole.log(missing.status, missing.ok);\n\nconst created = await mockFetch(\"/users\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ name: \"Grace\" }) });\nconsole.log(created.status, await created.json());",
"task": "<p>Write <code>getJSON(url)</code> using the provided <code>mockFetch</code>: return the parsed JSON body when the response is OK; otherwise throw an <code>Error</code> whose message is <code>HTTP 404</code> (the real status) and which has a <code>status</code> property.</p>",
"st": "const db = { \"/menu\": [{ name: \"Tea\", price: 4 }], \"/broken\": null };\nasync function mockFetch(url) {\n  await new Promise((r) => setTimeout(r, 100));\n  if (url === \"/broken\") return new Response(\"Server error\", { status: 500 });\n  if (!(url in db)) return new Response(\"Not found\", { status: 404 });\n  return new Response(JSON.stringify(db[url]), { status: 200, headers: { \"Content-Type\": \"application/json\" } });\n}\n\nasync function getJSON(url) {\n}",
"ck": "assert(typeof getJSON === \"function\", \"Keep the function name getJSON.\");\nconst menu = await getJSON(\"/menu\");\nassert(Array.isArray(menu) && menu[0].name === \"Tea\", \"getJSON(\\\"/menu\\\") should return the parsed array.\");\nlet e = null; try { await getJSON(\"/nope\"); } catch (err) { e = err; }\nassert(e instanceof Error && e.message === \"HTTP 404\" && e.status === 404, \"A 404 should throw Error(\\\"HTTP 404\\\") with status 404.\");\nlet e2 = null; try { await getJSON(\"/broken\"); } catch (err) { e2 = err; }\nassert(e2 && e2.message === \"HTTP 500\" && e2.status === 500, \"A 500 should throw Error(\\\"HTTP 500\\\") with status 500.\");\nassert(/\\.ok/.test(src), \"Check res.ok.\");",
"h": "const res = await mockFetch(url); if (!res.ok) { const err = new Error(`HTTP ${res.status}`); err.status = res.status; throw err; } return res.json();",
"s": "const db = { \"/menu\": [{ name: \"Tea\", price: 4 }], \"/broken\": null };\nasync function mockFetch(url) {\n  await new Promise((r) => setTimeout(r, 100));\n  if (url === \"/broken\") return new Response(\"Server error\", { status: 500 });\n  if (!(url in db)) return new Response(\"Not found\", { status: 404 });\n  return new Response(JSON.stringify(db[url]), { status: 200, headers: { \"Content-Type\": \"application/json\" } });\n}\n\nasync function getJSON(url) {\n  const res = await mockFetch(url);\n  if (!res.ok) {\n    const err = new Error(`HTTP ${res.status}`);\n    err.status = res.status;\n    throw err;\n  }\n  return res.json();\n}",
"deeper": "<p><strong>REST</strong> is the common style for HTTP APIs: URLs name resources (<code>/users/1/posts</code>), methods say what to do with them. <strong>GraphQL</strong> is an alternative where the client sends one query describing exactly the data it wants. Both usually speak JSON.</p>\n<p>Browsers enforce the <strong>same-origin policy</strong>: a page can only read responses from another origin if that server allows it with <strong>CORS</strong> headers (<code>Access-Control-Allow-Origin</code>). CORS errors are a rite of passage; the fix is always on the server, not in your <code>fetch</code> call.</p>\n<p>Never put secret API keys in browser code: anyone can read them in DevTools. Call third-party APIs from your own server (Level 6), which adds the key safely. Public keys designed for browsers (like map tiles) are the exception.</p>",
"terms": [
[
"HTTP",
"The protocol browsers and servers use to exchange requests and responses."
],
[
"method",
"GET, POST, PUT, PATCH, DELETE: what the request does."
],
[
"status code",
"A number summarising the result: 2xx success, 4xx client error, 5xx server error."
],
[
"fetch",
"The built-in function for making HTTP requests."
],
[
"res.ok",
"True for 2xx statuses."
],
[
"CORS",
"Cross-Origin Resource Sharing: server headers that allow cross-site requests."
]
],
"mistakes": [
"Assuming fetch rejects on 404 or 500; check res.ok.",
"Forgetting to await res.json().",
"Sending objects as the body without JSON.stringify and a Content-Type header."
],
"recap": [
"Requests: method, URL, headers, body. Responses: status, headers, body.",
"Check res.ok; fetch only rejects on network failure.",
"await res.json() parses the body.",
"Keep secret keys on the server."
],
"mac": "<p>Use real APIs from Node or your browser's console: <code>const res = await fetch(\"https://api.github.com/users/octocat\"); console.log((await res.json()).public_repos);</code>. Then try Open-Meteo, a free weather API that needs no key: <code>https://api.open-meteo.com/v1/forecast?latitude=38.58&amp;longitude=-121.49&amp;current=temperature_2m</code>.</p>",
"qs": [
{
"q": "Which HTTP method is used to read data?",
"w": "POST creates; PUT/PATCH update.",
"o": [
"GET",
"POST",
"PUT"
],
"a": 0
},
{
"q": "Does fetch reject its promise for a 404 response?",
"w": "It only rejects on network failure.",
"o": [
"Yes",
"No, it resolves; you must check res.ok"
],
"a": 1
},
{
"q": "What does this print?",
"w": "ok is true only for 200–299.",
"p": 1,
"c": "const res = new Response(JSON.stringify({ a: 1 }), { status: 404 });\nconsole.log(res.ok, res.status);",
"a": "false 404"
},
{
"q": "What does this print?",
"w": "res.json() is async and parses the body.",
"p": 1,
"c": "const res = new Response('{\"n\": 42}', { status: 200 });\nconst data = await res.json();\nconsole.log(data.n + 1);",
"a": "43"
},
{
"q": "What do 5xx status codes mean?",
"w": "4xx = client's problem, 5xx = server's.",
"o": [
"The server had an error",
"The request was invalid",
"Success"
],
"a": 0
},
{
"q": "Which mechanism lets a server allow requests from other websites?",
"w": "The fix for CORS errors is on the server.",
"a": [
"CORS",
"Cross-Origin Resource Sharing"
]
}
]
},
{
"t": "Cancelling and timeouts",
"m": 14,
"b": "<p>Users navigate away, type a new search before the old one returns, or a server hangs. Async work should be <strong>cancellable</strong>. The standard tool is <code>AbortController</code>:</p>\n<pre><code>const controller = new AbortController();\nfetch(url, { signal: controller.signal });  // pass the signal\ncontroller.abort();                         // cancel: fetch rejects with an AbortError</code></pre>\n<ul><li>The <strong>controller</strong> does the cancelling; its <strong>signal</strong> is passed to whatever should be cancellable.</li><li><code>signal.aborted</code> tells you if it's been cancelled; <code>signal.addEventListener(\"abort\", ...)</code> runs cleanup; <code>signal.throwIfAborted()</code> stops your own long-running functions.</li><li><code>AbortSignal.timeout(5000)</code> creates a signal that aborts itself after 5 seconds.</li><li>The same signal works with <code>fetch</code>, event listeners, streams and many Node APIs.</li></ul>\n<p>A classic use: in search-as-you-type, abort the previous request when a new one starts, so an old slow response can't overwrite newer results (a <strong>race condition</strong>).</p>",
"ex": "const wait = (ms, signal) => new Promise((resolve, reject) => {\n  const t = setTimeout(resolve, ms);\n  signal?.addEventListener(\"abort\", () => {\n    clearTimeout(t);\n    reject(new DOMException(\"Aborted\", \"AbortError\"));\n  });\n});\nconst controller = new AbortController();\nsetTimeout(() => controller.abort(), 100);\ntry {\n  await wait(1000, controller.signal);\n  console.log(\"finished\");\n} catch (err) {\n  console.log(err.name, \"after about 100 ms\");\n}\nconsole.log(controller.signal.aborted);",
"task": "<p>Make <code>search</code> cancel the previous search whenever a new one starts. It should return the results, or <code>null</code> if it was cancelled. Use an <code>AbortController</code> stored outside the function and the provided cancellable <code>slowLookup(query, signal)</code>.</p>",
"st": "function slowLookup(query, signal) {\n  return new Promise((resolve, reject) => {\n    const t = setTimeout(() => resolve([`${query} result`]), 200);\n    signal.addEventListener(\"abort\", () => {\n      clearTimeout(t);\n      reject(new DOMException(\"Aborted\", \"AbortError\"));\n    });\n  });\n}\n\nlet current = null;\nasync function search(query) {\n}",
"ck": "assert(typeof search === \"function\", \"Keep the function name search.\");\nconst p1 = search(\"j\"), p2 = search(\"ja\"), p3 = search(\"jav\");\nconst [r1, r2, r3] = await Promise.all([p1, p2, p3]);\nassert(r1 === null && r2 === null, \"Earlier searches should be cancelled and return null.\");\nassert(Array.isArray(r3) && r3[0] === \"jav result\", \"The latest search should return its results.\");\nconst solo = await search(\"java\");\nassert(solo && solo[0] === \"java result\", \"A search on its own should complete normally.\");\nassert(/AbortController/.test(src) && /abort\\(\\)/.test(src), \"Use an AbortController and call abort() on the previous one.\");",
"h": "current?.abort(); const controller = new AbortController(); current = controller; try { return await slowLookup(query, controller.signal); } catch (err) { if (err.name === \"AbortError\") return null; throw err; }",
"s": "function slowLookup(query, signal) {\n  return new Promise((resolve, reject) => {\n    const t = setTimeout(() => resolve([`${query} result`]), 200);\n    signal.addEventListener(\"abort\", () => {\n      clearTimeout(t);\n      reject(new DOMException(\"Aborted\", \"AbortError\"));\n    });\n  });\n}\n\nlet current = null;\nasync function search(query) {\n  current?.abort();\n  const controller = new AbortController();\n  current = controller;\n  try {\n    return await slowLookup(query, controller.signal);\n  } catch (err) {\n    if (err.name === \"AbortError\") return null;\n    throw err;\n  }\n}",
"deeper": "<p>Aborting a <code>fetch</code> stops the browser waiting and frees the connection, but the server may already have done the work. Cancellation is a client-side courtesy, not a guarantee that a request didn't happen; for purchases and other one-time actions, servers use idempotency keys so a retried request isn't processed twice.</p>\n<p><code>AbortSignal.any([a, b])</code> (2023) combines signals: abort when the user cancels <em>or</em> a timeout expires. Pass signals down through your functions the way you'd pass a cancellation token in other languages.</p>\n<p>Frameworks handle this pattern for you: React's effects clean up by aborting, and data libraries like TanStack Query cancel stale requests automatically.</p>",
"terms": [
[
"AbortController",
"An object that can cancel async work via its signal."
],
[
"AbortSignal",
"The token passed to cancellable operations."
],
[
"AbortError",
"The error name when an operation is aborted."
],
[
"race condition",
"A bug where the result depends on which async task finishes first."
],
[
"AbortSignal.timeout",
"A signal that aborts itself after a delay."
]
],
"mistakes": [
"Letting an old slow response overwrite newer data.",
"Treating AbortError like a real failure and showing an error message.",
"Reusing an AbortController after aborting it (create a new one each time)."
],
"recap": [
"AbortController cancels; pass its signal to the work.",
"Abort stale requests when new ones start.",
"Treat AbortError as \"cancelled\", not \"failed\".",
"AbortSignal.timeout adds deadlines."
],
"qs": [
{
"q": "What does this print?",
"w": "The signal reports that it was aborted.",
"p": 1,
"c": "const c = new AbortController();\nc.abort();\nconsole.log(c.signal.aborted);",
"a": "true"
},
{
"q": "What does this print?",
"w": "Abort listeners run when abort() is called.",
"p": 1,
"c": "const c = new AbortController();\nc.signal.addEventListener(\"abort\", () => console.log(\"cleanup\"));\nc.abort();",
"a": "cleanup"
},
{
"q": "What is the error's name when a fetch is cancelled?",
"w": "Check err.name === \"AbortError\".",
"a": "AbortError"
},
{
"q": "Why abort the previous search request when a new one starts?",
"w": "It prevents a race condition.",
"o": [
"So an old slow response can't overwrite newer results",
"To save the server's CPU only",
"Browsers allow only one request at a time"
],
"a": 0
},
{
"q": "Which creates a signal that aborts itself after a delay?",
"w": "Handy for fetch deadlines.",
"o": [
"AbortSignal.timeout(ms)",
"new AbortController(ms)",
"signal.delay(ms)"
],
"a": 0
},
{
"q": "Can you reuse an AbortController after calling abort()?",
"w": "Its signal stays aborted.",
"o": [
"Yes",
"No, create a new one"
],
"a": 1
}
]
},
{
"t": "Async iteration",
"m": 14,
"b": "<p>Some data arrives in pieces over time: pages of API results, chunks of a file, messages from a server. <strong>Async iterables</strong> let you loop over them with <code>for await...of</code>:</p>\n<pre><code>for await (const page of fetchPages(\"/api/orders\")) {\n  render(page);\n}</code></pre>\n<p>The easiest way to make one is an <strong>async generator</strong>, <code>async function*</code>, which can both <code>await</code> and <code>yield</code>:</p>\n<pre><code>async function* fetchPages(url) {\n  let next = url;\n  while (next) {\n    const res = await fetch(next);\n    const body = await res.json();\n    yield body.items;\n    next = body.nextPage; // null when there are no more pages\n  }\n}</code></pre>\n<p>The consumer pulls one piece at a time and the producer only fetches when asked, so you can stop early with <code>break</code> (no wasted requests) and memory stays small however big the total is.</p>\n<p>Streams in browsers and Node (<code>response.body</code>, <code>fs.createReadStream</code>) are async iterables too, and ES2024's <code>Array.fromAsync</code> collects one into an array.</p>",
"ex": "const pages = { 1: { items: [\"a\", \"b\"], next: 2 }, 2: { items: [\"c\"], next: 3 }, 3: { items: [\"d\", \"e\"], next: null } };\nasync function mockPage(n) {\n  await new Promise((r) => setTimeout(r, 100));\n  return pages[n];\n}\nasync function* allItems() {\n  let n = 1, requests = 0;\n  while (n) {\n    const page = await mockPage(n);\n    requests++;\n    console.log(`(fetched page ${n})`);\n    yield* page.items;\n    n = page.next;\n  }\n}\nfor await (const item of allItems()) {\n  console.log(item);\n  if (item === \"c\") break;\n}\nconsole.log(await Array.fromAsync(allItems()));",
"task": "<p>Write an async generator <code>paginate(fetchPage)</code>: <code>fetchPage(cursor)</code> returns a promise of <code>{ items, next }</code>; start with cursor <code>null</code>, yield each item one at a time, and stop when <code>next</code> is <code>null</code>. Then write <code>firstMatching(fetchPage, test)</code> that returns the first item passing <code>test</code>, fetching no more pages than needed.</p>",
"st": "async function* paginate(fetchPage) {\n}\n\nasync function firstMatching(fetchPage, test) {\n}",
"ck": "assert(/async\\s+function\\s*\\*\\s*paginate/.test(src), \"paginate should be an async generator (async function*).\");\nconst data = { null: { items: [1, 2], next: \"b\" }, b: { items: [3, 4], next: \"c\" }, c: { items: [5], next: null } };\nlet calls = 0;\nconst fetchPage = async (cursor) => { calls++; await new Promise((r) => setTimeout(r, 20)); return data[cursor]; };\nconst all = [];\nfor await (const x of paginate(fetchPage)) all.push(x);\nassert(all.join() === \"1,2,3,4,5\" && calls === 3, \"paginate should yield 1, 2, 3, 4, 5 using 3 page fetches.\");\ncalls = 0;\nconst found = await firstMatching(fetchPage, (n) => n > 2);\nassert(found === 3, \"firstMatching(n > 2) should return 3.\");\nassert(calls === 2, \"It should stop after the page containing the match (2 fetches, got \" + calls + \").\");\ncalls = 0;\nassert((await firstMatching(fetchPage, (n) => n > 99)) === undefined && calls === 3, \"If nothing matches, return undefined after reading every page.\");",
"h": "paginate: let cursor = null; do { const page = await fetchPage(cursor); yield* page.items; cursor = page.next; } while (cursor !== null);   firstMatching: for await (const x of paginate(fetchPage)) if (test(x)) return x;",
"s": "async function* paginate(fetchPage) {\n  let cursor = null;\n  do {\n    const page = await fetchPage(cursor);\n    yield* page.items;\n    cursor = page.next;\n  } while (cursor !== null);\n}\n\nasync function firstMatching(fetchPage, test) {\n  for await (const item of paginate(fetchPage)) {\n    if (test(item)) return item;\n  }\n  return undefined;\n}",
"deeper": "<p>An async iterator's <code>next()</code> returns a <em>promise</em> of <code>{ value, done }</code>, and async iterables use the key <code>Symbol.asyncIterator</code>. <code>for await</code> also accepts plain iterables of promises, awaiting each in turn.</p>\n<p>Breaking out of a <code>for await</code> loop calls the generator's <code>return()</code>, running any <code>finally</code> blocks inside it: the place to close connections or file handles.</p>\n<p>Cursor-based pagination (\"give me items after this cursor\") is more reliable than page numbers when data changes between requests, which is why APIs like Stripe and GitHub's GraphQL use it.</p>",
"terms": [
[
"async iterable",
"An object you can loop over with for await...of."
],
[
"async generator",
"async function* that can await and yield."
],
[
"for await...of",
"Loops over async iterables, awaiting each value."
],
[
"pagination",
"Splitting results into pages fetched one at a time."
],
[
"cursor",
"A marker telling the API where the next page starts."
]
],
"mistakes": [
"Fetching every page up front when you might only need the first few.",
"Using for...of instead of for await...of on an async iterable.",
"Forgetting the stop condition, looping forever on the last page."
],
"recap": [
"async function* yields values over time.",
"for await...of consumes them one by one.",
"Break early to stop fetching.",
"Cursors make pagination robust."
],
"qs": [
{
"q": "What does this print?",
"w": "for await consumes the async generator.",
"p": 1,
"c": "async function* nums() { yield 1; yield 2; }\nlet total = 0;\nfor await (const n of nums()) total += n;\nconsole.log(total);",
"a": "3"
},
{
"q": "What does this print?",
"w": "Array.fromAsync collects an async iterable.",
"p": 1,
"c": "async function* g() { yield \"a\"; yield \"b\"; }\nconsole.log((await Array.fromAsync(g())).join(\"\"));",
"a": "ab"
},
{
"q": "What does this print?",
"w": "for await also awaits plain iterables of promises.",
"p": 1,
"c": "const ps = [Promise.resolve(1), Promise.resolve(2)];\nconst seen = [];\nfor await (const v of ps) seen.push(v);\nconsole.log(seen.join(\"+\"));",
"a": "1+2"
},
{
"q": "Which loop consumes an async iterable?",
"w": "Each value is awaited.",
"o": [
"for await...of",
"for...of",
"for...in"
],
"a": 0
},
{
"q": "What happens to unneeded pages when you break out of a for await loop over a paginating generator?",
"w": "The generator only fetches when asked.",
"o": [
"They're never fetched",
"They're fetched in the background",
"An error is thrown"
],
"a": 0
},
{
"q": "Which syntax declares an async generator?",
"w": "It can both await and yield.",
"a": [
"async function*",
"async function *"
]
}
]
},
{
"t": "Retries, backoff and rate limits",
"m": 16,
"b": "<p>Networks fail temporarily: a dropped Wi-Fi packet, a server restarting, a busy API. Robust apps <strong>retry</strong>, carefully:</p>\n<ul><li>Only retry errors that might fix themselves: network errors, timeouts, <code>429 Too Many Requests</code>, <code>503 Service Unavailable</code>. Never retry <code>400</code> or <code>404</code>.</li><li>Wait between attempts with <strong>exponential backoff</strong>: 200 ms, 400 ms, 800 ms, 1600 ms... so a struggling server gets breathing room.</li><li>Add <strong>jitter</strong> (a little randomness) so thousands of clients don't all retry at the same instant.</li><li>Cap the number of attempts and give up with a clear error.</li><li>Respect <code>Retry-After</code> headers on 429 responses.</li></ul>\n<p>The other side is <strong>limiting concurrency</strong>: when you have 500 things to fetch, run at most N at a time. A small pool function handles this:</p>\n<pre><code>async function mapLimit(items, limit, fn) {\n  const results = [];\n  let next = 0;\n  async function worker() {\n    while (next &lt; items.length) {\n      const i = next++;\n      results[i] = await fn(items[i]);\n    }\n  }\n  await Promise.all(Array.from({ length: limit }, worker));\n  return results;\n}</code></pre>",
"ex": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nlet attemptsSeen = 0;\nasync function flaky() {\n  attemptsSeen++;\n  if (attemptsSeen < 3) throw Object.assign(new Error(\"Service unavailable\"), { status: 503 });\n  return \"data!\";\n}\nasync function retry(fn, { attempts = 4, base = 200 } = {}) {\n  for (let i = 1; ; i++) {\n    try {\n      return await fn();\n    } catch (err) {\n      if (i >= attempts || err.status < 500) throw err;\n      const delay = base * 2 ** (i - 1);\n      console.log(`attempt ${i} failed (${err.message}); retrying in ${delay} ms`);\n      await wait(delay);\n    }\n  }\n}\nconsole.log(await retry(flaky));",
"task": "<p>Write <code>retry(fn, attempts, baseMs)</code>: call <code>fn()</code>; if it rejects with an error whose <code>status</code> is 429 or 500+ (or that has no <code>status</code>, meaning a network error), wait <code>baseMs × 2^(attempt−1)</code> and try again, up to <code>attempts</code> total tries. Errors with other statuses (like 404) must be thrown immediately. After the last attempt, throw the last error.</p>",
"st": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\n\nasync function retry(fn, attempts, baseMs) {\n}",
"ck": "assert(typeof retry === \"function\", \"Keep the function name retry.\");\nconst mk = (fails, status) => { let n = 0; return { calls: () => n, fn: async () => { n++; if (n <= fails) throw Object.assign(new Error(\"fail \" + n), status ? { status } : {}); return \"ok\"; } }; };\nconst a = mk(2, 503); const t0 = Date.now();\nassert((await retry(a.fn, 4, 100)) === \"ok\" && a.calls() === 3, \"Two 503 failures then success: 3 calls, result \\\"ok\\\".\");\nconst waited = Date.now() - t0;\nassert(waited >= 300 && waited < 450, \"Backoff should wait 100 then 200 ms (about 300 ms total), waited \" + waited + \".\");\nconst b = mk(5, 404); let eb = null; try { await retry(b.fn, 4, 50); } catch (e) { eb = e; }\nassert(eb && b.calls() === 1, \"A 404 should be thrown immediately without retrying.\");\nconst c = mk(9, 500); let ec = null; try { await retry(c.fn, 3, 10); } catch (e) { ec = e; }\nassert(ec && ec.message === \"fail 3\" && c.calls() === 3, \"After 3 attempts, throw the last error (fail 3).\");\nconst d = mk(1); assert((await retry(d.fn, 2, 10)) === \"ok\", \"Errors without a status (network errors) should be retried.\");\nconst e429 = mk(1, 429); assert((await retry(e429.fn, 2, 10)) === \"ok\", \"429 Too Many Requests should be retried.\");",
"h": "for (let i = 1; ; i++) { try { return await fn(); } catch (err) { const retryable = err.status === undefined || err.status === 429 || err.status >= 500; if (!retryable || i >= attempts) throw err; await wait(baseMs * 2 ** (i - 1)); } }",
"s": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\n\nasync function retry(fn, attempts, baseMs) {\n  for (let i = 1; ; i++) {\n    try {\n      return await fn();\n    } catch (err) {\n      const retryable = err.status === undefined || err.status === 429 || err.status >= 500;\n      if (!retryable || i >= attempts) throw err;\n      await wait(baseMs * 2 ** (i - 1));\n    }\n  }\n}",
"deeper": "<p>Retrying non-idempotent requests is dangerous: if a payment request timed out <em>after</em> the server charged the card, retrying charges again. APIs like Stripe accept an <strong>idempotency key</strong> header so the server recognises and ignores duplicates. GET, PUT and DELETE are idempotent by design; POST usually isn't.</p>\n<p>When a dependency is truly down, endless retries make things worse. A <strong>circuit breaker</strong> stops calling a failing service for a while after repeated failures, then lets a test request through. These patterns come from distributed systems engineering at companies like Netflix and Amazon.</p>\n<p>AWS's \"Exponential Backoff and Jitter\" article showed \"full jitter\" (wait a random time between 0 and the backoff) spreads retries best. A single line: <code>await wait(Math.random() * base * 2 ** attempt)</code>.</p>",
"terms": [
[
"retry",
"Trying a failed operation again."
],
[
"exponential backoff",
"Doubling the wait between attempts."
],
[
"jitter",
"Randomising waits so clients don't retry in sync."
],
[
"idempotent",
"Safe to repeat: doing it twice has the same effect as once."
],
[
"rate limit",
"A cap on how many requests a client may make."
],
[
"circuit breaker",
"Stopping calls to a failing service for a while."
]
],
"mistakes": [
"Retrying 4xx errors that can never succeed.",
"Retrying instantly in a tight loop, hammering the server.",
"Retrying non-idempotent requests (like payments) without an idempotency key."
],
"recap": [
"Retry only temporary failures (network, 429, 5xx).",
"Back off exponentially, with jitter, and cap attempts.",
"Limit concurrency with a small worker pool.",
"Make retried writes idempotent."
],
"qs": [
{
"q": "With a 100 ms base, how long is the wait before the 3rd attempt with exponential backoff (100, 200, ...)?",
"w": "Before attempt 2: 100 ms; before attempt 3: 200 ms.",
"o": [
"200 ms",
"300 ms",
"400 ms"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Each wait doubles.",
"p": 1,
"c": "const delays = [1, 2, 3, 4].map((i) => 100 * 2 ** (i - 1));\nconsole.log(delays.join(\" \"));",
"a": "100 200 400 800"
},
{
"q": "Which status should NOT be retried?",
"w": "Not found won't fix itself.",
"o": [
"503",
"429",
"404"
],
"a": 2
},
{
"q": "What's adding randomness to retry delays called?",
"w": "It stops clients retrying in lockstep.",
"a": "jitter"
},
{
"q": "What does idempotent mean?",
"w": "GET, PUT and DELETE are idempotent; POST usually isn't.",
"o": [
"Repeating it has the same effect as doing it once",
"It can never fail",
"It runs in parallel"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Two workers means at most two tasks at once.",
"p": 1,
"c": "let running = 0, peak = 0;\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\nasync function task() { running++; peak = Math.max(peak, running); await wait(10); running--; }\nconst items = [1, 2, 3, 4, 5, 6];\nlet next = 0;\nasync function worker() { while (next < items.length) { next++; await task(); } }\nawait Promise.all([worker(), worker()]);\nconsole.log(peak);",
"a": "2"
}
]
},
{
"t": "Workers and responsive pages",
"m": 14,
"b": "<p>JavaScript's single thread is shared with rendering and input, so heavy computation (parsing a huge file, image processing, complex calculations) freezes the page. Two fixes:</p>\n<p><strong>1. Chunk the work.</strong> Process a few hundred items, then yield to the event loop (<code>await new Promise((r) => setTimeout(r, 0))</code>, or <code>scheduler.yield()</code> in Chrome), then continue. The page stays responsive between chunks. Good when the work is splittable and you need the DOM.</p>\n<p><strong>2. Use a Web Worker.</strong> A worker runs a script on a <em>separate thread</em>. It can't touch the DOM, but it can compute freely, and it talks to the page by <strong>message passing</strong>:</p>\n<pre><code>// main.js\nconst worker = new Worker(\"crunch.js\", { type: \"module\" });\nworker.postMessage({ numbers: bigArray });\nworker.onmessage = (event) => console.log(\"result\", event.data);\n\n// crunch.js\nself.onmessage = (event) => {\n  const sum = event.data.numbers.reduce((a, b) => a + b, 0);\n  self.postMessage(sum);\n};</code></pre>\n<p>Messages are <strong>copied</strong> (with the structured clone algorithm), so the worker and page never share mutable state, which avoids whole categories of threading bugs. Node has the same idea in <code>worker_threads</code>. (This app runs your lessons in a worker, which is why an infinite loop can't freeze it.)</p>",
"ex": "const wait0 = () => new Promise((r) => setTimeout(r, 0));\nasync function sumInChunks(numbers, chunkSize) {\n  let total = 0, yields = 0;\n  for (let i = 0; i < numbers.length; i += chunkSize) {\n    for (const n of numbers.slice(i, i + chunkSize)) total += n;\n    await wait0();\n    yields++;\n  }\n  return { total, yields };\n}\nconst nums = Array.from({ length: 10000 }, (_, i) => i);\nconsole.log(await sumInChunks(nums, 2500));\n\nconst channel = new MessageChannel();\nchannel.port2.onmessage = (event) => {\n  console.log(\"received a copy:\", event.data, \"same object?\", event.data === original);\n  channel.port1.close();\n};\nconst original = { scores: [1, 2, 3] };\nchannel.port1.postMessage(original);\nawait new Promise((r) => setTimeout(r, 10));",
"task": "<p>Write <code>processInChunks(items, fn, chunkSize, onProgress)</code>: apply <code>fn</code> to every item and return the results array in order. After each chunk, call <code>onProgress(done, total)</code> and yield to the event loop with a 0 ms timer, so the page stays responsive.</p>",
"st": "async function processInChunks(items, fn, chunkSize, onProgress) {\n}",
"ck": "assert(typeof processInChunks === \"function\", \"Keep the function name processInChunks.\");\nconst progress = [];\nconst r = await processInChunks([1, 2, 3, 4, 5], (x) => x * 10, 2, (done, total) => progress.push(`${done}/${total}`));\nassert(Array.isArray(r) && r.join() === \"10,20,30,40,50\", \"Results should be [10, 20, 30, 40, 50] in order.\");\nassert(progress.join(\" \") === \"2/5 4/5 5/5\", \"onProgress should be called after each chunk: 2/5, 4/5, 5/5. Got \" + progress.join(\" \"));\nlet ticks = 0; const timer = setInterval(() => ticks++, 0);\nawait processInChunks(Array.from({ length: 50 }, (_, i) => i), (x) => x, 5, () => {});\nclearInterval(timer);\nassert(ticks > 0, \"Yield to the event loop between chunks (await a 0 ms setTimeout).\");\nassert((await processInChunks([], (x) => x, 3, () => {})).length === 0, \"An empty list returns [].\");",
"h": "for (let i = 0; i < items.length; i += chunkSize) { for (const item of items.slice(i, i + chunkSize)) results.push(fn(item)); onProgress(Math.min(i + chunkSize, items.length), items.length); await new Promise((r) => setTimeout(r, 0)); }",
"s": "async function processInChunks(items, fn, chunkSize, onProgress) {\n  const results = [];\n  for (let i = 0; i < items.length; i += chunkSize) {\n    for (const item of items.slice(i, i + chunkSize)) results.push(fn(item));\n    onProgress(Math.min(i + chunkSize, items.length), items.length);\n    await new Promise((r) => setTimeout(r, 0));\n  }\n  return results;\n}",
"deeper": "<p>Copying large data to a worker costs time; <strong>transferable</strong> objects (<code>ArrayBuffer</code>, <code>ImageBitmap</code>, streams) can instead be <em>moved</em> with zero copying: <code>worker.postMessage(buffer, [buffer])</code>. The sender loses access, so there's still no sharing.</p>\n<p>True shared memory exists (<code>SharedArrayBuffer</code> plus <code>Atomics</code>) for advanced cases like games and audio, but it requires special security headers since the Spectre CPU vulnerabilities, and brings classic threading hazards back.</p>\n<p>Other worker types: <strong>Service Workers</strong> sit between your page and the network (this app uses one to work offline), and <strong>Shared Workers</strong> are shared between tabs. Libraries like Comlink make workers feel like calling ordinary async functions.</p>",
"terms": [
[
"Web Worker",
"A script running on a separate thread, without DOM access."
],
[
"message passing",
"Communicating between threads by sending copies of data."
],
[
"postMessage",
"Sends a message to a worker or window."
],
[
"structured clone",
"The algorithm that copies messages (and powers structuredClone)."
],
[
"chunking",
"Splitting long work into pieces with yields in between."
],
[
"transferable",
"Data moved to a worker without copying."
]
],
"mistakes": [
"Trying to access document inside a worker.",
"Doing heavy work on the main thread and freezing the page.",
"Expecting changes to a message's object to appear on the other side (it's a copy)."
],
"recap": [
"Heavy work blocks the page's single thread.",
"Chunk work and yield, or move it to a Web Worker.",
"Workers communicate by copying messages.",
"Service Workers power offline apps."
],
"qs": [
{
"q": "Can a Web Worker change the page's DOM?",
"w": "It sends results back to the page instead.",
"o": [
"Yes",
"No, it has no access to document"
],
"a": 1
},
{
"q": "How are messages between a page and a worker passed?",
"w": "Structured clone copies them.",
"o": [
"They're copied",
"They share the same object",
"They're converted to strings only"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The structured clone algorithm makes an independent copy, just like worker messages.",
"p": 1,
"c": "const a = { list: [1] };\nconst b = structuredClone(a);\nb.list.push(2);\nconsole.log(a.list.length, b === a);",
"a": "1 false"
},
{
"q": "Which method sends data to a worker?",
"w": "And the worker replies with self.postMessage.",
"a": [
"postMessage",
"worker.postMessage",
"postMessage()"
]
},
{
"q": "What kind of worker lets web apps work offline?",
"w": "It intercepts network requests.",
"o": [
"Service Worker",
"Shared Worker",
"Web Worker"
],
"a": 0
},
{
"q": "What's splitting long work into pieces with pauses in between called?",
"w": "Yield to the event loop between chunks.",
"a": "chunking"
}
]
},
{
"t": "Types with JSDoc",
"m": 14,
"b": "<p>JavaScript checks types only when code runs, so mistakes like passing a string where a number is expected show up late, often in production. Large projects add <strong>static type checking</strong>: a tool reads your code and points out type errors as you type, before running anything.</p>\n<p>You can get this without leaving JavaScript, using <strong>JSDoc</strong> comments that VS Code's TypeScript engine understands:</p>\n<pre><code>// @ts-check\n\n/**\n * Total price in cents.\n * @param {{ price: number, qty: number }[]} items\n * @param {number} [taxRate=0] - optional, as a fraction\n * @returns {number}\n */\nfunction total(items, taxRate = 0) { ... }\n\ntotal(\"oops\"); // VS Code underlines this: string isn't an array</code></pre>\n<ul><li><code>// @ts-check</code> at the top turns checking on for the file.</li><li><code>@param {type} name</code> and <code>@returns {type}</code> describe functions; <code>@typedef</code> names a shape you reuse.</li><li>Types: <code>string</code>, <code>number</code>, <code>boolean</code>, <code>string[]</code>, <code>{ name: string }</code>, unions like <code>\"light\" | \"dark\"</code>, <code>?</code> for nullable.</li></ul>\n<p>The payoff: autocomplete everywhere, documentation that can't go stale, and whole classes of bugs caught instantly. <strong>TypeScript</strong> (a later course in this app) puts the same types directly in the syntax.</p>",
"ex": "// @ts-check\n/**\n * @typedef {{ name: string, minutes: number, done?: boolean }} Workout\n */\n\n/**\n * Total minutes of completed workouts.\n * @param {Workout[]} workouts\n * @returns {number}\n */\nfunction completedMinutes(workouts) {\n  return workouts.filter((w) => w.done).reduce((sum, w) => sum + w.minutes, 0);\n}\nconsole.log(completedMinutes([{ name: \"Legs\", minutes: 50, done: true }, { name: \"Run\", minutes: 30 }]));\n\n/** @param {\"light\" | \"dark\"} theme */\nfunction setTheme(theme) {\n  return `theme set to ${theme}`;\n}\nconsole.log(setTheme(\"dark\"));",
"task": "<p>Add JSDoc to <code>formatPrice</code>: a description line, <code>@param {number} cents</code>, <code>@param {string} [currency=\"USD\"]</code> and <code>@returns {string}</code>. Then make the function itself reject bad input at runtime: throw a <code>TypeError</code> if <code>cents</code> isn't an integer.</p>",
"st": "// @ts-check\n\nfunction formatPrice(cents, currency = \"USD\") {\n  return new Intl.NumberFormat(\"en-US\", { style: \"currency\", currency }).format(cents / 100);\n}",
"ck": "assert(typeof formatPrice === \"function\", \"Keep the function name formatPrice.\");\nassert(/\\/\\*\\*[\\s\\S]*@param\\s*\\{number\\}\\s*cents[\\s\\S]*@param\\s*\\{string\\}\\s*\\[currency(=[\"']?USD[\"']?)?\\][\\s\\S]*@returns\\s*\\{string\\}[\\s\\S]*\\*\\/\\s*function\\s+formatPrice/.test(src), \"Add a /** ... */ block above formatPrice with @param {number} cents, @param {string} [currency=\\\"USD\\\"] and @returns {string}.\");\nassert(formatPrice(1999) === \"$19.99\", \"formatPrice(1999) should return $19.99.\");\nlet e = null; try { formatPrice(\"1999\"); } catch (err) { e = err; }\nassert(e instanceof TypeError, \"formatPrice(\\\"1999\\\") should throw a TypeError.\");\nlet e2 = null; try { formatPrice(19.5); } catch (err) { e2 = err; }\nassert(e2 instanceof TypeError, \"Non-integer cents should throw a TypeError.\");",
"h": "/** Formats cents as currency. @param {number} cents ... */ and inside: if (!Number.isInteger(cents)) throw new TypeError(\"cents must be an integer\");",
"s": "// @ts-check\n\n/**\n * Formats a price in cents as a currency string.\n * @param {number} cents\n * @param {string} [currency=\"USD\"]\n * @returns {string}\n */\nfunction formatPrice(cents, currency = \"USD\") {\n  if (!Number.isInteger(cents)) throw new TypeError(\"cents must be an integer\");\n  return new Intl.NumberFormat(\"en-US\", { style: \"currency\", currency }).format(cents / 100);\n}",
"deeper": "<p>Static types (checked by tools before running) and runtime validation (checked as the program runs) do different jobs. Types catch mistakes in <em>your</em> code; validation protects against bad <em>data</em> from users, files and APIs, which types can't see. Libraries like Zod do both: define a schema once, get a type and a validator.</p>\n<p>Gradual typing lets you add types file by file. Many big projects (Svelte, webpack) use JSDoc types to avoid a TypeScript build step; most new projects use TypeScript directly. GitHub's Octoverse 2025 reported TypeScript as the most-used language on the platform, partly because types help AI coding tools.</p>\n<p>A proposal (\"type annotations as comments\") would let browsers ignore TypeScript-style annotations, so typed code could run without compilation. Node.js can already strip simple TypeScript types and run <code>.ts</code> files directly.</p>",
"terms": [
[
"static type checking",
"Finding type errors by analysing code without running it."
],
[
"JSDoc",
"Structured /** */ comments documenting types and behaviour."
],
[
"@ts-check",
"A comment enabling TypeScript's checker on a JavaScript file."
],
[
"@typedef",
"A JSDoc tag naming a reusable type."
],
[
"runtime validation",
"Checking data's shape and types while the program runs."
]
],
"mistakes": [
"Thinking JSDoc types stop bad data at runtime (they don't).",
"Writing types that don't match the code, so the docs lie.",
"Skipping validation of API responses because \"the types say it's fine\"."
],
"recap": [
"// @ts-check + JSDoc gives type checking in plain JavaScript.",
"@param, @returns and @typedef describe your code.",
"Types catch code mistakes; validation catches bad data.",
"TypeScript puts types in the syntax itself."
],
"qs": [
{
"q": "Which comment turns on type checking for a JavaScript file in VS Code?",
"w": "Put it at the top of the file.",
"a": [
"// @ts-check",
"@ts-check"
]
},
{
"q": "What does a JSDoc @param {number} annotation do when the program runs?",
"w": "Use runtime validation for real data.",
"o": [
"Nothing; it's a comment used by tools",
"Throws if the argument isn't a number",
"Converts the argument to a number"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The comment doesn't stop the string; JavaScript coerces it at runtime.",
"p": 1,
"c": "/** @param {number} n */\nfunction double(n) { return n * 2; }\nconsole.log(double(\"4\"));",
"a": "8"
},
{
"q": "Which JSDoc tag names a reusable type shape?",
"w": "@typedef {{ name: string }} User.",
"o": [
"@typedef",
"@type",
"@interface"
],
"a": 0
},
{
"q": "Why validate API responses even when your code is typed?",
"w": "Data from outside is untrusted.",
"o": [
"Types can't see what data actually arrives at runtime",
"Types slow code down",
"Validation replaces types"
],
"a": 0
},
{
"q": "What's JavaScript with types built into the syntax called?",
"w": "It compiles to JavaScript.",
"a": "TypeScript"
}
]
},
{
"t": "npm, packages and versions",
"m": 16,
"b": "<p>Modern JavaScript projects are built from <strong>packages</strong>: reusable code published to the <strong>npm</strong> registry, the world's largest software registry. Every project has a <code>package.json</code> describing it:</p>\n<pre><code>{\n  \"name\": \"recomp-tracker\",\n  \"version\": \"1.4.2\",\n  \"type\": \"module\",\n  \"scripts\": { \"dev\": \"vite\", \"test\": \"vitest\", \"build\": \"vite build\" },\n  \"dependencies\": { \"date-fns\": \"^3.6.0\" },\n  \"devDependencies\": { \"vite\": \"^5.4.0\", \"vitest\": \"^2.0.0\" }\n}</code></pre>\n<ul><li><code>npm install date-fns</code> adds a dependency; <code>npm install -D vitest</code> adds a development-only one. Packages land in <code>node_modules</code> (never commit that folder).</li><li><code>package-lock.json</code> records the exact versions installed so everyone gets the same ones. Commit it.</li><li><code>npm run dev</code> runs a script; <code>npx tool</code> runs a package's command without installing it globally.</li></ul>\n<p>Versions follow <strong>semantic versioning</strong> (semver), <code>MAJOR.MINOR.PATCH</code>: bump PATCH for bug fixes, MINOR for new backwards-compatible features, MAJOR for breaking changes. <code>^3.6.0</code> means \"any 3.x.y from 3.6.0 up\"; <code>~3.6.0</code> means \"3.6.x only\".</p>\n<p>Front-end projects use a <strong>bundler/dev server</strong> like <strong>Vite</strong> to combine modules, process TypeScript and CSS, and reload instantly; <strong>ESLint</strong> and <strong>Prettier</strong> keep code correct and consistent; <strong>Vitest</strong> or <strong>Jest</strong> run tests.</p>",
"ex": "function parse(v) {\n  const [major, minor, patch] = v.split(\".\").map(Number);\n  return { major, minor, patch };\n}\nfunction satisfiesCaret(version, range) {\n  const v = parse(version), r = parse(range.slice(1));\n  if (v.major !== r.major) return false;\n  if (v.minor !== r.minor) return v.minor > r.minor;\n  return v.patch >= r.patch;\n}\nfor (const v of [\"3.6.0\", \"3.9.2\", \"3.5.9\", \"4.0.0\"]) {\n  console.log(`${v} satisfies ^3.6.0?`, satisfiesCaret(v, \"^3.6.0\"));\n}",
"task": "<p>Write <code>bump(version, type)</code> following semver: <code>\"patch\"</code> increments PATCH; <code>\"minor\"</code> increments MINOR and resets PATCH to 0; <code>\"major\"</code> increments MAJOR and resets the others. Throw an <code>Error</code> for any other type. <code>bump(\"1.4.2\", \"minor\")</code> → <code>\"1.5.0\"</code>.</p>",
"st": "function bump(version, type) {\n}",
"ck": "assert(typeof bump === \"function\", \"Keep the function name bump.\");\nassert(bump(\"1.4.2\", \"patch\") === \"1.4.3\", \"bump(\\\"1.4.2\\\", \\\"patch\\\") should be \\\"1.4.3\\\".\");\nassert(bump(\"1.4.2\", \"minor\") === \"1.5.0\", \"bump(\\\"1.4.2\\\", \\\"minor\\\") should be \\\"1.5.0\\\".\");\nassert(bump(\"1.4.2\", \"major\") === \"2.0.0\", \"bump(\\\"1.4.2\\\", \\\"major\\\") should be \\\"2.0.0\\\".\");\nassert(bump(\"0.9.9\", \"patch\") === \"0.9.10\", \"Numbers aren't single digits: 0.9.9 → 0.9.10.\");\nlet e = null; try { bump(\"1.0.0\", \"huge\"); } catch (err) { e = err; }\nassert(e instanceof Error, \"An unknown type should throw an Error.\");",
"h": "const [maj, min, pat] = version.split(\".\").map(Number); then return a template string for each case.",
"s": "function bump(version, type) {\n  const [major, minor, patch] = version.split(\".\").map(Number);\n  if (type === \"patch\") return `${major}.${minor}.${patch + 1}`;\n  if (type === \"minor\") return `${major}.${minor + 1}.0`;\n  if (type === \"major\") return `${major + 1}.0.0`;\n  throw new Error(`Unknown bump type: ${type}`);\n}",
"deeper": "<p>Dependencies are a <strong>supply chain</strong>: every package you install, and every package <em>it</em> installs, runs with your app's permissions. Attacks have hijacked popular packages to steal credentials. Defences: prefer well-maintained packages with few dependencies, run <code>npm audit</code>, review what you add, and keep the lockfile committed so builds are reproducible.</p>\n<p>The 2016 \"left-pad\" incident, when an 11-line package was unpublished and broke thousands of builds (including React's), showed how deep dependency trees go. npm now restricts unpublishing popular packages.</p>\n<p>Alternatives to npm's CLI include <strong>pnpm</strong> (fast, disk-efficient) and <strong>Yarn</strong>; <strong>Bun</strong> and <strong>Deno</strong> are newer runtimes with built-in package management and tooling. They all use the same npm registry.</p>",
"terms": [
[
"npm",
"The package registry and command-line tool for JavaScript packages."
],
[
"package.json",
"A project's manifest: name, scripts and dependencies."
],
[
"package-lock.json",
"Exact installed versions, for reproducible installs."
],
[
"semantic versioning",
"MAJOR.MINOR.PATCH, signalling breaking changes, features and fixes."
],
[
"devDependency",
"A package needed only for development (tests, build tools)."
],
[
"bundler",
"A tool combining modules and assets for the browser, like Vite."
]
],
"mistakes": [
"Committing node_modules.",
"Not committing package-lock.json.",
"Installing a package for something a few lines of your own code could do."
],
"recap": [
"package.json describes the project; npm installs packages into node_modules.",
"Commit the lockfile, never node_modules.",
"Semver: MAJOR breaking, MINOR features, PATCH fixes.",
"Every dependency is a security and maintenance responsibility."
],
"mac": "<p>On your Mac: <code>npm create vite@latest my-app</code> (choose Vanilla → JavaScript), then <code>cd my-app</code>, <code>npm install</code>, <code>npm run dev</code>. Open the address it prints: edit <code>main.js</code> and watch the page update instantly. Add ESLint with <code>npm init @eslint/config@latest</code>.</p>",
"qs": [
{
"q": "What does a MAJOR version bump signal?",
"w": "MAJOR.MINOR.PATCH.",
"o": [
"A breaking change",
"A bug fix",
"A new compatible feature"
],
"a": 0
},
{
"q": "Which versions does ^2.3.0 allow?",
"w": "The caret allows minor and patch updates.",
"o": [
"2.3.0 up to, but not including, 3.0.0",
"Only 2.3.x",
"Any version above 2.3.0, including 3.x"
],
"a": 0
},
{
"q": "What does this print?",
"w": "map(Number) turns the parts into numbers.",
"p": 1,
"c": "const [major, minor] = \"4.11.2\".split(\".\").map(Number);\nconsole.log(minor + 1);",
"a": "12"
},
{
"q": "Which file should you never commit to Git?",
"w": "It can be rebuilt with npm install.",
"o": [
"package.json",
"package-lock.json",
"node_modules"
],
"a": 2
},
{
"q": "Which command runs a package's CLI without installing it globally?",
"w": "e.g. npx serve.",
"a": "npx"
},
{
"q": "Which file records the exact installed versions of every dependency?",
"w": "Commit it for reproducible installs.",
"a": "package-lock.json"
}
]
},
{
"t": "Git and GitHub",
"m": 16,
"b": "<p><strong>Git</strong> is version control: it records snapshots of your project (<strong>commits</strong>) so you can see history, undo mistakes, work on features in parallel, and collaborate. Every professional team uses it; <strong>GitHub</strong> hosts Git repositories online (you already use it for your Netlify sites).</p>\n<p>The everyday loop in Terminal:</p>\n<pre><code>git status                 # what's changed?\ngit add app.js             # stage a change for the next commit\ngit commit -m \"Add filters to the task list\"\ngit push                   # upload commits to GitHub\ngit pull                   # download others' commits</code></pre>\n<ul><li>A <strong>branch</strong> is an independent line of work: <code>git switch -c add-search</code>. <code>main</code> stays stable while you experiment.</li><li>A <strong>pull request</strong> (PR) on GitHub proposes merging a branch, where teammates review the changes and automated checks run.</li><li>A <strong>merge conflict</strong> happens when two branches changed the same lines; Git marks them and you choose the right result.</li><li><code>.gitignore</code> lists files Git shouldn't track (<code>node_modules</code>, <code>.env</code> secrets, build output).</li></ul>\n<p>Good commits are small and focused, with messages that say <em>what and why</em> in the imperative: \"Fix crash when the cart is empty\", not \"stuff\".</p>",
"ex": "// Many teams use Conventional Commits: type(scope): summary\nconst examples = [\n  \"feat(cart): add discount codes\",\n  \"fix: prevent crash when the cart is empty\",\n  \"docs(readme): explain setup on macOS\",\n  \"added things\",\n];\nconst pattern = /^(feat|fix|docs|refactor|test|chore)(\\([\\w-]+\\))?: .+/;\nfor (const m of examples) console.log(pattern.test(m) ? \"✓\" : \"✗\", m);",
"task": "<p>Write <code>commitMessage(type, summary, scope)</code> that builds a Conventional Commit message: <code>\"fix(cart): handle empty carts\"</code>, or <code>\"fix: handle empty carts\"</code> when there's no scope. Allowed types are <code>feat, fix, docs, refactor, test, chore</code>; throw an <code>Error</code> for others. The summary must be trimmed, start with a lowercase letter, and have no trailing period (fix it rather than throwing); throw if it's empty.</p>",
"st": "const TYPES = [\"feat\", \"fix\", \"docs\", \"refactor\", \"test\", \"chore\"];\n\nfunction commitMessage(type, summary, scope) {\n}",
"ck": "assert(typeof commitMessage === \"function\", \"Keep the function name commitMessage.\");\nassert(commitMessage(\"fix\", \"handle empty carts\", \"cart\") === \"fix(cart): handle empty carts\", \"With a scope: fix(cart): handle empty carts\");\nassert(commitMessage(\"feat\", \"add search\") === \"feat: add search\", \"Without a scope: feat: add search\");\nassert(commitMessage(\"docs\", \"  Explain setup. \") === \"docs: explain setup\", \"Trim, lowercase the first letter, and drop a trailing period.\");\nlet e1 = null; try { commitMessage(\"stuff\", \"x\"); } catch (err) { e1 = err; }\nassert(e1 instanceof Error, \"An unknown type should throw.\");\nlet e2 = null; try { commitMessage(\"fix\", \"   \"); } catch (err) { e2 = err; }\nassert(e2 instanceof Error, \"An empty summary should throw.\");",
"h": "let s = summary.trim().replace(/\\.$/, \"\"); if (!s) throw ...; s = s[0].toLowerCase() + s.slice(1); return `${type}${scope ? `(${scope})` : \"\"}: ${s}`;",
"s": "const TYPES = [\"feat\", \"fix\", \"docs\", \"refactor\", \"test\", \"chore\"];\n\nfunction commitMessage(type, summary, scope) {\n  if (!TYPES.includes(type)) throw new Error(`Unknown commit type: ${type}`);\n  let s = summary.trim().replace(/\\.+$/, \"\");\n  if (!s) throw new Error(\"Summary is required\");\n  s = s[0].toLowerCase() + s.slice(1);\n  return `${type}${scope ? `(${scope})` : \"\"}: ${s}`;\n}",
"deeper": "<p>Git was created by Linus Torvalds in 2005 to manage the Linux kernel. Each commit stores a full snapshot and a pointer to its parent(s), identified by a SHA hash of its contents, which makes history tamper-evident and lets Git work fully offline.</p>\n<p>Undoing safely: <code>git restore file</code> discards uncommitted changes; <code>git revert &lt;commit&gt;</code> makes a new commit undoing an old one (safe on shared branches); <code>git reset</code> rewrites history (only on your own unshared branches). <code>git log --oneline --graph</code> shows history; <code>git bisect</code> finds the commit that introduced a bug.</p>\n<p>Automated checks on every PR (GitHub Actions running tests and linters) are called <strong>continuous integration (CI)</strong>; automatically deploying when main changes (as Netlify does for you) is <strong>continuous deployment (CD)</strong>.</p>",
"terms": [
[
"commit",
"A saved snapshot of the project with a message."
],
[
"branch",
"An independent line of development."
],
[
"pull request",
"A proposal to merge a branch, with review and checks."
],
[
"merge conflict",
"Overlapping changes Git can't combine automatically."
],
[
".gitignore",
"Files Git should not track."
],
[
"CI/CD",
"Automatically testing (and deploying) every change."
]
],
"mistakes": [
"Committing secrets like API keys (they stay in history even after deletion).",
"Giant commits mixing unrelated changes.",
"Rewriting history on a branch others have pulled."
],
"recap": [
"status, add, commit, push, pull: the everyday loop.",
"Branches isolate work; pull requests merge it with review.",
"Small commits with clear, imperative messages.",
"Never commit secrets or node_modules."
],
"mac": "<p>In your project folder: <code>git init</code>, create a <code>.gitignore</code> containing <code>node_modules</code>, then <code>git add .</code> and <code>git commit -m \"Initial commit\"</code>. Create a branch, make a change, commit, and switch back to see it disappear and reappear. Install GitHub Desktop or use <code>gh repo create</code> to publish it.</p>",
"qs": [
{
"q": "Which command stages a file for the next commit?",
"w": "Then commit, then push.",
"o": [
"git add",
"git commit",
"git push"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Conventional Commits follow type(scope): summary.",
"p": 1,
"c": "const ok = /^(feat|fix|docs)(\\([\\w-]+\\))?: .+/;\nconsole.log(ok.test(\"fix(cart): handle empty carts\"), ok.test(\"Fixed stuff\"));",
"a": "true false"
},
{
"q": "What happens if you commit an API key and then delete it in a later commit?",
"w": "History keeps everything.",
"o": [
"It's still in the history; rotate the key",
"It's gone completely",
"GitHub removes it automatically"
],
"a": 0
},
{
"q": "Which file lists things Git shouldn't track?",
"w": "node_modules, .env, build output.",
"a": [
".gitignore",
"gitignore"
]
},
{
"q": "What's a proposal to merge a branch, with review, called on GitHub?",
"w": "Teammates review and CI runs checks.",
"a": [
"pull request",
"a pull request",
"PR"
]
},
{
"q": "Which command safely undoes a pushed commit by adding a new commit?",
"w": "revert doesn't rewrite shared history.",
"o": [
"git revert",
"git reset --hard",
"git delete"
],
"a": 0
}
]
},
{
"t": "Level project: async data dashboard",
"m": 35,
"project": true,
"b": "<p>Build the data layer for a fitness dashboard that loads several sources in parallel, retries flaky ones, caches results, and reports partial failures.</p>\n<p><code>api(path)</code> is provided: it returns a promise of data or rejects with an error that has a <code>status</code>. Write:</p>\n<ul><li><code>fetchWithRetry(path, attempts = 3)</code>: calls <code>api(path)</code>, retrying errors with status <code>503</code> (only) using backoff of 100 ms then 200 ms, up to <code>attempts</code> tries.</li><li><code>cachedFetch(path)</code>: returns the cached result if the same path was fetched successfully in the last 60 seconds (use <code>Date.now()</code>); otherwise calls <code>fetchWithRetry</code> and caches successes. Two calls for the same path at the same time must share one request (cache the <em>promise</em>, and remove it if it fails).</li><li><code>loadDashboard()</code>: loads <code>/steps</code>, <code>/sleep</code> and <code>/weight</code> <strong>in parallel</strong> with <code>cachedFetch</code>, and returns <code>{ data: { steps, sleep, weight }, errors: [...] }</code> where failed sources are <code>null</code> in <code>data</code> and their paths are listed in <code>errors</code>.</li></ul>",
"ex": "const cache = new Map();\nasync function slowSquare(n) {\n  await new Promise((r) => setTimeout(r, 100));\n  return n * n;\n}\nfunction cached(n) {\n  if (!cache.has(n)) cache.set(n, slowSquare(n));\n  return cache.get(n);\n}\nconst t = Date.now();\nconsole.log(await Promise.all([cached(4), cached(4), cached(5)]), Date.now() - t, \"ms\");\nconsole.log(cache.size, \"entries; the two 4s shared one promise\");",
"task": "<p>Implement <code>fetchWithRetry</code>, <code>cachedFetch</code> and <code>loadDashboard</code>.</p>",
"st": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst calls = {};\nconst failuresLeft = { \"/sleep\": 2, \"/weight\": 99 };\nasync function api(path) {\n  calls[path] = (calls[path] ?? 0) + 1;\n  await wait(100);\n  if (failuresLeft[path] > 0) {\n    failuresLeft[path]--;\n    throw Object.assign(new Error(`${path} unavailable`), { status: path === \"/weight\" ? 500 : 503 });\n  }\n  return { \"/steps\": 8421, \"/sleep\": 7.5, \"/weight\": 181 }[path];\n}\n\nasync function fetchWithRetry(path, attempts = 3) {\n}\n\nconst cache = new Map();\nasync function cachedFetch(path) {\n}\n\nasync function loadDashboard() {\n}",
"ck": "for (const f of [fetchWithRetry, cachedFetch, loadDashboard]) assert(typeof f === \"function\", \"Define fetchWithRetry, cachedFetch and loadDashboard.\");\nconst t0 = Date.now();\nconst r = await loadDashboard();\nconst took = Date.now() - t0;\nassert(r && r.data && r.data.steps === 8421 && r.data.sleep === 7.5, \"steps and sleep should load (sleep after two 503 retries).\");\nassert(r.data.weight === null && Array.isArray(r.errors) && r.errors.join() === \"/weight\", \"weight fails with a 500 (not retried): data.weight null, errors [\\\"/weight\\\"].\");\nassert(calls[\"/sleep\"] === 3, \"/sleep should be called 3 times (2 failures + success), got \" + calls[\"/sleep\"]);\nassert(calls[\"/weight\"] === 1, \"A 500 must not be retried (/weight called \" + calls[\"/weight\"] + \" times).\");\nassert(took < 650, \"Load sources in parallel (took \" + took + \" ms).\");\nconst before = calls[\"/steps\"];\nawait loadDashboard();\nassert(calls[\"/steps\"] === before, \"A second load within 60 s should use the cache for /steps.\");\nassert(calls[\"/weight\"] === 2, \"Failures shouldn't be cached: /weight should be tried again.\");\nconst p1 = cachedFetch(\"/fresh-a\"), p2 = cachedFetch(\"/fresh-a\");\nawait Promise.allSettled([p1, p2]);\nassert(calls[\"/fresh-a\"] === 1, \"Two simultaneous calls for the same path should share one request.\");",
"h": "cachedFetch: const hit = cache.get(path); if (hit && Date.now() - hit.time < 60000) return hit.promise; const promise = fetchWithRetry(path); cache.set(path, { promise, time: Date.now() }); promise.catch(() => cache.delete(path)); return promise;",
"s": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst calls = {};\nconst failuresLeft = { \"/sleep\": 2, \"/weight\": 99 };\nasync function api(path) {\n  calls[path] = (calls[path] ?? 0) + 1;\n  await wait(100);\n  if (failuresLeft[path] > 0) {\n    failuresLeft[path]--;\n    throw Object.assign(new Error(`${path} unavailable`), { status: path === \"/weight\" ? 500 : 503 });\n  }\n  return { \"/steps\": 8421, \"/sleep\": 7.5, \"/weight\": 181 }[path];\n}\n\nasync function fetchWithRetry(path, attempts = 3) {\n  for (let i = 1; ; i++) {\n    try {\n      return await api(path);\n    } catch (err) {\n      if (err.status !== 503 || i >= attempts) throw err;\n      await wait(100 * 2 ** (i - 1));\n    }\n  }\n}\n\nconst cache = new Map();\nasync function cachedFetch(path) {\n  const hit = cache.get(path);\n  if (hit && Date.now() - hit.time < 60_000) return hit.promise;\n  const promise = fetchWithRetry(path);\n  cache.set(path, { promise, time: Date.now() });\n  promise.catch(() => cache.delete(path));\n  return promise;\n}\n\nasync function loadDashboard() {\n  const paths = [\"/steps\", \"/sleep\", \"/weight\"];\n  const results = await Promise.allSettled(paths.map(cachedFetch));\n  const data = {}, errors = [];\n  paths.forEach((path, i) => {\n    const key = path.slice(1);\n    if (results[i].status === \"fulfilled\") data[key] = results[i].value;\n    else { data[key] = null; errors.push(path); }\n  });\n  return { data, errors };\n}",
"deeper": "<p>Caching the promise rather than the value (\"request deduplication\") is how data libraries like TanStack Query and SWR avoid duplicate requests when several components ask for the same data at once. They add \"stale-while-revalidate\": show cached data immediately, refetch in the background, update when fresh data arrives.</p>\n<p>The hardest problem in caching is <strong>invalidation</strong>: knowing when cached data is out of date. Time-based expiry (60 seconds here) is simple; production apps also invalidate on writes (\"I just logged a workout, so refetch steps\").</p>\n<p>You've now built the core of a real data layer: parallel loading, retries with backoff, deduplication, caching, and graceful partial failure. The same structure works for your Recomp Tracker talking to a real API.</p>",
"terms": [
[
"request deduplication",
"Sharing one in-flight request among identical callers."
],
[
"cache invalidation",
"Deciding when cached data is stale."
],
[
"TTL",
"Time to live: how long a cache entry stays valid."
],
[
"graceful degradation",
"Showing what works when some parts fail."
],
[
"stale-while-revalidate",
"Serve cached data now, refresh in the background."
]
],
"mistakes": [
"Caching failures, so a temporary error sticks.",
"Caching values but not in-flight promises, causing duplicate requests.",
"Letting one failed source blank the whole dashboard."
],
"recap": [
"Load independent sources in parallel with allSettled.",
"Retry only retryable errors, with backoff.",
"Cache promises to deduplicate; remove failures.",
"Report partial failures instead of failing everything."
],
"mac": "<p>Point the same code at real APIs from Node: replace <code>api(path)</code> with a <code>fetch</code> to Open-Meteo for weather and a GitHub API call, then print a combined dashboard with <code>console.table</code>. Add a <code>--fresh</code> command-line flag (<code>process.argv.includes(\"--fresh\")</code>) that skips the cache.</p>",
"qs": [
{
"q": "What does this print?",
"w": "The two \"a\" calls share one promise.",
"p": 1,
"c": "const cache = new Map();\nlet n = 0;\nconst load = (k) => { if (!cache.has(k)) cache.set(k, Promise.resolve(++n)); return cache.get(k); };\nawait Promise.all([load(\"a\"), load(\"a\"), load(\"b\")]);\nconsole.log(n);",
"a": "2"
},
{
"q": "Why remove a cached promise when it rejects?",
"w": "Don't let errors stick.",
"o": [
"So a temporary failure isn't cached and can be retried",
"To save memory only",
"Rejected promises can't be stored"
],
"a": 0
},
{
"q": "What's the hardest problem in caching, according to the famous joke?",
"w": "\"There are only two hard things in computer science: cache invalidation and naming things.\"",
"o": [
"invalidation",
"storage",
"speed"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Failed sources become null instead of breaking everything.",
"p": 1,
"c": "const r = await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error(\"x\"))]);\nconst data = r.map((x) => (x.status === \"fulfilled\" ? x.value : null));\nconsole.log(JSON.stringify(data));",
"a": "[1,null]"
},
{
"q": "What does TTL stand for in caching?",
"w": "How long an entry stays valid.",
"a": "time to live"
},
{
"q": "Showing working parts of a page when some data fails is called...?",
"w": "Partial results beat a blank page.",
"o": [
"graceful degradation",
"fail fast",
"deduplication"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "const log = [];\nsetTimeout(() => log.push(2), 0);\nlog.push(1);\nawait null;\nlog.push(3);\nsetTimeout(() => console.log(log.join(\",\")), 5);",
"o": [
"1,3,2",
"1,2,3",
"3,1,2"
],
"a": "1,3,2",
"why": "await null resumes as a microtask, before the timer."
},
{
"c": "const p = Promise.resolve(1).then((x) => x + 1).then((x) => x * 3);\nconsole.log(await p);",
"o": [
"6",
"4",
"3"
],
"a": "6",
"why": "(1 + 1) × 3."
},
{
"c": "async function f() { return Promise.resolve(\"inner\"); }\nconsole.log(await f());",
"o": [
"inner",
"Promise { 'inner' }",
"undefined"
],
"a": "inner",
"why": "Returned promises are unwrapped."
},
{
"c": "const r = await Promise.any([Promise.reject(new Error(\"a\")), Promise.resolve(\"b\")]);\nconsole.log(r);",
"o": [
"b",
"a",
"AggregateError"
],
"a": "b",
"why": "any ignores failures if something succeeds."
},
{
"c": "let x = 0;\nconst p = new Promise((resolve) => { x = 1; resolve(); });\nconsole.log(x);",
"o": [
"1",
"0"
],
"a": "1",
"why": "The executor function runs immediately and synchronously."
},
{
"c": "const res = new Response(\"hello\", { status: 201 });\nconsole.log(res.ok, await res.text());",
"o": [
"true hello",
"false hello",
"true undefined"
],
"a": "true hello",
"why": "201 is in the 2xx range."
},
{
"c": "const c = new AbortController();\nconst before = c.signal.aborted;\nc.abort();\nconsole.log(before, c.signal.aborted);",
"o": [
"false true",
"true true",
"false false"
],
"a": "false true",
"why": "abort() flips the signal."
},
{
"c": "async function* g() { yield 1; yield 2; yield 3; }\nlet sum = 0;\nfor await (const n of g()) { if (n === 3) break; sum += n; }\nconsole.log(sum);",
"o": [
"3",
"6",
"1"
],
"a": "3",
"why": "1 + 2, then break."
},
{
"c": "console.log([1, 2, 3].map((i) => 50 * 2 ** i).join(\",\"));",
"o": [
"100,200,400",
"50,100,150",
"100,150,200"
],
"a": "100,200,400",
"why": "Exponential backoff doubles."
},
{
"c": "const [maj] = \"10.2.3\".split(\".\").map(Number);\nconsole.log(maj + 1);",
"o": [
"11",
"101",
"3"
],
"a": "11",
"why": "Converted to numbers before adding."
}
],
"bugs": [
{
"c": "async function getName() {\n  return \"Ada\";\n}\nconst name = getName();\nconsole.log(name.toUpperCase?.() ?? \"missing\");",
"o": "ADA",
"tip": "The async function's result has to be awaited.",
"fix": "async function getName() {\n  return \"Ada\";\n}\nconst name = await getName();\nconsole.log(name.toUpperCase?.() ?? \"missing\");"
},
{
"c": "const wait = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));\nconst t = Date.now();\nconst a = await wait(100, 1);\nconst b = await wait(100, 2);\nconsole.log(a + b, Date.now() - t < 150 ? \"fast\" : \"slow\");",
"o": "3 fast",
"tip": "These two waits don't depend on each other.",
"fix": "const wait = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));\nconst t = Date.now();\nconst [a, b] = await Promise.all([wait(100, 1), wait(100, 2)]);\nconsole.log(a + b, Date.now() - t < 150 ? \"fast\" : \"slow\");"
},
{
"c": "const res = new Response(\"missing\", { status: 404 });\nconst data = res.status ? \"parsed\" : \"error\";\nconsole.log(data);",
"o": "error",
"tip": "Check whether the response was successful, not whether it has a status.",
"fix": "const res = new Response(\"missing\", { status: 404 });\nconst data = res.ok ? \"parsed\" : \"error\";\nconsole.log(data);"
},
{
"c": "const promise = Promise.resolve(5).then((n) => { n * 2; });\nconsole.log(await promise);",
"o": "10",
"tip": "A braced then callback must return its value.",
"fix": "const promise = Promise.resolve(5).then((n) => n * 2);\nconsole.log(await promise);"
},
{
"c": "const results = [];\n[1, 2, 3].forEach(async (n) => {\n  await null;\n  results.push(n);\n});\nconsole.log(results.length);",
"o": "3",
"tip": "forEach doesn't wait for async callbacks.",
"fix": "const results = [];\nfor (const n of [1, 2, 3]) {\n  await null;\n  results.push(n);\n}\nconsole.log(results.length);"
},
{
"c": "async function fails() { throw new Error(\"nope\"); }\nasync function safe() {\n  try { return fails(); } catch { return \"recovered\"; }\n}\nconsole.log(await safe().catch(() => \"escaped\"));",
"o": "recovered",
"tip": "The try block exits before the returned promise rejects.",
"fix": "async function fails() { throw new Error(\"nope\"); }\nasync function safe() {\n  try { return await fails(); } catch { return \"recovered\"; }\n}\nconsole.log(await safe().catch(() => \"escaped\"));"
},
{
"c": "const r = await Promise.all([Promise.resolve(\"a\"), Promise.reject(new Error(\"b\"))]).catch(() => []);\nconsole.log(r.length);",
"o": "2",
"tip": "One failure sinks Promise.all. Use the combinator that reports every outcome.",
"fix": "const r = await Promise.allSettled([Promise.resolve(\"a\"), Promise.reject(new Error(\"b\"))]);\nconsole.log(r.length);"
},
{
"c": "const v = \"2.9.0\".split(\".\");\nconst next = `${v[0]}.${v[1] + 1}.0`;\nconsole.log(next);",
"o": "2.10.0",
"tip": "Strings join instead of adding.",
"fix": "const v = \"2.9.0\".split(\".\").map(Number);\nconst next = `${v[0]}.${v[1] + 1}.0`;\nconsole.log(next);"
}
]
});
