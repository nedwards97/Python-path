/* generated from course-src/cpp/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Lifetime, RAII and smart pointers",
"blurb": "How C++ manages resources without a garbage collector: object lifetime and destructors, RAII, copy constructors and assignment, move semantics and the rule of zero, five and three, new and delete and why modern code avoids them, std::unique_ptr, std::shared_ptr and std::weak_ptr, ending with a print-job spooler.",
"lessons": [
{
"t": "Object lifetime and destructors",
"m": 12,
"b": "<p>Every object has a <strong>lifetime</strong>. Local objects are created when their declaration runs and destroyed, in reverse order, when their scope ends; members are destroyed after their owner's destructor runs; elements of a container die with the container.</p>\n<p>A <strong>destructor</strong> (<code>~ClassName()</code>) runs automatically at the end of an object's life. It takes no arguments, returns nothing, and should never throw.</p>\n<pre><code>class Tracer {\npublic:\n    explicit Tracer(std::string name) : name_{std::move(name)} { std::cout &lt;&lt; \"+\" &lt;&lt; name_ &lt;&lt; \"\\n\"; }\n    ~Tracer() { std::cout &lt;&lt; \"-\" &lt;&lt; name_ &lt;&lt; \"\\n\"; }\nprivate:\n    std::string name_;\n};</code></pre>\n<p>This determinism (you know exactly when cleanup happens) is a defining feature of C++, unlike garbage-collected languages where finalisation timing is unknown.</p>",
"ex": "#include <iostream>\n#include <string>\n#include <vector>\n#include <utility>\n\nclass Tracer {\npublic:\n    explicit Tracer(std::string name) : name_{std::move(name)} { std::cout << \"+\" << name_ << \"\\n\"; }\n    ~Tracer() { std::cout << \"-\" << name_ << \"\\n\"; }\nprivate:\n    std::string name_;\n};\n\nTracer make(const std::string& n) { return Tracer{n}; }\n\nint main() {\n    Tracer a{\"a\"};\n    {\n        Tracer b{\"b\"};\n        Tracer c{\"c\"};\n        std::cout << \"inner scope ends\\n\";\n    }\n    Tracer d = make(\"d\");\n    std::cout << \"main ends\\n\";\n}",
"task": "<p>Write <code>class Shift</code> whose constructor prints <code>clock in NAME</code> and whose destructor prints <code>clock out NAME</code>. In main, create Ana, then in an inner block create Ben and Cy, print <code>busy</code> inside the block, and after the block print <code>closing</code>. The output must show the exact lifetime order: <code>clock in Ana</code>, <code>clock in Ben</code>, <code>clock in Cy</code>, <code>busy</code>, <code>clock out Cy</code>, <code>clock out Ben</code>, <code>closing</code>, <code>clock out Ana</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <utility>\n\nint main() {\n\n}",
"ck": "assert(/~Shift\\s*\\(\\s*\\)/.test(code), \"Write a destructor ~Shift().\");\nassert(out.trim() === \"clock in Ana\\nclock in Ben\\nclock in Cy\\nbusy\\nclock out Cy\\nclock out Ben\\nclosing\\nclock out Ana\", \"Check the eight lines in order.\");",
"h": "Objects in a block are destroyed in reverse order of construction when the block ends.",
"s": "#include <iostream>\n#include <string>\n#include <utility>\n\nclass Shift {\npublic:\n    explicit Shift(std::string name) : name_{std::move(name)} { std::cout << \"clock in \" << name_ << \"\\n\"; }\n    ~Shift() { std::cout << \"clock out \" << name_ << \"\\n\"; }\nprivate:\n    std::string name_;\n};\n\nint main() {\n    Shift ana{\"Ana\"};\n    {\n        Shift ben{\"Ben\"};\n        Shift cy{\"Cy\"};\n        std::cout << \"busy\\n\";\n    }\n    std::cout << \"closing\\n\";\n}",
"deeper": "<p>In the example, <code>make(\"d\")</code> constructs d once, directly in main's variable: C++17 guarantees this \"copy elision\" for returned temporaries, so no extra construction or destruction appears.</p>\n<p>Reverse destruction order matters: later objects may depend on earlier ones (a transaction on a database connection), so they're destroyed first.</p>\n<p>Objects created with <code>static</code> or at namespace scope live until the program ends; their destruction order across files is a famous source of bugs (the \"static initialisation order fiasco\").</p>",
"terms": [
[
"lifetime",
"The span between an object's construction and destruction."
],
[
"destructor",
"~T(), run automatically when an object is destroyed."
],
[
"scope",
"The block where a name is valid; locals die at its end."
],
[
"copy elision",
"Constructing a returned object directly in its destination."
]
],
"mistakes": [
"Throwing from a destructor.",
"Assuming destruction happens in creation order.",
"Relying on cross-file static destruction order."
],
"recap": [
"Locals die at scope end, in reverse order.",
"Destructors run automatically.",
"Members die after the owner's destructor body.",
"Deterministic cleanup."
],
"qs": [
{
"q": "In what order are local objects destroyed?",
"w": "Last in, first out.",
"o": [
"Reverse order of construction",
"Construction order",
"Unspecified"
],
"a": 0
},
{
"q": "What's printed?",
"w": "b dies at its block's end; then c, then a after main.",
"p": 1,
"c": "#include <iostream>\nstruct T { char c; T(char x) : c{x} {} ~T() { std::cout << c; } };\nint main() {\n    T a{'a'};\n    { T b{'b'}; }\n    T c{'c'};\n    std::cout << \"|\";\n}",
"a": "b|ca"
},
{
"q": "How many arguments can a destructor take?",
"w": "~T().",
"o": [
"None",
"One",
"Any number"
],
"a": 0
},
{
"q": "Should a destructor throw exceptions?",
"w": "Throwing during unwinding terminates the program.",
"o": [
"No",
"Yes, to report cleanup errors"
],
"a": 0
},
{
"q": "What's the name for constructing a returned object directly in the caller?",
"w": "Guaranteed for temporaries since C++17.",
"a": [
"copy elision",
"elision"
]
},
{
"q": "When is a destructor called for a local variable?",
"w": "Deterministic.",
"o": [
"At the end of its scope",
"When the program exits",
"When the garbage collector runs"
],
"a": 0
}
],
"exOut": "+a\n+b\n+c\ninner scope ends\n-c\n-b\n+d\nmain ends\n-d\n-a"
},
{
"t": "RAII",
"m": 14,
"b": "<p><strong>RAII</strong> (Resource Acquisition Is Initialisation) ties a resource to an object: the constructor acquires it, the destructor releases it. Because destructors always run, even when a function returns early or an exception is thrown, the resource can't leak.</p>\n<p>The standard library is built on RAII: <code>std::string</code> and <code>std::vector</code> (memory), <code>std::ifstream</code> (files), <code>std::unique_ptr</code> (heap objects), <code>std::lock_guard</code> (mutex locks), <code>std::jthread</code> (threads).</p>\n<pre><code>class FileHandle {                     // wrapping a C API\npublic:\n    explicit FileHandle(const char* path) : f_{std::fopen(path, \"w\")} {}\n    ~FileHandle() { if (f_) std::fclose(f_); }\n    FileHandle(const FileHandle&amp;) = delete;              // not copyable (more below)\n    FileHandle&amp; operator=(const FileHandle&amp;) = delete;\n    std::FILE* get() const { return f_; }\nprivate:\n    std::FILE* f_;\n};</code></pre>\n<p>Compare with C's goto-cleanup chains: in C++, cleanup is declared once, next to acquisition, and the compiler guarantees it runs.</p>",
"ex": "#include <iostream>\n#include <string>\n#include <utility>\n\nclass Reservation {\npublic:\n    Reservation(std::string sku, int qty, int& pool) : sku_{std::move(sku)}, qty_{qty}, pool_{pool} {\n        pool_ -= qty_;\n        std::cout << \"reserved \" << qty_ << \" \" << sku_ << \", pool \" << pool_ << \"\\n\";\n    }\n    ~Reservation() {\n        if (!committed_) {\n            pool_ += qty_;\n            std::cout << \"released \" << qty_ << \" \" << sku_ << \", pool \" << pool_ << \"\\n\";\n        }\n    }\n    void commit() { committed_ = true; }\n    Reservation(const Reservation&) = delete;\n    Reservation& operator=(const Reservation&) = delete;\nprivate:\n    std::string sku_;\n    int qty_;\n    int& pool_;\n    bool committed_{false};\n};\n\nbool checkout(int& pool, bool card_ok) {\n    Reservation r{\"PB-12\", 3, pool};\n    if (!card_ok) return false;     // early return: destructor releases the stock\n    r.commit();\n    return true;\n}\n\nint main() {\n    int pool = 10;\n    checkout(pool, false);\n    checkout(pool, true);\n    std::cout << \"final pool \" << pool << \"\\n\";\n}",
"task": "<p>Write an RAII class <code>ScopedTimer</code> that records a label and a reference to an <code>int&amp; total_ms</code> plus a fake duration given to the constructor. Its destructor adds the duration to the total and prints <code>LABEL took N ms</code>. Make it non-copyable. Then write <code>void process(int&amp; total, bool fail)</code> that creates a timer (label <code>process</code>, 40 ms), returns early if <code>fail</code>, otherwise creates a second inner timer (label <code>save</code>, 15 ms). Call <code>process(total, true)</code> then <code>process(total, false)</code>, and print <code>total 95 ms</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <utility>\n\nint main() {\n    int total = 0;\n\n}",
"ck": "assert(/class\\s+ScopedTimer/.test(code) && /~ScopedTimer\\s*\\(\\s*\\)/.test(code), \"Write class ScopedTimer with a destructor.\");\nassert(/ScopedTimer\\s*\\(\\s*const\\s+ScopedTimer\\s*&\\s*\\)\\s*=\\s*delete/.test(code), \"Delete the copy constructor.\");\nassert(out.trim() === \"process took 40 ms\\nsave took 15 ms\\nprocess took 40 ms\\ntotal 95 ms\", \"Check the four lines.\");",
"h": "~ScopedTimer() { total_ += ms_; std::cout << label_ << \" took \" << ms_ << \" ms\\n\"; }",
"s": "#include <iostream>\n#include <string>\n#include <utility>\n\nclass ScopedTimer {\npublic:\n    ScopedTimer(std::string label, int ms, int& total_ms) : label_{std::move(label)}, ms_{ms}, total_{total_ms} {}\n    ~ScopedTimer() {\n        total_ += ms_;\n        std::cout << label_ << \" took \" << ms_ << \" ms\\n\";\n    }\n    ScopedTimer(const ScopedTimer&) = delete;\n    ScopedTimer& operator=(const ScopedTimer&) = delete;\n\nprivate:\n    std::string label_;\n    int ms_;\n    int& total_;\n};\n\nvoid process(int& total, bool fail) {\n    ScopedTimer t{\"process\", 40, total};\n    if (fail) return;\n    ScopedTimer s{\"save\", 15, total};\n}\n\nint main() {\n    int total = 0;\n    process(total, true);\n    process(total, false);\n    std::cout << \"total \" << total << \" ms\\n\";\n}",
"deeper": "<p>A real scoped timer reads <code>std::chrono::steady_clock::now()</code> in the constructor and destructor; the fake durations here keep the output deterministic.</p>\n<p>RAII is why idiomatic C++ almost never contains explicit cleanup code: no <code>close()</code>, <code>free()</code> or <code>unlock()</code> calls scattered through functions. Bjarne Stroustrup considers it the most important idea in the language; Rust adopted it as \"Drop\".</p>\n<p>Deleting the copy operations prevents two objects from both believing they own the same resource, which would release it twice. The next lessons show when copying or moving should be allowed.</p>",
"terms": [
[
"RAII",
"Tying resource acquisition and release to an object's lifetime."
],
[
"resource",
"Anything that must be released: memory, files, locks, sockets."
],
[
"= delete",
"Removes a function, e.g. making a class non-copyable."
],
[
"scope guard",
"An object whose destructor performs cleanup or rollback."
]
],
"mistakes": [
"Manual cleanup calls that early returns skip.",
"Copyable resource owners (double release).",
"Doing work that can fail inside destructors."
],
"recap": [
"Constructor acquires, destructor releases.",
"Cleanup runs on every exit path.",
"Delete copying for unique resources.",
"The standard library uses RAII everywhere."
],
"qs": [
{
"q": "What does RAII stand for?",
"w": "Lifetime-bound resources.",
"a": [
"Resource Acquisition Is Initialization",
"resource acquisition is initialization"
]
},
{
"q": "Why is RAII safe with early returns and exceptions?",
"w": "Automatic cleanup.",
"o": [
"Destructors run on every path out of a scope",
"The compiler inserts goto statements",
"Exceptions can't happen with RAII"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Unlocked on both paths.",
"p": 1,
"c": "#include <iostream>\nstruct Lock { Lock() { std::cout << \"L\"; } ~Lock() { std::cout << \"U\"; } };\nint f(bool b) { Lock l; if (b) return 1; std::cout << \"w\"; return 2; }\nint main() {\n    f(true);\n    f(false);\n    std::cout << \"\\n\";\n}",
"a": "LULwU"
},
{
"q": "Which standard type unlocks a mutex with RAII?",
"w": "Level 6.",
"o": [
"std::lock_guard",
"std::mutex",
"std::thread"
],
"a": 0
},
{
"q": "How do you make a class non-copyable?",
"w": "= delete.",
"o": [
"Delete the copy constructor and copy assignment",
"Make all members const",
"Declare it final"
],
"a": 0
},
{
"q": "Which language adopted RAII under the name Drop?",
"w": "Ownership-based cleanup.",
"o": [
"Rust",
"Java",
"Python"
],
"a": 0
}
],
"exOut": "reserved 3 PB-12, pool 7\nreleased 3 PB-12, pool 10\nreserved 3 PB-12, pool 7\nfinal pool 7"
},
{
"t": "Copying: the copy constructor and assignment",
"m": 14,
"b": "<p>When an object is copied (<code>T b = a;</code>, passing by value, returning a local), the <strong>copy constructor</strong> runs; when an existing object is overwritten (<code>b = a;</code>), the <strong>copy assignment operator</strong> runs. The compiler generates both, copying each member.</p>\n<p>That's correct for members that manage themselves (strings, vectors, ints) and wrong for raw owning pointers: copying the pointer makes two objects own one buffer (a <strong>shallow copy</strong>), and both destructors free it.</p>\n<pre><code>class Buffer {\npublic:\n    explicit Buffer(std::size_t n) : size_{n}, data_{new int[n]{}} {}\n    ~Buffer() { delete[] data_; }\n    Buffer(const Buffer&amp; other) : size_{other.size_}, data_{new int[other.size_]} {   // deep copy\n        std::copy(other.data_, other.data_ + size_, data_);\n    }\n    Buffer&amp; operator=(const Buffer&amp; other) {           // copy-and-swap\n        Buffer tmp{other};\n        std::swap(size_, tmp.size_);\n        std::swap(data_, tmp.data_);\n        return *this;\n    }\n    ...\n};</code></pre>\n<p>The <strong>rule of three</strong>: if a class needs a custom destructor, it almost certainly needs a custom copy constructor and copy assignment too (or must delete them).</p>",
"ex": "#include <iostream>\n#include <string>\n\nstruct Noisy {\n    std::string name;\n    explicit Noisy(std::string n) : name{std::move(n)} { std::cout << \"construct \" << name << \"\\n\"; }\n    Noisy(const Noisy& o) : name{o.name + \"'\"} { std::cout << \"copy -> \" << name << \"\\n\"; }\n    Noisy& operator=(const Noisy& o) {\n        name = o.name + \"=\";\n        std::cout << \"assign -> \" << name << \"\\n\";\n        return *this;\n    }\n};\n\nvoid by_value(Noisy n) { std::cout << \"in by_value: \" << n.name << \"\\n\"; }\nvoid by_ref(const Noisy& n) { std::cout << \"in by_ref: \" << n.name << \"\\n\"; }\n\nint main() {\n    Noisy a{\"a\"};\n    Noisy b = a;\n    Noisy c{\"c\"};\n    c = a;\n    by_value(a);\n    by_ref(a);\n}",
"task": "<p>Complete the <code>Stock</code> class, which owns a heap array of quantities via a raw pointer, so that copies are deep and independent: write the copy constructor and the copy assignment operator (copy-and-swap). The starter's main copies a stock list, changes the copy, assigns over it, and prints; expected <code>original 5 9 2</code>, <code>copy 50 9 2</code>, <code>assigned 5 9 2</code>.</p>",
"st": "#include <iostream>\n#include <algorithm>\n#include <utility>\n#include <cstddef>\n\nclass Stock {\npublic:\n    explicit Stock(std::size_t n) : n_{n}, q_{new int[n]{}} {}\n    ~Stock() { delete[] q_; }\n    // TODO: copy constructor and copy assignment\n    int& operator[](std::size_t i) { return q_[i]; }\n    int operator[](std::size_t i) const { return q_[i]; }\n    std::size_t size() const { return n_; }\nprivate:\n    std::size_t n_;\n    int* q_;\n};\n\nvoid print(const char* label, const Stock& s) {\n    std::cout << label;\n    for (std::size_t i = 0; i < s.size(); i++) std::cout << \" \" << s[i];\n    std::cout << \"\\n\";\n}\n\nint main() {\n    Stock a{3};\n    a[0] = 5; a[1] = 9; a[2] = 2;\n    Stock b = a;\n    b[0] = 50;\n    print(\"original\", a);\n    print(\"copy\", b);\n    b = a;\n    print(\"assigned\", b);\n}",
"ck": "assert(/Stock\\s*\\(\\s*const\\s+Stock\\s*&\\s*\\w+\\s*\\)\\s*:/.test(code), \"Write the copy constructor Stock(const Stock& other).\");\nassert(/Stock\\s*&\\s*operator=\\s*\\(\\s*const\\s+Stock\\s*&\\s*\\w+\\s*\\)/.test(code), \"Write the copy assignment operator.\");\nassert(/std::swap|swap\\s*\\(/.test(code), \"Use copy-and-swap.\");\nassert(out.trim() === \"original 5 9 2\\ncopy 50 9 2\\nassigned 5 9 2\", \"Check the three lines.\");",
"h": "Stock(const Stock& o) : n_{o.n_}, q_{new int[o.n_]} { std::copy(o.q_, o.q_ + n_, q_); }",
"s": "#include <iostream>\n#include <algorithm>\n#include <utility>\n#include <cstddef>\n\nclass Stock {\npublic:\n    explicit Stock(std::size_t n) : n_{n}, q_{new int[n]{}} {}\n    ~Stock() { delete[] q_; }\n    Stock(const Stock& o) : n_{o.n_}, q_{new int[o.n_]} { std::copy(o.q_, o.q_ + n_, q_); }\n    Stock& operator=(const Stock& o) {\n        Stock tmp{o};\n        std::swap(n_, tmp.n_);\n        std::swap(q_, tmp.q_);\n        return *this;\n    }\n    int& operator[](std::size_t i) { return q_[i]; }\n    int operator[](std::size_t i) const { return q_[i]; }\n    std::size_t size() const { return n_; }\nprivate:\n    std::size_t n_;\n    int* q_;\n};\n\nvoid print(const char* label, const Stock& s) {\n    std::cout << label;\n    for (std::size_t i = 0; i < s.size(); i++) std::cout << \" \" << s[i];\n    std::cout << \"\\n\";\n}\n\nint main() {\n    Stock a{3};\n    a[0] = 5; a[1] = 9; a[2] = 2;\n    Stock b = a;\n    b[0] = 50;\n    print(\"original\", a);\n    print(\"copy\", b);\n    b = a;\n    print(\"assigned\", b);\n}",
"deeper": "<p>Copy-and-swap makes assignment safe in two ways: self-assignment (<code>b = b</code>) works, and if the copy throws (out of memory), <code>*this</code> is untouched (the strong exception guarantee). The old buffer is freed when <code>tmp</code>, now holding it, is destroyed.</p>\n<p>Without the custom copy constructor, <code>Stock b = a;</code> would copy the pointer: changing <code>b[0]</code> would change <code>a</code>, and the program would crash or corrupt memory when both destructors delete the same array.</p>\n<p>The next lesson's \"rule of zero\" avoids all of this by storing a <code>std::vector&lt;int&gt;</code> instead of a raw pointer: the generated copies are then correct automatically.</p>",
"terms": [
[
"copy constructor",
"T(const T&), creating a new object as a copy."
],
[
"copy assignment",
"T& operator=(const T&), overwriting an existing object."
],
[
"shallow copy",
"Copying a pointer but not what it points to."
],
[
"deep copy",
"Copying the pointed-to data too."
],
[
"rule of three",
"Custom destructor implies custom (or deleted) copy operations."
]
],
"mistakes": [
"Raw owning pointers with compiler-generated copies.",
"Assignment that frees before copying (breaks self-assignment).",
"Forgetting to return *this."
],
"recap": [
"Copies run the copy constructor; overwrites run copy assignment.",
"Generated copies are member-wise.",
"Owning raw pointers need deep copies.",
"Copy-and-swap for safe assignment."
],
"qs": [
{
"q": "Which runs for Noisy b = a;?",
"w": "b is being created.",
"o": [
"The copy constructor",
"The copy assignment operator",
"The destructor"
],
"a": 0
},
{
"q": "Which runs for b = a; when b already exists?",
"w": "Overwriting.",
"o": [
"The copy assignment operator",
"The copy constructor"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Each copy adds 1.",
"p": 1,
"c": "#include <iostream>\nstruct C { int v; C(int x) : v{x} {} C(const C& o) : v{o.v + 1} {} };\nint main() {\n    C a{1};\n    C b = a;\n    C c = b;\n    std::cout << c.v << \"\\n\";\n}",
"a": "3"
},
{
"q": "What's the name for a copy that duplicates a pointer but not its data?",
"w": "Two owners, one buffer.",
"a": "shallow copy"
},
{
"q": "What does the rule of three say?",
"w": "Destructor, copy constructor, copy assignment.",
"o": [
"A class needing a custom destructor usually needs custom copy operations too",
"Every class needs three constructors",
"Use at most three members"
],
"a": 0
},
{
"q": "Why is copy-and-swap safe for self-assignment?",
"w": "Copy, swap, then let the temporary clean up.",
"o": [
"The copy is made before anything is released",
"It checks this == &other first",
"Self-assignment is impossible"
],
"a": 0
}
],
"exOut": "construct a\ncopy -> a'\nconstruct c\nassign -> a=\ncopy -> a'\nin by_value: a'\nin by_ref: a"
},
{
"t": "Move semantics and the rule of zero",
"m": 14,
"b": "<p>Copying a large vector or string is expensive. When the source is about to disappear (a temporary, or a local being returned), its resources can be <strong>moved</strong> instead: the new object steals the pointer and leaves the old one empty.</p>\n<ul><li>An <strong>rvalue reference</strong> <code>T&amp;&amp;</code> binds to temporaries. The <strong>move constructor</strong> <code>T(T&amp;&amp; other) noexcept</code> and <strong>move assignment</strong> take the source's resources.</li><li><code>std::move(x)</code> doesn't move anything: it casts x to an rvalue so a move can happen. After moving, x is in a \"valid but unspecified\" state (usually empty); only assign to it or destroy it.</li><li>Returning a local (<code>return v;</code>) moves automatically (or elides). Don't write <code>return std::move(v);</code>.</li><li>Mark move operations <code>noexcept</code>, or containers like vector will copy instead of move when they grow.</li></ul>\n<p><strong>Rule of zero</strong>: design classes so their members manage resources (vector, string, unique_ptr), and write none of the five special functions. <strong>Rule of five</strong>: if you must manage a resource by hand, define or delete all five (destructor, copy constructor, copy assignment, move constructor, move assignment).</p>",
"ex": "#include <iostream>\n#include <string>\n#include <vector>\n#include <utility>\n\nstruct Tracked {\n    std::vector<int> data;\n    explicit Tracked(std::size_t n) : data(n, 1) {}\n    Tracked(const Tracked& o) : data{o.data} { std::cout << \"copied \" << data.size() << \" ints\\n\"; }\n    Tracked(Tracked&& o) noexcept : data{std::move(o.data)} { std::cout << \"moved \" << data.size() << \" ints\\n\"; }\n};\n\nTracked build() {\n    Tracked t{1000};\n    return t;                       // moved or elided, never copied\n}\n\nint main() {\n    Tracked a{500};\n    Tracked b = a;                  // copy: a is still needed\n    Tracked c = std::move(a);       // move: a gives up its data\n    std::cout << \"a now has \" << a.data.size() << \" ints\\n\";\n    Tracked d = build();\n    std::vector<std::string> names;\n    std::string s = \"a long customer name that won't fit in the small-string buffer\";\n    names.push_back(std::move(s));\n    std::cout << \"moved string, source now empty: \" << s.empty() << \", vector holds \" << names[0].size() << \" chars\\n\";\n    (void) b; (void) c; (void) d;\n}",
"task": "<p>Rewrite the <code>Stock</code> class from the copying lesson following the <strong>rule of zero</strong>: store a <code>std::vector&lt;int&gt;</code> instead of a raw pointer and delete all the special functions you wrote. Then demonstrate moving: <code>Stock c = std::move(b);</code> and print <code>b size 0, c size 3</code> after the starter's other output.</p>",
"st": "#include <iostream>\n#include <vector>\n#include <utility>\n#include <cstddef>\n\n// Stock with std::vector<int> and no special member functions\n\nvoid print(const char* label, const Stock& s) {\n    std::cout << label;\n    for (std::size_t i = 0; i < s.size(); i++) std::cout << \" \" << s[i];\n    std::cout << \"\\n\";\n}\n\nint main() {\n    Stock a{3};\n    a[0] = 5; a[1] = 9; a[2] = 2;\n    Stock b = a;\n    b[0] = 50;\n    print(\"original\", a);\n    print(\"copy\", b);\n    Stock c = std::move(b);\n    std::cout << \"b size \" << b.size() << \", c size \" << c.size() << \"\\n\";\n}",
"ck": "assert(/std::vector\\s*<\\s*int\\s*>\\s+\\w+/.test(code), \"Store a std::vector<int>.\");\nassert(!/~Stock|Stock\\s*\\(\\s*const\\s+Stock|Stock\\s*\\(\\s*Stock\\s*&&|operator=/.test(code), \"Write no destructor, copy or move operations (rule of zero).\");\nassert(!/new\\s|delete\\s*\\[/.test(code), \"No new or delete.\");\nassert(out.trim() === \"original 5 9 2\\ncopy 50 9 2\\nb size 0, c size 3\", \"Check the three lines.\");",
"h": "class Stock { public: explicit Stock(std::size_t n) : q_(n) {} int& operator[](std::size_t i) { return q_[i]; } ... private: std::vector<int> q_; };",
"s": "#include <iostream>\n#include <vector>\n#include <utility>\n#include <cstddef>\n\nclass Stock {\npublic:\n    explicit Stock(std::size_t n) : q_(n) {}\n    int& operator[](std::size_t i) { return q_[i]; }\n    int operator[](std::size_t i) const { return q_[i]; }\n    std::size_t size() const { return q_.size(); }\nprivate:\n    std::vector<int> q_;\n};\n\nvoid print(const char* label, const Stock& s) {\n    std::cout << label;\n    for (std::size_t i = 0; i < s.size(); i++) std::cout << \" \" << s[i];\n    std::cout << \"\\n\";\n}\n\nint main() {\n    Stock a{3};\n    a[0] = 5; a[1] = 9; a[2] = 2;\n    Stock b = a;\n    b[0] = 50;\n    print(\"original\", a);\n    print(\"copy\", b);\n    Stock c = std::move(b);\n    std::cout << \"b size \" << b.size() << \", c size \" << c.size() << \"\\n\";\n}",
"deeper": "<p>Reading <code>b.size()</code> after the move works because a moved-from std::vector is guaranteed to be valid; in practice it's empty. For your own types, document what a moved-from object looks like.</p>\n<p>Moves made C++11 code dramatically faster without changes: returning big vectors and storing strings in containers stopped copying. Before C++11, programmers contorted APIs with output parameters to avoid copies.</p>\n<p>Value categories in full (lvalue, xvalue, prvalue, glvalue, rvalue) are a deep topic; the practical rule is \"named things are lvalues; temporaries and std::move(x) are rvalues\".</p>",
"terms": [
[
"move semantics",
"Transferring resources from an object that's about to expire."
],
[
"rvalue reference",
"T&&, binding to temporaries and moved-from values."
],
[
"std",
"move :: Casts to an rvalue so a move can happen."
],
[
"rule of zero",
"Let members manage resources; write no special functions."
],
[
"rule of five",
"Define or delete all five special functions together."
]
],
"mistakes": [
"Using an object's value after moving from it.",
"return std::move(local); (blocks elision).",
"Move constructors without noexcept."
],
"recap": [
"Moves steal resources; copies duplicate them.",
"std::move enables a move; it doesn't perform one.",
"Return locals by value.",
"Prefer the rule of zero."
],
"qs": [
{
"q": "What does std::move(x) actually do?",
"w": "The move happens in the constructor or assignment.",
"o": [
"Casts x to an rvalue so it can be moved from",
"Copies x",
"Deletes x"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The moved-from string is empty in practice.",
"p": 1,
"c": "#include <iostream>\n#include <string>\n#include <utility>\nint main() {\n    std::string a = \"inventory\";\n    std::string b = std::move(a);\n    std::cout << b.size() << \" \" << a.empty() << \"\\n\";\n}",
"a": "9 1"
},
{
"q": "Why mark move constructors noexcept?",
"w": "Otherwise vector copies to keep its guarantee.",
"o": [
"So containers like vector use them when reallocating",
"To make them faster to compile",
"It's required syntax"
],
"a": 0
},
{
"q": "Which rule says to write none of the special member functions?",
"w": "Members manage themselves.",
"a": [
"rule of zero",
"the rule of zero"
]
},
{
"q": "How should you return a local vector from a function?",
"w": "Automatic move or elision.",
"o": [
"return v;",
"return std::move(v);",
"return &v;"
],
"a": 0
},
{
"q": "What may you safely do with a moved-from std::string?",
"w": "Valid but unspecified.",
"o": [
"Assign a new value or destroy it",
"Read its old contents",
"Nothing at all"
],
"a": 0
}
],
"exOut": "copied 500 ints\nmoved 500 ints\na now has 0 ints\nmoved string, source now empty: 1, vector holds 62 chars"
},
{
"t": "new, delete and why to avoid them",
"m": 10,
"b": "<p><code>new T(args)</code> allocates an object on the heap and returns a raw pointer; <code>delete p</code> destroys it and frees the memory. Arrays use <code>new T[n]</code> and <code>delete[] p</code>.</p>\n<p>Raw <code>new</code>/<code>delete</code> bring back every C memory bug: leaks when a path forgets <code>delete</code>, double deletes, use after delete, mismatched <code>delete</code>/<code>delete[]</code>, and leaks when an exception skips the cleanup.</p>\n<p>Modern C++ guidelines (C++ Core Guidelines R.11): <strong>avoid calling new and delete explicitly</strong>. Instead:</p>\n<ul><li>Use local objects and containers (<code>std::vector</code>, <code>std::string</code>) for most data.</li><li>Use <code>std::make_unique&lt;T&gt;(args)</code> when you need a single heap object with one owner.</li><li>Use <code>std::make_shared&lt;T&gt;(args)</code> for genuinely shared ownership.</li></ul>\n<p>Raw pointers (<code>T*</code>) and references remain fine for <em>non-owning</em> access: \"I can use this, someone else owns it.\"</p>",
"ex": "#include <iostream>\n#include <memory>\n#include <string>\n#include <stdexcept>\n\nstruct Order {\n    int id;\n    explicit Order(int i) : id{i} { std::cout << \"order \" << id << \" created\\n\"; }\n    ~Order() { std::cout << \"order \" << id << \" destroyed\\n\"; }\n};\n\nvoid risky_raw(bool fail) {\n    Order* o = new Order{1};\n    if (fail) throw std::runtime_error{\"payment failed\"};   // leaks: delete never runs\n    delete o;\n}\n\nvoid safe_smart(bool fail) {\n    auto o = std::make_unique<Order>(2);\n    if (fail) throw std::runtime_error{\"payment failed\"};   // destructor still runs\n}\n\nint main() {\n    try { risky_raw(true); } catch (const std::exception& e) { std::cout << \"caught: \" << e.what() << \"\\n\"; }\n    try { safe_smart(true); } catch (const std::exception& e) { std::cout << \"caught: \" << e.what() << \"\\n\"; }\n    std::cout << \"order 1 was leaked; order 2 was cleaned up\\n\";\n}",
"task": "<p>The starter manages a heap array of prices with <code>new[]</code>/<code>delete[]</code> and leaks it on the early return. Rewrite <code>average_price</code> with no <code>new</code> or <code>delete</code> (use a <code>std::vector&lt;int&gt;</code>), keeping the same behaviour: return -1 if any price is negative. Print <code>average 432</code> and <code>average -1</code>.</p>",
"st": "#include <iostream>\n#include <vector>\n\nint average_price(const int* src, int n) {\n    int* prices = new int[n];\n    for (int i = 0; i < n; i++) prices[i] = src[i];\n    int total = 0;\n    for (int i = 0; i < n; i++) {\n        if (prices[i] < 0) return -1;\n        total += prices[i];\n    }\n    delete[] prices;\n    return total / n;\n}\n\nint main() {\n    int a[] = {449, 389, 459};\n    int b[] = {449, -1, 459};\n    std::cout << \"average \" << average_price(a, 3) << \"\\n\";\n    std::cout << \"average \" << average_price(b, 3) << \"\\n\";\n}",
"ck": "assert(!/\\bnew\\b/.test(code) && !/\\bdelete\\b/.test(code), \"Remove new and delete.\");\nassert(/std::vector\\s*<\\s*int\\s*>/.test(code), \"Use a std::vector<int>.\");\nassert(out.trim() === \"average 432\\naverage -1\", \"Print average 432 then average -1.\");",
"h": "std::vector<int> prices(src, src + n);",
"s": "#include <iostream>\n#include <vector>\n\nint average_price(const int* src, int n) {\n    std::vector<int> prices(src, src + n);\n    int total = 0;\n    for (int p : prices) {\n        if (p < 0) return -1;\n        total += p;\n    }\n    return total / n;\n}\n\nint main() {\n    int a[] = {449, 389, 459};\n    int b[] = {449, -1, 459};\n    std::cout << \"average \" << average_price(a, 3) << \"\\n\";\n    std::cout << \"average \" << average_price(b, 3) << \"\\n\";\n}",
"deeper": "<p>Copying into a vector here is only to show the pattern; reading directly from <code>std::span&lt;const int&gt;</code> would avoid the copy altogether.</p>\n<p>Leaks often hide in error paths that tests never exercise. AddressSanitizer's LeakSanitizer (on Linux) or Xcode's Leaks instrument (on macOS) catch them; with RAII they mostly can't happen.</p>\n<p><code>new</code> still has rare legitimate uses inside low-level library code (custom containers, allocators, placement new), always wrapped in an RAII type.</p>",
"terms": [
[
"new / delete",
"Allocate and free a heap object explicitly."
],
[
"memory leak",
"Heap memory never freed."
],
[
"owning pointer",
"A pointer responsible for freeing what it points to."
],
[
"non-owning pointer",
"A pointer used for access only."
]
],
"mistakes": [
"delete instead of delete[] for arrays.",
"Early returns or exceptions skipping delete.",
"Raw owning pointers in modern code."
],
"recap": [
"Avoid explicit new/delete.",
"Containers for collections, make_unique for single objects.",
"Raw pointers only for non-owning access.",
"Exceptions + raw new = leaks."
],
"qs": [
{
"q": "Which form frees an array allocated with new int[10]?",
"w": "Mismatches are undefined behaviour.",
"o": [
"delete[] p",
"delete p",
"free(p)"
],
"a": 0
},
{
"q": "What do the C++ Core Guidelines say about explicit new and delete?",
"w": "R.11.",
"o": [
"Avoid them; use containers and smart pointers",
"Use them for every object",
"Prefer them over make_unique"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Freed at the end of the block.",
"p": 1,
"c": "#include <iostream>\n#include <memory>\nstruct T { ~T() { std::cout << \"bye \"; } };\nint main() {\n    {\n        auto p = std::make_unique<T>();\n        std::cout << \"in \";\n    }\n    std::cout << \"out\\n\";\n}",
"a": "in bye out"
},
{
"q": "When are raw pointers still appropriate in modern C++?",
"w": "Observers.",
"o": [
"For non-owning access to objects owned elsewhere",
"For every heap allocation",
"Never"
],
"a": 0
},
{
"q": "What happens to memory from new if an exception is thrown before delete?",
"w": "Unless an RAII type owns it.",
"o": [
"It leaks",
"It's freed automatically",
"The program can't throw"
],
"a": 0
},
{
"q": "Which function creates a heap object owned by a unique_ptr?",
"w": "C++14.",
"a": [
"std::make_unique",
"make_unique"
]
}
],
"exOut": "order 1 created\ncaught: payment failed\norder 2 created\norder 2 destroyed\ncaught: payment failed\norder 1 was leaked; order 2 was cleaned up"
},
{
"t": "std::unique_ptr",
"m": 14,
"b": "<p><code>std::unique_ptr&lt;T&gt;</code> (header <code>&lt;memory&gt;</code>) is a smart pointer that <strong>exclusively owns</strong> a heap object and deletes it when the unique_ptr is destroyed. It's as cheap as a raw pointer.</p>\n<pre><code>auto order = std::make_unique&lt;Order&gt;(1007, \"Ana\");    // create\norder-&gt;add_item(\"PB-12\");                               // use like a pointer\nstd::unique_ptr&lt;Order&gt; other = std::move(order);        // transfer ownership (copying is a compile error)\nif (!order) { /* order is now empty (nullptr) */ }\nOrder* raw = other.get();                               // non-owning access\nother.reset();                                          // delete now</code></pre>\n<ul><li>unique_ptr can't be copied, only moved: exactly one owner at a time.</li><li>Use it for objects that must live on the heap: polymorphic objects (Level 4), large objects, objects whose lifetime is decided at run time, pimpl.</li><li><code>std::vector&lt;std::unique_ptr&lt;T&gt;&gt;</code> owns a collection of heap objects.</li><li>Functions that take ownership accept <code>std::unique_ptr&lt;T&gt;</code> by value; functions that only use the object take <code>T&amp;</code> or <code>T*</code>.</li></ul>",
"ex": "#include <iostream>\n#include <memory>\n#include <vector>\n#include <string>\n#include <utility>\n\nclass Ticket {\npublic:\n    Ticket(int id, std::string issue) : id_{id}, issue_{std::move(issue)} {}\n    ~Ticket() { std::cout << \"closed ticket \" << id_ << \"\\n\"; }\n    std::string describe() const { return \"#\" + std::to_string(id_) + \" \" + issue_; }\nprivate:\n    int id_;\n    std::string issue_;\n};\n\nvoid archive(std::unique_ptr<Ticket> t) {\n    std::cout << \"archiving \" << t->describe() << \"\\n\";\n}\n\nvoid inspect(const Ticket& t) { std::cout << \"inspecting \" << t.describe() << \"\\n\"; }\n\nint main() {\n    std::vector<std::unique_ptr<Ticket>> queue;\n    queue.push_back(std::make_unique<Ticket>(1, \"register frozen\"));\n    queue.push_back(std::make_unique<Ticket>(2, \"printer jam\"));\n    queue.push_back(std::make_unique<Ticket>(3, \"scale off by 2g\"));\n    inspect(*queue[1]);\n    archive(std::move(queue[0]));\n    std::cout << \"slot 0 now \" << (queue[0] ? \"full\" : \"empty\") << \"\\n\";\n    queue.erase(queue.begin());\n    std::cout << queue.size() << \" tickets left\\n\";\n}",
"task": "<p>Build a <code>Register</code> that owns its current <code>Sale</code> through a <code>std::unique_ptr&lt;Sale&gt;</code>. <code>Sale</code> has an id and total and prints <code>sale N voided</code> from its destructor if it was never completed. <code>Register::open(int id)</code> starts a new sale (replacing, and therefore voiding, any open one), <code>add(int cents)</code>, and <code>std::unique_ptr&lt;Sale&gt; close()</code> marks it completed and transfers ownership to the caller. Run the starter: expected <code>sale 1 voided</code>, <code>closed sale 2 total 1347</code>, <code>register empty: true</code>, <code>sale 3 voided</code>.</p>",
"st": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    Register reg;\n    reg.open(1);\n    reg.add(500);\n    reg.open(2);\n    reg.add(898);\n    reg.add(449);\n    auto done = reg.close();\n    std::cout << \"closed sale \" << done->id() << \" total \" << done->total() << \"\\n\";\n    std::cout << std::boolalpha << \"register empty: \" << reg.empty() << \"\\n\";\n    reg.open(3);\n}",
"ck": "assert(/std::unique_ptr\\s*<\\s*Sale\\s*>/.test(code) && /make_unique\\s*<\\s*Sale\\s*>/.test(code), \"Own the Sale with std::unique_ptr and create it with make_unique.\");\nassert(/std::unique_ptr\\s*<\\s*Sale\\s*>\\s+close\\s*\\(\\s*\\)/.test(code) && /std::move\\s*\\(/.test(code), \"close() should return the unique_ptr, moving it out.\");\nassert(/~Sale\\s*\\(\\s*\\)/.test(code), \"Sale needs a destructor.\");\nassert(out.trim() === \"sale 1 voided\\nclosed sale 2 total 1347\\nregister empty: true\\nsale 3 voided\", \"Check the four lines.\");",
"h": "std::unique_ptr<Sale> close() { if (current_) current_->complete(); return std::move(current_); }",
"s": "#include <iostream>\n#include <memory>\n#include <utility>\n\nclass Sale {\npublic:\n    explicit Sale(int id) : id_{id} {}\n    ~Sale() {\n        if (!completed_) std::cout << \"sale \" << id_ << \" voided\\n\";\n    }\n    void add(int cents) { total_ += cents; }\n    void complete() { completed_ = true; }\n    int id() const { return id_; }\n    int total() const { return total_; }\nprivate:\n    int id_;\n    int total_{0};\n    bool completed_{false};\n};\n\nclass Register {\npublic:\n    void open(int id) { current_ = std::make_unique<Sale>(id); }\n    void add(int cents) {\n        if (current_) current_->add(cents);\n    }\n    std::unique_ptr<Sale> close() {\n        if (current_) current_->complete();\n        return std::move(current_);\n    }\n    bool empty() const { return current_ == nullptr; }\nprivate:\n    std::unique_ptr<Sale> current_;\n};\n\nint main() {\n    Register reg;\n    reg.open(1);\n    reg.add(500);\n    reg.open(2);\n    reg.add(898);\n    reg.add(449);\n    auto done = reg.close();\n    std::cout << \"closed sale \" << done->id() << \" total \" << done->total() << \"\\n\";\n    std::cout << std::boolalpha << \"register empty: \" << reg.empty() << \"\\n\";\n    reg.open(3);\n}",
"deeper": "<p>Assigning a new unique_ptr to <code>current_</code> destroys the old Sale first, which is why opening sale 2 voids sale 1 automatically. At the end of main, <code>done</code> (declared last) is destroyed first, silently because it was completed; then <code>reg</code> is destroyed, voiding sale 3. Destruction order is part of the observable behaviour.</p>\n<p>Returning <code>std::move(current_)</code> is correct here (unlike returning a local) because <code>current_</code> is a member; it leaves the member empty, which is exactly \"the register is empty\".</p>\n<p>Herb Sutter's guidance on smart pointer parameters: by value <code>unique_ptr&lt;T&gt;</code> to take ownership, <code>unique_ptr&lt;T&gt;&amp;</code> only to reseat it, and plain <code>T&amp;</code>/<code>T*</code> just to use the object.</p>",
"terms": [
[
"std",
"unique_ptr :: A smart pointer with exclusive ownership."
],
[
"ownership transfer",
"Moving a unique_ptr to a new owner."
],
[
"get()",
"Returns a non-owning raw pointer."
],
[
"reset()",
"Deletes the owned object now (or replaces it)."
]
],
"mistakes": [
"Trying to copy a unique_ptr.",
"Using a unique_ptr after moving from it.",
"Keeping get() pointers longer than the owner lives."
],
"recap": [
"make_unique creates; destructor deletes.",
"Move to transfer, never copy.",
"T& or T* for non-owning use.",
"vector<unique_ptr<T>> for owned collections."
],
"qs": [
{
"q": "Can a std::unique_ptr be copied?",
"w": "Exclusive ownership.",
"o": [
"No, only moved",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "a is empty after the move.",
"p": 1,
"c": "#include <iostream>\n#include <memory>\n#include <utility>\nint main() {\n    auto a = std::make_unique<int>(7);\n    auto b = std::move(a);\n    std::cout << (a ? 1 : 0) << *b << \"\\n\";\n}",
"a": "07"
},
{
"q": "How should a function that only uses an object (not own it) take it?",
"w": "Non-owning parameters.",
"o": [
"As T& or T*",
"As std::unique_ptr<T> by value",
"As std::unique_ptr<T>&&"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Reassigning deletes the old object; the new one dies at the end of main.",
"p": 1,
"c": "#include <iostream>\n#include <memory>\nstruct S { int n; explicit S(int x) : n{x} {} ~S() { std::cout << \"d\" << n; } };\nint main() {\n    auto p = std::make_unique<S>(1);\n    p = std::make_unique<S>(2);\n    std::cout << \"|\";\n}",
"a": "d1|d2"
},
{
"q": "Which member returns a non-owning raw pointer?",
"w": "Use carefully.",
"a": [
"get",
"get()"
]
},
{
"q": "Is unique_ptr more expensive than a raw pointer?",
"w": "Zero overhead.",
"o": [
"No, it's the same size and cost in typical use",
"Yes, it reference-counts",
"Yes, it allocates twice"
],
"a": 0
}
],
"exOut": "inspecting #2 printer jam\narchiving #1 register frozen\nclosed ticket 1\nslot 0 now empty\n2 tickets left\nclosed ticket 2\nclosed ticket 3"
},
{
"t": "std::shared_ptr and std::weak_ptr",
"m": 12,
"b": "<p><code>std::shared_ptr&lt;T&gt;</code> allows several owners: it keeps a <strong>reference count</strong>, and the object is deleted when the last shared_ptr to it goes away.</p>\n<pre><code>auto menu = std::make_shared&lt;Menu&gt;();     // count 1\nauto copy = menu;                          // count 2 (copying shares ownership)\nmenu.use_count()                           // 2\nstd::weak_ptr&lt;Menu&gt; observer = menu;       // doesn't count\nif (auto m = observer.lock()) { ... }      // a shared_ptr if the object still exists</code></pre>\n<ul><li>Use shared_ptr only when ownership is genuinely shared and no single owner is clear (caches, graphs of objects, data used by several threads). Most code should prefer unique_ptr or plain values.</li><li>It costs more: an extra control block and atomic count updates on every copy.</li><li><strong>Cycles leak</strong>: if A holds a shared_ptr to B and B to A, neither count reaches zero. Break cycles with <code>std::weak_ptr</code> for the back-reference (child → parent, observer → subject).</li></ul>",
"ex": "#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n\nstruct Menu {\n    std::string name;\n    explicit Menu(std::string n) : name{std::move(n)} {}\n    ~Menu() { std::cout << \"menu \" << name << \" freed\\n\"; }\n};\n\nstruct Store {\n    std::string city;\n    std::shared_ptr<Menu> menu;\n};\n\nint main() {\n    std::weak_ptr<Menu> watcher;\n    {\n        auto summer = std::make_shared<Menu>(\"summer\");\n        watcher = summer;\n        std::vector<Store> stores{{\"Austin\", summer}, {\"Denver\", summer}};\n        std::cout << \"owners: \" << summer.use_count() << \"\\n\";\n        summer.reset();\n        std::cout << \"after reset, still alive? \" << !watcher.expired() << \"\\n\";\n        if (auto m = watcher.lock()) std::cout << \"Denver serves the \" << m->name << \" menu\\n\";\n    }\n    std::cout << \"after stores closed, alive? \" << !watcher.expired() << \"\\n\";\n}",
"task": "<p>Model a store's departments that each know their parent store. <code>Store</code> holds a <code>std::vector&lt;std::shared_ptr&lt;Department&gt;&gt;</code>; each <code>Department</code> holds a <code>std::weak_ptr&lt;Store&gt;</code> back to its store (to avoid a cycle) and a <code>std::string path() const</code> that locks it and returns <code>Austin/Produce</code>, or <code>(closed)/Produce</code> if the store is gone. Both print a message from their destructors. The starter keeps one department alive after the store closes; the output must be exactly: <code>Austin/Produce</code>, <code>Austin/Dairy</code>, <code>store Austin closed</code>, <code>dept Dairy closed</code>, <code>(closed)/Produce</code>, <code>dept Produce closed</code>.</p>",
"st": "#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n\nint main() {\n    std::shared_ptr<Department> kept;\n    {\n        auto store = std::make_shared<Store>(\"Austin\");\n        add_department(store, \"Produce\");\n        add_department(store, \"Dairy\");\n        for (const auto& d : store->departments) std::cout << d->path() << \"\\n\";\n        kept = store->departments[0];\n    }\n    std::cout << kept->path() << \"\\n\";\n}",
"ck": "assert(/std::weak_ptr\\s*<\\s*Store\\s*>/.test(code), \"Departments refer back to the store with std::weak_ptr<Store>.\");\nassert(/std::vector\\s*<\\s*std::shared_ptr\\s*<\\s*Department\\s*>\\s*>/.test(code), \"The store owns departments through shared_ptr.\");\nassert(/\\.lock\\s*\\(\\s*\\)/.test(code), \"Use lock() to reach the store.\");\nassert(out.trim() === \"Austin/Produce\\nAustin/Dairy\\nstore Austin closed\\ndept Dairy closed\\n(closed)/Produce\\ndept Produce closed\", \"Check the six lines.\");",
"h": "void add_department(const std::shared_ptr<Store>& s, std::string name) { s->departments.push_back(std::make_shared<Department>(std::move(name), s)); }",
"s": "#include <iostream>\n#include <memory>\n#include <string>\n#include <vector>\n#include <utility>\n\nstruct Department;\n\nstruct Store {\n    std::string city;\n    std::vector<std::shared_ptr<Department>> departments;\n    explicit Store(std::string c) : city{std::move(c)} {}\n    ~Store() { std::cout << \"store \" << city << \" closed\\n\"; }\n};\n\nstruct Department {\n    std::string name;\n    std::weak_ptr<Store> store;\n    Department(std::string n, std::weak_ptr<Store> s) : name{std::move(n)}, store{std::move(s)} {}\n    ~Department() { std::cout << \"dept \" << name << \" closed\\n\"; }\n    std::string path() const {\n        if (auto s = store.lock()) return s->city + \"/\" + name;\n        return \"(closed)/\" + name;\n    }\n};\n\nvoid add_department(const std::shared_ptr<Store>& s, std::string name) {\n    s->departments.push_back(std::make_shared<Department>(std::move(name), s));\n}\n\nint main() {\n    std::shared_ptr<Department> kept;\n    {\n        auto store = std::make_shared<Store>(\"Austin\");\n        add_department(store, \"Produce\");\n        add_department(store, \"Dairy\");\n        for (const auto& d : store->departments) std::cout << d->path() << \"\\n\";\n        kept = store->departments[0];\n    }\n    std::cout << kept->path() << \"\\n\";\n}",
"deeper": "<p>When the store's count drops to zero its destructor runs first, then its members (the vector) are destroyed, releasing Dairy (whose count reaches zero) and decrementing Produce (still held by <code>kept</code>).</p>\n<p>If departments held a <code>shared_ptr&lt;Store&gt;</code> instead, the store and departments would keep each other alive forever: a leak that no tool would call a \"use after free\", just memory that never comes back.</p>\n<p><code>make_shared</code> allocates the object and its control block together in one allocation, which is faster and more cache-friendly than <code>std::shared_ptr&lt;T&gt;(new T)</code>.</p>",
"terms": [
[
"std",
"shared_ptr :: A smart pointer with shared, reference-counted ownership."
],
[
"reference count",
"The number of owners; the object dies at zero."
],
[
"std",
"weak_ptr :: A non-owning observer of a shared object."
],
[
"lock()",
"Turns a weak_ptr into a shared_ptr if the object still exists."
],
[
"reference cycle",
"Objects owning each other so counts never reach zero."
]
],
"mistakes": [
"shared_ptr by default where unique_ptr would do.",
"Cycles of shared_ptrs.",
"Using a weak_ptr without locking it."
],
"recap": [
"shared_ptr: many owners, counted.",
"weak_ptr: observe without owning; lock() to use.",
"Break cycles with weak_ptr back-references.",
"Prefer unique_ptr and values."
],
"qs": [
{
"q": "What's printed?",
"w": "c's scope ends.",
"p": 1,
"c": "#include <iostream>\n#include <memory>\nint main() {\n    auto a = std::make_shared<int>(5);\n    auto b = a;\n    {\n        auto c = b;\n        std::cout << a.use_count();\n    }\n    std::cout << a.use_count() << \"\\n\";\n}",
"a": "32"
},
{
"q": "When is a shared_ptr's object deleted?",
"w": "Count reaches zero.",
"o": [
"When the last shared_ptr owning it is destroyed or reset",
"When the first owner is destroyed",
"At program exit"
],
"a": 0
},
{
"q": "Does a weak_ptr keep its object alive?",
"w": "It only observes.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Expired after s is gone.",
"p": 1,
"c": "#include <iostream>\n#include <memory>\nint main() {\n    std::weak_ptr<int> w;\n    {\n        auto s = std::make_shared<int>(9);\n        w = s;\n        std::cout << w.expired();\n    }\n    std::cout << w.expired() << \"\\n\";\n}",
"a": "01"
},
{
"q": "How do you break a shared_ptr reference cycle?",
"w": "Back-references don't own.",
"o": [
"Make one direction a weak_ptr",
"Use more shared_ptrs",
"Call delete"
],
"a": 0
},
{
"q": "Which function turns a weak_ptr into a usable shared_ptr?",
"w": "Empty if the object is gone.",
"a": [
"lock",
"lock()"
]
}
],
"exOut": "owners: 3\nafter reset, still alive? 1\nDenver serves the summer menu\nmenu summer freed\nafter stores closed, alive? 0"
},
{
"t": "Level project: a print-job spooler",
"m": 40,
"project": true,
"b": "<p>A store's receipt and label printers share a spooler. Build it with the ownership tools from this level. Requirements:</p>\n<ul><li><code>class PrintJob</code>: id, document name and page count; its destructor prints <code>job N discarded</code> unless it was printed. Non-copyable (unique ownership).</li><li><code>class Printer</code>: a name and pages-per-minute; owned by the spooler through <code>std::shared_ptr</code> because stations also hold handles to their printers.</li><li><code>class Spooler</code>: a <code>std::deque&lt;std::unique_ptr&lt;PrintJob&gt;&gt;</code> queue (header <code>&lt;deque&gt;</code>), <code>int submit(std::string doc, int pages)</code> returning the job id, <code>bool cancel(int id)</code>, and <code>void run(Printer&amp; p, int minutes)</code> that prints jobs in order while they fit in the time (pages / ppm, rounded up), printing <code>PRINTER printed #N DOC (P pages)</code>.</li><li><code>class Station</code>: holds a <code>std::weak_ptr&lt;Printer&gt;</code> and reports <code>STATION -&gt; PRINTER</code> or <code>STATION -&gt; offline</code>.</li><li>No raw new/delete.</li></ul>\n<p>The demo must print:</p>\n<pre><code>front -> receipts\ncancel 2: true\nreceipts printed #1 receipt-1007 (1 pages)\nreceipts printed #3 inventory-report (12 pages)\njob 2 discarded\n2 job(s) waiting\nfront -> offline\njob 4 discarded\njob 5 discarded</code></pre>",
"ex": "#include <iostream>\n#include <deque>\n#include <memory>\n\nint main() {\n    std::deque<std::unique_ptr<int>> q;\n    q.push_back(std::make_unique<int>(1));\n    q.push_back(std::make_unique<int>(2));\n    auto front = std::move(q.front());\n    q.pop_front();\n    std::cout << *front << \" then \" << q.size() << \" left\\n\";\n}",
"task": "<p>Build the spooler so the demo prints the expected output. The receipts printer runs at 6 pages per minute and gets 3 minutes.</p>",
"st": "#include <iostream>\n#include <deque>\n#include <memory>\n#include <string>\n#include <utility>\n\n// PrintJob, Printer, Spooler, Station\n\nint main() {\n    auto receipts = std::make_shared<Printer>(\"receipts\", 6);\n    Station front{\"front\", receipts};\n    std::cout << front.status() << \"\\n\";\n    Spooler spool;\n    spool.submit(\"receipt-1007\", 1);\n    spool.submit(\"label-PB-12\", 4);\n    spool.submit(\"inventory-report\", 12);\n    spool.submit(\"price-tags\", 30);\n    spool.submit(\"receipt-1008\", 1);\n    std::cout << std::boolalpha << \"cancel 2: \" << spool.cancel(2) << \"\\n\";\n    spool.run(*receipts, 3);\n    std::cout << spool.waiting() << \" job(s) waiting\\n\";\n    receipts.reset();\n    std::cout << front.status() << \"\\n\";\n}",
"ck": "assert(/std::deque\\s*<\\s*std::unique_ptr\\s*<\\s*PrintJob\\s*>\\s*>/.test(code), \"Queue jobs in a std::deque<std::unique_ptr<PrintJob>>.\");\nassert(/std::weak_ptr\\s*<\\s*Printer\\s*>/.test(code), \"Stations hold a std::weak_ptr<Printer>.\");\nassert(/PrintJob\\s*\\(\\s*const\\s+PrintJob\\s*&\\s*\\)\\s*=\\s*delete/.test(code), \"Make PrintJob non-copyable.\");\nassert(!/\\bnew\\b|\\bdelete\\s+\\w/.test(code.replace(/=\\s*delete/g, \"\")), \"No raw new or delete.\");\nassert(out.trim() === \"front -> receipts\\ncancel 2: true\\nreceipts printed #1 receipt-1007 (1 pages)\\nreceipts printed #3 inventory-report (12 pages)\\njob 2 discarded\\n2 job(s) waiting\\nfront -> offline\\njob 4 discarded\\njob 5 discarded\", \"Check the output line by line.\");",
"h": "run: while (!queue_.empty()) { int need = (pages + ppm - 1) / ppm; if (need > minutes) break; minutes -= need; mark printed; pop_front (the unique_ptr destroys the job). }",
"s": "#include <iostream>\n#include <deque>\n#include <memory>\n#include <string>\n#include <utility>\n#include <algorithm>\n\nclass PrintJob {\npublic:\n    PrintJob(int id, std::string doc, int pages) : id_{id}, doc_{std::move(doc)}, pages_{pages} {}\n    ~PrintJob() {\n        if (!printed_) std::cout << \"job \" << id_ << \" discarded\\n\";\n    }\n    PrintJob(const PrintJob&) = delete;\n    PrintJob& operator=(const PrintJob&) = delete;\n    int id() const { return id_; }\n    int pages() const { return pages_; }\n    const std::string& doc() const { return doc_; }\n    void mark_printed() { printed_ = true; }\nprivate:\n    int id_;\n    std::string doc_;\n    int pages_;\n    bool printed_{false};\n};\n\nclass Printer {\npublic:\n    Printer(std::string name, int ppm) : name_{std::move(name)}, ppm_{ppm} {}\n    const std::string& name() const { return name_; }\n    int ppm() const { return ppm_; }\nprivate:\n    std::string name_;\n    int ppm_;\n};\n\nclass Spooler {\npublic:\n    int submit(std::string doc, int pages) {\n        int id = next_id_++;\n        queue_.push_back(std::make_unique<PrintJob>(id, std::move(doc), pages));\n        return id;\n    }\n    bool cancel(int id) {\n        auto it = std::ranges::find_if(queue_, [id](const auto& j) { return j->id() == id; });\n        if (it == queue_.end()) return false;\n        cancelled_.push_back(std::move(*it));\n        queue_.erase(it);\n        return true;\n    }\n    void run(Printer& p, int minutes) {\n        while (!queue_.empty()) {\n            auto& job = queue_.front();\n            int need = (job->pages() + p.ppm() - 1) / p.ppm();\n            if (need > minutes) break;\n            minutes -= need;\n            job->mark_printed();\n            std::cout << p.name() << \" printed #\" << job->id() << \" \" << job->doc() << \" (\" << job->pages() << \" pages)\\n\";\n            queue_.pop_front();\n        }\n        cancelled_.clear();\n    }\n    std::size_t waiting() const { return queue_.size(); }\nprivate:\n    int next_id_{1};\n    std::deque<std::unique_ptr<PrintJob>> queue_;\n    std::deque<std::unique_ptr<PrintJob>> cancelled_;\n};\n\nclass Station {\npublic:\n    Station(std::string name, std::weak_ptr<Printer> p) : name_{std::move(name)}, printer_{std::move(p)} {}\n    std::string status() const {\n        if (auto p = printer_.lock()) return name_ + \" -> \" + p->name();\n        return name_ + \" -> offline\";\n    }\nprivate:\n    std::string name_;\n    std::weak_ptr<Printer> printer_;\n};\n\nint main() {\n    auto receipts = std::make_shared<Printer>(\"receipts\", 6);\n    Station front{\"front\", receipts};\n    std::cout << front.status() << \"\\n\";\n    Spooler spool;\n    spool.submit(\"receipt-1007\", 1);\n    spool.submit(\"label-PB-12\", 4);\n    spool.submit(\"inventory-report\", 12);\n    spool.submit(\"price-tags\", 30);\n    spool.submit(\"receipt-1008\", 1);\n    std::cout << std::boolalpha << \"cancel 2: \" << spool.cancel(2) << \"\\n\";\n    spool.run(*receipts, 3);\n    std::cout << spool.waiting() << \" job(s) waiting\\n\";\n    receipts.reset();\n    std::cout << front.status() << \"\\n\";\n}",
"deeper": "<p>Cancelled jobs are parked in a second deque and discarded at the end of the run, so \"job 2 discarded\" appears after the printing lines: ownership decides exactly when each destructor runs, and therefore the order of the output.</p>\n<p>Jobs 4 and 5 are discarded when the spooler is destroyed at the end of main: the deque destroys its unique_ptrs, which destroy their jobs. No cleanup code was written for that path.</p>\n<p>Real spoolers (CUPS on macOS and Linux) persist jobs to disk so they survive restarts; in-memory ownership is only half of a production design.</p>",
"terms": [
[
"spooler",
"A queue that feeds jobs to a slower device."
],
[
"std",
"deque :: A double-ended queue with fast insertion at both ends."
],
[
"ownership graph",
"Which objects own which, deciding lifetimes."
]
],
"mistakes": [
"Copying jobs into the queue (double handling of their lifetime).",
"shared_ptr for jobs that have exactly one owner.",
"Stations owning printers (they'd keep them alive after removal)."
],
"recap": [
"unique_ptr for single-owner jobs.",
"shared_ptr + weak_ptr for shared printers and observers.",
"Destructors report lifetime events.",
"No new/delete anywhere."
],
"mac": "<p>On your Mac, compile with <code>-fsanitize=address</code> and confirm there are no leaks; then change Station to hold a <code>shared_ptr&lt;Printer&gt;</code> and observe that the printer is no longer released when <code>receipts.reset()</code> runs.</p>",
"qs": [
{
"q": "How many minutes does a 12-page job take at 6 pages per minute?",
"w": "Rounded up.",
"a": "2"
},
{
"q": "Why does job 3 print but job 4 (30 pages) doesn't?",
"w": "Time budget.",
"o": [
"Only 3 minutes were available; job 4 needs 5",
"Job 4 was cancelled",
"The printer went offline"
],
"a": 0
},
{
"q": "Why are jobs owned by unique_ptr rather than shared_ptr?",
"w": "Simplest correct ownership.",
"o": [
"Each job has exactly one owner at a time",
"unique_ptr is required by deque",
"shared_ptr can't be moved"
],
"a": 0
},
{
"q": "What makes front report \"offline\"?",
"w": "lock() returns empty.",
"o": [
"Its weak_ptr expired when the last shared_ptr to the printer was reset",
"The spooler cancelled it",
"Stations time out"
],
"a": 0
},
{
"q": "When are jobs 4 and 5 discarded?",
"w": "RAII cleanup.",
"o": [
"When the spooler is destroyed at the end of main",
"When run() finishes",
"Never"
],
"a": 0
},
{
"q": "What's (12 + 6 - 1) / 6 in integer arithmetic?",
"w": "Rounding up division.",
"a": "2"
}
],
"exOut": "1 then 1 left"
}
],
"predict": [
{
"c": "#include <iostream>\nstruct T { int n; ~T() { std::cout << n; } };\nint main() {\n    T a{1}, b{2};\n    { T c{3}; }\n    std::cout << \"|\";\n}",
"o": [
"3|21",
"3|12"
],
"a": "3|21",
"why": "Reverse order at main's end."
},
{
"c": "#include <iostream>\n#include <memory>\nint main() {\n    auto p = std::make_unique<int>(4);\n    auto q = std::move(p);\n    *q += 1;\n    std::cout << (p == nullptr) << *q << \"\\n\";\n}",
"o": [
"15",
"05"
],
"a": "15",
"why": "p is empty."
},
{
"c": "#include <iostream>\n#include <memory>\nint main() {\n    auto a = std::make_shared<int>(1);\n    std::shared_ptr<int> b = a, c = a;\n    b.reset();\n    std::cout << a.use_count() << \"\\n\";\n}",
"o": [
"2",
"3"
],
"a": "2",
"why": "a and c remain."
},
{
"c": "#include <iostream>\n#include <string>\n#include <utility>\nint main() {\n    std::string a = \"x\";\n    std::string b = a;\n    std::string c = std::move(a);\n    std::cout << b << c << a.size() << \"\\n\";\n}",
"o": [
"xx0",
"xxx1"
],
"a": "xx0",
"why": "a is empty after the move (in practice)."
},
{
"c": "#include <iostream>\nstruct C { int v; C(int x) : v{x} {} C(const C& o) : v{o.v * 10} {} };\nC f(C c) { return c; }\nint main() {\n    C a{2};\n    std::cout << f(a).v << \"\\n\";\n}",
"o": [
"200",
"20",
"2"
],
"a": "200",
"why": "One copy into the parameter, and the return copies again: a user-declared copy constructor suppresses the implicit move constructor."
},
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> a{1, 2, 3};\n    std::vector<int> b = std::move(a);\n    std::cout << a.size() << b.size() << \"\\n\";\n}",
"o": [
"03",
"33"
],
"a": "03",
"why": "The buffer moved to b."
},
{
"c": "#include <iostream>\n#include <memory>\nstruct N { ~N() { std::cout << \"x\"; } };\nint main() {\n    std::weak_ptr<N> w;\n    {\n        auto s = std::make_shared<N>();\n        w = s;\n    }\n    std::cout << w.expired() << \"\\n\";\n}",
"o": [
"x1",
"1x",
"x0"
],
"a": "x1",
"why": "Destroyed at the block end."
},
{
"c": "#include <iostream>\nstruct R { R() { std::cout << \"a\"; } ~R() { std::cout << \"r\"; } };\nint f(bool b) { R r; if (b) return 1; return 2; }\nint main() {\n    std::cout << f(true) << f(false) << \"\\n\";\n}",
"o": [
"ar1ar2",
"arar12"
],
"a": "ar1ar2",
"why": "Since C++17, << operands are evaluated left to right, so f(true)'s result prints before f(false) runs."
},
{
"c": "#include <iostream>\n#include <memory>\n#include <vector>\nint main() {\n    std::vector<std::unique_ptr<int>> v;\n    v.push_back(std::make_unique<int>(3));\n    v.push_back(std::make_unique<int>(4));\n    int s = 0;\n    for (const auto& p : v) s += *p;\n    std::cout << s << v.size() << \"\\n\";\n}",
"o": [
"72",
"34"
],
"a": "72",
"why": "Sum of the pointees."
},
{
"c": "#include <iostream>\nstruct M { int v; M(int x) : v{x} {} M& operator=(const M& o) { v = o.v + 100; return *this; } };\nint main() {\n    M a{1}, b{2};\n    b = a;\n    M c = a;\n    std::cout << b.v << \" \" << c.v << \"\\n\";\n}",
"o": [
"101 1",
"101 101"
],
"a": "101 1",
"why": "c uses the (generated) copy constructor, not assignment."
}
],
"bugs": [
{
"c": "#include <iostream>\n#include <cstddef>\nclass Buf {\npublic:\n    explicit Buf(std::size_t n) : n_{n}, p_{new int[n]{}} {}\n    ~Buf() { delete[] p_; }\n    int& at(std::size_t i) { return p_[i]; }\nprivate:\n    std::size_t n_;\n    int* p_;\n};\nint main() {\n    Buf a{2};\n    a.at(0) = 5;\n    Buf b = a;\n    b.at(0) = 9;\n    std::cout << a.at(0) << \"\\n\";\n}",
"o": "5",
"tip": "The generated copy shares the pointer (shallow copy), so b changes a and both delete it. Follow the rule of zero with a std::vector.",
"fix": "#include <iostream>\n#include <vector>\n#include <cstddef>\nclass Buf {\npublic:\n    explicit Buf(std::size_t n) : v_(n) {}\n    int& at(std::size_t i) { return v_[i]; }\nprivate:\n    std::vector<int> v_;\n};\nint main() {\n    Buf a{2};\n    a.at(0) = 5;\n    Buf b = a;\n    b.at(0) = 9;\n    std::cout << a.at(0) << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <string>\n#include <utility>\n#include <vector>\nint main() {\n    std::vector<std::string> names;\n    std::string n = \"Ana\";\n    names.push_back(std::move(n));\n    std::cout << names[0] << \" / \" << n.size() << \" / [\" << n << \"]\\n\";\n    std::cout << \"greeting for \" << n << \"\\n\";\n}",
"o": "Ana / 0 / []\ngreeting for Ana",
"tip": "n was moved from (now empty in practice), then used as if it still held \"Ana\". Use the stored copy, or don't move.",
"fix": "#include <iostream>\n#include <string>\n#include <utility>\n#include <vector>\nint main() {\n    std::vector<std::string> names;\n    std::string n = \"Ana\";\n    names.push_back(std::move(n));\n    std::cout << names[0] << \" / \" << n.size() << \" / [\" << n << \"]\\n\";\n    std::cout << \"greeting for \" << names[0] << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <memory>\nstruct Node {\n    int v;\n    std::shared_ptr<Node> next;\n    std::shared_ptr<Node> prev;\n    ~Node() { std::cout << \"free \" << v << \"\\n\"; }\n};\nint main() {\n    auto a = std::make_shared<Node>(Node{1, nullptr, nullptr});\n    auto b = std::make_shared<Node>(Node{2, nullptr, nullptr});\n    a->next = b;\n    b->prev = a;\n    std::cout << \"end of main\\n\";\n}",
"o": "free 1\nfree 2\nend of main\nfree 1\nfree 2",
"tip": "The prev/next shared_ptrs form a cycle, so the nodes never free (only the temporaries do). Make prev a weak_ptr.",
"fix": "#include <iostream>\n#include <memory>\nstruct Node {\n    int v;\n    std::shared_ptr<Node> next;\n    std::weak_ptr<Node> prev;\n    ~Node() { std::cout << \"free \" << v << \"\\n\"; }\n};\nint main() {\n    auto a = std::make_shared<Node>(Node{1, nullptr, {}});\n    auto b = std::make_shared<Node>(Node{2, nullptr, {}});\n    a->next = b;\n    b->prev = a;\n    std::cout << \"end of main\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <memory>\n#include <stdexcept>\nstruct Conn { ~Conn() { std::cout << \"closed\\n\"; } };\nvoid work() {\n    Conn* c = new Conn;\n    throw std::runtime_error{\"timeout\"};\n    delete c;\n}\nint main() {\n    try { work(); } catch (const std::exception& e) { std::cout << e.what() << \"\\n\"; }\n}",
"o": "closed\ntimeout",
"tip": "The exception skips delete, leaking the connection. Own it with unique_ptr.",
"fix": "#include <iostream>\n#include <memory>\n#include <stdexcept>\nstruct Conn { ~Conn() { std::cout << \"closed\\n\"; } };\nvoid work() {\n    auto c = std::make_unique<Conn>();\n    throw std::runtime_error{\"timeout\"};\n}\nint main() {\n    try { work(); } catch (const std::exception& e) { std::cout << e.what() << \"\\n\"; }\n}"
},
{
"c": "#include <iostream>\n#include <memory>\nstruct Job { int id; ~Job() { std::cout << \"job \" << id << \" done\\n\"; } };\nint main() {\n    auto first = std::make_unique<Job>(Job{1});\n    std::unique_ptr<Job> owner = std::move(first);\n    first = std::make_unique<Job>(Job{2});\n    std::cout << \"owner has job \" << owner->id << \"\\n\";\n    owner.release();\n    std::cout << \"end\\n\";\n}",
"o": "job 1 done\njob 2 done\nowner has job 1\nend\njob 1 done\njob 2 done",
"tip": "release() gives up ownership without deleting, so job 1 leaks (its destructor never runs). Use reset() to delete now, or let the owner go out of scope.",
"fix": "#include <iostream>\n#include <memory>\nstruct Job { int id; ~Job() { std::cout << \"job \" << id << \" done\\n\"; } };\nint main() {\n    auto first = std::make_unique<Job>(Job{1});\n    std::unique_ptr<Job> owner = std::move(first);\n    first = std::make_unique<Job>(Job{2});\n    std::cout << \"owner has job \" << owner->id << \"\\n\";\n    std::cout << \"end\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <memory>\n#include <string>\nint main() {\n    auto menu = std::make_shared<std::string>(\"summer\");\n    std::shared_ptr<std::string> store_a = menu;\n    std::shared_ptr<std::string> store_b = std::make_shared<std::string>(*menu);\n    *menu = \"winter\";\n    std::cout << *store_a << \" \" << *store_b << \"\\n\";\n}",
"o": "winter winter",
"tip": "make_shared(*menu) creates a separate copy, so store_b doesn't share the menu. Copy the shared_ptr itself.",
"fix": "#include <iostream>\n#include <memory>\n#include <string>\nint main() {\n    auto menu = std::make_shared<std::string>(\"summer\");\n    std::shared_ptr<std::string> store_a = menu;\n    std::shared_ptr<std::string> store_b = menu;\n    *menu = \"winter\";\n    std::cout << *store_a << \" \" << *store_b << \"\\n\";\n}"
},
{
"c": "#include <iostream>\nstruct Box {\n    int* p;\n    explicit Box(int v) : p{new int{v}} {}\n    ~Box() { delete p; }\n    Box& operator=(const Box& o) { delete p; p = new int{*o.p}; return *this; }\n    Box(const Box& o) : p{new int{*o.p}} {}\n};\nint main() {\n    Box a{7};\n    Box& alias = a;\n    a = alias;\n    std::cout << *a.p << \"\\n\";\n}",
"o": "7",
"tip": "Self-assignment deletes p and then reads *o.p (the same deleted int). Use copy-and-swap (or the rule of zero).",
"fix": "#include <iostream>\n#include <utility>\nstruct Box {\n    int* p;\n    explicit Box(int v) : p{new int{v}} {}\n    ~Box() { delete p; }\n    Box(const Box& o) : p{new int{*o.p}} {}\n    Box& operator=(const Box& o) { Box tmp{o}; std::swap(p, tmp.p); return *this; }\n};\nint main() {\n    Box a{7};\n    Box& alias = a;\n    a = alias;\n    std::cout << *a.p << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <memory>\nstruct Job { int id; };\nvoid log_job(std::unique_ptr<Job> j) { std::cout << \"logged \" << j->id << \"\\n\"; }\nint main() {\n    auto job = std::make_unique<Job>(Job{7});\n    log_job(std::move(job));\n    std::cout << \"still have \" << (job ? job->id : -1) << \"\\n\";\n}",
"o": "logged 7\nstill have 7",
"tip": "log_job takes the unique_ptr by value, so it takes ownership and deletes the job. A function that only reads should take const Job&.",
"fix": "#include <iostream>\n#include <memory>\nstruct Job { int id; };\nvoid log_job(const Job& j) { std::cout << \"logged \" << j.id << \"\\n\"; }\nint main() {\n    auto job = std::make_unique<Job>(Job{7});\n    log_job(*job);\n    std::cout << \"still have \" << (job ? job->id : -1) << \"\\n\";\n}"
}
]
});
