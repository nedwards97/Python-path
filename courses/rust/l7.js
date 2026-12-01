/* generated from course-src/rust/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional Rust",
"blurb": "How Rust is written on real teams: Cargo, crates and semantic versioning, unit and integration testing, API design with newtypes, builders and typestate, performance habits (allocation, Cow, iterators), unsafe Rust and how safe abstractions contain it, and the idioms Clippy and reviewers expect, ending with a capstone point-of-sale engine.",
"lessons": [
{
"t": "Cargo, crates and versions",
"m": 12,
"b": "<p><strong>Cargo</strong> is Rust's build tool and package manager. A project is described by <code>Cargo.toml</code>:</p>\n<pre><code>[package]\nname = \"stockroom\"\nversion = \"0.3.1\"\nedition = \"2021\"\n\n[dependencies]\nserde = { version = \"1.0\", features = [\"derive\"] }\nchrono = \"0.4\"\nthiserror = \"2\"\n\n[dev-dependencies]\nproptest = \"1\"</code></pre>\n<pre><code>cargo new stockroom        # binary crate (src/main.rs); --lib for a library (src/lib.rs)\ncargo build / cargo run    # debug build in target/debug\ncargo build --release      # optimised build\ncargo test                 # unit, integration and doc tests\ncargo fmt; cargo clippy    # format and lint\ncargo add serde --features derive   # add a dependency\ncargo doc --open           # generate HTML docs</code></pre>\n<ul><li>Packages (\"crates\") come from <strong>crates.io</strong>. <code>Cargo.lock</code> records exact versions so builds are reproducible (commit it for applications).</li><li>Version requirements are <strong>caret</strong> by default: <code>\"1.2.3\"</code> means ≥1.2.3 and &lt;2.0.0 (compatible updates only). For 0.x versions, the minor number is treated as breaking: <code>\"0.4\"</code> means ≥0.4.0, &lt;0.5.0.</li><li>Workspaces group several crates sharing one Cargo.lock.</li><li>Features turn optional parts of a crate on and off.</li></ul>",
"ex": "fn main() {\n    let manifest = r#\"[package]\nname = \"stockroom\"\nversion = \"0.3.1\"\nedition = \"2021\"\n\"#;\n    let version = manifest\n        .lines()\n        .find_map(|l| l.strip_prefix(\"version = \"))\n        .map(|v| v.trim_matches('\"'));\n    println!(\"{:?}\", version);\n    println!(\"edition 2021: {}\", manifest.contains(\"edition = \\\"2021\\\"\"));\n    println!(\"built with a {} profile\", if cfg!(debug_assertions) { \"debug\" } else { \"release\" });\n}",
"task": "<p>Implement Cargo's caret rule. Write <code>fn parse(v: &amp;str) -> Option&lt;(u64, u64, u64)&gt;</code> for <code>\"1.2.3\"</code> and <code>fn caret_matches(req: &amp;str, v: &amp;str) -> bool</code>: for a requirement <code>a.b.c</code>, a version matches if it's ≥ the requirement and: if a &gt; 0, has the same major; if a == 0 and b &gt; 0, has the same major and minor; if a == 0 and b == 0, is exactly the same. For requirement <code>1.2.3</code> print the versions from the starter that match; then for <code>0.4.0</code>; then the newest match for <code>1.2.3</code>:</p>\n<pre><code>^1.2.3: 1.2.3 1.2.10 1.9.0\n^0.4.0: 0.4.0 0.4.7\nnewest: 1.9.0</code></pre>",
"st": "fn main() {\n    let available = [\"1.2.3\", \"1.2.10\", \"1.1.9\", \"1.9.0\", \"2.0.0\", \"0.4.0\", \"0.4.7\", \"0.5.0\"];\n\n}",
"ck": "assert(/fn\\s+caret_matches\\s*\\(\\s*req\\s*:\\s*&str\\s*,\\s*v\\s*:\\s*&str\\s*\\)\\s*->\\s*bool/.test(code), \"Write caret_matches(req: &str, v: &str) -> bool.\");\nassert(/fn\\s+parse\\s*\\(\\s*v\\s*:\\s*&str\\s*\\)\\s*->\\s*Option<\\(u64,\\s*u64,\\s*u64\\)>/.test(code), \"Write parse(v: &str) -> Option<(u64, u64, u64)>.\");\nassert(out.trim() === \"^1.2.3: 1.2.3 1.2.10 1.9.0\\n^0.4.0: 0.4.0 0.4.7\\nnewest: 1.9.0\", \"Check the three lines.\");",
"h": "let compatible = if a > 0 { v.0 == a } else if b > 0 { v.0 == 0 && v.1 == b } else { v == (a, b, c) }; compatible && v >= (a, b, c)",
"s": "fn parse(v: &str) -> Option<(u64, u64, u64)> {\n    let mut parts = v.split('.');\n    let a = parts.next()?.parse().ok()?;\n    let b = parts.next()?.parse().ok()?;\n    let c = parts.next()?.parse().ok()?;\n    if parts.next().is_some() {\n        return None;\n    }\n    Some((a, b, c))\n}\n\nfn caret_matches(req: &str, v: &str) -> bool {\n    let (Some(r), Some(x)) = (parse(req), parse(v)) else {\n        return false;\n    };\n    let (a, b, _) = r;\n    let compatible = if a > 0 {\n        x.0 == a\n    } else if b > 0 {\n        x.0 == 0 && x.1 == b\n    } else {\n        x == r\n    };\n    compatible && x >= r\n}\n\nfn main() {\n    let available = [\"1.2.3\", \"1.2.10\", \"1.1.9\", \"1.9.0\", \"2.0.0\", \"0.4.0\", \"0.4.7\", \"0.5.0\"];\n    for req in [\"1.2.3\", \"0.4.0\"] {\n        let ok: Vec<&str> = available.iter().copied().filter(|v| caret_matches(req, v)).collect();\n        println!(\"^{req}: {}\", ok.join(\" \"));\n    }\n    let newest = available\n        .iter()\n        .copied()\n        .filter(|v| caret_matches(\"1.2.3\", v))\n        .max_by_key(|v| parse(v))\n        .unwrap();\n    println!(\"newest: {newest}\");\n}",
"deeper": "<p>Tuples compare lexicographically, so <code>(1, 9, 0) &gt; (1, 2, 10)</code> numerically, which avoids the classic string-comparison bug where \"1.10\" sorts before \"1.9\". Cargo's resolver picks the newest compatible version of each dependency, which is why a library's minor releases must never break callers.</p>\n<p>The 0.x rule exists because, by semver convention, anything may change before 1.0; Cargo treats each 0.x minor release as potentially breaking.</p>",
"terms": [
[
"Cargo",
"Rust's build system and package manager."
],
[
"crate",
"A Rust package or compilation unit."
],
[
"crates.io",
"The public registry of Rust crates."
],
[
"Cargo.lock",
"The file pinning exact dependency versions."
],
[
"caret requirement",
"The default version rule allowing semver-compatible updates."
]
],
"mistakes": [
"Not committing Cargo.lock for applications.",
"Assuming 0.x minor bumps are safe.",
"Benchmarking debug builds."
],
"recap": [
"cargo new, build, run, test, fmt, clippy.",
"Cargo.toml dependencies with caret versions.",
"Release builds for speed.",
"Workspaces for multi-crate projects."
],
"qs": [
{
"q": "What does the requirement \"1.2.3\" allow in Cargo?",
"w": "Caret by default.",
"o": [
"Any version ≥1.2.3 and <2.0.0",
"Exactly 1.2.3",
"Any 1.2.x"
],
"a": 0
},
{
"q": "Which command runs the linter?",
"w": "Hundreds of lints.",
"a": "cargo clippy"
},
{
"q": "What's printed?",
"w": "Tuples compare numerically, strings lexically.",
"p": 1,
"c": "fn main() {\n    let a = (1u32, 10u32, 0u32);\n    let b = (1u32, 9u32, 5u32);\n    println!(\"{} {}\", a > b, \"1.10.0\" > \"1.9.5\");\n}",
"a": "true false"
},
{
"q": "Which file pins exact dependency versions for reproducible builds?",
"w": "Commit it for applications.",
"a": "Cargo.lock"
},
{
"q": "What does \"0.4\" allow?",
"w": "0.x minors are breaking.",
"o": [
"≥0.4.0 and <0.5.0",
"≥0.4.0 and <1.0.0",
"Exactly 0.4.0"
],
"a": 0
},
{
"q": "Where does cargo build --release put the optimised binary?",
"w": "Debug builds go to target/debug.",
"o": [
"target/release",
"target/debug",
"bin/"
],
"a": 0
}
],
"exOut": "Some(\"0.3.1\")\nedition 2021: true\nbuilt with a debug profile"
},
{
"t": "Testing",
"m": 14,
"b": "<p>Testing is built into Rust and Cargo:</p>\n<pre><code>pub fn with_tax(c: i64) -&gt; i64 { c + (c * 725 + 5000) / 10_000 }\n\n#[cfg(test)]                        // compiled only for `cargo test`\nmod tests {\n    use super::*;\n\n    #[test]\n    fn ten_dollars() { assert_eq!(with_tax(1000), 1073); }\n\n    #[test]\n    fn rounds_half_up() { assert_eq!(with_tax(69), 74, \"69 cents should round up\"); }\n\n    #[test]\n    #[should_panic(expected = \"divide by zero\")]\n    fn split_by_zero_panics() { split(100, 0); }\n\n    #[test]\n    fn parse_rejects_letters() -&gt; Result&lt;(), String&gt; { ... }   // tests can return Result\n}</code></pre>\n<ul><li><strong>Unit tests</strong> live next to the code in a <code>tests</code> module and can test private functions.</li><li><strong>Integration tests</strong> go in <code>tests/*.rs</code> and use only the public API, like a real user.</li><li><strong>Doc tests</strong>: code blocks in <code>///</code> comments are compiled and run, so examples never go stale.</li><li>Macros: <code>assert!</code>, <code>assert_eq!</code>, <code>assert_ne!</code>, with optional messages; tests fail by panicking.</li><li>Table-driven style: loop over cases inside one test, with a message naming the case.</li><li>Property testing (<code>proptest</code>) and fuzzing (<code>cargo fuzz</code>) generate inputs automatically.</li></ul>\n<p>Because this lesson is a single program, the example runs test functions with a small harness built on <code>std::panic::catch_unwind</code>, which is what the real test runner does.</p>",
"ex": "use std::panic;\n\nfn with_tax(c: i64) -> i64 {\n    c + (c * 725 + 5000) / 10_000\n}\n\nfn run(name: &str, f: fn()) -> bool {\n    let ok = panic::catch_unwind(f).is_ok();\n    println!(\"test {name} ... {}\", if ok { \"ok\" } else { \"FAILED\" });\n    ok\n}\n\nfn ten_dollars() {\n    assert_eq!(with_tax(1000), 1073);\n}\n\nfn rounds_half_up() {\n    assert_eq!(with_tax(69), 74);\n}\n\nfn deliberately_wrong() {\n    assert_eq!(with_tax(100), 999, \"this case is wrong on purpose\");\n}\n\nfn main() {\n    panic::set_hook(Box::new(|_| {}));\n    let tests: [(&str, fn()); 3] = [(\"ten_dollars\", ten_dollars), (\"rounds_half_up\", rounds_half_up), (\"deliberately_wrong\", deliberately_wrong)];\n    let passed = tests.iter().filter(|(n, f)| run(n, *f)).count();\n    println!(\"{passed} passed; {} failed\", tests.len() - passed);\n}",
"task": "<p>Write <code>fn parse_qty(s: &amp;str) -> Result&lt;u32, String&gt;</code> accepting 1–99 after trimming, and three test functions using <code>assert_eq!</code>/<code>assert!</code>: <code>valid</code> (3, 42, \" 7 \"), <code>boundaries</code> (1 and 99 ok; 0 and 100 rejected with <code>is_err()</code>), and <code>rejects</code> (empty, \"4a\", \"-5\"). Run them with the <code>catch_unwind</code> harness from the example (silencing the panic hook) and print each result and the summary: <code>test valid ... ok</code>, <code>test boundaries ... ok</code>, <code>test rejects ... ok</code>, <code>3 passed; 0 failed</code>.</p>",
"st": "use std::panic;\n\nfn main() {\n\n}",
"ck": "assert(/fn\\s+parse_qty\\s*\\(\\s*s\\s*:\\s*&str\\s*\\)\\s*->\\s*Result<u32,\\s*String>/.test(code), \"Write parse_qty(s: &str) -> Result<u32, String>.\");\nassert((code.match(/assert(_eq)?!\\(/g) || []).length >= 6, \"Use at least six assertions.\");\nassert(/catch_unwind/.test(code), \"Run the tests with catch_unwind.\");\nassert(out.trim() === \"test valid ... ok\\ntest boundaries ... ok\\ntest rejects ... ok\\n3 passed; 0 failed\", \"All three tests should pass.\");",
"h": "fn parse_qty(s: &str) -> Result<u32, String> { let n: u32 = s.trim().parse().map_err(|_| format!(\"bad qty {s:?}\"))?; if !(1..=99).contains(&n) { return Err(format!(\"qty {n} out of range\")); } Ok(n) }",
"s": "use std::panic;\n\nfn parse_qty(s: &str) -> Result<u32, String> {\n    let n: u32 = s.trim().parse().map_err(|_| format!(\"bad qty {s:?}\"))?;\n    if !(1..=99).contains(&n) {\n        return Err(format!(\"qty {n} out of range\"));\n    }\n    Ok(n)\n}\n\nfn valid() {\n    assert_eq!(parse_qty(\"3\"), Ok(3));\n    assert_eq!(parse_qty(\"42\"), Ok(42));\n    assert_eq!(parse_qty(\" 7 \"), Ok(7));\n}\n\nfn boundaries() {\n    assert_eq!(parse_qty(\"1\"), Ok(1));\n    assert_eq!(parse_qty(\"99\"), Ok(99));\n    assert!(parse_qty(\"0\").is_err());\n    assert!(parse_qty(\"100\").is_err());\n}\n\nfn rejects() {\n    assert!(parse_qty(\"\").is_err());\n    assert!(parse_qty(\"4a\").is_err());\n    assert!(parse_qty(\"-5\").is_err(), \"negative quantities must be rejected\");\n}\n\nfn run(name: &str, f: fn()) -> bool {\n    let ok = panic::catch_unwind(f).is_ok();\n    println!(\"test {name} ... {}\", if ok { \"ok\" } else { \"FAILED\" });\n    ok\n}\n\nfn main() {\n    panic::set_hook(Box::new(|_| {}));\n    let tests: [(&str, fn()); 3] = [(\"valid\", valid), (\"boundaries\", boundaries), (\"rejects\", rejects)];\n    let passed = tests.iter().filter(|(n, f)| run(n, *f)).count();\n    println!(\"{passed} passed; {} failed\", tests.len() - passed);\n}",
"deeper": "<p>\"-5\" fails to parse as a u32 (no negative numbers), so it's rejected before the range check: the type itself enforces part of the rule. In a Cargo project these become <code>#[test] fn valid() { ... }</code> inside <code>#[cfg(test)] mod tests</code>, and <code>cargo test</code> prints the same \"test valid ... ok\" lines.</p>\n<p><code>assert_eq!</code> prints both values when it fails (\"left: Ok(4), right: Ok(3)\"), which is why it's preferred over <code>assert!(a == b)</code>. Tests should check one behaviour each and name it clearly.</p>",
"terms": [
[
"#[test]",
"Marks a function as a test for cargo test."
],
[
"#[cfg(test)]",
"Compiles an item only when testing."
],
[
"assert_eq!",
"Panics with both values shown if they differ."
],
[
"integration test",
"A test in tests/ using only the public API."
],
[
"doc test",
"Example code in documentation that's compiled and run."
]
],
"mistakes": [
"Testing only the happy path.",
"assert!(a == b) instead of assert_eq! (worse messages).",
"Integration tests reaching into private internals."
],
"recap": [
"#[cfg(test)] mod tests with #[test] fns.",
"assert!, assert_eq!, should_panic, Result tests.",
"Unit, integration and doc tests.",
"cargo test runs them all."
],
"qs": [
{
"q": "Where do integration tests live in a Cargo project?",
"w": "Public API only.",
"o": [
"In the tests/ directory",
"In src/main.rs",
"In a tests module inside each file"
],
"a": 0
},
{
"q": "What does #[cfg(test)] do on a module?",
"w": "No cost in normal builds.",
"o": [
"Compiles it only when building tests",
"Runs it at startup",
"Marks it as deprecated"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A failed assertion panics.",
"p": 1,
"c": "use std::panic;\n\nfn main() {\n    panic::set_hook(Box::new(|_| {}));\n    let a = panic::catch_unwind(|| assert_eq!(2 + 2, 4)).is_ok();\n    let b = panic::catch_unwind(|| assert_eq!(2 + 2, 5)).is_ok();\n    println!(\"{a} {b}\");\n}",
"a": "true false"
},
{
"q": "Why prefer assert_eq!(a, b) to assert!(a == b)?",
"w": "Better diagnostics.",
"o": [
"On failure it prints both values",
"It's faster",
"assert! doesn't work in tests"
],
"a": 0
},
{
"q": "Which attribute marks a test that should panic?",
"w": "Optionally with expected = \"...\".",
"a": [
"#[should_panic]",
"should_panic"
]
},
{
"q": "What runs code examples written in /// documentation?",
"w": "Examples stay correct.",
"o": [
"cargo test (doc tests)",
"cargo doc only displays them",
"Nothing"
],
"a": 0
}
],
"exOut": "test ten_dollars ... ok\ntest rounds_half_up ... ok\ntest deliberately_wrong ... FAILED\n2 passed; 1 failed"
},
{
"t": "API design: newtypes, builders and typestate",
"m": 14,
"b": "<p>Rust's type system lets APIs make mistakes impossible rather than merely documented:</p>\n<ul><li><strong>Newtypes</strong>: <code>struct Cents(i64)</code>, <code>struct Sku(String)</code>, <code>struct Km(u32)</code>. Swapping arguments becomes a compile error, and validation lives in one constructor (<code>Sku::parse</code>).</li><li><strong>Builders</strong> for types with many optional settings: <code>Quote::builder().miles(7.5).items(3).rush(true).build()?</code>, with the validation in <code>build</code>.</li><li><strong>Typestate</strong>: encode a workflow in types so invalid transitions don't compile: a <code>Ticket&lt;Open&gt;</code> has <code>scan</code> and <code>pay</code>; <code>pay</code> consumes it and returns a <code>Ticket&lt;Paid&gt;</code>, which has <code>refund</code> but no <code>scan</code>.</li><li>Return <code>Result</code> from fallible constructors; mark results that mustn't be ignored with <code>#[must_use]</code>.</li><li>Accept flexible inputs (<code>impl Into&lt;String&gt;</code>, <code>&amp;str</code>, <code>&amp;[T]</code>, <code>impl IntoIterator</code>), return concrete types.</li></ul>",
"ex": "use std::marker::PhantomData;\n\nstruct Open;\nstruct Paid;\n\nstruct Ticket<State> {\n    lines: Vec<(String, i64)>,\n    _state: PhantomData<State>,\n}\n\nimpl Ticket<Open> {\n    fn new() -> Self {\n        Ticket { lines: Vec::new(), _state: PhantomData }\n    }\n    fn scan(mut self, sku: &str, cents: i64) -> Self {\n        self.lines.push((sku.to_string(), cents));\n        self\n    }\n    fn pay(self) -> Ticket<Paid> {\n        Ticket { lines: self.lines, _state: PhantomData }\n    }\n}\n\nimpl Ticket<Paid> {\n    fn total(&self) -> i64 {\n        self.lines.iter().map(|(_, c)| c).sum()\n    }\n    fn receipt(&self) -> String {\n        format!(\"{} lines, {} cents\", self.lines.len(), self.total())\n    }\n}\n\n#[must_use]\nfn checked_total(a: i64, b: i64) -> Option<i64> {\n    a.checked_add(b)\n}\n\nfn main() {\n    let paid = Ticket::new().scan(\"OATS\", 349).scan(\"TEA\", 450).pay();\n    println!(\"{}\", paid.receipt());\n    // paid.scan(\"RICE\", 899);   error: no method `scan` on Ticket<Paid>\n    println!(\"{:?}\", checked_total(i64::MAX, 1));\n}",
"task": "<p>Write a builder for delivery quotes. <code>struct Quote { cents: i64, eta_min: u32 }</code>; <code>struct QuoteBuilder { miles: Option&lt;f64&gt;, items: u32, rush: bool }</code> with <code>Quote::builder() -> QuoteBuilder</code> (items default 1), chainable methods <code>miles(f64)</code>, <code>items(u32)</code>, <code>rush(bool)</code> taking and returning <code>self</code>, and <code>build(self) -> Result&lt;Quote, String&gt;</code>: error <code>\"miles is required\"</code> if unset, <code>\"miles must be 0-50\"</code> or <code>\"items must be 1-20\"</code> if out of range; otherwise cents = 299 + 60 per started mile (<code>ceil</code>) + 50 per item beyond 3, + 200 if rush; eta = 15 + 3 per started mile, halved if rush. Print the three results in the starter's style:</p>\n<pre><code>Ok(779 cents, 39 min)\nOk(779 cents, 12 min)\nErr(miles is required)</code></pre>",
"st": "fn main() {\n    let a = Quote::builder().miles(7.5).items(3).build();\n    let b = Quote::builder().miles(2.1).items(5).rush(true).build();\n    let c = Quote::builder().items(2).build();\n    for q in [a, b, c] {\n        match q {\n            Ok(q) => println!(\"Ok({} cents, {} min)\", q.cents, q.eta_min),\n            Err(e) => println!(\"Err({e})\"),\n        }\n    }\n}",
"ck": "assert(/struct\\s+QuoteBuilder/.test(code) && /fn\\s+builder\\s*\\(\\s*\\)\\s*->\\s*QuoteBuilder/.test(code), \"Add Quote::builder() -> QuoteBuilder.\");\nassert(/fn\\s+miles\\s*\\(\\s*mut\\s+self/.test(code) || /fn\\s+miles\\s*\\(\\s*self/.test(code), \"Chainable methods take self by value.\");\nassert(/fn\\s+build\\s*\\(\\s*self\\s*\\)\\s*->\\s*Result<Quote,\\s*String>/.test(code), \"build(self) returns Result<Quote, String>.\");\nassert(out.trim() === \"Ok(779 cents, 39 min)\\nOk(779 cents, 12 min)\\nErr(miles is required)\", \"Check the three lines.\");",
"h": "fn build(self) -> Result<Quote, String> { let miles = self.miles.ok_or(\"miles is required\")?; ... }",
"s": "struct Quote {\n    cents: i64,\n    eta_min: u32,\n}\n\nstruct QuoteBuilder {\n    miles: Option<f64>,\n    items: u32,\n    rush: bool,\n}\n\nimpl Quote {\n    fn builder() -> QuoteBuilder {\n        QuoteBuilder { miles: None, items: 1, rush: false }\n    }\n}\n\nimpl QuoteBuilder {\n    fn miles(mut self, m: f64) -> Self {\n        self.miles = Some(m);\n        self\n    }\n    fn items(mut self, n: u32) -> Self {\n        self.items = n;\n        self\n    }\n    fn rush(mut self, r: bool) -> Self {\n        self.rush = r;\n        self\n    }\n    fn build(self) -> Result<Quote, String> {\n        let miles = self.miles.ok_or(\"miles is required\")?;\n        if !(0.0..=50.0).contains(&miles) {\n            return Err(\"miles must be 0-50\".to_string());\n        }\n        if !(1..=20).contains(&self.items) {\n            return Err(\"items must be 1-20\".to_string());\n        }\n        let started = miles.ceil() as i64;\n        let mut cents = 299 + 60 * started + 50 * (self.items as i64 - 3).max(0);\n        let mut eta = 15 + 3 * started as u32;\n        if self.rush {\n            cents += 200;\n            eta /= 2;\n        }\n        Ok(Quote { cents, eta_min: eta })\n    }\n}\n\nfn main() {\n    let a = Quote::builder().miles(7.5).items(3).build();\n    let b = Quote::builder().miles(2.1).items(5).rush(true).build();\n    let c = Quote::builder().items(2).build();\n    for q in [a, b, c] {\n        match q {\n            Ok(q) => println!(\"Ok({} cents, {} min)\", q.cents, q.eta_min),\n            Err(e) => println!(\"Err({e})\"),\n        }\n    }\n}",
"deeper": "<p>Same pricing as the Go course's JSON API lesson, now as a library API. The builder keeps call sites readable (no positional <code>quote(7.5, 3, false)</code> where nobody remembers the order) and centralises validation in <code>build</code>.</p>\n<p>A stricter design makes <code>miles</code> a required argument of <code>builder(miles)</code> so \"miles is required\" can't happen at all; that's the typestate idea applied to construction. Choose compile-time enforcement for invariants that matter, run-time validation for values that come from users.</p>",
"terms": [
[
"newtype",
"A single-field wrapper type giving a value its own meaning."
],
[
"builder pattern",
"Chained setters followed by a validating build()."
],
[
"typestate",
"Encoding an object's state in its type so invalid operations don't compile."
],
[
"#[must_use]",
"Warns when a return value is ignored."
],
[
"PhantomData",
"A zero-size marker for type parameters not stored as data."
]
],
"mistakes": [
"Long positional argument lists of the same type.",
"Validation scattered across callers instead of one constructor.",
"Public fields that let callers bypass invariants."
],
"recap": [
"Newtypes for meaning and validation.",
"Builders: methods taking and returning self, then build().",
"Typestate for workflows.",
"Result-returning constructors and #[must_use]."
],
"qs": [
{
"q": "What's the main benefit of struct Km(u32) over a plain u32?",
"w": "Types carry meaning.",
"o": [
"Mixing it up with other u32 values becomes a compile error",
"It's faster",
"It uses less memory"
],
"a": 0
},
{
"q": "What do builder methods typically take and return?",
"w": "Consuming builder.",
"o": [
"self by value, returning Self so calls chain",
"&self, returning ()",
"Nothing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Chained by value.",
"p": 1,
"c": "struct B {\n    n: u32,\n}\n\nimpl B {\n    fn add(mut self, x: u32) -> Self {\n        self.n += x;\n        self\n    }\n}\n\nfn main() {\n    let b = B { n: 1 }.add(2).add(3);\n    println!(\"{}\", b.n);\n}",
"a": "6"
},
{
"q": "In the typestate example, why can't you call scan on a Ticket<Paid>?",
"w": "The method doesn't exist for that state.",
"o": [
"scan is only implemented for Ticket<Open>",
"Paid tickets are immutable values",
"PhantomData forbids it"
],
"a": 0
},
{
"q": "Which attribute warns when a function's return value is ignored?",
"w": "Common on Result-like types.",
"a": [
"#[must_use]",
"must_use"
]
},
{
"q": "What's printed?",
"w": "A validating newtype constructor.",
"p": 1,
"c": "struct Sku(String);\n\nimpl Sku {\n    fn parse(s: &str) -> Result<Sku, String> {\n        if s.starts_with(\"SKU-\") { Ok(Sku(s.to_string())) } else { Err(format!(\"bad sku {s}\")) }\n    }\n}\n\nfn main() {\n    let ok = Sku::parse(\"SKU-1\").map(|s| s.0.len()).unwrap_or(0);\n    let bad = Sku::parse(\"X\").map(|s| s.0.len()).unwrap_or(0);\n    println!(\"{ok} {bad}\");\n}",
"a": "5 0"
}
],
"exOut": "2 lines, 799 cents\nNone"
},
{
"t": "Performance habits",
"m": 12,
"b": "<p>Rust is fast by default; a few habits keep it that way:</p>\n<ul><li><strong>Measure release builds.</strong> Debug builds can be 10–100× slower. Use <code>cargo bench</code> with criterion for benchmarks and a profiler (<code>cargo flamegraph</code>, Instruments on macOS).</li><li><strong>Avoid needless allocation.</strong> Take <code>&amp;str</code>/<code>&amp;[T]</code> instead of <code>String</code>/<code>Vec</code>; use <code>Vec::with_capacity</code> and <code>String::with_capacity</code>; reuse buffers with <code>clear()</code>.</li><li><strong>Don't clone to silence the borrow checker</strong> in hot paths; restructure ownership instead.</li><li><strong>Cow</strong> (<code>std::borrow::Cow</code>, \"clone on write\") returns borrowed data when no change is needed and owned data only when it is.</li><li><strong>Iterators</strong> are zero-cost and can drop bounds checks; prefer them to indexing loops.</li><li><strong>Data layout</strong>: contiguous Vecs beat linked structures; <code>sort_unstable</code> when stability doesn't matter.</li></ul>\n<pre><code>fn normalize(sku: &amp;str) -&gt; Cow&lt;'_, str&gt; {\n    if sku.chars().all(|c| c.is_ascii_uppercase() || c == '-' || c.is_ascii_digit()) {\n        Cow::Borrowed(sku)                      // already clean: no allocation\n    } else {\n        Cow::Owned(sku.trim().to_uppercase())   // allocate only when needed\n    }\n}</code></pre>",
"ex": "use std::borrow::Cow;\n\nfn normalize(sku: &str) -> Cow<'_, str> {\n    if sku.chars().all(|c| c.is_ascii_uppercase() || c == '-' || c.is_ascii_digit()) {\n        Cow::Borrowed(sku)\n    } else {\n        Cow::Owned(sku.trim().to_uppercase())\n    }\n}\n\nfn main() {\n    let inputs = [\"SKU-1042\", \" sku-7 \", \"OATS\"];\n    let mut allocated = 0;\n    for s in inputs {\n        let n = normalize(s);\n        if matches!(n, Cow::Owned(_)) {\n            allocated += 1;\n        }\n        print!(\"{n} \");\n    }\n    println!(\"| allocations: {allocated}\");\n    let mut buf = String::with_capacity(64);\n    for i in 0..3 {\n        buf.clear();\n        buf.push_str(\"receipt \");\n        buf.push_str(&i.to_string());\n        print!(\"{buf}; \");\n    }\n    println!(\"capacity kept: {}\", buf.capacity() >= 64);\n    let v: Vec<u64> = (1..=1_000).collect();\n    let s: u64 = v.iter().filter(|&&x| x % 3 == 0).map(|x| x * x).sum();\n    println!(\"{s}\");\n}",
"task": "<p>Write <code>fn clean_name(name: &amp;str) -> Cow&lt;'_, str&gt;</code> that returns the input borrowed if it has no leading/trailing spaces and no double spaces, otherwise an owned String with the spaces fixed (trim, and collapse runs of spaces with <code>split_whitespace().collect::&lt;Vec&lt;_&gt;&gt;().join(\" \")</code>). Process the starter's names, printing each cleaned name in brackets on one line, then how many needed an allocation: <code>[Ana Lee] [Ben Ortiz] [Cy] [Dee Ray]</code> and <code>allocations: 2</code>. Also build the report line into a reused <code>String::with_capacity(64)</code> buffer instead of creating a new String per name.</p>",
"st": "use std::borrow::Cow;\n\nfn main() {\n    let names = [\"Ana Lee\", \"  Ben   Ortiz \", \"Cy\", \"Dee  Ray\"];\n\n}",
"ck": "assert(/fn\\s+clean_name\\s*\\(\\s*name\\s*:\\s*&str\\s*\\)\\s*->\\s*Cow<'_,\\s*str>/.test(code), \"Write clean_name(name: &str) -> Cow<'_, str>.\");\nassert(/Cow::Borrowed/.test(code) && /Cow::Owned/.test(code), \"Return Cow::Borrowed or Cow::Owned.\");\nassert(/String::with_capacity/.test(code), \"Reuse a String::with_capacity buffer.\");\nassert(out.trim() === \"[Ana Lee] [Ben Ortiz] [Cy] [Dee Ray]\\nallocations: 2\", \"Check both lines.\");",
"h": "if name == name.trim() && !name.contains(\"  \") { Cow::Borrowed(name) } else { Cow::Owned(name.split_whitespace().collect::<Vec<_>>().join(\" \")) }",
"s": "use std::borrow::Cow;\n\nfn clean_name(name: &str) -> Cow<'_, str> {\n    if name == name.trim() && !name.contains(\"  \") {\n        Cow::Borrowed(name)\n    } else {\n        Cow::Owned(name.split_whitespace().collect::<Vec<_>>().join(\" \"))\n    }\n}\n\nfn main() {\n    let names = [\"Ana Lee\", \"  Ben   Ortiz \", \"Cy\", \"Dee  Ray\"];\n    let mut line = String::with_capacity(64);\n    let mut allocations = 0;\n    for n in names {\n        let c = clean_name(n);\n        if let Cow::Owned(_) = c {\n            allocations += 1;\n        }\n        if !line.is_empty() {\n            line.push(' ');\n        }\n        line.push('[');\n        line.push_str(&c);\n        line.push(']');\n    }\n    println!(\"{line}\");\n    println!(\"allocations: {allocations}\");\n}",
"deeper": "<p>Most names in real data are already clean, so Cow makes the common path allocation-free while keeping one function signature. Callers use the result like a &amp;str (Cow derefs), and can call <code>.into_owned()</code> if they need a String.</p>\n<p>Don't optimise blindly: write the clear version, measure with a release build on realistic data, then fix the top hotspot. Allocation is usually the first thing profiles show in Rust services.</p>",
"terms": [
[
"Cow",
"Clone-on-write: either borrowed or owned data behind one type."
],
[
"with_capacity",
"Preallocates space to avoid repeated growth."
],
[
"release build",
"An optimised build (cargo build --release)."
],
[
"criterion",
"The standard benchmarking crate."
],
[
"flamegraph",
"A visualisation of where a program spends its time."
]
],
"mistakes": [
"Measuring debug builds.",
"Cloning in hot loops to satisfy the borrow checker.",
"Allocating a new String per iteration instead of reusing one."
],
"recap": [
"Release builds and profilers.",
"Borrow instead of own; preallocate; reuse.",
"Cow for \"usually borrowed\".",
"Iterators are zero-cost."
],
"qs": [
{
"q": "What does Cow::Borrowed mean?",
"w": "Owned only when needed.",
"o": [
"The data is borrowed; no allocation happened",
"The data was cloned",
"The data is being written"
],
"a": 0
},
{
"q": "What's printed?",
"w": "clear keeps the capacity.",
"p": 1,
"c": "fn main() {\n    let mut s = String::with_capacity(10);\n    s.push_str(\"hi\");\n    s.clear();\n    println!(\"{} {}\", s.len(), s.capacity() >= 10);\n}",
"a": "0 true"
},
{
"q": "Why benchmark with --release?",
"w": "Measure what ships.",
"o": [
"Debug builds disable optimisations and can be many times slower",
"Release builds have more features",
"Debug builds don't run"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Only \"tea\" allocates.",
"p": 1,
"c": "use std::borrow::Cow;\n\nfn up(s: &str) -> Cow<'_, str> {\n    if s.chars().all(|c| c.is_uppercase()) { Cow::Borrowed(s) } else { Cow::Owned(s.to_uppercase()) }\n}\n\nfn main() {\n    let a = up(\"OATS\");\n    let b = up(\"tea\");\n    println!(\"{} {} {}\", a, b, matches!(a, Cow::Borrowed(_)));\n}",
"a": "OATS TEA true"
},
{
"q": "Which crate is the usual choice for Rust benchmarks?",
"w": "cargo bench.",
"a": "criterion"
},
{
"q": "Are Rust iterator chains slower than index loops?",
"w": "Zero-cost abstraction.",
"o": [
"No, they compile to equivalent (often better) code",
"Yes, much slower"
],
"a": 0
}
],
"exOut": "SKU-1042 SKU-7 OATS | allocations: 1\nreceipt 0; receipt 1; receipt 2; capacity kept: true\n111277611"
},
{
"t": "unsafe Rust and safe abstractions",
"m": 14,
"b": "<p>Safe Rust can't express everything: talking to C, some data structures, and hardware access need operations the compiler can't verify. <code>unsafe</code> blocks unlock five extra abilities:</p>\n<ol><li>Dereference raw pointers (<code>*const T</code>, <code>*mut T</code>).</li><li>Call unsafe functions (including C functions via FFI).</li><li>Access or modify mutable statics.</li><li>Implement unsafe traits (like <code>Send</code> for a custom type).</li><li>Access fields of unions.</li></ol>\n<ul><li><code>unsafe</code> doesn't turn off the borrow checker or type checking; it means \"I, the programmer, guarantee the invariants the compiler can't check\".</li><li>The idiom is a <strong>safe abstraction</strong>: a small unsafe core wrapped in a safe API that upholds the invariants. <code>Vec</code>, <code>String</code>, <code>Mutex</code> and <code>split_at_mut</code> are all built this way.</li><li>Document every unsafe block with a <code>// SAFETY:</code> comment explaining why it's sound; keep them tiny; test them with Miri (<code>cargo miri test</code>), an interpreter that detects undefined behaviour.</li><li>Most application code never needs unsafe. Reaching for it to \"fix\" a borrow-checker error is almost always wrong.</li></ul>",
"ex": "fn split_at_mut(v: &mut [i64], mid: usize) -> (&mut [i64], &mut [i64]) {\n    let len = v.len();\n    assert!(mid <= len, \"mid out of range\");\n    let ptr = v.as_mut_ptr();\n    // SAFETY: mid <= len, so [0, mid) and [mid, len) are in bounds and don't overlap,\n    // so handing out two mutable slices can't alias.\n    unsafe { (std::slice::from_raw_parts_mut(ptr, mid), std::slice::from_raw_parts_mut(ptr.add(mid), len - mid)) }\n}\n\nfn main() {\n    let mut prices = [349, 450, 899, 120];\n    let (left, right) = split_at_mut(&mut prices, 2);\n    left[0] += 1;\n    right[1] += 1;\n    println!(\"{:?}\", prices);\n    let (a, b) = prices.split_at_mut(1);\n    a[0] = b[0];\n    println!(\"{:?}\", prices);\n    let x = 42;\n    let p = &x as *const i32;\n    // SAFETY: p points to x, which is alive and not being mutated.\n    let y = unsafe { *p };\n    println!(\"{y}\");\n}",
"task": "<p>Wrap an unsafe operation in a safe function. Write <code>fn swap_ends(v: &amp;mut [i64])</code> that swaps the first and last elements using raw pointers (<code>v.as_mut_ptr()</code>, <code>ptr.add(len - 1)</code> and <code>std::ptr::swap</code>) inside an <code>unsafe</code> block with a <code>// SAFETY:</code> comment, returning early (doing nothing) for slices shorter than 2 so the pointers are always valid. Then write <code>fn swap_ends_safe(v: &amp;mut [i64])</code> doing the same with the safe <code>v.swap(0, len - 1)</code>. Print the results for <code>[1, 2, 3, 4]</code> with both (<code>[4, 2, 3, 1]</code> twice), and for an empty slice and <code>[7]</code> with the unsafe version (<code>[] [7]</code>).</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/unsafe\\s*\\{/.test(code) && /\\/\\/\\s*SAFETY:/.test(code), \"Use an unsafe block with a // SAFETY: comment.\");\nassert(/std::ptr::swap|ptr::swap/.test(code) && /as_mut_ptr\\(\\)/.test(code), \"Swap through raw pointers from as_mut_ptr().\");\nassert(/\\.swap\\(\\s*0/.test(code), \"Also write the safe version with v.swap(0, ...).\");\nassert(out.trim() === \"[4, 2, 3, 1]\\n[4, 2, 3, 1]\\n[] [7]\", \"Check the three lines.\");",
"h": "if v.len() < 2 { return; } let p = v.as_mut_ptr(); unsafe { std::ptr::swap(p, p.add(v.len() - 1)); }",
"s": "fn swap_ends(v: &mut [i64]) {\n    let len = v.len();\n    if len < 2 {\n        return;\n    }\n    let p = v.as_mut_ptr();\n    // SAFETY: len >= 2, so p (index 0) and p.add(len - 1) are both in bounds of v,\n    // and v is exclusively borrowed, so nothing else can observe the swap.\n    unsafe {\n        std::ptr::swap(p, p.add(len - 1));\n    }\n}\n\nfn swap_ends_safe(v: &mut [i64]) {\n    let len = v.len();\n    if len >= 2 {\n        v.swap(0, len - 1);\n    }\n}\n\nfn main() {\n    let mut a = [1, 2, 3, 4];\n    swap_ends(&mut a);\n    println!(\"{:?}\", a);\n    let mut b = [1, 2, 3, 4];\n    swap_ends_safe(&mut b);\n    println!(\"{:?}\", b);\n    let mut empty: [i64; 0] = [];\n    let mut one = [7];\n    swap_ends(&mut empty);\n    swap_ends(&mut one);\n    println!(\"{:?} {:?}\", empty, one);\n}",
"deeper": "<p>Without the length check, <code>p.add(len - 1)</code> on an empty slice would compute <code>0usize - 1</code> (overflow, a panic in debug) or, in a release build, a pointer far outside the slice: undefined behaviour. The SAFETY comment states exactly which check makes the block sound, so reviewers can verify it.</p>\n<p>The safe <code>swap</code> compiles to essentially the same machine code. That's the lesson: unsafe is for things safe Rust can't express, not for speed you can already get safely. Studies of Rust codebases find the large majority of memory-safety bugs come from the small fraction of code that is unsafe, which is why it's kept small and audited.</p>",
"terms": [
[
"unsafe",
"A block or function where the programmer upholds invariants the compiler can't check."
],
[
"raw pointer",
"*const T or *mut T, with no borrow-checking guarantees."
],
[
"safe abstraction",
"A safe API wrapping a small, carefully reasoned unsafe core."
],
[
"SAFETY comment",
"The convention documenting why an unsafe block is sound."
],
[
"Miri",
"An interpreter that detects undefined behaviour in Rust code."
],
[
"FFI",
"Foreign function interface, calling C code from Rust."
]
],
"mistakes": [
"unsafe to bypass the borrow checker.",
"Unsafe blocks without a SAFETY justification.",
"Assuming unsafe turns off all checks (it doesn't)."
],
"recap": [
"Five unsafe superpowers.",
"Small unsafe cores, safe public APIs.",
"// SAFETY: comments; Miri to test.",
"Prefer safe standard functions."
],
"qs": [
{
"q": "Does unsafe turn off the borrow checker?",
"w": "Types and borrows are still checked.",
"o": [
"No, it only allows a few extra operations like dereferencing raw pointers",
"Yes, entirely"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A safe abstraction over unsafe code.",
"p": 1,
"c": "fn main() {\n    let mut v = [10, 20, 30];\n    let (a, b) = v.split_at_mut(1);\n    a[0] += b[1];\n    println!(\"{:?}\", v);\n}",
"a": "[40, 20, 30]"
},
{
"q": "Which tool detects undefined behaviour in Rust tests?",
"w": "An interpreter for Rust's MIR.",
"a": [
"Miri",
"cargo miri"
]
},
{
"q": "What should accompany every unsafe block?",
"w": "For reviewers.",
"o": [
"A // SAFETY: comment explaining why it's sound",
"A #[test]",
"A panic!"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Dereferencing a valid raw pointer.",
"p": 1,
"c": "fn main() {\n    let x = 5;\n    let p = &x as *const i32;\n    let y = unsafe { *p + 1 };\n    println!(\"{y}\");\n}",
"a": "6"
},
{
"q": "When is unsafe genuinely needed?",
"w": "Rarely in application code.",
"o": [
"For FFI, some low-level data structures and hardware access that safe Rust can't express",
"To make code faster in general",
"To silence borrow-checker errors"
],
"a": 0
}
],
"exOut": "[350, 450, 899, 121]\n[450, 450, 899, 121]\n42"
},
{
"t": "Clippy and idiomatic Rust",
"m": 12,
"b": "<p><strong>Clippy</strong> (<code>cargo clippy</code>) has hundreds of lints that encode community idioms; CI usually runs it with <code>-D warnings</code>. Common review points:</p>\n<ul><li>Take <code>&amp;str</code>/<code>&amp;[T]</code>, not <code>&amp;String</code>/<code>&amp;Vec&lt;T&gt;</code> (<code>ptr_arg</code>).</li><li>Use iterators instead of index loops (<code>needless_range_loop</code>).</li><li>No <code>return x;</code> at the end of a function (<code>needless_return</code>).</li><li><code>if let</code>/<code>matches!</code>/<code>?</code> instead of verbose matches; <code>unwrap_or_default</code>, <code>is_empty()</code> instead of <code>len() == 0</code>.</li><li>Avoid <code>unwrap()</code>/<code>expect()</code> outside tests and truly impossible cases; return Results.</li><li>Names: <code>snake_case</code> functions and variables, <code>CamelCase</code> types, <code>SCREAMING_SNAKE</code> constants; conversion methods <code>as_</code> (cheap borrow), <code>to_</code> (expensive), <code>into_</code> (consuming).</li><li>Doc comments (<code>///</code>) on public items with an example; <code>//!</code> for module docs.</li><li><code>#[derive(Debug)]</code> on public types; implement standard traits (Default, From, Display) where natural.</li></ul>",
"ex": "/// Sums a user's amounts in cents.\n///\n/// Returns an error naming the first amount that isn't a whole number.\nfn user_total(user_id: &str, amounts: &[&str]) -> Result<i64, String> {\n    if user_id.is_empty() {\n        return Err(\"empty user id\".to_string());\n    }\n    amounts\n        .iter()\n        .map(|a| a.parse::<i64>().map_err(|e| format!(\"user {user_id}: parse amount {a:?}: {e}\")))\n        .sum()\n}\n\nfn main() {\n    println!(\"{:?}\", user_total(\"u7\", &[\"1299\", \"850\"]));\n    println!(\"{:?}\", user_total(\"\", &[]));\n    println!(\"{:?}\", user_total(\"u9\", &[\"5\", \"12x\"]));\n}",
"task": "<p>Refactor the starter's working but unidiomatic function without changing its output. Rename <code>GetUserTotal</code> to <code>user_total</code> and <code>userId</code> to <code>user_id</code>; take <code>&amp;str</code> and <code>&amp;[&amp;str]</code> instead of <code>&amp;String</code> and <code>&amp;Vec&lt;String&gt;</code>; replace the index loop with an iterator (<code>map</code> + <code>sum</code> into a Result, or a for-in loop with <code>?</code>); replace <code>userId.len() == 0</code> with <code>is_empty()</code>; remove the final <code>return</code>; add a <code>///</code> doc comment. Expected output (unchanged): <code>Ok(2149)</code>, <code>Err(\"empty user id\")</code>, <code>Err(\"user u9: parse amount \\\"12x\\\": invalid digit found in string\")</code>.</p>",
"st": "fn GetUserTotal(userId: &String, amounts: &Vec<String>) -> Result<i64, String> {\n    if userId.len() == 0 {\n        return Err(\"empty user id\".to_string());\n    }\n    let mut total = 0;\n    for i in 0..amounts.len() {\n        match amounts[i].parse::<i64>() {\n            Ok(n) => total = total + n,\n            Err(e) => return Err(format!(\"user {}: parse amount {:?}: {}\", userId, amounts[i], e)),\n        }\n    }\n    return Ok(total);\n}\n\nfn main() {\n    let cases = [(\"u7\", vec![\"1299\", \"850\"]), (\"\", vec![]), (\"u9\", vec![\"5\", \"12x\"])];\n    for (id, amounts) in cases {\n        let owned: Vec<String> = amounts.iter().map(|s| s.to_string()).collect();\n        println!(\"{:?}\", GetUserTotal(&id.to_string(), &owned));\n    }\n}",
"ck": "assert(/\\/\\/\\/\\s*\\S/.test(code), \"Add a /// doc comment.\");\nassert(/fn\\s+user_total\\s*\\(\\s*user_id\\s*:\\s*&str\\s*,\\s*amounts\\s*:\\s*&\\[&str\\]\\s*\\)/.test(code), \"Use fn user_total(user_id: &str, amounts: &[&str]).\");\nassert(!/GetUserTotal|userId|&String|&Vec<|for\\s+i\\s+in\\s+0\\.\\.|return\\s+Ok\\(/.test(code), \"Remove the old names, &String/&Vec parameters, the index loop and the final return.\");\nassert(/is_empty\\(\\)/.test(code), \"Use is_empty().\");\nassert(out.trim() === \"Ok(2149)\\nErr(\\\"empty user id\\\")\\nErr(\\\"user u9: parse amount \\\\\\\"12x\\\\\\\": invalid digit found in string\\\")\", \"The output must not change.\");",
"h": "amounts.iter().map(|a| a.parse::<i64>().map_err(|e| format!(...))).sum()",
"s": "/// Sums a user's amounts in cents.\n///\n/// Fails on an empty user ID or on the first amount that isn't a whole number.\nfn user_total(user_id: &str, amounts: &[&str]) -> Result<i64, String> {\n    if user_id.is_empty() {\n        return Err(\"empty user id\".to_string());\n    }\n    amounts\n        .iter()\n        .map(|a| a.parse::<i64>().map_err(|e| format!(\"user {user_id}: parse amount {a:?}: {e}\")))\n        .sum()\n}\n\nfn main() {\n    let cases = [(\"u7\", vec![\"1299\", \"850\"]), (\"\", vec![]), (\"u9\", vec![\"5\", \"12x\"])];\n    for (id, amounts) in cases {\n        println!(\"{:?}\", user_total(id, &amounts));\n    }\n}",
"deeper": "<p>Clippy would flag every one of the starter's issues: <code>non_snake_case</code> (a compiler warning, actually), <code>ptr_arg</code>, <code>needless_range_loop</code>, <code>len_zero</code>, <code>needless_return</code>, <code>assign_op_pattern</code>. Running <code>cargo clippy</code> before asking for review means humans can focus on design.</p>\n<p>Summing an iterator of Results into a <code>Result&lt;i64, String&gt;</code> stops at the first Err, exactly like the explicit loop with an early return, in one expression.</p>",
"terms": [
[
"Clippy",
"Rust's official linter."
],
[
"lint",
"A check that flags suspicious or unidiomatic code."
],
[
"rustdoc",
"Rust's documentation generator (///, //!)."
],
[
"as_ / to_ / into_",
"Naming conventions for cheap borrows, costly conversions and consuming conversions."
]
],
"mistakes": [
"&String and &Vec<T> parameters.",
"Index loops over collections.",
"unwrap() in library code."
],
"recap": [
"cargo clippy -- -D warnings in CI.",
"&str, &[T]; iterators; ?.",
"Naming conventions.",
"Doc comments with examples."
],
"qs": [
{
"q": "Which parameter type does Clippy prefer over &String?",
"w": "ptr_arg lint.",
"o": [
"&str",
"String",
"Box<str>"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Same result; is_empty is idiomatic.",
"p": 1,
"c": "fn main() {\n    let v: Vec<i32> = Vec::new();\n    println!(\"{} {}\", v.is_empty(), v.len() == 0);\n}",
"a": "true true"
},
{
"q": "What does a method named into_bytes() conventionally do?",
"w": "into_ consumes.",
"o": [
"Consumes self and converts it",
"Borrows cheaply",
"Clones expensively"
],
"a": 0
},
{
"q": "Which comment syntax documents a public function?",
"w": "//! documents the enclosing module.",
"a": "///"
},
{
"q": "What's printed?",
"w": "Summing Results.",
"p": 1,
"c": "fn total(xs: &[&str]) -> Result<i32, std::num::ParseIntError> {\n    xs.iter().map(|x| x.parse::<i32>()).sum()\n}\n\nfn main() {\n    println!(\"{:?} {}\", total(&[\"2\", \"3\"]), total(&[\"2\", \"x\"]).is_err());\n}",
"a": "Ok(5) true"
},
{
"q": "Which naming style do Rust types use?",
"w": "Structs, enums, traits.",
"o": [
"CamelCase",
"snake_case",
"SCREAMING_SNAKE_CASE"
],
"a": 0
}
],
"exOut": "Ok(2149)\nErr(\"empty user id\")\nErr(\"user u9: parse amount \\\"12x\\\": invalid digit found in string\")"
},
{
"t": "Capstone: a point-of-sale engine",
"m": 60,
"project": true,
"b": "<p>The same point-of-sale engine as the C++ and Go capstones, written in idiomatic Rust: three independent implementations of one specification. Requirements:</p>\n<ul><li><code>Cents</code> newtype with Display, Add, Sub, Mul&lt;i64&gt;.</li><li>A catalog (<code>BTreeMap&lt;&amp;str, Product&gt;</code>) and an <code>Inventory</code> whose <code>reserve</code> returns <code>Err(PosError::OutOfStock { sku, left })</code>.</li><li><code>enum PosError</code> (UnknownSku, BadQuantity, OutOfStock, UnknownCoupon, UnknownCommand) with Display.</li><li><code>enum Command</code> parsed with <code>impl FromStr</code> (<code>scan SKU QTY</code>, <code>coupon CODE</code>, <code>pay</code>, <code>report</code>).</li><li><code>Ticket</code> with lines (merging repeated SKUs), an optional discount strategy <code>Box&lt;dyn Fn(Cents) -&gt; Cents&gt;</code>, and subtotal, discount, tax (discount apportioned across lines by value, half up; 7.25% half up on the taxable remainder) and total.</li><li>Errors print as <code>error: …</code> and the ticket continues. The report gives tickets, gross and the best seller (ties by SKU).</li></ul>\n<p>Expected output (identical to the C++ and Go versions):</p>\n<pre><code>error: unknown sku TEAX\nerror: only 2 left of MILK\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\nerror: quantity must be 1-99\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\ntickets 2, gross $46.19, best seller OATS (4)</code></pre>",
"ex": "use std::str::FromStr;\n\n#[derive(Debug)]\nenum Command {\n    Scan(String, String),\n    Coupon(String),\n    Pay,\n}\n\nimpl FromStr for Command {\n    type Err = String;\n    fn from_str(s: &str) -> Result<Self, String> {\n        let w: Vec<&str> = s.split_whitespace().collect();\n        match w.as_slice() {\n            [\"scan\", sku, qty] => Ok(Command::Scan(sku.to_string(), qty.to_string())),\n            [\"coupon\", code] => Ok(Command::Coupon(code.to_string())),\n            [\"pay\"] => Ok(Command::Pay),\n            _ => Err(format!(\"unknown command {s:?}\")),\n        }\n    }\n}\n\nfn main() {\n    for line in [\"scan OATS 2\", \"coupon SAVE10\", \"pay\", \"dance\"] {\n        println!(\"{:?}\", line.parse::<Command>());\n    }\n}",
"task": "<p>Implement the engine for the script in the starter so the output matches exactly. Build it in layers (money, catalog and inventory, errors and commands, ticket, command loop, report), compiling after each one.</p>",
"st": "use std::collections::BTreeMap;\nuse std::fmt;\nuse std::ops::{Add, Mul, Sub};\nuse std::str::FromStr;\n\nconst SCRIPT: &str = \"scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport\";\n\n// Catalog (SKU, name, price in cents, taxable):\n//   OATS \"Rolled oats\" 349 no; MILK \"Whole milk\" 389 no; BREAD \"Sourdough\" 599 yes;\n//   SOAP \"Hand soap\" 1349 yes; TEA \"Green tea\" 450 no.\n// Starting stock: OATS 10, MILK 2, BREAD 5, SOAP 4, TEA 6.\n\nfn main() {\n\n}",
"ck": "assert(/struct\\s+Cents\\s*\\(\\s*i64\\s*\\)/.test(code) && /impl\\s+fmt::Display\\s+for\\s+Cents/.test(code), \"Create the Cents newtype with Display.\");\nassert(/enum\\s+PosError/.test(code) && /OutOfStock/.test(code), \"Define PosError with an OutOfStock variant.\");\nassert(/impl\\s+FromStr\\s+for\\s+Command/.test(code), \"Parse commands with FromStr.\");\nassert(/Box<dyn\\s+Fn\\(Cents\\)\\s*->\\s*Cents>/.test(code), \"Model discounts as Box<dyn Fn(Cents) -> Cents>.\");\nassert(out.trim() === \"error: unknown sku TEAX\\nerror: only 2 left of MILK\\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\\nerror: quantity must be 1-99\\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\\ntickets 2, gross $46.19, best seller OATS (4)\", \"Check the output line by line.\");",
"h": "Tax: let after = taxable.0 - (discount.0 * taxable.0 + sub.0 / 2) / sub.0; Cents((after * 725 + 5000) / 10000)",
"s": "use std::collections::BTreeMap;\nuse std::fmt;\nuse std::ops::{Add, Mul, Sub};\nuse std::str::FromStr;\n\nconst SCRIPT: &str = \"scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport\";\n\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Cents(i64);\n\nimpl fmt::Display for Cents {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"${}.{:02}\", self.0 / 100, self.0 % 100)\n    }\n}\n\nimpl Add for Cents {\n    type Output = Cents;\n    fn add(self, o: Cents) -> Cents {\n        Cents(self.0 + o.0)\n    }\n}\n\nimpl Sub for Cents {\n    type Output = Cents;\n    fn sub(self, o: Cents) -> Cents {\n        Cents(self.0 - o.0)\n    }\n}\n\nimpl Mul<i64> for Cents {\n    type Output = Cents;\n    fn mul(self, n: i64) -> Cents {\n        Cents(self.0 * n)\n    }\n}\n\nstruct Product {\n    price: Cents,\n    taxable: bool,\n}\n\n#[derive(Debug)]\nenum PosError {\n    UnknownSku(String),\n    BadQuantity,\n    OutOfStock { sku: String, left: i64 },\n    UnknownCoupon(String),\n    UnknownCommand(String),\n}\n\nimpl fmt::Display for PosError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            PosError::UnknownSku(s) => write!(f, \"unknown sku {s}\"),\n            PosError::BadQuantity => write!(f, \"quantity must be 1-99\"),\n            PosError::OutOfStock { sku, left } => write!(f, \"only {left} left of {sku}\"),\n            PosError::UnknownCoupon(c) => write!(f, \"unknown coupon {c}\"),\n            PosError::UnknownCommand(c) => write!(f, \"unknown command {c:?}\"),\n        }\n    }\n}\n\nenum Command {\n    Scan(String, String),\n    Coupon(String),\n    Pay,\n    Report,\n}\n\nimpl FromStr for Command {\n    type Err = PosError;\n    fn from_str(s: &str) -> Result<Self, PosError> {\n        let w: Vec<&str> = s.split_whitespace().collect();\n        match w.as_slice() {\n            [\"scan\", sku, qty] => Ok(Command::Scan(sku.to_string(), qty.to_string())),\n            [\"coupon\", code] => Ok(Command::Coupon(code.to_string())),\n            [\"pay\"] => Ok(Command::Pay),\n            [\"report\"] => Ok(Command::Report),\n            _ => Err(PosError::UnknownCommand(s.to_string())),\n        }\n    }\n}\n\nstruct Inventory(BTreeMap<String, i64>);\n\nimpl Inventory {\n    fn reserve(&mut self, sku: &str, qty: i64) -> Result<(), PosError> {\n        let left = self.0.entry(sku.to_string()).or_insert(0);\n        if qty > *left {\n            return Err(PosError::OutOfStock { sku: sku.to_string(), left: *left });\n        }\n        *left -= qty;\n        Ok(())\n    }\n}\n\n#[derive(Default)]\nstruct Ticket {\n    lines: Vec<(String, i64)>,\n    discount: Option<Box<dyn Fn(Cents) -> Cents>>,\n}\n\nimpl Ticket {\n    fn add(&mut self, sku: &str, qty: i64) {\n        match self.lines.iter_mut().find(|(s, _)| s == sku) {\n            Some(line) => line.1 += qty,\n            None => self.lines.push((sku.to_string(), qty)),\n        }\n    }\n    fn sum(&self, catalog: &BTreeMap<&str, Product>, taxable_only: bool) -> Cents {\n        self.lines\n            .iter()\n            .filter(|(s, _)| !taxable_only || catalog[s.as_str()].taxable)\n            .fold(Cents(0), |t, (s, q)| t + catalog[s.as_str()].price * *q)\n    }\n    fn subtotal(&self, c: &BTreeMap<&str, Product>) -> Cents {\n        self.sum(c, false)\n    }\n    fn discount(&self, c: &BTreeMap<&str, Product>) -> Cents {\n        self.discount.as_ref().map(|d| d(self.subtotal(c))).unwrap_or_default()\n    }\n    fn tax(&self, c: &BTreeMap<&str, Product>) -> Cents {\n        let sub = self.subtotal(c);\n        if sub.0 == 0 {\n            return Cents(0);\n        }\n        let taxable = self.sum(c, true);\n        let after = taxable.0 - (self.discount(c).0 * taxable.0 + sub.0 / 2) / sub.0;\n        Cents((after * 725 + 5000) / 10000)\n    }\n    fn total(&self, c: &BTreeMap<&str, Product>) -> Cents {\n        self.subtotal(c) - self.discount(c) + self.tax(c)\n    }\n}\n\nfn coupon(code: &str) -> Result<Box<dyn Fn(Cents) -> Cents>, PosError> {\n    match code {\n        \"SAVE10\" => Ok(Box::new(|s: Cents| Cents((s.0 * 10 + 50) / 100))),\n        \"FIVEOFF\" => Ok(Box::new(|s: Cents| if s.0 >= 2500 { Cents(500) } else { Cents(0) })),\n        other => Err(PosError::UnknownCoupon(other.to_string())),\n    }\n}\n\nfn main() {\n    let catalog: BTreeMap<&str, Product> = [\n        (\"OATS\", Product { price: Cents(349), taxable: false }),\n        (\"MILK\", Product { price: Cents(389), taxable: false }),\n        (\"BREAD\", Product { price: Cents(599), taxable: true }),\n        (\"SOAP\", Product { price: Cents(1349), taxable: true }),\n        (\"TEA\", Product { price: Cents(450), taxable: false }),\n    ]\n    .into_iter()\n    .collect();\n    let mut inv = Inventory([(\"OATS\", 10), (\"MILK\", 2), (\"BREAD\", 5), (\"SOAP\", 4), (\"TEA\", 6)].into_iter().map(|(s, n)| (s.to_string(), n)).collect());\n    let mut ticket = Ticket::default();\n    let mut tickets = 0;\n    let mut gross = Cents(0);\n    let mut units: BTreeMap<String, i64> = BTreeMap::new();\n\n    for line in SCRIPT.lines() {\n        let result: Result<(), PosError> = (|| {\n            match line.parse::<Command>()? {\n                Command::Scan(sku, qty) => {\n                    if !catalog.contains_key(sku.as_str()) {\n                        return Err(PosError::UnknownSku(sku));\n                    }\n                    let q: i64 = qty.parse().map_err(|_| PosError::BadQuantity)?;\n                    if !(1..=99).contains(&q) {\n                        return Err(PosError::BadQuantity);\n                    }\n                    inv.reserve(&sku, q)?;\n                    ticket.add(&sku, q);\n                }\n                Command::Coupon(code) => ticket.discount = Some(coupon(&code)?),\n                Command::Pay => {\n                    tickets += 1;\n                    gross = gross + ticket.total(&catalog);\n                    for (s, q) in &ticket.lines {\n                        *units.entry(s.clone()).or_insert(0) += q;\n                    }\n                    println!(\n                        \"ticket {}: {} lines, subtotal {}, discount {}, tax {}, total {}\",\n                        tickets,\n                        ticket.lines.len(),\n                        ticket.subtotal(&catalog),\n                        ticket.discount(&catalog),\n                        ticket.tax(&catalog),\n                        ticket.total(&catalog)\n                    );\n                    ticket = Ticket::default();\n                }\n                Command::Report => {\n                    let best = units.iter().max_by(|a, b| a.1.cmp(b.1).then(b.0.cmp(a.0)));\n                    let mut out = format!(\"tickets {tickets}, gross {gross}\");\n                    if let Some((sku, n)) = best {\n                        out.push_str(&format!(\", best seller {sku} ({n})\"));\n                    }\n                    println!(\"{out}\");\n                }\n            }\n            Ok(())\n        })();\n        if let Err(e) = result {\n            println!(\"error: {e}\");\n        }\n    }\n}",
"deeper": "<p>Three languages, one output, line for line. Each design leans on its language: C++ used exceptions and operator overloading on a strong type; Go used error values, a named int with a String method and func values; Rust uses an error enum with <code>?</code>, a newtype with operator traits, a <code>FromStr</code> command parser with slice patterns, and a boxed closure for the coupon strategy.</p>\n<p>The immediately invoked closure <code>(|| { ... })()</code> gives each command its own little scope where <code>?</code> works, so every error path funnels into one <code>error: …</code> line. In a Cargo project you'd make that a <code>fn handle(&amp;mut self, cmd: Command) -&gt; Result&lt;(), PosError&gt;</code> method on a <code>Pos</code> struct, with unit tests per command.</p>",
"terms": [
[
"differential testing",
"Comparing independent implementations on the same inputs."
],
[
"apportioning",
"Spreading an order-level discount across lines."
],
[
"command interpreter",
"A loop that parses and dispatches commands."
]
],
"mistakes": [
"Applying tax before discounts (or inconsistently).",
"Letting one bad command abort the session.",
"Best-seller ties decided by map order."
],
"recap": [
"Newtype money with operator traits.",
"Error enum + ? per command.",
"FromStr commands, boxed closure coupons.",
"BTreeMap for deterministic reports."
],
"mac": "<p>On your Mac, make it a Cargo project: put the types in <code>src/lib.rs</code> with unit tests for coupons, tax apportioning and out-of-stock handling, read the script from a file given on the command line in <code>src/main.rs</code>, and run <code>cargo test</code> and <code>cargo clippy -- -D warnings</code>.</p>",
"qs": [
{
"q": "How many units of OATS were sold across both tickets?",
"w": "The qty 0 scan was rejected.",
"a": "4"
},
{
"q": "Which Rust feature turns each failing command into one error line?",
"w": "Errors flow to one place.",
"o": [
"The ? operator inside a per-command scope returning Result",
"panic and catch_unwind",
"Global error flags"
],
"a": 0
},
{
"q": "What's 10% of 1686 cents, rounded half up?",
"w": "Ticket 1's SAVE10 discount.",
"a": "169"
},
{
"q": "Why is the coupon stored as Box<dyn Fn(Cents) -> Cents>?",
"w": "Strategy as a trait object.",
"o": [
"Different coupons are different closure types; boxing lets one field hold any of them",
"Closures can't be stored otherwise",
"For thread safety"
],
"a": 0
},
{
"q": "Why does the output match the C++ and Go versions exactly?",
"w": "Independent implementations agree.",
"o": [
"All three implement the same rules with integer cents and the same rounding",
"They share code",
"The output is copied"
],
"a": 0
},
{
"q": "Which trait lets line.parse::<Command>() work?",
"w": "type Err = PosError.",
"o": [
"FromStr",
"From",
"Display"
],
"a": 0
}
],
"exOut": "Ok(Scan(\"OATS\", \"2\"))\nOk(Coupon(\"SAVE10\"))\nOk(Pay)\nErr(\"unknown command \\\"dance\\\"\")"
}
],
"predict": [
{
"c": "fn main() {\n    let v = [\"1.10.0\", \"1.9.5\"];\n    let mut s = v.to_vec();\n    s.sort();\n    println!(\"{}\", s[0]);\n}",
"o": [
"1.10.0",
"1.9.5"
],
"a": "1.10.0",
"why": "String order, not numeric."
},
{
"c": "use std::borrow::Cow;\n\nfn main() {\n    let c: Cow<str> = Cow::Borrowed(\"oats\");\n    let owned: String = c.into_owned();\n    println!(\"{} {}\", owned, owned.len());\n}",
"o": [
"oats 4",
"oats 5"
],
"a": "oats 4",
"why": "into_owned gives a String."
},
{
"c": "fn main() {\n    let mut v = [1, 2, 3, 4];\n    v.swap(0, 3);\n    println!(\"{:?}\", v);\n}",
"o": [
"[4, 2, 3, 1]",
"[1, 2, 3, 4]"
],
"a": "[4, 2, 3, 1]",
"why": "Safe swap."
},
{
"c": "use std::panic;\n\nfn main() {\n    panic::set_hook(Box::new(|_| {}));\n    let r = panic::catch_unwind(|| {\n        let v: Vec<i32> = vec![];\n        v[1]\n    });\n    println!(\"{}\", r.is_err());\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "Index out of bounds panics."
},
{
"c": "struct B {\n    x: u32,\n}\n\nimpl B {\n    fn x(mut self, v: u32) -> Self {\n        self.x = v;\n        self\n    }\n}\n\nfn main() {\n    println!(\"{}\", B { x: 0 }.x(5).x(9).x);\n}",
"o": [
"9",
"5"
],
"a": "9",
"why": "The last setter wins."
},
{
"c": "fn main() {\n    let total: Result<i32, String> = vec![Ok(2), Err(\"bad\".to_string()), Ok(3)].into_iter().sum();\n    println!(\"{:?}\", total);\n}",
"o": [
"Err(\"bad\")",
"Ok(5)"
],
"a": "Err(\"bad\")",
"why": "Summing stops at the first Err."
},
{
"c": "fn main() {\n    let x = 7;\n    let p = &x as *const i32;\n    let doubled = unsafe { *p } * 2;\n    println!(\"{doubled}\");\n}",
"o": [
"14",
"7"
],
"a": "14",
"why": "Read through a raw pointer."
},
{
"c": "use std::ops::Add;\n\n#[derive(Debug, Clone, Copy)]\nstruct C(i64);\n\nimpl Add for C {\n    type Output = C;\n    fn add(self, o: C) -> C {\n        C(self.0 + o.0)\n    }\n}\n\nfn main() {\n    println!(\"{:?}\", C(5) + C(1000));\n}",
"o": [
"C(1005)",
"1005"
],
"a": "C(1005)",
"why": "Debug of the newtype."
},
{
"c": "fn main() {\n    println!(\"{}\", if cfg!(debug_assertions) { \"debug\" } else { \"release\" });\n}",
"o": [
"debug",
"release"
],
"a": "debug",
"why": "These lessons run debug builds."
},
{
"c": "fn main() {\n    let words = [\"coupon\", \"SAVE10\"];\n    let r = match words.as_slice() {\n        [\"coupon\", code] => code.len(),\n        _ => 0,\n    };\n    println!(\"{r}\");\n}",
"o": [
"6",
"0"
],
"a": "6",
"why": "\"SAVE10\" has 6 characters."
}
],
"bugs": [
{
"c": "fn parse(v: &str) -> Option<(u64, u64, u64)> {\n    let p: Vec<u64> = v.split('.').filter_map(|x| x.parse().ok()).collect();\n    if p.len() < 3 {\n        return None;\n    }\n    Some((p[0], p[1], p[2]))\n}\n\nfn main() {\n    println!(\"{:?}\", parse(\"1.x.2.3\"));\n}",
"o": "None",
"tip": "filter_map silently skips the bad \"x\", so \"1.x.2.3\" parses as 1.2.3. Reject any part that fails to parse and require exactly three parts.",
"fix": "fn parse(v: &str) -> Option<(u64, u64, u64)> {\n    let p: Vec<u64> = v.split('.').map(|x| x.parse().ok()).collect::<Option<Vec<u64>>>()?;\n    if p.len() != 3 {\n        return None;\n    }\n    Some((p[0], p[1], p[2]))\n}\n\nfn main() {\n    println!(\"{:?}\", parse(\"1.x.2.3\"));\n}"
},
{
"c": "use std::panic;\n\nfn double(n: i32) -> i32 {\n    n + 2\n}\n\nfn main() {\n    panic::set_hook(Box::new(|_| {}));\n    let ok = panic::catch_unwind(|| {\n        assert_eq!(double(2), 4);\n        assert_eq!(double(5), 10);\n    })\n    .is_ok();\n    println!(\"tests pass: {ok}\");\n}",
"o": "tests pass: true",
"tip": "double adds 2 instead of multiplying; the first case passes by coincidence and the second catches it. Fix the function.",
"fix": "use std::panic;\n\nfn double(n: i32) -> i32 {\n    n * 2\n}\n\nfn main() {\n    panic::set_hook(Box::new(|_| {}));\n    let ok = panic::catch_unwind(|| {\n        assert_eq!(double(2), 4);\n        assert_eq!(double(5), 10);\n    })\n    .is_ok();\n    println!(\"tests pass: {ok}\");\n}"
},
{
"c": "struct QuoteBuilder {\n    miles: f64,\n    rush: bool,\n}\n\nimpl QuoteBuilder {\n    fn rush(self, r: bool) -> Self {\n        QuoteBuilder { miles: self.miles, rush: !r }\n    }\n}\n\nfn main() {\n    let b = QuoteBuilder { miles: 3.0, rush: false }.rush(true);\n    println!(\"{} {}\", b.miles, b.rush);\n}",
"o": "3 true",
"tip": "The setter stores !r, inverting the value. Store r.",
"fix": "struct QuoteBuilder {\n    miles: f64,\n    rush: bool,\n}\n\nimpl QuoteBuilder {\n    fn rush(mut self, r: bool) -> Self {\n        self.rush = r;\n        self\n    }\n}\n\nfn main() {\n    let b = QuoteBuilder { miles: 3.0, rush: false }.rush(true);\n    println!(\"{} {}\", b.miles, b.rush);\n}"
},
{
"c": "#[must_use]\nfn add_tip(total: i64, tip: i64) -> i64 {\n    total + tip\n}\n\nfn main() {\n    let total = 1000;\n    let _ = add_tip(total, 250);\n    println!(\"total {total}\");\n}",
"o": "total 1250",
"tip": "The new total is computed and then thrown away (let _ silences the must_use warning). Use the returned value.",
"fix": "#[must_use]\nfn add_tip(total: i64, tip: i64) -> i64 {\n    total + tip\n}\n\nfn main() {\n    let total = 1000;\n    let total = add_tip(total, 250);\n    println!(\"total {total}\");\n}"
},
{
"c": "fn tax(c: i64) -> i64 {\n    c * 725 / 10000\n}\n\nfn main() {\n    println!(\"{}\", tax(2301));\n}",
"o": "167",
"tip": "Integer division truncates 166.8 to 166. Round half up by adding 5000 first.",
"fix": "fn tax(c: i64) -> i64 {\n    (c * 725 + 5000) / 10000\n}\n\nfn main() {\n    println!(\"{}\", tax(2301));\n}"
},
{
"c": "use std::collections::BTreeMap;\n\nfn main() {\n    let units: BTreeMap<&str, i64> = [(\"MILK\", 4), (\"OATS\", 4), (\"TEA\", 1)].into_iter().collect();\n    let best = units.iter().max_by_key(|(_, u)| **u).unwrap();\n    println!(\"best seller {}\", best.0);\n}",
"o": "best seller MILK",
"tip": "max_by_key returns the last maximum (OATS) on ties. Break ties explicitly by SKU.",
"fix": "use std::collections::BTreeMap;\n\nfn main() {\n    let units: BTreeMap<&str, i64> = [(\"MILK\", 4), (\"OATS\", 4), (\"TEA\", 1)].into_iter().collect();\n    let best = units.iter().max_by(|a, b| a.1.cmp(b.1).then(b.0.cmp(a.0))).unwrap();\n    println!(\"best seller {}\", best.0);\n}"
},
{
"c": "fn user_total(amounts: &[&str]) -> i64 {\n    amounts.iter().map(|a| a.parse::<i64>().unwrap_or_default()).sum()\n}\n\nfn main() {\n    println!(\"{}\", user_total(&[\"1299\", \"8.50\"]));\n}",
"o": "error: bad amount \"8.50\"",
"tip": "unwrap_or_default turns \"8.50\" into 0 and hides the problem. Return a Result and report it.",
"fix": "fn user_total(amounts: &[&str]) -> Result<i64, String> {\n    amounts.iter().map(|a| a.parse::<i64>().map_err(|_| format!(\"bad amount {a:?}\"))).sum()\n}\n\nfn main() {\n    match user_total(&[\"1299\", \"8.50\"]) {\n        Ok(t) => println!(\"{t}\"),\n        Err(e) => println!(\"error: {e}\"),\n    }\n}"
},
{
"c": "fn caret_matches(req: (u64, u64, u64), v: (u64, u64, u64)) -> bool {\n    v.0 == req.0 && v >= req\n}\n\nfn main() {\n    println!(\"{}\", caret_matches((0, 4, 0), (0, 5, 0)));\n}",
"o": "false",
"tip": "For 0.x versions the minor number is breaking, so ^0.4.0 must not accept 0.5.0. Compare the minor too when major is 0.",
"fix": "fn caret_matches(req: (u64, u64, u64), v: (u64, u64, u64)) -> bool {\n    let compatible = if req.0 > 0 { v.0 == req.0 } else { v.0 == 0 && v.1 == req.1 };\n    compatible && v >= req\n}\n\nfn main() {\n    println!(\"{}\", caret_matches((0, 4, 0), (0, 5, 0)));\n}"
}
]
});
