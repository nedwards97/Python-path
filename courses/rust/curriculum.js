CURRICULA.push(
{name:"The Rust Programming Language (\"the Book\")",
about:"The official, free Rust book. Every chapter maps to lessons here; this course adds checked exercises, projects that match the C++ and Go courses to the cent, and more on testing, API design and performance.",
url:"https://doc.rust-lang.org/book/",
sections:[
{title:"Foundations (chapters 1-9)",items:[
{obj:"1-3. Getting started and common concepts",lessons:["What Rust is","Variables, mutability and shadowing","Numbers, conversions and overflow","Formatting output","Functions and expressions","if and match as expressions","Loops"]},
{obj:"4. Understanding ownership",lessons:["Ownership and moves","References and borrowing","Slices","Ownership in function design"]},
{obj:"5-6. Structs, enums and pattern matching",lessons:["Structs and methods","Enums with data","Patterns in depth","Option in depth"]},
{obj:"7. Packages, crates and modules",lessons:["Modules and visibility","Cargo, crates and versions"]},
{obj:"8. Common collections",lessons:["Vec in depth","Strings and chars: a first look","String versus &str in practice","HashMap and the entry API","BTreeMap, HashSet and VecDeque"]},
{obj:"9. Error handling",lessons:["Result and the ? operator","The Error trait and error chains","Box<dyn Error> and application errors"]}]},
{title:"Intermediate and advanced (chapters 10-20)",items:[
{obj:"10. Generics, traits and lifetimes",lessons:["Traits","Generics and trait bounds","Traits you derive and implement","Lifetimes"]},
{obj:"11. Writing automated tests",lessons:["Testing"]},
{obj:"12. An I/O project: a command-line program",lessons:["Files and I/O","Command-line programs","Level project: a CSV sales report"]},
{obj:"13. Closures and iterators",lessons:["Closures","Iterator adapters and consumers","Collecting: maps, partitions and Results","Implementing Iterator","Storing closures: Box<dyn Fn>"]},
{obj:"15. Smart pointers",lessons:["Box and recursive types","Rc, RefCell and interior mutability"]},
{obj:"16. Fearless concurrency",lessons:["Threads","Channels","Arc, Mutex, RwLock and atomics","Send, Sync and fearless concurrency"]},
{obj:"17-20. OOP patterns, advanced features, unsafe",lessons:["Trait objects and dynamic dispatch","Conversions: From, Into and friends","unsafe Rust and safe abstractions"]}]}]},

{name:"Rust by Example and Rustlings",
about:"Rust by Example teaches through runnable snippets; Rustlings is the official set of small fix-the-code exercises. This course's predict-the-output and bug games cover the same ground, and every exercise is checked against real compiler output.",
url:"https://github.com/rust-lang/rustlings",
sections:[
{title:"Rustlings exercise groups",items:[
{obj:"variables, functions, if, primitive types",lessons:["Variables, mutability and shadowing","Functions and expressions","if and match as expressions","Numbers, conversions and overflow"]},
{obj:"vecs, move semantics, structs, enums, strings",lessons:["Vec in depth","Ownership and moves","Structs and methods","Enums with data","String versus &str in practice"]},
{obj:"modules, hashmaps, options, error handling",lessons:["Modules and visibility","HashMap and the entry API","Option in depth","Result and the ? operator"]},
{obj:"generics, traits, lifetimes, tests, iterators",lessons:["Generics and trait bounds","Traits","Lifetimes","Testing","Iterator adapters and consumers"]},
{obj:"smart pointers, threads, macros, clippy, conversions",lessons:["Box and recursive types","Threads","Clippy and idiomatic Rust","Conversions: From, Into and friends"]}]}]},

{name:"University courses (Stanford CS110L, CMU 17-363, Penn CIS 1905)",
about:"Stanford CS110L (Safety in Systems Programming), CMU's Rust course and Penn's CIS 1905 teach Rust's ownership model, error handling, traits and concurrency, with systems-flavoured projects. Their core topics are covered here.",
url:"https://reberhardt.com/cs110l/spring-2020/",
sections:[
{title:"Systems programming with Rust",items:[
{obj:"Memory safety through ownership and borrowing",lessons:["Ownership and moves","References and borrowing","Lifetimes","Rc, RefCell and interior mutability"]},
{obj:"Error handling and robust I/O",lessons:["Result and the ? operator","The Error trait and error chains","Files and I/O"]},
{obj:"Traits, generics and dynamic dispatch",lessons:["Traits","Generics and trait bounds","Trait objects and dynamic dispatch"]},
{obj:"Concurrency without data races",lessons:["Threads","Channels","Arc, Mutex, RwLock and atomics","Send, Sync and fearless concurrency","Level project: a parallel order-batch processor"]}]}]},

{name:"Professional practice (Rust API Guidelines, Clippy, industry tooling)",
about:"What Rust teams expect beyond the language: Cargo and versioning, tests, API design that prevents misuse, performance habits, contained unsafe code, and the idioms Clippy and reviewers enforce.",
url:"https://rust-lang.github.io/api-guidelines/",
sections:[
{title:"Engineering",items:[
{obj:"Tooling and design",lessons:["Cargo, crates and versions","API design: newtypes, builders and typestate","Performance habits","Clippy and idiomatic Rust","Sorting, searching and Ordering"]},
{obj:"Projects",lessons:["Level project: a shift-pay calculator","Level project: a tip-pool splitter","Level project: a loyalty-points account","Level project: an inventory tracker","Level project: a CSV sales report","Level project: a sales-analytics pipeline","Level project: a parallel order-batch processor","Capstone: a point-of-sale engine"]}]}]}
);
