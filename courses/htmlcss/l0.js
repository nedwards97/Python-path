/* generated from course-src/htmlcss/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "HTML foundations",
"blurb": "How browsers turn HTML into pages: elements, tags and attributes, document structure, text, links, images, lists, special characters and your first complete page.",
"lessons": [
{
"t": "What HTML is",
"m": 12,
"b": "<p><strong>HTML</strong> (HyperText Markup Language) describes the <em>structure and meaning</em> of a web page: this is a heading, this is a paragraph, this is a link. It isn't a programming language (there are no loops or variables); it's a <strong>markup language</strong> that labels content.</p>\n<p>Every page on the web is three layers working together:</p>\n<ul><li><strong>HTML</strong>: the content and structure (the nouns).</li><li><strong>CSS</strong>: the presentation: colours, spacing, layout (the adjectives). From Level 2.</li><li><strong>JavaScript</strong>: the behaviour (the verbs). That's the JavaScript course.</li></ul>\n<p>You label content with <strong>elements</strong>, written as tags: <code>&lt;h1&gt;Hello&lt;/h1&gt;</code> is an <code>h1</code> (top-level heading) element containing the text \"Hello\". The browser reads your HTML, builds a tree of elements in memory (the <strong>DOM</strong>), applies styles, and paints the result.</p>\n<p>In these lessons your code is a real page: press Run and the preview shows exactly what a browser shows.</p>",
"ex": "<h1>Nigel's Training Log</h1>\n<p>Leg day: squats, lunges and deadlifts.</p>\n<p>Next up: chemistry study session.</p>",
"task": "<p>Write a page with an <code>h1</code> heading containing <code>My First Page</code> and a paragraph (<code>p</code>) underneath containing any sentence.</p>",
"st": "<!-- Write your HTML here -->",
"ck": "assert($(\"h1\"), \"Add an h1 element.\");\nassert($(\"h1\").textContent.trim() === \"My First Page\", \"The h1 should say: My First Page\");\nassert($(\"p\") && $(\"p\").textContent.trim().length > 0, \"Add a paragraph with some text in a p element.\");\nassert($(\"h1\").compareDocumentPosition($(\"p\")) & Node.DOCUMENT_POSITION_FOLLOWING, \"Put the paragraph after the heading.\");",
"h": "<h1>My First Page</h1> then <p>...</p>",
"s": "<h1>My First Page</h1>\n<p>I'm learning to build websites.</p>",
"deeper": "<p>Tim Berners-Lee invented HTML in 1991 at CERN to share physics papers with links between them. Today the <strong>WHATWG</strong> maintains HTML as a \"living standard\" that browsers update continuously; \"HTML5\" was the big 2014 milestone and the name stuck.</p>\n<p>Browsers are forgiving: unclosed tags and typos rarely break a page, because the HTML parser has detailed rules for recovering from errors. That's convenient, but it means mistakes can hide. The W3C validator (validator.w3.org) and your editor's linting catch them.</p>\n<p>Separating structure (HTML) from presentation (CSS) means the same content can look completely different on a phone, a laptop, in print, or read aloud by a screen reader.</p>",
"terms": [
[
"HTML",
"The markup language describing a web page's structure and meaning."
],
[
"element",
"A piece of a page, like a heading or paragraph, written with tags."
],
[
"tag",
"The markup around content: <p> opens, </p> closes."
],
[
"DOM",
"The tree of elements the browser builds from HTML."
],
[
"markup language",
"A language that labels content rather than computing."
]
],
"mistakes": [
"Thinking HTML controls how things look (that's CSS's job).",
"Forgetting the closing tag's slash: <p> ... <p>.",
"Using headings to make text big rather than to mark headings."
],
"recap": [
"HTML labels content: structure and meaning.",
"CSS styles it; JavaScript makes it interactive.",
"Elements are written with opening and closing tags.",
"The browser builds a DOM tree from your HTML."
],
"qs": [
{
"q": "What does HTML stand for?",
"w": "Markup labels content.",
"a": "HyperText Markup Language"
},
{
"q": "Which layer controls colours and layout?",
"w": "HTML is structure; CSS is presentation.",
"o": [
"CSS",
"HTML",
"JavaScript"
],
"a": 0
},
{
"q": "How many paragraphs are on this page?",
"w": "Two p elements.",
"v": "$$(\"p\").length",
"c": "<h1>Log</h1>\n<p>One</p>\n<p>Two</p>",
"a": "2"
},
{
"q": "What text does the h1 contain?",
"w": "Nested elements' text is part of the heading.",
"v": "$(\"h1\").textContent",
"c": "<h1>Leg <b>day</b></h1>",
"a": "Leg day"
},
{
"q": "Who invented HTML?",
"w": "At CERN in 1991.",
"o": [
"Tim Berners-Lee",
"Brendan Eich",
"Steve Jobs"
],
"a": 0
},
{
"q": "What's the tree of elements a browser builds from HTML called?",
"w": "JavaScript manipulates it.",
"a": [
"DOM",
"the DOM",
"Document Object Model"
]
}
]
},
{
"t": "Elements, tags and attributes",
"m": 14,
"b": "<p>Most elements have an <strong>opening tag</strong>, content, and a <strong>closing tag</strong> with a slash: <code>&lt;p&gt;text&lt;/p&gt;</code>. Some are <strong>void elements</strong> with no content and no closing tag: <code>&lt;br&gt;</code> (line break), <code>&lt;hr&gt;</code> (divider), <code>&lt;img&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;meta&gt;</code>.</p>\n<p><strong>Attributes</strong> add information inside the opening tag, as <code>name=\"value\"</code>:</p>\n<pre><code>&lt;a href=\"https://example.com\" title=\"Visit\"&gt;Example&lt;/a&gt;\n&lt;p class=\"note\" id=\"intro\" lang=\"en\"&gt;Hi&lt;/p&gt;</code></pre>\n<ul><li><strong>Global attributes</strong> work on any element: <code>id</code> (unique on the page), <code>class</code> (groups for styling; several separated by spaces), <code>title</code>, <code>lang</code>, <code>hidden</code>.</li><li><strong>Boolean attributes</strong> need no value; their presence means true: <code>&lt;input disabled&gt;</code>.</li><li>Always quote values. Tag and attribute names are case-insensitive; write them in lowercase.</li></ul>\n<p>Elements <strong>nest</strong> inside each other, and must close in the reverse order they opened: <code>&lt;p&gt;&lt;strong&gt;Yes&lt;/strong&gt;&lt;/p&gt;</code>, never <code>&lt;p&gt;&lt;strong&gt;Yes&lt;/p&gt;&lt;/strong&gt;</code>.</p>",
"ex": "<p id=\"intro\" class=\"note big\">This paragraph has an id and two classes.</p>\n<p>Line one<br>Line two after a line break.</p>\n<hr>\n<p title=\"Hover over me\">Hover this paragraph to see its title as a tooltip.</p>\n<p hidden>You can't see this one: it has the hidden attribute.</p>",
"task": "<p>Create a paragraph with the id <code>status</code> and the classes <code>badge</code> and <code>success</code>, containing the text <code>Workout saved</code>. Below it, add a horizontal rule, then a paragraph with the <code>hidden</code> attribute containing <code>Draft</code>.</p>",
"st": "<p>Workout saved</p>",
"ck": "const st = $(\"#status\");\nassert(st && st.tagName === \"P\", \"Give the paragraph id=\\\"status\\\".\");\nassert(st.classList.contains(\"badge\") && st.classList.contains(\"success\"), \"Give it both classes: class=\\\"badge success\\\".\");\nassert(st.textContent.trim() === \"Workout saved\", \"Its text should be: Workout saved\");\nassert($(\"hr\"), \"Add an <hr> after it.\");\nconst hiddenP = $$(\"p\").find((p) => p.hidden);\nassert(hiddenP && hiddenP.textContent.trim() === \"Draft\", \"Add a hidden paragraph containing: Draft\");",
"h": "<p id=\"status\" class=\"badge success\">Workout saved</p> <hr> <p hidden>Draft</p>",
"s": "<p id=\"status\" class=\"badge success\">Workout saved</p>\n<hr>\n<p hidden>Draft</p>",
"deeper": "<p>Ids must be unique on a page; they're used for links to a section (<code>href=\"#intro\"</code>), for connecting labels to inputs, and by JavaScript. Classes can repeat and are the main hook for CSS.</p>\n<p><code>data-*</code> attributes store custom data on any element (<code>data-user-id=\"42\"</code>) for JavaScript to read, without inventing invalid attributes.</p>\n<p>In old XHTML, void elements were written <code>&lt;br /&gt;</code>. In HTML the slash is allowed but ignored, so you'll see both styles. JSX (React) requires it.</p>",
"terms": [
[
"attribute",
"Extra information on an element, written name=\"value\"."
],
[
"void element",
"An element with no content or closing tag, like <img>."
],
[
"global attribute",
"An attribute allowed on every element, like id or class."
],
[
"boolean attribute",
"An attribute whose presence means true, like disabled."
],
[
"nesting",
"Elements inside other elements, closed in reverse order."
]
],
"mistakes": [
"Reusing the same id on several elements.",
"Overlapping tags instead of nesting them properly.",
"Unquoted attribute values containing spaces."
],
"recap": [
"Most elements: <tag>content</tag>; void elements have no closing tag.",
"Attributes go in the opening tag: name=\"value\".",
"id is unique; class can repeat and hold several names.",
"Nest properly: close in reverse order."
],
"qs": [
{
"q": "How many classes does this element have?",
"w": "Classes are separated by spaces.",
"v": "$(\"p\").classList.length",
"c": "<p class=\"note big warning\">Hi</p>",
"a": "3"
},
{
"q": "Which of these is a void element?",
"w": "It has no content or closing tag.",
"o": [
"<img>",
"<p>",
"<h1>"
],
"a": 0
},
{
"q": "What is the paragraph's id?",
"w": "id=\"intro\".",
"v": "$(\"p\").id",
"c": "<p id=\"intro\" class=\"lead\">Hello</p>",
"a": "intro"
},
{
"q": "Which attribute must be unique on the page?",
"w": "Classes can repeat.",
"o": [
"id",
"class",
"title"
],
"a": 0
},
{
"q": "Is this paragraph shown?",
"w": "The hidden attribute hides it.",
"c": "<p hidden>Secret</p>",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's an attribute like disabled, whose presence means true, called?",
"w": "No value needed.",
"a": [
"boolean attribute",
"a boolean attribute"
]
}
]
},
{
"t": "The structure of an HTML document",
"m": 14,
"b": "<p>A complete HTML document has a standard skeleton:</p>\n<pre><code>&lt;!doctype html&gt;\n&lt;html lang=\"en\"&gt;\n  &lt;head&gt;\n    &lt;meta charset=\"utf-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;\n    &lt;title&gt;Training Log&lt;/title&gt;\n  &lt;/head&gt;\n  &lt;body&gt;\n    &lt;h1&gt;Training Log&lt;/h1&gt;\n  &lt;/body&gt;\n&lt;/html&gt;</code></pre>\n<ul><li><code>&lt;!doctype html&gt;</code> tells the browser to use modern standards mode.</li><li><code>&lt;html lang=\"en\"&gt;</code> is the root; <code>lang</code> helps screen readers pronounce text and translators detect the language.</li><li><code>&lt;head&gt;</code> holds information <em>about</em> the page (not shown): character encoding, the viewport for phones, the <code>&lt;title&gt;</code> (shown in the tab and in search results), links to CSS.</li><li><code>&lt;body&gt;</code> holds everything visible.</li></ul>\n<p>Indent nested elements to make the structure readable; browsers ignore the extra whitespace.</p>",
"ex": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Training Log</title>\n</head>\n<body>\n  <h1>Training Log</h1>\n  <p>The tab title comes from the title element in the head.</p>\n</body>\n</html>",
"task": "<p>Write a complete document: doctype, <code>html</code> with <code>lang=\"en\"</code>, a head with <code>meta charset=\"utf-8\"</code>, the viewport meta and the title <code>Recipe Box</code>, and a body containing an <code>h1</code> saying <code>Recipe Box</code>.</p>",
"st": "<h1>Recipe Box</h1>",
"ck": "assert(document.documentElement.lang === \"en\", \"Add lang=\\\"en\\\" to the html element.\");\nassert(document.title === \"Recipe Box\", \"Set the title to: Recipe Box\");\nassert($('meta[charset]') && /utf-8/i.test($('meta[charset]').getAttribute(\"charset\")), \"Add <meta charset=\\\"utf-8\\\"> in the head.\");\nconst vp = $('meta[name=\"viewport\"]');\nassert(vp && /width=device-width/.test(vp.content), \"Add the viewport meta: content=\\\"width=device-width, initial-scale=1\\\".\");\nassert($(\"h1\") && $(\"h1\").textContent.trim() === \"Recipe Box\", \"Add an h1 saying: Recipe Box\");",
"h": "Copy the skeleton from the lesson and change the title and heading.",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Recipe Box</title>\n</head>\n<body>\n  <h1>Recipe Box</h1>\n</body>\n</html>",
"deeper": "<p>Without a doctype, browsers fall back to \"quirks mode\", emulating bugs from 1990s browsers (different box sizing, odd table behaviour). The short <code>&lt;!doctype html&gt;</code> was chosen in HTML5 because it's the shortest string that triggers standards mode everywhere.</p>\n<p><code>charset=\"utf-8\"</code> must appear in the first 1024 bytes so the browser decodes text correctly; UTF-8 handles every language and emoji. Without the viewport meta, phones render the page as a zoomed-out 980px-wide desktop page.</p>\n<p>The head also carries the favicon (<code>&lt;link rel=\"icon\"&gt;</code>), the description shown in search results (<code>&lt;meta name=\"description\"&gt;</code>), and social preview data (Open Graph), covered in Level 7.</p>",
"terms": [
[
"doctype",
"The declaration that turns on standards mode."
],
[
"head",
"Information about the page, not displayed."
],
[
"body",
"The visible content of the page."
],
[
"title",
"The page name shown in the browser tab and search results."
],
[
"viewport meta",
"Tells phones to use the device width instead of a zoomed-out desktop width."
]
],
"mistakes": [
"Leaving out the doctype (quirks mode).",
"Putting visible content in the head.",
"Forgetting the viewport meta, so pages look tiny on phones."
],
"recap": [
"doctype, html (with lang), head, body.",
"The head holds meta tags, the title and CSS links.",
"charset utf-8 and the viewport meta in every page.",
"Indent to show structure."
],
"qs": [
{
"q": "What does this page's title say?",
"w": "The title element, not the heading.",
"v": "document.title",
"c": "<title>Gym Log</title>\n<h1>Welcome</h1>",
"a": "Gym Log"
},
{
"q": "Where does the title appear?",
"w": "It's metadata.",
"o": [
"In the browser tab and search results",
"At the top of the page body",
"Nowhere"
],
"a": 0
},
{
"q": "Which mode does a missing doctype trigger?",
"w": "Emulating old browser bugs.",
"o": [
"Quirks mode",
"Standards mode",
"Strict mode"
],
"a": 0
},
{
"q": "What language is this page in?",
"w": "The lang attribute on html.",
"v": "document.documentElement.lang",
"c": "<html lang=\"es\"><body><p>Hola</p></body></html>",
"a": "es"
},
{
"q": "Which element holds everything visible?",
"w": "The head holds metadata.",
"a": [
"body",
"<body>"
]
},
{
"q": "Which meta tag stops phones showing a zoomed-out desktop layout?",
"w": "width=device-width, initial-scale=1.",
"a": [
"viewport",
"the viewport meta",
"meta viewport"
]
}
]
},
{
"t": "Headings and paragraphs",
"m": 12,
"b": "<p>HTML has six heading levels, <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>, forming an outline of the page:</p>\n<ul><li>Use one <code>h1</code> for the page's main title.</li><li>Use <code>h2</code> for major sections, <code>h3</code> for subsections inside an h2, and so on. Don't skip levels (h2 straight to h4).</li><li>Choose the level by <em>structure</em>, not size. Size is CSS's job.</li></ul>\n<p>Screen-reader users jump between headings to navigate, and search engines use them to understand the page, so a correct outline matters far beyond looks.</p>\n<p>Paragraphs (<code>&lt;p&gt;</code>) hold blocks of text. HTML collapses whitespace: several spaces or line breaks in your code show as one space. Use separate paragraphs for separate ideas; use <code>&lt;br&gt;</code> only for line breaks that belong to the content (addresses, poems).</p>",
"ex": "<h1>Body Recomposition Plan</h1>\n<p>A 16-week plan for losing fat while building muscle.</p>\n<h2>Training</h2>\n<h3>Strength days</h3>\n<p>Squats,    bench    and rows.\n   These extra spaces and line breaks collapse into single spaces.</p>\n<h3>Conditioning</h3>\n<p>Two short HIIT sessions per week.</p>\n<h2>Nutrition</h2>\n<p>High protein, a modest calorie deficit.</p>",
"task": "<p>Build an outline for a study guide: an <code>h1</code> <code>Chemistry Study Guide</code>; two <code>h2</code> sections, <code>Atoms</code> and <code>Bonds</code>; under Atoms, two <code>h3</code> subsections, <code>Protons</code> and <code>Electrons</code>, each followed by a paragraph. Keep the order exactly as listed.</p>",
"st": "<h1>Chemistry Study Guide</h1>\n<h3>Atoms</h3>\n<h3>Bonds</h3>",
"ck": "const hs = $$(\"h1, h2, h3\").map((h) => h.tagName + \":\" + h.textContent.trim());\nassert(hs.join(\"|\") === \"H1:Chemistry Study Guide|H2:Atoms|H3:Protons|H3:Electrons|H2:Bonds\", \"The outline should be: h1 Chemistry Study Guide, h2 Atoms, h3 Protons, h3 Electrons, h2 Bonds. Yours: \" + hs.join(\", \"));\nconst h3s = $$(\"h3\");\nassert(h3s.every((h) => h.nextElementSibling && h.nextElementSibling.tagName === \"P\"), \"Follow each h3 with a paragraph.\");\nassert($$(\"h1\").length === 1, \"Use exactly one h1.\");",
"h": "h1, h2 Atoms, h3 Protons + p, h3 Electrons + p, h2 Bonds.",
"s": "<h1>Chemistry Study Guide</h1>\n<h2>Atoms</h2>\n<h3>Protons</h3>\n<p>Positive charge, in the nucleus.</p>\n<h3>Electrons</h3>\n<p>Negative charge, around the nucleus.</p>\n<h2>Bonds</h2>",
"deeper": "<p>Screen readers like VoiceOver (on your iPhone and Mac: <code>⌘ F5</code>) can list all headings and jump between them with a rotor gesture. Try it on a news site: well-structured headings make a long page navigable in seconds.</p>\n<p>The browser's default heading sizes come from its built-in \"user agent stylesheet\"; every element's default look can be changed with CSS. A visually small heading can still be an h2.</p>\n<p>Whitespace collapsing is controlled by CSS's <code>white-space</code> property; <code>&lt;pre&gt;</code> elements preserve whitespace by default, which is why they're used for code.</p>",
"terms": [
[
"heading levels",
"h1 to h6, forming the page outline."
],
[
"outline",
"The hierarchy of headings on a page."
],
[
"whitespace collapsing",
"Multiple spaces and newlines shown as one space."
],
[
"user agent stylesheet",
"The browser's built-in default styles."
]
],
"mistakes": [
"Choosing heading levels by size.",
"Several h1 elements or skipped levels.",
"Using <br><br> instead of separate paragraphs."
],
"recap": [
"One h1; h2 for sections; h3 inside them.",
"Headings are for structure, not size.",
"Whitespace collapses.",
"Paragraphs for ideas, <br> for meaningful line breaks."
],
"qs": [
{
"q": "How many headings are on this page?",
"w": "h1 and two h2s.",
"v": "$$(\"h1,h2,h3,h4,h5,h6\").length",
"c": "<h1>A</h1><h2>B</h2><p>C</p><h2>D</h2>",
"a": "3"
},
{
"q": "What text does the paragraph show?",
"w": "Whitespace collapses to single spaces.",
"v": "$(\"p\").innerText",
"c": "<p>a     b\nc</p>",
"a": "a b c"
},
{
"q": "How many h1 elements should a page usually have?",
"w": "The page's main title.",
"o": [
"One",
"One per section",
"As many as you like"
],
"a": 0
},
{
"q": "Is it fine to go from h2 straight to h4?",
"w": "It breaks the outline.",
"o": [
"Yes",
"No, don't skip levels"
],
"a": 1
},
{
"q": "Which element preserves whitespace by default?",
"w": "Used for code and ASCII art.",
"a": [
"pre",
"<pre>"
]
},
{
"q": "How should you choose a heading level?",
"w": "CSS controls size.",
"o": [
"By its place in the structure",
"By how big you want the text",
"Alphabetically"
],
"a": 0
}
]
},
{
"t": "Text-level semantics",
"m": 12,
"b": "<p>Inside paragraphs, inline elements give words meaning:</p>\n<ul><li><code>&lt;strong&gt;</code>: strong importance (bold by default). <code>&lt;em&gt;</code>: stress emphasis (italic by default), which changes meaning: \"I <em>never</em> said that\".</li><li><code>&lt;b&gt;</code> and <code>&lt;i&gt;</code>: styling conventions without extra importance (a keyword, a ship name, a foreign phrase).</li><li><code>&lt;mark&gt;</code> highlights, <code>&lt;small&gt;</code> is side notes and fine print, <code>&lt;s&gt;</code> is no longer accurate (old price), <code>&lt;sub&gt;</code>/<code>&lt;sup&gt;</code> for H<sub>2</sub>O and x<sup>2</sup>.</li><li><code>&lt;code&gt;</code> for code, <code>&lt;kbd&gt;</code> for keys to press, <code>&lt;abbr title=\"...\"&gt;</code> for abbreviations, <code>&lt;time datetime=\"2025-12-01\"&gt;</code> for dates.</li><li><code>&lt;blockquote&gt;</code> for quoted passages (with <code>&lt;cite&gt;</code> for the source); <code>&lt;q&gt;</code> for short inline quotes.</li></ul>\n<p><code>&lt;span&gt;</code> (inline) and <code>&lt;div&gt;</code> (block) have no meaning at all: generic containers for styling when no semantic element fits.</p>",
"ex": "<p>Drink <strong>at least 3 litres</strong> of water. I <em>never</em> skip leg day.</p>\n<p>Water is H<sub>2</sub>O; the area is πr<sup>2</sup>.</p>\n<p><s>$49.99</s> <mark>$29.99 today</mark> <small>Prices include tax.</small></p>\n<p>Press <kbd>⌘</kbd> + <kbd>S</kbd> to save. Run <code>npm install</code>.</p>\n<p>The <abbr title=\"World Health Organization\">WHO</abbr> published new guidance on <time datetime=\"2025-11-29\">November 29</time>.</p>\n<blockquote>We are what we repeatedly do. <cite>Will Durant</cite></blockquote>",
"task": "<p>Mark up this sentence: <em>Caffeine (C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub>) peaks after about 45 minutes.</em> Use a paragraph; put each subscript number in <code>sub</code>; wrap <code>about 45 minutes</code> in <code>strong</code>; and wrap the word <code>Caffeine</code> in <code>dfn</code> (the element for the defining instance of a term).</p>",
"st": "<p>Caffeine (C8H10N4O2) peaks after about 45 minutes.</p>",
"ck": "const p = $(\"p\");\nassert(p, \"Use a paragraph.\");\nassert(p.textContent.replace(/\\s+/g, \" \").trim() === \"Caffeine (C8H10N4O2) peaks after about 45 minutes.\", \"Keep the text exactly the same: \" + p.textContent);\nassert($$(\"sub\").map((s) => s.textContent).join(\",\") === \"8,10,4,2\", \"Put each number of the formula in its own sub element.\");\nassert($(\"strong\") && $(\"strong\").textContent.trim() === \"about 45 minutes\", \"Wrap 'about 45 minutes' in strong.\");\nassert($(\"dfn\") && $(\"dfn\").textContent.trim() === \"Caffeine\", \"Wrap 'Caffeine' in dfn.\");",
"h": "<p><dfn>Caffeine</dfn> (C<sub>8</sub>H<sub>10</sub>...) peaks after <strong>about 45 minutes</strong>.</p>",
"s": "<p><dfn>Caffeine</dfn> (C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub>) peaks after <strong>about 45 minutes</strong>.</p>",
"deeper": "<p>Screen readers mostly don't announce strong or em differently by default, but the semantics still matter for search engines, translation tools, reader modes, and the future: meaning outlives styling.</p>\n<p>The rule of thumb: pick the element that describes what the content <em>is</em>. If nothing fits, use a span or div with a class. Never pick an element only for its default look.</p>\n<p>MDN's HTML element reference lists about 110 elements with guidance on when to use each; skimming it once is one of the best investments in writing good HTML.</p>",
"terms": [
[
"strong",
"Strong importance; bold by default."
],
[
"em",
"Stress emphasis that changes meaning; italic by default."
],
[
"span",
"A meaningless inline container for styling."
],
[
"div",
"A meaningless block container for layout and styling."
],
[
"semantic element",
"An element that describes what its content is."
]
],
"mistakes": [
"Using <b> and <i> when the meaning is importance or emphasis.",
"Using a heading for bold text inside a paragraph.",
"Using div and span when a semantic element exists."
],
"recap": [
"strong = importance; em = emphasis.",
"sub/sup, code, kbd, abbr, time, mark, s, small, blockquote.",
"span and div are generic containers.",
"Choose elements for meaning, not looks."
],
"qs": [
{
"q": "What is the full name of WHO here?",
"w": "The title attribute expands the abbreviation.",
"v": "$(\"abbr\").title",
"c": "<abbr title=\"World Health Organization\">WHO</abbr>",
"a": "World Health Organization"
},
{
"q": "Which element marks strong importance?",
"w": "b is a styling convention.",
"o": [
"strong",
"b",
"big"
],
"a": 0
},
{
"q": "How many superscripts are there?",
"w": "sub is subscript.",
"v": "$$(\"sup\").length",
"c": "<p>E = mc<sup>2</sup>, x<sup>3</sup> + y<sub>1</sub></p>",
"a": "2"
},
{
"q": "Which element has no meaning, just a generic inline container?",
"w": "div is the block equivalent.",
"o": [
"span",
"em",
"mark"
],
"a": 0
},
{
"q": "Which element is best for a key the user should press?",
"w": "Like ⌘ + S.",
"a": [
"kbd",
"<kbd>"
]
},
{
"q": "Which element holds a quoted passage from another source?",
"w": "cite names the source.",
"o": [
"blockquote",
"quote",
"cite"
],
"a": 0
}
]
},
{
"t": "Links",
"m": 14,
"b": "<p>Links are what make the web a web. The anchor element <code>&lt;a&gt;</code> with an <code>href</code>:</p>\n<pre><code>&lt;a href=\"https://developer.mozilla.org\"&gt;MDN Web Docs&lt;/a&gt;\n&lt;a href=\"about.html\"&gt;About me&lt;/a&gt;            &lt;!-- relative: same folder --&gt;\n&lt;a href=\"/recipes/tea.html\"&gt;Tea&lt;/a&gt;          &lt;!-- root-relative --&gt;\n&lt;a href=\"#nutrition\"&gt;Jump to Nutrition&lt;/a&gt;   &lt;!-- same page, element with id=\"nutrition\" --&gt;\n&lt;a href=\"mailto:hi@example.com\"&gt;Email&lt;/a&gt;\n&lt;a href=\"tel:+15551234567\"&gt;Call&lt;/a&gt;</code></pre>\n<ul><li><strong>Absolute URLs</strong> include the protocol and domain; <strong>relative URLs</strong> are resolved from the current page's location (<code>../</code> goes up a folder).</li><li><code>target=\"_blank\"</code> opens a new tab. Use it sparingly, and it's good practice to add <code>rel=\"noopener\"</code> (modern browsers do this automatically).</li><li>Link text should make sense on its own: \"Read the training plan\", not \"click here\". Screen-reader users often browse a list of links.</li><li><code>download</code> suggests downloading the file instead of opening it.</li></ul>",
"ex": "<p><a href=\"#workouts\">Jump to workouts</a> · <a href=\"https://developer.mozilla.org/en-US/docs/Web/HTML\" target=\"_blank\" rel=\"noopener\">MDN HTML reference</a> · <a href=\"mailto:coach@example.com\">Email my coach</a></p>\n<h2 id=\"workouts\">Workouts</h2>\n<p>Monday: legs. Wednesday: push. Friday: pull.</p>",
"task": "<p>Make a small navigation paragraph with three links, in this order: <code>Home</code> linking to <code>index.html</code>; <code>Plans</code> linking to the section on the same page with id <code>plans</code>; and <code>Contact</code> as an email link to <code>coach@example.com</code>. Then add an <code>h2</code> with id <code>plans</code> containing <code>Plans</code>.</p>",
"st": "<p>Home Plans Contact</p>",
"ck": "const links = $$(\"a\");\nassert(links.length === 3, \"Make exactly three links.\");\nassert(links[0].textContent.trim() === \"Home\" && links[0].getAttribute(\"href\") === \"index.html\", \"First link: Home → index.html\");\nassert(links[1].textContent.trim() === \"Plans\" && links[1].getAttribute(\"href\") === \"#plans\", \"Second link: Plans → #plans\");\nassert(links[2].textContent.trim() === \"Contact\" && links[2].getAttribute(\"href\") === \"mailto:coach@example.com\", \"Third link: Contact → mailto:coach@example.com\");\nassert($(\"h2#plans\") && $(\"h2#plans\").textContent.trim() === \"Plans\", \"Add <h2 id=\\\"plans\\\">Plans</h2>.\");",
"h": "<a href=\"index.html\">Home</a> <a href=\"#plans\">Plans</a> <a href=\"mailto:coach@example.com\">Contact</a>",
"s": "<p><a href=\"index.html\">Home</a> · <a href=\"#plans\">Plans</a> · <a href=\"mailto:coach@example.com\">Contact</a></p>\n<h2 id=\"plans\">Plans</h2>",
"deeper": "<p>A URL has parts: <code>https://</code> (scheme), <code>example.com</code> (host), <code>/recipes/tea.html</code> (path), <code>?size=large</code> (query string), <code>#steps</code> (fragment). Fragments never reach the server; the browser uses them to scroll to an element with that id.</p>\n<p>Links versus buttons: a link goes somewhere (a URL); a button does something (submit, open a menu). Using the right one matters for keyboard users, screen readers and browser features like \"open in new tab\".</p>\n<p>Links in the preview here are blocked from navigating away so you can't lose your work; on your Mac they work normally.</p>",
"terms": [
[
"anchor",
"The <a> element that creates links."
],
[
"href",
"The link's destination URL."
],
[
"absolute URL",
"A complete address including scheme and host."
],
[
"relative URL",
"An address resolved from the current page's location."
],
[
"fragment",
"The #part of a URL, pointing to an element id."
]
],
"mistakes": [
"\"Click here\" link text.",
"Relative paths that break when files move folders.",
"Using a link (<a>) for an action that should be a button."
],
"recap": [
"<a href=\"...\">text</a> makes a link.",
"Absolute, relative, #fragment, mailto: and tel: links.",
"Descriptive link text.",
"Links go somewhere; buttons do something."
],
"qs": [
{
"q": "Where does this link point?",
"w": "# means a fragment on this page.",
"c": "<a href=\"#faq\">FAQ</a>",
"o": [
"The element with id=\"faq\" on the same page",
"A file called faq",
"The FAQ website"
],
"a": 0
},
{
"q": "How many links are there?",
"w": "Two anchor elements.",
"v": "$$(\"a\").length",
"c": "<p><a href=\"a.html\">A</a> and <a href=\"b.html\">B</a></p>",
"a": "2"
},
{
"q": "What is the link's href?",
"w": "mailto: opens an email app.",
"v": "$(\"a\").getAttribute(\"href\")",
"c": "<a href=\"mailto:hi@example.com\">Say hi</a>",
"a": "mailto:hi@example.com"
},
{
"q": "Which attribute opens a link in a new tab?",
"w": "Use it sparingly.",
"o": [
"target=\"_blank\"",
"new=\"tab\"",
"open=\"tab\""
],
"a": 0
},
{
"q": "In https://example.com/a?b=1#c, what is \"#c\" called?",
"w": "It points to an id on the page.",
"a": [
"fragment",
"the fragment",
"hash"
]
},
{
"q": "Which is better link text?",
"w": "It makes sense on its own.",
"o": [
"Read the training plan",
"Click here",
"Link"
],
"a": 0
}
]
},
{
"t": "Images",
"m": 14,
"b": "<p>The <code>&lt;img&gt;</code> element embeds an image. Two attributes are required:</p>\n<pre><code>&lt;img src=\"squat.jpg\" alt=\"Woman doing a barbell back squat\" width=\"600\" height=\"400\"&gt;</code></pre>\n<ul><li><code>src</code>: the image's URL (relative or absolute).</li><li><code>alt</code>: a text alternative, read by screen readers, shown when the image fails to load, and used by search engines. Describe what the image <em>communicates</em>. For purely decorative images, use an empty <code>alt=\"\"</code> so screen readers skip them.</li><li><code>width</code> and <code>height</code> (in pixels) let the browser reserve space before the image loads, preventing the page from jumping around.</li><li><code>loading=\"lazy\"</code> defers off-screen images until the user scrolls near them.</li></ul>\n<p>Formats: <strong>JPEG</strong> for photos, <strong>PNG</strong> for graphics needing transparency, <strong>SVG</strong> for logos and icons (vector, sharp at any size), <strong>WebP/AVIF</strong> for modern, smaller photos. Wrap an image and its caption in <code>&lt;figure&gt;</code> with <code>&lt;figcaption&gt;</code>.</p>",
"ex": "<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='120'%3E%3Crect width='240' height='120' rx='16' fill='%23e34c26'/%3E%3Ctext x='120' y='70' font-size='28' text-anchor='middle' fill='white' font-family='sans-serif'%3EHTML%3C/text%3E%3C/svg%3E\" alt=\"An orange badge reading HTML\" width=\"240\" height=\"120\">\n  <figcaption>An SVG image embedded as a data URL.</figcaption>\n</figure>\n<img src=\"missing-photo.jpg\" alt=\"Leg press machine at the gym\" width=\"240\" height=\"120\">",
"task": "<p>Add a figure with an image of <code>bench.jpg</code> (alt text <code>Lifter performing a bench press</code>, width 600, height 400, lazy loading) and the caption <code>Week 4 bench session</code>. Also add a decorative divider image <code>divider.svg</code> with empty alt text.</p>",
"st": "<img src=\"bench.jpg\">",
"ck": "const img = $('img[src=\"bench.jpg\"]');\nassert(img, \"Add an img with src=\\\"bench.jpg\\\".\");\nassert(img.getAttribute(\"alt\") === \"Lifter performing a bench press\", \"Give it alt=\\\"Lifter performing a bench press\\\".\");\nassert(img.getAttribute(\"width\") === \"600\" && img.getAttribute(\"height\") === \"400\", \"Set width=\\\"600\\\" and height=\\\"400\\\".\");\nassert(img.getAttribute(\"loading\") === \"lazy\", \"Add loading=\\\"lazy\\\".\");\nassert(img.closest(\"figure\") && $(\"figcaption\") && $(\"figcaption\").textContent.trim() === \"Week 4 bench session\", \"Wrap it in a figure with a figcaption: Week 4 bench session\");\nconst div = $('img[src=\"divider.svg\"]');\nassert(div && div.hasAttribute(\"alt\") && div.getAttribute(\"alt\") === \"\", \"Add the divider image with alt=\\\"\\\" (empty, because it's decorative).\");",
"h": "<figure><img src=\"bench.jpg\" alt=\"...\" width=\"600\" height=\"400\" loading=\"lazy\"><figcaption>...</figcaption></figure> <img src=\"divider.svg\" alt=\"\">",
"s": "<figure>\n  <img src=\"bench.jpg\" alt=\"Lifter performing a bench press\" width=\"600\" height=\"400\" loading=\"lazy\">\n  <figcaption>Week 4 bench session</figcaption>\n</figure>\n<img src=\"divider.svg\" alt=\"\">",
"deeper": "<p>Writing good alt text: be concise, describe the purpose in context (\"Chart: protein intake rising from 120 g to 180 g over 8 weeks\"), don't start with \"image of\", and don't repeat the caption. For complex charts, give the data in text nearby.</p>\n<p>Images are usually the heaviest part of a page. Serving correctly sized, compressed, modern-format images (and responsive images with <code>srcset</code>, Level 5) is one of the biggest performance wins on the web.</p>\n<p>Missing <code>width</code>/<code>height</code> causes layout shift as images load, hurting the CLS metric in Google's Core Web Vitals and annoying readers who lose their place.</p>",
"terms": [
[
"img",
"The element that embeds an image."
],
[
"alt text",
"A text alternative describing an image's meaning."
],
[
"decorative image",
"An image adding no information; give it alt=\"\"."
],
[
"figure / figcaption",
"A self-contained illustration and its caption."
],
[
"lazy loading",
"Loading images only when they're about to be seen."
]
],
"mistakes": [
"Leaving out alt, or writing alt=\"image\".",
"Missing width and height, causing layout shifts.",
"Huge photos scaled down by the browser."
],
"recap": [
"<img src alt width height>.",
"Alt text describes purpose; alt=\"\" for decoration.",
"figure + figcaption for captioned images.",
"Right format, right size, lazy-load off-screen images."
],
"qs": [
{
"q": "What is this image's alt text?",
"w": "Read by screen readers.",
"v": "$(\"img\").alt",
"c": "<img src=\"a.jpg\" alt=\"Protein shake on a counter\">",
"a": "Protein shake on a counter"
},
{
"q": "Which alt value should a purely decorative image have?",
"w": "Screen readers then skip it.",
"o": [
"An empty string: alt=\"\"",
"alt=\"decoration\"",
"No alt attribute"
],
"a": 0
},
{
"q": "Which format is best for a logo that must stay sharp at any size?",
"w": "Vector graphics scale perfectly.",
"o": [
"SVG",
"JPEG",
"PNG"
],
"a": 0
},
{
"q": "How many images will be lazy-loaded?",
"w": "Two have loading=\"lazy\".",
"v": "$$('img[loading=\"lazy\"]').length",
"c": "<img src=\"a.jpg\" alt=\"\" loading=\"lazy\"><img src=\"b.jpg\" alt=\"\"><img src=\"c.jpg\" alt=\"\" loading=\"lazy\">",
"a": "2"
},
{
"q": "Why set width and height on images?",
"w": "It prevents layout shift.",
"o": [
"So the browser reserves space and the page doesn't jump",
"To crop the image",
"To make it download faster"
],
"a": 0
},
{
"q": "Which element holds an image's caption?",
"w": "Inside figure.",
"a": [
"figcaption",
"<figcaption>"
]
}
]
},
{
"t": "Lists",
"m": 12,
"b": "<p>Three kinds of list:</p>\n<ul><li><strong>Unordered</strong> <code>&lt;ul&gt;</code>: items where order doesn't matter (bullets).</li><li><strong>Ordered</strong> <code>&lt;ol&gt;</code>: steps or rankings (numbers). <code>start=\"5\"</code> begins at 5; <code>reversed</code> counts down; <code>type=\"a\"</code> uses letters.</li><li><strong>Description</strong> <code>&lt;dl&gt;</code>: terms <code>&lt;dt&gt;</code> and their descriptions <code>&lt;dd&gt;</code>: glossaries, metadata, FAQs.</li></ul>\n<p>Every item in ul and ol is an <code>&lt;li&gt;</code>, and lists can nest: put a whole <code>&lt;ul&gt;</code> <em>inside</em> an <code>&lt;li&gt;</code>.</p>\n<p>Lists are everywhere in real sites: navigation menus are usually <code>&lt;nav&gt;&lt;ul&gt;...&lt;/ul&gt;&lt;/nav&gt;</code> styled horizontally, and screen readers announce \"list, 5 items\", which helps users understand the structure.</p>",
"ex": "<h2>Recipe: overnight oats</h2>\n<ul>\n  <li>Rolled oats</li>\n  <li>Greek yogurt\n    <ul><li>Plain, unsweetened</li></ul>\n  </li>\n  <li>Berries</li>\n</ul>\n<ol>\n  <li>Mix the oats and yogurt.</li>\n  <li>Top with berries.</li>\n  <li>Refrigerate overnight.</li>\n</ol>\n<dl>\n  <dt>RPE</dt><dd>Rate of perceived exertion, 1 to 10.</dd>\n  <dt>1RM</dt><dd>The most weight you can lift once.</dd>\n</dl>",
"task": "<p>Write a top-3 ranking of exercises as an ordered list (<code>Squat</code>, <code>Deadlift</code>, <code>Bench press</code>), where <code>Squat</code> has a nested unordered list of two cues: <code>Brace your core</code> and <code>Knees out</code>.</p>",
"st": "<ul>\n  <li>Squat</li>\n  <li>Deadlift</li>\n  <li>Bench press</li>\n</ul>",
"ck": "const ol = $(\"body > ol, ol\");\nassert(ol && ol.parentElement.closest(\"li\") === null, \"Use an ordered list (ol) for the ranking.\");\nconst items = Array.from(ol.children).filter((c) => c.tagName === \"LI\");\nassert(items.length === 3, \"The ranking should have 3 items.\");\nconst first = (li) => li.firstChild.textContent.trim();\nassert(first(items[0]) === \"Squat\" && first(items[1]) === \"Deadlift\" && first(items[2]) === \"Bench press\", \"Items in order: Squat, Deadlift, Bench press.\");\nconst inner = items[0].querySelector(\"ul\");\nassert(inner && Array.from(inner.querySelectorAll(\"li\")).map((li) => li.textContent.trim()).join(\"|\") === \"Brace your core|Knees out\", \"Nest a ul inside the Squat item with: Brace your core, Knees out.\");",
"h": "<ol><li>Squat<ul><li>Brace your core</li><li>Knees out</li></ul></li><li>Deadlift</li><li>Bench press</li></ol>",
"s": "<ol>\n  <li>Squat\n    <ul>\n      <li>Brace your core</li>\n      <li>Knees out</li>\n    </ul>\n  </li>\n  <li>Deadlift</li>\n  <li>Bench press</li>\n</ol>",
"deeper": "<p>Only <code>&lt;li&gt;</code> elements may be direct children of ul and ol (plus script/template). A nested list goes inside an li, never directly inside the outer ul; browsers render the wrong version, but screen readers and validators complain.</p>\n<p>CSS can restyle numbering completely: <code>list-style</code> changes markers, and CSS counters create custom numbering like \"Step 1:\".</p>\n<p>Apple's VoiceOver famously stops announcing lists when <code>list-style: none</code> is applied in Safari, a deliberate heuristic; adding <code>role=\"list\"</code> restores it when the list really is a list.</p>",
"terms": [
[
"ul",
"An unordered (bulleted) list."
],
[
"ol",
"An ordered (numbered) list."
],
[
"li",
"A list item."
],
[
"dl / dt / dd",
"A description list of terms and descriptions."
],
[
"nested list",
"A list inside a list item."
]
],
"mistakes": [
"Putting a nested ul directly inside another ul instead of inside an li.",
"Using numbered paragraphs instead of ol.",
"Using <br> lines instead of a list."
],
"recap": [
"ul for unordered, ol for ordered, dl for term/description.",
"li for items; nest lists inside an li.",
"ol supports start, reversed and type.",
"Navigation menus are lists."
],
"qs": [
{
"q": "How many list items does the outer list have?",
"w": "The nested items belong to the inner list.",
"v": "$(\"body > ul\").children.length",
"c": "<ul><li>A<ul><li>A1</li><li>A2</li></ul></li><li>B</li></ul>",
"a": "2"
},
{
"q": "What number does the first item show?",
"w": "start sets the first number.",
"v": "$(\"ol\").start",
"c": "<ol start=\"5\"><li>Five</li></ol>",
"a": "5"
},
{
"q": "Which list suits steps in a recipe?",
"w": "Order matters.",
"o": [
"ol",
"ul",
"dl"
],
"a": 0
},
{
"q": "Which list suits a glossary?",
"w": "Terms and descriptions.",
"o": [
"dl",
"ol",
"ul"
],
"a": 0
},
{
"q": "Where does a nested list go?",
"w": "Lists contain only li elements.",
"o": [
"Inside an li",
"Directly inside the outer ul",
"After the outer list"
],
"a": 0
},
{
"q": "Which element wraps each item in ul and ol?",
"w": "List item.",
"a": [
"li",
"<li>"
]
}
]
},
{
"t": "Special characters and comments",
"m": 10,
"b": "<p>A few characters have special meaning in HTML: <code>&lt;</code> starts a tag and <code>&amp;</code> starts a character reference. To show them as text, use <strong>character references</strong> (entities):</p>\n<table><tr><th>Character</th><th>Write</th></tr>\n<tr><td>&lt;</td><td><code>&amp;lt;</code></td></tr><tr><td>&gt;</td><td><code>&amp;gt;</code></td></tr><tr><td>&amp;</td><td><code>&amp;amp;</code></td></tr><tr><td>\"</td><td><code>&amp;quot;</code> (inside attributes)</td></tr><tr><td>non-breaking space</td><td><code>&amp;nbsp;</code></td></tr><tr><td>©, —, →</td><td><code>&amp;copy;</code>, <code>&amp;mdash;</code>, <code>&amp;rarr;</code> (or just type them in UTF-8)</td></tr></table>\n<p>A <strong>non-breaking space</strong> keeps two words on the same line (\"10&amp;nbsp;kg\"). With UTF-8, you can type most symbols and emoji directly; entities are only needed for the special characters above.</p>\n<p><strong>Comments</strong> <code>&lt;!-- like this --&gt;</code> are ignored by the browser. Use them for notes to yourself, but remember anyone can read them with View Source.</p>",
"ex": "<p>In HTML, 3 &lt; 5 &amp;&amp; 5 &gt; 3 must be escaped.</p>\n<p>Lift 100&nbsp;kg &mdash; then rest &rarr; repeat. &copy; 2026 Nigel</p>\n<p>Emoji work directly with UTF-8: 💪 🧪</p>\n<!-- This comment is invisible on the page. -->",
"task": "<p>Show this exact text in a paragraph: <code>Use &lt;strong&gt; for importance &amp; &lt;em&gt; for emphasis.</code> (the tags must appear as text, not become elements).</p>",
"st": "<p>Use <strong> for importance & <em> for emphasis.</p>",
"ck": "const p = $(\"p\");\nassert(p, \"Use a paragraph.\");\nassert(!p.querySelector(\"strong, em\"), \"The tags should be shown as text, not become real elements. Escape < as &lt;.\");\nassert(p.textContent.trim() === \"Use <strong> for importance & <em> for emphasis.\", \"The paragraph should read exactly: Use <strong> for importance & <em> for emphasis. Yours: \" + p.textContent);",
"h": "<p>Use &lt;strong&gt; for importance &amp; &lt;em&gt; for emphasis.</p>",
"s": "<p>Use &lt;strong&gt; for importance &amp; &lt;em&gt; for emphasis.</p>",
"deeper": "<p>Escaping is also a security matter: when a site inserts user-provided text into HTML without escaping <code>&lt;</code>, an attacker can inject a <code>&lt;script&gt;</code> (cross-site scripting, XSS). Frameworks escape text automatically for exactly this reason.</p>\n<p>Numeric references work for any Unicode character: <code>&amp;#9731;</code> or <code>&amp;#x2603;</code> is ☃. The full list of named references has over 2,000 entries, from <code>&amp;hearts;</code> to <code>&amp;CounterClockwiseContourIntegral;</code>.</p>\n<p>Comments can't be nested, and <code>--</code> inside a comment can end it early in some parsers; keep them simple.</p>",
"terms": [
[
"character reference",
"A code like &lt; that displays a special character."
],
[
"&lt; / &gt; / &amp;",
"Escapes for <, > and &."
],
[
"non-breaking space",
"A space that prevents a line break: &nbsp;."
],
[
"comment",
"Text between <!-- and --> that browsers ignore."
]
],
"mistakes": [
"Writing < in text and accidentally starting a tag.",
"Using lots of &nbsp; for spacing instead of CSS.",
"Putting secrets in HTML comments."
],
"recap": [
"Escape < > & as &lt; &gt; &amp;.",
"&nbsp; keeps words together.",
"UTF-8 lets you type most symbols directly.",
"Comments are invisible but public."
],
"qs": [
{
"q": "What does the paragraph show?",
"w": "&lt; displays as <.",
"v": "$(\"p\").textContent",
"c": "<p>5 &lt; 7</p>",
"a": "5 < 7"
},
{
"q": "What does the paragraph show?",
"w": "&amp; displays as &.",
"v": "$(\"p\").textContent",
"c": "<p>Salt &amp; pepper</p>",
"a": "Salt & pepper"
},
{
"q": "How many elements does this paragraph contain?",
"w": "Escaped tags are just text.",
"v": "$(\"p\").children.length",
"c": "<p>Use &lt;b&gt; sparingly</p>",
"a": "0"
},
{
"q": "Which reference keeps \"10 kg\" on one line?",
"w": "Non-breaking space.",
"o": [
"&nbsp;",
"&space;",
"&br;"
],
"a": 0
},
{
"q": "Can visitors read HTML comments?",
"w": "Never put secrets in them.",
"o": [
"Yes, with View Source",
"No, they're stripped"
],
"a": 0
},
{
"q": "What's the reference for an ampersand?",
"w": "& starts references, so it must be escaped.",
"a": "&amp;"
}
]
},
{
"t": "Semantic page structure",
"m": 14,
"b": "<p>Beyond headings and paragraphs, HTML has <strong>landmark</strong> elements that describe the regions of a page:</p>\n<ul><li><code>&lt;header&gt;</code>: introductory content: logo, site title, often navigation.</li><li><code>&lt;nav&gt;</code>: major navigation links.</li><li><code>&lt;main&gt;</code>: the page's main content (one per page).</li><li><code>&lt;article&gt;</code>: a self-contained piece that makes sense on its own: a blog post, a product card, a comment.</li><li><code>&lt;section&gt;</code>: a thematic group of content, usually with a heading.</li><li><code>&lt;aside&gt;</code>: related but secondary content: sidebars, callouts.</li><li><code>&lt;footer&gt;</code>: closing information: copyright, contact, links.</li></ul>\n<p>They look like plain <code>div</code>s by default, but screen readers let users jump straight to \"main\" or \"navigation\", search engines understand the page better, and your code explains itself. A page built entirely from divs (\"div soup\") loses all of that.</p>",
"ex": "<header>\n  <h1>Code Path Blog</h1>\n  <nav><a href=\"#\">Home</a> · <a href=\"#\">Posts</a> · <a href=\"#\">About</a></nav>\n</header>\n<main>\n  <article>\n    <h2>Why semantic HTML matters</h2>\n    <p>Because meaning helps people and machines.</p>\n  </article>\n  <aside><p>Tip: try VoiceOver's rotor on this page.</p></aside>\n</main>\n<footer><p>&copy; 2026 Code Path</p></footer>",
"task": "<p>Convert this div soup into semantic HTML: the top block should be a <code>header</code> containing the h1 and a <code>nav</code> (with the links); the middle a <code>main</code> containing one <code>article</code> (the post); the bottom a <code>footer</code>. Keep all the text and links.</p>",
"st": "<div class=\"top\">\n  <h1>Fit Kitchen</h1>\n  <div class=\"menu\"><a href=\"#\">Recipes</a> <a href=\"#\">Plans</a></div>\n</div>\n<div class=\"content\">\n  <div class=\"post\">\n    <h2>High-protein pancakes</h2>\n    <p>Oats, eggs, Greek yogurt and a banana.</p>\n  </div>\n</div>\n<div class=\"bottom\"><p>Made with care.</p></div>",
"ck": "assert($(\"header h1\") && $(\"header h1\").textContent.trim() === \"Fit Kitchen\", \"Put the h1 inside a header.\");\nassert($(\"header nav\") && $$(\"header nav a\").length === 2, \"Put the two links inside a nav, inside the header.\");\nassert($$(\"main\").length === 1, \"Use one main element.\");\nassert($(\"main article h2\") && $(\"main article h2\").textContent.includes(\"pancakes\"), \"Put the post (h2 and paragraph) in an article inside main.\");\nassert($(\"footer p\") && $(\"footer p\").textContent.trim() === \"Made with care.\", \"Put the closing paragraph in a footer.\");\nassert(!$(\"div.top, div.content, div.post, div.bottom, div.menu\"), \"Replace the old divs with semantic elements.\");",
"h": "header > h1 + nav; main > article; footer.",
"s": "<header>\n  <h1>Fit Kitchen</h1>\n  <nav><a href=\"#\">Recipes</a> <a href=\"#\">Plans</a></nav>\n</header>\n<main>\n  <article>\n    <h2>High-protein pancakes</h2>\n    <p>Oats, eggs, Greek yogurt and a banana.</p>\n  </article>\n</main>\n<footer><p>Made with care.</p></footer>",
"deeper": "<p>Article versus section: an article could be syndicated on its own (an RSS item, a tweet-like card); a section is a part of something larger. Articles can contain sections and vice versa. When in doubt, ask \"would this make sense alone?\"</p>\n<p>Landmarks map to ARIA roles automatically (<code>main</code> → <code>role=\"main\"</code>, <code>nav</code> → <code>role=\"navigation\"</code>). That's the principle \"use native HTML before ARIA\": the right element gives you accessibility for free.</p>\n<p>Reader modes (Safari's Reader, Firefox's Reader View) rely on article and main to extract content, another free benefit of semantic markup.</p>",
"terms": [
[
"landmark",
"A page region (header, nav, main, footer...) assistive tech can jump to."
],
[
"main",
"The page's primary content; one per page."
],
[
"article",
"Self-contained content that makes sense on its own."
],
[
"section",
"A thematic grouping of content, usually with a heading."
],
[
"div soup",
"Markup made only of meaningless divs."
]
],
"mistakes": [
"Using several main elements.",
"Using section as a generic styling wrapper (use div).",
"Building everything from divs."
],
"recap": [
"header, nav, main, article, section, aside, footer.",
"They look like divs but carry meaning.",
"One main per page.",
"Native semantics give accessibility for free."
],
"qs": [
{
"q": "How many landmarks of type nav are here?",
"w": "Two nav elements.",
"v": "$$(\"nav\").length",
"c": "<header><nav><a href=\"#\">A</a></nav></header><main></main><footer><nav><a href=\"#\">B</a></nav></footer>",
"a": "2"
},
{
"q": "Which element holds a blog post that makes sense on its own?",
"w": "Self-contained content.",
"o": [
"article",
"section",
"aside"
],
"a": 0
},
{
"q": "How many main elements should a page have?",
"w": "The primary content.",
"o": [
"One",
"One per section",
"None"
],
"a": 0
},
{
"q": "Which element suits a sidebar of related links?",
"w": "Secondary content.",
"o": [
"aside",
"footer",
"main"
],
"a": 0
},
{
"q": "Do semantic elements look different from divs by default?",
"w": "The browser styles them as plain blocks.",
"o": [
"Mostly no; their value is meaning",
"Yes, very different"
],
"a": 0
},
{
"q": "What's a page made only of meaningless divs nicknamed?",
"w": "Semantic elements fix it.",
"a": "div soup"
}
]
},
{
"t": "Level project: a personal profile page",
"m": 30,
"project": true,
"b": "<p>Build a complete, semantic profile page for yourself or a fictional athlete. Requirements (the checker verifies each):</p>\n<ul><li>A full document: doctype, <code>html lang=\"en\"</code>, head with charset, viewport and a <code>title</code>.</li><li>A <code>header</code> with an <code>h1</code> (your name) and a <code>nav</code> with at least 3 links to sections on the page (<code>#about</code>, <code>#goals</code>, <code>#contact</code>).</li><li>A <code>main</code> with three <code>section</code>s whose ids are <code>about</code>, <code>goals</code> and <code>contact</code>, each with an <code>h2</code>.</li><li>About: a paragraph and an <code>img</code> with alt text inside a <code>figure</code> with a <code>figcaption</code>.</li><li>Goals: an ordered list of at least 3 goals.</li><li>Contact: an email link (<code>mailto:</code>).</li><li>A <code>footer</code> with <code>&amp;copy;</code> and the year.</li></ul>",
"ex": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Example</title></head>\n<body>\n  <header><h1>Ada</h1><nav><a href=\"#about\">About</a></nav></header>\n  <main><section id=\"about\"><h2>About</h2><p>Mathematician.</p></section></main>\n  <footer><p>&copy; 1843</p></footer>\n</body>\n</html>",
"task": "<p>Build your profile page.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>My Profile</title>\n</head>\n<body>\n</body>\n</html>",
"ck": "assert(document.documentElement.lang === \"en\" && document.title.trim(), \"Keep lang=\\\"en\\\" and a title.\");\nassert($('meta[name=\"viewport\"]'), \"Add the viewport meta tag.\");\nassert($(\"header h1\") && $(\"header h1\").textContent.trim(), \"Add a header with an h1.\");\nconst navLinks = $$(\"header nav a\").map((a) => a.getAttribute(\"href\"));\nfor (const id of [\"#about\", \"#goals\", \"#contact\"]) assert(navLinks.includes(id), \"The nav needs a link to \" + id);\nfor (const id of [\"about\", \"goals\", \"contact\"]) {\n  const sec = $(\"main section#\" + id);\n  assert(sec, \"Add <section id=\\\"\" + id + \"\\\"> inside main.\");\n  assert(sec.querySelector(\"h2\"), \"Give the \" + id + \" section an h2.\");\n}\nassert($(\"#about p\"), \"Add a paragraph to About.\");\nconst img = $(\"#about figure img\");\nassert(img && img.getAttribute(\"alt\") && img.getAttribute(\"alt\").trim().length > 3, \"Add a figure with an img (with real alt text) to About.\");\nassert($(\"#about figcaption\"), \"Give the figure a figcaption.\");\nassert($(\"#goals ol\") && $$(\"#goals ol > li\").length >= 3, \"List at least 3 goals in an ol.\");\nassert($('#contact a[href^=\"mailto:\"]'), \"Add an email link in Contact.\");\nassert($(\"footer\") && /©/.test($(\"footer\").textContent) && /\\d{4}/.test($(\"footer\").textContent), \"Add a footer with © and the year.\");",
"h": "Start from the example and add each required piece; the checker tells you what's missing next.",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Nigel · Profile</title>\n</head>\n<body>\n  <header>\n    <h1>Nigel</h1>\n    <nav>\n      <a href=\"#about\">About</a> ·\n      <a href=\"#goals\">Goals</a> ·\n      <a href=\"#contact\">Contact</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"about\">\n      <h2>About</h2>\n      <p>Student, shift lead and lifter, learning to code one lesson at a time.</p>\n      <figure>\n        <img src=\"me.jpg\" alt=\"Nigel smiling in the gym after a workout\" width=\"300\" height=\"300\">\n        <figcaption>After a heavy leg day.</figcaption>\n      </figure>\n    </section>\n    <section id=\"goals\">\n      <h2>Goals</h2>\n      <ol>\n        <li>Finish the HTML &amp; CSS course.</li>\n        <li>Publish my workout tracker.</li>\n        <li>Hit a 315 lb squat.</li>\n      </ol>\n    </section>\n    <section id=\"contact\">\n      <h2>Contact</h2>\n      <p><a href=\"mailto:nigel@example.com\">Email me</a></p>\n    </section>\n  </main>\n  <footer><p>&copy; 2026 Nigel</p></footer>\n</body>\n</html>",
"deeper": "<p>This page already scores well for accessibility and SEO with zero CSS: a clear title, language, landmarks, a heading outline, alt text and descriptive links. Styling it is Level 2's job.</p>\n<p>Validate it: paste it into validator.w3.org's \"Validate by direct input\". Learning to read validator messages catches mistakes the forgiving browser hides.</p>\n<p>Publishing it is now a two-minute job: save as <code>index.html</code> in a folder and drop the folder onto Netlify Drop.</p>",
"terms": [
[
"semantic page",
"A page whose elements describe their content."
],
[
"anchor navigation",
"Links to sections of the same page via #id."
],
[
"validator",
"A tool checking HTML against the standard."
],
[
"landmarks",
"Header, nav, main, footer and similar regions."
]
],
"mistakes": [
"Nav links whose #targets don't match any id.",
"Missing alt text on the profile photo.",
"Several h1 elements for each section."
],
"recap": [
"Full document skeleton with lang, charset, viewport, title.",
"Landmarks: header, nav, main, sections, footer.",
"Images in figures with alt and captions.",
"Lists, links and entities in real use."
],
"mac": "<p>Create <code>Sites/profile/index.html</code> in VS Code with your solution, open it with Live Server, then drag the folder onto app.netlify.com/drop. In a minute you'll have a real URL to share. Run it through validator.w3.org and fix anything it reports.</p>",
"qs": [
{
"q": "How many sections does this main have?",
"w": "The div isn't a section.",
"v": "$$(\"main section\").length",
"c": "<main><section id=\"a\"></section><section id=\"b\"></section><div></div></main>",
"a": "2"
},
{
"q": "Which link jumps to <section id=\"goals\">?",
"w": "# plus the id.",
"o": [
"<a href=\"#goals\">",
"<a href=\"goals\">",
"<a href=\"section:goals\">"
],
"a": 0
},
{
"q": "What is this document's title?",
"w": "The title element.",
"v": "document.title",
"c": "<!doctype html><html><head><title>Profile</title></head><body><h1>Nigel</h1></body></html>",
"a": "Profile"
},
{
"q": "Which tool checks HTML against the standard?",
"w": "validator.w3.org.",
"a": [
"validator",
"the W3C validator",
"HTML validator"
]
},
{
"q": "Which element should contain the site's main navigation links?",
"w": "A landmark for navigation.",
"o": [
"nav",
"menu",
"links"
],
"a": 0
},
{
"q": "What does &copy; display?",
"w": "The copyright symbol.",
"v": "document.body.innerText.trim()",
"c": "&copy;",
"a": "©"
}
]
}
],
"predict": [
{
"c": "<p>a<b>b</b>c</p>",
"o": [
"abc",
"a b c",
"ac"
],
"a": "abc",
"why": "Inline elements don't add spaces.",
"v": "$(\"p\").textContent"
},
{
"c": "<ul><li>One</li><li>Two</li><li>Three</li></ul>",
"o": [
"3",
"1",
"2"
],
"a": "3",
"why": "Three list items.",
"v": "String($$(\"li\").length)"
},
{
"c": "<p>Hello\nWorld</p>",
"o": [
"Hello World",
"HelloWorld",
"Hello"
],
"a": "Hello World",
"why": "Line breaks collapse to a space.",
"v": "$(\"p\").innerText"
},
{
"c": "<p>1 &lt; 2</p>",
"o": [
"1 &lt; 2",
"1 < 2",
"1 &amp;lt; 2"
],
"a": "1 &lt; 2",
"why": "innerHTML shows the escaped form.",
"v": "$(\"p\").innerHTML"
},
{
"c": "<p id=\"a\" class=\"x y\">Hi</p>",
"o": [
"x y",
"x",
"a"
],
"a": "x y",
"why": "className holds all classes.",
"v": "$(\"p\").className"
},
{
"c": "<h1>Title</h1><h2>Sub</h2><h2>Sub 2</h2>",
"o": [
"2",
"3",
"1"
],
"a": "2",
"why": "Two h2 elements.",
"v": "String($$(\"h2\").length)"
},
{
"c": "<a href=\"#top\">Top</a>",
"o": [
"#top",
"top",
"/top"
],
"a": "#top",
"why": "getAttribute returns what you wrote.",
"v": "$(\"a\").getAttribute(\"href\")"
},
{
"c": "<img src=\"x.jpg\" alt=\"\">",
"o": [
"true",
"false"
],
"a": "true",
"why": "An empty alt is still present.",
"v": "String($(\"img\").alt === \"\")"
},
{
"c": "<ol start=\"3\"><li>A</li><li>B</li></ol>",
"o": [
"4",
"2",
"3"
],
"a": "4",
"why": "The second item is numbered 4.",
"v": "String($(\"ol\").start + 1)"
},
{
"c": "<p>Hi<!-- secret --></p>",
"o": [
"Hi",
"Hi secret",
"secret"
],
"a": "Hi",
"why": "Comments aren't text.",
"v": "$(\"p\").textContent"
}
],
"bugs": [
{
"c": "<p>Squats<p>\n<p>Deadlifts</p>",
"o": "The first paragraph should close properly, so the page has exactly 2 paragraphs.",
"tip": "",
"fix": "<p>Squats</p>\n<p>Deadlifts</p>",
"v": "$$(\"p\").length === 2 && $$(\"p\")[0].textContent === \"Squats\""
},
{
"c": "<img src=\"tea.jpg\">",
"o": "The image needs alt text describing it (Green tea in a white cup).",
"tip": "",
"fix": "<img src=\"tea.jpg\" alt=\"Green tea in a white cup\">",
"v": "$(\"img\").getAttribute(\"alt\") === \"Green tea in a white cup\""
},
{
"c": "<a href=\"plans\">Jump to plans</a>\n<h2 id=\"plans\">Plans</h2>",
"o": "The link should jump to the Plans heading on this page.",
"tip": "",
"fix": "<a href=\"#plans\">Jump to plans</a>\n<h2 id=\"plans\">Plans</h2>",
"v": "$(\"a\").getAttribute(\"href\") === \"#plans\""
},
{
"c": "<ul>\n  <li>Legs</li>\n  <ul><li>Squat</li></ul>\n</ul>",
"o": "The nested list must be inside the Legs list item.",
"tip": "",
"fix": "<ul>\n  <li>Legs\n    <ul><li>Squat</li></ul>\n  </li>\n</ul>",
"v": "$(\"ul > li > ul\") !== null && $(\"body > ul\").children.length === 1"
},
{
"c": "<p>Use <code><br></code> for line breaks.</p>",
"o": "The tag should appear as text: Use <br> for line breaks.",
"tip": "",
"fix": "<p>Use <code>&lt;br&gt;</code> for line breaks.</p>",
"v": "$(\"p\").textContent === \"Use <br> for line breaks.\""
},
{
"c": "<h1>Profile</h1>\n<h1>Goals</h1>",
"o": "Goals is a section of the page, so it should be an h2 (one h1 per page).",
"tip": "",
"fix": "<h1>Profile</h1>\n<h2>Goals</h2>",
"v": "$$(\"h1\").length === 1 && $(\"h2\") && $(\"h2\").textContent === \"Goals\""
},
{
"c": "<p id=\"note\">One</p>\n<p id=\"note\">Two</p>",
"o": "Ids must be unique: give the second paragraph id=\"note2\".",
"tip": "",
"fix": "<p id=\"note\">One</p>\n<p id=\"note2\">Two</p>",
"v": "$$(\"#note\").length === 1 && $(\"#note2\") !== null"
},
{
"c": "<p><a href=\"#top>Back to top</a></p>\n<p id=\"top\">Top of the page</p>",
"o": "The link's attribute value is missing its closing quote, which swallows the rest of the tag. The link should read \"Back to top\" and point to #top.",
"tip": "",
"fix": "<p><a href=\"#top\">Back to top</a></p>\n<p id=\"top\">Top of the page</p>",
"v": "$(\"a\") && $(\"a\").textContent === \"Back to top\" && $(\"a\").getAttribute(\"href\") === \"#top\""
}
]
});
