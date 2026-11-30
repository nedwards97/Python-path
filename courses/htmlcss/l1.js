/* generated from course-src/htmlcss/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Tables, forms, media and accessible HTML",
"blurb": "Data tables, every kind of form control, built-in validation, buttons and dialogs, audio and video, embeds, interactive disclosure widgets, and the accessibility foundations that make pages usable by everyone.",
"lessons": [
{
"t": "Tables for data",
"m": 16,
"b": "<p>Tables present <strong>tabular data</strong>: rows and columns where both dimensions mean something (a training log, a price comparison, a timetable). Never use tables for page layout; that's CSS's job.</p>\n<pre><code>&lt;table&gt;\n  &lt;caption&gt;Week 3 lifts&lt;/caption&gt;\n  &lt;thead&gt;\n    &lt;tr&gt;&lt;th scope=\"col\"&gt;Exercise&lt;/th&gt;&lt;th scope=\"col\"&gt;Weight&lt;/th&gt;&lt;/tr&gt;\n  &lt;/thead&gt;\n  &lt;tbody&gt;\n    &lt;tr&gt;&lt;th scope=\"row\"&gt;Squat&lt;/th&gt;&lt;td&gt;245 lb&lt;/td&gt;&lt;/tr&gt;\n  &lt;/tbody&gt;\n&lt;/table&gt;</code></pre>\n<ul><li><code>tr</code> is a row; <code>td</code> a data cell; <code>th</code> a header cell. <code>scope=\"col\"</code>/<code>\"row\"</code> tells screen readers which cells a header labels.</li><li><code>thead</code>, <code>tbody</code>, <code>tfoot</code> group rows (headers, body, totals).</li><li><code>caption</code> titles the table (like a figure's caption).</li><li><code>colspan=\"2\"</code> and <code>rowspan=\"2\"</code> make a cell span several columns or rows.</li></ul>",
"ex": "<table border=\"1\">\n  <caption>Week 3 lifts</caption>\n  <thead>\n    <tr><th scope=\"col\">Exercise</th><th scope=\"col\">Weight</th><th scope=\"col\">Reps</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\">Squat</th><td>245 lb</td><td>5</td></tr>\n    <tr><th scope=\"row\">Bench</th><td>185 lb</td><td>6</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><th scope=\"row\">Sets logged</th><td colspan=\"2\">6</td></tr>\n  </tfoot>\n</table>",
"task": "<p>Build a macro table with the caption <code>Daily targets</code>, a <code>thead</code> row of column headers <code>Macro</code>, <code>Grams</code>, <code>Calories</code> (with <code>scope=\"col\"</code>), and a <code>tbody</code> with three rows whose first cell is a row header (<code>th scope=\"row\"</code>): Protein 180 720, Carbs 250 1000, Fat 70 630.</p>",
"st": "<table>\n  <tr><td>Macro</td><td>Grams</td><td>Calories</td></tr>\n  <tr><td>Protein</td><td>180</td><td>720</td></tr>\n</table>",
"ck": "assert($(\"table caption\") && $(\"table caption\").textContent.trim() === \"Daily targets\", \"Add a caption: Daily targets\");\nconst heads = $$(\"thead th\").map((t) => t.textContent.trim() + \"/\" + t.getAttribute(\"scope\"));\nassert(heads.join(\"|\") === \"Macro/col|Grams/col|Calories/col\", \"The thead needs th cells Macro, Grams, Calories with scope=\\\"col\\\". Got \" + heads.join(\", \"));\nconst rows = $$(\"tbody tr\").map((tr) => Array.from(tr.cells).map((c) => c.tagName + \":\" + c.textContent.trim()).join(\",\"));\nassert(rows.length === 3, \"The tbody needs 3 rows.\");\nassert(rows[0] === \"TH:Protein,TD:180,TD:720\" && rows[1] === \"TH:Carbs,TD:250,TD:1000\" && rows[2] === \"TH:Fat,TD:70,TD:630\", \"Rows: Protein 180 720, Carbs 250 1000, Fat 70 630, with the macro name in a th.\");\nassert($$(\"tbody th\").every((t) => t.getAttribute(\"scope\") === \"row\"), \"Give the row headers scope=\\\"row\\\".\");",
"h": "<thead><tr><th scope=\"col\">Macro</th>...</tr></thead><tbody><tr><th scope=\"row\">Protein</th><td>180</td><td>720</td></tr>...</tbody>",
"s": "<table>\n  <caption>Daily targets</caption>\n  <thead>\n    <tr><th scope=\"col\">Macro</th><th scope=\"col\">Grams</th><th scope=\"col\">Calories</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\">Protein</th><td>180</td><td>720</td></tr>\n    <tr><th scope=\"row\">Carbs</th><td>250</td><td>1000</td></tr>\n    <tr><th scope=\"row\">Fat</th><td>70</td><td>630</td></tr>\n  </tbody>\n</table>",
"deeper": "<p>In the early web (1995–2005), entire page layouts were built from nested tables because CSS was weak. It was inaccessible (screen readers read layouts as data) and impossible to maintain. Modern CSS Grid and Flexbox ended that; tables are now strictly for data.</p>\n<p>Wide tables on phones are a common problem: wrap the table in a container with <code>overflow-x: auto</code> so it scrolls sideways rather than breaking the page layout (Level 5).</p>\n<p>Complex tables with multi-level headers can use <code>headers=\"id1 id2\"</code> on cells to link each cell to its headers explicitly; most tables only need <code>scope</code>.</p>",
"terms": [
[
"table",
"A grid of tabular data."
],
[
"tr / td / th",
"Row, data cell, header cell."
],
[
"scope",
"Tells assistive tech whether a th labels a column or a row."
],
[
"caption",
"The table's title."
],
[
"colspan / rowspan",
"Make a cell span several columns or rows."
]
],
"mistakes": [
"Using tables for page layout.",
"Using td with bold text instead of th for headers.",
"Missing caption and scope, making tables hard to navigate with a screen reader."
],
"recap": [
"table > thead/tbody/tfoot > tr > th/td.",
"th with scope for headers; caption for the title.",
"colspan and rowspan merge cells.",
"Tables are for data only."
],
"qs": [
{
"q": "How many data cells (td) are in this table?",
"w": "th cells aren't td.",
"v": "$$(\"td\").length",
"c": "<table><tr><th>A</th><td>1</td><td>2</td></tr><tr><th>B</th><td>3</td><td>4</td></tr></table>",
"a": "4"
},
{
"q": "How many rows are in this table?",
"w": "rows counts every tr.",
"v": "$(\"table\").rows.length",
"c": "<table><thead><tr><th>X</th></tr></thead><tbody><tr><td>1</td></tr><tr><td>2</td></tr></tbody></table>",
"a": "3"
},
{
"q": "Which attribute makes a cell span two columns?",
"w": "rowspan spans rows.",
"o": [
"colspan=\"2\"",
"span=\"2\"",
"cols=\"2\""
],
"a": 0
},
{
"q": "Should you use a table to lay out a page into columns?",
"w": "Tables are for data.",
"o": [
"Yes",
"No, use CSS"
],
"a": 1
},
{
"q": "Which element gives a table its title?",
"w": "Like figcaption for figures.",
"a": [
"caption",
"<caption>"
]
},
{
"q": "What does scope=\"row\" on a th mean?",
"w": "Screen readers announce it with each cell.",
"o": [
"It's a header for the cells in its row",
"It spans the whole row",
"It's the first row"
],
"a": 0
}
]
},
{
"t": "Forms and labels",
"m": 16,
"b": "<p><strong>Forms</strong> collect input: sign-ups, searches, checkouts, settings. The pieces:</p>\n<pre><code>&lt;form action=\"/signup\" method=\"post\"&gt;\n  &lt;label for=\"email\"&gt;Email&lt;/label&gt;\n  &lt;input type=\"email\" id=\"email\" name=\"email\" autocomplete=\"email\"&gt;\n  &lt;button type=\"submit\"&gt;Sign up&lt;/button&gt;\n&lt;/form&gt;</code></pre>\n<ul><li><code>&lt;form&gt;</code>: <code>action</code> is where the data goes, <code>method</code> is GET (data in the URL, for searches) or POST (in the request body, for changes).</li><li><code>&lt;input&gt;</code>: the <code>name</code> is the key the server receives; without it, the value isn't sent.</li><li><code>&lt;label&gt;</code>: every control needs a label. <code>for</code> matches the input's <code>id</code>; clicking the label focuses the input, and screen readers announce it. Alternatively, wrap the input inside the label.</li><li><code>placeholder</code> is a hint, <strong>not</strong> a label: it disappears when typing and is often low-contrast.</li></ul>",
"ex": "<form>\n  <p><label for=\"name\">Name</label><br><input id=\"name\" name=\"name\" autocomplete=\"name\"></p>\n  <p><label>Email <input type=\"email\" name=\"email\" placeholder=\"you@example.com\"></label></p>\n  <p><button type=\"submit\">Join</button></p>\n</form>",
"task": "<p>Build a login form: a <code>form</code> with <code>method=\"post\"</code> and <code>action=\"/login\"</code>; a labelled text input for <code>username</code> (label text <code>Username</code>, id <code>username</code>, name <code>username</code>); a labelled password input (<code>type=\"password\"</code>, label <code>Password</code>, id and name <code>password</code>); and a submit button saying <code>Log in</code>.</p>",
"st": "<form>\n  <input placeholder=\"Username\">\n  <input placeholder=\"Password\">\n  <button>Log in</button>\n</form>",
"ck": "const f = $(\"form\");\nassert(f && f.getAttribute(\"method\") === \"post\" && f.getAttribute(\"action\") === \"/login\", \"Give the form method=\\\"post\\\" and action=\\\"/login\\\".\");\nconst u = $(\"#username\"), p = $(\"#password\");\nassert(u && u.name === \"username\", \"Add an input with id and name \\\"username\\\".\");\nassert(p && p.name === \"password\" && p.type === \"password\", \"Add an input with type=\\\"password\\\", id and name \\\"password\\\".\");\nassert(u.labels.length === 1 && u.labels[0].textContent.trim().startsWith(\"Username\"), \"Connect a label saying Username to the username input (for=\\\"username\\\").\");\nassert(p.labels.length === 1 && p.labels[0].textContent.trim().startsWith(\"Password\"), \"Connect a label saying Password to the password input.\");\nconst btn = $(\"form button\");\nassert(btn && btn.type === \"submit\" && btn.textContent.trim() === \"Log in\", \"Add a submit button saying Log in.\");",
"h": "<label for=\"username\">Username</label> <input id=\"username\" name=\"username\"> ...",
"s": "<form method=\"post\" action=\"/login\">\n  <p><label for=\"username\">Username</label><br><input id=\"username\" name=\"username\" autocomplete=\"username\"></p>\n  <p><label for=\"password\">Password</label><br><input type=\"password\" id=\"password\" name=\"password\" autocomplete=\"current-password\"></p>\n  <p><button type=\"submit\">Log in</button></p>\n</form>",
"deeper": "<p><code>autocomplete</code> values (<code>email</code>, <code>username</code>, <code>current-password</code>, <code>new-password</code>, <code>one-time-code</code>, <code>street-address</code>) let browsers and password managers fill forms correctly, which matters enormously on phones. iOS uses <code>one-time-code</code> to offer SMS codes above the keyboard.</p>\n<p>A button inside a form defaults to <code>type=\"submit\"</code>. Buttons that shouldn't submit (a \"show password\" toggle) need <code>type=\"button\"</code>, a classic source of accidental submissions.</p>\n<p>GET forms put data in the URL (<code>/search?q=tea</code>), which is bookmarkable and shareable; never send passwords that way. POST hides data from the URL (but only HTTPS actually protects it).</p>",
"terms": [
[
"form",
"A container that submits its controls' values."
],
[
"input",
"A form control for a single value."
],
[
"label",
"The accessible name of a form control."
],
[
"name",
"The key under which a control's value is submitted."
],
[
"GET / POST",
"Submit data in the URL / in the request body."
]
],
"mistakes": [
"Using placeholder text instead of a label.",
"Forgetting name, so the value is never submitted.",
"Buttons that submit the form by accident (missing type=\"button\")."
],
"recap": [
"form (action, method) > label + input (id, name) + button.",
"Every control needs a label.",
"name is what the server receives.",
"Use autocomplete for faster, safer filling."
],
"qs": [
{
"q": "How many controls in this form have a connected label?",
"w": "a (for/id) and c (wrapped).",
"v": "$$(\"input\").filter((i) => i.labels.length).length",
"c": "<form><label for=\"a\">A</label><input id=\"a\"><input id=\"b\"><label>C <input id=\"c\"></label></form>",
"a": "2"
},
{
"q": "What is the submit button's type by default?",
"w": "Inside a form, buttons submit by default.",
"v": "$(\"button\").type",
"c": "<form><button>Go</button></form>",
"a": "submit"
},
{
"q": "Which attribute decides the key the server receives?",
"w": "id is for labels and CSS.",
"o": [
"name",
"id",
"label"
],
"a": 0
},
{
"q": "Which method suits a search form?",
"w": "Results can be bookmarked.",
"o": [
"GET",
"POST"
],
"a": 0
},
{
"q": "Is a placeholder an acceptable replacement for a label?",
"w": "It disappears when typing.",
"o": [
"Yes",
"No"
],
"a": 1
},
{
"q": "Which autocomplete value suits a sign-up password field?",
"w": "current-password is for logging in.",
"o": [
"new-password",
"current-password",
"password"
],
"a": 0
}
]
},
{
"t": "Input types",
"m": 14,
"b": "<p>The <code>type</code> attribute changes an input's behaviour, keyboard and validation for free:</p>\n<table><tr><th>type</th><th>Gives you</th></tr>\n<tr><td><code>email</code>, <code>url</code>, <code>tel</code></td><td>Matching phone keyboards; email/url validation</td></tr>\n<tr><td><code>number</code></td><td>Numeric keypad, spin buttons, <code>min</code>/<code>max</code>/<code>step</code></td></tr>\n<tr><td><code>range</code></td><td>A slider</td></tr>\n<tr><td><code>date</code>, <code>time</code>, <code>datetime-local</code>, <code>month</code></td><td>Native date and time pickers</td></tr>\n<tr><td><code>checkbox</code>, <code>radio</code></td><td>On/off choices; one choice from a group</td></tr>\n<tr><td><code>color</code>, <code>file</code>, <code>search</code>, <code>password</code>, <code>hidden</code></td><td>Colour picker, file chooser, search box, masked text, invisible value</td></tr></table>\n<p>Use <code>inputmode=\"numeric\"</code> on text inputs for numbers that aren't quantities (ZIP codes, card numbers), which shouldn't have spinners. On iPhone each type shows the right keyboard, a big usability win.</p>",
"ex": "<form>\n  <p><label>Weight (lb) <input type=\"number\" name=\"weight\" min=\"50\" max=\"600\" step=\"0.5\" value=\"185\"></label></p>\n  <p><label>Effort (RPE) <input type=\"range\" name=\"rpe\" min=\"1\" max=\"10\" value=\"8\"></label></p>\n  <p><label>Date <input type=\"date\" name=\"day\" value=\"2025-12-01\"></label></p>\n  <p><label>Phone <input type=\"tel\" name=\"phone\"></label></p>\n  <p><label>Accent colour <input type=\"color\" name=\"accent\" value=\"#e34c26\"></label></p>\n  <p><label>ZIP code <input name=\"zip\" inputmode=\"numeric\" autocomplete=\"postal-code\"></label></p>\n</form>",
"task": "<p>Build a workout log form with labelled inputs: <code>exercise</code> (text), <code>weight</code> (number, min 0, step 2.5), <code>reps</code> (number, min 1, max 30), <code>day</code> (date) and <code>rpe</code> (range from 1 to 10). Use those words as the names and ids.</p>",
"st": "<form>\n  <input name=\"exercise\">\n  <input name=\"weight\">\n  <input name=\"reps\">\n  <input name=\"day\">\n  <input name=\"rpe\">\n</form>",
"ck": "const want = {exercise: \"text\", weight: \"number\", reps: \"number\", day: \"date\", rpe: \"range\"};\nfor (const [n, t] of Object.entries(want)) {\n  const el = $(\"#\" + n);\n  assert(el && el.name === n, \"Add an input with id and name \\\"\" + n + \"\\\".\");\n  assert(el.type === t, n + \" should be type=\\\"\" + t + \"\\\".\");\n  assert(el.labels.length, \"Give \" + n + \" a label.\");\n}\nassert($(\"#weight\").min === \"0\" && $(\"#weight\").step === \"2.5\", \"weight: min=\\\"0\\\" step=\\\"2.5\\\".\");\nassert($(\"#reps\").min === \"1\" && $(\"#reps\").max === \"30\", \"reps: min=\\\"1\\\" max=\\\"30\\\".\");\nassert($(\"#rpe\").min === \"1\" && $(\"#rpe\").max === \"10\", \"rpe: min=\\\"1\\\" max=\\\"10\\\".\");",
"h": "<label for=\"weight\">Weight</label> <input type=\"number\" id=\"weight\" name=\"weight\" min=\"0\" step=\"2.5\"> and so on.",
"s": "<form>\n  <p><label for=\"exercise\">Exercise</label> <input type=\"text\" id=\"exercise\" name=\"exercise\"></p>\n  <p><label for=\"weight\">Weight</label> <input type=\"number\" id=\"weight\" name=\"weight\" min=\"0\" step=\"2.5\"></p>\n  <p><label for=\"reps\">Reps</label> <input type=\"number\" id=\"reps\" name=\"reps\" min=\"1\" max=\"30\"></p>\n  <p><label for=\"day\">Day</label> <input type=\"date\" id=\"day\" name=\"day\"></p>\n  <p><label for=\"rpe\">RPE</label> <input type=\"range\" id=\"rpe\" name=\"rpe\" min=\"1\" max=\"10\"></p>\n</form>",
"deeper": "<p>Unknown types fall back to <code>text</code>, so using modern types is safe: old browsers just get a plain box. That's <strong>progressive enhancement</strong>: build the basic version, then layer improvements that capable browsers use.</p>\n<p>Date inputs always submit values as ISO <code>YYYY-MM-DD</code>, regardless of how the picker displays them locally, which makes them easy to store (as you did in SQL).</p>\n<p>The <code>step</code> attribute also affects validation: with <code>step=\"2.5\"</code>, 186 lb is \"invalid\" (not a multiple of 2.5 from min). Use <code>step=\"any\"</code> to allow any decimal.</p>",
"terms": [
[
"input type",
"Selects the control's behaviour and keyboard."
],
[
"min / max / step",
"Numeric limits and increments."
],
[
"inputmode",
"Hints which keyboard to show without changing validation."
],
[
"progressive enhancement",
"A working baseline improved where supported."
]
],
"mistakes": [
"type=\"number\" for codes like ZIPs (use inputmode=\"numeric\").",
"Text inputs for dates instead of type=\"date\".",
"Forgetting step=\"any\" for decimal measurements."
],
"recap": [
"Pick the type for the data: email, tel, number, date, range...",
"min, max and step constrain numbers.",
"Types give mobile keyboards and validation for free.",
"Unknown types fall back to text."
],
"qs": [
{
"q": "What type does this input fall back to?",
"w": "Unknown types become text.",
"v": "$(\"input\").type",
"c": "<input type=\"hologram\">",
"a": "text"
},
{
"q": "What value does this date input hold?",
"w": "Always ISO format.",
"v": "$(\"input\").value",
"c": "<input type=\"date\" value=\"2025-12-01\">",
"a": "2025-12-01"
},
{
"q": "Which type shows a slider?",
"w": "min, max and step apply.",
"o": [
"range",
"slider",
"number"
],
"a": 0
},
{
"q": "Is 186 valid for this input?",
"w": "186 isn't a multiple of 2.5.",
"v": "String($(\"input\").checkValidity())",
"c": "<input type=\"number\" step=\"2.5\" min=\"0\" value=\"186\">",
"a": "false"
},
{
"q": "Which attribute shows a numeric keyboard for a ZIP code without spin buttons?",
"w": "Codes aren't quantities.",
"o": [
"inputmode=\"numeric\"",
"type=\"number\"",
"pattern=\"zip\""
],
"a": 0
},
{
"q": "Which type gives a native colour picker?",
"w": "type=\"color\".",
"a": "color"
}
]
},
{
"t": "Checkboxes, radios, selects and text areas",
"m": 14,
"b": "<p>Choosing from options:</p>\n<ul><li><strong>Checkboxes</strong>: independent on/off choices. Several can be checked. <code>checked</code> pre-selects.</li><li><strong>Radio buttons</strong>: one choice from a group. Radios with the same <code>name</code> form a group; each needs a distinct <code>value</code> (that's what's submitted).</li><li><strong><code>&lt;select&gt;</code></strong>: a dropdown of <code>&lt;option&gt;</code>s, good for many options; <code>multiple</code> allows several; <code>&lt;optgroup&gt;</code> groups them.</li><li><strong><code>&lt;textarea&gt;</code></strong>: multi-line text; set <code>rows</code>; its default value is its content.</li></ul>\n<p>Group related controls in <code>&lt;fieldset&gt;</code> with a <code>&lt;legend&gt;</code>: screen readers announce the legend with each option (\"Plan: Basic, radio button, 1 of 3\").</p>",
"ex": "<form>\n  <fieldset>\n    <legend>Membership plan</legend>\n    <label><input type=\"radio\" name=\"plan\" value=\"basic\"> Basic</label>\n    <label><input type=\"radio\" name=\"plan\" value=\"premium\" checked> Premium</label>\n    <label><input type=\"radio\" name=\"plan\" value=\"student\"> Student</label>\n  </fieldset>\n  <fieldset>\n    <legend>Interests</legend>\n    <label><input type=\"checkbox\" name=\"interest\" value=\"strength\" checked> Strength</label>\n    <label><input type=\"checkbox\" name=\"interest\" value=\"yoga\"> Yoga</label>\n  </fieldset>\n  <p><label for=\"goal\">Main goal</label>\n    <select id=\"goal\" name=\"goal\">\n      <optgroup label=\"Body\"><option value=\"recomp\" selected>Recomposition</option><option value=\"cut\">Fat loss</option></optgroup>\n      <optgroup label=\"Performance\"><option value=\"strength\">Strength</option></optgroup>\n    </select></p>\n  <p><label for=\"notes\">Notes</label><br><textarea id=\"notes\" name=\"notes\" rows=\"3\">Old knee injury</textarea></p>\n</form>",
"task": "<p>Build a feedback form: a fieldset with legend <code>Rating</code> containing three radio buttons named <code>rating</code> with values <code>1</code>, <code>2</code>, <code>3</code> (labels <code>Poor</code>, <code>OK</code>, <code>Great</code>), with Great pre-selected; a labelled select named <code>topic</code> with options <code>workouts</code>, <code>nutrition</code>, <code>app</code>; and a labelled textarea named <code>comments</code> with 4 rows.</p>",
"st": "<form>\n  <input type=\"checkbox\" name=\"rating\" value=\"1\"> Poor\n  <input type=\"checkbox\" name=\"rating\" value=\"2\"> OK\n  <input type=\"checkbox\" name=\"rating\" value=\"3\"> Great\n</form>",
"ck": "const radios = $$('input[name=\"rating\"]');\nassert(radios.length === 3 && radios.every((r) => r.type === \"radio\"), \"Make three radio buttons named rating.\");\nassert(radios.map((r) => r.value).join() === \"1,2,3\", \"Give them values 1, 2, 3.\");\nassert(radios.map((r) => r.labels[0] && r.labels[0].textContent.trim()).join() === \"Poor,OK,Great\", \"Label them Poor, OK, Great.\");\nassert(radios[2].checked && !radios[0].checked && !radios[1].checked, \"Pre-select Great with checked.\");\nassert($(\"fieldset legend\") && $(\"fieldset legend\").textContent.trim() === \"Rating\" && radios.every((r) => r.closest(\"fieldset\")), \"Put the radios in a fieldset with the legend Rating.\");\nconst sel = $('select[name=\"topic\"]');\nassert(sel && Array.from(sel.options).map((o) => o.value).join() === \"workouts,nutrition,app\", \"Add a select named topic with options workouts, nutrition, app.\");\nassert(sel.labels.length, \"Label the select.\");\nconst ta = $('textarea[name=\"comments\"]');\nassert(ta && ta.rows === 4 && ta.labels.length, \"Add a labelled textarea named comments with rows=\\\"4\\\".\");",
"h": "<fieldset><legend>Rating</legend><label><input type=\"radio\" name=\"rating\" value=\"1\"> Poor</label>...</fieldset>",
"s": "<form>\n  <fieldset>\n    <legend>Rating</legend>\n    <label><input type=\"radio\" name=\"rating\" value=\"1\"> Poor</label>\n    <label><input type=\"radio\" name=\"rating\" value=\"2\"> OK</label>\n    <label><input type=\"radio\" name=\"rating\" value=\"3\" checked> Great</label>\n  </fieldset>\n  <p><label for=\"topic\">Topic</label>\n    <select id=\"topic\" name=\"topic\">\n      <option value=\"workouts\">Workouts</option>\n      <option value=\"nutrition\">Nutrition</option>\n      <option value=\"app\">The app</option>\n    </select></p>\n  <p><label for=\"comments\">Comments</label><br><textarea id=\"comments\" name=\"comments\" rows=\"4\"></textarea></p>\n</form>",
"deeper": "<p>Unchecked checkboxes send nothing at all, not \"false\". Servers must treat a missing key as unchecked. Radios with nothing selected likewise send nothing, which is why a sensible default selection is common.</p>\n<p>Native selects are accessible and use the phone's built-in picker. Custom dropdowns built from divs usually break keyboard and screen-reader access; avoid them unless you implement the full ARIA pattern. Chrome is rolling out fully stylable native selects (<code>appearance: base-select</code>), which will remove most reasons for custom ones.</p>\n<p>Radio groups are navigated with arrow keys, not Tab: one Tab stop per group. Native controls give you these keyboard conventions for free.</p>",
"terms": [
[
"checkbox",
"An independent on/off choice."
],
[
"radio button",
"One choice from a group sharing a name."
],
[
"select / option",
"A dropdown list and its choices."
],
[
"textarea",
"A multi-line text control."
],
[
"fieldset / legend",
"A group of related controls and its caption."
]
],
"mistakes": [
"Radios with different names (they won't be exclusive).",
"Checkboxes for mutually exclusive choices.",
"Custom dropdowns that keyboards can't operate."
],
"recap": [
"Checkboxes: many; radios: one per name group.",
"select + option for long lists; textarea for long text.",
"fieldset + legend groups related controls.",
"Unchecked controls submit nothing."
],
"qs": [
{
"q": "How many radios can be selected at once in this group?",
"w": "Same name = one group.",
"c": "<input type=\"radio\" name=\"size\" value=\"s\"><input type=\"radio\" name=\"size\" value=\"m\"><input type=\"radio\" name=\"size\" value=\"l\">",
"o": [
"One",
"Three",
"Any number"
],
"a": 0
},
{
"q": "Which option is selected?",
"w": "The selected attribute.",
"v": "$(\"select\").value",
"c": "<select><option>A</option><option selected>B</option><option>C</option></select>",
"a": "B"
},
{
"q": "How many checkboxes are checked?",
"w": "Two have checked.",
"v": "$$(\"input:checked\").length",
"c": "<input type=\"checkbox\" checked><input type=\"checkbox\"><input type=\"checkbox\" checked>",
"a": "2"
},
{
"q": "What does an unchecked checkbox submit?",
"w": "The key is missing.",
"o": [
"Nothing at all",
"false",
"0"
],
"a": 0
},
{
"q": "Which element captions a group of radio buttons?",
"w": "Inside a fieldset.",
"a": [
"legend",
"<legend>"
]
},
{
"q": "What is the textarea's starting value?",
"w": "Its content is its default value.",
"v": "$(\"textarea\").value",
"c": "<textarea>Knee feels fine</textarea>",
"a": "Knee feels fine"
}
]
},
{
"t": "Built-in form validation",
"m": 14,
"b": "<p>Browsers validate forms before submitting, with no JavaScript, using attributes:</p>\n<ul><li><code>required</code>: must not be empty.</li><li><code>type=\"email\"</code>/<code>\"url\"</code>: must look like an email or URL.</li><li><code>min</code>, <code>max</code>, <code>step</code>: numeric and date limits.</li><li><code>minlength</code>, <code>maxlength</code>: text length.</li><li><code>pattern</code>: a regular expression the whole value must match: <code>pattern=\"[A-Z]{3}-\\d{3}\"</code>.</li></ul>\n<p>On submit, the browser blocks invalid forms and shows a message by the first invalid field. CSS can style states with <code>:invalid</code>, <code>:valid</code> and <code>:user-invalid</code> (only after the user interacts). Add a <code>title</code> or hint text describing the expected format.</p>\n<p>Client-side validation is for <strong>user experience only</strong>. Anyone can bypass it, so the server must validate everything again (as you did in the JavaScript and SQL courses).</p>",
"ex": "<form>\n  <p><label>Email (required) <input type=\"email\" name=\"email\" required></label></p>\n  <p><label>Username (3–16 letters or digits) <input name=\"user\" required minlength=\"3\" maxlength=\"16\" pattern=\"[A-Za-z0-9]+\"></label></p>\n  <p><label>Age <input type=\"number\" name=\"age\" min=\"13\" max=\"120\"></label></p>\n  <p><button>Submit</button> Try submitting it empty, or with \"ab\" as the username.</p>\n</form>",
"task": "<p>Add validation to this registration form: email required and of type email; password required with at least 12 characters; promo code optional but, if given, must match three capital letters followed by two digits (pattern <code>[A-Z]{3}[0-9]{2}</code>); and age required, between 16 and 99.</p>",
"st": "<form>\n  <p><label>Email <input name=\"email\"></label></p>\n  <p><label>Password <input type=\"password\" name=\"password\"></label></p>\n  <p><label>Promo code <input name=\"promo\"></label></p>\n  <p><label>Age <input type=\"number\" name=\"age\"></label></p>\n  <button>Register</button>\n</form>",
"ck": "const e = $('[name=\"email\"]'), p = $('[name=\"password\"]'), pr = $('[name=\"promo\"]'), a = $('[name=\"age\"]');\nconst test = (el, v) => { el.value = v; return el.checkValidity(); };\nassert(e.type === \"email\" && e.required, \"The email input needs type=\\\"email\\\" and required.\");\nassert(!test(e, \"\") && !test(e, \"nope\") && test(e, \"a@b.co\"), \"Email must be required and valid.\");\nassert(p.required && p.minLength === 12 && !test(p, \"\"), \"Password: required, minlength=\\\"12\\\".\");\nassert(test(pr, \"\") && test(pr, \"FIT25\") && !test(pr, \"fit25\") && !test(pr, \"FIT2\"), \"Promo: optional, pattern=\\\"[A-Z]{3}[0-9]{2}\\\".\");\nassert(!test(a, \"\") && !test(a, \"15\") && test(a, \"16\") && test(a, \"99\") && !test(a, \"100\"), \"Age: required, min=\\\"16\\\" max=\\\"99\\\".\");",
"h": "<input type=\"email\" name=\"email\" required>, minlength=\"12\", pattern=\"[A-Z]{3}[0-9]{2}\", min=\"16\" max=\"99\" required.",
"s": "<form>\n  <p><label>Email <input type=\"email\" name=\"email\" required></label></p>\n  <p><label>Password <input type=\"password\" name=\"password\" required minlength=\"12\"></label></p>\n  <p><label>Promo code <input name=\"promo\" pattern=\"[A-Z]{3}[0-9]{2}\" title=\"Three capital letters then two digits, like FIT25\"></label></p>\n  <p><label>Age <input type=\"number\" name=\"age\" required min=\"16\" max=\"99\"></label></p>\n  <button>Register</button>\n</form>",
"deeper": "<p>The Constraint Validation API exposes all of this to JavaScript: <code>input.validity.patternMismatch</code>, <code>setCustomValidity(\"message\")</code> for custom rules (\"passwords must match\"), and <code>form.reportValidity()</code>. <code>novalidate</code> on a form turns off the browser's UI so you can render your own messages.</p>\n<p>The default error bubbles vary by browser and can't be styled. Many apps show custom inline messages next to the field, linked with <code>aria-describedby</code> for screen readers (Level 7).</p>\n<p>Password rules: modern guidance (NIST) favours long passphrases (length minimums) over composition rules (\"one symbol, one capital\"), and checking against breached-password lists on the server.</p>",
"terms": [
[
"required",
"The field must have a value."
],
[
"pattern",
"A regular expression the whole value must match."
],
[
"minlength / maxlength",
"Text length limits."
],
[
":invalid / :user-invalid",
"CSS states for invalid fields."
],
[
"client-side validation",
"Checks in the browser, for user experience only."
]
],
"mistakes": [
"Trusting browser validation instead of validating on the server.",
"Patterns without a hint explaining the expected format.",
"Showing errors before the user has typed anything."
],
"recap": [
"required, type, min/max/step, minlength/maxlength, pattern.",
"The browser blocks invalid submits with messages.",
"Style states with :user-invalid.",
"Always validate again on the server."
],
"qs": [
{
"q": "Is this input valid?",
"w": "required and empty.",
"v": "String($(\"input\").checkValidity())",
"c": "<input required value=\"\">",
"a": "false"
},
{
"q": "Is this input valid?",
"w": "Browsers accept addresses without a dot in the domain.",
"v": "String($(\"input\").checkValidity())",
"c": "<input type=\"email\" value=\"nigel@example\">",
"a": "true"
},
{
"q": "Is this input valid?",
"w": "Only four digits.",
"v": "String($(\"input\").checkValidity())",
"c": "<input pattern=\"[0-9]{5}\" value=\"9021\">",
"a": "false"
},
{
"q": "Is client-side validation enough to protect a server?",
"w": "Validate on the server too.",
"o": [
"Yes",
"No, it can be bypassed"
],
"a": 1
},
{
"q": "Which attribute requires at least 12 characters?",
"w": "min is for numbers.",
"o": [
"minlength=\"12\"",
"min=\"12\"",
"size=\"12\""
],
"a": 0
},
{
"q": "Which form attribute disables the browser's validation UI?",
"w": "So you can render custom messages.",
"a": "novalidate"
}
]
},
{
"t": "Buttons, details and dialogs",
"m": 12,
"b": "<p>HTML includes interactive widgets that need no JavaScript, or very little:</p>\n<ul><li><code>&lt;button&gt;</code>: types <code>submit</code> (default in forms), <code>reset</code> and <code>button</code> (does nothing by itself; for scripts).</li><li><code>&lt;details&gt;</code> with <code>&lt;summary&gt;</code>: a disclosure widget (accordion item) that opens and closes on click, keyboard accessible. <code>open</code> starts it expanded; several with the same <code>name</code> form an exclusive accordion (only one open).</li><li><code>&lt;dialog&gt;</code>: a modal or non-modal dialog box. Opened with JavaScript (<code>showModal()</code>) or the new <code>command</code> attributes, it handles focus and the Escape key correctly.</li><li><code>popover</code> attribute: turn any element into a popover toggled by a button with <code>popovertarget</code>, no JavaScript at all.</li></ul>",
"ex": "<details open>\n  <summary>What is RPE?</summary>\n  <p>Rate of perceived exertion: how hard a set felt, from 1 to 10.</p>\n</details>\n<details>\n  <summary>What is a deload?</summary>\n  <p>A lighter week to recover before pushing again.</p>\n</details>\n<button popovertarget=\"tip\">Show tip</button>\n<div id=\"tip\" popover>Rest 2–3 minutes between heavy sets.</div>",
"task": "<p>Build an FAQ with three <code>details</code> elements sharing the name <code>faq</code> (so only one opens at a time), with summaries <code>Shipping</code>, <code>Returns</code> and <code>Sizing</code> and a paragraph answer in each. The first one should start open. Add a button with <code>type=\"button\"</code> saying <code>Contact us</code> after them.</p>",
"st": "<h3>Shipping</h3><p>2–4 days.</p>\n<h3>Returns</h3><p>30 days.</p>\n<h3>Sizing</h3><p>True to size.</p>",
"ck": "const d = $$(\"details\");\nassert(d.length === 3, \"Use three details elements.\");\nassert(d.map((x) => x.querySelector(\"summary\") && x.querySelector(\"summary\").textContent.trim()).join() === \"Shipping,Returns,Sizing\", \"Summaries: Shipping, Returns, Sizing.\");\nassert(d.every((x) => x.getAttribute(\"name\") === \"faq\"), \"Give each details name=\\\"faq\\\".\");\nassert(d[0].open && !d[1].open && !d[2].open, \"Only the first should start open.\");\nassert(d.every((x) => x.querySelector(\"p\")), \"Put an answer paragraph in each.\");\nconst b = $$(\"button\").find((x) => x.textContent.trim() === \"Contact us\");\nassert(b && b.type === \"button\", \"Add <button type=\\\"button\\\">Contact us</button>.\");",
"h": "<details name=\"faq\" open><summary>Shipping</summary><p>...</p></details> ...",
"s": "<details name=\"faq\" open><summary>Shipping</summary><p>2–4 days.</p></details>\n<details name=\"faq\"><summary>Returns</summary><p>30 days.</p></details>\n<details name=\"faq\"><summary>Sizing</summary><p>True to size.</p></details>\n<button type=\"button\">Contact us</button>",
"deeper": "<p>Before details/summary, every site wrote its own JavaScript accordions, often inaccessible. The native element is keyboard operable, announced correctly, searchable with the browser's find (Chrome opens matching sections), and works with JavaScript disabled.</p>\n<p>The <code>popover</code> API (2024) handles stacking on top of everything (the \"top layer\"), light dismiss (clicking outside closes it) and accessibility, replacing a lot of tooltip and menu code. CSS anchor positioning (2025) positions popovers next to their buttons.</p>\n<p>The trend in HTML is clear: common UI patterns move into the platform, accessible by default. Prefer native elements before reaching for libraries.</p>",
"terms": [
[
"details / summary",
"A native expand/collapse widget."
],
[
"dialog",
"A native dialog box with correct focus handling."
],
[
"popover",
"An attribute making an element a dismissible popover."
],
[
"type=\"button\"",
"A button that doesn't submit forms."
],
[
"top layer",
"A browser layer above all page content for dialogs and popovers."
]
],
"mistakes": [
"Building accordions from divs and JavaScript.",
"Forgetting type=\"button\" on non-submit buttons in forms.",
"Using a link for an action that should be a button."
],
"recap": [
"button types: submit, reset, button.",
"details + summary for disclosure; name for exclusive accordions.",
"dialog for dialogs; popover for popovers.",
"Native widgets are accessible by default."
],
"qs": [
{
"q": "Is this section expanded?",
"w": "details starts closed unless it has open.",
"v": "String($(\"details\").open)",
"c": "<details><summary>More</summary><p>Hidden text</p></details>",
"a": "false"
},
{
"q": "What type is this button?",
"w": "It won't submit a form.",
"v": "$(\"button\").type",
"c": "<button type=\"button\">Menu</button>",
"a": "button"
},
{
"q": "Which element creates a native expand/collapse section?",
"w": "With a summary.",
"o": [
"details",
"accordion",
"collapse"
],
"a": 0
},
{
"q": "Which attribute makes several details elements an exclusive accordion?",
"w": "Only one with the same name can be open.",
"o": [
"A shared name",
"group",
"exclusive"
],
"a": 0
},
{
"q": "Which attribute opens a popover from a button?",
"w": "No JavaScript needed.",
"a": "popovertarget"
},
{
"q": "Which element provides a native dialog box?",
"w": "showModal() opens it as a modal.",
"a": [
"dialog",
"<dialog>"
]
}
]
},
{
"t": "Audio, video and embeds",
"m": 12,
"b": "<p>Media elements play sound and video natively:</p>\n<pre><code>&lt;video controls width=\"640\" poster=\"cover.jpg\" preload=\"metadata\"&gt;\n  &lt;source src=\"squat-form.webm\" type=\"video/webm\"&gt;\n  &lt;source src=\"squat-form.mp4\" type=\"video/mp4\"&gt;\n  &lt;track kind=\"captions\" src=\"squat-form.vtt\" srclang=\"en\" label=\"English\"&gt;\n  Your browser can't play this video. &lt;a href=\"squat-form.mp4\"&gt;Download it&lt;/a&gt;.\n&lt;/video&gt;</code></pre>\n<ul><li><code>controls</code> shows play/pause/volume; <code>autoplay</code> only works with <code>muted</code> in most browsers; <code>loop</code>, <code>playsinline</code> (keeps iPhone videos inline).</li><li>Several <code>&lt;source&gt;</code>s let the browser pick a format it supports.</li><li><code>&lt;track kind=\"captions\"&gt;</code> adds captions in WebVTT format: essential for deaf users and the many people watching without sound.</li><li><code>&lt;audio controls src=\"...\"&gt;</code> works the same way.</li></ul>\n<p><code>&lt;iframe&gt;</code> embeds another page (YouTube videos, maps). Give it a <code>title</code> for screen readers, <code>loading=\"lazy\"</code>, and restrict it with <code>sandbox</code> and <code>allow</code> when embedding untrusted content.</p>",
"ex": "<video controls width=\"320\" preload=\"none\" playsinline>\n  <source src=\"demo.webm\" type=\"video/webm\">\n  <source src=\"demo.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"demo.vtt\" srclang=\"en\" label=\"English\" default>\n  Your browser can't play this video.\n</video>\n<audio controls preload=\"none\" src=\"coach-tip.mp3\"></audio>\n<p>(The files don't exist here, so the players stay empty, but the controls are real.)</p>",
"task": "<p>Embed a workout video: a <code>video</code> with <code>controls</code>, <code>playsinline</code>, a <code>poster</code> of <code>deadlift.jpg</code>, two sources (<code>deadlift.webm</code> with type <code>video/webm</code>, then <code>deadlift.mp4</code> with type <code>video/mp4</code>), and English captions from <code>deadlift.vtt</code> (<code>kind=\"captions\"</code>, <code>srclang=\"en\"</code>, <code>label=\"English\"</code>).</p>",
"st": "<video src=\"deadlift.mp4\"></video>",
"ck": "const v = $(\"video\");\nassert(v && v.controls && v.hasAttribute(\"playsinline\"), \"Add controls and playsinline to the video.\");\nassert(v.getAttribute(\"poster\") === \"deadlift.jpg\", \"Set poster=\\\"deadlift.jpg\\\".\");\nconst s = $$(\"video source\").map((x) => x.getAttribute(\"src\") + \" \" + x.type);\nassert(s.join(\"|\") === \"deadlift.webm video/webm|deadlift.mp4 video/mp4\", \"Add two sources: webm first, then mp4, with their types.\");\nconst t = $(\"video track\");\nassert(t && t.kind === \"captions\" && t.getAttribute(\"src\") === \"deadlift.vtt\" && t.srclang === \"en\" && t.label === \"English\", \"Add a captions track: deadlift.vtt, srclang en, label English.\");\nassert(!v.hasAttribute(\"src\"), \"Use source elements instead of a src on the video.\");",
"h": "<video controls playsinline poster=\"deadlift.jpg\"><source src=\"deadlift.webm\" type=\"video/webm\">...<track kind=\"captions\" ...></video>",
"s": "<video controls playsinline poster=\"deadlift.jpg\" width=\"640\">\n  <source src=\"deadlift.webm\" type=\"video/webm\">\n  <source src=\"deadlift.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"deadlift.vtt\" srclang=\"en\" label=\"English\">\n  Your browser can't play this video. <a href=\"deadlift.mp4\">Download it</a>.\n</video>",
"deeper": "<p>Video is heavy: a minute of HD can be 20–50 MB. Real sites use streaming formats (HLS, which iPhones play natively, or DASH) that adapt quality to the connection, usually via a video platform or CDN (Mux, Cloudflare Stream, YouTube).</p>\n<p>WebVTT captions are plain text: a header line <code>WEBVTT</code>, then cues like <code>00:00:01.000 --&gt; 00:00:04.000</code> and their text. You can write them by hand or generate them with speech-to-text tools.</p>\n<p>Autoplaying video with sound is blocked by browsers because users hate it. Muted autoplaying background videos are allowed, but respect <code>prefers-reduced-motion</code> (Level 6) and the user's data plan.</p>",
"terms": [
[
"video / audio",
"Native media players."
],
[
"source",
"An alternative media file the browser can choose."
],
[
"track",
"Captions, subtitles or descriptions in WebVTT."
],
[
"poster",
"The image shown before a video plays."
],
[
"iframe",
"Embeds another web page."
]
],
"mistakes": [
"Videos without captions.",
"Autoplay with sound.",
"Iframes without a title."
],
"recap": [
"video/audio with controls and several sources.",
"Captions with track and WebVTT.",
"playsinline for iPhones; autoplay only when muted.",
"Title and lazy-load iframes."
],
"qs": [
{
"q": "How many sources does this video offer?",
"w": "The browser picks the first it supports.",
"v": "$$(\"source\").length",
"c": "<video><source src=\"a.webm\"><source src=\"a.mp4\"></video>",
"a": "2"
},
{
"q": "Does this video show controls?",
"w": "Add the controls attribute.",
"v": "String($(\"video\").controls)",
"c": "<video src=\"a.mp4\"></video>",
"a": "false"
},
{
"q": "Which element adds captions to a video?",
"w": "In WebVTT format.",
"o": [
"track",
"caption",
"subtitle"
],
"a": 0
},
{
"q": "What does autoplay usually require?",
"w": "Browsers block autoplay with sound.",
"o": [
"muted",
"loop",
"controls"
],
"a": 0
},
{
"q": "Which attribute keeps a video inline on iPhone instead of fullscreen?",
"w": "Important for background or demo videos.",
"a": "playsinline"
},
{
"q": "What should every iframe have for screen readers?",
"w": "It names the embedded content.",
"o": [
"A title",
"A border",
"A poster"
],
"a": 0
}
]
},
{
"t": "Accessibility foundations",
"m": 16,
"b": "<p><strong>Accessibility</strong> (a11y) means people can use your site regardless of disability: blindness and low vision, deafness, motor impairments, cognitive differences, or temporary limits like a broken arm or bright sunlight. About one in four adults has some disability, and accessible sites are better for everyone.</p>\n<p>Most accessibility comes from writing correct HTML:</p>\n<ul><li><strong>Semantics</strong>: real headings, landmarks, lists, tables, buttons and links, so assistive technology can describe the page.</li><li><strong>Text alternatives</strong>: alt text for images, captions for video, labels for every control.</li><li><strong>Keyboard access</strong>: everything works with Tab, Enter, Space and arrows. Native buttons, links and controls do this automatically; a <code>&lt;div onclick&gt;</code> does not.</li><li><strong>Language</strong>: <code>lang</code> on html (and on passages in other languages).</li><li><strong>Order</strong>: the HTML order should match the visual and reading order.</li></ul>\n<p>The <strong>WCAG</strong> guidelines (Web Content Accessibility Guidelines) define testable criteria; level AA is the common legal and industry target. The first rule of ARIA: if a native HTML element does the job, use it instead of adding ARIA attributes.</p>",
"ex": "<main>\n  <h1>Settings</h1>\n  <div onclick=\"alert('Saved')\" style=\"background:#ddd;padding:8px;display:inline-block\">Save (bad: a div)</div>\n  <button type=\"button\" onclick=\"this.textContent = 'Saved!'\">Save (good: a button)</button>\n  <p>Press Tab: focus skips the div but lands on the button, and Enter or Space activates it.</p>\n  <p lang=\"es\">Hola, ¿cómo estás?</p>\n</main>",
"task": "<p>Fix the accessibility problems in this snippet: the image needs alt text <code>Progress chart showing squat rising from 225 to 275 lb</code>; the clickable div must become a real <code>button</code> (type button, same text); the search input needs a label <code>Search exercises</code>; and the page section heading should be an <code>h2</code> instead of a bold paragraph.</p>",
"st": "<p><b>Progress</b></p>\n<img src=\"chart.png\">\n<div class=\"btn\" onclick=\"share()\">Share</div>\n<input type=\"search\" placeholder=\"Search exercises\">",
"ck": "assert($(\"h2\") && $(\"h2\").textContent.trim() === \"Progress\" && !$(\"p b\"), \"Turn the bold paragraph into <h2>Progress</h2>.\");\nassert($(\"img\").getAttribute(\"alt\") === \"Progress chart showing squat rising from 225 to 275 lb\", \"Give the image the exact alt text from the task.\");\nassert(!$(\"div.btn, div[onclick]\"), \"Replace the clickable div.\");\nconst b = $$(\"button\").find((x) => x.textContent.trim() === \"Share\");\nassert(b && b.type === \"button\", \"Use <button type=\\\"button\\\">Share</button>.\");\nconst s = $('input[type=\"search\"]');\nassert(s && s.labels.length && s.labels[0].textContent.trim() === \"Search exercises\", \"Label the search input: Search exercises.\");",
"h": "<label for=\"q\">Search exercises</label> <input type=\"search\" id=\"q\" ...>",
"s": "<h2>Progress</h2>\n<img src=\"chart.png\" alt=\"Progress chart showing squat rising from 225 to 275 lb\">\n<button type=\"button\" onclick=\"share()\">Share</button>\n<label for=\"q\">Search exercises</label>\n<input type=\"search\" id=\"q\" placeholder=\"e.g. squat\">",
"deeper": "<p>Test with real tools: navigate with only the keyboard; turn on VoiceOver (<code>⌘ F5</code> on Mac, Settings → Accessibility on iPhone); run Lighthouse or axe DevTools in Chrome; zoom to 200%. Automated tools catch only about a third of issues, so manual testing matters.</p>\n<p>Many countries legally require accessibility (ADA in the US, the European Accessibility Act from 2025, AODA in Ontario), and lawsuits over inaccessible websites are common. More importantly, it's the difference between someone being able to buy, book or learn on your site, or not.</p>\n<p>Captions, keyboard shortcuts and good contrast are \"curb cuts\": built for disabled users, used by everyone.</p>",
"terms": [
[
"accessibility (a11y)",
"Making sites usable by people with disabilities."
],
[
"assistive technology",
"Screen readers, switch devices, magnifiers and similar."
],
[
"WCAG",
"The Web Content Accessibility Guidelines."
],
[
"keyboard access",
"Everything usable without a mouse."
],
[
"first rule of ARIA",
"Prefer native HTML elements over ARIA attributes."
]
],
"mistakes": [
"Clickable divs and spans instead of buttons and links.",
"Missing alt text and labels.",
"Visual order that differs from HTML order."
],
"recap": [
"Semantic HTML gives most accessibility for free.",
"Text alternatives for images, media and controls.",
"Everything must work by keyboard.",
"Aim for WCAG AA; test manually too."
],
"qs": [
{
"q": "Can a keyboard user Tab to this element?",
"w": "Divs aren't focusable by default.",
"v": "String($(\"div\").tabIndex >= 0)",
"c": "<div onclick=\"go()\">Go</div>",
"a": "false"
},
{
"q": "Can a keyboard user Tab to this element?",
"w": "Buttons are focusable and keyboard-operable.",
"v": "String($(\"button\").tabIndex >= 0)",
"c": "<button>Go</button>",
"a": "true"
},
{
"q": "What does WCAG stand for?",
"w": "AA is the usual target.",
"a": "Web Content Accessibility Guidelines"
},
{
"q": "What's the first rule of ARIA?",
"w": "Native elements are accessible by default.",
"o": [
"Use a native HTML element if one does the job",
"Add ARIA to every element",
"Avoid HTML forms"
],
"a": 0
},
{
"q": "Which conformance level is the common legal target?",
"w": "AAA is aspirational for whole sites.",
"o": [
"AA",
"A",
"AAA"
],
"a": 0
},
{
"q": "Roughly what share of automated accessibility checks can find all issues?",
"w": "Test with keyboard and screen readers.",
"o": [
"About a third of issues; manual testing is still needed",
"All issues",
"None"
],
"a": 0
}
]
},
{
"t": "Metadata and the head in depth",
"m": 12,
"b": "<p>The head holds metadata that browsers, search engines and social apps read:</p>\n<pre><code>&lt;meta name=\"description\" content=\"Free, structured workouts for busy students.\"&gt;\n&lt;link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\"&gt;\n&lt;link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\"&gt;\n&lt;link rel=\"stylesheet\" href=\"styles.css\"&gt;\n&lt;meta name=\"theme-color\" content=\"#e34c26\"&gt;\n&lt;meta property=\"og:title\" content=\"Code Path\"&gt;\n&lt;meta property=\"og:image\" content=\"https://example.com/share.png\"&gt;\n&lt;link rel=\"canonical\" href=\"https://example.com/workouts\"&gt;</code></pre>\n<ul><li><strong>description</strong>: often shown under your title in search results.</li><li><strong>icons</strong>: the favicon in tabs and the icon when saved to an iPhone home screen.</li><li><strong>Open Graph</strong> (<code>og:</code>) tags: the title, description and image when your link is shared in Messages, WhatsApp, Slack or social media.</li><li><strong>canonical</strong>: the preferred URL when the same content is reachable at several.</li><li><strong>theme-color</strong>: tints the browser UI on phones.</li></ul>",
"ex": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Recomp Tracker · Log workouts and macros</title>\n  <meta name=\"description\" content=\"Track lifts, body composition and nutrition in one simple app.\">\n  <meta name=\"theme-color\" content=\"#1f6f5c\">\n  <meta property=\"og:title\" content=\"Recomp Tracker\">\n  <meta property=\"og:description\" content=\"Track lifts, body composition and nutrition.\">\n</head>\n<body>\n  <h1>Recomp Tracker</h1>\n  <p>Metadata lives in the head: you can't see it here, but search engines and share previews can.</p>\n</body>\n</html>",
"task": "<p>Add metadata to this page's head: a description <code>Simple high-protein recipes for students.</code>, a favicon link to <code>/icon.svg</code> (type <code>image/svg+xml</code>), a stylesheet link to <code>styles.css</code>, and Open Graph tags <code>og:title</code> = <code>Fit Kitchen</code> and <code>og:image</code> = <code>https://example.com/share.png</code>.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Fit Kitchen</title>\n</head>\n<body><h1>Fit Kitchen</h1></body>\n</html>",
"ck": "const m = (sel) => document.head.querySelector(sel);\nassert(m('meta[name=\"description\"]') && m('meta[name=\"description\"]').content === \"Simple high-protein recipes for students.\", \"Add the description meta with the exact text.\");\nassert(m('link[rel=\"icon\"]') && m('link[rel=\"icon\"]').getAttribute(\"href\") === \"/icon.svg\" && m('link[rel=\"icon\"]').type === \"image/svg+xml\", \"Add <link rel=\\\"icon\\\" href=\\\"/icon.svg\\\" type=\\\"image/svg+xml\\\">.\");\nassert(m('link[rel=\"stylesheet\"]') && m('link[rel=\"stylesheet\"]').getAttribute(\"href\") === \"styles.css\", \"Link styles.css with rel=\\\"stylesheet\\\".\");\nassert(m('meta[property=\"og:title\"]') && m('meta[property=\"og:title\"]').content === \"Fit Kitchen\", \"Add og:title = Fit Kitchen.\");\nassert(m('meta[property=\"og:image\"]') && m('meta[property=\"og:image\"]').content === \"https://example.com/share.png\", \"Add og:image with the full URL.\");",
"h": "<meta name=\"description\" content=\"...\"> <link rel=\"icon\" ...> <link rel=\"stylesheet\" href=\"styles.css\"> <meta property=\"og:title\" content=\"Fit Kitchen\">",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Fit Kitchen</title>\n  <meta name=\"description\" content=\"Simple high-protein recipes for students.\">\n  <link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\">\n  <link rel=\"stylesheet\" href=\"styles.css\">\n  <meta property=\"og:title\" content=\"Fit Kitchen\">\n  <meta property=\"og:image\" content=\"https://example.com/share.png\">\n</head>\n<body><h1>Fit Kitchen</h1></body>\n</html>",
"deeper": "<p>Open Graph images should be absolute URLs, about 1200 × 630 pixels; test how links preview with tools like opengraph.xyz. Without OG tags, apps guess (often badly) from your page.</p>\n<p>A <strong>web app manifest</strong> (<code>&lt;link rel=\"manifest\" href=\"manifest.webmanifest\"&gt;</code>) plus a service worker turns a site into an installable app, exactly how Code Path and Pip's Science Quest install on your iPad.</p>\n<p>Structured data (JSON-LD in a <code>&lt;script type=\"application/ld+json\"&gt;</code>) describes recipes, events or products to search engines, enabling rich results like star ratings and cooking times (Level 7).</p>",
"terms": [
[
"meta description",
"The page summary search engines may show."
],
[
"favicon",
"The small icon in browser tabs."
],
[
"Open Graph",
"og: tags controlling link previews when shared."
],
[
"canonical URL",
"The preferred address for duplicated content."
],
[
"web app manifest",
"A file that makes a site installable."
]
],
"mistakes": [
"Missing descriptions and share images.",
"Relative URLs in og:image.",
"Putting a stylesheet link in the body."
],
"recap": [
"description, icons, stylesheet links in the head.",
"Open Graph for share previews.",
"canonical and theme-color as needed.",
"A manifest makes sites installable."
],
"qs": [
{
"q": "What is this page's description?",
"w": "Search results may show it.",
"v": "document.querySelector('meta[name=\"description\"]').content",
"c": "<head><meta name=\"description\" content=\"Lift smarter.\"></head>",
"a": "Lift smarter."
},
{
"q": "How many stylesheet links are in the head?",
"w": "The icon link isn't a stylesheet.",
"v": "document.head.querySelectorAll('link[rel=\"stylesheet\"]').length",
"c": "<head><link rel=\"stylesheet\" href=\"a.css\"><link rel=\"icon\" href=\"i.svg\"><link rel=\"stylesheet\" href=\"b.css\"></head>",
"a": "2"
},
{
"q": "Which tags control link previews in Messages and social apps?",
"w": "og:title, og:image, og:description.",
"o": [
"Open Graph (og:) tags",
"The meta keywords tag",
"The h1"
],
"a": 0
},
{
"q": "Which link makes a site installable as an app (with a service worker)?",
"w": "The web app manifest.",
"o": [
"rel=\"manifest\"",
"rel=\"install\"",
"rel=\"app\""
],
"a": 0
},
{
"q": "Which meta tag tints the phone browser's UI?",
"w": "content is a colour.",
"a": "theme-color"
},
{
"q": "Should og:image be a relative or absolute URL?",
"w": "Other apps fetch it from outside your site.",
"o": [
"Absolute",
"Relative"
],
"a": 0
}
]
},
{
"t": "Level project: a gym sign-up page",
"m": 30,
"project": true,
"b": "<p>Build an accessible sign-up page for a gym. Requirements:</p>\n<ul><li>A full document with lang, charset, viewport, a title and a meta description.</li><li>A <code>main</code> containing an <code>h1</code> and a form with <code>method=\"post\"</code>.</li><li>Inside the form: a fieldset <code>Your details</code> with labelled, required inputs for <code>name</code>, <code>email</code> (type email) and <code>birthday</code> (type date).</li><li>A fieldset <code>Plan</code> with three radios named <code>plan</code> (<code>basic</code>, <code>premium</code>, <code>student</code>), one pre-selected.</li><li>A labelled checkbox named <code>terms</code> that is required.</li><li>A submit button.</li><li>A table (with caption and header cells) comparing the three plans' prices.</li></ul>",
"ex": "<form method=\"post\">\n  <fieldset>\n    <legend>Your details</legend>\n    <p><label for=\"n\">Name</label> <input id=\"n\" name=\"name\" required></p>\n  </fieldset>\n  <button>Join</button>\n</form>",
"task": "<p>Build the sign-up page.</p>",
"st": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Join</title>\n</head>\n<body>\n</body>\n</html>",
"ck": "assert(document.documentElement.lang && $('meta[name=\"viewport\"]') && $('meta[name=\"description\"]') && document.title, \"Add lang, the viewport meta, a meta description and a title.\");\nassert($(\"main h1\"), \"Add a main with an h1.\");\nconst f = $(\"main form\");\nassert(f && f.getAttribute(\"method\") === \"post\", \"Add a form with method=\\\"post\\\" inside main.\");\nconst legends = $$(\"form fieldset legend\").map((l) => l.textContent.trim());\nassert(legends.includes(\"Your details\") && legends.includes(\"Plan\"), \"Add fieldsets with the legends Your details and Plan.\");\nfor (const [n, t] of [[\"name\", \"text\"], [\"email\", \"email\"], [\"birthday\", \"date\"]]) {\n  const el = $('form [name=\"' + n + '\"]');\n  assert(el && el.type === t && el.required && el.labels.length, \"Add a labelled, required \" + t + \" input named \" + n + \".\");\n}\nconst radios = $$('input[name=\"plan\"]');\nassert(radios.length === 3 && radios.map((r) => r.value).sort().join() === \"basic,premium,student\" && radios.every((r) => r.type === \"radio\" && r.labels.length), \"Add three labelled radios named plan: basic, premium, student.\");\nassert(radios.filter((r) => r.checked).length === 1, \"Pre-select one plan.\");\nconst terms = $('input[name=\"terms\"]');\nassert(terms && terms.type === \"checkbox\" && terms.required && terms.labels.length, \"Add a labelled, required checkbox named terms.\");\nassert($$(\"form button, form input[type=submit]\").some((b) => b.type === \"submit\"), \"Add a submit button.\");\nassert($(\"table caption\") && $$(\"table th\").length >= 3 && $$(\"table td\").length >= 3, \"Add a pricing table with a caption, header cells and data.\");",
"h": "Work through the requirements in order; the checker reports the next missing piece.",
"s": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Join Iron Peak Gym</title>\n  <meta name=\"description\" content=\"Sign up for Iron Peak Gym: basic, premium and student plans.\">\n</head>\n<body>\n  <main>\n    <h1>Join Iron Peak Gym</h1>\n    <table>\n      <caption>Plans</caption>\n      <thead><tr><th scope=\"col\">Plan</th><th scope=\"col\">Monthly price</th></tr></thead>\n      <tbody>\n        <tr><th scope=\"row\">Basic</th><td>$25</td></tr>\n        <tr><th scope=\"row\">Premium</th><td>$45</td></tr>\n        <tr><th scope=\"row\">Student</th><td>$15</td></tr>\n      </tbody>\n    </table>\n    <form method=\"post\" action=\"/join\">\n      <fieldset>\n        <legend>Your details</legend>\n        <p><label for=\"name\">Name</label> <input id=\"name\" name=\"name\" autocomplete=\"name\" required></p>\n        <p><label for=\"email\">Email</label> <input type=\"email\" id=\"email\" name=\"email\" autocomplete=\"email\" required></p>\n        <p><label for=\"birthday\">Birthday</label> <input type=\"date\" id=\"birthday\" name=\"birthday\" required></p>\n      </fieldset>\n      <fieldset>\n        <legend>Plan</legend>\n        <label><input type=\"radio\" name=\"plan\" value=\"basic\"> Basic</label>\n        <label><input type=\"radio\" name=\"plan\" value=\"premium\" checked> Premium</label>\n        <label><input type=\"radio\" name=\"plan\" value=\"student\"> Student</label>\n      </fieldset>\n      <p><label><input type=\"checkbox\" name=\"terms\" required> I agree to the terms</label></p>\n      <p><button type=\"submit\">Join now</button></p>\n    </form>\n  </main>\n</body>\n</html>",
"deeper": "<p>This page works with no CSS and no JavaScript: keyboard accessible, screen-reader friendly, validated by the browser and submittable. Everything you add from here (styling, scripts) enhances a solid base, the essence of progressive enhancement.</p>\n<p>A real sign-up would also need a privacy notice, server-side validation, protection against spam (honeypot fields, rate limiting) and a confirmation email, tying together your JavaScript and SQL courses.</p>\n<p>Run Lighthouse's accessibility audit on it in Chrome DevTools once it's on your Mac; a score of 100 is achievable with this markup.</p>",
"terms": [
[
"progressive enhancement",
"Building a working base, then enhancing it."
],
[
"fieldset",
"A group of related form controls."
],
[
"required checkbox",
"A checkbox that must be ticked to submit."
],
[
"honeypot",
"A hidden field that catches spam bots."
]
],
"mistakes": [
"Unlabelled radios and checkboxes.",
"Forgetting to pre-select a sensible default plan.",
"A pricing \"table\" built from divs."
],
"recap": [
"Complete document with metadata.",
"Fieldsets, labels, types and validation.",
"A data table for prices.",
"Works without CSS or JavaScript."
],
"mac": "<p>Save the page as <code>Sites/gym/index.html</code>, open it with Live Server, and run Chrome DevTools → Lighthouse → Accessibility. Then use only your keyboard to fill and submit the form, and try VoiceOver (<code>⌘ F5</code>) to hear how it's announced.</p>",
"qs": [
{
"q": "How many required fields does this form have?",
"w": "Two have required.",
"v": "$$(\"[required]\").length",
"c": "<form><input required><input><input type=\"checkbox\" required></form>",
"a": "2"
},
{
"q": "Is this form valid as filled in?",
"w": "The required checkbox isn't ticked.",
"v": "String($(\"form\").checkValidity())",
"c": "<form><input name=\"email\" type=\"email\" required value=\"a@b.co\"><input type=\"checkbox\" name=\"terms\" required></form>",
"a": "false"
},
{
"q": "Which element groups the plan radio buttons with a caption?",
"w": "Screen readers announce the legend.",
"o": [
"fieldset with a legend",
"div with a heading",
"table"
],
"a": 0
},
{
"q": "Which method should a sign-up form use?",
"w": "It creates something and contains personal data.",
"o": [
"POST",
"GET"
],
"a": 0
},
{
"q": "What's a hidden field that catches spam bots called?",
"w": "Bots fill it in; humans don't see it.",
"a": [
"honeypot",
"a honeypot"
]
},
{
"q": "Should the pricing comparison be a table?",
"w": "Rows and columns both mean something.",
"o": [
"Yes, it's tabular data",
"No, tables are deprecated"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "<table><tr><td>1</td><td>2</td></tr><tr><td colspan=\"2\">3</td></tr></table>",
"o": [
"3",
"4",
"2"
],
"a": "3",
"why": "colspan merges, it doesn't add cells.",
"v": "String($$(\"td\").length)"
},
{
"c": "<label for=\"x\">Name</label><input id=\"x\">",
"o": [
"1",
"0",
"2"
],
"a": "1",
"why": "for matches the id.",
"v": "String($(\"input\").labels.length)"
},
{
"c": "<input type=\"number\" min=\"1\" max=\"5\" value=\"9\">",
"o": [
"false",
"true"
],
"a": "false",
"why": "9 is above max.",
"v": "String($(\"input\").checkValidity())"
},
{
"c": "<select><option value=\"a\">Apple</option><option value=\"b\">Banana</option></select>",
"o": [
"a",
"Apple",
"b"
],
"a": "a",
"why": "The first option's value is selected by default.",
"v": "$(\"select\").value"
},
{
"c": "<input type=\"radio\" name=\"p\" checked><input type=\"radio\" name=\"p\" checked>",
"o": [
"1",
"2",
"0"
],
"a": "1",
"why": "Only one radio per group can be checked.",
"v": "String($$(\"input:checked\").length)"
},
{
"c": "<details open><summary>Q</summary><p>A</p></details>",
"o": [
"true",
"false"
],
"a": "true",
"why": "The open attribute.",
"v": "String($(\"details\").open)"
},
{
"c": "<form><button>Save</button><button type=\"button\">Cancel</button></form>",
"o": [
"submit,button",
"button,button",
"submit,submit"
],
"a": "submit,button",
"why": "Buttons default to submit.",
"v": "$$(\"button\").map((b) => b.type).join(\",\")"
},
{
"c": "<input pattern=\"[a-z]+\" value=\"abc1\">",
"o": [
"false",
"true"
],
"a": "false",
"why": "The whole value must match.",
"v": "String($(\"input\").checkValidity())"
},
{
"c": "<input type=\"email\" value=\"\">",
"o": [
"true",
"false"
],
"a": "true",
"why": "Empty is valid unless required.",
"v": "String($(\"input\").checkValidity())"
},
{
"c": "<textarea rows=\"5\">Hi</textarea>",
"o": [
"5",
"2",
"1"
],
"a": "5",
"why": "The rows attribute.",
"v": "String($(\"textarea\").rows)"
}
],
"bugs": [
{
"c": "<label>Email</label>\n<input type=\"email\" id=\"email\">",
"o": "The label must be connected to the input.",
"tip": "",
"fix": "<label for=\"email\">Email</label>\n<input type=\"email\" id=\"email\">",
"v": "$(\"#email\").labels.length === 1"
},
{
"c": "<input type=\"radio\" name=\"plan1\" value=\"basic\"> Basic\n<input type=\"radio\" name=\"plan2\" value=\"premium\"> Premium",
"o": "The two radios should form one group, so choosing one unchooses the other.",
"tip": "",
"fix": "<input type=\"radio\" name=\"plan\" value=\"basic\"> Basic\n<input type=\"radio\" name=\"plan\" value=\"premium\"> Premium",
"v": "$$(\"input\")[0].name === $$(\"input\")[1].name"
},
{
"c": "<form>\n  <input name=\"q\">\n  <button>Show password</button>\n</form>",
"o": "The Show password button shouldn't submit the form.",
"tip": "",
"fix": "<form>\n  <input name=\"q\">\n  <button type=\"button\">Show password</button>\n</form>",
"v": "$(\"button\").type === \"button\""
},
{
"c": "<input type=\"number\" name=\"weight\" min=\"0\" step=\"1\" value=\"182.5\">",
"o": "Weights in half pounds like 182.5 should be valid.",
"tip": "",
"fix": "<input type=\"number\" name=\"weight\" min=\"0\" step=\"0.5\" value=\"182.5\">",
"v": "$(\"input\").checkValidity()"
},
{
"c": "<table>\n  <tr><td><b>Exercise</b></td><td><b>Reps</b></td></tr>\n  <tr><td>Squat</td><td>5</td></tr>\n</table>",
"o": "The headers should be real header cells (th), not bold data cells.",
"tip": "",
"fix": "<table>\n  <tr><th scope=\"col\">Exercise</th><th scope=\"col\">Reps</th></tr>\n  <tr><td>Squat</td><td>5</td></tr>\n</table>",
"v": "$$(\"th\").length === 2"
},
{
"c": "<input name=\"email\" type=\"email\">\n<p>Email is required.</p>",
"o": "The browser should enforce that email is required.",
"tip": "",
"fix": "<input name=\"email\" type=\"email\" required>\n<p>Email is required.</p>",
"v": "$(\"input\").required === true"
},
{
"c": "<video src=\"clip.mp4\"></video>",
"o": "Users need play/pause controls.",
"tip": "",
"fix": "<video src=\"clip.mp4\" controls></video>",
"v": "$(\"video\").controls === true"
},
{
"c": "<span onclick=\"save()\">Save</span>",
"o": "Make it a real button so keyboard users can reach and activate it.",
"tip": "",
"fix": "<button type=\"button\" onclick=\"save()\">Save</button>",
"v": "$(\"button\") !== null && $(\"button\").textContent === \"Save\" && $(\"span\") === null"
}
]
});
