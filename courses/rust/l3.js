/* generated from course-src/rust/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Collections, traits and generics",
"blurb": "Rust's standard collections and its approach to shared behaviour: HashMap and the entry API, BTreeMap, HashSet and VecDeque, defining and implementing traits, generic functions and types with trait bounds, trait objects and dynamic dispatch, and the conversion traits From and Into, ending with an inventory tracker.",
"lessons": [
{
"t": "HashMap and the entry API",
"m": 14,
"b": "<p><code>HashMap&lt;K, V&gt;</code> (in <code>std::collections</code>) maps keys to values in O(1) average time:</p>\n<pre><code>use std::collections::HashMap;\nlet mut stock: HashMap&lt;String, u32&gt; = HashMap::new();\nstock.insert(\"OATS\".to_string(), 12);\nstock.get(\"OATS\")                    // Option&lt;&amp;u32&gt;\nstock.contains_key(\"TEA\")\nstock.remove(\"OATS\")                 // Option&lt;u32&gt;\n*stock.entry(\"TEA\".to_string()).or_insert(0) += 5;   // insert-or-update in one lookup\nfor (sku, qty) in &amp;stock { }         // iteration order is unspecified!</code></pre>\n<ul><li>The <strong>entry API</strong> handles \"update if present, insert otherwise\" without looking the key up twice: <code>or_insert</code>, <code>or_insert_with</code>, <code>or_default</code>, <code>and_modify</code>.</li><li>Iteration order is arbitrary and changes between runs (keys are hashed with a random seed to resist denial-of-service attacks). For ordered output, sort the keys or use <code>BTreeMap</code>.</li><li>Keys must implement <code>Eq</code> and <code>Hash</code> (derive them on your own key types).</li><li>The map owns its keys and values; <code>get</code> takes a borrowed form (<code>&amp;str</code> for String keys).</li></ul>",
"ex": "use std::collections::HashMap;\n\nfn main() {\n    let mut stock: HashMap<String, u32> = HashMap::new();\n    stock.insert(\"OATS\".to_string(), 12);\n    stock.insert(\"RICE\".to_string(), 3);\n    *stock.entry(\"TEA\".to_string()).or_insert(0) += 5;\n    *stock.entry(\"OATS\".to_string()).or_insert(0) += 1;\n    println!(\"{:?} {:?}\", stock.get(\"OATS\"), stock.get(\"COFFEE\"));\n    println!(\"{} {}\", stock.contains_key(\"TEA\"), stock.len());\n    let mut counts: HashMap<&str, usize> = HashMap::new();\n    for w in \"oat milk oat bar milk oat\".split_whitespace() {\n        *counts.entry(w).or_default() += 1;\n    }\n    let mut keys: Vec<_> = counts.keys().copied().collect();\n    keys.sort();\n    for k in keys {\n        print!(\"{k}={} \", counts[k]);\n    }\n    println!();\n    let mut by_zone: HashMap<u8, Vec<&str>> = HashMap::new();\n    by_zone.entry(2).or_default().push(\"ord-1\");\n    by_zone.entry(2).or_default().push(\"ord-7\");\n    println!(\"{:?}\", by_zone.get(&2));\n    stock.entry(\"RICE\".to_string()).and_modify(|q| *q -= 1);\n    println!(\"{}\", stock[\"RICE\"]);\n}",
"task": "<p>Summarise a sales log: lines like <code>\"oats 2\"</code>. Accumulate units per item in a <code>HashMap&lt;&amp;str, u32&gt;</code> with the entry API (skip lines whose quantity doesn't parse), then print items alphabetically (collect and sort the keys) as <code>item: units</code>, then the best seller (ties go to the alphabetically first), the number of distinct items, and whether coffee sold (<code>contains_key</code>):</p>\n<pre><code>milk: 5\noats: 7\nrice: 1\ntea: 3\nbest: oats\ndistinct: 4\ncoffee sold: false</code></pre>",
"st": "use std::collections::HashMap;\n\nfn main() {\n    let log = [\"oats 2\", \"milk 1\", \"tea 3\", \"oats 4\", \"milk 4\", \"rice 1\", \"oats 1\", \"tea x\"];\n\n}",
"ck": "assert(/HashMap<&str,\\s*u32>/.test(code) && /\\.entry\\(/.test(code), \"Use a HashMap<&str, u32> with the entry API.\");\nassert(/\\.sort\\(\\)|\\.sort_unstable\\(\\)/.test(code), \"Sort the keys before printing.\");\nassert(out.trim() === \"milk: 5\\noats: 7\\nrice: 1\\ntea: 3\\nbest: oats\\ndistinct: 4\\ncoffee sold: false\", \"Check the summary.\");",
"h": "let Some((item, q)) = line.split_once(' ') else { continue }; let Ok(q) = q.parse::<u32>() else { continue }; *units.entry(item).or_insert(0) += q;",
"s": "use std::collections::HashMap;\n\nfn main() {\n    let log = [\"oats 2\", \"milk 1\", \"tea 3\", \"oats 4\", \"milk 4\", \"rice 1\", \"oats 1\", \"tea x\"];\n    let mut units: HashMap<&str, u32> = HashMap::new();\n    for line in log {\n        let Some((item, q)) = line.split_once(' ') else { continue };\n        let Ok(q) = q.parse::<u32>() else { continue };\n        *units.entry(item).or_insert(0) += q;\n    }\n    let mut items: Vec<&str> = units.keys().copied().collect();\n    items.sort();\n    let mut best = items[0];\n    for &item in &items {\n        println!(\"{item}: {}\", units[item]);\n        if units[item] > units[best] {\n            best = item;\n        }\n    }\n    println!(\"best: {best}\");\n    println!(\"distinct: {}\", units.len());\n    println!(\"coffee sold: {}\", units.contains_key(\"coffee\"));\n}",
"deeper": "<p>Walking the sorted keys to find the best seller makes ties deterministic. Finding the max by iterating the map directly would give a random winner among ties, and the program's output would change from run to run: a subtle bug that only shows up sometimes.</p>\n<p><code>units[item]</code> panics if the key is missing; it's fine here because the key came from the map itself. Prefer <code>get</code> when the key might not be there.</p>",
"terms": [
[
"HashMap",
"A hash table mapping keys to values."
],
[
"entry API",
"entry(k).or_insert(v) and friends, for insert-or-update in one lookup."
],
[
"Hash",
"The trait a key type needs (with Eq) to be used in a HashMap."
],
[
"SipHash",
"Rust's default DoS-resistant hash, seeded randomly per process."
]
],
"mistakes": [
"Printing a HashMap directly when order matters.",
"Two lookups (contains_key then insert) instead of entry.",
"Indexing with map[k] for keys that may be missing."
],
"recap": [
"insert, get, contains_key, remove.",
"entry().or_insert/or_default/and_modify.",
"Sort keys (or use BTreeMap) for order.",
"Keys: Eq + Hash."
],
"qs": [
{
"q": "What's printed?",
"w": "insert overwrites.",
"p": 1,
"c": "use std::collections::HashMap;\n\nfn main() {\n    let mut m = HashMap::new();\n    m.insert(\"a\", 1);\n    m.insert(\"a\", 5);\n    println!(\"{} {:?}\", m.len(), m.get(\"a\"));\n}",
"a": "1 Some(5)"
},
{
"q": "Is HashMap iteration order the same every run?",
"w": "Randomly seeded hashing.",
"o": [
"No, it can differ between runs",
"Yes, insertion order",
"Yes, sorted order"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Counting with entry.",
"p": 1,
"c": "use std::collections::HashMap;\n\nfn main() {\n    let mut m: HashMap<char, u32> = HashMap::new();\n    for c in \"banana\".chars() {\n        *m.entry(c).or_insert(0) += 1;\n    }\n    println!(\"{} {}\", m[&'a'], m[&'n']);\n}",
"a": "3 2"
},
{
"q": "Which method returns Option<&V> instead of panicking for a missing key?",
"w": "map[k] panics.",
"a": [
"get",
".get()"
]
},
{
"q": "Which traits must a HashMap key type implement?",
"w": "Derive them on your own types.",
"o": [
"Eq and Hash",
"Ord",
"Display"
],
"a": 0
},
{
"q": "What does entry(k).or_default() insert when k is missing?",
"w": "Then returns &mut V.",
"o": [
"V::default(), such as 0 or an empty Vec",
"Nothing",
"None"
],
"a": 0
}
],
"exOut": "Some(13) None\ntrue 3\nbar=1 milk=2 oat=3 \nSome([\"ord-1\", \"ord-7\"])\n2"
},
{
"t": "BTreeMap, HashSet and VecDeque",
"m": 12,
"b": "<p>Pick the collection by what you need:</p>\n<table><tr><th>Type</th><th>Use when</th></tr>\n<tr><td><code>Vec&lt;T&gt;</code></td><td>default: ordered list, fast iteration</td></tr>\n<tr><td><code>VecDeque&lt;T&gt;</code></td><td>queue: push and pop at both ends in O(1)</td></tr>\n<tr><td><code>HashMap&lt;K, V&gt;</code></td><td>fast lookup by key, order irrelevant</td></tr>\n<tr><td><code>BTreeMap&lt;K, V&gt;</code></td><td>keys kept sorted; range queries; deterministic order</td></tr>\n<tr><td><code>HashSet&lt;T&gt;</code> / <code>BTreeSet&lt;T&gt;</code></td><td>unique values; membership tests; set algebra</td></tr>\n<tr><td><code>BinaryHeap&lt;T&gt;</code></td><td>priority queue (largest first; wrap in <code>Reverse</code> for smallest)</td></tr></table>\n<pre><code>let mut slots = BTreeMap::new(); slots.range(1030..)   // first slot at or after 10:30\nlet a: HashSet&lt;&amp;str&gt; = ...; a.intersection(&amp;b); a.difference(&amp;b); a.union(&amp;b)\nlet mut q = VecDeque::new(); q.push_back(x); q.pop_front();</code></pre>",
"ex": "use std::cmp::Reverse;\nuse std::collections::{BTreeMap, BTreeSet, BinaryHeap, HashSet, VecDeque};\n\nfn main() {\n    let mut slots = BTreeMap::new();\n    for (t, who) in [(1300, \"Cy\"), (900, \"Ana\"), (1015, \"Ben\"), (1100, \"Dee\")] {\n        slots.insert(t, who);\n    }\n    println!(\"{:?}\", slots);\n    println!(\"{:?}\", slots.range(1030..).next());\n    let mon: HashSet<&str> = [\"Ana\", \"Ben\", \"Cy\"].into_iter().collect();\n    let tue: HashSet<&str> = [\"Ben\", \"Cy\", \"Dee\"].into_iter().collect();\n    let both: BTreeSet<_> = mon.intersection(&tue).collect();\n    let only_mon: BTreeSet<_> = mon.difference(&tue).collect();\n    println!(\"{:?} {:?}\", both, only_mon);\n    let mut q = VecDeque::new();\n    q.push_back(\"order 1\");\n    q.push_back(\"order 2\");\n    q.push_front(\"vip order\");\n    println!(\"{:?} {}\", q.pop_front(), q.len());\n    let mut heap = BinaryHeap::new();\n    for w in [12, 3, 7] {\n        heap.push(Reverse(w));\n    }\n    println!(\"{:?}\", heap.pop().map(|Reverse(w)| w));\n}",
"task": "<p>Run a pharmacy pickup counter. Arrivals are <code>(name, minute, vip)</code>. Put them in a <code>BinaryHeap</code> of tuples ordered so VIPs come first, then earliest arrival: push <code>(vip, Reverse(minute), name)</code>. Pop to serve everyone, printing <code>served Zoe</code> etc.; push non-VIPs who arrived after minute 30 onto a <code>VecDeque</code> call-back list as you serve them; keep served names in a <code>BTreeSet</code>. Then print the call-back list in FIFO order and the served set:</p>\n<pre><code>served Zoe\nserved Max\nserved Ana\nserved Ben\nserved Cy\ncall back: Ben Cy\n{\"Ana\", \"Ben\", \"Cy\", \"Max\", \"Zoe\"}</code></pre>",
"st": "use std::cmp::Reverse;\nuse std::collections::{BTreeSet, BinaryHeap, VecDeque};\n\nfn main() {\n    let arrivals = [(\"Ana\", 5, false), (\"Zoe\", 40, true), (\"Ben\", 31, false), (\"Max\", 50, true), (\"Cy\", 45, false)];\n\n}",
"ck": "assert(/BinaryHeap/.test(code) && /Reverse\\(/.test(code), \"Use a BinaryHeap with Reverse for earliest-first.\");\nassert(/VecDeque/.test(code) && /BTreeSet/.test(code), \"Use a VecDeque and a BTreeSet.\");\nassert(out.trim() === \"served Zoe\\nserved Max\\nserved Ana\\nserved Ben\\nserved Cy\\ncall back: Ben Cy\\n{\\\"Ana\\\", \\\"Ben\\\", \\\"Cy\\\", \\\"Max\\\", \\\"Zoe\\\"}\", \"Check the output.\");",
"h": "heap.push((vip, Reverse(minute), name)); while let Some((vip, Reverse(minute), name)) = heap.pop() { ... }",
"s": "use std::cmp::Reverse;\nuse std::collections::{BTreeSet, BinaryHeap, VecDeque};\n\nfn main() {\n    let arrivals = [(\"Ana\", 5, false), (\"Zoe\", 40, true), (\"Ben\", 31, false), (\"Max\", 50, true), (\"Cy\", 45, false)];\n    let mut heap = BinaryHeap::new();\n    for (name, minute, vip) in arrivals {\n        heap.push((vip, Reverse(minute), name));\n    }\n    let mut call_back = VecDeque::new();\n    let mut served = BTreeSet::new();\n    while let Some((vip, Reverse(minute), name)) = heap.pop() {\n        println!(\"served {name}\");\n        served.insert(name);\n        if !vip && minute > 30 {\n            call_back.push_back(name);\n        }\n    }\n    let list: Vec<&str> = call_back.into_iter().collect();\n    println!(\"call back: {}\", list.join(\" \"));\n    println!(\"{:?}\", served);\n}",
"deeper": "<p>Tuples compare field by field, so <code>(true, ..)</code> beats <code>(false, ..)</code> and, among equals, <code>Reverse(5)</code> beats <code>Reverse(31)</code> (earlier is \"greater\" once reversed). The max-heap therefore pops VIPs first, then the earliest arrivals: priority logic with no custom comparator.</p>\n<p>BTreeSet prints in sorted order every time, which is why it's the go-to choice for any set you'll display or compare in tests.</p>",
"terms": [
[
"BTreeMap",
"A sorted map built on a B-tree; O(log n) operations."
],
[
"HashSet",
"A set of unique values with O(1) membership tests."
],
[
"VecDeque",
"A double-ended queue."
],
[
"BinaryHeap",
"A max-priority queue."
],
[
"Reverse",
"A wrapper that inverts ordering."
]
],
"mistakes": [
"Vec::remove(0) for queues.",
"HashSet/HashMap when output order matters.",
"Expecting BinaryHeap to iterate in sorted order (only pop is ordered)."
],
"recap": [
"VecDeque for queues.",
"BTreeMap/BTreeSet for sorted, deterministic order.",
"HashSet for membership and set algebra.",
"BinaryHeap + Reverse for priorities."
],
"qs": [
{
"q": "What's printed?",
"w": "Sorted keys.",
"p": 1,
"c": "use std::collections::BTreeMap;\n\nfn main() {\n    let mut m = BTreeMap::new();\n    m.insert(\"tea\", 2);\n    m.insert(\"oats\", 5);\n    m.insert(\"milk\", 1);\n    let keys: Vec<_> = m.keys().collect();\n    println!(\"{:?}\", keys);\n}",
"a": "[\"milk\", \"oats\", \"tea\"]"
},
{
"q": "Which collection pops the largest element first?",
"w": "A max-heap.",
"o": [
"BinaryHeap",
"VecDeque",
"BTreeSet"
],
"a": 0
},
{
"q": "What's printed?",
"w": "{2, 3}.",
"p": 1,
"c": "use std::collections::HashSet;\n\nfn main() {\n    let a: HashSet<i32> = [1, 2, 3].into_iter().collect();\n    let b: HashSet<i32> = [2, 3, 4].into_iter().collect();\n    println!(\"{}\", a.intersection(&b).count());\n}",
"a": "2"
},
{
"q": "Which collection gives O(1) pops from the front?",
"w": "Vec::remove(0) is O(n).",
"a": "VecDeque"
},
{
"q": "What's printed?",
"w": "Reverse makes a min-heap.",
"p": 1,
"c": "use std::cmp::Reverse;\nuse std::collections::BinaryHeap;\n\nfn main() {\n    let mut h = BinaryHeap::new();\n    for x in [5, 1, 4] {\n        h.push(Reverse(x));\n    }\n    let Reverse(first) = h.pop().unwrap();\n    println!(\"{first}\");\n}",
"a": "1"
},
{
"q": "Why choose BTreeMap over HashMap?",
"w": "Deterministic iteration.",
"o": [
"You need keys in sorted order or range queries",
"It's always faster",
"HashMap can't store Strings"
],
"a": 0
}
],
"exOut": "{900: \"Ana\", 1015: \"Ben\", 1100: \"Dee\", 1300: \"Cy\"}\nSome((1100, \"Dee\"))\n{\"Ben\", \"Cy\"} {\"Ana\"}\nSome(\"vip order\") 2\nSome(3)"
},
{
"t": "Traits",
"m": 14,
"b": "<p>A <strong>trait</strong> defines behaviour that many types can share, like an interface:</p>\n<pre><code>trait PaymentMethod {\n    fn name(&amp;self) -&gt; String;\n    fn charge(&amp;mut self, cents: i64) -&gt; Result&lt;String, String&gt;;\n    fn describe(&amp;self) -&gt; String {                 // default method\n        format!(\"pay with {}\", self.name())\n    }\n}\n\nstruct Card { last4: String }\nimpl PaymentMethod for Card {\n    fn name(&amp;self) -&gt; String { format!(\"card {}\", self.last4) }\n    fn charge(&amp;mut self, cents: i64) -&gt; Result&lt;String, String&gt; { Ok(format!(\"ch-{cents}\")) }\n}</code></pre>\n<ul><li>Implementation is explicit (<code>impl Trait for Type</code>), unlike Go's implicit interfaces.</li><li>Default methods can be overridden.</li><li>You can implement your traits for any type, and standard traits for your types; but not a foreign trait for a foreign type (the <strong>orphan rule</strong>), which keeps implementations unambiguous across crates.</li><li>Traits can require other traits: <code>trait Receipt: fmt::Display { ... }</code>.</li><li>Traits are used two ways: as bounds on generics (static dispatch, next lesson) and as <code>dyn Trait</code> objects (dynamic dispatch, the lesson after).</li></ul>",
"ex": "trait PaymentMethod {\n    fn name(&self) -> String;\n    fn charge(&mut self, cents: i64) -> Result<String, String>;\n    fn describe(&self) -> String {\n        format!(\"pay with {}\", self.name())\n    }\n}\n\nstruct Card {\n    last4: String,\n}\n\nstruct GiftCard {\n    balance: i64,\n}\n\nimpl PaymentMethod for Card {\n    fn name(&self) -> String {\n        format!(\"card {}\", self.last4)\n    }\n    fn charge(&mut self, cents: i64) -> Result<String, String> {\n        Ok(format!(\"auth-{}-{cents}\", self.last4))\n    }\n}\n\nimpl PaymentMethod for GiftCard {\n    fn name(&self) -> String {\n        \"gift card\".to_string()\n    }\n    fn charge(&mut self, cents: i64) -> Result<String, String> {\n        if cents > self.balance {\n            return Err(\"insufficient gift card balance\".to_string());\n        }\n        self.balance -= cents;\n        Ok(\"gift-ok\".to_string())\n    }\n    fn describe(&self) -> String {\n        format!(\"gift card with {} left\", self.balance)\n    }\n}\n\nfn main() {\n    let mut card = Card { last4: \"4417\".to_string() };\n    let mut gift = GiftCard { balance: 2000 };\n    println!(\"{} | {}\", card.describe(), gift.describe());\n    println!(\"{:?}\", card.charge(1500));\n    println!(\"{:?}\", gift.charge(1500));\n    println!(\"{:?}\", gift.charge(1500));\n}",
"task": "<p>Define <code>trait Shape { fn area(&amp;self) -> f64; fn perimeter(&amp;self) -> f64; fn label(&amp;self) -> String { format!(\"area {:.2}\", self.area()) } }</code> and implement it for <code>Rect { w: f64, h: f64 }</code>, <code>Circle { r: f64 }</code> (use <code>std::f64::consts::PI</code>) and <code>Triangle { a: f64, b: f64, c: f64 }</code> (Heron's formula), overriding <code>label</code> for Circle to print <code>circle r=5</code>. Print the labels for a 4×6 rectangle, a circle of radius 5 and a 3-4-5 triangle, then the total area to 2 decimals:</p>\n<pre><code>area 24.00\ncircle r=5\narea 6.00\ntotal 108.54</code></pre>",
"st": "use std::f64::consts::PI;\n\nfn main() {\n\n}",
"ck": "assert(/trait\\s+Shape/.test(code) && /fn\\s+label\\s*\\(\\s*&self\\s*\\)\\s*->\\s*String\\s*\\{/.test(code), \"Define Shape with a default label method.\");\nassert((code.match(/impl\\s+Shape\\s+for/g) || []).length === 3, \"Implement Shape for all three types.\");\nassert(out.trim() === \"area 24.00\\ncircle r=5\\narea 6.00\\ntotal 108.54\", \"Check the four lines.\");",
"h": "impl Shape for Triangle { fn area(&self) -> f64 { let s = (self.a + self.b + self.c) / 2.0; (s * (s - self.a) * (s - self.b) * (s - self.c)).sqrt() } ... }",
"s": "use std::f64::consts::PI;\n\ntrait Shape {\n    fn area(&self) -> f64;\n    fn perimeter(&self) -> f64;\n    fn label(&self) -> String {\n        format!(\"area {:.2}\", self.area())\n    }\n}\n\nstruct Rect {\n    w: f64,\n    h: f64,\n}\n\nstruct Circle {\n    r: f64,\n}\n\nstruct Triangle {\n    a: f64,\n    b: f64,\n    c: f64,\n}\n\nimpl Shape for Rect {\n    fn area(&self) -> f64 {\n        self.w * self.h\n    }\n    fn perimeter(&self) -> f64 {\n        2.0 * (self.w + self.h)\n    }\n}\n\nimpl Shape for Circle {\n    fn area(&self) -> f64 {\n        PI * self.r * self.r\n    }\n    fn perimeter(&self) -> f64 {\n        2.0 * PI * self.r\n    }\n    fn label(&self) -> String {\n        format!(\"circle r={}\", self.r)\n    }\n}\n\nimpl Shape for Triangle {\n    fn area(&self) -> f64 {\n        let s = (self.a + self.b + self.c) / 2.0;\n        (s * (s - self.a) * (s - self.b) * (s - self.c)).sqrt()\n    }\n    fn perimeter(&self) -> f64 {\n        self.a + self.b + self.c\n    }\n}\n\nfn main() {\n    let r = Rect { w: 4.0, h: 6.0 };\n    let c = Circle { r: 5.0 };\n    let t = Triangle { a: 3.0, b: 4.0, c: 5.0 };\n    println!(\"{}\", r.label());\n    println!(\"{}\", c.label());\n    println!(\"{}\", t.label());\n    println!(\"total {:.2}\", r.area() + c.area() + t.area());\n    let _ = r.perimeter() + c.perimeter() + t.perimeter();\n}",
"deeper": "<p>The circle prints <code>r=5</code> because f64's Display omits a trailing <code>.0</code>. The total is the same 108.54 as the Go course's interface exercise: different languages, same geometry.</p>\n<p>Explicit <code>impl Trait for Type</code> means a type never satisfies a trait by accident just because it happens to have a method with the right name, and the compiler can tell you exactly which required method is missing.</p>",
"terms": [
[
"trait",
"A set of method signatures types can implement."
],
[
"default method",
"A trait method with a body that implementors may override."
],
[
"orphan rule",
"You may implement a trait for a type only if the trait or the type is local to your crate."
],
[
"supertrait",
"A trait required by another trait."
]
],
"mistakes": [
"Forgetting a required method (compile error lists it).",
"Trying to impl Display for Vec<T> (orphan rule; wrap it in a newtype).",
"Huge traits where small ones would do."
],
"recap": [
"trait T { fn m(&self); }",
"impl T for Type { ... }",
"Default methods.",
"Orphan rule."
],
"qs": [
{
"q": "What's printed?",
"w": "Default method calling a required one.",
"p": 1,
"c": "trait Speak {\n    fn name(&self) -> String;\n    fn hello(&self) -> String {\n        format!(\"hi from {}\", self.name())\n    }\n}\n\nstruct Dog;\n\nimpl Speak for Dog {\n    fn name(&self) -> String {\n        \"dog\".to_string()\n    }\n}\n\nfn main() {\n    println!(\"{}\", Dog.hello());\n}",
"a": "hi from dog"
},
{
"q": "How does a Rust type implement a trait?",
"w": "Explicit, unlike Go.",
"o": [
"With an explicit impl Trait for Type block",
"Automatically, if it has the methods",
"By inheriting from it"
],
"a": 0
},
{
"q": "Why can't you implement Display for Vec<i32> in your crate?",
"w": "Wrap Vec in a newtype.",
"o": [
"The orphan rule: both the trait and the type are foreign",
"Vec can't be displayed",
"Display can only be derived"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Your trait on a standard type.",
"p": 1,
"c": "trait Double {\n    fn double(&self) -> Self;\n}\n\nimpl Double for i32 {\n    fn double(&self) -> Self {\n        self * 2\n    }\n}\n\nfn main() {\n    println!(\"{}\", 21.double());\n}",
"a": "42"
},
{
"q": "What's a supertrait?",
"w": "trait A: B.",
"o": [
"A trait that another trait requires its implementors to implement too",
"A trait with only default methods",
"The parent class of a struct"
],
"a": 0
},
{
"q": "Which keyword declares a trait?",
"w": "trait Name { ... }.",
"a": "trait"
}
],
"exOut": "pay with card 4417 | gift card with 2000 left\nOk(\"auth-4417-1500\")\nOk(\"gift-ok\")\nErr(\"insufficient gift card balance\")"
},
{
"t": "Generics and trait bounds",
"m": 14,
"b": "<p>Generic functions and types work for many types; <strong>trait bounds</strong> say what the types must be able to do:</p>\n<pre><code>fn largest&lt;T: PartialOrd + Copy&gt;(items: &amp;[T]) -&gt; T { ... }\nfn total&lt;T&gt;(items: &amp;[T]) -&gt; i64 where T: Priced { ... }   // where clause\nfn print_all(items: &amp;[impl Display]) { ... }                // impl Trait shorthand\n\nstruct Pair&lt;T&gt; { a: T, b: T }\nimpl&lt;T: PartialOrd&gt; Pair&lt;T&gt; {\n    fn bigger(&amp;self) -&gt; &amp;T { if self.a &gt; self.b { &amp;self.a } else { &amp;self.b } }\n}</code></pre>\n<ul><li>Generics are compiled by <strong>monomorphisation</strong>: a specialised copy per concrete type, so there's no run-time cost (static dispatch), like C++ templates.</li><li>Unlike C++ templates, bounds are checked when the generic is defined: you can only use methods the bounds promise, and errors point at the call site with a clear message.</li><li>Common bounds: <code>Copy</code>, <code>Clone</code>, <code>PartialOrd</code>, <code>Display</code>, <code>Debug</code>, <code>Default</code>, <code>std::ops::Add&lt;Output = T&gt;</code>, <code>Into&lt;String&gt;</code>.</li><li>Return <code>impl Trait</code> to hide a concrete type: <code>fn evens() -&gt; impl Iterator&lt;Item = u32&gt;</code>.</li></ul>",
"ex": "use std::fmt::Display;\nuse std::ops::Add;\n\nfn largest<T: PartialOrd + Copy>(items: &[T]) -> T {\n    let mut best = items[0];\n    for &x in items {\n        if x > best {\n            best = x;\n        }\n    }\n    best\n}\n\nfn sum<T>(items: &[T]) -> T\nwhere\n    T: Add<Output = T> + Copy + Default,\n{\n    let mut t = T::default();\n    for &x in items {\n        t = t + x;\n    }\n    t\n}\n\nfn show_all(items: &[impl Display]) -> String {\n    items.iter().map(|i| format!(\"[{i}]\")).collect::<Vec<_>>().join(\"\")\n}\n\nstruct Pair<T> {\n    a: T,\n    b: T,\n}\n\nimpl<T: PartialOrd> Pair<T> {\n    fn bigger(&self) -> &T {\n        if self.a > self.b { &self.a } else { &self.b }\n    }\n}\n\nfn main() {\n    println!(\"{} {} {}\", largest(&[3, 9, 4]), largest(&[1.5, 0.5]), largest(&['x', 'b']));\n    println!(\"{} {}\", sum(&[1, 2, 3]), sum(&[1.5, 2.25]));\n    println!(\"{}\", show_all(&[\"oats\", \"tea\"]));\n    let p = Pair { a: \"pear\".to_string(), b: \"fig\".to_string() };\n    println!(\"{}\", p.bigger());\n}",
"task": "<p>Define <code>trait Priced { fn cents(&amp;self) -> i64; }</code> and implement it for <code>Item { name: String, cents: i64, qty: i64 }</code> (cents × qty) and <code>Service { hours: i64, rate: i64 }</code> (hours × rate). Write generic functions <code>fn total&lt;T: Priced&gt;(items: &amp;[T]) -> i64</code> and <code>fn most_expensive&lt;T: Priced&gt;(items: &amp;[T]) -> Option&lt;&amp;T&gt;</code>, plus a generic struct <code>Bundle&lt;T: Priced&gt; { items: Vec&lt;T&gt;, discount_pct: i64 }</code> with <code>fn price(&amp;self) -> i64</code> (total minus the discount, rounded half up). Print <code>2047</code> (total of the items), <code>RICE</code> (most expensive item's name), <code>7500</code> (services total), and <code>1842</code> (items bundled at 10% off).</p>",
"st": "fn main() {\n    let items = vec![\n        Item { name: \"OATS\".to_string(), cents: 349, qty: 2 },\n        Item { name: \"TEA\".to_string(), cents: 450, qty: 1 },\n        Item { name: \"RICE\".to_string(), cents: 899, qty: 1 },\n    ];\n    let services = vec![Service { hours: 2, rate: 2500 }, Service { hours: 1, rate: 2500 }];\n\n}",
"ck": "assert(/trait\\s+Priced/.test(code), \"Define the Priced trait.\");\nassert(/fn\\s+total\\s*<\\s*T\\s*:\\s*Priced\\s*>/.test(code), \"Write fn total<T: Priced>.\");\nassert(/struct\\s+Bundle\\s*<\\s*T\\s*:\\s*Priced\\s*>/.test(code), \"Define struct Bundle<T: Priced>.\");\nassert(out.trim() === \"2047\\nRICE\\n7500\\n1842\", \"Check the four lines.\");",
"h": "fn most_expensive<T: Priced>(items: &[T]) -> Option<&T> { items.iter().max_by_key(|i| i.cents()) }",
"s": "trait Priced {\n    fn cents(&self) -> i64;\n}\n\nstruct Item {\n    name: String,\n    cents: i64,\n    qty: i64,\n}\n\nstruct Service {\n    hours: i64,\n    rate: i64,\n}\n\nimpl Priced for Item {\n    fn cents(&self) -> i64 {\n        self.cents * self.qty\n    }\n}\n\nimpl Priced for Service {\n    fn cents(&self) -> i64 {\n        self.hours * self.rate\n    }\n}\n\nfn total<T: Priced>(items: &[T]) -> i64 {\n    items.iter().map(|i| i.cents()).sum()\n}\n\nfn most_expensive<T: Priced>(items: &[T]) -> Option<&T> {\n    items.iter().max_by_key(|i| i.cents())\n}\n\nstruct Bundle<T: Priced> {\n    items: Vec<T>,\n    discount_pct: i64,\n}\n\nimpl<T: Priced> Bundle<T> {\n    fn price(&self) -> i64 {\n        let t = total(&self.items);\n        (t * (100 - self.discount_pct) + 50) / 100\n    }\n}\n\nfn main() {\n    let items = vec![\n        Item { name: \"OATS\".to_string(), cents: 349, qty: 2 },\n        Item { name: \"TEA\".to_string(), cents: 450, qty: 1 },\n        Item { name: \"RICE\".to_string(), cents: 899, qty: 1 },\n    ];\n    let services = vec![Service { hours: 2, rate: 2500 }, Service { hours: 1, rate: 2500 }];\n    println!(\"{}\", total(&items));\n    if let Some(top) = most_expensive(&items) {\n        println!(\"{}\", top.name);\n    }\n    println!(\"{}\", total(&services));\n    let bundle = Bundle { items, discount_pct: 10 };\n    println!(\"{}\", bundle.price());\n}",
"deeper": "<p>Items total 698 + 450 + 899 = 2047; 10% off is 1842.3, rounded to 1842. RICE (899) edges out OATS (698 for two).</p>\n<p><code>total(&amp;items)</code> and <code>total(&amp;services)</code> compile into two separate, fully optimised functions. That's why Rust's iterator and collection code is as fast as hand-written loops: the abstractions vanish at compile time.</p>",
"terms": [
[
"generic",
"Code parameterised by types."
],
[
"trait bound",
"A requirement like T: Display on a type parameter."
],
[
"where clause",
"An alternative place to write bounds, for readability."
],
[
"monomorphisation",
"Generating specialised code per concrete type."
],
[
"impl Trait",
"Shorthand for \"some type implementing Trait\" in arguments or returns."
]
],
"mistakes": [
"Calling methods on T without a bound that provides them.",
"Over-constraining (requiring Clone when unused).",
"Generic code where a concrete type is simpler."
],
"recap": [
"fn f<T: Bound>(x: T).",
"where clauses for long bounds.",
"impl Trait in arguments and returns.",
"Zero-cost static dispatch."
],
"qs": [
{
"q": "What's printed?",
"w": "T inferred per call.",
"p": 1,
"c": "fn first<T: Copy>(v: &[T]) -> T {\n    v[0]\n}\n\nfn main() {\n    println!(\"{} {}\", first(&[7, 8]), first(&[\"a\", \"b\"]));\n}",
"a": "7 a"
},
{
"q": "Why doesn't fn show<T>(x: T) { println!(\"{}\", x); } compile?",
"w": "Add T: Display.",
"o": [
"T has no Display bound, so {} can't be used",
"Generics can't print",
"x must be a reference"
],
"a": 0
},
{
"q": "What's printed?",
"w": "impl Trait argument.",
"p": 1,
"c": "use std::fmt::Display;\n\nfn wrap(x: impl Display) -> String {\n    format!(\"<{x}>\")\n}\n\nfn main() {\n    println!(\"{}{}\", wrap(1), wrap(\"b\"));\n}",
"a": "<1><b>"
},
{
"q": "What does monomorphisation mean?",
"w": "Zero-cost generics.",
"o": [
"The compiler generates a specialised copy of generic code for each concrete type used",
"Generic code is interpreted at run time",
"Only one type can use a generic function"
],
"a": 0
},
{
"q": "What's printed?",
"w": "8, 12, 5.",
"p": 1,
"c": "fn count_over<T: PartialOrd>(v: &[T], limit: T) -> usize {\n    v.iter().filter(|x| **x > limit).count()\n}\n\nfn main() {\n    println!(\"{}\", count_over(&[3, 8, 12, 5], 4));\n}",
"a": "3"
},
{
"q": "Which keyword introduces a clause listing bounds after the signature?",
"w": "where T: Display + Clone.",
"a": "where"
}
],
"exOut": "9 1.5 x\n6 3.75\n[oats][tea]\npear"
},
{
"t": "Trait objects and dynamic dispatch",
"m": 14,
"b": "<p>Generics need every element of a <code>Vec&lt;T&gt;</code> to be the same type. To mix different types that share a trait, use <strong>trait objects</strong>:</p>\n<pre><code>let methods: Vec&lt;Box&lt;dyn PaymentMethod&gt;&gt; = vec![\n    Box::new(GiftCard { balance: 2000 }),\n    Box::new(Card { last4: \"4417\".into() }),\n];\nfor m in &amp;methods { println!(\"{}\", m.name()); }\n\nfn pay(m: &amp;mut dyn PaymentMethod, cents: i64) { ... }</code></pre>\n<ul><li><code>dyn Trait</code> is a type whose concrete type is only known at run time. It must sit behind a pointer (<code>&amp;dyn T</code>, <code>Box&lt;dyn T&gt;</code>, <code>Rc&lt;dyn T&gt;</code>), because different implementors have different sizes.</li><li>Calls go through a <strong>vtable</strong> (dynamic dispatch), like C++ virtual functions: slightly slower than generics and not inlined, but more flexible.</li><li><code>Box&lt;T&gt;</code> is an owned pointer to heap memory (Level 6 covers smart pointers).</li><li>Only \"object-safe\" traits work as <code>dyn</code>: methods can't be generic or return <code>Self</code>.</li><li>Choose: generics for performance and when types are known; trait objects for heterogeneous collections and plugin-style designs. Enums are a third option when the set of types is fixed.</li></ul>",
"ex": "trait PaymentMethod {\n    fn name(&self) -> String;\n    fn charge(&mut self, cents: i64) -> Result<i64, String>;\n}\n\nstruct GiftCard {\n    balance: i64,\n}\n\nstruct Card {\n    last4: String,\n}\n\nstruct Cash;\n\nimpl PaymentMethod for GiftCard {\n    fn name(&self) -> String {\n        \"gift card\".to_string()\n    }\n    fn charge(&mut self, cents: i64) -> Result<i64, String> {\n        let take = cents.min(self.balance);\n        self.balance -= take;\n        if take == 0 { Err(\"empty\".to_string()) } else { Ok(take) }\n    }\n}\n\nimpl PaymentMethod for Card {\n    fn name(&self) -> String {\n        format!(\"card {}\", self.last4)\n    }\n    fn charge(&mut self, cents: i64) -> Result<i64, String> {\n        if cents > 50_000 { Err(\"limit\".to_string()) } else { Ok(cents) }\n    }\n}\n\nimpl PaymentMethod for Cash {\n    fn name(&self) -> String {\n        \"cash\".to_string()\n    }\n    fn charge(&mut self, cents: i64) -> Result<i64, String> {\n        Ok(cents)\n    }\n}\n\nfn main() {\n    let mut methods: Vec<Box<dyn PaymentMethod>> = vec![\n        Box::new(GiftCard { balance: 2000 }),\n        Box::new(Card { last4: \"4417\".to_string() }),\n        Box::new(Cash),\n    ];\n    let mut remaining = 6250;\n    for m in methods.iter_mut() {\n        if remaining == 0 {\n            break;\n        }\n        match m.charge(remaining) {\n            Ok(paid) => {\n                println!(\"{} paid {paid}\", m.name());\n                remaining -= paid;\n            }\n            Err(e) => println!(\"{} failed: {e}\", m.name()),\n        }\n    }\n    println!(\"remaining {remaining}\");\n}",
"task": "<p>Build a notification system with trait objects. Define <code>trait Notifier { fn channel(&amp;self) -> &amp;str; fn send(&amp;self, to: &amp;str, msg: &amp;str) -> Result&lt;(), String&gt;; }</code> and implement it for <code>Sms</code> (fails with <code>\"invalid number\"</code> unless <code>to</code> starts with <code>+1</code>), <code>Email</code> (fails with <code>\"invalid address\"</code> unless <code>to</code> contains <code>@</code>) and <code>Push</code> (always succeeds). Store them in a <code>Vec&lt;Box&lt;dyn Notifier&gt;&gt;</code>, and write <code>fn notify_all(notifiers: &amp;[Box&lt;dyn Notifier&gt;], to: &amp;str, msg: &amp;str) -> usize</code> returning how many succeeded and printing <code>sms: ok</code> or <code>email: invalid address</code> for each. Call it for <code>\"+15105550101\"</code> (prints three lines, returns 2) and print <code>2 of 3 delivered</code>.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/trait\\s+Notifier/.test(code), \"Define the Notifier trait.\");\nassert(/Vec<Box<dyn\\s+Notifier>>/.test(code), \"Store notifiers in Vec<Box<dyn Notifier>>.\");\nassert(/&\\[Box<dyn\\s+Notifier>\\]/.test(code), \"notify_all takes &[Box<dyn Notifier>].\");\nassert(out.trim() === \"sms: ok\\nemail: invalid address\\npush: ok\\n2 of 3 delivered\", \"Check the four lines.\");",
"h": "for n in notifiers { match n.send(to, msg) { Ok(()) => { println!(\"{}: ok\", n.channel()); ok += 1; } Err(e) => println!(\"{}: {e}\", n.channel()) } }",
"s": "trait Notifier {\n    fn channel(&self) -> &str;\n    fn send(&self, to: &str, msg: &str) -> Result<(), String>;\n}\n\nstruct Sms;\nstruct Email;\nstruct Push;\n\nimpl Notifier for Sms {\n    fn channel(&self) -> &str {\n        \"sms\"\n    }\n    fn send(&self, to: &str, _msg: &str) -> Result<(), String> {\n        if to.starts_with(\"+1\") { Ok(()) } else { Err(\"invalid number\".to_string()) }\n    }\n}\n\nimpl Notifier for Email {\n    fn channel(&self) -> &str {\n        \"email\"\n    }\n    fn send(&self, to: &str, _msg: &str) -> Result<(), String> {\n        if to.contains('@') { Ok(()) } else { Err(\"invalid address\".to_string()) }\n    }\n}\n\nimpl Notifier for Push {\n    fn channel(&self) -> &str {\n        \"push\"\n    }\n    fn send(&self, _to: &str, _msg: &str) -> Result<(), String> {\n        Ok(())\n    }\n}\n\nfn notify_all(notifiers: &[Box<dyn Notifier>], to: &str, msg: &str) -> usize {\n    let mut ok = 0;\n    for n in notifiers {\n        match n.send(to, msg) {\n            Ok(()) => {\n                println!(\"{}: ok\", n.channel());\n                ok += 1;\n            }\n            Err(e) => println!(\"{}: {e}\", n.channel()),\n        }\n    }\n    ok\n}\n\nfn main() {\n    let notifiers: Vec<Box<dyn Notifier>> = vec![Box::new(Sms), Box::new(Email), Box::new(Push)];\n    let delivered = notify_all(&notifiers, \"+15105550101\", \"your order is ready\");\n    println!(\"{delivered} of {} delivered\", notifiers.len());\n}",
"deeper": "<p>Adding a <code>Slack</code> notifier means one new type and one impl; notify_all never changes. That's the open/closed principle, achieved with trait objects. If the set of channels were fixed forever, an enum with a match would be simpler and faster, and the compiler would check every case.</p>\n<p>A <code>Box&lt;dyn Notifier&gt;</code> is a \"fat pointer\": a pointer to the data plus a pointer to the vtable for that concrete type. That's how one Vec holds values of different sizes and types.</p>",
"terms": [
[
"trait object",
"A value of type dyn Trait behind a pointer, with its concrete type known only at run time."
],
[
"dynamic dispatch",
"Choosing the method implementation at run time via a vtable."
],
[
"Box<T>",
"An owned pointer to a heap allocation."
],
[
"object safety",
"The rules a trait must follow to be used as dyn Trait."
],
[
"fat pointer",
"A pointer plus metadata (a vtable pointer or a length)."
]
],
"mistakes": [
"Vec<dyn Trait> without a Box (unsized, doesn't compile).",
"Trait objects where generics or an enum would do.",
"Generic methods on traits you want to use as dyn."
],
"recap": [
"Box<dyn Trait> for mixed collections.",
"&dyn Trait parameters.",
"Vtable calls: flexible, slightly slower.",
"Generics vs dyn vs enum."
],
"qs": [
{
"q": "What's printed?",
"w": "Dynamic dispatch per element.",
"p": 1,
"c": "trait Animal {\n    fn sound(&self) -> &str;\n}\n\nstruct Cat;\nstruct Cow;\n\nimpl Animal for Cat {\n    fn sound(&self) -> &str {\n        \"meow\"\n    }\n}\n\nimpl Animal for Cow {\n    fn sound(&self) -> &str {\n        \"moo\"\n    }\n}\n\nfn main() {\n    let zoo: Vec<Box<dyn Animal>> = vec![Box::new(Cow), Box::new(Cat)];\n    let s: Vec<&str> = zoo.iter().map(|a| a.sound()).collect();\n    println!(\"{}\", s.join(\" \"));\n}",
"a": "moo meow"
},
{
"q": "Why must dyn Trait values sit behind a pointer like Box?",
"w": "Unsized types.",
"o": [
"Different implementors have different sizes, so the size isn't known at compile time",
"Traits can't be stored on the stack ever",
"To make them mutable"
],
"a": 0
},
{
"q": "Which is faster, generics or trait objects?",
"w": "dyn uses a vtable.",
"o": [
"Generics (static dispatch, inlinable)",
"Trait objects"
],
"a": 0
},
{
"q": "When is an enum a better choice than Box<dyn Trait>?",
"w": "Exhaustive matching, no allocation.",
"o": [
"When the set of variants is fixed and known",
"Never",
"When the types implement many traits"
],
"a": 0
},
{
"q": "What's printed?",
"w": "299 + 500.",
"p": 1,
"c": "trait Fee {\n    fn fee(&self, c: i64) -> i64;\n}\n\nstruct Flat;\nstruct Pct(i64);\n\nimpl Fee for Flat {\n    fn fee(&self, _c: i64) -> i64 {\n        299\n    }\n}\n\nimpl Fee for Pct {\n    fn fee(&self, c: i64) -> i64 {\n        c * self.0 / 100\n    }\n}\n\nfn main() {\n    let rules: [&dyn Fee; 2] = [&Flat, &Pct(10)];\n    let t: i64 = rules.iter().map(|r| r.fee(5000)).sum();\n    println!(\"{t}\");\n}",
"a": "799"
},
{
"q": "What's the table of function pointers behind a trait object called?",
"w": "One per concrete type and trait.",
"a": [
"vtable",
"virtual table"
]
}
],
"exOut": "gift card paid 2000\ncard 4417 paid 4250\nremaining 0"
},
{
"t": "Conversions: From, Into and friends",
"m": 12,
"b": "<p>Rust uses traits for conversions, so APIs can accept many input types cleanly:</p>\n<pre><code>impl From&lt;i64&gt; for Cents { fn from(c: i64) -&gt; Self { Cents(c) } }\nlet c = Cents::from(1299);\nlet c: Cents = 1299.into();          // Into comes free with From\n\nfn greet(name: impl Into&lt;String&gt;) { let name: String = name.into(); }\ngreet(\"Ana\"); greet(String::from(\"Ben\"));\n\nimpl TryFrom&lt;&amp;str&gt; for Sku { type Error = String; fn try_from(s: &amp;str) -&gt; Result&lt;Self, String&gt; { ... } }\nlet s: Result&lt;Sku, _&gt; = \"SKU-1042\".try_into();\n\nimpl std::str::FromStr for Version { ... }   // enables \"v1.2.3\".parse::&lt;Version&gt;()</code></pre>\n<ul><li>Implement <code>From</code>, never <code>Into</code> directly: Into is derived automatically.</li><li><code>TryFrom</code>/<code>TryInto</code> for conversions that can fail; <code>FromStr</code> powers <code>.parse()</code>.</li><li><code>?</code> uses <code>From</code> to convert error types automatically: <code>impl From&lt;ParseIntError&gt; for MyError</code> lets <code>?</code> turn parse errors into your error type.</li><li><code>AsRef&lt;str&gt;</code> accepts anything that can be viewed as a &amp;str.</li></ul>",
"ex": "use std::convert::TryFrom;\nuse std::str::FromStr;\n\n#[derive(Debug, Clone, Copy, PartialEq)]\nstruct Cents(i64);\n\nimpl From<i64> for Cents {\n    fn from(c: i64) -> Self {\n        Cents(c)\n    }\n}\n\n#[derive(Debug)]\nstruct Sku(String);\n\nimpl TryFrom<&str> for Sku {\n    type Error = String;\n    fn try_from(s: &str) -> Result<Self, String> {\n        if s.starts_with(\"SKU-\") && s.len() == 8 {\n            Ok(Sku(s.to_string()))\n        } else {\n            Err(format!(\"bad sku {s:?}\"))\n        }\n    }\n}\n\nimpl FromStr for Cents {\n    type Err = String;\n    fn from_str(s: &str) -> Result<Self, String> {\n        let (d, c) = s.trim_start_matches('$').split_once('.').ok_or(\"missing cents\")?;\n        let d: i64 = d.parse().map_err(|_| \"bad dollars\")?;\n        let c: i64 = c.parse().map_err(|_| \"bad cents\")?;\n        Ok(Cents(d * 100 + c))\n    }\n}\n\nfn greet(name: impl Into<String>) -> String {\n    let n: String = name.into();\n    format!(\"hi {n}\")\n}\n\nfn main() {\n    let a = Cents::from(1299);\n    let b: Cents = 450.into();\n    println!(\"{:?} {:?}\", a, b);\n    println!(\"{:?} {:?}\", Sku::try_from(\"SKU-1042\"), Sku::try_from(\"SKU-1\"));\n    println!(\"{:?} {:?}\", \"$12.99\".parse::<Cents>(), \"12\".parse::<Cents>());\n    println!(\"{} {}\", greet(\"Ana\"), greet(String::from(\"Ben\")));\n}",
"task": "<p>Define <code>#[derive(Debug)] enum AppError { Parse(String), Range(i64) }</code> and implement <code>From&lt;std::num::ParseIntError&gt; for AppError</code> (storing the error's text) so <code>?</code> converts parse errors automatically. Write <code>fn parse_qty(s: &amp;str) -> Result&lt;i64, AppError&gt;</code> using <code>let n: i64 = s.trim().parse()?;</code> and returning <code>Range(n)</code> outside 1–99. Also implement <code>From&lt;(i64, i64)&gt; for Money</code> where <code>struct Money { cents: i64 }</code> builds from (dollars, cents). Print <code>Ok(3)</code>, <code>Err(Parse(\"invalid digit found in string\"))</code>, <code>Err(Range(150))</code> for <code>\" 3\"</code>, <code>\"4a\"</code>, <code>\"150\"</code>, then <code>1299</code> from <code>Money::from((12, 99)).cents</code> and <code>2050</code> from <code>let m: Money = (20, 50).into();</code>.</p>",
"st": "use std::num::ParseIntError;\n\nfn main() {\n\n}",
"ck": "assert(/impl\\s+From<ParseIntError>\\s+for\\s+AppError/.test(code), \"Implement From<ParseIntError> for AppError.\");\nassert(/\\.parse\\(\\)\\s*\\?/.test(code), \"Use .parse()? so the From conversion happens automatically.\");\nassert(/impl\\s+From<\\(i64,\\s*i64\\)>\\s+for\\s+Money/.test(code), \"Implement From<(i64, i64)> for Money.\");\nassert(out.trim() === \"Ok(3)\\nErr(Parse(\\\"invalid digit found in string\\\"))\\nErr(Range(150))\\n1299\\n2050\", \"Check the five lines.\");",
"h": "impl From<ParseIntError> for AppError { fn from(e: ParseIntError) -> Self { AppError::Parse(e.to_string()) } }",
"s": "use std::num::ParseIntError;\n\n#[derive(Debug)]\nenum AppError {\n    Parse(String),\n    Range(i64),\n}\n\nimpl From<ParseIntError> for AppError {\n    fn from(e: ParseIntError) -> Self {\n        AppError::Parse(e.to_string())\n    }\n}\n\nfn parse_qty(s: &str) -> Result<i64, AppError> {\n    let n: i64 = s.trim().parse()?;\n    if !(1..=99).contains(&n) {\n        return Err(AppError::Range(n));\n    }\n    Ok(n)\n}\n\nstruct Money {\n    cents: i64,\n}\n\nimpl From<(i64, i64)> for Money {\n    fn from((dollars, cents): (i64, i64)) -> Self {\n        Money { cents: dollars * 100 + cents }\n    }\n}\n\nfn main() {\n    for s in [\" 3\", \"4a\", \"150\"] {\n        println!(\"{:?}\", parse_qty(s));\n    }\n    println!(\"{}\", Money::from((12, 99)).cents);\n    let m: Money = (20, 50).into();\n    println!(\"{}\", m.cents);\n}",
"deeper": "<p>The <code>?</code> in parse_qty does three things: checks for Err, converts the ParseIntError into an AppError through your From impl, and returns it. That's why Rust error handling stays concise even with precise error types: write the From impls once, and every <code>?</code> uses them.</p>\n<p>Crates like <code>thiserror</code> generate these From impls and Display messages with derive macros; <code>anyhow</code> offers a single catch-all error type for applications (Level 4).</p>",
"terms": [
[
"From",
"A trait for infallible conversion into a type."
],
[
"Into",
"The mirror of From, provided automatically."
],
[
"TryFrom",
"Fallible conversion returning a Result."
],
[
"FromStr",
"The trait behind str::parse."
]
],
"mistakes": [
"Implementing Into instead of From.",
"Manually converting errors at every ? site.",
"Panicking in from() for invalid input (use TryFrom)."
],
"recap": [
"impl From<A> for B gives B::from(a) and a.into().",
"TryFrom/TryInto for fallible conversions.",
"FromStr enables .parse().",
"? converts errors via From."
],
"qs": [
{
"q": "What's printed?",
"w": "Into comes from From.",
"p": 1,
"c": "struct Meters(f64);\n\nimpl From<f64> for Meters {\n    fn from(x: f64) -> Self {\n        Meters(x)\n    }\n}\n\nfn main() {\n    let m: Meters = 2.5.into();\n    println!(\"{}\", m.0 * 2.0);\n}",
"a": "5"
},
{
"q": "Which trait should you implement to get both from() and into()?",
"w": "Into is blanket-implemented.",
"o": [
"From",
"Into",
"Both separately"
],
"a": 0
},
{
"q": "What's printed?",
"w": "TryFrom checks the range.",
"p": 1,
"c": "fn main() {\n    let r: Result<u8, _> = u8::try_from(300i32);\n    let s: Result<u8, _> = u8::try_from(200i32);\n    println!(\"{} {:?}\", r.is_err(), s);\n}",
"a": "true Ok(200)"
},
{
"q": "Which trait does str::parse::<T>() use?",
"w": "impl FromStr for T.",
"a": "FromStr"
},
{
"q": "How does ? convert a ParseIntError into your own error type?",
"w": "From conversion.",
"o": [
"Through an impl From<ParseIntError> for YourError",
"Automatically for any type",
"It can't"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Accepts &str and String.",
"p": 1,
"c": "fn shout(s: impl Into<String>) -> usize {\n    let s: String = s.into();\n    s.len()\n}\n\nfn main() {\n    println!(\"{} {}\", shout(\"hey\"), shout(String::from(\"hello\")));\n}",
"a": "3 5"
}
],
"exOut": "Cents(1299) Cents(450)\nOk(Sku(\"SKU-1042\")) Err(\"bad sku \\\"SKU-1\\\"\")\nOk(Cents(1299)) Err(\"missing cents\")\nhi Ana hi Ben"
},
{
"t": "Level project: an inventory tracker",
"m": 40,
"project": true,
"b": "<p>Rebuild the Go course's inventory tracker with Rust's collections, enums and traits. Each log line is <code>EVENT SKU QTY</code>: <code>recv</code>, <code>sell</code>, <code>adjust</code> (signed), or <code>count</code> (replaces). Requirements:</p>\n<ul><li>Parse each line into <code>enum Event { Recv(String, i64), Sell(String, i64), Adjust(String, i64), Count(String, i64) }</code> through <code>impl FromStr for Event</code> with <code>type Err = LogError</code>.</li><li><code>enum LogError { Malformed, UnknownEvent(String), BadQty(String), Insufficient { sku: String, want: i64, have: i64 } }</code> with Display matching the expected messages.</li><li><code>struct Inventory { stock: BTreeMap&lt;String, i64&gt;, sold: HashMap&lt;String, i64&gt; }</code> with <code>fn apply(&amp;mut self, e: Event) -&gt; Result&lt;(), LogError&gt;</code>; a failed sale changes nothing.</li><li>Report: stock in key order (BTreeMap), <code>LOW</code> under 5; the top 2 sellers by units, ties by SKU; and the error count.</li></ul>\n<p>The demo must print the same report as the Go version:</p>\n<pre><code>line 4: sell RICE 9: only 6 on hand\nline 7: unknown event \"restock\"\nline 9: bad quantity \"two\"\nMILK 3 LOW\nOATS 14\nRICE 6\nTEA 2 LOW\ntop sellers: OATS 8, MILK 7\n3 errors</code></pre>",
"ex": "use std::str::FromStr;\n\n#[derive(Debug)]\nenum Event {\n    Recv(String, i64),\n    Sell(String, i64),\n}\n\nimpl FromStr for Event {\n    type Err = String;\n    fn from_str(s: &str) -> Result<Self, String> {\n        let parts: Vec<&str> = s.split_whitespace().collect();\n        let [kind, sku, qty] = parts.as_slice() else {\n            return Err(\"malformed\".to_string());\n        };\n        let q: i64 = qty.parse().map_err(|_| format!(\"bad quantity {qty:?}\"))?;\n        match *kind {\n            \"recv\" => Ok(Event::Recv(sku.to_string(), q)),\n            \"sell\" => Ok(Event::Sell(sku.to_string(), q)),\n            other => Err(format!(\"unknown event {other:?}\")),\n        }\n    }\n}\n\nfn main() {\n    for line in [\"recv OATS 20\", \"sell TEA two\", \"restock TEA 4\"] {\n        println!(\"{:?}\", line.parse::<Event>());\n    }\n}",
"task": "<p>Implement the tracker for the log in the starter so the output matches exactly.</p>",
"st": "use std::collections::{BTreeMap, HashMap};\nuse std::fmt;\nuse std::str::FromStr;\n\nconst EVENTS: &str = \"recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2\";\n\nfn main() {\n\n}",
"ck": "assert(/impl\\s+FromStr\\s+for\\s+Event/.test(code), \"Parse events with impl FromStr for Event.\");\nassert(/enum\\s+LogError/.test(code) && /impl\\s+fmt::Display\\s+for\\s+LogError/.test(code), \"Define LogError with Display.\");\nassert(/BTreeMap<String,\\s*i64>/.test(code), \"Keep stock in a BTreeMap<String, i64>.\");\nassert(out.trim() === \"line 4: sell RICE 9: only 6 on hand\\nline 7: unknown event \\\"restock\\\"\\nline 9: bad quantity \\\"two\\\"\\nMILK 3 LOW\\nOATS 14\\nRICE 6\\nTEA 2 LOW\\ntop sellers: OATS 8, MILK 7\\n3 errors\", \"Check the report line by line.\");",
"h": "Event::Sell(sku, q) => { let have = *self.stock.get(&sku).unwrap_or(&0); if have < q { return Err(LogError::Insufficient { sku, want: q, have }); } ... }",
"s": "use std::collections::{BTreeMap, HashMap};\nuse std::fmt;\nuse std::str::FromStr;\n\nconst EVENTS: &str = \"recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2\";\n\nconst REORDER_POINT: i64 = 5;\n\nenum Event {\n    Recv(String, i64),\n    Sell(String, i64),\n    Adjust(String, i64),\n    Count(String, i64),\n}\n\nenum LogError {\n    Malformed,\n    UnknownEvent(String),\n    BadQty(String),\n    Insufficient { sku: String, want: i64, have: i64 },\n}\n\nimpl fmt::Display for LogError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            LogError::Malformed => write!(f, \"malformed\"),\n            LogError::UnknownEvent(e) => write!(f, \"unknown event {e:?}\"),\n            LogError::BadQty(q) => write!(f, \"bad quantity {q:?}\"),\n            LogError::Insufficient { sku, want, have } => write!(f, \"sell {sku} {want}: only {have} on hand\"),\n        }\n    }\n}\n\nimpl FromStr for Event {\n    type Err = LogError;\n    fn from_str(s: &str) -> Result<Self, LogError> {\n        let parts: Vec<&str> = s.split_whitespace().collect();\n        let [kind, sku, qty] = parts.as_slice() else {\n            return Err(LogError::Malformed);\n        };\n        let make: fn(String, i64) -> Event = match *kind {\n            \"recv\" => Event::Recv,\n            \"sell\" => Event::Sell,\n            \"adjust\" => Event::Adjust,\n            \"count\" => Event::Count,\n            other => return Err(LogError::UnknownEvent(other.to_string())),\n        };\n        let q: i64 = qty.parse().map_err(|_| LogError::BadQty(qty.to_string()))?;\n        Ok(make(sku.to_string(), q))\n    }\n}\n\n#[derive(Default)]\nstruct Inventory {\n    stock: BTreeMap<String, i64>,\n    sold: HashMap<String, i64>,\n}\n\nimpl Inventory {\n    fn apply(&mut self, e: Event) -> Result<(), LogError> {\n        match e {\n            Event::Recv(sku, q) | Event::Adjust(sku, q) => {\n                *self.stock.entry(sku).or_insert(0) += q;\n            }\n            Event::Count(sku, q) => {\n                self.stock.insert(sku, q);\n            }\n            Event::Sell(sku, q) => {\n                let have = *self.stock.get(&sku).unwrap_or(&0);\n                if have < q {\n                    return Err(LogError::Insufficient { sku, want: q, have });\n                }\n                self.stock.insert(sku.clone(), have - q);\n                *self.sold.entry(sku).or_insert(0) += q;\n            }\n        }\n        Ok(())\n    }\n}\n\nfn main() {\n    let mut inv = Inventory::default();\n    let mut errors = 0;\n    for (i, line) in EVENTS.lines().enumerate() {\n        let result = line.parse::<Event>().and_then(|e| inv.apply(e));\n        if let Err(e) = result {\n            println!(\"line {}: {e}\", i + 1);\n            errors += 1;\n        }\n    }\n    for (sku, qty) in &inv.stock {\n        if *qty < REORDER_POINT {\n            println!(\"{sku} {qty} LOW\");\n        } else {\n            println!(\"{sku} {qty}\");\n        }\n    }\n    let mut sellers: Vec<(&String, &i64)> = inv.sold.iter().collect();\n    sellers.sort_by(|a, b| b.1.cmp(a.1).then(a.0.cmp(b.0)));\n    let top: Vec<String> = sellers.iter().take(2).map(|(s, u)| format!(\"{s} {u}\")).collect();\n    println!(\"top sellers: {}\", top.join(\", \"));\n    println!(\"{errors} errors\");\n}",
"deeper": "<p>Note the dispatch: matching the event name to an enum constructor (<code>Event::Recv</code> is itself a function <code>fn(String, i64) -&gt; Event</code>) replaces Go's map of handler closures, and the compiler checks every event kind is handled in <code>apply</code>.</p>\n<p><code>parse().and_then(|e| inv.apply(e))</code> chains the two fallible steps into one Result, so parse errors and business errors are reported the same way. Stock lives in a BTreeMap for sorted output; <code>sold</code> is a HashMap, and the report sorts it explicitly with a tie-break, so the output never depends on hash order.</p>",
"terms": [
[
"FromStr",
"The trait enabling text.parse::<T>()."
],
[
"enum constructor as function",
"A tuple variant used as fn(args) -> Enum."
],
[
"and_then",
"Chains another fallible step onto a Result."
]
],
"mistakes": [
"Mutating stock before validating a sale.",
"Printing a HashMap for the report.",
"Stringly-typed errors with no structure."
],
"recap": [
"Parse with FromStr into an enum.",
"Error enum with Display.",
"BTreeMap for ordered stock.",
"Sort with explicit tie-breaks."
],
"mac": "<p>On your Mac, read events from standard input: <code>for line in std::io::stdin().lines() { let line = line?; ... }</code> with <code>fn main() -&gt; Result&lt;(), Box&lt;dyn std::error::Error&gt;&gt;</code>, and pipe a file in with <code>./main &lt; events.txt</code>.</p>",
"qs": [
{
"q": "What is OATS's final stock?",
"w": "20 − 8 + 2.",
"a": "14"
},
{
"q": "Why does stock use a BTreeMap?",
"w": "Ordered output.",
"o": [
"It iterates in sorted key order, giving a deterministic report",
"It's faster than HashMap",
"HashMap can't hold i64"
],
"a": 0
},
{
"q": "Which line's error comes from parsing rather than from apply?",
"w": "Parse errors versus business errors.",
"o": [
"line 7 (restock) and line 9 (two)",
"line 4 (sell RICE 9)",
"none"
],
"a": 0
},
{
"q": "What type is Event::Recv when used without arguments?",
"w": "Tuple variants are constructors.",
"o": [
"A function fn(String, i64) -> Event",
"A string",
"An integer tag"
],
"a": 0
},
{
"q": "How many errors does the log produce?",
"w": "Two parse errors and one failed sale.",
"a": "3"
},
{
"q": "How are ties between sellers broken?",
"w": "then(a.0.cmp(b.0)).",
"o": [
"By SKU, alphabetically",
"Randomly",
"By insertion order"
],
"a": 0
}
],
"exOut": "Ok(Recv(\"OATS\", 20))\nErr(\"bad quantity \\\"two\\\"\")\nErr(\"unknown event \\\"restock\\\"\")"
}
],
"predict": [
{
"c": "use std::collections::HashMap;\n\nfn main() {\n    let mut m = HashMap::new();\n    *m.entry(\"a\").or_insert(10) += 1;\n    *m.entry(\"a\").or_insert(10) += 1;\n    println!(\"{}\", m[\"a\"]);\n}",
"o": [
"12",
"11"
],
"a": "12",
"why": "Inserted once, incremented twice."
},
{
"c": "use std::collections::BTreeSet;\n\nfn main() {\n    let s: BTreeSet<i32> = [5, 1, 5, 3].into_iter().collect();\n    println!(\"{:?}\", s);\n}",
"o": [
"{1, 3, 5}",
"{5, 1, 3}"
],
"a": "{1, 3, 5}",
"why": "Unique and sorted."
},
{
"c": "trait T {\n    fn v(&self) -> i32 {\n        1\n    }\n}\n\nstruct A;\nstruct B;\n\nimpl T for A {}\nimpl T for B {\n    fn v(&self) -> i32 {\n        2\n    }\n}\n\nfn main() {\n    println!(\"{}{}\", A.v(), B.v());\n}",
"o": [
"12",
"11"
],
"a": "12",
"why": "B overrides the default."
},
{
"c": "fn biggest<T: PartialOrd + Copy>(a: T, b: T) -> T {\n    if a > b { a } else { b }\n}\n\nfn main() {\n    println!(\"{} {}\", biggest(3, 9), biggest(\"pear\", \"fig\"));\n}",
"o": [
"9 pear",
"9 fig"
],
"a": "9 pear",
"why": "\"pear\" > \"fig\" lexically."
},
{
"c": "use std::collections::VecDeque;\n\nfn main() {\n    let mut q = VecDeque::from(vec![1, 2, 3]);\n    q.push_front(0);\n    q.pop_back();\n    println!(\"{:?}\", q);\n}",
"o": [
"[0, 1, 2]",
"[1, 2, 3]"
],
"a": "[0, 1, 2]",
"why": "Front added, back removed."
},
{
"c": "struct W(i32);\n\nimpl From<i32> for W {\n    fn from(x: i32) -> Self {\n        W(x * 10)\n    }\n}\n\nfn main() {\n    let w: W = 4.into();\n    println!(\"{}\", w.0);\n}",
"o": [
"40",
"4"
],
"a": "40",
"why": "from multiplies."
},
{
"c": "fn main() {\n    let r: Result<i32, _> = \"  7\".parse::<i32>();\n    println!(\"{}\", r.is_ok());\n}",
"o": [
"false",
"true"
],
"a": "false",
"why": "parse doesn't trim."
},
{
"c": "trait Area {\n    fn area(&self) -> f64;\n}\n\nstruct Sq(f64);\n\nimpl Area for Sq {\n    fn area(&self) -> f64 {\n        self.0 * self.0\n    }\n}\n\nfn main() {\n    let shapes: Vec<Box<dyn Area>> = vec![Box::new(Sq(2.0)), Box::new(Sq(3.0))];\n    let t: f64 = shapes.iter().map(|s| s.area()).sum();\n    println!(\"{t}\");\n}",
"o": [
"13",
"25"
],
"a": "13",
"why": "4 + 9."
},
{
"c": "use std::collections::BTreeMap;\n\nfn main() {\n    let mut m = BTreeMap::new();\n    for (k, v) in [(3, \"c\"), (1, \"a\"), (2, \"b\")] {\n        m.insert(k, v);\n    }\n    println!(\"{:?}\", m.values().collect::<Vec<_>>());\n}",
"o": [
"[\"a\", \"b\", \"c\"]",
"[\"c\", \"a\", \"b\"]"
],
"a": "[\"a\", \"b\", \"c\"]",
"why": "Values in key order."
},
{
"c": "use std::collections::HashSet;\n\nfn main() {\n    let mut seen = HashSet::new();\n    let dups: Vec<i32> = [1, 2, 1, 3, 2].into_iter().filter(|x| !seen.insert(*x)).collect();\n    println!(\"{:?}\", dups);\n}",
"o": [
"[1, 2]",
"[1, 2, 3]"
],
"a": "[1, 2]",
"why": "insert returns false for repeats."
}
],
"bugs": [
{
"c": "use std::collections::HashMap;\n\nfn main() {\n    let mut stock: HashMap<&str, i32> = HashMap::new();\n    stock.insert(\"oats\", 5);\n    if !stock.contains_key(\"oats\") {\n        stock.insert(\"oats\", 0);\n    }\n    stock.insert(\"oats\", 3);\n    println!(\"{}\", stock[\"oats\"]);\n}",
"o": "8",
"tip": "insert overwrites the 5 instead of adding. Use the entry API to add.",
"fix": "use std::collections::HashMap;\n\nfn main() {\n    let mut stock: HashMap<&str, i32> = HashMap::new();\n    stock.insert(\"oats\", 5);\n    *stock.entry(\"oats\").or_insert(0) += 3;\n    println!(\"{}\", stock[\"oats\"]);\n}"
},
{
"c": "use std::collections::HashMap;\n\nfn main() {\n    let prices: HashMap<&str, i32> = [(\"oats\", 349)].into_iter().collect();\n    let tea = prices[\"tea\"];\n    println!(\"{tea}\");\n}",
"o": "0",
"tip": "Indexing a missing key panics. Use get with a default.",
"fix": "use std::collections::HashMap;\n\nfn main() {\n    let prices: HashMap<&str, i32> = [(\"oats\", 349)].into_iter().collect();\n    let tea = prices.get(\"tea\").copied().unwrap_or(0);\n    println!(\"{tea}\");\n}"
},
{
"c": "use std::collections::BinaryHeap;\n\nfn main() {\n    let mut waits = BinaryHeap::new();\n    for w in [12, 3, 7] {\n        waits.push(w);\n    }\n    println!(\"shortest wait first: {:?}\", waits.pop());\n}",
"o": "shortest wait first: Some(3)",
"tip": "BinaryHeap is a max-heap and pops 12. Wrap values in Reverse for smallest first.",
"fix": "use std::cmp::Reverse;\nuse std::collections::BinaryHeap;\n\nfn main() {\n    let mut waits = BinaryHeap::new();\n    for w in [12, 3, 7] {\n        waits.push(Reverse(w));\n    }\n    println!(\"shortest wait first: {:?}\", waits.pop().map(|Reverse(w)| w));\n}"
},
{
"c": "trait Fee {\n    fn fee(&self) -> i64 {\n        299\n    }\n}\n\nstruct Rush;\n\nimpl Fee for Rush {}\n\nfn main() {\n    println!(\"rush fee {}\", Rush.fee());\n}",
"o": "rush fee 499",
"tip": "Rush relies on the default 299 instead of overriding it. Implement fee for Rush.",
"fix": "trait Fee {\n    fn fee(&self) -> i64 {\n        299\n    }\n}\n\nstruct Rush;\n\nimpl Fee for Rush {\n    fn fee(&self) -> i64 {\n        499\n    }\n}\n\nfn main() {\n    println!(\"rush fee {}\", Rush.fee());\n}"
},
{
"c": "fn largest<T: PartialOrd + Copy>(v: &[T]) -> T {\n    let mut best = v[0];\n    for &x in v {\n        if x < best {\n            best = x;\n        }\n    }\n    best\n}\n\nfn main() {\n    println!(\"{}\", largest(&[3, 9, 4]));\n}",
"o": "9",
"tip": "The comparison is reversed, so this finds the smallest. Use x > best.",
"fix": "fn largest<T: PartialOrd + Copy>(v: &[T]) -> T {\n    let mut best = v[0];\n    for &x in v {\n        if x > best {\n            best = x;\n        }\n    }\n    best\n}\n\nfn main() {\n    println!(\"{}\", largest(&[3, 9, 4]));\n}"
},
{
"c": "use std::collections::HashSet;\n\nfn main() {\n    let mon: HashSet<&str> = [\"Ana\", \"Ben\", \"Cy\"].into_iter().collect();\n    let tue: HashSet<&str> = [\"Ben\", \"Cy\", \"Dee\"].into_iter().collect();\n    let both = mon.union(&tue).count();\n    println!(\"{both} worked both days\");\n}",
"o": "2 worked both days",
"tip": "union gives everyone who worked either day (4). Use intersection.",
"fix": "use std::collections::HashSet;\n\nfn main() {\n    let mon: HashSet<&str> = [\"Ana\", \"Ben\", \"Cy\"].into_iter().collect();\n    let tue: HashSet<&str> = [\"Ben\", \"Cy\", \"Dee\"].into_iter().collect();\n    let both = mon.intersection(&tue).count();\n    println!(\"{both} worked both days\");\n}"
},
{
"c": "use std::collections::HashMap;\n\nfn main() {\n    let sold: HashMap<&str, i32> = [(\"MILK\", 4), (\"OATS\", 9), (\"TEA\", 1)].into_iter().collect();\n    let mut v: Vec<_> = sold.iter().collect();\n    v.sort_by(|a, b| a.1.cmp(b.1));\n    println!(\"best seller {}\", v[0].0);\n}",
"o": "best seller OATS",
"tip": "The sort is ascending, so the worst seller comes first. Compare b to a.",
"fix": "use std::collections::HashMap;\n\nfn main() {\n    let sold: HashMap<&str, i32> = [(\"MILK\", 4), (\"OATS\", 9), (\"TEA\", 1)].into_iter().collect();\n    let mut v: Vec<_> = sold.iter().collect();\n    v.sort_by(|a, b| b.1.cmp(a.1).then(a.0.cmp(b.0)));\n    println!(\"best seller {}\", v[0].0);\n}"
},
{
"c": "struct Cents(i64);\n\nimpl From<f64> for Cents {\n    fn from(d: f64) -> Self {\n        Cents((d * 100.0) as i64)\n    }\n}\n\nfn main() {\n    let c: Cents = 4.35.into();\n    println!(\"{}\", c.0);\n}",
"o": "435",
"tip": "as truncates 434.999…; round before converting.",
"fix": "struct Cents(i64);\n\nimpl From<f64> for Cents {\n    fn from(d: f64) -> Self {\n        Cents((d * 100.0).round() as i64)\n    }\n}\n\nfn main() {\n    let c: Cents = 4.35.into();\n    println!(\"{}\", c.0);\n}"
}
]
});
