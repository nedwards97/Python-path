CURRICULA.push(
{name:"The TypeScript Handbook (official documentation)",
about:"Microsoft's own guide to the language, the reference every other course builds on. Every Handbook chapter maps to lessons here, each with exercises checked by the real compiler.",
url:"https://www.typescriptlang.org/docs/handbook/intro.html",
sections:[
{title:"The basics and everyday types",items:[
{obj:"The Basics: static checking, tsc, strictness, erased types",lessons:["What TypeScript is","Reading type errors","any, unknown and strict mode","Type erasure: compile time versus run time"]},
{obj:"Everyday Types: primitives, arrays, any, annotations, functions, objects, unions, aliases, interfaces, assertions, literals, null",lessons:["Basic types and annotations","Arrays and tuples","Object types","Typed functions","Union types","Type aliases","Interfaces","Type assertions and when not to use them","Literal types","null, undefined and strict null checks","Type inference"]},
{obj:"Narrowing: typeof, truthiness, equality, in, instanceof, control flow, predicates, discriminated unions, never, exhaustiveness",lessons:["Narrowing","Type predicates: custom type guards","Assertion functions","Discriminated unions","Exhaustiveness checking with never"]}]},
{title:"Functions and objects",items:[
{obj:"More on Functions: function types, call signatures, generics, constraints, optional parameters, overloads, void, rest, destructuring",lessons:["Function types and callbacks","Generic functions","Generic constraints","Optional, default and rest parameters","Function overloads","Options objects and destructured parameters"]},
{obj:"Object Types: optional and readonly properties, index signatures, extending, intersections, generic object types, tuples, readonly arrays",lessons:["Object types","Index signatures and Record","Intersection types","Generic types","Readonly inputs and immutability","Arrays and tuples"]}]},
{title:"Type manipulation",items:[
{obj:"Generics",lessons:["Generic functions","Generic constraints","Generic types","Generic classes"]},
{obj:"keyof, typeof and indexed access types",lessons:["keyof and typeof","Indexed access types","Type-safe property access with keyof"]},
{obj:"Conditional types (infer, distributive)",lessons:["Conditional types","infer: extracting types","Distributive conditional types"]},
{obj:"Mapped types and key remapping",lessons:["Mapped types","Key remapping and filtering"]},
{obj:"Template literal types",lessons:["Template literal types","Level project: type-safe route parameters"]}]},
{title:"Classes, modules and reference",items:[
{obj:"Classes: fields, readonly, constructors, getters/setters, implements, extends, override, visibility, statics, generic and abstract classes",lessons:["Typed classes","Access modifiers and true privacy","Parameter properties, getters, setters and statics","Inheritance, abstract classes and override","Implementing interfaces","Generic classes"]},
{obj:"Modules: ES module syntax, type-only imports, module resolution",lessons:["Modules and type-only imports","Declaration files and ambient types"]},
{obj:"Utility Types reference",lessons:["Utility types: Partial, Required, Readonly, Pick and Omit","Utility types for unions and functions"]},
{obj:"Enums, satisfies and TSConfig reference",lessons:["Enums versus literal unions","satisfies","Configuring the compiler: tsconfig.json"]}]}]},

{name:"Total TypeScript (Matt Pocock) essentials and workshops",
about:"The most popular modern TypeScript curriculum for working developers, known for its exercise-driven approach. Its free Essentials book and core workshops (type transformations, generics, advanced patterns) are covered here at the same depth for the essentials and into the advanced material.",
url:"https://www.totaltypescript.com/books/total-typescript-essentials",
sections:[
{title:"Total TypeScript Essentials",items:[
{obj:"IDE superpowers, annotations and inference, unions, literals and narrowing",lessons:["Basic types and annotations","Type inference","Reading type errors","Union types","Literal types","Narrowing"]},
{obj:"Objects, mutability, classes",lessons:["Object types","Readonly inputs and immutability","as const and deriving types from values","Typed classes","Access modifiers and true privacy"]},
{obj:"TypeScript-only features, deriving types, annotations and assertions",lessons:["Enums versus literal unions","Modern TypeScript: erasable syntax and the native compiler","keyof and typeof","Indexed access types","satisfies","Type assertions and when not to use them"]},
{obj:"Weird parts, modules, declaration files, configuring TypeScript",lessons:["Index signatures and Record","Modules and type-only imports","Declaration files and ambient types","Configuring the compiler: tsconfig.json"]},
{obj:"Designing your types and the utility folder",lessons:["Generic types","Discriminated unions","Branded types","Level project: a typed utility library"]}]},
{title:"Workshops",items:[
{obj:"Type Transformations: inference, unions and indexing, template literals, mapped types",lessons:["infer: extracting types","Distributive conditional types","Template literal types","Mapped types","Key remapping and filtering","Recursive types"]},
{obj:"Generics: generic functions, constraints, builders, overloads",lessons:["Generic functions","Generic constraints","Fluent builders that accumulate types","Function overloads","Variadic tuple types"]},
{obj:"Advanced patterns: branded types, globals, type predicates and assertion functions, classes",lessons:["Branded types","Type predicates: custom type guards","Assertion functions","Generic classes","A typed event emitter"]},
{obj:"React with TypeScript",lessons:["Typing UI components and props","Typed reducers and state"]}]}]},

{name:"Frontend Masters: TypeScript Fundamentals and Intermediate TypeScript (Mike North)",
about:"A widely used professional video curriculum (Mike North, LinkedIn staff engineer). Its fundamentals and intermediate courses cover the full type system plus project setup and migration.",
url:"https://frontendmasters.com/courses/typescript-v4/",
sections:[
{title:"TypeScript Fundamentals",items:[
{obj:"Hello TypeScript, variables and values, objects, arrays and tuples",lessons:["What TypeScript is","Type inference","Object types","Arrays and tuples"]},
{obj:"Structural vs nominal types, union and intersection types",lessons:["Object types","Union types","Intersection types","Branded types"]},
{obj:"Interfaces and type aliases, JSON types, functions, classes",lessons:["Type aliases","Interfaces","Recursive types","Typed functions","Typed classes"]},
{obj:"Top and bottom types, type guards, nullish values, generics",lessons:["any, unknown and strict mode","Exhaustiveness checking with never","Type predicates: custom type guards","null, undefined and strict null checks","Generic functions","Generic constraints"]}]},
{title:"Intermediate TypeScript",items:[
{obj:"Declaration merging, modules and CJS interop",lessons:["Interfaces","Modules and type-only imports","Declaration files and ambient types"]},
{obj:"Generic scopes and constraints, conditional types, infer, mapped types, type queries",lessons:["Generic constraints","Conditional types","infer: extracting types","Mapped types","keyof and typeof","Indexed access types"]},
{obj:"Template literal types and key remapping",lessons:["Template literal types","Key remapping and filtering"]},
{obj:"Making TypeScript stricter and migrating JavaScript",lessons:["Configuring the compiler: tsconfig.json","Migrating JavaScript to TypeScript","Code review: type-safety smells"]}]}]},

{name:"Type Challenges (easy and medium)",
about:"The community's famous collection of type-level puzzles, often used in senior interviews. Level 5's type tests use the same Expect<Equal<...>> format; these are the challenge categories you'll be able to solve.",
url:"https://github.com/type-challenges/type-challenges",
sections:[
{title:"Challenges you can solve after this course",items:[
{obj:"Easy: Pick, Readonly, Tuple to Object, First of Array, Length of Tuple, Exclude, Awaited, If, Concat, Includes, Push, Parameters",lessons:["Mapped types","Indexed access types","Variadic tuple types","Distributive conditional types","infer: extracting types","Conditional types"]},
{obj:"Medium: Get Return Type, Omit, Readonly 2, Deep Readonly, Last of Array, Pop, Promise.all, Trim, Capitalize, Replace, Append Argument, Permutation, KebabCase, Diff, AnyOf, IsNever",lessons:["infer: extracting types","Recursive types","Template literal types","Key remapping and filtering","Utility types for unions and functions","Distributive conditional types"]}]}]},

{name:"Professional practice: testing, server, migration and tooling",
about:"What teams expect beyond the language itself: typed state management, validated data at every boundary, tests for logic and types, modern build tooling, and code review standards (sources: typescript-eslint, Vitest, Node.js TypeScript support, TypeScript 6/7 release notes).",
url:"https://typescript-eslint.io/",
sections:[
{title:"Production TypeScript",items:[
{obj:"State management with reducers and typed actions",lessons:["Typed reducers and state","Discriminated unions"]},
{obj:"Validating untrusted data: APIs, configuration, schemas",lessons:["Typing data from APIs","Schemas: one definition, type and validator","Server-side TypeScript: validating configuration","Level project: a validated API client"]},
{obj:"Async correctness and error handling",lessons:["Typing promises and async functions","Error handling with unknown","Result types: errors as values","Generators and iteration"]},
{obj:"Testing logic and types",lessons:["Testing values and types","Conditional types"]},
{obj:"Tooling, migration and code review",lessons:["Migrating JavaScript to TypeScript","Code review: type-safety smells","Modern TypeScript: erasable syntax and the native compiler","Configuring the compiler: tsconfig.json"]},
{obj:"Capstone systems",lessons:["Level project: an inventory system","Level project: a typed settings store","Final project: a point-of-sale checkout"]}]}]}
);
