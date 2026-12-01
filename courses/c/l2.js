/* generated from course-src/c/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Pointers",
"blurb": "The heart of C: addresses and pointers, passing pointers to change a caller's data, pointer arithmetic and the array connection, const correctness, strings through char pointers and safe copying, returning pointers and dangling pointers, pointers to pointers and command-line arguments, and function pointers, ending with an order-line parser.",
"lessons": [
{
"t": "Addresses and pointers",
"m": 14,
"b": "<p>Every variable lives at a memory <strong>address</strong>. A <strong>pointer</strong> is a variable that stores an address:</p>\n<pre><code>int qty = 3;\nint *p = &amp;qty;     // p holds the address of qty (\"p points to qty\")\nprintf(\"%d\\n\", *p); // *p: the value at that address (dereference) → 3\n*p = 10;            // writes through the pointer: qty is now 10</code></pre>\n<ul><li><code>&amp;x</code> gives the address of x; <code>*p</code> follows the address. In a declaration, <code>int *p</code> means \"p is a pointer to int\".</li><li>A pointer's type says what it points to, so <code>*p</code> knows how many bytes to read.</li><li><code>NULL</code> is the \"points nowhere\" value. Dereferencing NULL (or any invalid address) is undefined behaviour, usually a crash (\"segmentation fault\").</li><li>Always initialise pointers: to a real address or to <code>NULL</code>.</li></ul>\n<p>Addresses print with <code>%p</code>; they change from run to run (address space layout randomisation), so this course's examples print values, not addresses.</p>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    int qty = 3;\n    int *p = &qty;\n    printf(\"qty = %d, *p = %d\\n\", qty, *p);\n    *p = 10;\n    printf(\"after *p = 10: qty = %d\\n\", qty);\n    int other = 42;\n    p = &other;\n    printf(\"p now points to other: *p = %d, qty still %d\\n\", *p, qty);\n    printf(\"p == &other? %d, p == &qty? %d\\n\", p == &other, p == &qty);\n    printf(\"a pointer is %zu bytes on this machine\\n\", sizeof p);\n    int *nothing = NULL;\n    if (nothing == NULL) printf(\"nothing points nowhere; never dereference it\\n\");\n    return 0;\n}",
"task": "<p>Declare <code>int stock = 12;</code> and <code>double price = 4.49;</code>, and pointers <code>int *ps</code> and <code>double *pp</code> to them. Using <strong>only the pointers</strong> (not the variable names) after that: subtract 5 from the stock, raise the price by 10%, and print <code>stock 7, price 4.94</code>. Then print whether <code>ps</code> is not NULL as <code>valid 1</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/int\\s*\\*\\s*ps\\s*=\\s*&\\s*stock/.test(code) && /double\\s*\\*\\s*pp\\s*=\\s*&\\s*price/.test(code), \"Declare int *ps = &stock and double *pp = &price.\");\nassert(/\\*\\s*ps\\s*(-=|=)/.test(code) && /\\*\\s*pp\\s*(\\*=|=)/.test(code), \"Change the values through *ps and *pp.\");\nassert(out.trim() === \"stock 7, price 4.94\\nvalid 1\", \"Print stock 7, price 4.94 then valid 1.\");",
"h": "*ps -= 5; *pp *= 1.10; printf(\"stock %d, price %.2f\\n\", *ps, *pp);",
"s": "#include <stdio.h>\n\nint main(void) {\n    int stock = 12;\n    double price = 4.49;\n    int *ps = &stock;\n    double *pp = &price;\n    *ps -= 5;\n    *pp *= 1.10;\n    printf(\"stock %d, price %.2f\\n\", *ps, *pp);\n    printf(\"valid %d\\n\", ps != NULL);\n    return 0;\n}",
"deeper": "<p>Memory is one big array of bytes and an address is an index into it. On a 64-bit Mac a pointer is 8 bytes, whatever it points to.</p>\n<p>The <code>*</code> binds to the variable, not the type: <code>int *a, b;</code> makes a pointer <code>a</code> and a plain int <code>b</code>. Declaring one pointer per line avoids the trap.</p>\n<p>A \"segmentation fault\" is the operating system stopping your program for touching memory it doesn't own. It's the friendliest outcome of a pointer bug; the worst is silently corrupting other data.</p>",
"terms": [
[
"address",
"The location of a value in memory."
],
[
"pointer",
"A variable that stores an address."
],
[
"dereference",
"Following a pointer to the value it points to (*p)."
],
[
"NULL",
"A pointer value meaning \"points to nothing\"."
],
[
"segmentation fault",
"A crash from accessing memory the program doesn't own."
]
],
"mistakes": [
"Dereferencing an uninitialised or NULL pointer.",
"int *a, b; expecting two pointers.",
"Confusing p (the address) with *p (the value)."
],
"recap": [
"&x gives an address; *p follows one.",
"int *p declares a pointer to int.",
"Writing *p changes the pointed-to variable.",
"Initialise pointers; check for NULL."
],
"qs": [
{
"q": "What's printed?",
"w": "Changing *p changes a.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a = 5;\n    int *p = &a;\n    *p += 2;\n    printf(\"%d\\n\", a);\n    return 0;\n}",
"a": "7"
},
{
"q": "What does &x evaluate to?",
"w": "The address-of operator.",
"o": [
"The address of x",
"The value of x",
"A copy of x"
],
"a": 0
},
{
"q": "What's printed?",
"w": "p was re-pointed to b.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a = 1, b = 2;\n    int *p = &a;\n    p = &b;\n    *p = 9;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
"a": "1 9"
},
{
"q": "In int *a, b; what type is b?",
"w": "The * binds to a only.",
"o": [
"int",
"int *"
],
"a": 0
},
{
"q": "What's sizeof(char *) on a 64-bit Mac?",
"w": "All pointers are 8 bytes there.",
"a": "8"
},
{
"q": "What usually happens when you dereference NULL?",
"w": "It's undefined behaviour; usually a crash.",
"o": [
"A segmentation fault crash",
"It returns 0",
"The compiler refuses"
],
"a": 0
}
],
"exOut": "qty = 3, *p = 3\nafter *p = 10: qty = 10\np now points to other: *p = 42, qty still 10\np == &other? 1, p == &qty? 0\na pointer is 8 bytes on this machine\nnothing points nowhere; never dereference it"
},
{
"t": "Pointers as parameters",
"m": 14,
"b": "<p>Functions receive copies of their arguments. To let a function change the caller's variable, pass its address:</p>\n<pre><code>void swap(int *a, int *b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\nswap(&amp;x, &amp;y);</code></pre>\n<p>This is also how C functions return several results: through <strong>output parameters</strong>.</p>\n<pre><code>bool divide(int a, int b, int *quotient, int *remainder);   // returns success</code></pre>\n<ul><li>The standard library does this constantly: <code>scanf(\"%d\", &amp;n)</code> needs <code>&amp;</code> so it can store into <code>n</code>.</li><li>A common pattern: return a status (success/failure) and deliver the data through pointers.</li><li>Check pointer parameters for NULL when callers might pass it.</li><li>Passing a pointer to a large struct also avoids copying it (Level 3).</li></ul>",
"ex": "#include <stdio.h>\n#include <stdbool.h>\n\nvoid swap(int *a, int *b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\nbool split_minutes(int total, int *hours, int *minutes) {\n    if (total < 0 || hours == NULL || minutes == NULL) return false;\n    *hours = total / 60;\n    *minutes = total % 60;\n    return true;\n}\n\nvoid min_max(const int a[], int n, int *lo, int *hi) {\n    *lo = *hi = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] < *lo) *lo = a[i];\n        if (a[i] > *hi) *hi = a[i];\n    }\n}\n\nint main(void) {\n    int x = 1, y = 2;\n    swap(&x, &y);\n    printf(\"x=%d y=%d\\n\", x, y);\n    int h, m;\n    if (split_minutes(135, &h, &m)) printf(\"135 min = %dh %02dm\\n\", h, m);\n    if (!split_minutes(-5, &h, &m)) printf(\"-5 rejected\\n\");\n    int tips[] = {350, 120, 980, 400};\n    int lo, hi;\n    min_max(tips, 4, &lo, &hi);\n    printf(\"tips range %d..%d\\n\", lo, hi);\n    return 0;\n}",
"task": "<p>Write <code>bool parse_price(const char *s, int *cents)</code> that converts text like <code>\"12.34\"</code> (digits, one dot, exactly two digits after it) into cents, returning false for anything else without changing <code>*cents</code>. Also write <code>void apply_coupon(int *cents, int pct)</code> that reduces the price in place. For the inputs in the starter print <code>12.34 -> 1234</code>, <code>4.5 -> invalid</code>, <code>0.99 -> 99</code>, <code>abc -> invalid</code>, then <code>after coupon 1110</code> (10% off 1234, using integer math <code>* (100 - pct) / 100</code>).</p>",
"st": "#include <stdio.h>\n#include <stdbool.h>\n#include <ctype.h>\n\nint main(void) {\n    const char *inputs[] = {\"12.34\", \"4.5\", \"0.99\", \"abc\"};\n    int last = 0;\n    for (int i = 0; i < 4; i++) {\n        int cents = -1;\n        // parse inputs[i] and print the line\n    }\n    return 0;\n}",
"ck": "assert(/bool\\s+parse_price\\s*\\(\\s*const\\s+char\\s*\\*\\s*s\\s*,\\s*int\\s*\\*\\s*cents\\s*\\)/.test(code), \"Write bool parse_price(const char *s, int *cents).\");\nassert(/void\\s+apply_coupon\\s*\\(\\s*int\\s*\\*\\s*cents\\s*,\\s*int\\s+pct\\s*\\)/.test(code), \"Write void apply_coupon(int *cents, int pct).\");\nassert(/&\\s*cents/.test(code), \"Pass &cents to parse_price.\");\nassert(out.trim() === \"12.34 -> 1234\\n4.5 -> invalid\\n0.99 -> 99\\nabc -> invalid\\nafter coupon 1110\", \"Check the five lines.\");",
"h": "Walk the string: accumulate digits into dollars until '.', then require exactly two digits and the end ('\\0').",
"s": "#include <stdio.h>\n#include <stdbool.h>\n#include <ctype.h>\n\nbool parse_price(const char *s, int *cents) {\n    int dollars = 0, i = 0;\n    if (!isdigit((unsigned char) s[0])) return false;\n    while (isdigit((unsigned char) s[i])) {\n        dollars = dollars * 10 + (s[i] - '0');\n        i++;\n    }\n    if (s[i] != '.') return false;\n    if (!isdigit((unsigned char) s[i + 1]) || !isdigit((unsigned char) s[i + 2]) || s[i + 3] != '\\0') return false;\n    *cents = dollars * 100 + (s[i + 1] - '0') * 10 + (s[i + 2] - '0');\n    return true;\n}\n\nvoid apply_coupon(int *cents, int pct) {\n    *cents = *cents * (100 - pct) / 100;\n}\n\nint main(void) {\n    const char *inputs[] = {\"12.34\", \"4.5\", \"0.99\", \"abc\"};\n    int last = 0;\n    for (int i = 0; i < 4; i++) {\n        int cents = -1;\n        if (parse_price(inputs[i], &cents)) {\n            printf(\"%s -> %d\\n\", inputs[i], cents);\n            if (last == 0) last = cents;\n        } else {\n            printf(\"%s -> invalid\\n\", inputs[i]);\n        }\n    }\n    apply_coupon(&last, 10);\n    printf(\"after coupon %d\\n\", last);\n    return 0;\n}",
"deeper": "<p>Returning a status and writing results through pointers is the dominant error-handling style in C APIs (POSIX, SQLite, many embedded SDKs). The alternative, a special \"error value\" like -1, works only when that value can't be a valid result.</p>\n<p>C has no references (C++'s <code>int &amp;</code>): every \"pass by reference\" in C is really passing a pointer by value. The pointer itself is still a copy; reassigning it inside the function doesn't affect the caller's pointer.</p>\n<p>Parsing input yourself character by character, as here, is tedious but precise. Level 4 introduces <code>strtol</code> and <code>sscanf</code> for common cases.</p>",
"terms": [
[
"output parameter",
"A pointer parameter the function writes a result into."
],
[
"pass by pointer",
"Passing an address so the function can modify the original."
],
[
"status return",
"Returning success or failure, with data via pointers."
]
],
"mistakes": [
"Forgetting & when calling (passing the value instead of the address).",
"Writing through a NULL output pointer.",
"Changing the pointer instead of *pointer."
],
"recap": [
"Pass &x to let a function change x.",
"Inside: *p = value.",
"Return status, deliver data through pointers.",
"Check pointer parameters when NULL is possible."
],
"qs": [
{
"q": "What's printed?",
"w": "Written through the pointer.",
"p": 1,
"c": "#include <stdio.h>\nvoid set(int *p) { *p = 42; }\nint main(void) {\n    int x = 0;\n    set(&x);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"a": "42"
},
{
"q": "What's printed?",
"w": "Reassigning the pointer copy doesn't touch x.",
"p": 1,
"c": "#include <stdio.h>\nvoid reset(int *p) { int local = 0; p = &local; }\nint main(void) {\n    int x = 7;\n    reset(&x);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"a": "7"
},
{
"q": "Why does scanf(\"%d\", &n) need the &?",
"w": "scanf writes through the pointer.",
"o": [
"So scanf can store the value into n",
"To print the address",
"It's optional"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two results via output parameters.",
"p": 1,
"c": "#include <stdio.h>\nvoid divmod(int a, int b, int *q, int *r) { *q = a / b; *r = a % b; }\nint main(void) {\n    int q, r;\n    divmod(17, 5, &q, &r);\n    printf(\"%d %d\\n\", q, r);\n    return 0;\n}",
"a": "3 2"
},
{
"q": "Does C have reference parameters like C++'s int &?",
"w": "Everything is by value; pointers are values too.",
"o": [
"No, it passes pointers",
"Yes"
],
"a": 0
},
{
"q": "What's the name for a pointer parameter a function writes its result into?",
"w": "A common C pattern.",
"a": "output parameter"
}
],
"exOut": "x=2 y=1\n135 min = 2h 15m\n-5 rejected\ntips range 120..980"
},
{
"t": "Pointer arithmetic and arrays",
"m": 14,
"b": "<p>Adding an integer to a pointer moves it by that many <em>elements</em>, not bytes: if <code>p</code> points to an <code>int</code>, <code>p + 1</code> is 4 bytes further on.</p>\n<pre><code>int a[] = {10, 20, 30, 40};\nint *p = a;          // same as &amp;a[0]: arrays decay to pointers\n*(p + 2)             // 30, exactly the same as a[2] and p[2]\np++;                 // now points to a[1]\nint *end = a + 4;    // one past the end: valid to compute and compare, not to dereference\nptrdiff_t n = end - a;   // 4: subtracting pointers gives an element count</code></pre>\n<ul><li><code>a[i]</code> is defined as <code>*(a + i)</code>. That's why arrays and pointers feel interchangeable.</li><li>Differences: an array is a block of storage (<code>sizeof</code> gives its full size; it can't be reassigned); a pointer is a variable holding an address.</li><li>Pointer loops are idiomatic C: <code>for (int *q = a; q &lt; a + n; q++) sum += *q;</code></li><li>Only arithmetic within one array (plus the one-past-the-end position) is defined.</li></ul>",
"ex": "#include <stdio.h>\n#include <stddef.h>\n\nint main(void) {\n    int a[] = {10, 20, 30, 40, 50};\n    int *p = a;\n    printf(\"a[2] = %d, *(p + 2) = %d, p[2] = %d, 2[a] = %d\\n\", a[2], *(p + 2), p[2], 2[a]);\n    p++;\n    printf(\"after p++: *p = %d\\n\", *p);\n    int *end = a + 5;\n    printf(\"elements: %td\\n\", end - a);\n    int sum = 0;\n    for (int *q = a; q < end; q++) sum += *q;\n    printf(\"sum via pointers: %d\\n\", sum);\n    printf(\"bytes between a[0] and a[1]: %td\\n\", (char *) &a[1] - (char *) &a[0]);\n    printf(\"sizeof a = %zu, sizeof p = %zu\\n\", sizeof a, sizeof p);\n    return 0;\n}",
"task": "<p>Using only pointer arithmetic (no square brackets except in the array declaration), write <code>int *find(int *begin, int *end, int target)</code> returning a pointer to the first match or <code>end</code> if none, and <code>void reverse_range(int *begin, int *end)</code> that reverses the elements in place with two pointers moving toward each other. Print <code>found 23 at index 4</code>, <code>99 not found</code> and the reversed array <code>42 23 16 15 8 4</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int a[] = {4, 8, 15, 16, 23, 42};\n    int n = 6;\n\n    return 0;\n}",
"ck": "const body = code.replace(/int\\s+a\\s*\\[\\s*\\]\\s*=\\s*\\{[^}]*\\}/, \"\");\nassert(!/\\[/.test(body), \"Use pointer arithmetic: no square brackets outside the array declaration.\");\nassert(/int\\s*\\*\\s*find\\s*\\(\\s*int\\s*\\*\\s*begin\\s*,\\s*int\\s*\\*\\s*end\\s*,\\s*int\\s+target\\s*\\)/.test(code), \"Write int *find(int *begin, int *end, int target).\");\nassert(/void\\s+reverse_range\\s*\\(\\s*int\\s*\\*\\s*begin\\s*,\\s*int\\s*\\*\\s*end\\s*\\)/.test(code), \"Write void reverse_range(int *begin, int *end).\");\nassert(out.trim() === \"found 23 at index 4\\n99 not found\\n42 23 16 15 8 4\", \"Check the three lines.\");",
"h": "reverse_range: end--; while (begin < end) { int t = *begin; *begin = *end; *end = t; begin++; end--; }",
"s": "#include <stdio.h>\n\nint *find(int *begin, int *end, int target) {\n    for (int *p = begin; p < end; p++) {\n        if (*p == target) return p;\n    }\n    return end;\n}\n\nvoid reverse_range(int *begin, int *end) {\n    end--;\n    while (begin < end) {\n        int t = *begin;\n        *begin = *end;\n        *end = t;\n        begin++;\n        end--;\n    }\n}\n\nint main(void) {\n    int a[] = {4, 8, 15, 16, 23, 42};\n    int n = 6;\n    int *hit = find(a, a + n, 23);\n    if (hit != a + n) printf(\"found %d at index %td\\n\", *hit, hit - a);\n    if (find(a, a + n, 99) == a + n) printf(\"99 not found\\n\");\n    reverse_range(a, a + n);\n    for (int *p = a; p < a + n; p++) printf(p == a ? \"%d\" : \" %d\", *p);\n    printf(\"\\n\");\n    return 0;\n}",
"deeper": "<p>The begin/end (\"half-open range\") convention, where end points one past the last element, is everywhere: C++ iterators, Python slices, Go and Rust ranges. It makes empty ranges (begin == end) and lengths (end - begin) natural.</p>\n<p><code>2[a]</code> compiles because <code>a[2]</code> means <code>*(a + 2)</code>, and addition commutes. A famous curiosity; never write it.</p>\n<p>Indexing and pointer loops compile to the same machine code with optimisation on; choose whichever reads better. Pointer style dominates in C's standard library and older code.</p>",
"terms": [
[
"pointer arithmetic",
"Adding or subtracting integers to move a pointer by elements."
],
[
"half-open range",
"[begin, end): end points one past the last element."
],
[
"ptrdiff_t",
"The signed type of a pointer difference (%td)."
],
[
"one past the end",
"A valid pointer position that must not be dereferenced."
]
],
"mistakes": [
"Dereferencing the end pointer.",
"Assuming p + 1 moves one byte.",
"Comparing pointers from different arrays."
],
"recap": [
"p + i moves i elements.",
"a[i] == *(a + i).",
"end - begin = element count.",
"Half-open ranges: [begin, end)."
],
"qs": [
{
"q": "What's printed?",
"w": "p starts at a[1].",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {5, 10, 15, 20};\n    int *p = a + 1;\n    printf(\"%d %d\\n\", *p, *(p + 2));\n    return 0;\n}",
"a": "10 20"
},
{
"q": "If int *p points to address 1000 and ints are 4 bytes, where does p + 3 point?",
"w": "3 elements × 4 bytes.",
"o": [
"1012",
"1003",
"1004"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A difference counts elements.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    double d[5];\n    double *s = d, *e = d + 5;\n    printf(\"%td\\n\", e - s);\n    return 0;\n}",
"a": "5"
},
{
"q": "What's printed?",
"w": "*p++ uses p then advances it.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {1, 2, 3};\n    int *p = a;\n    *p++ = 9;\n    printf(\"%d %d %d %d\\n\", a[0], a[1], a[2], *p);\n    return 0;\n}",
"a": "9 2 3 2"
},
{
"q": "Is it legal to dereference a pointer one past the end of an array?",
"w": "Only compute and compare it.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "How is a[i] defined in C?",
"w": "Pointer arithmetic plus dereference.",
"a": [
"*(a + i)",
"*(a+i)"
]
}
],
"exOut": "a[2] = 30, *(p + 2) = 30, p[2] = 30, 2[a] = 30\nafter p++: *p = 20\nelements: 5\nsum via pointers: 150\nbytes between a[0] and a[1]: 4\nsizeof a = 20, sizeof p = 8"
},
{
"t": "const and pointers",
"m": 10,
"b": "<p>With pointers, <code>const</code> can apply to the data, to the pointer, or both. Read declarations right to left:</p>\n<table><tr><th>Declaration</th><th>Meaning</th></tr>\n<tr><td><code>const int *p</code></td><td>pointer to <strong>const int</strong>: can't change <code>*p</code>, can re-point <code>p</code></td></tr>\n<tr><td><code>int *const p</code></td><td><strong>const pointer</strong> to int: can change <code>*p</code>, can't re-point</td></tr>\n<tr><td><code>const int *const p</code></td><td>neither</td></tr></table>\n<p><strong>Const correctness</strong>: any pointer parameter a function only reads should be <code>const</code>. It documents the promise, lets callers pass read-only data (like string literals), and makes the compiler catch accidental writes.</p>\n<p>You can pass a non-const pointer where const is expected, but not the reverse without a cast, and casting away const to modify truly const data is undefined behaviour.</p>",
"ex": "#include <stdio.h>\n#include <ctype.h>\n\nint count_upper(const char *s) {\n    int n = 0;\n    for (; *s != '\\0'; s++)            /* re-pointing s is fine */\n        if (isupper((unsigned char) *s)) n++;\n    /* *s = 'x';  would not compile: the data is const */\n    return n;\n}\n\nvoid shout(char *s) {\n    for (; *s; s++) *s = (char) toupper((unsigned char) *s);\n}\n\nint main(void) {\n    char msg[] = \"Out For Delivery\";\n    printf(\"%d capitals\\n\", count_upper(msg));\n    printf(\"%d capitals in a literal\\n\", count_upper(\"ABC def\"));\n    shout(msg);\n    printf(\"%s\\n\", msg);\n    int a = 1, b = 2;\n    int *const fixed = &a;\n    *fixed = 10;          /* allowed */\n    /* fixed = &b;  would not compile */\n    const int *view = &a;\n    view = &b;            /* allowed */\n    printf(\"a=%d *view=%d\\n\", a, *view);\n    return 0;\n}",
"task": "<p>Write <code>int count_char(const char *s, char c)</code>, <code>const char *last_word(const char *s)</code> (returns a pointer into <code>s</code> just after its last space, or <code>s</code> itself if there's none) and <code>void capitalize_words(char *s)</code> (uppercases the first letter of each word). Mark parameters const exactly when the function doesn't modify the text. For the address in the starter, print the number of <code>'e'</code> characters (<code>2</code>), its last word (<code>rd</code>), then the capitalised address (<code>12 Elm St Apt 4 Maple Rd</code>).</p>",
"st": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char address[] = \"12 elm st apt 4 maple rd\";\n\n    return 0;\n}",
"ck": "assert(/int\\s+count_char\\s*\\(\\s*const\\s+char\\s*\\*\\s*s\\s*,\\s*char\\s+c\\s*\\)/.test(code), \"count_char takes const char *s.\");\nassert(/const\\s+char\\s*\\*\\s*last_word\\s*\\(\\s*const\\s+char\\s*\\*\\s*s\\s*\\)/.test(code), \"Write const char *last_word(const char *s).\");\nassert(/void\\s+capitalize_words\\s*\\(\\s*char\\s*\\*\\s*s\\s*\\)/.test(code), \"capitalize_words takes a non-const char *s.\");\nassert(out.trim() === \"2\\nrd\\n12 Elm St Apt 4 Maple Rd\", \"Print 2, rd, then 12 Elm St Apt 4 Maple Rd.\");",
"h": "capitalize_words: uppercase s[i] when i == 0 or s[i - 1] == ' '.",
"s": "#include <stdio.h>\n#include <ctype.h>\n\nint count_char(const char *s, char c) {\n    int n = 0;\n    for (; *s; s++) if (*s == c) n++;\n    return n;\n}\n\nconst char *last_word(const char *s) {\n    const char *start = s;\n    for (const char *p = s; *p; p++) {\n        if (*p == ' ') start = p + 1;\n    }\n    return start;\n}\n\nvoid capitalize_words(char *s) {\n    for (size_t i = 0; s[i]; i++) {\n        if (i == 0 || s[i - 1] == ' ') s[i] = (char) toupper((unsigned char) s[i]);\n    }\n}\n\nint main(void) {\n    char address[] = \"12 elm st apt 4 maple rd\";\n    printf(\"%d\\n\", count_char(address, 'e'));\n    printf(\"%s\\n\", last_word(address));\n    capitalize_words(address);\n    printf(\"%s\\n\", address);\n    return 0;\n}",
"deeper": "<p>The standard library's string functions show const correctness in action: <code>size_t strlen(const char *s)</code>, <code>char *strcpy(char *dst, const char *src)</code>. The prototype alone tells you which arguments get modified.</p>\n<p><code>strchr</code> takes a <code>const char *</code> but returns a plain <code>char *</code> (pointing into the same string), a historical compromise that C23 fixes with type-generic versions.</p>\n<p>Declaring <code>const</code> doesn't make code faster in general; it's for correctness and communication.</p>",
"terms": [
[
"const correctness",
"Marking everything that isn't modified as const."
],
[
"pointer to const",
"const T *p: the pointed-to data is read-only through p."
],
[
"const pointer",
"T *const p: the pointer itself can't be re-pointed."
]
],
"mistakes": [
"Leaving read-only parameters non-const.",
"Confusing const int * with int *const.",
"Casting away const to modify data."
],
"recap": [
"Read right to left.",
"const T *: read-only data.",
"T *const: fixed pointer.",
"Make read-only parameters const."
],
"qs": [
{
"q": "In const char *p, what's read-only?",
"w": "Pointer to const char.",
"o": [
"The characters p points to",
"The pointer p",
"Both"
],
"a": 0
},
{
"q": "In char *const p, can you write *p = 'x'?",
"w": "The pointer is const; the data isn't.",
"o": [
"Yes",
"No"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Pointer difference.",
"p": 1,
"c": "#include <stdio.h>\nint len(const char *s) { const char *p = s; while (*p) p++; return (int) (p - s); }\nint main(void) {\n    printf(\"%d\\n\", len(\"delivery\"));\n    return 0;\n}",
"a": "8"
},
{
"q": "Which strcpy parameter is const?",
"w": "char *strcpy(char *dst, const char *src).",
"o": [
"The source",
"The destination",
"Neither"
],
"a": 0
},
{
"q": "Why can you pass a string literal to a const char * parameter but not to char *?",
"w": "The type matches the promise.",
"o": [
"Literals are read-only, and const char * promises not to write",
"Literals are integers",
"char * is for numbers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Re-pointing a pointer-to-const is allowed.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a = 3, b = 4;\n    const int *p = &a;\n    p = &b;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
"a": "4"
}
],
"exOut": "3 capitals\n3 capitals in a literal\nOUT FOR DELIVERY\na=10 *view=2"
},
{
"t": "Strings, char pointers and safe copying",
"m": 14,
"b": "<p>Most string work in C is pointer work. The classic <code>&lt;string.h&gt;</code> functions trust you to provide big enough buffers:</p>\n<ul><li><code>strcpy(dst, src)</code> and <code>strcat(dst, src)</code> write until <code>src</code>'s terminator, overflowing <code>dst</code> if it's too small. Avoid them for anything not fully under your control.</li><li><code>strncpy(dst, src, n)</code> sounds safe but <em>doesn't</em> add <code>'\\0'</code> if <code>src</code> is too long. Easy to misuse.</li><li><code>snprintf(buf, sizeof buf, \"...\", ...)</code> is the practical safe tool: it never writes more than the size, always terminates, and returns how long the full result would have been (so you can detect truncation).</li><li><code>memcpy(dst, src, nbytes)</code> copies raw bytes; <code>memset(p, 0, nbytes)</code> fills them; <code>memcmp</code> compares.</li></ul>\n<pre><code>char line[32];\nint needed = snprintf(line, sizeof line, \"%s x%d\", name, qty);\nif (needed &gt;= (int) sizeof line) { /* truncated */ }</code></pre>",
"ex": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char label[16];\n    int n = snprintf(label, sizeof label, \"%s-%04d\", \"SKU\", 42);\n    printf(\"'%s' (%d chars)\\n\", label, n);\n\n    char small[8];\n    n = snprintf(small, sizeof small, \"%s\", \"Peanut butter\");\n    printf(\"'%s' truncated? %s (needed %d)\\n\", small, n >= (int) sizeof small ? \"yes\" : \"no\", n);\n\n    char bad[4];\n    strncpy(bad, \"pancakes\", sizeof bad);   /* no terminator added! */\n    bad[sizeof bad - 1] = '\\0';              /* must terminate by hand */\n    printf(\"strncpy then terminate: '%s'\\n\", bad);\n\n    int a[4] = {1, 2, 3, 4}, b[4];\n    memcpy(b, a, sizeof a);\n    memset(a, 0, sizeof a);\n    printf(\"b[3] = %d, a[3] = %d, equal: %d\\n\", b[3], a[3], memcmp(a, b, sizeof a) == 0);\n\n    const char *s = \"milk,eggs,bread\";\n    const char *comma = strchr(s, ',');\n    printf(\"first item: %.*s\\n\", (int) (comma - s), s);\n    return 0;\n}",
"task": "<p>Write <code>bool make_label(char *out, size_t size, const char *name, int qty, int cents)</code> that formats <code>NAME xQTY $D.CC</code> with <code>snprintf</code> and returns false if the result was truncated. Using a 20-byte buffer, print the label or <code>TOO LONG</code> for each product in the starter: <code>Oats x2 $8.98</code>, <code>TOO LONG</code>, <code>Tea x1 $3.49</code>. Then copy the first label into a second buffer with <code>memcpy</code> (including the terminator) and print it again.</p>",
"st": "#include <stdio.h>\n#include <string.h>\n#include <stdbool.h>\n\nint main(void) {\n    const char *names[] = {\"Oats\", \"Organic peanut butter\", \"Tea\"};\n    int qty[] = {2, 1, 1};\n    int cents[] = {898, 799, 349};\n    char buf[20], first[20] = \"\";\n\n    return 0;\n}",
"ck": "assert(/bool\\s+make_label\\s*\\(\\s*char\\s*\\*\\s*out\\s*,\\s*size_t\\s+size/.test(code), \"Write bool make_label(char *out, size_t size, ...).\");\nassert(/snprintf\\s*\\(/.test(code) && /memcpy\\s*\\(/.test(code), \"Use snprintf and memcpy.\");\nassert(!/strcpy\\s*\\(|strcat\\s*\\(/.test(code), \"Don't use strcpy or strcat.\");\nassert(out.trim() === \"Oats x2 $8.98\\nTOO LONG\\nTea x1 $3.49\\nOats x2 $8.98\", \"Check the four lines.\");",
"h": "int n = snprintf(out, size, \"%s x%d $%d.%02d\", name, qty, cents / 100, cents % 100); return n >= 0 && (size_t) n < size;",
"s": "#include <stdio.h>\n#include <string.h>\n#include <stdbool.h>\n\nbool make_label(char *out, size_t size, const char *name, int qty, int cents) {\n    int n = snprintf(out, size, \"%s x%d $%d.%02d\", name, qty, cents / 100, cents % 100);\n    return n >= 0 && (size_t) n < size;\n}\n\nint main(void) {\n    const char *names[] = {\"Oats\", \"Organic peanut butter\", \"Tea\"};\n    int qty[] = {2, 1, 1};\n    int cents[] = {898, 799, 349};\n    char buf[20], first[20] = \"\";\n    for (int i = 0; i < 3; i++) {\n        if (make_label(buf, sizeof buf, names[i], qty[i], cents[i])) {\n            printf(\"%s\\n\", buf);\n            if (first[0] == '\\0') memcpy(first, buf, strlen(buf) + 1);\n        } else {\n            printf(\"TOO LONG\\n\");\n        }\n    }\n    printf(\"%s\\n\", first);\n    return 0;\n}",
"deeper": "<p>Buffer overflows from <code>strcpy</code>, <code>strcat</code>, <code>sprintf</code> and <code>gets</code> (removed from the language in C11) caused decades of security vulnerabilities. Microsoft banned them in its own code; OpenBSD introduced <code>strlcpy</code>/<code>strlcat</code> (available on macOS, and in glibc since 2.38) which always terminate and return the length they tried to create.</p>\n<p><code>%.*s</code> prints at most N characters, where N comes from the argument list: handy for printing part of a string without copying.</p>\n<p><code>memcpy</code> requires non-overlapping buffers; use <code>memmove</code> when source and destination might overlap.</p>",
"terms": [
[
"snprintf",
"Formats into a buffer with a size limit, always terminating."
],
[
"truncation",
"Output cut short because the buffer was too small."
],
[
"memcpy",
"Copies a number of bytes between non-overlapping buffers."
],
[
"memset",
"Fills bytes with a value."
],
[
"strlcpy",
"A BSD copy function that always terminates (available on macOS)."
]
],
"mistakes": [
"strcpy/strcat into fixed buffers.",
"Assuming strncpy terminates.",
"Ignoring snprintf's return value."
],
"recap": [
"snprintf(buf, sizeof buf, ...) for safe formatting.",
"Check the return value for truncation.",
"memcpy/memset for raw bytes.",
"Never use gets; avoid strcpy/strcat."
],
"qs": [
{
"q": "What does snprintf return?",
"w": "Compare it with the buffer size.",
"o": [
"The length the full output would have had",
"The number of bytes written, always",
"0 on success"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Five characters fit plus the terminator; 7 were needed.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    char b[6];\n    int n = snprintf(b, sizeof b, \"%d\", 1234567);\n    printf(\"%s %d\\n\", b, n);\n    return 0;\n}",
"a": "12345 7"
},
{
"q": "Does strncpy always add a terminator?",
"w": "Only if the source is shorter than n.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "memset fills bytes.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[10];\n    memset(s, 'z', 3);\n    s[3] = '\\0';\n    printf(\"%s\\n\", s);\n    return 0;\n}",
"a": "zzz"
},
{
"q": "Which function should you use when source and destination overlap?",
"w": "memcpy assumes no overlap.",
"a": "memmove"
},
{
"q": "Which function was removed from C in C11 because it can't be used safely?",
"w": "It reads a line with no size limit.",
"o": [
"gets",
"puts",
"fgets"
],
"a": 0
}
],
"exOut": "'SKU-0042' (8 chars)\n'Peanut ' truncated? yes (needed 13)\nstrncpy then terminate: 'pan'\nb[3] = 4, a[3] = 0, equal: 0\nfirst item: milk"
},
{
"t": "Returning pointers and dangling pointers",
"m": 12,
"b": "<p>A function may return a pointer, but only to memory that will still exist after it returns:</p>\n<ul><li><strong>Safe</strong>: a pointer into data the caller passed in (<code>strchr</code> returns a pointer into your string), a string literal, a <code>static</code> variable, or memory from <code>malloc</code> (Level 3).</li><li><strong>Dangling</strong>: a pointer to a local variable. The local's stack frame is gone after the return; the pointer still holds the address, but using it is undefined behaviour. It may even appear to work until something else reuses that memory.</li></ul>\n<pre><code>char *bad(void) {\n    char buf[16] = \"temporary\";\n    return buf;            // dangling! the compiler warns: address of local returned\n}</code></pre>\n<p>The usual C patterns: the caller provides the buffer (<code>void format(char *out, size_t size, ...)</code>), or the function allocates and the caller frees (documented clearly). Returning NULL signals \"not found\" or failure.</p>",
"ex": "#include <stdio.h>\n#include <string.h>\n\nconst char *status_text(int code) {           /* literals: always safe */\n    switch (code) {\n        case 0: return \"placed\";\n        case 1: return \"out for delivery\";\n        case 2: return \"delivered\";\n        default: return \"unknown\";\n    }\n}\n\nchar *find_sku(char *line) {                  /* pointer into the caller's data */\n    char *p = strstr(line, \"SKU:\");\n    return p ? p + 4 : NULL;\n}\n\nconst char *ticket_label(int n) {             /* static buffer: safe but shared */\n    static char buf[16];\n    snprintf(buf, sizeof buf, \"T-%03d\", n);\n    return buf;\n}\n\nint main(void) {\n    printf(\"%s\\n\", status_text(1));\n    char line[] = \"order 1007 SKU:PB-12 qty 2\";\n    char *sku = find_sku(line);\n    if (sku) printf(\"sku starts: %.5s\\n\", sku);\n    if (!find_sku(\"no code here\")) printf(\"not found -> NULL\\n\");\n    const char *a = ticket_label(7);\n    const char *b = ticket_label(8);\n    printf(\"a=%s b=%s (both point to the same static buffer!)\\n\", a, b);\n    return 0;\n}",
"task": "<p>Write <code>const char *find_field(const char *record, const char *key)</code> that returns a pointer to the value after <code>key=</code> in a record like <code>\"name=Ana;zone=north;rating=5\"</code>, or NULL if the key isn't present. Write <code>size_t field_len(const char *value)</code> giving the length up to the next <code>;</code> or the end. Print <code>zone: north</code>, <code>rating: 5</code> and <code>phone: (missing)</code>, printing each value with <code>%.*s</code> (no copying).</p>",
"st": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char *record = \"name=Ana;zone=north;rating=5\";\n    const char *keys[] = {\"zone\", \"rating\", \"phone\"};\n\n    return 0;\n}",
"ck": "assert(/const\\s+char\\s*\\*\\s*find_field\\s*\\(\\s*const\\s+char\\s*\\*\\s*record\\s*,\\s*const\\s+char\\s*\\*\\s*key\\s*\\)/.test(code), \"Write const char *find_field(const char *record, const char *key).\");\nassert(/%\\.\\*s/.test(code), \"Print values with %.*s.\");\nassert(/NULL/.test(code), \"Return NULL when the key is missing.\");\nassert(out.trim() === \"zone: north\\nrating: 5\\nphone: (missing)\", \"Check the three lines.\");",
"h": "Loop over each field start (the record start, or just after each ';'); compare with strncmp(p, key, strlen(key)) and check p[strlen(key)] == '='.",
"s": "#include <stdio.h>\n#include <string.h>\n\nconst char *find_field(const char *record, const char *key) {\n    size_t klen = strlen(key);\n    const char *p = record;\n    while (p != NULL && *p != '\\0') {\n        if (strncmp(p, key, klen) == 0 && p[klen] == '=') return p + klen + 1;\n        p = strchr(p, ';');\n        if (p != NULL) p++;\n    }\n    return NULL;\n}\n\nsize_t field_len(const char *value) {\n    const char *end = strchr(value, ';');\n    return end ? (size_t) (end - value) : strlen(value);\n}\n\nint main(void) {\n    const char *record = \"name=Ana;zone=north;rating=5\";\n    const char *keys[] = {\"zone\", \"rating\", \"phone\"};\n    for (int i = 0; i < 3; i++) {\n        const char *v = find_field(record, keys[i]);\n        if (v) printf(\"%s: %.*s\\n\", keys[i], (int) field_len(v), v);\n        else printf(\"%s: (missing)\\n\", keys[i]);\n    }\n    return 0;\n}",
"deeper": "<p>Returning pointers into existing data is zero-copy and fast, but the result is only valid while the original lives. Rust's borrow checker turns exactly this rule into compile-time errors; in C it's on you.</p>\n<p>Static buffers (as in <code>ticket_label</code>, and in old library functions like <code>asctime</code> and <code>inet_ntoa</code>) are overwritten by the next call and aren't thread-safe; the modern versions take a caller-provided buffer.</p>\n<p>Compile with <code>-fsanitize=address</code> and a use of a dangling stack pointer is reported as \"stack-use-after-return\" (with the extra option <code>detect_stack_use_after_return=1</code>).</p>",
"terms": [
[
"dangling pointer",
"A pointer to memory that no longer exists or was freed."
],
[
"stack frame",
"A function call's storage for locals, discarded on return."
],
[
"zero-copy",
"Referring to existing data instead of copying it."
]
],
"mistakes": [
"Returning the address of a local variable.",
"Keeping two results from a function that uses a static buffer.",
"Not checking for a NULL \"not found\" result."
],
"recap": [
"Return pointers to data that outlives the call.",
"Never return a local's address.",
"Caller-provided buffers are the C standard pattern.",
"NULL means not found or failure."
],
"qs": [
{
"q": "Why is returning the address of a local array a bug?",
"w": "A dangling pointer.",
"o": [
"The local's memory is gone after the function returns",
"Arrays can't be returned as pointers",
"It's slow"
],
"a": 0
},
{
"q": "Which of these is safe to return from a function?",
"w": "Literals live for the whole program.",
"o": [
"A pointer to a string literal",
"A pointer to a local int",
"A pointer to a local char array"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A pointer into the original string.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    const char *s = \"user@example.com\";\n    const char *at = strchr(s, '@');\n    printf(\"%s\\n\", at ? at + 1 : \"none\");\n    return 0;\n}",
"a": "example.com"
},
{
"q": "What's printed?",
"w": "Both calls share one static buffer.",
"p": 1,
"c": "#include <stdio.h>\nconst char *name(int i) { static char b[8]; snprintf(b, sizeof b, \"n%d\", i); return b; }\nint main(void) {\n    const char *x = name(1);\n    name(2);\n    printf(\"%s\\n\", x);\n    return 0;\n}",
"a": "n2"
},
{
"q": "What does a function typically return to mean \"not found\" for pointers?",
"w": "Check before using.",
"a": "NULL"
},
{
"q": "What's printed?",
"w": "Precision from the argument list.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%.*s|\\n\", 3, \"abcdef\");\n    return 0;\n}",
"a": "abc|"
}
],
"exOut": "out for delivery\nsku starts: PB-12\nnot found -> NULL\na=T-008 b=T-008 (both point to the same static buffer!)"
},
{
"t": "Pointers to pointers and argv",
"m": 12,
"b": "<p>A pointer can point to another pointer: <code>int **pp</code>. Two common uses:</p>\n<ul><li><strong>Arrays of strings</strong>: <code>const char *names[] = {\"Ana\", \"Ben\"};</code> is an array of pointers; passed to a function it becomes <code>const char **</code>.</li><li><strong>Changing the caller's pointer</strong>: to let a function re-point a pointer (advance a parser, allocate memory and hand it back), pass the pointer's address: <code>void skip_spaces(const char **p)</code>.</li></ul>\n<p><code>main</code> can receive the command-line arguments:</p>\n<pre><code>int main(int argc, char *argv[])   // argv[0] is the program name; argv[argc] is NULL\n// ./report sales.csv --top 5   →  argc 4, argv[1] \"sales.csv\", argv[2] \"--top\", argv[3] \"5\"</code></pre>\n<p>In this course's checker programs run without arguments, so exercises build their own argv-style arrays; on your Mac you can pass real ones.</p>",
"ex": "#include <stdio.h>\n#include <ctype.h>\n\nvoid skip_spaces(const char **p) {\n    while (isspace((unsigned char) **p)) (*p)++;\n}\n\nint read_number(const char **p) {\n    int n = 0;\n    while (isdigit((unsigned char) **p)) {\n        n = n * 10 + (**p - '0');\n        (*p)++;\n    }\n    return n;\n}\n\nvoid print_all(const char **items, int n) {\n    for (int i = 0; i < n; i++) printf(\"  [%d] %s\\n\", i, items[i]);\n}\n\nint main(int argc, char *argv[]) {\n    printf(\"program got %d argument(s) besides its name\\n\", argc - 1);\n    const char *names[] = {\"Ana\", \"Ben\", \"Cy\"};\n    print_all(names, 3);\n    const char *cursor = \"   42   7  1300\";\n    int total = 0;\n    while (*cursor) {\n        skip_spaces(&cursor);\n        if (*cursor) total += read_number(&cursor);\n    }\n    printf(\"total of numbers: %d\\n\", total);\n    (void) argv;\n    return 0;\n}",
"task": "<p>Write a tiny option parser: <code>int parse_args(int argc, const char *argv[], int *top, const char **file)</code> that understands <code>--top N</code> (sets <code>*top</code>) and a single file name (any argument not starting with <code>-</code>, sets <code>*file</code>), returning 0 on success or -1 for an unknown option or a missing number. Run it on the three simulated command lines in the starter, printing <code>file=sales.csv top=5</code>, <code>file=jan.csv top=10</code> (the default) and <code>error</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void) {\n    const char *run1[] = {\"report\", \"sales.csv\", \"--top\", \"5\", NULL};\n    const char *run2[] = {\"report\", \"jan.csv\", NULL};\n    const char *run3[] = {\"report\", \"--verbose\", NULL};\n    const char **runs[] = {run1, run2, run3};\n    int counts[] = {4, 2, 2};\n\n    return 0;\n}",
"ck": "assert(/int\\s+parse_args\\s*\\(\\s*int\\s+argc\\s*,\\s*const\\s+char\\s*\\*\\s*argv\\s*\\[\\s*\\]\\s*,\\s*int\\s*\\*\\s*top\\s*,\\s*const\\s+char\\s*\\*\\*\\s*file\\s*\\)/.test(code), \"Write int parse_args(int argc, const char *argv[], int *top, const char **file).\");\nassert(/strcmp\\s*\\(/.test(code), \"Compare options with strcmp.\");\nassert(out.trim() === \"file=sales.csv top=5\\nfile=jan.csv top=10\\nerror\", \"Check the three lines.\");",
"h": "for (int i = 1; i < argc; i++) { if (strcmp(argv[i], \"--top\") == 0) { if (i + 1 >= argc) return -1; *top = atoi(argv[++i]); } else if (argv[i][0] == '-') return -1; else *file = argv[i]; }",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint parse_args(int argc, const char *argv[], int *top, const char **file) {\n    for (int i = 1; i < argc; i++) {\n        if (strcmp(argv[i], \"--top\") == 0) {\n            if (i + 1 >= argc) return -1;\n            *top = atoi(argv[++i]);\n        } else if (argv[i][0] == '-') {\n            return -1;\n        } else {\n            *file = argv[i];\n        }\n    }\n    return 0;\n}\n\nint main(void) {\n    const char *run1[] = {\"report\", \"sales.csv\", \"--top\", \"5\", NULL};\n    const char *run2[] = {\"report\", \"jan.csv\", NULL};\n    const char *run3[] = {\"report\", \"--verbose\", NULL};\n    const char **runs[] = {run1, run2, run3};\n    int counts[] = {4, 2, 2};\n    for (int r = 0; r < 3; r++) {\n        int top = 10;\n        const char *file = \"(none)\";\n        if (parse_args(counts[r], runs[r], &top, &file) == 0) printf(\"file=%s top=%d\\n\", file, top);\n        else printf(\"error\\n\");\n    }\n    return 0;\n}",
"deeper": "<p><code>atoi</code> can't report errors (it returns 0 for \"abc\"); Level 4 replaces it with <code>strtol</code>. Real programs use <code>getopt</code> (POSIX, available on macOS) or <code>getopt_long</code> for option parsing.</p>\n<p>The declaration <code>char *argv[]</code> in a parameter is the same as <code>char **argv</code>; both forms are common.</p>\n<p>A <code>const char **</code> can't receive a <code>char **</code> without a cast, one of C's surprising const rules (it closes a loophole that would let you write to const data).</p>",
"terms": [
[
"pointer to pointer",
"A variable holding the address of a pointer (T **)."
],
[
"argc / argv",
"The count and array of command-line argument strings."
],
[
"command-line argument",
"A word typed after the program name."
]
],
"mistakes": [
"Reading argv[i + 1] without checking i + 1 < argc.",
"Using atoi without error checking.",
"Forgetting (*p)++ needs parentheses (*p++ advances the outer pointer)."
],
"recap": [
"T ** points to a T *.",
"Pass &ptr to let a function re-point it.",
"argv[0] is the program; argv[argc] is NULL.",
"Arrays of strings are arrays of pointers."
],
"qs": [
{
"q": "What's argv[0]?",
"w": "User arguments start at argv[1].",
"o": [
"The program's name",
"The first user argument",
"NULL"
],
"a": 0
},
{
"q": "For ./tool a b c, what's argc?",
"w": "Program name plus three.",
"a": "4"
},
{
"q": "What's printed?",
"w": "The caller's pointer moved.",
"p": 1,
"c": "#include <stdio.h>\nvoid advance(const char **p) { (*p) += 2; }\nint main(void) {\n    const char *s = \"abcdef\";\n    advance(&s);\n    printf(\"%s\\n\", s);\n    return 0;\n}",
"a": "cdef"
},
{
"q": "What's printed?",
"w": "*p[2] is the first char of \"blue\".",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    const char *w[] = {\"red\", \"green\", \"blue\"};\n    const char **p = w;\n    printf(\"%s %c\\n\", p[1], *p[2]);\n    return 0;\n}",
"a": "green b"
},
{
"q": "Why pass &ptr instead of ptr to a function?",
"w": "Pointer to pointer.",
"o": [
"So the function can change where the caller's pointer points",
"To make a copy of the data",
"It's required for strings"
],
"a": 0
},
{
"q": "What's argv[argc]?",
"w": "The array is NULL-terminated.",
"a": "NULL"
}
],
"exOut": "program got 0 argument(s) besides its name\n  [0] Ana\n  [1] Ben\n  [2] Cy\ntotal of numbers: 1349"
},
{
"t": "Function pointers",
"m": 12,
"b": "<p>Functions have addresses too. A <strong>function pointer</strong> lets you pass behaviour as data:</p>\n<pre><code>int (*op)(int, int);              // op points to a function taking two ints, returning int\nop = add;                         // a function name decays to its address\nint r = op(3, 4);                 // call through the pointer\n\ntypedef int (*Comparator)(const void *, const void *);   // a readable name for the type</code></pre>\n<ul><li><strong>Callbacks</strong>: <code>qsort</code> sorts any array given a comparison function: <code>qsort(arr, n, sizeof arr[0], compare)</code>.</li><li>The comparator receives <code>const void *</code> (pointers to elements of unknown type) and must cast them; it returns negative, zero or positive.</li><li>Tables of function pointers make dispatchers and simple plug-in systems: <code>handlers[command](args)</code>.</li><li><code>typedef</code> makes function pointer types readable; the raw syntax is famously hard to read.</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\n\nint fold(const int *a, int n, int start, int (*op)(int, int)) {\n    int acc = start;\n    for (int i = 0; i < n; i++) acc = op(acc, a[i]);\n    return acc;\n}\n\nint cmp_int_desc(const void *x, const void *y) {\n    int a = *(const int *) x, b = *(const int *) y;\n    return (a < b) - (a > b);\n}\n\nint cmp_str(const void *x, const void *y) {\n    return strcmp(*(const char *const *) x, *(const char *const *) y);\n}\n\nint main(void) {\n    int nums[] = {4, 1, 3, 2};\n    printf(\"sum %d, product %d\\n\", fold(nums, 4, 0, add), fold(nums, 4, 1, mul));\n    qsort(nums, 4, sizeof nums[0], cmp_int_desc);\n    printf(\"desc: %d %d %d %d\\n\", nums[0], nums[1], nums[2], nums[3]);\n    const char *names[] = {\"Cy\", \"Ana\", \"Dee\", \"Ben\"};\n    qsort(names, 4, sizeof names[0], cmp_str);\n    printf(\"sorted: %s %s %s %s\\n\", names[0], names[1], names[2], names[3]);\n    int (*ops[])(int, int) = {add, mul};\n    printf(\"ops[1](6, 7) = %d\\n\", ops[1](6, 7));\n    return 0;\n}",
"task": "<p>Write <code>int count_if(const int *a, int n, int (*pred)(int))</code> and three predicates: <code>is_even</code>, <code>is_large</code> (≥ 1000) and <code>is_zero</code>. Use them on the tips array. Then sort the tips ascending with <code>qsort</code> and your own comparator <code>int cmp_asc(const void *a, const void *b)</code> (written without subtraction, to avoid overflow). Print <code>even 6, large 2, zero 1</code> and <code>sorted: 0 150 350 425 980 1000 1250</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int tips[] = {350, 1250, 0, 425, 980, 150, 1000};\n    int n = 7;\n\n    return 0;\n}",
"ck": "assert(/int\\s+count_if\\s*\\(\\s*const\\s+int\\s*\\*\\s*a\\s*,\\s*int\\s+n\\s*,\\s*int\\s*\\(\\s*\\*\\s*pred\\s*\\)\\s*\\(\\s*int\\s*\\)\\s*\\)/.test(code), \"Write int count_if(const int *a, int n, int (*pred)(int)).\");\nassert(/qsort\\s*\\(\\s*tips/.test(code) && /int\\s+cmp_asc\\s*\\(\\s*const\\s+void\\s*\\*\\s*a\\s*,\\s*const\\s+void\\s*\\*\\s*b\\s*\\)/.test(code), \"Sort with qsort and cmp_asc(const void *a, const void *b).\");\nassert(!/return\\s+[^;]*\\*\\s*\\(\\s*const\\s+int\\s*\\*\\s*\\)\\s*a\\s*-\\s*\\*/.test(code), \"Don't subtract in the comparator.\");\nassert(out.trim() === \"even 6, large 2, zero 1\\nsorted: 0 150 350 425 980 1000 1250\", \"Check the two lines.\");",
"h": "int cmp_asc(const void *a, const void *b) { int x = *(const int *) a, y = *(const int *) b; return (x > y) - (x < y); }",
"s": "#include <stdio.h>\n#include <stdlib.h>\n\nint count_if(const int *a, int n, int (*pred)(int)) {\n    int c = 0;\n    for (int i = 0; i < n; i++) if (pred(a[i])) c++;\n    return c;\n}\n\nint is_even(int x) { return x % 2 == 0; }\nint is_large(int x) { return x >= 1000; }\nint is_zero(int x) { return x == 0; }\n\nint cmp_asc(const void *a, const void *b) {\n    int x = *(const int *) a, y = *(const int *) b;\n    return (x > y) - (x < y);\n}\n\nint main(void) {\n    int tips[] = {350, 1250, 0, 425, 980, 150, 1000};\n    int n = 7;\n    printf(\"even %d, large %d, zero %d\\n\", count_if(tips, n, is_even), count_if(tips, n, is_large), count_if(tips, n, is_zero));\n    qsort(tips, n, sizeof tips[0], cmp_asc);\n    printf(\"sorted:\");\n    for (int i = 0; i < n; i++) printf(\" %d\", tips[i]);\n    printf(\"\\n\");\n    return 0;\n}",
"deeper": "<p>Hand-counting test data is error-prone; this course's expected outputs are all produced by running the reference solution through a real compiler, and your answers are checked against what your Mac prints.</p><p><code>void *</code> is C's \"pointer to anything\": it can hold any object pointer, can't be dereferenced directly, and is cast back to the real type. It's how C writes generic code like <code>qsort</code>, <code>memcpy</code> and <code>malloc</code>, at the cost of type safety.</p>\n<p>Function pointers are how C does polymorphism: the Linux kernel's file operations, SQLite's virtual file system and many plug-in APIs are structs of function pointers (Level 7's opaque types use this).</p>",
"terms": [
[
"function pointer",
"A pointer that stores the address of a function."
],
[
"callback",
"A function passed to another function to be called later."
],
[
"void pointer",
"void *, a generic pointer to any object type."
],
[
"comparator",
"A function returning negative, zero or positive to order two items."
],
[
"typedef",
"Creates an alias name for a type."
]
],
"mistakes": [
"Subtracting in comparators (overflow).",
"Wrong casts in qsort comparators for arrays of strings.",
"Mismatched function pointer signatures."
],
"recap": [
"int (*f)(int) is a pointer to a function.",
"Pass functions as callbacks.",
"qsort with a const void * comparator.",
"typedef for readability."
],
"qs": [
{
"q": "What's printed?",
"w": "twice applied two times.",
"p": 1,
"c": "#include <stdio.h>\nint twice(int x) { return 2 * x; }\nint apply(int (*f)(int), int v) { return f(f(v)); }\nint main(void) {\n    printf(\"%d\\n\", apply(twice, 5));\n    return 0;\n}",
"a": "20"
},
{
"q": "What does qsort need to sort an array of any type?",
"w": "Generic via void *.",
"o": [
"The array, count, element size and a comparator",
"Only the array",
"The array and its type name"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Letters sorted (subtraction is safe for small chars).",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\nint c(const void *a, const void *b) { return *(const char *) a - *(const char *) b; }\nint main(void) {\n    char s[] = \"delivery\";\n    qsort(s, 8, 1, c);\n    printf(\"%s\\n\", s);\n    return 0;\n}",
"a": "deeilrvy"
},
{
"q": "What's void * in C?",
"w": "Cast back before dereferencing.",
"o": [
"A generic pointer that can hold any object's address",
"A pointer to nothing that can't be used",
"A null pointer"
],
"a": 0
},
{
"q": "Which keyword creates a readable name for a function pointer type?",
"w": "typedef int (*Op)(int, int);",
"a": "typedef"
},
{
"q": "Why write (x > y) - (x < y) instead of x - y in a comparator?",
"w": "Same sign rule, no overflow.",
"o": [
"x - y can overflow for large values",
"It's required by qsort",
"Subtraction isn't allowed on ints"
],
"a": 0
}
],
"exOut": "sum 10, product 24\ndesc: 4 3 2 1\nsorted: Ana Ben Cy Dee\nops[1](6, 7) = 42"
},
{
"t": "Level project: an order-line parser",
"m": 35,
"project": true,
"b": "<p>Point-of-sale systems export orders as text lines. Parse them using pointers throughout. Each line looks like <code>1007|Ana|PB-12x2,OAT-1x1,TEA-9x3</code>: order id, driver, then comma-separated <code>SKUxQTY</code> items. Requirements:</p>\n<ul><li><code>bool parse_int(const char **p, int *out)</code>: reads digits at <code>*p</code>, advances the caller's pointer, fails if there are none.</li><li><code>bool expect(const char **p, char c)</code>: if <code>**p == c</code> advance and return true.</li><li><code>int price_of(const char *sku, size_t len)</code>: looks up a fixed price table (arrays of SKU strings and cents) with <code>strncmp</code>; -1 if unknown.</li><li><code>bool parse_line(const char *line, int *id, char *driver, size_t dsize, int *total_cents, int *items)</code>: fills everything, copying the driver with <code>snprintf</code> and <code>%.*s</code>; returns false on any format error or unknown SKU.</li><li>Main parses each line and prints a summary line or <code>line N: invalid</code>, then the grand total.</li></ul>\n<p>The demo must print:</p>\n<pre><code>#1007 Ana: 6 items, $23.34\n#1008 Ben: 1 items, $3.89\nline 3: invalid\nline 4: invalid\n#1011 Cy: 4 items, $14.76\nGrand total: $41.99</code></pre>",
"ex": "#include <stdio.h>\n#include <ctype.h>\n#include <stdbool.h>\n\nbool parse_int(const char **p, int *out) {\n    if (!isdigit((unsigned char) **p)) return false;\n    int n = 0;\n    while (isdigit((unsigned char) **p)) { n = n * 10 + (**p - '0'); (*p)++; }\n    *out = n;\n    return true;\n}\n\nint main(void) {\n    const char *s = \"42|rest\";\n    int n;\n    if (parse_int(&s, &n)) printf(\"got %d, rest '%s'\\n\", n, s);\n    return 0;\n}",
"task": "<p>Build the parser so the demo prints the expected output. Line 3 has a quantity missing; line 4 has an unknown SKU.</p>",
"st": "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n#include <stdbool.h>\n\nstatic const char *SKUS[] = {\"PB-12\", \"OAT-1\", \"TEA-9\", \"MLK-2\"};\nstatic const int PRICES[] = {449, 389, 349, 389};\n\nint main(void) {\n    const char *lines[] = {\n        \"1007|Ana|PB-12x2,OAT-1x1,TEA-9x3\",\n        \"1008|Ben|MLK-2x1\",\n        \"1009|Ana|PB-12x\",\n        \"1010|Dee|XYZ-1x2\",\n        \"1011|Cy|TEA-9x2,OAT-1x1,MLK-2x1\",\n    };\n    int grand = 0;\n    for (int i = 0; i < 5; i++) {\n        int id, total, items;\n        char driver[16];\n        if (parse_line(lines[i], &id, driver, sizeof driver, &total, &items)) {\n            printf(\"#%d %s: %d items, $%d.%02d\\n\", id, driver, items, total / 100, total % 100);\n            grand += total;\n        } else {\n            printf(\"line %d: invalid\\n\", i + 1);\n        }\n    }\n    printf(\"Grand total: $%d.%02d\\n\", grand / 100, grand % 100);\n    return 0;\n}",
"ck": "assert(/bool\\s+parse_int\\s*\\(\\s*const\\s+char\\s*\\*\\*\\s*p\\s*,\\s*int\\s*\\*\\s*out\\s*\\)/.test(code), \"Write bool parse_int(const char **p, int *out).\");\nassert(/bool\\s+expect\\s*\\(\\s*const\\s+char\\s*\\*\\*\\s*p\\s*,\\s*char\\s+c\\s*\\)/.test(code), \"Write bool expect(const char **p, char c).\");\nassert(/int\\s+price_of\\s*\\(\\s*const\\s+char\\s*\\*\\s*sku\\s*,\\s*size_t\\s+len\\s*\\)/.test(code) && /strncmp/.test(code), \"Write int price_of(const char *sku, size_t len) using strncmp.\");\nassert(/bool\\s+parse_line\\s*\\(/.test(code) && /snprintf/.test(code), \"Write parse_line, copying the driver with snprintf.\");\nassert(out.trim() === \"#1007 Ana: 6 items, $23.34\\n#1008 Ben: 1 items, $3.89\\nline 3: invalid\\nline 4: invalid\\n#1011 Cy: 4 items, $14.76\\nGrand total: $41.99\", \"Check the output line by line.\");",
"h": "Item loop: find the 'x' with strchr limited to the current item; the SKU is [start, x); then parse_int for the quantity; then either ',' (another item) or '\\0' (done).",
"s": "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n#include <stdbool.h>\n\nstatic const char *SKUS[] = {\"PB-12\", \"OAT-1\", \"TEA-9\", \"MLK-2\"};\nstatic const int PRICES[] = {449, 389, 349, 389};\n\nbool parse_int(const char **p, int *out) {\n    if (!isdigit((unsigned char) **p)) return false;\n    int n = 0;\n    while (isdigit((unsigned char) **p)) {\n        n = n * 10 + (**p - '0');\n        (*p)++;\n    }\n    *out = n;\n    return true;\n}\n\nbool expect(const char **p, char c) {\n    if (**p != c) return false;\n    (*p)++;\n    return true;\n}\n\nint price_of(const char *sku, size_t len) {\n    for (size_t i = 0; i < sizeof SKUS / sizeof SKUS[0]; i++) {\n        if (strlen(SKUS[i]) == len && strncmp(SKUS[i], sku, len) == 0) return PRICES[i];\n    }\n    return -1;\n}\n\nbool parse_line(const char *line, int *id, char *driver, size_t dsize, int *total_cents, int *items) {\n    const char *p = line;\n    if (!parse_int(&p, id) || !expect(&p, '|')) return false;\n    const char *bar = strchr(p, '|');\n    if (bar == NULL || bar == p) return false;\n    snprintf(driver, dsize, \"%.*s\", (int) (bar - p), p);\n    p = bar + 1;\n    *total_cents = 0;\n    *items = 0;\n    for (;;) {\n        const char *x = p;\n        while (*x && *x != 'x' && *x != ',') x++;\n        if (*x != 'x' || x == p) return false;\n        int price = price_of(p, (size_t) (x - p));\n        if (price < 0) return false;\n        p = x + 1;\n        int qty;\n        if (!parse_int(&p, &qty)) return false;\n        *total_cents += price * qty;\n        *items += qty;\n        if (*p == '\\0') return true;\n        if (!expect(&p, ',')) return false;\n    }\n}\n\nint main(void) {\n    const char *lines[] = {\n        \"1007|Ana|PB-12x2,OAT-1x1,TEA-9x3\",\n        \"1008|Ben|MLK-2x1\",\n        \"1009|Ana|PB-12x\",\n        \"1010|Dee|XYZ-1x2\",\n        \"1011|Cy|TEA-9x2,OAT-1x1,MLK-2x1\",\n    };\n    int grand = 0;\n    for (int i = 0; i < 5; i++) {\n        int id, total, items;\n        char driver[16];\n        if (parse_line(lines[i], &id, driver, sizeof driver, &total, &items)) {\n            printf(\"#%d %s: %d items, $%d.%02d\\n\", id, driver, items, total / 100, total % 100);\n            grand += total;\n        } else {\n            printf(\"line %d: invalid\\n\", i + 1);\n        }\n    }\n    printf(\"Grand total: $%d.%02d\\n\", grand / 100, grand % 100);\n    return 0;\n}",
"deeper": "<p>This \"cursor\" style, where helper functions take <code>const char **</code> and advance it, is how hand-written parsers in C work (JSON parsers like cJSON, HTTP parsers, compilers' lexers). Each helper consumes what it recognises and reports success.</p>\n<p>Notice nothing is copied except the driver name: SKUs are compared in place with lengths. Zero-copy parsing is a big reason C parsers are fast.</p>\n<p>A real system would validate more (overflow in <code>parse_int</code>, maximum quantities, duplicate SKUs) and report <em>why</em> a line failed and at which column; returning an error code instead of a bool makes that possible.</p>",
"terms": [
[
"parser",
"Code that turns text into structured data."
],
[
"cursor",
"A pointer marking the current position in input."
],
[
"lexer",
"The part of a parser that recognises tokens like numbers and names."
]
],
"mistakes": [
"Advancing a copy of the cursor instead of the caller's.",
"Reading past the end of the line.",
"Accepting a SKU that only matches a prefix (check the length too)."
],
"recap": [
"const char ** lets helpers advance the cursor.",
"Compare substrings with lengths and strncmp.",
"snprintf with %.*s copies safely.",
"Fail fast with false on bad input."
],
"mac": "<p>On your Mac, feed it real input: read lines from a file with <code>fgets</code> (Level 4 covers it) or from <code>argv</code>, and compile with <code>-fsanitize=address,undefined</code> while you experiment so any out-of-bounds read is reported immediately.</p>",
"qs": [
{
"q": "What's 2 × 449 + 1 × 389 + 3 × 349 in cents?",
"w": "$23.34, Ana's order total.",
"a": "2334"
},
{
"q": "Why does parse_int take const char ** rather than const char *?",
"w": "Pointer to the cursor.",
"o": [
"So it can advance the caller's position",
"To read two strings",
"Because ints need double pointers"
],
"a": 0
},
{
"q": "Why compare strlen(SKUS[i]) == len as well as strncmp?",
"w": "Exact length match.",
"o": [
"So \"PB-1\" doesn't match \"PB-12\" as a prefix",
"strncmp needs it",
"To avoid a crash"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Print up to the bar.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    const char *s = \"Ana|PB\";\n    const char *bar = strchr(s, '|');\n    printf(\"%.*s\\n\", (int) (bar - s), s);\n    return 0;\n}",
"a": "Ana"
},
{
"q": "What's the name for code that recognises tokens like numbers and names in text?",
"w": "The first stage of a parser.",
"a": [
"lexer",
"tokenizer"
]
},
{
"q": "What does the parser return for \"1009|Ana|PB-12x\"?",
"w": "parse_int fails on '\\0'.",
"o": [
"false, because the quantity is missing",
"true with quantity 0",
"It crashes"
],
"a": 0
}
],
"exOut": "got 42, rest '|rest'"
}
],
"predict": [
{
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {1, 2, 3};\n    int *p = &a[2];\n    printf(\"%d\\n\", *(p - 1));\n    return 0;\n}",
"o": [
"2",
"3",
"1"
],
"a": "2",
"why": "One element back."
},
{
"c": "#include <stdio.h>\nvoid f(int *p) { p[1] = 50; }\nint main(void) {\n    int a[] = {10, 20, 30};\n    f(a + 1);\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    return 0;\n}",
"o": [
"10 20 50",
"10 50 30"
],
"a": "10 20 50",
"why": "p[1] is a[2]."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    char s[] = \"abc\";\n    char *p = s;\n    while (*p) p++;\n    printf(\"%td\\n\", p - s);\n    return 0;\n}",
"o": [
"3",
"4"
],
"a": "3",
"why": "Stops at the terminator."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int x = 5, *p = &x, **pp = &p;\n    **pp = 8;\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"o": [
"8",
"5"
],
"a": "8",
"why": "Two dereferences reach x."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char buf[5];\n    int n = snprintf(buf, sizeof buf, \"%s\", \"abcdefg\");\n    printf(\"%s %d\\n\", buf, n);\n    return 0;\n}",
"o": [
"abcd 7",
"abcde 5",
"abcdefg 7"
],
"a": "abcd 7",
"why": "Four characters plus the terminator fit."
},
{
"c": "#include <stdio.h>\nint sub(int a, int b) { return a - b; }\nint main(void) {\n    int (*f)(int, int) = sub;\n    printf(\"%d\\n\", f(2, 9));\n    return 0;\n}",
"o": [
"-7",
"7"
],
"a": "-7",
"why": "Called through the pointer."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    const char *names[] = {\"ab\", \"cde\"};\n    printf(\"%c\\n\", names[1][2]);\n    return 0;\n}",
"o": [
"e",
"d"
],
"a": "e",
"why": "Third character of \"cde\"."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int a[4] = {0};\n    int *p = a;\n    *p++ = 1;\n    *p++ = 2;\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    return 0;\n}",
"o": [
"1 2 0",
"2 0 0"
],
"a": "1 2 0",
"why": "Write, then advance, twice."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    printf(\"%d\\n\", strncmp(\"PB-12\", \"PB-19\", 4) == 0);\n    return 0;\n}",
"o": [
"1",
"0"
],
"a": "1",
"why": "Only the first four characters are compared."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int v = 3;\n    int *p = &v;\n    int y = *p * 2 + *p;\n    printf(\"%d\\n\", y);\n    return 0;\n}",
"o": [
"9",
"6"
],
"a": "9",
"why": "3 * 2 + 3."
}
],
"bugs": [
{
"c": "#include <stdio.h>\nvoid triple(int n) { n = n * 3; }\nint main(void) {\n    int qty = 4;\n    triple(qty);\n    printf(\"%d\\n\", qty);\n    return 0;\n}",
"o": "12",
"tip": "Pass a pointer so the function can change the caller's variable.",
"fix": "#include <stdio.h>\nvoid triple(int *n) { *n = *n * 3; }\nint main(void) {\n    int qty = 4;\n    triple(&qty);\n    printf(\"%d\\n\", qty);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nvoid swap(int *a, int *b) { int *t = a; a = b; b = t; }\nint main(void) {\n    int x = 1, y = 2;\n    swap(&x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
"o": "2 1",
"tip": "It swaps the local pointer copies, not the values. Swap *a and *b.",
"fix": "#include <stdio.h>\nvoid swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }\nint main(void) {\n    int x = 1, y = 2;\n    swap(&x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char name[6];\n    strcpy(name, \"Nigel R.\");\n    printf(\"%s\\n\", name);\n    return 0;\n}",
"o": "Nigel",
"tip": "strcpy overflows the 6-byte buffer. Use snprintf, which truncates safely.",
"fix": "#include <stdio.h>\nint main(void) {\n    char name[6];\n    snprintf(name, sizeof name, \"%s\", \"Nigel R.\");\n    printf(\"%s\\n\", name);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint sum(const int *begin, const int *end) {\n    int t = 0;\n    for (const int *p = begin; p <= end; p++) t += *p;\n    return t;\n}\nint main(void) {\n    int a[] = {1, 2, 3};\n    printf(\"%d\\n\", sum(a, a + 3));\n    return 0;\n}",
"o": "6",
"tip": "p <= end dereferences one past the end. Use p < end.",
"fix": "#include <stdio.h>\nint sum(const int *begin, const int *end) {\n    int t = 0;\n    for (const int *p = begin; p < end; p++) t += *p;\n    return t;\n}\nint main(void) {\n    int a[] = {1, 2, 3};\n    printf(\"%d\\n\", sum(a, a + 3));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nvoid skip(const char **p) { while (**p == ' ') *p++; }\nint main(void) {\n    const char *s = \"   go\";\n    skip(&s);\n    printf(\"[%s]\\n\", s);\n    return 0;\n}",
"o": "[go]",
"tip": "*p++ advances the local double pointer, not the caller's pointer. Write (*p)++.",
"fix": "#include <stdio.h>\nvoid skip(const char **p) { while (**p == ' ') (*p)++; }\nint main(void) {\n    const char *s = \"   go\";\n    skip(&s);\n    printf(\"[%s]\\n\", s);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char word[4];\n    strncpy(word, \"cart\", sizeof word);\n    printf(\"%.4s|%zu\\n\", word, strlen(word) > 3 ? (size_t) 3 : strlen(word));\n    return 0;\n}",
"o": "car|3",
"tip": "strncpy didn't terminate the buffer, so strlen reads past it. Terminate it.",
"fix": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char word[4];\n    strncpy(word, \"cart\", sizeof word);\n    word[sizeof word - 1] = '\\0';\n    printf(\"%.4s|%zu\\n\", word, strlen(word) > 3 ? (size_t) 3 : strlen(word));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nconst char *find_dash(const char *s) {\n    const char *d = strchr(s, '-');\n    return d + 1;\n}\nint main(void) {\n    const char *codes[] = {\"PB-12\", \"TEA9\"};\n    for (int i = 0; i < 2; i++) {\n        const char *num = find_dash(codes[i]);\n        printf(\"%s\\n\", num ? num : \"(no dash)\");\n    }\n    return 0;\n}",
"o": "12\n(no dash)",
"tip": "strchr returns NULL when there's no dash; NULL + 1 is garbage. Check before adding.",
"fix": "#include <stdio.h>\n#include <string.h>\nconst char *find_dash(const char *s) {\n    const char *d = strchr(s, '-');\n    return d ? d + 1 : NULL;\n}\nint main(void) {\n    const char *codes[] = {\"PB-12\", \"TEA9\"};\n    for (int i = 0; i < 2; i++) {\n        const char *num = find_dash(codes[i]);\n        printf(\"%s\\n\", num ? num : \"(no dash)\");\n    }\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a, const void *b) {\n    return *(const int *) a - *(const int *) b;\n}\nint main(void) {\n    int a[] = {2000000000, -2000000000, 0};\n    qsort(a, 3, sizeof a[0], cmp);\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    return 0;\n}",
"o": "-2000000000 0 2000000000",
"tip": "The subtraction overflows for large values. Compare instead.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\nint cmp(const void *a, const void *b) {\n    int x = *(const int *) a, y = *(const int *) b;\n    return (x > y) - (x < y);\n}\nint main(void) {\n    int a[] = {2000000000, -2000000000, 0};\n    qsort(a, 3, sizeof a[0], cmp);\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    return 0;\n}"
}
]
});
