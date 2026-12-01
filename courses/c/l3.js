/* generated from course-src/c/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Memory and structs",
"blurb": "How C programs use memory: the stack and the heap, malloc and free, calloc and realloc for growable arrays, the classic memory bugs and the sanitizers that catch them, then structs, pointers to structs, typedef, unions, padding and alignment, ending with a growable inventory database.",
"lessons": [
{
"t": "The stack and the heap",
"m": 12,
"b": "<p>A running C program's memory has regions:</p>\n<ul><li><strong>Code</strong> and <strong>read-only data</strong> (your functions, string literals).</li><li><strong>Static data</strong>: globals and static variables, alive for the whole run.</li><li>The <strong>stack</strong>: each function call pushes a frame with its parameters and locals; returning pops it. Allocation is automatic and very fast, but frames vanish on return, and the stack is small (8 MB by default on macOS for the main thread).</li><li>The <strong>heap</strong>: memory you request at run time with <code>malloc</code> and give back with <code>free</code>. It lives until you free it, can be large, and its size can be decided while running.</li></ul>\n<p>Use the stack for small, fixed-size, short-lived data; use the heap when the size isn't known until run time, when data must outlive the function that created it, or when it's large.</p>\n<p>Many other languages manage the heap for you with a garbage collector. C hands you the responsibility: every <code>malloc</code> needs exactly one matching <code>free</code>.</p>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n\nint depth = 0;\n\nvoid recurse(int n) {\n    int local = n;                 /* each call gets its own copy on the stack */\n    if (n == 0) {\n        printf(\"deepest call: local = %d\\n\", local);\n        return;\n    }\n    recurse(n - 1);\n    if (n == 3) printf(\"back in the n=3 frame: local = %d\\n\", local);\n}\n\nint *make_counter(void) {\n    int *c = malloc(sizeof *c);    /* heap: survives the return */\n    if (c == NULL) return NULL;\n    *c = 100;\n    return c;\n}\n\nint main(void) {\n    recurse(3);\n    int *counter = make_counter();\n    if (counter == NULL) return 1;\n    (*counter)++;\n    printf(\"heap counter = %d\\n\", *counter);\n    free(counter);                 /* give it back exactly once */\n    counter = NULL;                /* avoid using it again by accident */\n    printf(\"freed\\n\");\n    return 0;\n}",
"task": "<p>Write <code>int *make_scores(int n)</code> that allocates an array of n ints on the heap, fills it with <code>i * i</code>, and returns it (or NULL if malloc fails). In main, create 6 scores, print them, print their sum, then free the array and set the pointer to NULL. Expected: <code>0 1 4 9 16 25</code> and <code>sum 55</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/int\\s*\\*\\s*make_scores\\s*\\(\\s*int\\s+n\\s*\\)/.test(code), \"Write int *make_scores(int n).\");\nassert(/malloc\\s*\\(/.test(code) && /free\\s*\\(/.test(code), \"Allocate with malloc and release with free.\");\nassert(/==\\s*NULL|!\\s*\\w+\\s*\\)/.test(code), \"Check whether malloc returned NULL.\");\nassert(out.trim() === \"0 1 4 9 16 25\\nsum 55\", \"Print 0 1 4 9 16 25 then sum 55.\");",
"h": "int *a = malloc(n * sizeof *a); if (a == NULL) return NULL; for (int i = 0; i < n; i++) a[i] = i * i; return a;",
"s": "#include <stdio.h>\n#include <stdlib.h>\n\nint *make_scores(int n) {\n    int *a = malloc((size_t) n * sizeof *a);\n    if (a == NULL) return NULL;\n    for (int i = 0; i < n; i++) a[i] = i * i;\n    return a;\n}\n\nint main(void) {\n    int n = 6;\n    int *scores = make_scores(n);\n    if (scores == NULL) {\n        fprintf(stderr, \"out of memory\\n\");\n        return 1;\n    }\n    int sum = 0;\n    for (int i = 0; i < n; i++) {\n        printf(i ? \" %d\" : \"%d\", scores[i]);\n        sum += scores[i];\n    }\n    printf(\"\\nsum %d\\n\", sum);\n    free(scores);\n    scores = NULL;\n    return 0;\n}",
"deeper": "<p><code>sizeof *a</code> (the size of what <code>a</code> points to) is preferred over <code>sizeof(int)</code>: if you later change the pointer's type, the allocation stays correct automatically.</p>\n<p>The heap allocator (macOS's libmalloc, glibc's ptmalloc, jemalloc, mimalloc) manages free blocks, splits and merges them. It's surprisingly complex and a frequent target of exploits when programs misuse memory.</p>\n<p>A process that exits returns all its memory to the operating system, so a short program that forgets to free won't harm the machine. Long-running servers, games and libraries can't rely on that: leaks accumulate until the program is killed.</p>",
"terms": [
[
"stack",
"Automatic memory for function frames, freed on return."
],
[
"heap",
"Memory allocated and freed explicitly at run time."
],
[
"malloc",
"Allocates a block of heap memory."
],
[
"free",
"Returns heap memory to the allocator."
],
[
"garbage collector",
"Automatic memory reclamation (not in C)."
]
],
"mistakes": [
"Returning pointers to stack variables instead of heap memory.",
"Forgetting to check malloc's result.",
"Never freeing heap memory in long-running programs."
],
"recap": [
"Stack: automatic, fast, short-lived, small.",
"Heap: malloc/free, lives until freed.",
"Every malloc needs one free.",
"sizeof *p for allocation sizes."
],
"qs": [
{
"q": "Where do a function's local variables usually live?",
"w": "Popped on return.",
"o": [
"On the stack",
"On the heap",
"In the code segment"
],
"a": 0
},
{
"q": "What does malloc return when it can't allocate?",
"w": "Always check.",
"a": "NULL"
},
{
"q": "How long does malloc'd memory stay valid?",
"w": "You control the lifetime.",
"o": [
"Until you free it",
"Until the function returns",
"Until the next malloc"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A heap array indexes like any array.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    double *d = malloc(3 * sizeof *d);\n    if (!d) return 1;\n    d[0] = 1.5; d[1] = 2.5; d[2] = d[0] + d[1];\n    printf(\"%.1f\\n\", d[2]);\n    free(d);\n    return 0;\n}",
"a": "4.0"
},
{
"q": "Why write malloc(n * sizeof *p) instead of malloc(n * sizeof(int))?",
"w": "Tied to the pointer.",
"o": [
"It stays correct if p's type changes",
"It's faster",
"sizeof(int) doesn't compile"
],
"a": 0
},
{
"q": "What's the default main-thread stack size on macOS?",
"w": "Deep recursion or big local arrays can overflow it.",
"o": [
"About 8 MB",
"About 8 KB",
"Unlimited"
],
"a": 0
}
],
"exOut": "deepest call: local = 0\nback in the n=3 frame: local = 3\nheap counter = 101\nfreed"
},
{
"t": "malloc and free in practice",
"m": 14,
"b": "<p>The rules for heap memory:</p>\n<ol><li><strong>Check</strong> every allocation: <code>if (p == NULL)</code> handle the failure.</li><li><strong>Initialise</strong>: malloc'd memory contains garbage.</li><li><strong>Free exactly once</strong>, with the same pointer malloc returned.</li><li><strong>Don't use after free</strong>: the memory may be reused for something else.</li><li><strong>Know the owner</strong>: decide which function is responsible for freeing each block, and write it down.</li></ol>\n<p>Allocating strings: remember the terminator.</p>\n<pre><code>char *copy = malloc(strlen(src) + 1);   // +1 for '\\0'\nif (copy) memcpy(copy, src, strlen(src) + 1);\n// strdup(src) does this in one call (standard since C23, available on macOS and Linux)</code></pre>\n<p>A function that returns heap memory transfers ownership to the caller; document it (\"the caller must free the result\"). Freeing NULL is defined to do nothing, which simplifies cleanup code.</p>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n/* Returns a new heap string \"first last\"; the caller must free it. */\nchar *full_name(const char *first, const char *last) {\n    size_t n = strlen(first) + 1 + strlen(last) + 1;\n    char *s = malloc(n);\n    if (s == NULL) return NULL;\n    snprintf(s, n, \"%s %s\", first, last);\n    return s;\n}\n\n/* Returns a new heap copy of s with every letter repeated; caller frees. */\nchar *stretch(const char *s) {\n    size_t len = strlen(s);\n    char *out = malloc(2 * len + 1);\n    if (!out) return NULL;\n    for (size_t i = 0; i < len; i++) out[2 * i] = out[2 * i + 1] = s[i];\n    out[2 * len] = '\\0';\n    return out;\n}\n\nint main(void) {\n    char *name = full_name(\"Nigel\", \"Rhoden\");\n    char *wide = stretch(\"go!\");\n    if (!name || !wide) {\n        free(name);\n        free(wide);\n        return 1;\n    }\n    printf(\"%s (%zu chars)\\n%s\\n\", name, strlen(name), wide);\n    free(name);\n    free(wide);\n    free(NULL);  /* harmless */\n    return 0;\n}",
"task": "<p>Write <code>char *join(const char *items[], int n, const char *sep)</code> that returns a newly allocated string with the items separated by <code>sep</code> (the caller frees it). First compute the exact length needed, allocate once, then build it with <code>memcpy</code> (not repeated <code>strcat</code>). Print <code>[oats, rice, tea]</code> (adding the brackets in printf) and <code>length 15</code>, then free the result.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void) {\n    const char *items[] = {\"oats\", \"rice\", \"tea\"};\n\n    return 0;\n}",
"ck": "assert(/char\\s*\\*\\s*join\\s*\\(\\s*const\\s+char\\s*\\*\\s*items\\s*\\[\\s*\\]\\s*,\\s*int\\s+n\\s*,\\s*const\\s+char\\s*\\*\\s*sep\\s*\\)/.test(code), \"Write char *join(const char *items[], int n, const char *sep).\");\nassert((code.match(/malloc\\s*\\(/g) || []).length === 1, \"Allocate exactly once.\");\nassert(/memcpy\\s*\\(/.test(code) && !/strcat\\s*\\(/.test(code), \"Build the result with memcpy, not strcat.\");\nassert(/free\\s*\\(/.test(code), \"Free the result.\");\nassert(out.trim() === \"[oats, rice, tea]\\nlength 15\", \"Print [oats, rice, tea] then length 15.\");",
"h": "size_t total = 0; for (...) total += strlen(items[i]); total += (n - 1) * strlen(sep) + 1; then copy each item and separator, advancing a write pointer.",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nchar *join(const char *items[], int n, const char *sep) {\n    size_t seplen = strlen(sep), total = 1;\n    for (int i = 0; i < n; i++) total += strlen(items[i]);\n    if (n > 1) total += (size_t) (n - 1) * seplen;\n    char *out = malloc(total);\n    if (out == NULL) return NULL;\n    char *w = out;\n    for (int i = 0; i < n; i++) {\n        if (i > 0) {\n            memcpy(w, sep, seplen);\n            w += seplen;\n        }\n        size_t len = strlen(items[i]);\n        memcpy(w, items[i], len);\n        w += len;\n    }\n    *w = '\\0';\n    return out;\n}\n\nint main(void) {\n    const char *items[] = {\"oats\", \"rice\", \"tea\"};\n    char *s = join(items, 3, \", \");\n    if (s == NULL) return 1;\n    printf(\"[%s]\\nlength %zu\\n\", s, strlen(s));\n    free(s);\n    return 0;\n}",
"deeper": "<p>Repeated <code>strcat</code> rescans the whole destination each time to find its end, making joins O(n²); \"Schlemiel the painter's algorithm\" (Joel Spolsky's name for it) is a classic performance bug. Tracking a write pointer keeps it linear.</p>\n<p>Ownership is the central idea behind Rust's memory model and C++'s smart pointers (<code>unique_ptr</code>). In C it lives in comments and conventions, which is exactly why C programs leak and double-free.</p>\n<p>On Linux, malloc rarely returns NULL even when memory is short (\"overcommit\"): the failure appears later when the memory is touched. Checking is still required by the standard and matters on embedded systems.</p>",
"terms": [
[
"ownership",
"Responsibility for freeing a block of memory."
],
[
"use after free",
"Accessing memory after it has been freed."
],
[
"double free",
"Freeing the same block twice."
],
[
"strdup",
"Allocates and returns a copy of a string."
]
],
"mistakes": [
"Allocating strlen(s) bytes and forgetting the terminator.",
"Building strings with repeated strcat.",
"Unclear ownership: nobody frees, or two places do."
],
"recap": [
"Check, initialise, free once, never use after.",
"+1 for the terminator.",
"Document who frees.",
"free(NULL) is safe."
],
"qs": [
{
"q": "How many bytes does a copy of \"hello\" need?",
"w": "Five characters plus '\\0'.",
"a": "6"
},
{
"q": "What does free(NULL) do?",
"w": "Defined as a no-op.",
"o": [
"Nothing; it's safe",
"Crashes",
"Frees the last allocation"
],
"a": 0
},
{
"q": "What does \"the caller must free the result\" mean?",
"w": "A documentation convention.",
"o": [
"Ownership of the returned memory passes to the caller",
"The function frees it later",
"The memory is on the stack"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The copy is independent.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\nint main(void) {\n    const char *src = \"PB-12\";\n    char *c = malloc(strlen(src) + 1);\n    if (!c) return 1;\n    memcpy(c, src, strlen(src) + 1);\n    c[0] = 'Q';\n    printf(\"%s %s\\n\", src, c);\n    free(c);\n    return 0;\n}",
"a": "PB-12 QB-12"
},
{
"q": "Why is building a long string with repeated strcat slow?",
"w": "Quadratic time.",
"o": [
"Each strcat rescans the destination to find its end",
"strcat allocates memory each time",
"strcat is deprecated"
],
"a": 0
},
{
"q": "What's the name for accessing memory after freeing it?",
"w": "A serious, exploitable bug.",
"a": [
"use after free",
"use-after-free"
]
}
],
"exOut": "Nigel Rhoden (12 chars)\nggoo!!"
},
{
"t": "calloc, realloc and growable arrays",
"m": 14,
"b": "<ul><li><code>calloc(count, size)</code> allocates <code>count * size</code> bytes and sets them to zero (and checks the multiplication for overflow).</li><li><code>realloc(p, new_size)</code> resizes a block, moving it if needed, preserving the contents. It returns the new pointer, or NULL on failure, in which case the old block is still valid.</li></ul>\n<p>The correct realloc pattern uses a temporary, so a failure doesn't lose (leak) the original:</p>\n<pre><code>int *tmp = realloc(items, new_cap * sizeof *items);\nif (tmp == NULL) { /* items is still valid: handle the error */ }\nitems = tmp;</code></pre>\n<p>A <strong>growable array</strong> (a \"vector\") keeps a pointer, a count and a capacity. When it's full, double the capacity: each push is O(1) on average (\"amortised\"), because copying happens rarely. Python lists, Java's ArrayList and C++'s <code>std::vector</code> all work this way.</p>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *zeros = calloc(5, sizeof *zeros);\n    if (!zeros) return 1;\n    printf(\"calloc: %d %d %d\\n\", zeros[0], zeros[2], zeros[4]);\n    free(zeros);\n\n    int *items = NULL;\n    size_t count = 0, cap = 0;\n    int resizes = 0;\n    for (int v = 1; v <= 20; v++) {\n        if (count == cap) {\n            size_t new_cap = cap ? cap * 2 : 4;\n            int *tmp = realloc(items, new_cap * sizeof *items);\n            if (tmp == NULL) {\n                free(items);\n                return 1;\n            }\n            items = tmp;\n            cap = new_cap;\n            resizes++;\n        }\n        items[count++] = v * v;\n    }\n    printf(\"%zu items, capacity %zu, %d resizes, last %d\\n\", count, cap, resizes, items[count - 1]);\n    free(items);\n    return 0;\n}",
"task": "<p>Write <code>int *filter_positive(const int *in, size_t n, size_t *out_count)</code> that starts with capacity 2, grows by doubling with the safe <code>realloc</code> pattern, keeps only values greater than 0, and reports the count through <code>out_count</code>. Also count how many times it grew in a <code>static int grows</code>. Print <code>kept 6: 4 9 1 7 3 8</code> and <code>grew 2 times</code>, then free.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int data[] = {4, -2, 9, 0, 1, -5, 7, 3, -1, 8};\n    size_t n = sizeof data / sizeof data[0];\n\n    return 0;\n}",
"ck": "assert(/int\\s*\\*\\s*filter_positive\\s*\\(\\s*const\\s+int\\s*\\*\\s*in\\s*,\\s*size_t\\s+n\\s*,\\s*size_t\\s*\\*\\s*out_count\\s*\\)/.test(code), \"Write int *filter_positive(const int *in, size_t n, size_t *out_count).\");\nassert(/\\w+\\s*=\\s*realloc\\s*\\(/.test(code) && /tmp|new_|grown/.test(code), \"Use realloc with a temporary pointer.\");\nassert(/free\\s*\\(/.test(code), \"Free the result.\");\nassert(out.trim() === \"kept 6: 4 9 1 7 3 8\\ngrew 2 times\", \"Print the kept values and grew 2 times.\");",
"h": "Start with malloc(2 * sizeof *out); when count == cap: tmp = realloc(out, cap * 2 * sizeof *out); if (!tmp) { free(out); return NULL; } out = tmp; cap *= 2; grows++;",
"s": "#include <stdio.h>\n#include <stdlib.h>\n\nstatic int grows = 0;\n\nint *filter_positive(const int *in, size_t n, size_t *out_count) {\n    size_t cap = 2, count = 0;\n    int *out = malloc(cap * sizeof *out);\n    if (out == NULL) return NULL;\n    for (size_t i = 0; i < n; i++) {\n        if (in[i] <= 0) continue;\n        if (count == cap) {\n            int *tmp = realloc(out, cap * 2 * sizeof *out);\n            if (tmp == NULL) {\n                free(out);\n                return NULL;\n            }\n            out = tmp;\n            cap *= 2;\n            grows++;\n        }\n        out[count++] = in[i];\n    }\n    *out_count = count;\n    return out;\n}\n\nint main(void) {\n    int data[] = {4, -2, 9, 0, 1, -5, 7, 3, -1, 8};\n    size_t n = sizeof data / sizeof data[0];\n    size_t kept = 0;\n    int *pos = filter_positive(data, n, &kept);\n    if (pos == NULL) return 1;\n    printf(\"kept %zu:\", kept);\n    for (size_t i = 0; i < kept; i++) printf(\" %d\", pos[i]);\n    printf(\"\\ngrew %d times\\n\", grows);\n    free(pos);\n    return 0;\n}",
"deeper": "<p>Capacity 2 grows to 4 and then 8 for six items: two grows.</p>\n<p>Doubling wastes up to half the capacity; some libraries grow by 1.5× to reuse freed memory better. Either way the total copying is proportional to the final size, which is why pushes are amortised O(1).</p>\n<p><code>p = realloc(p, n)</code> is the classic leak: if realloc fails it returns NULL and the only pointer to the old block is overwritten. Static analysers (clang's <code>scan-build</code>, <code>cppcheck</code>) flag this pattern.</p>",
"terms": [
[
"calloc",
"Allocates zero-filled memory for count × size bytes."
],
[
"realloc",
"Resizes an allocation, possibly moving it."
],
[
"capacity",
"How many elements fit before the array must grow."
],
[
"amortised O(1)",
"Constant time on average over many operations."
]
],
"mistakes": [
"p = realloc(p, n) losing the block on failure.",
"Forgetting that realloc may move the block (old pointers dangle).",
"Growing by one element at a time (quadratic copying)."
],
"recap": [
"calloc zeroes; realloc resizes.",
"Assign realloc to a temporary first.",
"Track count and capacity.",
"Double the capacity when full."
],
"qs": [
{
"q": "What does calloc do that malloc doesn't?",
"w": "Also checks count × size for overflow.",
"o": [
"Zeroes the memory",
"Allocates on the stack",
"Never fails"
],
"a": 0
},
{
"q": "If realloc fails, what happens to the original block?",
"w": "Hence the temporary pointer.",
"o": [
"It's still valid and must still be freed",
"It's freed automatically",
"It's corrupted"
],
"a": 0
},
{
"q": "What's printed?",
"w": "realloc keeps the contents.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *a = calloc(4, sizeof *a);\n    if (!a) return 1;\n    a[1] = 7;\n    int *b = realloc(a, 8 * sizeof *a);\n    if (!b) { free(a); return 1; }\n    printf(\"%d %d\\n\", b[0], b[1]);\n    free(b);\n    return 0;\n}",
"a": "0 7"
},
{
"q": "Why double the capacity rather than add one slot each time?",
"w": "Amortised constant time.",
"o": [
"So copying happens rarely and pushes average O(1)",
"Doubling uses less memory",
"realloc requires powers of two"
],
"a": 0
},
{
"q": "Starting at capacity 4 and doubling, what's the capacity after 20 pushes?",
"w": "4, 8, 16, 32.",
"a": "32"
},
{
"q": "After realloc moves a block, what are old pointers into it?",
"w": "Re-derive pointers after resizing.",
"o": [
"Dangling",
"Still valid",
"Automatically updated"
],
"a": 0
}
],
"exOut": "calloc: 0 0 0\n20 items, capacity 32, 4 resizes, last 400"
},
{
"t": "Memory bugs and sanitizers",
"m": 14,
"b": "<p>The classic C memory bugs, all undefined behaviour:</p>\n<ul><li><strong>Leak</strong>: memory never freed.</li><li><strong>Use after free</strong> and <strong>double free</strong>.</li><li><strong>Buffer overflow</strong>: reading or writing past an allocation (heap or stack).</li><li><strong>Uninitialised reads</strong>: using malloc'd or local memory before setting it.</li><li><strong>Invalid free</strong>: freeing a pointer malloc didn't return (a stack address, or the middle of a block).</li></ul>\n<p>Undefined behaviour often <em>seems</em> to work, then fails elsewhere, later, or only on another machine. Tools make these bugs visible:</p>\n<ul><li><strong>AddressSanitizer</strong> (<code>-fsanitize=address</code>): stops at the first overflow, use-after-free or double free with a precise report. Add <code>-g</code> for line numbers.</li><li><strong>UndefinedBehaviorSanitizer</strong> (<code>-fsanitize=undefined</code>): signed overflow, bad shifts, misaligned access, null dereference.</li><li><strong>LeakSanitizer</strong> (part of ASan on Linux) and macOS's <code>leaks --atExit -- ./main</code>.</li><li><strong>Valgrind</strong> on Linux; compiler warnings (<code>-Wall -Wextra</code>) and static analysers.</li></ul>\n<p>Professional C teams run their test suites under sanitizers on every change.</p>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n/* Each function below shows a bug pattern in a comment and the correct version in code. */\n\nchar *make_copy(const char *s) {\n    /* BUG would be: malloc(strlen(s)) -- one byte short for '\\0' */\n    char *c = malloc(strlen(s) + 1);\n    if (c) memcpy(c, s, strlen(s) + 1);\n    return c;\n}\n\nvoid process(void) {\n    int *a = malloc(4 * sizeof *a);\n    if (!a) return;\n    for (int i = 0; i < 4; i++) a[i] = i;   /* BUG would be: i <= 4 (heap overflow) */\n    int last = a[3];\n    free(a);\n    a = NULL;                               /* BUG would be: reading a[0] here (use after free) */\n    printf(\"last value %d, pointer cleared: %s\\n\", last, a == NULL ? \"yes\" : \"no\");\n    /* BUG would be: free(a) again -- but free(NULL) is harmless, which is why we cleared it */\n    free(a);\n}\n\nint main(void) {\n    char *c = make_copy(\"delivery\");\n    if (!c) return 1;\n    printf(\"%s\\n\", c);\n    free(c);\n    process();\n    printf(\"Compile your own code with: -g -fsanitize=address,undefined\\n\");\n    return 0;\n}",
"task": "<p>The starter has three memory bugs: a buffer one byte too small, a loop that writes one past the end, and a use after free. They might not visibly misbehave, which is the danger. Fix all three so the program is correct, and set freed pointers to NULL. The output should be <code>NIGEL</code>, <code>sum 10</code>, <code>done</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    const char *name = \"nigel\";\n    char *upper = malloc(strlen(name));\n    if (!upper) return 1;\n    strcpy(upper, name);\n    for (char *p = upper; *p; p++) *p = (char) toupper((unsigned char) *p);\n    printf(\"%s\\n\", upper);\n    free(upper);\n\n    int *nums = malloc(4 * sizeof *nums);\n    if (!nums) return 1;\n    for (int i = 0; i <= 4; i++) nums[i] = i + 1;\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += nums[i];\n    free(nums);\n    printf(\"sum %d\\n\", sum - nums[0] + 1);\n    printf(\"done\\n\");\n    return 0;\n}",
"ck": "assert(/malloc\\s*\\(\\s*strlen\\s*\\(\\s*name\\s*\\)\\s*\\+\\s*1\\s*\\)/.test(code), \"Allocate strlen(name) + 1 bytes.\");\nassert(!/i\\s*<=\\s*4/.test(code), \"Fix the loop that writes past the end (i <= 4).\");\nconst afterFree = code.slice(code.lastIndexOf(\"free(nums)\"));\nassert(!/nums\\s*\\[/.test(afterFree), \"Don't read nums after freeing it.\");\nassert(/nums\\s*=\\s*NULL/.test(code) && /upper\\s*=\\s*NULL/.test(code), \"Set freed pointers to NULL.\");\nassert(out.trim() === \"NIGEL\\nsum 10\\ndone\", \"Print NIGEL, sum 10, done.\");",
"h": "Print the sum before freeing (and drop the - nums[0] + 1), make the loop i < 4, and malloc(strlen(name) + 1).",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    const char *name = \"nigel\";\n    char *upper = malloc(strlen(name) + 1);\n    if (!upper) return 1;\n    memcpy(upper, name, strlen(name) + 1);\n    for (char *p = upper; *p; p++) *p = (char) toupper((unsigned char) *p);\n    printf(\"%s\\n\", upper);\n    free(upper);\n    upper = NULL;\n\n    int *nums = malloc(4 * sizeof *nums);\n    if (!nums) return 1;\n    for (int i = 0; i < 4; i++) nums[i] = i + 1;\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += nums[i];\n    free(nums);\n    nums = NULL;\n    printf(\"sum %d\\n\", sum);\n    printf(\"done\\n\");\n    return 0;\n}",
"deeper": "<p>Microsoft and Google have each reported that about 70% of their serious security vulnerabilities are memory-safety bugs in C and C++. That's why governments and companies now push memory-safe languages (Rust, Go, Swift, Java) for new code, and why C programmers lean on sanitizers, fuzzing and careful conventions.</p>\n<p>AddressSanitizer works by surrounding allocations with poisoned \"redzones\" and tracking freed memory in a quarantine; the program runs about 2× slower, perfectly fine for testing.</p>\n<p>Setting a pointer to NULL after free doesn't fix copies of that pointer held elsewhere, but it turns the most common use-after-free (reusing the same variable) into an immediate, obvious NULL crash.</p>",
"terms": [
[
"memory leak",
"Allocated memory that is never freed."
],
[
"AddressSanitizer",
"A compiler tool that detects memory errors at run time."
],
[
"UndefinedBehaviorSanitizer",
"A tool that detects undefined behaviour at run time."
],
[
"memory safety",
"Freedom from memory-corruption bugs."
],
[
"redzone",
"Poisoned memory around allocations used to catch overflows."
]
],
"mistakes": [
"Concluding code is correct because it \"works\" once.",
"Testing without sanitizers.",
"Reading data from a block after freeing it."
],
"recap": [
"Leaks, use-after-free, double free, overflows, uninitialised reads.",
"Compile tests with -g -fsanitize=address,undefined.",
"NULL pointers after free.",
"Undefined behaviour can look fine."
],
"qs": [
{
"q": "Which flag enables AddressSanitizer?",
"w": "Add -g for line numbers.",
"a": "-fsanitize=address"
},
{
"q": "Which bug is \"freeing the same block twice\"?",
"w": "Corrupts the allocator.",
"o": [
"Double free",
"Leak",
"Overflow"
],
"a": 0
},
{
"q": "Why is \"it works on my machine\" weak evidence in C?",
"w": "Use sanitizers.",
"o": [
"Undefined behaviour can appear to work and fail elsewhere",
"C behaves identically everywhere",
"Compilers fix bugs automatically"
],
"a": 0
},
{
"q": "Roughly what share of serious Microsoft and Google security bugs are memory-safety issues?",
"w": "Widely cited figures.",
"o": [
"About 70%",
"About 5%",
"About 99%"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Copy the value before freeing.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = malloc(sizeof *p);\n    if (!p) return 1;\n    *p = 5;\n    int v = *p;\n    free(p);\n    p = NULL;\n    printf(\"%d %d\\n\", v, p == NULL);\n    return 0;\n}",
"a": "5 1"
},
{
"q": "Which macOS command checks a program for leaks when it exits?",
"w": "Built into macOS.",
"a": [
"leaks --atExit -- ./main",
"leaks"
]
}
],
"exOut": "delivery\nlast value 3, pointer cleared: yes\nCompile your own code with: -g -fsanitize=address,undefined"
},
{
"t": "Structs",
"m": 14,
"b": "<p>A <strong>struct</strong> groups related fields into one type:</p>\n<pre><code>struct Product {\n    char sku[12];\n    char name[32];\n    int price_cents;\n    int qty;\n};\n\nstruct Product p = {\"PB-12\", \"Peanut butter\", 449, 20};\nstruct Product q = {.name = \"Oats\", .sku = \"OAT-1\", .qty = 5, .price_cents = 389};  // designated initialisers\np.qty -= 2;                     // the dot accesses a field</code></pre>\n<ul><li>Structs can be assigned (<code>q = p</code> copies every field, arrays inside included), passed to and returned from functions by value.</li><li>They can't be compared with <code>==</code>; compare fields.</li><li>Arrays of structs replace parallel arrays: <code>struct Product stock[50];</code></li><li>Unlisted fields in an initialiser become zero.</li></ul>",
"ex": "#include <stdio.h>\n#include <string.h>\n\nstruct Product {\n    char sku[12];\n    char name[32];\n    int price_cents;\n    int qty;\n};\n\nint stock_value(struct Product p) {\n    return p.price_cents * p.qty;\n}\n\nstruct Product restocked(struct Product p, int amount) {\n    p.qty += amount;            /* changes the copy */\n    return p;\n}\n\nint main(void) {\n    struct Product items[] = {\n        {\"PB-12\", \"Peanut butter\", 449, 20},\n        {.sku = \"OAT-1\", .name = \"Oats\", .qty = 5, .price_cents = 389},\n        {\"TEA-9\", \"Green tea\", 349},\n    };\n    int n = sizeof items / sizeof items[0];\n    for (int i = 0; i < n; i++)\n        printf(\"%-6s %-14s %3d x $%d.%02d\\n\", items[i].sku, items[i].name, items[i].qty,\n               items[i].price_cents / 100, items[i].price_cents % 100);\n    struct Product more = restocked(items[1], 10);\n    printf(\"copy has %d, original still %d\\n\", more.qty, items[1].qty);\n    printf(\"stock value of PB-12: %d cents\\n\", stock_value(items[0]));\n    printf(\"same sku? %d\\n\", strcmp(items[0].sku, \"PB-12\") == 0);\n    printf(\"sizeof(struct Product) = %zu\\n\", sizeof(struct Product));\n    return 0;\n}",
"task": "<p>Define <code>struct Delivery</code> with <code>int id</code>, <code>char driver[16]</code>, <code>double miles</code> and <code>int tip_cents</code>. Create an array of the four deliveries in the starter comment using initialisers. Write <code>int total_tips(const struct Delivery d[], int n)</code> and <code>struct Delivery longest(const struct Delivery d[], int n)</code>. Print <code>tips $23.75</code> and <code>longest #1003 Cy 8.4 mi</code>.</p>",
"st": "#include <stdio.h>\n\n// deliveries: 1001 Ana 2.5 mi 450; 1002 Ben 5.1 mi 700; 1003 Cy 8.4 mi 1025; 1004 Ana 1.2 mi 200\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/struct\\s+Delivery\\s*\\{/.test(code) && /char\\s+driver\\s*\\[\\s*16\\s*\\]/.test(code) && /double\\s+miles/.test(code), \"Define struct Delivery with id, driver[16], miles and tip_cents.\");\nassert(/int\\s+total_tips\\s*\\(\\s*const\\s+struct\\s+Delivery\\s+\\w+\\s*\\[\\s*\\]\\s*,\\s*int\\s+n\\s*\\)/.test(code), \"Write int total_tips(const struct Delivery d[], int n).\");\nassert(/struct\\s+Delivery\\s+longest\\s*\\(/.test(code), \"Write struct Delivery longest(...).\");\nassert(out.trim() === \"tips $23.75\\nlongest #1003 Cy 8.4 mi\", \"Print tips $23.75 then longest #1003 Cy 8.4 mi.\");",
"h": "struct Delivery longest(const struct Delivery d[], int n) { struct Delivery best = d[0]; for (int i = 1; i < n; i++) if (d[i].miles > best.miles) best = d[i]; return best; }",
"s": "#include <stdio.h>\n\nstruct Delivery {\n    int id;\n    char driver[16];\n    double miles;\n    int tip_cents;\n};\n\nint total_tips(const struct Delivery d[], int n) {\n    int t = 0;\n    for (int i = 0; i < n; i++) t += d[i].tip_cents;\n    return t;\n}\n\nstruct Delivery longest(const struct Delivery d[], int n) {\n    struct Delivery best = d[0];\n    for (int i = 1; i < n; i++) {\n        if (d[i].miles > best.miles) best = d[i];\n    }\n    return best;\n}\n\nint main(void) {\n    struct Delivery runs[] = {\n        {1001, \"Ana\", 2.5, 450},\n        {1002, \"Ben\", 5.1, 700},\n        {1003, \"Cy\", 8.4, 1025},\n        {1004, \"Ana\", 1.2, 200},\n    };\n    int n = sizeof runs / sizeof runs[0];\n    int t = total_tips(runs, n);\n    printf(\"tips $%d.%02d\\n\", t / 100, t % 100);\n    struct Delivery l = longest(runs, n);\n    printf(\"longest #%d %s %.1f mi\\n\", l.id, l.driver, l.miles);\n    return 0;\n}",
"deeper": "<p>Structs passed by value are copied: fine for small ones, wasteful for large ones (a struct with a 1 KB array copies 1 KB per call). The next lesson passes pointers instead.</p>\n<p>Fixed-size <code>char</code> arrays inside structs keep everything in one block (easy to copy and save to a file) but cap lengths. The alternative, a <code>char *</code> pointing to heap memory, is flexible but makes copying shallow and freeing your job.</p>\n<p>Designated initialisers (C99) make code robust to field reordering and document which value is which; prefer them for structs with more than two or three fields.</p>",
"terms": [
[
"struct",
"A type grouping named fields of different types."
],
[
"field / member",
"A named component of a struct."
],
[
"designated initialiser",
"Initialising fields by name: .qty = 5."
]
],
"mistakes": [
"Comparing structs with ==.",
"Expecting a function to change a struct passed by value.",
"Overflowing fixed-size char fields."
],
"recap": [
"struct Name { fields; };",
"s.field to access.",
"Assignment copies everything.",
"Arrays of structs replace parallel arrays."
],
"qs": [
{
"q": "What's printed?",
"w": "Assignment copies.",
"p": 1,
"c": "#include <stdio.h>\nstruct P { int x, y; };\nint main(void) {\n    struct P a = {1, 2};\n    struct P b = a;\n    b.x = 9;\n    printf(\"%d %d\\n\", a.x, b.x);\n    return 0;\n}",
"a": "1 9"
},
{
"q": "Can you compare two structs with ==?",
"w": "Not allowed in C.",
"o": [
"No, compare the fields",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Unlisted fields become zero.",
"p": 1,
"c": "#include <stdio.h>\nstruct S { int a; int b; int c; };\nint main(void) {\n    struct S s = {.c = 3, .a = 1};\n    printf(\"%d %d %d\\n\", s.a, s.b, s.c);\n    return 0;\n}",
"a": "1 0 3"
},
{
"q": "Which operator accesses a field of a struct variable?",
"w": "The dot.",
"a": "."
},
{
"q": "What happens to a struct passed by value to a function?",
"w": "Changes stay inside the function.",
"o": [
"The function gets a copy",
"The function gets its address",
"It can't be passed"
],
"a": 0
},
{
"q": "Which C99 feature lets you write {.qty = 5}?",
"w": "Fields by name.",
"o": [
"Designated initialisers",
"Compound literals",
"Anonymous structs"
],
"a": 0
}
],
"exOut": "PB-12  Peanut butter   20 x $4.49\nOAT-1  Oats             5 x $3.89\nTEA-9  Green tea        0 x $3.49\ncopy has 15, original still 5\nstock value of PB-12: 8980 cents\nsame sku? 1\nsizeof(struct Product) = 52"
},
{
"t": "Pointers to structs",
"m": 14,
"b": "<p>Pass structs by pointer to avoid copying and to let functions modify them:</p>\n<pre><code>void restock(struct Product *p, int amount) {\n    p-&gt;qty += amount;          // p-&gt;qty means (*p).qty\n}\nrestock(&amp;items[0], 10);</code></pre>\n<ul><li><code>-&gt;</code> accesses a field through a pointer.</li><li>Use <code>const struct Product *</code> for read-only access: no copy, no modification.</li><li>Heap-allocated structs: <code>struct Product *p = malloc(sizeof *p);</code>, then <code>free(p)</code>.</li><li>Structs can contain pointers, including pointers to their own type: that's how linked lists and trees are built (Level 5).</li><li>Returning a pointer to a struct created inside a function requires heap allocation (or a caller-provided struct).</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nstruct Account {\n    char owner[16];\n    long balance_cents;\n    int transactions;\n};\n\nint deposit(struct Account *a, long cents) {\n    if (cents <= 0) return 0;\n    a->balance_cents += cents;\n    a->transactions++;\n    return 1;\n}\n\nint withdraw(struct Account *a, long cents) {\n    if (cents <= 0 || cents > a->balance_cents) return 0;\n    a->balance_cents -= cents;\n    a->transactions++;\n    return 1;\n}\n\nvoid print_account(const struct Account *a) {\n    printf(\"%s: $%ld.%02ld after %d transactions\\n\", a->owner, a->balance_cents / 100, a->balance_cents % 100, a->transactions);\n}\n\nstruct Account *open_account(const char *owner) {\n    struct Account *a = calloc(1, sizeof *a);\n    if (a) snprintf(a->owner, sizeof a->owner, \"%s\", owner);\n    return a;\n}\n\nint main(void) {\n    struct Account *acct = open_account(\"Nigel\");\n    if (!acct) return 1;\n    deposit(acct, 50000);\n    withdraw(acct, 12550);\n    printf(\"overdraw allowed? %d\\n\", withdraw(acct, 999999));\n    print_account(acct);\n    free(acct);\n    return 0;\n}",
"task": "<p>Define <code>struct Item { char name[16]; int qty; int reorder_at; };</code>. Write <code>void sell(struct Item *it, int n)</code> (never below 0), <code>int needs_reorder(const struct Item *it)</code> and <code>struct Item *find_item(struct Item *items, int n, const char *name)</code> (returns a pointer into the array, or NULL). Apply the sales in the starter and print each item as <code>oats 3 REORDER</code> or <code>rice 12</code>, then <code>tea not found</code>.</p>",
"st": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    // items: oats 10 (reorder at 5), rice 15 (reorder at 4), milk 6 (reorder at 6)\n    // sales: oats 7, rice 3, milk 9, tea 1\n\n    return 0;\n}",
"ck": "assert(/struct\\s+Item\\s*\\{/.test(code), \"Define struct Item.\");\nassert(/void\\s+sell\\s*\\(\\s*struct\\s+Item\\s*\\*\\s*it\\s*,\\s*int\\s+n\\s*\\)/.test(code), \"Write void sell(struct Item *it, int n).\");\nassert(/int\\s+needs_reorder\\s*\\(\\s*const\\s+struct\\s+Item\\s*\\*\\s*it\\s*\\)/.test(code), \"Write int needs_reorder(const struct Item *it).\");\nassert(/struct\\s+Item\\s*\\*\\s*find_item\\s*\\(/.test(code) && /->/.test(code), \"Write find_item and use -> to access fields.\");\nassert(out.trim() === \"oats 3 REORDER\\nrice 12\\nmilk 0 REORDER\\ntea not found\", \"Expected oats 3 REORDER, rice 12, milk 0 REORDER, tea not found.\");",
"h": "for each sale: struct Item *it = find_item(items, 3, names[i]); if (!it) { printf(\"%s not found\\n\", names[i]); continue; } sell(it, qty[i]);",
"s": "#include <stdio.h>\n#include <string.h>\n\nstruct Item {\n    char name[16];\n    int qty;\n    int reorder_at;\n};\n\nvoid sell(struct Item *it, int n) {\n    it->qty = n > it->qty ? 0 : it->qty - n;\n}\n\nint needs_reorder(const struct Item *it) {\n    return it->qty <= it->reorder_at;\n}\n\nstruct Item *find_item(struct Item *items, int n, const char *name) {\n    for (int i = 0; i < n; i++) {\n        if (strcmp(items[i].name, name) == 0) return &items[i];\n    }\n    return NULL;\n}\n\nint main(void) {\n    struct Item items[] = {{\"oats\", 10, 5}, {\"rice\", 15, 4}, {\"milk\", 6, 6}};\n    const char *sales[] = {\"oats\", \"rice\", \"milk\", \"tea\"};\n    int amounts[] = {7, 3, 9, 1};\n    int missing = -1;\n    for (int i = 0; i < 4; i++) {\n        struct Item *it = find_item(items, 3, sales[i]);\n        if (it == NULL) {\n            missing = i;\n            continue;\n        }\n        sell(it, amounts[i]);\n    }\n    for (int i = 0; i < 3; i++) {\n        printf(\"%s %d%s\\n\", items[i].name, items[i].qty, needs_reorder(&items[i]) ? \" REORDER\" : \"\");\n    }\n    if (missing >= 0) printf(\"%s not found\\n\", sales[missing]);\n    return 0;\n}",
"deeper": "<p><code>p-&gt;f</code> exists purely as shorthand: <code>(*p).f</code> needs parentheses because <code>.</code> binds tighter than <code>*</code>, and <code>*p.f</code> means <code>*(p.f)</code>.</p>\n<p>Returning <code>&amp;items[i]</code> is safe here because the array belongs to the caller and outlives the call. The pointer becomes invalid if the array is ever reallocated, the same caveat as C++ iterator invalidation.</p>\n<p>Passing <code>const struct X *</code> is the C equivalent of C++'s <code>const X &amp;</code>: efficient, read-only access, and the most common way to pass structs in real C code.</p>",
"terms": [
[
"arrow operator",
"p->field, accessing a field through a pointer."
],
[
"pass by pointer",
"Passing a struct's address to avoid copying or to modify it."
],
[
"self-referential struct",
"A struct containing a pointer to its own type."
]
],
"mistakes": [
"Writing p.field when p is a pointer.",
"*p.field instead of (*p).field.",
"Returning a pointer to a local struct."
],
"recap": [
"p->f is (*p).f.",
"const struct T * for read-only access.",
"malloc(sizeof *p) for heap structs.",
"Pointers into arrays dangle if the array moves."
],
"qs": [
{
"q": "What's p->qty equivalent to?",
"w": "Precedence requires the parentheses.",
"o": [
"(*p).qty",
"*p.qty",
"&p.qty"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Modified through the pointer.",
"p": 1,
"c": "#include <stdio.h>\nstruct C { int n; };\nvoid bump(struct C *c) { c->n += 5; }\nint main(void) {\n    struct C c = {1};\n    bump(&c);\n    bump(&c);\n    printf(\"%d\\n\", c.n);\n    return 0;\n}",
"a": "11"
},
{
"q": "Why pass const struct Item * instead of struct Item?",
"w": "Efficient read-only access.",
"o": [
"No copy is made and the function can't modify it",
"It's required for structs",
"It makes the struct global"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A heap-allocated struct.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\nstruct P { int x, y; };\nint main(void) {\n    struct P *p = malloc(sizeof *p);\n    if (!p) return 1;\n    p->x = 3; p->y = 4;\n    printf(\"%d\\n\", p->x * p->y);\n    free(p);\n    return 0;\n}",
"a": "12"
},
{
"q": "Which operator accesses a field through a pointer?",
"w": "The arrow.",
"a": "->"
},
{
"q": "What's printed?",
"w": "Pointer arithmetic works on struct arrays too.",
"p": 1,
"c": "#include <stdio.h>\nstruct S { int v; };\nint main(void) {\n    struct S arr[3] = {{1}, {2}, {3}};\n    struct S *p = arr + 1;\n    p->v *= 10;\n    printf(\"%d %d\\n\", arr[1].v, (p + 1)->v);\n    return 0;\n}",
"a": "20 3"
}
],
"exOut": "overdraw allowed? 0\nNigel: $374.50 after 2 transactions"
},
{
"t": "typedef, unions, padding and alignment",
"m": 12,
"b": "<p><code>typedef</code> gives a type a new name, often used to drop the <code>struct</code> keyword:</p>\n<pre><code>typedef struct {\n    int id;\n    char zone;\n    double miles;\n} Delivery;           // now write Delivery d; instead of struct Delivery d;\ntypedef unsigned long long u64;</code></pre>\n<p>A <strong>union</strong> stores different types in the <em>same</em> memory; only one is meaningful at a time. Paired with a \"tag\" field saying which, it makes a <strong>tagged union</strong> (C's version of sealed types / enums with data):</p>\n<pre><code>enum Kind { CASH, CARD };\nstruct Payment { enum Kind kind; union { long tendered_cents; char last4[5]; } as; };</code></pre>\n<p><strong>Padding</strong>: the compiler aligns fields to multiples of their size for fast access, inserting unused bytes. <code>struct { char c; int i; char d; }</code> is 12 bytes, not 6; ordering fields from largest to smallest usually shrinks structs. <code>offsetof</code> (stddef.h) shows each field's position.</p>",
"ex": "#include <stdio.h>\n#include <stddef.h>\n#include <string.h>\n\ntypedef struct { char c; int i; char d; } Loose;\ntypedef struct { int i; char c; char d; } Tight;\n\ntypedef enum { CASH, CARD } Kind;\ntypedef struct {\n    Kind kind;\n    long amount_cents;\n    union {\n        long tendered_cents;   /* when CASH */\n        char last4[5];         /* when CARD */\n    } as;\n} Payment;\n\nvoid describe(const Payment *p) {\n    switch (p->kind) {\n        case CASH:\n            printf(\"cash %ld, change %ld\\n\", p->amount_cents, p->as.tendered_cents - p->amount_cents);\n            break;\n        case CARD:\n            printf(\"card ****%s, %ld\\n\", p->as.last4, p->amount_cents);\n            break;\n    }\n}\n\nint main(void) {\n    printf(\"Loose %zu bytes (i at offset %zu), Tight %zu bytes\\n\", sizeof(Loose), offsetof(Loose, i), sizeof(Tight));\n    Payment a = {.kind = CASH, .amount_cents = 1250, .as.tendered_cents = 2000};\n    Payment b = {.kind = CARD, .amount_cents = 4999};\n    memcpy(b.as.last4, \"4417\", 5);\n    describe(&a);\n    describe(&b);\n    printf(\"union size = size of its largest member: %zu\\n\", sizeof a.as);\n    return 0;\n}",
"task": "<p>Define a tagged union <code>typedef struct { ShapeKind kind; union { double radius; struct { double w, h; } rect; } u; } Shape;</code> with <code>typedef enum { CIRCLE, RECT } ShapeKind;</code>. Write <code>double area(const Shape *s)</code> with a switch on the tag (use 3.14159 for π). Also reorder the fields of the provided <code>Record</code> struct (largest first) into <code>RecordTight</code> and print both sizes. Expected: <code>circle 12.57</code>, <code>rect 6.00</code>, <code>Record 24 RecordTight 16</code>.</p>",
"st": "#include <stdio.h>\n\ntypedef struct {\n    char flag;\n    double value;\n    char code;\n    int count;\n} Record;\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/typedef\\s+enum\\s*\\{\\s*CIRCLE\\s*,\\s*RECT\\s*\\}\\s*ShapeKind/.test(code), \"Declare typedef enum { CIRCLE, RECT } ShapeKind.\");\nassert(/union\\s*\\{/.test(code) && /double\\s+area\\s*\\(\\s*const\\s+Shape\\s*\\*\\s*s\\s*\\)/.test(code), \"Write the Shape tagged union and double area(const Shape *s).\");\nassert(/RecordTight/.test(code), \"Define RecordTight with reordered fields.\");\nassert(out.trim() === \"circle 12.57\\nrect 6.00\\nRecord 24 RecordTight 16\", \"Check the three lines.\");",
"h": "RecordTight: double value; int count; char flag; char code;",
"s": "#include <stdio.h>\n\ntypedef struct {\n    char flag;\n    double value;\n    char code;\n    int count;\n} Record;\n\ntypedef struct {\n    double value;\n    int count;\n    char flag;\n    char code;\n} RecordTight;\n\ntypedef enum { CIRCLE, RECT } ShapeKind;\n\ntypedef struct {\n    ShapeKind kind;\n    union {\n        double radius;\n        struct { double w, h; } rect;\n    } u;\n} Shape;\n\ndouble area(const Shape *s) {\n    switch (s->kind) {\n        case CIRCLE: return 3.14159 * s->u.radius * s->u.radius;\n        case RECT: return s->u.rect.w * s->u.rect.h;\n    }\n    return 0;\n}\n\nint main(void) {\n    Shape c = {.kind = CIRCLE, .u.radius = 2};\n    Shape r = {.kind = RECT, .u.rect = {2, 3}};\n    printf(\"circle %.2f\\n\", area(&c));\n    printf(\"rect %.2f\\n\", area(&r));\n    printf(\"Record %zu RecordTight %zu\\n\", sizeof(Record), sizeof(RecordTight));\n    return 0;\n}",
"deeper": "<p>Reading a union member other than the last one written is called type punning; C allows it (C++ doesn't), but the result depends on the machine's byte layout. Tagged unions avoid the question by always checking the tag.</p>\n<p>Padding matters at scale: shrinking a struct from 24 to 16 bytes in an array of 10 million elements saves 80 MB and improves cache use. Tools like <code>pahole</code> show struct holes. Network and file formats avoid padding surprises with explicit layouts or <code>__attribute__((packed))</code> (slower, and risky on some CPUs).</p>\n<p>Some style guides (the Linux kernel's among them) discourage typedef for structs, preferring the explicit <code>struct</code> keyword; others typedef everything. Be consistent within a project.</p>",
"terms": [
[
"typedef",
"Creates an alias for a type."
],
[
"union",
"A type whose members share the same memory."
],
[
"tagged union",
"A struct with a tag field and a union of variants."
],
[
"padding",
"Unused bytes inserted for alignment."
],
[
"alignment",
"The address multiple a type must start at."
]
],
"mistakes": [
"Reading the wrong union member (ignoring the tag).",
"Assuming sizeof(struct) is the sum of its fields.",
"Writing structs to files and expecting other machines to read them identically."
],
"recap": [
"typedef struct { ... } Name;",
"Unions share memory; tag them.",
"Padding aligns fields; order largest first.",
"offsetof shows field positions."
],
"qs": [
{
"q": "What's the size of a union?",
"w": "Members overlap.",
"o": [
"At least the size of its largest member",
"The sum of its members",
"Always 8 bytes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "3 bytes of padding after a.",
"p": 1,
"c": "#include <stdio.h>\ntypedef struct { char a; int b; } S;\nint main(void) {\n    printf(\"%zu\\n\", sizeof(S));\n    return 0;\n}",
"a": "8"
},
{
"q": "What does typedef do?",
"w": "An alias.",
"o": [
"Creates a new name for an existing type",
"Creates a new kind of type with different behaviour",
"Defines a variable"
],
"a": 0
},
{
"q": "What's a tagged union?",
"w": "C's variant type.",
"o": [
"A struct with an enum tag saying which union member is valid",
"A union with a name",
"A union of tags"
],
"a": 0
},
{
"q": "What's printed?",
"w": "doubles align to 8.",
"p": 1,
"c": "#include <stdio.h>\n#include <stddef.h>\ntypedef struct { char c; double d; } T;\nint main(void) {\n    printf(\"%zu\\n\", offsetof(T, d));\n    return 0;\n}",
"a": "8"
},
{
"q": "Which field order usually minimises padding?",
"w": "Fewer gaps.",
"o": [
"Largest fields first",
"Alphabetical",
"Smallest fields first"
],
"a": 0
}
],
"exOut": "Loose 12 bytes (i at offset 4), Tight 8 bytes\ncash 1250, change 750\ncard ****4417, 4999\nunion size = size of its largest member: 8"
},
{
"t": "A growable array of structs",
"m": 14,
"b": "<p>Combine the level: a dynamic array of structs with an interface of functions, the core of countless C programs.</p>\n<pre><code>typedef struct {\n    Product *data;\n    size_t count, cap;\n} ProductList;\n\nvoid list_init(ProductList *l);\nbool list_push(ProductList *l, Product p);     // grows by doubling\nProduct *list_find(ProductList *l, const char *sku);\nbool list_remove(ProductList *l, const char *sku);\nvoid list_free(ProductList *l);</code></pre>\n<ul><li>All operations take a pointer to the list, so they can update count, capacity and the data pointer.</li><li>Removing from the middle shifts later elements down with <code>memmove</code> (overlapping regions).</li><li>A pointer returned by <code>list_find</code> is invalidated by the next push that reallocates: document it.</li><li><code>list_free</code> frees the data and resets the fields so the list is safe to reuse.</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\ntypedef struct { int id; int cents; } Order;\ntypedef struct { Order *data; size_t count, cap; } OrderList;\n\nvoid list_init(OrderList *l) { l->data = NULL; l->count = l->cap = 0; }\n\nbool list_push(OrderList *l, Order o) {\n    if (l->count == l->cap) {\n        size_t nc = l->cap ? l->cap * 2 : 4;\n        Order *tmp = realloc(l->data, nc * sizeof *tmp);\n        if (!tmp) return false;\n        l->data = tmp;\n        l->cap = nc;\n    }\n    l->data[l->count++] = o;\n    return true;\n}\n\nbool list_remove_at(OrderList *l, size_t i) {\n    if (i >= l->count) return false;\n    memmove(&l->data[i], &l->data[i + 1], (l->count - i - 1) * sizeof *l->data);\n    l->count--;\n    return true;\n}\n\nvoid list_free(OrderList *l) { free(l->data); list_init(l); }\n\nint main(void) {\n    OrderList l;\n    list_init(&l);\n    for (int i = 1; i <= 6; i++) list_push(&l, (Order){1000 + i, i * 250});\n    list_remove_at(&l, 2);\n    for (size_t i = 0; i < l.count; i++) printf(\"#%d %d\\n\", l.data[i].id, l.data[i].cents);\n    printf(\"count %zu cap %zu\\n\", l.count, l.cap);\n    list_free(&l);\n    printf(\"after free: count %zu, data %s\\n\", l.count, l.data ? \"set\" : \"NULL\");\n    return 0;\n}",
"task": "<p>Implement <code>typedef struct { char sku[12]; int qty; } Line;</code> and a <code>Cart</code> growable array with <code>cart_init</code>, <code>bool cart_add(Cart *c, const char *sku, int qty)</code> (if the SKU is already present, add to its quantity instead of pushing a duplicate), <code>bool cart_remove(Cart *c, const char *sku)</code> (shifting with <code>memmove</code>) and <code>cart_free</code>. Run the starter's operations and print the final cart as <code>PB-12 x5</code>, <code>MLK-2 x1</code>, then <code>lines 2</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\nint main(void) {\n    // cart_add PB-12 x2, OAT-1 x1, PB-12 x3, MLK-2 x1; cart_remove OAT-1; cart_remove XYZ (fails)\n\n    return 0;\n}",
"ck": "assert(/typedef\\s+struct\\s*\\{[^}]*char\\s+sku\\s*\\[\\s*12\\s*\\][^}]*\\}\\s*Line\\s*;/.test(code), \"Define typedef struct { char sku[12]; int qty; } Line;\");\nassert(/bool\\s+cart_add\\s*\\(\\s*Cart\\s*\\*\\s*c\\s*,\\s*const\\s+char\\s*\\*\\s*sku\\s*,\\s*int\\s+qty\\s*\\)/.test(code), \"Write bool cart_add(Cart *c, const char *sku, int qty).\");\nassert(/memmove\\s*\\(/.test(code) && /realloc\\s*\\(/.test(code), \"Grow with realloc and remove with memmove.\");\nassert(/free\\s*\\(/.test(code), \"Free the cart.\");\nassert(out.trim() === \"PB-12 x5\\nMLK-2 x1\\nlines 2\", \"Print PB-12 x5, MLK-2 x1, lines 2.\");",
"h": "cart_add: loop to find the SKU with strcmp; if found add qty and return true; otherwise grow if needed and snprintf the SKU into the new line.",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\ntypedef struct {\n    char sku[12];\n    int qty;\n} Line;\n\ntypedef struct {\n    Line *lines;\n    size_t count, cap;\n} Cart;\n\nvoid cart_init(Cart *c) {\n    c->lines = NULL;\n    c->count = c->cap = 0;\n}\n\nbool cart_add(Cart *c, const char *sku, int qty) {\n    for (size_t i = 0; i < c->count; i++) {\n        if (strcmp(c->lines[i].sku, sku) == 0) {\n            c->lines[i].qty += qty;\n            return true;\n        }\n    }\n    if (c->count == c->cap) {\n        size_t nc = c->cap ? c->cap * 2 : 2;\n        Line *tmp = realloc(c->lines, nc * sizeof *tmp);\n        if (tmp == NULL) return false;\n        c->lines = tmp;\n        c->cap = nc;\n    }\n    Line *l = &c->lines[c->count++];\n    snprintf(l->sku, sizeof l->sku, \"%s\", sku);\n    l->qty = qty;\n    return true;\n}\n\nbool cart_remove(Cart *c, const char *sku) {\n    for (size_t i = 0; i < c->count; i++) {\n        if (strcmp(c->lines[i].sku, sku) == 0) {\n            memmove(&c->lines[i], &c->lines[i + 1], (c->count - i - 1) * sizeof *c->lines);\n            c->count--;\n            return true;\n        }\n    }\n    return false;\n}\n\nvoid cart_free(Cart *c) {\n    free(c->lines);\n    cart_init(c);\n}\n\nint main(void) {\n    Cart cart;\n    cart_init(&cart);\n    cart_add(&cart, \"PB-12\", 2);\n    cart_add(&cart, \"OAT-1\", 1);\n    cart_add(&cart, \"PB-12\", 3);\n    cart_add(&cart, \"MLK-2\", 1);\n    cart_remove(&cart, \"OAT-1\");\n    cart_remove(&cart, \"XYZ\");\n    for (size_t i = 0; i < cart.count; i++) printf(\"%s x%d\\n\", cart.lines[i].sku, cart.lines[i].qty);\n    printf(\"lines %zu\\n\", cart.count);\n    cart_free(&cart);\n    return 0;\n}",
"deeper": "<p>This \"struct plus functions that take a pointer to it\" style is how C does object-oriented design: the struct is the object's state, the functions are its methods, and the naming prefix (<code>cart_</code>) is the namespace. Level 7 hides the struct's fields entirely (opaque types) to enforce encapsulation.</p>\n<p><code>(Order){1000 + i, i * 250}</code> in the example is a <strong>compound literal</strong> (C99): an unnamed struct value created inline.</p>\n<p>Linear search in <code>cart_add</code> is fine for a cart; for thousands of SKUs you'd use a hash table (Level 5).</p>",
"terms": [
[
"dynamic array",
"An array that grows as elements are added."
],
[
"memmove",
"Copies bytes between possibly overlapping regions."
],
[
"compound literal",
"An unnamed value of a struct or array type, like (Order){1, 2}."
],
[
"invalidation",
"Pointers becoming invalid after the underlying array moves."
]
],
"mistakes": [
"memcpy for overlapping shifts.",
"Keeping pointers into the array across a push.",
"Forgetting to reset the struct after freeing."
],
"recap": [
"Struct holds data pointer, count, capacity.",
"Functions take a pointer to the struct.",
"memmove to remove from the middle.",
"Free and reset when done."
],
"qs": [
{
"q": "Why use memmove rather than memcpy to remove from the middle of an array?",
"w": "Shifting overlaps.",
"o": [
"The source and destination overlap",
"memmove is faster",
"memcpy doesn't work on structs"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Everything after index 1 shifted left.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    int a[] = {1, 2, 3, 4, 5};\n    memmove(&a[1], &a[2], 3 * sizeof a[0]);\n    printf(\"%d %d %d %d\\n\", a[0], a[1], a[2], a[3]);\n    return 0;\n}",
"a": "1 3 4 5"
},
{
"q": "What's (Order){7, 99} called?",
"w": "An unnamed struct value.",
"a": [
"compound literal",
"a compound literal"
]
},
{
"q": "What happens to a pointer from list_find after a push that reallocates?",
"w": "Invalidation.",
"o": [
"It may dangle",
"It's updated automatically",
"It points to the new element"
],
"a": 0
},
{
"q": "Why do list functions take OrderList * instead of OrderList?",
"w": "They modify the list.",
"o": [
"So they can update count, capacity and the data pointer",
"Structs can't be passed by value",
"For speed only"
],
"a": 0
},
{
"q": "What's the C naming convention for a struct's \"methods\"?",
"w": "C has no methods.",
"o": [
"A common prefix like cart_add, cart_remove",
"Putting functions inside the struct",
"Using classes"
],
"a": 0
}
],
"exOut": "#1001 250\n#1002 500\n#1004 1000\n#1005 1250\n#1006 1500\ncount 5 cap 8\nafter free: count 0, data NULL"
},
{
"t": "Level project: an inventory database",
"m": 40,
"project": true,
"b": "<p>Build a small in-memory inventory system with everything from this level. Requirements:</p>\n<ul><li><code>typedef struct { char sku[12]; char *name; int qty; int price_cents; } Product;</code>: the name is heap-allocated (exact size), so freeing a product means freeing its name.</li><li><code>typedef struct { Product *items; size_t count, cap; } Inventory;</code> with <code>inv_init</code>, <code>inv_free</code> (frees every name, then the array).</li><li><code>bool inv_add(Inventory *inv, const char *sku, const char *name, int qty, int price)</code>: rejects duplicates (returns false), grows by doubling with the safe realloc pattern.</li><li><code>Product *inv_find(Inventory *inv, const char *sku)</code>, <code>bool inv_sell(Inventory *inv, const char *sku, int qty)</code> (fails if not enough stock), <code>bool inv_remove(Inventory *inv, const char *sku)</code> (free the name, then memmove).</li><li><code>long inv_value(const Inventory *inv)</code> and a report sorted by value (highest first) using <code>qsort</code> on a copy of pointers.</li></ul>\n<p>The demo must print:</p>\n<pre><code>duplicate PB-12 rejected\nsell 30 OAT-1: failed\nremove TEA-9: ok\nWTR-24   Water 24-pack     $143.84\nPB-12    Peanut butter     $80.82\nOAT-1    Rolled oats       $77.80\nMLK-2    Milk              $19.45\n4 products, total $321.91</code></pre>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct { char *name; int v; } Rec;\n\nint by_v_desc(const void *a, const void *b) {\n    const Rec *x = *(const Rec *const *) a, *y = *(const Rec *const *) b;\n    return (x->v < y->v) - (x->v > y->v);\n}\n\nint main(void) {\n    Rec r[] = {{\"a\", 3}, {\"b\", 9}, {\"c\", 5}};\n    const Rec *ptrs[] = {&r[0], &r[1], &r[2]};\n    qsort(ptrs, 3, sizeof ptrs[0], by_v_desc);\n    for (int i = 0; i < 3; i++) printf(\"%s %d\\n\", ptrs[i]->name, ptrs[i]->v);\n    return 0;\n}",
"task": "<p>Build the inventory so the demo below prints the expected output.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\n// typedefs and inv_ functions here\n\nint main(void) {\n    Inventory inv;\n    inv_init(&inv);\n    inv_add(&inv, \"PB-12\", \"Peanut butter\", 20, 449);\n    inv_add(&inv, \"OAT-1\", \"Rolled oats\", 25, 389);\n    inv_add(&inv, \"TEA-9\", \"Green tea\", 8, 349);\n    inv_add(&inv, \"MLK-2\", \"Milk\", 5, 389);\n    inv_add(&inv, \"WTR-24\", \"Water 24-pack\", 16, 899);\n    if (!inv_add(&inv, \"PB-12\", \"Peanut butter\", 1, 449)) printf(\"duplicate PB-12 rejected\\n\");\n    inv_sell(&inv, \"PB-12\", 2);\n    printf(\"sell 30 OAT-1: %s\\n\", inv_sell(&inv, \"OAT-1\", 30) ? \"ok\" : \"failed\");\n    inv_sell(&inv, \"OAT-1\", 5);\n    printf(\"remove TEA-9: %s\\n\", inv_remove(&inv, \"TEA-9\") ? \"ok\" : \"failed\");\n    inv_report(&inv);\n    inv_free(&inv);\n    return 0;\n}",
"ck": "assert(/char\\s*\\*\\s*name\\s*;/.test(code), \"Product's name should be a heap-allocated char *.\");\nassert(/bool\\s+inv_add\\s*\\(/.test(code) && /Product\\s*\\*\\s*inv_find\\s*\\(/.test(code) && /bool\\s+inv_sell\\s*\\(/.test(code) && /bool\\s+inv_remove\\s*\\(/.test(code), \"Write inv_add, inv_find, inv_sell and inv_remove.\");\nassert(/realloc\\s*\\(/.test(code) && /memmove\\s*\\(/.test(code) && /qsort\\s*\\(/.test(code), \"Use realloc to grow, memmove to remove and qsort for the report.\");\nassert((code.match(/free\\s*\\(/g) || []).length >= 3, \"Free names (on remove and in inv_free) and the array.\");\nassert(out.trim() === \"duplicate PB-12 rejected\\nsell 30 OAT-1: failed\\nremove TEA-9: ok\\nWTR-24   Water 24-pack     $143.84\\nPB-12    Peanut butter     $80.82\\nOAT-1    Rolled oats       $77.80\\nMLK-2    Milk              $19.45\\n4 products, total $321.91\", \"Check the report line by line.\");",
"h": "The report: allocate const Product **ptrs = malloc(count * sizeof *ptrs), point each at an item, qsort by qty * price descending, print with \"%-8s %-17s $%ld.%02ld\\n\", free ptrs.",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\ntypedef struct {\n    char sku[12];\n    char *name;\n    int qty;\n    int price_cents;\n} Product;\n\ntypedef struct {\n    Product *items;\n    size_t count, cap;\n} Inventory;\n\nvoid inv_init(Inventory *inv) {\n    inv->items = NULL;\n    inv->count = inv->cap = 0;\n}\n\nvoid inv_free(Inventory *inv) {\n    for (size_t i = 0; i < inv->count; i++) free(inv->items[i].name);\n    free(inv->items);\n    inv_init(inv);\n}\n\nProduct *inv_find(Inventory *inv, const char *sku) {\n    for (size_t i = 0; i < inv->count; i++) {\n        if (strcmp(inv->items[i].sku, sku) == 0) return &inv->items[i];\n    }\n    return NULL;\n}\n\nbool inv_add(Inventory *inv, const char *sku, const char *name, int qty, int price) {\n    if (inv_find(inv, sku) != NULL) return false;\n    if (inv->count == inv->cap) {\n        size_t nc = inv->cap ? inv->cap * 2 : 4;\n        Product *tmp = realloc(inv->items, nc * sizeof *tmp);\n        if (tmp == NULL) return false;\n        inv->items = tmp;\n        inv->cap = nc;\n    }\n    size_t len = strlen(name) + 1;\n    char *copy = malloc(len);\n    if (copy == NULL) return false;\n    memcpy(copy, name, len);\n    Product *p = &inv->items[inv->count++];\n    snprintf(p->sku, sizeof p->sku, \"%s\", sku);\n    p->name = copy;\n    p->qty = qty;\n    p->price_cents = price;\n    return true;\n}\n\nbool inv_sell(Inventory *inv, const char *sku, int qty) {\n    Product *p = inv_find(inv, sku);\n    if (p == NULL || qty <= 0 || qty > p->qty) return false;\n    p->qty -= qty;\n    return true;\n}\n\nbool inv_remove(Inventory *inv, const char *sku) {\n    Product *p = inv_find(inv, sku);\n    if (p == NULL) return false;\n    size_t i = (size_t) (p - inv->items);\n    free(p->name);\n    memmove(&inv->items[i], &inv->items[i + 1], (inv->count - i - 1) * sizeof *inv->items);\n    inv->count--;\n    return true;\n}\n\nlong inv_value(const Inventory *inv) {\n    long total = 0;\n    for (size_t i = 0; i < inv->count; i++) total += (long) inv->items[i].qty * inv->items[i].price_cents;\n    return total;\n}\n\nstatic int by_value_desc(const void *a, const void *b) {\n    const Product *x = *(const Product *const *) a;\n    const Product *y = *(const Product *const *) b;\n    long vx = (long) x->qty * x->price_cents, vy = (long) y->qty * y->price_cents;\n    return (vx < vy) - (vx > vy);\n}\n\nvoid inv_report(const Inventory *inv) {\n    const Product **ptrs = malloc(inv->count * sizeof *ptrs);\n    if (ptrs == NULL) return;\n    for (size_t i = 0; i < inv->count; i++) ptrs[i] = &inv->items[i];\n    qsort(ptrs, inv->count, sizeof *ptrs, by_value_desc);\n    for (size_t i = 0; i < inv->count; i++) {\n        long v = (long) ptrs[i]->qty * ptrs[i]->price_cents;\n        printf(\"%-8s %-17s $%ld.%02ld\\n\", ptrs[i]->sku, ptrs[i]->name, v / 100, v % 100);\n    }\n    long total = inv_value(inv);\n    printf(\"%zu products, total $%ld.%02ld\\n\", inv->count, total / 100, total % 100);\n    free(ptrs);\n}\n\nint main(void) {\n    Inventory inv;\n    inv_init(&inv);\n    inv_add(&inv, \"PB-12\", \"Peanut butter\", 20, 449);\n    inv_add(&inv, \"OAT-1\", \"Rolled oats\", 25, 389);\n    inv_add(&inv, \"TEA-9\", \"Green tea\", 8, 349);\n    inv_add(&inv, \"MLK-2\", \"Milk\", 5, 389);\n    inv_add(&inv, \"WTR-24\", \"Water 24-pack\", 16, 899);\n    if (!inv_add(&inv, \"PB-12\", \"Peanut butter\", 1, 449)) printf(\"duplicate PB-12 rejected\\n\");\n    inv_sell(&inv, \"PB-12\", 2);\n    printf(\"sell 30 OAT-1: %s\\n\", inv_sell(&inv, \"OAT-1\", 30) ? \"ok\" : \"failed\");\n    inv_sell(&inv, \"OAT-1\", 5);\n    printf(\"remove TEA-9: %s\\n\", inv_remove(&inv, \"TEA-9\") ? \"ok\" : \"failed\");\n    inv_report(&inv);\n    inv_free(&inv);\n    return 0;\n}",
"deeper": "<p>Sorting an array of pointers rather than the products themselves leaves the inventory's order untouched and moves 8-byte pointers instead of whole structs, a common trick for reports and indexes.</p>\n<p>Heap-allocated names make each Product own memory. Every path that destroys a product (remove, free-all) must free its name, and copying a Product struct copies only the pointer (a <em>shallow copy</em>): two structs would then \"own\" the same name, a double free waiting to happen.</p>\n<p>Run this under <code>-fsanitize=address</code> on your Mac and then deliberately delete the <code>free(p-&gt;name)</code> in <code>inv_remove</code>: LeakSanitizer (on Linux) or <code>leaks --atExit</code> (on macOS) reports exactly which allocation leaked.</p>",
"terms": [
[
"shallow copy",
"Copying a struct's pointers but not what they point to."
],
[
"deep copy",
"Copying pointed-to data too."
],
[
"index",
"A separate array of pointers ordered differently from the data."
]
],
"mistakes": [
"Forgetting to free owned members before freeing the array.",
"Copying structs that own memory and freeing both.",
"Integer overflow when multiplying qty by price (use long)."
],
"recap": [
"Structs can own heap memory.",
"Free members, then the container.",
"Sort pointers for reports.",
"Every allocation has one owner and one free."
],
"mac": "<p>On your Mac compile with <code>cc -std=c17 -Wall -Wextra -g -fsanitize=address,undefined -o inv main.c</code> and run it; then try <code>leaks --atExit -- ./inv</code> after removing a <code>free</code> to see a leak report.</p>",
"qs": [
{
"q": "How many bytes does the copy of \"Milk\" need?",
"w": "Four letters plus '\\0'.",
"a": "5"
},
{
"q": "What's OAT-1's stock value in dollars after selling 5 of 25 at $3.89?",
"w": "20 × 389 = 7780 cents.",
"a": [
"77.80",
"$77.80"
]
},
{
"q": "Why sort an array of pointers instead of the products?",
"w": "An index.",
"o": [
"The inventory keeps its order and less data moves",
"qsort can't sort structs",
"Pointers sort alphabetically"
],
"a": 0
},
{
"q": "What must inv_free do before freeing the items array?",
"w": "Owned members first.",
"o": [
"Free each product's name",
"Nothing else",
"Set every qty to 0"
],
"a": 0
},
{
"q": "What's a shallow copy of a Product?",
"w": "Two owners of one block.",
"o": [
"A copy whose name pointer points to the same heap string",
"A copy with an empty name",
"A copy on the stack"
],
"a": 0
},
{
"q": "What's printed?",
"w": "14384 cents.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    long v = 16L * 899;\n    printf(\"$%ld.%02ld\\n\", v / 100, v % 100);\n    return 0;\n}",
"a": "$143.84"
}
],
"exOut": "b 9\nc 5\na 3"
}
],
"predict": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *a = calloc(3, sizeof *a);\n    if (!a) return 1;\n    a[0] = 4;\n    printf(\"%d\\n\", a[0] + a[1] + a[2]);\n    free(a);\n    return 0;\n}",
"o": [
"4",
"Garbage"
],
"a": "4",
"why": "calloc zeroes the rest."
},
{
"c": "#include <stdio.h>\ntypedef struct { int x; } P;\nvoid set(P p) { p.x = 9; }\nvoid set2(P *p) { p->x = 7; }\nint main(void) {\n    P p = {1};\n    set(p);\n    printf(\"%d \", p.x);\n    set2(&p);\n    printf(\"%d\\n\", p.x);\n    return 0;\n}",
"o": [
"1 7",
"9 7",
"1 1"
],
"a": "1 7",
"why": "By value vs by pointer."
},
{
"c": "#include <stdio.h>\n#include <string.h>\ntypedef struct { char name[8]; int n; } R;\nint main(void) {\n    R a = {\"oats\", 2};\n    R b = a;\n    strcpy(b.name, \"rice\");\n    printf(\"%s %s\\n\", a.name, b.name);\n    return 0;\n}",
"o": [
"oats rice",
"rice rice"
],
"a": "oats rice",
"why": "The array inside the struct was copied."
},
{
"c": "#include <stdio.h>\ntypedef struct { char *name; } R;\nint main(void) {\n    char buf[] = \"oats\";\n    R a = {buf};\n    R b = a;\n    b.name[0] = 'b';\n    printf(\"%s\\n\", a.name);\n    return 0;\n}",
"o": [
"bats",
"oats"
],
"a": "bats",
"why": "Shallow copy: both point to buf."
},
{
"c": "#include <stdio.h>\ntypedef union { int i; char c[4]; } U;\nint main(void) {\n    printf(\"%zu\\n\", sizeof(U));\n    return 0;\n}",
"o": [
"4",
"8"
],
"a": "4",
"why": "Members overlap."
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *a = malloc(2 * sizeof *a);\n    if (!a) return 1;\n    a[0] = 1; a[1] = 2;\n    int *b = realloc(a, 4 * sizeof *a);\n    if (!b) { free(a); return 1; }\n    b[2] = 3; b[3] = 4;\n    printf(\"%d\\n\", b[0] + b[3]);\n    free(b);\n    return 0;\n}",
"o": [
"5",
"4"
],
"a": "5",
"why": "Old contents kept."
},
{
"c": "#include <stdio.h>\ntypedef struct { int a, b; } T;\nint main(void) {\n    T arr[2] = {{1, 2}, {3, 4}};\n    T *p = arr;\n    p++;\n    printf(\"%d\\n\", p->a + arr[0].b);\n    return 0;\n}",
"o": [
"5",
"3"
],
"a": "5",
"why": "3 + 2."
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\nint main(void) {\n    char *s = malloc(4);\n    if (!s) return 1;\n    snprintf(s, 4, \"%s\", \"groceries\");\n    printf(\"%s\\n\", s);\n    free(s);\n    return 0;\n}",
"o": [
"gro",
"groc",
"groceries"
],
"a": "gro",
"why": "Three characters plus the terminator."
},
{
"c": "#include <stdio.h>\ntypedef enum { LOW = 1, MID = 5, HIGH } Level;\nint main(void) {\n    Level l = HIGH;\n    printf(\"%d\\n\", l);\n    return 0;\n}",
"o": [
"6",
"2"
],
"a": "6",
"why": "Continues from MID."
},
{
"c": "#include <stdio.h>\ntypedef struct { double d; char c; } S;\nint main(void) {\n    printf(\"%zu\\n\", sizeof(S));\n    return 0;\n}",
"o": [
"16",
"9"
],
"a": "16",
"why": "Padded to a multiple of 8 so arrays stay aligned."
}
],
"bugs": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int *data; size_t count, cap; } List;\nint push(List l, int v) {\n    if (l.count == l.cap) {\n        size_t nc = l.cap ? l.cap * 2 : 4;\n        int *tmp = realloc(l.data, nc * sizeof *tmp);\n        if (!tmp) return 0;\n        l.data = tmp;\n        l.cap = nc;\n    }\n    l.data[l.count++] = v;\n    return 1;\n}\nint main(void) {\n    List l = {NULL, 0, 0};\n    push(l, 10);\n    push(l, 20);\n    push(l, 30);\n    printf(\"count %zu\\n\", l.count);\n    free(l.data);\n    return 0;\n}",
"o": "count 3",
"tip": "push receives a copy of the List, so main's count, cap and data never change (and the memory leaks). Pass a pointer.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int *data; size_t count, cap; } List;\nint push(List *l, int v) {\n    if (l->count == l->cap) {\n        size_t nc = l->cap ? l->cap * 2 : 4;\n        int *tmp = realloc(l->data, nc * sizeof *tmp);\n        if (!tmp) return 0;\n        l->data = tmp;\n        l->cap = nc;\n    }\n    l->data[l->count++] = v;\n    return 1;\n}\nint main(void) {\n    List l = {NULL, 0, 0};\n    push(&l, 10);\n    push(&l, 20);\n    push(&l, 30);\n    printf(\"count %zu\\n\", l.count);\n    free(l.data);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\ntypedef struct { int qty; } Item;\nvoid restock(Item it) { it.qty += 10; }\nint main(void) {\n    Item oats = {2};\n    restock(oats);\n    printf(\"%d\\n\", oats.qty);\n    return 0;\n}",
"o": "12",
"tip": "The struct is passed by value; pass a pointer.",
"fix": "#include <stdio.h>\ntypedef struct { int qty; } Item;\nvoid restock(Item *it) { it->qty += 10; }\nint main(void) {\n    Item oats = {2};\n    restock(&oats);\n    printf(\"%d\\n\", oats.qty);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\ntypedef struct { char *name; int qty; } Item;\nint main(void) {\n    char *n = malloc(5);\n    if (!n) return 1;\n    memcpy(n, \"oats\", 5);\n    Item a = {n, 3};\n    Item b = a;\n    b.name[0] = 'b';\n    printf(\"%s %s\\n\", a.name, b.name);\n    free(n);\n    return 0;\n}",
"o": "oats bats",
"tip": "b = a copies only the pointer (shallow copy), so changing b's name changes a's too. Give b its own copy.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\ntypedef struct { char *name; int qty; } Item;\nint main(void) {\n    char *n = malloc(5);\n    if (!n) return 1;\n    memcpy(n, \"oats\", 5);\n    Item a = {n, 3};\n    Item b = a;\n    b.name = malloc(strlen(a.name) + 1);\n    if (!b.name) { free(n); return 1; }\n    memcpy(b.name, a.name, strlen(a.name) + 1);\n    b.name[0] = 'b';\n    printf(\"%s %s\\n\", a.name, b.name);\n    free(b.name);\n    free(n);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int id; } Order;\nOrder *make_order(int id) {\n    Order o = {id};\n    return &o;\n}\nint main(void) {\n    Order *o = make_order(1007);\n    printf(\"%d\\n\", o ? o->id : -1);\n    return 0;\n}",
"o": "1007",
"tip": "Returns the address of a local struct (dangling). Allocate it on the heap and free it in main.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int id; } Order;\nOrder *make_order(int id) {\n    Order *o = malloc(sizeof *o);\n    if (o) o->id = id;\n    return o;\n}\nint main(void) {\n    Order *o = make_order(1007);\n    printf(\"%d\\n\", o ? o->id : -1);\n    free(o);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    int a[] = {1, 2, 3, 4, 5};\n    int n = 5;\n    for (int i = 1; i < n - 2; i++) a[i] = a[i + 1];\n    n--;\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"| removed index 1\\n\");\n    return 0;\n}",
"o": "1 3 4 5 | removed index 1",
"tip": "The shift stops one early (i < n - 2), leaving a stale value. Shift through i < n - 1, or use memmove.",
"fix": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    int a[] = {1, 2, 3, 4, 5};\n    int n = 5;\n    memmove(&a[1], &a[2], (size_t) (n - 2) * sizeof a[0]);\n    n--;\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"| removed index 1\\n\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\ntypedef struct { char c; int i; } S;\nint main(void) {\n    printf(\"expected %zu bytes\\n\", sizeof(char) + sizeof(int));\n    printf(\"actual %zu bytes\\n\", sizeof(S) - 3);\n    return 0;\n}",
"o": "expected 5 bytes\nactual 8 bytes",
"tip": "Subtracting 3 hides the padding instead of reporting it. Print sizeof(S) as it is.",
"fix": "#include <stdio.h>\ntypedef struct { char c; int i; } S;\nint main(void) {\n    printf(\"expected %zu bytes\\n\", sizeof(char) + sizeof(int));\n    printf(\"actual %zu bytes\\n\", sizeof(S));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\ntypedef enum { CASH, CARD } Kind;\ntypedef struct { Kind kind; union { long tendered; int last4; } u; } Pay;\nint main(void) {\n    Pay p = {.kind = CARD, .u.last4 = 4417};\n    if (p.kind = CASH) printf(\"cash\\n\");\n    else printf(\"card %d (kind %d)\\n\", p.u.last4, p.kind);\n    return 0;\n}",
"o": "card 4417 (kind 1)",
"tip": "= assigns CASH (0), so the condition is false and the tag is silently overwritten. Compare with ==.",
"fix": "#include <stdio.h>\ntypedef enum { CASH, CARD } Kind;\ntypedef struct { Kind kind; union { long tendered; int last4; } u; } Pay;\nint main(void) {\n    Pay p = {.kind = CARD, .u.last4 = 4417};\n    if (p.kind == CASH) printf(\"cash\\n\");\n    else printf(\"card %d (kind %d)\\n\", p.u.last4, p.kind);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\ntypedef struct { char sku[12]; int qty; } Line;\nint main(void) {\n    Line cart[8];\n    int n = 0;\n    const char *adds[] = {\"PB-12\", \"OAT-1\", \"PB-12\"};\n    int qtys[] = {2, 1, 3};\n    for (int i = 0; i < 3; i++) {\n        snprintf(cart[n].sku, sizeof cart[n].sku, \"%s\", adds[i]);\n        cart[n].qty = qtys[i];\n        n++;\n    }\n    for (int i = 0; i < n; i++) printf(\"%s x%d\\n\", cart[i].sku, cart[i].qty);\n    return 0;\n}",
"o": "PB-12 x5\nOAT-1 x1",
"tip": "Adding an existing SKU should increase its quantity, not add a duplicate line. Search first.",
"fix": "#include <stdio.h>\n#include <string.h>\ntypedef struct { char sku[12]; int qty; } Line;\nint main(void) {\n    Line cart[8];\n    int n = 0;\n    const char *adds[] = {\"PB-12\", \"OAT-1\", \"PB-12\"};\n    int qtys[] = {2, 1, 3};\n    for (int i = 0; i < 3; i++) {\n        int found = -1;\n        for (int j = 0; j < n; j++) if (strcmp(cart[j].sku, adds[i]) == 0) found = j;\n        if (found >= 0) {\n            cart[found].qty += qtys[i];\n            continue;\n        }\n        snprintf(cart[n].sku, sizeof cart[n].sku, \"%s\", adds[i]);\n        cart[n].qty = qtys[i];\n        n++;\n    }\n    for (int i = 0; i < n; i++) printf(\"%s x%d\\n\", cart[i].sku, cart[i].qty);\n    return 0;\n}"
}
]
});
