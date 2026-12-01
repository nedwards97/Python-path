/* generated from course-src/c/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Text, files and errors",
"blurb": "Working with real input: converting text to numbers safely with strtol and strtod, sscanf, tokenising lines, reading and writing text files with fopen, fgets and fprintf, binary files with fread and fwrite, standard streams and exit codes, and disciplined error handling with errno and cleanup paths, ending with a CSV sales report.",
"lessons": [
{
"t": "Converting text to numbers safely",
"m": 14,
"b": "<p><code>atoi(\"abc\")</code> returns 0 and <code>atoi(\"99999999999\")</code> overflows silently: there's no way to tell an error from a real 0. The <code>strto*</code> family reports problems:</p>\n<pre><code>char *end;\nerrno = 0;\nlong v = strtol(text, &amp;end, 10);       // base 10\nif (end == text)          { /* no digits at all */ }\nelse if (*end != '\\0')    { /* trailing junk, e.g. \"12abc\" */ }\nelse if (errno == ERANGE) { /* out of range for long */ }</code></pre>\n<ul><li><code>end</code> is set to the first character not used, so you can parse several numbers from one string, or check that the whole string was a number.</li><li><code>strtod</code> parses doubles; <code>strtoul</code>, <code>strtoll</code> other integer types. Base 16 or 0 (auto-detect <code>0x</code>) also work.</li><li>Leading whitespace and a sign are accepted.</li><li>After parsing, still check your own limits (a quantity between 1 and 99, say).</li></ul>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <stdbool.h>\n\nbool parse_long(const char *s, long *out) {\n    char *end;\n    errno = 0;\n    long v = strtol(s, &end, 10);\n    if (end == s || *end != '\\0' || errno == ERANGE) return false;\n    *out = v;\n    return true;\n}\n\nint main(void) {\n    const char *inputs[] = {\"42\", \"  -7\", \"12abc\", \"\", \"99999999999999999999\", \"0\"};\n    for (int i = 0; i < 6; i++) {\n        long v;\n        if (parse_long(inputs[i], &v)) printf(\"'%s' -> %ld\\n\", inputs[i], v);\n        else printf(\"'%s' -> invalid\\n\", inputs[i]);\n    }\n    printf(\"atoi(\\\"12abc\\\") = %d, atoi(\\\"abc\\\") = %d (no way to detect the error)\\n\", atoi(\"12abc\"), atoi(\"abc\"));\n\n    const char *list = \"3 14 159 2653\";\n    char *p = (char *) list, *end;\n    long sum = 0;\n    for (long v = strtol(p, &end, 10); end != p; v = strtol(p, &end, 10)) {\n        sum += v;\n        p = end;\n    }\n    printf(\"sum of '%s' = %ld\\n\", list, sum);\n    printf(\"hex ff = %ld, auto 0x1A = %ld\\n\", strtol(\"ff\", NULL, 16), strtol(\"0x1A\", NULL, 0));\n    return 0;\n}",
"task": "<p>Write <code>bool parse_qty(const char *s, int *out)</code> accepting only whole strings that are integers from 1 to 99, and <code>bool parse_money(const char *s, long *cents)</code> using <code>strtod</code> that accepts non-negative amounts and rounds to the nearest cent with <code>llround</code> or <code>lround</code> from math.h. For the pairs in the starter print <code>ok 3 x 449</code>, <code>bad qty '0'</code>, <code>bad price '4.4x'</code>, <code>ok 12 x 1000</code>, <code>bad qty '120'</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <math.h>\n#include <stdbool.h>\n\nint main(void) {\n    const char *qtys[] = {\"3\", \"0\", \"2\", \"12\", \"120\"};\n    const char *prices[] = {\"4.49\", \"1.00\", \"4.4x\", \"10\", \"5\"};\n\n    return 0;\n}",
"ck": "assert(/strtol\\s*\\(/.test(code) && /strtod\\s*\\(/.test(code), \"Use strtol and strtod.\");\nassert(!/atoi\\s*\\(|atof\\s*\\(/.test(code), \"Don't use atoi or atof.\");\nassert(/bool\\s+parse_qty\\s*\\(\\s*const\\s+char\\s*\\*\\s*s\\s*,\\s*int\\s*\\*\\s*out\\s*\\)/.test(code), \"Write bool parse_qty(const char *s, int *out).\");\nassert(out.trim() === \"ok 3 x 449\\nbad qty '0'\\nbad price '4.4x'\\nok 12 x 1000\\nbad qty '120'\", \"Check the five lines.\");",
"h": "parse_money: double d = strtod(s, &end); reject end == s, *end != '\\0', errno == ERANGE or d < 0; *cents = lround(d * 100);",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <math.h>\n#include <stdbool.h>\n\nbool parse_qty(const char *s, int *out) {\n    char *end;\n    errno = 0;\n    long v = strtol(s, &end, 10);\n    if (end == s || *end != '\\0' || errno == ERANGE || v < 1 || v > 99) return false;\n    *out = (int) v;\n    return true;\n}\n\nbool parse_money(const char *s, long *cents) {\n    char *end;\n    errno = 0;\n    double d = strtod(s, &end);\n    if (end == s || *end != '\\0' || errno == ERANGE || d < 0) return false;\n    *cents = lround(d * 100);\n    return true;\n}\n\nint main(void) {\n    const char *qtys[] = {\"3\", \"0\", \"2\", \"12\", \"120\"};\n    const char *prices[] = {\"4.49\", \"1.00\", \"4.4x\", \"10\", \"5\"};\n    for (int i = 0; i < 5; i++) {\n        int q;\n        long c;\n        if (!parse_qty(qtys[i], &q)) printf(\"bad qty '%s'\\n\", qtys[i]);\n        else if (!parse_money(prices[i], &c)) printf(\"bad price '%s'\\n\", prices[i]);\n        else printf(\"ok %d x %ld\\n\", q, c);\n    }\n    return 0;\n}",
"deeper": "<p><code>errno</code> is a global error code set by library functions on failure (and never cleared on success), which is why you set it to 0 before calling <code>strtol</code>. In multi-threaded programs each thread has its own errno.</p>\n<p>Rounding <code>d * 100</code> matters: 4.49 is stored as 4.4900000000000002 or 4.4899999999999993; truncating could give 448 cents. Production money parsers avoid floating point entirely and parse dollars and cents as integers (like Level 2's exercise).</p>\n<p>Input validation failures are among the most common security bugs (CWE-20). Treat every byte from users, files and networks as hostile until checked.</p>",
"terms": [
[
"strtol",
"Converts a string to a long, reporting where it stopped and range errors."
],
[
"errno",
"A global error code set by library functions."
],
[
"ERANGE",
"The errno value meaning a result was out of range."
],
[
"input validation",
"Checking that input is well-formed and within limits."
]
],
"mistakes": [
"Using atoi/atof on untrusted input.",
"Not checking end for trailing junk.",
"Forgetting errno = 0 before the call."
],
"recap": [
"strtol/strtod with an end pointer.",
"end == s: no number; *end != '\\0': junk.",
"errno == ERANGE: out of range.",
"Check your own limits afterwards."
],
"qs": [
{
"q": "What does atoi(\"abc\") return?",
"w": "Indistinguishable from a real 0.",
"a": "0"
},
{
"q": "After strtol(\"12abc\", &end, 10), what does end point to?",
"w": "The first unused character.",
"o": [
"The 'a'",
"The '1'",
"The terminator"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Whitespace and sign accepted; stops at 'k'.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    char *end;\n    long v = strtol(\"  -45kg\", &end, 10);\n    printf(\"%ld %s\\n\", v, end);\n    return 0;\n}",
"a": "-45 kg"
},
{
"q": "Why set errno = 0 before calling strtol?",
"w": "Otherwise you might see an old error.",
"o": [
"Library functions don't clear errno on success",
"strtol requires it",
"To reset the string"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Octal 777; base 36 digit z.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    printf(\"%ld %ld\\n\", strtol(\"777\", NULL, 8), strtol(\"z\", NULL, 36));\n    return 0;\n}",
"a": "511 35"
},
{
"q": "Which errno value means \"out of range\"?",
"w": "Result too big or too small.",
"o": [
"ERANGE",
"EINVAL",
"ENOENT"
],
"a": 0
}
],
"exOut": "'42' -> 42\n'  -7' -> -7\n'12abc' -> invalid\n'' -> invalid\n'99999999999999999999' -> invalid\n'0' -> 0\natoi(\"12abc\") = 12, atoi(\"abc\") = 0 (no way to detect the error)\nsum of '3 14 159 2653' = 2829\nhex ff = 255, auto 0x1A = 26"
},
{
"t": "sscanf and formatted input",
"m": 12,
"b": "<p><code>sscanf</code> reads values from a string using a format, the mirror of <code>printf</code>; it returns how many items it matched:</p>\n<pre><code>int id, qty;\nchar sku[12];\nif (sscanf(line, \"%d,%11[^,],%d\", &amp;id, sku, &amp;qty) == 3) { /* all three parsed */ }</code></pre>\n<ul><li><code>%d</code>, <code>%ld</code>, <code>%lf</code> (double!), <code>%c</code>, <code>%s</code> (a word: stops at whitespace).</li><li>Always give <code>%s</code> and <code>%[...]</code> a maximum width (<code>%11s</code> for a 12-byte buffer), or it can overflow.</li><li><code>%[^,]</code> reads characters up to a comma; <code>%n</code> stores how many characters were consumed.</li><li>Whitespace in the format matches any amount of whitespace.</li><li><code>scanf</code> reads from the keyboard (stdin) the same way, but mixing it with line input is notoriously awkward; the robust pattern is to read a whole line with <code>fgets</code>, then <code>sscanf</code> or <code>strtol</code> it.</li></ul>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    const char *lines[] = {\"1007,PB-12,2\", \"1008,OAT-1\", \"1009,TEA-9,x\", \"1010,  MLK-2  ,4\"};\n    for (int i = 0; i < 4; i++) {\n        int id, qty;\n        char sku[12];\n        int got = sscanf(lines[i], \"%d , %11[^, ] , %d\", &id, sku, &qty);\n        if (got == 3) printf(\"order %d: %s x%d\\n\", id, sku, qty);\n        else printf(\"'%s': only %d field(s) matched\\n\", lines[i], got);\n    }\n    double lat, lon;\n    if (sscanf(\"34.05,-118.24\", \"%lf,%lf\", &lat, &lon) == 2) printf(\"lat %.2f lon %.2f\\n\", lat, lon);\n    int h, m, used;\n    if (sscanf(\"09:45 open\", \"%d:%d%n\", &h, &m, &used) == 2) printf(\"%02d:%02d, rest '%s'\\n\", h, m, \"09:45 open\" + used);\n    return 0;\n}",
"task": "<p>Parse delivery log lines of the form <code>HH:MM DRIVER MILES</code> (e.g. <code>14:05 Ana 3.2</code>) with <code>sscanf</code>, checking the return value and that the hour is 0–23 and minutes 0–59. Use a width limit for the driver name (15). Print each valid line as <code>Ana at 14:05, 3.2 mi</code> or <code>skip: LINE</code>, then <code>total 11.7 mi</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    const char *log[] = {\"14:05 Ana 3.2\", \"25:10 Ben 1.0\", \"09:30 Cy 8.5\", \"11:00 Dee\", \"noise\"};\n\n    return 0;\n}",
"ck": "assert(/sscanf\\s*\\(/.test(code) && /%15s/.test(code), \"Use sscanf with %15s for the name.\");\nassert(/%lf/.test(code), \"Read miles with %lf.\");\nassert(/==\\s*4/.test(code), \"Check that sscanf matched all 4 items.\");\nassert(out.trim() === \"Ana at 14:05, 3.2 mi\\nskip: 25:10 Ben 1.0\\nCy at 09:30, 8.5 mi\\nskip: 11:00 Dee\\nskip: noise\\ntotal 11.7 mi\", \"Check the six lines.\");",
"h": "if (sscanf(log[i], \"%d:%d %15s %lf\", &h, &m, name, &miles) == 4 && h >= 0 && h <= 23 && m >= 0 && m <= 59)",
"s": "#include <stdio.h>\n\nint main(void) {\n    const char *log[] = {\"14:05 Ana 3.2\", \"25:10 Ben 1.0\", \"09:30 Cy 8.5\", \"11:00 Dee\", \"noise\"};\n    double total = 0;\n    for (int i = 0; i < 5; i++) {\n        int h, m;\n        char name[16];\n        double miles;\n        if (sscanf(log[i], \"%d:%d %15s %lf\", &h, &m, name, &miles) == 4 && h >= 0 && h <= 23 && m >= 0 && m <= 59) {\n            printf(\"%s at %02d:%02d, %.1f mi\\n\", name, h, m, miles);\n            total += miles;\n        } else {\n            printf(\"skip: %s\\n\", log[i]);\n        }\n    }\n    printf(\"total %.1f mi\\n\", total);\n    return 0;\n}",
"deeper": "<p><code>%lf</code> for doubles in scanf but <code>%f</code> in printf: printf's float arguments are promoted to double anyway, but scanf writes through a pointer and must know the exact type.</p>\n<p>sscanf is convenient but lenient: <code>\"%d\"</code> happily reads <code>\"12abc\"</code> as 12. For strict validation, combine <code>%n</code> (to check everything was consumed) or use <code>strtol</code>.</p>\n<p>The infamous scanf trap: after <code>scanf(\"%d\", &amp;n)</code> the newline stays in the input, so a following line read gets an empty line. Reading lines with fgets avoids the whole class of problems.</p>",
"terms": [
[
"sscanf",
"Parses values out of a string using a format."
],
[
"scan set",
"%[...] matching a set of characters."
],
[
"field width",
"A maximum character count, like %11s."
],
[
"%n",
"Stores the number of characters consumed so far."
]
],
"mistakes": [
"%s without a width (buffer overflow).",
"%f instead of %lf for doubles in scanf.",
"Ignoring the return value."
],
"recap": [
"sscanf returns the number of items matched.",
"Widths on every %s and %[.",
"%lf for double.",
"fgets + sscanf beats scanf for user input."
],
"qs": [
{
"q": "What does sscanf return?",
"w": "Check it against what you expect.",
"o": [
"The number of items successfully matched and stored",
"0 on success",
"The length of the string"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Only the first item matched.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int a = 0, b = 0;\n    int n = sscanf(\"7,x\", \"%d,%d\", &a, &b);\n    printf(\"%d %d %d\\n\", n, a, b);\n    return 0;\n}",
"a": "1 7 0"
},
{
"q": "Which specifier reads a double with scanf?",
"w": "Not %f.",
"a": "%lf"
},
{
"q": "What's printed?",
"w": "Width 7 limits the read.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    char w[8];\n    sscanf(\"delivery driver\", \"%7s\", w);\n    printf(\"%s\\n\", w);\n    return 0;\n}",
"a": "deliver"
},
{
"q": "What does %[^,] read?",
"w": "A negated scan set.",
"o": [
"Characters up to (not including) a comma",
"Exactly one comma",
"Everything including commas"
],
"a": 0
},
{
"q": "Why is fgets + sscanf preferred over scanf for user input?",
"w": "Read the line, then parse it.",
"o": [
"It avoids leftover-newline problems and allows validation of the whole line",
"scanf is deprecated",
"sscanf is faster"
],
"a": 0
}
],
"exOut": "order 1007: PB-12 x2\n'1008,OAT-1': only 2 field(s) matched\n'1009,TEA-9,x': only 2 field(s) matched\norder 1010: MLK-2 x4\nlat 34.05 lon -118.24\n09:45, rest ' open'"
},
{
"t": "Tokenising strings",
"m": 12,
"b": "<p>Splitting a line into pieces (\"tokens\") is a constant need. Options:</p>\n<ul><li><code>strtok(str, delims)</code>: modifies the string (writes '\\0' over delimiters) and keeps hidden static state, so you call it with the string first and <code>NULL</code> afterwards. It treats runs of delimiters as one, so empty fields vanish (\"a,,b\" gives two tokens), and it isn't reentrant.</li><li><code>strtok_r</code> (POSIX, available on macOS) keeps its state in a variable you provide, so it's safe to nest and use in threads.</li><li>Manual scanning with <code>strchr</code>/<code>strcspn</code> keeps empty fields and doesn't modify the input: best for CSV-like formats where \"a,,b\" means three fields.</li></ul>\n<pre><code>size_t n = strcspn(p, \",\");   // length of the run with no comma: the next field's length</code></pre>\n<p>Remember that a real CSV parser also handles quoted fields containing commas; for anything beyond simple data, use a library or a careful state machine.</p>",
"ex": "#define _POSIX_C_SOURCE 200809L   /* makes strtok_r visible in strict C17 mode on Linux */\n#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[] = \"milk eggs  bread,coffee\";\n    printf(\"strtok:\");\n    for (char *t = strtok(line, \" ,\"); t != NULL; t = strtok(NULL, \" ,\")) printf(\" [%s]\", t);\n    printf(\"\\n\");\n\n    char csv[] = \"1007,,Ana,4.5\";\n    printf(\"strtok on CSV loses the empty field:\");\n    char *save;\n    for (char *t = strtok_r(csv, \",\", &save); t; t = strtok_r(NULL, \",\", &save)) printf(\" [%s]\", t);\n    printf(\"\\n\");\n\n    const char *row = \"1007,,Ana,4.5\";\n    printf(\"strcspn keeps it:\");\n    const char *p = row;\n    for (;;) {\n        size_t n = strcspn(p, \",\");\n        printf(\" [%.*s]\", (int) n, p);\n        if (p[n] == '\\0') break;\n        p += n + 1;\n    }\n    printf(\"\\n\");\n    return 0;\n}",
"task": "<p>Write <code>int split_fields(const char *line, char fields[][16], int max)</code> that splits on commas <strong>keeping empty fields</strong> (use <code>strcspn</code>, copy each field with <code>snprintf</code> and <code>%.*s</code>), returning the number of fields (at most <code>max</code>). For the record in the starter print each field as <code>0: [1011]</code> and so on, then <code>5 fields, 1 empty</code>.</p>",
"st": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char *record = \"1011,Cy,,north,12.50\";\n    char fields[8][16];\n\n    return 0;\n}",
"ck": "assert(/int\\s+split_fields\\s*\\(\\s*const\\s+char\\s*\\*\\s*line\\s*,\\s*char\\s+fields\\s*\\[\\s*\\]\\s*\\[\\s*16\\s*\\]\\s*,\\s*int\\s+max\\s*\\)/.test(code), \"Write int split_fields(const char *line, char fields[][16], int max).\");\nassert(/strcspn\\s*\\(/.test(code) && !/strtok/.test(code), \"Use strcspn (strtok drops empty fields).\");\nassert(out.trim() === \"0: [1011]\\n1: [Cy]\\n2: []\\n3: [north]\\n4: [12.50]\\n5 fields, 1 empty\", \"Check the six lines.\");",
"h": "for (;;) { size_t len = strcspn(p, \",\"); snprintf(fields[n++], 16, \"%.*s\", (int) len, p); if (p[len] == '\\0' || n == max) break; p += len + 1; }",
"s": "#include <stdio.h>\n#include <string.h>\n\nint split_fields(const char *line, char fields[][16], int max) {\n    int n = 0;\n    const char *p = line;\n    while (n < max) {\n        size_t len = strcspn(p, \",\");\n        snprintf(fields[n++], 16, \"%.*s\", (int) len, p);\n        if (p[len] == '\\0') break;\n        p += len + 1;\n    }\n    return n;\n}\n\nint main(void) {\n    const char *record = \"1011,Cy,,north,12.50\";\n    char fields[8][16];\n    int n = split_fields(record, fields, 8);\n    int empty = 0;\n    for (int i = 0; i < n; i++) {\n        printf(\"%d: [%s]\\n\", i, fields[i]);\n        if (fields[i][0] == '\\0') empty++;\n    }\n    printf(\"%d fields, %d empty\\n\", n, empty);\n    return 0;\n}",
"deeper": "<p><code>strtok</code>'s hidden static pointer is a textbook example of why global state is dangerous: a function that calls strtok while its caller is midway through its own strtok loop silently breaks the caller.</p>\n<p><code>strsep</code> (BSD, also in glibc) is another alternative that keeps empty fields, but it modifies the input like strtok.</p>\n<p>RFC 4180 describes the CSV format: fields may be quoted, quotes inside are doubled (<code>\"\"</code>), and quoted fields may contain commas and newlines. Exporters from spreadsheets produce all of these.</p>",
"terms": [
[
"token",
"One piece of a string after splitting."
],
[
"delimiter",
"A character that separates tokens."
],
[
"reentrant",
"Safe to call again before a previous call finishes (no hidden shared state)."
],
[
"strcspn",
"Length of the initial run of characters not in a set."
]
],
"mistakes": [
"Using strtok on data with empty fields.",
"Calling strtok on a string literal (it modifies the string).",
"Nesting strtok loops."
],
"recap": [
"strtok: modifies input, merges delimiters, not reentrant.",
"strtok_r for safe tokenising.",
"strcspn scanning keeps empty fields.",
"Real CSV needs quote handling."
],
"qs": [
{
"q": "What's printed?",
"w": "No comma: the whole length.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    printf(\"%zu %zu\\n\", strcspn(\"PB-12,4\", \",\"), strcspn(\"abc\", \",\"));\n    return 0;\n}",
"a": "5 3"
},
{
"q": "How many tokens does strtok give for \"a,,b\" with delimiter \",\"?",
"w": "Runs of delimiters are merged.",
"o": [
"2",
"3",
"1"
],
"a": 0
},
{
"q": "Why can't you call strtok on a string literal?",
"w": "Use a char array copy.",
"o": [
"strtok writes '\\0' into the string, and literals are read-only",
"Literals have no delimiters",
"strtok only works on files"
],
"a": 0
},
{
"q": "What's printed?",
"w": "strtok replaced the first '-' with '\\0'.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"x-y-z\";\n    int n = 0;\n    for (char *t = strtok(s, \"-\"); t; t = strtok(NULL, \"-\")) n++;\n    printf(\"%d %s\\n\", n, s);\n    return 0;\n}",
"a": "3 x"
},
{
"q": "Which strtok variant keeps its state in a variable you provide?",
"w": "Reentrant.",
"a": "strtok_r"
},
{
"q": "What's the term for a function safe to call again before a previous call finishes?",
"w": "No hidden shared state.",
"o": [
"Reentrant",
"Recursive",
"Variadic"
],
"a": 0
}
],
"exOut": "strtok: [milk] [eggs] [bread] [coffee]\nstrtok on CSV loses the empty field: [1007] [Ana] [4.5]\nstrcspn keeps it: [1007] [] [Ana] [4.5]"
},
{
"t": "Reading and writing text files",
"m": 14,
"b": "<p>Files are accessed through a <code>FILE *</code> stream:</p>\n<pre><code>FILE *f = fopen(\"orders.csv\", \"w\");     // \"r\" read, \"w\" write (truncate), \"a\" append\nif (f == NULL) { perror(\"orders.csv\"); return 1; }\nfprintf(f, \"%d,%s,%d\\n\", id, sku, qty);\nfclose(f);\n\nFILE *in = fopen(\"orders.csv\", \"r\");\nchar line[256];\nwhile (fgets(line, sizeof line, in) != NULL) {   // reads one line, keeps the '\\n'\n    line[strcspn(line, \"\\n\")] = '\\0';            // strip the newline\n    ...\n}\nfclose(in);</code></pre>\n<ul><li>Always check <code>fopen</code>'s result; files can be missing or unreadable.</li><li><code>fgets</code> never overflows the buffer; a line longer than the buffer comes back in pieces (no '\\n' at the end of the piece tells you).</li><li><code>fclose</code> flushes buffered output; forgetting it can lose data.</li><li>Other tools: <code>fputs</code>, <code>fputc</code>, <code>fgetc</code> (returns <code>int</code> so it can return <code>EOF</code>), <code>feof</code>/<code>ferror</code> after a loop ends.</li></ul>",
"ex": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    FILE *f = fopen(\"orders.csv\", \"w\");\n    if (f == NULL) {\n        perror(\"orders.csv\");\n        return 1;\n    }\n    fprintf(f, \"id,sku,qty\\n\");\n    fprintf(f, \"%d,%s,%d\\n\", 1007, \"PB-12\", 2);\n    fprintf(f, \"%d,%s,%d\\n\", 1008, \"OAT-1\", 1);\n    fclose(f);\n\n    f = fopen(\"orders.csv\", \"a\");\n    if (!f) return 1;\n    fputs(\"1009,TEA-9,3\\n\", f);\n    fclose(f);\n\n    FILE *in = fopen(\"orders.csv\", \"r\");\n    if (!in) return 1;\n    char line[128];\n    int lineno = 0, total_qty = 0;\n    while (fgets(line, sizeof line, in)) {\n        line[strcspn(line, \"\\n\")] = '\\0';\n        lineno++;\n        if (lineno == 1) continue;\n        int id, qty;\n        char sku[12];\n        if (sscanf(line, \"%d,%11[^,],%d\", &id, sku, &qty) == 3) total_qty += qty;\n        printf(\"%d: %s\\n\", lineno, line);\n    }\n    fclose(in);\n    printf(\"total qty %d\\n\", total_qty);\n    remove(\"orders.csv\");\n    return 0;\n}",
"task": "<p>Write <code>int write_stock(const char *path, const char *skus[], const int qtys[], int n)</code> that writes the starter's stock list as <code>sku,qty</code> lines (with a header), and <code>int low_stock(const char *path, int limit)</code> that reads it back with <code>fgets</code>, skips the header, and prints every SKU whose quantity is below the limit, returning how many it found (or -1 if the file can't be opened). Print <code>OAT-1 2</code>, <code>MLK-2 0</code>, <code>2 low</code>, then show the missing-file case: <code>missing: -1</code> for <code>\"nope.csv\"</code>. Delete the file at the end with <code>remove</code>.</p>",
"st": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    const char *skus[] = {\"PB-12\", \"OAT-1\", \"TEA-9\", \"MLK-2\"};\n    int qtys[] = {20, 2, 8, 0};\n\n    return 0;\n}",
"ck": "assert(/fopen\\s*\\([^)]*\"w\"\\s*\\)/.test(code) && /fopen\\s*\\([^)]*\"r\"\\s*\\)/.test(code), \"Open the file for writing and for reading.\");\nassert(/fgets\\s*\\(/.test(code) && /fclose\\s*\\(/.test(code), \"Read with fgets and close the files.\");\nassert(/==\\s*NULL|!\\s*\\w+\\s*\\)/.test(code), \"Check fopen's result.\");\nassert(/remove\\s*\\(/.test(code), \"Delete the file at the end.\");\nassert(out.trim() === \"OAT-1 2\\nMLK-2 0\\n2 low\\nmissing: -1\", \"Check the four lines.\");",
"h": "low_stock: FILE *f = fopen(path, \"r\"); if (!f) return -1; fgets the header; then while (fgets(...)) { sscanf(line, \"%11[^,],%d\", sku, &q) == 2 && q < limit ... }",
"s": "#include <stdio.h>\n#include <string.h>\n\nint write_stock(const char *path, const char *skus[], const int qtys[], int n) {\n    FILE *f = fopen(path, \"w\");\n    if (f == NULL) return -1;\n    fprintf(f, \"sku,qty\\n\");\n    for (int i = 0; i < n; i++) fprintf(f, \"%s,%d\\n\", skus[i], qtys[i]);\n    fclose(f);\n    return 0;\n}\n\nint low_stock(const char *path, int limit) {\n    FILE *f = fopen(path, \"r\");\n    if (f == NULL) return -1;\n    char line[128];\n    int found = 0;\n    if (fgets(line, sizeof line, f) == NULL) {\n        fclose(f);\n        return 0;\n    }\n    while (fgets(line, sizeof line, f) != NULL) {\n        char sku[12];\n        int q;\n        if (sscanf(line, \"%11[^,],%d\", sku, &q) == 2 && q < limit) {\n            printf(\"%s %d\\n\", sku, q);\n            found++;\n        }\n    }\n    fclose(f);\n    return found;\n}\n\nint main(void) {\n    const char *skus[] = {\"PB-12\", \"OAT-1\", \"TEA-9\", \"MLK-2\"};\n    int qtys[] = {20, 2, 8, 0};\n    if (write_stock(\"stock.csv\", skus, qtys, 4) != 0) return 1;\n    printf(\"%d low\\n\", low_stock(\"stock.csv\", 5));\n    printf(\"missing: %d\\n\", low_stock(\"nope.csv\", 5));\n    remove(\"stock.csv\");\n    return 0;\n}",
"deeper": "<p>Standard I/O is buffered: <code>fprintf</code> collects output in memory and writes it to the file in large chunks, far faster than one system call per write. <code>fflush(f)</code> forces a write; <code>fclose</code> flushes and releases the file.</p>\n<p>Text mode vs binary mode (<code>\"rb\"</code>, <code>\"wb\"</code>) only differs on Windows, where text mode converts \"\\n\" to \"\\r\\n\". On macOS and Linux they behave the same, but writing \"b\" for binary data keeps code portable.</p>",
"terms": [
[
"FILE *",
"A handle to an open stream."
],
[
"fopen / fclose",
"Open and close a file."
],
[
"fgets",
"Reads one line (or a buffer's worth) safely."
],
[
"buffering",
"Collecting output in memory before writing it."
],
[
"EOF",
"The value fgetc returns at end of file (or on error)."
]
],
"mistakes": [
"Not checking fopen for NULL.",
"Forgetting fclose (lost output, leaked handles).",
"Using char for fgetc's result (can't hold EOF reliably)."
],
"recap": [
"fopen with \"r\", \"w\", \"a\"; check NULL.",
"fprintf/fputs to write; fgets to read lines.",
"Strip '\\n' with strcspn.",
"fclose every file you open."
],
"qs": [
{
"q": "What does fopen return if the file can't be opened?",
"w": "Then perror explains why.",
"a": "NULL"
},
{
"q": "What does mode \"w\" do to an existing file?",
"w": "Use \"a\" to append.",
"o": [
"Truncates it to empty",
"Appends to it",
"Fails"
],
"a": 0
},
{
"q": "Does fgets keep the newline character?",
"w": "Strip it with strcspn.",
"o": [
"Yes, if it fits in the buffer",
"No, never"
],
"a": 0
},
{
"q": "Why does fgetc return int rather than char?",
"w": "EOF is outside the char range.",
"o": [
"So it can return EOF distinctly from every byte value",
"For speed",
"chars can't be returned"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The newline is gone.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char line[] = \"PB-12,4\\n\";\n    line[strcspn(line, \"\\n\")] = '\\0';\n    printf(\"[%s]\\n\", line);\n    return 0;\n}",
"a": "[PB-12,4]"
},
{
"q": "What can happen if you forget fclose on an output file?",
"w": "fclose flushes.",
"o": [
"Buffered data may never be written",
"The file is deleted",
"Nothing at all"
],
"a": 0
}
],
"exOut": "2: 1007,PB-12,2\n3: 1008,OAT-1,1\n4: 1009,TEA-9,3\ntotal qty 6"
},
{
"t": "Binary files and seeking",
"m": 12,
"b": "<p>Text files are human-readable; <strong>binary</strong> files store raw bytes: compact and fast, but tied to a layout.</p>\n<pre><code>FILE *f = fopen(\"stock.bin\", \"wb\");\nsize_t written = fwrite(items, sizeof items[0], count, f);   // returns elements written\nfclose(f);\n\nf = fopen(\"stock.bin\", \"rb\");\nsize_t got = fread(buf, sizeof buf[0], max, f);               // returns elements read\nfseek(f, 2 * (long) sizeof(Item), SEEK_SET);                  // jump to record 2\nlong pos = ftell(f);                                          // current byte offset\nrewind(f);</code></pre>\n<ul><li>Fixed-size records make random access easy: record i starts at <code>i * sizeof(Record)</code>.</li><li>Check <code>fread</code>/<code>fwrite</code> return values: fewer than requested means end of file or an error.</li><li>Binary structs aren't portable between machines with different padding, sizes or byte order (endianness). Real file formats define every byte explicitly.</li></ul>",
"ex": "#include <stdio.h>\n\ntypedef struct {\n    char sku[8];\n    int qty;\n    int cents;\n} Item;\n\nint main(void) {\n    Item items[] = {{\"PB-12\", 20, 449}, {\"OAT-1\", 25, 389}, {\"TEA-9\", 8, 349}};\n    FILE *f = fopen(\"stock.bin\", \"wb\");\n    if (!f) return 1;\n    size_t w = fwrite(items, sizeof items[0], 3, f);\n    fclose(f);\n    printf(\"wrote %zu records of %zu bytes\\n\", w, sizeof(Item));\n\n    f = fopen(\"stock.bin\", \"rb\");\n    if (!f) return 1;\n    fseek(f, 0, SEEK_END);\n    long size = ftell(f);\n    printf(\"file is %ld bytes = %ld records\\n\", size, size / (long) sizeof(Item));\n    Item one;\n    fseek(f, 2 * (long) sizeof(Item), SEEK_SET);\n    if (fread(&one, sizeof one, 1, f) == 1) printf(\"record 2: %s %d\\n\", one.sku, one.qty);\n    rewind(f);\n    Item all[10];\n    size_t got = fread(all, sizeof all[0], 10, f);\n    printf(\"read back %zu records, first %s\\n\", got, all[0].sku);\n    fclose(f);\n    remove(\"stock.bin\");\n    return 0;\n}",
"task": "<p>Store the starter's prices (an int array) in <code>prices.bin</code> with one <code>fwrite</code>. Then open it in <code>\"r+b\"</code> mode, seek to element 3, overwrite it with 999 using <code>fwrite</code>, rewind, read the whole file back with one <code>fread</code>, and print <code>5 values: 449 389 349 999 129</code>. Also print the file size from <code>ftell</code> after seeking to the end: <code>20 bytes</code>. Remove the file.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int prices[] = {449, 389, 349, 899, 129};\n\n    return 0;\n}",
"ck": "assert(/fwrite\\s*\\(/.test(code) && /fread\\s*\\(/.test(code), \"Use fwrite and fread.\");\nassert(/\"r\\+b\"|\"rb\\+\"/.test(code), \"Open the file with \\\"r+b\\\" to update it.\");\nassert(/fseek\\s*\\(/.test(code) && /ftell\\s*\\(/.test(code), \"Use fseek and ftell.\");\nassert(out.trim() === \"5 values: 449 389 349 999 129\\n20 bytes\", \"Print 5 values: 449 389 349 999 129 then 20 bytes.\");",
"h": "fseek(f, 3 * (long) sizeof(int), SEEK_SET); int v = 999; fwrite(&v, sizeof v, 1, f); rewind(f);",
"s": "#include <stdio.h>\n\nint main(void) {\n    int prices[] = {449, 389, 349, 899, 129};\n    FILE *f = fopen(\"prices.bin\", \"wb\");\n    if (!f) return 1;\n    fwrite(prices, sizeof prices[0], 5, f);\n    fclose(f);\n\n    f = fopen(\"prices.bin\", \"r+b\");\n    if (!f) return 1;\n    fseek(f, 3 * (long) sizeof(int), SEEK_SET);\n    int v = 999;\n    fwrite(&v, sizeof v, 1, f);\n    rewind(f);\n    int back[10];\n    size_t n = fread(back, sizeof back[0], 10, f);\n    printf(\"%zu values:\", n);\n    for (size_t i = 0; i < n; i++) printf(\" %d\", back[i]);\n    printf(\"\\n\");\n    fseek(f, 0, SEEK_END);\n    printf(\"%ld bytes\\n\", ftell(f));\n    fclose(f);\n    remove(\"prices.bin\");\n    return 0;\n}",
"deeper": "<p>Databases like SQLite are, at the bottom, binary files of fixed-size pages read and written with seeks; the B-tree structure on top makes lookups fast. Fixed-size records are the simplest version of that idea.</p>\n<p>Endianness: x86 and Apple Silicon are little-endian (least significant byte first); network protocols use big-endian. Portable formats convert explicitly (<code>htonl</code>/<code>ntohl</code>) or write bytes one at a time.</p>\n<p>When switching between reading and writing on an update stream (\"r+\"), the C standard requires an fseek, fflush or rewind in between.</p>",
"terms": [
[
"binary file",
"A file of raw bytes rather than text."
],
[
"fwrite / fread",
"Write/read blocks of elements."
],
[
"fseek / ftell",
"Move to / report a byte position in a file."
],
[
"endianness",
"The byte order of multi-byte values."
],
[
"random access",
"Jumping directly to any record."
]
],
"mistakes": [
"Ignoring fread/fwrite return values.",
"Assuming binary files are portable across machines.",
"Switching read/write on an update stream without fseek."
],
"recap": [
"\"wb\", \"rb\", \"r+b\" modes.",
"fwrite/fread count elements.",
"fseek(f, i * size, SEEK_SET) for random access.",
"Define formats explicitly for portability."
],
"qs": [
{
"q": "What does fread return?",
"w": "Compare with the count requested.",
"o": [
"The number of elements read",
"The number of bytes read",
"0 on success"
],
"a": 0
},
{
"q": "Where does record i start in a file of fixed-size records?",
"w": "Random access.",
"o": [
"At byte i * sizeof(record)",
"At byte i",
"At byte i + sizeof(record)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Three 8-byte doubles.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    FILE *f = fopen(\"t.bin\", \"wb\");\n    if (!f) return 1;\n    double d[3] = {1, 2, 3};\n    fwrite(d, sizeof d[0], 3, f);\n    printf(\"%ld\\n\", ftell(f));\n    fclose(f);\n    remove(\"t.bin\");\n    return 0;\n}",
"a": "24"
},
{
"q": "Which byte order do Apple Silicon Macs use?",
"w": "Least significant byte first.",
"o": [
"Little-endian",
"Big-endian"
],
"a": 0
},
{
"q": "Which function moves the position back to the start of a file?",
"w": "Or fseek(f, 0, SEEK_SET).",
"a": [
"rewind",
"fseek"
]
},
{
"q": "Why aren't raw struct dumps portable between machines?",
"w": "Define the format byte by byte.",
"o": [
"Padding, type sizes and byte order can differ",
"Binary files can't be copied",
"fwrite encrypts them"
],
"a": 0
}
],
"exOut": "wrote 3 records of 16 bytes\nfile is 48 bytes = 3 records\nrecord 2: TEA-9 8\nread back 3 records, first PB-12"
},
{
"t": "Standard streams and exit codes",
"m": 10,
"b": "<p>Every C program starts with three open streams: <code>stdin</code> (input), <code>stdout</code> (normal output) and <code>stderr</code> (error messages). <code>printf</code> writes to stdout; <code>fprintf(stderr, ...)</code> writes errors.</p>\n<ul><li>Keeping errors on stderr means a user can redirect output to a file (<code>./report &gt; out.txt</code>) and still see errors, or pipe output into another program (<code>./report | sort</code>).</li><li><code>main</code>'s return value (or <code>exit(code)</code>) is the <strong>exit status</strong>: 0 (<code>EXIT_SUCCESS</code>) for success, non-zero (<code>EXIT_FAILURE</code>) for failure. Shell scripts and build tools check it: <code>./report &amp;&amp; echo ok</code>.</li><li>Reading input: <code>fgets(line, sizeof line, stdin)</code> works on the keyboard or on a redirected file (<code>./report &lt; orders.csv</code>), returning NULL at end of input.</li><li><code>stdout</code> is line-buffered on a terminal but fully buffered when redirected; stderr is unbuffered.</li></ul>\n<p>This course's checker only compares stdout, so error messages on stderr are a good habit that won't break your checks.</p>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint process(const char *line) {\n    long v;\n    char *end;\n    v = strtol(line, &end, 10);\n    if (end == line) {\n        fprintf(stderr, \"warning: not a number: '%s'\\n\", line);\n        return 0;\n    }\n    return (int) v;\n}\n\nint main(void) {\n    const char *simulated_input[] = {\"12\", \"abc\", \"30\", \"8\"};\n    int total = 0;\n    for (int i = 0; i < 4; i++) total += process(simulated_input[i]);\n    printf(\"total %d\\n\", total);\n    if (total > 100) {\n        fprintf(stderr, \"error: total too large\\n\");\n        return EXIT_FAILURE;\n    }\n    printf(\"exiting with status %d\\n\", EXIT_SUCCESS);\n    return EXIT_SUCCESS;\n}",
"task": "<p>Write a program that \"reads\" lines (use the starter's array in place of stdin) of SKUs, prints valid ones (2–4 capital letters, a dash, digits, checked by your own <code>bool valid_sku(const char *)</code>) to stdout, reports each invalid one with <code>fprintf(stderr, ...)</code>, and works out the exit status it <em>would</em> return: <code>EXIT_SUCCESS</code> only if every line was valid, else <code>EXIT_FAILURE</code>. Print <code>2 valid, 1 invalid</code> and <code>status would be 1</code> on stdout. (Return 0 from main here, because the checker treats a non-zero exit as a crash; on your Mac, return the real status and check it with <code>echo $?</code>.)</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <ctype.h>\n#include <stdbool.h>\n\nint main(void) {\n    const char *lines[] = {\"PB-12\", \"pb-12\", \"WTR-024\"};\n\n    return 0;\n}",
"ck": "assert(/fprintf\\s*\\(\\s*stderr/.test(code), \"Report invalid lines on stderr.\");\nassert(/bool\\s+valid_sku\\s*\\(\\s*const\\s+char\\s*\\*/.test(code), \"Write bool valid_sku(const char *s).\");\nassert(/EXIT_FAILURE/.test(code), \"Use EXIT_FAILURE for the status you would return.\");\nassert(out.trim() === \"PB-12\\nWTR-024\\n2 valid, 1 invalid\\nstatus would be 1\", \"stdout should be PB-12, WTR-024, 2 valid, 1 invalid, status would be 1.\");",
"h": "valid_sku: count leading isupper letters (2-4), require '-', then at least one digit and only digits to the end.",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <ctype.h>\n#include <stdbool.h>\n\nbool valid_sku(const char *s) {\n    int letters = 0;\n    while (isupper((unsigned char) s[letters])) letters++;\n    if (letters < 2 || letters > 4 || s[letters] != '-') return false;\n    const char *d = s + letters + 1;\n    if (*d == '\\0') return false;\n    for (; *d; d++) if (!isdigit((unsigned char) *d)) return false;\n    return true;\n}\n\nint main(void) {\n    const char *lines[] = {\"PB-12\", \"pb-12\", \"WTR-024\"};\n    int ok = 0, bad = 0;\n    for (int i = 0; i < 3; i++) {\n        if (valid_sku(lines[i])) {\n            printf(\"%s\\n\", lines[i]);\n            ok++;\n        } else {\n            fprintf(stderr, \"invalid SKU on line %d: %s\\n\", i + 1, lines[i]);\n            bad++;\n        }\n    }\n    printf(\"%d valid, %d invalid\\n\", ok, bad);\n    int status = bad ? EXIT_FAILURE : EXIT_SUCCESS;\n    printf(\"status would be %d\\n\", status);\n    return 0;\n}",
"deeper": "<p>The Unix philosophy: small programs that read stdin, write stdout, report errors on stderr and signal success through the exit status can be combined with pipes into larger tools. <code>grep</code>, <code>sort</code> and <code>wc</code> all work this way, and well-behaved C programs should too.</p>\n<p><code>exit()</code> runs functions registered with <code>atexit</code> and flushes all streams; <code>_exit()</code> (POSIX) exits immediately. Returning from main is equivalent to calling exit with that value.</p>\n<p>Exit statuses are 0–255 on Unix-like systems; by convention 1 is a general error, 2 is misuse of the command line.</p>",
"terms": [
[
"stdin / stdout / stderr",
"The standard input, output and error streams."
],
[
"exit status",
"The integer a program returns to the operating system."
],
[
"redirection",
"Sending a stream to or from a file (> and <)."
],
[
"pipe",
"Connecting one program's stdout to another's stdin (|)."
]
],
"mistakes": [
"Printing errors to stdout (they pollute redirected output).",
"Returning 0 even when the program failed.",
"Not handling end of input from stdin."
],
"recap": [
"Normal output on stdout, errors on stderr.",
"EXIT_SUCCESS / EXIT_FAILURE.",
"fgets(..., stdin) reads input or redirected files.",
"Programs compose with pipes."
],
"qs": [
{
"q": "Which stream should error messages go to?",
"w": "Keeps stdout clean.",
"a": "stderr"
},
{
"q": "What exit status means success?",
"w": "EXIT_SUCCESS.",
"o": [
"0",
"1",
"-1"
],
"a": 0
},
{
"q": "What does ./report > out.txt do?",
"w": "stderr still appears on screen.",
"o": [
"Sends the program's stdout to out.txt",
"Sends stderr to out.txt",
"Reads input from out.txt"
],
"a": 0
},
{
"q": "What does ./a | ./b do?",
"w": "A pipe.",
"o": [
"Feeds a's stdout into b's stdin",
"Runs them one after another unconnected",
"Runs b only if a succeeds"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Only stdout is shown here.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    fprintf(stderr, \"hidden from stdout\\n\");\n    printf(\"visible\\n\");\n    return 0;\n}",
"a": "visible"
},
{
"q": "What does fgets return at the end of input?",
"w": "End of file or error.",
"a": "NULL"
}
],
"exOut": "total 50\nexiting with status 0"
},
{
"t": "Error handling and cleanup",
"m": 14,
"b": "<p>C has no exceptions. Functions report failure through return values, and callers must check every one. Patterns that keep this manageable:</p>\n<ul><li><strong>Return codes</strong>: 0 for success, negative or an enum for specific errors; data through output pointers.</li><li><strong>errno</strong> with <code>perror(prefix)</code> or <code>strerror(errno)</code> to explain system failures (\"No such file or directory\").</li><li><strong>Single exit with cleanup</strong>: when a function acquires several resources (memory, files), failures partway through must release what was already acquired. The idiomatic C solution is <code>goto</code> to cleanup labels at the end, in reverse order of acquisition.</li><li><code>assert(condition)</code> (assert.h) checks programmer assumptions during development; it aborts with the file and line. It's for bugs, not for invalid user input, and is removed when compiled with <code>-DNDEBUG</code>.</li></ul>\n<pre><code>int load(const char *path) {\n    int rc = -1;\n    FILE *f = fopen(path, \"r\");\n    if (!f) goto out;\n    char *buf = malloc(4096);\n    if (!buf) goto close_file;\n    ... if (problem) goto free_buf; ...\n    rc = 0;\nfree_buf:   free(buf);\nclose_file: fclose(f);\nout:        return rc;\n}</code></pre>",
"ex": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <errno.h>\n#include <assert.h>\n\ntypedef enum { OK = 0, ERR_OPEN = -1, ERR_MEMORY = -2, ERR_FORMAT = -3 } Status;\n\nconst char *status_text(Status s) {\n    switch (s) {\n        case OK: return \"ok\";\n        case ERR_OPEN: return \"could not open file\";\n        case ERR_MEMORY: return \"out of memory\";\n        case ERR_FORMAT: return \"bad format\";\n    }\n    return \"unknown\";\n}\n\nStatus sum_file(const char *path, long *total) {\n    Status rc = ERR_OPEN;\n    FILE *f = fopen(path, \"r\");\n    if (!f) goto out;\n    char *line = malloc(128);\n    rc = ERR_MEMORY;\n    if (!line) goto close_file;\n    *total = 0;\n    rc = ERR_FORMAT;\n    while (fgets(line, 128, f)) {\n        char *end;\n        long v = strtol(line, &end, 10);\n        if (end == line) goto free_line;\n        *total += v;\n    }\n    rc = OK;\nfree_line:\n    free(line);\nclose_file:\n    fclose(f);\nout:\n    return rc;\n}\n\nint main(void) {\n    FILE *f = fopen(\"nums.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"10\\n20\\n30\\n\", f);\n    fclose(f);\n    long total = 0;\n    Status s = sum_file(\"nums.txt\", &total);\n    printf(\"nums.txt: %s, total %ld\\n\", status_text(s), total);\n    s = sum_file(\"missing.txt\", &total);\n    printf(\"missing.txt: %s (%s)\\n\", status_text(s), strerror(errno));\n    assert(total == 60);\n    remove(\"nums.txt\");\n    return 0;\n}",
"task": "<p>Write <code>int copy_upper(const char *src, const char *dst)</code> that opens src for reading and dst for writing, copies every character uppercased, and returns 0 on success, -1 if src can't be opened, -2 if dst can't be opened. Use the goto-cleanup pattern so that if dst fails, src is still closed. In main: create <code>in.txt</code> containing <code>out for delivery\\n</code>, call <code>copy_upper(\"in.txt\", \"out.txt\")</code>, print the result code and the contents of out.txt, then call it with a missing source and print that code. Expected: <code>0</code>, <code>OUT FOR DELIVERY</code>, <code>-1</code>. Remove both files.</p>",
"st": "#include <stdio.h>\n#include <ctype.h>\n#include <string.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/int\\s+copy_upper\\s*\\(\\s*const\\s+char\\s*\\*\\s*src\\s*,\\s*const\\s+char\\s*\\*\\s*dst\\s*\\)/.test(code), \"Write int copy_upper(const char *src, const char *dst).\");\nassert(/goto\\s+\\w+/.test(code), \"Use the goto-cleanup pattern.\");\nassert(/fgetc\\s*\\(|getc\\s*\\(/.test(code), \"Copy with fgetc.\");\nassert((code.match(/remove\\s*\\(/g) || []).length >= 2, \"Remove both files.\");\nassert(out.trim() === \"0\\nOUT FOR DELIVERY\\n-1\", \"Print 0, OUT FOR DELIVERY, -1.\");",
"h": "int c; while ((c = fgetc(in)) != EOF) fputc(toupper(c), out);",
"s": "#include <stdio.h>\n#include <ctype.h>\n#include <string.h>\n\nint copy_upper(const char *src, const char *dst) {\n    int rc = -1;\n    FILE *in = fopen(src, \"r\");\n    if (in == NULL) goto out;\n    rc = -2;\n    FILE *outf = fopen(dst, \"w\");\n    if (outf == NULL) goto close_in;\n    int c;\n    while ((c = fgetc(in)) != EOF) fputc(toupper(c), outf);\n    rc = 0;\n    fclose(outf);\nclose_in:\n    fclose(in);\nout:\n    return rc;\n}\n\nint main(void) {\n    FILE *f = fopen(\"in.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"out for delivery\\n\", f);\n    fclose(f);\n    printf(\"%d\\n\", copy_upper(\"in.txt\", \"out.txt\"));\n    FILE *r = fopen(\"out.txt\", \"r\");\n    if (r) {\n        char line[64];\n        if (fgets(line, sizeof line, r)) {\n            line[strcspn(line, \"\\n\")] = '\\0';\n            printf(\"%s\\n\", line);\n        }\n        fclose(r);\n    }\n    printf(\"%d\\n\", copy_upper(\"missing.txt\", \"x.txt\"));\n    remove(\"in.txt\");\n    remove(\"out.txt\");\n    return 0;\n}",
"deeper": "<p>\"goto considered harmful\" (Dijkstra, 1968) argued against unstructured jumps, and that's still right for control flow in general. Forward jumps to cleanup code are the accepted exception; the Linux kernel uses them tens of thousands of times.</p>\n<p>The <code>while ((c = fgetc(in)) != EOF)</code> idiom stores the character and tests it in one expression; the parentheses matter because <code>!=</code> binds tighter than <code>=</code>.</p>\n<p>GCC and Clang offer <code>__attribute__((cleanup(fn)))</code> to run a function automatically when a variable goes out of scope, and C2y proposals add <code>defer</code>; C++ and Rust solve the same problem with destructors (RAII).</p>",
"terms": [
[
"return code",
"A value signalling success or a specific failure."
],
[
"perror / strerror",
"Print / get a description of errno."
],
[
"cleanup label",
"A goto target releasing resources in reverse order."
],
[
"assert",
"A debugging check that aborts if a condition is false."
],
[
"RAII",
"Resource cleanup tied to object lifetime (C++, Rust), absent in C."
]
],
"mistakes": [
"Ignoring return values.",
"Leaking resources on early returns.",
"Using assert to validate user input."
],
"recap": [
"Check every return value.",
"Return codes + errno for details.",
"goto cleanup in reverse order.",
"assert for programmer errors only."
],
"qs": [
{
"q": "What does perror(\"orders.csv\") print when fopen failed because the file is missing?",
"w": "It appends strerror(errno).",
"o": [
"orders.csv: No such file or directory",
"Nothing",
"The file's contents"
],
"a": 0
},
{
"q": "In the goto-cleanup pattern, in what order are resources released?",
"w": "Last acquired, first released.",
"o": [
"Reverse order of acquisition",
"Alphabetical order",
"The order they were acquired"
],
"a": 0
},
{
"q": "What happens to assert checks when compiled with -DNDEBUG?",
"w": "Don't put needed side effects in asserts.",
"o": [
"They're removed",
"They become warnings",
"They run twice"
],
"a": 0
},
{
"q": "What's printed?",
"w": "ENOENT: no such entry.",
"p": 1,
"c": "#include <stdio.h>\n#include <string.h>\n#include <errno.h>\nint main(void) {\n    FILE *f = fopen(\"definitely-missing.txt\", \"r\");\n    if (!f) printf(\"%d %s\\n\", errno == ENOENT, strerror(ENOENT));\n    return 0;\n}",
"a": "1 No such file or directory"
},
{
"q": "Should assert be used to check a quantity a user typed?",
"w": "assert is for bugs.",
"o": [
"No, validate input with normal error handling",
"Yes"
],
"a": 0
},
{
"q": "Which C feature do people use for structured cleanup in the absence of exceptions?",
"w": "Forward jumps to cleanup labels.",
"a": "goto"
}
],
"exOut": "nums.txt: ok, total 60\nmissing.txt: could not open file (No such file or directory)"
},
{
"t": "Level project: a CSV sales report",
"m": 40,
"project": true,
"b": "<p>Turn a point-of-sale export into a report, the way a real back-office tool would. Requirements:</p>\n<ul><li>Main first writes <code>sales.csv</code> (the data in the starter), then calls <code>int run_report(const char *path)</code> and finally removes the file.</li><li><code>run_report</code> opens the file (returning -1 if it can't), reads it with <code>fgets</code>, skips the header, and splits each line into fields with <code>strcspn</code> (keeping empty fields). Fields: receipt, category, item, qty, unit price.</li><li>Validate with <code>strtol</code>/<code>strtod</code>: a line with the wrong number of fields, an empty item or a bad number is reported as <code>line N: skipped (REASON)</code> on stdout (reasons: <code>fields</code>, <code>item</code>, <code>qty</code>, <code>price</code>), and counted.</li><li>Accumulate revenue per category in a small array of structs (look up or add), and track the best-selling item by units.</li><li>Print categories in the order first seen with <code>%-8s $%8.2f</code>, then <code>Best seller: ITEM (N units)</code>, <code>Total: $X.XX from N lines, N skipped</code>.</li><li>Use the goto-cleanup pattern for the file.</li></ul>\n<p>The demo must print:</p>\n<pre><code>line 4: skipped (qty)\nline 6: skipped (fields)\nline 8: skipped (item)\nproduce  $   10.32\ndairy    $   15.56\nbakery   $   17.97\nBest seller: apples (8 units)\nTotal: $43.85 from 6 lines, 3 skipped</code></pre>",
"ex": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct { char name[16]; double total; } Cat;\n\nint find_or_add(Cat *cats, int *n, const char *name) {\n    for (int i = 0; i < *n; i++) if (strcmp(cats[i].name, name) == 0) return i;\n    snprintf(cats[*n].name, sizeof cats[*n].name, \"%s\", name);\n    cats[*n].total = 0;\n    return (*n)++;\n}\n\nint main(void) {\n    Cat cats[8];\n    int n = 0;\n    cats[find_or_add(cats, &n, \"dairy\")].total += 3.89;\n    cats[find_or_add(cats, &n, \"bakery\")].total += 5.99;\n    cats[find_or_add(cats, &n, \"dairy\")].total += 1.29;\n    for (int i = 0; i < n; i++) printf(\"%s %.2f\\n\", cats[i].name, cats[i].total);\n    return 0;\n}",
"task": "<p>Build the report so the demo prints the expected output.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <errno.h>\n\nstatic const char *DATA =\n    \"receipt,category,item,qty,unit_price\\n\"\n    \"1,produce,apples,3,1.29\\n\"\n    \"1,dairy,milk,1,3.89\\n\"\n    \"2,produce,kale,two,2.49\\n\"\n    \"2,bakery,bagels,2,5.99\\n\"\n    \"3,dairy,yogurt\\n\"\n    \"3,produce,apples,5,1.29\\n\"\n    \"4,bakery,,1,4.49\\n\"\n    \"4,dairy,milk,3,3.89\\n\"\n    \"5,bakery,bread,1,5.99\\n\";\n\nint main(void) {\n    FILE *f = fopen(\"sales.csv\", \"w\");\n    if (!f) return 1;\n    fputs(DATA, f);\n    fclose(f);\n    if (run_report(\"sales.csv\") != 0) printf(\"report failed\\n\");\n    remove(\"sales.csv\");\n    return 0;\n}",
"ck": "assert(/int\\s+run_report\\s*\\(\\s*const\\s+char\\s*\\*\\s*path\\s*\\)/.test(code), \"Write int run_report(const char *path).\");\nassert(/fgets\\s*\\(/.test(code) && /strcspn\\s*\\(/.test(code), \"Read with fgets and split with strcspn.\");\nassert(/strtol\\s*\\(/.test(code) && /strtod\\s*\\(/.test(code), \"Validate numbers with strtol and strtod.\");\nassert(/goto\\s+\\w+/.test(code), \"Use the goto-cleanup pattern.\");\nassert(out.trim() === \"line 4: skipped (qty)\\nline 6: skipped (fields)\\nline 8: skipped (item)\\nproduce  $   10.32\\ndairy    $   15.56\\nbakery   $   17.97\\nBest seller: apples (8 units)\\nTotal: $43.85 from 6 lines, 3 skipped\", \"Check the report line by line.\");",
"h": "Split into char fields[8][32]; if count != 5 → \"fields\"; fields[2][0] == '\\0' → \"item\"; then strtol for qty (whole string, ≥ 1) and strtod for price (whole string, ≥ 0).",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <errno.h>\n\nstatic const char *DATA =\n    \"receipt,category,item,qty,unit_price\\n\"\n    \"1,produce,apples,3,1.29\\n\"\n    \"1,dairy,milk,1,3.89\\n\"\n    \"2,produce,kale,two,2.49\\n\"\n    \"2,bakery,bagels,2,5.99\\n\"\n    \"3,dairy,yogurt\\n\"\n    \"3,produce,apples,5,1.29\\n\"\n    \"4,bakery,,1,4.49\\n\"\n    \"4,dairy,milk,3,3.89\\n\"\n    \"5,bakery,bread,1,5.99\\n\";\n\ntypedef struct { char name[16]; double total; } Cat;\ntypedef struct { char name[24]; int units; } ItemCount;\n\nstatic int split(const char *line, char fields[][32], int max) {\n    int n = 0;\n    const char *p = line;\n    while (n < max) {\n        size_t len = strcspn(p, \",\");\n        snprintf(fields[n++], 32, \"%.*s\", (int) len, p);\n        if (p[len] == '\\0') break;\n        p += len + 1;\n    }\n    return n;\n}\n\nstatic int parse_qty(const char *s, long *out) {\n    char *end;\n    errno = 0;\n    long v = strtol(s, &end, 10);\n    if (end == s || *end != '\\0' || errno == ERANGE || v < 1) return 0;\n    *out = v;\n    return 1;\n}\n\nstatic int parse_price(const char *s, double *out) {\n    char *end;\n    errno = 0;\n    double v = strtod(s, &end);\n    if (end == s || *end != '\\0' || errno == ERANGE || v < 0) return 0;\n    *out = v;\n    return 1;\n}\n\nint run_report(const char *path) {\n    int rc = -1;\n    FILE *f = fopen(path, \"r\");\n    if (f == NULL) goto out;\n\n    Cat cats[16];\n    int ncats = 0;\n    ItemCount items[32];\n    int nitems = 0;\n    char line[256];\n    int lineno = 0, used = 0, skipped = 0;\n    double grand = 0;\n\n    while (fgets(line, sizeof line, f) != NULL) {\n        line[strcspn(line, \"\\r\\n\")] = '\\0';\n        lineno++;\n        if (lineno == 1) continue;\n        char fields[8][32];\n        int n = split(line, fields, 8);\n        long qty;\n        double price;\n        const char *reason = NULL;\n        if (n != 5) reason = \"fields\";\n        else if (fields[2][0] == '\\0') reason = \"item\";\n        else if (!parse_qty(fields[3], &qty)) reason = \"qty\";\n        else if (!parse_price(fields[4], &price)) reason = \"price\";\n        if (reason) {\n            printf(\"line %d: skipped (%s)\\n\", lineno, reason);\n            skipped++;\n            continue;\n        }\n        double amount = qty * price;\n        int c = 0;\n        while (c < ncats && strcmp(cats[c].name, fields[1]) != 0) c++;\n        if (c == ncats) {\n            snprintf(cats[c].name, sizeof cats[c].name, \"%s\", fields[1]);\n            cats[c].total = 0;\n            ncats++;\n        }\n        cats[c].total += amount;\n        int k = 0;\n        while (k < nitems && strcmp(items[k].name, fields[2]) != 0) k++;\n        if (k == nitems) {\n            snprintf(items[k].name, sizeof items[k].name, \"%s\", fields[2]);\n            items[k].units = 0;\n            nitems++;\n        }\n        items[k].units += (int) qty;\n        grand += amount;\n        used++;\n    }\n\n    for (int c = 0; c < ncats; c++) printf(\"%-8s $%8.2f\\n\", cats[c].name, cats[c].total);\n    int best = 0;\n    for (int k = 1; k < nitems; k++) if (items[k].units > items[best].units) best = k;\n    if (nitems > 0) printf(\"Best seller: %s (%d units)\\n\", items[best].name, items[best].units);\n    printf(\"Total: $%.2f from %d lines, %d skipped\\n\", grand, used, skipped);\n    rc = 0;\n    fclose(f);\nout:\n    return rc;\n}\n\nint main(void) {\n    FILE *f = fopen(\"sales.csv\", \"w\");\n    if (!f) return 1;\n    fputs(DATA, f);\n    fclose(f);\n    if (run_report(\"sales.csv\") != 0) printf(\"report failed\\n\");\n    remove(\"sales.csv\");\n    return 0;\n}",
"deeper": "<p>Using doubles for money here keeps the code short, but sums of prices like 1.29 aren't exact in binary floating point; the report rounds for display, which hides the error at this scale. Real point-of-sale software stores integer cents (or decimal types) end to end.</p>\n<p>Stripping <code>\"\\r\\n\"</code> rather than just <code>\"\\n\"</code> handles files exported on Windows, which end lines with carriage return plus newline: a classic source of \"why doesn't my comparison match?\" bugs.</p>\n<p>Reporting <em>why</em> each line was skipped, with its line number, is what makes a data import tool usable: someone has to fix the source data.</p>",
"terms": [
[
"data validation",
"Rejecting records that don't meet the format's rules."
],
[
"aggregation",
"Combining records into totals per group."
],
[
"CRLF",
"Carriage return + line feed, Windows line endings."
]
],
"mistakes": [
"Silently dropping bad lines.",
"Forgetting Windows line endings.",
"Fixed-size arrays without bounds checks (add them for real data)."
],
"recap": [
"fgets + strcspn split, keeping empty fields.",
"strtol/strtod validation with reasons.",
"Group totals in a small struct array.",
"goto cleanup for the file."
],
"mac": "<p>On your Mac, change <code>main</code> to take the CSV path from <code>argv[1]</code>, export a real spreadsheet as CSV and run <code>./report sales.csv</code>. Send the skipped-line messages to stderr and return a non-zero exit status when lines were skipped.</p>",
"qs": [
{
"q": "What's 3 × 1.29 + 5 × 1.29?",
"w": "Apples: 8 units.",
"a": "10.32"
},
{
"q": "Why strip \"\\r\\n\" rather than just \"\\n\"?",
"w": "CRLF line endings.",
"o": [
"Windows files end lines with \\r\\n",
"fgets adds \\r",
"It's faster"
],
"a": 0
},
{
"q": "Which reason applies to \"4,bakery,,1,4.49\"?",
"w": "The item field is empty.",
"o": [
"item",
"fields",
"qty"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Left-aligned name, right-aligned amount.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"[%-8s $%8.2f]\\n\", \"dairy\", 15.56);\n    return 0;\n}",
"a": "[dairy    $   15.56]"
},
{
"q": "How many fields does \"3,dairy,yogurt\" have?",
"w": "Needs 5.",
"a": "3"
},
{
"q": "Why use integer cents instead of doubles in real POS software?",
"w": "Exactness for money.",
"o": [
"Binary floating point can't represent most decimal prices exactly",
"Doubles are slower to print",
"Integers use less memory than doubles always"
],
"a": 0
}
],
"exOut": "dairy 5.18\nbakery 5.99"
}
],
"predict": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    char *end;\n    double d = strtod(\"3.5kg\", &end);\n    printf(\"%.1f [%s]\\n\", d, end);\n    return 0;\n}",
"o": [
"3.5 [kg]",
"0.0 [3.5kg]"
],
"a": "3.5 [kg]",
"why": "Stops at the first non-number character."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int a, b;\n    int n = sscanf(\"12 34 56\", \"%d %d\", &a, &b);\n    printf(\"%d %d\\n\", n, a + b);\n    return 0;\n}",
"o": [
"2 46",
"3 46"
],
"a": "2 46",
"why": "Only two conversions requested."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"a,b,c\";\n    char *t = strtok(s, \",\");\n    t = strtok(NULL, \",\");\n    printf(\"%s\\n\", t);\n    return 0;\n}",
"o": [
"b",
"a",
"a,b,c"
],
"a": "b",
"why": "The second call continues."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    FILE *f = fopen(\"x.txt\", \"w\");\n    if (!f) return 1;\n    fprintf(f, \"hello\\n\");\n    fclose(f);\n    f = fopen(\"x.txt\", \"a\");\n    fprintf(f, \"world\\n\");\n    fclose(f);\n    f = fopen(\"x.txt\", \"r\");\n    char a[16], b[16];\n    if (fgets(a, sizeof a, f) && fgets(b, sizeof b, f)) printf(\"%c%c\\n\", a[0], b[0]);\n    fclose(f);\n    remove(\"x.txt\");\n    return 0;\n}",
"o": [
"hw",
"ww"
],
"a": "hw",
"why": "\"a\" appends."
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    printf(\"%d %d\\n\", atoi(\"42abc\"), atoi(\"abc42\"));\n    return 0;\n}",
"o": [
"42 0",
"42 42"
],
"a": "42 0",
"why": "atoi stops at the first non-digit."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    char buf[4];\n    FILE *f = fopen(\"y.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"abcdefg\\n\", f);\n    fclose(f);\n    f = fopen(\"y.txt\", \"r\");\n    int pieces = 0;\n    while (fgets(buf, sizeof buf, f)) pieces++;\n    fclose(f);\n    remove(\"y.txt\");\n    printf(\"%d\\n\", pieces);\n    return 0;\n}",
"o": [
"3",
"1",
"8"
],
"a": "3",
"why": "3 characters per piece: \"abc\", \"def\", \"g\\n\"."
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    printf(\"%zu\\n\", strcspn(\"hello world\", \" o\"));\n    return 0;\n}",
"o": [
"4",
"5",
"6"
],
"a": "4",
"why": "The first ' ' or 'o' is the 'o' at index 4."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int x;\n    printf(\"%d\\n\", sscanf(\"\", \"%d\", &x));\n    return 0;\n}",
"o": [
"-1",
"0"
],
"a": "-1",
"why": "EOF (-1) when input ends before the first conversion."
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    printf(\"%ld\\n\", strtol(\"1010\", NULL, 2) + strtol(\"10\", NULL, 16));\n    return 0;\n}",
"o": [
"26",
"1020"
],
"a": "26",
"why": "10 + 16."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int h, m;\n    if (sscanf(\"7:5\", \"%d:%d\", &h, &m) == 2) printf(\"%02d:%02d\\n\", h, m);\n    return 0;\n}",
"o": [
"07:05",
"7:5"
],
"a": "07:05",
"why": "Zero-padded on output."
}
],
"bugs": [
{
"c": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    const char *in[] = {\"5\", \"x\", \"7\"};\n    int total = 0;\n    for (int i = 0; i < 3; i++) total += atoi(in[i]);\n    printf(\"total %d, invalid %d\\n\", total, 0);\n    return 0;\n}",
"o": "total 12, invalid 1",
"tip": "atoi can't report \"x\" as invalid. Use strtol and count failures.",
"fix": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    const char *in[] = {\"5\", \"x\", \"7\"};\n    int total = 0, invalid = 0;\n    for (int i = 0; i < 3; i++) {\n        char *end;\n        long v = strtol(in[i], &end, 10);\n        if (end == in[i] || *end != '\\0') invalid++;\n        else total += (int) v;\n    }\n    printf(\"total %d, invalid %d\\n\", total, invalid);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    double miles;\n    if (sscanf(\"3.25\", \"%f\", &miles) == 1) printf(\"%.2f\\n\", miles);\n    return 0;\n}",
"o": "3.25",
"tip": "%f stores a float into a double's memory. Use %lf for doubles in sscanf.",
"fix": "#include <stdio.h>\nint main(void) {\n    double miles;\n    if (sscanf(\"3.25\", \"%lf\", &miles) == 1) printf(\"%.2f\\n\", miles);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char row[] = \"1011,Cy,,north\";\n    int n = 0;\n    for (char *t = strtok(row, \",\"); t; t = strtok(NULL, \",\")) n++;\n    printf(\"%d fields\\n\", n);\n    return 0;\n}",
"o": "4 fields",
"tip": "strtok merges the empty field. Count with strcspn instead.",
"fix": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    const char *p = \"1011,Cy,,north\";\n    int n = 0;\n    for (;;) {\n        size_t len = strcspn(p, \",\");\n        n++;\n        if (p[len] == '\\0') break;\n        p += len + 1;\n    }\n    printf(\"%d fields\\n\", n);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    FILE *f = fopen(\"names.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"Ana\\nBen\\n\", f);\n    fclose(f);\n    f = fopen(\"names.txt\", \"r\");\n    char line[32];\n    while (fgets(line, sizeof line, f)) {\n        if (strcmp(line, \"Ben\") == 0) printf(\"found Ben\\n\");\n    }\n    fclose(f);\n    remove(\"names.txt\");\n    return 0;\n}",
"o": "found Ben",
"tip": "fgets keeps the '\\n', so \"Ben\\n\" never equals \"Ben\". Strip the newline first.",
"fix": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    FILE *f = fopen(\"names.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"Ana\\nBen\\n\", f);\n    fclose(f);\n    f = fopen(\"names.txt\", \"r\");\n    char line[32];\n    while (fgets(line, sizeof line, f)) {\n        line[strcspn(line, \"\\n\")] = '\\0';\n        if (strcmp(line, \"Ben\") == 0) printf(\"found Ben\\n\");\n    }\n    fclose(f);\n    remove(\"names.txt\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    FILE *f = fopen(\"log.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"first\\n\", f);\n    fclose(f);\n    f = fopen(\"log.txt\", \"w\");\n    fputs(\"second\\n\", f);\n    fclose(f);\n    f = fopen(\"log.txt\", \"r\");\n    char a[16];\n    int lines = 0;\n    while (fgets(a, sizeof a, f)) lines++;\n    fclose(f);\n    remove(\"log.txt\");\n    printf(\"%d lines\\n\", lines);\n    return 0;\n}",
"o": "2 lines",
"tip": "Reopening with \"w\" truncates the file. Use \"a\" to append.",
"fix": "#include <stdio.h>\nint main(void) {\n    FILE *f = fopen(\"log.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"first\\n\", f);\n    fclose(f);\n    f = fopen(\"log.txt\", \"a\");\n    fputs(\"second\\n\", f);\n    fclose(f);\n    f = fopen(\"log.txt\", \"r\");\n    char a[16];\n    int lines = 0;\n    while (fgets(a, sizeof a, f)) lines++;\n    fclose(f);\n    remove(\"log.txt\");\n    printf(\"%d lines\\n\", lines);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\nint main(void) {\n    const char *inputs[] = {\"12\", \"\"};\n    for (int i = 0; i < 2; i++) {\n        char *end;\n        errno = 0;\n        long v = strtol(inputs[i], &end, 10);\n        if (*end != '\\0' || errno == ERANGE) printf(\"bad\\n\");\n        else printf(\"qty %ld\\n\", v);\n    }\n    return 0;\n}",
"o": "qty 12\nbad",
"tip": "An empty string parses as 0 with *end == '\\0'. Also check end == inputs[i] (no digits).",
"fix": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\nint main(void) {\n    const char *inputs[] = {\"12\", \"\"};\n    for (int i = 0; i < 2; i++) {\n        char *end;\n        errno = 0;\n        long v = strtol(inputs[i], &end, 10);\n        if (end == inputs[i] || *end != '\\0' || errno == ERANGE) printf(\"bad\\n\");\n        else printf(\"qty %ld\\n\", v);\n    }\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <ctype.h>\nint main(void) {\n    FILE *f = fopen(\"t.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"ab\", f);\n    fclose(f);\n    f = fopen(\"t.txt\", \"r\");\n    char c;\n    int count = 0;\n    while ((c = fgetc(f)) != EOF && isalpha((unsigned char) c)) count++;\n    fclose(f);\n    remove(\"t.txt\");\n    printf(\"%d letters\\n\", count + 1);\n    return 0;\n}",
"o": "2 letters",
"tip": "The + 1 miscounts. (Also: c should be an int, not a char, so EOF is detected reliably.)",
"fix": "#include <stdio.h>\n#include <ctype.h>\nint main(void) {\n    FILE *f = fopen(\"t.txt\", \"w\");\n    if (!f) return 1;\n    fputs(\"ab\", f);\n    fclose(f);\n    f = fopen(\"t.txt\", \"r\");\n    int c;\n    int count = 0;\n    while ((c = fgetc(f)) != EOF && isalpha(c)) count++;\n    fclose(f);\n    remove(\"t.txt\");\n    printf(\"%d letters\\n\", count);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    FILE *f = fopen(\"missing-dir/out.txt\", \"w\");\n    fprintf(f, \"report\\n\");\n    fclose(f);\n    printf(\"saved\\n\");\n    return 0;\n}",
"o": "could not open file",
"tip": "fopen failed and returned NULL; using it crashes. Check the result and report the error.",
"fix": "#include <stdio.h>\nint main(void) {\n    FILE *f = fopen(\"missing-dir/out.txt\", \"w\");\n    if (f == NULL) {\n        printf(\"could not open file\\n\");\n        return 0;\n    }\n    fprintf(f, \"report\\n\");\n    fclose(f);\n    printf(\"saved\\n\");\n    return 0;\n}"
}
]
});
