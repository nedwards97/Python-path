/* generated from course-src/javascript/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "The browser and the DOM",
"blurb": "Make web pages interactive: select and change elements, handle events and forms, store data, animate, draw on a canvas, and build accessible, fast and secure interfaces.",
"lessons": [
{
"t": "How the browser runs JavaScript",
"m": 14,
"b": "<p>A web page is built from three languages working together:</p>\n<ul><li><strong>HTML</strong> describes the content and structure: headings, paragraphs, buttons, forms.</li><li><strong>CSS</strong> describes the look: colours, layout, fonts.</li><li><strong>JavaScript</strong> adds behaviour: responding to clicks, changing content, talking to servers.</li></ul>\n<p>When the browser loads HTML, it builds the <strong>DOM</strong> (Document Object Model): a tree of objects, one per element, that JavaScript can read and change. Change the DOM and the page on screen updates.</p>\n<ul><li><code>document</code> is the root of the tree for the current page. <code>document.title</code>, <code>document.body</code>.</li><li><code>window</code> is the browser tab itself: its size (<code>innerWidth</code>), its address (<code>location</code>), timers, and more. Global variables live on it.</li></ul>\n<p>JavaScript is added with a <code>&lt;script&gt;</code> tag. Put <code>&lt;script src=\"app.js\" defer&gt;&lt;/script&gt;</code> in the <code>&lt;head&gt;</code>: <code>defer</code> downloads the file in parallel and runs it after the HTML has been parsed, so your code can find every element. <code>type=\"module\"</code> scripts are deferred automatically.</p>\n<p>In these lessons, your code runs inside a real page shown in the <strong>Page preview</strong> under the editor. Watch it change when you run.</p>",
"exPage": "<h1 id=\"title\">Hello</h1>\n<p>This is a real web page.</p>",
"ex": "const heading = document.querySelector(\"#title\");\nconsole.log(heading.textContent);\nheading.textContent = \"Hello from JavaScript!\";\ndocument.body.style.background = \"#eef4ff\";\nconsole.log(document.body.children.length, \"elements in the body\");",
"page": "<h1>My page</h1>\n<p id=\"msg\">Original text</p>",
"task": "<p>The page has a paragraph with <code>id=\"msg\"</code>. Change its text to <code>JavaScript was here</code> and print the page's <code>&lt;h1&gt;</code> text with <code>console.log</code>.</p>",
"st": "// Use document.querySelector to find elements",
"ck": "assert(document.querySelector(\"#msg\").textContent === \"JavaScript was here\", \"The #msg paragraph should say: JavaScript was here\");\nassert(lines.includes(\"My page\"), \"Print the h1's text (My page) with console.log.\");",
"h": "document.querySelector(\"#msg\").textContent = \"JavaScript was here\"; console.log(document.querySelector(\"h1\").textContent);",
"s": "document.querySelector(\"#msg\").textContent = \"JavaScript was here\";\nconsole.log(document.querySelector(\"h1\").textContent);",
"deeper": "<p>The browser's main thread runs a loop: parse HTML, run scripts, calculate styles and layout, paint pixels, handle events, repeat. JavaScript runs on that same thread, so a long-running script freezes the page: no scrolling, no clicks. Keeping JavaScript work short (or moving it to Web Workers, Level 5) keeps pages smooth.</p>\n<p>A plain <code>&lt;script&gt;</code> without <code>defer</code> or <code>async</code> blocks HTML parsing until it downloads and runs. <code>async</code> runs as soon as it's downloaded, in any order: good for independent scripts like analytics, bad for code that needs the DOM or other scripts.</p>\n<p>The DOM isn't part of JavaScript itself; it's a Web API that browsers provide (standardised by WHATWG). That's why Node.js has no <code>document</code>: different environments give JavaScript different \"host\" objects.</p>",
"terms": [
[
"DOM",
"Document Object Model: the page as a tree of objects JavaScript can change."
],
[
"document",
"The root object of the current page's DOM."
],
[
"window",
"The browser tab: size, location, timers and globals."
],
[
"defer",
"Run a script after the HTML is parsed, in order."
],
[
"Web API",
"A feature the browser provides to JavaScript, like the DOM or fetch."
]
],
"mistakes": [
"Running a script in the head without defer, before the elements exist.",
"Expecting document to exist in Node.js.",
"Writing long, blocking loops that freeze the page."
],
"recap": [
"HTML = structure, CSS = style, JavaScript = behaviour.",
"The DOM is a live tree of objects; changing it changes the page.",
"Use defer (or type=\"module\") for scripts.",
"document is the page; window is the tab."
],
"mac": "<p>Make a folder with <code>index.html</code> (an <code>h1</code> and a <code>&lt;script src=\"app.js\" defer&gt;&lt;/script&gt;</code>) and <code>app.js</code> that changes the heading. Open <code>index.html</code> in Safari or Chrome. For a live-reloading local server, run <code>npx serve</code> in the folder and open the address it prints.</p>",
"qs": [
{
"q": "What does DOM stand for?",
"w": "The page as a tree of objects.",
"a": "Document Object Model"
},
{
"q": "Which attribute makes a script run after the HTML is parsed, in order?",
"w": "async runs as soon as it downloads, in any order.",
"o": [
"defer",
"async",
"lazy"
],
"a": 0
},
{
"q": "Which object represents the browser tab, including timers and its address?",
"w": "document is the page inside the tab.",
"o": [
"document",
"window",
"navigator"
],
"a": 1
},
{
"q": "Why does Node.js have no document object?",
"w": "Environments provide different host APIs.",
"o": [
"The DOM is a browser feature, not part of JavaScript",
"Node uses an older JavaScript",
"It's called page in Node"
],
"a": 0
},
{
"q": "What happens to a page while a long JavaScript loop runs?",
"w": "JavaScript shares the main thread with rendering.",
"o": [
"It freezes: no scrolling or clicking",
"It keeps working normally",
"The loop runs in the background"
],
"a": 0
},
{
"q": "Which language describes a page's structure?",
"w": "CSS styles it; JavaScript adds behaviour.",
"a": "HTML"
}
]
},
{
"t": "Selecting elements",
"m": 14,
"b": "<p>Before changing an element you have to find it. The modern tools use <strong>CSS selectors</strong>, the same patterns CSS uses:</p>\n<ul><li><code>document.querySelector(selector)</code> → the <strong>first</strong> matching element, or <code>null</code>.</li><li><code>document.querySelectorAll(selector)</code> → <strong>all</strong> matches, as a NodeList you can loop with <code>for...of</code> or turn into an array with <code>[...list]</code>.</li></ul>\n<p>Common selectors:</p>\n<ul><li><code>\"#price\"</code> → the element with <code>id=\"price\"</code></li><li><code>\".item\"</code> → elements with <code>class=\"item\"</code></li><li><code>\"li\"</code> → all <code>&lt;li&gt;</code> elements</li><li><code>\"ul.menu li\"</code> → <code>li</code>s inside a <code>ul</code> with class <code>menu</code></li><li><code>'[data-id=\"3\"]'</code> → elements with that attribute</li><li><code>\"li:first-child\"</code>, <code>\"input:checked\"</code> → pseudo-classes</li></ul>\n<p>You can call <code>querySelector</code> on any element to search only inside it: <code>card.querySelector(\".title\")</code>. <code>element.closest(selector)</code> searches <em>upward</em> for the nearest matching ancestor, which you'll use with events.</p>\n<p>Always handle <code>null</code>: if the selector matches nothing, calling a method on the result throws a <code>TypeError</code>.</p>",
"exPage": "<ul class=\"menu\">\n  <li class=\"item\">Home</li>\n  <li class=\"item special\">Courses</li>\n  <li class=\"item\" data-id=\"3\">Settings</li>\n</ul>",
"ex": "const first = document.querySelector(\".item\");\nconsole.log(first.textContent);\nconst all = document.querySelectorAll(\".menu li\");\nconsole.log(all.length);\nfor (const li of all) console.log(\"-\", li.textContent);\nconsole.log(document.querySelector('[data-id=\"3\"]').textContent);\nconsole.log(document.querySelector(\".special\").className);\nconsole.log(document.querySelector(\".missing\"));\nconst texts = [...all].map((li) => li.textContent.toUpperCase());\nconsole.log(texts);",
"page": "<ul id=\"cart\">\n  <li class=\"line\" data-price=\"4.50\">Tea</li>\n  <li class=\"line\" data-price=\"6.00\">Jam</li>\n  <li class=\"line sale\" data-price=\"3.25\">Oats</li>\n</ul>\n<p id=\"total\"></p>",
"task": "<p>Select every <code>.line</code> item in <code>#cart</code>, add up their <code>data-price</code> values (read with <code>li.dataset.price</code> and convert to numbers), and write <code>Total: $13.75</code> into <code>#total</code>.</p>",
"st": "// select, add up, write the total",
"ck": "assert(document.querySelector(\"#total\").textContent === \"Total: $13.75\", \"#total should read: Total: $13.75\");\nassert(/querySelectorAll/.test(src), \"Use querySelectorAll to get every line.\");\nassert(!/13\\.75/.test(src), \"Calculate the total from the page instead of typing it.\");",
"h": "let sum = 0; for (const li of document.querySelectorAll(\"#cart .line\")) sum += Number(li.dataset.price); then use sum.toFixed(2).",
"s": "let sum = 0;\nfor (const li of document.querySelectorAll(\"#cart .line\")) {\n  sum += Number(li.dataset.price);\n}\ndocument.querySelector(\"#total\").textContent = `Total: $${sum.toFixed(2)}`;",
"deeper": "<p><code>querySelectorAll</code> returns a <em>static</em> NodeList: a snapshot that doesn't update if the page changes. Older methods like <code>getElementsByClassName</code> return <em>live</em> HTMLCollections that update automatically, which can cause surprising loops. <code>getElementById(\"x\")</code> is still common and slightly faster than <code>querySelector(\"#x\")</code>.</p>\n<p>NodeLists have <code>forEach</code> and work with <code>for...of</code>, but not <code>map</code> or <code>filter</code>. Spread them into an array first: <code>[...nodes].filter(...)</code>, or use <code>Array.from(nodes, fn)</code>.</p>\n<p>Selectors are matched right to left by the browser, and complex ones on big pages can be slow. Simple class and ID selectors are fastest; giving elements meaningful classes or <code>data-</code> attributes for JavaScript to hook onto keeps code robust when the design changes.</p>",
"terms": [
[
"querySelector",
"Returns the first element matching a CSS selector, or null."
],
[
"querySelectorAll",
"Returns all matching elements as a NodeList."
],
[
"CSS selector",
"A pattern like #id, .class, tag or [attribute]."
],
[
"NodeList",
"A list of DOM nodes; loopable, but not a full array."
],
[
"closest",
"Finds the nearest ancestor (or self) matching a selector."
],
[
"dataset",
"Read data-* attributes, e.g. el.dataset.price for data-price."
]
],
"mistakes": [
"Forgetting the # or . in a selector.",
"Calling methods on null when nothing matched.",
"Using map directly on a NodeList."
],
"recap": [
"querySelector finds one; querySelectorAll finds all.",
"Use CSS selectors: #id, .class, tag, [attr].",
"Spread NodeLists into arrays for map and filter.",
"Check for null before using a result."
],
"qs": [
{
"q": "Which selector finds the element with id=\"nav\"?",
"w": "# is for ids, . is for classes.",
"o": [
"#nav",
".nav",
"nav"
],
"a": 0
},
{
"q": "What does querySelector return when nothing matches?",
"w": "Check for null before using it.",
"o": [
"null",
"undefined",
"an empty NodeList"
],
"a": 0
},
{
"q": "Which method searches upward for the nearest matching ancestor?",
"w": "It's ideal for event delegation.",
"a": [
"closest",
".closest",
"closest()"
]
},
{
"q": "What does this print?",
"w": "Array.from turns list-like things (like NodeLists) into real arrays.",
"p": 1,
"c": "const fakeList = { length: 3 };\nconsole.log(Array.from(fakeList, (_, i) => i * 2).join(\",\"));",
"a": "0,2,4"
},
{
"q": "How do you read the attribute data-price=\"4.50\" from element li?",
"w": "dataset maps data-* attributes to camelCase properties.",
"o": [
"li.dataset.price",
"li.data.price",
"li.price"
],
"a": 0
},
{
"q": "Which selector matches li elements inside a ul with class menu?",
"w": "A space means \"inside\".",
"a": "ul.menu li"
}
]
},
{
"t": "Changing content and attributes",
"m": 14,
"b": "<p>Once you have an element, you can change what it says and how it's configured:</p>\n<ul><li><code>el.textContent = \"...\"</code> sets plain text. Safe: anything you put in is shown as text.</li><li><code>el.innerHTML = \"&lt;b&gt;...&lt;/b&gt;\"</code> parses HTML. Powerful but dangerous with user input (Level 4's security lesson explains why).</li><li><code>el.getAttribute(\"href\")</code>, <code>el.setAttribute(\"href\", \"/home\")</code>, <code>el.removeAttribute(\"disabled\")</code>, <code>el.hasAttribute(\"hidden\")</code>.</li><li>Many attributes are also properties: <code>img.src</code>, <code>a.href</code>, <code>input.value</code>, <code>button.disabled</code>, <code>input.checked</code>.</li><li><code>el.dataset.userId = \"42\"</code> sets <code>data-user-id=\"42\"</code>.</li><li><code>el.hidden = true</code> hides an element.</li></ul>\n<p>Form fields hold their current value in properties, not attributes: <code>input.value</code> is what the user typed now; <code>getAttribute(\"value\")</code> is only the starting value in the HTML.</p>",
"exPage": "<a id=\"link\" href=\"/old\">A link</a>\n<input id=\"name\" value=\"Ada\">\n<button id=\"go\">Send</button>\n<p id=\"note\">Note</p>",
"ex": "const link = document.querySelector(\"#link\");\nconsole.log(link.getAttribute(\"href\"));\nlink.setAttribute(\"href\", \"/new\");\nlink.textContent = \"An updated link\";\nconst input = document.querySelector(\"#name\");\ninput.value = \"Grace\";\nconsole.log(input.value, input.getAttribute(\"value\"));\nconst button = document.querySelector(\"#go\");\nbutton.disabled = true;\nbutton.dataset.state = \"waiting\";\nconsole.log(button.outerHTML);\ndocument.querySelector(\"#note\").innerHTML = \"Now <strong>bold</strong>\";",
"page": "<img id=\"avatar\" src=\"placeholder.png\" alt=\"\">\n<p id=\"username\">?</p>\n<button id=\"follow\">Follow</button>",
"task": "<p>Show this user on the page: set <code>#avatar</code>'s <code>src</code> to <code>ada.png</code> and its <code>alt</code> to <code>Ada Lovelace</code>; put <code>@ada</code> as the text of <code>#username</code>; and set <code>data-user-id=\"7\"</code> on the follow button using <code>dataset</code>.</p>",
"st": "const user = { name: \"Ada Lovelace\", handle: \"ada\", photo: \"ada.png\", id: 7 };",
"ck": "const img = document.querySelector(\"#avatar\");\nassert(img.getAttribute(\"src\") === \"ada.png\", \"Set the avatar's src to ada.png.\");\nassert(img.getAttribute(\"alt\") === \"Ada Lovelace\", \"Set the avatar's alt text to Ada Lovelace (alt text describes images for screen readers).\");\nassert(document.querySelector(\"#username\").textContent === \"@ada\", \"#username should show @ada.\");\nassert(document.querySelector(\"#follow\").getAttribute(\"data-user-id\") === \"7\", \"The button should have data-user-id=\\\"7\\\".\");\nassert(/dataset/.test(src), \"Use dataset for the data attribute.\");\nassert(/user\\./.test(src), \"Use the user object's properties rather than typing the values.\");",
"h": "img.src = user.photo; img.alt = user.name; ... follow.dataset.userId = user.id;",
"s": "const user = { name: \"Ada Lovelace\", handle: \"ada\", photo: \"ada.png\", id: 7 };\nconst img = document.querySelector(\"#avatar\");\nimg.setAttribute(\"src\", user.photo);\nimg.alt = user.name;\ndocument.querySelector(\"#username\").textContent = `@${user.handle}`;\ndocument.querySelector(\"#follow\").dataset.userId = user.id;",
"deeper": "<p><code>textContent</code> returns all text including hidden elements and doesn't trigger layout; <code>innerText</code> returns only visible text as rendered (and is slower because it needs layout). Prefer <code>textContent</code>.</p>\n<p>Attributes are the HTML source; properties are the live object state. They usually mirror each other, with exceptions like <code>value</code> and <code>checked</code>. Also, <code>a.href</code> (property) gives the full resolved URL while <code>getAttribute(\"href\")</code> gives exactly what was written.</p>\n<p>Every <code>img</code> needs <code>alt</code> text: screen readers read it aloud, and it's shown if the image fails to load. Decorative images get <code>alt=\"\"</code> so screen readers skip them.</p>",
"terms": [
[
"textContent",
"An element's text; setting it replaces content with plain text."
],
[
"innerHTML",
"An element's HTML; setting it parses markup."
],
[
"attribute",
"A name=\"value\" pair in HTML."
],
[
"property",
"The live JavaScript value on the element object."
],
[
"dataset",
"Access to data-* attributes."
],
[
"alt text",
"A text description of an image for screen readers."
]
],
"mistakes": [
"Using innerHTML for plain text (slower, and unsafe with user input).",
"Reading getAttribute(\"value\") instead of the live .value.",
"Images without alt attributes."
],
"recap": [
"textContent for text; innerHTML only for trusted markup.",
"get/set/remove/hasAttribute manage attributes.",
"Live state lives in properties like value, checked, disabled.",
"dataset reads and writes data-* attributes."
],
"qs": [
{
"q": "Which property safely sets plain text on an element?",
"w": "textContent never parses HTML.",
"o": [
"textContent",
"innerHTML",
"outerHTML"
],
"a": 0
},
{
"q": "Where is what a user has typed into an input?",
"w": "The attribute is only the initial value.",
"o": [
"input.value",
"input.getAttribute(\"value\")",
"input.textContent"
],
"a": 0
},
{
"q": "What does el.dataset.userId = \"5\" create in the HTML?",
"w": "camelCase becomes dash-case.",
"a": [
"data-user-id=\"5\"",
"data-user-id"
]
},
{
"q": "What does this print?",
"w": "That's exactly how dataset converts names.",
"p": 1,
"c": "const attrs = { \"data-user-id\": \"5\" };\nconst key = Object.keys(attrs)[0].replace(/^data-/, \"\").replace(/-([a-z])/g, (m, c) => c.toUpperCase());\nconsole.log(key);",
"a": "userId"
},
{
"q": "What should alt be for a purely decorative image?",
"w": "Empty alt tells screen readers to skip it.",
"o": [
"An empty string: alt=\"\"",
"The file name",
"Leave it out"
],
"a": 0
},
{
"q": "Which property disables a button?",
"w": "button.disabled = true.",
"a": [
"disabled",
".disabled",
"button.disabled"
]
}
]
},
{
"t": "Styles and classes",
"m": 12,
"b": "<p>The best way to change how something looks is to toggle a <strong>CSS class</strong> and let CSS do the styling:</p>\n<ul><li><code>el.classList.add(\"active\")</code>, <code>remove(\"active\")</code>, <code>toggle(\"active\")</code> (adds if missing, removes if present), <code>contains(\"active\")</code>.</li><li><code>toggle(\"active\", condition)</code> forces on or off.</li><li><code>replace(\"old\", \"new\")</code> swaps a class.</li></ul>\n<p>You can also set inline styles directly, with camelCase property names: <code>el.style.backgroundColor = \"gold\"</code>, <code>el.style.transform = \"rotate(10deg)\"</code>. Inline styles are good for values computed in JavaScript (positions, progress widths); classes are better for states (active, hidden, error), because the look stays in CSS where designers expect it.</p>\n<p><strong>CSS custom properties</strong> (variables) bridge the two: <code>el.style.setProperty(\"--progress\", \"70%\")</code> and let CSS use <code>width: var(--progress)</code>.</p>\n<p>To read the <em>final</em> style after all CSS rules apply, use <code>getComputedStyle(el).color</code>.</p>",
"exPage": "<style>\n  .box { padding: 12px; border: 2px solid #999; border-radius: 8px; transition: all .3s; }\n  .active { border-color: #2d63ad; background: #e9f0fa; }\n  .error { border-color: #bf3b2c; }\n  .bar { height: 10px; background: #2d63ad; width: var(--progress, 0%); }\n</style>\n<div class=\"box\" id=\"box\">A box</div>\n<div class=\"bar\" id=\"bar\"></div>",
"ex": "const box = document.querySelector(\"#box\");\nbox.classList.add(\"active\");\nconsole.log(box.className);\nbox.classList.toggle(\"active\");\nbox.classList.toggle(\"error\", 2 > 1);\nconsole.log(box.classList.contains(\"error\"));\nbox.style.fontWeight = \"bold\";\ndocument.querySelector(\"#bar\").style.setProperty(\"--progress\", \"70%\");\nconsole.log(getComputedStyle(box).fontWeight);",
"page": "<style>\n  .tab { padding: 6px 12px; border-bottom: 2px solid transparent; display: inline-block; }\n  .tab.selected { border-color: #2d63ad; font-weight: 600; }\n</style>\n<div id=\"tabs\">\n  <span class=\"tab selected\">Lessons</span>\n  <span class=\"tab\">Practice</span>\n  <span class=\"tab\">Quizzes</span>\n</div>",
"task": "<p>Write <code>selectTab(index)</code> that gives the <code>selected</code> class to the tab at that index and removes it from every other tab. Then call <code>selectTab(2)</code>.</p>",
"st": "function selectTab(index) {\n}\nselectTab(2);",
"ck": "const tabs = [...document.querySelectorAll(\".tab\")];\nassert(typeof selectTab === \"function\", \"Keep the function name selectTab.\");\nassert(tabs.map((t) => t.classList.contains(\"selected\")).join() === \"false,false,true\", \"After selectTab(2) only the third tab should be selected.\");\nselectTab(0);\nassert(tabs.map((t) => t.classList.contains(\"selected\")).join() === \"true,false,false\", \"selectTab(0) should select only the first tab.\");\nassert(/classList/.test(src), \"Use classList.\");",
"h": "document.querySelectorAll(\".tab\").forEach((tab, i) => tab.classList.toggle(\"selected\", i === index));",
"s": "function selectTab(index) {\n  document.querySelectorAll(\".tab\").forEach((tab, i) => {\n    tab.classList.toggle(\"selected\", i === index);\n  });\n}\nselectTab(2);",
"deeper": "<p>Changing classes is cheap, but reading layout values (like <code>offsetHeight</code> or <code>getComputedStyle</code>) right after changing styles forces the browser to recalculate layout immediately (\"forced reflow\"). Doing that in a loop causes \"layout thrashing\", a classic cause of janky pages. Batch your reads, then your writes (Level 4's performance lesson).</p>\n<p>Avoid <code>el.className = \"...\"</code> when other code may also manage classes on that element: it replaces every class at once. <code>classList</code> changes only the one you name.</p>\n<p>Modern sites often keep state in attributes and style with attribute selectors: <code>el.dataset.state = \"open\"</code> with CSS <code>[data-state=\"open\"] { ... }</code>, or ARIA attributes like <code>aria-expanded=\"true\"</code>, which also inform screen readers (next lessons).</p>",
"terms": [
[
"classList",
"Methods to add, remove, toggle and check an element's classes."
],
[
"inline style",
"A style set directly on an element via el.style."
],
[
"CSS custom property",
"A CSS variable like --progress, settable from JavaScript."
],
[
"getComputedStyle",
"Returns the final applied styles of an element."
]
],
"mistakes": [
"Setting many inline styles instead of toggling one class.",
"Overwriting className and wiping other classes.",
"Using kebab-case in el.style (el.style.background-color is invalid; use backgroundColor)."
],
"recap": [
"Toggle classes for states; let CSS do the look.",
"toggle(name, force) sets a class on or off.",
"el.style uses camelCase property names.",
"Custom properties pass computed values to CSS."
],
"qs": [
{
"q": "What does classList.toggle(\"open\") do when the class is already present?",
"w": "Toggle flips it.",
"o": [
"Removes it",
"Adds it again",
"Nothing"
],
"a": 0
},
{
"q": "How do you set the CSS background-color property through el.style?",
"w": "Inline style properties are camelCase.",
"o": [
"el.style.background-color = \"red\"",
"el.style.backgroundColor = \"red\"",
"el.style[\"bg-color\"] = \"red\""
],
"a": 1
},
{
"q": "Which method reads the final styles after all CSS rules apply?",
"w": "Inline styles alone don't show rules from stylesheets.",
"a": [
"getComputedStyle",
"getComputedStyle()",
"window.getComputedStyle"
]
},
{
"q": "What does this print?",
"w": "A Set behaves like classList: toggle removes it, toggle with true adds it back.",
"p": 1,
"c": "const classes = new Set([\"tab\", \"selected\"]);\nconst toggle = (c, force = !classes.has(c)) => (force ? classes.add(c) : classes.delete(c), force);\nconsole.log(toggle(\"selected\"), toggle(\"selected\", true), [...classes].join(\" \"));",
"a": "false true tab selected"
},
{
"q": "Why prefer toggling classes over setting many inline styles?",
"w": "Separation of concerns.",
"o": [
"The look stays in CSS and the state is one clear switch",
"Inline styles don't work",
"Classes are required by browsers"
],
"a": 0
},
{
"q": "Which method checks if an element has a class?",
"w": "el.classList.contains(\"active\").",
"a": [
"contains",
"classList.contains",
".contains"
]
}
]
},
{
"t": "Creating and removing elements",
"m": 14,
"b": "<p>Pages often need new elements: a new message in a chat, a row for each product. Build them with DOM methods:</p>\n<pre><code>const li = document.createElement(\"li\");\nli.textContent = \"New item\";\nli.className = \"item\";\nlist.append(li);</code></pre>\n<ul><li><code>parent.append(...nodes)</code> adds to the end; <code>prepend</code> adds to the start. Both accept elements or plain strings.</li><li><code>el.before(x)</code>, <code>el.after(x)</code> insert next to an element; <code>el.replaceWith(x)</code> swaps it.</li><li><code>el.remove()</code> removes an element.</li><li><code>parent.replaceChildren(...nodes)</code> clears a parent and adds new children in one step (great for re-rendering a list).</li><li><code>el.cloneNode(true)</code> copies an element with its children.</li></ul>\n<p>When adding many elements, build them first and add them once (for example with a <code>DocumentFragment</code> or a single <code>append(...items)</code>), so the browser updates the page once instead of many times.</p>\n<p>For larger chunks of markup, an HTML <code>&lt;template&gt;</code> element holds markup that isn't shown; clone its <code>content</code> and fill it in.</p>",
"exPage": "<ul id=\"list\"><li>First</li></ul>\n<template id=\"card-tpl\"><div class=\"card\"><h3></h3><p></p></div></template>\n<div id=\"cards\"></div>",
"ex": "const list = document.querySelector(\"#list\");\nconst li = document.createElement(\"li\");\nli.textContent = \"Second\";\nlist.append(li);\nlist.prepend(\"Start: \");\nconst items = [\"Third\", \"Fourth\"].map((t) => {\n  const el = document.createElement(\"li\");\n  el.textContent = t;\n  return el;\n});\nlist.append(...items);\nlist.querySelector(\"li\").remove();\nconsole.log(list.children.length, list.textContent);\n\nconst tpl = document.querySelector(\"#card-tpl\");\nconst card = tpl.content.cloneNode(true);\ncard.querySelector(\"h3\").textContent = \"From a template\";\ncard.querySelector(\"p\").textContent = \"Cloned and filled in.\";\ndocument.querySelector(\"#cards\").append(card);",
"page": "<h2>Workouts</h2>\n<ul id=\"workouts\"></ul>",
"task": "<p>Write <code>renderWorkouts(workouts)</code> that fills <code>#workouts</code> with one <code>&lt;li&gt;</code> per workout, showing <code>Legs (50 min)</code>. Give each <code>li</code> a <code>data-id</code> attribute with the workout's id. Calling it again must <strong>replace</strong> the list, not add to it.</p>",
"st": "const workouts = [\n  { id: 1, name: \"Legs\", minutes: 50 },\n  { id: 2, name: \"Push\", minutes: 45 },\n];\nfunction renderWorkouts(list) {\n}\nrenderWorkouts(workouts);",
"ck": "const ul = document.querySelector(\"#workouts\");\nassert(typeof renderWorkouts === \"function\", \"Keep the function name renderWorkouts.\");\nassert(ul.children.length === 2 && ul.children[0].tagName === \"LI\", \"There should be two li elements.\");\nassert(ul.children[0].textContent === \"Legs (50 min)\" && ul.children[1].textContent === \"Push (45 min)\", \"Each li should read like: Legs (50 min)\");\nassert(ul.children[1].dataset.id === \"2\", \"Each li needs a data-id attribute.\");\nrenderWorkouts([{ id: 9, name: \"Run\", minutes: 30 }]);\nassert(ul.children.length === 1 && ul.children[0].textContent === \"Run (30 min)\", \"Calling it again should replace the list, not add to it.\");\nassert(/createElement/.test(src) && !/innerHTML/.test(src), \"Build elements with createElement (no innerHTML).\");",
"h": "const items = list.map((w) => { const li = document.createElement(\"li\"); li.textContent = `${w.name} (${w.minutes} min)`; li.dataset.id = w.id; return li; }); ul.replaceChildren(...items);",
"s": "const workouts = [\n  { id: 1, name: \"Legs\", minutes: 50 },\n  { id: 2, name: \"Push\", minutes: 45 },\n];\nfunction renderWorkouts(list) {\n  const items = list.map((w) => {\n    const li = document.createElement(\"li\");\n    li.textContent = `${w.name} (${w.minutes} min)`;\n    li.dataset.id = w.id;\n    return li;\n  });\n  document.querySelector(\"#workouts\").replaceChildren(...items);\n}\nrenderWorkouts(workouts);",
"deeper": "<p>Elements are nodes, but so is text: <code>childNodes</code> includes text nodes (even whitespace between tags), while <code>children</code> includes only elements. That's why <code>list.prepend(\"Start: \")</code> above didn't change <code>children.length</code>.</p>\n<p>Appending an element that's already in the page <em>moves</em> it rather than copying it. To duplicate, <code>cloneNode(true)</code> first (event listeners aren't cloned).</p>\n<p>Re-rendering a whole list on every change is simple and fine for small lists. Frameworks like React and Vue use a \"virtual DOM\" or fine-grained reactivity to update only what changed, which matters for big, frequently updated pages. You'll build a tiny version of this idea in the rendering lesson.</p>",
"terms": [
[
"createElement",
"Makes a new element not yet in the page."
],
[
"append / prepend",
"Add children at the end / start."
],
[
"remove",
"Takes an element out of the page."
],
[
"replaceChildren",
"Replaces all of a parent's children at once."
],
[
"template",
"An HTML element holding unrendered markup to clone."
],
[
"DocumentFragment",
"A lightweight container for building nodes before inserting them."
]
],
"mistakes": [
"Appending inside a loop on huge lists, updating the page many times.",
"Re-rendering by appending without clearing first, duplicating items.",
"Using innerHTML += in a loop (slow, and it destroys existing listeners)."
],
"recap": [
"createElement, set its content, then append.",
"remove, before, after, replaceWith reshape the tree.",
"replaceChildren re-renders a list cleanly.",
"Templates hold reusable markup."
],
"qs": [
{
"q": "What does this print?",
"w": "Mapping data to markup is the core rendering idea.",
"p": 1,
"c": "const items = [\"a\", \"b\"];\nconst rendered = items.map((x, i) => `<li data-id=\"${i}\">${x}</li>`).join(\"\");\nconsole.log(rendered);",
"a": "<li data-id=\"0\">a</li><li data-id=\"1\">b</li>"
},
{
"q": "What happens when you append an element that's already on the page somewhere else?",
"w": "Use cloneNode(true) to copy.",
"o": [
"It moves",
"It's copied",
"An error is thrown"
],
"a": 0
},
{
"q": "Which method clears a parent and inserts new children in one step?",
"w": "Perfect for re-rendering lists.",
"a": [
"replaceChildren",
".replaceChildren",
"replaceChildren()"
]
},
{
"q": "Which includes text nodes as well as elements?",
"w": "children contains elements only.",
"o": [
"children",
"childNodes"
],
"a": 1
},
{
"q": "Why build many new elements before inserting them all at once?",
"w": "Fewer updates means less layout work.",
"o": [
"The page updates once instead of many times",
"Elements can't be appended one at a time",
"It uses less memory"
],
"a": 0
},
{
"q": "Which method removes an element from the page?",
"w": "el.remove().",
"a": [
"remove",
".remove()",
"remove()"
]
}
]
},
{
"t": "Events",
"m": 14,
"b": "<p>Interactive pages respond to <strong>events</strong>: clicks, key presses, typing, scrolling, page loads. You register a function to run when an event happens:</p>\n<pre><code>button.addEventListener(\"click\", () => {\n  console.log(\"Clicked!\");\n});</code></pre>\n<p>The function is an <strong>event listener</strong> (or handler). It runs every time the event happens, until you remove it.</p>\n<ul><li>Common events: <code>click</code>, <code>input</code> (a field's value changed), <code>change</code> (committed change), <code>submit</code> (form sent), <code>keydown</code>, <code>focus</code>/<code>blur</code>, <code>pointerdown</code>, <code>scroll</code>, <code>DOMContentLoaded</code>.</li><li>Remove a listener with <code>removeEventListener</code>, passing the <em>same</em> function (so name it). Or pass <code>{ once: true }</code> to run it only once.</li><li>Pass the function itself, not a call: <code>addEventListener(\"click\", save)</code>, not <code>save()</code>.</li></ul>\n<p>Avoid the old <code>onclick=\"...\"</code> HTML attributes and <code>el.onclick = fn</code> (only one handler allowed); <code>addEventListener</code> is the standard.</p>\n<p>In the preview, your code sets up the listeners when you press Run. Then click the page itself to try them.</p>",
"exPage": "<button id=\"like\">Like</button>\n<span id=\"count\">0</span> likes\n<p><input id=\"name\" placeholder=\"Type your name\"> <span id=\"hello\"></span></p>",
"ex": "let likes = 0;\nconst count = document.querySelector(\"#count\");\ndocument.querySelector(\"#like\").addEventListener(\"click\", () => {\n  likes++;\n  count.textContent = likes;\n  console.log(\"liked\", likes);\n});\ndocument.querySelector(\"#name\").addEventListener(\"input\", (event) => {\n  document.querySelector(\"#hello\").textContent = `Hi ${event.target.value}!`;\n});\nconsole.log(\"Listeners ready: click Like or type in the box.\");",
"page": "<button id=\"dec\">−</button>\n<output id=\"qty\">1</output>\n<button id=\"inc\">+</button>",
"task": "<p>Make a quantity picker: <code>#inc</code> increases the number shown in <code>#qty</code> by 1, and <code>#dec</code> decreases it by 1, but never below 1.</p>",
"st": "let qty = 1;\nconst output = document.querySelector(\"#qty\");\n// add click listeners",
"ck": "const qtyEl = document.querySelector(\"#qty\"), inc = document.querySelector(\"#inc\"), dec = document.querySelector(\"#dec\");\ninc.click(); inc.click();\nassert(qtyEl.textContent === \"3\", \"Clicking + twice should show 3.\");\ndec.click();\nassert(qtyEl.textContent === \"2\", \"Clicking − should show 2.\");\ndec.click(); dec.click(); dec.click();\nassert(qtyEl.textContent === \"1\", \"The quantity should never go below 1.\");\nassert(/addEventListener/.test(src), \"Use addEventListener.\");",
"h": "document.querySelector(\"#inc\").addEventListener(\"click\", () => { qty++; output.textContent = qty; }); and for #dec use qty = Math.max(1, qty - 1).",
"s": "let qty = 1;\nconst output = document.querySelector(\"#qty\");\ndocument.querySelector(\"#inc\").addEventListener(\"click\", () => {\n  qty++;\n  output.textContent = qty;\n});\ndocument.querySelector(\"#dec\").addEventListener(\"click\", () => {\n  qty = Math.max(1, qty - 1);\n  output.textContent = qty;\n});",
"deeper": "<p>Listeners keep everything they reference alive (closures!). In long-lived single-page apps, adding listeners without removing them when elements go away causes memory leaks. An <code>AbortController</code> can remove many listeners at once: pass <code>{ signal: controller.signal }</code> when adding them and call <code>controller.abort()</code> to remove them all.</p>\n<p>Use <code>pointer</code> events (<code>pointerdown</code>, <code>pointermove</code>) rather than separate mouse and touch events: one set works for mouse, finger and Apple Pencil. That matters on your iPad.</p>\n<p><code>{ passive: true }</code> promises a scroll or touch listener won't call <code>preventDefault</code>, letting the browser scroll smoothly without waiting for your code.</p>",
"terms": [
[
"event",
"Something that happens on the page, like a click or key press."
],
[
"event listener",
"A function that runs when an event fires."
],
[
"addEventListener",
"Registers a listener for an event type."
],
[
"removeEventListener",
"Unregisters a listener (pass the same function)."
],
[
"once",
"A listener option that removes it after one call."
],
[
"pointer events",
"Unified events for mouse, touch and pen."
]
],
"mistakes": [
"Calling the handler when registering it: addEventListener(\"click\", save()).",
"Trying to remove an anonymous function (you need the same reference).",
"Adding the same listener repeatedly (for example inside a render function), so it fires many times."
],
"recap": [
"el.addEventListener(type, fn) responds to events.",
"Pass the function, not its result.",
"Name functions you'll need to remove.",
"Prefer pointer events for mouse, touch and pen."
],
"qs": [
{
"q": "What's wrong with btn.addEventListener(\"click\", save())?",
"w": "Pass save, not save().",
"o": [
"save runs immediately and its result is passed instead",
"Nothing",
"click should be onclick"
],
"a": 0
},
{
"q": "Which event fires every time a text field's value changes as you type?",
"w": "change fires when the edit is committed.",
"o": [
"input",
"change",
"keypress"
],
"a": 0
},
{
"q": "Which option makes a listener run only once?",
"w": "addEventListener(type, fn, { once: true }).",
"a": [
"once",
"{ once: true }",
"once: true"
]
},
{
"q": "What does this print?",
"w": "Every registered listener runs. Adding the same handler twice makes it fire twice.",
"p": 1,
"c": "const listeners = {};\nconst on = (type, fn) => (listeners[type] ??= []).push(fn);\nconst emit = (type) => (listeners[type] ?? []).forEach((fn) => fn());\nlet n = 0;\non(\"click\", () => n++);\non(\"click\", () => n++);\nemit(\"click\");\nconsole.log(n);",
"a": "2"
},
{
"q": "Which events work for mouse, touch and Apple Pencil alike?",
"w": "pointerdown, pointermove, pointerup.",
"o": [
"pointer events",
"mouse events",
"touch events"
],
"a": 0
},
{
"q": "What do you need to pass to removeEventListener?",
"w": "Name your handler so you can remove it.",
"o": [
"The same function that was added",
"Any function with the same code",
"Just the event type"
],
"a": 0
}
]
},
{
"t": "The event object, bubbling and delegation",
"m": 16,
"b": "<p>Every listener receives an <strong>event object</strong> describing what happened:</p>\n<ul><li><code>event.target</code>: the element where the event started (what was actually clicked).</li><li><code>event.currentTarget</code>: the element whose listener is running.</li><li><code>event.key</code> for keyboard events (<code>\"Enter\"</code>, <code>\"Escape\"</code>, <code>\"a\"</code>); <code>event.clientX/Y</code> for pointer position.</li><li><code>event.preventDefault()</code> stops the browser's default action (following a link, submitting a form).</li><li><code>event.stopPropagation()</code> stops the event from bubbling further (use sparingly).</li></ul>\n<p><strong>Bubbling</strong>: after an event fires on an element, it travels up through every ancestor to the document. A click on a button inside a list also reaches the list.</p>\n<p>That enables <strong>event delegation</strong>: put <em>one</em> listener on a parent and use <code>event.target.closest(...)</code> to see which child was involved.</p>\n<pre><code>list.addEventListener(\"click\", (event) => {\n  const row = event.target.closest(\"li\");\n  if (!row) return;\n  select(row.dataset.id);\n});</code></pre>\n<p>Delegation uses fewer listeners and automatically works for items added later, which is why it's the standard way to handle lists.</p>",
"exPage": "<ul id=\"list\">\n  <li data-id=\"1\">Apples <button class=\"del\">×</button></li>\n  <li data-id=\"2\">Bread <button class=\"del\">×</button></li>\n</ul>\n<button id=\"add\">Add item</button>",
"ex": "const list = document.querySelector(\"#list\");\nlist.addEventListener(\"click\", (event) => {\n  const del = event.target.closest(\".del\");\n  if (del) {\n    console.log(\"delete\", del.closest(\"li\").dataset.id);\n    del.closest(\"li\").remove();\n    return;\n  }\n  const li = event.target.closest(\"li\");\n  if (li) console.log(\"clicked\", li.dataset.id, \"target was\", event.target.tagName);\n});\nlet next = 3;\ndocument.querySelector(\"#add\").addEventListener(\"click\", () => {\n  const li = document.createElement(\"li\");\n  li.dataset.id = next++;\n  li.append(`Item ${li.dataset.id} `);\n  const b = document.createElement(\"button\");\n  b.className = \"del\";\n  b.textContent = \"×\";\n  li.append(b);\n  list.append(li);\n});\nconsole.log(\"Click items, delete them, or add new ones: delegation handles them all.\");",
"page": "<ul id=\"songs\">\n  <li data-song=\"intro\">Intro <button class=\"play\">Play</button></li>\n  <li data-song=\"theme\">Theme <button class=\"play\">Play</button></li>\n</ul>\n<p id=\"now\">Nothing playing</p>",
"task": "<p>Use <strong>one</strong> listener on <code>#songs</code> (delegation). When a <code>.play</code> button is clicked, set <code>#now</code> to <code>Now playing: theme</code> (the <code>data-song</code> of its <code>li</code>). Clicks elsewhere in the list should do nothing. It must also work for songs added later.</p>",
"st": "const songs = document.querySelector(\"#songs\");",
"ck": "const now = document.querySelector(\"#now\");\ndocument.querySelectorAll(\".play\")[1].click();\nassert(now.textContent === \"Now playing: theme\", \"Clicking the second Play should show: Now playing: theme\");\ndocument.querySelector(\"#songs li\").click();\nassert(now.textContent === \"Now playing: theme\", \"Clicking an li (not its button) should do nothing.\");\nconst li = document.createElement(\"li\"); li.dataset.song = \"outro\"; li.innerHTML = 'Outro <button class=\"play\">Play</button>';\ndocument.querySelector(\"#songs\").append(li);\nli.querySelector(\".play\").click();\nassert(now.textContent === \"Now playing: outro\", \"It should work for songs added later (use one listener on #songs).\");\nassert((src.match(/addEventListener/g) || []).length === 1, \"Use exactly one addEventListener, on #songs.\");",
"h": "songs.addEventListener(\"click\", (e) => { const btn = e.target.closest(\".play\"); if (!btn) return; ... btn.closest(\"li\").dataset.song ... });",
"s": "const songs = document.querySelector(\"#songs\");\nsongs.addEventListener(\"click\", (event) => {\n  const btn = event.target.closest(\".play\");\n  if (!btn) return;\n  const song = btn.closest(\"li\").dataset.song;\n  document.querySelector(\"#now\").textContent = `Now playing: ${song}`;\n});",
"deeper": "<p>Events actually travel in three phases: <strong>capture</strong> (down from the window to the target), <strong>target</strong>, then <strong>bubble</strong> (back up). Listeners run in the bubble phase by default; pass <code>{ capture: true }</code> to run during capture. A few events (<code>focus</code>, <code>blur</code>, <code>mouseenter</code>) don't bubble; use <code>focusin</code>/<code>focusout</code> for delegation.</p>\n<p>Use <code>closest()</code> rather than checking <code>event.target</code> directly: the target might be an icon or <code>&lt;span&gt;</code> <em>inside</em> your button. That's the most common delegation bug.</p>\n<p>You can create your own events: <code>el.dispatchEvent(new CustomEvent(\"cart:updated\", { detail: { count: 3 }, bubbles: true }))</code>. Custom events let separate parts of a page communicate without knowing about each other.</p>",
"terms": [
[
"event object",
"Information about an event, passed to listeners."
],
[
"target",
"The element where the event started."
],
[
"currentTarget",
"The element whose listener is running."
],
[
"bubbling",
"An event travelling up through ancestors."
],
[
"event delegation",
"One listener on a parent handling events from many children."
],
[
"preventDefault",
"Stops the browser's default action for an event."
]
],
"mistakes": [
"Checking event.target.matches(\".btn\") when the click landed on an icon inside the button; use closest.",
"Adding a listener to every item instead of delegating.",
"Overusing stopPropagation, breaking other code that relies on bubbling."
],
"recap": [
"Listeners receive an event object.",
"Events bubble up through ancestors.",
"Delegate: one parent listener plus closest().",
"preventDefault stops default browser actions."
],
"qs": [
{
"q": "Which property is the element that was actually clicked?",
"w": "currentTarget is where the listener is attached.",
"o": [
"event.target",
"event.currentTarget",
"event.source"
],
"a": 0
},
{
"q": "What is it called when an event travels up through ancestor elements?",
"w": "Delegation depends on it.",
"a": [
"bubbling",
"event bubbling"
]
},
{
"q": "What's the main advantage of event delegation for lists?",
"w": "Fewer listeners, automatic support for new items.",
"o": [
"One listener handles all items, including ones added later",
"Events fire faster",
"It stops events bubbling"
],
"a": 0
},
{
"q": "Which method stops a link from navigating when clicked?",
"w": "It cancels the default action.",
"a": [
"preventDefault",
"event.preventDefault()",
"preventDefault()"
]
},
{
"q": "What does this print?",
"w": "Bubbling goes from the target outward: button, then li, then ul.",
"p": 1,
"c": "const path = [\"button\", \"li\", \"ul\", \"body\"];\nconst order = [];\nfor (const el of path) order.push(el);\nconsole.log(order.indexOf(\"ul\") > order.indexOf(\"button\") ? \"button first\" : \"ul first\");",
"a": "button first"
},
{
"q": "Why use event.target.closest(\".play\") rather than checking event.target directly?",
"w": "Icons and spans inside buttons become the target.",
"o": [
"The click might land on something inside the button",
"closest is faster",
"target is always the parent"
],
"a": 0
}
]
},
{
"t": "Forms and validation",
"m": 16,
"b": "<p>Forms are how users send data. Handle the form's <code>submit</code> event rather than a button's click: it also fires when the user presses Enter.</p>\n<pre><code>form.addEventListener(\"submit\", (event) => {\n  event.preventDefault(); // stop the page reloading\n  const data = Object.fromEntries(new FormData(form));\n  // data = { email: \"...\", plan: \"...\" } from each field's name attribute\n});</code></pre>\n<ul><li><code>new FormData(form)</code> collects every named field. <code>Object.fromEntries</code> turns it into a plain object.</li><li>Values are always strings (checkboxes are present only when checked).</li><li>HTML has built-in validation: <code>required</code>, <code>type=\"email\"</code>, <code>min</code>, <code>max</code>, <code>minlength</code>, <code>pattern</code>. <code>form.checkValidity()</code> and <code>input.validity</code> report it.</li><li>Add your own rules in JavaScript and show clear messages next to the field.</li></ul>\n<p>Good validation is friendly: validate when the user leaves a field or submits (not on every keystroke while they're still typing), say exactly what's wrong and how to fix it, and keep what they typed. Always validate again on the server: anything in the browser can be bypassed.</p>",
"exPage": "<form id=\"signup\" novalidate>\n  <label>Email <input name=\"email\" type=\"email\" required></label>\n  <label>Plan <select name=\"plan\"><option>free</option><option>pro</option></select></label>\n  <label><input type=\"checkbox\" name=\"updates\"> Send updates</label>\n  <button>Sign up</button>\n</form>\n<p id=\"result\"></p>",
"ex": "const form = document.querySelector(\"#signup\");\nform.elements.email.value = \"ada@example.com\";\nform.elements.plan.value = \"pro\";\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const data = Object.fromEntries(new FormData(form));\n  console.log(data);\n  document.querySelector(\"#result\").textContent = form.checkValidity() ? \"Valid!\" : \"Please fix the form.\";\n});\nform.requestSubmit();",
"page": "<form id=\"login\" novalidate>\n  <label>Email <input name=\"email\" id=\"email\"></label>\n  <span class=\"error\" id=\"email-error\"></span>\n  <label>Password <input name=\"password\" id=\"password\" type=\"password\"></label>\n  <span class=\"error\" id=\"password-error\"></span>\n  <button>Log in</button>\n</form>\n<p id=\"status\"></p>",
"task": "<p>On submit (and without reloading), validate the form. <strong>Email</strong> must contain <code>@</code> and a <code>.</code> after it: otherwise show <code>Enter a valid email</code> in <code>#email-error</code>. <strong>Password</strong> must be at least 8 characters: otherwise show <code>At least 8 characters</code> in <code>#password-error</code>. Clear each message when its field is valid. If both are valid, set <code>#status</code> to <code>Logged in as ada@example.com</code> (the real email).</p>",
"st": "const form = document.querySelector(\"#login\");",
"ck": "const f = document.querySelector(\"#login\"), email = f.querySelector(\"#email\"), pw = f.querySelector(\"#password\");\nconst ee = document.querySelector(\"#email-error\"), pe = document.querySelector(\"#password-error\"), st = document.querySelector(\"#status\");\nemail.value = \"nope\"; pw.value = \"short\"; f.requestSubmit();\nassert(ee.textContent === \"Enter a valid email\", \"An email without @ should show: Enter a valid email\");\nassert(pe.textContent === \"At least 8 characters\", \"A short password should show: At least 8 characters\");\nassert(st.textContent === \"\", \"Don't log in when there are errors.\");\nemail.value = \"ada@example.com\"; f.requestSubmit();\nassert(ee.textContent === \"\", \"Clear the email error once the email is valid.\");\nassert(pe.textContent === \"At least 8 characters\", \"The password error should remain.\");\npw.value = \"correct horse\"; f.requestSubmit();\nassert(pe.textContent === \"\" && st.textContent === \"Logged in as ada@example.com\", \"With both valid, show: Logged in as ada@example.com\");\nemail.value = \"a@b\"; pw.value = \"longenough\"; st.textContent = \"\"; f.requestSubmit();\nassert(ee.textContent === \"Enter a valid email\", \"a@b has no dot after the @, so it's invalid.\");\nassert(/preventDefault/.test(src), \"Call event.preventDefault() so the page doesn't reload.\");",
"h": "const emailOk = /@.+\\./.test(email); then set each error's textContent to the message or \"\".",
"s": "const form = document.querySelector(\"#login\");\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const { email, password } = Object.fromEntries(new FormData(form));\n  const emailOk = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email);\n  const passwordOk = password.length >= 8;\n  document.querySelector(\"#email-error\").textContent = emailOk ? \"\" : \"Enter a valid email\";\n  document.querySelector(\"#password-error\").textContent = passwordOk ? \"\" : \"At least 8 characters\";\n  if (emailOk && passwordOk) {\n    document.querySelector(\"#status\").textContent = `Logged in as ${email}`;\n  }\n});",
"deeper": "<p>Accessible validation connects each error to its field: give the input <code>aria-invalid=\"true\"</code> and <code>aria-describedby=\"email-error\"</code>, so screen readers announce the message. Move focus to the first invalid field on submit.</p>\n<p>The browser's own validation messages (<code>setCustomValidity</code>, <code>reportValidity</code>) are accessible by default but hard to style. Many apps use <code>novalidate</code> on the form and render their own messages, as here.</p>\n<p>Never trust the browser. Anyone can open DevTools and change the page, or send requests directly to your server. Client-side validation is for user experience; server-side validation (Level 6) is for security and data integrity.</p>",
"terms": [
[
"submit event",
"Fires when a form is sent (button or Enter key)."
],
[
"FormData",
"Collects a form's named fields."
],
[
"Object.fromEntries",
"Turns key/value pairs into an object."
],
[
"client-side validation",
"Checking input in the browser for a better experience."
],
[
"server-side validation",
"Checking input on the server, where it can't be bypassed."
],
[
"aria-invalid",
"Marks a field as invalid for assistive technology."
]
],
"mistakes": [
"Listening for the button's click instead of the form's submit.",
"Forgetting preventDefault, so the page reloads and your code's work vanishes.",
"Relying only on browser validation for security."
],
"recap": [
"Handle submit; call preventDefault.",
"FormData plus Object.fromEntries reads every named field.",
"Show specific, fixable messages beside fields.",
"Validate again on the server."
],
"qs": [
{
"q": "Which event should you handle to process a form, including when Enter is pressed?",
"w": "submit covers buttons and the Enter key.",
"o": [
"submit",
"click",
"change"
],
"a": 0
},
{
"q": "What does this print?",
"w": "fromEntries turns [key, value] pairs into an object.",
"p": 1,
"c": "const pairs = [[\"email\", \"a@b.co\"], [\"plan\", \"pro\"]];\nconsole.log(Object.fromEntries(pairs).plan);",
"a": "pro"
},
{
"q": "What does this print?",
"w": "There's no dot after the @.",
"p": 1,
"c": "console.log(/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(\"ada@example\"));",
"a": "false"
},
{
"q": "What type are values read from FormData?",
"w": "Convert them yourself.",
"o": [
"strings",
"whatever the input type is",
"numbers for number inputs"
],
"a": 0
},
{
"q": "Why must the server validate input again?",
"w": "Client-side checks are for user experience only.",
"o": [
"Anything in the browser can be bypassed",
"Browsers don't support validation",
"To make forms faster"
],
"a": 0
},
{
"q": "Which method stops a submitted form from reloading the page?",
"w": "Then handle the data yourself.",
"a": [
"preventDefault",
"event.preventDefault()",
"preventDefault()"
]
}
]
},
{
"t": "Saving data in the browser",
"m": 12,
"b": "<p>Data in JavaScript variables disappears when the page reloads. Browsers offer storage that survives:</p>\n<ul><li><code>localStorage</code>: key–value storage that persists until cleared, per website. About 5 MB.</li><li><code>sessionStorage</code>: the same API, but cleared when the tab closes.</li><li><strong>IndexedDB</strong>: a real database in the browser for large or structured data (used through libraries like <code>idb</code>).</li><li><strong>Cookies</strong>: small values sent to the server with every request, mostly used for login sessions.</li></ul>\n<p>The storage API is simple, but it only stores <strong>strings</strong>:</p>\n<pre><code>localStorage.setItem(\"theme\", \"dark\");\nlocalStorage.getItem(\"theme\");      // \"dark\" (or null if missing)\nlocalStorage.removeItem(\"theme\");\n// objects: convert with JSON\nlocalStorage.setItem(\"prefs\", JSON.stringify({ size: 16 }));\nconst prefs = JSON.parse(localStorage.getItem(\"prefs\") ?? \"{}\");</code></pre>\n<p>Wrap reading in <code>try...catch</code>: stored data might be corrupted, from an older version of your app, or blocked by privacy settings. This very app stores your progress in <code>localStorage</code>.</p>",
"exPage": "<p>Visits: <strong id=\"visits\">?</strong></p>",
"ex": "const visits = Number(localStorage.getItem(\"visits\") ?? 0) + 1;\nlocalStorage.setItem(\"visits\", visits);\ndocument.querySelector(\"#visits\").textContent = visits;\nlocalStorage.setItem(\"prefs\", JSON.stringify({ theme: \"dark\", size: 16 }));\nconst prefs = JSON.parse(localStorage.getItem(\"prefs\"));\nconsole.log(prefs.theme, typeof localStorage.getItem(\"visits\"));\nconsole.log(localStorage.getItem(\"nothing-here\"));",
"page": "<label><input type=\"checkbox\" id=\"dark\"> Dark mode</label>",
"task": "<p>Write <code>loadPrefs()</code> and <code>savePrefs(prefs)</code> using <code>localStorage</code> under the key <code>\"prefs\"</code>. <code>loadPrefs</code> returns the saved object, or <code>{ dark: false }</code> if nothing is saved <strong>or the saved text is invalid</strong>. Then make the checkbox save <code>{ dark: checked }</code> whenever it changes.</p>",
"st": "function loadPrefs() {\n}\nfunction savePrefs(prefs) {\n}\nconst box = document.querySelector(\"#dark\");\nbox.checked = loadPrefs().dark;",
"ck": "assert(typeof loadPrefs === \"function\" && typeof savePrefs === \"function\", \"Define loadPrefs and savePrefs.\");\nlocalStorage.removeItem(\"prefs\");\nassert(loadPrefs().dark === false, \"With nothing saved, loadPrefs() should return { dark: false }.\");\nsavePrefs({ dark: true });\nassert(typeof localStorage.getItem(\"prefs\") === \"string\" && loadPrefs().dark === true, \"savePrefs should store JSON that loadPrefs reads back.\");\nlocalStorage.setItem(\"prefs\", \"{broken\");\nassert(loadPrefs().dark === false, \"Invalid saved text should fall back to { dark: false }.\");\nconst box2 = document.querySelector(\"#dark\"); box2.checked = true; box2.dispatchEvent(new Event(\"change\", { bubbles: true }));\nassert(loadPrefs().dark === true, \"Changing the checkbox should save { dark: true }.\");",
"h": "loadPrefs: try { return JSON.parse(localStorage.getItem(\"prefs\")) ?? { dark: false }; } catch { return { dark: false }; }",
"s": "function loadPrefs() {\n  try {\n    return JSON.parse(localStorage.getItem(\"prefs\")) ?? { dark: false };\n  } catch {\n    return { dark: false };\n  }\n}\nfunction savePrefs(prefs) {\n  localStorage.setItem(\"prefs\", JSON.stringify(prefs));\n}\nconst box = document.querySelector(\"#dark\");\nbox.checked = loadPrefs().dark;\nbox.addEventListener(\"change\", () => savePrefs({ dark: box.checked }));",
"deeper": "<p><code>localStorage</code> is synchronous: every read and write blocks the main thread. Fine for small settings; for large data use IndexedDB, which is asynchronous. Safari may delete script-written storage for sites you haven't visited in 7 days unless the site is installed to the Home Screen, which is one reason this app syncs to an account.</p>\n<p>Storage is per <strong>origin</strong> (protocol + domain + port), so one site can't read another's. But any script running on your page can read it, so never store secrets like passwords or authentication tokens in <code>localStorage</code>: an XSS bug would expose them. Use <code>HttpOnly</code> cookies for session tokens.</p>\n<p>The <code>storage</code> event fires in <em>other</em> tabs of the same site when storage changes, letting tabs stay in sync.</p>",
"terms": [
[
"localStorage",
"Persistent string key–value storage per site."
],
[
"sessionStorage",
"Like localStorage, but cleared when the tab closes."
],
[
"IndexedDB",
"An asynchronous database in the browser for larger data."
],
[
"origin",
"Protocol + domain + port; storage is isolated per origin."
],
[
"serialization",
"Converting objects to strings (JSON) to store them."
]
],
"mistakes": [
"Storing objects without JSON.stringify (you get \"[object Object]\").",
"Forgetting getItem returns null for missing keys.",
"Storing passwords or tokens in localStorage."
],
"recap": [
"localStorage persists strings per site; sessionStorage per tab.",
"Use JSON to store objects.",
"Handle null and corrupted data.",
"Never store secrets in localStorage."
],
"qs": [
{
"q": "What does localStorage.getItem return for a key that doesn't exist?",
"w": "Use ?? for a default.",
"o": [
"null",
"undefined",
"\"\""
],
"a": 0
},
{
"q": "What does this print?",
"w": "Storing an object without JSON.stringify saves this useless string.",
"p": 1,
"c": "const fakeStorage = new Map();\nfakeStorage.set(\"prefs\", String({ dark: true }));\nconsole.log(fakeStorage.get(\"prefs\"));",
"a": "[object Object]"
},
{
"q": "Which storage is cleared when the tab closes?",
"w": "sessionStorage lives for the tab's session.",
"o": [
"sessionStorage",
"localStorage",
"IndexedDB"
],
"a": 0
},
{
"q": "Why not store login tokens in localStorage?",
"w": "Use HttpOnly cookies for session tokens.",
"o": [
"Any script on the page, including injected ones, can read it",
"It's too small",
"It's cleared every hour"
],
"a": 0
},
{
"q": "Which browser storage is an asynchronous database for larger data?",
"w": "localStorage is synchronous and small.",
"a": "IndexedDB"
},
{
"q": "What does this print?",
"w": "The default JSON is parsed when nothing is stored.",
"p": 1,
"c": "console.log(JSON.parse(null ?? '{\"dark\":false}').dark);",
"a": "false"
}
]
},
{
"t": "Timers and animation",
"m": 14,
"b": "<p>JavaScript can schedule code to run later:</p>\n<ul><li><code>setTimeout(fn, ms)</code> runs <code>fn</code> once after at least <code>ms</code> milliseconds. Returns an id for <code>clearTimeout(id)</code>.</li><li><code>setInterval(fn, ms)</code> runs repeatedly every <code>ms</code> until <code>clearInterval(id)</code>.</li><li><code>requestAnimationFrame(fn)</code> runs <code>fn</code> right before the browser's next repaint (usually 60 times a second, 120 on ProMotion iPads and MacBooks). Use it for animation.</li></ul>\n<p>Timers are <strong>minimums</strong>, not guarantees: if the page is busy, they run late. Background tabs slow timers down to save battery. For smooth animation, base movement on the elapsed time rather than counting frames:</p>\n<pre><code>function step(now) {\n  const progress = Math.min((now - start) / 1000, 1); // 0 → 1 over 1 second\n  box.style.transform = `translateX(${progress * 200}px)`;\n  if (progress &lt; 1) requestAnimationFrame(step);\n}</code></pre>\n<p>Simple animations are often better done in <strong>CSS</strong> (transitions and keyframes) and triggered by toggling a class: the browser can run them off the main thread. The Web Animations API (<code>el.animate(...)</code>) gives JavaScript control over CSS-quality animation.</p>",
"exPage": "<style>#ball { width: 30px; height: 30px; border-radius: 50%; background: #2d63ad; }</style>\n<div id=\"ball\"></div>\n<p id=\"clock\">--</p>",
"ex": "const ball = document.querySelector(\"#ball\");\nconst start = performance.now();\nfunction step(now) {\n  const t = Math.min((now - start) / 1500, 1);\n  const eased = 1 - (1 - t) ** 3;\n  ball.style.transform = `translateX(${eased * 220}px)`;\n  if (t < 1) requestAnimationFrame(step);\n}\nrequestAnimationFrame(step);\n\nlet seconds = 0;\nconst id = setInterval(() => {\n  seconds++;\n  document.querySelector(\"#clock\").textContent = `${seconds}s`;\n  if (seconds === 5) clearInterval(id);\n}, 1000);\nsetTimeout(() => console.log(\"Half a second later\"), 500);\nconsole.log(\"Timers scheduled\");",
"page": "<p id=\"toast\" hidden>Saved!</p>\n<button id=\"save\">Save</button>",
"task": "<p>When <code>#save</code> is clicked, show <code>#toast</code> (set <code>hidden</code> to false), then hide it again <strong>300 ms</strong> later with <code>setTimeout</code>. If Save is clicked again before it hides, restart the 300 ms (clear the old timer).</p>",
"st": "const toast = document.querySelector(\"#toast\");\nlet timer = null;",
"ck": "const t = document.querySelector(\"#toast\"), b = document.querySelector(\"#save\");\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\nb.click();\nassert(t.hidden === false, \"The toast should appear right after clicking Save.\");\nawait wait(200); b.click(); await wait(200);\nassert(t.hidden === false, \"Clicking again should restart the timer, so it's still visible 400 ms after the first click.\");\nawait wait(200);\nassert(t.hidden === true, \"It should hide 300 ms after the last click.\");\nassert(/clearTimeout/.test(src), \"Use clearTimeout to restart the timer.\");",
"h": "b.addEventListener(\"click\", () => { toast.hidden = false; clearTimeout(timer); timer = setTimeout(() => { toast.hidden = true; }, 300); });",
"s": "const toast = document.querySelector(\"#toast\");\nlet timer = null;\ndocument.querySelector(\"#save\").addEventListener(\"click\", () => {\n  toast.hidden = false;\n  clearTimeout(timer);\n  timer = setTimeout(() => {\n    toast.hidden = true;\n  }, 300);\n});",
"deeper": "<p><code>setTimeout(fn, 0)</code> doesn't run immediately: it runs after the current code finishes and other queued work is done. Level 5's event loop lesson explains exactly when.</p>\n<p>Nested timers are clamped to at least 4 ms after five levels, and inactive tabs may run timers only once per second or less. Never rely on timers for precise timekeeping; measure real elapsed time with <code>performance.now()</code> or <code>Date.now()</code>.</p>\n<p>Respect users who prefer less motion: check <code>matchMedia(\"(prefers-reduced-motion: reduce)\").matches</code> and skip or shorten animations. Some people get motion sickness from large movements on screen.</p>",
"terms": [
[
"setTimeout",
"Runs a function once after a delay."
],
[
"setInterval",
"Runs a function repeatedly at an interval."
],
[
"clearTimeout / clearInterval",
"Cancel a scheduled timer by its id."
],
[
"requestAnimationFrame",
"Runs a function before the next repaint; the basis of smooth animation."
],
[
"easing",
"A curve that makes motion speed up or slow down naturally."
],
[
"prefers-reduced-motion",
"A user setting asking for less animation."
]
],
"mistakes": [
"Forgetting to clear intervals, leaving them running forever.",
"Animating with setInterval instead of requestAnimationFrame.",
"Moving by a fixed amount per frame, so animation speed depends on the device."
],
"recap": [
"setTimeout once, setInterval repeatedly; clear them with their ids.",
"Use requestAnimationFrame for animation, based on elapsed time.",
"Prefer CSS transitions for simple effects.",
"Respect prefers-reduced-motion."
],
"qs": [
{
"q": "What does this print?",
"w": "Even a 0 ms timer waits until the current code finishes.",
"c": "setTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"A\");",
"o": [
"A then B (two lines)",
"B then A",
"B only"
],
"a": 0
},
{
"q": "Which function should drive smooth animations?",
"w": "It syncs with the screen's refresh.",
"o": [
"requestAnimationFrame",
"setInterval",
"setTimeout with 16 ms"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Progress based on elapsed time: 750 / 1500.",
"p": 1,
"c": "const start = 1000, now = 1750, duration = 1500;\nconsole.log(Math.min((now - start) / duration, 1));",
"a": "0.5"
},
{
"q": "How do you stop a setInterval?",
"w": "Keep the id it returns.",
"o": [
"clearInterval(id)",
"stopInterval(id)",
"setInterval(null)"
],
"a": 0
},
{
"q": "Which media query detects that a user wants less animation?",
"w": "Check it with matchMedia.",
"a": [
"prefers-reduced-motion",
"(prefers-reduced-motion: reduce)"
]
},
{
"q": "Is setTimeout(fn, 1000) guaranteed to run at exactly 1000 ms?",
"w": "Busy pages and background tabs delay timers.",
"o": [
"Yes",
"No, it's a minimum: it may run later"
],
"a": 1
}
]
},
{
"t": "Drawing with canvas",
"m": 14,
"b": "<p>The <code>&lt;canvas&gt;</code> element is a bitmap you draw on with JavaScript: charts, games, image editing, generative art. Get its 2D drawing context and issue drawing commands:</p>\n<pre><code>const ctx = canvas.getContext(\"2d\");\nctx.fillStyle = \"#2d63ad\";\nctx.fillRect(10, 10, 100, 50);       // x, y, width, height\nctx.beginPath();\nctx.arc(200, 60, 30, 0, Math.PI * 2); // circle: x, y, radius, start, end angle\nctx.fill();\nctx.font = \"16px system-ui\";\nctx.fillText(\"Hello\", 10, 100);</code></pre>\n<ul><li>Coordinates start at the <strong>top-left</strong> (0, 0); y grows downward.</li><li><code>fillStyle</code>/<code>strokeStyle</code> set colours; <code>lineWidth</code> sets line thickness.</li><li>Paths: <code>beginPath</code>, <code>moveTo</code>, <code>lineTo</code>, <code>arc</code>, then <code>stroke()</code> or <code>fill()</code>.</li><li><code>clearRect(0, 0, w, h)</code> erases; animation redraws everything each frame with <code>requestAnimationFrame</code>.</li></ul>\n<p>Unlike the DOM, a canvas doesn't remember shapes: it's just pixels. To make something interactive you track your own data (positions, sizes) and redraw.</p>",
"exPage": "<canvas id=\"c\" width=\"320\" height=\"160\" style=\"border:1px solid #ccc\"></canvas>",
"ex": "const canvas = document.querySelector(\"#c\");\nconst ctx = canvas.getContext(\"2d\");\nctx.fillStyle = \"#e8b931\";\nctx.fillRect(10, 10, 120, 60);\nctx.beginPath();\nctx.arc(220, 60, 40, 0, Math.PI * 2);\nctx.fillStyle = \"#2d63ad\";\nctx.fill();\nctx.beginPath();\nctx.moveTo(10, 140);\nctx.lineTo(310, 100);\nctx.lineWidth = 4;\nctx.strokeStyle = \"#bf3b2c\";\nctx.stroke();\nctx.fillStyle = \"#17191c\";\nctx.font = \"16px system-ui\";\nctx.fillText(\"Canvas!\", 20, 50);\nconsole.log(canvas.width, canvas.height);",
"page": "<canvas id=\"chart\" width=\"300\" height=\"150\" style=\"border:1px solid #ccc\"></canvas>",
"task": "<p>Draw a bar chart of <code>data</code> on <code>#chart</code>: one bar per value, each <code>40</code> px wide with <code>20</code> px gaps, starting at x = 20. A bar's height is the value in pixels, standing on the bottom edge (y = 150), so a value of 100 is a bar from y = 50 to 150. Use <code>fillRect</code>.</p>",
"st": "const data = [100, 60, 130, 40];\nconst canvas = document.querySelector(\"#chart\");\nconst ctx = canvas.getContext(\"2d\");\nctx.fillStyle = \"#2d63ad\";",
"ck": "const c = document.querySelector(\"#chart\").getContext(\"2d\");\nconst filled = (x, y) => c.getImageData(x, y, 1, 1).data[3] > 0;\nassert(filled(40, 140) && filled(40, 55) && !filled(40, 45), \"The first bar (100) should fill x 20–60 from y 50 to 150.\");\nassert(filled(100, 140) && filled(100, 95) && !filled(100, 85), \"The second bar (60) should start at x = 80 and reach y = 90.\");\nassert(filled(160, 25) && !filled(160, 15), \"The third bar (130) should start at x = 140 and reach y = 20.\");\nassert(filled(220, 115) && !filled(220, 105), \"The fourth bar (40) should start at x = 200 and reach y = 110.\");\nassert(!filled(70, 140) && !filled(130, 140), \"Leave 20 px gaps between bars.\");\nassert(/fillRect/.test(src) && /data/.test(src.split(\"ctx.fillStyle\")[1] || \"\"), \"Loop over data and draw each bar with fillRect.\");",
"h": "data.forEach((v, i) => ctx.fillRect(20 + i * 60, 150 - v, 40, v));",
"s": "const data = [100, 60, 130, 40];\nconst canvas = document.querySelector(\"#chart\");\nconst ctx = canvas.getContext(\"2d\");\nctx.fillStyle = \"#2d63ad\";\ndata.forEach((value, i) => {\n  ctx.fillRect(20 + i * 60, 150 - value, 40, value);\n});",
"deeper": "<p>On high-resolution screens (Retina Macs, iPads) a canvas looks blurry unless you size its pixel buffer for the device: set <code>canvas.width = cssWidth * devicePixelRatio</code> and <code>ctx.scale(devicePixelRatio, devicePixelRatio)</code>.</p>\n<p>Canvas content is invisible to screen readers and search engines. For charts, add a text alternative (a summary, or a table) or use SVG, which keeps shapes as accessible, styleable DOM elements. Canvas wins for thousands of moving objects; SVG wins for crisp, interactive diagrams.</p>\n<p>For 3D and heavy graphics, canvas offers WebGL and the newer WebGPU, used through libraries like Three.js. <code>OffscreenCanvas</code> lets a Web Worker draw without blocking the page.</p>",
"terms": [
[
"canvas",
"An HTML element you draw pixels on with JavaScript."
],
[
"context",
"The drawing API object from getContext(\"2d\")."
],
[
"path",
"A shape built with moveTo, lineTo and arc, then filled or stroked."
],
[
"devicePixelRatio",
"How many physical pixels make one CSS pixel on this screen."
],
[
"SVG",
"Vector graphics as DOM elements; an accessible alternative for diagrams."
]
],
"mistakes": [
"Forgetting beginPath, so new shapes connect to old ones.",
"Measuring y from the bottom (canvas y grows downward).",
"Expecting shapes to be clickable elements like in the DOM."
],
"recap": [
"getContext(\"2d\") gives the drawing API.",
"(0, 0) is the top-left; y grows downward.",
"fillRect, arc, paths, fillText draw shapes and text.",
"Canvas is pixels: track your own data and redraw."
],
"qs": [
{
"q": "Where is (0, 0) on a canvas?",
"w": "y grows downward.",
"o": [
"The top-left corner",
"The bottom-left corner",
"The centre"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Bars stand on the bottom edge, so they start at height - value.",
"p": 1,
"c": "const height = 150, value = 100;\nconsole.log(`bar from y=${height - value} to y=${height}`);",
"a": "bar from y=50 to y=150"
},
{
"q": "Which call starts a new shape so it doesn't connect to the previous one?",
"w": "Then moveTo/lineTo/arc and fill or stroke.",
"a": [
"beginPath",
"ctx.beginPath()",
"beginPath()"
]
},
{
"q": "Why is canvas content a problem for screen readers?",
"w": "Provide a text alternative or use SVG.",
"o": [
"It's just pixels with no text or structure",
"Canvas is always hidden",
"Screen readers block canvas"
],
"a": 0
},
{
"q": "What makes a canvas look sharp on a Retina display?",
"w": "Match the buffer to physical pixels.",
"o": [
"Scaling its pixel buffer by devicePixelRatio",
"Using larger fonts",
"Setting CSS width to 200%"
],
"a": 0
},
{
"q": "Which method draws a filled rectangle?",
"w": "fillRect(x, y, width, height).",
"a": [
"fillRect",
"ctx.fillRect",
"fillRect()"
]
}
]
},
{
"t": "Accessibility in JavaScript",
"m": 16,
"b": "<p><strong>Accessibility</strong> (a11y) means everyone can use your site, including people using screen readers, keyboards, switch controls or voice. About one in four adults has a disability, and accessible sites are better for everyone (and legally required for many organisations).</p>\n<p>JavaScript-heavy interfaces break accessibility easily. The essentials:</p>\n<ul><li><strong>Use real elements.</strong> A <code>&lt;button&gt;</code> is focusable, works with Enter and Space, and is announced as a button. A <code>&lt;div onclick&gt;</code> is none of those.</li><li><strong>Everything works by keyboard.</strong> Tab moves focus; Enter/Space activate; Escape closes things. Never remove focus outlines without replacing them.</li><li><strong>Announce state with ARIA</strong> when HTML can't: <code>aria-expanded=\"true\"</code> on a toggle button, <code>aria-pressed</code>, <code>aria-selected</code>, <code>aria-live=\"polite\"</code> regions for messages that appear.</li><li><strong>Manage focus.</strong> When a dialog opens, move focus into it; when it closes, return focus to what opened it (<code>el.focus()</code>).</li><li><strong>Label things.</strong> Inputs need labels; icon-only buttons need <code>aria-label</code>.</li></ul>\n<p>The first rule of ARIA: don't use ARIA if a native element does the job. ARIA changes what's announced, not how things behave.</p>",
"exPage": "<button id=\"toggle\" aria-expanded=\"false\" aria-controls=\"panel\">Show details</button>\n<div id=\"panel\" hidden>Here are the details.</div>\n<div id=\"live\" aria-live=\"polite\"></div>",
"ex": "const btn = document.querySelector(\"#toggle\");\nconst panel = document.querySelector(\"#panel\");\nbtn.addEventListener(\"click\", () => {\n  const open = btn.getAttribute(\"aria-expanded\") === \"true\";\n  btn.setAttribute(\"aria-expanded\", String(!open));\n  panel.hidden = open;\n  document.querySelector(\"#live\").textContent = open ? \"Details hidden\" : \"Details shown\";\n});\nbtn.click();\nconsole.log(btn.getAttribute(\"aria-expanded\"), panel.hidden, document.querySelector(\"#live\").textContent);",
"page": "<button id=\"menu-btn\" aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>\n<ul id=\"menu\" hidden>\n  <li><a href=\"#a\">Profile</a></li>\n  <li><a href=\"#b\">Settings</a></li>\n</ul>",
"task": "<p>Make an accessible menu button. Clicking <code>#menu-btn</code> toggles the menu's <code>hidden</code> and keeps <code>aria-expanded</code> in sync (<code>\"true\"</code>/<code>\"false\"</code>). When opening, move focus to the first link. Pressing <code>Escape</code> while focus is inside the menu closes it and returns focus to the button.</p>",
"st": "const btn = document.querySelector(\"#menu-btn\");\nconst menu = document.querySelector(\"#menu\");",
"ck": "const b = document.querySelector(\"#menu-btn\"), m = document.querySelector(\"#menu\"), first = m.querySelector(\"a\");\nb.click();\nassert(m.hidden === false && b.getAttribute(\"aria-expanded\") === \"true\", \"Clicking should show the menu and set aria-expanded=\\\"true\\\".\");\nassert(document.activeElement === first, \"Opening should move focus to the first link.\");\nfirst.dispatchEvent(new KeyboardEvent(\"keydown\", { key: \"Escape\", bubbles: true }));\nassert(m.hidden === true && b.getAttribute(\"aria-expanded\") === \"false\", \"Escape should close the menu and set aria-expanded=\\\"false\\\".\");\nassert(document.activeElement === b, \"Escape should return focus to the menu button.\");\nb.click(); b.click();\nassert(m.hidden === true && b.getAttribute(\"aria-expanded\") === \"false\", \"Clicking twice should open then close it.\");",
"h": "btn click: const open = btn.getAttribute(\"aria-expanded\") === \"true\"; set it to String(!open); menu.hidden = open; if (!open) menu.querySelector(\"a\").focus(); menu keydown: if (e.key === \"Escape\") { close; btn.focus(); }",
"s": "const btn = document.querySelector(\"#menu-btn\");\nconst menu = document.querySelector(\"#menu\");\nfunction setOpen(open) {\n  btn.setAttribute(\"aria-expanded\", String(open));\n  menu.hidden = !open;\n}\nbtn.addEventListener(\"click\", () => {\n  const open = btn.getAttribute(\"aria-expanded\") !== \"true\";\n  setOpen(open);\n  if (open) menu.querySelector(\"a\").focus();\n});\nmenu.addEventListener(\"keydown\", (event) => {\n  if (event.key === \"Escape\") {\n    setOpen(false);\n    btn.focus();\n  }\n});",
"deeper": "<p>The Web Content Accessibility Guidelines (<strong>WCAG</strong> 2.2) are the standard. Level AA is the common legal target: sufficient colour contrast (4.5:1 for normal text), keyboard access, visible focus, text alternatives, no content that relies only on colour, and enough time to read and act.</p>\n<p>Test with real tools: VoiceOver is built into your Mac and iPad (<code>⌘ F5</code> on Mac; Settings → Accessibility on iPad). Navigate your page with only the keyboard. Browser extensions like axe DevTools catch many issues automatically, though not all.</p>\n<p>The native <code>&lt;dialog&gt;</code> element with <code>showModal()</code> handles focus trapping, Escape-to-close and the backdrop for you, a good example of choosing a native element over a hand-built one.</p>",
"terms": [
[
"accessibility (a11y)",
"Making sites usable by everyone, including people with disabilities."
],
[
"ARIA",
"Attributes that describe roles and states to assistive technology."
],
[
"aria-expanded",
"Announces whether a toggle's controlled content is open."
],
[
"aria-live",
"Makes a region's changes announced by screen readers."
],
[
"focus management",
"Moving keyboard focus deliberately as the interface changes."
],
[
"WCAG",
"Web Content Accessibility Guidelines, the accessibility standard."
]
],
"mistakes": [
"Clickable divs instead of buttons.",
"Removing focus outlines (outline: none) with no replacement.",
"Opening a menu or dialog without moving focus into it."
],
"recap": [
"Use native elements first.",
"Everything must work by keyboard.",
"Keep ARIA state attributes in sync with the UI.",
"Move focus into new content; return it when closing."
],
"qs": [
{
"q": "Why use <button> instead of a clickable <div>?",
"w": "Native elements bring accessibility for free.",
"o": [
"Buttons are focusable, keyboard-operable and announced correctly",
"Divs can't have click listeners",
"Buttons look better"
],
"a": 0
},
{
"q": "Which attribute tells screen readers whether a menu button's menu is open?",
"w": "\"true\" or \"false\".",
"a": "aria-expanded"
},
{
"q": "What's the first rule of ARIA?",
"w": "ARIA changes announcements, not behaviour.",
"o": [
"Don't use ARIA if a native HTML element can do the job",
"Add ARIA to every element",
"ARIA replaces HTML"
],
"a": 0
},
{
"q": "Which key should close menus and dialogs?",
"w": "Users expect Escape to dismiss.",
"a": [
"Escape",
"Esc"
]
},
{
"q": "What does this print?",
"w": "ARIA attributes are strings, so convert booleans with String().",
"p": 1,
"c": "const expanded = \"false\";\nconst next = String(expanded !== \"true\");\nconsole.log(next, typeof next);",
"a": "true string"
},
{
"q": "Which screen reader is built into your Mac and iPad?",
"w": "⌘ F5 toggles it on a Mac.",
"a": "VoiceOver"
}
]
},
{
"t": "Performance: debounce, throttle and reflow",
"m": 16,
"b": "<p>Some events fire very often: <code>input</code> on every keystroke, <code>scroll</code> and <code>pointermove</code> dozens of times a second. Running expensive work (searching, saving, network calls) on every one wastes effort and makes pages janky. Two classic patterns:</p>\n<ul><li><strong>Debounce</strong>: wait until the events <em>stop</em> for a moment, then run once. Perfect for search-as-you-type and autosave.</li><li><strong>Throttle</strong>: run at most once every N milliseconds while events keep coming. Good for scroll position and resizing.</li></ul>\n<pre><code>function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\ninput.addEventListener(\"input\", debounce(search, 300));</code></pre>\n<p>Rendering performance matters too. Reading layout (<code>offsetHeight</code>, <code>getBoundingClientRect</code>) right after writing styles forces a <strong>reflow</strong>. In a loop that alternates reads and writes, that's \"layout thrashing\". Batch all reads first, then all writes. Animate <code>transform</code> and <code>opacity</code>, which the GPU can handle without reflowing layout.</p>",
"exPage": "<input id=\"q\" placeholder=\"Search...\">\n<p id=\"results\"></p>",
"ex": "function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\nlet searches = 0;\nconst search = (text) => {\n  searches++;\n  document.querySelector(\"#results\").textContent = `Searched \"${text}\" (search #${searches})`;\n};\nconst input = document.querySelector(\"#q\");\ninput.addEventListener(\"input\", debounce((e) => search(e.target.value), 300));\nfor (const text of [\"j\", \"ja\", \"jav\", \"java\"]) {\n  input.value = text;\n  input.dispatchEvent(new Event(\"input\"));\n}\nsetTimeout(() => console.log(\"searches run:\", searches), 400);",
"page": "<p id=\"pos\">0</p>",
"task": "<p>Write <code>throttle(fn, ms)</code>: the first call runs <code>fn</code> immediately; further calls are ignored until <code>ms</code> milliseconds have passed since the last run. Pass through the arguments. Use <code>Date.now()</code> to track time.</p>",
"st": "function throttle(fn, ms) {\n}",
"ck": "assert(typeof throttle === \"function\", \"Keep the function name throttle.\");\nconst calls = [];\nconst t = throttle((x) => calls.push(x), 100);\nt(1); t(2); t(3);\nassert(calls.join() === \"1\", \"The first call runs immediately; calls within 100 ms are ignored.\");\nawait new Promise((r) => setTimeout(r, 120));\nt(4); t(5);\nassert(calls.join() === \"1,4\", \"After 100 ms, the next call runs again.\");\nawait new Promise((r) => setTimeout(r, 120));\nt(6);\nassert(calls.join() === \"1,4,6\", \"Arguments should be passed through.\");",
"h": "let last = -Infinity; return (...args) => { const now = Date.now(); if (now - last >= ms) { last = now; fn(...args); } };",
"s": "function throttle(fn, ms) {\n  let last = -Infinity;\n  return (...args) => {\n    const now = Date.now();\n    if (now - last >= ms) {\n      last = now;\n      fn(...args);\n    }\n  };\n}",
"deeper": "<p>Real-world versions add options: debounce with a \"leading\" call (run immediately, then ignore), throttle with a \"trailing\" call (make sure the final value is handled). Lodash's <code>debounce</code> and <code>throttle</code> are battle-tested if you need them.</p>\n<p>Google's <strong>Core Web Vitals</strong> measure real-user performance: Largest Contentful Paint (loading), Interaction to Next Paint (responsiveness: how quickly the page reacts to taps) and Cumulative Layout Shift (visual stability). They affect search rankings. Chrome DevTools' Performance panel and Lighthouse show where time goes.</p>\n<p>The biggest performance wins are usually shipping less JavaScript, loading images efficiently (sizes, lazy loading), and avoiding long tasks (over 50 ms) on the main thread, rather than micro-optimising code.</p>",
"terms": [
[
"debounce",
"Run once after events stop for a set time."
],
[
"throttle",
"Run at most once per time window."
],
[
"reflow",
"The browser recalculating layout."
],
[
"layout thrashing",
"Alternating layout reads and writes, forcing repeated reflows."
],
[
"Core Web Vitals",
"Google's metrics for loading, responsiveness and visual stability."
]
],
"mistakes": [
"Running a network search on every keystroke.",
"Reading offsetHeight inside a loop that also changes styles.",
"Animating width, height or top instead of transform."
],
"recap": [
"Debounce for \"after they stop\"; throttle for \"at most every N ms\".",
"Batch DOM reads, then writes.",
"Animate transform and opacity.",
"Measure with DevTools before optimizing."
],
"qs": [
{
"q": "Which pattern suits search-as-you-type?",
"w": "Search once the user pauses.",
"o": [
"debounce",
"throttle"
],
"a": 0
},
{
"q": "Which pattern suits updating a progress bar while scrolling?",
"w": "Regular updates while events continue.",
"o": [
"throttle",
"debounce"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Runs at 0, 100 and 210.",
"p": 1,
"c": "let runs = 0, last = -Infinity;\nconst throttled = (now) => { if (now - last >= 100) { last = now; runs++; } };\nfor (const t of [0, 30, 60, 100, 130, 210]) throttled(t);\nconsole.log(runs);",
"a": "3"
},
{
"q": "Which CSS properties are cheapest to animate?",
"w": "They don't trigger layout.",
"o": [
"transform and opacity",
"width and height",
"top and left"
],
"a": 0
},
{
"q": "What's alternating layout reads and style writes in a loop called?",
"w": "Batch reads, then writes.",
"a": "layout thrashing"
},
{
"q": "Which Core Web Vital measures how quickly a page responds to taps and clicks?",
"w": "INP replaced First Input Delay in 2024.",
"o": [
"Interaction to Next Paint (INP)",
"Largest Contentful Paint (LCP)",
"Cumulative Layout Shift (CLS)"
],
"a": 0
}
]
},
{
"t": "Security in the browser: XSS",
"m": 14,
"b": "<p><strong>Cross-site scripting (XSS)</strong> is one of the most common web vulnerabilities. It happens when text from a user (or a URL, or an API) is inserted into the page as HTML, and that text contains code:</p>\n<pre><code>// A comment from a user:\nconst comment = '&lt;img src=x onerror=\"steal(document.cookie)\"&gt;';\nlist.innerHTML += `&lt;li&gt;${comment}&lt;/li&gt;`; // runs the attacker's code!</code></pre>\n<p>The attacker's script runs with your page's full power: it can read what's on screen, act as the logged-in user, or send their data elsewhere.</p>\n<p>Defences:</p>\n<ul><li><strong>Use <code>textContent</code></strong> (or <code>createElement</code> + <code>textContent</code>) for any data. Text is never treated as HTML.</li><li>If you must build HTML from data, <strong>escape</strong> it first (as in the tagged templates lesson), or sanitize it with a library like DOMPurify.</li><li>Don't put untrusted data into <code>href</code> or <code>src</code> without checking it's <code>http(s):</code> (a <code>javascript:</code> URL runs code).</li><li>Never use <code>eval</code> or <code>new Function</code> on untrusted strings.</li><li>A <strong>Content Security Policy</strong> header tells the browser which scripts are allowed, limiting damage if a bug slips through.</li></ul>",
"exPage": "<ul id=\"comments\"></ul>",
"ex": "const comments = [\"Great post!\", '<img src=x onerror=\"console.log(\\'XSS ran!\\')\">'];\nconst list = document.querySelector(\"#comments\");\nfor (const text of comments) {\n  const li = document.createElement(\"li\");\n  li.textContent = text;\n  list.append(li);\n}\nconsole.log(list.querySelectorAll(\"img\").length, \"images created\");\nconsole.log(list.lastElementChild.textContent.slice(0, 20));",
"page": "<ul id=\"feed\"></ul>",
"task": "<p>This <code>renderPosts</code> uses <code>innerHTML</code> and is vulnerable. Rewrite it so posts show safely: each <code>&lt;li&gt;</code> contains a <code>&lt;strong&gt;</code> with the author and the text after it, built with <code>createElement</code> and <code>textContent</code> (no <code>innerHTML</code>). Malicious posts must appear as harmless text.</p>",
"st": "function renderPosts(posts) {\n  const feed = document.querySelector(\"#feed\");\n  feed.innerHTML = posts.map((p) => `<li><strong>${p.author}</strong> ${p.text}</li>`).join(\"\");\n}\nrenderPosts([\n  { author: \"Ada\", text: \"Hello!\" },\n  { author: \"<b>Eve</b>\", text: '<img src=x onerror=\"alert(1)\">' },\n]);",
"ck": "const feed = document.querySelector(\"#feed\");\nassert(typeof renderPosts === \"function\", \"Keep the function name renderPosts.\");\nassert(!/innerHTML/.test(src), \"Don't use innerHTML.\");\nassert(feed.querySelectorAll(\"li\").length === 2, \"There should be two li elements.\");\nassert(feed.querySelectorAll(\"img, b\").length === 0, \"No HTML from the posts should become real elements.\");\nconst li2 = feed.querySelectorAll(\"li\")[1];\nassert(li2.querySelector(\"strong\") && li2.querySelector(\"strong\").textContent === \"<b>Eve</b>\", \"The author should appear as plain text inside <strong>.\");\nassert(li2.textContent.includes('<img src=x onerror=\"alert(1)\">'), \"The post text should appear exactly as typed, as text.\");\nrenderPosts([{ author: \"Bo\", text: \"One\" }]);\nassert(feed.querySelectorAll(\"li\").length === 1, \"Re-rendering should replace the posts.\");",
"h": "const items = posts.map((p) => { const li = document.createElement(\"li\"); const s = document.createElement(\"strong\"); s.textContent = p.author; li.append(s, \" \" + p.text); return li; }); feed.replaceChildren(...items);",
"s": "function renderPosts(posts) {\n  const feed = document.querySelector(\"#feed\");\n  const items = posts.map((p) => {\n    const li = document.createElement(\"li\");\n    const author = document.createElement(\"strong\");\n    author.textContent = p.author;\n    li.append(author, ` ${p.text}`);\n    return li;\n  });\n  feed.replaceChildren(...items);\n}\nrenderPosts([\n  { author: \"Ada\", text: \"Hello!\" },\n  { author: \"<b>Eve</b>\", text: '<img src=x onerror=\"alert(1)\">' },\n]);",
"deeper": "<p>XSS comes in three flavours: <em>stored</em> (malicious content saved in your database and shown to others, the worst kind), <em>reflected</em> (in a URL that a victim is tricked into opening) and <em>DOM-based</em> (your own JavaScript moving untrusted data into a dangerous place, as in the task). Frameworks like React escape text by default, which eliminated huge numbers of XSS bugs; their escape hatches (<code>dangerouslySetInnerHTML</code>) are named to scare you.</p>\n<p>The <strong>Trusted Types</strong> API (Chrome) can enforce that only sanitized values ever reach <code>innerHTML</code> and similar \"sinks\", turning XSS into a type error.</p>\n<p>The OWASP Top 10 lists the most critical web risks: injection (including XSS), broken access control, security misconfiguration and more. Security is part of every lesson from here on, not a separate topic.</p>",
"terms": [
[
"XSS",
"Cross-site scripting: attacker code running in your page via injected HTML."
],
[
"escaping",
"Converting special characters so they display as text."
],
[
"sanitizing",
"Removing dangerous parts of HTML while keeping safe ones."
],
[
"Content Security Policy",
"A header restricting which scripts and resources a page may load."
],
[
"sink",
"A dangerous API where untrusted data becomes code or HTML (innerHTML, eval)."
]
],
"mistakes": [
"Putting user text into innerHTML.",
"Trusting data from your own API (it may contain user input).",
"Allowing javascript: URLs in links built from data."
],
"recap": [
"Untrusted text + innerHTML = XSS.",
"Use textContent and createElement for data.",
"Escape or sanitize when HTML is unavoidable.",
"Add a Content Security Policy as a safety net."
],
"qs": [
{
"q": "What does XSS stand for?",
"w": "Injected scripts running in your page.",
"a": [
"cross-site scripting",
"cross site scripting"
]
},
{
"q": "Which is safe for showing a user's comment?",
"w": "textContent never parses HTML.",
"o": [
"el.textContent = comment",
"el.innerHTML = comment",
"el.outerHTML = comment"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Escaped text displays literally instead of becoming tags.",
"p": 1,
"c": "const esc = (s) => s.replaceAll(\"&\", \"&amp;\").replaceAll(\"<\", \"&lt;\").replaceAll(\">\", \"&gt;\");\nconsole.log(esc(\"<b>hi</b> & bye\"));",
"a": "&lt;b&gt;hi&lt;/b&gt; &amp; bye"
},
{
"q": "Why is a link href built from user data dangerous?",
"w": "Check the protocol is http or https.",
"o": [
"A javascript: URL runs code when clicked",
"Links can't contain user data",
"It slows the page down"
],
"a": 0
},
{
"q": "Which kind of XSS saves malicious content in your database?",
"w": "It attacks everyone who views it.",
"o": [
"stored",
"reflected",
"DOM-based"
],
"a": 0
},
{
"q": "Which HTTP header restricts which scripts a page may run?",
"w": "A safety net if an XSS bug slips through.",
"a": [
"Content-Security-Policy",
"Content Security Policy",
"CSP"
]
}
]
},
{
"t": "State and rendering",
"m": 16,
"b": "<p>As interfaces grow, updating the DOM piece by piece (<em>this</em> click changes <em>that</em> label and <em>this</em> counter) becomes a tangle where the page and your data drift out of sync. The fix that every modern framework uses:</p>\n<ol><li>Keep all the data that drives the page in one place: the <strong>state</strong>.</li><li>Write a <strong>render</strong> function that builds the page from the state.</li><li>Event handlers only <strong>update the state</strong>, then call render.</li></ol>\n<pre><code>const state = { items: [], filter: \"all\" };\nfunction render() { /* build the list from state */ }\nfunction addItem(text) {\n  state.items.push({ id: Date.now(), text, done: false });\n  render();\n}</code></pre>\n<p>Now the page is always a function of the state: <strong>UI = f(state)</strong>. You never ask \"is the label up to date?\"; render makes it so. Debugging gets easier too: log the state and you know exactly what the page should show.</p>\n<p>This is the core idea behind React, Vue, Svelte and SwiftUI. Frameworks add efficient updates (changing only what differs) and component structure, but the mental model is what you'll build here.</p>",
"exPage": "<p>Clicks: <span id=\"count\"></span> <button id=\"add\">+1</button> <button id=\"reset\">Reset</button></p>\n<p id=\"msg\"></p>",
"ex": "const state = { count: 0 };\nfunction render() {\n  document.querySelector(\"#count\").textContent = state.count;\n  document.querySelector(\"#msg\").textContent = state.count >= 5 ? \"High five!\" : \"\";\n  document.querySelector(\"#reset\").disabled = state.count === 0;\n}\ndocument.querySelector(\"#add\").addEventListener(\"click\", () => {\n  state.count++;\n  render();\n});\ndocument.querySelector(\"#reset\").addEventListener(\"click\", () => {\n  state.count = 0;\n  render();\n});\nrender();\nconsole.log(\"Rendered from state:\", state);",
"page": "<input id=\"new\" placeholder=\"New task\"> <button id=\"add\">Add</button>\n<p><button data-filter=\"all\">All</button> <button data-filter=\"open\">Open</button> <button data-filter=\"done\">Done</button></p>\n<ul id=\"list\"></ul>\n<p id=\"left\"></p>",
"task": "<p>Finish the state-driven list. <code>render()</code> must show the tasks matching <code>state.filter</code> as <code>&lt;li&gt;</code>s (text = the task's <code>text</code>, class <code>done</code> when done), and set <code>#left</code> to <code>2 left</code> (the number not done, in all tasks). Clicking a task's <code>li</code> toggles its <code>done</code>; clicking a filter button sets the filter. Handlers must only change <code>state</code> and call <code>render()</code>.</p>",
"st": "const state = {\n  tasks: [\n    { id: 1, text: \"Stretch\", done: true },\n    { id: 2, text: \"Read\", done: false },\n    { id: 3, text: \"Code\", done: false },\n  ],\n  filter: \"all\",\n};\nfunction render() {\n}\nrender();",
"ck": "const list = document.querySelector(\"#list\"), left = document.querySelector(\"#left\");\nassert(list.children.length === 3 && left.textContent === \"2 left\", \"Initially: 3 tasks shown, and #left says 2 left.\");\nassert(list.children[0].classList.contains(\"done\") && !list.children[1].classList.contains(\"done\"), \"Done tasks need the class done.\");\ndocument.querySelector('[data-filter=\"open\"]').click();\nassert(list.children.length === 2 && list.children[0].textContent === \"Read\", \"The Open filter should show Read and Code.\");\nlist.children[0].click();\nassert(left.textContent === \"1 left\", \"Clicking Read marks it done: 1 left.\");\nassert(list.children.length === 1 && list.children[0].textContent === \"Code\", \"With the Open filter, Read disappears after it's done.\");\ndocument.querySelector('[data-filter=\"done\"]').click();\nassert([...list.children].map((li) => li.textContent).join() === \"Stretch,Read\", \"The Done filter shows Stretch and Read.\");\ndocument.querySelector(\"#new\").value = \"Sleep\"; document.querySelector(\"#add\").click();\ndocument.querySelector('[data-filter=\"all\"]').click();\nassert(list.children.length === 4 && list.children[3].textContent === \"Sleep\" && left.textContent === \"2 left\", \"Add should append a new open task: 4 tasks, 2 left.\");",
"h": "Use event delegation on #list: find the li with closest, look up its task by data-id, flip done, render(). For filters, one listener on the page checking event.target.dataset.filter.",
"s": "const state = {\n  tasks: [\n    { id: 1, text: \"Stretch\", done: true },\n    { id: 2, text: \"Read\", done: false },\n    { id: 3, text: \"Code\", done: false },\n  ],\n  filter: \"all\",\n};\nfunction visibleTasks() {\n  if (state.filter === \"open\") return state.tasks.filter((t) => !t.done);\n  if (state.filter === \"done\") return state.tasks.filter((t) => t.done);\n  return state.tasks;\n}\nfunction render() {\n  const items = visibleTasks().map((t) => {\n    const li = document.createElement(\"li\");\n    li.textContent = t.text;\n    li.dataset.id = t.id;\n    li.classList.toggle(\"done\", t.done);\n    return li;\n  });\n  document.querySelector(\"#list\").replaceChildren(...items);\n  document.querySelector(\"#left\").textContent = `${state.tasks.filter((t) => !t.done).length} left`;\n}\ndocument.querySelector(\"#list\").addEventListener(\"click\", (event) => {\n  const li = event.target.closest(\"li\");\n  if (!li) return;\n  const task = state.tasks.find((t) => t.id === Number(li.dataset.id));\n  task.done = !task.done;\n  render();\n});\ndocument.addEventListener(\"click\", (event) => {\n  const filter = event.target.dataset && event.target.dataset.filter;\n  if (!filter) return;\n  state.filter = filter;\n  render();\n});\ndocument.querySelector(\"#add\").addEventListener(\"click\", () => {\n  const input = document.querySelector(\"#new\");\n  const text = input.value.trim();\n  if (!text) return;\n  state.tasks.push({ id: Date.now(), text, done: false });\n  input.value = \"\";\n  render();\n});\nrender();",
"deeper": "<p>Some values are <strong>derived</strong> from state (\"2 left\", the visible tasks). Compute them during render rather than storing them, so they can never disagree with the data. Store the minimum; derive the rest.</p>\n<p>Re-rendering everything replaces DOM elements, which loses things like focus and scroll position inside them. Frameworks solve this with <em>reconciliation</em>: comparing the new output with the old and patching only differences, keyed by stable IDs. That's why React asks for a <code>key</code> on list items.</p>\n<p>A state container with a single <code>dispatch(action)</code> function that computes the next state (the \"reducer\" pattern from Redux and React's <code>useReducer</code>) makes every change explicit and loggable, which enables undo, time-travel debugging and syncing state between devices.</p>",
"terms": [
[
"state",
"The data that determines what the page shows."
],
[
"render",
"Building (or updating) the page from the state."
],
[
"derived data",
"Values computed from state rather than stored."
],
[
"UI = f(state)",
"The page is a function of the state."
],
[
"reconciliation",
"Updating only the parts of the DOM that changed."
]
],
"mistakes": [
"Updating some DOM elements directly in handlers, bypassing render.",
"Storing derived values (like counts) that go out of sync.",
"Re-adding event listeners inside render, so they multiply."
],
"recap": [
"One state object drives the page.",
"Handlers change state, then call render.",
"Derive counts and filtered lists during render.",
"Attach listeners once (delegate), outside render."
],
"qs": [
{
"q": "In the state-and-render pattern, what should event handlers do?",
"w": "Render is the only thing that touches the DOM.",
"o": [
"Update the state, then call render",
"Change DOM elements directly",
"Re-add all the event listeners"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Derived values are computed from state, so they're always correct.",
"p": 1,
"c": "const state = { tasks: [{ done: true }, { done: false }, { done: false }] };\nconst left = () => state.tasks.filter((t) => !t.done).length;\nstate.tasks[1].done = true;\nconsole.log(`${left()} left`);",
"a": "1 left"
},
{
"q": "Why compute \"2 left\" during render instead of storing it?",
"w": "Store the minimum; derive the rest.",
"o": [
"It can never disagree with the tasks",
"Storing numbers is slow",
"Render can't read stored values"
],
"a": 0
},
{
"q": "Where should list click listeners go in this pattern?",
"w": "Otherwise they multiply on every render.",
"o": [
"Once, on the list container (delegation), outside render",
"Inside render, on each item",
"In the HTML with onclick"
],
"a": 0
},
{
"q": "Which popular libraries use the UI = f(state) idea?",
"w": "And SwiftUI on Apple platforms.",
"o": [
"React, Vue and Svelte",
"jQuery only",
"None"
],
"a": 0
},
{
"q": "What's comparing new UI output with the old and patching only differences called?",
"w": "Frameworks do it with keyed lists.",
"a": [
"reconciliation",
"diffing"
]
}
]
},
{
"t": "Level project: to-do app",
"m": 35,
"project": true,
"b": "<p>Build a complete, accessible to-do app with everything from Level 4: state and render, delegation, forms, localStorage and safe rendering.</p>\n<ul><li>The form <code>#add-form</code> adds a task from <code>#task-input</code> (trimmed; ignore empty input) and clears the input. Prevent the page reloading.</li><li>Each task is an <code>&lt;li data-id=\"...\"&gt;</code> containing a checkbox (<code>input.toggle</code>, checked when done), the task text in a <code>&lt;span&gt;</code>, and a delete button (<code>button.delete</code> with <code>aria-label=\"Delete Buy milk\"</code>).</li><li>Changing the checkbox toggles <code>done</code>; the delete button removes the task. Use one delegated listener on <code>#list</code> for each event type.</li><li><code>#count</code> shows <code>1 task left</code> or <code>3 tasks left</code> (correct plural).</li><li>Save <code>state.tasks</code> to <code>localStorage</code> key <code>\"todos\"</code> on every change, and load them at start (with a safe fallback to an empty list).</li><li>Text must be rendered safely (no <code>innerHTML</code> with task text).</li></ul>",
"exPage": "<ul id=\"demo\"></ul>",
"ex": "const plural = (n, word) => `${n} ${word}${n === 1 ? \"\" : \"s\"}`;\nconsole.log(plural(1, \"task\"), \"|\", plural(3, \"task\"), \"|\", plural(0, \"task\"));\nconst li = document.createElement(\"li\");\nconst box = document.createElement(\"input\");\nbox.type = \"checkbox\";\nbox.className = \"toggle\";\nconst span = document.createElement(\"span\");\nspan.textContent = \"Buy milk\";\nli.append(box, span);\ndocument.querySelector(\"#demo\").append(li);\nconsole.log(document.querySelector(\"#demo\").innerHTML);",
"page": "<form id=\"add-form\"><input id=\"task-input\" aria-label=\"New task\"><button>Add</button></form>\n<ul id=\"list\"></ul>\n<p id=\"count\"></p>",
"task": "<p>Build the app described above.</p>",
"st": "const state = { tasks: [] };\n\nfunction save() {\n}\n\nfunction load() {\n}\n\nfunction render() {\n}\n\nstate.tasks = load();\nrender();",
"ck": "const form = document.querySelector(\"#add-form\"), input = document.querySelector(\"#task-input\"), list = document.querySelector(\"#list\"), count = document.querySelector(\"#count\");\nconst add = (t) => { input.value = t; form.requestSubmit(); };\nadd(\"Buy milk\"); add(\"  \"); add(\"<b>Bold?</b>\");\nassert(list.children.length === 2, \"Adding \\\"Buy milk\\\", blank input and \\\"<b>Bold?</b>\\\" should give 2 tasks (blank ignored).\");\nassert(input.value === \"\", \"The input should be cleared after adding.\");\nconst li = list.children[0];\nassert(li.dataset.id && li.querySelector(\"input.toggle\") && li.querySelector(\"span\").textContent === \"Buy milk\" && li.querySelector(\"button.delete\"), \"Each li needs data-id, input.toggle, a span with the text, and button.delete.\");\nassert(li.querySelector(\"button.delete\").getAttribute(\"aria-label\") === \"Delete Buy milk\", \"The delete button needs aria-label=\\\"Delete Buy milk\\\".\");\nassert(list.querySelectorAll(\"b\").length === 0 && list.children[1].querySelector(\"span\").textContent === \"<b>Bold?</b>\", \"Task text must be rendered as text, not HTML.\");\nassert(count.textContent === \"2 tasks left\", \"#count should say 2 tasks left.\");\nconst box = li.querySelector(\"input.toggle\"); box.checked = true; box.dispatchEvent(new Event(\"change\", { bubbles: true }));\nassert(count.textContent === \"1 task left\", \"Checking a task should make it 1 task left (singular).\");\nassert(list.children[0].querySelector(\"input.toggle\").checked === true, \"The checkbox should stay checked after re-rendering.\");\nconst saved = JSON.parse(localStorage.getItem(\"todos\") || \"null\");\nassert(Array.isArray(saved) && saved.length === 2 && saved[0].done === true, \"Save state.tasks to localStorage under \\\"todos\\\" after every change.\");\nlist.children[1].querySelector(\"button.delete\").click();\nassert(list.children.length === 1 && count.textContent === \"0 tasks left\", \"Deleting should remove the task: 0 tasks left.\");\nassert(JSON.parse(localStorage.getItem(\"todos\")).length === 1, \"Deleting should also save.\");\nlocalStorage.setItem(\"todos\", JSON.stringify([{ id: 5, text: \"From storage\", done: false }]));\nassert(load().length === 1 && load()[0].text === \"From storage\", \"load() should read the saved tasks.\");\nlocalStorage.setItem(\"todos\", \"{corrupt\");\nassert(Array.isArray(load()) && load().length === 0, \"load() should return [] if the saved data is invalid.\");\nassert(!/innerHTML/.test(src), \"Don't use innerHTML.\");",
"h": "Keep three listeners: submit on the form, change on #list (toggle), click on #list (delete). Each changes state.tasks, then calls save() and render().",
"s": "const state = { tasks: [] };\n\nfunction save() {\n  localStorage.setItem(\"todos\", JSON.stringify(state.tasks));\n}\n\nfunction load() {\n  try {\n    const data = JSON.parse(localStorage.getItem(\"todos\"));\n    return Array.isArray(data) ? data : [];\n  } catch {\n    return [];\n  }\n}\n\nfunction render() {\n  const items = state.tasks.map((t) => {\n    const li = document.createElement(\"li\");\n    li.dataset.id = t.id;\n    const box = document.createElement(\"input\");\n    box.type = \"checkbox\";\n    box.className = \"toggle\";\n    box.checked = t.done;\n    const span = document.createElement(\"span\");\n    span.textContent = t.text;\n    const del = document.createElement(\"button\");\n    del.className = \"delete\";\n    del.textContent = \"×\";\n    del.setAttribute(\"aria-label\", `Delete ${t.text}`);\n    li.append(box, span, del);\n    return li;\n  });\n  document.querySelector(\"#list\").replaceChildren(...items);\n  const left = state.tasks.filter((t) => !t.done).length;\n  document.querySelector(\"#count\").textContent = `${left} task${left === 1 ? \"\" : \"s\"} left`;\n}\n\nfunction update() {\n  save();\n  render();\n}\n\nlet nextId = 1;\ndocument.querySelector(\"#add-form\").addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const input = document.querySelector(\"#task-input\");\n  const text = input.value.trim();\n  if (!text) return;\n  state.tasks.push({ id: Date.now() + nextId++, text, done: false });\n  input.value = \"\";\n  update();\n});\n\nconst list = document.querySelector(\"#list\");\nlist.addEventListener(\"change\", (event) => {\n  if (!event.target.matches(\"input.toggle\")) return;\n  const id = Number(event.target.closest(\"li\").dataset.id);\n  const task = state.tasks.find((t) => t.id === id);\n  task.done = event.target.checked;\n  update();\n});\nlist.addEventListener(\"click\", (event) => {\n  const del = event.target.closest(\"button.delete\");\n  if (!del) return;\n  const id = Number(del.closest(\"li\").dataset.id);\n  state.tasks = state.tasks.filter((t) => t.id !== id);\n  update();\n});\n\nstate.tasks = load();\nrender();",
"deeper": "<p>This is the classic \"TodoMVC\" app, which has been implemented in nearly every front-end framework as a comparison benchmark. Your vanilla version contains every essential idea those frameworks build on.</p>\n<p>IDs from <code>Date.now()</code> can collide if two tasks are created in the same millisecond; production code uses <code>crypto.randomUUID()</code>. Saving the whole list on every change is fine for small lists; at scale you'd save changes incrementally, or sync to a server like this app does.</p>\n<p>Next steps to make it production-quality: editing a task's text (double-click), \"clear completed\", filters (from the previous lesson), drag-to-reorder, and keyboard shortcuts, all following the same state → render pattern.</p>",
"terms": [
[
"TodoMVC",
"A to-do app used to compare front-end frameworks."
],
[
"persistence",
"Keeping data across page reloads."
],
[
"single source of truth",
"One place (state) where data lives; everything else is derived."
],
[
"crypto.randomUUID",
"Generates practically unique IDs."
]
],
"mistakes": [
"Saving before updating state, so the old data is stored.",
"Forgetting to restore checkboxes' checked state when re-rendering.",
"Generating IDs that can collide."
],
"recap": [
"State + render + delegation + persistence = a real app.",
"Every change: update state, save, render.",
"Render text safely; label icon buttons.",
"Load with a safe fallback."
],
"mac": "<p>Make it a real site: create <code>index.html</code>, <code>style.css</code> and <code>app.js</code> in a folder on your Mac, run <code>npx serve</code>, and open it in Safari. Add a filter bar and \"clear completed\". Then deploy it free on Netlify by dragging the folder onto <a href=\"https://app.netlify.com/drop\">app.netlify.com/drop</a>.</p>",
"qs": [
{
"q": "What does this print?",
"w": "Zero takes the plural in English.",
"p": 1,
"c": "const plural = (n) => `${n} task${n === 1 ? \"\" : \"s\"} left`;\nconsole.log(plural(1), \"/\", plural(0));",
"a": "1 task left / 0 tasks left"
},
{
"q": "Which event fires when a checkbox is ticked or unticked?",
"w": "change is the standard for checkboxes.",
"o": [
"change",
"click only",
"input only"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Deleting immutably with filter.",
"p": 1,
"c": "const tasks = [{ id: 1 }, { id: 2 }, { id: 3 }];\nconsole.log(tasks.filter((t) => t.id !== 2).map((t) => t.id).join(\",\"));",
"a": "1,3"
},
{
"q": "Why give the delete button aria-label=\"Delete Buy milk\" instead of relying on its × text?",
"w": "Icon-only buttons need accessible names.",
"o": [
"Screen readers announce a meaningful name",
"It makes the button bigger",
"× isn't allowed in buttons"
],
"a": 0
},
{
"q": "Which function gives practically unique IDs?",
"w": "Safer than Date.now() for IDs.",
"a": [
"crypto.randomUUID",
"crypto.randomUUID()",
"randomUUID"
]
},
{
"q": "In which order should each change happen?",
"w": "Save and render the new state.",
"o": [
"Update state, save, render",
"Render, save, update state",
"Save, render, update state"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "const el = { classList: new Set([\"a\"]) };\nel.classList.add(\"b\"); el.classList.add(\"a\");\nconsole.log(el.classList.size);",
"o": [
"2",
"3",
"1"
],
"a": "2",
"why": "Like classList, a Set ignores duplicates."
},
{
"c": "const order = [];\nsetTimeout(() => { order.push(\"timer\"); console.log(order.join(\",\")); }, 0);\nPromise.resolve().then(() => order.push(\"promise\"));\norder.push(\"sync\");",
"o": [
"sync,promise,timer",
"sync,timer,promise",
"timer,promise,sync"
],
"a": "sync,promise,timer",
"why": "Synchronous code first, then promises (microtasks), then timers."
},
{
"c": "const dataset = {};\nconst name = \"user-id\".replace(/-(\\w)/g, (_, c) => c.toUpperCase());\ndataset[name] = \"7\";\nconsole.log(Object.keys(dataset)[0]);",
"o": [
"userId",
"user-id",
"userid"
],
"a": "userId",
"why": "dataset converts dash-case to camelCase."
},
{
"c": "console.log(JSON.parse(JSON.stringify({ when: new Date(0) })).when);",
"o": [
"1970-01-01T00:00:00.000Z",
"Thu Jan 01 1970",
"{}"
],
"a": "1970-01-01T00:00:00.000Z",
"why": "Dates become ISO strings in JSON and stay strings when parsed."
},
{
"c": "let calls = 0;\nconst debounced = (() => { let t; return () => { clearTimeout(t); t = setTimeout(() => calls++, 50); }; })();\ndebounced(); debounced(); debounced();\nsetTimeout(() => console.log(calls), 100);",
"o": [
"1",
"3",
"0"
],
"a": "1",
"why": "Only the last call survives the debounce."
},
{
"c": "const esc = (s) => s.replaceAll(\"<\", \"&lt;\");\nconsole.log(esc(\"<script>\"));",
"o": [
"&lt;script>",
"<script>",
"&lt;script&gt;"
],
"a": "&lt;script>",
"why": "Only < was replaced here; a full escape does > too."
},
{
"c": "console.log(String(true), typeof String(true));",
"o": [
"true string",
"true boolean"
],
"a": "true string",
"why": "ARIA attribute values are strings."
},
{
"c": "const pairs = [[\"a\", \"1\"], [\"b\", \"2\"]];\nconst o = Object.fromEntries(pairs);\nconsole.log(o.a + o.b);",
"o": [
"12",
"3",
"NaN"
],
"a": "12",
"why": "Form values are strings, so + joins them."
},
{
"c": "const state = { n: 0 };\nconst render = () => `Count: ${state.n}`;\nstate.n += 2;\nconsole.log(render());",
"o": [
"Count: 2",
"Count: 0"
],
"a": "Count: 2",
"why": "Render reads the current state."
},
{
"c": "const ms = 1000 / 120;\nconsole.log(ms.toFixed(1));",
"o": [
"8.3",
"16.7",
"120"
],
"a": "8.3",
"why": "A 120 Hz display draws a frame about every 8.3 ms."
}
],
"bugs": [
{
"c": "const settings = { theme: \"dark\" };\nconst stored = String(settings);\nconsole.log(JSON.parse(`\"${stored}\"`) === \"[object Object]\" ? \"lost\" : \"kept\");",
"o": "kept",
"tip": "Objects must be turned into JSON before storing.",
"fix": "const settings = { theme: \"dark\" };\nconst stored = JSON.stringify(settings);\nconsole.log(JSON.parse(stored).theme === \"dark\" ? \"kept\" : \"lost\");"
},
{
"c": "const prefs = JSON.parse(null) ?? { size: 16 };\nconst raw = undefined;\nconst parsed = JSON.parse(raw);\nconsole.log(parsed.size);",
"o": "16",
"tip": "Missing storage values need a safe default before parsing.",
"fix": "const raw = undefined;\nconst parsed = JSON.parse(raw ?? '{\"size\":16}');\nconsole.log(parsed.size);"
},
{
"c": "let timer;\nfunction debounce(fn, ms) {\n  return () => {\n    timer = setTimeout(fn, ms);\n  };\n}\nlet runs = 0;\nconst d = debounce(() => runs++, 50);\nd(); d(); d();\nsetTimeout(() => console.log(runs), 100);",
"o": "1",
"tip": "Earlier pending timers are never cancelled.",
"fix": "let timer;\nfunction debounce(fn, ms) {\n  return () => {\n    clearTimeout(timer);\n    timer = setTimeout(fn, ms);\n  };\n}\nlet runs = 0;\nconst d = debounce(() => runs++, 50);\nd(); d(); d();\nsetTimeout(() => console.log(runs), 100);"
},
{
"c": "const left = 1;\nconsole.log(`${left} tasks left`);",
"o": "1 task left",
"tip": "One task, one word.",
"fix": "const left = 1;\nconsole.log(`${left} task${left === 1 ? \"\" : \"s\"} left`);"
},
{
"c": "const tasks = [{ id: 1, done: false }];\nconst found = tasks.find((t) => t.id === \"1\");\nconsole.log(found ? \"found\" : \"missing\");",
"o": "found",
"tip": "data-id values come back as strings.",
"fix": "const tasks = [{ id: 1, done: false }];\nconst found = tasks.find((t) => t.id === Number(\"1\"));\nconsole.log(found ? \"found\" : \"missing\");"
},
{
"c": "const now = 1250, start = 1000, duration = 500;\nconst progress = (start - now) / duration;\nconsole.log(progress);",
"o": "0.5",
"tip": "Elapsed time is later minus earlier.",
"fix": "const now = 1250, start = 1000, duration = 500;\nconst progress = (now - start) / duration;\nconsole.log(progress);"
},
{
"c": "const open = \"false\";\nconsole.log(open ? \"menu open\" : \"menu closed\");",
"o": "menu closed",
"tip": "ARIA values are strings, and every non-empty string is truthy.",
"fix": "const open = \"false\";\nconsole.log(open === \"true\" ? \"menu open\" : \"menu closed\");"
},
{
"c": "const height = 150, value = 40;\nconst y = value;\nconsole.log(`bar starts at y=${y}`);",
"o": "bar starts at y=110",
"tip": "On a canvas, y grows downward from the top.",
"fix": "const height = 150, value = 40;\nconst y = height - value;\nconsole.log(`bar starts at y=${y}`);"
}
]
});
