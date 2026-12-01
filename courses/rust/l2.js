/* generated from course-src/rust/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Structs, enums and pattern matching",
"blurb": "Modelling data the Rust way: structs with impl blocks and methods, enums that carry data, pattern matching in depth (destructuring, if let, let-else, matches!), Option and Result with their combinators and the ? operator, and deriving and implementing traits like Debug, Display and PartialEq, ending with a loyalty-points account.",
"lessons": [
{
"t": "Structs and methods",
"m": 14,
"b": "<p>A <strong>struct</strong> groups named fields; an <code>impl</code> block gives it methods and associated functions:</p>\n<pre><code>#[derive(Debug, Clone)]\nstruct Order {\n    id: u32,\n    driver: String,\n    cents: i64,\n}\n\nimpl Order {\n    fn new(id: u32, driver: &amp;str, cents: i64) -&gt; Self {   // associated function (constructor)\n        Self { id, driver: driver.to_string(), cents }     // field init shorthand\n    }\n    fn dollars(&amp;self) -&gt; f64 { self.cents as f64 / 100.0 }   // reads self\n    fn add_tip(&amp;mut self, c: i64) { self.cents += c; }        // modifies self\n    fn into_driver(self) -&gt; String { self.driver }             // consumes self\n}\n\nlet mut o = Order::new(7, \"Ana\", 2450);\no.add_tip(200);</code></pre>\n<ul><li><code>&amp;self</code>, <code>&amp;mut self</code> and <code>self</code> follow the borrowing rules from Level 1.</li><li><code>Self</code> means \"this type\". <code>new</code> is a convention, not a keyword.</li><li>Struct update syntax: <code>Order { cents: 0, ..o.clone() }</code>.</li><li>Tuple structs (<code>struct Cents(i64);</code>) give a name to a single value: a <strong>newtype</strong>.</li><li>Fields are private outside their module unless marked <code>pub</code> (Level 4).</li><li><code>#[derive(Debug)]</code> makes <code>{:?}</code> work; <code>{:#?}</code> pretty-prints.</li></ul>",
"ex": "#[derive(Debug, Clone)]\nstruct Order {\n    id: u32,\n    driver: String,\n    cents: i64,\n}\n\nimpl Order {\n    fn new(id: u32, driver: &str, cents: i64) -> Self {\n        Self { id, driver: driver.to_string(), cents }\n    }\n    fn dollars(&self) -> f64 {\n        self.cents as f64 / 100.0\n    }\n    fn add_tip(&mut self, c: i64) {\n        self.cents += c;\n    }\n    fn into_driver(self) -> String {\n        self.driver\n    }\n}\n\nstruct Cents(i64);\n\nfn main() {\n    let mut o = Order::new(7, \"Ana\", 2450);\n    o.add_tip(200);\n    println!(\"{} {:.2}\", o.id, o.dollars());\n    println!(\"{:?}\", o);\n    let refund = Order { cents: -500, ..o.clone() };\n    println!(\"{} {}\", refund.cents, refund.driver);\n    let c = Cents(1999);\n    println!(\"{}\", c.0 / 100);\n    let name = o.into_driver();\n    println!(\"{name}\");\n}",
"task": "<p>Define <code>#[derive(Debug)] struct GiftCard { code: String, balance: i64 }</code> with: <code>fn new(code: &amp;str) -> Self</code> (balance 0), <code>fn load(&amp;mut self, cents: i64)</code>, <code>fn spend(&amp;mut self, cents: i64) -> bool</code> (false and no change if insufficient), and <code>fn balance(&amp;self) -> i64</code>. Load 5000, spend 1250 (true), spend 4000 (false), load 500, then print <code>true false</code> and <code>GC-77 4250</code>, and finally the card with <code>{:?}</code>: <code>GiftCard { code: \"GC-77\", balance: 4250 }</code>.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/#\\[derive\\(Debug\\)\\]\\s*struct\\s+GiftCard/.test(code), \"Derive Debug on GiftCard.\");\nassert(/fn\\s+spend\\s*\\(\\s*&mut\\s+self/.test(code) && /fn\\s+balance\\s*\\(\\s*&self\\s*\\)/.test(code), \"spend takes &mut self; balance takes &self.\");\nassert(out.trim() === \"true false\\nGC-77 4250\\nGiftCard { code: \\\"GC-77\\\", balance: 4250 }\", \"Check the three lines.\");",
"h": "fn spend(&mut self, cents: i64) -> bool { if cents > self.balance { return false; } self.balance -= cents; true }",
"s": "#[derive(Debug)]\nstruct GiftCard {\n    code: String,\n    balance: i64,\n}\n\nimpl GiftCard {\n    fn new(code: &str) -> Self {\n        Self { code: code.to_string(), balance: 0 }\n    }\n    fn load(&mut self, cents: i64) {\n        self.balance += cents;\n    }\n    fn spend(&mut self, cents: i64) -> bool {\n        if cents > self.balance {\n            return false;\n        }\n        self.balance -= cents;\n        true\n    }\n    fn balance(&self) -> i64 {\n        self.balance\n    }\n}\n\nfn main() {\n    let mut card = GiftCard::new(\"GC-77\");\n    card.load(5000);\n    let a = card.spend(1250);\n    let b = card.spend(4000);\n    card.load(500);\n    println!(\"{a} {b}\");\n    println!(\"{} {}\", card.code, card.balance());\n    println!(\"{:?}\", card);\n}",
"deeper": "<p>A field and a method can share a name (<code>balance</code>): <code>card.balance</code> is the field, <code>card.balance()</code> the method. Getters named after the field, without <code>get_</code>, are the Rust convention.</p>\n<p>Rust has no constructors in the language: <code>GiftCard::new</code> is an ordinary associated function. Because fields can be private, a module can force every GiftCard to be created through <code>new</code>, guaranteeing invariants.</p>",
"terms": [
[
"struct",
"A type grouping named fields."
],
[
"impl block",
"Where a type's methods and associated functions are defined."
],
[
"&self / &mut self / self",
"Method receivers that borrow, borrow mutably, or consume."
],
[
"associated function",
"A function in an impl without self, called Type::name()."
],
[
"newtype",
"A tuple struct wrapping one value to give it a distinct type."
]
],
"mistakes": [
"&self on a method that needs to modify (compile error).",
"Forgetting derive(Debug) before printing with {:?}.",
"Taking self by value and losing the struct after one call."
],
"recap": [
"struct + impl.",
"new as a convention.",
"&self, &mut self, self.",
"derive(Debug, Clone)."
],
"qs": [
{
"q": "What's printed?",
"w": "Two increments.",
"p": 1,
"c": "struct Counter {\n    n: u32,\n}\n\nimpl Counter {\n    fn inc(&mut self) -> u32 {\n        self.n += 1;\n        self.n\n    }\n}\n\nfn main() {\n    let mut c = Counter { n: 0 };\n    c.inc();\n    println!(\"{}\", c.inc());\n}",
"a": "2"
},
{
"q": "How do you call an associated function named new on type Order?",
"w": ":: for associated functions.",
"o": [
"Order::new(...)",
"Order.new(...)",
"new Order(...)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Derived Debug output.",
"p": 1,
"c": "#[derive(Debug)]\nstruct P {\n    x: i32,\n    y: i32,\n}\n\nfn main() {\n    println!(\"{:?}\", P { x: 1, y: 2 });\n}",
"a": "P { x: 1, y: 2 }"
},
{
"q": "Which receiver lets a method consume the struct?",
"w": "Ownership moves into the method.",
"o": [
"self",
"&self",
"&mut self"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Tuple-struct field .0.",
"p": 1,
"c": "struct Meters(f64);\n\nfn main() {\n    let m = Meters(2.5);\n    println!(\"{}\", m.0 * 2.0);\n}",
"a": "5"
},
{
"q": "What does Self refer to inside an impl block?",
"w": "impl Order: Self is Order.",
"a": [
"the type being implemented",
"the implementing type"
]
}
],
"exOut": "7 26.50\nOrder { id: 7, driver: \"Ana\", cents: 2650 }\n-500 Ana\n19\nAna"
},
{
"t": "Enums with data",
"m": 14,
"b": "<p>Rust enums are far more powerful than in C or Java: each variant can carry its own data. They're how Rust models \"one of several kinds of thing\":</p>\n<pre><code>enum Payment {\n    Cash,\n    Card { last4: String, cents: i64 },\n    GiftCard(String, i64),\n}\n\nfn describe(p: &amp;Payment) -&gt; String {\n    match p {\n        Payment::Cash =&gt; \"cash\".to_string(),\n        Payment::Card { last4, cents } =&gt; format!(\"card {last4} {cents}\"),\n        Payment::GiftCard(code, cents) =&gt; format!(\"gift {code} {cents}\"),\n    }\n}</code></pre>\n<ul><li>A value is exactly one variant at a time, and <code>match</code> must handle every variant, so adding a variant later flags every place that needs updating.</li><li>Enums can have methods via <code>impl</code>, like structs.</li><li>This replaces class hierarchies for many uses: a fixed set of variants with different data.</li><li>The standard library's two most important types are enums: <code>Option&lt;T&gt;</code> (<code>Some(T)</code> / <code>None</code>) and <code>Result&lt;T, E&gt;</code> (<code>Ok(T)</code> / <code>Err(E)</code>).</li><li><code>use Payment::*;</code> lets you write variants without the prefix (use sparingly).</li></ul>",
"ex": "#[derive(Debug)]\nenum Payment {\n    Cash,\n    Card { last4: String, cents: i64 },\n    GiftCard(String, i64),\n}\n\nimpl Payment {\n    fn amount(&self) -> i64 {\n        match self {\n            Payment::Cash => 0,\n            Payment::Card { cents, .. } => *cents,\n            Payment::GiftCard(_, cents) => *cents,\n        }\n    }\n}\n\nfn describe(p: &Payment) -> String {\n    match p {\n        Payment::Cash => \"cash\".to_string(),\n        Payment::Card { last4, cents } => format!(\"card {last4} for {cents}\"),\n        Payment::GiftCard(code, cents) => format!(\"gift card {code} for {cents}\"),\n    }\n}\n\nfn main() {\n    let payments = vec![\n        Payment::Card { last4: \"4417\".to_string(), cents: 2450 },\n        Payment::Cash,\n        Payment::GiftCard(\"GC-9\".to_string(), 1000),\n    ];\n    for p in &payments {\n        println!(\"{} ({})\", describe(p), p.amount());\n    }\n    let total: i64 = payments.iter().map(|p| p.amount()).sum();\n    println!(\"total {total}\");\n    println!(\"{:?}\", payments[1]);\n}",
"task": "<p>Model order status with <code>enum Status { Placed, Picking { picker: String }, OutForDelivery { driver: String, eta_min: u32 }, Delivered, Cancelled(String) }</code>. Write <code>fn message(s: &amp;Status) -> String</code> using a match that destructures each variant, and <code>fn is_active(s: &amp;Status) -> bool</code> (true for Placed, Picking and OutForDelivery). Print the messages for the five statuses in the starter, then how many are active:</p>\n<pre><code>order placed\nAna is picking your order\nBen arrives in 12 min\ndelivered\ncancelled: out of stock\n3 active</code></pre>",
"st": "fn main() {\n    let statuses = vec![\n        Status::Placed,\n        Status::Picking { picker: \"Ana\".to_string() },\n        Status::OutForDelivery { driver: \"Ben\".to_string(), eta_min: 12 },\n        Status::Delivered,\n        Status::Cancelled(\"out of stock\".to_string()),\n    ];\n\n}",
"ck": "assert(/enum\\s+Status/.test(code) && /OutForDelivery\\s*\\{\\s*driver/.test(code), \"Define the Status enum with data.\");\nassert(/match\\s+\\w+\\s*\\{/.test(code), \"Use match.\");\nassert(out.trim() === \"order placed\\nAna is picking your order\\nBen arrives in 12 min\\ndelivered\\ncancelled: out of stock\\n3 active\", \"Check the six lines.\");",
"h": "Status::OutForDelivery { driver, eta_min } => format!(\"{driver} arrives in {eta_min} min\"),",
"s": "enum Status {\n    Placed,\n    Picking { picker: String },\n    OutForDelivery { driver: String, eta_min: u32 },\n    Delivered,\n    Cancelled(String),\n}\n\nfn message(s: &Status) -> String {\n    match s {\n        Status::Placed => \"order placed\".to_string(),\n        Status::Picking { picker } => format!(\"{picker} is picking your order\"),\n        Status::OutForDelivery { driver, eta_min } => format!(\"{driver} arrives in {eta_min} min\"),\n        Status::Delivered => \"delivered\".to_string(),\n        Status::Cancelled(reason) => format!(\"cancelled: {reason}\"),\n    }\n}\n\nfn is_active(s: &Status) -> bool {\n    match s {\n        Status::Placed | Status::Picking { .. } | Status::OutForDelivery { .. } => true,\n        Status::Delivered | Status::Cancelled(_) => false,\n    }\n}\n\nfn main() {\n    let statuses = vec![\n        Status::Placed,\n        Status::Picking { picker: \"Ana\".to_string() },\n        Status::OutForDelivery { driver: \"Ben\".to_string(), eta_min: 12 },\n        Status::Delivered,\n        Status::Cancelled(\"out of stock\".to_string()),\n    ];\n    for s in &statuses {\n        println!(\"{}\", message(s));\n    }\n    let active = statuses.iter().filter(|s| is_active(s)).count();\n    println!(\"{active} active\");\n}",
"deeper": "<p>Listing every variant in <code>is_active</code> (rather than ending with <code>_ =&gt; false</code>) is deliberate: if someone adds <code>Status::Refunded</code>, the compiler forces a decision about whether it's active. A wildcard would silently classify it as inactive.</p>\n<p>With an enum like this, invalid states can't be represented: a Delivered order simply has no driver field to be stale. \"Make illegal states unrepresentable\" is a core Rust design habit.</p>",
"terms": [
[
"enum",
"A type whose value is one of several variants, each optionally with data."
],
[
"variant",
"One alternative of an enum."
],
[
"algebraic data type",
"A type built from \"one of\" (enums) and \"all of\" (structs) combinations."
],
[
".. in patterns",
"Ignores the remaining fields."
]
],
"mistakes": [
"Catch-all _ arms that hide new variants.",
"Boolean flags and optional fields instead of an enum.",
"Forgetting the Type:: prefix on variants."
],
"recap": [
"enum E { A, B(T), C { f: T } }.",
"match destructures variants.",
"Exhaustive by default.",
"Option and Result are enums."
],
"qs": [
{
"q": "What's printed?",
"w": "Each variant has its own data.",
"p": 1,
"c": "enum Shape {\n    Square(f64),\n    Rect(f64, f64),\n}\n\nfn area(s: &Shape) -> f64 {\n    match s {\n        Shape::Square(a) => a * a,\n        Shape::Rect(w, h) => w * h,\n    }\n}\n\nfn main() {\n    println!(\"{} {}\", area(&Shape::Square(3.0)), area(&Shape::Rect(2.0, 5.0)));\n}",
"a": "9 10"
},
{
"q": "What happens if a match on an enum omits a variant and has no _ arm?",
"w": "Exhaustive.",
"o": [
"Compile error",
"That variant is ignored at run time",
"Run-time panic"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Derived Debug prints the variant name.",
"p": 1,
"c": "#[derive(Debug)]\nenum Light {\n    Red,\n    Green,\n}\n\nfn main() {\n    let l = Light::Green;\n    println!(\"{:?}\", l);\n}",
"a": "Green"
},
{
"q": "Which standard enum represents success or failure?",
"w": "Ok(T) or Err(E).",
"a": [
"Result",
"Result<T, E>"
]
},
{
"q": "What's the design benefit of enums with data?",
"w": "Make illegal states unrepresentable.",
"o": [
"Invalid combinations of fields can't be represented",
"They use less memory than structs always",
"They allow inheritance"
],
"a": 0
},
{
"q": "What's printed?",
"w": "if let destructures one variant.",
"p": 1,
"c": "enum Cmd {\n    Scan { sku: String, qty: u32 },\n    Pay,\n}\n\nfn main() {\n    let c = Cmd::Scan { sku: \"OATS\".to_string(), qty: 2 };\n    if let Cmd::Scan { sku, qty } = c {\n        println!(\"{sku} x{qty}\");\n    }\n    let _ = Cmd::Pay;\n}",
"a": "OATS x2"
}
],
"exOut": "card 4417 for 2450 (2450)\ncash (0)\ngift card GC-9 for 1000 (1000)\ntotal 3450\nCash"
},
{
"t": "Patterns in depth",
"m": 12,
"b": "<p>Patterns appear in <code>match</code>, <code>let</code>, <code>if let</code>, <code>while let</code>, function parameters and <code>for</code> loops:</p>\n<pre><code>let (dollars, cents) = (12, 99);                  // tuple destructuring\nlet Order { id, cents, .. } = order;              // struct destructuring\nif let Some(p) = prices.get(\"OATS\") { ... }       // one pattern, else ignore\nlet Some(p) = prices.get(sku) else { return; };   // let-else: bind or bail out\nwhile let Some(job) = queue.pop() { ... }         // loop until the pattern fails\nmatch (rush, miles) {                            // match on tuples\n    (true, 0..=2) =&gt; 499,\n    (true, _) =&gt; 699,\n    (false, m) if m &gt; 10 =&gt; 799,\n    (false, _) =&gt; 299,\n}\nmatches!(status, Status::Placed | Status::Picking { .. })   // pattern test as bool\nn @ 1..=9 =&gt; ...                                 // bind a name to a matched value</code></pre>\n<ul><li>Use <code>_</code> to ignore a value, <code>..</code> to ignore the rest, <code>ref</code>/<code>&amp;</code> to control borrowing (usually inferred).</li><li>Matching on a reference automatically binds references (\"match ergonomics\").</li></ul>",
"ex": "struct Order {\n    id: u32,\n    cents: i64,\n    rush: bool,\n}\n\nfn fee(rush: bool, miles: u32) -> u32 {\n    match (rush, miles) {\n        (true, 0..=2) => 499,\n        (true, _) => 699,\n        (false, m) if m > 10 => 799,\n        (false, _) => 299,\n    }\n}\n\nfn size(n: u32) -> String {\n    match n {\n        0 => \"none\".to_string(),\n        n @ 1..=9 => format!(\"small ({n})\"),\n        _ => \"large\".to_string(),\n    }\n}\n\nfn main() {\n    let o = Order { id: 7, cents: 2450, rush: true };\n    let Order { id, cents, .. } = o;\n    println!(\"{id} {cents} {}\", o.rush);\n    println!(\"{} {} {} {}\", fee(true, 1), fee(true, 5), fee(false, 12), fee(false, 3));\n    println!(\"{} {} {}\", size(0), size(4), size(40));\n    let mut stack = vec![1, 2, 3];\n    while let Some(top) = stack.pop() {\n        print!(\"{top} \");\n    }\n    println!();\n    let code = \"SKU-1042\";\n    let Some((_, num)) = code.split_once('-') else {\n        println!(\"bad code\");\n        return;\n    };\n    println!(\"{num} {}\", matches!(num.len(), 3..=5));\n}",
"task": "<p>Parse scanner commands with patterns. Each line is split into words with <code>split_whitespace</code> and collected into a <code>Vec&lt;&amp;str&gt;</code>; match on the slice with slice patterns: <code>[\"scan\", sku, qty]</code> (parse qty with <code>let Ok(q) = qty.parse::&lt;u32&gt;() else { ... }</code>), <code>[\"coupon\", code]</code>, <code>[\"pay\"]</code>, <code>[]</code> (blank line: skip silently), and anything else. Print for the starter's lines:</p>\n<pre><code>scan OATS x2\nbad quantity: two\ncoupon SAVE10\npay\nunknown: refund 7 now</code></pre>",
"st": "fn main() {\n    let lines = [\"scan OATS 2\", \"scan TEA two\", \"coupon SAVE10\", \"\", \"pay\", \"refund 7 now\"];\n\n}",
"ck": "assert(/\\[\\s*\"scan\"\\s*,\\s*sku\\s*,\\s*qty\\s*\\]/.test(code), \"Match the slice pattern [\\\"scan\\\", sku, qty].\");\nassert(/let\\s+Ok\\(\\w+\\)\\s*=\\s*[^;]*else/.test(code), \"Use let-else to parse the quantity.\");\nassert(/\\[\\s*\\]\\s*=>/.test(code), \"Handle the empty line with [] =>.\");\nassert(out.trim() === \"scan OATS x2\\nbad quantity: two\\ncoupon SAVE10\\npay\\nunknown: refund 7 now\", \"Check the five lines.\");",
"h": "match words.as_slice() { [\"scan\", sku, qty] => { ... } [\"coupon\", code] => ..., [\"pay\"] => ..., [] => {}, _ => ... }",
"s": "fn main() {\n    let lines = [\"scan OATS 2\", \"scan TEA two\", \"coupon SAVE10\", \"\", \"pay\", \"refund 7 now\"];\n    for line in lines {\n        let words: Vec<&str> = line.split_whitespace().collect();\n        match words.as_slice() {\n            [\"scan\", sku, qty] => {\n                let Ok(q) = qty.parse::<u32>() else {\n                    println!(\"bad quantity: {qty}\");\n                    continue;\n                };\n                println!(\"scan {sku} x{q}\");\n            }\n            [\"coupon\", code] => println!(\"coupon {code}\"),\n            [\"pay\"] => println!(\"pay\"),\n            [] => {}\n            _ => println!(\"unknown: {line}\"),\n        }\n    }\n}",
"deeper": "<p>Slice patterns check length and contents at once: <code>[\"scan\", sku, qty]</code> matches only three-word commands starting with \"scan\". There's also <code>[first, rest @ ..]</code> to split off the head of a slice, which is handy for recursive processing.</p>\n<p>This style of command parser (split, then match the shape) is how many Rust command-line tools handle subcommands before reaching for a library like clap.</p>",
"terms": [
[
"destructuring",
"Pulling a compound value apart into names with a pattern."
],
[
"if let",
"Runs a block when one pattern matches."
],
[
"while let",
"Loops while a pattern keeps matching."
],
[
"matches!",
"A macro returning whether a value matches a pattern."
],
[
"slice pattern",
"A pattern like [a, b] or [first, ..] over a slice."
]
],
"mistakes": [
"Long if/else chains where a match on a tuple is clearer.",
"Forgetting that slice patterns check exact length.",
"Using unwrap() instead of let-else for expected failures."
],
"recap": [
"let, if let, let-else, while let, match.",
"Tuples, structs, enums and slices destructure.",
"Guards and @ bindings.",
"matches! for boolean tests."
],
"qs": [
{
"q": "What's printed?",
"w": "First matching arm.",
"p": 1,
"c": "fn main() {\n    let pair = (3, -3);\n    let s = match pair {\n        (x, y) if x + y == 0 => \"opposites\",\n        (x, _) if x > 0 => \"positive first\",\n        _ => \"other\",\n    };\n    println!(\"{s}\");\n}",
"a": "opposites"
},
{
"q": "What does matches!(x, 1..=5) return?",
"w": "A pattern test.",
"o": [
"A bool",
"An Option",
"The matched value"
],
"a": 0
},
{
"q": "What's printed?",
"w": ".. matches the middle.",
"p": 1,
"c": "fn main() {\n    let v = vec![10, 20, 30];\n    match v.as_slice() {\n        [first, .., last] => println!(\"{first} {last}\"),\n        _ => println!(\"short\"),\n    }\n}",
"a": "10 30"
},
{
"q": "What's printed?",
"w": "pop takes from the end.",
"p": 1,
"c": "fn main() {\n    let mut q = vec![\"a\", \"b\"];\n    let mut out = String::new();\n    while let Some(x) = q.pop() {\n        out.push_str(x);\n    }\n    println!(\"{out}\");\n}",
"a": "ba"
},
{
"q": "Which construct binds a pattern or runs an else block that must leave the scope?",
"w": "let Some(x) = opt else { return };",
"a": [
"let-else",
"let else"
]
},
{
"q": "What does @ do in n @ 1..=9?",
"w": "Binding plus pattern.",
"o": [
"Binds the matched value to n while testing the range",
"Multiplies n by the range",
"Makes n mutable"
],
"a": 0
}
],
"exOut": "7 2450 true\n499 699 799 299\nnone small (4) large\n3 2 1 \n1042 true"
},
{
"t": "Option in depth",
"m": 12,
"b": "<p><code>Option&lt;T&gt;</code> replaces null: a value is <code>Some(v)</code> or <code>None</code>, and the compiler won't let you use the <code>T</code> until you've handled <code>None</code>.</p>\n<pre><code>let price: Option&lt;i64&gt; = catalog.get(\"OATS\").copied();\nmatch price { Some(p) =&gt; ..., None =&gt; ... }\nprice.unwrap_or(0)                  // default\nprice.map(|p| p * 2)                // transform the inside, keep None as None\nprice.and_then(|p| discount(p))     // chain another Option-returning step\nprice.filter(|&amp;p| p &gt; 0)\nprice.ok_or(\"missing price\")?       // convert to Result\nprice.is_some(); price.is_none()\nprice.unwrap()                      // panics on None: only when None is a bug\nprice.expect(\"catalog always has OATS\")   // like unwrap, with a message</code></pre>\n<ul><li>Inside a function returning <code>Option</code>, <code>?</code> on an Option returns <code>None</code> early.</li><li><code>if let Some(p) = price</code> and <code>let Some(p) = price else {...}</code> are the common ways to unpack.</li><li><code>.as_ref()</code> turns <code>&amp;Option&lt;T&gt;</code> into <code>Option&lt;&amp;T&gt;</code>, useful to look without moving.</li><li>Prefer combinators and pattern matching to <code>unwrap</code>; reserve <code>unwrap</code>/<code>expect</code> for cases where None would be a programming error.</li></ul>",
"ex": "fn find_price(sku: &str) -> Option<i64> {\n    match sku {\n        \"OATS\" => Some(349),\n        \"TEA\" => Some(450),\n        _ => None,\n    }\n}\n\nfn line_total(sku: &str, qty: i64) -> Option<i64> {\n    let p = find_price(sku)?;\n    Some(p * qty)\n}\n\nfn main() {\n    println!(\"{:?} {:?}\", find_price(\"OATS\"), find_price(\"COFFEE\"));\n    println!(\"{}\", find_price(\"COFFEE\").unwrap_or(0));\n    println!(\"{:?}\", find_price(\"TEA\").map(|p| p * 2));\n    println!(\"{:?}\", find_price(\"TEA\").filter(|&p| p > 500));\n    println!(\"{:?} {:?}\", line_total(\"OATS\", 3), line_total(\"X\", 3));\n    let r: Result<i64, &str> = find_price(\"X\").ok_or(\"unknown sku\");\n    println!(\"{:?}\", r);\n    if let Some(p) = find_price(\"OATS\") {\n        println!(\"oats cost {p}\");\n    }\n    let names = vec![\"Ana\".to_string()];\n    let first: Option<&String> = names.first();\n    println!(\"{}\", first.map(|s| s.len()).unwrap_or(0));\n}",
"task": "<p>Write <code>fn parse_coupon(code: &amp;str) -> Option&lt;u32&gt;</code>: codes look like <code>SAVE10</code> (prefix <code>SAVE</code> then a percent from 1 to 50); use <code>strip_prefix(\"SAVE\")?</code>, <code>.parse().ok()?</code> and <code>.filter(...)</code>, returning <code>None</code> for anything invalid. Then <code>fn discounted(cents: i64, code: Option&lt;&amp;str&gt;) -> i64</code> applying the coupon if present and valid (<code>and_then</code> plus <code>map</code> plus <code>unwrap_or</code>), rounding half up. Print for a 5000-cent cart: <code>4500</code> (SAVE10), <code>5000</code> (SAVE75, too big), <code>5000</code> (FREE10), <code>5000</code> (no code), <code>4875</code> (SAVE2.5? no: SAVE5 on 5000 gives 4750)... use exactly the starter's list and print each result.</p>",
"st": "fn main() {\n    let codes = [Some(\"SAVE10\"), Some(\"SAVE75\"), Some(\"FREE10\"), None, Some(\"SAVE5\")];\n\n}",
"ck": "assert(/fn\\s+parse_coupon\\s*\\(\\s*code\\s*:\\s*&str\\s*\\)\\s*->\\s*Option<u32>/.test(code), \"Write parse_coupon(code: &str) -> Option<u32>.\");\nassert(/strip_prefix\\(\\s*\"SAVE\"\\s*\\)\\s*\\?/.test(code), \"Use strip_prefix(\\\"SAVE\\\")?.\");\nassert(/and_then/.test(code) && /unwrap_or/.test(code), \"Use and_then and unwrap_or.\");\nassert(out.trim() === \"4500\\n5000\\n5000\\n5000\\n4750\", \"Print one total per code.\");",
"h": "fn parse_coupon(code: &str) -> Option<u32> { let pct: u32 = code.strip_prefix(\"SAVE\")?.parse().ok()?; Some(pct).filter(|p| (1..=50).contains(p)) }",
"s": "fn parse_coupon(code: &str) -> Option<u32> {\n    let pct: u32 = code.strip_prefix(\"SAVE\")?.parse().ok()?;\n    Some(pct).filter(|p| (1..=50).contains(p))\n}\n\nfn discounted(cents: i64, code: Option<&str>) -> i64 {\n    code.and_then(parse_coupon)\n        .map(|pct| (cents * (100 - pct as i64) + 50) / 100)\n        .unwrap_or(cents)\n}\n\nfn main() {\n    let codes = [Some(\"SAVE10\"), Some(\"SAVE75\"), Some(\"FREE10\"), None, Some(\"SAVE5\")];\n    for c in codes {\n        println!(\"{}\", discounted(5000, c));\n    }\n}",
"deeper": "<p><code>code.and_then(parse_coupon)</code> passes the function itself as the closure: no wrapper needed when the signature matches (<code>&amp;str -&gt; Option&lt;u32&gt;</code>).</p>\n<p>Tony Hoare, who invented the null reference in 1965, called it his \"billion-dollar mistake\". Rust has no null in safe code; <code>Option</code> makes absence part of the type, and the compiler makes you handle it once, where it matters.</p>",
"terms": [
[
"Option<T>",
"Some(T) or None."
],
[
"combinator",
"A method like map or and_then transforming an Option or Result."
],
[
"unwrap",
"Extracts the value or panics on None."
],
[
"? on Option",
"Returns None early from a function returning Option."
]
],
"mistakes": [
"unwrap() on values that can legitimately be None.",
"Nested match blocks where map/and_then would be clearer.",
"Using sentinel values (-1, \"\") instead of Option."
],
"recap": [
"Some/None, no null.",
"map, and_then, filter, unwrap_or, ok_or.",
"? for early return.",
"unwrap/expect only for bugs."
],
"qs": [
{
"q": "What's printed?",
"w": "map keeps None as None.",
"p": 1,
"c": "fn main() {\n    let a: Option<i32> = Some(4);\n    let b: Option<i32> = None;\n    println!(\"{:?} {:?}\", a.map(|x| x * 10), b.map(|x| x * 10));\n}",
"a": "Some(40) None"
},
{
"q": "What does unwrap() do on None?",
"w": "Use only when None is a bug.",
"o": [
"Panics",
"Returns 0",
"Returns None"
],
"a": 0
},
{
"q": "What's printed?",
"w": "6 → 3 → None.",
"p": 1,
"c": "fn half(x: i32) -> Option<i32> {\n    if x % 2 == 0 { Some(x / 2) } else { None }\n}\n\nfn main() {\n    println!(\"{:?} {:?}\", Some(8).and_then(half).and_then(half), Some(6).and_then(half).and_then(half));\n}",
"a": "Some(2) None"
},
{
"q": "What's printed?",
"w": "Empty vector, default value.",
"p": 1,
"c": "fn main() {\n    let v: Vec<i32> = Vec::new();\n    println!(\"{}\", v.first().copied().unwrap_or(-1));\n}",
"a": "-1"
},
{
"q": "Which method converts an Option into a Result with an error value?",
"w": "None becomes Err(e).",
"a": [
"ok_or",
"ok_or_else"
]
},
{
"q": "Why does Rust use Option instead of null?",
"w": "No null-pointer surprises.",
"o": [
"The type forces callers to handle absence before using the value",
"Option is faster than null",
"Null is used for errors instead"
],
"a": 0
}
],
"exOut": "Some(349) None\n0\nSome(900)\nNone\nSome(1047) None\nErr(\"unknown sku\")\noats cost 349\n3"
},
{
"t": "Result and the ? operator",
"m": 14,
"b": "<p><code>Result&lt;T, E&gt;</code> is <code>Ok(T)</code> on success or <code>Err(E)</code> on failure. Rust has no exceptions for recoverable errors; functions return Results, and <code>?</code> propagates errors upward concisely:</p>\n<pre><code>#[derive(Debug)]\nenum CheckoutError {\n    UnknownSku(String),\n    BadQty(String),\n    OutOfStock { sku: String, left: u32 },\n}\n\nfn parse_line(line: &amp;str) -&gt; Result&lt;(String, u32), CheckoutError&gt; {\n    let (sku, qty) = line.split_once(' ').ok_or(CheckoutError::BadQty(line.to_string()))?;\n    let qty: u32 = qty.parse().map_err(|_| CheckoutError::BadQty(qty.to_string()))?;\n    Ok((sku.to_string(), qty))\n}</code></pre>\n<ul><li><code>?</code> on an <code>Err</code> returns it from the current function (converting the error type via <code>From</code> if needed); on <code>Ok(v)</code> it evaluates to <code>v</code>.</li><li><code>map_err</code> converts error types; <code>unwrap_or</code>, <code>unwrap_or_else</code>, <code>ok()</code>, <code>is_ok()</code> work as with Option.</li><li>An <strong>enum of error variants</strong> lets callers match on exactly what went wrong.</li><li><code>main</code> can return <code>Result&lt;(), E&gt;</code> so <code>?</code> works there too.</li><li><code>panic!</code> is for bugs and unrecoverable states, not for expected failures.</li></ul>",
"ex": "#[derive(Debug)]\nenum CheckoutError {\n    UnknownSku(String),\n    BadQty(String),\n    OutOfStock { sku: String, left: u32 },\n}\n\nfn stock(sku: &str) -> Option<u32> {\n    match sku {\n        \"OATS\" => Some(10),\n        \"MILK\" => Some(2),\n        _ => None,\n    }\n}\n\nfn reserve(line: &str) -> Result<(String, u32), CheckoutError> {\n    let (sku, qty) = line.split_once(' ').ok_or(CheckoutError::BadQty(line.to_string()))?;\n    let qty: u32 = qty.parse().map_err(|_| CheckoutError::BadQty(qty.to_string()))?;\n    let left = stock(sku).ok_or_else(|| CheckoutError::UnknownSku(sku.to_string()))?;\n    if qty > left {\n        return Err(CheckoutError::OutOfStock { sku: sku.to_string(), left });\n    }\n    Ok((sku.to_string(), qty))\n}\n\nfn main() {\n    for line in [\"OATS 2\", \"MILK 3\", \"TEAX 1\", \"OATS two\", \"OATS\"] {\n        match reserve(line) {\n            Ok((sku, qty)) => println!(\"reserved {qty} {sku}\"),\n            Err(CheckoutError::OutOfStock { sku, left }) => println!(\"only {left} left of {sku}\"),\n            Err(e) => println!(\"error: {:?}\", e),\n        }\n    }\n    let n: Result<i32, _> = \"42\".parse::<i32>();\n    println!(\"{:?} {}\", n, \"x\".parse::<i32>().is_err());\n}",
"task": "<p>Write <code>#[derive(Debug)] enum PriceError { Empty, NotANumber(String), Negative(i64) }</code> and <code>fn parse_cents(s: &amp;str) -> Result&lt;i64, PriceError&gt;</code> (trimmed; empty → Empty; parse failure → NotANumber with the text, via <code>map_err</code>; below zero → Negative). Then <code>fn total(items: &amp;[&amp;str]) -> Result&lt;i64, PriceError&gt;</code> that sums them using <code>?</code> inside a loop, stopping at the first error. Print the results with <code>{:?}</code> for the three lists in the starter:</p>\n<pre><code>Ok(2047)\nErr(NotANumber(\"4.50\"))\nErr(Negative(-99))</code></pre>",
"st": "fn main() {\n    let lists: [&[&str]; 3] = [&[\"349\", \" 450 \", \"899\", \"349\"], &[\"349\", \"4.50\", \"\"], &[\"100\", \"-99\", \"x\"]];\n\n}",
"ck": "assert(/enum\\s+PriceError/.test(code) && /NotANumber\\(String\\)/.test(code), \"Define PriceError with NotANumber(String).\");\nassert(/map_err/.test(code), \"Convert the parse error with map_err.\");\nassert(/parse_cents\\([^)]*\\)\\s*\\?/.test(code), \"Use ? inside total.\");\nassert(out.trim() === \"Ok(2047)\\nErr(NotANumber(\\\"4.50\\\"))\\nErr(Negative(-99))\", \"Check the three lines.\");",
"h": "let n: i64 = t.parse().map_err(|_| PriceError::NotANumber(t.to_string()))?;",
"s": "#[derive(Debug)]\nenum PriceError {\n    Empty,\n    NotANumber(String),\n    Negative(i64),\n}\n\nfn parse_cents(s: &str) -> Result<i64, PriceError> {\n    let t = s.trim();\n    if t.is_empty() {\n        return Err(PriceError::Empty);\n    }\n    let n: i64 = t.parse().map_err(|_| PriceError::NotANumber(t.to_string()))?;\n    if n < 0 {\n        return Err(PriceError::Negative(n));\n    }\n    Ok(n)\n}\n\nfn total(items: &[&str]) -> Result<i64, PriceError> {\n    let mut sum = 0;\n    for item in items {\n        sum += parse_cents(item)?;\n    }\n    Ok(sum)\n}\n\nfn main() {\n    let lists: [&[&str]; 3] = [&[\"349\", \" 450 \", \"899\", \"349\"], &[\"349\", \"4.50\", \"\"], &[\"100\", \"-99\", \"x\"]];\n    for list in lists {\n        println!(\"{:?}\", total(list));\n    }\n}",
"deeper": "<p>The second list stops at \"4.50\", so the empty string after it is never examined: <code>?</code> short-circuits exactly like an early return. If you wanted every error, you'd collect them into a Vec instead.</p>\n<p>Iterators can do this in one line: <code>items.iter().map(|s| parse_cents(s)).sum::&lt;Result&lt;i64, _&gt;&gt;()</code> also stops at the first Err, because Result implements <code>Sum</code>.</p>",
"terms": [
[
"Result<T, E>",
"Ok(T) or Err(E)."
],
[
"? operator",
"Returns the error early, or unwraps the Ok value."
],
[
"map_err",
"Converts a Result's error type."
],
[
"error enum",
"An enum listing a function's possible failures."
]
],
"mistakes": [
"unwrap() on Results from user input.",
"Stringly-typed errors callers can't match on.",
"Using panic! for expected failures."
],
"recap": [
"Ok/Err.",
"? propagates errors.",
"map_err, ok_or, unwrap_or.",
"Error enums for matchable failures."
],
"qs": [
{
"q": "What's printed?",
"w": "Parse succeeds, then fails.",
"p": 1,
"c": "fn main() {\n    let a: Result<i32, String> = \"7\".parse::<i32>().map_err(|e| e.to_string());\n    let b = \"x\".parse::<i32>().is_ok();\n    println!(\"{:?} {}\", a, b);\n}",
"a": "Ok(7) false"
},
{
"q": "What does ? do with an Err value?",
"w": "Early return.",
"o": [
"Returns it from the current function (converting it with From if needed)",
"Panics",
"Ignores it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "6 → 3, which fails.",
"p": 1,
"c": "fn half(n: i32) -> Result<i32, String> {\n    if n % 2 == 0 { Ok(n / 2) } else { Err(format!(\"{n} is odd\")) }\n}\n\nfn quarter(n: i32) -> Result<i32, String> {\n    let h = half(n)?;\n    half(h)\n}\n\nfn main() {\n    println!(\"{:?} {:?}\", quarter(12), quarter(6));\n}",
"a": "Ok(3) Err(\"3 is odd\")"
},
{
"q": "When should a Rust program panic rather than return Err?",
"w": "Errors for expected failures.",
"o": [
"When the situation indicates a bug or unrecoverable state",
"Whenever input is invalid",
"Never"
],
"a": 0
},
{
"q": "Which method converts a Result's error type?",
"w": "map_err(|e| ...).",
"a": "map_err"
},
{
"q": "Can main return a Result?",
"w": "Errors are printed on failure.",
"o": [
"Yes, fn main() -> Result<(), E> lets ? work in main",
"No"
],
"a": 0
}
],
"exOut": "reserved 2 OATS\nonly 2 left of MILK\nerror: UnknownSku(\"TEAX\")\nerror: BadQty(\"two\")\nerror: BadQty(\"OATS\")\nOk(42) true"
},
{
"t": "Traits you derive and implement",
"m": 14,
"b": "<p>A <strong>trait</strong> is a set of behaviour types can implement (Level 3 goes deep). Several standard traits are so common you'll use them on almost every type:</p>\n<table><tr><th>Trait</th><th>Gives you</th><th>How</th></tr>\n<tr><td>Debug</td><td><code>{:?}</code></td><td>derive</td></tr>\n<tr><td>Clone / Copy</td><td><code>.clone()</code> / implicit copies</td><td>derive</td></tr>\n<tr><td>PartialEq / Eq</td><td><code>==</code></td><td>derive</td></tr>\n<tr><td>PartialOrd / Ord</td><td><code>&lt;</code>, sorting</td><td>derive (field order matters)</td></tr>\n<tr><td>Hash</td><td>use as a HashMap key</td><td>derive</td></tr>\n<tr><td>Default</td><td><code>T::default()</code></td><td>derive or implement</td></tr>\n<tr><td>Display</td><td><code>{}</code></td><td>implement by hand</td></tr></table>\n<pre><code>use std::fmt;\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Default)]\nstruct Cents(i64);\n\nimpl fmt::Display for Cents {\n    fn fmt(&amp;self, f: &amp;mut fmt::Formatter) -&gt; fmt::Result {\n        write!(f, \"${}.{:02}\", self.0 / 100, self.0 % 100)\n    }\n}</code></pre>\n<ul><li>Derived ordering compares fields top to bottom (or enum variants in declaration order).</li><li>Implementing Display also gives you <code>.to_string()</code>.</li><li>Operators come from traits too: <code>impl std::ops::Add for Cents</code> makes <code>a + b</code> work.</li></ul>",
"ex": "use std::fmt;\nuse std::ops::Add;\n\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Cents(i64);\n\nimpl fmt::Display for Cents {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"${}.{:02}\", self.0 / 100, self.0 % 100)\n    }\n}\n\nimpl Add for Cents {\n    type Output = Cents;\n    fn add(self, other: Cents) -> Cents {\n        Cents(self.0 + other.0)\n    }\n}\n\n#[derive(Debug, PartialEq, Eq, PartialOrd, Ord, Clone, Copy)]\nenum Tier {\n    Standard,\n    Silver,\n    Gold,\n}\n\nfn main() {\n    let a = Cents(1999);\n    let b = Cents(501);\n    println!(\"{} {:?} {}\", a + b, a, a.to_string().len());\n    println!(\"{} {}\", a == Cents(1999), a < b);\n    println!(\"{}\", Cents::default());\n    let mut prices = vec![Cents(450), Cents(349), Cents(899)];\n    prices.sort();\n    println!(\"{:?}\", prices);\n    println!(\"{} {:?}\", Tier::Gold > Tier::Silver, Tier::Standard.max(Tier::Silver));\n}",
"task": "<p>Define <code>#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord)] struct Version { major: u32, minor: u32, patch: u32 }</code> and implement <code>Display</code> so it prints <code>v1.10.0</code>. Write <code>fn parse(s: &amp;str) -> Option&lt;Version&gt;</code> accepting <code>v1.2.3</code>. Parse the starter's list (skipping invalid entries), sort with the derived ordering, print them joined by spaces using Display, then the max and whether v1.9.5 equals itself parsed twice: <code>v0.9.0 v1.4.0 v1.9.5 v1.10.0 v2.0.0</code>, <code>max v2.0.0</code>, <code>equal true</code>.</p>",
"st": "use std::fmt;\n\nfn main() {\n    let raw = [\"v1.9.5\", \"v2.0.0\", \"v1.10.0\", \"1.2.0\", \"v1.4.0\", \"v0.9.0\", \"v1.x.0\"];\n\n}",
"ck": "assert(/#\\[derive\\([^)]*Ord[^)]*\\)\\]\\s*struct\\s+Version/.test(code), \"Derive Ord (and friends) on Version.\");\nassert(/impl\\s+fmt::Display\\s+for\\s+Version/.test(code), \"Implement fmt::Display for Version.\");\nassert(out.trim() === \"v0.9.0 v1.4.0 v1.9.5 v1.10.0 v2.0.0\\nmax v2.0.0\\nequal true\", \"Check the three lines.\");",
"h": "fn parse(s: &str) -> Option<Version> { let rest = s.strip_prefix('v')?; let mut it = rest.split('.'); let major = it.next()?.parse().ok()?; ... }",
"s": "use std::fmt;\n\n#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord)]\nstruct Version {\n    major: u32,\n    minor: u32,\n    patch: u32,\n}\n\nimpl fmt::Display for Version {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"v{}.{}.{}\", self.major, self.minor, self.patch)\n    }\n}\n\nfn parse(s: &str) -> Option<Version> {\n    let rest = s.strip_prefix('v')?;\n    let mut parts = rest.split('.');\n    let major = parts.next()?.parse().ok()?;\n    let minor = parts.next()?.parse().ok()?;\n    let patch = parts.next()?.parse().ok()?;\n    if parts.next().is_some() {\n        return None;\n    }\n    Some(Version { major, minor, patch })\n}\n\nfn main() {\n    let raw = [\"v1.9.5\", \"v2.0.0\", \"v1.10.0\", \"1.2.0\", \"v1.4.0\", \"v0.9.0\", \"v1.x.0\"];\n    let mut versions: Vec<Version> = raw.iter().filter_map(|s| parse(s)).collect();\n    versions.sort();\n    let shown: Vec<String> = versions.iter().map(|v| v.to_string()).collect();\n    println!(\"{}\", shown.join(\" \"));\n    println!(\"max {}\", versions.iter().max().unwrap());\n    println!(\"equal {}\", parse(\"v1.9.5\") == parse(\"v1.9.5\"));\n}",
"deeper": "<p>Deriving <code>Ord</code> compares <code>major</code>, then <code>minor</code>, then <code>patch</code>, because that's the field order: exactly semantic-version ordering, so v1.10.0 correctly sorts after v1.9.5. Reorder the fields and the derived order changes: field order is part of the meaning.</p>\n<p><code>filter_map</code> keeps the <code>Some</code> results and drops the <code>None</code>s in one pass. Comparing two <code>Option&lt;Version&gt;</code> values with <code>==</code> works because Option derives PartialEq when its contents do.</p>",
"terms": [
[
"trait",
"A named set of methods a type can implement."
],
[
"derive",
"An attribute that generates trait implementations automatically."
],
[
"Display",
"The trait behind {} formatting."
],
[
"PartialEq / Ord",
"Traits behind == and ordering."
],
[
"operator overloading",
"Implementing traits like Add to support + on your types."
]
],
"mistakes": [
"Deriving Ord with fields in the wrong order.",
"Implementing Display and Debug identically (Debug is for developers).",
"Deriving Copy on types holding a String (doesn't compile)."
],
"recap": [
"derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Hash, Default).",
"impl fmt::Display with write!.",
"Derived order follows field order.",
"Operators via std::ops traits."
],
"qs": [
{
"q": "What's printed?",
"w": "Field by field.",
"p": 1,
"c": "#[derive(PartialEq, PartialOrd, Debug)]\nstruct P(i32, i32);\n\nfn main() {\n    println!(\"{} {}\", P(1, 9) < P(2, 0), P(3, 4) == P(3, 4));\n}",
"a": "true true"
},
{
"q": "Which trait must you implement by hand to use {} on your type?",
"w": "Display can't be derived.",
"o": [
"Display",
"Debug",
"Clone"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Display gives to_string.",
"p": 1,
"c": "use std::fmt;\n\nstruct Pct(u32);\n\nimpl fmt::Display for Pct {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"{}%\", self.0)\n    }\n}\n\nfn main() {\n    let s = Pct(15).to_string();\n    println!(\"{s} {}\", s.len());\n}",
"a": "15% 3"
},
{
"q": "Why can't a struct containing a String derive Copy?",
"w": "All fields must be Copy.",
"o": [
"String isn't Copy (it owns heap memory)",
"Structs can never be Copy",
"Copy requires Display"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Declaration order, not alphabetical or by meaning.",
"p": 1,
"c": "#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]\nenum Size {\n    Small,\n    Large,\n    Medium,\n}\n\nfn main() {\n    let mut v = vec![Size::Medium, Size::Small, Size::Large];\n    v.sort();\n    println!(\"{:?}\", v);\n}",
"a": "[Small, Large, Medium]"
},
{
"q": "Which trait makes a + b work for your type?",
"w": "type Output and fn add.",
"a": [
"Add",
"std::ops::Add"
]
}
],
"exOut": "$25.00 Cents(1999) 6\ntrue false\n$0.00\n[Cents(349), Cents(450), Cents(899)]\ntrue Silver"
},
{
"t": "Level project: a loyalty-points account",
"m": 35,
"project": true,
"b": "<p>Build the store loyalty program from the Go course in idiomatic Rust, so you can compare designs. Requirements:</p>\n<ul><li><code>Cents</code> newtype with <code>Display</code> (<code>$12.50</code>).</li><li><code>enum Tier { Standard, Silver, Gold }</code> deriving ordering and implementing Display.</li><li><code>enum Event { Purchase(Cents), TierChange(Tier), Redeem(u32) }</code> for the history, with Display (<code>purchase $120.00</code>, <code>tier -&gt; Silver</code>, <code>redeem 300</code>).</li><li><code>enum LoyaltyError { InvalidEmail(String), NotMultipleOf100, Insufficient { available: u32 } }</code> with Display.</li><li><code>Account::new(name, email) -&gt; Result&lt;Account, LoyaltyError&gt;</code> (email must contain exactly one @).</li><li><code>purchase(&amp;mut self, c: Cents)</code>: 1 point per whole dollar, doubled at Gold (computed before the tier changes); Silver at $250 total spend, Gold at $1000.</li><li><code>redeem(&amp;mut self, points: u32) -&gt; Result&lt;Cents, LoyaltyError&gt;</code>: multiples of 100, 100 points = $5.00.</li></ul>\n<p>The demo must print exactly what the Go version printed:</p>\n<pre><code>Welcome back, Nigel!\ninvalid email \"nigel.example.com\"\nredeemed $15.00\nredeem 250: points must be a multiple of 100\nredeem 5000: only 1170 points available\nhistory: purchase $120.00, purchase $150.00, tier -> Silver, purchase $800.00, tier -> Gold, redeem 300, purchase $200.00\nNigel: Gold, spent $1270.00, 1170 points</code></pre>",
"ex": "use std::fmt;\n\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]\nenum Tier {\n    Standard,\n    Silver,\n    Gold,\n}\n\nimpl fmt::Display for Tier {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        let s = match self {\n            Tier::Standard => \"Standard\",\n            Tier::Silver => \"Silver\",\n            Tier::Gold => \"Gold\",\n        };\n        write!(f, \"{s}\")\n    }\n}\n\nfn main() {\n    println!(\"{} {}\", Tier::Gold, Tier::Gold > Tier::Silver);\n}",
"task": "<p>Implement the account so the demo prints exactly the lines above. Purchases: $120, $150, $800; redeem 300; purchase $200; then try to redeem 250 and 5000.</p>",
"st": "use std::fmt;\n\nfn main() {\n\n}",
"ck": "assert(/enum\\s+Tier/.test(code) && /enum\\s+Event/.test(code) && /enum\\s+LoyaltyError/.test(code), \"Define the Tier, Event and LoyaltyError enums.\");\nassert(/fn\\s+new\\s*\\([^)]*\\)\\s*->\\s*Result<\\s*Account\\s*,\\s*LoyaltyError\\s*>/.test(code), \"Account::new returns Result<Account, LoyaltyError>.\");\nassert(/fn\\s+redeem\\s*\\(\\s*&mut\\s+self[^)]*\\)\\s*->\\s*Result<\\s*Cents\\s*,\\s*LoyaltyError\\s*>/.test(code), \"redeem returns Result<Cents, LoyaltyError>.\");\nassert(out.trim() === \"Welcome back, Nigel!\\ninvalid email \\\"nigel.example.com\\\"\\nredeemed $15.00\\nredeem 250: points must be a multiple of 100\\nredeem 5000: only 1170 points available\\nhistory: purchase $120.00, purchase $150.00, tier -> Silver, purchase $800.00, tier -> Gold, redeem 300, purchase $200.00\\nNigel: Gold, spent $1270.00, 1170 points\", \"Check the output line by line.\");",
"h": "let earned = (c.0 / 100) as u32 * if self.tier == Tier::Gold { 2 } else { 1 }; then update spend and compute the new tier with a match on self.spend.0.",
"s": "use std::fmt;\n\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Cents(i64);\n\nimpl fmt::Display for Cents {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"${}.{:02}\", self.0 / 100, self.0 % 100)\n    }\n}\n\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]\nenum Tier {\n    Standard,\n    Silver,\n    Gold,\n}\n\nimpl fmt::Display for Tier {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        let s = match self {\n            Tier::Standard => \"Standard\",\n            Tier::Silver => \"Silver\",\n            Tier::Gold => \"Gold\",\n        };\n        write!(f, \"{s}\")\n    }\n}\n\nenum Event {\n    Purchase(Cents),\n    TierChange(Tier),\n    Redeem(u32),\n}\n\nimpl fmt::Display for Event {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            Event::Purchase(c) => write!(f, \"purchase {c}\"),\n            Event::TierChange(t) => write!(f, \"tier -> {t}\"),\n            Event::Redeem(p) => write!(f, \"redeem {p}\"),\n        }\n    }\n}\n\n#[derive(Debug)]\nenum LoyaltyError {\n    InvalidEmail(String),\n    NotMultipleOf100,\n    Insufficient { available: u32 },\n}\n\nimpl fmt::Display for LoyaltyError {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        match self {\n            LoyaltyError::InvalidEmail(e) => write!(f, \"invalid email {:?}\", e),\n            LoyaltyError::NotMultipleOf100 => write!(f, \"points must be a multiple of 100\"),\n            LoyaltyError::Insufficient { available } => write!(f, \"only {available} points available\"),\n        }\n    }\n}\n\nstruct Account {\n    name: String,\n    email: String,\n    points: u32,\n    tier: Tier,\n    spend: Cents,\n    history: Vec<Event>,\n}\n\nimpl Account {\n    fn new(name: &str, email: &str) -> Result<Account, LoyaltyError> {\n        if email.matches('@').count() != 1 {\n            return Err(LoyaltyError::InvalidEmail(email.to_string()));\n        }\n        Ok(Account {\n            name: name.to_string(),\n            email: email.to_string(),\n            points: 0,\n            tier: Tier::Standard,\n            spend: Cents(0),\n            history: Vec::new(),\n        })\n    }\n\n    fn greeting(&self) -> String {\n        format!(\"Welcome back, {}!\", self.name)\n    }\n\n    fn purchase(&mut self, c: Cents) {\n        let earned = (c.0 / 100) as u32 * if self.tier == Tier::Gold { 2 } else { 1 };\n        self.points += earned;\n        self.spend = Cents(self.spend.0 + c.0);\n        self.history.push(Event::Purchase(c));\n        let new_tier = match self.spend.0 {\n            s if s >= 100_000 => Tier::Gold,\n            s if s >= 25_000 => Tier::Silver,\n            _ => Tier::Standard,\n        };\n        if new_tier != self.tier {\n            self.tier = new_tier;\n            self.history.push(Event::TierChange(new_tier));\n        }\n    }\n\n    fn redeem(&mut self, points: u32) -> Result<Cents, LoyaltyError> {\n        if points == 0 || points % 100 != 0 {\n            return Err(LoyaltyError::NotMultipleOf100);\n        }\n        if points > self.points {\n            return Err(LoyaltyError::Insufficient { available: self.points });\n        }\n        self.points -= points;\n        self.history.push(Event::Redeem(points));\n        Ok(Cents((points / 100 * 500) as i64))\n    }\n\n    fn summary(&self) -> String {\n        format!(\"{}: {}, spent {}, {} points\", self.name, self.tier, self.spend, self.points)\n    }\n}\n\nfn main() {\n    let mut acct = match Account::new(\"Nigel\", \"nigel@example.com\") {\n        Ok(a) => a,\n        Err(e) => {\n            println!(\"{e}\");\n            return;\n        }\n    };\n    println!(\"{}\", acct.greeting());\n    if let Err(e) = Account::new(\"Nigel\", \"nigel.example.com\") {\n        println!(\"{e}\");\n    }\n    for c in [12_000, 15_000, 80_000] {\n        acct.purchase(Cents(c));\n    }\n    if let Ok(off) = acct.redeem(300) {\n        println!(\"redeemed {off}\");\n    }\n    acct.purchase(Cents(20_000));\n    for p in [250, 5000] {\n        if let Err(e) = acct.redeem(p) {\n            println!(\"redeem {p}: {e}\");\n        }\n    }\n    let history: Vec<String> = acct.history.iter().map(|e| e.to_string()).collect();\n    println!(\"history: {}\", history.join(\", \"));\n    println!(\"{}\", acct.summary());\n    let _ = &acct.email;\n}",
"deeper": "<p>Compared with the Go version, the history is an enum of events rather than formatted strings, so code could later count purchases or find tier changes without parsing text. Errors are an enum too, so callers can match on <code>Insufficient { available }</code> and offer to redeem what's there.</p>\n<p>Points: 120 + 150 + 800 = 1070 at the standard rate (the $800 purchase earns before Gold takes effect), minus 300, plus 400 for $200 at double rate: 1170. The same numbers from two languages is a good sign both follow the spec.</p>",
"terms": [
[
"event log",
"A history of what happened, stored as structured values."
],
[
"error enum",
"The set of ways an operation can fail, as a type."
],
[
"Result-returning constructor",
"A new function that can refuse invalid input."
]
],
"mistakes": [
"Updating the tier before awarding points.",
"Storing history as formatted strings only.",
"Panicking on invalid email instead of returning Err."
],
"recap": [
"Newtypes and enums with Display.",
"Result for fallible construction and redemption.",
"&mut self methods mutate state.",
"Same spec, same output as Go."
],
"mac": "<p>On your Mac, create a Cargo project (<code>cargo new loyalty</code>), move the types into <code>src/lib.rs</code>, and add a <code>#[test]</code> that checks the tier changes at exactly $250.00.</p>",
"qs": [
{
"q": "How many points does the $200 purchase earn at Gold?",
"w": "Doubled.",
"a": "400"
},
{
"q": "Why is Event an enum rather than a String?",
"w": "Data, not just messages.",
"o": [
"Structured events can be inspected and matched later without parsing text",
"Strings can't be stored in a Vec",
"Enums print faster"
],
"a": 0
},
{
"q": "What does redeem return on success?",
"w": "Ok(Cents(1500)) for 300 points.",
"o": [
"Ok(Cents) with the discount",
"The remaining points",
"()"
],
"a": 0
},
{
"q": "Which spend reaches Gold?",
"w": "100_000 cents.",
"o": [
"$1000.00 or more",
"$800.00",
"$250.00"
],
"a": 0
},
{
"q": "What does the underscore in 100_000 mean?",
"w": "100000.",
"o": [
"Nothing; it's a digit separator for readability",
"Multiplication",
"A placeholder"
],
"a": 0
},
{
"q": "Which method receiver does purchase need?",
"w": "It changes the account.",
"a": "&mut self"
}
],
"exOut": "Gold true"
}
],
"predict": [
{
"c": "#[derive(Debug, Clone, Copy)]\nstruct P {\n    x: i32,\n}\n\nfn main() {\n    let a = P { x: 1 };\n    let mut b = a;\n    b.x = 5;\n    println!(\"{} {}\", a.x, b.x);\n}",
"o": [
"1 5",
"5 5"
],
"a": "1 5",
"why": "Copy duplicates."
},
{
"c": "enum E {\n    A(i32),\n    B,\n}\n\nfn main() {\n    let v = [E::A(3), E::B, E::A(4)];\n    let s: i32 = v.iter().map(|e| match e { E::A(n) => *n, E::B => 10 }).sum();\n    println!(\"{s}\");\n}",
"o": [
"17",
"7"
],
"a": "17",
"why": "3 + 10 + 4."
},
{
"c": "fn main() {\n    let o: Option<i32> = Some(5);\n    let r = o.filter(|&x| x > 5).unwrap_or(-1);\n    println!(\"{r}\");\n}",
"o": [
"-1",
"5"
],
"a": "-1",
"why": "5 isn't > 5."
},
{
"c": "fn f(s: &str) -> Result<i32, String> {\n    let n: i32 = s.parse().map_err(|_| \"bad\".to_string())?;\n    Ok(n * 2)\n}\n\nfn main() {\n    println!(\"{:?} {:?}\", f(\"21\"), f(\"x\"));\n}",
"o": [
"Ok(42) Err(\"bad\")",
"Ok(42) Err(bad)"
],
"a": "Ok(42) Err(\"bad\")",
"why": "Debug quotes the String."
},
{
"c": "#[derive(Debug, PartialEq, PartialOrd)]\nenum T {\n    Low,\n    High,\n}\n\nfn main() {\n    println!(\"{}\", T::High > T::Low);\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "Later variants compare greater."
},
{
"c": "fn main() {\n    let t = (1, \"two\", 3.0);\n    let (a, _, c) = t;\n    println!(\"{}\", a as f64 + c);\n}",
"o": [
"4",
"4.0"
],
"a": "4",
"why": "f64 Display drops .0."
},
{
"c": "struct C {\n    n: i32,\n}\n\nimpl C {\n    fn bump(mut self) -> Self {\n        self.n += 1;\n        self\n    }\n}\n\nfn main() {\n    let c = C { n: 1 }.bump().bump();\n    println!(\"{}\", c.n);\n}",
"o": [
"3",
"1"
],
"a": "3",
"why": "Chained by value."
},
{
"c": "fn main() {\n    let v = vec![Some(1), None, Some(3)];\n    let total: i32 = v.iter().flatten().sum();\n    println!(\"{total}\");\n}",
"o": [
"4",
"1"
],
"a": "4",
"why": "flatten skips None."
},
{
"c": "fn main() {\n    let r: Result<Vec<i32>, _> = [\"1\", \"2\", \"x\"].iter().map(|s| s.parse::<i32>()).collect();\n    println!(\"{}\", r.is_err());\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "Collecting Results stops at the first Err."
},
{
"c": "fn main() {\n    let words = [\"scan\", \"OATS\", \"2\"];\n    let msg = match words {\n        [\"scan\", sku, _] => sku.len(),\n        _ => 0,\n    };\n    println!(\"{msg}\");\n}",
"o": [
"4",
"3"
],
"a": "4",
"why": "OATS has 4 letters."
}
],
"bugs": [
{
"c": "struct Counter {\n    n: u32,\n}\n\nimpl Counter {\n    fn inc(&self) {\n        let mut n = self.n;\n        n += 1;\n        let _ = n;\n    }\n}\n\nfn main() {\n    let c = Counter { n: 0 };\n    c.inc();\n    println!(\"{}\", c.n);\n}",
"o": "1",
"tip": "inc only borrows self immutably, so it increments a local copy. Take &mut self and change self.n.",
"fix": "struct Counter {\n    n: u32,\n}\n\nimpl Counter {\n    fn inc(&mut self) {\n        self.n += 1;\n    }\n}\n\nfn main() {\n    let mut c = Counter { n: 0 };\n    c.inc();\n    println!(\"{}\", c.n);\n}"
},
{
"c": "fn price(sku: &str) -> Option<i64> {\n    if sku == \"OATS\" { Some(349) } else { None }\n}\n\nfn main() {\n    let total = price(\"OATS\").unwrap() + price(\"TEA\").unwrap();\n    println!(\"{total}\");\n}",
"o": "349",
"tip": "unwrap on None panics. Treat a missing price as 0 (or report it) with unwrap_or.",
"fix": "fn price(sku: &str) -> Option<i64> {\n    if sku == \"OATS\" { Some(349) } else { None }\n}\n\nfn main() {\n    let total = price(\"OATS\").unwrap_or(0) + price(\"TEA\").unwrap_or(0);\n    println!(\"{total}\");\n}"
},
{
"c": "#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]\nstruct Version {\n    patch: u32,\n    minor: u32,\n    major: u32,\n}\n\nfn main() {\n    let a = Version { major: 2, minor: 0, patch: 0 };\n    let b = Version { major: 1, minor: 9, patch: 5 };\n    println!(\"{}\", if a > b { \"a newer\" } else { \"b newer\" });\n}",
"o": "a newer",
"tip": "Derived ordering compares fields in declaration order, so patch is compared first. Declare major, minor, patch in that order.",
"fix": "#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]\nstruct Version {\n    major: u32,\n    minor: u32,\n    patch: u32,\n}\n\nfn main() {\n    let a = Version { major: 2, minor: 0, patch: 0 };\n    let b = Version { major: 1, minor: 9, patch: 5 };\n    println!(\"{}\", if a > b { \"a newer\" } else { \"b newer\" });\n}"
},
{
"c": "enum Status {\n    Placed,\n    Delivered,\n    Cancelled,\n}\n\nfn is_active(s: &Status) -> bool {\n    match s {\n        Status::Delivered => false,\n        _ => true,\n    }\n}\n\nfn main() {\n    println!(\"{}\", is_active(&Status::Cancelled));\n    let _ = Status::Placed;\n}",
"o": "false",
"tip": "The catch-all arm treats Cancelled as active. List the variants explicitly so new ones are decided deliberately.",
"fix": "enum Status {\n    Placed,\n    Delivered,\n    Cancelled,\n}\n\nfn is_active(s: &Status) -> bool {\n    match s {\n        Status::Placed => true,\n        Status::Delivered | Status::Cancelled => false,\n    }\n}\n\nfn main() {\n    println!(\"{}\", is_active(&Status::Cancelled));\n    let _ = Status::Placed;\n}"
},
{
"c": "fn parse_qty(s: &str) -> Result<u32, String> {\n    let n: u32 = s.parse().map_err(|_| format!(\"bad qty {s}\"))?;\n    if n == 0 {\n        return Ok(1);\n    }\n    Ok(n)\n}\n\nfn main() {\n    println!(\"{:?}\", parse_qty(\"0\"));\n}",
"o": "Err(\"qty must be at least 1\")",
"tip": "Zero is silently turned into 1 instead of being rejected. Return an Err.",
"fix": "fn parse_qty(s: &str) -> Result<u32, String> {\n    let n: u32 = s.parse().map_err(|_| format!(\"bad qty {s}\"))?;\n    if n == 0 {\n        return Err(\"qty must be at least 1\".to_string());\n    }\n    Ok(n)\n}\n\nfn main() {\n    println!(\"{:?}\", parse_qty(\"0\"));\n}"
},
{
"c": "use std::fmt;\n\nstruct Cents(i64);\n\nimpl fmt::Display for Cents {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"${}.{}\", self.0 / 100, self.0 % 100)\n    }\n}\n\nfn main() {\n    println!(\"{}\", Cents(1205));\n}",
"o": "$12.05",
"tip": "{} prints 5 cents as \"5\". Zero-pad with {:02}.",
"fix": "use std::fmt;\n\nstruct Cents(i64);\n\nimpl fmt::Display for Cents {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"${}.{:02}\", self.0 / 100, self.0 % 100)\n    }\n}\n\nfn main() {\n    println!(\"{}\", Cents(1205));\n}"
},
{
"c": "fn first_digit(code: &str) -> Option<char> {\n    code.chars().find(|c| c.is_alphabetic())\n}\n\nfn main() {\n    println!(\"{:?}\", first_digit(\"SKU-1042\"));\n}",
"o": "Some('1')",
"tip": "The predicate looks for letters, not digits. Use is_ascii_digit.",
"fix": "fn first_digit(code: &str) -> Option<char> {\n    code.chars().find(|c| c.is_ascii_digit())\n}\n\nfn main() {\n    println!(\"{:?}\", first_digit(\"SKU-1042\"));\n}"
},
{
"c": "fn total(items: &[&str]) -> Result<i64, String> {\n    let mut sum = 0;\n    for item in items {\n        sum += item.parse::<i64>().unwrap_or(0);\n    }\n    Ok(sum)\n}\n\nfn main() {\n    println!(\"{:?}\", total(&[\"349\", \"4.50\"]));\n}",
"o": "Err(\"bad price 4.50\")",
"tip": "unwrap_or(0) silently drops the bad price. Propagate the error with map_err and ?.",
"fix": "fn total(items: &[&str]) -> Result<i64, String> {\n    let mut sum = 0;\n    for item in items {\n        sum += item.parse::<i64>().map_err(|_| format!(\"bad price {item}\"))?;\n    }\n    Ok(sum)\n}\n\nfn main() {\n    println!(\"{:?}\", total(&[\"349\", \"4.50\"]));\n}"
}
]
});
