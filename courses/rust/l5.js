/* generated from course-src/rust/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Closures, iterators and lifetimes",
"blurb": "Rust's functional toolkit and its reference rules made explicit: closures and the Fn, FnMut and FnOnce traits, iterator adapters and consumers, implementing Iterator for your own types, collecting into maps and partitions, returning closures, and lifetimes in functions and structs, ending with a sales-analytics pipeline.",
"lessons": [
{
"t": "Closures",
"m": 14,
"b": "<p>A <strong>closure</strong> is an anonymous function that can capture variables from its surroundings:</p>\n<pre><code>let fee = 299;\nlet with_fee = |cents: i64| cents + fee;        // captures fee by reference\nlet mut count = 0;\nlet mut tally = || count += 1;                  // captures count mutably\nlet names = vec![\"Ana\".to_string()];\nlet consume = move || names.len();              // move: takes ownership of names</code></pre>\n<p>Every closure implements one or more of three traits, depending on how it uses its captures:</p>\n<table><tr><th>Trait</th><th>Captures used by</th><th>Can be called</th></tr>\n<tr><td><code>Fn</code></td><td>shared reference</td><td>many times, even concurrently</td></tr>\n<tr><td><code>FnMut</code></td><td>mutable reference</td><td>many times, one at a time</td></tr>\n<tr><td><code>FnOnce</code></td><td>value (moved out)</td><td>once</td></tr></table>\n<ul><li>Functions accepting closures declare the weakest trait they need: <code>fn apply(f: impl Fn(i64) -&gt; i64)</code>, <code>fn repeat(mut f: impl FnMut())</code>, <code>fn run_once(f: impl FnOnce() -&gt; String)</code>.</li><li>Parameter and return types are usually inferred.</li><li><code>move</code> forces captures by value, essential when the closure outlives the current scope (threads, returned closures).</li><li>Plain functions can be passed wherever a closure is expected: <code>.map(str::len)</code>.</li></ul>",
"ex": "fn apply(cents: i64, f: impl Fn(i64) -> i64) -> i64 {\n    f(cents)\n}\n\nfn repeat(times: usize, mut f: impl FnMut()) {\n    for _ in 0..times {\n        f();\n    }\n}\n\nfn run_once(f: impl FnOnce() -> String) -> String {\n    f()\n}\n\nfn main() {\n    let fee = 299;\n    let with_fee = |c: i64| c + fee;\n    println!(\"{} {}\", with_fee(1000), apply(2000, with_fee));\n    println!(\"{}\", apply(5000, |c| c - c / 10));\n    let mut count = 0;\n    repeat(3, || count += 1);\n    println!(\"{count}\");\n    let receipt = String::from(\"receipt #7\");\n    let take = move || receipt;\n    println!(\"{}\", run_once(take));\n    let words = [\"oats\", \"rice\", \"tea\"];\n    let lens: Vec<usize> = words.iter().map(|w| w.len()).collect();\n    println!(\"{:?}\", lens);\n}",
"task": "<p>Build pricing rules from closures. Write <code>fn percent_off(p: i64) -> impl Fn(i64) -> i64</code> and <code>fn flat_off(amount: i64) -> impl Fn(i64) -> i64</code> (not below zero), and <code>fn apply_all(cents: i64, rules: &amp;[&amp;dyn Fn(i64) -> i64]) -> i64</code> applying them in order. Also make a counter closure with <code>FnMut</code> that numbers receipts (<code>R-1</code>, <code>R-2</code>…) using a captured <code>u32</code>. Print <code>4000</code> for 5000 with 10% off then $5 off, <code>0</code> for 300 with $5 off, and <code>R-1 R-2 R-3</code>.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/fn\\s+percent_off\\s*\\(\\s*p\\s*:\\s*i64\\s*\\)\\s*->\\s*impl\\s+Fn\\(i64\\)\\s*->\\s*i64/.test(code), \"Write percent_off(p: i64) -> impl Fn(i64) -> i64.\");\nassert(/&\\[&dyn\\s+Fn\\(i64\\)\\s*->\\s*i64\\]/.test(code), \"apply_all takes &[&dyn Fn(i64) -> i64].\");\nassert(/move\\s*\\|/.test(code), \"Use move closures.\");\nassert(out.trim() === \"4000\\n0\\nR-1 R-2 R-3\", \"Check the three lines.\");",
"h": "fn flat_off(amount: i64) -> impl Fn(i64) -> i64 { move |c| (c - amount).max(0) }",
"s": "fn percent_off(p: i64) -> impl Fn(i64) -> i64 {\n    move |c| c - c * p / 100\n}\n\nfn flat_off(amount: i64) -> impl Fn(i64) -> i64 {\n    move |c| (c - amount).max(0)\n}\n\nfn apply_all(cents: i64, rules: &[&dyn Fn(i64) -> i64]) -> i64 {\n    rules.iter().fold(cents, |c, rule| rule(c))\n}\n\nfn main() {\n    let ten = percent_off(10);\n    let five = flat_off(500);\n    println!(\"{}\", apply_all(5000, &[&ten, &five]));\n    println!(\"{}\", apply_all(300, &[&five]));\n    let mut n: u32 = 0;\n    let mut next_receipt = move || {\n        n += 1;\n        format!(\"R-{n}\")\n    };\n    let a = next_receipt();\n    let b = next_receipt();\n    let c = next_receipt();\n    println!(\"{a} {b} {c}\");\n}",
"deeper": "<p><code>move</code> in percent_off is required: the returned closure outlives the function call, so it must own its copy of <code>p</code> rather than borrow a parameter that's about to disappear.</p>\n<p>Each closure has its own unique, unnameable type. <code>impl Fn(...)</code> lets you return one without naming it (static dispatch), while <code>&amp;dyn Fn(...)</code> or <code>Box&lt;dyn Fn(...)&gt;</code> lets you store different closures together (dynamic dispatch), the same trade-off as generics versus trait objects.</p>",
"terms": [
[
"closure",
"An anonymous function that can capture variables from its environment."
],
[
"Fn / FnMut / FnOnce",
"Closure traits by how captures are used: read, mutate, or consume."
],
[
"move",
"Forces a closure to take ownership of its captures."
],
[
"capture",
"A variable from the outer scope used inside a closure."
]
],
"mistakes": [
"Missing move on closures that outlive their scope.",
"Requiring Fn when FnMut or FnOnce would accept more closures.",
"Forgetting mut on a variable holding an FnMut closure."
],
"recap": [
"|args| body.",
"Fn, FnMut, FnOnce.",
"move for owned captures.",
"impl Fn to return, dyn Fn to store mixed."
],
"qs": [
{
"q": "What's printed?",
"w": "1 + 10 + 10.",
"p": 1,
"c": "fn main() {\n    let x = 10;\n    let add = |n: i32| n + x;\n    println!(\"{}\", add(add(1)));\n}",
"a": "21"
},
{
"q": "Which trait does a closure implement if it moves a captured value out when called?",
"w": "Can only run once.",
"o": [
"FnOnce",
"Fn",
"FnMut"
],
"a": 0
},
{
"q": "What's printed?",
"w": "An FnMut closure.",
"p": 1,
"c": "fn main() {\n    let mut total = 0;\n    let mut add = |n: i32| total += n;\n    add(5);\n    add(7);\n    println!(\"{total}\");\n}",
"a": "12"
},
{
"q": "Why does a closure returned from a function usually need move?",
"w": "Borrowed captures would dangle.",
"o": [
"It outlives the function, so it must own its captures",
"move makes it faster",
"Returned closures can't capture at all"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2 → 6 → 18.",
"p": 1,
"c": "fn twice(f: impl Fn(i32) -> i32, x: i32) -> i32 {\n    f(f(x))\n}\n\nfn main() {\n    println!(\"{}\", twice(|n| n * 3, 2));\n}",
"a": "18"
},
{
"q": "Which keyword makes a closure take ownership of its captures?",
"w": "move || ...",
"a": "move"
}
],
"exOut": "1299 2299\n4500\n3\nreceipt #7\n[4, 4, 3]"
},
{
"t": "Iterator adapters and consumers",
"m": 14,
"b": "<p>Iterators are lazy sequences. <strong>Adapters</strong> transform them; <strong>consumers</strong> drive them and produce a result:</p>\n<pre><code>let big_totals: Vec&lt;i64&gt; = orders\n    .iter()                                  // borrow each element\n    .filter(|o| o.cents &gt;= 2000)             // adapter\n    .map(|o| o.cents)                        // adapter\n    .collect();                              // consumer\n\norders.iter().map(|o| o.cents).sum::&lt;i64&gt;()\norders.iter().filter(|o| o.rush).count()\norders.iter().any(|o| o.cents &gt; 5000); .all(...); .find(...); .position(...)\norders.iter().fold(0, |acc, o| acc + o.cents)\na.iter().zip(&amp;b); a.iter().chain(&amp;b); .enumerate(); .rev(); .skip(2); .take(3)\n.take_while(..); .skip_while(..); .step_by(2); .flat_map(..); .filter_map(..)\n.min_by_key(..); .max_by(..); .last(); .nth(2); .windows/chunks (on slices)</code></pre>\n<ul><li>Nothing happens until a consumer runs: adapters only build a pipeline.</li><li><code>iter()</code> yields <code>&amp;T</code>, <code>iter_mut()</code> yields <code>&amp;mut T</code>, <code>into_iter()</code> yields <code>T</code> (consuming the collection).</li><li>Iterator chains compile to the same machine code as hand-written loops (often better: bounds checks can be removed).</li><li><code>.copied()</code> / <code>.cloned()</code> turn <code>&amp;T</code> into <code>T</code>.</li></ul>",
"ex": "#[derive(Debug)]\nstruct Order {\n    id: u32,\n    driver: &'static str,\n    cents: i64,\n    rush: bool,\n}\n\nfn main() {\n    let orders = vec![\n        Order { id: 1, driver: \"Ana\", cents: 2450, rush: false },\n        Order { id: 2, driver: \"Ben\", cents: 1800, rush: true },\n        Order { id: 3, driver: \"Ana\", cents: 3125, rush: true },\n        Order { id: 4, driver: \"Cy\", cents: 990, rush: false },\n    ];\n    let big: Vec<u32> = orders.iter().filter(|o| o.cents >= 2000).map(|o| o.id).collect();\n    println!(\"{:?}\", big);\n    let total: i64 = orders.iter().map(|o| o.cents).sum();\n    println!(\"{} {}\", total, orders.iter().filter(|o| o.rush).count());\n    println!(\"{} {}\", orders.iter().any(|o| o.cents > 3000), orders.iter().all(|o| o.cents > 1000));\n    println!(\"{:?}\", orders.iter().find(|o| o.driver == \"Ben\").map(|o| o.id));\n    let ana = orders.iter().filter(|o| o.driver == \"Ana\").fold(0, |acc, o| acc + o.cents);\n    println!(\"{ana}\");\n    let cheapest = orders.iter().min_by_key(|o| o.cents).unwrap();\n    println!(\"{}\", cheapest.id);\n    let pairs: Vec<String> = orders.iter().zip([\"a\", \"b\", \"c\"]).map(|(o, t)| format!(\"{}{}\", o.id, t)).collect();\n    println!(\"{:?}\", pairs);\n    let evens: Vec<u32> = (1..=20).filter(|n| n % 2 == 0).skip(2).take(3).collect();\n    println!(\"{:?}\", evens);\n}",
"task": "<p>Analyse hourly order counts using only iterator chains (no explicit <code>for</code> loops): <code>let hourly = [3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4];</code>. Print the busy hours (1-based, counts ≥ 10) with <code>enumerate</code> + <code>filter</code> + <code>map</code>: <code>[4, 5, 7, 8, 9, 10]</code>; the first three counts after skipping four: <code>[14, 9, 16]</code>; the counts doubled while under 25 (<code>take_while</code>): <code>[6, 10, 16, 22]</code>; the total (<code>111</code>); and the hour with the most orders using <code>max_by_key</code> (<code>peak hour 7</code>).</p>",
"st": "fn main() {\n    let hourly = [3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4];\n\n}",
"ck": "assert(!/\\bfor\\s+\\w+\\s+in\\b/.test(code), \"Use iterator chains, not for loops.\");\nassert(/take_while/.test(code) && /max_by_key/.test(code) && /enumerate/.test(code), \"Use enumerate, take_while and max_by_key.\");\nassert(out.trim() === \"[4, 5, 7, 8, 9, 10]\\n[14, 9, 16]\\n[6, 10, 16, 22]\\n111\\npeak hour 7\", \"Check the five lines.\");",
"h": "let busy: Vec<usize> = hourly.iter().enumerate().filter(|(_, &c)| c >= 10).map(|(i, _)| i + 1).collect();",
"s": "fn main() {\n    let hourly = [3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4];\n    let busy: Vec<usize> = hourly.iter().enumerate().filter(|(_, &c)| c >= 10).map(|(i, _)| i + 1).collect();\n    println!(\"{:?}\", busy);\n    let after: Vec<i32> = hourly.iter().skip(4).take(3).copied().collect();\n    println!(\"{:?}\", after);\n    let doubled: Vec<i32> = hourly.iter().map(|c| c * 2).take_while(|&c| c < 25).collect();\n    println!(\"{:?}\", doubled);\n    println!(\"{}\", hourly.iter().sum::<i32>());\n    let peak = hourly.iter().enumerate().max_by_key(|(_, &c)| c).map(|(i, _)| i + 1).unwrap();\n    println!(\"peak hour {peak}\");\n}",
"deeper": "<p>These are the same questions as the C++ course's ranges lesson, answered with the same laziness: <code>take_while</code> stops pulling values at the first count ≥ 25 (14 × 2 = 28), so the rest of the array is never doubled.</p>\n<p>Patterns like <code>|(_, &amp;c)|</code> destructure the <code>(usize, &amp;i32)</code> tuples that <code>enumerate</code> produces over a borrowed array: the <code>&amp;c</code> part copies the i32 out of the reference.</p>",
"terms": [
[
"iterator",
"A lazy sequence produced one item at a time by next()."
],
[
"adapter",
"A method that returns a new iterator (map, filter, take...)."
],
[
"consumer",
"A method that drives an iterator to a result (collect, sum, count...)."
],
[
"lazy",
"Doing no work until a consumer asks for items."
]
],
"mistakes": [
"Building a chain and never consuming it (nothing runs; the compiler warns).",
"iter() vs into_iter() confusion (borrow vs consume).",
"collect() without telling Rust the target type."
],
"recap": [
"iter / iter_mut / into_iter.",
"map, filter, enumerate, zip, skip, take, take_while.",
"sum, count, fold, any, all, find, min_by_key.",
"collect into Vec (and more, later)."
],
"qs": [
{
"q": "What's printed?",
"w": "(1 + 3 + 5) × 10.",
"p": 1,
"c": "fn main() {\n    let v = vec![1, 2, 3, 4, 5];\n    let s: i32 = v.iter().filter(|&&x| x % 2 == 1).map(|x| x * 10).sum();\n    println!(\"{s}\");\n}",
"a": "90"
},
{
"q": "When does a map closure on an iterator actually run?",
"w": "Lazy.",
"o": [
"When a consumer such as collect or sum pulls items",
"Immediately when map is called",
"Never"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Pairs element by element.",
"p": 1,
"c": "fn main() {\n    let a = [1, 2, 3];\n    let b = [10, 20, 30];\n    let v: Vec<i32> = a.iter().zip(b.iter()).map(|(x, y)| x + y).collect();\n    println!(\"{:?}\", v);\n}",
"a": "[11, 22, 33]"
},
{
"q": "What's printed?",
"w": "3 + 6 + 9.",
"p": 1,
"c": "fn main() {\n    let n = (1..=10).fold(0, |acc, x| if x % 3 == 0 { acc + x } else { acc });\n    println!(\"{n}\");\n}",
"a": "18"
},
{
"q": "Which method yields owned values, consuming the collection?",
"w": "iter() borrows.",
"a": [
"into_iter",
".into_iter()"
]
},
{
"q": "What does find return?",
"w": "Some(item) or None.",
"o": [
"Option of the first matching item",
"A Vec of matches",
"bool"
],
"a": 0
}
],
"exOut": "[1, 3]\n8365 2\ntrue false\nSome(2)\n5575\n4\n[\"1a\", \"2b\", \"3c\"]\n[6, 8, 10]"
},
{
"t": "Collecting: maps, partitions and Results",
"m": 12,
"b": "<p><code>collect</code> builds any collection implementing <code>FromIterator</code>, chosen by the type you ask for:</p>\n<pre><code>let v: Vec&lt;i64&gt; = it.collect();\nlet s: String = chars.collect();\nlet set: BTreeSet&lt;&amp;str&gt; = names.iter().copied().collect();\nlet prices: HashMap&lt;&amp;str, i64&gt; = pairs.into_iter().collect();        // from (key, value) tuples\nlet (big, small): (Vec&lt;i64&gt;, Vec&lt;i64&gt;) = amounts.iter().partition(|&amp;&amp;c| c &gt;= 2000);\nlet parsed: Result&lt;Vec&lt;i64&gt;, _&gt; = texts.iter().map(|t| t.parse::&lt;i64&gt;()).collect();   // stops at first Err\nlet opt: Option&lt;Vec&lt;i64&gt;&gt; = ...collect();                            // None if any item is None\nlet totals = orders.iter().fold(BTreeMap::new(), |mut m, o| { *m.entry(o.store).or_insert(0) += o.cents; m });</code></pre>\n<ul><li>The turbofish <code>.collect::&lt;Vec&lt;_&gt;&gt;()</code> names the target inline.</li><li>Collecting Results is the idiomatic \"parse everything or report the first error\".</li><li>Grouping (group-by) uses fold or a loop with the entry API; the <code>itertools</code> crate adds many more helpers.</li></ul>",
"ex": "use std::collections::{BTreeMap, BTreeSet, HashMap};\n\nfn main() {\n    let pairs = vec![(\"OATS\", 349), (\"TEA\", 450)];\n    let prices: HashMap<&str, i64> = pairs.into_iter().collect();\n    println!(\"{:?}\", prices.get(\"TEA\"));\n    let initials: String = [\"ana\", \"ben\", \"cy\"].iter().filter_map(|n| n.chars().next()).collect();\n    println!(\"{initials}\");\n    let amounts = [2450, 1800, 3125, 990];\n    let (big, small): (Vec<i64>, Vec<i64>) = amounts.iter().partition(|&&c| c >= 2000);\n    println!(\"{:?} {:?}\", big, small);\n    let ok: Result<Vec<i64>, _> = [\"1\", \"2\", \"3\"].iter().map(|t| t.parse::<i64>()).collect();\n    let bad: Result<Vec<i64>, _> = [\"1\", \"x\", \"3\"].iter().map(|t| t.parse::<i64>()).collect();\n    println!(\"{:?} {}\", ok, bad.is_err());\n    let stores = [(\"east\", 349), (\"west\", 450), (\"east\", 899)];\n    let totals = stores.iter().fold(BTreeMap::new(), |mut m, (s, c)| {\n        *m.entry(*s).or_insert(0) += c;\n        m\n    });\n    println!(\"{:?}\", totals);\n    let unique: BTreeSet<char> = \"banana\".chars().collect();\n    println!(\"{:?}\", unique);\n}",
"task": "<p>Process a batch of scanned lines <code>\"SKU,qty\"</code>. First collect the parsed quantities of the clean batch into <code>Result&lt;Vec&lt;(String, u32)&gt;, String&gt;</code> (with a <code>parse_line</code> returning <code>Result&lt;(String, u32), String&gt;</code>), and print <code>Ok(3 lines)</code>; for the dirty batch print the first error <code>Err(bad qty \"x\" in \"TEA,x\")</code>. Then for the clean batch: build a <code>BTreeMap&lt;String, u32&gt;</code> of units per SKU with fold (<code>{\"OATS\": 5, \"TEA\": 1}</code>), and partition the lines into bulk (qty ≥ 3) and single-ish lines, printing the bulk count and the rest count: <code>bulk 1, rest 2</code>.</p>",
"st": "use std::collections::BTreeMap;\n\nfn main() {\n    let clean = [\"OATS,2\", \"TEA,1\", \"OATS,3\"];\n    let dirty = [\"OATS,2\", \"TEA,x\", \"RICE,y\"];\n\n}",
"ck": "assert(/Result<Vec<\\(String,\\s*u32\\)>,\\s*String>/.test(code) && /\\.collect\\(\\)/.test(code), \"Collect into Result<Vec<(String, u32)>, String>.\");\nassert(/\\.fold\\(/.test(code) && /\\.partition\\(/.test(code), \"Use fold and partition.\");\nassert(out.trim() === \"Ok(3 lines)\\nErr(bad qty \\\"x\\\" in \\\"TEA,x\\\")\\n{\\\"OATS\\\": 5, \\\"TEA\\\": 1}\\nbulk 1, rest 2\", \"Check the four lines.\");",
"h": "fn parse_line(l: &str) -> Result<(String, u32), String> { let (s, q) = l.split_once(',').ok_or(format!(\"no comma in {l:?}\"))?; let q = q.parse().map_err(|_| format!(\"bad qty {q:?} in {l:?}\"))?; Ok((s.to_string(), q)) }",
"s": "use std::collections::BTreeMap;\n\nfn parse_line(l: &str) -> Result<(String, u32), String> {\n    let (s, q) = l.split_once(',').ok_or(format!(\"no comma in {l:?}\"))?;\n    let q: u32 = q.parse().map_err(|_| format!(\"bad qty {q:?} in {l:?}\"))?;\n    Ok((s.to_string(), q))\n}\n\nfn main() {\n    let clean = [\"OATS,2\", \"TEA,1\", \"OATS,3\"];\n    let dirty = [\"OATS,2\", \"TEA,x\", \"RICE,y\"];\n    let parsed: Result<Vec<(String, u32)>, String> = clean.iter().map(|l| parse_line(l)).collect();\n    let lines = match parsed {\n        Ok(v) => {\n            println!(\"Ok({} lines)\", v.len());\n            v\n        }\n        Err(e) => {\n            println!(\"Err({e})\");\n            return;\n        }\n    };\n    let bad: Result<Vec<(String, u32)>, String> = dirty.iter().map(|l| parse_line(l)).collect();\n    if let Err(e) = bad {\n        println!(\"Err({e})\");\n    }\n    let units = lines.iter().fold(BTreeMap::new(), |mut m, (sku, q)| {\n        *m.entry(sku.clone()).or_insert(0) += q;\n        m\n    });\n    println!(\"{:?}\", units);\n    let (bulk, rest): (Vec<&(String, u32)>, Vec<&(String, u32)>) = lines.iter().partition(|(_, q)| *q >= 3);\n    println!(\"bulk {}, rest {}\", bulk.len(), rest.len());\n}",
"deeper": "<p>The dirty batch stops at \"TEA,x\": collecting into a Result short-circuits, so \"RICE,y\" is never parsed. If you need every error, collect into <code>Vec&lt;Result&lt;..&gt;&gt;</code> and partition into oks and errs instead.</p>\n<p>A BTreeMap printed with <code>{:?}</code> shows its keys sorted, which makes it ideal for test expectations; a HashMap's Debug output would change from run to run.</p>",
"terms": [
[
"FromIterator",
"The trait collect uses to build a collection."
],
[
"turbofish",
"::<T> syntax naming a generic type inline, as in collect::<Vec<_>>()."
],
[
"partition",
"Splits an iterator into two collections by a predicate."
],
[
"fold",
"Accumulates a result by applying a function to each item."
]
],
"mistakes": [
"collect() with no type annotation.",
"Collecting Results when you need all the errors.",
"Collecting into a Vec only to iterate it again (chain instead)."
],
"recap": [
"collect into Vec, String, sets, maps.",
"Result<Vec<T>, E> stops at the first error.",
"partition for two-way splits.",
"fold for group-by."
],
"qs": [
{
"q": "What's printed?",
"w": "Reversed chars into a String.",
"p": 1,
"c": "fn main() {\n    let s: String = vec!['r', 'u', 's', 't'].into_iter().rev().collect();\n    println!(\"{s}\");\n}",
"a": "tsur"
},
{
"q": "What does collecting Iterator<Item = Result<T, E>> into Result<Vec<T>, E> do on an error?",
"w": "Short-circuit.",
"o": [
"Stops and returns the first Err",
"Skips the errors",
"Panics"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2,4,6 and 1,3,5,7.",
"p": 1,
"c": "fn main() {\n    let (even, odd): (Vec<i32>, Vec<i32>) = (1..=7).partition(|n| n % 2 == 0);\n    println!(\"{} {}\", even.len(), odd.len());\n}",
"a": "3 4"
},
{
"q": "What's the ::<> syntax in collect::<Vec<_>>() called?",
"w": "Names the type inline.",
"a": "turbofish"
},
{
"q": "What's printed?",
"w": "Tuples become entries.",
"p": 1,
"c": "use std::collections::HashMap;\n\nfn main() {\n    let m: HashMap<i32, i32> = (1..=3).map(|n| (n, n * n)).collect();\n    println!(\"{}\", m[&3]);\n}",
"a": "9"
},
{
"q": "Which collection's Debug output is the same every run?",
"w": "Sorted order.",
"o": [
"BTreeMap",
"HashMap",
"HashSet"
],
"a": 0
}
],
"exOut": "Some(450)\nabc\n[2450, 3125] [1800, 990]\nOk([1, 2, 3]) true\n{\"east\": 1248, \"west\": 450}\n{'a', 'b', 'n'}"
},
{
"t": "Implementing Iterator",
"m": 12,
"b": "<p>Any type can be an iterator by implementing <code>Iterator</code>, which needs one method:</p>\n<pre><code>struct Countdown { n: u32 }\n\nimpl Iterator for Countdown {\n    type Item = u32;                         // associated type\n    fn next(&amp;mut self) -&gt; Option&lt;u32&gt; {\n        if self.n == 0 { return None; }\n        self.n -= 1;\n        Some(self.n + 1)\n    }\n}\n\nfor x in Countdown { n: 3 } { }               // 3, 2, 1\nCountdown { n: 5 }.filter(|x| x % 2 == 1).sum::&lt;u32&gt;()   // every adapter for free</code></pre>\n<ul><li>Implementing <code>next</code> gives your type all of the 70-plus iterator methods (map, filter, zip, sum…).</li><li>Iterators can be infinite; consumers like <code>take</code> bound them.</li><li><code>std::iter::from_fn(|| ...)</code> and <code>std::iter::successors(first, |x| ...)</code> build iterators from closures without a new type.</li><li>To make your collection usable in <code>for</code> loops, implement <code>IntoIterator</code> for it (or for <code>&amp;MyCollection</code>).</li><li>Iterators are a great fit for paginated APIs and generated sequences: they produce values only when asked.</li></ul>",
"ex": "struct Countdown {\n    n: u32,\n}\n\nimpl Iterator for Countdown {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        if self.n == 0 {\n            return None;\n        }\n        self.n -= 1;\n        Some(self.n + 1)\n    }\n}\n\nstruct Fib {\n    a: u64,\n    b: u64,\n}\n\nimpl Iterator for Fib {\n    type Item = u64;\n    fn next(&mut self) -> Option<u64> {\n        let r = self.a;\n        self.a = self.b;\n        self.b += r;\n        Some(r)\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Countdown { n: 3 }.collect();\n    println!(\"{:?}\", v);\n    println!(\"{}\", Countdown { n: 5 }.filter(|x| x % 2 == 1).sum::<u32>());\n    let f: Vec<u64> = Fib { a: 0, b: 1 }.take(10).collect();\n    println!(\"{:?}\", f);\n    let doubling: Vec<u32> = std::iter::successors(Some(1u32), |x| if *x < 100 { Some(x * 2) } else { None }).collect();\n    println!(\"{:?}\", doubling);\n    let mut n = 0;\n    let squares: Vec<i32> = std::iter::from_fn(|| {\n        n += 1;\n        if n <= 4 { Some(n * n) } else { None }\n    })\n    .collect();\n    println!(\"{:?}\", squares);\n}",
"task": "<p>Simulate a paginated orders API. Write <code>struct Pages { data: Vec&lt;i64&gt;, page_size: usize, page: usize, fetches: usize }</code> and implement <code>Iterator</code> with <code>Item = Vec&lt;i64&gt;</code>, returning each page (a slice of data converted with <code>to_vec()</code>) and counting fetches. Then: using <code>pages.flatten()</code>-style chaining (<code>flat_map</code> or <code>flatten</code>), find the first order over 2000 with its 1-based position (<code>first big order #5: 2450</code>) and report how many pages were fetched (<code>pages fetched: 2</code>, using <code>by_ref()</code> so you can read the counter afterwards); then on a fresh Pages total everything (<code>total 12955 over 8 orders</code>, <code>pages fetched: 3</code>).</p>",
"st": "struct Pages {\n    data: Vec<i64>,\n    page_size: usize,\n    page: usize,\n    fetches: usize,\n}\n\nfn main() {\n    let data = vec![450, 1299, 875, 1600, 2450, 990, 3100, 2191];\n\n}",
"ck": "assert(/impl\\s+Iterator\\s+for\\s+Pages/.test(code) && /type\\s+Item\\s*=\\s*Vec<i64>/.test(code), \"Implement Iterator for Pages with Item = Vec<i64>.\");\nassert(/by_ref\\(\\)/.test(code) && /flatten\\(\\)|flat_map\\(/.test(code), \"Use by_ref() and flatten (or flat_map).\");\nassert(out.trim() === \"first big order #5: 2450\\npages fetched: 2\\ntotal 12955 over 8 orders\\npages fetched: 3\", \"Check the four lines.\");",
"h": "fn next(&mut self) -> Option<Vec<i64>> { let start = self.page * self.page_size; if start >= self.data.len() { return None; } self.fetches += 1; ... }",
"s": "struct Pages {\n    data: Vec<i64>,\n    page_size: usize,\n    page: usize,\n    fetches: usize,\n}\n\nimpl Pages {\n    fn new(data: Vec<i64>, page_size: usize) -> Self {\n        Pages { data, page_size, page: 0, fetches: 0 }\n    }\n}\n\nimpl Iterator for Pages {\n    type Item = Vec<i64>;\n    fn next(&mut self) -> Option<Vec<i64>> {\n        let start = self.page * self.page_size;\n        if start >= self.data.len() {\n            return None;\n        }\n        self.fetches += 1;\n        let end = (start + self.page_size).min(self.data.len());\n        self.page += 1;\n        Some(self.data[start..end].to_vec())\n    }\n}\n\nfn main() {\n    let data = vec![450, 1299, 875, 1600, 2450, 990, 3100, 2191];\n    let mut pages = Pages::new(data.clone(), 3);\n    let first = pages.by_ref().flatten().enumerate().find(|(_, c)| *c > 2000);\n    if let Some((i, c)) = first {\n        println!(\"first big order #{}: {c}\", i + 1);\n    }\n    println!(\"pages fetched: {}\", pages.fetches);\n    let mut all = Pages::new(data, 3);\n    let (count, total) = all.by_ref().flatten().fold((0, 0), |(n, t), c| (n + 1, t + c));\n    println!(\"total {total} over {count} orders\");\n    println!(\"pages fetched: {}\", all.fetches);\n}",
"deeper": "<p>The search stops inside page 2, so page 3 is never requested: with a real API, one network call saved. This is the same lazy-pagination idea as the Go course's range-over-func iterators, built here with the Iterator trait.</p>\n<p><code>by_ref()</code> lets an adapter chain borrow the iterator instead of consuming it, so you can still read <code>pages.fetches</code> afterwards. Without it, <code>flatten()</code> would take ownership of <code>pages</code>.</p>",
"terms": [
[
"Iterator trait",
"The trait with next() that all iterators implement."
],
[
"associated type",
"A type named inside a trait, like Item."
],
[
"by_ref",
"Borrows an iterator so adapters don't consume it."
],
[
"flatten",
"Turns an iterator of iterables into one flat iterator."
]
],
"mistakes": [
"Forgetting to advance state in next (infinite repetition).",
"Consuming an iterator you still need (use by_ref).",
"Infinite iterators without take or a stopping condition."
],
"recap": [
"impl Iterator { type Item; fn next(&mut self) }.",
"All adapters come free.",
"from_fn and successors for quick iterators.",
"Laziness saves work."
],
"qs": [
{
"q": "What's printed?",
"w": "Adapters for free.",
"p": 1,
"c": "struct Up {\n    n: u32,\n}\n\nimpl Iterator for Up {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        self.n += 1;\n        if self.n <= 3 { Some(self.n) } else { None }\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Up { n: 0 }.map(|x| x * 10).collect();\n    println!(\"{:?}\", v);\n}",
"a": "[10, 20, 30]"
},
{
"q": "Which single method must you implement for Iterator?",
"w": "next(&mut self) -> Option<Item>.",
"a": [
"next",
"fn next"
]
},
{
"q": "What's printed?",
"w": "Each from the previous.",
"p": 1,
"c": "fn main() {\n    let v: Vec<u32> = std::iter::successors(Some(1u32), |x| Some(x * 3)).take(4).collect();\n    println!(\"{:?}\", v);\n}",
"a": "[1, 3, 9, 27]"
},
{
"q": "Why use by_ref() before an adapter chain?",
"w": "Doesn't consume.",
"o": [
"So the chain borrows the iterator, which stays usable afterwards",
"To make it faster",
"To reverse it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Empty inner vectors vanish.",
"p": 1,
"c": "fn main() {\n    let nested = vec![vec![1, 2], vec![], vec![3]];\n    let flat: Vec<i32> = nested.into_iter().flatten().collect();\n    println!(\"{:?}\", flat);\n}",
"a": "[1, 2, 3]"
},
{
"q": "What is Item in impl Iterator for Countdown { type Item = u32; ... }?",
"w": "Each impl picks one.",
"o": [
"An associated type naming what the iterator yields",
"A generic parameter",
"A field"
],
"a": 0
}
],
"exOut": "[3, 2, 1]\n9\n[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n[1, 2, 4, 8, 16, 32, 64, 128]\n[1, 4, 9, 16]"
},
{
"t": "Lifetimes",
"m": 14,
"b": "<p>Every reference has a <strong>lifetime</strong>: the span during which it's valid. Usually the compiler infers them. You annotate when a function returns a reference and the compiler can't tell which input it borrows from:</p>\n<pre><code>fn longest&lt;'a&gt;(a: &amp;'a str, b: &amp;'a str) -&gt; &amp;'a str {    // result lives as long as both inputs\n    if a.len() &gt;= b.len() { a } else { b }\n}\n\nstruct Receipt&lt;'a&gt; {                // a struct holding a reference\n    customer: &amp;'a str,               // can't outlive the string it borrows\n    lines: Vec&lt;&amp;'a str&gt;,\n}</code></pre>\n<ul><li>Annotations don't change how long anything lives; they describe relationships so the compiler can check them.</li><li><strong>Elision rules</strong> cover most cases: with one reference input, the output borrows from it; methods with <code>&amp;self</code> return references tied to self.</li><li><code>'static</code> means \"valid for the whole program\": string literals are <code>&amp;'static str</code>.</li><li>When lifetimes get complicated, owning the data (String instead of &amp;str, clone) is often the simpler design. Structs that borrow are great for zero-copy parsing; structs that own are easier to pass around.</li></ul>",
"ex": "fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn first_word(s: &str) -> &str {\n    s.split_whitespace().next().unwrap_or(\"\")\n}\n\nstruct Receipt<'a> {\n    customer: &'a str,\n    lines: Vec<&'a str>,\n}\n\nimpl<'a> Receipt<'a> {\n    fn parse(text: &'a str) -> Receipt<'a> {\n        let mut it = text.lines();\n        let customer = it.next().unwrap_or(\"\");\n        Receipt { customer, lines: it.collect() }\n    }\n    fn longest_line(&self) -> &'a str {\n        self.lines.iter().copied().max_by_key(|l| l.len()).unwrap_or(\"\")\n    }\n}\n\nfn main() {\n    println!(\"{}\", longest(\"tea\", \"coffee\"));\n    println!(\"{}\", first_word(\"oat milk\"));\n    let text = String::from(\"Nigel\\noats x2\\nrice x1\\ngreen tea x3\");\n    let r = Receipt::parse(&text);\n    println!(\"{} {} {:?}\", r.customer, r.lines.len(), r.longest_line());\n    let greeting: &'static str = \"welcome\";\n    println!(\"{greeting}\");\n}",
"task": "<p>Write a zero-copy log parser. <code>struct Entry&lt;'a&gt; { level: &amp;'a str, message: &amp;'a str }</code> borrows from the log text. Write <code>fn parse_log&lt;'a&gt;(text: &amp;'a str) -> Vec&lt;Entry&lt;'a&gt;&gt;</code> splitting each line <code>\"LEVEL: message\"</code> with <code>split_once(\": \")</code> (skip lines without it), and <code>fn loudest&lt;'a&gt;(entries: &amp;[Entry&lt;'a&gt;]) -> Option&lt;&amp;'a str&gt;</code> returning the longest ERROR message. Print the number of entries (<code>4</code>), the levels joined by commas (<code>INFO,ERROR,WARN,ERROR</code>), and the loudest error (<code>Some(\"payment gateway timeout after 30s\")</code>).</p>",
"st": "fn main() {\n    let log = String::from(\"INFO: shift started\\nERROR: printer jam\\nnot a log line\\nWARN: low stock OATS\\nERROR: payment gateway timeout after 30s\");\n\n}",
"ck": "assert(/struct\\s+Entry<'a>/.test(code) && /&'a\\s+str/.test(code), \"Define Entry<'a> with &'a str fields.\");\nassert(/fn\\s+parse_log<'a>\\s*\\(\\s*text\\s*:\\s*&'a\\s+str\\s*\\)\\s*->\\s*Vec<Entry<'a>>/.test(code), \"Write parse_log<'a>(text: &'a str) -> Vec<Entry<'a>>.\");\nassert(/fn\\s+loudest<'a>/.test(code), \"Write loudest<'a>.\");\nassert(out.trim() === \"4\\nINFO,ERROR,WARN,ERROR\\nSome(\\\"payment gateway timeout after 30s\\\")\", \"Check the three lines.\");",
"h": "text.lines().filter_map(|l| l.split_once(\": \")).map(|(level, message)| Entry { level, message }).collect()",
"s": "struct Entry<'a> {\n    level: &'a str,\n    message: &'a str,\n}\n\nfn parse_log<'a>(text: &'a str) -> Vec<Entry<'a>> {\n    text.lines()\n        .filter_map(|l| l.split_once(\": \"))\n        .map(|(level, message)| Entry { level, message })\n        .collect()\n}\n\nfn loudest<'a>(entries: &[Entry<'a>]) -> Option<&'a str> {\n    entries\n        .iter()\n        .filter(|e| e.level == \"ERROR\")\n        .map(|e| e.message)\n        .max_by_key(|m| m.len())\n}\n\nfn main() {\n    let log = String::from(\"INFO: shift started\\nERROR: printer jam\\nnot a log line\\nWARN: low stock OATS\\nERROR: payment gateway timeout after 30s\");\n    let entries = parse_log(&log);\n    println!(\"{}\", entries.len());\n    let levels: Vec<&str> = entries.iter().map(|e| e.level).collect();\n    println!(\"{}\", levels.join(\",\"));\n    println!(\"{:?}\", loudest(&entries));\n}",
"deeper": "<p>Not a single byte of the log is copied: every Entry points into the original String. The lifetime <code>'a</code> lets the compiler prove the entries are never used after <code>log</code> is dropped. In C, a parser like this is fast but easy to misuse; in Rust the misuse doesn't compile.</p>\n<p>loudest returns <code>&amp;'a str</code>, tied to the log text, not to the <code>entries</code> slice. That precision means you could drop the Vec of entries and keep using the returned message.</p>",
"terms": [
[
"lifetime",
"The span during which a reference is valid."
],
[
"lifetime parameter",
"A name like 'a describing how references relate."
],
[
"elision",
"Rules that let the compiler infer lifetimes in common cases."
],
[
"'static",
"A lifetime lasting the entire program."
],
[
"zero-copy",
"Working with borrowed views of input instead of copies."
]
],
"mistakes": [
"Adding 'static to silence errors (rarely what you mean).",
"Returning references to locals (no annotation can fix that).",
"Fighting lifetimes where owning the data is simpler."
],
"recap": [
"fn f<'a>(x: &'a T) -> &'a U.",
"Structs with references need lifetime parameters.",
"Elision covers most functions.",
"Annotations describe, they don't extend."
],
"qs": [
{
"q": "What does the 'a in fn longest<'a>(a: &'a str, b: &'a str) -> &'a str promise?",
"w": "A relationship, checked by the compiler.",
"o": [
"The result is valid as long as both inputs are",
"The result lives forever",
"The inputs are copied"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Same lifetime for both.",
"p": 1,
"c": "fn pick<'a>(a: &'a str, b: &'a str, first: bool) -> &'a str {\n    if first { a } else { b }\n}\n\nfn main() {\n    println!(\"{}{}\", pick(\"x\", \"y\", true), pick(\"x\", \"y\", false));\n}",
"a": "xy"
},
{
"q": "What lifetime do string literals have?",
"w": "Baked into the binary.",
"a": [
"'static",
"static"
]
},
{
"q": "Why doesn't fn make() -> &str { let s = String::from(\"hi\"); &s } compile, even with annotations?",
"w": "Return String instead.",
"o": [
"s is dropped when make returns, so no lifetime can make the reference valid",
"&str can't be returned",
"It needs 'static"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The struct borrows from full.",
"p": 1,
"c": "struct Name<'a> {\n    first: &'a str,\n}\n\nfn main() {\n    let full = String::from(\"Nigel Romero\");\n    let n = Name { first: full.split(' ').next().unwrap() };\n    println!(\"{} {}\", n.first, n.first.len());\n}",
"a": "Nigel 5"
},
{
"q": "When is owning data (String) often better than borrowing (&'a str) in a struct?",
"w": "Simpler lifetimes.",
"o": [
"When the struct needs to be stored or passed around independently of its source",
"Never",
"Always"
],
"a": 0
}
],
"exOut": "coffee\noat\nNigel 3 \"green tea x3\"\nwelcome"
},
{
"t": "Storing closures: Box<dyn Fn>",
"m": 12,
"b": "<p>Each closure has its own type, so to keep several in a collection or a struct field you use trait objects:</p>\n<pre><code>struct Checkout {\n    rules: Vec&lt;Box&lt;dyn Fn(i64) -&gt; i64&gt;&gt;,                   // pricing pipeline\n    listeners: Vec&lt;Box&lt;dyn FnMut(&amp;str)&gt;&gt;,                  // event handlers with state\n}\n\nlet mut c = Checkout { rules: vec![], listeners: vec![] };\nc.rules.push(Box::new(|x| x - x / 10));\nc.rules.push(Box::new(move |x| (x - flat).max(0)));</code></pre>\n<ul><li><code>Box&lt;dyn Fn(...)&gt;</code> owns a closure of any concrete type with that signature.</li><li>Use <code>dyn FnMut</code> for stateful callbacks (call them through <code>&amp;mut</code>); add <code>+ Send</code> when they'll be called from other threads (Level 6).</li><li>Function pointers (<code>fn(i64) -&gt; i64</code>, lowercase) also fit, but can't capture variables.</li><li>This is how event systems, middleware stacks and strategy patterns are built in Rust.</li></ul>",
"ex": "struct Checkout {\n    rules: Vec<Box<dyn Fn(i64) -> i64>>,\n    listeners: Vec<Box<dyn FnMut(i64)>>,\n}\n\nimpl Checkout {\n    fn price(&mut self, cents: i64) -> i64 {\n        let total = self.rules.iter().fold(cents, |c, r| r(c));\n        for l in self.listeners.iter_mut() {\n            l(total);\n        }\n        total\n    }\n}\n\nfn double(x: i64) -> i64 {\n    x * 2\n}\n\nfn main() {\n    let flat = 500;\n    let mut c = Checkout { rules: Vec::new(), listeners: Vec::new() };\n    c.rules.push(Box::new(|x| x - x / 10));\n    c.rules.push(Box::new(move |x| (x - flat).max(0)));\n    let mut count = 0;\n    c.listeners.push(Box::new(|t| println!(\"charged {t}\")));\n    c.listeners.push(Box::new(move |_| {\n        count += 1;\n        println!(\"sale #{count}\");\n    }));\n    c.price(5000);\n    c.price(1000);\n    let f: fn(i64) -> i64 = double;\n    println!(\"{}\", f(21));\n}",
"task": "<p>Build an event hub. <code>struct Hub { subscribers: Vec&lt;Box&lt;dyn FnMut(&amp;Order)&gt;&gt; }</code> with <code>fn subscribe(&amp;mut self, f: impl FnMut(&amp;Order) + 'static)</code> and <code>fn publish(&amp;mut self, o: &amp;Order)</code>. The fee strategy is a field of each Order: <code>fee: Box&lt;dyn Fn(u32) -&gt; i64&gt;</code> (flat 499, or by distance 299 + 60 per km). Subscribers: one prints <code>order 101: fee 779</code>; one counts orders and one totals fees, both sharing state through <code>std::rc::Rc&lt;std::cell::Cell&lt;i64&gt;&gt;</code> so main can read them after publishing. Publish orders 101 (8 km, by distance), 102 (3 km, by distance), 103 (12 km, flat), then print <code>3 orders, fees 1757</code>.</p>",
"st": "use std::cell::Cell;\nuse std::rc::Rc;\n\nstruct Order {\n    id: u32,\n    km: u32,\n    fee: Box<dyn Fn(u32) -> i64>,\n}\n\nfn main() {\n\n}",
"ck": "assert(/Vec<Box<dyn\\s+FnMut\\(&Order\\)>>/.test(code), \"Store subscribers as Vec<Box<dyn FnMut(&Order)>>.\");\nassert(/Rc<Cell<i64>>|Rc::new\\(Cell::new/.test(code), \"Share counters with Rc<Cell<i64>>.\");\nassert(out.trim() === \"order 101: fee 779\\norder 102: fee 479\\norder 103: fee 499\\n3 orders, fees 1757\", \"Check the output.\");",
"h": "let count = Rc::new(Cell::new(0)); let c2 = Rc::clone(&count); hub.subscribe(move |_| c2.set(c2.get() + 1));",
"s": "use std::cell::Cell;\nuse std::rc::Rc;\n\nstruct Order {\n    id: u32,\n    km: u32,\n    fee: Box<dyn Fn(u32) -> i64>,\n}\n\nstruct Hub {\n    subscribers: Vec<Box<dyn FnMut(&Order)>>,\n}\n\nimpl Hub {\n    fn subscribe(&mut self, f: impl FnMut(&Order) + 'static) {\n        self.subscribers.push(Box::new(f));\n    }\n    fn publish(&mut self, o: &Order) {\n        for s in self.subscribers.iter_mut() {\n            s(o);\n        }\n    }\n}\n\nfn by_distance() -> Box<dyn Fn(u32) -> i64> {\n    Box::new(|km| 299 + 60 * km as i64)\n}\n\nfn flat() -> Box<dyn Fn(u32) -> i64> {\n    Box::new(|_| 499)\n}\n\nfn main() {\n    let mut hub = Hub { subscribers: Vec::new() };\n    let count = Rc::new(Cell::new(0i64));\n    let fees = Rc::new(Cell::new(0i64));\n    hub.subscribe(|o| println!(\"order {}: fee {}\", o.id, (o.fee)(o.km)));\n    let c = Rc::clone(&count);\n    hub.subscribe(move |_| c.set(c.get() + 1));\n    let f = Rc::clone(&fees);\n    hub.subscribe(move |o| f.set(f.get() + (o.fee)(o.km)));\n    let orders = [\n        Order { id: 101, km: 8, fee: by_distance() },\n        Order { id: 102, km: 3, fee: by_distance() },\n        Order { id: 103, km: 12, fee: flat() },\n    ];\n    for o in &orders {\n        hub.publish(o);\n    }\n    println!(\"{} orders, fees {}\", count.get(), fees.get());\n}",
"deeper": "<p>Subscribers are stored in the Hub, so they must own everything they capture (<code>'static</code>): they can't borrow main's local variables. <code>Rc&lt;Cell&lt;i64&gt;&gt;</code> gives shared ownership (Rc) of a value that can be changed through a shared reference (Cell), the topic of the next level. Same totals as the Go course's observer exercise: 779 + 479 + 499 = 1757.</p>\n<p><code>(o.fee)(o.km)</code> needs parentheses around the field: <code>o.fee(o.km)</code> would look for a method named fee.</p>",
"terms": [
[
"Box<dyn Fn>",
"An owned, type-erased closure."
],
[
"fn pointer",
"A plain function pointer type (fn(i64) -> i64); can't capture."
],
[
"observer pattern",
"Subscribers notified when events occur."
],
[
"'static bound",
"Requires captured data to be owned (no borrowed locals)."
]
],
"mistakes": [
"Trying to store closures that borrow locals in a long-lived struct.",
"Calling a closure field with o.fee(x) instead of (o.fee)(x).",
"Fn where the callback needs to keep state (use FnMut)."
],
"recap": [
"Vec<Box<dyn Fn(..)>> for strategies.",
"Box<dyn FnMut(..)> for stateful callbacks.",
"'static captures for stored closures.",
"Rc<Cell<T>> to share simple state."
],
"qs": [
{
"q": "What's printed?",
"w": "(2 + 1) × 10.",
"p": 1,
"c": "fn main() {\n    let ops: Vec<Box<dyn Fn(i32) -> i32>> = vec![Box::new(|x| x + 1), Box::new(|x| x * 10)];\n    let r = ops.iter().fold(2, |acc, f| f(acc));\n    println!(\"{r}\");\n}",
"a": "30"
},
{
"q": "How do you call a closure stored in a struct field named fee?",
"w": "Parentheses select the field.",
"o": [
"(self.fee)(arg)",
"self.fee(arg)",
"self.fee.call(arg)"
],
"a": 0
},
{
"q": "What's the difference between fn(i32) -> i32 and Box<dyn Fn(i32) -> i32>?",
"w": "Captures need a closure type.",
"o": [
"fn is a plain function pointer that can't capture; Box<dyn Fn> holds any closure",
"They're identical",
"Box<dyn Fn> can't be called"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The FnMut borrow ends with the block.",
"p": 1,
"c": "fn main() {\n    let mut log: Vec<String> = Vec::new();\n    {\n        let mut record = |m: &str| log.push(m.to_string());\n        record(\"a\");\n        record(\"b\");\n    }\n    println!(\"{}\", log.join(\"+\"));\n}",
"a": "a+b"
},
{
"q": "Why must closures stored in a long-lived Vec typically be 'static?",
"w": "Own their captures.",
"o": [
"They might outlive any local variables they'd otherwise borrow",
"Closures always need 'static",
"To make them thread-safe"
],
"a": 0
},
{
"q": "Which closure trait fits a callback that increments its own counter?",
"w": "Mutates captured state.",
"a": "FnMut"
}
],
"exOut": "charged 4000\nsale #1\ncharged 400\nsale #2\n42"
},
{
"t": "Level project: a sales-analytics pipeline",
"m": 40,
"project": true,
"b": "<p>Rebuild the C++ course's analytics pipeline in Rust with iterators and closures, and compare. Requirements:</p>\n<ul><li><code>struct Sale { receipt: u32, category: &amp;'static str, item: &amp;'static str, qty: i64, unit_cents: i64 }</code> with <code>fn total(&amp;self) -&gt; i64</code>.</li><li>A generic <code>fn group_sum&lt;'a, K: Ord, I&gt;(items: I, key: impl Fn(&amp;Sale) -&gt; K, value: impl Fn(&amp;Sale) -&gt; i64) -&gt; BTreeMap&lt;K, i64&gt; where I: IntoIterator&lt;Item = &amp;'a Sale&gt;</code>.</li><li>Filter out refunds (qty ≤ 0) lazily with an iterator, reused for each report via a closure that rebuilds it.</li><li>Reports: revenue by category; units by item, top 3 (sort descending by units); average receipt value (rounded half up); categories over $20.</li></ul>\n<p>The demo must print exactly what the C++ version printed:</p>\n<pre><code>bakery $17.97\ndairy $19.41\nproduce $15.30\ntop items: apples 8, yogurt 6, milk 3\naverage receipt $8.78\nover $20: none</code></pre>",
"ex": "use std::collections::BTreeMap;\n\nfn main() {\n    let words = [\"oats\", \"rice\", \"oats\"];\n    let counts = words.iter().fold(BTreeMap::new(), |mut m, w| {\n        *m.entry(*w).or_insert(0) += 1;\n        m\n    });\n    println!(\"{:?}\", counts);\n}",
"task": "<p>Implement the pipeline for the sales in the starter.</p>",
"st": "use std::collections::BTreeMap;\n\nstruct Sale {\n    receipt: u32,\n    category: &'static str,\n    item: &'static str,\n    qty: i64,\n    unit_cents: i64,\n}\n\nfn main() {\n    let sales = vec![\n        Sale { receipt: 1, category: \"produce\", item: \"apples\", qty: 3, unit_cents: 129 },\n        Sale { receipt: 1, category: \"dairy\", item: \"milk\", qty: 1, unit_cents: 389 },\n        Sale { receipt: 2, category: \"bakery\", item: \"bagels\", qty: 2, unit_cents: 599 },\n        Sale { receipt: 3, category: \"produce\", item: \"kale\", qty: 2, unit_cents: 249 },\n        Sale { receipt: 4, category: \"dairy\", item: \"yogurt\", qty: -1, unit_cents: 129 },\n        Sale { receipt: 5, category: \"dairy\", item: \"yogurt\", qty: 6, unit_cents: 129 },\n        Sale { receipt: 6, category: \"bakery\", item: \"bread\", qty: 1, unit_cents: 599 },\n        Sale { receipt: 6, category: \"produce\", item: \"apples\", qty: 5, unit_cents: 129 },\n        Sale { receipt: 7, category: \"dairy\", item: \"milk\", qty: 2, unit_cents: 389 },\n    ];\n\n}",
"ck": "assert(/fn\\s+group_sum\\s*</.test(code) && /IntoIterator/.test(code), \"Write the generic group_sum over IntoIterator.\");\nassert(/\\.filter\\(/.test(code), \"Filter refunds with an iterator.\");\nassert(out.trim() === \"bakery $17.97\\ndairy $19.41\\nproduce $15.30\\ntop items: apples 8, yogurt 6, milk 3\\naverage receipt $8.78\\nover $20: none\", \"Check the report line by line.\");",
"h": "let valid = || sales.iter().filter(|s| s.qty > 0); let by_cat = group_sum(valid(), |s| s.category, |s| s.total());",
"s": "use std::collections::BTreeMap;\n\nstruct Sale {\n    receipt: u32,\n    category: &'static str,\n    item: &'static str,\n    qty: i64,\n    unit_cents: i64,\n}\n\nimpl Sale {\n    fn total(&self) -> i64 {\n        self.qty * self.unit_cents\n    }\n}\n\nfn group_sum<'a, K: Ord, I>(items: I, key: impl Fn(&Sale) -> K, value: impl Fn(&Sale) -> i64) -> BTreeMap<K, i64>\nwhere\n    I: IntoIterator<Item = &'a Sale>,\n{\n    items.into_iter().fold(BTreeMap::new(), |mut m, s| {\n        *m.entry(key(s)).or_insert(0) += value(s);\n        m\n    })\n}\n\nfn money(c: i64) -> String {\n    format!(\"${}.{:02}\", c / 100, c % 100)\n}\n\nfn main() {\n    let sales = vec![\n        Sale { receipt: 1, category: \"produce\", item: \"apples\", qty: 3, unit_cents: 129 },\n        Sale { receipt: 1, category: \"dairy\", item: \"milk\", qty: 1, unit_cents: 389 },\n        Sale { receipt: 2, category: \"bakery\", item: \"bagels\", qty: 2, unit_cents: 599 },\n        Sale { receipt: 3, category: \"produce\", item: \"kale\", qty: 2, unit_cents: 249 },\n        Sale { receipt: 4, category: \"dairy\", item: \"yogurt\", qty: -1, unit_cents: 129 },\n        Sale { receipt: 5, category: \"dairy\", item: \"yogurt\", qty: 6, unit_cents: 129 },\n        Sale { receipt: 6, category: \"bakery\", item: \"bread\", qty: 1, unit_cents: 599 },\n        Sale { receipt: 6, category: \"produce\", item: \"apples\", qty: 5, unit_cents: 129 },\n        Sale { receipt: 7, category: \"dairy\", item: \"milk\", qty: 2, unit_cents: 389 },\n    ];\n    let valid = || sales.iter().filter(|s| s.qty > 0);\n\n    let by_cat = group_sum(valid(), |s| s.category, |s| s.total());\n    for (cat, cents) in &by_cat {\n        println!(\"{cat} {}\", money(*cents));\n    }\n\n    let units = group_sum(valid(), |s| s.item, |s| s.qty);\n    let mut ranked: Vec<(&str, i64)> = units.into_iter().collect();\n    ranked.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(b.0)));\n    let top: Vec<String> = ranked.iter().take(3).map(|(i, u)| format!(\"{i} {u}\")).collect();\n    println!(\"top items: {}\", top.join(\", \"));\n\n    let receipts = group_sum(valid(), |s| s.receipt, |s| s.total());\n    let n = receipts.len() as i64;\n    let sum: i64 = receipts.values().sum();\n    println!(\"average receipt {}\", money((sum + n / 2) / n));\n\n    let over: Vec<&str> = by_cat.iter().filter(|(_, &c)| c > 2000).map(|(k, _)| *k).collect();\n    println!(\"over $20: {}\", if over.is_empty() { \"none\".to_string() } else { over.join(\" \") });\n\n    let _ = sales.iter().map(|s| s.unit_cents).sum::<i64>();\n}",
"deeper": "<p><code>let valid = || sales.iter().filter(...)</code> is a closure that returns a fresh lazy iterator each time it's called, the equivalent of the C++ version's reusable filter view. Nothing is copied: every report walks the original Vec.</p>\n<p>The generic group_sum is fully static: each call is monomorphised with its own key and value closures inlined, so the abstraction costs nothing at run time. Same numbers as C++: the report is the specification, two languages are two independent implementations.</p>",
"terms": [
[
"pipeline",
"A sequence of transformations applied to data."
],
[
"group-by",
"Aggregating values by a key."
],
[
"monomorphisation",
"Specialised code generated per generic instantiation."
]
],
"mistakes": [
"Including refunds in revenue.",
"Collecting the filtered data into a Vec when a lazy iterator would do.",
"Sorting without a tie-breaker."
],
"recap": [
"Closures as key and value selectors.",
"Generic group_sum over any iterator.",
"Lazy filtering reused per report.",
"BTreeMap and explicit sorts for determinism."
],
"mac": "<p>On your Mac, generate a million sales with <code>(0..1_000_000).map(|i| ...)</code>, run the pipeline in a <code>cargo run --release</code> build, and time it with <code>std::time::Instant::now()</code> and <code>.elapsed()</code>.</p>",
"qs": [
{
"q": "What's the apples revenue in cents (3 × 129 + 5 × 129)?",
"w": "8 × 129.",
"a": "1032"
},
{
"q": "Why is valid a closure rather than an iterator stored in a variable?",
"w": "Iterators are consumed.",
"o": [
"Each report needs a fresh iterator; the closure rebuilds one cheaply",
"Iterators can't be stored",
"Closures are faster than iterators"
],
"a": 0
},
{
"q": "What's the average of the six receipt totals 776, 1198, 498, 774, 1244 and 778, rounded half up?",
"w": "5268 / 6.",
"a": "878"
},
{
"q": "Which bound lets group_sum accept a Vec, a slice iterator or a filter?",
"w": "Any iterable of &Sale.",
"o": [
"I: IntoIterator<Item = &'a Sale>",
"I: Vec<Sale>",
"I: Clone"
],
"a": 0
},
{
"q": "Why does the report match the C++ version exactly?",
"w": "Two independent implementations.",
"o": [
"Both implement the same rules with integer cents and the same rounding",
"Rust calls the C++ code",
"The output is hard-coded"
],
"a": 0
},
{
"q": "Which key type requirement lets group_sum use a BTreeMap?",
"w": "Sorted keys.",
"o": [
"K: Ord",
"K: Hash",
"K: Display"
],
"a": 0
}
],
"exOut": "{\"oats\": 2, \"rice\": 1}"
}
],
"predict": [
{
"c": "fn main() {\n    let v = [1, 2, 3, 4];\n    let r: Vec<i32> = v.iter().rev().skip(1).map(|x| x * 2).collect();\n    println!(\"{:?}\", r);\n}",
"o": [
"[6, 4, 2]",
"[8, 6, 4]"
],
"a": "[6, 4, 2]",
"why": "4 is skipped after reversing."
},
{
"c": "fn main() {\n    let mut n = 0;\n    let mut inc = || {\n        n += 2;\n        n\n    };\n    inc();\n    println!(\"{}\", inc());\n}",
"o": [
"4",
"2"
],
"a": "4",
"why": "Two calls."
},
{
"c": "fn main() {\n    let s: i32 = (1..=4).map(|x| x * x).filter(|x| x % 2 == 0).sum();\n    println!(\"{s}\");\n}",
"o": [
"20",
"30"
],
"a": "20",
"why": "4 + 16."
},
{
"c": "fn main() {\n    let words = vec![\"a\", \"bb\", \"ccc\"];\n    let longest = words.iter().max_by_key(|w| w.len()).unwrap();\n    println!(\"{longest}\");\n}",
"o": [
"ccc",
"a"
],
"a": "ccc",
"why": "Longest by length."
},
{
"c": "fn make_adder(n: i32) -> impl Fn(i32) -> i32 {\n    move |x| x + n\n}\n\nfn main() {\n    let add3 = make_adder(3);\n    println!(\"{}\", add3(add3(1)));\n}",
"o": [
"7",
"4"
],
"a": "7",
"why": "1 + 3 + 3."
},
{
"c": "fn main() {\n    let v: Vec<(usize, char)> = \"rust\".chars().enumerate().filter(|(i, _)| i % 2 == 0).collect();\n    println!(\"{:?}\", v);\n}",
"o": [
"[(0, 'r'), (2, 's')]",
"[(1, 'u'), (3, 't')]"
],
"a": "[(0, 'r'), (2, 's')]",
"why": "Even indexes."
},
{
"c": "fn main() {\n    let total = [1, 2, 3].iter().fold(String::new(), |acc, n| acc + &n.to_string());\n    println!(\"{total}\");\n}",
"o": [
"123",
"6"
],
"a": "123",
"why": "Strings concatenated."
},
{
"c": "fn main() {\n    let it = (1..).map(|x| x * x).take_while(|&x| x < 30);\n    println!(\"{}\", it.count());\n}",
"o": [
"5",
"30"
],
"a": "5",
"why": "1, 4, 9, 16, 25."
},
{
"c": "fn first<'a>(v: &'a [String]) -> &'a str {\n    &v[0]\n}\n\nfn main() {\n    let v = vec![\"oats\".to_string(), \"tea\".to_string()];\n    println!(\"{}\", first(&v).len());\n}",
"o": [
"4",
"3"
],
"a": "4",
"why": "\"oats\"."
},
{
"c": "fn main() {\n    let r: Option<Vec<i32>> = vec![Some(1), None, Some(3)].into_iter().collect();\n    println!(\"{:?}\", r);\n}",
"o": [
"None",
"Some([1, 3])"
],
"a": "None",
"why": "Any None makes the whole thing None."
}
],
"bugs": [
{
"c": "fn main() {\n    let prices = vec![349, 450, 899];\n    prices.iter().map(|p| p + 50);\n    println!(\"{:?}\", prices);\n}",
"o": "[399, 500, 949]",
"tip": "map is lazy and its result is discarded, so nothing changes (the compiler even warns). Collect the new values.",
"fix": "fn main() {\n    let prices = vec![349, 450, 899];\n    let prices: Vec<i32> = prices.iter().map(|p| p + 50).collect();\n    println!(\"{:?}\", prices);\n}"
},
{
"c": "fn main() {\n    let tips = vec![450, 0, 320, 875];\n    let tipped = tips.iter().filter(|&&t| t == 0).count();\n    println!(\"{tipped} tipped deliveries\");\n}",
"o": "3 tipped deliveries",
"tip": "The filter keeps zero tips. Keep t > 0.",
"fix": "fn main() {\n    let tips = vec![450, 0, 320, 875];\n    let tipped = tips.iter().filter(|&&t| t > 0).count();\n    println!(\"{tipped} tipped deliveries\");\n}"
},
{
"c": "fn main() {\n    let counts = [5, 12, 8, 20];\n    let busy = counts.iter().take_while(|&&c| c >= 10).count();\n    println!(\"{busy} busy hours\");\n}",
"o": "2 busy hours",
"tip": "take_while stops at the first failing item (5), counting nothing. Use filter.",
"fix": "fn main() {\n    let counts = [5, 12, 8, 20];\n    let busy = counts.iter().filter(|&&c| c >= 10).count();\n    println!(\"{busy} busy hours\");\n}"
},
{
"c": "fn main() {\n    let orders = vec![(\"Ana\", 2450), (\"Ben\", 1800), (\"Ana\", 3125)];\n    let ana: i64 = orders.iter().map(|(_, c)| *c as i64).sum();\n    println!(\"Ana {ana}\");\n}",
"o": "Ana 5575",
"tip": "The filter for Ana's orders is missing, so everyone's orders are summed. Filter by driver first.",
"fix": "fn main() {\n    let orders = vec![(\"Ana\", 2450), (\"Ben\", 1800), (\"Ana\", 3125)];\n    let ana: i64 = orders.iter().filter(|(d, _)| *d == \"Ana\").map(|(_, c)| *c as i64).sum();\n    println!(\"Ana {ana}\");\n}"
},
{
"c": "fn percent_off(p: i64) -> impl Fn(i64) -> i64 {\n    move |c| c - c / 100 * p\n}\n\nfn main() {\n    let ten = percent_off(10);\n    println!(\"{}\", ten(1999));\n}",
"o": "1800",
"tip": "c / 100 truncates before multiplying (19 × 10 = 190 instead of 199). Multiply first: c - c * p / 100.",
"fix": "fn percent_off(p: i64) -> impl Fn(i64) -> i64 {\n    move |c| c - c * p / 100\n}\n\nfn main() {\n    let ten = percent_off(10);\n    println!(\"{}\", ten(1999));\n}"
},
{
"c": "struct Countdown {\n    n: u32,\n}\n\nimpl Iterator for Countdown {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        if self.n == 0 {\n            return None;\n        }\n        Some(self.n)\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Countdown { n: 3 }.take(5).collect();\n    println!(\"{:?}\", v);\n}",
"o": "[3, 2, 1]",
"tip": "next never decrements n, so it yields 3 forever (take(5) gives five 3s). Update the state.",
"fix": "struct Countdown {\n    n: u32,\n}\n\nimpl Iterator for Countdown {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        if self.n == 0 {\n            return None;\n        }\n        self.n -= 1;\n        Some(self.n + 1)\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Countdown { n: 3 }.take(5).collect();\n    println!(\"{:?}\", v);\n}"
},
{
"c": "fn main() {\n    let mut sold = vec![(\"MILK\", 4), (\"OATS\", 9), (\"TEA\", 1)];\n    sold.sort_by_key(|(_, u)| *u);\n    println!(\"best seller {}\", sold[0].0);\n}",
"o": "best seller OATS",
"tip": "sort_by_key sorts ascending, so the worst seller is first. Sort by Reverse(units).",
"fix": "use std::cmp::Reverse;\n\nfn main() {\n    let mut sold = vec![(\"MILK\", 4), (\"OATS\", 9), (\"TEA\", 1)];\n    sold.sort_by_key(|(_, u)| Reverse(*u));\n    println!(\"best seller {}\", sold[0].0);\n}"
},
{
"c": "fn main() {\n    let receipts = [776, 1198, 500];\n    let avg = receipts.iter().sum::<i64>() / receipts.len() as i64;\n    println!(\"average {avg}\");\n}",
"o": "average 825",
"tip": "Integer division truncates 824.67 to 824; the report rounds half up. Add half the divisor first.",
"fix": "fn main() {\n    let receipts = [776, 1198, 500];\n    let n = receipts.len() as i64;\n    let avg = (receipts.iter().sum::<i64>() + n / 2) / n;\n    println!(\"average {avg}\");\n}"
}
]
});
