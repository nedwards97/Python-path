/* generated from course-src/htmlcss/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Layout: positioning, Flexbox and Grid",
"blurb": "How boxes are arranged: normal flow, display, positioning and stacking; floats; Flexbox for one-dimensional layout; Grid for two-dimensional layout; and when to use each, ending with a dashboard layout.",
"lessons": [
{
"t": "Normal flow and display",
"m": 14,
"b": "<p>Without layout CSS, elements follow <strong>normal flow</strong>: block elements (<code>div</code>, <code>p</code>, <code>h1</code>, <code>section</code>) stack vertically and stretch to the container's full width; inline elements (<code>span</code>, <code>a</code>, <code>strong</code>) sit within lines of text and wrap like words.</p>\n<p>The <code>display</code> property changes how a box participates:</p>\n<ul><li><code>block</code>: own line, full width, respects width/height and vertical margins.</li><li><code>inline</code>: flows in text; <strong>width and height are ignored</strong>, vertical margins don't push lines apart.</li><li><code>inline-block</code>: flows in text like a word but respects width, height and margins (buttons, badges).</li><li><code>none</code>: removed entirely (not rendered, not read by screen readers).</li><li><code>flex</code> and <code>grid</code>: the element stays a block, and its <em>children</em> are laid out with Flexbox or Grid.</li></ul>\n<p>Compare <code>display: none</code> with <code>visibility: hidden</code> (invisible but still takes space).</p>",
"ex": "<style>\n  .box { background: #eef7f5; border: 1px solid teal; margin: 4px; padding: 4px; }\n  .inline { display: inline; width: 200px; }\n  .ib { display: inline-block; width: 120px; }\n  .hidden { visibility: hidden; }\n</style>\n<div class=\"box\">Block: full width</div>\n<span class=\"box\">Inline span</span><span class=\"box\">Another inline</span>\n<p><span class=\"box inline\">Inline ignores width</span> <span class=\"box ib\">Inline-block: 120px</span> <span class=\"box ib\">Me too</span></p>\n<div class=\"box hidden\">Invisible but still takes space</div>\n<div class=\"box\">After the hidden box</div>",
"task": "<p>Turn the tag links into <code>inline-block</code> pills: <code>display: inline-block</code>, <code>padding: 4px 12px</code>, <code>border-radius: 999px</code>, <code>background: #eef7f5</code>. Then hide the element with class <code>debug</code> completely with <code>display: none</code>.</p>",
"st": "<p>Tags: <a class=\"tag\" href=\"#\">python</a> <a class=\"tag\" href=\"#\">css</a> <a class=\"tag\" href=\"#\">sql</a></p>\n<div class=\"debug\">Debug info that users shouldn't see</div>",
"ck": "assert(css(\".tag\", \"display\") === \"inline-block\", \"Make .tag display: inline-block.\");\nassert(css(\".tag\", \"padding-left\") === \"12px\" && css(\".tag\", \"padding-top\") === \"4px\", \"Give the tags padding: 4px 12px.\");\nassert(px(\".tag\", \"border-top-left-radius\") >= 100 && css(\".tag\", \"background-color\") === \"rgb(238, 247, 245)\", \"Round the tags fully and use background #eef7f5.\");\nconst t = $$(\".tag\").map((e) => e.getBoundingClientRect().top);\nassert(Math.abs(t[0] - t[2]) < 2, \"The pills should still sit on one line.\");\nassert(css(\".debug\", \"display\") === \"none\", \"Hide .debug with display: none.\");",
"h": ".tag { display: inline-block; padding: 4px 12px; border-radius: 999px; background: #eef7f5; } .debug { display: none; }",
"s": "<style>\n  .tag { display: inline-block; padding: 4px 12px; border-radius: 999px; background: #eef7f5; }\n  .debug { display: none; }\n</style>\n<p>Tags: <a class=\"tag\" href=\"#\">python</a> <a class=\"tag\" href=\"#\">css</a> <a class=\"tag\" href=\"#\">sql</a></p>\n<div class=\"debug\">Debug info that users shouldn't see</div>",
"deeper": "<p>Modern CSS splits display into an <em>outer</em> type (how the box behaves among siblings: block or inline) and an <em>inner</em> type (how its children are laid out: flow, flex, grid). <code>display: inline-flex</code> is an inline box whose children are flex items; the two-value syntax <code>display: inline flex</code> says the same thing.</p>\n<p>To hide something visually but keep it for screen readers, don't use display: none; use a \"visually hidden\" utility class (clip, 1px size, overflow hidden). The <code>hidden</code> HTML attribute is equivalent to display: none.</p>\n<p>Whitespace between inline-block elements renders as a gap (a space character), a classic surprise; Flexbox's <code>gap</code> avoids it.</p>",
"terms": [
[
"normal flow",
"Default layout: blocks stack, inlines flow in lines."
],
[
"block",
"A box on its own line, full width by default."
],
[
"inline",
"A box that flows within text; ignores width and height."
],
[
"inline-block",
"Flows inline but accepts width, height and margins."
],
[
"display: none",
"Removes the element from rendering and accessibility."
]
],
"mistakes": [
"Setting width on an inline element and wondering why it does nothing.",
"Using display: none on content screen-reader users need.",
"Confusing visibility: hidden (keeps space) with display: none."
],
"recap": [
"Blocks stack; inlines flow.",
"inline-block: inline flow, block sizing.",
"display: none removes; visibility: hidden keeps space.",
"flex and grid lay out children."
],
"qs": [
{
"q": "What is a div's default display value?",
"w": "Divs are block-level.",
"v": "css(\"div\", \"display\")",
"c": "<div>x</div>",
"a": "block"
},
{
"q": "What is a span's default display value?",
"w": "Spans are inline.",
"v": "css(\"span\", \"display\")",
"c": "<span>x</span>",
"a": "inline"
},
{
"q": "What width does the span have, in pixels?",
"w": "Inline boxes ignore width.",
"c": "<style>span { width: 300px; }</style><p><span>hi</span></p>",
"o": [
"Its content width, not 300",
"300"
],
"a": 0
},
{
"q": "What is the second box's top position relative to the first's?",
"w": "Inline-blocks sit side by side.",
"v": "rect(\"i\").top === $$(\"i\")[1].getBoundingClientRect().top ? \"same\" : \"different\"",
"c": "<style>i { display: inline-block; width: 50px; height: 20px; }</style><div><i></i><i></i></div>",
"a": "same"
},
{
"q": "Which keeps an element's space while hiding it?",
"w": "display: none removes it from layout.",
"o": [
"visibility: hidden",
"display: none"
],
"a": 0
},
{
"q": "Does display: none hide content from screen readers?",
"w": "It's removed from the accessibility tree.",
"o": [
"Yes",
"No"
],
"a": 0
}
]
},
{
"t": "Positioning",
"m": 18,
"b": "<p>The <code>position</code> property moves boxes out of their normal place:</p>\n<ul><li><code>static</code> (default): normal flow; <code>top</code>/<code>left</code> do nothing.</li><li><code>relative</code>: still takes its normal space, but can be nudged with <code>top</code>/<code>left</code>. Its main job: becoming the <strong>containing block</strong> for absolutely positioned children.</li><li><code>absolute</code>: removed from flow (takes no space) and positioned relative to the nearest <em>positioned</em> ancestor (anything not static). Used for badges, overlays, close buttons.</li><li><code>fixed</code>: positioned relative to the viewport; stays put while scrolling (floating buttons, cookie banners).</li><li><code>sticky</code>: normal flow until scrolling reaches its <code>top</code> offset, then sticks within its container (sticky headers, table headers).</li></ul>\n<p>The offsets <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code> (or the shorthand <code>inset: 0</code> for all four) place the box.</p>",
"ex": "<style>\n  .card { position: relative; width: 220px; padding: 16px; border: 1px solid #ccc; border-radius: 12px; margin: 16px 0; }\n  .badge { position: absolute; top: -10px; right: -10px; background: tomato; color: white; border-radius: 999px; padding: 2px 8px; font-size: 12px; }\n  .overlay { position: absolute; inset: 0; background: rgba(0,0,0,.08); border-radius: 12px; }\n  .nudge { position: relative; top: 6px; left: 20px; color: teal; }\n  .sticky { position: sticky; top: 0; background: gold; padding: 4px; }\n</style>\n<div class=\"card\">Inbox <span class=\"badge\">3</span></div>\n<div class=\"card\">With an overlay<div class=\"overlay\"></div></div>\n<p>Normal <span class=\"nudge\">nudged</span> text</p>\n<div style=\"height: 120px; overflow: auto; border: 1px solid #ccc\"><div class=\"sticky\">Sticky header</div><p>Scroll</p><p>this</p><p>box</p><p>to</p><p>see</p><p>it stick</p></div>",
"task": "<p>Place a notification badge on the avatar: make <code>.avatar</code> <code>position: relative</code>, and position <code>.dot</code> <code>absolute</code> at <code>top: 0</code> and <code>right: 0</code> of the avatar.</p>",
"st": "<style>\n  .avatar { width: 64px; height: 64px; border-radius: 50%; background: teal; margin: 20px; }\n  .dot { width: 14px; height: 14px; background: tomato; border: 2px solid white; border-radius: 50%; }\n</style>\n<div class=\"avatar\"><span class=\"dot\"></span></div>\n<p>Text after the avatar</p>",
"ck": "assert(css(\".avatar\", \"position\") === \"relative\", \"Make .avatar position: relative so it contains the dot.\");\nassert(css(\".dot\", \"position\") === \"absolute\", \"Make .dot position: absolute.\");\nconst a = rect(\".avatar\"), d = rect(\".dot\");\nassert(Math.abs(d.top - a.top) < 1.5 && Math.abs(d.right - a.right) < 1.5, \"Put the dot at top: 0; right: 0 of the avatar.\");",
"h": ".avatar { position: relative; } .dot { position: absolute; top: 0; right: 0; }",
"s": "<style>\n  .avatar { position: relative; width: 64px; height: 64px; border-radius: 50%; background: teal; margin: 20px; }\n  .dot { position: absolute; top: 0; right: 0; width: 14px; height: 14px; background: tomato; border: 2px solid white; border-radius: 50%; }\n</style>\n<div class=\"avatar\"><span class=\"dot\"></span></div>\n<p>Text after the avatar</p>",
"deeper": "<p>If no ancestor is positioned, an absolute element positions against the initial containing block (the page), the cause of the classic \"my badge flew to the corner of the screen\" bug. The relative-parent/absolute-child pattern is one of the most-used in CSS.</p>\n<p>Sticky elements only stick within their parent: when the parent scrolls away, they go with it. A sticky element inside a container with <code>overflow: hidden</code> won't stick, another common gotcha.</p>\n<p>Absolute positioning for whole page layouts is fragile (content can't push things around). Use Flexbox and Grid for layout and positioning for overlays, badges and decorations.</p>",
"terms": [
[
"position",
"How a box is placed: static, relative, absolute, fixed, sticky."
],
[
"containing block",
"The box an absolute element positions against."
],
[
"offsets",
"top, right, bottom, left, or inset."
],
[
"fixed",
"Positioned relative to the viewport."
],
[
"sticky",
"Scrolls normally, then sticks at an offset."
]
],
"mistakes": [
"Forgetting position: relative on the parent of an absolute child.",
"Using absolute positioning for whole layouts.",
"Sticky elements inside overflow: hidden containers."
],
"recap": [
"relative: nudge, and contain absolute children.",
"absolute: out of flow, against nearest positioned ancestor.",
"fixed: viewport; sticky: sticks while scrolling.",
"inset: 0 fills the containing block."
],
"qs": [
{
"q": "Does an absolutely positioned element take up space in the flow?",
"w": "It's removed from flow.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What is the badge's top position relative to the box's top?",
"w": "Relative to the positioned parent.",
"v": "String(Math.round(rect(\".b\").top - rect(\".box\").top))",
"c": "<style>.box { position: relative; margin-top: 50px; height: 40px; } .b { position: absolute; top: 5px; }</style><div class=\"box\"><span class=\"b\">x</span></div>",
"a": "5"
},
{
"q": "How far down the page is the badge here (no positioned ancestor)?",
"w": "It positions against the page.",
"v": "String(Math.round(rect(\".b\").top))",
"c": "<style>body { margin: 0; } .box { margin-top: 50px; } .b { position: absolute; top: 5px; }</style><div class=\"box\"><span class=\"b\">x</span></div>",
"a": "5"
},
{
"q": "Which value keeps a header visible while scrolling past it within its section?",
"w": "position: sticky; top: 0.",
"o": [
"sticky",
"relative",
"static"
],
"a": 0
},
{
"q": "What does inset: 0 mean?",
"w": "Fill the containing block.",
"o": [
"top, right, bottom and left all 0",
"No margins",
"Remove positioning"
],
"a": 0
},
{
"q": "Does position: relative change the space the element takes?",
"w": "Offsets shift it visually only.",
"o": [
"No, it keeps its original space",
"Yes, it's removed from flow"
],
"a": 0
}
]
},
{
"t": "Stacking and z-index",
"m": 12,
"b": "<p>When positioned boxes overlap, which is on top? By default, later elements in the HTML paint over earlier ones. <code>z-index</code> changes that for positioned elements (and flex/grid items): higher numbers sit on top.</p>\n<p>The catch is <strong>stacking contexts</strong>. Certain properties create a new, self-contained layer: a positioned element with a z-index, <code>opacity</code> below 1, <code>transform</code>, <code>filter</code>, <code>isolation: isolate</code> and others. Children's z-index values only compete <em>inside</em> their context. A child with <code>z-index: 9999</code> can't escape a parent whose context sits below a sibling.</p>\n<p>This is behind most \"my z-index doesn't work\" bugs. Fixes: put the element in the right context (often move the modal to the end of body), or use a small, documented z-index scale (<code>--z-dropdown: 10; --z-modal: 100; --z-toast: 1000</code>).</p>",
"ex": "<style>\n  .wrap { position: relative; height: 120px; }\n  .a, .b { position: absolute; width: 120px; height: 80px; padding: 6px; color: white; }\n  .a { background: teal; top: 0; left: 0; z-index: 2; }\n  .b { background: tomato; top: 30px; left: 60px; z-index: 1; }\n  .ctx { position: relative; z-index: 1; }\n  .ctx .child { position: absolute; z-index: 999; background: navy; color: white; padding: 6px; top: 0; width: 140px; }\n  .other { position: relative; z-index: 2; background: gold; padding: 6px; margin-left: 80px; height: 60px; }\n</style>\n<div class=\"wrap\"><div class=\"a\">z-index 2 (on top)</div><div class=\"b\">z-index 1</div></div>\n<div class=\"ctx\"><div class=\"child\">z-index 999, trapped</div></div>\n<div class=\"other\">z-index 2 beats the whole .ctx context</div>",
"task": "<p>The dropdown menu appears <em>behind</em> the hero below it. Give <code>.menu</code> <code>z-index: 10</code> (it's already positioned) so it sits on top of <code>.hero</code> (which has <code>z-index: 1</code>).</p>",
"st": "<style>\n  nav { position: relative; }\n  .menu { position: absolute; top: 100%; left: 0; background: white; border: 1px solid #ccc; width: 160px; padding: 8px; }\n  .hero { position: relative; z-index: 1; height: 120px; background: teal; color: white; padding: 8px; }\n</style>\n<nav>Menu ▾<div class=\"menu\">Profile<br>Settings<br>Log out</div></nav>\n<div class=\"hero\">Hero section</div>",
"ck": "const m = rect(\".menu\");\nconst top = document.elementFromPoint(m.left + 20, m.bottom - 8);\nassert(top && top.closest(\".menu\"), \"The menu should be on top of the hero. Give .menu z-index: 10.\");",
"h": ".menu { z-index: 10; }",
"s": "<style>\n  nav { position: relative; }\n  .menu { position: absolute; top: 100%; left: 0; z-index: 10; background: white; border: 1px solid #ccc; width: 160px; padding: 8px; }\n  .hero { position: relative; z-index: 1; height: 120px; background: teal; color: white; padding: 8px; }\n</style>\n<nav>Menu ▾<div class=\"menu\">Profile<br>Settings<br>Log out</div></nav>\n<div class=\"hero\">Hero section</div>",
"deeper": "<p>The native <code>&lt;dialog&gt;</code> opened with <code>showModal()</code> and the Popover API render in the browser's <strong>top layer</strong>, above every stacking context, which finally solves modal z-index problems without numbers.</p>\n<p><code>isolation: isolate</code> creates a stacking context deliberately without side effects, useful for containing a component's internal z-indexes so they can't leak out.</p>\n<p>DevTools' 3D View (Edge) and Layers panel (Chrome) visualise stacking contexts.</p>",
"terms": [
[
"z-index",
"Stacking order for positioned (and flex/grid) elements."
],
[
"stacking context",
"A self-contained layer whose children stack only among themselves."
],
[
"top layer",
"A browser layer above everything, used by modal dialogs and popovers."
],
[
"isolation: isolate",
"Creates a stacking context deliberately."
]
],
"mistakes": [
"z-index on a static element (it has no effect).",
"Escalating to z-index: 99999 instead of fixing the stacking context.",
"Forgetting opacity or transform create stacking contexts."
],
"recap": [
"Later elements paint on top by default.",
"z-index works on positioned and flex/grid items.",
"Stacking contexts trap their children.",
"Use a small z-index scale or the top layer."
],
"qs": [
{
"q": "Which box is on top where they overlap?",
"w": "Higher z-index wins.",
"v": "document.elementFromPoint(10, 10).id",
"c": "<style>div { position: absolute; width: 50px; height: 50px; top: 0; left: 0; } #a { z-index: 2; } #b { z-index: 1; }</style><div id=\"a\"></div><div id=\"b\"></div>",
"a": "a"
},
{
"q": "Which box is on top (no z-index)?",
"w": "Later in the HTML paints on top.",
"v": "document.elementFromPoint(10, 10).id",
"c": "<style>div { position: absolute; width: 50px; height: 50px; top: 0; left: 0; }</style><div id=\"a\"></div><div id=\"b\"></div>",
"a": "b"
},
{
"q": "Does z-index affect a static (unpositioned) block element?",
"w": "It needs positioning (or a flex/grid parent).",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Which property creates a stacking context?",
"w": "So do transform and filter.",
"o": [
"opacity: 0.9",
"color: red",
"margin: 0"
],
"a": 0
},
{
"q": "Where do modal dialogs opened with showModal() render?",
"w": "Above all stacking contexts.",
"o": [
"The top layer",
"Wherever their z-index puts them"
],
"a": 0
},
{
"q": "Which box is on top?",
"w": "#c is trapped inside #p's context (1 < 2).",
"v": "document.elementFromPoint(10, 10).id",
"c": "<style>div { position: absolute; top: 0; left: 0; width: 60px; height: 60px; } #p { z-index: 1; } #c { z-index: 50; } #s { z-index: 2; }</style><div id=\"p\"><div id=\"c\"></div></div><div id=\"s\"></div>",
"a": "s"
}
]
},
{
"t": "Floats and overflow",
"m": 12,
"b": "<p><code>float: left</code> or <code>right</code> pulls an element to one side and lets text wrap around it, its original purpose: images in articles. For years floats were also abused for whole page layouts; today Flexbox and Grid do that job, and floats are back to wrapping text.</p>\n<p>A parent containing only floats collapses to zero height. Fix it with <code>display: flow-root</code> on the parent (modern) or a \"clearfix\". <code>clear: both</code> makes an element start below any floats.</p>\n<p><code>overflow</code> controls content too big for its box: <code>visible</code> (default: spills out), <code>hidden</code> (clipped), <code>scroll</code> (always scrollbars), <code>auto</code> (scrollbars only when needed). Use <code>overflow-x</code>/<code>overflow-y</code> separately, and <code>text-overflow: ellipsis</code> with <code>white-space: nowrap; overflow: hidden</code> for \"Long text…\".</p>",
"ex": "<style>\n  .fig { float: left; width: 80px; height: 80px; background: teal; margin: 0 12px 6px 0; border-radius: 8px; }\n  .article { display: flow-root; border: 1px dashed #ccc; padding: 8px; }\n  .scroll { height: 70px; overflow: auto; border: 1px solid #ccc; padding: 6px; margin-top: 8px; }\n  .ellipsis { width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; border: 1px solid #ccc; margin-top: 8px; }\n</style>\n<div class=\"article\"><div class=\"fig\"></div><p>Text wraps around the floated square, just like an image in a magazine article. The article uses display: flow-root so it contains the float.</p></div>\n<div class=\"scroll\">This box scrolls when content overflows. Line two. Line three. Line four. Line five. Line six.</div>\n<div class=\"ellipsis\">A very long workout name that won't fit in this box</div>",
"task": "<p>Make the long recipe names in <code>.name</code> stay on one line and end with \"…\" when they're too long (<code>white-space: nowrap</code>, <code>overflow: hidden</code>, <code>text-overflow: ellipsis</code>). Then make the <code>.log</code> box scroll vertically when needed with <code>overflow-y: auto</code>.</p>",
"st": "<style>\n  .name { width: 180px; border-bottom: 1px solid #ddd; }\n  .log { height: 80px; border: 1px solid #ccc; }\n</style>\n<div class=\"name\">Overnight oats with Greek yogurt, berries and chia</div>\n<div class=\"name\">Egg muffins</div>\n<div class=\"log\"><p>Mon: legs</p><p>Tue: push</p><p>Wed: rest</p><p>Thu: pull</p></div>",
"ck": "const n = $(\".name\");\nassert(css(\".name\", \"white-space\") === \"nowrap\" && css(\".name\", \"overflow-x\") === \"hidden\" && css(\".name\", \"text-overflow\") === \"ellipsis\", \"Use white-space: nowrap; overflow: hidden; text-overflow: ellipsis on .name.\");\nassert(n.getBoundingClientRect().height < 30, \"The name should be one line.\");\nassert(css(\".log\", \"overflow-y\") === \"auto\" && $(\".log\").scrollHeight > $(\".log\").clientHeight, \"Give .log overflow-y: auto.\");",
"h": ".name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .log { overflow-y: auto; }",
"s": "<style>\n  .name { width: 180px; border-bottom: 1px solid #ddd; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  .log { height: 80px; border: 1px solid #ccc; overflow-y: auto; }\n</style>\n<div class=\"name\">Overnight oats with Greek yogurt, berries and chia</div>\n<div class=\"name\">Egg muffins</div>\n<div class=\"log\"><p>Mon: legs</p><p>Tue: push</p><p>Wed: rest</p><p>Thu: pull</p></div>",
"deeper": "<p>For multi-line truncation use <code>-webkit-line-clamp: 3</code> with <code>display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden</code>, or the newer <code>line-clamp</code>. Truncated text should be available in full somewhere (a tooltip or detail page).</p>\n<p><code>shape-outside: circle()</code> makes text wrap around a float's shape instead of its rectangle, a lovely editorial effect.</p>\n<p><code>overflow: hidden</code> on a parent clips absolutely positioned children and breaks sticky positioning inside it; <code>overflow: clip</code> clips without creating a scroll container.</p>",
"terms": [
[
"float",
"Pulls an element to one side so text wraps around it."
],
[
"clear",
"Makes an element start below floats."
],
[
"flow-root",
"Makes a container contain its floats."
],
[
"overflow",
"How content larger than its box is handled."
],
[
"text-overflow: ellipsis",
"Shows … for clipped single-line text."
]
],
"mistakes": [
"Using floats for page layout instead of Flexbox or Grid.",
"Collapsed parents around floated children.",
"Ellipsis without nowrap and overflow hidden."
],
"recap": [
"Floats wrap text around images.",
"flow-root contains floats.",
"overflow: visible, hidden, scroll, auto.",
"Ellipsis needs nowrap + hidden + text-overflow."
],
"qs": [
{
"q": "What height does the parent have?",
"w": "Only borders: floats don't add height.",
"v": "String(Math.round(rect(\".p\").height))",
"c": "<style>.p { border: 1px solid; } .f { float: left; height: 50px; width: 50px; }</style><div class=\"p\"><div class=\"f\"></div></div>",
"a": "2"
},
{
"q": "What height does the parent have now?",
"w": "flow-root contains the float.",
"v": "String(Math.round(rect(\".p\").height))",
"c": "<style>.p { display: flow-root; } .f { float: left; height: 50px; width: 50px; }</style><div class=\"p\"><div class=\"f\"></div></div>",
"a": "50"
},
{
"q": "Which overflow value shows scrollbars only when needed?",
"w": "scroll always shows them.",
"o": [
"auto",
"scroll",
"visible"
],
"a": 0
},
{
"q": "What's the default overflow value?",
"w": "Content spills out.",
"a": "visible"
},
{
"q": "What's floating still good for today?",
"w": "Flexbox and Grid handle layout.",
"o": [
"Wrapping text around images",
"Page layouts",
"Centering"
],
"a": 0
},
{
"q": "Is .box a scroll container?",
"w": "Content taller than 20px scrolls.",
"v": "$(\".box\").scrollHeight > $(\".box\").clientHeight ? \"yes\" : \"no\"",
"c": "<style>.box { height: 20px; overflow: auto; }</style><div class=\"box\"><p>a</p><p>b</p></div>",
"a": "yes"
}
]
},
{
"t": "Flexbox basics",
"m": 20,
"b": "<p><strong>Flexbox</strong> lays out children in one direction, a row or a column. Set <code>display: flex</code> on the <em>container</em>; its direct children become <strong>flex items</strong>.</p>\n<ul><li><code>flex-direction</code>: <code>row</code> (default, left to right) or <code>column</code>. This sets the <strong>main axis</strong>; the other is the <strong>cross axis</strong>.</li><li><code>gap</code>: space between items (no margins needed).</li><li><code>flex-wrap: wrap</code>: lets items move onto new lines when they don't fit.</li></ul>\n<p>Flexbox is the right tool for navbars, toolbars, button groups, a row of cards that wraps, a media object (image beside text), and pushing a footer to the bottom.</p>\n<pre><code>.nav { display: flex; gap: 16px; }\n.stack { display: flex; flex-direction: column; gap: 8px; }</code></pre>",
"ex": "<style>\n  .row { display: flex; gap: 8px; margin-bottom: 12px; }\n  .col { display: flex; flex-direction: column; gap: 6px; width: 160px; margin-bottom: 12px; }\n  .wrap { display: flex; flex-wrap: wrap; gap: 8px; width: 260px; }\n  .row div, .col div, .wrap div { background: #eef7f5; border: 1px solid teal; padding: 6px 10px; border-radius: 6px; }\n</style>\n<div class=\"row\"><div>One</div><div>Two</div><div>Three</div></div>\n<div class=\"col\"><div>Stacked</div><div>with</div><div>gap</div></div>\n<div class=\"wrap\"><div>Squat</div><div>Bench press</div><div>Row</div><div>Deadlift</div><div>Overhead press</div></div>",
"task": "<p>Make the header a flex row with <code>16px</code> gap, and make the nav links inside <code>.links</code> a flex row with <code>12px</code> gap. Make <code>.sidebar</code> a flex <em>column</em> with <code>8px</code> gap.</p>",
"st": "<header class=\"header\"><strong>Code Path</strong><nav class=\"links\"><a href=\"#\">Learn</a><a href=\"#\">Practice</a><a href=\"#\">Profile</a></nav></header>\n<aside class=\"sidebar\"><a href=\"#\">Python</a><a href=\"#\">JavaScript</a><a href=\"#\">SQL</a></aside>",
"ck": "assert(css(\".header\", \"display\") === \"flex\" && css(\".header\", \"column-gap\") === \"16px\", \"Make .header display: flex with gap: 16px.\");\nassert(css(\".links\", \"display\") === \"flex\" && css(\".links\", \"column-gap\") === \"12px\", \"Make .links display: flex with gap: 12px.\");\nconst l = $$(\".links a\").map((a) => a.getBoundingClientRect());\nassert(Math.round(l[1].left - l[0].right) === 12, \"There should be a 12px gap between links.\");\nassert(css(\".sidebar\", \"display\") === \"flex\" && css(\".sidebar\", \"flex-direction\") === \"column\" && css(\".sidebar\", \"row-gap\") === \"8px\", \"Make .sidebar a flex column with gap: 8px.\");\nconst s = $$(\".sidebar a\").map((a) => a.getBoundingClientRect());\nassert(s[1].top > s[0].bottom, \"The sidebar links should stack vertically.\");",
"h": ".header { display: flex; gap: 16px; } .links { display: flex; gap: 12px; } .sidebar { display: flex; flex-direction: column; gap: 8px; }",
"s": "<style>\n  .header { display: flex; gap: 16px; }\n  .links { display: flex; gap: 12px; }\n  .sidebar { display: flex; flex-direction: column; gap: 8px; }\n</style>\n<header class=\"header\"><strong>Code Path</strong><nav class=\"links\"><a href=\"#\">Learn</a><a href=\"#\">Practice</a><a href=\"#\">Profile</a></nav></header>\n<aside class=\"sidebar\"><a href=\"#\">Python</a><a href=\"#\">JavaScript</a><a href=\"#\">SQL</a></aside>",
"deeper": "<p>Flexbox is <strong>content-out</strong>: items size themselves from their content, then the container distributes the leftover space. Grid (later) is <strong>layout-in</strong>: you define tracks and place items into them.</p>\n<p><code>flex-direction: row-reverse</code> and the <code>order</code> property change visual order without changing HTML order, which breaks keyboard and screen-reader order. Prefer changing the HTML.</p>\n<p><code>flex-flow: row wrap</code> is shorthand for direction and wrap. Only <em>direct</em> children are flex items; grandchildren lay out normally unless their parent is also flex.</p>",
"terms": [
[
"flex container",
"An element with display: flex."
],
[
"flex item",
"A direct child of a flex container."
],
[
"main axis",
"The direction items are laid out (row or column)."
],
[
"cross axis",
"The perpendicular direction."
],
[
"gap",
"Space between items."
]
],
"mistakes": [
"Setting display: flex on the items instead of the container.",
"Using margins for spacing when gap would do.",
"Using order or row-reverse and breaking reading order."
],
"recap": [
"display: flex on the parent.",
"flex-direction: row or column.",
"gap spaces items; flex-wrap wraps.",
"Only direct children are items."
],
"qs": [
{
"q": "What is the second item's top relative to the first's?",
"w": "A row by default.",
"v": "$$(\".f div\")[0].getBoundingClientRect().top === $$(\".f div\")[1].getBoundingClientRect().top ? \"same\" : \"below\"",
"c": "<style>.f { display: flex; }</style><div class=\"f\"><div>a</div><div>b</div></div>",
"a": "same"
},
{
"q": "What is the gap between the items, in pixels?",
"w": "gap adds space between items.",
"v": "String(Math.round($$(\".f div\")[1].getBoundingClientRect().left - $$(\".f div\")[0].getBoundingClientRect().right))",
"c": "<style>.f { display: flex; gap: 20px; } .f div { width: 30px; }</style><div class=\"f\"><div>a</div><div>b</div></div>",
"a": "20"
},
{
"q": "Which property stacks flex items vertically?",
"w": "Changes the main axis.",
"o": [
"flex-direction: column",
"flex-wrap: wrap",
"display: column"
],
"a": 0
},
{
"q": "How many flex items does the container have?",
"w": "Only direct children.",
"v": "String($(\"div\").children.length)",
"c": "<div style=\"display: flex\"><div><span>a</span><span>b</span></div><p>c</p></div>",
"a": "2"
},
{
"q": "Which property lets items move onto new lines?",
"w": "Default is nowrap.",
"a": [
"flex-wrap",
"flex-wrap: wrap"
]
},
{
"q": "Which is Flexbox best for?",
"w": "One-dimensional layout.",
"o": [
"A row of navigation links",
"A whole page with rows and columns",
"Wrapping text around an image"
],
"a": 0
}
]
},
{
"t": "Flexbox alignment",
"m": 18,
"b": "<p>Two properties on the container align items:</p>\n<ul><li><code>justify-content</code> distributes items along the <strong>main axis</strong>: <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code> (first and last at the edges), <code>space-around</code>, <code>space-evenly</code>.</li><li><code>align-items</code> aligns them on the <strong>cross axis</strong>: <code>stretch</code> (default: fill the height), <code>center</code>, <code>flex-start</code>, <code>flex-end</code>, <code>baseline</code>.</li></ul>\n<p><code>align-self</code> overrides alignment for one item. A powerful trick: <code>margin-left: auto</code> on one item pushes it (and everything after it) to the far end, like the \"Log in\" button in a navbar.</p>\n<p>The famous centring recipe: <code>display: flex; justify-content: center; align-items: center;</code> (or with Grid, <code>display: grid; place-items: center;</code>).</p>",
"ex": "<style>\n  .bar { display: flex; align-items: center; gap: 12px; padding: 8px; background: #f4f1ea; margin-bottom: 10px; }\n  .push { margin-left: auto; }\n  .between { display: flex; justify-content: space-between; background: #eef7f5; padding: 8px; margin-bottom: 10px; }\n  .center { display: flex; justify-content: center; align-items: center; height: 100px; background: #eef7f5; }\n</style>\n<div class=\"bar\"><strong>Logo</strong><a href=\"#\">Home</a><a href=\"#\">Plans</a><button class=\"push\">Log in</button></div>\n<div class=\"between\"><span>Left</span><span>Middle</span><span>Right</span></div>\n<div class=\"center\"><span>Perfectly centred</span></div>",
"task": "<p>Build the app header: <code>.top</code> is a flex row with <code>align-items: center</code> and <code>justify-content: space-between</code>. Then perfectly centre the <code>.empty</code> message inside its 160px box using Flexbox (<code>justify-content</code> and <code>align-items</code> both <code>center</code>).</p>",
"st": "<style>\n  .top { padding: 8px; background: #f4f1ea; }\n  .empty { height: 160px; border: 2px dashed #ccc; margin-top: 10px; }\n</style>\n<header class=\"top\"><strong>Today</strong><button>+ Add</button></header>\n<div class=\"empty\"><p>No workouts logged yet</p></div>",
"ck": "assert(css(\".top\", \"display\") === \"flex\" && css(\".top\", \"align-items\") === \"center\" && css(\".top\", \"justify-content\") === \"space-between\", \"Make .top a flex row with align-items: center and justify-content: space-between.\");\nconst t = rect(\".top\"), b = rect(\".top button\");\nassert(Math.abs(t.right - 8 - b.right) < 2, \"The button should sit at the far right.\");\nassert(css(\".empty\", \"display\") === \"flex\" && css(\".empty\", \"justify-content\") === \"center\" && css(\".empty\", \"align-items\") === \"center\", \"Centre .empty's content with flex, justify-content and align-items.\");\nconst e = rect(\".empty\"), p = rect(\".empty p\");\nassert(Math.abs((e.left + e.right) / 2 - (p.left + p.right) / 2) < 2 && Math.abs((e.top + e.bottom) / 2 - (p.top + p.bottom) / 2) < 12, \"The message should be centred both ways.\");",
"h": ".top { display: flex; align-items: center; justify-content: space-between; } .empty { display: flex; justify-content: center; align-items: center; }",
"s": "<style>\n  .top { display: flex; align-items: center; justify-content: space-between; padding: 8px; background: #f4f1ea; }\n  .empty { display: flex; justify-content: center; align-items: center; height: 160px; border: 2px dashed #ccc; margin-top: 10px; }\n</style>\n<header class=\"top\"><strong>Today</strong><button>+ Add</button></header>\n<div class=\"empty\"><p>No workouts logged yet</p></div>",
"deeper": "<p>The centred paragraph keeps its default margins (1em top and bottom), which is why the check allows a few pixels of vertical slack. In real code you'd zero them or rely on a reset.</p>\n<p>When <code>flex-direction: column</code>, the axes swap: <code>justify-content</code> now works vertically and <code>align-items</code> horizontally. Remembering \"justify = main axis\" avoids the confusion.</p>\n<p>With wrapping, <code>align-content</code> distributes the <em>lines</em> on the cross axis. <code>place-content</code> and <code>place-items</code> are shorthands for both directions.</p>",
"terms": [
[
"justify-content",
"Distributes items along the main axis."
],
[
"align-items",
"Aligns items on the cross axis."
],
[
"align-self",
"Overrides cross-axis alignment for one item."
],
[
"margin-left: auto",
"Pushes an item to the far end."
],
[
"space-between",
"First and last items at the edges, equal gaps between."
]
],
"mistakes": [
"Mixing up justify-content and align-items (especially in columns).",
"Expecting align-items to work without height to align within.",
"Centring with margins and guesswork."
],
"recap": [
"justify-content: main axis; align-items: cross axis.",
"Centre: justify-content + align-items center.",
"margin-left: auto pushes items to the end.",
"Axes swap in column direction."
],
"qs": [
{
"q": "Where is the second item placed?",
"w": "space-between pushes to the edges.",
"v": "Math.round($$(\".f i\")[1].getBoundingClientRect().right) === Math.round(rect(\".f\").right) ? \"right edge\" : \"next to the first\"",
"c": "<style>.f { display: flex; justify-content: space-between; width: 300px; } .f i { width: 20px; height: 10px; }</style><div class=\"f\"><i></i><i></i></div>",
"a": "right edge"
},
{
"q": "What height does the item have?",
"w": "align-items defaults to stretch.",
"v": "String(Math.round(rect(\".f div\").height))",
"c": "<style>.f { display: flex; height: 100px; }</style><div class=\"f\"><div>x</div></div>",
"a": "100"
},
{
"q": "In a flex-direction: column container, which property centres items horizontally?",
"w": "The axes swap.",
"o": [
"align-items: center",
"justify-content: center"
],
"a": 0
},
{
"q": "Which trick pushes the last navbar item to the right?",
"w": "Auto margins absorb free space.",
"o": [
"margin-left: auto on it",
"float: right",
"position: absolute"
],
"a": 0
},
{
"q": "Which value puts equal space around every item including the edges?",
"w": "space-between leaves no space at the edges.",
"o": [
"space-evenly",
"space-between",
"center"
],
"a": 0
},
{
"q": "What's the item's left offset inside the 200px container?",
"w": "(200 - 50) / 2.",
"v": "String(Math.round(rect(\".f i\").left - rect(\".f\").left))",
"c": "<style>.f { display: flex; justify-content: center; width: 200px; } .f i { width: 50px; height: 10px; }</style><div class=\"f\"><i></i></div>",
"a": "75"
}
]
},
{
"t": "Flex sizing: grow, shrink and basis",
"m": 18,
"b": "<p>Each flex item has three sizing properties, usually set together with the <code>flex</code> shorthand:</p>\n<ul><li><code>flex-grow</code>: how much of the <em>extra</em> space it takes (0 = none).</li><li><code>flex-shrink</code>: how much it shrinks when space is short (1 = shrinks; 0 = never).</li><li><code>flex-basis</code>: its starting size before growing or shrinking (<code>auto</code> = its width/content).</li></ul>\n<p>Common values:</p>\n<ul><li><code>flex: 1</code> (1 1 0%): share the space equally; equal-width columns.</li><li><code>flex: 2</code>: twice the share of a <code>flex: 1</code> sibling.</li><li><code>flex: none</code>: fixed at content size (icons, avatars).</li><li><code>flex: 1 1 250px</code>: start at 250px, grow and shrink, great with wrapping for responsive cards.</li></ul>\n<p>The classic \"sidebar + main\" layout: <code>.sidebar { flex: 0 0 220px }</code>, <code>.main { flex: 1 }</code>. And a text box that fills the row beside a button: <code>input { flex: 1 }</code>.</p>",
"ex": "<style>\n  .row { display: flex; gap: 8px; margin-bottom: 10px; }\n  .row > * { background: #eef7f5; border: 1px solid teal; padding: 6px; }\n  .one { flex: 1; } .two { flex: 2; }\n  .side { flex: 0 0 120px; } .main { flex: 1; }\n  .search input { flex: 1; } .search button { flex: none; }\n  .cards { display: flex; flex-wrap: wrap; gap: 8px; } .cards > div { flex: 1 1 140px; background: #f4f1ea; padding: 10px; }\n</style>\n<div class=\"row\"><div class=\"one\">flex: 1</div><div class=\"two\">flex: 2 (twice as wide)</div><div class=\"one\">flex: 1</div></div>\n<div class=\"row\"><aside class=\"side\">Sidebar 120px</aside><main class=\"main\">Main takes the rest</main></div>\n<div class=\"row search\"><input placeholder=\"Search\"><button>Go</button></div>\n<div class=\"cards\"><div>Card</div><div>Card</div><div>Card</div><div>Card</div></div>",
"task": "<p>Build a chat composer and a two-column layout: in <code>.composer</code> (a flex row), make the <code>input</code> grow to fill the space with <code>flex: 1</code>. In <code>.layout</code> (a flex row), make <code>.nav</code> exactly <code>200px</code> wide that never grows or shrinks (<code>flex: 0 0 200px</code>) and <code>.content</code> take the remaining space with <code>flex: 1</code>.</p>",
"st": "<style>\n  .composer, .layout { display: flex; gap: 8px; width: 600px; margin-bottom: 12px; }\n  .nav { background: #f4f1ea; } .content { background: #eef7f5; }\n</style>\n<div class=\"composer\"><input placeholder=\"Message\"><button>Send</button></div>\n<div class=\"layout\"><nav class=\"nav\">Nav</nav><main class=\"content\">Content</main></div>",
"ck": "const c = rect(\".composer\"), i = rect(\".composer input\"), b = rect(\".composer button\");\nassert(Math.abs(i.width + b.width + 8 - c.width) < 2, \"Make the input fill the remaining space with flex: 1.\");\nassert(Math.round(rect(\".nav\").width) === 200 && css(\".nav\", \"flex-shrink\") === \"0\" && css(\".nav\", \"flex-grow\") === \"0\", \"Make .nav flex: 0 0 200px.\");\nassert(Math.round(rect(\".content\").width) === 392, \"Make .content flex: 1 to fill the remaining 392px.\");",
"h": ".composer input { flex: 1; } .nav { flex: 0 0 200px; } .content { flex: 1; }",
"s": "<style>\n  .composer, .layout { display: flex; gap: 8px; width: 600px; margin-bottom: 12px; }\n  .composer input { flex: 1; }\n  .nav { flex: 0 0 200px; background: #f4f1ea; }\n  .content { flex: 1; background: #eef7f5; }\n</style>\n<div class=\"composer\"><input placeholder=\"Message\"><button>Send</button></div>\n<div class=\"layout\"><nav class=\"nav\">Nav</nav><main class=\"content\">Content</main></div>",
"deeper": "<p>Flex items have an automatic minimum size of their content (<code>min-width: auto</code>), so a long word or a wide table can stop an item from shrinking and cause overflow. The fix is <code>min-width: 0</code> on the item, one of the most useful lines in CSS layout debugging.</p>\n<p><code>flex: 1</code> sets basis 0%, so items split space equally regardless of content. <code>flex: auto</code> (1 1 auto) starts from content size, so items with more content end up wider.</p>\n<p>The wrapping-cards pattern (<code>flex: 1 1 250px</code>) is responsive without media queries, though the last row's items stretch wider; Grid's <code>auto-fit</code> (coming up) keeps them uniform.</p>",
"terms": [
[
"flex-grow",
"Share of extra space an item takes."
],
[
"flex-shrink",
"How readily an item shrinks."
],
[
"flex-basis",
"An item's starting size."
],
[
"flex shorthand",
"grow shrink basis, like flex: 1 or flex: 0 0 200px."
],
[
"min-width: 0",
"Lets a flex item shrink below its content size."
]
],
"mistakes": [
"Using width on flex items and fighting shrink.",
"Overflow from long content without min-width: 0.",
"Expecting flex: 1 items to size by content."
],
"recap": [
"flex: 1 shares space equally.",
"flex: 0 0 Npx fixes a size.",
"flex: none keeps content size.",
"min-width: 0 fixes overflow."
],
"qs": [
{
"q": "How wide is .b, in pixels?",
"w": "Two of three shares.",
"v": "String(Math.round(rect(\".b\").width))",
"c": "<style>.f { display: flex; width: 300px; } .a { flex: 1; } .b { flex: 2; }</style><div class=\"f\"><div class=\"a\"></div><div class=\"b\"></div></div>",
"a": "200"
},
{
"q": "How wide is .main, in pixels?",
"w": "500 - 100.",
"v": "String(Math.round(rect(\".main\").width))",
"c": "<style>.f { display: flex; width: 500px; } .s { flex: 0 0 100px; } .main { flex: 1; }</style><div class=\"f\"><div class=\"s\"></div><div class=\"main\"></div></div>",
"a": "400"
},
{
"q": "What does flex: none mean?",
"w": "0 0 auto.",
"o": [
"Don't grow or shrink; use the content size",
"Hide the item",
"Take all the space"
],
"a": 0
},
{
"q": "Which line commonly fixes a flex item that refuses to shrink?",
"w": "Overrides the automatic content minimum.",
"a": "min-width: 0"
},
{
"q": "How wide is each item, in pixels?",
"w": "flex: 1 has basis 0, so content doesn't matter.",
"v": "String(Math.round($(\".f div\").getBoundingClientRect().width))",
"c": "<style>.f { display: flex; width: 300px; } .f div { flex: 1; }</style><div class=\"f\"><div>long content here</div><div>x</div><div>y</div></div>",
"a": "100"
},
{
"q": "Which property sets the starting size before growing?",
"w": "auto means use width or content.",
"o": [
"flex-basis",
"flex-grow",
"flex-shrink"
],
"a": 0
}
]
},
{
"t": "Grid basics",
"m": 20,
"b": "<p><strong>CSS Grid</strong> lays out in two dimensions: rows <em>and</em> columns. On the container:</p>\n<pre><code>.grid {\n  display: grid;\n  grid-template-columns: 200px 1fr 1fr;\n  gap: 16px;\n}</code></pre>\n<ul><li><code>grid-template-columns</code> / <code>grid-template-rows</code> define <strong>tracks</strong>. Units: px, %, <code>auto</code>, and <strong><code>fr</code></strong> (a fraction of the free space).</li><li><code>repeat(3, 1fr)</code> = three equal columns.</li><li>Items flow into cells automatically, row by row.</li><li>Items can span: <code>grid-column: span 2</code>, or by line numbers <code>grid-column: 1 / 3</code> (lines are numbered from 1; <code>1 / -1</code> spans the full width).</li></ul>\n<p>Grid lines can be inspected in DevTools: click the \"grid\" badge next to the element.</p>",
"ex": "<style>\n  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n  .g div { background: #eef7f5; border: 1px solid teal; padding: 10px; border-radius: 6px; }\n  .wide { grid-column: span 2; }\n  .full { grid-column: 1 / -1; background: #f4f1ea !important; }\n</style>\n<div class=\"g\">\n  <div class=\"full\">Full width (1 / -1)</div>\n  <div class=\"wide\">Spans 2</div><div>1</div>\n  <div>1</div><div>1</div><div>1</div>\n</div>",
"task": "<p>Make <code>.stats</code> a grid with four equal columns (<code>repeat(4, 1fr)</code>) and a <code>12px</code> gap. Make the <code>.chart</code> card span all four columns (<code>grid-column: 1 / -1</code>).</p>",
"st": "<style>\n  .stats { width: 600px; }\n  .stats > div { background: #eef7f5; padding: 12px; border-radius: 8px; }\n</style>\n<section class=\"stats\">\n  <div>Calories</div><div>Protein</div><div>Steps</div><div>Sleep</div>\n  <div class=\"chart\">Weekly chart</div>\n</section>",
"ck": "assert(css(\".stats\", \"display\") === \"grid\", \"Make .stats display: grid.\");\nconst cols = css(\".stats\", \"grid-template-columns\").split(\" \");\nassert(cols.length === 4 && new Set(cols).size === 1, \"Use four equal columns: repeat(4, 1fr).\");\nassert(css(\".stats\", \"column-gap\") === \"12px\" && css(\".stats\", \"row-gap\") === \"12px\", \"Use gap: 12px.\");\nassert(Math.round(rect(\".chart\").width) === 600, \"Make .chart span all columns with grid-column: 1 / -1.\");\nconst d = $$(\".stats > div\").map((e) => e.getBoundingClientRect());\nassert(Math.abs(d[0].top - d[3].top) < 1 && d[4].top > d[0].bottom, \"The four stats should share a row, with the chart below.\");",
"h": ".stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; } .chart { grid-column: 1 / -1; }",
"s": "<style>\n  .stats { width: 600px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }\n  .stats > div { background: #eef7f5; padding: 12px; border-radius: 8px; }\n  .chart { grid-column: 1 / -1; }\n</style>\n<section class=\"stats\">\n  <div>Calories</div><div>Protein</div><div>Steps</div><div>Sleep</div>\n  <div class=\"chart\">Weekly chart</div>\n</section>",
"deeper": "<p><code>fr</code> distributes free space <em>after</em> fixed tracks and gaps: in <code>200px 1fr 2fr</code> at 800px wide with no gap, the fr columns get 200px and 400px. <code>minmax(0, 1fr)</code> prevents long content from blowing a column wider than its share (the Grid equivalent of flex's min-width: 0).</p>\n<p>Rows you don't define are created automatically (\"implicit grid\"); <code>grid-auto-rows: 120px</code> sizes them; <code>grid-auto-flow: dense</code> back-fills holes left by spanning items.</p>\n<p><strong>Subgrid</strong> (<code>grid-template-columns: subgrid</code>) lets nested elements align to the parent's tracks, perfect for cards whose titles and buttons line up across a row.</p>",
"terms": [
[
"grid container",
"An element with display: grid."
],
[
"track",
"A row or column."
],
[
"fr",
"A fraction of the free space."
],
[
"grid line",
"The numbered lines between tracks, from 1."
],
[
"span",
"Makes an item cover several tracks."
]
],
"mistakes": [
"Forgetting gap and adding margins instead.",
"Confusing line numbers (start at 1) with column counts.",
"Long content stretching an fr column (use minmax(0, 1fr))."
],
"recap": [
"display: grid; grid-template-columns: ...",
"fr shares free space; repeat() avoids repetition.",
"grid-column: span N or 1 / -1.",
"Items auto-place row by row."
],
"qs": [
{
"q": "How many columns does repeat(3, 1fr) create?",
"w": "Three equal tracks.",
"v": "String(css(\".g\", \"grid-template-columns\").split(\" \").length)",
"c": "<div class=\"g\" style=\"display: grid; grid-template-columns: repeat(3, 1fr); width: 300px\"></div>",
"a": "3"
},
{
"q": "How wide is the second column, in pixels?",
"w": "1fr takes what's left.",
"v": "String(Math.round(rect(\".b\").width))",
"c": "<style>.g { display: grid; width: 400px; grid-template-columns: 100px 1fr; }</style><div class=\"g\"><div>a</div><div class=\"b\">b</div></div>",
"a": "300"
},
{
"q": "How wide is .b, in pixels?",
"w": "Two of three fractions.",
"v": "String(Math.round(rect(\".b\").width))",
"c": "<style>.g { display: grid; width: 300px; grid-template-columns: 1fr 2fr; }</style><div class=\"g\"><div>a</div><div class=\"b\">b</div></div>",
"a": "200"
},
{
"q": "Which grid-column value spans the full width?",
"w": "First line to last line.",
"o": [
"1 / -1",
"0 / 100%",
"all"
],
"a": 0
},
{
"q": "What's grid's main advantage over flexbox?",
"w": "Flexbox is one-dimensional.",
"o": [
"Two-dimensional control of rows and columns",
"It's faster",
"It works on inline elements"
],
"a": 0
},
{
"q": "How many rows does the grid have?",
"w": "5 items in 2 columns need 3 rows.",
"v": "String(css(\".g\", \"grid-template-rows\").split(\" \").length)",
"c": "<style>.g { display: grid; grid-template-columns: 1fr 1fr; }</style><div class=\"g\"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>",
"a": "3"
}
]
},
{
"t": "Grid template areas",
"m": 16,
"b": "<p><code>grid-template-areas</code> lets you draw the layout with names, one string per row:</p>\n<pre><code>.page {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    \"header header\"\n    \"sidebar main\"\n    \"footer footer\";\n  min-height: 100vh;\n}\nheader { grid-area: header; }\naside  { grid-area: sidebar; }\nmain   { grid-area: main; }\nfooter { grid-area: footer; }</code></pre>\n<p>Each name must form a rectangle; a <code>.</code> marks an empty cell. The layout is readable at a glance, and rearranging it for mobile is just rewriting the strings in a media query (Level 5).</p>\n<p><code>grid-template-rows: auto 1fr auto</code> with <code>min-height: 100vh</code> is the classic \"sticky footer\": the footer stays at the bottom even when content is short.</p>",
"ex": "<style>\n  .page { display: grid; grid-template-columns: 140px 1fr; grid-template-rows: auto 1fr auto; grid-template-areas: \"header header\" \"sidebar main\" \"footer footer\"; gap: 6px; height: 260px; }\n  .page > * { background: #eef7f5; border: 1px solid teal; padding: 8px; }\n  header { grid-area: header; } aside { grid-area: sidebar; } main { grid-area: main; } footer { grid-area: footer; }\n</style>\n<div class=\"page\"><header>Header</header><aside>Sidebar</aside><main>Main content</main><footer>Footer</footer></div>",
"task": "<p>Lay out the dashboard shell with areas: columns <code>200px 1fr</code>, rows <code>auto 1fr</code>, and areas <code>\"top top\"</code> then <code>\"nav content\"</code>. Assign <code>.top</code>, <code>.nav</code> and <code>.content</code> to the areas <code>top</code>, <code>nav</code> and <code>content</code>.</p>",
"st": "<style>\n  .shell { height: 300px; width: 700px; }\n  .shell > * { background: #eef7f5; padding: 8px; }\n</style>\n<div class=\"shell\">\n  <div class=\"content\">Content</div>\n  <div class=\"top\">Top bar</div>\n  <div class=\"nav\">Nav</div>\n</div>",
"ck": "assert(css(\".shell\", \"display\") === \"grid\" && /\"top top\"\\s*\"nav content\"/.test(css(\".shell\", \"grid-template-areas\")), \"Give .shell grid-template-areas: \\\"top top\\\" \\\"nav content\\\".\");\nassert(css(\".top\", \"grid-area\").startsWith(\"top\") && css(\".nav\", \"grid-area\").startsWith(\"nav\") && css(\".content\", \"grid-area\").startsWith(\"content\"), \"Assign each element its grid-area.\");\nconst t = rect(\".top\"), n = rect(\".nav\"), c = rect(\".content\");\nassert(Math.round(t.width) === 700 && n.top >= t.bottom && Math.round(n.width) === 200 && Math.abs(c.top - n.top) < 1 && c.left >= n.right, \"The top bar should span the top, with nav (200px) and content beside each other below.\");",
"h": ".shell { display: grid; grid-template-columns: 200px 1fr; grid-template-rows: auto 1fr; grid-template-areas: \"top top\" \"nav content\"; } .top { grid-area: top; } ...",
"s": "<style>\n  .shell { height: 300px; width: 700px; display: grid; grid-template-columns: 200px 1fr; grid-template-rows: auto 1fr; grid-template-areas: \"top top\" \"nav content\"; }\n  .shell > * { background: #eef7f5; padding: 8px; }\n  .top { grid-area: top; }\n  .nav { grid-area: nav; }\n  .content { grid-area: content; }\n</style>\n<div class=\"shell\">\n  <div class=\"content\">Content</div>\n  <div class=\"top\">Top bar</div>\n  <div class=\"nav\">Nav</div>\n</div>",
"deeper": "<p>Notice the HTML order (content first) differs from the visual order. That can be a feature (main content first for screen readers) but visual order and DOM order shouldn't conflict in ways that confuse keyboard users tabbing through.</p>\n<p>Named lines are the other naming system: <code>grid-template-columns: [full-start] 1fr [content-start] minmax(0, 60ch) [content-end] 1fr [full-end]</code> lets article content sit in a readable centre column while images break out with <code>grid-column: full</code>, a popular modern layout pattern.</p>\n<p><code>grid-area</code> is also shorthand for row-start / column-start / row-end / column-end line numbers.</p>",
"terms": [
[
"grid-template-areas",
"Draws a layout with named cells."
],
[
"grid-area",
"Assigns an item to a named area."
],
[
". (in areas)",
"An empty cell."
],
[
"sticky footer",
"A footer that stays at the bottom on short pages."
]
],
"mistakes": [
"Area names that don't form rectangles (the whole rule is ignored).",
"Row strings with different numbers of columns.",
"Forgetting to assign grid-area to items."
],
"recap": [
"Draw the layout as strings.",
"grid-area: name places items.",
"Areas must be rectangles.",
"auto 1fr auto + min-height: 100vh = sticky footer."
],
"qs": [
{
"q": "Is this template valid?",
"w": "Area b isn't a rectangle, so the declaration is invalid.",
"v": "css(\".g\", \"grid-template-areas\") === \"none\" ? \"no\" : \"yes\"",
"c": "<style>.g { display: grid; grid-template-areas: \"a b\" \"b a\"; }</style><div class=\"g\"></div>",
"a": "no"
},
{
"q": "How many columns does this define?",
"w": "Three names per row.",
"v": "String(css(\".g\", \"grid-template-areas\").split('\"')[1].split(\" \").length)",
"c": "<style>.g { display: grid; grid-template-areas: \"h h h\" \"s m m\"; }</style><div class=\"g\"></div>",
"a": "3"
},
{
"q": "What marks an empty cell in grid-template-areas?",
"w": "A dot (or several).",
"o": [
".",
"_",
"empty"
],
"a": 0
},
{
"q": "Which property assigns an element to an area?",
"w": "grid-area: header.",
"a": "grid-area"
},
{
"q": "What does \"auto 1fr auto\" with min-height: 100vh create?",
"w": "The middle row absorbs extra height.",
"o": [
"A sticky footer layout",
"Three equal rows",
"A scrolling sidebar"
],
"a": 0
},
{
"q": "Can the HTML order differ from the visual area order?",
"w": "Areas place items anywhere.",
"o": [
"Yes, but keep it logical for keyboard users",
"No, it must match"
],
"a": 0
}
]
},
{
"t": "Responsive grids with auto-fit and minmax",
"m": 16,
"b": "<p>One line of Grid creates a card layout that adapts to any width, with no media queries:</p>\n<pre><code>.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}</code></pre>\n<ul><li><code>minmax(220px, 1fr)</code>: each column is at least 220px and at most an equal share.</li><li><code>auto-fit</code>: fit as many columns as possible; when cards are few, they stretch to fill the row.</li><li><code>auto-fill</code>: same, but keeps empty column slots, so a few cards don't stretch.</li></ul>\n<p>On a phone you get one column; on an iPad two or three; on a Mac four or more, all from the same rule. To stop a tiny container from overflowing, use <code>minmax(min(220px, 100%), 1fr)</code>.</p>",
"ex": "<style>\n  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; resize: horizontal; overflow: auto; border: 1px dashed #ccc; padding: 8px; }\n  .cards div { background: #eef7f5; border: 1px solid teal; padding: 16px; border-radius: 8px; }\n</style>\n<p>Drag the bottom-right corner to resize:</p>\n<div class=\"cards\"><div>Python</div><div>JavaScript</div><div>SQL</div><div>HTML</div><div>CSS</div></div>",
"task": "<p>Make the course gallery responsive with one rule: <code>grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))</code> and <code>gap: 16px</code>. At the container's 680px width that gives three columns.</p>",
"st": "<style>\n  .gallery { width: 680px; }\n  .gallery article { background: #eef7f5; padding: 16px; border-radius: 10px; }\n</style>\n<div class=\"gallery\">\n  <article>Python</article><article>JavaScript</article><article>SQL</article>\n  <article>HTML &amp; CSS</article><article>TypeScript</article>\n</div>",
"ck": "assert(css(\".gallery\", \"display\") === \"grid\", \"Make .gallery a grid.\");\nassert(rules().some((r) => /repeat\\(\\s*auto-fit\\s*,\\s*minmax\\(\\s*200px\\s*,\\s*1fr\\s*\\)\\s*\\)/.test(r.text)), \"Use repeat(auto-fit, minmax(200px, 1fr)).\");\nassert(css(\".gallery\", \"grid-template-columns\").split(\" \").length === 3, \"At 680px that should give three columns.\");\nassert(css(\".gallery\", \"column-gap\") === \"16px\", \"Use gap: 16px.\");",
"h": ".gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }",
"s": "<style>\n  .gallery { width: 680px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }\n  .gallery article { background: #eef7f5; padding: 16px; border-radius: 10px; }\n</style>\n<div class=\"gallery\">\n  <article>Python</article><article>JavaScript</article><article>SQL</article>\n  <article>HTML &amp; CSS</article><article>TypeScript</article>\n</div>",
"deeper": "<p>Why three? Each column needs 200px plus 16px gaps: 3 × 200 + 2 × 16 = 632 fits in 680; four would need 848. The leftover is shared by the 1fr maximum.</p>\n<p>This is \"intrinsic design\": layouts that respond to available space rather than to device breakpoints. Combined with <code>clamp()</code> for type and spacing (Level 5), many components need no media queries at all.</p>\n<p>The five cards leave a partial second row; with auto-fit they don't stretch across it because the grid already has three tracks. Only when there are fewer items than tracks do auto-fit and auto-fill differ.</p>",
"terms": [
[
"auto-fit",
"Creates as many tracks as fit, collapsing empty ones."
],
[
"auto-fill",
"Creates as many tracks as fit, keeping empty ones."
],
[
"minmax(a, b)",
"A track size between a and b."
],
[
"intrinsic design",
"Layouts that adapt to available space."
]
],
"mistakes": [
"Using auto-fit without minmax.",
"Minimums wider than small phones (use min(220px, 100%)).",
"Writing several media queries for what one grid rule does."
],
"recap": [
"repeat(auto-fit, minmax(X, 1fr)) = responsive cards.",
"auto-fit stretches; auto-fill keeps empty slots.",
"min(X, 100%) prevents overflow.",
"No media queries needed."
],
"qs": [
{
"q": "How many columns fit?",
"w": "3 × 150 = 450 fits; 4 × 150 = 600 doesn't.",
"v": "String(css(\".g\", \"grid-template-columns\").split(\" \").length)",
"c": "<style>.g { display: grid; width: 500px; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }</style><div class=\"g\"><div></div><div></div><div></div><div></div></div>",
"a": "3"
},
{
"q": "How many columns fit with a gap?",
"w": "3 × 150 + 2 × 40 = 530 is too wide.",
"v": "String(css(\".g\", \"grid-template-columns\").split(\" \").length)",
"c": "<style>.g { display: grid; width: 500px; gap: 40px; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }</style><div class=\"g\"><div></div><div></div><div></div></div>",
"a": "2"
},
{
"q": "How wide is the single card with auto-fit, in pixels?",
"w": "auto-fit collapses the empty tracks.",
"v": "String(Math.round(rect(\".c\").width))",
"c": "<style>.g { display: grid; width: 600px; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }</style><div class=\"g\"><div class=\"c\">x</div></div>",
"a": "600"
},
{
"q": "How wide is the single card with auto-fill, in pixels?",
"w": "Empty tracks are kept.",
"v": "String(Math.round(rect(\".c\").width))",
"c": "<style>.g { display: grid; width: 600px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }</style><div class=\"g\"><div class=\"c\">x</div></div>",
"a": "150"
},
{
"q": "What does minmax(200px, 1fr) mean?",
"w": "A flexible minimum.",
"o": [
"At least 200px, at most an equal share",
"Exactly 200px",
"Between 1px and 200px"
],
"a": 0
},
{
"q": "Which keeps the minimum from overflowing a narrow container?",
"w": "Never wider than the container.",
"o": [
"minmax(min(200px, 100%), 1fr)",
"minmax(200px, 100%)",
"max(200px, 1fr)"
],
"a": 0
}
]
},
{
"t": "Flexbox or Grid?",
"m": 12,
"b": "<p>Both can do most layouts, but each has a sweet spot:</p>\n<table><tr><th>Use Flexbox when</th><th>Use Grid when</th></tr>\n<tr><td>Content is in one line (row or column)</td><td>You need rows <em>and</em> columns that line up</td></tr>\n<tr><td>Items should size from their content</td><td>The layout defines the sizes</td></tr>\n<tr><td>Navbars, toolbars, button groups, tags, a media object</td><td>Page shells, dashboards, galleries, forms with aligned labels</td></tr>\n<tr><td>Pushing one item to the end</td><td>Overlapping items in the same cell</td></tr></table>\n<p>They nest happily: a Grid page shell, with Flexbox inside the header and each card. The question isn't \"which is better\" but \"is this one-dimensional or two-dimensional?\"</p>\n<p>A nice Grid trick: <code>grid-area: 1 / 1</code> on several children stacks them in the same cell, e.g. text over an image, without absolute positioning.</p>",
"ex": "<style>\n  .shell { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n  .card { display: flex; flex-direction: column; gap: 8px; background: #eef7f5; padding: 10px; border-radius: 8px; }\n  .card .actions { display: flex; gap: 6px; margin-top: auto; }\n  .stack { display: grid; } .stack > * { grid-area: 1 / 1; }\n  .stack .img { height: 90px; background: linear-gradient(135deg, teal, gold); border-radius: 8px; }\n  .stack .caption { align-self: end; color: white; padding: 8px; font-weight: bold; }\n</style>\n<div class=\"shell\">\n  <div class=\"card\"><strong>Grid outside</strong><span>Flex inside the card, with buttons pushed down by margin-top: auto.</span><div class=\"actions\"><button>Open</button><button>Share</button></div></div>\n  <div class=\"stack\"><div class=\"img\"></div><div class=\"caption\">Text over image, same grid cell</div></div>\n</div>",
"task": "<p>Combine both: make <code>.list</code> a grid of two equal columns with a <code>12px</code> gap, and make each <code>.item</code> a flex row with <code>align-items: center</code> and <code>gap: 8px</code>, with the <code>.price</code> pushed to the right using <code>margin-left: auto</code>.</p>",
"st": "<style>\n  .list { width: 520px; }\n  .item { background: #f4f1ea; padding: 8px; border-radius: 8px; }\n</style>\n<div class=\"list\">\n  <div class=\"item\"><span>🥚</span><span>Eggs</span><span class=\"price\">$3.49</span></div>\n  <div class=\"item\"><span>🍚</span><span>Rice</span><span class=\"price\">$2.10</span></div>\n  <div class=\"item\"><span>🥦</span><span>Broccoli</span><span class=\"price\">$1.80</span></div>\n</div>",
"ck": "const cols = css(\".list\", \"grid-template-columns\").split(\" \");\nassert(css(\".list\", \"display\") === \"grid\" && cols.length === 2 && cols[0] === cols[1] && css(\".list\", \"column-gap\") === \"12px\", \"Make .list a grid with two equal columns and a 12px gap.\");\nassert(css(\".item\", \"display\") === \"flex\" && css(\".item\", \"align-items\") === \"center\" && css(\".item\", \"column-gap\") === \"8px\", \"Make .item a flex row with align-items: center and gap: 8px.\");\nconst it = rect(\".item\"), pr = rect(\".item .price\");\nassert(Math.abs(it.right - 8 - pr.right) < 2, \"Push .price to the right with margin-left: auto.\");",
"h": ".list { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } .item { display: flex; align-items: center; gap: 8px; } .price { margin-left: auto; }",
"s": "<style>\n  .list { width: 520px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }\n  .item { background: #f4f1ea; padding: 8px; border-radius: 8px; display: flex; align-items: center; gap: 8px; }\n  .price { margin-left: auto; }\n</style>\n<div class=\"list\">\n  <div class=\"item\"><span>🥚</span><span>Eggs</span><span class=\"price\">$3.49</span></div>\n  <div class=\"item\"><span>🍚</span><span>Rice</span><span class=\"price\">$2.10</span></div>\n  <div class=\"item\"><span>🥦</span><span>Broccoli</span><span class=\"price\">$1.80</span></div>\n</div>",
"deeper": "<p>Rachel Andrew's rule of thumb: \"Flexbox is for laying out items in a single dimension; Grid is for laying out items in two.\" Jen Simmons adds: Grid lets the <em>container</em> control size; Flexbox lets the <em>content</em>.</p>\n<p>Before Flexbox and Grid (pre-2017), layouts relied on floats, tables and inline-block hacks. If you maintain old code you'll still see clearfixes and <code>display: table</code> tricks; replace them when you touch them.</p>\n<p>Multi-column layout (<code>columns: 3</code>) is a third, simpler tool for flowing text into newspaper-style columns or masonry-like lists.</p>",
"terms": [
[
"one-dimensional layout",
"Arranging items in a single row or column."
],
[
"two-dimensional layout",
"Controlling rows and columns together."
],
[
"nesting layouts",
"Using Grid and Flexbox at different levels."
],
[
"grid-area: 1 / 1",
"Stacks several items in the same cell."
]
],
"mistakes": [
"Forcing Flexbox to align things in two dimensions with fixed widths.",
"Using Grid for a simple row of buttons.",
"Absolute positioning for overlays that grid stacking handles."
],
"recap": [
"One dimension → Flexbox; two → Grid.",
"Content-sized → Flexbox; layout-sized → Grid.",
"Nest them freely.",
"Stack items in one cell with grid-area: 1 / 1."
],
"qs": [
{
"q": "Which suits a navbar with a logo, links and a login button?",
"w": "One row, content-sized.",
"o": [
"Flexbox",
"Grid"
],
"a": 0
},
{
"q": "Which suits a photo gallery with aligned rows and columns?",
"w": "Two dimensions.",
"o": [
"Grid",
"Flexbox"
],
"a": 0
},
{
"q": "Can a grid item also be a flex container?",
"w": "Nesting is common.",
"o": [
"Yes",
"No"
],
"a": 0
},
{
"q": "Are both items in the same place?",
"w": "Same cell.",
"v": "rect(\".a\").top === rect(\".b\").top ? \"yes\" : \"no\"",
"c": "<style>.s { display: grid; } .s > div { grid-area: 1 / 1; height: 20px; }</style><div class=\"s\"><div class=\"a\"></div><div class=\"b\"></div></div>",
"a": "yes"
},
{
"q": "Which layout lets the content decide sizes?",
"w": "Content-out.",
"o": [
"Flexbox",
"Grid"
],
"a": 0
},
{
"q": "Which tool is designed for newspaper-style text columns?",
"w": "columns: 3.",
"a": [
"columns",
"multi-column",
"multi-column layout"
]
}
]
},
{
"t": "Level project: a dashboard layout",
"m": 35,
"project": true,
"b": "<p>Build the layout for a fitness dashboard using Grid for the shell and Flexbox for components. Requirements:</p>\n<ul><li><code>.app</code>: a grid with columns <code>220px 1fr</code>, rows <code>auto 1fr</code>, and areas <code>\"header header\"</code> / <code>\"sidebar main\"</code>, with <code>min-height: 100vh</code>.</li><li><code>header</code>: a flex row, items centred vertically, <code>justify-content: space-between</code>.</li><li><code>aside</code>: a flex column with <code>8px</code> gap.</li><li><code>.cards</code> inside main: <code>repeat(auto-fit, minmax(160px, 1fr))</code> with <code>16px</code> gap.</li><li><code>.wide</code> card spans the full row (<code>grid-column: 1 / -1</code>).</li><li>A <code>.badge</code> on the first card, positioned <code>absolute</code> at its top-right corner (<code>top: 8px; right: 8px</code>), with the card as its containing block.</li></ul>",
"ex": "<style>\n  .mini { display: grid; grid-template-columns: 80px 1fr; grid-template-areas: \"h h\" \"s m\"; gap: 4px; height: 120px; }\n  .mini > * { background: #eef7f5; padding: 4px; }\n  .mini .h { grid-area: h; } .mini .s { grid-area: s; } .mini .m { grid-area: m; }\n</style>\n<div class=\"mini\"><div class=\"h\">header</div><div class=\"s\">sidebar</div><div class=\"m\">main</div></div>",
"task": "<p>Build the dashboard layout.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n<style>\n  body { margin: 0; font-family: system-ui, sans-serif; }\n  header, aside, main { padding: 12px; }\n  header { background: #1f6f5c; color: white; }\n  aside { background: #f4f1ea; }\n  .card { background: #eef7f5; border-radius: 12px; padding: 16px; }\n  .badge { background: tomato; color: white; border-radius: 999px; padding: 2px 8px; font-size: 12px; }\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <header><strong>Recomp</strong><button>Log workout</button></header>\n  <aside><a href=\"#\">Today</a><a href=\"#\">Workouts</a><a href=\"#\">Meals</a><a href=\"#\">Progress</a></aside>\n  <main>\n    <div class=\"cards\">\n      <div class=\"card\">Calories <span class=\"badge\">On track</span></div>\n      <div class=\"card\">Protein</div>\n      <div class=\"card\">Steps</div>\n      <div class=\"card wide\">Weekly trend chart</div>\n    </div>\n  </main>\n</div>\n</body>\n</html>",
"ck": "assert(css(\".app\", \"display\") === \"grid\" && /\"header header\"\\s*\"sidebar main\"/.test(css(\".app\", \"grid-template-areas\")), \"Give .app the grid areas \\\"header header\\\" \\\"sidebar main\\\".\");\nassert(css(\"header\", \"grid-area\").startsWith(\"header\") && css(\"aside\", \"grid-area\").startsWith(\"sidebar\") && css(\"main\", \"grid-area\").startsWith(\"main\"), \"Assign header, aside and main to their areas.\");\nassert(Math.round(rect(\"aside\").width) === 220, \"The sidebar column should be 220px.\");\nassert(rect(\".app\").height >= innerHeight - 1, \"Give .app min-height: 100vh.\");\nassert(css(\"header\", \"display\") === \"flex\" && css(\"header\", \"align-items\") === \"center\" && css(\"header\", \"justify-content\") === \"space-between\", \"Make the header a flex row: align-items center, justify-content space-between.\");\nassert(css(\"aside\", \"display\") === \"flex\" && css(\"aside\", \"flex-direction\") === \"column\" && css(\"aside\", \"row-gap\") === \"8px\", \"Make aside a flex column with gap 8px.\");\nassert(css(\".cards\", \"display\") === \"grid\" && rules().some((r) => /auto-fit\\s*,\\s*minmax\\(\\s*160px\\s*,\\s*1fr\\s*\\)/.test(r.text)) && css(\".cards\", \"column-gap\") === \"16px\", \"Make .cards a grid: repeat(auto-fit, minmax(160px, 1fr)), gap 16px.\");\nassert(Math.abs(rect(\".wide\").width - rect(\".cards\").width) < 1, \"Make .wide span the whole row.\");\nconst c = rect(\".card\"), b = rect(\".badge\");\nassert(css(\".badge\", \"position\") === \"absolute\" && Math.abs(b.top - c.top - 8) < 1.5 && Math.abs(c.right - b.right - 8) < 1.5, \"Position the badge absolutely at top: 8px; right: 8px of its card (the card needs position: relative).\");",
"h": ".app { display: grid; grid-template-columns: 220px 1fr; grid-template-rows: auto 1fr; grid-template-areas: ...; } .card { position: relative; } .badge { position: absolute; top: 8px; right: 8px; }",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n<style>\n  body { margin: 0; font-family: system-ui, sans-serif; }\n  .app { display: grid; grid-template-columns: 220px 1fr; grid-template-rows: auto 1fr; grid-template-areas: \"header header\" \"sidebar main\"; min-height: 100vh; }\n  header, aside, main { padding: 12px; }\n  header { grid-area: header; display: flex; align-items: center; justify-content: space-between; background: #1f6f5c; color: white; }\n  aside { grid-area: sidebar; display: flex; flex-direction: column; gap: 8px; background: #f4f1ea; }\n  main { grid-area: main; }\n  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; }\n  .card { position: relative; background: #eef7f5; border-radius: 12px; padding: 16px; }\n  .wide { grid-column: 1 / -1; }\n  .badge { position: absolute; top: 8px; right: 8px; background: tomato; color: white; border-radius: 999px; padding: 2px 8px; font-size: 12px; }\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <header><strong>Recomp</strong><button>Log workout</button></header>\n  <aside><a href=\"#\">Today</a><a href=\"#\">Workouts</a><a href=\"#\">Meals</a><a href=\"#\">Progress</a></aside>\n  <main>\n    <div class=\"cards\">\n      <div class=\"card\">Calories <span class=\"badge\">On track</span></div>\n      <div class=\"card\">Protein</div>\n      <div class=\"card\">Steps</div>\n      <div class=\"card wide\">Weekly trend chart</div>\n    </div>\n  </main>\n</div>\n</body>\n</html>",
"deeper": "<p>On a phone, a 220px sidebar wastes space; in Level 5 you'll add a media query that rewrites the areas to a single column and turns the sidebar into a bottom tab bar, exactly the kind of change the areas syntax makes easy.</p>\n<p>Real dashboards also need the main area to scroll independently of the sidebar: <code>height: 100dvh</code> on .app and <code>overflow: auto</code> on main.</p>\n<p>This is the same structure as the app you're learning in: a header, a navigation column and a scrollable main area.</p>",
"terms": [
[
"app shell",
"The persistent frame of an app: header, navigation, main area."
],
[
"layout composition",
"Combining Grid and Flexbox at different levels."
],
[
"containing block",
"The positioned ancestor an absolute element uses."
]
],
"mistakes": [
"Forgetting position: relative on the badge's card.",
"Mismatched area names between the template and grid-area.",
"Fixed card widths instead of auto-fit."
],
"recap": [
"Grid for the shell; Flexbox for components.",
"auto-fit grids for cards.",
"Span rows with 1 / -1.",
"Absolute badges inside relative cards."
],
"mac": "<p>Open your dashboard in Safari and use Develop → Show Web Inspector → Layout to toggle grid and flex overlays: you'll see the track lines, areas and gaps drawn over the page. Resize the window and watch the cards reflow.</p>",
"qs": [
{
"q": "Which layout system handles the app shell here?",
"w": "Rows and columns.",
"o": [
"Grid",
"Flexbox",
"Floats"
],
"a": 0
},
{
"q": "Which property makes the badge's card its containing block?",
"w": "On the card.",
"a": [
"position: relative",
"position"
]
},
{
"q": "Which value makes the cards adapt to width without media queries?",
"w": "Intrinsic and responsive.",
"o": [
"repeat(auto-fit, minmax(160px, 1fr))",
"repeat(4, 1fr)",
"160px 160px 160px"
],
"a": 0
},
{
"q": "What does min-height: 100vh ensure for the app?",
"w": "100vh is the viewport height.",
"o": [
"It fills at least the viewport height",
"It never scrolls",
"It's 100px tall"
],
"a": 0
},
{
"q": "What layout does the header use?",
"w": "One-dimensional.",
"o": [
"Flexbox row",
"Grid areas",
"Floats"
],
"a": 0
},
{
"q": "How does the wide card span the full row?",
"w": "First to last line.",
"a": [
"grid-column: 1 / -1",
"1 / -1"
]
}
]
}
],
"predict": [
{
"c": "<style>span { display: block; }</style><span>a</span><span>b</span>",
"o": [
"stacked",
"side by side"
],
"a": "stacked",
"why": "Block elements stack.",
"v": "$$(\"span\")[1].getBoundingClientRect().top > $$(\"span\")[0].getBoundingClientRect().top ? \"stacked\" : \"side by side\""
},
{
"c": "<style>.f { display: flex; width: 400px; } .a { flex: 1; } .b { flex: 3; }</style><div class=\"f\"><div class=\"a\"></div><div class=\"b\"></div></div>",
"o": [
"100",
"200",
"133"
],
"a": "100",
"why": "One of four shares.",
"v": "String(Math.round(rect(\".a\").width))"
},
{
"c": "<style>.g { display: grid; width: 300px; grid-template-columns: 100px 1fr 1fr; }</style><div class=\"g\"><div></div><div class=\"x\"></div></div>",
"o": [
"100",
"150",
"200"
],
"a": "100",
"why": "(300 - 100) / 2.",
"v": "String(Math.round(rect(\".x\").width))"
},
{
"c": "<style>.p { position: relative; margin: 30px; } .c { position: absolute; top: 0; left: 0; }</style><div class=\"p\"><span class=\"c\">x</span></div>",
"o": [
"0",
"30"
],
"a": "0",
"why": "Relative to the positioned parent.",
"v": "String(Math.round(rect(\".c\").left - rect(\".p\").left))"
},
{
"c": "<style>.f { display: flex; flex-direction: column; justify-content: center; height: 100px; } i { height: 20px; }</style><div class=\"f\"><i></i></div>",
"o": [
"40",
"0"
],
"a": "40",
"why": "In a column, justify-content is vertical: (100 - 20) / 2.",
"v": "String(Math.round(rect(\"i\").top - rect(\".f\").top))"
},
{
"c": "<style>.g { display: grid; grid-template-columns: repeat(2, 1fr); } .s { grid-column: span 2; }</style><div class=\"g\"><div>1</div><div class=\"s\">2</div><div>3</div></div>",
"o": [
"3",
"2"
],
"a": "3",
"why": "1 alone, then the span, then 3.",
"v": "String(css(\".g\", \"grid-template-rows\").split(\" \").length)"
},
{
"c": "<style>div { position: absolute; top: 0; left: 0; width: 40px; height: 40px; } #a { z-index: 5; }</style><div id=\"a\"></div><div id=\"b\"></div>",
"o": [
"a",
"b"
],
"a": "a",
"why": "z-index 5 beats auto.",
"v": "document.elementFromPoint(5, 5).id"
},
{
"c": "<style>.f { display: flex; width: 200px; } .f div { width: 150px; }</style><div class=\"f\"><div class=\"a\"></div><div></div></div>",
"o": [
"100",
"150"
],
"a": "100",
"why": "Items shrink to fit by default.",
"v": "String(Math.round(rect(\".a\").width))"
},
{
"c": "<style>.g { display: grid; width: 410px; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); }</style><div class=\"g\"></div>",
"o": [
"3",
"4"
],
"a": "3",
"why": "4 × 100 + 3 × 10 = 430 > 410.",
"v": "String(css(\".g\", \"grid-template-columns\").split(\" \").length)"
},
{
"c": "<style>b { width: 300px; height: 300px; }</style><p><b>x</b></p>",
"o": [
"content width",
"300px"
],
"a": "content width",
"why": "b is inline: width is ignored.",
"v": "rect(\"b\").width < 300 ? \"content width\" : \"300px\""
}
],
"bugs": [
{
"c": "<style>\n  .card { width: 200px; height: 80px; border: 1px solid; margin: 40px; }\n  .close { position: absolute; top: 4px; right: 4px; }\n</style>\n<div class=\"card\"><button class=\"close\">×</button></div>",
"o": "The close button should sit in the card's top-right corner, not the page's.",
"tip": "",
"fix": "<style>\n  .card { position: relative; width: 200px; height: 80px; border: 1px solid; margin: 40px; }\n  .close { position: absolute; top: 4px; right: 4px; }\n</style>\n<div class=\"card\"><button class=\"close\">×</button></div>",
"v": "Math.abs(rect(\".close\").right - rect(\".card\").right) < 10 && Math.abs(rect(\".close\").top - rect(\".card\").top) < 10"
},
{
"c": "<style>\n  .row { justify-content: space-between; width: 300px; }\n</style>\n<div class=\"row\"><span>Left</span><span>Right</span></div>",
"o": "Left and Right should sit at opposite edges of the row.",
"tip": "",
"fix": "<style>\n  .row { display: flex; justify-content: space-between; width: 300px; }\n</style>\n<div class=\"row\"><span>Left</span><span>Right</span></div>",
"v": "Math.round(rect(\".row span:last-child\").right) === Math.round(rect(\".row\").right)"
},
{
"c": "<style>\n  .center { display: flex; align-items: center; height: 100px; width: 300px; }\n</style>\n<div class=\"center\"><span>Centered?</span></div>",
"o": "The text should be centred horizontally too.",
"tip": "",
"fix": "<style>\n  .center { display: flex; align-items: center; justify-content: center; height: 100px; width: 300px; }\n</style>\n<div class=\"center\"><span>Centered?</span></div>",
"v": "Math.abs((rect(\".center span\").left + rect(\".center span\").right) / 2 - (rect(\".center\").left + rect(\".center\").right) / 2) < 2"
},
{
"c": "<style>\n  .grid { display: grid; grid-template-columns: repeat(3 1fr); }\n</style>\n<div class=\"grid\"><div>a</div><div>b</div><div>c</div></div>",
"o": "There should be three columns (check the repeat() syntax).",
"tip": "",
"fix": "<style>\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); }\n</style>\n<div class=\"grid\"><div>a</div><div>b</div><div>c</div></div>",
"v": "css(\".grid\", \"grid-template-columns\").split(\" \").length === 3"
},
{
"c": "<style>\n  .page { display: grid; grid-template-areas: \"head head\" \"side main\"; }\n  .h { grid-area: header; }\n</style>\n<div class=\"page\"><div class=\"h\">Header</div><div>Side</div><div>Main</div></div>",
"o": "The header should span the top row: its grid-area name must match the template.",
"tip": "",
"fix": "<style>\n  .page { display: grid; grid-template-areas: \"head head\" \"side main\"; }\n  .h { grid-area: head; }\n</style>\n<div class=\"page\"><div class=\"h\">Header</div><div>Side</div><div>Main</div></div>",
"v": "Math.round(rect(\".h\").width) === Math.round(rect(\".page\").width)"
},
{
"c": "<style>\n  .menu { position: absolute; top: 20px; left: 0; width: 100px; height: 60px; background: white; }\n  .hero { position: relative; z-index: 2; height: 100px; background: teal; }\n  nav { position: relative; }\n</style>\n<nav>Menu<div class=\"menu\">Item</div></nav><div class=\"hero\"></div>",
"o": "The menu should appear above the hero.",
"tip": "",
"fix": "<style>\n  .menu { position: absolute; top: 20px; left: 0; z-index: 10; width: 100px; height: 60px; background: white; }\n  .hero { position: relative; z-index: 2; height: 100px; background: teal; }\n  nav { position: relative; }\n</style>\n<nav>Menu<div class=\"menu\">Item</div></nav><div class=\"hero\"></div>",
"v": "!!document.elementFromPoint(rect(\".menu\").left + 10, rect(\".menu\").bottom - 5).closest(\".menu\")"
},
{
"c": "<style>\n  .row { display: flex; width: 400px; }\n  .side { width: 150px; }\n  .main { flex: 1; }\n</style>\n<div class=\"row\"><div class=\"side\">Side</div><div class=\"main\">averyveryveryveryverylongunbrokenwordthatwontwrapanywhereatallreally</div></div>",
"o": "The sidebar should stay 150px wide: stop it shrinking (flex-shrink: 0 or flex: none) and let main shrink (min-width: 0).",
"tip": "",
"fix": "<style>\n  .row { display: flex; width: 400px; }\n  .side { flex: 0 0 150px; }\n  .main { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n</style>\n<div class=\"row\"><div class=\"side\">Side</div><div class=\"main\">averyveryveryveryverylongunbrokenwordthatwontwrapanywhereatallreally</div></div>",
"v": "Math.round(rect(\".side\").width) === 150 && rect(\".main\").right <= rect(\".row\").right + 1"
},
{
"c": "<style>\n  .wrap { border: 2px solid teal; }\n  .wrap img { float: left; width: 60px; height: 60px; }\n</style>\n<div class=\"wrap\"><img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E\" alt=\"\"></div>",
"o": "The container should wrap around its floated image (display: flow-root).",
"tip": "",
"fix": "<style>\n  .wrap { border: 2px solid teal; display: flow-root; }\n  .wrap img { float: left; width: 60px; height: 60px; }\n</style>\n<div class=\"wrap\"><img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E\" alt=\"\"></div>",
"v": "rect(\".wrap\").height >= 60"
}
]
});
