/* generated from course-src/cpp/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional C++",
"blurb": "How C++ is written in industry: headers and the build model, CMake and dependencies, unit testing, API design (strong types, [[nodiscard]], pimpl), undefined behaviour and sanitizers, error-handling strategy, modern design patterns and the C++ Core Guidelines, ending with a capstone point-of-sale engine.",
"lessons": [
{
"t": "Headers, translation units and the build",
"m": 14,
"b": "<p>A real C++ project is many files. Each <code>.cpp</code> file plus everything it <code>#include</code>s is a <strong>translation unit</strong>, compiled separately to an object file; the <strong>linker</strong> then joins them.</p>\n<pre><code>// money.h            (declarations: what exists)\n#pragma once\n#include &lt;string&gt;\nnamespace pos {\n    std::string format_cents(long cents);\n    inline constexpr long kTaxBasisPoints = 725;   // inline: one definition shared by all TUs\n}\n\n// money.cpp          (definitions: how it works)\n#include \"money.h\"\nstd::string pos::format_cents(long cents) { ... }\n\n// main.cpp\n#include \"money.h\"\nint main() { std::cout &lt;&lt; pos::format_cents(1299); }</code></pre>\n<ul><li><strong>Include guards</strong> (<code>#pragma once</code> or <code>#ifndef MONEY_H</code> … <code>#endif</code>) stop a header being pasted twice into one TU.</li><li>The <strong>One Definition Rule</strong> (ODR): a non-inline function or variable may be defined once in the whole program. Headers hold declarations, templates, <code>inline</code> functions and <code>constexpr</code> values.</li><li>\"undefined reference\" is a linker error (declared but never defined, or the .cpp wasn't compiled in); \"was not declared\" is a compiler error (missing include).</li><li>Anonymous namespaces (or <code>static</code>) make helpers private to one .cpp file.</li><li>C++20 <strong>modules</strong> (<code>export module pos;</code> / <code>import pos;</code>) replace textual inclusion with compiled interfaces; toolchain support is still maturing.</li></ul>\n<p>In this browser lesson everything stays in one file, organised the way it would be split: the namespace is the \"header\" part.</p>",
"ex": "#include <iostream>\n#include <string>\n#include <format>\n\n// ---- money.h ----\nnamespace pos {\n    std::string format_cents(long cents);\n    inline constexpr long kTaxBasisPoints = 725;\n    long with_tax(long cents);\n}\n\n// ---- money.cpp ----\nnamespace {\n    long round_div(long num, long den) { return (num + den / 2) / den; }   // private helper\n}\n\nstd::string pos::format_cents(long cents) {\n    return std::format(\"${}.{:02}\", cents / 100, cents % 100);\n}\n\nlong pos::with_tax(long cents) {\n    return cents + round_div(cents * kTaxBasisPoints, 10000);\n}\n\n// ---- main.cpp ----\nint main() {\n    std::cout << pos::format_cents(pos::with_tax(1299)) << \"\\n\";\n    std::cout << \"tax rate \" << pos::kTaxBasisPoints / 100.0 << \"%\\n\";\n}",
"task": "<p>Organise a small \"library\" in one file the way you'd split it: a <code>namespace shift</code> with declarations first (<code>struct Punch { int in_min; int out_min; };</code>, <code>int minutes_worked(const std::vector&lt;Punch&gt;&amp;)</code>, <code>std::string as_hours(int minutes)</code>, and <code>inline constexpr int kOvertimeAfter = 480;</code>), then the definitions below using qualified names (<code>int shift::minutes_worked(...)</code>), with a private helper in an anonymous namespace (<code>pad2(int)</code> giving two digits). In <code>main</code>, for punches {540→720, 750→1050} print <code>worked 8:00</code> and <code>overtime 0:00</code>, then for {480→780, 810→1080} print <code>worked 9:30</code> and <code>overtime 1:30</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n\n}",
"ck": "assert(/namespace\\s+shift\\s*\\{/.test(code), \"Put the declarations in namespace shift.\");\nassert(/int\\s+shift::minutes_worked\\s*\\(/.test(code) && /std::string\\s+shift::as_hours\\s*\\(/.test(code), \"Define the functions with qualified names (shift::...).\");\nassert(/namespace\\s*\\{/.test(code), \"Put the helper in an anonymous namespace.\");\nassert(/inline\\s+constexpr\\s+int\\s+kOvertimeAfter\\s*=\\s*480/.test(code), \"Declare inline constexpr int kOvertimeAfter = 480.\");\nassert(out.trim() === \"worked 8:00\\novertime 0:00\\nworked 9:30\\novertime 1:30\", \"Check the four lines.\");",
"h": "std::string shift::as_hours(int m) { return std::to_string(m / 60) + \":\" + pad2(m % 60); }",
"s": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n\n// ---- shift.h ----\nnamespace shift {\n    struct Punch { int in_min; int out_min; };\n    int minutes_worked(const std::vector<Punch>& punches);\n    std::string as_hours(int minutes);\n    inline constexpr int kOvertimeAfter = 480;\n}\n\n// ---- shift.cpp ----\nnamespace {\n    std::string pad2(int n) { return (n < 10 ? \"0\" : \"\") + std::to_string(n); }\n}\n\nint shift::minutes_worked(const std::vector<Punch>& punches) {\n    int total = 0;\n    for (const auto& p : punches) total += p.out_min - p.in_min;\n    return total;\n}\n\nstd::string shift::as_hours(int minutes) {\n    return std::to_string(minutes / 60) + \":\" + pad2(minutes % 60);\n}\n\n// ---- main.cpp ----\nint main() {\n    for (const auto& day : {std::vector<shift::Punch>{{540, 720}, {750, 1050}},\n                            std::vector<shift::Punch>{{480, 780}, {810, 1080}}}) {\n        int m = shift::minutes_worked(day);\n        std::cout << \"worked \" << shift::as_hours(m) << \"\\n\";\n        std::cout << \"overtime \" << shift::as_hours(std::max(0, m - shift::kOvertimeAfter)) << \"\\n\";\n    }\n}",
"deeper": "<p>Compile times dominate large C++ codebases. Techniques: include only what you use, forward-declare classes in headers (<code>class Order;</code>) when only pointers or references are needed, use precompiled headers, and build in parallel (<code>cmake --build . -j</code>). Modules promise big improvements.</p>\n<p>Inside a header, never write <code>using namespace std;</code>: it leaks into every file that includes the header and can cause name clashes far away.</p>",
"terms": [
[
"translation unit",
"A .cpp file plus all its included headers, compiled separately."
],
[
"linker",
"The tool that combines object files and resolves references between them."
],
[
"One Definition Rule",
"Each non-inline entity has exactly one definition in the program."
],
[
"include guard",
"#pragma once or #ifndef, preventing double inclusion."
],
[
"anonymous namespace",
"Gives names internal linkage (private to one .cpp)."
]
],
"mistakes": [
"Defining non-inline functions in headers (multiple definition errors).",
"using namespace in headers.",
"Confusing compiler and linker errors."
],
"recap": [
"Declarations in .h, definitions in .cpp.",
"#pragma once.",
"inline for header definitions.",
"Anonymous namespaces for private helpers."
],
"qs": [
{
"q": "What kind of error is \"undefined reference to pos::format_cents\"?",
"w": "Check the .cpp is built and linked.",
"o": [
"A linker error: declared but no definition was linked",
"A compiler error: missing include",
"A runtime error"
],
"a": 0
},
{
"q": "What does #pragma once prevent?",
"w": "Each TU still includes it once.",
"o": [
"The same header being included twice in one translation unit",
"The header being used by two .cpp files",
"Linker errors"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Qualified definition plus a private helper.",
"p": 1,
"c": "#include <iostream>\nnamespace {\n    int helper() { return 7; }\n}\nnamespace calc { int run(); }\nint calc::run() { return helper() * 6; }\nint main() { std::cout << calc::run() << \"\\n\"; }",
"a": "42"
},
{
"q": "Which keyword lets a function be defined in a header included by many .cpp files?",
"w": "Allowed multiple identical definitions.",
"a": "inline"
},
{
"q": "What's the C++20 alternative to #include for packaging interfaces?",
"w": "Compiled interfaces.",
"o": [
"Modules (export module / import)",
"Concepts",
"Coroutines"
],
"a": 0
},
{
"q": "Why avoid using namespace std; in headers?",
"w": "Keep it local, if at all.",
"o": [
"It leaks into every file including the header and can cause clashes",
"It's a compile error in headers",
"It slows the program down"
],
"a": 0
}
],
"exOut": "$13.93\ntax rate 7.25%"
},
{
"t": "CMake, builds and dependencies",
"m": 12,
"b": "<p>Real projects are built with <strong>CMake</strong>, the de facto standard build generator. A minimal <code>CMakeLists.txt</code>:</p>\n<pre><code>cmake_minimum_required(VERSION 3.24)\nproject(pos VERSION 1.2.0 LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD 20)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\n\nadd_library(poscore src/money.cpp src/inventory.cpp)\ntarget_include_directories(poscore PUBLIC include)\ntarget_compile_options(poscore PRIVATE -Wall -Wextra -Wpedantic)\ntarget_compile_definitions(poscore PUBLIC POS_VERSION=\"${PROJECT_VERSION}\")\n\nadd_executable(pos src/main.cpp)\ntarget_link_libraries(pos PRIVATE poscore)\n\ninclude(FetchContent)            # pull a dependency\nFetchContent_Declare(Catch2 GIT_REPOSITORY https://github.com/catchorg/Catch2 GIT_TAG v3.5.2)\nFetchContent_MakeAvailable(Catch2)</code></pre>\n<pre><code>cmake -S . -B build -DCMAKE_BUILD_TYPE=Release\ncmake --build build -j\nctest --test-dir build</code></pre>\n<ul><li>Think in <strong>targets</strong> (libraries, executables) with properties; <code>PUBLIC</code>/<code>PRIVATE</code> say whether users of a target inherit a setting.</li><li>Build types: Debug (<code>-O0 -g</code>), Release (<code>-O3 -DNDEBUG</code>), RelWithDebInfo.</li><li>Package managers: vcpkg and Conan; on macOS, Homebrew for tools.</li><li>Compile-time configuration reaches code through macros like <code>NDEBUG</code> (disables <code>assert</code>) or your own definitions.</li></ul>",
"ex": "#include <iostream>\n#include <cassert>\n\n#ifndef POS_VERSION\n#define POS_VERSION \"dev\"\n#endif\n\nconstexpr bool kDebugBuild =\n#ifdef NDEBUG\n    false;\n#else\n    true;\n#endif\n\nint main() {\n    std::cout << \"pos \" << POS_VERSION << \"\\n\";\n    std::cout << \"debug build: \" << (kDebugBuild ? \"yes\" : \"no\") << \"\\n\";\n    std::cout << \"C++ standard: \" << __cplusplus << \"\\n\";\n    assert(2 + 2 == 4);\n}",
"task": "<p>Write a program that reports its build configuration the way a CMake-built tool would: define <code>APP_NAME</code> as <code>\"stockroom\"</code> and <code>APP_VERSION_MAJOR</code>/<code>MINOR</code>/<code>PATCH</code> as 2, 4, 1 using <code>#ifndef</code>/<code>#define</code> defaults (so CMake could override them), build a version string with <code>std::format</code>, and print <code>stockroom 2.4.1</code>, then <code>features: barcode=on export=off</code> where <code>FEATURE_BARCODE</code> defaults to 1 and <code>FEATURE_EXPORT</code> to 0, chosen with <code>#if</code>.</p>",
"st": "#include <iostream>\n#include <format>\n#include <string>\n\nint main() {\n\n}",
"ck": "assert(/#ifndef\\s+APP_NAME/.test(code) && /#ifndef\\s+APP_VERSION_MAJOR/.test(code), \"Give APP_NAME and the version macros #ifndef defaults.\");\nassert(/#if\\s+FEATURE_BARCODE/.test(code), \"Choose features with #if.\");\nassert(out.trim() === \"stockroom 2.4.1\\nfeatures: barcode=on export=off\", \"Check both lines.\");",
"h": "#ifndef FEATURE_EXPORT\n#define FEATURE_EXPORT 0\n#endif",
"s": "#include <iostream>\n#include <format>\n#include <string>\n\n#ifndef APP_NAME\n#define APP_NAME \"stockroom\"\n#endif\n#ifndef APP_VERSION_MAJOR\n#define APP_VERSION_MAJOR 2\n#endif\n#ifndef APP_VERSION_MINOR\n#define APP_VERSION_MINOR 4\n#endif\n#ifndef APP_VERSION_PATCH\n#define APP_VERSION_PATCH 1\n#endif\n#ifndef FEATURE_BARCODE\n#define FEATURE_BARCODE 1\n#endif\n#ifndef FEATURE_EXPORT\n#define FEATURE_EXPORT 0\n#endif\n\nint main() {\n    std::string version = std::format(\"{}.{}.{}\", APP_VERSION_MAJOR, APP_VERSION_MINOR, APP_VERSION_PATCH);\n    std::cout << APP_NAME << \" \" << version << \"\\n\";\n#if FEATURE_BARCODE\n    const char* barcode = \"on\";\n#else\n    const char* barcode = \"off\";\n#endif\n#if FEATURE_EXPORT\n    const char* exporting = \"on\";\n#else\n    const char* exporting = \"off\";\n#endif\n    std::cout << \"features: barcode=\" << barcode << \" export=\" << exporting << \"\\n\";\n}",
"deeper": "<p>With CMake you'd write <code>target_compile_definitions(stockroom PRIVATE FEATURE_EXPORT=1)</code> or pass <code>-DFEATURE_EXPORT=1</code> to the compiler, and the defaults would be overridden without touching the code.</p>\n<p>Prefer <code>constexpr</code> values and <code>if constexpr</code> over macros wherever possible; macros ignore scopes and types. Configuration flags from the build system are the main legitimate remaining use.</p>\n<p>Modern CMake (\"target-based\", since about 3.0) avoids global settings like <code>include_directories()</code> and <code>CMAKE_CXX_FLAGS</code>; tutorials using those are outdated.</p>",
"terms": [
[
"CMake",
"A cross-platform build-system generator."
],
[
"target",
"A library or executable with its own build properties."
],
[
"build type",
"Debug, Release etc.: sets of optimisation and debug flags."
],
[
"NDEBUG",
"The macro that disables assert in release builds."
],
[
"package manager",
"A tool fetching and building dependencies (vcpkg, Conan)."
]
],
"mistakes": [
"Global CMake flags instead of target properties.",
"Benchmarking Debug builds.",
"Feature switches as scattered magic numbers."
],
"recap": [
"add_library, add_executable, target_link_libraries.",
"cmake -S . -B build; cmake --build build.",
"Build types and NDEBUG.",
"FetchContent, vcpkg or Conan for dependencies."
],
"qs": [
{
"q": "What's printed?",
"w": "The default LEVEL is 3.",
"p": 1,
"c": "#include <iostream>\n#ifndef LEVEL\n#define LEVEL 3\n#endif\nint main() {\n#if LEVEL > 2\n    std::cout << \"high\\n\";\n#else\n    std::cout << \"low\\n\";\n#endif\n}",
"a": "high"
},
{
"q": "Which macro turns off assert?",
"w": "Defined in Release builds.",
"a": "NDEBUG"
},
{
"q": "Which CMake command links a library into an executable?",
"w": "Target-based.",
"o": [
"target_link_libraries",
"add_library",
"include_directories"
],
"a": 0
},
{
"q": "What does PUBLIC mean in target_include_directories(lib PUBLIC include)?",
"w": "PRIVATE would keep it to lib.",
"o": [
"Targets that link lib also get the include directory",
"The directory is world-readable",
"Only lib uses it"
],
"a": 0
},
{
"q": "Name a C++ package manager.",
"w": "Both integrate with CMake.",
"a": [
"vcpkg",
"Conan"
]
},
{
"q": "Which build type should you benchmark?",
"w": "Optimisations on.",
"o": [
"Release (or RelWithDebInfo)",
"Debug"
],
"a": 0
}
],
"exOut": "pos dev\ndebug build: yes\nC++ standard: 202002"
},
{
"t": "Unit testing",
"m": 14,
"b": "<p>Professional C++ is tested automatically. Frameworks like <strong>GoogleTest</strong> and <strong>Catch2</strong> provide test cases and assertions:</p>\n<pre><code>TEST_CASE(\"tax rounds half up\") {\n    REQUIRE(with_tax(1000) == 1073);\n    REQUIRE(with_tax(0) == 0);\n}\nTEST_CASE(\"refund beyond balance throws\") {\n    Account a{500};\n    REQUIRE_THROWS_AS(a.refund(900), std::invalid_argument);\n}</code></pre>\n<ul><li>Test units in isolation: pure functions are easiest; inject dependencies (clocks, files, networks) through interfaces so tests can supply fakes.</li><li>Cover normal cases, boundaries (0, exactly the limit, one past it), and error paths.</li><li>Each test should be independent and fast; run them on every build (<code>ctest</code>) and in CI.</li><li>Test-driven development: write a failing test, make it pass, refactor.</li></ul>\n<p>To see how frameworks work, this lesson builds a tiny one with a macro that records the expression text, file line and result.</p>",
"ex": "#include <iostream>\n#include <string>\n#include <vector>\n#include <functional>\n#include <stdexcept>\n\nstruct TestCase { std::string name; std::function<void()> body; };\nstd::vector<TestCase>& registry() { static std::vector<TestCase> r; return r; }\nint failures = 0;\n\n#define CHECK(expr) do { if (!(expr)) { ++failures; std::cout << \"  FAILED line \" << __LINE__ << \": \" #expr \"\\n\"; } } while (0)\n\nlong with_tax(long c) { return c + (c * 725 + 5000) / 10000; }\n\nint main() {\n    registry().push_back({\"tax basics\", [] {\n        CHECK(with_tax(1000) == 1073);\n        CHECK(with_tax(0) == 0);\n    }});\n    registry().push_back({\"rounding boundary\", [] {\n        CHECK(with_tax(69) == 74);\n        CHECK(with_tax(68) == 73);\n    }});\n    for (const auto& t : registry()) {\n        int before = failures;\n        t.body();\n        std::cout << (failures == before ? \"PASS \" : \"FAIL \") << t.name << \"\\n\";\n    }\n    std::cout << failures << \" failure(s)\\n\";\n}",
"task": "<p>Write a mini test runner with a <code>CHECK(expr)</code> macro (printing <code>  FAILED: </code> plus the expression text via <code>#expr</code>) and a <code>CHECK_THROWS(expr)</code> macro (fails if no exception). Test <code>int parse_qty(const std::string&amp;)</code>, which must return the number for \"1\" to \"99\" and throw <code>std::invalid_argument</code> otherwise (empty, non-digits, 0, 100+). Run three test cases named <code>valid</code>, <code>boundaries</code> and <code>rejects</code>, printing <code>PASS valid</code> etc., and finally <code>0 failure(s)</code>. Your parse_qty must actually pass the tests (use <code>std::all_of</code> with <code>::isdigit</code>, length ≤ 2, value ≥ 1).</p>",
"st": "#include <iostream>\n#include <string>\n#include <stdexcept>\n#include <algorithm>\n#include <cctype>\n\nint main() {\n\n}",
"ck": "assert(/#define\\s+CHECK\\s*\\(/.test(code) && /#define\\s+CHECK_THROWS\\s*\\(/.test(code), \"Define CHECK and CHECK_THROWS macros.\");\nassert(/#expr/.test(code), \"Print the expression text with #expr.\");\nassert(/int\\s+parse_qty\\s*\\(\\s*const\\s+std::string\\s*&/.test(code), \"Write int parse_qty(const std::string&).\");\nassert(out.trim() === \"PASS valid\\nPASS boundaries\\nPASS rejects\\n0 failure(s)\", \"All three tests should pass.\");",
"h": "#define CHECK_THROWS(expr) do { bool threw = false; try { (void)(expr); } catch (...) { threw = true; } if (!threw) { ++failures; std::cout << \"  FAILED (no throw): \" #expr \"\\n\"; } } while (0)",
"s": "#include <iostream>\n#include <string>\n#include <stdexcept>\n#include <algorithm>\n#include <cctype>\n\nint failures = 0;\n\n#define CHECK(expr) do { if (!(expr)) { ++failures; std::cout << \"  FAILED: \" #expr \"\\n\"; } } while (0)\n#define CHECK_THROWS(expr) do { bool threw = false; try { (void)(expr); } catch (...) { threw = true; } \\\n    if (!threw) { ++failures; std::cout << \"  FAILED (no throw): \" #expr \"\\n\"; } } while (0)\n\nint parse_qty(const std::string& s) {\n    if (s.empty() || s.size() > 2 || !std::all_of(s.begin(), s.end(), [](unsigned char c) { return std::isdigit(c); }))\n        throw std::invalid_argument(\"bad quantity: \" + s);\n    int n = std::stoi(s);\n    if (n < 1) throw std::invalid_argument(\"quantity must be at least 1\");\n    return n;\n}\n\nvoid run(const char* name, void (*body)()) {\n    int before = failures;\n    body();\n    std::cout << (failures == before ? \"PASS \" : \"FAIL \") << name << \"\\n\";\n}\n\nint main() {\n    run(\"valid\", [] {\n        CHECK(parse_qty(\"3\") == 3);\n        CHECK(parse_qty(\"42\") == 42);\n    });\n    run(\"boundaries\", [] {\n        CHECK(parse_qty(\"1\") == 1);\n        CHECK(parse_qty(\"99\") == 99);\n        CHECK_THROWS(parse_qty(\"0\"));\n        CHECK_THROWS(parse_qty(\"100\"));\n    });\n    run(\"rejects\", [] {\n        CHECK_THROWS(parse_qty(\"\"));\n        CHECK_THROWS(parse_qty(\"4a\"));\n        CHECK_THROWS(parse_qty(\"-5\"));\n    });\n    std::cout << failures << \" failure(s)\\n\";\n}",
"deeper": "<p>The <code>do { ... } while (0)</code> wrapper makes a multi-statement macro behave like one statement, so it works after an unbraced <code>if</code>. <code>#expr</code> is the preprocessor's stringify operator, which is how real frameworks show the failing expression.</p>\n<p>A captureless lambda converts to a plain function pointer, which is why <code>run</code> can take <code>void (*)()</code>.</p>\n<p>Beyond unit tests: property-based tests generate random inputs, fuzzers (libFuzzer) hunt for crashes, and sanitizer-enabled CI runs catch memory and threading bugs your assertions never check.</p>",
"terms": [
[
"unit test",
"An automated check of one small piece of code in isolation."
],
[
"assertion",
"A condition a test requires to hold."
],
[
"test fixture",
"Shared setup for a group of tests."
],
[
"fake",
"A simple stand-in for a real dependency in tests."
],
[
"TDD",
"Test-driven development: test first, then code."
]
],
"mistakes": [
"Testing only the happy path.",
"Tests that depend on each other or on time and network.",
"Never running tests under sanitizers."
],
"recap": [
"GoogleTest or Catch2 in real projects.",
"Boundaries and error paths.",
"Inject dependencies to test in isolation.",
"Run tests on every build."
],
"qs": [
{
"q": "What does #expr do inside a macro?",
"w": "Stringification.",
"o": [
"Turns the macro argument into a string literal",
"Evaluates the expression twice",
"Comments it out"
],
"a": 0
},
{
"q": "Why wrap multi-statement macros in do { ... } while (0)?",
"w": "Classic idiom.",
"o": [
"So the macro acts as a single statement, safe after an unbraced if",
"To loop once for performance",
"It's required by the preprocessor"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Text and value.",
"p": 1,
"c": "#include <iostream>\n#define SHOW(x) std::cout << #x << \" = \" << (x) << \"\\n\"\nint main() {\n    int a = 4;\n    SHOW(a * 3);\n}",
"a": "a * 3 = 12"
},
{
"q": "For a function accepting 1–99, which inputs are the boundary cases?",
"w": "Just inside and just outside.",
"o": [
"0, 1, 99 and 100",
"50 only",
"1 and 99 only"
],
"a": 0
},
{
"q": "Name a popular C++ unit-testing framework.",
"w": "All integrate with CTest.",
"a": [
"GoogleTest",
"Catch2",
"doctest"
]
},
{
"q": "How do you test code that reads the current time?",
"w": "Dependency injection.",
"o": [
"Inject a clock interface and supply a fake in tests",
"Run the test at a fixed time of day",
"You can't"
],
"a": 0
}
],
"exOut": "PASS tax basics\nPASS rounding boundary\n0 failure(s)"
},
{
"t": "API design",
"m": 14,
"b": "<p>Good C++ interfaces are hard to misuse. Techniques used across industry:</p>\n<ul><li><strong>Strong types</strong> instead of raw ints and doubles: <code>Cents</code>, <code>Sku</code>, <code>Meters</code>, so swapping arguments doesn't compile.</li><li><code>[[nodiscard]]</code> on functions whose result must be used (error codes, newly created resources).</li><li><code>explicit</code> constructors to prevent surprising conversions.</li><li><strong>Const-correctness</strong>: const methods, const references, so readers know what can change.</li><li>Return values, not out-parameters; <code>std::optional</code> for \"maybe\", exceptions or <code>std::expected</code> (C++23) for errors.</li><li><strong>Pimpl</strong> (\"pointer to implementation\"): keep private members in a hidden struct behind a <code>std::unique_ptr</code>, so changing them doesn't force every user to recompile and the ABI stays stable.</li></ul>\n<pre><code>class Register {\npublic:\n    explicit Register(std::string id);\n    ~Register();                                   // defined in .cpp where Impl is complete\n    [[nodiscard]] Cents total() const;\nprivate:\n    struct Impl;\n    std::unique_ptr&lt;Impl&gt; impl_;\n};</code></pre>",
"ex": "#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n#include <compare>\n\nstruct Cents {\n    long value;\n    explicit constexpr Cents(long v) : value(v) {}\n    friend constexpr Cents operator+(Cents a, Cents b) { return Cents{a.value + b.value}; }\n    friend constexpr Cents operator*(Cents a, int n) { return Cents{a.value * n}; }\n    auto operator<=>(const Cents&) const = default;\n};\n\nstruct Sku { std::string code; };\n\nclass Register {\npublic:\n    explicit Register(std::string id);\n    ~Register();\n    void scan(const Sku& sku, Cents price, int qty);\n    [[nodiscard]] Cents total() const;\n    [[nodiscard]] const std::string& id() const;\nprivate:\n    struct Impl;\n    std::unique_ptr<Impl> impl_;\n};\n\n// ---- register.cpp ----\nstruct Register::Impl {\n    std::string id;\n    std::vector<Cents> lines;\n};\nRegister::Register(std::string id) : impl_(std::make_unique<Impl>(Impl{std::move(id), {}})) {}\nRegister::~Register() = default;\nvoid Register::scan(const Sku&, Cents price, int qty) { impl_->lines.push_back(price * qty); }\nCents Register::total() const {\n    Cents t{0};\n    for (Cents c : impl_->lines) t = t + c;\n    return t;\n}\nconst std::string& Register::id() const { return impl_->id; }\n\nint main() {\n    Register r{\"lane-3\"};\n    r.scan(Sku{\"OATS\"}, Cents{349}, 2);\n    r.scan(Sku{\"TEA\"}, Cents{450}, 1);\n    std::cout << r.id() << \" total \" << r.total().value << \"\\n\";\n    // r.scan(Cents{349}, Sku{\"OATS\"}, 2);   error: arguments in the wrong order don't compile\n    // Cents c = 349;                         error: explicit constructor\n    std::cout << (Cents{500} > Cents{499}) << \"\\n\";\n}",
"task": "<p>Design a safer shipping API. Create strong types <code>Grams</code> and <code>Millimeters</code> (each wrapping an <code>int</code> with an <code>explicit constexpr</code> constructor and a <code>value()</code> accessor), and <code>[[nodiscard]] std::optional&lt;long&gt; quote_cents(Grams weight, Millimeters longest_side)</code>: empty if the weight exceeds 20000 g or the side exceeds 1200 mm; otherwise 599 + 1 cent per 10 g (integer division) + 250 if the side is over 600 mm. Make the class <code>Shipment</code> const-correct: <code>add(Grams)</code>, <code>[[nodiscard]] Grams total() const</code>. Print <code>quote 1599</code> for a shipment of 4500 g + 3000 g at 700 mm, <code>too big</code> for 25000 g at 300 mm, and <code>quote 649</code> for 500 g at 600 mm.</p>",
"st": "#include <iostream>\n#include <optional>\n#include <vector>\n\nint main() {\n\n}",
"ck": "assert(/struct\\s+Grams|class\\s+Grams/.test(code) && /struct\\s+Millimeters|class\\s+Millimeters/.test(code), \"Create Grams and Millimeters types.\");\nassert((code.match(/explicit\\s+constexpr/g) || []).length >= 2, \"Give both types explicit constexpr constructors.\");\nassert(/\\[\\[nodiscard\\]\\]\\s*std::optional\\s*<\\s*long\\s*>\\s+quote_cents\\s*\\(\\s*Grams/.test(code), \"Write [[nodiscard]] std::optional<long> quote_cents(Grams, Millimeters).\");\nassert(/Grams\\s+total\\s*\\(\\s*\\)\\s*const/.test(code), \"Make total() const.\");\nassert(out.trim() === \"quote 1599\\ntoo big\\nquote 649\", \"Check the three lines.\");",
"h": "[[nodiscard]] std::optional<long> quote_cents(Grams w, Millimeters side) { if (w.value() > 20000 || side.value() > 1200) return std::nullopt; return 599 + w.value() / 10 + (side.value() > 600 ? 250 : 0); }",
"s": "#include <iostream>\n#include <optional>\n#include <vector>\n\nclass Grams {\npublic:\n    explicit constexpr Grams(int v) : v_(v) {}\n    constexpr int value() const { return v_; }\nprivate:\n    int v_;\n};\n\nclass Millimeters {\npublic:\n    explicit constexpr Millimeters(int v) : v_(v) {}\n    constexpr int value() const { return v_; }\nprivate:\n    int v_;\n};\n\n[[nodiscard]] std::optional<long> quote_cents(Grams weight, Millimeters longest_side) {\n    if (weight.value() > 20000 || longest_side.value() > 1200) return std::nullopt;\n    return 599L + weight.value() / 10 + (longest_side.value() > 600 ? 250 : 0);\n}\n\nclass Shipment {\npublic:\n    void add(Grams g) { parts_.push_back(g); }\n    [[nodiscard]] Grams total() const {\n        int t = 0;\n        for (Grams g : parts_) t += g.value();\n        return Grams{t};\n    }\nprivate:\n    std::vector<Grams> parts_;\n};\n\nvoid show(std::optional<long> q) {\n    if (q) std::cout << \"quote \" << *q << \"\\n\";\n    else std::cout << \"too big\\n\";\n}\n\nint main() {\n    Shipment s;\n    s.add(Grams{4500});\n    s.add(Grams{3000});\n    show(quote_cents(s.total(), Millimeters{700}));\n    show(quote_cents(Grams{25000}, Millimeters{300}));\n    show(quote_cents(Grams{500}, Millimeters{600}));\n}",
"deeper": "<p>The shipment weighs 7500 g: 599 + 750 + 250 (700 mm is over 600) = 1599. The 500 g parcel at exactly 600 mm gets no oversize charge: 599 + 50 = 649. Boundaries like \"over 600\" versus \"600 or more\" are where real pricing bugs live, so say which one you mean in the API's documentation and test both sides.</p>\n<p>Strong types cost nothing at run time: a struct holding one int is passed in a register just like an int. Libraries like <code>mp-units</code> take this further, checking physical dimensions at compile time.</p>\n<p>Pimpl trades one heap allocation and an indirection for compile-time firewalls and ABI stability; it's common in widely used libraries (Qt uses it pervasively) and less useful in application code.</p>",
"terms": [
[
"strong type",
"A distinct type wrapping a primitive so it can't be confused with others."
],
[
"[[nodiscard]]",
"An attribute warning when a return value is ignored."
],
[
"pimpl",
"Hiding a class's private members behind a pointer to an implementation struct."
],
[
"ABI",
"Application binary interface: the binary-level contract between compiled code."
],
[
"const-correctness",
"Marking everything that shouldn't change as const."
]
],
"mistakes": [
"Functions taking several ints or doubles of different meanings.",
"Implicit converting constructors.",
"Defining a pimpl class's destructor in the header (incomplete type error)."
],
"recap": [
"Strong types, explicit constructors.",
"[[nodiscard]] for results that matter.",
"const-correctness everywhere.",
"Pimpl for stable interfaces."
],
"qs": [
{
"q": "What does [[nodiscard]] do?",
"w": "Use it on results that matter.",
"o": [
"Makes the compiler warn if the return value is ignored",
"Prevents the function from being called twice",
"Makes the function constexpr"
],
"a": 0
},
{
"q": "Why does a pimpl class declare its destructor in the header but define it in the .cpp?",
"w": "Otherwise: incomplete type error.",
"o": [
"unique_ptr's deleter needs the complete Impl type, which only the .cpp has",
"Destructors can't be inline",
"To make it virtual"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Explicit strong types.",
"p": 1,
"c": "#include <iostream>\nstruct Meters { double v; explicit Meters(double x) : v(x) {} };\ndouble area(Meters w, Meters h) { return w.v * h.v; }\nint main() {\n    std::cout << area(Meters{2.5}, Meters{4}) << \"\\n\";\n}",
"a": "10"
},
{
"q": "Do strong types like struct Cents { long value; } add run-time cost?",
"w": "Zero-cost safety.",
"o": [
"No, they compile to the same code as the raw type",
"Yes, a heap allocation each"
],
"a": 0
},
{
"q": "What does the explicit keyword on a constructor prevent?",
"w": "Conversions must be spelled out.",
"o": [
"Implicit conversions, like Cents c = 349;",
"Copying the object",
"Inheritance"
],
"a": 0
},
{
"q": "What does ABI stand for?",
"w": "Binary compatibility.",
"a": "application binary interface"
}
],
"exOut": "lane-3 total 1148\n1"
},
{
"t": "Undefined behaviour and sanitizers",
"m": 14,
"b": "<p><strong>Undefined behaviour</strong> (UB) means the standard places no requirements on what happens: the program may work, crash, or behave differently with another compiler or optimisation level. The optimiser assumes UB never happens, so UB can make code vanish in surprising ways.</p>\n<p>Common UB:</p>\n<ul><li>Signed integer overflow (<code>INT_MAX + 1</code>). Unsigned overflow wraps and is defined.</li><li>Out-of-bounds access, dangling pointers or references, use after free, double delete.</li><li>Reading uninitialised variables.</li><li>Data races.</li><li>Dereferencing null; violating strict aliasing; shifting by the bit width or more.</li></ul>\n<p>Defences, used together:</p>\n<ul><li>Warnings: <code>-Wall -Wextra -Wpedantic -Werror</code>; static analysis (clang-tidy, cppcheck).</li><li>Sanitizers in test builds: <code>-fsanitize=address,undefined</code> (ASan + UBSan) and <code>-fsanitize=thread</code>.</li><li>Checked operations where inputs are untrusted: <code>.at()</code>, explicit overflow checks, <code>std::numeric_limits</code>.</li><li>Hardened standard libraries (<code>-D_GLIBCXX_ASSERTIONS</code>, libc++ hardening modes).</li></ul>",
"ex": "#include <iostream>\n#include <limits>\n#include <optional>\n#include <vector>\n#include <stdexcept>\n\nstd::optional<int> checked_add(int a, int b) {\n    if ((b > 0 && a > std::numeric_limits<int>::max() - b) ||\n        (b < 0 && a < std::numeric_limits<int>::min() - b))\n        return std::nullopt;\n    return a + b;\n}\n\nint main() {\n    std::cout << std::numeric_limits<int>::max() << \"\\n\";\n    auto ok = checked_add(2'000'000'000, 100'000'000);\n    std::cout << \"overflow caught: \" << !ok.has_value() << \"\\n\";\n    unsigned int u = std::numeric_limits<unsigned int>::max();\n    u += 1;\n    std::cout << \"unsigned wraps (defined): \" << u << \"\\n\";\n    std::vector<int> v{1, 2, 3};\n    try {\n        std::cout << v.at(5) << \"\\n\";\n    } catch (const std::out_of_range&) {\n        std::cout << \"at() caught the bad index\\n\";\n    }\n    int sum = 0;    // initialised: reading it is fine\n    std::cout << \"sum \" << sum << \"\\n\";\n}",
"task": "<p>Harden a loyalty-points calculator that receives untrusted input. Write <code>std::optional&lt;int&gt; checked_mul(int a, int b)</code> (no overflow, handling negatives is not required: assume both ≥ 0) and <code>std::optional&lt;int&gt; points_for(const std::vector&lt;int&gt;&amp; purchases_cents, std::size_t index, int multiplier)</code> that returns empty if the index is out of range (check it, don't use <code>[]</code> blindly), if the purchase is negative, or if <code>purchase / 100 * multiplier</code> overflows. Print <code>12450</code> for index 0 with multiplier 50 (24900 cents is 249 dollars, × 50), <code>invalid</code> for index 7, <code>invalid</code> for index 1 (negative), and <code>invalid</code> for index 2 with multiplier 1000 (21474836 × 1000 overflows an int).</p>",
"st": "#include <iostream>\n#include <optional>\n#include <vector>\n#include <limits>\n\nint main() {\n    std::vector<int> purchases{24900, -500, 2147483647};\n\n}",
"ck": "assert(/std::optional\\s*<\\s*int\\s*>\\s+checked_mul/.test(code), \"Write std::optional<int> checked_mul.\");\nassert(/numeric_limits\\s*<\\s*int\\s*>::max/.test(code), \"Use std::numeric_limits<int>::max() in the overflow check.\");\nassert(/std::optional\\s*<\\s*int\\s*>\\s+points_for/.test(code), \"Write std::optional<int> points_for.\");\nassert(out.trim() === \"12450\\ninvalid\\ninvalid\\ninvalid\", \"Check the four lines.\");",
"h": "std::optional<int> checked_mul(int a, int b) { if (a != 0 && b > std::numeric_limits<int>::max() / a) return std::nullopt; return a * b; }",
"s": "#include <iostream>\n#include <optional>\n#include <vector>\n#include <limits>\n\nstd::optional<int> checked_mul(int a, int b) {\n    if (a != 0 && b > std::numeric_limits<int>::max() / a) return std::nullopt;\n    return a * b;\n}\n\nstd::optional<int> points_for(const std::vector<int>& purchases_cents, std::size_t index, int multiplier) {\n    if (index >= purchases_cents.size()) return std::nullopt;\n    int cents = purchases_cents[index];\n    if (cents < 0) return std::nullopt;\n    return checked_mul(cents / 100, multiplier);\n}\n\nint main() {\n    std::vector<int> purchases{24900, -500, 2147483647};\n    for (auto [index, mult] : {std::pair<std::size_t, int>{0, 50}, {7, 50}, {1, 50}, {2, 1000}}) {\n        auto p = points_for(purchases, index, mult);\n        if (p) std::cout << *p << \"\\n\";\n        else std::cout << \"invalid\\n\";\n    }\n}",
"deeper": "<p>Index 2: 2147483647 / 100 = 21474836, and 21474836 × 1000 would be about 21.5 billion, far past INT_MAX (2147483647). The check divides instead of multiplying: <code>b &gt; max / a</code> can't itself overflow. With a multiplier of 3 the product (64424508) would fit, which is why boundary tests need values chosen on purpose.</p>\n<p>GCC and Clang also offer <code>__builtin_mul_overflow(a, b, &amp;result)</code>, and C++26 adds <code>std::ckd_add</code>-style checked arithmetic from C23.</p>\n<p>The classic UB trap: <code>if (x + 1 &lt; x)</code> to detect overflow. Since signed overflow \"can't happen\", the compiler may delete the check entirely. Always check <em>before</em> doing the operation.</p>",
"terms": [
[
"undefined behaviour",
"Code whose behaviour the standard doesn't define; anything may happen."
],
[
"AddressSanitizer",
"A tool detecting out-of-bounds access and use-after-free at run time."
],
[
"UBSan",
"The undefined-behaviour sanitizer, catching overflow, bad shifts and more."
],
[
"static analysis",
"Finding bugs by examining code without running it."
]
],
"mistakes": [
"Checking for overflow after it happened.",
"Trusting that \"it works on my machine\" means no UB.",
"Shipping without ever running sanitizers."
],
"recap": [
"Signed overflow, bad indexes, dangling and races are UB.",
"Check before the operation.",
"fsanitize=address,undefined in tests.",
"Warnings as errors, static analysis."
],
"qs": [
{
"q": "Is unsigned integer overflow undefined behaviour?",
"w": "Signed overflow is UB.",
"o": [
"No, it wraps modulo 2^N",
"Yes, like signed overflow"
],
"a": 0
},
{
"q": "What's printed?",
"w": "255 wraps to 0.",
"p": 1,
"c": "#include <iostream>\n#include <limits>\nint main() {\n    unsigned char c = std::numeric_limits<unsigned char>::max();\n    c = c + 1;\n    std::cout << static_cast<int>(c) << \"\\n\";\n}",
"a": "0"
},
{
"q": "Why can if (x + 1 < x) fail to detect signed overflow?",
"w": "Check before the operation.",
"o": [
"The compiler may assume overflow never happens and remove the check",
"The comparison is always true",
"It's a syntax error"
],
"a": 0
},
{
"q": "Which flag enables AddressSanitizer and UBSan together?",
"w": "In test builds.",
"a": "-fsanitize=address,undefined"
},
{
"q": "What's printed?",
"w": "Index 3 is past the end.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <stdexcept>\nint main() {\n    std::vector<int> v(3);\n    try { v.at(3) = 1; std::cout << \"set\\n\"; }\n    catch (const std::out_of_range&) { std::cout << \"range\\n\"; }\n}",
"a": "range"
},
{
"q": "Which tool checks code without running it?",
"w": "Complements sanitizers.",
"o": [
"A static analyser such as clang-tidy",
"AddressSanitizer",
"A debugger"
],
"a": 0
}
],
"exOut": "2147483647\noverflow caught: 0\nunsigned wraps (defined): 0\nat() caught the bad index\nsum 0"
},
{
"t": "Error-handling strategy",
"m": 12,
"b": "<p>A codebase needs a consistent policy for errors. The main tools, and when each fits:</p>\n<table><tr><th>Mechanism</th><th>Use for</th></tr>\n<tr><td>Exceptions</td><td>Rare, unexpected failures the immediate caller can't fix (file vanished, out of memory, broken invariant). Zero cost when not thrown.</td></tr>\n<tr><td><code>std::optional&lt;T&gt;</code></td><td>\"No result\" is a normal outcome and needs no explanation (lookup missed).</td></tr>\n<tr><td><code>std::expected&lt;T, E&gt;</code> (C++23) or a variant result</td><td>Expected failures that callers must handle and want details about (validation, parsing).</td></tr>\n<tr><td><code>assert</code> / contracts</td><td>Programmer errors: conditions that should be impossible.</td></tr>\n<tr><td>Error codes</td><td>C APIs, embedded code with exceptions disabled.</td></tr></table>\n<p>Some codebases (games, embedded, Google's style guide historically) disable exceptions entirely; others use them freely. Pick one approach per layer and stay consistent. Whatever you choose, write <strong>exception-safe</strong> code: RAII so nothing leaks when an exception passes through.</p>\n<p>In C++20, a small <code>Result</code> type built on <code>std::variant</code> gives most of expected's benefits.</p>",
"ex": "#include <iostream>\n#include <string>\n#include <variant>\n#include <charconv>\n#include <optional>\n#include <map>\n\nstruct ParseError { std::string field; std::string reason; };\n\ntemplate <typename T>\nusing Result = std::variant<T, ParseError>;\n\nResult<int> parse_int(const std::string& field, std::string_view text) {\n    int value = 0;\n    auto [ptr, ec] = std::from_chars(text.data(), text.data() + text.size(), value);\n    if (ec != std::errc{} || ptr != text.data() + text.size()) return ParseError{field, \"not a whole number\"};\n    return value;\n}\n\nstd::optional<int> find_stock(const std::map<std::string, int>& stock, const std::string& sku) {\n    auto it = stock.find(sku);\n    if (it == stock.end()) return std::nullopt;\n    return it->second;\n}\n\nint main() {\n    for (std::string_view text : {\"42\", \"4x2\", \"\"}) {\n        auto r = parse_int(\"qty\", text);\n        if (auto* v = std::get_if<int>(&r)) std::cout << \"qty \" << *v << \"\\n\";\n        else { auto& e = std::get<ParseError>(r); std::cout << e.field << \": \" << e.reason << \"\\n\"; }\n    }\n    std::map<std::string, int> stock{{\"oats\", 4}};\n    std::cout << find_stock(stock, \"tea\").value_or(0) << \"\\n\";\n}",
"task": "<p>Validate a delivery address form with a variant-based result. Write <code>Result&lt;Address&gt; validate(const Form&amp; f)</code> where <code>Form</code> and <code>Address</code> have <code>street</code>, <code>zip</code> (string) and <code>unit</code> (string, optional field), and <code>Result&lt;T&gt; = std::variant&lt;T, ValidationError&gt;</code> with <code>ValidationError{std::string field; std::string message;}</code>. Rules: street not empty (<code>\"required\"</code>); zip exactly 5 digits (<code>\"must be 5 digits\"</code>); unit, if present, at most 6 characters (<code>\"too long\"</code>). Report the first failing rule. Print <code>ok: 12 Main St 94110</code>, <code>zip: must be 5 digits</code>, <code>street: required</code>, <code>unit: too long</code> for the four forms in the starter.</p>",
"st": "#include <iostream>\n#include <string>\n#include <variant>\n#include <vector>\n#include <algorithm>\n#include <cctype>\n\nstruct Form { std::string street; std::string zip; std::string unit; };\n\nint main() {\n    std::vector<Form> forms{{\"12 Main St\", \"94110\", \"\"}, {\"5 Oak Ave\", \"9411\", \"\"}, {\"\", \"94110\", \"\"}, {\"9 Elm Rd\", \"94110\", \"Suite 400\"}};\n\n}",
"ck": "assert(/std::variant\\s*<\\s*T\\s*,\\s*ValidationError\\s*>/.test(code), \"Define Result<T> as std::variant<T, ValidationError>.\");\nassert(/get_if|std::visit|holds_alternative/.test(code), \"Inspect the variant with get_if, holds_alternative or visit.\");\nassert(out.trim() === \"ok: 12 Main St 94110\\nzip: must be 5 digits\\nstreet: required\\nunit: too long\", \"Check the four lines.\");",
"h": "template <typename T> using Result = std::variant<T, ValidationError>;",
"s": "#include <iostream>\n#include <string>\n#include <variant>\n#include <vector>\n#include <algorithm>\n#include <cctype>\n\nstruct Form { std::string street; std::string zip; std::string unit; };\nstruct Address { std::string street; std::string zip; std::string unit; };\nstruct ValidationError { std::string field; std::string message; };\n\ntemplate <typename T>\nusing Result = std::variant<T, ValidationError>;\n\nResult<Address> validate(const Form& f) {\n    if (f.street.empty()) return ValidationError{\"street\", \"required\"};\n    bool digits = std::all_of(f.zip.begin(), f.zip.end(), [](unsigned char c) { return std::isdigit(c); });\n    if (f.zip.size() != 5 || !digits) return ValidationError{\"zip\", \"must be 5 digits\"};\n    if (f.unit.size() > 6) return ValidationError{\"unit\", \"too long\"};\n    return Address{f.street, f.zip, f.unit};\n}\n\nint main() {\n    std::vector<Form> forms{{\"12 Main St\", \"94110\", \"\"}, {\"5 Oak Ave\", \"9411\", \"\"}, {\"\", \"94110\", \"\"}, {\"9 Elm Rd\", \"94110\", \"Suite 400\"}};\n    for (const auto& f : forms) {\n        auto r = validate(f);\n        if (const auto* a = std::get_if<Address>(&r)) std::cout << \"ok: \" << a->street << \" \" << a->zip << \"\\n\";\n        else {\n            const auto& e = std::get<ValidationError>(r);\n            std::cout << e.field << \": \" << e.message << \"\\n\";\n        }\n    }\n}",
"deeper": "<p>With C++23 this becomes <code>std::expected&lt;Address, ValidationError&gt;</code>, returning <code>std::unexpected(ValidationError{...})</code> for failures; callers use <code>if (r)</code>, <code>*r</code> and <code>r.error()</code>, plus monadic <code>and_then</code>/<code>transform</code> for chaining. Apple clang supports it with <code>-std=c++23</code>.</p>\n<p>Form validation is a classic \"expected failure\": users mistype all the time, so it's not exceptional, and callers need the details to show a message next to the right field.</p>",
"terms": [
[
"std",
"expected :: A C++23 type holding either a value or an error."
],
[
"exception safety",
"Code that leaves no leaks or broken invariants when exceptions pass through."
],
[
"programmer error",
"A bug (violated precondition), checked with assert."
],
[
"expected failure",
"A normal, anticipated error such as invalid input."
]
],
"mistakes": [
"Exceptions for routine validation failures.",
"Mixing styles randomly within one layer.",
"Ignoring returned errors (use [[nodiscard]])."
],
"recap": [
"Exceptions for exceptional, optional for absent.",
"expected/variant results for expected failures.",
"assert for programmer errors.",
"Be consistent; stay exception-safe with RAII."
],
"qs": [
{
"q": "A user types \"abc\" into a quantity field. Which mechanism fits best?",
"w": "Routine, expected failure.",
"o": [
"An expected-style result with an error description",
"An exception terminating the program",
"assert"
],
"a": 0
},
{
"q": "Which C++23 type holds either a value or an error?",
"w": "Like Rust's Result.",
"a": [
"std::expected",
"expected"
]
},
{
"q": "What's printed?",
"w": "It holds the string, index 1.",
"p": 1,
"c": "#include <iostream>\n#include <variant>\n#include <string>\nint main() {\n    std::variant<int, std::string> r = std::string{\"bad\"};\n    std::cout << std::holds_alternative<int>(r) << r.index() << \"\\n\";\n}",
"a": "01"
},
{
"q": "What should assert be used for?",
"w": "Disabled in release builds.",
"o": [
"Conditions that indicate a bug if false",
"Validating user input",
"Network failures"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Stops at the first non-digit.",
"p": 1,
"c": "#include <iostream>\n#include <charconv>\n#include <string_view>\nint main() {\n    std::string_view s = \"123abc\";\n    int v = 0;\n    auto [p, ec] = std::from_chars(s.data(), s.data() + s.size(), v);\n    std::cout << v << \" \" << (p - s.data()) << \"\\n\";\n}",
"a": "123 3"
},
{
"q": "Do exceptions cost anything when not thrown, with modern compilers?",
"w": "Table-based unwinding.",
"o": [
"Essentially nothing on the normal path",
"A large cost on every function call"
],
"a": 0
}
],
"exOut": "qty 42\nqty: not a whole number\nqty: not a whole number\n0"
},
{
"t": "Design patterns and the Core Guidelines",
"m": 14,
"b": "<p>Classic design patterns look different in modern C++, often lighter than their textbook forms:</p>\n<ul><li><strong>Strategy</strong>: pass a lambda or <code>std::function</code> instead of an interface hierarchy.</li><li><strong>Factory</strong>: a function returning <code>std::unique_ptr&lt;Base&gt;</code> (or a <code>std::variant</code> of concrete types).</li><li><strong>Observer</strong>: a list of <code>std::function</code> callbacks.</li><li><strong>RAII guard</strong>: the most important C++ pattern of all.</li><li><strong>Builder</strong>: chained setters returning <code>*this</code>, or designated initialisers (<code>Config{.retries = 3}</code>).</li></ul>\n<p>The <strong>C++ Core Guidelines</strong> (Stroustrup and Sutter, at isocpp.github.io) collect industry consensus. A few headline rules:</p>\n<ul><li>R.11: avoid calling new and delete explicitly. R.20: use unique_ptr or shared_ptr to represent ownership.</li><li>F.16: pass cheap types by value, others by const reference. F.20: prefer return values to out-parameters.</li><li>C.20: if you can avoid defining default operations, do (rule of zero).</li><li>ES.23: prefer {} initialisation. Con.1: by default, make objects immutable.</li><li>P.1: express ideas directly in code. P.5: prefer compile-time checking to run-time checking.</li></ul>\n<p>clang-tidy can enforce many of them automatically (the <code>cppcoreguidelines-*</code> checks).</p>",
"ex": "#include <iostream>\n#include <functional>\n#include <memory>\n#include <string>\n#include <vector>\n\nstruct PricingRule { virtual ~PricingRule() = default; virtual long apply(long c) const = 0; };\nstruct NoDiscount : PricingRule { long apply(long c) const override { return c; } };\nstruct PercentOff : PricingRule {\n    int pct;\n    explicit PercentOff(int p) : pct(p) {}\n    long apply(long c) const override { return c - c * pct / 100; }\n};\n\nstd::unique_ptr<PricingRule> make_rule(const std::string& code) {\n    if (code.starts_with(\"SAVE\")) return std::make_unique<PercentOff>(std::stoi(code.substr(4)));\n    return std::make_unique<NoDiscount>();\n}\n\nclass Cart {\npublic:\n    using Listener = std::function<void(long)>;\n    void on_total(Listener l) { listeners_.push_back(std::move(l)); }\n    void checkout(long cents, const PricingRule& rule) {\n        long t = rule.apply(cents);\n        for (const auto& l : listeners_) l(t);\n    }\nprivate:\n    std::vector<Listener> listeners_;\n};\n\nstruct Config { int retries = 1; bool receipts = true; std::string printer = \"front\"; };\n\nint main() {\n    Cart cart;\n    cart.on_total([](long t) { std::cout << \"receipt total \" << t << \"\\n\"; });\n    long loyalty = 0;\n    cart.on_total([&loyalty](long t) { loyalty += t / 100; });\n    cart.checkout(5000, *make_rule(\"SAVE20\"));\n    cart.checkout(1999, *make_rule(\"NONE\"));\n    std::cout << \"loyalty points \" << loyalty << \"\\n\";\n    Config c{.retries = 3, .printer = \"back\"};\n    std::cout << c.retries << \" \" << c.receipts << \" \" << c.printer << \"\\n\";\n}",
"task": "<p>Build a notification hub using the observer and strategy patterns. <code>class OrderEvents</code> holds <code>std::vector&lt;std::function&lt;void(const Order&amp;)&gt;&gt;</code> subscribers with <code>subscribe(...)</code> and <code>publish(const Order&amp;)</code>. A <code>std::function&lt;long(const Order&amp;)&gt;</code> strategy computes the delivery fee: <code>flat</code> (499) or <code>by_distance</code> (299 + 60 per km). Subscribers: one prints <code>order 101: fee 779</code>, one counts orders, one totals fees. Publish orders {101, 8 km}, {102, 3 km}, {103, 12 km} using <code>by_distance</code> for the first two and <code>flat</code> for the third, then print <code>3 orders, fees 1757</code>. Use designated initialisers to create the orders.</p>",
"st": "#include <iostream>\n#include <functional>\n#include <vector>\n\nstruct Order { int id = 0; int km = 0; std::function<long(const Order&)> fee; };\n\nint main() {\n\n}",
"ck": "assert(/class\\s+OrderEvents/.test(code) && /subscribe\\s*\\(/.test(code) && /publish\\s*\\(/.test(code), \"Write OrderEvents with subscribe and publish.\");\nassert(/\\.id\\s*=/.test(code), \"Use designated initialisers ({.id = ...}).\");\nassert(out.trim() === \"order 101: fee 779\\norder 102: fee 479\\norder 103: fee 499\\n3 orders, fees 1757\", \"Check the output.\");",
"h": "auto by_distance = [](const Order& o) -> long { return 299 + 60L * o.km; };",
"s": "#include <iostream>\n#include <functional>\n#include <vector>\n\nstruct Order { int id = 0; int km = 0; std::function<long(const Order&)> fee; };\n\nclass OrderEvents {\npublic:\n    using Subscriber = std::function<void(const Order&)>;\n    void subscribe(Subscriber s) { subs_.push_back(std::move(s)); }\n    void publish(const Order& o) const { for (const auto& s : subs_) s(o); }\nprivate:\n    std::vector<Subscriber> subs_;\n};\n\nint main() {\n    std::function<long(const Order&)> flat = [](const Order&) -> long { return 499; };\n    std::function<long(const Order&)> by_distance = [](const Order& o) -> long { return 299 + 60L * o.km; };\n    OrderEvents events;\n    int count = 0;\n    long fees = 0;\n    events.subscribe([](const Order& o) { std::cout << \"order \" << o.id << \": fee \" << o.fee(o) << \"\\n\"; });\n    events.subscribe([&count](const Order&) { ++count; });\n    events.subscribe([&fees](const Order& o) { fees += o.fee(o); });\n    events.publish(Order{.id = 101, .km = 8, .fee = by_distance});\n    events.publish(Order{.id = 102, .km = 3, .fee = by_distance});\n    events.publish(Order{.id = 103, .km = 12, .fee = flat});\n    std::cout << count << \" orders, fees \" << fees << \"\\n\";\n}",
"deeper": "<p>The fees: 299 + 480 = 779, 299 + 180 = 479, and the flat 499 for order 103 even though it's 12 km (by distance it would have been 1019), for 1757 in total. Swapping the strategy changed the price without touching OrderEvents or any subscriber: that decoupling is the point of both patterns.</p>\n<p>Observers that capture by reference must not outlive what they capture; in long-running systems, subscriptions return a token (an RAII object) that unsubscribes in its destructor.</p>\n<p>The Gang of Four book (1994) predates lambdas, smart pointers and variants; many of its patterns exist to work around missing language features. Learn the intent behind each, then use the lightest modern expression.</p>",
"terms": [
[
"observer pattern",
"Subscribers notified when something happens."
],
[
"strategy pattern",
"Choosing an algorithm at run time by passing it in."
],
[
"factory",
"A function that decides which concrete type to create."
],
[
"designated initialiser",
"C++20 aggregate initialisation by member name: {.x = 1}."
],
[
"C++ Core Guidelines",
"Industry guidance by Stroustrup and Sutter on modern C++."
]
],
"mistakes": [
"Deep class hierarchies where a lambda would do.",
"Observers outliving captured references.",
"Ignoring the Core Guidelines' ownership rules."
],
"recap": [
"Strategy = callable; factory = unique_ptr; observer = callbacks.",
"Designated initialisers for configs.",
"Core Guidelines: ownership, rule of zero, const, compile-time checks.",
"clang-tidy enforces them."
],
"qs": [
{
"q": "What's printed?",
"w": "b keeps its default.",
"p": 1,
"c": "#include <iostream>\nstruct Cfg { int a = 1; int b = 2; int c = 3; };\nint main() {\n    Cfg x{.a = 9, .c = 7};\n    std::cout << x.a << x.b << x.c << \"\\n\";\n}",
"a": "927"
},
{
"q": "In modern C++, what's the lightest way to implement the strategy pattern?",
"w": "Callables are strategies.",
"o": [
"Pass a lambda or std::function",
"Always create an abstract base class and subclasses",
"Use macros"
],
"a": 0
},
{
"q": "Who authored the C++ Core Guidelines?",
"w": "Hosted at isocpp.github.io.",
"o": [
"Bjarne Stroustrup and Herb Sutter",
"The Gang of Four",
"The Linux kernel team"
],
"a": 0
},
{
"q": "What's printed?",
"w": "(2 + 1) × 10.",
"p": 1,
"c": "#include <iostream>\n#include <functional>\n#include <vector>\nint main() {\n    std::vector<std::function<int(int)>> steps{[](int x) { return x + 1; }, [](int x) { return x * 10; }};\n    int v = 2;\n    for (const auto& s : steps) v = s(v);\n    std::cout << v << \"\\n\";\n}",
"a": "30"
},
{
"q": "What should a factory function typically return for a polymorphic object?",
"w": "Clear ownership.",
"a": [
"std::unique_ptr",
"unique_ptr"
]
},
{
"q": "Which tool can enforce many Core Guidelines automatically?",
"w": "cppcoreguidelines-* checks.",
"o": [
"clang-tidy",
"gdb",
"make"
],
"a": 0
}
],
"exOut": "receipt total 4000\nreceipt total 1999\nloyalty points 59\n3 1 back"
},
{
"t": "Capstone: a point-of-sale engine",
"m": 60,
"project": true,
"b": "<p>Bring the whole course together in a small but realistic point-of-sale engine, driven by a script of commands (as if from a barcode scanner and a cashier). Requirements:</p>\n<ul><li>Strong type <code>Cents</code> (explicit constructor, +, −, *, comparison) and a <code>std::string money(Cents)</code> formatter.</li><li><code>Catalog</code>: <code>std::unordered_map&lt;std::string, Product&gt;</code> of SKU → {name, price, taxable}.</li><li><code>Inventory</code> with stock counts; selling more than in stock throws a custom <code>OutOfStock</code> exception (deriving from <code>std::runtime_error</code>).</li><li><code>Ticket</code> (one sale): lines of {sku, qty}; subtotal, tax (7.25% on taxable lines, half up), a discount strategy (<code>std::function&lt;Cents(Cents)&gt;</code>), total.</li><li>Commands parsed from a <code>std::istringstream</code>, one per line: <code>scan SKU QTY</code>, <code>coupon CODE</code> (<code>SAVE10</code> = 10% off subtotal before tax, <code>FIVEOFF</code> = $5.00 off if subtotal ≥ $25.00), <code>pay</code> (finish the ticket and print it), <code>report</code>. Unknown SKUs, bad quantities and out-of-stock scans print an error line and the ticket continues.</li><li>An end-of-day <code>report</code>: number of tickets, gross sales, and the best-selling SKU by units (ties by SKU name), using algorithms.</li></ul>\n<p>Expected output for the script in the starter:</p>\n<pre><code>error: unknown sku TEAX\nerror: only 2 left of MILK\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\nerror: quantity must be 1-99\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\ntickets 2, gross $46.19, best seller OATS (4)</code></pre>\n<p>Tax rule: apportion the discount across lines by value, then charge 7.25% (half up) on what remains of the taxable lines.</p>",
"ex": "#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream script(\"scan OATS 2\\ncoupon SAVE10\\npay\\n\");\n    std::string line;\n    while (std::getline(script, line)) {\n        std::istringstream words(line);\n        std::string cmd;\n        words >> cmd;\n        if (cmd == \"scan\") {\n            std::string sku;\n            int qty = 0;\n            words >> sku >> qty;\n            std::cout << \"scan \" << sku << \" x\" << qty << \"\\n\";\n        } else {\n            std::cout << \"command \" << cmd << \"\\n\";\n        }\n    }\n}",
"task": "<p>Implement the engine in the starter so the output matches exactly. Work in layers: Cents and money, then Catalog and Inventory, then Ticket, then the command loop, then the report. Compile and check after each layer.</p>",
"st": "#include <iostream>\n#include <sstream>\n#include <string>\n#include <unordered_map>\n#include <map>\n#include <vector>\n#include <functional>\n#include <stdexcept>\n#include <algorithm>\n#include <format>\n#include <optional>\n\nint main() {\n    const std::string script =\n        \"scan OATS 2\\n\"\n        \"scan TEAX 1\\n\"\n        \"scan MILK 3\\n\"\n        \"scan MILK 1\\n\"\n        \"scan BREAD 1\\n\"\n        \"coupon SAVE10\\n\"\n        \"pay\\n\"\n        \"scan OATS 0\\n\"\n        \"scan OATS 2\\n\"\n        \"scan SOAP 2\\n\"\n        \"coupon FIVEOFF\\n\"\n        \"pay\\n\"\n        \"report\\n\";\n    // Catalog (SKU, name, price in cents, taxable):\n    //   OATS \"Rolled oats\" 349 no; MILK \"Whole milk\" 389 no; BREAD \"Sourdough\" 599 yes;\n    //   SOAP \"Hand soap\" 1349 yes; TEA \"Green tea\" 450 no.\n    // Starting stock: OATS 10, MILK 2, BREAD 5, SOAP 4, TEA 6.\n\n}",
"ck": "assert(/struct\\s+Cents|class\\s+Cents/.test(code) && /explicit/.test(code), \"Create a Cents strong type with an explicit constructor.\");\nassert(/class\\s+OutOfStock\\s*:\\s*public\\s+std::runtime_error|struct\\s+OutOfStock\\s*:\\s*(public\\s+)?std::runtime_error/.test(code), \"Derive OutOfStock from std::runtime_error.\");\nassert(/std::function\\s*<\\s*Cents\\s*\\(\\s*Cents\\s*\\)\\s*>/.test(code), \"Model discounts as std::function<Cents(Cents)>.\");\nassert(/std::istringstream/.test(code) && /getline/.test(code), \"Parse the script with std::istringstream and getline.\");\nassert(out.trim() === \"error: unknown sku TEAX\\nerror: only 2 left of MILK\\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\\nerror: quantity must be 1-99\\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\\ntickets 2, gross $46.19, best seller OATS (4)\", \"Check the output line by line.\");",
"h": "Tax: taxable_after = taxable - round(discount * taxable / subtotal); tax = (taxable_after * 725 + 5000) / 10000.",
"s": "#include <iostream>\n#include <sstream>\n#include <string>\n#include <unordered_map>\n#include <map>\n#include <vector>\n#include <functional>\n#include <stdexcept>\n#include <algorithm>\n#include <format>\n#include <optional>\n\nstruct Cents {\n    long v;\n    explicit constexpr Cents(long x = 0) : v(x) {}\n    friend constexpr Cents operator+(Cents a, Cents b) { return Cents{a.v + b.v}; }\n    friend constexpr Cents operator-(Cents a, Cents b) { return Cents{a.v - b.v}; }\n    friend constexpr Cents operator*(Cents a, long n) { return Cents{a.v * n}; }\n    auto operator<=>(const Cents&) const = default;\n};\n\nstd::string money(Cents c) { return std::format(\"${}.{:02}\", c.v / 100, c.v % 100); }\n\nstruct Product { std::string name; Cents price; bool taxable; };\n\nclass OutOfStock : public std::runtime_error {\npublic:\n    OutOfStock(const std::string& sku, int left)\n        : std::runtime_error(\"only \" + std::to_string(left) + \" left of \" + sku) {}\n};\n\nclass Inventory {\npublic:\n    void set(const std::string& sku, int n) { stock_[sku] = n; }\n    void reserve(const std::string& sku, int qty) {\n        int& n = stock_.at(sku);\n        if (qty > n) throw OutOfStock(sku, n);\n        n -= qty;\n    }\nprivate:\n    std::unordered_map<std::string, int> stock_;\n};\n\nusing Catalog = std::unordered_map<std::string, Product>;\nusing Discount = std::function<Cents(Cents)>;\n\nstruct Line { std::string sku; int qty; };\n\nclass Ticket {\npublic:\n    explicit Ticket(const Catalog& c) : catalog_(&c) {}\n    void add(const std::string& sku, int qty) {\n        for (auto& l : lines_) if (l.sku == sku) { l.qty += qty; return; }\n        lines_.push_back({sku, qty});\n    }\n    void set_discount(Discount d) { discount_ = std::move(d); }\n    Cents subtotal() const { return sum(false); }\n    Cents discount() const { return discount_ ? discount_(subtotal()) : Cents{0}; }\n    Cents tax() const {\n        Cents taxable = sum(true);\n        Cents sub = subtotal();\n        if (sub.v == 0) return Cents{0};\n        long taxable_after = taxable.v - (discount().v * taxable.v + sub.v / 2) / sub.v;\n        return Cents{(taxable_after * 725 + 5000) / 10000};\n    }\n    Cents total() const { return subtotal() - discount() + tax(); }\n    std::size_t line_count() const { return lines_.size(); }\n    const std::vector<Line>& lines() const { return lines_; }\nprivate:\n    Cents sum(bool taxable_only) const {\n        Cents t{0};\n        for (const auto& l : lines_) {\n            const Product& p = catalog_->at(l.sku);\n            if (!taxable_only || p.taxable) t = t + p.price * l.qty;\n        }\n        return t;\n    }\n    const Catalog* catalog_;\n    std::vector<Line> lines_;\n    Discount discount_;\n};\n\nstd::optional<Discount> coupon(const std::string& code) {\n    if (code == \"SAVE10\") return Discount{[](Cents s) { return Cents{(s.v * 10 + 50) / 100}; }};\n    if (code == \"FIVEOFF\") return Discount{[](Cents s) { return s >= Cents{2500} ? Cents{500} : Cents{0}; }};\n    return std::nullopt;\n}\n\nint main() {\n    const std::string script =\n        \"scan OATS 2\\n\"\n        \"scan TEAX 1\\n\"\n        \"scan MILK 3\\n\"\n        \"scan MILK 1\\n\"\n        \"scan BREAD 1\\n\"\n        \"coupon SAVE10\\n\"\n        \"pay\\n\"\n        \"scan OATS 0\\n\"\n        \"scan OATS 2\\n\"\n        \"scan SOAP 2\\n\"\n        \"coupon FIVEOFF\\n\"\n        \"pay\\n\"\n        \"report\\n\";\n    Catalog catalog{\n        {\"OATS\", {\"Rolled oats\", Cents{349}, false}},\n        {\"MILK\", {\"Whole milk\", Cents{389}, false}},\n        {\"BREAD\", {\"Sourdough\", Cents{599}, true}},\n        {\"SOAP\", {\"Hand soap\", Cents{1349}, true}},\n        {\"TEA\", {\"Green tea\", Cents{450}, false}},\n    };\n    Inventory inv;\n    for (auto [sku, n] : {std::pair<const char*, int>{\"OATS\", 10}, {\"MILK\", 2}, {\"BREAD\", 5}, {\"SOAP\", 4}, {\"TEA\", 6}}) inv.set(sku, n);\n\n    Ticket ticket(catalog);\n    int tickets = 0;\n    Cents gross{0};\n    std::map<std::string, int> units;\n\n    std::istringstream in(script);\n    std::string line;\n    while (std::getline(in, line)) {\n        std::istringstream words(line);\n        std::string cmd;\n        words >> cmd;\n        if (cmd == \"scan\") {\n            std::string sku;\n            int qty = 0;\n            words >> sku >> qty;\n            if (!catalog.contains(sku)) { std::cout << \"error: unknown sku \" << sku << \"\\n\"; continue; }\n            if (qty < 1 || qty > 99) { std::cout << \"error: quantity must be 1-99\\n\"; continue; }\n            try {\n                inv.reserve(sku, qty);\n                ticket.add(sku, qty);\n            } catch (const OutOfStock& e) {\n                std::cout << \"error: \" << e.what() << \"\\n\";\n            }\n        } else if (cmd == \"coupon\") {\n            std::string code;\n            words >> code;\n            if (auto d = coupon(code)) ticket.set_discount(*d);\n            else std::cout << \"error: unknown coupon \" << code << \"\\n\";\n        } else if (cmd == \"pay\") {\n            ++tickets;\n            gross = gross + ticket.total();\n            for (const auto& l : ticket.lines()) units[l.sku] += l.qty;\n            std::cout << std::format(\"ticket {}: {} lines, subtotal {}, discount {}, tax {}, total {}\\n\", tickets,\n                                     ticket.line_count(), money(ticket.subtotal()), money(ticket.discount()),\n                                     money(ticket.tax()), money(ticket.total()));\n            ticket = Ticket(catalog);\n        } else if (cmd == \"report\") {\n            auto best = std::ranges::max_element(units, [](const auto& a, const auto& b) {\n                return a.second != b.second ? a.second < b.second : a.first > b.first;\n            });\n            std::cout << \"tickets \" << tickets << \", gross \" << money(gross);\n            if (best != units.end()) std::cout << \", best seller \" << best->first << \" (\" << best->second << \")\";\n            std::cout << \"\\n\";\n        }\n    }\n}",
"deeper": "<p>Tax is charged on the taxable share of the discounted subtotal: a coupon reduces every line proportionally, which is how most US point-of-sale systems apportion order-level discounts. Ticket 2: subtotal 698 + 2698 = 3396; the $5.00 coupon's taxable share is 500 × 2698 / 3396 ≈ 397, so tax is 7.25% of 2301 = 166.8, rounded to 167. (MILK 3 was refused because only 2 were in stock; MILK 1 then succeeded.)</p>\n<p>Notice what the program didn't need: no raw new/delete, no manual loops for the report, no global mutable state, no implicit conversions between money and plain numbers. That's what \"modern C++\" means in practice.</p>\n<p>On a Mac, split it into <code>money.h/.cpp</code>, <code>inventory.h/.cpp</code>, <code>ticket.h/.cpp</code> and <code>main.cpp</code> with a CMakeLists.txt, add Catch2 tests for Ticket, and build with <code>-fsanitize=address,undefined</code>.</p>",
"terms": [
[
"point of sale",
"The system that records a sale at the register."
],
[
"apportioning",
"Spreading an order-level discount across lines."
],
[
"command interpreter",
"A loop that reads and dispatches commands."
]
],
"mistakes": [
"Applying tax before discounts (or inconsistently).",
"Letting one bad scan abort the whole ticket.",
"Global state instead of passing objects."
],
"recap": [
"Strong types, exceptions, strategies and maps together.",
"Parse commands with string streams.",
"Layer the build: types, models, logic, I/O.",
"Report with algorithms."
],
"mac": "<p>On your Mac, split the engine into headers and source files with CMake, read the script from a file given on the command line (<code>argv[1]</code>), and add Catch2 tests for coupons, tax rounding and out-of-stock handling.</p>",
"qs": [
{
"q": "How many units of OATS were sold across both tickets?",
"w": "2 + 2 (the qty 0 scan was rejected).",
"a": "4"
},
{
"q": "Why does OutOfStock derive from std::runtime_error?",
"w": "Hierarchies allow selective handling.",
"o": [
"So callers can catch it specifically or as any standard exception, with a message",
"Exceptions must derive from runtime_error",
"To make it faster"
],
"a": 0
},
{
"q": "Which C++ feature models the interchangeable coupon rules?",
"w": "Strategy pattern.",
"o": [
"std::function<Cents(Cents)> strategies",
"Virtual inheritance",
"Macros"
],
"a": 0
},
{
"q": "Why does the scan command validate the SKU before reserving stock?",
"w": "Validate, then act.",
"o": [
"So unknown SKUs report a clear error without touching inventory",
"reserve can't throw",
"It's faster"
],
"a": 0
},
{
"q": "What is 10% of 1686 cents, rounded half up?",
"w": "(16860 + 50) / 100 = 169: ticket 1's SAVE10 discount.",
"a": "169"
},
{
"q": "What C++ type parses words from a line of text?",
"w": ">> splits on whitespace.",
"a": [
"std::istringstream",
"istringstream"
]
}
],
"exOut": "scan OATS x2\ncommand coupon\ncommand pay"
}
],
"predict": [
{
"c": "#include <iostream>\n#include <limits>\nint main() {\n    std::cout << (std::numeric_limits<unsigned>::max() + 1u) << \" \" << std::numeric_limits<short>::max() << \"\\n\";\n}",
"o": [
"0 32767",
"4294967296 32767"
],
"a": "0 32767",
"why": "Unsigned wraps."
},
{
"c": "#include <iostream>\n#define DOUBLE(x) x * 2\nint main() {\n    std::cout << DOUBLE(3 + 1) << \"\\n\";\n}",
"o": [
"5",
"8"
],
"a": "5",
"why": "Expands to 3 + 1 * 2."
},
{
"c": "#include <iostream>\n#include <variant>\n#include <string>\nint main() {\n    std::variant<int, std::string> v = 5;\n    v = std::string{\"x\"};\n    std::cout << v.index() << std::get<std::string>(v) << \"\\n\";\n}",
"o": [
"1x",
"0x"
],
"a": "1x",
"why": "Holds the string now."
},
{
"c": "#include <iostream>\nnamespace a { int f() { return 1; } }\nnamespace b { int f() { return 2; } }\nint main() {\n    using namespace a;\n    std::cout << f() << b::f() << \"\\n\";\n}",
"o": [
"12",
"21"
],
"a": "12",
"why": "f is a::f."
},
{
"c": "#include <iostream>\nstruct S { int x = 5; int y = x * 2; };\nint main() {\n    S s{.x = 3};\n    std::cout << s.x << s.y << \"\\n\";\n}",
"o": [
"36",
"310"
],
"a": "36",
"why": "y uses the new x."
},
{
"c": "#include <iostream>\n#include <optional>\nint main() {\n    std::optional<int> a;\n    std::optional<int> b = 4;\n    std::cout << a.value_or(-1) << \" \" << (b ? *b * 2 : 0) << \"\\n\";\n}",
"o": [
"-1 8",
"0 8"
],
"a": "-1 8",
"why": "Empty uses the fallback."
},
{
"c": "#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\n    std::istringstream in(\"scan OATS 12\");\n    std::string cmd, sku;\n    int qty;\n    in >> cmd >> sku >> qty;\n    std::cout << sku.size() + qty << \"\\n\";\n}",
"o": [
"16",
"OATS12"
],
"a": "16",
"why": "4 + 12."
},
{
"c": "#include <iostream>\n#include <stdexcept>\nstruct OutOfStock : std::runtime_error { using std::runtime_error::runtime_error; };\nint main() {\n    try { throw OutOfStock(\"milk\"); }\n    catch (const std::exception& e) { std::cout << \"caught \" << e.what() << \"\\n\"; }\n}",
"o": [
"caught milk",
"terminate"
],
"a": "caught milk",
"why": "Caught via the base class."
},
{
"c": "#include <iostream>\n#include <functional>\nint main() {\n    std::function<int(int)> f;\n    std::cout << static_cast<bool>(f);\n    f = [](int x) { return x + 1; };\n    std::cout << static_cast<bool>(f) << f(1) << \"\\n\";\n}",
"o": [
"012",
"112"
],
"a": "012",
"why": "Empty until assigned."
},
{
"c": "#include <iostream>\nconstexpr long tax(long c) { return (c * 725 + 5000) / 10000; }\nstatic_assert(tax(2000) == 145);\nint main() {\n    std::cout << tax(1349) << \"\\n\";\n}",
"o": [
"98",
"97"
],
"a": "98",
"why": "978025 + 5000 = 983025, / 10000 = 98."
}
],
"bugs": [
{
"c": "#include <iostream>\n#define SQUARE(x) x * x\nint main() {\n    int side = 3;\n    std::cout << SQUARE(side + 1) << \"\\n\";\n}",
"o": "16",
"tip": "The macro expands to side + 1 * side + 1 = 7. Use a constexpr function (or parenthesise).",
"fix": "#include <iostream>\nconstexpr int square(int x) { return x * x; }\nint main() {\n    int side = 3;\n    std::cout << square(side + 1) << \"\\n\";\n}"
},
{
"c": "#define NDEBUG\n#include <iostream>\n#include <cassert>\n#include <map>\n#include <string>\nint main() {\n    std::map<std::string, int> held{{\"OATS\", 2}, {\"TEA\", 1}};\n    assert(held.erase(\"OATS\") == 1);\n    std::cout << held.size() << \" hold(s) left\\n\";\n}",
"o": "1 hold(s) left",
"tip": "With NDEBUG (every release build), assert's whole expression disappears, including the erase. Never put needed side effects inside assert.",
"fix": "#define NDEBUG\n#include <iostream>\n#include <cassert>\n#include <map>\n#include <string>\nint main() {\n    std::map<std::string, int> held{{\"OATS\", 2}, {\"TEA\", 1}};\n    auto removed = held.erase(\"OATS\");\n    assert(removed == 1);\n    (void) removed;\n    std::cout << held.size() << \" hold(s) left\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <charconv>\n#include <string_view>\nbool valid_qty(std::string_view s, int& out) {\n    auto [ptr, ec] = std::from_chars(s.data(), s.data() + s.size(), out);\n    return ec == std::errc{};\n}\nint main() {\n    int q = 0;\n    std::cout << (valid_qty(\"12x\", q) ? \"accepted\" : \"invalid\") << \"\\n\";\n}",
"o": "invalid",
"tip": "from_chars stops at the first non-digit and reports success for \"12\". Also require that it consumed the whole string.",
"fix": "#include <iostream>\n#include <charconv>\n#include <string_view>\nbool valid_qty(std::string_view s, int& out) {\n    auto [ptr, ec] = std::from_chars(s.data(), s.data() + s.size(), out);\n    return ec == std::errc{} && ptr == s.data() + s.size();\n}\nint main() {\n    int q = 0;\n    std::cout << (valid_qty(\"12x\", q) ? \"accepted\" : \"invalid\") << \"\\n\";\n}"
},
{
"c": "#include <iostream>\nstruct Cents { long v; Cents(long x) : v(x) {} };\nlong fee(Cents base, int km) { return base.v + km * 60; }\nint main() {\n    std::cout << fee(8, 499) << \"\\n\";\n}",
"o": "979",
"tip": "Arguments are swapped (8 cents base, 499 km), and the non-explicit constructor let 8 convert silently. Make Cents explicit and pass Cents{499}.",
"fix": "#include <iostream>\nstruct Cents { long v; explicit Cents(long x) : v(x) {} };\nlong fee(Cents base, int km) { return base.v + km * 60; }\nint main() {\n    std::cout << fee(Cents{499}, 8) << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <functional>\n#include <vector>\nint main() {\n    std::vector<std::function<void()>> subscribers;\n    int count = 0;\n    subscribers.push_back([count]() mutable { ++count; });\n    for (int i = 0; i < 3; i++) for (auto& s : subscribers) s();\n    std::cout << count << \"\\n\";\n}",
"o": "3",
"tip": "The subscriber captured count by value, so the real count never changes. Capture by reference.",
"fix": "#include <iostream>\n#include <functional>\n#include <vector>\nint main() {\n    std::vector<std::function<void()>> subscribers;\n    int count = 0;\n    subscribers.push_back([&count] { ++count; });\n    for (int i = 0; i < 3; i++) for (auto& s : subscribers) s();\n    std::cout << count << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <map>\n#include <optional>\n#include <string>\nstd::optional<int> stock_of(const std::map<std::string, int>& m, const std::string& sku) {\n    auto it = m.find(sku);\n    if (it == m.end()) return std::nullopt;\n    return it->second;\n}\nint main() {\n    std::map<std::string, int> stock{{\"TEA\", 0}};\n    auto s = stock_of(stock, \"TEA\");\n    std::cout << (s.value_or(0) ? \"carried\" : \"not carried\") << \"\\n\";\n}",
"o": "carried",
"tip": "value_or(0) makes \"carried with 0 in stock\" look the same as \"not carried\". Test whether the optional has a value, not what the value is.",
"fix": "#include <iostream>\n#include <map>\n#include <optional>\n#include <string>\nstd::optional<int> stock_of(const std::map<std::string, int>& m, const std::string& sku) {\n    auto it = m.find(sku);\n    if (it == m.end()) return std::nullopt;\n    return it->second;\n}\nint main() {\n    std::map<std::string, int> stock{{\"TEA\", 0}};\n    auto s = stock_of(stock, \"TEA\");\n    std::cout << (s.has_value() ? \"carried\" : \"not carried\") << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <map>\n#include <string>\n#include <algorithm>\nint main() {\n    std::map<std::string, int> units{{\"MILK\", 2}, {\"OATS\", 5}, {\"TEA\", 1}};\n    auto best = std::ranges::max_element(units, [](const auto& a, const auto& b) { return a.second > b.second; });\n    std::cout << \"best seller \" << best->first << \"\\n\";\n}",
"o": "best seller OATS",
"tip": "max_element expects a \"less than\" comparator; passing > turns it into a search for the minimum (TEA).",
"fix": "#include <iostream>\n#include <map>\n#include <string>\n#include <algorithm>\nint main() {\n    std::map<std::string, int> units{{\"MILK\", 2}, {\"OATS\", 5}, {\"TEA\", 1}};\n    auto best = std::ranges::max_element(units, [](const auto& a, const auto& b) { return a.second < b.second; });\n    std::cout << \"best seller \" << best->first << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> stock{5, 3, 8};\n    int total = 0;\n    for (int s : stock) total += s;\n    double avg = total / stock.size();\n    std::cout << \"avg \" << avg << \"\\n\";\n}",
"o": "avg 5.33333",
"tip": "total / stock.size() is integer division (16 / 3 = 5) before the result becomes a double. Convert first.",
"fix": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> stock{5, 3, 8};\n    int total = 0;\n    for (int s : stock) total += s;\n    double avg = static_cast<double>(total) / static_cast<double>(stock.size());\n    std::cout << \"avg \" << avg << \"\\n\";\n}"
}
]
});
