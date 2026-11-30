/* generated from course-src/htmlcss/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "CSS foundations",
"blurb": "How CSS attaches styles to HTML: rules, selectors, colours, units, text and fonts, the box model, display types, sizing, borders, backgrounds and a styled profile card.",
"lessons": [
{
"t": "What CSS is and how to add it",
"m": 14,
"b": "<p><strong>CSS</strong> (Cascading Style Sheets) controls how HTML looks: colour, type, spacing, layout, animation. A CSS <strong>rule</strong> has a <strong>selector</strong> (which elements) and <strong>declarations</strong> (property: value pairs):</p>\n<pre><code>h1 {\n  color: tomato;\n  font-size: 40px;\n}</code></pre>\n<p>Three ways to add CSS:</p>\n<ul><li><strong>External stylesheet</strong> (best for real sites): <code>&lt;link rel=\"stylesheet\" href=\"styles.css\"&gt;</code> in the head. One file styles every page, and browsers cache it.</li><li><strong>A <code>&lt;style&gt;</code> element</strong> in the head: handy for single pages and for these lessons.</li><li><strong>Inline</strong> <code>style=\"color: red\"</code> on an element: hard to maintain and overrides almost everything; avoid except for one-offs.</li></ul>\n<p>Each declaration ends with a semicolon. If the browser doesn't understand a property or value, it silently ignores that declaration and keeps going, so a typo just means \"nothing happens\". DevTools shows ignored declarations crossed out.</p>",
"ex": "<style>\n  h1 { color: tomato; font-size: 40px; }\n  p { color: slategray; }\n  .note { colr: red; background: lightyellow; }\n</style>\n<h1>Styled with CSS</h1>\n<p>This paragraph is slate gray.</p>\n<p class=\"note\">The typo \"colr\" is ignored, but the background still applies.</p>\n<p style=\"color: dodgerblue\">Inline styles work, but avoid them.</p>",
"task": "<p>Add a <code>style</code> element so that the <code>h1</code> is <code>teal</code> and <code>32px</code> in size, and every paragraph is <code>gray</code>. Don't use inline styles.</p>",
"st": "<h1>Meal Prep Sunday</h1>\n<p>Chicken, rice and roasted vegetables for five days.</p>\n<p>Total time: 90 minutes.</p>",
"ck": "assert(color(\"h1\") === \"teal\", \"Make the h1 teal. It's \" + color(\"h1\"));\nassert(px(\"h1\", \"font-size\") === 32, \"Make the h1 32px.\");\nassert($$(\"p\").every((p) => getComputedStyle(p).color === \"rgb(128, 128, 128)\"), \"Make every paragraph gray.\");\nassert(!$(\"[style]\"), \"Use a style element, not inline style attributes.\");",
"h": "<style> h1 { color: teal; font-size: 32px; } p { color: gray; } </style>",
"s": "<style>\n  h1 { color: teal; font-size: 32px; }\n  p { color: gray; }\n</style>\n<h1>Meal Prep Sunday</h1>\n<p>Chicken, rice and roasted vegetables for five days.</p>\n<p>Total time: 90 minutes.</p>",
"deeper": "<p>Håkon Wium Lie proposed CSS in 1994; before it, styling meant <code>&lt;font color&gt;</code> tags mixed into content. CSS separated content from presentation, the idea behind the famous CSS Zen Garden (2003), where one HTML file was restyled into hundreds of completely different designs.</p>\n<p>CSS is now huge and evolves yearly (\"Baseline\" on MDN marks features available in all major browsers). This course teaches modern CSS: Flexbox, Grid, custom properties, container queries and nesting, not decade-old workarounds.</p>\n<p>The forgiving error handling is deliberate: a site written today must keep working in browsers that don't know next year's properties, and vice versa.</p>",
"terms": [
[
"CSS",
"Cascading Style Sheets: the language of presentation."
],
[
"rule",
"A selector plus a block of declarations."
],
[
"selector",
"Which elements a rule applies to."
],
[
"declaration",
"A property: value pair."
],
[
"stylesheet",
"A file or style element containing CSS rules."
]
],
"mistakes": [
"Forgetting semicolons between declarations.",
"Typos in property names (silently ignored).",
"Styling with inline style attributes everywhere."
],
"recap": [
"selector { property: value; }",
"External stylesheets for sites; style elements for single pages.",
"Avoid inline styles.",
"Unknown declarations are ignored, not errors."
],
"qs": [
{
"q": "What colour is the heading?",
"w": "The rule applies to every h2.",
"v": "color(\"h2\")",
"c": "<style>h2 { color: purple; }</style><h2>Hi</h2>",
"a": "purple"
},
{
"q": "What font size is the paragraph, in pixels?",
"w": "Computed style reports 20px.",
"v": "String(px(\"p\", \"font-size\"))",
"c": "<style>p { font-size: 20px; }</style><p>Text</p>",
"a": "20"
},
{
"q": "What colour is the paragraph?",
"w": "CSS uses American spelling: color.",
"v": "color(\"p\") === \"black\" ? \"black (the default; the misspelled property is ignored)\" : color(\"p\")",
"c": "<style>p { colour: red; }</style><p>Hi</p>",
"o": [
"black (the default; the misspelled property is ignored)",
"red",
"an error message"
],
"a": 0
},
{
"q": "Which way of adding CSS is best for a multi-page site?",
"w": "One file, cached, styles every page.",
"o": [
"An external stylesheet linked in the head",
"Inline style attributes",
"A style element on every page"
],
"a": 0
},
{
"q": "What separates declarations inside a rule?",
"w": "property: value;",
"a": [
";",
"semicolon",
"a semicolon"
]
},
{
"q": "What does CSS stand for?",
"w": "\"Cascading\" is the subject of Level 3.",
"a": "Cascading Style Sheets"
}
]
},
{
"t": "Selectors: type, class and id",
"m": 14,
"b": "<p>Selectors choose which elements a rule styles:</p>\n<ul><li><strong>Type</strong>: <code>p</code>, <code>h1</code>, <code>li</code>: every element of that type.</li><li><strong>Class</strong>: <code>.card</code>: every element with <code>class=\"card\"</code>. The workhorse of CSS: reusable and flexible.</li><li><strong>Id</strong>: <code>#main-title</code>: the one element with that id. Very specific (hard to override), so prefer classes for styling.</li><li><strong>Universal</strong>: <code>*</code>: every element.</li><li><strong>Attribute</strong>: <code>[type=\"email\"]</code>, <code>a[href^=\"https\"]</code> (Level 3).</li></ul>\n<p>Combine them: <code>p.lead</code> means paragraphs that have the class lead (no space). <code>.card.featured</code> means elements with both classes. Group several selectors with commas to share declarations: <code>h1, h2, h3 { font-family: Georgia, serif; }</code>.</p>\n<p>Name classes for what things <em>are</em> (<code>.price</code>, <code>.warning</code>), not how they look (<code>.red-text</code>), so a redesign doesn't make your names lie.</p>",
"ex": "<style>\n  p { color: black; }\n  .price { color: green; font-weight: bold; }\n  .sale { color: red; }\n  p.lead { font-size: 20px; }\n  .card.featured { background: lightyellow; }\n  h2, h3 { font-family: Georgia, serif; }\n</style>\n<h2>Trail mix</h2>\n<p class=\"lead\">Nuts, seeds and dark chocolate.</p>\n<p class=\"price\">$6.00</p>\n<p class=\"price sale\">$4.50 today</p>\n<div class=\"card featured\"><h3>Featured</h3></div>",
"task": "<p>Style the menu: items with class <code>dish</code> should be <code>navy</code>; prices (class <code>price</code>) <code>green</code> and bold (font-weight 700); and the element with id <code>special</code> should have a <code>yellow</code> background. Make the two headings (<code>h1</code> and <code>h2</code>) both <code>tomato</code> using one grouped rule.</p>",
"st": "<h1>Menu</h1>\n<h2>Bowls</h2>\n<p class=\"dish\">Teriyaki chicken bowl <span class=\"price\">$11</span></p>\n<p class=\"dish\" id=\"special\">Salmon poke bowl <span class=\"price\">$14</span></p>",
"ck": "assert($$(\".dish\").every((d) => named(getComputedStyle(d).color) === \"navy\" || getComputedStyle(d).color === \"rgb(0, 0, 128)\"), \"Make .dish navy.\");\nassert($$(\".price\").every((p) => getComputedStyle(p).color === \"rgb(0, 128, 0)\" && getComputedStyle(p).fontWeight === \"700\"), \"Make .price green and bold.\");\nassert(color(\"#special\", \"background-color\") === \"yellow\", \"Give #special a yellow background.\");\nassert(color(\"h1\") === \"tomato\" && color(\"h2\") === \"tomato\", \"Make h1 and h2 tomato.\");\nassert(rules().some((r) => /^h1,\\s*h2$|^h2,\\s*h1$/.test(r.sel)), \"Use one grouped rule: h1, h2 { ... }\");",
"h": ".dish { color: navy; } .price { color: green; font-weight: bold; } #special { background: yellow; } h1, h2 { color: tomato; }",
"s": "<style>\n  .dish { color: navy; }\n  .price { color: green; font-weight: bold; }\n  #special { background: yellow; }\n  h1, h2 { color: tomato; }\n</style>\n<h1>Menu</h1>\n<h2>Bowls</h2>\n<p class=\"dish\">Teriyaki chicken bowl <span class=\"price\">$11</span></p>\n<p class=\"dish\" id=\"special\">Salmon poke bowl <span class=\"price\">$14</span></p>",
"deeper": "<p>A space in a selector means something different: <code>.card p</code> is a descendant combinator (\"p inside .card\"), while <code>.card.p</code> or <code>p.card</code> describe one element. The next lesson covers combinators.</p>\n<p>Class names are case-sensitive in HTML documents' CSS: <code>.Card</code> doesn't match <code>class=\"card\"</code>. Most teams use lowercase with hyphens (<code>.price-tag</code>) or a naming method like BEM (<code>.card__title--large</code>, Level 7).</p>\n<p>Ids make poor styling hooks because of their high specificity (Level 3) and single use, but they remain essential for fragment links, label associations and ARIA references.</p>",
"terms": [
[
"type selector",
"Selects elements by tag name."
],
[
"class selector",
".name: elements with that class."
],
[
"id selector",
"#name: the element with that id."
],
[
"selector list",
"Several selectors separated by commas sharing one rule."
],
[
"compound selector",
"Several conditions on one element, like p.lead."
]
],
"mistakes": [
"Adding a space in p.lead (that means something else).",
"Styling with ids instead of classes.",
"Naming classes after appearance (.blue-box)."
],
"recap": [
"p (type), .class, #id, * (universal).",
"p.lead = p with class lead; .a.b = both classes.",
"Commas group selectors.",
"Prefer classes; name them by meaning."
],
"qs": [
{
"q": "How many elements does .price select?",
"w": "Both elements with the class price.",
"v": "$$(\".price\").length",
"c": "<p class=\"price\">1</p><span class=\"price sale\">2</span><p class=\"cost\">3</p>",
"a": "2"
},
{
"q": "How many elements does p.lead select?",
"w": "Only paragraphs with the class.",
"v": "$$(\"p.lead\").length",
"c": "<p class=\"lead\">a</p><div class=\"lead\">b</div><p>c</p>",
"a": "1"
},
{
"q": "What colour is the span?",
"w": "One of its classes matches.",
"v": "color(\"span\")",
"c": "<style>.warn { color: red; }</style><span class=\"note warn\">!</span>",
"a": "red"
},
{
"q": "Which selector matches the element with id=\"hero\"?",
"w": "# for ids, . for classes.",
"o": [
"#hero",
".hero",
"hero"
],
"a": 0
},
{
"q": "Which is the better class name for a price label?",
"w": "Name things by what they are.",
"o": [
".price",
".green-bold",
".p1"
],
"a": 0
},
{
"q": "What does * select?",
"w": "The universal selector.",
"o": [
"Every element",
"Nothing",
"Only the body"
],
"a": 0
}
]
},
{
"t": "Combinators and grouping",
"m": 12,
"b": "<p>Combinators select elements by their relationship to others:</p>\n<ul><li><strong>Descendant</strong> (space): <code>nav a</code>: any <code>a</code> anywhere inside a <code>nav</code>.</li><li><strong>Child</strong> (<code>&gt;</code>): <code>ul &gt; li</code>: only direct children.</li><li><strong>Next sibling</strong> (<code>+</code>): <code>h2 + p</code>: the paragraph immediately after an h2.</li><li><strong>Subsequent siblings</strong> (<code>~</code>): <code>h2 ~ p</code>: all paragraphs after an h2 with the same parent.</li></ul>\n<p>Read selectors right to left: <code>.card &gt; h3</code> means \"h3s whose parent is a .card\". Keep selectors short (two or three parts). Long chains like <code>body main section .card div p span</code> are fragile and hard to override.</p>",
"ex": "<style>\n  nav a { color: white; background: slategray; padding: 2px 6px; }\n  ul.top > li { font-weight: bold; }\n  h2 + p { font-style: italic; }\n  h2 ~ p { color: teal; }\n</style>\n<nav><a href=\"#\">Home</a> <a href=\"#\">Plans</a></nav>\n<ul class=\"top\"><li>Bold (direct child)<ul><li>Not bold? It inherits bold from its parent li, a subtlety!</li></ul></li></ul>\n<h2>Intro</h2>\n<p>Italic and teal: right after the h2.</p>\n<p>Teal only: a later sibling.</p>",
"task": "<p>Using combinators only (no new classes in the HTML): make links inside the footer <code>gray</code>; make the paragraph directly after each <code>h2</code> have a font size of <code>18px</code>; and give the direct <code>li</code> children of the list with class <code>steps</code> a <code>green</code> colour, without affecting the nested list's items.</p>",
"st": "<h2>How it works</h2>\n<p>Three simple steps.</p>\n<p>No equipment needed.</p>\n<ol class=\"steps\">\n  <li>Warm up<ul><li>Jumping jacks</li></ul></li>\n  <li>Train</li>\n</ol>\n<footer><a href=\"#\">Privacy</a> <a href=\"#\">Terms</a></footer>",
"ck": "assert($$(\"footer a\").every((a) => getComputedStyle(a).color === \"rgb(128, 128, 128)\"), \"Make footer links gray (footer a).\");\nconst ps = $$(\"p\");\nassert(px(\"h2 + p\", \"font-size\") === 18 && parseFloat(getComputedStyle(ps[1]).fontSize) !== 18, \"Make only the paragraph right after the h2 18px (h2 + p).\");\nassert($$(\".steps > li\").every((li) => getComputedStyle(li).color === \"rgb(0, 128, 0)\"), \"Make the direct li children of .steps green.\");\nassert(rules().some((r) => /\\.steps\\s*>\\s*li/.test(r.sel)), \"Use the child combinator: .steps > li\");",
"h": "footer a { color: gray; } h2 + p { font-size: 18px; } .steps > li { color: green; }",
"s": "<style>\n  footer a { color: gray; }\n  h2 + p { font-size: 18px; }\n  .steps > li { color: green; }\n</style>\n<h2>How it works</h2>\n<p>Three simple steps.</p>\n<p>No equipment needed.</p>\n<ol class=\"steps\">\n  <li>Warm up<ul><li>Jumping jacks</li></ul></li>\n  <li>Train</li>\n</ol>\n<footer><a href=\"#\">Privacy</a> <a href=\"#\">Terms</a></footer>",
"deeper": "<p>Notice the nested \"Jumping jacks\" item still turns green: <code>.steps &gt; li</code> doesn't select it, but <code>color</code> is <strong>inherited</strong>, so the nested li takes its parent li's colour. Inheritance (Level 3) explains many \"why is this styled?\" moments. The check only requires the direct children to be green.</p>\n<p>Browsers match selectors right to left for speed: for <code>nav a</code>, they look at each <code>a</code> and walk up to find a <code>nav</code>. That's why a very broad rightmost part (<code>nav *</code>) is the costly part.</p>\n<p>The <code>:has()</code> pseudo-class (Level 3) finally allows selecting a <em>parent</em> based on its children: <code>.card:has(img)</code>.</p>",
"terms": [
[
"descendant combinator",
"A space: matches elements anywhere inside another."
],
[
"child combinator",
">: matches direct children only."
],
[
"next-sibling combinator",
"+: the element immediately after another."
],
[
"subsequent-sibling combinator",
"~: any later sibling."
]
],
"mistakes": [
"Very long selector chains.",
"Expecting > to also skip inheritance.",
"Confusing p.lead (one element) with p .lead (a descendant)."
],
"recap": [
"space = descendant, > = child, + = next sibling, ~ = later siblings.",
"Read selectors right to left.",
"Keep selectors short.",
"Inheritance can still affect unselected elements."
],
"qs": [
{
"q": "How many links does nav a select?",
"w": "Any depth inside nav.",
"v": "$$(\"nav a\").length",
"c": "<nav><a href=\"#\">1</a><div><a href=\"#\">2</a></div></nav><a href=\"#\">3</a>",
"a": "2"
},
{
"q": "How many links does nav > a select?",
"w": "Only direct children.",
"v": "$$(\"nav > a\").length",
"c": "<nav><a href=\"#\">1</a><div><a href=\"#\">2</a></div></nav>",
"a": "1"
},
{
"q": "How many paragraphs does h2 + p select?",
"w": "Only the immediately following one.",
"v": "$$(\"h2 + p\").length",
"c": "<h2>A</h2><p>1</p><p>2</p>",
"a": "1"
},
{
"q": "How many paragraphs does h2 ~ p select?",
"w": "Later siblings only.",
"v": "$$(\"h2 ~ p\").length",
"c": "<p>0</p><h2>A</h2><p>1</p><p>2</p>",
"a": "2"
},
{
"q": "Which combinator selects direct children only?",
"w": "ul > li.",
"o": [
">",
"~",
"(a space)"
],
"a": 0
},
{
"q": "In which direction do browsers match selectors?",
"w": "From the key (rightmost) part outward.",
"o": [
"Right to left",
"Left to right"
],
"a": 0
}
]
},
{
"t": "Colours",
"m": 12,
"b": "<p>CSS accepts colours in several notations:</p>\n<ul><li><strong>Named</strong>: <code>tomato</code>, <code>teal</code>, <code>rebeccapurple</code> (about 150 names).</li><li><strong>Hex</strong>: <code>#e34c26</code> (red, green, blue in hexadecimal, 00–ff each); short form <code>#f60</code>; with alpha <code>#e34c2680</code>.</li><li><strong>RGB</strong>: <code>rgb(227 76 38)</code>, with transparency <code>rgb(227 76 38 / 50%)</code>.</li><li><strong>HSL</strong>: <code>hsl(12 77% 52%)</code>: hue (0–360° around the colour wheel), saturation, lightness. Much easier to reason about: change lightness for a shade.</li><li><strong>OKLCH</strong>: <code>oklch(65% 0.18 35)</code>: perceptually uniform, so equal lightness values actually look equally light. The modern choice for design systems.</li></ul>\n<p>Properties that take colours: <code>color</code> (text), <code>background-color</code>, <code>border-color</code>, <code>outline-color</code> and more. <code>currentColor</code> means \"the current text colour\", useful for icons and borders. <code>opacity</code> fades a whole element including its children; prefer a transparent colour when only the background should fade.</p>",
"ex": "<style>\n  .a { background: #e34c26; color: white; }\n  .b { background: rgb(227 76 38 / 40%); }\n  .c { background: hsl(12 77% 52%); color: white; }\n  .d { background: hsl(12 77% 85%); }\n  .e { background: oklch(70% 0.15 160); }\n  .f { color: teal; border: 3px solid currentColor; }\n  div { padding: 8px; margin: 4px 0; }\n</style>\n<div class=\"a\">Hex #e34c26</div>\n<div class=\"b\">The same colour at 40% alpha</div>\n<div class=\"c\">HSL with 52% lightness</div>\n<div class=\"d\">Same hue, 85% lightness: a tint</div>\n<div class=\"e\">OKLCH green</div>\n<div class=\"f\">The border uses currentColor</div>",
"task": "<p>Create a colour palette: <code>.primary</code> with background <code>#1f6f5c</code> and white text; <code>.primary-light</code> with background <code>hsl(165 56% 88%)</code>; and <code>.overlay</code> with a black background at 50% transparency (<code>rgb(0 0 0 / 50%)</code>).</p>",
"st": "<div class=\"primary\">Primary</div>\n<div class=\"primary-light\">Primary light</div>\n<div class=\"overlay\">Overlay</div>",
"ck": "assert(css(\".primary\", \"background-color\") === \"rgb(31, 111, 92)\", \"Give .primary the background #1f6f5c.\");\nassert(color(\".primary\") === \"white\", \"Make .primary's text white.\");\nconst pl = css(\".primary-light\", \"background-color\");\nassert(pl !== \"rgba(0, 0, 0, 0)\" && /^rgb\\((20[0-9]|21[0-9]), (24[0-9]|25[0-5]), (23[0-9]|24[0-9])\\)$/.test(pl), \"Give .primary-light the background hsl(165 56% 88%). Got \" + pl);\nassert(css(\".overlay\", \"background-color\") === \"rgba(0, 0, 0, 0.5)\", \"Give .overlay the background rgb(0 0 0 / 50%).\");",
"h": ".primary { background: #1f6f5c; color: white; } .primary-light { background: hsl(165 56% 88%); } .overlay { background: rgb(0 0 0 / 50%); }",
"s": "<style>\n  .primary { background: #1f6f5c; color: white; }\n  .primary-light { background: hsl(165 56% 88%); }\n  .overlay { background: rgb(0 0 0 / 50%); }\n</style>\n<div class=\"primary\">Primary</div>\n<div class=\"primary-light\">Primary light</div>\n<div class=\"overlay\">Overlay</div>",
"deeper": "<p><strong>Contrast</strong> matters: WCAG AA requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text. Light gray text on white fails, and it's the most common accessibility failure on the web. Chrome DevTools shows the ratio when you click a colour swatch.</p>\n<p>Hex is just RGB written in base 16: <code>#1f6f5c</code> is red 0x1f (31), green 0x6f (111), blue 0x5c (92). Computed styles always report colours as <code>rgb()</code>, which is why DevTools and this course's checks show them that way.</p>\n<p>Modern CSS can mix and derive colours: <code>color-mix(in oklch, teal 60%, white)</code> and relative colour syntax <code>oklch(from var(--brand) calc(l + 0.2) c h)</code> create tints and shades from one brand colour.</p>",
"terms": [
[
"hex colour",
"#rrggbb in hexadecimal."
],
[
"rgb()",
"Red, green and blue channels, with optional alpha."
],
[
"hsl()",
"Hue, saturation and lightness."
],
[
"oklch()",
"A perceptually uniform colour space."
],
[
"contrast ratio",
"How distinguishable text is from its background."
],
[
"currentColor",
"A keyword for the element's text colour."
]
],
"mistakes": [
"Low-contrast text.",
"Using opacity when only the background should be transparent.",
"Picking colours without a system, so the palette drifts."
],
"recap": [
"Named, hex, rgb(), hsl(), oklch().",
"Alpha with / or 8-digit hex.",
"HSL/OKLCH make shades easy.",
"Check contrast: 4.5:1 for body text."
],
"qs": [
{
"q": "What rgb value is #ff0000?",
"w": "ff = 255.",
"v": "css(\"p\", \"color\")",
"c": "<style>p { color: #ff0000; }</style><p>x</p>",
"a": "rgb(255, 0, 0)"
},
{
"q": "What is the computed colour of the paragraph?",
"w": "#00f is short for #0000ff.",
"v": "color(\"p\")",
"c": "<style>p { color: #00f; }</style><p>x</p>",
"a": "blue"
},
{
"q": "What background does the div compute to?",
"w": "25% alpha.",
"v": "css(\"div\", \"background-color\")",
"c": "<style>div { background: rgb(0 0 0 / 25%); }</style><div>x</div>",
"a": "rgba(0, 0, 0, 0.25)"
},
{
"q": "In HSL, which value do you change to make a lighter tint of the same colour?",
"w": "Same hue, higher lightness.",
"o": [
"Lightness",
"Hue",
"Saturation"
],
"a": 0
},
{
"q": "What minimum contrast ratio does WCAG AA require for normal text?",
"w": "3:1 is for large text.",
"o": [
"4.5:1",
"3:1",
"7:1"
],
"a": 0
},
{
"q": "Which keyword means \"the current text colour\"?",
"w": "Handy for borders and SVG icons.",
"a": [
"currentColor",
"currentcolor"
]
}
]
},
{
"t": "Units and sizes",
"m": 14,
"b": "<p>Lengths in CSS come in two families:</p>\n<ul><li><strong>Absolute</strong>: <code>px</code> (a CSS pixel, about 1/96 inch on screen; on Retina displays it's several device pixels).</li><li><strong>Relative</strong>:<ul><li><code>rem</code>: relative to the root (html) font size, 16px by default. 1.5rem = 24px. The best unit for font sizes and spacing because it respects the user's browser font setting.</li><li><code>em</code>: relative to the element's own font size (for font-size, the parent's). Good for padding that should scale with text, but it compounds when nested.</li><li><code>%</code>: relative to the parent (width of the containing block for widths and padding).</li><li><code>vw</code>, <code>vh</code>: 1% of the viewport's width or height; <code>dvh</code> handles phones' collapsing address bars.</li><li><code>ch</code>: the width of the \"0\" character; <code>max-width: 65ch</code> gives a comfortable reading line.</li></ul></li></ul>\n<p>Unitless zero is fine (<code>margin: 0</code>); every other length needs a unit (<code>16</code> without px is invalid and ignored).</p>",
"ex": "<style>\n  html { font-size: 16px; }\n  .rem { font-size: 1.5rem; }\n  .parent { font-size: 20px; }\n  .em { font-size: 1.5em; padding: 0.5em; background: #eee; }\n  .half { width: 50%; background: lightblue; }\n  .measure { max-width: 30ch; background: lightyellow; }\n</style>\n<p class=\"rem\">1.5rem = 24px</p>\n<div class=\"parent\"><p class=\"em\">1.5em of a 20px parent = 30px</p></div>\n<div class=\"half\">Half the width of the page</div>\n<p class=\"measure\">This paragraph is at most 30 characters wide, a short measure for demonstration.</p>",
"task": "<p>Size things relative to the root: make the <code>h1</code> <code>2.5rem</code>, paragraphs <code>1.125rem</code>, the <code>.container</code> 80% wide with a maximum width of <code>60ch</code>, and give the <code>.btn</code> padding of <code>0.5em 1em</code> so it scales with its text.</p>",
"st": "<div class=\"container\">\n  <h1>Sleep and recovery</h1>\n  <p>Aim for 7–9 hours a night.</p>\n  <button class=\"btn\">Read more</button>\n</div>",
"ck": "assert(px(\"h1\", \"font-size\") === 40, \"Make the h1 2.5rem (40px).\");\nassert(px(\"p\", \"font-size\") === 18, \"Make paragraphs 1.125rem (18px).\");\nconst c = $(\".container\");\nassert(getComputedStyle(c).maxWidth.endsWith(\"px\") && rules().some((r) => r.sel === \".container\" && /max-width:\\s*60ch/.test(r.text) && /width:\\s*80%/.test(r.text)), \"Give .container width: 80% and max-width: 60ch.\");\nconst fs = px(\".btn\", \"font-size\");\nassert(Math.abs(px(\".btn\", \"padding-top\") - fs * 0.5) < 0.1 && Math.abs(px(\".btn\", \"padding-left\") - fs) < 0.1, \"Give .btn padding: 0.5em 1em.\");",
"h": "h1 { font-size: 2.5rem; } p { font-size: 1.125rem; } .container { width: 80%; max-width: 60ch; } .btn { padding: 0.5em 1em; }",
"s": "<style>\n  h1 { font-size: 2.5rem; }\n  p { font-size: 1.125rem; }\n  .container { width: 80%; max-width: 60ch; }\n  .btn { padding: 0.5em 1em; }\n</style>\n<div class=\"container\">\n  <h1>Sleep and recovery</h1>\n  <p>Aim for 7–9 hours a night.</p>\n  <button class=\"btn\">Read more</button>\n</div>",
"deeper": "<p>Why rem for fonts? People with low vision often raise their browser's default font size (Settings → Appearance in Safari and Chrome). Sizes in rem follow that choice; sizes in px ignore it. Zooming scales both, but respecting the font setting is kinder.</p>\n<p>The <code>em</code> compounding trap: a list with <code>font-size: 1.2em</code> nested three levels deep ends up 1.2³ = 1.73 times bigger. rem never compounds.</p>\n<p>Modern viewport units fix the iPhone \"100vh is taller than the screen\" problem: <code>svh</code> (small, with toolbars shown), <code>lvh</code> (large), <code>dvh</code> (dynamic, updating as toolbars move).</p>",
"terms": [
[
"px",
"A CSS pixel, an absolute unit."
],
[
"rem",
"Relative to the root font size (16px by default)."
],
[
"em",
"Relative to the element's font size."
],
[
"vw / vh",
"1% of the viewport width / height."
],
[
"ch",
"The width of the 0 character, for line lengths."
]
],
"mistakes": [
"Forgetting units (width: 300 is ignored).",
"Fonts in px that ignore the user's font setting.",
"Compounding em sizes in nested elements."
],
"recap": [
"rem for type and spacing; px for fine details.",
"% for proportions; vw/vh/dvh for the viewport.",
"ch for comfortable line lengths.",
"Every non-zero length needs a unit."
],
"qs": [
{
"q": "How many pixels is 2rem with the default root size?",
"w": "2 × 16.",
"v": "String(px(\"p\", \"font-size\"))",
"c": "<style>p { font-size: 2rem; }</style><p>x</p>",
"a": "32"
},
{
"q": "What is the paragraph's font size in pixels?",
"w": "1.5 × the parent's 20px.",
"v": "String(px(\"p\", \"font-size\"))",
"c": "<style>div { font-size: 20px; } p { font-size: 1.5em; }</style><div><p>x</p></div>",
"a": "30"
},
{
"q": "What happens to width: 300 (no unit)?",
"w": "Only zero may omit the unit.",
"o": [
"It's ignored as invalid",
"It becomes 300px",
"It becomes 300%"
],
"a": 0
},
{
"q": "Which unit respects the user's browser font-size setting?",
"w": "It's relative to the root font size.",
"o": [
"rem",
"px",
"vw"
],
"a": 0
},
{
"q": "Which unit is good for a readable line length?",
"w": "max-width: 65ch.",
"a": "ch"
},
{
"q": "What is the computed width of the inner div?",
"w": "25% of 400px.",
"v": "String(px(\".i\", \"width\"))",
"c": "<style>.o { width: 400px; } .i { width: 25%; }</style><div class=\"o\"><div class=\"i\">x</div></div>",
"a": "100"
}
]
},
{
"t": "Text and fonts",
"m": 14,
"b": "<p>Typography makes or breaks a design. The key properties:</p>\n<ul><li><code>font-family</code>: a list of fonts, falling back left to right, ending with a generic family: <code>font-family: \"Inter\", system-ui, sans-serif;</code>. <code>system-ui</code> uses the device's native font (San Francisco on Apple devices).</li><li><code>font-size</code>, <code>font-weight</code> (100–900; 400 normal, 700 bold), <code>font-style: italic</code>.</li><li><code>line-height</code>: space between lines. Unitless values like <code>1.5</code> scale with the font; 1.4–1.6 suits body text.</li><li><code>text-align</code> (left, center, right, justify), <code>text-transform: uppercase</code>, <code>letter-spacing</code>, <code>text-decoration</code> (underline, none).</li><li>The shorthand <code>font: 700 1.25rem/1.3 Georgia, serif</code> sets weight, size, line height and family at once.</li></ul>\n<p>Web fonts load from files with <code>@font-face</code> or services like Google Fonts. Each weight is a separate download, so use few (two families, a few weights).</p>",
"ex": "<style>\n  body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.5; }\n  h1 { font: 800 2rem/1.1 Georgia, \"Times New Roman\", serif; letter-spacing: -0.02em; }\n  .eyebrow { text-transform: uppercase; letter-spacing: 0.12em; font-size: 0.75rem; font-weight: 600; color: teal; }\n  .center { text-align: center; }\n  a { text-decoration: underline wavy tomato; }\n</style>\n<p class=\"eyebrow\">Nutrition</p>\n<h1>How much protein do you need?</h1>\n<p>Most research supports roughly 1.6–2.2 g per kg of body weight for people who lift. <a href=\"#\">Read the studies</a>.</p>\n<p class=\"center\">Centered text suits short captions.</p>",
"task": "<p>Style an article: the <code>body</code> uses <code>system-ui, sans-serif</code> with line height <code>1.6</code>; the <code>h1</code> uses <code>Georgia, serif</code> at weight <code>700</code>; the <code>.byline</code> is uppercase, <code>0.875rem</code> and has letter spacing <code>0.1em</code>; and links have no underline (<code>text-decoration: none</code>).</p>",
"st": "<h1>The science of sleep</h1>\n<p class=\"byline\">By Nigel · 5 min read</p>\n<p>Sleep is when muscles repair. <a href=\"#\">Learn more</a></p>",
"ck": "assert(/system-ui/.test(css(\"body\", \"font-family\")) && /sans-serif/.test(css(\"body\", \"font-family\")), \"Set body font-family to system-ui, sans-serif.\");\nassert(Math.abs(px(\"body\", \"line-height\") / px(\"body\", \"font-size\") - 1.6) < 0.01, \"Set body line-height to 1.6.\");\nassert(/^Georgia/.test(css(\"h1\", \"font-family\")) && css(\"h1\", \"font-weight\") === \"700\", \"Make the h1 Georgia, serif, weight 700.\");\nassert(css(\".byline\", \"text-transform\") === \"uppercase\" && px(\".byline\", \"font-size\") === 14, \"Make .byline uppercase and 0.875rem.\");\nassert(Math.abs(px(\".byline\", \"letter-spacing\") - 1.4) < 0.01, \"Give .byline letter-spacing: 0.1em.\");\nassert(/^none/.test(css(\"a\", \"text-decoration-line\")), \"Remove the underline from links.\");",
"h": "body { font-family: system-ui, sans-serif; line-height: 1.6; } h1 { font-family: Georgia, serif; font-weight: 700; } .byline { text-transform: uppercase; font-size: 0.875rem; letter-spacing: 0.1em; } a { text-decoration: none; }",
"s": "<style>\n  body { font-family: system-ui, sans-serif; line-height: 1.6; }\n  h1 { font-family: Georgia, serif; font-weight: 700; }\n  .byline { text-transform: uppercase; font-size: 0.875rem; letter-spacing: 0.1em; }\n  a { text-decoration: none; }\n</style>\n<h1>The science of sleep</h1>\n<p class=\"byline\">By Nigel · 5 min read</p>\n<p>Sleep is when muscles repair. <a href=\"#\">Learn more</a></p>",
"deeper": "<p>Removing link underlines is a design choice with an accessibility cost: links must still be distinguishable by more than colour alone (WCAG 1.4.1), for example with an underline on hover <em>and</em> sufficient contrast, or keep the underline in body text.</p>\n<p>Variable fonts contain every weight (and sometimes width or slant) in one file, controlled with <code>font-weight: 650</code> or <code>font-variation-settings</code>. They're often smaller than loading three static weights.</p>\n<p><code>font-display: swap</code> in @font-face shows fallback text immediately and swaps in the web font when it loads, avoiding invisible text. Matching fallback metrics (<code>size-adjust</code>) reduces the layout shift when the swap happens.</p>",
"terms": [
[
"font-family",
"An ordered list of fonts with a generic fallback."
],
[
"font-weight",
"Thickness from 100 to 900; 400 normal, 700 bold."
],
[
"line-height",
"The height of each line; unitless values scale."
],
[
"letter-spacing",
"Extra space between characters."
],
[
"web font",
"A font downloaded by the page with @font-face."
]
],
"mistakes": [
"No generic fallback at the end of font-family.",
"line-height with px units that don't scale with font size.",
"Too many fonts and weights, slowing the page."
],
"recap": [
"font-family with fallbacks; system-ui is fast and native.",
"size, weight, style, line-height (unitless ~1.5).",
"text-align, text-transform, letter-spacing, text-decoration.",
"Few web fonts, loaded with font-display: swap."
],
"qs": [
{
"q": "What is the paragraph's font weight?",
"w": "bold is 700.",
"v": "css(\"p\", \"font-weight\")",
"c": "<style>p { font-weight: bold; }</style><p>x</p>",
"a": "700"
},
{
"q": "What is the computed line height in pixels?",
"w": "1.5 × 20px.",
"v": "String(px(\"p\", \"line-height\"))",
"c": "<style>p { font-size: 20px; line-height: 1.5; }</style><p>x</p>",
"a": "30"
},
{
"q": "What does the text-transform compute to?",
"w": "The HTML text stays lowercase; CSS displays it uppercase.",
"v": "css(\"p\", \"text-transform\")",
"c": "<style>p { text-transform: uppercase; }</style><p>hello</p>",
"a": "uppercase"
},
{
"q": "Why end font-family with a generic family like sans-serif?",
"w": "The browser picks a matching default.",
"o": [
"So there's always a fallback if earlier fonts aren't available",
"It's required syntax",
"It makes text bold"
],
"a": 0
},
{
"q": "Which unitless line-height suits body text?",
"w": "1.4 to 1.6 is comfortable.",
"o": [
"1.5",
"0.8",
"3"
],
"a": 0
},
{
"q": "Which value uses the device's native interface font?",
"w": "San Francisco on Apple devices.",
"a": "system-ui"
}
]
},
{
"t": "The box model",
"m": 16,
"b": "<p>Every element is a rectangular <strong>box</strong> with four layers, from inside out:</p>\n<ol><li><strong>Content</strong>: the text or image, sized by <code>width</code> and <code>height</code>.</li><li><strong>Padding</strong>: space inside the border, around the content. The background extends under it.</li><li><strong>Border</strong>: a line around the padding.</li><li><strong>Margin</strong>: space outside the border, separating the box from others. Always transparent.</li></ol>\n<p>By default (<code>box-sizing: content-box</code>), <code>width</code> sets only the content width, so a 300px box with 20px padding and 5px border is actually 350px wide. Almost every modern site switches to <code>border-box</code>, where width includes padding and border:</p>\n<pre><code>*, *::before, *::after { box-sizing: border-box; }</code></pre>\n<p>Shorthands take 1–4 values clockwise from the top: <code>padding: 10px 20px</code> means 10px top/bottom, 20px left/right; <code>margin: 0 auto</code> centres a block with a set width. Vertical margins between blocks <strong>collapse</strong>: two 20px margins meeting give 20px, not 40px. Open DevTools' Computed panel to see the box diagram for any element.</p>",
"ex": "<style>\n  .box { width: 300px; padding: 20px; border: 5px solid teal; margin: 16px 0; background: #e6f2f0; }\n  .border-box { box-sizing: border-box; }\n  .centered { width: 200px; margin: 16px auto; background: lightyellow; padding: 8px; }\n</style>\n<div class=\"box\">content-box: 300 + 2×20 + 2×5 = 350px wide</div>\n<div class=\"box border-box\">border-box: exactly 300px wide</div>\n<div class=\"centered\">margin: auto centres me</div>",
"task": "<p>Make a card that is exactly <code>320px</code> wide in total, including <code>24px</code> padding and a <code>2px solid</code> border (colour <code>#ccc</code>), using <code>box-sizing: border-box</code>, centred horizontally with <code>margin: 40px auto</code>.</p>",
"st": "<div class=\"card\">\n  <h2>Pre-workout meal</h2>\n  <p>Oats with banana, 60–90 minutes before training.</p>\n</div>",
"ck": "const r = rect(\".card\");\nassert(Math.round(r.width) === 320, \"The card's total width should be 320px. It's \" + Math.round(r.width) + \"px. Use box-sizing: border-box.\");\nassert(px(\".card\", \"padding-left\") === 24 && px(\".card\", \"padding-top\") === 24, \"Give it 24px padding.\");\nassert(px(\".card\", \"border-top-width\") === 2 && css(\".card\", \"border-top-style\") === \"solid\" && css(\".card\", \"border-top-color\") === \"rgb(204, 204, 204)\", \"Give it a 2px solid #ccc border.\");\nassert(px(\".card\", \"margin-top\") === 40, \"Give it a 40px top margin.\");\nconst page = document.documentElement.clientWidth;\nassert(Math.abs(r.left - (page - r.width) / 2) < 2, \"Centre it horizontally with auto side margins.\");",
"h": ".card { box-sizing: border-box; width: 320px; padding: 24px; border: 2px solid #ccc; margin: 40px auto; }",
"s": "<style>\n  .card { box-sizing: border-box; width: 320px; padding: 24px; border: 2px solid #ccc; margin: 40px auto; }\n</style>\n<div class=\"card\">\n  <h2>Pre-workout meal</h2>\n  <p>Oats with banana, 60–90 minutes before training.</p>\n</div>",
"deeper": "<p>Margin collapse only happens vertically, between block elements in normal flow, and not inside flex or grid containers. It surprises everyone at first: a child's top margin can \"leak\" out through its parent's top edge when the parent has no padding or border. Using <code>gap</code> in flex and grid layouts (Level 4) avoids most margin headaches.</p>\n<p>Padding percentages are relative to the container's <em>width</em>, even for top and bottom, which was once the trick for fixed aspect-ratio boxes. The <code>aspect-ratio</code> property now does it directly.</p>\n<p><code>outline</code> looks like a border but takes no space and doesn't affect layout, which is why it's used for focus indicators.</p>",
"terms": [
[
"box model",
"Content, padding, border and margin around every element."
],
[
"padding",
"Space inside the border."
],
[
"margin",
"Space outside the border."
],
[
"box-sizing",
"Whether width includes padding and border."
],
[
"margin collapse",
"Adjacent vertical margins combining into one."
]
],
"mistakes": [
"Forgetting padding and border add to width in content-box.",
"Using margin for space inside a box (that's padding).",
"Being surprised by collapsing vertical margins."
],
"recap": [
"Content → padding → border → margin.",
"border-box makes width include padding and border.",
"Shorthands go clockwise: top, right, bottom, left.",
"margin: 0 auto centres a block with a width."
],
"qs": [
{
"q": "How wide is this box in total, in pixels?",
"w": "content-box: 200 + 20 + 10.",
"v": "String(Math.round(rect(\"div\").width))",
"c": "<style>div { width: 200px; padding: 10px; border: 5px solid; }</style><div>x</div>",
"a": "230"
},
{
"q": "How wide is this box in total?",
"w": "border-box includes padding and border.",
"v": "String(Math.round(rect(\"div\").width))",
"c": "<style>div { box-sizing: border-box; width: 200px; padding: 10px; border: 5px solid; }</style><div>x</div>",
"a": "200"
},
{
"q": "What is the left padding?",
"w": "Two values: vertical, then horizontal.",
"v": "String(px(\"p\", \"padding-left\"))",
"c": "<style>p { padding: 4px 12px; }</style><p>x</p>",
"a": "12"
},
{
"q": "How far apart are the two paragraphs, in pixels?",
"w": "Vertical margins collapse.",
"v": "String(Math.round(rect(\"p + p\").top - $(\"p\").getBoundingClientRect().bottom))",
"c": "<style>p { margin: 20px 0; } body { margin: 0; }</style><p>a</p><p>b</p>",
"a": "20"
},
{
"q": "Which layer does the background colour fill?",
"w": "Margins are always transparent.",
"o": [
"Content and padding (up to the border)",
"Margin too",
"Only the content"
],
"a": 0
},
{
"q": "Which declaration makes width include padding and border?",
"w": "Most sites set it globally.",
"o": [
"box-sizing: border-box",
"box-sizing: content-box",
"width: total"
],
"a": 0
}
]
},
{
"t": "Display: block, inline and inline-block",
"m": 12,
"b": "<p>The <code>display</code> property decides how a box takes part in layout:</p>\n<ul><li><strong>block</strong> (div, p, h1, section, li...): starts on a new line, fills the available width, respects width, height and vertical margins.</li><li><strong>inline</strong> (span, a, strong, em...): flows within a line of text, as wide as its content; width and height are ignored, and vertical margins don't push other lines away.</li><li><strong>inline-block</strong>: flows inline like text but respects width, height, padding and margins: good for buttons and badges.</li><li><strong>none</strong>: removes the element entirely (not rendered, not read by screen readers). <code>visibility: hidden</code> hides it but keeps its space.</li><li><strong>flex</strong> and <strong>grid</strong>: modern layout modes (Level 4).</li></ul>\n<p>You can change any element's display: <code>a { display: block; }</code> makes a link fill its row, a common pattern in menus. Changing display doesn't change the element's meaning.</p>",
"ex": "<style>\n  .inline-box { width: 200px; height: 80px; background: lightblue; }\n  .ib { display: inline-block; width: 120px; padding: 8px; background: lightyellow; margin: 4px; text-align: center; }\n  .gone { display: none; }\n  .ghost { visibility: hidden; }\n  nav a { display: block; padding: 6px; border-bottom: 1px solid #ddd; }\n</style>\n<p>Text with a <span class=\"inline-box\">span (width ignored)</span> inside.</p>\n<p><span class=\"ib\">Badge one</span><span class=\"ib\">Badge two</span></p>\n<p>Before<span class=\"gone\"> REMOVED </span>after (no gap).</p>\n<p>Before<span class=\"ghost\"> HIDDEN </span>after (gap kept).</p>\n<nav><a href=\"#\">Block link one</a><a href=\"#\">Block link two</a></nav>",
"task": "<p>Turn the tag links into pill badges: make <code>.tag</code> elements <code>inline-block</code> with <code>4px 12px</code> padding and a <code>999px</code> border radius; and hide the element with class <code>old-price</code> completely (removed from layout).</p>",
"st": "<p>\n  <a class=\"tag\" href=\"#\">vegan</a>\n  <a class=\"tag\" href=\"#\">high protein</a>\n  <span class=\"old-price\">$12</span> $9\n</p>",
"ck": "assert($$(\".tag\").every((t) => getComputedStyle(t).display === \"inline-block\"), \"Make .tag inline-block.\");\nassert(px(\".tag\", \"padding-top\") === 4 && px(\".tag\", \"padding-left\") === 12, \"Give .tag 4px 12px padding.\");\nassert(px(\".tag\", \"border-top-left-radius\") === 999, \"Give .tag border-radius: 999px.\");\nassert(css(\".old-price\", \"display\") === \"none\", \"Remove .old-price with display: none.\");",
"h": ".tag { display: inline-block; padding: 4px 12px; border-radius: 999px; } .old-price { display: none; }",
"s": "<style>\n  .tag { display: inline-block; padding: 4px 12px; border-radius: 999px; background: #e6f2f0; }\n  .old-price { display: none; }\n</style>\n<p>\n  <a class=\"tag\" href=\"#\">vegan</a>\n  <a class=\"tag\" href=\"#\">high protein</a>\n  <span class=\"old-price\">$12</span> $9\n</p>",
"deeper": "<p>Inline-block elements sit on the text baseline and pick up the whitespace between them in the HTML (a small gap). Flexbox with <code>gap</code> is usually the better tool for rows of items now, but inline-block remains handy for badges inside text.</p>\n<p>Hiding techniques differ for accessibility: <code>display: none</code> and <code>hidden</code> remove content for everyone; a \"visually hidden\" class (absolutely positioned 1px clip) hides content from sight but keeps it for screen readers, for things like skip links and icon-button labels.</p>\n<p>Under the hood, CSS now describes display with two keywords, outer and inner: <code>display: inline flex</code> or <code>block flow</code>. The single keywords you use are shorthands.</p>",
"terms": [
[
"block",
"A box on its own line, filling the available width."
],
[
"inline",
"A box flowing within text; ignores width and height."
],
[
"inline-block",
"Inline flow with block-like sizing."
],
[
"display: none",
"Removes the element from rendering and accessibility."
],
[
"visibility: hidden",
"Hides the element but keeps its space."
]
],
"mistakes": [
"Setting width on inline elements and wondering why nothing changes.",
"Hiding content with display: none that screen readers still need.",
"Using inline-block rows where flexbox would be simpler."
],
"recap": [
"block: new line, full width; inline: in the text flow.",
"inline-block: inline but sizable.",
"display: none removes; visibility: hidden keeps space.",
"display can be changed on any element."
],
"qs": [
{
"q": "What is a span's display by default?",
"w": "Inline flows within text.",
"v": "css(\"span\", \"display\")",
"c": "<span>x</span>",
"a": "inline"
},
{
"q": "What is a p's display by default?",
"w": "Blocks start on new lines.",
"v": "css(\"p\", \"display\")",
"c": "<p>x</p>",
"a": "block"
},
{
"q": "Does the width apply here?",
"w": "Inline elements ignore width.",
"v": "String(Math.round(rect(\"span\").width) === 300)",
"c": "<style>span { width: 300px; }</style><span>short</span>",
"a": "false"
},
{
"q": "Which keeps an element's space but hides it?",
"w": "display: none removes it entirely.",
"o": [
"visibility: hidden",
"display: none",
"opacity: 0 removes its space"
],
"a": 0
},
{
"q": "Which display makes an element sit inline but accept width and padding?",
"w": "Good for badges and buttons.",
"a": "inline-block"
},
{
"q": "Does display: block change an element's meaning?",
"w": "A link is still a link.",
"o": [
"Yes",
"No, only its layout"
],
"a": 1
}
]
},
{
"t": "Width, height and overflow",
"m": 12,
"b": "<p>Sizing properties:</p>\n<ul><li><code>width</code>/<code>height</code>: fixed sizes. Blocks fill the width by default; height is usually best left to the content.</li><li><code>max-width</code>: the most important sizing property for responsive design. <code>max-width: 700px</code> lets a block shrink on small screens but stop growing on big ones. For images, <code>max-width: 100%</code> keeps them inside their container.</li><li><code>min-height</code>: grows with content but never below a minimum (better than a fixed height).</li><li><code>aspect-ratio: 16 / 9</code>: height follows width.</li></ul>\n<p>When content doesn't fit, <code>overflow</code> decides what happens: <code>visible</code> (default: spills out), <code>hidden</code> (clipped), <code>auto</code> (scrollbars when needed), <code>scroll</code> (always). <code>overflow-x: auto</code> on a wrapper makes wide tables scroll sideways on phones. For one-line text, <code>white-space: nowrap; overflow: hidden; text-overflow: ellipsis;</code> cuts it with \"…\".</p>",
"ex": "<style>\n  .article { max-width: 400px; background: #f4f1ea; padding: 8px; }\n  .short { height: 40px; overflow: auto; background: #e6f2f0; margin-top: 8px; }\n  .video { aspect-ratio: 16 / 9; width: 240px; background: #333; color: white; margin-top: 8px; }\n  .clip { width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 8px; }\n</style>\n<div class=\"article\">I stop growing at 400px but shrink on narrow screens.</div>\n<div class=\"short\">This box is only 40px tall, so this longer text scrolls inside it instead of spilling out over the content below.</div>\n<div class=\"video\">16:9 box</div>\n<p class=\"clip\">A very long product name that will be cut off</p>",
"task": "<p>Make the layout robust: the <code>.page</code> should never be wider than <code>720px</code> (but shrink on small screens) and be centred with <code>margin: 0 auto</code>; images should never overflow their container (<code>max-width: 100%</code>, <code>height: auto</code>); the <code>.hero</code> should be at least <code>200px</code> tall; and the <code>.table-wrap</code> should scroll horizontally when its content is too wide.</p>",
"st": "<div class=\"page\">\n  <div class=\"hero\">Welcome</div>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='300'%3E%3Crect width='1200' height='300' fill='teal'/%3E%3C/svg%3E\" alt=\"Teal banner\" width=\"1200\" height=\"300\">\n  <div class=\"table-wrap\"><table><tr><td>Very wide table content that keeps going and going and going and going and going and going</td></tr></table></div>\n</div>",
"ck": "assert(css(\".page\", \"max-width\") === \"720px\", \"Give .page max-width: 720px.\");\nassert(css(\".page\", \"margin-left\") === css(\".page\", \"margin-right\") && px(\".page\", \"margin-left\") >= 0 && rules().some((r) => r.sel === \".page\" && /margin:\\s*0(px)? auto/.test(r.text)), \"Centre .page with margin: 0 auto.\");\nassert(rect(\"img\").width <= rect(\".page\").width + 0.5, \"The image overflows: give img max-width: 100%.\");\nassert(css(\"img\", \"height\") !== \"300px\", \"Add height: auto so the image keeps its proportions.\");\nassert(px(\".hero\", \"min-height\") === 200, \"Give .hero min-height: 200px.\");\nassert([\"auto\", \"scroll\"].includes(css(\".table-wrap\", \"overflow-x\")), \"Give .table-wrap overflow-x: auto.\");",
"h": ".page { max-width: 720px; margin: 0 auto; } img { max-width: 100%; height: auto; } .hero { min-height: 200px; } .table-wrap { overflow-x: auto; }",
"s": "<style>\n  .page { max-width: 720px; margin: 0 auto; }\n  img { max-width: 100%; height: auto; }\n  .hero { min-height: 200px; }\n  .table-wrap { overflow-x: auto; }\n</style>\n<div class=\"page\">\n  <div class=\"hero\">Welcome</div>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='300'%3E%3Crect width='1200' height='300' fill='teal'/%3E%3C/svg%3E\" alt=\"Teal banner\" width=\"1200\" height=\"300\">\n  <div class=\"table-wrap\"><table><tr><td>Very wide table content that keeps going and going and going and going and going and going</td></tr></table></div>\n</div>",
"deeper": "<p>Fixed heights are the main cause of broken layouts: text wraps differently on other screens, translations are longer, users enlarge fonts, and content overflows. Let content decide height; use min-height when you need a minimum.</p>\n<p><code>height: auto</code> with width/height attributes on the img keeps the aspect ratio while the browser still reserves the right space before loading (it derives the ratio from the attributes).</p>\n<p>Intrinsic sizing keywords size boxes from their content: <code>width: fit-content</code>, <code>min-content</code> (as narrow as the longest word), <code>max-content</code> (no wrapping). They power many modern layout tricks.</p>",
"terms": [
[
"max-width",
"The largest a box may grow; it can still shrink."
],
[
"min-height",
"The smallest a box may be; it can grow with content."
],
[
"overflow",
"What happens to content that doesn't fit."
],
[
"aspect-ratio",
"A fixed width-to-height ratio."
],
[
"text-overflow: ellipsis",
"Cuts overflowing single-line text with \"…\"."
]
],
"mistakes": [
"Fixed heights on boxes containing text.",
"Images without max-width: 100% overflowing on phones.",
"Using overflow: hidden and hiding content users need."
],
"recap": [
"max-width for flexible containers; max-width: 100% for images.",
"min-height rather than height for text boxes.",
"overflow-x: auto for wide content.",
"aspect-ratio and ellipsis for special cases."
],
"qs": [
{
"q": "How wide is the div when the page is 760px wide?",
"w": "It stops growing at 500px.",
"v": "String(Math.round(rect(\"div\").width))",
"c": "<style>body { margin: 0; } div { max-width: 500px; }</style><div>x</div>",
"a": "500"
},
{
"q": "How tall is this box?",
"w": "320 × 9 / 16.",
"v": "String(Math.round(rect(\"div\").height))",
"c": "<style>div { width: 320px; aspect-ratio: 16 / 9; }</style><div></div>",
"a": "180"
},
{
"q": "Which overflow value shows scrollbars only when needed?",
"w": "scroll always shows them.",
"o": [
"auto",
"scroll",
"hidden"
],
"a": 0
},
{
"q": "What does the overflow compute to?",
"w": "Wide content scrolls sideways.",
"v": "css(\"div\", \"overflow-x\")",
"c": "<style>div { overflow-x: auto; }</style><div>x</div>",
"a": "auto"
},
{
"q": "Why prefer min-height over height for text boxes?",
"w": "Text wraps differently everywhere.",
"o": [
"Content can grow beyond it without overflowing",
"It's faster",
"height doesn't work on divs"
],
"a": 0
},
{
"q": "Which property keeps images inside their container?",
"w": "They shrink but never overflow.",
"o": [
"max-width: 100%",
"width: 100vw",
"overflow: hidden on the image"
],
"a": 0
}
]
},
{
"t": "Borders, radius and shadows",
"m": 12,
"b": "<p>Borders frame boxes: <code>border: 2px solid #ccc</code> sets width, style and colour (styles include solid, dashed, dotted, double). Sides can differ: <code>border-bottom: 3px solid teal</code>.</p>\n<ul><li><code>border-radius</code> rounds corners: <code>12px</code> for cards, <code>50%</code> on a square for a circle, <code>999px</code> for pills.</li><li><code>box-shadow: 0 4px 12px rgb(0 0 0 / 15%)</code>: x offset, y offset, blur, (spread), colour. Subtle shadows create depth; several can be layered with commas; <code>inset</code> draws inside.</li><li><code>outline</code> draws outside the border without affecting layout (focus rings); <code>outline-offset</code> moves it out.</li></ul>\n<p>Good shadows are soft and low-contrast. Heavy black shadows look dated; real light produces a tight dark shadow plus a soft wide one, which is why designers layer two.</p>",
"ex": "<style>\n  div { padding: 16px; margin: 12px; background: white; display: inline-block; }\n  .a { border: 2px dashed tomato; }\n  .b { border-radius: 16px; box-shadow: 0 1px 2px rgb(0 0 0 / 10%), 0 8px 24px rgb(0 0 0 / 12%); }\n  .c { width: 60px; height: 60px; border-radius: 50%; background: teal; padding: 0; }\n  .d { border-bottom: 4px solid teal; }\n  .e { outline: 3px solid dodgerblue; outline-offset: 4px; }\n</style>\n<div class=\"a\">Dashed</div><div class=\"b\">Soft card shadow</div><div class=\"c\"></div><div class=\"d\">Underline border</div><div class=\"e\">Outline</div>",
"task": "<p>Style <code>.card</code>: <code>16px</code> rounded corners, a <code>1px solid</code> border in <code>#e5e5e5</code>, and the shadow <code>0 8px 24px rgb(0 0 0 / 12%)</code>. Make <code>.avatar</code> a <code>64px</code> circle (width and height 64px, border radius 50%).</p>",
"st": "<div class=\"card\">\n  <div class=\"avatar\"></div>\n  <h3>Coach Rivera</h3>\n  <p>Strength and conditioning.</p>\n</div>",
"ck": "assert(px(\".card\", \"border-top-left-radius\") === 16, \"Round .card's corners by 16px.\");\nassert(px(\".card\", \"border-top-width\") === 1 && css(\".card\", \"border-top-style\") === \"solid\" && css(\".card\", \"border-top-color\") === \"rgb(229, 229, 229)\", \"Give .card a 1px solid #e5e5e5 border.\");\nassert(/0px 8px 24px/.test(css(\".card\", \"box-shadow\")) && /rgba\\(0, 0, 0, 0\\.12\\)/.test(css(\".card\", \"box-shadow\")), \"Give .card the shadow 0 8px 24px rgb(0 0 0 / 12%).\");\nassert(Math.round(rect(\".avatar\").width) === 64 && Math.round(rect(\".avatar\").height) === 64, \"Make .avatar 64px by 64px.\");\nassert(css(\".avatar\", \"border-top-left-radius\") === \"50%\", \"Round .avatar with border-radius: 50%.\");",
"h": ".card { border-radius: 16px; border: 1px solid #e5e5e5; box-shadow: 0 8px 24px rgb(0 0 0 / 12%); } .avatar { width: 64px; height: 64px; border-radius: 50%; }",
"s": "<style>\n  .card { border-radius: 16px; border: 1px solid #e5e5e5; box-shadow: 0 8px 24px rgb(0 0 0 / 12%); padding: 20px; max-width: 280px; }\n  .avatar { width: 64px; height: 64px; border-radius: 50%; background: teal; }\n</style>\n<div class=\"card\">\n  <div class=\"avatar\"></div>\n  <h3>Coach Rivera</h3>\n  <p>Strength and conditioning.</p>\n</div>",
"deeper": "<p>Never remove focus outlines (<code>outline: none</code>) without a replacement: keyboard users rely on them to see where they are. Use <code>:focus-visible</code> to show a clear custom ring only for keyboard focus (Level 3).</p>\n<p>Shadows are relatively expensive to paint when animated. For hover lifts, animate <code>transform</code> and fade a pseudo-element's shadow, or accept a small cost on modern devices.</p>\n<p><code>border-image</code> and <code>background-clip</code> tricks enable gradient borders; <code>corner-shape</code> (2025, Chrome) adds squircles, the smooth corners Apple uses for app icons.</p>",
"terms": [
[
"border",
"A line around an element's padding."
],
[
"border-radius",
"Rounded corners."
],
[
"box-shadow",
"A shadow drawn around (or inside) a box."
],
[
"outline",
"A line outside the border that takes no space."
]
],
"mistakes": [
"Removing focus outlines without a replacement.",
"Harsh, dark shadows.",
"Forgetting a border adds width in content-box sizing."
],
"recap": [
"border: width style colour; per-side borders too.",
"border-radius for rounding; 50% for circles.",
"box-shadow: x y blur spread colour; layer for realism.",
"Keep focus outlines visible."
],
"qs": [
{
"q": "What is the border's style?",
"w": "Width, style, colour.",
"v": "css(\"p\", \"border-top-style\")",
"c": "<style>p { border: 3px dotted red; }</style><p>x</p>",
"a": "dotted"
},
{
"q": "What is the bottom border's width in pixels?",
"w": "Only the bottom side.",
"v": "String(px(\"p\", \"border-bottom-width\"))",
"c": "<style>p { border-bottom: 4px solid teal; }</style><p>x</p>",
"a": "4"
},
{
"q": "Which border-radius turns a square into a circle?",
"w": "Half the size on each corner.",
"o": [
"50%",
"100px always",
"circle"
],
"a": 0
},
{
"q": "Does an outline change the element's size?",
"w": "It's drawn outside without taking space.",
"o": [
"Yes",
"No"
],
"a": 1
},
{
"q": "What keyword draws a shadow inside the box?",
"w": "box-shadow: inset 0 2px 4px ...",
"a": "inset"
},
{
"q": "How many shadows does this declaration draw?",
"w": "Comma-separated shadows are layered.",
"v": "String(css(\"div\", \"box-shadow\").split(\"px, \").length)",
"c": "<style>div { box-shadow: 0 1px 2px black, 0 8px 24px gray; }</style><div>x</div>",
"a": "2"
}
]
},
{
"t": "Backgrounds and gradients",
"m": 12,
"b": "<p>Backgrounds paint behind content and padding:</p>\n<ul><li><code>background-color</code>.</li><li><code>background-image: url(photo.jpg)</code>, with <code>background-size: cover</code> (fill, cropping as needed) or <code>contain</code> (fit entirely), <code>background-position: center</code>, <code>background-repeat: no-repeat</code>.</li><li><strong>Gradients</strong> are generated images: <code>linear-gradient(135deg, teal, navy)</code>, <code>radial-gradient(circle, white, transparent)</code>, <code>conic-gradient(...)</code> (pie charts!). Colour stops control where colours change.</li><li>Several layers stack with commas, first on top: a dark gradient over a photo makes white text readable.</li><li>The <code>background</code> shorthand sets them all.</li></ul>\n<p>Text over images must stay readable: use an overlay gradient, and remember a background image isn't content (no alt text). Images that carry meaning belong in an <code>img</code> element.</p>",
"ex": "<style>\n  div { height: 90px; margin: 8px 0; border-radius: 12px; color: white; padding: 12px; font-weight: 600; }\n  .lin { background: linear-gradient(135deg, #1f6f5c, #0b3b5c); }\n  .stops { background: linear-gradient(90deg, tomato 0 33%, gold 33% 66%, teal 66%); }\n  .rad { background: radial-gradient(circle at 30% 30%, #fff8, transparent 60%), #e34c26; }\n  .pie { width: 90px; height: 90px; padding: 0; border-radius: 50%; background: conic-gradient(teal 0 65%, #ddd 0); }\n</style>\n<div class=\"lin\">Linear gradient</div>\n<div class=\"stops\">Hard colour stops</div>\n<div class=\"rad\">Radial highlight</div>\n<div class=\"pie\"></div>",
"task": "<p>Make a hero banner: <code>.hero</code> gets a linear gradient at <code>135deg</code> from <code>#0b3b5c</code> to <code>#1f6f5c</code>, white text, <code>48px</code> padding and <code>16px</code> rounded corners. Make <code>.progress</code> a bar showing 70% complete: a linear gradient (left to right, 90deg) of <code>teal</code> up to 70% and <code>#ddd</code> from 70%.</p>",
"st": "<div class=\"hero\"><h1>Train smarter</h1></div>\n<div class=\"progress\" style=\"height: 12px\"></div>",
"ck": "const bg = css(\".hero\", \"background-image\");\nassert(/linear-gradient\\(135deg, rgb\\(11, 59, 92\\), rgb\\(31, 111, 92\\)\\)/.test(bg), \"Give .hero linear-gradient(135deg, #0b3b5c, #1f6f5c). Got \" + bg);\nassert(color(\".hero\") === \"white\" && px(\".hero\", \"padding-top\") === 48 && px(\".hero\", \"border-top-left-radius\") === 16, \"Give .hero white text, 48px padding and 16px rounded corners.\");\nconst pb = css(\".progress\", \"background-image\");\nassert(/linear-gradient\\(90deg, (teal|rgb\\(0, 128, 128\\)) 0px, (teal|rgb\\(0, 128, 128\\)) 70%, rgb\\(221, 221, 221\\) 70%\\)|linear-gradient\\(90deg, (teal|rgb\\(0, 128, 128\\)) 70%, rgb\\(221, 221, 221\\) 70%\\)|linear-gradient\\(90deg, rgb\\(0, 128, 128\\) 0%, rgb\\(0, 128, 128\\) 70%, rgb\\(221, 221, 221\\) 70%\\)/.test(pb), \"Give .progress linear-gradient(90deg, teal 70%, #ddd 70%). Got \" + pb);",
"h": ".hero { background: linear-gradient(135deg, #0b3b5c, #1f6f5c); color: white; padding: 48px; border-radius: 16px; } .progress { background: linear-gradient(90deg, teal 70%, #ddd 70%); }",
"s": "<style>\n  .hero { background: linear-gradient(135deg, #0b3b5c, #1f6f5c); color: white; padding: 48px; border-radius: 16px; }\n  .progress { background: linear-gradient(90deg, teal 70%, #ddd 70%); border-radius: 6px; margin-top: 12px; }\n</style>\n<div class=\"hero\"><h1>Train smarter</h1></div>\n<div class=\"progress\" style=\"height: 12px\"></div>",
"deeper": "<p>Two colour stops at the same position create a hard edge, the trick behind stripes and progress bars in pure CSS: <code>repeating-linear-gradient(45deg, #eee 0 10px, #fff 10px 20px)</code> draws diagonal stripes.</p>\n<p>Gradients between saturated colours can look muddy through gray in the middle in the default sRGB space; <code>linear-gradient(in oklch, ...)</code> interpolates in a perceptual space for cleaner blends.</p>\n<p>Large background photos should use modern formats and appropriate sizes; <code>image-set()</code> serves different resolutions to different screens, the background equivalent of <code>srcset</code>.</p>",
"terms": [
[
"background-image",
"An image (or gradient) painted behind content."
],
[
"background-size: cover",
"Fill the box, cropping as needed."
],
[
"linear-gradient",
"A colour transition along a line."
],
[
"colour stop",
"A colour and the position where it applies."
],
[
"layered backgrounds",
"Several comma-separated backgrounds, first on top."
]
],
"mistakes": [
"Unreadable text over busy images.",
"Meaningful images as backgrounds (no alt text possible).",
"Forgetting no-repeat with small background images."
],
"recap": [
"background-color, -image, -size, -position, -repeat.",
"Linear, radial and conic gradients.",
"Hard stops for stripes and bars.",
"Overlay gradients keep text readable."
],
"qs": [
{
"q": "What is the background size?",
"w": "The shorthand sets size after the slash.",
"v": "css(\"div\", \"background-size\")",
"c": "<style>div { background: url(a.jpg) center / cover no-repeat; }</style><div>x</div>",
"a": "cover"
},
{
"q": "Does the background repeat?",
"w": "Tiling is off.",
"v": "css(\"div\", \"background-repeat\")",
"c": "<style>div { background-repeat: no-repeat; }</style><div>x</div>",
"a": "no-repeat"
},
{
"q": "Which value fills the whole box with an image, cropping as needed?",
"w": "contain shows the whole image.",
"o": [
"cover",
"contain",
"fill"
],
"a": 0
},
{
"q": "In layered backgrounds, which layer is on top?",
"w": "First on top.",
"o": [
"The first one listed",
"The last one listed"
],
"a": 0
},
{
"q": "Which gradient type draws pie-chart-like sweeps?",
"w": "Colours rotate around a centre.",
"a": [
"conic-gradient",
"conic"
]
},
{
"q": "Should an informative product photo be a CSS background?",
"w": "Backgrounds are decoration.",
"o": [
"Yes",
"No, use an img with alt text"
],
"a": 1
}
]
},
{
"t": "Level project: a styled profile card",
"m": 30,
"project": true,
"b": "<p>Design a polished profile card using everything from this level. The checker verifies:</p>\n<ul><li>A <code>style</code> element with <code>*, *::before, *::after { box-sizing: border-box; }</code>.</li><li><code>body</code>: font-family <code>system-ui, sans-serif</code>, line-height 1.5, background <code>#f4f1ea</code>, and margin 0.</li><li><code>.card</code>: max-width <code>360px</code>, centred with auto side margins and <code>48px</code> top margin, white background, <code>24px</code> padding, <code>20px</code> radius, a soft shadow.</li><li><code>.card h2</code>: <code>1.5rem</code>, colour <code>#1f6f5c</code>.</li><li><code>.stats</code>: a list of 3 stats displayed as <code>inline-block</code> items (<code>.stats li</code>).</li><li><code>.btn</code>: an inline-block link with padding, a background colour and rounded corners, and no underline.</li></ul>",
"ex": "<style>\n  .demo { max-width: 240px; margin: 20px auto; padding: 16px; background: white; border-radius: 16px; box-shadow: 0 8px 24px rgb(0 0 0 / 10%); }\n</style>\n<div class=\"demo\">A centred, rounded, shadowed card.</div>",
"task": "<p>Style the provided card markup.</p>",
"st": "<style>\n</style>\n<div class=\"card\">\n  <h2>Nigel</h2>\n  <p>Shift lead · Student · Lifter</p>\n  <ul class=\"stats\">\n    <li><strong>315</strong> squat</li>\n    <li><strong>12%</strong> body fat</li>\n    <li><strong>45</strong> lessons</li>\n  </ul>\n  <a class=\"btn\" href=\"#\">Follow</a>\n</div>",
"ck": "assert(css(\"p\", \"box-sizing\") === \"border-box\" && rules().some((r) => /\\*/.test(r.sel) && /box-sizing:\\s*border-box/.test(r.text)), \"Add the universal border-box rule.\");\nassert(/system-ui/.test(css(\"body\", \"font-family\")) && Math.abs(px(\"body\", \"line-height\") / px(\"body\", \"font-size\") - 1.5) < 0.01, \"body: font-family system-ui, sans-serif; line-height 1.5.\");\nassert(css(\"body\", \"background-color\") === \"rgb(244, 241, 234)\" && px(\"body\", \"margin-top\") === 0, \"body: background #f4f1ea and margin 0.\");\nassert(css(\".card\", \"max-width\") === \"360px\" && px(\".card\", \"margin-top\") === 48, \"card: max-width 360px and 48px top margin.\");\nconst r = rect(\".card\"), w = document.documentElement.clientWidth;\nassert(Math.abs(r.left - (w - r.width) / 2) < 2, \"Centre the card with auto side margins.\");\nassert(color(\".card\", \"background-color\") === \"white\" && px(\".card\", \"padding-top\") === 24 && px(\".card\", \"border-top-left-radius\") === 20, \"card: white background, 24px padding, 20px radius.\");\nassert(css(\".card\", \"box-shadow\") !== \"none\", \"Give the card a soft box-shadow.\");\nassert(px(\".card h2\", \"font-size\") === 24 && css(\".card h2\", \"color\") === \"rgb(31, 111, 92)\", \"card h2: 1.5rem and #1f6f5c.\");\nassert($$(\".stats li\").every((li) => getComputedStyle(li).display === \"inline-block\"), \"Display the .stats items as inline-block.\");\nassert(css(\".btn\", \"display\") === \"inline-block\" && px(\".btn\", \"padding-left\") > 0 && css(\".btn\", \"background-color\") !== \"rgba(0, 0, 0, 0)\" && px(\".btn\", \"border-top-left-radius\") > 0 && /^none/.test(css(\".btn\", \"text-decoration-line\")), \"btn: inline-block, padding, background, rounded, no underline.\");",
"h": "Write one rule per requirement; the checker names the next missing one.",
"s": "<style>\n  *, *::before, *::after { box-sizing: border-box; }\n  body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.5; background: #f4f1ea; color: #1d1d1b; }\n  .card { max-width: 360px; margin: 48px auto 0; background: white; padding: 24px; border-radius: 20px; box-shadow: 0 1px 2px rgb(0 0 0 / 8%), 0 12px 32px rgb(0 0 0 / 10%); }\n  .card h2 { font-size: 1.5rem; color: #1f6f5c; margin: 0 0 4px; }\n  .card p { margin: 0 0 16px; color: #5a5a55; }\n  .stats { list-style: none; padding: 0; margin: 0 0 20px; }\n  .stats li { display: inline-block; margin-right: 16px; font-size: 0.875rem; color: #5a5a55; }\n  .stats strong { display: block; font-size: 1.25rem; color: #1d1d1b; }\n  .btn { display: inline-block; padding: 10px 20px; background: #1f6f5c; color: white; border-radius: 999px; text-decoration: none; font-weight: 600; }\n</style>\n<div class=\"card\">\n  <h2>Nigel</h2>\n  <p>Shift lead · Student · Lifter</p>\n  <ul class=\"stats\">\n    <li><strong>315</strong> squat</li>\n    <li><strong>12%</strong> body fat</li>\n    <li><strong>45</strong> lessons</li>\n  </ul>\n  <a class=\"btn\" href=\"#\">Follow</a>\n</div>",
"deeper": "<p>Small details separate amateur from professional styling: consistent spacing (multiples of 4 or 8px), a limited palette, two or three font sizes with clear hierarchy, muted secondary text, and generous whitespace. Design systems codify exactly these choices (Level 6).</p>\n<p>Notice <code>.stats strong { display: block; }</code> stacks the number above the label inside each inline-block item: changing display on inner elements is a quick, powerful layout tool.</p>\n<p>Level 4's Flexbox would align the stats more robustly (equal gaps, vertical centring); this level shows how far the box model and display alone can go.</p>",
"terms": [
[
"visual hierarchy",
"Making the most important things most prominent."
],
[
"spacing scale",
"A limited set of spacing values used consistently."
],
[
"muted text",
"Lower-contrast secondary text (still accessible)."
],
[
"design polish",
"Small, consistent details that make a UI feel professional."
]
],
"mistakes": [
"Random spacing values everywhere.",
"Too many colours and font sizes.",
"Secondary text so light it fails contrast."
],
"recap": [
"Global border-box; body defaults for font, colour, background.",
"Centred card: max-width + margin auto.",
"Radius, padding and soft shadows for depth.",
"Display changes for small layouts."
],
"mac": "<p>Move the CSS into <code>styles.css</code> next to <code>index.html</code>, link it in the head, and open the page with Live Server. In Chrome DevTools, click the card and edit its padding, radius and shadow live in the Styles pane, then copy your favourite values back into the file.</p>",
"qs": [
{
"q": "What is the card's computed max width?",
"w": "It shrinks below 360px on small screens.",
"v": "css(\".card\", \"max-width\")",
"c": "<style>.card { max-width: 360px; }</style><div class=\"card\">x</div>",
"a": "360px"
},
{
"q": "What box-sizing does every element have here?",
"w": "The universal rule.",
"v": "css(\"p\", \"box-sizing\")",
"c": "<style>*, *::before, *::after { box-sizing: border-box; }</style><p>x</p>",
"a": "border-box"
},
{
"q": "Why use a spacing scale like 4, 8, 16, 24, 32?",
"w": "Fewer, consistent choices.",
"o": [
"Consistent spacing makes designs feel coherent",
"Browsers require it",
"It's faster to render"
],
"a": 0
},
{
"q": "Which centring technique works for a block with a max-width?",
"w": "Auto margins split the free space.",
"o": [
"margin-left and margin-right: auto",
"text-align: center on the block itself",
"float: center"
],
"a": 0
},
{
"q": "What is the paragraph's top margin?",
"w": "Three values: top, horizontal, bottom.",
"v": "String(px(\"p\", \"margin-top\"))",
"c": "<style>body { margin: 0; } p { margin: 0 0 16px; }</style><p>x</p>",
"a": "0"
},
{
"q": "What makes text \"muted\" while staying accessible?",
"w": "Secondary, but readable.",
"o": [
"A lighter colour that still meets 4.5:1 contrast",
"Very light gray at any contrast",
"Smaller than 10px"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "<style>p { color: red; } p { color: blue; }</style><p>x</p>",
"o": [
"blue",
"red",
"purple"
],
"a": "blue",
"why": "With equal selectors, the later rule wins.",
"v": "color(\"p\")"
},
{
"c": "<style>div { width: 100px; padding: 20px; }</style><div>x</div>",
"o": [
"140",
"100",
"120"
],
"a": "140",
"why": "content-box adds padding on both sides.",
"v": "String(Math.round(rect(\"div\").width))"
},
{
"c": "<style>p { font-size: 2rem; }</style><p>x</p>",
"o": [
"32",
"2",
"16"
],
"a": "32",
"why": "2 × 16px.",
"v": "String(px(\"p\", \"font-size\"))"
},
{
"c": "<style>span { display: block; }</style><span>x</span>",
"o": [
"block",
"inline"
],
"a": "block",
"why": "display can be changed.",
"v": "css(\"span\", \"display\")"
},
{
"c": "<style>.a { color: green; }</style><p class=\"a b\">x</p>",
"o": [
"green",
"black"
],
"a": "green",
"why": "One matching class is enough.",
"v": "color(\"p\")"
},
{
"c": "<style>p { margin: 5px 10px 15px; }</style><p>x</p>",
"o": [
"10",
"5",
"15"
],
"a": "10",
"why": "Three values: top, left/right, bottom.",
"v": "String(px(\"p\", \"margin-left\"))"
},
{
"c": "<style>div { color: teal; }</style><div><p>x</p></div>",
"o": [
"teal",
"black"
],
"a": "teal",
"why": "color is inherited.",
"v": "color(\"p\")"
},
{
"c": "<style>div { border: 2px solid; }</style><div>x</div>",
"o": [
"solid",
"none"
],
"a": "solid",
"why": "The colour defaults to currentColor.",
"v": "css(\"div\", \"border-top-style\")"
},
{
"c": "<style>p { line-height: 2; font-size: 10px; }</style><p>x</p>",
"o": [
"20",
"2",
"10"
],
"a": "20",
"why": "Unitless line-height multiplies the font size.",
"v": "String(px(\"p\", \"line-height\"))"
},
{
"c": "<style>ul > li { color: red; }</style><ul><li>a</li></ul><ol><li>b</li></ol>",
"o": [
"black",
"red"
],
"a": "black",
"why": "Only li children of ul are selected.",
"v": "color(\"ol li\")"
}
],
"bugs": [
{
"c": "<style>\n  .price { color: green }\n  font-weight: bold;\n</style>\n<p class=\"price\">$9</p>",
"o": "The price should be green and bold.",
"tip": "",
"fix": "<style>\n  .price { color: green; font-weight: bold; }\n</style>\n<p class=\"price\">$9</p>",
"v": "color(\".price\") === \"green\" && css(\".price\", \"font-weight\") === \"700\""
},
{
"c": "<style>\n  .box { width: 300; background: teal; }\n</style>\n<div class=\"box\">x</div>",
"o": "The box should be 300px wide.",
"tip": "",
"fix": "<style>\n  .box { width: 300px; background: teal; }\n</style>\n<div class=\"box\">x</div>",
"v": "Math.round(rect(\".box\").width) === 300"
},
{
"c": "<style>\n  p .lead { font-size: 20px; }\n</style>\n<p class=\"lead\">Intro</p>",
"o": "The paragraph with class lead should be 20px.",
"tip": "",
"fix": "<style>\n  p.lead { font-size: 20px; }\n</style>\n<p class=\"lead\">Intro</p>",
"v": "px(\".lead\", \"font-size\") === 20"
},
{
"c": "<style>\n  .card { width: 300px; padding: 20px; border: 2px solid #ccc; }\n</style>\n<div class=\"card\">x</div>",
"o": "The card should be exactly 300px wide in total.",
"tip": "",
"fix": "<style>\n  .card { box-sizing: border-box; width: 300px; padding: 20px; border: 2px solid #ccc; }\n</style>\n<div class=\"card\">x</div>",
"v": "Math.round(rect(\".card\").width) === 300"
},
{
"c": "<style>\n  a.button { width: 160px; padding: 10px; background: teal; color: white; }\n</style>\n<a class=\"button\" href=\"#\">Join</a>",
"o": "The button link should be 160px wide.",
"tip": "",
"fix": "<style>\n  a.button { display: inline-block; width: 160px; padding: 10px; background: teal; color: white; }\n</style>\n<a class=\"button\" href=\"#\">Join</a>",
"v": "Math.round(rect(\".button\").width) >= 160"
},
{
"c": "<style>\n  .Card { background: lightyellow; }\n</style>\n<div class=\"card\">x</div>",
"o": "The card should have a light yellow background.",
"tip": "",
"fix": "<style>\n  .card { background: lightyellow; }\n</style>\n<div class=\"card\">x</div>",
"v": "css(\".card\", \"background-color\") === \"rgb(255, 255, 224)\""
},
{
"c": "<style>\n  img { width: 1200px; }\n</style>\n<div style=\"width: 300px\"><img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='300'/%3E\" alt=\"Banner\" width=\"1200\" height=\"300\"></div>",
"o": "The image should never be wider than its 300px container.",
"tip": "",
"fix": "<style>\n  img { max-width: 100%; height: auto; }\n</style>\n<div style=\"width: 300px\"><img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='300'/%3E\" alt=\"Banner\" width=\"1200\" height=\"300\"></div>",
"v": "rect(\"img\").width <= 300"
},
{
"c": "<style>\n  .center { width: 200px; margin: auto 0; }\n</style>\n<div class=\"center\">Centred?</div>",
"o": "The box should be horizontally centred.",
"tip": "",
"fix": "<style>\n  .center { width: 200px; margin: 0 auto; }\n</style>\n<div class=\"center\">Centred?</div>",
"v": "Math.abs(rect(\".center\").left - (document.documentElement.clientWidth - 200) / 2) < 2"
}
]
});
