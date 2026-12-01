/* Code Path home screen: every language, overall progress, and where to go next. Runs only when no course is open. */
(function () {
  if (window.PP_MODE !== "launcher") return;
  const C = window.CATALOG.slice().sort((a, b) => (a.status === b.status ? a.order - b.order : a.status === "ready" ? -1 : 1));
  const BY = window.CATALOG_BY;
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const key = (k, id) => (id === "python" ? k : k + "@" + id);
  const doneCount = id => (get(key("pp-done3", id), []) || []).length;
  const openURL = (id, hash) => location.pathname + "?l=" + id + "#" + (hash || "home");
  const last = get("pp-lang", null), auth = get("pp-auth", null);
  const ledger = get("pp-xp-ledger", null);
  const xp = ledger ? Object.values(ledger).reduce((a, b) => a + (+b || 0), 0) : get("pp-xp", 0);
  const days = new Set(get("pp-days", []));
  const streak = (() => { const d = new Date(); let n = 0; const fmt = x => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); if (!days.has(fmt(d))) d.setDate(d.getDate() - 1); while (days.has(fmt(d))) { n++; d.setDate(d.getDate() - 1); } return n; })();
  const totalDone = C.filter(c => c.status === "ready").reduce((a, c) => a + doneCount(c.id), 0);
  const readyN = C.filter(c => c.status === "ready").length;
  const HELLO = {python: 'print("Hello, world!")', javascript: 'console.log("Hello, world!");', sql: "SELECT 'Hello, world!' AS greeting;", htmlcss: "<h1>Hello, world!</h1>", typescript: 'const msg: string = "Hello, world!";', java: 'System.out.println("Hello, world!");', c: 'printf("Hello, world!\\n");', cpp: 'std::cout << "Hello, world!\\n";', csharp: 'Console.WriteLine("Hello, world!");', go: 'fmt.Println("Hello, world!")', rust: 'println!("Hello, world!");', php: 'echo "Hello, world!";', bash: 'echo "Hello, world!"', kotlin: 'println("Hello, world!")', swift: 'print("Hello, world!")', ruby: 'puts "Hello, world!"'};
  const PATHS = [
    ["Data & AI", "Analyse data, automate work, build machine-learning models.", ["python", "sql"]],
    ["Websites & web apps", "Build pages, then make them interactive, then make them robust.", ["htmlcss", "javascript", "typescript", "sql"]],
    ["iPhone, iPad & Mac apps", "Make apps for the devices you already use.", ["swift"]],
    ["Android & enterprise", "The languages behind Android and large companies.", ["java", "kotlin"]],
    ["Systems & speed", "Learn how computers really work, then write fast, safe code.", ["c", "cpp", "rust"]],
    ["Servers & the cloud", "Command-line skills and back-end services.", ["bash", "go"]],
  ];
  const tile = (c, big) => `<span class="ltile${big ? " big" : ""}" style="--lc:${c.color}">${esc(c.mono)}</span>`;
  const runBadge = c => c.run === "app" ? `<span class="lbadge app">Runs in the app</span>` : `<span class="lbadge mac">Code runs on your Mac</span>`;
  function card(c) {
    const ready = c.status === "ready", done = ready ? doneCount(c.id) : 0, pct = ready && c.lessons ? Math.round(done / c.lessons * 100) : 0;
    const meta = ready ? `${c.levels} levels · ${c.lessons} lessons · ${c.questions} questions` : "Not written yet";
    const foot = ready
      ? `<div class="lprog"><i style="width:${pct}%"></i></div><div class="lfoot"><span>${done ? `${done} of ${c.lessons} done` : "Not started"}</span><span class="go">${done ? "Continue" : "Start"} →</span></div>`
      : `<div class="lfoot"><span class="lbadge soon">Planned</span><span class="muted">${c.run === "app" ? "Will run in the app" : "Will run on your Mac"}</span></div>`;
    const tag = ready ? "a" : "button";
    return `<${tag} class="lcard${ready ? "" : " soon"}" data-run="${c.run}" ${ready ? `href="${openURL(c.id)}"` : `type="button" data-soon="${c.id}"`}>
      <div class="lhead">${tile(c)}<div><div class="lname">${esc(c.name)}</div><div class="lmeta">${meta}</div></div></div>
      <p class="ltag">${esc(c.tagline)}</p><p class="luses">${esc(c.uses)}</p>
      ${ready ? `<div class="lbadges">${runBadge(c)}</div>` : ""}${foot}</${tag}>`;
  }
  const cont = last && BY[last] && BY[last].status === "ready" ? BY[last] : null;
  const settingsURL = openURL(cont ? cont.id : "python", "settings");
  const root = document.createElement("div");
  root.id = "launch";
  root.innerHTML = `
  <header class="lbar">
    <a class="lbrand" href="./"><span class="brand-mark"><svg class="i" viewBox="0 0 24 24" style="stroke:#fff;width:16px;height:16px"><path d="M4 17l5-6 4 4 7-9"/></svg></span>Code Path</a>
    <div class="lbar-r">
      <a class="lacct" href="${settingsURL}">${auth ? `<svg class="i" viewBox="0 0 24 24"><path d="M7 18a4.5 4.5 0 01-.5-9 6 6 0 0111.4 1.5A3.8 3.8 0 0117.5 18z"/></svg><span>${esc(auth.email)}</span>` : `<span>Sign in to sync</span>`}</a>
      <a class="iconbtn" href="${settingsURL}" aria-label="Settings"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg></a>
    </div>
  </header>
  <main class="lmain">
    <section class="lhero">
      <div class="lhero-txt">
        <div class="eyebrow">Code Path</div>
        <h1>Learn to code, from your first line to expert.</h1>
        <p class="lede">${C.length} languages, each a complete course: detailed lessons, live code, exercises, quizzes and exams. Pick one to begin, and switch any time from the menu at the top of every course.</p>
        <div class="lstats">
          <div><b>${streak}</b><span>day streak</span></div><div><b>${xp.toLocaleString()}</b><span>XP</span></div><div><b>${totalDone}</b><span>lessons done</span></div><div><b>${readyN}/${C.length}</b><span>courses ready</span></div>
        </div>
        ${cont ? `<a class="btn lcont" href="${openURL(cont.id)}">${tile(cont)}Continue ${esc(cont.name)}<span aria-hidden="true">→</span></a>` : `<a class="btn lcont" href="${openURL("python")}">Start with Python <span aria-hidden="true">→</span></a>`}
      </div>
      <div class="hello" aria-hidden="true">
        <div class="hello-bar"><i></i><i></i><i></i><span id="hfile">hello.py</span></div>
        <pre class="hello-code"><span class="hello-gut">1</span><code id="hcode"></code><span class="caret"></span></pre>
        <div class="hello-out"><span>Output</span><code>Hello, world!</code></div>
        <div class="hello-dots" id="hdots"></div>
      </div>
    </section>

    <section>
      <div class="lsec-h"><h2>Choose a language</h2>
        <div class="seg" role="tablist" id="lfilter"><button class="on" data-f="all">All</button><button data-f="app">Runs in the app</button><button data-f="mac">On your Mac</button></div>
      </div>
      <div class="lgrid" id="lgrid">${C.map(card).join("")}</div>
    </section>

    <section>
      <div class="lsec-h"><h2>Not sure where to start?</h2></div>
      <p class="note" style="margin:-6px 0 16px">Pick what you want to build. Each path lists the languages in a sensible order.</p>
      <div class="lpaths">${PATHS.map(([t, d, ids]) => `<div class="lpath"><b>${esc(t)}</b><p>${esc(d)}</p><div class="lchain">${ids.map(id => { const c = BY[id]; return c.status === "ready" ? `<a href="${openURL(id)}" class="lchip">${tile(c)}${esc(c.name)}</a>` : `<span class="lchip soon" title="Planned">${tile(c)}${esc(c.name)}</span>`; }).join('<span class="arrow">→</span>')}</div></div>`).join("")}</div>
    </section>
    <p class="lfine">Your progress saves on this device and works offline. Sign in from Settings to sync it across your iPad, Mac and phone.</p>
  </main>
  <div class="toasts" id="ltoasts" aria-live="polite"></div>`;
  document.body.prepend(root);
  // A course link that only changes the #part (e.g. "#l0-2") opens that course.
  addEventListener("hashchange", () => { const h = location.hash.slice(1); if (h && h !== "start") location.reload(); });

  // Filter
  root.querySelector("#lfilter").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    root.querySelectorAll("#lfilter button").forEach(x => x.classList.toggle("on", x === b));
    root.querySelectorAll(".lcard").forEach(c => { c.hidden = b.dataset.f !== "all" && c.dataset.run !== b.dataset.f; });
  });
  // Courses still being written
  root.addEventListener("click", e => {
    const b = e.target.closest("[data-soon]"); if (!b) return;
    const c = BY[b.dataset.soon], t = document.createElement("div");
    t.className = "toast"; t.innerHTML = `<span><b>${esc(c.name)}</b> isn't written yet. Every course is published only after all its examples and answers have been run, and this one still needs its compiler set up for checking.</span>`;
    const box = root.querySelector("#ltoasts"); box.innerHTML = ""; box.appendChild(t); setTimeout(() => t.remove(), 5000);
  });
  // Hello, world in every language
  const order = C.map(c => c.id), code = root.querySelector("#hcode"), file = root.querySelector("#hfile"), dots = root.querySelector("#hdots");
  dots.innerHTML = order.map(() => "<i></i>").join("");
  const paint = s => esc(s).replace(/(&quot;.*?&quot;|&#39;.*?&#39;)/g, '<span class="ts">$1</span>');
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let idx = Math.max(0, order.indexOf(cont ? cont.id : "python")), timer;
  function show(i) {
    const c = BY[order[i]], text = HELLO[c.id]; file.textContent = "hello." + c.ext;
    root.querySelector(".hello").style.setProperty("--lc", c.color);
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
    if (still) { code.innerHTML = paint(text); return; }
    let n = 0; clearInterval(timer);
    timer = setInterval(() => { n++; code.innerHTML = paint(text.slice(0, n)); if (n >= text.length) clearInterval(timer); }, 38);
  }
  show(idx);
  setInterval(() => { idx = (idx + 1) % order.length; show(idx); }, 3600);
})();
