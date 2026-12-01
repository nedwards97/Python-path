CURRICULA.push(
{name:"A Tour of Go (go.dev/tour)",
about:"The official interactive introduction. Every section of the Tour maps to lessons here; this course adds exercises checked against real Go output, projects, and professional topics the Tour leaves out.",
url:"https://go.dev/tour/",
sections:[
{title:"Basics",items:[
{obj:"Packages, variables and functions",lessons:["What Go is","Variables, zero values and :=","Numbers and conversions","Constants, iota and parsing text","Functions and multiple results","Packages and visibility"]},
{obj:"Flow control: for, if, switch and defer",lessons:["for: Go's only loop","if and switch","defer"]},
{obj:"More types: structs, slices and maps",lessons:["Structs","Pointers","Arrays and slices","Maps","First-class functions and closures"]}]},
{title:"Methods, interfaces, generics and concurrency",items:[
{obj:"Methods and interfaces",lessons:["Methods and receivers","Interfaces","Interface values, type assertions and type switches","The standard interfaces: error, Stringer, Reader, Writer"]},
{obj:"Generics",lessons:["Generic functions","Generic types"]},
{obj:"Concurrency",lessons:["Goroutines and WaitGroups","Channels","select and timeouts","Mutexes and atomics"]}]}]},

{name:"The Go Programming Language (Donovan and Kernighan)",
about:"The standard Go textbook. Its chapters map onto this course; this course also covers what arrived after the book (generics, errors.Is/As, context patterns, the Go 1.22 router, iterators, slog).",
url:"https://www.gopl.io/",
sections:[
{title:"Chapters",items:[
{obj:"1-3. Tutorial, program structure, basic data types",lessons:["What Go is","Variables, zero values and :=","Numbers and conversions","Strings, bytes and runes","Constants, iota and parsing text","Formatted printing with Printf"]},
{obj:"4. Composite types (arrays, slices, maps, structs, JSON, templates)",lessons:["Arrays and slices","Maps","Structs","JSON and struct tags","Regular expressions and text templates"]},
{obj:"5. Functions (multiple results, errors, closures, variadics, defer, panic)",lessons:["Functions and multiple results","First-class functions and closures","defer","Errors as values: wrapping, Is and As","panic and recover"]},
{obj:"6-7. Methods and interfaces",lessons:["Methods and receivers","Embedding and composition","Interfaces","Interface values, type assertions and type switches","The standard interfaces: error, Stringer, Reader, Writer","Custom error types and errors.As"]},
{obj:"8-9. Goroutines, channels and shared variables",lessons:["Goroutines and WaitGroups","Channels","select and timeouts","Mutexes and atomics","Worker pools and pipelines"]},
{obj:"10-11. Packages, the go tool and testing",lessons:["Packages and visibility","Modules, versions and project layout","Table-driven tests","Benchmarks and allocations"]}]}]},

{name:"University courses (MIT 6.5840 Distributed Systems, Stanford and CMU systems courses)",
about:"MIT 6.5840 (formerly 6.824) teaches distributed systems in Go, and many systems and networking courses use it. Their Go prerequisites (concurrency, RPC-style services, testing) are all covered here.",
url:"https://pdos.csail.mit.edu/6.824/",
sections:[
{title:"Go for systems work",items:[
{obj:"Concurrency primitives and coordination",lessons:["Goroutines and WaitGroups","Channels","Mutexes and atomics","context: cancellation and deadlines","Worker pools and pipelines","Level project: a concurrent order-batch processor"]},
{obj:"Network services",lessons:["HTTP handlers","Routing with ServeMux","JSON APIs","HTTP clients and timeouts","Level project: an order-management API"]},
{obj:"Data and I/O",lessons:["Files and the os package","JSON and struct tags","The time package"]}]}]},

{name:"Professional practice (Effective Go, Go Code Review Comments, industry tooling)",
about:"What Go teams expect beyond the language: modules, tests, benchmarks, testable design, production servers and the idioms reviewers enforce.",
url:"https://go.dev/doc/effective_go",
sections:[
{title:"Engineering",items:[
{obj:"Design and idioms",lessons:["Constructors and useful zero values","Designing for testability","Iterators: range over functions","Tooling and idioms reviewers expect","The slices and sort packages"]},
{obj:"Production services",lessons:["Middleware","Production concerns: timeouts, shutdown and slog"]},
{obj:"Projects",lessons:["Level project: a shift-pay calculator","Level project: an inventory tracker","Level project: a loyalty-points account","Level project: a payment processor","Level project: a JSON sales report","Level project: a concurrent order-batch processor","Level project: an order-management API","Capstone: a point-of-sale engine"]}]}]}
);
