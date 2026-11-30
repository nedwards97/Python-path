/* generated from course-src/htmlcss/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Visual polish: motion, effects and typography",
"blurb": "The details that make interfaces feel professional: transitions, transforms and keyframe animations done accessibly; shadows, gradients and filters; web fonts and typographic rhythm; styled form controls; SVG icons; and a spacing and token system, ending with a polished product card.",
"lessons": [
{
"t": "Transitions",
"m": 16,
"b": "<p>A <strong>transition</strong> animates a property smoothly when its value changes (on hover, focus, or a class toggled by JavaScript):</p>\n<pre><code>.btn { background: teal; transition: background-color 200ms ease, transform 200ms ease; }\n.btn:hover { background: #0b5d5d; transform: translateY(-2px); }</code></pre>\n<ul><li>Parts: <strong>property</strong> (or <code>all</code>, best avoided), <strong>duration</strong>, <strong>timing function</strong>, optional <strong>delay</strong>.</li><li>Timing functions: <code>ease</code> (default), <code>linear</code>, <code>ease-in</code> (slow start: exits), <code>ease-out</code> (slow end: entrances, feels responsive), <code>ease-in-out</code>, and custom <code>cubic-bezier()</code>.</li><li>Put the transition on the <em>base</em> state so it animates both ways.</li></ul>\n<p>Good UI motion is quick: 150–300ms for small changes. Animate <code>transform</code> and <code>opacity</code> where possible; they're cheap for the browser (GPU-composited). Animating <code>width</code>, <code>height</code>, <code>top</code> or <code>margin</code> forces layout on every frame and can stutter.</p>",
"ex": "<style>\n  .btn { background: teal; color: white; border: 0; padding: 10px 18px; border-radius: 999px; transition: background-color 200ms ease, transform 200ms ease-out, box-shadow 200ms; }\n  .btn:hover, .btn:focus-visible { background: #0b5d5d; transform: translateY(-2px); box-shadow: 0 6px 14px rgba(0,0,0,.2); }\n  .slow { transition-duration: 1s; }\n  .fade { opacity: .4; transition: opacity 300ms; }\n  .fade:hover { opacity: 1; }\n</style>\n<button class=\"btn\">Hover me</button> <button class=\"btn slow\">Slow (1s)</button>\n<p class=\"fade\">Hover to fade in</p>",
"task": "<p>Give <code>.card</code> a transition on <code>transform</code> and <code>box-shadow</code>, both <code>200ms</code> with <code>ease-out</code>. On <code>.card:hover</code>, lift it with <code>transform: translateY(-4px)</code> and add <code>box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15)</code>.</p>",
"st": "<style>\n  .card { padding: 16px; border-radius: 12px; background: #f4f1ea; width: 220px; }\n</style>\n<div class=\"card\">Hover me</div>",
"ck": "const props = css(\".card\", \"transition-property\").split(\",\").map((s) => s.trim());\nassert(props.includes(\"transform\") && props.includes(\"box-shadow\") && !props.includes(\"all\"), \"Transition transform and box-shadow (not all).\");\nassert(css(\".card\", \"transition-duration\").split(\",\").every((d) => d.trim() === \"0.2s\"), \"Use a 200ms duration.\");\nassert(css(\".card\", \"transition-timing-function\").split(/,\\s*(?![^(]*\\))/).every((d) => d.trim() === \"ease-out\"), \"Use ease-out.\");\nconst hov = rules().find((r) => /\\.card:hover/.test(r.sel));\nassert(hov && /translateY\\(-4px\\)/.test(hov.text) && /box-shadow:\\s*(rgba\\(0, 0, 0, 0\\.15\\) 0px 8px 20px|0px 8px 20px rgba\\(0, 0, 0, 0\\.15\\))/.test(hov.text), \"On hover: transform: translateY(-4px) and box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15).\");",
"h": ".card { transition: transform 200ms ease-out, box-shadow 200ms ease-out; } .card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15); }",
"s": "<style>\n  .card { padding: 16px; border-radius: 12px; background: #f4f1ea; width: 220px; transition: transform 200ms ease-out, box-shadow 200ms ease-out; }\n  .card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15); }\n</style>\n<div class=\"card\">Hover me</div>",
"deeper": "<p>You can't transition to or from <code>display: none</code> by default, but modern CSS adds <code>transition-behavior: allow-discrete</code> and <code>@starting-style</code> to animate elements as they appear and disappear (dialogs, popovers), previously JavaScript-only.</p>\n<p>Durations matter: Material Design suggests ~100ms for small toggles, 200–300ms for most transitions and longer only for large, complex movements. Exit animations are usually faster than entrances.</p>\n<p><code>will-change: transform</code> hints the browser to prepare a layer; use it sparingly and only for elements that are about to animate.</p>",
"terms": [
[
"transition",
"Smoothly animates property changes."
],
[
"duration",
"How long the transition takes."
],
[
"timing function",
"The acceleration curve, like ease-out."
],
[
"composited properties",
"transform and opacity, cheap to animate."
]
],
"mistakes": [
"transition: all, animating things you didn't intend.",
"Putting the transition only on :hover so it snaps back.",
"Animating width or top instead of transform."
],
"recap": [
"transition: property duration timing delay.",
"Put it on the base state.",
"150–300ms for UI.",
"Prefer transform and opacity."
],
"qs": [
{
"q": "What's the transition duration, in seconds?",
"w": "250ms.",
"v": "css(\"p\", \"transition-duration\")",
"c": "<style>p { transition: color 250ms ease; }</style><p>x</p>",
"a": [
"0.25s",
"0.25"
]
},
{
"q": "Which properties are cheapest to animate?",
"w": "They skip layout.",
"o": [
"transform and opacity",
"width and height",
"top and left"
],
"a": 0
},
{
"q": "Which timing function suits elements entering the screen?",
"w": "Fast start, gentle stop.",
"o": [
"ease-out",
"ease-in",
"linear"
],
"a": 0
},
{
"q": "Where should the transition property go so it animates both ways?",
"w": "Otherwise it snaps back.",
"o": [
"On the base state",
"Only on :hover"
],
"a": 0
},
{
"q": "What's the transition property?",
"w": "A comma-separated list.",
"v": "css(\"p\", \"transition-property\")",
"c": "<style>p { transition: opacity 1s, transform 1s; }</style><p>x</p>",
"a": "opacity, transform"
},
{
"q": "What's a sensible duration for a button hover effect?",
"w": "Quick and responsive.",
"o": [
"150–300ms",
"1–2 seconds",
"20ms"
],
"a": 0
}
]
},
{
"t": "Transforms",
"m": 14,
"b": "<p><code>transform</code> moves, rotates, scales and skews an element <em>visually</em> without affecting layout (neighbours don't move):</p>\n<ul><li><code>translate(x, y)</code>, <code>translateX()</code>, <code>translateY()</code>: move. Percentages are relative to the element's own size, so <code>translate(-50%, -50%)</code> centres an absolute element on a point.</li><li><code>rotate(45deg)</code>, <code>scale(1.1)</code>, <code>skew(10deg)</code>.</li><li>Combine in one declaration (applied right to left): <code>transform: translateY(-4px) scale(1.02)</code>.</li><li><code>transform-origin</code> sets the pivot point (default: the centre).</li></ul>\n<p>Modern CSS also has individual properties <code>translate</code>, <code>rotate</code> and <code>scale</code>, which can be set and transitioned independently: <code>.icon:hover { rotate: 90deg; }</code>. 3D transforms (<code>rotateY</code>, <code>perspective</code>) create card flips.</p>",
"ex": "<style>\n  .row { display: flex; gap: 24px; padding: 20px; }\n  .row div { width: 60px; height: 60px; background: teal; color: white; display: grid; place-items: center; border-radius: 8px; font-size: 12px; }\n  .t1 { transform: translateY(-10px); } .t2 { transform: rotate(15deg); } .t3 { transform: scale(1.2); } .t4 { transform: skewX(-10deg); }\n  .t5 { transform-origin: top left; transform: rotate(10deg); }\n  .chev { display: inline-block; transition: rotate 200ms; } details[open] .chev { rotate: 90deg; }\n</style>\n<div class=\"row\"><div class=\"t1\">move</div><div class=\"t2\">rotate</div><div class=\"t3\">scale</div><div class=\"t4\">skew</div><div class=\"t5\">origin</div></div>\n<details><summary><span class=\"chev\">▶</span> Rotating chevron</summary>Opened.</details>",
"task": "<p>Centre the <code>.badge</code> exactly on the top-right corner of the avatar: it's already positioned at <code>top: 0; left: 100%</code>, so add <code>transform: translate(-50%, -50%)</code>. Then make <code>.avatar:hover</code> scale up with <code>scale: 1.05</code> (the individual property).</p>",
"st": "<style>\n  .avatar { position: relative; width: 80px; height: 80px; background: teal; border-radius: 50%; margin: 30px; }\n  .badge { position: absolute; top: 0; left: 100%; width: 20px; height: 20px; background: tomato; border-radius: 50%; }\n</style>\n<div class=\"avatar\"><span class=\"badge\"></span></div>",
"ck": "const a = rect(\".avatar\"), b = rect(\".badge\");\nassert(Math.abs((b.left + b.right) / 2 - a.right) < 1 && Math.abs((b.top + b.bottom) / 2 - a.top) < 1, \"The badge's centre should sit on the avatar's top-right corner: transform: translate(-50%, -50%).\");\nassert(rules().some((r) => /\\.avatar:hover/.test(r.sel) && /scale:\\s*1\\.05/.test(r.text)), \"Add .avatar:hover { scale: 1.05; }.\");",
"h": ".badge { transform: translate(-50%, -50%); } .avatar:hover { scale: 1.05; }",
"s": "<style>\n  .avatar { position: relative; width: 80px; height: 80px; background: teal; border-radius: 50%; margin: 30px; }\n  .avatar:hover { scale: 1.05; }\n  .badge { position: absolute; top: 0; left: 100%; width: 20px; height: 20px; background: tomato; border-radius: 50%; transform: translate(-50%, -50%); }\n</style>\n<div class=\"avatar\"><span class=\"badge\"></span></div>",
"deeper": "<p>The avatar is round, so its bounding box corner is outside the circle; production badges often use <code>top: 14%; left: 86%</code> to sit on the circle's edge at 45°.</p>\n<p>Transforms create a stacking context and a containing block for fixed-position descendants, a surprise when a <code>position: fixed</code> modal inside a transformed parent stops being fixed to the viewport.</p>\n<p>Order matters in a transform list: <code>rotate(45deg) translateX(100px)</code> moves along the rotated axis; <code>translateX(100px) rotate(45deg)</code> moves first, then rotates in place.</p>",
"terms": [
[
"transform",
"Visual move, rotate, scale or skew without affecting layout."
],
[
"translate",
"Moves an element; % is relative to its own size."
],
[
"transform-origin",
"The pivot point for transforms."
],
[
"individual transform properties",
"translate, rotate and scale as separate properties."
]
],
"mistakes": [
"Using margins or top to animate movement.",
"Forgetting transforms don't move neighbours.",
"Combining transforms in the wrong order."
],
"recap": [
"translate, rotate, scale, skew.",
"translate % uses the element's own size.",
"transform-origin sets the pivot.",
"Individual properties: rotate, scale, translate."
],
"qs": [
{
"q": "Does transform: translateX(50px) move the next sibling?",
"w": "Layout is unaffected.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "How far left does the box move, in px?",
"w": "50% of its own 200px width.",
"v": "String(Math.round(300 + 8 - rect(\"div\").left))",
"c": "<style>div { width: 200px; height: 10px; transform: translateX(-50%); margin-left: 300px; }</style><div></div>",
"a": "100"
},
{
"q": "How wide does the box appear, in px?",
"w": "Scaled visually.",
"v": "String(Math.round(rect(\"div\").width))",
"c": "<style>div { width: 100px; height: 10px; transform: scale(1.5); }</style><div></div>",
"a": "150"
},
{
"q": "What is the default transform-origin?",
"w": "50% 50%.",
"o": [
"The centre",
"The top-left corner",
"The bottom"
],
"a": 0
},
{
"q": "Which individual property rotates without the transform property?",
"w": "rotate: 90deg.",
"a": "rotate"
},
{
"q": "Which centres an absolutely positioned element at top: 50%; left: 50%?",
"w": "Pulls it back by half its size.",
"o": [
"transform: translate(-50%, -50%)",
"margin: auto",
"transform: scale(0.5)"
],
"a": 0
}
]
},
{
"t": "Keyframe animations",
"m": 16,
"b": "<p>Transitions go from A to B when something changes. <strong>Keyframe animations</strong> run on their own, with any number of steps:</p>\n<pre><code>@keyframes pulse {\n  0%   { transform: scale(1); }\n  50%  { transform: scale(1.08); }\n  100% { transform: scale(1); }\n}\n.dot { animation: pulse 1.2s ease-in-out infinite; }</code></pre>\n<p>The <code>animation</code> shorthand sets <code>animation-name</code>, <code>-duration</code>, <code>-timing-function</code>, <code>-delay</code>, <code>-iteration-count</code> (a number or <code>infinite</code>), <code>-direction</code> (<code>alternate</code> plays back and forth), <code>-fill-mode</code> (<code>forwards</code> keeps the end state; <code>both</code> applies the first frame during the delay) and <code>-play-state</code>.</p>\n<p>Uses: loading spinners, skeleton shimmer, entrance animations, attention cues. Restraint is part of the craft: constant motion is distracting, and every animation needs a reduced-motion alternative.</p>",
"ex": "<style>\n  @keyframes spin { to { transform: rotate(360deg); } }\n  @keyframes rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n  @keyframes shimmer { to { background-position: -200% 0; } }\n  .spin { width: 28px; height: 28px; border: 3px solid #ddd; border-top-color: teal; border-radius: 50%; animation: spin 0.8s linear infinite; }\n  .rise { animation: rise 600ms ease-out both; }\n  .rise.d2 { animation-delay: 150ms; } .rise.d3 { animation-delay: 300ms; }\n  .skeleton { height: 14px; margin: 6px 0; border-radius: 6px; background: linear-gradient(90deg, #eee 25%, #f8f8f8 50%, #eee 75%); background-size: 200% 100%; animation: shimmer 1.4s linear infinite; }\n  @media (prefers-reduced-motion: reduce) { .spin, .rise, .skeleton { animation: none; } }\n</style>\n<div class=\"spin\"></div>\n<p class=\"rise\">Fades up</p><p class=\"rise d2\">Then me</p><p class=\"rise d3\">Then me</p>\n<div class=\"skeleton\"></div><div class=\"skeleton\" style=\"width: 60%\"></div>",
"task": "<p>Create <code>@keyframes fade-in</code> going from <code>opacity: 0</code> to <code>opacity: 1</code>. Apply it to <code>.toast</code>: <code>animation: fade-in 300ms ease-out forwards</code>. Then add a reduced-motion query setting <code>.toast</code>'s <code>animation</code> to <code>none</code>.</p>",
"st": "<style>\n  .toast { background: #1d1d1b; color: white; padding: 10px 16px; border-radius: 10px; display: inline-block; }\n</style>\n<div class=\"toast\">Workout saved ✓</div>",
"ck": "const kf = [...document.styleSheets].flatMap((s) => [...s.cssRules]).find((r) => r.type === CSSRule.KEYFRAMES_RULE && r.name === \"fade-in\");\nassert(kf, \"Create @keyframes fade-in.\");\nconst frames = [...kf.cssRules].map((f) => f.keyText + \"{\" + f.style.opacity);\nassert(frames.some((f) => /^0%\\{0$/.test(f)) && frames.some((f) => /^100%\\{1$/.test(f)), \"fade-in should go from opacity: 0 to opacity: 1.\");\nassert(css(\".toast\", \"animation-name\") === \"fade-in\" && css(\".toast\", \"animation-duration\") === \"0.3s\" && css(\".toast\", \"animation-timing-function\") === \"ease-out\" && css(\".toast\", \"animation-fill-mode\") === \"forwards\", \"Apply animation: fade-in 300ms ease-out forwards.\");\nassert(rules().some((r) => /prefers-reduced-motion:\\s*reduce/.test(r.media) && /\\.toast/.test(r.sel) && /animation[^;]*none/.test(r.text)), \"Add @media (prefers-reduced-motion: reduce) { .toast { animation: none; } }.\");",
"h": "@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } } .toast { animation: fade-in 300ms ease-out forwards; }",
"s": "<style>\n  @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }\n  .toast { background: #1d1d1b; color: white; padding: 10px 16px; border-radius: 10px; display: inline-block; animation: fade-in 300ms ease-out forwards; }\n  @media (prefers-reduced-motion: reduce) { .toast { animation: none; } }\n</style>\n<div class=\"toast\">Workout saved ✓</div>",
"deeper": "<p><strong>Scroll-driven animations</strong> (<code>animation-timeline: scroll()</code> or <code>view()</code>) tie progress to scrolling instead of time: reading progress bars and reveal-on-scroll effects with no JavaScript. <strong>View transitions</strong> (<code>document.startViewTransition()</code> and cross-document <code>@view-transition</code>) animate between page states.</p>\n<p>The Web Animations API (<code>el.animate(keyframes, options)</code>) is the JavaScript interface to the same engine, for dynamic animations.</p>\n<p>WCAG 2.3.3 asks that motion triggered by interaction can be disabled, and 2.2.2 requires a way to pause anything that moves for more than five seconds.</p>",
"terms": [
[
"@keyframes",
"Defines the steps of a named animation."
],
[
"animation",
"Applies keyframes with duration, timing, count and more."
],
[
"iteration-count",
"How many times it runs; infinite loops."
],
[
"fill-mode",
"Whether start or end styles apply outside the run."
],
[
"scroll-driven animation",
"Animation progress tied to scrolling."
]
],
"mistakes": [
"Endless decorative animation that distracts.",
"No reduced-motion alternative.",
"Forgetting fill-mode, so elements jump back at the end."
],
"recap": [
"@keyframes name { from {} to {} } or percentages.",
"animation: name duration timing delay count direction fill.",
"forwards keeps the end state.",
"Always provide reduced motion."
],
"qs": [
{
"q": "What's the animation name?",
"w": "The first identifier.",
"v": "css(\"p\", \"animation-name\")",
"c": "<style>@keyframes bob { to { transform: translateY(4px); } } p { animation: bob 1s infinite alternate; }</style><p>x</p>",
"a": "bob"
},
{
"q": "How many times does it run?",
"w": "The iteration count.",
"v": "css(\"p\", \"animation-iteration-count\")",
"c": "<style>@keyframes x { to { opacity: 0; } } p { animation: x 1s 3; }</style><p>x</p>",
"a": "3"
},
{
"q": "Which value keeps the final keyframe's styles after the animation ends?",
"w": "fill-mode.",
"o": [
"forwards",
"backwards",
"alternate"
],
"a": 0
},
{
"q": "What does animation-direction: alternate do?",
"w": "Smooth back-and-forth.",
"o": [
"Plays forwards then backwards each cycle",
"Plays in reverse only",
"Skips every other frame"
],
"a": 0
},
{
"q": "Which is the keyword for endless looping?",
"w": "animation-iteration-count: infinite.",
"a": "infinite"
},
{
"q": "Which animates based on scroll position?",
"w": "Scroll-driven animations.",
"o": [
"animation-timeline: scroll()",
"animation-scroll: on",
"@keyframes scroll"
],
"a": 0
}
]
},
{
"t": "Shadows, gradients and filters",
"m": 14,
"b": "<p>Depth and colour effects, all without images:</p>\n<ul><li><code>box-shadow: x y blur spread color</code>: <code>0 4px 12px rgba(0,0,0,.12)</code>. Layer several for realism (a tight dark one plus a soft wide one). <code>inset</code> draws inside.</li><li><code>text-shadow: 0 1px 2px rgba(0,0,0,.4)</code>: legibility on images.</li><li>Gradients are images: <code>linear-gradient(135deg, #1f6f5c, #5fc4a8)</code>, <code>radial-gradient(circle, gold, transparent)</code>, <code>conic-gradient()</code> (pie charts, colour wheels). Use them in <code>background</code> or <code>background-image</code>.</li><li><code>filter</code>: <code>blur(4px)</code>, <code>grayscale(1)</code>, <code>brightness(1.1)</code>, <code>drop-shadow()</code> (follows transparent shapes, unlike box-shadow).</li><li><code>backdrop-filter: blur(12px)</code>: frosted glass, blurring what's <em>behind</em> a translucent element (iOS-style bars).</li></ul>\n<p>Effects should support content, not compete with it: subtle shadows signal elevation, and text over gradients still needs enough contrast.</p>",
"ex": "<style>\n  .row { display: flex; gap: 12px; flex-wrap: wrap; }\n  .row > div { width: 110px; height: 70px; border-radius: 12px; display: grid; place-items: center; font-size: 12px; background: white; }\n  .s1 { box-shadow: 0 1px 2px rgba(0,0,0,.12), 0 8px 24px rgba(0,0,0,.1); }\n  .s2 { box-shadow: inset 0 2px 6px rgba(0,0,0,.2); }\n  .g1 { background: linear-gradient(135deg, #1f6f5c, #5fc4a8) !important; color: white; }\n  .g2 { background: conic-gradient(teal 0 65%, #ddd 0) !important; border-radius: 50% !important; width: 70px !important; }\n  .glass { position: relative; height: 90px; background: linear-gradient(90deg, tomato, gold, teal); border-radius: 12px; margin-top: 12px; }\n  .glass span { position: absolute; inset: 20px; background: rgba(255,255,255,.3); backdrop-filter: blur(10px); border-radius: 10px; display: grid; place-items: center; }\n  .gray { filter: grayscale(1); }\n</style>\n<div class=\"row\"><div class=\"s1\">layered shadow</div><div class=\"s2\">inset</div><div class=\"g1\">gradient</div><div class=\"g2\"></div><div class=\"g1 gray\">grayscale</div></div>\n<div class=\"glass\"><span>Frosted glass</span></div>",
"task": "<p>Polish the plan card: give <code>.plan</code> a layered shadow <code>box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(0, 0, 0, 0.08)</code>; give its <code>.header</code> a <code>linear-gradient(135deg, #1f6f5c, #5fc4a8)</code> background; and make <code>.plan.locked</code> grayscale with <code>filter: grayscale(1)</code>.</p>",
"st": "<style>\n  .plan { width: 240px; border-radius: 14px; overflow: hidden; background: white; margin: 12px; display: inline-block; vertical-align: top; }\n  .plan .header { color: white; padding: 16px; font-weight: bold; background: #1f6f5c; }\n  .plan p { padding: 0 16px; }\n</style>\n<div class=\"plan\"><div class=\"header\">Strength 101</div><p>3 days · 45 min</p></div>\n<div class=\"plan locked\"><div class=\"header\">Hypertrophy Pro</div><p>Unlock with Plus</p></div>",
"ck": "const sh = css(\".plan\", \"box-shadow\");\nassert(/rgba\\(0, 0, 0, 0\\.1\\) 0px 1px 2px 0px, rgba\\(0, 0, 0, 0\\.08\\) 0px 8px 24px 0px/.test(sh), \"Use the layered shadow: 0 1px 2px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(0, 0, 0, 0.08).\");\nassert(/linear-gradient\\(135deg, rgb\\(31, 111, 92\\), rgb\\(95, 196, 168\\)\\)/.test(css(\".plan .header\", \"background-image\")), \"Give .header background: linear-gradient(135deg, #1f6f5c, #5fc4a8).\");\nassert(css(\".plan.locked\", \"filter\") === \"grayscale(1)\" && css(\".plan:not(.locked)\", \"filter\") === \"none\", \"Make only .plan.locked filter: grayscale(1).\");",
"h": ".plan { box-shadow: 0 1px 2px rgba(0,0,0,.1), 0 8px 24px rgba(0,0,0,.08); } .plan .header { background: linear-gradient(135deg, #1f6f5c, #5fc4a8); } .plan.locked { filter: grayscale(1); }",
"s": "<style>\n  .plan { width: 240px; border-radius: 14px; overflow: hidden; background: white; margin: 12px; display: inline-block; vertical-align: top; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(0, 0, 0, 0.08); }\n  .plan .header { color: white; padding: 16px; font-weight: bold; background: linear-gradient(135deg, #1f6f5c, #5fc4a8); }\n  .plan p { padding: 0 16px; }\n  .plan.locked { filter: grayscale(1); }\n</style>\n<div class=\"plan\"><div class=\"header\">Strength 101</div><p>3 days · 45 min</p></div>\n<div class=\"plan locked\"><div class=\"header\">Hypertrophy Pro</div><p>Unlock with Plus</p></div>",
"deeper": "<p>Shadows look most natural when they share a light source: keep the x offset at 0 (light from above) and use the same direction everywhere. Josh Comeau's article on designing shadows shows how layered, tinted shadows (using a dark version of the background colour instead of pure black) look richer.</p>\n<p>Gradients through mid-tones can look muddy in sRGB; modern CSS lets you interpolate in other colour spaces: <code>linear-gradient(in oklch, blue, yellow)</code>.</p>\n<p>backdrop-filter and large blurs are expensive on low-end devices; use them on small areas like navigation bars.</p>",
"terms": [
[
"box-shadow",
"A shadow around (or inside) a box."
],
[
"linear-gradient",
"A gradient along a line, used as a background image."
],
[
"filter",
"Graphical effects like blur and grayscale on an element."
],
[
"backdrop-filter",
"Effects applied to what's behind an element."
],
[
"drop-shadow()",
"A filter shadow that follows transparent shapes."
]
],
"mistakes": [
"Heavy, dark shadows that look dated.",
"Text on gradients without checking contrast.",
"Expecting box-shadow to follow a PNG's transparent shape."
],
"recap": [
"Layered, subtle box-shadows.",
"Gradients are background images.",
"filter for effects; backdrop-filter for glass.",
"Effects support content."
],
"qs": [
{
"q": "Is a gradient a colour or an image in CSS?",
"w": "It goes in background-image.",
"o": [
"An image",
"A colour"
],
"a": 0
},
{
"q": "What is the filter value?",
"w": "Filters can be chained.",
"v": "css(\"img\", \"filter\")",
"c": "<style>img { filter: blur(2px) grayscale(1); }</style><img alt=\"\">",
"a": "blur(2px) grayscale(1)"
},
{
"q": "Which keyword draws a box-shadow inside the box?",
"w": "box-shadow: inset ...",
"a": "inset"
},
{
"q": "Which follows a transparent PNG's shape?",
"w": "box-shadow follows the box.",
"o": [
"filter: drop-shadow()",
"box-shadow"
],
"a": 0
},
{
"q": "Which property creates a frosted-glass effect?",
"w": "It blurs what's behind.",
"o": [
"backdrop-filter: blur()",
"filter: blur()",
"opacity"
],
"a": 0
},
{
"q": "What's the background-image?",
"w": "Colours computed to rgb.",
"v": "css(\"div\", \"background-image\")",
"c": "<style>div { background: linear-gradient(red, blue); }</style><div>x</div>",
"a": "linear-gradient(rgb(255, 0, 0), rgb(0, 0, 255))"
}
]
},
{
"t": "Web fonts and typography",
"m": 16,
"b": "<p>Typography is most of web design. The essentials:</p>\n<ul><li><strong>Font stacks</strong> with fallbacks: <code>font-family: \"Inter\", system-ui, sans-serif;</code>. <code>system-ui</code> uses the device's own font (San Francisco on Apple devices): fast and native-looking.</li><li><strong>Web fonts</strong> load with <code>@font-face</code> (self-hosted <code>.woff2</code>) or a service like Google Fonts. Add <code>font-display: swap</code> so text shows immediately in a fallback font instead of staying invisible.</li><li><strong>Line height</strong> 1.4–1.7 for body text (unitless). Tighter (1.1–1.2) for large headings.</li><li><strong>Line length</strong> 45–75 characters: <code>max-width: 65ch</code>.</li><li><strong>A type scale</strong>: sizes from a ratio (e.g. 1.25): 16, 20, 25, 31, 39px, rather than random values.</li><li><code>font-weight</code> (400 regular, 600 semibold, 700 bold), <code>letter-spacing</code> (slightly negative for big headings, positive for small caps), <code>text-wrap: balance</code> for even headline lines, <code>text-wrap: pretty</code> to avoid lonely last words.</li></ul>",
"ex": "<style>\n  .article { font-family: Georgia, \"Times New Roman\", serif; line-height: 1.6; max-width: 48ch; }\n  .article h2 { font-family: system-ui, sans-serif; font-size: 1.95rem; line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance; margin: 0 0 8px; }\n  .eyebrow { font: 600 0.75rem/1 system-ui, sans-serif; text-transform: uppercase; letter-spacing: 0.08em; color: teal; }\n  .num { font-variant-numeric: tabular-nums; font-family: system-ui; }\n</style>\n<div class=\"article\">\n  <p class=\"eyebrow\">Nutrition</p>\n  <h2>How much protein do you really need to build muscle?</h2>\n  <p>Comfortable line height and a limited line length make long text far easier to read, on a phone or a big monitor.</p>\n  <p class=\"num\">Tabular numbers align: 111.1<br>888.8</p>\n</div>",
"task": "<p>Set up the article typography: on <code>.post</code> use <code>font-family: system-ui, sans-serif</code>, a unitless <code>line-height: 1.6</code>, and <code>max-width: 65ch</code>. Make <code>.post h1</code> <code>line-height: 1.15</code>, <code>letter-spacing: -0.02em</code> and <code>text-wrap: balance</code>.</p>",
"st": "<article class=\"post\">\n  <h1>Five mistakes beginners make when tracking calories</h1>\n  <p>Tracking works best when it's consistent rather than perfect. Here's what tends to go wrong in the first few weeks, and how to fix it without obsessing over every gram.</p>\n</article>",
"ck": "assert(/system-ui/.test(css(\".post\", \"font-family\")), \"Use font-family: system-ui, sans-serif.\");\nassert(Math.abs(px(\".post p\", \"line-height\") / px(\".post p\", \"font-size\") - 1.6) < 0.01, \"Use line-height: 1.6.\");\nassert(rules().some((r) => r.sel === \".post\" && /line-height:\\s*1\\.6(;|\\s)/.test(r.text)), \"Make the line-height unitless (1.6, not 1.6em).\");\nassert(rules().some((r) => r.sel === \".post\" && /max-width:\\s*65ch/.test(r.text)), \"Use max-width: 65ch.\");\nassert(Math.abs(px(\".post h1\", \"line-height\") / px(\".post h1\", \"font-size\") - 1.15) < 0.01, \"Give the h1 line-height: 1.15.\");\nassert(Math.abs(px(\".post h1\", \"letter-spacing\") / px(\".post h1\", \"font-size\") + 0.02) < 0.002, \"Give the h1 letter-spacing: -0.02em.\");\nassert(/balance/.test(css(\".post h1\", \"text-wrap\") || css(\".post h1\", \"text-wrap-style\")), \"Give the h1 text-wrap: balance.\");",
"h": ".post { font-family: system-ui, sans-serif; line-height: 1.6; max-width: 65ch; } .post h1 { line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance; }",
"s": "<style>\n  .post { font-family: system-ui, sans-serif; line-height: 1.6; max-width: 65ch; }\n  .post h1 { line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance; }\n</style>\n<article class=\"post\">\n  <h1>Five mistakes beginners make when tracking calories</h1>\n  <p>Tracking works best when it's consistent rather than perfect. Here's what tends to go wrong in the first few weeks, and how to fix it without obsessing over every gram.</p>\n</article>",
"deeper": "<p>A self-hosted font looks like: <code>@font-face { font-family: \"Inter\"; src: url(\"/fonts/inter.woff2\") format(\"woff2\"); font-weight: 100 900; font-display: swap; }</code>. The weight range means it's a <strong>variable font</strong>: one file containing every weight, often smaller than several static files.</p>\n<p>Preload the most important font file (<code>&lt;link rel=\"preload\" href=\"/fonts/inter.woff2\" as=\"font\" type=\"font/woff2\" crossorigin&gt;</code>) to reduce the flash of fallback text, and tune the fallback with <code>size-adjust</code> so the swap doesn't shift layout.</p>\n<p>Unitless line-height is inherited as a ratio, so a large heading gets proportionally large line spacing; <code>1.6em</code> would be computed once on the parent and inherited as a fixed pixel value, cramping bigger text.</p>",
"terms": [
[
"font stack",
"A list of fonts with fallbacks."
],
[
"@font-face",
"Declares a custom font file."
],
[
"font-display: swap",
"Shows fallback text immediately while the font loads."
],
[
"variable font",
"One font file with a continuous range of weights or widths."
],
[
"type scale",
"Font sizes derived from a consistent ratio."
]
],
"mistakes": [
"Invisible text while fonts load (no font-display).",
"Long lines across wide screens.",
"line-height with units that inherit badly."
],
"recap": [
"system-ui is fast and native.",
"font-display: swap; prefer woff2 and variable fonts.",
"Body line-height ~1.5–1.7; headings ~1.1–1.2.",
"65ch line length; a type scale."
],
"qs": [
{
"q": "What line-height does the span compute to, in px?",
"w": "Unitless ratios are recomputed: 20 × 2.",
"v": "String(px(\"span\", \"line-height\"))",
"c": "<style>div { font-size: 10px; line-height: 2; } span { font-size: 20px; display: block; }</style><div><span>x</span></div>",
"a": "40"
},
{
"q": "What line-height does the span compute to with em, in px?",
"w": "2em of the parent (20px) is inherited as-is.",
"v": "String(px(\"span\", \"line-height\"))",
"c": "<style>div { font-size: 10px; line-height: 2em; } span { font-size: 20px; display: block; }</style><div><span>x</span></div>",
"a": "20"
},
{
"q": "Which font-display value shows fallback text immediately?",
"w": "Then swaps in the web font.",
"o": [
"swap",
"block",
"hidden"
],
"a": 0
},
{
"q": "Which font format should you serve today?",
"w": "Best compression, universal support.",
"o": [
"woff2",
"ttf",
"eot"
],
"a": 0
},
{
"q": "What's a comfortable maximum line length for body text?",
"w": "45–75 characters.",
"o": [
"About 65ch",
"100% of the screen",
"20ch"
],
"a": 0
},
{
"q": "Which value evens out the lines of a multi-line headline?",
"w": "Great for headings.",
"a": [
"text-wrap: balance",
"balance"
]
}
]
},
{
"t": "Styling form controls",
"m": 14,
"b": "<p>Form controls used to be nearly impossible to style. Modern CSS makes it straightforward:</p>\n<ul><li><code>accent-color: teal</code>: recolours checkboxes, radios, range sliders and progress bars in one line, keeping native behaviour and accessibility.</li><li>Inputs: set <code>font: inherit</code>, padding, a border, a radius, and a clear <code>:focus-visible</code> style.</li><li><code>appearance: none</code> removes native styling completely (custom selects, switches); you then own every state.</li><li>Validation feedback with <code>:user-invalid</code> (only after the user interacts) instead of <code>:invalid</code> (which flags empty required fields immediately).</li><li><code>::placeholder</code> for placeholder text; <code>caret-color</code> for the text cursor.</li></ul>\n<p>Keep targets large (at least 44px tall on touch), labels visible, and states (hover, focus, disabled, invalid) distinct, not by colour alone.</p>\n<p>On iPhone, inputs with a font-size below 16px make Safari zoom in on focus: use at least 16px.</p>",
"ex": "<style>\n  form { display: grid; gap: 10px; max-width: 300px; accent-color: #1f6f5c; }\n  .field { font: inherit; font-size: 16px; padding: 10px 12px; border: 1.5px solid #bbb; border-radius: 10px; }\n  .field:focus-visible { outline: 3px solid #5fc4a8; outline-offset: 1px; border-color: #1f6f5c; }\n  .field:user-invalid { border-color: crimson; }\n  .switch { appearance: none; width: 44px; height: 26px; border-radius: 999px; background: #ccc; position: relative; transition: background-color .2s; }\n  .switch::before { content: \"\"; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: white; transition: translate .2s; }\n  .switch:checked { background: #1f6f5c; } .switch:checked::before { translate: 18px 0; }\n</style>\n<form>\n  <input class=\"field\" type=\"email\" placeholder=\"you@example.com\" required>\n  <label><input type=\"checkbox\" checked> Accent-coloured checkbox</label>\n  <input type=\"range\" value=\"70\">\n  <label><input class=\"switch\" type=\"checkbox\" role=\"switch\"> Custom switch</label>\n</form>",
"task": "<p>Style the form: set <code>accent-color: #1f6f5c</code> on the form; give <code>.input</code> <code>font: inherit</code>, <code>font-size: 16px</code>, <code>padding: 10px 12px</code>, <code>border: 1px solid #bbb</code> and <code>border-radius: 8px</code>; add a <code>.input:focus-visible</code> rule with <code>outline: 3px solid #5fc4a8</code>; and colour the border <code>crimson</code> on <code>:user-invalid</code>.</p>",
"st": "<form class=\"signup\">\n  <label>Email <input class=\"input\" type=\"email\" required></label>\n  <label><input type=\"checkbox\"> Send me weekly tips</label>\n  <button>Sign up</button>\n</form>",
"ck": "assert(css(\".signup\", \"accent-color\") === \"rgb(31, 111, 92)\", \"Set accent-color: #1f6f5c on the form.\");\nassert(css(\".input\", \"font-size\") === \"16px\" && css(\".input\", \"padding-top\") === \"10px\" && css(\".input\", \"padding-left\") === \"12px\", \"Give .input font-size: 16px and padding: 10px 12px.\");\nassert(css(\".input\", \"border-top-width\") === \"1px\" && css(\".input\", \"border-top-color\") === \"rgb(187, 187, 187)\" && css(\".input\", \"border-top-left-radius\") === \"8px\", \"Give .input border: 1px solid #bbb and border-radius: 8px.\");\nassert(css(\".input\", \"font-family\") === css(\"body\", \"font-family\"), \"Use font: inherit on .input.\");\nassert(rules().some((r) => /\\.input:focus-visible/.test(r.sel) && /outline:\\s*(3px solid rgb\\(95, 196, 168\\)|rgb\\(95, 196, 168\\) solid 3px)/.test(r.text)), \"Add .input:focus-visible { outline: 3px solid #5fc4a8; }.\");\nassert(rules().some((r) => /\\.input:user-invalid/.test(r.sel) && /crimson|rgb\\(220, 20, 60\\)/.test(r.text)), \"Add .input:user-invalid { border-color: crimson; }.\");",
"h": ".signup { accent-color: #1f6f5c; } .input { font: inherit; font-size: 16px; padding: 10px 12px; border: 1px solid #bbb; border-radius: 8px; } .input:focus-visible { outline: 3px solid #5fc4a8; } .input:user-invalid { border-color: crimson; }",
"s": "<style>\n  .signup { accent-color: #1f6f5c; }\n  .input { font: inherit; font-size: 16px; padding: 10px 12px; border: 1px solid #bbb; border-radius: 8px; }\n  .input:focus-visible { outline: 3px solid #5fc4a8; }\n  .input:user-invalid { border-color: crimson; }\n</style>\n<form class=\"signup\">\n  <label>Email <input class=\"input\" type=\"email\" required></label>\n  <label><input type=\"checkbox\"> Send me weekly tips</label>\n  <button>Sign up</button>\n</form>",
"deeper": "<p>Customisable <code>&lt;select&gt;</code> is arriving: <code>appearance: base-select</code> lets you style the dropdown, its options and the picker with plain CSS, replacing heavy JavaScript select libraries.</p>\n<p><code>field-sizing: content</code> makes inputs and textareas grow with their content. <code>:has()</code> helps too: <code>label:has(+ input:required)::after { content: \" *\"; }</code> marks required fields automatically.</p>\n<p>When you use <code>appearance: none</code> on a checkbox, keep it a real <code>input</code> (with <code>role=\"switch\"</code> for toggles) so keyboard and screen-reader behaviour remain native.</p>",
"terms": [
[
"accent-color",
"Recolours native checkboxes, radios, ranges and progress bars."
],
[
"appearance: none",
"Removes a control's native styling."
],
[
":user-invalid",
"Matches invalid fields after the user has interacted."
],
[
"caret-color",
"The colour of the text cursor."
]
],
"mistakes": [
"Inputs below 16px causing iPhone zoom.",
"Removing focus outlines without a replacement.",
"Showing errors on untouched required fields."
],
"recap": [
"accent-color for native controls.",
"font: inherit, padding, radius, focus-visible.",
":user-invalid for friendly validation.",
"appearance: none means owning every state."
],
"qs": [
{
"q": "Which property recolours a checkbox while keeping it native?",
"w": "One line.",
"a": "accent-color"
},
{
"q": "What's the accent colour?",
"w": "It inherits from the form.",
"v": "css(\"input\", \"accent-color\")",
"c": "<style>form { accent-color: teal; }</style><form><input type=\"checkbox\"></form>",
"a": [
"rgb(0, 128, 128)",
"teal"
]
},
{
"q": "Below which font size does iPhone Safari zoom into focused inputs?",
"w": "Use at least 16px.",
"a": [
"16px",
"16"
]
},
{
"q": "Which pseudo-class waits for user interaction before flagging errors?",
"w": "Friendlier validation.",
"o": [
":user-invalid",
":invalid",
":required"
],
"a": 0
},
{
"q": "What does appearance: none do?",
"w": "You own every state then.",
"o": [
"Removes native styling so you can draw the control yourself",
"Hides the control",
"Disables it"
],
"a": 0
},
{
"q": "Does an empty required field match :invalid immediately?",
"w": "That's why :user-invalid exists.",
"v": "$(\"input\").matches(\":invalid\") ? \"yes\" : \"no\"",
"c": "<input required>",
"a": "yes"
}
]
},
{
"t": "SVG icons and currentColor",
"m": 14,
"b": "<p><strong>SVG</strong> (Scalable Vector Graphics) draws shapes with markup, so icons stay crisp at any size and can be styled with CSS. Inline SVG lives right in the HTML:</p>\n<pre><code>&lt;svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\"&gt;\n  &lt;path d=\"M12 2 L22 22 L2 22 Z\" fill=\"currentColor\"/&gt;\n&lt;/svg&gt;</code></pre>\n<ul><li><code>viewBox</code> defines the internal coordinate system; <code>width</code>/<code>height</code> set the display size.</li><li><code>fill</code> and <code>stroke</code> colour shapes. <code>currentColor</code> means \"the element's text colour\", so the icon automatically matches the text around it, including hover states.</li><li>Decorative icons next to text: <code>aria-hidden=\"true\"</code>. Icon-only buttons need an accessible name: <code>&lt;button aria-label=\"Delete\"&gt;</code>.</li></ul>\n<p>Icon sets like Lucide, Heroicons and SF Symbols-style libraries provide SVGs ready to paste.</p>",
"ex": "<style>\n  .btn { display: inline-flex; align-items: center; gap: 6px; color: #1f6f5c; background: none; border: 1.5px solid currentColor; padding: 6px 12px; border-radius: 999px; font: inherit; }\n  .btn:hover { color: tomato; }\n  .btn svg { width: 18px; height: 18px; }\n</style>\n<button class=\"btn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 5v14M5 12h14\"/></svg>Add set</button>\n<button class=\"btn\" aria-label=\"Favourite\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z\"/></svg></button>",
"task": "<p>Make the icon follow the button's text colour: change the path's <code>fill</code> from <code>#000</code> to <code>currentColor</code>. Mark the SVG <code>aria-hidden=\"true\"</code>, and give the icon-only button an accessible name with <code>aria-label=\"Delete workout\"</code>. Size the svg to <code>20px</code> with CSS (width and height).</p>",
"st": "<style>\n  .icon-btn { color: crimson; background: none; border: 0; padding: 8px; }\n</style>\n<button class=\"icon-btn\">\n  <svg viewBox=\"0 0 24 24\"><path fill=\"#000\" d=\"M6 7h12l-1 14H7L6 7zm3-3h6l1 2H8l1-2z\"/></svg>\n</button>",
"ck": "assert($(\"path\").getAttribute(\"fill\") === \"currentColor\", 'Set fill=\"currentColor\" on the path.');\nassert(getComputedStyle($(\"path\")).fill === \"rgb(220, 20, 60)\", \"The icon should now be crimson like the button text.\");\nassert($(\"svg\").getAttribute(\"aria-hidden\") === \"true\", 'Add aria-hidden=\"true\" to the svg.');\nassert($(\"button\").getAttribute(\"aria-label\") === \"Delete workout\", 'Add aria-label=\"Delete workout\" to the button.');\nassert(Math.round(rect(\"svg\").width) === 20 && Math.round(rect(\"svg\").height) === 20, \"Size the svg to 20px wide and tall.\");",
"h": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" .../></svg> and .icon-btn svg { width: 20px; height: 20px; }",
"s": "<style>\n  .icon-btn { color: crimson; background: none; border: 0; padding: 8px; }\n  .icon-btn svg { width: 20px; height: 20px; }\n</style>\n<button class=\"icon-btn\" aria-label=\"Delete workout\">\n  <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M6 7h12l-1 14H7L6 7zm3-3h6l1 2H8l1-2z\"/></svg>\n</button>",
"deeper": "<p>Other ways to use SVG: as an <code>&lt;img src=\"logo.svg\" alt=\"...\"&gt;</code> (simple, cacheable, but not styleable with your CSS), as a CSS background, or with <code>mask-image</code> so a single <code>background-color</code> colours it. Sprite sheets with <code>&lt;use href=\"#icon-plus\"&gt;</code> reuse one definition many times.</p>\n<p>SVG shapes: <code>rect</code>, <code>circle</code>, <code>line</code>, <code>polyline</code>, <code>path</code> (the general one; its <code>d</code> attribute is a mini drawing language). Stroke animations with <code>stroke-dasharray</code>/<code>stroke-dashoffset</code> create \"drawing\" effects.</p>\n<p>Optimise exported SVGs with SVGO (or svgomg.net): design tools add lots of unnecessary metadata.</p>",
"terms": [
[
"SVG",
"An XML-based vector image format."
],
[
"viewBox",
"The SVG's internal coordinate system."
],
[
"currentColor",
"A keyword for the element's current text colour."
],
[
"aria-hidden",
"Hides decorative content from screen readers."
]
],
"mistakes": [
"Hard-coded icon colours that ignore hover and themes.",
"Icon-only buttons with no accessible name.",
"Decorative icons read aloud by screen readers."
],
"recap": [
"Inline SVG with viewBox.",
"fill/stroke: currentColor.",
"aria-hidden on decorative icons; aria-label on icon buttons.",
"Size with CSS."
],
"qs": [
{
"q": "What colour is the circle?",
"w": "It follows the text colour.",
"v": "getComputedStyle($(\"circle\")).fill",
"c": "<p style=\"color: teal\"><svg width=\"20\" height=\"20\"><circle cx=\"10\" cy=\"10\" r=\"10\" fill=\"currentColor\"/></svg></p>",
"a": [
"rgb(0, 128, 128)",
"teal"
]
},
{
"q": "Which attribute defines an SVG's coordinate system?",
"w": "viewBox=\"0 0 24 24\".",
"a": "viewBox"
},
{
"q": "How should a decorative icon next to a text label be marked?",
"w": "The label already says it.",
"o": [
"aria-hidden=\"true\"",
"alt=\"\"",
"role=\"img\""
],
"a": 0
},
{
"q": "What does an icon-only button need?",
"w": "Otherwise screen readers say just \"button\".",
"o": [
"An accessible name, like aria-label",
"A title attribute only",
"Nothing"
],
"a": 0
},
{
"q": "How wide does the svg display, in px?",
"w": "Scales crisply.",
"v": "String(Math.round(rect(\"svg\").width))",
"c": "<style>svg { width: 48px; }</style><svg viewBox=\"0 0 24 24\"></svg>",
"a": "48"
},
{
"q": "Which SVG element draws arbitrary shapes?",
"w": "Using the d attribute.",
"a": [
"path",
"<path>"
]
}
]
},
{
"t": "Spacing systems and design tokens",
"m": 14,
"b": "<p>Professional interfaces feel consistent because they draw from a small set of values instead of improvising. Those named values are <strong>design tokens</strong>:</p>\n<pre><code>:root {\n  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;\n  --space-4: 16px; --space-6: 24px; --space-8: 32px;\n  --radius-sm: 6px; --radius-md: 12px; --radius-full: 999px;\n  --shadow-1: 0 1px 2px rgb(0 0 0 / .1);\n  --font-body: system-ui, sans-serif;\n  --step-0: 1rem; --step-1: 1.25rem; --step-2: 1.563rem;\n}</code></pre>\n<ul><li>A spacing scale on a 4px or 8px grid makes rhythm automatic.</li><li>Colour tokens come in two layers: <em>primitives</em> (<code>--green-700</code>) and <em>semantic</em> roles (<code>--color-primary</code>, <code>--color-danger</code>, <code>--color-surface</code>). Components use semantic tokens, which is what makes themes possible.</li><li>Use <code>gap</code> and the <strong>owl selector</strong> <code>.stack > * + * { margin-top: var(--space-4); }</code> for vertical rhythm.</li></ul>\n<p>Design tools like Figma export tokens, and systems like Apple's Human Interface Guidelines, Material Design and Tailwind are built on the same idea.</p>",
"ex": "<style>\n  :root { --space-2: 8px; --space-4: 16px; --radius-md: 12px; --green-700: #1f6f5c; --color-primary: var(--green-700); --color-surface: #f4f1ea; }\n  .stack > * + * { margin-top: var(--space-4); }\n  .card { background: var(--color-surface); padding: var(--space-4); border-radius: var(--radius-md); }\n  .card .btn { background: var(--color-primary); color: white; border: 0; padding: var(--space-2) var(--space-4); border-radius: 999px; }\n  .card > * { margin: 0; }\n</style>\n<div class=\"card stack\"><h3>Consistent card</h3><p>Every space is a token from the scale.</p><button class=\"btn\">Action</button></div>",
"task": "<p>Replace the magic numbers with tokens: on <code>:root</code> define <code>--space-2: 8px</code>, <code>--space-4: 16px</code>, <code>--radius-md: 12px</code> and <code>--color-primary: #1f6f5c</code>. Then rewrite <code>.card</code> and <code>.card .btn</code> so every padding, radius and colour uses <code>var()</code>, and add a <code>.stack > * + *</code> rule with <code>margin-top: var(--space-4)</code>.</p>",
"st": "<style>\n  .card { padding: 16px; border-radius: 12px; background: #f4f1ea; }\n  .card > * { margin: 0; }\n  .card .btn { background: #1f6f5c; color: white; padding: 8px 16px; border: 0; border-radius: 12px; }\n</style>\n<div class=\"card stack\"><h3>Today</h3><p>Upper body, 45 minutes</p><button class=\"btn\">Start</button></div>",
"ck": "const root = getComputedStyle(document.documentElement);\nconst want = {\"--space-2\": \"8px\", \"--space-4\": \"16px\", \"--radius-md\": \"12px\", \"--color-primary\": \"#1f6f5c\"};\nfor (const [k, v] of Object.entries(want)) assert(root.getPropertyValue(k).trim().toLowerCase() === v, \"Define \" + k + \": \" + v + \" on :root.\");\nconst card = rules().find((r) => r.sel === \".card\"), btn = rules().find((r) => r.sel === \".card .btn\");\nassert(card && /padding:\\s*var\\(--space-4\\)/.test(card.text) && /border-radius:\\s*var\\(--radius-md\\)/.test(card.text), \".card should use var(--space-4) and var(--radius-md).\");\nassert(btn && /background(-color)?:\\s*var\\(--color-primary\\)/.test(btn.text) && /padding:\\s*var\\(--space-2\\) var\\(--space-4\\)/.test(btn.text) && /border-radius:\\s*var\\(--radius-md\\)/.test(btn.text), \".card .btn should use var(--color-primary), padding: var(--space-2) var(--space-4) and var(--radius-md).\");\nconst kids = $$(\".card > *\");\nassert(css(\".card p\", \"margin-top\") === \"16px\" && css(\".card .btn\", \"margin-top\") === \"16px\" && getComputedStyle(kids[0]).marginTop === \"0px\", \"Add .stack > * + * { margin-top: var(--space-4); }.\");",
"h": ":root { --space-2: 8px; --space-4: 16px; --radius-md: 12px; --color-primary: #1f6f5c; } .card { padding: var(--space-4); ... } .stack > * + * { margin-top: var(--space-4); }",
"s": "<style>\n  :root { --space-2: 8px; --space-4: 16px; --radius-md: 12px; --color-primary: #1f6f5c; }\n  .card { padding: var(--space-4); border-radius: var(--radius-md); background: #f4f1ea; }\n  .card > * { margin: 0; }\n  .stack > * + * { margin-top: var(--space-4); }\n  .card .btn { background: var(--color-primary); color: white; padding: var(--space-2) var(--space-4); border: 0; border-radius: var(--radius-md); }\n</style>\n<div class=\"card stack\"><h3>Today</h3><p>Upper body, 45 minutes</p><button class=\"btn\">Start</button></div>",
"deeper": "<p>Why does <code>.stack > * + *</code> beat <code>.card > * { margin: 0 }</code>? Both have specificity (0,1,0) (the universal selector adds nothing), so they tie and the later rule wins. Order matters; in a real codebase you'd put the reset in an earlier cascade layer.</p>\n<p>The W3C Design Tokens Community Group defines a JSON format for tokens so tools (Figma, Style Dictionary) can generate CSS variables, iOS Swift constants and Android resources from one source of truth: the same brand values in your web app and your App Store app.</p>\n<p>The \"owl\" name comes from <code>* + *</code> looking like an owl's eyes; Heydon Pickering popularised it as \"lobotomized owl\".</p>",
"terms": [
[
"design token",
"A named design decision, like --space-4."
],
[
"spacing scale",
"A limited set of spacing values on a grid."
],
[
"semantic token",
"A role-based token like --color-primary."
],
[
"owl selector",
"* + *, spacing between siblings."
]
],
"mistakes": [
"Magic numbers (13px, 17px) everywhere.",
"Components using primitive colours directly, blocking theming.",
"Margins on every element instead of a stack rule or gap."
],
"recap": [
"Tokens for space, radius, colour, type.",
"4px/8px spacing grid.",
"Primitive → semantic tokens.",
"Stacks with gap or * + *."
],
"qs": [
{
"q": "How many paragraphs get a top margin?",
"w": "Every element after another.",
"v": "String($$(\".s p\").filter((p) => getComputedStyle(p).marginTop === \"10px\").length)",
"c": "<style>.s > * + * { margin-top: 10px; } p { margin: 0; }</style><div class=\"s\"><p>a</p><p>b</p><p>c</p></div>",
"a": "2"
},
{
"q": "What is the padding, in px?",
"w": "From the token.",
"v": "String(px(\"p\", \"padding-top\"))",
"c": "<style>:root { --space-3: 12px; } p { padding: var(--space-3); }</style><p>x</p>",
"a": "12"
},
{
"q": "Which is a semantic token?",
"w": "Named by role.",
"o": [
"--color-danger",
"--red-600",
"--hex-ff0000"
],
"a": 0
},
{
"q": "Which grid do most spacing scales use?",
"w": "Easy multiples.",
"o": [
"4px or 8px",
"5px or 10px",
"3px"
],
"a": 0
},
{
"q": "Why do components use semantic tokens rather than primitives?",
"w": "Dark mode swaps the mapping.",
"o": [
"So themes can remap roles to different primitives",
"They load faster",
"Browsers require it"
],
"a": 0
},
{
"q": "What does the selector * + * match?",
"w": "The owl.",
"o": [
"Any element that directly follows another element",
"Every element twice",
"Only the first child"
],
"a": 0
}
]
},
{
"t": "Level project: a polished product card",
"m": 35,
"project": true,
"b": "<p>Build a polished, accessible product card for a meal-plan subscription. Requirements:</p>\n<ul><li>Tokens on <code>:root</code>: <code>--space-4: 16px</code>, <code>--radius-lg: 16px</code>, <code>--color-primary: #1f6f5c</code>.</li><li><code>.product</code>: padding <code>var(--space-4)</code>, radius <code>var(--radius-lg)</code>, a layered <code>box-shadow</code> (at least two shadows), and a transition on <code>transform</code>.</li><li>Inside <code>@media (hover: hover)</code>, <code>.product:hover</code> lifts with <code>translate: 0 -4px</code> (or <code>transform: translateY(-4px)</code>).</li><li><code>.product img</code>: <code>width: 100%</code>, <code>aspect-ratio: 16 / 9</code>, <code>object-fit: cover</code>, rounded with <code>var(--radius-lg)</code>.</li><li><code>.price</code>: <code>font-variant-numeric: tabular-nums</code>.</li><li><code>.cta</code>: background <code>var(--color-primary)</code>, white text, and a <code>:focus-visible</code> outline.</li><li>The heart icon uses <code>fill=\"currentColor\"</code> and is <code>aria-hidden</code>; its button has an <code>aria-label</code>.</li><li>A reduced-motion query removing the card's transition.</li></ul>",
"ex": "<style>\n  .mini { width: 180px; padding: 12px; border-radius: 14px; box-shadow: 0 1px 2px rgb(0 0 0 / .1), 0 8px 20px rgb(0 0 0 / .08); }\n</style>\n<div class=\"mini\">A layered-shadow card</div>",
"task": "<p>Build the product card.</p>",
"st": "<style>\n  body { font-family: system-ui, sans-serif; background: #fafaf7; }\n  .product { width: 300px; background: white; }\n  .row { display: flex; align-items: center; justify-content: space-between; }\n  .cta { color: white; border: 0; padding: 10px 18px; border-radius: 999px; font: inherit; }\n  .fav { background: none; border: 0; color: tomato; }\n  .fav svg { width: 22px; height: 22px; }\n</style>\n<article class=\"product\">\n  <img alt=\"Containers of chicken, rice and vegetables\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='800' height='600' fill='%235fc4a8'/%3E%3C/svg%3E\" width=\"800\" height=\"600\">\n  <div class=\"row\"><h2>Lean Bulk Plan</h2>\n    <button class=\"fav\"><svg viewBox=\"0 0 24 24\"><path fill=\"#000\" d=\"M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z\"/></svg></button>\n  </div>\n  <p>High-protein meals, prepped for the week.</p>\n  <div class=\"row\"><span class=\"price\">$49.00/wk</span><button class=\"cta\">Subscribe</button></div>\n</article>",
"ck": "const root = getComputedStyle(document.documentElement);\nassert(root.getPropertyValue(\"--space-4\").trim() === \"16px\" && root.getPropertyValue(\"--radius-lg\").trim() === \"16px\" && root.getPropertyValue(\"--color-primary\").trim().toLowerCase() === \"#1f6f5c\", \"Define --space-4, --radius-lg and --color-primary on :root.\");\nconst P = rules().find((r) => r.sel === \".product\" && /var\\(--space-4\\)/.test(r.text));\nassert(P && /border-radius:\\s*var\\(--radius-lg\\)/.test(P.text), \".product should use padding: var(--space-4) and border-radius: var(--radius-lg).\");\nassert((css(\".product\", \"box-shadow\").match(/rgba?\\(/g) || []).length >= 2, \"Give .product a layered box-shadow (two or more shadows).\");\nassert(/transform|translate|all/.test(css(\".product\", \"transition-property\")), \"Give .product a transition on transform (or translate).\");\nassert(rules().some((r) => /hover:\\s*hover/.test(r.media) && /\\.product:hover/.test(r.sel) && /translate(Y)?\\(?:?\\s*(0px\\s+)?-4px|translate:\\s*0px -4px/.test(r.text)), \"Inside @media (hover: hover), lift .product:hover by 4px.\");\nconst im = rect(\".product img\");\nassert(Math.abs(im.width / im.height - 16 / 9) < 0.02 && css(\".product img\", \"object-fit\") === \"cover\" && css(\".product img\", \"border-top-left-radius\") === \"16px\", \"Make the image 16 / 9, object-fit: cover, rounded with var(--radius-lg).\");\nassert(css(\".price\", \"font-variant-numeric\") === \"tabular-nums\", \"Give .price font-variant-numeric: tabular-nums.\");\nassert(css(\".cta\", \"background-color\") === \"rgb(31, 111, 92)\" && rules().some((r) => /\\.cta:focus-visible/.test(r.sel) && /outline/.test(r.text)), \"Give .cta the primary background and a :focus-visible outline.\");\nassert($(\".fav path\").getAttribute(\"fill\") === \"currentColor\" && $(\".fav svg\").getAttribute(\"aria-hidden\") === \"true\" && ($(\".fav\").getAttribute(\"aria-label\") || \"\").length > 2, \"The heart needs fill=\\\"currentColor\\\", aria-hidden=\\\"true\\\" on the svg, and an aria-label on its button.\");\nassert(rules().some((r) => /prefers-reduced-motion:\\s*reduce/.test(r.media) && /\\.product/.test(r.sel) && /transition[^;]*none/.test(r.text)), \"Remove the card's transition inside @media (prefers-reduced-motion: reduce).\");",
"h": "Tokens on :root, var() in .product, @media (hover: hover) { .product:hover { translate: 0 -4px; } }, and @media (prefers-reduced-motion: reduce) { .product { transition: none; } }.",
"s": "<style>\n  :root { --space-4: 16px; --radius-lg: 16px; --color-primary: #1f6f5c; }\n  body { font-family: system-ui, sans-serif; background: #fafaf7; }\n  .product { width: 300px; background: white; padding: var(--space-4); border-radius: var(--radius-lg); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 10px 30px rgba(0, 0, 0, 0.08); transition: translate 200ms ease-out; }\n  @media (hover: hover) { .product:hover { translate: 0 -4px; } }\n  .product img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: var(--radius-lg); display: block; }\n  .row { display: flex; align-items: center; justify-content: space-between; }\n  .price { font-variant-numeric: tabular-nums; font-weight: 600; }\n  .cta { background: var(--color-primary); color: white; border: 0; padding: 10px 18px; border-radius: 999px; font: inherit; }\n  .cta:focus-visible { outline: 3px solid #5fc4a8; outline-offset: 2px; }\n  .fav { background: none; border: 0; color: tomato; }\n  .fav svg { width: 22px; height: 22px; }\n  @media (prefers-reduced-motion: reduce) { .product { transition: none; } }\n</style>\n<article class=\"product\">\n  <img alt=\"Containers of chicken, rice and vegetables\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='800' height='600' fill='%235fc4a8'/%3E%3C/svg%3E\" width=\"800\" height=\"600\">\n  <div class=\"row\"><h2>Lean Bulk Plan</h2>\n    <button class=\"fav\" aria-label=\"Save Lean Bulk Plan to favourites\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z\"/></svg></button>\n  </div>\n  <p>High-protein meals, prepped for the week.</p>\n  <div class=\"row\"><span class=\"price\">$49.00/wk</span><button class=\"cta\">Subscribe</button></div>\n</article>",
"deeper": "<p>Compare your card with App Store product pages and Apple's own web cards: generous padding, one clear call to action, restrained shadow, consistent radius. Polish is mostly consistency and restraint.</p>\n<p>A clickable whole-card pattern (the entire card opens the plan) is best done with one real link inside, stretched with a <code>::after { position: absolute; inset: 0; }</code>, so screen readers hear a single link rather than a giant one.</p>\n<p>Check the card in dark mode, at 200% zoom and with Reduce Motion on: three quick tests that catch most polish problems.</p>",
"terms": [
[
"polish",
"Consistent spacing, type, motion and states."
],
[
"call to action (CTA)",
"The main action you want users to take."
],
[
"tabular numbers",
"Digits of equal width so prices align."
],
[
"elevation",
"Perceived height, shown with shadows."
]
],
"mistakes": [
"Multiple competing calls to action.",
"Inconsistent radii and spacing.",
"Motion without reduced-motion handling."
],
"recap": [
"Tokens drive every value.",
"Subtle layered shadows and quick transforms.",
"Accessible icons and focus states.",
"Reduced motion respected."
],
"mac": "<p>Open the card in Safari, then use Develop → Show Web Inspector → Elements to tweak token values live on :root and watch the whole card update, the fastest way to explore a design.</p>",
"qs": [
{
"q": "Which property makes digits align vertically in prices?",
"w": "Equal-width digits.",
"a": [
"font-variant-numeric",
"font-variant-numeric: tabular-nums",
"tabular-nums"
]
},
{
"q": "Which media query should wrap the hover lift?",
"w": "Avoid sticky hover on touch.",
"o": [
"(hover: hover)",
"(pointer: coarse)",
"print"
],
"a": 0
},
{
"q": "How should the decorative heart svg be marked?",
"w": "The button's aria-label names it.",
"a": [
"aria-hidden=\"true\"",
"aria-hidden"
]
},
{
"q": "Which keyword makes the heart follow the button's colour?",
"w": "fill=\"currentColor\".",
"a": "currentColor"
},
{
"q": "Which properties should the lift animate?",
"w": "Cheap and smooth.",
"o": [
"transform/translate",
"top",
"margin-top"
],
"a": 0
},
{
"q": "How many calls to action should a product card usually have?",
"w": "Focus.",
"o": [
"One primary",
"As many as possible",
"None"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "<style>div { width: 100px; height: 20px; transform: scale(2); }</style><div></div>",
"o": [
"200",
"100"
],
"a": "200",
"why": "Scaled visually.",
"v": "String(Math.round(rect(\"div\").width))"
},
{
"c": "<style>p { transition: opacity 0.5s, color 2s; }</style><p>x</p>",
"o": [
"0.5s, 2s",
"2s"
],
"a": "0.5s, 2s",
"why": "One per property.",
"v": "css(\"p\", \"transition-duration\")"
},
{
"c": "<style>a { color: teal; } svg { fill: currentColor; }</style><a href=\"#\"><svg><rect width=\"5\" height=\"5\"/></svg></a>",
"o": [
"teal",
"black"
],
"a": "teal",
"why": "currentColor is teal.",
"v": "named(getComputedStyle($(\"rect\")).fill)"
},
{
"c": "<style>div { font-size: 20px; line-height: 1.5; }</style><div>x</div>",
"o": [
"30",
"1.5",
"20"
],
"a": "30",
"why": "20 × 1.5.",
"v": "String(px(\"div\", \"line-height\"))"
},
{
"c": "<style>@keyframes k { to { opacity: 0; } } p { animation: k 2s 500ms infinite; }</style><p>x</p>",
"o": [
"0.5s",
"2s"
],
"a": "0.5s",
"why": "The second time value is the delay.",
"v": "css(\"p\", \"animation-delay\")"
},
{
"c": "<style>div { box-shadow: 0 2px 4px red, 0 8px 16px blue; }</style><div>x</div>",
"o": [
"2",
"1"
],
"a": "2",
"why": "Two layers.",
"v": "String(css(\"div\", \"box-shadow\").split(\"px, \").length)"
},
{
"c": "<style>div { width: 100px; height: 100px; transform: translate(50%, 0); margin: 0; } body { margin: 0; }</style><div></div>",
"o": [
"50",
"0"
],
"a": "50",
"why": "50% of its own width.",
"v": "String(Math.round(rect(\"div\").left))"
},
{
"c": "<style>:root { --gap: 6px; } .s { display: flex; gap: calc(var(--gap) * 2); }</style><div class=\"s\"><i>a</i><i>b</i></div>",
"o": [
"12px",
"6px"
],
"a": "12px",
"why": "calc with a token.",
"v": "css(\".s\", \"column-gap\")"
},
{
"c": "<style>input { accent-color: crimson; }</style><input type=\"checkbox\">",
"o": [
"crimson",
"auto"
],
"a": "crimson",
"why": "Set directly.",
"v": "named(css(\"input\", \"accent-color\"))"
},
{
"c": "<style>p { letter-spacing: 0.1em; font-size: 20px; }</style><p>x</p>",
"o": [
"2",
"0.1"
],
"a": "2",
"why": "0.1 × 20px.",
"v": "String(px(\"p\", \"letter-spacing\"))"
}
],
"bugs": [
{
"c": "<style>\n  .btn { background: teal; }\n  .btn:hover { background: navy; transition: background-color 300ms; }\n</style>\n<button class=\"btn\">Go</button>",
"o": "The transition should apply in both directions: move it to the base .btn rule.",
"tip": "",
"fix": "<style>\n  .btn { background: teal; transition: background-color 300ms; }\n  .btn:hover { background: navy; }\n</style>\n<button class=\"btn\">Go</button>",
"v": "css(\".btn\", \"transition-duration\") === \"0.3s\""
},
{
"c": "<style>\n  .spin { animation: spinner 1s linear infinite; width: 20px; height: 20px; border: 2px solid; border-radius: 50%; border-top-color: transparent; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n</style>\n<div class=\"spin\"></div>",
"o": "The animation name doesn't match the keyframes: use spin.",
"tip": "",
"fix": "<style>\n  .spin { animation: spin 1s linear infinite; width: 20px; height: 20px; border: 2px solid; border-radius: 50%; border-top-color: transparent; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n</style>\n<div class=\"spin\"></div>",
"v": "css(\".spin\", \"animation-name\") === \"spin\""
},
{
"c": "<style>\n  .link { color: teal; }\n  .link:hover { color: tomato; }\n</style>\n<a class=\"link\" href=\"#\"><svg viewBox=\"0 0 10 10\" width=\"10\" height=\"10\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"5\" r=\"5\" fill=\"teal\"/></svg> Profile</a>",
"o": "The icon should follow the link colour on hover too: fill it with currentColor.",
"tip": "",
"fix": "<style>\n  .link { color: teal; }\n  .link:hover { color: tomato; }\n</style>\n<a class=\"link\" href=\"#\"><svg viewBox=\"0 0 10 10\" width=\"10\" height=\"10\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"5\" r=\"5\" fill=\"currentColor\"/></svg> Profile</a>",
"v": "$(\"circle\").getAttribute(\"fill\") === \"currentColor\""
},
{
"c": "<style>\n  .box { width: 100px; height: 40px; background: teal; transition: left 300ms; position: relative; left: 0; }\n  .box:hover { left: 40px; }\n</style>\n<div class=\"box\"></div>",
"o": "Animate with a transform instead of left: transition transform and use translate on hover.",
"tip": "",
"fix": "<style>\n  .box { width: 100px; height: 40px; background: teal; transition: transform 300ms; }\n  .box:hover { transform: translateX(40px); }\n</style>\n<div class=\"box\"></div>",
"v": "/transform|translate/.test(css(\".box\", \"transition-property\")) && rules().some((r) => /\\.box:hover/.test(r.sel) && /translate/.test(r.text))"
},
{
"c": "<style>\n  input { font-size: 13px; padding: 8px; }\n</style>\n<label>Name <input></label>",
"o": "iPhones zoom into inputs smaller than 16px: make the font-size 16px.",
"tip": "",
"fix": "<style>\n  input { font-size: 16px; padding: 8px; }\n</style>\n<label>Name <input></label>",
"v": "px(\"input\", \"font-size\") >= 16"
},
{
"c": "<style>\n  .post { line-height: 1.6em; font-size: 16px; }\n  .post h1 { font-size: 40px; }\n</style>\n<div class=\"post\"><h1>Big headline that wraps onto two lines when narrow</h1></div>",
"o": "The heading's lines overlap because 1.6em is inherited as 25.6px: make the line-height unitless.",
"tip": "",
"fix": "<style>\n  .post { line-height: 1.6; font-size: 16px; }\n  .post h1 { font-size: 40px; }\n</style>\n<div class=\"post\"><h1>Big headline that wraps onto two lines when narrow</h1></div>",
"v": "px(\".post h1\", \"line-height\") > 40"
},
{
"c": "<style>\n  .toast { animation: in 300ms ease-out; }\n  @keyframes in { from { opacity: 0; } to { opacity: 1; } }\n</style>\n<div class=\"toast\">Saved</div>",
"o": "Respect Reduce Motion: remove the animation inside prefers-reduced-motion: reduce.",
"tip": "",
"fix": "<style>\n  .toast { animation: in 300ms ease-out; }\n  @keyframes in { from { opacity: 0; } to { opacity: 1; } }\n  @media (prefers-reduced-motion: reduce) { .toast { animation: none; } }\n</style>\n<div class=\"toast\">Saved</div>",
"v": "rules().some((r) => /prefers-reduced-motion:\\s*reduce/.test(r.media) && /animation[^;]*none/.test(r.text))"
},
{
"c": "<style>\n  .fav { color: tomato; background: none; border: 0; }\n</style>\n<button class=\"fav\"><svg viewBox=\"0 0 10 10\" width=\"20\" height=\"20\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"5\" r=\"5\" fill=\"currentColor\"/></svg></button>",
"o": "The icon-only button has no accessible name: add an aria-label.",
"tip": "",
"fix": "<style>\n  .fav { color: tomato; background: none; border: 0; }\n</style>\n<button class=\"fav\" aria-label=\"Add to favourites\"><svg viewBox=\"0 0 10 10\" width=\"20\" height=\"20\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"5\" r=\"5\" fill=\"currentColor\"/></svg></button>",
"v": "($(\".fav\").getAttribute(\"aria-label\") || \"\").trim().length > 0"
}
]
});
