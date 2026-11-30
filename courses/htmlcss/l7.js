/* generated from course-src/htmlcss/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional front-end practice",
"blurb": "What separates hobby pages from production work: accessibility audits and WCAG, SEO and sharing metadata, performance and Core Web Vitals, CSS architecture (BEM and utilities), native nesting and @scope, feature queries and progressive enhancement, preprocessors and build tools, debugging, and a final multi-section site.",
"lessons": [
{
"t": "Accessibility in depth: WCAG, landmarks and skip links",
"m": 18,
"b": "<p>The <strong>Web Content Accessibility Guidelines</strong> (WCAG 2.2) are the international standard, organised as <strong>POUR</strong>: Perceivable, Operable, Understandable, Robust. Level <strong>AA</strong> is the usual legal and contractual target. Key AA requirements you can meet with HTML and CSS:</p>\n<ul><li><strong>Contrast</strong>: 4.5:1 for normal text, 3:1 for large text (24px, or 18.66px bold) and for UI component boundaries and icons.</li><li><strong>Keyboard</strong>: everything works with Tab, Shift+Tab, Enter and Space; focus is always visible (2.4.7) and not hidden behind sticky headers (2.4.11).</li><li><strong>Structure</strong>: landmarks (<code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>), one <code>h1</code> and logical heading order, labelled forms, <code>lang</code> on html.</li><li><strong>Bypass blocks</strong> (2.4.1): a <strong>skip link</strong> as the first focusable element, visible on focus, jumping to <code>main</code>.</li><li><strong>Reflow</strong> (1.4.10): usable at 320px wide / 400% zoom without horizontal scrolling.</li><li><strong>Target size</strong> (2.5.8): at least 24×24px.</li></ul>\n<p>The first rule of ARIA: use native HTML elements when they exist. ARIA adds semantics; it never adds behaviour.</p>",
"ex": "<style>\n  .skip { position: absolute; left: 8px; top: -100px; background: #1d1d1b; color: white; padding: 8px 12px; border-radius: 8px; z-index: 10; }\n  .skip:focus { top: 8px; }\n  body { padding-top: 8px; }\n</style>\n<a class=\"skip\" href=\"#main\">Skip to main content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#\">Home</a> · <a href=\"#\">Courses</a></nav></header>\n<main id=\"main\" tabindex=\"-1\"><h1>Press Tab once to see the skip link</h1><p>Main content.</p></main>\n<footer><small>© 2026</small></footer>",
"task": "<p>Fix the page's accessibility: add <code>lang=\"en\"</code> to html; add a skip link <code>&lt;a class=\"skip\" href=\"#main\"&gt;Skip to main content&lt;/a&gt;</code> as the first element in body, hidden off-screen (<code>position: absolute; top: -100px</code>) and shown on <code>:focus</code> (<code>top: 8px</code>); wrap the content in <code>&lt;main id=\"main\"&gt;</code>; and raise the gray text's contrast by changing <code>#aaa</code> to <code>#595959</code>.</p>",
"st": "<!doctype html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<title>Pricing</title>\n<style>\n  .note { color: #aaa; }\n</style>\n</head>\n<body>\n<header><nav aria-label=\"Primary\"><a href=\"/\">Home</a> <a href=\"/pricing\">Pricing</a></nav></header>\n<h1>Pricing</h1>\n<p class=\"note\">Cancel anytime. Prices include tax.</p>\n</body>\n</html>",
"ck": "assert(document.documentElement.lang === \"en\", 'Add lang=\"en\" to <html>.');\nconst first = document.body.firstElementChild;\nassert(first && first.matches(\"a.skip[href='#main']\") && /skip to main content/i.test(first.textContent), \"Make the skip link the first element in body.\");\nassert(css(\".skip\", \"position\") === \"absolute\" && rect(\".skip\").bottom <= 0, \"Hide the skip link off-screen with position: absolute; top: -100px.\");\n$(\".skip\").focus();\nassert(rect(\".skip\").top >= 0 && rect(\".skip\").top < 30, \"Show the skip link on :focus (top: 8px).\");\n$(\".skip\").blur();\nassert($(\"main#main\") && $(\"main h1\") && $(\"main .note\"), 'Wrap the h1 and note in <main id=\"main\">.');\nconst L = (c) => { const v = c.match(/\\d+/g).slice(0, 3).map((x) => { x = x / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };\nconst ratio = (1.05) / (L(css(\".note\", \"color\")) + 0.05);\nassert(ratio >= 4.5, \"The note's contrast against white is \" + ratio.toFixed(2) + \":1; it needs 4.5:1. Use #595959.\");",
"h": "<html lang=\"en\">, <a class=\"skip\" href=\"#main\">…</a> first in body, .skip { position: absolute; top: -100px; } .skip:focus { top: 8px; }, <main id=\"main\">…</main>, .note { color: #595959; }",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Pricing</title>\n<style>\n  .skip { position: absolute; left: 8px; top: -100px; background: #1d1d1b; color: white; padding: 8px 12px; }\n  .skip:focus { top: 8px; }\n  .note { color: #595959; }\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to main content</a>\n<header><nav aria-label=\"Primary\"><a href=\"/\">Home</a> <a href=\"/pricing\">Pricing</a></nav></header>\n<main id=\"main\">\n<h1>Pricing</h1>\n<p class=\"note\">Cancel anytime. Prices include tax.</p>\n</main>\n</body>\n</html>",
"deeper": "<p>The contrast ratio formula compares relative luminance: (L1 + 0.05) / (L2 + 0.05). #595959 on white is about 7:1; #767676 is the lightest gray that passes 4.5:1. The checker in this lesson computes it exactly as WCAG defines it.</p>\n<p>Automated tools (Lighthouse, axe DevTools, WAVE) catch roughly a third of issues. The rest need manual testing: keyboard-only navigation, VoiceOver on Mac (Cmd+F5) and iPhone (triple-click the side button if set up), zoom to 200–400%, and Reduce Motion.</p>\n<p>In many countries accessibility is a legal requirement: the ADA in the US (frequently litigated for websites), the European Accessibility Act (in force since June 2025), and Section 508 for US federal work. It's also a professional skill employers ask about.</p>",
"terms": [
[
"WCAG",
"Web Content Accessibility Guidelines, the accessibility standard."
],
[
"POUR",
"Perceivable, Operable, Understandable, Robust."
],
[
"contrast ratio",
"Luminance contrast between text and background."
],
[
"skip link",
"A link that jumps past repeated navigation."
],
[
"landmarks",
"Regions like header, nav, main and footer."
]
],
"mistakes": [
"Light gray text that fails contrast.",
"No way to skip navigation.",
"ARIA roles on divs instead of native elements."
],
"recap": [
"Aim for WCAG 2.2 AA.",
"4.5:1 text contrast, visible focus, 24px targets.",
"Landmarks, headings, labels, lang.",
"Test manually with keyboard and VoiceOver."
],
"qs": [
{
"q": "What contrast ratio does normal text need for WCAG AA?",
"w": "3:1 is for large text.",
"o": [
"4.5:1",
"3:1",
"7:1"
],
"a": 0
},
{
"q": "What's the first rule of ARIA?",
"w": "ARIA adds no behaviour.",
"o": [
"Use native HTML elements when possible",
"Add a role to every element",
"Use aria-label everywhere"
],
"a": 0
},
{
"q": "How many main landmarks does this page have?",
"w": "Exactly one visible main.",
"v": "String($$(\"main\").length)",
"c": "<header></header><main>a</main><footer></footer>",
"a": "1"
},
{
"q": "What does POUR stand for?",
"w": "WCAG's four principles.",
"o": [
"Perceivable, Operable, Understandable, Robust",
"Performance, Order, Usability, Reach"
],
"a": 0
},
{
"q": "Which WCAG level is the usual legal target?",
"w": "A is minimal; AAA is aspirational.",
"a": [
"AA",
"Level AA"
]
},
{
"q": "Where should a skip link go?",
"w": "Tab once to reach it.",
"o": [
"First focusable element on the page",
"In the footer",
"Inside main"
],
"a": 0
}
]
},
{
"t": "SEO and sharing metadata",
"m": 14,
"b": "<p>Search engines and social apps read your HTML. Good <strong>SEO</strong> starts with the basics you've already learned (semantic HTML, headings, alt text, fast pages), plus metadata:</p>\n<ul><li>A unique, descriptive <code>&lt;title&gt;</code> (~50–60 characters) and <code>&lt;meta name=\"description\"&gt;</code> (~150 characters) per page: they become the search result.</li><li><code>&lt;link rel=\"canonical\" href=\"...\"&gt;</code>: the preferred URL when the same content is reachable at several.</li><li><strong>Open Graph</strong> tags for link previews in Messages, Slack, LinkedIn and more: <code>og:title</code>, <code>og:description</code>, <code>og:image</code> (1200×630), <code>og:url</code>, <code>og:type</code>.</li><li><strong>Structured data</strong> in JSON-LD (<code>&lt;script type=\"application/ld+json\"&gt;</code>) using schema.org types (Recipe, Product, Event, FAQPage) for rich results.</li><li>Descriptive link text (\"Read the protein guide\", not \"click here\"), meaningful URLs, and a <code>sitemap.xml</code>.</li></ul>",
"ex": "<pre><code>&lt;title&gt;High-Protein Meal Prep Plans | Recomp&lt;/title&gt;\n&lt;meta name=\"description\" content=\"Weekly high-protein meal plans with macros, shopping lists and prep guides.\"&gt;\n&lt;link rel=\"canonical\" href=\"https://recomp.app/plans\"&gt;\n&lt;meta property=\"og:title\" content=\"High-Protein Meal Prep Plans\"&gt;\n&lt;meta property=\"og:image\" content=\"https://recomp.app/og/plans.png\"&gt;\n&lt;script type=\"application/ld+json\"&gt;\n{\"@context\": \"https://schema.org\", \"@type\": \"Product\", \"name\": \"Lean Bulk Plan\",\n \"offers\": {\"@type\": \"Offer\", \"price\": \"49.00\", \"priceCurrency\": \"USD\"}}\n&lt;/script&gt;</code></pre>\n<p>Link previews and search snippets come straight from these tags.</p>",
"task": "<p>Add sharing and search metadata to the head: a <code>meta name=\"description\"</code> (at least 50 characters), a canonical link to <code>https://recomp.app/plans</code>, Open Graph <code>og:title</code>, <code>og:description</code> and <code>og:image</code> (<code>https://recomp.app/og/plans.png</code>), and a JSON-LD script with <code>\"@type\": \"Product\"</code> and <code>\"name\": \"Lean Bulk Plan\"</code>.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Lean Bulk Meal Plan | Recomp</title>\n</head>\n<body>\n<h1>Lean Bulk Plan</h1>\n</body>\n</html>",
"ck": "const m = (sel) => $(sel) && $(sel).getAttribute(\"content\");\nassert((m('meta[name=\"description\"]') || \"\").length >= 50, \"Add a meta description of at least 50 characters.\");\nassert($('link[rel=\"canonical\"]') && $('link[rel=\"canonical\"]').getAttribute(\"href\") === \"https://recomp.app/plans\", \"Add <link rel=\\\"canonical\\\" href=\\\"https://recomp.app/plans\\\">.\");\nassert(m('meta[property=\"og:title\"]') && m('meta[property=\"og:description\"]'), \"Add og:title and og:description (property=\\\"og:...\\\").\");\nassert(m('meta[property=\"og:image\"]') === \"https://recomp.app/og/plans.png\", \"Add og:image with the full image URL.\");\nconst ld = $('script[type=\"application/ld+json\"]');\nlet data = null; try { data = JSON.parse(ld.textContent); } catch (e) {}\nassert(data, \"Add a <script type=\\\"application/ld+json\\\"> with valid JSON.\");\nassert(data[\"@type\"] === \"Product\" && data.name === \"Lean Bulk Plan\" && /schema\\.org/.test(data[\"@context\"] || \"\"), \"The JSON-LD needs \\\"@context\\\": \\\"https://schema.org\\\", \\\"@type\\\": \\\"Product\\\" and \\\"name\\\": \\\"Lean Bulk Plan\\\".\");",
"h": "<meta name=\"description\" content=\"...\"> <link rel=\"canonical\" href=\"https://recomp.app/plans\"> <meta property=\"og:title\" content=\"...\"> ... <script type=\"application/ld+json\">{\"@context\": \"https://schema.org\", \"@type\": \"Product\", \"name\": \"Lean Bulk Plan\"}</script>",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Lean Bulk Meal Plan | Recomp</title>\n<meta name=\"description\" content=\"A high-protein lean bulk meal plan with weekly macros, shopping lists and simple prep guides.\">\n<link rel=\"canonical\" href=\"https://recomp.app/plans\">\n<meta property=\"og:title\" content=\"Lean Bulk Meal Plan\">\n<meta property=\"og:description\" content=\"High-protein meals, prepped for the week.\">\n<meta property=\"og:image\" content=\"https://recomp.app/og/plans.png\">\n<script type=\"application/ld+json\">\n{\"@context\": \"https://schema.org\", \"@type\": \"Product\", \"name\": \"Lean Bulk Plan\", \"offers\": {\"@type\": \"Offer\", \"price\": \"49.00\", \"priceCurrency\": \"USD\"}}\n</script>\n</head>\n<body>\n<h1>Lean Bulk Plan</h1>\n</body>\n</html>",
"deeper": "<p>Google's Rich Results Test and the Schema Markup Validator check structured data; Facebook's Sharing Debugger and LinkedIn's Post Inspector refresh cached previews. Apple's Messages uses Open Graph too.</p>\n<p>Single-page apps that render content only with JavaScript can be indexed, but server-side rendering or static generation (Next.js, Astro, Eleventy) is more reliable and faster, one reason those frameworks are popular.</p>\n<p><code>robots.txt</code> controls crawling; <code>&lt;meta name=\"robots\" content=\"noindex\"&gt;</code> keeps a page out of results (useful for staging sites and account pages).</p>",
"terms": [
[
"SEO",
"Search engine optimisation."
],
[
"meta description",
"The summary search engines may show."
],
[
"canonical URL",
"The preferred address for duplicate content."
],
[
"Open Graph",
"Metadata for link previews."
],
[
"JSON-LD",
"Structured data in a script tag, using schema.org."
]
],
"mistakes": [
"The same title on every page.",
"\"Click here\" link text.",
"Relative URLs in og:image."
],
"recap": [
"Unique title and description per page.",
"Canonical URLs.",
"Open Graph for previews.",
"JSON-LD for rich results."
],
"qs": [
{
"q": "Which attribute do Open Graph meta tags use?",
"w": "property=\"og:title\".",
"o": [
"property",
"name",
"rel"
],
"a": 0
},
{
"q": "What's the recommended og:image size?",
"w": "About 1.91:1.",
"o": [
"1200×630",
"100×100",
"1920×1080"
],
"a": 0
},
{
"q": "Which link tag names the preferred URL?",
"w": "Avoids duplicate-content issues.",
"a": [
"rel=\"canonical\"",
"canonical",
"link rel=\"canonical\""
]
},
{
"q": "What type does this structured data describe?",
"w": "schema.org Recipe.",
"v": "JSON.parse($(\"script[type='application/ld+json']\").textContent)[\"@type\"]",
"c": "<script type=\"application/ld+json\">{\"@context\": \"https://schema.org\", \"@type\": \"Recipe\", \"name\": \"Egg muffins\"}</script>",
"a": "Recipe"
},
{
"q": "Which link text is best for SEO and accessibility?",
"w": "Descriptive.",
"o": [
"Read the protein guide",
"Click here",
"More"
],
"a": 0
},
{
"q": "Which meta tag keeps a page out of search results?",
"w": "noindex.",
"o": [
"<meta name=\"robots\" content=\"noindex\">",
"<meta name=\"hidden\">",
"<meta name=\"description\" content=\"none\">"
],
"a": 0
}
]
},
{
"t": "Performance and Core Web Vitals",
"m": 16,
"b": "<p>Fast sites rank better and convert better. Google's <strong>Core Web Vitals</strong> measure real-user experience:</p>\n<ul><li><strong>LCP</strong> (Largest Contentful Paint): when the main content appears. Good: ≤ 2.5s.</li><li><strong>INP</strong> (Interaction to Next Paint): how quickly the page responds to taps and clicks. Good: ≤ 200ms.</li><li><strong>CLS</strong> (Cumulative Layout Shift): how much things jump around. Good: ≤ 0.1.</li></ul>\n<p>HTML and CSS techniques:</p>\n<ul><li>Image <code>width</code>/<code>height</code> attributes (or aspect-ratio) prevent layout shift.</li><li>The LCP image: <code>fetchpriority=\"high\"</code>, never <code>loading=\"lazy\"</code>. Below-the-fold images: <code>loading=\"lazy\"</code> and <code>decoding=\"async\"</code>.</li><li>Scripts: <code>defer</code> (or <code>type=\"module\"</code>) so they don't block rendering.</li><li><code>&lt;link rel=\"preconnect\"&gt;</code> to third-party origins; <code>rel=\"preload\"</code> for critical fonts.</li><li>Modern formats (AVIF/WebP), compressed and correctly sized; fewer, smaller fonts.</li><li><code>content-visibility: auto</code> skips rendering off-screen sections until needed.</li></ul>",
"ex": "<pre><code>&lt;link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin&gt;\n&lt;link rel=\"preload\" href=\"/fonts/inter.woff2\" as=\"font\" type=\"font/woff2\" crossorigin&gt;\n&lt;script src=\"/app.js\" defer&gt;&lt;/script&gt;\n\n&lt;img src=\"hero.avif\" alt=\"...\" width=\"1600\" height=\"900\" fetchpriority=\"high\"&gt;\n&lt;img src=\"chart.webp\" alt=\"...\" width=\"800\" height=\"400\" loading=\"lazy\" decoding=\"async\"&gt;\n\n.comments { content-visibility: auto; contain-intrinsic-size: auto 800px; }</code></pre>",
"task": "<p>Optimise this page: give the hero image <code>fetchpriority=\"high\"</code> (and remove its <code>loading=\"lazy\"</code>); give the gallery images <code>loading=\"lazy\"</code>, <code>decoding=\"async\"</code> and their <code>width=\"400\" height=\"300\"</code>; add <code>defer</code> to the script; and add <code>content-visibility: auto</code> to <code>.reviews</code>.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Plans</title>\n<script src=\"analytics.js\"></script>\n<style>\n  .reviews { padding: 16px; }\n</style>\n</head>\n<body>\n<img class=\"hero\" src=\"hero.avif\" alt=\"Athlete training\" width=\"1600\" height=\"900\" loading=\"lazy\">\n<div class=\"gallery\">\n  <img src=\"a.webp\" alt=\"Meal prep\">\n  <img src=\"b.webp\" alt=\"Squat rack\">\n</div>\n<section class=\"reviews\"><h2>Reviews</h2></section>\n</body>\n</html>",
"ck": "const hero = $(\".hero\");\nassert(hero.getAttribute(\"fetchpriority\") === \"high\" && !hero.hasAttribute(\"loading\"), 'Give the hero fetchpriority=\"high\" and remove loading=\"lazy\".');\nfor (const im of $$(\".gallery img\")) {\n  assert(im.getAttribute(\"loading\") === \"lazy\" && im.getAttribute(\"decoding\") === \"async\", 'Give gallery images loading=\"lazy\" and decoding=\"async\".');\n  assert(im.getAttribute(\"width\") === \"400\" && im.getAttribute(\"height\") === \"300\", \"Give gallery images width=\\\"400\\\" height=\\\"300\\\".\");\n}\nconst sc = $('script[src=\"analytics.js\"]');\nassert(sc && sc.defer, \"Add defer to the analytics script.\");\nassert(css(\".reviews\", \"content-visibility\") === \"auto\", \"Add content-visibility: auto to .reviews.\");",
"h": "<img class=\"hero\" ... fetchpriority=\"high\"> <img ... loading=\"lazy\" decoding=\"async\" width=\"400\" height=\"300\"> <script src=\"analytics.js\" defer></script> .reviews { content-visibility: auto; }",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Plans</title>\n<script src=\"analytics.js\" defer></script>\n<style>\n  .reviews { padding: 16px; content-visibility: auto; contain-intrinsic-size: auto 400px; }\n</style>\n</head>\n<body>\n<img class=\"hero\" src=\"hero.avif\" alt=\"Athlete training\" width=\"1600\" height=\"900\" fetchpriority=\"high\">\n<div class=\"gallery\">\n  <img src=\"a.webp\" alt=\"Meal prep\" width=\"400\" height=\"300\" loading=\"lazy\" decoding=\"async\">\n  <img src=\"b.webp\" alt=\"Squat rack\" width=\"400\" height=\"300\" loading=\"lazy\" decoding=\"async\">\n</div>\n<section class=\"reviews\"><h2>Reviews</h2></section>\n</body>\n</html>",
"deeper": "<p>Measure, don't guess: Lighthouse and PageSpeed Insights (lab data plus real-user field data from the Chrome UX Report), and DevTools' Performance panel. Netlify, Vercel and Cloudflare also report real-user vitals.</p>\n<p>A performance budget (for example: under 200 KB of JavaScript, LCP under 2.5s on a mid-range phone over 4G) keeps a team honest as features accumulate.</p>\n<p>CSS is render-blocking by design (the browser waits to avoid a flash of unstyled content). Keep critical CSS small; very large sites inline the above-the-fold CSS and load the rest asynchronously.</p>",
"terms": [
[
"Core Web Vitals",
"LCP, INP and CLS, Google's user-experience metrics."
],
[
"LCP",
"When the largest content element renders."
],
[
"CLS",
"How much the layout shifts unexpectedly."
],
[
"INP",
"Responsiveness to user interactions."
],
[
"fetchpriority",
"A hint to load a resource sooner or later."
]
],
"mistakes": [
"Lazy-loading the hero image.",
"Images without dimensions causing layout shift.",
"Render-blocking scripts in the head."
],
"recap": [
"LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.",
"Dimensions on images; fetchpriority for the hero.",
"defer scripts; lazy-load below the fold.",
"Measure with Lighthouse and field data."
],
"qs": [
{
"q": "Which metric measures layout jumping?",
"w": "Cumulative Layout Shift.",
"o": [
"CLS",
"LCP",
"INP"
],
"a": 0
},
{
"q": "What's a good LCP?",
"w": "Measured at the 75th percentile.",
"o": [
"2.5 seconds or less",
"10 seconds or less",
"100ms or less"
],
"a": 0
},
{
"q": "Which attribute stops a script blocking rendering?",
"w": "Runs after parsing, in order.",
"a": "defer"
},
{
"q": "Does this script block parsing?",
"w": "defer waits.",
"v": "$(\"script[src='x.js']\").defer ? \"no\" : \"yes\"",
"c": "<script src=\"x.js\" defer></script>",
"a": "no"
},
{
"q": "Which hint makes the hero image load early?",
"w": "Prioritise the LCP image.",
"o": [
"fetchpriority=\"high\"",
"loading=\"lazy\"",
"decoding=\"async\""
],
"a": 0
},
{
"q": "What does content-visibility: auto do?",
"w": "Faster initial rendering.",
"o": [
"Skips rendering off-screen content until it's near the viewport",
"Hides content permanently",
"Lazy-loads images"
],
"a": 0
}
]
},
{
"t": "CSS architecture: BEM and utility classes",
"m": 14,
"b": "<p>On a big project, the hard part of CSS isn't syntax, it's <em>organisation</em>: avoiding name collisions, specificity fights and fear of deleting anything. Two dominant approaches:</p>\n<p><strong>BEM</strong> (Block, Element, Modifier) names classes by component:</p>\n<pre><code>.card {}               /* block */\n.card__title {}        /* element: part of the block */\n.card--featured {}     /* modifier: a variant */</code></pre>\n<p>Every selector is a single class, so specificity stays flat (0,1,0) and names say exactly where styles live.</p>\n<p><strong>Utility-first</strong> (Tailwind CSS) uses many single-purpose classes in the HTML: <code>&lt;div class=\"p-4 rounded-xl bg-white shadow\"&gt;</code>. No naming, no unused CSS growth, consistent tokens, very fast to build; the trade-off is long class lists, mitigated by components in frameworks like React.</p>\n<p>Others: CSS Modules and scoped styles in frameworks (automatic unique class names), and cascade layers to order everything. Whatever you choose, be consistent.</p>",
"ex": "<style>\n  .card { padding: 14px; border-radius: 12px; background: #f4f1ea; margin-bottom: 8px; }\n  .card__title { margin: 0 0 4px; font-size: 1.1rem; }\n  .card__meta { color: #595959; font-size: .9rem; }\n  .card--featured { background: #1f6f5c; color: white; }\n  .card--featured .card__meta { color: #d8efe8; }\n  .p-2 { padding: 8px; } .rounded { border-radius: 8px; } .bg-gold { background: gold; } .font-bold { font-weight: 700; }\n</style>\n<article class=\"card\"><h3 class=\"card__title\">BEM card</h3><p class=\"card__meta\">Block + elements</p></article>\n<article class=\"card card--featured\"><h3 class=\"card__title\">Featured</h3><p class=\"card__meta\">With a modifier</p></article>\n<div class=\"p-2 rounded bg-gold font-bold\">Utility classes</div>",
"task": "<p>Refactor to BEM: rename the classes to <code>plan</code> (block), <code>plan__name</code> and <code>plan__price</code> (elements), and <code>plan--popular</code> (modifier, added alongside <code>plan</code> on the second card). Rewrite the CSS so every selector is a single class (no ids, no descendant selectors, no element selectors).</p>",
"st": "<style>\n  #plans div { padding: 16px; border: 1px solid #ddd; border-radius: 12px; margin-bottom: 8px; }\n  #plans div h3 { margin: 0; }\n  #plans div span { font-weight: bold; }\n  #plans .hot { border-color: #1f6f5c; border-width: 2px; }\n</style>\n<section id=\"plans\">\n  <div><h3>Basic</h3><span>$9</span></div>\n  <div class=\"hot\"><h3>Plus</h3><span>$19</span></div>\n</section>",
"ck": "const cards = $$(\"section > *\");\nassert(cards.length === 2 && cards.every((c) => c.classList.contains(\"plan\")), \"Give both cards the block class plan.\");\nassert(cards[1].classList.contains(\"plan--popular\") && !cards[0].classList.contains(\"plan--popular\"), \"Add the modifier plan--popular to the second card.\");\nassert($$(\".plan__name\").length === 2 && $$(\".plan__price\").length === 2, \"Use plan__name and plan__price for the elements.\");\nconst sels = rules().map((r) => r.sel).filter(Boolean);\nassert(sels.length >= 4 && sels.every((s) => s.split(\",\").every((x) => /^\\.[a-z]+(__[a-z]+)?(--[a-z]+)?$/.test(x.trim()))), \"Every selector should be a single BEM class, like .plan__name. Found: \" + sels.join(\" | \"));\nassert(css(\".plan--popular\", \"border-top-width\") === \"2px\" && css(\".plan__price\", \"font-weight\") === \"700\" && css(\".plan\", \"border-top-left-radius\") === \"12px\", \"Keep the same styles: padding, border, radius, bold price, and the popular border.\");",
"h": ".plan { ... } .plan__name { margin: 0; } .plan__price { font-weight: bold; } .plan--popular { border-color: #1f6f5c; border-width: 2px; }",
"s": "<style>\n  .plan { padding: 16px; border: 1px solid #ddd; border-radius: 12px; margin-bottom: 8px; }\n  .plan__name { margin: 0; }\n  .plan__price { font-weight: bold; }\n  .plan--popular { border-color: #1f6f5c; border-width: 2px; }\n</style>\n<section>\n  <div class=\"plan\"><h3 class=\"plan__name\">Basic</h3><span class=\"plan__price\">$9</span></div>\n  <div class=\"plan plan--popular\"><h3 class=\"plan__name\">Plus</h3><span class=\"plan__price\">$19</span></div>\n</section>",
"deeper": "<p>Other methodologies you'll hear about: OOCSS (separate structure from skin), SMACSS (categories: base, layout, module, state, theme) and ITCSS (an inverted triangle of increasing specificity, which cascade layers now formalise). CUBE CSS combines composition, utilities, blocks and exceptions (often via data attributes).</p>\n<p>Tailwind's real advantage is its design-token system: <code>p-4</code> can only be one of the scale's values, enforcing consistency. Its CSS is generated only for classes you use, keeping production CSS tiny.</p>\n<p>Whatever the architecture, a pull-request habit helps most: \"Could this new rule break something elsewhere?\" BEM answers \"no\" by construction; utilities answer \"no\" because they're immutable.</p>",
"terms": [
[
"BEM",
"Block__Element--Modifier class naming."
],
[
"block / element / modifier",
"A component, its part, and its variant."
],
[
"utility-first CSS",
"Many single-purpose classes, like Tailwind."
],
[
"CSS Modules",
"Locally scoped class names generated at build time."
]
],
"mistakes": [
"Deep descendant selectors tied to HTML structure.",
"IDs in CSS making overrides hard.",
"Mixing naming conventions in one project."
],
"recap": [
"BEM: .block__element--modifier.",
"Single-class selectors keep specificity flat.",
"Utility-first trades long class lists for speed and consistency.",
"Pick one approach and be consistent."
],
"qs": [
{
"q": "In BEM, what is card__title?",
"w": "Double underscore.",
"o": [
"An element of the card block",
"A modifier",
"A block"
],
"a": 0
},
{
"q": "In BEM, what is button--large?",
"w": "Double hyphen.",
"o": [
"A modifier",
"An element",
"A new block"
],
"a": 0
},
{
"q": "What specificity do BEM selectors usually have?",
"w": "A single class.",
"o": [
"(0, 1, 0)",
"(1, 0, 0)",
"(0, 3, 2)"
],
"a": 0
},
{
"q": "Which framework popularised utility-first CSS?",
"w": "p-4, rounded-xl, ...",
"a": [
"Tailwind",
"Tailwind CSS"
]
},
{
"q": "How many classes does this element have?",
"w": "A block plus two modifiers.",
"v": "String($(\"div\").classList.length)",
"c": "<div class=\"btn btn--primary btn--large\">Go</div>",
"a": "3"
},
{
"q": "What's the main risk of selectors like #page .sidebar ul li a?",
"w": "Hard to override and fragile.",
"o": [
"High specificity and coupling to HTML structure",
"They're invalid",
"They're slow to type"
],
"a": 0
}
]
},
{
"t": "Native nesting and @scope",
"m": 14,
"b": "<p>CSS now supports <strong>nesting</strong> natively (all major browsers since 2023), something that used to require Sass:</p>\n<pre><code>.card {\n  padding: 16px;\n  &amp; h3 { margin: 0; }            /* .card h3 */\n  &amp;:hover { background: #f4f1ea; } /* .card:hover */\n  &amp;.is-active { outline: 2px solid teal; } /* .card.is-active */\n  .dark &amp; { background: #222; }  /* .dark .card */\n  @media (min-width: 600px) { padding: 24px; }\n}</code></pre>\n<p><code>&amp;</code> stands for the parent selector. Nested media queries keep a component's responsive rules with it. Keep nesting shallow (one or two levels) or you recreate the specificity problems of deep selectors.</p>\n<p><code>@scope</code> limits styles to a subtree, with an optional lower boundary (\"donut scope\"):</p>\n<pre><code>@scope (.card) to (.card__content) {\n  img { border-radius: 8px; }   /* images in the card, but not inside its content area */\n}</code></pre>",
"ex": "<style>\n  .tile {\n    padding: 12px; border-radius: 10px; background: #eef7f5; margin-bottom: 8px;\n    & h4 { margin: 0 0 4px; color: #1f6f5c; }\n    &:hover { background: #dff1ec; }\n    &.is-done { opacity: 0.6; & h4 { text-decoration: line-through; } }\n    @media (min-width: 500px) { padding: 18px; }\n  }\n</style>\n<div class=\"tile\"><h4>Nested styles</h4>Hover me</div>\n<div class=\"tile is-done\"><h4>Done item</h4>Uses &amp;.is-done</div>",
"task": "<p>Rewrite these flat rules as one nested <code>.nav</code> rule using <code>&amp;</code>: the links (<code>&amp; a</code>), the link hover (<code>&amp; a:hover</code>), the current link (<code>&amp; a[aria-current=\"page\"]</code>), and a nested <code>@media (min-width: 700px)</code> that sets <code>gap: 24px</code>. The result must look the same.</p>",
"st": "<style>\n  .nav { display: flex; gap: 12px; }\n  .nav a { color: #1d1d1b; text-decoration: none; }\n  .nav a:hover { text-decoration: underline; }\n  .nav a[aria-current=\"page\"] { color: #1f6f5c; font-weight: 700; }\n  @media (min-width: 700px) { .nav { gap: 24px; } }\n</style>\n<nav class=\"nav\"><a href=\"#\" aria-current=\"page\">Learn</a><a href=\"#\">Practice</a><a href=\"#\">Profile</a></nav>",
"ck": "const text = $$(\"style\").map((s) => s.textContent).join(\"\\n\");\nconst top = [...document.styleSheets].flatMap((s) => [...s.cssRules]);\nassert(top.length === 1 && top[0].selectorText === \".nav\", \"Use a single top-level .nav rule with everything nested inside it.\");\nassert(/&\\s*a\\s*\\{/.test(text) && /&\\s*a:hover/.test(text) && /&\\s*a\\[aria-current=\"page\"\\]/.test(text), \"Nest & a, & a:hover and & a[aria-current=\\\"page\\\"].\");\nassert(color(\".nav a:not([aria-current])\") === \"rgb(29, 29, 27)\" && css('.nav a[aria-current=\"page\"]', \"font-weight\") === \"700\" && css('.nav a[aria-current=\"page\"]', \"color\") === \"rgb(31, 111, 92)\", \"The links should look the same as before.\");\nconst g = await at(900, () => getComputedStyle(document.querySelector(\".nav\")).columnGap);\nconst g2 = await at(500, () => getComputedStyle(document.querySelector(\".nav\")).columnGap);\nassert(g === \"24px\" && g2 === \"12px\", \"Nest @media (min-width: 700px) { gap: 24px; } inside .nav.\");",
"h": ".nav { display: flex; gap: 12px; & a { ... } & a:hover { ... } & a[aria-current=\"page\"] { ... } @media (min-width: 700px) { gap: 24px; } }",
"s": "<style>\n  .nav {\n    display: flex;\n    gap: 12px;\n    & a { color: #1d1d1b; text-decoration: none; }\n    & a:hover { text-decoration: underline; }\n    & a[aria-current=\"page\"] { color: #1f6f5c; font-weight: 700; }\n    @media (min-width: 700px) { gap: 24px; }\n  }\n</style>\n<nav class=\"nav\"><a href=\"#\" aria-current=\"page\">Learn</a><a href=\"#\">Practice</a><a href=\"#\">Profile</a></nav>",
"deeper": "<p>Native nesting differs subtly from Sass: <code>&amp;</code> can't be concatenated into a new class name (<code>&amp;__title</code> works in Sass for BEM but not in CSS), and nested selectors behave as if wrapped in <code>:is()</code>, which affects specificity.</p>\n<p>Before 2023 the relaxed syntax required <code>&amp;</code> before element selectors; today <code>a { }</code> nested directly works too, but writing <code>&amp; a</code> is clearer and works in slightly older browsers.</p>\n<p>@scope also gives scoped styles <em>proximity</em>: when two scopes both match, the closer scope root wins, ideal for nested light/dark theme regions.</p>",
"terms": [
[
"nesting",
"Writing rules inside other rules."
],
[
"&",
"Refers to the parent selector in nested CSS."
],
[
"@scope",
"Limits rules to a subtree, optionally with a lower boundary."
],
[
"donut scope",
"A scope that excludes an inner region."
]
],
"mistakes": [
"Deep nesting that recreates long, specific selectors.",
"Expecting &__element to work like Sass.",
"Scattering a component's media queries across files."
],
"recap": [
"Native nesting with &.",
"Nest media queries inside components.",
"Keep nesting shallow.",
"@scope for subtree-limited styles."
],
"qs": [
{
"q": "What colour is the span?",
"w": ".box span.",
"v": "color(\"span\")",
"c": "<style>.box { & span { color: teal; } }</style><div class=\"box\"><span>x</span></div>",
"a": "teal"
},
{
"q": "What colour is the div on hover-equivalent class?",
"w": "&.on means .btn.on.",
"v": "color(\"div\")",
"c": "<style>.btn { &.on { color: tomato; } }</style><div class=\"btn on\">x</div>",
"a": "tomato"
},
{
"q": "What does .dark & compile to inside .card?",
"w": "& can appear anywhere.",
"o": [
".dark .card",
".card .dark",
".card.dark"
],
"a": 0
},
{
"q": "Does &__title work in native CSS nesting like in Sass?",
"w": "& can't be glued into a class name.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Which at-rule limits styles to a part of the page?",
"w": "With an optional lower boundary.",
"a": "@scope"
},
{
"q": "What padding applies at 900px, in px?",
"w": "The nested media query matches.",
"v": "String(await at(900, () => parseFloat(getComputedStyle(document.querySelector(\".c\")).paddingTop)))",
"c": "<style>.c { padding: 8px; @media (min-width: 600px) { padding: 20px; } }</style><div class=\"c\">x</div>",
"a": "20"
}
]
},
{
"t": "Feature queries and progressive enhancement",
"m": 12,
"b": "<p>Browsers support features at different times, and some users run older devices. <strong>Progressive enhancement</strong> means building a solid baseline that works everywhere, then layering improvements for browsers that support them.</p>\n<ul><li>CSS ignores what it doesn't understand, so fallbacks are easy: write the safe value first, then the modern one: <code>width: 90%; width: min(90%, 1100px);</code></li><li><code>@supports</code> applies rules only if a feature works: <code>@supports (display: grid) { ... }</code>, <code>@supports selector(:has(a)) { ... }</code>, <code>@supports not (...)</code>.</li><li>Check support on <strong>caniuse.com</strong> and MDN's compatibility tables. \"Baseline\" badges on MDN mark features that work in all major browsers (Baseline \"Widely available\" after 30 months).</li><li><strong>Autoprefixer</strong> (a PostCSS plugin) adds vendor prefixes like <code>-webkit-</code> automatically based on the browsers you target.</li></ul>\n<p>Also test in Safari specifically: on iPhone, every browser uses Safari's WebKit engine, so WebKit support defines what iPhone users get.</p>",
"ex": "<style>\n  .card { padding: 12px; border: 2px solid #ddd; border-radius: 10px; }\n  @supports selector(:has(input:checked)) {\n    .card:has(input:checked) { border-color: teal; background: #eef7f5; }\n  }\n  @supports not (backdrop-filter: blur(4px)) {\n    .note::after { content: \" (no backdrop-filter here)\"; }\n  }\n  .w { width: 90%; width: min(90%, 300px); background: #f4f1ea; }\n</style>\n<label class=\"card\"><input type=\"checkbox\"> Enhanced with :has() where supported</label>\n<p class=\"note\">Feature query demo</p>\n<div class=\"w\">Fallback width first, then min()</div>",
"task": "<p>Add progressive enhancement: keep the flexbox base for <code>.gallery</code>, and inside <code>@supports (display: grid)</code> switch it to <code>display: grid</code> with <code>grid-template-columns: repeat(auto-fit, minmax(150px, 1fr))</code>. Also add a fallback: write <code>width: 90%;</code> before <code>width: min(90%, 800px);</code> in <code>.wrap</code>.</p>",
"st": "<style>\n  .wrap { width: min(90%, 800px); margin: auto; }\n  .gallery { display: flex; flex-wrap: wrap; gap: 8px; }\n  .gallery div { background: #eef7f5; padding: 20px; }\n</style>\n<div class=\"wrap\"><div class=\"gallery\"><div>1</div><div>2</div><div>3</div><div>4</div></div></div>",
"ck": "const R = rules();\nassert(R.some((r) => /display:\\s*grid/.test(r.media) && /\\.gallery/.test(r.sel) && /display:\\s*grid/.test(r.text) && /auto-fit/.test(r.text)), \"Inside @supports (display: grid), make .gallery a grid with repeat(auto-fit, minmax(150px, 1fr)).\");\nassert(R.some((r) => r.sel === \".gallery\" && !r.media && /display:\\s*flex/.test(r.text)), \"Keep the flexbox base rule for .gallery.\");\nassert(css(\".gallery\", \"display\") === \"grid\", \"In this browser the grid enhancement should apply.\");\nconst css_src = $$(\"style\").map((s) => s.textContent).join(\"\\n\");\nassert(/width:\\s*90%;\\s*width:\\s*min\\(90%,\\s*800px\\)/.test(css_src), \"In .wrap, write width: 90%; before width: min(90%, 800px);\");",
"h": "@supports (display: grid) { .gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); } } and .wrap { width: 90%; width: min(90%, 800px); }",
"s": "<style>\n  .wrap { width: 90%; width: min(90%, 800px); margin: auto; }\n  .gallery { display: flex; flex-wrap: wrap; gap: 8px; }\n  @supports (display: grid) {\n    .gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }\n  }\n  .gallery div { background: #eef7f5; padding: 20px; }\n</style>\n<div class=\"wrap\"><div class=\"gallery\"><div>1</div><div>2</div><div>3</div><div>4</div></div></div>",
"deeper": "<p>The checker can see both width declarations in your source even though the browser's CSSOM keeps only the one it understands, which is exactly how the fallback works: an old browser drops <code>min()</code> and keeps 90%.</p>\n<p>Grid has been universal since 2017, so this specific @supports is now mostly a teaching example; real-world candidates today are newer features like anchor positioning, <code>@starting-style</code>, scroll-driven animations or <code>appearance: base-select</code>.</p>\n<p>A <strong>browserslist</strong> config (e.g. <code>\"&gt; 0.5%, last 2 versions, not dead\"</code>) tells Autoprefixer, Babel and other tools which browsers you support, so they add only the fallbacks you need.</p>",
"terms": [
[
"progressive enhancement",
"A working baseline enhanced for capable browsers."
],
[
"@supports",
"Applies rules only if a feature is supported."
],
[
"Baseline",
"MDN's label for features supported in all major browsers."
],
[
"vendor prefix",
"Browser-specific names like -webkit-."
],
[
"Autoprefixer",
"A tool that adds prefixes automatically."
]
],
"mistakes": [
"Using brand-new features with no fallback.",
"Writing prefixes by hand.",
"Testing only in Chrome when iPhone users run WebKit."
],
"recap": [
"Fallback first, modern value second.",
"@supports for whole blocks.",
"Check caniuse and Baseline.",
"Test in Safari/WebKit."
],
"qs": [
{
"q": "Which value wins in a browser that understands min()?",
"w": "The later valid declaration.",
"v": "String(Math.round(rect(\"div\").width))",
"c": "<style>div { width: 200px; width: min(50%, 100px); }</style><div>x</div>",
"a": "100"
},
{
"q": "Does this @supports block apply here?",
"w": "Grid is supported.",
"v": "color(\"p\") === \"teal\" ? \"yes\" : \"no\"",
"c": "<style>@supports (display: grid) { p { color: teal; } }</style><p>x</p>",
"a": "yes"
},
{
"q": "Does this block apply?",
"w": "Unknown value, so it's not supported.",
"v": "color(\"p\") === \"teal\" ? \"yes\" : \"no\"",
"c": "<style>@supports (display: banana) { p { color: teal; } }</style><p>x</p>",
"a": "no"
},
{
"q": "Which engine do all iPhone browsers use?",
"w": "Apple requires it on iOS.",
"o": [
"WebKit (Safari's engine)",
"Chromium",
"Gecko"
],
"a": 0
},
{
"q": "Which tool adds vendor prefixes automatically?",
"w": "A PostCSS plugin.",
"a": "Autoprefixer"
},
{
"q": "How do you test selector support in a feature query?",
"w": "The selector() function.",
"o": [
"@supports selector(:has(a))",
"@supports (:has(a))",
"@selector(:has)"
],
"a": 0
}
]
},
{
"t": "Preprocessors, build tools and frameworks",
"m": 12,
"b": "<p>In real projects, CSS often passes through tools before reaching the browser:</p>\n<ul><li><strong>Sass/SCSS</strong>: a CSS superset with variables (<code>$brand</code>), nesting, mixins (<code>@mixin</code>/<code>@include</code>), loops and partials (<code>@use \"buttons\"</code>). Compiled to plain CSS. Still very common in existing codebases, though native variables, nesting and layers cover much of what it was used for.</li><li><strong>PostCSS</strong>: a plugin pipeline (Autoprefixer, minification, future-syntax transforms). Tailwind runs on it.</li><li><strong>Bundlers/dev servers</strong>: Vite (fast, the modern default), webpack (older, widespread). They bundle, minify, hash file names for caching and reload the page as you edit.</li><li><strong>Frameworks</strong>: React, Vue, Svelte, Angular for interactive UIs; Astro, Next.js, Eleventy for content sites. Component frameworks pair with CSS Modules, scoped styles, Tailwind or CSS-in-JS.</li><li><strong>Linters and formatters</strong>: Stylelint catches mistakes; Prettier formats consistently.</li></ul>\n<p>Learn the platform first (this course) and tools become easy: every framework outputs HTML and CSS.</p>",
"ex": "<pre><code>// SCSS\n$brand: #1f6f5c;\n@mixin pill { border-radius: 999px; padding: 6px 14px; }\n.tag {\n  @include pill;\n  background: lighten($brand, 50%);\n  &amp;--active { background: $brand; color: white; }  // .tag--active\n}\n\n/* Compiled CSS */\n.tag { border-radius: 999px; padding: 6px 14px; background: #d3f0e8; }\n.tag--active { background: #1f6f5c; color: white; }</code></pre>\n<p>The browser only ever sees the compiled CSS.</p>",
"task": "<p>The browser can't run SCSS. Translate this SCSS into plain, modern CSS: a custom property <code>--brand: #1f6f5c</code> on <code>:root</code>; <code>.tag</code> with the pill styles (<code>border-radius: 999px; padding: 6px 14px</code>); and <code>.tag--active</code> with background <code>var(--brand)</code> and white text.</p>",
"st": "<style>\n  $brand: #1f6f5c;\n  @mixin pill { border-radius: 999px; padding: 6px 14px; }\n  .tag { @include pill; &--active { background: $brand; color: white; } }\n</style>\n<span class=\"tag\">Strength</span> <span class=\"tag tag--active\">Cardio</span>",
"ck": "const css_src = $$(\"style\").map((s) => s.textContent).join(\"\\n\");\nassert(!/\\$brand|@mixin|@include/.test(css_src), \"Remove the SCSS-only syntax ($variables, @mixin, @include).\");\nassert(getComputedStyle(document.documentElement).getPropertyValue(\"--brand\").trim().toLowerCase() === \"#1f6f5c\", \"Define --brand: #1f6f5c on :root.\");\nassert(css(\".tag\", \"border-top-left-radius\") === \"999px\" && css(\".tag\", \"padding-left\") === \"14px\" && css(\".tag\", \"padding-top\") === \"6px\", \"Give .tag border-radius: 999px and padding: 6px 14px.\");\nassert(css(\".tag--active\", \"background-color\") === \"rgb(31, 111, 92)\" && color(\".tag--active\") === \"white\" && rules().some((r) => /\\.tag--active/.test(r.sel) && /var\\(--brand\\)/.test(r.text)), \"Give .tag--active background: var(--brand) and white text.\");",
"h": ":root { --brand: #1f6f5c; } .tag { border-radius: 999px; padding: 6px 14px; } .tag--active { background: var(--brand); color: white; }",
"s": "<style>\n  :root { --brand: #1f6f5c; }\n  .tag { border-radius: 999px; padding: 6px 14px; display: inline-block; }\n  .tag--active { background: var(--brand); color: white; }\n</style>\n<span class=\"tag\">Strength</span> <span class=\"tag tag--active\">Cardio</span>",
"deeper": "<p>Sass variables are resolved at compile time, so they can't change at runtime or per theme; CSS custom properties can. Many teams now use Sass only for mixins and loops, or drop it entirely.</p>\n<p>Setting up a modern project: <code>npm create vite@latest</code> scaffolds a site with a dev server, hot reloading and production builds in seconds. You'll meet npm in the JavaScript course.</p>\n<p>CSS-in-JS libraries (styled-components, Emotion) were popular with React but add runtime cost; the trend has moved toward zero-runtime options (CSS Modules, Tailwind, vanilla-extract).</p>",
"terms": [
[
"Sass/SCSS",
"A CSS preprocessor with variables, nesting and mixins."
],
[
"mixin",
"A reusable block of declarations in Sass."
],
[
"PostCSS",
"A tool that transforms CSS with plugins."
],
[
"Vite",
"A fast modern dev server and bundler."
],
[
"Stylelint",
"A linter for CSS."
]
],
"mistakes": [
"Shipping uncompiled SCSS to the browser.",
"Reaching for tools before understanding the CSS they produce.",
"Using Sass variables where runtime theming is needed."
],
"recap": [
"Sass compiles to CSS.",
"PostCSS plugins transform CSS.",
"Vite bundles and serves.",
"The browser only sees HTML, CSS and JS."
],
"qs": [
{
"q": "Can browsers run SCSS directly?",
"w": "Browsers only understand CSS.",
"o": [
"No, it must be compiled to CSS",
"Yes"
],
"a": 0
},
{
"q": "Which Sass feature reuses a block of declarations?",
"w": "Mixins.",
"o": [
"@mixin and @include",
"@use only",
"$variables"
],
"a": 0
},
{
"q": "Can a Sass variable change at runtime, for example in dark mode?",
"w": "Custom properties can.",
"o": [
"No, it's compiled away",
"Yes"
],
"a": 0
},
{
"q": "Which tool runs Autoprefixer and Tailwind?",
"w": "A plugin pipeline.",
"a": "PostCSS"
},
{
"q": "What does this invalid declaration compute to?",
"w": "The browser ignores the invalid value.",
"v": "css(\"p\", \"color\")",
"c": "<style>p { color: $brand; }</style><p>x</p>",
"a": "rgb(0, 0, 0)"
},
{
"q": "Which is a modern dev server and bundler?",
"w": "npm create vite@latest.",
"o": [
"Vite",
"Sass",
"Stylelint"
],
"a": 0
}
]
},
{
"t": "Debugging CSS with DevTools",
"m": 12,
"b": "<p>Every developer debugs CSS daily. A systematic approach beats guessing:</p>\n<ol><li><strong>Inspect the element</strong> (right-click → Inspect, or Web Inspector in Safari).</li><li><strong>Styles pane</strong>: is your rule there at all? (Typo in the selector, wrong file, not loaded?) Is it crossed out? (Overridden: look for the winning rule above it.) A warning icon means an invalid value or a property that has no effect here.</li><li><strong>Computed pane</strong>: the final value and where it came from.</li><li><strong>Box model</strong>: margins, borders, padding, size; spot collapsing margins and unexpected sizes.</li><li><strong>Layout tools</strong>: grid and flex overlays, the \"why can't I see this\" checks (display, visibility, opacity, z-index, overflow, off-screen position).</li></ol>\n<p>Classic tricks: <code>outline: 1px solid red</code> on <code>*</code> to see every box (outline doesn't affect layout), toggling declarations on and off, and editing values live with arrow keys. For overflow, find the element wider than the viewport with <code>[...document.querySelectorAll('*')].filter(e =&gt; e.scrollWidth &gt; innerWidth)</code> in the console.</p>",
"ex": "<style>\n  .debug * { outline: 1px solid rgba(255, 0, 0, .5); }\n  .row { display: flex; gap: 8px; }\n</style>\n<div class=\"debug\"><div class=\"row\"><div>outline</div><div>shows</div><div>every box</div></div><p>without changing layout</p></div>",
"task": "<p>Three bugs hide in this page. Debug them: (1) the <code>.title</code> rule has a typo in the selector, so it never applies (fix it to match the element's class <code>card-title</code>); (2) <code>.card</code> uses the invalid value <code>padding: 16</code> (missing unit: use <code>16px</code>); (3) the banner is invisible because of <code>opacity: 0</code> (remove it or set it to 1).</p>",
"st": "<style>\n  .card-tittle { color: #1f6f5c; }\n  .card { padding: 16; border: 1px solid #ddd; }\n  .banner { opacity: 0; background: gold; padding: 8px; }\n</style>\n<div class=\"banner\">New plans available</div>\n<div class=\"card\"><h3 class=\"card-title\">Strength 101</h3></div>",
"ck": "assert(css(\".card-title\", \"color\") === \"rgb(31, 111, 92)\", \"The title rule doesn't match: fix the selector to .card-title.\");\nassert(css(\".card\", \"padding-top\") === \"16px\", \"padding: 16 is invalid: add the unit (16px).\");\nassert(css(\".banner\", \"opacity\") === \"1\", \"The banner has opacity: 0: remove it or set it to 1.\");",
"h": ".card-title { ... } .card { padding: 16px; ... } .banner { opacity: 1; ... }",
"s": "<style>\n  .card-title { color: #1f6f5c; }\n  .card { padding: 16px; border: 1px solid #ddd; }\n  .banner { background: gold; padding: 8px; }\n</style>\n<div class=\"banner\">New plans available</div>\n<div class=\"card\"><h3 class=\"card-title\">Strength 101</h3></div>",
"deeper": "<p>When something is invisible, check in this order: is it in the DOM? display none? zero size? visibility or opacity? off-screen (position, transform, negative margin)? covered by something with a higher z-index? clipped by overflow? colour the same as the background?</p>\n<p>Safari's Web Inspector can inspect pages on your iPhone: enable Settings → Safari → Advanced → Web Inspector on the phone, connect it to your Mac, and choose it from the Develop menu. This is how you debug iOS-only layout bugs.</p>\n<p>Make a minimal reproduction (a CodePen with only the broken part) when stuck: half the time you find the bug while reducing it; the other half you have a perfect question to ask.</p>",
"terms": [
[
"DevTools",
"Browser tools for inspecting and debugging pages."
],
[
"Styles pane",
"Shows matching rules, overrides and invalid declarations."
],
[
"Computed pane",
"Shows final values and their sources."
],
[
"minimal reproduction",
"The smallest example that shows a bug."
]
],
"mistakes": [
"Guessing and adding !important instead of inspecting.",
"Missing units on lengths.",
"Typos in selectors (no error is shown)."
],
"recap": [
"Inspect → Styles → Computed → Box model.",
"Crossed out = overridden; warning = invalid.",
"Outline everything to see boxes.",
"Reduce to a minimal reproduction."
],
"qs": [
{
"q": "What padding does the browser apply?",
"w": "Unitless lengths (other than 0) are invalid.",
"v": "css(\"p\", \"padding-top\")",
"c": "<style>p { padding: 20; }</style><p>x</p>",
"a": "0px"
},
{
"q": "Does a selector typo produce an error message in the browser?",
"w": "Silent failure.",
"o": [
"No, the rule just doesn't match",
"Yes, in red"
],
"a": 0
},
{
"q": "Why use outline rather than border to visualise boxes?",
"w": "It takes no space.",
"o": [
"Outline doesn't change layout",
"Outline is brighter",
"Border doesn't work on divs"
],
"a": 0
},
{
"q": "What does a crossed-out declaration in DevTools mean?",
"w": "Look for the winner above.",
"o": [
"It's overridden by another rule",
"It's invalid",
"It's from the browser"
],
"a": 0
},
{
"q": "Is the element visible?",
"w": "Hidden but still takes space.",
"v": "css(\"p\", \"visibility\") === \"visible\" ? \"yes\" : \"no\"",
"c": "<style>p { visibility: hidden; }</style><p>x</p>",
"a": "no"
},
{
"q": "Which Mac app inspects pages running on your iPhone?",
"w": "Via the Develop menu.",
"o": [
"Safari's Web Inspector",
"Xcode only",
"Finder"
],
"a": 0
}
]
},
{
"t": "Final project: a complete responsive, accessible site",
"m": 50,
"project": true,
"b": "<p>Bring the whole course together in one page: a landing page for your own product (a fitness app is provided as content). It must pass every check below, which mirror a professional code review:</p>\n<ul><li><strong>Document</strong>: doctype, <code>lang</code>, charset, viewport, a descriptive <code>title</code> and meta description, and <code>og:title</code>.</li><li><strong>Structure</strong>: a skip link first; <code>header</code> with a labelled <code>nav</code>; <code>main id=\"main\"</code> with exactly one <code>h1</code>; sections with <code>h2</code> headings; a <code>footer</code>.</li><li><strong>Accessibility</strong>: every image has alt text; the sign-up form's input has a label; <code>:focus-visible</code> styles exist; body text contrast at least 4.5:1.</li><li><strong>Design system</strong>: at least four custom properties on <code>:root</code>, used with <code>var()</code>.</li><li><strong>Layout</strong>: the features grid uses <code>repeat(auto-fit, minmax(...))</code>; the header uses Flexbox.</li><li><strong>Responsive</strong>: no horizontal overflow at 320px; a <code>min-width</code> media query; fluid <code>clamp()</code> type for the h1.</li><li><strong>Dark mode</strong>: a <code>prefers-color-scheme: dark</code> query; <strong>motion</strong>: a <code>prefers-reduced-motion</code> query.</li></ul>",
"ex": "<p>Build it section by section and run the checks often; the messages say exactly what's missing.</p>",
"task": "<p>Build the complete site.</p>",
"st": "<!doctype html>\n<html>\n<head>\n<title>Page</title>\n<style>\n  body { font-family: system-ui, sans-serif; }\n</style>\n</head>\n<body>\n<div class=\"header\">Recomp <a href=\"#\">Features</a> <a href=\"#\">Pricing</a></div>\n<div class=\"h1\">Train smarter. Eat better.</div>\n<div class=\"features\">\n  <div><b>Plan</b><p>Programs that progress with you.</p></div>\n  <div><b>Log</b><p>Sets, reps and meals in seconds.</p></div>\n  <div><b>Improve</b><p>Trends that show what's working.</p></div>\n</div>\n<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect width='800' height='450' fill='%231f6f5c'/%3E%3C/svg%3E\">\n<div>Email <input> <button>Join</button></div>\n<div>© 2026 Recomp</div>\n</body>\n</html>",
"ck": "const q = (s) => $(s);\nassert(document.compatMode === \"CSS1Compat\" && document.documentElement.lang && q(\"meta[charset]\") && /width=device-width/.test((q('meta[name=\"viewport\"]') || {}).content || \"\"), \"Document: doctype, lang, charset and viewport meta.\");\nassert(document.title.length >= 15 && ((q('meta[name=\"description\"]') || {}).content || \"\").length >= 50 && q('meta[property=\"og:title\"]'), \"Metadata: a descriptive title (15+ chars), a meta description (50+ chars) and og:title.\");\nconst first = document.body.firstElementChild;\nassert(first && first.matches('a[href=\"#main\"]'), \"Put a skip link (href=\\\"#main\\\") first in body.\");\nassert(q(\"header nav[aria-label]\") && q(\"main#main\") && $$(\"h1\").length === 1 && q(\"main h1\") && $$(\"main section h2\").length >= 2 && q(\"footer\"), \"Structure: header with a labelled nav, main#main with one h1, sections with h2s, and a footer.\");\nassert($$(\"img\").every((i) => i.hasAttribute(\"alt\")) && $$(\"img\").some((i) => i.alt.length > 5), \"Give every image alt text.\");\nconst inp = q(\"form input:not([type=hidden])\");\nassert(inp && inp.labels && inp.labels.length && inp.labels[0].textContent.trim(), \"Put the sign-up input in a form with a <label>.\");\nconst R = rules();\nassert(R.some((r) => /:focus-visible/.test(r.sel)), \"Add :focus-visible styles.\");\nconst L = (c) => { const v = c.match(/[\\d.]+/g).slice(0, 3).map((x) => { x = x / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };\nlet bg = getComputedStyle(document.body).backgroundColor; if (/rgba\\(0, 0, 0, 0\\)|transparent/.test(bg)) bg = getComputedStyle(document.documentElement).backgroundColor; if (/rgba\\(0, 0, 0, 0\\)|transparent/.test(bg)) bg = \"rgb(255, 255, 255)\";\nconst a = L(getComputedStyle(document.body).color), b = L(bg), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);\nassert(ratio >= 4.5, \"Body text contrast is \" + ratio.toFixed(2) + \":1; it needs at least 4.5:1.\");\nconst vars = [...getComputedStyle(document.documentElement)].filter((p) => p.startsWith(\"--\"));\nassert(vars.length >= 4 && R.filter((r) => /var\\(--/.test(r.text)).length >= 3, \"Define at least four custom properties on :root and use them with var().\");\nassert(R.some((r) => /auto-fit\\s*,\\s*minmax\\(/.test(r.text)) && css(\".features\", \"display\") === \"grid\", \"Make .features a grid with repeat(auto-fit, minmax(...)).\");\nassert(css(\"header\", \"display\") === \"flex\", \"Lay out the header with Flexbox.\");\nassert(R.some((r) => /min-width|width\\s*>=/.test(r.media)), \"Add a min-width media query.\");\nassert(R.some((r) => /h1/.test(r.sel) && /clamp\\(/.test(r.text)), \"Give the h1 a fluid clamp() font-size.\");\nassert(R.some((r) => /prefers-color-scheme:\\s*dark/.test(r.media)), \"Add a prefers-color-scheme: dark query.\");\nassert(R.some((r) => /prefers-reduced-motion/.test(r.media)), \"Add a prefers-reduced-motion query.\");\nconst over = await at(320, () => document.documentElement.scrollWidth <= innerWidth);\nassert(over, \"At 320px wide the page must not scroll horizontally.\");",
"h": "Start from the structure (skip link, header/nav, main, sections, footer), then tokens on :root, then layout, then media queries. Read each failing message: it names exactly what's missing.",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Recomp: workouts, meals and progress in one app</title>\n<meta name=\"description\" content=\"Recomp plans your training, logs your meals and shows the trends that matter, on iPhone, iPad and Mac.\">\n<meta property=\"og:title\" content=\"Recomp: train smarter, eat better\">\n<style>\n  :root { --bg: #ffffff; --text: #1d1d1b; --muted: #595959; --primary: #1f6f5c; --surface: #f4f1ea; --space: 16px; --radius: 14px; color-scheme: light dark; }\n  @media (prefers-color-scheme: dark) { :root { --bg: #121212; --text: #f2f2f2; --muted: #b8b8b8; --primary: #5fc4a8; --surface: #1e1e1e; } }\n  * { box-sizing: border-box; }\n  body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; background: var(--bg); color: var(--text); }\n  img { max-width: 100%; height: auto; display: block; }\n  .skip { position: absolute; left: 8px; top: -100px; background: var(--text); color: var(--bg); padding: 8px 12px; border-radius: 8px; }\n  .skip:focus { top: 8px; }\n  :focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }\n  .container { width: min(100% - 32px, 1100px); margin-inline: auto; }\n  header { display: flex; align-items: center; justify-content: space-between; gap: var(--space); padding-block: var(--space); flex-wrap: wrap; }\n  header nav { display: flex; gap: var(--space); }\n  header a { color: inherit; }\n  h1 { font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem); line-height: 1.15; text-wrap: balance; }\n  .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: var(--space); }\n  .features article { background: var(--surface); padding: var(--space); border-radius: var(--radius); }\n  .hero-img { border-radius: var(--radius); aspect-ratio: 16 / 9; object-fit: cover; width: 100%; }\n  form { display: flex; flex-wrap: wrap; gap: 8px; align-items: end; }\n  input { font: inherit; font-size: 16px; padding: 10px 12px; border: 1px solid #888; border-radius: 10px; }\n  button { font: inherit; background: var(--primary); color: var(--bg); border: 0; padding: 10px 18px; border-radius: 999px; transition: transform 0.2s; }\n  @media (hover: hover) { button:hover { transform: translateY(-2px); } }\n  @media (min-width: 800px) { .hero { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: center; } }\n  @media (prefers-reduced-motion: reduce) { button { transition: none; } }\n  footer { padding-block: 32px; color: var(--muted); }\n</style>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">Skip to main content</a>\n<div class=\"container\">\n  <header>\n    <strong>Recomp</strong>\n    <nav aria-label=\"Primary\"><a href=\"#features\">Features</a><a href=\"#join\">Join</a></nav>\n  </header>\n  <main id=\"main\">\n    <section class=\"hero\">\n      <div>\n        <h1>Train smarter. Eat better.</h1>\n        <p>Workouts, meals and progress in one place, on every device you own.</p>\n      </div>\n      <img class=\"hero-img\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect width='800' height='450' fill='%231f6f5c'/%3E%3C/svg%3E\" alt=\"Recomp's progress dashboard showing a weekly weight trend\" width=\"800\" height=\"450\">\n    </section>\n    <section id=\"features\">\n      <h2>Everything in one app</h2>\n      <div class=\"features\">\n        <article><h3>Plan</h3><p>Programs that progress with you.</p></article>\n        <article><h3>Log</h3><p>Sets, reps and meals in seconds.</p></article>\n        <article><h3>Improve</h3><p>Trends that show what's working.</p></article>\n      </div>\n    </section>\n    <section id=\"join\">\n      <h2>Join the beta</h2>\n      <form>\n        <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n        <button>Join</button>\n      </form>\n    </section>\n  </main>\n  <footer><small>© 2026 Recomp</small></footer>\n</div>\n</body>\n</html>",
"deeper": "<p>You've now built what a junior front-end developer is expected to build: semantic, accessible, responsive, themeable, performant pages. To publish it, drag the folder onto Netlify Drop (app.netlify.com/drop) for a free URL, then run Lighthouse and aim for 90+ in every category.</p>\n<p>Portfolio idea: rebuild a page you use every day (a gym's schedule, a restaurant menu, a course site) accessibly and responsively, and write a short case study of the decisions you made. Employers value the reasoning as much as the result.</p>\n<p>Where to go next: the JavaScript course (DOM, events, fetch) to make pages interactive, then a framework (React or Svelte), or TypeScript for larger apps.</p>",
"terms": [
[
"code review",
"Peers checking code for quality before it ships."
],
[
"Lighthouse",
"An automated audit for performance, accessibility, SEO and best practices."
],
[
"portfolio",
"Projects that demonstrate your skills to employers."
]
],
"mistakes": [
"Skipping semantic structure because it \"looks the same\".",
"Testing only on your own device and settings.",
"Hard-coded values instead of tokens."
],
"recap": [
"Semantic, accessible structure.",
"Tokens, Grid/Flexbox, responsive and fluid.",
"Dark mode and reduced motion.",
"Verify with real devices and audits."
],
"mac": "<p>Put your site in a folder, open it with VS Code, and use the Live Server extension to preview it. Open the same URL on your iPhone (same Wi-Fi, use your Mac's IP address) and in Safari's Responsive Design Mode. When it passes here, deploy it with Netlify Drop and share the link.</p>",
"qs": [
{
"q": "Which element should the skip link target?",
"w": "Skip straight to the content.",
"o": [
"main",
"header",
"footer"
],
"a": 0
},
{
"q": "How many h1 elements should the page have?",
"w": "One main heading.",
"a": [
"1",
"one"
]
},
{
"q": "Which query provides dark mode automatically?",
"w": "Follows the system.",
"a": [
"prefers-color-scheme",
"@media (prefers-color-scheme: dark)"
]
},
{
"q": "Which grid value makes the features responsive without breakpoints?",
"w": "Intrinsic.",
"o": [
"repeat(auto-fit, minmax(220px, 1fr))",
"repeat(3, 220px)",
"1fr"
],
"a": 0
},
{
"q": "What's the narrowest width the page must work at?",
"w": "WCAG reflow.",
"a": [
"320",
"320px"
]
},
{
"q": "Which free tool audits performance, accessibility and SEO?",
"w": "Built into Chrome DevTools.",
"a": "Lighthouse"
}
]
}
],
"predict": [
{
"c": "<style>.card { padding: 4px; &.big { padding: 20px; } }</style><div class=\"card big\">x</div>",
"o": [
"20",
"4"
],
"a": "20",
"why": "&.big = .card.big.",
"v": "String(px(\".card\", \"padding-top\"))"
},
{
"c": "<style>p { width: 100px; width: banana; }</style><p>x</p>",
"o": [
"100",
"0"
],
"a": "100",
"why": "The invalid declaration is dropped; the first stays.",
"v": "String(Math.round(rect(\"p\").width))"
},
{
"c": "<style>@supports not (display: grid) { p { color: red; } }</style><p>x</p>",
"o": [
"not red",
"red"
],
"a": "not red",
"why": "Grid is supported, so \"not\" fails.",
"v": "color(\"p\") === \"red\" ? \"red\" : \"not red\""
},
{
"c": "<a href=\"#\">Read the protein guide</a> <a href=\"#\">Click here</a>",
"o": [
"1",
"2"
],
"a": "1",
"why": "Only one link is descriptive.",
"v": "$$(\"a\").filter((a) => a.textContent.split(\" \").length > 2).length"
},
{
"c": "<style>.nav { color: navy; & a { color: inherit; } }</style><nav class=\"nav\"><a href=\"#\">x</a></nav>",
"o": [
"navy",
"blue"
],
"a": "navy",
"why": "Nested inherit.",
"v": "color(\"a\")"
},
{
"c": "<img src=\"a.jpg\" alt=\"\" loading=\"lazy\" width=\"400\" height=\"300\">",
"o": [
"400",
"0"
],
"a": "400",
"why": "The attributes size it before loading.",
"v": "String($(\"img\").width)"
},
{
"c": "<style>p { margin: 10; }</style><p>x</p>",
"o": [
"16px",
"10px"
],
"a": "16px",
"why": "Invalid; the default 1em margin stays.",
"v": "css(\"p\", \"margin-top\")"
},
{
"c": "<style>.a { color: red; } .a--on { color: green; }</style><p class=\"a a--on\">x</p>",
"o": [
"green",
"red"
],
"a": "green",
"why": "Same specificity; the later rule wins.",
"v": "color(\"p\")"
},
{
"c": "<header></header><nav></nav><main></main><footer></footer>",
"o": [
"4",
"1"
],
"a": "4",
"why": "Four landmarks.",
"v": "String($$(\"header, nav, main, footer\").length)"
},
{
"c": "<style>:root { --x: 5px; } p { padding: calc(var(--x) * 2 + 2px); }</style><p>y</p>",
"o": [
"12",
"10"
],
"a": "12",
"why": "5 × 2 + 2.",
"v": "String(px(\"p\", \"padding-top\"))"
}
],
"bugs": [
{
"c": "<style>\n  .skip { position: absolute; top: -100px; }\n</style>\n<header><a href=\"/\">Home</a></header>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<main id=\"main\">Content</main>",
"o": "The skip link must be the first element in body, and visible on :focus (top: 8px).",
"tip": "",
"fix": "<style>\n  .skip { position: absolute; top: -100px; }\n  .skip:focus { top: 8px; }\n</style>\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><a href=\"/\">Home</a></header>\n<main id=\"main\">Content</main>",
"v": "document.body.firstElementChild.matches(\".skip\") && rules().some((r) => /\\.skip:focus/.test(r.sel))"
},
{
"c": "<style>\n  .card { padding: 16; }\n</style>\n<div class=\"card\">x</div>",
"o": "The padding should be 16px (lengths need units).",
"tip": "",
"fix": "<style>\n  .card { padding: 16px; }\n</style>\n<div class=\"card\">x</div>",
"v": "css(\".card\", \"padding-top\") === \"16px\""
},
{
"c": "<style>\n  .card { padding: 8px; &__title { font-weight: bold; } }\n</style>\n<div class=\"card\"><h3 class=\"card__title\">x</h3></div>",
"o": "Native nesting can't build class names: write .card__title as its own rule with font-weight bold.",
"tip": "",
"fix": "<style>\n  .card { padding: 8px; }\n  .card__title { font-weight: bold; }\n</style>\n<div class=\"card\"><h3 class=\"card__title\">x</h3></div>",
"v": "css(\".card__title\", \"font-weight\") === \"700\" && rules().some((r) => r.sel === \".card__title\")"
},
{
"c": "<style>\n  .muted { color: #bbb; }\n</style>\n<p class=\"muted\">Prices include tax.</p>",
"o": "The muted text fails contrast on white: use a darker gray like #595959 (at least 4.5:1).",
"tip": "",
"fix": "<style>\n  .muted { color: #595959; }\n</style>\n<p class=\"muted\">Prices include tax.</p>",
"v": "(function () { const v = css(\".muted\", \"color\").match(/\\d+/g).slice(0, 3).map((x) => { x = x / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); const l = 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; return 1.05 / (l + 0.05) >= 4.5; })()"
},
{
"c": "<img class=\"hero\" src=\"hero.jpg\" alt=\"Runner at sunrise\" width=\"1600\" height=\"900\" loading=\"lazy\">",
"o": "The hero is the LCP image: don't lazy-load it; give it fetchpriority=\"high\".",
"tip": "",
"fix": "<img class=\"hero\" src=\"hero.jpg\" alt=\"Runner at sunrise\" width=\"1600\" height=\"900\" fetchpriority=\"high\">",
"v": "!$(\".hero\").hasAttribute(\"loading\") && $(\".hero\").getAttribute(\"fetchpriority\") === \"high\""
},
{
"c": "<head>\n<meta property=\"og:image\" content=\"/og/plans.png\">\n</head>",
"o": "Link previews need an absolute URL: use https://recomp.app/og/plans.png.",
"tip": "",
"fix": "<head>\n<meta property=\"og:image\" content=\"https://recomp.app/og/plans.png\">\n</head>",
"v": "/^https:\\/\\//.test($('meta[property=\"og:image\"]').getAttribute(\"content\"))"
},
{
"c": "<style>\n  #sidebar .menu li a.active { color: teal; }\n  .active { color: tomato; }\n</style>\n<div id=\"sidebar\"><ul class=\"menu\"><li><a class=\"active\" href=\"#\">Home</a></li></ul></div>",
"o": "The .active link should be tomato: flatten the first selector to a single BEM-style class (.menu__link--active) and use it in the HTML, so the simple .active rule can win.",
"tip": "",
"fix": "<style>\n  .menu__link--active { color: teal; }\n  .active { color: tomato; }\n</style>\n<div id=\"sidebar\"><ul class=\"menu\"><li><a class=\"menu__link--active active\" href=\"#\">Home</a></li></ul></div>",
"v": "color(\"a\") === \"tomato\""
},
{
"c": "<style>\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); }\n</style>\n<div class=\"grid\"><div>a</div><div>b</div></div>",
"o": "At 320px wide the 400px minimum overflows: use minmax(min(400px, 100%), 1fr).",
"tip": "",
"fix": "<style>\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr)); }\n</style>\n<div class=\"grid\"><div>a</div><div>b</div></div>",
"v": "await at(320, () => document.documentElement.scrollWidth <= innerWidth)"
}
]
});
