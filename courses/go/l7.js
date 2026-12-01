/* generated from course-src/go/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional Go",
"blurb": "How Go is written on real teams: modules, versions and project layout, table-driven tests and subtests, benchmarks and allocation profiling, designing for testability with small interfaces and fakes, range-over-func iterators, and the tooling and idioms code reviewers expect, ending with a capstone point-of-sale engine.",
"lessons": [
{
"t": "Modules, versions and project layout",
"m": 12,
"b": "<p>A Go <strong>module</strong> is a versioned unit of code, defined by <code>go.mod</code>:</p>\n<pre><code>module github.com/nigel/stockroom\n\ngo 1.23\n\nrequire (\n\tgithub.com/google/uuid v1.6.0\n\tgolang.org/x/sync v0.8.0\n)</code></pre>\n<ul><li><code>go mod init</code> creates go.mod; <code>go get pkg@version</code> adds or upgrades a dependency; <code>go mod tidy</code> removes unused ones and adds missing ones. <code>go.sum</code> records checksums so builds are reproducible and tamper-evident.</li><li>Versions follow <strong>semantic versioning</strong>: <code>vMAJOR.MINOR.PATCH</code>. A breaking change bumps MAJOR, and from v2 the module path itself changes (<code>.../stockroom/v2</code>), so v1 and v2 can coexist.</li><li>Go picks the <em>minimum</em> version that satisfies every requirement (minimal version selection), which makes builds predictable.</li><li>Common layout: <code>cmd/stockroom/main.go</code> for executables, packages by responsibility at the top level or under <code>internal/</code> (not importable from outside the module). Avoid empty \"pkg/\" and \"utils/\" folders.</li><li><code>go install example.com/tool@latest</code> installs a command-line tool.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime\"\n\t\"strings\"\n)\n\nfunc main() {\n\tfmt.Println(strings.HasPrefix(runtime.Version(), \"go1.\"))\n\tlayout := []string{\n\t\t\"stockroom/\",\n\t\t\"  go.mod                module github.com/nigel/stockroom\",\n\t\t\"  cmd/stockroom/main.go  package main (the binary)\",\n\t\t\"  inventory/             package inventory (importable)\",\n\t\t\"  internal/pricing/      package pricing (this module only)\",\n\t}\n\tfmt.Println(strings.Join(layout, \"\\n\"))\n}",
"task": "<p>Write <code>func parseSemver(v string) (major, minor, patch int, err error)</code> accepting <code>v1.2.3</code> (the leading v is required) and <code>func less(a, b string) bool</code> comparing two versions numerically (so v1.10.0 &gt; v1.9.5). Then sort the starter's versions with <code>slices.SortFunc</code>, skipping invalid ones (print <code>invalid: X</code> while parsing), and print the sorted list and the latest version that keeps the same major version as <code>v1.4.0</code> (a safe upgrade): <code>safe upgrade: v1.10.0</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc main() {\n\tversions := []string{\"v1.9.5\", \"v2.0.0\", \"v1.10.0\", \"1.2.0\", \"v1.4.0\", \"v0.9.0\", \"v1.x.0\"}\n\n}",
"ck": "assert(/func\\s+parseSemver\\s*\\(\\s*v\\s+string\\s*\\)\\s*\\(\\s*major\\s*,\\s*minor\\s*,\\s*patch\\s+int\\s*,\\s*err\\s+error\\s*\\)/.test(code), \"Write parseSemver(v string) (major, minor, patch int, err error).\");\nassert(/slices\\.SortFunc/.test(code), \"Sort with slices.SortFunc.\");\nassert(out.trim() === \"invalid: 1.2.0\\ninvalid: v1.x.0\\n[v0.9.0 v1.4.0 v1.9.5 v1.10.0 v2.0.0]\\nsafe upgrade: v1.10.0\", \"Check the output.\");",
"h": "if !strings.HasPrefix(v, \"v\") { return 0, 0, 0, fmt.Errorf(\"missing v\") }; parts := strings.Split(v[1:], \".\")",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc parseSemver(v string) (major, minor, patch int, err error) {\n\tif !strings.HasPrefix(v, \"v\") {\n\t\treturn 0, 0, 0, fmt.Errorf(\"%s: missing leading v\", v)\n\t}\n\tparts := strings.Split(v[1:], \".\")\n\tif len(parts) != 3 {\n\t\treturn 0, 0, 0, fmt.Errorf(\"%s: need three numbers\", v)\n\t}\n\tnums := make([]int, 3)\n\tfor i, p := range parts {\n\t\tn, err := strconv.Atoi(p)\n\t\tif err != nil || n < 0 {\n\t\t\treturn 0, 0, 0, fmt.Errorf(\"%s: bad number %q\", v, p)\n\t\t}\n\t\tnums[i] = n\n\t}\n\treturn nums[0], nums[1], nums[2], nil\n}\n\nfunc compare(a, b string) int {\n\ta1, a2, a3, _ := parseSemver(a)\n\tb1, b2, b3, _ := parseSemver(b)\n\tfor _, d := range [][2]int{{a1, b1}, {a2, b2}, {a3, b3}} {\n\t\tif d[0] != d[1] {\n\t\t\treturn d[0] - d[1]\n\t\t}\n\t}\n\treturn 0\n}\n\nfunc less(a, b string) bool { return compare(a, b) < 0 }\n\nfunc main() {\n\tversions := []string{\"v1.9.5\", \"v2.0.0\", \"v1.10.0\", \"1.2.0\", \"v1.4.0\", \"v0.9.0\", \"v1.x.0\"}\n\tvar valid []string\n\tfor _, v := range versions {\n\t\tif _, _, _, err := parseSemver(v); err != nil {\n\t\t\tfmt.Println(\"invalid:\", v)\n\t\t\tcontinue\n\t\t}\n\t\tvalid = append(valid, v)\n\t}\n\tslices.SortFunc(valid, compare)\n\tfmt.Println(valid)\n\tcurrent := \"v1.4.0\"\n\tcurMajor, _, _, _ := parseSemver(current)\n\tbest := current\n\tfor _, v := range valid {\n\t\tm, _, _, _ := parseSemver(v)\n\t\tif m == curMajor && less(best, v) {\n\t\t\tbest = v\n\t\t}\n\t}\n\tfmt.Println(\"safe upgrade:\", best)\n}",
"deeper": "<p>Comparing version strings as text would put v1.10.0 before v1.9.5 (\"1\" &lt; \"9\"), a real bug in many hand-rolled updaters. The <code>golang.org/x/mod/semver</code> package does this properly, including pre-release tags like <code>v1.2.0-beta.1</code>.</p>\n<p>Go's major-version-in-path rule (\"semantic import versioning\") means upgrading to a breaking version is always an explicit code change, never a surprise from <code>go get -u</code>.</p>",
"terms": [
[
"module",
"A versioned collection of packages defined by go.mod."
],
[
"go.sum",
"Checksums of dependencies for reproducible, verified builds."
],
[
"semantic versioning",
"MAJOR.MINOR.PATCH, where MAJOR changes break compatibility."
],
[
"minimal version selection",
"Go's rule of using the minimum version satisfying all requirements."
]
],
"mistakes": [
"Editing go.mod by hand instead of go get / go mod tidy.",
"Comparing versions as strings.",
"Deep folder hierarchies copied from other languages."
],
"recap": [
"go mod init, go get, go mod tidy.",
"Semver; /v2 in the path for majors.",
"cmd/ for binaries, internal/ for private packages.",
"Commit go.mod and go.sum."
],
"qs": [
{
"q": "Which command removes unused dependencies and adds missing ones?",
"w": "Keeps go.mod accurate.",
"a": "go mod tidy"
},
{
"q": "In semantic versioning, which number changes for a breaking change?",
"w": "v1 → v2.",
"o": [
"MAJOR",
"MINOR",
"PATCH"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Text order, not numeric: why semver needs parsing.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ts := []string{\"v1.10.0\", \"v1.9.0\"}\n\tslices.Sort(s)\n\tfmt.Println(s[0])\n}",
"a": "v1.10.0"
},
{
"q": "How does a Go module's import path change for v2?",
"w": "Semantic import versioning.",
"o": [
"It gains a /v2 suffix",
"It doesn't change",
"The package name changes to v2"
],
"a": 0
},
{
"q": "What does go.sum contain?",
"w": "Tamper-evident builds.",
"o": [
"Cryptographic checksums of dependency contents",
"A list of source files",
"Test results"
],
"a": 0
},
{
"q": "Which directory makes packages importable only from within the module?",
"w": "Enforced by the go tool.",
"a": [
"internal",
"internal/"
]
}
],
"exOut": "true\nstockroom/\n  go.mod                module github.com/nigel/stockroom\n  cmd/stockroom/main.go  package main (the binary)\n  inventory/             package inventory (importable)\n  internal/pricing/      package pricing (this module only)"
},
{
"t": "Table-driven tests",
"m": 14,
"b": "<p>Go's <code>testing</code> package and <code>go test</code> are built in. The dominant style is <strong>table-driven tests</strong>: a slice of cases run through the same code, each as a named subtest:</p>\n<pre><code>// tax_test.go\nfunc TestWithTax(t *testing.T) {\n\ttests := []struct {\n\t\tname  string\n\t\tcents int\n\t\twant  int\n\t}{\n\t\t{\"zero\", 0, 0},\n\t\t{\"ten dollars\", 1000, 1073},\n\t\t{\"rounds half up\", 69, 74},\n\t}\n\tfor _, tc := range tests {\n\t\tt.Run(tc.name, func(t *testing.T) {\n\t\t\tif got := WithTax(tc.cents); got != tc.want {\n\t\t\t\tt.Errorf(\"WithTax(%d) = %d, want %d\", tc.cents, got, tc.want)\n\t\t\t}\n\t\t})\n\t}\n}</code></pre>\n<ul><li>Test files end in <code>_test.go</code>; test functions are <code>TestXxx(t *testing.T)</code>.</li><li><code>t.Errorf</code> reports and continues; <code>t.Fatalf</code> reports and stops this test. Messages follow \"got X, want Y\".</li><li><code>go test ./...</code> runs everything; <code>-run TestWithTax/rounds</code> runs one subtest; <code>-race</code> and <code>-cover</code> add race detection and coverage.</li><li><code>t.Parallel()</code>, <code>t.TempDir()</code>, <code>t.Cleanup()</code> and <code>t.Helper()</code> cover most needs; no assertion library is required.</li></ul>\n<p>Test files can't run in this single-file lesson, so the exercise builds a tiny runner with the same shape.</p>",
"ex": "package main\n\nimport \"fmt\"\n\ntype T struct {\n\tname   string\n\tfailed bool\n\tlogs   []string\n}\n\nfunc (t *T) Errorf(format string, args ...any) {\n\tt.failed = true\n\tt.logs = append(t.logs, fmt.Sprintf(format, args...))\n}\n\nfunc run(name string, f func(t *T)) bool {\n\tt := &T{name: name}\n\tf(t)\n\tstatus := \"ok  \"\n\tif t.failed {\n\t\tstatus = \"FAIL\"\n\t}\n\tfmt.Printf(\"--- %s %s\\n\", status, name)\n\tfor _, l := range t.logs {\n\t\tfmt.Println(\"    \" + l)\n\t}\n\treturn !t.failed\n}\n\nfunc WithTax(cents int) int { return cents + (cents*725+5000)/10000 }\n\nfunc main() {\n\ttests := []struct {\n\t\tname  string\n\t\tcents int\n\t\twant  int\n\t}{\n\t\t{\"zero\", 0, 0},\n\t\t{\"ten dollars\", 1000, 1073},\n\t\t{\"rounds half up\", 69, 74},\n\t\t{\"deliberately wrong\", 100, 999},\n\t}\n\tpassed := 0\n\tfor _, tc := range tests {\n\t\tif run(\"TestWithTax/\"+tc.name, func(t *T) {\n\t\t\tif got := WithTax(tc.cents); got != tc.want {\n\t\t\t\tt.Errorf(\"WithTax(%d) = %d, want %d\", tc.cents, got, tc.want)\n\t\t\t}\n\t\t}) {\n\t\t\tpassed++\n\t\t}\n\t}\n\tfmt.Println(passed, \"of\", len(tests), \"passed\")\n}",
"task": "<p>Write <code>func ParseQty(s string) (int, error)</code> accepting whole numbers 1–99 (after trimming spaces) and rejecting everything else with an error. Then write a table of at least 8 cases (fields <code>name</code>, <code>in</code>, <code>want</code>, <code>wantErr</code>) covering normal values, boundaries (0, 1, 99, 100), spaces, empty input, non-digits and negatives, and run them with a mini runner like the example, printing only <code>FAIL</code> lines and finally <code>8 of 8 passed</code> (or however many cases you have, all passing: e.g. <code>9 of 9 passed</code>). The checker accepts any count as long as every case passes and there are at least 8.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/func\\s+ParseQty\\s*\\(\\s*s\\s+string\\s*\\)\\s*\\(\\s*int\\s*,\\s*error\\s*\\)/.test(code), \"Write ParseQty(s string) (int, error).\");\nassert(/wantErr/.test(code), \"Include a wantErr field in your table.\");\nconst m = out.trim().match(/^(\\d+) of (\\d+) passed$/);\nassert(m && m[1] === m[2] && Number(m[2]) >= 8, \"All cases must pass, with at least 8 cases (last line: N of N passed).\");\nassert(!/FAIL/.test(out), \"No case should fail.\");",
"h": "n, err := strconv.Atoi(strings.TrimSpace(s)); if err != nil { return 0, fmt.Errorf(\"qty %q: not a number\", s) }; if n < 1 || n > 99 { return 0, fmt.Errorf(\"qty %d: must be 1-99\", n) }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc ParseQty(s string) (int, error) {\n\tn, err := strconv.Atoi(strings.TrimSpace(s))\n\tif err != nil {\n\t\treturn 0, fmt.Errorf(\"qty %q: not a number\", s)\n\t}\n\tif n < 1 || n > 99 {\n\t\treturn 0, fmt.Errorf(\"qty %d: must be 1-99\", n)\n\t}\n\treturn n, nil\n}\n\nfunc main() {\n\ttests := []struct {\n\t\tname    string\n\t\tin      string\n\t\twant    int\n\t\twantErr bool\n\t}{\n\t\t{\"simple\", \"3\", 3, false},\n\t\t{\"two digits\", \"42\", 42, false},\n\t\t{\"lower bound\", \"1\", 1, false},\n\t\t{\"upper bound\", \"99\", 99, false},\n\t\t{\"zero\", \"0\", 0, true},\n\t\t{\"too big\", \"100\", 0, true},\n\t\t{\"spaces\", \"  7 \", 7, false},\n\t\t{\"empty\", \"\", 0, true},\n\t\t{\"letters\", \"4a\", 0, true},\n\t\t{\"negative\", \"-5\", 0, true},\n\t}\n\tpassed := 0\n\tfor _, tc := range tests {\n\t\tgot, err := ParseQty(tc.in)\n\t\tok := (err != nil) == tc.wantErr && got == tc.want\n\t\tif !ok {\n\t\t\tfmt.Printf(\"FAIL %s: ParseQty(%q) = %d, %v; want %d, err=%v\\n\", tc.name, tc.in, got, err, tc.want, tc.wantErr)\n\t\t\tcontinue\n\t\t}\n\t\tpassed++\n\t}\n\tfmt.Printf(\"%d of %d passed\\n\", passed, len(tests))\n}",
"deeper": "<p>Table tests make adding a case a one-line change, which is why reviewers ask \"can you add a case for X?\" rather than \"write another test\". Naming each case makes failures self-explanatory: <code>--- FAIL: TestParseQty/upper_bound</code>.</p>\n<p>On your Mac, put ParseQty in <code>qty.go</code> and the table in <code>qty_test.go</code> inside a module, using <code>t.Run(tc.name, ...)</code> and <code>t.Errorf</code>, then run <code>go test -v -cover</code>. Go also has built-in fuzzing: <code>func FuzzParseQty(f *testing.F)</code> with <code>go test -fuzz=FuzzParseQty</code> generates inputs to find crashes.</p>",
"terms": [
[
"table-driven test",
"A slice of input/expected cases run through one test body."
],
[
"subtest",
"A named test within a test, created with t.Run."
],
[
"t.Errorf / t.Fatalf",
"Report a failure and continue / stop the current test."
],
[
"coverage",
"The fraction of code executed by tests (go test -cover)."
],
[
"fuzzing",
"Automatically generating inputs to find failures."
]
],
"mistakes": [
"Only testing the happy path.",
"Assertion helpers that hide which case failed.",
"Tests that depend on each other's order or shared state."
],
"recap": [
"_test.go files, TestXxx(t *testing.T).",
"Tables + t.Run subtests.",
"got/want messages.",
"go test ./... -race -cover."
],
"qs": [
{
"q": "Which suffix marks a Go test file?",
"w": "Built only by go test.",
"a": "_test.go"
},
{
"q": "What's the difference between t.Errorf and t.Fatalf?",
"w": "Fatal for unusable state.",
"o": [
"Errorf records a failure and continues; Fatalf stops the current test",
"They're the same",
"Fatalf stops all tests in the package"
],
"a": 0
},
{
"q": "What's printed?",
"w": "4 × 4 is 16.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcases := []struct {\n\t\tin   int\n\t\twant int\n\t}{{2, 4}, {3, 9}, {4, 15}}\n\tfails := 0\n\tfor _, c := range cases {\n\t\tif c.in*c.in != c.want {\n\t\t\tfails++\n\t\t}\n\t}\n\tfmt.Println(fails)\n}",
"a": "1"
},
{
"q": "Which flag runs tests with the race detector?",
"w": "go test -race ./...",
"a": "-race"
},
{
"q": "How do you run only the subtest \"upper_bound\" of TestParseQty?",
"w": "-run takes a pattern.",
"o": [
"go test -run TestParseQty/upper_bound",
"go test TestParseQty.upper_bound",
"go test -only upper_bound"
],
"a": 0
},
{
"q": "Which function starts a named subtest?",
"w": "t.Run(name, func(t *testing.T) {...}).",
"a": "t.Run"
}
],
"exOut": "--- ok   TestWithTax/zero\n--- ok   TestWithTax/ten dollars\n--- ok   TestWithTax/rounds half up\n--- FAIL TestWithTax/deliberately wrong\n    WithTax(100) = 107, want 999\n3 of 4 passed"
},
{
"t": "Benchmarks and allocations",
"m": 12,
"b": "<p><code>go test -bench=.</code> runs benchmark functions; <code>-benchmem</code> reports allocations:</p>\n<pre><code>func BenchmarkReport(b *testing.B) {\n\tfor b.Loop() {                    // Go 1.24+; older code: for i := 0; i &lt; b.N; i++\n\t\tReport(orders)\n\t}\n}\n// BenchmarkReport-8   52341   22874 ns/op   8192 B/op   12 allocs/op</code></pre>\n<ul><li>Allocations are often the first thing to optimise: each one costs time and adds garbage-collector work. Common fixes: preallocate (<code>make([]T, 0, n)</code>), use <code>strings.Builder</code>, reuse buffers, avoid converting between string and []byte in loops.</li><li><code>testing.AllocsPerRun(n, f)</code> measures average allocations per call; it works outside tests too, so this lesson can use it.</li><li>Profile before optimising: <code>go test -cpuprofile cpu.out</code> then <code>go tool pprof cpu.out</code>; servers expose <code>net/http/pprof</code>.</li><li>The compiler's escape analysis decides heap versus stack: <code>go build -gcflags=-m</code> shows why values escape.</li><li><code>benchstat</code> compares benchmark runs statistically, because single timings are noisy.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n\t\"testing\"\n)\n\nfunc joinPlus(n int) string {\n\ts := \"\"\n\tfor i := 0; i < n; i++ {\n\t\ts += strconv.Itoa(i) + \",\"\n\t}\n\treturn s\n}\n\nfunc joinBuilder(n int) string {\n\tvar b strings.Builder\n\tb.Grow(n * 4)\n\tfor i := 0; i < n; i++ {\n\t\tb.WriteString(strconv.Itoa(i))\n\t\tb.WriteByte(',')\n\t}\n\treturn b.String()\n}\n\nfunc main() {\n\tfmt.Println(joinPlus(5) == joinBuilder(5))\n\tplus := testing.AllocsPerRun(100, func() { joinPlus(50) })\n\tbuilder := testing.AllocsPerRun(100, func() { joinBuilder(50) })\n\tfmt.Println(\"plus allocates more:\", plus > builder)\n\tfmt.Println(\"builder allocations:\", builder)\n}",
"task": "<p>Optimise a function without changing its result. <code>collectSKUs</code> in the starter appends to a nil slice and builds keys with <code>fmt.Sprintf</code>. Write <code>collectFast(orders []Order) []string</code> that returns exactly the same slice but preallocates with <code>make([]string, 0, len(orders))</code> and builds each key with plain concatenation (<code>o.Store + \"-\" + o.SKU</code>). Verify with <code>slices.Equal</code> and compare allocations using <code>testing.AllocsPerRun(50, ...)</code> on 100 generated orders. Print <code>same result: true</code>, <code>fewer allocations: true</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"testing\"\n)\n\ntype Order struct {\n\tStore string\n\tSKU   string\n}\n\nfunc collectSKUs(orders []Order) []string {\n\tvar out []string\n\tfor _, o := range orders {\n\t\tout = append(out, fmt.Sprintf(\"%s-%s\", o.Store, o.SKU))\n\t}\n\treturn out\n}\n\nfunc main() {\n\torders := make([]Order, 100)\n\tfor i := range orders {\n\t\torders[i] = Order{[]string{\"east\", \"west\"}[i%2], []string{\"OATS\", \"TEA\", \"RICE\"}[i%3]}\n\t}\n\n}",
"ck": "assert(/make\\(\\[\\]string,\\s*0,\\s*len\\(orders\\)\\)/.test(code), \"Preallocate with make([]string, 0, len(orders)).\");\nassert(/testing\\.AllocsPerRun/.test(code) && /slices\\.Equal/.test(code), \"Compare with slices.Equal and testing.AllocsPerRun.\");\nassert(out.trim() === \"same result: true\\nfewer allocations: true\", \"Check both lines.\");",
"h": "func collectFast(orders []Order) []string { out := make([]string, 0, len(orders)); for _, o := range orders { out = append(out, o.Store+\"-\"+o.SKU) }; return out }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"testing\"\n)\n\ntype Order struct {\n\tStore string\n\tSKU   string\n}\n\nfunc collectSKUs(orders []Order) []string {\n\tvar out []string\n\tfor _, o := range orders {\n\t\tout = append(out, fmt.Sprintf(\"%s-%s\", o.Store, o.SKU))\n\t}\n\treturn out\n}\n\nfunc collectFast(orders []Order) []string {\n\tout := make([]string, 0, len(orders))\n\tfor _, o := range orders {\n\t\tout = append(out, o.Store+\"-\"+o.SKU)\n\t}\n\treturn out\n}\n\nfunc main() {\n\torders := make([]Order, 100)\n\tfor i := range orders {\n\t\torders[i] = Order{[]string{\"east\", \"west\"}[i%2], []string{\"OATS\", \"TEA\", \"RICE\"}[i%3]}\n\t}\n\tfmt.Println(\"same result:\", slices.Equal(collectSKUs(orders), collectFast(orders)))\n\tslow := testing.AllocsPerRun(50, func() { collectSKUs(orders) })\n\tfast := testing.AllocsPerRun(50, func() { collectFast(orders) })\n\tfmt.Println(\"fewer allocations:\", fast < slow)\n}",
"deeper": "<p>The slow version allocates for slice growth (about log₂(100) ≈ 8 reallocations), for each Sprintf's boxing of arguments into interfaces, and for each result string. The fast version allocates the slice once plus one string per order: roughly 101 versus 300+.</p>\n<p>Always confirm an optimisation with a benchmark on realistic data, and keep the readable version unless the measurement shows a meaningful gain. Most Go code is fast enough as written; the profiler tells you where it isn't.</p>",
"terms": [
[
"benchmark",
"A function measuring the performance of code (BenchmarkXxx)."
],
[
"allocation",
"Reserving heap memory, later reclaimed by the garbage collector."
],
[
"escape analysis",
"The compiler deciding whether a value can live on the stack."
],
[
"pprof",
"Go's profiling tool for CPU, memory and more."
]
],
"mistakes": [
"Optimising without measuring.",
"Benchmarks the compiler optimises away (unused results).",
"Comparing single noisy timings."
],
"recap": [
"go test -bench=. -benchmem.",
"Preallocate, strings.Builder, reuse buffers.",
"AllocsPerRun to count allocations.",
"pprof before optimising."
],
"qs": [
{
"q": "Which flag adds allocation counts to benchmark output?",
"w": "B/op and allocs/op.",
"a": "-benchmem"
},
{
"q": "What's printed?",
"w": "A small non-escaping slice lives on the stack.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"testing\"\n)\n\nfunc main() {\n\tn := testing.AllocsPerRun(10, func() {\n\t\ts := make([]int, 0, 10)\n\t\t_ = s\n\t})\n\tfmt.Println(n)\n}",
"a": "0"
},
{
"q": "Why does make([]T, 0, n) reduce allocations when you know n?",
"w": "One allocation instead of many.",
"o": [
"append never has to grow and copy the backing array",
"It zeroes memory faster",
"It disables the garbage collector"
],
"a": 0
},
{
"q": "Which tool reads CPU profiles?",
"w": "Visualises hot spots.",
"o": [
"go tool pprof",
"go vet",
"gofmt"
],
"a": 0
},
{
"q": "Which compiler flag shows escape-analysis decisions?",
"w": "go build -gcflags=-m.",
"o": [
"-gcflags=-m",
"-race",
"-benchmem"
],
"a": 0
},
{
"q": "Why use benchstat when comparing benchmarks?",
"w": "Avoid fooling yourself.",
"o": [
"Timings are noisy; it compares multiple runs statistically",
"It runs faster benchmarks",
"It's required by go test"
],
"a": 0
}
],
"exOut": "true\nplus allocates more: true\nbuilder allocations: 1"
},
{
"t": "Designing for testability",
"m": 14,
"b": "<p>Code that talks to clocks, networks, databases or randomness is hard to test unless those dependencies are <strong>injected</strong>. In Go, that means small interfaces defined by the consumer, plus simple fakes in tests:</p>\n<pre><code>type Clock interface{ Now() time.Time }\n\ntype realClock struct{}\nfunc (realClock) Now() time.Time { return time.Now() }\n\ntype fixedClock struct{ t time.Time }\nfunc (f fixedClock) Now() time.Time { return f.t }\n\ntype ShiftService struct {\n\tclock Clock\n\tstore ShiftStore          // another small interface\n}\n\nsvc := ShiftService{clock: fixedClock{...}, store: &amp;memStore{}}   // in tests</code></pre>\n<ul><li>Accept interfaces, return structs: constructors take the dependencies they need as interfaces.</li><li>Fakes (in-memory implementations) are usually better than mocking frameworks: simpler, and they exercise real behaviour.</li><li>Keep I/O at the edges: a pure core (calculations on plain values) is trivially testable; thin adapters do the reading and writing.</li><li>Function-typed fields (<code>now func() time.Time</code>) are a lighter alternative for single methods.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\ntype Clock interface{ Now() time.Time }\n\ntype fixedClock struct{ t time.Time }\n\nfunc (f fixedClock) Now() time.Time { return f.t }\n\ntype Greeter struct{ clock Clock }\n\nfunc (g Greeter) Greeting(name string) string {\n\tswitch h := g.clock.Now().Hour(); {\n\tcase h < 12:\n\t\treturn \"Good morning, \" + name\n\tcase h < 18:\n\t\treturn \"Good afternoon, \" + name\n\tdefault:\n\t\treturn \"Good evening, \" + name\n\t}\n}\n\nfunc main() {\n\tfor _, hour := range []int{8, 14, 21} {\n\t\tg := Greeter{clock: fixedClock{time.Date(2026, 11, 29, hour, 0, 0, 0, time.UTC)}}\n\t\tfmt.Println(g.Greeting(\"Nigel\"))\n\t}\n}",
"task": "<p>Make a late-fee calculator testable. Define <code>type Clock interface { Now() time.Time }</code> and <code>type Notifier interface { Send(to, msg string) error }</code>. Write <code>type Rentals struct { clock Clock; notify Notifier }</code> with <code>func (r Rentals) CheckReturn(customer string, due time.Time) (int, error)</code>: if returned on or before due, fee 0 and no message; otherwise 150 cents per started day late (use hours: <code>(lateHours + 23) / 24</code>), capped at 1500, and send <code>\"late fee $X.XX\"</code> to the customer (return the notifier's error, wrapped). In main, use a fixed clock and a fake notifier that records messages (and fails for customer <code>\"bounce\"</code>). Print for due dates 2 days before, 30 hours before, 20 days before and 1 day after the fixed now (customers ana, ben, cy, dee), then the recorded messages, then the error for \"bounce\" (2 days late):</p>\n<pre><code>ana 300\nben 300\ncy 1500\ndee 0\nana: late fee $3.00\nben: late fee $3.00\ncy: late fee $15.00\nerror: notify bounce: mailbox full</code></pre>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tnow := time.Date(2026, 11, 29, 10, 0, 0, 0, time.UTC)\n\n}",
"ck": "assert(/type\\s+Clock\\s+interface/.test(code) && /type\\s+Notifier\\s+interface/.test(code), \"Define Clock and Notifier interfaces.\");\nassert(/type\\s+Rentals\\s+struct\\s*\\{\\s*clock\\s+Clock/.test(code.replace(/\\n/g, \" \")), \"Inject the dependencies into Rentals.\");\nassert(out.trim() === \"ana 300\\nben 300\\ncy 1500\\ndee 0\\nana: late fee $3.00\\nben: late fee $3.00\\ncy: late fee $15.00\\nerror: notify bounce: mailbox full\", \"Check the output.\");",
"h": "type fakeNotifier struct{ sent []string }; func (f *fakeNotifier) Send(to, msg string) error { if to == \"bounce\" { return errors.New(\"mailbox full\") }; f.sent = append(f.sent, to+\": \"+msg); return nil }",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"time\"\n)\n\ntype Clock interface{ Now() time.Time }\ntype Notifier interface {\n\tSend(to, msg string) error\n}\n\ntype Rentals struct {\n\tclock  Clock\n\tnotify Notifier\n}\n\nfunc (r Rentals) CheckReturn(customer string, due time.Time) (int, error) {\n\tnow := r.clock.Now()\n\tif !now.After(due) {\n\t\treturn 0, nil\n\t}\n\tlateHours := int(now.Sub(due).Hours())\n\tdays := (lateHours + 23) / 24\n\tfee := min(150*days, 1500)\n\tmsg := fmt.Sprintf(\"late fee $%d.%02d\", fee/100, fee%100)\n\tif err := r.notify.Send(customer, msg); err != nil {\n\t\treturn fee, fmt.Errorf(\"notify %s: %w\", customer, err)\n\t}\n\treturn fee, nil\n}\n\ntype fixedClock struct{ t time.Time }\n\nfunc (f fixedClock) Now() time.Time { return f.t }\n\ntype fakeNotifier struct{ sent []string }\n\nfunc (f *fakeNotifier) Send(to, msg string) error {\n\tif to == \"bounce\" {\n\t\treturn errors.New(\"mailbox full\")\n\t}\n\tf.sent = append(f.sent, to+\": \"+msg)\n\treturn nil\n}\n\nfunc main() {\n\tnow := time.Date(2026, 11, 29, 10, 0, 0, 0, time.UTC)\n\tfake := &fakeNotifier{}\n\tr := Rentals{clock: fixedClock{now}, notify: fake}\n\tcases := []struct {\n\t\twho string\n\t\tdue time.Time\n\t}{\n\t\t{\"ana\", now.Add(-48 * time.Hour)},\n\t\t{\"ben\", now.Add(-30 * time.Hour)},\n\t\t{\"cy\", now.Add(-20 * 24 * time.Hour)},\n\t\t{\"dee\", now.Add(24 * time.Hour)},\n\t}\n\tfor _, c := range cases {\n\t\tfee, err := r.CheckReturn(c.who, c.due)\n\t\tif err != nil {\n\t\t\tfmt.Println(\"error:\", err)\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Println(c.who, fee)\n\t}\n\tfor _, m := range fake.sent {\n\t\tfmt.Println(m)\n\t}\n\tif _, err := r.CheckReturn(\"bounce\", now.Add(-48*time.Hour)); err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t}\n}",
"deeper": "<p>Ben is 30 hours late: two started days, so $3.00, the same as Ana's exactly-48-hours case. That boundary (\"started day\") is the kind of rule that's impossible to test reliably against the real clock and trivial with a fixed one.</p>\n<p>The production wiring is one line: <code>Rentals{clock: realClock{}, notify: smsClient}</code>. Nothing in CheckReturn changes between tests and production, which is the point of dependency injection; no framework is needed in Go.</p>",
"terms": [
[
"dependency injection",
"Passing a component's dependencies in rather than creating them inside."
],
[
"fake",
"A simple working implementation used in tests (in-memory store, fixed clock)."
],
[
"mock",
"A test double that records and verifies expected calls."
],
[
"pure function",
"A function whose result depends only on its inputs."
]
],
"mistakes": [
"Calling time.Now() deep inside business logic.",
"Huge interfaces that make fakes painful.",
"Mocks asserting call details instead of results."
],
"recap": [
"Small consumer-defined interfaces.",
"Inject clocks, stores, notifiers.",
"Fakes in tests, real adapters in main.",
"Pure core, I/O at the edges."
],
"qs": [
{
"q": "Why inject a Clock instead of calling time.Now() directly?",
"w": "Testability.",
"o": [
"So tests can control the time and check boundaries deterministically",
"time.Now() is slow",
"Interfaces are required for methods"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A map-backed fake.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Store interface{ Get(k string) int }\ntype mem map[string]int\n\nfunc (m mem) Get(k string) int { return m[k] }\n\nfunc total(s Store, keys ...string) int {\n\tt := 0\n\tfor _, k := range keys {\n\t\tt += s.Get(k)\n\t}\n\treturn t\n}\n\nfunc main() {\n\tfmt.Println(total(mem{\"a\": 2, \"b\": 5}, \"a\", \"b\", \"c\"))\n}",
"a": "7"
},
{
"q": "What's a fake?",
"w": "Real behaviour, no I/O.",
"o": [
"A simple working implementation for tests, like an in-memory store",
"A test that always passes",
"A mocking framework"
],
"a": 0
},
{
"q": "What does \"accept interfaces, return structs\" mean for constructors?",
"w": "Flexible inputs, concrete outputs.",
"o": [
"Take dependencies as small interfaces; return a concrete type",
"Return interfaces for flexibility",
"Never use structs"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A function-typed dependency.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype svc struct{ now func() int }\n\nfunc (s svc) hourOK() bool { return s.now() < 22 }\n\nfunc main() {\n\tfmt.Println(svc{now: func() int { return 23 }}.hourOK())\n}",
"a": "false"
},
{
"q": "Where should I/O live in a testable design?",
"w": "Functional core, imperative shell.",
"o": [
"At the edges, in thin adapters around a pure core",
"Inside every function",
"Only in tests"
],
"a": 0
}
],
"exOut": "Good morning, Nigel\nGood afternoon, Nigel\nGood evening, Nigel"
},
{
"t": "Iterators: range over functions",
"m": 12,
"b": "<p>Go 1.23 lets <code>for range</code> loop over <strong>iterator functions</strong>, defined in the <code>iter</code> package:</p>\n<pre><code>type Seq[V any] func(yield func(V) bool)\ntype Seq2[K, V any] func(yield func(K, V) bool)\n\nfunc Evens(limit int) iter.Seq[int] {\n\treturn func(yield func(int) bool) {\n\t\tfor i := 0; i &lt;= limit; i += 2 {\n\t\t\tif !yield(i) {          // stop if the loop body broke out\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\n\nfor n := range Evens(10) { ... }</code></pre>\n<ul><li>The iterator calls <code>yield</code> for each value; <code>yield</code> returns false when the loop stops early (break, return), and the iterator must then stop.</li><li>The standard library adds iterators everywhere: <code>maps.Keys(m)</code>, <code>maps.All(m)</code>, <code>slices.All(s)</code>, <code>slices.Values(s)</code>, <code>slices.Backward(s)</code>, <code>strings.SplitSeq</code> (1.24), and collectors like <code>slices.Collect</code> and <code>slices.Sorted</code>.</li><li>Iterators are lazy: values are produced as the loop asks for them, so they can walk huge or infinite sequences, or paginated APIs, without building a slice.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"iter\"\n\t\"maps\"\n\t\"slices\"\n)\n\nfunc Evens(limit int) iter.Seq[int] {\n\treturn func(yield func(int) bool) {\n\t\tfor i := 0; i <= limit; i += 2 {\n\t\t\tif !yield(i) {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunc Filter[V any](seq iter.Seq[V], keep func(V) bool) iter.Seq[V] {\n\treturn func(yield func(V) bool) {\n\t\tfor v := range seq {\n\t\t\tif keep(v) && !yield(v) {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunc main() {\n\tfor n := range Evens(8) {\n\t\tfmt.Print(n, \" \")\n\t}\n\tfmt.Println()\n\tfor n := range Evens(1000) {\n\t\tif n > 6 {\n\t\t\tbreak\n\t\t}\n\t\tfmt.Print(n, \" \")\n\t}\n\tfmt.Println()\n\tstock := map[string]int{\"tea\": 0, \"oats\": 12, \"rice\": 3}\n\tfmt.Println(slices.Sorted(maps.Keys(stock)))\n\tinStock := Filter(maps.Keys(stock), func(k string) bool { return stock[k] > 0 })\n\tfmt.Println(slices.Sorted(inStock))\n\tfor i, v := range slices.Backward([]string{\"a\", \"b\", \"c\"}) {\n\t\tfmt.Print(i, v, \" \")\n\t}\n\tfmt.Println()\n}",
"task": "<p>Simulate a paginated orders API with an iterator. Write <code>func fetchPage(page int) ([]int, bool)</code> returning order amounts in pages of 3 from the starter's data and whether more pages exist, and <code>func AllOrders() iter.Seq2[int, int]</code> yielding (order number starting at 1, amount) across pages, fetching each page only when needed and counting fetches in a package variable <code>fetches</code>. Then: find the first order over 2000 cents with a range loop that breaks (<code>first big order #5: 2450</code>, <code>pages fetched: 2</code>), and separately total everything (<code>total 12955 over 8 orders</code>, <code>pages fetched: 3</code> for that run, after resetting the counter).</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"iter\"\n)\n\nvar data = []int{450, 1299, 875, 1600, 2450, 990, 3100, 2191}\n\nvar fetches int\n\nfunc main() {\n\n}",
"ck": "assert(/func\\s+AllOrders\\s*\\(\\s*\\)\\s*iter\\.Seq2\\[int,\\s*int\\]/.test(code), \"Write AllOrders() iter.Seq2[int, int].\");\nassert(/if\\s+!yield\\(/.test(code), \"Stop when yield returns false.\");\nassert(out.trim() === \"first big order #5: 2450\\npages fetched: 2\\ntotal 12955 over 8 orders\\npages fetched: 3\", \"Check the four lines.\");",
"h": "return func(yield func(int, int) bool) { n := 0; for page := 0; ; page++ { items, more := fetchPage(page); for _, a := range items { n++; if !yield(n, a) { return } }; if !more { return } } }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"iter\"\n)\n\nvar data = []int{450, 1299, 875, 1600, 2450, 990, 3100, 2191}\n\nvar fetches int\n\nfunc fetchPage(page int) ([]int, bool) {\n\tfetches++\n\tstart := page * 3\n\tif start >= len(data) {\n\t\treturn nil, false\n\t}\n\tend := min(start+3, len(data))\n\treturn data[start:end], end < len(data)\n}\n\nfunc AllOrders() iter.Seq2[int, int] {\n\treturn func(yield func(int, int) bool) {\n\t\tn := 0\n\t\tfor page := 0; ; page++ {\n\t\t\titems, more := fetchPage(page)\n\t\t\tfor _, amount := range items {\n\t\t\t\tn++\n\t\t\t\tif !yield(n, amount) {\n\t\t\t\t\treturn\n\t\t\t\t}\n\t\t\t}\n\t\t\tif !more {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunc main() {\n\tfor n, amount := range AllOrders() {\n\t\tif amount > 2000 {\n\t\t\tfmt.Printf(\"first big order #%d: %d\\n\", n, amount)\n\t\t\tbreak\n\t\t}\n\t}\n\tfmt.Println(\"pages fetched:\", fetches)\n\tfetches = 0\n\ttotal, count := 0, 0\n\tfor _, amount := range AllOrders() {\n\t\ttotal += amount\n\t\tcount++\n\t}\n\tfmt.Printf(\"total %d over %d orders\\n\", total, count)\n\tfmt.Println(\"pages fetched:\", fetches)\n}",
"deeper": "<p>Breaking out after order #5 means page 3 is never requested: with a real API that's one fewer network call, which is why iterators suit pagination. Building a slice of all orders first would fetch every page even when the caller only needs the first match.</p>\n<p>If an iterator ignored yield's false return and kept calling it, Go panics with \"range function continued iteration after function for loop body returned false\": the runtime enforces the contract.</p>",
"terms": [
[
"iterator",
"A function producing a sequence of values for range loops."
],
[
"iter.Seq / iter.Seq2",
"Standard iterator types yielding one or two values."
],
[
"yield",
"The callback an iterator calls with each value."
],
[
"lazy evaluation",
"Producing values only as they're consumed."
]
],
"mistakes": [
"Ignoring yield's return value.",
"Building slices when a lazy sequence would do.",
"Expecting map iterators to be ordered (sort with slices.Sorted)."
],
"recap": [
"func(yield func(V) bool).",
"for v := range seq.",
"maps.Keys, slices.All, slices.Sorted, slices.Collect.",
"Lazy: pay only for what you consume."
],
"qs": [
{
"q": "What's printed?",
"w": "1 + 2 + 3 + 4.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc count(n int) func(func(int) bool) {\n\treturn func(yield func(int) bool) {\n\t\tfor i := 1; i <= n; i++ {\n\t\t\tif !yield(i) {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunc main() {\n\ts := 0\n\tfor v := range count(4) {\n\t\ts += v\n\t}\n\tfmt.Println(s)\n}",
"a": "10"
},
{
"q": "What does yield returning false mean?",
"w": "Honour it.",
"o": [
"The loop body stopped early (break or return), so the iterator must stop",
"The value was rejected; try the next one",
"An error occurred"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Values collected and sorted.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"maps\"\n\t\"slices\"\n)\n\nfunc main() {\n\tm := map[string]int{\"b\": 2, \"a\": 1, \"c\": 3}\n\tfmt.Println(slices.Sorted(maps.Values(m)))\n}",
"a": "[1 2 3]"
},
{
"q": "Which Go version introduced range over functions?",
"w": "With the iter package.",
"a": [
"1.23",
"Go 1.23"
]
},
{
"q": "Why are iterators good for paginated APIs?",
"w": "Lazy.",
"o": [
"Pages are fetched only as the loop needs them",
"They fetch all pages in parallel",
"They cache every page forever"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Indexes stay with their values.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tfor i, v := range slices.Backward([]int{10, 20, 30}) {\n\t\tfmt.Print(i, \":\", v, \";\")\n\t}\n\tfmt.Println()\n}",
"a": "2:30;1:20;0:10;"
}
],
"exOut": "0 2 4 6 8 \n0 2 4 6 \n[oats rice tea]\n[oats rice]\n2c 1b 0a "
},
{
"t": "Tooling and idioms reviewers expect",
"m": 12,
"b": "<p>Go teams rely on tools and shared idioms, so code review focuses on design rather than style:</p>\n<ul><li><strong>gofmt</strong> (or goimports, which also fixes imports) on save; unformatted code is rejected by CI.</li><li><strong>go vet</strong> catches printf mistakes, copied locks, unreachable code and more; <strong>staticcheck</strong> and <strong>golangci-lint</strong> add hundreds of checks.</li><li><strong>Doc comments</strong> start with the name: <code>// ParseQty parses a quantity between 1 and 99.</code> They appear on pkg.go.dev and in <code>go doc</code>.</li><li>Idioms from Effective Go and the Go Code Review Comments wiki:<ul><li>Handle errors immediately; keep the happy path unindented (\"line of sight\").</li><li>Short names for short scopes (<code>i</code>, <code>r</code>), descriptive names for exports; initialisms keep case (<code>userID</code>, <code>HTTPServer</code>).</li><li>Return early instead of else after return.</li><li>Don't panic in libraries; don't ignore errors with <code>_</code> without a comment.</li><li>\"A little copying is better than a little dependency.\"</li><li>Make the zero value useful; avoid getters named GetX (just <code>X()</code>).</li></ul></li></ul>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strconv\"\n)\n\n// ParseQty parses a quantity between 1 and 99, ignoring surrounding spaces.\nfunc ParseQty(s string) (int, error) {\n\tn, err := strconv.Atoi(s)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf(\"parse qty %q: %w\", s, err)\n\t}\n\tif n < 1 || n > 99 {\n\t\treturn 0, errors.New(\"qty out of range\")\n\t}\n\treturn n, nil\n}\n\n// Cart holds line quantities by SKU. The zero value is an empty cart.\ntype Cart struct {\n\tlines map[string]int\n}\n\n// Add adds qty units of sku to the cart.\nfunc (c *Cart) Add(sku string, qty int) {\n\tif c.lines == nil {\n\t\tc.lines = map[string]int{}\n\t}\n\tc.lines[sku] += qty\n}\n\n// Qty reports how many units of sku are in the cart.\nfunc (c *Cart) Qty(sku string) int { return c.lines[sku] }\n\nfunc main() {\n\tvar c Cart\n\tif n, err := ParseQty(\"3\"); err == nil {\n\t\tc.Add(\"OATS\", n)\n\t}\n\t_, err := ParseQty(\"x\")\n\tfmt.Println(c.Qty(\"OATS\"), err)\n}",
"task": "<p>Refactor the starter's working but unidiomatic function into idiomatic Go with the same output: rename <code>Get_User_Total</code> to <code>UserTotal</code> and <code>userId</code> to <code>userID</code>; add a doc comment starting with <code>// UserTotal</code>; replace the nested if/else pyramid with early returns so the happy path is unindented; wrap the parse error with <code>%w</code>; and remove the <code>else</code> after <code>return</code>. Expected output (unchanged): <code>u7 total 2149</code>, <code>error: user \"\": empty id</code>, <code>error: user u9: parse amount \"12x\": strconv.Atoi: parsing \"12x\": invalid syntax</code>.</p>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc Get_User_Total(userId string, amounts []string) (int, error) {\n\tif userId != \"\" {\n\t\ttotal := 0\n\t\tfor _, a := range amounts {\n\t\t\tn, err := strconv.Atoi(a)\n\t\t\tif err == nil {\n\t\t\t\ttotal += n\n\t\t\t} else {\n\t\t\t\treturn 0, errors.New(fmt.Sprintf(\"user %s: parse amount %q: %v\", userId, a, err))\n\t\t\t}\n\t\t}\n\t\treturn total, nil\n\t} else {\n\t\treturn 0, fmt.Errorf(\"user %q: empty id\", userId)\n\t}\n}\n\nfunc main() {\n\tfor _, tc := range []struct {\n\t\tid      string\n\t\tamounts []string\n\t}{{\"u7\", []string{\"1299\", \"850\"}}, {\"\", nil}, {\"u9\", []string{\"5\", \"12x\"}}} {\n\t\ttotal, err := Get_User_Total(tc.id, tc.amounts)\n\t\tif err != nil {\n\t\t\tfmt.Println(\"error:\", err)\n\t\t} else {\n\t\t\tfmt.Println(tc.id, \"total\", total)\n\t\t}\n\t}\n}",
"ck": "assert(/\\/\\/\\s*UserTotal\\s/.test(code) && /func\\s+UserTotal\\s*\\(\\s*userID\\s+string/.test(code), \"Rename to UserTotal(userID string, ...) with a doc comment.\");\nassert(!/Get_User_Total|userId|errors\\.New\\(fmt\\.Sprintf/.test(code), \"Remove the old names and errors.New(fmt.Sprintf(...)).\");\nassert(/%w/.test(code), \"Wrap the parse error with %w.\");\nassert(!/\\}\\s*else\\s*\\{\\s*return/.test(code), \"No else after return in UserTotal.\");\nassert(out.trim() === \"u7 total 2149\\nerror: user \\\"\\\": empty id\\nerror: user u9: parse amount \\\"12x\\\": strconv.Atoi: parsing \\\"12x\\\": invalid syntax\", \"The output must not change.\");",
"h": "if userID == \"\" { return 0, fmt.Errorf(\"user %q: empty id\", userID) }; total := 0; for ... { n, err := strconv.Atoi(a); if err != nil { return 0, fmt.Errorf(\"user %s: parse amount %q: %w\", userID, a, err) }; total += n }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\n// UserTotal sums a user's amounts in cents, failing on an empty ID or any\n// amount that isn't a whole number.\nfunc UserTotal(userID string, amounts []string) (int, error) {\n\tif userID == \"\" {\n\t\treturn 0, fmt.Errorf(\"user %q: empty id\", userID)\n\t}\n\ttotal := 0\n\tfor _, a := range amounts {\n\t\tn, err := strconv.Atoi(a)\n\t\tif err != nil {\n\t\t\treturn 0, fmt.Errorf(\"user %s: parse amount %q: %w\", userID, a, err)\n\t\t}\n\t\ttotal += n\n\t}\n\treturn total, nil\n}\n\nfunc main() {\n\tfor _, tc := range []struct {\n\t\tid      string\n\t\tamounts []string\n\t}{{\"u7\", []string{\"1299\", \"850\"}}, {\"\", nil}, {\"u9\", []string{\"5\", \"12x\"}}} {\n\t\ttotal, err := UserTotal(tc.id, tc.amounts)\n\t\tif err != nil {\n\t\t\tfmt.Println(\"error:\", err)\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Println(tc.id, \"total\", total)\n\t}\n}",
"deeper": "<p>\"Line of sight\" code reads top to bottom: guard clauses handle the unusual cases and return, and the main logic sits at the left margin. Reviewers on Go teams ask for this constantly because it makes error handling impossible to miss.</p>\n<p>The <code>errors</code> import disappears once the code uses <code>fmt.Errorf</code>; goimports removes it automatically. Run <code>go vet ./...</code> and <code>staticcheck ./...</code> on your Mac (install staticcheck with <code>go install honnef.co/go/tools/cmd/staticcheck@latest</code>) and fix what they report before asking for review.</p>",
"terms": [
[
"doc comment",
"A comment directly before a declaration, starting with its name."
],
[
"go vet",
"The standard tool reporting suspicious constructs."
],
[
"staticcheck",
"A widely used third-party linter."
],
[
"line of sight",
"Keeping the happy path unindented with early returns."
],
[
"initialism",
"An abbreviation like ID or HTTP, kept in consistent case."
]
],
"mistakes": [
"Snake_case names in Go.",
"else after return.",
"errors.New(fmt.Sprintf(...)) instead of fmt.Errorf."
],
"recap": [
"gofmt/goimports, go vet, staticcheck.",
"Doc comments start with the name.",
"Early returns, unindented happy path.",
"userID, HTTPServer, no GetX."
],
"qs": [
{
"q": "How should a doc comment for func ParseQty begin?",
"w": "Starts with the name.",
"o": [
"// ParseQty ...",
"// This function parses...",
"/* parse_qty */"
],
"a": 0
},
{
"q": "Which is idiomatic Go naming?",
"w": "Initialisms keep their case.",
"o": [
"userID",
"userId",
"user_id"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Early returns.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc check(n int) string {\n\tif n < 0 {\n\t\treturn \"negative\"\n\t}\n\tif n == 0 {\n\t\treturn \"zero\"\n\t}\n\treturn \"positive\"\n}\n\nfunc main() {\n\tfmt.Println(check(-1), check(0), check(5))\n}",
"a": "negative zero positive"
},
{
"q": "Which standard tool reports printf-format mismatches and copied locks?",
"w": "Run it in CI.",
"a": "go vet"
},
{
"q": "What should replace errors.New(fmt.Sprintf(...))?",
"w": "And %w to wrap.",
"o": [
"fmt.Errorf(...)",
"errors.Join(...)",
"panic(...)"
],
"a": 0
},
{
"q": "What does Go style call a getter for a field named owner?",
"w": "No Get prefix.",
"o": [
"Owner()",
"GetOwner()",
"getOwner()"
],
"a": 0
}
],
"exOut": "3 parse qty \"x\": strconv.Atoi: parsing \"x\": invalid syntax"
},
{
"t": "Capstone: a point-of-sale engine",
"m": 60,
"project": true,
"b": "<p>Bring the course together in a point-of-sale engine driven by a script of commands, as if from a barcode scanner and a cashier. It implements the same rules as the C++ course's capstone, so you can compare designs across languages. Requirements:</p>\n<ul><li><code>type Cents int</code> with a <code>String()</code> method.</li><li>A catalog (<code>map[string]Product</code>: name, price, taxable) and an <code>Inventory</code> type whose <code>Reserve</code> returns an <code>*OutOfStockError{SKU string; Left int}</code>.</li><li>A <code>Ticket</code> with lines (merging repeated SKUs), a discount strategy <code>func(Cents) Cents</code>, and methods <code>Subtotal</code>, <code>Discount</code>, <code>Tax</code>, <code>Total</code>. Tax: apportion the discount across lines by value (rounded half up), then charge 7.25% (half up) on what remains of the taxable lines.</li><li>Commands from a <code>bufio.Scanner</code> over the script: <code>scan SKU QTY</code>, <code>coupon CODE</code> (<code>SAVE10</code> = 10% of subtotal half up; <code>FIVEOFF</code> = $5.00 off if subtotal ≥ $25.00), <code>pay</code>, <code>report</code>. Unknown SKUs, bad quantities (1–99) and out-of-stock scans print an error and the ticket continues.</li><li>The end-of-day <code>report</code>: tickets, gross, and the best seller by units (ties by SKU).</li></ul>\n<p>Expected output for the script in the starter:</p>\n<pre><code>error: unknown sku TEAX\nerror: only 2 left of MILK\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\nerror: quantity must be 1-99\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\ntickets 2, gross $46.19, best seller OATS (4)</code></pre>",
"ex": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tsc := bufio.NewScanner(strings.NewReader(\"scan OATS 2\\ncoupon SAVE10\\npay\\n\"))\n\tfor sc.Scan() {\n\t\tf := strings.Fields(sc.Text())\n\t\tswitch f[0] {\n\t\tcase \"scan\":\n\t\t\tfmt.Println(\"scan\", f[1], \"x\"+f[2])\n\t\tdefault:\n\t\t\tfmt.Println(\"command\", f[0])\n\t\t}\n\t}\n}",
"task": "<p>Implement the engine so the output matches exactly. Build it in layers (money, catalog and inventory, ticket, command loop, report), running after each one.</p>",
"st": "package main\n\nimport (\n\t\"bufio\"\n\t\"cmp\"\n\t\"errors\"\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst script = `scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport`\n\n// Catalog (SKU, name, price in cents, taxable):\n//   OATS \"Rolled oats\" 349 no; MILK \"Whole milk\" 389 no; BREAD \"Sourdough\" 599 yes;\n//   SOAP \"Hand soap\" 1349 yes; TEA \"Green tea\" 450 no.\n// Starting stock: OATS 10, MILK 2, BREAD 5, SOAP 4, TEA 6.\n\nfunc main() {\n\n}",
"ck": "assert(/type\\s+Cents\\s+int/.test(code) && /func\\s*\\(\\s*\\w+\\s+Cents\\s*\\)\\s*String\\s*\\(\\s*\\)\\s*string/.test(code), \"Create Cents with a String method.\");\nassert(/type\\s+OutOfStockError\\s+struct/.test(code) && /errors\\.As\\(/.test(code), \"Use an *OutOfStockError and errors.As.\");\nassert(/func\\s*\\(\\s*Cents\\s*\\)\\s*Cents/.test(code), \"Model discounts as func(Cents) Cents.\");\nassert(/bufio\\.NewScanner/.test(code), \"Read the script with bufio.Scanner.\");\nassert(out.trim() === \"error: unknown sku TEAX\\nerror: only 2 left of MILK\\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\\nerror: quantity must be 1-99\\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\\ntickets 2, gross $46.19, best seller OATS (4)\", \"Check the output line by line.\");",
"h": "Tax: taxableAfter := taxable - (discount*taxable + sub/2) / sub; tax := (taxableAfter*725 + 5000) / 10000",
"s": "package main\n\nimport (\n\t\"bufio\"\n\t\"cmp\"\n\t\"errors\"\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst script = `scan OATS 2\nscan TEAX 1\nscan MILK 3\nscan MILK 1\nscan BREAD 1\ncoupon SAVE10\npay\nscan OATS 0\nscan OATS 2\nscan SOAP 2\ncoupon FIVEOFF\npay\nreport`\n\ntype Cents int\n\nfunc (c Cents) String() string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\ntype Product struct {\n\tName    string\n\tPrice   Cents\n\tTaxable bool\n}\n\nvar catalog = map[string]Product{\n\t\"OATS\":  {\"Rolled oats\", 349, false},\n\t\"MILK\":  {\"Whole milk\", 389, false},\n\t\"BREAD\": {\"Sourdough\", 599, true},\n\t\"SOAP\":  {\"Hand soap\", 1349, true},\n\t\"TEA\":   {\"Green tea\", 450, false},\n}\n\ntype OutOfStockError struct {\n\tSKU  string\n\tLeft int\n}\n\nfunc (e *OutOfStockError) Error() string { return fmt.Sprintf(\"only %d left of %s\", e.Left, e.SKU) }\n\ntype Inventory map[string]int\n\nfunc (inv Inventory) Reserve(sku string, qty int) error {\n\tif qty > inv[sku] {\n\t\treturn &OutOfStockError{SKU: sku, Left: inv[sku]}\n\t}\n\tinv[sku] -= qty\n\treturn nil\n}\n\ntype Line struct {\n\tSKU string\n\tQty int\n}\n\ntype Ticket struct {\n\tlines    []Line\n\tdiscount func(Cents) Cents\n}\n\nfunc (t *Ticket) Add(sku string, qty int) {\n\tfor i := range t.lines {\n\t\tif t.lines[i].SKU == sku {\n\t\t\tt.lines[i].Qty += qty\n\t\t\treturn\n\t\t}\n\t}\n\tt.lines = append(t.lines, Line{sku, qty})\n}\n\nfunc (t *Ticket) sum(taxableOnly bool) Cents {\n\tvar s Cents\n\tfor _, l := range t.lines {\n\t\tp := catalog[l.SKU]\n\t\tif !taxableOnly || p.Taxable {\n\t\t\ts += p.Price * Cents(l.Qty)\n\t\t}\n\t}\n\treturn s\n}\n\nfunc (t *Ticket) Subtotal() Cents { return t.sum(false) }\n\nfunc (t *Ticket) Discount() Cents {\n\tif t.discount == nil {\n\t\treturn 0\n\t}\n\treturn t.discount(t.Subtotal())\n}\n\nfunc (t *Ticket) Tax() Cents {\n\tsub := t.Subtotal()\n\tif sub == 0 {\n\t\treturn 0\n\t}\n\ttaxable := t.sum(true)\n\tafter := taxable - (t.Discount()*taxable+sub/2)/sub\n\treturn (after*725 + 5000) / 10000\n}\n\nfunc (t *Ticket) Total() Cents { return t.Subtotal() - t.Discount() + t.Tax() }\n\nfunc coupon(code string) (func(Cents) Cents, bool) {\n\tswitch code {\n\tcase \"SAVE10\":\n\t\treturn func(s Cents) Cents { return (s*10 + 50) / 100 }, true\n\tcase \"FIVEOFF\":\n\t\treturn func(s Cents) Cents {\n\t\t\tif s >= 2500 {\n\t\t\t\treturn 500\n\t\t\t}\n\t\t\treturn 0\n\t\t}, true\n\t}\n\treturn nil, false\n}\n\nfunc main() {\n\tinv := Inventory{\"OATS\": 10, \"MILK\": 2, \"BREAD\": 5, \"SOAP\": 4, \"TEA\": 6}\n\tticket := &Ticket{}\n\ttickets := 0\n\tvar gross Cents\n\tunits := map[string]int{}\n\n\tsc := bufio.NewScanner(strings.NewReader(script))\n\tfor sc.Scan() {\n\t\tf := strings.Fields(sc.Text())\n\t\tif len(f) == 0 {\n\t\t\tcontinue\n\t\t}\n\t\tswitch f[0] {\n\t\tcase \"scan\":\n\t\t\tif len(f) != 3 {\n\t\t\t\tfmt.Println(\"error: usage: scan SKU QTY\")\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tsku := f[1]\n\t\t\tif _, ok := catalog[sku]; !ok {\n\t\t\t\tfmt.Println(\"error: unknown sku\", sku)\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tqty, err := strconv.Atoi(f[2])\n\t\t\tif err != nil || qty < 1 || qty > 99 {\n\t\t\t\tfmt.Println(\"error: quantity must be 1-99\")\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tif err := inv.Reserve(sku, qty); err != nil {\n\t\t\t\tvar oos *OutOfStockError\n\t\t\t\tif errors.As(err, &oos) {\n\t\t\t\t\tfmt.Println(\"error:\", oos)\n\t\t\t\t}\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tticket.Add(sku, qty)\n\t\tcase \"coupon\":\n\t\t\td, ok := coupon(f[1])\n\t\t\tif !ok {\n\t\t\t\tfmt.Println(\"error: unknown coupon\", f[1])\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tticket.discount = d\n\t\tcase \"pay\":\n\t\t\ttickets++\n\t\t\tgross += ticket.Total()\n\t\t\tfor _, l := range ticket.lines {\n\t\t\t\tunits[l.SKU] += l.Qty\n\t\t\t}\n\t\t\tfmt.Printf(\"ticket %d: %d lines, subtotal %v, discount %v, tax %v, total %v\\n\",\n\t\t\t\ttickets, len(ticket.lines), ticket.Subtotal(), ticket.Discount(), ticket.Tax(), ticket.Total())\n\t\t\tticket = &Ticket{}\n\t\tcase \"report\":\n\t\t\ttype seller struct {\n\t\t\t\tsku   string\n\t\t\t\tunits int\n\t\t\t}\n\t\t\tvar all []seller\n\t\t\tfor s, u := range units {\n\t\t\t\tall = append(all, seller{s, u})\n\t\t\t}\n\t\t\tslices.SortFunc(all, func(a, b seller) int {\n\t\t\t\treturn cmp.Or(cmp.Compare(b.units, a.units), cmp.Compare(a.sku, b.sku))\n\t\t\t})\n\t\t\tline := fmt.Sprintf(\"tickets %d, gross %v\", tickets, gross)\n\t\t\tif len(all) > 0 {\n\t\t\t\tline += fmt.Sprintf(\", best seller %s (%d)\", all[0].sku, all[0].units)\n\t\t\t}\n\t\t\tfmt.Println(line)\n\t\tdefault:\n\t\t\tfmt.Println(\"error: unknown command\", f[0])\n\t\t}\n\t}\n}",
"deeper": "<p>This output matches the C++ capstone line for line, from an independent implementation in another language: strong evidence that both implement the rules correctly. Cross-checking against a second implementation (\"differential testing\") is a real technique for catching subtle bugs in pricing and tax engines.</p>\n<p>Compare the designs: C++ used a strong type with operator overloading and exceptions; Go uses a named integer type with a String method, error values with <code>errors.As</code>, and a func-typed strategy. The Go version has no classes and no exceptions, yet the structure (types, inventory, ticket, command loop, report) is the same.</p>\n<p>On your Mac, split it into packages (<code>money</code>, <code>pos</code>) inside a module, add a table-driven test for Ticket covering both coupons and the tax apportioning, and read the script from a file named on the command line.</p>",
"terms": [
[
"differential testing",
"Comparing two independent implementations on the same inputs."
],
[
"apportioning",
"Spreading an order-level discount across lines."
],
[
"command interpreter",
"A loop that reads and dispatches commands."
]
],
"mistakes": [
"Applying tax before discounts (or inconsistently).",
"One bad scan aborting the whole ticket.",
"Depending on map order for the best-seller tie-break."
],
"recap": [
"Named types, error types, strategies.",
"bufio.Scanner command loop.",
"Errors reported per command.",
"Deterministic, sorted reports."
],
"mac": "<p>On your Mac, make a module (<code>go mod init example.com/pos</code>), move Ticket into <code>pos/ticket.go</code> with <code>pos/ticket_test.go</code>, run <code>go test -race -cover ./...</code>, and run the engine with <code>go run . script.txt</code>.</p>",
"qs": [
{
"q": "How many units of OATS were sold across both tickets?",
"w": "The qty 0 scan was rejected.",
"a": "4"
},
{
"q": "Why is MILK 3 refused but MILK 1 accepted?",
"w": "Inventory checks per scan.",
"o": [
"Only 2 were in stock; the first request exceeded it, the second didn't",
"MILK can only be bought one at a time",
"The first scan had a typo"
],
"a": 0
},
{
"q": "What is 10% of 1686 cents, rounded half up?",
"w": "Ticket 1's SAVE10 discount.",
"a": "169"
},
{
"q": "Which Go feature models the interchangeable coupons?",
"w": "Strategy as a function.",
"o": [
"func(Cents) Cents values",
"Inheritance",
"Generics"
],
"a": 0
},
{
"q": "How does the command loop find out a scan failed for lack of stock?",
"w": "Typed errors carry data.",
"o": [
"errors.As into *OutOfStockError",
"By comparing the error string",
"With a panic and recover"
],
"a": 0
},
{
"q": "Why is the best-seller list sorted with a tie-break by SKU?",
"w": "Deterministic reports.",
"o": [
"Map iteration order is random; sorting makes the report deterministic",
"SKUs must be alphabetical by law",
"To find duplicates"
],
"a": 0
}
],
"exOut": "scan OATS x2\ncommand coupon\ncommand pay"
}
],
"predict": [
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\t_, err := strconv.Atoi(\"1e3\")\n\tfmt.Println(err != nil)\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "Atoi doesn't accept exponents."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ts := []int{3, 1, 2}\n\tfmt.Println(slices.Sorted(slices.Values(s)), s)\n}",
"o": [
"[1 2 3] [3 1 2]",
"[1 2 3] [1 2 3]"
],
"a": "[1 2 3] [3 1 2]",
"why": "Sorted collects a new slice."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Cents int\n\nfunc (c Cents) String() string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\nfunc main() {\n\tfmt.Println(Cents(5) + Cents(1000))\n}",
"o": [
"$10.05",
"1005"
],
"a": "$10.05",
"why": "The result is still Cents."
},
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype E struct{ N int }\n\nfunc (e *E) Error() string { return \"e\" }\n\nfunc main() {\n\terr := fmt.Errorf(\"a: %w\", fmt.Errorf(\"b: %w\", &E{3}))\n\tvar e *E\n\tfmt.Println(errors.As(err, &e), e.N, err)\n}",
"o": [
"true 3 a: b: e",
"false 0 a: b: e"
],
"a": "true 3 a: b: e",
"why": "Found two levels down."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tseq := func(yield func(int) bool) {\n\t\tfor i := 0; i < 5; i++ {\n\t\t\tif !yield(i * i) {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n\tfor v := range seq {\n\t\tif v > 5 {\n\t\t\tfmt.Println(v)\n\t\t\tbreak\n\t\t}\n\t}\n}",
"o": [
"9",
"16"
],
"a": "9",
"why": "0, 1, 4, 9."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"testing\"\n)\n\nfunc main() {\n\tn := testing.AllocsPerRun(10, func() {\n\t\tx := 41\n\t\tx++\n\t\t_ = x\n\t})\n\tfmt.Println(n)\n}",
"o": [
"0",
"1"
],
"a": "0",
"why": "Stack only."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tm := map[string]int{}\n\tfor _, s := range []string{\"OATS\", \"TEA\", \"OATS\"} {\n\t\tm[s] += 2\n\t}\n\tfmt.Println(m[\"OATS\"], m[\"TEA\"], len(m))\n}",
"o": [
"4 2 2",
"2 2 3"
],
"a": "4 2 2",
"why": "Counting with maps."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tf := strings.Fields(\"  coupon   SAVE10 \")\n\tfmt.Println(len(f), f[1])\n}",
"o": [
"2 SAVE10",
"3 SAVE10"
],
"a": "2 SAVE10",
"why": "Fields collapses spaces."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc apply(c int, rules ...func(int) int) int {\n\tfor _, r := range rules {\n\t\tc = r(c)\n\t}\n\treturn c\n}\n\nfunc main() {\n\tfmt.Println(apply(1000, func(c int) int { return c - c/10 }, func(c int) int { return c - 50 }))\n}",
"o": [
"850",
"855"
],
"a": "850",
"why": "900, then 850."
},
{
"c": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(cmp.Or(cmp.Compare(4, 4), cmp.Compare(\"a\", \"b\")))\n}",
"o": [
"-1",
"0"
],
"a": "-1",
"why": "The tie falls through to the names."
}
],
"bugs": [
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tversions := []string{\"v1.9.0\", \"v1.10.0\"}\n\tnewer := versions[0]\n\tif versions[1] > versions[0] {\n\t\tnewer = versions[1]\n\t}\n\tfmt.Println(\"newer:\", newer)\n\t_ = strconv.Itoa\n}",
"o": "newer: v1.10.0",
"tip": "String comparison puts \"v1.9.0\" after \"v1.10.0\" (\"9\" > \"1\"). Compare the minor numbers numerically.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc minor(v string) int {\n\tparts := strings.Split(v, \".\")\n\tn, _ := strconv.Atoi(parts[1])\n\treturn n\n}\n\nfunc main() {\n\tversions := []string{\"v1.9.0\", \"v1.10.0\"}\n\tnewer := versions[0]\n\tif minor(versions[1]) > minor(versions[0]) {\n\t\tnewer = versions[1]\n\t}\n\tfmt.Println(\"newer:\", newer)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc Evens(limit int) func(func(int) bool) {\n\treturn func(yield func(int) bool) {\n\t\tfor i := 0; i <= limit; i += 2 {\n\t\t\tyield(i)\n\t\t}\n\t}\n}\n\nfunc main() {\n\tfor n := range Evens(10) {\n\t\tif n == 4 {\n\t\t\tbreak\n\t\t}\n\t\tfmt.Print(n, \" \")\n\t}\n\tfmt.Println(\"done\")\n}",
"o": "0 2 done",
"tip": "The iterator ignores yield's false return and keeps going after break, which panics. Return when yield returns false.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc Evens(limit int) func(func(int) bool) {\n\treturn func(yield func(int) bool) {\n\t\tfor i := 0; i <= limit; i += 2 {\n\t\t\tif !yield(i) {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunc main() {\n\tfor n := range Evens(10) {\n\t\tif n == 4 {\n\t\t\tbreak\n\t\t}\n\t\tfmt.Print(n, \" \")\n\t}\n\tfmt.Println(\"done\")\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\ntype Rentals struct{}\n\nfunc (Rentals) DaysLate(due time.Time) int {\n\tlate := time.Since(due)\n\treturn int(late.Hours()) / 24\n}\n\nfunc main() {\n\tnow := time.Date(2020, 3, 1, 10, 0, 0, 0, time.UTC)\n\tfmt.Println(Rentals{}.DaysLate(now.Add(-48 * time.Hour)))\n}",
"o": "2",
"tip": "DaysLate reads the real clock, so the result depends on when you run it. Inject the current time (here as a parameter).",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\ntype Rentals struct{}\n\nfunc (Rentals) DaysLate(now, due time.Time) int {\n\tlate := now.Sub(due)\n\treturn int(late.Hours()) / 24\n}\n\nfunc main() {\n\tnow := time.Date(2020, 3, 1, 10, 0, 0, 0, time.UTC)\n\tfmt.Println(Rentals{}.DaysLate(now, now.Add(-48*time.Hour)))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttests := []struct {\n\t\tin, want int\n\t}{{1, 2}, {2, 4}, {3, 6}}\n\tdouble := func(n int) int { return n + 2 }\n\tfailures := 0\n\tfor _, tc := range tests {\n\t\tif double(tc.in) != tc.want {\n\t\t\tfailures++\n\t\t}\n\t}\n\tfmt.Println(failures, \"failures\")\n}",
"o": "0 failures",
"tip": "double adds 2 instead of multiplying by 2; the table test catches it (two cases fail). Fix the function.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttests := []struct {\n\t\tin, want int\n\t}{{1, 2}, {2, 4}, {3, 6}}\n\tdouble := func(n int) int { return n * 2 }\n\tfailures := 0\n\tfor _, tc := range tests {\n\t\tif double(tc.in) != tc.want {\n\t\t\tfailures++\n\t\t}\n\t}\n\tfmt.Println(failures, \"failures\")\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Ticket struct{ lines map[string]int }\n\nfunc (t *Ticket) Add(sku string, qty int) {\n\tt.lines[sku] += qty\n}\n\nfunc main() {\n\tt := &Ticket{}\n\tt.Add(\"OATS\", 2)\n\tfmt.Println(t.lines[\"OATS\"])\n}",
"o": "2",
"tip": "The zero Ticket has a nil map, so Add panics. Make the zero value useful by creating the map lazily.",
"fix": "package main\n\nimport \"fmt\"\n\ntype Ticket struct{ lines map[string]int }\n\nfunc (t *Ticket) Add(sku string, qty int) {\n\tif t.lines == nil {\n\t\tt.lines = map[string]int{}\n\t}\n\tt.lines[sku] += qty\n}\n\nfunc main() {\n\tt := &Ticket{}\n\tt.Add(\"OATS\", 2)\n\tfmt.Println(t.lines[\"OATS\"])\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc tax(cents int) int { return cents * 725 / 10000 }\n\nfunc main() {\n\tfmt.Println(tax(2301))\n}",
"o": "167",
"tip": "Integer division truncates 166.8 to 166. Round half up by adding 5000 before dividing.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc tax(cents int) int { return (cents*725 + 5000) / 10000 }\n\nfunc main() {\n\tfmt.Println(tax(2301))\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tunits := map[string]int{\"MILK\": 4, \"OATS\": 4, \"TEA\": 1}\n\tvar skus []string\n\tfor s := range units {\n\t\tskus = append(skus, s)\n\t}\n\tslices.SortFunc(skus, func(a, b string) int { return units[a] - units[b] })\n\tfmt.Println(\"best seller\", skus[0])\n}",
"o": "best seller MILK",
"tip": "units[a] - units[b] sorts ascending, so the worst seller comes first. Sort descending, and break the MILK/OATS tie by SKU so the answer doesn't depend on map order.",
"fix": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tunits := map[string]int{\"MILK\": 4, \"OATS\": 4, \"TEA\": 1}\n\tvar skus []string\n\tfor s := range units {\n\t\tskus = append(skus, s)\n\t}\n\tslices.SortFunc(skus, func(a, b string) int {\n\t\treturn cmp.Or(units[b]-units[a], cmp.Compare(a, b))\n\t})\n\tfmt.Println(\"best seller\", skus[0])\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc UserTotal(amounts []string) int {\n\ttotal := 0\n\tfor _, a := range amounts {\n\t\tn, _ := strconv.Atoi(a)\n\t\ttotal += n\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(UserTotal([]string{\"1299\", \"8.50\"}))\n}",
"o": "error: bad amount \"8.50\"",
"tip": "The ignored error turns \"8.50\" into 0 and silently returns 1299. Return and report the error.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc UserTotal(amounts []string) (int, error) {\n\ttotal := 0\n\tfor _, a := range amounts {\n\t\tn, err := strconv.Atoi(a)\n\t\tif err != nil {\n\t\t\treturn 0, fmt.Errorf(\"bad amount %q\", a)\n\t\t}\n\t\ttotal += n\n\t}\n\treturn total, nil\n}\n\nfunc main() {\n\tif _, err := UserTotal([]string{\"1299\", \"8.50\"}); err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t}\n}"
}
]
});
