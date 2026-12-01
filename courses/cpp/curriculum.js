CURRICULA.push(
{name:"learncpp.com",
about:"The most widely recommended free C++ tutorial. Its chapters map onto this course; this course adds C++20 concepts, ranges, concurrency and professional tooling in more depth, and every exercise is checked.",
url:"https://www.learncpp.com/",
sections:[
{title:"Foundations (chapters 0-10)",items:[
{obj:"Basics, variables, initialisation, input and output",lessons:["What C++ is","Variables, types and initialisation","Reading input with streams"]},
{obj:"Fundamental types, operators, conversions and std::format",lessons:["Arithmetic, conversions and formatting","const, constexpr and enum class"]},
{obj:"Control flow, scope and functions",lessons:["Decisions: if, switch and the conditional operator","Loops and range-for","Functions, overloading and default arguments","Static members and namespaces"]},
{obj:"std::string and std::string_view",lessons:["std::string","std::string_view"]}]},
{title:"Compound types and the library (chapters 11-17)",items:[
{obj:"References, pointers, std::optional",lessons:["References and const references","pair, tuple, structured bindings and optional","new, delete and why to avoid them"]},
{obj:"Arrays, std::vector, std::array, iterators and algorithms",lessons:["std::vector","std::array and std::span","Iterators and first algorithms","Algorithms in depth"]},
{obj:"Program-defined types: structs, enums",lessons:["Structs and member functions","const, constexpr and enum class"]}]},
{title:"Classes and beyond (chapters 14-28)",items:[
{obj:"Classes, constructors, operator overloading",lessons:["Classes, access control and invariants","Constructors and member initialiser lists","Operator overloading","Stream output and the spaceship operator"]},
{obj:"Move semantics and smart pointers",lessons:["Object lifetime and destructors","RAII","Copying: the copy constructor and assignment","Move semantics and the rule of zero","std::unique_ptr","std::shared_ptr and std::weak_ptr"]},
{obj:"Inheritance and virtual functions",lessons:["Inheritance","Virtual functions and polymorphism","Abstract classes and interfaces","Virtual destructors and object slicing"]},
{obj:"Templates, exceptions, lambdas, I/O",lessons:["Function templates","Class templates","Exceptions","Custom exceptions, exception safety and noexcept","Lambdas","Files with fstream"]}]}]},

{name:"A Tour of C++ (Stroustrup, 3rd ed.) and C++ Primer (Lippman et al.)",
about:"Stroustrup's Tour is the creator's own overview of modern C++20; C++ Primer is the standard university-level textbook. This course follows the Tour's modern-first order.",
url:"https://www.stroustrup.com/tour3.html",
sections:[
{title:"Tour chapters",items:[
{obj:"1-3. The basics, user-defined types, modularity",lessons:["What C++ is","Structs and member functions","Classes, access control and invariants","Headers, translation units and the build"]},
{obj:"4. Error handling",lessons:["Exceptions","Custom exceptions, exception safety and noexcept","Error-handling strategy"]},
{obj:"5-6. Classes, essential operations",lessons:["Abstract classes and interfaces","Copying: the copy constructor and assignment","Move semantics and the rule of zero","Operator overloading"]},
{obj:"7-8. Templates, concepts and generic programming",lessons:["Function templates","Class templates","Concepts","Lambdas"]},
{obj:"9-14. Library: strings, I/O, containers, algorithms, ranges",lessons:["std::string","std::string_view","Reading input with streams","Files with fstream","std::vector","std::map and std::unordered_map","More containers and adaptors","Algorithms in depth","Ranges and views"]},
{obj:"15-16. Pointers and containers, utilities (chrono, function, variant)",lessons:["std::unique_ptr","std::shared_ptr and std::weak_ptr","std::variant and std::visit","Time with chrono","pair, tuple, structured bindings and optional"]},
{obj:"18. Concurrency",lessons:["Threads and jthread","Data races and mutexes","Condition variables","Atomics","Futures and async"]}]}]},

{name:"University courses (Stanford CS106L, MIT 6.S096, CMU 15-445 systems C++)",
about:"Stanford CS106L teaches modern C++ idioms; MIT's 6.S096 covers C and C++ fundamentals; systems courses like CMU 15-445 expect fluent modern C++ for large projects. Their core topics are all covered here.",
url:"https://cs106l.stanford.edu/",
sections:[
{title:"CS106L: standard C++ programming",items:[
{obj:"Streams, types, initialisation, references",lessons:["Reading input with streams","Variables, types and initialisation","References and const references"]},
{obj:"Containers, iterators, templates, algorithms",lessons:["std::vector","std::map and std::unordered_map","Iterators and first algorithms","Function templates","Class templates","Algorithms in depth"]},
{obj:"Classes, const-correctness, operators, special members",lessons:["Classes, access control and invariants","Operator overloading","Copying: the copy constructor and assignment","Move semantics and the rule of zero"]},
{obj:"RAII, smart pointers, lambdas, ranges",lessons:["RAII","std::unique_ptr","Lambdas","Ranges and views"]}]},
{title:"Systems and performance",items:[
{obj:"Memory, lifetime and ownership",lessons:["Object lifetime and destructors","new, delete and why to avoid them","std::shared_ptr and std::weak_ptr"]},
{obj:"Concurrency and performance",lessons:["Threads and jthread","Data races and mutexes","Atomics","Performance fundamentals","Level project: a parallel order-batch processor"]}]}]},

{name:"Professional practice (C++ Core Guidelines, industry tooling)",
about:"What employers expect beyond the language: builds, tests, safe APIs, undefined-behaviour awareness and the Core Guidelines by Stroustrup and Sutter.",
url:"https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines",
sections:[
{title:"Engineering",items:[
{obj:"Build model, CMake, dependencies",lessons:["Headers, translation units and the build","CMake, builds and dependencies"]},
{obj:"Testing and debugging",lessons:["Unit testing","Undefined behaviour and sanitizers"]},
{obj:"Interfaces and errors",lessons:["API design","Error-handling strategy","Design patterns and the Core Guidelines"]},
{obj:"Projects",lessons:["Level project: a receipt printer","Level project: a stock tracker","Level project: a loyalty-points account","Level project: a print-job spooler","Level project: a payment processor","Level project: a sales-analytics pipeline","Level project: a parallel order-batch processor","Capstone: a point-of-sale engine"]}]}]}
);
