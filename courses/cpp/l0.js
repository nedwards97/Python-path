/* generated from course-src/cpp/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "C++ foundations",
"blurb": "What modern C++ is and how a program is compiled and run, output with std::cout and std::format, variables, types, auto and brace initialisation, arithmetic and conversions, std::string, decisions, loops including range-for, const, constexpr and enum class, ending with a receipt printer. No experience needed.",
"lessons": [
{
"t": "What C++ is",
"m": 12,
"b": "<p><strong>C++</strong> (Bjarne Stroustrup, 1985) began as \"C with classes\" and grew into one of the most powerful languages in use: Chrome and Firefox, Unreal Engine and most AAA games, Photoshop, trading systems, databases, robotics and much of the software inside cars are written in it. It compiles to fast native code like C, and adds tools for building large, safe abstractions: classes, templates, the standard library and automatic resource management.</p>\n<p>The language is standardised every three years: C++11 (the \"modern C++\" revolution), 14, 17, 20 (this course), 23. Modern C++ looks very different from 1990s C++: almost no raw <code>new</code>/<code>delete</code>, no manual string buffers.</p>\n<pre><code>#include &lt;iostream&gt;          // the standard input/output library\n\nint main() {                 // execution starts here; returning 0 is implicit\n    std::cout &lt;&lt; \"Hello, C++!\\n\";\n}</code></pre>\n<ul><li><code>std::</code> is the standard library's <strong>namespace</strong>: <code>std::cout</code> is \"the cout from the standard library\".</li><li><code>&lt;&lt;</code> sends values to the output stream, and can be chained.</li><li>Compile with <code>c++ -std=c++20 -Wall -Wextra -o main main.cpp</code>, then run <code>./main</code>.</li></ul>",
"ex": "#include <iostream>\n\nint main() {\n    std::cout << \"Hello, Nigel!\\n\";\n    std::cout << \"C++ compiles to native code. \" << \"Outputs chain with <<.\\n\";\n    std::cout << 6 * 7 << \" is the answer\\n\";\n}",
"task": "<p>Print exactly two lines: <code>I am learning C++</code> and <code>Version C++20</code>, using <code>std::cout</code> and chaining <code>&lt;&lt;</code> at least once (for example the number 20).</p>",
"st": "#include <iostream>\n\nint main() {\n    // print two lines\n}",
"ck": "assert(/std::cout/.test(code), \"Use std::cout.\");\nassert((code.match(/<</g) || []).length >= 3, \"Chain << at least once.\");\nassert(out.trim() === \"I am learning C++\\nVersion C++20\", \"Print exactly:\\nI am learning C++\\nVersion C++20\");",
"h": "std::cout << \"Version C++\" << 20 << \"\\n\";",
"s": "#include <iostream>\n\nint main() {\n    std::cout << \"I am learning C++\\n\";\n    std::cout << \"Version C++\" << 20 << \"\\n\";\n}",
"deeper": "<p>C++ follows the \"zero-overhead principle\": what you don't use, you don't pay for, and what you do use couldn't be hand-coded better. That's why it's chosen where both speed and abstraction matter.</p>\n<p><code>std::endl</code> prints a newline <em>and</em> flushes the stream, which is slow in loops; <code>\"\\n\"</code> is the usual choice.</p>\n<p>Avoid <code>using namespace std;</code> in real code: it pulls hundreds of names into your program and can cause clashes. This course writes <code>std::</code> explicitly.</p>",
"terms": [
[
"namespace",
"A named scope grouping related names, like std."
],
[
"std",
"cout :: The standard output stream."
],
[
"stream insertion",
"Sending values to a stream with <<."
],
[
"modern C++",
"C++11 and later style: RAII, standard containers, no manual memory."
]
],
"mistakes": [
"Forgetting #include <iostream>.",
"using namespace std; in headers.",
"std::endl in tight loops."
],
"recap": [
"int main() is the entry point.",
"std::cout << value << ... ;",
"\"\\n\" ends a line.",
"Compile with -std=c++20."
],
"qs": [
{
"q": "What's printed?",
"w": "1 + 2 is computed first.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    std::cout << \"a\" << 1 + 2 << \"b\\n\";\n}",
"a": "a3b"
},
{
"q": "Who created C++?",
"w": "At Bell Labs, from 1979.",
"o": [
"Bjarne Stroustrup",
"Dennis Ritchie",
"James Gosling"
],
"a": 0
},
{
"q": "What does std:: mean in std::cout?",
"w": "Namespaces group names.",
"o": [
"It's in the standard library namespace",
"It's a pointer",
"It's a comment"
],
"a": 0
},
{
"q": "Which header provides std::cout?",
"w": "Input/output streams.",
"a": [
"iostream",
"<iostream>"
]
},
{
"q": "What's the difference between \"\\n\" and std::endl?",
"w": "Flushing is slow.",
"o": [
"std::endl also flushes the stream",
"No difference",
"\"\\n\" doesn't end the line"
],
"a": 0
},
{
"q": "Which C++ standard does this course use?",
"w": "-std=c++20.",
"o": [
"C++20",
"C++98",
"C++03"
],
"a": 0
}
],
"exOut": "Hello, Nigel!\nC++ compiles to native code. Outputs chain with <<.\n42 is the answer"
},
{
"t": "Variables, types and initialisation",
"m": 14,
"b": "<p>C++ is statically typed: each variable has a fixed type.</p>\n<pre><code>int quantity{3};            // brace initialisation (preferred)\ndouble price = 4.49;        // = also works\nchar grade{'A'};\nbool in_stock{true};\nlong long views{9'000'000'000};   // ' separates digits\nauto total = quantity * price;    // auto: the compiler deduces double</code></pre>\n<ul><li><strong>Brace initialisation</strong> <code>{}</code> refuses <strong>narrowing</strong> conversions that lose data: <code>int n{4.7};</code> is a compile error, while <code>int n = 4.7;</code> silently becomes 4.</li><li><code>int x{};</code> initialises to zero. Uninitialised locals hold garbage, as in C.</li><li><code>auto</code> saves typing when the type is obvious from the initialiser; the variable still has one fixed type.</li><li>Fixed-width types live in <code>&lt;cstdint&gt;</code>: <code>std::int32_t</code>, <code>std::uint8_t</code>.</li></ul>",
"ex": "#include <iostream>\n#include <cstdint>\n\nint main() {\n    int quantity{3};\n    double price{4.49};\n    char grade{'A'};\n    bool in_stock{true};\n    long long views{9'000'000'000};\n    auto total = quantity * price;\n    int zero{};\n    std::cout << quantity << \" x \" << price << \" = \" << total << \"\\n\";\n    std::cout << \"grade \" << grade << \", in stock \" << in_stock << \" (\" << std::boolalpha << in_stock << \")\\n\";\n    std::cout << \"views \" << views << \", zero \" << zero << \"\\n\";\n    std::cout << \"sizes: int \" << sizeof(int) << \", double \" << sizeof(double) << \", int64_t \" << sizeof(std::int64_t) << \"\\n\";\n    int truncated = 4.7;            // allowed, silently truncates (and -Wall may warn)\n    std::cout << \"int = 4.7 gives \" << truncated << \"\\n\";\n}",
"task": "<p>Declare with brace initialisation: <code>int deliveries{14}</code>, <code>double miles{38.5}</code>, <code>bool rush{false}</code>, and <code>auto per_delivery = miles / deliveries</code>. Print <code>14 deliveries, 38.5 miles, rush false</code> (use <code>std::boolalpha</code>) and <code>2.75 miles each</code>.</p>",
"st": "#include <iostream>\n\nint main() {\n\n}",
"ck": "assert(/int\\s+deliveries\\s*\\{\\s*14\\s*\\}/.test(code) && /double\\s+miles\\s*\\{\\s*38\\.5\\s*\\}/.test(code) && /bool\\s+rush\\s*\\{\\s*false\\s*\\}/.test(code), \"Use brace initialisation for deliveries, miles and rush.\");\nassert(/auto\\s+per_delivery\\s*=/.test(code), \"Use auto for per_delivery.\");\nassert(/boolalpha/.test(code), \"Use std::boolalpha.\");\nassert(out.trim() === \"14 deliveries, 38.5 miles, rush false\\n2.75 miles each\", \"Print the two lines exactly.\");",
"h": "std::cout << std::boolalpha << deliveries << \" deliveries, \" << miles << \" miles, rush \" << rush << \"\\n\";",
"s": "#include <iostream>\n\nint main() {\n    int deliveries{14};\n    double miles{38.5};\n    bool rush{false};\n    auto per_delivery = miles / deliveries;\n    std::cout << std::boolalpha << deliveries << \" deliveries, \" << miles << \" miles, rush \" << rush << \"\\n\";\n    std::cout << per_delivery << \" miles each\\n\";\n}",
"deeper": "<p>C++ has many initialisation syntaxes for historical reasons (<code>=</code>, <code>()</code>, <code>{}</code>). Brace (\"uniform\") initialisation, from C++11, works everywhere and catches narrowing, so it's the modern default; the main exception is containers like <code>std::vector</code>, where <code>{}</code> means \"these elements\" (Level 1).</p>\n<p><code>std::cout</code> prints doubles with up to 6 significant digits by default, which is why 2.75 prints cleanly; Level 0's formatting lesson controls this precisely.</p>\n<p><code>std::boolalpha</code> is a stream <em>manipulator</em>: it changes how later bools print, and stays in effect until reset with <code>std::noboolalpha</code>.</p>",
"terms": [
[
"brace initialisation",
"Initialising with {}, which rejects narrowing."
],
[
"narrowing conversion",
"A conversion that can lose information, like double to int."
],
[
"auto",
"Lets the compiler deduce a variable's type from its initialiser."
],
[
"manipulator",
"A stream modifier like std::boolalpha."
]
],
"mistakes": [
"Uninitialised local variables.",
"Expecting auto to change type later.",
"Silent truncation with = instead of {}."
],
"recap": [
"Prefer int x{value};",
"{} rejects narrowing; x{} is zero.",
"auto deduces from the initialiser.",
"<cstdint> for exact sizes."
],
"qs": [
{
"q": "What happens with int n{4.7};?",
"w": "Braces reject narrowing.",
"o": [
"A compile error: narrowing",
"n becomes 4",
"n becomes 5"
],
"a": 0
},
{
"q": "What's printed?",
"w": "a is 0; c is the double 5.0, printed as 5.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    int a{};\n    double b{2.5};\n    auto c = a + b * 2;\n    std::cout << c << \"\\n\";\n}",
"a": "5"
},
{
"q": "What type does auto deduce for auto x = 7 / 2;?",
"w": "Integer division of ints.",
"a": "int"
},
{
"q": "What's printed?",
"w": "boolalpha applies from then on.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    std::cout << true << \" \" << std::boolalpha << true << \"\\n\";\n}",
"a": "1 true"
},
{
"q": "What does the ' in 1'000'000 do?",
"w": "C++14.",
"o": [
"Nothing: it's a digit separator for readability",
"Marks a char",
"Makes it a string"
],
"a": 0
},
{
"q": "Which header provides std::int32_t?",
"w": "C++ versions of C headers start with c.",
"o": [
"<cstdint>",
"<iostream>",
"<string>"
],
"a": 0
}
],
"exOut": "3 x 4.49 = 13.47\ngrade A, in stock 1 (true)\nviews 9000000000, zero 0\nsizes: int 4, double 8, int64_t 8\nint = 4.7 gives 4"
},
{
"t": "Arithmetic, conversions and formatting",
"m": 14,
"b": "<p>Arithmetic works as in C: <code>int / int</code> truncates, <code>%</code> is the remainder, mixing an int with a double gives a double. Signed overflow is undefined behaviour.</p>\n<p>Conversions: write explicit conversions with <code>static_cast&lt;T&gt;(x)</code>, which is searchable and only allows sensible conversions (unlike C's <code>(T)x</code>):</p>\n<pre><code>double avg = static_cast&lt;double&gt;(total) / count;</code></pre>\n<p><strong>std::format</strong> (C++20, header <code>&lt;format&gt;</code>) builds formatted strings with <code>{}</code> placeholders, type-safe and much clearer than stream manipulators:</p>\n<pre><code>std::cout &lt;&lt; std::format(\"{} x {} = ${:.2f}\\n\", qty, name, total);\nstd::format(\"{:&gt;8}\", s)    // right-align in 8   {:&lt;8} left   {:^8} centre\nstd::format(\"{:05}\", 42)   // 00042              {:x} hex     {:,} not in C++20</code></pre>",
"ex": "#include <iostream>\n#include <format>\n\nint main() {\n    int total = 17, count = 5;\n    std::cout << total / count << \" remainder \" << total % count << \"\\n\";\n    std::cout << \"exact: \" << static_cast<double>(total) / count << \"\\n\";\n    std::cout << std::format(\"{} items at ${:.2f} = ${:.2f}\\n\", 3, 4.49, 3 * 4.49);\n    std::cout << std::format(\"[{:>6}] [{:<6}] [{:^6}] [{:06}]\\n\", \"ab\", \"cd\", \"ef\", 42);\n    std::cout << std::format(\"hex {:x}, binary {:b}, {:.1f}%\\n\", 255, 10, 37.25);\n    int cents = 1347;\n    std::cout << std::format(\"${}.{:02}\\n\", cents / 100, cents % 100);\n}",
"task": "<p>A shift lasted <code>int minutes = 457</code> and earned <code>int tips_cents = 6125</code> over <code>int orders = 11</code>. Using <code>std::format</code>, print <code>7h 37m</code>, <code>average tip $5.57</code> (use <code>static_cast&lt;double&gt;</code> and <code>{:.2f}</code>) and the table line <code>|  orders|   11|</code> (the word right-aligned in 8, the number in 5).</p>",
"st": "#include <iostream>\n#include <format>\n\nint main() {\n    int minutes = 457;\n    int tips_cents = 6125;\n    int orders = 11;\n\n}",
"ck": "assert(/std::format/.test(code), \"Use std::format.\");\nassert(/static_cast\\s*<\\s*double\\s*>/.test(code), \"Convert with static_cast<double>.\");\nassert(out.trim() === \"7h 37m\\naverage tip $5.57\\n|  orders|   11|\", \"Check the three lines.\");",
"h": "std::format(\"|{:>8}|{:>5}|\\n\", \"orders\", orders)",
"s": "#include <iostream>\n#include <format>\n\nint main() {\n    int minutes = 457;\n    int tips_cents = 6125;\n    int orders = 11;\n    std::cout << std::format(\"{}h {}m\\n\", minutes / 60, minutes % 60);\n    std::cout << std::format(\"average tip ${:.2f}\\n\", static_cast<double>(tips_cents) / orders / 100);\n    std::cout << std::format(\"|{:>8}|{:>5}|\\n\", \"orders\", orders);\n}",
"deeper": "<p>std::format checks format strings at compile time when they're literals: <code>std::format(\"{:d}\", \"text\")</code> is a compile error, unlike printf's undefined behaviour. C++23 adds <code>std::print</code> and <code>std::println</code> to print directly.</p>\n<p>std::format grew out of the open-source {fmt} library by Victor Zverovich, inspired by Python's format strings.</p>\n<p>C++ has four named casts: <code>static_cast</code> (ordinary conversions), <code>const_cast</code> (remove const), <code>reinterpret_cast</code> (reinterpret bits, dangerous) and <code>dynamic_cast</code> (checked downcasts in class hierarchies, Level 4). Their verbosity is deliberate: casts deserve attention.</p>",
"terms": [
[
"static_cast",
"A checked, explicit conversion between related types."
],
[
"std",
"format :: Builds a string from a format with {} placeholders (C++20)."
],
[
"format spec",
"The part after : in {}, like {:>8} or {:.2f}."
],
[
"integer division",
"Division of ints that discards the fraction."
]
],
"mistakes": [
"Casting after the division instead of before.",
"Using C-style casts in C++.",
"Mismatched placeholders and arguments."
],
"recap": [
"int / int truncates; cast first.",
"static_cast<T>(x) for conversions.",
"std::format(\"{}\", x) with alignment, width and precision.",
"Money as integer cents."
],
"qs": [
{
"q": "What's printed?",
"w": "Width 4 right, width 4 left, zero-padded 3.",
"p": 1,
"c": "#include <iostream>\n#include <format>\nint main() {\n    std::cout << std::format(\"[{:>4}|{:<4}|{:03}]\\n\", 7, 8, 9);\n}",
"a": "[   7|8   |009]"
},
{
"q": "Which header provides std::format?",
"w": "C++20.",
"a": [
"<format>",
"format"
]
},
{
"q": "What's printed?",
"w": "Truncation in both int cases.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    std::cout << 9 / 2 << \" \" << 9 / 2.0 << \" \" << static_cast<int>(2.9) << \"\\n\";\n}",
"a": "4 4.5 2"
},
{
"q": "Why prefer static_cast over (double) x?",
"w": "Named casts show intent.",
"o": [
"It's explicit, searchable and refuses unrelated conversions",
"It's faster",
"C casts don't compile in C++"
],
"a": 0
},
{
"q": "What does {:.2f} do?",
"w": "Precision.",
"o": [
"Prints a floating-point value with 2 decimals",
"Prints 2 characters",
"Pads to width 2"
],
"a": 0
},
{
"q": "Which library inspired std::format?",
"w": "By Victor Zverovich.",
"o": [
"{fmt}",
"printf",
"Boost.Python"
],
"a": 0
}
],
"exOut": "3 remainder 2\nexact: 3.4\n3 items at $4.49 = $13.47\n[    ab] [cd    ] [  ef  ] [000042]\nhex ff, binary 1010, 37.2%\n$13.47"
},
{
"t": "std::string",
"m": 14,
"b": "<p><code>std::string</code> (header <code>&lt;string&gt;</code>) is a real string type that manages its own memory: no terminators to forget, no buffer sizes.</p>\n<pre><code>std::string name{\"Nigel\"};\nname += \" Rhoden\";                 // append\nname.size()                        // length\nname[0], name.at(0)                // characters (at checks bounds and throws)\nname.substr(0, 5)                  // \"Nigel\"\nname.find(\"Rho\")                   // index, or std::string::npos if absent\nname == \"Nigel Rhoden\"             // == compares contents\nname.empty(), name.clear(), name.insert(...), name.replace(...)\nstd::to_string(42), std::stoi(\"42\"), std::stod(\"4.49\")</code></pre>\n<ul><li>Strings copy by value: <code>auto copy = name;</code> is independent.</li><li><code>name.starts_with(\"Ni\")</code> and <code>ends_with</code> are C++20.</li><li>String literals like <code>\"hi\"</code> are still C arrays; <code>\"hi\"s</code> (with <code>using namespace std::string_literals;</code>) makes a std::string.</li></ul>",
"ex": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string name{\"Nigel\"};\n    name += \" Rhoden\";\n    std::cout << name << \" has \" << name.size() << \" characters\\n\";\n    std::cout << \"first name: \" << name.substr(0, name.find(' ')) << \"\\n\";\n    std::string copy = name;\n    copy[0] = 'n';\n    std::cout << name << \" / \" << copy << \" / equal? \" << (name == copy) << \"\\n\";\n    std::string sku{\"PB-12\"};\n    std::cout << sku.starts_with(\"PB\") << \" \" << sku.ends_with(\"13\") << \"\\n\";\n    auto pos = sku.find('-');\n    int number = std::stoi(sku.substr(pos + 1));\n    std::cout << \"number part + 1 = \" << number + 1 << \"\\n\";\n    std::cout << (sku.find(\"XYZ\") == std::string::npos ? \"XYZ not found\" : \"found\") << \"\\n\";\n    std::cout << \"label: \" + sku + \" x\" + std::to_string(3) << \"\\n\";\n}",
"task": "<p>Write <code>std::string initials(const std::string&amp; full)</code> returning the first letter of each space-separated word, uppercased (use <code>std::toupper</code> from <code>&lt;cctype&gt;</code>), and <code>std::string mask_card(const std::string&amp; digits)</code> that replaces every character except the last four with <code>*</code>. Print <code>NAR</code> for <code>\"nigel a rhoden\"</code> and <code>************4417</code> for <code>\"4000123456784417\"</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <cctype>\n\nint main() {\n\n}",
"ck": "assert(/std::string\\s+initials\\s*\\(\\s*const\\s+std::string\\s*&\\s*full\\s*\\)/.test(code), \"Write std::string initials(const std::string& full).\");\nassert(/std::string\\s+mask_card\\s*\\(\\s*const\\s+std::string\\s*&\\s*digits\\s*\\)/.test(code), \"Write std::string mask_card(const std::string& digits).\");\nassert(out.trim() === \"NAR\\n************4417\", \"Print NAR then ************4417.\");",
"h": "mask_card: std::string out(digits.size() - 4, '*'); return out + digits.substr(digits.size() - 4);",
"s": "#include <iostream>\n#include <string>\n#include <cctype>\n\nstd::string initials(const std::string& full) {\n    std::string out;\n    for (std::size_t i = 0; i < full.size(); i++) {\n        if (full[i] != ' ' && (i == 0 || full[i - 1] == ' ')) {\n            out += static_cast<char>(std::toupper(static_cast<unsigned char>(full[i])));\n        }\n    }\n    return out;\n}\n\nstd::string mask_card(const std::string& digits) {\n    if (digits.size() <= 4) return digits;\n    return std::string(digits.size() - 4, '*') + digits.substr(digits.size() - 4);\n}\n\nint main() {\n    std::cout << initials(\"nigel a rhoden\") << \"\\n\";\n    std::cout << mask_card(\"4000123456784417\") << \"\\n\";\n}",
"deeper": "<p><code>const std::string&amp;</code> is a <strong>reference</strong> to a constant string: the function reads the caller's string without copying it. Level 1 explains references fully; for now, use it for string parameters you only read.</p>\n<p>Short strings are stored inside the string object itself (\"small string optimisation\", typically up to 15 or 22 characters), so most strings in practice never touch the heap.</p>\n<p><code>std::string(n, c)</code> makes n copies of a character. Note the parentheses: <code>std::string{n, c}</code> would try to make a two-character string from the values n and c.</p>",
"terms": [
[
"std",
"string :: The standard library's resizable string type."
],
[
"npos",
"The value find returns when nothing is found."
],
[
"substr",
"Copies part of a string: substr(start, length)."
],
[
"small string optimisation",
"Storing short strings inside the object, avoiding the heap."
]
],
"mistakes": [
"Comparing find's result with -1 instead of npos.",
"Using [] past the end (no check; use at() for checking).",
"std::string{n, c} when you meant (n, c)."
],
"recap": [
"std::string manages its own memory.",
"+, +=, size, substr, find, ==.",
"starts_with/ends_with (C++20).",
"stoi/stod/to_string convert."
],
"qs": [
{
"q": "What's printed?",
"w": "Start 2, length 3.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string s{\"delivery\"};\n    std::cout << s.substr(2, 3) << \" \" << s.size() << \"\\n\";\n}",
"a": "liv 8"
},
{
"q": "What does find return when the text isn't present?",
"w": "Compare with npos.",
"o": [
"std::string::npos",
"-1 as an int",
"0"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Copies are independent; < compares alphabetically.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string a{\"cat\"};\n    std::string b = a;\n    b += \"s\";\n    std::cout << a << \" \" << b << \" \" << (a < b) << \"\\n\";\n}",
"a": "cat cats 1"
},
{
"q": "Which member function checks bounds and throws on a bad index?",
"w": "[] doesn't check.",
"a": [
"at",
".at()"
]
},
{
"q": "What's printed?",
"w": "Number then string concatenation.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::cout << std::stoi(\"42\") + 1 << \" \" << std::to_string(7) + \"8\" << \"\\n\";\n}",
"a": "43 78"
},
{
"q": "What does std::string(3, 'x') create?",
"w": "n copies of a character.",
"o": [
"\"xxx\"",
"\"3x\"",
"A string of length 2"
],
"a": 0
}
],
"exOut": "Nigel Rhoden has 12 characters\nfirst name: Nigel\nNigel Rhoden / nigel Rhoden / equal? 0\n1 0\nnumber part + 1 = 13\nXYZ not found\nlabel: PB-12 x3"
},
{
"t": "Decisions: if, switch and the conditional operator",
"m": 12,
"b": "<p>Comparisons and logic are as in C: <code>== != &lt; &gt; &lt;= &gt;=</code>, <code>&amp;&amp; || !</code>, with short-circuiting, and the ternary <code>cond ? a : b</code>. C++ adds:</p>\n<ul><li>A real <code>bool</code> type with <code>true</code>/<code>false</code>.</li><li><strong>if with initialiser</strong> (C++17): <code>if (auto pos = s.find('-'); pos != std::string::npos) { ... }</code> keeps the variable scoped to the if.</li><li><code>switch</code> works on integers, chars and enums (not strings); C++17's <code>[[fallthrough]];</code> marks intended fall-through.</li><li>Strings compare with <code>==</code> and <code>&lt;</code> (contents, not addresses).</li></ul>\n<p>As in C, always use braces, never write <code>if (x = 5)</code>, and don't compare doubles with <code>==</code>.</p>",
"ex": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string codes[] = {\"PB-12\", \"OAT1\", \"TEA-9\"};\n    for (const auto& code : codes) {\n        if (auto dash = code.find('-'); dash != std::string::npos) {\n            std::cout << code << \": prefix \" << code.substr(0, dash) << \"\\n\";\n        } else {\n            std::cout << code << \": no dash\\n\";\n        }\n    }\n    char status = 'O';\n    switch (status) {\n        case 'P': std::cout << \"placed\\n\"; break;\n        case 'O': std::cout << \"out for delivery\\n\"; break;\n        case 'D': std::cout << \"delivered\\n\"; break;\n        default: std::cout << \"unknown\\n\";\n    }\n    int total = 4200;\n    std::string shipping = total >= 5000 ? \"free\" : total >= 2500 ? \"$2.99\" : \"$5.99\";\n    std::cout << \"shipping \" << shipping << \", member pricing \" << std::boolalpha << (total > 4000 && status != 'D') << \"\\n\";\n}",
"task": "<p>Write <code>std::string tier(int points)</code>: under 500 → <code>\"Bronze\"</code>, under 2000 → <code>\"Silver\"</code>, under 5000 → <code>\"Gold\"</code>, otherwise <code>\"Platinum\"</code>; negative points → <code>\"invalid\"</code>. Then write <code>int discount_pct(const std::string&amp; t)</code> returning 0, 5, 10, 15 for the tiers (and 0 otherwise). For each point balance in the starter print <code>120 Bronze 0%</code> and so on.</p>",
"st": "#include <iostream>\n#include <string>\n\nint main() {\n    int balances[] = {120, 1999, 2000, 7300, -4};\n\n}",
"ck": "assert(/std::string\\s+tier\\s*\\(\\s*int\\s+points\\s*\\)/.test(code), \"Write std::string tier(int points).\");\nassert(/int\\s+discount_pct\\s*\\(\\s*const\\s+std::string\\s*&\\s*t\\s*\\)/.test(code), \"Write int discount_pct(const std::string& t).\");\nassert(out.trim() === \"120 Bronze 0%\\n1999 Silver 5%\\n2000 Gold 10%\\n7300 Platinum 15%\\n-4 invalid 0%\", \"Check the five lines.\");",
"h": "if (t == \"Silver\") return 5; ...",
"s": "#include <iostream>\n#include <string>\n\nstd::string tier(int points) {\n    if (points < 0) return \"invalid\";\n    if (points < 500) return \"Bronze\";\n    if (points < 2000) return \"Silver\";\n    if (points < 5000) return \"Gold\";\n    return \"Platinum\";\n}\n\nint discount_pct(const std::string& t) {\n    if (t == \"Silver\") return 5;\n    if (t == \"Gold\") return 10;\n    if (t == \"Platinum\") return 15;\n    return 0;\n}\n\nint main() {\n    int balances[] = {120, 1999, 2000, 7300, -4};\n    for (int b : balances) {\n        std::string t = tier(b);\n        std::cout << b << \" \" << t << \" \" << discount_pct(t) << \"%\\n\";\n    }\n}",
"deeper": "<p>Comparing strings is slower than comparing integers, and a typo (\"Siver\") silently falls into the default. Level 0's enum class lesson shows the type-safe alternative: <code>enum class Tier { Bronze, Silver, Gold, Platinum }</code>.</p>\n<p>The if-with-initialiser form limits a variable's scope to exactly where it's needed, which reduces bugs in long functions; <code>switch</code> has the same form.</p>\n<p>C++20 added <code>[[likely]]</code> and <code>[[unlikely]]</code> attributes for branches, hints to the optimiser for hot code paths.</p>",
"terms": [
[
"if with initialiser",
"if (init; condition), scoping a variable to the if."
],
[
"ternary operator",
"cond ? a : b."
],
[
"short-circuit",
"&& and || skip the right side when the result is known."
],
[
"[[fallthrough]]",
"Marks intended fall-through in a switch."
]
],
"mistakes": [
"= instead of ==.",
"Switching on strings (not allowed).",
"Overlapping or misordered ranges in else-if chains."
],
"recap": [
"if / else if / else; braces always.",
"if (init; cond) for scoped helpers.",
"switch for integers, chars, enums.",
"std::string compares with ==."
],
"qs": [
{
"q": "What's printed?",
"w": "Contents are compared.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string a{\"apple\"}, b{\"banana\"};\n    std::cout << (a < b) << (a == \"apple\") << \"\\n\";\n}",
"a": "11"
},
{
"q": "Can you switch on a std::string?",
"w": "Only integral and enum types.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Short-circuit.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    int n = 0;\n    if (n != 0 && 10 / n > 1) std::cout << \"big\\n\"; else std::cout << \"safe\\n\";\n}",
"a": "safe"
},
{
"q": "Which C++17 feature scopes a variable to an if statement?",
"w": "if (auto x = f(); x > 0).",
"o": [
"if with initialiser",
"switch with default",
"constexpr if only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Chained conditional.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    int t = 72;\n    std::cout << (t >= 90 ? \"A\" : t >= 70 ? \"C\" : \"F\") << \"\\n\";\n}",
"a": "C"
},
{
"q": "Which attribute marks intended fall-through in a switch?",
"w": "C++17.",
"a": "[[fallthrough]]"
}
],
"exOut": "PB-12: prefix PB\nOAT1: no dash\nTEA-9: prefix TEA\nout for delivery\nshipping $2.99, member pricing true"
},
{
"t": "Loops and range-for",
"m": 14,
"b": "<p>C++ has C's <code>while</code>, <code>do</code>/<code>while</code> and <code>for</code> loops, plus the <strong>range-based for</strong> loop, the everyday way to visit every element of a container, array or string:</p>\n<pre><code>for (int s : sales) total += s;                   // copy of each element\nfor (const auto&amp; name : names) std::cout &lt;&lt; name;  // read-only reference, no copy\nfor (auto&amp; price : prices) price *= 2;              // reference: modifies the elements\nfor (char c : word) ...</code></pre>\n<ul><li>Use <code>const auto&amp;</code> for reading elements that are expensive to copy (strings, structs), <code>auto&amp;</code> to modify them.</li><li><code>break</code> and <code>continue</code> work as in C.</li><li>Use an index loop when you need the position; C++20 also allows an initialiser in range-for: <code>for (int i = 0; auto x : v)</code>.</li></ul>",
"ex": "#include <iostream>\n#include <string>\n\nint main() {\n    int sales[] = {12, 15, 9, 20, 18};\n    int total = 0;\n    for (int s : sales) total += s;\n    std::cout << \"total \" << total << \"\\n\";\n\n    double prices[] = {1.0, 2.5, 4.0};\n    for (auto& p : prices) p *= 1.1;\n    for (const auto& p : prices) std::cout << p << \" \";\n    std::cout << \"\\n\";\n\n    std::string word{\"delivery\"};\n    int vowels = 0;\n    for (char c : word) {\n        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;\n    }\n    std::cout << vowels << \" vowels\\n\";\n\n    for (int i = 0; auto s : sales) {\n        if (s < 10) {\n            std::cout << \"slow day at index \" << i << \"\\n\";\n            break;\n        }\n        ++i;\n    }\n}",
"task": "<p>Given the week's order counts, use range-for loops to compute the total and the maximum, double every count in place (it's a promotion week forecast), and print the doubled counts separated by spaces. Then use a <code>while</code> loop to find how many weeks of 10% growth (starting from 100 orders, multiplying as a double) it takes to reach at least 200: print <code>total 74, best 20</code>, <code>forecast: 24 30 18 40 36</code>, <code>8 weeks to double</code>.</p>",
"st": "#include <iostream>\n\nint main() {\n    int week[] = {12, 15, 9, 20, 18};\n\n}",
"ck": "assert(/for\\s*\\(\\s*(const\\s+)?(int|auto)\\s*&?\\s*\\w+\\s*:\\s*week\\s*\\)/.test(code), \"Use range-for loops over week.\");\nassert(/for\\s*\\(\\s*(int|auto)\\s*&\\s*\\w+\\s*:\\s*week\\s*\\)/.test(code), \"Double the counts in place with a reference (auto& or int&).\");\nassert(/while\\s*\\(/.test(code), \"Use a while loop for the growth question.\");\nassert(out.trim() === \"total 74, best 20\\nforecast: 24 30 18 40 36\\n8 weeks to double\", \"Check the three lines.\");",
"h": "double orders = 100; int weeks = 0; while (orders < 200) { orders *= 1.1; weeks++; }",
"s": "#include <iostream>\n\nint main() {\n    int week[] = {12, 15, 9, 20, 18};\n    int total = 0, best = week[0];\n    for (int w : week) {\n        total += w;\n        if (w > best) best = w;\n    }\n    std::cout << \"total \" << total << \", best \" << best << \"\\n\";\n    for (auto& w : week) w *= 2;\n    std::cout << \"forecast:\";\n    for (int w : week) std::cout << \" \" << w;\n    std::cout << \"\\n\";\n    double orders = 100;\n    int weeks = 0;\n    while (orders < 200) {\n        orders *= 1.1;\n        weeks++;\n    }\n    std::cout << weeks << \" weeks to double\\n\";\n}",
"deeper": "<p>Range-for works with anything that has <code>begin()</code> and <code>end()</code>: arrays, strings, every standard container, and your own types (Level 3). The compiler rewrites it into an iterator loop.</p>\n<p>The \"rule of 72\" estimates doubling time: 72 / 10 = 7.2 periods at 10% growth, and the exact answer rounds up to 8.</p>\n<p>Writing <code>for (auto x : v)</code> where elements are large copies each one; profilers often find this in real codebases. <code>const auto&amp;</code> is the safe default for reading.</p>",
"terms": [
[
"range-based for",
"for (element : range), visiting every element."
],
[
"reference",
"An alias for an existing variable (auto&)."
],
[
"iterator",
"An object pointing into a container, used by range-for underneath."
]
],
"mistakes": [
"for (auto x : v) when modification was intended.",
"Copying large elements in read-only loops.",
"Modifying a container's size while range-for iterates it."
],
"recap": [
"for (auto x : range) copies.",
"for (const auto& x : range) reads.",
"for (auto& x : range) modifies.",
"while/do/for and break/continue as in C."
],
"qs": [
{
"q": "What's printed?",
"w": "x was a copy.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    int a[] = {1, 2, 3};\n    for (auto x : a) x *= 10;\n    std::cout << a[0] << \"\\n\";\n}",
"a": "1"
},
{
"q": "What's printed?",
"w": "References modify the elements.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    int a[] = {1, 2, 3};\n    for (auto& x : a) x *= 10;\n    std::cout << a[0] + a[2] << \"\\n\";\n}",
"a": "40"
},
{
"q": "Which loop form reads strings without copying them?",
"w": "A const reference.",
"o": [
"for (const auto& s : names)",
"for (auto s : names)",
"for (auto* s : names)"
],
"a": 0
},
{
"q": "What does a range-for need from the thing it loops over?",
"w": "Iterators underneath.",
"o": [
"begin() and end()",
"A size() function only",
"To be an array"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two dashes.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nint main() {\n    int n = 0;\n    for (char c : std::string{\"a-b-c\"}) if (c == '-') n++;\n    std::cout << n << \"\\n\";\n}",
"a": "2"
},
{
"q": "What's the name for an alias to an existing variable?",
"w": "Declared with &.",
"a": "reference"
}
],
"exOut": "total 74\n1.1 2.75 4.4 \n3 vowels\nslow day at index 2"
},
{
"t": "const, constexpr and enum class",
"m": 12,
"b": "<ul><li><code>const</code>: the value can't change after initialisation. Use it by default for values that don't need to change.</li><li><code>constexpr</code>: the value (or function result) is computed at <strong>compile time</strong>. Use for true constants: <code>constexpr int max_items = 50;</code>, <code>constexpr double tax_rate = 0.0725;</code>. A <code>constexpr</code> function can run at compile time when its inputs are known then.</li><li><code>enum class</code> (scoped enumeration) replaces C enums: names don't leak into the surrounding scope, and values don't silently convert to int.</li></ul>\n<pre><code>enum class Size { Small, Medium, Large };\nSize s = Size::Large;\n// int n = s;                         // error: no implicit conversion\nint n = static_cast&lt;int&gt;(s);       // explicit: 2</code></pre>\n<p>Modern C++ avoids <code>#define</code> for constants and enums entirely: typed, scoped alternatives exist for both.</p>",
"ex": "#include <iostream>\n#include <string>\n\nconstexpr int square(int x) { return x * x; }\nconstexpr int max_items = 50;\nconstexpr int grid = square(8);        // computed by the compiler\n\nenum class Status { Placed, OutForDelivery, Delivered, Cancelled };\n\nstd::string to_string(Status s) {\n    switch (s) {\n        case Status::Placed: return \"placed\";\n        case Status::OutForDelivery: return \"out for delivery\";\n        case Status::Delivered: return \"delivered\";\n        case Status::Cancelled: return \"cancelled\";\n    }\n    return \"?\";\n}\n\nint main() {\n    const int ordered = 12;\n    static_assert(grid == 64, \"checked at compile time\");\n    std::cout << \"max \" << max_items << \", grid \" << grid << \", ordered \" << ordered << \"\\n\";\n    Status s = Status::OutForDelivery;\n    std::cout << to_string(s) << \" (value \" << static_cast<int>(s) << \")\\n\";\n    s = Status::Delivered;\n    std::cout << (s == Status::Delivered ? \"done\" : \"pending\") << \"\\n\";\n}",
"task": "<p>Define <code>enum class Plan { Basic, Plus, Pro };</code>, a <code>constexpr int price_cents(Plan p)</code> (999, 1499, 2499) and <code>constexpr int yearly(Plan p)</code> (12 months with 2 free: price × 10). Add a <code>static_assert</code> that <code>yearly(Plan::Pro) == 24990</code>. Print each plan's name (write <code>std::string name(Plan)</code>), monthly and yearly prices with std::format: <code>Basic $9.99/mo $99.90/yr</code> and so on.</p>",
"st": "#include <iostream>\n#include <string>\n#include <format>\n\nint main() {\n    Plan plans[] = {Plan::Basic, Plan::Plus, Plan::Pro};\n\n}",
"ck": "assert(/enum\\s+class\\s+Plan\\s*\\{\\s*Basic\\s*,\\s*Plus\\s*,\\s*Pro\\s*\\}/.test(code), \"Declare enum class Plan { Basic, Plus, Pro }.\");\nassert(/constexpr\\s+int\\s+price_cents\\s*\\(\\s*Plan\\s+p\\s*\\)/.test(code) && /constexpr\\s+int\\s+yearly\\s*\\(\\s*Plan\\s+p\\s*\\)/.test(code), \"Write constexpr price_cents and yearly.\");\nassert(/static_assert\\s*\\(\\s*yearly\\s*\\(\\s*Plan::Pro\\s*\\)\\s*==\\s*24990/.test(code), \"Add static_assert(yearly(Plan::Pro) == 24990).\");\nassert(out.trim() === \"Basic $9.99/mo $99.90/yr\\nPlus $14.99/mo $149.90/yr\\nPro $24.99/mo $249.90/yr\", \"Check the three lines.\");",
"h": "std::format(\"{} ${}.{:02}/mo ${}.{:02}/yr\\n\", name(p), m / 100, m % 100, y / 100, y % 100)",
"s": "#include <iostream>\n#include <string>\n#include <format>\n\nenum class Plan { Basic, Plus, Pro };\n\nconstexpr int price_cents(Plan p) {\n    switch (p) {\n        case Plan::Basic: return 999;\n        case Plan::Plus: return 1499;\n        case Plan::Pro: return 2499;\n    }\n    return 0;\n}\n\nconstexpr int yearly(Plan p) { return price_cents(p) * 10; }\n\nstatic_assert(yearly(Plan::Pro) == 24990);\n\nstd::string name(Plan p) {\n    switch (p) {\n        case Plan::Basic: return \"Basic\";\n        case Plan::Plus: return \"Plus\";\n        case Plan::Pro: return \"Pro\";\n    }\n    return \"?\";\n}\n\nint main() {\n    Plan plans[] = {Plan::Basic, Plan::Plus, Plan::Pro};\n    for (Plan p : plans) {\n        int m = price_cents(p), y = yearly(p);\n        std::cout << std::format(\"{} ${}.{:02}/mo ${}.{:02}/yr\\n\", name(p), m / 100, m % 100, y / 100, y % 100);\n    }\n}",
"deeper": "<p><code>static_assert</code> checks conditions at compile time: a failing one stops the build. Combined with constexpr functions, you can verify tables, sizes and formulas before the program ever runs.</p>\n<p>A <code>switch</code> over an enum class without <code>default</code> lets <code>-Wall</code> warn when you add a new enumerator and forget a case, the same safety idea as Java's sealed switches.</p>\n<p>C++20 adds <code>consteval</code> (must run at compile time) and <code>constinit</code>; C++26 is expected to add compile-time reflection, which would let code turn enum values into names automatically.</p>",
"terms": [
[
"const",
"A value that can't be changed after initialisation."
],
[
"constexpr",
"Evaluated at compile time when possible."
],
[
"enum class",
"A scoped enumeration without implicit int conversion."
],
[
"static_assert",
"A compile-time assertion."
]
],
"mistakes": [
"#define for constants in C++.",
"Plain enums leaking names into scope.",
"default cases that hide missing enumerators."
],
"recap": [
"const for values that don't change.",
"constexpr for compile-time constants and functions.",
"enum class with Name::Value.",
"static_assert checks at compile time."
],
"qs": [
{
"q": "When is a constexpr variable's value computed?",
"w": "Known to the compiler.",
"o": [
"At compile time",
"At run time on first use",
"When the program exits"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Continues from Green.",
"p": 1,
"c": "#include <iostream>\nenum class Color { Red, Green = 5, Blue };\nint main() {\n    std::cout << static_cast<int>(Color::Blue) << \"\\n\";\n}",
"a": "6"
},
{
"q": "Can an enum class value be assigned to an int without a cast?",
"w": "Use static_cast.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What happens if a static_assert fails?",
"w": "Compile-time check.",
"o": [
"The program doesn't compile",
"It throws at run time",
"It prints a warning"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Computed by the compiler.",
"p": 1,
"c": "#include <iostream>\nconstexpr int cube(int x) { return x * x * x; }\nint main() {\n    constexpr int c = cube(3);\n    std::cout << c + 1 << \"\\n\";\n}",
"a": "28"
},
{
"q": "How do you refer to Large in enum class Size?",
"w": "Scoped names.",
"a": "Size::Large"
}
],
"exOut": "max 50, grid 64, ordered 12\nout for delivery (value 1)\ndone"
},
{
"t": "Reading input with streams",
"m": 10,
"b": "<p><code>std::cin</code> reads from the keyboard; <code>std::getline</code> reads a whole line. Reading from a string uses the same tools through <code>std::istringstream</code> (header <code>&lt;sstream&gt;</code>), which is also how this course's exercises \"simulate\" input:</p>\n<pre><code>int qty;\nif (std::cin &gt;&gt; qty) { ... } else { /* not a number: stream is in a failed state */ }\n\nstd::string line;\nstd::getline(std::cin, line);              // whole line, spaces included\n\nstd::istringstream in{\"PB-12 2 4.49\"};\nstd::string sku; int q; double price;\nin &gt;&gt; sku &gt;&gt; q &gt;&gt; price;                  // whitespace-separated fields</code></pre>\n<ul><li><code>&gt;&gt;</code> skips whitespace and stops at the next one; it fails (and keeps failing until <code>clear()</code>) on bad input.</li><li>Mixing <code>&gt;&gt;</code> and <code>getline</code> leaves a newline behind; read lines with getline, then parse each line with an istringstream.</li><li>Test the stream after reading: <code>while (in &gt;&gt; x)</code> stops cleanly at the end or at bad data.</li></ul>",
"ex": "#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream input{\"PB-12 2 4.49\\nOAT-1 x 3.89\\nTEA-9 3 3.49\\n\"};\n    std::string line;\n    double total = 0;\n    while (std::getline(input, line)) {\n        std::istringstream fields{line};\n        std::string sku;\n        int qty;\n        double price;\n        if (fields >> sku >> qty >> price) {\n            total += qty * price;\n            std::cout << sku << \" ok\\n\";\n        } else {\n            std::cout << \"bad line: \" << line << \"\\n\";\n        }\n    }\n    std::cout << \"total \" << total << \"\\n\";\n\n    std::istringstream nums{\"5 10 x 20\"};\n    int n, sum = 0;\n    while (nums >> n) sum += n;\n    std::cout << \"summed until the bad token: \" << sum << \"\\n\";\n}",
"task": "<p>Simulate a POS keypad session from the string in the starter: each line is either <code>ITEM name price</code>, <code>QTY n</code> (sets the quantity for the next item, default 1) or <code>TOTAL</code>. Parse it with <code>getline</code> and an <code>istringstream</code> per line, printing each item as <code>2 x oats</code> and finally <code>Total $14.27</code>. Ignore lines with unknown commands but print <code>? LINE</code> for them.</p>",
"st": "#include <iostream>\n#include <sstream>\n#include <string>\n#include <format>\n\nint main() {\n    std::istringstream keypad{\"QTY 2\\nITEM oats 4.49\\nITEM milk 3.89\\nVOID\\nQTY 3\\nITEM bagel 0.47\\nTOTAL\\n\"};\n\n}",
"ck": "assert(/getline\\s*\\(/.test(code) && /istringstream/.test(code.slice(code.indexOf(\"main\"))), \"Use getline with an istringstream per line.\");\nassert(out.trim() === \"2 x oats\\n1 x milk\\n? VOID\\n3 x bagel\\nTotal $14.28\", \"Check the five lines.\");",
"h": "std::string cmd; fields >> cmd; if (cmd == \"QTY\") fields >> qty; else if (cmd == \"ITEM\") { fields >> name >> price; ...; qty = 1; }",
"s": "#include <iostream>\n#include <sstream>\n#include <string>\n#include <format>\n\nint main() {\n    std::istringstream keypad{\"QTY 2\\nITEM oats 4.49\\nITEM milk 3.89\\nVOID\\nQTY 3\\nITEM bagel 0.47\\nTOTAL\\n\"};\n    std::string line;\n    int qty = 1;\n    double total = 0;\n    while (std::getline(keypad, line)) {\n        std::istringstream fields{line};\n        std::string cmd;\n        fields >> cmd;\n        if (cmd == \"QTY\") {\n            fields >> qty;\n        } else if (cmd == \"ITEM\") {\n            std::string name;\n            double price;\n            if (fields >> name >> price) {\n                std::cout << qty << \" x \" << name << \"\\n\";\n                total += qty * price;\n            }\n            qty = 1;\n        } else if (cmd == \"TOTAL\") {\n            std::cout << std::format(\"Total ${:.2f}\\n\", total);\n        } else {\n            std::cout << \"? \" << line << \"\\n\";\n        }\n    }\n}",
"deeper": "<p>2 × 4.49 + 3.89 + 3 × 0.47 = 14.28 (8.98 + 3.89 + 1.41). Doubles produce 14.280000000000001 internally; formatting to two decimals hides it. Real POS software stores integer cents.</p>\n<p>A stream in a failed state ignores every later read until you call <code>clear()</code> and discard the bad input (for example with <code>ignore</code>), a common source of infinite loops in interactive programs.</p>\n<p><code>std::istringstream</code> and <code>std::ostringstream</code> make strings behave like files: handy for parsing and for building text, though std::format is now preferred for building.</p>",
"terms": [
[
"std",
"cin :: The standard input stream."
],
[
"std",
"getline :: Reads a whole line into a string."
],
[
"istringstream",
"An input stream that reads from a string."
],
[
"failed state",
"A stream that hit bad input and stops reading until cleared."
]
],
"mistakes": [
"Not checking whether a read succeeded.",
"Mixing >> and getline without handling the leftover newline.",
"Infinite loops on a failed stream."
],
"recap": [
">> reads whitespace-separated values.",
"getline reads lines.",
"Parse each line with an istringstream.",
"Test the stream after every read."
],
"qs": [
{
"q": "What does >> do when it reads \"x\" into an int?",
"w": "Check the result.",
"o": [
"The stream enters a failed state",
"It stores 0 and continues",
"It skips the x"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two values read.",
"p": 1,
"c": "#include <iostream>\n#include <sstream>\nint main() {\n    std::istringstream in{\"3 4 5\"};\n    int a, b;\n    in >> a >> b;\n    std::cout << a * b << \"\\n\";\n}",
"a": "12"
},
{
"q": "Which function reads a whole line including spaces?",
"w": "Into a std::string.",
"a": [
"std::getline",
"getline"
]
},
{
"q": "What's printed?",
"w": "Two words.",
"p": 1,
"c": "#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\n    std::istringstream in{\"Ana Ben\"};\n    std::string w;\n    int n = 0;\n    while (in >> w) n++;\n    std::cout << n << \"\\n\";\n}",
"a": "2"
},
{
"q": "Which header provides std::istringstream?",
"w": "String streams.",
"o": [
"<sstream>",
"<iostream>",
"<string>"
],
"a": 0
},
{
"q": "What must you call to read again after a stream fails?",
"w": "Then skip the bad input.",
"o": [
"clear()",
"reset()",
"flush()"
],
"a": 0
}
],
"exOut": "PB-12 ok\nbad line: OAT-1 x 3.89\nTEA-9 ok\ntotal 19.45\nsummed until the bad token: 15"
},
{
"t": "Level project: a receipt printer",
"m": 30,
"project": true,
"b": "<p>Print a store receipt with everything from this level. Requirements:</p>\n<ul><li>Items are parsed from a multi-line string (<code>name qty price_cents</code>), using getline and istringstream; skip and report malformed lines.</li><li><code>constexpr int tax_rate_bp = 725;</code> (basis points) and a member discount: <code>enum class Member { None, Silver, Gold }</code> giving 0%, 5% or 10% off the subtotal.</li><li>Money in integer cents; a helper <code>std::string money(long cents)</code> using std::format.</li><li>Tax rounds to the nearest cent: <code>(amount * tax_rate_bp + 5000) / 10000</code>.</li><li>Output aligned with std::format: name left in 14, quantity right in 3, line total right in 9.</li></ul>\n<p>The demo must print:</p>\n<pre><code>skipped: bananas two 59\noats            2    $8.98\nmilk            1    $3.89\ncoffee beans    1   $11.99\nbagels          6    $5.94\nSubtotal            $30.80\nGold discount       -$3.08\nTax                  $2.01\nTotal               $29.73</code></pre>",
"ex": "#include <iostream>\n#include <format>\n#include <string>\n\nstd::string money(long cents) {\n    return std::format(\"${}.{:02}\", cents / 100, cents % 100);\n}\n\nint main() {\n    std::cout << std::format(\"{:<14}{:>3}{:>9}\\n\", \"tea\", 2, money(698));\n    std::cout << std::format(\"{:<17}{:>9}\\n\", \"Total\", money(698));\n}",
"task": "<p>Build the receipt printer below the data in the starter. Names may contain spaces: the last two fields are always the quantity and price, so read the line's words and treat the last two as numbers.</p>",
"st": "#include <iostream>\n#include <sstream>\n#include <string>\n#include <format>\n\nint main() {\n    const std::string data = \"oats 2 449\\nmilk 1 389\\ncoffee beans 1 1199\\nbananas two 59\\nbagels 6 99\\n\";\n\n}",
"ck": "assert(/constexpr\\s+int\\s+tax_rate_bp\\s*=\\s*725/.test(code), \"Declare constexpr int tax_rate_bp = 725.\");\nassert(/enum\\s+class\\s+Member/.test(code), \"Use enum class Member.\");\nassert(/std::string\\s+money\\s*\\(\\s*long\\s+cents\\s*\\)/.test(code), \"Write std::string money(long cents).\");\nassert(/getline/.test(code) && /istringstream/.test(code), \"Parse with getline and istringstream.\");\nassert(out.replace(/\\s+$/, \"\") === \"skipped: bananas two 59\\noats            2    $8.98\\nmilk            1    $3.89\\ncoffee beans    1   $11.99\\nbagels          6    $5.94\\nSubtotal            $30.80\\nGold discount       -$3.08\\nTax                  $2.01\\nTotal               $29.73\", \"Match the receipt exactly.\");",
"h": "Collect the line's words into an array of strings; the name is words[0..n-3] joined by spaces; stoi the last two, catching bad numbers by checking every character is a digit first.",
"s": "#include <iostream>\n#include <sstream>\n#include <string>\n#include <format>\n#include <cctype>\n\nconstexpr int tax_rate_bp = 725;\n\nenum class Member { None, Silver, Gold };\n\nint discount_pct(Member m) {\n    switch (m) {\n        case Member::None: return 0;\n        case Member::Silver: return 5;\n        case Member::Gold: return 10;\n    }\n    return 0;\n}\n\nstd::string money(long cents) {\n    return std::format(\"${}.{:02}\", cents / 100, cents % 100);\n}\n\nbool all_digits(const std::string& s) {\n    if (s.empty()) return false;\n    for (char c : s) if (!std::isdigit(static_cast<unsigned char>(c))) return false;\n    return true;\n}\n\nint main() {\n    const std::string data = \"oats 2 449\\nmilk 1 389\\ncoffee beans 1 1199\\nbananas two 59\\nbagels 6 99\\n\";\n    std::istringstream in{data};\n    std::string line, lines_out;\n    long subtotal = 0;\n    while (std::getline(in, line)) {\n        std::istringstream fields{line};\n        std::string words[8];\n        int n = 0;\n        while (n < 8 && fields >> words[n]) n++;\n        if (n < 3 || !all_digits(words[n - 2]) || !all_digits(words[n - 1])) {\n            std::cout << \"skipped: \" << line << \"\\n\";\n            continue;\n        }\n        std::string name = words[0];\n        for (int i = 1; i < n - 2; i++) name += \" \" + words[i];\n        int qty = std::stoi(words[n - 2]);\n        long price = std::stol(words[n - 1]);\n        long line_total = qty * price;\n        subtotal += line_total;\n        lines_out += std::format(\"{:<14}{:>3}{:>9}\\n\", name, qty, money(line_total));\n    }\n    std::cout << lines_out;\n    Member member = Member::Gold;\n    long discount = subtotal * discount_pct(member) / 100;\n    long taxable = subtotal - discount;\n    long tax = (taxable * tax_rate_bp + 5000) / 10000;\n    std::cout << std::format(\"{:<17}{:>9}\\n\", \"Subtotal\", money(subtotal));\n    std::cout << std::format(\"{:<17}{:>9}\\n\", \"Gold discount\", \"-\" + money(discount));\n    std::cout << std::format(\"{:<17}{:>9}\\n\", \"Tax\", money(tax));\n    std::cout << std::format(\"{:<17}{:>9}\\n\", \"Total\", money(taxable + tax));\n}",
"deeper": "<p>The solution collects receipt lines into a string and prints them after the loop, so the \"skipped\" warning appears first. Real POS systems separate parsing (and its errors) from rendering the receipt in exactly this way.</p>\n<p>A fixed array of 8 words is a limitation; Level 1's <code>std::vector&lt;std::string&gt;</code> grows as needed and is the natural fit.</p>\n<p>Taxing the discounted amount (not the original) matches how most US states treat store coupons; manufacturer coupons are often taxed on the full price. Tax rules are notoriously local.</p>",
"terms": [
[
"basis point",
"One hundredth of a percent (725 bp = 7.25%)."
],
[
"receipt",
"The itemised record of a sale."
],
[
"rounding half up",
"Adding half the divisor before integer division."
]
],
"mistakes": [
"Using doubles for money.",
"Taxing before applying the discount.",
"Assuming names never contain spaces."
],
"recap": [
"getline + istringstream for parsing.",
"enum class and constexpr for rules.",
"Integer cents with a money() helper.",
"std::format for aligned columns."
],
"mac": "<p>On your Mac, read the items from a real file instead: <code>std::ifstream file{\"items.txt\"};</code> (header <code>&lt;fstream&gt;</code>) works exactly like the istringstream here. Level 1 covers files properly.</p>",
"qs": [
{
"q": "What's 3080 × 10 / 100?",
"w": "The Gold discount in cents.",
"a": "308"
},
{
"q": "What's the tax in cents on 2772 at 725 basis points, rounded half up?",
"w": "(2772 × 725 + 5000) / 10000.",
"a": "201"
},
{
"q": "What's printed?",
"w": "Left 6 then right 4.",
"p": 1,
"c": "#include <iostream>\n#include <format>\nint main() {\n    std::cout << std::format(\"[{:<6}{:>4}]\\n\", \"tea\", 7);\n}",
"a": "[tea      7]"
},
{
"q": "Why are the last two words treated as quantity and price?",
"w": "A format rule.",
"o": [
"Names can contain spaces, but the numbers are always last",
"istringstream reads backwards",
"Quantities are always two digits"
],
"a": 0
},
{
"q": "Why use integer cents instead of doubles?",
"w": "Exact money.",
"o": [
"Doubles can't represent most decimal amounts exactly",
"Integers print faster",
"Doubles can't be formatted"
],
"a": 0
},
{
"q": "Which C++ feature makes Member::Gold unable to be confused with an int?",
"w": "Scoped, strongly typed.",
"o": [
"enum class",
"constexpr",
"auto"
],
"a": 0
}
],
"exOut": "tea             2    $6.98\nTotal                $6.98"
}
],
"predict": [
{
"c": "#include <iostream>\nint main() {\n    int a = 7, b = 2;\n    std::cout << a / b << \" \" << a % b << \" \" << static_cast<double>(a) / b << \"\\n\";\n}",
"o": [
"3 1 3.5",
"3.5 1 3.5"
],
"a": "3 1 3.5",
"why": "Integer division first."
},
{
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string s{\"abc\"};\n    s += s;\n    std::cout << s.size() << s[3] << \"\\n\";\n}",
"o": [
"6a",
"3a",
"6c"
],
"a": "6a",
"why": "\"abcabc\"."
},
{
"c": "#include <iostream>\nint main() {\n    auto x = 5 / 2;\n    auto y = 5 / 2.0;\n    std::cout << x + y << \"\\n\";\n}",
"o": [
"4.5",
"5",
"5.0"
],
"a": "4.5",
"why": "int 2 + double 2.5."
},
{
"c": "#include <iostream>\n#include <format>\nint main() {\n    std::cout << std::format(\"{:*^7}\\n\", \"hi\");\n}",
"o": [
"**hi***",
"***hi**",
"hi*****"
],
"a": "**hi***",
"why": "Centred with fill; the extra goes right."
},
{
"c": "#include <iostream>\nint main() {\n    int a[] = {3, 1, 4};\n    int s = 0;\n    for (const auto& x : a) s = s * 10 + x;\n    std::cout << s << \"\\n\";\n}",
"o": [
"314",
"8"
],
"a": "314",
"why": "Digits appended in order."
},
{
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string s{\"banana\"};\n    std::cout << s.find(\"an\") << \" \" << s.rfind(\"an\") << \"\\n\";\n}",
"o": [
"1 3",
"1 1"
],
"a": "1 3",
"why": "First and last occurrence."
},
{
"c": "#include <iostream>\nint main() {\n    int n = 3;\n    while (n-- > 0) std::cout << n;\n    std::cout << \"\\n\";\n}",
"o": [
"210",
"321"
],
"a": "210",
"why": "Compare, then decrement."
},
{
"c": "#include <iostream>\n#include <sstream>\nint main() {\n    std::istringstream in{\"10 20 abc 30\"};\n    int x, total = 0;\n    while (in >> x) total += x;\n    std::cout << total << \"\\n\";\n}",
"o": [
"30",
"60"
],
"a": "30",
"why": "Reading stops at \"abc\"."
},
{
"c": "#include <iostream>\nenum class Lvl { Low, Mid, High };\nint main() {\n    Lvl l = Lvl::High;\n    std::cout << (l == Lvl::High) << static_cast<int>(l) << \"\\n\";\n}",
"o": [
"12",
"02"
],
"a": "12",
"why": "true prints as 1; High is 2."
},
{
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string a = \"10\", b = \"9\";\n    std::cout << (a < b) << \" \" << (std::stoi(a) < std::stoi(b)) << \"\\n\";\n}",
"o": [
"1 0",
"0 1"
],
"a": "1 0",
"why": "Strings compare character by character."
}
],
"bugs": [
{
"c": "#include <iostream>\nint main() {\n    int items = 7, boxes = 2;\n    double per_box = items / boxes;\n    std::cout << per_box << \"\\n\";\n}",
"o": "3.5",
"tip": "items / boxes is integer division. Convert first with static_cast<double>.",
"fix": "#include <iostream>\nint main() {\n    int items = 7, boxes = 2;\n    double per_box = static_cast<double>(items) / boxes;\n    std::cout << per_box << \"\\n\";\n}"
},
{
"c": "#include <iostream>\nint main() {\n    double prices[] = {1.0, 2.0, 3.0};\n    for (auto p : prices) p *= 2;\n    std::cout << prices[0] + prices[1] + prices[2] << \"\\n\";\n}",
"o": "12",
"tip": "auto p is a copy. Use auto& to modify the elements.",
"fix": "#include <iostream>\nint main() {\n    double prices[] = {1.0, 2.0, 3.0};\n    for (auto& p : prices) p *= 2;\n    std::cout << prices[0] + prices[1] + prices[2] << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string full{\"Nigel Rhoden\"};\n    std::string first = full.substr(0, full.find(' ') + 1);\n    std::cout << \"[\" << first << \"]\\n\";\n}",
"o": "[Nigel]",
"tip": "The + 1 includes the space. The length up to the space is exactly find(' ').",
"fix": "#include <iostream>\n#include <string>\nint main() {\n    std::string full{\"Nigel Rhoden\"};\n    std::string first = full.substr(0, full.find(' '));\n    std::cout << \"[\" << first << \"]\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string tier = \"Gold\";\n    int pct = 0;\n    if (tier == \"gold\") pct = 10;\n    std::cout << pct << \"%\\n\";\n}",
"o": "10%",
"tip": "String comparison is case-sensitive: \"Gold\" isn't \"gold\". Better still, use an enum class.",
"fix": "#include <iostream>\n#include <string>\nint main() {\n    std::string tier = \"Gold\";\n    int pct = 0;\n    if (tier == \"Gold\") pct = 10;\n    std::cout << pct << \"%\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <format>\nint main() {\n    int cents = 905;\n    std::cout << std::format(\"${}.{}\\n\", cents / 100, cents % 100);\n}",
"o": "$9.05",
"tip": "The cents need zero padding: {:02}.",
"fix": "#include <iostream>\n#include <format>\nint main() {\n    int cents = 905;\n    std::cout << std::format(\"${}.{:02}\\n\", cents / 100, cents % 100);\n}"
},
{
"c": "#include <iostream>\nint main() {\n    int total = 0;\n    for (int i = 1; i < 10; i++) total += i;\n    std::cout << \"sum 1..10 = \" << total << \"\\n\";\n}",
"o": "sum 1..10 = 55",
"tip": "Off by one: use i <= 10.",
"fix": "#include <iostream>\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 10; i++) total += i;\n    std::cout << \"sum 1..10 = \" << total << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <string>\nint main() {\n    std::string word{\"stop\"};\n    std::string rev;\n    for (std::size_t i = word.size(); i > 0; i--) rev += word[i];\n    std::cout << rev << \"\\n\";\n}",
"o": "pots",
"tip": "word[i] starts one past the end and never reaches index 0. Use word[i - 1].",
"fix": "#include <iostream>\n#include <string>\nint main() {\n    std::string word{\"stop\"};\n    std::string rev;\n    for (std::size_t i = word.size(); i > 0; i--) rev += word[i - 1];\n    std::cout << rev << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <sstream>\nint main() {\n    std::istringstream in{\"4 x 6\"};\n    int a = 0, b = 0, c = 0;\n    in >> a >> b >> c;\n    std::cout << a + b + c << \"\\n\";\n}",
"o": "10",
"tip": "\"x\" fails the read of b, so c is never read either. Read words and skip bad ones.",
"fix": "#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\n    std::istringstream in{\"4 x 6\"};\n    std::string w;\n    int total = 0;\n    while (in >> w) {\n        bool digits = !w.empty();\n        for (char ch : w) if (ch < '0' || ch > '9') digits = false;\n        if (digits) total += std::stoi(w);\n    }\n    std::cout << total << \"\\n\";\n}"
}
]
});
