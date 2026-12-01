CURRICULA.push(
{name:"The Odin Project: Ruby path",
about:"A popular free, project-based curriculum used by many self-taught Rails developers. Its Basic Ruby, Ruby OOP and Intermediate Ruby sections map onto Levels 0 to 5 here; this course adds checked exercises, web fundamentals without a framework, and professional tooling, while Odin goes further into Rails itself.",
url:"https://www.theodinproject.com/paths/full-stack-ruby-on-rails/courses/ruby",
sections:[
{title:"Basic Ruby",items:[
{obj:"Data types, variables, input and output",lessons:["What Ruby is","Variables, types and nil","Numbers","Strings","Formatted output"]},
{obj:"Conditional logic and loops",lessons:["Conditions","Loops and iterators"]},
{obj:"Arrays, hashes and methods",lessons:["Arrays","Hashes","Methods"]},
{obj:"Basic enumerable methods and predicates",lessons:["Enumerable","Sorting","Reusable grouping with blocks"]},
{obj:"Debugging",lessons:["Style, linting and debugging"]}]},
{title:"Object-oriented programming",items:[
{obj:"OOP basics and classes",lessons:["Classes and objects","Encapsulation and invariants","Inheritance"]},
{obj:"Modules and mixins",lessons:["Modules and mixins","Duck typing"]}]},
{title:"Intermediate Ruby",items:[
{obj:"Files and serialization",lessons:["Reading and writing files","CSV","JSON","YAML configuration"]},
{obj:"Recursion",lessons:["Recursion and nested data"]},
{obj:"Testing with RSpec (here: Minitest)",lessons:["Testing with Minitest"]},
{obj:"Projects",lessons:["Level project: a shift-pay calculator","Level project: an inventory tracker","Level project: a sales-analytics pipeline","Level project: a CSV sales report"]}]}]},

{name:"Official Ruby documentation and \"Programming Ruby 3.3\" (the Pickaxe)",
about:"The language reference at docs.ruby-lang.org and the standard book on Ruby. This course follows their core chapters in order; the Pickaxe also covers the C API, RDoc and Ractors, which are beyond an introduction.",
url:"https://docs.ruby-lang.org/en/3.3/",
sections:[
{title:"Language core",items:[
{obj:"Literals, strings, numbers and nil",lessons:["Variables, types and nil","Numbers","Strings","Transforming strings"]},
{obj:"Control expressions",lessons:["Conditions","Loops and iterators","Parsing input safely"]},
{obj:"Methods, blocks, procs and lambdas",lessons:["Methods","Blocks, procs and lambdas"]},
{obj:"Regular expressions",lessons:["Regular expressions","Splitting and replacing with patterns"]},
{obj:"Exceptions",lessons:["Raising and rescuing","The exception hierarchy","Custom exceptions","Retry, cleanup and resources"]},
{obj:"Pattern matching",lessons:["Conversions and type checks","Routing requests"]},
{obj:"Classes, modules and Data",lessons:["Classes and objects","Modules and mixins","Struct and Data","Equality and comparison"]},
{obj:"Object references and freezing",lessons:["Objects, references and freezing"]}]},
{title:"Standard library",items:[
{obj:"File, Dir, Tempfile",lessons:["Reading and writing files","Persisting data safely"]},
{obj:"Time and Date",lessons:["Dates and times"]},
{obj:"csv, json, psych (YAML), erb",lessons:["CSV","JSON","YAML configuration","Templates, escaping and secrets"]},
{obj:"Enumerator and Enumerator::Lazy",lessons:["Enumerators and lazy streams"]},
{obj:"Thread, Queue and Mutex",lessons:["Concurrency: threads, queues and mutexes"]}]},
{title:"Advanced",items:[
{obj:"Metaprogramming and reflection",lessons:["Metaprogramming: send and define_method","Building DSLs with blocks"]},
{obj:"RubyGems and Bundler",lessons:["Gems and Bundler"]}]}]},

{name:"Launch School Ruby track (RB100–RB130)",
about:"A mastery-based paid curriculum known for its rigour on fundamentals. Its emphasis on variable scope, mutation, object passing and blocks matches Levels 0, 1, 3 and 4 here; Launch School drills those deeper with assessments, while this course reaches files, web services and tooling sooner.",
url:"https://launchschool.com/",
sections:[
{title:"RB100–RB101 Programming foundations",items:[
{obj:"Variables, scope, mutation and object passing",lessons:["Variables, types and nil","Objects, references and freezing","Methods"]},
{obj:"Collections and their methods",lessons:["Arrays","Hashes","Enumerable","Sorting"]},
{obj:"Input validation",lessons:["Parsing input safely","nil safety and result objects"]}]},
{title:"RB120 Object-oriented programming",items:[
{obj:"Classes, inheritance, modules and polymorphism",lessons:["Classes and objects","Inheritance","Modules and mixins","Duck typing"]},
{obj:"Encapsulation and collaborators",lessons:["Encapsulation and invariants","Level project: a loyalty-points account"]},
{obj:"Equivalence",lessons:["Equality and comparison"]}]},
{title:"RB130 Ruby and general programming",items:[
{obj:"Blocks, closures and yield",lessons:["Blocks, procs and lambdas","Reusable grouping with blocks","Building DSLs with blocks"]},
{obj:"Testing with Minitest",lessons:["Testing with Minitest"]},
{obj:"Packaging code and Bundler",lessons:["Gems and Bundler"]}]}]},

{name:"Professional Ruby and Rails practice",
about:"What working Ruby developers are expected to know beyond the language: Rack, the HTTP layer Rails sits on, JSON APIs, security habits, the test-and-lint workflow, and thread safety under Puma and Sidekiq. Rails itself (ActiveRecord, migrations, views) is the natural next course and isn't covered here.",
url:"https://guides.rubyonrails.org/",
sections:[
{title:"Web fundamentals",items:[
{obj:"Rack and the request/response cycle",lessons:["How Ruby web apps work: Rack","Reading requests: queries, headers and bodies"]},
{obj:"Routing and middleware",lessons:["Routing requests","Middleware"]},
{obj:"JSON APIs and error handling",lessons:["JSON APIs and status codes","Level project: an order-management API"]},
{obj:"Security: escaping, secrets and safe dispatch",lessons:["Templates, escaping and secrets","Metaprogramming: send and define_method"]}]},
{title:"Engineering practice",items:[
{obj:"Dependency management",lessons:["Gems and Bundler"]},
{obj:"Testing, linting and refactoring",lessons:["Testing with Minitest","Style, linting and debugging"]},
{obj:"Concurrency and thread safety",lessons:["Concurrency: threads, queues and mutexes","Persisting data safely"]},
{obj:"Domain modelling and a full system",lessons:["Struct and Data","Level project: a payment processor","Capstone: a point-of-sale engine"]}]}]}
);
