/* generated from course-src/go/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Structs, pointers and methods",
"blurb": "Modelling data the Go way: structs and struct literals, pointers and when to use them, methods with value and pointer receivers, constructor functions and useful zero values, embedding for composition, and visibility and package design, ending with a loyalty-points account.",
"lessons": [
{
"t": "Structs",
"m": 12,
"b": "<p>A <strong>struct</strong> groups named fields into one type:</p>\n<pre><code>type Order struct {\n\tID     int\n\tDriver string\n\tCents  int\n\tTags   []string\n}\n\no := Order{ID: 7, Driver: \"Ana\", Cents: 2450}   // named fields (preferred)\no.Cents += 100\np := Order{8, \"Ben\", 990, nil}                   // positional: all fields, in order\nvar empty Order                                  // every field at its zero value</code></pre>\n<ul><li>Fields you omit in a literal get their zero values.</li><li>Structs are values: assignment and passing to functions copy every field (slices and maps inside still share their data).</li><li>Structs whose fields are all comparable can be compared with <code>==</code> and used as map keys.</li><li>Anonymous structs (<code>struct{ X, Y int }{1, 2}</code>) are handy for one-off groupings and test tables.</li><li><code>%+v</code> prints field names; <code>%#v</code> prints Go syntax.</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\ntype Order struct {\n\tID     int\n\tDriver string\n\tCents  int\n\tTags   []string\n}\n\ntype Point struct{ X, Y int }\n\nfunc main() {\n\to := Order{ID: 7, Driver: \"Ana\", Cents: 2450}\n\to.Cents += 100\n\tfmt.Printf(\"%v\\n%+v\\n\", o, o)\n\tcopyO := o\n\tcopyO.Driver = \"Ben\"\n\tfmt.Println(o.Driver, copyO.Driver)\n\tvar empty Order\n\tfmt.Printf(\"%q %d %v\\n\", empty.Driver, empty.Cents, empty.Tags == nil)\n\tvisits := map[Point]int{{1, 2}: 3}\n\tvisits[Point{1, 2}]++\n\tfmt.Println(visits[Point{1, 2}], Point{1, 2} == Point{1, 2})\n\ttests := []struct {\n\t\tin   int\n\t\twant string\n\t}{{1, \"one\"}, {2, \"two\"}}\n\tfmt.Println(len(tests), tests[1].want)\n}",
"task": "<p>Define <code>type Shift struct { Worker string; Day string; Minutes int; Tips int }</code>. Create a slice of four shifts using named-field literals: Ana Mon 480 min 1250 tips, Ben Mon 300 min 0 (omit the Tips field), Ana Tue 510 min 875, Cy Wed 420 min 2100. Sum minutes and tips per worker in a <code>map[string]Shift</code> (accumulating into a struct value: read it, change it, store it back), and print the workers alphabetically with <code>%+v</code>. Expected:</p>\n<pre><code>{Worker:Ana Day: Minutes:990 Tips:2125}\n{Worker:Ben Day: Minutes:300 Tips:0}\n{Worker:Cy Day: Minutes:420 Tips:2100}</code></pre>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/type\\s+Shift\\s+struct/.test(code), \"Define the Shift struct.\");\nassert(/Worker:\\s*\"Ben\"/.test(code), \"Use named-field literals.\");\nassert(/map\\[string\\]Shift/.test(code), \"Accumulate in a map[string]Shift.\");\nassert(out.trim() === \"{Worker:Ana Day: Minutes:990 Tips:2125}\\n{Worker:Ben Day: Minutes:300 Tips:0}\\n{Worker:Cy Day: Minutes:420 Tips:2100}\", \"Check the three lines.\");",
"h": "t := totals[s.Worker]; t.Worker = s.Worker; t.Minutes += s.Minutes; t.Tips += s.Tips; totals[s.Worker] = t",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype Shift struct {\n\tWorker  string\n\tDay     string\n\tMinutes int\n\tTips    int\n}\n\nfunc main() {\n\tshifts := []Shift{\n\t\t{Worker: \"Ana\", Day: \"Mon\", Minutes: 480, Tips: 1250},\n\t\t{Worker: \"Ben\", Day: \"Mon\", Minutes: 300},\n\t\t{Worker: \"Ana\", Day: \"Tue\", Minutes: 510, Tips: 875},\n\t\t{Worker: \"Cy\", Day: \"Wed\", Minutes: 420, Tips: 2100},\n\t}\n\ttotals := map[string]Shift{}\n\tfor _, s := range shifts {\n\t\tt := totals[s.Worker]\n\t\tt.Worker = s.Worker\n\t\tt.Minutes += s.Minutes\n\t\tt.Tips += s.Tips\n\t\ttotals[s.Worker] = t\n\t}\n\tnames := make([]string, 0, len(totals))\n\tfor n := range totals {\n\t\tnames = append(names, n)\n\t}\n\tslices.Sort(names)\n\tfor _, n := range names {\n\t\tfmt.Printf(\"%+v\\n\", totals[n])\n\t}\n}",
"deeper": "<p>You can't write <code>totals[name].Minutes += 5</code>: map elements aren't addressable, because the map may move them when it grows. The read-modify-store pattern, or a <code>map[string]*Shift</code> of pointers, solves it.</p>\n<p>Field order affects memory layout: the compiler aligns fields, so ordering from largest to smallest can shrink a struct. It only matters for very large numbers of values.</p>",
"terms": [
[
"struct",
"A type grouping named fields."
],
[
"struct literal",
"A value written as Type{Field: value, ...}."
],
[
"anonymous struct",
"A struct type used without a name."
],
[
"addressable",
"Something whose address can be taken; map elements aren't."
]
],
"mistakes": [
"Positional literals that break when a field is added.",
"Modifying a copy of a struct and expecting the original to change.",
"totals[k].Field = v (doesn't compile)."
],
"recap": [
"type T struct { ... }.",
"Named-field literals; omitted fields are zero.",
"Structs copy on assignment.",
"Comparable structs work as map keys."
],
"qs": [
{
"q": "What's printed?",
"w": "Structs copy.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype P struct{ X, Y int }\n\nfunc main() {\n\ta := P{1, 2}\n\tb := a\n\tb.X = 9\n\tfmt.Println(a.X, b.X)\n}",
"a": "1 9"
},
{
"q": "What do omitted fields in a named-field literal get?",
"w": "Zero values.",
"o": [
"Their zero values",
"Random values",
"A compile error"
],
"a": 0
},
{
"q": "What's printed?",
"w": "%+v shows field names.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Item struct {\n\tName string\n\tQty  int\n}\n\nfunc main() {\n\tfmt.Printf(\"%+v\\n\", Item{Name: \"oats\"})\n}",
"a": "{Name:oats Qty:0}"
},
{
"q": "Can a struct with only int and string fields be a map key?",
"w": "All fields comparable.",
"o": [
"Yes, it's comparable",
"No, structs can't be keys"
],
"a": 0
},
{
"q": "Why doesn't m[\"a\"].Count++ compile for a map of structs?",
"w": "Read, modify, store.",
"o": [
"Map elements aren't addressable",
"Count must be exported",
"++ doesn't work on fields"
],
"a": 0
},
{
"q": "What's printed?",
"w": "An anonymous struct.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tp := struct{ Name string }{\"Ana\"}\n\tfmt.Println(p.Name)\n}",
"a": "Ana"
}
],
"exOut": "{7 Ana 2550 []}\n{ID:7 Driver:Ana Cents:2550 Tags:[]}\nAna Ben\n\"\" 0 true\n4 true\n2 two"
},
{
"t": "Pointers",
"m": 14,
"b": "<p>A <strong>pointer</strong> holds the address of a value. <code>&amp;x</code> takes the address; <code>*p</code> reads or writes the value it points to:</p>\n<pre><code>count := 5\np := &amp;count        // p has type *int\n*p = 7             // count is now 7\n\nfunc addTip(o *Order, cents int) { o.Cents += cents }   // modifies the caller's Order\naddTip(&amp;order, 200)</code></pre>\n<ul><li>Use pointers to let a function modify the caller's value, or to avoid copying a large struct.</li><li>Field access auto-dereferences: <code>o.Cents</code> works on an <code>*Order</code>, no <code>-&gt;</code> needed.</li><li>The zero value of a pointer is <code>nil</code>; dereferencing nil panics.</li><li><code>new(T)</code> allocates a zero T and returns <code>*T</code>; <code>&amp;Order{...}</code> is more common.</li><li>Go has <strong>no pointer arithmetic</strong>, and returning a pointer to a local variable is safe: the garbage collector keeps it alive (escape analysis moves it to the heap).</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\ntype Order struct {\n\tID    int\n\tCents int\n}\n\nfunc addTip(o *Order, cents int) { o.Cents += cents }\nfunc addTipCopy(o Order, cents int) { o.Cents += cents }\n\nfunc newOrder(id int) *Order {\n\to := Order{ID: id}\n\treturn &o\n}\n\nfunc main() {\n\tcount := 5\n\tp := &count\n\t*p = 7\n\tfmt.Println(count, *p, p != nil)\n\n\to := Order{ID: 1, Cents: 1000}\n\taddTipCopy(o, 200)\n\tfmt.Println(o.Cents)\n\taddTip(&o, 200)\n\tfmt.Println(o.Cents)\n\n\tq := newOrder(42)\n\tq.Cents = 999\n\tfmt.Println(q.ID, q.Cents, (*q).Cents)\n\n\tvar missing *Order\n\tfmt.Println(missing == nil)\n\tn := new(int)\n\t*n += 3\n\tfmt.Println(*n)\n}",
"task": "<p>Write <code>func restock(stock map[string]int, sku string, qty int)</code> (no pointer needed: maps already share), <code>func applyRaise(w *Worker, percent int)</code> raising <code>w.CentsPerHour</code> by the percent (rounded half up), and <code>func findWorker(team []Worker, name string) *Worker</code> returning a pointer into the slice (<code>&amp;team[i]</code>) or <code>nil</code>. Give Ana a 4% raise through findWorker so the slice element changes, then print <code>Ana 1924</code>, <code>Zed found: false</code>, and <code>oats 15</code> after restocking 10 onto 5.</p>",
"st": "package main\n\nimport \"fmt\"\n\ntype Worker struct {\n\tName         string\n\tCentsPerHour int\n}\n\nfunc main() {\n\tteam := []Worker{{\"Ben\", 1800}, {\"Ana\", 1850}}\n\tstock := map[string]int{\"oats\": 5}\n\n}",
"ck": "assert(/func\\s+applyRaise\\s*\\(\\s*w\\s+\\*Worker/.test(code), \"applyRaise takes a *Worker.\");\nassert(/func\\s+findWorker\\s*\\([^)]*\\)\\s*\\*Worker/.test(code), \"findWorker returns *Worker.\");\nassert(/&team\\[i\\]/.test(code), \"Return &team[i] so the slice element is modified.\");\nassert(out.trim() === \"Ana 1924\\nZed found: false\\noats 15\", \"Check the three lines.\");",
"h": "for i := range team { if team[i].Name == name { return &team[i] } }; return nil",
"s": "package main\n\nimport \"fmt\"\n\ntype Worker struct {\n\tName         string\n\tCentsPerHour int\n}\n\nfunc restock(stock map[string]int, sku string, qty int) { stock[sku] += qty }\n\nfunc applyRaise(w *Worker, percent int) {\n\tw.CentsPerHour = (w.CentsPerHour*(100+percent) + 50) / 100\n}\n\nfunc findWorker(team []Worker, name string) *Worker {\n\tfor i := range team {\n\t\tif team[i].Name == name {\n\t\t\treturn &team[i]\n\t\t}\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tteam := []Worker{{\"Ben\", 1800}, {\"Ana\", 1850}}\n\tstock := map[string]int{\"oats\": 5}\n\tif w := findWorker(team, \"Ana\"); w != nil {\n\t\tapplyRaise(w, 4)\n\t}\n\tfmt.Println(team[1].Name, team[1].CentsPerHour)\n\tfmt.Println(\"Zed found:\", findWorker(team, \"Zed\") != nil)\n\trestock(stock, \"oats\", 10)\n\tfmt.Println(\"oats\", stock[\"oats\"])\n}",
"deeper": "<p>1850 × 104 = 192400, + 50 = 192450, / 100 = 1924 (truncated). Writing <code>for _, w := range team { if w.Name == name { return &amp;w } }</code> would return a pointer to the loop's copy, and the raise would never reach the slice: a classic bug.</p>\n<p>A pointer into a slice is invalidated in spirit if the slice is later appended past its capacity: the data moves to a new array, and the old pointer still points at the old one. Keep such pointers short-lived.</p>",
"terms": [
[
"pointer",
"A value holding another value's address (*T)."
],
[
"&",
"The address-of operator."
],
[
"dereference",
"Following a pointer with * to its value."
],
[
"nil pointer",
"A pointer to nothing; dereferencing it panics."
],
[
"escape analysis",
"The compiler's decision to put a value on the heap when it outlives its function."
]
],
"mistakes": [
"Returning &loopVar from a range loop.",
"Dereferencing a nil pointer.",
"Pointers to maps or slices when the value already shares."
],
"recap": [
"&x address, *p value.",
"Pointers let functions modify the caller's data.",
"Auto-dereference for fields.",
"No pointer arithmetic; GC keeps targets alive."
],
"qs": [
{
"q": "What's printed?",
"w": "Modified through the pointer.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc double(n *int) { *n *= 2 }\n\nfunc main() {\n\tx := 4\n\tdouble(&x)\n\tfmt.Println(x)\n}",
"a": "8"
},
{
"q": "What happens when you dereference a nil pointer?",
"w": "A clear run-time error.",
"o": [
"A panic",
"It returns zero",
"Undefined behaviour like C"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Both point to one value.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype C struct{ N int }\n\nfunc main() {\n\tp := &C{N: 1}\n\tq := p\n\tq.N = 5\n\tfmt.Println(p.N)\n}",
"a": "5"
},
{
"q": "Is returning a pointer to a local variable safe in Go?",
"w": "Garbage collection.",
"o": [
"Yes, the value escapes to the heap",
"No, it dangles"
],
"a": 0
},
{
"q": "What's printed?",
"w": "new gives a zeroed value.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tp := new(string)\n\tfmt.Printf(\"%q\\n\", *p)\n}",
"a": "\"\""
},
{
"q": "Does Go have pointer arithmetic?",
"w": "Safer than C.",
"o": [
"No",
"Yes"
],
"a": 0
}
],
"exOut": "7 7 true\n1000\n1200\n42 999 999\ntrue\n3"
},
{
"t": "Methods and receivers",
"m": 14,
"b": "<p>A <strong>method</strong> is a function with a receiver, declared outside the type:</p>\n<pre><code>type Cart struct {\n\titems []Line\n}\n\nfunc (c Cart) Total() int { ... }         // value receiver: gets a copy\nfunc (c *Cart) Add(l Line) {              // pointer receiver: can modify\n\tc.items = append(c.items, l)\n}\n\ncart := Cart{}\ncart.Add(Line{\"oats\", 349, 2})            // Go takes &cart automatically\nfmt.Println(cart.Total())</code></pre>\n<ul><li>Use a <strong>pointer receiver</strong> when the method modifies the receiver, when the struct is large, or for consistency once any method needs one.</li><li>Value receivers suit small, immutable types (a <code>Money</code> or <code>Point</code>).</li><li>You can define methods on any named type in your package, not just structs: <code>type Cents int; func (c Cents) String() string</code>.</li><li>Methods can be used as values: <code>f := cart.Total</code> (bound) or <code>Cart.Total</code> (takes the receiver as first argument).</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\ntype Cents int\n\nfunc (c Cents) String() string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\ntype Line struct {\n\tSKU  string\n\tUnit Cents\n\tQty  int\n}\n\ntype Cart struct{ lines []Line }\n\nfunc (c *Cart) Add(l Line) { c.lines = append(c.lines, l) }\n\nfunc (c Cart) Total() Cents {\n\tvar t Cents\n\tfor _, l := range c.lines {\n\t\tt += l.Unit * Cents(l.Qty)\n\t}\n\treturn t\n}\n\nfunc (c Cart) Broken(l Line) { c.lines = append(c.lines, l) }\n\nfunc main() {\n\tvar cart Cart\n\tcart.Add(Line{\"oats\", 349, 2})\n\tcart.Add(Line{\"tea\", 450, 1})\n\tcart.Broken(Line{\"rice\", 899, 1})\n\tfmt.Println(len(cart.lines), cart.Total())\n\ttotal := cart.Total\n\tfmt.Println(total(), Cents(1999))\n}",
"task": "<p>Model a gift card. Define <code>type GiftCard struct { Code string; balance int }</code> with pointer-receiver methods <code>Load(cents int)</code> and <code>Spend(cents int) bool</code> (false and no change if insufficient), and a value-receiver method <code>Balance() int</code>. Also give <code>type Cents int</code> a <code>String()</code> method formatting <code>$12.50</code>. Load 5000, spend 1250 (true), spend 4000 (false), load 500, then print <code>true false</code> on one line and <code>GC-77 $42.50</code> (convert the balance to Cents and print it with <code>fmt.Println</code>, which calls String automatically).</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcard := GiftCard{Code: \"GC-77\"}\n\n}",
"ck": "assert(/func\\s*\\(\\s*\\w+\\s+\\*GiftCard\\s*\\)\\s*Spend\\s*\\(/.test(code) && /func\\s*\\(\\s*\\w+\\s+\\*GiftCard\\s*\\)\\s*Load\\s*\\(/.test(code), \"Load and Spend need pointer receivers.\");\nassert(/func\\s*\\(\\s*\\w+\\s+GiftCard\\s*\\)\\s*Balance\\s*\\(/.test(code), \"Balance uses a value receiver.\");\nassert(/func\\s*\\(\\s*\\w+\\s+Cents\\s*\\)\\s*String\\s*\\(\\s*\\)\\s*string/.test(code), \"Give Cents a String() method.\");\nassert(out.trim() === \"true false\\nGC-77 $42.50\", \"Check both lines.\");",
"h": "func (g *GiftCard) Spend(c int) bool { if c > g.balance { return false }; g.balance -= c; return true }",
"s": "package main\n\nimport \"fmt\"\n\ntype Cents int\n\nfunc (c Cents) String() string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\ntype GiftCard struct {\n\tCode    string\n\tbalance int\n}\n\nfunc (g *GiftCard) Load(cents int) { g.balance += cents }\n\nfunc (g *GiftCard) Spend(cents int) bool {\n\tif cents > g.balance {\n\t\treturn false\n\t}\n\tg.balance -= cents\n\treturn true\n}\n\nfunc (g GiftCard) Balance() int { return g.balance }\n\nfunc main() {\n\tcard := GiftCard{Code: \"GC-77\"}\n\tcard.Load(5000)\n\tok1 := card.Spend(1250)\n\tok2 := card.Spend(4000)\n\tcard.Load(500)\n\tfmt.Println(ok1, ok2)\n\tfmt.Println(card.Code, Cents(card.Balance()))\n}",
"deeper": "<p>5000 − 1250 = 3750; the 4000 spend fails; + 500 = 4250, printed as $42.50 by the String method. <code>fmt</code> checks whether a value has <code>String() string</code> (the <code>fmt.Stringer</code> interface) and uses it for <code>%v</code> and Println.</p>\n<p>Mixing receiver kinds on one type is legal but discouraged: the Go style guides recommend picking pointer receivers for all methods once any one needs it, so the type's method set is predictable (this matters for interfaces in Level 3).</p>",
"terms": [
[
"method",
"A function with a receiver, called as value.Method()."
],
[
"receiver",
"The value a method operates on."
],
[
"pointer receiver",
"A *T receiver, allowing the method to modify the value."
],
[
"method value",
"A method bound to a specific receiver, usable as a function."
]
],
"mistakes": [
"Value receivers on methods that modify (changes are lost).",
"Mixing receiver kinds inconsistently.",
"Infinite recursion by calling fmt.Sprint(c) inside c's own String method."
],
"recap": [
"func (r T) M() and func (r *T) M().",
"Pointer receivers modify; value receivers copy.",
"Methods on any named type.",
"String() for custom printing."
],
"qs": [
{
"q": "What's printed?",
"w": "The value-receiver increment is lost.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Counter struct{ n int }\n\nfunc (c Counter) IncV() { c.n++ }\nfunc (c *Counter) IncP() { c.n++ }\n\nfunc main() {\n\tvar c Counter\n\tc.IncV()\n\tc.IncP()\n\tc.IncP()\n\tfmt.Println(c.n)\n}",
"a": "2"
},
{
"q": "When should a method use a pointer receiver?",
"w": "And then for consistency.",
"o": [
"When it modifies the receiver or the type is large",
"Never, values are always better",
"Only for String()"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Methods on a non-struct type.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Temp float64\n\nfunc (t Temp) F() Temp { return t*9/5 + 32 }\n\nfunc main() {\n\tfmt.Println(Temp(100).F())\n}",
"a": "212"
},
{
"q": "Can you call a pointer-receiver method on an addressable value variable?",
"w": "v.M() works.",
"o": [
"Yes, Go takes its address automatically",
"No, you must write (&v).M()"
],
"a": 0
},
{
"q": "What's printed?",
"w": "fmt uses String().",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype ID int\n\nfunc (i ID) String() string { return fmt.Sprintf(\"#%03d\", int(i)) }\n\nfunc main() {\n\tfmt.Println(ID(7))\n}",
"a": "#007"
},
{
"q": "Which interface does a type satisfy by having String() string?",
"w": "Used by fmt.",
"a": [
"fmt.Stringer",
"Stringer"
]
}
],
"exOut": "2 $11.48\n$11.48 $19.99"
},
{
"t": "Constructors and useful zero values",
"m": 12,
"b": "<p>Go has no constructors. By convention a function <code>NewThing(...)</code> returns a ready value, often a pointer, and validates its inputs:</p>\n<pre><code>func NewAccount(owner string, limit int) (*Account, error) {\n\tif owner == \"\" {\n\t\treturn nil, errors.New(\"owner required\")\n\t}\n\treturn &amp;Account{owner: owner, limit: limit, history: make([]int, 0, 16)}, nil\n}</code></pre>\n<ul><li>Better still, design types so the <strong>zero value is useful</strong>: <code>bytes.Buffer</code>, <code>strings.Builder</code>, <code>sync.Mutex</code> and <code>sync.WaitGroup</code> all work without initialisation. Lazily create maps on first use.</li><li>Keep fields unexported (lowercase) when invariants must hold, and expose methods instead; then the only way to get a value that breaks the rules is the zero value, so make that valid too.</li><li>Many constructors take an options struct (<code>NewServer(Config{Port: 8080})</code>) or functional options when there are many optional settings.</li></ul>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype Tally struct {\n\tcounts map[string]int\n}\n\nfunc (t *Tally) Add(key string) {\n\tif t.counts == nil {\n\t\tt.counts = make(map[string]int)\n\t}\n\tt.counts[key]++\n}\n\nfunc (t *Tally) Get(key string) int { return t.counts[key] }\n\ntype Account struct {\n\towner   string\n\tlimit   int\n\tbalance int\n}\n\nfunc NewAccount(owner string, limit int) (*Account, error) {\n\tif owner == \"\" {\n\t\treturn nil, errors.New(\"owner required\")\n\t}\n\tif limit < 0 {\n\t\treturn nil, fmt.Errorf(\"limit %d must not be negative\", limit)\n\t}\n\treturn &Account{owner: owner, limit: limit}, nil\n}\n\nfunc main() {\n\tvar t Tally\n\tt.Add(\"oats\")\n\tt.Add(\"oats\")\n\tfmt.Println(t.Get(\"oats\"), t.Get(\"tea\"))\n\ta, err := NewAccount(\"Nigel\", 5000)\n\tfmt.Println(a.owner, err)\n\t_, err = NewAccount(\"\", 10)\n\tfmt.Println(err)\n\t_, err = NewAccount(\"Ana\", -1)\n\tfmt.Println(err)\n}",
"task": "<p>Write a <code>RateLimiter</code> whose zero value is unusable but whose constructor validates: <code>func NewRateLimiter(maxPerMinute int) (*RateLimiter, error)</code> returning an error <code>\"maxPerMinute must be positive\"</code> for values ≤ 0. Method <code>Allow(minute int) bool</code> counts requests per minute (a map created in the constructor) and allows up to the max per minute. Also write <code>type Log struct { lines []string }</code> whose zero value works, with <code>Add(format string, args ...any)</code> using <code>fmt.Sprintf(format, args...)</code> and <code>Len() int</code>. Simulate 5 requests at minute 1 and 1 at minute 2 with max 3, logging each result as <code>m1 #1 allowed</code> or <code>... denied</code>; print the log lines, <code>6 entries</code>, then the constructor error for 0.</p>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/func\\s+NewRateLimiter\\s*\\(\\s*maxPerMinute\\s+int\\s*\\)\\s*\\(\\s*\\*RateLimiter\\s*,\\s*error\\s*\\)/.test(code), \"Write NewRateLimiter(maxPerMinute int) (*RateLimiter, error).\");\nassert(/args\\s+\\.\\.\\.any/.test(code) && /args\\.\\.\\./.test(code), \"Log.Add takes args ...any and forwards args....\");\nassert(/var\\s+\\w+\\s+Log\\b/.test(code), \"Use a zero-value Log (var log Log).\");\nassert(out.trim() === \"m1 #1 allowed\\nm1 #2 allowed\\nm1 #3 allowed\\nm1 #4 denied\\nm1 #5 denied\\nm2 #1 allowed\\n6 entries\\nmaxPerMinute must be positive\", \"Check the output.\");",
"h": "func (r *RateLimiter) Allow(minute int) bool { if r.counts[minute] >= r.max { return false }; r.counts[minute]++; return true }",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype RateLimiter struct {\n\tmax    int\n\tcounts map[int]int\n}\n\nfunc NewRateLimiter(maxPerMinute int) (*RateLimiter, error) {\n\tif maxPerMinute <= 0 {\n\t\treturn nil, errors.New(\"maxPerMinute must be positive\")\n\t}\n\treturn &RateLimiter{max: maxPerMinute, counts: make(map[int]int)}, nil\n}\n\nfunc (r *RateLimiter) Allow(minute int) bool {\n\tif r.counts[minute] >= r.max {\n\t\treturn false\n\t}\n\tr.counts[minute]++\n\treturn true\n}\n\ntype Log struct{ lines []string }\n\nfunc (l *Log) Add(format string, args ...any) { l.lines = append(l.lines, fmt.Sprintf(format, args...)) }\nfunc (l *Log) Len() int                       { return len(l.lines) }\n\nfunc main() {\n\trl, err := NewRateLimiter(3)\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tvar log Log\n\trequests := []int{1, 1, 1, 1, 1, 2}\n\tseen := map[int]int{}\n\tfor _, m := range requests {\n\t\tseen[m]++\n\t\tresult := \"denied\"\n\t\tif rl.Allow(m) {\n\t\t\tresult = \"allowed\"\n\t\t}\n\t\tlog.Add(\"m%d #%d %s\", m, seen[m], result)\n\t}\n\tfor _, line := range log.lines {\n\t\tfmt.Println(line)\n\t}\n\tfmt.Println(log.Len(), \"entries\")\n\tif _, err := NewRateLimiter(0); err != nil {\n\t\tfmt.Println(err)\n\t}\n}",
"deeper": "<p><code>any</code> is an alias for <code>interface{}</code>, the empty interface that every type satisfies. Forwarding <code>args...</code> passes the variadic slice through to Sprintf unchanged; writing <code>args</code> without the dots would pass one argument, the slice itself.</p>\n<p>The RateLimiter's zero value would panic on the first Allow (writing to a nil map). That's acceptable only because the type's fields are unexported, so in another package the only way to get one is NewRateLimiter. In the same package, you have to be disciplined.</p>",
"terms": [
[
"constructor function",
"A NewT function returning an initialised T or *T."
],
[
"useful zero value",
"A type that works correctly without explicit initialisation."
],
[
"lazy initialisation",
"Creating internal state (like a map) on first use."
],
[
"any",
"An alias for interface{}, accepting any type."
]
],
"mistakes": [
"Constructors that can't report invalid input.",
"Types whose zero value silently misbehaves.",
"Forgetting ... when forwarding variadic arguments."
],
"recap": [
"NewT(...) (*T, error) for validated construction.",
"Prefer useful zero values.",
"Unexported fields protect invariants.",
"args ...any and args...."
],
"qs": [
{
"q": "What's printed?",
"w": "A useful zero value.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tvar b strings.Builder\n\tb.WriteString(\"ready\")\n\tfmt.Println(b.Len())\n}",
"a": "5"
},
{
"q": "What's the naming convention for a Go constructor of type Account?",
"w": "Package-level function.",
"a": "NewAccount"
},
{
"q": "What's printed?",
"w": "Without ... the slice is one argument.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc count(args ...any) int { return len(args) }\n\nfunc main() {\n\txs := []any{1, \"a\", true}\n\tfmt.Println(count(xs), count(xs...))\n}",
"a": "1 3"
},
{
"q": "Why make a type's zero value useful?",
"w": "Like sync.Mutex.",
"o": [
"Users can declare it and use it without a constructor or nil checks",
"It makes the type faster",
"Go requires it"
],
"a": 0
},
{
"q": "What does any mean?",
"w": "The empty interface.",
"o": [
"An alias for interface{}, satisfied by every type",
"A generic type parameter",
"A dynamic type like Python"
],
"a": 0
},
{
"q": "Which keeps a struct's invariants safe from other packages?",
"w": "Encapsulation via capitalisation.",
"o": [
"Unexported fields with exported methods",
"Exported fields",
"Comments"
],
"a": 0
}
],
"exOut": "2 0\nNigel <nil>\nowner required\nlimit -1 must not be negative"
},
{
"t": "Embedding and composition",
"m": 12,
"b": "<p>Go has no inheritance. Instead, a struct can <strong>embed</strong> another type, and the embedded type's fields and methods are <em>promoted</em>: you can use them as if they were the outer type's own.</p>\n<pre><code>type Person struct{ Name, Phone string }\nfunc (p Person) Contact() string { return p.Name + \" \" + p.Phone }\n\ntype Driver struct {\n\tPerson              // embedded: no field name\n\tVehicle string\n}\n\nd := Driver{Person: Person{\"Ana\", \"555-0101\"}, Vehicle: \"bike\"}\nd.Name                  // promoted field\nd.Contact()             // promoted method\nd.Person.Name           // explicit path still works</code></pre>\n<ul><li>Embedding is composition with convenient access, not an \"is-a\" relationship: a Driver is not a Person, and you can't pass a Driver where a Person is required.</li><li>The outer type can define a method with the same name, which shadows the promoted one; it can still call <code>d.Person.Contact()</code>.</li><li>Embedding a pointer (<code>*Logger</code>) or an interface is also possible.</li><li>A common use: embedding <code>sync.Mutex</code> to get <code>Lock</code>/<code>Unlock</code> on a type (though a named field is clearer for exported types).</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\ntype Person struct{ Name, Phone string }\n\nfunc (p Person) Contact() string { return p.Name + \" \" + p.Phone }\n\ntype Audit struct{ changes []string }\n\nfunc (a *Audit) Record(msg string) { a.changes = append(a.changes, msg) }\nfunc (a *Audit) Count() int       { return len(a.changes) }\n\ntype Driver struct {\n\tPerson\n\tAudit\n\tVehicle string\n}\n\nfunc (d Driver) Contact() string { return d.Person.Contact() + \" (\" + d.Vehicle + \")\" }\n\nfunc main() {\n\td := Driver{Person: Person{\"Ana\", \"555-0101\"}, Vehicle: \"bike\"}\n\tfmt.Println(d.Name, d.Contact())\n\td.Record(\"vehicle checked\")\n\td.Vehicle = \"car\"\n\td.Record(\"vehicle changed to car\")\n\tfmt.Println(d.Count(), d.Person.Contact())\n}",
"task": "<p>Compose a <code>Store</code> from two reusable parts: <code>type Address struct { Street, City string }</code> with method <code>Label() string</code> (<code>\"12 Main St, Oakland\"</code>), and <code>type Hours struct { Open, Close int }</code> with <code>IsOpen(hour int) bool</code> (open ≤ hour &lt; close). Embed both in <code>type Store struct { Name string; Address; Hours }</code>. Give Store its own <code>Label()</code> that returns <code>\"Downtown — 12 Main St, Oakland\"</code> by calling the embedded one. Print <code>d.City</code>, <code>d.Label()</code>, and whether it's open at 7 and at 20 (<code>Oakland</code>, the label, <code>false true</code>) for hours 8 to 21.</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/type\\s+Store\\s+struct\\s*\\{[^}]*\\bAddress\\b[^}]*\\bHours\\b/.test(code.replace(/\\n/g, \" \")), \"Embed Address and Hours in Store.\");\nassert(/s\\.Address\\.Label\\(\\)|\\w+\\.Address\\.Label\\(\\)/.test(code), \"Call the embedded Address.Label() from Store.Label().\");\nassert(out.trim() === \"Oakland\\nDowntown — 12 Main St, Oakland\\nfalse true\", \"Check the three lines.\");",
"h": "func (s Store) Label() string { return s.Name + \" — \" + s.Address.Label() }",
"s": "package main\n\nimport \"fmt\"\n\ntype Address struct{ Street, City string }\n\nfunc (a Address) Label() string { return a.Street + \", \" + a.City }\n\ntype Hours struct{ Open, Close int }\n\nfunc (h Hours) IsOpen(hour int) bool { return h.Open <= hour && hour < h.Close }\n\ntype Store struct {\n\tName string\n\tAddress\n\tHours\n}\n\nfunc (s Store) Label() string { return s.Name + \" — \" + s.Address.Label() }\n\nfunc main() {\n\td := Store{Name: \"Downtown\", Address: Address{\"12 Main St\", \"Oakland\"}, Hours: Hours{8, 21}}\n\tfmt.Println(d.City)\n\tfmt.Println(d.Label())\n\tfmt.Println(d.IsOpen(7), d.IsOpen(20))\n}",
"deeper": "<p>If two embedded types had a field or method with the same name (say both had <code>Label</code>), using <code>d.Label</code> would be ambiguous and fail to compile unless the outer type defines its own. Go resolves names by depth, and ambiguity at the same depth is an error rather than a silent choice.</p>\n<p>\"Favor composition over inheritance\" is advice in every OO language; Go simply doesn't offer inheritance, which avoids fragile base classes and deep hierarchies.</p>",
"terms": [
[
"embedding",
"Including a type in a struct without a field name, promoting its members."
],
[
"promotion",
"Accessing an embedded type's fields and methods directly on the outer type."
],
[
"composition",
"Building types from other types rather than inheriting."
],
[
"shadowing",
"An outer method or field hiding a promoted one with the same name."
]
],
"mistakes": [
"Treating embedding as inheritance (passing the outer type as the inner).",
"Ambiguous promoted names from two embedded types.",
"Embedding just to save typing, exposing internals in an exported API."
],
"recap": [
"Embed a type by naming only its type.",
"Fields and methods are promoted.",
"Outer methods can shadow and delegate.",
"Composition, not inheritance."
],
"qs": [
{
"q": "What's printed?",
"w": "X is promoted.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype A struct{ X int }\ntype B struct {\n\tA\n\tY int\n}\n\nfunc main() {\n\tb := B{A{1}, 2}\n\tfmt.Println(b.X + b.Y)\n}",
"a": "3"
},
{
"q": "Can you pass a Driver (which embeds Person) to a function taking a Person?",
"w": "Composition, not subtyping.",
"o": [
"No, they're different types; pass d.Person",
"Yes, embedding is inheritance"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The outer method shadows.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Base struct{}\n\nfunc (Base) Hi() string { return \"base\" }\n\ntype Outer struct{ Base }\n\nfunc (Outer) Hi() string { return \"outer\" }\n\nfunc main() {\n\to := Outer{}\n\tfmt.Println(o.Hi(), o.Base.Hi())\n}",
"a": "outer base"
},
{
"q": "What happens if two embedded types both have a Label method and you call outer.Label()?",
"w": "No silent choice.",
"o": [
"Compile error: ambiguous selector (unless Outer defines Label)",
"The first embedded one wins",
"The last one wins"
],
"a": 0
},
{
"q": "What's the term for accessing embedded fields directly on the outer struct?",
"w": "Promoted fields and methods.",
"a": [
"promotion",
"promoted"
]
},
{
"q": "Does Go support class inheritance?",
"w": "Composition and interfaces instead.",
"o": [
"No",
"Yes"
],
"a": 0
}
],
"exOut": "Ana Ana 555-0101 (bike)\n2 Ana 555-0101"
},
{
"t": "Packages and visibility",
"m": 12,
"b": "<p>Go code is organised in <strong>packages</strong>: all <code>.go</code> files in one directory form one package. A <strong>module</strong> (defined by <code>go.mod</code>) is a collection of packages versioned together.</p>\n<pre><code>shop/                     module example.com/shop  (go.mod)\n├── go.mod\n├── main.go               package main\n└── inventory/\n    ├── inventory.go      package inventory\n    └── inventory_test.go\n\n// main.go\nimport \"example.com/shop/inventory\"\ninv := inventory.New()\ninv.Receive(\"oats\", 10)   // Receive is exported (capital R)\ninv.stock                 // compile error: unexported</code></pre>\n<ul><li><strong>Capitalised</strong> identifiers (types, functions, fields, methods, constants) are exported from the package; lowercase ones are private to it. That's the whole access-control system.</li><li>Package names are short, lowercase, single words (<code>inventory</code>, not <code>inventoryUtils</code>); callers write <code>inventory.New</code>, so don't repeat the name (<code>inventory.NewInventory</code> stutters).</li><li>An <code>internal/</code> directory restricts importing to the parent module.</li><li>Each package can have <code>func init()</code> functions that run before main (use sparingly).</li><li>Third-party modules: <code>go get github.com/some/module</code>, recorded in go.mod and go.sum.</li></ul>\n<p>In this browser lesson everything is in package main, organised as it would be split.</p>",
"ex": "package main\n\nimport \"fmt\"\n\n// ---- package inventory (inventory/inventory.go) ----\n\ntype Inventory struct {\n\tstock map[string]int\n}\n\nfunc New() *Inventory { return &Inventory{stock: map[string]int{}} }\n\nfunc (i *Inventory) Receive(sku string, qty int) { i.stock[sku] += qty }\n\nfunc (i *Inventory) OnHand(sku string) int { return i.stock[sku] }\n\nfunc (i *Inventory) valid(qty int) bool { return qty > 0 }\n\nfunc (i *Inventory) Sell(sku string, qty int) error {\n\tif !i.valid(qty) || i.stock[sku] < qty {\n\t\treturn fmt.Errorf(\"cannot sell %d %s\", qty, sku)\n\t}\n\ti.stock[sku] -= qty\n\treturn nil\n}\n\n// ---- package main ----\n\nfunc main() {\n\tinv := New()\n\tinv.Receive(\"oats\", 10)\n\tfmt.Println(inv.Sell(\"oats\", 4), inv.OnHand(\"oats\"))\n\tfmt.Println(inv.Sell(\"oats\", 0))\n}",
"task": "<p>Write a small \"package\" API for a price list, organised as if in <code>package pricing</code>: an exported type <code>List</code> with an unexported <code>prices map[string]int</code>, an exported constructor <code>NewList() *List</code>, exported methods <code>Set(sku string, cents int) error</code> (error <code>\"price must be positive\"</code> for cents ≤ 0) and <code>Price(sku string) (int, bool)</code>, and an unexported helper <code>normalize(sku string) string</code> (trim spaces, upper-case) used by both, so <code>\" oats \"</code> and <code>\"OATS\"</code> are the same SKU. Print <code>349 true</code>, <code>0 false</code> for TEA, and the error for setting a price of 0.</p>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tl := NewList()\n\tl.Set(\" oats \", 349)\n\n}",
"ck": "assert(/type\\s+List\\s+struct\\s*\\{\\s*prices\\s+map\\[string\\]int/.test(code.replace(/\\n/g, \" \")), \"List has an unexported prices map.\");\nassert(/func\\s+NewList\\s*\\(\\s*\\)\\s*\\*List/.test(code), \"Write NewList() *List.\");\nassert(/func\\s+normalize\\s*\\(/.test(code), \"Write the unexported normalize helper.\");\nassert(out.trim() === \"349 true\\n0 false\\nprice must be positive\", \"Check the three lines.\");",
"h": "func normalize(sku string) string { return strings.ToUpper(strings.TrimSpace(sku)) }",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype List struct {\n\tprices map[string]int\n}\n\nfunc NewList() *List { return &List{prices: map[string]int{}} }\n\nfunc normalize(sku string) string { return strings.ToUpper(strings.TrimSpace(sku)) }\n\nfunc (l *List) Set(sku string, cents int) error {\n\tif cents <= 0 {\n\t\treturn errors.New(\"price must be positive\")\n\t}\n\tl.prices[normalize(sku)] = cents\n\treturn nil\n}\n\nfunc (l *List) Price(sku string) (int, bool) {\n\tp, ok := l.prices[normalize(sku)]\n\treturn p, ok\n}\n\nfunc main() {\n\tl := NewList()\n\tl.Set(\" oats \", 349)\n\tfmt.Println(l.Price(\"OATS\"))\n\tfmt.Println(l.Price(\"tea\"))\n\tif err := l.Set(\"rice\", 0); err != nil {\n\t\tfmt.Println(err)\n\t}\n}",
"deeper": "<p>Because normalisation happens inside the package, no caller can store an un-normalised key: the invariant is enforced by the API, not by remembering to call a helper. That's the main reason to keep fields unexported.</p>\n<p>Go's visibility is per package, not per type: other code in <code>package pricing</code> can touch <code>prices</code> directly. Keep packages small and cohesive so that boundary means something.</p>",
"terms": [
[
"package",
"All Go files in one directory, sharing a namespace."
],
[
"module",
"A versioned collection of packages defined by go.mod."
],
[
"exported identifier",
"A name starting with a capital letter, visible to importers."
],
[
"internal package",
"A package importable only from within its parent tree."
]
],
"mistakes": [
"Stuttering names like inventory.InventoryManager.",
"Exporting fields that must stay consistent.",
"Giant \"utils\" packages."
],
"recap": [
"Directory = package; go.mod = module.",
"Capital letter = exported.",
"Short, lowercase package names.",
"Enforce invariants inside the package."
],
"qs": [
{
"q": "Which of these is exported from its package?",
"w": "Capitalised.",
"o": [
"func ParseOrder()",
"func parseOrder()",
"var total"
],
"a": 0
},
{
"q": "What file defines a Go module?",
"w": "Module path and dependencies.",
"a": "go.mod"
},
{
"q": "What's printed?",
"w": "Normalised keys match.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc norm(s string) string { return strings.ToLower(strings.TrimSpace(s)) }\n\nfunc main() {\n\tfmt.Println(norm(\"  OaTs \") == norm(\"oats\"))\n}",
"a": "true"
},
{
"q": "What does an internal/ directory do?",
"w": "Enforced by the go tool.",
"o": [
"Restricts imports to code within the parent module tree",
"Hides files from the compiler",
"Marks test files"
],
"a": 0
},
{
"q": "Why is inventory.NewInventory considered bad naming?",
"w": "Callers include the package name.",
"o": [
"It stutters; inventory.New reads better at the call site",
"Constructors can't start with New",
"It's too short"
],
"a": 0
},
{
"q": "Which command adds a third-party module dependency?",
"w": "Updates go.mod and go.sum.",
"a": "go get"
}
],
"exOut": "<nil> 6\ncannot sell 0 oats"
},
{
"t": "Level project: a loyalty-points account",
"m": 35,
"project": true,
"b": "<p>Build a loyalty program for a store, using structs, pointers, methods, embedding and a validated constructor. Requirements:</p>\n<ul><li><code>type Cents int</code> with a <code>String()</code> method (<code>$12.50</code>).</li><li><code>type Member struct { Name string; Email string }</code> with <code>Greeting() string</code>.</li><li><code>type Account struct</code> embedding <code>Member</code>, with unexported <code>points int</code>, <code>tier string</code>, <code>spend Cents</code> and <code>history []string</code>.</li><li><code>NewAccount(name, email string) (*Account, error)</code>: name required; email must contain one <code>@</code>.</li><li><code>(*Account) Purchase(c Cents)</code>: 1 point per whole dollar, doubled at Gold; spend accumulates; tier updates by total spend: Silver at $250, Gold at $1000 (tier changes are recorded in history as <code>tier -&gt; Silver</code>).</li><li><code>(*Account) Redeem(points int) (Cents, error)</code>: 100 points = $5.00 off, multiples of 100 only, not more than the balance.</li><li><code>(Account) Summary() string</code>.</li></ul>\n<p>The demo must print:</p>\n<pre><code>Welcome back, Nigel!\ninvalid email \"nigel.example.com\"\nredeemed $15.00\nredeem 250: points must be a multiple of 100\nredeem 5000: only 1170 points available\nhistory: purchase $120.00, purchase $150.00, tier -> Silver, purchase $800.00, tier -> Gold, redeem 300, purchase $200.00\nNigel: Gold, spent $1270.00, 1170 points</code></pre>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype Member struct{ Name, Email string }\n\nfunc (m Member) Greeting() string { return \"Welcome back, \" + m.Name + \"!\" }\n\ntype Account struct {\n\tMember\n\tpoints int\n}\n\nfunc main() {\n\ta := &Account{Member: Member{\"Ana\", \"ana@example.com\"}}\n\ta.points += 50\n\tfmt.Println(a.Greeting(), a.points, strings.Count(a.Email, \"@\"))\n}",
"task": "<p>Implement the account in the starter so the demo prints exactly the lines above.</p>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\t// 1. Create Nigel's account with \"nigel@example.com\" and print the greeting.\n\t// 2. Try NewAccount(\"Nigel\", \"nigel.example.com\") and print its error.\n\t// 3. Purchases of $120, $150 and $800; redeem 300 points; purchase $200;\n\t//    then try to redeem 250 and 5000 points, printing each error.\n\t// 4. Print the history and the summary.\n\n}",
"ck": "assert(/type\\s+Account\\s+struct\\s*\\{\\s*Member/.test(code.replace(/\\n/g, \" \")), \"Embed Member in Account.\");\nassert(/func\\s+NewAccount\\s*\\(/.test(code) && /\\(\\s*\\*Account\\s*,\\s*error\\s*\\)/.test(code), \"Write NewAccount(...) (*Account, error).\");\nassert(/func\\s*\\(\\s*\\w+\\s+\\*Account\\s*\\)\\s*Purchase/.test(code) && /func\\s*\\(\\s*\\w+\\s+\\*Account\\s*\\)\\s*Redeem/.test(code), \"Purchase and Redeem need pointer receivers.\");\nassert(out.trim() === \"Welcome back, Nigel!\\ninvalid email \\\"nigel.example.com\\\"\\nredeemed $15.00\\nredeem 250: points must be a multiple of 100\\nredeem 5000: only 1170 points available\\nhistory: purchase $120.00, purchase $150.00, tier -> Silver, purchase $800.00, tier -> Gold, redeem 300, purchase $200.00\\nNigel: Gold, spent $1270.00, 1170 points\", \"Check the output line by line.\");",
"h": "Points: p := int(c / 100); if a.tier == \"Gold\" { p *= 2 } — compute points before updating the tier, so the purchase that reaches Gold earns the old rate.",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype Cents int\n\nfunc (c Cents) String() string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\ntype Member struct {\n\tName  string\n\tEmail string\n}\n\nfunc (m Member) Greeting() string { return \"Welcome back, \" + m.Name + \"!\" }\n\ntype Account struct {\n\tMember\n\tpoints  int\n\ttier    string\n\tspend   Cents\n\thistory []string\n}\n\nfunc NewAccount(name, email string) (*Account, error) {\n\tif name == \"\" {\n\t\treturn nil, errors.New(\"name required\")\n\t}\n\tif strings.Count(email, \"@\") != 1 {\n\t\treturn nil, fmt.Errorf(\"invalid email %q\", email)\n\t}\n\treturn &Account{Member: Member{name, email}, tier: \"Standard\"}, nil\n}\n\nfunc (a *Account) Purchase(c Cents) {\n\tp := int(c / 100)\n\tif a.tier == \"Gold\" {\n\t\tp *= 2\n\t}\n\ta.points += p\n\ta.spend += c\n\ta.history = append(a.history, \"purchase \"+c.String())\n\tnewTier := a.tier\n\tswitch {\n\tcase a.spend >= 100000:\n\t\tnewTier = \"Gold\"\n\tcase a.spend >= 25000:\n\t\tnewTier = \"Silver\"\n\t}\n\tif newTier != a.tier {\n\t\ta.tier = newTier\n\t\ta.history = append(a.history, \"tier -> \"+newTier)\n\t}\n}\n\nfunc (a *Account) Redeem(points int) (Cents, error) {\n\tif points <= 0 || points%100 != 0 {\n\t\treturn 0, errors.New(\"points must be a multiple of 100\")\n\t}\n\tif points > a.points {\n\t\treturn 0, fmt.Errorf(\"only %d points available\", a.points)\n\t}\n\ta.points -= points\n\ta.history = append(a.history, fmt.Sprintf(\"redeem %d\", points))\n\treturn Cents(points / 100 * 500), nil\n}\n\nfunc (a Account) Summary() string {\n\treturn fmt.Sprintf(\"%s: %s, spent %s, %d points\", a.Name, a.tier, a.spend, a.points)\n}\n\nfunc main() {\n\tacct, err := NewAccount(\"Nigel\", \"nigel@example.com\")\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Println(acct.Greeting())\n\tif _, err := NewAccount(\"Nigel\", \"nigel.example.com\"); err != nil {\n\t\tfmt.Println(err)\n\t}\n\tfor _, c := range []Cents{12000, 15000, 80000} {\n\t\tacct.Purchase(c)\n\t}\n\tif off, err := acct.Redeem(300); err == nil {\n\t\tfmt.Println(\"redeemed\", off)\n\t}\n\tacct.Purchase(20000)\n\tfor _, p := range []int{250, 5000} {\n\t\tif _, err := acct.Redeem(p); err != nil {\n\t\t\tfmt.Printf(\"redeem %d: %v\\n\", p, err)\n\t\t}\n\t}\n\tfmt.Println(\"history: \" + strings.Join(acct.history, \", \"))\n\tfmt.Println(acct.Summary())\n}",
"deeper": "<p>Points: 120 + 150 + 800 = 1070 at the standard rate (the $800 purchase earns before the tier changes to Gold), minus 300 redeemed = 770, then the $200 purchase at Gold earns double, 400, for 1170. Silver changes the tier label but not the earning rate.</p>\n<p>The constructor is the only way to get a valid Account from another package (fields are unexported), so every account has a name, a valid email and a tier. The embedded Member gives <code>acct.Name</code> and <code>acct.Greeting()</code> without delegation boilerplate.</p>",
"terms": [
[
"loyalty tier",
"A membership level unlocked by total spending."
],
[
"invariant",
"A rule about an object's state that must always hold."
],
[
"audit trail",
"A history of changes kept for review."
]
],
"mistakes": [
"Updating the tier before awarding points (double points too early).",
"Allowing partial redemptions that aren't multiples of 100.",
"Exported fields letting callers set points directly."
],
"recap": [
"Embedding for shared member data.",
"Validated constructor.",
"Pointer receivers for state changes.",
"Stringer for money."
],
"mac": "<p>On your Mac, split this into a module with <code>go mod init example.com/loyalty</code>, a <code>loyalty</code> package for the types, and <code>main.go</code> for the demo. Try accessing <code>acct.points</code> from main and read the compiler error.</p>",
"qs": [
{
"q": "How many points does a $150.00 purchase earn at Standard tier?",
"w": "One per whole dollar.",
"a": "150"
},
{
"q": "What total spend reaches Silver?",
"w": "25000 cents.",
"o": [
"$250.00",
"$100.00",
"$1000.00"
],
"a": 0
},
{
"q": "What discount do 300 points give?",
"w": "3 × $5.00.",
"a": "$15.00"
},
{
"q": "Why does Redeem return (Cents, error)?",
"w": "Go's error convention.",
"o": [
"So callers get the discount or a reason it failed",
"Errors must accompany every return",
"To return two discounts"
],
"a": 0
},
{
"q": "Which method needs a value receiver only?",
"w": "It doesn't modify the account.",
"o": [
"Summary",
"Purchase",
"Redeem"
],
"a": 0
},
{
"q": "What does embedding Member provide?",
"w": "Composition.",
"o": [
"Promoted Name, Email and Greeting on Account",
"Inheritance from Member",
"A copy of Member's methods as separate functions"
],
"a": 0
}
],
"exOut": "Welcome back, Ana! 50 1"
}
],
"predict": [
{
"c": "package main\n\nimport \"fmt\"\n\ntype P struct{ N int }\n\nfunc bump(p P) { p.N++ }\nfunc bumpPtr(p *P) { p.N++ }\n\nfunc main() {\n\tx := P{1}\n\tbump(x)\n\tbumpPtr(&x)\n\tfmt.Println(x.N)\n}",
"o": [
"2",
"3"
],
"a": "2",
"why": "Only the pointer version sticks."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype C struct{ n int }\n\nfunc (c *C) Inc() *C { c.n++; return c }\n\nfunc main() {\n\tvar c C\n\tc.Inc().Inc().Inc()\n\tfmt.Println(c.n)\n}",
"o": [
"3",
"1"
],
"a": "3",
"why": "Chained pointer methods."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ta := []int{1, 2}\n\tp := &a[0]\n\t*p = 10\n\tfmt.Println(a)\n}",
"o": [
"[10 2]",
"[1 2]"
],
"a": "[10 2]",
"why": "Pointer into the slice."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Name string\n\nfunc (n Name) Upper() string { return string(n) + \"!\" }\n\nfunc main() {\n\tfmt.Println(Name(\"go\").Upper())\n}",
"o": [
"go!",
"GO!"
],
"a": "go!",
"why": "Just appends !."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype In struct{ V int }\ntype Out struct {\n\tIn\n\tV int\n}\n\nfunc main() {\n\to := Out{In{1}, 2}\n\tfmt.Println(o.V, o.In.V)\n}",
"o": [
"2 1",
"1 2"
],
"a": "2 1",
"why": "The outer field shadows."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar p *int\n\twasNil := p == nil\n\tx := 3\n\tp = &x\n\tfmt.Println(wasNil, *p+1)\n}",
"o": [
"true 4",
"false 4"
],
"a": "true 4",
"why": "Starts nil."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype T struct{ s []int }\n\nfunc main() {\n\ta := T{[]int{1}}\n\tb := a\n\tb.s[0] = 9\n\tfmt.Println(a.s[0])\n}",
"o": [
"9",
"1"
],
"a": "9",
"why": "The struct copies, but both share the slice's array."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Money int\n\nfunc (m Money) String() string { return fmt.Sprintf(\"$%d\", int(m)) }\n\nfunc main() {\n\tfmt.Printf(\"%v %d\\n\", Money(5), Money(5))\n}",
"o": [
"$5 5",
"$5 $5"
],
"a": "$5 5",
"why": "%d formats the number."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype K struct{ A, B int }\n\nfunc main() {\n\tm := map[K]string{{1, 2}: \"x\"}\n\tfmt.Println(m[K{1, 2}], len(m[K{2, 1}]))\n}",
"o": [
"x 0",
"x 1"
],
"a": "x 0",
"why": "Struct keys compare by value."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttype item struct{ n int }\n\titems := []item{{1}, {2}}\n\tfor _, it := range items {\n\t\tit.n *= 10\n\t}\n\tfor i := range items {\n\t\titems[i].n += 1\n\t}\n\tfmt.Println(items)\n}",
"o": [
"[{2} {3}]",
"[{11} {21}]"
],
"a": "[{2} {3}]",
"why": "Only the indexed loop changes the slice."
}
],
"bugs": [
{
"c": "package main\n\nimport \"fmt\"\n\ntype Cart struct{ count int }\n\nfunc (c Cart) Add() { c.count++ }\n\nfunc main() {\n\tvar c Cart\n\tc.Add()\n\tc.Add()\n\tfmt.Println(c.count)\n}",
"o": "2",
"tip": "A value receiver works on a copy. Use a pointer receiver.",
"fix": "package main\n\nimport \"fmt\"\n\ntype Cart struct{ count int }\n\nfunc (c *Cart) Add() { c.count++ }\n\nfunc main() {\n\tvar c Cart\n\tc.Add()\n\tc.Add()\n\tfmt.Println(c.count)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Worker struct {\n\tName string\n\tPay  int\n}\n\nfunc find(team []Worker, name string) *Worker {\n\tfor _, w := range team {\n\t\tif w.Name == name {\n\t\t\treturn &w\n\t\t}\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tteam := []Worker{{\"Ana\", 1850}}\n\tfind(team, \"Ana\").Pay = 2000\n\tfmt.Println(team[0].Pay)\n}",
"o": "2000",
"tip": "&w points at the loop's copy, not the slice element. Return &team[i].",
"fix": "package main\n\nimport \"fmt\"\n\ntype Worker struct {\n\tName string\n\tPay  int\n}\n\nfunc find(team []Worker, name string) *Worker {\n\tfor i := range team {\n\t\tif team[i].Name == name {\n\t\t\treturn &team[i]\n\t\t}\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tteam := []Worker{{\"Ana\", 1850}}\n\tfind(team, \"Ana\").Pay = 2000\n\tfmt.Println(team[0].Pay)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Item struct {\n\tName string\n\tQty  int\n}\n\nfunc main() {\n\tstock := map[string]Item{\"oats\": {\"oats\", 3}}\n\tit := stock[\"oats\"]\n\tit.Qty += 5\n\tfmt.Println(stock[\"oats\"].Qty)\n}",
"o": "8",
"tip": "it is a copy of the map value. Store it back after changing it.",
"fix": "package main\n\nimport \"fmt\"\n\ntype Item struct {\n\tName string\n\tQty  int\n}\n\nfunc main() {\n\tstock := map[string]Item{\"oats\": {\"oats\", 3}}\n\tit := stock[\"oats\"]\n\tit.Qty += 5\n\tstock[\"oats\"] = it\n\tfmt.Println(stock[\"oats\"].Qty)\n}"
},
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype Account struct{ owner string }\n\nfunc NewAccount(owner string) (*Account, error) {\n\tif owner == \"\" {\n\t\treturn nil, errors.New(\"owner required\")\n\t}\n\treturn &Account{owner: owner}, nil\n}\n\nfunc main() {\n\ta, err := NewAccount(\"\")\n\tif err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t}\n\tfmt.Println(\"owner length\", len(a.owner))\n}",
"o": "error: owner required",
"tip": "After the error, a is nil and a.owner panics. Return (or skip) when err != nil.",
"fix": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype Account struct{ owner string }\n\nfunc NewAccount(owner string) (*Account, error) {\n\tif owner == \"\" {\n\t\treturn nil, errors.New(\"owner required\")\n\t}\n\treturn &Account{owner: owner}, nil\n}\n\nfunc main() {\n\ta, err := NewAccount(\"\")\n\tif err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t\treturn\n\t}\n\tfmt.Println(\"owner length\", len(a.owner))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Tally struct{ counts map[string]int }\n\nfunc (t *Tally) Add(k string) { t.counts[k]++ }\n\nfunc main() {\n\tvar t Tally\n\tt.Add(\"oats\")\n\tfmt.Println(t.counts[\"oats\"])\n}",
"o": "1",
"tip": "The zero Tally has a nil map, so Add panics. Create the map lazily.",
"fix": "package main\n\nimport \"fmt\"\n\ntype Tally struct{ counts map[string]int }\n\nfunc (t *Tally) Add(k string) {\n\tif t.counts == nil {\n\t\tt.counts = map[string]int{}\n\t}\n\tt.counts[k]++\n}\n\nfunc main() {\n\tvar t Tally\n\tt.Add(\"oats\")\n\tfmt.Println(t.counts[\"oats\"])\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc logf(format string, args ...any) string {\n\treturn fmt.Sprintf(format, args)\n}\n\nfunc main() {\n\tfmt.Println(logf(\"%d items, %s\", 3, \"ok\"))\n}",
"o": "3 items, ok",
"tip": "args is passed as a single slice argument. Forward it with args....",
"fix": "package main\n\nimport \"fmt\"\n\nfunc logf(format string, args ...any) string {\n\treturn fmt.Sprintf(format, args...)\n}\n\nfunc main() {\n\tfmt.Println(logf(\"%d items, %s\", 3, \"ok\"))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Cents int\n\nfunc (c Cents) String() string { return fmt.Sprintf(\"$%d.%d\", c/100, c%100) }\n\nfunc main() {\n\tfmt.Println(Cents(1205))\n}",
"o": "$12.05",
"tip": "%d prints 5 cents as \"5\", giving $12.5. Pad to two digits with %02d.",
"fix": "package main\n\nimport \"fmt\"\n\ntype Cents int\n\nfunc (c Cents) String() string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\nfunc main() {\n\tfmt.Println(Cents(1205))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Hours struct{ Open, Close int }\n\nfunc (h Hours) IsOpen(hour int) bool { return h.Open <= hour && hour <= h.Close }\n\nfunc main() {\n\th := Hours{8, 21}\n\tfmt.Println(h.IsOpen(21))\n}",
"o": "false",
"tip": "Closing time should be excluded: at 21:00 the store is closed. Use hour < h.Close.",
"fix": "package main\n\nimport \"fmt\"\n\ntype Hours struct{ Open, Close int }\n\nfunc (h Hours) IsOpen(hour int) bool { return h.Open <= hour && hour < h.Close }\n\nfunc main() {\n\th := Hours{8, 21}\n\tfmt.Println(h.IsOpen(21))\n}"
}
]
});
