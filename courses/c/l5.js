/* generated from course-src/c/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Data structures",
"blurb": "Building the classic data structures from scratch in C: singly linked lists, stacks and queues, hash tables with chaining, binary search trees, sorting algorithms from insertion sort to merge sort, binary search and bsearch, and generic containers with void pointers, ending with an order-tracking system.",
"lessons": [
{
"t": "Linked lists",
"m": 14,
"b": "<p>A <strong>linked list</strong> is a chain of heap-allocated nodes, each pointing to the next:</p>\n<pre><code>typedef struct Node {\n    int value;\n    struct Node *next;        // NULL marks the end\n} Node;</code></pre>\n<ul><li>Inserting or removing at the front is O(1): no shifting, unlike arrays.</li><li>Finding the i-th element or a value is O(n): you must walk the chain.</li><li>Functions that may change the head take <code>Node **head</code> (a pointer to the caller's head pointer).</li><li>Freeing a list means walking it and freeing each node, saving <code>next</code> before freeing the current node.</li><li>Arrays usually beat linked lists in practice because their elements sit together in memory (cache-friendly). Lists shine when you insert and remove in the middle with a pointer already in hand, and inside other structures (hash table buckets, free lists in allocators, the Linux kernel's task lists).</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node *next;\n} Node;\n\nint push_front(Node **head, int v) {\n    Node *n = malloc(sizeof *n);\n    if (!n) return 0;\n    n->value = v;\n    n->next = *head;\n    *head = n;\n    return 1;\n}\n\nvoid print_list(const Node *n) {\n    for (; n != NULL; n = n->next) printf(\"%d -> \", n->value);\n    printf(\"NULL\\n\");\n}\n\nint remove_value(Node **head, int v) {\n    for (Node **pp = head; *pp != NULL; pp = &(*pp)->next) {\n        if ((*pp)->value == v) {\n            Node *dead = *pp;\n            *pp = dead->next;\n            free(dead);\n            return 1;\n        }\n    }\n    return 0;\n}\n\nvoid free_list(Node *n) {\n    while (n) {\n        Node *next = n->next;\n        free(n);\n        n = next;\n    }\n}\n\nint main(void) {\n    Node *head = NULL;\n    for (int i = 1; i <= 4; i++) push_front(&head, i * 10);\n    print_list(head);\n    remove_value(&head, 30);\n    remove_value(&head, 40);\n    print_list(head);\n    free_list(head);\n    return 0;\n}",
"task": "<p>Write <code>int push_back(Node **head, int v)</code> (append at the end), <code>int length(const Node *n)</code>, <code>void reverse(Node **head)</code> (reverse the links in place with three pointers: prev, cur, next) and <code>free_list</code>. Build the list 1, 2, 3, 4, 5 with push_back, print it, reverse it, print again and print the length. Expected: <code>1 2 3 4 5</code>, <code>5 4 3 2 1</code>, <code>length 5</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node *next;\n} Node;\n\nint main(void) {\n    Node *head = NULL;\n\n    return 0;\n}",
"ck": "assert(/int\\s+push_back\\s*\\(\\s*Node\\s*\\*\\*\\s*head\\s*,\\s*int\\s+v\\s*\\)/.test(code), \"Write int push_back(Node **head, int v).\");\nassert(/void\\s+reverse\\s*\\(\\s*Node\\s*\\*\\*\\s*head\\s*\\)/.test(code), \"Write void reverse(Node **head).\");\nassert(/free\\s*\\(/.test(code), \"Free the nodes.\");\nassert(out.trim() === \"1 2 3 4 5\\n5 4 3 2 1\\nlength 5\", \"Print 1 2 3 4 5, 5 4 3 2 1, length 5.\");",
"h": "reverse: Node *prev = NULL, *cur = *head; while (cur) { Node *next = cur->next; cur->next = prev; prev = cur; cur = next; } *head = prev;",
"s": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node *next;\n} Node;\n\nint push_back(Node **head, int v) {\n    Node *n = malloc(sizeof *n);\n    if (!n) return 0;\n    n->value = v;\n    n->next = NULL;\n    Node **pp = head;\n    while (*pp) pp = &(*pp)->next;\n    *pp = n;\n    return 1;\n}\n\nint length(const Node *n) {\n    int c = 0;\n    for (; n; n = n->next) c++;\n    return c;\n}\n\nvoid reverse(Node **head) {\n    Node *prev = NULL, *cur = *head;\n    while (cur) {\n        Node *next = cur->next;\n        cur->next = prev;\n        prev = cur;\n        cur = next;\n    }\n    *head = prev;\n}\n\nvoid print_list(const Node *n) {\n    for (const Node *p = n; p; p = p->next) printf(p == n ? \"%d\" : \" %d\", p->value);\n    printf(\"\\n\");\n}\n\nvoid free_list(Node *n) {\n    while (n) {\n        Node *next = n->next;\n        free(n);\n        n = next;\n    }\n}\n\nint main(void) {\n    Node *head = NULL;\n    for (int i = 1; i <= 5; i++) push_back(&head, i);\n    print_list(head);\n    reverse(&head);\n    print_list(head);\n    printf(\"length %d\\n\", length(head));\n    free_list(head);\n    return 0;\n}",
"deeper": "<p>The <code>Node **pp</code> technique in <code>remove_value</code> and <code>push_back</code> walks a pointer to the link itself, so removing the head needs no special case. Linus Torvalds has called this \"good taste\" in a well-known talk.</p>\n<p>Appending by walking to the end is O(n); keeping a <code>tail</code> pointer makes it O(1), which is how queues are built in the next lesson.</p>\n<p>Reversing a linked list is one of the most common interview questions precisely because it tests careful pointer handling.</p>",
"terms": [
[
"linked list",
"Nodes connected by pointers, each to the next."
],
[
"node",
"One element of a linked structure."
],
[
"head",
"The pointer to the first node."
],
[
"pointer to pointer",
"Node ** used to modify the caller's links."
]
],
"mistakes": [
"Using a node after freeing it while walking the list.",
"Losing the rest of the list by overwriting next too early.",
"Passing Node * when the head may change."
],
"recap": [
"struct with a next pointer.",
"Front insert O(1); search O(n).",
"Node ** to change links.",
"Save next before freeing."
],
"qs": [
{
"q": "What's the cost of inserting at the front of a linked list?",
"w": "Just re-point the head.",
"o": [
"O(1)",
"O(n)",
"O(log n)"
],
"a": 0
},
{
"q": "What marks the end of a singly linked list?",
"w": "next == NULL.",
"a": "NULL"
},
{
"q": "What's printed?",
"w": "Walking the chain in order.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct N { int v; struct N *next; } N;\nint main(void) {\n    N c = {3, NULL}, b = {2, &c}, a = {1, &b};\n    int s = 0;\n    for (N *p = &a; p; p = p->next) s = s * 10 + p->v;\n    printf(\"%d\\n\", s);\n    return 0;\n}",
"a": "123"
},
{
"q": "Why save next before freeing the current node?",
"w": "The node's memory is gone.",
"o": [
"After free, reading node->next is use-after-free",
"free changes next to NULL",
"It's faster"
],
"a": 0
},
{
"q": "Why do arrays often outperform linked lists on modern CPUs?",
"w": "Cache locality.",
"o": [
"Array elements are contiguous, so the CPU cache works well",
"Linked lists use more instructions to index",
"Arrays are always smaller"
],
"a": 0
},
{
"q": "Which parameter type lets a function change which node is the head?",
"w": "Pointer to the caller's head pointer.",
"o": [
"Node **",
"Node *",
"Node"
],
"a": 0
}
],
"exOut": "40 -> 30 -> 20 -> 10 -> NULL\n20 -> 10 -> NULL"
},
{
"t": "Stacks and queues",
"m": 12,
"b": "<p>Two restricted lists that appear everywhere:</p>\n<ul><li>A <strong>stack</strong> (last in, first out): <code>push</code> and <code>pop</code> at one end. Function calls, undo history, matching brackets, depth-first search. An array plus a top index is the simplest implementation.</li><li>A <strong>queue</strong> (first in, first out): <code>enqueue</code> at the back, <code>dequeue</code> from the front. Orders waiting for drivers, print jobs, breadth-first search, buffers between producer and consumer.</li></ul>\n<p>A queue in a fixed array uses a <strong>circular buffer</strong>: head and tail indexes wrap around with <code>% capacity</code>, so no elements ever shift. A linked queue keeps both <code>head</code> and <code>tail</code> pointers for O(1) at both ends.</p>",
"ex": "#include <stdio.h>\n#include <stdbool.h>\n\n#define CAP 4\n\ntypedef struct { int items[CAP]; int head, count; } Queue;\n\nbool enqueue(Queue *q, int v) {\n    if (q->count == CAP) return false;\n    q->items[(q->head + q->count) % CAP] = v;\n    q->count++;\n    return true;\n}\n\nbool dequeue(Queue *q, int *out) {\n    if (q->count == 0) return false;\n    *out = q->items[q->head];\n    q->head = (q->head + 1) % CAP;\n    q->count--;\n    return true;\n}\n\ntypedef struct { char items[64]; int top; } Stack;\nvoid push(Stack *s, char c) { s->items[s->top++] = c; }\nchar pop(Stack *s) { return s->items[--s->top]; }\n\nint main(void) {\n    Queue q = {.head = 0, .count = 0};\n    for (int id = 101; id <= 105; id++) printf(\"enqueue %d: %s\\n\", id, enqueue(&q, id) ? \"ok\" : \"full\");\n    int v;\n    dequeue(&q, &v);\n    printf(\"served %d\\n\", v);\n    enqueue(&q, 106);\n    while (dequeue(&q, &v)) printf(\"served %d\\n\", v);\n\n    Stack s = {.top = 0};\n    const char *word = \"drawer\";\n    for (const char *p = word; *p; p++) push(&s, *p);\n    printf(\"reversed: \");\n    while (s.top > 0) putchar(pop(&s));\n    printf(\"\\n\");\n    return 0;\n}",
"task": "<p>Use an array-based stack to evaluate expressions in <strong>Reverse Polish Notation</strong> (postfix): numbers are pushed; an operator <code>+ - * /</code> pops two values (b then a), computes <code>a op b</code> and pushes the result. Write <code>bool eval_rpn(const char *expr, long *result)</code> that tokenises on spaces (use <code>strtol</code> for numbers) and returns false on stack underflow, division by zero, an unknown token, or if not exactly one value remains. Print <code>3 4 + 2 * = 14</code>, <code>5 1 2 + 4 * + 3 - = 14</code>, <code>2 + = error</code>, <code>4 0 / = error</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\nint main(void) {\n    const char *exprs[] = {\"3 4 + 2 *\", \"5 1 2 + 4 * + 3 -\", \"2 +\", \"4 0 /\"};\n\n    return 0;\n}",
"ck": "assert(/bool\\s+eval_rpn\\s*\\(\\s*const\\s+char\\s*\\*\\s*expr\\s*,\\s*long\\s*\\*\\s*result\\s*\\)/.test(code), \"Write bool eval_rpn(const char *expr, long *result).\");\nassert(/strtol\\s*\\(/.test(code), \"Parse numbers with strtol.\");\nassert(out.trim() === \"3 4 + 2 * = 14\\n5 1 2 + 4 * + 3 - = 14\\n2 + = error\\n4 0 / = error\", \"Check the four lines.\");",
"h": "Walk the string: skip spaces; if the char is an operator followed by a space or '\\0', pop b and a; otherwise strtol a number (fail if end == p).",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\nbool eval_rpn(const char *expr, long *result) {\n    long stack[64];\n    int top = 0;\n    const char *p = expr;\n    while (*p) {\n        if (*p == ' ') {\n            p++;\n            continue;\n        }\n        if (strchr(\"+-*/\", *p) && (p[1] == ' ' || p[1] == '\\0')) {\n            if (top < 2) return false;\n            long b = stack[--top], a = stack[--top], r;\n            switch (*p) {\n                case '+': r = a + b; break;\n                case '-': r = a - b; break;\n                case '*': r = a * b; break;\n                default:\n                    if (b == 0) return false;\n                    r = a / b;\n            }\n            stack[top++] = r;\n            p++;\n        } else {\n            char *end;\n            long v = strtol(p, &end, 10);\n            if (end == p || top == 64) return false;\n            stack[top++] = v;\n            p = end;\n        }\n    }\n    if (top != 1) return false;\n    *result = stack[0];\n    return true;\n}\n\nint main(void) {\n    const char *exprs[] = {\"3 4 + 2 *\", \"5 1 2 + 4 * + 3 -\", \"2 +\", \"4 0 /\"};\n    for (int i = 0; i < 4; i++) {\n        long r;\n        if (eval_rpn(exprs[i], &r)) printf(\"%s = %ld\\n\", exprs[i], r);\n        else printf(\"%s = error\\n\", exprs[i]);\n    }\n    return 0;\n}",
"deeper": "<p>RPN needs no parentheses or precedence rules, which is why HP calculators, the PostScript printer language and many virtual machines (the JVM, WebAssembly, CPython's bytecode) are stack-based.</p>\n<p>The circular buffer is the workhorse of systems programming: keyboard buffers, audio streams, network packet rings and logging all use one. With a power-of-two capacity, <code>% CAP</code> becomes a cheap bit mask.</p>\n<p>Dijkstra's shunting-yard algorithm converts ordinary infix expressions like <code>3 + 4 * 2</code> into RPN using a stack of operators: the next step if you want to build a calculator.</p>",
"terms": [
[
"stack",
"Last in, first out."
],
[
"queue",
"First in, first out."
],
[
"circular buffer",
"A fixed array where indexes wrap around."
],
[
"RPN",
"Reverse Polish Notation: operators after their operands."
],
[
"underflow",
"Popping from an empty stack."
]
],
"mistakes": [
"Popping operands in the wrong order for - and /.",
"Not checking for underflow or overflow.",
"Shifting array elements to dequeue (use a circular buffer)."
],
"recap": [
"Stack: push/pop at the top.",
"Queue: enqueue back, dequeue front.",
"Circular buffers wrap with %.",
"Check empty and full conditions."
],
"qs": [
{
"q": "Which structure is last in, first out?",
"w": "Like a stack of plates.",
"o": [
"Stack",
"Queue"
],
"a": 0
},
{
"q": "What's 2 3 4 * + in RPN?",
"w": "2 + 3 × 4.",
"a": "14"
},
{
"q": "In a circular buffer of capacity 4 with head 3 and count 2, where does the next enqueue go?",
"w": "(3 + 2) % 4.",
"o": [
"Index 1",
"Index 5",
"Index 0"
],
"a": 0
},
{
"q": "Which structure suits orders waiting for the next free driver?",
"w": "First come, first served.",
"o": [
"Queue",
"Stack"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Popped in reverse.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int s[8], top = 0;\n    s[top++] = 1; s[top++] = 2; s[top++] = 3;\n    int a = s[--top];\n    int b = s[--top];\n    printf(\"%d %d %d\\n\", a, b, top);\n    return 0;\n}",
"a": "3 2 1"
},
{
"q": "What's the name for popping from an empty stack?",
"w": "Check before popping.",
"a": [
"underflow",
"stack underflow"
]
}
],
"exOut": "enqueue 101: ok\nenqueue 102: ok\nenqueue 103: ok\nenqueue 104: ok\nenqueue 105: full\nserved 101\nserved 102\nserved 103\nserved 104\nserved 106\nreversed: reward"
},
{
"t": "Hash tables",
"m": 16,
"b": "<p>A <strong>hash table</strong> maps keys to values with average O(1) lookup:</p>\n<ol><li>A <strong>hash function</strong> turns the key into a number: <code>h = hash(key)</code>.</li><li><code>h % nbuckets</code> picks a bucket.</li><li>Different keys can land in the same bucket (a <strong>collision</strong>). With <strong>separate chaining</strong>, each bucket is a linked list of entries.</li></ol>\n<pre><code>unsigned long hash(const char *s) {        // djb2, by Dan Bernstein\n    unsigned long h = 5381;\n    for (; *s; s++) h = h * 33 + (unsigned char) *s;\n    return h;\n}</code></pre>\n<ul><li>The <strong>load factor</strong> (entries / buckets) controls speed. Keep it below about 1 by growing the table (often doubling and re-inserting everything) as it fills.</li><li>A good hash spreads keys evenly; a bad one puts everything in a few buckets and degrades to O(n).</li><li>The alternative design, <strong>open addressing</strong>, stores entries in the array itself and probes the next slots on collision (used by Python dicts and Rust's HashMap).</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n#define NBUCKETS 8\n\ntypedef struct Entry {\n    char key[16];\n    int value;\n    struct Entry *next;\n} Entry;\n\nunsigned long hash(const char *s) {\n    unsigned long h = 5381;\n    for (; *s; s++) h = h * 33 + (unsigned char) *s;\n    return h;\n}\n\nint put(Entry *table[], const char *key, int value) {\n    unsigned long b = hash(key) % NBUCKETS;\n    for (Entry *e = table[b]; e; e = e->next) {\n        if (strcmp(e->key, key) == 0) {\n            e->value = value;\n            return 1;\n        }\n    }\n    Entry *e = malloc(sizeof *e);\n    if (!e) return 0;\n    snprintf(e->key, sizeof e->key, \"%s\", key);\n    e->value = value;\n    e->next = table[b];\n    table[b] = e;\n    return 1;\n}\n\nEntry *get(Entry *table[], const char *key) {\n    for (Entry *e = table[hash(key) % NBUCKETS]; e; e = e->next)\n        if (strcmp(e->key, key) == 0) return e;\n    return NULL;\n}\n\nint main(void) {\n    Entry *table[NBUCKETS] = {NULL};\n    const char *skus[] = {\"PB-12\", \"OAT-1\", \"TEA-9\", \"MLK-2\", \"WTR-24\", \"EGG-6\"};\n    for (int i = 0; i < 6; i++) put(table, skus[i], (i + 1) * 100);\n    put(table, \"TEA-9\", 999);\n    Entry *e = get(table, \"TEA-9\");\n    printf(\"TEA-9 -> %d, XYZ -> %s\\n\", e ? e->value : -1, get(table, \"XYZ\") ? \"found\" : \"missing\");\n    for (int b = 0; b < NBUCKETS; b++) {\n        int n = 0;\n        for (Entry *x = table[b]; x; x = x->next) n++;\n        printf(\"bucket %d: %d\\n\", b, n);\n    }\n    for (int b = 0; b < NBUCKETS; b++) {\n        Entry *x = table[b];\n        while (x) { Entry *next = x->next; free(x); x = next; }\n    }\n    return 0;\n}",
"task": "<p>Count word frequencies with a chained hash table of 16 buckets. Write <code>void count_word(Entry *table[], const char *word)</code> (insert with count 1 or increment) and <code>void free_table(Entry *table[])</code>. Lowercase each word of the text first (split on spaces). Then print the counts for <code>the</code>, <code>order</code>, <code>driver</code> and <code>pizza</code> as <code>the 3</code>, <code>order 2</code>, <code>driver 1</code>, <code>pizza 0</code>, and the number of distinct words: <code>distinct 8</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\n#define NBUCKETS 16\n\ntypedef struct Entry {\n    char key[24];\n    int count;\n    struct Entry *next;\n} Entry;\n\nunsigned long hash(const char *s) {\n    unsigned long h = 5381;\n    for (; *s; s++) h = h * 33 + (unsigned char) *s;\n    return h;\n}\n\nint main(void) {\n    char text[] = \"The order is ready and the driver has the Order now\";\n    Entry *table[NBUCKETS] = {NULL};\n\n    return 0;\n}",
"ck": "assert(/void\\s+count_word\\s*\\(\\s*Entry\\s*\\*\\s*table\\s*\\[\\s*\\]\\s*,\\s*const\\s+char\\s*\\*\\s*word\\s*\\)/.test(code), \"Write void count_word(Entry *table[], const char *word).\");\nassert(/hash\\s*\\(/.test(code.slice(code.indexOf(\"count_word\"))), \"Use the hash function to pick a bucket.\");\nassert(/free\\s*\\(/.test(code), \"Free the table.\");\nassert(out.trim() === \"the 3\\norder 2\\ndriver 1\\npizza 0\\ndistinct 8\", \"Check the five lines.\");",
"h": "Tokenise with strtok(text, \" \"), lowercase each token in place, then count_word(table, token).",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\n#define NBUCKETS 16\n\ntypedef struct Entry {\n    char key[24];\n    int count;\n    struct Entry *next;\n} Entry;\n\nunsigned long hash(const char *s) {\n    unsigned long h = 5381;\n    for (; *s; s++) h = h * 33 + (unsigned char) *s;\n    return h;\n}\n\nvoid count_word(Entry *table[], const char *word) {\n    unsigned long b = hash(word) % NBUCKETS;\n    for (Entry *e = table[b]; e; e = e->next) {\n        if (strcmp(e->key, word) == 0) {\n            e->count++;\n            return;\n        }\n    }\n    Entry *e = malloc(sizeof *e);\n    if (!e) return;\n    snprintf(e->key, sizeof e->key, \"%s\", word);\n    e->count = 1;\n    e->next = table[b];\n    table[b] = e;\n}\n\nint lookup(Entry *table[], const char *word) {\n    for (Entry *e = table[hash(word) % NBUCKETS]; e; e = e->next)\n        if (strcmp(e->key, word) == 0) return e->count;\n    return 0;\n}\n\nvoid free_table(Entry *table[]) {\n    for (int b = 0; b < NBUCKETS; b++) {\n        Entry *e = table[b];\n        while (e) {\n            Entry *next = e->next;\n            free(e);\n            e = next;\n        }\n        table[b] = NULL;\n    }\n}\n\nint main(void) {\n    char text[] = \"The order is ready and the driver has the Order now\";\n    Entry *table[NBUCKETS] = {NULL};\n    for (char *w = strtok(text, \" \"); w; w = strtok(NULL, \" \")) {\n        for (char *p = w; *p; p++) *p = (char) tolower((unsigned char) *p);\n        count_word(table, w);\n    }\n    const char *queries[] = {\"the\", \"order\", \"driver\", \"pizza\"};\n    for (int i = 0; i < 4; i++) printf(\"%s %d\\n\", queries[i], lookup(table, queries[i]));\n    int distinct = 0;\n    for (int b = 0; b < NBUCKETS; b++)\n        for (Entry *e = table[b]; e; e = e->next) distinct++;\n    printf(\"distinct %d\\n\", distinct);\n    free_table(table);\n    return 0;\n}",
"deeper": "<p>Hash tables are arguably the most important data structure in practice: every language's dictionary type, database indexes, caches, compilers' symbol tables and routers' lookup tables use them.</p>\n<p>If attackers can choose keys and know your hash function, they can force collisions and turn O(1) into O(n) (\"hash flooding\" denial of service, 2011). Modern languages use keyed hashes like SipHash with a random seed per process.</p>\n<p>Choosing a prime number of buckets or a power of two (with a well-mixed hash) are both common; the important thing is that the hash's low bits vary well.</p>",
"terms": [
[
"hash table",
"A structure mapping keys to values via a hash function."
],
[
"hash function",
"Turns a key into a number for bucket selection."
],
[
"collision",
"Two keys landing in the same bucket."
],
[
"separate chaining",
"Storing colliding entries in a list per bucket."
],
[
"load factor",
"Entries divided by buckets."
]
],
"mistakes": [
"Forgetting to compare full keys within a bucket.",
"Never growing the table (long chains).",
"Using a hash that ignores most of the key."
],
"recap": [
"hash(key) % buckets picks a bucket.",
"Chains handle collisions.",
"Average O(1) with a good hash and low load factor.",
"Free every entry in every bucket."
],
"qs": [
{
"q": "What's the average lookup cost in a well-sized hash table?",
"w": "Constant on average.",
"o": [
"O(1)",
"O(n)",
"O(log n)"
],
"a": 0
},
{
"q": "What's the term for two keys mapping to the same bucket?",
"w": "Inevitable; handled by chaining or probing.",
"a": "collision"
},
{
"q": "What's the load factor of a table with 12 entries in 8 buckets?",
"w": "12 / 8.",
"a": "1.5"
},
{
"q": "What happens to lookups if every key lands in one bucket?",
"w": "One long chain.",
"o": [
"They degrade to O(n)",
"They stay O(1)",
"They fail"
],
"a": 0
},
{
"q": "What's printed?",
"w": "5381 × 33 + 97 = 177670; 177670 % 8 = 6.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    unsigned long h = 5381;\n    const char *s = \"a\";\n    for (; *s; s++) h = h * 33 + (unsigned char) *s;\n    printf(\"%lu\\n\", h % 8);\n    return 0;\n}",
"a": "6"
},
{
"q": "Which attack forces many collisions in a known hash function?",
"w": "Defended by seeded hashes.",
"o": [
"Hash flooding",
"Buffer overflow",
"SQL injection"
],
"a": 0
}
],
"exOut": "TEA-9 -> 999, XYZ -> missing\nbucket 0: 1\nbucket 1: 0\nbucket 2: 0\nbucket 3: 1\nbucket 4: 0\nbucket 5: 2\nbucket 6: 0\nbucket 7: 2"
},
{
"t": "Binary search trees",
"m": 14,
"b": "<p>A <strong>binary search tree</strong> (BST) stores keys so that, at every node, smaller keys are in the left subtree and larger ones in the right:</p>\n<pre><code>typedef struct Tree {\n    int key;\n    struct Tree *left, *right;\n} Tree;</code></pre>\n<ul><li>Search, insert and delete follow one path from the root: O(height). A balanced tree of n keys has height about log<sub>2</sub> n (20 for a million keys).</li><li>Inserting keys in sorted order makes the tree a straight line: height n, O(n) operations. Self-balancing trees (AVL, red-black) fix this; they back C++'s <code>std::map</code> and Java's <code>TreeMap</code>.</li><li>An <strong>in-order traversal</strong> (left, node, right) visits keys in sorted order, which hash tables can't do.</li><li>Trees are naturally recursive: most operations are a few lines of recursion. Freeing uses a post-order traversal (children before the node).</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Tree {\n    int key;\n    struct Tree *left, *right;\n} Tree;\n\nTree *insert(Tree *t, int key) {\n    if (t == NULL) {\n        Tree *n = malloc(sizeof *n);\n        if (!n) return NULL;\n        n->key = key;\n        n->left = n->right = NULL;\n        return n;\n    }\n    if (key < t->key) t->left = insert(t->left, key);\n    else if (key > t->key) t->right = insert(t->right, key);\n    return t;\n}\n\nint contains(const Tree *t, int key) {\n    while (t) {\n        if (key == t->key) return 1;\n        t = key < t->key ? t->left : t->right;\n    }\n    return 0;\n}\n\nvoid in_order(const Tree *t) {\n    if (!t) return;\n    in_order(t->left);\n    printf(\"%d \", t->key);\n    in_order(t->right);\n}\n\nint height(const Tree *t) {\n    if (!t) return 0;\n    int l = height(t->left), r = height(t->right);\n    return 1 + (l > r ? l : r);\n}\n\nvoid free_tree(Tree *t) {\n    if (!t) return;\n    free_tree(t->left);\n    free_tree(t->right);\n    free(t);\n}\n\nint main(void) {\n    int keys[] = {50, 30, 70, 20, 40, 60, 80, 35};\n    Tree *root = NULL;\n    for (int i = 0; i < 8; i++) root = insert(root, keys[i]);\n    in_order(root);\n    printf(\"\\nheight %d, has 60: %d, has 65: %d\\n\", height(root), contains(root, 60), contains(root, 65));\n    free_tree(root);\n\n    Tree *line = NULL;\n    for (int k = 1; k <= 8; k++) line = insert(line, k);\n    printf(\"sorted inserts give height %d\\n\", height(line));\n    free_tree(line);\n    return 0;\n}",
"task": "<p>Store delivery times (minutes after opening) in a BST. Write <code>Tree *insert(Tree *t, int key)</code>, <code>int count_nodes(const Tree *t)</code>, <code>int min_key(const Tree *t)</code>, <code>int count_range(const Tree *t, int lo, int hi)</code> (keys in [lo, hi], skipping subtrees that can't contain any) and <code>free_tree</code>. For the times in the starter print <code>8 deliveries, first at 15</code> and <code>between 60 and 120: 4</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Tree {\n    int key;\n    struct Tree *left, *right;\n} Tree;\n\nint main(void) {\n    int times[] = {95, 40, 150, 15, 60, 120, 200, 75};\n\n    return 0;\n}",
"ck": "assert(/int\\s+count_range\\s*\\(\\s*const\\s+Tree\\s*\\*\\s*t\\s*,\\s*int\\s+lo\\s*,\\s*int\\s+hi\\s*\\)/.test(code), \"Write int count_range(const Tree *t, int lo, int hi).\");\nassert(/int\\s+min_key\\s*\\(/.test(code) && /int\\s+count_nodes\\s*\\(/.test(code), \"Write min_key and count_nodes.\");\nassert(/free\\s*\\(/.test(code), \"Free the tree.\");\nassert(out.trim() === \"8 deliveries, first at 15\\nbetween 60 and 120: 4\", \"Print 8 deliveries, first at 15 then between 60 and 120: 4.\");",
"h": "count_range: if (!t) return 0; if (t->key < lo) return count_range(t->right, lo, hi); if (t->key > hi) return count_range(t->left, lo, hi); return 1 + both sides.",
"s": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Tree {\n    int key;\n    struct Tree *left, *right;\n} Tree;\n\nTree *insert(Tree *t, int key) {\n    if (t == NULL) {\n        Tree *n = malloc(sizeof *n);\n        if (!n) return NULL;\n        n->key = key;\n        n->left = n->right = NULL;\n        return n;\n    }\n    if (key < t->key) t->left = insert(t->left, key);\n    else if (key > t->key) t->right = insert(t->right, key);\n    return t;\n}\n\nint count_nodes(const Tree *t) {\n    return t ? 1 + count_nodes(t->left) + count_nodes(t->right) : 0;\n}\n\nint min_key(const Tree *t) {\n    while (t->left) t = t->left;\n    return t->key;\n}\n\nint count_range(const Tree *t, int lo, int hi) {\n    if (!t) return 0;\n    if (t->key < lo) return count_range(t->right, lo, hi);\n    if (t->key > hi) return count_range(t->left, lo, hi);\n    return 1 + count_range(t->left, lo, hi) + count_range(t->right, lo, hi);\n}\n\nvoid free_tree(Tree *t) {\n    if (!t) return;\n    free_tree(t->left);\n    free_tree(t->right);\n    free(t);\n}\n\nint main(void) {\n    int times[] = {95, 40, 150, 15, 60, 120, 200, 75};\n    Tree *root = NULL;\n    for (int i = 0; i < 8; i++) root = insert(root, times[i]);\n    printf(\"%d deliveries, first at %d\\n\", count_nodes(root), min_key(root));\n    printf(\"between 60 and 120: %d\\n\", count_range(root, 60, 120));\n    free_tree(root);\n    return 0;\n}",
"deeper": "<p>Keys 60, 75, 95 and 120 fall in the range, so the count is 4. Range queries like this are why databases index with trees (B-trees) rather than hash tables: \"orders between 2pm and 3pm\" is a walk over a contiguous part of the tree.</p>\n<p>B-trees generalise BSTs to hundreds of keys per node, matching disk and SSD page sizes; SQLite, PostgreSQL and most file systems use them.</p>\n<p>Deleting a node with two children replaces its key with its in-order successor (the smallest key in its right subtree), then deletes that successor: a classic exercise.</p>",
"terms": [
[
"binary search tree",
"A tree where left keys are smaller and right keys larger."
],
[
"height",
"The number of nodes on the longest root-to-leaf path."
],
[
"in-order traversal",
"Visiting left subtree, node, right subtree: sorted order."
],
[
"balanced tree",
"A tree kept at about log n height."
],
[
"B-tree",
"A many-keys-per-node tree used by databases."
]
],
"mistakes": [
"Inserting sorted data into an unbalanced BST.",
"Freeing a node before its children.",
"Forgetting to return the (possibly new) root from insert."
],
"recap": [
"Smaller left, larger right.",
"Operations cost O(height).",
"In-order traversal is sorted.",
"Balance matters; databases use B-trees."
],
"qs": [
{
"q": "Which traversal visits a BST's keys in sorted order?",
"w": "Left, node, right.",
"o": [
"In-order",
"Pre-order",
"Post-order"
],
"a": 0
},
{
"q": "What's the height of a BST built by inserting 1, 2, 3, 4, 5 in order?",
"w": "A straight line.",
"a": "5"
},
{
"q": "About how tall is a balanced BST with a million keys?",
"w": "log2 of a million.",
"o": [
"About 20",
"About 1000",
"About 500,000"
],
"a": 0
},
{
"q": "Which traversal order is used to free a tree?",
"w": "Free the node last.",
"o": [
"Post-order (children first)",
"In-order",
"Pre-order"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Sorted by the in-order walk (the tree is never freed here, a leak).",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct T { int k; struct T *l, *r; } T;\nT *ins(T *t, int k) {\n    if (!t) { t = calloc(1, sizeof *t); t->k = k; return t; }\n    if (k < t->k) t->l = ins(t->l, k); else t->r = ins(t->r, k);\n    return t;\n}\nvoid walk(T *t) { if (!t) return; walk(t->l); printf(\"%d\", t->k); walk(t->r); }\nint main(void) {\n    T *root = NULL;\n    int ks[] = {5, 2, 8, 1, 9};\n    for (int i = 0; i < 5; i++) root = ins(root, ks[i]);\n    walk(root);\n    printf(\"\\n\");\n    return 0;\n}",
"a": "12589"
},
{
"q": "Which structure do databases use for indexes supporting range queries?",
"w": "Wide, shallow trees.",
"a": [
"B-tree",
"B-trees"
]
}
],
"exOut": "20 30 35 40 50 60 70 80 \nheight 4, has 60: 1, has 65: 0\nsorted inserts give height 8"
},
{
"t": "Sorting algorithms",
"m": 14,
"b": "<p>Knowing how sorting works explains performance everywhere:</p>\n<ul><li><strong>Insertion sort</strong>: grow a sorted prefix by inserting each new element into place. O(n²) in general, but very fast for small or nearly sorted arrays, so real libraries use it for small pieces.</li><li><strong>Merge sort</strong>: split in half, sort each half recursively, merge the two sorted halves. Always O(n log n) and <strong>stable</strong> (equal keys keep their order), but needs O(n) extra memory.</li><li><strong>Quicksort</strong>: pick a pivot, partition smaller elements left and larger right, recurse. O(n log n) on average and in place, O(n²) worst case with bad pivots.</li><li>The C library's <code>qsort</code> is usually some hybrid; it is not guaranteed stable.</li></ul>\n<p>O(n log n) is the best possible for sorting by comparisons. For a million items that's about 20 million comparisons versus a trillion for O(n²).</p>",
"ex": "#include <stdio.h>\n#include <string.h>\n\nint comparisons = 0;\n\nvoid insertion_sort(int *a, int n) {\n    for (int i = 1; i < n; i++) {\n        int v = a[i], j = i - 1;\n        while (j >= 0 && (comparisons++, a[j] > v)) {\n            a[j + 1] = a[j];\n            j--;\n        }\n        a[j + 1] = v;\n    }\n}\n\nvoid merge(int *a, int *tmp, int lo, int mid, int hi) {\n    int i = lo, j = mid, k = lo;\n    while (i < mid && j < hi) a[i] <= a[j] ? (tmp[k++] = a[i++]) : (tmp[k++] = a[j++]);\n    while (i < mid) tmp[k++] = a[i++];\n    while (j < hi) tmp[k++] = a[j++];\n    memcpy(a + lo, tmp + lo, (size_t) (hi - lo) * sizeof *a);\n}\n\nvoid merge_sort(int *a, int *tmp, int lo, int hi) {\n    if (hi - lo < 2) return;\n    int mid = lo + (hi - lo) / 2;\n    merge_sort(a, tmp, lo, mid);\n    merge_sort(a, tmp, mid, hi);\n    merge(a, tmp, lo, mid, hi);\n}\n\nvoid print(const int *a, int n) {\n    for (int i = 0; i < n; i++) printf(i ? \" %d\" : \"%d\", a[i]);\n    printf(\"\\n\");\n}\n\nint main(void) {\n    int a[] = {29, 10, 14, 37, 13, 5, 41, 8};\n    int b[8], tmp[8];\n    memcpy(b, a, sizeof a);\n    insertion_sort(a, 8);\n    print(a, 8);\n    printf(\"insertion sort comparisons: %d\\n\", comparisons);\n    merge_sort(b, tmp, 0, 8);\n    print(b, 8);\n    int sorted[8] = {1, 2, 3, 4, 5, 6, 7, 8};\n    comparisons = 0;\n    insertion_sort(sorted, 8);\n    printf(\"already sorted: %d comparisons\\n\", comparisons);\n    return 0;\n}",
"task": "<p>Implement quicksort with the Lomuto partition: <code>int partition(int *a, int lo, int hi)</code> uses <code>a[hi]</code> as the pivot, moves smaller-or-equal elements to the left, places the pivot and returns its index; <code>void quick_sort(int *a, int lo, int hi)</code> recurses on both sides (inclusive bounds). Count swaps in a global. Sort the starter's order totals and print <code>sorted: 120 340 499 899 1250 1800 2600</code> and the median <code>median 899</code>.</p>",
"st": "#include <stdio.h>\n\nint swaps = 0;\n\nint main(void) {\n    int totals[] = {899, 1250, 120, 2600, 499, 1800, 340};\n    int n = 7;\n\n    return 0;\n}",
"ck": "assert(/int\\s+partition\\s*\\(\\s*int\\s*\\*\\s*a\\s*,\\s*int\\s+lo\\s*,\\s*int\\s+hi\\s*\\)/.test(code), \"Write int partition(int *a, int lo, int hi).\");\nassert(/void\\s+quick_sort\\s*\\(\\s*int\\s*\\*\\s*a\\s*,\\s*int\\s+lo\\s*,\\s*int\\s+hi\\s*\\)/.test(code), \"Write void quick_sort(int *a, int lo, int hi).\");\nassert(!/qsort\\s*\\(/.test(code), \"Write quicksort yourself rather than calling qsort.\");\nassert(out.trim() === \"sorted: 120 340 499 899 1250 1800 2600\\nmedian 899\", \"Print the sorted totals and median 899.\");",
"h": "partition: int pivot = a[hi], i = lo; for (int j = lo; j < hi; j++) if (a[j] <= pivot) swap a[i++] and a[j]; swap a[i] and a[hi]; return i;",
"s": "#include <stdio.h>\n\nint swaps = 0;\n\nstatic void swap(int *x, int *y) {\n    int t = *x;\n    *x = *y;\n    *y = t;\n    swaps++;\n}\n\nint partition(int *a, int lo, int hi) {\n    int pivot = a[hi], i = lo;\n    for (int j = lo; j < hi; j++) {\n        if (a[j] <= pivot) swap(&a[i++], &a[j]);\n    }\n    swap(&a[i], &a[hi]);\n    return i;\n}\n\nvoid quick_sort(int *a, int lo, int hi) {\n    if (lo >= hi) return;\n    int p = partition(a, lo, hi);\n    quick_sort(a, lo, p - 1);\n    quick_sort(a, p + 1, hi);\n}\n\nint main(void) {\n    int totals[] = {899, 1250, 120, 2600, 499, 1800, 340};\n    int n = 7;\n    quick_sort(totals, 0, n - 1);\n    printf(\"sorted:\");\n    for (int i = 0; i < n; i++) printf(\" %d\", totals[i]);\n    printf(\"\\nmedian %d\\n\", totals[n / 2]);\n    return 0;\n}",
"deeper": "<p>Tony Hoare invented quicksort in 1959. Its worst case appears with already-sorted input and a last-element pivot; real implementations pick the median of three, randomise, or switch to heapsort if recursion gets too deep (introsort, used by C++'s <code>std::sort</code>).</p>\n<p>Insertion sort's comparisons on already-sorted data (7 for 8 items) show why it's used for small or nearly sorted runs: Python's Timsort exploits existing order this way.</p>\n<p>Non-comparison sorts (counting sort, radix sort) beat O(n log n) for keys like small integers or fixed-length strings, by never comparing elements at all.</p>",
"terms": [
[
"insertion sort",
"Inserting each element into a growing sorted prefix; O(n²)."
],
[
"merge sort",
"Divide, sort halves, merge; O(n log n), stable."
],
[
"quicksort",
"Partition around a pivot and recurse; O(n log n) average."
],
[
"pivot",
"The element quicksort partitions around."
],
[
"stable sort",
"Equal elements keep their original order."
]
],
"mistakes": [
"Off-by-one errors with inclusive vs exclusive bounds.",
"Using O(n²) sorts on large data.",
"Assuming qsort is stable."
],
"recap": [
"Insertion: small or nearly sorted data.",
"Merge: guaranteed n log n, stable, extra memory.",
"Quick: fast in place, watch the pivot.",
"n log n is the comparison-sort limit."
],
"qs": [
{
"q": "What's the worst-case time of quicksort?",
"w": "Bad pivots on sorted data.",
"o": [
"O(n²)",
"O(n log n)",
"O(n)"
],
"a": 0
},
{
"q": "Which sort is guaranteed O(n log n) and stable?",
"w": "At the cost of extra memory.",
"o": [
"Merge sort",
"Quicksort",
"Insertion sort"
],
"a": 0
},
{
"q": "How many comparisons does insertion sort need for an already sorted array of 8?",
"w": "One per element after the first.",
"a": "7"
},
{
"q": "What's printed?",
"w": "Insertion sort.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {3, 1, 2};\n    for (int i = 1; i < 3; i++) {\n        int v = a[i], j = i - 1;\n        while (j >= 0 && a[j] > v) { a[j + 1] = a[j]; j--; }\n        a[j + 1] = v;\n    }\n    printf(\"%d%d%d\\n\", a[0], a[1], a[2]);\n    return 0;\n}",
"a": "123"
},
{
"q": "Is the C library's qsort guaranteed to be stable?",
"w": "Add a tiebreaker if order matters.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Who invented quicksort?",
"w": "In 1959.",
"o": [
"Tony Hoare",
"Donald Knuth",
"John von Neumann"
],
"a": 0
}
],
"exOut": "5 8 10 13 14 29 37 41\ninsertion sort comparisons: 21\n5 8 10 13 14 29 37 41\nalready sorted: 7 comparisons"
},
{
"t": "Binary search and bsearch",
"m": 10,
"b": "<p>On a <strong>sorted</strong> array, binary search finds a value in O(log n) by halving the range each step:</p>\n<pre><code>int lo = 0, hi = n - 1;\nwhile (lo &lt;= hi) {\n    int mid = lo + (hi - lo) / 2;      // avoids (lo + hi) overflow\n    if (a[mid] == key) return mid;\n    if (a[mid] &lt; key) lo = mid + 1; else hi = mid - 1;\n}\nreturn -1;</code></pre>\n<ul><li>The C library provides <code>bsearch(&amp;key, array, n, size, compare)</code>, returning a pointer to a match or NULL. It uses the same comparator style as <code>qsort</code>.</li><li>Variants find the first position ≥ key (\"lower bound\"): the insertion point for keeping an array sorted, or the start of a range.</li><li>Binary search is famously easy to get subtly wrong: Jon Bentley found most professional programmers' versions had bugs, and Java's library version had an overflow bug for nine years.</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct { char sku[8]; int cents; } Price;\n\nint cmp_price(const void *a, const void *b) {\n    return strcmp(((const Price *) a)->sku, ((const Price *) b)->sku);\n}\n\nint lower_bound(const int *a, int n, int key) {\n    int lo = 0, hi = n;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] < key) lo = mid + 1; else hi = mid;\n    }\n    return lo;\n}\n\nint main(void) {\n    Price table[] = {{\"TEA-9\", 349}, {\"MLK-2\", 389}, {\"PB-12\", 449}, {\"OAT-1\", 389}, {\"EGG-6\", 299}};\n    size_t n = sizeof table / sizeof table[0];\n    qsort(table, n, sizeof table[0], cmp_price);\n    const char *wanted[] = {\"PB-12\", \"XYZ-1\"};\n    for (int i = 0; i < 2; i++) {\n        Price key;\n        snprintf(key.sku, sizeof key.sku, \"%s\", wanted[i]);\n        Price *hit = bsearch(&key, table, n, sizeof table[0], cmp_price);\n        if (hit) printf(\"%s costs %d\\n\", hit->sku, hit->cents);\n        else printf(\"%s not found\\n\", wanted[i]);\n    }\n    int slots[] = {900, 930, 1000, 1030, 1100};\n    printf(\"first slot at or after 1015: index %d\\n\", lower_bound(slots, 5, 1015));\n    return 0;\n}",
"task": "<p>Write <code>int binary_search(const int *a, int n, int key, int *steps)</code> that returns the index or -1 and counts loop iterations through <code>steps</code>. Search the sorted array of 1000 multiples of 3 (0, 3, ..., 2997) for 2001, 3 and 1000. Print <code>2001 at 667 in 10 steps</code>, <code>3 at 1 in 9 steps</code>... Print whatever your function reports in that format, and finally <code>1000 not found</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int a[1000];\n    for (int i = 0; i < 1000; i++) a[i] = i * 3;\n    int keys[] = {2001, 3, 1000};\n\n    return 0;\n}",
"ck": "assert(/int\\s+binary_search\\s*\\(\\s*const\\s+int\\s*\\*\\s*a\\s*,\\s*int\\s+n\\s*,\\s*int\\s+key\\s*,\\s*int\\s*\\*\\s*steps\\s*\\)/.test(code), \"Write int binary_search(const int *a, int n, int key, int *steps).\");\nassert(/lo\\s*\\+\\s*\\(\\s*hi\\s*-\\s*lo\\s*\\)\\s*\\/\\s*2/.test(code), \"Compute mid as lo + (hi - lo) / 2.\");\nconst L = out.trim().split(\"\\n\");\nassert(/^2001 at 667 in \\d+ steps$/.test(L[0]) && /^3 at 1 in \\d+ steps$/.test(L[1]), \"Print 2001 at 667 in N steps and 3 at 1 in N steps.\");\nassert(L[2] === \"1000 not found\", \"Print 1000 not found.\");\nassert(L.slice(0, 2).every(l => Number(l.match(/in (\\d+) steps/)[1]) <= 10), \"Binary search on 1000 items needs at most 10 steps.\");",
"h": "while (lo <= hi) { (*steps)++; int mid = lo + (hi - lo) / 2; ... }",
"s": "#include <stdio.h>\n\nint binary_search(const int *a, int n, int key, int *steps) {\n    int lo = 0, hi = n - 1;\n    *steps = 0;\n    while (lo <= hi) {\n        (*steps)++;\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == key) return mid;\n        if (a[mid] < key) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\n\nint main(void) {\n    int a[1000];\n    for (int i = 0; i < 1000; i++) a[i] = i * 3;\n    int keys[] = {2001, 3, 1000};\n    for (int i = 0; i < 3; i++) {\n        int steps;\n        int idx = binary_search(a, 1000, keys[i], &steps);\n        if (idx >= 0) printf(\"%d at %d in %d steps\\n\", keys[i], idx, steps);\n        else printf(\"%d not found\\n\", keys[i]);\n    }\n    return 0;\n}",
"deeper": "<p>Ten steps cover 1000 items because 2<sup>10</sup> = 1024. Doubling the data adds just one step: a billion items need about 30.</p>\n<p>The bsearch key has to be the same type as the elements (a whole Price here, though only its sku matters) because the comparator receives two element pointers. Some code passes a different key type and writes an asymmetric comparator; it works but is easy to get wrong.</p>\n<p>Binary search applies to any monotonic question, not just arrays: the smallest fee that keeps a store profitable, the first commit that broke a build (<code>git bisect</code>), the right font size to fit a box.</p>",
"terms": [
[
"binary search",
"Halving a sorted range to find a key in O(log n)."
],
[
"bsearch",
"The C library's binary search."
],
[
"lower bound",
"The first index whose value is at least the key."
],
[
"monotonic",
"Never decreasing (or never increasing), so halving works."
]
],
"mistakes": [
"Binary searching unsorted data.",
"mid = (lo + hi) / 2 overflowing for huge arrays.",
"Infinite loops from not moving lo or hi past mid."
],
"recap": [
"Sorted data only.",
"mid = lo + (hi - lo) / 2.",
"bsearch uses a qsort-style comparator.",
"log2(n) steps."
],
"qs": [
{
"q": "What's the maximum number of steps binary search needs for 1024 items?",
"w": "Halving each time.",
"o": [
"About 10 or 11",
"512",
"1024"
],
"a": 0
},
{
"q": "What must be true of an array before binary searching it?",
"w": "Sorted.",
"o": [
"It's sorted by the same order the search uses",
"It has a power-of-two length",
"It has no duplicates"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Index of 8.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {2, 4, 6, 8, 10};\n    int lo = 0, hi = 4, key = 8;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == key) { printf(\"%d\\n\", mid); break; }\n        if (a[mid] < key) lo = mid + 1; else hi = mid - 1;\n    }\n    return 0;\n}",
"a": "3"
},
{
"q": "What does bsearch return when the key isn't found?",
"w": "Otherwise a pointer to the match.",
"a": "NULL"
},
{
"q": "Which git command uses binary search to find a bad commit?",
"w": "Halving history.",
"o": [
"git bisect",
"git blame",
"git log"
],
"a": 0
},
{
"q": "Why write lo + (hi - lo) / 2?",
"w": "A famous bug.",
"o": [
"(lo + hi) can overflow for very large indexes",
"It's more readable",
"Division by 2 is undefined otherwise"
],
"a": 0
}
],
"exOut": "PB-12 costs 449\nXYZ-1 not found\nfirst slot at or after 1015: index 3"
},
{
"t": "Generic containers with void pointers",
"m": 12,
"b": "<p>C has no templates or generics, so reusable containers store <code>void *</code> or raw bytes plus an element size, as <code>qsort</code> and <code>bsearch</code> do:</p>\n<pre><code>typedef struct {\n    char *data;          // raw bytes\n    size_t elem_size, count, cap;\n} Vec;\n\nbool vec_push(Vec *v, const void *elem);           // memcpy elem_size bytes in\nvoid *vec_get(Vec *v, size_t i);                  // return data + i * elem_size</code></pre>\n<ul><li>Element addresses are computed with byte arithmetic on <code>char *</code> (arithmetic on <code>void *</code> isn't standard C).</li><li>The caller casts results back: <code>Order *o = vec_get(&amp;orders, 2);</code></li><li>The price is type safety: the compiler can't stop you pushing a <code>double</code> into a vector of <code>Order</code>. Careful APIs wrap generic code in small type-specific functions or macros.</li><li>Function pointers make containers configurable: a hash table can take a hash function and a comparison function for any key type.</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\ntypedef struct {\n    char *data;\n    size_t elem_size, count, cap;\n} Vec;\n\nvoid vec_init(Vec *v, size_t elem_size) {\n    v->data = NULL;\n    v->elem_size = elem_size;\n    v->count = v->cap = 0;\n}\n\nbool vec_push(Vec *v, const void *elem) {\n    if (v->count == v->cap) {\n        size_t nc = v->cap ? v->cap * 2 : 4;\n        char *tmp = realloc(v->data, nc * v->elem_size);\n        if (!tmp) return false;\n        v->data = tmp;\n        v->cap = nc;\n    }\n    memcpy(v->data + v->count * v->elem_size, elem, v->elem_size);\n    v->count++;\n    return true;\n}\n\nvoid *vec_get(const Vec *v, size_t i) {\n    return i < v->count ? v->data + i * v->elem_size : NULL;\n}\n\nvoid vec_free(Vec *v) { free(v->data); vec_init(v, v->elem_size); }\n\ntypedef struct { int id; double miles; } Run;\n\nint main(void) {\n    Vec ints, runs;\n    vec_init(&ints, sizeof(int));\n    vec_init(&runs, sizeof(Run));\n    for (int i = 1; i <= 6; i++) vec_push(&ints, &(int){i * i});\n    vec_push(&runs, &(Run){1001, 2.5});\n    vec_push(&runs, &(Run){1002, 7.25});\n    int *third = vec_get(&ints, 2);\n    Run *r = vec_get(&runs, 1);\n    printf(\"ints: %zu items, third %d\\n\", ints.count, *third);\n    printf(\"run #%d %.2f mi\\n\", r->id, r->miles);\n    printf(\"out of range -> %s\\n\", vec_get(&ints, 99) ? \"pointer\" : \"NULL\");\n    vec_free(&ints);\n    vec_free(&runs);\n    return 0;\n}",
"task": "<p>Write a generic <code>void *find_if(void *base, size_t n, size_t size, bool (*pred)(const void *))</code> returning a pointer to the first element satisfying the predicate (or NULL), and <code>size_t count_if(const void *base, size_t n, size_t size, bool (*pred)(const void *))</code>. Use them on an int array (first negative value, count of negatives) and on an array of <code>Order { int id; int cents; }</code> (first order over $20.00, count of such orders). Print <code>first negative -4, negatives 2</code> and <code>first big order #1003, big orders 2</code>.</p>",
"st": "#include <stdio.h>\n#include <stdbool.h>\n\ntypedef struct { int id; int cents; } Order;\n\nint main(void) {\n    int nums[] = {5, 8, -4, 3, -9, 1};\n    Order orders[] = {{1001, 1250}, {1002, 899}, {1003, 2600}, {1004, 4100}};\n\n    return 0;\n}",
"ck": "assert(/void\\s*\\*\\s*find_if\\s*\\(\\s*void\\s*\\*\\s*base\\s*,\\s*size_t\\s+n\\s*,\\s*size_t\\s+size\\s*,\\s*bool\\s*\\(\\s*\\*\\s*pred\\s*\\)\\s*\\(\\s*const\\s+void\\s*\\*\\s*\\)\\s*\\)/.test(code), \"Write void *find_if(void *base, size_t n, size_t size, bool (*pred)(const void *)).\");\nassert(/char\\s*\\*/.test(code), \"Do the element arithmetic on char * (bytes).\");\nassert(out.trim() === \"first negative -4, negatives 2\\nfirst big order #1003, big orders 2\", \"Check the two lines.\");",
"h": "for (size_t i = 0; i < n; i++) { void *e = (char *) base + i * size; if (pred(e)) return e; } return NULL;",
"s": "#include <stdio.h>\n#include <stdbool.h>\n\ntypedef struct { int id; int cents; } Order;\n\nvoid *find_if(void *base, size_t n, size_t size, bool (*pred)(const void *)) {\n    for (size_t i = 0; i < n; i++) {\n        void *e = (char *) base + i * size;\n        if (pred(e)) return e;\n    }\n    return NULL;\n}\n\nsize_t count_if(const void *base, size_t n, size_t size, bool (*pred)(const void *)) {\n    size_t c = 0;\n    for (size_t i = 0; i < n; i++) {\n        if (pred((const char *) base + i * size)) c++;\n    }\n    return c;\n}\n\nbool is_negative(const void *p) { return *(const int *) p < 0; }\nbool is_big(const void *p) { return ((const Order *) p)->cents > 2000; }\n\nint main(void) {\n    int nums[] = {5, 8, -4, 3, -9, 1};\n    Order orders[] = {{1001, 1250}, {1002, 899}, {1003, 2600}, {1004, 4100}};\n    int *neg = find_if(nums, 6, sizeof nums[0], is_negative);\n    printf(\"first negative %d, negatives %zu\\n\", neg ? *neg : 0, count_if(nums, 6, sizeof nums[0], is_negative));\n    Order *big = find_if(orders, 4, sizeof orders[0], is_big);\n    printf(\"first big order #%d, big orders %zu\\n\", big ? big->id : 0, count_if(orders, 4, sizeof orders[0], is_big));\n    return 0;\n}",
"deeper": "<p><code>&amp;(int){i * i}</code> in the example takes the address of a compound literal, a neat way to pass a temporary value by pointer.</p>\n<p>C11's <code>_Generic</code> selects an expression by the type of its argument, letting a macro like <code>max(a, b)</code> dispatch to type-specific functions. It's how <code>&lt;tgmath.h&gt;</code> makes <code>sqrt</code> work on float, double and long double.</p>\n<p>C++ templates and Rust generics generate type-specific code at compile time, giving the flexibility of this lesson with full type checking and often faster code (no function-pointer calls).</p>",
"terms": [
[
"generic container",
"A data structure that works for any element type."
],
[
"type erasure",
"Losing type information by storing void * or raw bytes."
],
[
"_Generic",
"A C11 keyword choosing an expression by argument type."
]
],
"mistakes": [
"Pointer arithmetic on void * (non-standard).",
"Wrong element size passed to a generic function.",
"Casting results to the wrong type."
],
"recap": [
"Store bytes plus elem_size.",
"Address = base + i * size on char *.",
"Callers cast back.",
"Function pointers customise behaviour."
],
"qs": [
{
"q": "Why do generic C containers use char * for address arithmetic?",
"w": "Byte-sized steps.",
"o": [
"Arithmetic on void * isn't standard C; char * moves by bytes",
"char is faster",
"void * can't be stored"
],
"a": 0
},
{
"q": "What's the address of element i in a byte array of elements of size s?",
"w": "Byte offset.",
"o": [
"base + i * s",
"base + i",
"base * i + s"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Element 2.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    double d[] = {1.5, 2.5, 3.5};\n    void *base = d;\n    double *p = (double *) ((char *) base + 2 * sizeof(double));\n    printf(\"%.1f\\n\", *p);\n    return 0;\n}",
"a": "3.5"
},
{
"q": "What's the main cost of void * generic code?",
"w": "The compiler can't check element types.",
"o": [
"Lost type safety",
"It can't use the heap",
"It's limited to ints"
],
"a": 0
},
{
"q": "Which C11 keyword selects code based on an argument's type?",
"w": "Used by tgmath.h.",
"a": "_Generic"
},
{
"q": "What does &(int){42} produce?",
"w": "A compound literal's address.",
"o": [
"A pointer to a temporary int holding 42",
"A syntax error",
"The number 42"
],
"a": 0
}
],
"exOut": "ints: 6 items, third 9\nrun #1002 7.25 mi\nout of range -> NULL"
},
{
"t": "Level project: an order-tracking system",
"m": 45,
"project": true,
"b": "<p>Combine the level's data structures into the core of a delivery dispatcher:</p>\n<ul><li><strong>Hash table</strong> (16 buckets, chaining) from order id to an <code>Order</code> record: <code>{ int id; char customer[16]; int cents; int status; }</code> (0 waiting, 1 out, 2 delivered).</li><li><strong>Queue</strong> (linked, with head and tail) of waiting order ids, served first in, first out.</li><li><strong>BST</strong> of delivered order totals for range reports.</li><li>Functions: <code>place(id, customer, cents)</code> (rejects duplicate ids), <code>dispatch_next()</code> (dequeue, mark out, return the id or -1), <code>deliver(id)</code> (only if out; inserts the total into the BST), <code>lookup(id)</code>, and a report counting delivered orders between $10 and $30 with a range count on the tree.</li><li>Free everything at the end.</li></ul>\n<p>Use global or static state for the three structures to keep the function signatures short. The demo must print:</p>\n<pre><code>placed 5, duplicate rejected\ndispatched 101\ndispatched 102\ndispatched 103\ndeliver 102: ok\ndeliver 104: not out\ndeliver 101: ok\ndeliver 103: ok\n101 Ana delivered\n104 Dee waiting\ndelivered between $10 and $30: 2\nqueue: 104 105</code></pre>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct QNode { int id; struct QNode *next; } QNode;\nstatic QNode *qhead = NULL, *qtail = NULL;\n\nvoid enqueue(int id) {\n    QNode *n = malloc(sizeof *n);\n    if (!n) return;\n    n->id = id;\n    n->next = NULL;\n    if (qtail) qtail->next = n; else qhead = n;\n    qtail = n;\n}\n\nint dequeue(void) {\n    if (!qhead) return -1;\n    QNode *n = qhead;\n    int id = n->id;\n    qhead = n->next;\n    if (!qhead) qtail = NULL;\n    free(n);\n    return id;\n}\n\nint main(void) {\n    enqueue(7); enqueue(8); enqueue(9);\n    int a = dequeue(), b = dequeue();\n    printf(\"%d %d next %d\\n\", a, b, qhead ? qhead->id : -1);\n    while (dequeue() != -1) {}\n    return 0;\n}",
"task": "<p>Build the system above <code>main</code> in the starter.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\n// Order + hash table, linked queue, BST, and the functions\n\nint main(void) {\n    int placed = 0;\n    int ids[] = {101, 102, 103, 104, 105};\n    const char *names[] = {\"Ana\", \"Ben\", \"Cy\", \"Dee\", \"Eve\"};\n    int cents[] = {1250, 899, 2600, 4100, 1999};\n    for (int i = 0; i < 5; i++) placed += place(ids[i], names[i], cents[i]);\n    bool dup = !place(102, \"Bob\", 500);\n    printf(\"placed %d%s\\n\", placed, dup ? \", duplicate rejected\" : \"\");\n    for (int i = 0; i < 3; i++) printf(\"dispatched %d\\n\", dispatch_next());\n    int to_deliver[] = {102, 104, 101, 103};\n    for (int i = 0; i < 4; i++) printf(\"deliver %d: %s\\n\", to_deliver[i], deliver(to_deliver[i]) ? \"ok\" : \"not out\");\n    const char *status_names[] = {\"waiting\", \"out\", \"delivered\"};\n    int show[] = {101, 104};\n    for (int i = 0; i < 2; i++) {\n        Order *o = lookup(show[i]);\n        if (o) printf(\"%d %s %s\\n\", o->id, o->customer, status_names[o->status]);\n    }\n    printf(\"delivered between $10 and $30: %d\\n\", count_range(tree_root, 1000, 3000));\n    printf(\"queue:\");\n    print_queue();\n    free_all();\n    return 0;\n}",
"ck": "assert(/typedef\\s+struct[^;]*Order/.test(code.replace(/\\n/g, \" \")) || /}\\s*Order\\s*;/.test(code), \"Define the Order type.\");\nassert(/%\\s*16|NBUCKETS/.test(code) && /->next/.test(code), \"Use a 16-bucket chained hash table.\");\nassert(/qtail|tail/.test(code), \"Use a linked queue with a tail pointer.\");\nassert(/left/.test(code) && /right/.test(code), \"Use a BST for delivered totals.\");\nassert(/free\\s*\\(/.test(code), \"Free everything.\");\nassert(out.trim() === \"placed 5, duplicate rejected\\ndispatched 101\\ndispatched 102\\ndispatched 103\\ndeliver 102: ok\\ndeliver 104: not out\\ndeliver 101: ok\\ndeliver 103: ok\\n101 Ana delivered\\n104 Dee waiting\\ndelivered between $10 and $30: 2\\nqueue: 104 105\", \"Check the output line by line.\");",
"h": "place: lookup first (reject duplicates), malloc an Order entry into bucket id % 16, enqueue the id. deliver: lookup, require status 1, set 2, tree_root = tree_insert(tree_root, o->cents).",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\n#define NBUCKETS 16\n\ntypedef struct {\n    int id;\n    char customer[16];\n    int cents;\n    int status;\n} Order;\n\ntypedef struct Entry { Order order; struct Entry *next; } Entry;\ntypedef struct QNode { int id; struct QNode *next; } QNode;\ntypedef struct Tree { int key; struct Tree *left, *right; } Tree;\n\nstatic Entry *table[NBUCKETS];\nstatic QNode *qhead = NULL, *qtail = NULL;\nTree *tree_root = NULL;\n\nOrder *lookup(int id) {\n    for (Entry *e = table[(unsigned) id % NBUCKETS]; e; e = e->next)\n        if (e->order.id == id) return &e->order;\n    return NULL;\n}\n\nstatic bool enqueue(int id) {\n    QNode *n = malloc(sizeof *n);\n    if (!n) return false;\n    n->id = id;\n    n->next = NULL;\n    if (qtail) qtail->next = n; else qhead = n;\n    qtail = n;\n    return true;\n}\n\nstatic int dequeue(void) {\n    if (!qhead) return -1;\n    QNode *n = qhead;\n    int id = n->id;\n    qhead = n->next;\n    if (!qhead) qtail = NULL;\n    free(n);\n    return id;\n}\n\nstatic Tree *tree_insert(Tree *t, int key) {\n    if (!t) {\n        Tree *n = malloc(sizeof *n);\n        if (!n) return NULL;\n        n->key = key;\n        n->left = n->right = NULL;\n        return n;\n    }\n    if (key < t->key) t->left = tree_insert(t->left, key);\n    else t->right = tree_insert(t->right, key);\n    return t;\n}\n\nint count_range(const Tree *t, int lo, int hi) {\n    if (!t) return 0;\n    if (t->key < lo) return count_range(t->right, lo, hi);\n    if (t->key > hi) return count_range(t->left, lo, hi);\n    return 1 + count_range(t->left, lo, hi) + count_range(t->right, lo, hi);\n}\n\nint place(int id, const char *customer, int cents) {\n    if (lookup(id)) return 0;\n    Entry *e = malloc(sizeof *e);\n    if (!e) return 0;\n    e->order.id = id;\n    snprintf(e->order.customer, sizeof e->order.customer, \"%s\", customer);\n    e->order.cents = cents;\n    e->order.status = 0;\n    unsigned b = (unsigned) id % NBUCKETS;\n    e->next = table[b];\n    table[b] = e;\n    if (!enqueue(id)) return 0;\n    return 1;\n}\n\nint dispatch_next(void) {\n    int id = dequeue();\n    if (id < 0) return -1;\n    Order *o = lookup(id);\n    if (o) o->status = 1;\n    return id;\n}\n\nbool deliver(int id) {\n    Order *o = lookup(id);\n    if (!o || o->status != 1) return false;\n    o->status = 2;\n    tree_root = tree_insert(tree_root, o->cents);\n    return true;\n}\n\nvoid print_queue(void) {\n    for (QNode *n = qhead; n; n = n->next) printf(\" %d\", n->id);\n    printf(\"\\n\");\n}\n\nstatic void free_tree(Tree *t) {\n    if (!t) return;\n    free_tree(t->left);\n    free_tree(t->right);\n    free(t);\n}\n\nvoid free_all(void) {\n    for (int b = 0; b < NBUCKETS; b++) {\n        Entry *e = table[b];\n        while (e) {\n            Entry *next = e->next;\n            free(e);\n            e = next;\n        }\n        table[b] = NULL;\n    }\n    while (dequeue() != -1) {}\n    free_tree(tree_root);\n    tree_root = NULL;\n}\n\nint main(void) {\n    int placed = 0;\n    int ids[] = {101, 102, 103, 104, 105};\n    const char *names[] = {\"Ana\", \"Ben\", \"Cy\", \"Dee\", \"Eve\"};\n    int cents[] = {1250, 899, 2600, 4100, 1999};\n    for (int i = 0; i < 5; i++) placed += place(ids[i], names[i], cents[i]);\n    bool dup = !place(102, \"Bob\", 500);\n    printf(\"placed %d%s\\n\", placed, dup ? \", duplicate rejected\" : \"\");\n    for (int i = 0; i < 3; i++) printf(\"dispatched %d\\n\", dispatch_next());\n    int to_deliver[] = {102, 104, 101, 103};\n    for (int i = 0; i < 4; i++) printf(\"deliver %d: %s\\n\", to_deliver[i], deliver(to_deliver[i]) ? \"ok\" : \"not out\");\n    const char *status_names[] = {\"waiting\", \"out\", \"delivered\"};\n    int show[] = {101, 104};\n    for (int i = 0; i < 2; i++) {\n        Order *o = lookup(show[i]);\n        if (o) printf(\"%d %s %s\\n\", o->id, o->customer, status_names[o->status]);\n    }\n    printf(\"delivered between $10 and $30: %d\\n\", count_range(tree_root, 1000, 3000));\n    printf(\"queue:\");\n    print_queue();\n    free_all();\n    return 0;\n}",
"deeper": "<p>Each structure was chosen for an operation: hashing for \"find order 104 now\", the queue for fairness, the tree for \"how many deliveries between $10 and $30\". Real systems make exactly these choices, usually inside a database (hash and B-tree indexes) and a message queue.</p>\n<p>Pointers returned by <code>lookup</code> stay valid because entries are individually allocated and never move; a hash table that stores entries inline in a resizable array would invalidate them on growth.</p>\n<p>Global state keeps this demo simple but means only one dispatcher can exist. Level 7 wraps the state in a struct behind an opaque pointer so a program can have many independent instances.</p>",
"terms": [
[
"dispatcher",
"The component assigning work, here deliveries, in order."
],
[
"index",
"An auxiliary structure that speeds up a particular query."
],
[
"range query",
"Counting or listing keys between two bounds."
]
],
"mistakes": [
"Freeing an order while the queue still refers to it.",
"Forgetting to update the tail when the queue empties.",
"Inserting duplicates into the hash table."
],
"recap": [
"Hash table: lookup by id.",
"Queue: first in, first out dispatch.",
"BST: range queries on totals.",
"Free every structure."
],
"mac": "<p>On your Mac, compile with <code>-fsanitize=address</code> and add a loop placing 100,000 random orders to see that lookups stay fast; then print the longest bucket chain to see why tables grow as they fill.</p>",
"qs": [
{
"q": "Which structure answers \"find order 104\" in O(1) average time?",
"w": "Keyed lookup.",
"o": [
"The hash table",
"The queue",
"The BST"
],
"a": 0
},
{
"q": "Which order ids are still in the queue at the end (space-separated)?",
"w": "Only three were dispatched.",
"a": "104 105"
},
{
"q": "Why does deliver(104) fail?",
"w": "Status is still waiting.",
"o": [
"104 was never dispatched, so it isn't out",
"104 doesn't exist",
"104 was already delivered"
],
"a": 0
},
{
"q": "What does the tail pointer make O(1)?",
"w": "No walk to the end.",
"o": [
"Enqueueing at the back",
"Searching",
"Sorting"
],
"a": 0
},
{
"q": "Which delivered totals lie between 1000 and 3000 cents?",
"w": "899 is below the range.",
"o": [
"1250 and 2600",
"899 and 1250",
"2600 and 4100"
],
"a": 0
},
{
"q": "What's 104 % 16?",
"w": "6 × 16 = 96.",
"a": "8"
}
],
"exOut": "7 8 next 9"
}
],
"predict": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct N { int v; struct N *next; } N;\nint main(void) {\n    N *head = NULL;\n    for (int i = 1; i <= 3; i++) {\n        N *n = malloc(sizeof *n);\n        n->v = i;\n        n->next = head;\n        head = n;\n    }\n    printf(\"%d\\n\", head->v);\n    while (head) { N *x = head->next; free(head); head = x; }\n    return 0;\n}",
"o": [
"3",
"1"
],
"a": "3",
"why": "Front insertion: the last value is first."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int q[4], head = 0, count = 0;\n    for (int v = 1; v <= 3; v++) q[(head + count++) % 4] = v;\n    head = (head + 1) % 4; count--;\n    q[(head + count++) % 4] = 9;\n    printf(\"%d %d\\n\", q[head], count);\n    return 0;\n}",
"o": [
"2 3",
"1 3",
"9 3"
],
"a": "2 3",
"why": "One dequeued, one added."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d %d\\n\", 35 % 16, 51 % 16);\n    return 0;\n}",
"o": [
"3 3",
"3 2"
],
"a": "3 3",
"why": "A collision in a 16-bucket table."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {1, 3, 5, 7, 9, 11, 13};\n    int lo = 0, hi = 6, steps = 0;\n    while (lo <= hi) {\n        steps++;\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == 1) break;\n        if (a[mid] < 1) lo = mid + 1; else hi = mid - 1;\n    }\n    printf(\"%d\\n\", steps);\n    return 0;\n}",
"o": [
"3",
"1",
"7"
],
"a": "3",
"why": "mid 3, then 1, then 0."
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint c(const void *a, const void *b) { return *(const int *) a - *(const int *) b; }\nint main(void) {\n    int a[] = {4, 2, 9, 1};\n    qsort(a, 4, sizeof a[0], c);\n    int key = 9;\n    int *p = bsearch(&key, a, 4, sizeof a[0], c);\n    printf(\"%td\\n\", p - a);\n    return 0;\n}",
"o": [
"3",
"2"
],
"a": "3",
"why": "Sorted: 1 2 4 9."
},
{
"c": "#include <stdio.h>\nint depth(int n) { return n <= 1 ? 1 : 1 + depth(n / 2); }\nint main(void) {\n    printf(\"%d\\n\", depth(1000));\n    return 0;\n}",
"o": [
"10",
"1000",
"500"
],
"a": "10",
"why": "Halving 1000 down to 1 takes 9 halvings, plus one."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    char stack[8];\n    int top = 0;\n    const char *s = \"([)]\";\n    int ok = 1;\n    for (const char *p = s; *p; p++) {\n        if (*p == '(' || *p == '[') stack[top++] = *p;\n        else {\n            char open = top ? stack[--top] : 0;\n            if ((*p == ')' && open != '(') || (*p == ']' && open != '[')) ok = 0;\n        }\n    }\n    printf(\"%d\\n\", ok && top == 0);\n    return 0;\n}",
"o": [
"0",
"1"
],
"a": "0",
"why": "The brackets cross."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {5, 1, 4};\n    int n = 3;\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - 1 - i; j++)\n            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    return 0;\n}",
"o": [
"1 4 5",
"5 4 1"
],
"a": "1 4 5",
"why": "Bubble sort."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char buf[12];\n    int x = 7;\n    memcpy(buf + sizeof(int), &x, sizeof x);\n    int y;\n    memcpy(&y, buf + sizeof(int), sizeof y);\n    printf(\"%d\\n\", y);\n    return 0;\n}",
"o": [
"7",
"0"
],
"a": "7",
"why": "Bytes copied in and back out."
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct T { int k; struct T *l, *r; } T;\nint height(T *t) { if (!t) return 0; int a = height(t->l), b = height(t->r); return 1 + (a > b ? a : b); }\nint main(void) {\n    T c = {3, NULL, NULL}, b = {2, NULL, &c}, a = {1, NULL, &b};\n    printf(\"%d\\n\", height(&a));\n    return 0;\n}",
"o": [
"3",
"1"
],
"a": "3",
"why": "A chain of three nodes."
}
],
"bugs": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct N { int v; struct N *next; } N;\nvoid push(N *head, int v) {\n    N *n = malloc(sizeof *n);\n    n->v = v;\n    n->next = head;\n    head = n;\n}\nint main(void) {\n    N *head = NULL;\n    push(head, 1);\n    push(head, 2);\n    int c = 0;\n    for (N *p = head; p; p = p->next) c++;\n    printf(\"%d nodes\\n\", c);\n    return 0;\n}",
"o": "2 nodes",
"tip": "push changes its own copy of head. Take N ** and assign *head.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct N { int v; struct N *next; } N;\nvoid push(N **head, int v) {\n    N *n = malloc(sizeof *n);\n    if (!n) return;\n    n->v = v;\n    n->next = *head;\n    *head = n;\n}\nint main(void) {\n    N *head = NULL;\n    push(&head, 1);\n    push(&head, 2);\n    int c = 0;\n    for (N *p = head; p; p = p->next) c++;\n    printf(\"%d nodes\\n\", c);\n    while (head) { N *x = head->next; free(head); head = x; }\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {2, 4, 6, 8, 10, 12};\n    int lo = 0, hi = 5, key = 12, found = -1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == key) { found = mid; break; }\n        if (a[mid] < key) lo = mid + 1; else hi = mid - 1;\n    }\n    printf(\"%d\\n\", found);\n    return 0;\n}",
"o": "5",
"tip": "lo < hi stops before checking the last candidate. Use lo <= hi with inclusive bounds.",
"fix": "#include <stdio.h>\nint main(void) {\n    int a[] = {2, 4, 6, 8, 10, 12};\n    int lo = 0, hi = 5, key = 12, found = -1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == key) { found = mid; break; }\n        if (a[mid] < key) lo = mid + 1; else hi = mid - 1;\n    }\n    printf(\"%d\\n\", found);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int stack[4], top = 0;\n    stack[top++] = 1;\n    stack[top++] = 2;\n    int a = stack[top--];\n    printf(\"%d\\n\", a);\n    return 0;\n}",
"o": "2",
"tip": "stack[top--] reads one past the top. Pre-decrement: stack[--top].",
"fix": "#include <stdio.h>\nint main(void) {\n    int stack[4], top = 0;\n    stack[top++] = 1;\n    stack[top++] = 2;\n    int a = stack[--top];\n    printf(\"%d\\n\", a);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\n#define NB 8\nunsigned hash(const char *s) { return (unsigned) strlen(s); }\nint main(void) {\n    const char *keys[] = {\"ana\", \"ben\", \"cyd\", \"dee\"};\n    int used[NB] = {0};\n    for (int i = 0; i < 4; i++) used[hash(keys[i]) % NB]++;\n    int maxc = 0;\n    for (int b = 0; b < NB; b++) if (used[b] > maxc) maxc = used[b];\n    printf(\"longest chain %d\\n\", maxc);\n    return 0;\n}",
"o": "longest chain 2",
"tip": "Hashing by length puts every 3-letter key in one bucket. Mix in every character (e.g. djb2).",
"fix": "#include <stdio.h>\n#include <string.h>\n#define NB 8\nunsigned hash(const char *s) {\n    unsigned h = 5381;\n    for (; *s; s++) h = h * 33 + (unsigned char) *s;\n    return h;\n}\nint main(void) {\n    const char *keys[] = {\"ana\", \"ben\", \"cyd\", \"dee\"};\n    int used[NB] = {0};\n    for (int i = 0; i < 4; i++) used[hash(keys[i]) % NB]++;\n    int maxc = 0;\n    for (int b = 0; b < NB; b++) if (used[b] > maxc) maxc = used[b];\n    printf(\"longest chain %d\\n\", maxc);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct T { int k; struct T *l, *r; } T;\nT *ins(T *t, int k) {\n    if (!t) { T *n = calloc(1, sizeof *n); n->k = k; return n; }\n    if (k < t->k) ins(t->l, k); else ins(t->r, k);\n    return t;\n}\nint count(T *t) { return t ? 1 + count(t->l) + count(t->r) : 0; }\nint main(void) {\n    T *root = NULL;\n    int ks[] = {5, 3, 8};\n    for (int i = 0; i < 3; i++) root = ins(root, ks[i]);\n    printf(\"%d\\n\", count(root));\n    return 0;\n}",
"o": "3",
"tip": "The recursive results are discarded, so children are never attached. Assign t->l = ins(...) and t->r = ins(...).",
"fix": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct T { int k; struct T *l, *r; } T;\nT *ins(T *t, int k) {\n    if (!t) { T *n = calloc(1, sizeof *n); n->k = k; return n; }\n    if (k < t->k) t->l = ins(t->l, k); else t->r = ins(t->r, k);\n    return t;\n}\nint count(T *t) { return t ? 1 + count(t->l) + count(t->r) : 0; }\nint main(void) {\n    T *root = NULL;\n    int ks[] = {5, 3, 8};\n    for (int i = 0; i < 3; i++) root = ins(root, ks[i]);\n    printf(\"%d\\n\", count(root));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int q[8], count = 0;\n    int orders[] = {101, 102, 103};\n    for (int i = 0; i < 3; i++) q[count++] = orders[i];\n    printf(\"serve %d\\n\", q[--count]);\n    printf(\"serve %d\\n\", q[--count]);\n    return 0;\n}",
"o": "serve 101\nserve 102",
"tip": "Taking from the end makes it a stack (last in, first out). A queue serves from the front.",
"fix": "#include <stdio.h>\nint main(void) {\n    int q[8], head = 0, count = 0;\n    int orders[] = {101, 102, 103};\n    for (int i = 0; i < 3; i++) q[count++] = orders[i];\n    printf(\"serve %d\\n\", q[head++]);\n    printf(\"serve %d\\n\", q[head++]);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int a[] = {9, 3, 7, 1};\n    int n = 4;\n    for (int i = 1; i < n; i++) {\n        int v = a[i], j = i - 1;\n        while (j >= 0 && a[j] > v) { a[j + 1] = a[j]; j--; }\n        a[j] = v;\n    }\n    printf(\"%d %d %d %d\\n\", a[0], a[1], a[2], a[3]);\n    return 0;\n}",
"o": "1 3 7 9",
"tip": "The value is stored one slot too far left. It belongs at a[j + 1].",
"fix": "#include <stdio.h>\nint main(void) {\n    int a[] = {9, 3, 7, 1};\n    int n = 4;\n    for (int i = 1; i < n; i++) {\n        int v = a[i], j = i - 1;\n        while (j >= 0 && a[j] > v) { a[j + 1] = a[j]; j--; }\n        a[j + 1] = v;\n    }\n    printf(\"%d %d %d %d\\n\", a[0], a[1], a[2], a[3]);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\ntypedef struct N { int v; struct N *next; } N;\nint nth(const N *n, int i) {\n    for (int k = 0; k <= i && n; k++) n = n->next;\n    return n ? n->v : -1;\n}\nint main(void) {\n    N c = {30, NULL}, b = {20, &c}, a = {10, &b};\n    printf(\"%d %d\\n\", nth(&a, 0), nth(&a, 2));\n    return 0;\n}",
"o": "10 30",
"tip": "k <= i steps one node too far. Step exactly i times (k < i).",
"fix": "#include <stdio.h>\ntypedef struct N { int v; struct N *next; } N;\nint nth(const N *n, int i) {\n    for (int k = 0; k < i && n; k++) n = n->next;\n    return n ? n->v : -1;\n}\nint main(void) {\n    N c = {30, NULL}, b = {20, &c}, a = {10, &b};\n    printf(\"%d %d\\n\", nth(&a, 0), nth(&a, 2));\n    return 0;\n}"
}
]
});
