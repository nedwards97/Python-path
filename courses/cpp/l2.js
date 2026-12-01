/* generated from course-src/cpp/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Classes and objects",
"blurb": "Designing your own types: structs and classes, member functions and const correctness, constructors and member initialiser lists, encapsulation and invariants, static members, operator overloading including stream output, comparisons with the spaceship operator, and std::string_view, ending with a loyalty-points account.",
"lessons": [
{
"t": "Structs and member functions",
"m": 12,
"b": "<p>A <code>struct</code> groups data, and in C++ it can also hold <strong>member functions</strong> that operate on that data:</p>\n<pre><code>struct Order {\n    int id{};\n    std::string customer;\n    int cents{};\n\n    std::string label() const {                    // const: doesn't modify the object\n        return std::format(\"#{} {} ${}.{:02}\", id, customer, cents / 100, cents % 100);\n    }\n    void add(int more) { cents += more; }          // modifies the object\n};\n\nOrder o{1007, \"Ana\", 1250};       // aggregate initialisation\no.add(300);\nstd::cout &lt;&lt; o.label();</code></pre>\n<ul><li>Default member initialisers (<code>int id{};</code>) give fields safe starting values.</li><li>Inside a member function, fields are accessed directly; <code>this</code> points to the current object.</li><li>Mark every member function that doesn't modify the object <code>const</code>, so it can be called on const objects and const references.</li><li>C++20 designated initialisers work for aggregates: <code>Order o{.id = 1, .customer = \"Ben\"};</code> (in declaration order).</li></ul>",
"ex": "#include <iostream>\n#include <string>\n#include <format>\n#include <vector>\n\nstruct Order {\n    int id{};\n    std::string customer;\n    int cents{};\n\n    std::string label() const {\n        return std::format(\"#{} {} ${}.{:02}\", id, customer, cents / 100, cents % 100);\n    }\n    void add(int more) { cents += more; }\n    bool is_big() const { return cents >= 2000; }\n};\n\nint main() {\n    Order o{1007, \"Ana\", 1250};\n    o.add(300);\n    std::cout << o.label() << \" big? \" << o.is_big() << \"\\n\";\n    Order blank;\n    std::cout << \"default: \" << blank.label() << \"\\n\";\n    Order named{.id = 1008, .customer = \"Ben\", .cents = 2600};\n    std::vector<Order> orders{o, named};\n    int big = 0;\n    for (const auto& x : orders) if (x.is_big()) big++;\n    std::cout << big << \" big order(s)\\n\";\n}",
"task": "<p>Define <code>struct Delivery</code> with <code>int id{}</code>, <code>std::string driver</code>, <code>double miles{}</code>, <code>int tip_cents{}</code> and const member functions <code>double pay() const</code> (base $3.00 plus $0.60 per mile, plus the tip, in dollars) and <code>std::string summary() const</code> returning <code>#1003 Cy 8.4 mi $16.29</code> (two decimals). Store the starter's deliveries in a vector, print each summary, then the total pay: <code>total $38.35</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <vector>\n#include <format>\n\nint main() {\n    // 1001 Ana 2.5 mi tip 450; 1002 Ben 5.1 mi tip 700; 1003 Cy 8.4 mi tip 825\n\n}",
"ck": "assert(/struct\\s+Delivery\\s*\\{/.test(code), \"Define struct Delivery.\");\nassert(/double\\s+pay\\s*\\(\\s*\\)\\s*const/.test(code) && /std::string\\s+summary\\s*\\(\\s*\\)\\s*const/.test(code), \"Write const member functions pay() and summary().\");\nassert(/std::vector\\s*<\\s*Delivery\\s*>/.test(code), \"Store the deliveries in a std::vector<Delivery>.\");\nassert(out.trim() === \"#1001 Ana 2.5 mi $9.00\\n#1002 Ben 5.1 mi $13.06\\n#1003 Cy 8.4 mi $16.29\\ntotal $38.35\", \"Expected:\\n#1001 Ana 2.5 mi $9.00\\n#1002 Ben 5.1 mi $13.06\\n#1003 Cy 8.4 mi $16.29\\ntotal $38.35\");",
"h": "double pay() const { return 3.0 + 0.6 * miles + tip_cents / 100.0; }",
"s": "#include <iostream>\n#include <string>\n#include <vector>\n#include <format>\n\nstruct Delivery {\n    int id{};\n    std::string driver;\n    double miles{};\n    int tip_cents{};\n\n    double pay() const { return 3.0 + 0.6 * miles + tip_cents / 100.0; }\n    std::string summary() const {\n        return std::format(\"#{} {} {} mi ${:.2f}\", id, driver, miles, pay());\n    }\n};\n\nint main() {\n    std::vector<Delivery> runs{{1001, \"Ana\", 2.5, 450}, {1002, \"Ben\", 5.1, 700}, {1003, \"Cy\", 8.4, 825}};\n    double total = 0;\n    for (const auto& d : runs) {\n        std::cout << d.summary() << \"\\n\";\n        total += d.pay();\n    }\n    std::cout << std::format(\"total ${:.2f}\\n\", total);\n}",
"deeper": "<p>Ana: 3 + 1.50 + 4.50 = 9.00; Ben: 3 + 3.06 + 7.00 = 13.06; Cy: 3 + 5.04 + 8.25 = 16.29; total 38.35.</p>\n<p><code>std::format(\"{}\", 8.4)</code> prints the shortest representation that round-trips, so 8.4 appears as <code>8.4</code> and 2.5 as <code>2.5</code>, unlike printf's fixed six decimals.</p>\n<p>Member functions are ordinary functions with a hidden <code>this</code> parameter; a <code>const</code> member function receives <code>const Order* this</code>, which is why it can't modify fields.</p>",
"terms": [
[
"member function",
"A function declared inside a struct or class."
],
[
"const member function",
"A member function that promises not to modify the object."
],
[
"this",
"A pointer to the object a member function was called on."
],
[
"aggregate initialisation",
"Initialising a struct's fields in order with {...}."
]
],
"mistakes": [
"Forgetting const on read-only member functions.",
"Leaving fields uninitialised (use {} defaults).",
"Designated initialisers out of declaration order."
],
"recap": [
"struct with data + member functions.",
"Default member initialisers.",
"const on functions that only read.",
"Aggregate and designated initialisation."
],
"qs": [
{
"q": "What's printed?",
"w": "n starts at 0.",
"p": 1,
"c": "#include <iostream>\nstruct C { int n{}; void inc() { n++; } int get() const { return n; } };\nint main() {\n    C c;\n    c.inc(); c.inc();\n    std::cout << c.get() << \"\\n\";\n}",
"a": "2"
},
{
"q": "Why mark a member function const?",
"w": "Const correctness.",
"o": [
"It can then be called on const objects and promises not to modify",
"It runs faster",
"It makes the function static"
],
"a": 0
},
{
"q": "What's printed?",
"w": "age keeps its default.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nstruct P { std::string name; int age{}; };\nint main() {\n    P p{.name = \"Ana\"};\n    std::cout << p.name << p.age << \"\\n\";\n}",
"a": "Ana0"
},
{
"q": "What does this point to inside a member function?",
"w": "Hidden parameter.",
"o": [
"The object the function was called on",
"The class definition",
"The previous object"
],
"a": 0
},
{
"q": "Can a const member function change a non-mutable field?",
"w": "Compile error.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's the term for initialising a struct's fields in order with {...}?",
"w": "Like C structs.",
"a": [
"aggregate initialization",
"aggregate initialisation"
]
}
],
"exOut": "#1007 Ana $15.50 big? 0\ndefault: #0  $0.00\n1 big order(s)"
},
{
"t": "Classes, access control and invariants",
"m": 14,
"b": "<p>A <code>class</code> is a struct whose members are <strong>private</strong> by default. Private data can only be changed through the class's public member functions, which lets the class guarantee its <strong>invariants</strong>: rules that are always true (a balance never negative, a quantity within limits).</p>\n<pre><code>class Account {\npublic:\n    bool withdraw(long cents);       // the interface\n    long balance() const { return balance_; }\nprivate:\n    long balance_{0};                // the implementation detail\n};</code></pre>\n<ul><li><code>public:</code> members form the interface; <code>private:</code> members are hidden. (<code>protected:</code> is for inheritance, Level 4.)</li><li>Convention: <code>struct</code> for simple data bundles with no invariants, <code>class</code> when there are rules to protect.</li><li>Getters for read access; avoid setters that let callers bypass the rules. Prefer meaningful operations (<code>deposit</code>, <code>withdraw</code>) over <code>set_balance</code>.</li><li>A trailing underscore (or <code>m_</code> prefix) marks member variables in many style guides.</li></ul>",
"ex": "#include <iostream>\n#include <format>\n\nclass Account {\npublic:\n    bool deposit(long cents) {\n        if (cents <= 0) return false;\n        balance_ += cents;\n        ++transactions_;\n        return true;\n    }\n    bool withdraw(long cents) {\n        if (cents <= 0 || cents > balance_) return false;\n        balance_ -= cents;\n        ++transactions_;\n        return true;\n    }\n    long balance() const { return balance_; }\n    int transactions() const { return transactions_; }\n\nprivate:\n    long balance_{0};\n    int transactions_{0};\n};\n\nint main() {\n    Account a;\n    a.deposit(50000);\n    std::cout << \"withdraw 125.50: \" << a.withdraw(12550) << \"\\n\";\n    std::cout << \"overdraw: \" << a.withdraw(999999) << \", negative deposit: \" << a.deposit(-5) << \"\\n\";\n    std::cout << std::format(\"balance ${}.{:02} after {} transactions\\n\", a.balance() / 100, a.balance() % 100, a.transactions());\n    // a.balance_ = -100;   would not compile: balance_ is private\n}",
"task": "<p>Write <code>class ShiftLog</code> that records hours worked per day of a week: private <code>int hours_[7]{}</code>, a public <code>bool log(int day, int hours)</code> that rejects invalid days (outside 0–6), negative hours and any update that would make the week exceed 60 hours, and const members <code>int total() const</code> and <code>int overtime() const</code> (hours beyond 40). Run the starter's calls and print <code>ok ok ok ok rejected rejected ok</code>, then <code>total 46, overtime 6</code>.</p>",
"st": "#include <iostream>\n\nint main() {\n    ShiftLog w;\n    bool results[] = {w.log(0, 9), w.log(1, 10), w.log(2, 8), w.log(3, 11), w.log(7, 5), w.log(4, 30), w.log(4, 8)};\n\n}",
"ck": "assert(/class\\s+ShiftLog/.test(code) && /private\\s*:/.test(code), \"Write class ShiftLog with private data.\");\nassert(/int\\s+total\\s*\\(\\s*\\)\\s*const/.test(code) && /int\\s+overtime\\s*\\(\\s*\\)\\s*const/.test(code), \"Write const total() and overtime().\");\nassert(out.trim() === \"ok ok ok ok rejected rejected ok\\ntotal 46, overtime 6\", \"Check the two lines.\");",
"h": "In log: if (day < 0 || day > 6 || hours < 0) return false; if (total() - hours_[day] + hours > 60) return false; hours_[day] = hours; return true;",
"s": "#include <iostream>\n\nclass ShiftLog {\npublic:\n    bool log(int day, int hours) {\n        if (day < 0 || day > 6 || hours < 0) return false;\n        if (total() - hours_[day] + hours > 60) return false;\n        hours_[day] = hours;\n        return true;\n    }\n    int total() const {\n        int t = 0;\n        for (int h : hours_) t += h;\n        return t;\n    }\n    int overtime() const { return total() > 40 ? total() - 40 : 0; }\n\nprivate:\n    int hours_[7]{};\n};\n\nint main() {\n    ShiftLog w;\n    bool results[] = {w.log(0, 9), w.log(1, 10), w.log(2, 8), w.log(3, 11), w.log(7, 5), w.log(4, 30), w.log(4, 8)};\n    for (std::size_t i = 0; i < 7; i++) std::cout << (i ? \" \" : \"\") << (results[i] ? \"ok\" : \"rejected\");\n    std::cout << \"\\n\";\n    std::cout << \"total \" << w.total() << \", overtime \" << w.overtime() << \"\\n\";\n}",
"deeper": "<p>Encapsulation is about guarantees, not secrecy: because only <code>log</code> can change <code>hours_</code>, every ShiftLog everywhere obeys the 60-hour rule. With a public array, every user of the class would have to remember the rule.</p>\n<p>C++ access control is per class, not per object: a member function can access the private members of <em>another</em> object of the same class, which is how copy constructors and comparison operators work.</p>\n<p>Scott Meyers, <em>Effective C++</em>: \"Make interfaces easy to use correctly and hard to use incorrectly.\" Good class design is mostly choosing the right public operations.</p>",
"terms": [
[
"class",
"A type whose members are private by default."
],
[
"encapsulation",
"Hiding data so only the class's functions can change it."
],
[
"invariant",
"A rule about an object's state that always holds."
],
[
"access specifier",
"public, private or protected."
]
],
"mistakes": [
"Public data members on classes with rules.",
"Setters that bypass invariants.",
"Forgetting const on getters."
],
"recap": [
"private data, public operations.",
"Every operation keeps the invariants.",
"struct for plain data, class for rules.",
"Meaningful operations over setters."
],
"qs": [
{
"q": "What's the default access of class members?",
"w": "struct defaults to public.",
"o": [
"private",
"public",
"protected"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The class enforces its limit.",
"p": 1,
"c": "#include <iostream>\nclass Counter {\npublic:\n    void hit() { if (n_ < 3) n_++; }\n    int n() const { return n_; }\nprivate:\n    int n_{0};\n};\nint main() {\n    Counter c;\n    for (int i = 0; i < 5; i++) c.hit();\n    std::cout << c.n() << \"\\n\";\n}",
"a": "3"
},
{
"q": "What's the name for a rule about an object's state that always holds?",
"w": "Encapsulation protects it.",
"a": [
"invariant",
"an invariant"
]
},
{
"q": "Can a member function access private members of another object of the same class?",
"w": "Access is per class.",
"o": [
"Yes",
"No"
],
"a": 0
},
{
"q": "When is struct the better choice over class by convention?",
"w": "class signals rules to protect.",
"o": [
"For plain data bundles without invariants",
"Always",
"Never"
],
"a": 0
},
{
"q": "Why prefer deposit/withdraw over set_balance?",
"w": "Meaningful operations.",
"o": [
"They enforce the rules; a setter lets callers bypass them",
"Setters don't compile",
"Fewer functions are faster"
],
"a": 0
}
],
"exOut": "withdraw 125.50: 1\noverdraw: 0, negative deposit: 0\nbalance $374.50 after 2 transactions"
},
{
"t": "Constructors and member initialiser lists",
"m": 14,
"b": "<p>A <strong>constructor</strong> runs when an object is created and establishes its invariants. It has the class's name and no return type:</p>\n<pre><code>class Product {\npublic:\n    Product(std::string sku, int price_cents)\n        : sku_{std::move(sku)}, price_cents_{price_cents} {      // member initialiser list\n        if (price_cents_ &lt;= 0) throw std::invalid_argument{\"price must be positive\"};\n    }\nprivate:\n    std::string sku_;\n    int price_cents_;\n};</code></pre>\n<ul><li>Initialise members in the <strong>member initialiser list</strong> (after the colon), not by assignment in the body: it's the only way to initialise const and reference members, and avoids default-constructing then reassigning.</li><li>Members are initialised in <em>declaration order</em>, regardless of the list's order (<code>-Wall</code> warns about mismatches).</li><li>Once you declare any constructor, the compiler no longer provides a default one; write <code>Product() = default;</code> if you want it.</li><li>Mark single-argument constructors <code>explicit</code> to prevent surprising implicit conversions.</li><li>Constructors can delegate: <code>Product(std::string sku) : Product(std::move(sku), 100) {}</code>.</li><li>Throwing from a constructor (Level 4) means no half-built object ever exists.</li></ul>",
"ex": "#include <iostream>\n#include <string>\n#include <format>\n#include <utility>\n\nclass Product {\npublic:\n    Product(std::string sku, std::string name, int price_cents)\n        : sku_{std::move(sku)}, name_{std::move(name)}, price_cents_{price_cents < 0 ? 0 : price_cents} {}\n    explicit Product(std::string sku) : Product(std::move(sku), \"unnamed\", 0) {}\n\n    std::string describe() const {\n        return std::format(\"{} {} ${}.{:02}\", sku_, name_, price_cents_ / 100, price_cents_ % 100);\n    }\n\nprivate:\n    std::string sku_;\n    std::string name_;\n    int price_cents_;\n};\n\nclass Temperature {\npublic:\n    explicit Temperature(double celsius) : c_{celsius} {}\n    double fahrenheit() const { return c_ * 9 / 5 + 32; }\nprivate:\n    double c_;\n};\n\nint main() {\n    Product a{\"PB-12\", \"Peanut butter\", 449};\n    Product b{\"XX-1\"};\n    Product c{\"NEG-1\", \"Bad price\", -50};\n    std::cout << a.describe() << \"\\n\" << b.describe() << \"\\n\" << c.describe() << \"\\n\";\n    Temperature t{21.5};\n    std::cout << t.fahrenheit() << \" F\\n\";\n    // Temperature t2 = 30.0;   would not compile: the constructor is explicit\n}",
"task": "<p>Write <code>class Membership</code> with private <code>std::string name_</code>, <code>int points_</code> and <code>const int member_id_</code>. Constructor <code>Membership(std::string name, int member_id, int starting_points = 0)</code> initialises everything in the member initialiser list (clamping negative starting points to 0). Add <code>void earn(int cents_spent)</code> (1 point per whole dollar), <code>bool redeem(int points)</code>, and <code>std::string card() const</code> returning <code>#1001 Nigel: 240 pts</code>. Run the starter and print the two cards and <code>redeem 500: false</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <format>\n#include <utility>\n\nint main() {\n    Membership nigel{\"Nigel\", 1001, 100};\n    Membership ana{\"Ana\", 1002, -40};\n    nigel.earn(14999);\n    ana.earn(2050);\n    nigel.redeem(9);\n    std::cout << nigel.card() << \"\\n\" << ana.card() << \"\\n\";\n    std::cout << std::boolalpha << \"redeem 500: \" << nigel.redeem(500) << \"\\n\";\n}",
"ck": "assert(/class\\s+Membership/.test(code), \"Write class Membership.\");\nassert(/const\\s+int\\s+member_id_/.test(code), \"Declare a const int member_id_ member.\");\nassert(/Membership\\s*\\([^)]*\\)\\s*:\\s*name_\\s*\\{/.test(code.replace(/\\n/g, \" \")), \"Initialise members in the member initialiser list.\");\nassert(out.trim() === \"#1001 Nigel: 240 pts\\n#1002 Ana: 20 pts\\nredeem 500: false\", \"Check the three lines.\");",
"h": "Membership(std::string name, int member_id, int starting_points = 0) : name_{std::move(name)}, points_{starting_points < 0 ? 0 : starting_points}, member_id_{member_id} {}",
"s": "#include <iostream>\n#include <string>\n#include <format>\n#include <utility>\n\nclass Membership {\npublic:\n    Membership(std::string name, int member_id, int starting_points = 0)\n        : name_{std::move(name)}, points_{starting_points < 0 ? 0 : starting_points}, member_id_{member_id} {}\n\n    void earn(int cents_spent) {\n        if (cents_spent > 0) points_ += cents_spent / 100;\n    }\n    bool redeem(int points) {\n        if (points <= 0 || points > points_) return false;\n        points_ -= points;\n        return true;\n    }\n    std::string card() const { return std::format(\"#{} {}: {} pts\", member_id_, name_, points_); }\n\nprivate:\n    std::string name_;\n    int points_;\n    const int member_id_;\n};\n\nint main() {\n    Membership nigel{\"Nigel\", 1001, 100};\n    Membership ana{\"Ana\", 1002, -40};\n    nigel.earn(14999);\n    ana.earn(2050);\n    nigel.redeem(9);\n    std::cout << nigel.card() << \"\\n\" << ana.card() << \"\\n\";\n    std::cout << std::boolalpha << \"redeem 500: \" << nigel.redeem(500) << \"\\n\";\n}",
"deeper": "<p><code>std::move(name)</code> transfers the parameter's string into the member instead of copying it: the \"pass by value, then move\" idiom for constructor parameters you store. Level 3 explains moves.</p>\n<p>A <code>const</code> member makes the class non-assignable (you can't assign a new id), which may be what you want for an identity, but it also blocks putting objects into some containers' assignment-based operations. Many designs prefer a private non-const member with no setter.</p>\n<p><code>explicit</code> matters: without it, <code>Temperature t = 30.0;</code> and passing <code>30.0</code> where a Temperature is expected would silently convert. The C++ Core Guidelines recommend explicit for single-argument constructors by default.</p>",
"terms": [
[
"constructor",
"A special member function that initialises a new object."
],
[
"member initialiser list",
"Initialisations after the constructor's colon."
],
[
"explicit",
"Prevents a constructor from being used for implicit conversions."
],
[
"delegating constructor",
"A constructor that calls another constructor of the same class."
],
[
"= default",
"Asks the compiler to generate a special member function."
]
],
"mistakes": [
"Assigning members in the constructor body instead of initialising them.",
"Initialiser list order differing from declaration order.",
"Non-explicit single-argument constructors causing surprise conversions."
],
"recap": [
"Constructors establish invariants.",
"Initialise in the member initialiser list.",
"explicit for single-argument constructors.",
"Declaring a constructor removes the implicit default one."
],
"qs": [
{
"q": "In what order are members initialised?",
"w": "-Wall warns about mismatches.",
"o": [
"Declaration order in the class",
"The order in the initialiser list",
"Alphabetical order"
],
"a": 0
},
{
"q": "Which members can only be initialised in the initialiser list?",
"w": "They can't be assigned later.",
"o": [
"const members and references",
"static members",
"public members"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Delegating constructor: 9 + 10.",
"p": 1,
"c": "#include <iostream>\nclass Box {\npublic:\n    Box(int w, int h) : w_{w}, h_{h} {}\n    Box(int s) : Box(s, s) {}\n    int area() const { return w_ * h_; }\nprivate:\n    int w_, h_;\n};\nint main() {\n    std::cout << Box{3}.area() + Box{2, 5}.area() << \"\\n\";\n}",
"a": "19"
},
{
"q": "What does explicit prevent?",
"w": "T x = value; won't compile.",
"o": [
"Implicit conversions through that constructor",
"Copying the object",
"Calling the constructor"
],
"a": 0
},
{
"q": "Which syntax asks the compiler to generate the default constructor?",
"w": "Even when other constructors exist.",
"a": [
"= default",
"Product() = default;"
]
},
{
"q": "What happens to the compiler-provided default constructor once you declare any constructor?",
"w": "Add = default if needed.",
"o": [
"It's no longer generated",
"It stays",
"It becomes explicit"
],
"a": 0
}
],
"exOut": "PB-12 Peanut butter $4.49\nXX-1 unnamed $0.00\nNEG-1 Bad price $0.00\n70.7 F"
},
{
"t": "Static members and namespaces",
"m": 10,
"b": "<ul><li>A <code>static</code> data member belongs to the class, shared by all objects: a counter of objects created, a next-id generator, a shared configuration. Since C++17 it can be defined in the class with <code>inline static</code>.</li><li>A <code>static</code> member function has no <code>this</code>: it can use static members only. Called as <code>Order::next_id()</code>. Often used for <strong>named constructors</strong> (<code>Money::from_dollars(4.49)</code>).</li><li><strong>Namespaces</strong> group related names and prevent clashes between libraries: <code>namespace shop { class Order; }</code> then <code>shop::Order</code>. Nested: <code>namespace shop::pricing</code>.</li><li>Inside a .cpp file, an unnamed namespace (<code>namespace { ... }</code>) makes helpers private to that file (like C's static functions).</li></ul>",
"ex": "#include <iostream>\n#include <string>\n#include <format>\n\nnamespace shop {\n\nclass Order {\npublic:\n    explicit Order(int cents) : id_{next_id_++}, cents_{cents} { ++live_; }\n    ~Order() { --live_; }\n    int id() const { return id_; }\n    static int live() { return live_; }\n    static Order from_dollars(double d) { return Order{static_cast<int>(d * 100 + 0.5)}; }\n    int cents() const { return cents_; }\n\nprivate:\n    inline static int next_id_ = 1000;\n    inline static int live_ = 0;\n    int id_;\n    int cents_;\n};\n\nnamespace pricing {\nconstexpr int tax_bp = 725;\nint with_tax(int cents) { return cents + (cents * tax_bp + 5000) / 10000; }\n}\n\n}  // namespace shop\n\nint main() {\n    shop::Order a{1250};\n    {\n        shop::Order b{899};\n        std::cout << \"ids \" << a.id() << \" \" << b.id() << \", live \" << shop::Order::live() << \"\\n\";\n    }\n    std::cout << \"after scope, live \" << shop::Order::live() << \"\\n\";\n    auto c = shop::Order::from_dollars(4.49);\n    std::cout << std::format(\"#{} {} cents, with tax {}\\n\", c.id(), c.cents(), shop::pricing::with_tax(c.cents()));\n}",
"task": "<p>In <code>namespace fleet</code>, write <code>class Driver</code> with an <code>inline static int next_badge_ = 100</code>, each new driver getting the next badge in its constructor (<code>explicit Driver(std::string name)</code>), plus <code>static int count()</code> returning how many drivers have been created so far. Add a free function <code>std::string fleet::roster(const std::vector&lt;Driver&gt;&amp; ds)</code> producing <code>100:Ana 101:Ben 102:Cy</code>. Print the roster and <code>3 drivers</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <vector>\n#include <utility>\n\nint main() {\n    std::vector<fleet::Driver> ds{fleet::Driver{\"Ana\"}, fleet::Driver{\"Ben\"}, fleet::Driver{\"Cy\"}};\n    std::cout << fleet::roster(ds) << \"\\n\";\n    std::cout << fleet::Driver::count() << \" drivers\\n\";\n}",
"ck": "assert(/namespace\\s+fleet/.test(code), \"Put the code in namespace fleet.\");\nassert(/inline\\s+static\\s+int\\s+next_badge_\\s*=\\s*100/.test(code), \"Declare inline static int next_badge_ = 100.\");\nassert(/static\\s+int\\s+count\\s*\\(\\s*\\)/.test(code), \"Write static int count().\");\nassert(out.trim() === \"100:Ana 101:Ben 102:Cy\\n3 drivers\", \"Print the roster then 3 drivers.\");",
"h": "static int count() { return next_badge_ - 100; }",
"s": "#include <iostream>\n#include <string>\n#include <vector>\n#include <utility>\n\nnamespace fleet {\n\nclass Driver {\npublic:\n    explicit Driver(std::string name) : name_{std::move(name)}, badge_{next_badge_++} {}\n    const std::string& name() const { return name_; }\n    int badge() const { return badge_; }\n    static int count() { return next_badge_ - 100; }\n\nprivate:\n    inline static int next_badge_ = 100;\n    std::string name_;\n    int badge_;\n};\n\nstd::string roster(const std::vector<Driver>& ds) {\n    std::string out;\n    for (const auto& d : ds) {\n        if (!out.empty()) out += \" \";\n        out += std::to_string(d.badge()) + \":\" + d.name();\n    }\n    return out;\n}\n\n}  // namespace fleet\n\nint main() {\n    std::vector<fleet::Driver> ds{fleet::Driver{\"Ana\"}, fleet::Driver{\"Ben\"}, fleet::Driver{\"Cy\"}};\n    std::cout << fleet::roster(ds) << \"\\n\";\n    std::cout << fleet::Driver::count() << \" drivers\\n\";\n}",
"deeper": "<p>The vector copies each Driver when built from an initializer list; copies keep the original's badge (copying doesn't call the constructor that increments), which is why the count is still 3. Level 3 covers copy constructors.</p>\n<p>Static data shared across objects is global state in disguise: convenient for ids and counters, but it complicates testing and isn't thread-safe without atomics or locks.</p>\n<p>The <code>~Order()</code> in the example is a <strong>destructor</strong>, run automatically when an object is destroyed; Level 3 builds RAII on it.</p>",
"terms": [
[
"static data member",
"A variable shared by all objects of a class."
],
[
"static member function",
"A class function without a this pointer."
],
[
"namespace",
"A named scope for grouping names."
],
[
"named constructor",
"A static function that creates objects, like from_dollars."
]
],
"mistakes": [
"Using static members as hidden global state everywhere.",
"using namespace in headers.",
"Calling a non-static member from a static function."
],
"recap": [
"static members belong to the class.",
"inline static initialises in the class (C++17).",
"Namespaces prevent name clashes.",
"Unnamed namespaces for file-private helpers."
],
"qs": [
{
"q": "What's printed?",
"w": "Shared across objects.",
"p": 1,
"c": "#include <iostream>\nstruct T { inline static int n = 0; T() { n++; } };\nint main() {\n    T a, b, c;\n    std::cout << T::n << \"\\n\";\n}",
"a": "3"
},
{
"q": "Does a static member function have a this pointer?",
"w": "It isn't tied to an object.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Same name, different namespaces.",
"p": 1,
"c": "#include <iostream>\nnamespace a { int f() { return 1; } }\nnamespace b { int f() { return 2; } }\nint main() {\n    std::cout << a::f() * 10 + b::f() << \"\\n\";\n}",
"a": "12"
},
{
"q": "What makes helpers private to one .cpp file in modern C++?",
"w": "namespace { ... }.",
"o": [
"An unnamed namespace",
"The private keyword",
"A static class"
],
"a": 0
},
{
"q": "How do you call a static member function count of class Driver?",
"w": "Through the class name.",
"a": "Driver::count()"
},
{
"q": "Why might static counters be problematic in multithreaded code?",
"w": "Use atomics or locks.",
"o": [
"Unsynchronised updates are data races",
"Static members can't change",
"They're copied per thread"
],
"a": 0
}
],
"exOut": "ids 1000 1001, live 2\nafter scope, live 1\n#1002 449 cents, with tax 482"
},
{
"t": "Operator overloading",
"m": 14,
"b": "<p>Classes can define operators so they behave like built-in types, which is how <code>std::string</code> supports <code>+</code> and <code>==</code>. A money type is the classic example:</p>\n<pre><code>class Money {\npublic:\n    explicit Money(long cents) : cents_{cents} {}\n    Money operator+(Money other) const { return Money{cents_ + other.cents_}; }\n    Money&amp; operator+=(Money other) { cents_ += other.cents_; return *this; }\n    Money operator*(int n) const { return Money{cents_ * n}; }\n    bool operator==(const Money&amp;) const = default;     // C++20: compiler writes it\nprivate:\n    long cents_;\n};</code></pre>\n<ul><li>Overload only where the meaning is obvious (arithmetic on numbers, comparisons, indexing on containers). Don't make <code>+</code> do something surprising.</li><li>Implement <code>+=</code> and build <code>+</code> from it; return <code>*this</code> by reference from compound assignments.</li><li>Operators taking the class on the right side (<code>3 * price</code>) must be free functions.</li><li><code>operator[]</code>, <code>operator()</code> (function objects), <code>operator&lt;&lt;</code> for streams (next lesson), comparison operators (the lesson after).</li></ul>",
"ex": "#include <iostream>\n#include <format>\n\nclass Money {\npublic:\n    explicit Money(long cents = 0) : cents_{cents} {}\n    long cents() const { return cents_; }\n    Money& operator+=(Money o) { cents_ += o.cents_; return *this; }\n    Money& operator-=(Money o) { cents_ -= o.cents_; return *this; }\n    Money operator+(Money o) const { Money r = *this; r += o; return r; }\n    Money operator-(Money o) const { Money r = *this; r -= o; return r; }\n    Money operator*(long n) const { return Money{cents_ * n}; }\n    Money operator-() const { return Money{-cents_}; }\n    bool operator==(const Money&) const = default;\n    std::string str() const {\n        long a = cents_ < 0 ? -cents_ : cents_;\n        return std::format(\"{}${}.{:02}\", cents_ < 0 ? \"-\" : \"\", a / 100, a % 100);\n    }\nprivate:\n    long cents_;\n};\n\nMoney operator*(long n, Money m) { return m * n; }\n\nint main() {\n    Money oats{449}, milk{389};\n    Money total = oats * 2 + milk;\n    total += Money{100};\n    std::cout << total.str() << \"\\n\";\n    std::cout << (3 * milk).str() << \" \" << (-oats).str() << \" \" << (oats - milk * 2).str() << \"\\n\";\n    std::cout << std::boolalpha << (Money{449} == oats) << \"\\n\";\n}",
"task": "<p>Write <code>class Duration</code> storing whole minutes, with <code>explicit Duration(int minutes)</code>, <code>operator+</code>, <code>operator+=</code>, <code>operator*(int)</code>, a free <code>operator*(int, Duration)</code>, a defaulted <code>operator==</code>, and <code>std::string str() const</code> giving <code>2h 05m</code>. Compute a shift: 3 deliveries of 35 minutes plus a 20-minute break, then add 50 more minutes. Print <code>1h 45m</code> (the deliveries), <code>2h 05m</code> (with the break), <code>2h 55m</code> (after +=) and <code>equal: true</code> comparing <code>Duration{175}</code> with the result.</p>",
"st": "#include <iostream>\n#include <string>\n#include <format>\n\nint main() {\n\n}",
"ck": "assert(/class\\s+Duration/.test(code), \"Write class Duration.\");\nassert(/operator\\+\\s*\\(/.test(code) && /operator\\+=\\s*\\(/.test(code) && /operator\\*\\s*\\(/.test(code), \"Overload +, += and *.\");\nassert(/operator==\\s*\\([^)]*\\)\\s*const\\s*=\\s*default/.test(code), \"Default operator==.\");\nassert(/Duration\\s+operator\\*\\s*\\(\\s*int\\s+\\w+\\s*,\\s*Duration\\s+\\w+\\s*\\)/.test(code), \"Write the free operator*(int, Duration).\");\nassert(out.trim() === \"1h 45m\\n2h 05m\\n2h 55m\\nequal: true\", \"Check the four lines.\");",
"h": "std::string str() const { return std::format(\"{}h {:02}m\", minutes_ / 60, minutes_ % 60); }",
"s": "#include <iostream>\n#include <string>\n#include <format>\n\nclass Duration {\npublic:\n    explicit Duration(int minutes) : minutes_{minutes} {}\n    Duration& operator+=(Duration d) {\n        minutes_ += d.minutes_;\n        return *this;\n    }\n    Duration operator+(Duration d) const {\n        Duration r = *this;\n        r += d;\n        return r;\n    }\n    Duration operator*(int n) const { return Duration{minutes_ * n}; }\n    bool operator==(const Duration&) const = default;\n    std::string str() const { return std::format(\"{}h {:02}m\", minutes_ / 60, minutes_ % 60); }\n\nprivate:\n    int minutes_;\n};\n\nDuration operator*(int n, Duration d) { return d * n; }\n\nint main() {\n    Duration deliveries = 3 * Duration{35};\n    std::cout << deliveries.str() << \"\\n\";\n    Duration shift = deliveries + Duration{20};\n    std::cout << shift.str() << \"\\n\";\n    shift += Duration{50};\n    std::cout << shift.str() << \"\\n\";\n    std::cout << std::boolalpha << \"equal: \" << (shift == Duration{175}) << \"\\n\";\n}",
"deeper": "<p>The standard library's <code>std::chrono::minutes</code> is exactly this kind of type, with full arithmetic and unit conversions (<code>std::chrono::hours{2} + std::chrono::minutes{5}</code>). Level 6 uses it.</p>\n<p>Strong types like Money and Duration catch mistakes at compile time: you can't accidentally add a Duration to a Money, or pass cents where minutes were expected. NASA's Mars Climate Orbiter (1999) was lost to a pound-force vs newton unit mix-up that strong types prevent.</p>\n<p>Operators you shouldn't usually overload: <code>&amp;&amp;</code>, <code>||</code> and <code>,</code> (they lose short-circuit and ordering guarantees), and unary <code>&amp;</code>.</p>",
"terms": [
[
"operator overloading",
"Defining what operators mean for your own types."
],
[
"compound assignment",
"Operators like += that modify the left operand."
],
[
"strong type",
"A distinct type for a quantity, preventing unit mix-ups."
],
[
"defaulted comparison",
"= default letting the compiler write == (C++20)."
]
],
"mistakes": [
"Overloads with surprising meanings.",
"+= returning by value instead of a reference to *this.",
"Forgetting the free function for n * value."
],
"recap": [
"Overload where meaning is natural.",
"Implement +=, then + from it.",
"Free functions for left-hand built-ins.",
"= default for ==."
],
"qs": [
{
"q": "What should operator+= return?",
"w": "Enables chaining like built-ins.",
"o": [
"A reference to *this",
"A new object by value",
"void"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2 + 5 + 2.",
"p": 1,
"c": "#include <iostream>\nstruct V { int x; V operator+(V o) const { return {x + o.x}; } };\nint main() {\n    V a{2}, b{5};\n    std::cout << (a + b + a).x << \"\\n\";\n}",
"a": "9"
},
{
"q": "Why must 3 * price be a free function rather than a member?",
"w": "Members need the class on the left.",
"o": [
"The left operand is an int, not the class",
"Members can't use *",
"It's faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Member-wise comparison.",
"p": 1,
"c": "#include <iostream>\nstruct P { int a, b; bool operator==(const P&) const = default; };\nint main() {\n    std::cout << (P{1, 2} == P{1, 2}) << (P{1, 2} == P{2, 1}) << \"\\n\";\n}",
"a": "10"
},
{
"q": "Which spacecraft was lost to a unit mix-up that strong types prevent?",
"w": "Pound-force vs newtons.",
"o": [
"Mars Climate Orbiter",
"Apollo 13",
"Voyager 2"
],
"a": 0
},
{
"q": "Which operators should you avoid overloading because they lose short-circuiting?",
"w": "Overloads evaluate both sides.",
"o": [
"&& and ||",
"+ and -",
"== and !="
],
"a": 0
}
],
"exOut": "$13.87\n$11.67 -$4.49 -$3.29\ntrue"
},
{
"t": "Stream output and the spaceship operator",
"m": 12,
"b": "<p>To print your type with <code>std::cout &lt;&lt; obj</code>, overload <code>operator&lt;&lt;</code> as a free function returning the stream:</p>\n<pre><code>std::ostream&amp; operator&lt;&lt;(std::ostream&amp; os, const Money&amp; m) {\n    return os &lt;&lt; m.str();\n}</code></pre>\n<p>C++20's <strong>three-way comparison</strong> (\"spaceship\") operator <code>&lt;=&gt;</code> generates all of <code>&lt; &lt;= &gt; &gt;=</code> at once. With <code>= default</code> it compares members in declaration order:</p>\n<pre><code>struct Version {\n    int major, minor, patch;\n    auto operator&lt;=&gt;(const Version&amp;) const = default;   // also gives ==\n};</code></pre>\n<ul><li>Defaulted <code>&lt;=&gt;</code> makes your type sortable with <code>std::ranges::sort</code> and usable as a <code>std::map</code> key.</li><li>For custom orders (by price, then name), write <code>&lt;=&gt;</code> yourself returning <code>std::strong_ordering</code>, or pass a comparator to the algorithm instead.</li><li>A <code>friend</code> declaration inside a class lets a free function (like <code>operator&lt;&lt;</code>) access private members.</li></ul>",
"ex": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <compare>\n#include <string>\n\nstruct Version {\n    int major{}, minor{}, patch{};\n    auto operator<=>(const Version&) const = default;\n};\n\nstd::ostream& operator<<(std::ostream& os, const Version& v) {\n    return os << v.major << \".\" << v.minor << \".\" << v.patch;\n}\n\nclass Sku {\npublic:\n    explicit Sku(std::string code) : code_{std::move(code)} {}\n    friend std::ostream& operator<<(std::ostream& os, const Sku& s) { return os << \"[\" << s.code_ << \"]\"; }\nprivate:\n    std::string code_;\n};\n\nint main() {\n    std::vector<Version> vs{{1, 10, 0}, {1, 2, 3}, {2, 0, 0}, {1, 2, 10}};\n    std::ranges::sort(vs);\n    for (const auto& v : vs) std::cout << v << \"  \";\n    std::cout << \"\\n\";\n    std::cout << std::boolalpha << (Version{1, 2, 3} < Version{1, 10, 0}) << \" \" << (Version{2, 0, 0} == Version{2, 0, 0}) << \"\\n\";\n    std::cout << Sku{\"PB-12\"} << \"\\n\";\n}",
"task": "<p>Write <code>struct Order { int priority; int placed_minute; int id; }</code> with a defaulted <code>&lt;=&gt;</code> (so lower priority numbers, then earlier times, then lower ids sort first), and an <code>operator&lt;&lt;</code> printing <code>#id(p=priority,t=minute)</code>. Sort the starter's orders and print them space-separated (ties on priority and time are broken by id): <code>#3(p=1,t=7) #2(p=1,t=9) #4(p=2,t=3) #5(p=2,t=3) #1(p=3,t=1)</code>.</p>",
"st": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <compare>\n\nint main() {\n    std::vector<Order> orders{{3, 1, 1}, {1, 9, 2}, {1, 7, 3}, {2, 3, 5}, {2, 3, 4}};\n\n}",
"ck": "assert(/auto\\s+operator<=>\\s*\\(\\s*const\\s+Order\\s*&\\s*\\)\\s*const\\s*=\\s*default/.test(code), \"Default operator<=>.\");\nassert(/std::ostream\\s*&\\s*operator<<\\s*\\(\\s*std::ostream\\s*&\\s*\\w+\\s*,\\s*const\\s+Order\\s*&\\s*\\w+\\s*\\)/.test(code), \"Write operator<<(std::ostream&, const Order&).\");\nassert(/sort\\s*\\(/.test(code), \"Sort the orders.\");\nassert(out.trim() === \"#3(p=1,t=7) #2(p=1,t=9) #4(p=2,t=3) #5(p=2,t=3) #1(p=3,t=1)\", \"Check the sorted order.\");",
"h": "std::ostream& operator<<(std::ostream& os, const Order& o) { return os << \"#\" << o.id << \"(p=\" << o.priority << \",t=\" << o.placed_minute << \")\"; }",
"s": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <compare>\n\nstruct Order {\n    int priority{};\n    int placed_minute{};\n    int id{};\n    auto operator<=>(const Order&) const = default;\n};\n\nstd::ostream& operator<<(std::ostream& os, const Order& o) {\n    return os << \"#\" << o.id << \"(p=\" << o.priority << \",t=\" << o.placed_minute << \")\";\n}\n\nint main() {\n    std::vector<Order> orders{{3, 1, 1}, {1, 9, 2}, {1, 7, 3}, {2, 3, 5}, {2, 3, 4}};\n    std::ranges::sort(orders);\n    for (std::size_t i = 0; i < orders.size(); i++) std::cout << (i ? \" \" : \"\") << orders[i];\n    std::cout << \"\\n\";\n}",
"deeper": "<p>The member order in the struct <em>is</em> the sort order for a defaulted <code>&lt;=&gt;</code>. That's why the fields are declared priority, then time, then id: the declaration documents the ordering rule.</p>\n<p><code>&lt;=&gt;</code> returns an ordering category: <code>std::strong_ordering</code> (integers: equal means identical), <code>std::weak_ordering</code> (case-insensitive strings: equivalent but distinguishable) or <code>std::partial_ordering</code> (doubles, where NaN is unordered).</p>\n<p>Before C++20, a sortable class needed up to six hand-written operators; the spaceship operator removed a lot of boilerplate and bugs.</p>",
"terms": [
[
"operator<<",
"Stream insertion, overloaded to print custom types."
],
[
"three-way comparison",
"<=>, returning less, equal or greater in one operation."
],
[
"friend",
"Grants a function or class access to private members."
],
[
"strong_ordering",
"The ordering category for types where equal values are identical."
]
],
"mistakes": [
"Declaring operator<< as a member (the stream must be on the left).",
"Field order not matching the intended sort order.",
"Forgetting to return the stream from operator<<."
],
"recap": [
"std::ostream& operator<<(std::ostream&, const T&).",
"auto operator<=>(const T&) const = default;",
"Members compare in declaration order.",
"friend for access to private data."
],
"qs": [
{
"q": "What's printed?",
"w": "First member decides, then the second.",
"p": 1,
"c": "#include <iostream>\n#include <compare>\nstruct P { int a, b; auto operator<=>(const P&) const = default; };\nint main() {\n    std::cout << (P{1, 9} < P{2, 0}) << (P{1, 9} > P{1, 8}) << \"\\n\";\n}",
"a": "11"
},
{
"q": "Why must operator<< be a free function?",
"w": "cout << obj.",
"o": [
"The stream is the left operand",
"Members can't return references",
"It must be static"
],
"a": 0
},
{
"q": "What does a defaulted <=> also give you (in C++20)?",
"w": "Defaulted <=> implies defaulted ==.",
"o": [
"==",
"operator<<",
"operator+"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Integer division.",
"p": 1,
"c": "#include <iostream>\nstruct M { int c; };\nstd::ostream& operator<<(std::ostream& os, const M& m) { return os << \"$\" << m.c / 100; }\nint main() {\n    std::cout << M{1250} << \" and \" << M{99} << \"\\n\";\n}",
"a": "$12 and $0"
},
{
"q": "Which keyword lets a free function access a class's private members?",
"w": "Declared inside the class.",
"a": "friend"
},
{
"q": "Which ordering category fits doubles because of NaN?",
"w": "Not every pair is comparable.",
"o": [
"std::partial_ordering",
"std::strong_ordering",
"std::weak_ordering"
],
"a": 0
}
],
"exOut": "1.2.3  1.2.10  1.10.0  2.0.0  \ntrue true\n[PB-12]"
},
{
"t": "std::string_view",
"m": 10,
"b": "<p><code>std::string_view</code> (header <code>&lt;string_view&gt;</code>, C++17) is a read-only, non-owning view of characters: a pointer and a length. It's the text version of <code>std::span</code>.</p>\n<pre><code>bool is_sku(std::string_view s);    // accepts std::string, \"literals\" and substrings, no copies\nstd::string_view sv = \"PB-12 peanut butter\";\nsv.substr(0, 5)                      // a view, no allocation\nsv.remove_prefix(6);                 // shrink the view</code></pre>\n<ul><li>Use <code>std::string_view</code> for function parameters that only read text: faster than <code>const std::string&amp;</code> when callers pass literals (no temporary string is built).</li><li>Never return a string_view of a local string, or store one longer than the string it views: it dangles.</li><li>string_view isn't null-terminated; don't pass <code>sv.data()</code> to C functions expecting a terminator.</li><li>Convert to an owning string when you need to keep it: <code>std::string{sv}</code>.</li></ul>",
"ex": "#include <iostream>\n#include <string>\n#include <string_view>\n#include <vector>\n\nstd::vector<std::string_view> split(std::string_view text, char sep) {\n    std::vector<std::string_view> parts;\n    while (true) {\n        auto pos = text.find(sep);\n        parts.push_back(text.substr(0, pos));\n        if (pos == std::string_view::npos) break;\n        text.remove_prefix(pos + 1);\n    }\n    return parts;\n}\n\nbool is_sku(std::string_view s) {\n    auto dash = s.find('-');\n    return dash >= 2 && dash <= 4 && dash + 1 < s.size();\n}\n\nint main() {\n    std::string line = \"1007|Ana|PB-12|2\";\n    auto parts = split(line, '|');\n    for (auto p : parts) std::cout << \"[\" << p << \"]\";\n    std::cout << \"\\n\";\n    std::cout << std::boolalpha << is_sku(parts[2]) << \" \" << is_sku(\"12\") << \" \" << is_sku(std::string{\"WTR-24\"}) << \"\\n\";\n    std::string kept{parts[1]};\n    std::cout << \"kept a copy: \" << kept << \"\\n\";\n}",
"task": "<p>Write <code>std::string_view trim(std::string_view s)</code> (remove leading and trailing spaces using <code>remove_prefix</code>/<code>remove_suffix</code>) and <code>int count_words(std::string_view s)</code>. Apply them to the starter's lines, printing <code>[out for delivery] 3</code>, <code>[ready] 1</code>, <code>[] 0</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <string_view>\n\nint main() {\n    std::string lines[] = {\"   out for delivery  \", \"ready\", \"     \"};\n\n}",
"ck": "assert(/std::string_view\\s+trim\\s*\\(\\s*std::string_view\\s+s\\s*\\)/.test(code), \"Write std::string_view trim(std::string_view s).\");\nassert(/remove_prefix/.test(code) && /remove_suffix/.test(code), \"Use remove_prefix and remove_suffix.\");\nassert(out.trim() === \"[out for delivery] 3\\n[ready] 1\\n[] 0\", \"Check the three lines.\");",
"h": "while (!s.empty() && s.front() == ' ') s.remove_prefix(1); while (!s.empty() && s.back() == ' ') s.remove_suffix(1);",
"s": "#include <iostream>\n#include <string>\n#include <string_view>\n\nstd::string_view trim(std::string_view s) {\n    while (!s.empty() && s.front() == ' ') s.remove_prefix(1);\n    while (!s.empty() && s.back() == ' ') s.remove_suffix(1);\n    return s;\n}\n\nint count_words(std::string_view s) {\n    int n = 0;\n    bool in_word = false;\n    for (char c : s) {\n        if (c != ' ' && !in_word) n++;\n        in_word = c != ' ';\n    }\n    return n;\n}\n\nint main() {\n    std::string lines[] = {\"   out for delivery  \", \"ready\", \"     \"};\n    for (const auto& l : lines) {\n        auto t = trim(l);\n        std::cout << \"[\" << t << \"] \" << count_words(t) << \"\\n\";\n    }\n}",
"deeper": "<p>Returning a string_view from <code>trim</code> is safe here because it views the caller's string, which outlives the call. Calling <code>trim(std::string{\"  x  \"})</code> and keeping the result would dangle, since the temporary string dies at the end of the statement.</p>\n<p>string_view makes parsing fast: splitting a 1 MB log into words with views allocates almost nothing, while <code>substr</code> on std::string allocates for each piece.</p>\n<p>The C++ Core Guidelines: take <code>std::string_view</code> for read-only string parameters, <code>std::string</code> (by value) when you'll store a copy, <code>std::string&amp;</code> to modify.</p>",
"terms": [
[
"std",
"string_view :: A non-owning, read-only view of characters."
],
[
"remove_prefix / remove_suffix",
"Shrink a view from the front or back."
],
[
"non-owning",
"Refers to data owned by something else."
]
],
"mistakes": [
"Returning views of local or temporary strings.",
"Passing sv.data() to functions expecting a null terminator.",
"Storing string_views in long-lived objects."
],
"recap": [
"string_view for read-only text parameters.",
"substr/remove_prefix without allocation.",
"Views must not outlive their strings.",
"std::string{sv} to keep a copy."
],
"qs": [
{
"q": "Does std::string_view own its characters?",
"w": "It's a view.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "'de' and 'y' removed.",
"p": 1,
"c": "#include <iostream>\n#include <string_view>\nint main() {\n    std::string_view s = \"delivery\";\n    s.remove_prefix(2);\n    s.remove_suffix(1);\n    std::cout << s << s.size() << \"\\n\";\n}",
"a": "liver5"
},
{
"q": "Is a string_view guaranteed to be null-terminated?",
"w": "Don't pass data() to C string functions.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A view of the first field.",
"p": 1,
"c": "#include <iostream>\n#include <string_view>\nint main() {\n    std::string_view s = \"PB-12|2\";\n    std::cout << s.substr(0, s.find('|')) << \"\\n\";\n}",
"a": "PB-12"
},
{
"q": "How do you make an owning copy of a string_view sv?",
"w": "Copies the characters.",
"a": [
"std::string{sv}",
"std::string(sv)"
]
},
{
"q": "Which parameter type is recommended for read-only text?",
"w": "Accepts strings and literals without copies.",
"o": [
"std::string_view",
"std::string&",
"char*"
],
"a": 0
}
],
"exOut": "[1007][Ana][PB-12][2]\ntrue false true\nkept a copy: Ana"
},
{
"t": "Level project: a loyalty-points account",
"m": 35,
"project": true,
"b": "<p>Model a store's loyalty programme with well-designed classes. Requirements:</p>\n<ul><li><code>class Money</code> (integer cents) with <code>+</code>, <code>+=</code>, <code>*</code>, defaulted <code>&lt;=&gt;</code> and <code>operator&lt;&lt;</code> printing <code>$X.XX</code>; a static named constructor <code>Money::dollars(int)</code>.</li><li><code>enum class Tier { Basic, Silver, Gold }</code> with a free <code>operator&lt;&lt;</code>.</li><li><code>class LoyaltyAccount</code>: explicit constructor from a name (string_view, stored as a string) with a static id counter starting at 5001; private points and lifetime spend; <code>void purchase(Money amount)</code> earning 1 point per dollar for Basic, 1.25× for Silver, 1.5× for Gold (rounded down); tier upgrades automatically when lifetime spend reaches $250 (Silver) and $1,000 (Gold); <code>bool redeem(int points)</code> in blocks of 100 (each worth $5) returning false otherwise; <code>Money rewards_value() const</code>.</li><li><code>operator&lt;&lt;</code> for the account: <code>#5001 Nigel Gold 1012 pts, spent $1050.00</code>.</li></ul>\n<p>The demo must print:</p>\n<pre><code>#5001 Nigel Basic 120 pts, spent $120.00\n#5001 Nigel Silver 270 pts, spent $270.00\n#5002 Ana Basic 45 pts, spent $45.99\nredeem 150: false\nredeem 200: true\n#5001 Nigel Gold 1070 pts, spent $1070.00\nrewards value $60.00\nNigel outspent Ana: true</code></pre>",
"ex": "#include <iostream>\n#include <compare>\n#include <format>\n\nclass Money {\npublic:\n    explicit Money(long c = 0) : cents_{c} {}\n    static Money dollars(int d) { return Money{d * 100L}; }\n    long cents() const { return cents_; }\n    auto operator<=>(const Money&) const = default;\nprivate:\n    long cents_;\n};\n\nstd::ostream& operator<<(std::ostream& os, const Money& m) {\n    return os << std::format(\"${}.{:02}\", m.cents() / 100, m.cents() % 100);\n}\n\nint main() {\n    std::cout << Money::dollars(12) << \" \" << (Money{450} < Money{1200}) << \"\\n\";\n}",
"task": "<p>Build the classes so the demo below prints the expected output. Points for a purchase use the tier in effect <em>before</em> the purchase (upgrade afterwards).</p>",
"st": "#include <iostream>\n#include <string>\n#include <string_view>\n#include <format>\n#include <compare>\n\n// Money, Tier, LoyaltyAccount\n\nint main() {\n    LoyaltyAccount nigel{\"Nigel\"};\n    LoyaltyAccount ana{\"Ana\"};\n    nigel.purchase(Money::dollars(120));\n    std::cout << nigel << \"\\n\";\n    nigel.purchase(Money::dollars(150));\n    std::cout << nigel << \"\\n\";\n    ana.purchase(Money{4599});\n    std::cout << ana << \"\\n\";\n    std::cout << std::boolalpha << \"redeem 150: \" << nigel.redeem(150) << \"\\n\";\n    std::cout << \"redeem 200: \" << nigel.redeem(200) << \"\\n\";\n    nigel.purchase(Money::dollars(800));\n    std::cout << nigel << \"\\n\";\n    std::cout << \"rewards value \" << nigel.rewards_value() << \"\\n\";\n    std::cout << \"Nigel outspent Ana: \" << (nigel.spent() > ana.spent()) << \"\\n\";\n}",
"ck": "assert(/class\\s+Money/.test(code) && /operator<=>/.test(code) && /static\\s+Money\\s+dollars/.test(code), \"Write Money with <=> and a static dollars() constructor.\");\nassert(/enum\\s+class\\s+Tier/.test(code), \"Use enum class Tier.\");\nassert(/class\\s+LoyaltyAccount/.test(code) && /explicit\\s+LoyaltyAccount\\s*\\(\\s*std::string_view/.test(code), \"Write LoyaltyAccount with an explicit string_view constructor.\");\nassert(/inline\\s+static\\s+int/.test(code) || /static\\s+int\\s+\\w+\\s*;/.test(code), \"Use a static id counter.\");\nassert(out.trim() === \"#5001 Nigel Basic 120 pts, spent $120.00\\n#5001 Nigel Silver 270 pts, spent $270.00\\n#5002 Ana Basic 45 pts, spent $45.99\\nredeem 150: false\\nredeem 200: true\\n#5001 Nigel Gold 1070 pts, spent $1070.00\\nrewards value $60.00\\nNigel outspent Ana: true\", \"Check the output line by line.\");",
"h": "purchase: int dollars = amount.cents() / 100; points_ += dollars * multiplier_percent / 100; spent_ += amount; then update the tier from spent_.",
"s": "#include <iostream>\n#include <string>\n#include <string_view>\n#include <format>\n#include <compare>\n\nclass Money {\npublic:\n    explicit Money(long cents = 0) : cents_{cents} {}\n    static Money dollars(int d) { return Money{d * 100L}; }\n    long cents() const { return cents_; }\n    Money& operator+=(Money o) {\n        cents_ += o.cents_;\n        return *this;\n    }\n    Money operator+(Money o) const { return Money{cents_ + o.cents_}; }\n    Money operator*(long n) const { return Money{cents_ * n}; }\n    auto operator<=>(const Money&) const = default;\n\nprivate:\n    long cents_;\n};\n\nstd::ostream& operator<<(std::ostream& os, const Money& m) {\n    return os << std::format(\"${}.{:02}\", m.cents() / 100, m.cents() % 100);\n}\n\nenum class Tier { Basic, Silver, Gold };\n\nstd::ostream& operator<<(std::ostream& os, Tier t) {\n    switch (t) {\n        case Tier::Basic: return os << \"Basic\";\n        case Tier::Silver: return os << \"Silver\";\n        case Tier::Gold: return os << \"Gold\";\n    }\n    return os;\n}\n\nclass LoyaltyAccount {\npublic:\n    explicit LoyaltyAccount(std::string_view name) : id_{next_id_++}, name_{name} {}\n\n    void purchase(Money amount) {\n        if (amount <= Money{0}) return;\n        int pct = tier_ == Tier::Gold ? 150 : tier_ == Tier::Silver ? 125 : 100;\n        points_ += static_cast<int>(amount.cents() / 100 * pct / 100);\n        spent_ += amount;\n        if (spent_ >= Money::dollars(1000)) tier_ = Tier::Gold;\n        else if (spent_ >= Money::dollars(250)) tier_ = Tier::Silver;\n    }\n\n    bool redeem(int points) {\n        if (points <= 0 || points % 100 != 0 || points > points_) return false;\n        points_ -= points;\n        redeemed_ += points;\n        return true;\n    }\n\n    Money rewards_value() const { return Money::dollars(5) * ((points_ + redeemed_) / 100); }\n    Money spent() const { return spent_; }\n\n    friend std::ostream& operator<<(std::ostream& os, const LoyaltyAccount& a) {\n        return os << \"#\" << a.id_ << \" \" << a.name_ << \" \" << a.tier_ << \" \" << a.points_ << \" pts, spent \" << a.spent_;\n    }\n\nprivate:\n    inline static int next_id_ = 5001;\n    int id_;\n    std::string name_;\n    Tier tier_{Tier::Basic};\n    int points_{0};\n    int redeemed_{0};\n    Money spent_{};\n};\n\nint main() {\n    LoyaltyAccount nigel{\"Nigel\"};\n    LoyaltyAccount ana{\"Ana\"};\n    nigel.purchase(Money::dollars(120));\n    std::cout << nigel << \"\\n\";\n    nigel.purchase(Money::dollars(150));\n    std::cout << nigel << \"\\n\";\n    ana.purchase(Money{4599});\n    std::cout << ana << \"\\n\";\n    std::cout << std::boolalpha << \"redeem 150: \" << nigel.redeem(150) << \"\\n\";\n    std::cout << \"redeem 200: \" << nigel.redeem(200) << \"\\n\";\n    nigel.purchase(Money::dollars(800));\n    std::cout << nigel << \"\\n\";\n    std::cout << \"rewards value \" << nigel.rewards_value() << \"\\n\";\n    std::cout << \"Nigel outspent Ana: \" << (nigel.spent() > ana.spent()) << \"\\n\";\n}",
"deeper": "<p>The demo's expected output was produced by running the reference solution. If your numbers differ, check the rules carefully: points use the tier before the purchase, multipliers apply to whole dollars, and redemptions must be in blocks of 100.</p>\n<p>Money, Tier and LoyaltyAccount each own one concern: arithmetic, naming, rules. Small types with clear responsibilities are the heart of good C++ design.</p>\n<p>The id counter makes accounts globally numbered; in a real system ids come from a database sequence, and the class would receive the id rather than generate it, which also makes tests deterministic.</p>",
"terms": [
[
"domain model",
"Classes representing a business's concepts and rules."
],
[
"tier",
"A membership level with different benefits."
],
[
"single responsibility",
"Each class having one reason to change."
]
],
"mistakes": [
"Upgrading the tier before computing points.",
"Floating-point points calculations (rounding surprises).",
"Redemptions that don't respect block sizes."
],
"recap": [
"Strong types: Money, Tier.",
"Classes guard rules.",
"operator<< for readable output.",
"Static counters for ids (with care)."
],
"mac": "<p>On your Mac, split this into <code>money.h</code>, <code>loyalty.h</code>/<code>loyalty.cpp</code> and <code>main.cpp</code>, and build with <code>c++ -std=c++20 -Wall -Wextra main.cpp loyalty.cpp -o loyalty</code>.</p>",
"qs": [
{
"q": "How many points does a Silver member earn on $120?",
"w": "120 × 1.25 (Silver is reached at $250 lifetime spend).",
"a": "150"
},
{
"q": "Why compute points before upgrading the tier?",
"w": "Order of operations matters.",
"o": [
"The rule says the tier in effect before the purchase applies",
"Upgrades are slow",
"The compiler requires it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "45 dollars × 1.5, rounded down.",
"p": 1,
"c": "#include <iostream>\nint main() {\n    long cents = 4599;\n    std::cout << cents / 100 * 150 / 100 << \"\\n\";\n}",
"a": "67"
},
{
"q": "Why is redeem(150) rejected?",
"w": "Blocks of 100.",
"o": [
"Redemptions must be multiples of 100",
"Nigel has too few points",
"150 is negative"
],
"a": 0
},
{
"q": "Which C++20 feature gives Money all six comparisons at once?",
"w": "The spaceship operator.",
"o": [
"A defaulted operator<=>",
"operator==",
"friend functions"
],
"a": 0
},
{
"q": "Which type does the constructor take for the name to avoid copies of literals?",
"w": "Stored as a std::string.",
"a": [
"std::string_view",
"string_view"
]
}
],
"exOut": "$12.00 1"
}
],
"predict": [
{
"c": "#include <iostream>\nstruct S { int v{5}; void set(int x) { v = x; } };\nint main() {\n    S a;\n    S b = a;\n    b.set(9);\n    std::cout << a.v << b.v << \"\\n\";\n}",
"o": [
"59",
"99"
],
"a": "59",
"why": "Copies are independent."
},
{
"c": "#include <iostream>\nclass C {\npublic:\n    C(int a, int b) : y{a}, x{b} {}\n    int x, y;\n};\nint main() {\n    C c{1, 2};\n    std::cout << c.x << c.y << \"\\n\";\n}",
"o": [
"21",
"12"
],
"a": "21",
"why": "x gets b, y gets a."
},
{
"c": "#include <iostream>\nstruct T { inline static int count = 0; int id; T() : id{++count} {} };\nint main() {\n    T a, b;\n    T c;\n    std::cout << c.id << T::count << \"\\n\";\n}",
"o": [
"33",
"13"
],
"a": "33",
"why": "Third object."
},
{
"c": "#include <iostream>\nstruct M { int c; M operator+(M o) const { return {c + o.c}; } };\nstd::ostream& operator<<(std::ostream& os, M m) { return os << m.c; }\nint main() {\n    std::cout << M{2} + M{3} << \"\\n\";\n}",
"o": [
"5",
"23"
],
"a": "5",
"why": "Overloaded +."
},
{
"c": "#include <iostream>\n#include <compare>\nstruct V { int a, b; auto operator<=>(const V&) const = default; };\nint main() {\n    std::cout << (V{1, 5} < V{1, 7}) << (V{2, 0} < V{1, 9}) << \"\\n\";\n}",
"o": [
"10",
"11"
],
"a": "10",
"why": "First field, then second."
},
{
"c": "#include <iostream>\n#include <string_view>\nint main() {\n    std::string_view s = \"abc\";\n    std::string_view t = s.substr(1);\n    std::cout << t << t.size() << \"\\n\";\n}",
"o": [
"bc2",
"abc3"
],
"a": "bc2",
"why": "A view starting at index 1."
},
{
"c": "#include <iostream>\nnamespace a { int v = 1; namespace b { int v = 2; } }\nint main() {\n    std::cout << a::v + a::b::v * 10 << \"\\n\";\n}",
"o": [
"21",
"12"
],
"a": "21",
"why": "1 + 20."
},
{
"c": "#include <iostream>\nclass Acc {\npublic:\n    bool take(int n) { if (n > bal_) return false; bal_ -= n; return true; }\n    int bal() const { return bal_; }\nprivate:\n    int bal_{10};\n};\nint main() {\n    Acc a;\n    a.take(4); a.take(9); a.take(6);\n    std::cout << a.bal() << \"\\n\";\n}",
"o": [
"0",
"6",
"-9"
],
"a": "0",
"why": "10 - 4 = 6; 9 rejected; 6 - 6 = 0."
},
{
"c": "#include <iostream>\nstruct D { int m; D& operator+=(int x) { m += x; return *this; } };\nint main() {\n    D d{1};\n    (d += 2) += 3;\n    std::cout << d.m << \"\\n\";\n}",
"o": [
"6",
"3"
],
"a": "6",
"why": "Returning *this by reference allows chaining."
},
{
"c": "#include <iostream>\nclass P {\npublic:\n    explicit P(int v) : v_{v} {}\n    int v() const { return v_; }\nprivate:\n    int v_;\n};\nint show(P p) { return p.v(); }\nint main() {\n    std::cout << show(P{4}) << \"\\n\";\n}",
"o": [
"4",
"Compile error"
],
"a": "4",
"why": "Explicit construction is fine; only implicit conversion is blocked."
}
],
"bugs": [
{
"c": "#include <iostream>\nclass Counter {\npublic:\n    int value() { return n_; }\n    void inc() { n_++; }\nprivate:\n    int n_{0};\n};\nint report(const Counter& c) { return 42; }\nint main() {\n    Counter c;\n    c.inc();\n    std::cout << report(c) << \"\\n\";\n}",
"o": "1",
"tip": "report ignores the counter (it couldn't call value() on a const reference anyway). Make value() const and use it.",
"fix": "#include <iostream>\nclass Counter {\npublic:\n    int value() const { return n_; }\n    void inc() { n_++; }\nprivate:\n    int n_{0};\n};\nint report(const Counter& c) { return c.value(); }\nint main() {\n    Counter c;\n    c.inc();\n    std::cout << report(c) << \"\\n\";\n}"
},
{
"c": "#include <iostream>\nclass Rect {\npublic:\n    Rect(int w, int h) { int width = w; int height = h; (void) width; (void) height; }\n    int area() const { return width * height; }\nprivate:\n    int width{0}, height{0};\n};\nint main() {\n    std::cout << Rect{3, 4}.area() << \"\\n\";\n}",
"o": "12",
"tip": "The constructor declares new locals instead of setting the members. Use the initialiser list.",
"fix": "#include <iostream>\nclass Rect {\npublic:\n    Rect(int w, int h) : width{w}, height{h} {}\n    int area() const { return width * height; }\nprivate:\n    int width{0}, height{0};\n};\nint main() {\n    std::cout << Rect{3, 4}.area() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\nclass Stock {\npublic:\n    void sell(int n) { qty -= n; }\n    int qty{5};\n};\nint main() {\n    Stock s;\n    s.sell(8);\n    std::cout << s.qty << \"\\n\";\n}",
"o": "5",
"tip": "Public data and an unchecked operation let stock go negative. Make qty private and reject overselling.",
"fix": "#include <iostream>\nclass Stock {\npublic:\n    bool sell(int n) { if (n > qty_) return false; qty_ -= n; return true; }\n    int qty() const { return qty_; }\nprivate:\n    int qty_{5};\n};\nint main() {\n    Stock s;\n    s.sell(8);\n    std::cout << s.qty() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\nstruct Money {\n    long c;\n    Money operator+=(Money o) { c += o.c; return *this; }\n};\nint main() {\n    Money a{100};\n    (a += Money{50}) += Money{25};\n    std::cout << a.c << \"\\n\";\n}",
"o": "175",
"tip": "+= returns a copy, so the second += modifies the temporary. Return Money&.",
"fix": "#include <iostream>\nstruct Money {\n    long c;\n    Money& operator+=(Money o) { c += o.c; return *this; }\n};\nint main() {\n    Money a{100};\n    (a += Money{50}) += Money{25};\n    std::cout << a.c << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <compare>\nstruct Order {\n    int id;\n    int priority;\n    auto operator<=>(const Order&) const = default;\n};\nint main() {\n    Order a{1, 2}, b{2, 1};\n    std::cout << (b < a ? \"b first\" : \"a first\") << \"\\n\";\n}",
"o": "b first",
"tip": "Defaulted <=> compares id before priority. Declare priority first so it decides the order.",
"fix": "#include <iostream>\n#include <compare>\nstruct Order {\n    int priority;\n    int id;\n    auto operator<=>(const Order&) const = default;\n};\nint main() {\n    Order a{2, 1}, b{1, 2};\n    std::cout << (b < a ? \"b first\" : \"a first\") << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <string>\n#include <string_view>\nstd::string_view first_word(std::string_view s) { return s.substr(0, s.find(' ')); }\nint main() {\n    std::string_view w = first_word(\"milk eggs\");\n    std::cout << w << \" (\" << w.size() << \")\\n\";\n    std::string text = \"out now\";\n    std::cout << first_word(text).size() + 1 << \"\\n\";\n}",
"o": "milk (4)\n3",
"tip": "The second line adds 1 to the word length; \"out\" has length 3. Remove the + 1.",
"fix": "#include <iostream>\n#include <string>\n#include <string_view>\nstd::string_view first_word(std::string_view s) { return s.substr(0, s.find(' ')); }\nint main() {\n    std::string_view w = first_word(\"milk eggs\");\n    std::cout << w << \" (\" << w.size() << \")\\n\";\n    std::string text = \"out now\";\n    std::cout << first_word(text).size() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\nstruct Ticket {\n    inline static int next = 1;\n    int id = next;\n};\nint main() {\n    Ticket a, b, c;\n    std::cout << a.id << b.id << c.id << \"\\n\";\n}",
"o": "123",
"tip": "The counter is never incremented. Use next++ in the initialiser.",
"fix": "#include <iostream>\nstruct Ticket {\n    inline static int next = 1;\n    int id = next++;\n};\nint main() {\n    Ticket a, b, c;\n    std::cout << a.id << b.id << c.id << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <sstream>\nstruct Pt { int x, y; };\nstd::ostream& operator<<(std::ostream& os, const Pt& p) { std::cout << \"(\" << p.x << \",\" << p.y << \")\"; return os; }\nint main() {\n    std::ostringstream buf;\n    buf << Pt{1, 2};\n    std::cout << \"[\" << buf.str() << \"]\\n\";\n}",
"o": "[(1,2)]",
"tip": "The operator writes to std::cout instead of the stream it was given, so the string buffer stays empty. Write to os.",
"fix": "#include <iostream>\n#include <sstream>\nstruct Pt { int x, y; };\nstd::ostream& operator<<(std::ostream& os, const Pt& p) { return os << \"(\" << p.x << \",\" << p.y << \")\"; }\nint main() {\n    std::ostringstream buf;\n    buf << Pt{1, 2};\n    std::cout << \"[\" << buf.str() << \"]\\n\";\n}"
}
]
});
