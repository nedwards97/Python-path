// Python Path accounts + progress sync. Runs as a Netlify Function; data lives in Netlify Blobs.
//   POST /api/signup   {email, password}                     -> {token, email, recoveryCode}
//   POST /api/login    {email, password}                     -> {token, email}
//   POST /api/recover  {email, recoveryCode, newPassword}    -> {token, email, recoveryCode}
//   GET  /api/progress                                       -> {state, gen, updatedAt}
//   POST /api/progress {state, gen, mode}                    -> {state, gen, updatedAt}
// XP is stored as a per-device ledger inside state (pp-xp-ledger) and merged with max, so retries and
// simultaneous syncs can never lose or double-count it.
import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
import { mergeState, validKey } from "../lib/merge.mjs";

export const config = { path: "/api/*" };

const TOKEN_DAYS = 180, MAX_BODY = 2_000_000, MAX_FAILS = 10, LOCK_MIN = 15;
const stores = () => ({
  users: getStore({ name: "pp-users", consistency: "strong" }),
  progress: getStore({ name: "pp-progress", consistency: "strong" }),
  config: getStore({ name: "pp-config", consistency: "strong" }),
});

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const fail = (status, error) => json(status, { error });
const b64u = buf => Buffer.from(buf).toString("base64url");
const idFor = email => crypto.createHash("sha256").update(email).digest("hex").slice(0, 32);
const normEmail = e => String(e || "").trim().toLowerCase();
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254;

const scrypt = (pw, salt) => new Promise((res, rej) => crypto.scrypt(pw, salt, 64, { N: 16384, r: 8, p: 1 }, (e, k) => (e ? rej(e) : res(k))));
async function hashSecret(secret) { const salt = crypto.randomBytes(16); return b64u(salt) + "." + b64u(await scrypt(secret, salt)); }
async function checkSecret(secret, stored) {
  const [s, h] = String(stored || "").split("."); if (!s || !h) return false;
  const got = await scrypt(secret, Buffer.from(s, "base64url")), want = Buffer.from(h, "base64url");
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}
function newRecoveryCode() { const raw = b64u(crypto.randomBytes(12)).replace(/[-_]/g, "").toUpperCase().slice(0, 16).padEnd(16, "X"); return raw.match(/.{4}/g).join("-"); }

// Signing key: created automatically on first use and kept in Blobs, so there's nothing to configure.
let cachedKey = null;
async function signingKey(cfg) {
  if (process.env.PP_AUTH_SECRET) return process.env.PP_AUTH_SECRET;
  if (cachedKey) return cachedKey;
  let k = await cfg.get("signing-key");
  if (!k) { k = b64u(crypto.randomBytes(32)); await cfg.set("signing-key", k); k = (await cfg.get("signing-key")) || k; }
  return (cachedKey = k);
}
async function makeToken(cfg, user) {
  const body = b64u(JSON.stringify({ uid: user.id, v: user.tokenVersion, exp: Date.now() + TOKEN_DAYS * 864e5 }));
  const sig = b64u(crypto.createHmac("sha256", await signingKey(cfg)).update(body).digest());
  return body + "." + sig;
}
async function readToken(cfg, req) {
  const m = /^Bearer (.+)\.(.+)$/.exec(req.headers.get("authorization") || ""); if (!m) return null;
  const want = crypto.createHmac("sha256", await signingKey(cfg)).update(m[1]).digest(), got = Buffer.from(m[2], "base64url");
  if (got.length !== want.length || !crypto.timingSafeEqual(got, want)) return null;
  try { const p = JSON.parse(Buffer.from(m[1], "base64url").toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
}

async function readBody(req) {
  const text = await req.text();
  if (text.length > MAX_BODY) throw Object.assign(new Error("too big"), { status: 413 });
  try { return JSON.parse(text || "{}"); } catch { throw Object.assign(new Error("bad json"), { status: 400 }); }
}
function cleanState(s) {
  const keys = {}, meta = {};
  for (const k of Object.keys(s?.keys || {})) if (validKey(k)) keys[k] = s.keys[k];
  for (const k of Object.keys(s?.meta || {})) if (validKey(k)) meta[k] = s.meta[k];
  return { keys, meta };
}
const emptyDoc = () => ({ gen: 1, state: { keys: {}, meta: {} }, updatedAt: Date.now() });
const publicDoc = d => ({ state: d.state, gen: d.gen, updatedAt: d.updatedAt });

async function signup(st, body) {
  const email = normEmail(body.email), pw = String(body.password || "");
  if (!validEmail(email)) return fail(400, "Enter a valid email address.");
  if (pw.length < 8) return fail(400, "Use a password with at least 8 characters.");
  const id = idFor(email);
  if (await st.users.get(id)) return fail(409, "An account with that email already exists. Sign in instead.");
  const recoveryCode = newRecoveryCode();
  const user = { id, email, pw: await hashSecret(pw), rc: await hashSecret(recoveryCode), tokenVersion: 1, fails: 0, lockUntil: 0, created: Date.now() };
  await st.users.setJSON(id, user);
  await st.progress.setJSON(id, emptyDoc());
  return json(201, { token: await makeToken(st.config, user), email, recoveryCode });
}

async function login(st, body) {
  const email = normEmail(body.email), pw = String(body.password || ""), id = idFor(email);
  const user = await st.users.get(id, { type: "json" });
  if (!user) return fail(401, "That email and password don't match an account.");
  if (user.lockUntil > Date.now()) return fail(429, `Too many attempts. Try again in ${Math.ceil((user.lockUntil - Date.now()) / 60000)} minutes.`);
  if (!(await checkSecret(pw, user.pw))) {
    user.fails = (user.fails || 0) + 1;
    if (user.fails >= MAX_FAILS) { user.fails = 0; user.lockUntil = Date.now() + LOCK_MIN * 60000; }
    await st.users.setJSON(id, user);
    return fail(401, "That email and password don't match an account.");
  }
  if (user.fails) { user.fails = 0; await st.users.setJSON(id, user); }
  return json(200, { token: await makeToken(st.config, user), email });
}

async function recover(st, body) {
  const email = normEmail(body.email), id = idFor(email), pw = String(body.newPassword || "");
  const code = String(body.recoveryCode || "").trim().toUpperCase().replace(/\s+/g, "");
  const user = await st.users.get(id, { type: "json" });
  if (!user) return fail(401, "That email and recovery code don't match.");
  if (user.lockUntil > Date.now()) return fail(429, "Too many attempts. Try again later.");
  if (!(await checkSecret(code, user.rc))) {
    user.fails = (user.fails || 0) + 1;
    if (user.fails >= MAX_FAILS) { user.fails = 0; user.lockUntil = Date.now() + LOCK_MIN * 60000; }
    await st.users.setJSON(id, user);
    return fail(401, "That email and recovery code don't match.");
  }
  if (pw.length < 8) return fail(400, "Use a password with at least 8 characters.");
  const recoveryCode = newRecoveryCode();
  Object.assign(user, { pw: await hashSecret(pw), rc: await hashSecret(recoveryCode), tokenVersion: (user.tokenVersion || 1) + 1, fails: 0, lockUntil: 0 });
  await st.users.setJSON(id, user);
  return json(200, { token: await makeToken(st.config, user), email, recoveryCode });
}

async function authed(st, req) {
  const t = await readToken(st.config, req); if (!t) return null;
  const user = await st.users.get(t.uid, { type: "json" });
  return user && user.tokenVersion === t.v ? user : null;
}

async function progress(st, req, user) {
  const doc = (await st.progress.get(user.id, { type: "json" })) || emptyDoc();
  if (req.method === "GET") {
    const since = +new URL(req.url).searchParams.get("since") || 0;
    return json(200, since && doc.updatedAt <= since ? { unchanged: true, gen: doc.gen, updatedAt: doc.updatedAt } : publicDoc(doc));
  }
  const body = await readBody(req);
  const incoming = cleanState(body.state);
  if (body.mode === "replace") {
    // Reset or import on one device: this becomes the new truth everywhere.
    Object.assign(doc, { gen: doc.gen + 1, state: incoming });
  } else if ((+body.gen || doc.gen) >= doc.gen) {   // gen 0 = a device joining for the first time
    doc.state = mergeState(doc.state, incoming);
  }
  // An older generation means progress was reset or imported elsewhere: the client adopts the server copy.
  doc.updatedAt = Date.now();
  await st.progress.setJSON(user.id, doc);
  return json(200, publicDoc(doc));
}

export default async (req) => {
  const path = new URL(req.url).pathname.replace(/\/+$/, "");
  try {
    const st = stores();
    if (req.method === "POST" && path === "/api/signup") return await signup(st, await readBody(req));
    if (req.method === "POST" && path === "/api/login") return await login(st, await readBody(req));
    if (req.method === "POST" && path === "/api/recover") return await recover(st, await readBody(req));
    if (path === "/api/progress" && (req.method === "GET" || req.method === "POST")) {
      const user = await authed(st, req);
      if (!user) return fail(401, "Please sign in again.");
      return await progress(st, req, user);
    }
    if (path === "/api/health") return json(200, { ok: true });
    return fail(404, "Not found");
  } catch (err) {
    if (err.status) return fail(err.status, err.status === 413 ? "Progress is too large to sync." : "Bad request.");
    console.error(err);
    return fail(500, "Something went wrong on the server. Your progress is still saved on this device.");
  }
};
