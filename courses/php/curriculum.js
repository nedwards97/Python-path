CURRICULA.push(
{name:"The PHP Manual (php.net)",
about:"The official language reference. Its Language Reference and Function Reference map closely to this course; this course adds checked exercises, projects that match the Go, Rust and C++ courses to the cent, and modern PHP 8.3 style throughout.",
url:"https://www.php.net/manual/en/langref.php",
sections:[
{title:"Language Reference",items:[
{obj:"Basic syntax, types, variables, constants",lessons:["What PHP is","Variables and types","Numbers, == and ===","Constants, functions and parsing input"]},
{obj:"Strings and string functions",lessons:["Strings","Formatted output","Searching and replacing text"]},
{obj:"Operators and control structures (if, match, loops)",lessons:["if, match and null handling","Loops","Null safety and result values"]},
{obj:"Arrays and array functions",lessons:["Lists","Associative arrays","Sorting","The array_ toolkit","Recursion and nested data"]},
{obj:"Functions, closures, arrow functions, first-class callables",lessons:["Functions","Closures and callables","Values, references and scope","Reusable grouping with callables"]},
{obj:"Classes and objects, enumerations, traits, interfaces",lessons:["Classes and objects","Encapsulation and invariants","Inheritance and abstract classes","Interfaces and polymorphism","Traits","Enums","Value objects and immutability"]},
{obj:"Exceptions, errors and the type system",lessons:["Throwing and catching","The exception hierarchy","Custom exceptions","Warnings, notices and ErrorException","The type system in depth"]},
{obj:"Namespaces, generators, attributes, references",lessons:["Namespaces, Composer and autoloading","Generators","Attributes and reflection"]}]},
{title:"Function and extension reference",items:[
{obj:"PCRE, Date/Time, JSON, filesystem",lessons:["Regular expressions","Find all, replace and split","Dates and times","JSON","Reading and writing files","CSV files"]},
{obj:"PDO and SQLite",lessons:["Databases with PDO","SQL injection, transactions and aggregates"]},
{obj:"Filter, password hashing, random, hash",lessons:["Forms and validation","Passwords, tokens and sessions"]}]}]},

{name:"PHP: The Right Way",
about:"The community's guide to modern PHP best practices. This course follows its recommendations: strict types, Composer and PSR-4, PDO with prepared statements, escaping output, password_hash, testing and dependency injection.",
url:"https://phptherightway.com/",
sections:[
{title:"Best practices",items:[
{obj:"Code style guide and language highlights",lessons:["Coding standards and PSR interfaces","Namespaces, Composer and autoloading","The type system in depth"]},
{obj:"Dependency management and dependency injection",lessons:["Namespaces, Composer and autoloading","Dependency injection and test doubles"]},
{obj:"Coding practices: dates, UTF-8, design patterns",lessons:["Dates and times","Strings","Interfaces and polymorphism","Value objects and immutability"]},
{obj:"Databases",lessons:["Databases with PDO","SQL injection, transactions and aggregates","Level project: a CSV-to-SQLite sales report"]},
{obj:"Templating and security",lessons:["Escaping output and templates","Passwords, tokens and sessions","Forms and validation"]},
{obj:"Errors and exceptions",lessons:["The exception hierarchy","Warnings, notices and ErrorException"]},
{obj:"Testing",lessons:["Automated tests","Dependency injection and test doubles"]}]}]},

{name:"University web development and backend courses (e.g. Harvard CS50 Web, typical CS web-programming units)",
about:"University web courses teach the HTTP request cycle, forms, sessions, databases, security and APIs, usually with a framework. This course covers the same ground framework-free, so you understand what Laravel or Symfony do for you.",
url:"https://cs50.harvard.edu/web/",
sections:[
{title:"Web programming",items:[
{obj:"HTTP, requests and responses",lessons:["How PHP handles a request","Requests, responses and routing"]},
{obj:"Forms, validation and user input",lessons:["Forms and validation","Escaping output and templates"]},
{obj:"Users, sessions and security (OWASP basics: XSS, CSRF, SQL injection)",lessons:["Passwords, tokens and sessions","Escaping output and templates","SQL injection, transactions and aggregates"]},
{obj:"SQL, models and data",lessons:["Databases with PDO","SQL injection, transactions and aggregates","JSON"]},
{obj:"APIs and middleware",lessons:["Middleware and JSON APIs","Level project: an order-management API"]},
{obj:"Testing and CI",lessons:["Automated tests","Static analysis and generics in docblocks"]}]}]},

{name:"Professional practice (PHP-FIG PSRs, Laravel and Symfony conventions, industry tooling)",
about:"What PHP teams expect: PSR standards, Composer, PHPUnit, PHPStan in CI, dependency injection, immutable value objects, attributes, and framework-ready architecture.",
url:"https://www.php-fig.org/psr/",
sections:[
{title:"Engineering",items:[
{obj:"Standards and tooling",lessons:["Coding standards and PSR interfaces","Namespaces, Composer and autoloading","Static analysis and generics in docblocks","Attributes and reflection"]},
{obj:"Architecture",lessons:["Dependency injection and test doubles","Value objects and immutability","Middleware and JSON APIs"]},
{obj:"Projects",lessons:["Level project: a shift-pay calculator","Level project: an inventory tracker","Level project: a sales-analytics pipeline","Level project: a loyalty-points account","Level project: a payment processor","Level project: a CSV-to-SQLite sales report","Level project: an order-management API","Capstone: a point-of-sale engine"]}]}]}
);
