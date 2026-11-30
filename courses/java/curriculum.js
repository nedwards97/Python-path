CURRICULA.push(
{name:"AP Computer Science A (College Board)",
about:"The US high-school course equivalent to a first-semester college programming class, taught in Java. Every unit of the current Course and Exam Description maps to lessons here; this course goes well beyond it (generics, streams, concurrency).",
url:"https://apcentral.collegeboard.org/courses/ap-computer-science-a",
sections:[
{title:"Using objects and methods",items:[
{obj:"Primitive types, variables, expressions and casting",lessons:["Variables and primitive types","Arithmetic, integer division and casting"]},
{obj:"Using objects: String methods, wrapper classes, Math",lessons:["Strings and their methods","Wrapper classes and autoboxing","The Math class and random numbers","References, null and NullPointerException"]},
{obj:"Writing and calling methods, parameters and return values",lessons:["Writing methods","Overloading and scope"]}]},
{title:"Selection and iteration",items:[
{obj:"Boolean expressions, if statements, compound conditions, De Morgan's laws",lessons:["Booleans and comparisons","if, else if and else","switch expressions"]},
{obj:"while and for loops, nested iteration, string algorithms",lessons:["while and do-while loops","for loops","Nested loops, break and continue","Characters and string algorithms"]}]},
{title:"Class creation",items:[
{obj:"Anatomy of a class, constructors, accessors and mutators, this, static",lessons:["Classes and objects","Constructors and this","Encapsulation and invariants","Static versus instance members","toString, equals and hashCode"]}]},
{title:"Data collections",items:[
{obj:"Arrays, traversals and standard algorithms",lessons:["Arrays","Classic array algorithms","The Arrays utility class"]},
{obj:"ArrayList and its algorithms",lessons:["Lists and ArrayList","Iterating safely"]},
{obj:"2D arrays",lessons:["2D arrays"]},
{obj:"Searching, sorting and recursion",lessons:["Recursion","Classic array algorithms","Algorithms and complexity","Sorting with Comparable and Comparator"]}]},
{title:"Inheritance (beyond the current CED, still examined in most college CS1 courses)",items:[
{obj:"Superclasses, subclasses, overriding, super, polymorphism, Object",lessons:["Inheritance and super","Polymorphism and dynamic dispatch","Abstract classes","Interfaces"]}]}]},

{name:"MOOC.fi Java Programming I & II (University of Helsinki)",
about:"One of the most respected free university Java courses, taken by hundreds of thousands of learners. Its two parts (14 weeks) map onto Levels 0 to 6 here.",
url:"https://java-programming.mooc.fi/",
sections:[
{title:"Java Programming I",items:[
{obj:"Getting started: printing, reading input, variables, calculation, conditionals",lessons:["What Java is","Printing and strings","Variables and primitive types","Reading input with Scanner","if, else if and else"]},
{obj:"Repetition and methods",lessons:["while and do-while loops","for loops","Writing methods","Level project: a number-guessing game engine"]},
{obj:"Lists, arrays and strings",lessons:["Lists and ArrayList","Arrays","Strings and their methods","StringBuilder"]},
{obj:"Introduction to object-oriented programming",lessons:["Classes and objects","Constructors and this","Encapsulation and invariants"]},
{obj:"Objects and references, equality, objects in lists",lessons:["References, null and NullPointerException","toString, equals and hashCode","Records","Enums"]},
{obj:"Separating the user interface from program logic, larger projects",lessons:["Level project: a text-statistics tool","Level project: a gym-membership system"]}]},
{title:"Java Programming II",items:[
{obj:"Hash maps and similarity of objects",lessons:["Maps and HashMap","Sets","Immutability, equality and collections"]},
{obj:"Class hierarchies, interfaces and polymorphism",lessons:["Inheritance and super","Polymorphism and dynamic dispatch","Abstract classes","Interfaces","Composition over inheritance"]},
{obj:"Generics, collections and the Comparable interface",lessons:["Generics","Sorting with Comparable and Comparator","Queues, deques and priority queues"]},
{obj:"Handling collections as streams, lambdas",lessons:["Lambdas and functional interfaces","Method references","Streams: filter, map and reduce","Collectors: grouping and summarising","Primitive streams and statistics","flatMap, sorting and slicing"]},
{obj:"Exceptions, files, and multidimensional data",lessons:["Exceptions: try, catch and finally","Checked exceptions, custom exceptions and try-with-resources","Files and I/O","2D arrays"]},
{obj:"Tests and larger applications",lessons:["Unit testing","Packages, modules and build tools","Capstone: a store-operations system"]}]}]},

{name:"Oracle Certified Professional: Java SE 21 Developer (1Z0-830)",
about:"Oracle's professional certification exam. This course covers every exam objective; to pass, also drill official-style practice questions, because the exam rewards knowledge of edge cases.",
url:"https://education.oracle.com/java-se-21-developer-professional/pexam_1Z0-830",
sections:[
{title:"Exam objectives",items:[
{obj:"Handling date, time, text, numeric and boolean values (primitives, wrappers, Math, String/StringBuilder, text blocks, java.time)",lessons:["Variables and primitive types","Arithmetic, integer division and casting","Wrapper classes and autoboxing","StringBuilder","Formatting text and text blocks","Dates and times with java.time"]},
{obj:"Controlling program flow (if/else, switch statements and expressions, loops, break/continue)",lessons:["if, else if and else","switch expressions","while and do-while loops","for loops","Nested loops, break and continue"]},
{obj:"Using object-oriented concepts (classes, records, initialization, scope, encapsulation, inheritance, sealed classes, interfaces, enums, polymorphism, pattern matching)",lessons:["Classes and objects","Constructors and this","Encapsulation and invariants","Static versus instance members","Records","Enums","Inheritance and super","Polymorphism and dynamic dispatch","Abstract classes","Interfaces","Sealed types and pattern matching"]},
{obj:"Handling exceptions (try/catch/finally, try-with-resources, multi-catch, custom exceptions)",lessons:["Exceptions: try, catch and finally","Checked exceptions, custom exceptions and try-with-resources"]},
{obj:"Working with arrays and collections (List, Set, Map, Deque, generics, sorting)",lessons:["Arrays","The Arrays utility class","Lists and ArrayList","Generics","Maps and HashMap","Sets","Queues, deques and priority queues","Sorting with Comparable and Comparator"]},
{obj:"Working with streams and lambda expressions (functional interfaces, Optional, collectors, primitive and parallel streams)",lessons:["Lambdas and functional interfaces","Method references","Optional","Streams: filter, map and reduce","Collectors: grouping and summarising","Primitive streams and statistics","flatMap, sorting and slicing","Laziness, side effects and parallel streams"]},
{obj:"Packaging and deploying Java code and using the module system",lessons:["Packages, modules and build tools"]},
{obj:"Managing concurrent code execution (threads, executors, virtual threads, concurrent collections, atomics)",lessons:["Concurrency: threads, executors and futures","Virtual threads"]},
{obj:"Using Java I/O API (NIO.2 Path and Files, reading and writing)",lessons:["Files and I/O"]}]}]},

{name:"University CS1 / CS2 in Java (Princeton COS 126 and 226 style)",
about:"Princeton's Sedgewick and Wayne courses, and similar CS1/CS2 sequences at many universities, teach programming then data structures and algorithms in Java. This course covers the programming core and the essential data-structure usage; full algorithm design (graphs, balanced trees) is the next step.",
url:"https://introcs.cs.princeton.edu/java/home/",
sections:[
{title:"CS1: programming",items:[
{obj:"Elements of programming: types, conditionals, loops, arrays, input and output",lessons:["Variables and primitive types","if, else if and else","for loops","Arrays","2D arrays","Reading input with Scanner"]},
{obj:"Functions, libraries and recursion",lessons:["Writing methods","Overloading and scope","Recursion","The Math class and random numbers"]},
{obj:"Object-oriented programming: data types, designing data types",lessons:["Classes and objects","Encapsulation and invariants","Records","Immutability, equality and collections","Interfaces"]}]},
{title:"CS2: data structures and algorithms",items:[
{obj:"Analysis of algorithms, big-O, binary search",lessons:["Algorithms and complexity","Classic array algorithms"]},
{obj:"Stacks, queues, priority queues, bags",lessons:["Queues, deques and priority queues","Generics","Iterating safely"]},
{obj:"Sorting and symbol tables (hash tables, ordered maps), sets",lessons:["Sorting with Comparable and Comparator","Maps and HashMap","Sets"]},
{obj:"Dynamic programming and memoization",lessons:["Algorithms and complexity","Recursion"]}]}]},

{name:"Professional practice (what employers expect)",
about:"Skills that job postings for junior Java and Android developers ask for beyond the language itself.",
url:"https://roadmap.sh/java",
sections:[
{title:"Working like a professional",items:[
{obj:"Build tools, packages and dependencies (Maven, Gradle)",lessons:["Packages, modules and build tools"]},
{obj:"Automated testing (JUnit 5, test design, TDD)",lessons:["Unit testing"]},
{obj:"Modern Java (records, sealed types, pattern matching, virtual threads)",lessons:["Records","Sealed types and pattern matching","Virtual threads"]},
{obj:"Design principles (composition, immutability, programming to interfaces)",lessons:["Composition over inheritance","Immutability, equality and collections","Interfaces"]},
{obj:"Concurrency and performance fundamentals",lessons:["Concurrency: threads, executors and futures","Laziness, side effects and parallel streams","Algorithms and complexity"]},
{obj:"Portfolio projects",lessons:["Level project: a payment-processing register","Level project: a delivery dispatch board","Level project: a sales-analytics report","Capstone: a store-operations system"]}]}]}
);
