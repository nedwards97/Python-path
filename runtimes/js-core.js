/* Code Path JavaScript runner core.
   Loaded by the in-app Web Worker, by the DOM preview frame, and by the test harness.
   Output formatting follows Node.js (console.log of arrays, objects, Maps...) so the app matches what
   learners see when they run the same code with `node` on their Mac. Timers run on a virtual clock:
   setTimeout(fn, 2000) fires instantly, in the right order, so lessons on async code finish fast. */
(function (G) {
  "use strict";
  const IDENT = /^[A-Za-z_$][\w$]*$/;
  function quote(s) {
    const q = !s.includes("'") ? "'" : !s.includes('"') ? '"' : !s.includes("`") ? "`" : "'";
    const body = s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r").replace(new RegExp(q, "g"), "\\" + q);
    return q + body + q;
  }
  function fnLabel(f) {
    const src = Function.prototype.toString.call(f);
    if (/^class\b/.test(src)) { const base = Object.getPrototypeOf(f); return "[class " + (f.name || "(anonymous)") + (base && base.name ? " extends " + base.name : "") + "]"; }
    const kind = /^async\s*function\s*\*|^async\s*\*/.test(src) ? "AsyncGeneratorFunction" : /^async\b/.test(src) ? "AsyncFunction" : /^function\s*\*/.test(src) ? "GeneratorFunction" : "Function";
    return "[" + kind + (f.name ? ": " + f.name : " (anonymous)") + "]";
  }
  // Mirrors Node's util.inspect (breakLength 80, compact 3, depth 2), including multi-line layout and array column grouping.
  const BREAK = 80, COMPACT = 3;
  function inspect(v, depth) { const ctx = {indent: 0, seen: [], currentDepth: 0}; return fmt(ctx, v, depth || 0, depth || 0); }
  function fmt(ctx, v, depth, topDepth) {
    if (v === null) return "null";
    const t = typeof v;
    if (t === "undefined") return "undefined";
    if (t === "string") return depth === 0 && topDepth === 0 ? v : quote(v);
    if (t === "number") return Object.is(v, -0) ? "-0" : String(v);
    if (t === "bigint") return v + "n";
    if (t === "boolean") return String(v);
    if (t === "symbol") return v.toString();
    if (ctx.seen.includes(v)) return "[Circular *1]";
    if (t === "function") {
      const keys = Object.keys(v); const label = fnLabel(v);
      if (!keys.length) return label;
      return wrap(ctx, keys.map(k => key(k) + ": " + child(ctx, v[k], depth)), label, ["{", "}"], false, depth, v);
    }
    if (v instanceof Date) return isNaN(v) ? "Invalid Date" : v.toISOString();
    if (v instanceof RegExp) return String(v);
    if (v instanceof Error) return depth === 0 ? (v.stack ? String(v.stack).split("\n")[0] : v.name + ": " + v.message) : "[" + (v.stack ? String(v.stack).split("\n")[0] : v.name + ": " + v.message) + "]";
    if (typeof Promise !== "undefined" && v instanceof Promise) return "Promise { <pending> }";
    if (depth > 2) {
      if (Array.isArray(v)) return "[Array]";
      if (v instanceof Map) return "[Map]";
      if (v instanceof Set) return "[Set]";
      const n = ctorName(v); return n && n !== "Object" ? "[" + n + "]" : "[Object]";
    }
    ctx.seen.push(v); ctx.currentDepth = depth;
    let out;
    try {
      if (Array.isArray(v)) {
        const parts = []; let holes = 0;
        const flush = () => { if (holes) { parts.push("<" + holes + " empty item" + (holes > 1 ? "s" : "") + ">"); holes = 0; } };
        const n = Math.min(v.length, 100);
        for (let i = 0; i < n; i++) { if (!(i in v)) { holes++; continue; } flush(); parts.push(child(ctx, v[i], depth)); }
        flush();
        const more = v.length > 100 ? "... " + (v.length - 100) + " more item" + (v.length - 100 > 1 ? "s" : "") : null;
        if (more) parts.push(more);
        const extra = Object.keys(v).filter(k => !/^\d+$/.test(k)).map(k => key(k) + ": " + child(ctx, v[k], depth));
        const name = ctorName(v), prefix = name && name !== "Array" ? name + "(" + v.length + ") " : "";
        if (!parts.length && !extra.length) out = prefix + "[]";
        else out = wrap(ctx, parts.concat(extra), "", [prefix + "[", "]"], parts.length > 6 && !extra.length, depth, v, !!more);
      } else if (v instanceof Map) {
        ctx.indent += 2;
        const p = [...v].map(([a, b]) => fmt(ctx, a, depth + 1, 1) + " => " + fmt(ctx, b, depth + 1, 1));
        ctx.indent -= 2;
        out = p.length ? wrap(ctx, p, "", ["Map(" + v.size + ") {", "}"], false, depth, v) : "Map(" + v.size + ") {}";
      } else if (v instanceof Set) {
        ctx.indent += 2;
        const p = [...v].map(a => fmt(ctx, a, depth + 1, 1));
        ctx.indent -= 2;
        out = p.length ? wrap(ctx, p, "", ["Set(" + v.size + ") {", "}"], false, depth, v) : "Set(" + v.size + ") {}";
      } else {
        const name = ctorName(v);
        const keys = Object.keys(v), syms = Object.getOwnPropertySymbols(v).filter(s => Object.getOwnPropertyDescriptor(v, s).enumerable);
        const parts = keys.map(k => { const d = Object.getOwnPropertyDescriptor(v, k); return key(k) + ": " + (d.get ? (d.set ? "[Getter/Setter]" : "[Getter]") : d.set ? "[Setter]" : child(ctx, v[k], depth)); })
          .concat(syms.map(s => "[" + s.toString() + "]: " + child(ctx, v[s], depth)));
        const prefix = name === null ? "[Object: null prototype] " : name && name !== "Object" ? name + " " : "";
        out = parts.length ? wrap(ctx, parts, "", [prefix + "{", "}"], false, depth, v) : prefix + "{}";
      }
    } finally { ctx.seen.pop(); }
    return out;
  }
  function child(ctx, v, depth) { ctx.indent += 2; const s = fmt(ctx, v, depth + 1, 1); ctx.indent -= 2; return s; }
  function wrap(ctx, output, base, braces, groupable, depth, value, hasMore) {
    const entries = output.length;
    if (groupable && entries > 6) output = group(ctx, output, value, hasMore);
    if (ctx.currentDepth - depth < COMPACT && entries === output.length) {
      const start = output.length + ctx.indent + braces[0].length + base.length + 10;
      if (below(output, start, base)) {
        const joined = output.join(", ");
        if (!joined.includes("\n")) return (base ? base + " " : "") + braces[0] + " " + joined + " " + braces[1];
      }
    }
    const ind = "\n" + " ".repeat(ctx.indent);
    return (base ? base + " " : "") + braces[0] + ind + "  " + output.join("," + ind + "  ") + ind + braces[1];
  }
  function below(output, start, base) {
    let total = output.length + start;
    if (total + output.length > BREAK) return false;
    for (const o of output) { total += o.length; if (total > BREAK) return false; }
    return base === "" || !base.includes("\n");
  }
  function group(ctx, output, value, hasMore) {
    let total = 0, maxLen = 0;
    const outLen = hasMore ? output.length - 1 : output.length, sep = 2, lens = [];
    for (let i = 0; i < outLen; i++) { const l = output[i].length; lens[i] = l; total += l + sep; if (maxLen < l) maxLen = l; }
    const actualMax = maxLen + sep;
    if (actualMax * 3 + ctx.indent < BREAK && (total / actualMax > 5 || maxLen <= 6)) {
      const bias = Math.sqrt(actualMax - total / output.length), biasedMax = Math.max(actualMax - 3 - bias, 1);
      const columns = Math.min(Math.round(Math.sqrt(2.5 * biasedMax * outLen) / biasedMax), Math.floor((BREAK - ctx.indent) / actualMax), COMPACT * 4, 15);
      if (columns <= 1) return output;
      const tmp = [], maxLine = [];
      for (let i = 0; i < columns; i++) { let w = 0; for (let j = i; j < output.length; j += columns) if (lens[j] > w) w = lens[j]; maxLine.push(w + sep); }
      let padStart = true;
      if (value !== undefined) for (let i = 0; i < output.length; i++) if (typeof value[i] !== "number" && typeof value[i] !== "bigint") { padStart = false; break; }
      for (let i = 0; i < outLen; i += columns) {
        const max = Math.min(i + columns, outLen); let str = "", j = i;
        for (; j < max - 1; j++) { const cell = output[j] + ", "; str += padStart ? cell.padStart(maxLine[j - i], " ") : cell.padEnd(maxLine[j - i], " "); }
        str += padStart ? output[j].padStart(maxLine[j - i] - sep, " ") : output[j];
        tmp.push(str);
      }
      if (hasMore) tmp.push(output[outLen]);
      return tmp;
    }
    return output;
  }
  function ctorName(o) { const p = Object.getPrototypeOf(o); if (p === null) return null; const c = p.constructor; return c && c.name ? c.name : ""; }
  function key(k) { return IDENT.test(k) ? k : quote(k); }
  function format(args) {
    if (typeof args[0] === "string" && /%[sdifjoOc%]/.test(args[0])) {
      let i = 1;
      const first = args[0].replace(/%([sdifjoOc%])/g, (m, c) => {
        if (c === "%") return "%";
        if (i >= args.length) return m;
        const a = args[i++];
        if (c === "s") return typeof a === "string" ? a : inspect(a, 0);
        if (c === "d" || c === "i") { const n = c === "i" ? parseInt(a) : Number(a); return typeof a === "bigint" ? a + "n" : String(n); }
        if (c === "f") return String(parseFloat(a));
        if (c === "j") return JSON.stringify(a);
        if (c === "c") return "";
        return inspect(a, 0);
      });
      return [first].concat(args.slice(i).map(a => (typeof a === "string" ? a : inspect(a)))).join(" ");
    }
    return args.map(a => (typeof a === "string" ? a : inspect(a))).join(" ");
  }

  class CheckFail extends Error {}
  const FAST_TICK = (() => {
    if (typeof G.setImmediate === "function") return () => new Promise(r => G.setImmediate(r));
    if (typeof G.MessageChannel === "function") {
      const mc = new G.MessageChannel(), waiting = [];
      mc.port1.onmessage = () => { const w = waiting.shift(); if (w) w(); };
      return () => new Promise(r => { waiting.push(r); mc.port2.postMessage(0); });
    }
    return null;
  })();

  /* Loop protection for code that runs on the page itself (DOM lessons): a runaway loop throws instead of freezing the app. */
  function protectLoops(src) {
    let out = "", i = 0, n = 0;
    while (i < src.length) {
      const c = src[i], d = src[i + 1];
      if (c === "/" && d === "/") { const j = src.indexOf("\n", i); const e = j < 0 ? src.length : j; out += src.slice(i, e); i = e; continue; }
      if (c === "/" && d === "*") { const j = src.indexOf("*/", i + 2); const e = j < 0 ? src.length : j + 2; out += src.slice(i, e); i = e; continue; }
      if (c === '"' || c === "'" || c === "`") { let j = i + 1; while (j < src.length && src[j] !== c) { if (src[j] === "\\") j++; j++; } out += src.slice(i, j + 1); i = j + 1; continue; }
      const m = /^(for|while)\b/.exec(src.slice(i, i + 6));
      if (m && !/[\w$.]/.test(src[i - 1] || "")) {
        let j = i + m[1].length; while (/\s/.test(src[j] || "")) j++;
        if (src[j] === "(") {
          let depth = 0, k = j;
          for (; k < src.length; k++) { if (src[k] === "(") depth++; else if (src[k] === ")") { depth--; if (depth === 0) break; } }
          let b = k + 1; while (/\s/.test(src[b] || "")) b++;
          if (src[b] === "{") { const id = "__lp" + (n++); out += src.slice(i, b + 1) + "if(++__loops>5e6)throw new RangeError(\"This loop ran 5 million times. Is it infinite?\");"; i = b + 1; continue; }
        }
      }
      out += c; i++;
    }
    return out;
  }

  // Sandboxed preview frames can't use real browser storage, so lessons get an in-memory stand-in that behaves the same.
  function ensureStorage() {
    if (typeof window === "undefined") return;
    for (const name of ["localStorage", "sessionStorage"]) {
      let ok = false;
      try { window[name].getItem("__pp"); ok = true; } catch (e) {}
      if (ok) continue;
      const data = new Map();
      const store = {
        getItem: (k) => (data.has(String(k)) ? data.get(String(k)) : null),
        setItem: (k, v) => { data.set(String(k), String(v)); },
        removeItem: (k) => { data.delete(String(k)); },
        clear: () => data.clear(),
        key: (i) => [...data.keys()][i] ?? null,
        get length() { return data.size; },
      };
      try { Object.defineProperty(window, name, {value: store, configurable: true}); } catch (e) {}
    }
  }

  // A form submitted without preventDefault would navigate the preview away; keep the page so checks can report.
  function guardPage() {
    if (typeof window === "undefined" || window.__ppGuard) return;
    window.__ppGuard = true;
    window.addEventListener("submit", (e) => { if (!e.defaultPrevented) e.preventDefault(); });
    window.addEventListener("click", (e) => { const a = e.target && e.target.closest && e.target.closest("a[href]"); if (a && !e.defaultPrevented && !/^#/.test(a.getAttribute("href"))) e.preventDefault(); });
  }

  async function run(src, check, stdinText, opts) {
    opts = opts || {};
    if (opts.realTimers) { ensureStorage(); guardPage(); }
    const realSet = opts.setTimeout || G.setTimeout.bind(G);
    const res = {out: "", err: null, ok: null, fb: ""};
    let lines = [], size = 0, truncated = false;
    let finished = false;
    const write = s => { if (finished && opts.onWrite) { opts.onWrite(s); return; } if (truncated) return; size += s.length + 1; if (size > 100000 || lines.length > 5000) { truncated = true; lines.push("… output stopped: more than 5,000 lines."); return; } lines.push(s); };
    const con = {};
    for (const k of ["log", "info", "debug", "warn", "error", "trace"]) con[k] = (...a) => write(format(a));
    con.table = d => write(inspect(d));
    con.group = (...a) => { if (a.length) write(format(a)); }; con.groupEnd = () => {}; con.dir = v => write(inspect(v));
    const counts = {}; con.count = (l = "default") => { counts[l] = (counts[l] || 0) + 1; write(l + ": " + counts[l]); };
    const timersT = {}; con.time = (l = "default") => { timersT[l] = vnow; }; con.timeEnd = (l = "default") => write(l + ": " + (vnow - (timersT[l] || 0)).toFixed(3) + "ms");
    con.assert = (c, ...a) => { if (!c) write("Assertion failed" + (a.length ? ": " + format(a) : "")); };
    const inputs = stdinText ? String(stdinText).replace(/\r/g, "").split("\n") : [];
    if (inputs.length && inputs[inputs.length - 1] === "") inputs.pop();
    let ip = 0;
    const prompt = (msg = "") => { const v = ip < inputs.length ? inputs[ip++] : null; write(String(msg) + (v === null ? "" : v)); return v; };
    const alert = (msg = "") => write(String(msg));
    // Virtual clock
    let vnow = 0, seq = 0, nextId = 1; const queue = [];
    const baseNow = Date.now();
    const setTimeoutV = (fn, ms, ...args) => { const id = nextId++; queue.push({id, fn, args, due: vnow + Math.max(1, +ms || 0), seq: seq++, every: 0}); return id; };
    const setIntervalV = (fn, ms, ...args) => { const id = nextId++; const every = Math.max(1, +ms || 0); queue.push({id, fn, args, due: vnow + every, seq: seq++, every}); return id; };
    const clearV = id => { const i = queue.findIndex(t => t.id === id); if (i >= 0) queue.splice(i, 1); };
    // Fastest real yield available: setImmediate (Node), a MessageChannel (browsers/workers), else setTimeout.
    const tick = FAST_TICK || (() => new Promise(r => realSet(r, 0)));
    let phase = "user", asyncError = null, stopped = false, fired = 0, idle = 0, stuck;
    const stuckP = new Promise((_, rej) => { stuck = rej; }); stuckP.catch(() => {});
    // The clock runs alongside the learner's code, so `await` on a timer works.
    const pump = opts.realTimers ? Promise.resolve() : (async () => {
      while (!stopped) {
        await tick();
        if (stopped) continue;
        if (!queue.length) {
          // Nothing scheduled and the program still hasn't finished: it's awaiting something that can never happen.
          // Real async work (crypto, WebAssembly, Response bodies) can take a moment, so wait 1.5 s of real time first.
          if (!idle) idle = Date.now(); else if (Date.now() - idle > 1500) { const e = new Error("The program is stuck waiting for a promise that never settles, and no timers are left to run. Did you forget to call resolve() or a callback?"); e.stuck = true; stuck(e); stopped = true; }
          continue;
        }
        idle = 0;
        queue.sort((a, b) => a.due - b.due || a.seq - b.seq);
        const t = queue[0];
        vnow = Math.max(vnow, t.due);
        if (t.every) { t.due += t.every; t.seq = seq++; } else queue.shift();
        if (++fired > 20000) { asyncError = asyncError || new RangeError("Timers kept firing more than 20,000 times. Is a setInterval never cleared?"); stopped = true; break; }
        try { if (typeof t.fn === "function") t.fn(...t.args); } catch (e) { asyncError = asyncError || e; }
      }
    })();
    async function drain() {
      if (opts.realTimers) { await tick(); if (asyncError) throw asyncError; return; }
      for (;;) {
        await tick(); await tick();
        if (asyncError) throw asyncError;
        if (!queue.length || stopped) { await tick(); if (asyncError) throw asyncError; if (!queue.length || stopped) return; }
      }
    }
    const H = {
      out: () => lines.join("\n"), lines: () => lines.slice(), src,
      assert: (c, m) => { if (!c) throw new CheckFail(m || "The check failed."); },
      fail: m => { throw new CheckFail(m || "The check failed."); },
      eq: (a, b) => JSON.stringify(a) === JSON.stringify(b),
      runWith: async (stdin2) => { const r = await run(src, "", stdin2, opts); return r.out; },
      done: async () => { await drain(); phase = "check"; },
      onAsyncError: e => { if (!asyncError) asyncError = e; },
    };
    const NOW = () => baseNow + vnow;
    const DateV = (function () { function D(...a) { if (!new.target) return new Date(NOW()).toString(); return a.length ? new Date(...a) : new Date(NOW()); } D.now = NOW; D.parse = Date.parse; D.UTC = Date.UTC; D.prototype = Date.prototype; return D; })();
    const perf = {now: () => vnow};
    const preamble = "\"use strict\";\n";
    const params = "console, prompt, alert, setTimeout, clearTimeout, setInterval, clearInterval, Date, performance, __h";
    let code = opts.protect ? protectLoops(src) : src;
    // Compile the learner's code alone first so syntax errors are theirs, not the checker's.
    try { (0, eval)("(async function (" + params + ") {" + preamble + "let __loops = 0;\n" + code + "\n})"); }
    catch (e) { stopped = true; res.out = ""; res.err = {type: e.name || "SyntaxError", msg: e.message, line: syntaxLine(e)}; return res; }
    const full = "(async function (" + params + ") {" + preamble + "let __loops = 0;\n" + code + "\n;await __h.done();\n{ const out = __h.out(), lines = __h.lines(), src = __h.src, assert = __h.assert, fail = __h.fail, eq = __h.eq, runWith = __h.runWith;\n" + (check || "") + "\n}\n})\n//# sourceURL=main.js";
    let fn;
    try { fn = (0, eval)(full); } catch (e) { stopped = true; res.ok = false; res.fb = "The checker itself has a problem: " + e.message; return res; }
    const U = opts.onUnhandled; if (U) U(H.onAsyncError);
    try {
      const real = opts.realTimers;
      await Promise.race([stuckP, fn(con, prompt, alert, real ? G.setTimeout.bind(G) : setTimeoutV, real ? G.clearTimeout.bind(G) : clearV, real ? G.setInterval.bind(G) : setIntervalV, real ? G.clearInterval.bind(G) : clearV, real ? G.Date : DateV, real ? G.performance : perf, H)]);
      res.ok = check ? true : null;
    } catch (e) {
      stopped = true;
      if (phase === "check") {
        res.ok = false;
        res.fb = e instanceof CheckFail ? e.message : e && e.stuck ? "Your code never finished: " + e.message[0].toLowerCase() + e.message.slice(1) : "Your code ran, but the check hit an error: " + (e && e.name ? e.name + ": " : "") + (e && e.message !== undefined ? e.message : String(e));
      } else {
        const name = e && e.name ? e.name : "Error";
        res.err = {type: name, msg: e && e.message !== undefined ? e.message : "Uncaught " + inspect(e, 1), line: errLine(e, src)};
      }
    }
    stopped = true; finished = true;
    res.out = lines.join("\n");
    return res;
  }
  function errLine(e, src) {
    const m = e && e.stack && /main\.js:(\d+)/.exec(e.stack);
    if (!m) return null;
    const n = +m[1] - 2; const total = src.split("\n").length;
    return n >= 1 && n <= total ? n : null;
  }
  function syntaxLine(e) { const m = e && e.stack && /main\.js:(\d+)/.exec(e.stack); return m ? Math.max(1, +m[1] - 2) : null; }

  G.PPJS = {run, inspect, format, protectLoops, CheckFail};
})(typeof globalThis !== "undefined" ? globalThis : self);
