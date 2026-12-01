/* generated from course-src/go/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Collections and functions",
"blurb": "Go's workhorse data structures and how to organise code: arrays and slices (length, capacity, append and sharing), the slices package, maps and sorted iteration, functions with multiple results, variadic parameters, first-class functions and closures, and defer, ending with an inventory tracker.",
"lessons": [
{
"t": "Arrays and slices",
"m": 14,
"b": "<p>An <strong>array</strong> has a fixed length that is part of its type: <code>[3]int</code> and <code>[4]int</code> are different types, and arrays are copied when assigned. You'll rarely use them directly.</p>\n<p>A <strong>slice</strong> is a flexible view onto an array, and it's what Go code uses everywhere:</p>\n<pre><code>prices := []int{349, 899, 120}     // slice literal\nprices = append(prices, 450)       // grow: always reassign the result\nfirst2 := prices[0:2]              // [349 899], shares memory with prices\nlen(prices), cap(prices)           // length, and room before reallocating\norders := make([]string, 0, 100)   // empty, with capacity 100</code></pre>\n<ul><li>A slice is three words: a pointer to an underlying array, a length and a capacity.</li><li><code>append</code> writes into spare capacity if there is any; otherwise it allocates a bigger array (roughly doubling) and copies. That's why you must use its return value.</li><li>Sub-slices share the underlying array: writing through one is visible through the other.</li><li>The zero value of a slice is <code>nil</code>, which behaves like an empty slice for <code>len</code>, <code>range</code> and <code>append</code>.</li><li>Indexing out of range panics (a run-time crash with a clear message), never silently reads other memory.</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tweek := [7]int{3, 5, 2, 8, 6, 9, 4}\n\tcopyOfWeek := week\n\tcopyOfWeek[0] = 100\n\tfmt.Println(week[0], copyOfWeek[0], len(week))\n\n\tvar s []int\n\tfmt.Println(s == nil, len(s))\n\tfor i := range 5 {\n\t\ts = append(s, i*10)\n\t\tfmt.Print(len(s), \"/\", cap(s), \" \")\n\t}\n\tfmt.Println()\n\n\tmid := s[1:3]\n\tmid[0] = -1\n\tfmt.Println(s, mid, len(mid), cap(mid))\n\n\tbuf := make([]string, 0, 3)\n\tbuf = append(buf, \"oats\", \"rice\")\n\tfmt.Println(buf, len(buf), cap(buf))\n\tfmt.Println(week[2:5], s[:2], s[3:])\n}",
"task": "<p>Track a day's hourly order counts. Start with a <code>nil</code> slice <code>var hourly []int</code> and <code>append</code> the counts 4, 7, 12, 9, 15, 6 in a loop over a literal. Print <code>6 orders slots</code>; then take the \"lunch rush\" sub-slice of hours 3–5 (indexes 2 to 4 inclusive) and print it (<code>[12 9 15]</code>); then add 1 to every element of the lunch slice and print the full slice to show the shared memory (<code>[4 7 13 10 16 6]</code>). Finally make an independent copy with <code>make</code> and <code>copy</code>, change its first element to 0, and print both first elements (<code>4 0</code>).</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/var\\s+hourly\\s+\\[\\]int/.test(code), \"Start with var hourly []int.\");\nassert(/append\\(/.test(code) && /copy\\(/.test(code) && /make\\(/.test(code), \"Use append, make and copy.\");\nassert(out.trim() === \"6 orders slots\\n[12 9 15]\\n[4 7 13 10 16 6]\\n4 0\", \"Check the four lines.\");",
"h": "backup := make([]int, len(hourly)); copy(backup, hourly)",
"s": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar hourly []int\n\tfor _, n := range []int{4, 7, 12, 9, 15, 6} {\n\t\thourly = append(hourly, n)\n\t}\n\tfmt.Println(len(hourly), \"orders slots\")\n\tlunch := hourly[2:5]\n\tfmt.Println(lunch)\n\tfor i := range lunch {\n\t\tlunch[i]++\n\t}\n\tfmt.Println(hourly)\n\tbackup := make([]int, len(hourly))\n\tcopy(backup, hourly)\n\tbackup[0] = 0\n\tfmt.Println(hourly[0], backup[0])\n}",
"deeper": "<p>Sharing is both a feature (sub-slicing is free, no copying) and a trap. The nastiest case: <code>a := s[:2]; a = append(a, 99)</code> writes 99 into <code>s[2]</code> if <code>s</code> had capacity there. The full slice expression <code>s[:2:2]</code> limits capacity so the append must allocate.</p>\n<p>When you know roughly how many elements are coming, <code>make([]T, 0, n)</code> avoids repeated reallocation: the same idea as C++'s <code>reserve</code>.</p>",
"terms": [
[
"array",
"A fixed-length sequence whose length is part of its type."
],
[
"slice",
"A view (pointer, length, capacity) onto an underlying array."
],
[
"capacity",
"How many elements fit before append must reallocate."
],
[
"append",
"Adds elements, returning the possibly-new slice."
],
[
"copy",
"Copies elements between slices, returning the count copied."
]
],
"mistakes": [
"Calling append without assigning the result.",
"Forgetting sub-slices share memory.",
"copy into a zero-length destination (copies nothing)."
],
"recap": [
"Arrays fixed and copied; slices flexible and shared.",
"s = append(s, x).",
"s[a:b] shares; make + copy to duplicate.",
"nil slice is a valid empty slice."
],
"qs": [
{
"q": "What's printed?",
"w": "Shared underlying array.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := []int{1, 2, 3, 4}\n\tt := s[1:3]\n\tt[0] = 9\n\tfmt.Println(s)\n}",
"a": "[1 9 3 4]"
},
{
"q": "Why must you write s = append(s, x)?",
"w": "The old slice may be stale.",
"o": [
"append may allocate a new array and return a slice pointing to it",
"append returns a copy for safety",
"It's only a style rule"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Arrays copy.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ta := [3]int{1, 2, 3}\n\tb := a\n\tb[0] = 7\n\tfmt.Println(a[0], b[0])\n}",
"a": "1 7"
},
{
"q": "What's printed?",
"w": "Two zeroed elements, room for five.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := make([]int, 2, 5)\n\tfmt.Println(len(s), cap(s), s)\n}",
"a": "2 5 [0 0]"
},
{
"q": "What happens when you index a slice past its length?",
"w": "Safe failure.",
"o": [
"The program panics with an index-out-of-range error",
"It reads whatever memory is there",
"It returns the zero value"
],
"a": 0
},
{
"q": "Which built-in duplicates elements into another slice?",
"w": "Returns the number copied.",
"a": "copy"
}
],
"exOut": "3 100 7\ntrue 0\n1/1 2/2 3/4 4/4 5/8 \n[0 -1 20 30 40] [-1 20] 2 7\n[oats rice] 2 3\n[2 8 6] [0 -1] [30 40]"
},
{
"t": "The slices and sort packages",
"m": 12,
"b": "<p>The standard <code>slices</code> package (Go 1.21+) provides generic helpers that work on any slice:</p>\n<pre><code>slices.Sort(prices)                        // ascending, in place\nslices.SortFunc(orders, func(a, b Order) int { return cmp.Compare(b.Cents, a.Cents) })\nslices.SortStableFunc(...)                 // keeps the order of ties\ni, found := slices.BinarySearch(prices, 899)\nslices.Contains(names, \"Ana\"); slices.Index(names, \"Ben\")\nslices.Max(prices); slices.Min(prices); slices.Reverse(s)\nslices.Equal(a, b); slices.Compact(sorted)  // remove adjacent duplicates\nslices.Insert(s, i, v...); slices.Delete(s, i, j)</code></pre>\n<ul><li>Comparison functions return negative, zero or positive; <code>cmp.Compare(a, b)</code> does that for any ordered type, and <code>cmp.Or</code> chains tie-breakers.</li><li>Before Go 1.21, code used <code>sort.Ints</code>, <code>sort.Strings</code> and <code>sort.Slice(s, func(i, j int) bool {...})</code>; you'll see them in older code.</li><li>Sorting doesn't guarantee the order of equal elements unless you use a stable sort.</li></ul>",
"ex": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype Order struct {\n\tID     int\n\tDriver string\n\tCents  int\n}\n\nfunc main() {\n\tprices := []int{899, 120, 450, 349}\n\tslices.Sort(prices)\n\ti, found := slices.BinarySearch(prices, 450)\n\tfmt.Println(prices, i, found, slices.Max(prices))\n\n\torders := []Order{{1, \"Cy\", 990}, {2, \"Ana\", 2450}, {3, \"Ben\", 990}, {4, \"Ana\", 1800}}\n\tslices.SortFunc(orders, func(a, b Order) int {\n\t\treturn cmp.Or(cmp.Compare(b.Cents, a.Cents), cmp.Compare(a.Driver, b.Driver))\n\t})\n\tfor _, o := range orders {\n\t\tfmt.Print(o.ID, \":\", o.Driver, \" \")\n\t}\n\tfmt.Println()\n\n\ttags := []string{\"a\", \"a\", \"b\", \"c\", \"c\", \"c\"}\n\tfmt.Println(slices.Compact(tags), slices.Contains(tags, \"b\"), slices.Index(tags, \"c\"))\n}",
"task": "<p>Rank drivers for a leaderboard. Given parallel data in a slice of <code>Driver{Name string; Deliveries int; Rating float64}</code>, sort with <code>slices.SortFunc</code> by deliveries descending, then rating descending, then name ascending (use <code>cmp.Or</code> and <code>cmp.Compare</code>). Print each as <code>1. Dee 42 4.9</code>. Then print whether <code>\"Eli\"</code> is on the board using <code>slices.ContainsFunc</code> (<code>Eli listed: false</code>), and the median deliveries (sort a separate int slice with <code>slices.Sort</code>; the middle of 5 values): <code>median 38</code>.</p>",
"st": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype Driver struct {\n\tName       string\n\tDeliveries int\n\tRating     float64\n}\n\nfunc main() {\n\tboard := []Driver{{\"Ben\", 38, 4.7}, {\"Dee\", 42, 4.9}, {\"Ana\", 38, 4.8}, {\"Cy\", 29, 5.0}, {\"Al\", 42, 4.9}}\n\n}",
"ck": "assert(/slices\\.SortFunc/.test(code) && /cmp\\.Or/.test(code), \"Sort with slices.SortFunc and cmp.Or.\");\nassert(/slices\\.ContainsFunc/.test(code), \"Use slices.ContainsFunc.\");\nassert(out.trim() === \"1. Al 42 4.9\\n2. Dee 42 4.9\\n3. Ana 38 4.8\\n4. Ben 38 4.7\\n5. Cy 29 5\\nEli listed: false\\nmedian 38\", \"Check the leaderboard and the two lines after it.\");",
"h": "return cmp.Or(cmp.Compare(b.Deliveries, a.Deliveries), cmp.Compare(b.Rating, a.Rating), cmp.Compare(a.Name, b.Name))",
"s": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype Driver struct {\n\tName       string\n\tDeliveries int\n\tRating     float64\n}\n\nfunc main() {\n\tboard := []Driver{{\"Ben\", 38, 4.7}, {\"Dee\", 42, 4.9}, {\"Ana\", 38, 4.8}, {\"Cy\", 29, 5.0}, {\"Al\", 42, 4.9}}\n\tslices.SortFunc(board, func(a, b Driver) int {\n\t\treturn cmp.Or(cmp.Compare(b.Deliveries, a.Deliveries), cmp.Compare(b.Rating, a.Rating), cmp.Compare(a.Name, b.Name))\n\t})\n\tfor i, d := range board {\n\t\tfmt.Printf(\"%d. %s %d %v\\n\", i+1, d.Name, d.Deliveries, d.Rating)\n\t}\n\tlisted := slices.ContainsFunc(board, func(d Driver) bool { return d.Name == \"Eli\" })\n\tfmt.Println(\"Eli listed:\", listed)\n\tcounts := make([]int, 0, len(board))\n\tfor _, d := range board {\n\t\tcounts = append(counts, d.Deliveries)\n\t}\n\tslices.Sort(counts)\n\tfmt.Println(\"median\", counts[len(counts)/2])\n}",
"deeper": "<p><code>cmp.Or</code> returns its first non-zero argument, so each tie-breaker only matters when the earlier comparisons are equal. Al and Dee tie on deliveries and rating, so the name decides.</p>\n<p><code>%v</code> prints 5.0 as <code>5</code>: the default float format uses the fewest digits that represent the value exactly. Use <code>%.1f</code> when you need fixed decimals.</p>\n<p>Go's sort is pdqsort (pattern-defeating quicksort), O(n log n) and not stable; <code>SortStableFunc</code> is a merge-based stable sort.</p>",
"terms": [
[
"comparison function",
"Returns negative, zero or positive to order two values."
],
[
"cmp.Compare",
"Generic three-way comparison for ordered types."
],
[
"cmp.Or",
"Returns the first non-zero value, used to chain tie-breakers."
],
[
"stable sort",
"A sort that preserves the order of equal elements."
],
[
"binary search",
"Finding a value in a sorted slice in O(log n)."
]
],
"mistakes": [
"Binary-searching an unsorted slice.",
"Comparison functions returning bool (that's the old sort.Slice form).",
"Expecting a stable order of ties from SortFunc."
],
"recap": [
"slices.Sort, SortFunc, SortStableFunc.",
"cmp.Compare and cmp.Or for multi-key sorts.",
"Contains, Index, Max, Min, Compact, BinarySearch.",
"sort package in older code."
],
"qs": [
{
"q": "What's printed?",
"w": "Sorted in place.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ts := []int{5, 2, 8, 2}\n\tslices.Sort(s)\n\tfmt.Println(s, slices.Index(s, 8))\n}",
"a": "[2 2 5 8] 3"
},
{
"q": "What should a SortFunc comparison return when a should come before b?",
"w": "Three-way comparison.",
"o": [
"A negative number",
"true",
"A positive number"
],
"a": 0
},
{
"q": "What's printed?",
"w": "First non-zero; \"b\" > \"a\".",
"p": 1,
"c": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfmt.Println(cmp.Or(0, 0, -1, 5), cmp.Compare(\"b\", \"a\"))\n}",
"a": "-1 1"
},
{
"q": "Which function keeps equal elements in their original order?",
"w": "Stable sorting.",
"a": [
"slices.SortStableFunc",
"SortStableFunc"
]
},
{
"q": "What does slices.Compact do?",
"w": "Sort first to remove all duplicates.",
"o": [
"Removes adjacent duplicates",
"Sorts and removes all duplicates",
"Shrinks the capacity only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Where 4 would be inserted.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ts := []int{1, 3, 5, 7}\n\ti, ok := slices.BinarySearch(s, 4)\n\tfmt.Println(i, ok)\n}",
"a": "2 false"
}
],
"exOut": "[120 349 450 899] 2 true 899\n2:Ana 4:Ana 3:Ben 1:Cy \n[a b c] true 2"
},
{
"t": "Maps",
"m": 14,
"b": "<p>A <strong>map</strong> is Go's hash table: <code>map[KeyType]ValueType</code>.</p>\n<pre><code>stock := map[string]int{\"oats\": 12, \"rice\": 3}\nstock[\"tea\"] = 8                  // insert or overwrite\nn := stock[\"coffee\"]              // missing key gives the zero value: 0\nn, ok := stock[\"coffee\"]          // \"comma ok\" tells you if it was there\ndelete(stock, \"rice\")\nlen(stock)\ncounts := make(map[string]int)    // empty, ready to use</code></pre>\n<ul><li>Iteration order is <strong>deliberately random</strong>. To print in order, collect the keys and sort them (<code>slices.Sorted(maps.Keys(m))</code> in Go 1.23+).</li><li>A <code>nil</code> map can be read but writing to it panics; create maps with a literal or <code>make</code>.</li><li>Keys must be comparable (strings, numbers, structs of comparable fields; not slices).</li><li>The zero-value behaviour makes counting easy: <code>counts[word]++</code> needs no initialisation.</li><li>Maps are references: passing one to a function lets it modify the caller's map.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"maps\"\n\t\"slices\"\n\t\"strings\"\n)\n\nfunc main() {\n\tstock := map[string]int{\"oats\": 12, \"rice\": 3}\n\tstock[\"tea\"] = 8\n\tfmt.Println(stock[\"coffee\"])\n\tif n, ok := stock[\"coffee\"]; !ok {\n\t\tfmt.Println(\"coffee not stocked\", n)\n\t}\n\tdelete(stock, \"rice\")\n\tfor _, k := range slices.Sorted(maps.Keys(stock)) {\n\t\tfmt.Println(k, stock[k])\n\t}\n\tcounts := make(map[string]int)\n\tfor _, w := range strings.Fields(\"oat milk oat bar milk oat\") {\n\t\tcounts[w]++\n\t}\n\tkeys := make([]string, 0, len(counts))\n\tfor k := range counts {\n\t\tkeys = append(keys, k)\n\t}\n\tslices.Sort(keys)\n\tfmt.Println(keys, counts[\"oat\"], len(counts))\n\tbyZone := map[int][]string{}\n\tbyZone[2] = append(byZone[2], \"ord-1\")\n\tbyZone[2] = append(byZone[2], \"ord-7\")\n\tfmt.Println(byZone)\n}",
"task": "<p>Summarise a day's sales log: a slice of lines like <code>\"oats 2\"</code> (item and quantity). Using a <code>map[string]int</code> of units per item, add up the quantities (parse with <code>strconv.Atoi</code>), then print the items in alphabetical order as <code>item: units</code>, then print the best-selling item and how many distinct items sold. Use the comma-ok form to print <code>coffee sold: false</code>. Expected:</p>\n<pre><code>milk: 5\noats: 7\nrice: 1\ntea: 3\nbest: oats\ndistinct: 4\ncoffee sold: false</code></pre>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc main() {\n\tlog := []string{\"oats 2\", \"milk 1\", \"tea 3\", \"oats 4\", \"milk 4\", \"rice 1\", \"oats 1\"}\n\n}",
"ck": "assert(/map\\[string\\]int/.test(code), \"Use a map[string]int.\");\nassert(/slices\\.Sort|slices\\.Sorted|sort\\.Strings/.test(code), \"Sort the keys before printing.\");\nassert(/,\\s*ok\\s*:?=/.test(code), \"Use the comma-ok form.\");\nassert(out.trim() === \"milk: 5\\noats: 7\\nrice: 1\\ntea: 3\\nbest: oats\\ndistinct: 4\\ncoffee sold: false\", \"Check the summary.\");",
"h": "item, qtyText, _ := strings.Cut(line, \" \"); q, _ := strconv.Atoi(qtyText); units[item] += q",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc main() {\n\tlog := []string{\"oats 2\", \"milk 1\", \"tea 3\", \"oats 4\", \"milk 4\", \"rice 1\", \"oats 1\"}\n\tunits := map[string]int{}\n\tfor _, line := range log {\n\t\titem, qtyText, _ := strings.Cut(line, \" \")\n\t\tq, err := strconv.Atoi(qtyText)\n\t\tif err != nil {\n\t\t\tcontinue\n\t\t}\n\t\tunits[item] += q\n\t}\n\titems := make([]string, 0, len(units))\n\tfor k := range units {\n\t\titems = append(items, k)\n\t}\n\tslices.Sort(items)\n\tbest := \"\"\n\tfor _, k := range items {\n\t\tfmt.Printf(\"%s: %d\\n\", k, units[k])\n\t\tif best == \"\" || units[k] > units[best] {\n\t\t\tbest = k\n\t\t}\n\t}\n\tfmt.Println(\"best:\", best)\n\tfmt.Println(\"distinct:\", len(units))\n\t_, ok := units[\"coffee\"]\n\tfmt.Println(\"coffee sold:\", ok)\n}",
"deeper": "<p>Finding the best seller while walking the <em>sorted</em> keys makes ties deterministic (the alphabetically first wins). Walking the map directly would pick a random winner among ties, and the output would change between runs.</p>\n<p>Go randomises map iteration on purpose so that programs can't accidentally depend on an order that would change between Go versions. It surfaces the bug in testing instead of in production.</p>",
"terms": [
[
"map",
"A hash table from keys to values."
],
[
"comma ok",
"v, ok := m[k], reporting whether the key exists."
],
[
"nil map",
"A map's zero value; readable but writing panics."
],
[
"comparable",
"A type that supports ==, required for map keys."
]
],
"mistakes": [
"Writing to a nil map.",
"Depending on map iteration order.",
"Using m[k] == 0 to test presence when 0 is a valid value."
],
"recap": [
"m[k] reads, m[k] = v writes, delete(m, k).",
"v, ok := m[k].",
"Sort keys for deterministic output.",
"counts[k]++ works from zero."
],
"qs": [
{
"q": "What's printed?",
"w": "Missing keys read as zero.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tm := map[string]int{\"a\": 1}\n\tm[\"b\"] += 5\n\tfmt.Println(m[\"b\"], m[\"z\"], len(m))\n}",
"a": "5 0 2"
},
{
"q": "What happens when you write to a nil map?",
"w": "Use make or a literal.",
"o": [
"A panic",
"The map is created automatically",
"Nothing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Present with value false versus absent.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tm := map[string]bool{\"x\": false}\n\tv, ok := m[\"x\"]\n\t_, ok2 := m[\"y\"]\n\tfmt.Println(v, ok, ok2)\n}",
"a": "false true false"
},
{
"q": "Is ranging over a map in a fixed order?",
"w": "Sort keys yourself.",
"o": [
"No, the order is deliberately randomised",
"Yes, insertion order",
"Yes, sorted order"
],
"a": 0
},
{
"q": "Can a slice be used as a map key?",
"w": "Use a string or array instead.",
"o": [
"No, slices aren't comparable",
"Yes"
],
"a": 0
},
{
"q": "Which built-in removes a key from a map?",
"w": "delete(m, k).",
"a": "delete"
}
],
"exOut": "0\ncoffee not stocked 0\noats 12\ntea 8\n[bar milk oat] 3 3\nmap[2:[ord-1 ord-7]]"
},
{
"t": "Functions and multiple results",
"m": 14,
"b": "<p>Functions declare parameter types after names, and can return several values, which is how Go reports errors:</p>\n<pre><code>func split(cents int) (dollars, rest int) {     // named results\n\treturn cents / 100, cents % 100\n}\n\nfunc average(values ...int) (float64, error) {  // variadic\n\tif len(values) == 0 {\n\t\treturn 0, errors.New(\"no values\")\n\t}\n\t...\n}\n\nd, c := split(1299)\navg, err := average(3, 5, 9)\navg, err = average(scores...)                   // spread a slice</code></pre>\n<ul><li>Consecutive parameters of the same type share it: <code>func area(w, h int) int</code>.</li><li>Arguments are passed <strong>by value</strong> (copied). Slices and maps are small headers pointing at shared data, so the function can change their elements.</li><li>Named results start at their zero values; a bare <code>return</code> returns them (best kept for short functions).</li><li>Ignore a result you don't need with <code>_</code>; the compiler won't let you ignore it silently by forgetting a variable.</li><li>There's no overloading and no default parameters: use different names, variadics or option structs.</li></ul>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc split(cents int) (dollars, rest int) {\n\tdollars = cents / 100\n\trest = cents % 100\n\treturn\n}\n\nfunc average(values ...int) (float64, error) {\n\tif len(values) == 0 {\n\t\treturn 0, errors.New(\"no values\")\n\t}\n\ttotal := 0\n\tfor _, v := range values {\n\t\ttotal += v\n\t}\n\treturn float64(total) / float64(len(values)), nil\n}\n\nfunc addTip(tips []int, amount int) {\n\ttips[0] += amount\n}\n\nfunc main() {\n\td, c := split(1299)\n\tfmt.Println(d, c)\n\tavg, err := average(3, 5, 9, 4)\n\tfmt.Println(avg, err)\n\tscores := []int{10, 20}\n\tavg, _ = average(scores...)\n\tfmt.Println(avg)\n\tif _, err := average(); err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t}\n\ttips := []int{100}\n\taddTip(tips, 50)\n\tfmt.Println(tips)\n}",
"task": "<p>Write <code>func minMax(values ...int) (min, max int, ok bool)</code> returning <code>ok == false</code> for no values, and <code>func applyDiscount(cents int, percent int) (int, error)</code> returning an error (<code>errors.New(\"percent must be 0-100\")</code>) for a percent outside 0–100, otherwise the discounted price rounded half up (<code>(cents*(100-percent) + 50) / 100</code>). Print <code>120 899 true</code> for minMax(349, 120, 899, 450), <code>0 0 false</code> for minMax(), then <code>2699</code> for applyDiscount(2999, 10) and <code>error: percent must be 0-100</code> for applyDiscount(2999, 150). Also call minMax with a spread slice <code>[]int{7, 3}</code> and print <code>3 7 true</code>.</p>",
"st": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/func\\s+minMax\\s*\\(\\s*values\\s+\\.\\.\\.int\\s*\\)\\s*\\(\\s*min\\s*,\\s*max\\s+int\\s*,\\s*ok\\s+bool\\s*\\)/.test(code), \"Write func minMax(values ...int) (min, max int, ok bool).\");\nassert(/func\\s+applyDiscount\\s*\\([^)]*\\)\\s*\\(\\s*int\\s*,\\s*error\\s*\\)/.test(code), \"applyDiscount returns (int, error).\");\nassert(/\\.\\.\\.\\)/.test(code), \"Call minMax with a spread slice (s...).\");\nassert(out.trim() === \"120 899 true\\n0 0 false\\n2699\\nerror: percent must be 0-100\\n3 7 true\", \"Check the five lines.\");",
"h": "if len(values) == 0 { return 0, 0, false }; min, max = values[0], values[0]",
"s": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc minMax(values ...int) (min, max int, ok bool) {\n\tif len(values) == 0 {\n\t\treturn 0, 0, false\n\t}\n\tmin, max = values[0], values[0]\n\tfor _, v := range values[1:] {\n\t\tif v < min {\n\t\t\tmin = v\n\t\t}\n\t\tif v > max {\n\t\t\tmax = v\n\t\t}\n\t}\n\treturn min, max, true\n}\n\nfunc applyDiscount(cents int, percent int) (int, error) {\n\tif percent < 0 || percent > 100 {\n\t\treturn 0, errors.New(\"percent must be 0-100\")\n\t}\n\treturn (cents*(100-percent) + 50) / 100, nil\n}\n\nfunc main() {\n\tfmt.Println(minMax(349, 120, 899, 450))\n\tfmt.Println(minMax())\n\tif p, err := applyDiscount(2999, 10); err == nil {\n\t\tfmt.Println(p)\n\t}\n\tif _, err := applyDiscount(2999, 150); err != nil {\n\t\tfmt.Println(\"error:\", err)\n\t}\n\tpair := []int{7, 3}\n\tfmt.Println(minMax(pair...))\n}",
"deeper": "<p><code>fmt.Println(minMax(...))</code> works because a call returning several values can be passed directly as the full argument list of another call.</p>\n<p>2999 × 90 = 269910; adding 50 and dividing by 100 gives 2699 (269960 / 100, truncated). The <code>+50</code> is the integer way to round half up when dividing by 100.</p>\n<p>Shadowing <code>min</code> and <code>max</code> as result names is legal (they're built-in functions since Go 1.21, not keywords), but it hides the built-ins inside the function. Many teams avoid it; here it documents the results nicely.</p>",
"terms": [
[
"multiple results",
"A function returning several values, like (int, error)."
],
[
"named results",
"Result variables declared in the signature."
],
[
"variadic",
"A final parameter ...T accepting any number of arguments."
],
[
"pass by value",
"Arguments are copied into the function's parameters."
]
],
"mistakes": [
"Ignoring the error result.",
"Overusing bare returns in long functions.",
"Expecting a function to resize the caller's slice via append."
],
"recap": [
"func f(a, b int) (int, error).",
"Variadic ...T and spreading s....",
"Arguments are copied; slices and maps share data.",
"No overloading or defaults."
],
"qs": [
{
"q": "What's printed?",
"w": "Multiple results.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc swap(a, b string) (string, string) { return b, a }\n\nfunc main() {\n\tx, y := swap(\"go\", \"lang\")\n\tfmt.Println(x, y)\n}",
"a": "lang go"
},
{
"q": "How do you pass a slice s to a variadic parameter?",
"w": "Spread syntax.",
"a": "s..."
},
{
"q": "What's printed?",
"w": "Zero arguments is fine.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc sum(nums ...int) int {\n\tt := 0\n\tfor _, n := range nums {\n\t\tt += n\n\t}\n\treturn t\n}\n\nfunc main() {\n\tfmt.Println(sum(), sum(1, 2, 3))\n}",
"a": "0 6"
},
{
"q": "What's printed?",
"w": "The caller's slice header is unchanged.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc grow(s []int) { s = append(s, 4) }\n\nfunc main() {\n\ts := []int{1, 2, 3}\n\tgrow(s)\n\tfmt.Println(len(s))\n}",
"a": "3"
},
{
"q": "Does Go support function overloading?",
"w": "Use different names.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What do named result variables start as?",
"w": "Zero values everywhere.",
"o": [
"Their zero values",
"Undefined values",
"nil always"
],
"a": 0
}
],
"exOut": "12 99\n5.25 <nil>\n15\nerror: no values\n[150]"
},
{
"t": "First-class functions and closures",
"m": 14,
"b": "<p>Functions are values: you can store them in variables, pass them as arguments and return them.</p>\n<pre><code>type PriceRule func(cents int) int\n\nfunc apply(cents int, rules ...PriceRule) int {\n\tfor _, r := range rules { cents = r(cents) }\n\treturn cents\n}\n\npercentOff := func(p int) PriceRule {          // returns a function\n\treturn func(c int) int { return c - c*p/100 }\n}\napply(5000, percentOff(10), flatOff(500))</code></pre>\n<ul><li>A <strong>closure</strong> is a function literal that captures variables from its surrounding scope by reference, so it can keep state between calls.</li><li>Function types can be named (<code>type PriceRule func(int) int</code>) for readability.</li><li>The zero value of a function variable is <code>nil</code>; calling it panics.</li><li>Standard library examples: <code>slices.SortFunc</code>, <code>strings.Map</code>, <code>http.HandleFunc</code>.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype PriceRule func(cents int) int\n\nfunc percentOff(p int) PriceRule { return func(c int) int { return c - c*p/100 } }\nfunc flatOff(amount int) PriceRule {\n\treturn func(c int) int {\n\t\tif c < amount {\n\t\t\treturn 0\n\t\t}\n\t\treturn c - amount\n\t}\n}\n\nfunc apply(cents int, rules ...PriceRule) int {\n\tfor _, r := range rules {\n\t\tcents = r(cents)\n\t}\n\treturn cents\n}\n\nfunc counter() func() int {\n\tn := 0\n\treturn func() int {\n\t\tn++\n\t\treturn n\n\t}\n}\n\nfunc main() {\n\tfmt.Println(apply(5000, percentOff(10), flatOff(500)))\n\tnext := counter()\n\tnext()\n\tnext()\n\tfmt.Println(next())\n\tother := counter()\n\tfmt.Println(other())\n\tshout := strings.Map(func(r rune) rune {\n\t\tif r == ' ' {\n\t\t\treturn '_'\n\t\t}\n\t\treturn r\n\t}, \"oat milk bar\")\n\tfmt.Println(shout)\n}",
"task": "<p>Build a filter pipeline for orders. Write <code>type Filter func(Order) bool</code>, constructors <code>minCents(c int) Filter</code> and <code>inZone(z int) Filter</code>, and <code>func keep(orders []Order, filters ...Filter) []Order</code> that keeps orders passing <em>all</em> filters. Also write <code>func idGenerator(prefix string) func() string</code> returning <code>R-1</code>, <code>R-2</code>… using a closure. With the starter's orders, print the IDs of orders ≥ 2000 cents in zone 2 (<code>[2 5]</code>), the count of orders ≥ 1000 (<code>4</code>), and three generated receipt numbers <code>R-1 R-2 R-3</code>.</p>",
"st": "package main\n\nimport \"fmt\"\n\ntype Order struct {\n\tID    int\n\tZone  int\n\tCents int\n}\n\nfunc main() {\n\torders := []Order{{1, 1, 2500}, {2, 2, 3100}, {3, 2, 900}, {4, 3, 1200}, {5, 2, 2000}, {6, 1, 450}}\n\n}",
"ck": "assert(/type\\s+Filter\\s+func\\s*\\(\\s*Order\\s*\\)\\s*bool/.test(code), \"Declare type Filter func(Order) bool.\");\nassert(/func\\s+keep\\s*\\(\\s*orders\\s+\\[\\]Order\\s*,\\s*filters\\s+\\.\\.\\.Filter\\s*\\)/.test(code), \"Write keep(orders []Order, filters ...Filter).\");\nassert(/func\\s+idGenerator\\s*\\(\\s*prefix\\s+string\\s*\\)\\s*func\\s*\\(\\s*\\)\\s*string/.test(code), \"Write idGenerator returning func() string.\");\nassert(out.trim() === \"[2 5]\\n4\\nR-1 R-2 R-3\", \"Check the three lines.\");",
"h": "func minCents(c int) Filter { return func(o Order) bool { return o.Cents >= c } }",
"s": "package main\n\nimport \"fmt\"\n\ntype Order struct {\n\tID    int\n\tZone  int\n\tCents int\n}\n\ntype Filter func(Order) bool\n\nfunc minCents(c int) Filter { return func(o Order) bool { return o.Cents >= c } }\nfunc inZone(z int) Filter   { return func(o Order) bool { return o.Zone == z } }\n\nfunc keep(orders []Order, filters ...Filter) []Order {\n\tvar out []Order\nnext:\n\tfor _, o := range orders {\n\t\tfor _, f := range filters {\n\t\t\tif !f(o) {\n\t\t\t\tcontinue next\n\t\t\t}\n\t\t}\n\t\tout = append(out, o)\n\t}\n\treturn out\n}\n\nfunc idGenerator(prefix string) func() string {\n\tn := 0\n\treturn func() string {\n\t\tn++\n\t\treturn fmt.Sprintf(\"%s-%d\", prefix, n)\n\t}\n}\n\nfunc main() {\n\torders := []Order{{1, 1, 2500}, {2, 2, 3100}, {3, 2, 900}, {4, 3, 1200}, {5, 2, 2000}, {6, 1, 450}}\n\tvar ids []int\n\tfor _, o := range keep(orders, minCents(2000), inZone(2)) {\n\t\tids = append(ids, o.ID)\n\t}\n\tfmt.Println(ids)\n\tfmt.Println(len(keep(orders, minCents(1000))))\n\tnext := idGenerator(\"R\")\n\tfmt.Println(next(), next(), next())\n}",
"deeper": "<p>Function-valued options are a common Go idiom: \"functional options\" let constructors accept any number of configuration functions, e.g. <code>NewServer(addr, WithTimeout(5*time.Second), WithTLS(cfg))</code>.</p>\n<p>Each call to <code>idGenerator</code> creates a fresh <code>n</code>, so two generators count independently. The captured variable lives on the heap as long as the closure does; Go's escape analysis decides this automatically.</p>",
"terms": [
[
"first-class function",
"A function that can be stored, passed and returned like any value."
],
[
"closure",
"A function literal that captures variables from its enclosing scope."
],
[
"function type",
"A type describing a function's parameters and results."
],
[
"functional options",
"Configuring a constructor with option functions."
]
],
"mistakes": [
"Calling a nil function variable.",
"Expecting captured variables to be copied at creation.",
"Overusing closures where a simple loop is clearer."
],
"recap": [
"Functions are values with types.",
"Return functions to build behaviour.",
"Closures capture variables by reference.",
"Named function types aid readability."
],
"qs": [
{
"q": "What's printed?",
"w": "Captured by reference.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tx := 1\n\tf := func() int { return x * 10 }\n\tx = 5\n\tfmt.Println(f())\n}",
"a": "50"
},
{
"q": "What does calling a nil function variable do?",
"w": "Check for nil first.",
"o": [
"Panics",
"Returns zero values",
"Does nothing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "1 + 5 + 5.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc adder(n int) func(int) int { return func(x int) int { return x + n } }\n\nfunc main() {\n\tadd5 := adder(5)\n\tfmt.Println(add5(add5(1)))\n}",
"a": "11"
},
{
"q": "What's printed?",
"w": "Go 1.22+: a new i per iteration.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfs := []func() int{}\n\tfor i := range 3 {\n\t\tfs = append(fs, func() int { return i })\n\t}\n\tfmt.Println(fs[0](), fs[2]())\n}",
"a": "0 2"
},
{
"q": "What's a closure?",
"w": "State lives with the function.",
"o": [
"A function literal that captures variables from its surrounding scope",
"A function with no parameters",
"A function that ends the program"
],
"a": 0
},
{
"q": "What's the name of the idiom configuring constructors with functions like WithTimeout(...)?",
"w": "Common in Go libraries.",
"a": "functional options"
}
],
"exOut": "4000\n3\n1\noat_milk_bar"
},
{
"t": "defer",
"m": 12,
"b": "<p><code>defer</code> schedules a function call to run when the surrounding function returns, however it returns (normal return, early return, or panic). It's Go's tool for cleanup:</p>\n<pre><code>f, err := os.Open(\"orders.csv\")\nif err != nil { return err }\ndefer f.Close()                // runs when this function exits\n\nmu.Lock()\ndefer mu.Unlock()</code></pre>\n<ul><li>Deferred calls run in <strong>last-in, first-out</strong> order.</li><li>The arguments are evaluated when the <code>defer</code> statement runs, not when the deferred call executes.</li><li>A deferred closure can read and even change named results after the <code>return</code> statement, which is used to annotate errors.</li><li>Defer in a long loop piles up calls until the function ends; move the loop body into its own function.</li><li><code>recover()</code>, called in a deferred function, stops a panic; it's for library boundaries, not routine errors (Level 2).</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc shift(name string) {\n\tfmt.Println(\"clock in\", name)\n\tdefer fmt.Println(\"clock out\", name)\n\tfor i := 1; i <= 3; i++ {\n\t\tdefer fmt.Println(\"  undo step\", i)\n\t}\n\tfmt.Println(\"working\")\n}\n\nfunc risky() (result string) {\n\tdefer func() {\n\t\tif r := recover(); r != nil {\n\t\t\tresult = fmt.Sprint(\"recovered: \", r)\n\t\t}\n\t}()\n\tvar stock map[string]int\n\tstock[\"oats\"] = 1\n\treturn \"unreachable\"\n}\n\nfunc main() {\n\tshift(\"Nigel\")\n\tx := 1\n\tdefer fmt.Println(\"deferred x =\", x)\n\tx = 99\n\tfmt.Println(risky())\n\tfmt.Println(\"x is now\", x)\n}",
"task": "<p>Simulate opening and closing a register drawer. Write <code>func audit(name string, counts []int) (total int)</code> that prints <code>open drawer NAME</code>, defers printing <code>close drawer NAME (total T)</code> using a deferred closure that reads the named result <code>total</code>, sums the counts, and returns early with <code>total = -1</code> if any count is negative (the drawer must still close). Call it for <code>(\"A\", []int{2000, 500, 125})</code> and <code>(\"B\", []int{100, -5})</code>. Expected:</p>\n<pre><code>open drawer A\nclose drawer A (total 2625)\nopen drawer B\nclose drawer B (total -1)</code></pre>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/defer\\s+func\\s*\\(\\s*\\)\\s*\\{/.test(code), \"Use a deferred closure.\");\nassert(/\\(\\s*total\\s+int\\s*\\)/.test(code), \"Name the result total.\");\nassert(out.trim() === \"open drawer A\\nclose drawer A (total 2625)\\nopen drawer B\\nclose drawer B (total -1)\", \"Check the four lines.\");",
"h": "defer func() { fmt.Printf(\"close drawer %s (total %d)\\n\", name, total) }()",
"s": "package main\n\nimport \"fmt\"\n\nfunc audit(name string, counts []int) (total int) {\n\tfmt.Println(\"open drawer\", name)\n\tdefer func() {\n\t\tfmt.Printf(\"close drawer %s (total %d)\\n\", name, total)\n\t}()\n\tfor _, c := range counts {\n\t\tif c < 0 {\n\t\t\ttotal = -1\n\t\t\treturn\n\t\t}\n\t\ttotal += c\n\t}\n\treturn total\n}\n\nfunc main() {\n\taudit(\"A\", []int{2000, 500, 125})\n\taudit(\"B\", []int{100, -5})\n}",
"deeper": "<p>If the closure were written <code>defer fmt.Printf(\"...\", name, total)</code>, <code>total</code> would be evaluated immediately (as 0). Wrapping it in a closure delays reading it until the function exits, after the result has been set.</p>\n<p>defer makes cleanup sit right next to acquisition, the same goal as C++'s RAII, achieved with a statement instead of destructors. It costs a few nanoseconds in modern Go.</p>",
"terms": [
[
"defer",
"Schedules a call to run when the enclosing function returns."
],
[
"LIFO",
"Last in, first out: the order deferred calls run."
],
[
"panic",
"A run-time failure that unwinds the stack."
],
[
"recover",
"Stops a panic when called inside a deferred function."
]
],
"mistakes": [
"Expecting deferred arguments to be evaluated later.",
"Deferring inside long loops.",
"Using panic/recover for ordinary errors."
],
"recap": [
"defer cleanup right after acquiring.",
"Runs LIFO on every exit path.",
"Arguments evaluated immediately; closures read later.",
"recover only in deferred functions."
],
"qs": [
{
"q": "What's printed?",
"w": "LIFO after main's body.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdefer fmt.Print(\"c\")\n\tdefer fmt.Print(\"b\")\n\tfmt.Print(\"a\")\n}",
"a": "abc"
},
{
"q": "When are a deferred call's arguments evaluated?",
"w": "Use a closure to read later values.",
"o": [
"When the defer statement executes",
"When the deferred call runs"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The deferred closure changes the named result.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc f() (n int) {\n\tdefer func() { n *= 2 }()\n\treturn 5\n}\n\nfunc main() {\n\tfmt.Println(f())\n}",
"a": "10"
},
{
"q": "What's printed?",
"w": "Reverse order.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfor i := range 3 {\n\t\tdefer fmt.Print(i)\n\t}\n\tfmt.Print(\"-\")\n}",
"a": "-210"
},
{
"q": "Where must recover be called to stop a panic?",
"w": "Otherwise it returns nil.",
"o": [
"Inside a deferred function",
"Anywhere in the same file",
"In main only"
],
"a": 0
},
{
"q": "What's the problem with defer inside a loop of a million iterations?",
"w": "Use a helper function per iteration.",
"o": [
"The deferred calls accumulate until the function returns",
"defer is not allowed in loops",
"It runs each call twice"
],
"a": 0
}
],
"exOut": "clock in Nigel\nworking\n  undo step 3\n  undo step 2\n  undo step 1\nclock out Nigel\nrecovered: assignment to entry in nil map\nx is now 99\ndeferred x = 1"
},
{
"t": "Level project: an inventory tracker",
"m": 35,
"project": true,
"b": "<p>Build a stockroom inventory tracker driven by a log of events. Each line is <code>EVENT SKU QTY</code>: <code>recv</code> (received), <code>sell</code>, <code>adjust</code> (signed correction, e.g. after a count), or <code>count</code> (a full recount replacing the quantity). Requirements:</p>\n<ul><li>Keep stock in a <code>map[string]int</code>; record each SKU's units sold in another map.</li><li>Process events with a <code>map[string]func(sku string, qty int) error</code> of handlers (first-class functions). Selling more than on hand returns an error and changes nothing; unknown events and bad quantities are errors too. Errors print as <code>line N: message</code> and processing continues.</li><li>Report: SKUs in alphabetical order with stock, marking <code>LOW</code> when under the reorder point (5); the top 2 sellers sorted by units descending then SKU (<code>slices.SortFunc</code>); and the number of errors.</li></ul>\n<p>The demo must print:</p>\n<pre><code>line 4: sell RICE 9: only 6 on hand\nline 7: unknown event \"restock\"\nline 9: bad quantity \"two\"\nMILK 3 LOW\nOATS 14\nRICE 6\nTEA 2 LOW\ntop sellers: OATS 8, MILK 7\n3 errors</code></pre>",
"ex": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tstock := map[string]int{}\n\thandlers := map[string]func(string, int) error{\n\t\t\"recv\": func(s string, q int) error { stock[s] += q; return nil },\n\t\t\"sell\": func(s string, q int) error {\n\t\t\tif stock[s] < q {\n\t\t\t\treturn errors.New(\"not enough\")\n\t\t\t}\n\t\t\tstock[s] -= q\n\t\t\treturn nil\n\t\t},\n\t}\n\tfmt.Println(handlers[\"recv\"](\"OATS\", 5), handlers[\"sell\"](\"OATS\", 9), stock[\"OATS\"])\n}",
"task": "<p>Implement the tracker for the log in the starter so the report matches.</p>",
"st": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst events = `recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2`\n\nfunc main() {\n\n}",
"ck": "assert(/map\\[string\\]func\\(/.test(code), \"Dispatch events through a map of handler functions.\");\nassert(/slices\\.SortFunc/.test(code), \"Sort sellers with slices.SortFunc.\");\nassert(out.trim() === \"line 4: sell RICE 9: only 6 on hand\\nline 7: unknown event \\\"restock\\\"\\nline 9: bad quantity \\\"two\\\"\\nMILK 3 LOW\\nOATS 14\\nRICE 6\\nTEA 2 LOW\\ntop sellers: OATS 8, MILK 7\\n3 errors\", \"Check the report line by line.\");",
"h": "h, ok := handlers[f[0]]; if !ok { fmt.Printf(\"line %d: unknown event %q\\n\", n, f[0]); errs++; continue }",
"s": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst events = `recv OATS 20\nrecv RICE 6\nrecv MILK 10\nsell RICE 9\nsell OATS 8\nsell MILK 7\nrestock TEA 4\nrecv TEA 6\nsell TEA two\ncount TEA 2\nadjust OATS 2`\n\nconst reorderPoint = 5\n\nfunc main() {\n\tstock := map[string]int{}\n\tsold := map[string]int{}\n\thandlers := map[string]func(sku string, qty int) error{\n\t\t\"recv\": func(sku string, qty int) error {\n\t\t\tstock[sku] += qty\n\t\t\treturn nil\n\t\t},\n\t\t\"sell\": func(sku string, qty int) error {\n\t\t\tif stock[sku] < qty {\n\t\t\t\treturn fmt.Errorf(\"sell %s %d: only %d on hand\", sku, qty, stock[sku])\n\t\t\t}\n\t\t\tstock[sku] -= qty\n\t\t\tsold[sku] += qty\n\t\t\treturn nil\n\t\t},\n\t\t\"adjust\": func(sku string, qty int) error {\n\t\t\tstock[sku] += qty\n\t\t\treturn nil\n\t\t},\n\t\t\"count\": func(sku string, qty int) error {\n\t\t\tstock[sku] = qty\n\t\t\treturn nil\n\t\t},\n\t}\n\terrs := 0\n\tfor i, line := range strings.Split(events, \"\\n\") {\n\t\tn := i + 1\n\t\tf := strings.Fields(line)\n\t\tif len(f) != 3 {\n\t\t\tfmt.Printf(\"line %d: malformed\\n\", n)\n\t\t\terrs++\n\t\t\tcontinue\n\t\t}\n\t\th, ok := handlers[f[0]]\n\t\tif !ok {\n\t\t\tfmt.Printf(\"line %d: unknown event %q\\n\", n, f[0])\n\t\t\terrs++\n\t\t\tcontinue\n\t\t}\n\t\tqty, err := strconv.Atoi(f[2])\n\t\tif err != nil {\n\t\t\tfmt.Printf(\"line %d: bad quantity %q\\n\", n, f[2])\n\t\t\terrs++\n\t\t\tcontinue\n\t\t}\n\t\tif err := h(f[1], qty); err != nil {\n\t\t\tfmt.Printf(\"line %d: %v\\n\", n, err)\n\t\t\terrs++\n\t\t}\n\t}\n\tskus := make([]string, 0, len(stock))\n\tfor s := range stock {\n\t\tskus = append(skus, s)\n\t}\n\tslices.Sort(skus)\n\tfor _, s := range skus {\n\t\tif stock[s] < reorderPoint {\n\t\t\tfmt.Println(s, stock[s], \"LOW\")\n\t\t} else {\n\t\t\tfmt.Println(s, stock[s])\n\t\t}\n\t}\n\ttype seller struct {\n\t\tsku   string\n\t\tunits int\n\t}\n\tvar sellers []seller\n\tfor s, u := range sold {\n\t\tsellers = append(sellers, seller{s, u})\n\t}\n\tslices.SortFunc(sellers, func(a, b seller) int {\n\t\treturn cmp.Or(cmp.Compare(b.units, a.units), cmp.Compare(a.sku, b.sku))\n\t})\n\tparts := []string{}\n\tfor _, s := range sellers[:min(2, len(sellers))] {\n\t\tparts = append(parts, fmt.Sprintf(\"%s %d\", s.sku, s.units))\n\t}\n\tfmt.Println(\"top sellers:\", strings.Join(parts, \", \"))\n\tfmt.Println(errs, \"errors\")\n}",
"deeper": "<p>The handler map turns a long switch into data: adding an event type means adding one entry. It's the same table-driven style Go's standard library uses for command-line subcommands and HTTP routing.</p>\n<p>Collecting sellers into a slice and sorting it (rather than ranging over the map) is what makes the top-sellers line identical on every run. <code>min(2, len(sellers))</code> uses the built-in <code>min</code> from Go 1.21 to avoid slicing past the end.</p>\n<p><code>fmt.Errorf</code> builds error messages with formatting; in Level 2 you'll use its <code>%w</code> verb to wrap errors so callers can inspect the cause.</p>",
"terms": [
[
"event log",
"A record of changes that, replayed in order, gives the current state."
],
[
"dispatch table",
"A map from names to handler functions."
],
[
"reorder point",
"The stock level at which more should be ordered."
]
],
"mistakes": [
"Applying a sale that would make stock negative.",
"Printing directly from a map (random order).",
"Stopping processing at the first bad line."
],
"recap": [
"Maps for state, a map of funcs for dispatch.",
"Errors returned and reported per line.",
"Sorted keys for deterministic reports.",
"SortFunc with tie-breakers."
],
"mac": "<p>On your Mac, read events from standard input with <code>bufio.NewScanner(os.Stdin)</code> and pipe a file in: <code>go run main.go &lt; events.txt</code>. Then add a <code>return</code> event that adds stock back and subtracts from sold.</p>",
"qs": [
{
"q": "What is OATS's final stock: received 20, sold 8, adjusted +2?",
"w": "20 − 8 + 2.",
"a": "14"
},
{
"q": "Why does the failed RICE sale leave stock at 6?",
"w": "Validate, then mutate.",
"o": [
"The handler returns an error before changing anything",
"Stock can't go below 6",
"The line is skipped by the parser"
],
"a": 0
},
{
"q": "Why does the report sort the SKUs before printing?",
"w": "Deterministic output.",
"o": [
"Map iteration order is random",
"Maps can't be printed",
"To find the low ones"
],
"a": 0
},
{
"q": "Which built-in function avoids slicing past the end when fewer than 2 sellers exist?",
"w": "Go 1.21+.",
"a": "min"
},
{
"q": "What does \"count TEA 2\" do to TEA's stock?",
"w": "A recount.",
"o": [
"Replaces it with 2",
"Adds 2",
"Subtracts 2"
],
"a": 0
},
{
"q": "What fmt function builds an error with a formatted message?",
"w": "Returns an error value.",
"a": [
"fmt.Errorf",
"Errorf"
]
}
],
"exOut": "<nil> not enough 5"
}
],
"predict": [
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := []int{1, 2, 3}\n\tt := append(s[:1], 9)\n\tfmt.Println(s, t)\n}",
"o": [
"[1 9 3] [1 9]",
"[1 2 3] [1 9]"
],
"a": "[1 9 3] [1 9]",
"why": "append wrote into s's spare slot."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tm := map[string]int{}\n\tm[\"a\"]++\n\tm[\"a\"]++\n\tfmt.Println(m[\"a\"], len(m))\n}",
"o": [
"2 1",
"1 1"
],
"a": "2 1",
"why": "Zero value then increments."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar s []string\n\ts = append(s, \"x\")\n\tfmt.Println(len(s), s == nil)\n}",
"o": [
"1 false",
"1 true"
],
"a": "1 false",
"why": "append allocates."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc div(a, b int) (q, r int) {\n\tq = a / b\n\tr = a % b\n\treturn\n}\n\nfunc main() {\n\tfmt.Println(div(17, 5))\n}",
"o": [
"3 2",
"3.4 0"
],
"a": "3 2",
"why": "Named results."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tx := 10\n\tdefer fmt.Println(\"deferred\", x)\n\tx++\n\tfmt.Print(x, \" \")\n}",
"o": [
"11 deferred 10",
"11 deferred 11"
],
"a": "11 deferred 10",
"why": "Arguments captured at defer time."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttotal := 0\n\tadd := func(n int) { total += n }\n\tadd(3)\n\tadd(4)\n\tfmt.Println(total)\n}",
"o": [
"7",
"0"
],
"a": "7",
"why": "The closure modifies total."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ts := []int{3, 1, 2}\n\tt := slices.Clone(s)\n\tslices.Sort(t)\n\tfmt.Println(s, t)\n}",
"o": [
"[3 1 2] [1 2 3]",
"[1 2 3] [1 2 3]"
],
"a": "[3 1 2] [1 2 3]",
"why": "Clone copies."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := make([]int, 3)\n\ts = append(s, 7)\n\tfmt.Println(s)\n}",
"o": [
"[0 0 0 7]",
"[7 0 0]"
],
"a": "[0 0 0 7]",
"why": "make(…, 3) already has three zeros."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tm := map[int]string{1: \"a\"}\n\tv, ok := m[2]\n\tfmt.Printf(\"%q %v\\n\", v, ok)\n}",
"o": [
"\"\" false",
"nil false"
],
"a": "\"\" false",
"why": "Zero value for strings."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc apply(f func(int) int, x int) int { return f(f(x)) }\n\nfunc main() {\n\tfmt.Println(apply(func(n int) int { return n * 3 }, 2))\n}",
"o": [
"18",
"6"
],
"a": "18",
"why": "2 × 3 × 3."
}
],
"bugs": [
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar stock map[string]int\n\tstock[\"oats\"] = 5\n\tfmt.Println(stock)\n}",
"o": "map[oats:5]",
"tip": "Writing to a nil map panics. Create it with make or a literal.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstock := map[string]int{}\n\tstock[\"oats\"] = 5\n\tfmt.Println(stock)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc addOrder(orders []string, id string) {\n\torders = append(orders, id)\n}\n\nfunc main() {\n\tvar orders []string\n\taddOrder(orders, \"A1\")\n\tfmt.Println(len(orders))\n}",
"o": "1",
"tip": "The function appends to its own copy of the slice header. Return the new slice and assign it.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc addOrder(orders []string, id string) []string {\n\treturn append(orders, id)\n}\n\nfunc main() {\n\tvar orders []string\n\torders = addOrder(orders, \"A1\")\n\tfmt.Println(len(orders))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tprices := []int{100, 200, 300}\n\tbackup := prices\n\tprices[0] = 999\n\tfmt.Println(backup[0])\n}",
"o": "100",
"tip": "Assigning a slice copies only the header; both share the array. Copy the elements.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tprices := []int{100, 200, 300}\n\tbackup := make([]int, len(prices))\n\tcopy(backup, prices)\n\tprices[0] = 999\n\tfmt.Println(backup[0])\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttips := map[string]int{\"Ana\": 0, \"Ben\": 450}\n\tif tips[\"Ana\"] == 0 {\n\t\tfmt.Println(\"Ana not on shift\")\n\t} else {\n\t\tfmt.Println(\"Ana on shift\")\n\t}\n}",
"o": "Ana on shift",
"tip": "A zero value can't distinguish \"present with 0\" from \"absent\". Use the comma-ok form.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttips := map[string]int{\"Ana\": 0, \"Ben\": 450}\n\tif _, ok := tips[\"Ana\"]; !ok {\n\t\tfmt.Println(\"Ana not on shift\")\n\t} else {\n\t\tfmt.Println(\"Ana on shift\")\n\t}\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc total(values ...int) int {\n\tt := 0\n\tfor i := 1; i < len(values); i++ {\n\t\tt += values[i]\n\t}\n\treturn t\n}\n\nfunc main() {\n\tfmt.Println(total(5, 10, 15))\n}",
"o": "30",
"tip": "The loop starts at index 1 and skips the first value. Range over the values.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc total(values ...int) int {\n\tt := 0\n\tfor _, v := range values {\n\t\tt += v\n\t}\n\treturn t\n}\n\nfunc main() {\n\tfmt.Println(total(5, 10, 15))\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc report(total int) {\n\tdefer fmt.Println(\"final total:\", total)\n\ttotal += 100\n}\n\nfunc main() {\n\treport(50)\n}",
"o": "final total: 150",
"tip": "defer evaluates total immediately (50). Use a closure to read it at exit.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc report(total int) {\n\tdefer func() { fmt.Println(\"final total:\", total) }()\n\ttotal += 100\n}\n\nfunc main() {\n\treport(50)\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ts := []int{40, 10, 30}\n\ti, found := slices.BinarySearch(s, 10)\n\tfmt.Println(i, found)\n}",
"o": "0 true",
"tip": "Binary search needs a sorted slice. Sort first.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ts := []int{40, 10, 30}\n\tslices.Sort(s)\n\ti, found := slices.BinarySearch(s, 10)\n\tfmt.Println(i, found)\n}"
},
{
"c": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tscores := []int{70, 95, 85}\n\tslices.SortFunc(scores, func(a, b int) int { return cmp.Compare(a, b) })\n\tfmt.Println(\"highest first:\", scores)\n}",
"o": "highest first: [95 85 70]",
"tip": "cmp.Compare(a, b) sorts ascending. Swap the arguments for descending.",
"fix": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tscores := []int{70, 95, 85}\n\tslices.SortFunc(scores, func(a, b int) int { return cmp.Compare(b, a) })\n\tfmt.Println(\"highest first:\", scores)\n}"
}
]
});
