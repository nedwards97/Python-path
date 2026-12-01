/* generated from course-src/go/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Interfaces and errors",
"blurb": "Go's approach to polymorphism and failure: implicitly satisfied interfaces, interface values and the nil-interface trap, type assertions and type switches, the standard library's small interfaces (Stringer, error, io.Reader and io.Writer), errors as values with wrapping, errors.Is and errors.As, custom error types, and panic and recover, ending with a payment processor.",
"lessons": [
{
"t": "Interfaces",
"m": 14,
"b": "<p>An <strong>interface</strong> is a set of method signatures. Any type with those methods satisfies it automatically: there's no <code>implements</code> keyword.</p>\n<pre><code>type PaymentMethod interface {\n\tCharge(cents int) (string, error)\n\tName() string\n}\n\ntype Card struct{ Last4 string }\nfunc (c Card) Charge(cents int) (string, error) { ... }\nfunc (c Card) Name() string { return \"card \" + c.Last4 }\n\nvar pm PaymentMethod = Card{\"4417\"}     // Card satisfies PaymentMethod\nmethods := []PaymentMethod{Card{\"4417\"}, GiftCard{...}, Cash{}}</code></pre>\n<ul><li>Implicit satisfaction means you can define an interface for types you didn't write, including standard-library types.</li><li>Go style: keep interfaces <strong>small</strong> (often one method: <code>io.Reader</code>, <code>fmt.Stringer</code>) and define them where they're <em>used</em>, not where types are implemented.</li><li>\"Accept interfaces, return structs\": functions take the narrowest interface they need and return concrete types.</li><li>Method sets: if methods have pointer receivers, only <code>*T</code> satisfies the interface, not <code>T</code>.</li><li>Check satisfaction at compile time with <code>var _ PaymentMethod = (*GiftCard)(nil)</code>.</li></ul>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype PaymentMethod interface {\n\tCharge(cents int) (string, error)\n\tName() string\n}\n\ntype Card struct{ Last4 string }\n\nfunc (c Card) Charge(cents int) (string, error) { return fmt.Sprintf(\"auth-%s-%d\", c.Last4, cents), nil }\nfunc (c Card) Name() string                     { return \"card \" + c.Last4 }\n\ntype GiftCard struct{ balance int }\n\nfunc (g *GiftCard) Charge(cents int) (string, error) {\n\tif cents > g.balance {\n\t\treturn \"\", errors.New(\"insufficient gift card balance\")\n\t}\n\tg.balance -= cents\n\treturn \"gift-ok\", nil\n}\nfunc (g *GiftCard) Name() string { return \"gift card\" }\n\nvar _ PaymentMethod = (*GiftCard)(nil)\n\nfunc pay(pm PaymentMethod, cents int) {\n\tref, err := pm.Charge(cents)\n\tif err != nil {\n\t\tfmt.Println(pm.Name(), \"declined:\", err)\n\t\treturn\n\t}\n\tfmt.Println(pm.Name(), \"approved:\", ref)\n}\n\nfunc main() {\n\tgc := &GiftCard{balance: 2000}\n\tfor _, pm := range []PaymentMethod{Card{\"4417\"}, gc, gc} {\n\t\tpay(pm, 1500)\n\t}\n}",
"task": "<p>Define <code>type Shape interface { Area() float64; Perimeter() float64 }</code> and three types for store signage: <code>Rect{W, H float64}</code>, <code>Circle{R float64}</code> (use <code>math.Pi</code>), and <code>Triangle{A, B, C float64}</code> (Heron's formula). Write <code>func totalArea(shapes ...Shape) float64</code> and <code>func largest(shapes []Shape) Shape</code>. Print the total area to 2 decimals (<code>108.54</code>), and the largest shape's perimeter to 2 decimals (<code>31.42</code>) for a 4×6 rectangle, a circle of radius 5 and a 3-4-5 triangle. Add a compile-time check <code>var _ Shape = Circle{}</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/type\\s+Shape\\s+interface/.test(code), \"Define the Shape interface.\");\nassert(/var\\s+_\\s+Shape\\s*=/.test(code), \"Add a compile-time check var _ Shape = ....\");\nassert(/func\\s+totalArea\\s*\\(\\s*shapes\\s+\\.\\.\\.Shape\\s*\\)/.test(code), \"Write totalArea(shapes ...Shape).\");\nassert(out.trim() === \"108.54\\n31.42\", \"Print the total area and the largest shape's perimeter.\");",
"h": "func (t Triangle) Area() float64 { s := (t.A + t.B + t.C) / 2; return math.Sqrt(s * (s - t.A) * (s - t.B) * (s - t.C)) }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\ntype Shape interface {\n\tArea() float64\n\tPerimeter() float64\n}\n\ntype Rect struct{ W, H float64 }\n\nfunc (r Rect) Area() float64      { return r.W * r.H }\nfunc (r Rect) Perimeter() float64 { return 2 * (r.W + r.H) }\n\ntype Circle struct{ R float64 }\n\nfunc (c Circle) Area() float64      { return math.Pi * c.R * c.R }\nfunc (c Circle) Perimeter() float64 { return 2 * math.Pi * c.R }\n\ntype Triangle struct{ A, B, C float64 }\n\nfunc (t Triangle) Area() float64 {\n\ts := (t.A + t.B + t.C) / 2\n\treturn math.Sqrt(s * (s - t.A) * (s - t.B) * (s - t.C))\n}\nfunc (t Triangle) Perimeter() float64 { return t.A + t.B + t.C }\n\nvar _ Shape = Circle{}\n\nfunc totalArea(shapes ...Shape) float64 {\n\tt := 0.0\n\tfor _, s := range shapes {\n\t\tt += s.Area()\n\t}\n\treturn t\n}\n\nfunc largest(shapes []Shape) Shape {\n\tvar best Shape\n\tfor _, s := range shapes {\n\t\tif best == nil || s.Area() > best.Area() {\n\t\t\tbest = s\n\t\t}\n\t}\n\treturn best\n}\n\nfunc main() {\n\tshapes := []Shape{Rect{4, 6}, Circle{5}, Triangle{3, 4, 5}}\n\tfmt.Printf(\"%.2f\\n\", totalArea(shapes...))\n\tfmt.Printf(\"%.2f\\n\", largest(shapes).Perimeter())\n}",
"deeper": "<p>The rectangle is 24, the circle π × 25 ≈ 78.54 and the 3-4-5 triangle 6 (Heron: s = 6, √(6·3·2·1) = 6), so the total is 108.54 and the largest shape is the circle, whose perimeter is 10π ≈ 31.42. Neither function knows which concrete shapes it's handling: add a Hexagon type with the two methods and both keep working unchanged.</p>\n<p>Interfaces are satisfied by method sets, checked at compile time when you assign a concrete type to an interface variable. Under the hood, an interface value is two words: a pointer to type information (including a method table) and a pointer to the data. Calls go through the table, like C++ virtual functions.</p>",
"terms": [
[
"interface",
"A set of method signatures; any type with those methods satisfies it."
],
[
"implicit satisfaction",
"Satisfying an interface without declaring it."
],
[
"method set",
"The methods callable on a type; pointer-receiver methods belong only to *T."
],
[
"accept interfaces, return structs",
"Go guidance for flexible, concrete APIs."
]
],
"mistakes": [
"Large interfaces defined up front \"just in case\".",
"Expecting T to satisfy an interface whose methods have *T receivers.",
"Defining interfaces next to their only implementation."
],
"recap": [
"type I interface { M() }.",
"Satisfied implicitly.",
"Small interfaces, defined by consumers.",
"var _ I = (*T)(nil) compile-time check."
],
"qs": [
{
"q": "What's printed?",
"w": "Implicit satisfaction.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Speaker interface{ Speak() string }\ntype Dog struct{}\n\nfunc (Dog) Speak() string { return \"woof\" }\n\nfunc main() {\n\tvar s Speaker = Dog{}\n\tfmt.Println(s.Speak())\n}",
"a": "woof"
},
{
"q": "How does a Go type declare that it implements an interface?",
"w": "Implicit.",
"o": [
"It doesn't; having the methods is enough",
"With the implements keyword",
"By embedding the interface"
],
"a": 0
},
{
"q": "If all of T's methods have pointer receivers, which satisfies the interface?",
"w": "Method sets.",
"o": [
"*T only",
"T only",
"Both T and *T"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Polymorphism through the interface.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Sizer interface{ Size() int }\ntype Box struct{ n int }\n\nfunc (b Box) Size() int { return b.n }\n\nfunc total(items ...Sizer) int {\n\tt := 0\n\tfor _, i := range items {\n\t\tt += i.Size()\n\t}\n\treturn t\n}\n\nfunc main() {\n\tfmt.Println(total(Box{2}, Box{5}))\n}",
"a": "7"
},
{
"q": "Where does Go style suggest defining an interface?",
"w": "Consumers define what they need.",
"o": [
"In the package that uses it",
"Next to the type that implements it",
"In a shared interfaces package"
],
"a": 0
},
{
"q": "What's the purpose of var _ Shape = (*Circle)(nil)?",
"w": "No run-time cost.",
"o": [
"A compile-time check that *Circle satisfies Shape",
"It allocates a Circle",
"It registers Circle globally"
],
"a": 0
}
],
"exOut": "card 4417 approved: auth-4417-1500\ngift card approved: gift-ok\ngift card declined: insufficient gift card balance"
},
{
"t": "Interface values, type assertions and type switches",
"m": 14,
"b": "<p>An interface value holds a concrete type and a value. You can get the concrete value back with a <strong>type assertion</strong> or branch on it with a <strong>type switch</strong>:</p>\n<pre><code>var pm PaymentMethod = Card{\"4417\"}\nc, ok := pm.(Card)          // ok is false (no panic) if pm isn't a Card\nc := pm.(Card)              // panics if it isn't\n\nswitch v := x.(type) {      // x is any interface value\ncase int:     fmt.Println(\"int\", v+1)\ncase string:  fmt.Println(\"string\", len(v))\ncase nil:     fmt.Println(\"nothing\")\ndefault:      fmt.Printf(\"other %T\\n\", v)\n}</code></pre>\n<ul><li>Asserting to another <em>interface</em> checks for extra capabilities: <code>if r, ok := pm.(Refunder); ok { r.Refund(...) }</code>.</li><li><strong>The nil-interface trap:</strong> an interface is nil only if both its type and value are nil. Storing a nil <code>*T</code> in an interface makes a non-nil interface. Return a literal <code>nil</code> for \"no error\", never a typed nil pointer.</li><li><code>any</code> values (from JSON, for example) are inspected with type switches.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\ntype Refunder interface{ Refund(cents int) string }\ntype Card struct{ Last4 string }\n\nfunc (c Card) Refund(cents int) string { return \"refunded \" + strconv.Itoa(cents) + \" to \" + c.Last4 }\n\ntype Cash struct{}\n\nfunc describe(x any) string {\n\tswitch v := x.(type) {\n\tcase nil:\n\t\treturn \"nothing\"\n\tcase int:\n\t\treturn \"int \" + strconv.Itoa(v+1)\n\tcase string:\n\t\treturn \"string of length \" + strconv.Itoa(len(v))\n\tcase []int:\n\t\treturn fmt.Sprint(\"slice of \", len(v))\n\tdefault:\n\t\treturn fmt.Sprintf(\"other %T\", v)\n\t}\n}\n\ntype MyErr struct{}\n\nfunc (*MyErr) Error() string { return \"boom\" }\n\nfunc mayFail(fail bool) error {\n\tvar p *MyErr\n\tif fail {\n\t\tp = &MyErr{}\n\t}\n\treturn p\n}\n\nfunc main() {\n\tfor _, x := range []any{nil, 41, \"oats\", []int{1, 2}, 2.5} {\n\t\tfmt.Println(describe(x))\n\t}\n\tfor _, m := range []any{Card{\"4417\"}, Cash{}} {\n\t\tif r, ok := m.(Refunder); ok {\n\t\t\tfmt.Println(r.Refund(500))\n\t\t} else {\n\t\t\tfmt.Printf(\"%T can't refund\\n\", m)\n\t\t}\n\t}\n\terr := mayFail(false)\n\tfmt.Println(err == nil, err != nil)\n}",
"task": "<p>Parse a decoded JSON-like config of type <code>map[string]any</code> with a type switch. Write <code>func describe(key string, v any) string</code> handling <code>float64</code> (JSON numbers; print as an int if whole, using <code>v == math.Trunc(v)</code>), <code>string</code>, <code>bool</code>, <code>[]any</code> (print the length), <code>nil</code> (<code>null</code>) and default (<code>unknown</code>). Print the keys in sorted order as <code>key: description</code>. Expected:</p>\n<pre><code>debug: bool true\nmanager: null\nname: string \"Downtown\"\nopen: number 8\nrate: number 18.5\ntags: list of 3</code></pre>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n\t\"slices\"\n)\n\nfunc main() {\n\tconfig := map[string]any{\n\t\t\"name\": \"Downtown\", \"open\": 8.0, \"rate\": 18.5, \"debug\": true,\n\t\t\"tags\": []any{\"grocery\", \"pharmacy\", \"delivery\"}, \"manager\": nil,\n\t}\n\n}",
"ck": "assert(/switch\\s+\\w+\\s*:=\\s*\\w+\\.\\(type\\)/.test(code), \"Use a type switch: switch x := v.(type).\");\nassert(/case\\s+nil/.test(code) && /case\\s+\\[\\]any/.test(code), \"Handle nil and []any.\");\nassert(out.trim() === \"debug: bool true\\nmanager: null\\nname: string \\\"Downtown\\\"\\nopen: number 8\\nrate: number 18.5\\ntags: list of 3\", \"Print every key in sorted order.\");",
"h": "case float64: if x == math.Trunc(x) { return fmt.Sprintf(\"number %d\", int(x)) }; return fmt.Sprintf(\"number %v\", x)",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n\t\"slices\"\n)\n\nfunc describe(v any) string {\n\tswitch x := v.(type) {\n\tcase nil:\n\t\treturn \"null\"\n\tcase float64:\n\t\tif x == math.Trunc(x) {\n\t\t\treturn fmt.Sprintf(\"number %d\", int(x))\n\t\t}\n\t\treturn fmt.Sprintf(\"number %v\", x)\n\tcase string:\n\t\treturn fmt.Sprintf(\"string %q\", x)\n\tcase bool:\n\t\treturn fmt.Sprintf(\"bool %t\", x)\n\tcase []any:\n\t\treturn fmt.Sprintf(\"list of %d\", len(x))\n\tdefault:\n\t\treturn \"unknown\"\n\t}\n}\n\nfunc main() {\n\tconfig := map[string]any{\n\t\t\"name\": \"Downtown\", \"open\": 8.0, \"rate\": 18.5, \"debug\": true,\n\t\t\"tags\": []any{\"grocery\", \"pharmacy\", \"delivery\"}, \"manager\": nil,\n\t}\n\tkeys := make([]string, 0, len(config))\n\tfor k := range config {\n\t\tkeys = append(keys, k)\n\t}\n\tslices.Sort(keys)\n\tfor _, k := range keys {\n\t\tfmt.Printf(\"%s: %s\\n\", k, describe(config[k]))\n\t}\n}",
"deeper": "<p>encoding/json decodes every JSON number into <code>float64</code> when the target is <code>any</code>, which is why the switch checks for float64 rather than int. Decoding into a struct with typed fields (Level 4) avoids this.</p>\n<p>The <code>case nil</code> branch matches an interface holding nothing. A <code>(*T)(nil)</code> stored in the interface would instead match <code>case *T</code>: the trap from the lesson again.</p>",
"terms": [
[
"type assertion",
"x.(T), extracting the concrete value or checking another interface."
],
[
"comma-ok assertion",
"v, ok := x.(T), which doesn't panic on failure."
],
[
"type switch",
"switch v := x.(type), branching on the dynamic type."
],
[
"nil interface",
"An interface with no type and no value."
]
],
"mistakes": [
"Single-value assertions that panic on unexpected types.",
"Returning a typed nil pointer as an error.",
"Type switches where an interface method would be cleaner."
],
"recap": [
"v, ok := x.(T).",
"switch v := x.(type) { case ... }.",
"Assert to interfaces for optional capabilities.",
"Return literal nil for no error."
],
"qs": [
{
"q": "What's printed?",
"w": "Comma-ok doesn't panic.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar x any = \"hello\"\n\ts, ok := x.(string)\n\tn, ok2 := x.(int)\n\tfmt.Println(s, ok, n, ok2)\n}",
"a": "hello true 0 false"
},
{
"q": "What happens with v := x.(int) when x holds a string?",
"w": "Use the comma-ok form.",
"o": [
"A panic",
"v is 0",
"A compile error"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Multiple types per case.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc kind(x any) string {\n\tswitch x.(type) {\n\tcase int, int64:\n\t\treturn \"integer\"\n\tcase string:\n\t\treturn \"text\"\n\t}\n\treturn \"other\"\n}\n\nfunc main() {\n\tfmt.Println(kind(3), kind(\"a\"), kind(2.0))\n}",
"a": "integer text other"
},
{
"q": "When is an interface value equal to nil?",
"w": "The nil-interface trap.",
"o": [
"Only when both its dynamic type and value are nil",
"Whenever the value inside is a nil pointer"
],
"a": 0
},
{
"q": "What type does encoding/json use for numbers decoded into any?",
"w": "Even whole numbers.",
"a": "float64"
},
{
"q": "How do you check whether a value also has a Refund method?",
"w": "Optional capabilities.",
"o": [
"Assert to an interface: r, ok := v.(Refunder)",
"Use reflection only",
"Call it and recover the panic"
],
"a": 0
}
],
"exOut": "nothing\nint 42\nstring of length 4\nslice of 2\nother float64\nrefunded 500 to 4417\nmain.Cash can't refund\nfalse true"
},
{
"t": "The standard interfaces: error, Stringer, Reader, Writer",
"m": 14,
"b": "<p>A handful of tiny interfaces hold the standard library together:</p>\n<pre><code>type error interface { Error() string }               // built in\ntype Stringer interface { String() string }           // fmt\ntype Reader interface { Read(p []byte) (n int, err error) }   // io\ntype Writer interface { Write(p []byte) (n int, err error) }  // io</code></pre>\n<ul><li>Anything with <code>Write</code> can receive formatted output: <code>fmt.Fprintf(w, ...)</code> works on files, network connections, HTTP responses, <code>strings.Builder</code>, <code>bytes.Buffer</code> and <code>os.Stdout</code>.</li><li>Anything with <code>Read</code> can be scanned line by line with <code>bufio.Scanner</code>, decoded as JSON, compressed, hashed...</li><li>Readers end with <code>io.EOF</code>, an ordinary error value meaning \"no more data\".</li><li>Write your functions against <code>io.Reader</code>/<code>io.Writer</code> and they work with real files in production and in-memory strings in tests.</li></ul>",
"ex": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"io\"\n\t\"os\"\n\t\"strings\"\n)\n\ntype Receipt struct {\n\tItems []string\n\tTotal int\n}\n\nfunc (r Receipt) WriteTo(w io.Writer) (int64, error) {\n\tn := 0\n\tfor _, it := range r.Items {\n\t\tk, err := fmt.Fprintf(w, \"  %s\\n\", it)\n\t\tn += k\n\t\tif err != nil {\n\t\t\treturn int64(n), err\n\t\t}\n\t}\n\tk, err := fmt.Fprintf(w, \"TOTAL %d\\n\", r.Total)\n\treturn int64(n + k), err\n}\n\nfunc countLines(r io.Reader) (int, error) {\n\tsc := bufio.NewScanner(r)\n\tn := 0\n\tfor sc.Scan() {\n\t\tn++\n\t}\n\treturn n, sc.Err()\n}\n\nfunc main() {\n\tr := Receipt{[]string{\"oats\", \"tea\"}, 799}\n\tr.WriteTo(os.Stdout)\n\tvar sb strings.Builder\n\tr.WriteTo(&sb)\n\tfmt.Println(len(sb.String()), \"bytes buffered\")\n\tn, err := countLines(strings.NewReader(\"a\\nb\\nc\\n\"))\n\tfmt.Println(n, err)\n\tdata, _ := io.ReadAll(io.LimitReader(strings.NewReader(\"abcdefgh\"), 3))\n\tfmt.Println(string(data))\n}",
"task": "<p>Write <code>func sumCSV(r io.Reader, w io.Writer) error</code> that reads lines of <code>sku,qty,cents</code> with a <code>bufio.Scanner</code>, writes each line total to <code>w</code> with <code>fmt.Fprintf</code> as <code>sku: total</code>, skips blank lines, returns an error (<code>fmt.Errorf(\"line %d: bad number\", n)</code>) on the first unparseable number, and writes <code>TOTAL n</code> at the end. Call it with <code>strings.NewReader</code> input and <code>os.Stdout</code>, then again with bad input, printing the returned error. Expected:</p>\n<pre><code>oats: 698\ntea: 450\nrice: 1798\nTOTAL 2946\nmilk: 389\nerror: line 2: bad number</code></pre>",
"st": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"io\"\n\t\"os\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc main() {\n\tgood := \"oats,2,349\\ntea,1,450\\n\\nrice,2,899\\n\"\n\tbad := \"milk,1,389\\neggs,x,349\\n\"\n\n}",
"ck": "assert(/func\\s+sumCSV\\s*\\(\\s*r\\s+io\\.Reader\\s*,\\s*w\\s+io\\.Writer\\s*\\)\\s*error/.test(code), \"Write sumCSV(r io.Reader, w io.Writer) error.\");\nassert(/bufio\\.NewScanner/.test(code) && /fmt\\.Fprintf\\(\\s*w/.test(code), \"Scan with bufio.Scanner and write with fmt.Fprintf(w, ...).\");\nassert(out.trim() === \"oats: 698\\ntea: 450\\nrice: 1798\\nTOTAL 2946\\nmilk: 389\\nerror: line 2: bad number\", \"Check the output.\");",
"h": "q, err1 := strconv.Atoi(f[1]); c, err2 := strconv.Atoi(f[2]); if err1 != nil || err2 != nil { return fmt.Errorf(\"line %d: bad number\", n) }",
"s": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"io\"\n\t\"os\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc sumCSV(r io.Reader, w io.Writer) error {\n\tsc := bufio.NewScanner(r)\n\tn, total := 0, 0\n\tfor sc.Scan() {\n\t\tn++\n\t\tline := strings.TrimSpace(sc.Text())\n\t\tif line == \"\" {\n\t\t\tcontinue\n\t\t}\n\t\tf := strings.Split(line, \",\")\n\t\tif len(f) != 3 {\n\t\t\treturn fmt.Errorf(\"line %d: expected 3 fields\", n)\n\t\t}\n\t\tq, err1 := strconv.Atoi(f[1])\n\t\tc, err2 := strconv.Atoi(f[2])\n\t\tif err1 != nil || err2 != nil {\n\t\t\treturn fmt.Errorf(\"line %d: bad number\", n)\n\t\t}\n\t\tfmt.Fprintf(w, \"%s: %d\\n\", f[0], q*c)\n\t\ttotal += q * c\n\t}\n\tif err := sc.Err(); err != nil {\n\t\treturn err\n\t}\n\tfmt.Fprintf(w, \"TOTAL %d\\n\", total)\n\treturn nil\n}\n\nfunc main() {\n\tgood := \"oats,2,349\\ntea,1,450\\n\\nrice,2,899\\n\"\n\tbad := \"milk,1,389\\neggs,x,349\\n\"\n\tif err := sumCSV(strings.NewReader(good), os.Stdout); err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t}\n\tif err := sumCSV(strings.NewReader(bad), os.Stdout); err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t}\n}",
"deeper": "<p>On your Mac the same function works on a real file: <code>f, _ := os.Open(\"sales.csv\"); defer f.Close(); sumCSV(f, os.Stdout)</code>, or on an HTTP request body. Nothing in sumCSV knows or cares where the bytes come from.</p>\n<p><code>bufio.Scanner</code> has a default maximum line length of 64 KB; for longer lines call <code>sc.Buffer</code> with a bigger buffer, or use <code>bufio.Reader.ReadString</code>.</p>",
"terms": [
[
"io.Reader",
"Anything you can read bytes from."
],
[
"io.Writer",
"Anything you can write bytes to."
],
[
"io.EOF",
"The error value meaning a reader has no more data."
],
[
"bufio.Scanner",
"Reads input line by line (or by words or custom tokens)."
]
],
"mistakes": [
"Functions hard-wired to os.Stdout or files (untestable).",
"Forgetting to check scanner.Err().",
"Treating io.EOF as a failure."
],
"recap": [
"error, Stringer, Reader, Writer.",
"Fprintf to any Writer.",
"bufio.Scanner over any Reader.",
"Program to interfaces for testability."
],
"qs": [
{
"q": "What's printed?",
"w": "strings.Builder is an io.Writer.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tvar sb strings.Builder\n\tfmt.Fprintf(&sb, \"%d-%d\", 1, 2)\n\tfmt.Println(sb.String())\n}",
"a": "1-2"
},
{
"q": "What does the built-in error interface require?",
"w": "One method.",
"o": [
"An Error() string method",
"A Code() int method",
"Nothing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Words, not lines.",
"p": 1,
"c": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tsc := bufio.NewScanner(strings.NewReader(\"oat milk\\nrice\"))\n\tsc.Split(bufio.ScanWords)\n\tn := 0\n\tfor sc.Scan() {\n\t\tn++\n\t}\n\tfmt.Println(n)\n}",
"a": "3"
},
{
"q": "What does a reader return when there's no more data?",
"w": "An ordinary sentinel error.",
"a": "io.EOF"
},
{
"q": "Why write functions against io.Writer instead of os.Stdout?",
"w": "Flexibility and testability.",
"o": [
"They then work with files, network connections and in-memory buffers in tests",
"os.Stdout is slow",
"os.Stdout is not a Writer"
],
"a": 0
},
{
"q": "What's printed?",
"w": "ReadAll returns the bytes.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\nfunc main() {\n\tb, _ := io.ReadAll(strings.NewReader(\"hello\"))\n\tfmt.Println(len(b), string(b[1:3]))\n}",
"a": "5 el"
}
],
"exOut": "  oats\n  tea\nTOTAL 799\n23 bytes buffered\n3 <nil>\nabc"
},
{
"t": "Errors as values: wrapping, Is and As",
"m": 16,
"b": "<p>Errors in Go are values you return, check and pass up with context:</p>\n<pre><code>var ErrNotFound = errors.New(\"not found\")           // sentinel error\n\nfunc lookup(sku string) (int, error) {\n\t...\n\treturn 0, ErrNotFound\n}\n\nprice, err := lookup(sku)\nif err != nil {\n\treturn fmt.Errorf(\"pricing order %d: %w\", id, err)   // wrap with context\n}\n\nif errors.Is(err, ErrNotFound) { ... }   // true even through layers of wrapping</code></pre>\n<ul><li><code>%w</code> wraps the original error inside the new one; <code>%v</code> would only copy its text, breaking <code>errors.Is</code>.</li><li><code>errors.Is(err, target)</code> walks the chain of wrapped errors looking for target; <code>errors.As(err, &amp;target)</code> finds the first error of a given type (next lesson).</li><li>Handle each error once: either handle it (log, retry, fall back) or return it with context, not both.</li><li>Messages are lowercase with no trailing punctuation, because they get chained: <code>checkout: pricing order 7: lookup OATZ: not found</code>.</li><li><code>errors.Join(e1, e2)</code> combines several errors (e.g. validation failures).</li></ul>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\nvar ErrOutOfStock = errors.New(\"out of stock\")\n\nvar prices = map[string]int{\"OATS\": 349, \"TEA\": 450}\nvar stock = map[string]int{\"OATS\": 2, \"TEA\": 0}\n\nfunc lookup(sku string) (int, error) {\n\tp, ok := prices[sku]\n\tif !ok {\n\t\treturn 0, fmt.Errorf(\"lookup %s: %w\", sku, ErrNotFound)\n\t}\n\tif stock[sku] == 0 {\n\t\treturn 0, fmt.Errorf(\"lookup %s: %w\", sku, ErrOutOfStock)\n\t}\n\treturn p, nil\n}\n\nfunc priceOrder(id int, sku string, qty int) (int, error) {\n\tp, err := lookup(sku)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf(\"pricing order %d: %w\", id, err)\n\t}\n\treturn p * qty, nil\n}\n\nfunc main() {\n\tfor i, sku := range []string{\"OATS\", \"OATZ\", \"TEA\"} {\n\t\ttotal, err := priceOrder(i+1, sku, 2)\n\t\tswitch {\n\t\tcase err == nil:\n\t\t\tfmt.Println(\"ok\", total)\n\t\tcase errors.Is(err, ErrNotFound):\n\t\t\tfmt.Println(\"unknown item:\", err)\n\t\tcase errors.Is(err, ErrOutOfStock):\n\t\t\tfmt.Println(\"suggest substitute:\", err)\n\t\t}\n\t}\n\tjoined := errors.Join(errors.New(\"name required\"), errors.New(\"zip must be 5 digits\"))\n\tfmt.Println(joined)\n}",
"task": "<p>Build a checkout with layered errors. Define sentinels <code>ErrNoSuchCoupon</code> and <code>ErrExpired</code>. <code>func coupon(code string, today int) (int, error)</code>: <code>\"SAVE10\"</code> is 10% valid until day 30, <code>\"OLD5\"</code> is 5% but expired after day 10 (wrap ErrExpired as <code>coupon OLD5: expired</code>), anything else wraps ErrNoSuchCoupon (<code>coupon XYZ: no such coupon</code>). <code>func checkout(cents int, code string, today int) (int, error)</code> wraps coupon errors with <code>checkout: %w</code>. In main, for codes SAVE10, OLD5, XYZ on day 20 with a 5000-cent cart: print the total, or for expired coupons print <code>expired, charging full price 5000</code> (using <code>errors.Is</code>), or otherwise the error. Expected:</p>\n<pre><code>total 4500\nexpired, charging full price 5000\nerror: checkout: coupon XYZ: no such coupon</code></pre>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/errors\\.New\\(/.test(code) && /%w/.test(code), \"Define sentinel errors and wrap them with %w.\");\nassert(/errors\\.Is\\(/.test(code), \"Check with errors.Is.\");\nassert(out.trim() === \"total 4500\\nexpired, charging full price 5000\\nerror: checkout: coupon XYZ: no such coupon\", \"Check the three lines.\");",
"h": "return 0, fmt.Errorf(\"coupon %s: %w\", code, ErrExpired)",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar (\n\tErrNoSuchCoupon = errors.New(\"no such coupon\")\n\tErrExpired      = errors.New(\"expired\")\n)\n\nfunc coupon(code string, today int) (int, error) {\n\tswitch code {\n\tcase \"SAVE10\":\n\t\tif today > 30 {\n\t\t\treturn 0, fmt.Errorf(\"coupon %s: %w\", code, ErrExpired)\n\t\t}\n\t\treturn 10, nil\n\tcase \"OLD5\":\n\t\tif today > 10 {\n\t\t\treturn 0, fmt.Errorf(\"coupon %s: %w\", code, ErrExpired)\n\t\t}\n\t\treturn 5, nil\n\tdefault:\n\t\treturn 0, fmt.Errorf(\"coupon %s: %w\", code, ErrNoSuchCoupon)\n\t}\n}\n\nfunc checkout(cents int, code string, today int) (int, error) {\n\tpct, err := coupon(code, today)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf(\"checkout: %w\", err)\n\t}\n\treturn cents - cents*pct/100, nil\n}\n\nfunc main() {\n\tfor _, code := range []string{\"SAVE10\", \"OLD5\", \"XYZ\"} {\n\t\ttotal, err := checkout(5000, code, 20)\n\t\tswitch {\n\t\tcase err == nil:\n\t\t\tfmt.Println(\"total\", total)\n\t\tcase errors.Is(err, ErrExpired):\n\t\t\tfmt.Println(\"expired, charging full price\", 5000)\n\t\tdefault:\n\t\t\tfmt.Println(\"error:\", err)\n\t\t}\n\t}\n}",
"deeper": "<p>Sentinels make error kinds part of a package's API: callers compare with <code>errors.Is</code>, not by matching message text, which can change. Common standard-library sentinels: <code>io.EOF</code>, <code>os.ErrNotExist</code>, <code>sql.ErrNoRows</code>, <code>context.DeadlineExceeded</code>.</p>\n<p>Wrapping at each layer builds a readable trail without stack traces: \"checkout: coupon XYZ: no such coupon\" tells you exactly where it went wrong. The Go blog's \"Working with Errors in Go 1.13\" is the reference for this style.</p>",
"terms": [
[
"sentinel error",
"A predeclared error value callers compare against (ErrNotFound)."
],
[
"wrapping",
"Embedding an error inside another with %w to add context."
],
[
"errors.Is",
"Reports whether any error in a chain matches a target."
],
[
"errors.Join",
"Combines several errors into one."
]
],
"mistakes": [
"Wrapping with %v (breaks errors.Is).",
"Comparing error strings.",
"Logging and returning the same error (double handling)."
],
"recap": [
"Sentinels: var ErrX = errors.New(\"...\").",
"Wrap: fmt.Errorf(\"context: %w\", err).",
"Check: errors.Is(err, ErrX).",
"Lowercase messages, handle once."
],
"qs": [
{
"q": "What's printed?",
"w": "Is walks the chain.",
"p": 1,
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrX = errors.New(\"x\")\n\nfunc main() {\n\terr := fmt.Errorf(\"outer: %w\", fmt.Errorf(\"inner: %w\", ErrX))\n\tfmt.Println(err, errors.Is(err, ErrX))\n}",
"a": "outer: inner: x true"
},
{
"q": "Which fmt verb wraps an error so errors.Is can find it?",
"w": "%v only copies the text.",
"a": "%w"
},
{
"q": "What's printed?",
"w": "%v doesn't wrap.",
"p": 1,
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrX = errors.New(\"x\")\n\nfunc main() {\n\terr := fmt.Errorf(\"outer: %v\", ErrX)\n\tfmt.Println(errors.Is(err, ErrX))\n}",
"a": "false"
},
{
"q": "Why compare errors with errors.Is instead of err.Error() == \"not found\"?",
"w": "Robust checks.",
"o": [
"Messages can change and wrapping adds text; Is checks identity through the chain",
"Error() is slow",
"Strings can't be compared"
],
"a": 0
},
{
"q": "Which function combines several errors into one?",
"w": "Go 1.20+.",
"o": [
"errors.Join",
"errors.Merge",
"fmt.Join"
],
"a": 0
},
{
"q": "What's the Go convention for error message style?",
"w": "checkout: coupon: expired.",
"o": [
"Lowercase, no trailing punctuation, so they chain cleanly",
"Capitalised full sentences",
"ALL CAPS"
],
"a": 0
}
],
"exOut": "ok 698\nunknown item: pricing order 2: lookup OATZ: not found\nsuggest substitute: pricing order 3: lookup TEA: out of stock\nname required\nzip must be 5 digits"
},
{
"t": "Custom error types and errors.As",
"m": 14,
"b": "<p>When callers need more than \"which error\" (a field name, a status code, a retry-after time), define an error <strong>type</strong>:</p>\n<pre><code>type ValidationError struct {\n\tField   string\n\tMessage string\n}\nfunc (e *ValidationError) Error() string { return e.Field + \": \" + e.Message }\n\nerr := validate(form)                         // may be wrapped several times\nvar ve *ValidationError\nif errors.As(err, &amp;ve) {                     // finds it anywhere in the chain\n\thighlight(ve.Field)\n}</code></pre>\n<ul><li><code>errors.As</code> takes a pointer to a variable of the error type; it sets the variable and returns true if a matching error is in the chain.</li><li>A custom error type can wrap another error by having an <code>Unwrap() error</code> method, so <code>errors.Is</code> still sees the cause.</li><li>Use pointer receivers for error types and return them as <code>error</code>, remembering the typed-nil trap: return a literal <code>nil</code> on success.</li><li>Choose: sentinel when the kind is enough; type when callers need data; opaque errors (just the message) when callers shouldn't depend on details.</li></ul>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"time\"\n)\n\ntype ValidationError struct {\n\tField   string\n\tMessage string\n}\n\nfunc (e *ValidationError) Error() string { return e.Field + \": \" + e.Message }\n\ntype RetryError struct {\n\tAfter time.Duration\n\tErr   error\n}\n\nfunc (e *RetryError) Error() string { return fmt.Sprintf(\"retry after %v: %v\", e.After, e.Err) }\nfunc (e *RetryError) Unwrap() error { return e.Err }\n\nvar ErrBusy = errors.New(\"payment gateway busy\")\n\nfunc submit(name string, attempt int) error {\n\tif name == \"\" {\n\t\treturn fmt.Errorf(\"submit: %w\", &ValidationError{\"name\", \"required\"})\n\t}\n\tif attempt == 1 {\n\t\treturn &RetryError{After: 2 * time.Second, Err: ErrBusy}\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tfor _, tc := range []struct {\n\t\tname    string\n\t\tattempt int\n\t}{{\"\", 1}, {\"Ana\", 1}, {\"Ana\", 2}} {\n\t\terr := submit(tc.name, tc.attempt)\n\t\tvar ve *ValidationError\n\t\tvar re *RetryError\n\t\tswitch {\n\t\tcase err == nil:\n\t\t\tfmt.Println(\"submitted\")\n\t\tcase errors.As(err, &ve):\n\t\t\tfmt.Println(\"fix field\", ve.Field, \"-\", err)\n\t\tcase errors.As(err, &re):\n\t\t\tfmt.Println(\"waiting\", re.After, \"busy:\", errors.Is(err, ErrBusy))\n\t\t}\n\t}\n}",
"task": "<p>Create <code>type DeclineError struct { Code string; Retryable bool }</code> with <code>Error()</code> returning <code>declined (CODE)</code>. <code>func authorize(cents int, card string) error</code>: cards ending in <code>\"0000\"</code> decline with code <code>\"stolen\"</code> (not retryable); amounts over 50000 decline with <code>\"limit\"</code> (retryable); otherwise succeed (return a literal <code>nil</code>). Wrap declines as <code>authorize card ...XXXX: %w</code> (last 4 digits). In main, for (2500, \"4111111111111111\"), (2500, \"4000000000000000\"), (60000, \"4111111111111111\"), print <code>approved</code>, or <code>do not retry: declined (stolen)</code> / <code>retry later: declined (limit)</code> using <code>errors.As</code>, then print the full wrapped message of the last error.</p>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/type\\s+DeclineError\\s+struct/.test(code), \"Define DeclineError.\");\nassert(/errors\\.As\\(\\s*\\w+\\s*,\\s*&\\w+\\s*\\)/.test(code), \"Use errors.As(err, &target).\");\nassert(out.trim() === \"approved\\ndo not retry: declined (stolen)\\nretry later: declined (limit)\\nauthorize card ...1111: declined (limit)\", \"Check the four lines.\");",
"h": "var de *DeclineError; if errors.As(err, &de) { if de.Retryable { ... } }",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype DeclineError struct {\n\tCode      string\n\tRetryable bool\n}\n\nfunc (e *DeclineError) Error() string { return \"declined (\" + e.Code + \")\" }\n\nfunc authorize(cents int, card string) error {\n\tlast4 := card[len(card)-4:]\n\tvar de *DeclineError\n\tswitch {\n\tcase strings.HasSuffix(card, \"0000\"):\n\t\tde = &DeclineError{Code: \"stolen\"}\n\tcase cents > 50000:\n\t\tde = &DeclineError{Code: \"limit\", Retryable: true}\n\tdefault:\n\t\treturn nil\n\t}\n\treturn fmt.Errorf(\"authorize card ...%s: %w\", last4, de)\n}\n\nfunc main() {\n\tvar last error\n\tattempts := []struct {\n\t\tcents int\n\t\tcard  string\n\t}{{2500, \"4111111111111111\"}, {2500, \"4000000000000000\"}, {60000, \"4111111111111111\"}}\n\tfor _, a := range attempts {\n\t\terr := authorize(a.cents, a.card)\n\t\tif err == nil {\n\t\t\tfmt.Println(\"approved\")\n\t\t\tcontinue\n\t\t}\n\t\tlast = err\n\t\tvar de *DeclineError\n\t\tif errors.As(err, &de) {\n\t\t\tif de.Retryable {\n\t\t\t\tfmt.Println(\"retry later:\", de)\n\t\t\t} else {\n\t\t\t\tfmt.Println(\"do not retry:\", de)\n\t\t\t}\n\t\t}\n\t}\n\tfmt.Println(last)\n}",
"deeper": "<p>Note the solution returns a literal <code>nil</code> in the success case, before <code>de</code> is ever wrapped. If it had returned <code>de</code> directly as an <code>error</code> while it was still a nil <code>*DeclineError</code>, callers would see a non-nil error with nothing in it.</p>\n<p>Real payment APIs return structured decline codes (do_not_honor, insufficient_funds, expired_card) precisely so clients can decide whether to retry, ask for another card, or stop. Modelling them as typed errors keeps that decision logic clean.</p>",
"terms": [
[
"custom error type",
"A type with an Error() string method carrying extra data."
],
[
"errors.As",
"Finds the first error in a chain assignable to a target type."
],
[
"Unwrap",
"A method returning the wrapped error, enabling Is and As to see through."
],
[
"opaque error",
"An error callers shouldn't inspect beyond its message."
]
],
"mistakes": [
"Passing a non-pointer to errors.As.",
"Returning a typed nil as error.",
"Type-asserting err.(*T) directly (misses wrapped errors)."
],
"recap": [
"type E struct{...}; func (e *E) Error() string.",
"errors.As(err, &target) for data.",
"Unwrap() to expose causes.",
"Literal nil on success."
],
"qs": [
{
"q": "What's printed?",
"w": "As finds it through the wrapping.",
"p": 1,
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype CodeErr struct{ Code int }\n\nfunc (e *CodeErr) Error() string { return fmt.Sprint(\"code \", e.Code) }\n\nfunc main() {\n\terr := fmt.Errorf(\"wrap: %w\", &CodeErr{404})\n\tvar ce *CodeErr\n\tfmt.Println(errors.As(err, &ce), ce.Code)\n}",
"a": "true 404"
},
{
"q": "Why prefer errors.As over err.(*CodeErr)?",
"w": "Wrapping hides the type.",
"o": [
"As searches the whole wrapped chain; a direct assertion only checks the outermost error",
"Assertions don't work on errors",
"As is faster"
],
"a": 0
},
{
"q": "What must you pass as the second argument to errors.As?",
"w": "&target.",
"o": [
"A pointer to a variable of the target error type",
"The error type's name as a string",
"A new error value"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Unwrap exposes the cause.",
"p": 1,
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrBase = errors.New(\"base\")\n\ntype W struct{ err error }\n\nfunc (w W) Error() string { return \"w: \" + w.err.Error() }\nfunc (w W) Unwrap() error { return w.err }\n\nfunc main() {\n\tfmt.Println(errors.Is(W{ErrBase}, ErrBase))\n}",
"a": "true"
},
{
"q": "When is a custom error type better than a sentinel?",
"w": "Sentinels for kinds, types for data.",
"o": [
"When callers need extra data such as a field name or retry delay",
"Always",
"Never"
],
"a": 0
},
{
"q": "Which method lets errors.Is see the error wrapped inside a custom type?",
"w": "Unwrap() error.",
"a": "Unwrap"
}
],
"exOut": "fix field name - submit: name: required\nwaiting 2s busy: true\nsubmitted"
},
{
"t": "panic and recover",
"m": 12,
"b": "<p>A <strong>panic</strong> is for situations that should never happen: a programming bug or an impossible state. It stops normal execution, runs deferred functions as it unwinds, and crashes the program with a stack trace unless recovered.</p>\n<pre><code>panic(\"unreachable: unknown status\")\nmust := regexp.MustCompile(`^SKU-\\d+$`)   // Must* functions panic on bad constant input\n\nfunc safe(f func()) (err error) {\n\tdefer func() {\n\t\tif r := recover(); r != nil {\n\t\t\terr = fmt.Errorf(\"recovered: %v\", r)\n\t\t}\n\t}()\n\tf()\n\treturn nil\n}</code></pre>\n<ul><li>Run-time errors panic too: nil map writes, nil pointer dereferences, index out of range, failed single-value type assertions, integer division by zero.</li><li>Use errors, not panics, for anything a caller could reasonably expect: bad input, missing files, network failures.</li><li><code>recover</code> only works inside a deferred function in the panicking goroutine. Servers use it at request boundaries so one bad request doesn't kill the process (net/http does this for you).</li><li>A panic in a goroutine that isn't recovered crashes the whole program.</li></ul>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"regexp\"\n)\n\nvar skuPattern = regexp.MustCompile(`^SKU-\\d{4}$`)\n\nfunc safe(name string, f func()) (err error) {\n\tdefer func() {\n\t\tif r := recover(); r != nil {\n\t\t\terr = fmt.Errorf(\"%s recovered: %v\", name, r)\n\t\t}\n\t}()\n\tf()\n\treturn nil\n}\n\nfunc divide(a, b int) (int, error) {\n\tif b == 0 {\n\t\treturn 0, errors.New(\"divide by zero\")\n\t}\n\treturn a / b, nil\n}\n\nfunc main() {\n\tfmt.Println(skuPattern.MatchString(\"SKU-1042\"), skuPattern.MatchString(\"SKU-12\"))\n\tfmt.Println(safe(\"map\", func() {\n\t\tvar m map[string]int\n\t\tm[\"x\"] = 1\n\t}))\n\tfmt.Println(safe(\"index\", func() {\n\t\ts := []int{1, 2}\n\t\ti := 5\n\t\t_ = s[i]\n\t}))\n\tfmt.Println(safe(\"ok\", func() {}))\n\tfmt.Println(divide(10, 0))\n}",
"task": "<p>Write a request handler wrapper like a web server's: <code>func handle(name string, h func() string) (resp string)</code> that returns <code>h()</code> normally, but if <code>h</code> panics, recovers and returns <code>500 NAME: VALUE</code> (the panic value). Run three handlers: one returning <code>\"200 ok\"</code>, one that panics with <code>\"inventory corrupted\"</code>, and one that triggers a nil-map write. Print each response; the third prints <code>500 tally: assignment to entry in nil map</code>. Then print <code>server still running</code>.</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/recover\\(\\)/.test(code) && /defer\\s+func/.test(code), \"Recover inside a deferred function.\");\nassert(/\\(\\s*resp\\s+string\\s*\\)/.test(code), \"Use a named result resp so the deferred function can set it.\");\nassert(out.trim() === \"200 ok\\n500 restock: inventory corrupted\\n500 tally: assignment to entry in nil map\\nserver still running\", \"Check the four lines.\");",
"h": "defer func() { if r := recover(); r != nil { resp = fmt.Sprintf(\"500 %s: %v\", name, r) } }()",
"s": "package main\n\nimport \"fmt\"\n\nfunc handle(name string, h func() string) (resp string) {\n\tdefer func() {\n\t\tif r := recover(); r != nil {\n\t\t\tresp = fmt.Sprintf(\"500 %s: %v\", name, r)\n\t\t}\n\t}()\n\treturn h()\n}\n\nfunc main() {\n\tfmt.Println(handle(\"health\", func() string { return \"200 ok\" }))\n\tfmt.Println(handle(\"restock\", func() string { panic(\"inventory corrupted\") }))\n\tfmt.Println(handle(\"tally\", func() string {\n\t\tvar counts map[string]int\n\t\tcounts[\"oats\"]++\n\t\treturn \"200 counted\"\n\t}))\n\tfmt.Println(\"server still running\")\n}",
"deeper": "<p>The recovered value for a run-time error is a <code>runtime.Error</code>, whose message here is \"assignment to entry in nil map\". In production you'd also log the stack trace (<code>debug.Stack()</code>) so the bug can be fixed; recovering without logging hides problems.</p>\n<p>Go deliberately has no exceptions for ordinary control flow. The rule of thumb from Effective Go: within a package you may use panic to unwind deep recursion, but convert it to an error at the package boundary; never let a panic escape to callers as your API's error mechanism.</p>",
"terms": [
[
"panic",
"Abrupt failure that unwinds the stack, running deferred calls."
],
[
"recover",
"Stops a panic and returns its value, inside a deferred function."
],
[
"Must function",
"A helper that panics on error, for constant inputs known at startup."
],
[
"runtime error",
"A panic raised by the runtime (nil map, bad index...)."
]
],
"mistakes": [
"Panicking on bad user input.",
"Recovering silently without logging.",
"Expecting recover to catch panics in other goroutines."
],
"recap": [
"panic for bugs and impossible states.",
"Errors for expected failures.",
"recover in a deferred func at boundaries.",
"Unrecovered goroutine panics crash the program."
],
"qs": [
{
"q": "What's printed?",
"w": "Deferred recover stops the panic.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdefer func() {\n\t\tr := recover()\n\t\tfmt.Println(\"recovered:\", r)\n\t}()\n\tpanic(\"bad state\")\n}",
"a": "recovered: bad state"
},
{
"q": "Should invalid user input cause a panic?",
"w": "Panic is for bugs.",
"o": [
"No, return an error",
"Yes, it's exceptional"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Index out of range, recovered.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc f() (n int) {\n\tdefer func() {\n\t\tif recover() != nil {\n\t\t\tn = -1\n\t\t}\n\t}()\n\tvar s []int\n\treturn s[3]\n}\n\nfunc main() {\n\tfmt.Println(f())\n}",
"a": "-1"
},
{
"q": "Where must recover be called to work?",
"w": "Otherwise it returns nil.",
"o": [
"Directly in a deferred function, in the panicking goroutine",
"Anywhere in main",
"In any goroutine"
],
"a": 0
},
{
"q": "What naming prefix signals a function that panics instead of returning an error?",
"w": "regexp.MustCompile.",
"a": "Must"
},
{
"q": "What happens if a goroutine panics and nothing recovers?",
"w": "Recover per goroutine if needed.",
"o": [
"The whole program crashes",
"Only that goroutine stops",
"The panic is ignored"
],
"a": 0
}
],
"exOut": "true false\nmap recovered: assignment to entry in nil map\nindex recovered: runtime error: index out of range [5] with length 2\n<nil>\n0 divide by zero"
},
{
"t": "Level project: a payment processor",
"m": 40,
"project": true,
"b": "<p>Build a checkout payment processor that tries a customer's payment methods in order and handles each kind of failure correctly. Requirements:</p>\n<ul><li><code>type Method interface { Name() string; Charge(cents int) (ref string, err error) }</code>, with implementations <code>*GiftCard</code> (balance; partial charges allowed: it charges what it can and returns an <code>*InsufficientError{Charged, Remaining int}</code>), <code>Card</code> (declines via <code>*DeclineError{Code string; Retryable bool}</code>; cards ending in 0000 are \"stolen\", charges over $500 hit a retryable \"limit\"), and <code>Cash</code> (always succeeds).</li><li>A sentinel <code>ErrNoMethods</code> returned when the methods run out with money still owed.</li><li><code>func Pay(total int, methods []Method) (Receipt, error)</code>: try methods in order; on <code>*InsufficientError</code>, record the partial charge and continue with the remainder; on a non-retryable decline, stop trying <em>cards</em> but continue with other methods; return a receipt of payments.</li><li><code>Receipt</code> has a <code>String()</code> method listing payments.</li><li>A <code>Refunder</code> interface (<code>Refund(ref string) string</code>) implemented only by Card, discovered with a type assertion when voiding a receipt.</li></ul>\n<p>The demo must print:</p>\n<pre><code>order 1: gift card $20.00, card 4417 $42.50\norder 2: cash $35.00 (card 0000 declined: stolen)\norder 3: failed: pay: card 4417 declined: limit (retryable): no payment methods left, $700.00 owed\nvoid order 1: refunded ch-4417-4250</code></pre>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype InsufficientError struct{ Charged, Remaining int }\n\nfunc (e *InsufficientError) Error() string {\n\treturn fmt.Sprintf(\"charged %d, %d remaining\", e.Charged, e.Remaining)\n}\n\nfunc main() {\n\terr := fmt.Errorf(\"gift card: %w\", &InsufficientError{2000, 4250})\n\tvar ie *InsufficientError\n\tif errors.As(err, &ie) {\n\t\tfmt.Println(\"partial:\", ie.Charged, \"still owe\", ie.Remaining)\n\t}\n}",
"task": "<p>Implement the processor so that the demo in the starter produces the expected receipts and errors.</p>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\t// Order 1: $62.50 with a gift card holding $20.00 and card 4111...4417.\n\t// Order 2: $35.00 with stolen card ...0000 and then Cash.\n\t// Order 3: $700.00 with card ...4417 only (limit decline, retryable).\n\t// Order 4: void order 1's receipt: refund through any method that implements Refunder.\n}",
"ck": "assert(/type\\s+Method\\s+interface/.test(code), \"Define the Method interface.\");\nassert(/type\\s+InsufficientError\\s+struct/.test(code) && /type\\s+DeclineError\\s+struct/.test(code), \"Define InsufficientError and DeclineError.\");\nassert(/ErrNoMethods\\s*=\\s*errors\\.New/.test(code), \"Define the ErrNoMethods sentinel.\");\nassert(/errors\\.As\\(/.test(code) && /errors\\.Is\\(/.test(code), \"Use errors.As and errors.Is.\");\nassert(/\\.\\(Refunder\\)/.test(code), \"Discover refund support with a type assertion to Refunder.\");\nassert(out.trim() === \"order 1: gift card $20.00, card 4417 $42.50\\norder 2: cash $35.00 (card 0000 declined: stolen)\\norder 3: failed: pay: card 4417 declined: limit (retryable): no payment methods left, $700.00 owed\\nvoid order 1: refunded ch-4417-4250\", \"Check the output line by line.\");",
"h": "For each method: ref, err := m.Charge(remaining); var ie *InsufficientError; var de *DeclineError; switch { case err == nil: ...; case errors.As(err, &ie): ...; case errors.As(err, &de): ... }",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nvar ErrNoMethods = errors.New(\"no payment methods left\")\n\ntype Method interface {\n\tName() string\n\tCharge(cents int) (ref string, err error)\n}\n\ntype Refunder interface {\n\tRefund(ref string) string\n}\n\ntype InsufficientError struct{ Charged, Remaining int }\n\nfunc (e *InsufficientError) Error() string {\n\treturn fmt.Sprintf(\"charged %s, %s remaining\", money(e.Charged), money(e.Remaining))\n}\n\ntype DeclineError struct {\n\tCode      string\n\tRetryable bool\n}\n\nfunc (e *DeclineError) Error() string {\n\tif e.Retryable {\n\t\treturn \"declined: \" + e.Code + \" (retryable)\"\n\t}\n\treturn \"declined: \" + e.Code\n}\n\nfunc money(c int) string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\ntype GiftCard struct{ balance int }\n\nfunc (g *GiftCard) Name() string { return \"gift card\" }\nfunc (g *GiftCard) Charge(cents int) (string, error) {\n\tif g.balance >= cents {\n\t\tg.balance -= cents\n\t\treturn \"gc\", nil\n\t}\n\tcharged := g.balance\n\tg.balance = 0\n\treturn \"gc\", &InsufficientError{Charged: charged, Remaining: cents - charged}\n}\n\ntype Card struct{ Number string }\n\nfunc (c Card) last4() string { return c.Number[len(c.Number)-4:] }\nfunc (c Card) Name() string  { return \"card \" + c.last4() }\nfunc (c Card) Charge(cents int) (string, error) {\n\tif strings.HasSuffix(c.Number, \"0000\") {\n\t\treturn \"\", &DeclineError{Code: \"stolen\"}\n\t}\n\tif cents > 50000 {\n\t\treturn \"\", &DeclineError{Code: \"limit\", Retryable: true}\n\t}\n\treturn fmt.Sprintf(\"ch-%s-%d\", c.last4(), cents), nil\n}\nfunc (c Card) Refund(ref string) string { return \"refunded \" + ref }\n\ntype Cash struct{}\n\nfunc (Cash) Name() string                    { return \"cash\" }\nfunc (Cash) Charge(cents int) (string, error) { return \"cash\", nil }\n\ntype Payment struct {\n\tMethod Method\n\tCents  int\n\tRef    string\n}\n\ntype Receipt struct {\n\tPayments []Payment\n\tNotes    []string\n}\n\nfunc (r Receipt) String() string {\n\tparts := make([]string, 0, len(r.Payments))\n\tfor _, p := range r.Payments {\n\t\tparts = append(parts, p.Method.Name()+\" \"+money(p.Cents))\n\t}\n\ts := strings.Join(parts, \", \")\n\tif len(r.Notes) > 0 {\n\t\ts += \" (\" + strings.Join(r.Notes, \"; \") + \")\"\n\t}\n\treturn s\n}\n\nfunc Pay(total int, methods []Method) (Receipt, error) {\n\tvar r Receipt\n\tremaining := total\n\tcardsBlocked := false\n\tvar lastErr error\n\tfor _, m := range methods {\n\t\tif remaining == 0 {\n\t\t\tbreak\n\t\t}\n\t\tif _, isCard := m.(Card); isCard && cardsBlocked {\n\t\t\tcontinue\n\t\t}\n\t\tref, err := m.Charge(remaining)\n\t\tvar ie *InsufficientError\n\t\tvar de *DeclineError\n\t\tswitch {\n\t\tcase err == nil:\n\t\t\tr.Payments = append(r.Payments, Payment{m, remaining, ref})\n\t\t\tremaining = 0\n\t\tcase errors.As(err, &ie):\n\t\t\tr.Payments = append(r.Payments, Payment{m, ie.Charged, ref})\n\t\t\tremaining = ie.Remaining\n\t\tcase errors.As(err, &de):\n\t\t\tlastErr = fmt.Errorf(\"%s %w\", m.Name(), err)\n\t\t\tr.Notes = append(r.Notes, lastErr.Error())\n\t\t\tif !de.Retryable {\n\t\t\t\tcardsBlocked = true\n\t\t\t}\n\t\tdefault:\n\t\t\treturn r, err\n\t\t}\n\t}\n\tif remaining > 0 {\n\t\tif lastErr != nil {\n\t\t\treturn r, fmt.Errorf(\"pay: %w: %w, %s owed\", lastErr, ErrNoMethods, money(remaining))\n\t\t}\n\t\treturn r, fmt.Errorf(\"pay: %w, %s owed\", ErrNoMethods, money(remaining))\n\t}\n\treturn r, nil\n}\n\nfunc main() {\n\tcard := Card{\"4111111111114417\"}\n\tstolen := Card{\"4000000000000000\"}\n\tr1, _ := Pay(6250, []Method{&GiftCard{balance: 2000}, card})\n\tfmt.Println(\"order 1:\", r1.Payments[0].Method.Name(), money(r1.Payments[0].Cents)+\",\", r1.Payments[1].Method.Name(), money(r1.Payments[1].Cents))\n\tr2, _ := Pay(3500, []Method{stolen, Cash{}})\n\tfmt.Println(\"order 2:\", r2)\n\t_, err := Pay(70000, []Method{card})\n\tif errors.Is(err, ErrNoMethods) {\n\t\tfmt.Println(\"order 3: failed:\", err)\n\t}\n\tfor _, p := range r1.Payments {\n\t\tif rf, ok := p.Method.(Refunder); ok {\n\t\t\tfmt.Println(\"void order 1:\", rf.Refund(p.Ref))\n\t\t}\n\t}\n}",
"deeper": "<p><code>fmt.Errorf</code> with two <code>%w</code> verbs (Go 1.20+) wraps both errors, so <code>errors.Is(err, ErrNoMethods)</code> and <code>errors.As(err, &amp;de)</code> both succeed on order 3's error.</p>\n<p>The note for order 2 uses the decline's text without the method prefix being lost, and voiding uses an optional-capability check: gift cards and cash don't implement Refunder, so only the card payment is refunded. Real processors work the same way: some tenders can be refunded electronically, others need a manual step.</p>",
"terms": [
[
"tender",
"A form of payment (cash, card, gift card)."
],
[
"partial authorisation",
"Charging part of an amount when the balance is insufficient."
],
[
"void",
"Cancelling a completed transaction and refunding it."
]
],
"mistakes": [
"Stopping at the first failure instead of trying the next method.",
"Retrying non-retryable declines.",
"Losing partial charges when a later method fails."
],
"recap": [
"Interfaces for interchangeable payment methods.",
"Typed errors carry data; sentinels signal kinds.",
"errors.As and errors.Is through wrapping.",
"Optional capabilities via type assertions."
],
"mac": "<p>On your Mac, add a <code>StoreCredit</code> method and a table-driven test in <code>pay_test.go</code> covering each order, then run <code>go test -v</code>.</p>",
"qs": [
{
"q": "On order 1, how much does the card charge after the $20.00 gift card?",
"w": "6250 − 2000 = 4250 cents.",
"a": "$42.50"
},
{
"q": "Why does Pay keep trying other methods after the stolen-card decline?",
"w": "Non-retryable blocks cards only.",
"o": [
"Only further cards are blocked; cash can still pay",
"Declines are ignored",
"The decline is retryable"
],
"a": 0
},
{
"q": "Which error type tells Pay how much a gift card covered?",
"w": "It carries Charged and Remaining.",
"a": [
"*InsufficientError",
"InsufficientError"
]
},
{
"q": "How many %w verbs can one fmt.Errorf call use since Go 1.20?",
"w": "Each is wrapped.",
"o": [
"Several",
"Exactly one"
],
"a": 0
},
{
"q": "Why does voiding refund only the card payment?",
"w": "Optional capability.",
"o": [
"Only Card implements Refunder",
"Gift cards are refunded automatically",
"Cash payments can't be voided"
],
"a": 0
},
{
"q": "What does errors.Is(err, ErrNoMethods) check on order 3?",
"w": "Chain search.",
"o": [
"Whether the sentinel is anywhere in the wrapped chain",
"Whether the message contains \"no methods\"",
"Whether err is exactly ErrNoMethods"
],
"a": 0
}
],
"exOut": "partial: 2000 still owe 4250"
}
],
"predict": [
{
"c": "package main\n\nimport \"fmt\"\n\ntype I interface{ M() int }\ntype T struct{ n int }\n\nfunc (t T) M() int { return t.n * 2 }\n\nfunc main() {\n\tvar i I = T{4}\n\tfmt.Println(i.M())\n}",
"o": [
"8",
"4"
],
"a": "8",
"why": "Interface call."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar x any = 3.0\n\t_, isInt := x.(int)\n\tf, isFloat := x.(float64)\n\tfmt.Println(isInt, isFloat, f)\n}",
"o": [
"false true 3",
"true true 3"
],
"a": "false true 3",
"why": "3.0 is a float64."
},
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\te1 := errors.New(\"x\")\n\te2 := errors.New(\"x\")\n\tfmt.Println(e1 == e2, e1.Error() == e2.Error())\n}",
"o": [
"false true",
"true true"
],
"a": "false true",
"why": "Distinct values, same text."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype E struct{}\n\nfunc (*E) Error() string { return \"e\" }\n\nfunc get() error {\n\tvar p *E\n\treturn p\n}\n\nfunc main() {\n\tfmt.Println(get() == nil)\n}",
"o": [
"false",
"true"
],
"a": "false",
"why": "A typed nil inside an interface."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdefer fmt.Println(\"deferred runs\")\n\tdefer func() { recover() }()\n\tpanic(\"x\")\n}",
"o": [
"deferred runs",
"panic: x"
],
"a": "deferred runs",
"why": "Recovered; deferred calls still run."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tvar w strings.Builder\n\tn, _ := fmt.Fprint(&w, \"ab\", 12)\n\tfmt.Println(n, w.String())\n}",
"o": [
"4 ab12",
"5 ab 12"
],
"a": "4 ab12",
"why": "Fprint adds spaces only between non-strings."
},
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrA = errors.New(\"a\")\n\nfunc main() {\n\terr := errors.Join(errors.New(\"b\"), ErrA)\n\tfmt.Println(errors.Is(err, ErrA))\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "Join's chain includes both."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype S struct{}\n\nfunc (S) String() string { return \"custom\" }\n\nfunc main() {\n\tfmt.Println(S{}, []S{{}})\n}",
"o": [
"custom [custom]",
"{} [{}]"
],
"a": "custom [custom]",
"why": "String is used inside slices too."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc describe(i interface{ Len() int }) int { return i.Len() * 10 }\n\ntype L []int\n\nfunc (l L) Len() int { return len(l) }\n\nfunc main() {\n\tfmt.Println(describe(L{1, 2, 3}))\n}",
"o": [
"30",
"3"
],
"a": "30",
"why": "An inline interface type."
},
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\terr := fmt.Errorf(\"ctx: %w\", errors.New(\"root\"))\n\tfmt.Println(errors.Unwrap(err))\n}",
"o": [
"root",
"ctx: root"
],
"a": "root",
"why": "One level unwrapped."
}
],
"bugs": [
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find(sku string) error { return fmt.Errorf(\"find %s: %v\", sku, ErrNotFound) }\n\nfunc main() {\n\tfmt.Println(errors.Is(find(\"OATS\"), ErrNotFound))\n}",
"o": "true",
"tip": "%v copies only the text, so the sentinel isn't wrapped. Use %w.",
"fix": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find(sku string) error { return fmt.Errorf(\"find %s: %w\", sku, ErrNotFound) }\n\nfunc main() {\n\tfmt.Println(errors.Is(find(\"OATS\"), ErrNotFound))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype ValidationError struct{ Field string }\n\nfunc (e *ValidationError) Error() string { return e.Field + \" invalid\" }\n\nfunc validate(name string) error {\n\tvar ve *ValidationError\n\tif name == \"\" {\n\t\tve = &ValidationError{\"name\"}\n\t}\n\treturn ve\n}\n\nfunc main() {\n\tif err := validate(\"Ana\"); err != nil {\n\t\tfmt.Println(\"invalid\")\n\t} else {\n\t\tfmt.Println(\"valid\")\n\t}\n}",
"o": "valid",
"tip": "Returning a nil *ValidationError as error gives a non-nil interface. Return a literal nil on success.",
"fix": "package main\n\nimport \"fmt\"\n\ntype ValidationError struct{ Field string }\n\nfunc (e *ValidationError) Error() string { return e.Field + \" invalid\" }\n\nfunc validate(name string) error {\n\tif name == \"\" {\n\t\treturn &ValidationError{\"name\"}\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tif err := validate(\"Ana\"); err != nil {\n\t\tfmt.Println(\"invalid\")\n\t} else {\n\t\tfmt.Println(\"valid\")\n\t}\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n)\n\ntype CodeErr struct{ Code int }\n\nfunc (e *CodeErr) Error() string { return fmt.Sprint(\"code \", e.Code) }\n\nfunc call() error { return fmt.Errorf(\"call: %w\", &CodeErr{503}) }\n\nfunc main() {\n\tif ce, ok := call().(*CodeErr); ok {\n\t\tfmt.Println(\"status\", ce.Code)\n\t} else {\n\t\tfmt.Println(\"unknown error\")\n\t}\n}",
"o": "status 503",
"tip": "The direct assertion only checks the outer (wrapping) error. Use errors.As.",
"fix": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype CodeErr struct{ Code int }\n\nfunc (e *CodeErr) Error() string { return fmt.Sprint(\"code \", e.Code) }\n\nfunc call() error { return fmt.Errorf(\"call: %w\", &CodeErr{503}) }\n\nfunc main() {\n\tvar ce *CodeErr\n\tif errors.As(call(), &ce) {\n\t\tfmt.Println(\"status\", ce.Code)\n\t} else {\n\t\tfmt.Println(\"unknown error\")\n\t}\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Counter struct{ n int }\n\nfunc (c *Counter) Inc() { c.n++ }\n\ntype Incer interface{ Inc() }\n\nfunc bumpAll(items []Incer) {\n\tfor _, i := range items {\n\t\ti.Inc()\n\t}\n}\n\nfunc main() {\n\tc := Counter{}\n\tbumpAll([]Incer{&c, &c})\n\tfmt.Println(c.n * 10)\n}",
"o": "2",
"tip": "The count is right (2), but the print multiplies by 10. Print c.n.",
"fix": "package main\n\nimport \"fmt\"\n\ntype Counter struct{ n int }\n\nfunc (c *Counter) Inc() { c.n++ }\n\ntype Incer interface{ Inc() }\n\nfunc bumpAll(items []Incer) {\n\tfor _, i := range items {\n\t\ti.Inc()\n\t}\n}\n\nfunc main() {\n\tc := Counter{}\n\tbumpAll([]Incer{&c, &c})\n\tfmt.Println(c.n)\n}"
},
{
"c": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tsc := bufio.NewScanner(strings.NewReader(\"oats\\ntea\\nrice\"))\n\tn := 0\n\tfor sc.Scan() {\n\t\tif sc.Text() == \"tea\" {\n\t\t\tbreak\n\t\t}\n\t\tn++\n\t}\n\tfmt.Println(n, \"lines\")\n}",
"o": "3 lines",
"tip": "break stops at \"tea\", counting only 1. Remove the break to count every line.",
"fix": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tsc := bufio.NewScanner(strings.NewReader(\"oats\\ntea\\nrice\"))\n\tn := 0\n\tfor sc.Scan() {\n\t\tn++\n\t}\n\tfmt.Println(n, \"lines\")\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc describe(x any) string {\n\tswitch x.(type) {\n\tcase int:\n\t\treturn \"int\"\n\tcase float64:\n\t\treturn \"float\"\n\t}\n\treturn \"other\"\n}\n\nfunc main() {\n\tfmt.Println(describe(int64(5)))\n}",
"o": "int",
"tip": "int64 is a different type from int. List int64 in the case too.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc describe(x any) string {\n\tswitch x.(type) {\n\tcase int, int64:\n\t\treturn \"int\"\n\tcase float64:\n\t\treturn \"float\"\n\t}\n\treturn \"other\"\n}\n\nfunc main() {\n\tfmt.Println(describe(int64(5)))\n}"
},
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc check(qty int) error {\n\tif qty <= 0 {\n\t\treturn errors.New(\"Quantity must be positive.\")\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tif err := check(0); err != nil {\n\t\tfmt.Println(fmt.Errorf(\"add line: %w\", err))\n\t}\n}",
"o": "add line: quantity must be positive",
"tip": "Error strings should be lowercase without trailing punctuation so they read well when wrapped.",
"fix": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc check(qty int) error {\n\tif qty <= 0 {\n\t\treturn errors.New(\"quantity must be positive\")\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tif err := check(0); err != nil {\n\t\tfmt.Println(fmt.Errorf(\"add line: %w\", err))\n\t}\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc safeDiv(a, b int) (q int) {\n\tdefer func() {\n\t\trecover()\n\t}()\n\tq = a / b\n\treturn q\n}\n\nfunc main() {\n\tfmt.Println(safeDiv(10, 0), safeDiv(10, 2))\n}",
"o": "-1 5",
"tip": "The recover swallows the panic but leaves q at 0. Set q to -1 when recovering (better still, return an error).",
"fix": "package main\n\nimport \"fmt\"\n\nfunc safeDiv(a, b int) (q int) {\n\tdefer func() {\n\t\tif recover() != nil {\n\t\t\tq = -1\n\t\t}\n\t}()\n\tq = a / b\n\treturn q\n}\n\nfunc main() {\n\tfmt.Println(safeDiv(10, 0), safeDiv(10, 2))\n}"
}
]
});
