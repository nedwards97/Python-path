CURRICULA.push(
{name:"javascript.info: The Modern JavaScript Tutorial (Part 1, the language)",
about:"The most thorough free reference tutorial for the language itself; widely used alongside university and bootcamp courses.",
url:"https://javascript.info/",
sections:[
{title:"An introduction and JavaScript fundamentals",items:[
{obj:"What JavaScript is, engines, code editors, developer console",lessons:["What JavaScript is","How the browser runs JavaScript","Inside the engine"]},
{obj:"Variables, data types, type conversions, basic operators and comparisons",lessons:["Variables: let and const","Types and converting them","Numbers and math","True, false and comparisons","Text: strings"]},
{obj:"Interaction: alert, prompt, confirm",lessons:["Getting input"]},
{obj:"Conditional branching, logical operators, nullish coalescing",lessons:["If, else if, else","And, or, not","Truthy, falsy and smart defaults"]},
{obj:"Loops: while and for; the switch statement",lessons:["While loops","For loops","Choosing with switch"]},
{obj:"Functions, function expressions, arrow functions",lessons:["Functions","Parameters, defaults and return","Arrow functions"]}]},
{title:"Code quality",items:[
{obj:"Debugging in the browser, coding style, comments",lessons:["Debugging","Comments and readable code"]},
{obj:"Automated testing",lessons:["Testing your code","Testing with mocks and fakes"]}]},
{title:"Objects: the basics",items:[
{obj:"Objects, references and copying, garbage collection",lessons:["Objects","Working with objects","Copying and immutability","Memory and garbage collection"]},
{obj:"Object methods, this, constructors, optional chaining",lessons:["Methods and this","this, call, apply and bind","Truthy, falsy and smart defaults"]},
{obj:"Symbol type and object to primitive conversion",lessons:["Symbols and protocols"]}]},
{title:"Data types",items:[
{obj:"Numbers, strings, arrays, array methods",lessons:["Numbers and Math in depth","String methods","Arrays","Changing arrays","map, filter and reduce","Finding and checking items","Sorting"]},
{obj:"Iterables, Map and Set, WeakMap and WeakSet",lessons:["Iterators and iterables","Map and Set","Memory and garbage collection"]},
{obj:"Destructuring, Date and time, JSON",lessons:["Destructuring","Dates and times","JSON"]}]},
{title:"Advanced working with functions",items:[
{obj:"Recursion, rest parameters and spread",lessons:["Recursion","Spread and rest"]},
{obj:"Variable scope and closure",lessons:["Scope: where variables live","Closures"]},
{obj:"Scheduling: setTimeout and setInterval; decorators, call/apply; function binding",lessons:["Timers and animation","Design patterns","this, call, apply and bind"]}]},
{title:"Object properties, prototypes and classes",items:[
{obj:"Property getters and setters",lessons:["Getters, setters and static members"]},
{obj:"Prototypal inheritance, native prototypes",lessons:["Prototypes"]},
{obj:"Classes, inheritance, static, private and protected, mixins",lessons:["Classes","Inheritance: extends and super","Private fields and encapsulation","Getters, setters and static members","Composition over inheritance"]}]},
{title:"Error handling, promises and async",items:[
{obj:"try...catch, custom errors",lessons:["Errors and try/catch","Custom errors"]},
{obj:"Callbacks, promises, chaining, error handling, Promise API, microtasks, async/await",lessons:["Callbacks and their limits","Promises","async and await","Handling errors in async code","Running tasks together","The event loop"]}]},
{title:"Generators, modules and miscellaneous",items:[
{obj:"Generators, async iteration and generators",lessons:["Generators","Async iteration"]},
{obj:"Modules: export and import, dynamic imports",lessons:["Modules: import and export","Node.js: JavaScript outside the browser"]},
{obj:"Proxy and Reflect",lessons:["Proxy and Reflect"]},
{obj:"Currying, reference type, BigInt, Unicode internals",lessons:["Functional programming patterns","Numbers and Math in depth","Binary data and WebAssembly"]}]}]},

{name:"freeCodeCamp: JavaScript Algorithms and Data Structures",
about:"freeCodeCamp's JavaScript certification: language basics, data structures, algorithms, OOP and functional programming, assessed with build projects.",
url:"https://www.freecodecamp.org/learn",
sections:[
{title:"Basic JavaScript and ES6",items:[
{obj:"Variables, strings, numbers, arrays, objects, functions",lessons:["Variables: let and const","Text: strings","Numbers and math","Arrays","Objects","Functions"]},
{obj:"Conditionals and loops",lessons:["If, else if, else","Choosing with switch","While loops","For loops"]},
{obj:"ES6: let/const, arrow functions, destructuring, spread/rest, template literals, classes, modules, promises",lessons:["Arrow functions","Destructuring","Spread and rest","Template literals","Classes","Modules: import and export","Promises"]}]},
{title:"Regular expressions and debugging",items:[
{obj:"Regular expressions: matching, character classes, quantifiers, groups, lookaheads",lessons:["Regular expressions"]},
{obj:"Debugging: console, typeof, common errors",lessons:["Debugging","Types and converting them","Errors and try/catch"]}]},
{title:"Data structures and algorithm scripting",items:[
{obj:"Basic data structures: arrays and objects",lessons:["Changing arrays","Working with objects","Stacks, queues and linked lists","Map and Set"]},
{obj:"Basic and intermediate algorithm scripting",lessons:["Problem solving: from task to code","Searching and sorting algorithms","Recursion","Big-O: measuring efficiency"]}]},
{title:"Object-oriented and functional programming",items:[
{obj:"OOP: constructors, prototypes, inheritance, mixins, closures for privacy",lessons:["Prototypes","Classes","Inheritance: extends and super","Composition over inheritance","Closures","Private fields and encapsulation"]},
{obj:"Functional programming: pure functions, map/filter/reduce, currying, immutability",lessons:["Functional programming patterns","map, filter and reduce","Higher-order functions and callbacks","Copying and immutability"]}]},
{title:"Certification projects",items:[
{obj:"Palindrome checker, number converter, telephone validator, cash register, RPG/Pokémon search (DOM + fetch)",lessons:["Level project: text analyzer","Level project: grade book","Level project: inventory system","Level project: to-do app","Talking to servers: HTTP and fetch"]}]}]},

{name:"The Odin Project: Foundations, JavaScript and NodeJS paths",
about:"A free, project-based full-stack curriculum; the JavaScript path covers the language, the DOM, tooling and testing, and the NodeJS path covers servers and databases.",
url:"https://www.theodinproject.com/paths",
sections:[
{title:"Foundations",items:[
{obj:"JavaScript basics: variables, operators, data types, conditionals, functions, loops, arrays",lessons:["Variables: let and const","Numbers and math","If, else if, else","Functions","For loops","Arrays"]},
{obj:"DOM manipulation and events",lessons:["Selecting elements","Changing content and attributes","Events","Creating and removing elements"]},
{obj:"Git basics and the command line",lessons:["Git and GitHub","Building command-line tools"]},
{obj:"Problem solving, understanding errors, clean code",lessons:["Problem solving: from task to code","Debugging","Comments and readable code"]}]},
{title:"JavaScript path",items:[
{obj:"Organizing code: objects, constructors, factory functions, module pattern, classes, ES6 modules",lessons:["Objects","Prototypes","Classes","Modules: import and export","Design patterns"]},
{obj:"JavaScript in the real world: linting, dynamic UI, forms and validation",lessons:["Forms and validation","State and rendering","npm, packages and versions"]},
{obj:"Asynchronous JavaScript and APIs: promises, async/await, working with APIs",lessons:["Promises","async and await","Talking to servers: HTTP and fetch","Handling errors in async code"]},
{obj:"Webpack/bundlers and npm",lessons:["npm, packages and versions"]},
{obj:"A bit of computer science: recursion, data structures, algorithms, Big O",lessons:["Recursion","Big-O: measuring efficiency","Searching and sorting algorithms","Stacks, queues and linked lists"]},
{obj:"Testing JavaScript: TDD, Jest, mocking",lessons:["Testing your code","Testing with mocks and fakes"]}]},
{title:"NodeJS path",items:[
{obj:"Introduction to Express: routes, controllers, middleware, views",lessons:["HTTP servers from scratch","Middleware and Express","Designing REST APIs"]},
{obj:"Databases: SQL, PostgreSQL, ORMs",lessons:["Databases from JavaScript"]},
{obj:"Authentication: sessions, password hashing, security",lessons:["Authentication and security","Security deep dive"]},
{obj:"APIs, testing Express, deployment",lessons:["Designing REST APIs","Testing with mocks and fakes","Configuration and deployment","Level project: notes API with auth"]}]}]},

{name:"MDN Curriculum: core JavaScript and client-side scripting",
about:"Mozilla's recommended set of skills for front-end developers, covering JavaScript fundamentals, the DOM, accessibility, performance, security and tooling.",
url:"https://developer.mozilla.org/en-US/curriculum/",
sections:[
{title:"Core: JavaScript fundamentals",items:[
{obj:"Variables, math, text, arrays, conditionals, loops, functions, events, objects",lessons:["Variables: let and const","Numbers and math","Text: strings","Arrays","If, else if, else","For loops","Functions","Events","Objects"]},
{obj:"DOM scripting, network requests with fetch, working with JSON",lessons:["Selecting elements","Talking to servers: HTTP and fetch","JSON"]},
{obj:"Libraries, frameworks and the reasons behind them",lessons:["How front-end frameworks work","npm, packages and versions"]}]},
{title:"Core: accessibility, performance, security and privacy",items:[
{obj:"Accessible JavaScript: keyboard, focus management, ARIA live regions",lessons:["Accessibility in JavaScript"]},
{obj:"Performance: measuring, perceived performance, optimizing JavaScript",lessons:["Performance: debounce, throttle and reflow","Performance and profiling"]},
{obj:"Security: XSS, CSRF, CSP, HTTPS; privacy and storage",lessons:["Security in the browser: XSS","Security deep dive","Saving data in the browser"]}]},
{title:"Extensions and tooling",items:[
{obj:"Version control, package management, linters and formatters, testing",lessons:["Git and GitHub","npm, packages and versions","Testing your code","Types with JSDoc"]},
{obj:"Client-side frameworks, state and components; deployment",lessons:["How front-end frameworks work","State and rendering","Configuration and deployment"]},
{obj:"Canvas and graphics, web workers, WebAssembly",lessons:["Drawing with canvas","Workers and responsive pages","Binary data and WebAssembly"]}]}]},

{name:"University CS1/CS2 topics, taught in JavaScript",
about:"The core of a typical first- and second-semester computer science sequence (as in CS50 and similar courses), mapped to this course: programming fundamentals, abstraction, data structures, algorithms and a language implementation project.",
url:"https://cs50.harvard.edu/x/",
sections:[
{title:"CS1: programming fundamentals",items:[
{obj:"Expressions, types, conditionals, iteration",lessons:["Numbers and math","Types and converting them","If, else if, else","While loops","For loops"]},
{obj:"Functions, scope, recursion, abstraction",lessons:["Functions","Scope: where variables live","Recursion","Higher-order functions and callbacks"]},
{obj:"Strings, arrays, objects/records, file and console I/O",lessons:["String methods","Arrays","Objects","Getting input","Files and paths"]},
{obj:"Testing, debugging and exceptions",lessons:["Testing your code","Debugging","Errors and try/catch"]}]},
{title:"CS2: data structures, algorithms and design",items:[
{obj:"Abstract data types: stacks, queues, linked lists, hash maps, sets",lessons:["Stacks, queues and linked lists","Map and Set"]},
{obj:"Searching, sorting, complexity analysis",lessons:["Searching and sorting algorithms","Big-O: measuring efficiency","Sorting","Performance and profiling"]},
{obj:"Object-oriented design, interfaces, inheritance vs composition, design patterns",lessons:["Classes","Inheritance: extends and super","Composition over inheritance","Design patterns","State machines and architecture"]},
{obj:"Memory management and binary representation",lessons:["Memory and garbage collection","Binary data and WebAssembly","Numbers and Math in depth"]}]},
{title:"Beyond CS2",items:[
{obj:"Concurrency and asynchronous programming",lessons:["The event loop","Promises","Concurrency control","Workers and responsive pages"]},
{obj:"Languages and compilers: tokenizing, parsing, interpreting",lessons:["Inside the engine","Final project: build an interpreter"]},
{obj:"Networks, web servers, databases and security",lessons:["HTTP servers from scratch","Databases from JavaScript","Authentication and security"]}]}]}
);
