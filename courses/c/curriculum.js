CURRICULA.push(
{name:"Harvard CS50 (C weeks)",
about:"CS50's first half teaches programming in C, from printf to memory and data structures. Every C topic in CS50 maps to lessons here, usually with more depth on safety and tooling.",
url:"https://cs50.harvard.edu/x/",
sections:[
{title:"Weeks 1-2: C, arrays and strings",items:[
{obj:"Week 1: printf, types, conditionals, loops, operators, integer overflow and imprecision",lessons:["What C is","printf and format specifiers","Variables and types","Arithmetic, integer division and casting","Comparisons, logic and if/else","Loops: while, do-while and for"]},
{obj:"Week 2: compiling, debugging, arrays, strings, command-line arguments",lessons:["Arrays","Strings as character arrays","Pointers to pointers and argv","Debugging: assertions, debuggers and sanitizers","Header files and multi-file programs"]}]},
{title:"Weeks 3-5: algorithms, memory and data structures",items:[
{obj:"Week 3: searching, sorting, recursion, big-O",lessons:["Recursion","Binary search and bsearch","Sorting algorithms"]},
{obj:"Week 4: memory, pointers, malloc, valgrind, file I/O",lessons:["Addresses and pointers","Pointers as parameters","The stack and the heap","malloc and free in practice","Memory bugs and sanitizers","Reading and writing text files","Binary files and seeking"]},
{obj:"Week 5: structs, linked lists, trees, hash tables, tries, stacks and queues",lessons:["Structs","Pointers to structs","Linked lists","Stacks and queues","Hash tables","Binary search trees"]}]}]},

{name:"The C Programming Language (Kernighan and Ritchie, 2nd ed.)",
about:"K&R, the classic book by C's creators. Its eight chapters map onto this course; this course adds modern C17 practice (bounded strings, sanitizers, testing) that K&R predates.",
url:"https://en.wikipedia.org/wiki/The_C_Programming_Language",
sections:[
{title:"Chapters",items:[
{obj:"1. A tutorial introduction",lessons:["What C is","printf and format specifiers","Loops: while, do-while and for","Arrays","Writing functions"]},
{obj:"2. Types, operators and expressions",lessons:["Variables and types","Arithmetic, integer division and casting","Constants, #define and enums","Bitwise operators","How integers are represented"]},
{obj:"3. Control flow",lessons:["Comparisons, logic and if/else","switch","Loops: while, do-while and for"]},
{obj:"4. Functions and program structure",lessons:["Writing functions","Scope, lifetime and static","Recursion","Header files and multi-file programs","The preprocessor in depth"]},
{obj:"5. Pointers and arrays",lessons:["Addresses and pointers","Pointers as parameters","Pointer arithmetic and arrays","Strings, char pointers and safe copying","Pointers to pointers and argv","Function pointers"]},
{obj:"6. Structures",lessons:["Structs","Pointers to structs","typedef, unions, padding and alignment","Binary search trees","Hash tables"]},
{obj:"7. Input and output",lessons:["sscanf and formatted input","Reading and writing text files","Standard streams and exit codes"]},
{obj:"8. The UNIX system interface",lessons:["Processes and system calls","Binary files and seeking"]}]}]},

{name:"MIT 6.087 Practical Programming in C / CMU 15-213 foundations",
about:"University systems courses (MIT's practical C course, and the C and data-representation foundations of CMU's Computer Systems: A Programmer's Perspective) cover how C maps to the machine. These are the matching lessons.",
url:"https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/",
sections:[
{title:"Systems foundations",items:[
{obj:"Bits, bytes and integers: representation, two's complement, overflow, endianness",lessons:["Bitwise operators","Bit flags and packed data","How integers are represented","Undefined behaviour"]},
{obj:"Memory: stack, heap, dynamic allocation, memory errors",lessons:["The stack and the heap","malloc and free in practice","calloc, realloc and growable arrays","Memory bugs and sanitizers"]},
{obj:"Data structures and generic programming in C",lessons:["Linked lists","Hash tables","Binary search trees","Generic containers with void pointers","Function pointers"]},
{obj:"The memory hierarchy and performance",lessons:["Performance and the memory hierarchy","2D arrays","typedef, unions, padding and alignment"]},
{obj:"Processes, system calls and concurrency",lessons:["Processes and system calls","Threads and mutexes"]},
{obj:"Tools: preprocessor, make, debuggers",lessons:["The preprocessor in depth","Building with make","Debugging: assertions, debuggers and sanitizers"]}]}]},

{name:"Professional practice (secure, maintainable C)",
about:"What teams writing C for embedded systems, operating systems and infrastructure expect, drawing on the CERT C Coding Standard and common industry practice.",
url:"https://wiki.sei.cmu.edu/confluence/display/c/SEI+CERT+C+Coding+Standard",
sections:[
{title:"Working like a professional",items:[
{obj:"Safe string and input handling (bounded copies, validation)",lessons:["Strings, char pointers and safe copying","Converting text to numbers safely","Tokenising strings","Secure coding in C"]},
{obj:"Memory safety discipline and tooling",lessons:["Memory bugs and sanitizers","malloc and free in practice","Undefined behaviour"]},
{obj:"API design: opaque types, error codes, ownership",lessons:["Opaque types and module design","Designing error reporting","Error handling and cleanup","A growable array of structs"]},
{obj:"Testing and builds",lessons:["Unit testing C code","Building with make","Debugging: assertions, debuggers and sanitizers"]},
{obj:"Portfolio projects",lessons:["Level project: an inventory database","Level project: a CSV sales report","Level project: an order-tracking system","Capstone: a point-of-sale ledger"]}]}]}
);
