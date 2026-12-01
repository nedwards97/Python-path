/* generated from course-src/rust/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Smart pointers and fearless concurrency",
"blurb": "Ownership beyond the basics and safe parallelism: Box and recursive types, Rc and RefCell for shared, mutable data, threads with move closures and scoped threads, message passing with channels, shared state with Arc, Mutex, RwLock and atomics, and how Send and Sync make data races compile errors, ending with a parallel order-batch processor.",
"lessons": [
{
"t": "Box and recursive types",
"m": 12,
"b": "<p><code>Box&lt;T&gt;</code> puts a value on the heap and owns it. You need it in three situations:</p>\n<ul><li><strong>Recursive types</strong>, whose size would otherwise be infinite: a tree node containing nodes.</li><li><strong>Trait objects</strong>: <code>Box&lt;dyn Trait&gt;</code> (Level 3).</li><li><strong>Large values</strong> you want to move cheaply (moving a Box copies one pointer).</li></ul>\n<pre><code>enum Expr {\n    Num(i64),\n    Add(Box&lt;Expr&gt;, Box&lt;Expr&gt;),\n    Mul(Box&lt;Expr&gt;, Box&lt;Expr&gt;),\n}\n\nfn eval(e: &amp;Expr) -&gt; i64 {\n    match e {\n        Expr::Num(n) =&gt; *n,\n        Expr::Add(a, b) =&gt; eval(a) + eval(b),\n        Expr::Mul(a, b) =&gt; eval(a) * eval(b),\n    }\n}</code></pre>\n<ul><li>Box dereferences automatically (<code>Deref</code>), so <code>eval(a)</code> works on a <code>&amp;Box&lt;Expr&gt;</code>.</li><li>When a Box is dropped, its contents are dropped and the memory freed (<code>Drop</code>), recursively for whole trees.</li><li>Implement <code>Drop</code> yourself for custom cleanup (closing connections, logging); Rust calls it automatically, in reverse order of declaration.</li></ul>",
"ex": "enum Expr {\n    Num(i64),\n    Add(Box<Expr>, Box<Expr>),\n    Mul(Box<Expr>, Box<Expr>),\n}\n\nfn eval(e: &Expr) -> i64 {\n    match e {\n        Expr::Num(n) => *n,\n        Expr::Add(a, b) => eval(a) + eval(b),\n        Expr::Mul(a, b) => eval(a) * eval(b),\n    }\n}\n\nfn show(e: &Expr) -> String {\n    match e {\n        Expr::Num(n) => n.to_string(),\n        Expr::Add(a, b) => format!(\"({} + {})\", show(a), show(b)),\n        Expr::Mul(a, b) => format!(\"{} * {}\", show(a), show(b)),\n    }\n}\n\nstruct Drawer {\n    name: &'static str,\n}\n\nimpl Drop for Drawer {\n    fn drop(&mut self) {\n        println!(\"closing {}\", self.name);\n    }\n}\n\nfn main() {\n    let e = Expr::Mul(Box::new(Expr::Add(Box::new(Expr::Num(2)), Box::new(Expr::Num(3)))), Box::new(Expr::Num(4)));\n    println!(\"{} = {}\", show(&e), eval(&e));\n    let big = Box::new([0u8; 1024]);\n    println!(\"{}\", big.len());\n    let _a = Drawer { name: \"A\" };\n    let _b = Drawer { name: \"B\" };\n    println!(\"end of main\");\n}",
"task": "<p>Model a category tree for a store with <code>struct Category { name: String, items: u32, children: Vec&lt;Category&gt; }</code> (a Vec already provides the heap indirection, so no Box needed there) and an expression-style discount rule with <code>enum Rule { Pct(i64), Flat(i64), Then(Box&lt;Rule&gt;, Box&lt;Rule&gt;) }</code>. Write <code>fn total_items(c: &amp;Category) -> u32</code> (recursive) and <code>fn depth(c: &amp;Category) -> u32</code>, and <code>fn apply(r: &amp;Rule, cents: i64) -> i64</code> (Pct: minus percent, truncating; Flat: minus amount, not below 0; Then: apply the first then the second). Print <code>total items 34</code>, <code>depth 3</code>, and <code>4000</code> for <code>Then(Pct(10), Flat(500))</code> on 5000.</p>",
"st": "fn main() {\n\n}",
"ck": "assert(/Then\\(\\s*Box<Rule>\\s*,\\s*Box<Rule>\\s*\\)/.test(code), \"Define Rule::Then(Box<Rule>, Box<Rule>).\");\nassert(/fn\\s+total_items\\s*\\(\\s*c\\s*:\\s*&Category\\s*\\)/.test(code), \"Write the recursive total_items.\");\nassert(out.trim() === \"total items 34\\ndepth 3\\n4000\", \"Check the three lines.\");",
"h": "fn total_items(c: &Category) -> u32 { c.items + c.children.iter().map(total_items).sum::<u32>() }",
"s": "struct Category {\n    name: String,\n    items: u32,\n    children: Vec<Category>,\n}\n\nenum Rule {\n    Pct(i64),\n    Flat(i64),\n    Then(Box<Rule>, Box<Rule>),\n}\n\nfn total_items(c: &Category) -> u32 {\n    c.items + c.children.iter().map(total_items).sum::<u32>()\n}\n\nfn depth(c: &Category) -> u32 {\n    1 + c.children.iter().map(depth).max().unwrap_or(0)\n}\n\nfn apply(r: &Rule, cents: i64) -> i64 {\n    match r {\n        Rule::Pct(p) => cents - cents * p / 100,\n        Rule::Flat(a) => (cents - a).max(0),\n        Rule::Then(a, b) => apply(b, apply(a, cents)),\n    }\n}\n\nfn leaf(name: &str, items: u32) -> Category {\n    Category { name: name.to_string(), items, children: Vec::new() }\n}\n\nfn main() {\n    let store = Category {\n        name: \"store\".to_string(),\n        items: 0,\n        children: vec![\n            Category { name: \"grocery\".to_string(), items: 4, children: vec![leaf(\"dairy\", 8), leaf(\"produce\", 12)] },\n            Category { name: \"pharmacy\".to_string(), items: 10, children: vec![] },\n        ],\n    };\n    println!(\"total items {}\", total_items(&store));\n    println!(\"depth {}\", depth(&store));\n    let rule = Rule::Then(Box::new(Rule::Pct(10)), Box::new(Rule::Flat(500)));\n    println!(\"{}\", apply(&rule, 5000));\n    let _ = &store.name;\n}",
"deeper": "<p><code>Vec&lt;Category&gt;</code> works without Box because a Vec is a fixed-size handle (pointer, length, capacity) whatever it contains. An enum like <code>Rule</code> holding a <code>Rule</code> directly would be infinitely large, so the compiler insists on a pointer: \"recursive type has infinite size; insert some indirection\".</p>\n<p>The Rule tree is a tiny interpreter: data describes the computation, and <code>apply</code> walks it. Rule engines, query planners and compilers are all built this way.</p>",
"terms": [
[
"Box<T>",
"An owned pointer to a heap-allocated T."
],
[
"recursive type",
"A type that contains itself, needing indirection."
],
[
"Deref",
"The trait letting smart pointers be used like references."
],
[
"Drop",
"The trait whose drop method runs when a value goes out of scope."
]
],
"mistakes": [
"Recursive enums without Box (infinite size).",
"Boxing small values for no reason.",
"Calling drop() manually where scope ending would do."
],
"recap": [
"Box for recursion, trait objects and large moves.",
"Auto-deref.",
"Drop runs automatically, in reverse order.",
"Vec already provides indirection."
],
"qs": [
{
"q": "What's printed?",
"w": "A recursive list.",
"p": 1,
"c": "enum List {\n    Cons(i32, Box<List>),\n    Nil,\n}\n\nfn sum(l: &List) -> i32 {\n    match l {\n        List::Cons(v, rest) => v + sum(rest),\n        List::Nil => 0,\n    }\n}\n\nfn main() {\n    let l = List::Cons(1, Box::new(List::Cons(2, Box::new(List::Cons(3, Box::new(List::Nil))))));\n    println!(\"{}\", sum(&l));\n}",
"a": "6"
},
{
"q": "Why does enum Node { Leaf, Pair(Node, Node) } fail to compile?",
"w": "Box<Node> fixes it.",
"o": [
"Its size would be infinite; it needs Box for indirection",
"Enums can't contain themselves at all",
"Pair needs field names"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Dropped in reverse order.",
"p": 1,
"c": "struct Noisy(&'static str);\n\nimpl Drop for Noisy {\n    fn drop(&mut self) {\n        print!(\" {}\", self.0);\n    }\n}\n\nfn main() {\n    let _a = Noisy(\"a\");\n    let _b = Noisy(\"b\");\n    print!(\"body\");\n}",
"a": "body b a"
},
{
"q": "What does moving a Box<[u8; 100000]> copy?",
"w": "Cheap moves.",
"o": [
"Just the pointer",
"All 100000 bytes"
],
"a": 0
},
{
"q": "Which trait lets you run code when a value goes out of scope?",
"w": "fn drop(&mut self).",
"a": "Drop"
},
{
"q": "Which trait lets a Box<T> be used like a &T?",
"w": "Auto-dereferencing.",
"a": "Deref"
}
],
"exOut": "(2 + 3) * 4 = 20\n1024\nend of main\nclosing B\nclosing A"
},
{
"t": "Rc, RefCell and interior mutability",
"m": 14,
"b": "<p>Ownership allows one owner. Sometimes data genuinely has several owners (a graph, a shared configuration), or must be changed through a shared reference. Two tools handle this in single-threaded code:</p>\n<ul><li><code>Rc&lt;T&gt;</code> (reference counted): shared ownership. <code>Rc::clone(&amp;x)</code> bumps a counter instead of copying the data; the value is dropped when the last Rc goes away. Rc gives read-only access.</li><li><code>RefCell&lt;T&gt;</code>: <strong>interior mutability</strong>. Lets you mutate through a shared reference by moving the borrowing rules to run time: <code>.borrow()</code> and <code>.borrow_mut()</code> panic if you break them (two mutable borrows at once).</li><li><code>Rc&lt;RefCell&lt;T&gt;&gt;</code> combines both: shared ownership of mutable data.</li><li><code>Cell&lt;T&gt;</code> is a lighter interior-mutability type for Copy values (<code>get</code>/<code>set</code>).</li><li><code>Weak&lt;T&gt;</code> (from <code>Rc::downgrade</code>) points without owning, breaking reference cycles (parent ↔ child) that would otherwise leak.</li><li>These are single-threaded; across threads use Arc and Mutex (later this level).</li></ul>\n<pre><code>let cart = Rc::new(RefCell::new(Vec::new()));\nlet ui = Rc::clone(&amp;cart);\ncart.borrow_mut().push(\"oats\");\nprintln!(\"{} {}\", ui.borrow().len(), Rc::strong_count(&amp;cart));   // 1 2</code></pre>",
"ex": "use std::cell::{Cell, RefCell};\nuse std::rc::{Rc, Weak};\n\nstruct Store {\n    name: String,\n    staff: RefCell<Vec<Rc<Worker>>>,\n}\n\nstruct Worker {\n    name: String,\n    store: RefCell<Weak<Store>>,\n    shifts: Cell<u32>,\n}\n\nfn main() {\n    let cart = Rc::new(RefCell::new(Vec::new()));\n    let ui = Rc::clone(&cart);\n    cart.borrow_mut().push(\"oats\");\n    ui.borrow_mut().push(\"tea\");\n    println!(\"{} items, {} owners\", cart.borrow().len(), Rc::strong_count(&cart));\n\n    let store = Rc::new(Store { name: \"Downtown\".to_string(), staff: RefCell::new(vec![]) });\n    let ana = Rc::new(Worker { name: \"Ana\".to_string(), store: RefCell::new(Weak::new()), shifts: Cell::new(0) });\n    *ana.store.borrow_mut() = Rc::downgrade(&store);\n    store.staff.borrow_mut().push(Rc::clone(&ana));\n    ana.shifts.set(ana.shifts.get() + 1);\n    let home = ana.store.borrow().upgrade().map(|s| s.name.clone());\n    println!(\"{} works at {:?}, {} shift\", ana.name, home, ana.shifts.get());\n    println!(\"strong {} weak {}\", Rc::strong_count(&store), Rc::weak_count(&store));\n\n    let c = RefCell::new(5);\n    let r1 = c.borrow_mut();\n    println!(\"{:?}\", c.try_borrow().is_err());\n    drop(r1);\n    println!(\"{}\", c.borrow());\n}",
"task": "<p>Model a shared cart that two \"screens\" update. Create <code>let cart: Rc&lt;RefCell&lt;Vec&lt;(String, i64)&gt;&gt;&gt;</code>, clone it into <code>phone</code> and <code>kiosk</code> handles, add <code>(\"OATS\", 349)</code> through the phone and <code>(\"TEA\", 450)</code> and <code>(\"RICE\", 899)</code> through the kiosk, then remove TEA through the original handle with <code>retain</code>. Print the item count and total through the phone handle (<code>2 items, 1248 cents</code>) and the strong count (<code>3 handles</code>). Then drop the kiosk handle and print the count again (<code>2 handles</code>). Finally show the run-time check: hold a <code>borrow_mut()</code> and print whether <code>try_borrow()</code> fails (<code>busy: true</code>).</p>",
"st": "use std::cell::RefCell;\nuse std::rc::Rc;\n\nfn main() {\n\n}",
"ck": "assert(/Rc<RefCell<Vec<\\(String,\\s*i64\\)>>>/.test(code), \"Declare cart as Rc<RefCell<Vec<(String, i64)>>>.\");\nassert(/Rc::clone\\(&cart\\)/.test(code) && /Rc::strong_count/.test(code), \"Clone with Rc::clone and report Rc::strong_count.\");\nassert(/try_borrow\\(\\)/.test(code), \"Show try_borrow failing while a mutable borrow is held.\");\nassert(out.trim() === \"2 items, 1248 cents\\n3 handles\\n2 handles\\nbusy: true\", \"Check the four lines.\");",
"h": "kiosk.borrow_mut().push((\"TEA\".to_string(), 450)); cart.borrow_mut().retain(|(s, _)| s != \"TEA\");",
"s": "use std::cell::RefCell;\nuse std::rc::Rc;\n\nfn main() {\n    let cart: Rc<RefCell<Vec<(String, i64)>>> = Rc::new(RefCell::new(Vec::new()));\n    let phone = Rc::clone(&cart);\n    let kiosk = Rc::clone(&cart);\n    phone.borrow_mut().push((\"OATS\".to_string(), 349));\n    kiosk.borrow_mut().push((\"TEA\".to_string(), 450));\n    kiosk.borrow_mut().push((\"RICE\".to_string(), 899));\n    cart.borrow_mut().retain(|(s, _)| s != \"TEA\");\n    {\n        let items = phone.borrow();\n        let total: i64 = items.iter().map(|(_, c)| c).sum();\n        println!(\"{} items, {} cents\", items.len(), total);\n    }\n    println!(\"{} handles\", Rc::strong_count(&cart));\n    drop(kiosk);\n    println!(\"{} handles\", Rc::strong_count(&cart));\n    let guard = cart.borrow_mut();\n    println!(\"busy: {}\", phone.try_borrow().is_err());\n    drop(guard);\n}",
"deeper": "<p>Rc and RefCell trade compile-time checks for run-time ones: forgetting to release a <code>borrow_mut</code> before borrowing again panics with \"already mutably borrowed\". Keep borrows short (scope them in blocks, as the solution does for the read) and prefer plain ownership when it fits.</p>\n<p>Reference counting costs a counter update per clone and drop, and cycles of strong Rcs never reach zero (a memory leak, though not unsafe). Weak references are how trees with parent pointers and observer lists avoid that.</p>",
"terms": [
[
"Rc<T>",
"A reference-counted pointer for shared ownership in one thread."
],
[
"RefCell<T>",
"A cell enforcing borrowing rules at run time."
],
[
"interior mutability",
"Mutating data through a shared reference, safely."
],
[
"Weak<T>",
"A non-owning reference that doesn't keep the value alive."
],
[
"reference cycle",
"Rcs pointing at each other so none is ever freed."
]
],
"mistakes": [
"Holding a RefCell borrow across a call that borrows again (panic).",
"Rc<RefCell<..>> everywhere instead of rethinking ownership.",
"Strong reference cycles that leak."
],
"recap": [
"Rc::clone for shared ownership.",
"RefCell borrow()/borrow_mut() checked at run time.",
"Cell for Copy values.",
"Weak to break cycles."
],
"qs": [
{
"q": "What's printed?",
"w": "_c is dropped at the end of the block.",
"p": 1,
"c": "use std::rc::Rc;\n\nfn main() {\n    let a = Rc::new(String::from(\"oats\"));\n    let b = Rc::clone(&a);\n    {\n        let _c = Rc::clone(&a);\n        print!(\"{} \", Rc::strong_count(&a));\n    }\n    println!(\"{} {}\", Rc::strong_count(&b), b);\n}",
"a": "3 2 oats"
},
{
"q": "What happens if you call borrow_mut() on a RefCell that's already mutably borrowed?",
"w": "try_borrow_mut avoids the panic.",
"o": [
"A panic at run time",
"A compile error",
"It waits"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Cell mutates through a shared reference.",
"p": 1,
"c": "use std::cell::Cell;\n\nfn main() {\n    let hits = Cell::new(0);\n    let bump = || hits.set(hits.get() + 1);\n    bump();\n    bump();\n    println!(\"{}\", hits.get());\n}",
"a": "2"
},
{
"q": "Why use Weak for a child's pointer to its parent?",
"w": "Breaks cycles.",
"o": [
"To avoid a strong reference cycle that would never be freed",
"Weak is faster than Rc",
"Rc can't point upwards"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Both handles see one Vec.",
"p": 1,
"c": "use std::cell::RefCell;\nuse std::rc::Rc;\n\nfn main() {\n    let shared = Rc::new(RefCell::new(vec![1]));\n    let other = Rc::clone(&shared);\n    other.borrow_mut().push(2);\n    println!(\"{:?}\", shared.borrow());\n}",
"a": "[1, 2]"
},
{
"q": "Can Rc be shared between threads?",
"w": "Rc's counter isn't atomic.",
"o": [
"No; use Arc",
"Yes"
],
"a": 0
}
],
"exOut": "2 items, 2 owners\nAna works at Some(\"Downtown\"), 1 shift\nstrong 1 weak 1\ntrue\n5"
},
{
"t": "Threads",
"m": 14,
"b": "<p><code>std::thread::spawn</code> runs a closure on a new OS thread and returns a <code>JoinHandle</code>:</p>\n<pre><code>let handle = thread::spawn(move || {          // move: the thread owns its captures\n    expensive_report(&amp;data)\n});\nlet result = handle.join().unwrap();            // wait; Err if the thread panicked\n\nthread::scope(|s| {                             // scoped threads may borrow local data\n    for chunk in orders.chunks(2500) {\n        s.spawn(move || chunk.iter().map(price).sum::&lt;i64&gt;());\n    }\n});                                             // all joined here automatically</code></pre>\n<ul><li>A spawned thread may outlive the current function, so its closure must own its data (<code>move</code>, <code>'static</code>). The compiler rejects borrowing locals from a plain <code>spawn</code>.</li><li><strong>Scoped threads</strong> (<code>thread::scope</code>, Rust 1.63) are guaranteed to finish before the scope ends, so they can borrow freely: the easiest way to parallelise work over a slice.</li><li>Return values come back through <code>join()</code>.</li><li><code>std::thread::available_parallelism()</code> suggests a thread count.</li><li>Output from several threads interleaves unpredictably: collect results, then print.</li></ul>",
"ex": "use std::thread;\n\nfn price(c: &i64) -> i64 {\n    c + (c * 725 + 5000) / 10000\n}\n\nfn main() {\n    let data = vec![1000, 2000, 3000];\n    let handle = thread::spawn(move || data.iter().map(price).sum::<i64>());\n    println!(\"background total {}\", handle.join().unwrap());\n\n    let orders: Vec<i64> = (1..=10_000).collect();\n    let partials: Vec<i64> = thread::scope(|s| {\n        let handles: Vec<_> = orders.chunks(2500).map(|chunk| s.spawn(move || chunk.iter().sum::<i64>())).collect();\n        handles.into_iter().map(|h| h.join().unwrap()).collect()\n    });\n    println!(\"{:?} = {}\", partials, partials.iter().sum::<i64>());\n    let failed = thread::spawn(|| {\n        let v: Vec<i32> = Vec::new();\n        v[0]\n    })\n    .join();\n    println!(\"thread panicked: {}\", failed.is_err());\n}",
"task": "<p>Score 12 stores in parallel with scoped threads. Split the store indexes into 3 chunks of 4 (<code>(0..12).collect::&lt;Vec&lt;usize&gt;&gt;().chunks(4)</code> or slice chunks of the data), spawn one scoped thread per chunk computing <code>sales[i] * 2 - returns[i]</code> for each store in its chunk, and return a <code>Vec&lt;(usize, i64)&gt;</code> of (index, score) from each thread. Collect all pairs, sort by index, and print the scores on one line, then the best store (1-based): <code>best store 7 (score 61)</code>.</p>",
"st": "use std::thread;\n\nfn main() {\n    let sales = [20, 15, 31, 18, 22, 27, 33, 12, 25, 19, 30, 16];\n    let returns = [3, 1, 4, 0, 2, 5, 5, 1, 3, 2, 6, 0];\n\n}",
"ck": "assert(/thread::scope/.test(code) && /\\.spawn\\(/.test(code), \"Use thread::scope and spawn.\");\nassert(/\\.join\\(\\)/.test(code), \"Collect results with join().\");\nassert(out.trim() === \"37 29 58 36 42 49 61 23 47 36 54 32\\nbest store 7 (score 61)\", \"Check both lines.\");",
"h": "let mut all: Vec<(usize, i64)> = thread::scope(|s| { let hs: Vec<_> = indexes.chunks(4).map(|ch| s.spawn(move || ch.iter().map(|&i| (i, sales[i] * 2 - returns[i])).collect::<Vec<_>>())).collect(); hs.into_iter().flat_map(|h| h.join().unwrap()).collect() });",
"s": "use std::thread;\n\nfn main() {\n    let sales = [20, 15, 31, 18, 22, 27, 33, 12, 25, 19, 30, 16];\n    let returns = [3, 1, 4, 0, 2, 5, 5, 1, 3, 2, 6, 0];\n    let indexes: Vec<usize> = (0..sales.len()).collect();\n    let mut all: Vec<(usize, i64)> = thread::scope(|s| {\n        let handles: Vec<_> = indexes\n            .chunks(4)\n            .map(|chunk| {\n                let sales = &sales;\n                let returns = &returns;\n                s.spawn(move || chunk.iter().map(|&i| (i, sales[i] as i64 * 2 - returns[i] as i64)).collect::<Vec<_>>())\n            })\n            .collect();\n        handles.into_iter().flat_map(|h| h.join().unwrap()).collect()\n    });\n    all.sort_by_key(|(i, _)| *i);\n    let line: Vec<String> = all.iter().map(|(_, s)| s.to_string()).collect();\n    println!(\"{}\", line.join(\" \"));\n    let (best_i, best) = all.iter().max_by_key(|(_, s)| *s).unwrap();\n    println!(\"best store {} (score {})\", best_i + 1, best);\n}",
"deeper": "<p>Inside <code>thread::scope</code>, closures can borrow <code>sales</code> and <code>returns</code> because the scope guarantees every thread is joined before those arrays could be dropped. With plain <code>thread::spawn</code>, the same code is a compile error (\"borrowed value does not live long enough\"), which is exactly the dangling-reference bug C++ threads allow.</p>\n<p>Each thread returns its own results instead of writing into shared memory, so there's nothing to lock. \"Share by returning\" is the simplest correct concurrency design.</p>",
"terms": [
[
"thread",
"spawn :: Starts an OS thread running a 'static closure."
],
[
"JoinHandle",
"A handle to wait for a thread and get its result."
],
[
"scoped thread",
"A thread guaranteed to finish within a scope, allowed to borrow."
],
[
"available_parallelism",
"The number of threads the machine can run in parallel."
]
],
"mistakes": [
"Borrowing locals from thread::spawn (compile error; use scope or move).",
"Forgetting to join (main may exit first).",
"Printing from threads and expecting order."
],
"recap": [
"spawn(move || ...) and join().",
"thread::scope for borrowing.",
"Return results through join.",
"Panics surface as Err from join."
],
"qs": [
{
"q": "What's printed?",
"w": "join returns the closure's result.",
"p": 1,
"c": "use std::thread;\n\nfn main() {\n    let h = thread::spawn(|| 6 * 7);\n    println!(\"{}\", h.join().unwrap());\n}",
"a": "42"
},
{
"q": "Why does thread::spawn require a 'static (move) closure?",
"w": "Scoped threads relax this.",
"o": [
"The thread might outlive the function, so it can't borrow its locals",
"Threads can't take arguments",
"For performance"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Scoped threads borrow v.",
"p": 1,
"c": "use std::thread;\n\nfn main() {\n    let v = vec![1, 2, 3, 4];\n    let total: i32 = thread::scope(|s| {\n        let a = s.spawn(|| v[..2].iter().sum::<i32>());\n        let b = s.spawn(|| v[2..].iter().sum::<i32>());\n        a.join().unwrap() + b.join().unwrap()\n    });\n    println!(\"{total}\");\n}",
"a": "10"
},
{
"q": "What does join() return if the thread panicked?",
"w": "Inspect it.",
"o": [
"Err",
"Ok(default)",
"It panics in the caller immediately"
],
"a": 0
},
{
"q": "Which function suggests how many threads to use?",
"w": "Often the CPU count.",
"a": [
"available_parallelism",
"std::thread::available_parallelism"
]
},
{
"q": "What's the simplest way for threads to combine work without locks?",
"w": "Share by returning.",
"o": [
"Each returns its own result through join, combined afterwards",
"Share a global variable",
"Write to the same Vec index"
],
"a": 0
}
],
"exOut": "background total 6436\n[3126250, 9376250, 15626250, 21876250] = 50005000\nthread panicked: true"
},
{
"t": "Channels",
"m": 12,
"b": "<p>\"Do not communicate by sharing memory; share memory by communicating.\" <code>std::sync::mpsc</code> provides multi-producer, single-consumer channels:</p>\n<pre><code>use std::sync::mpsc;\nlet (tx, rx) = mpsc::channel();\nfor id in 0..3 {\n    let tx = tx.clone();                    // one sender per producer\n    thread::spawn(move || tx.send(format!(\"worker {id} done\")).unwrap());\n}\ndrop(tx);                                   // close the original sender\nfor msg in rx { println!(\"{msg}\"); }        // ends when every sender is dropped</code></pre>\n<ul><li>Sending <strong>moves</strong> the value to the receiver: the sender can't touch it afterwards, so no data race is possible.</li><li>The receiver's loop ends when all senders have been dropped; forgetting to drop the original <code>tx</code> makes it wait forever.</li><li><code>mpsc::sync_channel(n)</code> is bounded: senders block when it's full (backpressure).</li><li><code>recv_timeout</code> and <code>try_recv</code> avoid blocking forever.</li><li>Messages arrive in each sender's order, but interleaving between senders is unpredictable: sort or tag results if order matters.</li></ul>",
"ex": "use std::sync::mpsc;\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    for id in 0..3 {\n        let tx = tx.clone();\n        thread::spawn(move || {\n            let total: i64 = (1..=100).map(|n| n * (id + 1)).sum();\n            tx.send((id, total)).unwrap();\n        });\n    }\n    drop(tx);\n    let mut results: Vec<(i64, i64)> = rx.iter().collect();\n    results.sort();\n    println!(\"{:?}\", results);\n\n    let (btx, brx) = mpsc::sync_channel::<i32>(2);\n    let producer = thread::spawn(move || {\n        for i in 1..=5 {\n            btx.send(i).unwrap();\n        }\n    });\n    let got: Vec<i32> = brx.iter().collect();\n    producer.join().unwrap();\n    println!(\"{:?}\", got);\n\n    let (_tx2, rx2) = mpsc::channel::<i32>();\n    println!(\"{:?}\", rx2.recv_timeout(Duration::from_millis(10)).is_err());\n}",
"task": "<p>Build a two-stage pipeline with channels. Stage 1 (a thread) sends each SKU from <code>[\"OATS\", \"TEA\", \"XXX\", \"RICE\", \"OATS\"]</code> as a <code>String</code>; stage 2 (another thread) receives SKUs, looks up prices (OATS 349, TEA 450, RICE 899; unknown skipped) and sends <code>i64</code> prices on a second channel; main receives prices until the channel closes. Make sure each stage drops (or moves away) its sender when done so the next stage's loop ends. Print <code>4 priced, total 2047</code>.</p>",
"st": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n\n}",
"ck": "assert((code.match(/mpsc::channel/g) || []).length >= 2, \"Use two channels.\");\nassert((code.match(/thread::spawn/g) || []).length >= 2, \"Run both stages on threads.\");\nassert(out.trim() === \"4 priced, total 2047\", \"Print 4 priced, total 2047.\");",
"h": "let pricer = thread::spawn(move || { for sku in sku_rx { if let Some(p) = price(&sku) { price_tx.send(p).unwrap(); } } });",
"s": "use std::sync::mpsc;\nuse std::thread;\n\nfn price(sku: &str) -> Option<i64> {\n    match sku {\n        \"OATS\" => Some(349),\n        \"TEA\" => Some(450),\n        \"RICE\" => Some(899),\n        _ => None,\n    }\n}\n\nfn main() {\n    let (sku_tx, sku_rx) = mpsc::channel::<String>();\n    let (price_tx, price_rx) = mpsc::channel::<i64>();\n    let scanner = thread::spawn(move || {\n        for s in [\"OATS\", \"TEA\", \"XXX\", \"RICE\", \"OATS\"] {\n            sku_tx.send(s.to_string()).unwrap();\n        }\n    });\n    let pricer = thread::spawn(move || {\n        for sku in sku_rx {\n            if let Some(p) = price(&sku) {\n                price_tx.send(p).unwrap();\n            }\n        }\n    });\n    let mut n = 0;\n    let mut total = 0;\n    for p in price_rx {\n        n += 1;\n        total += p;\n    }\n    scanner.join().unwrap();\n    pricer.join().unwrap();\n    println!(\"{n} priced, total {total}\");\n}",
"deeper": "<p>Moving <code>sku_tx</code> into the scanner thread means it's dropped when that thread finishes, which closes the channel and ends the pricer's loop; the pricer then drops <code>price_tx</code>, ending main's loop. Shutdown propagates through ownership, with no flags or close calls.</p>\n<p>Same pipeline, same 2047 as the Go course's channel lesson. Go's channels are a language feature with <code>select</code>; Rust's live in the library, and crates like <code>crossbeam-channel</code> add multi-consumer channels and select.</p>",
"terms": [
[
"channel",
"A queue for sending values between threads."
],
[
"mpsc",
"Multiple producer, single consumer."
],
[
"Sender / Receiver",
"The two ends of a channel."
],
[
"backpressure",
"A bounded channel slowing producers down."
]
],
"mistakes": [
"Keeping an unused sender alive so the receiver never finishes.",
"Sending references to stack data (values must be owned and Send).",
"Unbounded channels with fast producers (memory grows)."
],
"recap": [
"let (tx, rx) = mpsc::channel().",
"tx.clone() per producer; drop when done.",
"for msg in rx ends when senders drop.",
"sync_channel(n) for bounds."
],
"qs": [
{
"q": "What's printed?",
"w": "1 + 4 + 9 + 16.",
"p": 1,
"c": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    thread::spawn(move || {\n        for i in 1..=4 {\n            tx.send(i * i).unwrap();\n        }\n    });\n    let s: i32 = rx.iter().sum();\n    println!(\"{s}\");\n}",
"a": "30"
},
{
"q": "When does for msg in rx stop?",
"w": "Closing is implicit.",
"o": [
"When every Sender has been dropped and the queue is empty",
"After the first message",
"Never"
],
"a": 0
},
{
"q": "What happens to a value after tx.send(value)?",
"w": "No shared access.",
"o": [
"Ownership moves into the channel; the sender can't use it anymore",
"It's copied",
"It's borrowed until received"
],
"a": 0
},
{
"q": "Which function creates a bounded channel?",
"w": "Senders block when full.",
"a": [
"sync_channel",
"mpsc::sync_channel"
]
},
{
"q": "What's printed?",
"w": "No senders left.",
"p": 1,
"c": "use std::sync::mpsc;\n\nfn main() {\n    let (tx, rx) = mpsc::channel::<i32>();\n    drop(tx);\n    println!(\"{}\", rx.recv().is_err());\n}",
"a": "true"
},
{
"q": "What does mpsc stand for?",
"w": "Many senders, one receiver.",
"o": [
"Multiple producer, single consumer",
"Main process shared channel",
"Message passing sync channel"
],
"a": 0
}
],
"exOut": "[(0, 5050), (1, 10100), (2, 15150)]\n[1, 2, 3, 4, 5]\ntrue"
},
{
"t": "Arc, Mutex, RwLock and atomics",
"m": 14,
"b": "<p>For shared state across threads, combine <code>Arc</code> (atomically reference-counted shared ownership) with a lock:</p>\n<pre><code>let stock = Arc::new(Mutex::new(HashMap::new()));\nlet s = Arc::clone(&amp;stock);\nthread::spawn(move || {\n    let mut guard = s.lock().unwrap();     // blocks until available\n    *guard.entry(\"oats\").or_insert(0) += 1;\n});                                         // guard dropped: unlocked automatically\n\nlet config = RwLock::new(cfg);              // many readers or one writer\nlet r = config.read().unwrap(); let w = config.write().unwrap();\n\nlet processed = AtomicU64::new(0);          // lock-free counter\nprocessed.fetch_add(1, Ordering::Relaxed);</code></pre>\n<ul><li>The data lives <em>inside</em> the Mutex, so it's impossible to touch it without locking. Unlocking happens when the guard is dropped (RAII).</li><li><code>lock()</code> returns a Result because a thread that panicked while holding the lock \"poisons\" it.</li><li>Keep critical sections short; never hold a lock while doing slow I/O; lock in a consistent order to avoid deadlocks (Rust prevents data races, not deadlocks).</li><li>Atomics (<code>AtomicU64</code>, <code>AtomicBool</code>) for counters and flags; <code>Ordering::SeqCst</code> is the safe default, <code>Relaxed</code> fine for simple counters.</li></ul>",
"ex": "use std::collections::BTreeMap;\nuse std::sync::atomic::{AtomicU64, Ordering};\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::thread;\n\nfn main() {\n    let tally = Arc::new(Mutex::new(BTreeMap::new()));\n    let processed = Arc::new(AtomicU64::new(0));\n    let mut handles = Vec::new();\n    for w in 0..4 {\n        let tally = Arc::clone(&tally);\n        let processed = Arc::clone(&processed);\n        handles.push(thread::spawn(move || {\n            for i in 0..1000 {\n                let key = if (w + i) % 2 == 0 { \"even\" } else { \"odd\" };\n                *tally.lock().unwrap().entry(key).or_insert(0) += 1;\n                processed.fetch_add(1, Ordering::Relaxed);\n            }\n        }));\n    }\n    for h in handles {\n        h.join().unwrap();\n    }\n    println!(\"{:?} {}\", tally.lock().unwrap(), processed.load(Ordering::SeqCst));\n    let rate = RwLock::new(1850);\n    {\n        let a = rate.read().unwrap();\n        let b = rate.read().unwrap();\n        println!(\"{} {}\", *a, *b);\n    }\n    *rate.write().unwrap() += 50;\n    println!(\"{}\", rate.read().unwrap());\n    println!(\"{}\", Arc::strong_count(&tally));\n}",
"task": "<p>Make a thread-safe inventory: <code>Arc&lt;Mutex&lt;HashMap&lt;String, i64&gt;&gt;&gt;</code> plus an <code>Arc&lt;AtomicU64&gt;</code> counting successful takes. Start 2 threads that each receive 500 units of \"oats\" one at a time, and 4 threads that each take 1 unit 200 times, retrying (with <code>thread::yield_now()</code>) until each take succeeds; a take must check and subtract under one lock. After joining all threads, print <code>oats 200, takes 800</code>.</p>",
"st": "use std::collections::HashMap;\nuse std::sync::atomic::{AtomicU64, Ordering};\nuse std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n\n}",
"ck": "assert(/Arc<Mutex<HashMap<String,\\s*i64>>>|Arc::new\\(Mutex::new\\(HashMap/.test(code), \"Share the map as Arc<Mutex<HashMap<String, i64>>>.\");\nassert(/AtomicU64/.test(code) && /fetch_add/.test(code), \"Count takes with an AtomicU64.\");\nassert(out.trim() === \"oats 200, takes 800\", \"Print oats 200, takes 800.\");",
"h": "fn take(stock: &Mutex<HashMap<String, i64>>, sku: &str) -> bool { let mut s = stock.lock().unwrap(); let n = s.entry(sku.to_string()).or_insert(0); if *n < 1 { return false; } *n -= 1; true }",
"s": "use std::collections::HashMap;\nuse std::sync::atomic::{AtomicU64, Ordering};\nuse std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn receive(stock: &Mutex<HashMap<String, i64>>, sku: &str, qty: i64) {\n    *stock.lock().unwrap().entry(sku.to_string()).or_insert(0) += qty;\n}\n\nfn take(stock: &Mutex<HashMap<String, i64>>, sku: &str) -> bool {\n    let mut s = stock.lock().unwrap();\n    let n = s.entry(sku.to_string()).or_insert(0);\n    if *n < 1 {\n        return false;\n    }\n    *n -= 1;\n    true\n}\n\nfn main() {\n    let stock = Arc::new(Mutex::new(HashMap::new()));\n    let takes = Arc::new(AtomicU64::new(0));\n    let mut handles = Vec::new();\n    for _ in 0..2 {\n        let stock = Arc::clone(&stock);\n        handles.push(thread::spawn(move || {\n            for _ in 0..500 {\n                receive(&stock, \"oats\", 1);\n            }\n        }));\n    }\n    for _ in 0..4 {\n        let stock = Arc::clone(&stock);\n        let takes = Arc::clone(&takes);\n        handles.push(thread::spawn(move || {\n            for _ in 0..200 {\n                while !take(&stock, \"oats\") {\n                    thread::yield_now();\n                }\n                takes.fetch_add(1, Ordering::Relaxed);\n            }\n        }));\n    }\n    for h in handles {\n        h.join().unwrap();\n    }\n    let left = stock.lock().unwrap()[\"oats\"];\n    println!(\"oats {left}, takes {}\", takes.load(Ordering::SeqCst));\n}",
"deeper": "<p>Try deleting the Mutex and sharing a plain <code>Arc&lt;HashMap&gt;</code>: it won't compile, because you can't mutate through an Arc. Try <code>Rc</code> instead of Arc: it won't compile either, because Rc isn't <code>Send</code>. The data-race bugs other languages find with sanitizers at run time, Rust rejects at compile time.</p>\n<p>Same scenario as the C++ and Go concurrency lessons, same answer: 1000 received, 800 taken, 200 left, however the threads interleave.</p>",
"terms": [
[
"Arc<T>",
"An atomically reference-counted pointer for sharing across threads."
],
[
"Mutex<T>",
"A lock owning the data it protects."
],
[
"MutexGuard",
"The RAII handle that unlocks when dropped."
],
[
"RwLock<T>",
"A lock allowing many readers or one writer."
],
[
"poisoning",
"A lock marked unsafe after a thread panicked while holding it."
]
],
"mistakes": [
"Holding a guard across slow work or another lock acquisition.",
"Check-then-act split across two lock() calls.",
"Assuming Rust prevents deadlocks (it prevents data races)."
],
"recap": [
"Arc<Mutex<T>> for shared mutable state.",
"Guards unlock on drop.",
"RwLock for read-heavy data; atomics for counters.",
"Short critical sections."
],
"qs": [
{
"q": "What's printed?",
"w": "Five locked increments.",
"p": 1,
"c": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let n = Arc::new(Mutex::new(0));\n    let hs: Vec<_> = (0..5)\n        .map(|_| {\n            let n = Arc::clone(&n);\n            thread::spawn(move || *n.lock().unwrap() += 10)\n        })\n        .collect();\n    for h in hs {\n        h.join().unwrap();\n    }\n    println!(\"{}\", *n.lock().unwrap());\n}",
"a": "50"
},
{
"q": "When is a Mutex unlocked?",
"w": "RAII.",
"o": [
"When the MutexGuard returned by lock() is dropped",
"When you call unlock()",
"At the end of the program"
],
"a": 0
},
{
"q": "Why can't you share an Rc<T> between threads?",
"w": "Use Arc.",
"o": [
"Rc isn't Send; its counter isn't atomic",
"Rc can't be cloned",
"Threads can't hold pointers"
],
"a": 0
},
{
"q": "Does Rust's type system prevent deadlocks?",
"w": "Lock in a consistent order.",
"o": [
"No, it prevents data races but deadlocks are still possible",
"Yes, completely"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Atomic increments.",
"p": 1,
"c": "use std::sync::atomic::{AtomicUsize, Ordering};\nuse std::sync::Arc;\nuse std::thread;\n\nfn main() {\n    let c = Arc::new(AtomicUsize::new(0));\n    thread::scope(|s| {\n        for _ in 0..4 {\n            s.spawn(|| {\n                for _ in 0..25 {\n                    c.fetch_add(1, Ordering::Relaxed);\n                }\n            });\n        }\n    });\n    println!(\"{}\", c.load(Ordering::SeqCst));\n}",
"a": "100"
},
{
"q": "Which lock allows many simultaneous readers?",
"w": "read() and write().",
"a": "RwLock"
}
],
"exOut": "{\"even\": 2000, \"odd\": 2000} 4000\n1850 1850\n1900\n1"
},
{
"t": "Send, Sync and fearless concurrency",
"m": 12,
"b": "<p>Two marker traits, implemented automatically by the compiler, are how Rust makes data races impossible in safe code:</p>\n<ul><li><code>Send</code>: a value can be <strong>moved</strong> to another thread. Almost everything is Send; <code>Rc</code> isn't (its counter isn't atomic).</li><li><code>Sync</code>: a value can be <strong>shared</strong> (<code>&amp;T</code>) between threads. <code>Mutex&lt;T&gt;</code> is Sync; <code>RefCell&lt;T&gt;</code> and <code>Cell&lt;T&gt;</code> aren't.</li></ul>\n<p><code>thread::spawn</code> requires its closure to be <code>Send + 'static</code>; <code>Arc&lt;T&gt;</code> is Send and Sync only if T is Sync. So these combinations simply don't compile:</p>\n<table><tr><th>Attempt</th><th>Why it fails</th></tr>\n<tr><td>Send an <code>Rc</code> to a thread</td><td>Rc isn't Send</td></tr>\n<tr><td><code>Arc&lt;RefCell&lt;T&gt;&gt;</code> shared across threads</td><td>RefCell isn't Sync</td></tr>\n<tr><td>Mutate through <code>Arc&lt;Vec&lt;T&gt;&gt;</code></td><td>Arc gives only shared access</td></tr>\n<tr><td>Borrow a local in <code>thread::spawn</code></td><td>not 'static</td></tr></table>\n<p>The fixes are always the same few tools: move ownership, use channels, use Arc with Mutex/RwLock/atomics, or scoped threads. For data parallelism, the <code>rayon</code> crate turns <code>.iter()</code> into <code>.par_iter()</code> with the same compile-time guarantees.</p>",
"ex": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn assert_send<T: Send>() {}\nfn assert_sync<T: Sync>() {}\n\nfn main() {\n    assert_send::<Vec<i32>>();\n    assert_send::<Arc<Mutex<i32>>>();\n    assert_sync::<Mutex<i32>>();\n    assert_sync::<Arc<String>>();\n    println!(\"Vec, Arc<Mutex<_>> are Send; Mutex, Arc<String> are Sync\");\n\n    let names = Arc::new(vec![\"Ana\".to_string(), \"Ben\".to_string()]);\n    let lens: Vec<usize> = (0..2)\n        .map(|i| {\n            let names = Arc::clone(&names);\n            thread::spawn(move || names[i].len())\n        })\n        .collect::<Vec<_>>()\n        .into_iter()\n        .map(|h| h.join().unwrap())\n        .collect();\n    println!(\"{:?}\", lens);\n\n    let log = Mutex::new(Vec::new());\n    thread::scope(|s| {\n        for i in 0..3 {\n            let log = &log;\n            s.spawn(move || log.lock().unwrap().push(i));\n        }\n    });\n    let mut v = log.into_inner().unwrap();\n    v.sort();\n    println!(\"{:?}\", v);\n}",
"task": "<p>Fix a broken design on paper, then write the working version. The broken idea was <code>Arc&lt;RefCell&lt;Vec&lt;i64&gt;&gt;&gt;</code> shared by 4 threads appending tips. Write it correctly with <code>Arc&lt;Mutex&lt;Vec&lt;i64&gt;&gt;&gt;</code>: thread <code>t</code> (0..4) pushes the tips <code>t * 100 + 50</code> and <code>t * 100 + 75</code>. After joining, take the Vec out with <code>Arc::try_unwrap(...).unwrap().into_inner().unwrap()</code>, sort it, and print it and its sum: <code>[50, 75, 150, 175, 250, 275, 350, 375]</code> and <code>total 1700</code>. Also call a helper <code>fn must_be_send&lt;T: Send&gt;(_: &amp;T) {}</code> on the Arc to prove it can cross threads.</p>",
"st": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n\n}",
"ck": "assert(/Arc<Mutex<Vec<i64>>>|Arc::new\\(Mutex::new\\(Vec/.test(code), \"Use Arc<Mutex<Vec<i64>>>.\");\nassert(!/RefCell/.test(code), \"Don't use RefCell across threads.\");\nassert(/Arc::try_unwrap/.test(code) && /into_inner\\(\\)/.test(code), \"Take the Vec out with Arc::try_unwrap and into_inner.\");\nassert(/fn\\s+must_be_send\\s*<\\s*T\\s*:\\s*Send\\s*>/.test(code), \"Write must_be_send<T: Send>.\");\nassert(out.trim() === \"[50, 75, 150, 175, 250, 275, 350, 375]\\ntotal 1700\", \"Check both lines.\");",
"h": "let tips = Arc::try_unwrap(tips).unwrap().into_inner().unwrap();",
"s": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn must_be_send<T: Send>(_: &T) {}\n\nfn main() {\n    let tips: Arc<Mutex<Vec<i64>>> = Arc::new(Mutex::new(Vec::new()));\n    must_be_send(&tips);\n    let handles: Vec<_> = (0..4)\n        .map(|t: i64| {\n            let tips = Arc::clone(&tips);\n            thread::spawn(move || {\n                let mut v = tips.lock().unwrap();\n                v.push(t * 100 + 50);\n                v.push(t * 100 + 75);\n            })\n        })\n        .collect();\n    for h in handles {\n        h.join().unwrap();\n    }\n    let mut tips = Arc::try_unwrap(tips).unwrap().into_inner().unwrap();\n    tips.sort();\n    println!(\"{:?}\", tips);\n    println!(\"total {}\", tips.iter().sum::<i64>());\n}",
"deeper": "<p><code>Arc::try_unwrap</code> succeeds only when this is the last Arc (all thread clones were dropped when the threads ended), giving back the Mutex; <code>into_inner</code> then gives back the Vec. Ownership tells you, at compile time, when shared state stops being shared.</p>\n<p>The phrase \"fearless concurrency\" comes from the Rust book: because the compiler rules out data races, you can refactor concurrent code and the type checker catches the mistakes that would otherwise be heisenbugs found in production.</p>",
"terms": [
[
"Send",
"Safe to transfer ownership to another thread."
],
[
"Sync",
"Safe to share references between threads."
],
[
"auto trait",
"A trait the compiler implements automatically when all parts qualify."
],
[
"rayon",
"A crate for data-parallel iterators (par_iter)."
]
],
"mistakes": [
"Arc<RefCell<T>> (not Sync).",
"Rc in threaded code.",
"unsafe impl Send to silence the compiler."
],
"recap": [
"Send moves, Sync shares.",
"Rc and RefCell are single-threaded.",
"Arc + Mutex/RwLock/atomics across threads.",
"Data races are compile errors."
],
"qs": [
{
"q": "Which of these is Sync, so it can be shared by reference across threads?",
"w": "Mutex synchronises access.",
"o": [
"Mutex<Vec<i32>>",
"RefCell<Vec<i32>>",
"Cell<i32>"
],
"a": 0
},
{
"q": "Is Rc<T> Send?",
"w": "Use Arc.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "into_inner returns the data.",
"p": 1,
"c": "use std::sync::Mutex;\n\nfn main() {\n    let m = Mutex::new(vec![1, 2]);\n    m.lock().unwrap().push(3);\n    let v = m.into_inner().unwrap();\n    println!(\"{}\", v.len());\n}",
"a": "3"
},
{
"q": "What does Arc::try_unwrap do when other clones still exist?",
"w": "Only the last owner can unwrap.",
"o": [
"Returns Err with the Arc back",
"Panics",
"Clones the data"
],
"a": 0
},
{
"q": "Which crate turns .iter() into a parallel .par_iter()?",
"w": "Data parallelism.",
"a": "rayon"
},
{
"q": "What's printed?",
"w": "Borrowed in a scope, still usable after.",
"p": 1,
"c": "use std::thread;\n\nfn main() {\n    let words = vec![\"oat\", \"milk\"];\n    let total: usize = thread::scope(|s| {\n        let h = s.spawn(|| words.iter().map(|w| w.len()).sum::<usize>());\n        h.join().unwrap()\n    });\n    println!(\"{total} {}\", words.len());\n}",
"a": "7 2"
}
],
"exOut": "Vec, Arc<Mutex<_>> are Send; Mutex, Arc<String> are Sync\n[3, 3]\n[0, 1, 2]"
},
{
"t": "Level project: a parallel order-batch processor",
"m": 45,
"project": true,
"b": "<p>The same end-of-day job as the C++ and Go courses: price 10,000 orders in parallel and prove the result matches a sequential run. Requirements:</p>\n<ul><li>Generate orders deterministically: order i has <code>items = 1 + i % 5</code>, <code>unit = 199 + (i * 73) % 1800</code> cents, <code>zone = i % 4</code>.</li><li><code>fn price(o: &amp;Order) -&gt; i64</code>: subtotal, 10% off (half up) if ≥ $50.00, 7.25% tax (half up), plus <code>zone * 150</code>.</li><li><code>#[derive(Default, PartialEq, Debug)] struct Stats { count, revenue, by_zone: [i64; 4], max }</code> with <code>add</code> and <code>merge</code>.</li><li>A pool of 8 scoped threads pulling batches of 500 order indexes from a shared <code>AtomicUsize</code> counter (<code>fetch_add(500)</code>), each accumulating its own Stats and returning it through <code>join</code>: no locks in the hot loop.</li><li>Merge, compare with the sequential Stats, and print.</li></ul>\n<p>The demo must print the same figures as the other two courses:</p>\n<pre><code>orders 10000\nrevenue $358982.40\nzone 0 $84018.47\nzone 1 $87997.47\nzone 2 $91461.22\nzone 3 $95505.24\nlargest order $100.35\nparallel matches sequential: yes</code></pre>",
"ex": "use std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let next = AtomicUsize::new(0);\n    let n = 23;\n    let batches: usize = thread::scope(|s| {\n        let hs: Vec<_> = (0..3)\n            .map(|_| {\n                s.spawn(|| {\n                    let mut mine = 0;\n                    loop {\n                        let start = next.fetch_add(5, Ordering::Relaxed);\n                        if start >= n {\n                            break;\n                        }\n                        mine += 1;\n                    }\n                    mine\n                })\n            })\n            .collect();\n        hs.into_iter().map(|h| h.join().unwrap()).sum()\n    });\n    println!(\"batches {batches}\");\n}",
"task": "<p>Implement the processor in the starter so the output matches exactly.</p>",
"st": "use std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nstruct Order {\n    items: i64,\n    unit: i64,\n    zone: usize,\n}\n\nfn main() {\n\n}",
"ck": "assert(/thread::scope/.test(code) && /AtomicUsize/.test(code) && /fetch_add/.test(code), \"Use scoped threads pulling batches with AtomicUsize::fetch_add.\");\nassert(!/Mutex/.test(code), \"Avoid locks: each thread returns its own Stats.\");\nassert(/fn\\s+merge\\s*\\(/.test(code), \"Write Stats::merge.\");\nassert(out.trim() === \"orders 10000\\nrevenue $358982.40\\nzone 0 $84018.47\\nzone 1 $87997.47\\nzone 2 $91461.22\\nzone 3 $95505.24\\nlargest order $100.35\\nparallel matches sequential: yes\", \"Check the report line by line.\");",
"h": "fn merge(&mut self, o: &Stats) { self.count += o.count; self.revenue += o.revenue; for z in 0..4 { self.by_zone[z] += o.by_zone[z]; } self.max = self.max.max(o.max); }",
"s": "use std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nstruct Order {\n    items: i64,\n    unit: i64,\n    zone: usize,\n}\n\n#[derive(Default, PartialEq, Debug)]\nstruct Stats {\n    count: i64,\n    revenue: i64,\n    by_zone: [i64; 4],\n    max: i64,\n}\n\nimpl Stats {\n    fn add(&mut self, cents: i64, zone: usize) {\n        self.count += 1;\n        self.revenue += cents;\n        self.by_zone[zone] += cents;\n        self.max = self.max.max(cents);\n    }\n    fn merge(&mut self, o: &Stats) {\n        self.count += o.count;\n        self.revenue += o.revenue;\n        for z in 0..4 {\n            self.by_zone[z] += o.by_zone[z];\n        }\n        self.max = self.max.max(o.max);\n    }\n}\n\nfn price(o: &Order) -> i64 {\n    let mut sub = o.items * o.unit;\n    if sub >= 5000 {\n        sub -= (sub * 10 + 50) / 100;\n    }\n    let tax = (sub * 725 + 5000) / 10000;\n    sub + tax + o.zone as i64 * 150\n}\n\nfn money(c: i64) -> String {\n    format!(\"${}.{:02}\", c / 100, c % 100)\n}\n\nfn main() {\n    let orders: Vec<Order> = (0..10_000i64)\n        .map(|i| Order { items: 1 + i % 5, unit: 199 + (i * 73) % 1800, zone: (i % 4) as usize })\n        .collect();\n\n    let mut seq = Stats::default();\n    for o in &orders {\n        seq.add(price(o), o.zone);\n    }\n\n    const BATCH: usize = 500;\n    let next = AtomicUsize::new(0);\n    let partials: Vec<Stats> = thread::scope(|s| {\n        let handles: Vec<_> = (0..8)\n            .map(|_| {\n                s.spawn(|| {\n                    let mut st = Stats::default();\n                    loop {\n                        let start = next.fetch_add(BATCH, Ordering::Relaxed);\n                        if start >= orders.len() {\n                            break;\n                        }\n                        let end = (start + BATCH).min(orders.len());\n                        for o in &orders[start..end] {\n                            st.add(price(o), o.zone);\n                        }\n                    }\n                    st\n                })\n            })\n            .collect();\n        handles.into_iter().map(|h| h.join().unwrap()).collect()\n    });\n    let mut total = Stats::default();\n    for p in &partials {\n        total.merge(p);\n    }\n\n    println!(\"orders {}\", total.count);\n    println!(\"revenue {}\", money(total.revenue));\n    for (z, r) in total.by_zone.iter().enumerate() {\n        println!(\"zone {z} {}\", money(*r));\n    }\n    println!(\"largest order {}\", money(total.max));\n    println!(\"parallel matches sequential: {}\", if total == seq { \"yes\" } else { \"no\" });\n}",
"deeper": "<p>Three languages, three concurrency models (C++ jthreads, Go goroutines and channels, Rust scoped threads), one answer to the cent. That agreement is strong evidence each implementation is correct, which is how pricing engines are validated in industry: independent implementations, compared.</p>\n<p>The Rust version needed no Arc, no Mutex and no 'static gymnastics: scoped threads borrow <code>orders</code> and <code>next</code> directly, each thread owns its Stats, and the compiler verifies there's no shared mutation except through the atomic.</p>",
"terms": [
[
"work stealing",
"Threads pulling the next chunk of work from a shared counter."
],
[
"map-reduce",
"Process parts independently, then combine."
],
[
"batching",
"Handing out work in chunks to reduce coordination."
]
],
"mistakes": [
"A Mutex around totals updated per order.",
"Comparing results that depend on scheduling.",
"Unbounded thread counts."
],
"recap": [
"Scoped threads + atomic batch counter.",
"Per-thread Stats returned via join.",
"Associative merge gives deterministic totals.",
"Verify against a sequential run."
],
"mac": "<p>On your Mac, build with <code>cargo run --release</code>, time the sequential and parallel versions with <code>std::time::Instant</code>, then try the <code>rayon</code> crate: <code>orders.par_iter().fold(Stats::default, ...).reduce(...)</code>.</p>",
"qs": [
{
"q": "How many fetch_add calls hand out real batches for 10,000 orders in chunks of 500?",
"w": "Plus one per thread to see the end.",
"a": "20"
},
{
"q": "Why does each thread keep its own Stats?",
"w": "Merge after join.",
"o": [
"No shared writes in the hot loop, so no locks or contention",
"Stats can't be shared at all",
"Threads can't read orders otherwise"
],
"a": 0
},
{
"q": "Why can the scoped threads borrow orders without Arc?",
"w": "Scoped borrowing.",
"o": [
"thread::scope guarantees they finish before orders is dropped",
"orders is 'static",
"Vec is always shared safely"
],
"a": 0
},
{
"q": "What's the price of 5 items at $10.00 in zone 2?",
"w": "4500 + 326 + 300.",
"a": "5126"
},
{
"q": "Why does #[derive(PartialEq)] on Stats help?",
"w": "Verification.",
"o": [
"total == seq compares every field in one expression",
"It makes merging faster",
"It's required for threads"
],
"a": 0
},
{
"q": "Which ordering is enough for the batch counter?",
"w": "Each fetch_add is still atomic.",
"o": [
"Relaxed, since only the counter's own value matters",
"SeqCst is required",
"Acquire is required"
],
"a": 0
}
],
"exOut": "batches 5"
}
],
"predict": [
{
"c": "use std::rc::Rc;\n\nfn main() {\n    let a = Rc::new(5);\n    let b = Rc::clone(&a);\n    drop(a);\n    println!(\"{} {}\", b, Rc::strong_count(&b));\n}",
"o": [
"5 1",
"5 2"
],
"a": "5 1",
"why": "One owner left."
},
{
"c": "use std::cell::RefCell;\n\nfn main() {\n    let c = RefCell::new(vec![1]);\n    {\n        let mut v = c.borrow_mut();\n        v.push(2);\n    }\n    println!(\"{}\", c.borrow().len());\n}",
"o": [
"2",
"panic"
],
"a": "2",
"why": "The mutable borrow ended first."
},
{
"c": "use std::thread;\n\nfn main() {\n    let h = thread::spawn(|| {\n        let s: u64 = (1..=10).sum();\n        s * 2\n    });\n    println!(\"{}\", h.join().unwrap());\n}",
"o": [
"110",
"55"
],
"a": "110",
"why": "55 doubled."
},
{
"c": "use std::sync::mpsc;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    tx.send(1).unwrap();\n    tx.send(2).unwrap();\n    drop(tx);\n    let v: Vec<i32> = rx.iter().collect();\n    println!(\"{:?}\", v);\n}",
"o": [
"[1, 2]",
"[2, 1]"
],
"a": "[1, 2]",
"why": "FIFO per sender."
},
{
"c": "use std::sync::{Arc, Mutex};\n\nfn main() {\n    let m = Arc::new(Mutex::new(10));\n    {\n        let mut g = m.lock().unwrap();\n        *g *= 3;\n    }\n    let m2 = Arc::clone(&m);\n    println!(\"{} {}\", *m2.lock().unwrap(), Arc::strong_count(&m));\n}",
"o": [
"30 2",
"10 2"
],
"a": "30 2",
"why": "Changed under the lock."
},
{
"c": "enum T {\n    Leaf(i32),\n    Node(Box<T>, Box<T>),\n}\n\nfn count(t: &T) -> i32 {\n    match t {\n        T::Leaf(_) => 1,\n        T::Node(a, b) => count(a) + count(b),\n    }\n}\n\nfn main() {\n    let t = T::Node(Box::new(T::Leaf(1)), Box::new(T::Node(Box::new(T::Leaf(2)), Box::new(T::Leaf(3)))));\n    println!(\"{}\", count(&t));\n}",
"o": [
"3",
"5"
],
"a": "3",
"why": "Three leaves."
},
{
"c": "use std::sync::atomic::{AtomicI32, Ordering};\n\nfn main() {\n    let a = AtomicI32::new(7);\n    let old = a.fetch_add(3, Ordering::SeqCst);\n    println!(\"{} {}\", old, a.load(Ordering::SeqCst));\n}",
"o": [
"7 10",
"10 10"
],
"a": "7 10",
"why": "fetch_add returns the old value."
},
{
"c": "use std::cell::Cell;\n\nfn main() {\n    let c = Cell::new(1);\n    let r1 = &c;\n    let r2 = &c;\n    r1.set(r2.get() + 10);\n    println!(\"{}\", c.get());\n}",
"o": [
"11",
"1"
],
"a": "11",
"why": "Interior mutability via shared refs."
},
{
"c": "use std::thread;\n\nfn main() {\n    let mut v = vec![1, 2, 3];\n    thread::scope(|s| {\n        s.spawn(|| v.push(4));\n    });\n    println!(\"{:?}\", v);\n}",
"o": [
"[1, 2, 3, 4]",
"[1, 2, 3]"
],
"a": "[1, 2, 3, 4]",
"why": "The scoped thread borrowed v mutably."
},
{
"c": "use std::sync::RwLock;\n\nfn main() {\n    let l = RwLock::new(5);\n    let a = l.read().unwrap();\n    let b = l.read().unwrap();\n    println!(\"{}\", *a + *b);\n}",
"o": [
"10",
"deadlock"
],
"a": "10",
"why": "Many readers are fine."
}
],
"bugs": [
{
"c": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let tips = Arc::new(Mutex::new(Vec::new()));\n    let mut hs = Vec::new();\n    for t in 0..4 {\n        let tips = Arc::clone(&tips);\n        hs.push(thread::spawn(move || {\n            let mut v = tips.lock().unwrap().clone();\n            v.push(t * 100);\n        }));\n    }\n    for h in hs {\n        h.join().unwrap();\n    }\n    println!(\"{} tips recorded\", tips.lock().unwrap().len());\n}",
"o": "4 tips recorded",
"tip": "Each thread clones the Vec and pushes onto its private copy, so nothing reaches the shared one. Push through the guard.",
"fix": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let tips = Arc::new(Mutex::new(Vec::new()));\n    let mut hs = Vec::new();\n    for t in 0..4 {\n        let tips = Arc::clone(&tips);\n        hs.push(thread::spawn(move || {\n            tips.lock().unwrap().push(t * 100);\n        }));\n    }\n    for h in hs {\n        h.join().unwrap();\n    }\n    println!(\"{} tips recorded\", tips.lock().unwrap().len());\n}"
},
{
"c": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    for i in 0..3 {\n        let tx = tx.clone();\n        thread::spawn(move || tx.send(i).unwrap());\n    }\n    let mut v: Vec<i32> = rx.iter().take(2).collect();\n    v.sort();\n    println!(\"{:?}\", v);\n}",
"o": "[0, 1, 2]",
"tip": "take(2) stops after two messages. Drop the original sender and collect them all.",
"fix": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    for i in 0..3 {\n        let tx = tx.clone();\n        thread::spawn(move || tx.send(i).unwrap());\n    }\n    drop(tx);\n    let mut v: Vec<i32> = rx.iter().collect();\n    v.sort();\n    println!(\"{:?}\", v);\n}"
},
{
"c": "use std::cell::RefCell;\n\nfn main() {\n    let cart = RefCell::new(vec![349]);\n    let first = cart.borrow();\n    cart.borrow_mut().push(450);\n    println!(\"{} {}\", first[0], cart.borrow().len());\n}",
"o": "349 2",
"tip": "first still holds a shared borrow when borrow_mut is called, so it panics at run time. Copy the value out and release the borrow first.",
"fix": "use std::cell::RefCell;\n\nfn main() {\n    let cart = RefCell::new(vec![349]);\n    let first = cart.borrow()[0];\n    cart.borrow_mut().push(450);\n    println!(\"{} {}\", first, cart.borrow().len());\n}"
},
{
"c": "use std::thread;\n\nfn main() {\n    let scores = vec![10, 20, 30];\n    let handles: Vec<_> = (0..3)\n        .map(|i| {\n            let scores = scores.clone();\n            thread::spawn(move || scores[i] * 0)\n        })\n        .collect();\n    let total: i32 = handles.into_iter().map(|h| h.join().unwrap()).sum();\n    println!(\"{total}\");\n}",
"o": "60",
"tip": "Each thread multiplies its score by 0. Return the score itself.",
"fix": "use std::thread;\n\nfn main() {\n    let scores = vec![10, 20, 30];\n    let handles: Vec<_> = (0..3)\n        .map(|i| {\n            let scores = scores.clone();\n            thread::spawn(move || scores[i])\n        })\n        .collect();\n    let total: i32 = handles.into_iter().map(|h| h.join().unwrap()).sum();\n    println!(\"{total}\");\n}"
},
{
"c": "use std::rc::{Rc, Weak};\n\nfn main() {\n    let store: Weak<String> = Rc::downgrade(&Rc::new(\"Downtown\".to_string()));\n    println!(\"{:?}\", store.upgrade());\n}",
"o": "Some(\"Downtown\")",
"tip": "The Rc is a temporary dropped at the end of the statement, so the Weak points at nothing. Keep a strong Rc alive while the Weak is used.",
"fix": "use std::rc::{Rc, Weak};\n\nfn main() {\n    let owner = Rc::new(\"Downtown\".to_string());\n    let store: Weak<String> = Rc::downgrade(&owner);\n    println!(\"{:?}\", store.upgrade());\n}"
},
{
"c": "use std::thread;\n\nfn main() {\n    let mut count = 0;\n    thread::scope(|s| {\n        for _ in 0..4 {\n            s.spawn(move || {\n                count += 1;\n                let _ = count;\n            });\n        }\n    });\n    println!(\"{count} workers checked in\");\n}",
"o": "4 workers checked in",
"tip": "move gives each thread its own copy of the integer, so main's count never changes. Share an atomic counter instead.",
"fix": "use std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let count = AtomicUsize::new(0);\n    thread::scope(|s| {\n        for _ in 0..4 {\n            s.spawn(|| {\n                count.fetch_add(1, Ordering::SeqCst);\n            });\n        }\n    });\n    println!(\"{} workers checked in\", count.load(Ordering::SeqCst));\n}"
},
{
"c": "enum Rule {\n    Pct(i64),\n    Flat(i64),\n    Then(Box<Rule>, Box<Rule>),\n}\n\nfn apply(r: &Rule, c: i64) -> i64 {\n    match r {\n        Rule::Pct(p) => c - c * p / 100,\n        Rule::Flat(a) => (c - a).max(0),\n        Rule::Then(a, b) => apply(a, apply(b, c)),\n    }\n}\n\nfn main() {\n    let r = Rule::Then(Box::new(Rule::Pct(50)), Box::new(Rule::Flat(100)));\n    println!(\"{}\", apply(&r, 1000));\n}",
"o": "400",
"tip": "Then applies b before a (100 off, then half: 450). Apply the first rule first: apply(b, apply(a, c)).",
"fix": "enum Rule {\n    Pct(i64),\n    Flat(i64),\n    Then(Box<Rule>, Box<Rule>),\n}\n\nfn apply(r: &Rule, c: i64) -> i64 {\n    match r {\n        Rule::Pct(p) => c - c * p / 100,\n        Rule::Flat(a) => (c - a).max(0),\n        Rule::Then(a, b) => apply(b, apply(a, c)),\n    }\n}\n\nfn main() {\n    let r = Rule::Then(Box::new(Rule::Pct(50)), Box::new(Rule::Flat(100)));\n    println!(\"{}\", apply(&r, 1000));\n}"
},
{
"c": "use std::thread;\n\nfn main() {\n    let orders: Vec<i64> = (1..=8).collect();\n    let partials: Vec<i64> = thread::scope(|s| {\n        let hs: Vec<_> = orders.chunks(3).map(|c| s.spawn(move || c.iter().sum::<i64>())).collect();\n        hs.into_iter().take(2).map(|h| h.join().unwrap()).collect()\n    });\n    println!(\"{}\", partials.iter().sum::<i64>());\n}",
"o": "36",
"tip": "Only the first two chunk results are summed (8 elements make 3 chunks). Join every handle.",
"fix": "use std::thread;\n\nfn main() {\n    let orders: Vec<i64> = (1..=8).collect();\n    let partials: Vec<i64> = thread::scope(|s| {\n        let hs: Vec<_> = orders.chunks(3).map(|c| s.spawn(move || c.iter().sum::<i64>())).collect();\n        hs.into_iter().map(|h| h.join().unwrap()).collect()\n    });\n    println!(\"{}\", partials.iter().sum::<i64>());\n}"
}
]
});
