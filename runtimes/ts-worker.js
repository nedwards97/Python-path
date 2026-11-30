/* Type-checks and runs TypeScript off the main thread. Stays alive between runs so the compiler loads once. */
importScripts("js-core.js", "ts-core.js");
const CDNS = ["https://cdn.jsdelivr.net/npm/typescript@" + PPTS.VERSION + "/lib/", "https://unpkg.com/typescript@" + PPTS.VERSION + "/lib/"];
let base = null;
async function loadTS() {
  let last;
  for (const c of CDNS) { try { importScripts(c + "typescript.js"); if (self.ts && self.ts.createProgram) { base = c; return self.ts; } } catch (e) { last = e; } }
  throw last || new Error("TypeScript didn't load");
}
async function loadLib(name) {
  for (const c of base ? [base, ...CDNS] : CDNS) { try { const r = await fetch(c + name); if (r.ok) return await r.text(); } catch (e) {} }
  throw new Error("Couldn't download " + name);
}
let hook = null;
self.addEventListener("unhandledrejection", e => { e.preventDefault(); if (hook) hook(e.reason instanceof Error ? e.reason : Object.assign(new Error("Uncaught (in promise) " + PPJS.inspect(e.reason, 1)), {name: "UnhandledRejection"})); });
self.onmessage = async e => {
  const d = e.data;
  try { await PPTS.ready(loadTS, loadLib); }
  catch (err) { self.postMessage({id: d.id, r: {out: "", err: {type: "Error", msg: "The TypeScript compiler couldn't load (" + err.message + "). It downloads once, about 3 MB, the first time you run TypeScript; check your connection and try again.", line: null}, ok: null, fb: ""}}); return; }
  const r = await PPTS.run(d.src, d.check || "", d.stdin || "", {onUnhandled: h => { hook = h; }, checkOnErrors: !!d.checkOnErrors});
  self.postMessage({id: d.id, ready: true, r});
};
