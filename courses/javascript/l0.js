/* generated from course-src/javascript/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Foundations",
"blurb": "Printing, text, numbers, variables, types, decisions and loops: the building blocks of every JavaScript program. No experience needed.",
"lessons": [
{
"t": "What JavaScript is",
"m": 10,
"b": "<p>A program is a list of instructions a computer follows exactly. A <strong>programming language</strong> is a precise way to write those instructions so both people and computers can read them.</p>\n<p><strong>JavaScript</strong> is the language of the web. Every browser (Safari, Chrome, Firefox) has a JavaScript engine built in, so every interactive web page you've used, from menus that slide open to apps like Google Docs, runs JavaScript. With <strong>Node.js</strong> it also runs outside the browser: servers, command-line tools, even desktop apps like VS Code are written in it.</p>\n<ul><li>JavaScript runs your instructions <strong>top to bottom</strong>, one statement at a time.</li><li>A <strong>statement</strong> is one instruction. Statements usually end with a semicolon <code>;</code>.</li><li><code>console.log(...)</code> prints a value. You'll use it constantly to see what your code is doing.</li></ul>\n<p>Despite the name, JavaScript has nothing to do with Java. The name was a 1995 marketing decision. Its official standard is called <strong>ECMAScript</strong>, and a new edition comes out every year.</p>\n<p>Press <strong>Run</strong> on the example. Then change the words and run it again. You can't break anything here.</p>",
"ex": "console.log(\"Hello, Nigel!\");\nconsole.log(\"JavaScript runs one statement at a time.\");",
"task": "<p>Print exactly: <code>I am learning JavaScript</code></p>",
"st": "// Write your line below. Lines starting with // are comments: JavaScript ignores them.",
"ck": "assert(out.trim() !== \"\", \"Nothing was printed yet. Use console.log().\");\nassert(out.trim() === \"I am learning JavaScript\", \"Close! The output must match exactly, including capitals: I am learning JavaScript\");",
"h": "Copy the shape of the example: console.log(\"your words here\");",
"s": "console.log(\"I am learning JavaScript\");",
"deeper": "<p>JavaScript was created by Brendan Eich at Netscape in 1995, famously in about ten days, to make web pages interactive. It has grown into one of the most used languages in the world: it is the only language that runs natively in every browser.</p>\n<p>Your code doesn't run directly on the processor. A <strong>JavaScript engine</strong> reads it, compiles it to machine code on the fly (a \"just-in-time\" compiler), and runs it. Chrome and Node.js use Google's V8 engine; Safari uses Apple's JavaScriptCore. That's why the same code works on your iPad, your Mac and a server.</p>\n<p><code>console</code> is an object the environment gives you, and <code>log</code> is one of its methods. In a browser, output goes to the developer console; in Node.js it goes to Terminal; in this app it goes to the output box.</p>",
"terms": [
[
"program",
"A list of instructions a computer follows exactly."
],
[
"statement",
"One complete instruction, usually ending with a semicolon."
],
[
"JavaScript engine",
"The program that reads and runs JavaScript (V8 in Chrome and Node, JavaScriptCore in Safari)."
],
[
"Node.js",
"A way to run JavaScript outside the browser, on your Mac or a server."
],
[
"ECMAScript",
"The official name of the JavaScript standard, updated every year."
]
],
"mistakes": [
"Thinking JavaScript is related to Java. They're different languages with different designs.",
"Writing Console.log or console.Log. JavaScript is case-sensitive: it must be console.log.",
"Forgetting the quotes around text, so JavaScript tries to treat the words as code."
],
"recap": [
"A program is a precise list of instructions, run top to bottom.",
"JavaScript runs in every browser, and on computers and servers through Node.js.",
"console.log() prints a value so you can see it.",
"JavaScript is case-sensitive."
],
"mac": "<p>If you've followed the setup on the <a href=\"#mac\">On your Mac</a> page, create <code>hello.js</code> in VS Code with one <code>console.log</code> line and run it in Terminal with <code>node hello.js</code>. Then open your browser's console (<code>⌥ ⌘ J</code> in Chrome) and type the same line there. Same language, two places.</p>",
"qs": [
{
"q": "What is the second line printed?",
"w": "Each console.log prints on its own line.",
"p": 1,
"pl": "2",
"c": "console.log(\"Hi\");\nconsole.log(\"there\");",
"a": "there"
},
{
"q": "Which company's browser first shipped JavaScript, in 1995?",
"w": "Brendan Eich created it at Netscape.",
"o": [
"Netscape",
"Microsoft",
"Apple",
"Google"
],
"a": 0
},
{
"q": "What is the official name of the JavaScript standard?",
"w": "New editions (ES2015, ES2024...) come out yearly.",
"a": [
"ECMAScript",
"ES"
]
},
{
"q": "Which line prints text correctly?",
"w": "Lowercase console.log, with the text in quotes.",
"o": [
"Console.log(\"Hi\");",
"console.log(Hi);",
"console.log(\"Hi\");",
"console.print(\"Hi\");"
],
"a": 2
},
{
"q": "What lets you run JavaScript outside the browser, in Terminal on your Mac? (Type its name.)",
"w": "Node.js runs JavaScript on computers and servers.",
"a": [
"Node.js",
"Node",
"nodejs"
]
},
{
"q": "Is JavaScript case-sensitive?",
"w": "console.log and Console.log are different names.",
"o": [
"Yes",
"No",
"Only for variable names"
],
"a": 0
}
]
},
{
"t": "Text: strings",
"m": 10,
"b": "<p>A piece of text is called a <strong>string</strong>. You can write strings three ways:</p>\n<ul><li>Double quotes: <code>\"hello\"</code></li><li>Single quotes: <code>'hello'</code></li><li>Backticks: <code>`hello`</code> (template literals, which can do extra tricks you'll meet soon)</li></ul>\n<p>Pick one style and start and end with the same mark. Many teams use double quotes; that's what this course does.</p>\n<p>Working with strings:</p>\n<ul><li><code>+</code> joins strings: <code>\"Hot\" + \"dog\"</code> → <code>Hotdog</code></li><li><code>.length</code> counts characters: <code>\"JavaScript\".length</code> → <code>10</code></li><li><code>.repeat(n)</code> repeats: <code>\"ha\".repeat(3)</code> → <code>hahaha</code></li><li><code>.toUpperCase()</code> and <code>.toLowerCase()</code> change case.</li></ul>\n<p>Spaces are characters too. <code>\"Good\" + \"morning\"</code> gives <code>Goodmorning</code>; you need <code>\"Good \" + \"morning\"</code> for a space.</p>\n<p>To put a quote mark inside a string, use the other kind of quotes (<code>\"It's fine\"</code>) or a backslash: <code>'It\\'s fine'</code>. <code>\\n</code> inside a string means \"new line\".</p>",
"ex": "console.log(\"Hot\" + \"dog\");\nconsole.log(\"ha\".repeat(3));\nconsole.log(\"JavaScript\".length);\nconsole.log(\"quiet\".toUpperCase());\nconsole.log(\"Line one\\nLine two\");",
"task": "<p>Use <code>.repeat()</code> to print <code>GoGoGo</code>, typing <code>\"Go\"</code> only once.</p>",
"st": "",
"ck": "assert(out.trim() === \"GoGoGo\", \"The output should be exactly GoGoGo\");\nassert(src.includes(\"repeat\"), \"Use .repeat() to do the repeating\");\nassert((src.match(/Go/g) || []).length === 1, \"Type \\\"Go\\\" only once and let .repeat() do the rest\");",
"h": "console.log(\"Go\".repeat(3));",
"s": "console.log(\"Go\".repeat(3));",
"deeper": "<p>JavaScript strings are <strong>immutable</strong>: methods like <code>toUpperCase()</code> never change the original string; they return a new one. That's why you'll always see their result being printed or saved.</p>\n<p><code>.length</code> has no brackets because it's a <strong>property</strong> (a stored fact about the string), while <code>.repeat()</code> and <code>.toUpperCase()</code> are <strong>methods</strong> (actions, called with brackets).</p>\n<p>Under the hood, strings are sequences of UTF-16 code units. Most characters count as 1, but some emoji count as 2: <code>\"😀\".length</code> is <code>2</code>. You'll see how to count characters properly in Level 1.</p>",
"terms": [
[
"string",
"A piece of text, written in quotes."
],
[
"concatenation",
"Joining strings with +."
],
[
"property",
"A stored fact about a value, read without brackets, like .length."
],
[
"method",
"An action a value can do, called with brackets, like .toUpperCase()."
],
[
"escape sequence",
"A backslash code inside a string, like \\n for a new line."
]
],
"mistakes": [
"Mixing quote types: \"hello' is not a complete string.",
"Forgetting spaces when joining: \"Good\" + \"morning\" gives Goodmorning.",
"Writing .length() with brackets. It's a property, so no brackets."
],
"recap": [
"Strings can use \"double\", 'single' or `backtick` quotes.",
"+ joins strings; .repeat(n) repeats them.",
".length counts characters.",
"String methods return new strings; the original never changes."
],
"qs": [
{
"q": "What does this print?",
"w": "+ joins strings with nothing in between.",
"p": 1,
"c": "console.log(\"Java\" + \"Script\");",
"a": "JavaScript"
},
{
"q": "What does this print?",
"w": "C, o, d, e: four characters.",
"p": 1,
"c": "console.log(\"Code\".length);",
"a": "4"
},
{
"q": "What does this print?",
"w": "repeat runs first, then the ! is joined on.",
"p": 1,
"c": "console.log(\"ab\".repeat(2) + \"!\");",
"o": [
"abab!",
"ab ab!",
"ab!ab!"
],
"a": 0
},
{
"q": "Which needs no brackets because it's a property, not a method?",
"w": ".length is a stored fact; methods are called with ().",
"o": [
"toUpperCase",
"repeat",
"length"
],
"a": 2
},
{
"q": "What does this print?",
"w": "Strings are immutable. toUpperCase() returned a new string that was thrown away.",
"p": 1,
"c": "const word = \"hello\";\nword.toUpperCase();\nconsole.log(word);",
"a": "hello"
},
{
"q": "What two characters inside a string start a new line?",
"w": "\\n is the newline escape sequence.",
"a": "\\n"
}
]
},
{
"t": "Numbers and math",
"m": 10,
"b": "<p>Numbers don't use quotes. <code>5</code> is a number; <code>\"5\"</code> is a string that happens to look like a number. That difference matters a lot in JavaScript.</p>\n<p>JavaScript is a good calculator:</p>\n<ul><li><code>+ - * /</code> add, subtract, multiply, divide. <code>/</code> gives decimals: <code>7 / 2</code> → <code>3.5</code></li><li><code>%</code> gives the remainder: <code>7 % 2</code> → <code>1</code></li><li><code>**</code> is \"to the power of\": <code>2 ** 3</code> → <code>8</code></li><li><code>Math.floor(7 / 2)</code> rounds down → <code>3</code>; <code>Math.round</code> rounds to the nearest whole number.</li></ul>\n<p>JavaScript has a single number type for both whole numbers and decimals. It follows normal math order: brackets first, then <code>**</code>, then <code>* / %</code>, then <code>+ -</code>.</p>\n<p>Watch out for <code>+</code>: with two numbers it adds, but if either side is a string it <em>joins</em>: <code>\"5\" + 1</code> → <code>\"51\"</code>. The other operators convert strings to numbers: <code>\"5\" * 2</code> → <code>10</code>. You'll learn to control this in the types lesson.</p>",
"ex": "console.log(7 + 3);\nconsole.log(7 / 2);\nconsole.log(7 % 2);\nconsole.log(2 ** 10);\nconsole.log(Math.floor(7 / 2));\nconsole.log((2 + 3) * 4);\nconsole.log(\"5\" + 1);",
"task": "<p>A pizza has 8 slices and 3 friends share it equally. Print two lines: how many <strong>whole</strong> slices each friend gets, then how many slices are <strong>left over</strong>. Use <code>Math.floor</code> and <code>%</code> with the numbers 8 and 3.</p>",
"st": "// Slices each, then slices left over",
"ck": "assert(lines[0] === \"2\", \"First line: whole slices each. Math.floor(8 / 3) gives 2.\");\nassert(lines[1] === \"2\", \"Second line: slices left over. 8 % 3 gives 2.\");\nassert(src.includes(\"%\") && src.includes(\"Math.floor\"), \"Use Math.floor and % rather than typing the answers.\");",
"h": "console.log(Math.floor(8 / 3)); then console.log(8 % 3);",
"s": "console.log(Math.floor(8 / 3));\nconsole.log(8 % 3);",
"deeper": "<p>All JavaScript numbers are 64-bit floating-point values (the IEEE 754 standard). That gives about 15–17 significant digits and means some decimals can't be stored exactly: <code>0.1 + 0.2</code> is <code>0.30000000000000004</code>. Every language using floating point has this, including Python. For money, work in whole cents.</p>\n<p>Integers are exact up to <code>Number.MAX_SAFE_INTEGER</code> (9,007,199,254,740,991). For bigger whole numbers JavaScript has <strong>BigInt</strong>, written with an <code>n</code>: <code>2n ** 64n</code>.</p>\n<p>Special values: dividing by zero gives <code>Infinity</code> rather than an error, and invalid math gives <code>NaN</code> (\"not a number\"), for example <code>\"abc\" * 2</code>. <code>%</code> keeps the sign of the left side: <code>-7 % 3</code> is <code>-1</code>, unlike Python.</p>",
"terms": [
[
"number",
"JavaScript's one numeric type, used for whole numbers and decimals."
],
[
"operator",
"A symbol that does something with values, like + or %."
],
[
"remainder (%)",
"What's left over after dividing."
],
[
"NaN",
"\"Not a Number\": the result of math that makes no sense."
],
[
"BigInt",
"A type for whole numbers beyond the safe number range, written like 10n."
]
],
"mistakes": [
"Putting numbers in quotes, then being surprised when + joins them: \"5\" + 1 is \"51\".",
"Expecting 0.1 + 0.2 to equal exactly 0.3.",
"Forgetting brackets to change order: 2 + 3 * 4 is 14, not 20."
],
"recap": [
"+ - * / % ** do arithmetic; brackets control the order.",
"/ gives decimals; Math.floor rounds down; % gives the remainder.",
"If either side of + is a string, + joins instead of adding.",
"Floating point means some decimals are slightly off."
],
"qs": [
{
"q": "What does this print?",
"w": "/ always does real division.",
"p": 1,
"c": "console.log(10 / 4);",
"a": "2.5"
},
{
"q": "What does this print?",
"w": "10 = 2 × 4 + 2, so the remainder is 2.",
"p": 1,
"c": "console.log(10 % 4);",
"a": "2"
},
{
"q": "What does this print?",
"w": "A string on either side makes + join.",
"p": 1,
"c": "console.log(\"3\" + 4);",
"o": [
"34",
"7",
"Error"
],
"a": 0
},
{
"q": "What does this print?",
"w": "* always converts to numbers.",
"p": 1,
"c": "console.log(\"3\" * 4);",
"a": "12"
},
{
"q": "What does this print?",
"w": "Multiplication happens before addition.",
"p": 1,
"c": "console.log(2 + 3 * 4);",
"o": [
"20",
"14",
"24"
],
"a": 1
},
{
"q": "What special value do you get from \"abc\" * 2? (Type it.)",
"w": "NaN means Not a Number.",
"a": "NaN"
}
]
},
{
"t": "Variables: let and const",
"m": 12,
"b": "<p>A <strong>variable</strong> is a name that holds a value, so you can use it again. You create one with <code>const</code> or <code>let</code>:</p>\n<ul><li><code>const name = \"Nigel\";</code> creates a name whose value <strong>can't be reassigned</strong>.</li><li><code>let score = 0;</code> creates a name you can <strong>change later</strong>: <code>score = 10;</code></li></ul>\n<p>Use <code>const</code> by default and switch to <code>let</code> only when the value needs to change. That way, anyone reading the code knows which values move.</p>\n<p>Updating shortcuts: <code>score = score + 5</code> can be written <code>score += 5</code>. <code>count++</code> adds one; <code>count--</code> subtracts one.</p>\n<p>Naming rules: names can contain letters, digits, <code>_</code> and <code>$</code>, but can't start with a digit or be a keyword like <code>let</code>. JavaScript style is <strong>camelCase</strong>: <code>totalPrice</code>, <code>firstName</code>. Choose names that say what the value means.</p>\n<p>You'll also see <code>var</code> in older code. It's the original way to make variables, with confusing scope rules. Modern code uses <code>let</code> and <code>const</code>; Level 1 shows why.</p>",
"ex": "const name = \"Nigel\";\nlet score = 0;\nconsole.log(name, score);\nscore = score + 10;\nscore += 5;\nscore++;\nconsole.log(\"Score is now\", score);",
"task": "<p>Make a <code>const</code> named <code>pricePerItem</code> set to <code>4</code> and a <code>let</code> named <code>quantity</code> set to <code>3</code>. Then increase <code>quantity</code> by 2 using <code>+=</code>, and print <code>pricePerItem * quantity</code>.</p>",
"st": "// Your variables here",
"ck": "assert(typeof pricePerItem !== \"undefined\", \"Create a const named pricePerItem.\");\nassert(pricePerItem === 4, \"pricePerItem should be 4.\");\nassert(/const\\s+pricePerItem/.test(src), \"Declare pricePerItem with const: it doesn't change.\");\nassert(/let\\s+quantity/.test(src), \"Declare quantity with let: it changes.\");\nassert(src.includes(\"+=\"), \"Increase quantity with +=.\");\nassert(out.trim() === \"20\", \"Print pricePerItem * quantity, which should be 20.\");",
"h": "const pricePerItem = 4; let quantity = 3; quantity += 2; console.log(pricePerItem * quantity);",
"s": "const pricePerItem = 4;\nlet quantity = 3;\nquantity += 2;\nconsole.log(pricePerItem * quantity);",
"deeper": "<p>A variable is a <strong>binding</strong>: a name attached to a value. <code>const</code> means the binding can't be pointed somewhere else. It doesn't freeze the value itself. You'll see in Level 1 that a <code>const</code> array can still have items added, because the name still points to the same array.</p>\n<p>Using a variable before declaring it with <code>let</code> or <code>const</code> is an error (the \"temporal dead zone\"). Reassigning a <code>const</code> throws <code>TypeError: Assignment to constant variable.</code> Both errors are helpful: they catch mistakes early.</p>\n<p>This app runs your code in <strong>strict mode</strong> (as modern JavaScript modules do), so assigning to a name you never declared, like a typo <code>scroe = 5</code>, throws a <code>ReferenceError</code> instead of quietly creating a global variable.</p>",
"terms": [
[
"variable",
"A name that holds a value."
],
[
"const",
"Declares a variable that can't be reassigned."
],
[
"let",
"Declares a variable that can be reassigned."
],
[
"camelCase",
"The JavaScript naming style: lowercase first word, capitals for later words."
],
[
"keyword",
"A word reserved by the language, like let, const or if."
]
],
"mistakes": [
"Using let everywhere. Prefer const unless the value changes.",
"Trying to reassign a const (TypeError).",
"Starting a name with a digit or using spaces: 2ndPlace and first name are invalid."
],
"recap": [
"const for values that don't change, let for values that do.",
"x += 5 means x = x + 5; x++ adds one.",
"Names use camelCase and can't start with a digit.",
"Avoid var in new code."
],
"qs": [
{
"q": "What does this print?",
"w": "(5 + 3) × 2.",
"p": 1,
"c": "let x = 5;\nx += 3;\nx *= 2;\nconsole.log(x);",
"a": "16"
},
{
"q": "What does this print?",
"w": "b got a copy of the number 1; changing a later doesn't affect b.",
"p": 1,
"c": "let a = 1;\nlet b = a;\na = 10;\nconsole.log(b);",
"a": "1"
},
{
"q": "What happens here?",
"w": "const bindings can't be reassigned.",
"c": "const limit = 5;\nlimit = 6;",
"o": [
"limit becomes 6",
"TypeError: Assignment to constant variable.",
"Nothing happens"
],
"a": 1
},
{
"q": "Which is a valid variable name?",
"w": "camelCase, no spaces, can't start with a digit or be a keyword.",
"o": [
"2fast",
"first name",
"firstName",
"let"
],
"a": 2
},
{
"q": "Which keyword should you use by default for a variable that never changes?",
"w": "Prefer const; use let only when reassigning.",
"a": "const"
},
{
"q": "What does this print?",
"w": "++ adds one each time.",
"p": 1,
"c": "let count = 0;\ncount++;\ncount++;\nconsole.log(count);",
"a": "2"
}
]
},
{
"t": "Template literals",
"m": 10,
"b": "<p>Joining text and values with <code>+</code> gets messy: <code>\"Hi \" + name + \", you have \" + n + \" messages\"</code>. <strong>Template literals</strong> fix this. Write the string with backticks and put any value inside <code>${ }</code>:</p>\n<pre><code>const name = \"Nigel\";\nconst n = 3;\nconsole.log(`Hi ${name}, you have ${n} messages`);</code></pre>\n<p>Anything inside <code>${ }</code> is a full <strong>expression</strong>: math, method calls, anything that produces a value: <code>`Total: ${price * qty}`</code>, <code>`${name.toUpperCase()}!`</code>.</p>\n<p>Template literals can also span several lines, keeping the line breaks exactly as you type them.</p>\n<p>To show money with two decimal places, use <code>.toFixed(2)</code>: <code>(4.5).toFixed(2)</code> → <code>\"4.50\"</code>. It returns a string, ready for printing.</p>",
"ex": "const name = \"Nigel\";\nconst items = 3;\nconst price = 4.5;\nconsole.log(`Hi ${name}!`);\nconsole.log(`${items} items cost $${(items * price).toFixed(2)}`);\nconsole.log(`Shouting: ${name.toUpperCase()}`);\nconsole.log(`Line one\nLine two`);",
"task": "<p>Given <code>const city = \"Sacramento\";</code> and <code>const temp = 72;</code>, print exactly <code>It is 72°F in Sacramento.</code> using a template literal.</p>",
"st": "const city = \"Sacramento\";\nconst temp = 72;\n// Print the sentence with a template literal",
"ck": "assert(out.trim() === \"It is 72°F in Sacramento.\", \"Print exactly: It is 72°F in Sacramento.\");\nassert(src.includes(\"`\") && src.includes(\"${temp}\") && src.includes(\"${city}\"), \"Use a template literal with ${temp} and ${city}.\");",
"h": "console.log(`It is ${temp}°F in ${city}.`);",
"s": "const city = \"Sacramento\";\nconst temp = 72;\nconsole.log(`It is ${temp}°F in ${city}.`);",
"deeper": "<p>Template literals were added in ES2015 (often called ES6), the biggest update in JavaScript's history. They're now the normal way to build strings in modern code.</p>\n<p>Under the hood, each <code>${expression}</code> is evaluated and converted to a string, then all the pieces are joined. Objects and arrays convert in sometimes-surprising ways: <code>`${[1, 2]}`</code> gives <code>1,2</code>.</p>\n<p>A <strong>tagged template</strong> puts a function name in front: <code>html`&lt;p&gt;${userText}&lt;/p&gt;`</code>. The function receives the pieces and can process them, for example to escape dangerous characters. Libraries for SQL and HTML use this; you'll write one in Level 3.</p>",
"terms": [
[
"template literal",
"A backtick string that can embed values with ${ }."
],
[
"interpolation",
"Inserting a value into a string."
],
[
"expression",
"Code that produces a value, like 2 + 3 or name.length."
],
[
"toFixed(n)",
"Formats a number with n decimal places, returning a string."
]
],
"mistakes": [
"Using normal quotes with ${}: \"Hi ${name}\" prints the ${name} literally.",
"Forgetting the $ before the braces: `Hi {name}`.",
"Using toFixed and then doing math on the result, which is a string."
],
"recap": [
"Backticks make template literals.",
"${ } inserts any expression's value.",
"They can span multiple lines.",
"toFixed(2) formats money-style decimals (as a string)."
],
"qs": [
{
"q": "What does this print?",
"w": "Each ${ } is evaluated and inserted.",
"p": 1,
"c": "const a = 4;\nconsole.log(`${a} squared is ${a * a}`);",
"a": "4 squared is 16"
},
{
"q": "What does this print?",
"w": "Only backtick strings interpolate.",
"p": 1,
"c": "const name = \"Ada\";\nconsole.log(\"Hi ${name}\");",
"o": [
"Hi ${name}",
"Hi Ada",
"Error"
],
"a": 0
},
{
"q": "What does this print?",
"w": "toFixed(2) keeps two decimal places.",
"p": 1,
"c": "console.log((3.14159).toFixed(2));",
"a": "3.14"
},
{
"q": "Which character starts and ends a template literal?",
"w": "The backtick, usually top-left on your keyboard.",
"o": [
"'",
"\"",
"`"
],
"a": 2
},
{
"q": "What does this print?",
"w": "Text outside ${ } is printed as-is.",
"p": 1,
"c": "const n = 2;\nconsole.log(`${n} + ${n} = ${n + n}`);",
"a": "2 + 2 = 4"
},
{
"q": "What type of value does toFixed return?",
"w": "Formatting turns the number into text.",
"a": [
"string",
"a string"
]
}
]
},
{
"t": "Types and converting them",
"m": 14,
"b": "<p>Every value has a <strong>type</strong>. The <code>typeof</code> operator tells you which:</p>\n<ul><li><code>\"hi\"</code> → <code>\"string\"</code></li><li><code>42</code>, <code>3.5</code> → <code>\"number\"</code></li><li><code>true</code>, <code>false</code> → <code>\"boolean\"</code></li><li><code>undefined</code> → <code>\"undefined\"</code> (a variable with no value yet)</li><li><code>null</code> → <code>\"object\"</code> (a famous historical bug; <code>null</code> means \"deliberately empty\")</li></ul>\n<p>Values often arrive as strings (from forms, files, <code>prompt()</code>), so you'll convert them:</p>\n<ul><li><code>Number(\"42\")</code> → <code>42</code>; <code>Number(\"4.5\")</code> → <code>4.5</code>; <code>Number(\"abc\")</code> → <code>NaN</code></li><li><code>parseInt(\"42px\")</code> → <code>42</code> (reads digits until it hits something else)</li><li><code>String(42)</code> → <code>\"42\"</code></li><li><code>Boolean(0)</code> → <code>false</code></li></ul>\n<p>JavaScript also converts types automatically (<strong>coercion</strong>) in some operations, as you saw with <code>\"5\" + 1</code>. Automatic conversion causes many bugs, so convert explicitly and you'll always know what you have.</p>",
"ex": "console.log(typeof \"hi\", typeof 42, typeof true, typeof undefined);\nconsole.log(Number(\"42\") + 1);\nconsole.log(parseInt(\"42px\"));\nconsole.log(String(7) + String(7));\nconsole.log(Number(\"abc\"));\nconsole.log(typeof null);",
"task": "<p>Two values came from a form as strings: <code>const a = \"19\";</code> and <code>const b = \"23\";</code>. Print their <strong>sum as a number</strong> (<code>42</code>), not <code>1923</code>.</p>",
"st": "const a = \"19\";\nconst b = \"23\";\nconsole.log(a + b); // prints 1923 — fix it",
"ck": "assert(out.trim() === \"42\", \"Convert both to numbers first, so the result is 42.\");\nassert(/Number\\(|parseInt\\(|parseFloat\\(|\\+a|\\+ a/.test(src), \"Convert the strings with Number() (or parseInt).\");",
"h": "console.log(Number(a) + Number(b));",
"s": "const a = \"19\";\nconst b = \"23\";\nconsole.log(Number(a) + Number(b));",
"deeper": "<p>JavaScript has seven <strong>primitive</strong> types: string, number, bigint, boolean, undefined, null and symbol. Everything else (arrays, functions, dates, objects) is an <strong>object</strong>.</p>\n<p><code>typeof null === \"object\"</code> is a bug from the first version of JavaScript that can never be fixed without breaking the web. To check for null, compare directly: <code>value === null</code>.</p>\n<p><code>NaN</code> has type <code>\"number\"</code> and isn't equal to anything, even itself. Test with <code>Number.isNaN(x)</code>. <code>Number(\"\")</code> is <code>0</code>, a classic surprise when validating empty form fields.</p>",
"terms": [
[
"type",
"The kind of value: string, number, boolean and so on."
],
[
"typeof",
"An operator that returns a value's type as a string."
],
[
"coercion",
"JavaScript converting a type automatically."
],
[
"undefined",
"\"No value yet\": a variable that hasn't been given one."
],
[
"null",
"\"Deliberately empty\": a value you set on purpose."
],
[
"primitive",
"A basic, immutable value: string, number, bigint, boolean, undefined, null, symbol."
]
],
"mistakes": [
"Adding form inputs without converting them, so \"19\" + \"23\" gives \"1923\".",
"Using typeof to check for null (it says \"object\").",
"Assuming Number(\"\") is NaN. It's 0."
],
"recap": [
"typeof tells you a value's type.",
"Number(), parseInt() and String() convert explicitly.",
"Automatic coercion causes bugs; convert on purpose.",
"null means deliberately empty; undefined means no value yet."
],
"qs": [
{
"q": "What does this print?",
"w": "There's one number type for whole and decimal values.",
"p": 1,
"c": "console.log(typeof 3.5);",
"a": "number"
},
{
"q": "What does this print?",
"w": "Both convert to numbers, then add.",
"p": 1,
"c": "console.log(Number(\"12\") + Number(\"8\"));",
"a": "20"
},
{
"q": "What does this print?",
"w": "parseInt reads digits until it hits a non-digit.",
"p": 1,
"c": "console.log(parseInt(\"150cm\"));",
"a": "150"
},
{
"q": "What does this print?",
"w": "A historic bug, kept for compatibility.",
"p": 1,
"c": "console.log(typeof null);",
"o": [
"null",
"object",
"undefined"
],
"a": 1
},
{
"q": "What does Number(\"\") return?",
"w": "An empty string converts to 0, which surprises many people.",
"o": [
"NaN",
"0",
"undefined"
],
"a": 1
},
{
"q": "What's the name for JavaScript converting types automatically?",
"w": "Coercion happens with +, ==, if and more.",
"a": [
"coercion",
"type coercion"
]
}
]
},
{
"t": "Comments and readable code",
"m": 8,
"b": "<p>Code is read far more often than it's written, by other people and by you in six months. JavaScript gives you two kinds of <strong>comments</strong>, which the engine ignores:</p>\n<ul><li><code>// one line</code> runs to the end of the line.</li><li><code>/* several lines */</code> can span many lines.</li></ul>\n<p>Good comments explain <em>why</em>, not <em>what</em>. <code>count++; // add one</code> repeats the code. <code>count++; // the header row isn't counted, so start from 1</code> tells the reader something the code can't.</p>\n<p>Readable code habits:</p>\n<ul><li>Clear names: <code>totalPrice</code>, not <code>tp</code>.</li><li>One statement per line, ending with <code>;</code>.</li><li>Consistent indentation (2 spaces is the JavaScript norm).</li><li>Spaces around operators: <code>a + b</code>, not <code>a+b</code>.</li></ul>\n<p>Professional teams let a formatter called <strong>Prettier</strong> handle layout automatically, so nobody argues about spaces.</p>",
"ex": "// Price of a coffee order\nconst pricePerCup = 4.25;\nconst cups = 3;\n\n/* Customers get one free cup\n   when they buy three or more. */\nconst paidCups = cups >= 3 ? cups - 1 : cups;\n\nconsole.log(`Total: $${(pricePerCup * paidCups).toFixed(2)}`);",
"task": "<p>This code works but is hard to read. Rename <code>a</code> to <code>hours</code>, <code>b</code> to <code>rate</code> and <code>c</code> to <code>pay</code>, and add at least one comment. It should still print <code>Pay: $630</code>.</p>",
"st": "const a = 35;\nconst b = 18;\nconst c = a * b;\nconsole.log(`Pay: $${c}`);",
"ck": "assert(out.trim() === \"Pay: $630\", \"It should still print Pay: $630\");\nassert(/\\bhours\\b/.test(src) && /\\brate\\b/.test(src) && /\\bpay\\b/.test(src), \"Rename the variables to hours, rate and pay.\");\nassert(!/const\\s+[abc]\\b/.test(src), \"Replace the single-letter names a, b and c.\");\nassert(/\\/\\/|\\/\\*/.test(src), \"Add at least one comment.\");",
"h": "const hours = 35; const rate = 18; const pay = hours * rate;",
"s": "// Weekly pay for an hourly shift\nconst hours = 35;\nconst rate = 18;\nconst pay = hours * rate;\nconsole.log(`Pay: $${pay}`);",
"deeper": "<p>Semicolons are technically optional in JavaScript thanks to <strong>automatic semicolon insertion</strong>, but its rules have traps: a line starting with <code>(</code> or <code>[</code> can join onto the previous line. Most style guides either always use semicolons or rely on a formatter that handles the edge cases. This course uses them.</p>\n<p><strong>JSDoc</strong> comments (<code>/** ... */</code> above a function) describe parameters and return values. Editors like VS Code read them to show hints and even check types; you'll use them in Level 5.</p>\n<p>Linters such as <strong>ESLint</strong> find likely bugs (unused variables, accidental globals) as you type. Combined with Prettier, they're standard on every professional JavaScript team.</p>",
"terms": [
[
"comment",
"Text the engine ignores, written for human readers."
],
[
"//",
"Starts a one-line comment."
],
[
"/* */",
"Wraps a multi-line comment."
],
[
"Prettier",
"A formatter that lays out code automatically."
],
[
"ESLint",
"A linter that flags likely bugs and style problems."
]
],
"mistakes": [
"Comments that repeat what the code says instead of explaining why.",
"Single-letter names that force readers to guess.",
"Leaving old commented-out code lying around instead of deleting it (version control remembers it)."
],
"recap": [
"// for one line, /* */ for several.",
"Explain why, not what.",
"Clear names, consistent indentation, one statement per line.",
"Formatters and linters keep teams consistent."
],
"qs": [
{
"q": "What does this print?",
"w": "Everything after // on a line is ignored.",
"p": 1,
"c": "// console.log(\"A\");\nconsole.log(\"B\"); // console.log(\"C\");",
"a": "B"
},
{
"q": "Which comment is most useful?",
"w": "Good comments explain why.",
"o": [
"x++; // add one to x",
"x++; // skip the header row in the count",
"x++; // x"
],
"a": 1
},
{
"q": "How many spaces of indentation is the common JavaScript convention?",
"w": "2 spaces is the norm (Prettier's default).",
"a": [
"2",
"two"
]
},
{
"q": "What does this print?",
"w": "The block comment hides the first two lines.",
"p": 1,
"c": "/* console.log(1);\nconsole.log(2); */\nconsole.log(3);",
"o": [
"3",
"1 2 3",
"2 3"
],
"a": 0
},
{
"q": "What tool formats JavaScript automatically so teams don't argue about layout?",
"w": "Prettier rewrites layout consistently.",
"a": "Prettier"
},
{
"q": "Which is the better name for a value holding a shopping cart's total?",
"w": "Names should say what the value means.",
"o": [
"t",
"x1",
"cartTotal"
],
"a": 2
}
]
},
{
"t": "Getting input",
"m": 10,
"b": "<p>Programs get interesting when they respond to the person using them. In a browser, the simplest way to ask a question is <code>prompt()</code>:</p>\n<pre><code>const name = prompt(\"What's your name? \");</code></pre>\n<p>It shows the message, waits for an answer, and gives you back what was typed <strong>as a string</strong>. In this app, answers come from the <strong>Program input</strong> box under the editor: one line per <code>prompt()</code> call.</p>\n<p>Because the answer is always a string, convert it before doing math: <code>const age = Number(prompt(\"Age? \"));</code></p>\n<p>Real web pages rarely use <code>prompt()</code> (it's a plain pop-up box); they use form fields, which you'll build in Level 4. And Node.js reads input differently, with its <code>readline</code> module. But the idea is the same everywhere: input arrives as text, and you convert and check it.</p>",
"ex": "const name = prompt(\"What's your name? \");\nconst age = Number(prompt(\"How old are you? \"));\nconsole.log(`Hi ${name}! Next year you'll be ${age + 1}.`);",
"exIn": "Nigel\n29",
"task": "<p>Ask for a temperature in Celsius with <code>prompt()</code>, convert it to Fahrenheit (<code>c * 9 / 5 + 32</code>) and print <code>Fahrenheit: 212</code> style output. The Program input already contains <code>100</code>.</p>",
"st": "// Ask for Celsius, convert, print \"Fahrenheit: ...\"",
"taskIn": "100",
"ck": "assert(src.includes(\"prompt(\"), \"Use prompt() to read the temperature.\");\nassert(lines[lines.length - 1] === \"Fahrenheit: 212\", \"For 100°C the last line should be Fahrenheit: 212\");\nconst o2 = await runWith(\"0\");\nassert(o2.trim().endsWith(\"Fahrenheit: 32\"), \"For 0°C it should print Fahrenheit: 32. Convert the input with Number() first.\");\nconst o3 = await runWith(\"37\");\nassert(o3.trim().endsWith(\"Fahrenheit: 98.6\"), \"For 37°C it should print Fahrenheit: 98.6\");",
"h": "const c = Number(prompt(\"Celsius? \")); console.log(`Fahrenheit: ${c * 9 / 5 + 32}`);",
"s": "const c = Number(prompt(\"Celsius? \"));\nconsole.log(`Fahrenheit: ${c * 9 / 5 + 32}`);",
"deeper": "<p><code>prompt()</code> returns <code>null</code> if the person presses Cancel, and an empty string if they press OK without typing. Robust code handles both, which is what the next lessons on decisions make possible.</p>\n<p>In Node.js, input from Terminal arrives as a stream of text. The modern way to ask a question is the <code>node:readline/promises</code> module with <code>await rl.question(\"Name? \")</code>. Each Mac mission shows the Node version of what you practised here.</p>\n<p>Never trust input. Anything typed by a person (or sent over the internet) can be empty, the wrong type, or deliberately malicious. Converting, validating and escaping input is a core professional habit you'll keep building through the course.</p>",
"terms": [
[
"input",
"Data that comes into a program from outside."
],
[
"prompt()",
"Asks a question in the browser and returns the answer as a string."
],
[
"validation",
"Checking that input is the right kind of value before using it."
],
[
"readline",
"Node.js's module for reading input from Terminal."
]
],
"mistakes": [
"Doing math on prompt() answers without converting them.",
"Assuming the user typed something sensible.",
"Expecting prompt() to exist in Node.js; it doesn't."
],
"recap": [
"prompt() asks a question and returns a string.",
"Convert answers with Number() before math.",
"Input can be missing or wrong: plan to check it.",
"Node.js uses readline instead of prompt()."
],
"mac": "<p>Node version: save this as <code>temp.js</code> and run <code>node temp.js</code>.</p>\n<pre><code>import readline from \"node:readline/promises\";\nconst rl = readline.createInterface({ input: process.stdin, output: process.stdout });\nconst c = Number(await rl.question(\"Celsius? \"));\nconsole.log(`Fahrenheit: ${c * 9 / 5 + 32}`);\nrl.close();</code></pre>\n<p>Node needs to know the file uses modern <code>import</code>: either name it <code>temp.mjs</code>, or run <code>npm init -y</code> and add <code>\"type\": \"module\"</code> to <code>package.json</code>.</p>",
"qs": [
{
"q": "What type does prompt() always return when the user types something?",
"w": "Input always arrives as text.",
"o": [
"string",
"number",
"whatever they typed"
],
"a": 0
},
{
"q": "With Program input \"5\", what does this print?",
"w": "n is the string \"5\", so + joins.",
"c": "const n = prompt(\"\");\nconsole.log(n + 1);",
"o": [
"6",
"51",
"Error"
],
"a": 1
},
{
"q": "With Program input \"5\", what does this print?",
"w": "Converted first, so + adds.",
"c": "const n = Number(prompt(\"\"));\nconsole.log(n + 1);",
"a": "6"
},
{
"q": "What does prompt() return if the person presses Cancel?",
"w": "null means no answer at all.",
"a": "null"
},
{
"q": "Which Node.js module reads input from Terminal?",
"w": "node:readline (or its promises version).",
"o": [
"prompt",
"readline",
"console"
],
"a": 1
},
{
"q": "What's the professional rule about input from users?",
"w": "All input can be missing, wrong or malicious.",
"o": [
"Never trust it: convert and check it",
"It's always the right type",
"Only check numbers"
],
"a": 0
}
]
},
{
"t": "True, false and comparisons",
"m": 12,
"b": "<p>A <strong>boolean</strong> is a value that's either <code>true</code> or <code>false</code>. Comparisons produce booleans:</p>\n<ul><li><code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code> greater, less, or equal</li><li><code>===</code> \"strictly equal\": same type <em>and</em> same value</li><li><code>!==</code> \"strictly not equal\"</li></ul>\n<p>JavaScript also has <code>==</code> and <code>!=</code>, the \"loose\" versions. They convert types before comparing, which gives surprising answers: <code>\"5\" == 5</code> is <code>true</code>, <code>0 == \"\"</code> is <code>true</code>, <code>null == undefined</code> is <code>true</code>. <strong>Always use <code>===</code> and <code>!==</code></strong>; nearly every style guide requires it.</p>\n<p>Strings compare too: <code>\"apple\" === \"apple\"</code> is <code>true</code>, and <code>&lt;</code> compares alphabetically by character code, so uppercase letters come before lowercase: <code>\"Zebra\" &lt; \"apple\"</code> is <code>true</code>.</p>",
"ex": "console.log(10 > 3);\nconsole.log(5 === 5);\nconsole.log(\"5\" === 5);\nconsole.log(\"5\" == 5);\nconsole.log(3 !== 4);\nconsole.log(\"cat\" < \"dog\");",
"task": "<p>A ride needs riders to be at least 48 inches tall. With <code>const height = 50;</code>, create a <code>const canRide</code> holding the comparison result (a boolean) and print it.</p>",
"st": "const height = 50;\n// const canRide = ...",
"ck": "assert(typeof canRide === \"boolean\", \"canRide should hold a boolean: the result of a comparison.\");\nassert(/>=\\s*48/.test(src), \"Compare with >= 48 (at least 48).\");\nassert(out.trim() === \"true\", \"With height 50, print true.\");",
"h": "const canRide = height >= 48;",
"s": "const height = 50;\nconst canRide = height >= 48;\nconsole.log(canRide);",
"deeper": "<p>The loose equality <code>==</code> follows the \"Abstract Equality Comparison\" algorithm in the spec, with a dozen conversion rules. It's not random, but nobody wants to recall those rules while debugging. The one idiom some codebases allow is <code>x == null</code>, which is true for both <code>null</code> and <code>undefined</code>.</p>\n<p><code>NaN === NaN</code> is <code>false</code>, because NaN isn't equal to anything. <code>Object.is(a, b)</code> is a third equality that treats <code>NaN</code> as equal to itself and distinguishes <code>0</code> from <code>-0</code>.</p>\n<p>String comparison uses UTF-16 code units, not dictionary order. For human-friendly sorting (accents, case, other languages) use <code>a.localeCompare(b)</code>, which you'll use when sorting in Level 2.</p>",
"terms": [
[
"boolean",
"A value that is true or false."
],
[
"comparison operator",
"An operator that compares values and gives a boolean."
],
[
"strict equality (===)",
"Equal in both type and value, with no conversion."
],
[
"loose equality (==)",
"Converts types before comparing; avoid it."
]
],
"mistakes": [
"Using = (assignment) when you mean === (comparison).",
"Using == and getting surprising conversions.",
"Expecting \"Zebra\" < \"apple\" to be false: uppercase sorts first."
],
"recap": [
"Comparisons produce true or false.",
"Use === and !==, never == and !=.",
"= assigns; === compares.",
"Strings compare by character code."
],
"qs": [
{
"q": "What does this print?",
"w": "7 is equal to 7, so >= is true.",
"p": 1,
"c": "console.log(7 >= 7);",
"a": "true"
},
{
"q": "What does this print?",
"w": "Different types, so strict equality is false.",
"p": 1,
"c": "console.log(\"7\" === 7);",
"o": [
"true",
"false",
"Error"
],
"a": 1
},
{
"q": "What does this print?",
"w": "== converts the string first. That's why to avoid it.",
"p": 1,
"c": "console.log(\"7\" == 7);",
"o": [
"true",
"false"
],
"a": 0
},
{
"q": "What does this print?",
"w": "NaN isn't equal to anything, even itself.",
"p": 1,
"c": "console.log(NaN === NaN);",
"a": "false"
},
{
"q": "Which operator checks strict inequality?",
"w": "!== is the strict version of \"not equal\".",
"a": "!=="
},
{
"q": "What does a single = do?",
"w": "= assigns; === compares.",
"o": [
"Compares two values",
"Assigns a value to a variable",
"Checks the type"
],
"a": 1
}
]
},
{
"t": "And, or, not",
"m": 10,
"b": "<p>Combine booleans with <strong>logical operators</strong>:</p>\n<ul><li><code>&amp;&amp;</code> (and): true only if <em>both</em> sides are true.</li><li><code>||</code> (or): true if <em>at least one</em> side is true.</li><li><code>!</code> (not): flips true and false.</li></ul>\n<pre><code>const age = 20, hasTicket = true;\nconst canEnter = age >= 18 &amp;&amp; hasTicket;</code></pre>\n<p>They <strong>short-circuit</strong>: <code>&amp;&amp;</code> stops at the first false side and <code>||</code> stops at the first true side, so the right side may never run. That's useful: <code>user &amp;&amp; user.name</code> only reads <code>.name</code> if <code>user</code> exists.</p>\n<p><code>!</code> binds tightly, so use brackets for clarity: <code>!(a &amp;&amp; b)</code>. When mixing <code>&amp;&amp;</code> and <code>||</code>, brackets make your intent obvious: <code>(isAdmin || isOwner) &amp;&amp; isActive</code>.</p>",
"ex": "const age = 20;\nconst hasTicket = true;\nconsole.log(age >= 18 && hasTicket);\nconsole.log(age < 13 || age > 65);\nconsole.log(!hasTicket);\nconsole.log((age >= 18 || hasTicket) && !false);",
"task": "<p>A store gives free shipping if the order is at least $50 <strong>or</strong> the customer is a member, <strong>and</strong> the address isn't international. Using the given variables, create <code>const freeShipping</code> and print it. (With these values the answer is <code>true</code>.)</p>",
"st": "const orderTotal = 35;\nconst isMember = true;\nconst isInternational = false;\n// const freeShipping = ...",
"ck": "assert(typeof freeShipping === \"boolean\", \"freeShipping should be a boolean.\");\nassert(out.trim() === \"true\", \"With these values, freeShipping is true.\");\nassert(src.includes(\"||\") && src.includes(\"&&\") && src.includes(\"!\"), \"Use ||, && and ! to build the rule.\");",
"h": "const freeShipping = (orderTotal >= 50 || isMember) && !isInternational;",
"s": "const orderTotal = 35;\nconst isMember = true;\nconst isInternational = false;\nconst freeShipping = (orderTotal >= 50 || isMember) && !isInternational;\nconsole.log(freeShipping);",
"deeper": "<p>In JavaScript, <code>&amp;&amp;</code> and <code>||</code> don't just return <code>true</code>/<code>false</code>: they return one of their <em>operands</em>. <code>\"a\" || \"b\"</code> is <code>\"a\"</code>; <code>0 || \"b\"</code> is <code>\"b\"</code>; <code>\"a\" &amp;&amp; \"b\"</code> is <code>\"b\"</code>. This is why <code>const name = input || \"Guest\"</code> works as a default. The next lesson explains which values count as \"true\".</p>\n<p>Precedence: <code>!</code> first, then <code>&amp;&amp;</code>, then <code>||</code>. So <code>a || b &amp;&amp; c</code> means <code>a || (b &amp;&amp; c)</code>. De Morgan's laws help simplify: <code>!(a &amp;&amp; b)</code> equals <code>!a || !b</code>.</p>",
"terms": [
[
"logical operator",
"&& (and), || (or), ! (not)."
],
[
"short-circuit",
"Stopping evaluation as soon as the result is known."
],
[
"operand",
"A value an operator works on."
],
[
"De Morgan's laws",
"!(a && b) is !a || !b, and !(a || b) is !a && !b."
]
],
"mistakes": [
"Writing & or | (single) instead of && or ||; those are bitwise operators.",
"Mixing && and || without brackets and getting the wrong grouping.",
"Writing age > 18 && < 65; each side must be a complete comparison."
],
"recap": [
"&& needs both, || needs one, ! flips.",
"They short-circuit: the right side may not run.",
"&& and || return one of their operands.",
"Use brackets when mixing && and ||."
],
"qs": [
{
"q": "What does this print?",
"w": "&& needs both sides true.",
"p": 1,
"c": "console.log(true && false);",
"a": "false"
},
{
"q": "What does this print?",
"w": "|| needs at least one true side.",
"p": 1,
"c": "console.log(false || true);",
"a": "true"
},
{
"q": "What does this print?",
"w": "5 > 3 is true, and ! flips it.",
"p": 1,
"c": "console.log(!(5 > 3));",
"o": [
"false",
"true"
],
"a": 0
},
{
"q": "What does this print?",
"w": "|| returns the first truthy operand, or the last one.",
"p": 1,
"c": "console.log(\"\" || \"Guest\");",
"a": "Guest"
},
{
"q": "Which correctly checks that age is between 13 and 19?",
"w": "Each side of && must be a full comparison.",
"o": [
"age > 12 && < 20",
"age > 12 && age < 20",
"12 < age < 20"
],
"a": 1
},
{
"q": "Which runs first: && or ||?",
"w": "&& has higher precedence than ||.",
"a": "&&"
}
]
},
{
"t": "If, else if, else",
"m": 14,
"b": "<p>An <code>if</code> statement runs code only when a condition is true:</p>\n<pre><code>if (temperature > 30) {\n  console.log(\"It's hot\");\n} else if (temperature > 15) {\n  console.log(\"It's nice\");\n} else {\n  console.log(\"It's cold\");\n}</code></pre>\n<ul><li>The condition goes in round brackets <code>( )</code>.</li><li>The code to run goes in curly braces <code>{ }</code>, a <strong>block</strong>, indented to show it belongs.</li><li>JavaScript checks each condition top to bottom and runs the <strong>first</strong> block that matches, then skips the rest.</li><li><code>else</code> catches everything that didn't match.</li></ul>\n<p>For a quick choice between two values, use the <strong>ternary operator</strong> <code>condition ? valueIfTrue : valueIfFalse</code>: <code>const label = age >= 18 ? \"adult\" : \"minor\";</code></p>",
"ex": "const score = 84;\nif (score >= 90) {\n  console.log(\"Grade: A\");\n} else if (score >= 80) {\n  console.log(\"Grade: B\");\n} else if (score >= 70) {\n  console.log(\"Grade: C\");\n} else {\n  console.log(\"Keep going!\");\n}\nconst passed = score >= 70 ? \"passed\" : \"not yet\";\nconsole.log(`You ${passed}.`);",
"task": "<p>Read a number with <code>prompt()</code>. Print <code>positive</code>, <code>negative</code> or <code>zero</code>. The Program input contains <code>-4</code>, but your code must work for any number.</p>",
"st": "const n = Number(prompt(\"Number? \"));\n// Print positive, negative or zero",
"taskIn": "-4",
"ck": "assert(lines[lines.length - 1] === \"negative\", \"For -4 the last line should be negative.\");\nassert((await runWith(\"7\")).trim().endsWith(\"positive\"), \"For 7 it should print positive.\");\nassert((await runWith(\"0\")).trim().endsWith(\"zero\"), \"For 0 it should print zero.\");\nassert(/\\bif\\s*\\(/.test(src) && /else/.test(src), \"Use if / else if / else.\");",
"h": "if (n > 0) { ... } else if (n < 0) { ... } else { ... }",
"s": "const n = Number(prompt(\"Number? \"));\nif (n > 0) {\n  console.log(\"positive\");\n} else if (n < 0) {\n  console.log(\"negative\");\n} else {\n  console.log(\"zero\");\n}",
"deeper": "<p>Braces are optional for a single statement (<code>if (x) doThing();</code>), but leaving them out invites bugs when someone adds a second line later. Apple's famous 2014 \"goto fail\" security bug came from exactly this kind of brace-less if in C. Always use braces.</p>\n<p>Order matters when conditions overlap. If you checked <code>score >= 70</code> before <code>score >= 90</code>, a 95 would print \"C\". Put the most specific conditions first, or make the ranges exclusive.</p>\n<p>Deeply nested ifs are hard to read. A common professional technique is the <strong>guard clause</strong>: handle special cases first and exit early, so the main logic isn't buried. You'll use it once you write functions in Level 1.</p>",
"terms": [
[
"condition",
"An expression that's true or false, deciding which code runs."
],
[
"block",
"Code inside { }, run together."
],
[
"else if",
"An extra condition checked only if the previous ones were false."
],
[
"ternary operator",
"condition ? a : b, a short if/else that produces a value."
]
],
"mistakes": [
"Using = instead of === in a condition: if (x = 5) assigns 5 and is always truthy.",
"Ordering overlapping conditions so a broad one catches everything first.",
"Leaving out braces and later adding a second line that isn't actually inside the if."
],
"recap": [
"if runs a block when its condition is true.",
"else if checks more conditions in order; the first match wins.",
"else handles everything left.",
"condition ? a : b picks between two values."
],
"qs": [
{
"q": "What does this print?",
"w": "The first matching branch runs; the rest are skipped.",
"p": 1,
"c": "const x = 15;\nif (x > 10) {\n  console.log(\"big\");\n} else if (x > 5) {\n  console.log(\"medium\");\n} else {\n  console.log(\"small\");\n}",
"a": "big"
},
{
"q": "What does this print?",
"w": "The condition is false, so the second value is used.",
"p": 1,
"c": "const age = 16;\nconsole.log(age >= 18 ? \"adult\" : \"minor\");",
"a": "minor"
},
{
"q": "What does this print?",
"w": "Two separate ifs are both checked. Only else if chains stop at the first match.",
"c": "const t = 25;\nif (t > 10) {\n  console.log(\"warm\");\n}\nif (t > 20) {\n  console.log(\"hot\");\n}",
"o": [
"warm then hot (two lines)",
"warm",
"hot"
],
"a": 0
},
{
"q": "What's wrong with if (x = 5)?",
"w": "Use === to compare.",
"o": [
"Nothing",
"It assigns 5 instead of comparing, so it's always true",
"It's a syntax error"
],
"a": 1
},
{
"q": "What is the condition ? a : b operator called?",
"w": "It's the only operator with three parts.",
"a": [
"ternary",
"ternary operator",
"the ternary operator",
"conditional operator"
]
},
{
"q": "Should you leave out braces on a one-line if?",
"w": "A missing brace caused Apple's \"goto fail\" bug.",
"o": [
"Yes, it's shorter",
"No, always use braces to avoid bugs"
],
"a": 1
}
]
},
{
"t": "Truthy, falsy and smart defaults",
"m": 12,
"b": "<p>An <code>if</code> doesn't need a real boolean. JavaScript treats every value as either <strong>truthy</strong> or <strong>falsy</strong>. Exactly these are falsy:</p>\n<ul><li><code>false</code>, <code>0</code>, <code>-0</code>, <code>0n</code>, <code>\"\"</code> (empty string), <code>null</code>, <code>undefined</code>, <code>NaN</code></li></ul>\n<p><strong>Everything else is truthy</strong>, including <code>\"0\"</code>, <code>\"false\"</code>, empty arrays <code>[]</code> and empty objects <code>{}</code>.</p>\n<p>So <code>if (name)</code> means \"if name isn't empty\". That's handy, but it has a trap: <code>const qty = input || 1</code> replaces a real answer of <code>0</code> with <code>1</code>, because <code>0</code> is falsy.</p>\n<p>Modern JavaScript fixes this with the <strong>nullish coalescing</strong> operator <code>??</code>: <code>a ?? b</code> gives <code>b</code> only when <code>a</code> is <code>null</code> or <code>undefined</code>. So <code>0 ?? 1</code> is <code>0</code>. Use <code>??</code> for defaults; use <code>||</code> when you really mean \"any falsy value\".</p>\n<p><strong>Optional chaining</strong> <code>?.</code> reads a property only if the thing before it exists: <code>user?.address?.city</code> gives <code>undefined</code> instead of crashing when <code>user</code> is missing.</p>",
"ex": "console.log(Boolean(\"\"), Boolean(\"0\"), Boolean(0), Boolean([]));\nconst typed = \"\";\nconsole.log(typed || \"Guest\");\nconst quantity = 0;\nconsole.log(quantity || 1);\nconsole.log(quantity ?? 1);\nconst user = null;\nconsole.log(user?.name);",
"task": "<p><code>settings.volume</code> may be <code>0</code> (muted), a number, or missing. Create <code>const volume</code> that uses <code>settings.volume</code> if it's set, otherwise <code>50</code>, and print it. A volume of <code>0</code> must stay <code>0</code>.</p>",
"st": "const settings = { volume: 0 };\n// const volume = ...",
"ck": "assert(out.trim() === \"0\", \"A volume of 0 should stay 0. || would replace it; use ??.\");\nassert(src.includes(\"??\"), \"Use the ?? operator.\");",
"h": "const volume = settings.volume ?? 50;",
"s": "const settings = { volume: 0 };\nconst volume = settings.volume ?? 50;\nconsole.log(volume);",
"deeper": "<p>The list of falsy values is short and fixed: memorize it and you'll read JavaScript faster. When a condition's intent might be unclear, compare explicitly (<code>if (items.length > 0)</code>) instead of relying on truthiness (<code>if (items.length)</code>). Both work; the first tells the reader what you mean.</p>\n<p><code>??</code> and <code>?.</code> arrived in ES2020 and are now everywhere. There are assignment versions too: <code>a ??= b</code> sets <code>a</code> only if it's null or undefined; <code>a ||= b</code> and <code>a &amp;&amp;= b</code> work similarly.</p>\n<p>You can't mix <code>??</code> with <code>||</code> or <code>&amp;&amp;</code> without brackets; it's a syntax error on purpose, to force you to say which you mean.</p>",
"terms": [
[
"truthy",
"Treated as true in a condition."
],
[
"falsy",
"Treated as false: false, 0, -0, 0n, \"\", null, undefined, NaN."
],
[
"nullish coalescing (??)",
"Uses the right side only when the left is null or undefined."
],
[
"optional chaining (?.)",
"Reads a property only if the value before it isn't null or undefined."
]
],
"mistakes": [
"Using || for a default when 0 or \"\" are valid values.",
"Thinking an empty array [] is falsy. It's truthy.",
"Thinking the string \"0\" is falsy. Only the number 0 is."
],
"recap": [
"Falsy: false, 0, -0, 0n, \"\", null, undefined, NaN. Everything else is truthy.",
"|| falls back on any falsy value; ?? only on null and undefined.",
"?. avoids crashes when something might be missing.",
"Compare explicitly when intent matters."
],
"qs": [
{
"q": "What does this print?",
"w": "\"0\" is a non-empty string, so it's truthy.",
"p": 1,
"c": "console.log(Boolean(\"0\"));",
"a": "true"
},
{
"q": "What does this print?",
"w": "0 isn't null or undefined, so ?? keeps it.",
"p": 1,
"c": "console.log(0 ?? 5);",
"a": "0"
},
{
"q": "What does this print?",
"w": "0 is falsy, so || moves on.",
"p": 1,
"c": "console.log(0 || 5);",
"a": "5"
},
{
"q": "Which is truthy?",
"w": "Empty arrays and objects are truthy.",
"o": [
"\"\"",
"null",
"[]",
"0"
],
"a": 2
},
{
"q": "What does this print?",
"w": "?. gives undefined, then ?? supplies the default.",
"p": 1,
"c": "const user = undefined;\nconsole.log(user?.name ?? \"anonymous\");",
"o": [
"anonymous",
"undefined",
"TypeError"
],
"a": 0
},
{
"q": "What operator gives a default only for null or undefined?",
"w": "Nullish coalescing.",
"a": "??"
}
]
},
{
"t": "Choosing with switch",
"m": 8,
"b": "<p>When you compare one value against many exact options, a <code>switch</code> statement can be clearer than a long <code>else if</code> chain:</p>\n<pre><code>switch (day) {\n  case \"Sat\":\n  case \"Sun\":\n    console.log(\"Weekend\");\n    break;\n  case \"Fri\":\n    console.log(\"Almost there\");\n    break;\n  default:\n    console.log(\"Weekday\");\n}</code></pre>\n<ul><li><code>switch</code> compares using <code>===</code>.</li><li>Each <code>case</code> ends with <code>break</code>. Without it, execution <strong>falls through</strong> into the next case, which is useful for grouping (Sat and Sun above) but a bug when accidental.</li><li><code>default</code> runs when nothing matches.</li></ul>\n<p>For simple value lookups, an object is often even cleaner than a switch (you'll meet objects in Level 1): <code>const prices = { small: 3, large: 5 };</code> then <code>prices[size]</code>.</p>",
"ex": "const day = \"Sun\";\nswitch (day) {\n  case \"Sat\":\n  case \"Sun\":\n    console.log(\"Weekend\");\n    break;\n  case \"Fri\":\n    console.log(\"Almost there\");\n    break;\n  default:\n    console.log(\"Weekday\");\n}",
"task": "<p>Read a traffic light colour with <code>prompt()</code> and print <code>Stop</code> for <code>red</code>, <code>Slow down</code> for <code>yellow</code>, <code>Go</code> for <code>green</code>, and <code>Unknown colour</code> for anything else. Use a <code>switch</code>.</p>",
"st": "const colour = prompt(\"Colour? \");\n// switch here",
"taskIn": "yellow",
"ck": "assert(src.includes(\"switch\"), \"Use a switch statement.\");\nassert(lines[lines.length - 1] === \"Slow down\", \"yellow should print Slow down.\");\nassert((await runWith(\"red\")).trim().endsWith(\"Stop\"), \"red should print Stop.\");\nassert((await runWith(\"green\")).trim().endsWith(\"Go\"), \"green should print Go.\");\nassert((await runWith(\"blue\")).trim().endsWith(\"Unknown colour\"), \"Anything else should print Unknown colour (did you add default?).\");",
"h": "case \"red\": console.log(\"Stop\"); break; ... default: console.log(\"Unknown colour\");",
"s": "const colour = prompt(\"Colour? \");\nswitch (colour) {\n  case \"red\":\n    console.log(\"Stop\");\n    break;\n  case \"yellow\":\n    console.log(\"Slow down\");\n    break;\n  case \"green\":\n    console.log(\"Go\");\n    break;\n  default:\n    console.log(\"Unknown colour\");\n}",
"deeper": "<p>Fall-through is a classic source of bugs, so linters warn when a case doesn't end in <code>break</code>, <code>return</code> or <code>throw</code> unless you add a comment like <code>// falls through</code>.</p>\n<p>Because <code>switch</code> uses <code>===</code>, <code>switch (Number(input))</code> is needed when cases are numbers but input is a string. A neat trick for ranges is <code>switch (true)</code> with <code>case score >= 90:</code>, but most teams find an <code>if</code> chain clearer for ranges.</p>",
"terms": [
[
"switch",
"Compares one value against several exact cases."
],
[
"case",
"One option in a switch."
],
[
"break",
"Leaves the switch (or a loop) immediately."
],
[
"fall-through",
"Running on into the next case when there's no break."
],
[
"default",
"The case that runs when nothing else matches."
]
],
"mistakes": [
"Forgetting break, so several cases run.",
"Comparing a string input against number cases (=== doesn't convert).",
"Using switch for ranges like score >= 90, where if/else is clearer."
],
"recap": [
"switch matches one value against exact cases with ===.",
"End each case with break, unless you mean to group cases.",
"default handles everything else.",
"Objects can replace simple lookup switches."
],
"qs": [
{
"q": "What does this print?",
"w": "case 2 matches and break stops there.",
"p": 1,
"c": "const x = 2;\nswitch (x) {\n  case 1: console.log(\"one\"); break;\n  case 2: console.log(\"two\"); break;\n  default: console.log(\"other\");\n}",
"a": "two"
},
{
"q": "What does this print?",
"w": "No break after case 1, so it falls through into case 2.",
"c": "const x = 1;\nswitch (x) {\n  case 1: console.log(\"one\");\n  case 2: console.log(\"two\"); break;\n  default: console.log(\"other\");\n}",
"o": [
"one then two (two lines)",
"one",
"one two other"
],
"a": 0
},
{
"q": "What does this print?",
"w": "switch uses ===, and \"2\" !== 2.",
"p": 1,
"c": "const x = \"2\";\nswitch (x) {\n  case 2: console.log(\"number two\"); break;\n  default: console.log(\"no match\");\n}",
"o": [
"number two",
"no match"
],
"a": 1
},
{
"q": "Which keyword runs when no case matches?",
"w": "default is the catch-all.",
"a": "default"
},
{
"q": "Which keyword stops execution falling through to the next case?",
"w": "break leaves the switch.",
"a": "break"
},
{
"q": "When is if/else usually better than switch?",
"w": "switch matches exact values.",
"o": [
"For ranges like score >= 90",
"For matching exact strings",
"Never"
],
"a": 0
}
]
},
{
"t": "While loops",
"m": 12,
"b": "<p>A <strong>loop</strong> repeats code. A <code>while</code> loop repeats <em>as long as</em> its condition is true:</p>\n<pre><code>let count = 3;\nwhile (count > 0) {\n  console.log(count);\n  count--;\n}\nconsole.log(\"Liftoff!\");</code></pre>\n<p>Each pass through the loop is called an <strong>iteration</strong>. The condition is checked before every iteration; when it's false, the loop ends and the program continues after it.</p>\n<p>Something inside the loop must eventually make the condition false. If not, you get an <strong>infinite loop</strong>. This app stops runaway code after a few seconds; in a real browser tab, an infinite loop freezes the page.</p>\n<p>Two tools control loops from inside: <code>break</code> leaves the loop immediately, and <code>continue</code> skips to the next iteration.</p>",
"ex": "let count = 3;\nwhile (count > 0) {\n  console.log(count);\n  count--;\n}\nconsole.log(\"Liftoff!\");\n\nlet total = 0;\nlet n = 1;\nwhile (total < 20) {\n  total += n;\n  n++;\n}\nconsole.log(`Reached ${total} after adding 1 to ${n - 1}`);",
"task": "<p>Keep reading numbers with <code>prompt()</code> and adding them up until the user enters <code>0</code>. Then print <code>Total: ...</code>. The Program input contains <code>5</code>, <code>10</code>, <code>2</code>, <code>0</code>.</p>",
"st": "let total = 0;\n// loop until the user enters 0\n\nconsole.log(`Total: ${total}`);",
"taskIn": "5\n10\n2\n0",
"ck": "assert(src.includes(\"while\"), \"Use a while loop.\");\nassert(lines[lines.length - 1] === \"Total: 17\", \"For 5, 10, 2, 0 the last line should be Total: 17\");\nassert((await runWith(\"1\\n1\\n1\\n1\\n0\")).trim().endsWith(\"Total: 4\"), \"For 1,1,1,1,0 it should print Total: 4\");\nassert((await runWith(\"0\")).trim().endsWith(\"Total: 0\"), \"If the first number is 0, the total is 0.\");",
"h": "let n = Number(prompt(\"Number? \")); while (n !== 0) { total += n; n = Number(prompt(\"Number? \")); }",
"s": "let total = 0;\nlet n = Number(prompt(\"Number? \"));\nwhile (n !== 0) {\n  total += n;\n  n = Number(prompt(\"Number? \"));\n}\nconsole.log(`Total: ${total}`);",
"deeper": "<p>A <code>do...while</code> loop checks its condition <em>after</em> each iteration, so the body always runs at least once: <code>do { n = Number(prompt(\"1-10? \")); } while (n &lt; 1 || n &gt; 10);</code>. It's the natural shape for \"keep asking until the answer is valid\".</p>\n<p><code>while (true) { ... break; }</code> is a common, deliberate pattern when the exit point is in the middle of the loop. It's fine as long as every path eventually reaches <code>break</code>.</p>\n<p>Use <code>while</code> when you don't know in advance how many times you'll repeat (until the user quits, until a target is reached). When you do know the count, the <code>for</code> loop in the next lesson is clearer.</p>",
"terms": [
[
"loop",
"Code that repeats."
],
[
"iteration",
"One pass through a loop."
],
[
"infinite loop",
"A loop whose condition never becomes false."
],
[
"break",
"Exits a loop immediately."
],
[
"continue",
"Skips the rest of this iteration and moves to the next."
],
[
"do...while",
"A loop that runs its body at least once, then checks."
]
],
"mistakes": [
"Forgetting to update the variable in the condition, causing an infinite loop.",
"Off-by-one errors: < vs <= decides whether the last value is included.",
"Reading input once before the loop but never again inside it."
],
"recap": [
"while repeats as long as its condition is true.",
"Something inside must eventually make it false.",
"break exits; continue skips to the next iteration.",
"do...while always runs at least once."
],
"qs": [
{
"q": "What is the last line printed?",
"w": "i takes the values 0, 1, 2; at 3 the condition is false.",
"p": 1,
"pl": "last",
"c": "let i = 0;\nwhile (i < 3) {\n  console.log(i);\n  i++;\n}",
"a": "2"
},
{
"q": "How many times does this print \"hi\"?",
"w": "The condition is false from the start.",
"c": "let i = 10;\nwhile (i < 3) {\n  console.log(\"hi\");\n  i++;\n}",
"o": [
"0",
"1",
"10"
],
"a": 0
},
{
"q": "What does this print?",
"w": "1, 3, 9, 27, 81, 243; 243 is not < 100, so the loop stops.",
"p": 1,
"c": "let n = 1;\nwhile (n < 100) {\n  n *= 3;\n}\nconsole.log(n);",
"a": "243"
},
{
"q": "What does this print?",
"w": "break exits as soon as i reaches 4.",
"p": 1,
"c": "let i = 0;\nwhile (true) {\n  i++;\n  if (i === 4) break;\n}\nconsole.log(i);",
"a": "4"
},
{
"q": "Which loop always runs its body at least once?",
"w": "do...while checks the condition after the body.",
"o": [
"while",
"do...while",
"for"
],
"a": 1
},
{
"q": "What's a loop whose condition never becomes false called?",
"w": "Something must change inside the loop.",
"a": [
"infinite loop",
"an infinite loop"
]
}
]
},
{
"t": "For loops",
"m": 12,
"b": "<p>When you know how many times to repeat, use a <code>for</code> loop. It packs the three loop parts into one line:</p>\n<pre><code>for (let i = 1; i &lt;= 5; i++) {\n  console.log(i);\n}</code></pre>\n<ul><li><strong>Start</strong>: <code>let i = 1</code> runs once, before the loop.</li><li><strong>Condition</strong>: <code>i &lt;= 5</code> is checked before each iteration.</li><li><strong>Update</strong>: <code>i++</code> runs after each iteration.</li></ul>\n<p>Counting from 0 is the programming norm (you'll see why with arrays): <code>for (let i = 0; i &lt; 5; i++)</code> runs five times, with <code>i</code> going 0 to 4.</p>\n<p>You can count by other steps (<code>i += 2</code>), count down (<code>i--</code>), and put loops inside loops (<strong>nested</strong> loops) for grids and tables.</p>\n<p>To loop over each character of a string, <code>for...of</code> is simplest: <code>for (const ch of \"hello\") { ... }</code>. You'll use <code>for...of</code> constantly with arrays in Level 1.</p>",
"ex": "for (let i = 1; i <= 5; i++) {\n  console.log(`Rep ${i}`);\n}\nfor (let i = 10; i > 0; i -= 3) {\n  console.log(i);\n}\nfor (const ch of \"JS!\") {\n  console.log(ch);\n}",
"task": "<p>Print the 7 times table from <code>7 x 1 = 7</code> to <code>7 x 10 = 70</code>, one line each, using a <code>for</code> loop.</p>",
"st": "// for loop here",
"ck": "assert(/\\bfor\\s*\\(/.test(src), \"Use a for loop.\");\nassert(lines.length === 10, \"Print exactly 10 lines.\");\nassert(lines[0] === \"7 x 1 = 7\" && lines[9] === \"7 x 10 = 70\", \"Lines should look like 7 x 1 = 7 ... 7 x 10 = 70\");\nassert(lines[4] === \"7 x 5 = 35\", \"Line 5 should be 7 x 5 = 35\");",
"h": "for (let i = 1; i <= 10; i++) { console.log(`7 x ${i} = ${7 * i}`); }",
"s": "for (let i = 1; i <= 10; i++) {\n  console.log(`7 x ${i} = ${7 * i}`);\n}",
"deeper": "<p>Each iteration of a <code>for (let i ...)</code> loop gets its own fresh <code>i</code>. That detail matters when functions created inside the loop remember <code>i</code> later (closures, Level 2); with the old <code>var</code>, they'd all see the final value.</p>\n<p>Any of the three parts can be left out: <code>for (;;)</code> is an infinite loop, equivalent to <code>while (true)</code>. Keep loop headers simple; if the logic is complicated, a <code>while</code> loop is usually easier to read.</p>\n<p>Nested loops multiply: a loop of 1,000 inside a loop of 1,000 runs a million times. You'll learn to reason about this cost (Big-O) in Level 2.</p>",
"terms": [
[
"for loop",
"A loop with start, condition and update in one header."
],
[
"counter",
"A variable that tracks which iteration you're on."
],
[
"nested loop",
"A loop inside another loop."
],
[
"for...of",
"Loops over each item of a string, array or other iterable."
],
[
"off-by-one error",
"Looping one time too many or too few."
]
],
"mistakes": [
"Using <= when you meant <, so the loop runs one extra time.",
"Changing the counter inside the body as well as in the header.",
"Using const for the counter in a classic for loop: i++ can't update a const."
],
"recap": [
"for (start; condition; update) { ... }",
"Counting from 0 with < n runs n times.",
"Count by any step, up or down.",
"for...of loops over each character (and later, each array item)."
],
"qs": [
{
"q": "What is the last line printed?",
"w": "i is 0, 1, 2; each is doubled, so the lines are 0, 2, 4.",
"p": 1,
"pl": "last",
"c": "for (let i = 0; i < 3; i++) {\n  console.log(i * 2);\n}",
"a": "4"
},
{
"q": "How many times does this loop run?",
"w": "0 through 9 is ten iterations.",
"c": "for (let i = 0; i < 10; i++) {}",
"o": [
"9",
"10",
"11"
],
"a": 1
},
{
"q": "What does this print?",
"w": "i is 5, 3, 1; each number is joined onto the string.",
"p": 1,
"c": "let s = \"\";\nfor (let i = 5; i > 0; i -= 2) {\n  s += i;\n}\nconsole.log(s);",
"a": "531"
},
{
"q": "What does this print?",
"w": "Nested loops multiply: 3 × 4.",
"p": 1,
"c": "let count = 0;\nfor (let r = 0; r < 3; r++) {\n  for (let c = 0; c < 4; c++) {\n    count++;\n  }\n}\nconsole.log(count);",
"o": [
"12",
"7",
"3"
],
"a": 0
},
{
"q": "Which loop is simplest for going through each character of a string?",
"w": "for (const ch of text) { ... }",
"a": [
"for...of",
"for of"
]
},
{
"q": "What's looping one time too many or too few called?",
"w": "Usually < vs <= or starting at the wrong number.",
"a": [
"off-by-one error",
"off by one",
"an off-by-one error"
]
}
]
},
{
"t": "Level project: number guessing game",
"m": 25,
"project": true,
"b": "<p>Time to combine everything from Level 0: variables, input, conversion, decisions and loops. You'll build the classic <strong>number guessing game</strong>.</p>\n<p>The rules:</p>\n<ul><li>The secret number is <code>42</code> (in the real game it's random; a fixed number makes it testable).</li><li>Read guesses with <code>prompt()</code>, one per round.</li><li>After each guess print <code>Too low</code>, <code>Too high</code>, or <code>Correct! You got it in N guesses.</code></li><li>Stop when the guess is correct. If the input runs out (prompt returns <code>null</code>), print <code>Game over</code> and stop.</li></ul>\n<p>Plan before coding. Professionals sketch the steps first: <em>set secret; set guesses to 0; repeat: read a guess, stop if there's none, count it, compare, report, stop if correct.</em> Then translate each step into code.</p>\n<p>Making it random: <code>Math.random()</code> gives a decimal from 0 up to (not including) 1, so <code>Math.floor(Math.random() * 100) + 1</code> is a whole number from 1 to 100. Try that on your Mac version.</p>",
"ex": "// A tiny preview: one round of comparing\nconst secret = 42;\nconst guess = 30;\nif (guess < secret) {\n  console.log(\"Too low\");\n} else if (guess > secret) {\n  console.log(\"Too high\");\n} else {\n  console.log(\"Correct!\");\n}",
"task": "<p>Build the game following the rules above. Program input contains <code>50</code>, <code>25</code>, <code>42</code>, so the output ends with <code>Correct! You got it in 3 guesses.</code></p>",
"st": "const secret = 42;\nlet guesses = 0;\n// your game loop here",
"taskIn": "50\n25\n42",
"ck": "assert(lines.includes(\"Too high\") && lines.includes(\"Too low\"), \"Print Too high / Too low after wrong guesses.\");\nassert(lines[lines.length - 1] === \"Correct! You got it in 3 guesses.\", \"For 50, 25, 42 the last line should be: Correct! You got it in 3 guesses.\");\nconst o1 = (await runWith(\"42\")).trim().split(\"\\n\");\nassert(o1[o1.length - 1] === \"Correct! You got it in 1 guesses.\", \"Guessing 42 first should finish in 1 guess.\");\nconst o2 = (await runWith(\"10\\n20\")).trim().split(\"\\n\");\nassert(o2[o2.length - 1] === \"Game over\", \"When input runs out, print Game over.\");\nconst o3 = (await runWith(\"99\\n1\\n60\\n42\")).trim().split(\"\\n\");\nassert(o3[o3.length - 1] === \"Correct! You got it in 4 guesses.\", \"For 99, 1, 60, 42 it should take 4 guesses.\");",
"h": "while (true) { const text = prompt(\"Guess? \"); if (text === null) { console.log(\"Game over\"); break; } guesses++; const g = Number(text); ... }",
"s": "const secret = 42;\nlet guesses = 0;\nwhile (true) {\n  const text = prompt(\"Guess? \");\n  if (text === null) {\n    console.log(\"Game over\");\n    break;\n  }\n  const guess = Number(text);\n  guesses++;\n  if (guess < secret) {\n    console.log(\"Too low\");\n  } else if (guess > secret) {\n    console.log(\"Too high\");\n  } else {\n    console.log(`Correct! You got it in ${guesses} guesses.`);\n    break;\n  }\n}",
"deeper": "<p>This is a real <strong>game loop</strong>: read input, update state, give feedback, repeat until an end condition. Every video game, from Tetris to Fortnite, runs a more elaborate version of the same loop dozens of times per second.</p>\n<p>The best strategy is <strong>binary search</strong>: always guess the middle of the remaining range. For 1 to 100 you never need more than 7 guesses, because each guess halves the possibilities (2<sup>7</sup> = 128). You'll implement binary search properly in Level 2.</p>\n<p>Notice how the fixed secret made the program testable. Separating \"what's random\" from \"what's logic\" is a key professional habit: in tests you replace the random part with a known value.</p>",
"terms": [
[
"game loop",
"Repeatedly read input, update, and respond until the game ends."
],
[
"Math.random()",
"Returns a random decimal from 0 up to, but not including, 1."
],
[
"binary search",
"Halving the search range each step."
],
[
"pseudocode",
"A plain-language plan of the steps, written before the code."
]
],
"mistakes": [
"Counting the guess after the break, so the count is one short.",
"Comparing the string from prompt() with the number secret using ===.",
"Forgetting to handle prompt() returning null, causing an infinite loop."
],
"recap": [
"Plan the steps in plain language first.",
"A while (true) loop with break handles \"repeat until done\".",
"Convert input, count, compare, report.",
"Separate randomness from logic so the logic can be tested."
],
"mac": "<p>On your Mac, make it random and playable in Terminal with <code>readline</code>:</p>\n<pre><code>import readline from \"node:readline/promises\";\nconst rl = readline.createInterface({ input: process.stdin, output: process.stdout });\nconst secret = Math.floor(Math.random() * 100) + 1;\nlet guesses = 0;\nwhile (true) {\n  const guess = Number(await rl.question(\"Guess 1-100: \"));\n  guesses++;\n  if (guess &lt; secret) console.log(\"Too low\");\n  else if (guess &gt; secret) console.log(\"Too high\");\n  else { console.log(`Correct! ${guesses} guesses.`); break; }\n}\nrl.close();</code></pre>\n<p>Challenge: track the best score across rounds and ask \"Play again?\" at the end.</p>",
"qs": [
{
"q": "What range does Math.floor(Math.random() * 10) produce?",
"w": "Math.random() is below 1, so ×10 is below 10; floor gives 0–9.",
"o": [
"1 to 10",
"0 to 9",
"0 to 10"
],
"a": 1
},
{
"q": "Using binary search, what's the most guesses needed for a number from 1 to 100?",
"w": "Each guess halves the range; 2^7 = 128 ≥ 100.",
"o": [
"7",
"10",
"50"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The loop stops on the third guess.",
"p": 1,
"c": "const secret = 7;\nconst guesses = [3, 9, 7];\nlet tries = 0;\nfor (const g of guesses) {\n  tries++;\n  if (g === secret) break;\n}\nconsole.log(tries);",
"a": "3"
},
{
"q": "Why did the task use a fixed secret number instead of a random one?",
"w": "Separating randomness from logic makes code testable.",
"o": [
"So the program's logic can be tested with known answers",
"Because Math.random() doesn't work in browsers",
"To make the game harder"
],
"a": 0
},
{
"q": "What's a plain-language plan of a program's steps called?",
"w": "Write it before the code.",
"a": "pseudocode"
},
{
"q": "What does prompt() return when there's no more input (or the user cancels)?",
"w": "Check for null to stop cleanly.",
"a": "null"
}
]
}
],
"predict": [
{
"c": "console.log(1 + \"2\" + 3);",
"o": [
"123",
"6",
"33"
],
"a": "123",
"why": "Once a string appears, + joins left to right."
},
{
"c": "console.log(10 - \"4\");",
"o": [
"6",
"104",
"NaN"
],
"a": "6",
"why": "- always converts to numbers."
},
{
"c": "let x = 3;\nx **= 2;\nconsole.log(x);",
"o": [
"9",
"6",
"8"
],
"a": "9",
"why": "x = x ** 2."
},
{
"c": "console.log(typeof \"42\");",
"o": [
"string",
"number",
"object"
],
"a": "string",
"why": "Quotes make it a string."
},
{
"c": "console.log(null ?? \"default\");",
"o": [
"default",
"null",
"undefined"
],
"a": "default",
"why": "?? replaces null and undefined."
},
{
"c": "console.log(\"\" || 0 || \"last\");",
"o": [
"last",
"0",
"\"\""
],
"a": "last",
"why": "|| returns the first truthy value, or the last one if none are."
},
{
"c": "let s = \"\";\nfor (let i = 0; i < 3; i++) s += \"ab\";\nconsole.log(s.length);",
"o": [
"6",
"3",
"2"
],
"a": "6",
"why": "Three copies of a 2-character string."
},
{
"c": "const n = 17;\nconsole.log(n % 2 === 0 ? \"even\" : \"odd\");",
"o": [
"odd",
"even",
"1"
],
"a": "odd",
"why": "17 % 2 is 1."
},
{
"c": "console.log(0.1 + 0.2 === 0.3);",
"o": [
"false",
"true"
],
"a": "false",
"why": "Floating-point rounding makes 0.1 + 0.2 slightly more than 0.3."
},
{
"c": "let i = 0;\nwhile (i < 10) i += 4;\nconsole.log(i);",
"o": [
"12",
"10",
"8"
],
"a": "12",
"why": "0, 4, 8, 12; 12 is not < 10."
}
],
"bugs": [
{
"c": "const name = \"Ada\"\nconsole.log(\"Hello, \" + Name);",
"o": "Hello, Ada",
"tip": "JavaScript is case-sensitive.",
"fix": "const name = \"Ada\"\nconsole.log(\"Hello, \" + name);"
},
{
"c": "const a = \"4\";\nconst b = \"5\";\nconsole.log(a + b);",
"o": "9",
"tip": "These came in as strings. Convert them first.",
"fix": "const a = \"4\";\nconst b = \"5\";\nconsole.log(Number(a) + Number(b));"
},
{
"c": "const total = 10;\ntotal += 5;\nconsole.log(total);",
"o": "15",
"tip": "A const can't be reassigned.",
"fix": "let total = 10;\ntotal += 5;\nconsole.log(total);"
},
{
"c": "const qty = 0;\nconst shown = qty || 1;\nconsole.log(shown);",
"o": "0",
"tip": "0 is a valid quantity, but || treats it as missing.",
"fix": "const qty = 0;\nconst shown = qty ?? 1;\nconsole.log(shown);"
},
{
"c": "for (let i = 1; i < 5; i++) {\n  console.log(i);\n}",
"o": "1\n2\n3\n4\n5",
"tip": "It should print 1 to 5. Check the condition.",
"fix": "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}"
},
{
"c": "const day = \"Sat\";\nswitch (day) {\n  case \"Sat\":\n    console.log(\"Weekend\");\n  default:\n    console.log(\"Weekday\");\n}",
"o": "Weekend",
"tip": "A case is missing something at its end.",
"fix": "const day = \"Sat\";\nswitch (day) {\n  case \"Sat\":\n    console.log(\"Weekend\");\n    break;\n  default:\n    console.log(\"Weekday\");\n}"
},
{
"c": "const name = \"Grace\";\nconsole.log(\"Welcome, ${name}!\");",
"o": "Welcome, Grace!",
"tip": "Interpolation only works with one kind of quote.",
"fix": "const name = \"Grace\";\nconsole.log(`Welcome, ${name}!`);"
},
{
"c": "let n = 5;\nlet fact = 1;\nwhile (n > 1) {\n  fact *= n;\n}\nconsole.log(fact);",
"o": "120",
"tip": "Something in the loop never changes. (In the app this one is stopped for you.)",
"fix": "let n = 5;\nlet fact = 1;\nwhile (n > 1) {\n  fact *= n;\n  n--;\n}\nconsole.log(fact);"
}
]
});
