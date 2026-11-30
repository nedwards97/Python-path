/* generated from course-src/htmlcss/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Responsive design",
"blurb": "Pages that work from iPhone to iPad to Mac: the viewport, fluid units, media queries and mobile-first CSS, clamp() for fluid type, responsive images, container queries, modern viewport units, responsive navigation and user-preference media features, ending with a responsive landing page.",
"lessons": [
{
"t": "The viewport and fluid foundations",
"m": 14,
"b": "<p>Phones assume old websites are designed for a ~980px desktop screen and shrink them to fit, unless you add the <strong>viewport meta tag</strong> (every page you build should have it):</p>\n<pre><code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;</code></pre>\n<p>Then build <strong>fluid</strong> layouts that stretch and shrink:</p>\n<ul><li>Use <code>max-width</code> rather than <code>width</code> for containers: <code>.container { max-width: 1100px; margin-inline: auto; padding-inline: 16px; }</code>: full width on phones, capped and centred on desktops.</li><li>Images: <code>img { max-width: 100%; height: auto; }</code> so they never overflow.</li><li>Relative units: <code>%</code> for widths, <code>rem</code> for type and spacing, <code>ch</code> for readable line lengths (<code>max-width: 65ch</code>).</li><li>Let content wrap: Flexbox <code>flex-wrap</code> and Grid <code>auto-fit</code> (Level 4).</li></ul>\n<p>Test by resizing: nothing should overflow horizontally at 320px wide (the narrowest common phone).</p>",
"ex": "<style>\n  .container { max-width: 420px; margin-inline: auto; padding-inline: 16px; background: #f4f1ea; }\n  .container img { max-width: 100%; height: auto; display: block; }\n  .prose { max-width: 40ch; }\n</style>\n<div class=\"container\">\n  <h3>Fluid container</h3>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='200'%3E%3Crect width='900' height='200' fill='teal'/%3E%3C/svg%3E\" alt=\"Teal banner\">\n  <p class=\"prose\">This paragraph is capped at 40 characters per line, which keeps it comfortable to read on any screen.</p>\n</div>",
"task": "<p>Make this page responsive: add the viewport meta tag in the head; make <code>.container</code> <code>max-width: 960px</code>, centred with <code>margin-inline: auto</code> and <code>16px</code> side padding (<code>padding-inline</code>); and stop images overflowing with <code>max-width: 100%</code> and <code>height: auto</code>.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Plans</title>\n<style>\n  .container { width: 960px; }\n</style>\n</head>\n<body>\n<div class=\"container\">\n  <h1>Training plans</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='300'%3E%3Crect width='1200' height='300' fill='teal'/%3E%3C/svg%3E\" alt=\"Plans banner\" width=\"1200\" height=\"300\">\n</div>\n</body>\n</html>",
"ck": "const vp = $('meta[name=\"viewport\"]');\nassert(vp && /width=device-width/.test(vp.content) && /initial-scale=1/.test(vp.content), 'Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">.');\nassert(css(\".container\", \"max-width\") === \"960px\", \"Use max-width: 960px instead of a fixed width.\");\nassert(css(\".container\", \"padding-left\") === \"16px\" && css(\".container\", \"padding-right\") === \"16px\", \"Add padding-inline: 16px.\");\nconst narrow = await at(360, () => ({w: document.querySelector(\".container\").getBoundingClientRect().width, img: document.querySelector(\"img\").getBoundingClientRect().width, h: document.querySelector(\"img\").getBoundingClientRect().height, scroll: document.documentElement.scrollWidth}));\nassert(narrow.w <= 360 && narrow.scroll <= 360, \"At 360px wide nothing should overflow: replace width with max-width.\");\nassert(narrow.img <= 328 && Math.abs(narrow.h - narrow.img / 4) < 2, \"Images need max-width: 100% and height: auto so they shrink in proportion.\");\nconst wide = await at(1200, () => { const r = document.querySelector(\".container\").getBoundingClientRect(); return {l: r.left, r: innerWidth - r.right}; });\nassert(Math.abs(wide.l - wide.r) < 2, \"At 1200px the container should be centred (margin-inline: auto).\");",
"h": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> ... .container { max-width: 960px; margin-inline: auto; padding-inline: 16px; } img { max-width: 100%; height: auto; }",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Plans</title>\n<style>\n  .container { max-width: 960px; margin-inline: auto; padding-inline: 16px; }\n  img { max-width: 100%; height: auto; }\n</style>\n</head>\n<body>\n<div class=\"container\">\n  <h1>Training plans</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='300'%3E%3Crect width='1200' height='300' fill='teal'/%3E%3C/svg%3E\" alt=\"Plans banner\" width=\"1200\" height=\"300\">\n</div>\n</body>\n</html>",
"deeper": "<p>This lesson's checker renders your page in hidden frames 360px and 1200px wide, the same technique as Safari's Responsive Design Mode (Develop → Enter Responsive Design Mode) and Chrome's device toolbar.</p>\n<p>Keep the <code>width</code> and <code>height</code> attributes on images even when CSS makes them fluid: the browser uses their ratio to reserve space before the image loads (avoiding layout shift), and <code>height: auto</code> keeps the proportions.</p>\n<p>Never disable zoom with <code>maximum-scale=1</code> or <code>user-scalable=no</code>: people with low vision rely on pinch-zoom, and WCAG treats blocking it as a failure.</p>",
"terms": [
[
"viewport meta tag",
"Tells mobile browsers to use the device width."
],
[
"fluid layout",
"A layout that stretches and shrinks with the screen."
],
[
"max-width",
"Caps a width without forcing it."
],
[
"margin-inline: auto",
"Centres a block horizontally."
],
[
"ch",
"The width of the \"0\" character; good for line lengths."
]
],
"mistakes": [
"Forgetting the viewport meta tag (tiny zoomed-out pages on phones).",
"Fixed pixel widths that overflow small screens.",
"Disabling pinch-zoom."
],
"recap": [
"Viewport meta on every page.",
"max-width + margin-inline: auto for containers.",
"img { max-width: 100%; height: auto; }",
"Test down to 320px."
],
"qs": [
{
"q": "What content value should the viewport meta tag have?",
"w": "Never block zoom.",
"o": [
"width=device-width, initial-scale=1",
"width=980",
"user-scalable=no"
],
"a": 0
},
{
"q": "How wide is the box, in pixels, inside a 300px container?",
"w": "max-width caps but doesn't force.",
"v": "String(Math.round(rect(\".b\").width))",
"c": "<style>.c { width: 300px; } .b { max-width: 500px; }</style><div class=\"c\"><div class=\"b\">x</div></div>",
"a": "300"
},
{
"q": "How tall does the image become?",
"w": "Scaled to 200 wide keeps the 4:1 ratio.",
"v": "String(Math.round(rect(\"img\").height))",
"c": "<style>.c { width: 200px; } img { max-width: 100%; height: auto; }</style><div class=\"c\"><img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='100'/%3E\" width=\"400\" height=\"100\" alt=\"\"></div>",
"a": "50"
},
{
"q": "Which unit is best for capping line length?",
"w": "About 45–75ch reads well.",
"o": [
"ch",
"px",
"vh"
],
"a": 0
},
{
"q": "What's the narrowest common width to test?",
"w": "Small phones and zoomed views.",
"a": [
"320",
"320px"
]
},
{
"q": "Why keep width and height attributes on fluid images?",
"w": "The ratio is used before loading.",
"o": [
"So the browser reserves space and avoids layout shift",
"They override max-width",
"They're required by HTML"
],
"a": 0
}
]
},
{
"t": "Media queries",
"m": 18,
"b": "<p>A <strong>media query</strong> applies CSS only when a condition is true, usually about the viewport width:</p>\n<pre><code>@media (min-width: 768px) {\n  .layout { grid-template-columns: 240px 1fr; }\n}</code></pre>\n<ul><li><code>min-width: 768px</code>: 768px and wider. <code>max-width: 767px</code>: up to 767px.</li><li>The modern range syntax reads more naturally: <code>@media (width >= 768px)</code>, <code>@media (400px &lt;= width &lt; 900px)</code>.</li><li>Combine with <code>and</code>, list alternatives with commas, and negate with <code>not</code>.</li><li>Media queries don't add specificity; they're just conditions, so put them <em>after</em> the rules they override.</li></ul>\n<p>Choose <strong>breakpoints</strong> where your content breaks, not for specific devices. Common starting points: ~600px (large phones / small tablets), ~900px (tablets/laptops), ~1200px (desktops).</p>",
"ex": "<style>\n  .grid { display: grid; gap: 8px; }\n  .grid div { background: #eef7f5; padding: 12px; border: 1px solid teal; }\n  @media (width >= 400px) { .grid { grid-template-columns: 1fr 1fr; } }\n  @media (width >= 600px) { .grid { grid-template-columns: repeat(4, 1fr); } }\n  .label::after { content: \"narrow\"; }\n  @media (width >= 600px) { .label::after { content: \"wide\"; } }\n</style>\n<p>This preview is currently: <strong class=\"label\"></strong></p>\n<div class=\"grid\"><div>1</div><div>2</div><div>3</div><div>4</div></div>",
"task": "<p>The layout starts as one column. Add a media query so that at <code>720px</code> and wider, <code>.layout</code> has two columns (<code>grid-template-columns: 2fr 1fr</code>) and <code>.sidebar</code> gets a <code>1px solid #ddd</code> left border.</p>",
"st": "<style>\n  .layout { display: grid; gap: 16px; }\n  .sidebar { padding: 8px; }\n</style>\n<div class=\"layout\">\n  <main>Today's workout: upper body</main>\n  <aside class=\"sidebar\">Streak: 12 days</aside>\n</div>",
"ck": "const small = await at(500, () => ({cols: getComputedStyle(document.querySelector(\".layout\")).gridTemplateColumns.split(\" \").length, b: getComputedStyle(document.querySelector(\".sidebar\")).borderLeftStyle}));\nassert(small.cols === 1 && small.b === \"none\", \"Below 720px it should stay one column with no border.\");\nconst big = await at(900, () => { const c = getComputedStyle(document.querySelector(\".layout\")).gridTemplateColumns.split(\" \").map(parseFloat); const s = getComputedStyle(document.querySelector(\".sidebar\")); return {c, b: s.borderLeftStyle + \" \" + s.borderLeftWidth + \" \" + s.borderLeftColor}; });\nassert(big.c.length === 2 && Math.abs(big.c[0] / big.c[1] - 2) < 0.05, \"At 720px and wider use grid-template-columns: 2fr 1fr.\");\nassert(big.b === \"solid 1px rgb(221, 221, 221)\", \"At 720px and wider give .sidebar border-left: 1px solid #ddd.\");\nconst edge = await at(720, () => getComputedStyle(document.querySelector(\".layout\")).gridTemplateColumns.split(\" \").length);\nassert(edge === 2, \"Exactly 720px should already be two columns: use min-width: 720px (or width >= 720px).\");",
"h": "@media (min-width: 720px) { .layout { grid-template-columns: 2fr 1fr; } .sidebar { border-left: 1px solid #ddd; } }",
"s": "<style>\n  .layout { display: grid; gap: 16px; }\n  .sidebar { padding: 8px; }\n  @media (min-width: 720px) {\n    .layout { grid-template-columns: 2fr 1fr; }\n    .sidebar { border-left: 1px solid #ddd; }\n  }\n</style>\n<div class=\"layout\">\n  <main>Today's workout: upper body</main>\n  <aside class=\"sidebar\">Streak: 12 days</aside>\n</div>",
"deeper": "<p>Media query widths in <code>em</code> (<code>min-width: 45em</code>) respond to the user's browser font-size setting, so layouts adapt when someone increases their default text size, a subtle accessibility win.</p>\n<p>Avoid overlapping ranges: with <code>max-width: 768px</code> and <code>min-width: 768px</code>, both apply at exactly 768px. The range syntax (<code>width &lt; 768px</code> and <code>width &gt;= 768px</code>) eliminates the gap-or-overlap problem.</p>\n<p>Breakpoints can also be applied to stylesheets: <code>&lt;link rel=\"stylesheet\" href=\"wide.css\" media=\"(min-width: 900px)\"&gt;</code>.</p>",
"terms": [
[
"media query",
"A condition that applies CSS only when true."
],
[
"breakpoint",
"A width where the layout changes."
],
[
"min-width / max-width",
"Width conditions in media queries."
],
[
"range syntax",
"Writing conditions like (width >= 768px)."
]
],
"mistakes": [
"Breakpoints chosen for specific devices instead of content.",
"Overlapping min-width and max-width at the same value.",
"Putting media queries before the rules they should override."
],
"recap": [
"@media (min-width: X) { ... }",
"Range syntax: (width >= X).",
"Breakpoints where content breaks.",
"No extra specificity: order matters."
],
"qs": [
{
"q": "At 800px wide, does @media (min-width: 768px) apply?",
"w": "800 ≥ 768.",
"o": [
"Yes",
"No"
],
"a": 0
},
{
"q": "At exactly 768px, does @media (max-width: 767px) apply?",
"w": "768 > 767.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What colour is the paragraph in a 900px frame?",
"w": "900 ≥ 600.",
"v": "await at(900, () => getComputedStyle(document.querySelector(\"p\")).color === \"rgb(0, 128, 0)\" ? \"green\" : \"red\")",
"c": "<style>p { color: red; } @media (min-width: 600px) { p { color: green; } }</style><p>x</p>",
"a": "green"
},
{
"q": "What colour is the paragraph in a 900px frame?",
"w": "The later rule wins: media queries add no specificity.",
"v": "await at(900, () => getComputedStyle(document.querySelector(\"p\")).color === \"rgb(0, 128, 0)\" ? \"green\" : \"red\")",
"c": "<style>@media (min-width: 600px) { p { color: green; } } p { color: red; }</style><p>x</p>",
"a": "red"
},
{
"q": "Where should breakpoints go?",
"w": "Content-driven.",
"o": [
"Where the content starts to look broken",
"At the exact width of popular phones",
"Every 100px"
],
"a": 0
},
{
"q": "Which syntax means 768px and wider?",
"w": "The range syntax.",
"o": [
"(width >= 768px)",
"(width > 767)",
"(768px+)"
],
"a": 0
}
]
},
{
"t": "Mobile-first CSS",
"m": 14,
"b": "<p><strong>Mobile-first</strong> means writing the base styles for small screens and adding complexity with <code>min-width</code> media queries as space grows:</p>\n<pre><code>.nav { display: flex; flex-direction: column; }        /* phones */\n@media (min-width: 640px) { .nav { flex-direction: row; } }   /* bigger */</code></pre>\n<p>Why it's the industry default:</p>\n<ul><li>Small-screen layouts are simpler (single column), so the base CSS is short; wider layouts <em>add</em> columns.</li><li>Phones (the slowest devices) parse the least overriding CSS.</li><li>It forces you to prioritise content: what matters most goes first.</li></ul>\n<p>The opposite, desktop-first with <code>max-width</code> queries, ends up undoing lots of desktop styles for phones.</p>",
"ex": "<style>\n  .cards { display: grid; gap: 8px; }\n  .cards div { background: #eef7f5; padding: 10px; }\n  .hide-sm { display: none; }\n  @media (min-width: 500px) {\n    .cards { grid-template-columns: 1fr 1fr; }\n    .hide-sm { display: block; }\n  }\n</style>\n<div class=\"cards\"><div>Base: one column</div><div>Adds a column at 500px</div><div class=\"hide-sm\">Extra detail only on wider screens</div></div>",
"task": "<p>Rewrite this desktop-first CSS mobile-first: the base <code>.features</code> rule should be a single column (<code>display: grid; gap: 12px</code>), and a <code>min-width: 800px</code> query should add <code>grid-template-columns: repeat(3, 1fr)</code>. Remove the <code>max-width</code> query.</p>",
"st": "<style>\n  .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  @media (max-width: 799px) {\n    .features { grid-template-columns: 1fr; }\n  }\n</style>\n<section class=\"features\"><div>Track workouts</div><div>Log meals</div><div>See progress</div></section>",
"ck": "const text = $$(\"style\").map((s) => s.textContent).join(\"\\n\");\nassert(!/max-width/.test(text), \"Remove the max-width media query.\");\nassert(/@media[^{]*(min-width:\\s*800px|width\\s*>=\\s*800px)/.test(text), \"Add @media (min-width: 800px).\");\nconst n = await at(500, () => getComputedStyle(document.querySelector(\".features\")).gridTemplateColumns.split(\" \").length);\nconst w = await at(1000, () => getComputedStyle(document.querySelector(\".features\")).gridTemplateColumns.split(\" \").length);\nassert(n === 1, \"The base (small-screen) style should be one column.\");\nassert(w === 3, \"At 800px and wider there should be three columns.\");",
"h": ".features { display: grid; gap: 12px; } @media (min-width: 800px) { .features { grid-template-columns: repeat(3, 1fr); } }",
"s": "<style>\n  .features { display: grid; gap: 12px; }\n  @media (min-width: 800px) {\n    .features { grid-template-columns: repeat(3, 1fr); }\n  }\n</style>\n<section class=\"features\"><div>Track workouts</div><div>Log meals</div><div>See progress</div></section>",
"deeper": "<p>Tailwind CSS is built mobile-first: an unprefixed class like <code>grid-cols-1</code> applies everywhere and <code>md:grid-cols-3</code> applies from the medium breakpoint up. Understanding this lesson is understanding Tailwind's responsive model.</p>\n<p>Mobile-first is about CSS order, not about designing only for phones. Designers often sketch the desktop first; the code still starts small.</p>\n<p>Hiding content on mobile (<code>display: none</code>) should be rare: phone users usually want the same information. Rearranging it is better than removing it.</p>",
"terms": [
[
"mobile-first",
"Base styles for small screens, enhanced with min-width queries."
],
[
"desktop-first",
"Base styles for desktop, overridden with max-width queries."
],
[
"progressive enhancement",
"Adding features as capabilities allow."
]
],
"mistakes": [
"Writing desktop CSS first and undoing it for phones.",
"Hiding important content on mobile.",
"Mixing min-width and max-width queries randomly."
],
"recap": [
"Base CSS = small screen.",
"min-width queries add layout.",
"Less CSS for slower devices.",
"Prioritise content."
],
"qs": [
{
"q": "Which media feature does mobile-first CSS mostly use?",
"w": "Enhance as screens grow.",
"o": [
"min-width",
"max-width",
"orientation"
],
"a": 0
},
{
"q": "In mobile-first CSS, what are the styles outside any media query for?",
"w": "The base.",
"o": [
"Small screens (and everything else by default)",
"Desktop only",
"Print"
],
"a": 0
},
{
"q": "How many columns at 400px?",
"w": "The base style.",
"v": "String(await at(400, () => getComputedStyle(document.querySelector(\".g\")).gridTemplateColumns.split(\" \").length))",
"c": "<style>.g { display: grid; } @media (min-width: 600px) { .g { grid-template-columns: 1fr 1fr; } }</style><div class=\"g\"></div>",
"a": "1"
},
{
"q": "How many columns at 700px?",
"w": "The query adds a column.",
"v": "String(await at(700, () => getComputedStyle(document.querySelector(\".g\")).gridTemplateColumns.split(\" \").length))",
"c": "<style>.g { display: grid; } @media (min-width: 600px) { .g { grid-template-columns: 1fr 1fr; } }</style><div class=\"g\"></div>",
"a": "2"
},
{
"q": "In Tailwind, what does md:grid-cols-3 mean?",
"w": "Mobile-first min-width.",
"o": [
"Three columns from the medium breakpoint up",
"Three columns only on medium screens",
"Three columns below medium"
],
"a": 0
},
{
"q": "Why is mobile-first CSS usually shorter?",
"w": "Adding beats undoing.",
"o": [
"Small layouts are simpler, and wider ones add rather than undo",
"Phones support less CSS",
"It skips media queries"
],
"a": 0
}
]
},
{
"t": "Fluid type and spacing with clamp()",
"m": 16,
"b": "<p>Instead of jumping between font sizes at breakpoints, sizes can scale smoothly with the viewport using <code>clamp(min, preferred, max)</code>:</p>\n<pre><code>h1 { font-size: clamp(1.75rem, 1rem + 3vw, 3rem); }</code></pre>\n<p>The preferred value <code>1rem + 3vw</code> grows with the viewport (<code>1vw</code> = 1% of its width), and clamp keeps it between 1.75rem and 3rem. Including a <code>rem</code> part matters: pure <code>vw</code> text ignores the user's zoom and font-size settings.</p>\n<p>Related functions:</p>\n<ul><li><code>min(a, b)</code>: the smaller. <code>width: min(100%, 700px)</code> is a one-line fluid container.</li><li><code>max(a, b)</code>: the larger. <code>padding: max(16px, 4vw)</code>.</li><li><code>calc()</code>: arithmetic mixing units: <code>calc(100% - 2rem)</code>.</li></ul>\n<p>The same idea applies to spacing: <code>gap: clamp(12px, 2vw, 32px)</code>.</p>",
"ex": "<style>\n  h2 { font-size: clamp(1.25rem, 0.8rem + 3vw, 2.5rem); margin: 0 0 8px; }\n  .box { width: min(100%, 360px); padding: max(12px, 3vw); background: #eef7f5; }\n</style>\n<h2>Resize me: fluid heading</h2>\n<div class=\"box\">width: min(100%, 360px); padding grows with the viewport but never below 12px.</div>",
"task": "<p>Make the hero heading fluid: <code>font-size: clamp(2rem, 1rem + 4vw, 4rem)</code>. Make <code>.hero</code> a fluid width with <code>width: min(100% - 32px, 900px)</code> centred with <code>margin-inline: auto</code>.</p>",
"st": "<style>\n  .hero h1 { font-size: 64px; }\n  .hero { width: 900px; }\n</style>\n<section class=\"hero\"><h1>Get stronger, one rep at a time</h1></section>",
"ck": "const fs = (w) => at(w, () => ({f: parseFloat(getComputedStyle(document.querySelector(\"h1\")).fontSize), w: document.querySelector(\".hero\").getBoundingClientRect().width, l: document.querySelector(\".hero\").getBoundingClientRect().left}));\nconst a = await fs(320), b = await fs(800), c = await fs(1600);\nassert(Math.round(a.f) === 32, \"At 320px the heading should hit the 2rem minimum (32px). It's \" + a.f + \"px.\");\nassert(Math.abs(b.f - 48) < 1, \"At 800px it should be 1rem + 4vw = 48px. It's \" + b.f + \"px.\");\nassert(Math.round(c.f) === 64, \"At 1600px it should cap at 4rem (64px).\");\nassert(Math.round(a.w) === 288 && Math.round(c.w) === 900, \"Use width: min(100% - 32px, 900px).\");\nassert(Math.round(a.l) === 16, \"Centre it with margin-inline: auto.\");",
"h": ".hero h1 { font-size: clamp(2rem, 1rem + 4vw, 4rem); } .hero { width: min(100% - 32px, 900px); margin-inline: auto; }",
"s": "<style>\n  body { margin: 0; }\n  .hero h1 { font-size: clamp(2rem, 1rem + 4vw, 4rem); }\n  .hero { width: min(100% - 32px, 900px); margin-inline: auto; }\n</style>\n<section class=\"hero\"><h1>Get stronger, one rep at a time</h1></section>",
"deeper": "<p>Why does the solution reset body's margin? Without it, the hero sits inside body's 8px margins, so its left edge would be 24px, not 16px. Small defaults like this are why resets exist.</p>\n<p>Tools like Utopia (utopia.fyi) generate a whole fluid type and spacing scale of clamp() values from a min and max viewport and a ratio; many design systems use them.</p>\n<p>Inside min() and max(), math works without calc(): <code>min(100% - 32px, 900px)</code> is valid. WCAG requires text to be resizable to 200%; clamp() with a rem component respects that, while a max in px can block it.</p>",
"terms": [
[
"clamp()",
"A value between a minimum and maximum, preferring a fluid middle."
],
[
"vw",
"1% of the viewport width."
],
[
"min() / max()",
"The smaller or larger of several values."
],
[
"fluid typography",
"Type that scales smoothly with the viewport."
]
],
"mistakes": [
"Pure vw font sizes that ignore zoom.",
"Many breakpoint jumps instead of one fluid value.",
"Forgetting calc() is unnecessary inside clamp/min/max."
],
"recap": [
"clamp(min, fluid, max).",
"Mix rem + vw for accessible scaling.",
"min(100%, X) for fluid widths.",
"Works for spacing too."
],
"qs": [
{
"q": "What font-size in px results at 1000px wide?",
"w": "2% of 1000.",
"v": "String(await at(1000, () => parseFloat(getComputedStyle(document.querySelector(\"p\")).fontSize)))",
"c": "<style>p { font-size: clamp(12px, 2vw, 40px); }</style><p>x</p>",
"a": "20"
},
{
"q": "What font-size in px results at 400px wide?",
"w": "8px is below the 12px minimum.",
"v": "String(await at(400, () => parseFloat(getComputedStyle(document.querySelector(\"p\")).fontSize)))",
"c": "<style>p { font-size: clamp(12px, 2vw, 40px); }</style><p>x</p>",
"a": "12"
},
{
"q": "How wide is the box, in pixels?",
"w": "The smaller of 300 and 500.",
"v": "String(Math.round(rect(\".b\").width))",
"c": "<style>.c { width: 300px; } .b { width: min(100%, 500px); }</style><div class=\"c\"><div class=\"b\"></div></div>",
"a": "300"
},
{
"q": "What is padding: max(10px, 1vw) at 2000px wide, in px?",
"w": "1vw = 20px is larger.",
"v": "String(await at(2000, () => parseFloat(getComputedStyle(document.querySelector(\"p\")).paddingTop)))",
"c": "<style>p { padding: max(10px, 1vw); }</style><p>x</p>",
"a": "20"
},
{
"q": "Why include rem in a fluid font-size like 1rem + 2vw?",
"w": "Accessibility.",
"o": [
"So text still responds to zoom and font-size settings",
"vw doesn't work alone",
"To make it smaller"
],
"a": 0
},
{
"q": "What does 1vw equal?",
"w": "% is relative to the parent.",
"o": [
"1% of the viewport width",
"1px",
"1% of the parent width"
],
"a": 0
}
]
},
{
"t": "Responsive images",
"m": 16,
"b": "<p>A 2000px photo is wasteful on a phone; a 400px one is blurry on a Retina Mac. HTML lets the browser pick:</p>\n<pre><code>&lt;img src=\"run-800.jpg\"\n     srcset=\"run-400.jpg 400w, run-800.jpg 800w, run-1600.jpg 1600w\"\n     sizes=\"(min-width: 900px) 50vw, 100vw\"\n     alt=\"Runner at sunrise\" width=\"1600\" height=\"900\" loading=\"lazy\"&gt;</code></pre>\n<ul><li><code>srcset</code> lists files with their real widths (<code>w</code>).</li><li><code>sizes</code> tells the browser how wide the image will display: half the viewport on wide screens, full width otherwise.</li><li>The browser picks the best file for the screen size <em>and</em> pixel density.</li><li>For fixed-size images (avatars), use density descriptors: <code>srcset=\"me.jpg 1x, me@2x.jpg 2x\"</code>.</li></ul>\n<p><code>&lt;picture&gt;</code> handles art direction (a different crop on phones) and modern formats:</p>\n<pre><code>&lt;picture&gt;\n  &lt;source type=\"image/avif\" srcset=\"hero.avif\"&gt;\n  &lt;source media=\"(max-width: 600px)\" srcset=\"hero-square.jpg\"&gt;\n  &lt;img src=\"hero.jpg\" alt=\"...\"&gt;\n&lt;/picture&gt;</code></pre>",
"ex": "<picture>\n  <source media=\"(min-width: 600px)\" srcset=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='150'%3E%3Crect width='600' height='150' fill='teal'/%3E%3Ctext x='20' y='90' font-size='40' fill='white'%3EWide crop%3C/text%3E%3C/svg%3E\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='tomato'/%3E%3Ctext x='20' y='160' font-size='40' fill='white'%3ESquare crop%3C/text%3E%3C/svg%3E\" alt=\"Hero image that changes crop with screen size\" style=\"max-width: 100%; height: auto\">\n</picture>",
"task": "<p>Make the image responsive: add <code>srcset=\"meal-480.jpg 480w, meal-960.jpg 960w, meal-1440.jpg 1440w\"</code> and <code>sizes=\"(min-width: 800px) 33vw, 100vw\"</code>, keep the <code>alt</code>, add <code>width=\"1440\"</code> and <code>height=\"960\"</code>, and lazy-load it with <code>loading=\"lazy\"</code>.</p>",
"st": "<img src=\"meal-960.jpg\" alt=\"Chicken, rice and broccoli meal prep in containers\">",
"ck": "const i = $(\"img\");\nconst set = (i.getAttribute(\"srcset\") || \"\").split(\",\").map((s) => s.trim());\nassert(set.length === 3 && /meal-480\\.jpg\\s+480w/.test(set[0]) && /meal-960\\.jpg\\s+960w/.test(set[1]) && /meal-1440\\.jpg\\s+1440w/.test(set[2]), \"Add srcset with the three files and their w widths.\");\nassert(/\\(min-width:\\s*800px\\)\\s+33vw\\s*,\\s*100vw/.test(i.getAttribute(\"sizes\") || \"\"), 'Add sizes=\"(min-width: 800px) 33vw, 100vw\".');\nassert(i.getAttribute(\"width\") === \"1440\" && i.getAttribute(\"height\") === \"960\", \"Add width and height attributes.\");\nassert(i.getAttribute(\"loading\") === \"lazy\" && i.alt.length > 10, \"Add loading=\\\"lazy\\\" and keep the alt text.\");",
"h": "<img src=\"meal-960.jpg\" srcset=\"meal-480.jpg 480w, meal-960.jpg 960w, meal-1440.jpg 1440w\" sizes=\"(min-width: 800px) 33vw, 100vw\" width=\"1440\" height=\"960\" loading=\"lazy\" alt=\"...\">",
"s": "<img src=\"meal-960.jpg\" srcset=\"meal-480.jpg 480w, meal-960.jpg 960w, meal-1440.jpg 1440w\" sizes=\"(min-width: 800px) 33vw, 100vw\" width=\"1440\" height=\"960\" loading=\"lazy\" alt=\"Chicken, rice and broccoli meal prep in containers\">",
"deeper": "<p>Don't lazy-load the main image visible on first load (often the hero): it delays your Largest Contentful Paint, a Core Web Vital. Use <code>fetchpriority=\"high\"</code> on it instead (Level 7).</p>\n<p>AVIF and WebP are typically 30–50% smaller than JPEG at the same quality; <code>&lt;picture&gt;</code> with type sources lets browsers that support them use them while others fall back.</p>\n<p>Image CDNs (Cloudinary, Imgix, Netlify Image CDN) generate the resized files from one original via URL parameters, so you rarely create the variants by hand.</p>",
"terms": [
[
"srcset",
"A list of image files with widths or densities."
],
[
"sizes",
"How wide the image will display, per media condition."
],
[
"w descriptor",
"The real pixel width of a file in srcset."
],
[
"picture",
"An element offering alternative sources."
],
[
"art direction",
"Different crops or images for different screens."
]
],
"mistakes": [
"One huge image for every device.",
"Missing sizes with w descriptors (the browser assumes 100vw).",
"Lazy-loading the hero image."
],
"recap": [
"srcset + sizes let the browser choose.",
"x descriptors for fixed-size images.",
"picture for art direction and formats.",
"width/height + loading=\"lazy\" below the fold."
],
"qs": [
{
"q": "What does the 800w in srcset mean?",
"w": "The file's real width.",
"o": [
"The file is 800 pixels wide",
"Show it at 800px",
"Use it above 800px screens"
],
"a": 0
},
{
"q": "Which attribute tells the browser how wide the image will display?",
"w": "With media conditions.",
"a": "sizes"
},
{
"q": "Which element supports art direction with different crops?",
"w": "With source elements.",
"a": [
"picture",
"<picture>"
]
},
{
"q": "How many sources does the picture offer before the img fallback?",
"w": "AVIF and WebP, then JPEG.",
"v": "String($$(\"picture source\").length)",
"c": "<picture><source type=\"image/avif\" srcset=\"a.avif\"><source type=\"image/webp\" srcset=\"a.webp\"><img src=\"a.jpg\" alt=\"\"></picture>",
"a": "2"
},
{
"q": "Which images should NOT be lazy-loaded?",
"w": "It delays the largest paint.",
"o": [
"The main image visible on first load",
"Images far down the page",
"Gallery thumbnails"
],
"a": 0
},
{
"q": "Which srcset suits a fixed 64px avatar on Retina screens?",
"w": "Density descriptors.",
"o": [
"me.jpg 1x, me@2x.jpg 2x",
"me.jpg 64w",
"me.jpg 100vw"
],
"a": 0
}
]
},
{
"t": "Container queries",
"m": 16,
"b": "<p>Media queries respond to the <em>viewport</em>. But a card might sit in a wide main column on one page and a narrow sidebar on another. <strong>Container queries</strong> let a component respond to the width of its <em>container</em>:</p>\n<pre><code>.card-wrap { container-type: inline-size; }\n\n@container (min-width: 400px) {\n  .card { display: grid; grid-template-columns: 120px 1fr; }\n}</code></pre>\n<ul><li><code>container-type: inline-size</code> on an ancestor makes it a query container.</li><li><code>@container (min-width: 400px)</code> applies when that container is at least 400px wide.</li><li>Name containers to target a specific one: <code>container: card / inline-size;</code> then <code>@container card (min-width: 400px)</code>.</li><li>Container units: <code>cqi</code> = 1% of the container's inline size (<code>font-size: clamp(1rem, 4cqi, 2rem)</code>).</li></ul>\n<p>Supported in all major browsers since 2023, they make truly reusable components possible.</p>",
"ex": "<style>\n  .wrap { container-type: inline-size; border: 1px dashed #ccc; padding: 8px; margin-bottom: 10px; }\n  .card { background: #eef7f5; padding: 10px; border-radius: 8px; }\n  .card .pic { height: 60px; background: teal; border-radius: 6px; margin-bottom: 8px; }\n  @container (min-width: 380px) {\n    .card { display: grid; grid-template-columns: 100px 1fr; gap: 10px; align-items: center; }\n    .card .pic { margin: 0; }\n  }\n</style>\n<div class=\"wrap\" style=\"width: 240px\"><div class=\"card\"><div class=\"pic\"></div>Narrow container: stacked</div></div>\n<div class=\"wrap\" style=\"width: 460px\"><div class=\"card\"><div class=\"pic\"></div>Wide container: side by side, same CSS</div></div>",
"task": "<p>Make the product card adapt to its container: give <code>.slot</code> <code>container-type: inline-size</code>, and with <code>@container (min-width: 420px)</code> make <code>.product</code> a two-column grid (<code>grid-template-columns: 140px 1fr</code>). The narrow slot should stay stacked; the wide one should go side by side.</p>",
"st": "<style>\n  .product { background: #f4f1ea; padding: 12px; border-radius: 10px; }\n  .product .img { height: 80px; background: teal; border-radius: 8px; }\n</style>\n<div class=\"slot\" style=\"width: 260px\"><div class=\"product narrow\"><div class=\"img\"></div><h3>Protein oats</h3></div></div>\n<div class=\"slot\" style=\"width: 560px\"><div class=\"product wide\"><div class=\"img\"></div><h3>Protein oats</h3></div></div>",
"ck": "assert(css(\".slot\", \"container-type\") === \"inline-size\", \"Give .slot container-type: inline-size.\");\nassert(css(\".narrow\", \"display\") !== \"grid\", \"The 260px slot should stay stacked.\");\nassert(css(\".wide\", \"display\") === \"grid\" && css(\".wide\", \"grid-template-columns\").split(\" \")[0] === \"140px\", \"In the 560px slot, .product should be a grid with columns 140px 1fr.\");\nassert(rules().some((r) => /min-width:\\s*420px|width\\s*>=\\s*420px/.test(r.media)), \"Use @container (min-width: 420px).\");",
"h": ".slot { container-type: inline-size; } @container (min-width: 420px) { .product { display: grid; grid-template-columns: 140px 1fr; } }",
"s": "<style>\n  .slot { container-type: inline-size; }\n  .product { background: #f4f1ea; padding: 12px; border-radius: 10px; }\n  .product .img { height: 80px; background: teal; border-radius: 8px; }\n  @container (min-width: 420px) {\n    .product { display: grid; grid-template-columns: 140px 1fr; gap: 12px; }\n  }\n</style>\n<div class=\"slot\" style=\"width: 260px\"><div class=\"product narrow\"><div class=\"img\"></div><h3>Protein oats</h3></div></div>\n<div class=\"slot\" style=\"width: 560px\"><div class=\"product wide\"><div class=\"img\"></div><h3>Protein oats</h3></div></div>",
"deeper": "<p>An element can't query itself: the container must be an ancestor, which is why components are usually wrapped. <code>container-type: inline-size</code> also applies size containment on the inline axis, so the container's width can't depend on its children (it won't shrink-wrap its content).</p>\n<p><strong>Style queries</strong> (<code>@container style(--variant: compact)</code>) query custom property values, and <strong>scroll-state</strong> queries detect stuck or snapped states; both are newer with growing support.</p>\n<p>Rule of thumb: media queries for page-level layout; container queries for components.</p>",
"terms": [
[
"container query",
"Styles based on a container's size."
],
[
"container-type: inline-size",
"Makes an element a width query container."
],
[
"@container",
"The at-rule for container queries."
],
[
"cqi",
"1% of the container's inline size."
]
],
"mistakes": [
"Forgetting container-type on an ancestor.",
"Trying to query the element itself.",
"Using media queries for components placed in different-width slots."
],
"recap": [
"container-type: inline-size on the wrapper.",
"@container (min-width: X) { ... }",
"Components adapt wherever they're placed.",
"Media for pages, containers for components."
],
"qs": [
{
"q": "What does the card's display become?",
"w": "The container is 500px.",
"v": "css(\".c\", \"display\")",
"c": "<style>.w { container-type: inline-size; width: 500px; } @container (min-width: 400px) { .c { display: flex; } }</style><div class=\"w\"><div class=\"c\">x</div></div>",
"a": "flex"
},
{
"q": "What does the card's display become here?",
"w": "300px < 400px.",
"v": "css(\".c\", \"display\")",
"c": "<style>.w { container-type: inline-size; width: 300px; } @container (min-width: 400px) { .c { display: flex; } }</style><div class=\"w\"><div class=\"c\">x</div></div>",
"a": "block"
},
{
"q": "Without container-type, does @container apply?",
"w": "No query container, no match.",
"c": "<style>.w { width: 500px; } @container (min-width: 400px) { .c { display: flex; } }</style><div class=\"w\"><div class=\"c\">x</div></div>",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What does container queries respond to?",
"w": "Media queries use the viewport.",
"o": [
"The size of an ancestor container",
"The viewport size",
"The device type"
],
"a": 0
},
{
"q": "What is 10cqi in a 300px-wide container, in px?",
"w": "10% of 300.",
"v": "String(Math.round(rect(\".c\").width))",
"c": "<style>.w { container-type: inline-size; width: 300px; } .c { width: 10cqi; height: 5px; }</style><div class=\"w\"><div class=\"c\"></div></div>",
"a": "30"
},
{
"q": "Which is better for a reusable card placed in different-width columns?",
"w": "They follow the slot, not the screen.",
"o": [
"Container queries",
"Media queries"
],
"a": 0
}
]
},
{
"t": "Viewport units and safe areas",
"m": 12,
"b": "<p><code>100vh</code> was meant to be \"the full screen height\", but on phones the browser's address bar grows and shrinks, so <code>100vh</code> often overflows and hides content behind the toolbar. Newer units fix it:</p>\n<ul><li><code>svh</code>: the <em>small</em> viewport (toolbars shown): content always fits.</li><li><code>lvh</code>: the <em>large</em> viewport (toolbars hidden).</li><li><code>dvh</code>: the <em>dynamic</em> viewport: updates as toolbars move.</li></ul>\n<p>Use <code>min-height: 100svh</code> or <code>100dvh</code> for full-screen sections and app shells. Horizontal equivalents: <code>svw</code>, <code>dvw</code>, and the inline/block forms <code>vi</code>/<code>vb</code>.</p>\n<p>iPhones with a notch or Dynamic Island have <strong>safe areas</strong>. With <code>viewport-fit=cover</code> in the viewport meta tag, use <code>env(safe-area-inset-top)</code> (and bottom, left, right) to pad content so it isn't hidden: <code>padding-bottom: max(16px, env(safe-area-inset-bottom))</code> keeps a bottom tab bar above the home indicator. This app does exactly that.</p>",
"ex": "<style>\n  .hero { min-height: 60dvh; display: grid; place-items: center; background: linear-gradient(135deg, #1f6f5c, #5fc4a8); color: white; border-radius: 12px; }\n  .tabs { margin-top: 10px; display: flex; justify-content: space-around; padding: 10px 0 max(10px, env(safe-area-inset-bottom)); background: #f4f1ea; border-radius: 12px; }\n</style>\n<section class=\"hero\"><h2>60dvh hero</h2></section>\n<nav class=\"tabs\"><span>Home</span><span>Learn</span><span>Profile</span></nav>",
"task": "<p>Make the app shell fill the screen properly on phones: give <code>.app</code> <code>min-height: 100dvh</code> (instead of 100vh), and give the <code>.tabbar</code> a bottom padding of <code>max(12px, env(safe-area-inset-bottom))</code>. Also add <code>viewport-fit=cover</code> to the viewport meta content.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n  body { margin: 0; }\n  .app { min-height: 100vh; display: grid; grid-template-rows: 1fr auto; }\n  .tabbar { display: flex; justify-content: space-around; padding: 12px; background: #f4f1ea; }\n</style>\n</head>\n<body>\n<div class=\"app\"><main>Content</main><nav class=\"tabbar\"><a href=\"#\">Home</a><a href=\"#\">Log</a><a href=\"#\">Me</a></nav></div>\n</body>\n</html>",
"ck": "const t = $$(\"style\").map((s) => s.textContent).join(\"\\n\");\nassert(/min-height:\\s*100dvh/.test(t) && !/100vh/.test(t), \"Use min-height: 100dvh instead of 100vh.\");\nassert(Math.round(rect(\".app\").height) === innerHeight, \"The app should fill the viewport height.\");\nassert(/padding-bottom:\\s*max\\(\\s*12px\\s*,\\s*env\\(\\s*safe-area-inset-bottom\\s*\\)\\s*\\)/.test(t) || /padding:[^;]*max\\(\\s*12px\\s*,\\s*env\\(\\s*safe-area-inset-bottom\\s*\\)\\s*\\)/.test(t), \"Give .tabbar padding-bottom: max(12px, env(safe-area-inset-bottom)).\");\nassert(css(\".tabbar\", \"padding-bottom\") === \"12px\", \"On screens without a safe area, the padding should stay 12px.\");\nassert(/viewport-fit=cover/.test($('meta[name=\"viewport\"]').content), \"Add viewport-fit=cover to the viewport meta tag.\");",
"h": ".app { min-height: 100dvh; } .tabbar { padding-bottom: max(12px, env(safe-area-inset-bottom)); } and content=\"width=device-width, initial-scale=1, viewport-fit=cover\"",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<style>\n  body { margin: 0; }\n  .app { min-height: 100dvh; display: grid; grid-template-rows: 1fr auto; }\n  .tabbar { display: flex; justify-content: space-around; padding: 12px; padding-bottom: max(12px, env(safe-area-inset-bottom)); background: #f4f1ea; }\n</style>\n</head>\n<body>\n<div class=\"app\"><main>Content</main><nav class=\"tabbar\"><a href=\"#\">Home</a><a href=\"#\">Log</a><a href=\"#\">Me</a></nav></div>\n</body>\n</html>",
"deeper": "<p><code>dvh</code> causes relayout as the toolbar moves, which can make content jump while scrolling; <code>svh</code> is stable and guarantees fit, so many developers prefer <code>100svh</code> for heroes and <code>dvh</code> only for app shells that must match the screen exactly.</p>\n<p>When an installed web app (like this one on your iPhone home screen) runs standalone, there's no browser toolbar at all, but safe areas still apply, which is why this app pads its header and tab bar with env().</p>\n<p>The on-screen keyboard is another viewport change: the <code>interactive-widget=resizes-content</code> viewport option and the VirtualKeyboard API control how layouts respond.</p>",
"terms": [
[
"vh",
"1% of the (large) viewport height."
],
[
"svh / lvh / dvh",
"Small, large and dynamic viewport height units."
],
[
"safe area",
"Screen regions clear of notches and home indicators."
],
[
"env()",
"Reads environment values like safe-area-inset-bottom."
],
[
"viewport-fit=cover",
"Lets the page extend under the notch areas."
]
],
"mistakes": [
"100vh sections cut off by phone toolbars.",
"Tab bars hidden behind the iPhone home indicator.",
"viewport-fit=cover without safe-area padding."
],
"recap": [
"Use svh/dvh instead of vh for full-height layouts.",
"viewport-fit=cover + env(safe-area-inset-*).",
"max(Npx, env(...)) keeps a minimum.",
"Test on a real iPhone."
],
"qs": [
{
"q": "Which unit updates as the mobile toolbar shows and hides?",
"w": "Dynamic.",
"o": [
"dvh",
"svh",
"vh"
],
"a": 0
},
{
"q": "Which unit guarantees content fits even with toolbars shown?",
"w": "Small viewport.",
"o": [
"svh",
"lvh",
"vh"
],
"a": 0
},
{
"q": "What does env(safe-area-inset-bottom) give on a desktop browser?",
"w": "No safe area, so zero.",
"a": [
"0",
"0px"
]
},
{
"q": "What padding results, in px?",
"w": "The inset is 0 here.",
"v": "String(px(\"p\", \"padding-bottom\"))",
"c": "<style>p { padding-bottom: max(12px, env(safe-area-inset-bottom)); }</style><p>x</p>",
"a": "12"
},
{
"q": "Which viewport option lets content extend under the notch?",
"w": "Then pad with env().",
"a": "viewport-fit=cover"
},
{
"q": "How tall is the section in a 600px-tall frame, in px?",
"w": "50% of 600.",
"v": "String(await at(400, () => Math.round(document.querySelector(\"section\").getBoundingClientRect().height), 600))",
"c": "<style>body { margin: 0; } section { height: 50dvh; }</style><section></section>",
"a": "300"
}
]
},
{
"t": "Responsive navigation",
"m": 18,
"b": "<p>A desktop navbar with six links doesn't fit on a phone. Common patterns:</p>\n<ul><li><strong>Wrap or scroll</strong>: few links can wrap, or scroll horizontally (<code>overflow-x: auto</code>).</li><li><strong>Bottom tab bar</strong>: 3–5 key destinations, thumb-friendly (the iPhone app pattern, and this app's).</li><li><strong>Disclosure menu</strong> (\"hamburger\"): a button that shows and hides the links.</li></ul>\n<p>An accessible disclosure menu needs a real <code>&lt;button&gt;</code> with <code>aria-expanded</code> and <code>aria-controls</code>; JavaScript toggles <code>aria-expanded</code>, and CSS shows the menu based on that attribute:</p>\n<pre><code>.menu { display: none; }\n.toggle[aria-expanded=\"true\"] + .menu { display: flex; }\n@media (min-width: 768px) {\n  .toggle { display: none; }\n  .menu { display: flex; }\n}</code></pre>\n<p>Styling by <code>aria-expanded</code> keeps the visual state and what screen readers announce in sync.</p>",
"ex": "<style>\n  .bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; background: #1f6f5c; color: white; padding: 8px; border-radius: 10px; }\n  .bar a { color: white; }\n  .toggle { margin-left: auto; }\n  .menu { display: none; flex-basis: 100%; flex-direction: column; gap: 6px; }\n  .toggle[aria-expanded=\"true\"] + .menu { display: flex; }\n  @media (min-width: 600px) { .toggle { display: none; } .menu { display: flex; flex-direction: row; flex-basis: auto; margin-left: auto; gap: 16px; } }\n</style>\n<nav class=\"bar\"><strong>Code Path</strong>\n  <button class=\"toggle\" aria-expanded=\"false\" aria-controls=\"m\" onclick=\"this.setAttribute('aria-expanded', this.getAttribute('aria-expanded') === 'true' ? 'false' : 'true')\">Menu</button>\n  <div class=\"menu\" id=\"m\"><a href=\"#\">Learn</a><a href=\"#\">Practice</a><a href=\"#\">Profile</a></div>\n</nav>",
"task": "<p>Make the menu responsive and accessible. Below 768px: <code>.menu</code> is hidden (<code>display: none</code>) until the toggle's <code>aria-expanded</code> is <code>\"true\"</code>, then it shows (<code>display: flex</code>). At 768px and wider: hide <code>.toggle</code> and always show <code>.menu</code> as <code>flex</code>. Also add <code>aria-controls=\"menu\"</code> to the button. (The click handler is written for you.)</p>",
"st": "<style>\n  .menu { gap: 12px; }\n</style>\n<nav>\n  <button class=\"toggle\" aria-expanded=\"false\">Menu</button>\n  <div class=\"menu\" id=\"menu\"><a href=\"#\">Learn</a><a href=\"#\">Practice</a><a href=\"#\">Profile</a></div>\n</nav>\n<script>\n  document.querySelector(\".toggle\").addEventListener(\"click\", (e) => {\n    const b = e.currentTarget;\n    b.setAttribute(\"aria-expanded\", String(b.getAttribute(\"aria-expanded\") !== \"true\"));\n  });\n</script>",
"ck": "assert($(\".toggle\").getAttribute(\"aria-controls\") === \"menu\", 'Add aria-controls=\"menu\" to the button.');\nconst phone = await at(400, () => { const b = document.querySelector(\".toggle\"), m = document.querySelector(\".menu\"); const before = getComputedStyle(m).display; b.click(); const open = getComputedStyle(m).display; b.click(); return {before, open, toggle: getComputedStyle(b).display, ex: b.getAttribute(\"aria-expanded\")}; });\nassert(phone.before === \"none\", \"On small screens the menu should start hidden.\");\nassert(phone.open === \"flex\", 'When aria-expanded=\"true\" the menu should be display: flex (try .toggle[aria-expanded=\"true\"] + .menu).');\nassert(phone.toggle !== \"none\", \"On small screens the toggle should be visible.\");\nconst desk = await at(1000, () => ({m: getComputedStyle(document.querySelector(\".menu\")).display, t: getComputedStyle(document.querySelector(\".toggle\")).display}));\nassert(desk.m === \"flex\" && desk.t === \"none\", \"At 768px and wider, hide the toggle and show the menu as flex.\");",
"h": ".menu { display: none; } .toggle[aria-expanded=\"true\"] + .menu { display: flex; } @media (min-width: 768px) { .toggle { display: none; } .menu { display: flex; } }",
"s": "<style>\n  .menu { display: none; gap: 12px; }\n  .toggle[aria-expanded=\"true\"] + .menu { display: flex; }\n  @media (min-width: 768px) {\n    .toggle { display: none; }\n    .menu { display: flex; }\n  }\n</style>\n<nav>\n  <button class=\"toggle\" aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>\n  <div class=\"menu\" id=\"menu\"><a href=\"#\">Learn</a><a href=\"#\">Practice</a><a href=\"#\">Profile</a></div>\n</nav>\n<script>\n  document.querySelector(\".toggle\").addEventListener(\"click\", (e) => {\n    const b = e.currentTarget;\n    b.setAttribute(\"aria-expanded\", String(b.getAttribute(\"aria-expanded\") !== \"true\"));\n  });\n</script>",
"deeper": "<p>Studies by Nielsen Norman Group found hidden navigation (hamburger menus) reduces discoverability on desktop; on mobile it's an acceptable trade-off, but a visible tab bar for the top destinations usually performs better.</p>\n<p>The new Popover API (<code>popovertarget</code> on a button, <code>popover</code> on the menu) gives a toggleable menu with no JavaScript, automatic Escape-to-close and light dismiss, increasingly the modern choice.</p>\n<p>The menu toggle needs a visible text label or an accessible name: an icon-only button needs <code>aria-label=\"Menu\"</code>.</p>",
"terms": [
[
"disclosure pattern",
"A button that shows and hides content."
],
[
"aria-expanded",
"Announces whether controlled content is open."
],
[
"aria-controls",
"Points to the element a button controls."
],
[
"tab bar",
"Bottom navigation with a few key destinations."
]
],
"mistakes": [
"A div or span as the menu button.",
"Forgetting to update aria-expanded.",
"Hiding the whole nav on mobile with no way to open it."
],
"recap": [
"Disclosure button with aria-expanded and aria-controls.",
"Show the menu with [aria-expanded=\"true\"] + .menu.",
"Media query to always show it on wide screens.",
"Consider a tab bar or Popover API."
],
"qs": [
{
"q": "Which attribute tells screen readers the menu is open?",
"w": "On the toggle button.",
"a": [
"aria-expanded",
"aria-expanded=\"true\""
]
},
{
"q": "Which element should the menu toggle be?",
"w": "Focusable and keyboard-operable.",
"o": [
"button",
"div",
"a without href"
],
"a": 0
},
{
"q": "Is the menu shown?",
"w": "The attribute selector matches.",
"v": "css(\".m\", \"display\")",
"c": "<style>.m { display: none; } .t[aria-expanded=\"true\"] + .m { display: block; }</style><button class=\"t\" aria-expanded=\"true\">Menu</button><div class=\"m\">x</div>",
"a": "block"
},
{
"q": "Is the menu shown here?",
"w": "false doesn't match.",
"v": "css(\".m\", \"display\")",
"c": "<style>.m { display: none; } .t[aria-expanded=\"true\"] + .m { display: block; }</style><button class=\"t\" aria-expanded=\"false\">Menu</button><div class=\"m\">x</div>",
"a": "none"
},
{
"q": "Which HTML attribute connects a button to a popover menu without JavaScript?",
"w": "With popover on the menu.",
"a": "popovertarget"
},
{
"q": "Which navigation suits 4 key destinations on phones best?",
"w": "Visible and thumb-friendly.",
"o": [
"A bottom tab bar",
"A hamburger menu",
"A long sidebar"
],
"a": 0
}
]
},
{
"t": "aspect-ratio and object-fit",
"m": 12,
"b": "<p><code>aspect-ratio</code> gives a box a fixed shape that scales with its width: <code>aspect-ratio: 16 / 9</code> for videos, <code>1</code> for squares, <code>4 / 5</code> for portrait cards. No more padding-percentage hacks.</p>\n<p>When an image's natural shape doesn't match its box, <code>object-fit</code> decides what happens:</p>\n<ul><li><code>fill</code> (default): stretched and distorted.</li><li><code>cover</code>: fills the box, cropping the excess (thumbnails, heroes).</li><li><code>contain</code>: fits entirely, leaving empty space (logos, product shots).</li></ul>\n<p><code>object-position: top</code> (or <code>50% 20%</code>) controls which part stays visible when cropping. Together: <code>img { width: 100%; aspect-ratio: 1; object-fit: cover; }</code> makes perfect square thumbnails from any photo.</p>",
"ex": "<style>\n  .row { display: flex; gap: 8px; }\n  .row img { width: 110px; aspect-ratio: 1; border: 1px solid #ccc; }\n  .fill { object-fit: fill; } .cover { object-fit: cover; } .contain { object-fit: contain; }\n  .video { width: 100%; max-width: 360px; aspect-ratio: 16 / 9; background: #111; color: white; display: grid; place-items: center; margin-top: 10px; border-radius: 8px; }\n</style>\n<div class=\"row\">\n  <img class=\"fill\" alt=\"fill\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='100'%3E%3Crect width='300' height='100' fill='teal'/%3E%3Ccircle cx='150' cy='50' r='40' fill='gold'/%3E%3C/svg%3E\">\n  <img class=\"cover\" alt=\"cover\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='100'%3E%3Crect width='300' height='100' fill='teal'/%3E%3Ccircle cx='150' cy='50' r='40' fill='gold'/%3E%3C/svg%3E\">\n  <img class=\"contain\" alt=\"contain\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='100'%3E%3Crect width='300' height='100' fill='teal'/%3E%3Ccircle cx='150' cy='50' r='40' fill='gold'/%3E%3C/svg%3E\">\n</div>\n<div class=\"video\">16 / 9</div>",
"task": "<p>Make uniform square thumbnails: give <code>.thumbs img</code> <code>width: 100%</code>, <code>aspect-ratio: 1</code> and <code>object-fit: cover</code>. Make the <code>.player</code> box <code>aspect-ratio: 16 / 9</code>.</p>",
"st": "<style>\n  .thumbs { display: grid; grid-template-columns: repeat(3, 120px); gap: 8px; }\n  .player { width: 480px; background: #111; }\n</style>\n<div class=\"thumbs\">\n  <img alt=\"Wide photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='400' height='200' fill='teal'/%3E%3C/svg%3E\">\n  <img alt=\"Tall photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='400'%3E%3Crect width='200' height='400' fill='tomato'/%3E%3C/svg%3E\">\n  <img alt=\"Square photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='gold'/%3E%3C/svg%3E\">\n</div>\n<div class=\"player\"></div>",
"ck": "const ims = $$(\".thumbs img\").map((i) => i.getBoundingClientRect());\nassert(ims.every((r) => Math.round(r.width) === 120 && Math.round(r.height) === 120), \"Each thumbnail should be a 120px square: width: 100%; aspect-ratio: 1.\");\nassert(css(\".thumbs img\", \"object-fit\") === \"cover\", \"Use object-fit: cover so photos crop instead of stretching.\");\nassert(Math.round(rect(\".player\").height) === 270, \"Give .player aspect-ratio: 16 / 9 (480 wide → 270 tall).\");",
"h": ".thumbs img { width: 100%; aspect-ratio: 1; object-fit: cover; } .player { aspect-ratio: 16 / 9; }",
"s": "<style>\n  .thumbs { display: grid; grid-template-columns: repeat(3, 120px); gap: 8px; }\n  .thumbs img { width: 100%; aspect-ratio: 1; object-fit: cover; }\n  .player { width: 480px; background: #111; aspect-ratio: 16 / 9; }\n</style>\n<div class=\"thumbs\">\n  <img alt=\"Wide photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='400' height='200' fill='teal'/%3E%3C/svg%3E\">\n  <img alt=\"Tall photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='400'%3E%3Crect width='200' height='400' fill='tomato'/%3E%3C/svg%3E\">\n  <img alt=\"Square photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='gold'/%3E%3C/svg%3E\">\n</div>\n<div class=\"player\"></div>",
"deeper": "<p>Images with width and height attributes automatically get an aspect-ratio from them (the browser maps the attributes to <code>aspect-ratio: auto 1200 / 800</code>), which is how the space is reserved before loading.</p>\n<p>Embedded YouTube iframes default to 300×150; <code>iframe { width: 100%; aspect-ratio: 16 / 9; height: auto; }</code> makes them responsive in one line.</p>\n<p>aspect-ratio is a preferred ratio: if content is taller than the ratio allows, the box grows unless you set <code>overflow</code> or a fixed height.</p>",
"terms": [
[
"aspect-ratio",
"A preferred width-to-height ratio."
],
[
"object-fit",
"How replaced content fits its box: fill, cover, contain."
],
[
"object-position",
"Which part of the image stays visible."
],
[
"replaced element",
"An element whose content comes from outside, like img or video."
]
],
"mistakes": [
"Stretched, distorted thumbnails (object-fit: fill).",
"Padding-top percentage hacks instead of aspect-ratio.",
"Cropping logos with cover instead of contain."
],
"recap": [
"aspect-ratio: 16 / 9, 1, 4 / 5.",
"object-fit: cover crops; contain fits.",
"object-position picks the focal point.",
"Square thumbs: width 100%, aspect-ratio 1, cover."
],
"qs": [
{
"q": "How tall is the box, in pixels?",
"w": "400 × 9 / 16.",
"v": "String(Math.round(rect(\"div\").height))",
"c": "<style>div { width: 400px; aspect-ratio: 16 / 9; }</style><div></div>",
"a": "225"
},
{
"q": "How tall is the box, in pixels?",
"w": "Square.",
"v": "String(Math.round(rect(\"div\").height))",
"c": "<style>div { width: 200px; aspect-ratio: 1; }</style><div></div>",
"a": "200"
},
{
"q": "Which object-fit crops to fill the box?",
"w": "No distortion, some cropping.",
"o": [
"cover",
"contain",
"fill"
],
"a": 0
},
{
"q": "Which object-fit is best for logos that must never be cropped?",
"w": "Fits entirely.",
"o": [
"contain",
"cover",
"fill"
],
"a": 0
},
{
"q": "What is the default object-fit?",
"w": "Stretches.",
"a": "fill"
},
{
"q": "Which property chooses the visible part of a cropped image?",
"w": "object-position: top.",
"a": "object-position"
}
]
},
{
"t": "User preferences and other media features",
"m": 14,
"b": "<p>Media queries can ask about more than width:</p>\n<ul><li><code>(prefers-color-scheme: dark)</code>: the system theme (Level 3).</li><li><code>(prefers-reduced-motion: reduce)</code>: the user asked for less motion (vestibular disorders, migraines). Turn off non-essential animation.</li><li><code>(prefers-contrast: more)</code>: stronger borders and colours.</li><li><code>(hover: hover)</code> and <code>(pointer: fine)</code>: a mouse or trackpad; <code>(pointer: coarse)</code>: a finger, so make targets bigger.</li><li><code>(orientation: landscape)</code>.</li><li><code>print</code>: styles for printing: hide navigation, show link URLs, use black on white.</li></ul>\n<pre><code>@media (hover: hover) { .card:hover { transform: translateY(-2px); } }\n@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }\n@media print { nav, .ads { display: none; } }</code></pre>\n<p>These features respect the person using the device, a key part of accessible, professional CSS.</p>",
"ex": "<style>\n  .pulse { display: inline-block; padding: 8px 14px; background: tomato; color: white; border-radius: 999px; animation: pulse 1s infinite alternate; }\n  @keyframes pulse { to { transform: scale(1.1); } }\n  @media (prefers-reduced-motion: reduce) { .pulse { animation: none; } }\n  .tip::after { content: \" (you have a mouse or trackpad)\"; color: gray; }\n  @media (hover: none) { .tip::after { content: \" (touch screen)\"; } }\n</style>\n<p><span class=\"pulse\">Pulses unless you've turned on Reduce Motion</span></p>\n<p class=\"tip\">Input type detected</p>",
"task": "<p>Respect user preferences: inside <code>@media (prefers-reduced-motion: reduce)</code>, set <code>.spinner</code>'s <code>animation</code> to <code>none</code>. Wrap the <code>.card:hover</code> rule in <code>@media (hover: hover)</code>. And add a <code>@media print</code> block that hides <code>nav</code> (<code>display: none</code>).</p>",
"st": "<style>\n  .spinner { width: 24px; height: 24px; border: 3px solid #ddd; border-top-color: teal; border-radius: 50%; animation: spin 1s linear infinite; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n  .card:hover { box-shadow: 0 4px 12px rgba(0,0,0,.15); }\n</style>\n<nav><a href=\"#\">Home</a></nav>\n<div class=\"spinner\"></div>\n<div class=\"card\">Workout summary</div>",
"ck": "const R = rules();\nassert(R.some((r) => /prefers-reduced-motion:\\s*reduce/.test(r.media) && /\\.spinner/.test(r.sel) && /animation[^;]*none/.test(r.text)), \"Inside @media (prefers-reduced-motion: reduce), set .spinner { animation: none; }.\");\nassert(R.filter((r) => /\\.card:hover/.test(r.sel)).every((r) => /hover:\\s*hover/.test(r.media)) && R.some((r) => /\\.card:hover/.test(r.sel)), \"Wrap .card:hover in @media (hover: hover).\");\nassert(R.some((r) => /print/.test(r.media) && /nav/.test(r.sel) && /display:\\s*none/.test(r.text)), \"Add @media print { nav { display: none; } }.\");\nassert(css(\"nav\", \"display\") !== \"none\", \"nav should still show on screen.\");",
"h": "@media (prefers-reduced-motion: reduce) { .spinner { animation: none; } } @media (hover: hover) { .card:hover { ... } } @media print { nav { display: none; } }",
"s": "<style>\n  .spinner { width: 24px; height: 24px; border: 3px solid #ddd; border-top-color: teal; border-radius: 50%; animation: spin 1s linear infinite; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n  @media (hover: hover) {\n    .card:hover { box-shadow: 0 4px 12px rgba(0,0,0,.15); }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .spinner { animation: none; }\n  }\n  @media print {\n    nav { display: none; }\n  }\n</style>\n<nav><a href=\"#\">Home</a></nav>\n<div class=\"spinner\"></div>\n<div class=\"card\">Workout summary</div>",
"deeper": "<p>Reduced motion doesn't mean no feedback: replace a spinning loader with a gentle opacity pulse or a static \"Loading…\" label, and swap slide transitions for cross-fades.</p>\n<p>On iPhone and Mac, Reduce Motion is in Settings → Accessibility → Motion (iOS) or System Settings → Accessibility → Display (macOS). Safari's Web Inspector can emulate it, and Chrome DevTools' Rendering panel emulates all these media features.</p>\n<p>Touch targets should be at least 44×44 points (Apple's guideline; WCAG 2.2 requires at least 24×24 CSS pixels): <code>@media (pointer: coarse)</code> is a good place to enlarge small controls.</p>",
"terms": [
[
"prefers-reduced-motion",
"The user asked for less animation."
],
[
"hover / pointer",
"Media features describing the input device."
],
[
"print media",
"Styles applied when printing."
],
[
"prefers-contrast",
"The user wants more (or less) contrast."
]
],
"mistakes": [
"Animations that ignore Reduce Motion.",
"Hover-only effects that stick on touch screens.",
"Printing navigation and ads."
],
"recap": [
"Respect prefers-reduced-motion and prefers-color-scheme.",
"Use hover: hover for hover effects.",
"pointer: coarse → bigger targets.",
"@media print for printable pages."
],
"qs": [
{
"q": "Which media feature detects the Reduce Motion setting?",
"w": "Turn off non-essential animation.",
"a": [
"prefers-reduced-motion",
"prefers-reduced-motion: reduce"
]
},
{
"q": "Which media query matches devices with a mouse or trackpad?",
"w": "Fine pointer with hover.",
"o": [
"(hover: hover)",
"(pointer: coarse)",
"(touch: none)"
],
"a": 0
},
{
"q": "Does @media print apply on screen?",
"w": "Only when printing.",
"c": "<style>@media print { p { color: red; } }</style><p>x</p>",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What is the paragraph's colour on screen?",
"w": "The print rule doesn't apply.",
"v": "color(\"p\")",
"c": "<style>p { color: navy; } @media print { p { color: black; } }</style><p>x</p>",
"a": "navy"
},
{
"q": "Which pointer value means a finger?",
"w": "Make targets bigger.",
"o": [
"coarse",
"fine",
"none"
],
"a": 0
},
{
"q": "What's the minimum target size Apple recommends, in points?",
"w": "44 × 44.",
"a": [
"44",
"44x44",
"44×44"
]
}
]
},
{
"t": "Level project: a responsive landing page",
"m": 40,
"project": true,
"b": "<p>Build a mobile-first landing page for a fitness app. Requirements:</p>\n<ul><li>The viewport meta tag.</li><li><code>.container</code>: <code>width: min(100% - 32px, 1100px)</code>, centred with <code>margin-inline: auto</code>.</li><li><code>h1</code>: fluid with <code>clamp(2rem, 1.2rem + 3vw, 3.5rem)</code>.</li><li><code>.features</code>: one column by default; three equal columns at <code>min-width: 800px</code>.</li><li><code>.hero</code>: a stacked flex column by default; a row (<code>flex-direction: row</code>) at <code>min-width: 800px</code>.</li><li><code>.hero img</code>: <code>width: 100%</code>, <code>aspect-ratio: 4 / 3</code>, <code>object-fit: cover</code>.</li><li>Respect reduced motion: inside <code>prefers-reduced-motion: reduce</code>, set <code>.cta</code>'s <code>transition</code> to <code>none</code>.</li></ul>\n<p>The checker renders your page at 375px (iPhone), 820px (iPad) and 1280px (Mac).</p>",
"ex": "<style>\n  .demo { display: grid; gap: 6px; }\n  .demo div { background: #eef7f5; padding: 8px; }\n  @media (min-width: 500px) { .demo { grid-template-columns: repeat(3, 1fr); } }\n</style>\n<div class=\"demo\"><div>Feature</div><div>Feature</div><div>Feature</div></div>",
"task": "<p>Build the responsive landing page.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Recomp: train smarter</title>\n<style>\n  body { margin: 0; font-family: system-ui, sans-serif; }\n  .container { }\n  .hero { display: flex; gap: 24px; align-items: center; padding-block: 32px; }\n  .hero img { }\n  .cta { display: inline-block; background: #1f6f5c; color: white; padding: 12px 20px; border-radius: 999px; text-decoration: none; transition: transform 0.2s; }\n  .features { display: grid; gap: 16px; }\n  .features article { background: #f4f1ea; padding: 16px; border-radius: 12px; }\n</style>\n</head>\n<body>\n<div class=\"container\">\n  <section class=\"hero\">\n    <div>\n      <h1>Train smarter. Eat better.</h1>\n      <p>Workouts, meals and progress in one place.</p>\n      <a class=\"cta\" href=\"#\">Start free</a>\n    </div>\n    <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect width='800' height='500' fill='%231f6f5c'/%3E%3C/svg%3E\" alt=\"The app's progress dashboard on an iPhone\" width=\"800\" height=\"500\">\n  </section>\n  <section class=\"features\">\n    <article><h2>Plan</h2><p>Programs that progress with you.</p></article>\n    <article><h2>Log</h2><p>Sets, reps and meals in seconds.</p></article>\n    <article><h2>Improve</h2><p>Trends that show what's working.</p></article>\n  </section>\n</div>\n</body>\n</html>",
"ck": "const vp = $('meta[name=\"viewport\"]');\nassert(vp && /width=device-width/.test(vp.content), \"Add the viewport meta tag.\");\nconst probe = () => { const q = (s) => document.querySelector(s); const g = (s, p) => getComputedStyle(q(s))[p]; const c = q(\".container\").getBoundingClientRect(), i = q(\".hero img\").getBoundingClientRect(); return {cw: c.width, cl: c.left, cr: innerWidth - c.right, h1: parseFloat(g(\"h1\", \"fontSize\")), cols: g(\".features\", \"gridTemplateColumns\").split(\" \").length, dir: g(\".hero\", \"flexDirection\"), ratio: i.width / i.height, fit: g(\".hero img\", \"objectFit\"), scroll: document.documentElement.scrollWidth, iw: innerWidth}; };\nconst p = await at(375, probe), t = await at(820, probe), m = await at(1280, probe);\nassert(Math.round(p.cw) === 343 && Math.round(m.cw) === 1100 && Math.abs(m.cl - m.cr) < 2, \"Use width: min(100% - 32px, 1100px) with margin-inline: auto on .container.\");\nassert(p.scroll <= p.iw, \"Nothing should overflow horizontally at 375px.\");\nassert(Math.round(p.h1) === 32 && Math.round(m.h1) === 56 && Math.abs(t.h1 - (19.2 + 24.6)) < 1, \"Make h1 font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem).\");\nassert(p.cols === 1 && t.cols === 3 && m.cols === 3, \"Make .features one column, then three at min-width: 800px.\");\nassert(p.dir === \"column\" && t.dir === \"row\", \"Make .hero a column by default and a row at min-width: 800px.\");\nassert(Math.abs(p.ratio - 4 / 3) < 0.02 && p.fit === \"cover\", \"Give .hero img width: 100%; aspect-ratio: 4 / 3; object-fit: cover.\");\nassert(rules().some((r) => /prefers-reduced-motion:\\s*reduce/.test(r.media) && /\\.cta/.test(r.sel) && /transition[^;]*none/.test(r.text)), \"Inside @media (prefers-reduced-motion: reduce), set .cta { transition: none; }.\");",
"h": "Mobile-first: .hero { flex-direction: column; } .features { display: grid; } then @media (min-width: 800px) { .hero { flex-direction: row; } .features { grid-template-columns: repeat(3, 1fr); } }",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Recomp: train smarter</title>\n<style>\n  body { margin: 0; font-family: system-ui, sans-serif; }\n  .container { width: min(100% - 32px, 1100px); margin-inline: auto; }\n  h1 { font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem); }\n  .hero { display: flex; flex-direction: column; gap: 24px; align-items: center; padding-block: 32px; }\n  .hero > div { flex: 1; }\n  .hero img { width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 16px; }\n  .cta { display: inline-block; background: #1f6f5c; color: white; padding: 12px 20px; border-radius: 999px; text-decoration: none; transition: transform 0.2s; }\n  .features { display: grid; gap: 16px; }\n  .features article { background: #f4f1ea; padding: 16px; border-radius: 12px; }\n  @media (min-width: 800px) {\n    .hero { flex-direction: row; }\n    .hero img { width: 50%; }\n    .features { grid-template-columns: repeat(3, 1fr); }\n  }\n  @media (hover: hover) { .cta:hover { transform: translateY(-2px); } }\n  @media (prefers-reduced-motion: reduce) { .cta { transition: none; } }\n</style>\n</head>\n<body>\n<div class=\"container\">\n  <section class=\"hero\">\n    <div>\n      <h1>Train smarter. Eat better.</h1>\n      <p>Workouts, meals and progress in one place.</p>\n      <a class=\"cta\" href=\"#\">Start free</a>\n    </div>\n    <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect width='800' height='500' fill='%231f6f5c'/%3E%3C/svg%3E\" alt=\"The app's progress dashboard on an iPhone\" width=\"800\" height=\"500\">\n  </section>\n  <section class=\"features\">\n    <article><h2>Plan</h2><p>Programs that progress with you.</p></article>\n    <article><h2>Log</h2><p>Sets, reps and meals in seconds.</p></article>\n    <article><h2>Improve</h2><p>Trends that show what's working.</p></article>\n  </section>\n</div>\n</body>\n</html>",
"deeper": "<p>Note <code>height: auto</code> next to aspect-ratio: the img's height attribute (500) would otherwise fix its height. With height auto, the ratio from CSS wins.</p>\n<p>Before shipping, run Lighthouse (Chrome DevTools) for performance, accessibility and SEO scores, and test on a real iPhone: Safari's remote Web Inspector (Mac Safari → Develop → your iPhone) lets you inspect the page running on the phone.</p>\n<p>A next step would be a responsive nav from this level's navigation lesson and a dark theme from Level 3, the same ingredients as real marketing sites.</p>",
"terms": [
[
"responsive design",
"Pages that adapt to any screen."
],
[
"mobile-first",
"Base styles for small screens, enhanced upward."
],
[
"breakpoint",
"A width where the layout changes."
],
[
"fluid type",
"Font sizes that scale with clamp()."
]
],
"mistakes": [
"Testing only at your own screen size.",
"Desktop-first CSS overridden for phones.",
"Images that distort or overflow."
],
"recap": [
"Viewport meta + fluid container.",
"Mobile-first queries at content breakpoints.",
"clamp() type, aspect-ratio images.",
"Respect user preferences."
],
"mac": "<p>Open the page in Safari and choose Develop → Enter Responsive Design Mode to preview iPhone, iPad and Mac sizes side by side. Then deploy it to Netlify (drag the folder onto app.netlify.com/drop) and open the URL on your iPhone.</p>",
"qs": [
{
"q": "At 375px, how many feature columns should there be?",
"w": "Mobile-first base.",
"a": "1"
},
{
"q": "At 1280px, how wide is the container?",
"w": "min(1280 - 32, 1100).",
"a": [
"1100",
"1100px"
]
},
{
"q": "At 375px, how wide is the container?",
"w": "375 - 32.",
"a": [
"343",
"343px"
]
},
{
"q": "Which property keeps the hero image's 4:3 shape?",
"w": "With object-fit: cover.",
"a": [
"aspect-ratio",
"aspect-ratio: 4 / 3"
]
},
{
"q": "Which query respects users who turn on Reduce Motion?",
"w": "The standard media feature.",
"o": [
"@media (prefers-reduced-motion: reduce)",
"@media (motion: none)",
"@media (animation: off)"
],
"a": 0
},
{
"q": "In this project, which breakpoint switches to the wide layout?",
"w": "Mobile-first.",
"o": [
"min-width: 800px",
"max-width: 800px",
"1100px"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "<style>p { color: red; } @media (min-width: 1px) { p { color: blue; } }</style><p>x</p>",
"o": [
"blue",
"red"
],
"a": "blue",
"why": "Every screen is at least 1px wide, and the query comes later.",
"v": "color(\"p\")"
},
{
"c": "<style>.b { width: min(50%, 100px); } .w { width: 400px; }</style><div class=\"w\"><div class=\"b\"></div></div>",
"o": [
"100",
"200"
],
"a": "100",
"why": "min(200, 100).",
"v": "String(Math.round(rect(\".b\").width))"
},
{
"c": "<style>.b { width: max(50%, 100px); } .w { width: 400px; }</style><div class=\"w\"><div class=\"b\"></div></div>",
"o": [
"200",
"100"
],
"a": "200",
"why": "max(200, 100).",
"v": "String(Math.round(rect(\".b\").width))"
},
{
"c": "<style>div { width: 300px; aspect-ratio: 3 / 1; }</style><div></div>",
"o": [
"100",
"900"
],
"a": "100",
"why": "300 / 3.",
"v": "String(Math.round(rect(\"div\").height))"
},
{
"c": "<style>.g { display: grid; } @media (min-width: 9999px) { .g { grid-template-columns: 1fr 1fr; } }</style><div class=\"g\"></div>",
"o": [
"1",
"2"
],
"a": "1",
"why": "The query doesn't match.",
"v": "String(css(\".g\", \"grid-template-columns\").split(\" \").length)"
},
{
"c": "<style>.w { container-type: inline-size; width: 200px; } @container (min-width: 150px) { p { color: green; } }</style><div class=\"w\"><p>x</p></div>",
"o": [
"green",
"black"
],
"a": "green",
"why": "200 ≥ 150.",
"v": "color(\"p\")"
},
{
"c": "<style>p { font-size: clamp(10px, 50px, 20px); }</style><p>x</p>",
"o": [
"20",
"50",
"10"
],
"a": "20",
"why": "Capped at the maximum.",
"v": "String(px(\"p\", \"font-size\"))"
},
{
"c": "<style>@media print { p { display: none; } }</style><p>x</p>",
"o": [
"block",
"none"
],
"a": "block",
"why": "Not printing.",
"v": "css(\"p\", \"display\")"
},
{
"c": "<style>body { margin: 0; } section { height: 100vh; }</style><section></section>",
"o": [
"300",
"500"
],
"a": "300",
"why": "vh is the frame's height.",
"v": "String(await at(500, () => Math.round(document.querySelector(\"section\").getBoundingClientRect().height), 300))"
},
{
"c": "<img srcset=\"a.jpg 400w, b.jpg 800w\" sizes=\"100vw\" alt=\"\">",
"o": [
"2",
"1"
],
"a": "2",
"why": "Two candidates.",
"v": "String($(\"img\").srcset.split(\",\").length)"
}
],
"bugs": [
{
"c": "<style>\n  .grid { display: grid; }\n  @media (min-width: 600px) { .grid { grid-template-columns: 1fr 1fr; } }\n  .grid { grid-template-columns: 1fr; }\n</style>\n<div class=\"grid\"><div>a</div><div>b</div></div>",
"o": "At 800px there should be two columns: the media query must come after the base rule.",
"tip": "",
"fix": "<style>\n  .grid { display: grid; grid-template-columns: 1fr; }\n  @media (min-width: 600px) { .grid { grid-template-columns: 1fr 1fr; } }\n</style>\n<div class=\"grid\"><div>a</div><div>b</div></div>",
"v": "await at(800, () => getComputedStyle(document.querySelector(\".grid\")).gridTemplateColumns.split(\" \").length) === 2"
},
{
"c": "<style>\n  .banner { width: 900px; }\n</style>\n<div class=\"banner\">Banner</div>",
"o": "At 375px wide nothing should overflow: let the banner shrink with max-width.",
"tip": "",
"fix": "<style>\n  .banner { max-width: 900px; }\n</style>\n<div class=\"banner\">Banner</div>",
"v": "await at(375, () => document.documentElement.scrollWidth <= innerWidth)"
},
{
"c": "<style>\n  .wrap { width: 500px; }\n  @container (min-width: 400px) { .card { display: flex; } }\n</style>\n<div class=\"wrap\"><div class=\"card\">x</div></div>",
"o": "The card should become flex: its wrapper must be a query container.",
"tip": "",
"fix": "<style>\n  .wrap { width: 500px; container-type: inline-size; }\n  @container (min-width: 400px) { .card { display: flex; } }\n</style>\n<div class=\"wrap\"><div class=\"card\">x</div></div>",
"v": "css(\".card\", \"display\") === \"flex\""
},
{
"c": "<style>\n  .box { width: 300px; }\n  .box img { width: 100%; height: 300px; }\n</style>\n<div class=\"box\"><img alt=\"Wide photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='200'/%3E\"></div>",
"o": "The image is distorted: keep the fixed size but crop instead of stretching.",
"tip": "",
"fix": "<style>\n  .box { width: 300px; }\n  .box img { width: 100%; height: 300px; object-fit: cover; }\n</style>\n<div class=\"box\"><img alt=\"Wide photo\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='200'/%3E\"></div>",
"v": "css(\"img\", \"object-fit\") === \"cover\""
},
{
"c": "<style>\n  .w { width: 400px; }\n  img { width: 800px; }\n</style>\n<div class=\"w\"><img alt=\"Banner\" width=\"800\" height=\"200\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='200'/%3E\"></div>",
"o": "The image should fit its 400px container and keep its 4:1 shape.",
"tip": "",
"fix": "<style>\n  .w { width: 400px; }\n  img { max-width: 100%; height: auto; }\n</style>\n<div class=\"w\"><img alt=\"Banner\" width=\"800\" height=\"200\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='200'/%3E\"></div>",
"v": "Math.round(rect(\"img\").width) === 400 && Math.round(rect(\"img\").height) === 100"
},
{
"c": "<style>\n  h1 { font-size: clamp(3rem, 2vw, 1.5rem); }\n</style>\n<h1>Title</h1>",
"o": "clamp's arguments are in the wrong order: it should range from 1.5rem to 3rem, so at 1600px wide the heading is 32px (2vw).",
"tip": "",
"fix": "<style>\n  h1 { font-size: clamp(1.5rem, 2vw, 3rem); }\n</style>\n<h1>Title</h1>",
"v": "await at(1600, () => parseFloat(getComputedStyle(document.querySelector(\"h1\")).fontSize)) === 32"
},
{
"c": "<style>\n  .spinner { animation: spin 1s linear infinite; width: 20px; height: 20px; border: 2px solid; border-top-color: transparent; border-radius: 50%; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n</style>\n<div class=\"spinner\"></div>",
"o": "Respect Reduce Motion: add a prefers-reduced-motion: reduce query that removes the animation.",
"tip": "",
"fix": "<style>\n  .spinner { animation: spin 1s linear infinite; width: 20px; height: 20px; border: 2px solid; border-top-color: transparent; border-radius: 50%; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) { .spinner { animation: none; } }\n</style>\n<div class=\"spinner\"></div>",
"v": "rules().some((r) => /prefers-reduced-motion:\\s*reduce/.test(r.media) && /animation[^;]*none/.test(r.text))"
},
{
"c": "<style>\n  .menu { display: none; }\n  .toggle[aria-expanded=true] .menu { display: flex; }\n</style>\n<button class=\"toggle\" aria-expanded=\"true\">Menu</button>\n<div class=\"menu\">Links</div>",
"o": "The menu is a sibling right after the button, not inside it: use the next-sibling combinator.",
"tip": "",
"fix": "<style>\n  .menu { display: none; }\n  .toggle[aria-expanded=true] + .menu { display: flex; }\n</style>\n<button class=\"toggle\" aria-expanded=\"true\">Menu</button>\n<div class=\"menu\">Links</div>",
"v": "css(\".menu\", \"display\") === \"flex\""
}
]
});
