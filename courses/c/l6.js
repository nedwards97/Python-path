/* generated from course-src/c/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Bits, the preprocessor and tooling",
"blurb": "Close to the machine: bitwise operators and bit flags, how integers are represented (two's complement, endianness, integer promotion), undefined behaviour and how to avoid it, the preprocessor in depth with conditional compilation, building multi-file projects with make, and debugging with assertions, debuggers and sanitizers, ending with a compact bit-packed shift scheduler.",
"lessons": [
{
"t": "Bitwise operators",
"m": 14,
"b": "<p>Bitwise operators work on the individual bits of integers:</p>\n<table><tr><th>Operator</th><th>Meaning</th><th>Example (8-bit)</th></tr>\n<tr><td><code>&amp;</code></td><td>AND: 1 where both are 1</td><td><code>1100 &amp; 1010 = 1000</code></td></tr>\n<tr><td><code>|</code></td><td>OR: 1 where either is 1</td><td><code>1100 | 1010 = 1110</code></td></tr>\n<tr><td><code>^</code></td><td>XOR: 1 where they differ</td><td><code>1100 ^ 1010 = 0110</code></td></tr>\n<tr><td><code>~</code></td><td>NOT: flip every bit</td><td><code>~00001111 = 11110000</code></td></tr>\n<tr><td><code>&lt;&lt;</code>, <code>&gt;&gt;</code></td><td>shift left/right</td><td><code>1 &lt;&lt; 3 = 1000</code> (8)</td></tr></table>\n<p>The core idioms, with <code>mask = 1u &lt;&lt; n</code>:</p>\n<ul><li>Set bit n: <code>x |= mask</code>. Clear: <code>x &amp;= ~mask</code>. Toggle: <code>x ^= mask</code>. Test: <code>(x &amp; mask) != 0</code>.</li><li>Shifting left by n multiplies by 2<sup>n</sup>; right shift of an unsigned value divides by 2<sup>n</sup>.</li><li>Use <strong>unsigned</strong> types for bit work: shifting into or out of the sign bit of a signed type, or shifting by the type's width or more, is undefined.</li><li>Don't confuse <code>&amp;</code> with <code>&amp;&amp;</code>: <code>2 &amp; 1</code> is 0 but <code>2 &amp;&amp; 1</code> is 1.</li></ul>",
"ex": "#include <stdio.h>\n#include <stdint.h>\n\nvoid print_bits(uint8_t x) {\n    for (int i = 7; i >= 0; i--) putchar((x >> i) & 1u ? '1' : '0');\n}\n\nint main(void) {\n    uint8_t a = 0xC, b = 0xA;      /* 1100, 1010 */\n    printf(\"a & b = \"); print_bits(a & b); printf(\"\\n\");\n    printf(\"a | b = \"); print_bits(a | b); printf(\"\\n\");\n    printf(\"a ^ b = \"); print_bits(a ^ b); printf(\"\\n\");\n    printf(\"~a    = \"); print_bits((uint8_t) ~a); printf(\"\\n\");\n    uint8_t flags = 0;\n    flags |= 1u << 3;               /* set bit 3 */\n    flags |= 1u << 0;               /* set bit 0 */\n    flags ^= 1u << 5;               /* toggle bit 5 */\n    flags &= (uint8_t) ~(1u << 0);  /* clear bit 0 */\n    printf(\"flags = \"); print_bits(flags); printf(\" bit 3 set? %d\\n\", (flags >> 3) & 1);\n    printf(\"13 << 2 = %u, 200 >> 3 = %u\\n\", 13u << 2, 200u >> 3);\n    printf(\"2 & 1 = %d but 2 && 1 = %d\\n\", 2 & 1, 2 && 1);\n    return 0;\n}",
"task": "<p>Write <code>int popcount(uint32_t x)</code> (number of 1 bits, using the trick <code>x &amp;= x - 1</code> which clears the lowest set bit), <code>bool is_power_of_two(uint32_t x)</code> (exactly one bit set) and <code>uint32_t reverse_bits8(uint32_t x)</code> (reverse the low 8 bits). Print <code>popcount(255)=8 popcount(1000)=6</code>, <code>powers: 1 1 0 1</code> for 1, 64, 96, 1024, and <code>reverse(0x01)=0x80 reverse(0xB4)=0x2d</code>.</p>",
"st": "#include <stdio.h>\n#include <stdint.h>\n#include <stdbool.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/x\\s*&=\\s*x\\s*-\\s*1|x\\s*=\\s*x\\s*&\\s*\\(\\s*x\\s*-\\s*1\\s*\\)/.test(code), \"Use x &= x - 1 in popcount.\");\nassert(/bool\\s+is_power_of_two\\s*\\(\\s*uint32_t\\s+x\\s*\\)/.test(code), \"Write bool is_power_of_two(uint32_t x).\");\nassert(/<<|>>/.test(code), \"Use shifts in reverse_bits8.\");\nassert(out.trim() === \"popcount(255)=8 popcount(1000)=6\\npowers: 1 1 0 1\\nreverse(0x01)=0x80 reverse(0xB4)=0x2d\", \"Check the three lines.\");",
"h": "is_power_of_two: return x != 0 && (x & (x - 1)) == 0;",
"s": "#include <stdio.h>\n#include <stdint.h>\n#include <stdbool.h>\n\nint popcount(uint32_t x) {\n    int n = 0;\n    while (x) {\n        x &= x - 1;\n        n++;\n    }\n    return n;\n}\n\nbool is_power_of_two(uint32_t x) {\n    return x != 0 && (x & (x - 1)) == 0;\n}\n\nuint32_t reverse_bits8(uint32_t x) {\n    uint32_t r = 0;\n    for (int i = 0; i < 8; i++) {\n        r = (r << 1) | ((x >> i) & 1u);\n    }\n    return r;\n}\n\nint main(void) {\n    printf(\"popcount(255)=%d popcount(1000)=%d\\n\", popcount(255), popcount(1000));\n    uint32_t tests[] = {1, 64, 96, 1024};\n    printf(\"powers:\");\n    for (int i = 0; i < 4; i++) printf(\" %d\", is_power_of_two(tests[i]));\n    printf(\"\\nreverse(0x01)=0x%x reverse(0xB4)=0x%x\\n\", reverse_bits8(0x01), reverse_bits8(0xB4));\n    return 0;\n}",
"deeper": "<p><code>x &amp; (x - 1)</code> clears the lowest set bit because subtracting 1 flips that bit and all the zeros below it. It's from the classic collection <em>Hacker's Delight</em> (Henry Warren), along with dozens of similar tricks.</p>\n<p>Modern CPUs count bits in one instruction; compilers expose it as <code>__builtin_popcount</code>, and C23 adds <code>stdc_count_ones</code> in <code>&lt;stdbit.h&gt;</code>.</p>\n<p>Bit manipulation appears in graphics (pixel channels), networking (IP masks, protocol headers), compression, cryptography, chess engines (bitboards) and embedded systems (hardware registers).</p>",
"terms": [
[
"bitwise AND / OR / XOR",
"Operators combining corresponding bits."
],
[
"mask",
"A value selecting particular bits."
],
[
"shift",
"Moving bits left or right by a number of positions."
],
[
"popcount",
"The number of 1 bits in a value."
]
],
"mistakes": [
"Bit work on signed types.",
"Confusing & with && or | with ||.",
"Shifting by the type width or more."
],
"recap": [
"Set |=, clear &= ~, toggle ^=, test &.",
"1u << n makes a mask.",
"Shifts multiply/divide by powers of two.",
"Unsigned types for bits."
],
"qs": [
{
"q": "What's 12 & 10?",
"w": "1100 & 1010 = 1000.",
"a": "8"
},
{
"q": "What's 12 | 10?",
"w": "1100 | 1010 = 1110.",
"a": "14"
},
{
"q": "What's printed?",
"w": "101 becomes 111; 111 >> 1 is 11.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    unsigned x = 5;\n    x ^= 1u << 1;\n    printf(\"%u %u\\n\", x, x >> 1);\n    return 0;\n}",
"a": "7 3"
},
{
"q": "How do you clear bit 4 of x?",
"w": "AND with the inverted mask.",
"o": [
"x &= ~(1u << 4)",
"x |= ~(1u << 4)",
"x ^= 4"
],
"a": 0
},
{
"q": "Why use unsigned types for bitwise work?",
"w": "Predictable bits.",
"o": [
"Shifts involving the sign bit of signed types can be undefined or implementation-defined",
"Signed types have no bits",
"Unsigned is faster"
],
"a": 0
},
{
"q": "What's 1u << 10?",
"w": "2 to the 10th.",
"a": "1024"
}
],
"exOut": "a & b = 00001000\na | b = 00001110\na ^ b = 00000110\n~a    = 11110011\nflags = 00101000 bit 3 set? 1\n13 << 2 = 52, 200 >> 3 = 25\n2 & 1 = 0 but 2 && 1 = 1"
},
{
"t": "Bit flags and packed data",
"m": 12,
"b": "<p>Bits make compact sets of yes/no options, the <strong>flags</strong> pattern used throughout system APIs (<code>open(path, O_WRONLY | O_CREAT | O_TRUNC)</code>):</p>\n<pre><code>enum Perm { PERM_VIEW = 1u &lt;&lt; 0, PERM_REFUND = 1u &lt;&lt; 1, PERM_VOID = 1u &lt;&lt; 2, PERM_ADMIN = 1u &lt;&lt; 3 };\nunsigned shift_lead = PERM_VIEW | PERM_REFUND | PERM_VOID;\nif (shift_lead &amp; PERM_REFUND) ...</code></pre>\n<p>Several small numbers can also share one integer: <strong>bit fields</strong> by masking and shifting.</p>\n<pre><code>// pack: 5 bits day (1-31), 4 bits month (1-12), 7 bits year offset from 2000\nuint16_t date = (uint16_t) (day | month &lt;&lt; 5 | (year - 2000) &lt;&lt; 9);\nint d = date &amp; 0x1F, m = (date &gt;&gt; 5) &amp; 0xF, y = 2000 + (date &gt;&gt; 9);</code></pre>\n<p>C also has struct bit-fields (<code>unsigned day : 5;</code>), convenient but with compiler-specific layout, so file and network formats usually pack bits by hand like this.</p>",
"ex": "#include <stdio.h>\n#include <stdint.h>\n\nenum Perm { PERM_VIEW = 1u << 0, PERM_REFUND = 1u << 1, PERM_VOID = 1u << 2, PERM_ADMIN = 1u << 3 };\n\nvoid show(const char *who, unsigned p) {\n    printf(\"%-10s view:%d refund:%d void:%d admin:%d\\n\", who,\n           !!(p & PERM_VIEW), !!(p & PERM_REFUND), !!(p & PERM_VOID), !!(p & PERM_ADMIN));\n}\n\nuint16_t pack_date(int y, int m, int d) { return (uint16_t) (d | m << 5 | (y - 2000) << 9); }\n\nint main(void) {\n    unsigned cashier = PERM_VIEW;\n    unsigned lead = PERM_VIEW | PERM_REFUND | PERM_VOID;\n    unsigned manager = lead | PERM_ADMIN;\n    show(\"cashier\", cashier);\n    show(\"shift lead\", lead);\n    show(\"manager\", manager);\n    lead &= ~PERM_VOID;\n    show(\"lead (no void)\", lead);\n\n    uint16_t date = pack_date(2026, 11, 29);\n    printf(\"packed 0x%04x = %d bytes; unpacked %d-%02d-%02d\\n\", date, (int) sizeof date,\n           2000 + (date >> 9), (date >> 5) & 0xF, date & 0x1F);\n    return 0;\n}",
"task": "<p>Pack an RGB colour into one <code>uint32_t</code> as <code>0xRRGGBB</code>. Write <code>uint32_t rgb(uint8_t r, uint8_t g, uint8_t b)</code>, <code>uint8_t channel(uint32_t c, int shift)</code> and <code>uint32_t blend(uint32_t a, uint32_t b)</code> that averages each channel (integer division). Print <code>#ff8800</code> (rgb 255,136,0 with <code>%06x</code>), <code>green channel 136</code>, and the blend of <code>#ff8800</code> with <code>#0088ff</code>: <code>#7f887f</code>.</p>",
"st": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/uint32_t\\s+rgb\\s*\\(\\s*uint8_t\\s+r\\s*,\\s*uint8_t\\s+g\\s*,\\s*uint8_t\\s+b\\s*\\)/.test(code), \"Write uint32_t rgb(uint8_t r, uint8_t g, uint8_t b).\");\nassert(/<<\\s*16/.test(code) && />>/.test(code) && /0x[fF][fF]|255/.test(code), \"Pack with << 16 / << 8 and unpack with >> and & 0xFF.\");\nassert(out.trim() === \"#ff8800\\ngreen channel 136\\n#7f887f\", \"Print #ff8800, green channel 136, #7f887f.\");",
"h": "uint8_t channel(uint32_t c, int shift) { return (uint8_t) ((c >> shift) & 0xFF); }",
"s": "#include <stdio.h>\n#include <stdint.h>\n\nuint32_t rgb(uint8_t r, uint8_t g, uint8_t b) {\n    return (uint32_t) r << 16 | (uint32_t) g << 8 | b;\n}\n\nuint8_t channel(uint32_t c, int shift) {\n    return (uint8_t) ((c >> shift) & 0xFF);\n}\n\nuint32_t blend(uint32_t a, uint32_t b) {\n    uint8_t r = (uint8_t) ((channel(a, 16) + channel(b, 16)) / 2);\n    uint8_t g = (uint8_t) ((channel(a, 8) + channel(b, 8)) / 2);\n    uint8_t bl = (uint8_t) ((channel(a, 0) + channel(b, 0)) / 2);\n    return rgb(r, g, bl);\n}\n\nint main(void) {\n    uint32_t orange = rgb(255, 136, 0);\n    printf(\"#%06x\\n\", orange);\n    printf(\"green channel %u\\n\", channel(orange, 8));\n    printf(\"#%06x\\n\", blend(orange, rgb(0, 136, 255)));\n    return 0;\n}",
"deeper": "<p><code>!!x</code> turns any non-zero value into exactly 1, handy for printing flags as 0/1.</p>\n<p>Casting each channel to <code>uint32_t</code> before shifting matters: a <code>uint8_t</code> is promoted to <code>int</code>, and shifting 255 left by 24 would overflow a signed int (undefined).</p>\n<p>Packed formats are everywhere: RGB pixels, IPv4 addresses in one 32-bit number, FAT file system dates (packed exactly like the example), TCP header flags, and Unix file permissions (<code>rwxr-xr-x</code> is the bits 0755).</p>",
"terms": [
[
"flags",
"Independent options stored as bits of one integer."
],
[
"bit field",
"A group of bits within an integer holding one value."
],
[
"packing",
"Storing several values in one integer."
],
[
"!!x",
"Normalises any non-zero value to 1."
]
],
"mistakes": [
"Flags that aren't distinct powers of two.",
"Shifting small types without widening first.",
"Relying on struct bit-field layout in file formats."
],
"recap": [
"Flags: 1u << n, combine with |, test with &.",
"Pack with shifts and |; unpack with >> and &.",
"Widen before shifting.",
"Hand-pack for portable formats."
],
"qs": [
{
"q": "What's printed?",
"w": "5 has bits 0 and 2.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    unsigned p = 1 | 4;\n    printf(\"%d %d\\n\", !!(p & 4), !!(p & 2));\n    return 0;\n}",
"a": "1 0"
},
{
"q": "Why must flag values be distinct powers of two?",
"w": "Otherwise they overlap.",
"o": [
"So each flag occupies its own bit",
"So they sort correctly",
"C requires it for enums"
],
"a": 0
},
{
"q": "What's 0x1F in decimal?",
"w": "Five 1 bits.",
"a": "31"
},
{
"q": "What's printed?",
"w": "0x66.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    unsigned c = 0x336699;\n    printf(\"%u\\n\", (c >> 8) & 0xFF);\n    return 0;\n}",
"a": "102"
},
{
"q": "Which Unix permission bits does 0755 represent?",
"w": "Owner 7, group 5, others 5.",
"o": [
"rwxr-xr-x",
"rw-r--r--",
"rwxrwxrwx"
],
"a": 0
},
{
"q": "What does !!x evaluate to when x is 40?",
"w": "Normalised truth value.",
"a": "1"
}
],
"exOut": "cashier    view:1 refund:0 void:0 admin:0\nshift lead view:1 refund:1 void:1 admin:0\nmanager    view:1 refund:1 void:1 admin:1\nlead (no void) view:1 refund:1 void:0 admin:0\npacked 0x357d = 2 bytes; unpacked 2026-11-29"
},
{
"t": "How integers are represented",
"m": 14,
"b": "<ul><li><strong>Unsigned</strong> n-bit integers hold 0 to 2<sup>n</sup>−1 and wrap around modulo 2<sup>n</sup>.</li><li><strong>Signed</strong> integers use <strong>two's complement</strong> (guaranteed since C23, universal in practice): the top bit has weight −2<sup>n−1</sup>. So <code>int8_t</code> holds −128 to 127, and −1 is all ones (<code>0xFF</code>).</li><li>To negate in two's complement: flip the bits and add 1.</li><li><code>&lt;limits.h&gt;</code> and <code>&lt;stdint.h&gt;</code> give the ranges: <code>INT_MAX</code>, <code>INT_MIN</code>, <code>UINT8_MAX</code>, <code>INT64_MAX</code>.</li><li><strong>Integer promotion</strong>: in arithmetic, types smaller than <code>int</code> become <code>int</code>. <strong>Usual arithmetic conversions</strong>: when signed meets unsigned of the same rank, the signed value converts to unsigned, so <code>-1 &gt; 0u</code> is true.</li><li><strong>Endianness</strong>: the order bytes of a multi-byte integer are stored in memory; Apple Silicon and x86 are little-endian.</li></ul>",
"ex": "#include <stdio.h>\n#include <stdint.h>\n#include <limits.h>\n#include <string.h>\n\nint main(void) {\n    printf(\"int range %d..%d, unsigned max %u\\n\", INT_MIN, INT_MAX, UINT_MAX);\n    int8_t m = -1;\n    printf(\"-1 as int8_t bits: 0x%02x\\n\", (uint8_t) m);\n    int8_t x = 100;\n    printf(\"-(100) via ~x + 1 = %d\\n\", (int8_t) (~x + 1));\n    uint8_t u = 255;\n    u++;\n    printf(\"uint8_t 255 + 1 wraps to %u\\n\", u);\n    printf(\"-1 > 0u ? %d (signed converted to unsigned)\\n\", -1 > 0u);\n    uint8_t a = 200, b = 100;\n    printf(\"uint8_t 200 + 100 = %d (promoted to int before adding)\\n\", a + b);\n    uint32_t v = 0x11223344;\n    unsigned char bytes[4];\n    memcpy(bytes, &v, 4);\n    printf(\"bytes in memory: %02x %02x %02x %02x -> %s-endian\\n\", bytes[0], bytes[1], bytes[2], bytes[3],\n           bytes[0] == 0x44 ? \"little\" : \"big\");\n    return 0;\n}",
"task": "<p>Write <code>bool add_overflows(int a, int b)</code> that detects signed overflow <em>before</em> it happens (compare against <code>INT_MAX - b</code> or <code>INT_MIN - b</code>, never compute <code>a + b</code> first), and <code>uint32_t to_big_endian(uint32_t x)</code> that reverses the byte order with shifts and masks. Print <code>overflow? 1 0 1</code> for (INT_MAX, 1), (1000, 2000), (INT_MIN, -1), and <code>0x44332211</code> for <code>0x11223344</code>.</p>",
"st": "#include <stdio.h>\n#include <stdint.h>\n#include <stdbool.h>\n#include <limits.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/INT_MAX\\s*-\\s*b|INT_MAX\\s*-\\s*a/.test(code) && /INT_MIN\\s*-\\s*b|INT_MIN\\s*-\\s*a/.test(code), \"Compare against INT_MAX - b and INT_MIN - b.\");\nassert(/uint32_t\\s+to_big_endian\\s*\\(\\s*uint32_t\\s+x\\s*\\)/.test(code) && /0x?[fF][fF]/.test(code), \"Write to_big_endian with shifts and 0xFF masks.\");\nassert(out.trim() === \"overflow? 1 0 1\\n0x44332211\", \"Print overflow? 1 0 1 then 0x44332211.\");",
"h": "add_overflows: if (b > 0) return a > INT_MAX - b; return a < INT_MIN - b;",
"s": "#include <stdio.h>\n#include <stdint.h>\n#include <stdbool.h>\n#include <limits.h>\n\nbool add_overflows(int a, int b) {\n    if (b > 0) return a > INT_MAX - b;\n    return a < INT_MIN - b;\n}\n\nuint32_t to_big_endian(uint32_t x) {\n    return (x & 0xFFu) << 24 | (x & 0xFF00u) << 8 | (x >> 8 & 0xFF00u) | x >> 24;\n}\n\nint main(void) {\n    printf(\"overflow? %d %d %d\\n\", add_overflows(INT_MAX, 1), add_overflows(1000, 2000), add_overflows(INT_MIN, -1));\n    printf(\"0x%08x\\n\", to_big_endian(0x11223344));\n    return 0;\n}",
"deeper": "<p>Two's complement makes addition hardware simple: the same circuit adds signed and unsigned numbers. The asymmetry (−128..127) means <code>-INT_MIN</code> overflows and <code>abs(INT_MIN)</code> is undefined.</p>\n<p>Real overflow bugs: the Ariane 5 rocket (1996) self-destructed after converting a 64-bit float to a 16-bit integer; YouTube's view counter had to move to 64 bits when \"Gangnam Style\" passed 2,147,483,647 views; the Year 2038 problem affects 32-bit Unix timestamps.</p>\n<p>GCC and Clang provide <code>__builtin_add_overflow(a, b, &amp;result)</code>, and C23 standardises <code>ckd_add</code> in <code>&lt;stdckdint.h&gt;</code>.</p>",
"terms": [
[
"two's complement",
"The standard signed integer encoding; top bit has negative weight."
],
[
"integer promotion",
"Small integer types converting to int in expressions."
],
[
"usual arithmetic conversions",
"Rules choosing a common type for mixed operands."
],
[
"endianness",
"The byte order of multi-byte values in memory."
]
],
"mistakes": [
"Checking overflow after it already happened (too late: undefined).",
"Comparing signed and unsigned values.",
"Assuming a byte order when reading binary data."
],
"recap": [
"Unsigned wraps; signed overflow is undefined.",
"Two's complement: −1 is all ones.",
"Promotion and conversions can surprise.",
"Little-endian Macs; convert for the network."
],
"qs": [
{
"q": "What's the range of int8_t?",
"w": "Two's complement asymmetry.",
"o": [
"-128 to 127",
"-127 to 127",
"0 to 255"
],
"a": 0
},
{
"q": "What's printed?",
"w": "All ones.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    int8_t x = -1;\n    printf(\"%u\\n\", (uint8_t) x);\n    return 0;\n}",
"a": "255"
},
{
"q": "Why check INT_MAX - b < a instead of a + b > INT_MAX?",
"w": "Check before computing.",
"o": [
"a + b would already have overflowed (undefined) before the comparison",
"It's shorter",
"INT_MAX can't be compared"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Promoted to int before adding.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    unsigned char a = 250, b = 10;\n    printf(\"%d\\n\", a + b);\n    return 0;\n}",
"a": "260"
},
{
"q": "Which famous problem involves 32-bit signed Unix timestamps?",
"w": "2,147,483,647 seconds after 1970.",
"o": [
"The Year 2038 problem",
"Y2K",
"Heartbleed"
],
"a": 0
},
{
"q": "What's -5 in 8-bit two's complement, in hex?",
"w": "Flip 00000101 and add 1: 11111011.",
"a": [
"0xfb",
"fb",
"0xFB"
]
}
],
"exOut": "int range -2147483648..2147483647, unsigned max 4294967295\n-1 as int8_t bits: 0xff\n-(100) via ~x + 1 = -100\nuint8_t 255 + 1 wraps to 0\n-1 > 0u ? 1 (signed converted to unsigned)\nuint8_t 200 + 100 = 300 (promoted to int before adding)\nbytes in memory: 44 33 22 11 -> little-endian"
},
{
"t": "Undefined behaviour",
"m": 14,
"b": "<p><strong>Undefined behaviour</strong> (UB) means the C standard places no requirements on what happens. The program may crash, print nonsense, appear to work, or behave differently with optimisation turned on. Compilers assume UB never happens and optimise accordingly, which can delete checks you wrote.</p>\n<p>The common ones:</p>\n<ul><li>Signed integer overflow; shifting by negative amounts or ≥ the width.</li><li>Out-of-bounds array access; dereferencing NULL, dangling or misaligned pointers.</li><li>Reading uninitialised variables.</li><li>Modifying a variable twice, or modifying and reading it, without sequencing: <code>i = i++ + 1;</code>, <code>printf(\"%d %d\", x++, x)</code>.</li><li>Modifying string literals or const objects.</li><li>Data races between threads.</li><li>Division by zero; <code>INT_MIN / -1</code>.</li></ul>\n<p>Different from UB: <strong>implementation-defined</strong> behaviour (documented per compiler, like the size of <code>int</code>) and <strong>unspecified</strong> behaviour (one of several outcomes, like the order function arguments are evaluated).</p>\n<p>Defences: <code>-Wall -Wextra</code>, <code>-fsanitize=undefined,address</code>, testing at several optimisation levels, and code that's obviously correct rather than clever.</p>",
"ex": "#include <stdio.h>\n#include <limits.h>\n#include <stdbool.h>\n\n/* A compiler may optimise this to \"return true\": it assumes x + 1 never overflows. */\nbool naive_will_increase(int x) { return x + 1 > x; }\n\n/* Correct: decide without overflowing. */\nbool will_increase(int x) { return x < INT_MAX; }\n\nint safe_div(int a, int b, bool *ok) {\n    if (b == 0 || (a == INT_MIN && b == -1)) {\n        *ok = false;\n        return 0;\n    }\n    *ok = true;\n    return a / b;\n}\n\nint main(void) {\n    printf(\"will_increase(INT_MAX) = %d\\n\", will_increase(INT_MAX));\n    printf(\"will_increase(5) = %d\\n\", will_increase(5));\n    bool ok;\n    int r = safe_div(10, 0, &ok);\n    printf(\"10 / 0 -> ok=%d (r=%d)\\n\", ok, r);\n    r = safe_div(INT_MIN, -1, &ok);\n    printf(\"INT_MIN / -1 -> ok=%d\\n\", ok);\n    int i = 5;\n    int j = i++;      /* fine: i modified once, read once in separate places */\n    i = i + 1;        /* fine */\n    printf(\"i=%d j=%d\\n\", i, j);\n    (void) naive_will_increase;\n    return 0;\n}",
"task": "<p>Make each function in the starter well-defined for every input without changing its purpose: <code>average(a, b)</code> must not overflow for large ints (use <code>a + (b - a) / 2</code> only if a ≤ b, or compute in <code>long long</code>), <code>get(arr, n, i)</code> must return -1 for out-of-range indexes, and <code>shift_left(x, n)</code> must return 0 when n is outside 0–31 (use <code>uint32_t</code>). Expected: <code>2147483646</code>, <code>-1 -1 30</code>, <code>8 0 0</code>.</p>",
"st": "#include <stdio.h>\n#include <stdint.h>\n#include <limits.h>\n\nint average(int a, int b) { return (a + b) / 2; }\nint get(const int *arr, int n, int i) { (void) n; return arr[i]; }\nuint32_t shift_left(uint32_t x, int n) { return x << n; }\n\nint main(void) {\n    int arr[] = {10, 20, 30};\n    printf(\"%d\\n\", average(INT_MAX, INT_MAX - 2));\n    printf(\"%d %d %d\\n\", get(arr, 3, -1), get(arr, 3, 3), get(arr, 3, 2));\n    printf(\"%u %u %u\\n\", shift_left(1, 3), shift_left(1, 32), shift_left(1, -1));\n    return 0;\n}",
"ck": "assert(/long\\s+long|\\(\\s*b\\s*-\\s*a\\s*\\)\\s*\\/\\s*2|\\(\\s*a\\s*-\\s*b\\s*\\)\\s*\\/\\s*2/.test(code), \"Avoid overflow in average (long long or a + (b - a) / 2).\");\nassert(/i\\s*<\\s*0|i\\s*>=\\s*n/.test(code), \"Bounds-check i in get.\");\nassert(/n\\s*<\\s*0|n\\s*>=\\s*32|n\\s*>\\s*31/.test(code), \"Check n's range in shift_left.\");\nassert(out.trim() === \"2147483646\\n-1 -1 30\\n8 0 0\", \"Print 2147483646, -1 -1 30, 8 0 0.\");",
"h": "int average(int a, int b) { return (int) (((long long) a + b) / 2); }",
"s": "#include <stdio.h>\n#include <stdint.h>\n#include <limits.h>\n\nint average(int a, int b) { return (int) (((long long) a + b) / 2); }\nint get(const int *arr, int n, int i) { return (i < 0 || i >= n) ? -1 : arr[i]; }\nuint32_t shift_left(uint32_t x, int n) { return (n < 0 || n >= 32) ? 0 : x << n; }\n\nint main(void) {\n    int arr[] = {10, 20, 30};\n    printf(\"%d\\n\", average(INT_MAX, INT_MAX - 2));\n    printf(\"%d %d %d\\n\", get(arr, 3, -1), get(arr, 3, 3), get(arr, 3, 2));\n    printf(\"%u %u %u\\n\", shift_left(1, 3), shift_left(1, 32), shift_left(1, -1));\n    return 0;\n}",
"deeper": "<p>On x86, <code>1u &lt;&lt; 32</code> often produces 1, because the CPU uses only the low 5 bits of the shift count; on ARM it may produce 0. That's exactly why the standard leaves it undefined: it lets C map directly to each machine's instruction.</p>\n<p>John Regehr's blog posts and the paper \"What Every C Programmer Should Know About Undefined Behavior\" (Chris Lattner, LLVM) are the classic explanations of how optimisers exploit UB.</p>\n<p>The CERT C Coding Standard catalogues rules for avoiding UB and other hazards; many safety-critical projects (cars, aircraft) follow MISRA C, a stricter subset.</p>",
"terms": [
[
"undefined behaviour",
"Code whose behaviour the standard doesn't define at all."
],
[
"implementation-defined",
"Behaviour each compiler must choose and document."
],
[
"unspecified behaviour",
"One of several allowed outcomes, not documented."
],
[
"sequence point",
"A point where all earlier side effects are complete."
],
[
"MISRA C",
"A restrictive C subset for safety-critical systems."
]
],
"mistakes": [
"Concluding code is fine because it works at -O0.",
"Writing checks that themselves rely on UB.",
"Modifying a variable twice in one expression."
],
"recap": [
"UB can do anything, including \"work\".",
"Optimisers assume UB never happens.",
"Check before overflowing, indexing or shifting.",
"Warnings + sanitizers + several -O levels."
],
"qs": [
{
"q": "What does undefined behaviour mean?",
"w": "Anything goes.",
"o": [
"The standard places no requirements on what happens",
"The program always crashes",
"The compiler reports an error"
],
"a": 0
},
{
"q": "Which is implementation-defined rather than undefined?",
"w": "Documented per compiler.",
"o": [
"The size of int",
"Signed overflow",
"Dereferencing NULL"
],
"a": 0
},
{
"q": "Why might a compiler turn \"return x + 1 > x;\" into \"return 1;\"?",
"w": "UB enables the optimisation.",
"o": [
"It may assume signed overflow never happens",
"It's a compiler bug",
"Integers are always positive"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Widened before adding: no overflow.",
"p": 1,
"c": "#include <stdio.h>\n#include <limits.h>\nint main(void) {\n    long long s = (long long) INT_MAX + INT_MAX;\n    printf(\"%lld\\n\", s);\n    return 0;\n}",
"a": "4294967294"
},
{
"q": "Is INT_MIN / -1 defined in C?",
"w": "The result doesn't fit.",
"o": [
"No, it overflows",
"Yes, it's INT_MAX",
"Yes, it's INT_MIN"
],
"a": 0
},
{
"q": "Which standard is used for safety-critical C in cars and aircraft?",
"w": "A strict subset.",
"a": [
"MISRA C",
"MISRA"
]
}
],
"exOut": "will_increase(INT_MAX) = 0\nwill_increase(5) = 1\n10 / 0 -> ok=0 (r=0)\nINT_MIN / -1 -> ok=0\ni=7 j=5"
},
{
"t": "The preprocessor in depth",
"m": 12,
"b": "<p>The preprocessor runs before compilation and manipulates text:</p>\n<ul><li><strong>Conditional compilation</strong>: <code>#if</code>, <code>#ifdef</code>, <code>#ifndef</code>, <code>#elif</code>, <code>#else</code>, <code>#endif</code> include or skip code. Compile-time switches come from <code>-D</code>: <code>cc -DDEBUG main.c</code>.</li><li>Predefined macros: <code>__FILE__</code>, <code>__LINE__</code>, <code>__func__</code> (technically a variable), <code>__DATE__</code>, <code>__STDC_VERSION__</code>; platform checks like <code>__APPLE__</code>, <code>__linux__</code>.</li><li><code>#x</code> turns a macro argument into a string (<strong>stringification</strong>); <code>a ## b</code> pastes tokens together.</li><li>Multi-statement macros are wrapped in <code>do { ... } while (0)</code> so they behave like one statement after an <code>if</code>.</li><li><code>static inline</code> functions replace most function-like macros: type-checked, evaluate arguments once, debuggable.</li></ul>",
"ex": "#include <stdio.h>\n\n#define DEBUG 1\n\n#if DEBUG\n#define LOG(fmt, ...) do { printf(\"[%s:%d] \" fmt \"\\n\", __func__, __LINE__, __VA_ARGS__); } while (0)\n#else\n#define LOG(fmt, ...) do { } while (0)\n#endif\n\n#define SHOW(expr) printf(\"%s = %d\\n\", #expr, (expr))\n#define FIELD(name) int name##_count\n\nstatic inline int max_int(int a, int b) { return a > b ? a : b; }\n\nstruct Stats { FIELD(order); FIELD(refund); };\n\nint main(void) {\n    LOG(\"starting with %d stores\", 3);\n    SHOW(6 * 7);\n    SHOW(max_int(3, 9));\n    struct Stats s = {.order_count = 12, .refund_count = 1};\n    printf(\"orders %d refunds %d\\n\", s.order_count, s.refund_count);\n#ifdef __APPLE__\n    printf(\"compiled for macOS\\n\");\n#elif defined(__linux__)\n    printf(\"compiled for Linux\\n\");\n#else\n    printf(\"compiled for something else\\n\");\n#endif\n    printf(\"C standard version %ld\\n\", (long) __STDC_VERSION__);\n    return 0;\n}",
"task": "<p>Write a <code>CHECK(cond)</code> macro that, when the condition is false, prints <code>CHECK failed: COND at line N</code> (using <code>#cond</code> and <code>__LINE__</code>) and increments a global <code>failures</code> counter, wrapped in <code>do { ... } while (0)</code>. Also write <code>#define ARRAY_LEN(a) (sizeof(a) / sizeof((a)[0]))</code>. Use them on the starter: the output must be the single failure line followed by <code>1 failure(s), array of 5</code>. (The failing check is on the line marked in the starter; print whatever line number <code>__LINE__</code> reports there.)</p>",
"st": "#include <stdio.h>\n\nint failures = 0;\n\nint main(void) {\n    int stock[] = {4, 0, 9, 2, 7};\n    // CHECK(ARRAY_LEN(stock) == 5);\n    // CHECK(stock[2] > 5);\n    // CHECK(stock[1] > 0);        <- this one fails\n    // printf(\"%d failure(s), array of %zu\\n\", failures, ARRAY_LEN(stock));\n    return 0;\n}",
"ck": "assert(/#define\\s+CHECK\\s*\\(\\s*cond\\s*\\)/.test(code) && /#\\s*cond/.test(code) && /__LINE__/.test(code), \"Define CHECK(cond) using #cond and __LINE__.\");\nassert(/do\\s*\\{[\\s\\S]*\\}\\s*while\\s*\\(\\s*0\\s*\\)/.test(code), \"Wrap the macro body in do { ... } while (0).\");\nassert(/#define\\s+ARRAY_LEN\\s*\\(\\s*a\\s*\\)/.test(code), \"Define ARRAY_LEN(a).\");\nconst L = out.trim().split(\"\\n\");\nassert(L.length === 2 && /^CHECK failed: stock\\[1\\] > 0 at line \\d+$/.test(L[0]), \"First line: CHECK failed: stock[1] > 0 at line N.\");\nassert(L[1] === \"1 failure(s), array of 5\", \"Second line: 1 failure(s), array of 5.\");",
"h": "#define CHECK(cond) do { if (!(cond)) { printf(\"CHECK failed: %s at line %d\\n\", #cond, __LINE__); failures++; } } while (0)",
"s": "#include <stdio.h>\n\n#define CHECK(cond) do { if (!(cond)) { printf(\"CHECK failed: %s at line %d\\n\", #cond, __LINE__); failures++; } } while (0)\n#define ARRAY_LEN(a) (sizeof(a) / sizeof((a)[0]))\n\nint failures = 0;\n\nint main(void) {\n    int stock[] = {4, 0, 9, 2, 7};\n    CHECK(ARRAY_LEN(stock) == 5);\n    CHECK(stock[2] > 5);\n    CHECK(stock[1] > 0);\n    printf(\"%d failure(s), array of %zu\\n\", failures, ARRAY_LEN(stock));\n    return 0;\n}",
"deeper": "<p>Without <code>do { } while (0)</code>, a two-statement macro after <code>if (x) MACRO(); else ...</code> breaks: only the first statement is conditional, and the <code>else</code> becomes a syntax error. The do-while wrapper turns the body into exactly one statement that still needs a semicolon.</p>\n<p><code>ARRAY_LEN</code> silently gives the wrong answer for a pointer (the classic decayed-parameter bug). The Linux kernel's version adds a compile-time check that the argument is a real array.</p>\n<p>Test frameworks like Unity and greatest (both popular for C) are built from exactly these macros: stringified conditions, file and line numbers, and failure counters.</p>",
"terms": [
[
"conditional compilation",
"Including or excluding code with #if/#ifdef."
],
[
"stringification",
"#x turning a macro argument into a string literal."
],
[
"token pasting",
"## joining two tokens into one."
],
[
"variadic macro",
"A macro taking ... and __VA_ARGS__."
],
[
"static inline",
"A small function the compiler may expand in place."
]
],
"mistakes": [
"Multi-statement macros without do/while(0).",
"Macros where a static inline function would do.",
"ARRAY_LEN on pointers."
],
"recap": [
"#if/#ifdef with -D for build-time switches.",
"__FILE__, __LINE__, __func__ for diagnostics.",
"#x stringifies; ## pastes.",
"Prefer static inline functions to macros."
],
"qs": [
{
"q": "What does #x produce inside a macro?",
"w": "Stringification.",
"o": [
"The argument's text as a string literal",
"The argument's numeric value",
"A comment"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The token became a string.",
"p": 1,
"c": "#include <stdio.h>\n#define NAME(x) #x\nint main(void) {\n    printf(\"%s\\n\", NAME(order_total));\n    return 0;\n}",
"a": "order_total"
},
{
"q": "Which compiler flag defines DEBUG for #ifdef DEBUG?",
"w": "-D defines a macro.",
"a": "-DDEBUG"
},
{
"q": "Why wrap a multi-statement macro in do { ... } while (0)?",
"w": "Safe in every statement context.",
"o": [
"So it acts like a single statement, e.g. after an if",
"To make it loop",
"For speed"
],
"a": 0
},
{
"q": "What's printed?",
"w": "total12.",
"p": 1,
"c": "#include <stdio.h>\n#define GLUE(a, b) a##b\nint main(void) {\n    int total12 = 42;\n    printf(\"%d\\n\", GLUE(total, 12));\n    return 0;\n}",
"a": "42"
},
{
"q": "What usually replaces function-like macros in modern C?",
"w": "Type-checked, single evaluation.",
"o": [
"static inline functions",
"Global variables",
"goto"
],
"a": 0
}
],
"exOut": "[main:19] starting with 3 stores\n6 * 7 = 42\nmax_int(3, 9) = 9\norders 12 refunds 1\ncompiled for Linux\nC standard version 201710"
},
{
"t": "Building with make",
"m": 12,
"b": "<p>Projects with many files are built with <strong>make</strong>. A <code>Makefile</code> lists targets, what they depend on, and the commands that build them; make rebuilds only what changed:</p>\n<pre><code>CC = cc\nCFLAGS = -std=c17 -Wall -Wextra -g\nOBJS = main.o inventory.o money.o\n\nshop: $(OBJS)                     # link\n\t$(CC) $(CFLAGS) -o shop $(OBJS)\n\n%.o: %.c inventory.h money.h      # compile each .c (pattern rule)\n\t$(CC) $(CFLAGS) -c $&lt;\n\ntest: shop\n\t./shop --self-test\n\nclean:\n\trm -f shop $(OBJS)\n\n.PHONY: test clean</code></pre>\n<ul><li>Recipe lines must start with a <strong>tab</strong>, not spaces (the most famous make error message).</li><li><code>$&lt;</code> is the first dependency, <code>$@</code> the target, <code>$^</code> all dependencies.</li><li><code>cc -c file.c</code> compiles to an object file without linking; the final link joins the objects.</li><li><code>make -j8</code> builds in parallel. Large projects use <strong>CMake</strong> or <strong>Meson</strong> to generate build files for make or Ninja.</li></ul>\n<p>The checker runs single files, so this lesson's exercise simulates the decision make makes: what needs rebuilding.</p>",
"ex": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    const char *target;\n    long mtime;\n    const char *deps[4];\n} Rule;\n\ntypedef struct { const char *file; long mtime; } Source;\n\nlong mtime_of(const char *f, const Source *src, int ns, const Rule *rules, int nr) {\n    for (int i = 0; i < ns; i++) if (strcmp(src[i].file, f) == 0) return src[i].mtime;\n    for (int i = 0; i < nr; i++) if (strcmp(rules[i].target, f) == 0) return rules[i].mtime;\n    return 0;\n}\n\nint main(void) {\n    Source src[] = {{\"main.c\", 100}, {\"money.c\", 250}, {\"money.h\", 90}};\n    Rule rules[] = {\n        {\"main.o\", 200, {\"main.c\", \"money.h\", NULL}},\n        {\"money.o\", 200, {\"money.c\", \"money.h\", NULL}},\n        {\"shop\", 210, {\"main.o\", \"money.o\", NULL}},\n    };\n    for (int r = 0; r < 3; r++) {\n        int stale = 0;\n        for (int d = 0; rules[r].deps[d]; d++)\n            if (mtime_of(rules[r].deps[d], src, 3, rules, 3) > rules[r].mtime) stale = 1;\n        if (stale) rules[r].mtime = 300 + r;\n        printf(\"%-8s %s\\n\", rules[r].target, stale ? \"rebuild\" : \"up to date\");\n    }\n    return 0;\n}",
"task": "<p>Extend the idea: given each object file's dependencies (as indexes into a header/source table with modification times) and its own time, print which objects must be rebuilt, then whether the program must be relinked (it must if any object was rebuilt or is newer than it). With the starter's data print <code>main.o up to date</code>, <code>money.o rebuild</code>, <code>report.o rebuild</code>, <code>link: yes</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    const char *files[] = {\"main.c\", \"money.c\", \"report.c\", \"money.h\", \"report.h\"};\n    long file_time[] = {100, 120, 130, 160, 90};\n    const char *objs[] = {\"main.o\", \"money.o\", \"report.o\"};\n    long obj_time[] = {150, 150, 150};\n    int deps[3][3] = {{0, 4, -1}, {1, 3, -1}, {2, 3, 4}};   /* -1 ends the list */\n    long program_time = 155;\n\n    return 0;\n}",
"ck": "assert(/for\\s*\\(/.test(code), \"Loop over objects and their dependencies.\");\nassert(/-\\s*1|<\\s*0/.test(code), \"Stop at the -1 end marker.\");\nassert(out.trim() === \"main.o up to date\\nmoney.o rebuild\\nreport.o rebuild\\nlink: yes\", \"Check the four lines.\");",
"h": "An object is stale if any dependency's time is greater than the object's time.",
"s": "#include <stdio.h>\n\nint main(void) {\n    const char *files[] = {\"main.c\", \"money.c\", \"report.c\", \"money.h\", \"report.h\"};\n    long file_time[] = {100, 120, 130, 160, 90};\n    const char *objs[] = {\"main.o\", \"money.o\", \"report.o\"};\n    long obj_time[] = {150, 150, 150};\n    int deps[3][3] = {{0, 4, -1}, {1, 3, -1}, {2, 3, 4}};\n    long program_time = 155;\n    int relink = 0;\n    for (int o = 0; o < 3; o++) {\n        int stale = 0;\n        for (int d = 0; d < 3 && deps[o][d] >= 0; d++) {\n            if (file_time[deps[o][d]] > obj_time[o]) stale = 1;\n        }\n        if (stale || obj_time[o] > program_time) relink = 1;\n        printf(\"%s %s\\n\", objs[o], stale ? \"rebuild\" : \"up to date\");\n    }\n    printf(\"link: %s\\n\", relink ? \"yes\" : \"no\");\n    (void) files;\n    return 0;\n}",
"deeper": "<p>make (Stuart Feldman, Bell Labs, 1976) is one of the oldest tools still in daily use. Its core idea, a dependency graph plus timestamps, underlies every modern build system (Bazel, Gradle, Cargo, Xcode's build system).</p>\n<p>Missing a header from a rule's dependencies is the classic make bug: you change <code>money.h</code>, nothing rebuilds, and the program behaves strangely. Compilers can generate dependency lists automatically (<code>-MMD -MP</code>) to avoid it.</p>\n<p>Release builds typically use <code>-O2</code> (optimised), debug builds <code>-O0 -g</code>; many projects keep separate build directories for each.</p>",
"terms": [
[
"make",
"A tool that rebuilds targets whose dependencies changed."
],
[
"target",
"The file a rule produces."
],
[
"dependency",
"A file a target is built from."
],
[
"object file",
"A compiled .o file not yet linked."
],
[
"CMake",
"A build-system generator for C and C++ projects."
]
],
"mistakes": [
"Spaces instead of a tab before recipe lines.",
"Forgetting header dependencies.",
"Committing object files and binaries to git."
],
"recap": [
"target: deps, then tab-indented commands.",
"Only out-of-date targets rebuild.",
"cc -c for objects; link at the end.",
"CMake/Meson for larger projects."
],
"qs": [
{
"q": "Which whitespace character must start a Makefile recipe line?",
"w": "\"missing separator\" otherwise.",
"a": [
"tab",
"a tab"
]
},
{
"q": "What does cc -c money.c produce?",
"w": "Compile only.",
"o": [
"money.o, an object file, without linking",
"An executable named money",
"Nothing until you link"
],
"a": 0
},
{
"q": "When does make rebuild a target?",
"w": "Timestamps.",
"o": [
"When a dependency is newer than the target",
"Every time",
"When the target is newer"
],
"a": 0
},
{
"q": "In a make rule, what does $@ stand for?",
"w": "$< is the first dependency.",
"a": [
"the target",
"target"
]
},
{
"q": "What does make -j8 do?",
"w": "Parallel builds.",
"o": [
"Runs up to 8 build jobs in parallel",
"Builds 8 times",
"Uses optimisation level 8"
],
"a": 0
},
{
"q": "Which tool generates build files for large C/C++ projects?",
"w": "Also Meson.",
"o": [
"CMake",
"grep",
"lldb"
],
"a": 0
}
],
"exOut": "main.o   up to date\nmoney.o  rebuild\nshop     rebuild"
},
{
"t": "Debugging: assertions, debuggers and sanitizers",
"m": 12,
"b": "<p>A systematic debugging toolkit for C:</p>\n<ul><li><strong>Reproduce</strong> the bug reliably with the smallest input, then form a hypothesis and test it.</li><li><strong>assert</strong> invariants (<code>assert(count &lt;= cap);</code>) so bugs fail loudly where they start, not three functions later.</li><li><strong>printf debugging</strong> to stderr, with <code>__func__</code> and <code>__LINE__</code>; remove or guard it with <code>#ifdef DEBUG</code> afterwards.</li><li><strong>A debugger</strong>: <code>lldb ./main</code> on a Mac (<code>gdb</code> on Linux). Compile with <code>-g -O0</code>. Core commands: <code>b main</code> (breakpoint), <code>r</code> (run), <code>n</code> (next line), <code>s</code> (step into), <code>p var</code> (print), <code>bt</code> (backtrace after a crash), <code>watchpoint set variable x</code> (stop when x changes).</li><li><strong>Sanitizers</strong>: <code>-fsanitize=address,undefined</code> catch memory errors and UB at the exact line.</li><li><strong>Static analysis</strong>: <code>clang --analyze</code>, <code>scan-build make</code>, cppcheck, and compiler warnings as errors (<code>-Werror</code>) in CI.</li></ul>",
"ex": "#include <stdio.h>\n#include <assert.h>\n#include <string.h>\n\n#ifdef DEBUG\n#define TRACE(...) fprintf(stderr, __VA_ARGS__)\n#else\n#define TRACE(...) ((void) 0)\n#endif\n\ntypedef struct { int items[8]; int count; } Bag;\n\nvoid bag_add(Bag *b, int v) {\n    assert(b != NULL);\n    assert(b->count < 8 && \"bag is full\");\n    b->items[b->count++] = v;\n    TRACE(\"%s: added %d, count now %d\\n\", __func__, v, b->count);\n}\n\nint bag_sum(const Bag *b) {\n    int s = 0;\n    for (int i = 0; i < b->count; i++) s += b->items[i];\n    return s;\n}\n\nint main(void) {\n    Bag b = {.count = 0};\n    for (int i = 1; i <= 5; i++) bag_add(&b, i * 10);\n    printf(\"sum %d\\n\", bag_sum(&b));\n    printf(\"Debug session on your Mac:\\n\");\n    printf(\"  cc -g -O0 -o bag main.c && lldb ./bag\\n\");\n    printf(\"  (lldb) b bag_add\\n  (lldb) r\\n  (lldb) p b->count\\n  (lldb) bt\\n\");\n    return 0;\n}",
"task": "<p>The starter's <code>median</code> function has a bug that returns the wrong value for even-length arrays, and the program doesn't check its inputs. Add <code>assert(n &gt; 0)</code> and <code>assert(values != NULL)</code>, add a <code>TRACE</code>-style debug print guarded by <code>#ifdef DEBUG</code> (it must print nothing in the checker), and fix the bug so the output is <code>median 5.0</code>, <code>median 4.5</code>, <code>median 7.0</code>.</p>",
"st": "#include <stdio.h>\n#include <stdlib.h>\n#include <assert.h>\n\nstatic int cmp(const void *a, const void *b) {\n    int x = *(const int *) a, y = *(const int *) b;\n    return (x > y) - (x < y);\n}\n\ndouble median(int *values, int n) {\n    qsort(values, n, sizeof values[0], cmp);\n    if (n % 2 == 1) return values[n / 2];\n    return (values[n / 2] + values[n / 2 + 1]) / 2;\n}\n\nint main(void) {\n    int a[] = {9, 1, 5};\n    int b[] = {8, 1, 4, 5};\n    int c[] = {7};\n    printf(\"median %.1f\\n\", median(a, 3));\n    printf(\"median %.1f\\n\", median(b, 4));\n    printf(\"median %.1f\\n\", median(c, 1));\n    return 0;\n}",
"ck": "assert(/assert\\s*\\(\\s*n\\s*>\\s*0\\s*\\)/.test(code) && /assert\\s*\\(\\s*values\\s*!=\\s*NULL\\s*\\)/.test(code), \"Add assert(n > 0) and assert(values != NULL).\");\nassert(/#ifdef\\s+DEBUG/.test(code), \"Guard a debug print with #ifdef DEBUG.\");\nassert(/n\\s*\\/\\s*2\\s*-\\s*1/.test(code) && /2\\.0|\\(double\\)/.test(code), \"Average values[n / 2 - 1] and values[n / 2] as doubles.\");\nassert(out.trim() === \"median 5.0\\nmedian 4.5\\nmedian 7.0\", \"Print median 5.0, median 4.5, median 7.0.\");",
"h": "return (values[n / 2 - 1] + values[n / 2]) / 2.0;",
"s": "#include <stdio.h>\n#include <stdlib.h>\n#include <assert.h>\n\n#ifdef DEBUG\n#define TRACE(...) fprintf(stderr, __VA_ARGS__)\n#else\n#define TRACE(...) ((void) 0)\n#endif\n\nstatic int cmp(const void *a, const void *b) {\n    int x = *(const int *) a, y = *(const int *) b;\n    return (x > y) - (x < y);\n}\n\ndouble median(int *values, int n) {\n    assert(values != NULL);\n    assert(n > 0);\n    qsort(values, n, sizeof values[0], cmp);\n    TRACE(\"median: n=%d, middle=%d\\n\", n, values[n / 2]);\n    if (n % 2 == 1) return values[n / 2];\n    return (values[n / 2 - 1] + values[n / 2]) / 2.0;\n}\n\nint main(void) {\n    int a[] = {9, 1, 5};\n    int b[] = {8, 1, 4, 5};\n    int c[] = {7};\n    printf(\"median %.1f\\n\", median(a, 3));\n    printf(\"median %.1f\\n\", median(b, 4));\n    printf(\"median %.1f\\n\", median(c, 1));\n    return 0;\n}",
"deeper": "<p>The original had two bugs: the wrong middle indexes (n/2 and n/2+1 instead of n/2−1 and n/2, which also reads past the end for n = 2) and integer division by 2. AddressSanitizer would have flagged the out-of-bounds read immediately.</p>\n<p>Brian Kernighan: \"Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.\"</p>\n<p>A crashed program can leave a core dump; loading it in the debugger (<code>lldb ./main -c core</code>) shows the backtrace at the moment of the crash, invaluable for bugs that happen in production.</p>",
"terms": [
[
"breakpoint",
"A place where the debugger pauses the program."
],
[
"backtrace",
"The chain of function calls at the current point."
],
[
"watchpoint",
"Pauses when a variable's value changes."
],
[
"static analysis",
"Finding bugs by examining code without running it."
],
[
"core dump",
"A snapshot of a crashed program's memory."
]
],
"mistakes": [
"Debugging optimised builds without -g.",
"Guessing instead of reproducing and narrowing down.",
"Leaving debug prints in shipped code."
],
"recap": [
"Reproduce, hypothesise, test.",
"assert invariants; trace with guarded prints.",
"lldb: b, r, n, s, p, bt.",
"Sanitizers and static analysis in CI."
],
"qs": [
{
"q": "Which lldb command shows the call stack after a crash?",
"w": "Backtrace.",
"a": "bt"
},
{
"q": "What flags should you compile with for debugging?",
"w": "Symbols, no optimisation.",
"o": [
"-g -O0",
"-O3",
"-s"
],
"a": 0
},
{
"q": "Which command sets a breakpoint at main in lldb?",
"w": "Then r to run.",
"o": [
"b main",
"p main",
"r main"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The two middle values.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int b[] = {1, 4, 5, 8};\n    int n = 4;\n    printf(\"%.1f\\n\", (b[n / 2 - 1] + b[n / 2]) / 2.0);\n    return 0;\n}",
"a": "4.5"
},
{
"q": "What's a watchpoint?",
"w": "Great for \"who changed this?\"",
"o": [
"A debugger stop that triggers when a variable changes",
"A breakpoint on a line",
"A compiler warning"
],
"a": 0
},
{
"q": "What does static analysis do?",
"w": "clang --analyze, cppcheck.",
"o": [
"Finds bugs by examining code without running it",
"Runs the program faster",
"Removes unused code"
],
"a": 0
}
],
"exOut": "sum 150\nDebug session on your Mac:\n  cc -g -O0 -o bag main.c && lldb ./bag\n  (lldb) b bag_add\n  (lldb) r\n  (lldb) p b->count\n  (lldb) bt"
},
{
"t": "Level project: a bit-packed shift scheduler",
"m": 40,
"project": true,
"b": "<p>A store schedules 7 days × 24 hours. Represent each employee's week as a bitmap: one <code>uint32_t</code> per day where bit h means \"working hour h\". Requirements:</p>\n<ul><li><code>typedef struct { char name[12]; uint32_t days[7]; } Staff;</code></li><li><code>void add_shift(Staff *s, int day, int start, int end)</code>: sets bits start..end-1, with <code>assert</code>s for valid ranges; a helper <code>uint32_t range_mask(int start, int end)</code> built with shifts.</li><li><code>int hours_week(const Staff *s)</code> using your own popcount.</li><li><code>uint32_t coverage(const Staff *all, int n, int day)</code>: hours anyone works (OR); <code>uint32_t overlap(const Staff *a, const Staff *b, int day)</code> (AND).</li><li><code>void print_day(uint32_t bits, int open, int close)</code>: one character per hour from open to close-1: <code>#</code> covered, <code>.</code> not.</li><li>A <code>DAY_NAME</code> table, a <code>CHECK</code>-style macro is optional.</li></ul>\n<p>The demo must print:</p>\n<pre><code>Ana 30h, Ben 26h, Cy 16h\nMon ##########...\nTue ##########...\nSat #############\nGaps Mon: 3h\nAna+Ben overlap Mon: 2h</code></pre>",
"ex": "#include <stdio.h>\n#include <stdint.h>\n\nuint32_t range_mask(int start, int end) {\n    return ((1u << (end - start)) - 1u) << start;\n}\n\nint main(void) {\n    uint32_t m = range_mask(9, 13);\n    for (int h = 8; h < 15; h++) putchar((m >> h) & 1u ? '#' : '.');\n    printf(\"  (hours 8..14, working 9-13)\\n\");\n    return 0;\n}",
"task": "<p>Build the scheduler so the demo prints the expected output. The store is open 8:00–21:00 (hours 8 to 20).</p>",
"st": "#include <stdio.h>\n#include <stdint.h>\n#include <string.h>\n#include <assert.h>\n\n// Staff, range_mask, add_shift, popcount, hours_week, coverage, overlap, print_day\n\nint main(void) {\n    Staff team[3] = {{\"Ana\", {0}}, {\"Ben\", {0}}, {\"Cy\", {0}}};\n    add_shift(&team[0], 0, 8, 14);  add_shift(&team[0], 1, 8, 14);  add_shift(&team[0], 5, 8, 14);\n    add_shift(&team[0], 2, 12, 18); add_shift(&team[0], 3, 12, 18);\n    add_shift(&team[1], 0, 12, 18); add_shift(&team[1], 1, 12, 18); add_shift(&team[1], 5, 14, 21);\n    add_shift(&team[1], 6, 10, 17);\n    add_shift(&team[2], 4, 9, 17);  add_shift(&team[2], 6, 13, 21);\n    printf(\"%s %dh, %s %dh, %s %dh\\n\", team[0].name, hours_week(&team[0]), team[1].name, hours_week(&team[1]), team[2].name, hours_week(&team[2]));\n    int show[] = {0, 1, 5};\n    const char *names[] = {\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"};\n    for (int i = 0; i < 3; i++) {\n        printf(\"%s \", names[show[i]]);\n        print_day(coverage(team, 3, show[i]), 8, 21);\n    }\n    uint32_t open_hours = range_mask(8, 21);\n    printf(\"Gaps Mon: %dh\\n\", popcount(open_hours & ~coverage(team, 3, 0)));\n    printf(\"Ana+Ben overlap Mon: %dh\\n\", popcount(overlap(&team[0], &team[1], 0)));\n    return 0;\n}",
"ck": "assert(/typedef\\s+struct\\s*\\{[^}]*uint32_t\\s+days\\s*\\[\\s*7\\s*\\][^}]*\\}\\s*Staff/.test(code), \"Define Staff with uint32_t days[7].\");\nassert(/uint32_t\\s+range_mask\\s*\\(\\s*int\\s+start\\s*,\\s*int\\s+end\\s*\\)/.test(code) && /<</.test(code), \"Write range_mask with shifts.\");\nassert(/assert\\s*\\(/.test(code), \"Assert valid ranges in add_shift.\");\nassert(/\\|=/.test(code) && /&/.test(code.slice(code.indexOf(\"overlap\"))), \"Set bits with |= and intersect with &.\");\nassert(out.trim() === \"Ana 30h, Ben 26h, Cy 16h\\nMon ##########...\\nTue ##########...\\nSat #############\\nGaps Mon: 3h\\nAna+Ben overlap Mon: 2h\", \"Check the output line by line.\");",
"h": "coverage: uint32_t c = 0; for (int i = 0; i < n; i++) c |= all[i].days[day]; return c;",
"s": "#include <stdio.h>\n#include <stdint.h>\n#include <string.h>\n#include <assert.h>\n\ntypedef struct {\n    char name[12];\n    uint32_t days[7];\n} Staff;\n\nuint32_t range_mask(int start, int end) {\n    assert(start >= 0 && start < end && end <= 24);\n    return ((1u << (end - start)) - 1u) << start;\n}\n\nvoid add_shift(Staff *s, int day, int start, int end) {\n    assert(s != NULL);\n    assert(day >= 0 && day < 7);\n    s->days[day] |= range_mask(start, end);\n}\n\nint popcount(uint32_t x) {\n    int n = 0;\n    while (x) {\n        x &= x - 1;\n        n++;\n    }\n    return n;\n}\n\nint hours_week(const Staff *s) {\n    int total = 0;\n    for (int d = 0; d < 7; d++) total += popcount(s->days[d]);\n    return total;\n}\n\nuint32_t coverage(const Staff *all, int n, int day) {\n    uint32_t c = 0;\n    for (int i = 0; i < n; i++) c |= all[i].days[day];\n    return c;\n}\n\nuint32_t overlap(const Staff *a, const Staff *b, int day) {\n    return a->days[day] & b->days[day];\n}\n\nvoid print_day(uint32_t bits, int open, int close) {\n    for (int h = open; h < close; h++) putchar((bits >> h) & 1u ? '#' : '.');\n    putchar('\\n');\n}\n\nint main(void) {\n    Staff team[3] = {{\"Ana\", {0}}, {\"Ben\", {0}}, {\"Cy\", {0}}};\n    add_shift(&team[0], 0, 8, 14);  add_shift(&team[0], 1, 8, 14);  add_shift(&team[0], 5, 8, 14);\n    add_shift(&team[0], 2, 12, 18); add_shift(&team[0], 3, 12, 18);\n    add_shift(&team[1], 0, 12, 18); add_shift(&team[1], 1, 12, 18); add_shift(&team[1], 5, 14, 21);\n    add_shift(&team[1], 6, 10, 17);\n    add_shift(&team[2], 4, 9, 17);  add_shift(&team[2], 6, 13, 21);\n    printf(\"%s %dh, %s %dh, %s %dh\\n\", team[0].name, hours_week(&team[0]), team[1].name, hours_week(&team[1]), team[2].name, hours_week(&team[2]));\n    int show[] = {0, 1, 5};\n    const char *names[] = {\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"};\n    for (int i = 0; i < 3; i++) {\n        printf(\"%s \", names[show[i]]);\n        print_day(coverage(team, 3, show[i]), 8, 21);\n    }\n    uint32_t open_hours = range_mask(8, 21);\n    printf(\"Gaps Mon: %dh\\n\", popcount(open_hours & ~coverage(team, 3, 0)));\n    printf(\"Ana+Ben overlap Mon: %dh\\n\", popcount(overlap(&team[0], &team[1], 0)));\n    return 0;\n}",
"deeper": "<p>A whole employee's week fits in 28 bytes, and \"who's working at 3pm on Saturday?\" or \"where are the gaps?\" become single AND/OR operations. Bitmaps power database indexes (bitmap indexes), memory allocators, Bloom filters and file systems' free-block maps.</p>\n<p><code>range_mask(0, 32)</code> would shift by 32, which is undefined; the assert limiting end to 24 keeps us safe, and a general version would special-case a full mask.</p>\n<p>Real scheduling also needs half-hours, breaks and labour rules (minimum rest between shifts, maximum weekly hours), but the bitmap core scales: 48 half-hour slots fit in a <code>uint64_t</code>.</p>",
"terms": [
[
"bitmap",
"An array of bits, one per item or time slot."
],
[
"coverage",
"The union (OR) of everyone's working hours."
],
[
"overlap",
"The intersection (AND) of two schedules."
],
[
"Bloom filter",
"A bitmap-based structure for fast probable membership tests."
]
],
"mistakes": [
"Shifting by 32 or more.",
"Off-by-one: end is exclusive.",
"Using signed types for bitmaps."
],
"recap": [
"One bit per hour; one word per day.",
"OR for coverage, AND for overlap, ~ for gaps.",
"popcount for hours.",
"Assert ranges before shifting."
],
"mac": "<p>On your Mac, compile with <code>-fsanitize=undefined</code> and call <code>range_mask(0, 32)</code> with the assert removed to see UBSan report the invalid shift. Then add a <code>-DDEBUG</code> build that prints each shift as it's added.</p>",
"qs": [
{
"q": "What's range_mask(8, 14) as a count of set bits?",
"w": "Hours 8 to 13.",
"a": "6"
},
{
"q": "Which operation finds hours that anyone covers?",
"w": "Union.",
"o": [
"OR",
"AND",
"XOR"
],
"a": 0
},
{
"q": "How many hours is the store open each day (8 to 21)?",
"w": "21 − 8.",
"a": "13"
},
{
"q": "Which operation finds hours both Ana and Ben work?",
"w": "Intersection.",
"o": [
"AND",
"OR",
"NOT"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Bits 2, 3, 4: 4 + 8 + 16.",
"p": 1,
"c": "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint32_t m = ((1u << 3) - 1u) << 2;\n    printf(\"%u\\n\", m);\n    return 0;\n}",
"a": "28"
},
{
"q": "Why does range_mask assert end <= 24?",
"w": "Shifting by 32 is undefined.",
"o": [
"To keep shifts below the 32-bit width and hours valid",
"Because days have 24 hours only for printing",
"It's required by uint32_t"
],
"a": 0
}
],
"exOut": ".####..  (hours 8..14, working 9-13)"
}
],
"predict": [
{
"c": "#include <stdio.h>\nint main(void) {\n    unsigned x = 0xF0;\n    printf(\"%u %u\\n\", x & 0x3C, x | 0x0F);\n    return 0;\n}",
"o": [
"48 255",
"60 255"
],
"a": "48 255",
"why": "11110000 & 00111100 = 00110000."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    unsigned a = 6, b = 3;\n    a ^= b; b ^= a; a ^= b;\n    printf(\"%u %u\\n\", a, b);\n    return 0;\n}",
"o": [
"3 6",
"6 3"
],
"a": "3 6",
"why": "The XOR swap."
},
{
"c": "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t x = 0x80;\n    x <<= 1;\n    printf(\"%u\\n\", x);\n    return 0;\n}",
"o": [
"0",
"256"
],
"a": "0",
"why": "The bit falls off the 8-bit value."
},
{
"c": "#include <stdio.h>\n#define MUL(a, b) a * b\nint main(void) {\n    printf(\"%d\\n\", MUL(1 + 2, 3 + 4));\n    return 0;\n}",
"o": [
"11",
"21"
],
"a": "11",
"why": "1 + 2 * 3 + 4."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d %d\\n\", 7 >> 1, -8 / 2);\n    return 0;\n}",
"o": [
"3 -4",
"3 -3"
],
"a": "3 -4",
"why": "Right shift halves (rounding down for non-negative values)."
},
{
"c": "#include <stdio.h>\n#include <limits.h>\nint main(void) {\n    unsigned u = UINT_MAX;\n    printf(\"%u\\n\", u + 2);\n    return 0;\n}",
"o": [
"1",
"0"
],
"a": "1",
"why": "Unsigned wraps modulo 2^32."
},
{
"c": "#include <stdio.h>\n#define STR(x) #x\n#define XSTR(x) STR(x)\n#define VERSION 3\nint main(void) {\n    printf(\"%s %s\\n\", STR(VERSION), XSTR(VERSION));\n    return 0;\n}",
"o": [
"VERSION 3",
"3 3"
],
"a": "VERSION 3",
"why": "XSTR expands the argument before stringifying."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    unsigned flags = 0;\n    flags |= 1u << 2;\n    flags |= 1u << 2;\n    printf(\"%u\\n\", flags);\n    return 0;\n}",
"o": [
"4",
"8"
],
"a": "4",
"why": "Setting a bit twice changes nothing."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int x = 10;\n#ifdef VERBOSE\n    x *= 2;\n#endif\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"o": [
"10",
"20"
],
"a": "10",
"why": "VERBOSE isn't defined."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    unsigned char c = 0xAB;\n    printf(\"%x %x\\n\", c >> 4, c & 0xF);\n    return 0;\n}",
"o": [
"a b",
"b a"
],
"a": "a b",
"why": "The high and low nibbles."
}
],
"bugs": [
{
"c": "#include <stdio.h>\nint main(void) {\n    unsigned perms = 0x4;\n    if (perms & 0x4 == 0x4) printf(\"can refund\\n\");\n    else printf(\"no refund\\n\");\n    return 0;\n}",
"o": "can refund",
"tip": "== binds tighter than &, so this is perms & (0x4 == 0x4) = perms & 1. Parenthesise.",
"fix": "#include <stdio.h>\nint main(void) {\n    unsigned perms = 0x4;\n    if ((perms & 0x4) == 0x4) printf(\"can refund\\n\");\n    else printf(\"no refund\\n\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    unsigned flags = 0xF;\n    flags &= 1u << 1;\n    printf(\"0x%x\\n\", flags);\n    return 0;\n}",
"o": "0xd",
"tip": "Clearing a bit needs the inverted mask: flags &= ~(1u << 1).",
"fix": "#include <stdio.h>\nint main(void) {\n    unsigned flags = 0xF;\n    flags &= ~(1u << 1);\n    printf(\"0x%x\\n\", flags);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#define SQUARE(x) x * x\nint main(void) {\n    int side = 3;\n    printf(\"%d\\n\", SQUARE(side + 1));\n    return 0;\n}",
"o": "16",
"tip": "The macro expands to side + 1 * side + 1. Parenthesise, or use a static inline function.",
"fix": "#include <stdio.h>\nstatic inline int square(int x) { return x * x; }\nint main(void) {\n    int side = 3;\n    printf(\"%d\\n\", square(side + 1));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int has_coupon = 2;\n    int is_member = 1;\n    if (has_coupon & is_member) printf(\"discount\\n\");\n    else printf(\"full price\\n\");\n    return 0;\n}",
"o": "discount",
"tip": "& is bitwise: 2 & 1 is 0. Use && for logical AND.",
"fix": "#include <stdio.h>\nint main(void) {\n    int has_coupon = 2;\n    int is_member = 1;\n    if (has_coupon && is_member) printf(\"discount\\n\");\n    else printf(\"full price\\n\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <limits.h>\nint main(void) {\n    int a = INT_MAX, b = 10;\n    long long total = a + b;\n    printf(\"%lld\\n\", total);\n    return 0;\n}",
"o": "2147483657",
"tip": "a + b overflows as int before widening. Convert first: (long long) a + b.",
"fix": "#include <stdio.h>\n#include <limits.h>\nint main(void) {\n    int a = INT_MAX, b = 10;\n    long long total = (long long) a + b;\n    printf(\"%lld\\n\", total);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int balance = -5;\n    unsigned limit = 10;\n    if (balance < limit) printf(\"under limit\\n\");\n    else printf(\"over limit\\n\");\n    return 0;\n}",
"o": "under limit",
"tip": "balance converts to a huge unsigned value. Compare as signed (cast limit to int).",
"fix": "#include <stdio.h>\nint main(void) {\n    int balance = -5;\n    unsigned limit = 10;\n    if (balance < (int) limit) printf(\"under limit\\n\");\n    else printf(\"over limit\\n\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#define LOG_AND_COUNT(msg) printf(\"%s\\n\", msg); count++\nint main(void) {\n    int count = 0;\n    int urgent = 0;\n    if (urgent) LOG_AND_COUNT(\"urgent order\");\n    printf(\"count %d\\n\", count);\n    return 0;\n}",
"o": "count 0",
"tip": "Only the printf is inside the if; count++ always runs. Wrap the macro in do { ... } while (0).",
"fix": "#include <stdio.h>\n#define LOG_AND_COUNT(msg) do { printf(\"%s\\n\", msg); count++; } while (0)\nint main(void) {\n    int count = 0;\n    int urgent = 0;\n    if (urgent) LOG_AND_COUNT(\"urgent order\");\n    printf(\"count %d\\n\", count);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t r = 200, g = 100, b = 50;\n    uint32_t color = r << 16 | g << 8 | b;\n    printf(\"0x%06x %u\\n\", color, (color >> 8) & 0xF);\n    return 0;\n}",
"o": "0xc86432 100",
"tip": "The green channel needs an 8-bit mask, 0xFF, not 0xF.",
"fix": "#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t r = 200, g = 100, b = 50;\n    uint32_t color = (uint32_t) r << 16 | (uint32_t) g << 8 | b;\n    printf(\"0x%06x %u\\n\", color, (color >> 8) & 0xFF);\n    return 0;\n}"
}
]
});
