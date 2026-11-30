/* Runs one JavaScript program off the main thread, so a runaway loop can't freeze the app. */
importScripts("js-core.js");
let hook = null;
self.addEventListener("unhandledrejection", e => { e.preventDefault(); if (hook) hook(e.reason instanceof Error ? e.reason : Object.assign(new Error("Uncaught (in promise) " + PPJS.inspect(e.reason, 1)), {name: "UnhandledRejection"})); });
self.onmessage = async e => {
  const d = e.data;
  const r = await PPJS.run(d.src, d.check || "", d.stdin || "", {onUnhandled: h => { hook = h; }});
  self.postMessage(r);
};
