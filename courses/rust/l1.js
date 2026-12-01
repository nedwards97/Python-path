/* generated from course-src/rust/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Ownership and borrowing",
"blurb": "The ideas that make Rust different: ownership and moves, Copy versus Clone, references and the borrowing rules, mutable references, slices of arrays and strings, Vec in depth, and how ownership shapes function signatures, ending with a tip-pool splitter.",
"lessons": [
{
"t": "Ownership and moves",
"m": 14,
"b": "<p>Every value in Rust has exactly one <strong>owner</strong>, the variable responsible for it. When the owner goes out of scope, the value is dropped (its memory freed) automatically. No garbage collector, no manual <code>free</code>.</p>\n<pre><code>let a = String::from(\"oats\");\nlet b = a;              // ownership MOVES to b; a can no longer be used\nprintln!(\"{b}\");        // fine\n// println!(\"{a}\");     // compile error: borrow of moved value `a`\n\nlet c = b.clone();      // an explicit deep copy: c and b are independent\n\nlet x = 5;\nlet y = x;              // i32 is Copy: x is still usable</code></pre>\n<ul><li>Assigning or passing a heap-owning value (String, Vec, Box) <strong>moves</strong> it: only one owner can free it, so double-frees are impossible.</li><li>Simple types that live entirely on the stack (integers, floats, bool, char, and tuples/arrays of them) are <strong>Copy</strong>: assignment copies the bits, and both remain usable.</li><li><code>.clone()</code> makes an explicit (possibly expensive) copy. Seeing <code>clone</code> in code tells you a copy is happening.</li><li>Passing a String to a function moves it into the function; returning a value moves it out.</li></ul>",
"ex": "fn take(s: String) -> usize {\n    s.len()\n}\n\nfn give() -> String {\n    String::from(\"rice\")\n}\n\nfn main() {\n    let a = String::from(\"oats\");\n    let b = a;\n    println!(\"{b}\");\n    let c = b.clone();\n    println!(\"{b} {c}\");\n    let x = 5;\n    let y = x;\n    println!(\"{x} {y}\");\n    let n = take(c);\n    println!(\"{n}\");\n    let r = give();\n    println!(\"{r}\");\n    let pair = (1, 2.5);\n    let copy = pair;\n    println!(\"{:?} {:?}\", pair, copy);\n}",
"task": "<p>Write <code>fn label(sku: String, qty: u32) -> String</code> that takes ownership of the SKU and returns <code>\"OATS x3\"</code>. In main, create <code>let sku = String::from(\"OATS\");</code>, keep a backup with <code>clone()</code>, pass the original into <code>label</code> (moving it), and print the label, then the backup's length, then a copied <code>qty</code> still usable after passing it: <code>OATS x3</code>, <code>4</code>, <code>3</code>.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/fn\\s+label\\s*\\(\\s*sku\\s*:\\s*String\\s*,\\s*qty\\s*:\\s*u32\\s*\\)\\s*->\\s*String/.test(code), \"Write fn label(sku: String, qty: u32) -> String.\");\nassert(/\\.clone\\(\\)/.test(code), \"Keep a backup with clone().\");\nassert(out.trim() === \"OATS x3\\n4\\n3\", \"Check the three lines.\");",
"h": "fn label(sku: String, qty: u32) -> String { format!(\"{sku} x{qty}\") }",
"s": "fn label(sku: String, qty: u32) -> String {\n    format!(\"{sku} x{qty}\")\n}\n\nfn main() {\n    let sku = String::from(\"OATS\");\n    let backup = sku.clone();\n    let qty: u32 = 3;\n    let l = label(sku, qty);\n    println!(\"{l}\");\n    println!(\"{}\", backup.len());\n    println!(\"{qty}\");\n}",
"deeper": "<p>A String is three words on the stack (pointer, length, capacity) plus a heap buffer. A move copies the three words and makes the old variable unusable, so the buffer has one owner. That's how Rust gets C-like performance (no reference counting, no GC) without C's double-free and use-after-free bugs.</p>\n<p>Moves are checked at compile time and cost nothing at run time: often the compiler doesn't even copy the three words.</p>",
"terms": [
[
"ownership",
"Each value has one owner that frees it when it goes out of scope."
],
[
"move",
"Transferring ownership; the old variable becomes unusable."
],
[
"Copy",
"Types duplicated by simple bit copy on assignment."
],
[
"clone",
"An explicit, possibly deep, copy."
],
[
"drop",
"Freeing a value when its owner goes out of scope."
]
],
"mistakes": [
"Using a variable after moving it.",
"Cloning everything to silence the compiler (often hides a design problem).",
"Expecting integers to move (they're Copy)."
],
"recap": [
"One owner; dropped at scope end.",
"Assignment and passing move heap values.",
"Copy types duplicate.",
"clone() for explicit copies."
],
"qs": [
{
"q": "What happens here? let a = String::from(\"x\"); let b = a; println!(\"{a}\");",
"w": "Borrow of moved value.",
"o": [
"Compile error: a was moved",
"Prints x",
"Run-time panic"
],
"a": 0
},
{
"q": "What's printed?",
"w": "i32 is Copy.",
"p": 1,
"c": "fn main() {\n    let a = 10;\n    let b = a;\n    println!(\"{}\", a + b);\n}",
"a": "20"
},
{
"q": "Which of these is Copy?",
"w": "Tuples of Copy types are Copy.",
"o": [
"(i32, f64)",
"String",
"Vec<i32>"
],
"a": 0
},
{
"q": "What's printed?",
"w": "a was cloned, so it's still owned.",
"p": 1,
"c": "fn main() {\n    let a = String::from(\"tea\");\n    let b = a.clone();\n    let c = b;\n    println!(\"{a} {c}\");\n}",
"a": "tea tea"
},
{
"q": "When is a String's heap memory freed?",
"w": "Drop at scope end.",
"o": [
"When its owner goes out of scope",
"When the garbage collector runs",
"When you call free"
],
"a": 0
},
{
"q": "Which method makes an explicit deep copy?",
"w": "Visible cost.",
"a": [
"clone",
".clone()"
]
}
],
"exOut": "oats\noats oats\n5 5\n4\nrice\n(1, 2.5) (1, 2.5)"
},
{
"t": "References and borrowing",
"m": 14,
"b": "<p>Moving values in and out of every function would be tiresome. Instead you <strong>borrow</strong>: pass a reference that lets the function use the value without owning it.</p>\n<pre><code>fn count_vowels(s: &amp;String) -&gt; usize { ... }   // borrows; caller keeps ownership\nlet n = count_vowels(&amp;name);                   // &amp; creates a reference\n\nfn add_tip(total: &amp;mut i64, cents: i64) { *total += cents; }\nadd_tip(&amp;mut total, 200);                     // &amp;mut allows changes</code></pre>\n<p>The <strong>borrowing rules</strong>, checked at compile time:</p>\n<ol><li>At any time you can have <em>either</em> any number of shared references (<code>&amp;T</code>) <em>or</em> exactly one mutable reference (<code>&amp;mut T</code>), not both.</li><li>References must always be valid: they can't outlive the value they point to.</li></ol>\n<ul><li>These rules make data races and iterator invalidation impossible.</li><li>A borrow lasts only until its last use (\"non-lexical lifetimes\"), so sequential borrows are fine.</li><li><code>*r</code> dereferences; method calls and field access auto-dereference.</li></ul>",
"ex": "fn count_vowels(s: &str) -> usize {\n    s.chars().filter(|c| \"aeiou\".contains(*c)).count()\n}\n\nfn add_tip(total: &mut i64, cents: i64) {\n    *total += cents;\n}\n\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let name = String::from(\"oat milk\");\n    let n = count_vowels(&name);\n    println!(\"{name} has {n} vowels\");\n    let mut total = 1000;\n    add_tip(&mut total, 200);\n    add_tip(&mut total, 50);\n    println!(\"{total}\");\n    let r1 = &name;\n    let r2 = &name;\n    println!(\"{} {}\", r1.len(), r2.to_uppercase());\n    let mut list = vec![1, 2, 3];\n    let first = list[0];\n    list.push(4);\n    println!(\"{first} {:?}\", list);\n    println!(\"{}\", longest(\"tea\", \"coffee\"));\n}",
"task": "<p>Write three functions over a list of order amounts: <code>fn total(orders: &amp;Vec&lt;i64&gt;) -> i64</code> (borrows), <code>fn apply_fee(orders: &amp;mut Vec&lt;i64&gt;, fee: i64)</code> (adds the fee to every order through a mutable borrow: <code>for o in orders.iter_mut() { *o += fee; }</code>), and <code>fn largest(orders: &amp;Vec&lt;i64&gt;) -> Option&lt;&amp;i64&gt;</code> (a reference into the vector). Starting from <code>vec![1250, 800, 2100]</code>, print the total (<code>4150</code>), apply a 99-cent fee, then print the total (<code>4447</code>), the largest (<code>Some(2199)</code>) and the vector (<code>[1349, 899, 2199]</code>).</p>",
"st": "fn main() {\n    let mut orders = vec![1250, 800, 2100];\n\n}",
"ck": "assert(/fn\\s+total\\s*\\(\\s*orders\\s*:\\s*&Vec<i64>\\s*\\)/.test(code), \"total borrows: orders: &Vec<i64>.\");\nassert(/fn\\s+apply_fee\\s*\\(\\s*orders\\s*:\\s*&mut\\s+Vec<i64>/.test(code), \"apply_fee takes &mut Vec<i64>.\");\nassert(/iter_mut\\(\\)/.test(code), \"Modify through iter_mut().\");\nassert(out.trim() === \"4150\\n4447\\nSome(2199)\\n[1349, 899, 2199]\", \"Check the four lines.\");",
"h": "fn largest(orders: &Vec<i64>) -> Option<&i64> { orders.iter().max() }",
"s": "fn total(orders: &Vec<i64>) -> i64 {\n    orders.iter().sum()\n}\n\nfn apply_fee(orders: &mut Vec<i64>, fee: i64) {\n    for o in orders.iter_mut() {\n        *o += fee;\n    }\n}\n\nfn largest(orders: &Vec<i64>) -> Option<&i64> {\n    orders.iter().max()\n}\n\nfn main() {\n    let mut orders = vec![1250, 800, 2100];\n    println!(\"{}\", total(&orders));\n    apply_fee(&mut orders, 99);\n    println!(\"{}\", total(&orders));\n    println!(\"{:?}\", largest(&orders));\n    println!(\"{:?}\", orders);\n}",
"deeper": "<p>If you tried to keep <code>let big = largest(&amp;orders);</code> and then call <code>apply_fee(&amp;mut orders, 99)</code> before using <code>big</code>, the compiler would refuse: a shared borrow can't coexist with a mutable one. In C++ that same code compiles and may read freed memory if the vector reallocates.</p>\n<p>Idiomatic signatures take <code>&amp;[i64]</code> instead of <code>&amp;Vec&lt;i64&gt;</code> (next lesson), because a slice accepts arrays and parts of vectors too. Clippy, Rust's linter, suggests exactly that.</p>",
"terms": [
[
"reference",
"A pointer that borrows a value without owning it (&T or &mut T)."
],
[
"borrowing",
"Using a value through a reference."
],
[
"shared reference",
"&T; many may exist, none may mutate."
],
[
"mutable reference",
"&mut T; exclusive access that allows changes."
],
[
"borrow checker",
"The compiler pass enforcing the borrowing rules."
]
],
"mistakes": [
"Holding a shared borrow while trying to mutate.",
"Returning a reference to a local variable.",
"Forgetting *o to modify through a &mut."
],
"recap": [
"&x shares, &mut x borrows exclusively.",
"Many readers or one writer.",
"References can't outlive their data.",
"Borrows end at their last use."
],
"qs": [
{
"q": "What's printed?",
"w": "Two mutable borrows, one after the other.",
"p": 1,
"c": "fn bump(n: &mut i32) {\n    *n += 5;\n}\n\nfn main() {\n    let mut x = 1;\n    bump(&mut x);\n    bump(&mut x);\n    println!(\"{x}\");\n}",
"a": "11"
},
{
"q": "Can you have two &mut references to the same value at the same time?",
"w": "One writer at a time.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Borrowed, so s is still usable.",
"p": 1,
"c": "fn len_of(s: &String) -> usize {\n    s.len()\n}\n\nfn main() {\n    let s = String::from(\"rice\");\n    let n = len_of(&s);\n    println!(\"{s} {n}\");\n}",
"a": "rice 4"
},
{
"q": "Why doesn't fn f() -> &String { let s = String::new(); &s } compile?",
"w": "References can't outlive their data.",
"o": [
"s is dropped at the end of f, so the reference would dangle",
"Functions can't return references",
"String can't be borrowed"
],
"a": 0
},
{
"q": "What symbol dereferences a reference to change the value it points to?",
"w": "*r += 1.",
"a": "*"
},
{
"q": "Which class of bug do the borrowing rules eliminate?",
"w": "Checked at compile time.",
"o": [
"Data races and iterator invalidation",
"Logic errors",
"Integer overflow"
],
"a": 0
}
],
"exOut": "oat milk has 3 vowels\n1250\n8 OAT MILK\n1 [1, 2, 3, 4]\ncoffee"
},
{
"t": "Slices",
"m": 12,
"b": "<p>A <strong>slice</strong> borrows a contiguous part of a collection: <code>&amp;[T]</code> for arrays and vectors, <code>&amp;str</code> for strings.</p>\n<pre><code>let hourly = [4, 7, 12, 9, 15, 6];\nlet lunch = &amp;hourly[2..5];      // [12, 9, 15]\nlet first = &amp;hourly[..2];       // [4, 7]\nlet rest = &amp;hourly[2..];\nlunch.len(); lunch.iter().sum::&lt;i32&gt;();\n\nlet s = String::from(\"SKU-1042\");\nlet prefix: &amp;str = &amp;s[..3];     // \"SKU\" (byte indexes!)\n\nfn total(values: &amp;[i32]) -&gt; i32 { values.iter().sum() }   // accepts arrays, Vecs and slices</code></pre>\n<ul><li>A slice is a pointer plus a length; creating one copies nothing.</li><li>Ranges out of bounds panic with a clear message; <code>.get(2..5)</code> returns an Option instead.</li><li><code>&amp;mut [T]</code> lets a function modify elements in place (but not add or remove).</li><li>String slices use byte positions and panic if a boundary splits a character.</li><li>Useful methods: <code>split_at</code>, <code>chunks(n)</code>, <code>windows(n)</code>, <code>first()</code>, <code>last()</code>, <code>contains()</code>, <code>iter()</code>.</li></ul>",
"ex": "fn total(values: &[i32]) -> i32 {\n    values.iter().sum()\n}\n\nfn double_all(values: &mut [i32]) {\n    for v in values.iter_mut() {\n        *v *= 2;\n    }\n}\n\nfn main() {\n    let hourly = [4, 7, 12, 9, 15, 6];\n    let lunch = &hourly[2..5];\n    println!(\"{:?} {}\", lunch, total(lunch));\n    println!(\"{} {}\", total(&hourly), total(&vec![1, 2, 3]));\n    println!(\"{:?} {:?}\", hourly.first(), hourly.get(10..12));\n    let mut v = vec![1, 2, 3, 4];\n    double_all(&mut v[1..3]);\n    println!(\"{:?}\", v);\n    for pair in hourly.windows(2).take(3) {\n        print!(\"{}->{} \", pair[0], pair[1]);\n    }\n    println!();\n    for chunk in hourly.chunks(4) {\n        print!(\"{:?} \", chunk);\n    }\n    println!();\n    let code = String::from(\"SKU-1042\");\n    let (kind, num) = code.split_at(4);\n    println!(\"{kind} {num} {}\", &code[..3]);\n}",
"task": "<p>Analyse hourly order counts with slices: <code>let hourly = [3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4];</code>. Write <code>fn busiest(window: &amp;[i32]) -> i32</code> (max of a slice) and use it on the morning (<code>&amp;hourly[..4]</code>), midday (<code>[4..8]</code>) and evening (<code>[8..]</code>) slices: print <code>11 16 13</code>. Then use <code>windows(3)</code> to find the start hour (1-based) of the busiest 3-hour stretch and its total: <code>hours 5-7: 39</code>. Finally pass <code>&amp;mut hourly_copy[10..]</code> to a function that zeroes the slice (store closed early), and print the copy's sum: <code>101</code>.</p>",
"st": "fn main() {\n    let hourly = [3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4];\n\n}",
"ck": "assert(/fn\\s+busiest\\s*\\(\\s*window\\s*:\\s*&\\[i32\\]\\s*\\)/.test(code), \"Write fn busiest(window: &[i32]) -> i32.\");\nassert(/\\.windows\\(3\\)/.test(code), \"Use windows(3).\");\nassert(/&mut\\s+\\w+\\[10\\.\\.\\]/.test(code), \"Pass &mut copy[10..] to the zeroing function.\");\nassert(out.trim() === \"11 16 13\\nhours 5-7: 39\\n101\", \"Check the three lines.\");",
"h": "for (i, w) in hourly.windows(3).enumerate() { let s: i32 = w.iter().sum(); if s > best { best = s; start = i; } }",
"s": "fn busiest(window: &[i32]) -> i32 {\n    *window.iter().max().unwrap()\n}\n\nfn close_early(slots: &mut [i32]) {\n    for s in slots.iter_mut() {\n        *s = 0;\n    }\n}\n\nfn main() {\n    let hourly = [3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4];\n    println!(\"{} {} {}\", busiest(&hourly[..4]), busiest(&hourly[4..8]), busiest(&hourly[8..]));\n    let mut best = 0;\n    let mut start = 0;\n    for (i, w) in hourly.windows(3).enumerate() {\n        let s: i32 = w.iter().sum();\n        if s > best {\n            best = s;\n            start = i;\n        }\n    }\n    println!(\"hours {}-{}: {}\", start + 1, start + 3, best);\n    let mut hourly_copy = hourly;\n    close_early(&mut hourly_copy[10..]);\n    println!(\"{}\", hourly_copy.iter().sum::<i32>());\n}",
"deeper": "<p>Hours 5–7 (14 + 9 + 16) total 39; 7–9 (16 + 12 + 10) total 38. The array is Copy (an array of i32), so <code>let mut hourly_copy = hourly;</code> duplicates it and the original is unaffected.</p>\n<p>Slices are why Rust APIs rarely take <code>&amp;Vec</code> or <code>&amp;String</code>: a function taking <code>&amp;[T]</code> or <code>&amp;str</code> works with owned values, literals and sub-ranges alike, at zero cost.</p>",
"terms": [
[
"slice",
"A borrowed view (&[T] or &str) of contiguous elements."
],
[
"range index",
"Using a..b, ..b, a.. to take a slice."
],
[
"windows",
"Overlapping sub-slices of a given length."
],
[
"chunks",
"Non-overlapping pieces of a given length."
]
],
"mistakes": [
"Out-of-range slices (panic) instead of .get().",
"Slicing strings at non-character boundaries.",
"Taking &Vec<T> where &[T] would be more flexible."
],
"recap": [
"&v[a..b], &s[a..b].",
"Functions take &[T] and &str.",
"&mut [T] to modify in place.",
"windows, chunks, split_at, get."
],
"qs": [
{
"q": "What's printed?",
"w": "Indexes 1, 2, 3.",
"p": 1,
"c": "fn main() {\n    let a = [10, 20, 30, 40, 50];\n    let s = &a[1..4];\n    println!(\"{} {:?}\", s.len(), s);\n}",
"a": "3 [20, 30, 40]"
},
{
"q": "Which parameter type accepts both an array and a Vec of i32?",
"w": "Slices are the general view.",
"o": [
"&[i32]",
"&Vec<i32>",
"[i32; 5]"
],
"a": 0
},
{
"q": "What's printed?",
"w": "get returns Option instead of panicking.",
"p": 1,
"c": "fn main() {\n    let v = vec![1, 2, 3];\n    println!(\"{:?} {:?}\", v.get(1..3), v.get(2..5));\n}",
"a": "Some([2, 3]) None"
},
{
"q": "What does creating a slice copy?",
"w": "Zero-cost view.",
"o": [
"Nothing; it's a pointer and a length",
"All the elements",
"Half the elements"
],
"a": 0
},
{
"q": "What's printed?",
"w": "String slices by byte position.",
"p": 1,
"c": "fn main() {\n    let s = \"oatmilk\";\n    println!(\"{} {}\", &s[..3], &s[3..]);\n}",
"a": "oat milk"
},
{
"q": "Which method gives overlapping sub-slices of length n?",
"w": "chunks are non-overlapping.",
"a": [
"windows",
".windows(n)"
]
}
],
"exOut": "[12, 9, 15] 36\n53 6\nSome(4) None\n[1, 4, 6, 4]\n4->7 7->12 12->9 \n[4, 7, 12, 9] [15, 6] \nSKU- 1042 SKU"
},
{
"t": "Vec in depth",
"m": 14,
"b": "<p><code>Vec&lt;T&gt;</code> is Rust's growable array, the collection you'll use most:</p>\n<pre><code>let mut orders: Vec&lt;i64&gt; = Vec::new();\nlet mut skus = vec![\"OATS\", \"TEA\"];          // macro with initial values\nlet mut buf = Vec::with_capacity(100);       // room for 100 without reallocating\norders.push(1250);\nlet last = orders.pop();                     // Option&lt;i64&gt;\norders.insert(0, 99); orders.remove(0);\norders.get(5)                                // Option&lt;&amp;i64&gt;, never panics\norders[0]                                    // panics if out of range\norders.sort(); orders.sort_by(|a, b| b.cmp(a)); orders.dedup();\norders.retain(|&amp;c| c &gt; 0);                   // keep matching elements\norders.extend([1, 2, 3]); orders.truncate(2); orders.clear();\norders.contains(&amp;1250); orders.iter().position(|&amp;c| c == 1250);</code></pre>\n<ul><li>A Vec owns its elements; dropping the Vec drops them.</li><li>Iterate by reference (<code>for o in &amp;orders</code>), by mutable reference (<code>for o in &amp;mut orders</code>), or by value, consuming the Vec (<code>for o in orders</code>).</li><li>Sorting floats needs <code>sort_by(|a, b| a.total_cmp(b))</code> because NaN breaks total ordering.</li><li><code>sort</code> is stable; <code>sort_unstable</code> is faster when ties don't matter.</li></ul>",
"ex": "fn main() {\n    let mut orders: Vec<i64> = Vec::new();\n    for c in [1250, -100, 800, 2100, 800] {\n        orders.push(c);\n    }\n    orders.retain(|&c| c > 0);\n    println!(\"{:?} len {}\", orders, orders.len());\n    orders.sort();\n    orders.dedup();\n    println!(\"{:?}\", orders);\n    orders.sort_by(|a, b| b.cmp(a));\n    println!(\"{:?} first {:?}\", orders, orders.first());\n    println!(\"{:?} {:?}\", orders.get(1), orders.get(9));\n    let last = orders.pop();\n    println!(\"{:?} {:?}\", last, orders);\n    for o in &mut orders {\n        *o += 1;\n    }\n    println!(\"{:?} {}\", orders, orders.contains(&2101));\n    let mut prices: Vec<f64> = vec![3.5, 1.25, 2.0];\n    prices.sort_by(|a, b| a.total_cmp(b));\n    println!(\"{:?}\", prices);\n    let words = vec![String::from(\"oats\"), String::from(\"tea\")];\n    for w in words {\n        print!(\"{w} \");\n    }\n    println!();\n}",
"task": "<p>Manage a pickup queue with a <code>Vec&lt;String&gt;</code>. Start with <code>vec![\"Ana\", \"Ben\", \"Cy\"]</code> converted to Strings (<code>.to_string()</code> or <code>String::from</code>). Then: push \"Dee\"; insert \"Zoe\" (a VIP) at the front; remove \"Ben\" (find it with <code>iter().position</code>, then <code>remove</code>); serve the first two with <code>remove(0)</code>, printing <code>served Zoe</code> and <code>served Ana</code>; and finally print the remaining queue with <code>{:?}</code>, its length, and whether \"Ben\" is still there: <code>[\"Cy\", \"Dee\"] 2 false</code>.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/Vec<String>|vec!\\[/.test(code) && /\\.insert\\(\\s*0/.test(code), \"Insert the VIP at index 0.\");\nassert(/\\.position\\(/.test(code) && /\\.remove\\(/.test(code), \"Find with position and remove.\");\nassert(out.trim() === \"served Zoe\\nserved Ana\\n[\\\"Cy\\\", \\\"Dee\\\"] 2 false\", \"Check the output.\");",
"h": "if let Some(i) = queue.iter().position(|n| n == \"Ben\") { queue.remove(i); }",
"s": "fn main() {\n    let mut queue: Vec<String> = vec![\"Ana\", \"Ben\", \"Cy\"].into_iter().map(String::from).collect();\n    queue.push(\"Dee\".to_string());\n    queue.insert(0, \"Zoe\".to_string());\n    if let Some(i) = queue.iter().position(|n| n == \"Ben\") {\n        queue.remove(i);\n    }\n    for _ in 0..2 {\n        let next = queue.remove(0);\n        println!(\"served {next}\");\n    }\n    let has_ben = queue.contains(&\"Ben\".to_string());\n    println!(\"{:?} {} {}\", queue, queue.len(), has_ben);\n}",
"deeper": "<p><code>remove(0)</code> shifts every remaining element left, O(n). For a real queue use <code>std::collections::VecDeque</code>, which pops from the front in O(1) (Level 3).</p>\n<p><code>queue.remove(0)</code> returns the String by value: ownership moves out of the vector to <code>next</code>, so no clone is needed to print it.</p>",
"terms": [
[
"Vec<T>",
"A growable, heap-allocated array that owns its elements."
],
[
"vec!",
"A macro creating a Vec with initial elements."
],
[
"retain",
"Keeps only elements matching a condition."
],
[
"stable sort",
"A sort preserving the order of equal elements."
]
],
"mistakes": [
"Indexing with [] when the index may be out of range (use get).",
"remove(0) in hot loops (use VecDeque).",
"sort() on floats (doesn't compile; use total_cmp)."
],
"recap": [
"push, pop, insert, remove, get, retain.",
"sort, sort_by, dedup.",
"Iterate by &, &mut, or value.",
"with_capacity when the size is known."
],
"qs": [
{
"q": "What's printed?",
"w": "Sorted, then the last element popped.",
"p": 1,
"c": "fn main() {\n    let mut v = vec![3, 1, 2];\n    v.push(5);\n    v.sort();\n    let last = v.pop();\n    println!(\"{:?} {:?}\", v, last);\n}",
"a": "[1, 2, 3] Some(5)"
},
{
"q": "What does v.get(10) return for a 3-element Vec?",
"w": "Use get for safe access.",
"o": [
"None",
"A panic",
"0"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Negatives removed.",
"p": 1,
"c": "fn main() {\n    let mut v = vec![5, -2, 8, -1];\n    v.retain(|&x| x > 0);\n    println!(\"{:?}\", v);\n}",
"a": "[5, 8]"
},
{
"q": "Why can't you call sort() on a Vec<f64>?",
"w": "Ord isn't implemented for f64.",
"o": [
"f64 has no total order because of NaN; use sort_by with total_cmp",
"Floats can't be stored in a Vec",
"sort only works on strings"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Only adjacent duplicates.",
"p": 1,
"c": "fn main() {\n    let mut v = vec![1, 1, 2, 2, 2, 3, 1];\n    v.dedup();\n    println!(\"{:?}\", v);\n}",
"a": "[1, 2, 3, 1]"
},
{
"q": "Which method preallocates space for n elements?",
"w": "Avoids reallocations.",
"a": [
"Vec::with_capacity",
"with_capacity"
]
}
],
"exOut": "[1250, 800, 2100, 800] len 4\n[800, 1250, 2100]\n[2100, 1250, 800] first Some(2100)\nSome(1250) None\nSome(800) [2100, 1250]\n[2101, 1251] true\n[1.25, 2.0, 3.5]\noats tea "
},
{
"t": "String versus &str in practice",
"m": 12,
"b": "<p>Now ownership explains Rust's two string types:</p>\n<table><tr><th></th><th><code>String</code></th><th><code>&amp;str</code></th></tr>\n<tr><td>Owns its text?</td><td>yes (heap buffer)</td><td>no (borrowed view)</td></tr>\n<tr><td>Growable?</td><td>yes</td><td>no</td></tr>\n<tr><td>Typical use</td><td>struct fields, building text, returning new text</td><td>parameters, literals, slices of other strings</td></tr></table>\n<ul><li>Take <code>&amp;str</code> parameters: callers can pass <code>&amp;my_string</code> (auto-converted), a literal, or a slice.</li><li>Return <code>String</code> when you create new text; return <code>&amp;str</code> only when returning part of an input (the result then borrows from it).</li><li>Convert: <code>s.as_str()</code> / <code>&amp;s</code> (String → &amp;str); <code>t.to_string()</code> / <code>String::from(t)</code> / <code>t.to_owned()</code> (&amp;str → String).</li><li><code>a + &amp;b</code> moves <code>a</code> and borrows <code>b</code>; <code>format!</code> borrows everything.</li></ul>",
"ex": "fn shout(s: &str) -> String {\n    s.to_uppercase() + \"!\"\n}\n\nfn first_word(s: &str) -> &str {\n    s.split_whitespace().next().unwrap_or(\"\")\n}\n\nfn main() {\n    let owned = String::from(\"oat milk\");\n    println!(\"{} {} {}\", shout(&owned), shout(\"tea\"), shout(&owned[4..]));\n    println!(\"{}\", first_word(&owned));\n    let a = String::from(\"rice \");\n    let b = String::from(\"cakes\");\n    let c = a + &b;\n    println!(\"{c} {b}\");\n    let d = format!(\"{c} and {b}\");\n    println!(\"{d}\");\n    let t: &str = d.as_str();\n    let back: String = t.to_owned();\n    println!(\"{}\", back.len());\n}",
"task": "<p>Write <code>fn initials(full_name: &amp;str) -> String</code> (first char of each word, upper-cased, e.g. <code>\"NR\"</code>), <code>fn domain(email: &amp;str) -> Option&lt;&amp;str&gt;</code> returning the part after <code>@</code> as a slice of the input (use <code>split_once('@')</code>), and <code>fn mask(card: &amp;str) -> String</code> returning <code>\"**** 4417\"</code> from the last 4 characters. Call them with a <code>String</code> (passing <code>&amp;name</code>) and with literals, printing <code>NR</code>, <code>Some(\"example.com\")</code>, <code>None</code> for <code>\"no-at-sign\"</code>, and <code>**** 4417</code> for <code>\"4111111111114417\"</code>.</p>",
"st": "fn main() {\n    let name = String::from(\"nigel romero\");\n\n}",
"ck": "assert(/fn\\s+initials\\s*\\(\\s*full_name\\s*:\\s*&str\\s*\\)\\s*->\\s*String/.test(code), \"initials takes &str and returns String.\");\nassert(/fn\\s+domain\\s*\\(\\s*email\\s*:\\s*&str\\s*\\)\\s*->\\s*Option<&str>/.test(code), \"domain returns Option<&str>.\");\nassert(/initials\\(\\s*&name\\s*\\)/.test(code), \"Pass &name to initials.\");\nassert(out.trim() === \"NR\\nSome(\\\"example.com\\\")\\nNone\\n**** 4417\", \"Check the four lines.\");",
"h": "fn domain(email: &str) -> Option<&str> { email.split_once('@').map(|(_, d)| d) }",
"s": "fn initials(full_name: &str) -> String {\n    full_name\n        .split_whitespace()\n        .filter_map(|w| w.chars().next())\n        .flat_map(|c| c.to_uppercase())\n        .collect()\n}\n\nfn domain(email: &str) -> Option<&str> {\n    email.split_once('@').map(|(_, d)| d)\n}\n\nfn mask(card: &str) -> String {\n    let last4 = &card[card.len() - 4..];\n    format!(\"**** {last4}\")\n}\n\nfn main() {\n    let name = String::from(\"nigel romero\");\n    println!(\"{}\", initials(&name));\n    println!(\"{:?}\", domain(\"nigel@example.com\"));\n    println!(\"{:?}\", domain(\"no-at-sign\"));\n    println!(\"{}\", mask(\"4111111111114417\"));\n}",
"deeper": "<p><code>domain</code> returns a slice of its input, so the compiler ties the result's lifetime to the argument: you can't drop the email string and keep using the domain. The signature <code>fn domain(email: &amp;str) -&gt; Option&lt;&amp;str&gt;</code> works without explicit lifetime annotations thanks to <em>lifetime elision</em> (Level 5).</p>\n<p>The iterator chain in <code>initials</code> (filter_map, flat_map, collect into a String) previews Level 5. A plain loop pushing chars is just as correct.</p>",
"terms": [
[
"to_owned",
"Creates an owned value (String) from a borrowed one (&str)."
],
[
"as_str",
"Borrows a String as &str."
],
[
"deref coercion",
"Automatic conversion of &String to &str at call sites."
],
[
"lifetime elision",
"Rules letting the compiler infer how returned references relate to inputs."
]
],
"mistakes": [
"Taking &String parameters (less flexible than &str).",
"Returning &str to newly created text (doesn't compile; return String).",
"Using + and being surprised the left String moved."
],
"recap": [
"Parameters: &str. New text: String.",
"&s or as_str() to borrow; to_string()/to_owned() to own.",
"format! borrows; + moves the left side.",
"Returned slices borrow from inputs."
],
"qs": [
{
"q": "What's printed?",
"w": "&String coerces to &str.",
"p": 1,
"c": "fn greet(name: &str) -> String {\n    format!(\"hi {name}\")\n}\n\nfn main() {\n    let n = String::from(\"Ana\");\n    println!(\"{} {}\", greet(&n), greet(\"Ben\"));\n}",
"a": "hi Ana hi Ben"
},
{
"q": "Which should a function return when it builds new text?",
"w": "New text needs an owner.",
"o": [
"String",
"&str"
],
"a": 0
},
{
"q": "What's printed?",
"w": "a moved into c; b was only borrowed.",
"p": 1,
"c": "fn main() {\n    let a = String::from(\"oat\");\n    let b = String::from(\"s\");\n    let c = a + &b;\n    println!(\"{c} {b}\");\n}",
"a": "oats s"
},
{
"q": "Which method converts a &str into a String?",
"w": "Allocates an owned copy.",
"o": [
"to_string() (or to_owned(), String::from)",
"as_str()",
"borrow()"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two slices of email.",
"p": 1,
"c": "fn main() {\n    let email = String::from(\"ana@shop.com\");\n    let (user, host) = email.split_once('@').unwrap();\n    println!(\"{host} {user}\");\n}",
"a": "shop.com ana"
},
{
"q": "What's the name for the automatic conversion of &String to &str?",
"w": "Works at function calls.",
"a": "deref coercion"
}
],
"exOut": "OAT MILK! TEA! MILK!\noat\nrice cakes cakes\nrice cakes and cakes\n20"
},
{
"t": "Ownership in function design",
"m": 12,
"b": "<p>A function's signature tells you exactly what it does with its arguments:</p>\n<table><tr><th>Signature</th><th>Meaning</th></tr>\n<tr><td><code>fn f(x: T)</code></td><td>takes ownership (consumes x, or copies it if T is Copy)</td></tr>\n<tr><td><code>fn f(x: &amp;T)</code></td><td>reads x temporarily</td></tr>\n<tr><td><code>fn f(x: &amp;mut T)</code></td><td>modifies x in place</td></tr>\n<tr><td><code>fn f() -&gt; T</code></td><td>gives the caller a new owned value</td></tr></table>\n<ul><li>Default to borrowing (<code>&amp;T</code>). Take ownership when the function stores the value (in a struct or collection) or transforms and returns it.</li><li>\"Builder\" style functions take <code>self</code> by value and return it, letting calls chain without clones.</li><li>When the compiler says \"value moved here\", either borrow instead, clone deliberately, or restructure so the move happens last.</li><li><code>std::mem::take(&amp;mut v)</code> moves a value out of a <code>&amp;mut</code>, leaving the default (empty) value behind.</li></ul>",
"ex": "fn summarize(orders: &[i64]) -> String {\n    format!(\"{} orders, {} cents\", orders.len(), orders.iter().sum::<i64>())\n}\n\nfn add_order(orders: &mut Vec<i64>, cents: i64) {\n    orders.push(cents);\n}\n\nfn archive(orders: Vec<i64>) -> usize {\n    orders.len()\n}\n\nfn with_fee(mut orders: Vec<i64>, fee: i64) -> Vec<i64> {\n    for o in orders.iter_mut() {\n        *o += fee;\n    }\n    orders\n}\n\nfn main() {\n    let mut today = vec![1250, 800];\n    add_order(&mut today, 2100);\n    println!(\"{}\", summarize(&today));\n    let today = with_fee(today, 50);\n    println!(\"{:?}\", today);\n    let mut batch = today;\n    let taken = std::mem::take(&mut batch);\n    println!(\"{} {}\", batch.len(), archive(taken));\n}",
"task": "<p>Model an end-of-shift drawer. Write <code>fn count(drawer: &amp;[i64]) -> i64</code> (reads), <code>fn deposit(drawer: &amp;mut Vec&lt;i64&gt;, cents: i64)</code> (modifies), <code>fn close_out(drawer: &amp;mut Vec&lt;i64&gt;) -> Vec&lt;i64&gt;</code> (uses <code>std::mem::take</code> to hand back all the money and leave the drawer empty), and <code>fn bank(bag: Vec&lt;i64&gt;) -> String</code> (consumes the bag and returns <code>\"banked 3 items, 4250 cents\"</code>). Deposit 2000, 1250 and 1000 into an empty drawer, print the count (<code>4250</code>), close out, print the drawer's count after (<code>0</code>) and the bank message.</p>",
"st": "fn main() {\n    let mut drawer: Vec<i64> = Vec::new();\n\n}",
"ck": "assert(/fn\\s+count\\s*\\(\\s*drawer\\s*:\\s*&\\[i64\\]\\s*\\)/.test(code) && /fn\\s+deposit\\s*\\(\\s*drawer\\s*:\\s*&mut\\s+Vec<i64>/.test(code), \"count borrows a slice; deposit takes &mut Vec<i64>.\");\nassert(/std::mem::take|mem::take/.test(code), \"Use std::mem::take in close_out.\");\nassert(/fn\\s+bank\\s*\\(\\s*bag\\s*:\\s*Vec<i64>\\s*\\)\\s*->\\s*String/.test(code), \"bank takes ownership of the bag.\");\nassert(out.trim() === \"4250\\n0\\nbanked 3 items, 4250 cents\", \"Check the three lines.\");",
"h": "fn close_out(drawer: &mut Vec<i64>) -> Vec<i64> { std::mem::take(drawer) }",
"s": "fn count(drawer: &[i64]) -> i64 {\n    drawer.iter().sum()\n}\n\nfn deposit(drawer: &mut Vec<i64>, cents: i64) {\n    drawer.push(cents);\n}\n\nfn close_out(drawer: &mut Vec<i64>) -> Vec<i64> {\n    std::mem::take(drawer)\n}\n\nfn bank(bag: Vec<i64>) -> String {\n    format!(\"banked {} items, {} cents\", bag.len(), bag.iter().sum::<i64>())\n}\n\nfn main() {\n    let mut drawer: Vec<i64> = Vec::new();\n    for c in [2000, 1250, 1000] {\n        deposit(&mut drawer, c);\n    }\n    println!(\"{}\", count(&drawer));\n    let bag = close_out(&mut drawer);\n    println!(\"{}\", count(&drawer));\n    println!(\"{}\", bank(bag));\n}",
"deeper": "<p>Each signature documents intent: count can't change the drawer, deposit can't steal it, bank can't be called twice with the same bag (it's consumed). Code reviewers in Rust read signatures this way, and the compiler enforces them.</p>\n<p><code>mem::take</code> works for any type implementing <code>Default</code> (empty Vec, empty String, 0). Its cousins <code>mem::replace</code> and <code>mem::swap</code> exchange values behind mutable references without cloning.</p>",
"terms": [
[
"consume",
"Take ownership of a value so the caller can no longer use it."
],
[
"std",
"mem::take :: Moves a value out of a &mut, leaving its default."
],
[
"builder pattern",
"Methods taking and returning self to chain configuration."
],
[
"Default",
"A trait giving a type's empty or zero value."
]
],
"mistakes": [
"Taking ownership when a borrow would do (forces callers to clone).",
"Cloning to work around a move instead of rethinking the design.",
"Returning references to temporaries."
],
"recap": [
"T consumes, &T reads, &mut T modifies, -> T gives.",
"Borrow by default.",
"mem::take to move out of a &mut.",
"Signatures document intent."
],
"qs": [
{
"q": "What does fn store(item: String) signal about the argument?",
"w": "The caller can't use it afterwards.",
"o": [
"The function takes ownership of it",
"It only reads it",
"It modifies it in place"
],
"a": 0
},
{
"q": "What's printed?",
"w": "v is left empty.",
"p": 1,
"c": "fn main() {\n    let mut v = vec![1, 2, 3];\n    let old = std::mem::take(&mut v);\n    println!(\"{} {}\", v.len(), old.len());\n}",
"a": "0 3"
},
{
"q": "Which signature should a function have that only prints a Vec<i32>?",
"w": "Borrow for reading.",
"o": [
"fn show(v: &[i32])",
"fn show(v: Vec<i32>)",
"fn show(v: &mut Vec<i32>)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Modified through &mut.",
"p": 1,
"c": "fn push_twice(v: &mut Vec<i32>, x: i32) {\n    v.push(x);\n    v.push(x);\n}\n\nfn main() {\n    let mut v = Vec::new();\n    push_twice(&mut v, 7);\n    println!(\"{:?}\", v);\n}",
"a": "[7, 7]"
},
{
"q": "What's printed?",
"w": "Ownership flows through the calls.",
"p": 1,
"c": "fn add(mut v: Vec<i32>, x: i32) -> Vec<i32> {\n    v.push(x);\n    v\n}\n\nfn main() {\n    let v = add(add(Vec::new(), 1), 2);\n    println!(\"{:?}\", v);\n}",
"a": "[1, 2]"
},
{
"q": "Which trait gives the value mem::take leaves behind?",
"w": "Empty Vec, 0, \"\".",
"a": "Default"
}
],
"exOut": "3 orders, 4150 cents\n[1300, 850, 2150]\n0 3"
},
{
"t": "Level project: a tip-pool splitter",
"m": 35,
"project": true,
"b": "<p>Restaurants and delivery hubs often pool tips and split them by hours worked. Build the splitter with borrowing-friendly functions. Requirements:</p>\n<ul><li>Workers are parallel data: <code>names: Vec&lt;String&gt;</code> and <code>minutes: Vec&lt;i64&gt;</code>; tips are a <code>Vec&lt;i64&gt;</code> of cents.</li><li><code>fn pool_total(tips: &amp;[i64]) -&gt; i64</code>.</li><li><code>fn shares(pool: i64, minutes: &amp;[i64]) -&gt; Vec&lt;i64&gt;</code>: each worker's share is <code>pool * minutes[i] / total_minutes</code> (rounded down); the leftover cents (pool minus the sum of shares) go one cent each to workers in order of largest fractional remainder, ties by earlier position, so the shares always add up exactly to the pool.</li><li><code>fn report(names: &amp;[String], shares: &amp;[i64]) -&gt; Vec&lt;String&gt;</code> producing lines like <code>Ana    $41.15</code> (name left-aligned in 6).</li><li>Remove workers with zero minutes before splitting (use <code>retain</code> on indexes or rebuild the vectors).</li></ul>\n<p>The demo must print:</p>\n<pre><code>pool $120.00 across 3 workers\nAna   $45.71\nBen   $40.00\nCy    $34.29\ncheck $120.00</code></pre>",
"ex": "fn main() {\n    let pool = 1000;\n    let minutes = [1, 1, 1];\n    let total: i64 = minutes.iter().sum();\n    let base: Vec<i64> = minutes.iter().map(|m| pool * m / total).collect();\n    let leftover = pool - base.iter().sum::<i64>();\n    println!(\"{:?} leftover {}\", base, leftover);\n}",
"task": "<p>Implement the splitter for the starter data. The zero-minute worker (Dee) must be removed before splitting.</p>",
"st": "fn main() {\n    let names: Vec<String> = [\"Ana\", \"Ben\", \"Dee\", \"Cy\"].iter().map(|s| s.to_string()).collect();\n    let minutes: Vec<i64> = vec![480, 420, 0, 360];\n    let tips: Vec<i64> = vec![4500, 2750, 1250, 3500];\n\n}",
"ck": "assert(/fn\\s+pool_total\\s*\\(\\s*tips\\s*:\\s*&\\[i64\\]\\s*\\)/.test(code), \"Write pool_total(tips: &[i64]).\");\nassert(/fn\\s+shares\\s*\\(\\s*pool\\s*:\\s*i64\\s*,\\s*minutes\\s*:\\s*&\\[i64\\]\\s*\\)\\s*->\\s*Vec<i64>/.test(code), \"Write shares(pool: i64, minutes: &[i64]) -> Vec<i64>.\");\nassert(/fn\\s+report\\s*\\(\\s*names\\s*:\\s*&\\[String\\]/.test(code), \"Write report(names: &[String], shares: &[i64]).\");\nassert(out.trim() === \"pool $120.00 across 3 workers\\nAna   $45.71\\nBen   $40.00\\nCy    $34.29\\ncheck $120.00\", \"Check the output line by line.\");",
"h": "Remainders: let rem: Vec<i64> = minutes.iter().map(|m| pool * m % total).collect(); then repeatedly give a cent to the index with the largest remainder not yet given one.",
"s": "fn pool_total(tips: &[i64]) -> i64 {\n    tips.iter().sum()\n}\n\nfn shares(pool: i64, minutes: &[i64]) -> Vec<i64> {\n    let total: i64 = minutes.iter().sum();\n    let mut out: Vec<i64> = minutes.iter().map(|m| pool * m / total).collect();\n    let leftover = pool - out.iter().sum::<i64>();\n    let mut order: Vec<usize> = (0..minutes.len()).collect();\n    order.sort_by(|&a, &b| {\n        let ra = pool * minutes[a] % total;\n        let rb = pool * minutes[b] % total;\n        rb.cmp(&ra).then(a.cmp(&b))\n    });\n    for &i in order.iter().take(leftover as usize) {\n        out[i] += 1;\n    }\n    out\n}\n\nfn money(c: i64) -> String {\n    format!(\"${}.{:02}\", c / 100, c % 100)\n}\n\nfn report(names: &[String], shares: &[i64]) -> Vec<String> {\n    names\n        .iter()\n        .zip(shares)\n        .map(|(n, s)| format!(\"{:<6}{}\", n, money(*s)))\n        .collect()\n}\n\nfn main() {\n    let names: Vec<String> = [\"Ana\", \"Ben\", \"Dee\", \"Cy\"].iter().map(|s| s.to_string()).collect();\n    let minutes: Vec<i64> = vec![480, 420, 0, 360];\n    let tips: Vec<i64> = vec![4500, 2750, 1250, 3500];\n    let mut working_names = Vec::new();\n    let mut working_minutes = Vec::new();\n    for (n, &m) in names.iter().zip(&minutes) {\n        if m > 0 {\n            working_names.push(n.clone());\n            working_minutes.push(m);\n        }\n    }\n    let pool = pool_total(&tips);\n    println!(\"pool {} across {} workers\", money(pool), working_names.len());\n    let split = shares(pool, &working_minutes);\n    for line in report(&working_names, &split) {\n        println!(\"{line}\");\n    }\n    println!(\"check {}\", money(split.iter().sum()));\n}",
"deeper": "<p>This is the <strong>largest remainder method</strong>, used for splitting money and allocating parliamentary seats: rounding every share down and then handing out the leftover units by fractional part guarantees the shares sum exactly to the total, with no cent appearing or vanishing.</p>\n<p>Every function borrows its inputs except where data must be kept: the only clones are of the names copied into the working list. That's typical of well-designed Rust: owned data in a few places, borrowed views everywhere else.</p>",
"terms": [
[
"largest remainder method",
"Allocating leftover units by largest fractional parts."
],
[
"parallel vectors",
"Separate vectors whose elements correspond by index."
],
[
"zip",
"Pairs up two iterators element by element."
]
],
"mistakes": [
"Rounding each share independently (totals off by a cent).",
"Dividing by zero when every worker has zero minutes.",
"Mismatched lengths in parallel vectors."
],
"recap": [
"Borrow slices for read-only work.",
"Exact integer splitting with remainders.",
"Filter before splitting.",
"Verify the shares sum to the pool."
],
"mac": "<p>On your Mac, read the worker list from a CSV with <code>std::fs::read_to_string</code>, and try a pool that doesn't divide evenly by three to watch the remainders get assigned.</p>",
"qs": [
{
"q": "What is the total pool in cents?",
"w": "4500 + 2750 + 1250 + 3500.",
"a": "12000"
},
{
"q": "How many minutes do the three working staff total?",
"w": "480 + 420 + 360.",
"a": "1260"
},
{
"q": "Why are leftover cents assigned by largest remainder?",
"w": "No cent lost or invented.",
"o": [
"So the shares sum exactly to the pool, fairly",
"To favour the first worker",
"To avoid integer division"
],
"a": 0
},
{
"q": "Which iterator method pairs names with shares?",
"w": "Element by element.",
"o": [
"zip",
"chain",
"flat_map"
],
"a": 0
},
{
"q": "Why does report take &[String] rather than Vec<String>?",
"w": "Borrow by default.",
"o": [
"It only reads the names, so borrowing avoids moves and clones",
"Vec can't be iterated",
"Strings can't be moved"
],
"a": 0
},
{
"q": "What would happen without removing Dee?",
"w": "Zero minutes, zero share.",
"o": [
"Nothing breaks: she'd get $0.00, but she'd appear in the report",
"Division by zero",
"A compile error"
],
"a": 0
}
],
"exOut": "[333, 333, 333] leftover 1"
}
],
"predict": [
{
"c": "fn main() {\n    let a = vec![1, 2, 3];\n    let b = &a;\n    println!(\"{} {}\", a.len(), b.len());\n}",
"o": [
"3 3",
"Compile error"
],
"a": "3 3",
"why": "A shared borrow doesn't move a."
},
{
"c": "fn main() {\n    let mut s = String::from(\"ab\");\n    let r = &mut s;\n    r.push('c');\n    println!(\"{s}\");\n}",
"o": [
"abc",
"ab"
],
"a": "abc",
"why": "The &mut borrow ended before println."
},
{
"c": "fn main() {\n    let v = vec![10, 20, 30];\n    let s = &v[1..];\n    println!(\"{}\", s[0] + s.len() as i32);\n}",
"o": [
"22",
"12"
],
"a": "22",
"why": "20 + 2."
},
{
"c": "fn main() {\n    let x = String::from(\"hi\");\n    let y = x.clone();\n    let z = y;\n    println!(\"{}{}\", x, z);\n}",
"o": [
"hihi",
"Compile error"
],
"a": "hihi",
"why": "x was cloned, not moved."
},
{
"c": "fn main() {\n    let mut v = vec![3, 1, 2];\n    v.sort_by(|a, b| b.cmp(a));\n    println!(\"{:?}\", v);\n}",
"o": [
"[3, 2, 1]",
"[1, 2, 3]"
],
"a": "[3, 2, 1]",
"why": "Reversed comparison."
},
{
"c": "fn main() {\n    let arr = [1, 2, 3];\n    let mut copy = arr;\n    copy[0] = 9;\n    println!(\"{} {}\", arr[0], copy[0]);\n}",
"o": [
"1 9",
"9 9"
],
"a": "1 9",
"why": "Arrays of i32 are Copy."
},
{
"c": "fn main() {\n    let s = \"hello world\";\n    let w = s.split(' ').next().unwrap();\n    println!(\"{} {}\", w, w.len());\n}",
"o": [
"hello 5",
"hello world 11"
],
"a": "hello 5",
"why": "The first piece."
},
{
"c": "fn main() {\n    let mut v: Vec<i32> = Vec::with_capacity(10);\n    v.push(1);\n    println!(\"{} {}\", v.len(), v.capacity() >= 10);\n}",
"o": [
"1 true",
"10 true"
],
"a": "1 true",
"why": "Capacity isn't length."
},
{
"c": "fn main() {\n    let v = vec![1, 2, 3, 4, 5, 6, 7];\n    let n = v.chunks(3).count();\n    println!(\"{n}\");\n}",
"o": [
"3",
"2"
],
"a": "3",
"why": "[1,2,3] [4,5,6] [7]."
},
{
"c": "fn main() {\n    let mut total = 0;\n    let v = vec![5, 10, 15];\n    for x in &v {\n        total += x;\n    }\n    println!(\"{} {}\", total, v.len());\n}",
"o": [
"30 3",
"Compile error"
],
"a": "30 3",
"why": "Iterating by reference keeps v."
}
],
"bugs": [
{
"c": "fn main() {\n    let orders = vec![1250, 800];\n    let archived = orders;\n    println!(\"{} orders\", orders.len());\n    let _ = archived;\n}",
"o": "2 orders",
"tip": "orders was moved into archived, so using it is a compile error. Borrow (or clone) instead.",
"fix": "fn main() {\n    let orders = vec![1250, 800];\n    let archived = &orders;\n    println!(\"{} orders\", orders.len());\n    let _ = archived;\n}"
},
{
"c": "fn add_fee(orders: Vec<i64>, fee: i64) {\n    let mut orders = orders;\n    for o in orders.iter_mut() {\n        *o += fee;\n    }\n}\n\nfn main() {\n    let orders = vec![100, 200];\n    add_fee(orders.clone(), 5);\n    println!(\"{:?}\", orders);\n}",
"o": "[105, 205]",
"tip": "add_fee changes a clone, which is then dropped. Take &mut Vec<i64> and pass &mut orders.",
"fix": "fn add_fee(orders: &mut Vec<i64>, fee: i64) {\n    for o in orders.iter_mut() {\n        *o += fee;\n    }\n}\n\nfn main() {\n    let mut orders = vec![100, 200];\n    add_fee(&mut orders, 5);\n    println!(\"{:?}\", orders);\n}"
},
{
"c": "fn main() {\n    let prices = vec![100, 200, 300];\n    let mut total = 0;\n    for p in prices.iter() {\n        let mut p = *p;\n        p += 10;\n        total += 1;\n        let _ = p;\n    }\n    println!(\"total {total}\");\n}",
"o": "total 630",
"tip": "The loop adds 1 per item instead of the price plus 10. Add the adjusted price to total.",
"fix": "fn main() {\n    let prices = vec![100, 200, 300];\n    let mut total = 0;\n    for p in prices.iter() {\n        total += *p + 10;\n    }\n    println!(\"total {total}\");\n}"
},
{
"c": "fn main() {\n    let code = \"SKU-1042\";\n    let num = &code[3..];\n    println!(\"{num}\");\n}",
"o": "1042",
"tip": "The slice starts at index 3, the dash. Start at 4 (or use split_once('-')).",
"fix": "fn main() {\n    let code = \"SKU-1042\";\n    let num = &code[4..];\n    println!(\"{num}\");\n}"
},
{
"c": "fn main() {\n    let mut queue = vec![\"Ana\", \"Ben\", \"Cy\"];\n    let first = queue.pop().unwrap();\n    println!(\"served {first}, {} waiting\", queue.len());\n    queue.clear();\n}",
"o": "served Ana, 2 waiting",
"tip": "pop removes from the end (Cy). Serve from the front with remove(0) (or use a VecDeque).",
"fix": "fn main() {\n    let mut queue = vec![\"Ana\", \"Ben\", \"Cy\"];\n    let first = queue.remove(0);\n    println!(\"served {first}, {} waiting\", queue.len());\n    queue.clear();\n}"
},
{
"c": "fn main() {\n    let mut v = vec![1, 2, 3];\n    let first = &v[0];\n    v.push(4);\n    println!(\"{first}\");\n}",
"o": "1",
"tip": "push may reallocate while first still borrows v, so this doesn't compile. Copy the value out (let first = v[0];) before pushing.",
"fix": "fn main() {\n    let mut v = vec![1, 2, 3];\n    let first = v[0];\n    v.push(4);\n    println!(\"{first}\");\n}"
},
{
"c": "fn main() {\n    let tips = vec![450, 0, 320, 0];\n    let mut kept = tips.clone();\n    kept.retain(|&t| t == 0);\n    println!(\"{:?}\", kept);\n}",
"o": "[450, 320]",
"tip": "retain keeps elements where the closure is true; this keeps the zeros. Keep t != 0.",
"fix": "fn main() {\n    let tips = vec![450, 0, 320, 0];\n    let mut kept = tips.clone();\n    kept.retain(|&t| t != 0);\n    println!(\"{:?}\", kept);\n}"
},
{
"c": "fn shares(pool: i64, n: i64) -> Vec<i64> {\n    vec![pool / n; n as usize]\n}\n\nfn main() {\n    let s = shares(1000, 3);\n    println!(\"{:?} sum {}\", s, s.iter().sum::<i64>());\n}",
"o": "[334, 333, 333] sum 1000",
"tip": "Integer division drops the leftover cent (sum 999). Give the remainder to the first shares.",
"fix": "fn shares(pool: i64, n: i64) -> Vec<i64> {\n    let mut v = vec![pool / n; n as usize];\n    for i in 0..(pool % n) as usize {\n        v[i] += 1;\n    }\n    v\n}\n\nfn main() {\n    let s = shares(1000, 3);\n    println!(\"{:?} sum {}\", s, s.iter().sum::<i64>());\n}"
}
]
});
