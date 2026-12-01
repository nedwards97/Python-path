/* generated from course-src/rust/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Rust basics",
"blurb": "Your first Rust programs: println! and formatting, variables, mutability and shadowing, integer and float types with explicit conversions and overflow, strings and chars at a first glance, if and match as expressions, loop, while and for with ranges, and functions whose last expression is the result, ending with a shift-pay calculator.",
"lessons": [
{
"t": "What Rust is",
"m": 10,
"b": "<p><strong>Rust</strong> began as Graydon Hoare's side project at Mozilla (around 2006), reached 1.0 in 2015, and has topped Stack Overflow's \"most admired language\" survey every year since. It's used for browsers (Firefox), operating systems (parts of Linux, Windows and Android), cloud infrastructure (AWS Firecracker, Cloudflare), command-line tools and WebAssembly.</p>\n<pre><code>fn main() {                          // execution starts here\n    println!(\"Hello, Nigel!\");       // println! is a macro (note the !)\n}</code></pre>\n<ul><li>Rust compiles to native code as fast as C and C++, but its compiler proves memory safety: no null-pointer crashes, no use-after-free, no data races, all checked before the program runs, with no garbage collector.</li><li>The price is a stricter compiler. Its error messages are famously helpful: read them carefully, they usually tell you the fix.</li><li><code>println!</code> is a <strong>macro</strong> (the <code>!</code>), which lets it check the format string at compile time.</li><li>Statements end with semicolons; code is formatted with <code>rustfmt</code> (4-space indents).</li></ul>",
"ex": "fn main() {\n    println!(\"Hello, Nigel!\");\n    println!(\"Rust compiles to native code.\");\n    println!(\"{} is the answer\", 6 * 7);\n    print!(\"no newline, \");\n    print!(\"until I add one\\n\");\n    let language = \"Rust\";\n    println!(\"Learning {language} in {}\", 2026);\n}",
"task": "<p>Print exactly two lines: <code>I am learning Rust</code> and <code>Edition 2021</code>, using <code>println!</code>, with the number 2021 passed as an argument to a <code>{}</code> placeholder rather than typed inside the text.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/println!\\(/.test(code), \"Use println!.\");\nassert(/println!\\(\\s*\"[^\"]*\\{\\}[^\"]*\"\\s*,\\s*2021\\s*\\)/.test(code), \"Pass 2021 as an argument to a {} placeholder.\");\nassert(out.trim() === \"I am learning Rust\\nEdition 2021\", \"Print exactly:\\nI am learning Rust\\nEdition 2021\");",
"h": "println!(\"Edition {}\", 2021);",
"s": "fn main() {\n    println!(\"I am learning Rust\");\n    println!(\"Edition {}\", 2021);\n}",
"deeper": "<p>Editions (2015, 2018, 2021, 2024) let Rust make small breaking changes to syntax while old code keeps compiling: each crate declares its edition, and crates of different editions work together. This course uses 2021, the edition most code and tutorials target.</p>\n<p>Rust's safety guarantees come from the <strong>ownership</strong> system you'll meet in Level 1. Everything before that looks much like other languages.</p>",
"terms": [
[
"macro",
"Code that generates code at compile time; called with !, like println!."
],
[
"edition",
"A versioned set of language rules a crate opts into."
],
[
"rustc",
"The Rust compiler."
],
[
"memory safety",
"Freedom from bugs like dangling pointers and buffer overflows."
]
],
"mistakes": [
"Forgetting the ! on println!.",
"Compiling without --edition 2021 (rustc defaults to 2015).",
"Ignoring the compiler's suggested fix."
],
"recap": [
"fn main() is the entry point.",
"println! and print! are macros.",
"Placeholders {} and {name}.",
"The compiler checks safety before running."
],
"qs": [
{
"q": "What's printed?",
"w": "Positional and named placeholders.",
"p": 1,
"c": "fn main() {\n    let x = 5;\n    println!(\"{} and {x}\", x + 1);\n}",
"a": "6 and 5"
},
{
"q": "Why does println! end with an exclamation mark?",
"w": "Macros are expanded at compile time.",
"o": [
"It's a macro, not a function",
"It prints loudly",
"It's the unsafe version"
],
"a": 0
},
{
"q": "What's printed?",
"w": "print! adds no newline.",
"p": 1,
"c": "fn main() {\n    print!(\"a\");\n    print!(\"b\");\n    println!(\"c\");\n}",
"a": "abc"
},
{
"q": "Which edition does plain rustc use if you don't pass --edition?",
"w": "Always pass --edition 2021 here.",
"o": [
"2015",
"2021",
"2024"
],
"a": 0
},
{
"q": "Which tool formats Rust code?",
"w": "4-space indents.",
"a": [
"rustfmt",
"cargo fmt"
]
},
{
"q": "How does Rust achieve memory safety without a garbage collector?",
"w": "Zero-cost safety.",
"o": [
"The compiler checks ownership and borrowing rules at compile time",
"It checks every access at run time with a GC",
"It doesn't; it's like C"
],
"a": 0
}
],
"exOut": "Hello, Nigel!\nRust compiles to native code.\n42 is the answer\nno newline, until I add one\nLearning Rust in 2026"
},
{
"t": "Variables, mutability and shadowing",
"m": 12,
"b": "<p>Variables are immutable by default. Add <code>mut</code> to allow changes:</p>\n<pre><code>let tips = 1250;          // immutable; type inferred as i32\nlet mut orders = 0;       // mutable\norders += 1;\nlet rate: f64 = 18.50;    // explicit type annotation\nconst MAX_ORDERS: u32 = 40;   // constant: type required, UPPER_SNAKE_CASE</code></pre>\n<ul><li>Assigning twice to an immutable variable is a compile error, which makes code easier to reason about: if you don't see <code>mut</code>, it never changes.</li><li><strong>Shadowing</strong>: a new <code>let</code> with the same name creates a new variable, which can even have a different type: <code>let qty = \"3\"; let qty: i32 = qty.parse().unwrap();</code>.</li><li>Every variable must be initialised before it's read; the compiler checks.</li><li>Names use <code>snake_case</code>. A leading underscore (<code>_unused</code>) silences the unused-variable warning.</li><li>Tuples group values: <code>let (city, shifts) = (\"Oakland\", 4);</code>.</li></ul>",
"ex": "fn main() {\n    let tips = 1250;\n    let mut orders = 0;\n    orders += 3;\n    orders += 1;\n    println!(\"{tips} {orders}\");\n\n    let rate: f64 = 18.50;\n    const MAX_ORDERS: u32 = 40;\n    println!(\"{rate} {MAX_ORDERS}\");\n\n    let qty = \"3\";\n    let qty: i32 = qty.parse().unwrap();\n    println!(\"{}\", qty * 2);\n\n    let (city, shifts) = (\"Oakland\", 4);\n    println!(\"{city} {shifts}\");\n    let x = 5;\n    {\n        let x = x * 10;\n        println!(\"inner {x}\");\n    }\n    println!(\"outer {x}\");\n}",
"task": "<p>Declare an immutable <code>store</code> equal to <code>\"Downtown\"</code>, a mutable <code>deliveries</code> starting at 14, and a constant <code>BONUS_AT: i32 = 15</code>. Add 3 to deliveries. Then shadow <code>deliveries</code> with a message string: <code>let deliveries = format!(\"{} deliveries\", deliveries);</code>. Print <code>Downtown: 17 deliveries</code> and <code>bonus: true</code> (compare the number to BONUS_AT before shadowing, storing the result in a <code>bonus</code> variable).</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/let\\s+mut\\s+deliveries/.test(code), \"Make deliveries mutable.\");\nassert(/const\\s+BONUS_AT\\s*:\\s*i32\\s*=\\s*15/.test(code), \"Declare const BONUS_AT: i32 = 15.\");\nassert((code.match(/let\\s+deliveries/g) || []).length >= 1 && /let\\s+deliveries\\s*=\\s*format!/.test(code), \"Shadow deliveries with format!.\");\nassert(out.trim() === \"Downtown: 17 deliveries\\nbonus: true\", \"Check both lines.\");",
"h": "let bonus = deliveries >= BONUS_AT;",
"s": "const BONUS_AT: i32 = 15;\n\nfn main() {\n    let store = \"Downtown\";\n    let mut deliveries = 14;\n    deliveries += 3;\n    let bonus = deliveries >= BONUS_AT;\n    let deliveries = format!(\"{} deliveries\", deliveries);\n    println!(\"{store}: {deliveries}\");\n    println!(\"bonus: {bonus}\");\n}",
"deeper": "<p>Shadowing is different from <code>mut</code>: it makes a brand-new variable, so the type can change and the old value is unaffected. It's idiomatic when transforming a value step by step (parse, validate, normalise) without inventing names like <code>qty_str</code> and <code>qty_num</code>.</p>\n<p><code>const</code> values are inlined at compile time and must be computable then; <code>static</code> values have a single fixed address in memory (rarely needed).</p>",
"terms": [
[
"immutable",
"Cannot be changed after initialisation (the default in Rust)."
],
[
"mut",
"The keyword making a variable mutable."
],
[
"shadowing",
"Declaring a new variable with an existing name."
],
[
"const",
"A compile-time constant with an explicit type."
]
],
"mistakes": [
"Forgetting mut and then assigning.",
"Using mut where shadowing reads better.",
"Reading a variable before it's initialised."
],
"recap": [
"let x = v; let mut x = v;",
"const NAME: T = v;",
"Shadowing with let.",
"snake_case names."
],
"qs": [
{
"q": "What's printed?",
"w": "Each let shadows the previous x.",
"p": 1,
"c": "fn main() {\n    let x = 2;\n    let x = x * 3;\n    let x = x + 1;\n    println!(\"{x}\");\n}",
"a": "7"
},
{
"q": "What happens if you assign twice to a variable declared without mut?",
"w": "Immutable by default.",
"o": [
"Compile error",
"Run-time panic",
"It works"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The inner let shadows only inside the block.",
"c": "fn main() {\n    let mut total = 10;\n    {\n        total += 5;\n        let total = 100;\n        println!(\"{total}\");\n    }\n    println!(\"{total}\");\n}",
"o": [
"100, then 15",
"100, then 100"
],
"a": 0
},
{
"q": "Which keyword declares a compile-time constant?",
"w": "Type annotation required.",
"a": "const"
},
{
"q": "Can shadowing change a variable's type?",
"w": "let s = s.len(); is fine.",
"o": [
"Yes, it creates a new variable",
"No"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Tuple destructuring.",
"p": 1,
"c": "fn main() {\n    let (a, b) = (3, 4);\n    println!(\"{}\", a * b);\n}",
"a": "12"
}
],
"exOut": "1250 4\n18.5 40\n6\nOakland 4\ninner 50\nouter 5"
},
{
"t": "Numbers, conversions and overflow",
"m": 12,
"b": "<p>Rust has explicitly sized number types: <code>i8 i16 i32 i64 i128 isize</code> (signed), <code>u8 … u128 usize</code> (unsigned), and <code>f32 f64</code>. Integer literals default to <code>i32</code>, floats to <code>f64</code>.</p>\n<ul><li>No implicit conversions, even <code>i32</code> to <code>f64</code>. Use <code>as</code> for numeric casts (<code>miles as f64</code>), which truncates floats toward zero and wraps integers; or <code>From</code>/<code>TryFrom</code> for checked conversions: <code>u8::try_from(300)</code> is an error.</li><li>Integer division truncates (<code>7 / 2 == 3</code>); <code>%</code> is the remainder.</li><li>In debug builds, integer overflow <strong>panics</strong> (stops the program); in release builds it wraps. When overflow is possible, say what you want: <code>checked_add</code> (returns <code>Option</code>), <code>saturating_add</code>, <code>wrapping_add</code>.</li><li><code>usize</code> is the type for lengths and indexes.</li><li>Floats: <code>.round()</code>, <code>.sqrt()</code>, <code>.max()</code>; use integer cents for money.</li></ul>",
"ex": "fn main() {\n    let miles = 23;\n    let rate = 0.67;\n    let pay = miles as f64 * rate;\n    println!(\"{pay:.2} {}\", pay as i32);\n    println!(\"{} {} {} {}\", 7 / 2, 7 % 2, -7 / 2, -7 % 2);\n    let big: u8 = 250;\n    println!(\"{:?} {:?}\", big.checked_add(10), big.checked_add(5));\n    println!(\"{} {}\", big.saturating_add(10), big.wrapping_add(10));\n    println!(\"{:?}\", u8::try_from(300));\n    let cents: i64 = 1999 * 3;\n    println!(\"${}.{:02}\", cents / 100, cents % 100);\n    println!(\"{}\", (0.1 + 0.2 == 0.3));\n    let len: usize = \"oat milk\".len();\n    println!(\"{}\", len * 2);\n}",
"task": "<p>A delivery pays 250 cents plus 62 cents per mile, with miles as <code>f64</code> 8.4. Compute the pay in whole cents rounded to nearest (<code>.round()</code> then <code>as i64</code>): <code>771</code>. Print it split into dollars and cents: <code>$7.71</code>. Then try adding 200 cents to a <code>u8</code> counter holding 100 using <code>checked_add</code> and print <code>overflow avoided</code> when it returns <code>None</code>, then the saturating result <code>255</code>.</p>",
"st": "fn main() {\n    let miles: f64 = 8.4;\n\n}",
"ck": "assert(/\\.round\\(\\)/.test(code) && /as\\s+i64/.test(code), \"Round, then cast with as i64.\");\nassert(/checked_add/.test(code) && /saturating_add/.test(code), \"Use checked_add and saturating_add.\");\nassert(out.trim() === \"771\\n$7.71\\noverflow avoided\\n255\", \"Check the four lines.\");",
"h": "let counter: u8 = 100; if counter.checked_add(200).is_none() { println!(\"overflow avoided\"); }",
"s": "fn main() {\n    let miles: f64 = 8.4;\n    let pay = (250.0 + 62.0 * miles).round() as i64;\n    println!(\"{pay}\");\n    println!(\"${}.{:02}\", pay / 100, pay % 100);\n    let counter: u8 = 100;\n    if counter.checked_add(200).is_none() {\n        println!(\"overflow avoided\");\n    }\n    println!(\"{}\", counter.saturating_add(200));\n}",
"deeper": "<p>Writing <code>counter + 200</code> wouldn't even compile here: 200 fits in a u8 but the compiler can see the sum overflows a constant. With values only known at run time, a debug build panics with \"attempt to add with overflow\". Rust makes you decide what overflow means instead of silently producing garbage, which caused real disasters (Ariane 5, Boeing 787's 248-day reset).</p>\n<p><code>{:?}</code> is the <strong>Debug</strong> format: it prints values like <code>Some(5)</code> and <code>None</code> in a programmer-friendly way. <code>{}</code> (Display) is for end users and only works on types that define it.</p>",
"terms": [
[
"as",
"A numeric cast that truncates or wraps."
],
[
"checked_add",
"Addition returning None on overflow."
],
[
"saturating_add",
"Addition that clamps at the type's limits."
],
[
"usize",
"The unsigned integer type for sizes and indexes."
],
[
"Debug format",
"{:?}, a programmer-facing representation."
]
],
"mistakes": [
"Mixing integer and float types without casting.",
"Assuming overflow wraps (debug builds panic).",
"as for conversions that may lose data silently."
],
"recap": [
"Sized types; i32 and f64 defaults.",
"as for casts; try_from for checked ones.",
"checked_/saturating_/wrapping_ ops.",
"Integer cents for money."
],
"qs": [
{
"q": "What's printed?",
"w": "Integer division.",
"p": 1,
"c": "fn main() {\n    println!(\"{} {}\", 17 / 5, 17 % 5);\n}",
"a": "3 2"
},
{
"q": "What does 2.9_f64 as i32 give?",
"w": "as truncates toward zero.",
"o": [
"2",
"3"
],
"a": 0
},
{
"q": "What's printed?",
"w": "400 mod 256 = 144.",
"p": 1,
"c": "fn main() {\n    let x: u8 = 200;\n    println!(\"{:?} {}\", x.checked_mul(2), x.wrapping_mul(2));\n}",
"a": "None 144"
},
{
"q": "What happens on integer overflow in a debug build?",
"w": "Release builds wrap.",
"o": [
"The program panics",
"It wraps silently",
"It saturates"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Cast before dividing.",
"p": 1,
"c": "fn main() {\n    let n: i32 = 7;\n    let avg = n as f64 / 2.0;\n    println!(\"{avg}\");\n}",
"a": "3.5"
},
{
"q": "Which type should hold a vector's length?",
"w": ".len() returns usize.",
"a": "usize"
}
],
"exOut": "15.41 15\n3 1 -3 -1\nNone Some(255)\n255 4\nErr(TryFromIntError(PosOverflow))\n$59.97\nfalse\n16"
},
{
"t": "Formatting output",
"m": 12,
"b": "<p><code>println!</code>, <code>print!</code>, <code>format!</code> (returns a String) and <code>eprintln!</code> (to stderr) share one formatting syntax:</p>\n<table><tr><th>Placeholder</th><th>Meaning</th></tr>\n<tr><td><code>{}</code></td><td>Display (user-facing)</td></tr><tr><td><code>{:?}</code> / <code>{:#?}</code></td><td>Debug / pretty Debug</td></tr><tr><td><code>{name}</code></td><td>a variable captured by name</td></tr><tr><td><code>{0} {1} {0}</code></td><td>positional</td></tr><tr><td><code>{:.2}</code></td><td>2 decimal places</td></tr><tr><td><code>{:&gt;8}</code> <code>{:&lt;10}</code> <code>{:^6}</code></td><td>right, left, centre in a width</td></tr><tr><td><code>{:05}</code> <code>{:+}</code></td><td>zero-pad, always show sign</td></tr><tr><td><code>{:x}</code> <code>{:b}</code></td><td>hex, binary</td></tr><tr><td><code>{{ }}</code></td><td>literal braces</td></tr></table>\n<ul><li>Width and precision combine: <code>{:&gt;8.2}</code>. They can come from variables: <code>{:&gt;width$}</code>.</li><li>Format strings are checked at compile time: a placeholder without an argument is a compile error.</li></ul>",
"ex": "fn main() {\n    let item = \"oat milk\";\n    let qty = 3;\n    let price = 4.29;\n    println!(\"{item} x{qty} at ${price:.2}\");\n    println!(\"|{:<10}|{:>8.2}|{:05}|{:^7}|\", \"rice\", 8.5, 42, \"mid\");\n    println!(\"{0} vs {1} vs {0}\", \"a\", \"b\");\n    println!(\"{:?} {:?}\", \"quoted\", [1, 2, 3]);\n    println!(\"{:+} {:x} {:b} {{literal}}\", 5, 255, 5);\n    let width = 6;\n    println!(\"[{:>width$}]\", 42);\n    let line = format!(\"total ${:.2}\", qty as f64 * price);\n    println!(\"{line} ({} chars)\", line.len());\n}",
"task": "<p>Print an aligned receipt: names left-aligned in 10, quantity right-aligned in 3, price right-aligned in 8 with 2 decimals, single spaces between, then a total line built with <code>format!</code>. Items: bananas ×6 at 0.25, coffee ×1 at 11.99, eggs ×2 at 3.49. Expected:</p>\n<pre><code>bananas      6     1.50\ncoffee       1    11.99\neggs         2     6.98\nTOTAL $20.47</code></pre>",
"st": "fn main() {\n\n}",
"ck": "assert(/\\{:<10\\}\\s\\{:>3\\}\\s\\{:>8\\.2\\}/.test(code), \"Use the format \\\"{:<10} {:>3} {:>8.2}\\\".\");\nassert(/format!\\(/.test(code), \"Build the total with format!.\");\nassert(out.replace(/\\s+$/, \"\") === \"bananas      6     1.50\\ncoffee       1    11.99\\neggs         2     6.98\\nTOTAL $20.47\", \"Check the alignment and totals.\");",
"h": "println!(\"{:<10} {:>3} {:>8.2}\", \"bananas\", 6, 6.0 * 0.25);",
"s": "fn main() {\n    let items = [(\"bananas\", 6, 0.25), (\"coffee\", 1, 11.99), (\"eggs\", 2, 3.49)];\n    let mut total = 0.0;\n    for (name, qty, price) in items {\n        let line = qty as f64 * price;\n        total += line;\n        println!(\"{:<10} {:>3} {:>8.2}\", name, qty, line);\n    }\n    let total_text = format!(\"${:.2}\", total);\n    println!(\"TOTAL {total_text}\");\n}",
"deeper": "<p>Named captures like <code>{item}</code> only work with plain variable names, not expressions: <code>{qty * 2}</code> doesn't compile; pass it as an argument instead.</p>\n<p>Your own types become printable with <code>{}</code> by implementing the <code>Display</code> trait, and with <code>{:?}</code> by adding <code>#[derive(Debug)]</code> (Level 2).</p>",
"terms": [
[
"format!",
"Builds a String using format syntax."
],
[
"Display",
"The {} formatting trait, for user-facing output."
],
[
"Debug",
"The {:?} formatting trait, for programmers."
],
[
"width",
"The minimum number of characters a value occupies."
]
],
"mistakes": [
"Expressions inside named placeholders.",
"{} on types that only implement Debug.",
"Floats for money (fine for display here; use cents in real code)."
],
"recap": [
"{} Display, {:?} Debug.",
"{:.2}, {:>8}, {:<10}, {:05}.",
"format! returns a String.",
"Checked at compile time."
],
"qs": [
{
"q": "What's printed?",
"w": "Right and left alignment.",
"p": 1,
"c": "fn main() {\n    println!(\"[{:>5}][{:<5}]\", \"ab\", \"ab\");\n}",
"a": "[   ab][ab   ]"
},
{
"q": "Which placeholder prints a value's Debug representation?",
"w": "{:#?} pretty-prints.",
"a": "{:?}"
},
{
"q": "What's printed?",
"w": "2.25 is just below in binary.",
"p": 1,
"c": "fn main() {\n    let s = format!(\"{:03}-{:.1}\", 7, 2.25);\n    println!(\"{s}\");\n}",
"a": "007-2.2"
},
{
"q": "How do you print literal braces?",
"w": "Doubled.",
"o": [
"{{ and }}",
"\\{ and \\}",
"'{' and '}'"
],
"a": 0
},
{
"q": "What happens if a format string has more placeholders than arguments?",
"w": "Checked at compile time.",
"o": [
"Compile error",
"Prints nothing for the missing ones",
"Run-time panic"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Debug quotes strings.",
"p": 1,
"c": "fn main() {\n    println!(\"{:?} {}\", \"hi\", \"hi\");\n}",
"a": "\"hi\" hi"
}
],
"exOut": "oat milk x3 at $4.29\n|rice      |    8.50|00042|  mid  |\na vs b vs a\n\"quoted\" [1, 2, 3]\n+5 ff 101 {literal}\n[    42]\ntotal $12.87 (12 chars)"
},
{
"t": "Strings and chars: a first look",
"m": 12,
"b": "<p>Rust has two main string types (Level 1 explains why):</p>\n<ul><li><code>&amp;str</code>, a <strong>string slice</strong>: a borrowed view of text, like a literal <code>\"oats\"</code>.</li><li><code>String</code>, an owned, growable string: <code>String::from(\"oats\")</code>, <code>\"oats\".to_string()</code>, <code>format!(...)</code>.</li></ul>\n<pre><code>let mut name = String::from(\"jose\");\nname.push_str(\" ramirez\");\nname.push('!');\nlet upper = name.to_uppercase();\nlet parts: Vec&lt;&amp;str&gt; = \"a,b,c\".split(',').collect();\n\"  oats \".trim(); \"SKU-1\".starts_with(\"SKU-\"); \"oats\".contains(\"at\");\n\"oats\".replace(\"o\", \"O\"); \"a b\".split_whitespace();</code></pre>\n<ul><li>Strings are UTF-8. <code>len()</code> counts <em>bytes</em>; <code>.chars().count()</code> counts characters. You can't index a string with <code>s[0]</code> (a byte might be half a character); use <code>.chars()</code>, or slice at known byte boundaries.</li><li>A <code>char</code> is a Unicode scalar value in single quotes: <code>'é'</code>, four bytes in memory.</li><li>Concatenate with <code>format!</code> or <code>push_str</code>; <code>+</code> works but takes ownership of the left side.</li></ul>",
"ex": "fn main() {\n    let s = \"café\";\n    println!(\"{} {}\", s.len(), s.chars().count());\n    for (i, c) in s.char_indices() {\n        print!(\"{i}:{c} \");\n    }\n    println!();\n    let mut name = String::from(\"jose\");\n    name.push_str(\" ramirez\");\n    name.push('!');\n    println!(\"{} {}\", name, name.to_uppercase());\n    let order = \"  SKU-1042, oat milk , 3  \";\n    let parts: Vec<&str> = order.trim().split(',').map(|p| p.trim()).collect();\n    println!(\"{:?}\", parts);\n    println!(\"{} {}\", parts[0].starts_with(\"SKU-\"), \"oat milk\".replace(\"milk\", \"bar\"));\n    let words: Vec<&str> = \"a  b   c\".split_whitespace().collect();\n    println!(\"{} {}\", words.len(), \"-\".repeat(5));\n}",
"task": "<p>Clean up a customer name and make a pickup code. Given <code>let raw = \"  josé ramírez \";</code>, trim it and capitalise the first letter of each word (for each word from <code>split_whitespace()</code>, take <code>chars()</code>, upper-case the first with <code>to_uppercase()</code> and append the rest), joining with spaces into a <code>String</code>: <code>José Ramírez</code>. Print its byte length and char count (<code>14 12</code>), then a pickup code of each word's first char plus the char count: <code>JR12</code>.</p>",
"st": "fn main() {\n    let raw = \"  josé ramírez \";\n\n}",
"ck": "assert(/split_whitespace\\(\\)/.test(code) && /to_uppercase\\(\\)/.test(code), \"Use split_whitespace and to_uppercase.\");\nassert(/chars\\(\\)\\.count\\(\\)/.test(code), \"Count characters with chars().count().\");\nassert(out.trim() === \"José Ramírez\\n14 12\\nJR12\", \"Check the three lines.\");",
"h": "let mut chars = word.chars(); if let Some(first) = chars.next() { cap.extend(first.to_uppercase()); cap.push_str(chars.as_str()); }",
"s": "fn main() {\n    let raw = \"  josé ramírez \";\n    let mut words: Vec<String> = Vec::new();\n    for word in raw.split_whitespace() {\n        let mut chars = word.chars();\n        let mut cap = String::new();\n        if let Some(first) = chars.next() {\n            cap.extend(first.to_uppercase());\n            cap.push_str(chars.as_str());\n        }\n        words.push(cap);\n    }\n    let name = words.join(\" \");\n    println!(\"{name}\");\n    let count = name.chars().count();\n    println!(\"{} {}\", name.len(), count);\n    let mut code = String::new();\n    for w in &words {\n        if let Some(c) = w.chars().next() {\n            code.push(c);\n        }\n    }\n    code.push_str(&count.to_string());\n    println!(\"{code}\");\n}",
"deeper": "<p><code>to_uppercase()</code> returns an iterator, not a single char, because some characters upper-case to several (German ß becomes \"SS\"). <code>extend</code> appends all of them. Rust's string API forces you to face Unicode correctly, which is why it looks fussier than other languages at first.</p>\n<p>é and í are 2 bytes each in UTF-8, so 12 characters take 14 bytes. Level 1 explains &amp;str versus String through ownership: a String owns its buffer; a &amp;str borrows a view of one.</p>",
"terms": [
[
"&str",
"A borrowed string slice (a view of UTF-8 text)."
],
[
"String",
"An owned, growable UTF-8 string."
],
[
"char",
"A single Unicode scalar value."
],
[
"UTF-8",
"The variable-width encoding Rust strings use."
]
],
"mistakes": [
"Indexing strings with s[0].",
"Using len() as a character count.",
"Slicing in the middle of a multi-byte character (panics)."
],
"recap": [
"&str literals, String owned.",
"len() bytes; chars().count() characters.",
"trim, split, split_whitespace, replace, contains.",
"push, push_str, format!."
],
"qs": [
{
"q": "What's printed?",
"w": "é is 2 bytes.",
"p": 1,
"c": "fn main() {\n    println!(\"{}\", \"héllo\".len());\n}",
"a": "6"
},
{
"q": "Does let c = s[0]; compile for a String s?",
"w": "Use chars().",
"o": [
"No, strings can't be indexed by integer",
"Yes, it gives the first char",
"Yes, it gives the first byte"
],
"a": 0
},
{
"q": "What's printed?",
"w": "push for chars, push_str for strings.",
"p": 1,
"c": "fn main() {\n    let mut s = String::from(\"oat\");\n    s.push('s');\n    s.push_str(\" milk\");\n    println!(\"{s} {}\", s.len());\n}",
"a": "oats milk 9"
},
{
"q": "Which type is a borrowed view of text?",
"w": "Literals are &str.",
"o": [
"&str",
"String",
"char"
],
"a": 0
},
{
"q": "What's printed?",
"w": "split then join.",
"p": 1,
"c": "fn main() {\n    let parts: Vec<&str> = \"a-b-c\".split('-').collect();\n    println!(\"{}\", parts.join(\"+\"));\n}",
"a": "a+b+c"
},
{
"q": "Why does to_uppercase() return an iterator rather than a char?",
"w": "ß → SS.",
"o": [
"Some characters upper-case to more than one character",
"For performance",
"chars can't be returned"
],
"a": 0
}
],
"exOut": "5 4\n0:c 1:a 2:f 3:é \njose ramirez! JOSE RAMIREZ!\n[\"SKU-1042\", \"oat milk\", \"3\"]\ntrue oat bar\n3 -----"
},
{
"t": "if and match as expressions",
"m": 12,
"b": "<p>In Rust, <code>if</code> and <code>match</code> are <strong>expressions</strong>: they produce values.</p>\n<pre><code>let tier = if cents &gt;= 10_000 { \"gold\" } else if cents &gt;= 5_000 { \"silver\" } else { \"standard\" };\n\nlet rate = match day {\n    \"Sat\" | \"Sun\" =&gt; 1.5,           // several patterns\n    _ =&gt; 1.0,                       // _ matches anything\n};\n\nlet fee = match miles {\n    0..=2 =&gt; 299,                   // inclusive range pattern\n    3..=7 =&gt; 499,\n    _ =&gt; 799,\n};</code></pre>\n<ul><li>Conditions must be <code>bool</code>; no parentheses needed, braces always required.</li><li>Both branches of an <code>if</code> expression must have the same type.</li><li><code>match</code> must be <strong>exhaustive</strong>: every possible value must be handled, or the code won't compile. <code>_</code> is the catch-all.</li><li>Arms can have <strong>guards</strong>: <code>n if n &gt; 100 =&gt; ...</code>.</li><li>Arms are checked top to bottom; the first match wins.</li></ul>",
"ex": "fn tier(cents: i64) -> &'static str {\n    if cents >= 10_000 {\n        \"gold\"\n    } else if cents >= 5_000 {\n        \"silver\"\n    } else {\n        \"standard\"\n    }\n}\n\nfn main() {\n    println!(\"{} {} {}\", tier(12_000), tier(5_000), tier(4_999));\n    for day in [\"Mon\", \"Sat\"] {\n        let rate = match day {\n            \"Sat\" | \"Sun\" => 1.5,\n            _ => 1.0,\n        };\n        println!(\"{day} {rate}\");\n    }\n    for miles in [1, 5, 12] {\n        let fee = match miles {\n            0..=2 => 299,\n            3..=7 => 499,\n            _ => 799,\n        };\n        print!(\"{fee} \");\n    }\n    println!();\n    let n = 150;\n    let size = match n {\n        x if x > 100 => \"large\",\n        0 => \"none\",\n        _ => \"normal\",\n    };\n    println!(\"{size}\");\n}",
"task": "<p>Write <code>fn delivery_fee(miles: u32, rush: bool, member: bool) -> u32</code> using a <code>match</code> with range patterns for distance (0..=2: 299, 3..=7: 499, otherwise 799), then <code>if</code> expressions to add 200 for rush and halve (integer division) for members. Write <code>fn day_type(day: &amp;str) -> &amp;str</code> with <code>\"Sat\" | \"Sun\"</code> in one arm. Print <code>299 699 499 weekend weekday</code> for (2, false, false), (5, true, false), (12, true, true), \"Sun\", \"Tue\".</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/match\\s+miles/.test(code) && /0\\.\\.=2/.test(code), \"Match on miles with range patterns.\");\nassert(/\"Sat\"\\s*\\|\\s*\"Sun\"/.test(code), \"Use \\\"Sat\\\" | \\\"Sun\\\" in one arm.\");\nassert(out.trim() === \"299 699 499 weekend weekday\", \"Print 299 699 499 weekend weekday.\");",
"h": "let fee = match miles { 0..=2 => 299, 3..=7 => 499, _ => 799 }; let fee = if rush { fee + 200 } else { fee };",
"s": "fn delivery_fee(miles: u32, rush: bool, member: bool) -> u32 {\n    let fee = match miles {\n        0..=2 => 299,\n        3..=7 => 499,\n        _ => 799,\n    };\n    let fee = if rush { fee + 200 } else { fee };\n    if member { fee / 2 } else { fee }\n}\n\nfn day_type(day: &str) -> &str {\n    match day {\n        \"Sat\" | \"Sun\" => \"weekend\",\n        _ => \"weekday\",\n    }\n}\n\nfn main() {\n    println!(\n        \"{} {} {} {} {}\",\n        delivery_fee(2, false, false),\n        delivery_fee(5, true, false),\n        delivery_fee(12, true, true),\n        day_type(\"Sun\"),\n        day_type(\"Tue\")\n    );\n}",
"deeper": "<p>Exhaustiveness checking is one of Rust's best features: when you later add a variant to an enum (Level 2), every <code>match</code> that doesn't handle it becomes a compile error, so you can't forget a case.</p>\n<p>The last expression in a block, written <em>without</em> a semicolon, is the block's value. Adding a semicolon turns it into a statement whose value is <code>()</code>, the empty \"unit\" type, a common first compile error.</p>",
"terms": [
[
"expression",
"Code that produces a value."
],
[
"match",
"Pattern matching that must handle every possible value."
],
[
"exhaustive",
"Covering every case."
],
[
"guard",
"An extra if condition on a match arm."
],
[
"range pattern",
"A pattern like 3..=7."
]
],
"mistakes": [
"Mismatched types in if/else branches.",
"Forgetting the _ arm.",
"A semicolon after the value expression."
],
"recap": [
"let x = if c { a } else { b };",
"match with |, ranges, guards, _.",
"Exhaustive matching.",
"First matching arm wins."
],
"qs": [
{
"q": "What's printed?",
"w": "4 is in 3..=5.",
"p": 1,
"c": "fn main() {\n    let n = 4;\n    let s = match n {\n        1 | 2 => \"small\",\n        3..=5 => \"medium\",\n        _ => \"large\",\n    };\n    println!(\"{s}\");\n}",
"a": "medium"
},
{
"q": "What happens if a match on an i32 has no _ arm and doesn't cover every value?",
"w": "Exhaustiveness checking.",
"o": [
"Compile error: non-exhaustive patterns",
"Run-time panic for unmatched values",
"Unmatched values are skipped"
],
"a": 0
},
{
"q": "What's printed?",
"w": "if as an expression.",
"p": 1,
"c": "fn main() {\n    let x = 7;\n    let parity = if x % 2 == 0 { \"even\" } else { \"odd\" };\n    println!(\"{parity}\");\n}",
"a": "odd"
},
{
"q": "What's printed?",
"w": "Guards, first match wins.",
"p": 1,
"c": "fn main() {\n    let n = 15;\n    let s = match n {\n        x if x % 15 == 0 => \"fizzbuzz\",\n        x if x % 5 == 0 => \"buzz\",\n        _ => \"other\",\n    };\n    println!(\"{s}\");\n}",
"a": "fizzbuzz"
},
{
"q": "What type does a block have if its last line ends with a semicolon?",
"w": "The value is discarded.",
"o": [
"() (unit)",
"The type of the last expression",
"It doesn't compile"
],
"a": 0
},
{
"q": "Which pattern matches every remaining value?",
"w": "The wildcard.",
"a": "_"
}
],
"exOut": "gold silver standard\nMon 1\nSat 1.5\n299 499 799 \nlarge"
},
{
"t": "Loops",
"m": 12,
"b": "<p>Rust has three loops:</p>\n<pre><code>for i in 0..5 { }            // 0,1,2,3,4 (exclusive range)\nfor i in 1..=5 { }           // 1..5 inclusive\nfor (i, v) in items.iter().enumerate() { }\nfor v in items.iter().rev() { }\nwhile balance &lt; goal { }\nlet found = loop {           // loop is an expression: break with a value\n\tif done { break 42; }\n};\n'outer: for a in 1..=3 { for b in 1..=3 { if a * b == 4 { break 'outer; } } }</code></pre>\n<ul><li><code>for</code> iterates over anything iterable: ranges, arrays, vectors, strings' <code>.chars()</code>.</li><li><code>break</code> and <code>continue</code> work as usual; labels (<code>'outer:</code>) target outer loops.</li><li>Ranges: <code>a..b</code> excludes b; <code>a..=b</code> includes it; <code>(0..10).step_by(2)</code>.</li><li>Iterating a vector with <code>for x in &amp;v</code> borrows it; <code>for x in v</code> consumes it (Level 1).</li></ul>",
"ex": "fn main() {\n    for i in 0..3 {\n        print!(\"{i} \");\n    }\n    println!();\n    let mut balance = 100;\n    let mut weeks = 0;\n    while balance < 200 {\n        balance += 35;\n        weeks += 1;\n    }\n    println!(\"{weeks} weeks to reach {balance}\");\n    let mut n = 0;\n    let first_square_over_50 = loop {\n        n += 1;\n        if n * n > 50 {\n            break n * n;\n        }\n    };\n    println!(\"{first_square_over_50}\");\n    let prices = [349, 899, 120];\n    for (i, p) in prices.iter().enumerate() {\n        print!(\"{i}:{p} \");\n    }\n    println!();\n    for x in (0..10).step_by(3).rev() {\n        print!(\"{x} \");\n    }\n    println!();\n    'outer: for a in 1..=3 {\n        for b in 1..=3 {\n            if a * b == 4 {\n                println!(\"found {a} {b}\");\n                break 'outer;\n            }\n        }\n    }\n}",
"task": "<p>A courier's tips: <code>let tips = [450, 0, 320, 875, 0, 610, 200];</code>. Using loops: count tipped deliveries (skip zeros with <code>continue</code>); find the first delivery number (1-based, via <code>enumerate</code>) at which the running total reaches 1500 (<code>break</code>); and use <code>loop</code> with <code>break value</code> to compute how many more 300-cent tips are needed after the day to reach 4000. Print <code>5 tipped</code>, <code>1500 reached at delivery 4</code>, <code>need 6 more</code>.</p>",
"st": "fn main() {\n    let tips = [450, 0, 320, 875, 0, 610, 200];\n\n}",
"ck": "assert(/continue/.test(code) && /break/.test(code), \"Use continue and break.\");\nassert(/=\\s*loop\\s*\\{/.test(code) && /break\\s+\\w+\\s*;/.test(code), \"Use let x = loop { ... break value; }.\");\nassert(out.trim() === \"5 tipped\\n1500 reached at delivery 4\\nneed 6 more\", \"Check the three lines.\");",
"h": "let more = loop { if total >= 4000 { break extra; } total += 300; extra += 1; };",
"s": "fn main() {\n    let tips = [450, 0, 320, 875, 0, 610, 200];\n    let mut tipped = 0;\n    for t in tips {\n        if t == 0 {\n            continue;\n        }\n        tipped += 1;\n    }\n    println!(\"{tipped} tipped\");\n    let mut running = 0;\n    for (i, t) in tips.iter().enumerate() {\n        running += t;\n        if running >= 1500 {\n            println!(\"1500 reached at delivery {}\", i + 1);\n            break;\n        }\n    }\n    let mut total: i32 = tips.iter().sum();\n    let mut extra = 0;\n    let more = loop {\n        if total >= 4000 {\n            break extra;\n        }\n        total += 300;\n        extra += 1;\n    };\n    println!(\"need {more} more\");\n}",
"deeper": "<p>The day's tips total 2455; five more 300-cent tips reach only 3955, so a sixth is needed. <code>loop</code> returning a value avoids a mutable \"result\" variable declared before the loop.</p>\n<p><code>tips.iter().sum()</code> is the first taste of iterators (Level 5): chains like <code>.iter().filter(...).map(...).sum()</code> replace most hand-written loops in idiomatic Rust and compile to the same machine code.</p>",
"terms": [
[
"range",
"a..b (exclusive) or a..=b (inclusive)."
],
[
"loop",
"An infinite loop, ended by break (optionally with a value)."
],
[
"label",
"A name like 'outer for breaking out of nested loops."
],
[
"enumerate",
"Pairs each item with its index."
]
],
"mistakes": [
"Off-by-one with .. versus ..=.",
"Expecting while to return a value (only loop can).",
"Modifying a collection while iterating it (the compiler stops you)."
],
"recap": [
"for x in range/collection.",
"while cond; loop with break value.",
"break, continue, labels.",
"enumerate, rev, step_by."
],
"qs": [
{
"q": "What's printed?",
"w": "Inclusive range.",
"p": 1,
"c": "fn main() {\n    let mut s = 0;\n    for i in 1..=4 {\n        s += i;\n    }\n    println!(\"{s}\");\n}",
"a": "10"
},
{
"q": "How many times does for i in 0..5 run?",
"w": "0 through 4.",
"a": "5"
},
{
"q": "What's printed?",
"w": "3, 9, 27; then 27 − 1.",
"p": 1,
"c": "fn main() {\n    let mut n = 1;\n    let r = loop {\n        n *= 3;\n        if n > 20 {\n            break n - 1;\n        }\n    };\n    println!(\"{r}\");\n}",
"a": "26"
},
{
"q": "Which loop can return a value with break?",
"w": "Only loop.",
"o": [
"loop",
"while",
"for"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Every third value.",
"p": 1,
"c": "fn main() {\n    let picked: Vec<i32> = (1..8).step_by(3).collect();\n    println!(\"{:?}\", picked);\n}",
"a": "[1, 4, 7]"
},
{
"q": "How do you break out of an outer loop from inside an inner one?",
"w": "'outer: for ...",
"o": [
"Label the outer loop and use break 'label",
"break 2",
"return only"
],
"a": 0
}
],
"exOut": "0 1 2 \n3 weeks to reach 205\n64\n0:349 1:899 2:120 \n9 6 3 0 \nfound 2 2"
},
{
"t": "Functions and expressions",
"m": 12,
"b": "<p>Functions declare parameter and return types; the last expression (without a semicolon) is the return value:</p>\n<pre><code>fn with_tax(cents: i64) -&gt; i64 {\n    cents + (cents * 725 + 5000) / 10000      // no semicolon: returned\n}\n\nfn split(cents: i64) -&gt; (i64, i64) {        // return several values as a tuple\n    (cents / 100, cents % 100)\n}\n\nfn log(msg: &amp;str) { println!(\"[log] {msg}\"); }   // returns () implicitly</code></pre>\n<ul><li>Parameter types are always required; return types are required unless the function returns <code>()</code>.</li><li><code>return</code> exits early; idiomatic code uses it only for early exits.</li><li>Blocks are expressions too: <code>let y = { let x = 3; x * x };</code>.</li><li>No default parameters and no overloading: use different names, or option structs.</li><li>Functions can be declared after they're used and nested inside other functions.</li></ul>",
"ex": "fn with_tax(cents: i64) -> i64 {\n    cents + (cents * 725 + 5000) / 10000\n}\n\nfn split(cents: i64) -> (i64, i64) {\n    (cents / 100, cents % 100)\n}\n\nfn tier(points: u32) -> &'static str {\n    if points >= 1000 {\n        return \"gold\";\n    }\n    \"standard\"\n}\n\nfn log(msg: &str) {\n    println!(\"[log] {msg}\");\n}\n\nfn main() {\n    let total = with_tax(2000);\n    let (dollars, cents) = split(total);\n    println!(\"${dollars}.{cents:02}\");\n    println!(\"{} {}\", tier(1500), tier(10));\n    let squared = {\n        let x = 3;\n        x * x\n    };\n    log(&format!(\"squared {squared}\"));\n}",
"task": "<p>Write <code>fn min_max(values: &amp;[i32]) -> Option&lt;(i32, i32)&gt;</code> returning <code>None</code> for an empty slice and <code>Some((min, max))</code> otherwise, and <code>fn apply_discount(cents: i64, percent: i64) -> i64</code> returning the discounted price rounded half up (<code>(cents * (100 - percent) + 50) / 100</code>) as its final expression. Print <code>Some((120, 899))</code> and <code>None</code> with <code>{:?}</code> for [349, 120, 899, 450] and an empty slice, then <code>2699</code> for 2999 at 10%.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/fn\\s+min_max\\s*\\(\\s*values\\s*:\\s*&\\[i32\\]\\s*\\)\\s*->\\s*Option<\\(i32,\\s*i32\\)>/.test(code), \"Write fn min_max(values: &[i32]) -> Option<(i32, i32)>.\");\nassert(/fn\\s+apply_discount\\s*\\([^)]*\\)\\s*->\\s*i64/.test(code), \"apply_discount returns i64.\");\nassert(out.trim() === \"Some((120, 899))\\nNone\\n2699\", \"Check the three lines.\");",
"h": "if values.is_empty() { return None; } let mut lo = values[0]; let mut hi = values[0]; for &v in values { ... } Some((lo, hi))",
"s": "fn min_max(values: &[i32]) -> Option<(i32, i32)> {\n    if values.is_empty() {\n        return None;\n    }\n    let mut lo = values[0];\n    let mut hi = values[0];\n    for &v in values {\n        if v < lo {\n            lo = v;\n        }\n        if v > hi {\n            hi = v;\n        }\n    }\n    Some((lo, hi))\n}\n\nfn apply_discount(cents: i64, percent: i64) -> i64 {\n    (cents * (100 - percent) + 50) / 100\n}\n\nfn main() {\n    println!(\"{:?}\", min_max(&[349, 120, 899, 450]));\n    println!(\"{:?}\", min_max(&[]));\n    println!(\"{}\", apply_discount(2999, 10));\n}",
"deeper": "<p><code>Option&lt;T&gt;</code> is Rust's replacement for null: a value is either <code>Some(x)</code> or <code>None</code>, and the type system makes you handle both before using x. Level 2 covers it fully; here it already prevents min_max from returning a meaningless number for an empty slice.</p>\n<p><code>&amp;[i32]</code> is a <strong>slice</strong>: a borrowed view of a sequence, accepting arrays and vectors alike. <code>for &amp;v in values</code> destructures each <code>&amp;i32</code> into an i32.</p>",
"terms": [
[
"tail expression",
"The final expression of a block, without a semicolon, which is its value."
],
[
"unit type",
"(), the value of expressions that produce nothing."
],
[
"Option",
"Some(value) or None; Rust's alternative to null."
],
[
"slice",
"&[T], a borrowed view of a sequence."
]
],
"mistakes": [
"A semicolon after the return expression.",
"Missing parameter types.",
"Overusing return at the end of functions."
],
"recap": [
"fn name(p: T) -> R { ... }.",
"Last expression is returned.",
"Tuples for several results.",
"Option for \"maybe a value\"."
],
"qs": [
{
"q": "What's printed?",
"w": "3 × 2 × 2.",
"p": 1,
"c": "fn double(x: i32) -> i32 {\n    x * 2\n}\n\nfn main() {\n    println!(\"{}\", double(double(3)));\n}",
"a": "12"
},
{
"q": "What's wrong with fn sq(x: i32) -> i32 { x * x; }?",
"w": "Compile error: mismatched types.",
"o": [
"The semicolon makes the body return (), not i32",
"Nothing",
"x must be mut"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Tuple return.",
"p": 1,
"c": "fn stats(a: i32, b: i32) -> (i32, i32) {\n    (a + b, a * b)\n}\n\nfn main() {\n    let (s, p) = stats(3, 4);\n    println!(\"{s} {p}\");\n}",
"a": "7 12"
},
{
"q": "Does Rust support default parameter values?",
"w": "Use separate functions or structs.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A block expression.",
"p": 1,
"c": "fn main() {\n    let v = {\n        let a = 2;\n        let b = 5;\n        a * b + 1\n    };\n    println!(\"{v}\");\n}",
"a": "11"
},
{
"q": "What does Option represent?",
"w": "Rust's null replacement.",
"o": [
"A value that may be present (Some) or absent (None)",
"An optional function parameter",
"A configuration setting"
],
"a": 0
}
],
"exOut": "$21.45\ngold standard\n[log] squared 9"
},
{
"t": "Level project: a shift-pay calculator",
"m": 35,
"project": true,
"b": "<p>Build a pay calculator from a week of shift records, one per line: <code>day,start,end,deliveries,tips</code>, times as <code>HH:MM</code> (24-hour), tips in cents. Rules:</p>\n<ul><li>Base pay $18.50/hour (1850 cents), paid per minute: <code>minutes * 1850 / 60</code>, rounded half up (add 30 before dividing).</li><li>Weekend shifts (Sat, Sun) pay 1.5× base.</li><li>Each delivery pays 125 cents.</li><li>Minutes over 40 hours for the week are overtime: an extra 0.5× base per overtime minute.</li><li>Lines that fail to parse print <code>skip: &lt;line&gt;</code>.</li></ul>\n<p>This is the same calculator as the Go course's first project, so the expected output matches it exactly:</p>\n<pre><code>Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\nskip: Wed,9:00,17:xx,4,500\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\nweek 44:30, overtime 4:30, overtime pay $41.63\nTOTAL $1034.34</code></pre>",
"ex": "fn parse_hhmm(s: &str) -> Option<i64> {\n    let (h, m) = s.split_once(':')?;\n    let h: i64 = h.parse().ok()?;\n    let m: i64 = m.parse().ok()?;\n    if h > 23 || m > 59 {\n        return None;\n    }\n    Some(h * 60 + m)\n}\n\nfn main() {\n    for s in [\"09:30\", \"17:xx\", \"25:00\"] {\n        println!(\"{s} {:?}\", parse_hhmm(s));\n    }\n}",
"task": "<p>Implement the calculator for the records in the starter. Suggested helpers: <code>parse_hhmm</code> (as in the example; <code>?</code> on an Option returns None early), <code>money(cents: i64) -&gt; String</code> and <code>hm(minutes: i64) -&gt; String</code> (<code>8:30</code>).</p>",
"st": "const RECORDS: &str = \"Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800\";\n\nfn main() {\n\n}",
"ck": "assert(/\\.parse\\b/.test(code) && /\\.lines\\(\\)|\\.split\\('\\\\n'\\)|\\.split\\(\"\\\\n\"\\)/.test(code), \"Parse the lines and numbers.\");\nassert(/fn\\s+money\\s*\\(/.test(code), \"Write a money helper.\");\nassert(out.trim() === \"Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\\nskip: Wed,9:00,17:xx,4,500\\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\\nweek 44:30, overtime 4:30, overtime pay $41.63\\nTOTAL $1034.34\", \"Check the report line by line.\");",
"h": "let base = if weekend { (minutes * 1850 * 3 / 2 + 30) / 60 } else { (minutes * 1850 + 30) / 60 };",
"s": "const RECORDS: &str = \"Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800\";\n\nconst BASE_CENTS_PER_HOUR: i64 = 1850;\n\nfn parse_hhmm(s: &str) -> Option<i64> {\n    let (h, m) = s.split_once(':')?;\n    let h: i64 = h.parse().ok()?;\n    let m: i64 = m.parse().ok()?;\n    if h > 23 || m > 59 {\n        return None;\n    }\n    Some(h * 60 + m)\n}\n\nfn money(c: i64) -> String {\n    format!(\"${}.{:02}\", c / 100, c % 100)\n}\n\nfn hm(m: i64) -> String {\n    format!(\"{}:{:02}\", m / 60, m % 60)\n}\n\nfn parse_line(line: &str) -> Option<(&str, i64, i64, i64)> {\n    let f: Vec<&str> = line.split(',').collect();\n    if f.len() != 5 {\n        return None;\n    }\n    let start = parse_hhmm(f[1])?;\n    let end = parse_hhmm(f[2])?;\n    let deliveries: i64 = f[3].parse().ok()?;\n    let tips: i64 = f[4].parse().ok()?;\n    if end <= start {\n        return None;\n    }\n    Some((f[0], end - start, deliveries, tips))\n}\n\nfn main() {\n    let mut week_minutes = 0;\n    let mut total = 0;\n    for line in RECORDS.lines() {\n        let Some((day, minutes, deliveries, tips)) = parse_line(line) else {\n            println!(\"skip: {line}\");\n            continue;\n        };\n        let base = match day {\n            \"Sat\" | \"Sun\" => (minutes * BASE_CENTS_PER_HOUR * 3 / 2 + 30) / 60,\n            _ => (minutes * BASE_CENTS_PER_HOUR + 30) / 60,\n        };\n        let del = deliveries * 125;\n        println!(\"{} {:>5} base {} deliveries {} tips {}\", day, hm(minutes), money(base), money(del), money(tips));\n        week_minutes += minutes;\n        total += base + del + tips;\n    }\n    let overtime = if week_minutes > 40 * 60 { week_minutes - 40 * 60 } else { 0 };\n    let ot_pay = (overtime * BASE_CENTS_PER_HOUR / 2 + 30) / 60;\n    total += ot_pay;\n    println!(\"week {}, overtime {}, overtime pay {}\", hm(week_minutes), hm(overtime), money(ot_pay));\n    println!(\"TOTAL {}\", money(total));\n}",
"deeper": "<p><code>let Some(...) = parse_line(line) else { ...; continue; };</code> is <strong>let-else</strong>: destructure if the pattern matches, otherwise run the else block, which must leave the scope. It keeps the happy path unindented, like Go's early returns.</p>\n<p>Rust and Go agree to the cent because both use integer arithmetic with the same explicit rounding. Thursday's 615 minutes give 615 × 1850 / 60 = 18962.5, rounded half up to 18963.</p>",
"terms": [
[
"let-else",
"let PATTERN = expr else { diverge }; for early exits on mismatch."
],
[
"? on Option",
"Returns None from the function if the value is None."
],
[
"split_once",
"Splits a string at the first occurrence of a separator."
]
],
"mistakes": [
"Floats for pay.",
"Stopping on the first bad line.",
"Forgetting to validate end > start."
],
"recap": [
"lines(), split(','), parse().",
"Option and ? for parsing.",
"Integer cents, half-up rounding.",
"Skip and report bad records."
],
"mac": "<p>On your Mac, read the records from a file instead: <code>let data = std::fs::read_to_string(\"shifts.csv\").expect(\"read shifts.csv\");</code>, then loop over <code>data.lines()</code>. Add a Sunday shift and check the weekend rate.</p>",
"qs": [
{
"q": "How many minutes is 07:45 to 18:00?",
"w": "10 h 15 min.",
"a": "615"
},
{
"q": "What does ? do when applied to a None inside a function returning Option?",
"w": "Early return.",
"o": [
"Returns None from the function immediately",
"Panics",
"Replaces it with 0"
],
"a": 0
},
{
"q": "How many overtime minutes is a 44:30 week?",
"w": "4 h 30 min.",
"a": "270"
},
{
"q": "Why is the Wed line skipped?",
"w": "parse_hhmm returns None.",
"o": [
"17:xx doesn't parse as a time",
"Wednesday isn't paid",
"Too many fields"
],
"a": 0
},
{
"q": "What does let-else require of its else block?",
"w": "Leaves the scope.",
"o": [
"It must diverge (return, continue, break or panic)",
"It must return a default value",
"Nothing"
],
"a": 0
},
{
"q": "Why keep pay in integer cents?",
"w": "Money must be exact.",
"o": [
"Exact arithmetic with explicit rounding",
"println! can't print floats",
"Integers use less memory"
],
"a": 0
}
],
"exOut": "09:30 Some(570)\n17:xx None\n25:00 None"
}
],
"predict": [
{
"c": "fn main() {\n    let x = 7;\n    let y = 2;\n    println!(\"{} {}\", x / y, x as f64 / y as f64);\n}",
"o": [
"3 3.5",
"3.5 3.5"
],
"a": "3 3.5",
"why": "Integer then float division."
},
{
"c": "fn main() {\n    let s = \"rust\";\n    let mut n = 0;\n    for _ in s.chars() {\n        n += 1;\n    }\n    println!(\"{n}{}\", s.len());\n}",
"o": [
"44",
"4 4"
],
"a": "44",
"why": "Printed back to back."
},
{
"c": "fn main() {\n    let mut n = 10;\n    while n > 1 {\n        n /= 3;\n    }\n    println!(\"{n}\");\n}",
"o": [
"1",
"0"
],
"a": "1",
"why": "10, 3, 1."
},
{
"c": "fn main() {\n    let x = 3;\n    let s = match x {\n        n if n > 5 => \"a\",\n        n if n > 2 => \"b\",\n        _ => \"c\",\n    };\n    println!(\"{s}\");\n}",
"o": [
"b",
"c"
],
"a": "b",
"why": "3 > 2."
},
{
"c": "fn main() {\n    println!(\"[{:>5.1}][{:<4}]\", 3.14159, 7);\n}",
"o": [
"[  3.1][7   ]",
"[ 3.14][7   ]"
],
"a": "[  3.1][7   ]",
"why": "Width 5, one decimal."
},
{
"c": "fn main() {\n    let x = 5;\n    let x = x * 2;\n    {\n        let x = 1;\n        print!(\"{x} \");\n    }\n    println!(\"{x}\");\n}",
"o": [
"1 10",
"1 1"
],
"a": "1 10",
"why": "Shadowing in a block."
},
{
"c": "fn main() {\n    let v: u8 = 255;\n    println!(\"{}\", v.wrapping_add(1));\n}",
"o": [
"0",
"256"
],
"a": "0",
"why": "Wraps around."
},
{
"c": "fn main() {\n    let words: Vec<&str> = \"  a b   c \".split_whitespace().collect();\n    println!(\"{} {}\", words.len(), \"banana\".matches('a').count());\n}",
"o": [
"3 3",
"6 3"
],
"a": "3 3",
"why": "Whitespace runs collapse."
},
{
"c": "fn main() {\n    let r = loop {\n        break 7;\n    };\n    println!(\"{}\", r * 6);\n}",
"o": [
"42",
"7"
],
"a": "42",
"why": "loop returns 7."
},
{
"c": "fn main() {\n    let mut total = 0;\n    for i in 1..=5 {\n        if i == 3 {\n            continue;\n        }\n        total += i;\n    }\n    println!(\"{total}\");\n}",
"o": [
"12",
"15"
],
"a": "12",
"why": "3 is skipped."
}
],
"bugs": [
{
"c": "fn main() {\n    let hours = 7;\n    let rate = 18.5;\n    let pay = (hours / 2) as f64 * rate;\n    println!(\"{pay}\");\n}",
"o": "64.75",
"tip": "hours / 2 is integer division (3) before the cast. Cast first: hours as f64 / 2.0.",
"fix": "fn main() {\n    let hours = 7;\n    let rate = 18.5;\n    let pay = hours as f64 / 2.0 * rate;\n    println!(\"{pay}\");\n}"
},
{
"c": "fn main() {\n    let total = 0;\n    for i in 1..5 {\n        let total = total + i;\n        let _ = total;\n    }\n    println!(\"sum of 1 to 5 is {total}\");\n}",
"o": "sum of 1 to 5 is 15",
"tip": "The loop shadows total instead of updating it, and 1..5 stops at 4. Make total mutable, add to it, and use 1..=5.",
"fix": "fn main() {\n    let mut total = 0;\n    for i in 1..=5 {\n        total += i;\n    }\n    println!(\"sum of 1 to 5 is {total}\");\n}"
},
{
"c": "fn main() {\n    let name = \"Zoë\";\n    println!(\"{} letters\", name.len());\n}",
"o": "3 letters",
"tip": "len counts bytes; ë is 2 bytes. Count chars.",
"fix": "fn main() {\n    let name = \"Zoë\";\n    println!(\"{} letters\", name.chars().count());\n}"
},
{
"c": "fn fee(miles: u32) -> u32 {\n    match miles {\n        0..=7 => 499,\n        0..=2 => 299,\n        _ => 799,\n    }\n}\n\nfn main() {\n    println!(\"{}\", fee(2));\n}",
"o": "299",
"tip": "The first matching arm wins, and 0..=7 matches 2 (the compiler even warns the second arm is unreachable). Order arms from narrowest to widest.",
"fix": "fn fee(miles: u32) -> u32 {\n    match miles {\n        0..=2 => 299,\n        3..=7 => 499,\n        _ => 799,\n    }\n}\n\nfn main() {\n    println!(\"{}\", fee(2));\n}"
},
{
"c": "fn main() {\n    let price: f64 = 4.35;\n    let cents = (price * 100.0) as i64;\n    println!(\"{cents}\");\n}",
"o": "435",
"tip": "4.35 × 100 is 434.999… in binary and as truncates. Round first.",
"fix": "fn main() {\n    let price: f64 = 4.35;\n    let cents = (price * 100.0).round() as i64;\n    println!(\"{cents}\");\n}"
},
{
"c": "fn main() {\n    let day = \"Sun\";\n    let rate = match day {\n        \"Sat\" => 1.5,\n        \"sun\" => 1.5,\n        _ => 1.0,\n    };\n    println!(\"{rate}\");\n}",
"o": "1.5",
"tip": "String patterns are case-sensitive, so \"Sun\" falls through to 1.0. List both days with the right spelling.",
"fix": "fn main() {\n    let day = \"Sun\";\n    let rate = match day {\n        \"Sat\" | \"Sun\" => 1.5,\n        _ => 1.0,\n    };\n    println!(\"{rate}\");\n}"
},
{
"c": "fn cents_to_string(c: i64) -> String {\n    format!(\"${}.{}\", c / 100, c % 100)\n}\n\nfn main() {\n    println!(\"{}\", cents_to_string(1205));\n}",
"o": "$12.05",
"tip": "{} prints 5 cents as \"5\", giving $12.5. Zero-pad to two digits with {:02}.",
"fix": "fn cents_to_string(c: i64) -> String {\n    format!(\"${}.{:02}\", c / 100, c % 100)\n}\n\nfn main() {\n    println!(\"{}\", cents_to_string(1205));\n}"
},
{
"c": "fn main() {\n    let tips = [450, 0, 320];\n    let mut count = 0;\n    for t in tips {\n        if t == 0 {\n            break;\n        }\n        count += 1;\n    }\n    println!(\"{count} tipped deliveries\");\n}",
"o": "2 tipped deliveries",
"tip": "break stops at the first zero, so the 320 tip is never counted. Use continue to skip zeros.",
"fix": "fn main() {\n    let tips = [450, 0, 320];\n    let mut count = 0;\n    for t in tips {\n        if t == 0 {\n            continue;\n        }\n        count += 1;\n    }\n    println!(\"{count} tipped deliveries\");\n}"
}
]
});
