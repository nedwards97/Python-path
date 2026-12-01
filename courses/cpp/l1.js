/* generated from course-src/cpp/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Functions, references and containers",
"blurb": "Functions with overloading and default arguments, references and const references, std::vector and std::array, iterators and the first standard algorithms, std::map and std::unordered_map, pairs, tuples and structured bindings, std::optional, and reading and writing files with fstream, ending with a stock tracker.",
"lessons": [
{
"t": "Functions, overloading and default arguments",
"m": 12,
"b": "<p>Functions work as in C, with useful additions:</p>\n<ul><li><strong>Overloading</strong>: several functions may share a name if their parameter types differ; the compiler picks the best match. <code>double area(double r)</code> and <code>double area(double w, double h)</code> can coexist.</li><li><strong>Default arguments</strong>: trailing parameters can have defaults: <code>std::string label(int qty, const std::string&amp; unit = \"item\")</code>.</li><li><strong>Declare before use</strong>: a prototype or a definition above the call. Header files hold declarations as in C.</li><li><code>[[nodiscard]]</code> on a function makes the compiler warn when a caller ignores its result.</li><li><code>auto</code> return types are deduced from the return statement.</li></ul>\n<p>An empty parameter list <code>()</code> means \"no parameters\" in C++ (no <code>void</code> needed).</p>",
"ex": "#include <iostream>\n#include <string>\n#include <format>\n\ndouble area(double r) { return 3.14159 * r * r; }\ndouble area(double w, double h) { return w * h; }\n\nstd::string label(int qty, const std::string& unit = \"item\") {\n    return std::format(\"{} {}{}\", qty, unit, qty == 1 ? \"\" : \"s\");\n}\n\n[[nodiscard]] int doubled(int x) { return x * 2; }\n\nauto average(int a, int b) { return (a + b) / 2.0; }\n\nint main() {\n    std::cout << std::format(\"{:.2f} {:.2f}\\n\", area(1.0), area(2.0, 3.5));\n    std::cout << label(1) << \", \" << label(3) << \", \" << label(2, \"box\") << \"\\n\";\n    std::cout << doubled(21) << \" \" << average(3, 4) << \"\\n\";\n}",
"task": "<p>Write three overloads of <code>format_price</code>: <code>(int cents)</code> → <code>$4.49</code>, <code>(double dollars)</code> → rounds to cents (<code>std::lround</code>) and formats the same way, and <code>(int cents, const std::string&amp; currency)</code> → <code>4.49 EUR</code>. Then write <code>format_amount(int cents, char symbol = '$')</code> with a default argument. (Giving the third overload a default currency instead would make <code>format_price(449)</code> ambiguous.) Expected: <code>$4.49</code>, <code>$12.30</code>, <code>4.49 EUR</code>, <code>$0.99</code>, <code>#0.99</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <format>\n#include <cmath>\n\nint main() {\n    std::cout << format_price(449) << \"\\n\";\n    std::cout << format_price(12.299) << \"\\n\";\n    std::cout << format_price(449, \"EUR\") << \"\\n\";\n    std::cout << format_amount(99) << \"\\n\";\n    std::cout << format_amount(99, '#') << \"\\n\";\n}",
"ck": "assert((code.match(/std::string\\s+format_price\\s*\\(/g) || []).length >= 3, \"Write three overloads of format_price.\");\nassert(/format_amount\\s*\\(\\s*int\\s+cents\\s*,\\s*char\\s+symbol\\s*=\\s*'\\$'\\s*\\)/.test(code), \"Give format_amount a default symbol of '$'.\");\nassert(out.trim() === \"$4.49\\n$12.30\\n4.49 EUR\\n$0.99\\n#0.99\", \"Check the five lines.\");",
"h": "std::string format_price(double dollars) { return format_price(static_cast<int>(std::lround(dollars * 100))); }",
"s": "#include <iostream>\n#include <string>\n#include <format>\n#include <cmath>\n\nstd::string format_price(int cents) {\n    return std::format(\"${}.{:02}\", cents / 100, cents % 100);\n}\n\nstd::string format_price(double dollars) {\n    return format_price(static_cast<int>(std::lround(dollars * 100)));\n}\n\nstd::string format_price(int cents, const std::string& currency) {\n    return std::format(\"{}.{:02} {}\", cents / 100, cents % 100, currency);\n}\n\nstd::string format_amount(int cents, char symbol = '$') {\n    return std::format(\"{}{}.{:02}\", symbol, cents / 100, cents % 100);\n}\n\nint main() {\n    std::cout << format_price(449) << \"\\n\";\n    std::cout << format_price(12.299) << \"\\n\";\n    std::cout << format_price(449, \"EUR\") << \"\\n\";\n    std::cout << format_amount(99) << \"\\n\";\n    std::cout << format_amount(99, '#') << \"\\n\";\n}",
"deeper": "<p>Overloading plus default arguments can create ambiguity, as the task shows: if two overloads both accept a call equally well, it won't compile. Keep overload sets small and obviously distinct.</p>\n<p>The compiler implements overloading with <strong>name mangling</strong>: <code>format_price(int)</code> and <code>format_price(double)</code> get different symbol names in the object file. That's why C++ code calling C libraries uses <code>extern \"C\"</code>.</p>\n<p>Default arguments belong in the declaration (usually the header), not repeated in the definition.</p>",
"terms": [
[
"overloading",
"Several functions with the same name and different parameters."
],
[
"default argument",
"A value used when the caller omits a trailing argument."
],
[
"name mangling",
"Encoding parameter types into symbol names so overloads can coexist."
],
[
"[[nodiscard]]",
"Warns when a function's result is ignored."
]
],
"mistakes": [
"Ambiguous overloads.",
"Defaults in the middle of a parameter list.",
"Repeating default values in both declaration and definition."
],
"recap": [
"Same name, different parameter types.",
"Defaults for trailing parameters.",
"auto return types deduce.",
"[[nodiscard]] for results that matter."
],
"qs": [
{
"q": "What's printed?",
"w": "The exact type match wins.",
"p": 1,
"c": "#include <iostream>\nint f(int) { return 1; }\nint f(double) { return 2; }\nint main() {\n    std::cout << f(3) << f(3.0) << \"\\n\";\n}",
"a": "12"
},
{
"q": "Which parameters can have default arguments?",
"w": "Defaults go at the end.",
"o": [
"Trailing ones",
"Any",
"Only the first"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The default fills in.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nstd::string greet(const std::string& n, const std::string& g = \"Hi\") { return g + \" \" + n; }\nint main() {\n    std::cout << greet(\"Ana\") << \", \" << greet(\"Ben\", \"Yo\") << \"\\n\";\n}",
"a": "Hi Ana, Yo Ben"
},
{
"q": "What lets overloaded functions have distinct names in object files?",
"w": "Types encoded in symbols.",
"a": [
"name mangling",
"mangling"
]
},
{
"q": "What does [[nodiscard]] do?",
"w": "C++17.",
"o": [
"Warns if a caller ignores the return value",
"Prevents the function from being called",
"Removes the function in release builds"
],
"a": 0
},
{
"q": "In C++, what does an empty parameter list () mean?",
"w": "Unlike old C.",
"o": [
"No parameters",
"Unspecified parameters"
],
"a": 0
}
],
"exOut": "3.14 7.00\n1 item, 3 items, 2 boxs\n42 3.5"
},
{
"t": "References and const references",
"m": 14,
"b": "<p>A <strong>reference</strong> is another name for an existing object: <code>int&amp; r = x;</code> makes <code>r</code> an alias for <code>x</code>. Unlike pointers, references must be initialised, can't be null, and can't be re-pointed.</p>\n<p>The three ways to pass a parameter:</p>\n<table><tr><th>Form</th><th>Meaning</th><th>Use for</th></tr>\n<tr><td><code>T x</code></td><td>a copy</td><td>small types (int, double), or when you need your own copy</td></tr>\n<tr><td><code>const T&amp; x</code></td><td>read-only alias, no copy</td><td>larger types you only read: strings, vectors, structs</td></tr>\n<tr><td><code>T&amp; x</code></td><td>modifiable alias</td><td>output parameters, in-place updates</td></tr></table>\n<p>Returning a reference to a local variable is a dangling reference, the same bug as returning a pointer to a local in C. Return by value instead; modern compilers make that cheap (copy elision, Level 4's move semantics).</p>",
"ex": "#include <iostream>\n#include <string>\n\nvoid restock(int& qty, int amount) { qty += amount; }\nint count_vowels(const std::string& s) {\n    int n = 0;\n    for (char c : s) if (std::string{\"aeiou\"}.find(c) != std::string::npos) n++;\n    return n;\n}\nvoid swap_values(std::string& a, std::string& b) {\n    std::string t = a;\n    a = b;\n    b = t;\n}\n\nint main() {\n    int stock = 3;\n    int& alias = stock;\n    alias += 2;\n    std::cout << \"stock \" << stock << \"\\n\";\n    restock(stock, 10);\n    std::cout << \"after restock \" << stock << \"\\n\";\n    std::string first{\"Ana\"}, second{\"Ben\"};\n    swap_values(first, second);\n    std::cout << first << \" \" << second << \", vowels in delivery: \" << count_vowels(\"delivery\") << \"\\n\";\n}",
"task": "<p>Write <code>void apply_discount(int&amp; cents, int pct)</code> and <code>void stats(const std::string&amp; text, int&amp; words, int&amp; longest)</code> that counts space-separated words and the longest word's length through reference outputs. Use them: discount 2000 by 15% and print <code>1700</code>; for <code>\"out for delivery now\"</code> print <code>4 words, longest 8</code>.</p>",
"st": "#include <iostream>\n#include <string>\n\nint main() {\n\n}",
"ck": "assert(/void\\s+apply_discount\\s*\\(\\s*int\\s*&\\s*cents\\s*,\\s*int\\s+pct\\s*\\)/.test(code), \"Write void apply_discount(int& cents, int pct).\");\nassert(/void\\s+stats\\s*\\(\\s*const\\s+std::string\\s*&\\s*text\\s*,\\s*int\\s*&\\s*words\\s*,\\s*int\\s*&\\s*longest\\s*\\)/.test(code), \"Write void stats(const std::string& text, int& words, int& longest).\");\nassert(out.trim() === \"1700\\n4 words, longest 8\", \"Print 1700 then 4 words, longest 8.\");",
"h": "Walk the string tracking the current word length; when you hit a space (or the end), count the word if its length > 0 and update longest.",
"s": "#include <iostream>\n#include <string>\n\nvoid apply_discount(int& cents, int pct) {\n    cents = cents * (100 - pct) / 100;\n}\n\nvoid stats(const std::string& text, int& words, int& longest) {\n    words = 0;\n    longest = 0;\n    int current = 0;\n    for (std::size_t i = 0; i <= text.size(); i++) {\n        if (i == text.size() || text[i] == ' ') {\n            if (current > 0) {\n                words++;\n                if (current > longest) longest = current;\n            }\n            current = 0;\n        } else {\n            current++;\n        }\n    }\n}\n\nint main() {\n    int price = 2000;\n    apply_discount(price, 15);\n    std::cout << price << \"\\n\";\n    int w, l;\n    stats(\"out for delivery now\", w, l);\n    std::cout << w << \" words, longest \" << l << \"\\n\";\n}",
"deeper": "<p>Output parameters through references are convenient but make call sites less obvious (<code>stats(text, w, l)</code> doesn't show that w and l change). Modern C++ often returns a small struct or a <code>std::pair</code>/<code>std::tuple</code> instead, unpacked with structured bindings later this level.</p>\n<p>Under the hood a reference is usually implemented as a pointer, but the language guarantees it always refers to a valid object at creation, which removes whole categories of null-pointer checks.</p>\n<p>A <code>const T&amp;</code> can bind to a temporary (<code>count_vowels(\"delivery\")</code> creates a temporary std::string), extending its life for the call; a non-const <code>T&amp;</code> cannot.</p>",
"terms": [
[
"reference",
"An alias for an existing object (T&)."
],
[
"const reference",
"A read-only alias, used to pass without copying."
],
[
"dangling reference",
"A reference to an object that no longer exists."
],
[
"pass by value",
"The function receives a copy."
]
],
"mistakes": [
"Passing large objects by value when they're only read.",
"Returning references to locals.",
"Using T& where const T& was meant (callers can't pass temporaries)."
],
"recap": [
"T for small values, const T& to read big ones, T& to modify.",
"References can't be null or re-pointed.",
"Return by value; it's cheap in modern C++."
],
"qs": [
{
"q": "What's printed?",
"w": "Only the reference changes the caller's variable.",
"p": 1,
"c": "#include <iostream>\nvoid f(int& x) { x = 10; }\nvoid g(int x) { x = 20; }\nint main() {\n    int a = 1, b = 1;\n    f(a);\n    g(b);\n    std::cout << a << \" \" << b << \"\\n\";\n}",
"a": "10 1"
},
{
"q": "Can a reference be re-pointed to another object after initialisation?",
"w": "Assigning to it assigns to the original.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "r = y copies y's value into x.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    int x = 5, y = 9;\n    int& r = x;\n    r = y;\n    r++;\n    std::cout << x << \" \" << y << \"\\n\";\n}",
"a": "10 9"
},
{
"q": "How should a function take a std::string it only reads?",
"w": "No copy, no modification.",
"o": [
"const std::string&",
"std::string&",
"std::string*"
],
"a": 0
},
{
"q": "Can a non-const reference parameter bind to a temporary like \"text\"?",
"w": "Only const references can.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's the name for a reference to an object that no longer exists?",
"w": "Like a dangling pointer.",
"a": "dangling reference"
}
],
"exOut": "stock 5\nafter restock 15\nBen Ana, vowels in delivery: 3"
},
{
"t": "std::vector",
"m": 14,
"b": "<p><code>std::vector&lt;T&gt;</code> (header <code>&lt;vector&gt;</code>) is the default container: a growable array that manages its own memory.</p>\n<pre><code>std::vector&lt;int&gt; sales{12, 15, 9};       // three elements\nstd::vector&lt;int&gt; zeros(5);              // five zeros (parentheses!)\nsales.push_back(20);                     // append, grows automatically\nsales.size(), sales.empty(), sales.front(), sales.back()\nsales[0], sales.at(0)                     // at() checks bounds (throws)\nsales.pop_back();\nsales.insert(sales.begin() + 1, 99);     // insert at index 1\nsales.erase(sales.begin());              // remove index 0\nsales.clear();</code></pre>\n<ul><li>Elements are contiguous like an array, so indexing is O(1) and loops are fast; push_back is amortised O(1) (capacity doubles, like Level 3 of the C course).</li><li>Vectors copy deeply: <code>auto b = a;</code> copies all elements. Pass them as <code>const std::vector&lt;T&gt;&amp;</code>.</li><li><code>std::vector&lt;int&gt; v{5}</code> is one element (5); <code>v(5)</code> is five zeros.</li><li>Inserting can reallocate, invalidating references and iterators to elements.</li></ul>",
"ex": "#include <iostream>\n#include <vector>\n#include <string>\n\ndouble average(const std::vector<int>& v) {\n    if (v.empty()) return 0;\n    int total = 0;\n    for (int x : v) total += x;\n    return static_cast<double>(total) / v.size();\n}\n\nint main() {\n    std::vector<int> sales{12, 15, 9};\n    sales.push_back(20);\n    sales.push_back(18);\n    std::cout << sales.size() << \" days, avg \" << average(sales) << \", first \" << sales.front() << \", last \" << sales.back() << \"\\n\";\n    sales.insert(sales.begin() + 1, 99);\n    sales.erase(sales.begin() + 3);\n    for (int s : sales) std::cout << s << \" \";\n    std::cout << \"\\n\";\n    std::vector<int> one{5}, five(5);\n    std::cout << \"{5} has \" << one.size() << \", (5) has \" << five.size() << \"\\n\";\n    std::vector<std::string> drivers{\"Ana\", \"Ben\"};\n    auto copy = drivers;\n    copy.push_back(\"Cy\");\n    std::cout << drivers.size() << \" vs \" << copy.size() << \"\\n\";\n    std::vector<std::vector<int>> grid(2, std::vector<int>(3, 7));\n    std::cout << \"grid \" << grid.size() << \"x\" << grid[0].size() << \" filled with \" << grid[1][2] << \"\\n\";\n}",
"task": "<p>Write <code>std::vector&lt;int&gt; above(const std::vector&lt;int&gt;&amp; v, int limit)</code> returning the values greater than limit, and <code>void remove_value(std::vector&lt;int&gt;&amp; v, int value)</code> that removes every occurrence by building and swapping in a new vector (avoid erasing inside a range-for). Print <code>above 10: 12 15 20 18</code>, then after removing 9 print <code>12 15 20 18 4</code> and <code>size 5</code>.</p>",
"st": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> week{12, 9, 15, 20, 9, 18, 4};\n\n}",
"ck": "assert(/std::vector\\s*<\\s*int\\s*>\\s+above\\s*\\(\\s*const\\s+std::vector\\s*<\\s*int\\s*>\\s*&\\s*v\\s*,\\s*int\\s+limit\\s*\\)/.test(code), \"Write std::vector<int> above(const std::vector<int>& v, int limit).\");\nassert(/void\\s+remove_value\\s*\\(\\s*std::vector\\s*<\\s*int\\s*>\\s*&\\s*v\\s*,\\s*int\\s+value\\s*\\)/.test(code), \"Write void remove_value(std::vector<int>& v, int value).\");\nassert(/push_back/.test(code), \"Build results with push_back.\");\nassert(out.trim() === \"above 10: 12 15 20 18\\n12 15 20 18 4\\nsize 5\", \"Check the three lines.\");",
"h": "remove_value: std::vector<int> kept; for (int x : v) if (x != value) kept.push_back(x); v = kept;",
"s": "#include <iostream>\n#include <vector>\n\nstd::vector<int> above(const std::vector<int>& v, int limit) {\n    std::vector<int> out;\n    for (int x : v) if (x > limit) out.push_back(x);\n    return out;\n}\n\nvoid remove_value(std::vector<int>& v, int value) {\n    std::vector<int> kept;\n    for (int x : v) if (x != value) kept.push_back(x);\n    v.swap(kept);\n}\n\nvoid print(const std::vector<int>& v) {\n    for (std::size_t i = 0; i < v.size(); i++) std::cout << (i ? \" \" : \"\") << v[i];\n    std::cout << \"\\n\";\n}\n\nint main() {\n    std::vector<int> week{12, 9, 15, 20, 9, 18, 4};\n    std::cout << \"above 10: \";\n    print(above(week, 10));\n    remove_value(week, 9);\n    print(week);\n    std::cout << \"size \" << week.size() << \"\\n\";\n}",
"deeper": "<p>The idiomatic one-liner for removal is C++20's <code>std::erase(v, value)</code> (or the older \"erase-remove idiom\"); Level 5 covers algorithms like that. Building a new vector is clear and O(n).</p>\n<p>Returning a vector by value doesn't copy it: the compiler constructs it directly in the caller (return value optimisation) or moves it (Level 4).</p>\n<p>Bjarne Stroustrup's advice: use <code>std::vector</code> by default, even where a linked list seems natural, because contiguous memory beats pointer chasing on modern hardware.</p>",
"terms": [
[
"std",
"vector :: A growable, contiguous array container."
],
[
"push_back",
"Appends an element."
],
[
"capacity",
"How many elements fit before the vector reallocates."
],
[
"iterator invalidation",
"Iterators or references becoming invalid after the container changes."
]
],
"mistakes": [
"v{5} vs v(5) confusion.",
"Erasing while iterating with range-for.",
"Passing vectors by value to read them."
],
"recap": [
"std::vector<T> v{...}; push_back, size, at.",
"Contiguous and cache-friendly.",
"const std::vector<T>& to read.",
"Reallocation invalidates references."
],
"qs": [
{
"q": "How many elements does std::vector<int> v(3); have?",
"w": "Three zeros.",
"a": "3"
},
{
"q": "How many elements does std::vector<int> v{3}; have?",
"w": "One element, the value 3.",
"a": "1"
},
{
"q": "What's printed?",
"w": "[2, 3, 4].",
"p": 1,
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v{1, 2, 3};\n    v.push_back(4);\n    v.erase(v.begin());\n    std::cout << v.front() << v.back() << v.size() << \"\\n\";\n}",
"a": "243"
},
{
"q": "What does v.at(10) do on a 3-element vector?",
"w": "at() checks bounds; [] doesn't.",
"o": [
"Throws std::out_of_range",
"Returns 0",
"Undefined behaviour silently"
],
"a": 0
},
{
"q": "What happens to references to elements when push_back reallocates?",
"w": "Reallocation moves the elements.",
"o": [
"They become invalid (dangling)",
"They're updated",
"Nothing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Vectors copy deeply.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> a{1, 2};\n    auto b = a;\n    b[0] = 9;\n    std::cout << a[0] << b[0] << \"\\n\";\n}",
"a": "19"
}
],
"exOut": "5 days, avg 14.8, first 12, last 18\n12 99 15 20 18 \n{5} has 1, (5) has 5\n2 vs 3\ngrid 2x3 filled with 7"
},
{
"t": "std::array and std::span",
"m": 10,
"b": "<ul><li><code>std::array&lt;T, N&gt;</code> (header <code>&lt;array&gt;</code>) is a fixed-size array with a known size, that copies, compares with <code>==</code> and doesn't decay to a pointer. Use it instead of C arrays when the size is fixed at compile time.</li><li><code>std::span&lt;T&gt;</code> (C++20, header <code>&lt;span&gt;</code>) is a lightweight <em>view</em> of contiguous elements owned by someone else: a pointer plus a length. A function taking <code>std::span&lt;const int&gt;</code> accepts a vector, a std::array or a C array, without copying, and knows the length.</li></ul>\n<pre><code>double average(std::span&lt;const int&gt; values);   // works for vector, array, C array\nstd::array&lt;int, 7&gt; week{};                       // 7 zeros\nweek.size()                                     // 7, known at compile time</code></pre>\n<p>A span doesn't own its data: it must not outlive the container it views (same rule as a reference).</p>",
"ex": "#include <iostream>\n#include <array>\n#include <vector>\n#include <span>\n\nint total(std::span<const int> values) {\n    int t = 0;\n    for (int v : values) t += v;\n    return t;\n}\n\nvoid double_all(std::span<int> values) {\n    for (int& v : values) v *= 2;\n}\n\nint main() {\n    std::array<int, 4> fixed{1, 2, 3, 4};\n    std::vector<int> growable{10, 20, 30};\n    int c_array[] = {5, 5};\n    std::cout << total(fixed) << \" \" << total(growable) << \" \" << total(c_array) << \"\\n\";\n    double_all(growable);\n    std::cout << growable[2] << \"\\n\";\n    std::span<const int> middle{growable.data() + 1, 2};\n    std::cout << \"middle two: \" << middle[0] << \" \" << middle[1] << \", subspan total \" << total(std::span<const int>{growable}.subspan(1)) << \"\\n\";\n    auto copy = fixed;\n    copy[0] = 100;\n    std::cout << \"arrays equal? \" << (copy == fixed) << \", size known: \" << fixed.size() << \"\\n\";\n}",
"task": "<p>Write <code>int best_window(std::span&lt;const int&gt; values, std::size_t k)</code> returning the largest sum of k consecutive values (use <code>subspan</code> or index arithmetic). Call it with a <code>std::array&lt;int, 7&gt;</code> of daily sales and with a <code>std::vector&lt;int&gt;</code> of hourly orders, printing <code>best 3 days: 61</code> and <code>best 2 hours: 31</code>.</p>",
"st": "#include <iostream>\n#include <array>\n#include <vector>\n#include <span>\n\nint main() {\n    std::array<int, 7> days{12, 15, 9, 20, 18, 23, 7};\n    std::vector<int> hours{3, 8, 14, 17, 9, 12};\n\n}",
"ck": "assert(/int\\s+best_window\\s*\\(\\s*std::span\\s*<\\s*const\\s+int\\s*>\\s*values\\s*,\\s*std::size_t\\s+k\\s*\\)/.test(code), \"Write int best_window(std::span<const int> values, std::size_t k).\");\nassert(out.trim() === \"best 3 days: 61\\nbest 2 hours: 31\", \"Print best 3 days: 61 then best 2 hours: 31.\");",
"h": "for (std::size_t start = 0; start + k <= values.size(); start++) { int s = 0; for (int v : values.subspan(start, k)) s += v; ... }",
"s": "#include <iostream>\n#include <array>\n#include <vector>\n#include <span>\n\nint best_window(std::span<const int> values, std::size_t k) {\n    int best = 0;\n    bool first = true;\n    for (std::size_t start = 0; start + k <= values.size(); start++) {\n        int s = 0;\n        for (int v : values.subspan(start, k)) s += v;\n        if (first || s > best) {\n            best = s;\n            first = false;\n        }\n    }\n    return best;\n}\n\nint main() {\n    std::array<int, 7> days{12, 15, 9, 20, 18, 23, 7};\n    std::vector<int> hours{3, 8, 14, 17, 9, 12};\n    std::cout << \"best 3 days: \" << best_window(days, 3) << \"\\n\";\n    std::cout << \"best 2 hours: \" << best_window(hours, 2) << \"\\n\";\n}",
"deeper": "<p>Span fixes C's (pointer, length) pairs: the length travels with the pointer, and <code>subspan</code> slices without copying. Similar ideas: Go and Rust slices, <code>std::string_view</code> for text (Level 2).</p>\n<p><code>std::array</code> has zero overhead compared with a C array: same memory layout, but with value semantics and a <code>size()</code>.</p>\n<p>Because a span doesn't own memory, storing one in a long-lived object is risky; take spans as function parameters, store containers in objects.</p>",
"terms": [
[
"std",
"array :: A fixed-size array with value semantics."
],
[
"std",
"span :: A non-owning view of contiguous elements (C++20)."
],
[
"view",
"An object that refers to data owned elsewhere."
],
[
"subspan",
"A span over part of another span."
]
],
"mistakes": [
"Returning a span of a local vector.",
"Using C arrays where std::array works.",
"Passing vector by value when a span would do."
],
"recap": [
"std::array<T, N> for fixed sizes.",
"std::span<const T> to accept any contiguous data.",
"Views must not outlive their owners."
],
"qs": [
{
"q": "Does std::array decay to a pointer when passed to a function?",
"w": "It's a normal object.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Arrays compare element-wise.",
"p": 1,
"c": "#include <iostream>\n#include <array>\nint main() {\n    std::array<int, 3> a{1, 2, 3}, b{1, 2, 3};\n    b[2] = 4;\n    std::cout << (a == b) << a.size() << \"\\n\";\n}",
"a": "03"
},
{
"q": "Does a std::span own the elements it refers to?",
"w": "Lifetime is the owner's job.",
"o": [
"No, it's a view",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "subspan(1, 2) is {5, 6}.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <span>\nint main() {\n    std::vector<int> v{4, 5, 6, 7};\n    std::span<int> s{v};\n    std::cout << s.subspan(1, 2)[1] << \" \" << s.size() << \"\\n\";\n}",
"a": "6 4"
},
{
"q": "Which C++20 header provides std::span?",
"w": "Also see std::string_view.",
"a": [
"<span>",
"span"
]
},
{
"q": "Which is a good parameter type to accept a vector, std::array or C array of ints read-only?",
"w": "One signature, no copies.",
"o": [
"std::span<const int>",
"std::vector<int>",
"int*"
],
"a": 0
}
],
"exOut": "10 60 10\n60\nmiddle two: 40 60, subspan total 100\narrays equal? 0, size known: 4"
},
{
"t": "Iterators and first algorithms",
"m": 14,
"b": "<p>An <strong>iterator</strong> points to an element in a container: <code>begin()</code> is the first, <code>end()</code> is one past the last (the half-open range idea from C pointers). The <code>&lt;algorithm&gt;</code> and <code>&lt;numeric&gt;</code> headers provide dozens of tested algorithms that work on any range:</p>\n<pre><code>std::sort(v.begin(), v.end());                       // ascending\nstd::sort(v.begin(), v.end(), std::greater&lt;&gt;());     // descending\nauto it = std::find(v.begin(), v.end(), 20);         // iterator, or v.end() if absent\nauto n = std::count(v.begin(), v.end(), 9);\nint total = std::accumulate(v.begin(), v.end(), 0);  // &lt;numeric&gt;\nauto [lo, hi] = std::minmax_element(v.begin(), v.end());\nstd::reverse(v.begin(), v.end());</code></pre>\n<p>C++20 adds <strong>ranges</strong> versions that take the container directly: <code>std::ranges::sort(v)</code>, <code>std::ranges::find(v, 20)</code>, <code>std::ranges::count(v, 9)</code>. Prefer them in new code. Algorithms are faster to write, easier to read and less buggy than hand-written loops.</p>",
"ex": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{12, 9, 15, 20, 9, 18, 4};\n    std::cout << \"total \" << std::accumulate(v.begin(), v.end(), 0) << \", nines \" << std::ranges::count(v, 9) << \"\\n\";\n    auto it = std::ranges::find(v, 20);\n    if (it != v.end()) std::cout << \"20 at index \" << (it - v.begin()) << \"\\n\";\n    auto [lo, hi] = std::ranges::minmax_element(v);\n    std::cout << \"min \" << *lo << \", max \" << *hi << \"\\n\";\n    std::ranges::sort(v);\n    for (int x : v) std::cout << x << \" \";\n    std::cout << \"\\n\";\n    std::ranges::sort(v, std::greater<>());\n    std::cout << \"top three: \" << v[0] << \" \" << v[1] << \" \" << v[2] << \"\\n\";\n    std::cout << \"contains 15? \" << std::ranges::binary_search(std::vector<int>{4, 9, 15}, 15) << \"\\n\";\n}",
"task": "<p>Using algorithms (no hand-written loops for these), print: the total of the tips with <code>std::accumulate</code>; how many tips are zero with <code>std::ranges::count</code>; the median after <code>std::ranges::sort</code> (middle element of the sorted copy); and whether 1000 appears, using <code>std::ranges::find</code>. Expected: <code>total 4555</code>, <code>zero tips 2</code>, <code>median 400</code>, <code>has 1000: yes</code>.</p>",
"st": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n    std::vector<int> tips{350, 1250, 0, 425, 980, 0, 1000, 150, 400};\n\n}",
"ck": "assert(/accumulate\\s*\\(/.test(code), \"Use std::accumulate for the total.\");\nassert(/ranges::count\\s*\\(/.test(code) && /ranges::sort\\s*\\(/.test(code) && /ranges::find\\s*\\(/.test(code), \"Use std::ranges::count, sort and find.\");\nassert(out.trim() === \"total 4555\\nzero tips 2\\nmedian 400\\nhas 1000: yes\", \"Check the four lines.\");",
"h": "auto sorted = tips; std::ranges::sort(sorted); int median = sorted[sorted.size() / 2];",
"s": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n    std::vector<int> tips{350, 1250, 0, 425, 980, 0, 1000, 150, 400};\n    std::cout << \"total \" << std::accumulate(tips.begin(), tips.end(), 0) << \"\\n\";\n    std::cout << \"zero tips \" << std::ranges::count(tips, 0) << \"\\n\";\n    auto sorted = tips;\n    std::ranges::sort(sorted);\n    std::cout << \"median \" << sorted[sorted.size() / 2] << \"\\n\";\n    bool has = std::ranges::find(tips, 1000) != tips.end();\n    std::cout << \"has 1000: \" << (has ? \"yes\" : \"no\") << \"\\n\";\n}",
"deeper": "<p>Sorted, the tips are 0 0 150 350 400 425 980 1000 1250, so the median (index 4) is 400. With an even count you'd average the two middle values.</p>\n<p>Sean Parent's talk \"C++ Seasoning\" popularised the guideline \"no raw loops\": a named algorithm states intent (<code>find</code>, <code>count</code>, <code>partition</code>) and is already correct and optimised.</p>\n<p>Iterators generalise pointers: a vector iterator behaves like a pointer, while a list or map iterator knows how to step through linked nodes. Algorithms are written once against iterators and work for every container.</p>",
"terms": [
[
"iterator",
"An object that points to an element and can advance."
],
[
"begin / end",
"The first element and one past the last."
],
[
"algorithm",
"A reusable function like sort, find or count."
],
[
"ranges",
"C++20 algorithm versions taking a whole container."
]
],
"mistakes": [
"Dereferencing end().",
"Sorting the original when you needed it unchanged (sort a copy).",
"Hand-writing loops the standard library already provides."
],
"recap": [
"begin()/end() half-open ranges.",
"<algorithm>: sort, find, count, reverse, minmax_element.",
"<numeric>: accumulate.",
"std::ranges:: versions take containers."
],
"qs": [
{
"q": "What does std::find return when the value isn't found?",
"w": "Compare with end().",
"o": [
"The end iterator",
"nullptr",
"-1"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Sorted ascending.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{5, 3, 8, 1};\n    std::ranges::sort(v);\n    std::cout << v.front() << v.back() << \"\\n\";\n}",
"a": "18"
},
{
"q": "What's printed?",
"w": "Starts from 10.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <numeric>\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    std::cout << std::accumulate(v.begin(), v.end(), 10) << \"\\n\";\n}",
"a": "20"
},
{
"q": "Which header provides std::accumulate?",
"w": "Numeric algorithms.",
"o": [
"<numeric>",
"<algorithm>",
"<vector>"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Three fours.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{4, 1, 4, 2, 4};\n    std::cout << std::ranges::count(v, 4) << \"\\n\";\n}",
"a": "3"
},
{
"q": "Which sorts descending?",
"w": "Pass a comparator.",
"o": [
"std::ranges::sort(v, std::greater<>())",
"std::ranges::sort(v)",
"std::ranges::reverse(v) alone on unsorted data"
],
"a": 0
}
],
"exOut": "total 87, nines 2\n20 at index 3\nmin 4, max 20\n4 9 9 12 15 18 20 \ntop three: 20 18 15\ncontains 15? 1"
},
{
"t": "std::map and std::unordered_map",
"m": 14,
"b": "<p>Associative containers map keys to values:</p>\n<ul><li><code>std::map&lt;K, V&gt;</code> (header <code>&lt;map&gt;</code>): a balanced binary search tree, keys kept sorted, O(log n) operations.</li><li><code>std::unordered_map&lt;K, V&gt;</code> (header <code>&lt;unordered_map&gt;</code>): a hash table, average O(1), no order.</li></ul>\n<pre><code>std::map&lt;std::string, int&gt; stock;\nstock[\"oats\"] = 12;                 // insert or overwrite\nstock[\"oats\"] += 3;                 // [] creates a missing key with value 0 first!\nif (stock.contains(\"rice\")) ...     // C++20\nauto it = stock.find(\"tea\");        // iterator or stock.end()\nstock.erase(\"oats\");\nfor (const auto&amp; [sku, qty] : stock) ...   // structured bindings over pairs</code></pre>\n<ul><li><code>operator[]</code> inserts missing keys: use <code>find</code>/<code>contains</code>/<code>at</code> when you only want to read.</li><li>Counting is the classic job: <code>counts[word]++</code>.</li><li><code>std::set</code>/<code>std::unordered_set</code> hold unique keys without values.</li></ul>",
"ex": "#include <iostream>\n#include <map>\n#include <unordered_map>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> sales{\"oats\", \"rice\", \"oats\", \"tea\", \"oats\", \"rice\"};\n    std::map<std::string, int> counts;\n    for (const auto& item : sales) counts[item]++;\n    for (const auto& [item, n] : counts) std::cout << item << \": \" << n << \"\\n\";\n    std::cout << \"has beans? \" << counts.contains(\"beans\") << \", size still \" << counts.size() << \"\\n\";\n    int peek = counts[\"beans\"];\n    std::cout << \"after counts[\\\"beans\\\"]: \" << peek << \", size now \" << counts.size() << \"\\n\";\n\n    std::unordered_map<std::string, double> prices{{\"oats\", 4.49}, {\"tea\", 3.49}};\n    if (auto it = prices.find(\"tea\"); it != prices.end()) std::cout << \"tea costs \" << it->second << \"\\n\";\n\n    std::set<std::string> drivers{\"Cy\", \"Ana\", \"Ben\", \"Ana\"};\n    for (const auto& d : drivers) std::cout << d << \" \";\n    std::cout << \"(\" << drivers.size() << \" unique, sorted)\\n\";\n}",
"task": "<p>Total the tips per driver from the delivery records using a <code>std::map&lt;std::string, int&gt;</code>, print each driver alphabetically as <code>Ana $15.50</code> with std::format, then print the top driver (use a loop or <code>std::ranges::max_element</code> with a comparator on the pair's <code>.second</code>): <code>Top: Cy</code>. Finally print whether <code>\"Dee\"</code> has any deliveries without adding her to the map: <code>Dee: none (3 drivers)</code>.</p>",
"st": "#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\n#include <format>\n#include <algorithm>\n\nint main() {\n    std::vector<std::pair<std::string, int>> deliveries{{\"Ana\", 1250}, {\"Ben\", 800}, {\"Ana\", 300}, {\"Cy\", 2100}, {\"Ben\", 950}};\n\n}",
"ck": "assert(/std::map\\s*<\\s*std::string\\s*,\\s*int\\s*>/.test(code), \"Use std::map<std::string, int>.\");\nassert(/contains\\s*\\(\\s*\"Dee\"\\s*\\)|find\\s*\\(\\s*\"Dee\"\\s*\\)/.test(code), \"Check for Dee with contains or find (not []).\");\nassert(out.trim() === \"Ana $15.50\\nBen $17.50\\nCy $21.00\\nTop: Cy\\nDee: none (3 drivers)\", \"Check the five lines.\");",
"h": "for (const auto& [name, cents] : deliveries) totals[name] += cents;",
"s": "#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\n#include <format>\n#include <algorithm>\n\nint main() {\n    std::vector<std::pair<std::string, int>> deliveries{{\"Ana\", 1250}, {\"Ben\", 800}, {\"Ana\", 300}, {\"Cy\", 2100}, {\"Ben\", 950}};\n    std::map<std::string, int> totals;\n    for (const auto& [name, cents] : deliveries) totals[name] += cents;\n    for (const auto& [name, cents] : totals) std::cout << std::format(\"{} ${}.{:02}\\n\", name, cents / 100, cents % 100);\n    auto top = std::ranges::max_element(totals, [](const auto& a, const auto& b) { return a.second < b.second; });\n    std::cout << \"Top: \" << top->first << \"\\n\";\n    std::cout << \"Dee: \" << (totals.contains(\"Dee\") ? \"some\" : \"none\") << \" (\" << totals.size() << \" drivers)\\n\";\n}",
"deeper": "<p>The comparator <code>[](const auto&amp; a, const auto&amp; b) { ... }</code> is a <strong>lambda</strong>, an inline function; Level 5 covers them in depth. Here it tells max_element to compare by value instead of by key.</p>\n<p><code>std::map</code> keeps keys sorted (a red-black tree), useful for reports and range queries (<code>lower_bound</code>); <code>std::unordered_map</code> is usually faster for pure lookups. Its iteration order is unspecified and differs between GCC and Clang, so never print one without sorting first.</p>\n<p>Structured bindings (<code>auto&amp; [key, value]</code>) unpack the <code>std::pair</code> each map element is; the next lesson covers them generally.</p>",
"terms": [
[
"std",
"map :: A sorted key-value container (balanced tree)."
],
[
"std",
"unordered_map :: A hash table key-value container."
],
[
"std",
"set :: A sorted collection of unique keys."
],
[
"structured binding",
"auto [a, b] = ... unpacking a pair, tuple or struct."
]
],
"mistakes": [
"Reading with [] and accidentally inserting keys.",
"Printing unordered_map contents and expecting a stable order.",
"Using map when unordered_map's speed was needed (or vice versa)."
],
"recap": [
"map: sorted, O(log n); unordered_map: hashed, O(1) average.",
"counts[key]++ for counting.",
"contains/find/at to read without inserting.",
"for (const auto& [k, v] : m)."
],
"qs": [
{
"q": "What's printed?",
"w": "Sorted by key.",
"p": 1,
"c": "#include <iostream>\n#include <map>\n#include <string>\nint main() {\n    std::map<std::string, int> m;\n    m[\"b\"] = 2; m[\"a\"] = 1; m[\"b\"] += 5;\n    for (const auto& [k, v] : m) std::cout << k << v;\n    std::cout << \"\\n\";\n}",
"a": "a1b7"
},
{
"q": "What does m[\"missing\"] do on a std::map<std::string, int>?",
"w": "Use find, contains or at to only read.",
"o": [
"Inserts the key with value 0 and returns it",
"Throws",
"Returns 0 without inserting"
],
"a": 0
},
{
"q": "Which container keeps keys in sorted order?",
"w": "A balanced tree.",
"o": [
"std::map",
"std::unordered_map"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Unique and sorted.",
"p": 1,
"c": "#include <iostream>\n#include <set>\nint main() {\n    std::set<int> s{5, 1, 5, 3, 1};\n    std::cout << s.size() << *s.begin() << \"\\n\";\n}",
"a": "31"
},
{
"q": "What's the average lookup cost in an unordered_map?",
"w": "Hashing.",
"o": [
"O(1)",
"O(log n)",
"O(n)"
],
"a": 0
},
{
"q": "Which C++20 member function checks for a key?",
"w": "Doesn't insert.",
"a": "contains"
}
],
"exOut": "oats: 3\nrice: 2\ntea: 1\nhas beans? 0, size still 3\nafter counts[\"beans\"]: 0, size now 4\ntea costs 3.49\nAna Ben Cy (3 unique, sorted)"
},
{
"t": "pair, tuple, structured bindings and optional",
"m": 12,
"b": "<p>Small helper types for returning several values or \"maybe a value\":</p>\n<ul><li><code>std::pair&lt;A, B&gt;</code>: two values, <code>.first</code> and <code>.second</code>.</li><li><code>std::tuple&lt;A, B, C&gt;</code> (header <code>&lt;tuple&gt;</code>): any number of values.</li><li><strong>Structured bindings</strong> unpack them (or plain structs): <code>auto [lo, hi] = min_max(v);</code></li><li><code>std::optional&lt;T&gt;</code> (header <code>&lt;optional&gt;</code>): either holds a T or is empty (<code>std::nullopt</code>). It replaces \"-1 means not found\" and nullable pointers:</li></ul>\n<pre><code>std::optional&lt;int&gt; parse_qty(const std::string&amp; s);\nif (auto q = parse_qty(text)) use(*q);        // test, then dereference\nint qty = parse_qty(text).value_or(1);        // fallback</code></pre>\n<p>For results with more than two or three parts, define a small struct with named fields: clearer than <code>std::get&lt;2&gt;(t)</code>.</p>",
"ex": "#include <iostream>\n#include <optional>\n#include <string>\n#include <tuple>\n#include <vector>\n#include <utility>\n\nstd::pair<int, int> min_max(const std::vector<int>& v) {\n    int lo = v[0], hi = v[0];\n    for (int x : v) {\n        if (x < lo) lo = x;\n        if (x > hi) hi = x;\n    }\n    return {lo, hi};\n}\n\nstd::optional<int> find_index(const std::vector<std::string>& v, const std::string& target) {\n    for (std::size_t i = 0; i < v.size(); i++)\n        if (v[i] == target) return static_cast<int>(i);\n    return std::nullopt;\n}\n\nstd::tuple<std::string, int, double> top_driver() { return {\"Cy\", 14, 4.9}; }\n\nint main() {\n    auto [lo, hi] = min_max({12, 9, 15, 20});\n    std::cout << \"range \" << lo << \"..\" << hi << \"\\n\";\n    std::vector<std::string> drivers{\"Ana\", \"Ben\", \"Cy\"};\n    if (auto i = find_index(drivers, \"Ben\")) std::cout << \"Ben at \" << *i << \"\\n\";\n    std::cout << \"Zed at \" << find_index(drivers, \"Zed\").value_or(-1) << \"\\n\";\n    auto [name, runs, rating] = top_driver();\n    std::cout << name << \" did \" << runs << \" runs, rated \" << rating << \"\\n\";\n}",
"task": "<p>Write <code>std::optional&lt;int&gt; parse_qty(const std::string&amp; s)</code> (only digits, value 1 to 99, otherwise empty) and <code>std::pair&lt;int, int&gt; split_minutes(int total)</code> returning hours and minutes. For the inputs <code>\"3\"</code>, <code>\"abc\"</code>, <code>\"120\"</code>, <code>\"12\"</code> print <code>3</code>, <code>default 1</code>, <code>default 1</code>, <code>12</code> using <code>value_or</code> only to supply the default text (test with <code>if (auto q = ...)</code>). Then unpack <code>split_minutes(135)</code> with a structured binding: <code>2h 15m</code>.</p>",
"st": "#include <iostream>\n#include <optional>\n#include <string>\n#include <utility>\n#include <cctype>\n\nint main() {\n    std::string inputs[] = {\"3\", \"abc\", \"120\", \"12\"};\n\n}",
"ck": "assert(/std::optional\\s*<\\s*int\\s*>\\s+parse_qty\\s*\\(\\s*const\\s+std::string\\s*&\\s*s\\s*\\)/.test(code), \"Write std::optional<int> parse_qty(const std::string& s).\");\nassert(/std::nullopt|return\\s*\\{\\s*\\}/.test(code), \"Return std::nullopt when invalid.\");\nassert(/auto\\s*\\[\\s*\\w+\\s*,\\s*\\w+\\s*\\]\\s*=\\s*split_minutes/.test(code), \"Unpack split_minutes with a structured binding.\");\nassert(out.trim() === \"3\\ndefault 1\\ndefault 1\\n12\\n2h 15m\", \"Check the five lines.\");",
"h": "if (auto q = parse_qty(s)) std::cout << *q << \"\\n\"; else std::cout << \"default 1\\n\";",
"s": "#include <iostream>\n#include <optional>\n#include <string>\n#include <utility>\n#include <cctype>\n\nstd::optional<int> parse_qty(const std::string& s) {\n    if (s.empty() || s.size() > 2) return std::nullopt;\n    for (char c : s) if (!std::isdigit(static_cast<unsigned char>(c))) return std::nullopt;\n    int v = std::stoi(s);\n    if (v < 1 || v > 99) return std::nullopt;\n    return v;\n}\n\nstd::pair<int, int> split_minutes(int total) {\n    return {total / 60, total % 60};\n}\n\nint main() {\n    std::string inputs[] = {\"3\", \"abc\", \"120\", \"12\"};\n    for (const auto& s : inputs) {\n        if (auto q = parse_qty(s)) std::cout << *q << \"\\n\";\n        else std::cout << \"default \" << parse_qty(s).value_or(1) << \"\\n\";\n    }\n    auto [h, m] = split_minutes(135);\n    std::cout << h << \"h \" << m << \"m\\n\";\n}",
"deeper": "<p>Dereferencing an empty optional with <code>*</code> is undefined behaviour; <code>.value()</code> throws <code>std::bad_optional_access</code> instead. Check first, or use <code>value_or</code>.</p>\n<p>C++23 adds monadic operations (<code>and_then</code>, <code>transform</code>, <code>or_else</code>) to chain optionals, like Java's Optional and Rust's Option, and <code>std::expected&lt;T, E&gt;</code> for \"a value or an error\".</p>\n<p>Structured bindings work with arrays, pairs, tuples and any struct whose members are all public: <code>auto [id, cents] = order;</code>.</p>",
"terms": [
[
"std",
"pair :: Two values, first and second."
],
[
"std",
"tuple :: A fixed group of any number of values."
],
[
"std",
"optional :: Either a value or nothing (std::nullopt)."
],
[
"value_or",
"Returns the value, or a fallback if empty."
]
],
"mistakes": [
"Dereferencing an empty optional.",
"Tuples with many unnamed fields (use a struct).",
"Returning -1 as \"not found\" when optional says it clearly."
],
"recap": [
"Return pairs/tuples/structs for several results.",
"auto [a, b] = ... to unpack.",
"optional for maybe-values; check before using.",
"value_or for defaults."
],
"qs": [
{
"q": "What's printed?",
"w": "b is empty.",
"p": 1,
"c": "#include <iostream>\n#include <optional>\nint main() {\n    std::optional<int> a = 5, b;\n    std::cout << a.value_or(0) + b.value_or(10) << \"\\n\";\n}",
"a": "15"
},
{
"q": "What does std::optional<int>{}.value() do?",
"w": "Use value_or or check first.",
"o": [
"Throws std::bad_optional_access",
"Returns 0",
"Returns garbage"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Unpacked in order.",
"p": 1,
"c": "#include <iostream>\n#include <utility>\nint main() {\n    std::pair<int, char> p{7, 'x'};\n    auto [n, c] = p;\n    std::cout << c << n << \"\\n\";\n}",
"a": "x7"
},
{
"q": "Which value represents an empty optional?",
"w": "Like null, but typed.",
"a": [
"std::nullopt",
"nullopt"
]
},
{
"q": "When should you prefer a struct over a tuple?",
"w": "Readability.",
"o": [
"When the parts need meaningful names",
"Never",
"Only for two values"
],
"a": 0
},
{
"q": "Which header provides std::optional?",
"w": "C++17.",
"o": [
"<optional>",
"<utility>",
"<tuple>"
],
"a": 0
}
],
"exOut": "range 9..20\nBen at 1\nZed at -1\nCy did 14 runs, rated 4.9"
},
{
"t": "Files with fstream",
"m": 12,
"b": "<p>File streams (header <code>&lt;fstream&gt;</code>) work exactly like cout and string streams:</p>\n<pre><code>std::ofstream out{\"orders.csv\"};            // opens for writing (truncates)\nif (!out) { /* couldn't open */ }\nout &lt;&lt; \"id,sku,qty\\n\" &lt;&lt; 1007 &lt;&lt; \",PB-12,2\\n\";\n// closed automatically when out goes out of scope\n\nstd::ifstream in{\"orders.csv\"};\nstd::string line;\nwhile (std::getline(in, line)) { ... }\n\nstd::ofstream log{\"log.txt\", std::ios::app};  // append</code></pre>\n<ul><li>Files close themselves when the stream object is destroyed: this is <strong>RAII</strong> (resource acquisition is initialisation), C++'s answer to C's forgotten <code>fclose</code>. Level 3 explains it fully.</li><li>Test the stream (<code>if (!in)</code>) after opening and use reads as loop conditions.</li><li><code>&lt;filesystem&gt;</code> (C++17) handles paths, existence checks, sizes and removal: <code>std::filesystem::remove(\"orders.csv\")</code>.</li></ul>",
"ex": "#include <iostream>\n#include <fstream>\n#include <sstream>\n#include <string>\n#include <filesystem>\n\nint main() {\n    {\n        std::ofstream out{\"orders.csv\"};\n        if (!out) return 1;\n        out << \"id,sku,qty\\n\" << \"1007,PB-12,2\\n\" << \"1008,OAT-1,1\\n\";\n    }\n    {\n        std::ofstream more{\"orders.csv\", std::ios::app};\n        more << \"1009,TEA-9,3\\n\";\n    }\n    std::ifstream in{\"orders.csv\"};\n    std::string line;\n    int lineno = 0, total = 0;\n    while (std::getline(in, line)) {\n        if (++lineno == 1) continue;\n        std::istringstream fields{line};\n        std::string id, sku, qty;\n        std::getline(fields, id, ',');\n        std::getline(fields, sku, ',');\n        std::getline(fields, qty, ',');\n        total += std::stoi(qty);\n        std::cout << sku << \" x\" << qty << \"\\n\";\n    }\n    in.close();\n    std::cout << \"total qty \" << total << \", file size \" << std::filesystem::file_size(\"orders.csv\") << \" bytes\\n\";\n    std::filesystem::remove(\"orders.csv\");\n    std::cout << \"exists after remove: \" << std::filesystem::exists(\"orders.csv\") << \"\\n\";\n}",
"task": "<p>Write <code>bool save_prices(const std::string&amp; path, const std::map&lt;std::string, int&gt;&amp; prices)</code> writing <code>sku,cents</code> lines, and <code>std::map&lt;std::string, int&gt; load_prices(const std::string&amp; path)</code> reading them back (split with <code>getline(fields, part, ',')</code>; skip lines whose cents aren't a number). Save the starter's map, append a bad line <code>\"BAD-1,lots\"</code> with <code>std::ios::app</code>, load it back and print each entry as <code>MLK-2 389</code>, then <code>loaded 3</code>. Remove the file with <code>std::filesystem::remove</code>.</p>",
"st": "#include <iostream>\n#include <fstream>\n#include <sstream>\n#include <string>\n#include <map>\n#include <filesystem>\n\nint main() {\n    std::map<std::string, int> prices{{\"PB-12\", 449}, {\"OAT-1\", 389}, {\"MLK-2\", 389}};\n\n}",
"ck": "assert(/std::ofstream/.test(code) && /std::ifstream/.test(code), \"Write with std::ofstream and read with std::ifstream.\");\nassert(/std::ios::app/.test(code), \"Append the bad line with std::ios::app.\");\nassert(/filesystem::remove/.test(code), \"Remove the file with std::filesystem::remove.\");\nassert(out.trim() === \"MLK-2 389\\nOAT-1 389\\nPB-12 449\\nloaded 3\", \"Check the four lines.\");",
"h": "In load_prices: std::string sku, cents; if (std::getline(fields, sku, ',') && std::getline(fields, cents) && is all digits) result[sku] = std::stoi(cents);",
"s": "#include <iostream>\n#include <fstream>\n#include <sstream>\n#include <string>\n#include <map>\n#include <filesystem>\n#include <cctype>\n\nbool save_prices(const std::string& path, const std::map<std::string, int>& prices) {\n    std::ofstream out{path};\n    if (!out) return false;\n    for (const auto& [sku, cents] : prices) out << sku << \",\" << cents << \"\\n\";\n    return static_cast<bool>(out);\n}\n\nbool all_digits(const std::string& s) {\n    if (s.empty()) return false;\n    for (char c : s) if (!std::isdigit(static_cast<unsigned char>(c))) return false;\n    return true;\n}\n\nstd::map<std::string, int> load_prices(const std::string& path) {\n    std::map<std::string, int> result;\n    std::ifstream in{path};\n    std::string line;\n    while (std::getline(in, line)) {\n        std::istringstream fields{line};\n        std::string sku, cents;\n        if (std::getline(fields, sku, ',') && std::getline(fields, cents) && all_digits(cents)) {\n            result[sku] = std::stoi(cents);\n        }\n    }\n    return result;\n}\n\nint main() {\n    std::map<std::string, int> prices{{\"PB-12\", 449}, {\"OAT-1\", 389}, {\"MLK-2\", 389}};\n    if (!save_prices(\"prices.csv\", prices)) return 1;\n    {\n        std::ofstream more{\"prices.csv\", std::ios::app};\n        more << \"BAD-1,lots\\n\";\n    }\n    auto loaded = load_prices(\"prices.csv\");\n    for (const auto& [sku, cents] : loaded) std::cout << sku << \" \" << cents << \"\\n\";\n    std::cout << \"loaded \" << loaded.size() << \"\\n\";\n    std::filesystem::remove(\"prices.csv\");\n}",
"deeper": "<p>The extra braces <code>{ ... }</code> in the example create a scope so the stream is destroyed (and the file flushed and closed) before it's reopened. That's RAII in action: cleanup is tied to scope, so it can't be forgotten, even if an exception is thrown.</p>\n<p><code>std::getline(stream, part, ',')</code> splits on any delimiter, a simple CSV splitter (without quote handling).</p>\n<p>Streams are flexible but not the fastest; for very large files, reading whole buffers or using memory-mapped files is faster. Measure before optimising.</p>",
"terms": [
[
"std",
"ofstream / std::ifstream :: Output and input file streams."
],
[
"std",
"ios::app :: Open in append mode."
],
[
"RAII",
"Resource cleanup tied to an object's lifetime."
],
[
"std",
"filesystem :: The C++17 library for paths and file operations."
]
],
"mistakes": [
"Not checking that the file opened.",
"Reopening a file before the previous stream was closed.",
"Assuming getline with ',' handles quoted CSV."
],
"recap": [
"ofstream/ifstream like cout/cin.",
"Files close automatically at scope end (RAII).",
"getline(stream, part, ',') to split.",
"std::filesystem for paths and removal."
],
"qs": [
{
"q": "When does a std::ofstream close its file?",
"w": "RAII.",
"o": [
"When the stream object is destroyed (or close() is called)",
"Only when close() is called",
"Never"
],
"a": 0
},
{
"q": "Which flag opens a file for appending?",
"w": "Otherwise ofstream truncates.",
"a": "std::ios::app"
},
{
"q": "What's printed?",
"w": "Empty fields are kept.",
"p": 1,
"c": "#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\n    std::istringstream in{\"a,b,,d\"};\n    std::string part;\n    int n = 0;\n    while (std::getline(in, part, ',')) n++;\n    std::cout << n << \"\\n\";\n}",
"a": "4"
},
{
"q": "How do you check that a file stream opened?",
"w": "Streams convert to bool.",
"o": [
"if (!stream) or stream.is_open()",
"stream == nullptr",
"stream.size() > 0"
],
"a": 0
},
{
"q": "Which C++17 header removes files and checks paths?",
"w": "std::filesystem.",
"o": [
"<filesystem>",
"<fstream>",
"<cstdio>"
],
"a": 0
},
{
"q": "What does RAII stand for?",
"w": "Cleanup tied to lifetime.",
"a": [
"resource acquisition is initialization",
"Resource Acquisition Is Initialization"
]
}
],
"exOut": "PB-12 x2\nOAT-1 x1\nTEA-9 x3\ntotal qty 6, file size 50 bytes\nexists after remove: 0"
},
{
"t": "Level project: a stock tracker",
"m": 35,
"project": true,
"b": "<p>Track a store's stock through a day of events, using this level's tools. Requirements:</p>\n<ul><li>Events are text lines: <code>RECV sku qty</code>, <code>SELL sku qty</code>, <code>COUNT sku qty</code> (a physical count that overrides the stored quantity and records the difference as shrinkage).</li><li>A <code>std::map&lt;std::string, int&gt;</code> of stock; a <code>std::vector&lt;std::string&gt;</code> of rejected events with reasons (unknown command, bad quantity via an <code>std::optional&lt;int&gt;</code> parser, selling more than in stock).</li><li>A <code>std::map&lt;std::string, int&gt;</code> of shrinkage per SKU.</li><li>Functions: <code>std::optional&lt;int&gt; parse_qty(const std::string&amp;)</code>, <code>bool apply(const std::string&amp; line, std::map&lt;...&gt;&amp; stock, std::map&lt;...&gt;&amp; shrink, std::string&amp; error)</code>.</li><li>Write the final stock to <code>stock.csv</code> with ofstream, read it back to count lines, remove it, and print a report: stock per SKU, rejections, shrinkage, and the SKU with the lowest stock found with <code>std::ranges::min_element</code>.</li></ul>\n<p>The demo must print:</p>\n<pre><code>MLK-2 4\nOAT-1 18\nPB-12 7\nrejected: SELL TEA-9 2 (only 0 in stock)\nrejected: SELL PB-12 lots (bad quantity)\nrejected: MOVE OAT-1 3 (unknown command)\nshrinkage: PB-12 2\nlowest: MLK-2 (4)\nsaved 3 lines</code></pre>",
"ex": "#include <iostream>\n#include <map>\n#include <string>\n#include <algorithm>\n\nint main() {\n    std::map<std::string, int> stock{{\"a\", 5}, {\"b\", 2}, {\"c\", 9}};\n    auto low = std::ranges::min_element(stock, [](const auto& x, const auto& y) { return x.second < y.second; });\n    std::cout << low->first << \" \" << low->second << \"\\n\";\n}",
"task": "<p>Build the tracker so the demo prints the expected output.</p>",
"st": "#include <iostream>\n#include <fstream>\n#include <sstream>\n#include <string>\n#include <vector>\n#include <map>\n#include <optional>\n#include <algorithm>\n#include <filesystem>\n\nint main() {\n    std::vector<std::string> events{\n        \"RECV PB-12 10\", \"RECV OAT-1 20\", \"SELL PB-12 1\", \"SELL TEA-9 2\", \"RECV MLK-2 6\",\n        \"SELL PB-12 lots\", \"SELL OAT-1 2\", \"COUNT PB-12 7\", \"MOVE OAT-1 3\", \"SELL MLK-2 2\",\n    };\n\n}",
"ck": "assert(/std::optional\\s*<\\s*int\\s*>\\s+parse_qty\\s*\\(/.test(code), \"Write std::optional<int> parse_qty(...).\");\nassert(/bool\\s+apply\\s*\\(\\s*const\\s+std::string\\s*&\\s*line/.test(code), \"Write bool apply(const std::string& line, ...).\");\nassert(/std::map\\s*<\\s*std::string\\s*,\\s*int\\s*>/.test(code) && /std::vector\\s*<\\s*std::string\\s*>/.test(code), \"Use maps for stock and shrinkage and a vector for rejections.\");\nassert(/ofstream/.test(code) && /ifstream/.test(code) && /min_element/.test(code), \"Save/read with fstreams and find the lowest with min_element.\");\nassert(out.trim() === \"MLK-2 4\\nOAT-1 18\\nPB-12 7\\nrejected: SELL TEA-9 2 (only 0 in stock)\\nrejected: SELL PB-12 lots (bad quantity)\\nrejected: MOVE OAT-1 3 (unknown command)\\nshrinkage: PB-12 2\\nlowest: MLK-2 (4)\\nsaved 3 lines\", \"Check the report line by line.\");",
"h": "COUNT: int before = stock[sku]; if (before > qty) shrink[sku] += before - qty; stock[sku] = qty;",
"s": "#include <iostream>\n#include <fstream>\n#include <sstream>\n#include <string>\n#include <vector>\n#include <map>\n#include <optional>\n#include <algorithm>\n#include <filesystem>\n#include <cctype>\n\nstd::optional<int> parse_qty(const std::string& s) {\n    if (s.empty() || s.size() > 6) return std::nullopt;\n    for (char c : s) if (!std::isdigit(static_cast<unsigned char>(c))) return std::nullopt;\n    return std::stoi(s);\n}\n\nbool apply(const std::string& line, std::map<std::string, int>& stock, std::map<std::string, int>& shrink, std::string& error) {\n    std::istringstream in{line};\n    std::string cmd, sku, qty_text;\n    if (!(in >> cmd >> sku >> qty_text)) {\n        error = \"bad format\";\n        return false;\n    }\n    if (cmd != \"RECV\" && cmd != \"SELL\" && cmd != \"COUNT\") {\n        error = \"unknown command\";\n        return false;\n    }\n    auto qty = parse_qty(qty_text);\n    if (!qty) {\n        error = \"bad quantity\";\n        return false;\n    }\n    if (cmd == \"RECV\") {\n        stock[sku] += *qty;\n    } else if (cmd == \"SELL\") {\n        int have = stock.contains(sku) ? stock.at(sku) : 0;\n        if (*qty > have) {\n            error = \"only \" + std::to_string(have) + \" in stock\";\n            return false;\n        }\n        stock[sku] = have - *qty;\n    } else {\n        int before = stock.contains(sku) ? stock.at(sku) : 0;\n        if (before > *qty) shrink[sku] += before - *qty;\n        stock[sku] = *qty;\n    }\n    return true;\n}\n\nint main() {\n    std::vector<std::string> events{\n        \"RECV PB-12 10\", \"RECV OAT-1 20\", \"SELL PB-12 1\", \"SELL TEA-9 2\", \"RECV MLK-2 6\",\n        \"SELL PB-12 lots\", \"SELL OAT-1 2\", \"COUNT PB-12 7\", \"MOVE OAT-1 3\", \"SELL MLK-2 2\",\n    };\n    std::map<std::string, int> stock, shrink;\n    std::vector<std::string> rejected;\n    for (const auto& e : events) {\n        std::string error;\n        if (!apply(e, stock, shrink, error)) rejected.push_back(e + \" (\" + error + \")\");\n    }\n    for (const auto& [sku, qty] : stock) std::cout << sku << \" \" << qty << \"\\n\";\n    for (const auto& r : rejected) std::cout << \"rejected: \" << r << \"\\n\";\n    for (const auto& [sku, n] : shrink) std::cout << \"shrinkage: \" << sku << \" \" << n << \"\\n\";\n    auto low = std::ranges::min_element(stock, [](const auto& a, const auto& b) { return a.second < b.second; });\n    if (low != stock.end()) std::cout << \"lowest: \" << low->first << \" (\" << low->second << \")\\n\";\n    {\n        std::ofstream out{\"stock.csv\"};\n        for (const auto& [sku, qty] : stock) out << sku << \",\" << qty << \"\\n\";\n    }\n    std::ifstream in{\"stock.csv\"};\n    std::string line;\n    int lines = 0;\n    while (std::getline(in, line)) lines++;\n    in.close();\n    std::filesystem::remove(\"stock.csv\");\n    std::cout << \"saved \" << lines << \" lines\\n\";\n}",
"deeper": "<p>Shrinkage (stock lost to theft, damage or errors, found by physical counts) costs US retailers over a hundred billion dollars a year; recording it separately from sales is exactly what real inventory systems do.</p>\n<p>Notice the selling check reads with <code>contains</code>/<code>at</code> so a failed sale of an unknown SKU doesn't insert it with 0 stock. That's why TEA-9 doesn't appear in the stock list.</p>\n<p>Collecting errors in a vector and reporting them together, rather than stopping at the first, is how batch importers behave: one bad line shouldn't lose a day's data.</p>",
"terms": [
[
"shrinkage",
"Inventory lost between recorded and physical counts."
],
[
"physical count",
"Counting actual items on the shelf to correct records."
],
[
"batch processing",
"Handling many records, collecting errors instead of stopping."
]
],
"mistakes": [
"Using stock[sku] to read, inserting unknown SKUs.",
"Stopping at the first bad event.",
"Counting shrinkage when the count is higher than the record."
],
"recap": [
"map for stock, vector for errors.",
"optional for safe parsing.",
"min_element with a value comparator.",
"fstream save and read-back."
],
"mac": "<p>On your Mac, read the events from a file with <code>std::ifstream</code> and <code>getline</code> instead of the vector, and pass the file name as <code>argv[1]</code> (<code>int main(int argc, char* argv[])</code>).</p>",
"qs": [
{
"q": "What's PB-12's quantity just before the COUNT event?",
"w": "10 received, 1 sold.",
"a": "9"
},
{
"q": "Why doesn't TEA-9 appear in the stock list?",
"w": "contains/at instead of [].",
"o": [
"The failed sale read the map without inserting",
"TEA-9 was removed",
"Maps skip zero values"
],
"a": 0
},
{
"q": "How much shrinkage does COUNT PB-12 7 record?",
"w": "9 expected, 7 counted.",
"a": "2"
},
{
"q": "Which container collects the rejected events?",
"w": "In order.",
"o": [
"std::vector<std::string>",
"std::map",
"std::optional"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Nothing was inserted.",
"p": 1,
"c": "#include <iostream>\n#include <map>\n#include <string>\nint main() {\n    std::map<std::string, int> m;\n    int x = m.contains(\"a\") ? m.at(\"a\") : 0;\n    std::cout << x << m.size() << \"\\n\";\n}",
"a": "00"
},
{
"q": "Which algorithm finds the SKU with the lowest stock?",
"w": "Compare by .second.",
"o": [
"std::ranges::min_element with a comparator",
"std::ranges::sort",
"std::accumulate"
],
"a": 0
}
],
"exOut": "b 2"
}
],
"predict": [
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v{1, 2, 3};\n    v.insert(v.begin() + 1, 9);\n    std::cout << v[1] << v.size() << \"\\n\";\n}",
"o": [
"94",
"23"
],
"a": "94",
"why": "Inserted at index 1."
},
{
"c": "#include <iostream>\nvoid bump(int& x) { x++; }\nint main() {\n    int a = 1;\n    int& r = a;\n    bump(r);\n    bump(a);\n    std::cout << a << \"\\n\";\n}",
"o": [
"3",
"2"
],
"a": "3",
"why": "Both calls change a."
},
{
"c": "#include <iostream>\n#include <map>\nint main() {\n    std::map<int, char> m{{3, 'c'}, {1, 'a'}, {2, 'b'}};\n    for (auto [k, v] : m) std::cout << v;\n    std::cout << \"\\n\";\n}",
"o": [
"abc",
"cab"
],
"a": "abc",
"why": "Sorted by key."
},
{
"c": "#include <iostream>\n#include <optional>\nstd::optional<int> half(int x) { if (x % 2) return std::nullopt; return x / 2; }\nint main() {\n    std::cout << half(8).value_or(-1) << \" \" << half(7).value_or(-1) << \"\\n\";\n}",
"o": [
"4 -1",
"4 3"
],
"a": "4 -1",
"why": "7 is odd."
},
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{3, 1, 2};\n    auto copy = v;\n    std::ranges::sort(copy);\n    std::cout << v[0] << copy[0] << \"\\n\";\n}",
"o": [
"31",
"11"
],
"a": "31",
"why": "The original is untouched."
},
{
"c": "#include <iostream>\n#include <string>\nint f(const std::string& s) { return static_cast<int>(s.size()); }\nint f(int n) { return n * 10; }\nint main() {\n    std::cout << f(\"abc\") << \" \" << f(3) << \"\\n\";\n}",
"o": [
"3 30",
"30 30"
],
"a": "3 30",
"why": "A string literal picks the string overload."
},
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v(3, 7);\n    v.pop_back();\n    std::cout << v.size() << v.back() << \"\\n\";\n}",
"o": [
"27",
"37"
],
"a": "27",
"why": "Three sevens, then one removed."
},
{
"c": "#include <iostream>\n#include <unordered_map>\n#include <string>\nint main() {\n    std::unordered_map<std::string, int> m{{\"x\", 1}};\n    m[\"y\"];\n    std::cout << m.size() << m[\"y\"] << \"\\n\";\n}",
"o": [
"20",
"10"
],
"a": "20",
"why": "[] inserted \"y\" with 0."
},
{
"c": "#include <iostream>\n#include <tuple>\nint main() {\n    auto t = std::make_tuple(1, 2.5, 'z');\n    std::cout << std::get<2>(t) << std::get<0>(t) << \"\\n\";\n}",
"o": [
"z1",
"1z"
],
"a": "z1",
"why": "Index 2 then 0."
},
{
"c": "#include <iostream>\n#include <array>\nint main() {\n    std::array<int, 4> a{};\n    a[1] = 5;\n    int s = 0;\n    for (int x : a) s += x;\n    std::cout << s << a.size() << \"\\n\";\n}",
"o": [
"54",
"51"
],
"a": "54",
"why": "{} zero-initialises."
}
],
"bugs": [
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> week{12, 15, 9};\n    double avg = 0;\n    for (int d : week) avg += d;\n    avg /= 7;\n    std::cout << avg << \"\\n\";\n}",
"o": "12",
"tip": "Dividing by a hard-coded 7 ignores the vector's real size. Use week.size().",
"fix": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> week{12, 15, 9};\n    double avg = 0;\n    for (int d : week) avg += d;\n    avg /= static_cast<double>(week.size());\n    std::cout << avg << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\nvoid add_bonus(std::vector<int> scores) {\n    for (auto& s : scores) s += 10;\n}\nint main() {\n    std::vector<int> scores{50, 60};\n    add_bonus(scores);\n    std::cout << scores[0] << \" \" << scores[1] << \"\\n\";\n}",
"o": "60 70",
"tip": "The vector is passed by value; the function changes a copy. Take std::vector<int>&.",
"fix": "#include <iostream>\n#include <vector>\nvoid add_bonus(std::vector<int>& scores) {\n    for (auto& s : scores) s += 10;\n}\nint main() {\n    std::vector<int> scores{50, 60};\n    add_bonus(scores);\n    std::cout << scores[0] << \" \" << scores[1] << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v{5};\n    std::cout << \"slots: \" << v.size() << \"\\n\";\n}",
"o": "slots: 5",
"tip": "{5} makes one element with value 5. Use parentheses for a count: v(5).",
"fix": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v(5);\n    std::cout << \"slots: \" << v.size() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <map>\n#include <string>\nint main() {\n    std::map<std::string, int> stock{{\"oats\", 3}};\n    std::string items[] = {\"oats\", \"tea\", \"rice\"};\n    int known = 0;\n    for (const auto& i : items) if (stock[i] >= 0) known++;\n    std::cout << known << \" known, map size \" << stock.size() << \"\\n\";\n}",
"o": "1 known, map size 1",
"tip": "stock[i] inserts missing keys (with 0, which passes the test). Use contains.",
"fix": "#include <iostream>\n#include <map>\n#include <string>\nint main() {\n    std::map<std::string, int> stock{{\"oats\", 3}};\n    std::string items[] = {\"oats\", \"tea\", \"rice\"};\n    int known = 0;\n    for (const auto& i : items) if (stock.contains(i)) known++;\n    std::cout << known << \" known, map size \" << stock.size() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{4, 8, 15};\n    auto it = std::ranges::find(v, 16);\n    std::cout << \"found \" << *it << \"\\n\";\n}",
"o": "not found",
"tip": "find returned end(), and dereferencing it is undefined. Compare with end() first.",
"fix": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{4, 8, 15};\n    auto it = std::ranges::find(v, 16);\n    if (it != v.end()) std::cout << \"found \" << *it << \"\\n\";\n    else std::cout << \"not found\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <optional>\n#include <string>\nstd::optional<int> parse(const std::string& s) {\n    if (s.empty() || s[0] < '0' || s[0] > '9') return std::nullopt;\n    return std::stoi(s);\n}\nint main() {\n    auto q = parse(\"x\");\n    std::cout << \"qty \" << q.value_or(0) << \"\\n\";\n    auto r = parse(\"4\");\n    std::cout << \"qty \" << (r ? *r : 1) << \"\\n\";\n}",
"o": "qty 1\nqty 4",
"tip": "The fallback quantity is 0, so an unparseable entry orders nothing. The default quantity should be 1: value_or(1).",
"fix": "#include <iostream>\n#include <optional>\n#include <string>\nstd::optional<int> parse(const std::string& s) {\n    if (s.empty() || s[0] < '0' || s[0] > '9') return std::nullopt;\n    return std::stoi(s);\n}\nint main() {\n    auto q = parse(\"x\");\n    std::cout << \"qty \" << q.value_or(1) << \"\\n\";\n    auto r = parse(\"4\");\n    std::cout << \"qty \" << (r ? *r : 1) << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v{3, 6, 9};\n    for (std::size_t i = 0; i <= v.size(); i++) {\n        if (i == v.size()) break;\n        v[i] += 1;\n    }\n    int last = v[v.size()];\n    std::cout << v[0] << \" \" << last << \"\\n\";\n}",
"o": "4 10",
"tip": "v[v.size()] is one past the end. The last element is v.back() (or v[v.size() - 1]).",
"fix": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v{3, 6, 9};\n    for (auto& x : v) x += 1;\n    int last = v.back();\n    std::cout << v[0] << \" \" << last << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <string>\n#include <utility>\nstd::pair<int, int> hm(int minutes) { return {minutes % 60, minutes / 60}; }\nint main() {\n    auto [h, m] = hm(135);\n    std::cout << h << \"h \" << m << \"m\\n\";\n}",
"o": "2h 15m",
"tip": "The pair's parts are in the wrong order: hours first.",
"fix": "#include <iostream>\n#include <string>\n#include <utility>\nstd::pair<int, int> hm(int minutes) { return {minutes / 60, minutes % 60}; }\nint main() {\n    auto [h, m] = hm(135);\n    std::cout << h << \"h \" << m << \"m\\n\";\n}"
}
]
});
