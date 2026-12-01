/* generated from course-src/cpp/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Templates, lambdas and the STL",
"blurb": "Generic programming in C++: function templates, class templates, C++20 concepts, lambdas and captures, the standard algorithms in depth (transform, erase_if, partition, projections), the remaining containers and adaptors, and ranges with lazy views and pipes, ending with a sales-analytics pipeline.",
"lessons": [
{
"t": "Function templates",
"m": 12,
"b": "<p>A <strong>template</strong> lets one function work for many types. The compiler generates a version for each type you use (\"instantiation\"):</p>\n<pre><code>template &lt;typename T&gt;\nT largest(const std::vector&lt;T&gt;&amp; v) {\n    T best = v.front();\n    for (const T&amp; x : v) if (best &lt; x) best = x;\n    return best;\n}\n\nlargest(std::vector{3, 9, 4});                  // T = int, deduced\nlargest(std::vector&lt;std::string&gt;{\"pear\", \"fig\"});   // T = std::string</code></pre>\n<ul><li>Template arguments are usually deduced from the call; you can also write them: <code>largest&lt;double&gt;(...)</code>.</li><li>The type must support everything the body uses (here: copying and <code>&lt;</code>). Using a type that doesn't produces a compile error, historically a very long one; concepts (later this level) make these errors clear.</li><li>C++20 abbreviated templates: <code>auto twice(auto x) { return x + x; }</code>.</li><li>Templates are defined in headers, because the compiler needs the full body to instantiate them.</li></ul>",
"ex": "#include <iostream>\n#include <string>\n#include <vector>\n\ntemplate <typename T>\nT largest(const std::vector<T>& v) {\n    T best = v.front();\n    for (const T& x : v) if (best < x) best = x;\n    return best;\n}\n\ntemplate <typename T, typename U>\nauto weighted(T value, U weight) { return value * weight; }\n\nauto twice(auto x) { return x + x; }\n\nint main() {\n    std::cout << largest(std::vector{3, 9, 4}) << \"\\n\";\n    std::cout << largest(std::vector<std::string>{\"pear\", \"fig\", \"plum\"}) << \"\\n\";\n    std::cout << weighted(4, 2.5) << \" \" << weighted(3, 3) << \"\\n\";\n    std::cout << twice(21) << \" \" << twice(std::string{\"ab\"}) << \" \" << twice(1.25) << \"\\n\";\n}",
"task": "<p>Write <code>template &lt;typename T&gt; int count_between(const std::vector&lt;T&gt;&amp; v, const T&amp; lo, const T&amp; hi)</code> (inclusive) and <code>template &lt;typename T&gt; std::vector&lt;T&gt; repeat(const T&amp; value, int n)</code>. Use them with ints, doubles and strings: print <code>3</code> (ints 10..20 in {5, 10, 15, 20, 25}), <code>2</code> (doubles 1.0..2.0 in {0.5, 1.5, 2.0, 2.5}), <code>2</code> (strings \"b\"..\"d\" in {\"apple\", \"banana\", \"cherry\", \"egg\"}), and <code>na na na</code> from repeat.</p>",
"st": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n\n}",
"ck": "assert(/template\\s*<\\s*typename\\s+T\\s*>\\s*int\\s+count_between/.test(code), \"Write template <typename T> int count_between(...).\");\nassert(/template\\s*<\\s*typename\\s+T\\s*>\\s*std::vector\\s*<\\s*T\\s*>\\s+repeat/.test(code), \"Write template <typename T> std::vector<T> repeat(...).\");\nassert(out.trim() === \"3\\n2\\n2\\nna na na\", \"Print 3, 2, 2 and na na na.\");",
"h": "template <typename T> int count_between(const std::vector<T>& v, const T& lo, const T& hi) { int n = 0; for (const T& x : v) if (!(x < lo) && !(hi < x)) n++; return n; }",
"s": "#include <iostream>\n#include <string>\n#include <vector>\n\ntemplate <typename T>\nint count_between(const std::vector<T>& v, const T& lo, const T& hi) {\n    int n = 0;\n    for (const T& x : v) {\n        if (!(x < lo) && !(hi < x)) n++;\n    }\n    return n;\n}\n\ntemplate <typename T>\nstd::vector<T> repeat(const T& value, int n) {\n    return std::vector<T>(static_cast<std::size_t>(n), value);\n}\n\nint main() {\n    std::cout << count_between(std::vector<int>{5, 10, 15, 20, 25}, 10, 20) << \"\\n\";\n    std::cout << count_between(std::vector<double>{0.5, 1.5, 2.0, 2.5}, 1.0, 2.0) << \"\\n\";\n    std::cout << count_between(std::vector<std::string>{\"apple\", \"banana\", \"cherry\", \"egg\"}, std::string{\"b\"}, std::string{\"d\"}) << \"\\n\";\n    auto words = repeat(std::string{\"na\"}, 3);\n    for (std::size_t i = 0; i < words.size(); i++) std::cout << (i ? \" \" : \"\") << words[i];\n    std::cout << \"\\n\";\n}",
"deeper": "<p>Writing the comparison with only <code>&lt;</code> (<code>!(x &lt; lo)</code> instead of <code>x &gt;= lo</code>) means the template works for any type with <code>operator&lt;</code>, the same minimal requirement the standard library's algorithms use.</p>\n<p>Each instantiation is separate machine code specialised for its type, so templates are as fast as hand-written code (no virtual calls, everything can inline), at the cost of larger binaries and longer compile times.</p>\n<p>The string call passes <code>std::string{\"b\"}</code> explicitly: with plain <code>\"b\"</code>, T would be deduced as both std::string (from the vector) and const char* (from the literal), a deduction conflict.</p>",
"terms": [
[
"template",
"A pattern from which the compiler generates functions or classes for given types."
],
[
"instantiation",
"Generating code for a template with specific types."
],
[
"template argument deduction",
"The compiler inferring template types from call arguments."
],
[
"abbreviated template",
"A function with auto parameters (C++20)."
]
],
"mistakes": [
"Deduction conflicts between arguments (string vs literal).",
"Template definitions in .cpp files (link errors).",
"Requiring more operations than necessary from T."
],
"recap": [
"template <typename T> before the function.",
"Types are usually deduced.",
"T must support what the body uses.",
"Templates live in headers."
],
"qs": [
{
"q": "What's printed?",
"w": "Instantiated for int and double.",
"p": 1,
"c": "#include <iostream>\ntemplate <typename T> T sq(T x) { return x * x; }\nint main() {\n    std::cout << sq(3) << \" \" << sq(1.5) << \"\\n\";\n}",
"a": "9 2.25"
},
{
"q": "When are templates instantiated?",
"w": "Specialised machine code.",
"o": [
"At compile time, for each set of types used",
"At run time",
"When the program starts"
],
"a": 0
},
{
"q": "Why do template definitions usually go in headers?",
"w": "Otherwise: link errors.",
"o": [
"The compiler needs the full body to instantiate them where they're used",
"Headers compile faster",
"Templates can't be in .cpp files at all"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Abbreviated template.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nauto join(auto a, auto b) { return a + b; }\nint main() {\n    std::cout << join(2, 3) << join(std::string{\"a\"}, std::string{\"b\"}) << \"\\n\";\n}",
"a": "5ab"
},
{
"q": "What's the name for the compiler inferring T from the arguments?",
"w": "Explicit arguments override it.",
"a": [
"template argument deduction",
"deduction"
]
},
{
"q": "Do templates add run-time overhead compared with hand-written type-specific code?",
"w": "Zero-overhead abstraction.",
"o": [
"No, each instantiation is specialised code",
"Yes, a virtual call per use"
],
"a": 0
}
],
"exOut": "9\nplum\n10 9\n42 abab 2.5"
},
{
"t": "Class templates",
"m": 12,
"b": "<p>Classes can be templates too; every standard container is one (<code>std::vector&lt;T&gt;</code>, <code>std::map&lt;K, V&gt;</code>).</p>\n<pre><code>template &lt;typename T, std::size_t Capacity&gt;\nclass RingBuffer {\npublic:\n    bool push(const T&amp; v);\n    std::optional&lt;T&gt; pop();\nprivate:\n    std::array&lt;T, Capacity&gt; items_{};\n    std::size_t head_ = 0, count_ = 0;\n};\n\nRingBuffer&lt;int, 8&gt; recent_orders;</code></pre>\n<ul><li>Template parameters can be types or compile-time values (<code>std::size_t Capacity</code>).</li><li><strong>Class template argument deduction</strong> (CTAD, C++17) often lets you omit the arguments: <code>std::vector v{1, 2, 3};</code>, <code>std::pair p{1, 2.5};</code>.</li><li>Member functions defined outside the class need the template header again: <code>template &lt;typename T, std::size_t C&gt; bool RingBuffer&lt;T, C&gt;::push(...)</code>.</li><li>Only the member functions you actually call are instantiated.</li></ul>",
"ex": "#include <iostream>\n#include <array>\n#include <optional>\n#include <string>\n\ntemplate <typename T, std::size_t Capacity>\nclass RingBuffer {\npublic:\n    bool push(const T& v) {\n        if (count_ == Capacity) return false;\n        items_[(head_ + count_) % Capacity] = v;\n        ++count_;\n        return true;\n    }\n    std::optional<T> pop() {\n        if (count_ == 0) return std::nullopt;\n        T v = items_[head_];\n        head_ = (head_ + 1) % Capacity;\n        --count_;\n        return v;\n    }\n    std::size_t size() const { return count_; }\nprivate:\n    std::array<T, Capacity> items_{};\n    std::size_t head_ = 0, count_ = 0;\n};\n\ntemplate <typename T>\nstruct Stat {\n    T min, max;\n    void add(T v) { if (v < min) min = v; if (max < v) max = v; }\n};\n\nint main() {\n    RingBuffer<std::string, 2> rb;\n    std::cout << rb.push(\"a\") << rb.push(\"b\") << rb.push(\"c\") << \"\\n\";\n    std::cout << *rb.pop() << \" size \" << rb.size() << \"\\n\";\n    Stat s{5, 5};\n    for (int v : {3, 9, 4}) s.add(v);\n    std::cout << \"min \" << s.min << \" max \" << s.max << \"\\n\";\n}",
"task": "<p>Write <code>template &lt;typename K, typename V&gt; class Ledger</code> that records <code>void add(const K&amp; key, V amount)</code> into a <code>std::map&lt;K, V&gt;</code>, with <code>V total() const</code> and <code>std::optional&lt;K&gt; top() const</code> (the key with the largest amount, empty if none). Use it twice: <code>Ledger&lt;std::string, long&gt;</code> for tips per driver and <code>Ledger&lt;int, double&gt;</code> for miles per day. Print <code>tips 4400, top Cy</code> and <code>miles 41.5, top day 3</code>, then <code>empty top: none</code> for a new <code>Ledger&lt;std::string, int&gt;</code>.</p>",
"st": "#include <iostream>\n#include <map>\n#include <optional>\n#include <string>\n\nint main() {\n\n}",
"ck": "assert(/template\\s*<\\s*typename\\s+K\\s*,\\s*typename\\s+V\\s*>\\s*class\\s+Ledger/.test(code), \"Write template <typename K, typename V> class Ledger.\");\nassert(/std::optional\\s*<\\s*K\\s*>\\s+top\\s*\\(\\s*\\)\\s*const/.test(code), \"Write std::optional<K> top() const.\");\nassert(out.trim() === \"tips 4400, top Cy\\nmiles 41.5, top day 3\\nempty top: none\", \"Check the three lines.\");",
"h": "Use it: Ledger<std::string, long> tips; tips.add(\"Ana\", 1250); tips.add(\"Ben\", 800); tips.add(\"Cy\", 2100); tips.add(\"Ana\", 250); then miles: day 1: 12.5, day 2: 8, day 3: 21.",
"s": "#include <iostream>\n#include <map>\n#include <optional>\n#include <string>\n\ntemplate <typename K, typename V>\nclass Ledger {\npublic:\n    void add(const K& key, V amount) { entries_[key] += amount; }\n    V total() const {\n        V t{};\n        for (const auto& [k, v] : entries_) t += v;\n        return t;\n    }\n    std::optional<K> top() const {\n        if (entries_.empty()) return std::nullopt;\n        auto best = entries_.begin();\n        for (auto it = entries_.begin(); it != entries_.end(); ++it)\n            if (best->second < it->second) best = it;\n        return best->first;\n    }\nprivate:\n    std::map<K, V> entries_;\n};\n\nint main() {\n    Ledger<std::string, long> tips;\n    tips.add(\"Ana\", 1250);\n    tips.add(\"Ben\", 800);\n    tips.add(\"Cy\", 2100);\n    tips.add(\"Ana\", 250);\n    std::cout << \"tips \" << tips.total() << \", top \" << tips.top().value_or(\"?\") << \"\\n\";\n    Ledger<int, double> miles;\n    miles.add(1, 12.5);\n    miles.add(2, 8);\n    miles.add(3, 21);\n    std::cout << \"miles \" << miles.total() << \", top day \" << miles.top().value_or(0) << \"\\n\";\n    Ledger<std::string, int> empty;\n    std::cout << \"empty top: \" << empty.top().value_or(\"none\") << \"\\n\";\n}",
"deeper": "<p><code>V t{}</code> value-initialises: 0 for numbers, an empty string for strings. That's how generic code gets a \"zero\" for any type.</p>\n<p>Non-type template parameters like <code>Capacity</code> make sizes part of the type: <code>RingBuffer&lt;int, 8&gt;</code> and <code>RingBuffer&lt;int, 16&gt;</code> are different types, and the capacity costs no memory at run time.</p>\n<p>Templates can be specialised for particular types (<code>template &lt;&gt; class Ledger&lt;bool, bool&gt;</code>), which is how <code>std::vector&lt;bool&gt;</code> packs bits (a famous design mistake, since it doesn't behave like other vectors).</p>",
"terms": [
[
"class template",
"A class parameterised by types or values."
],
[
"non-type template parameter",
"A compile-time value parameter like std::size_t N."
],
[
"CTAD",
"Class template argument deduction from constructor arguments."
],
[
"value-initialisation",
"T{}, giving zero or empty for any type."
]
],
"mistakes": [
"Forgetting the template header on out-of-class member definitions.",
"Assuming V{} is meaningful for every type.",
"Over-generalising code that only ever uses one type."
],
"recap": [
"template <typename T> class X { ... };",
"Type and value parameters.",
"CTAD deduces arguments from constructors.",
"V{} for a generic zero."
],
"qs": [
{
"q": "What's printed?",
"w": "CTAD deduces Box<double>.",
"p": 1,
"c": "#include <iostream>\ntemplate <typename T> struct Box { T v; T twice() const { return v + v; } };\nint main() {\n    Box<int> a{4};\n    Box b{2.5};\n    std::cout << a.twice() << \" \" << b.twice() << \"\\n\";\n}",
"a": "8 5"
},
{
"q": "Are RingBuffer<int, 8> and RingBuffer<int, 16> the same type?",
"w": "Values are part of the type.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What does T{} give for T = std::string?",
"w": "Value-initialisation.",
"o": [
"An empty string",
"A null pointer",
"Undefined contents"
],
"a": 0
},
{
"q": "What's printed?",
"w": "N deduced from the array type.",
"p": 1,
"c": "#include <iostream>\n#include <array>\ntemplate <typename T, std::size_t N> std::size_t count(const std::array<T, N>&) { return N; }\nint main() {\n    std::array<char, 5> a{};\n    std::cout << count(a) << \"\\n\";\n}",
"a": "5"
},
{
"q": "What does CTAD stand for?",
"w": "C++17.",
"a": "class template argument deduction"
},
{
"q": "Which standard container is a famous specialisation mistake?",
"w": "It packs bits and doesn't hold real bools.",
"o": [
"std::vector<bool>",
"std::array<int, 0>",
"std::map<int, int>"
],
"a": 0
}
],
"exOut": "110\na size 1\nmin 3 max 9"
},
{
"t": "Concepts",
"m": 12,
"b": "<p>C++20 <strong>concepts</strong> state a template's requirements, so misuse fails with a clear message at the call site instead of pages of errors from inside the template:</p>\n<pre><code>template &lt;typename T&gt;\nconcept Priced = requires(const T&amp; item) {\n    { item.price_cents() } -&gt; std::convertible_to&lt;long&gt;;\n};\n\ntemplate &lt;Priced T&gt;                              // constrained template\nlong total(const std::vector&lt;T&gt;&amp; items);\n\nlong total(const std::vector&lt;Priced auto&gt;&amp;);       // ...or abbreviated</code></pre>\n<ul><li>The standard library provides many: <code>std::integral</code>, <code>std::floating_point</code>, <code>std::totally_ordered</code>, <code>std::invocable</code>, <code>std::ranges::range</code> (header <code>&lt;concepts&gt;</code>).</li><li>Combine with <code>&amp;&amp;</code>/<code>||</code>, or a <code>requires</code> clause: <code>template &lt;typename T&gt; requires std::integral&lt;T&gt; || std::floating_point&lt;T&gt;</code>.</li><li>Concepts also choose between overloads: a more constrained overload wins.</li><li><code>if constexpr</code> picks code paths at compile time inside a template.</li></ul>",
"ex": "#include <iostream>\n#include <concepts>\n#include <string>\n#include <vector>\n\ntemplate <typename T>\nconcept Priced = requires(const T& item) {\n    { item.price_cents() } -> std::convertible_to<long>;\n};\n\nstruct Snack { long cents; long price_cents() const { return cents; } };\nstruct Service { std::string name; long price_cents() const { return 2500; } };\n\nlong total(const std::vector<Priced auto>& items) {\n    long t = 0;\n    for (const auto& i : items) t += i.price_cents();\n    return t;\n}\n\ntemplate <typename T>\nrequires std::integral<T> || std::floating_point<T>\nT halve(T x) { return x / 2; }\n\nstd::string describe(std::integral auto x) { return \"integer \" + std::to_string(x); }\nstd::string describe(std::floating_point auto x) { return \"decimal \" + std::to_string(x); }\n\ntemplate <typename T>\nstd::string kind(const T&) {\n    if constexpr (std::integral<T>) return \"an integral type\";\n    else if constexpr (Priced<T>) return \"something with a price\";\n    else return \"something else\";\n}\n\nint main() {\n    std::cout << total(std::vector<Snack>{{199}, {349}}) << \" \" << total(std::vector<Service>{{\"tune-up\"}}) << \"\\n\";\n    std::cout << halve(9) << \" \" << halve(9.0) << \"\\n\";\n    std::cout << describe(7) << \", \" << describe(2.5) << \"\\n\";\n    std::cout << kind(3) << \", \" << kind(Snack{1}) << \", \" << kind(std::string{}) << \"\\n\";\n    // total(std::vector<int>{1, 2});   error: int does not satisfy Priced\n}",
"task": "<p>Define <code>concept HasWeight</code> requiring <code>t.grams()</code> convertible to <code>double</code>. Write <code>double shipping_cost(const std::vector&lt;HasWeight auto&gt;&amp; parcel)</code> charging $4.99 base plus $0.50 per started 500 g (total weight; use <code>std::ceil</code>). Write two types <code>Item{std::string name; double g; double grams() const;}</code> and <code>Box{int count; double each_g; double grams() const;}</code>. Also write a constrained <code>template &lt;std::integral T&gt; T round_up(T value, T step)</code>. Print <code>$6.49</code> for items of 300 g, 450 g and 600 g, <code>$5.99</code> for boxes {2×200 g, 1×350 g}, and <code>round_up(1352, 500) = 1500</code>.</p>",
"st": "#include <iostream>\n#include <concepts>\n#include <string>\n#include <vector>\n#include <cmath>\n#include <format>\n\nint main() {\n\n}",
"ck": "assert(/concept\\s+HasWeight\\s*=\\s*requires/.test(code), \"Define concept HasWeight with a requires expression.\");\nassert(/HasWeight\\s+auto/.test(code), \"Constrain shipping_cost with HasWeight auto.\");\nassert(/template\\s*<\\s*std::integral\\s+T\\s*>/.test(code), \"Constrain round_up with std::integral.\");\nassert(out.trim() === \"$6.49\\n$5.99\\nround_up(1352, 500) = 1500\", \"Check the three lines.\");",
"h": "double shipping_cost(const std::vector<HasWeight auto>& parcel) { double g = 0; for (const auto& p : parcel) g += p.grams(); return 4.99 + 0.5 * std::ceil(g / 500.0); }",
"s": "#include <iostream>\n#include <concepts>\n#include <string>\n#include <vector>\n#include <cmath>\n#include <format>\n\ntemplate <typename T>\nconcept HasWeight = requires(const T& t) {\n    { t.grams() } -> std::convertible_to<double>;\n};\n\nstruct Item {\n    std::string name;\n    double g;\n    double grams() const { return g; }\n};\n\nstruct Box {\n    int count;\n    double each_g;\n    double grams() const { return count * each_g; }\n};\n\ndouble shipping_cost(const std::vector<HasWeight auto>& parcel) {\n    double g = 0;\n    for (const auto& p : parcel) g += p.grams();\n    return 4.99 + 0.5 * std::ceil(g / 500.0);\n}\n\ntemplate <std::integral T>\nT round_up(T value, T step) {\n    return (value + step - 1) / step * step;\n}\n\nint main() {\n    std::vector<Item> items{{\"oats\", 300}, {\"rice\", 450}, {\"tea\", 600}};\n    std::vector<Box> boxes{{2, 200}, {1, 350}};\n    std::cout << std::format(\"${:.2f}\\n\", shipping_cost(items));\n    std::cout << std::format(\"${:.2f}\\n\", shipping_cost(boxes));\n    std::cout << \"round_up(1352, 500) = \" << round_up(1352, 500) << \"\\n\";\n}",
"deeper": "<p>Items weigh 1350 g: three started 500 g blocks, so 4.99 + 1.50 = 6.49. Boxes weigh 750 g: two blocks, 5.99.</p>\n<p>Concepts are compile-time interfaces: like the Clock interface in Level 4, but checked by the compiler with no virtual calls. Use them for generic code; use virtual interfaces when the type is chosen at run time.</p>\n<p>Before concepts, libraries used SFINAE (\"substitution failure is not an error\") and <code>std::enable_if</code> to constrain templates: powerful, but notoriously hard to read. Concepts replaced most of it.</p>",
"terms": [
[
"concept",
"A named compile-time requirement on template arguments."
],
[
"requires expression",
"requires(T t) { ... } listing operations that must compile."
],
[
"constrained template",
"A template restricted by a concept."
],
[
"if constexpr",
"A compile-time if inside templates."
]
],
"mistakes": [
"Unconstrained templates with confusing errors.",
"Over-constraining (requiring more than the code uses).",
"Using concepts when runtime polymorphism is needed."
],
"recap": [
"concept C = requires(...) { ... };",
"template <C T> or C auto parameters.",
"Standard concepts: integral, floating_point, totally_ordered...",
"if constexpr for compile-time branches."
],
"qs": [
{
"q": "What's printed?",
"w": "char is an integral type.",
"p": 1,
"c": "#include <iostream>\n#include <concepts>\nint f(std::integral auto) { return 1; }\nint f(std::floating_point auto) { return 2; }\nint main() {\n    std::cout << f(5) << f(5.0) << f('c') << \"\\n\";\n}",
"a": "121"
},
{
"q": "When are concepts checked?",
"w": "No run-time cost.",
"o": [
"At compile time",
"At run time",
"At link time"
],
"a": 0
},
{
"q": "Which keyword introduces a requirement block inside a concept?",
"w": "requires(const T& t) { ... }.",
"a": "requires"
},
{
"q": "What's printed?",
"w": "if constexpr picks at compile time.",
"p": 1,
"c": "#include <iostream>\n#include <concepts>\n#include <string>\ntemplate <typename T> std::string k(T) { if constexpr (std::integral<T>) return \"int\"; else return \"other\"; }\nint main() {\n    std::cout << k(1) << \" \" << k(1.5) << \"\\n\";\n}",
"a": "int other"
},
{
"q": "What older technique did concepts largely replace?",
"w": "Much clearer errors now.",
"o": [
"SFINAE and std::enable_if",
"Virtual functions",
"Macros"
],
"a": 0
},
{
"q": "Which standard concept accepts int, long and char?",
"w": "Integral types.",
"o": [
"std::integral",
"std::floating_point",
"std::invocable"
],
"a": 0
}
],
"exOut": "548 2500\n4 4.5\ninteger 7, decimal 2.500000\nan integral type, something with a price, something else"
},
{
"t": "Lambdas",
"m": 14,
"b": "<p>A <strong>lambda</strong> is an unnamed function written inline, the usual way to customise algorithms:</p>\n<pre><code>auto is_big = [](long cents) { return cents &gt;= 2000; };\nstd::ranges::count_if(orders, [](const Order&amp; o) { return o.cents &gt;= 2000; });\n\nlong limit = 2000;\nauto over = [limit](long c) { return c &gt; limit; };      // capture by value (a copy)\nint count = 0;\nauto tally = [&amp;count](long) { ++count; };              // capture by reference\nauto adder = [total = 0](long c) mutable { total += c; return total; };   // init-capture with state</code></pre>\n<ul><li><code>[]</code> captures nothing; <code>[x]</code> copies x; <code>[&amp;x]</code> refers to x; <code>[=]</code>/<code>[&amp;]</code> capture everything used (prefer listing captures explicitly).</li><li>Reference captures must not outlive the variables they refer to (returning such a lambda is a dangling-reference bug).</li><li>Each lambda has a unique type; store one in <code>auto</code>, or in <code>std::function&lt;R(Args)&gt;</code> when you need a single type for different callables (with some overhead).</li><li>Generic lambdas take <code>auto</code> parameters; lambdas can be <code>constexpr</code> and recursive (C++23 makes that easy).</li></ul>",
"ex": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <functional>\n#include <string>\n\nstruct Order { int id; std::string driver; long cents; };\n\nstd::function<bool(const Order&)> make_filter(long min_cents) {\n    return [min_cents](const Order& o) { return o.cents >= min_cents; };\n}\n\nint main() {\n    std::vector<Order> orders{{1, \"Ana\", 2450}, {2, \"Ben\", 1800}, {3, \"Ana\", 3125}, {4, \"Cy\", 990}};\n    auto big = std::ranges::count_if(orders, [](const Order& o) { return o.cents >= 2000; });\n    std::cout << big << \" big orders\\n\";\n\n    long ana_total = 0;\n    std::ranges::for_each(orders, [&ana_total](const Order& o) { if (o.driver == \"Ana\") ana_total += o.cents; });\n    std::cout << \"Ana \" << ana_total << \"\\n\";\n\n    std::ranges::sort(orders, [](const Order& a, const Order& b) { return a.cents > b.cents; });\n    std::cout << \"largest first: \" << orders.front().id << \"\\n\";\n\n    auto running = [sum = 0L](long c) mutable { sum += c; return sum; };\n    std::cout << running(100) << \" \" << running(250) << \"\\n\";\n\n    auto filter = make_filter(1000);\n    std::cout << \"passes 1000? \" << filter(orders.back()) << \"\\n\";\n    auto show = [](const auto& x) { std::cout << \"[\" << x << \"]\"; };\n    show(42); show(\"text\"); show(1.5);\n    std::cout << \"\\n\";\n}",
"task": "<p>Using lambdas with algorithms: sort the drivers by tips descending, breaking ties by name ascending; count drivers with tips over a <code>threshold</code> captured by value; build a <code>std::function&lt;long(long)&gt;</code> named <code>bonus</code> that adds 10% to amounts over $20.00 (capture the rate by value); and a mutable lambda that numbers lines (<code>1. Ana</code>…). Print the numbered sorted list, then <code>3 over $15.00</code>, then <code>bonus: 2310 900</code> for 2100 and 900.</p>",
"st": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <functional>\n\nint main() {\n    struct Driver { std::string name; long tips; };\n    std::vector<Driver> drivers{{\"Ben\", 1750}, {\"Ana\", 1550}, {\"Dee\", 900}, {\"Cy\", 1750}};\n    long threshold = 1500;\n\n}",
"ck": "assert(/sort\\s*\\([^;]*\\[/.test(code.replace(/\\n/g, \" \")), \"Sort with a lambda comparator.\");\nassert(/\\[\\s*threshold\\s*\\]/.test(code), \"Capture threshold by value: [threshold].\");\nassert(/std::function\\s*<\\s*long\\s*\\(\\s*long\\s*\\)\\s*>\\s+bonus/.test(code), \"Store bonus in std::function<long(long)>.\");\nassert(/mutable/.test(code), \"Use a mutable lambda to number the lines.\");\nassert(out.trim() === \"1. Ben\\n2. Cy\\n3. Ana\\n4. Dee\\n3 over $15.00\\nbonus: 2310 900\", \"Check the output.\");",
"h": "std::ranges::sort(drivers, [](const Driver& a, const Driver& b) { return a.tips != b.tips ? a.tips > b.tips : a.name < b.name; });",
"s": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <functional>\n\nint main() {\n    struct Driver { std::string name; long tips; };\n    std::vector<Driver> drivers{{\"Ben\", 1750}, {\"Ana\", 1550}, {\"Dee\", 900}, {\"Cy\", 1750}};\n    long threshold = 1500;\n    std::ranges::sort(drivers, [](const Driver& a, const Driver& b) {\n        return a.tips != b.tips ? a.tips > b.tips : a.name < b.name;\n    });\n    auto number = [n = 0](const std::string& name) mutable { return std::to_string(++n) + \". \" + name; };\n    for (const auto& d : drivers) std::cout << number(d.name) << \"\\n\";\n    auto over = std::ranges::count_if(drivers, [threshold](const Driver& d) { return d.tips > threshold; });\n    std::cout << over << \" over $15.00\\n\";\n    double rate = 0.10;\n    std::function<long(long)> bonus = [rate](long cents) {\n        return cents > 2000 ? cents + static_cast<long>(cents * rate) : cents;\n    };\n    std::cout << \"bonus: \" << bonus(2100) << \" \" << bonus(900) << \"\\n\";\n}",
"deeper": "<p>Ties are why the comparator has two parts: Ben and Cy both have $17.50, so the name decides. A comparator must be a strict weak ordering (never true for equal elements), or sort's behaviour is undefined.</p>\n<p>A lambda is syntactic sugar for a small class with an <code>operator()</code> (a \"function object\" or functor); captures become its members. That's why a mutable lambda can keep state between calls, and why lambdas inline perfectly in algorithms.</p>\n<p><code>std::function</code> type-erases any callable with a matching signature, which costs an indirect call and possibly a heap allocation; prefer <code>auto</code> or a template parameter for hot paths, and std::function for storing callbacks of varying types.</p>",
"terms": [
[
"lambda",
"An inline anonymous function, [captures](params) { body }."
],
[
"capture",
"Making outside variables available inside a lambda."
],
[
"mutable lambda",
"A lambda allowed to modify its by-value captures."
],
[
"std",
"function :: A type-erased wrapper for any callable with a given signature."
],
[
"function object",
"An object with operator(), like a lambda."
]
],
"mistakes": [
"[&] captures in lambdas that outlive the scope.",
"Forgetting mutable when changing a by-value capture.",
"std::function where auto would do."
],
"recap": [
"[](args) { ... } inline functions.",
"[x] copy, [&x] reference, init-captures for state.",
"Pass lambdas to algorithms.",
"std::function to store callables uniformly."
],
"qs": [
{
"q": "What's printed?",
"w": "The copy was taken at creation.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    int x = 1;\n    auto byval = [x] { return x; };\n    auto byref = [&x] { return x; };\n    x = 5;\n    std::cout << byval() << byref() << \"\\n\";\n}",
"a": "15"
},
{
"q": "Which keyword lets a lambda modify its by-value captures?",
"w": "State between calls.",
"a": "mutable"
},
{
"q": "What's printed?",
"w": "10, 11, then 12.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    auto counter = [n = 10]() mutable { return n++; };\n    counter(); counter();\n    std::cout << counter() << \"\\n\";\n}",
"a": "12"
},
{
"q": "What's a lambda underneath?",
"w": "A function object.",
"o": [
"An object of an unnamed class with operator()",
"A function pointer always",
"A macro"
],
"a": 0
},
{
"q": "Why is returning a lambda that captures a local by reference dangerous?",
"w": "Capture by value instead.",
"o": [
"The local dies, leaving a dangling reference inside the lambda",
"Lambdas can't be returned",
"It copies the local twice"
],
"a": 0
},
{
"q": "What's printed?",
"w": "std::function can hold different lambdas.",
"p": 1,
"c": "#include <iostream>\n#include <functional>\nint main() {\n    std::function<int(int)> f = [](int a) { return a * 2; };\n    f = [](int a) { return a + 100; };\n    std::cout << f(1) << \"\\n\";\n}",
"a": "101"
}
],
"exOut": "2 big orders\nAna 5575\nlargest first: 3\n100 350\npasses 1000? 0\n[42][text][1.5]"
},
{
"t": "Algorithms in depth",
"m": 14,
"b": "<p>Beyond sort and find, the algorithm library covers most loops you'd write:</p>\n<pre><code>std::ranges::transform(prices, out.begin(), [](long c) { return c * 2; });     // map\nstd::erase_if(v, [](long c) { return c &lt; 0; });                               // C++20 remove matching\nauto [yes, no] = ...; std::ranges::partition(v, pred);                        // split in place\nstd::ranges::any_of / all_of / none_of(v, pred)\nstd::ranges::sort(orders, {}, &amp;Order::cents);                                // projection: sort by a member\nstd::ranges::max_element(orders, {}, &amp;Order::cents)\nstd::ranges::unique (after sort), std::ranges::reverse, std::ranges::rotate\nstd::reduce / std::transform_reduce (numeric, parallelisable)</code></pre>\n<ul><li><strong>Projections</strong> (C++20 ranges) apply a member or function to each element before comparing, replacing many custom comparators: <code>sort(v, {}, &amp;Order::driver)</code>.</li><li>Classic algorithms \"remove\" by shifting kept elements forward; you must erase the tail (the erase-remove idiom). C++20's <code>std::erase_if</code> does both.</li><li>Many algorithms have parallel versions: <code>std::sort(std::execution::par, ...)</code>.</li></ul>",
"ex": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n#include <string>\n\nstruct Order { int id; std::string driver; long cents; };\n\nint main() {\n    std::vector<Order> orders{{1, \"Cy\", 990}, {2, \"Ana\", 2450}, {3, \"Ben\", -100}, {4, \"Ana\", 3125}, {5, \"Ben\", 1800}};\n    std::erase_if(orders, [](const Order& o) { return o.cents < 0; });\n    std::ranges::sort(orders, {}, &Order::driver);\n    for (const auto& o : orders) std::cout << o.driver << o.id << \" \";\n    std::cout << \"\\n\";\n    auto biggest = std::ranges::max_element(orders, {}, &Order::cents);\n    std::cout << \"biggest #\" << biggest->id << \"\\n\";\n    std::vector<long> doubled(orders.size());\n    std::ranges::transform(orders, doubled.begin(), [](const Order& o) { return o.cents * 2; });\n    std::cout << \"doubled total \" << std::accumulate(doubled.begin(), doubled.end(), 0L) << \"\\n\";\n    std::cout << \"all positive? \" << std::ranges::all_of(orders, [](const Order& o) { return o.cents > 0; }) << \"\\n\";\n    auto split = std::ranges::partition(orders, [](const Order& o) { return o.cents >= 2000; });\n    std::cout << \"big ones: \" << (split.begin() - orders.begin()) << \"\\n\";\n    long total = std::transform_reduce(orders.begin(), orders.end(), 0L, std::plus<>{}, [](const Order& o) { return o.cents; });\n    std::cout << \"total \" << total << \"\\n\";\n}",
"task": "<p>Given the day's sales, without hand-written loops: remove refunds (negative amounts) with <code>std::erase_if</code>; sort by category then by cents descending (a lambda comparator, or two stable sorts); compute each sale with 7.25% tax using <code>std::ranges::transform</code> into a new vector (round half up with <code>(c * 725 + 5000) / 10000</code> added to c); check with <code>any_of</code> whether any sale exceeds $50; and find the cheapest sale with a projection. Print the sorted list as <code>bakery:599 bakery:449 dairy:389 produce:1299 produce:249</code>, then <code>with tax: 642 482 417 1393 267</code>, <code>over $50? no</code>, <code>cheapest 249</code>.</p>",
"st": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n\nint main() {\n    struct Sale { std::string category; long cents; };\n    std::vector<Sale> sales{{\"produce\", 249}, {\"dairy\", 389}, {\"bakery\", 449}, {\"produce\", -249}, {\"produce\", 1299}, {\"bakery\", 599}};\n\n}",
"ck": "assert(/erase_if\\s*\\(/.test(code), \"Remove refunds with std::erase_if.\");\nassert(/transform\\s*\\(/.test(code) && /any_of\\s*\\(/.test(code), \"Use transform and any_of.\");\nassert(/min_element\\s*\\([^;]*&Sale::cents/.test(code.replace(/\\n/g, \" \")), \"Find the cheapest with a projection (&Sale::cents).\");\nassert(!/for\\s*\\(\\s*(std::size_t|int|auto)\\s+\\w+\\s*=/.test(code), \"No index loops: use algorithms (a range-for to print is fine).\");\nassert(out.trim() === \"bakery:599 bakery:449 dairy:389 produce:1299 produce:249\\nwith tax: 642 482 417 1393 267\\nover $50? no\\ncheapest 249\", \"Check the four lines.\");",
"h": "std::ranges::sort(sales, [](const Sale& a, const Sale& b) { return a.category != b.category ? a.category < b.category : a.cents > b.cents; });",
"s": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n\nint main() {\n    struct Sale { std::string category; long cents; };\n    std::vector<Sale> sales{{\"produce\", 249}, {\"dairy\", 389}, {\"bakery\", 449}, {\"produce\", -249}, {\"produce\", 1299}, {\"bakery\", 599}};\n    std::erase_if(sales, [](const Sale& s) { return s.cents < 0; });\n    std::ranges::sort(sales, [](const Sale& a, const Sale& b) {\n        return a.category != b.category ? a.category < b.category : a.cents > b.cents;\n    });\n    bool first = true;\n    for (const auto& s : sales) {\n        std::cout << (first ? \"\" : \" \") << s.category << \":\" << s.cents;\n        first = false;\n    }\n    std::cout << \"\\n\";\n    std::vector<long> taxed(sales.size());\n    std::ranges::transform(sales, taxed.begin(), [](const Sale& s) { return s.cents + (s.cents * 725 + 5000) / 10000; });\n    std::cout << \"with tax:\";\n    for (long t : taxed) std::cout << \" \" << t;\n    std::cout << \"\\n\";\n    bool big = std::ranges::any_of(sales, [](const Sale& s) { return s.cents > 5000; });\n    std::cout << \"over $50? \" << (big ? \"yes\" : \"no\") << \"\\n\";\n    auto cheapest = std::ranges::min_element(sales, {}, &Sale::cents);\n    std::cout << \"cheapest \" << cheapest->cents << \"\\n\";\n}",
"deeper": "<p>The erase-remove idiom, before C++20: <code>v.erase(std::remove_if(v.begin(), v.end(), pred), v.end());</code>. <code>remove_if</code> moves the kept elements forward and returns the new logical end; <code>erase</code> chops off the leftovers. Forgetting the erase is a classic bug.</p>\n<p>Projections are a quiet superpower of C++20 ranges: <code>std::ranges::sort(v, std::greater{}, &amp;Order::cents)</code> sorts descending by a member with no lambda at all.</p>\n<p><code>std::reduce</code> and <code>std::transform_reduce</code> may reorder operations, so they can run in parallel; <code>std::accumulate</code> is strictly left to right.</p>",
"terms": [
[
"projection",
"A member or function applied to elements before an algorithm compares them."
],
[
"erase-remove idiom",
"remove_if then erase, to delete matching elements."
],
[
"std",
"erase_if :: C++20 one-call removal from a container."
],
[
"partition",
"Reordering so matching elements come first."
],
[
"transform",
"Applying a function to each element, writing the results."
]
],
"mistakes": [
"remove_if without erase.",
"Hand-written loops for standard operations.",
"Writing transform output into a vector with no room."
],
"recap": [
"erase_if, transform, partition, any/all/none_of.",
"Projections: sort(v, {}, &T::member).",
"reduce/transform_reduce for sums.",
"Algorithms say what, not how."
],
"qs": [
{
"q": "What's printed?",
"w": "Odds remain.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{1, 2, 3, 4, 5, 6};\n    std::erase_if(v, [](int x) { return x % 2 == 0; });\n    std::cout << v.size() << v.back() << \"\\n\";\n}",
"a": "35"
},
{
"q": "What does std::remove_if do by itself?",
"w": "Pair it with erase.",
"o": [
"Moves kept elements forward and returns the new end, without shrinking the container",
"Deletes elements and shrinks the vector",
"Sorts the vector"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Sorted by b: 3, 5, 9.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nstruct P { int a, b; };\nint main() {\n    std::vector<P> v{{1, 9}, {2, 3}, {3, 5}};\n    std::ranges::sort(v, {}, &P::b);\n    std::cout << v[0].a << v[2].a << \"\\n\";\n}",
"a": "21"
},
{
"q": "What's a projection in C++20 ranges?",
"w": "sort(v, {}, &T::member).",
"o": [
"A function or member applied to each element before comparing",
"A view that skips elements",
"A parallel policy"
],
"a": 0
},
{
"q": "What's printed?",
"w": "8 > 5; all positive.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{3, 8, 1};\n    std::cout << std::ranges::any_of(v, [](int x) { return x > 5; }) << std::ranges::all_of(v, [](int x) { return x > 0; }) << \"\\n\";\n}",
"a": "11"
},
{
"q": "Which algorithm applies a function to each element and writes the results?",
"w": "The \"map\" operation.",
"a": [
"transform",
"std::ranges::transform"
]
}
],
"exOut": "Ana2 Ana4 Ben5 Cy1 \nbiggest #4\ndoubled total 16730\nall positive? 1\nbig ones: 2\ntotal 8365"
},
{
"t": "More containers and adaptors",
"m": 12,
"b": "<p>Pick the container by the operations you need:</p>\n<table><tr><th>Container</th><th>Strength</th></tr>\n<tr><td><code>std::vector</code></td><td>default; fast iteration and end insertion</td></tr>\n<tr><td><code>std::deque</code></td><td>fast insertion at both ends</td></tr>\n<tr><td><code>std::list</code></td><td>stable iterators, splicing; rarely the fastest</td></tr>\n<tr><td><code>std::set</code> / <code>std::map</code></td><td>sorted, O(log n), range queries (<code>lower_bound</code>)</td></tr>\n<tr><td><code>std::multiset</code> / <code>std::multimap</code></td><td>sorted with duplicate keys</td></tr>\n<tr><td><code>std::unordered_set</code> / <code>_map</code></td><td>O(1) average lookup, no order</td></tr></table>\n<p>Adaptors wrap a container with a restricted interface: <code>std::stack</code> (LIFO), <code>std::queue</code> (FIFO) and <code>std::priority_queue</code> (largest first by default; pass <code>std::greater&lt;&gt;</code> or a custom comparator for smallest first).</p>\n<pre><code>std::priority_queue&lt;Job, std::vector&lt;Job&gt;, decltype(cmp)&gt; jobs{cmp};\nauto it = times.lower_bound(1030);   // first element ≥ 1030 in a set</code></pre>",
"ex": "#include <iostream>\n#include <queue>\n#include <stack>\n#include <set>\n#include <map>\n#include <deque>\n#include <string>\n#include <vector>\n\nstruct Delivery { std::string id; int priority; int wait; };\n\nint main() {\n    auto cmp = [](const Delivery& a, const Delivery& b) {\n        return a.priority != b.priority ? a.priority > b.priority : a.wait < b.wait;\n    };\n    std::priority_queue<Delivery, std::vector<Delivery>, decltype(cmp)> pq{cmp};\n    pq.push({\"D1\", 2, 10}); pq.push({\"D2\", 1, 5}); pq.push({\"D3\", 2, 25}); pq.push({\"D4\", 1, 12});\n    while (!pq.empty()) { std::cout << pq.top().id << \" \"; pq.pop(); }\n    std::cout << \"\\n\";\n\n    std::stack<std::string> undo;\n    undo.push(\"add oats\"); undo.push(\"add rice\"); undo.push(\"remove oats\");\n    std::cout << \"undo: \" << undo.top() << \"\\n\";\n\n    std::set<int> slots{900, 930, 1015, 1100, 1300};\n    std::cout << \"first slot at or after 10:30: \" << *slots.lower_bound(1030) << \"\\n\";\n\n    std::multimap<std::string, int> by_driver{{\"Ana\", 1}, {\"Ben\", 2}, {\"Ana\", 3}};\n    auto [b, e] = by_driver.equal_range(\"Ana\");\n    for (auto it = b; it != e; ++it) std::cout << \"Ana order \" << it->second << \"\\n\";\n\n    std::deque<int> dq{2, 3};\n    dq.push_front(1); dq.push_back(4);\n    std::cout << dq.front() << \"..\" << dq.back() << \"\\n\";\n}",
"task": "<p>Simulate a pharmacy pickup counter. Orders arrive as <code>{name, minute, vip}</code>. Use a <code>std::priority_queue</code> with a custom comparator: VIPs first, then earliest arrival. Serve all orders, printing <code>served Zoe</code> etc. Track served names in a <code>std::set&lt;std::string&gt;</code> and use <code>std::queue&lt;std::string&gt;</code> for a separate \"call back\" list of anyone who arrived after minute 30 (pushed while serving), then print the call-back list in FIFO order. Expected: served Zoe, Max, Ana, Ben, Cy; then <code>call back: Ben Cy</code>; then <code>5 served</code>.</p>",
"st": "#include <iostream>\n#include <queue>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    struct Pickup { std::string name; int minute; bool vip; };\n    std::vector<Pickup> arrivals{{\"Ana\", 5, false}, {\"Zoe\", 40, true}, {\"Ben\", 31, false}, {\"Max\", 50, true}, {\"Cy\", 45, false}};\n\n}",
"ck": "assert(/std::priority_queue\\s*</.test(code) && /decltype/.test(code), \"Use a std::priority_queue with a custom comparator (decltype of a lambda).\");\nassert(/std::queue\\s*<\\s*std::string\\s*>/.test(code) && /std::set\\s*<\\s*std::string\\s*>/.test(code), \"Use std::queue<std::string> and std::set<std::string>.\");\nassert(out.trim() === \"served Zoe\\nserved Max\\nserved Ana\\nserved Ben\\nserved Cy\\ncall back: Ben Cy\\n5 served\", \"Check the output.\");",
"h": "auto cmp = [](const Pickup& a, const Pickup& b) { return a.vip != b.vip ? !a.vip : a.minute > b.minute; };",
"s": "#include <iostream>\n#include <queue>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    struct Pickup { std::string name; int minute; bool vip; };\n    std::vector<Pickup> arrivals{{\"Ana\", 5, false}, {\"Zoe\", 40, true}, {\"Ben\", 31, false}, {\"Max\", 50, true}, {\"Cy\", 45, false}};\n    auto cmp = [](const Pickup& a, const Pickup& b) {\n        return a.vip != b.vip ? !a.vip : a.minute > b.minute;\n    };\n    std::priority_queue<Pickup, std::vector<Pickup>, decltype(cmp)> pq{cmp};\n    for (const auto& p : arrivals) pq.push(p);\n    std::set<std::string> served;\n    std::queue<std::string> call_back;\n    while (!pq.empty()) {\n        const Pickup p = pq.top();\n        pq.pop();\n        std::cout << \"served \" << p.name << \"\\n\";\n        served.insert(p.name);\n        if (!p.vip && p.minute > 30) call_back.push(p.name);\n    }\n    std::cout << \"call back:\";\n    while (!call_back.empty()) {\n        std::cout << \" \" << call_back.front();\n        call_back.pop();\n    }\n    std::cout << \"\\n\" << served.size() << \" served\\n\";\n}",
"deeper": "<p>Zoe and Max arrived after minute 30 too, but they're VIPs and are served first anyway, so the call-back rule only applies to non-VIPs (<code>!p.vip</code>). Ben and Cy enter the queue in the order they're served, which is why FIFO prints Ben before Cy.</p>\n<p>priority_queue's comparator is \"less\" in the sense of \"lower priority\": returning true means a should come <em>after</em> b. That inversion trips up almost everyone the first time.</p>\n<p><code>std::list</code> has O(1) insertion anywhere but poor cache behaviour; benchmarks routinely show vector winning even for middle insertions on small to medium sizes.</p>",
"terms": [
[
"container adaptor",
"A restricted interface over another container (stack, queue, priority_queue)."
],
[
"priority_queue",
"Always gives access to the highest-priority element."
],
[
"lower_bound",
"The first element not less than a key."
],
[
"multimap",
"A sorted map allowing duplicate keys."
]
],
"mistakes": [
"Inverted priority_queue comparators.",
"std::list by default.",
"Expecting std::queue to support iteration."
],
"recap": [
"vector by default; deque, set, map, unordered_* by need.",
"stack, queue, priority_queue adaptors.",
"Comparator returns true when a has lower priority.",
"lower_bound/equal_range for sorted queries."
],
"qs": [
{
"q": "By default, which element does std::priority_queue<int> return from top()?",
"w": "Max-heap.",
"o": [
"The largest",
"The smallest",
"The first inserted"
],
"a": 0
},
{
"q": "What's printed?",
"w": "greater makes a min-heap.",
"p": 1,
"c": "#include <iostream>\n#include <queue>\n#include <vector>\n#include <functional>\nint main() {\n    std::priority_queue<int, std::vector<int>, std::greater<>> pq;\n    for (int x : {5, 1, 4}) pq.push(x);\n    std::cout << pq.top() << \"\\n\";\n}",
"a": "1"
},
{
"q": "What's printed?",
"w": "First ≥ 15; first > 20.",
"p": 1,
"c": "#include <iostream>\n#include <set>\nint main() {\n    std::set<int> s{10, 20, 30};\n    std::cout << *s.lower_bound(15) << *s.upper_bound(20) << \"\\n\";\n}",
"a": "2030"
},
{
"q": "Which adaptor is last in, first out?",
"w": "push, top, pop.",
"a": [
"std::stack",
"stack"
]
},
{
"q": "Which container allows duplicate keys in sorted order?",
"w": "equal_range finds all matches.",
"o": [
"std::multimap",
"std::map",
"std::unordered_map"
],
"a": 0
},
{
"q": "Why is std::vector often faster than std::list even for inserts in the middle?",
"w": "Hardware realities.",
"o": [
"Contiguous memory is far more cache-friendly",
"list is implemented badly",
"vector never moves elements"
],
"a": 0
}
],
"exOut": "D4 D2 D3 D1 \nundo: remove oats\nfirst slot at or after 10:30: 1100\nAna order 1\nAna order 3\n1..4"
},
{
"t": "Ranges and views",
"m": 12,
"b": "<p>C++20 <strong>views</strong> (header <code>&lt;ranges&gt;</code>) are lazy, composable transformations of ranges, combined with the pipe operator <code>|</code>:</p>\n<pre><code>auto big_totals = orders\n    | std::views::filter([](const Order&amp; o) { return o.cents &gt;= 2000; })\n    | std::views::transform(&amp;Order::cents)\n    | std::views::take(3);\nfor (long c : big_totals) ...            // nothing runs until you iterate</code></pre>\n<ul><li>Common views: <code>filter</code>, <code>transform</code>, <code>take</code>, <code>drop</code>, <code>take_while</code>, <code>reverse</code>, <code>keys</code>/<code>values</code> (for maps and pairs), <code>iota(a, b)</code> (a number range), <code>split</code>, <code>join</code>.</li><li>Views don't copy or own data; like string_view and span, they must not outlive their source.</li><li>Laziness means only the elements you consume are processed: <code>views::iota(1) | filter(...) | take(5)</code> works on an infinite sequence.</li><li>C++23 adds <code>std::ranges::to&lt;std::vector&gt;()</code> to collect a view into a container; in C++20, copy with a loop or <code>std::ranges::copy</code>.</li></ul>",
"ex": "#include <iostream>\n#include <ranges>\n#include <vector>\n#include <map>\n#include <string>\n\nstruct Order { int id; std::string driver; long cents; };\n\nint main() {\n    std::vector<Order> orders{{1, \"Ana\", 2450}, {2, \"Ben\", 1800}, {3, \"Ana\", 3125}, {4, \"Cy\", 990}, {5, \"Cy\", 4100}};\n    auto big = orders\n        | std::views::filter([](const Order& o) { return o.cents >= 2000; })\n        | std::views::transform([](const Order& o) { return o.id; });\n    for (int id : big) std::cout << id << \" \";\n    std::cout << \"\\n\";\n\n    for (int sq : std::views::iota(1) | std::views::transform([](int n) { return n * n; })\n                  | std::views::filter([](int n) { return n % 2 == 1; }) | std::views::take(4))\n        std::cout << sq << \" \";\n    std::cout << \"\\n\";\n\n    std::map<std::string, int> stock{{\"oats\", 3}, {\"rice\", 12}, {\"tea\", 0}};\n    for (const auto& name : stock | std::views::keys) std::cout << name << \" \";\n    std::cout << \"| last two reversed: \";\n    for (const auto& o : orders | std::views::reverse | std::views::take(2)) std::cout << o.id << \" \";\n    std::cout << \"\\n\";\n}",
"task": "<p>Using views and pipes only (no hand-written filtering): from the hourly order counts, print the hours (1-based, using <code>views::iota</code> to pair with indexes, or <code>views::enumerate</code>-style index arithmetic) whose counts are at least 10; then the first three counts after skipping the first four hours (<code>drop</code> and <code>take</code>); then the counts doubled, but only while they stay under 25 (<code>take_while</code> after <code>transform</code>). Expected: <code>busy hours: 4 5 7 8 9 10</code>, <code>after hour 4: 14 9 16</code>, <code>doubled until 25: 6 10 16 22</code>.</p>",
"st": "#include <iostream>\n#include <ranges>\n#include <vector>\n\nint main() {\n    std::vector<int> hourly{3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4};\n\n}",
"ck": "assert(/views::iota/.test(code) && /views::filter/.test(code), \"Use views::iota and views::filter for the busy hours.\");\nassert(/views::drop/.test(code) && /views::take\\b/.test(code) && /views::take_while/.test(code), \"Use drop, take and take_while.\");\nassert(out.trim() === \"busy hours: 4 5 7 8 9 10\\nafter hour 4: 14 9 16\\ndoubled until 25: 6 10 16 22\", \"Check the three lines.\");",
"h": "for (int h : std::views::iota(0, static_cast<int>(hourly.size())) | std::views::filter([&](int i) { return hourly[i] >= 10; })) std::cout << \" \" << h + 1;",
"s": "#include <iostream>\n#include <ranges>\n#include <vector>\n\nint main() {\n    std::vector<int> hourly{3, 5, 8, 11, 14, 9, 16, 12, 10, 13, 6, 4};\n    std::cout << \"busy hours:\";\n    for (int i : std::views::iota(0, static_cast<int>(hourly.size()))\n                     | std::views::filter([&hourly](int i) { return hourly[i] >= 10; }))\n        std::cout << \" \" << i + 1;\n    std::cout << \"\\nafter hour 4:\";\n    for (int c : hourly | std::views::drop(4) | std::views::take(3)) std::cout << \" \" << c;\n    std::cout << \"\\ndoubled until 25:\";\n    for (int c : hourly | std::views::transform([](int c) { return c * 2; })\n                        | std::views::take_while([](int c) { return c < 25; }))\n        std::cout << \" \" << c;\n    std::cout << \"\\n\";\n}",
"deeper": "<p>Views are evaluated element by element as you iterate: the filter's lambda runs only as far as the loop pulls. That's how <code>iota(1)</code> (infinite) can be safely piped into <code>take</code>.</p>\n<p>Because views are lazy, a lambda that captures by reference sees the data as it is <em>when you iterate</em>, not when you built the view; modifying the source between building and iterating changes the results (or invalidates the view).</p>\n<p>Ranges grew out of Eric Niebler's range-v3 library. C++23 adds <code>views::enumerate</code>, <code>views::zip</code>, <code>views::chunk</code>, <code>views::slide</code> and <code>ranges::to</code>.</p>",
"terms": [
[
"view",
"A lazy, non-owning range adaptor."
],
[
"pipe",
"The | operator chaining views."
],
[
"lazy evaluation",
"Work done only when elements are consumed."
],
[
"views",
"iota :: A generated sequence of increasing values."
]
],
"mistakes": [
"Keeping views after their source is destroyed.",
"Expecting views to run when built.",
"Modifying the source while iterating a view over it."
],
"recap": [
"source | views::filter(...) | views::transform(...).",
"take, drop, take_while, reverse, keys, values, iota.",
"Lazy and non-owning.",
"Collect with a loop (ranges::to in C++23)."
],
"qs": [
{
"q": "What's printed?",
"w": "1..5, evens only.",
"p": 1,
"c": "#include <iostream>\n#include <ranges>\nint main() {\n    for (int x : std::views::iota(1, 6) | std::views::filter([](int n) { return n % 2 == 0; })) std::cout << x;\n    std::cout << \"\\n\";\n}",
"a": "24"
},
{
"q": "When does a view's filter lambda run?",
"w": "Lazy.",
"o": [
"While you iterate the view",
"When the view is created",
"Never"
],
"a": 0
},
{
"q": "What's printed?",
"w": "5 4 3 2 1, drop 5, take 4 3.",
"p": 1,
"c": "#include <iostream>\n#include <ranges>\n#include <vector>\nint main() {\n    std::vector<int> v{1, 2, 3, 4, 5};\n    for (int x : v | std::views::reverse | std::views::drop(1) | std::views::take(2)) std::cout << x;\n    std::cout << \"\\n\";\n}",
"a": "43"
},
{
"q": "Does a view own its elements?",
"w": "Like span and string_view.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Which view stops at the first element failing a condition?",
"w": "Unlike filter, it ends the range.",
"a": [
"take_while",
"views::take_while"
]
},
{
"q": "Which C++23 addition collects a view into a container?",
"w": "ranges::to<std::vector>().",
"o": [
"std::ranges::to",
"std::views::collect",
"std::ranges::copy_view"
],
"a": 0
}
],
"exOut": "1 3 5 \n1 9 25 49 \noats rice tea | last two reversed: 5 4 "
},
{
"t": "Level project: a sales-analytics pipeline",
"m": 40,
"project": true,
"b": "<p>Build a reusable analytics toolkit and run it on a day of point-of-sale data. Requirements:</p>\n<ul><li><code>struct Sale { int receipt; std::string category; std::string item; int qty; long unit_cents; long total() const; }</code>.</li><li>A generic <code>template &lt;typename Range, typename KeyFn, typename ValueFn&gt; auto group_sum(Range&amp;&amp; r, KeyFn key, ValueFn value)</code> (a forwarding reference, because a filter view can't be iterated through a const reference) returning a <code>std::map</code> from key to summed value (deduce the key and value types with <code>std::invoke_result_t</code> or <code>decltype</code>).</li><li>A concept <code>Summable</code> (supports <code>+=</code> and value-initialisation) constraining the value type.</li><li>Use views to filter out refunds (qty ≤ 0) before grouping.</li><li>Reports: revenue by category (map order), units by item top 3 (sort a vector of pairs with a projection, descending), average receipt value (group by receipt, then average), and the categories whose revenue exceeds $20 (views over the map).</li></ul>\n<p>The demo must print:</p>\n<pre><code>bakery $17.97\ndairy $19.41\nproduce $15.30\ntop items: apples 8, yogurt 6, milk 3\naverage receipt $8.78\nover $20: none</code></pre>",
"ex": "#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\n#include <type_traits>\n\ntemplate <typename Range, typename KeyFn>\nauto count_by(const Range& r, KeyFn key) {\n    using K = std::decay_t<std::invoke_result_t<KeyFn, decltype(*std::begin(r))>>;\n    std::map<K, int> out;\n    for (const auto& x : r) out[key(x)]++;\n    return out;\n}\n\nint main() {\n    std::vector<std::string> words{\"oats\", \"rice\", \"oats\"};\n    for (const auto& [w, n] : count_by(words, [](const std::string& s) { return s; })) std::cout << w << \" \" << n << \"\\n\";\n}",
"task": "<p>Build the toolkit below the data in the starter so the reports match.</p>",
"st": "#include <iostream>\n#include <string>\n#include <vector>\n#include <map>\n#include <ranges>\n#include <algorithm>\n#include <concepts>\n#include <type_traits>\n#include <format>\n\nstruct Sale {\n    int receipt;\n    std::string category;\n    std::string item;\n    int qty;\n    long unit_cents;\n    long total() const { return qty * unit_cents; }\n};\n\nint main() {\n    std::vector<Sale> sales{\n        {1, \"produce\", \"apples\", 3, 129}, {1, \"dairy\", \"milk\", 1, 389}, {2, \"bakery\", \"bagels\", 2, 599},\n        {3, \"produce\", \"kale\", 2, 249}, {4, \"dairy\", \"yogurt\", -1, 129}, {5, \"dairy\", \"yogurt\", 6, 129},\n        {6, \"bakery\", \"bread\", 1, 599}, {6, \"produce\", \"apples\", 5, 129}, {7, \"dairy\", \"milk\", 2, 389},\n    };\n\n}",
"ck": "assert(/concept\\s+Summable/.test(code), \"Define the Summable concept.\");\nassert(/template\\s*<\\s*typename\\s+Range\\s*,\\s*typename\\s+KeyFn\\s*,\\s*typename\\s+ValueFn\\s*>/.test(code) && /group_sum/.test(code), \"Write the generic group_sum template.\");\nassert(/views::filter/.test(code), \"Filter refunds with a view.\");\nassert(/sort\\s*\\(/.test(code), \"Sort the item totals.\");\nassert(out.trim() === \"bakery $17.97\\ndairy $19.41\\nproduce $15.30\\ntop items: apples 8, yogurt 6, milk 3\\naverage receipt $8.78\\nover $20: none\", \"Check the report line by line.\");",
"h": "auto valid = sales | std::views::filter([](const Sale& s) { return s.qty > 0; }); auto by_cat = group_sum(valid, [](const Sale& s) { return s.category; }, [](const Sale& s) { return s.total(); });",
"s": "#include <iostream>\n#include <string>\n#include <vector>\n#include <map>\n#include <ranges>\n#include <algorithm>\n#include <concepts>\n#include <type_traits>\n#include <format>\n#include <utility>\n\nstruct Sale {\n    int receipt;\n    std::string category;\n    std::string item;\n    int qty;\n    long unit_cents;\n    long total() const { return qty * unit_cents; }\n};\n\ntemplate <typename T>\nconcept Summable = std::default_initializable<T> && requires(T a, T b) { a += b; };\n\ntemplate <typename Range, typename KeyFn, typename ValueFn>\nauto group_sum(Range&& r, KeyFn key, ValueFn value) {\n    using Elem = decltype(*std::ranges::begin(r));\n    using K = std::decay_t<std::invoke_result_t<KeyFn, Elem>>;\n    using V = std::decay_t<std::invoke_result_t<ValueFn, Elem>>;\n    static_assert(Summable<V>, \"values must be summable\");\n    std::map<K, V> out;\n    for (auto&& x : r) out[key(x)] += value(x);\n    return out;\n}\n\nstd::string money(long c) { return std::format(\"${}.{:02}\", c / 100, c % 100); }\n\nint main() {\n    std::vector<Sale> sales{\n        {1, \"produce\", \"apples\", 3, 129}, {1, \"dairy\", \"milk\", 1, 389}, {2, \"bakery\", \"bagels\", 2, 599},\n        {3, \"produce\", \"kale\", 2, 249}, {4, \"dairy\", \"yogurt\", -1, 129}, {5, \"dairy\", \"yogurt\", 6, 129},\n        {6, \"bakery\", \"bread\", 1, 599}, {6, \"produce\", \"apples\", 5, 129}, {7, \"dairy\", \"milk\", 2, 389},\n    };\n    auto valid = sales | std::views::filter([](const Sale& s) { return s.qty > 0; });\n\n    auto by_cat = group_sum(valid, [](const Sale& s) { return s.category; }, [](const Sale& s) { return s.total(); });\n    for (const auto& [cat, cents] : by_cat) std::cout << cat << \" \" << money(cents) << \"\\n\";\n\n    auto units = group_sum(valid, [](const Sale& s) { return s.item; }, [](const Sale& s) { return s.qty; });\n    std::vector<std::pair<std::string, int>> ranked(units.begin(), units.end());\n    std::ranges::sort(ranked, std::greater<>{}, &std::pair<std::string, int>::second);\n    std::cout << \"top items:\";\n    for (std::size_t i = 0; i < 3 && i < ranked.size(); i++)\n        std::cout << (i ? \", \" : \" \") << ranked[i].first << \" \" << ranked[i].second;\n    std::cout << \"\\n\";\n\n    auto receipts = group_sum(valid, [](const Sale& s) { return s.receipt; }, [](const Sale& s) { return s.total(); });\n    long sum = 0;\n    for (long v : receipts | std::views::values) sum += v;\n    std::cout << \"average receipt \" << money((sum + static_cast<long>(receipts.size()) / 2) / static_cast<long>(receipts.size())) << \"\\n\";\n\n    std::cout << \"over $20:\";\n    bool any = false;\n    for (const auto& cat : by_cat | std::views::filter([](const auto& kv) { return kv.second > 2000; }) | std::views::keys) {\n        std::cout << \" \" << cat;\n        any = true;\n    }\n    std::cout << (any ? \"\" : \" none\") << \"\\n\";\n}",
"deeper": "<p><code>std::ranges::sort</code> with <code>std::greater&lt;&gt;{}</code> and a projection to <code>.second</code> sorts by units descending; ties (none here) would come out in an unspecified order since sort isn't stable. Use <code>std::ranges::stable_sort</code> when tie order matters.</p>\n<p>group_sum works on any range of anything with any key and summable value: vectors, filtered views, maps. One tested generic function replaces three hand-written loops, which is the point of the STL's design.</p>\n<p>The <code>static_assert(Summable&lt;V&gt;)</code> turns a misuse (summing strings with a value function that returns a struct) into one clear message.</p>",
"terms": [
[
"analytics pipeline",
"A sequence of filtering, grouping and summarising steps."
],
[
"group by",
"Collecting values by a key, as in SQL's GROUP BY."
],
[
"invoke_result_t",
"The type a callable returns for given argument types."
]
],
"mistakes": [
"Including refunds in revenue.",
"Recomputing filters instead of reusing a view.",
"Unstable sorts where ties must be ordered."
],
"recap": [
"Generic group_sum over any range.",
"Concepts constrain value types.",
"Views filter lazily.",
"Projections for ranking."
],
"mac": "<p>On your Mac, read the sales from a CSV with <code>std::ifstream</code>, and try the same pipeline with <code>-O2</code> on a million generated sales (use <code>std::views::iota</code> and a simple formula to generate them) to see how fast templates and views run.</p>",
"qs": [
{
"q": "What's 3 × 129 + 5 × 129 in cents?",
"w": "Apples revenue.",
"a": "1032"
},
{
"q": "Why filter refunds with a view instead of copying the valid sales?",
"w": "Zero-cost filtering.",
"o": [
"No copies: the view is lazy and reusable",
"Views are required by group_sum",
"Copies can't be grouped"
],
"a": 0
},
{
"q": "What's the average of 776, 1198, 498, 774, 1244 and 778 cents, rounded?",
"w": "5268 / 6.",
"a": "878"
},
{
"q": "Which type trait gives a callable's return type?",
"w": "Used to deduce key and value types.",
"o": [
"std::invoke_result_t",
"std::decay_t",
"std::is_same_v"
],
"a": 0
},
{
"q": "Which sort keeps the original order of ties?",
"w": "sort doesn't guarantee it.",
"a": [
"stable_sort",
"std::ranges::stable_sort"
]
},
{
"q": "What does Summable require of V?",
"w": "Enough to accumulate.",
"o": [
"Value-initialisation and +=",
"Comparison with <",
"Printing with <<"
],
"a": 0
}
],
"exOut": "oats 2\nrice 1"
}
],
"predict": [
{
"c": "#include <iostream>\ntemplate <typename T> T add(T a, T b) { return a + b; }\nint main() {\n    std::cout << add(2, 3) << add<double>(1, 0.5) << \"\\n\";\n}",
"o": [
"51.5",
"5 1.5"
],
"a": "51.5",
"why": "Printed back to back."
},
{
"c": "#include <iostream>\nint main() {\n    int n = 0;\n    auto inc = [&n] { ++n; };\n    inc(); inc();\n    auto copy = [n] { return n * 10; };\n    n = 7;\n    std::cout << copy() << n << \"\\n\";\n}",
"o": [
"207",
"707"
],
"a": "207",
"why": "copy captured 2."
},
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{4, 1, 3};\n    std::ranges::sort(v, std::greater<>());\n    std::cout << v[0] << v[2] << \"\\n\";\n}",
"o": [
"41",
"14"
],
"a": "41",
"why": "Descending."
},
{
"c": "#include <iostream>\n#include <ranges>\nint main() {\n    int s = 0;\n    for (int x : std::views::iota(1, 5)) s += x;\n    std::cout << s << \"\\n\";\n}",
"o": [
"10",
"15"
],
"a": "10",
"why": "1 + 2 + 3 + 4."
},
{
"c": "#include <iostream>\n#include <concepts>\nauto f(std::integral auto x) { return x * 2; }\nauto f(std::floating_point auto x) { return x / 2; }\nint main() {\n    std::cout << f(4) << \" \" << f(4.0) << \"\\n\";\n}",
"o": [
"8 2",
"8 8"
],
"a": "8 2",
"why": "Overloads chosen by concept."
},
{
"c": "#include <iostream>\n#include <queue>\nint main() {\n    std::priority_queue<int> pq;\n    for (int x : {3, 9, 2}) pq.push(x);\n    pq.pop();\n    std::cout << pq.top() << \"\\n\";\n}",
"o": [
"3",
"2",
"9"
],
"a": "3",
"why": "9 removed first."
},
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{1, 2, 3, 2, 1};\n    auto it = std::remove(v.begin(), v.end(), 2);\n    std::cout << v.size() << (it - v.begin()) << \"\\n\";\n}",
"o": [
"53",
"33"
],
"a": "53",
"why": "remove doesn't shrink the vector."
},
{
"c": "#include <iostream>\n#include <array>\ntemplate <typename T, std::size_t N> constexpr std::size_t len(const T (&)[N]) { return N; }\nint main() {\n    int a[7]{};\n    std::cout << len(a) << \"\\n\";\n}",
"o": [
"7",
"8"
],
"a": "7",
"why": "N deduced from the array."
},
{
"c": "#include <iostream>\n#include <ranges>\n#include <vector>\nint main() {\n    std::vector<int> v{1, 2, 3};\n    auto view = v | std::views::transform([](int x) { return x * 10; });\n    v[0] = 5;\n    std::cout << *view.begin() << \"\\n\";\n}",
"o": [
"50",
"10"
],
"a": "50",
"why": "Lazy: computed when read."
},
{
"c": "#include <iostream>\n#include <functional>\nint apply(const std::function<int(int)>& f, int x) { return f(f(x)); }\nint main() {\n    std::cout << apply([](int n) { return n + 3; }, 1) << \"\\n\";\n}",
"o": [
"7",
"4"
],
"a": "7",
"why": "Applied twice."
}
],
"bugs": [
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{5, -1, 8, -3, 2};\n    std::remove_if(v.begin(), v.end(), [](int x) { return x < 0; });\n    std::cout << v.size() << \"\\n\";\n}",
"o": "3",
"tip": "remove_if doesn't shrink the vector. Use std::erase_if (or erase the returned range).",
"fix": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{5, -1, 8, -3, 2};\n    std::erase_if(v, [](int x) { return x < 0; });\n    std::cout << v.size() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> tips{300, 900, 500};\n    int total = 0;\n    std::ranges::for_each(tips, [total](int t) mutable { total += t; });\n    std::cout << total << \"\\n\";\n}",
"o": "1700",
"tip": "total is captured by value, so the lambda changes its own copy. Capture by reference.",
"fix": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> tips{300, 900, 500};\n    int total = 0;\n    std::ranges::for_each(tips, [&total](int t) { total += t; });\n    std::cout << total << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <queue>\n#include <vector>\nint main() {\n    auto cmp = [](int a, int b) { return a < b; };\n    std::priority_queue<int, std::vector<int>, decltype(cmp)> wait_times{cmp};\n    for (int w : {12, 3, 7}) wait_times.push(w);\n    std::cout << \"serve shortest wait first: \" << wait_times.top() << \"\\n\";\n}",
"o": "serve shortest wait first: 3",
"tip": "a < b makes a max-heap (largest first). For smallest first, return a > b.",
"fix": "#include <iostream>\n#include <queue>\n#include <vector>\nint main() {\n    auto cmp = [](int a, int b) { return a > b; };\n    std::priority_queue<int, std::vector<int>, decltype(cmp)> wait_times{cmp};\n    for (int w : {12, 3, 7}) wait_times.push(w);\n    std::cout << \"serve shortest wait first: \" << wait_times.top() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\ntemplate <typename T> T biggest(T a, T b) { return a < b ? b : a; }\nint main() {\n    const char* first = \"pear\";\n    const char* second = \"apple\";\n    std::cout << biggest(second, first)[0] << biggest(first, second)[0] << \"\\n\";\n}",
"o": "pp",
"tip": "With const char*, T is a pointer, so < compares addresses, not text; the answer depends on where the literals live. Compare as strings.",
"fix": "#include <iostream>\n#include <string>\ntemplate <typename T> T biggest(T a, T b) { return a < b ? b : a; }\nint main() {\n    std::string first = \"pear\";\n    std::string second = \"apple\";\n    std::cout << biggest(second, first)[0] << biggest(first, second)[0] << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v{3, 1, 2};\n    std::vector<int> doubled;\n    std::ranges::transform(v, std::back_inserter(doubled), [](int x) { return x * 2; });\n    std::ranges::sort(v);\n    std::cout << doubled[0] << \"\\n\";\n}",
"o": "2",
"tip": "doubled was built before sorting, so it follows the original order. Sort first if you want the smallest doubled value first.",
"fix": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <iterator>\nint main() {\n    std::vector<int> v{3, 1, 2};\n    std::ranges::sort(v);\n    std::vector<int> doubled;\n    std::ranges::transform(v, std::back_inserter(doubled), [](int x) { return x * 2; });\n    std::cout << doubled[0] << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <ranges>\n#include <vector>\nint main() {\n    std::vector<int> v{5, 12, 8, 20};\n    int count = 0;\n    for (int x : v | std::views::take_while([](int n) { return n >= 10; })) count++;\n    std::cout << count << \" values >= 10\\n\";\n}",
"o": "2 values >= 10",
"tip": "take_while stops at the first failure (5), counting nothing. Use filter to keep every match.",
"fix": "#include <iostream>\n#include <ranges>\n#include <vector>\nint main() {\n    std::vector<int> v{5, 12, 8, 20};\n    int count = 0;\n    for (int x : v | std::views::filter([](int n) { return n >= 10; })) { (void) x; count++; }\n    std::cout << count << \" values >= 10\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\n#include <algorithm>\nstruct Driver { const char* name; int runs; };\nint main() {\n    std::vector<Driver> d{{\"Ana\", 9}, {\"Ben\", 14}, {\"Cy\", 11}};\n    auto best = std::ranges::max_element(d, {}, &Driver::name);\n    std::cout << best->name << \"\\n\";\n}",
"o": "Ben",
"tip": "The projection compares names (as pointers, even worse) rather than runs. Project &Driver::runs.",
"fix": "#include <iostream>\n#include <vector>\n#include <algorithm>\nstruct Driver { const char* name; int runs; };\nint main() {\n    std::vector<Driver> d{{\"Ana\", 9}, {\"Ben\", 14}, {\"Cy\", 11}};\n    auto best = std::ranges::max_element(d, {}, &Driver::runs);\n    std::cout << best->name << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <map>\n#include <string>\ntemplate <typename K, typename V> V total(const std::map<K, V>& m) {\n    V t;\n    for (const auto& [k, v] : m) t += v;\n    return t;\n}\nint main() {\n    std::map<std::string, int> tips{{\"Ana\", 300}, {\"Ben\", 450}};\n    std::cout << total(tips) << \"\\n\";\n}",
"o": "750",
"tip": "V t; leaves an int uninitialised (garbage start). Value-initialise with V t{};.",
"fix": "#include <iostream>\n#include <map>\n#include <string>\ntemplate <typename K, typename V> V total(const std::map<K, V>& m) {\n    V t{};\n    for (const auto& [k, v] : m) t += v;\n    return t;\n}\nint main() {\n    std::map<std::string, int> tips{{\"Ana\", 300}, {\"Ben\", 450}};\n    std::cout << total(tips) << \"\\n\";\n}"
}
]
});
