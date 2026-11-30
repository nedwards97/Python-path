/* Runs learner SQL in SQLite (sql.js, WebAssembly) off the main thread, so a runaway query can't freeze the app. */
const VERSIONS = ["1.10.3", "1.10.2", "1.8.0"];
let base = null;
for (const v of VERSIONS) {
  const url = "https://cdn.jsdelivr.net/npm/sql.js@" + v + "/dist/";
  try { importScripts(url + "sql-wasm.js"); base = url; break; } catch (e) { /* try the next version */ }
}
importScripts("sql-core.js", "../courses/sql/data.js");
const engine = base ? initSqlJs({locateFile: f => base + f}) : Promise.reject(new Error("SQLite couldn't be downloaded. Check your connection."));
engine.catch(() => {});
onmessage = async e => {
  const m = e.data;
  let r;
  try {
    const SQL = await engine;
    r = PPSQL.run(() => new SQL.Database(), m.src, {db: m.db, data: self.SQL_DATA, check: m.check, solution: m.solution});
  } catch (err) {
    r = {out: "", err: {type: "Error", msg: (base ? "SQLite couldn't run this: " : "") + (err && err.message || err), line: null}, ok: null, fb: ""};
  }
  postMessage({id: m.id, ready: true, r});
};
