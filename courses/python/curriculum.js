CURRICULA.push(
{name:"PCEP-30-03: Certified Entry-Level Python Programmer",
about:"Python Institute's entry-level certification (syllabus revised November 2026).",
url:"https://pythoninstitute.org/pcep-exam-syllabus",
sections:[
{title:"1. Computer programming and Python fundamentals",items:[
{obj:"1.1.1 Lexis, syntax, semantics; kinds of errors; interpreted vs compiled",lessons:["What programming is","How Python runs your code"]},
{obj:"1.2.1 Program structure: keywords, expressions vs statements, indentation, comments",lessons:["What programming is","Comments, structure and reading errors","Decisions: if, elif, else"]},
{obj:"1.3.1 Literals: int, float, str, bool; float accuracy; string quoting",lessons:["Text: strings","Numbers and math","Types and converting them","How numbers really work","Printing and text in depth"]},
{obj:"1.3.2 Variables, valid identifiers, PEP 8 naming",lessons:["Variables","What programming is"]},
{obj:"1.4.1 Operators, augmented assignment, precedence, associativity, Boolean expressions",lessons:["Numbers and math","How numbers really work","True, False and comparisons","Repeating: while loops"]},
{obj:"1.4.2 Console I/O and type conversion: print(), input(), int(), float(), str()",lessons:["Input: talking to the user","Types and converting them","Printing and text in depth"]}]},
{title:"2. Control flow: conditional blocks and loops",items:[
{obj:"2.1.1–2.1.3 if, if-else, if-elif-else, compound and nested conditions",lessons:["Decisions: if, elif, else","True, False and comparisons"]},
{obj:"2.2.1 while loops, sentinels, infinite loops, the walrus operator",lessons:["Repeating: while loops","Loop control: break, continue, pass and else"]},
{obj:"2.2.2–2.2.3 for loops over iterables; range() with positive and negative steps",lessons:["Repeating: for loops","Loop control: break, continue, pass and else"]},
{obj:"2.2.4 Nested loops",lessons:["Loop control: break, continue, pass and else","Nested data and the full collection toolkit"]},
{obj:"2.2.5 break, continue, pass",lessons:["Loop control: break, continue, pass and else"]}]},
{title:"3. Data collections: lists, tuples, sets, dictionaries, strings",items:[
{obj:"3.1.1–3.1.2 Lists: indexing, slicing, copying, methods, del, sorting, in / not in",lessons:["Lists: storing many things","Working with lists","Nested data and the full collection toolkit"]},
{obj:"3.1.3 Multidimensional lists",lessons:["Nested data and the full collection toolkit"]},
{obj:"3.2.1 Tuples: creation, single-element tuples, immutability, nesting",lessons:["Tuples and unpacking","Nested data and the full collection toolkit"]},
{obj:"3.3.1 Sets",lessons:["Sets and the counting pattern","Nested data and the full collection toolkit"]},
{obj:"3.4.1 Dictionaries: keys, update, removal, keys()/values()/items()",lessons:["Dictionaries: looking things up","Nested data and the full collection toolkit"]},
{obj:"3.5.1 Strings: quotes, escape sequences, multi-line, indexing, slicing, immutability",lessons:["Text: strings","Printing and text in depth","String methods"]},
{obj:"3.5.2 String processing methods",lessons:["String methods","Printing and text in depth"]},
{obj:"3.5.3 Formatting: f-strings, format(), % formatting",lessons:["f-strings: mixing text and values","String formatting in depth"]}]},
{title:"4. Functions and exceptions",items:[
{obj:"4.1.1–4.1.2 Defining and calling functions; return vs print; None",lessons:["Functions: writing your own"]},
{obj:"4.1.3 Parameters, arguments, defaults, keywords, print's sep and end",lessons:["Functions: writing your own","Printing and text in depth"]},
{obj:"4.1.4 *args and **kwargs",lessons:["Scope and better functions"]},
{obj:"4.1.5 Scope, namespaces, shadowing, global",lessons:["Scope and better functions"]},
{obj:"4.2.1–4.2.2 Common exceptions; try and except",lessons:["Errors and exceptions","Comments, structure and reading errors"]}]},
{title:"5. File handling and module imports",items:[
{obj:"5.1.1 Text files: r/w/a modes, with, common errors",lessons:["Files: reading and writing","Streams, binary files and file modes"]},
{obj:"5.1.2 CSV files with csv.reader and csv.writer",lessons:["CSV: spreadsheets in code"]},
{obj:"5.2.1 Importing modules",lessons:["Modules and the standard library"]},
{obj:"5.2.2 math: ceil, floor, trunc, sqrt",lessons:["Modules and the standard library"]},
{obj:"5.2.3 random: random, seed, choice, sample",lessons:["Modules and the standard library","Statistics and simulation"]}]}
]},

{name:"PCAP-31-04: Certified Associate Python Programmer",
about:"Python Institute's associate-level certification (syllabus revised November 2026).",
url:"https://pythoninstitute.org/pcap-exam-syllabus",
sections:[
{title:"1. Modules and packages",items:[
{obj:"1.1.1 Import statements, namespaces, aliases, wildcard risks",lessons:["Modules and the standard library","Packages and the import system"]},
{obj:"1.1.2 dir(), module search order, sys.path",lessons:["Packages and the import system"]},
{obj:"1.2.1 User-defined modules, __name__, __pycache__, circular imports",lessons:["Modules and the standard library","Packages and the import system"]},
{obj:"1.2.2 Packages and __init__.py",lessons:["Packages and the import system","Packaging and distributing code"]},
{obj:"1.3.1 PyPI, pip, requirements.txt, reproducible environments",lessons:["Virtual environments, pip and project structure","Packages and the import system"]}]},
{title:"2. Exceptions",items:[
{obj:"2.1.1 Handling types: ordering, tuples, except ... as, exception objects",lessons:["Exceptions in depth","Errors and exceptions"]},
{obj:"2.1.2 else and finally",lessons:["Errors and exceptions"]},
{obj:"2.1.3 The exception hierarchy, BaseException vs Exception, args",lessons:["Exceptions in depth"]},
{obj:"2.1.4 raise, bare raise, propagation",lessons:["Exceptions in depth","Errors and exceptions"]},
{obj:"2.2.1 User-defined exceptions and hierarchies",lessons:["Exceptions in depth","Level project: store inventory system"]}]},
{title:"3. Strings",items:[
{obj:"3.1.1 ASCII, Unicode, UTF-8, str vs bytes, ord() and chr()",lessons:["Characters, Unicode and bytes"]},
{obj:"3.2.1 Immutability and comparison by code point",lessons:["Characters, Unicode and bytes","String methods"]},
{obj:"3.2.2 Classification methods (isalnum, isalpha, isdigit, isspace...)",lessons:["Characters, Unicode and bytes"]},
{obj:"3.2.3 index/find/rindex/rfind, count, startswith/endswith, sorted()",lessons:["Characters, Unicode and bytes","String methods"]}]},
{title:"4. Object-oriented programming",items:[
{obj:"4.1.1 Abstraction, encapsulation, inheritance, polymorphism",lessons:["Encapsulation and introspection","Inheritance and composition"]},
{obj:"4.1.2 Classes, objects, attributes, methods, state",lessons:["Classes and objects"]},
{obj:"4.2.1 Class vs instance variables, attribute hiding",lessons:["Designing classes: properties and class methods","Encapsulation and introspection"]},
{obj:"4.2.2 __dict__ and name mangling",lessons:["Encapsulation and introspection"]},
{obj:"4.3.1 Instance methods, self, __str__",lessons:["Classes and objects","Special (dunder) methods"]},
{obj:"4.4.1–4.4.2 Introspection: hasattr, getattr, __name__, __module__, __bases__",lessons:["Encapsulation and introspection"]},
{obj:"4.5.1 Single inheritance and super()",lessons:["Inheritance and composition"]},
{obj:"4.5.2 Multiple inheritance, MRO, diamonds, cooperative super()",lessons:["Descriptors and attribute lookup"]},
{obj:"4.5.3 isinstance(), is vs ==, polymorphism",lessons:["Encapsulation and introspection","Names, objects and mutability","Inheritance and composition"]},
{obj:"4.6.1–4.6.2 Initialization, validation, mutable-default risks",lessons:["Classes and objects","Designing classes: properties and class methods","Names, objects and mutability"]}]},
{title:"5. Advanced constructs and I/O",items:[
{obj:"5.1.1–5.1.2 List, set, dict and nested comprehensions",lessons:["Comprehensions"]},
{obj:"5.2.1 Pattern matching: match / case",lessons:["Structural pattern matching"]},
{obj:"5.2.2 Loop else",lessons:["Loop control: break, continue, pass and else"]},
{obj:"5.3.1–5.3.2 Lambda, map(), filter()",lessons:["Functional programming tools","Sorting: algorithms and keys"]},
{obj:"5.3.3 Closures and function factories",lessons:["Decorators","Functional programming tools"]},
{obj:"5.4.1 Streams, sys.stdin/stdout/stderr, text vs binary, all modes",lessons:["Streams, binary files and file modes"]},
{obj:"5.4.2 read/readline/readlines/write, bytearray, file exceptions",lessons:["Streams, binary files and file modes","Files: reading and writing"]},
{obj:"5.4.3 pathlib",lessons:["Automating files and folders","Streams, binary files and file modes"]}]},
{title:"6. Testing, debugging, collaboration and AI assistance",items:[
{obj:"6.1.1 Unit testing: cases, suites, boundary and invalid inputs, regressions",lessons:["Testing your code","Mocking, fixtures and coverage"]},
{obj:"6.1.2 Debugging: error types, tracebacks, tracing, inspecting state",lessons:["Debugging like a professional","Comments, structure and reading errors"]},
{obj:"6.2.1 Version control: branches, commits, pull requests, conflicts",lessons:["Git and GitHub","Collaboration: branches, code review and CI"]},
{obj:"6.2.2 Code review, issues, CI, merge readiness",lessons:["Collaboration: branches, code review and CI"]},
{obj:"6.3.1–6.3.2 Using AI tools, and using them responsibly",lessons:["Programming with AI assistants"]}]}
]},

{name:"PCPP1-32-102: Certified Professional Python Programmer, Software Development",
about:"Python Institute's professional-level certification (syllabus revised November 2026).",
url:"https://pythoninstitute.org/pcpp1-exam-syllabus",
sections:[
{title:"1. Advanced OOP and core syntax",items:[
{obj:"1.1 Special methods (comparison, numeric, representation, attribute access, containers)",lessons:["Special (dunder) methods","Descriptors and attribute lookup"]},
{obj:"1.2 Function and class decorators, parameterized decorators, wraps, stacking",lessons:["Decorators","Callable objects, class decorators and subclassing built-ins"]},
{obj:"1.3 Class and static methods",lessons:["Designing classes: properties and class methods"]},
{obj:"1.4 Properties and descriptors",lessons:["Designing classes: properties and class methods","Descriptors and attribute lookup"]},
{obj:"1.5 Subclassing built-in classes",lessons:["Callable objects, class decorators and subclassing built-ins"]}]},
{title:"2. Abstract classes, metaclasses and exception groups",items:[
{obj:"2.1 Abstract classes and methods",lessons:["Inheritance and composition","Level project: typed order pipeline"]},
{obj:"2.2 Metaprogramming, type(), metaclasses",lessons:["Metaprogramming: code that writes code"]},
{obj:"2.3 Exception chaining, __cause__/__context__, add_note()",lessons:["Exceptions in depth"]},
{obj:"2.4 ExceptionGroup and except*",lessons:["Exceptions in depth"]}]},
{title:"3. Data modeling, object mechanics and type systems",items:[
{obj:"3.1 Shallow and deep copying, identity",lessons:["Names, objects and mutability","Nested data and the full collection toolkit"]},
{obj:"3.2 Serialization with pickle and shelve",lessons:["Saving Python objects: pickle and shelve"]},
{obj:"3.3 CSV, JSON and XML",lessons:["CSV: spreadsheets in code","JSON: the language of data exchange","XML and configuration files"]},
{obj:"3.4 Type hints and annotations",lessons:["Type hints"]},
{obj:"3.5 Dataclasses: kw_only, slots, __post_init__, vs NamedTuple and Pydantic",lessons:["Dataclasses and enums"]},
{obj:"3.6 Context managers, AbstractContextManager, contextlib",lessons:["Context managers","Advanced generators and coroutines"]}]},
{title:"4. Advanced text processing, formatting and security",items:[
{obj:"4.1 Immutable data types, frozenset, frozen structures",lessons:["Immutability by design"]},
{obj:"4.2 Regular expressions",lessons:["Regular expressions"]},
{obj:"4.3 Advanced string formatting, str.format, %, string.Template, = specifier",lessons:["String formatting in depth"]},
{obj:"4.4 Secure dynamic templating and injection risks",lessons:["String formatting in depth","Immutability by design","How Python runs your code"]}]},
{title:"5. Code development and maintenance",items:[
{obj:"5.1 PEPs, PEP 1, PEP 20",lessons:["Documentation and code-quality tools","Clean code and refactoring"]},
{obj:"5.2 PEP 8 conventions",lessons:["Clean code and refactoring","Documentation and code-quality tools"]},
{obj:"5.3 PEP 257 docstrings",lessons:["Documentation and code-quality tools"]},
{obj:"5.4 Linters, formatters, fixers, type checkers, suppressions",lessons:["Documentation and code-quality tools","Type hints"]},
{obj:"5.5 Dead code and coverage",lessons:["Mocking, fixtures and coverage","Documentation and code-quality tools"]}]},
{title:"6. Communication with services and logging",items:[
{obj:"6.1 Network concepts: domains, addresses, ports, protocols, URI vs URL",lessons:["Networking: addresses, ports and sockets"]},
{obj:"6.2 HTTP in Python: methods, status codes, urllib, requests",lessons:["Web APIs and HTTP","Networking: addresses, ports and sockets"]},
{obj:"6.3 REST web services and CRUD",lessons:["How web backends work","FastAPI","Web APIs and HTTP"]},
{obj:"6.4 Database programming with sqlite3",lessons:["Databases and SQL"]},
{obj:"6.5 Logging: levels, handlers, formatters, hierarchy, structured logs",lessons:["Logging like a professional"]}]},
{title:"7. Collaborative engineering and AI-assisted development",items:[
{obj:"7.1 Branching strategies, rebasing, cherry-picking, feature flags",lessons:["Collaboration: branches, code review and CI"]},
{obj:"7.2 Technical risks, decision records, communication",lessons:["Collaboration: branches, code review and CI","Software architecture"]},
{obj:"7.3–7.4 AI-assisted engineering, governance and accountability",lessons:["Programming with AI assistants"]}]}
]},

{name:"MIT 6.100L: Introduction to CS and Programming Using Python",
about:"MIT's full-semester intro course (OpenCourseWare, 26 lectures).",
url:"https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/",
sections:[
{title:"Lectures 1–13",items:[
{obj:"1–2 Introduction; objects, types, variables, bindings; strings, I/O, branching",lessons:["What programming is","Variables","Text: strings","Input: talking to the user","Decisions: if, elif, else"]},
{obj:"3–4 Iteration; loops over strings; guess-and-check; binary",lessons:["Repeating: for loops","Repeating: while loops","Numerical methods: guess, approximate, bisect","How numbers really work"]},
{obj:"5–6 Floats and approximation; bisection search",lessons:["How numbers really work","Numerical methods: guess, approximate, bisect","Searching: linear and binary"]},
{obj:"7–8 Decomposition, abstraction, functions; functions as objects",lessons:["Functions: writing your own","Scope and better functions","How to solve any problem"]},
{obj:"9–11 Lambdas, tuples, lists, mutability, aliasing, cloning",lessons:["Tuples and unpacking","Lists: storing many things","Nested data and the full collection toolkit","Names, objects and mutability"]},
{obj:"12 List comprehensions, testing, debugging",lessons:["Comprehensions","Testing your code","Debugging like a professional"]},
{obj:"13 Exceptions and assertions",lessons:["Errors and exceptions","Exceptions in depth"]}]},
{title:"Lectures 14–26",items:[
{obj:"14 Dictionaries",lessons:["Dictionaries: looking things up"]},
{obj:"15–16 Recursion, including on non-numerics",lessons:["Recursion","Linked lists and trees"]},
{obj:"17–20 Classes, methods, dunder methods, inheritance; a fitness-tracker OOP example",lessons:["Classes and objects","Special (dunder) methods","Inheritance and composition","Level project: store inventory system"]},
{obj:"21–23 Timing programs, counting operations, Big-O and Theta, complexity classes",lessons:["Big-O: how fast is your code?","Performance and profiling"]},
{obj:"24 Sorting algorithms",lessons:["Sorting: algorithms and keys"]},
{obj:"25 Plotting",lessons:["Data visualization"]},
{obj:"26 List access, hashing, simulations",lessons:["Stacks, queues and hash maps","Statistics and simulation"]}]}
]},

{name:"CS50P: Harvard's Introduction to Programming with Python",
about:"Harvard's ten-week Python course (weeks 0–9).",
url:"https://cs50.harvard.edu/python",
sections:[
{title:"Weeks 0–9",items:[
{obj:"Week 0: Functions, variables",lessons:["Your first line of code","Variables","Functions: writing your own"]},
{obj:"Week 1: Conditionals",lessons:["True, False and comparisons","Decisions: if, elif, else"]},
{obj:"Week 2: Loops",lessons:["Repeating: for loops","Repeating: while loops","Loop control: break, continue, pass and else"]},
{obj:"Week 3: Exceptions",lessons:["Errors and exceptions","Exceptions in depth"]},
{obj:"Week 4: Libraries (random, statistics, sys.argv, pip packages, APIs)",lessons:["Modules and the standard library","Virtual environments, pip and project structure","Web APIs and HTTP","Command-line tools"]},
{obj:"Week 5: Unit tests (pytest)",lessons:["Testing your code","Mocking, fixtures and coverage"]},
{obj:"Week 6: File I/O (text, CSV, images)",lessons:["Files: reading and writing","CSV: spreadsheets in code","Working with images"]},
{obj:"Week 7: Regular expressions",lessons:["Regular expressions"]},
{obj:"Week 8: Object-oriented programming",lessons:["Classes and objects","Designing classes: properties and class methods","Inheritance and composition","Special (dunder) methods"]},
{obj:"Week 9: Et cetera (sets, globals, constants, type hints, docstrings, argparse, unpacking, map, comprehensions, generators)",lessons:["Sets and the counting pattern","Scope and better functions","Type hints","Documentation and code-quality tools","Command-line tools","Tuples and unpacking","Comprehensions","Iterators and generators"]}]}
]}
);
