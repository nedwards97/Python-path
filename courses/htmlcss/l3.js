/* generated from course-src/htmlcss/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "The cascade, selectors and custom properties",
"blurb": "Why one rule beats another: the cascade, specificity and inheritance; pseudo-classes and pseudo-elements; attribute and relational selectors; CSS variables; cascade layers and resets; and a themeable design with dark mode.",
"lessons": [
{
"t": "The cascade and specificity",
"m": 16,
"b": "<p>When several rules set the same property on an element, the <strong>cascade</strong> decides which wins, checking in order:</p>\n<ol><li><strong>Origin and importance</strong>: your styles beat the browser's defaults; <code>!important</code> declarations beat normal ones.</li><li><strong>Cascade layers</strong> (later lesson).</li><li><strong>Specificity</strong>: how precise the selector is.</li><li><strong>Order</strong>: if all else is equal, the later rule wins.</li></ol>\n<p>Specificity is scored as three numbers <strong>(ids, classes, types)</strong>, compared left to right:</p>\n<table><tr><th>Selector</th><th>Specificity</th></tr>\n<tr><td><code>p</code></td><td>(0, 0, 1)</td></tr><tr><td><code>.note</code>, <code>[type]</code>, <code>:hover</code></td><td>(0, 1, 0)</td></tr><tr><td><code>p.note</code></td><td>(0, 1, 1)</td></tr><tr><td><code>#intro</code></td><td>(1, 0, 0)</td></tr><tr><td><code>#intro .note p</code></td><td>(1, 1, 1)</td></tr></table>\n<p>One id beats any number of classes; one class beats any number of types. Inline <code>style</code> attributes beat all selectors. That's why heavy use of ids and <code>!important</code> leads to \"specificity wars\"; keep selectors low and flat (mostly single classes) so order does the work.</p>",
"ex": "<style>\n  p { color: gray; }\n  .note { color: teal; }\n  p.note { color: navy; }\n  #special { color: tomato; }\n  .note { color: purple; }\n</style>\n<p>Gray: only the type rule matches.</p>\n<p class=\"note\">Navy: p.note (0,1,1) beats .note (0,1,0), even the later one.</p>\n<p class=\"note\" id=\"special\">Tomato: the id wins.</p>\n<p class=\"note\" style=\"color: green\">Green: inline styles beat selectors.</p>",
"task": "<p>The button should be <code>white</code> on a <code>teal</code> background, but an existing rule <code>.sidebar button</code> makes it gray. Without using <code>!important</code>, ids or inline styles, write a rule with a <em>higher</em> specificity that targets the button using classes: <code>.sidebar .btn-primary</code>.</p>",
"st": "<style>\n  .sidebar button { background: #ddd; color: #333; }\n  .btn-primary { background: teal; color: white; }\n</style>\n<div class=\"sidebar\"><button class=\"btn-primary\">Save</button></div>",
"ck": "assert(css(\"button\", \"background-color\") === \"rgb(0, 128, 128)\" && color(\"button\") === \"white\", \"Make the button white on teal.\");\nassert(!/!important/.test(rules().map((r) => r.text).join(\" \")) && !$(\"[style]\") && !$(\"button[id]\"), \"Don't use !important, inline styles or ids.\");\nassert(rules().some((r) => /\\.sidebar\\s+\\.btn-primary/.test(r.sel)), \"Use the selector .sidebar .btn-primary.\");",
"h": ".sidebar .btn-primary { background: teal; color: white; } has specificity (0,2,0), beating (0,1,1).",
"s": "<style>\n  .sidebar button { background: #ddd; color: #333; }\n  .sidebar .btn-primary { background: teal; color: white; }\n</style>\n<div class=\"sidebar\"><button class=\"btn-primary\">Save</button></div>",
"deeper": "<p>DevTools' Styles pane lists every matching rule in specificity order and strikes through overridden declarations, the fastest way to understand why a style isn't applying. Hovering a selector shows its specificity.</p>\n<p><code>!important</code> has legitimate uses (utility classes that must always apply, overriding third-party styles), but using it to win a specificity fight escalates the war: the next override needs <code>!important</code> plus higher specificity.</p>\n<p>The universal selector <code>*</code> and combinators add zero specificity; <code>:where()</code> (later) wraps selectors to give them zero specificity, a tool for easily overridable defaults.</p>",
"terms": [
[
"cascade",
"The algorithm deciding which declaration applies."
],
[
"specificity",
"A selector's precision score: (ids, classes, types)."
],
[
"source order",
"Later rules win when everything else ties."
],
[
"!important",
"Raises a declaration above normal ones."
],
[
"specificity war",
"Escalating selectors to override each other."
]
],
"mistakes": [
"Using ids or !important to win conflicts.",
"Long selectors that are hard to override.",
"Forgetting that equal specificity means the last rule wins."
],
"recap": [
"Importance → layers → specificity → order.",
"Specificity: ids, classes, types, compared left to right.",
"Inline styles beat selectors.",
"Keep specificity low and flat."
],
"qs": [
{
"q": "What colour is the paragraph?",
"w": "An id beats a class.",
"v": "color(\"p\")",
"c": "<style>#a { color: red; } .b { color: blue; }</style><p id=\"a\" class=\"b\">x</p>",
"a": "red"
},
{
"q": "What colour is the paragraph?",
"w": "One id beats any number of classes.",
"v": "color(\"p\")",
"c": "<style>.b.c { color: red; } #a { color: blue; }</style><p id=\"a\" class=\"b c\">x</p>",
"a": "blue"
},
{
"q": "What colour is the paragraph?",
"w": "(0,1,1) beats (0,1,0) regardless of order.",
"v": "color(\"p\")",
"c": "<style>p.x { color: red; } .x { color: green; }</style><p class=\"x\">t</p>",
"a": "red"
},
{
"q": "What's the specificity of .card h2?",
"w": "One class, one type.",
"o": [
"(0, 1, 1)",
"(0, 2, 0)",
"(1, 0, 1)"
],
"a": 0
},
{
"q": "Which wins when two rules have equal specificity?",
"w": "Source order breaks ties.",
"o": [
"The later one",
"The earlier one",
"Neither"
],
"a": 0
},
{
"q": "What colour is the paragraph?",
"w": "!important beats higher specificity.",
"v": "color(\"p\")",
"c": "<style>p { color: red !important; } #a { color: blue; }</style><p id=\"a\">x</p>",
"a": "red"
}
]
},
{
"t": "Inheritance",
"m": 12,
"b": "<p>Some properties are <strong>inherited</strong>: children take their parent's value unless something sets their own. Mostly text-related ones: <code>color</code>, <code>font-*</code>, <code>line-height</code>, <code>text-align</code>, <code>letter-spacing</code>, <code>visibility</code>, <code>cursor</code>, <code>list-style</code>.</p>\n<p>Box-related properties are <strong>not</strong> inherited: <code>margin</code>, <code>padding</code>, <code>border</code>, <code>background</code>, <code>width</code>, <code>display</code>. A border on a div doesn't appear on every paragraph inside it.</p>\n<p>That's why you set typography once on <code>body</code> and it flows everywhere. Keywords control inheritance explicitly:</p>\n<ul><li><code>inherit</code>: take the parent's value (even for non-inherited properties).</li><li><code>initial</code>: the property's default from the spec.</li><li><code>unset</code>: inherit if the property normally inherits, otherwise initial.</li><li><code>revert</code>: back to the browser's default style.</li></ul>\n<p>Form controls don't inherit fonts by default, a classic gotcha: add <code>button, input, select, textarea { font: inherit; }</code>.</p>",
"ex": "<style>\n  body { font-family: Georgia, serif; color: #333; }\n  .panel { color: teal; border: 2px solid teal; padding: 8px; }\n  .panel a { color: inherit; }\n  button { font: inherit; }\n</style>\n<div class=\"panel\">\n  <p>This paragraph inherits teal and Georgia, but not the border.</p>\n  <a href=\"#\">This link inherits teal instead of being blue.</a>\n</div>\n<button>Button with inherited font</button> <button style=\"font: revert\">Default button font</button>",
"task": "<p>Set the typography once: give <code>body</code> the font <code>system-ui, sans-serif</code> and colour <code>#1d1d1b</code>; make links inside <code>.footer</code> inherit their colour from the footer (which is <code>gray</code>); and make buttons and inputs inherit the page font with <code>font: inherit</code>.</p>",
"st": "<style>\n  .footer { color: gray; }\n</style>\n<p>Body text</p>\n<form><input value=\"Search\"> <button>Go</button></form>\n<div class=\"footer\">© 2026 · <a href=\"#\">Privacy</a></div>",
"ck": "assert(/system-ui/.test(css(\"p\", \"font-family\")) && css(\"p\", \"color\") === \"rgb(29, 29, 27)\", \"Set font-family and color on body so paragraphs inherit them.\");\nassert(color(\".footer a\") === \"gray\", \"Make .footer a { color: inherit; }\");\nassert(/system-ui/.test(css(\"button\", \"font-family\")) && /system-ui/.test(css(\"input\", \"font-family\")), \"Make buttons and inputs use font: inherit.\");",
"h": "body { font-family: system-ui, sans-serif; color: #1d1d1b; } .footer a { color: inherit; } button, input { font: inherit; }",
"s": "<style>\n  body { font-family: system-ui, sans-serif; color: #1d1d1b; }\n  .footer { color: gray; }\n  .footer a { color: inherit; }\n  button, input { font: inherit; }\n</style>\n<p>Body text</p>\n<form><input value=\"Search\"> <button>Go</button></form>\n<div class=\"footer\">© 2026 · <a href=\"#\">Privacy</a></div>",
"deeper": "<p>Inherited values come from the parent's <em>computed</em> value: if the parent's font-size is 2em of 16px (32px), children inherit 32px, not \"2em\". Unitless line-height is special: the number itself is inherited and recomputed per element, which is why unitless line-heights are recommended.</p>\n<p>Custom properties (CSS variables, later in this level) inherit too, which is what makes theming with them so powerful: set <code>--brand</code> on a container and everything inside uses it.</p>\n<p><code>all: unset</code> resets every property at once, handy when restyling a button from scratch (remember to restore focus styles).</p>",
"terms": [
[
"inheritance",
"Children taking a parent's value for some properties."
],
[
"inherited property",
"One that inherits by default, like color."
],
[
"inherit / initial / unset / revert",
"Keywords controlling where a value comes from."
],
[
"computed value",
"The resolved value an element passes to its children."
]
],
"mistakes": [
"Expecting borders or backgrounds to inherit.",
"Form controls with a different font from the page.",
"Setting colour on every element instead of once on body."
],
"recap": [
"Text properties inherit; box properties don't.",
"Set typography on body.",
"inherit, initial, unset, revert.",
"font: inherit on form controls."
],
"qs": [
{
"q": "What colour is the span?",
"w": "Inherited through every level.",
"v": "color(\"span\")",
"c": "<style>div { color: green; }</style><div><p><span>x</span></p></div>",
"a": "green"
},
{
"q": "Does the paragraph get a border?",
"w": "Borders don't inherit.",
"v": "css(\"p\", \"border-top-style\")",
"c": "<style>div { border: 2px solid red; }</style><div><p>x</p></div>",
"a": "none"
},
{
"q": "What colour is the link?",
"w": "inherit takes the parent's colour.",
"v": "color(\"a\")",
"c": "<style>div { color: teal; } a { color: inherit; }</style><div><a href=\"#\">x</a></div>",
"a": "teal"
},
{
"q": "Which of these is inherited by default?",
"w": "Text properties inherit.",
"o": [
"font-family",
"padding",
"background"
],
"a": 0
},
{
"q": "Which keyword resets a property to the browser's default style?",
"w": "initial is the spec default, often different.",
"o": [
"revert",
"initial",
"inherit"
],
"a": 0
},
{
"q": "What size is the span, in pixels?",
"w": "font-size inherits.",
"v": "String(px(\"span\", \"font-size\"))",
"c": "<style>div { font-size: 20px; }</style><div><span>x</span></div>",
"a": "20"
}
]
},
{
"t": "Pseudo-classes: states and positions",
"m": 16,
"b": "<p><strong>Pseudo-classes</strong> select elements in a particular state or position, written with a colon:</p>\n<ul><li>User interaction: <code>:hover</code>, <code>:active</code> (being pressed), <code>:focus</code>, <code>:focus-visible</code> (focused by keyboard: the right place for focus rings), <code>:focus-within</code> (something inside is focused).</li><li>Links: <code>:visited</code>, <code>:any-link</code>.</li><li>Forms: <code>:checked</code>, <code>:disabled</code>, <code>:required</code>, <code>:invalid</code>, <code>:user-invalid</code>, <code>:placeholder-shown</code>.</li><li>Structure: <code>:first-child</code>, <code>:last-child</code>, <code>:nth-child(2)</code>, <code>:nth-child(odd)</code>, <code>:nth-child(3n)</code>, <code>:nth-of-type()</code>, <code>:only-child</code>, <code>:empty</code>.</li><li>Others: <code>:root</code> (the html element), <code>:target</code> (the element the URL fragment points to).</li></ul>\n<p>Pseudo-classes count as classes for specificity (0, 1, 0).</p>",
"ex": "<style>\n  li:nth-child(odd) { background: #f4f1ea; }\n  li:first-child { font-weight: bold; }\n  li:last-child { color: gray; }\n  a:hover { color: tomato; }\n  button:focus-visible { outline: 3px solid dodgerblue; outline-offset: 2px; }\n  input:checked + label { text-decoration: line-through; }\n  .field:focus-within { background: lightyellow; }\n</style>\n<ul><li>Squat</li><li>Bench</li><li>Row</li><li>Deadlift</li><li>Optional: core</li></ul>\n<p><a href=\"#\">Hover me</a> <button>Tab to me</button></p>\n<p><input type=\"checkbox\" id=\"t1\" checked><label for=\"t1\">Done task</label></p>\n<div class=\"field\"><label>Focus the input <input></label></div>",
"task": "<p>Style the leaderboard table: zebra stripes with <code>#f4f1ea</code> on even body rows (<code>tbody tr:nth-child(even)</code>); bold text for the first body row; and links that turn <code>tomato</code> on hover and show a <code>3px solid dodgerblue</code> outline on <code>:focus-visible</code>.</p>",
"st": "<table>\n  <tbody>\n    <tr><td>1</td><td><a href=\"#\">Maya</a></td><td>520</td></tr>\n    <tr><td>2</td><td><a href=\"#\">Leo</a></td><td>505</td></tr>\n    <tr><td>3</td><td><a href=\"#\">Sam</a></td><td>470</td></tr>\n    <tr><td>4</td><td><a href=\"#\">Ava</a></td><td>455</td></tr>\n  </tbody>\n</table>",
"ck": "const rows = $$(\"tbody tr\");\nconst bg = (r) => getComputedStyle(r).backgroundColor;\nassert(bg(rows[1]) === \"rgb(244, 241, 234)\" && bg(rows[3]) === \"rgb(244, 241, 234)\" && bg(rows[0]) !== \"rgb(244, 241, 234)\", \"Stripe the even rows with #f4f1ea.\");\nassert(getComputedStyle(rows[0]).fontWeight === \"700\" && getComputedStyle(rows[1]).fontWeight !== \"700\", \"Make only the first row bold.\");\nconst t = rules().map((r) => r.sel + \"{\" + r.text).join(\"\\n\");\nassert(/a:hover/.test(t) && rules().some((r) => /a:hover/.test(r.sel) && /color:\\s*tomato/.test(r.text)), \"Add a:hover { color: tomato; }\");\nassert(rules().some((r) => /a:focus-visible/.test(r.sel) && /outline:\\s*(3px solid dodgerblue|dodgerblue solid 3px)/.test(r.text)), \"Add a:focus-visible { outline: 3px solid dodgerblue; }\");",
"h": "tbody tr:nth-child(even) { background: #f4f1ea; } tbody tr:first-child { font-weight: bold; } a:hover { color: tomato; } a:focus-visible { outline: 3px solid dodgerblue; }",
"s": "<style>\n  tbody tr:nth-child(even) { background: #f4f1ea; }\n  tbody tr:first-child { font-weight: bold; }\n  a:hover { color: tomato; }\n  a:focus-visible { outline: 3px solid dodgerblue; }\n</style>\n<table>\n  <tbody>\n    <tr><td>1</td><td><a href=\"#\">Maya</a></td><td>520</td></tr>\n    <tr><td>2</td><td><a href=\"#\">Leo</a></td><td>505</td></tr>\n    <tr><td>3</td><td><a href=\"#\">Sam</a></td><td>470</td></tr>\n    <tr><td>4</td><td><a href=\"#\">Ava</a></td><td>455</td></tr>\n  </tbody>\n</table>",
"deeper": "<p><code>:nth-child(An+B)</code> counts from 1: <code>2n</code> = even, <code>2n+1</code> = odd, <code>-n+3</code> = the first three, <code>n+4</code> = from the fourth on. The newer <code>:nth-child(2 of .done)</code> counts only elements matching a selector.</p>\n<p>Hover doesn't exist on touch screens (taps trigger it briefly), so never hide essential information behind hover. <code>@media (hover: hover)</code> applies hover effects only on devices with a real pointer (Level 5).</p>\n<p>Link states should be written in \"LVHA\" order (:link, :visited, :hover, :active) because they share specificity and the later one wins.</p>",
"terms": [
[
"pseudo-class",
"A selector for a state or position, like :hover."
],
[
":focus-visible",
"Focus that should show a visible ring (usually keyboard)."
],
[
":nth-child()",
"Selects by position using An+B formulas."
],
[
":checked / :disabled / :invalid",
"Form-state pseudo-classes."
],
[
":root",
"The document's root element (html)."
]
],
"mistakes": [
"Removing focus styles instead of using :focus-visible.",
"Hiding essential content behind :hover.",
"Off-by-one errors with :nth-child (it starts at 1)."
],
"recap": [
"States: :hover, :focus-visible, :checked, :invalid...",
"Positions: :first-child, :nth-child(), :last-child.",
"Pseudo-classes count as classes.",
"Design for keyboard and touch, not just mouse."
],
"qs": [
{
"q": "How many items does li:nth-child(odd) select?",
"w": "Items 1, 3 and 5.",
"v": "$$(\"li:nth-child(odd)\").length",
"c": "<ul><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul>",
"a": "3"
},
{
"q": "Which item does li:nth-child(3n) select first?",
"w": "Positions 3 and 6.",
"v": "$(\"li:nth-child(3n)\").textContent",
"c": "<ul><li>a</li><li>b</li><li>c</li><li>d</li><li>e</li><li>f</li></ul>",
"a": "c"
},
{
"q": "How many items does li:nth-child(-n+2) select?",
"w": "The first two.",
"v": "$$(\"li:nth-child(-n+2)\").length",
"c": "<ul><li>a</li><li>b</li><li>c</li></ul>",
"a": "2"
},
{
"q": "How many checkboxes match :checked?",
"w": "Two are ticked.",
"v": "$$(\":checked\").length",
"c": "<input type=\"checkbox\" checked><input type=\"checkbox\"><input type=\"checkbox\" checked>",
"a": "2"
},
{
"q": "Which pseudo-class is best for keyboard focus rings?",
"w": "It avoids rings on mouse clicks.",
"o": [
":focus-visible",
":hover",
":active"
],
"a": 0
},
{
"q": "What specificity does :hover add?",
"w": "Pseudo-classes count as classes.",
"o": [
"The same as a class (0, 1, 0)",
"The same as an id",
"None"
],
"a": 0
}
]
},
{
"t": "Pseudo-elements",
"m": 12,
"b": "<p><strong>Pseudo-elements</strong> style a <em>part</em> of an element, or insert decorative content, written with two colons:</p>\n<ul><li><code>::before</code> and <code>::after</code>: insert generated content as the first or last child, using the <code>content</code> property (required, even if empty: <code>content: \"\"</code>). Great for icons, decorative lines, badges and quotes.</li><li><code>::first-letter</code> (drop caps) and <code>::first-line</code>.</li><li><code>::marker</code>: list bullets and numbers.</li><li><code>::placeholder</code>: placeholder text in inputs.</li><li><code>::selection</code>: highlighted text when the user selects it.</li><li><code>::backdrop</code>: behind a modal dialog.</li></ul>\n<p>Generated content is decorative: screen readers may read it inconsistently, and users can't select it. Never put essential information in <code>content</code>.</p>",
"ex": "<style>\n  .new::after { content: \"NEW\"; margin-left: 6px; font-size: 0.7em; background: tomato; color: white; padding: 1px 6px; border-radius: 999px; }\n  .quote::before { content: \"\\201C\"; font-size: 2em; color: teal; vertical-align: -0.3em; }\n  .drop::first-letter { font-size: 2.5em; float: left; line-height: 1; margin-right: 4px; color: teal; }\n  li::marker { color: tomato; }\n  ::selection { background: gold; }\n  input::placeholder { color: #999; font-style: italic; }\n</style>\n<h3 class=\"new\">Meal planner</h3>\n<p class=\"quote\">Discipline is choosing what you want most over what you want now.</p>\n<p class=\"drop\">Drop caps add a classic magazine feel to the first paragraph of an article.</p>\n<ul><li>Red markers</li><li>via ::marker</li></ul>\n<input placeholder=\"Styled placeholder\">",
"task": "<p>Add a decorative divider after each <code>h2</code> using <code>::after</code>: an empty <code>content: \"\"</code>, <code>display: block</code>, width <code>48px</code>, height <code>4px</code>, background <code>teal</code>, and a <code>8px</code> top margin. Also colour list markers <code>teal</code>.</p>",
"st": "<h2>Warm-up</h2>\n<ul><li>5 min bike</li><li>Leg swings</li></ul>\n<h2>Main lifts</h2>",
"ck": "const a = getComputedStyle($(\"h2\"), \"::after\");\nassert(a.content === '\"\"', \"Give h2::after content: \\\"\\\".\");\nassert(a.display === \"block\" && a.width === \"48px\" && a.height === \"4px\", \"Make it display: block, 48px wide, 4px tall.\");\nassert(a.backgroundColor === \"rgb(0, 128, 128)\" && a.marginTop === \"8px\", \"Give it a teal background and an 8px top margin.\");\nassert(getComputedStyle($(\"li\"), \"::marker\").color === \"rgb(0, 128, 128)\", \"Make li::marker teal.\");",
"h": "h2::after { content: \"\"; display: block; width: 48px; height: 4px; background: teal; margin-top: 8px; } li::marker { color: teal; }",
"s": "<style>\n  h2::after { content: \"\"; display: block; width: 48px; height: 4px; background: teal; margin-top: 8px; }\n  li::marker { color: teal; }\n</style>\n<h2>Warm-up</h2>\n<ul><li>5 min bike</li><li>Leg swings</li></ul>\n<h2>Main lifts</h2>",
"deeper": "<p>Pseudo-elements don't exist in the DOM, so JavaScript can't select them, but <code>getComputedStyle(el, \"::after\")</code> reads their styles (exactly how this lesson checks your work).</p>\n<p><code>content</code> can include <code>attr()</code> to show an attribute value (<code>a::after { content: \" (\" attr(href) \")\"; }</code> in print styles) and counters for custom numbering.</p>\n<p>The old single-colon syntax (<code>:before</code>) still works for the original four pseudo-elements, but two colons distinguish pseudo-elements from pseudo-classes.</p>",
"terms": [
[
"pseudo-element",
"A selector for part of an element, like ::before."
],
[
"",
"before / ::after :: Generated content at the start or end of an element."
],
[
"content",
"The property that creates generated content."
],
[
"",
"marker :: A list item's bullet or number."
]
],
"mistakes": [
"Forgetting content, so ::before/::after never appear.",
"Putting essential text in generated content.",
"Expecting JavaScript to select pseudo-elements."
],
"recap": [
"::before/::after need content (even \"\").",
"::first-letter, ::marker, ::placeholder, ::selection.",
"Decoration only, not essential content.",
"getComputedStyle can read them."
],
"qs": [
{
"q": "What content does the ::before have?",
"w": "Quotes included in the computed value.",
"v": "getComputedStyle($(\"p\"), \"::before\").content",
"c": "<style>p::before { content: \"→ \"; }</style><p>x</p>",
"a": "\"→ \""
},
{
"q": "Is the ::after rendered here?",
"w": "Without content, it doesn't exist.",
"v": "getComputedStyle($(\"p\"), \"::after\").content",
"c": "<style>p::after { background: red; width: 10px; }</style><p>x</p>",
"a": "none"
},
{
"q": "Which pseudo-element styles list bullets?",
"w": "Colour, size and content.",
"o": [
"::marker",
"::bullet",
"::before"
],
"a": 0
},
{
"q": "How many colons do pseudo-elements use in modern CSS?",
"w": "::before, :hover has one.",
"a": [
"2",
"two"
]
},
{
"q": "Can screen readers rely on ::before text?",
"w": "Generated content is decorative.",
"o": [
"Not reliably; keep essential content in HTML",
"Yes, always"
],
"a": 0
},
{
"q": "Which pseudo-element styles text the user highlights?",
"w": "Background and colour.",
"a": "::selection"
}
]
},
{
"t": "Attribute selectors",
"m": 12,
"b": "<p>Attribute selectors match elements by their attributes:</p>\n<ul><li><code>[disabled]</code>: has the attribute.</li><li><code>[type=\"email\"]</code>: exact value.</li><li><code>[href^=\"https\"]</code>: starts with. <code>[href$=\".pdf\"]</code>: ends with. <code>[href*=\"youtube\"]</code>: contains.</li><li><code>[class~=\"card\"]</code>: one of the space-separated words. <code>[lang|=\"en\"]</code>: <code>en</code> or <code>en-...</code>.</li><li>Add <code> i</code> for case-insensitive: <code>[href$=\".pdf\" i]</code>.</li></ul>\n<p>Useful for styling by state without extra classes: external links, file types, ARIA states (<code>[aria-expanded=\"true\"]</code>, <code>[aria-current=\"page\"]</code>) and data attributes (<code>[data-status=\"paid\"]</code>). Styling by ARIA state keeps the visual and accessible states in sync.</p>",
"ex": "<style>\n  a[href^=\"http\"]::after { content: \" ↗\"; }\n  a[href$=\".pdf\" i]::after { content: \" (PDF)\"; color: tomato; }\n  [data-status=\"paid\"] { color: green; }\n  [data-status=\"overdue\"] { color: tomato; font-weight: bold; }\n  nav a[aria-current=\"page\"] { font-weight: bold; text-decoration: underline; }\n</style>\n<p><a href=\"https://developer.mozilla.org\">MDN</a> · <a href=\"plan.PDF\">Training plan</a> · <a href=\"/about\">About</a></p>\n<p><span data-status=\"paid\">Invoice #12: paid</span> · <span data-status=\"overdue\">Invoice #13: overdue</span></p>\n<nav><a href=\"/\" aria-current=\"page\">Home</a> · <a href=\"/plans\">Plans</a></nav>",
"task": "<p>Without adding classes: make links ending in <code>.pdf</code> (case-insensitive) <code>tomato</code>; give inputs of type <code>email</code> a <code>2px solid teal</code> border; make elements with <code>data-level=\"hard\"</code> bold; and style the nav link with <code>aria-current=\"page\"</code> with a <code>teal</code> colour.</p>",
"st": "<p><a href=\"guide.pdf\">Guide</a> <a href=\"SCAN.PDF\">Scan</a> <a href=\"notes.html\">Notes</a></p>\n<input type=\"email\"> <input type=\"text\">\n<p data-level=\"hard\">Burpees</p><p data-level=\"easy\">Walking</p>\n<nav><a href=\"/\" aria-current=\"page\">Home</a> <a href=\"/log\">Log</a></nav>",
"ck": "const links = $$(\"p a\");\nassert(color('a[href=\"guide.pdf\"]') === \"tomato\" && color('a[href=\"SCAN.PDF\"]') === \"tomato\" && color('a[href=\"notes.html\"]') !== \"tomato\", \"Make .pdf links tomato, case-insensitively ([href$=\\\".pdf\\\" i]).\");\nassert(css('input[type=\"email\"]', \"border-top-width\") === \"2px\" && css('input[type=\"email\"]', \"border-top-color\") === \"rgb(0, 128, 128)\" && css('input[type=\"text\"]', \"border-top-color\") !== \"rgb(0, 128, 128)\", \"Give email inputs a 2px solid teal border.\");\nassert(css('[data-level=\"hard\"]', \"font-weight\") === \"700\" && css('[data-level=\"easy\"]', \"font-weight\") !== \"700\", \"Make data-level=\\\"hard\\\" bold.\");\nassert(color('[aria-current=\"page\"]') === \"teal\" && color('nav a:not([aria-current])') !== \"teal\", \"Make the aria-current=\\\"page\\\" link teal.\");\nassert(!$(\".pdf, .hard, .current\"), \"Use attribute selectors, not new classes.\");",
"h": "a[href$=\".pdf\" i] { color: tomato; } input[type=\"email\"] { border: 2px solid teal; } [data-level=\"hard\"] { font-weight: bold; } [aria-current=\"page\"] { color: teal; }",
"s": "<style>\n  a[href$=\".pdf\" i] { color: tomato; }\n  input[type=\"email\"] { border: 2px solid teal; }\n  [data-level=\"hard\"] { font-weight: bold; }\n  nav a[aria-current=\"page\"] { color: teal; }\n</style>\n<p><a href=\"guide.pdf\">Guide</a> <a href=\"SCAN.PDF\">Scan</a> <a href=\"notes.html\">Notes</a></p>\n<input type=\"email\"> <input type=\"text\">\n<p data-level=\"hard\">Burpees</p><p data-level=\"easy\">Walking</p>\n<nav><a href=\"/\" aria-current=\"page\">Home</a> <a href=\"/log\">Log</a></nav>",
"deeper": "<p>Attribute selectors have class-level specificity (0, 1, 0). <code>[id=\"x\"]</code> is a handy way to target an id with class-level specificity instead of id-level.</p>\n<p>Styling components by data or ARIA attributes (<code>[data-variant=\"primary\"]</code>, <code>[aria-pressed=\"true\"]</code>) is common in design systems: JavaScript toggles one attribute and the styling and accessibility update together.</p>\n<p><code>aria-current=\"page\"</code> tells screen readers which navigation link is the current page; styling the same attribute guarantees visual and spoken state never disagree.</p>",
"terms": [
[
"attribute selector",
"Matches elements by attribute presence or value."
],
[
"^= / $= / *=",
"Starts with / ends with / contains."
],
[
"i flag",
"Makes the value match case-insensitive."
],
[
"data attribute",
"A custom data-* attribute."
],
[
"aria-current",
"Marks the current item in a set, like the current page."
]
],
"mistakes": [
"Forgetting quotes or the i flag for file extensions.",
"Adding classes for states that attributes already express.",
"Styling visual state that disagrees with ARIA state."
],
"recap": [
"[attr], [attr=\"v\"], ^=, $=, *=, ~=, |=.",
"Case-insensitive with i.",
"Style data-* and ARIA states directly.",
"Specificity like a class."
],
"qs": [
{
"q": "How many links does a[href^=\"https\"] select?",
"w": "http:// doesn't start with https.",
"v": "$$('a[href^=\"https\"]').length",
"c": "<a href=\"https://a.com\">1</a><a href=\"http://b.com\">2</a><a href=\"https://c.com\">3</a>",
"a": "2"
},
{
"q": "How many links does a[href$=\".pdf\"] select?",
"w": "Case-sensitive without i; c ends in .html.",
"v": "$$('a[href$=\".pdf\"]').length",
"c": "<a href=\"a.pdf\">1</a><a href=\"b.PDF\">2</a><a href=\"c.pdf.html\">3</a>",
"a": "1"
},
{
"q": "How many elements does [data-done] select?",
"w": "Presence only; the value doesn't matter.",
"v": "$$(\"[data-done]\").length",
"c": "<li data-done>a</li><li data-done=\"false\">b</li><li>c</li>",
"a": "2"
},
{
"q": "Which selector matches links containing \"youtube\" anywhere?",
"w": "*= means contains.",
"o": [
"a[href*=\"youtube\"]",
"a[href^=\"youtube\"]",
"a[href~=\"youtube\"]"
],
"a": 0
},
{
"q": "What specificity does an attribute selector have?",
"w": "(0, 1, 0).",
"o": [
"The same as a class",
"The same as an id",
"Zero"
],
"a": 0
},
{
"q": "Which attribute marks the current page's link for screen readers?",
"w": "Style it too.",
"a": [
"aria-current",
"aria-current=\"page\""
]
}
]
},
{
"t": "Modern selectors: :is, :where, :not and :has",
"m": 14,
"b": "<p>Four functional pseudo-classes make selectors shorter and more powerful:</p>\n<ul><li><code>:is(a, b)</code>: matches any of the list. <code>:is(h1, h2, h3) a</code> replaces three selectors. Takes the specificity of its most specific argument.</li><li><code>:where(a, b)</code>: the same, but with <strong>zero specificity</strong>, perfect for defaults that are easy to override.</li><li><code>:not(x)</code>: everything except. <code>li:not(:last-child)</code> adds a separator to all but the last.</li><li><code>:has(x)</code>: the \"parent selector\": matches elements that contain (or are followed by) something. <code>.card:has(img)</code> styles cards that contain an image; <code>form:has(:user-invalid)</code> styles a form with errors; <code>label:has(+ input:required)</code> styles labels of required inputs.</li></ul>\n<p><code>:has()</code> was the most-requested CSS feature for twenty years; it shipped in all major browsers in 2023 and removes the need for a lot of JavaScript.</p>",
"ex": "<style>\n  :is(h2, h3):hover { color: teal; }\n  :where(ul.clean) { list-style: none; padding: 0; }\n  .clean li:not(:last-child) { border-bottom: 1px solid #ddd; }\n  .card { padding: 10px; border: 1px solid #ddd; margin: 6px 0; border-radius: 10px; }\n  .card:has(img) { background: #eef7f5; }\n  .card:has(input:checked) { border-color: teal; }\n</style>\n<h2>Hover me</h2><h3>Me too</h3>\n<ul class=\"clean\"><li>One</li><li>Two</li><li>Three (no border)</li></ul>\n<div class=\"card\"><img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Ccircle cx='10' cy='10' r='10' fill='teal'/%3E%3C/svg%3E\" alt=\"\" width=\"20\" height=\"20\"> Card with an image</div>\n<label class=\"card\"><input type=\"checkbox\"> Tick me: the border turns teal</label>",
"task": "<p>Using modern selectors only (no new classes): give every <code>.task</code> that contains a checked checkbox the colour <code>gray</code> and <code>line-through</code> text decoration (<code>:has()</code>); add a <code>1px solid #ddd</code> bottom border to every <code>.task</code> except the last one (<code>:not(:last-child)</code>); and make the headings <code>h2</code> and <code>h3</code> inside <code>.list</code> teal using <code>:is()</code>.</p>",
"st": "<div class=\"list\">\n  <h2>Today</h2>\n  <label class=\"task\"><input type=\"checkbox\" checked> Meal prep</label>\n  <label class=\"task\"><input type=\"checkbox\"> Chem homework</label>\n  <h3>Later</h3>\n  <label class=\"task\"><input type=\"checkbox\"> Laundry</label>\n</div>",
"ck": "const t = $$(\".task\");\nassert(getComputedStyle(t[0]).color === \"rgb(128, 128, 128)\" && /line-through/.test(getComputedStyle(t[0]).textDecorationLine), \"Use .task:has(input:checked) for gray, line-through.\");\nassert(getComputedStyle(t[1]).color !== \"rgb(128, 128, 128)\", \"Only checked tasks should be gray.\");\n$$(\"input\")[1].checked = true;\nassert(getComputedStyle(t[1]).color === \"rgb(128, 128, 128)\", \"The style should follow the checkbox (use :has).\");\n$$(\"input\")[1].checked = false;\nassert(rules().some((r) => /:has\\(/.test(r.sel)), \"Use :has().\");\nconst last = t[t.length - 1];\nassert(css(\".task:last-child\", \"border-bottom-style\") === \"none\" && getComputedStyle(t[0]).borderBottomStyle === \"solid\" && getComputedStyle(t[0]).borderBottomColor === \"rgb(221, 221, 221)\", \"Give all but the last .task a 1px solid #ddd bottom border.\");\nassert(color(\".list h2\") === \"teal\" && color(\".list h3\") === \"teal\" && rules().some((r) => /:is\\(/.test(r.sel)), \"Use .list :is(h2, h3) to make both headings teal.\");",
"h": ".task:has(input:checked) { color: gray; text-decoration: line-through; } .task:not(:last-child) { border-bottom: 1px solid #ddd; } .list :is(h2, h3) { color: teal; }",
"s": "<style>\n  .task { display: block; padding: 6px 0; }\n  .task:has(input:checked) { color: gray; text-decoration: line-through; }\n  .task:not(:last-child) { border-bottom: 1px solid #ddd; }\n  .list :is(h2, h3) { color: teal; }\n</style>\n<div class=\"list\">\n  <h2>Today</h2>\n  <label class=\"task\"><input type=\"checkbox\" checked> Meal prep</label>\n  <label class=\"task\"><input type=\"checkbox\"> Chem homework</label>\n  <h3>Later</h3>\n  <label class=\"task\"><input type=\"checkbox\"> Laundry</label>\n</div>",
"deeper": "<p>Look carefully at the HTML: the h3 sits between tasks, so the second task isn't the last child of <code>.list</code> either; <code>:not(:last-child)</code> correctly gives it a border. <code>:last-of-type</code> would count by tag name (label), which here gives the same result.</p>\n<p><code>:has()</code> can look at following siblings too: <code>h2:has(+ p)</code> selects h2s directly followed by a paragraph. Combined with <code>:not</code> it expresses \"cards without images\": <code>.card:not(:has(img))</code>.</p>\n<p>Performance worries about :has() were the reason it took so long; browser engineers solved it with clever invalidation. Use it freely, but avoid extremely broad patterns like <code>*:has(*)</code>.</p>",
"terms": [
[
":is()",
"Matches any selector in its list; takes the highest specificity."
],
[
":where()",
"Like :is() with zero specificity."
],
[
":not()",
"Matches elements that don't match its argument."
],
[
":has()",
"Matches elements containing (or followed by) something."
]
],
"mistakes": [
"Using :where() when you need specificity to win.",
"Writing JavaScript to toggle parent classes that :has() can handle.",
"Forgetting :is() takes its most specific argument's specificity."
],
"recap": [
":is() shortens lists; :where() adds zero specificity.",
":not() excludes; :has() looks inside.",
":has() enables parent and sibling-aware styling.",
"All four are supported in modern browsers."
],
"qs": [
{
"q": "How many items does li:not(.done) select?",
"w": "Everything except .done.",
"v": "$$(\"li:not(.done)\").length",
"c": "<ul><li class=\"done\">a</li><li>b</li><li>c</li></ul>",
"a": "2"
},
{
"q": "How many cards does .card:has(img) select?",
"w": "Any depth inside.",
"v": "$$(\".card:has(img)\").length",
"c": "<div class=\"card\"><img alt=\"\"></div><div class=\"card\"><p>x</p></div><div class=\"card\"><p><img alt=\"\"></p></div>",
"a": "2"
},
{
"q": "What colour is the heading?",
"w": ":where() has zero specificity.",
"v": "color(\"h2\")",
"c": "<style>:where(h2) { color: red; } h2 { color: blue; }</style><h2>x</h2>",
"a": "blue"
},
{
"q": "What colour is the heading?",
"w": ":is() takes the specificity of #t, an id.",
"v": "color(\"h2\")",
"c": "<style>:is(#t, h2) { color: red; } h2.x { color: blue; }</style><h2 class=\"x\">x</h2>",
"a": "red"
},
{
"q": "Which selector is the \"parent selector\"?",
"w": ".card:has(img).",
"o": [
":has()",
":parent()",
":where()"
],
"a": 0
},
{
"q": "Which pseudo-class gives zero specificity?",
"w": "Great for easily overridden defaults.",
"o": [
":where()",
":is()",
":not()"
],
"a": 0
}
]
},
{
"t": "Custom properties (CSS variables)",
"m": 16,
"b": "<p><strong>Custom properties</strong> store values you reuse: colours, spacing, fonts, radii. Define them with a <code>--</code> name and read them with <code>var()</code>:</p>\n<pre><code>:root {\n  --brand: #1f6f5c;\n  --radius: 12px;\n  --space-4: 1rem;\n}\n.btn { background: var(--brand); border-radius: var(--radius); padding: var(--space-4); }</code></pre>\n<ul><li>Declared on <code>:root</code>, they're available everywhere; they <strong>inherit</strong>, so redefining one on a container changes everything inside it.</li><li><code>var(--name, fallback)</code> supplies a default.</li><li>They're live: JavaScript can change them (<code>el.style.setProperty('--brand', 'tomato')</code>) and every use updates instantly.</li><li>They work inside <code>calc()</code>: <code>padding: calc(var(--space-4) * 2)</code>.</li></ul>\n<p>Variables are the foundation of themes and design systems: one place to change a brand colour, a dark mode that swaps a dozen variables, or component variants.</p>",
"ex": "<style>\n  :root { --brand: #1f6f5c; --radius: 12px; --gap: 12px; }\n  .btn { background: var(--brand); color: white; border: 0; border-radius: var(--radius); padding: 10px 16px; margin: 4px; }\n  .danger { --brand: #c0392b; }\n  .big { --radius: 999px; padding: calc(var(--gap) * 1.5) calc(var(--gap) * 3); }\n  .muted { color: var(--text-muted, gray); }\n</style>\n<button class=\"btn\">Brand</button>\n<button class=\"btn danger\">Danger (overrides --brand)</button>\n<button class=\"btn big\">Big pill</button>\n<p class=\"muted\">Fallback colour because --text-muted isn't defined.</p>",
"task": "<p>Refactor to variables: on <code>:root</code> define <code>--accent: #e34c26</code>, <code>--radius: 10px</code> and <code>--pad: 16px</code>; use them for <code>.card</code> (border colour <code>var(--accent)</code> on a 2px solid border, radius, padding); and create a <code>.card.calm</code> variant that only overrides <code>--accent</code> to <code>teal</code>.</p>",
"st": "<style>\n  .card { border: 2px solid #e34c26; border-radius: 10px; padding: 16px; margin: 8px 0; }\n</style>\n<div class=\"card\">Default card</div>\n<div class=\"card calm\">Calm card</div>",
"ck": "const root = getComputedStyle(document.documentElement);\nassert(root.getPropertyValue(\"--accent\").trim() === \"#e34c26\" && root.getPropertyValue(\"--radius\").trim() === \"10px\" && root.getPropertyValue(\"--pad\").trim() === \"16px\", \"Define --accent, --radius and --pad on :root.\");\nassert(rules().some((r) => r.sel === \".card\" && /var\\(--accent\\)/.test(r.text) && /var\\(--radius\\)/.test(r.text) && /var\\(--pad\\)/.test(r.text)), \"Use var(--accent), var(--radius) and var(--pad) in .card.\");\nconst cards = $$(\".card\");\nassert(getComputedStyle(cards[0]).borderTopColor === \"rgb(227, 76, 38)\" && getComputedStyle(cards[1]).borderTopColor === \"rgb(0, 128, 128)\", \"The calm card's border should be teal via --accent.\");\nassert(rules().some((r) => /\\.card\\.calm|\\.calm\\.card/.test(r.sel) && /--accent:\\s*teal/.test(r.text) && !/border/.test(r.text)), \"Make .card.calm only override --accent.\");",
"h": ":root { --accent: #e34c26; --radius: 10px; --pad: 16px; } .card { border: 2px solid var(--accent); border-radius: var(--radius); padding: var(--pad); } .card.calm { --accent: teal; }",
"s": "<style>\n  :root { --accent: #e34c26; --radius: 10px; --pad: 16px; }\n  .card { border: 2px solid var(--accent); border-radius: var(--radius); padding: var(--pad); margin: 8px 0; }\n  .card.calm { --accent: teal; }\n</style>\n<div class=\"card\">Default card</div>\n<div class=\"card calm\">Calm card</div>",
"deeper": "<p>Unlike Sass variables (compiled away), custom properties exist at runtime in the browser, cascade, inherit and respond to media queries and JavaScript. That's why modern design systems (and tools like Tailwind v4) are built on them.</p>\n<p><code>@property</code> registers a custom property with a type: <code>@property --angle { syntax: \"&lt;angle&gt;\"; inherits: false; initial-value: 0deg; }</code>. Registered properties can be animated smoothly, enabling effects like animated gradients.</p>\n<p>An invalid variable value doesn't fall back to an earlier declaration; the property becomes \"invalid at computed-value time\" and resets to its initial or inherited value, a subtle debugging trap.</p>",
"terms": [
[
"custom property",
"A --named value defined in CSS."
],
[
"var()",
"Reads a custom property, with an optional fallback."
],
[
":root",
"Where global variables are usually declared."
],
[
"calc()",
"Arithmetic on CSS values."
],
[
"design token",
"A named design decision, like --brand or --space-4."
]
],
"mistakes": [
"Hard-coding the same colour in dozens of rules.",
"Forgetting the -- prefix or var().",
"Expecting a missing variable to fall back to an earlier declaration."
],
"recap": [
"name: value; use with var(--name, fallback).",
"Define globals on :root; override on containers.",
"Inherited and live: perfect for themes.",
"Works with calc() and JavaScript."
],
"qs": [
{
"q": "What colour is the paragraph?",
"w": "var() reads the variable.",
"v": "color(\"p\")",
"c": "<style>:root { --c: teal; } p { color: var(--c); }</style><p>x</p>",
"a": "teal"
},
{
"q": "What colour is the paragraph?",
"w": "The nearest definition wins (inheritance).",
"v": "color(\"p\")",
"c": "<style>:root { --c: teal; } .box { --c: tomato; } p { color: var(--c); }</style><div class=\"box\"><p>x</p></div>",
"a": "tomato"
},
{
"q": "What colour is the paragraph?",
"w": "The fallback.",
"v": "color(\"p\")",
"c": "<style>p { color: var(--missing, purple); }</style><p>x</p>",
"a": "purple"
},
{
"q": "What is the paragraph's padding in pixels?",
"w": "calc works with variables.",
"v": "String(px(\"p\", \"padding-top\"))",
"c": "<style>:root { --s: 8px; } p { padding: calc(var(--s) * 3); }</style><p>x</p>",
"a": "24"
},
{
"q": "Where are global variables usually defined?",
"w": "The html element.",
"o": [
":root",
"body only",
"In a JavaScript file"
],
"a": 0
},
{
"q": "Can JavaScript change a CSS variable at runtime?",
"w": "Unlike Sass variables.",
"o": [
"Yes, with style.setProperty",
"No, they're compiled away"
],
"a": 0
}
]
},
{
"t": "Cascade layers and resets",
"m": 12,
"b": "<p>Every browser applies default styles (margins on body and headings, list padding, link colours). Most projects start with a <strong>reset</strong> or <strong>normalise</strong> stylesheet to make defaults consistent and sensible:</p>\n<pre><code>*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; }\nimg, picture, video, svg { display: block; max-width: 100%; }\nbutton, input, select, textarea { font: inherit; }</code></pre>\n<p><strong>Cascade layers</strong> (<code>@layer</code>) organise styles by priority <em>regardless of specificity</em>. Declare the order once; later layers beat earlier ones even with weaker selectors:</p>\n<pre><code>@layer reset, base, components, utilities;\n@layer components { #nav .link { color: navy; } }\n@layer utilities { .text-red { color: red; } }   /* wins, despite lower specificity */</code></pre>\n<p>Unlayered styles beat all layers. Layers let third-party CSS, your components and utility classes coexist without specificity wars.</p>",
"ex": "<style>\n  @layer reset, components, utilities;\n  @layer reset { body { margin: 0; } h1 { margin: 0; } }\n  @layer components { #hero .title { color: navy; font-size: 2rem; } }\n  @layer utilities { .text-teal { color: teal; } }\n</style>\n<div id=\"hero\"><h1 class=\"title text-teal\">Teal wins: the utilities layer beats an id selector in an earlier layer.</h1></div>",
"task": "<p>Declare the layer order <code>@layer base, components, overrides;</code>. In <code>base</code>, set paragraphs to <code>gray</code>. In <code>components</code>, set <code>#feed .post p</code> to <code>navy</code>. In <code>overrides</code>, make <code>.highlight</code> <code>tomato</code>, so the highlighted paragraph is tomato even though the component selector is more specific.</p>",
"st": "<div id=\"feed\"><div class=\"post\"><p>Normal post</p><p class=\"highlight\">Highlighted post</p></div></div>\n<p>Outside the feed</p>",
"ck": "const ps = $$(\"p\");\nassert(getComputedStyle(ps[0]).color === \"rgb(0, 0, 128)\", \"In the components layer, make #feed .post p navy.\");\nassert(getComputedStyle(ps[1]).color === \"rgb(255, 99, 71)\", \"In the overrides layer, make .highlight tomato. It's \" + named(getComputedStyle(ps[1]).color));\nassert(getComputedStyle(ps[2]).color === \"rgb(128, 128, 128)\", \"In the base layer, make paragraphs gray.\");\nconst sheet = $(\"style\") && $(\"style\").textContent;\nassert(/@layer\\s+base\\s*,\\s*components\\s*,\\s*overrides\\s*;/.test(sheet), \"Declare: @layer base, components, overrides;\");",
"h": "@layer base, components, overrides; @layer base { p { color: gray; } } @layer components { #feed .post p { color: navy; } } @layer overrides { .highlight { color: tomato; } }",
"s": "<style>\n  @layer base, components, overrides;\n  @layer base { p { color: gray; } }\n  @layer components { #feed .post p { color: navy; } }\n  @layer overrides { .highlight { color: tomato; } }\n</style>\n<div id=\"feed\"><div class=\"post\"><p>Normal post</p><p class=\"highlight\">Highlighted post</p></div></div>\n<p>Outside the feed</p>",
"deeper": "<p>Popular starting points: modern-normalize, Andy Bell's \"A (more) Modern CSS Reset\", and Josh Comeau's custom reset. They're short; read them line by line to learn why each rule exists.</p>\n<p>Layers flip the usual rule for <code>!important</code>: important declarations in <em>earlier</em> layers beat those in later ones, so a reset layer can protect essentials.</p>\n<p>Frameworks use layers: Tailwind CSS v4 puts its base, components and utilities into named layers, so your own unlayered CSS always wins when you need it to.</p>",
"terms": [
[
"reset stylesheet",
"Rules that neutralise inconsistent browser defaults."
],
[
"@layer",
"Groups rules into cascade layers with explicit priority."
],
[
"layer order",
"Later layers beat earlier ones, regardless of specificity."
],
[
"unlayered styles",
"Rules outside any layer; they beat layered ones."
]
],
"mistakes": [
"Fighting browser defaults rule by rule without a reset.",
"Forgetting unlayered CSS beats every layer.",
"Declaring layers in a different order than intended."
],
"recap": [
"Start projects with a small reset.",
"@layer a, b, c sets priority: c beats b beats a.",
"Layers beat specificity; unlayered beats layers.",
"Great for third-party CSS and utilities."
],
"qs": [
{
"q": "What colour is the paragraph?",
"w": "The later layer wins regardless of specificity.",
"v": "color(\"p\")",
"c": "<style>@layer a, b; @layer a { #x { color: red; } } @layer b { p { color: blue; } }</style><p id=\"x\">t</p>",
"a": "blue"
},
{
"q": "What colour is the paragraph?",
"w": "Unlayered styles beat layers.",
"v": "color(\"p\")",
"c": "<style>@layer a { p { color: red; } } p { color: green; }</style><p>t</p>",
"a": "green"
},
{
"q": "What is body's margin after this reset?",
"w": "Browsers default to 8px.",
"v": "css(\"body\", \"margin-top\")",
"c": "<style>body { margin: 0; }</style><p>x</p>",
"a": "0px"
},
{
"q": "In @layer reset, base, utilities; which layer has the highest priority?",
"w": "The last declared.",
"o": [
"utilities",
"reset",
"base"
],
"a": 0
},
{
"q": "Why start with a reset?",
"w": "Consistent starting point.",
"o": [
"Browsers have different, inconvenient defaults",
"CSS doesn't work without one",
"It makes pages load faster"
],
"a": 0
},
{
"q": "Which rule makes width include padding and border everywhere?",
"w": "box-sizing doesn't inherit by default.",
"o": [
"*, *::before, *::after { box-sizing: border-box; }",
"body { box-sizing: border-box; }",
"html { width: border-box; }"
],
"a": 0
}
]
},
{
"t": "Level project: a themeable page with dark mode",
"m": 35,
"project": true,
"b": "<p>Build a small themed page driven entirely by custom properties, with a dark theme. Requirements:</p>\n<ul><li>On <code>:root</code>: <code>--bg: #ffffff</code>, <code>--text: #1d1d1b</code>, <code>--accent: #1f6f5c</code>, <code>--card: #f4f1ea</code>.</li><li>A <code>[data-theme=\"dark\"]</code> rule (applied to <code>html</code>) redefining them: <code>--bg: #121212</code>, <code>--text: #f2f2f2</code>, <code>--accent: #5fc4a8</code>, <code>--card: #1e1e1e</code>.</li><li><code>body</code> uses <code>var(--bg)</code> and <code>var(--text)</code>; <code>.card</code> uses <code>var(--card)</code>; links and <code>h1</code> use <code>var(--accent)</code>.</li><li>A <code>@media (prefers-color-scheme: dark)</code> block that applies the dark values when the user's system is dark (so it follows the iPhone/Mac setting automatically).</li></ul>\n<p>The checker switches <code>data-theme=\"dark\"</code> on and off to verify both themes.</p>",
"ex": "<style>\n  :root { --bg: white; --text: black; }\n  [data-theme=\"dark\"] { --bg: black; --text: white; }\n  .demo { background: var(--bg); color: var(--text); padding: 12px; }\n</style>\n<div class=\"demo\">Light</div>\n<div class=\"demo\" data-theme=\"dark\">Dark: the same rule, different variables</div>",
"task": "<p>Build the themed page.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n<style>\n  body { background: white; color: #1d1d1b; font-family: system-ui, sans-serif; }\n  .card { background: #f4f1ea; padding: 16px; border-radius: 12px; }\n  h1, a { color: #1f6f5c; }\n</style>\n</head>\n<body>\n  <h1>Weekly check-in</h1>\n  <div class=\"card\"><p>Weight trend: down 0.4 lb. <a href=\"#\">See details</a></p></div>\n</body>\n</html>",
"ck": "const root = document.documentElement;\nconst check = (bg, text, accent, card, label) => {\n  assert(css(\"body\", \"background-color\") === bg, label + \": body background should come from --bg.\");\n  assert(css(\"body\", \"color\") === text, label + \": body text should come from --text.\");\n  assert(css(\"h1\", \"color\") === accent && css(\"a\", \"color\") === accent, label + \": h1 and links should use --accent.\");\n  assert(css(\".card\", \"background-color\") === card, label + \": .card should use --card.\");\n};\nroot.removeAttribute(\"data-theme\");\nif (!matchMedia(\"(prefers-color-scheme: dark)\").matches) check(\"rgb(255, 255, 255)\", \"rgb(29, 29, 27)\", \"rgb(31, 111, 92)\", \"rgb(244, 241, 234)\", \"Light theme\");\nroot.setAttribute(\"data-theme\", \"dark\");\ncheck(\"rgb(18, 18, 18)\", \"rgb(242, 242, 242)\", \"rgb(95, 196, 168)\", \"rgb(30, 30, 30)\", \"Dark theme\");\nroot.removeAttribute(\"data-theme\");\nconst all = rules();\nassert(all.some((r) => /prefers-color-scheme:\\s*dark/.test(r.media) && /--bg:\\s*#121212/i.test(r.text)), \"Add @media (prefers-color-scheme: dark) { :root { --bg: #121212; ... } }.\");\nassert(all.some((r) => r.sel === \"body\" && /var\\(--bg\\)/.test(r.text) && /var\\(--text\\)/.test(r.text)), \"body must use var(--bg) and var(--text).\");",
"h": ":root { --bg: ...; } [data-theme=\"dark\"] { --bg: #121212; ... } @media (prefers-color-scheme: dark) { :root { ...dark values... } } body { background: var(--bg); color: var(--text); }",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<style>\n  :root { --bg: #ffffff; --text: #1d1d1b; --accent: #1f6f5c; --card: #f4f1ea; color-scheme: light dark; }\n  @media (prefers-color-scheme: dark) {\n    :root { --bg: #121212; --text: #f2f2f2; --accent: #5fc4a8; --card: #1e1e1e; }\n  }\n  [data-theme=\"dark\"] { --bg: #121212; --text: #f2f2f2; --accent: #5fc4a8; --card: #1e1e1e; }\n  body { background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; }\n  .card { background: var(--card); padding: 16px; border-radius: 12px; }\n  h1, a { color: var(--accent); }\n</style>\n</head>\n<body>\n  <h1>Weekly check-in</h1>\n  <div class=\"card\"><p>Weight trend: down 0.4 lb. <a href=\"#\">See details</a></p></div>\n</body>\n</html>",
"deeper": "<p>Real apps combine both: follow the system by default (the media query), and let users override it with a toggle that sets <code>data-theme</code> on html and saves the choice in localStorage. That's how this app's own theme setting works.</p>\n<p><code>color-scheme: light dark</code> tells the browser your page supports both, so built-in parts (scrollbars, form controls) switch too. The new <code>light-dark(#fff, #121212)</code> function picks a value based on the active scheme in one declaration.</p>\n<p>Dark themes aren't just inverted colours: use dark grays rather than pure black, slightly desaturated accents, and less pure white text, which reduces glare and halation.</p>",
"terms": [
[
"theme",
"A set of design values that can be swapped."
],
[
"prefers-color-scheme",
"A media feature reporting the user's light or dark preference."
],
[
"color-scheme",
"Tells the browser which schemes the page supports."
],
[
"data-theme",
"A conventional attribute for a user-chosen theme."
]
],
"mistakes": [
"Hard-coded colours that ignore the theme variables.",
"Pure black backgrounds and pure white text.",
"Ignoring the user's system preference."
],
"recap": [
"Theme = variables on :root, overridden by [data-theme] and media queries.",
"Components only use var().",
"Follow the system; allow a manual override.",
"color-scheme updates built-in controls."
],
"mac": "<p>On your Mac, switch System Settings → Appearance between Light and Dark with your page open in Safari: it should change instantly. Then add a toggle button with a line of JavaScript: <code>document.documentElement.dataset.theme = document.documentElement.dataset.theme === \"dark\" ? \"\" : \"dark\"</code>.</p>",
"qs": [
{
"q": "What colour is the paragraph?",
"w": "The nearest definition wins.",
"v": "color(\"p\")",
"c": "<style>:root { --t: navy; } [data-theme=\"dark\"] { --t: white; } p { color: var(--t); }</style><div data-theme=\"dark\"><p>x</p></div>",
"a": "white"
},
{
"q": "Which media feature reports the system's dark mode?",
"w": "@media (prefers-color-scheme: dark).",
"o": [
"prefers-color-scheme",
"dark-mode",
"color-theme"
],
"a": 0
},
{
"q": "Which property makes built-in form controls and scrollbars follow the theme?",
"w": "color-scheme: light dark.",
"a": "color-scheme"
},
{
"q": "Why use dark gray (#121212) rather than pure black for dark themes?",
"w": "Softer and easier to read.",
"o": [
"It reduces harsh contrast and glare",
"Pure black isn't allowed",
"It saves battery on all screens"
],
"a": 0
},
{
"q": "What does this declare as the page's supported schemes?",
"w": "Both schemes.",
"v": "css(\"html\", \"color-scheme\")",
"c": "<style>:root { color-scheme: light dark; }</style><p>x</p>",
"a": "light dark"
},
{
"q": "In this project, what do component rules contain instead of colours?",
"w": "Swapping variables re-themes everything.",
"o": [
"var() references to theme variables",
"Hex colours",
"Named colours"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "<style>.a { color: red; } .a { color: blue; }</style><p class=\"a\">x</p>",
"o": [
"blue",
"red"
],
"a": "blue",
"why": "Same specificity: the later rule wins.",
"v": "color(\"p\")"
},
{
"c": "<style>#i { color: red; } .c.c.c { color: blue; }</style><p id=\"i\" class=\"c\">x</p>",
"o": [
"red",
"blue"
],
"a": "red",
"why": "An id beats any number of classes.",
"v": "color(\"p\")"
},
{
"c": "<style>div { color: teal; border: 1px solid; }</style><div><span>x</span></div>",
"o": [
"none",
"solid"
],
"a": "none",
"why": "Borders don't inherit.",
"v": "css(\"span\", \"border-top-style\")"
},
{
"c": "<ul><li>a</li><li>b</li><li>c</li><li>d</li></ul>",
"o": [
"ac",
"bd",
"abcd"
],
"a": "ac",
"why": "Odd positions.",
"v": "$$(\"li:nth-child(2n+1)\").map((l) => l.textContent).join(\"\")"
},
{
"c": "<style>p::before { content: \"★\"; }</style><p>x</p>",
"o": [
"x",
"★x"
],
"a": "x",
"why": "Generated content isn't in the DOM text.",
"v": "$(\"p\").textContent"
},
{
"c": "<style>:root { --s: 4px; } p { margin: calc(var(--s) * 5) 0; }</style><p>x</p>",
"o": [
"20",
"4",
"9"
],
"a": "20",
"why": "4 × 5.",
"v": "String(px(\"p\", \"margin-top\"))"
},
{
"c": "<style>:where(p) { color: red; } p { color: green; }</style><p>x</p>",
"o": [
"green",
"red"
],
"a": "green",
"why": ":where(p) has zero specificity; p has (0,0,1).",
"v": "color(\"p\")"
},
{
"c": "<div class=\"c\"><img alt=\"\"></div><div class=\"c\"></div>",
"o": [
"1",
"2",
"0"
],
"a": "1",
"why": "Only the first contains an image.",
"v": "String($$(\".c:has(img)\").length)"
},
{
"c": "<style>@layer x { .a { color: red; } } p { color: blue; }</style><p class=\"a\">x</p>",
"o": [
"blue",
"red"
],
"a": "blue",
"why": "Unlayered beats layered.",
"v": "color(\"p\")"
},
{
"c": "<style>a[href$=\".pdf\"] { color: red; }</style><a href=\"plan.pdf?v=2\">x</a>",
"o": [
"not red",
"red"
],
"a": "not red",
"why": "The href ends with ?v=2, not .pdf, so $= doesn't match.",
"v": "color(\"a\") === \"red\" ? \"red\" : \"not red\""
}
],
"bugs": [
{
"c": "<style>\n  .btn { color: white; background: teal; }\n  #sidebar button { background: #ddd; }\n</style>\n<div id=\"sidebar\"><button class=\"btn\">Save</button></div>",
"o": "The button should be teal, without !important: increase .btn's specificity enough to win, e.g. #sidebar .btn.",
"tip": "",
"fix": "<style>\n  #sidebar button { background: #ddd; }\n  #sidebar .btn { color: white; background: teal; }\n</style>\n<div id=\"sidebar\"><button class=\"btn\">Save</button></div>",
"v": "css(\".btn\", \"background-color\") === \"rgb(0, 128, 128)\" && !/important/.test($(\"style\").textContent)"
},
{
"c": "<style>\n  h2:after { color: teal; }\n</style>\n<h2>Section</h2>",
"o": "Show a teal \"#\" after every h2.",
"tip": "",
"fix": "<style>\n  h2::after { content: \"#\"; color: teal; }\n</style>\n<h2>Section</h2>",
"v": "getComputedStyle($(\"h2\"), \"::after\").content === '\"#\"'"
},
{
"c": "<style>\n  :root { brand: teal; }\n  p { color: var(--brand); }\n</style>\n<p>x</p>",
"o": "The paragraph should be teal from the --brand variable.",
"tip": "",
"fix": "<style>\n  :root { --brand: teal; }\n  p { color: var(--brand); }\n</style>\n<p>x</p>",
"v": "color(\"p\") === \"teal\""
},
{
"c": "<style>\n  li:nth-child(0) { font-weight: bold; }\n</style>\n<ul><li>First</li><li>Second</li></ul>",
"o": "The first item should be bold (counting starts at 1).",
"tip": "",
"fix": "<style>\n  li:nth-child(1) { font-weight: bold; }\n</style>\n<ul><li>First</li><li>Second</li></ul>",
"v": "css(\"li\", \"font-weight\") === \"700\""
},
{
"c": "<style>\n  .panel { color: navy; }\n  .panel a { color: blue; }\n</style>\n<div class=\"panel\"><a href=\"#\">Link</a></div>",
"o": "Links in the panel should match the panel's text colour.",
"tip": "",
"fix": "<style>\n  .panel { color: navy; }\n  .panel a { color: inherit; }\n</style>\n<div class=\"panel\"><a href=\"#\">Link</a></div>",
"v": "color(\".panel a\") === \"navy\""
},
{
"c": "<style>\n  @layer components, base;\n  @layer base { p { color: gray; } }\n  @layer components { .note { color: teal; } }\n</style>\n<p class=\"note\">x</p>",
"o": "Components should beat base: fix the layer order.",
"tip": "",
"fix": "<style>\n  @layer base, components;\n  @layer base { p { color: gray; } }\n  @layer components { .note { color: teal; } }\n</style>\n<p class=\"note\">x</p>",
"v": "color(\"p\") === \"teal\""
},
{
"c": "<style>\n  input[type=checkbox]:checked label { text-decoration: line-through; }\n</style>\n<input type=\"checkbox\" id=\"a\" checked><label for=\"a\">Done</label>",
"o": "The label right after a checked box should be crossed out (next-sibling combinator).",
"tip": "",
"fix": "<style>\n  input[type=checkbox]:checked + label { text-decoration: line-through; }\n</style>\n<input type=\"checkbox\" id=\"a\" checked><label for=\"a\">Done</label>",
"v": "/line-through/.test(css(\"label\", \"text-decoration-line\"))"
},
{
"c": "<style>\n  button:focus { outline: none; }\n</style>\n<button>Go</button>",
"o": "Keyboard users need a visible focus ring: replace the removal with a 3px solid outline on :focus-visible.",
"tip": "",
"fix": "<style>\n  button:focus-visible { outline: 3px solid dodgerblue; }\n</style>\n<button>Go</button>",
"v": "!/outline:\\s*none/.test($(\"style\").textContent) && /:focus-visible/.test($(\"style\").textContent)"
}
]
});
