/* generated from course-src/rust/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Errors, modules and I/O",
"blurb": "Building real programs: the std::error::Error trait and error chains, Box<dyn Error> for applications, organising code into modules with visibility rules, reading and writing files with std::fs and buffered I/O, command-line arguments and environment variables, and sorting and searching with Ordering, ending with a CSV sales report.",
"lessons": [
{
"t": "The Error trait and error chains",
"m": 14,
"b": "<p>Library-quality error types implement <code>std::error::Error</code>, which requires <code>Debug</code> and <code>Display</code> and optionally exposes the underlying cause through <code>source()</code>:</p>\n<pre><code>use std::{error::Error, fmt};\n\n#[derive(Debug)]\nenum ImportError {\n    Io(std::io::Error),\n    BadLine { line: usize, reason: String },\n}\n\nimpl fmt::Display for ImportError { ... }\n\nimpl Error for ImportError {\n    fn source(&amp;self) -&gt; Option&lt;&amp;(dyn Error + 'static)&gt; {\n        match self { ImportError::Io(e) =&gt; Some(e), _ =&gt; None }\n    }\n}\n\nimpl From&lt;std::io::Error&gt; for ImportError { fn from(e: std::io::Error) -&gt; Self { ImportError::Io(e) } }</code></pre>\n<ul><li>Display messages are lowercase and don't repeat the source's message; callers walk <code>source()</code> to print the whole chain.</li><li>Wrap lower-level errors as variants and provide <code>From</code> impls so <code>?</code> converts them.</li><li>In practice, libraries use the <code>thiserror</code> crate to derive all this; you're writing it by hand once to see what it generates.</li></ul>",
"ex": "use std::error::Error;\nuse std::fmt;\nuse std::num::ParseIntError;\n\n#[derive(Debug)]\nenum ImportError {\n    BadNumber { line: usize, source: ParseIntError },\n    Empty,\n}\n\nimpl fmt::Display for ImportError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            ImportError::BadNumber { line, .. } => write!(f, \"bad number on line {line}\"),\n            ImportError::Empty => write!(f, \"no data\"),\n        }\n    }\n}\n\nimpl Error for ImportError {\n    fn source(&self) -> Option<&(dyn Error + 'static)> {\n        match self {\n            ImportError::BadNumber { source, .. } => Some(source),\n            ImportError::Empty => None,\n        }\n    }\n}\n\nfn total(text: &str) -> Result<i64, ImportError> {\n    if text.trim().is_empty() {\n        return Err(ImportError::Empty);\n    }\n    let mut t = 0;\n    for (i, line) in text.lines().enumerate() {\n        t += line.trim().parse::<i64>().map_err(|e| ImportError::BadNumber { line: i + 1, source: e })?;\n    }\n    Ok(t)\n}\n\nfn report(e: &dyn Error) {\n    print!(\"error: {e}\");\n    let mut cause = e.source();\n    while let Some(c) = cause {\n        print!(\": {c}\");\n        cause = c.source();\n    }\n    println!();\n}\n\nfn main() {\n    println!(\"{:?}\", total(\"349\\n450\"));\n    for input in [\"349\\nx50\", \"\"] {\n        if let Err(e) = total(input) {\n            report(&e);\n        }\n    }\n}",
"task": "<p>Define <code>#[derive(Debug)] enum ConfigError { Missing(String), Invalid { key: String, source: std::num::ParseIntError } }</code> implementing <code>Display</code> (<code>missing key \"port\"</code> / <code>invalid value for \"port\"</code>) and <code>Error</code> with <code>source()</code> returning the ParseIntError for Invalid. Write <code>fn get_port(config: &amp;[(&amp;str, &amp;str)]) -> Result&lt;u16, ConfigError&gt;</code> that finds the <code>\"port\"</code> entry and parses it. Write <code>fn explain(e: &amp;dyn std::error::Error) -> String</code> joining the error and its sources with <code>\": \"</code>. Print for the three configs in the starter:</p>\n<pre><code>port 8080\nmissing key \"port\"\ninvalid value for \"port\": number too large to fit in target type</code></pre>",
"st": "use std::error::Error;\nuse std::fmt;\nuse std::num::ParseIntError;\n\nfn main() {\n    let configs: [&[(&str, &str)]; 3] = [&[(\"host\", \"shop.local\"), (\"port\", \"8080\")], &[(\"host\", \"shop.local\")], &[(\"port\", \"99999\")]];\n\n}",
"ck": "assert(/impl\\s+Error\\s+for\\s+ConfigError/.test(code) && /fn\\s+source\\s*\\(/.test(code), \"Implement Error for ConfigError with source().\");\nassert(/fn\\s+explain\\s*\\(\\s*e\\s*:\\s*&dyn\\s+Error\\s*\\)/.test(code) || /fn\\s+explain\\s*\\(\\s*e\\s*:\\s*&dyn\\s+std::error::Error\\s*\\)/.test(code), \"Write explain(e: &dyn Error).\");\nassert(out.trim() === \"port 8080\\nmissing key \\\"port\\\"\\ninvalid value for \\\"port\\\": number too large to fit in target type\", \"Check the three lines.\");",
"h": "let raw = config.iter().find(|(k, _)| *k == \"port\").map(|(_, v)| *v).ok_or_else(|| ConfigError::Missing(\"port\".to_string()))?;",
"s": "use std::error::Error;\nuse std::fmt;\nuse std::num::ParseIntError;\n\n#[derive(Debug)]\nenum ConfigError {\n    Missing(String),\n    Invalid { key: String, source: ParseIntError },\n}\n\nimpl fmt::Display for ConfigError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            ConfigError::Missing(k) => write!(f, \"missing key {k:?}\"),\n            ConfigError::Invalid { key, .. } => write!(f, \"invalid value for {key:?}\"),\n        }\n    }\n}\n\nimpl Error for ConfigError {\n    fn source(&self) -> Option<&(dyn Error + 'static)> {\n        match self {\n            ConfigError::Invalid { source, .. } => Some(source),\n            ConfigError::Missing(_) => None,\n        }\n    }\n}\n\nfn get_port(config: &[(&str, &str)]) -> Result<u16, ConfigError> {\n    let raw = config\n        .iter()\n        .find(|(k, _)| *k == \"port\")\n        .map(|(_, v)| *v)\n        .ok_or_else(|| ConfigError::Missing(\"port\".to_string()))?;\n    raw.parse::<u16>().map_err(|e| ConfigError::Invalid { key: \"port\".to_string(), source: e })\n}\n\nfn explain(e: &dyn Error) -> String {\n    let mut parts = vec![e.to_string()];\n    let mut cause = e.source();\n    while let Some(c) = cause {\n        parts.push(c.to_string());\n        cause = c.source();\n    }\n    parts.join(\": \")\n}\n\nfn main() {\n    let configs: [&[(&str, &str)]; 3] = [&[(\"host\", \"shop.local\"), (\"port\", \"8080\")], &[(\"host\", \"shop.local\")], &[(\"port\", \"99999\")]];\n    for c in configs {\n        match get_port(c) {\n            Ok(p) => println!(\"port {p}\"),\n            Err(e) => println!(\"{}\", explain(&e)),\n        }\n    }\n}",
"deeper": "<p>99999 parses as a number but doesn't fit in a u16 (max 65535), so the underlying ParseIntError says \"number too large to fit in target type\". The top-level message says what your code was doing; the source says why it failed, and the chain keeps both without duplicating text.</p>\n<p>Implementing Error lets your type travel inside <code>Box&lt;dyn Error&gt;</code>, interoperate with <code>?</code> in main, and be wrapped by other crates' errors.</p>",
"terms": [
[
"std",
"error::Error :: The standard trait for error types (Debug + Display + optional source)."
],
[
"source",
"The lower-level error that caused this one."
],
[
"error chain",
"An error and its sequence of sources."
],
[
"thiserror",
"A popular crate that derives Error implementations."
]
],
"mistakes": [
"Display messages that repeat the source's text.",
"Errors without a source, losing the root cause.",
"String errors in libraries."
],
"recap": [
"impl Error with Display and source().",
"Wrap causes as variants.",
"Walk source() to explain.",
"From impls for ?."
],
"qs": [
{
"q": "Which two traits must a type implement before implementing std::error::Error?",
"w": "Error: Debug + Display.",
"o": [
"Debug and Display",
"Clone and Copy",
"PartialEq and Hash"
],
"a": 0
},
{
"q": "What does source() return?",
"w": "For error chains.",
"o": [
"The lower-level error that caused this one, if any",
"The file the error happened in",
"The error's message"
],
"a": 0
},
{
"q": "What's printed?",
"w": "u16 tops out at 65535.",
"p": 1,
"c": "fn main() {\n    let e = \"70000\".parse::<u16>().unwrap_err();\n    println!(\"{e}\");\n}",
"a": "number too large to fit in target type"
},
{
"q": "Should a wrapping error's Display repeat the source's message?",
"w": "Avoid duplicated text.",
"o": [
"No; callers print the chain",
"Yes, always"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A leaf error.",
"p": 1,
"c": "use std::error::Error;\n\nfn main() {\n    let e = \"abc\".parse::<i32>().unwrap_err();\n    let as_dyn: &dyn Error = &e;\n    println!(\"{} {}\", as_dyn, as_dyn.source().is_none());\n}",
"a": "invalid digit found in string true"
},
{
"q": "Which crate is commonly used to derive Error implementations?",
"w": "anyhow is for applications.",
"a": "thiserror"
}
],
"exOut": "Ok(799)\nerror: bad number on line 2: invalid digit found in string\nerror: no data"
},
{
"t": "Box<dyn Error> and application errors",
"m": 12,
"b": "<p>Applications often don't need a precise error enum at every level; they need to report failures clearly. <code>Box&lt;dyn Error&gt;</code> holds any error type:</p>\n<pre><code>use std::error::Error;\n\nfn load(path: &amp;str) -&gt; Result&lt;Vec&lt;i64&gt;, Box&lt;dyn Error&gt;&gt; {\n    let text = std::fs::read_to_string(path)?;          // io::Error converts automatically\n    let mut out = Vec::new();\n    for line in text.lines() {\n        out.push(line.parse::&lt;i64&gt;()?);                 // ParseIntError too\n    }\n    if out.is_empty() {\n        return Err(\"file has no numbers\".into());       // &amp;str converts into Box&lt;dyn Error&gt;\n    }\n    Ok(out)\n}\n\nfn main() -&gt; Result&lt;(), Box&lt;dyn Error&gt;&gt; { ... }        // ? works in main</code></pre>\n<ul><li>Any type implementing Error converts into <code>Box&lt;dyn Error&gt;</code> via <code>?</code>, as do strings via <code>.into()</code>.</li><li>Callers can still inspect it with <code>e.downcast_ref::&lt;std::io::Error&gt;()</code>.</li><li>Rule of thumb: libraries define precise error enums; applications use a catch-all (<code>Box&lt;dyn Error&gt;</code>, or the <code>anyhow</code> crate, which adds context messages and backtraces).</li><li>When main returns Err, Rust prints <code>Error: ...</code> with the Debug format and exits with status 1.</li></ul>",
"ex": "use std::error::Error;\n\nfn parse_all(text: &str) -> Result<Vec<i64>, Box<dyn Error>> {\n    let mut out = Vec::new();\n    for line in text.lines() {\n        out.push(line.trim().parse::<i64>()?);\n    }\n    if out.is_empty() {\n        return Err(\"no numbers\".into());\n    }\n    Ok(out)\n}\n\nfn main() {\n    println!(\"{:?}\", parse_all(\"1\\n2\\n3\"));\n    for input in [\"1\\nzz\", \"\"] {\n        match parse_all(input) {\n            Ok(v) => println!(\"{v:?}\"),\n            Err(e) => {\n                let kind = if e.downcast_ref::<std::num::ParseIntError>().is_some() { \"parse\" } else { \"other\" };\n                println!(\"{kind}: {e}\");\n            }\n        }\n    }\n}",
"task": "<p>Write <code>fn average_tip(lines: &amp;[&amp;str]) -> Result&lt;f64, Box&lt;dyn std::error::Error&gt;&gt;</code>: each line is <code>driver,cents</code>; use <code>split_once(',')</code> with <code>.ok_or(...)?</code> (an error like <code>\"line 2: missing comma\"</code> converted with <code>format!(...).into()</code> or <code>ok_or_else(|| ...)</code>), parse cents with <code>?</code>, and return an error <code>\"no tips\"</code> for an empty list. Print for the four inputs in the starter: <code>avg 825.00</code>, <code>error: line 2: missing comma</code>, <code>error: invalid digit found in string</code>, <code>error: no tips</code>.</p>",
"st": "use std::error::Error;\n\nfn main() {\n    let inputs: [&[&str]; 4] = [&[\"Ana,1250\", \"Ben,400\"], &[\"Ana,1250\", \"Ben 400\"], &[\"Ana,12x0\"], &[]];\n\n}",
"ck": "assert(/Result<f64,\\s*Box<dyn\\s+(std::error::)?Error>>/.test(code), \"Return Result<f64, Box<dyn Error>>.\");\nassert(/\\.parse::<i64>\\(\\)\\s*\\?|\\.parse\\(\\)\\s*\\?/.test(code), \"Use ? on the parse.\");\nassert(out.trim() === \"avg 825.00\\nerror: line 2: missing comma\\nerror: invalid digit found in string\\nerror: no tips\", \"Check the four lines.\");",
"h": "let (_, cents) = line.split_once(',').ok_or_else(|| format!(\"line {}: missing comma\", i + 1))?;",
"s": "use std::error::Error;\n\nfn average_tip(lines: &[&str]) -> Result<f64, Box<dyn Error>> {\n    if lines.is_empty() {\n        return Err(\"no tips\".into());\n    }\n    let mut total = 0i64;\n    for (i, line) in lines.iter().enumerate() {\n        let (_, cents) = line.split_once(',').ok_or_else(|| format!(\"line {}: missing comma\", i + 1))?;\n        total += cents.trim().parse::<i64>()?;\n    }\n    Ok(total as f64 / lines.len() as f64)\n}\n\nfn main() {\n    let inputs: [&[&str]; 4] = [&[\"Ana,1250\", \"Ben,400\"], &[\"Ana,1250\", \"Ben 400\"], &[\"Ana,12x0\"], &[]];\n    for input in inputs {\n        match average_tip(input) {\n            Ok(avg) => println!(\"avg {avg:.2}\"),\n            Err(e) => println!(\"error: {e}\"),\n        }\n    }\n}",
"deeper": "<p><code>ok_or_else</code> builds the String error only when needed; <code>?</code> then converts the String into <code>Box&lt;dyn Error&gt;</code> through a standard From impl. The ParseIntError converts the same way, which is why mixing error types \"just works\" here.</p>\n<p>The trade-off: callers can't match on a Box&lt;dyn Error&gt; as easily as an enum. That's acceptable at the top of an application (where you mostly print and exit) and a poor choice inside a library others depend on.</p>",
"terms": [
[
"Box<dyn Error>",
"A heap-allocated error of any type implementing Error."
],
[
"downcast_ref",
"Checks whether a dyn Error is a specific concrete type."
],
[
"anyhow",
"A crate providing a convenient application-level error type."
]
],
"mistakes": [
"Box<dyn Error> in library APIs callers need to match on.",
"unwrap() in main instead of returning Result.",
"Losing context: return errors that say what was being done."
],
"recap": [
"Result<T, Box<dyn Error>> in applications.",
"? converts any Error; \"msg\".into() for strings.",
"main can return Result.",
"downcast_ref to inspect."
],
"qs": [
{
"q": "What's printed?",
"w": "? converts ParseIntError.",
"p": 1,
"c": "use std::error::Error;\n\nfn f(s: &str) -> Result<i32, Box<dyn Error>> {\n    Ok(s.parse::<i32>()? * 2)\n}\n\nfn main() {\n    println!(\"{:?} {}\", f(\"21\").ok(), f(\"x\").is_err());\n}",
"a": "Some(42) true"
},
{
"q": "How do you turn a &str into a Box<dyn Error>?",
"w": "Standard From impl.",
"o": [
"\"message\".into()",
"Box::new(\"message\")",
"Error::from_str(\"message\")"
],
"a": 0
},
{
"q": "What happens when main returns an Err?",
"w": "Exit status 1.",
"o": [
"The error's Debug form is printed and the process exits with a failure status",
"Nothing is printed",
"It panics with a backtrace always"
],
"a": 0
},
{
"q": "Which should a reusable library expose: a precise error enum or Box<dyn Error>?",
"w": "Callers need to match.",
"o": [
"A precise error enum",
"Box<dyn Error>"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Display of the boxed error.",
"p": 1,
"c": "use std::error::Error;\n\nfn main() {\n    let e: Box<dyn Error> = \"disk full\".into();\n    println!(\"{e}\");\n}",
"a": "disk full"
},
{
"q": "Which method checks a Box<dyn Error>'s concrete type?",
"w": "e.downcast_ref::<io::Error>().",
"a": "downcast_ref"
}
],
"exOut": "Ok([1, 2, 3])\nparse: invalid digit found in string\nother: no numbers"
},
{
"t": "Modules and visibility",
"m": 12,
"b": "<p>Rust code is organised into <strong>modules</strong> (namespaces) inside a <strong>crate</strong> (a library or binary). Everything is private by default:</p>\n<pre><code>mod pricing {\n    pub const TAX_BP: i64 = 725;\n    pub fn with_tax(c: i64) -&gt; i64 { c + round_div(c * TAX_BP, 10_000) }\n    fn round_div(n: i64, d: i64) -&gt; i64 { (n + d / 2) / d }    // private helper\n\n    pub struct Price { pub cents: i64, currency: String }        // field visibility per field\n    impl Price { pub fn usd(cents: i64) -&gt; Self { Price { cents, currency: \"USD\".into() } } }\n\n    pub mod coupons { pub fn save10(c: i64) -&gt; i64 { c - (c * 10 + 50) / 100 } }\n}\n\nuse pricing::{with_tax, coupons::save10};</code></pre>\n<ul><li>In a project, <code>mod pricing;</code> loads <code>src/pricing.rs</code> (or <code>src/pricing/mod.rs</code>); the file tree mirrors the module tree.</li><li><code>pub</code> makes an item visible to the parent module; <code>pub(crate)</code> limits it to the crate. Struct fields are private unless each is marked <code>pub</code>, so a struct with a private field can only be built through its constructor: invariants enforced by the compiler.</li><li>Paths: <code>crate::</code> (crate root), <code>super::</code> (parent), <code>self::</code>.</li><li><code>use</code> brings names into scope; conventions: import the parent module for functions (<code>pricing::with_tax</code>), the type itself for types.</li><li>External crates are listed in <code>Cargo.toml</code> and used by name (<code>use serde::Deserialize;</code>).</li></ul>",
"ex": "mod pricing {\n    pub const TAX_BP: i64 = 725;\n\n    pub fn with_tax(c: i64) -> i64 {\n        c + round_div(c * TAX_BP, 10_000)\n    }\n\n    fn round_div(n: i64, d: i64) -> i64 {\n        (n + d / 2) / d\n    }\n\n    pub struct Price {\n        pub cents: i64,\n        currency: String,\n    }\n\n    impl Price {\n        pub fn usd(cents: i64) -> Self {\n            Price { cents, currency: \"USD\".to_string() }\n        }\n        pub fn label(&self) -> String {\n            format!(\"{} {}\", self.cents, self.currency)\n        }\n    }\n\n    pub mod coupons {\n        pub fn save10(c: i64) -> i64 {\n            c - (c * 10 + 50) / 100\n        }\n    }\n}\n\nuse pricing::coupons::save10;\nuse pricing::Price;\n\nfn main() {\n    println!(\"{}\", pricing::with_tax(2000));\n    let p = Price::usd(1299);\n    println!(\"{} {}\", p.cents, p.label());\n    println!(\"{} {}\", save10(5000), pricing::TAX_BP);\n}",
"task": "<p>Organise a shift module. Inside <code>mod shift</code>: a public struct <code>Punch</code> with public <code>in_min</code> and <code>out_min</code>, a public function <code>minutes_worked(punches: &amp;[Punch]) -> i64</code>, a public function <code>as_hours(minutes: i64) -> String</code> (<code>8:00</code>), a public constant <code>OVERTIME_AFTER: i64 = 480</code>, and a <em>private</em> helper <code>pad2(n: i64) -> String</code> used by as_hours. From main, call them through <code>shift::</code> paths (bring Punch in with <code>use</code>) for two days: punches 540→720, 750→1050 print <code>worked 8:00</code> and <code>overtime 0:00</code>; punches 480→780, 810→1080 print <code>worked 9:30</code> and <code>overtime 1:30</code>.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/mod\\s+shift\\s*\\{/.test(code), \"Create mod shift.\");\nassert(/pub\\s+fn\\s+minutes_worked/.test(code) && /pub\\s+fn\\s+as_hours/.test(code), \"Make minutes_worked and as_hours pub.\");\nassert(/\\n\\s*fn\\s+pad2/.test(code) && !/pub\\s+fn\\s+pad2/.test(code), \"Keep pad2 private.\");\nassert(/use\\s+shift::Punch/.test(code), \"Bring Punch into scope with use.\");\nassert(out.trim() === \"worked 8:00\\novertime 0:00\\nworked 9:30\\novertime 1:30\", \"Check the four lines.\");",
"h": "pub fn as_hours(m: i64) -> String { format!(\"{}:{}\", m / 60, pad2(m % 60)) }",
"s": "mod shift {\n    pub const OVERTIME_AFTER: i64 = 480;\n\n    pub struct Punch {\n        pub in_min: i64,\n        pub out_min: i64,\n    }\n\n    pub fn minutes_worked(punches: &[Punch]) -> i64 {\n        punches.iter().map(|p| p.out_min - p.in_min).sum()\n    }\n\n    pub fn as_hours(minutes: i64) -> String {\n        format!(\"{}:{}\", minutes / 60, pad2(minutes % 60))\n    }\n\n    fn pad2(n: i64) -> String {\n        format!(\"{n:02}\")\n    }\n}\n\nuse shift::Punch;\n\nfn main() {\n    let days = [\n        vec![Punch { in_min: 540, out_min: 720 }, Punch { in_min: 750, out_min: 1050 }],\n        vec![Punch { in_min: 480, out_min: 780 }, Punch { in_min: 810, out_min: 1080 }],\n    ];\n    for day in &days {\n        let m = shift::minutes_worked(day);\n        println!(\"worked {}\", shift::as_hours(m));\n        println!(\"overtime {}\", shift::as_hours((m - shift::OVERTIME_AFTER).max(0)));\n    }\n}",
"deeper": "<p>Rust's privacy is checked at compile time and is per module, not per type: code inside <code>mod shift</code> can use <code>pad2</code> and every field, code outside can't. Keeping helpers private means you can change them freely without breaking anyone.</p>\n<p>In a Cargo project this becomes <code>src/shift.rs</code> plus <code>mod shift;</code> in <code>main.rs</code>. Libraries re-export a clean public API with <code>pub use</code>, hiding their internal file layout.</p>",
"terms": [
[
"crate",
"A compilation unit: a library or a binary."
],
[
"module",
"A namespace inside a crate, declared with mod."
],
[
"pub",
"Makes an item visible outside its module."
],
[
"use",
"Brings a path into scope."
],
[
"pub(crate)",
"Visible anywhere in the current crate, but not outside it."
]
],
"mistakes": [
"Making every field pub, bypassing constructors.",
"Forgetting pub on items needed outside the module.",
"Deep module trees that mirror nothing useful."
],
"recap": [
"mod name { ... } or mod name; with a file.",
"Private by default; pub per item and field.",
"crate::, super::, self:: paths.",
"use to shorten paths."
],
"qs": [
{
"q": "What's printed?",
"w": "Private helpers are usable inside the module.",
"p": 1,
"c": "mod a {\n    pub fn f() -> i32 {\n        helper() * 2\n    }\n    fn helper() -> i32 {\n        21\n    }\n}\n\nfn main() {\n    println!(\"{}\", a::f());\n}",
"a": "42"
},
{
"q": "Are struct fields public when the struct is marked pub?",
"w": "Per-field visibility.",
"o": [
"No, each field needs its own pub",
"Yes, all of them"
],
"a": 0
},
{
"q": "What does mod pricing; (with a semicolon) do in a Cargo project?",
"w": "The file tree mirrors modules.",
"o": [
"Loads the module from src/pricing.rs (or src/pricing/mod.rs)",
"Declares an empty module",
"Imports an external crate"
],
"a": 0
},
{
"q": "What's printed?",
"w": "super:: refers to the parent module.",
"p": 1,
"c": "mod shop {\n    pub mod till {\n        pub fn open() -> &'static str {\n            super::name()\n        }\n    }\n    fn name() -> &'static str {\n        \"downtown\"\n    }\n}\n\nfn main() {\n    println!(\"{}\", shop::till::open());\n}",
"a": "downtown"
},
{
"q": "Which visibility limits an item to the current crate?",
"w": "Not exported to other crates.",
"a": "pub(crate)"
},
{
"q": "Why keep struct fields private and provide a constructor?",
"w": "Encapsulation.",
"o": [
"So every value is created through code that enforces its invariants",
"Private fields are faster",
"Rust requires it"
],
"a": 0
}
],
"exOut": "2145\n1299 1299 USD\n4500 725"
},
{
"t": "Files and I/O",
"m": 14,
"b": "<p><code>std::fs</code> and <code>std::io</code> cover files and streams:</p>\n<pre><code>use std::fs;\nuse std::io::{self, BufRead, BufReader, BufWriter, Write};\n\nlet text = fs::read_to_string(\"orders.csv\")?;           // whole file as a String\nfs::write(\"report.txt\", \"total 2985\\n\")?;               // create or overwrite\n\nlet file = fs::File::open(\"big.log\")?;                  // stream large files\nfor line in BufReader::new(file).lines() {\n    let line = line?;                                    // each line is a Result\n}\n\nlet mut out = BufWriter::new(fs::File::create(\"out.txt\")?);\nwriteln!(out, \"{} {}\", sku, qty)?;                       // write! / writeln! to any Write\nout.flush()?;\n\nfs::create_dir_all(\"data/2026\")?; std::env::temp_dir()</code></pre>\n<ul><li>Every I/O operation returns <code>io::Result&lt;T&gt;</code>; use <code>?</code>. A missing file gives <code>io::ErrorKind::NotFound</code>.</li><li>Files close automatically when dropped (RAII). <code>BufWriter</code> flushes on drop but silently ignores errors there, so call <code>flush()</code> explicitly.</li><li>Functions taking <code>impl Read</code>/<code>impl Write</code> (or <code>impl BufRead</code>) work with files, network sockets, and in-memory buffers like <code>&amp;[u8]</code> and <code>Vec&lt;u8&gt;</code> in tests.</li><li><code>std::path::Path</code>/<code>PathBuf</code> build paths portably: <code>dir.join(\"orders.csv\")</code>.</li></ul>",
"ex": "use std::fs;\nuse std::io::{self, BufRead, BufReader, BufWriter, Write};\n\nfn count_lines(input: impl BufRead) -> io::Result<usize> {\n    let mut n = 0;\n    for line in input.lines() {\n        line?;\n        n += 1;\n    }\n    Ok(n)\n}\n\nfn main() -> io::Result<()> {\n    let dir = std::env::temp_dir().join(format!(\"codepath-{}\", std::process::id()));\n    fs::create_dir_all(&dir)?;\n    let path = dir.join(\"orders.csv\");\n    fs::write(&path, \"oats,2\\ntea,1\\n\")?;\n    let text = fs::read_to_string(&path)?;\n    println!(\"{} bytes: {:?}\", text.len(), text);\n    let file = fs::File::open(&path)?;\n    for line in BufReader::new(file).lines() {\n        println!(\"line: {}\", line?);\n    }\n    println!(\"{}\", count_lines(\"a\\nb\\nc\\n\".as_bytes())?);\n    let mut buf = Vec::new();\n    writeln!(buf, \"total {}\", 2985)?;\n    println!(\"{:?}\", String::from_utf8_lossy(&buf));\n    let missing = fs::read_to_string(dir.join(\"nope.csv\"));\n    println!(\"{}\", matches!(missing, Err(ref e) if e.kind() == io::ErrorKind::NotFound));\n    let mut w = BufWriter::new(fs::File::create(dir.join(\"out.txt\"))?);\n    writeln!(w, \"done\")?;\n    w.flush()?;\n    fs::remove_dir_all(&dir)?;\n    Ok(())\n}",
"task": "<p>Write an end-of-day export. In a temporary directory (<code>std::env::temp_dir().join(...)</code>, removed at the end), write <code>sales.csv</code> from the starter's text with <code>fs::write</code>. Write <code>fn summarize(input: &amp;Path, output: &amp;Path) -> io::Result&lt;()&gt;</code> that reads lines through a <code>BufReader</code>, totals cents per category in a <code>BTreeMap</code>, and writes <code>category total</code> lines plus <code>TOTAL n</code> through a <code>BufWriter</code> with <code>writeln!</code>, flushing at the end. Print the output file's contents, then call summarize on a missing file and print <code>missing input: true</code> by checking <code>e.kind() == io::ErrorKind::NotFound</code>:</p>\n<pre><code>bakery 1048\ndairy 389\nproduce 1548\nTOTAL 2985\nmissing input: true</code></pre>",
"st": "use std::collections::BTreeMap;\nuse std::fs;\nuse std::io::{self, BufRead, BufReader, BufWriter, Write};\nuse std::path::Path;\n\nconst SALES: &str = \"produce,249\nbakery,599\ndairy,389\nproduce,1299\nbakery,449\n\";\n\nfn main() -> io::Result<()> {\n\n    Ok(())\n}",
"ck": "assert(/BufReader::new/.test(code) && /BufWriter::new/.test(code) && /writeln!/.test(code), \"Read with BufReader and write with BufWriter and writeln!.\");\nassert(/\\.flush\\(\\)/.test(code), \"Flush the writer.\");\nassert(/ErrorKind::NotFound/.test(code), \"Detect the missing file with ErrorKind::NotFound.\");\nassert(out.trim() === \"bakery 1048\\ndairy 389\\nproduce 1548\\nTOTAL 2985\\nmissing input: true\", \"Check the output.\");",
"h": "for line in BufReader::new(fs::File::open(input)?).lines() { let line = line?; if let Some((cat, amt)) = line.split_once(',') { ... } }",
"s": "use std::collections::BTreeMap;\nuse std::fs;\nuse std::io::{self, BufRead, BufReader, BufWriter, Write};\nuse std::path::Path;\n\nconst SALES: &str = \"produce,249\nbakery,599\ndairy,389\nproduce,1299\nbakery,449\n\";\n\nfn summarize(input: &Path, output: &Path) -> io::Result<()> {\n    let reader = BufReader::new(fs::File::open(input)?);\n    let mut totals: BTreeMap<String, i64> = BTreeMap::new();\n    for line in reader.lines() {\n        let line = line?;\n        let Some((cat, amt)) = line.split_once(',') else { continue };\n        let amt: i64 = amt\n            .trim()\n            .parse()\n            .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, format!(\"bad amount {amt:?}\")))?;\n        *totals.entry(cat.to_string()).or_insert(0) += amt;\n    }\n    let mut w = BufWriter::new(fs::File::create(output)?);\n    let mut sum = 0;\n    for (cat, t) in &totals {\n        writeln!(w, \"{cat} {t}\")?;\n        sum += t;\n    }\n    writeln!(w, \"TOTAL {sum}\")?;\n    w.flush()?;\n    Ok(())\n}\n\nfn main() -> io::Result<()> {\n    let dir = std::env::temp_dir().join(format!(\"eod-{}\", std::process::id()));\n    fs::create_dir_all(&dir)?;\n    let input = dir.join(\"sales.csv\");\n    let output = dir.join(\"summary.txt\");\n    fs::write(&input, SALES)?;\n    summarize(&input, &output)?;\n    print!(\"{}\", fs::read_to_string(&output)?);\n    match summarize(&dir.join(\"nope.csv\"), &output) {\n        Err(e) => println!(\"missing input: {}\", e.kind() == io::ErrorKind::NotFound),\n        Ok(()) => println!(\"missing input: false\"),\n    }\n    fs::remove_dir_all(&dir)?;\n    Ok(())\n}",
"deeper": "<p>A bad amount is turned into an <code>io::Error</code> of kind <code>InvalidData</code> so the function can keep a single <code>io::Result</code> return type. In a bigger program you'd define an error enum with an Io variant and a Parse variant instead.</p>\n<p>Naming the temp directory with <code>std::process::id()</code> keeps simultaneous runs from colliding. Production code uses the <code>tempfile</code> crate, which also cleans up automatically.</p>",
"terms": [
[
"io",
"Result :: Result<T, io::Error>, returned by I/O operations."
],
[
"BufReader / BufWriter",
"Buffered wrappers that reduce system calls."
],
[
"BufRead",
"The trait providing lines() on buffered readers."
],
[
"writeln!",
"Formats a line into any Write implementor."
],
[
"ErrorKind",
"The category of an io::Error (NotFound, PermissionDenied...)."
]
],
"mistakes": [
"Unbuffered line-by-line reading of large files.",
"Relying on drop to flush (errors are ignored).",
"Hard-coding / in paths instead of Path::join."
],
"recap": [
"fs::read_to_string, fs::write.",
"BufReader::lines(), BufWriter + writeln! + flush.",
"io::Result and ?.",
"impl BufRead / impl Write for testable code."
],
"qs": [
{
"q": "What's printed?",
"w": "The blank line counts.",
"p": 1,
"c": "use std::io::BufRead;\n\nfn main() {\n    let data = \"a\\nb\\n\\nc\";\n    let n = data.as_bytes().lines().count();\n    println!(\"{n}\");\n}",
"a": "4"
},
{
"q": "Why call flush() on a BufWriter rather than relying on drop?",
"w": "Check write errors.",
"o": [
"Errors during the drop-time flush are silently ignored",
"Drop never flushes",
"flush makes writes faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "\"4-2\" is three bytes.",
"p": 1,
"c": "use std::io::Write;\n\nfn main() {\n    let mut buf: Vec<u8> = Vec::new();\n    write!(buf, \"{}-{}\", 4, 2).unwrap();\n    println!(\"{}\", buf.len());\n}",
"a": "3"
},
{
"q": "Which ErrorKind indicates a missing file?",
"w": "e.kind().",
"a": [
"NotFound",
"io::ErrorKind::NotFound"
]
},
{
"q": "Why write functions against impl BufRead instead of File?",
"w": "Testable I/O.",
"o": [
"They then work with files, sockets and in-memory test data",
"File can't be read line by line",
"It's required by fs"
],
"a": 0
},
{
"q": "What's printed?",
"w": "OsStr values print quoted in Debug.",
"p": 1,
"c": "use std::path::Path;\n\nfn main() {\n    let p = Path::new(\"data\").join(\"2026\").join(\"nov.csv\");\n    println!(\"{:?} {:?}\", p.file_name().unwrap(), p.extension().unwrap());\n}",
"a": "\"nov.csv\" \"csv\""
}
],
"exOut": "13 bytes: \"oats,2\\ntea,1\\n\"\nline: oats,2\nline: tea,1\n3\n\"total 2985\\n\"\ntrue"
},
{
"t": "Command-line programs",
"m": 12,
"b": "<p>Most Rust tools are command-line programs. The standard library provides the basics:</p>\n<pre><code>let args: Vec&lt;String&gt; = std::env::args().collect();   // args[0] is the program name\nlet key = std::env::var(\"API_KEY\");                    // Result&lt;String, VarError&gt;\nstd::process::exit(2);                                 // exit with a status code\neprintln!(\"error: {e}\");                               // errors go to stderr</code></pre>\n<ul><li>Parse arguments into a config struct early, returning a Result, and report usage errors clearly on stderr with a non-zero exit status.</li><li>Keep logic in functions that take the parsed config (testable); keep <code>main</code> thin.</li><li>Exit codes: 0 success, 1 general failure, 2 usage error (by convention).</li><li>Real tools use the <code>clap</code> crate (derive-based argument parsing with help text); the pattern below is what clap generates for you.</li><li><code>std::process::exit</code> doesn't run destructors: flush and clean up first, or return from main.</li></ul>",
"ex": "#[derive(Debug)]\nstruct Config {\n    file: String,\n    top: usize,\n    verbose: bool,\n}\n\nfn parse_args(args: &[&str]) -> Result<Config, String> {\n    let mut file = None;\n    let mut top = 3;\n    let mut verbose = false;\n    let mut i = 0;\n    while i < args.len() {\n        match args[i] {\n            \"-v\" | \"--verbose\" => verbose = true,\n            \"--top\" => {\n                i += 1;\n                let v = args.get(i).ok_or(\"--top needs a number\")?;\n                top = v.parse().map_err(|_| format!(\"--top: bad number {v:?}\"))?;\n            }\n            flag if flag.starts_with('-') => return Err(format!(\"unknown flag {flag}\")),\n            path => file = Some(path.to_string()),\n        }\n        i += 1;\n    }\n    Ok(Config { file: file.ok_or(\"missing FILE\")?, top, verbose })\n}\n\nfn main() {\n    for argv in [vec![\"sales.csv\", \"--top\", \"5\", \"-v\"], vec![\"--top\"], vec![\"sales.csv\", \"--color\"], vec![\"-v\"]] {\n        match parse_args(&argv) {\n            Ok(c) => println!(\"{:?}\", c),\n            Err(e) => println!(\"usage error: {e}\"),\n        }\n    }\n    println!(\"program name present: {}\", std::env::args().count() >= 1);\n    println!(\"{}\", std::env::var(\"CODEPATH_SURELY_UNSET\").is_err());\n}",
"task": "<p>Write <code>fn parse_args(args: &amp;[&amp;str]) -> Result&lt;Options, String&gt;</code> for a report tool: <code>Options { store: String, min_cents: i64, sort_desc: bool }</code>. Accept <code>--store NAME</code> (required), <code>--min CENTS</code> (default 0, must parse), and <code>--desc</code>. Errors: <code>missing --store</code>, <code>--min needs a value</code>, <code>bad --min \"x\"</code>, <code>unknown argument \"--bogus\"</code>. Then <code>fn run(opts: &amp;Options, sales: &amp;[(&amp;str, i64)]) -> Vec&lt;i64&gt;</code> returning that store's amounts ≥ min, sorted ascending or descending. Print for the five argument lists in the starter:</p>\n<pre><code>[1299, 899, 349]\n[349, 899, 1299]\nusage: missing --store\nusage: bad --min \"x\"\nusage: unknown argument \"--bogus\"</code></pre>",
"st": "fn main() {\n    let sales = [(\"east\", 349), (\"west\", 450), (\"east\", 1299), (\"east\", 120), (\"east\", 899)];\n    let argvs: [&[&str]; 5] = [\n        &[\"--store\", \"east\", \"--min\", \"300\", \"--desc\"],\n        &[\"--min\", \"300\", \"--store\", \"east\"],\n        &[\"--desc\"],\n        &[\"--store\", \"east\", \"--min\", \"x\"],\n        &[\"--store\", \"east\", \"--bogus\"],\n    ];\n\n}",
"ck": "assert(/fn\\s+parse_args\\s*\\([^)]*\\)\\s*->\\s*Result<\\s*Options\\s*,\\s*String\\s*>/.test(code), \"parse_args returns Result<Options, String>.\");\nassert(/fn\\s+run\\s*\\(\\s*opts\\s*:\\s*&Options/.test(code), \"run takes &Options.\");\nassert(out.trim() === \"[1299, 899, 349]\\n[349, 899, 1299]\\nusage: missing --store\\nusage: bad --min \\\"x\\\"\\nusage: unknown argument \\\"--bogus\\\"\", \"Check the five lines.\");",
"h": "match args[i] { \"--store\" => { i += 1; store = Some(args.get(i).ok_or(\"--store needs a value\")?.to_string()); } ... other => return Err(format!(\"unknown argument {other:?}\")) }",
"s": "struct Options {\n    store: String,\n    min_cents: i64,\n    sort_desc: bool,\n}\n\nfn parse_args(args: &[&str]) -> Result<Options, String> {\n    let mut store = None;\n    let mut min_cents = 0;\n    let mut sort_desc = false;\n    let mut i = 0;\n    while i < args.len() {\n        match args[i] {\n            \"--store\" => {\n                i += 1;\n                store = Some(args.get(i).ok_or(\"--store needs a value\")?.to_string());\n            }\n            \"--min\" => {\n                i += 1;\n                let v = args.get(i).ok_or(\"--min needs a value\")?;\n                min_cents = v.parse().map_err(|_| format!(\"bad --min {v:?}\"))?;\n            }\n            \"--desc\" => sort_desc = true,\n            other => return Err(format!(\"unknown argument {other:?}\")),\n        }\n        i += 1;\n    }\n    Ok(Options { store: store.ok_or(\"missing --store\")?, min_cents, sort_desc })\n}\n\nfn run(opts: &Options, sales: &[(&str, i64)]) -> Vec<i64> {\n    let mut v: Vec<i64> = sales\n        .iter()\n        .filter(|(s, c)| *s == opts.store && *c >= opts.min_cents)\n        .map(|(_, c)| *c)\n        .collect();\n    v.sort();\n    if opts.sort_desc {\n        v.reverse();\n    }\n    v\n}\n\nfn main() {\n    let sales = [(\"east\", 349), (\"west\", 450), (\"east\", 1299), (\"east\", 120), (\"east\", 899)];\n    let argvs: [&[&str]; 5] = [\n        &[\"--store\", \"east\", \"--min\", \"300\", \"--desc\"],\n        &[\"--min\", \"300\", \"--store\", \"east\"],\n        &[\"--desc\"],\n        &[\"--store\", \"east\", \"--min\", \"x\"],\n        &[\"--store\", \"east\", \"--bogus\"],\n    ];\n    for argv in argvs {\n        match parse_args(argv) {\n            Ok(o) => println!(\"{:?}\", run(&o, &sales)),\n            Err(e) => println!(\"usage: {e}\"),\n        }\n    }\n}",
"deeper": "<p>On your Mac, main would be: <code>let args: Vec&lt;String&gt; = std::env::args().skip(1).collect(); let refs: Vec&lt;&amp;str&gt; = args.iter().map(|s| s.as_str()).collect(); match parse_args(&amp;refs) { Err(e) =&gt; { eprintln!(\"usage: {e}\"); std::process::exit(2); } ... }</code>. Testing parse_args with string slices, as here, needs no process at all.</p>\n<p><code>ok_or(\"...\")?</code> works because &amp;str converts into String through <code>From</code>, the error type of parse_args. The ? operator's From conversion shows up everywhere once you know to look for it.</p>",
"terms": [
[
"std",
"env::args :: An iterator over the command-line arguments."
],
[
"std",
"env::var :: Reads an environment variable."
],
[
"exit status",
"The number a process returns to its caller (0 = success)."
],
[
"stderr",
"The error output stream (eprintln!)."
],
[
"clap",
"The most popular Rust argument-parsing crate."
]
],
"mistakes": [
"Parsing arguments deep inside program logic.",
"Printing usage errors to stdout with exit status 0.",
"process::exit before flushing buffered output."
],
"recap": [
"args().collect(), env::var.",
"Parse into a config struct with Result.",
"eprintln! and non-zero exit codes for errors.",
"Thin main, testable functions."
],
"qs": [
{
"q": "What is args[0] when collecting std::env::args()?",
"w": "Skip it with .skip(1).",
"o": [
"The program's own name or path",
"The first user argument",
"Empty"
],
"a": 0
},
{
"q": "Which macro writes to standard error?",
"w": "Keeps errors out of piped output.",
"a": [
"eprintln!",
"eprintln"
]
},
{
"q": "What's printed?",
"w": "Missing variable, fallback value.",
"p": 1,
"c": "fn main() {\n    let r = std::env::var(\"CODEPATH_DEFINITELY_NOT_SET_42\");\n    println!(\"{}\", r.unwrap_or_else(|_| \"default\".to_string()));\n}",
"a": "default"
},
{
"q": "Conventionally, which exit status signals a usage error?",
"w": "0 means success.",
"o": [
"2",
"0",
"127"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The value after the flag.",
"p": 1,
"c": "fn main() {\n    let args = [\"prog\", \"--top\", \"5\"];\n    let pos = args.iter().position(|a| *a == \"--top\").unwrap();\n    let n: u32 = args[pos + 1].parse().unwrap();\n    println!(\"{}\", n * 2);\n}",
"a": "10"
},
{
"q": "Does std::process::exit run destructors (like flushing a BufWriter)?",
"w": "Return from main instead where possible.",
"o": [
"No",
"Yes"
],
"a": 0
}
],
"exOut": "Config { file: \"sales.csv\", top: 5, verbose: true }\nusage error: --top needs a number\nusage error: unknown flag --color\nusage error: missing FILE\nprogram name present: true\ntrue"
},
{
"t": "Sorting, searching and Ordering",
"m": 12,
"b": "<p>Comparisons in Rust produce a <code>std::cmp::Ordering</code> (<code>Less</code>, <code>Equal</code>, <code>Greater</code>), which composes neatly:</p>\n<pre><code>orders.sort_by_key(|o| o.cents);                                  // by one key\norders.sort_by_key(|o| std::cmp::Reverse(o.cents));               // descending\norders.sort_by(|a, b| b.cents.cmp(&amp;a.cents).then_with(|| a.id.cmp(&amp;b.id)));\ndrivers.sort_by(|a, b| a.rating.total_cmp(&amp;b.rating));           // floats\nlet pos = sorted.binary_search(&amp;899);                              // Ok(index) or Err(insert_at)\norders.iter().max_by_key(|o| o.cents); orders.iter().min_by(|a, b| ...);\nsorted.partition_point(|&amp;c| c &lt; 500)                             // first index where false</code></pre>\n<ul><li><code>sort</code>/<code>sort_by</code>/<code>sort_by_key</code> are stable; <code>sort_unstable*</code> are faster and use no extra memory.</li><li><code>.then()</code> / <code>.then_with()</code> chain tie-breakers; <code>.reverse()</code> flips an Ordering.</li><li><code>sort_by_key</code> recomputes the key per comparison; <code>sort_by_cached_key</code> computes each once (good for expensive keys like lowercase strings).</li><li><code>binary_search</code> requires sorted data and returns <code>Err(i)</code> with the insertion point when not found.</li></ul>",
"ex": "use std::cmp::{Ordering, Reverse};\n\n#[derive(Debug)]\nstruct Driver {\n    name: &'static str,\n    deliveries: u32,\n    rating: f64,\n}\n\nfn main() {\n    let mut board = vec![\n        Driver { name: \"Ben\", deliveries: 38, rating: 4.7 },\n        Driver { name: \"Dee\", deliveries: 42, rating: 4.9 },\n        Driver { name: \"Ana\", deliveries: 38, rating: 4.8 },\n        Driver { name: \"Al\", deliveries: 42, rating: 4.9 },\n    ];\n    board.sort_by(|a, b| {\n        b.deliveries\n            .cmp(&a.deliveries)\n            .then_with(|| b.rating.total_cmp(&a.rating))\n            .then_with(|| a.name.cmp(b.name))\n    });\n    let names: Vec<&str> = board.iter().map(|d| d.name).collect();\n    println!(\"{:?}\", names);\n    let mut prices = vec![899, 120, 450, 349];\n    prices.sort_by_key(|&p| Reverse(p));\n    println!(\"{:?}\", prices);\n    prices.sort();\n    println!(\"{:?} {:?}\", prices.binary_search(&450), prices.binary_search(&500));\n    println!(\"{}\", prices.partition_point(|&p| p < 400));\n    println!(\"{:?}\", 3.cmp(&5));\n    println!(\"{:?}\", board.iter().max_by_key(|d| d.deliveries).map(|d| d.name));\n    let o = \"b\".cmp(\"a\").then(Ordering::Less);\n    println!(\"{:?}\", o);\n}",
"task": "<p>Rank a leaderboard: <code>Driver { name, deliveries, rating }</code>. Sort by deliveries descending, then rating descending (<code>total_cmp</code>), then name ascending, and print <code>1. Al 42 4.9</code> style lines. Then, using a separate sorted <code>Vec&lt;u32&gt;</code> of delivery counts, use <code>binary_search</code> to report whether 40 appears (<code>40 found: false, would go at index 3</code>) and <code>partition_point</code> to count drivers with fewer than 35 deliveries (<code>under 35: 1</code>).</p>",
"st": "struct Driver {\n    name: &'static str,\n    deliveries: u32,\n    rating: f64,\n}\n\nfn main() {\n    let mut board = vec![\n        Driver { name: \"Ben\", deliveries: 38, rating: 4.7 },\n        Driver { name: \"Dee\", deliveries: 42, rating: 4.9 },\n        Driver { name: \"Ana\", deliveries: 38, rating: 4.8 },\n        Driver { name: \"Cy\", deliveries: 29, rating: 5.0 },\n        Driver { name: \"Al\", deliveries: 42, rating: 4.9 },\n    ];\n\n}",
"ck": "assert(/then_with|\\.then\\(/.test(code) && /total_cmp/.test(code), \"Chain comparisons with then/then_with and compare ratings with total_cmp.\");\nassert(/binary_search/.test(code) && /partition_point/.test(code), \"Use binary_search and partition_point.\");\nassert(out.trim() === \"1. Al 42 4.9\\n2. Dee 42 4.9\\n3. Ana 38 4.8\\n4. Ben 38 4.7\\n5. Cy 29 5\\n40 found: false, would go at index 3\\nunder 35: 1\", \"Check the output.\");",
"h": "match counts.binary_search(&40) { Ok(i) => ..., Err(i) => println!(\"40 found: false, would go at index {i}\") }",
"s": "struct Driver {\n    name: &'static str,\n    deliveries: u32,\n    rating: f64,\n}\n\nfn main() {\n    let mut board = vec![\n        Driver { name: \"Ben\", deliveries: 38, rating: 4.7 },\n        Driver { name: \"Dee\", deliveries: 42, rating: 4.9 },\n        Driver { name: \"Ana\", deliveries: 38, rating: 4.8 },\n        Driver { name: \"Cy\", deliveries: 29, rating: 5.0 },\n        Driver { name: \"Al\", deliveries: 42, rating: 4.9 },\n    ];\n    board.sort_by(|a, b| {\n        b.deliveries\n            .cmp(&a.deliveries)\n            .then_with(|| b.rating.total_cmp(&a.rating))\n            .then_with(|| a.name.cmp(b.name))\n    });\n    for (i, d) in board.iter().enumerate() {\n        println!(\"{}. {} {} {}\", i + 1, d.name, d.deliveries, d.rating);\n    }\n    let mut counts: Vec<u32> = board.iter().map(|d| d.deliveries).collect();\n    counts.sort();\n    match counts.binary_search(&40) {\n        Ok(i) => println!(\"40 found: true, at index {i}\"),\n        Err(i) => println!(\"40 found: false, would go at index {i}\"),\n    }\n    println!(\"under 35: {}\", counts.partition_point(|&c| c < 35));\n}",
"deeper": "<p>Sorted counts are [29, 38, 38, 42, 42]; 40 would go between the 38s and 42s, at index 3. <code>partition_point</code> is binary search for a predicate: everything before the returned index satisfies it, everything after doesn't.</p>\n<p>The same leaderboard appears in the Go course's slices lesson with <code>cmp.Or</code>; Rust's <code>Ordering::then_with</code> is the same idea, and both print Cy's 5.0 rating as <code>5</code>.</p>",
"terms": [
[
"Ordering",
"Less, Equal or Greater, the result of a comparison."
],
[
"then_with",
"Chains a tie-breaking comparison."
],
[
"total_cmp",
"A total ordering for floats, usable in sorts."
],
[
"binary_search",
"O(log n) search in sorted data; Err gives the insertion point."
],
[
"partition_point",
"The first index where a predicate becomes false."
]
],
"mistakes": [
"Binary-searching unsorted data.",
"sort_by with partial_cmp().unwrap() on floats (panics on NaN).",
"Forgetting tie-breakers, making order depend on input order."
],
"recap": [
"sort_by_key, sort_by with cmp and then_with.",
"Reverse for descending keys.",
"total_cmp for floats.",
"binary_search, partition_point, max_by_key."
],
"qs": [
{
"q": "What's printed?",
"w": "Case-insensitive by key.",
"p": 1,
"c": "fn main() {\n    let mut v = vec![\"pear\", \"Fig\", \"apple\"];\n    v.sort_by_key(|s| s.to_lowercase());\n    println!(\"{:?}\", v);\n}",
"a": "[\"apple\", \"Fig\", \"pear\"]"
},
{
"q": "What does binary_search return when the value isn't present?",
"w": "Keeps the vector sorted if you insert there.",
"o": [
"Err(index where it could be inserted)",
"None",
"Err(())"
],
"a": 0
},
{
"q": "What's printed?",
"w": "then only applies on Equal.",
"p": 1,
"c": "use std::cmp::Ordering;\n\nfn main() {\n    println!(\"{:?} {:?}\", 2.cmp(&2).then(Ordering::Greater), 1.cmp(&2).then(Ordering::Greater));\n}",
"a": "Greater Less"
},
{
"q": "Why can't you call sort() directly on a Vec<f64>?",
"w": "Partial ordering.",
"o": [
"f64 isn't Ord (NaN has no ordering); use sort_by with total_cmp",
"Vectors of floats can't be sorted",
"sort only works on integers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "1, 3, 5 are below 6.",
"p": 1,
"c": "fn main() {\n    let v = [1, 3, 5, 7, 9];\n    println!(\"{}\", v.partition_point(|&x| x < 6));\n}",
"a": "3"
},
{
"q": "Which wrapper sorts by a key in descending order with sort_by_key?",
"w": "sort_by_key(|x| Reverse(x.k)).",
"a": [
"Reverse",
"std::cmp::Reverse"
]
}
],
"exOut": "[\"Al\", \"Dee\", \"Ana\", \"Ben\"]\n[899, 450, 349, 120]\nOk(2) Err(3)\n2\nLess\nSome(\"Dee\")\nGreater"
},
{
"t": "Level project: a CSV sales report",
"m": 40,
"project": true,
"b": "<p>Build a reporting tool that reads a day's orders from a CSV file, validates them, and writes a report. Requirements:</p>\n<ul><li>Write the starter's CSV to a temporary file, then read it back with a <code>BufReader</code> (skip the header line).</li><li>Columns: <code>id,hour,store,sku,qty,cents,coupon</code>. Parse each row with <code>impl FromStr for Order</code> returning a <code>RowError</code> enum: <code>BadId(String)</code> (must be <code>ORD-</code> plus 4 digits), <code>BadQty</code> (must be ≥ 1), <code>BadNumber(String)</code>, <code>WrongColumns(usize)</code>, with Display.</li><li>Collect rejections as <code>line N: message</code>; keep valid orders.</li><li>Order total: qty × cents, minus 10% (half up) for coupon <code>SAVE10</code>.</li><li>Report (written to a second file through a BufWriter, then printed): revenue, order count, revenue per store (BTreeMap), busiest hour (most orders, ties to the earliest), and the rejected lines.</li><li>Use <code>Box&lt;dyn Error&gt;</code> in main.</li></ul>\n<p>The demo must print:</p>\n<pre><code>revenue $60.20 across 4 orders\nstore east $27.04\nstore west $33.16\nbusiest hour 12:00\nrejected 2\nline 4: bad id \"ORD-77\"\nline 7: quantity must be at least 1</code></pre>",
"ex": "use std::str::FromStr;\n\n#[derive(Debug)]\nstruct Row {\n    id: String,\n    qty: i64,\n}\n\nimpl FromStr for Row {\n    type Err = String;\n    fn from_str(s: &str) -> Result<Self, String> {\n        let cols: Vec<&str> = s.split(',').collect();\n        if cols.len() != 2 {\n            return Err(format!(\"expected 2 columns, got {}\", cols.len()));\n        }\n        let qty = cols[1].parse().map_err(|_| format!(\"bad number {:?}\", cols[1]))?;\n        Ok(Row { id: cols[0].to_string(), qty })\n    }\n}\n\nfn main() {\n    for line in [\"ORD-1001,2\", \"ORD-1002,x\", \"only-one\"] {\n        println!(\"{:?}\", line.parse::<Row>());\n    }\n}",
"task": "<p>Implement the tool for the CSV in the starter so the output matches exactly. These are the same orders as the Go course's JSON report, so the figures match it.</p>",
"st": "use std::collections::BTreeMap;\nuse std::error::Error;\nuse std::fmt;\nuse std::fs;\nuse std::io::{BufRead, BufReader, BufWriter, Write};\nuse std::str::FromStr;\n\nconst CSV: &str = \"id,hour,store,sku,qty,cents,coupon\nORD-1001,9,east,OATS,2,349,\nORD-1001,9,east,TEA,1,450,\nORD-77,12,west,TEA,1,450,\nORD-1002,12,west,RICE,2,899,SAVE10\nORD-1004,12,east,MILK,4,389,\nORD-1006,18,east,TEA,0,450,\nORD-1005,17,west,SOAP,1,1349,\nORD-1005,17,west,OATS,1,349,\n\";\n\nfn main() -> Result<(), Box<dyn Error>> {\n\n    Ok(())\n}",
"ck": "assert(/impl\\s+FromStr\\s+for\\s+Order/.test(code) && /enum\\s+RowError/.test(code), \"Parse rows with FromStr into Order, with a RowError enum.\");\nassert(/BufReader::new/.test(code) && /BufWriter::new/.test(code), \"Read with BufReader and write the report with BufWriter.\");\nassert(/BTreeMap/.test(code), \"Group revenue by store in a BTreeMap.\");\nassert(out.trim() === \"revenue $60.20 across 4 orders\\nstore east $27.04\\nstore west $33.16\\nbusiest hour 12:00\\nrejected 2\\nline 4: bad id \\\"ORD-77\\\"\\nline 7: quantity must be at least 1\", \"Check the report line by line.\");",
"h": "Orders span several rows (one per line item): group rows by id with a BTreeMap<String, Vec<Order>> before totalling and counting; apply the coupon to each order's subtotal.",
"s": "use std::collections::BTreeMap;\nuse std::error::Error;\nuse std::fmt;\nuse std::fs;\nuse std::io::{BufRead, BufReader, BufWriter, Write};\nuse std::str::FromStr;\n\nconst CSV: &str = \"id,hour,store,sku,qty,cents,coupon\nORD-1001,9,east,OATS,2,349,\nORD-1001,9,east,TEA,1,450,\nORD-77,12,west,TEA,1,450,\nORD-1002,12,west,RICE,2,899,SAVE10\nORD-1004,12,east,MILK,4,389,\nORD-1006,18,east,TEA,0,450,\nORD-1005,17,west,SOAP,1,1349,\nORD-1005,17,west,OATS,1,349,\n\";\n\n#[derive(Debug)]\nenum RowError {\n    BadId(String),\n    BadQty,\n    BadNumber(String),\n    WrongColumns(usize),\n}\n\nimpl fmt::Display for RowError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            RowError::BadId(id) => write!(f, \"bad id {id:?}\"),\n            RowError::BadQty => write!(f, \"quantity must be at least 1\"),\n            RowError::BadNumber(s) => write!(f, \"bad number {s:?}\"),\n            RowError::WrongColumns(n) => write!(f, \"expected 7 columns, got {n}\"),\n        }\n    }\n}\n\nimpl Error for RowError {}\n\nstruct Order {\n    id: String,\n    hour: u32,\n    store: String,\n    qty: i64,\n    cents: i64,\n    coupon: String,\n}\n\nfn num<T: FromStr>(s: &str) -> Result<T, RowError> {\n    s.trim().parse().map_err(|_| RowError::BadNumber(s.to_string()))\n}\n\nimpl FromStr for Order {\n    type Err = RowError;\n    fn from_str(line: &str) -> Result<Self, RowError> {\n        let c: Vec<&str> = line.split(',').collect();\n        if c.len() != 7 {\n            return Err(RowError::WrongColumns(c.len()));\n        }\n        let id = c[0];\n        let valid_id = id.len() == 8 && id.starts_with(\"ORD-\") && id[4..].chars().all(|ch| ch.is_ascii_digit());\n        if !valid_id {\n            return Err(RowError::BadId(id.to_string()));\n        }\n        let qty: i64 = num(c[4])?;\n        if qty < 1 {\n            return Err(RowError::BadQty);\n        }\n        Ok(Order {\n            id: id.to_string(),\n            hour: num(c[1])?,\n            store: c[2].to_string(),\n            qty,\n            cents: num(c[5])?,\n            coupon: c[6].to_string(),\n        })\n    }\n}\n\nfn money(c: i64) -> String {\n    format!(\"${}.{:02}\", c / 100, c % 100)\n}\n\nfn main() -> Result<(), Box<dyn Error>> {\n    let dir = std::env::temp_dir().join(format!(\"sales-{}\", std::process::id()));\n    fs::create_dir_all(&dir)?;\n    let input = dir.join(\"orders.csv\");\n    let output = dir.join(\"report.txt\");\n    fs::write(&input, CSV)?;\n\n    let mut rows: Vec<Order> = Vec::new();\n    let mut rejected: Vec<String> = Vec::new();\n    let mut bad_ids: Vec<String> = Vec::new();\n    for (i, line) in BufReader::new(fs::File::open(&input)?).lines().enumerate().skip(1) {\n        let line = line?;\n        if line.trim().is_empty() {\n            continue;\n        }\n        match line.parse::<Order>() {\n            Ok(o) => rows.push(o),\n            Err(e) => {\n                rejected.push(format!(\"line {}: {e}\", i + 1));\n                bad_ids.push(line.split(',').next().unwrap_or(\"\").to_string());\n            }\n        }\n    }\n    rows.retain(|o| !bad_ids.contains(&o.id));\n\n    let mut orders: BTreeMap<&str, Vec<&Order>> = BTreeMap::new();\n    for r in &rows {\n        orders.entry(r.id.as_str()).or_default().push(r);\n    }\n    let mut revenue = 0;\n    let mut by_store: BTreeMap<&str, i64> = BTreeMap::new();\n    let mut by_hour: BTreeMap<u32, usize> = BTreeMap::new();\n    for lines in orders.values() {\n        let mut sub: i64 = lines.iter().map(|o| o.qty * o.cents).sum();\n        if lines[0].coupon == \"SAVE10\" {\n            sub -= (sub * 10 + 50) / 100;\n        }\n        revenue += sub;\n        *by_store.entry(lines[0].store.as_str()).or_insert(0) += sub;\n        *by_hour.entry(lines[0].hour).or_insert(0) += 1;\n    }\n    let busiest = by_hour.iter().max_by(|a, b| a.1.cmp(b.1).then(b.0.cmp(a.0))).map(|(h, _)| *h).unwrap_or(0);\n\n    let mut w = BufWriter::new(fs::File::create(&output)?);\n    writeln!(w, \"revenue {} across {} orders\", money(revenue), orders.len())?;\n    for (store, cents) in &by_store {\n        writeln!(w, \"store {store} {}\", money(*cents))?;\n    }\n    writeln!(w, \"busiest hour {busiest:02}:00\")?;\n    writeln!(w, \"rejected {}\", rejected.len())?;\n    for r in &rejected {\n        writeln!(w, \"{r}\")?;\n    }\n    w.flush()?;\n    drop(w);\n    print!(\"{}\", fs::read_to_string(&output)?);\n    fs::remove_dir_all(&dir)?;\n    Ok(())\n}",
"deeper": "<p>Unlike the Go version's JSON, this CSV has one row per line item, so orders are grouped by ID before totalling; ORD-1001's two rows become one $11.48 order. Rows belonging to a rejected order are dropped entirely, so a partly invalid order is never half-counted. The figures match the Go report: $27.04 east, $33.16 west, busiest at 12:00.</p>\n<p>Ties for the busiest hour go to the earliest: <code>max_by</code> compares counts, then reverses the hour comparison so that, among equal counts, the smaller hour wins. BTreeMap iteration keeps everything else deterministic.</p>",
"terms": [
[
"CSV",
"Comma-separated values, one record per line."
],
[
"line item",
"One product line within an order."
],
[
"validation",
"Checking input against rules before using it."
]
],
"mistakes": [
"Counting each CSV row as an order.",
"Half-counting orders with an invalid row.",
"Ties for busiest decided by map order."
],
"recap": [
"FromStr + error enum per row.",
"BufReader in, BufWriter out.",
"Group rows into orders before totals.",
"BTreeMap for sorted, deterministic reports."
],
"mac": "<p>On your Mac, take the input path from <code>std::env::args().nth(1)</code>, write the report next to it, and add a <code>--store</code> filter using the argument parser from this level.</p>",
"qs": [
{
"q": "What's ORD-1002's total with SAVE10 on 2 × 899?",
"w": "1798 − 180.",
"a": "1618"
},
{
"q": "Why are rows grouped by ID before computing revenue?",
"w": "Line items.",
"o": [
"An order can span several CSV rows (one per line item)",
"IDs must be sorted",
"To remove duplicates"
],
"a": 0
},
{
"q": "Which row is line 7 in the file?",
"w": "The header is line 1.",
"o": [
"ORD-1006 with qty 0",
"ORD-1005 SOAP",
"The header"
],
"a": 0
},
{
"q": "What does impl Error for RowError {} need beyond the empty block?",
"w": "Error's supertraits.",
"o": [
"Debug and Display implementations",
"A source method",
"Nothing at all"
],
"a": 0
},
{
"q": "What is east's revenue in cents?",
"w": "1148 + 1556.",
"a": "2704"
},
{
"q": "How many valid orders are there?",
"w": "ORD-1001, 1002, 1004, 1005.",
"a": "4"
}
],
"exOut": "Ok(Row { id: \"ORD-1001\", qty: 2 })\nErr(\"bad number \\\"x\\\"\")\nErr(\"expected 2 columns, got 1\")"
}
],
"predict": [
{
"c": "use std::error::Error;\n\nfn f() -> Result<i32, Box<dyn Error>> {\n    let n: i32 = \"12\".parse()?;\n    if n > 10 {\n        return Err(format!(\"{n} too big\").into());\n    }\n    Ok(n)\n}\n\nfn main() {\n    match f() {\n        Ok(n) => println!(\"{n}\"),\n        Err(e) => println!(\"{e}\"),\n    }\n}",
"o": [
"12 too big",
"12"
],
"a": "12 too big",
"why": "The boxed String error."
},
{
"c": "mod m {\n    pub struct S {\n        pub a: i32,\n        b: i32,\n    }\n    impl S {\n        pub fn new() -> S {\n            S { a: 1, b: 2 }\n        }\n        pub fn sum(&self) -> i32 {\n            self.a + self.b\n        }\n    }\n}\n\nfn main() {\n    let s = m::S::new();\n    println!(\"{} {}\", s.a, s.sum());\n}",
"o": [
"1 3",
"Compile error"
],
"a": "1 3",
"why": "b is private but used inside the module."
},
{
"c": "use std::io::BufRead;\n\nfn main() {\n    let text = \"x,1\\ny,2\\nz,3\";\n    let total: i32 = text.as_bytes().lines().map(|l| l.unwrap().split(',').nth(1).unwrap().parse::<i32>().unwrap()).sum();\n    println!(\"{total}\");\n}",
"o": [
"6",
"3"
],
"a": "6",
"why": "1 + 2 + 3."
},
{
"c": "fn main() {\n    let mut v = vec![(2, \"b\"), (1, \"z\"), (2, \"a\")];\n    v.sort();\n    println!(\"{:?}\", v[1]);\n}",
"o": [
"(2, \"a\")",
"(1, \"z\")"
],
"a": "(2, \"a\")",
"why": "Tuples compare field by field."
},
{
"c": "fn main() {\n    let v = vec![10, 20, 30];\n    println!(\"{:?} {:?}\", v.binary_search(&20), v.binary_search(&25));\n}",
"o": [
"Ok(1) Err(2)",
"Ok(1) None"
],
"a": "Ok(1) Err(2)",
"why": "Insertion point 2."
},
{
"c": "use std::io::Write;\n\nfn main() {\n    let mut out = Vec::new();\n    writeln!(out, \"a\").unwrap();\n    writeln!(out, \"bc\").unwrap();\n    println!(\"{}\", out.len());\n}",
"o": [
"5",
"3"
],
"a": "5",
"why": "\"a\\n\" + \"bc\\n\"."
},
{
"c": "use std::cmp::Reverse;\n\nfn main() {\n    let mut v = vec![3, 1, 2];\n    v.sort_by_key(|&x| Reverse(x));\n    println!(\"{:?}\", v);\n}",
"o": [
"[3, 2, 1]",
"[1, 2, 3]"
],
"a": "[3, 2, 1]",
"why": "Descending."
},
{
"c": "fn main() {\n    let r: Result<u8, _> = \"256\".parse::<u8>();\n    println!(\"{}\", r.is_err());\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "u8 max is 255."
},
{
"c": "mod outer {\n    pub fn call() -> &'static str {\n        inner::hello()\n    }\n    mod inner {\n        pub fn hello() -> &'static str {\n            \"hi\"\n        }\n    }\n}\n\nfn main() {\n    println!(\"{}\", outer::call());\n}",
"o": [
"hi",
"Compile error"
],
"a": "hi",
"why": "inner is private to outer but usable inside it."
},
{
"c": "fn main() {\n    let words = [\"b\", \"A\", \"c\"];\n    let mut v = words.to_vec();\n    v.sort();\n    println!(\"{:?}\", v);\n}",
"o": [
"[\"A\", \"b\", \"c\"]",
"[\"b\", \"A\", \"c\"]"
],
"a": "[\"A\", \"b\", \"c\"]",
"why": "Uppercase sorts before lowercase."
}
],
"bugs": [
{
"c": "fn parse(s: &str) -> Result<i64, String> {\n    s.parse::<i64>().map_err(|e| e.to_string())\n}\n\nfn main() {\n    let total: i64 = [\"349\", \"x\", \"450\"].iter().map(|s| parse(s).unwrap_or(0)).sum();\n    println!(\"total {total}\");\n}",
"o": "error: invalid digit found in string",
"tip": "unwrap_or(0) silently drops the bad value. Collect into a Result so the first error is reported.",
"fix": "fn parse(s: &str) -> Result<i64, String> {\n    s.parse::<i64>().map_err(|e| e.to_string())\n}\n\nfn main() {\n    let total: Result<i64, String> = [\"349\", \"x\", \"450\"].iter().map(|s| parse(s)).sum();\n    match total {\n        Ok(t) => println!(\"total {t}\"),\n        Err(e) => println!(\"error: {e}\"),\n    }\n}"
},
{
"c": "use std::io::{BufWriter, Write};\n\nfn main() {\n    let mut buf = Vec::new();\n    {\n        let mut w = BufWriter::new(&mut buf);\n        write!(w, \"total 2985\").unwrap();\n        std::mem::forget(w);\n    }\n    println!(\"{:?}\", String::from_utf8_lossy(&buf));\n}",
"o": "\"total 2985\"",
"tip": "The BufWriter is forgotten without flushing, so nothing reaches buf. Flush it (or let it drop normally).",
"fix": "use std::io::{BufWriter, Write};\n\nfn main() {\n    let mut buf = Vec::new();\n    {\n        let mut w = BufWriter::new(&mut buf);\n        write!(w, \"total 2985\").unwrap();\n        w.flush().unwrap();\n    }\n    println!(\"{:?}\", String::from_utf8_lossy(&buf));\n}"
},
{
"c": "fn main() {\n    let mut v = vec![40, 30, 10];\n    let found = v.binary_search(&10).is_ok();\n    v.sort();\n    println!(\"{found}\");\n}",
"o": "true",
"tip": "binary_search ran before sorting, so it's searching unsorted data. Sort first.",
"fix": "fn main() {\n    let mut v = vec![40, 30, 10];\n    v.sort();\n    let found = v.binary_search(&10).is_ok();\n    println!(\"{found}\");\n}"
},
{
"c": "fn main() {\n    let mut scores = vec![70, 95, 85];\n    scores.sort_by(|a, b| a.cmp(b));\n    println!(\"highest first: {:?}\", scores);\n}",
"o": "highest first: [95, 85, 70]",
"tip": "a.cmp(b) sorts ascending. Compare b to a.",
"fix": "fn main() {\n    let mut scores = vec![70, 95, 85];\n    scores.sort_by(|a, b| b.cmp(a));\n    println!(\"highest first: {:?}\", scores);\n}"
},
{
"c": "fn main() {\n    let args = [\"--store\", \"east\", \"--min\"];\n    let min: i64 = match args.iter().position(|a| *a == \"--min\") {\n        Some(i) => args.get(i + 1).and_then(|v| v.parse().ok()).unwrap_or(0),\n        None => 0,\n    };\n    println!(\"min {min}\");\n}",
"o": "usage: --min needs a value",
"tip": "A missing value is silently treated as 0. Report it as a usage error.",
"fix": "fn main() {\n    let args = [\"--store\", \"east\", \"--min\"];\n    let min: Result<i64, String> = match args.iter().position(|a| *a == \"--min\") {\n        Some(i) => match args.get(i + 1) {\n            Some(v) => v.parse().map_err(|_| format!(\"bad --min {v:?}\")),\n            None => Err(\"--min needs a value\".to_string()),\n        },\n        None => Ok(0),\n    };\n    match min {\n        Ok(m) => println!(\"min {m}\"),\n        Err(e) => println!(\"usage: {e}\"),\n    }\n}"
},
{
"c": "use std::collections::BTreeMap;\n\nfn main() {\n    let rows = [(\"ORD-1\", 349), (\"ORD-1\", 450), (\"ORD-2\", 899)];\n    let orders = rows.len();\n    let mut seen = BTreeMap::new();\n    for (id, c) in rows {\n        *seen.entry(id).or_insert(0) += c;\n    }\n    println!(\"{orders} orders\");\n}",
"o": "2 orders",
"tip": "Counting rows counts line items, not orders. Count the grouped IDs.",
"fix": "use std::collections::BTreeMap;\n\nfn main() {\n    let rows = [(\"ORD-1\", 349), (\"ORD-1\", 450), (\"ORD-2\", 899)];\n    let mut seen = BTreeMap::new();\n    for (id, c) in rows {\n        *seen.entry(id).or_insert(0) += c;\n    }\n    println!(\"{} orders\", seen.len());\n}"
},
{
"c": "fn valid_id(id: &str) -> bool {\n    id.starts_with(\"ORD-\")\n}\n\nfn main() {\n    println!(\"{} {}\", valid_id(\"ORD-1001\"), valid_id(\"ORD-77\"));\n}",
"o": "true false",
"tip": "The check accepts any ORD- prefix. Also require exactly four digits after it.",
"fix": "fn valid_id(id: &str) -> bool {\n    id.len() == 8 && id.starts_with(\"ORD-\") && id[4..].chars().all(|c| c.is_ascii_digit())\n}\n\nfn main() {\n    println!(\"{} {}\", valid_id(\"ORD-1001\"), valid_id(\"ORD-77\"));\n}"
},
{
"c": "use std::fmt;\n\n#[derive(Debug)]\nstruct ParseErr {\n    line: usize,\n}\n\nimpl fmt::Display for ParseErr {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"Line {} Is Invalid.\", self.line)\n    }\n}\n\nfn main() {\n    let e = ParseErr { line: 4 };\n    println!(\"import: {e}\");\n}",
"o": "import: line 4 is invalid",
"tip": "Error messages should be lowercase without trailing punctuation so they read well when chained.",
"fix": "use std::fmt;\n\n#[derive(Debug)]\nstruct ParseErr {\n    line: usize,\n}\n\nimpl fmt::Display for ParseErr {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"line {} is invalid\", self.line)\n    }\n}\n\nfn main() {\n    let e = ParseErr { line: 4 };\n    println!(\"import: {e}\");\n}"
}
]
});
