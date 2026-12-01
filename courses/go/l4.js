/* generated from course-src/go/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Generics and the standard library",
"blurb": "Writing reusable code and using Go's batteries: generic functions and constraints, generic types, the time package, encoding/json with struct tags, files and the os package, and regular expressions and text templates, ending with a JSON sales report.",
"lessons": [
{
"t": "Generic functions",
"m": 14,
"b": "<p>Since Go 1.18, functions can take <strong>type parameters</strong> in square brackets, constrained by an interface describing what the type must support:</p>\n<pre><code>func Map[T, U any](s []T, f func(T) U) []U {\n\tout := make([]U, 0, len(s))\n\tfor _, v := range s { out = append(out, f(v)) }\n\treturn out\n}\n\nfunc Sum[N int | int64 | float64](nums []N) N { ... }   // a union constraint\nfunc Max[T cmp.Ordered](a, b T) T { ... }               // any type supporting &lt; &gt;\n\nnames := Map(orders, func(o Order) string { return o.Driver })   // T, U inferred</code></pre>\n<ul><li><code>any</code> allows every type (but you can only do things every type supports: assign, pass, compare to nil if applicable).</li><li><code>comparable</code> allows <code>==</code>, needed for map keys.</li><li><code>cmp.Ordered</code> covers integers, floats and strings.</li><li><code>~int</code> in a constraint means \"int or any type whose underlying type is int\" (like <code>type Cents int</code>).</li><li>Type arguments are usually inferred; write them explicitly when they can't be: <code>Zero[int]()</code>.</li><li>Use generics for algorithms and containers that are truly type-independent. If an interface method describes the behaviour, an interface is usually simpler.</li></ul>",
"ex": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype Number interface {\n\t~int | ~int64 | ~float64\n}\n\ntype Cents int\n\nfunc Map[T, U any](s []T, f func(T) U) []U {\n\tout := make([]U, 0, len(s))\n\tfor _, v := range s {\n\t\tout = append(out, f(v))\n\t}\n\treturn out\n}\n\nfunc Sum[N Number](nums []N) N {\n\tvar t N\n\tfor _, n := range nums {\n\t\tt += n\n\t}\n\treturn t\n}\n\nfunc MaxOf[T cmp.Ordered](first T, rest ...T) T {\n\tm := first\n\tfor _, v := range rest {\n\t\tm = max(m, v)\n\t}\n\treturn m\n}\n\nfunc Keys[K comparable, V any](m map[K]V) []K {\n\tout := make([]K, 0, len(m))\n\tfor k := range m {\n\t\tout = append(out, k)\n\t}\n\treturn out\n}\n\nfunc main() {\n\tfmt.Println(Map([]string{\"oats\", \"tea\"}, strings.ToUpper))\n\tfmt.Println(Map([]int{1, 2, 3}, func(n int) float64 { return float64(n) / 2 }))\n\tfmt.Println(Sum([]int{1, 2, 3}), Sum([]float64{1.5, 2.25}), Sum([]Cents{199, 350}))\n\tfmt.Println(MaxOf(3, 9, 4), MaxOf(\"pear\", \"fig\", \"plum\"))\n\tfmt.Println(len(Keys(map[string]bool{\"a\": true, \"b\": false})))\n}",
"task": "<p>Write three generic helpers: <code>func Filter[T any](s []T, keep func(T) bool) []T</code>, <code>func GroupBy[T any, K comparable](s []T, key func(T) K) map[K][]T</code>, and <code>func SumBy[T any, N int | float64](s []T, f func(T) N) N</code>. Using the starter's orders: print the IDs of orders over $20 with Filter (<code>[1 3 5]</code>), the number of orders per driver for Ana, Ben and Cy from GroupBy (<code>Ana 2, Ben 2, Cy 1</code>), and the total miles with SumBy returning float64 (<code>34.5</code>) and the total cents returning int (<code>10765</code>).</p>",
"st": "package main\n\nimport \"fmt\"\n\ntype Order struct {\n\tID     int\n\tDriver string\n\tCents  int\n\tMiles  float64\n}\n\nfunc main() {\n\torders := []Order{{1, \"Ana\", 2450, 6.5}, {2, \"Ben\", 1800, 3}, {3, \"Ana\", 3125, 12}, {4, \"Cy\", 990, 2}, {5, \"Ben\", 2400, 11}}\n\n}",
"ck": "assert(/func\\s+Filter\\[T\\s+any\\]/.test(code), \"Write Filter[T any].\");\nassert(/func\\s+GroupBy\\[T\\s+any,\\s*K\\s+comparable\\]/.test(code), \"Write GroupBy[T any, K comparable].\");\nassert(/func\\s+SumBy\\[T\\s+any,\\s*N\\s+int\\s*\\|\\s*float64\\]/.test(code), \"Write SumBy[T any, N int | float64].\");\nassert(out.trim() === \"[1 3 5]\\nAna 2, Ben 2, Cy 1\\n34.5\\n10765\", \"Check the four lines.\");",
"h": "func GroupBy[T any, K comparable](s []T, key func(T) K) map[K][]T { m := map[K][]T{}; for _, v := range s { k := key(v); m[k] = append(m[k], v) }; return m }",
"s": "package main\n\nimport \"fmt\"\n\ntype Order struct {\n\tID     int\n\tDriver string\n\tCents  int\n\tMiles  float64\n}\n\nfunc Filter[T any](s []T, keep func(T) bool) []T {\n\tvar out []T\n\tfor _, v := range s {\n\t\tif keep(v) {\n\t\t\tout = append(out, v)\n\t\t}\n\t}\n\treturn out\n}\n\nfunc GroupBy[T any, K comparable](s []T, key func(T) K) map[K][]T {\n\tm := map[K][]T{}\n\tfor _, v := range s {\n\t\tk := key(v)\n\t\tm[k] = append(m[k], v)\n\t}\n\treturn m\n}\n\nfunc SumBy[T any, N int | float64](s []T, f func(T) N) N {\n\tvar t N\n\tfor _, v := range s {\n\t\tt += f(v)\n\t}\n\treturn t\n}\n\nfunc main() {\n\torders := []Order{{1, \"Ana\", 2450, 6.5}, {2, \"Ben\", 1800, 3}, {3, \"Ana\", 3125, 12}, {4, \"Cy\", 990, 2}, {5, \"Ben\", 2400, 11}}\n\tvar ids []int\n\tfor _, o := range Filter(orders, func(o Order) bool { return o.Cents > 2000 }) {\n\t\tids = append(ids, o.ID)\n\t}\n\tfmt.Println(ids)\n\tg := GroupBy(orders, func(o Order) string { return o.Driver })\n\tfmt.Printf(\"Ana %d, Ben %d, Cy %d\\n\", len(g[\"Ana\"]), len(g[\"Ben\"]), len(g[\"Cy\"]))\n\tfmt.Println(SumBy(orders, func(o Order) float64 { return o.Miles }))\n\tfmt.Println(SumBy(orders, func(o Order) int { return o.Cents }))\n}",
"deeper": "<p>Go's generics are implemented with a mix of specialisation and dictionaries (\"GC shape stenciling\"): one compiled copy per memory layout, with a hidden dictionary for type-specific operations. They're fast but not always as fast as hand-written code; measure hot paths.</p>\n<p>The standard library uses generics in <code>slices</code>, <code>maps</code>, <code>cmp</code>, <code>sync.OnceValue</code> and <code>iter</code>. Before 1.18, the same helpers had to be rewritten per type or use <code>interface{}</code> with type assertions.</p>",
"terms": [
[
"type parameter",
"A placeholder type in [T constraint] on a function or type."
],
[
"constraint",
"An interface restricting which types a type parameter accepts."
],
[
"comparable",
"The constraint for types supporting ==."
],
[
"cmp.Ordered",
"The constraint for types supporting < and >."
],
[
"~T",
"In a constraint, any type whose underlying type is T."
]
],
"mistakes": [
"Generics where an interface would be simpler.",
"Forgetting ~ so named types like Cents don't satisfy int.",
"Expecting methods on type parameters without a constraint declaring them."
],
"recap": [
"func F[T constraint](...).",
"any, comparable, cmp.Ordered, unions.",
"~int for named types.",
"Inferred type arguments."
],
"qs": [
{
"q": "What's printed?",
"w": "T inferred for each call.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc First[T any](s []T) T { return s[0] }\n\nfunc main() {\n\tfmt.Println(First([]string{\"go\", \"rust\"}), First([]int{7}))\n}",
"a": "go 7"
},
{
"q": "Which constraint is required for using T as a map key?",
"w": "Supports ==.",
"a": "comparable"
},
{
"q": "What's printed?",
"w": "Works for numbers and strings.",
"p": 1,
"c": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n)\n\nfunc Clamp[T cmp.Ordered](v, lo, hi T) T { return min(max(v, lo), hi) }\n\nfunc main() {\n\tfmt.Println(Clamp(15, 0, 10), Clamp(\"m\", \"a\", \"k\"))\n}",
"a": "10 k"
},
{
"q": "Why write ~int instead of int in a constraint?",
"w": "Underlying types.",
"o": [
"So named types with underlying int (like type Cents int) also satisfy it",
"To allow negative numbers",
"It's required syntax"
],
"a": 0
},
{
"q": "What's printed?",
"w": "== needs comparable.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc Count[T comparable](s []T, x T) int {\n\tn := 0\n\tfor _, v := range s {\n\t\tif v == x {\n\t\t\tn++\n\t\t}\n\t}\n\treturn n\n}\n\nfunc main() {\n\tfmt.Println(Count([]string{\"a\", \"b\", \"a\"}, \"a\"))\n}",
"a": "2"
},
{
"q": "When is an interface usually better than generics?",
"w": "Generics for type-independent algorithms.",
"o": [
"When the code needs behaviour expressed as methods",
"Never",
"When working with slices"
],
"a": 0
}
],
"exOut": "[OATS TEA]\n[0.5 1 1.5]\n6 3.75 549\n9 plum\n2"
},
{
"t": "Generic types",
"m": 12,
"b": "<p>Types can have type parameters too, which is how you build reusable containers:</p>\n<pre><code>type Stack[T any] struct{ items []T }\n\nfunc (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }\nfunc (s *Stack[T]) Pop() (T, bool) {\n\tvar zero T\n\tif len(s.items) == 0 { return zero, false }\n\tv := s.items[len(s.items)-1]\n\ts.items = s.items[:len(s.items)-1]\n\treturn v, true\n}\n\nvar undo Stack[string]\ntype Cache[K comparable, V any] struct { ... }</code></pre>\n<ul><li>Methods use the type's parameters (<code>Stack[T]</code> in the receiver) but can't declare new type parameters of their own.</li><li><code>var zero T</code> gives the zero value of any type parameter.</li><li>Instantiate with explicit arguments: <code>Stack[int]{}</code>, <code>NewCache[string, Order](100)</code>.</li><li>Good fits: stacks, queues, sets, caches, result types, pairs, trees.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype Stack[T any] struct{ items []T }\n\nfunc (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }\n\nfunc (s *Stack[T]) Pop() (T, bool) {\n\tvar zero T\n\tif len(s.items) == 0 {\n\t\treturn zero, false\n\t}\n\tv := s.items[len(s.items)-1]\n\ts.items = s.items[:len(s.items)-1]\n\treturn v, true\n}\n\nfunc (s *Stack[T]) Len() int { return len(s.items) }\n\ntype Set[T comparable] map[T]struct{}\n\nfunc (s Set[T]) Add(v T)           { s[v] = struct{}{} }\nfunc (s Set[T]) Has(v T) bool      { _, ok := s[v]; return ok }\n\ntype Pair[A, B any] struct {\n\tFirst  A\n\tSecond B\n}\n\nfunc main() {\n\tvar undo Stack[string]\n\tundo.Push(\"add oats\")\n\tundo.Push(\"remove tea\")\n\tv, _ := undo.Pop()\n\tfmt.Println(v, undo.Len())\n\tids := Stack[int]{}\n\t_, ok := ids.Pop()\n\tfmt.Println(ok)\n\tseen := Set[string]{}\n\tfor _, sku := range []string{\"OATS\", \"TEA\", \"OATS\"} {\n\t\tseen.Add(sku)\n\t}\n\tkeys := make([]string, 0)\n\tfor k := range seen {\n\t\tkeys = append(keys, k)\n\t}\n\tslices.Sort(keys)\n\tfmt.Println(keys, seen.Has(\"TEA\"))\n\tp := Pair[string, int]{\"oats\", 3}\n\tfmt.Printf(\"%+v\\n\", p)\n}",
"task": "<p>Write a generic least-recently-used cache, <code>type LRU[K comparable, V any] struct</code>, with <code>NewLRU[K comparable, V any](capacity int) *LRU[K, V]</code>, <code>Get(k K) (V, bool)</code> (marks it recently used) and <code>Put(k K, v V)</code> (evicts the least recently used entry when over capacity). Keep a <code>map[K]V</code> and a <code>[]K</code> order slice (most recent at the end); simple O(n) updates are fine. With capacity 2 and string keys mapping to int prices: put oats 349, put tea 450, get oats, put rice 899 (evicts tea), then print <code>oats 349 true</code>, <code>tea 0 false</code>, <code>rice 899 true</code>, and the order <code>[oats rice]</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/type\\s+LRU\\[K\\s+comparable,\\s*V\\s+any\\]\\s+struct/.test(code), \"Define LRU[K comparable, V any].\");\nassert(/func\\s+NewLRU\\[K\\s+comparable,\\s*V\\s+any\\]/.test(code), \"Write NewLRU[K comparable, V any].\");\nassert(/var\\s+zero\\s+V/.test(code), \"Return var zero V on a miss.\");\nassert(out.trim() === \"oats 349 true\\ntea 0 false\\nrice 899 true\\n[oats rice]\", \"Check the four lines.\");",
"h": "func (c *LRU[K, V]) touch(k K) { if i := slices.Index(c.order, k); i >= 0 { c.order = slices.Delete(c.order, i, i+1) }; c.order = append(c.order, k) }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype LRU[K comparable, V any] struct {\n\tcapacity int\n\tdata     map[K]V\n\torder    []K\n}\n\nfunc NewLRU[K comparable, V any](capacity int) *LRU[K, V] {\n\treturn &LRU[K, V]{capacity: capacity, data: make(map[K]V)}\n}\n\nfunc (c *LRU[K, V]) touch(k K) {\n\tif i := slices.Index(c.order, k); i >= 0 {\n\t\tc.order = slices.Delete(c.order, i, i+1)\n\t}\n\tc.order = append(c.order, k)\n}\n\nfunc (c *LRU[K, V]) Get(k K) (V, bool) {\n\tv, ok := c.data[k]\n\tif !ok {\n\t\tvar zero V\n\t\treturn zero, false\n\t}\n\tc.touch(k)\n\treturn v, true\n}\n\nfunc (c *LRU[K, V]) Put(k K, v V) {\n\tc.data[k] = v\n\tc.touch(k)\n\tif len(c.order) > c.capacity {\n\t\toldest := c.order[0]\n\t\tc.order = c.order[1:]\n\t\tdelete(c.data, oldest)\n\t}\n}\n\nfunc main() {\n\tc := NewLRU[string, int](2)\n\tc.Put(\"oats\", 349)\n\tc.Put(\"tea\", 450)\n\tc.Get(\"oats\")\n\tc.Put(\"rice\", 899)\n\tfor _, k := range []string{\"oats\", \"tea\", \"rice\"} {\n\t\tv, ok := c.Get(k)\n\t\tfmt.Println(k, v, ok)\n\t}\n\tfmt.Println(c.order)\n}",
"deeper": "<p>The final Gets also count as uses: after <code>Get(\"oats\")</code> then <code>Get(\"rice\")</code>, the order is [oats rice] (tea was a miss, so it isn't added). Reading changes state in an LRU, which surprises people who expect Get to be side-effect free.</p>\n<p>A production LRU uses a map to doubly-linked-list nodes (<code>container/list</code>) for O(1) updates, plus a mutex for concurrent use. Libraries like <code>hashicorp/golang-lru</code> are generic since Go 1.18.</p>",
"terms": [
[
"generic type",
"A type with type parameters, like Stack[T]."
],
[
"instantiation",
"Supplying type arguments, as in Stack[int]."
],
[
"LRU cache",
"A cache evicting the least recently used entry."
],
[
"zero value of T",
"var zero T, the default for any type parameter."
]
],
"mistakes": [
"Declaring new type parameters on a method (not allowed).",
"Returning nil for a generic V (doesn't compile for non-pointer types).",
"Forgetting that Get updates recency in an LRU."
],
"recap": [
"type C[K comparable, V any] struct.",
"func (c *C[K, V]) M().",
"var zero V.",
"Containers are the classic use."
],
"qs": [
{
"q": "What's printed?",
"w": "Zero value of int.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Box[T any] struct{ v T }\n\nfunc (b Box[T]) Get() T { return b.v }\n\nfunc main() {\n\tfmt.Println(Box[string]{\"hi\"}.Get(), Box[int]{}.Get())\n}",
"a": "hi 0"
},
{
"q": "Can a method declare its own new type parameters in Go?",
"w": "A current language restriction.",
"o": [
"No, only the type's parameters are available",
"Yes"
],
"a": 0
},
{
"q": "How do you get the zero value of a type parameter T?",
"w": "Works for every type.",
"o": [
"var zero T",
"nil",
"T{} always"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A map-based set.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Set[T comparable] map[T]bool\n\nfunc main() {\n\ts := Set[int]{}\n\ts[3] = true\n\ts[3] = true\n\tfmt.Println(len(s), s[4])\n}",
"a": "1 false"
},
{
"q": "What does LRU stand for?",
"w": "Evicts the stalest entry.",
"a": "least recently used"
},
{
"q": "What's printed?",
"w": "Two type parameters.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\ntype Pair[A, B any] struct {\n\tA A\n\tB B\n}\n\nfunc main() {\n\tp := Pair[int, string]{1, \"x\"}\n\tfmt.Println(p.B, p.A+1)\n}",
"a": "x 2"
}
],
"exOut": "remove tea 1\nfalse\n[OATS TEA] true\n{First:oats Second:3}"
},
{
"t": "The time package",
"m": 12,
"b": "<p><code>time</code> handles instants, durations, formatting and time zones:</p>\n<pre><code>start := time.Date(2026, time.November, 29, 9, 30, 0, 0, time.UTC)\nend := start.Add(8*time.Hour + 30*time.Minute)\nworked := end.Sub(start)                   // time.Duration: 8h30m0s\nworked.Hours()                             // 8.5\nstart.Format(\"Mon Jan 2 15:04\")            // layout uses the reference time\nt, err := time.Parse(\"2006-01-02 15:04\", \"2026-11-29 18:00\")\nstart.Weekday(), start.AddDate(0, 0, 7), end.After(start)</code></pre>\n<ul><li>Formatting uses a <strong>reference time</strong> instead of codes: <code>Mon Jan 2 15:04:05 MST 2006</code> (1 2 3 4 5 6 7: month, day, hour, minute, second, year, zone). Write the layout as that moment would look.</li><li><code>time.Duration</code> is an int64 count of nanoseconds; constants <code>time.Second</code>, <code>time.Minute</code>, <code>time.Hour</code>; it prints as <code>1h30m0s</code>.</li><li><code>time.Now()</code> includes a monotonic clock reading, so <code>time.Since(start)</code> measures elapsed time correctly even if the wall clock changes.</li><li>Compare instants with <code>Before</code>, <code>After</code>, <code>Equal</code>, not <code>==</code> (zone and monotonic data differ).</li><li>Load zones with <code>time.LoadLocation(\"America/Los_Angeles\")</code>.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tstart := time.Date(2026, time.November, 27, 9, 30, 0, 0, time.UTC)\n\tend := start.Add(8*time.Hour + 30*time.Minute)\n\tworked := end.Sub(start)\n\tfmt.Println(worked, worked.Hours(), worked.Minutes())\n\tfmt.Println(start.Format(\"Mon Jan 2 15:04\"), \"to\", end.Format(\"3:04 PM\"))\n\tfmt.Println(start.Format(\"2006-01-02\"), start.Weekday(), start.YearDay())\n\tt, err := time.Parse(\"2006-01-02 15:04\", \"2026-11-29 18:00\")\n\tfmt.Println(t, err)\n\tnextWeek := start.AddDate(0, 0, 7)\n\tfmt.Println(nextWeek.Format(\"Jan 2\"), nextWeek.After(start))\n\td, _ := time.ParseDuration(\"1h45m\")\n\tfmt.Println(d, d.Round(time.Hour), d.Truncate(time.Hour))\n\tfmt.Println(time.Duration(90) * time.Second)\n}",
"task": "<p>Compute a courier's shift report from timestamps in the layout <code>\"2006-01-02 15:04\"</code>: clock-in <code>2026-11-28 16:45</code>, clock-out <code>2026-11-29 01:15</code> (past midnight), with breaks of <code>\"30m\"</code> and <code>\"15m\"</code> (parse with <code>time.ParseDuration</code>). Print the worked duration excluding breaks (<code>7h45m0s</code>), the decimal hours to 2 places (<code>7.75</code>), the clock-in formatted as <code>Sat Nov 28 4:45 PM</code>, the number of minutes after midnight worked (clock-out minus midnight of the 29th: <code>75</code>), and whether the shift exceeded 8 hours on the clock (<code>true</code>: 8h30m).</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tconst layout = \"2006-01-02 15:04\"\n\n}",
"ck": "assert(/time\\.Parse\\(\\s*layout/.test(code), \"Parse with the layout constant.\");\nassert(/time\\.ParseDuration/.test(code), \"Parse the breaks with time.ParseDuration.\");\nassert(out.trim() === \"7h45m0s\\n7.75\\nSat Nov 28 4:45 PM\\n75\\ntrue\", \"Check the five lines.\");",
"h": "midnight := time.Date(out.Year(), out.Month(), out.Day(), 0, 0, 0, 0, out.Location())",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tconst layout = \"2006-01-02 15:04\"\n\tin, err := time.Parse(layout, \"2026-11-28 16:45\")\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tout, err := time.Parse(layout, \"2026-11-29 01:15\")\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tonClock := out.Sub(in)\n\tworked := onClock\n\tfor _, b := range []string{\"30m\", \"15m\"} {\n\t\td, err := time.ParseDuration(b)\n\t\tif err != nil {\n\t\t\tfmt.Println(err)\n\t\t\treturn\n\t\t}\n\t\tworked -= d\n\t}\n\tfmt.Println(worked)\n\tfmt.Printf(\"%.2f\\n\", worked.Hours())\n\tfmt.Println(in.Format(\"Mon Jan 2 3:04 PM\"))\n\tmidnight := time.Date(out.Year(), out.Month(), out.Day(), 0, 0, 0, 0, out.Location())\n\tfmt.Println(int(out.Sub(midnight).Minutes()))\n\tfmt.Println(onClock > 8*time.Hour)\n}",
"deeper": "<p>Working with full timestamps (not bare times of day) makes midnight crossings trivial: <code>Sub</code> simply returns 8h30m. Storing \"16:45\" and \"01:15\" alone would give a negative difference unless you add a special case.</p>\n<p>In real systems, store and compute in UTC and convert to the user's zone only for display (<code>t.In(loc)</code>). Daylight-saving transitions make \"add 24 hours\" and \"same time tomorrow\" differ twice a year; <code>AddDate</code> handles the calendar version.</p>",
"terms": [
[
"time.Time",
"An instant with nanosecond precision and a location."
],
[
"time.Duration",
"A span of time as int64 nanoseconds."
],
[
"reference time",
"Mon Jan 2 15:04:05 MST 2006, used to write layouts."
],
[
"monotonic clock",
"A clock that never jumps, used for measuring elapsed time."
]
],
"mistakes": [
"Using YYYY-MM-DD style codes instead of the reference time.",
"Comparing times with ==.",
"Storing local times without a zone."
],
"recap": [
"time.Date, Parse, Format with reference layouts.",
"Add, Sub, AddDate, Before/After.",
"Duration constants and ParseDuration.",
"UTC for storage, local for display."
],
"qs": [
{
"q": "What's printed?",
"w": "Duration prints compactly.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\td := 2*time.Hour + 15*time.Minute\n\tfmt.Println(d, d.Minutes())\n}",
"a": "2h15m0s 135"
},
{
"q": "Which layout formats a date as 2026-11-29?",
"w": "The reference time.",
"o": [
"\"2006-01-02\"",
"\"YYYY-MM-DD\"",
"\"%Y-%m-%d\""
],
"a": 0
},
{
"q": "What's printed?",
"w": "Crosses the year.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tt := time.Date(2026, 12, 31, 23, 0, 0, 0, time.UTC)\n\tfmt.Println(t.Add(2 * time.Hour).Format(\"2006-01-02 15:04\"))\n}",
"a": "2027-01-01 01:00"
},
{
"q": "How should you compare two time.Time values for the same instant?",
"w": "== also compares location and monotonic data.",
"o": [
"t1.Equal(t2)",
"t1 == t2"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Nov 29, 2026.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tt := time.Date(2026, 11, 29, 0, 0, 0, 0, time.UTC)\n\tfmt.Println(t.Weekday())\n}",
"a": "Sunday"
},
{
"q": "What is time.Duration underneath?",
"w": "Constants multiply it.",
"o": [
"An int64 count of nanoseconds",
"A float64 of seconds",
"A struct of hours and minutes"
],
"a": 0
}
],
"exOut": "8h30m0s 8.5 510\nFri Nov 27 09:30 to 6:00 PM\n2026-11-27 Friday 331\n2026-11-29 18:00:00 +0000 UTC <nil>\nDec 4 true\n1h45m0s 2h0m0s 1h0m0s\n1m30s"
},
{
"t": "JSON and struct tags",
"m": 14,
"b": "<p><code>encoding/json</code> converts between Go structs and JSON. <strong>Struct tags</strong> control field names and behaviour:</p>\n<pre><code>type Order struct {\n\tID       int       `json:\"id\"`\n\tCustomer string    `json:\"customer\"`\n\tItems    []Line    `json:\"items\"`\n\tNote     string    `json:\"note,omitempty\"`   // left out when empty\n\tinternal string                              // unexported: never encoded\n}\n\ndata, err := json.Marshal(order)                 // struct to JSON bytes\ndata, err := json.MarshalIndent(order, \"\", \"  \")\nvar o Order\nerr = json.Unmarshal(data, &amp;o)                   // JSON to struct (pass a pointer)</code></pre>\n<ul><li>Only <strong>exported</strong> fields are encoded and decoded.</li><li>Unknown JSON fields are ignored by default; <code>json.NewDecoder(r).DisallowUnknownFields()</code> makes them an error.</li><li>Missing JSON fields leave the Go field at its zero value; use a pointer (<code>*int</code>) to tell \"absent\" from \"zero\".</li><li><code>json.NewEncoder(w).Encode(v)</code> and <code>json.NewDecoder(r).Decode(&amp;v)</code> stream to and from any Writer and Reader (HTTP bodies, files).</li><li>Types can customise their encoding with <code>MarshalJSON</code>/<code>UnmarshalJSON</code> methods; <code>time.Time</code> encodes as RFC 3339.</li></ul>",
"ex": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"os\"\n\t\"strings\"\n)\n\ntype Line struct {\n\tSKU   string `json:\"sku\"`\n\tQty   int    `json:\"qty\"`\n\tCents int    `json:\"cents\"`\n}\n\ntype Order struct {\n\tID       int    `json:\"id\"`\n\tCustomer string `json:\"customer\"`\n\tItems    []Line `json:\"items\"`\n\tNote     string `json:\"note,omitempty\"`\n\tTip      *int   `json:\"tip,omitempty\"`\n\tinternal string\n}\n\nfunc main() {\n\to := Order{ID: 7, Customer: \"Ana\", Items: []Line{{\"OATS\", 2, 349}}, internal: \"x\"}\n\tdata, _ := json.Marshal(o)\n\tfmt.Println(string(data))\n\n\tin := `{\"id\": 8, \"customer\": \"Ben\", \"items\": [{\"sku\": \"TEA\", \"qty\": 1, \"cents\": 450}], \"tip\": 0, \"extra\": true}`\n\tvar got Order\n\tif err := json.Unmarshal([]byte(in), &got); err != nil {\n\t\tfmt.Println(err)\n\t}\n\tfmt.Printf(\"%d %s %d tip set: %v (%d)\\n\", got.ID, got.Customer, len(got.Items), got.Tip != nil, *got.Tip)\n\n\tdec := json.NewDecoder(strings.NewReader(in))\n\tdec.DisallowUnknownFields()\n\tfmt.Println(dec.Decode(&got))\n\n\tenc := json.NewEncoder(os.Stdout)\n\tenc.SetIndent(\"\", \"  \")\n\tenc.Encode(map[string]int{\"b\": 2, \"a\": 1})\n}",
"task": "<p>Decode a delivery-app webhook and re-encode a summary. Define <code>Delivery</code> with JSON tags <code>id</code>, <code>driver</code>, <code>stops</code> (a slice of <code>Stop{Address string `json:\"address\"`; Minutes int `json:\"minutes\"`}</code>) and <code>tip_cents</code>. Unmarshal the starter's JSON, then marshal a <code>Summary{ID string `json:\"id\"`; Stops int `json:\"stops\"`; TotalMinutes int `json:\"total_minutes\"`; Tip string `json:\"tip\"`; Flag string `json:\"flag,omitempty\"`}</code> where Tip is formatted like <code>\"$6.50\"</code> and Flag is <code>\"long\"</code> if total minutes exceed 45 (otherwise empty, so it's omitted). Print the compact JSON for both deliveries:</p>\n<pre><code>{\"id\":\"D-31\",\"stops\":3,\"total_minutes\":52,\"tip\":\"$6.50\",\"flag\":\"long\"}\n{\"id\":\"D-32\",\"stops\":1,\"total_minutes\":18,\"tip\":\"$0.00\"}</code></pre>",
"st": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\nconst payload = `[\n  {\"id\": \"D-31\", \"driver\": \"Ana\", \"tip_cents\": 650,\n   \"stops\": [{\"address\": \"12 Main St\", \"minutes\": 14}, {\"address\": \"9 Elm Rd\", \"minutes\": 21}, {\"address\": \"4 Oak Ave\", \"minutes\": 17}]},\n  {\"id\": \"D-32\", \"driver\": \"Ben\", \"stops\": [{\"address\": \"1 Pine Ct\", \"minutes\": 18}]}\n]`\n\nfunc main() {\n\n}",
"ck": "assert(/`json:\"tip_cents\"`/.test(code), \"Tag the tip field json:\\\"tip_cents\\\".\");\nassert(/omitempty/.test(code), \"Use omitempty for flag.\");\nassert(/json\\.Unmarshal\\(/.test(code) && /json\\.Marshal\\(/.test(code), \"Use json.Unmarshal and json.Marshal.\");\nassert(out.trim() === \"{\\\"id\\\":\\\"D-31\\\",\\\"stops\\\":3,\\\"total_minutes\\\":52,\\\"tip\\\":\\\"$6.50\\\",\\\"flag\\\":\\\"long\\\"}\\n{\\\"id\\\":\\\"D-32\\\",\\\"stops\\\":1,\\\"total_minutes\\\":18,\\\"tip\\\":\\\"$0.00\\\"}\", \"Check both JSON lines.\");",
"h": "var deliveries []Delivery; if err := json.Unmarshal([]byte(payload), &deliveries); err != nil { ... }",
"s": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\nconst payload = `[\n  {\"id\": \"D-31\", \"driver\": \"Ana\", \"tip_cents\": 650,\n   \"stops\": [{\"address\": \"12 Main St\", \"minutes\": 14}, {\"address\": \"9 Elm Rd\", \"minutes\": 21}, {\"address\": \"4 Oak Ave\", \"minutes\": 17}]},\n  {\"id\": \"D-32\", \"driver\": \"Ben\", \"stops\": [{\"address\": \"1 Pine Ct\", \"minutes\": 18}]}\n]`\n\ntype Stop struct {\n\tAddress string `json:\"address\"`\n\tMinutes int    `json:\"minutes\"`\n}\n\ntype Delivery struct {\n\tID       string `json:\"id\"`\n\tDriver   string `json:\"driver\"`\n\tStops    []Stop `json:\"stops\"`\n\tTipCents int    `json:\"tip_cents\"`\n}\n\ntype Summary struct {\n\tID           string `json:\"id\"`\n\tStops        int    `json:\"stops\"`\n\tTotalMinutes int    `json:\"total_minutes\"`\n\tTip          string `json:\"tip\"`\n\tFlag         string `json:\"flag,omitempty\"`\n}\n\nfunc main() {\n\tvar deliveries []Delivery\n\tif err := json.Unmarshal([]byte(payload), &deliveries); err != nil {\n\t\tfmt.Println(\"bad payload:\", err)\n\t\treturn\n\t}\n\tfor _, d := range deliveries {\n\t\ts := Summary{ID: d.ID, Stops: len(d.Stops), Tip: fmt.Sprintf(\"$%d.%02d\", d.TipCents/100, d.TipCents%100)}\n\t\tfor _, st := range d.Stops {\n\t\t\ts.TotalMinutes += st.Minutes\n\t\t}\n\t\tif s.TotalMinutes > 45 {\n\t\t\ts.Flag = \"long\"\n\t\t}\n\t\tout, err := json.Marshal(s)\n\t\tif err != nil {\n\t\t\tfmt.Println(err)\n\t\t\treturn\n\t\t}\n\t\tfmt.Println(string(out))\n\t}\n}",
"deeper": "<p>json.Marshal writes struct fields in declaration order and map keys sorted, so output is deterministic. D-32 has no <code>tip_cents</code>, so TipCents stays 0; if \"no tip recorded\" and \"tipped $0\" needed different handling, the field would be <code>*int</code>.</p>\n<p>The encoding package uses reflection, which is convenient but relatively slow; high-volume services sometimes use code-generated encoders. Go 1.25 also ships an experimental <code>encoding/json/v2</code> with stricter defaults.</p>",
"terms": [
[
"struct tag",
"A string after a field declaration read by packages like encoding/json."
],
[
"Marshal",
"Encode a Go value as JSON."
],
[
"Unmarshal",
"Decode JSON into a Go value (via a pointer)."
],
[
"omitempty",
"A tag option that omits zero-valued fields."
]
],
"mistakes": [
"Unexported fields that silently aren't encoded.",
"Passing a value instead of a pointer to Unmarshal.",
"Ignoring Unmarshal errors."
],
"recap": [
"`json:\"name,omitempty\"` tags.",
"Marshal/Unmarshal, Encoder/Decoder.",
"Only exported fields.",
"Pointers for optional fields."
],
"qs": [
{
"q": "What's printed?",
"w": "Unexported fields are skipped.",
"p": 1,
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype P struct {\n\tName string `json:\"name\"`\n\tage  int\n}\n\nfunc main() {\n\tb, _ := json.Marshal(P{\"Ana\", 30})\n\tfmt.Println(string(b))\n}",
"a": "{\"name\":\"Ana\"}"
},
{
"q": "Why must you pass &v to json.Unmarshal?",
"w": "Otherwise it can't modify v.",
"o": [
"It needs a pointer to write the decoded values into your variable",
"It's faster",
"JSON requires pointers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A is omitted because it's zero.",
"p": 1,
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype T struct {\n\tA int    `json:\"a,omitempty\"`\n\tB string `json:\"b\"`\n}\n\nfunc main() {\n\tb, _ := json.Marshal(T{})\n\tfmt.Println(string(b))\n}",
"a": "{\"b\":\"\"}"
},
{
"q": "What happens to unknown fields in the JSON by default?",
"w": "DisallowUnknownFields makes them errors.",
"o": [
"They're ignored",
"Unmarshal returns an error",
"They're stored in a hidden map"
],
"a": 0
},
{
"q": "How can a struct tell a missing JSON number from a 0?",
"w": "nil vs pointer to 0.",
"o": [
"Use a pointer field like *int (nil when absent)",
"Use omitempty",
"It can't"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Map keys are sorted.",
"p": 1,
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tb, _ := json.Marshal(map[string]int{\"z\": 1, \"a\": 2})\n\tfmt.Println(string(b))\n}",
"a": "{\"a\":2,\"z\":1}"
}
],
"exOut": "{\"id\":7,\"customer\":\"Ana\",\"items\":[{\"sku\":\"OATS\",\"qty\":2,\"cents\":349}]}\n8 Ben 1 tip set: true (0)\njson: unknown field \"extra\"\n{\n  \"a\": 1,\n  \"b\": 2\n}"
},
{
"t": "Files and the os package",
"m": 12,
"b": "<p>The <code>os</code> package talks to the operating system: files, directories, environment variables and command-line arguments.</p>\n<pre><code>data, err := os.ReadFile(\"orders.csv\")            // whole file\nerr = os.WriteFile(\"report.txt\", data, 0o644)     // permissions in octal\n\nf, err := os.Open(\"big.log\")                      // stream large files\nif err != nil { return err }\ndefer f.Close()\nsc := bufio.NewScanner(f)\n\nf, err := os.Create(\"out.txt\")                    // create or truncate\nw := bufio.NewWriter(f); defer w.Flush()\n\nos.Args[1:]                                       // command-line arguments\nos.Getenv(\"API_KEY\"); os.MkdirAll(\"data/2026\", 0o755)\nfilepath.Join(\"data\", \"2026\", \"nov.csv\")          // portable paths</code></pre>\n<ul><li>Missing files return an error you can test with <code>errors.Is(err, os.ErrNotExist)</code> (or <code>fs.ErrNotExist</code>).</li><li>Always close files (defer right after the error check); for writes, check the error from <code>Close</code>, since buffered data is flushed then.</li><li>Buffered writers need <code>Flush</code>.</li><li><code>os.Exit(code)</code> ends the program immediately without running deferred calls; return from main where possible.</li></ul>",
"ex": "package main\n\nimport (\n\t\"bufio\"\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"codepath\")\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tdefer os.RemoveAll(dir)\n\tpath := filepath.Join(dir, \"orders.csv\")\n\tif err := os.WriteFile(path, []byte(\"oats,2\\ntea,1\\n\"), 0o644); err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tdata, _ := os.ReadFile(path)\n\tfmt.Printf(\"%d bytes: %q\\n\", len(data), string(data))\n\n\tf, err := os.Open(path)\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tdefer f.Close()\n\tsc := bufio.NewScanner(f)\n\tfor sc.Scan() {\n\t\tfmt.Println(\"line:\", sc.Text())\n\t}\n\t_, err = os.ReadFile(filepath.Join(dir, \"missing.csv\"))\n\tfmt.Println(errors.Is(err, os.ErrNotExist), filepath.Base(path), filepath.Ext(path))\n}",
"task": "<p>Write an end-of-day export. In a temporary directory (<code>os.MkdirTemp</code>, removed with defer), write <code>sales.csv</code> containing the starter's lines with <code>os.WriteFile</code>. Then write <code>func summarize(in, out string) error</code> that opens the input with <code>os.Open</code>, creates the output with <code>os.Create</code>, writes through a <code>bufio.Writer</code> one line per category in sorted order (<code>bakery 1048</code>…) and a <code>TOTAL</code> line, flushes, and returns errors (including from Close). Call it, read the output file back with <code>os.ReadFile</code> and print it, then call summarize on a missing file and print <code>missing input: true</code> using <code>errors.Is(err, os.ErrNotExist)</code>.</p>",
"st": "package main\n\nimport (\n\t\"bufio\"\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst sales = `produce,249\nbakery,599\ndairy,389\nproduce,1299\nbakery,449`\n\nfunc main() {\n\n}",
"ck": "assert(/os\\.MkdirTemp/.test(code) && /os\\.RemoveAll/.test(code), \"Use os.MkdirTemp and clean up with os.RemoveAll.\");\nassert(/os\\.Create\\(/.test(code) && /bufio\\.NewWriter/.test(code) && /\\.Flush\\(\\)/.test(code), \"Write with os.Create, bufio.NewWriter and Flush.\");\nassert(/errors\\.Is\\(\\s*err\\s*,\\s*os\\.ErrNotExist\\s*\\)/.test(code), \"Detect the missing file with errors.Is(err, os.ErrNotExist).\");\nassert(out.trim() === \"bakery 1048\\ndairy 389\\nproduce 1548\\nTOTAL 2985\\nmissing input: true\", \"Check the output.\");",
"h": "w := bufio.NewWriter(outFile); for _, k := range keys { fmt.Fprintf(w, \"%s %d\\n\", k, totals[k]) }; if err := w.Flush(); err != nil { return err }",
"s": "package main\n\nimport (\n\t\"bufio\"\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst sales = `produce,249\nbakery,599\ndairy,389\nproduce,1299\nbakery,449`\n\nfunc summarize(in, out string) (err error) {\n\tf, err := os.Open(in)\n\tif err != nil {\n\t\treturn err\n\t}\n\tdefer f.Close()\n\ttotals := map[string]int{}\n\tsc := bufio.NewScanner(f)\n\tfor sc.Scan() {\n\t\tcat, amt, ok := strings.Cut(sc.Text(), \",\")\n\t\tif !ok {\n\t\t\tcontinue\n\t\t}\n\t\tc, err := strconv.Atoi(amt)\n\t\tif err != nil {\n\t\t\treturn fmt.Errorf(\"bad amount %q: %w\", amt, err)\n\t\t}\n\t\ttotals[cat] += c\n\t}\n\tif err := sc.Err(); err != nil {\n\t\treturn err\n\t}\n\to, err := os.Create(out)\n\tif err != nil {\n\t\treturn err\n\t}\n\tdefer func() {\n\t\tif cerr := o.Close(); cerr != nil && err == nil {\n\t\t\terr = cerr\n\t\t}\n\t}()\n\tw := bufio.NewWriter(o)\n\tkeys := make([]string, 0, len(totals))\n\tfor k := range totals {\n\t\tkeys = append(keys, k)\n\t}\n\tslices.Sort(keys)\n\tsum := 0\n\tfor _, k := range keys {\n\t\tfmt.Fprintf(w, \"%s %d\\n\", k, totals[k])\n\t\tsum += totals[k]\n\t}\n\tfmt.Fprintf(w, \"TOTAL %d\\n\", sum)\n\treturn w.Flush()\n}\n\nfunc main() {\n\tdir, err := os.MkdirTemp(\"\", \"eod\")\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tdefer os.RemoveAll(dir)\n\tin := filepath.Join(dir, \"sales.csv\")\n\tout := filepath.Join(dir, \"summary.txt\")\n\tif err := os.WriteFile(in, []byte(sales+\"\\n\"), 0o644); err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tif err := summarize(in, out); err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t\treturn\n\t}\n\tdata, err := os.ReadFile(out)\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Print(string(data))\n\terr = summarize(filepath.Join(dir, \"nope.csv\"), out)\n\tfmt.Println(\"missing input:\", errors.Is(err, os.ErrNotExist))\n}",
"deeper": "<p>The deferred closure that checks <code>o.Close()</code> sets the named result <code>err</code> only if nothing else failed first. Ignoring Close errors on written files is a real source of silent data loss: on some file systems (network drives, full disks) the failure only surfaces at Close.</p>\n<p>For crash-safe writes, write to a temporary file in the same directory and <code>os.Rename</code> it over the target; rename is atomic on POSIX systems, so readers never see a half-written file.</p>",
"terms": [
[
"os.ReadFile",
"Reads a whole file into memory."
],
[
"os.Open / os.Create",
"Open a file for reading, or create/truncate one for writing."
],
[
"bufio.Writer",
"Buffers writes; must be flushed."
],
[
"os.ErrNotExist",
"The sentinel error for a missing file."
],
[
"filepath.Join",
"Builds paths with the OS's separator."
]
],
"mistakes": [
"Forgetting Flush on a bufio.Writer.",
"Ignoring errors from Close on written files.",
"Building paths with string concatenation."
],
"recap": [
"ReadFile/WriteFile for small files.",
"Open/Create + bufio for streams.",
"defer Close, check write errors.",
"errors.Is(err, os.ErrNotExist)."
],
"qs": [
{
"q": "What's printed?",
"w": "Path helpers.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tp := filepath.Join(\"data\", \"2026\", \"nov.csv\")\n\tfmt.Println(filepath.Base(p), filepath.Ext(p))\n}",
"a": "nov.csv .csv"
},
{
"q": "What happens if you forget to call Flush on a bufio.Writer?",
"w": "Always Flush.",
"o": [
"Buffered data may never reach the file",
"Nothing, Close flushes it",
"The program panics"
],
"a": 0
},
{
"q": "How do you check that an os.Open error means the file doesn't exist?",
"w": "Sentinel errors.",
"o": [
"errors.Is(err, os.ErrNotExist)",
"err == \"not found\"",
"err.Code == 2"
],
"a": 0
},
{
"q": "What does 0o644 mean in os.WriteFile?",
"w": "Octal permissions.",
"o": [
"Owner can read and write; group and others can read",
"Everyone can read and write",
"The file size limit"
],
"a": 0
},
{
"q": "Does os.Exit run deferred functions?",
"w": "Return from main instead.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Round trip.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, _ := os.MkdirTemp(\"\", \"t\")\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"a.txt\")\n\tos.WriteFile(p, []byte(\"hello\"), 0o644)\n\tb, _ := os.ReadFile(p)\n\tfmt.Println(len(b))\n}",
"a": "5"
}
],
"exOut": "13 bytes: \"oats,2\\ntea,1\\n\"\nline: oats,2\nline: tea,1\ntrue orders.csv .csv"
},
{
"t": "Regular expressions and text templates",
"m": 12,
"b": "<p>Two standard packages handle text patterns and generation:</p>\n<pre><code>var sku = regexp.MustCompile(`^SKU-(\\d{4})$`)       // compile once, at package level\nsku.MatchString(\"SKU-1042\")                          // true\nsku.FindStringSubmatch(\"SKU-1042\")                   // [\"SKU-1042\" \"1042\"]\nre.FindAllString(text, -1); re.ReplaceAllString(s, \"X\")\n\ntmpl := template.Must(template.New(\"r\").Parse(\n\t\"Order {{.ID}} for {{.Customer}}{{range .Items}}\\n  {{.SKU}} x{{.Qty}}{{end}}\\n\"))\ntmpl.Execute(os.Stdout, order)</code></pre>\n<ul><li>Go's <code>regexp</code> uses RE2 syntax and guarantees linear-time matching (no catastrophic backtracking), at the cost of no backreferences or lookaheads.</li><li>Use raw strings (backticks) for patterns so backslashes aren't escapes.</li><li><code>text/template</code> fills placeholders from data: <code>{{.Field}}</code>, <code>{{range}}</code>, <code>{{if}}</code>, pipelines like <code>{{.Name | printf \"%-10s\"}}</code>, and custom functions via <code>Funcs</code>.</li><li><code>html/template</code> has the same API but escapes output for HTML, preventing injection: always use it for web pages.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"regexp\"\n\t\"strings\"\n\t\"text/template\"\n)\n\nvar phone = regexp.MustCompile(`\\(?(\\d{3})\\)?[ -]?(\\d{3})-(\\d{4})`)\n\ntype Item struct {\n\tSKU string\n\tQty int\n}\n\ntype Order struct {\n\tID       int\n\tCustomer string\n\tItems    []Item\n\tRush     bool\n}\n\nfunc main() {\n\ttext := \"Call (510) 555-0101 or 415-555-0199 today\"\n\tfmt.Println(phone.FindAllString(text, -1))\n\tm := phone.FindStringSubmatch(text)\n\tfmt.Println(m[1], m[3])\n\tfmt.Println(phone.ReplaceAllString(text, \"[redacted]\"))\n\n\tfuncs := template.FuncMap{\"upper\": strings.ToUpper}\n\tt := template.Must(template.New(\"slip\").Funcs(funcs).Parse(\n\t\t\"Order {{.ID}} for {{.Customer | upper}}{{if .Rush}} (RUSH){{end}}\\n{{range .Items}}  {{printf \\\"%-6s\\\" .SKU}} x{{.Qty}}\\n{{end}}\"))\n\tt.Execute(os.Stdout, Order{7, \"Ana\", []Item{{\"OATS\", 2}, {\"TEA\", 1}}, true})\n}",
"task": "<p>Validate and format pickup slips. Compile <code>regexp.MustCompile(`^([A-Z]{2})-(\\d{3,5})$`)</code> for order codes (store code and number). For each code in the starter, use <code>FindStringSubmatch</code>: valid ones become data for a <code>text/template</code> that prints <code>store OK #0042</code> style lines (zero-pad the number to 4 digits with a template function <code>pad</code> you register via <code>Funcs</code>, after converting with strconv), invalid ones print <code>invalid: CODE</code>. Expected:</p>\n<pre><code>store OK #0042\nstore SF #10031\ninvalid: ok-042\ninvalid: OK42\nstore LA #0999</code></pre>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"regexp\"\n\t\"strconv\"\n\t\"text/template\"\n)\n\nfunc main() {\n\tcodes := []string{\"OK-042\", \"SF-10031\", \"ok-042\", \"OK42\", \"LA-999\"}\n\n}",
"ck": "assert(/regexp\\.MustCompile\\(/.test(code) && /FindStringSubmatch/.test(code), \"Use MustCompile and FindStringSubmatch.\");\nassert(/template\\.FuncMap|Funcs\\(/.test(code) && /pad/.test(code), \"Register a pad function with Funcs.\");\nassert(out.trim() === \"store OK #0042\\nstore SF #10031\\ninvalid: ok-042\\ninvalid: OK42\\nstore LA #0999\", \"Check the five lines.\");",
"h": "funcs := template.FuncMap{\"pad\": func(s string) string { n, _ := strconv.Atoi(s); return fmt.Sprintf(\"%04d\", n) }}",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"regexp\"\n\t\"strconv\"\n\t\"text/template\"\n)\n\nvar orderCode = regexp.MustCompile(`^([A-Z]{2})-(\\d{3,5})$`)\n\ntype Slip struct {\n\tStore  string\n\tNumber string\n}\n\nfunc main() {\n\tcodes := []string{\"OK-042\", \"SF-10031\", \"ok-042\", \"OK42\", \"LA-999\"}\n\tfuncs := template.FuncMap{\"pad\": func(s string) string {\n\t\tn, err := strconv.Atoi(s)\n\t\tif err != nil {\n\t\t\treturn s\n\t\t}\n\t\treturn fmt.Sprintf(\"%04d\", n)\n\t}}\n\tt := template.Must(template.New(\"slip\").Funcs(funcs).Parse(\"store {{.Store}} #{{pad .Number}}\\n\"))\n\tfor _, c := range codes {\n\t\tm := orderCode.FindStringSubmatch(c)\n\t\tif m == nil {\n\t\t\tfmt.Println(\"invalid:\", c)\n\t\t\tcontinue\n\t\t}\n\t\tif err := t.Execute(os.Stdout, Slip{m[1], m[2]}); err != nil {\n\t\t\tfmt.Println(err)\n\t\t}\n\t}\n}",
"deeper": "<p><code>%04d</code> pads to at least 4 digits, so 10031 keeps all five. Anchors <code>^</code> and <code>$</code> matter: without them, <code>[A-Z]{2}-\\d{3,5}</code> would find a match inside \"XOK-042Y\".</p>\n<p>RE2's linear-time guarantee makes Go's regexp safe on untrusted input; backtracking engines (Perl, Python, JavaScript) can take exponential time on crafted patterns, a class of denial-of-service bug called ReDoS.</p>",
"terms": [
[
"regular expression",
"A pattern describing a set of strings."
],
[
"RE2",
"The linear-time regex syntax and engine Go uses."
],
[
"submatch",
"A part of a match captured by parentheses."
],
[
"text/template",
"Generates text from a template and data."
],
[
"html/template",
"The HTML-escaping version of text/template."
]
],
"mistakes": [
"Compiling regexes inside loops.",
"Missing anchors, matching substrings by accident.",
"Using text/template for HTML (injection risk)."
],
"recap": [
"regexp.MustCompile at package level.",
"MatchString, FindStringSubmatch, ReplaceAllString.",
"Templates: {{.Field}}, range, if, pipelines, Funcs.",
"html/template for web output."
],
"qs": [
{
"q": "What's printed?",
"w": "All matches.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nfunc main() {\n\tre := regexp.MustCompile(`\\d+`)\n\tfmt.Println(re.FindAllString(\"a1 b22 c333\", -1))\n}",
"a": "[1 22 333]"
},
{
"q": "Why does Go's regexp lack backreferences?",
"w": "Safety on untrusted input.",
"o": [
"RE2 guarantees linear-time matching, which backreferences would break",
"They were forgotten",
"They're in a separate package"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Captured groups.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nfunc main() {\n\tre := regexp.MustCompile(`(\\w+)@(\\w+)\\.com`)\n\tm := re.FindStringSubmatch(\"mail ana@shop.com now\")\n\tfmt.Println(m[1], m[2])\n}",
"a": "ana shop"
},
{
"q": "Which package should generate HTML pages?",
"w": "It escapes output.",
"o": [
"html/template",
"text/template",
"fmt"
],
"a": 0
},
{
"q": "What's printed?",
"w": "range over a slice.",
"p": 1,
"c": "package main\n\nimport (\n\t\"os\"\n\t\"text/template\"\n)\n\nfunc main() {\n\tt := template.Must(template.New(\"x\").Parse(\"{{range .}}[{{.}}]{{end}}\\n\"))\n\tt.Execute(os.Stdout, []int{1, 2})\n}",
"a": "[1][2]"
},
{
"q": "Where should a regexp used many times be compiled?",
"w": "Compiling is expensive.",
"o": [
"Once, usually in a package-level var",
"Inside the loop each time"
],
"a": 0
}
],
"exOut": "[(510) 555-0101 415-555-0199]\n510 0101\nCall [redacted] or [redacted] today\nOrder 7 for ANA (RUSH)\n  OATS   x2\n  TEA    x1"
},
{
"t": "Level project: a JSON sales report",
"m": 40,
"project": true,
"b": "<p>Build a reporting tool that reads a day's orders as JSON, validates them, and writes a JSON report plus a human-readable text summary from a template. Requirements:</p>\n<ul><li>Input: a JSON array of orders with <code>id</code>, <code>placed_at</code> (RFC 3339 time), <code>store</code>, <code>lines</code> (sku, qty, cents) and an optional <code>coupon</code>.</li><li>Validation: the order ID must match <code>^ORD-\\d{4}$</code>, qty ≥ 1; invalid orders are collected as <code>errors.Join</code>-ed errors and excluded.</li><li>Generic helpers: <code>SumBy</code> and <code>GroupBy</code> from this level.</li><li>Report struct (JSON tags): total revenue, order count, revenue per store (map), busiest hour (0–23, from <code>placed_at</code> in UTC), and the rejected order IDs.</li><li>Coupons: <code>SAVE10</code> takes 10% off the order (half up).</li><li>Output: the report as indented JSON, then a text/template summary.</li></ul>\n<p>The demo must print:</p>\n<pre><code>{\n  \"revenue_cents\": 6020,\n  \"orders\": 4,\n  \"by_store\": {\n    \"east\": 2704,\n    \"west\": 3316\n  },\n  \"busiest_hour\": 12,\n  \"rejected\": [\n    \"ORD-77\",\n    \"ORD-1006\"\n  ]\n}\n2 rejected: order ORD-77: bad id; order ORD-1006: line 1: qty must be at least 1\nRevenue $60.20 across 4 orders; busiest hour 12:00 UTC.</code></pre>",
"ex": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"time\"\n)\n\ntype Order struct {\n\tID       string    `json:\"id\"`\n\tPlacedAt time.Time `json:\"placed_at\"`\n}\n\nfunc main() {\n\tvar o Order\n\terr := json.Unmarshal([]byte(`{\"id\":\"ORD-1001\",\"placed_at\":\"2026-11-28T12:15:00Z\"}`), &o)\n\tfmt.Println(err, o.ID, o.PlacedAt.Hour(), o.PlacedAt.Format(\"Jan 2 15:04\"))\n}",
"task": "<p>Implement the tool for the input in the starter so the output matches exactly.</p>",
"st": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n\t\"regexp\"\n\t\"text/template\"\n\t\"time\"\n)\n\nconst input = `[\n {\"id\":\"ORD-1001\",\"placed_at\":\"2026-11-28T09:05:00Z\",\"store\":\"east\",\"lines\":[{\"sku\":\"OATS\",\"qty\":2,\"cents\":349},{\"sku\":\"TEA\",\"qty\":1,\"cents\":450}]},\n {\"id\":\"ORD-1002\",\"placed_at\":\"2026-11-28T12:15:00Z\",\"store\":\"west\",\"lines\":[{\"sku\":\"RICE\",\"qty\":2,\"cents\":899}],\"coupon\":\"SAVE10\"},\n {\"id\":\"ORD-77\",\"placed_at\":\"2026-11-28T12:30:00Z\",\"store\":\"west\",\"lines\":[{\"sku\":\"TEA\",\"qty\":1,\"cents\":450}]},\n {\"id\":\"ORD-1004\",\"placed_at\":\"2026-11-28T12:40:00Z\",\"store\":\"east\",\"lines\":[{\"sku\":\"MILK\",\"qty\":4,\"cents\":389}]},\n {\"id\":\"ORD-1005\",\"placed_at\":\"2026-11-28T17:55:00Z\",\"store\":\"west\",\"lines\":[{\"sku\":\"SOAP\",\"qty\":1,\"cents\":1349},{\"sku\":\"OATS\",\"qty\":1,\"cents\":349}]},\n {\"id\":\"ORD-1006\",\"placed_at\":\"2026-11-28T18:10:00Z\",\"store\":\"east\",\"lines\":[{\"sku\":\"TEA\",\"qty\":0,\"cents\":450}]}\n]`\n\nfunc main() {\n\n}",
"ck": "assert(/func\\s+SumBy\\[/.test(code) && /func\\s+GroupBy\\[/.test(code), \"Use the generic SumBy and GroupBy helpers.\");\nassert(/errors\\.Join/.test(code), \"Collect validation errors with errors.Join.\");\nassert(/json:\"revenue_cents\"/.test(code) && /MarshalIndent|SetIndent/.test(code), \"Encode the report as indented JSON with tags.\");\nassert(/template\\.(Must|New)/.test(code), \"Print the summary with text/template.\");\nconst want = \"{\\n  \\\"revenue_cents\\\": 6020,\\n  \\\"orders\\\": 4,\\n  \\\"by_store\\\": {\\n    \\\"east\\\": 2704,\\n    \\\"west\\\": 3316\\n  },\\n  \\\"busiest_hour\\\": 12,\\n  \\\"rejected\\\": [\\n    \\\"ORD-77\\\",\\n    \\\"ORD-1006\\\"\\n  ]\\n}\\n2 rejected: order ORD-77: bad id; order ORD-1006: line 1: qty must be at least 1\\nRevenue $60.20 across 4 orders; busiest hour 12:00 UTC.\";\nassert(out.trim() === want, \"Check the report and summary line by line.\");",
"h": "Total per order: sub := SumBy(o.Lines, func(l Line) int { return l.Qty * l.Cents }); if o.Coupon == \"SAVE10\" { sub -= (sub*10 + 50) / 100 }",
"s": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n\t\"regexp\"\n\t\"strings\"\n\t\"text/template\"\n\t\"time\"\n)\n\nconst input = `[\n {\"id\":\"ORD-1001\",\"placed_at\":\"2026-11-28T09:05:00Z\",\"store\":\"east\",\"lines\":[{\"sku\":\"OATS\",\"qty\":2,\"cents\":349},{\"sku\":\"TEA\",\"qty\":1,\"cents\":450}]},\n {\"id\":\"ORD-1002\",\"placed_at\":\"2026-11-28T12:15:00Z\",\"store\":\"west\",\"lines\":[{\"sku\":\"RICE\",\"qty\":2,\"cents\":899}],\"coupon\":\"SAVE10\"},\n {\"id\":\"ORD-77\",\"placed_at\":\"2026-11-28T12:30:00Z\",\"store\":\"west\",\"lines\":[{\"sku\":\"TEA\",\"qty\":1,\"cents\":450}]},\n {\"id\":\"ORD-1004\",\"placed_at\":\"2026-11-28T12:40:00Z\",\"store\":\"east\",\"lines\":[{\"sku\":\"MILK\",\"qty\":4,\"cents\":389}]},\n {\"id\":\"ORD-1005\",\"placed_at\":\"2026-11-28T17:55:00Z\",\"store\":\"west\",\"lines\":[{\"sku\":\"SOAP\",\"qty\":1,\"cents\":1349},{\"sku\":\"OATS\",\"qty\":1,\"cents\":349}]},\n {\"id\":\"ORD-1006\",\"placed_at\":\"2026-11-28T18:10:00Z\",\"store\":\"east\",\"lines\":[{\"sku\":\"TEA\",\"qty\":0,\"cents\":450}]}\n]`\n\ntype Line struct {\n\tSKU   string `json:\"sku\"`\n\tQty   int    `json:\"qty\"`\n\tCents int    `json:\"cents\"`\n}\n\ntype Order struct {\n\tID       string    `json:\"id\"`\n\tPlacedAt time.Time `json:\"placed_at\"`\n\tStore    string    `json:\"store\"`\n\tLines    []Line    `json:\"lines\"`\n\tCoupon   string    `json:\"coupon,omitempty\"`\n}\n\ntype Report struct {\n\tRevenueCents int            `json:\"revenue_cents\"`\n\tOrders       int            `json:\"orders\"`\n\tByStore      map[string]int `json:\"by_store\"`\n\tBusiestHour  int            `json:\"busiest_hour\"`\n\tRejected     []string       `json:\"rejected\"`\n}\n\nvar idPattern = regexp.MustCompile(`^ORD-\\d{4}$`)\n\nfunc SumBy[T any, N int | float64](s []T, f func(T) N) N {\n\tvar t N\n\tfor _, v := range s {\n\t\tt += f(v)\n\t}\n\treturn t\n}\n\nfunc GroupBy[T any, K comparable](s []T, key func(T) K) map[K][]T {\n\tm := map[K][]T{}\n\tfor _, v := range s {\n\t\tk := key(v)\n\t\tm[k] = append(m[k], v)\n\t}\n\treturn m\n}\n\nfunc validate(o Order) error {\n\tif !idPattern.MatchString(o.ID) {\n\t\treturn fmt.Errorf(\"order %s: bad id\", o.ID)\n\t}\n\tfor i, l := range o.Lines {\n\t\tif l.Qty < 1 {\n\t\t\treturn fmt.Errorf(\"order %s: line %d: qty must be at least 1\", o.ID, i+1)\n\t\t}\n\t}\n\treturn nil\n}\n\nfunc total(o Order) int {\n\tsub := SumBy(o.Lines, func(l Line) int { return l.Qty * l.Cents })\n\tif o.Coupon == \"SAVE10\" {\n\t\tsub -= (sub*10 + 50) / 100\n\t}\n\treturn sub\n}\n\nconst summary = \"Revenue {{money .RevenueCents}} across {{.Orders}} orders; busiest hour {{printf \\\"%02d\\\" .BusiestHour}}:00 UTC.\\n\"\n\nfunc main() {\n\tvar orders []Order\n\tif err := json.Unmarshal([]byte(input), &orders); err != nil {\n\t\tfmt.Println(\"bad input:\", err)\n\t\treturn\n\t}\n\tvar valid []Order\n\tvar errs []error\n\trep := Report{ByStore: map[string]int{}}\n\tfor _, o := range orders {\n\t\tif err := validate(o); err != nil {\n\t\t\terrs = append(errs, err)\n\t\t\trep.Rejected = append(rep.Rejected, o.ID)\n\t\t\tcontinue\n\t\t}\n\t\tvalid = append(valid, o)\n\t}\n\trep.Orders = len(valid)\n\trep.RevenueCents = SumBy(valid, total)\n\tfor store, os := range GroupBy(valid, func(o Order) string { return o.Store }) {\n\t\trep.ByStore[store] = SumBy(os, total)\n\t}\n\tbyHour := GroupBy(valid, func(o Order) int { return o.PlacedAt.UTC().Hour() })\n\tbest := -1\n\tfor h, os := range byHour {\n\t\tif best == -1 || len(os) > len(byHour[best]) || (len(os) == len(byHour[best]) && h < best) {\n\t\t\tbest = h\n\t\t}\n\t}\n\trep.BusiestHour = best\n\tenc := json.NewEncoder(os.Stdout)\n\tenc.SetIndent(\"\", \"  \")\n\tif err := enc.Encode(rep); err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tif joined := errors.Join(errs...); joined != nil {\n\t\tfmt.Printf(\"%d rejected: %s\\n\", len(errs), strings.ReplaceAll(joined.Error(), \"\\n\", \"; \"))\n\t}\n\tt := template.Must(template.New(\"s\").Funcs(template.FuncMap{\n\t\t\"money\": func(c int) string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) },\n\t}).Parse(summary))\n\tif err := t.Execute(os.Stdout, rep); err != nil {\n\t\tfmt.Println(err)\n\t}\n}",
"deeper": "<p>The busiest-hour loop breaks ties by the earliest hour, so the answer doesn't depend on map iteration order. Hour 12 has two valid orders (ORD-1002 and ORD-1004; ORD-77 was rejected), more than any other hour.</p>\n<p><code>errors.Join</code> separates messages with newlines; the report replaces them with \"; \" for a one-line summary. Each validation error still unwraps individually if a caller wants to inspect them.</p>\n<p>Notice <code>for store, os := range ...</code> shadows the <code>os</code> package inside that loop; it compiles because the loop doesn't use the package, but it's confusing. Rename such variables (<code>group</code>) in real code; linters like <code>gocritic</code> flag this.</p>",
"terms": [
[
"RFC 3339",
"The standard timestamp format JSON APIs use (2026-11-28T12:15:00Z)."
],
[
"validation",
"Checking input against rules before using it."
],
[
"report",
"A structured summary computed from raw data."
]
],
"mistakes": [
"Letting one bad order abort the whole report.",
"Depending on map order for \"busiest\" ties.",
"Computing hours in local time when the spec says UTC."
],
"recap": [
"Unmarshal into typed structs with time.Time.",
"Validate with regexp; collect errors with Join.",
"Generic helpers for sums and groups.",
"JSON report plus template summary."
],
"mac": "<p>On your Mac, read the orders from a file passed on the command line (<code>os.Args[1]</code>), write the JSON report to <code>report.json</code> with <code>os.Create</code>, and print only the summary.</p>",
"qs": [
{
"q": "What is ORD-1002's total after SAVE10 on 2 × 899 cents?",
"w": "1798 − 180.",
"a": "1618"
},
{
"q": "Why is ORD-77 rejected?",
"w": "Regex validation.",
"o": [
"Its ID doesn't match ORD- followed by four digits",
"Its quantity is zero",
"West store orders are excluded"
],
"a": 0
},
{
"q": "Which hour is busiest?",
"w": "Two valid orders.",
"a": "12"
},
{
"q": "What type should placed_at decode into?",
"w": "RFC 3339 decodes directly.",
"o": [
"time.Time",
"string",
"int64"
],
"a": 0
},
{
"q": "What does errors.Join put between messages?",
"w": "The report reformats them.",
"o": [
"Newlines",
"Commas",
"Nothing"
],
"a": 0
},
{
"q": "What is east's revenue: 1148 + 1556 + nothing from ORD-1006?",
"w": "ORD-1006 is rejected.",
"a": "2704"
}
],
"exOut": "<nil> ORD-1001 12 Nov 28 12:15"
}
],
"predict": [
{
"c": "package main\n\nimport \"fmt\"\n\nfunc Last[T any](s []T) T { return s[len(s)-1] }\n\nfunc main() {\n\tfmt.Println(Last([]string{\"a\", \"b\"}), Last([]float64{1.5, 2.5}))\n}",
"o": [
"b 2.5",
"a 1.5"
],
"a": "b 2.5",
"why": "Inferred types."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\td := 90 * time.Minute\n\tfmt.Println(d, d.Hours())\n}",
"o": [
"1h30m0s 1.5",
"90m 1.5"
],
"a": "1h30m0s 1.5",
"why": "Durations print in h/m/s."
},
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tvar m map[string]any\n\tjson.Unmarshal([]byte(`{\"n\": 3}`), &m)\n\t_, isInt := m[\"n\"].(int)\n\tfmt.Println(isInt, m[\"n\"])\n}",
"o": [
"false 3",
"true 3"
],
"a": "false 3",
"why": "JSON numbers become float64."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nfunc main() {\n\tre := regexp.MustCompile(`a+`)\n\tfmt.Println(re.ReplaceAllString(\"baaad aa\", \"A\"))\n}",
"o": [
"bAd A",
"bAAAd AA"
],
"a": "bAd A",
"why": "Each run of a's becomes one A."
},
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype T struct {\n\tName string `json:\"name\"`\n\tSkip string `json:\"-\"`\n}\n\nfunc main() {\n\tb, _ := json.Marshal(T{\"x\", \"y\"})\n\tfmt.Println(string(b))\n}",
"o": [
"{\"name\":\"x\"}",
"{\"name\":\"x\",\"Skip\":\"y\"}"
],
"a": "{\"name\":\"x\"}",
"why": "json:\"-\" excludes a field."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tt := time.Date(2026, 1, 31, 0, 0, 0, 0, time.UTC)\n\tfmt.Println(t.AddDate(0, 1, 0).Format(\"Jan 2\"))\n}",
"o": [
"Mar 3",
"Feb 28"
],
"a": "Mar 3",
"why": "Feb 31 normalises to Mar 3."
},
{
"c": "package main\n\nimport \"fmt\"\n\ntype Stack[T any] struct{ s []T }\n\nfunc (st *Stack[T]) Push(v T) { st.s = append(st.s, v) }\n\nfunc main() {\n\tvar st Stack[int]\n\tst.Push(1)\n\tst.Push(2)\n\tfmt.Println(len(st.s), st.s[1])\n}",
"o": [
"2 2",
"2 1"
],
"a": "2 2",
"why": "A generic container."
},
{
"c": "package main\n\nimport (\n\t\"os\"\n\t\"text/template\"\n)\n\nfunc main() {\n\tt := template.Must(template.New(\"t\").Parse(\"{{if .}}yes{{else}}no{{end}}\\n\"))\n\tt.Execute(os.Stdout, 0)\n}",
"o": [
"no",
"yes"
],
"a": "no",
"why": "0 is falsy in templates."
},
{
"c": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\t_, err := os.Open(\"/definitely/not/here.txt\")\n\tfmt.Println(errors.Is(err, os.ErrNotExist))\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "Missing file."
},
{
"c": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n)\n\nfunc Max[T cmp.Ordered](a, b T) T {\n\tif a > b {\n\t\treturn a\n\t}\n\treturn b\n}\n\nfunc main() {\n\tfmt.Println(Max(\"apple\", \"banana\"), Max(2.5, 1.0))\n}",
"o": [
"banana 2.5",
"apple 2.5"
],
"a": "banana 2.5",
"why": "Strings compare lexically."
}
],
"bugs": [
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Item struct {\n\tsku string `json:\"sku\"`\n\tQty int    `json:\"qty\"`\n}\n\nfunc main() {\n\tb, _ := json.Marshal(Item{\"OATS\", 2})\n\tfmt.Println(string(b))\n}",
"o": "{\"sku\":\"OATS\",\"qty\":2}",
"tip": "sku is unexported, so json ignores it. Export the field (SKU) and keep the tag.",
"fix": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Item struct {\n\tSKU string `json:\"sku\"`\n\tQty int    `json:\"qty\"`\n}\n\nfunc main() {\n\tb, _ := json.Marshal(Item{\"OATS\", 2})\n\tfmt.Println(string(b))\n}"
},
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Order struct {\n\tID string `json:\"id\"`\n}\n\nfunc main() {\n\tvar o Order\n\tjson.Unmarshal([]byte(`{\"id\":\"ORD-1\"}`), o)\n\tfmt.Println(o.ID)\n}",
"o": "ORD-1",
"tip": "Unmarshal needs a pointer; passing o decodes into nothing (and returns an error that was ignored).",
"fix": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Order struct {\n\tID string `json:\"id\"`\n}\n\nfunc main() {\n\tvar o Order\n\tif err := json.Unmarshal([]byte(`{\"id\":\"ORD-1\"}`), &o); err != nil {\n\t\tfmt.Println(err)\n\t}\n\tfmt.Println(o.ID)\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tt := time.Date(2026, 11, 29, 14, 5, 0, 0, time.UTC)\n\tfmt.Println(t.Format(\"YYYY-MM-DD HH:mm\"))\n}",
"o": "2026-11-29 14:05",
"tip": "Go layouts use the reference time, not letter codes. Write \"2006-01-02 15:04\".",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tt := time.Date(2026, 11, 29, 14, 5, 0, 0, time.UTC)\n\tfmt.Println(t.Format(\"2006-01-02 15:04\"))\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nfunc main() {\n\tre := regexp.MustCompile(`[A-Z]{2}-\\d{3}`)\n\tfmt.Println(re.MatchString(\"XOK-042Y\"))\n}",
"o": "false",
"tip": "Without anchors the pattern matches a substring. Add ^ and $.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nfunc main() {\n\tre := regexp.MustCompile(`^[A-Z]{2}-\\d{3}$`)\n\tfmt.Println(re.MatchString(\"XOK-042Y\"))\n}"
},
{
"c": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, _ := os.MkdirTemp(\"\", \"b\")\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"r.txt\")\n\tf, _ := os.Create(p)\n\tw := bufio.NewWriter(f)\n\tfmt.Fprintln(w, \"total 2985\")\n\tf.Close()\n\tb, _ := os.ReadFile(p)\n\tfmt.Printf(\"%q\\n\", string(b))\n}",
"o": "\"total 2985\\n\"",
"tip": "The bufio.Writer was never flushed, so the file is empty. Flush before closing.",
"fix": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir, _ := os.MkdirTemp(\"\", \"b\")\n\tdefer os.RemoveAll(dir)\n\tp := filepath.Join(dir, \"r.txt\")\n\tf, _ := os.Create(p)\n\tw := bufio.NewWriter(f)\n\tfmt.Fprintln(w, \"total 2985\")\n\tw.Flush()\n\tf.Close()\n\tb, _ := os.ReadFile(p)\n\tfmt.Printf(\"%q\\n\", string(b))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc Contains[T comparable](s []T, x T) bool {\n\tfor _, v := range s {\n\t\tif v == x {\n\t\t\treturn true\n\t\t}\n\t\treturn false\n\t}\n\treturn false\n}\n\nfunc main() {\n\tfmt.Println(Contains([]string{\"oats\", \"tea\", \"rice\"}, \"tea\"))\n}",
"o": "true",
"tip": "The return false inside the loop exits after checking only the first element. Return false after the loop.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc Contains[T comparable](s []T, x T) bool {\n\tfor _, v := range s {\n\t\tif v == x {\n\t\t\treturn true\n\t\t}\n\t}\n\treturn false\n}\n\nfunc main() {\n\tfmt.Println(Contains([]string{\"oats\", \"tea\", \"rice\"}, \"tea\"))\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tin := time.Date(2026, 11, 28, 22, 0, 0, 0, time.UTC)\n\tout := time.Date(2026, 11, 28, 2, 0, 0, 0, time.UTC)\n\tfmt.Println(out.Sub(in))\n}",
"o": "4h0m0s",
"tip": "The clock-out is past midnight, so it's on the 29th. Use the right date.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tin := time.Date(2026, 11, 28, 22, 0, 0, 0, time.UTC)\n\tout := time.Date(2026, 11, 29, 2, 0, 0, 0, time.UTC)\n\tfmt.Println(out.Sub(in))\n}"
},
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Stop struct {\n\tMinutes int `json:\"minutes\"`\n}\n\nfunc main() {\n\tvar stops []Stop\n\tjson.Unmarshal([]byte(`[{\"mins\": 14}, {\"mins\": 21}]`), &stops)\n\ttotal := 0\n\tfor _, s := range stops {\n\t\ttotal += s.Minutes\n\t}\n\tfmt.Println(total)\n}",
"o": "35",
"tip": "The JSON key is \"mins\" but the tag says \"minutes\", so the field is silently left at 0. Match the tag to the data.",
"fix": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Stop struct {\n\tMinutes int `json:\"mins\"`\n}\n\nfunc main() {\n\tvar stops []Stop\n\tjson.Unmarshal([]byte(`[{\"mins\": 14}, {\"mins\": 21}]`), &stops)\n\ttotal := 0\n\tfor _, s := range stops {\n\t\ttotal += s.Minutes\n\t}\n\tfmt.Println(total)\n}"
}
]
});
