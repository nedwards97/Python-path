/* generated from tools/merge.src.js */
(function () {
/* Python Path sync merge rules. One source, used by the browser (sync-merge.js) and the server (netlify/lib/merge.mjs).
   A state is {keys: {storageKey: value}, meta: {storageKey: timestamp | {entryId: timestamp}}}. */
const UNION = ["pp-done3", "pp-days", "pp-levels-done", "pp-bugs2"];       // sets: keep everything from both sides
const ENTRY_LWW = ["pp-drafts3", "pp-notes", "pp-q"];                       // maps: newest edit of each entry wins
const MAX_MAP = ["pp-best-scores", "pp-xp-ledger"];                         // maps of scores / XP per device: highest wins
const MAX = ["pp-best"];                                                    // numbers: highest wins
const LWW = ["pp-settings", "pp-play", "pp-upto"];                          // whole value: newest edit wins
const SYNC_KEYS = [...UNION, ...ENTRY_LWW, ...MAX_MAP, ...MAX, ...LWW];

// Course progress keys carry a language suffix ("pp-done3@javascript"); Python's keep no suffix.
const baseOf = k => String(k).split("@")[0];
const validKey = k => { const parts = String(k).split("@"); return parts.length <= 2 && SYNC_KEYS.includes(parts[0]) && (parts.length === 1 || /^[a-z0-9]{1,16}$/.test(parts[1])); };
const isObj = v => v && typeof v === "object" && !Array.isArray(v);
const ts = v => (typeof v === "number" && isFinite(v) ? v : 0);

function mergeState(a, b) {
  a = a || {keys: {}, meta: {}}; b = b || {keys: {}, meta: {}};
  const ak = a.keys || {}, bk = b.keys || {}, am = a.meta || {}, bm = b.meta || {};
  const keys = {}, meta = {};
  for (const k of new Set([...Object.keys(ak), ...Object.keys(bk)])) {
    if (!validKey(k)) continue;
    const av = ak[k], bv = bk[k], base = baseOf(k);
    if (av === undefined && bv === undefined) continue;
    if (UNION.includes(base)) {
      const out = Array.isArray(av) ? av.slice() : [];
      const seen = new Set(out.map(x => JSON.stringify(x)));
      for (const x of Array.isArray(bv) ? bv : []) { const s = JSON.stringify(x); if (!seen.has(s)) { seen.add(s); out.push(x); } }
      if (base === "pp-days") out.sort();
      keys[k] = out;
    } else if (ENTRY_LWW.includes(base)) {
      const ao = isObj(av) ? av : {}, bo = isObj(bv) ? bv : {}, at = isObj(am[k]) ? am[k] : {}, bt = isObj(bm[k]) ? bm[k] : {};
      const out = {}, mt = {};
      for (const e of new Set([...Object.keys(ao), ...Object.keys(bo)])) {
        const inA = e in ao, inB = e in bo, ta = ts(at[e]), tb = ts(bt[e]);
        const takeB = inB && (!inA || tb > ta);
        out[e] = takeB ? bo[e] : ao[e];
        const t = Math.max(inA ? ta : 0, inB ? tb : 0); if (t) mt[e] = t;
      }
      keys[k] = out; meta[k] = mt;
    } else if (MAX_MAP.includes(base)) {
      const ao = isObj(av) ? av : {}, bo = isObj(bv) ? bv : {}, out = {};
      for (const e of new Set([...Object.keys(ao), ...Object.keys(bo)])) {
        const x = ao[e], y = bo[e];
        out[e] = typeof x !== "number" ? y : typeof y !== "number" ? x : Math.max(x, y);
      }
      keys[k] = out;
    } else if (MAX.includes(base)) {
      keys[k] = Math.max(ts(av), ts(bv));
    } else {
      const ta = ts(am[k]), tb = ts(bm[k]);
      const takeB = bv !== undefined && (av === undefined || tb > ta);
      keys[k] = takeB ? bv : av;
      const t = Math.max(ta, tb); if (t) meta[k] = t;
    }
  }
  return {keys, meta};
}

window.PPMerge = {mergeState, SYNC_KEYS, validKey};
})();
