/* Helpers available to HTML & CSS lesson checks (they run inside the page preview). */
(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const need = (sel) => { const el = $(sel); if (!el) throw new Error("No element matches " + sel); return el; };
  const css = (sel, prop) => getComputedStyle(need(sel)).getPropertyValue(prop).trim();
  const rect = (sel) => need(sel).getBoundingClientRect();
  const NAMES = {"rgb(255, 0, 0)": "red", "rgb(0, 0, 255)": "blue", "rgb(0, 128, 0)": "green", "rgb(0, 0, 0)": "black", "rgb(255, 255, 255)": "white", "rgb(128, 128, 128)": "gray", "rgb(255, 165, 0)": "orange", "rgb(128, 0, 128)": "purple", "rgb(255, 255, 0)": "yellow", "rgba(0, 0, 0, 0)": "transparent", "rgb(255, 192, 203)": "pink", "rgb(0, 128, 128)": "teal", "rgb(165, 42, 42)": "brown", "rgb(255, 99, 71)": "tomato", "rgb(30, 144, 255)": "dodgerblue", "rgb(112, 128, 144)": "slategray", "rgb(0, 0, 128)": "navy", "rgb(255, 215, 0)": "gold", "rgb(128, 0, 0)": "maroon", "rgb(0, 255, 255)": "aqua", "rgb(255, 0, 255)": "fuchsia", "rgb(0, 255, 0)": "lime", "rgb(128, 128, 0)": "olive", "rgb(192, 192, 192)": "silver", "rgb(75, 0, 130)": "indigo", "rgb(238, 130, 238)": "violet", "rgb(250, 128, 114)": "salmon", "rgb(255, 127, 80)": "coral", "rgb(211, 211, 211)": "lightgray", "rgb(169, 169, 169)": "darkgray", "rgb(65, 105, 225)": "royalblue", "rgb(46, 139, 87)": "seagreen", "rgb(220, 20, 60)": "crimson"};
  const named = (c) => NAMES[c] || c;
  const color = (sel, prop) => named(css(sel, prop || "color"));
  const px = (sel, prop) => parseFloat(css(sel, prop));
  const rules = () => { const out = []; const walk = (list, media) => { for (const r of list) { if (r.cssRules && r.media) walk(r.cssRules, r.media.mediaText); else if (r.cssRules && r.conditionText) walk(r.cssRules, r.conditionText); else if (r.cssRules && !r.selectorText) walk(r.cssRules, media); else out.push({sel: r.selectorText || "", text: r.cssText, media: media || ""}); } }; for (const s of document.styleSheets) { try { walk(s.cssRules); } catch (e) {} } return out; };
  const html = () => document.documentElement.outerHTML;
  // at(width, fn): render this page in a hidden frame of the given width (so media and container queries apply),
  // run fn there and resolve with its (JSON-able) result. Works inside the sandboxed preview via postMessage.
  const ME = document.currentScript, SELF = ME ? ME.textContent : "";
  if (ME) ME.setAttribute("data-pp-helpers", "");
  const source = () => {
    const h = "<!doctype html>" + document.documentElement.outerHTML;
    const i = h.indexOf("<script data-pp-helpers"), e = h.lastIndexOf("</body>");
    return i >= 0 ? h.slice(0, i) + (e > i ? h.slice(e) : "") : h;
  };
  let atSeq = 0;
  const at = (width, fn, height) => new Promise((resolve, reject) => {
    const token = "at" + (++atSeq) + Math.random().toString(36).slice(2);
    const f = document.createElement("iframe");
    f.style.cssText = "position:absolute;left:-100000px;top:0;border:0;width:" + width + "px;height:" + (height || 800) + "px";
    const run = "<script>" + SELF.replace(/<\/script/gi, "<\\/script") + "<\/script><script>addEventListener('load', () => setTimeout(() => { let m; try { m = {v: (" + fn.toString() + ")()}; } catch (e) { m = {e: e.message}; } parent.postMessage(Object.assign({ppAt: " + JSON.stringify(token) + "}, m), '*'); }, 30));<\/script>";
    let src = source(); const e = src.lastIndexOf("</body>");
    src = e >= 0 ? src.slice(0, e) + run + src.slice(e) : src + run;
    const done = (ev) => { if (!ev.data || ev.data.ppAt !== token) return; removeEventListener("message", done); clearTimeout(t); f.remove(); if ("e" in ev.data) reject(new Error(ev.data.e)); else resolve(ev.data.v); };
    const t = setTimeout(() => { removeEventListener("message", done); f.remove(); reject(new Error("The test frame at " + width + "px didn't load.")); }, 4000);
    addEventListener("message", done);
    f.srcdoc = src; document.body.appendChild(f);
  });
  Object.assign(window, {$, $$, css, rect, named, color, px, rules, html, at});
})();
