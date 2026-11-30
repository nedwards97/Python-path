/* Code Path SQL runtime core. Runs learner SQL against SQLite (sql.js in the app, node:sqlite in tests),
   renders result tables, and checks tasks by comparing with the reference solution.
   Engine interface: new Database() with iterateStatements(sql), getRowsModified(), run(sql), close(). */
(function (G) {
  "use strict";
  const fmt = v => {
    if (v === null || v === undefined) return "NULL";
    if (typeof v === "number") return Number.isInteger(v) || !isFinite(v) ? String(v) : String(+v.toPrecision(15));
    if (typeof v === "bigint") return String(v);
    if (v instanceof Uint8Array) return "x'" + Array.from(v, b => b.toString(16).padStart(2, "0")).join("").toUpperCase() + "'";
    return String(v);
  };
  const width = s => Array.from(s).length;
  const pad = (s, n, right) => (right ? " ".repeat(n - width(s)) + s : s + " ".repeat(n - width(s)));
  function table(r) {
    const cells = r.rows.map(row => row.map(v => fmt(v).replace(/\n/g, "↵")));
    const w = r.columns.map((c, i) => Math.max(width(c), ...cells.map(row => width(row[i]))));
    const num = r.columns.map((_, i) => r.rows.length > 0 && r.rows.every(row => row[i] === null || typeof row[i] === "number"));
    const line = row => row.map((s, i) => pad(s, w[i], num[i])).join(" | ").replace(/\s+$/, "");
    const out = [line(r.columns), w.map(n => "-".repeat(n)).join("-+-")];
    for (const row of cells) out.push(line(row));
    out.push(r.rows.length === 0 ? "(no rows)" : r.rows.length === 1 ? "(1 row)" : `(${r.rows.length} rows)`);
    return out.join("\n");
  }
  const canon = r => (r ? r.rows.map(row => row.map(fmt).join(" ")).join("\n") : "");
  const rowKey = row => JSON.stringify(row.map(fmt));
  const DML = /^\s*(?:with\b[\s\S]*?\)\s*)?(insert|update|delete|replace)\b/i;

  // Run SQL source on a database; collect result sets and printed output.
  function exec(db, src) {
    const results = [], lines = [];
    let cursor = 0;
    try {
      for (const st of db.iterateStatements(src)) {
        const sql = st.getSQL();
        const at = src.indexOf(sql.trim().slice(0, 40), cursor);
        if (at >= 0) cursor = at + sql.trim().length;
        const columns = st.getColumnNames();
        if (columns.length) {
          const rows = [];
          while (st.step()) rows.push(st.get());
          const r = {columns, rows, sql};
          results.push(r); lines.push(table(r));
        } else {
          while (st.step()) {}
          if (DML.test(sql)) { const n = db.getRowsModified(); lines.push(`(${n} row${n === 1 ? "" : "s"} ${/^\s*(?:with\b[\s\S]*?\)\s*)?(?:insert|replace)/i.test(sql) ? "inserted" : /update/i.test(sql) ? "updated" : "deleted"})`); }
        }
        st.free && st.free();
      }
    } catch (e) {
      let k = cursor;
      while (k < src.length && /[\s;]/.test(src[k])) k++;
      while (src.startsWith("--", k)) { while (k < src.length && src[k] !== "\n") k++; while (k < src.length && /[\s;]/.test(src[k])) k++; }
      const line = src.slice(0, Math.min(k, src.length)).split("\n").length;
      return {results, out: lines.join("\n\n"), err: {type: "SQLError", msg: String(e && e.message || e).replace(/^Error: /, ""), line}};
    }
    return {results, out: lines.join("\n\n") || "Done. (Nothing to show: add a SELECT to see rows.)", err: null};
  }

  function compare(got, want, ordered, cols, label) {
    if (!want) return null;
    if (!got) return `${label}: your code didn't return any rows to compare. Finish with a SELECT.`;
    if (cols) {
      const a = got.columns.map(c => c.toLowerCase()), b = want.columns.map(c => c.toLowerCase());
      if (a.join("\u0000") !== b.join("\u0000")) {
        if (a.length !== b.length) return `${label}: expected ${b.length} column${b.length === 1 ? "" : "s"} (${want.columns.join(", ")}) but got ${a.length} (${got.columns.join(", ")}).`;
        return `${label}: expected columns named (${want.columns.join(", ")}) but got (${got.columns.join(", ")}). Use AS to rename a column.`;
      }
    } else if (got.columns.length !== want.columns.length) {
      return `${label}: expected ${want.columns.length} column${want.columns.length === 1 ? "" : "s"} but got ${got.columns.length}.`;
    }
    if (got.rows.length !== want.rows.length) return `${label}: expected ${want.rows.length} row${want.rows.length === 1 ? "" : "s"} but got ${got.rows.length}.`;
    if (ordered) {
      for (let i = 0; i < want.rows.length; i++) {
        if (rowKey(got.rows[i]) !== rowKey(want.rows[i])) {
          const g = got.rows.map(rowKey).sort().join(), w = want.rows.map(rowKey).sort().join();
          if (g === w) return `${label}: the right rows, but in the wrong order. Row ${i + 1} should be ${want.rows[i].map(fmt).join(" | ")}. Check your ORDER BY.`;
          return `${label}: row ${i + 1} should be ${want.rows[i].map(fmt).join(" | ")} but is ${got.rows[i].map(fmt).join(" | ")}.`;
        }
      }
    } else {
      const g = got.rows.map(rowKey).sort(), w = want.rows.map(rowKey).sort();
      for (let i = 0; i < w.length; i++) if (g[i] !== w[i]) {
        const missing = w.find(k => !g.includes(k));
        return missing ? `${label}: the expected row ${JSON.parse(missing).join(" | ")} is missing or different.` : `${label}: some rows appear the wrong number of times.`;
      }
    }
    return null;
  }

  function parseCheck(ck) {
    const spec = {mode: "result", order: null, cols: true, queries: [], must: [], mustnot: []};
    for (const raw of String(ck || "").split("\n")) {
      const s = raw.trim(); if (!s || s === "pass") continue;
      if (s === "result") spec.mode = "result";
      else if (s === "noresult") spec.mode = "none";
      else if (s === "ordered") spec.order = true;
      else if (s === "unordered") spec.order = false;
      else if (s === "nocols") spec.cols = false;
      else if (s.startsWith("query:")) spec.queries.push(s.slice(6).trim());
      else if (s.startsWith("must:") || s.startsWith("mustnot:")) {
        const body = s.slice(s.indexOf(":") + 1).trim(), bar = body.indexOf(" | ");
        const pat = bar >= 0 ? body.slice(0, bar) : body, msg = bar >= 0 ? body.slice(bar + 3) : "Your SQL doesn't use what the task asks for.";
        (s.startsWith("must:") ? spec.must : spec.mustnot).push({re: new RegExp(pat, "i"), msg});
      } else throw new Error("Unknown check line: " + s);
    }
    return spec;
  }
  const stripComments = s => s.replace(/--[^\n]*/g, "").replace(/\/\*[\s\S]*?\*\//g, "");

  function freshDb(newDb, data, dbName) {
    const db = newDb();
    if (dbName) {
      if (!data || data[dbName] == null) throw new Error("Unknown practice database: " + dbName);
      db.run(data[dbName]);
    }
    return db;
  }
  const dbOf = (src, fallback) => { const m = /^\s*--\s*db:\s*(\w+)/.exec(src || ""); return m ? m[1] : fallback || null; };

  // opts: {db, data, check, solution}
  function run(newDb, src, opts) {
    opts = opts || {};
    const name = dbOf(src, opts.db);
    const res = {out: "", err: null, ok: null, fb: "", val: ""};
    let db;
    try { db = freshDb(newDb, opts.data, name); }
    catch (e) { res.err = {type: "Error", msg: e.message, line: null}; return res; }
    const r = exec(db, src);
    res.out = r.out; res.val = canon(r.results[r.results.length - 1]);
    if (r.err) { res.err = r.err; db.close(); return res; }
    if (!opts.check) { db.close(); return res; }
    let spec;
    try { spec = parseCheck(opts.check); } catch (e) { res.ok = false; res.fb = "The checker itself has a problem: " + e.message; db.close(); return res; }
    const code = stripComments(src);
    for (const m of spec.must) if (!m.re.test(code)) { res.ok = false; res.fb = m.msg; db.close(); return res; }
    for (const m of spec.mustnot) if (m.re.test(code)) { res.ok = false; res.fb = m.msg; db.close(); return res; }
    if (opts.solution != null) {
      const sdb = freshDb(newDb, opts.data, dbOf(opts.solution, opts.db));
      const s = exec(sdb, opts.solution);
      if (s.err) { res.ok = false; res.fb = "The reference solution failed (" + s.err.msg + "). Please report this."; sdb.close(); db.close(); return res; }
      const ordered = spec.order != null ? spec.order : /\border\s+by\b/i.test(stripComments(opts.solution).split(";").filter(x => x.trim()).pop() || "");
      let fb = null;
      if (spec.mode === "result") fb = compare(r.results[r.results.length - 1], s.results[s.results.length - 1], ordered, spec.cols, "Result");
      for (const q of spec.queries) {
        if (fb) break;
        const a = exec(db, q), b = exec(sdb, q);
        if (b.err) { fb = "The checker's query failed on the reference solution: " + b.err.msg; break; }
        if (a.err) { fb = `Checking your database with "${q}" failed: ${a.err.msg}`; break; }
        fb = compare(a.results[a.results.length - 1], b.results[b.results.length - 1], /\border\s+by\b/i.test(q), true, "Checking the table contents");
      }
      sdb.close();
      if (fb) { res.ok = false; res.fb = fb; db.close(); return res; }
    }
    res.ok = true; db.close();
    return res;
  }

  G.PPSQL = {run, exec, table, canon, fmt, parseCheck, dbOf};
})(typeof self !== "undefined" ? self : globalThis);
