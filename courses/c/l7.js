/* generated from course-src/c/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional C",
"blurb": "How C is written in production: opaque types and clean module APIs, error-reporting design, unit testing C code, performance and the memory hierarchy, processes and system calls, threads with mutexes, and secure coding against overflows and injection, ending with a capstone point-of-sale ledger.",
"lessons": [
{
"t": "Opaque types and module design",
"m": 14,
"b": "<p>A well-designed C module exposes a small API and hides its data. The <strong>opaque type</strong> pattern declares a struct in the header without defining it:</p>\n<pre><code>/* ledger.h: the public interface */\ntypedef struct Ledger Ledger;             // incomplete type: callers can't see fields\nLedger *ledger_create(void);\nvoid ledger_destroy(Ledger *l);\nint ledger_add(Ledger *l, const char *sku, long cents);\nlong ledger_total(const Ledger *l);\n\n/* ledger.c: the only file that knows the layout */\nstruct Ledger { long total; int count; /* ... */ };</code></pre>\n<ul><li>Callers can only hold pointers and call functions, so the module can change its internals freely and enforce its invariants: real encapsulation in C.</li><li>Constructor/destructor pairs (<code>_create</code>/<code>_destroy</code>) own allocation; every function takes the object pointer first; names share a prefix.</li><li>Many famous C libraries work this way: <code>FILE</code> in stdio, <code>sqlite3 *</code>, <code>CURL *</code>, <code>pthread_mutex_t</code> (partly).</li><li>Function pointers inside the hidden struct allow polymorphism (\"virtual methods\").</li></ul>\n<p>In one file the checker can't truly hide the definition, so exercises mark the \"header\" and \"implementation\" sections and you use only the API from <code>main</code>.</p>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n\n/* ===== counter.h ===== */\ntypedef struct Counter Counter;\nCounter *counter_create(const char *label, int limit);\nvoid counter_destroy(Counter *c);\nint counter_hit(Counter *c);          /* returns 0 when the limit is reached */\nint counter_value(const Counter *c);\n\n/* ===== main.c (uses only the API) ===== */\nint main(void) {\n    Counter *door = counter_create(\"door\", 3);\n    if (!door) return 1;\n    for (int i = 0; i < 5; i++) printf(\"hit %d -> %s\\n\", i + 1, counter_hit(door) ? \"ok\" : \"limit reached\");\n    printf(\"value %d\\n\", counter_value(door));\n    counter_destroy(door);\n    return 0;\n}\n\n/* ===== counter.c (the only code that knows the fields) ===== */\n#include <string.h>\nstruct Counter {\n    char label[16];\n    int value, limit;\n};\n\nCounter *counter_create(const char *label, int limit) {\n    Counter *c = calloc(1, sizeof *c);\n    if (!c) return NULL;\n    snprintf(c->label, sizeof c->label, \"%s\", label);\n    c->limit = limit;\n    return c;\n}\n\nvoid counter_destroy(Counter *c) { free(c); }\n\nint counter_hit(Counter *c) {\n    if (c->value >= c->limit) return 0;\n    c->value++;\n    return 1;\n}\n\nint counter_value(const Counter *c) { return c->value; }",
"task": "<p>Build an opaque <code>Stack</code> of ints: in the \"header\" section declare <code>typedef struct Stack Stack;</code> and <code>stack_create(size_t cap)</code>, <code>stack_destroy</code>, <code>bool stack_push(Stack *, int)</code> (false when full), <code>bool stack_pop(Stack *, int *out)</code> (false when empty) and <code>size_t stack_size(const Stack *)</code>. Define <code>struct Stack</code> <strong>after</strong> <code>main</code> in the \"implementation\" section, using a flexible array member (<code>int items[];</code>) allocated in one <code>malloc</code>. Main pushes 1–4 into a stack of capacity 3 and pops everything: <code>push 4 failed</code>, <code>size 3</code>, <code>popped 3 2 1</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\n/* ===== stack.h ===== */\n\n\nint main(void) {\n\n    return 0;\n}\n\n/* ===== stack.c ===== */",
"ck": "assert(/typedef\\s+struct\\s+Stack\\s+Stack\\s*;/.test(code), \"Declare typedef struct Stack Stack; in the header section.\");\nassert(code.search(/struct\\s+Stack\\s*\\{/) > code.indexOf(\"int main\"), \"Define struct Stack after main (the implementation section).\");\nassert(/int\\s+items\\s*\\[\\s*\\]\\s*;/.test(code), \"Use a flexible array member: int items[];\");\nconst mainBody = code.slice(code.indexOf(\"int main\"), code.search(/struct\\s+Stack\\s*\\{/));\nassert(!/->/.test(mainBody), \"main should use only the API, never the fields.\");\nassert(out.trim() === \"push 4 failed\\nsize 3\\npopped 3 2 1\", \"Print push 4 failed, size 3, popped 3 2 1.\");",
"h": "Stack *s = malloc(sizeof *s + cap * sizeof s->items[0]);",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\n/* ===== stack.h ===== */\ntypedef struct Stack Stack;\nStack *stack_create(size_t cap);\nvoid stack_destroy(Stack *s);\nbool stack_push(Stack *s, int v);\nbool stack_pop(Stack *s, int *out);\nsize_t stack_size(const Stack *s);\n\nint main(void) {\n    Stack *s = stack_create(3);\n    if (!s) return 1;\n    for (int v = 1; v <= 4; v++) {\n        if (!stack_push(s, v)) printf(\"push %d failed\\n\", v);\n    }\n    printf(\"size %zu\\n\", stack_size(s));\n    printf(\"popped\");\n    int v;\n    while (stack_pop(s, &v)) printf(\" %d\", v);\n    printf(\"\\n\");\n    stack_destroy(s);\n    return 0;\n}\n\n/* ===== stack.c ===== */\nstruct Stack {\n    size_t count, cap;\n    int items[];\n};\n\nStack *stack_create(size_t cap) {\n    Stack *s = malloc(sizeof *s + cap * sizeof s->items[0]);\n    if (!s) return NULL;\n    s->count = 0;\n    s->cap = cap;\n    return s;\n}\n\nvoid stack_destroy(Stack *s) { free(s); }\n\nbool stack_push(Stack *s, int v) {\n    if (s->count == s->cap) return false;\n    s->items[s->count++] = v;\n    return true;\n}\n\nbool stack_pop(Stack *s, int *out) {\n    if (s->count == 0) return false;\n    *out = s->items[--s->count];\n    return true;\n}\n\nsize_t stack_size(const Stack *s) { return s->count; }",
"deeper": "<p>A flexible array member (C99) lets a struct end with an array whose size is decided at allocation, so header and data live in one block: one malloc, one free, better cache behaviour. It's how many string and buffer types are implemented.</p>\n<p>Opaque types also keep the ABI (binary interface) stable: a shared library can add fields to its struct in a new version without recompiling programs that use it, because they never knew the size.</p>\n<p>The downside is that every object lives on the heap and every field access is a function call (unless the library offers inline accessors). For hot paths some libraries expose the struct deliberately.</p>",
"terms": [
[
"opaque type",
"A struct declared but not defined in the public header."
],
[
"incomplete type",
"A type whose size isn't known where it's used."
],
[
"flexible array member",
"A trailing array of unspecified size in a struct."
],
[
"ABI",
"Application binary interface: how compiled code calls code."
]
],
"mistakes": [
"Exposing struct fields callers can corrupt.",
"Mismatched create/destroy responsibilities.",
"Forgetting to allocate space for the flexible array."
],
"recap": [
"typedef struct X X; in the header.",
"Fields only in the .c file.",
"create/destroy plus prefixed functions.",
"Flexible array members for one-block objects."
],
"qs": [
{
"q": "Why can't code outside the module access fields of an opaque type?",
"w": "Incomplete type.",
"o": [
"The struct is declared but not defined there, so its layout is unknown",
"The fields are private keywords",
"The compiler encrypts them"
],
"a": 0
},
{
"q": "Which standard library type is used opaquely?",
"w": "You only ever hold FILE *.",
"o": [
"FILE",
"int",
"size_t"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A flexible array member.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { size_t n; int data[]; } Buf;\nint main(void) {\n    Buf *b = malloc(sizeof *b + 3 * sizeof b->data[0]);\n    if (!b) return 1;\n    b->n = 3;\n    for (size_t i = 0; i < b->n; i++) b->data[i] = (int) (i * 5);\n    printf(\"%d\\n\", b->data[2]);\n    free(b);\n    return 0;\n}",
"a": "10"
},
{
"q": "What's the advantage of opaque types for shared libraries?",
"w": "ABI stability.",
"o": [
"Internals can change without breaking programs built against an older version",
"They're faster",
"They avoid malloc"
],
"a": 0
},
{
"q": "What's the term for a struct's trailing array of unspecified size?",
"w": "C99.",
"a": "flexible array member"
},
{
"q": "What naming convention do C modules use for their functions?",
"w": "C has no namespaces.",
"o": [
"A common prefix, like ledger_add",
"Uppercase names",
"Overloaded names"
],
"a": 0
}
],
"exOut": "hit 1 -> ok\nhit 2 -> ok\nhit 3 -> ok\nhit 4 -> limit reached\nhit 5 -> limit reached\nvalue 3"
},
{
"t": "Designing error reporting",
"m": 12,
"b": "<p>A library's error design shapes every caller. Common patterns, from simplest to richest:</p>\n<ul><li><strong>Boolean or NULL</strong>: fine when the reason doesn't matter (<code>malloc</code>).</li><li><strong>Error enum return, data via out parameter</strong>: <code>Status parse_order(const char *s, Order *out);</code> with a <code>status_message(Status)</code> function. The most common modern C style.</li><li><strong>errno-style</strong>: a global or per-object \"last error\" code.</li><li><strong>Error struct</strong>: code plus details (line number, field name, message buffer), filled by the callee.</li></ul>\n<p>Guidelines: make errors impossible to ignore by convention (check every call; GCC's <code>__attribute__((warn_unused_result))</code> and C23's <code>[[nodiscard]]</code> make the compiler help), leave outputs untouched on failure, document which errors each function can return, and never print from library code: return the error and let the application decide.</p>",
"ex": "#include <stdio.h>\n#include <string.h>\n#include <stdlib.h>\n\ntypedef enum { ST_OK, ST_EMPTY, ST_BAD_QTY, ST_TOO_LONG } Status;\n\nstatic const char *const MESSAGES[] = {\n    [ST_OK] = \"ok\",\n    [ST_EMPTY] = \"empty input\",\n    [ST_BAD_QTY] = \"quantity must be 1-99\",\n    [ST_TOO_LONG] = \"SKU too long\",\n};\n\nconst char *status_message(Status s) { return MESSAGES[s]; }\n\ntypedef struct { char sku[8]; int qty; } Item;\n\nStatus parse_item(const char *s, Item *out) {\n    if (s == NULL || *s == '\\0') return ST_EMPTY;\n    const char *x = strchr(s, 'x');\n    if (!x) return ST_BAD_QTY;\n    size_t len = (size_t) (x - s);\n    if (len >= sizeof out->sku) return ST_TOO_LONG;\n    char *end;\n    long q = strtol(x + 1, &end, 10);\n    if (end == x + 1 || *end != '\\0' || q < 1 || q > 99) return ST_BAD_QTY;\n    Item tmp;\n    memcpy(tmp.sku, s, len);\n    tmp.sku[len] = '\\0';\n    tmp.qty = (int) q;\n    *out = tmp;\n    return ST_OK;\n}\n\nint main(void) {\n    const char *inputs[] = {\"PB-12x3\", \"\", \"OAT-1x0\", \"WATER-24-PKx1\"};\n    for (int i = 0; i < 4; i++) {\n        Item it = {\"?\", 0};\n        Status st = parse_item(inputs[i], &it);\n        if (st == ST_OK) printf(\"'%s': %s x%d\\n\", inputs[i], it.sku, it.qty);\n        else printf(\"'%s': error: %s (item untouched: %s)\\n\", inputs[i], status_message(st), it.sku);\n    }\n    return 0;\n}",
"task": "<p>Write <code>Status make_payment(long balance, long amount, long *new_balance)</code> with <code>typedef enum { PAY_OK, PAY_NEGATIVE, PAY_INSUFFICIENT, PAY_LIMIT } Status;</code>: negative or zero amounts → <code>PAY_NEGATIVE</code>; more than the balance → <code>PAY_INSUFFICIENT</code>; more than 50000 cents in one payment → <code>PAY_LIMIT</code> (check this before insufficiency). Leave <code>*new_balance</code> untouched on failure. Use a designated-initialiser message table. Print, starting from a balance of 30000: <code>pay 12000: ok, balance 18000</code>, <code>pay -5: amount must be positive</code>, <code>pay 60000: over the per-payment limit</code>, <code>pay 45000: insufficient funds</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    long balance = 30000;\n    long amounts[] = {12000, -5, 60000, 45000};\n\n    return 0;\n}",
"ck": "assert(/typedef\\s+enum\\s*\\{\\s*PAY_OK\\s*,\\s*PAY_NEGATIVE\\s*,\\s*PAY_INSUFFICIENT\\s*,\\s*PAY_LIMIT\\s*\\}\\s*Status/.test(code), \"Declare the Status enum as given.\");\nassert(/\\[\\s*PAY_OK\\s*\\]\\s*=/.test(code), \"Use a designated-initialiser message table.\");\nassert(/Status\\s+make_payment\\s*\\(\\s*long\\s+balance\\s*,\\s*long\\s+amount\\s*,\\s*long\\s*\\*\\s*new_balance\\s*\\)/.test(code), \"Write Status make_payment(long balance, long amount, long *new_balance).\");\nassert(out.trim() === \"pay 12000: ok, balance 18000\\npay -5: amount must be positive\\npay 60000: over the per-payment limit\\npay 45000: insufficient funds\", \"Check the four lines.\");",
"h": "static const char *const MSG[] = {[PAY_OK] = \"ok\", [PAY_NEGATIVE] = \"amount must be positive\", [PAY_INSUFFICIENT] = \"insufficient funds\", [PAY_LIMIT] = \"over the per-payment limit\"};",
"s": "#include <stdio.h>\n\ntypedef enum { PAY_OK, PAY_NEGATIVE, PAY_INSUFFICIENT, PAY_LIMIT } Status;\n\nstatic const char *const MSG[] = {\n    [PAY_OK] = \"ok\",\n    [PAY_NEGATIVE] = \"amount must be positive\",\n    [PAY_INSUFFICIENT] = \"insufficient funds\",\n    [PAY_LIMIT] = \"over the per-payment limit\",\n};\n\nStatus make_payment(long balance, long amount, long *new_balance) {\n    if (amount <= 0) return PAY_NEGATIVE;\n    if (amount > 50000) return PAY_LIMIT;\n    if (amount > balance) return PAY_INSUFFICIENT;\n    *new_balance = balance - amount;\n    return PAY_OK;\n}\n\nint main(void) {\n    long balance = 30000;\n    long amounts[] = {12000, -5, 60000, 45000};\n    for (int i = 0; i < 4; i++) {\n        Status st = make_payment(balance, amounts[i], &balance);\n        if (st == PAY_OK) printf(\"pay %ld: ok, balance %ld\\n\", amounts[i], balance);\n        else printf(\"pay %ld: %s\\n\", amounts[i], MSG[st]);\n    }\n    return 0;\n}",
"deeper": "<p>Passing <code>&amp;balance</code> as both input source and output target works only because the function reads <code>balance</code> (a copy) before writing <code>*new_balance</code>; designing APIs so outputs are written once, at the end, avoids aliasing surprises.</p>\n<p>Leaving outputs untouched on failure (\"strong exception guarantee\", in C++ terms) means a failed call has no side effects, so callers can retry or report without cleaning up.</p>\n<p>Libraries like SQLite combine an error code return with a per-connection message (<code>sqlite3_errmsg(db)</code>) for details, a good model for anything that talks to the outside world.</p>",
"terms": [
[
"error code",
"An enum value describing why an operation failed."
],
[
"out parameter",
"Where the result goes on success."
],
[
"nodiscard",
"An attribute making the compiler warn when a result is ignored."
],
[
"strong guarantee",
"A failed operation leaves everything unchanged."
]
],
"mistakes": [
"Printing errors inside library functions.",
"Partially updating outputs before failing.",
"Undocumented error cases."
],
"recap": [
"Return a status; results via out parameters.",
"Message table indexed by the enum.",
"No side effects on failure.",
"Let the caller decide how to report."
],
"qs": [
{
"q": "Why shouldn't library functions print errors themselves?",
"w": "Return codes instead.",
"o": [
"The application should decide how and whether to report them",
"printf is not allowed in libraries",
"Errors can't be printed"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Designated array initialisers by enum value.",
"p": 1,
"c": "#include <stdio.h>\ntypedef enum { A, B, C } E;\nstatic const char *const N[] = {[C] = \"cee\", [A] = \"ay\", [B] = \"bee\"};\nint main(void) {\n    printf(\"%s %s\\n\", N[B], N[C]);\n    return 0;\n}",
"a": "bee cee"
},
{
"q": "Which C23 attribute warns when a function's result is ignored?",
"w": "GCC/Clang also have warn_unused_result.",
"a": [
"[[nodiscard]]",
"nodiscard"
]
},
{
"q": "What should a function do with its output parameter when it fails?",
"w": "No side effects on failure.",
"o": [
"Leave it untouched",
"Set it to zero always",
"Free it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "r was left untouched.",
"p": 1,
"c": "#include <stdio.h>\nint div_checked(int a, int b, int *out) { if (b == 0) return -1; *out = a / b; return 0; }\nint main(void) {\n    int r = 99;\n    int st = div_checked(10, 0, &r);\n    printf(\"%d %d\\n\", st, r);\n    return 0;\n}",
"a": "-1 99"
},
{
"q": "Which SQLite function returns details about the last error on a connection?",
"w": "A per-object message.",
"o": [
"sqlite3_errmsg",
"perror",
"strerror"
],
"a": 0
}
],
"exOut": "'PB-12x3': PB-12 x3\n'': error: empty input (item untouched: ?)\n'OAT-1x0': error: quantity must be 1-99 (item untouched: ?)\n'WATER-24-PKx1': error: SKU too long (item untouched: ?)"
},
{
"t": "Unit testing C code",
"m": 12,
"b": "<p>C has no built-in test framework, but testing is just code: call functions with known inputs and check the outputs. A minimal harness needs a check macro, a counter, and a way to run tests by name:</p>\n<pre><code>#define EXPECT_EQ(a, b) do { long _a = (a), _b = (b); tests_run++; \\\n    if (_a != _b) { failures++; printf(\"FAIL %s:%d: %s == %ld, expected %ld\\n\", \\\n                     __func__, __LINE__, #a, _a, _b); } } while (0)</code></pre>\n<ul><li>One test function per behaviour, named for it (<code>test_tax_rounds_half_up</code>).</li><li>Test the edges: empty, zero, one, maximum, invalid, and every error path.</li><li>Keep tests fast and independent so they run on every change. A non-zero exit status on failure lets build tools and CI stop.</li><li>Popular frameworks: Unity (embedded), CMocka, Check, greatest, Criterion. They add fixtures, mocking and nicer reports, built on the same ideas.</li><li>Run tests under sanitizers; combine with fuzzing (libFuzzer, AFL) for parsers.</li></ul>",
"ex": "#include <stdio.h>\n\nstatic int tests_run = 0, failures = 0;\n\n#define EXPECT_EQ(a, b) do { long _a = (a), _b = (b); tests_run++; \\\n    if (_a != _b) { failures++; printf(\"FAIL %s: %s == %ld, expected %ld\\n\", __func__, #a, _a, _b); } } while (0)\n\nlong tax_cents(long cents, int rate_bp) {\n    return (cents * rate_bp + 5000) / 10000;   /* round half up */\n}\n\nvoid test_tax_basic(void) { EXPECT_EQ(tax_cents(10000, 725), 725); }\nvoid test_tax_rounds_half_up(void) { EXPECT_EQ(tax_cents(1000, 725), 73); }\nvoid test_tax_zero(void) { EXPECT_EQ(tax_cents(0, 725), 0); EXPECT_EQ(tax_cents(500, 0), 0); }\nvoid test_tax_wrong_expectation(void) { EXPECT_EQ(tax_cents(199, 725), 15); }\n\nint main(void) {\n    void (*tests[])(void) = {test_tax_basic, test_tax_rounds_half_up, test_tax_zero, test_tax_wrong_expectation};\n    for (size_t i = 0; i < sizeof tests / sizeof tests[0]; i++) tests[i]();\n    printf(\"%d checks, %d failed\\n\", tests_run, failures);\n    return 0;\n}",
"task": "<p>Write tests for the provided <code>split_cents(total, people, shares[])</code>, which divides a bill into near-equal shares where the first <code>total % people</code> people pay one cent more. Using an <code>EXPECT_EQ</code> macro like the example, write at least three test functions covering: even split (1000 / 4), uneven split (1000 / 3: 334 333 333), and shares always summing to the total (for 1, 2, 7 and 13 people over 9999 cents). Run them from a table of function pointers and print <code>N checks, 0 failed</code> (N is however many checks you made, at least 8).</p>",
"st": "#include <stdio.h>\n\nvoid split_cents(long total, int people, long shares[]) {\n    long base = total / people, extra = total % people;\n    for (int i = 0; i < people; i++) shares[i] = base + (i < extra ? 1 : 0);\n}\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/#define\\s+EXPECT_EQ/.test(code), \"Define an EXPECT_EQ macro.\");\nassert((code.match(/void\\s+test_\\w+\\s*\\(\\s*void\\s*\\)/g) || []).length >= 3, \"Write at least three test_ functions.\");\nassert(/void\\s*\\(\\s*\\*\\s*\\w+\\s*\\[\\s*\\]\\s*\\)\\s*\\(\\s*void\\s*\\)/.test(code), \"Run the tests from an array of function pointers.\");\nconst m = out.trim().match(/^(\\d+) checks, 0 failed$/m);\nassert(m && Number(m[1]) >= 8, \"All checks should pass: print N checks, 0 failed with N >= 8.\");\nassert(!/FAIL/.test(out), \"No failures.\");",
"h": "void test_sums(void) { int ns[] = {1, 2, 7, 13}; for (...) { long s[13], t = 0; split_cents(9999, n, s); for (...) t += s[k]; EXPECT_EQ(t, 9999); } }",
"s": "#include <stdio.h>\n\nstatic int tests_run = 0, failures = 0;\n\n#define EXPECT_EQ(a, b) do { long _a = (a), _b = (b); tests_run++; \\\n    if (_a != _b) { failures++; printf(\"FAIL %s: %s == %ld, expected %ld\\n\", __func__, #a, _a, _b); } } while (0)\n\nvoid split_cents(long total, int people, long shares[]) {\n    long base = total / people, extra = total % people;\n    for (int i = 0; i < people; i++) shares[i] = base + (i < extra ? 1 : 0);\n}\n\nvoid test_even_split(void) {\n    long s[4];\n    split_cents(1000, 4, s);\n    for (int i = 0; i < 4; i++) EXPECT_EQ(s[i], 250);\n}\n\nvoid test_uneven_split(void) {\n    long s[3];\n    split_cents(1000, 3, s);\n    EXPECT_EQ(s[0], 334);\n    EXPECT_EQ(s[1], 333);\n    EXPECT_EQ(s[2], 333);\n}\n\nvoid test_shares_sum_to_total(void) {\n    int counts[] = {1, 2, 7, 13};\n    for (int c = 0; c < 4; c++) {\n        long s[13], t = 0;\n        split_cents(9999, counts[c], s);\n        for (int i = 0; i < counts[c]; i++) t += s[i];\n        EXPECT_EQ(t, 9999);\n    }\n}\n\nint main(void) {\n    void (*tests[])(void) = {test_even_split, test_uneven_split, test_shares_sum_to_total};\n    for (size_t i = 0; i < sizeof tests / sizeof tests[0]; i++) tests[i]();\n    printf(\"%d checks, %d failed\\n\", tests_run, failures);\n    return 0;\n}",
"deeper": "<p>\"Shares always sum to the total\" is a <strong>property</strong>: a rule that must hold for every input, not just one example. Property-based testing tools generate thousands of random inputs to check such rules and shrink failures to the smallest example.</p>\n<p>The example's deliberately wrong expectation (199 cents at 7.25% is 14.4 cents, so 14, not 15) shows what a failure report looks like: function name, expression, actual and expected values.</p>\n<p>Fuzzing feeds random and mutated inputs to a function and watches for crashes under sanitizers; it has found thousands of bugs in C libraries (Google's OSS-Fuzz runs it continuously on open-source projects).</p>",
"terms": [
[
"unit test",
"An automated check of one small piece of code."
],
[
"test harness",
"The code that runs tests and reports results."
],
[
"property",
"A rule that must hold for all inputs."
],
[
"fuzzing",
"Testing with large volumes of random or mutated input."
],
[
"CI",
"Continuous integration: running builds and tests on every change."
]
],
"mistakes": [
"Testing only the happy path.",
"Tests that depend on each other's state.",
"Ignoring test failures because the program \"seems fine\"."
],
"recap": [
"EXPECT macros with #expr and line info.",
"One test per behaviour, run from a table.",
"Edges, errors and properties.",
"Sanitizers and fuzzing for C code."
],
"qs": [
{
"q": "What's a property in testing?",
"w": "Shares sum to the total.",
"o": [
"A rule that must hold for every input",
"A struct field",
"A compiler setting"
],
"a": 0
},
{
"q": "What's printed?",
"w": "One person pays a cent more.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    long total = 1000;\n    int people = 3;\n    printf(\"%ld %ld\\n\", total / people, total % people);\n    return 0;\n}",
"a": "333 1"
},
{
"q": "What should a test program return when tests fail?",
"w": "So CI stops.",
"o": [
"A non-zero exit status",
"0",
"Nothing"
],
"a": 0
},
{
"q": "Which technique feeds random mutated inputs to find crashes?",
"w": "libFuzzer, AFL, OSS-Fuzz.",
"a": "fuzzing"
},
{
"q": "Why use #a in a test macro?",
"w": "Stringification.",
"o": [
"To print the expression that failed",
"To compare strings",
"To speed up tests"
],
"a": 0
},
{
"q": "Which C test framework is popular for embedded systems?",
"w": "Small and portable.",
"o": [
"Unity",
"JUnit",
"pytest"
],
"a": 0
}
],
"exOut": "FAIL test_tax_wrong_expectation: tax_cents(199, 725) == 14, expected 15\n5 checks, 1 failed"
},
{
"t": "Performance and the memory hierarchy",
"m": 12,
"b": "<p>Modern CPUs execute billions of instructions per second but wait around 100 ns for main memory. Caches (L1 about 1 ns, L2 a few ns, L3 about 10 ns) hide that by keeping recently used <strong>cache lines</strong> (64 bytes) close. Performance in C is often about memory, not arithmetic:</p>\n<ul><li><strong>Sequential access</strong> (walking an array) is fast; random access (following pointers, hash lookups on huge tables) is slow.</li><li>Struct layout matters: hot fields together, smaller structs, arrays of structs vs structs of arrays.</li><li><strong>Measure</strong> before optimising: <code>clock()</code> or <code>clock_gettime</code> for timing, and profilers (Instruments on macOS, <code>perf</code> on Linux) to find where time actually goes.</li><li>Let the compiler help: <code>-O2</code> inlines, vectorises and unrolls; check algorithmic complexity first (O(n log n) beats a micro-optimised O(n²)).</li></ul>\n<p>Donald Knuth: \"premature optimization is the root of all evil\" (the full quote adds: yet we should not pass up our opportunities in that critical 3%).</p>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\n#define N 2048\n\nstatic int grid[N][N];\n\nint main(void) {\n    for (int r = 0; r < N; r++)\n        for (int c = 0; c < N; c++) grid[r][c] = (r + c) & 7;\n\n    clock_t t0 = clock();\n    long sum_rows = 0;\n    for (int r = 0; r < N; r++)\n        for (int c = 0; c < N; c++) sum_rows += grid[r][c];\n    clock_t t1 = clock();\n    long sum_cols = 0;\n    for (int c = 0; c < N; c++)\n        for (int r = 0; r < N; r++) sum_cols += grid[r][c];\n    clock_t t2 = clock();\n\n    double rows_ms = 1000.0 * (t1 - t0) / CLOCKS_PER_SEC;\n    double cols_ms = 1000.0 * (t2 - t1) / CLOCKS_PER_SEC;\n    printf(\"same sums: %s\\n\", sum_rows == sum_cols ? \"yes\" : \"no\");\n    printf(\"column order slower than row order: %s\\n\", cols_ms > rows_ms ? \"yes\" : \"no (timing noise)\");\n    printf(\"(times vary per machine; on your Mac try printing rows_ms and cols_ms)\\n\");\n    return 0;\n}",
"task": "<p>Compare two layouts for 100,000 orders where a report only needs each order's total. Array of structs: <code>typedef struct { int id; char customer[48]; int cents; int status; } Order;</code>. Struct of arrays: separate <code>int ids[]</code>, <code>int cents[]</code> and so on. Fill both with the same data (<code>cents = i % 1000</code>), sum the cents with each, and print <code>totals match: 49950000</code> plus the bytes each layout's summing loop must read: <code>AoS reads 6000000 bytes</code>, <code>SoA reads 400000 bytes</code> (computed with <code>sizeof</code>).</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n\n#define COUNT 100000\n\ntypedef struct { int id; char customer[48]; int cents; int status; } Order;\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/malloc\\s*\\(|calloc\\s*\\(|static/.test(code), \"Allocate the arrays (heap or static: 100,000 orders is too big for the stack).\");\nassert(/sizeof\\s*\\(\\s*Order\\s*\\)|sizeof\\s*\\*\\s*\\w+/.test(code), \"Compute the bytes read with sizeof.\");\nassert(out.trim() === \"totals match: 49950000\\nAoS reads 6000000 bytes\\nSoA reads 400000 bytes\", \"Check the three lines.\");",
"h": "AoS bytes = COUNT * sizeof(Order) (each Order is 60 bytes); SoA bytes = COUNT * sizeof(int).",
"s": "#include <stdio.h>\n#include <stdlib.h>\n\n#define COUNT 100000\n\ntypedef struct { int id; char customer[48]; int cents; int status; } Order;\n\nint main(void) {\n    Order *aos = calloc(COUNT, sizeof *aos);\n    int *soa_cents = calloc(COUNT, sizeof *soa_cents);\n    if (!aos || !soa_cents) {\n        free(aos);\n        free(soa_cents);\n        return 1;\n    }\n    for (int i = 0; i < COUNT; i++) {\n        aos[i].id = i;\n        aos[i].cents = i % 1000;\n        soa_cents[i] = i % 1000;\n    }\n    long a = 0, b = 0;\n    for (int i = 0; i < COUNT; i++) a += aos[i].cents;\n    for (int i = 0; i < COUNT; i++) b += soa_cents[i];\n    if (a == b) printf(\"totals match: %ld\\n\", a);\n    printf(\"AoS reads %zu bytes\\n\", (size_t) COUNT * sizeof(Order));\n    printf(\"SoA reads %zu bytes\\n\", (size_t) COUNT * sizeof(int));\n    free(aos);\n    free(soa_cents);\n    return 0;\n}",
"deeper": "<p>The summing loop over the array of structs drags every customer name through the cache to read 4 useful bytes out of 60; the struct-of-arrays loop reads only what it needs, 15 times less memory traffic. Game engines (\"data-oriented design\") and analytical databases (columnar storage like Parquet, ClickHouse) are built on this idea.</p>\n<p><code>clock()</code> measures CPU time of the process; for wall-clock timing use <code>clock_gettime(CLOCK_MONOTONIC, ...)</code>. Always repeat measurements and use realistic data: tiny benchmarks lie.</p>\n<p>Ulrich Drepper's \"What Every Programmer Should Know About Memory\" is the deep reference on caches; it's long, and very much worth skimming.</p>",
"terms": [
[
"cache line",
"The 64-byte unit the CPU cache moves."
],
[
"locality",
"Accessing memory near recently accessed memory."
],
[
"array of structs",
"One array whose elements hold all fields."
],
[
"struct of arrays",
"One array per field."
],
[
"profiler",
"A tool showing where a program spends time."
]
],
"mistakes": [
"Optimising without measuring.",
"Micro-optimising an O(n²) algorithm.",
"Pointer-chasing structures for bulk scans."
],
"recap": [
"Memory is slow; caches love sequential access.",
"Layout data for how it's read.",
"Measure with timers and profilers.",
"Algorithms first, then memory, then micro-tweaks."
],
"qs": [
{
"q": "How many bytes is a typical CPU cache line?",
"w": "The unit of transfer.",
"a": "64"
},
{
"q": "What's sizeof(Order) for { int id; char customer[48]; int cents; int status; }?",
"w": "4 + 48 + 4 + 4, no padding needed.",
"a": "60"
},
{
"q": "Why is summing one field faster with a struct of arrays?",
"w": "Less memory traffic.",
"o": [
"Only the needed field's bytes pass through the cache",
"Structs can't be summed",
"Arrays use fewer instructions to index"
],
"a": 0
},
{
"q": "Which macOS tool profiles where a program spends time?",
"w": "Part of Xcode.",
"o": [
"Instruments",
"lldb",
"make"
],
"a": 0
},
{
"q": "Roughly how long does a main-memory access take compared with an L1 cache hit?",
"w": "~100 ns vs ~1 ns.",
"o": [
"About 100 times longer",
"About the same",
"About twice as long"
],
"a": 0
},
{
"q": "Who said \"premature optimization is the root of all evil\"?",
"w": "In a 1974 paper.",
"o": [
"Donald Knuth",
"Dennis Ritchie",
"Linus Torvalds"
],
"a": 0
}
],
"exOut": "same sums: yes\ncolumn order slower than row order: yes\n(times vary per machine; on your Mac try printing rows_ms and cols_ms)"
},
{
"t": "Processes and system calls",
"m": 12,
"b": "<p>The C standard library is portable; underneath, it calls the operating system through <strong>system calls</strong>. On macOS and Linux these follow <strong>POSIX</strong>:</p>\n<ul><li>Files at the lowest level: <code>open</code>, <code>read</code>, <code>write</code>, <code>close</code> with integer <strong>file descriptors</strong> (0 stdin, 1 stdout, 2 stderr). <code>fopen</code>/<code>printf</code> are buffered wrappers around these.</li><li>Processes: <code>getpid()</code>, <code>fork()</code> (duplicate the current process; returns 0 in the child and the child's id in the parent), <code>exec*()</code> (replace the process with another program), <code>waitpid()</code> (wait for a child and get its exit status).</li><li>Shells run commands with fork + exec + wait; <code>system(\"ls\")</code> wraps all three (convenient, but dangerous with untrusted input).</li><li>Include <code>&lt;unistd.h&gt;</code>; with <code>-std=c17</code> on Linux define <code>_POSIX_C_SOURCE 200809L</code> first to make POSIX functions visible (macOS shows them by default).</li></ul>",
"ex": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <sys/types.h>\n#include <sys/wait.h>\n\nint main(void) {\n    const char *msg = \"written with write(1, ...)\\n\";\n    write(STDOUT_FILENO, msg, strlen(msg));\n\n    fflush(stdout);                   /* flush before fork so buffered output isn't duplicated */\n    pid_t pid = fork();\n    if (pid < 0) {\n        perror(\"fork\");\n        return 1;\n    }\n    if (pid == 0) {                   /* child */\n        printf(\"child: computing a report\\n\");\n        fflush(stdout);\n        _exit(7);                     /* exit status 7 for the parent to collect */\n    }\n    int status = 0;\n    waitpid(pid, &status, 0);         /* parent waits, so the output order is predictable */\n    if (WIFEXITED(status)) printf(\"parent: child exited with status %d\\n\", WEXITSTATUS(status));\n    return 0;\n}",
"task": "<p>Use <code>fork</code> to compute in parallel: the child sums 1..1,000,000 and sums 1..500 in the parent. The child can't return a big number through the exit status (only 0–255), so have the child exit with <code>sum % 256</code> and print nothing; the parent prints its own sum, waits, and prints the child's status. Expected: <code>parent sum 125250</code>, <code>child status 32</code>. Remember <code>_POSIX_C_SOURCE</code> and <code>fflush</code> before forking.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/types.h>\n#include <sys/wait.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/#define\\s+_POSIX_C_SOURCE/.test(code), \"Define _POSIX_C_SOURCE before the includes.\");\nassert(/fork\\s*\\(\\s*\\)/.test(code) && /waitpid\\s*\\(/.test(code), \"Use fork and waitpid.\");\nassert(/WEXITSTATUS/.test(code), \"Read the child's status with WEXITSTATUS.\");\nassert(out.trim() === \"parent sum 125250\\nchild status 32\", \"Print parent sum 125250 then child status 32.\");",
"h": "In the child: long s = 0; for (long i = 1; i <= 1000000; i++) s += i; _exit((int) (s % 256));",
"s": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/types.h>\n#include <sys/wait.h>\n\nint main(void) {\n    fflush(stdout);\n    pid_t pid = fork();\n    if (pid < 0) {\n        perror(\"fork\");\n        return 1;\n    }\n    if (pid == 0) {\n        long s = 0;\n        for (long i = 1; i <= 1000000; i++) s += i;\n        _exit((int) (s % 256));\n    }\n    long p = 0;\n    for (long i = 1; i <= 500; i++) p += i;\n    printf(\"parent sum %ld\\n\", p);\n    int status = 0;\n    waitpid(pid, &status, 0);\n    if (WIFEXITED(status)) printf(\"child status %d\\n\", WEXITSTATUS(status));\n    return 0;\n}",
"deeper": "<p>Processes don't share memory: the child gets a copy (made lazily with copy-on-write), so it can't simply set a variable the parent reads. Real programs connect them with pipes (<code>pipe()</code>), files, sockets or shared memory. Threads (next lesson) share memory directly.</p>\n<p>Without the <code>fflush</code>, text sitting in stdout's buffer would be copied into the child and printed twice: a classic fork puzzle.</p>\n<p>Unix's fork/exec model (1970s) is elegant but awkward for some uses; <code>posix_spawn</code> combines the steps efficiently and is what many modern runtimes use to launch programs.</p>",
"terms": [
[
"system call",
"A request from a program to the operating system kernel."
],
[
"POSIX",
"The standard for Unix-like system interfaces (macOS, Linux)."
],
[
"file descriptor",
"A small integer naming an open file or stream."
],
[
"fork",
"Creates a copy of the current process."
],
[
"exec",
"Replaces the current process with a new program."
]
],
"mistakes": [
"Not flushing stdout before fork (duplicated output).",
"Forgetting to wait for children (\"zombie\" processes).",
"Calling system() with untrusted input."
],
"recap": [
"POSIX: open/read/write/close, fork/exec/waitpid.",
"fork returns 0 in the child, the child's pid in the parent.",
"Exit status 0–255 via waitpid.",
"Processes don't share memory."
],
"qs": [
{
"q": "What does fork() return in the child process?",
"w": "The parent gets the child's id.",
"a": "0"
},
{
"q": "Which file descriptor number is standard output?",
"w": "0 stdin, 2 stderr.",
"a": "1"
},
{
"q": "What range can a process exit status take on Unix?",
"w": "One byte.",
"o": [
"0 to 255",
"Any int",
"0 or 1"
],
"a": 0
},
{
"q": "Why flush stdout before fork?",
"w": "A classic puzzle.",
"o": [
"Buffered output would otherwise be copied into the child and printed twice",
"fork requires it",
"To speed up fork"
],
"a": 0
},
{
"q": "Which call replaces the current process with another program?",
"w": "Shells fork, then exec.",
"o": [
"exec (execv, execlp, ...)",
"fork",
"wait"
],
"a": 0
},
{
"q": "Do a parent and its forked child share ordinary variables?",
"w": "Use pipes or shared memory to communicate.",
"o": [
"No, each has its own copy",
"Yes"
],
"a": 0
}
],
"exOut": "written with write(1, ...)\nchild: computing a report\nparent: child exited with status 7"
},
{
"t": "Threads and mutexes",
"m": 14,
"b": "<p><strong>Threads</strong> run concurrently inside one process and share its memory. POSIX threads (pthreads) are the standard API on macOS and Linux:</p>\n<pre><code>pthread_t t;\npthread_create(&amp;t, NULL, worker, &amp;args);   // worker: void *worker(void *arg)\npthread_join(t, NULL);                     // wait for it to finish</code></pre>\n<ul><li>Shared data modified by several threads needs synchronisation, or you get a <strong>data race</strong> (undefined behaviour): <code>count++</code> is a read, an add and a write that can interleave and lose updates.</li><li>A <strong>mutex</strong> makes a section exclusive: <code>pthread_mutex_lock(&amp;m); count++; pthread_mutex_unlock(&amp;m);</code></li><li>C11 also offers <code>&lt;stdatomic.h&gt;</code> (<code>atomic_int</code>, <code>atomic_fetch_add</code>) for simple counters, and <code>&lt;threads.h&gt;</code> (not provided on macOS).</li><li>Best design: give each thread its own data and combine results after joining; share as little as possible.</li><li><strong>Deadlock</strong>: two threads each holding a lock the other needs. Avoid by always taking locks in the same order.</li><li>ThreadSanitizer (<code>-fsanitize=thread</code>) detects races.</li></ul>",
"ex": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <pthread.h>\n\n#define THREADS 4\n#define PER_THREAD 100000\n\nstatic long shared_total = 0;\nstatic pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;\n\ntypedef struct { int id; long local_sum; } Job;\n\nvoid *worker(void *arg) {\n    Job *job = arg;\n    for (int i = 0; i < PER_THREAD; i++) {\n        job->local_sum += 1;                 /* private: no lock needed */\n        pthread_mutex_lock(&lock);\n        shared_total += 1;                   /* shared: protected by the mutex */\n        pthread_mutex_unlock(&lock);\n    }\n    return NULL;\n}\n\nint main(void) {\n    pthread_t threads[THREADS];\n    Job jobs[THREADS];\n    for (int i = 0; i < THREADS; i++) {\n        jobs[i] = (Job){i, 0};\n        pthread_create(&threads[i], NULL, worker, &jobs[i]);\n    }\n    long combined = 0;\n    for (int i = 0; i < THREADS; i++) {\n        pthread_join(threads[i], NULL);\n        combined += jobs[i].local_sum;\n    }\n    printf(\"shared total %ld (mutex), combined local sums %ld (no sharing)\\n\", shared_total, combined);\n    return 0;\n}",
"task": "<p>Count the orders over $20 in a large array using 4 threads. Each thread gets a <code>Slice { const int *data; size_t start, end; long count; }</code> and counts its range into its own <code>count</code> field (no locks). Main creates the threads, joins them, and adds up the counts. The data is <code>cents[i] = (i * 37) % 5000</code> for 1,000,000 orders (allocate it on the heap). Print <code>4 threads counted 599800 big orders</code> and confirm with a single-threaded count: <code>matches: yes</code>.</p>",
"st": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <stdlib.h>\n#include <pthread.h>\n\n#define N 1000000\n#define THREADS 4\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/pthread_create\\s*\\(/.test(code) && /pthread_join\\s*\\(/.test(code), \"Use pthread_create and pthread_join.\");\nassert(/typedef\\s+struct\\s*\\{[^}]*start[^}]*end[^}]*count[^}]*\\}\\s*Slice/.test(code.replace(/\\n/g, \" \")), \"Define the Slice struct with start, end and count.\");\nassert(/malloc\\s*\\(|calloc\\s*\\(/.test(code) && /free\\s*\\(/.test(code), \"Allocate the data on the heap and free it.\");\nassert(out.trim() === \"4 threads counted 599800 big orders\\nmatches: yes\", \"Print 4 threads counted 599800 big orders then matches: yes.\");",
"h": "void *count_big(void *arg) { Slice *s = arg; for (size_t i = s->start; i < s->end; i++) if (s->data[i] > 2000) s->count++; return NULL; }",
"s": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <stdlib.h>\n#include <pthread.h>\n\n#define N 1000000\n#define THREADS 4\n\ntypedef struct {\n    const int *data;\n    size_t start, end;\n    long count;\n} Slice;\n\nvoid *count_big(void *arg) {\n    Slice *s = arg;\n    for (size_t i = s->start; i < s->end; i++) {\n        if (s->data[i] > 2000) s->count++;\n    }\n    return NULL;\n}\n\nint main(void) {\n    int *cents = malloc(N * sizeof *cents);\n    if (!cents) return 1;\n    for (size_t i = 0; i < N; i++) cents[i] = (int) ((i * 37) % 5000);\n    pthread_t t[THREADS];\n    Slice slices[THREADS];\n    size_t chunk = N / THREADS;\n    for (int k = 0; k < THREADS; k++) {\n        slices[k] = (Slice){cents, k * chunk, k == THREADS - 1 ? N : (k + 1) * chunk, 0};\n        pthread_create(&t[k], NULL, count_big, &slices[k]);\n    }\n    long total = 0;\n    for (int k = 0; k < THREADS; k++) {\n        pthread_join(t[k], NULL);\n        total += slices[k].count;\n    }\n    printf(\"%d threads counted %ld big orders\\n\", THREADS, total);\n    long check = 0;\n    for (size_t i = 0; i < N; i++) if (cents[i] > 2000) check++;\n    printf(\"matches: %s\\n\", total == check ? \"yes\" : \"no\");\n    free(cents);\n    return 0;\n}",
"deeper": "<p>Splitting data into independent slices and combining afterwards (\"map-reduce\" in miniature) needs no locks at all, so it scales almost perfectly with cores. Locks are for genuinely shared, changing state.</p>\n<p>Adjacent <code>count</code> fields in the <code>slices</code> array may share a cache line, so threads updating them slow each other down (\"false sharing\"). Counting into a local variable and storing it once at the end avoids it.</p>\n<p>Data races are undefined behaviour even when they \"only\" lose a count; with optimisation, the compiler may keep a shared variable in a register and never see other threads' updates. Use mutexes or atomics; never plain variables.</p>",
"terms": [
[
"thread",
"An independent flow of execution sharing the process's memory."
],
[
"data race",
"Unsynchronised concurrent access where at least one access writes."
],
[
"mutex",
"A lock allowing one thread at a time into a section."
],
[
"deadlock",
"Threads waiting forever for each other's locks."
],
[
"false sharing",
"Threads slowing each other by writing to the same cache line."
]
],
"mistakes": [
"Sharing a counter without a mutex or atomic.",
"Forgetting to join threads before using their results.",
"Taking locks in inconsistent orders (deadlock)."
],
"recap": [
"pthread_create / pthread_join.",
"Mutexes protect shared data; atomics for simple counters.",
"Prefer per-thread data combined after joining.",
"fsanitize=thread finds races."
],
"qs": [
{
"q": "What does pthread_join do?",
"w": "Then its results are safe to read.",
"o": [
"Waits for a thread to finish",
"Starts a thread",
"Locks a mutex"
],
"a": 0
},
{
"q": "What's a data race?",
"w": "Undefined behaviour.",
"o": [
"Unsynchronised concurrent access to the same memory where one access writes",
"Two threads finishing at the same time",
"A slow mutex"
],
"a": 0
},
{
"q": "Which sanitizer detects data races?",
"w": "TSan.",
"a": [
"-fsanitize=thread",
"ThreadSanitizer"
]
},
{
"q": "How do you avoid deadlocks with multiple locks?",
"w": "Consistent ordering.",
"o": [
"Always acquire them in the same order",
"Use more locks",
"Never unlock"
],
"a": 0
},
{
"q": "Why do per-thread counts need no locks?",
"w": "Nothing is shared while running.",
"o": [
"Each thread writes only its own memory",
"Threads can't write memory",
"Counts are atomic automatically"
],
"a": 0
},
{
"q": "What's the term for threads slowing each other by writing to the same cache line?",
"w": "Pad or use locals.",
"a": "false sharing"
}
],
"exOut": "shared total 400000 (mutex), combined local sums 400000 (no sharing)"
},
{
"t": "Secure coding in C",
"m": 14,
"b": "<p>C programs face hostile input from files, networks and users. The most important rules (from the CERT C Coding Standard and decades of exploits):</p>\n<ul><li><strong>Bound every copy</strong>: <code>snprintf</code>, explicit lengths, never <code>gets</code>, <code>strcpy</code> or unbounded <code>%s</code> in scanf.</li><li><strong>Check sizes for overflow</strong> before allocating: <code>count * size</code> can wrap to a small number, then a large copy overflows the small buffer. Use <code>calloc</code> or check <code>count &gt; SIZE_MAX / size</code>.</li><li><strong>Validate all input</strong>: lengths, ranges, formats; reject rather than \"fix\".</li><li><strong>Never use untrusted data as a format string</strong>: <code>printf(\"%s\", s)</code>, not <code>printf(s)</code>.</li><li><strong>Don't build shell commands or SQL from input</strong> (injection). Use <code>execv</code> with an argument array, and parameterised SQL queries.</li><li><strong>Clear secrets</strong> (passwords, keys) after use with a function the compiler won't optimise away (<code>memset_s</code>, <code>explicit_bzero</code>).</li><li><strong>Compile defensively</strong>: <code>-Wall -Wextra -Werror</code>, <code>-D_FORTIFY_SOURCE=2</code>, stack protectors, sanitizers and fuzzing in testing.</li></ul>",
"ex": "#define _POSIX_C_SOURCE 200809L   /* strnlen is POSIX; macOS shows it by default */\n#include <stdio.h>\n#include <stdlib.h>\n#include <stdint.h>\n#include <string.h>\n\nvoid *alloc_array(size_t count, size_t size) {\n    if (size != 0 && count > SIZE_MAX / size) return NULL;   /* count * size would overflow */\n    return malloc(count * size);\n}\n\nint safe_greeting(char *out, size_t outsz, const char *untrusted_name) {\n    size_t n = strnlen(untrusted_name, 64);\n    if (n == 0 || n == 64) return -1;                       /* empty or suspiciously long */\n    for (size_t i = 0; i < n; i++) {\n        char c = untrusted_name[i];\n        if (!((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || c == ' ' || c == '-')) return -1;\n    }\n    int w = snprintf(out, outsz, \"Hello, %s!\", untrusted_name);\n    return (w < 0 || (size_t) w >= outsz) ? -1 : 0;\n}\n\nint main(void) {\n    void *ok = alloc_array(1000, sizeof(int));\n    void *bad = alloc_array(SIZE_MAX / 2, 4);\n    printf(\"normal allocation: %s, overflowing allocation: %s\\n\", ok ? \"ok\" : \"refused\", bad ? \"ok\" : \"refused\");\n    free(ok);\n    char buf[32];\n    const char *names[] = {\"Nigel\", \"%s%s%s%n\", \"Robert'); DROP TABLE orders;--\", \"Ana-Maria\"};\n    for (int i = 0; i < 4; i++) {\n        if (safe_greeting(buf, sizeof buf, names[i]) == 0) printf(\"%s\\n\", buf);\n        else printf(\"rejected input #%d\\n\", i + 1);\n    }\n    return 0;\n}",
"task": "<p>Write <code>char *repeat_label(const char *label, size_t times)</code> that returns a newly allocated string of the label repeated <code>times</code> times, which must refuse (return NULL) when the label is longer than 32 characters (use <code>strnlen</code>), when <code>times</code> is 0, or when <code>len * times + 1</code> would overflow <code>size_t</code> (check before multiplying). Print <code>ab-ab-ab-</code> for (\"ab-\", 3), then <code>refused</code> for a 40-character label, for times 0, and for times <code>SIZE_MAX / 2</code>.</p>",
"st": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <stdlib.h>\n#include <stdint.h>\n#include <string.h>\n\nint main(void) {\n    char long_label[41];\n    memset(long_label, 'x', 40);\n    long_label[40] = '\\0';\n\n    return 0;\n}",
"ck": "assert(/char\\s*\\*\\s*repeat_label\\s*\\(\\s*const\\s+char\\s*\\*\\s*label\\s*,\\s*size_t\\s+times\\s*\\)/.test(code), \"Write char *repeat_label(const char *label, size_t times).\");\nassert(/strnlen\\s*\\(/.test(code), \"Measure the label with strnlen.\");\nassert(/SIZE_MAX/.test(code), \"Check for overflow against SIZE_MAX before multiplying.\");\nassert(/free\\s*\\(/.test(code), \"Free the result.\");\nassert(out.trim() === \"ab-ab-ab-\\nrefused\\nrefused\\nrefused\", \"Print ab-ab-ab- then refused three times.\");",
"h": "if (times == 0 || len == 0 || len > 32 || times > (SIZE_MAX - 1) / len) return NULL;",
"s": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <stdlib.h>\n#include <stdint.h>\n#include <string.h>\n\nchar *repeat_label(const char *label, size_t times) {\n    size_t len = strnlen(label, 33);\n    if (len == 0 || len > 32 || times == 0) return NULL;\n    if (times > (SIZE_MAX - 1) / len) return NULL;\n    char *out = malloc(len * times + 1);\n    if (!out) return NULL;\n    for (size_t i = 0; i < times; i++) memcpy(out + i * len, label, len);\n    out[len * times] = '\\0';\n    return out;\n}\n\nint main(void) {\n    char long_label[41];\n    memset(long_label, 'x', 40);\n    long_label[40] = '\\0';\n    char *r = repeat_label(\"ab-\", 3);\n    printf(\"%s\\n\", r ? r : \"refused\");\n    free(r);\n    const char *labels[] = {long_label, \"ab\", \"ab\"};\n    size_t times[] = {2, 0, SIZE_MAX / 2};\n    for (int i = 0; i < 3; i++) {\n        char *x = repeat_label(labels[i], times[i]);\n        printf(\"%s\\n\", x ? x : \"refused\");\n        free(x);\n    }\n    return 0;\n}",
"deeper": "<p>Integer overflow in allocation sizes has caused real exploits in image decoders, font renderers and network stacks: a crafted file declares a huge count, the multiplication wraps to a tiny buffer, and the decoder writes past it. That's why <code>calloc</code> checks the multiplication and why newer code uses <code>reallocarray</code> (BSD/glibc) or C23's checked arithmetic.</p>\n<p>The \"Robert'); DROP TABLE\" name is xkcd's \"Little Bobby Tables\": a reminder that input must never be pasted into SQL. In C, SQLite's <code>sqlite3_bind_text</code> passes values separately from the query.</p>\n<p>Defence in depth: modern macOS adds stack canaries, address space layout randomisation, non-executable memory and pointer authentication on Apple Silicon, so a single overflow is much harder to exploit, but the bug is still yours to prevent.</p>",
"terms": [
[
"injection",
"Untrusted input interpreted as code or commands."
],
[
"integer overflow in sizes",
"A wrapped size calculation leading to a too-small buffer."
],
[
"format string attack",
"Untrusted data used as a printf format."
],
[
"defence in depth",
"Several independent layers of protection."
],
[
"CERT C",
"A coding standard of secure C rules."
]
],
"mistakes": [
"Multiplying sizes without overflow checks.",
"Building shell commands or SQL with string formatting.",
"Trusting lengths and counts from files or the network."
],
"recap": [
"Bound copies; validate everything.",
"Check count * size before allocating.",
"No untrusted format strings, shells or SQL.",
"Warnings, sanitizers, fuzzing, hardening flags."
],
"qs": [
{
"q": "Why check count > SIZE_MAX / size before malloc(count * size)?",
"w": "Allocation-size overflow.",
"o": [
"The multiplication could wrap around to a small number",
"malloc can't take large sizes",
"Division is faster than multiplication"
],
"a": 0
},
{
"q": "Which is the safe way to print a user-supplied string?",
"w": "Never use it as the format.",
"o": [
"printf(\"%s\", s)",
"printf(s)",
"puts(&s)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "strnlen never reads past the limit.",
"p": 1,
"c": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <string.h>\nint main(void) {\n    printf(\"%zu %zu\\n\", strnlen(\"delivery\", 4), strnlen(\"go\", 4));\n    return 0;\n}",
"a": "4 2"
},
{
"q": "Which attack does xkcd's \"Little Bobby Tables\" illustrate?",
"w": "Input pasted into a query.",
"o": [
"SQL injection",
"Buffer overflow",
"Race condition"
],
"a": 0
},
{
"q": "Which compiler flag enables extra runtime checks in string functions with glibc?",
"w": "Plus -O1 or higher.",
"a": "-D_FORTIFY_SOURCE=2"
},
{
"q": "Which standard catalogues secure C coding rules?",
"w": "From Carnegie Mellon's SEI.",
"o": [
"CERT C",
"POSIX",
"C17"
],
"a": 0
}
],
"exOut": "normal allocation: ok, overflowing allocation: refused\nHello, Nigel!\nrejected input #2\nrejected input #3\nHello, Ana-Maria!"
},
{
"t": "Capstone: a point-of-sale ledger",
"m": 60,
"project": true,
"b": "<p>Your capstone combines the course in the kind of component a real store system needs: a transaction ledger. Requirements:</p>\n<ul><li><strong>Opaque API</strong> (header section above <code>main</code>, implementation after): <code>Ledger *ledger_create(void)</code>, <code>void ledger_destroy(Ledger *)</code>, <code>LStatus ledger_record(Ledger *, const char *line)</code>, <code>long ledger_balance(const Ledger *)</code>, <code>LStatus ledger_save(const Ledger *, const char *path)</code>, <code>LStatus ledger_load(Ledger *, const char *path)</code>, <code>void ledger_report(const Ledger *)</code>, and <code>const char *lstatus_text(LStatus)</code>.</li><li><strong>Transactions</strong> are text lines <code>TYPE|SKU|QTY|CENTS</code>, TYPE being <code>SALE</code>, <code>REFUND</code> or <code>VOID</code> (a void cancels the most recent sale of that SKU). Parse with bounded, validated code (<code>strtol</code>, length checks); return <code>L_BAD_FORMAT</code>, <code>L_BAD_NUMBER</code>, <code>L_NO_SALE</code> (refund larger than that SKU's sales, or nothing to void) or <code>L_OK</code>, leaving the ledger untouched on error.</li><li><strong>Storage</strong>: a growable array of transaction structs (safe realloc), plus per-SKU totals in a small chained hash table.</li><li><strong>Persistence</strong>: save writes one line per accepted transaction; load reads them back into a fresh ledger (goto-cleanup for the file).</li><li><strong>Self-test</strong>: after loading, the reloaded balance must equal the original (<code>EXPECT</code>-style check).</li></ul>\n<p>The demo must print:</p>\n<pre><code>SALE|PB-12|2|449: ok\nSALE|OAT-1|1|389: ok\nREFUND|PB-12|1|449: ok\nSALE|TEA-9|x|349: bad number\nREFUND|MLK-2|1|389: no matching sale\nSALE|TEA-9|3|349: ok\nVOID|OAT-1|1|389: ok\nSALEPB-12: bad format\nPB-12      1 sold   $4.49\nTEA-9      3 sold   $10.47\nBalance: $14.96 (3 transactions)\nReloaded balance $14.96: self-test passed</code></pre>",
"ex": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char *line = \"SALE|PB-12|2|449\";\n    char fields[4][16];\n    const char *p = line;\n    int n = 0;\n    while (n < 4) {\n        size_t len = strcspn(p, \"|\");\n        if (len >= sizeof fields[0]) break;\n        snprintf(fields[n++], sizeof fields[0], \"%.*s\", (int) len, p);\n        if (p[len] == '\\0') break;\n        p += len + 1;\n    }\n    printf(\"%d fields: %s / %s / %s / %s\\n\", n, fields[0], fields[1], fields[2], fields[3]);\n    return 0;\n}",
"task": "<p>Build the ledger so the demo prints the expected output.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <errno.h>\n#include <stdbool.h>\n\n/* ===== ledger.h ===== */\n// typedef struct Ledger Ledger; LStatus enum; prototypes\n\nint main(void) {\n    const char *lines[] = {\n        \"SALE|PB-12|2|449\", \"SALE|OAT-1|1|389\", \"REFUND|PB-12|1|449\", \"SALE|TEA-9|x|349\",\n        \"REFUND|MLK-2|1|389\", \"SALE|TEA-9|3|349\", \"VOID|OAT-1|1|389\", \"SALEPB-12\",\n    };\n    Ledger *l = ledger_create();\n    if (!l) return 1;\n    for (size_t i = 0; i < sizeof lines / sizeof lines[0]; i++)\n        printf(\"%s: %s\\n\", lines[i], lstatus_text(ledger_record(l, lines[i])));\n    ledger_report(l);\n    if (ledger_save(l, \"ledger.txt\") != L_OK) { ledger_destroy(l); return 1; }\n    Ledger *copy = ledger_create();\n    if (!copy || ledger_load(copy, \"ledger.txt\") != L_OK) { ledger_destroy(l); ledger_destroy(copy); return 1; }\n    long a = ledger_balance(l), b = ledger_balance(copy);\n    printf(\"Reloaded balance $%ld.%02ld: self-test %s\\n\", b / 100, b % 100, a == b ? \"passed\" : \"FAILED\");\n    ledger_destroy(l);\n    ledger_destroy(copy);\n    remove(\"ledger.txt\");\n    return 0;\n}\n\n/* ===== ledger.c ===== */",
"ck": "assert(/typedef\\s+struct\\s+Ledger\\s+Ledger\\s*;/.test(code), \"Declare the opaque type typedef struct Ledger Ledger;\");\nassert(code.search(/struct\\s+Ledger\\s*\\{/) > code.indexOf(\"int main\"), \"Define struct Ledger after main.\");\nassert(/strtol\\s*\\(/.test(code) && /realloc\\s*\\(/.test(code), \"Validate with strtol and grow with realloc.\");\nassert(/fopen\\s*\\(/.test(code) && /fgets\\s*\\(/.test(code) && /goto\\s+\\w+/.test(code), \"Save and load with fopen/fgets using goto cleanup.\");\nassert(/->next/.test(code), \"Keep per-SKU totals in a chained hash table.\");\nassert(out.trim() === \"SALE|PB-12|2|449: ok\\nSALE|OAT-1|1|389: ok\\nREFUND|PB-12|1|449: ok\\nSALE|TEA-9|x|349: bad number\\nREFUND|MLK-2|1|389: no matching sale\\nSALE|TEA-9|3|349: ok\\nVOID|OAT-1|1|389: ok\\nSALEPB-12: bad format\\nPB-12      1 sold   $4.49\\nTEA-9      3 sold   $10.47\\nBalance: $14.96 (3 transactions)\\nReloaded balance $14.96: self-test passed\", \"Check the output line by line.\");",
"h": "Record a VOID as removing the last matching SALE from the array (memmove) and subtracting it from the SKU totals; a REFUND is stored as a transaction with negative quantity. The report lists SKUs with non-zero units in alphabetical order.",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <errno.h>\n#include <stdbool.h>\n\n/* ===== ledger.h ===== */\ntypedef struct Ledger Ledger;\ntypedef enum { L_OK, L_BAD_FORMAT, L_BAD_NUMBER, L_NO_SALE, L_IO, L_MEMORY } LStatus;\nLedger *ledger_create(void);\nvoid ledger_destroy(Ledger *l);\nLStatus ledger_record(Ledger *l, const char *line);\nlong ledger_balance(const Ledger *l);\nLStatus ledger_save(const Ledger *l, const char *path);\nLStatus ledger_load(Ledger *l, const char *path);\nvoid ledger_report(const Ledger *l);\nconst char *lstatus_text(LStatus s);\n\nint main(void) {\n    const char *lines[] = {\n        \"SALE|PB-12|2|449\", \"SALE|OAT-1|1|389\", \"REFUND|PB-12|1|449\", \"SALE|TEA-9|x|349\",\n        \"REFUND|MLK-2|1|389\", \"SALE|TEA-9|3|349\", \"VOID|OAT-1|1|389\", \"SALEPB-12\",\n    };\n    Ledger *l = ledger_create();\n    if (!l) return 1;\n    for (size_t i = 0; i < sizeof lines / sizeof lines[0]; i++)\n        printf(\"%s: %s\\n\", lines[i], lstatus_text(ledger_record(l, lines[i])));\n    ledger_report(l);\n    if (ledger_save(l, \"ledger.txt\") != L_OK) { ledger_destroy(l); return 1; }\n    Ledger *copy = ledger_create();\n    if (!copy || ledger_load(copy, \"ledger.txt\") != L_OK) { ledger_destroy(l); ledger_destroy(copy); return 1; }\n    long a = ledger_balance(l), b = ledger_balance(copy);\n    printf(\"Reloaded balance $%ld.%02ld: self-test %s\\n\", b / 100, b % 100, a == b ? \"passed\" : \"FAILED\");\n    ledger_destroy(l);\n    ledger_destroy(copy);\n    remove(\"ledger.txt\");\n    return 0;\n}\n\n/* ===== ledger.c ===== */\n#define NBUCKETS 16\n#define SKU_MAX 12\n\ntypedef enum { T_SALE, T_REFUND } TType;\ntypedef struct { TType type; char sku[SKU_MAX]; long qty; long cents; } Txn;\ntypedef struct SkuTotal { char sku[SKU_MAX]; long units; long cents; struct SkuTotal *next; } SkuTotal;\n\nstruct Ledger {\n    Txn *txns;\n    size_t count, cap;\n    SkuTotal *buckets[NBUCKETS];\n};\n\nstatic const char *const STATUS_TEXT[] = {\n    [L_OK] = \"ok\", [L_BAD_FORMAT] = \"bad format\", [L_BAD_NUMBER] = \"bad number\",\n    [L_NO_SALE] = \"no matching sale\", [L_IO] = \"file error\", [L_MEMORY] = \"out of memory\",\n};\n\nconst char *lstatus_text(LStatus s) { return STATUS_TEXT[s]; }\n\nstatic unsigned long hash(const char *s) {\n    unsigned long h = 5381;\n    for (; *s; s++) h = h * 33 + (unsigned char) *s;\n    return h;\n}\n\nstatic SkuTotal *find_total(const Ledger *l, const char *sku) {\n    for (SkuTotal *t = l->buckets[hash(sku) % NBUCKETS]; t; t = t->next)\n        if (strcmp(t->sku, sku) == 0) return t;\n    return NULL;\n}\n\nstatic SkuTotal *get_total(Ledger *l, const char *sku) {\n    SkuTotal *t = find_total(l, sku);\n    if (t) return t;\n    t = calloc(1, sizeof *t);\n    if (!t) return NULL;\n    snprintf(t->sku, sizeof t->sku, \"%s\", sku);\n    unsigned long b = hash(sku) % NBUCKETS;\n    t->next = l->buckets[b];\n    l->buckets[b] = t;\n    return t;\n}\n\nLedger *ledger_create(void) { return calloc(1, sizeof(Ledger)); }\n\nvoid ledger_destroy(Ledger *l) {\n    if (!l) return;\n    for (int b = 0; b < NBUCKETS; b++) {\n        SkuTotal *t = l->buckets[b];\n        while (t) {\n            SkuTotal *next = t->next;\n            free(t);\n            t = next;\n        }\n    }\n    free(l->txns);\n    free(l);\n}\n\nstatic bool parse_long(const char *s, long lo, long hi, long *out) {\n    char *end;\n    errno = 0;\n    long v = strtol(s, &end, 10);\n    if (end == s || *end != '\\0' || errno == ERANGE || v < lo || v > hi) return false;\n    *out = v;\n    return true;\n}\n\nstatic LStatus push_txn(Ledger *l, Txn t) {\n    if (l->count == l->cap) {\n        size_t nc = l->cap ? l->cap * 2 : 8;\n        Txn *tmp = realloc(l->txns, nc * sizeof *tmp);\n        if (!tmp) return L_MEMORY;\n        l->txns = tmp;\n        l->cap = nc;\n    }\n    l->txns[l->count++] = t;\n    return L_OK;\n}\n\nLStatus ledger_record(Ledger *l, const char *line) {\n    char f[4][16];\n    int n = 0;\n    const char *p = line;\n    while (n < 4) {\n        size_t len = strcspn(p, \"|\");\n        if (len >= sizeof f[0]) return L_BAD_FORMAT;\n        snprintf(f[n++], sizeof f[0], \"%.*s\", (int) len, p);\n        if (p[len] == '\\0') break;\n        p += len + 1;\n    }\n    if (n != 4 || f[1][0] == '\\0' || strlen(f[1]) >= SKU_MAX) return L_BAD_FORMAT;\n    long qty, cents;\n    if (!parse_long(f[2], 1, 999, &qty) || !parse_long(f[3], 0, 1000000, &cents)) return L_BAD_NUMBER;\n\n    if (strcmp(f[0], \"SALE\") == 0) {\n        Txn t = {T_SALE, \"\", qty, cents};\n        snprintf(t.sku, sizeof t.sku, \"%s\", f[1]);\n        SkuTotal *tot = get_total(l, f[1]);\n        if (!tot) return L_MEMORY;\n        LStatus st = push_txn(l, t);\n        if (st != L_OK) return st;\n        tot->units += qty;\n        tot->cents += qty * cents;\n        return L_OK;\n    }\n    if (strcmp(f[0], \"REFUND\") == 0) {\n        SkuTotal *tot = find_total(l, f[1]);\n        if (!tot || tot->units < qty) return L_NO_SALE;\n        Txn t = {T_REFUND, \"\", -qty, cents};\n        snprintf(t.sku, sizeof t.sku, \"%s\", f[1]);\n        LStatus st = push_txn(l, t);\n        if (st != L_OK) return st;\n        tot->units -= qty;\n        tot->cents -= qty * cents;\n        return L_OK;\n    }\n    if (strcmp(f[0], \"VOID\") == 0) {\n        for (size_t i = l->count; i-- > 0;) {\n            Txn *t = &l->txns[i];\n            if (t->type == T_SALE && strcmp(t->sku, f[1]) == 0) {\n                SkuTotal *tot = find_total(l, f[1]);\n                if (tot) {\n                    tot->units -= t->qty;\n                    tot->cents -= t->qty * t->cents;\n                }\n                memmove(&l->txns[i], &l->txns[i + 1], (l->count - i - 1) * sizeof *l->txns);\n                l->count--;\n                return L_OK;\n            }\n        }\n        return L_NO_SALE;\n    }\n    return L_BAD_FORMAT;\n}\n\nlong ledger_balance(const Ledger *l) {\n    long total = 0;\n    for (size_t i = 0; i < l->count; i++) total += l->txns[i].qty * l->txns[i].cents;\n    return total;\n}\n\nstatic int cmp_total(const void *a, const void *b) {\n    return strcmp((*(const SkuTotal *const *) a)->sku, (*(const SkuTotal *const *) b)->sku);\n}\n\nvoid ledger_report(const Ledger *l) {\n    const SkuTotal *list[64];\n    size_t n = 0;\n    for (int b = 0; b < NBUCKETS; b++)\n        for (const SkuTotal *t = l->buckets[b]; t && n < 64; t = t->next)\n            if (t->units != 0) list[n++] = t;\n    qsort(list, n, sizeof list[0], cmp_total);\n    for (size_t i = 0; i < n; i++)\n        printf(\"%-10s %ld sold   $%ld.%02ld\\n\", list[i]->sku, list[i]->units, list[i]->cents / 100, list[i]->cents % 100);\n    long bal = ledger_balance(l);\n    printf(\"Balance: $%ld.%02ld (%zu transactions)\\n\", bal / 100, bal % 100, l->count);\n}\n\nLStatus ledger_save(const Ledger *l, const char *path) {\n    FILE *f = fopen(path, \"w\");\n    if (!f) return L_IO;\n    for (size_t i = 0; i < l->count; i++) {\n        const Txn *t = &l->txns[i];\n        fprintf(f, \"%s|%s|%ld|%ld\\n\", t->type == T_SALE ? \"SALE\" : \"REFUND\", t->sku, t->qty < 0 ? -t->qty : t->qty, t->cents);\n    }\n    return fclose(f) == 0 ? L_OK : L_IO;\n}\n\nLStatus ledger_load(Ledger *l, const char *path) {\n    LStatus rc = L_IO;\n    FILE *f = fopen(path, \"r\");\n    if (!f) goto out;\n    char line[128];\n    while (fgets(line, sizeof line, f)) {\n        line[strcspn(line, \"\\r\\n\")] = '\\0';\n        if (line[0] == '\\0') continue;\n        rc = ledger_record(l, line);\n        if (rc != L_OK) goto close_file;\n    }\n    rc = L_OK;\nclose_file:\n    fclose(f);\nout:\n    return rc;\n}",
"deeper": "<p>Saving only accepted transactions and rebuilding totals by replaying them on load is <strong>event sourcing</strong> in miniature: the log is the source of truth, and every derived number (per-SKU totals, the balance) can be recomputed and checked, which is exactly what the self-test does.</p>\n<p>In a production system this would be split into <code>ledger.h</code>/<code>ledger.c</code> with a Makefile, unit tests for each status code, fuzzing of <code>ledger_record</code> (it parses untrusted text), and atomic file saves (write to a temporary file, then <code>rename</code>, so a crash never leaves half a ledger).</p>\n<p>Money is integer cents end to end, every string copy is bounded, every allocation is checked, and errors leave the ledger untouched. Those four habits are most of what separates robust C from fragile C.</p>",
"terms": [
[
"event sourcing",
"Storing every change and deriving state by replaying them."
],
[
"atomic save",
"Writing to a temporary file and renaming it into place."
],
[
"replay",
"Rebuilding state by re-applying recorded events."
]
],
"mistakes": [
"Updating totals before validation succeeds.",
"Saving derived totals instead of the transactions they come from.",
"Partially written files after a crash (use write-then-rename)."
],
"recap": [
"Opaque API with status codes.",
"Bounded parsing and validation.",
"Growable array + hash table.",
"Save/load with replay and a self-test."
],
"mac": "<p>Make it a real project on your Mac: split into <code>ledger.h</code>, <code>ledger.c</code>, <code>main.c</code> and <code>test_ledger.c</code>, write a Makefile with <code>all</code>, <code>test</code> and <code>clean</code> targets, build tests with <code>-g -fsanitize=address,undefined</code>, and put it on GitHub. It's a portfolio piece that shows you can write safe, structured C.</p>",
"qs": [
{
"q": "What's 2 × 449 − 449 + 3 × 349 in cents?",
"w": "$14.96.",
"a": "1496"
},
{
"q": "Why is the ledger left untouched when a line fails validation?",
"w": "Strong guarantee.",
"o": [
"Totals and transactions are only updated after every check passes",
"The ledger is read-only",
"Errors are ignored"
],
"a": 0
},
{
"q": "What does replaying the saved transactions into a new ledger verify?",
"w": "The self-test.",
"o": [
"That the saved log reproduces the same balance",
"That the file is encrypted",
"That malloc works"
],
"a": 0
},
{
"q": "What's printed?",
"w": "No separator found: the whole length.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    printf(\"%zu\\n\", strcspn(\"SALEPB-12\", \"|\"));\n    return 0;\n}",
"a": "9"
},
{
"q": "Which technique prevents a half-written ledger file after a crash?",
"w": "Atomic save.",
"o": [
"Write a temporary file and rename it into place",
"Write faster",
"Use binary mode"
],
"a": 0
},
{
"q": "What's the architecture where state is rebuilt from a log of changes?",
"w": "The log is the truth.",
"a": "event sourcing"
}
],
"exOut": "4 fields: SALE / PB-12 / 2 / 449"
}
],
"predict": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { size_t n; int v[]; } Arr;\nint main(void) {\n    printf(\"%zu\\n\", sizeof(Arr));\n    return 0;\n}",
"o": [
"8",
"16"
],
"a": "8",
"why": "The flexible array adds nothing to sizeof."
},
{
"c": "#include <stdio.h>\ntypedef enum { OK, FAIL } St;\nSt check(int x, int *out) { if (x < 0) return FAIL; *out = x * 2; return OK; }\nint main(void) {\n    int r = -1;\n    St s = check(-3, &r);\n    printf(\"%d %d\\n\", s, r);\n    return 0;\n}",
"o": [
"1 -1",
"0 -6"
],
"a": "1 -1",
"why": "Output untouched on failure."
},
{
"c": "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    size_t big = SIZE_MAX / 2 + 1;\n    printf(\"%d\\n\", big * 2 == 0);\n    return 0;\n}",
"o": [
"1",
"0"
],
"a": "1",
"why": "size_t wraps around to 0."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char buf[8];\n    int n = snprintf(buf, sizeof buf, \"%s\", \"point-of-sale\");\n    printf(\"%s %d\\n\", buf, n);\n    return 0;\n}",
"o": [
"point-o 13",
"point-of 13"
],
"a": "point-o 13",
"why": "Seven characters plus the terminator."
},
{
"c": "#include <stdio.h>\n#define EXPECT(c) do { if (!(c)) printf(\"FAIL: %s\\n\", #c); } while (0)\nint main(void) {\n    int total = 10;\n    EXPECT(total == 10);\n    EXPECT(total > 20);\n    return 0;\n}",
"o": [
"FAIL: total > 20",
"FAIL: total == 10"
],
"a": "FAIL: total > 20",
"why": "Only the false condition prints."
},
{
"c": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <unistd.h>\n#include <sys/wait.h>\nint main(void) {\n    fflush(stdout);\n    pid_t p = fork();\n    if (p == 0) _exit(3);\n    int st;\n    waitpid(p, &st, 0);\n    printf(\"%d\\n\", WEXITSTATUS(st) * 2);\n    return 0;\n}",
"o": [
"6",
"3",
"0"
],
"a": "6",
"why": "The child exits with 3."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    long cents = -1496;\n    printf(\"%ld.%02ld\\n\", cents / 100, cents % 100);\n    return 0;\n}",
"o": [
"-14.-96",
"-14.96"
],
"a": "-14.-96",
"why": "Negative remainders: format negatives explicitly."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    printf(\"%d\\n\", strcmp(\"SALE\", \"SALES\") < 0);\n    return 0;\n}",
"o": [
"1",
"0"
],
"a": "1",
"why": "The shorter prefix sorts first."
},
{
"c": "#include <stdio.h>\ntypedef struct { char sku[8]; long qty; } T;\nint main(void) {\n    T a[3] = {{\"A\", 1}, {\"B\", 2}, {\"C\", 3}};\n    T *last = &a[2];\n    printf(\"%s %ld %td\\n\", last->sku, last->qty, last - a);\n    return 0;\n}",
"o": [
"C 3 2",
"C 3 3"
],
"a": "C 3 2",
"why": "Index 2."
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    char *end;\n    long v = strtol(\"999x\", &end, 10);\n    printf(\"%ld %c\\n\", v, *end);\n    return 0;\n}",
"o": [
"999 x",
"0 9"
],
"a": "999 x",
"why": "Stops at the x."
}
],
"bugs": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\n#include <stdint.h>\n#include <string.h>\nint main(void) {\n    size_t count = SIZE_MAX / 4 + 2;\n    int *a = malloc(count * sizeof *a);\n    printf(\"%s\\n\", a ? \"allocated\" : \"refused\");\n    free(a);\n    return 0;\n}",
"o": "refused",
"tip": "count * sizeof *a wraps to a small size, so malloc may succeed with a tiny block. Check for overflow first (or use calloc).",
"fix": "#include <stdio.h>\n#include <stdlib.h>\n#include <stdint.h>\n#include <string.h>\nint main(void) {\n    size_t count = SIZE_MAX / 4 + 2;\n    int *a = NULL;\n    if (count <= SIZE_MAX / sizeof *a) a = malloc(count * sizeof *a);\n    printf(\"%s\\n\", a ? \"allocated\" : \"refused\");\n    free(a);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    const char *user_note = \"50%s off\";\n    printf(\"Note: \");\n    printf(user_note);\n    printf(\"\\n\");\n    return 0;\n}",
"o": "Note: 50%s off",
"tip": "The user text is used as a format string (%s reads garbage). Print it with \"%s\".",
"fix": "#include <stdio.h>\nint main(void) {\n    const char *user_note = \"50%s off\";\n    printf(\"Note: %s\\n\", user_note);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\ntypedef enum { OK, FAIL } St;\nSt withdraw(long *balance, long amount) {\n    *balance -= amount;\n    if (*balance < 0) return FAIL;\n    return OK;\n}\nint main(void) {\n    long b = 100;\n    St s = withdraw(&b, 250);\n    printf(\"%s, balance %ld\\n\", s == OK ? \"ok\" : \"declined\", b);\n    return 0;\n}",
"o": "declined, balance 100",
"tip": "The balance is changed before the check, so a failed withdrawal still takes the money. Validate first.",
"fix": "#include <stdio.h>\ntypedef enum { OK, FAIL } St;\nSt withdraw(long *balance, long amount) {\n    if (amount > *balance) return FAIL;\n    *balance -= amount;\n    return OK;\n}\nint main(void) {\n    long b = 100;\n    St s = withdraw(&b, 250);\n    printf(\"%s, balance %ld\\n\", s == OK ? \"ok\" : \"declined\", b);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\ntypedef enum { ST_OK, ST_EMPTY, ST_TOO_LONG } Status;\nstatic const char *const MSG[] = {\"ok\", \"empty input\", \"too long\"};\nStatus check(const char *s) {\n    if (s[0] == '\\0') return ST_EMPTY;\n    int n = 0;\n    while (s[n]) n++;\n    return n > 8 ? ST_TOO_LONG : ST_OK;\n}\nint main(void) {\n    const char *in[] = {\"PB-12\", \"\", \"SUPERLONGSKU\"};\n    for (int i = 0; i < 3; i++) {\n        Status st = check(in[i]);\n        printf(\"'%s': %s\\n\", in[i], st == ST_OK ? MSG[0] : MSG[st - 1]);\n    }\n    return 0;\n}",
"o": "'PB-12': ok\n'': empty input\n'SUPERLONGSKU': too long",
"tip": "MSG[st - 1] shifts every message by one. Index the table by the status itself (designated initialisers make this hard to get wrong).",
"fix": "#include <stdio.h>\ntypedef enum { ST_OK, ST_EMPTY, ST_TOO_LONG } Status;\nstatic const char *const MSG[] = {[ST_OK] = \"ok\", [ST_EMPTY] = \"empty input\", [ST_TOO_LONG] = \"too long\"};\nStatus check(const char *s) {\n    if (s[0] == '\\0') return ST_EMPTY;\n    int n = 0;\n    while (s[n]) n++;\n    return n > 8 ? ST_TOO_LONG : ST_OK;\n}\nint main(void) {\n    const char *in[] = {\"PB-12\", \"\", \"SUPERLONGSKU\"};\n    for (int i = 0; i < 3; i++) {\n        Status st = check(in[i]);\n        printf(\"'%s': %s\\n\", in[i], MSG[st]);\n    }\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nlong cents_total(const long *c, int n) {\n    long t = 0;\n    for (int i = 0; i < n; i++) t += c[i];\n    return t;\n}\nint main(void) {\n    long c[] = {449, 389, -149};\n    long t = cents_total(c, 3);\n    printf(\"$%ld.%02ld\\n\", t / 100, t % 100);\n    long r = -149;\n    printf(\"refund $%ld.%02ld\\n\", r / 100, r % 100);\n    return 0;\n}",
"o": "$6.89\nrefund -$1.49",
"tip": "Negative amounts print as \"$-1.-49\". Print the sign separately and format the absolute value.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\nlong cents_total(const long *c, int n) {\n    long t = 0;\n    for (int i = 0; i < n; i++) t += c[i];\n    return t;\n}\nvoid money(const char *label, long v) {\n    long a = labs(v);\n    printf(\"%s%s$%ld.%02ld\\n\", label, v < 0 ? \"-\" : \"\", a / 100, a % 100);\n}\nint main(void) {\n    long c[] = {449, 389, -149};\n    money(\"\", cents_total(c, 3));\n    money(\"refund \", -149);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    const char *line = \"SALE|SUPERLONGPRODUCTCODE123|1|449\";\n    char sku[12];\n    const char *p = strchr(line, '|') + 1;\n    size_t len = strcspn(p, \"|\");\n    memcpy(sku, p, len);\n    sku[len < sizeof sku ? len : sizeof sku - 1] = '\\0';\n    printf(\"%s\\n\", len < sizeof sku ? sku : \"rejected: SKU too long\");\n    return 0;\n}",
"o": "rejected: SKU too long",
"tip": "memcpy copies len bytes before checking it fits: a buffer overflow. Check the length first.",
"fix": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    const char *line = \"SALE|SUPERLONGPRODUCTCODE123|1|449\";\n    char sku[12];\n    const char *p = strchr(line, '|') + 1;\n    size_t len = strcspn(p, \"|\");\n    if (len >= sizeof sku) {\n        printf(\"rejected: SKU too long\\n\");\n        return 0;\n    }\n    memcpy(sku, p, len);\n    sku[len] = '\\0';\n    printf(\"%s\\n\", sku);\n    return 0;\n}"
},
{
"c": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <pthread.h>\nstatic long total = 0;\nstatic pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;\nvoid *work(void *arg) {\n    (void) arg;\n    for (int i = 0; i < 1000; i++) { pthread_mutex_lock(&m); total++; pthread_mutex_unlock(&m); }\n    return NULL;\n}\nint main(void) {\n    pthread_t t[2];\n    for (int i = 0; i < 2; i++) pthread_create(&t[i], NULL, work, NULL);\n    printf(\"total %ld\\n\", total);\n    for (int i = 0; i < 2; i++) pthread_join(t[i], NULL);\n    return 0;\n}",
"o": "total 2000",
"tip": "total is printed before the threads are joined. Join first, then read the result.",
"fix": "#define _POSIX_C_SOURCE 200809L\n#include <stdio.h>\n#include <pthread.h>\nstatic long total = 0;\nstatic pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;\nvoid *work(void *arg) {\n    (void) arg;\n    for (int i = 0; i < 1000; i++) { pthread_mutex_lock(&m); total++; pthread_mutex_unlock(&m); }\n    return NULL;\n}\nint main(void) {\n    pthread_t t[2];\n    for (int i = 0; i < 2; i++) pthread_create(&t[i], NULL, work, NULL);\n    for (int i = 0; i < 2; i++) pthread_join(t[i], NULL);\n    printf(\"total %ld\\n\", total);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\ntypedef struct { char *name; } Rec;\nRec *rec_create(const char *n) {\n    Rec *r = malloc(sizeof *r);\n    if (!r) return NULL;\n    r->name = malloc(strlen(n) + 1);\n    if (!r->name) { free(r); return NULL; }\n    memcpy(r->name, n, strlen(n) + 1);\n    return r;\n}\nvoid rec_destroy(Rec *r) { free(r); free(r->name); }\nint main(void) {\n    Rec *r = rec_create(\"Nigel\");\n    if (!r) return 1;\n    printf(\"%s\\n\", r->name);\n    rec_destroy(r);\n    printf(\"destroyed cleanly\\n\");\n    return 0;\n}",
"o": "Nigel\ndestroyed cleanly",
"tip": "rec_destroy frees r, then reads r->name: use after free. Free the member first.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\ntypedef struct { char *name; } Rec;\nRec *rec_create(const char *n) {\n    Rec *r = malloc(sizeof *r);\n    if (!r) return NULL;\n    r->name = malloc(strlen(n) + 1);\n    if (!r->name) { free(r); return NULL; }\n    memcpy(r->name, n, strlen(n) + 1);\n    return r;\n}\nvoid rec_destroy(Rec *r) { if (!r) return; free(r->name); free(r); }\nint main(void) {\n    Rec *r = rec_create(\"Nigel\");\n    if (!r) return 1;\n    printf(\"%s\\n\", r->name);\n    rec_destroy(r);\n    printf(\"destroyed cleanly\\n\");\n    return 0;\n}"
}
]
});
