/* generated from course-src/cpp/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Inheritance, polymorphism and exceptions",
"blurb": "Object-oriented C++: inheritance and access, virtual functions with override and final, abstract base classes as interfaces, virtual destructors and object slicing, std::variant with std::visit as a value-based alternative, and exceptions with custom types, exception safety and noexcept, ending with a payment processor.",
"lessons": [
{
"t": "Inheritance",
"m": 12,
"b": "<p>A class can <strong>derive</strong> from a base class, inheriting its members and adding its own:</p>\n<pre><code>class Employee {\npublic:\n    Employee(std::string name, int id) : name_{std::move(name)}, id_{id} {}\n    const std::string&amp; name() const { return name_; }\nprotected:                      // visible to derived classes, hidden from everyone else\n    int id_;\nprivate:\n    std::string name_;\n};\n\nclass Driver : public Employee {\npublic:\n    Driver(std::string name, int id, std::string vehicle)\n        : Employee{std::move(name), id}, vehicle_{std::move(vehicle)} {}   // base constructed first\n    std::string badge() const { return name() + \" #\" + std::to_string(id_) + \" (\" + vehicle_ + \")\"; }\nprivate:\n    std::string vehicle_;\n};</code></pre>\n<ul><li><code>public</code> inheritance models \"is-a\": a Driver is an Employee and can be used wherever an <code>Employee&amp;</code> is expected.</li><li>Construction runs base first, then members, then the derived body; destruction runs in reverse.</li><li>Derived classes can't touch the base's <code>private</code> members; <code>protected</code> grants them access (use sparingly, it weakens encapsulation).</li><li>C++ supports multiple inheritance; it's mostly used for combining interfaces.</li></ul>",
"ex": "#include <iostream>\n#include <string>\n#include <utility>\n\nclass Employee {\npublic:\n    Employee(std::string name, int id) : name_{std::move(name)}, id_{id} { std::cout << \"Employee \" << name_ << \" built\\n\"; }\n    ~Employee() { std::cout << \"Employee \" << name_ << \" gone\\n\"; }\n    const std::string& name() const { return name_; }\n    int weekly_hours() const { return 40; }\nprotected:\n    int id_;\nprivate:\n    std::string name_;\n};\n\nclass Driver : public Employee {\npublic:\n    Driver(std::string name, int id, std::string vehicle)\n        : Employee{std::move(name), id}, vehicle_{std::move(vehicle)} { std::cout << \"Driver part built\\n\"; }\n    ~Driver() { std::cout << \"Driver part gone\\n\"; }\n    std::string badge() const { return name() + \" #\" + std::to_string(id_) + \" (\" + vehicle_ + \")\"; }\nprivate:\n    std::string vehicle_;\n};\n\nvoid print_hours(const Employee& e) { std::cout << e.name() << \" works \" << e.weekly_hours() << \"h\\n\"; }\n\nint main() {\n    Driver d{\"Ana\", 7, \"van\"};\n    std::cout << d.badge() << \"\\n\";\n    print_hours(d);\n}",
"task": "<p>Write <code>class Product</code> (sku, name, price in cents; <code>std::string label() const</code> returning <code>SKU NAME $X.XX</code>) and <code>class Perishable : public Product</code> adding a sell-by day number and <code>bool expired(int today) const</code> plus <code>std::string sticker(int today) const</code> that returns the base label followed by <code>(sell by day N)</code> or <code>(EXPIRED)</code>. Use the base constructor in the initialiser list. For the starter print <code>MLK-2 Milk $3.89 (sell by day 12)</code>, <code>YGT-3 Yogurt $1.29 (EXPIRED)</code> and <code>OAT-1 Oats $3.89</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <format>\n#include <utility>\n\nint main() {\n    Perishable milk{\"MLK-2\", \"Milk\", 389, 12};\n    Perishable yogurt{\"YGT-3\", \"Yogurt\", 129, 8};\n    Product oats{\"OAT-1\", \"Oats\", 389};\n    int today = 10;\n    std::cout << milk.sticker(today) << \"\\n\" << yogurt.sticker(today) << \"\\n\" << oats.label() << \"\\n\";\n}",
"ck": "assert(/class\\s+Perishable\\s*:\\s*public\\s+Product/.test(code), \"Derive Perishable publicly from Product.\");\nassert(/:\\s*Product\\s*\\{/.test(code) || /:\\s*Product\\s*\\(/.test(code), \"Call the base constructor in the initialiser list.\");\nassert(out.trim() === \"MLK-2 Milk $3.89 (sell by day 12)\\nYGT-3 Yogurt $1.29 (EXPIRED)\\nOAT-1 Oats $3.89\", \"Check the three lines.\");",
"h": "std::string sticker(int today) const { return label() + (expired(today) ? \" (EXPIRED)\" : std::format(\" (sell by day {})\", sell_by_)); }",
"s": "#include <iostream>\n#include <string>\n#include <format>\n#include <utility>\n\nclass Product {\npublic:\n    Product(std::string sku, std::string name, int cents) : sku_{std::move(sku)}, name_{std::move(name)}, cents_{cents} {}\n    std::string label() const { return std::format(\"{} {} ${}.{:02}\", sku_, name_, cents_ / 100, cents_ % 100); }\nprivate:\n    std::string sku_;\n    std::string name_;\n    int cents_;\n};\n\nclass Perishable : public Product {\npublic:\n    Perishable(std::string sku, std::string name, int cents, int sell_by)\n        : Product{std::move(sku), std::move(name), cents}, sell_by_{sell_by} {}\n    bool expired(int today) const { return today > sell_by_; }\n    std::string sticker(int today) const {\n        return label() + (expired(today) ? \" (EXPIRED)\" : std::format(\" (sell by day {})\", sell_by_));\n    }\nprivate:\n    int sell_by_;\n};\n\nint main() {\n    Perishable milk{\"MLK-2\", \"Milk\", 389, 12};\n    Perishable yogurt{\"YGT-3\", \"Yogurt\", 129, 8};\n    Product oats{\"OAT-1\", \"Oats\", 389};\n    int today = 10;\n    std::cout << milk.sticker(today) << \"\\n\" << yogurt.sticker(today) << \"\\n\" << oats.label() << \"\\n\";\n}",
"deeper": "<p>Inheritance is the tightest coupling in C++: a derived class depends on its base's interface and often its protected internals. Prefer composition (a class <em>has</em> a member) unless the \"is-a\" relationship is real and you need polymorphism.</p>\n<p>Private and protected inheritance exist (<code>class A : private B</code>) and mean \"implemented in terms of\"; composition usually expresses that more clearly.</p>\n<p>The Liskov substitution principle: a derived object must be usable anywhere the base is expected without surprises. A <code>Square</code> deriving from a mutable <code>Rectangle</code> famously breaks it.</p>",
"terms": [
[
"inheritance",
"Deriving a class from a base class."
],
[
"base class / derived class",
"The parent and the child in an inheritance relationship."
],
[
"protected",
"Accessible to derived classes but not to outside code."
],
[
"is-a relationship",
"The meaning of public inheritance."
]
],
"mistakes": [
"Inheriting for code reuse when there's no is-a relationship.",
"Overusing protected data.",
"Forgetting to call the base constructor that needs arguments."
],
"recap": [
"class D : public B.",
"Base constructed first, destroyed last.",
"protected for derived-class access.",
"Prefer composition unless is-a holds."
],
"qs": [
{
"q": "What's printed?",
"w": "Base first in, last out.",
"p": 1,
"c": "#include <iostream>\nstruct A { A() { std::cout << \"A\"; } ~A() { std::cout << \"a\"; } };\nstruct B : A { B() { std::cout << \"B\"; } ~B() { std::cout << \"b\"; } };\nint main() {\n    { B x; }\n    std::cout << \"\\n\";\n}",
"a": "ABba"
},
{
"q": "Can a derived class access its base's private members?",
"w": "Only public and protected.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What does public inheritance model?",
"w": "Substitutability.",
"o": [
"An is-a relationship",
"A has-a relationship",
"An implemented-in-terms-of relationship"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A Derived can be used through a Base&.",
"p": 1,
"c": "#include <iostream>\nstruct Base { int x{1}; };\nstruct Derived : Base { int y{2}; };\nint main() {\n    Derived d;\n    Base& b = d;\n    std::cout << b.x + d.y << \"\\n\";\n}",
"a": "3"
},
{
"q": "Which principle says a derived object must work anywhere the base is expected?",
"w": "The L in SOLID.",
"o": [
"Liskov substitution principle",
"Single responsibility principle",
"Rule of zero"
],
"a": 0
},
{
"q": "Which access level lets derived classes see a member but hides it from other code?",
"w": "Use sparingly.",
"a": "protected"
}
],
"exOut": "Employee Ana built\nDriver part built\nAna #7 (van)\nAna works 40h\nDriver part gone\nEmployee Ana gone"
},
{
"t": "Virtual functions and polymorphism",
"m": 14,
"b": "<p>A <code>virtual</code> member function can be <strong>overridden</strong> by derived classes; calling it through a base reference or pointer runs the derived version (<strong>dynamic dispatch</strong>):</p>\n<pre><code>class Shape {\npublic:\n    virtual double area() const { return 0; }\n    virtual ~Shape() = default;\n};\nclass Circle : public Shape {\npublic:\n    explicit Circle(double r) : r_{r} {}\n    double area() const override { return 3.14159 * r_ * r_; }    // override: checked by the compiler\nprivate:\n    double r_;\n};\n\nvoid report(const Shape&amp; s) { std::cout &lt;&lt; s.area(); }    // works for any Shape</code></pre>\n<ul><li>Always write <code>override</code> on overriding functions: if the signature doesn't match a base virtual (a typo, a missing const), it's a compile error instead of a silent new function.</li><li><code>final</code> stops further overriding (or derivation, on a class).</li><li>Polymorphism needs references or pointers: <code>std::vector&lt;std::unique_ptr&lt;Shape&gt;&gt;</code> holds a mixed collection.</li><li>Virtual calls go through a <em>vtable</em>: a small cost per call, usually negligible.</li></ul>",
"ex": "#include <iostream>\n#include <memory>\n#include <vector>\n#include <format>\n\nclass Notifier {\npublic:\n    virtual ~Notifier() = default;\n    virtual std::string send(const std::string& msg) const { return \"generic: \" + msg; }\n};\n\nclass Sms final : public Notifier {\npublic:\n    std::string send(const std::string& msg) const override { return \"SMS: \" + msg.substr(0, 20); }\n};\n\nclass Email : public Notifier {\npublic:\n    std::string send(const std::string& msg) const override { return \"EMAIL: \" + msg; }\n};\n\nclass Push : public Notifier {\npublic:\n    std::string send(const std::string& msg) const override {\n        std::string up;\n        for (char c : msg) up += static_cast<char>(std::toupper(static_cast<unsigned char>(c)));\n        return \"PUSH: \" + up;\n    }\n};\n\nint main() {\n    std::vector<std::unique_ptr<Notifier>> channels;\n    channels.push_back(std::make_unique<Email>());\n    channels.push_back(std::make_unique<Sms>());\n    channels.push_back(std::make_unique<Push>());\n    channels.push_back(std::make_unique<Notifier>());\n    for (const auto& c : channels) std::cout << c->send(\"Your order is out for delivery\") << \"\\n\";\n}",
"task": "<p>Write a base class <code>Discount</code> with a virtual destructor, a virtual <code>long apply(long cents) const</code> (returns cents unchanged) and a virtual <code>std::string name() const</code>. Derive <code>Percent</code> (constructor takes a percentage), <code>FixedOff</code> (cents off, never below zero) and <code>BuyOverGetOff</code> (if the subtotal is at least a threshold, take a fixed amount off), each using <code>override</code>. Apply each discount in a <code>std::vector&lt;std::unique_ptr&lt;Discount&gt;&gt;</code> to 4000 cents and print <code>10% off: 3600</code>, <code>$5 off: 3500</code>, <code>$10 off over $30: 3000</code>.</p>",
"st": "#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n#include <format>\n\nint main() {\n\n}",
"ck": "assert(/virtual\\s+~Discount\\s*\\(\\s*\\)/.test(code), \"Give Discount a virtual destructor.\");\nassert((code.match(/\\boverride\\b/g) || []).length >= 6, \"Mark every override (apply and name in each of the three classes).\");\nassert(/std::vector\\s*<\\s*std::unique_ptr\\s*<\\s*Discount\\s*>\\s*>/.test(code), \"Hold the discounts in a vector of unique_ptr<Discount>.\");\nassert(out.trim() === \"10% off: 3600\\n$5 off: 3500\\n$10 off over $30: 3000\", \"Check the three lines.\");",
"h": "class Percent : public Discount { public: explicit Percent(int p) : p_{p} {} long apply(long c) const override { return c * (100 - p_) / 100; } std::string name() const override { return std::format(\"{}% off\", p_); } private: int p_; };",
"s": "#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n#include <format>\n\nclass Discount {\npublic:\n    virtual ~Discount() = default;\n    virtual long apply(long cents) const { return cents; }\n    virtual std::string name() const { return \"no discount\"; }\n};\n\nclass Percent : public Discount {\npublic:\n    explicit Percent(int pct) : pct_{pct} {}\n    long apply(long cents) const override { return cents * (100 - pct_) / 100; }\n    std::string name() const override { return std::format(\"{}% off\", pct_); }\nprivate:\n    int pct_;\n};\n\nclass FixedOff : public Discount {\npublic:\n    explicit FixedOff(long off) : off_{off} {}\n    long apply(long cents) const override { return cents > off_ ? cents - off_ : 0; }\n    std::string name() const override { return std::format(\"${} off\", off_ / 100); }\nprivate:\n    long off_;\n};\n\nclass BuyOverGetOff : public Discount {\npublic:\n    BuyOverGetOff(long threshold, long off) : threshold_{threshold}, off_{off} {}\n    long apply(long cents) const override { return cents >= threshold_ ? cents - off_ : cents; }\n    std::string name() const override { return std::format(\"${} off over ${}\", off_ / 100, threshold_ / 100); }\nprivate:\n    long threshold_, off_;\n};\n\nint main() {\n    std::vector<std::unique_ptr<Discount>> discounts;\n    discounts.push_back(std::make_unique<Percent>(10));\n    discounts.push_back(std::make_unique<FixedOff>(500));\n    discounts.push_back(std::make_unique<BuyOverGetOff>(3000, 1000));\n    for (const auto& d : discounts) std::cout << d->name() << \": \" << d->apply(4000) << \"\\n\";\n}",
"deeper": "<p>Without <code>virtual</code>, calling through a base reference uses the base version (static dispatch), a classic C++ surprise for Java programmers, where every method is virtual by default.</p>\n<p>Each class with virtual functions has a vtable (a table of function pointers); each object has a hidden pointer to it. That's how the right function is found at run time, and why polymorphic objects are a little larger.</p>\n<p>The Open/Closed Principle: adding a new discount type means adding a class, without editing the code that applies discounts. That's the main benefit of runtime polymorphism.</p>",
"terms": [
[
"virtual function",
"A member function that derived classes can override, dispatched at run time."
],
[
"override",
"Marks an intended override; checked by the compiler."
],
[
"final",
"Prevents further overriding or derivation."
],
[
"dynamic dispatch",
"Choosing the function to call from the object's actual type."
],
[
"vtable",
"The per-class table of virtual function pointers."
]
],
"mistakes": [
"Forgetting virtual in the base.",
"Omitting override (silent new functions on signature mismatches).",
"Calling virtual functions from constructors (the derived part doesn't exist yet)."
],
"recap": [
"virtual in the base, override in derived classes.",
"Call through references or pointers.",
"vector<unique_ptr<Base>> for mixed collections.",
"final to seal."
],
"qs": [
{
"q": "What's printed?",
"w": "The reference dispatches; the copy is just an A.",
"p": 1,
"c": "#include <iostream>\nstruct A { virtual const char* who() const { return \"A\"; } virtual ~A() = default; };\nstruct B : A { const char* who() const override { return \"B\"; } };\nint main() {\n    B b;\n    const A& r = b;\n    A copy = b;\n    std::cout << r.who() << copy.who() << \"\\n\";\n}",
"a": "BA"
},
{
"q": "What does override do if the signature doesn't match any base virtual?",
"w": "That's the point of override.",
"o": [
"Causes a compile error",
"Silently creates a new function",
"Makes the base function virtual"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Not virtual: the static type decides.",
"p": 1,
"c": "#include <iostream>\nstruct A { const char* who() const { return \"A\"; } };\nstruct B : A { const char* who() const { return \"B\"; } };\nint main() {\n    B b;\n    const A& r = b;\n    std::cout << r.who() << b.who() << \"\\n\";\n}",
"a": "AB"
},
{
"q": "Which keyword prevents a class from being derived from?",
"w": "class Sms final.",
"a": "final"
},
{
"q": "Are member functions virtual by default in C++?",
"w": "Unlike Java.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Which principle says new behaviour should come from new classes, not edits to existing code?",
"w": "Open for extension, closed for modification.",
"o": [
"Open/Closed Principle",
"Liskov substitution",
"DRY"
],
"a": 0
}
],
"exOut": "EMAIL: Your order is out for delivery\nSMS: Your order is out fo\nPUSH: YOUR ORDER IS OUT FOR DELIVERY\ngeneric: Your order is out for delivery"
},
{
"t": "Abstract classes and interfaces",
"m": 12,
"b": "<p>A <strong>pure virtual</strong> function (<code>= 0</code>) has no implementation in the base; a class with one is <strong>abstract</strong> and can't be instantiated. Derived classes must override it to become concrete.</p>\n<pre><code>class PaymentMethod {                       // an interface\npublic:\n    virtual ~PaymentMethod() = default;\n    virtual bool authorize(long cents) = 0;\n    virtual std::string describe() const = 0;\n};</code></pre>\n<ul><li>An abstract class with only pure virtual functions and a virtual destructor is C++'s <strong>interface</strong>.</li><li>Code depends on the interface (<code>PaymentMethod&amp;</code>), not on concrete classes: easy to extend and to test with fake implementations.</li><li>An abstract class can also provide shared code that calls pure virtual \"hooks\" (the template method pattern).</li><li>A class can implement several interfaces through multiple inheritance.</li></ul>",
"ex": "#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n#include <format>\n\nclass Report {\npublic:\n    virtual ~Report() = default;\n    std::string render() const { return \"== \" + title() + \" ==\\n\" + body() + \"\\n\"; }   // template method\nprotected:\n    virtual std::string title() const = 0;\n    virtual std::string body() const = 0;\n};\n\nclass SalesReport : public Report {\npublic:\n    explicit SalesReport(long cents) : cents_{cents} {}\nprotected:\n    std::string title() const override { return \"Sales\"; }\n    std::string body() const override { return std::format(\"total ${}.{:02}\", cents_ / 100, cents_ % 100); }\nprivate:\n    long cents_;\n};\n\nclass StaffReport : public Report {\nprotected:\n    std::string title() const override { return \"Staff\"; }\n    std::string body() const override { return \"3 on shift\"; }\n};\n\nint main() {\n    std::vector<std::unique_ptr<Report>> reports;\n    reports.push_back(std::make_unique<SalesReport>(184550));\n    reports.push_back(std::make_unique<StaffReport>());\n    for (const auto& r : reports) std::cout << r->render();\n    // Report r;   would not compile: Report is abstract\n}",
"task": "<p>Define the interface <code>class Clock { public: virtual ~Clock() = default; virtual int minute_of_day() const = 0; };</code> and a <code>class FixedClock</code> implementing it with a value given to its constructor (for tests). Write <code>class StoreHours</code> taking a <code>const Clock&amp;</code> in its constructor, with <code>bool is_open() const</code> (8:00 to 21:00, i.e. minutes 480 to 1259) and <code>int minutes_to_close() const</code> (0 when closed). Check three fixed clocks: 7:59, 12:30 and 21:00, printing <code>closed 0</code>, <code>open 510</code>, <code>closed 0</code>.</p>",
"st": "#include <iostream>\n\nint main() {\n\n}",
"ck": "assert(/virtual\\s+int\\s+minute_of_day\\s*\\(\\s*\\)\\s*const\\s*=\\s*0/.test(code), \"Declare the pure virtual minute_of_day() const = 0.\");\nassert(/class\\s+FixedClock\\s*:\\s*public\\s+Clock/.test(code) && /override/.test(code), \"Implement FixedClock with override.\");\nassert(/const\\s+Clock\\s*&/.test(code), \"StoreHours should depend on const Clock&.\");\nassert(out.trim() === \"closed 0\\nopen 510\\nclosed 0\", \"Print closed 0, open 510, closed 0.\");",
"h": "int minutes_to_close() const { return is_open() ? 1260 - clock_.minute_of_day() : 0; }",
"s": "#include <iostream>\n\nclass Clock {\npublic:\n    virtual ~Clock() = default;\n    virtual int minute_of_day() const = 0;\n};\n\nclass FixedClock : public Clock {\npublic:\n    explicit FixedClock(int minute) : minute_{minute} {}\n    int minute_of_day() const override { return minute_; }\nprivate:\n    int minute_;\n};\n\nclass StoreHours {\npublic:\n    explicit StoreHours(const Clock& clock) : clock_{clock} {}\n    bool is_open() const {\n        int m = clock_.minute_of_day();\n        return m >= 480 && m < 1260;\n    }\n    int minutes_to_close() const { return is_open() ? 1260 - clock_.minute_of_day() : 0; }\nprivate:\n    const Clock& clock_;\n};\n\nint main() {\n    int times[] = {7 * 60 + 59, 12 * 60 + 30, 21 * 60};\n    for (int t : times) {\n        FixedClock clock{t};\n        StoreHours hours{clock};\n        std::cout << (hours.is_open() ? \"open \" : \"closed \") << hours.minutes_to_close() << \"\\n\";\n    }\n}",
"deeper": "<p>Injecting a Clock interface is <strong>dependency injection</strong>: StoreHours doesn't know or care whether the time comes from the system or a test. A real <code>SystemClock</code> would read <code>std::chrono::system_clock</code>; tests use FixedClock to check edge cases like 20:59 and 21:00 deterministically.</p>\n<p>Storing a reference member (<code>const Clock&amp; clock_</code>) means the clock must outlive the StoreHours; the loop creates both together, so it's safe here.</p>\n<p>C++20 concepts (Level 5) offer compile-time interfaces with no virtual calls; runtime interfaces remain the right tool when the implementation is chosen while the program runs.</p>",
"terms": [
[
"pure virtual function",
"A virtual function declared = 0 with no base implementation."
],
[
"abstract class",
"A class with at least one pure virtual function; can't be instantiated."
],
[
"interface",
"An abstract class with only pure virtual functions."
],
[
"dependency injection",
"Passing dependencies (like a clock) in rather than creating them inside."
],
[
"template method",
"A base function calling virtual hooks that derived classes fill in."
]
],
"mistakes": [
"Trying to instantiate an abstract class.",
"Forgetting the virtual destructor on an interface.",
"Concrete dependencies that make code untestable."
],
"recap": [
"= 0 makes a function pure virtual.",
"Abstract classes can't be instantiated.",
"Depend on interfaces; inject implementations.",
"Template method: shared skeleton, virtual steps."
],
"qs": [
{
"q": "What does = 0 after a virtual function declaration mean?",
"w": "Abstract.",
"o": [
"It's pure virtual: derived classes must implement it",
"It returns 0 by default",
"It's deleted"
],
"a": 0
},
{
"q": "Can you create an object of an abstract class?",
"w": "Only of concrete derived classes.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The base calls the derived implementation.",
"p": 1,
"c": "#include <iostream>\nstruct I { virtual ~I() = default; virtual int v() const = 0; int twice() const { return 2 * v(); } };\nstruct C : I { int v() const override { return 21; } };\nint main() {\n    C c;\n    std::cout << c.twice() << \"\\n\";\n}",
"a": "42"
},
{
"q": "Why inject a Clock interface instead of reading the system time directly?",
"w": "Dependency injection.",
"o": [
"Tests can supply fixed times",
"It's faster",
"System time isn't available in C++"
],
"a": 0
},
{
"q": "What's the name for a base-class function that calls virtual steps derived classes provide?",
"w": "Shared skeleton.",
"a": [
"template method",
"the template method pattern"
]
},
{
"q": "Does an interface class need a virtual destructor?",
"w": "Next lesson.",
"o": [
"Yes, if objects are deleted through it",
"No, never"
],
"a": 0
}
],
"exOut": "== Sales ==\ntotal $1845.50\n== Staff ==\n3 on shift"
},
{
"t": "Virtual destructors and object slicing",
"m": 10,
"b": "<p>Two classic pitfalls of polymorphism:</p>\n<ul><li><strong>Non-virtual destructors</strong>: deleting a derived object through a base pointer (which <code>unique_ptr&lt;Base&gt;</code> does) runs only the base destructor if it isn't virtual: undefined behaviour, typically leaking the derived part's resources. Rule: a class meant to be used polymorphically needs <code>virtual ~Base() = default;</code>.</li><li><strong>Slicing</strong>: copying a derived object into a base <em>value</em> copies only the base part; the derived data and overrides are lost. Polymorphism works only through references and pointers.</li></ul>\n<pre><code>std::vector&lt;Shape&gt; shapes{Circle{1}};              // sliced: just Shapes\nstd::vector&lt;std::unique_ptr&lt;Shape&gt;&gt; ok;            // keeps the real types\nvoid f(Shape s);                                    // sliced on every call\nvoid g(const Shape&amp; s);                             // fine</code></pre>\n<p>Defensive habit: make polymorphic base classes non-copyable (delete copy operations) so slicing can't compile.</p>",
"ex": "#include <iostream>\n#include <memory>\n#include <vector>\n#include <string>\n\nstruct Base {\n    virtual ~Base() { std::cout << \"~Base\\n\"; }\n    virtual std::string kind() const { return \"base\"; }\n};\n\nstruct Derived : Base {\n    std::vector<int> big = std::vector<int>(1000, 1);\n    ~Derived() override { std::cout << \"~Derived frees \" << big.size() << \" ints\\n\"; }\n    std::string kind() const override { return \"derived\"; }\n};\n\nstd::string by_value(Base b) { return b.kind(); }\nstd::string by_ref(const Base& b) { return b.kind(); }\n\nint main() {\n    {\n        std::unique_ptr<Base> p = std::make_unique<Derived>();\n        std::cout << \"through pointer: \" << p->kind() << \"\\n\";\n    }\n    Derived d;\n    std::cout << \"by value: \" << by_value(d) << \", by reference: \" << by_ref(d) << \"\\n\";\n}",
"task": "<p>The starter has two bugs: the base class <code>Account</code> lacks a virtual destructor (so the <code>Savings</code> destructor never runs when deleted through the base), and <code>describe</code> takes an <code>Account</code> by value, slicing <code>Savings</code>. Fix both. Expected: <code>Savings 1.5%</code>, <code>closing savings</code>, <code>closing account</code>.</p>",
"st": "#include <iostream>\n#include <memory>\n#include <string>\n\nstruct Account {\n    ~Account() { std::cout << \"closing account\\n\"; }\n    virtual std::string label() const { return \"Account\"; }\n};\n\nstruct Savings : Account {\n    ~Savings() { std::cout << \"closing savings\\n\"; }\n    std::string label() const override { return \"Savings 1.5%\"; }\n};\n\nvoid describe(Account a) { std::cout << a.label() << \"\\n\"; }\n\nint main() {\n    std::unique_ptr<Account> acct = std::make_unique<Savings>();\n    describe(*acct);\n}",
"ck": "assert(/virtual\\s+~Account\\s*\\(\\s*\\)/.test(code), \"Make ~Account virtual.\");\nassert(/describe\\s*\\(\\s*const\\s+Account\\s*&\\s*\\w+\\s*\\)/.test(code), \"Take const Account& in describe.\");\nassert(out.trim() === \"Savings 1.5%\\nclosing savings\\nclosing account\", \"Check the three lines.\");",
"h": "virtual ~Account() { ... }  and  void describe(const Account& a)",
"s": "#include <iostream>\n#include <memory>\n#include <string>\n\nstruct Account {\n    virtual ~Account() { std::cout << \"closing account\\n\"; }\n    virtual std::string label() const { return \"Account\"; }\n};\n\nstruct Savings : Account {\n    ~Savings() override { std::cout << \"closing savings\\n\"; }\n    std::string label() const override { return \"Savings 1.5%\"; }\n};\n\nvoid describe(const Account& a) { std::cout << a.label() << \"\\n\"; }\n\nint main() {\n    std::unique_ptr<Account> acct = std::make_unique<Savings>();\n    describe(*acct);\n}",
"deeper": "<p>The starter compiles without complaint but -Wall's <code>-Wdelete-non-virtual-dtor</code> catches the first bug in many cases. Static analysers and the C++ Core Guidelines (C.35) say: a base class destructor should be either public and virtual, or protected and non-virtual.</p>\n<p>Slicing also happens on assignment (<code>base = derived;</code>) and when catching exceptions by value (<code>catch (std::exception e)</code>), which is why exceptions are caught by reference (later this level).</p>\n<p>A virtual destructor adds a vtable to a class that might not otherwise need one; for non-polymorphic value types (Money, Point), don't add it.</p>",
"terms": [
[
"virtual destructor",
"Ensures the derived destructor runs when deleting through a base pointer."
],
[
"object slicing",
"Copying only the base part of a derived object."
],
[
"polymorphic class",
"A class with at least one virtual function."
]
],
"mistakes": [
"Polymorphic bases without virtual destructors.",
"Passing or storing polymorphic objects by value.",
"Catching exceptions by value."
],
"recap": [
"virtual ~Base() = default; for polymorphic bases.",
"Use references and pointers for polymorphism.",
"Values slice.",
"Delete copies on polymorphic bases."
],
"qs": [
{
"q": "What happens when a derived object is deleted through a base pointer whose destructor isn't virtual?",
"w": "Make it virtual.",
"o": [
"Undefined behaviour; typically only the base destructor runs",
"Both destructors run anyway",
"A compile error"
],
"a": 0
},
{
"q": "What's object slicing?",
"w": "Pass by reference.",
"o": [
"Copying a derived object into a base value, losing the derived parts",
"Splitting a vector",
"Removing a virtual function"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The by-value parameter is sliced.",
"p": 1,
"c": "#include <iostream>\nstruct A { virtual char c() const { return 'a'; } virtual ~A() = default; };\nstruct B : A { char c() const override { return 'b'; } };\nchar v(A x) { return x.c(); }\nchar r(const A& x) { return x.c(); }\nint main() {\n    B b;\n    std::cout << v(b) << r(b) << \"\\n\";\n}",
"a": "ab"
},
{
"q": "How should exceptions be caught to avoid slicing?",
"w": "catch (const std::exception& e).",
"o": [
"By const reference",
"By value",
"By pointer only"
],
"a": 0
},
{
"q": "Which keyword must a polymorphic base class's destructor have?",
"w": "virtual ~Base() = default;",
"a": "virtual"
},
{
"q": "Which container keeps derived types intact?",
"w": "Values would slice.",
"o": [
"std::vector<std::unique_ptr<Base>>",
"std::vector<Base>"
],
"a": 0
}
],
"exOut": "through pointer: derived\n~Derived frees 1000 ints\n~Base\nby value: base, by reference: derived\n~Base\n~Derived frees 1000 ints\n~Base"
},
{
"t": "std::variant and std::visit",
"m": 12,
"b": "<p>Inheritance isn't the only way to model \"one of several kinds\". <code>std::variant&lt;A, B, C&gt;</code> (header <code>&lt;variant&gt;</code>) holds exactly one of its types, by value, with no heap allocation, and knows which one it holds. It's C++'s type-safe tagged union, like Rust enums or TypeScript discriminated unions.</p>\n<pre><code>struct Cash { long tendered; };\nstruct Card { std::string last4; };\nusing Payment = std::variant&lt;Cash, Card&gt;;\n\nPayment p = Card{\"4417\"};\nstd::holds_alternative&lt;Card&gt;(p)        // true\nstd::get&lt;Card&gt;(p).last4                 // throws std::bad_variant_access if wrong\nstd::visit(overloaded{                   // handle every alternative\n    [](const Cash&amp; c) { ... },\n    [](const Card&amp; c) { ... },\n}, p);</code></pre>\n<p>The <code>overloaded</code> helper (two lines, below) combines lambdas into one visitor. If an alternative isn't handled, the code doesn't compile.</p>\n<p>Choose inheritance when new <em>types</em> are added often (plug-ins); choose variant when the set of types is fixed and new <em>operations</em> are added often.</p>",
"ex": "#include <iostream>\n#include <string>\n#include <variant>\n#include <vector>\n#include <format>\n\ntemplate <class... Ts> struct overloaded : Ts... { using Ts::operator()...; };\n\nstruct Cash { long tendered; };\nstruct Card { std::string last4; bool contactless; };\nstruct GiftCard { std::string code; long balance; };\nusing Payment = std::variant<Cash, Card, GiftCard>;\n\nstd::string describe(const Payment& p, long amount) {\n    return std::visit(overloaded{\n        [&](const Cash& c) { return std::format(\"cash, change {}\", c.tendered - amount); },\n        [](const Card& c) { return std::format(\"card ****{}{}\", c.last4, c.contactless ? \" (tap)\" : \"\"); },\n        [&](const GiftCard& g) { return std::format(\"gift {} leaves {}\", g.code, g.balance - amount); },\n    }, p);\n}\n\nint main() {\n    std::vector<Payment> payments{Cash{2000}, Card{\"4417\", true}, GiftCard{\"GC-7\", 5000}};\n    for (const auto& p : payments) std::cout << describe(p, 1250) << \"\\n\";\n    Payment p = Card{\"0042\", false};\n    std::cout << \"is card: \" << std::holds_alternative<Card>(p) << \", index \" << p.index() << \"\\n\";\n}",
"task": "<p>Model shift events as <code>using Event = std::variant&lt;ClockIn, Break, ClockOut&gt;;</code> where <code>ClockIn{int minute}</code>, <code>Break{int minutes}</code>, <code>ClockOut{int minute}</code>. Write <code>int paid_minutes(const std::vector&lt;Event&gt;&amp; events)</code> with <code>std::visit</code> and the <code>overloaded</code> helper: time between clock-in and clock-out minus breaks. Also print each event with a visitor: <code>in 540</code>, <code>break 30</code>, <code>break 15</code>, <code>out 1020</code>, then <code>paid 435 minutes</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <variant>\n#include <vector>\n\ntemplate <class... Ts> struct overloaded : Ts... { using Ts::operator()...; };\n\nint main() {\n    // events: in at 540, break 30, break 15, out at 1020\n}",
"ck": "assert(/std::variant\\s*<\\s*ClockIn\\s*,\\s*Break\\s*,\\s*ClockOut\\s*>/.test(code), \"Define Event as std::variant<ClockIn, Break, ClockOut>.\");\nassert((code.match(/std::visit\\s*\\(/g) || []).length >= 1 && /overloaded\\s*\\{/.test(code), \"Use std::visit with overloaded{...}.\");\nassert(out.trim() === \"in 540\\nbreak 30\\nbreak 15\\nout 1020\\npaid 435 minutes\", \"Check the five lines.\");",
"h": "std::visit(overloaded{[&](const ClockIn& e) { start = e.minute; }, [&](const Break& b) { breaks += b.minutes; }, [&](const ClockOut& e) { end = e.minute; }}, ev);",
"s": "#include <iostream>\n#include <string>\n#include <variant>\n#include <vector>\n\ntemplate <class... Ts> struct overloaded : Ts... { using Ts::operator()...; };\n\nstruct ClockIn { int minute; };\nstruct Break { int minutes; };\nstruct ClockOut { int minute; };\nusing Event = std::variant<ClockIn, Break, ClockOut>;\n\nint paid_minutes(const std::vector<Event>& events) {\n    int start = 0, end = 0, breaks = 0;\n    for (const auto& ev : events) {\n        std::visit(overloaded{\n            [&](const ClockIn& e) { start = e.minute; },\n            [&](const Break& b) { breaks += b.minutes; },\n            [&](const ClockOut& e) { end = e.minute; },\n        }, ev);\n    }\n    return end - start - breaks;\n}\n\nint main() {\n    std::vector<Event> events{ClockIn{540}, Break{30}, Break{15}, ClockOut{1020}};\n    for (const auto& ev : events) {\n        std::visit(overloaded{\n            [](const ClockIn& e) { std::cout << \"in \" << e.minute << \"\\n\"; },\n            [](const Break& b) { std::cout << \"break \" << b.minutes << \"\\n\"; },\n            [](const ClockOut& e) { std::cout << \"out \" << e.minute << \"\\n\"; },\n        }, ev);\n    }\n    std::cout << \"paid \" << paid_minutes(events) << \" minutes\\n\";\n}",
"deeper": "<p><code>overloaded</code> is a tiny template that inherits from every lambda passed to it and pulls in all their call operators, so <code>std::visit</code> picks the right one by type. It's a common idiom (it appears in cppreference's documentation of std::visit).</p>\n<p>A variant is as large as its biggest alternative plus a small index; no heap allocation, no vtable, and values copy normally. This makes variants fast and cache-friendly compared with vectors of unique_ptrs.</p>\n<p>This tradeoff (easy to add types vs easy to add operations) is known as the \"expression problem\", and it's why languages offer both inheritance and sum types.</p>",
"terms": [
[
"std",
"variant :: A type-safe union holding exactly one of several types."
],
[
"std",
"visit :: Calls the right function for the variant's current type."
],
[
"sum type",
"A value that is one of a fixed set of alternatives."
],
[
"expression problem",
"The tradeoff between adding types and adding operations."
]
],
"mistakes": [
"std::get with the wrong type (throws).",
"Visitors missing an alternative (compile error, which is good).",
"Variants for open-ended plug-in hierarchies."
],
"recap": [
"std::variant<A, B, C> holds one alternative by value.",
"std::visit with overloaded lambdas.",
"holds_alternative / get / index.",
"Fixed types → variant; open types → inheritance."
],
"qs": [
{
"q": "What's printed?",
"w": "The string alternative is index 1.",
"p": 1,
"c": "#include <iostream>\n#include <variant>\n#include <string>\nint main() {\n    std::variant<int, std::string> v = 5;\n    v = std::string{\"hi\"};\n    std::cout << v.index() << std::get<std::string>(v) << \"\\n\";\n}",
"a": "1hi"
},
{
"q": "What does std::get<int>(v) do when v holds a string?",
"w": "Check with holds_alternative first.",
"o": [
"Throws std::bad_variant_access",
"Returns 0",
"Undefined behaviour"
],
"a": 0
},
{
"q": "Does std::variant allocate its value on the heap?",
"w": "As big as its largest alternative.",
"o": [
"No, it stores it inline",
"Yes, always"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A generic lambda handles both.",
"p": 1,
"c": "#include <iostream>\n#include <variant>\nint main() {\n    std::variant<int, double> v = 2.5;\n    std::visit([](auto x) { std::cout << x * 2 << \"\\n\"; }, v);\n}",
"a": "5"
},
{
"q": "When is std::variant a better fit than inheritance?",
"w": "The expression problem.",
"o": [
"When the set of types is fixed and operations are added often",
"When plug-ins add new types at run time",
"Never"
],
"a": 0
},
{
"q": "Which function checks which alternative a variant holds?",
"w": "Or index().",
"a": [
"std::holds_alternative",
"holds_alternative"
]
}
],
"exOut": "cash, change 750\ncard ****4417 (tap)\ngift GC-7 leaves 3750\nis card: 1, index 1"
},
{
"t": "Exceptions",
"m": 14,
"b": "<p>Exceptions report errors that the current function can't handle, unwinding the stack to the nearest matching <code>catch</code>. Every object on the way is destroyed properly (RAII makes this safe).</p>\n<pre><code>double unit_price(long cents, int qty) {\n    if (qty &lt;= 0) throw std::invalid_argument{\"quantity must be positive\"};\n    return static_cast&lt;double&gt;(cents) / qty;\n}\n\ntry {\n    std::cout &lt;&lt; unit_price(899, 0);\n} catch (const std::invalid_argument&amp; e) {      // most specific first\n    std::cout &lt;&lt; \"bad input: \" &lt;&lt; e.what();\n} catch (const std::exception&amp; e) {             // base of all standard exceptions\n    std::cout &lt;&lt; \"error: \" &lt;&lt; e.what();\n}</code></pre>\n<ul><li>Standard hierarchy (header <code>&lt;stdexcept&gt;</code>): <code>std::exception</code> → <code>std::logic_error</code> (<code>invalid_argument</code>, <code>out_of_range</code>), <code>std::runtime_error</code> (<code>range_error</code>, <code>overflow_error</code>); also <code>std::bad_alloc</code>, <code>std::bad_optional_access</code>…</li><li>Throw by value, catch by <code>const&amp;</code>. Rethrow with plain <code>throw;</code>.</li><li>Use exceptions for exceptional failures (a corrupt file, no network), not for normal control flow like \"item not found\" (return optional for that).</li><li>An uncaught exception terminates the program.</li></ul>",
"ex": "#include <iostream>\n#include <stdexcept>\n#include <string>\n#include <vector>\n\nstruct Guard {\n    std::string name;\n    ~Guard() { std::cout << \"cleaned up \" << name << \"\\n\"; }\n};\n\nint parse_qty(const std::string& s) {\n    std::size_t used = 0;\n    int v = std::stoi(s, &used);                // throws invalid_argument or out_of_range\n    if (used != s.size()) throw std::invalid_argument{\"trailing characters in '\" + s + \"'\"};\n    if (v < 1) throw std::out_of_range{\"quantity below 1: \" + s};\n    return v;\n}\n\nint total(const std::vector<std::string>& lines) {\n    Guard g{\"total()\"};\n    int t = 0;\n    for (const auto& l : lines) t += parse_qty(l);\n    return t;\n}\n\nint main() {\n    std::vector<std::vector<std::string>> batches{{\"2\", \"3\"}, {\"2\", \"x\"}, {\"4\", \"0\"}, {\"9\", \"3kg\"}};\n    for (const auto& b : batches) {\n        try {\n            std::cout << \"total \" << total(b) << \"\\n\";\n        } catch (const std::out_of_range& e) {\n            std::cout << \"range problem: \" << e.what() << \"\\n\";\n        } catch (const std::exception& e) {\n            std::cout << \"rejected: \" << e.what() << \"\\n\";\n        }\n    }\n}",
"task": "<p>Write <code>long checkout(long balance_cents, long price_cents, int qty)</code> that throws <code>std::invalid_argument</code> with message <code>bad quantity</code> if qty &lt; 1, <code>std::runtime_error</code> with message <code>insufficient funds</code> if the total exceeds the balance, and otherwise returns the new balance. In main, try the four purchases from the starter, catching <code>std::invalid_argument</code> and <code>std::runtime_error</code> separately and printing <code>ok 3653</code>, <code>input error: bad quantity</code>, <code>declined: insufficient funds</code>, <code>ok 2</code>.</p>",
"st": "#include <iostream>\n#include <stdexcept>\n\nint main() {\n    long balance = 5000;\n    struct Try { long price; int qty; } tries[] = {{449, 3}, {389, 0}, {2000, 5}, {1217, 3}};\n\n}",
"ck": "assert(/throw\\s+std::invalid_argument/.test(code) && /throw\\s+std::runtime_error/.test(code), \"Throw std::invalid_argument and std::runtime_error.\");\nassert(/catch\\s*\\(\\s*const\\s+std::invalid_argument\\s*&/.test(code) && /catch\\s*\\(\\s*const\\s+std::runtime_error\\s*&/.test(code), \"Catch each by const reference.\");\nassert(out.trim() === \"ok 3653\\ninput error: bad quantity\\ndeclined: insufficient funds\\nok 2\", \"Check the four lines.\");",
"h": "try { balance = checkout(balance, t.price, t.qty); std::cout << \"ok \" << balance << \"\\n\"; } catch (const std::invalid_argument& e) { ... }",
"s": "#include <iostream>\n#include <stdexcept>\n\nlong checkout(long balance_cents, long price_cents, int qty) {\n    if (qty < 1) throw std::invalid_argument{\"bad quantity\"};\n    long total = price_cents * qty;\n    if (total > balance_cents) throw std::runtime_error{\"insufficient funds\"};\n    return balance_cents - total;\n}\n\nint main() {\n    long balance = 5000;\n    struct Try { long price; int qty; } tries[] = {{449, 3}, {389, 0}, {2000, 5}, {1217, 3}};\n    for (const auto& t : tries) {\n        try {\n            balance = checkout(balance, t.price, t.qty);\n            std::cout << \"ok \" << balance << \"\\n\";\n        } catch (const std::invalid_argument& e) {\n            std::cout << \"input error: \" << e.what() << \"\\n\";\n        } catch (const std::runtime_error& e) {\n            std::cout << \"declined: \" << e.what() << \"\\n\";\n        }\n    }\n}",
"deeper": "<p>Order matters: a <code>catch (const std::exception&amp;)</code> placed first would catch everything, making later handlers unreachable (compilers warn).</p>\n<p>Exceptions cost nothing on the normal path in modern implementations (\"zero-cost exceptions\") but are slow when thrown, another reason to reserve them for rare failures. Some codebases (game engines, Google's style guide historically, embedded systems) disable exceptions entirely and use error codes or <code>std::expected</code> (C++23).</p>\n<p>The <code>Guard</code> in the example shows stack unwinding: its destructor runs even though <code>total()</code> exits by exception. That's why RAII and exceptions go together.</p>",
"terms": [
[
"exception",
"An object thrown to signal an error, caught higher up the stack."
],
[
"stack unwinding",
"Destroying objects on the way from throw to catch."
],
[
"std",
"exception :: The base class of standard exceptions; what() describes the error."
],
[
"rethrow",
"throw; inside a catch, passing the same exception on."
]
],
"mistakes": [
"Catching by value (slicing).",
"Using exceptions for ordinary outcomes like \"not found\".",
"A general catch before specific ones."
],
"recap": [
"throw by value; catch by const&.",
"Specific handlers before general ones.",
"RAII makes unwinding safe.",
"Reserve exceptions for exceptional failures."
],
"qs": [
{
"q": "What's printed?",
"w": "b is skipped.",
"p": 1,
"c": "#include <iostream>\n#include <stdexcept>\nint main() {\n    try {\n        std::cout << \"a\";\n        throw std::runtime_error{\"x\"};\n        std::cout << \"b\";\n    } catch (const std::exception& e) {\n        std::cout << \"c\" << e.what();\n    }\n    std::cout << \"\\n\";\n}",
"a": "acx"
},
{
"q": "What happens to local objects when an exception leaves a function?",
"w": "RAII cleanup.",
"o": [
"Their destructors run (stack unwinding)",
"They leak",
"The program stops immediately"
],
"a": 0
},
{
"q": "Which is the base class of std::invalid_argument?",
"w": "logic_error derives from std::exception.",
"o": [
"std::logic_error",
"std::runtime_error",
"std::bad_alloc"
],
"a": 0
},
{
"q": "What's printed?",
"w": "at() checks bounds.",
"p": 1,
"c": "#include <iostream>\n#include <string>\nint main() {\n    try {\n        std::string s = \"abc\";\n        std::cout << s.at(10);\n    } catch (const std::out_of_range&) {\n        std::cout << \"range\\n\";\n    }\n}",
"a": "range"
},
{
"q": "What happens to an exception that nothing catches?",
"w": "std::terminate.",
"o": [
"The program terminates",
"It's ignored",
"main returns 0"
],
"a": 0
},
{
"q": "How do you rethrow the current exception inside a catch block?",
"w": "Not throw e;, which can slice.",
"a": "throw;"
}
],
"exOut": "total cleaned up total()\n5\ntotal cleaned up total()\nrejected: stoi\ntotal cleaned up total()\nrange problem: quantity below 1: 0\ntotal cleaned up total()\nrejected: trailing characters in '3kg'"
},
{
"t": "Custom exceptions, exception safety and noexcept",
"m": 12,
"b": "<p>Derive your own exceptions from a standard one to carry domain information:</p>\n<pre><code>class OutOfStock : public std::runtime_error {\npublic:\n    OutOfStock(std::string sku, int wanted, int have)\n        : std::runtime_error{sku + \": wanted \" + std::to_string(wanted) + \", have \" + std::to_string(have)},\n          sku_{std::move(sku)} {}\n    const std::string&amp; sku() const { return sku_; }\nprivate:\n    std::string sku_;\n};</code></pre>\n<p><strong>Exception safety guarantees</strong> describe what an operation promises if something throws:</p>\n<ul><li><strong>No-throw</strong>: never throws (destructors, swaps, moves). Mark with <code>noexcept</code>.</li><li><strong>Strong</strong>: if it throws, nothing changed (commit or roll back), like copy-and-swap.</li><li><strong>Basic</strong>: if it throws, no leaks and objects remain valid, but state may have changed.</li></ul>\n<p>Technique for the strong guarantee: do everything that might throw on temporaries first, then commit with operations that can't throw.</p>",
"ex": "#include <iostream>\n#include <map>\n#include <stdexcept>\n#include <string>\n#include <utility>\n\nclass OutOfStock : public std::runtime_error {\npublic:\n    OutOfStock(std::string sku, int wanted, int have)\n        : std::runtime_error{sku + \": wanted \" + std::to_string(wanted) + \", have \" + std::to_string(have)},\n          sku_{std::move(sku)} {}\n    const std::string& sku() const noexcept { return sku_; }\nprivate:\n    std::string sku_;\n};\n\nclass Inventory {\npublic:\n    void add(const std::string& sku, int qty) { stock_[sku] += qty; }\n    void sell_all(const std::map<std::string, int>& order) {\n        auto updated = stock_;                       // work on a copy (may throw: fine)\n        for (const auto& [sku, qty] : order) {\n            int have = updated.contains(sku) ? updated.at(sku) : 0;\n            if (qty > have) throw OutOfStock{sku, qty, have};\n            updated[sku] = have - qty;\n        }\n        stock_.swap(updated);                        // commit: swap can't throw\n    }\n    int qty(const std::string& sku) const { return stock_.contains(sku) ? stock_.at(sku) : 0; }\nprivate:\n    std::map<std::string, int> stock_;\n};\n\nint main() {\n    Inventory inv;\n    inv.add(\"PB-12\", 5);\n    inv.add(\"OAT-1\", 2);\n    try {\n        inv.sell_all({{\"PB-12\", 3}, {\"OAT-1\", 4}});\n    } catch (const OutOfStock& e) {\n        std::cout << \"order refused (\" << e.sku() << \"): \" << e.what() << \"\\n\";\n    }\n    std::cout << \"PB-12 still \" << inv.qty(\"PB-12\") << \" (strong guarantee: nothing sold)\\n\";\n    inv.sell_all({{\"PB-12\", 3}});\n    std::cout << \"PB-12 now \" << inv.qty(\"PB-12\") << \"\\n\";\n}",
"task": "<p>Write <code>class PaymentDeclined : public std::runtime_error</code> carrying a <code>long short_by_cents</code> (with a noexcept getter), and <code>class Wallet</code> with <code>void pay_all(const std::vector&lt;long&gt;&amp; amounts)</code> giving the <strong>strong guarantee</strong>: either every payment succeeds or the balance is unchanged (throw <code>PaymentDeclined</code> with the shortfall of the first payment that can't be covered). Starting at 5000, pay {1200, 800} then {2000, 2500}: print <code>balance 3000</code>, <code>declined, short by 1500</code>, <code>balance 3000</code>.</p>",
"st": "#include <iostream>\n#include <stdexcept>\n#include <string>\n#include <vector>\n\nint main() {\n    Wallet w{5000};\n    w.pay_all({1200, 800});\n    std::cout << \"balance \" << w.balance() << \"\\n\";\n    try {\n        w.pay_all({2000, 2500});\n    } catch (const PaymentDeclined& e) {\n        std::cout << \"declined, short by \" << e.short_by() << \"\\n\";\n    }\n    std::cout << \"balance \" << w.balance() << \"\\n\";\n}",
"ck": "assert(/class\\s+PaymentDeclined\\s*:\\s*public\\s+std::runtime_error/.test(code), \"Derive PaymentDeclined from std::runtime_error.\");\nassert(/short_by\\s*\\(\\s*\\)\\s*const\\s+noexcept/.test(code), \"Make short_by() const noexcept.\");\nassert(out.trim() === \"balance 3000\\ndeclined, short by 1500\\nbalance 3000\", \"Check the three lines.\");",
"h": "long remaining = balance_; for (long a : amounts) { if (a > remaining) throw PaymentDeclined{a - remaining}; remaining -= a; } balance_ = remaining;",
"s": "#include <iostream>\n#include <stdexcept>\n#include <string>\n#include <vector>\n\nclass PaymentDeclined : public std::runtime_error {\npublic:\n    explicit PaymentDeclined(long short_by)\n        : std::runtime_error{\"payment declined, short by \" + std::to_string(short_by)}, short_by_{short_by} {}\n    long short_by() const noexcept { return short_by_; }\nprivate:\n    long short_by_;\n};\n\nclass Wallet {\npublic:\n    explicit Wallet(long cents) : balance_{cents} {}\n    void pay_all(const std::vector<long>& amounts) {\n        long remaining = balance_;\n        for (long a : amounts) {\n            if (a > remaining) throw PaymentDeclined{a - remaining};\n            remaining -= a;\n        }\n        balance_ = remaining;\n    }\n    long balance() const noexcept { return balance_; }\nprivate:\n    long balance_;\n};\n\nint main() {\n    Wallet w{5000};\n    w.pay_all({1200, 800});\n    std::cout << \"balance \" << w.balance() << \"\\n\";\n    try {\n        w.pay_all({2000, 2500});\n    } catch (const PaymentDeclined& e) {\n        std::cout << \"declined, short by \" << e.short_by() << \"\\n\";\n    }\n    std::cout << \"balance \" << w.balance() << \"\\n\";\n}",
"deeper": "<p>After paying 2000 from 3000, the next 2500 exceeds the remaining 1000 by 1500. Because the work happens on a local copy and the member is assigned only at the end, the wallet still holds 3000.</p>\n<p><code>noexcept</code> is a promise: if a noexcept function throws anyway, <code>std::terminate</code> is called. Destructors are noexcept by default. Mark moves and swaps noexcept so containers can use them safely.</p>\n<p>David Abrahams formalised these guarantees while working on the C++ standard library in the late 1990s; they remain the vocabulary for reasoning about failure in C++ (and in other languages' collections too).</p>",
"terms": [
[
"custom exception",
"A class derived from a standard exception, carrying domain data."
],
[
"strong guarantee",
"If an operation throws, state is unchanged."
],
[
"basic guarantee",
"If an operation throws, nothing leaks and objects stay valid."
],
[
"noexcept",
"Declares that a function won't throw."
],
[
"commit-or-rollback",
"Doing risky work on copies, then committing with non-throwing operations."
]
],
"mistakes": [
"Modifying state before all checks have passed.",
"noexcept on functions that can throw.",
"Exceptions that don't derive from std::exception."
],
"recap": [
"Derive from std::runtime_error/logic_error.",
"Know which guarantee each operation gives.",
"Work on copies, commit with no-throw operations.",
"noexcept for destructors, moves, swaps, getters."
],
"qs": [
{
"q": "What's the strong exception guarantee?",
"w": "Commit or roll back.",
"o": [
"If the operation throws, state is unchanged",
"The operation never throws",
"Nothing leaks but state may change"
],
"a": 0
},
{
"q": "What happens if a noexcept function throws?",
"w": "A broken promise ends the program.",
"o": [
"std::terminate is called",
"The exception propagates normally",
"It's silently ignored"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Catchable as either type.",
"p": 1,
"c": "#include <iostream>\n#include <stdexcept>\nstruct MyErr : std::runtime_error { int code; MyErr(int c) : std::runtime_error{\"my\"}, code{c} {} };\nint main() {\n    try { throw MyErr{42}; }\n    catch (const std::exception& e) { std::cout << e.what() << \" \"; }\n    try { throw MyErr{7}; }\n    catch (const MyErr& e) { std::cout << e.code << \"\\n\"; }\n}",
"a": "my 7"
},
{
"q": "Are destructors noexcept by default?",
"w": "Throwing from one terminates during unwinding.",
"o": [
"Yes",
"No"
],
"a": 0
},
{
"q": "Which guarantee promises no leaks and valid objects, but possibly changed state?",
"w": "The minimum acceptable.",
"a": [
"basic guarantee",
"basic"
]
},
{
"q": "Why does copy-then-swap give the strong guarantee?",
"w": "Commit with a no-throw step.",
"o": [
"All throwing work happens on the copy; swap can't throw",
"Copies can't throw",
"swap undoes errors"
],
"a": 0
}
],
"exOut": "order refused (OAT-1): OAT-1: wanted 4, have 2\nPB-12 still 5 (strong guarantee: nothing sold)\nPB-12 now 2"
},
{
"t": "Level project: a payment processor",
"m": 40,
"project": true,
"b": "<p>Build the payment step of a register with polymorphism, variants and exceptions. Requirements:</p>\n<ul><li>Interface <code>class PaymentMethod</code> (virtual destructor, non-copyable): <code>virtual std::string name() const = 0</code>, <code>virtual void charge(long cents) = 0</code> (throws on failure), <code>virtual long fee(long cents) const</code> (default 0).</li><li>Concrete methods: <code>CashDrawer</code> (tendered amount; throws <code>PaymentDeclined</code> if short), <code>CardTerminal</code> (last 4 digits validated in the constructor with <code>std::invalid_argument</code>; contactless limit $100.00; fee 30¢ + 2.9%), <code>GiftCard</code> (balance; throws if insufficient; balance reduced on success).</li><li><code>class PaymentDeclined : public std::runtime_error</code> with a <code>short_by()</code> amount (0 when not about money).</li><li><code>class Register</code> owning <code>std::vector&lt;std::unique_ptr&lt;PaymentMethod&gt;&gt;</code> attempts, with <code>bool process(long cents, std::unique_ptr&lt;PaymentMethod&gt; m)</code> that charges, records successes and fees, and returns false (printing the reason) on <code>PaymentDeclined</code>.</li><li>A report: successes, total collected and total fees.</li></ul>\n<p>The demo must print:</p>\n<pre><code>cash: change 7.50\nDECLINED cash: short by 2.50\nDECLINED card ****4417: contactless limit is $100.00\ngift GC-77: left 15.00\ncard ****0042: approved\nrejected card: last4 must be 4 digits\n3 approved, collected $63.49, fees $1.05</code></pre>",
"ex": "#include <iostream>\n#include <memory>\n#include <stdexcept>\n#include <string>\n\nclass Method {\npublic:\n    virtual ~Method() = default;\n    virtual void charge(long cents) = 0;\n};\n\nclass Always : public Method {\npublic:\n    void charge(long cents) override { if (cents > 100) throw std::runtime_error{\"too much\"}; }\n};\n\nint main() {\n    std::unique_ptr<Method> m = std::make_unique<Always>();\n    for (long c : {50L, 500L}) {\n        try { m->charge(c); std::cout << c << \" ok\\n\"; }\n        catch (const std::exception& e) { std::cout << c << \" failed: \" << e.what() << \"\\n\"; }\n    }\n}",
"task": "<p>Build the classes so the demo prints the expected output. Amounts are integer cents; a helper <code>std::string dollars(long cents)</code> formats <code>X.XX</code>.</p>",
"st": "#include <iostream>\n#include <memory>\n#include <stdexcept>\n#include <string>\n#include <vector>\n#include <format>\n#include <utility>\n\n// PaymentDeclined, PaymentMethod, CashDrawer, CardTerminal, GiftCard, Register\n\nint main() {\n    Register reg;\n    reg.process(1250, std::make_unique<CashDrawer>(2000));\n    reg.process(1250, std::make_unique<CashDrawer>(1000));\n    reg.process(15000, std::make_unique<CardTerminal>(\"4417\", true));\n    reg.process(2500, std::make_unique<GiftCard>(\"GC-77\", 4000));\n    reg.process(2599, std::make_unique<CardTerminal>(\"0042\", false));\n    try {\n        reg.process(500, std::make_unique<CardTerminal>(\"12\", false));\n    } catch (const std::invalid_argument& e) {\n        std::cout << \"rejected card: \" << e.what() << \"\\n\";\n    }\n    reg.report();\n}",
"ck": "assert(/virtual\\s+void\\s+charge\\s*\\(\\s*long\\s+\\w+\\s*\\)\\s*=\\s*0/.test(code), \"Declare pure virtual charge(long) = 0.\");\nassert(/class\\s+PaymentDeclined\\s*:\\s*public\\s+std::runtime_error/.test(code), \"Derive PaymentDeclined from std::runtime_error.\");\nassert(/std::vector\\s*<\\s*std::unique_ptr\\s*<\\s*PaymentMethod\\s*>\\s*>/.test(code), \"Register owns a vector of unique_ptr<PaymentMethod>.\");\nassert((code.match(/\\boverride\\b/g) || []).length >= 6, \"Mark the overrides.\");\nassert(/throw\\s+std::invalid_argument/.test(code), \"Validate the card digits with std::invalid_argument.\");\nassert(out.trim() === \"cash: change 7.50\\nDECLINED cash: short by 2.50\\nDECLINED card ****4417: contactless limit is $100.00\\ngift GC-77: left 15.00\\ncard ****0042: approved\\nrejected card: last4 must be 4 digits\\n3 approved, collected $63.49, fees $1.05\", \"Check the output line by line.\");",
"h": "process: try { m->charge(cents); collected_ += cents; fees_ += m->fee(cents); ++approved_; attempts_.push_back(std::move(m)); return true; } catch (const PaymentDeclined& e) { std::cout << \"DECLINED \" << m->name() << \": \" << e.what() << \"\\n\"; return false; }",
"s": "#include <iostream>\n#include <memory>\n#include <stdexcept>\n#include <string>\n#include <vector>\n#include <format>\n#include <utility>\n#include <cctype>\n\nstd::string dollars(long cents) { return std::format(\"{}.{:02}\", cents / 100, cents % 100); }\n\nclass PaymentDeclined : public std::runtime_error {\npublic:\n    PaymentDeclined(const std::string& msg, long short_by) : std::runtime_error{msg}, short_by_{short_by} {}\n    long short_by() const noexcept { return short_by_; }\nprivate:\n    long short_by_;\n};\n\nclass PaymentMethod {\npublic:\n    PaymentMethod() = default;\n    PaymentMethod(const PaymentMethod&) = delete;\n    PaymentMethod& operator=(const PaymentMethod&) = delete;\n    virtual ~PaymentMethod() = default;\n    virtual std::string name() const = 0;\n    virtual void charge(long cents) = 0;\n    virtual long fee(long) const { return 0; }\n};\n\nclass CashDrawer : public PaymentMethod {\npublic:\n    explicit CashDrawer(long tendered) : tendered_{tendered} {}\n    std::string name() const override { return \"cash\"; }\n    void charge(long cents) override {\n        if (tendered_ < cents) throw PaymentDeclined{\"short by \" + dollars(cents - tendered_), cents - tendered_};\n        std::cout << \"cash: change \" << dollars(tendered_ - cents) << \"\\n\";\n    }\nprivate:\n    long tendered_;\n};\n\nclass CardTerminal : public PaymentMethod {\npublic:\n    CardTerminal(std::string last4, bool contactless) : last4_{std::move(last4)}, contactless_{contactless} {\n        bool ok = last4_.size() == 4;\n        for (char c : last4_) ok = ok && std::isdigit(static_cast<unsigned char>(c));\n        if (!ok) throw std::invalid_argument{\"last4 must be 4 digits\"};\n    }\n    std::string name() const override { return \"card ****\" + last4_; }\n    void charge(long cents) override {\n        if (contactless_ && cents > 10000) throw PaymentDeclined{\"contactless limit is $100.00\", 0};\n        std::cout << name() << \": approved\\n\";\n    }\n    long fee(long cents) const override { return 30 + cents * 29 / 1000; }\nprivate:\n    std::string last4_;\n    bool contactless_;\n};\n\nclass GiftCard : public PaymentMethod {\npublic:\n    GiftCard(std::string code, long balance) : code_{std::move(code)}, balance_{balance} {}\n    std::string name() const override { return \"gift \" + code_; }\n    void charge(long cents) override {\n        if (balance_ < cents) throw PaymentDeclined{\"balance too low\", cents - balance_};\n        balance_ -= cents;\n        std::cout << name() << \": left \" << dollars(balance_) << \"\\n\";\n    }\nprivate:\n    std::string code_;\n    long balance_;\n};\n\nclass Register {\npublic:\n    bool process(long cents, std::unique_ptr<PaymentMethod> m) {\n        try {\n            m->charge(cents);\n        } catch (const PaymentDeclined& e) {\n            std::cout << \"DECLINED \" << m->name() << \": \" << e.what() << \"\\n\";\n            return false;\n        }\n        collected_ += cents;\n        fees_ += m->fee(cents);\n        attempts_.push_back(std::move(m));\n        return true;\n    }\n    void report() const {\n        std::cout << attempts_.size() << \" approved, collected $\" << dollars(collected_) << \", fees $\" << dollars(fees_) << \"\\n\";\n    }\nprivate:\n    std::vector<std::unique_ptr<PaymentMethod>> attempts_;\n    long collected_{0};\n    long fees_{0};\n};\n\nint main() {\n    Register reg;\n    reg.process(1250, std::make_unique<CashDrawer>(2000));\n    reg.process(1250, std::make_unique<CashDrawer>(1000));\n    reg.process(15000, std::make_unique<CardTerminal>(\"4417\", true));\n    reg.process(2500, std::make_unique<GiftCard>(\"GC-77\", 4000));\n    reg.process(2599, std::make_unique<CardTerminal>(\"0042\", false));\n    try {\n        reg.process(500, std::make_unique<CardTerminal>(\"12\", false));\n    } catch (const std::invalid_argument& e) {\n        std::cout << \"rejected card: \" << e.what() << \"\\n\";\n    }\n    reg.report();\n}",
"deeper": "<p>The invalid card throws from its <em>constructor</em>, inside <code>std::make_unique</code>, before <code>process</code> is even called: no half-built object ever exists, and the exception type tells the caller it's a programming/input error rather than a decline.</p>\n<p>Collected: 12.50 + 25.00 + 25.99 = 63.49. Fees: only the approved card pays 30 + 2599 × 29 / 1000 = 30 + 75 = 105 cents.</p>\n<p>Compare with the variant approach from earlier in the level: here new payment types can be added without touching Register, and each type carries its own behaviour and state (the gift card's balance). That's when inheritance earns its keep.</p>",
"terms": [
[
"payment terminal",
"The device or service that authorises card payments."
],
[
"interchange fee",
"The per-transaction card fee (fixed plus a percentage)."
],
[
"decline",
"A refused payment, an expected business outcome."
]
],
"mistakes": [
"Treating declines and programming errors the same way.",
"Charging fees on declined payments.",
"Copyable payment methods (slicing, duplicated state)."
],
"recap": [
"Interface + concrete classes with override.",
"Custom exception for declines; invalid_argument for bad input.",
"unique_ptr ownership in the register.",
"Fees via a virtual function with a default."
],
"mac": "<p>On your Mac, add a fourth method (store credit) without changing <code>Register</code> at all, and add tests with a fake PaymentMethod that always declines. That's the Open/Closed Principle and dependency injection working together.</p>",
"qs": [
{
"q": "What's 30 + 2599 × 29 / 1000 in integer arithmetic?",
"w": "The card fee in cents.",
"a": "105"
},
{
"q": "Why is the bad card rejected before process() runs?",
"w": "Constructors establish invariants.",
"o": [
"Its constructor throws inside make_unique",
"process() checks digits first",
"The register ignores it"
],
"a": 0
},
{
"q": "Why are declines a custom exception separate from std::invalid_argument?",
"w": "Different handling.",
"o": [
"Declines are expected business outcomes; invalid input is a usage error",
"invalid_argument can't carry messages",
"Custom exceptions are faster"
],
"a": 0
},
{
"q": "What's 12.50 + 25.00 + 25.99?",
"w": "The approved payments.",
"a": "63.49"
},
{
"q": "Which keyword ensures each payment class really overrides the interface?",
"w": "Signature mismatches become errors.",
"a": "override"
},
{
"q": "Why is PaymentMethod non-copyable?",
"w": "Safety habit for polymorphic bases.",
"o": [
"Copying polymorphic objects slices them and duplicates state",
"unique_ptr requires it",
"Virtual classes can't be copied"
],
"a": 0
}
],
"exOut": "50 ok\n500 failed: too much"
}
],
"predict": [
{
"c": "#include <iostream>\nstruct A { virtual int f() const { return 1; } virtual ~A() = default; };\nstruct B : A { int f() const override { return 2; } };\nint main() {\n    A* p = new B;\n    int r = p->f();\n    delete p;\n    std::cout << r << \"\\n\";\n}",
"o": [
"2",
"1"
],
"a": "2",
"why": "Virtual dispatch through the pointer."
},
{
"c": "#include <iostream>\n#include <stdexcept>\nint main() {\n    try {\n        try { throw std::runtime_error{\"inner\"}; }\n        catch (const std::logic_error&) { std::cout << \"logic \"; }\n    } catch (const std::exception& e) {\n        std::cout << \"outer \" << e.what();\n    }\n    std::cout << \"\\n\";\n}",
"o": [
"outer inner",
"logic outer inner"
],
"a": "outer inner",
"why": "runtime_error isn't a logic_error."
},
{
"c": "#include <iostream>\n#include <variant>\nint main() {\n    std::variant<int, char> v = 'x';\n    std::cout << v.index() << std::holds_alternative<int>(v) << \"\\n\";\n}",
"o": [
"10",
"01"
],
"a": "10",
"why": "char is alternative 1."
},
{
"c": "#include <iostream>\nstruct A { A() { std::cout << \"A\"; } virtual ~A() { std::cout << \"~A\"; } };\nstruct B : A { B() { std::cout << \"B\"; } ~B() override { std::cout << \"~B\"; } };\nint main() {\n    A* p = new B;\n    delete p;\n    std::cout << \"\\n\";\n}",
"o": [
"AB~B~A",
"AB~A"
],
"a": "AB~B~A",
"why": "The virtual destructor runs both."
},
{
"c": "#include <iostream>\nstruct S { virtual char k() const { return 's'; } virtual ~S() = default; };\nstruct T : S { char k() const override { return 't'; } };\nint main() {\n    T t;\n    S s = t;\n    S& r = t;\n    std::cout << s.k() << r.k() << \"\\n\";\n}",
"o": [
"st",
"tt"
],
"a": "st",
"why": "The value is sliced."
},
{
"c": "#include <iostream>\n#include <stdexcept>\nint f(int x) { if (x > 2) throw std::out_of_range{\"big\"}; return x * 10; }\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 4; i++) {\n        try { total += f(i); } catch (const std::exception&) { total += 1; }\n    }\n    std::cout << total << \"\\n\";\n}",
"o": [
"32",
"30",
"100"
],
"a": "32",
"why": "10 + 20 + 1 + 1."
},
{
"c": "#include <iostream>\nstruct Base { virtual void hi() const { std::cout << \"base\"; } virtual ~Base() = default; };\nstruct D : Base { void hi() const override { Base::hi(); std::cout << \"+d\"; } };\nint main() {\n    D d;\n    d.hi();\n    std::cout << \"\\n\";\n}",
"o": [
"base+d",
"+d"
],
"a": "base+d",
"why": "Base::hi() calls the base version explicitly."
},
{
"c": "#include <iostream>\n#include <variant>\n#include <string>\nint main() {\n    std::variant<std::string, int> v;\n    std::cout << v.index() << \"[\" << std::get<0>(v) << \"]\\n\";\n}",
"o": [
"0[]",
"1[0]"
],
"a": "0[]",
"why": "Default-constructs the first alternative."
},
{
"c": "#include <iostream>\nstruct G { ~G() { std::cout << \"g\"; } };\nvoid f() { G g; throw 1; }\nint main() {\n    try { f(); } catch (int n) { std::cout << n; }\n    std::cout << \"\\n\";\n}",
"o": [
"g1",
"1g"
],
"a": "g1",
"why": "Unwinding destroys g before the handler runs."
},
{
"c": "#include <iostream>\nstruct P { virtual int v() const = 0; virtual ~P() = default; };\nstruct Q : P { int v() const override { return 3; } };\nstruct R : Q { int v() const override { return Q::v() * 2; } };\nint main() {\n    R r;\n    const P& p = r;\n    std::cout << p.v() << \"\\n\";\n}",
"o": [
"6",
"3"
],
"a": "6",
"why": "R's override calls Q's."
}
],
"bugs": [
{
"c": "#include <iostream>\n#include <memory>\nstruct Shape { double area() const { return 0; } virtual ~Shape() = default; };\nstruct Square : Shape { double s; explicit Square(double x) : s{x} {} double area() const { return s * s; } };\nint main() {\n    std::unique_ptr<Shape> p = std::make_unique<Square>(3);\n    std::cout << p->area() << \"\\n\";\n}",
"o": "9",
"tip": "area isn't virtual, so the base version runs. Make it virtual and mark the override.",
"fix": "#include <iostream>\n#include <memory>\nstruct Shape { virtual double area() const { return 0; } virtual ~Shape() = default; };\nstruct Square : Shape { double s; explicit Square(double x) : s{x} {} double area() const override { return s * s; } };\nint main() {\n    std::unique_ptr<Shape> p = std::make_unique<Square>(3);\n    std::cout << p->area() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <memory>\nstruct Notifier { virtual void send(const std::string& m) const { std::cout << \"base \" << m << \"\\n\"; } virtual ~Notifier() = default; };\nstruct Sms : Notifier { void send(std::string m) const { std::cout << \"sms \" << m << \"\\n\"; } };\nint main() {\n    std::unique_ptr<Notifier> n = std::make_unique<Sms>();\n    n->send(\"hi\");\n}",
"o": "sms hi",
"tip": "The parameter type differs (std::string vs const std::string&), so Sms::send doesn't override. Match the signature and add override.",
"fix": "#include <iostream>\n#include <memory>\n#include <string>\nstruct Notifier { virtual void send(const std::string& m) const { std::cout << \"base \" << m << \"\\n\"; } virtual ~Notifier() = default; };\nstruct Sms : Notifier { void send(const std::string& m) const override { std::cout << \"sms \" << m << \"\\n\"; } };\nint main() {\n    std::unique_ptr<Notifier> n = std::make_unique<Sms>();\n    n->send(\"hi\");\n}"
},
{
"c": "#include <iostream>\n#include <vector>\nstruct Fee { virtual long of(long c) const { return 0; } virtual ~Fee() = default; };\nstruct Card : Fee { long of(long c) const override { return 30 + c * 29 / 1000; } };\nint main() {\n    std::vector<Fee> fees{Card{}};\n    std::cout << fees[0].of(1000) << \"\\n\";\n}",
"o": "59",
"tip": "Storing Fee by value slices the Card. Store std::unique_ptr<Fee>.",
"fix": "#include <iostream>\n#include <memory>\n#include <vector>\nstruct Fee { virtual long of(long) const { return 0; } virtual ~Fee() = default; };\nstruct Card : Fee { long of(long c) const override { return 30 + c * 29 / 1000; } };\nint main() {\n    std::vector<std::unique_ptr<Fee>> fees;\n    fees.push_back(std::make_unique<Card>());\n    std::cout << fees[0]->of(1000) << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <stdexcept>\nint main() {\n    try {\n        throw std::invalid_argument{\"bad qty\"};\n    } catch (const std::exception& e) {\n        std::cout << \"general: \" << e.what() << \"\\n\";\n    } catch (const std::invalid_argument& e) {\n        std::cout << \"input: \" << e.what() << \"\\n\";\n    }\n}",
"o": "input: bad qty",
"tip": "The general handler comes first and catches everything. Put specific handlers first.",
"fix": "#include <iostream>\n#include <stdexcept>\nint main() {\n    try {\n        throw std::invalid_argument{\"bad qty\"};\n    } catch (const std::invalid_argument& e) {\n        std::cout << \"input: \" << e.what() << \"\\n\";\n    } catch (const std::exception& e) {\n        std::cout << \"general: \" << e.what() << \"\\n\";\n    }\n}"
},
{
"c": "#include <iostream>\n#include <stdexcept>\nstruct Wallet {\n    long bal = 1000;\n    void pay_two(long a, long b) {\n        bal -= a;\n        if (b > bal) throw std::runtime_error{\"declined\"};\n        bal -= b;\n    }\n};\nint main() {\n    Wallet w;\n    try { w.pay_two(300, 900); } catch (const std::exception& e) { std::cout << e.what() << \"\\n\"; }\n    std::cout << \"balance \" << w.bal << \"\\n\";\n}",
"o": "declined\nbalance 1000",
"tip": "The first payment is taken before the check fails (no strong guarantee). Check everything first, then commit.",
"fix": "#include <iostream>\n#include <stdexcept>\nstruct Wallet {\n    long bal = 1000;\n    void pay_two(long a, long b) {\n        if (a + b > bal) throw std::runtime_error{\"declined\"};\n        bal -= a + b;\n    }\n};\nint main() {\n    Wallet w;\n    try { w.pay_two(300, 900); } catch (const std::exception& e) { std::cout << e.what() << \"\\n\"; }\n    std::cout << \"balance \" << w.bal << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <stdexcept>\n#include <string>\nstruct OutOfStock : std::runtime_error {\n    std::string sku;\n    explicit OutOfStock(std::string s) : std::runtime_error{\"out of stock\"}, sku{std::move(s)} {}\n};\nvoid sell() { throw OutOfStock{\"PB-12\"}; }\nint main() {\n    try { sell(); } catch (std::runtime_error e) {\n        std::cout << e.what() << \" \" << (dynamic_cast<OutOfStock*>(&e) ? \"with sku\" : \"sliced\") << \"\\n\";\n    }\n}",
"o": "out of stock with sku",
"tip": "Catching by value slices the exception to a plain runtime_error. Catch by const reference.",
"fix": "#include <iostream>\n#include <stdexcept>\n#include <string>\nstruct OutOfStock : std::runtime_error {\n    std::string sku;\n    explicit OutOfStock(std::string s) : std::runtime_error{\"out of stock\"}, sku{std::move(s)} {}\n};\nvoid sell() { throw OutOfStock{\"PB-12\"}; }\nint main() {\n    try { sell(); } catch (const std::runtime_error& e) {\n        std::cout << e.what() << \" \" << (dynamic_cast<const OutOfStock*>(&e) ? \"with sku\" : \"sliced\") << \"\\n\";\n    }\n}"
},
{
"c": "#include <iostream>\n#include <variant>\n#include <string>\nusing Pay = std::variant<long, std::string>;\nstd::string show(const Pay& p) {\n    if (p.index() == 0) return \"card \" + std::get<std::string>(p);\n    return \"cash \" + std::to_string(std::get<long>(p));\n}\nint main() {\n    try {\n        std::cout << show(Pay{1250L}) << \"\\n\";\n    } catch (const std::bad_variant_access&) {\n        std::cout << \"wrong alternative\\n\";\n    }\n}",
"o": "cash 1250",
"tip": "The branches are swapped: index 0 is the long (cash). Better, use holds_alternative or std::visit.",
"fix": "#include <iostream>\n#include <variant>\n#include <string>\nusing Pay = std::variant<long, std::string>;\nstd::string show(const Pay& p) {\n    if (std::holds_alternative<long>(p)) return \"cash \" + std::to_string(std::get<long>(p));\n    return \"card \" + std::get<std::string>(p);\n}\nint main() {\n    try {\n        std::cout << show(Pay{1250L}) << \"\\n\";\n    } catch (const std::bad_variant_access&) {\n        std::cout << \"wrong alternative\\n\";\n    }\n}"
},
{
"c": "#include <iostream>\n#include <memory>\nstruct Base { ~Base() { std::cout << \"base done\\n\"; } virtual int v() const { return 1; } };\nstruct Big : Base { ~Big() { std::cout << \"big done\\n\"; } int v() const override { return 2; } };\nint main() {\n    std::unique_ptr<Base> p = std::make_unique<Big>();\n    std::cout << p->v() << \"\\n\";\n}",
"o": "2\nbig done\nbase done",
"tip": "Base's destructor isn't virtual, so deleting through the base skips ~Big (undefined behaviour). Make it virtual.",
"fix": "#include <iostream>\n#include <memory>\nstruct Base { virtual ~Base() { std::cout << \"base done\\n\"; } virtual int v() const { return 1; } };\nstruct Big : Base { ~Big() override { std::cout << \"big done\\n\"; } int v() const override { return 2; } };\nint main() {\n    std::unique_ptr<Base> p = std::make_unique<Big>();\n    std::cout << p->v() << \"\\n\";\n}"
}
]
});
