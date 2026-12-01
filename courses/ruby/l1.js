/* generated from course-src/ruby/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Collections, methods and blocks",
"blurb": "Ruby's everyday toolkit: arrays and hashes with default values, the Enumerable methods (map, select, reduce, group_by, tally, partition and friends), multi-key sorting with sort_by, methods with keyword arguments, blocks with yield, procs and lambdas as closures, and object references with dup and freeze, ending with an inventory tracker.",
"lessons": [
{
"t": "Arrays",
"m": 14,
"b": "<p>Arrays are ordered, growable lists that can hold anything:</p>\n<pre><code>tips = [450, 320, 875]\ntips &lt;&lt; 610                 # append (also push)\ntips.first ; tips.last ; tips[1] ; tips[-1] ; tips[1, 2] ; tips[1..]\ntips.length                 # 4 (also size, count)\ntips.include?(320)          # true\ntips.index(875)             # 2, or nil\ntips.delete_at(1)           # remove by index, returns it\ntips.pop ; tips.shift       # remove from the end / the start\n[3, nil, 1, 3].compact.uniq.sort   # [1, 3]\n[[1, 2], [3]].flatten       # [1, 2, 3]\n%w[oats tea rice]           # array of words\nfirst, *rest = tips         # destructuring with a splat</code></pre>\n<ul><li>Reading past the end returns <code>nil</code> rather than raising; <code>fetch(i)</code> raises <code>IndexError</code> instead, which catches bugs earlier.</li><li><code>p array</code> prints it in Ruby syntax (<code>[1, 2]</code>); <code>puts array</code> prints one element per line; <code>array.join(\", \")</code> builds a string.</li><li>Most methods return new arrays; <code>!</code> versions (<code>sort!</code>, <code>uniq!</code>, <code>map!</code>) change the array in place.</li></ul>",
"ex": "tips = [450, 320, 875]\ntips << 610\nputs \"#{tips.first} #{tips.last} #{tips[1]} #{tips[-1]} #{tips.length}\"\np tips[1, 2], tips[1..]\nputs tips.include?(320), tips.index(875)\np tips.index(1)\nremoved = tips.delete_at(1)\np removed, tips\np [3, nil, 1, 3].compact.uniq.sort\np [[1, 2], [3]].flatten\nfirst, *rest = %w[oats tea rice]\nputs \"first #{first}, rest #{rest.join(\",\")}\"\np tips[10]\nbegin\n  tips.fetch(10)\nrescue IndexError\n  puts \"fetch raised IndexError\"\nend\nputs tips",
"task": "<p>Today's deliveries in miles: <code>miles = [3.2, 7.5, 1.1, 12.0, 4.4]</code>. Append 2.8. Print the count and total (<code>6 31.0</code>, with <code>sum.round(1)</code>); remove the longest trip with <code>delete_at(miles.index(miles.max))</code> and print the rest joined with commas (<code>3.2,7.5,1.1,4.4,2.8</code>); then destructure the first two: <code>first 3.2 second 7.5</code>.</p>",
"st": "miles = [3.2, 7.5, 1.1, 12.0, 4.4]",
"ck": "assert(/<<\\s*2\\.8|push\\(2\\.8\\)/.test(code), \"Append 2.8.\");\nassert(/delete_at/.test(code) && /\\.max/.test(code), \"Remove the longest with delete_at and max.\");\nassert(/first,\\s*second\\s*=/.test(code), \"Destructure first, second.\");\nassert(out.trim() === \"6 31.0\\n3.2,7.5,1.1,4.4,2.8\\nfirst 3.2 second 7.5\", \"Check the three lines.\");",
"h": "miles.delete_at(miles.index(miles.max))",
"s": "miles = [3.2, 7.5, 1.1, 12.0, 4.4]\nmiles << 2.8\nputs \"#{miles.length} #{miles.sum.round(1)}\"\nmiles.delete_at(miles.index(miles.max))\nputs miles.join(\",\")\nfirst, second = miles\nputs \"first #{first} second #{second}\"",
"deeper": "<p>Unlike PHP, removing from a Ruby array renumbers it automatically: arrays are true lists, and hashes (next lesson) are separate. Unlike C or Go, arrays grow as needed, and reading a missing index is <code>nil</code>, which is convenient but can hide mistakes; <code>fetch</code> is the strict alternative.</p>",
"terms": [
[
"Array",
"An ordered, growable list."
],
[
"<<",
"Appends to an array (or string)."
],
[
"fetch",
"Reads an element, raising IndexError if it's missing."
],
[
"splat in destructuring",
"first, *rest = array."
]
],
"mistakes": [
"puts array when you wanted one line (use join or p).",
"Expecting an error when reading past the end.",
"Forgetting that ! methods change the receiver."
],
"recap": [
"[], <<, first, last, [i], [i, n], [range].",
"include?, index, delete_at, pop, shift.",
"compact, uniq, sort, flatten.",
"fetch for strict access."
],
"qs": [
{
"q": "What's printed?",
"w": "Append adds a fourth element.",
"p": 1,
"c": "a = [10, 20, 30]\na << 40\nputs \"#{a.length} #{a[-1]}\"",
"a": "4 40"
},
{
"q": "What's printed?",
"w": "Start 1, length 2.",
"p": 1,
"c": "p [1, 2, 3, 4][1, 2]",
"a": "[2, 3]"
},
{
"q": "What's printed?",
"w": "No error past the end.",
"p": 1,
"c": "p [1, 2][5]",
"a": "nil"
},
{
"q": "What's printed?",
"w": "The splat collects the remainder.",
"p": 1,
"c": "first, *rest = [1, 2, 3]\np rest",
"a": "[2, 3]"
},
{
"q": "Which method reads an element and raises if it's missing?",
"w": "IndexError.",
"o": [
"fetch",
"at",
"dig"
],
"a": 0
},
{
"q": "What does sort! do differently from sort?",
"w": "! modifies the receiver.",
"o": [
"Sorts the array in place instead of returning a new one",
"Sorts in reverse",
"Raises on mixed types"
],
"a": 0
}
],
"exOut": "450 610 320 610 4\n[320, 875]\n[320, 875, 610]\ntrue\n2\nnil\n320\n[450, 875, 610]\n[1, 3]\n[1, 2, 3]\nfirst oats, rest tea,rice\nnil\nfetch raised IndexError\n450\n875\n610"
},
{
"t": "Hashes",
"m": 14,
"b": "<p>A <strong>Hash</strong> maps keys to values and keeps insertion order. Symbol keys get a shorthand:</p>\n<pre><code>stock = { \"OATS\" =&gt; 20, \"RICE\" =&gt; 6 }       # string keys\norder = { id: \"ord-1\", total: 1250 }          # symbol keys (same as :id =&gt; \"ord-1\")\nstock[\"MILK\"] = 10\nstock[\"OATS\"] -= 8\nstock[\"TEA\"]                     # nil (missing)\nstock.fetch(\"TEA\", 0)            # 0  (default); fetch(\"TEA\") raises KeyError\nstock.key?(\"TEA\")                # false\nstock.delete(\"RICE\")\nstock.each { |sku, qty| ... }    # insertion order\ncounts = Hash.new(0)             # default value for missing keys\ncounts[\"oats\"] += 1</code></pre>\n<ul><li><code>Hash.new(0)</code> makes counting trivial. Never use <code>Hash.new([])</code> for lists (every key shares one array); use <code>Hash.new { |h, k| h[k] = [] }</code>.</li><li><code>keys</code>, <code>values</code>, <code>to_a</code>, <code>sort.to_h</code>, <code>transform_values</code>, <code>select</code>, <code>min_by</code>, <code>sum { |k, v| v }</code>.</li><li>In this course, programs print hashes by formatting them (<code>map { |k, v| \"#{k}=#{v}\" }.join(\" \")</code>) rather than with <code>p</code>, because Ruby 3.4 changed how <code>p</code> displays hashes.</li></ul>",
"ex": "stock = { \"OATS\" => 20, \"RICE\" => 6 }\nstock[\"MILK\"] = 10\nstock[\"OATS\"] -= 8\np stock[\"TEA\"]\nputs stock.fetch(\"TEA\", 0), stock.key?(\"OATS\")\nstock.delete(\"RICE\")\nstock.each { |sku, qty| print \"#{sku}=#{qty} \" }\nputs\norder = { id: \"ord-1\", total: 1250 }\nputs order[:id], order.keys.join(\",\"), order.values.sum { |v| v.is_a?(Integer) ? v : 0 }\ncounts = Hash.new(0)\n%w[oats tea oats milk oats tea].each { |w| counts[w] += 1 }\nputs counts.map { |w, n| \"#{w}:#{n}\" }.join(\" \")\nshared = Hash.new([])\nshared[:a] << 1\nshared[:b] << 2\np shared[:c], shared.length\nlists = Hash.new { |h, k| h[k] = [] }\nlists[:a] << 1\nlists[:b] << 2\nputs lists.map { |k, v| \"#{k}=#{v.join}\" }.join(\" \")\nbegin\n  stock.fetch(\"TEA\")\nrescue KeyError => e\n  puts \"KeyError: #{e.message}\"\nend",
"task": "<p>Count deliveries per zone from <code>zones = %w[north east north west east north]</code> with <code>Hash.new(0)</code>, print each zone and count in insertion order (<code>north 3</code>, <code>east 2</code>, <code>west 1</code>), then <code>south: no</code> using <code>key?</code>.</p>",
"st": "zones = %w[north east north west east north]",
"ck": "assert(/Hash\\.new\\(0\\)/.test(code), \"Count with Hash.new(0).\");\nassert(/key\\?/.test(code), \"Check with key?.\");\nassert(out.trim() === \"north 3\\neast 2\\nwest 1\\nsouth: no\", \"Check the four lines.\");",
"h": "counts.each { |zone, n| puts \"#{zone} #{n}\" }",
"s": "zones = %w[north east north west east north]\ncounts = Hash.new(0)\nzones.each { |z| counts[z] += 1 }\ncounts.each { |zone, n| puts \"#{zone} #{n}\" }\nputs \"south: #{counts.key?(\"south\") ? \"yes\" : \"no\"}\"",
"deeper": "<p>The example's <code>Hash.new([])</code> trap: the default array is one shared object, so <code>shared[:a] &lt;&lt; 1</code> modifies that shared default without even adding a key (the hash stays empty, and <code>shared[:c]</code> shows <code>[1, 2]</code>). The block form creates a fresh array for each new key and stores it.</p>\n<p>Next lesson's <code>tally</code> does this count in one call: <code>zones.tally</code>.</p>",
"terms": [
[
"Hash",
"An insertion-ordered map from keys to values."
],
[
"symbol key",
"A key like :id, written id: in literals."
],
[
"default value",
"What a Hash returns for missing keys (Hash.new(0))."
],
[
"fetch",
"Reads a key, raising KeyError or using a given default."
]
],
"mistakes": [
"Hash.new([]) for lists.",
"Mixing \"id\" and :id keys.",
"Printing hashes with p in output that must match exactly."
],
"recap": [
"{ \"k\" => v } and { k: v }.",
"[], fetch, key?, delete.",
"Hash.new(0) and the block form.",
"each { |k, v| } in insertion order."
],
"qs": [
{
"q": "What's printed?",
"w": "Replacing a value keeps the key's position.",
"p": 1,
"c": "h = { \"a\" => 1 }\nh[\"b\"] = 2\nh[\"a\"] = 3\nputs \"#{h.keys.join} #{h.values.sum}\"",
"a": "ab 5"
},
{
"q": "What's printed?",
"w": ":id and \"id\" are different keys.",
"p": 1,
"c": "h = { id: 7 }\np h[\"id\"]",
"a": "nil"
},
{
"q": "What's printed?",
"w": "Counting with a default.",
"p": 1,
"c": "c = Hash.new(0)\n\"banana\".each_char { |ch| c[ch] += 1 }\nputs c[\"a\"]",
"a": "3"
},
{
"q": "Why is Hash.new([]) a trap?",
"w": "Use the block form.",
"o": [
"Every missing key returns the same shared array",
"It raises an error",
"Arrays can't be hash values"
],
"a": 0
},
{
"q": "What's printed?",
"w": "fetch with a default.",
"p": 1,
"c": "h = { x: 1 }\nputs h.fetch(:y, \"none\")",
"a": "none"
},
{
"q": "Do Ruby hashes keep insertion order?",
"w": "Since Ruby 1.9.",
"o": [
"Yes",
"No"
],
"a": 0
}
],
"exOut": "nil\n0\ntrue\nOATS=12 MILK=10 \nord-1\nid,total\n1250\noats:3 tea:2 milk:1\n[1, 2]\n0\na=1 b=2\nKeyError: key not found: \"TEA\""
},
{
"t": "Enumerable",
"m": 14,
"b": "<p>Arrays, hashes and ranges share the <strong>Enumerable</strong> methods, Ruby's answer to most loops:</p>\n<pre><code>prices.map { |p| p * 2 }                   # transform\nprices.select { |p| p &gt; 300 }              # keep (filter); reject is the opposite\nprices.sum ; prices.sum { |p| p * qty }    # total\nprices.reduce(0) { |acc, p| acc + p }      # fold (also inject)\nprices.find { |p| p &gt; 500 }                # first match or nil\nprices.count(&amp;:even?)                      # count matching\norders.group_by { |o| o[:zone] }           # hash: zone =&gt; [orders]\nwords.tally                                # hash: word =&gt; count\nevens, odds = nums.partition(&amp;:even?)\norders.min_by { |o| o[:total] } ; .max_by ; .sort_by\nnames.zip(totals) ; list.each_slice(2) ; list.each_with_object({}) { |x, h| ... }\norders.sum { |o| o[:total] }</code></pre>\n<ul><li><code>&amp;:method</code> passes a symbol as a block: <code>map(&amp;:upcase)</code> means <code>map { |x| x.upcase }</code>.</li><li>Chains read top to bottom: <code>orders.select { ... }.map { ... }.sum</code>.</li><li><code>each_with_object</code> builds a result (often a hash) without the <code>reduce</code> return-the-accumulator dance.</li><li><code>lazy</code> chains process one element at a time (Level 5).</li></ul>",
"ex": "orders = [\n  { id: \"ord-1\", zone: \"east\", total: 1250 },\n  { id: \"ord-2\", zone: \"west\", total: 875 },\n  { id: \"ord-3\", zone: \"east\", total: 2010 },\n]\ntotals = orders.map { |o| o[:total] }\nputs totals.join(\",\"), totals.sum, totals.max\nputs orders.select { |o| o[:total] > 1000 }.map { |o| o[:id] }.join(\" \")\nputs orders.reduce(0) { |acc, o| acc + o[:total] }\nputs orders.find { |o| o[:zone] == \"west\" }[:id]\nby_zone = orders.group_by { |o| o[:zone] }\nputs by_zone.map { |zone, list| \"#{zone}:#{list.length}\" }.join(\" \")\nputs %w[tea oats tea].tally.map { |w, n| \"#{w}=#{n}\" }.join(\" \")\nevens, odds = (1..6).partition(&:even?)\np evens, odds\nputs orders.min_by { |o| o[:total] }[:id], orders.sum { |o| o[:total] }\np %w[a b c].zip([1, 2, 3]), (1..5).each_slice(2).to_a\nrevenue = orders.each_with_object(Hash.new(0)) { |o, h| h[o[:zone]] += o[:total] }\nputs revenue.map { |z, c| \"#{z}=#{c}\" }.join(\" \")\np %w[oats tea].map(&:upcase)",
"task": "<p>From <code>items</code> (in the starter) compute, without explicit loops: the names of items over $3.00 (<code>select</code> + <code>map</code>, joined: <code>coffee,eggs</code>); the total stock value (<code>sum</code> with a block: <code>5816</code>); and counts per category with <code>map(&amp;...)</code> or <code>map { }</code> then <code>tally</code>, printed as <code>drinks=2 pantry=2</code>.</p>",
"st": "items = [\n  { name: \"coffee\", cat: \"drinks\", price: 1199, qty: 3 },\n  { name: \"tea\", cat: \"drinks\", price: 299, qty: 2 },\n  { name: \"eggs\", cat: \"pantry\", price: 349, qty: 4 },\n  { name: \"rice\", cat: \"pantry\", price: 225, qty: 1 },\n]",
"ck": "assert(/select/.test(code) && /tally/.test(code) && /sum\\s*\\{/.test(code), \"Use select, sum with a block and tally.\");\nassert(!/\\.each\\s|for\\s|while\\s/.test(code), \"No explicit loops.\");\nassert(out.trim() === \"coffee,eggs\\n5816\\ndrinks=2 pantry=2\", \"Check the three lines.\");",
"h": "puts items.map { |i| i[:cat] }.tally.map { |c, n| \"#{c}=#{n}\" }.join(\" \")",
"s": "items = [\n  { name: \"coffee\", cat: \"drinks\", price: 1199, qty: 3 },\n  { name: \"tea\", cat: \"drinks\", price: 299, qty: 2 },\n  { name: \"eggs\", cat: \"pantry\", price: 349, qty: 4 },\n  { name: \"rice\", cat: \"pantry\", price: 225, qty: 1 },\n]\nputs items.select { |i| i[:price] > 300 }.map { |i| i[:name] }.join(\",\")\nputs items.sum { |i| i[:price] * i[:qty] }\nputs items.map { |i| i[:cat] }.tally.map { |c, n| \"#{c}=#{n}\" }.join(\" \")",
"deeper": "<p>Enumerable is a <strong>mixin</strong> (Level 3): any class that defines <code>each</code> and includes <code>Enumerable</code> gets all fifty-odd methods for free. That's why arrays, hashes, ranges, sets, files and your own classes share one vocabulary.</p>\n<p>Same data and answers as the PHP course's array-toolkit lesson, in fewer characters: <code>tally</code> and <code>sum { }</code> are each a whole loop.</p>",
"terms": [
[
"Enumerable",
"The module providing map, select, reduce and more."
],
[
"map / select / reduce",
"Transform / filter / fold a collection."
],
[
"tally",
"Counts occurrences of each element."
],
[
"group_by",
"Groups elements into a hash by a key."
],
[
"&:method",
"Turns a method name into a block."
]
],
"mistakes": [
"map when each was meant (or the reverse).",
"reduce without an initial value on an empty list (nil).",
"Long chains that are hard to debug (name intermediate steps)."
],
"recap": [
"map, select, reject, sum, reduce, find, count.",
"group_by, tally, partition, min_by, max_by.",
"&:method shorthand.",
"each_with_object for building hashes."
],
"qs": [
{
"q": "What's printed?",
"w": "Squares.",
"p": 1,
"c": "p [1, 2, 3].map { |x| x * x }",
"a": "[1, 4, 9]"
},
{
"q": "What's printed?",
"w": "2+4+6+8+10.",
"p": 1,
"c": "p (1..10).select(&:even?).sum",
"a": "30"
},
{
"q": "What's printed?",
"w": "A product.",
"p": 1,
"c": "puts [5, 3, 8].reduce(1) { |a, x| a * x }",
"a": "120"
},
{
"q": "What does tally return for %w[a b a]?",
"w": "Counts per value.",
"o": [
"A hash of counts: a => 2, b => 1",
"[2, 1]",
"3"
],
"a": 0
},
{
"q": "What's printed?",
"w": "No match.",
"p": 1,
"c": "p [3, 1, 4].find { |x| x > 5 }",
"a": "nil"
},
{
"q": "What does map(&:upcase) mean?",
"w": "Symbol to proc.",
"o": [
"map { |x| x.upcase }",
"Upcase the array itself",
"Call upcase once on the map method"
],
"a": 0
}
],
"exOut": "1250,875,2010\n4135\n2010\nord-1 ord-3\n4135\nord-2\neast:2 west:1\ntea=2 oats=1\n[2, 4, 6]\n[1, 3, 5]\nord-2\n4135\n[[\"a\", 1], [\"b\", 2], [\"c\", 3]]\n[[1, 2], [3, 4], [5]]\neast=3260 west=875\n[\"OATS\", \"TEA\"]"
},
{
"t": "Sorting",
"m": 12,
"b": "<p><code>sort</code> uses <code>&lt;=&gt;</code> (the \"spaceship\" comparison returning -1, 0 or 1); <code>sort_by</code> sorts by a computed key and is usually clearer:</p>\n<pre><code>[349, 899, 120].sort                    # [120, 349, 899]\n[349, 899, 120].sort.reverse\nnames.sort_by(&amp;:downcase)               # case-insensitive\norders.sort_by { |o| -o[:total] }        # descending: negate numbers\nsold.sort_by { |sku, units| [-units, sku] }   # by units desc, then sku asc\norders.max_by(2) { |o| o[:total] }      # top 2\nwords.sort { |a, b| b.length &lt;=&gt; a.length }  # custom comparison\nstock.sort.to_h                          # a hash sorted by key</code></pre>\n<ul><li>Arrays compare element by element, so <code>[-units, sku]</code> is a two-key sort key. For descending strings (which can't be negated), use <code>sort { |a, b| [b.x, a.y] &lt;=&gt; [a.x, b.y] }</code>.</li><li><code>sort_by</code> computes each key once (faster for expensive keys).</li><li>Ruby's sort is not guaranteed stable; include a tie-breaker key when order matters.</li><li><code>sort.to_h</code> on a hash sorts its pairs by key and rebuilds a hash in that order.</li></ul>",
"ex": "p [349, 899, 120].sort, [349, 899, 120].sort.reverse\np %w[banana Apple cherry].sort, %w[banana Apple cherry].sort_by(&:downcase)\nsold = { \"TEA\" => 4, \"OATS\" => 8, \"MILK\" => 8 }\nputs sold.sort_by { |sku, units| [-units, sku] }.map { |s, u| \"#{s} #{u}\" }.join(\", \")\nputs sold.max_by(2) { |_, units| units }.length\nputs sold.sort.to_h.keys.join(\" \")\np %w[kiwi fig banana].sort { |a, b| b.length <=> a.length }\nputs (1 <=> 2), (\"b\" <=> \"a\"), ([1, 2] <=> [1, 2])",
"task": "<p>Given <code>drivers = { \"Ana\" =&gt; 42, \"Ben\" =&gt; 57, \"Cy\" =&gt; 42, \"Dee\" =&gt; 61 }</code>, print the names alphabetically on one line (<code>Ana Ben Cy Dee</code>), then a leaderboard sorted by deliveries descending and name ascending with <code>sort_by</code> and an array key, one per line: <code>Dee 61</code>, <code>Ben 57</code>, <code>Ana 42</code>, <code>Cy 42</code>.</p>",
"st": "drivers = { \"Ana\" => 42, \"Ben\" => 57, \"Cy\" => 42, \"Dee\" => 61 }",
"ck": "assert(/sort_by\\s*\\{\\s*\\|\\s*\\w+\\s*,\\s*\\w+\\s*\\|\\s*\\[\\s*-/.test(code), \"Sort with sort_by { |name, n| [-n, name] }.\");\nassert(out.trim() === \"Ana Ben Cy Dee\\nDee 61\\nBen 57\\nAna 42\\nCy 42\", \"Check the five lines.\");",
"h": "drivers.sort_by { |name, n| [-n, name] }.each { |name, n| puts \"#{name} #{n}\" }",
"s": "drivers = { \"Ana\" => 42, \"Ben\" => 57, \"Cy\" => 42, \"Dee\" => 61 }\nputs drivers.keys.sort.join(\" \")\ndrivers.sort_by { |name, n| [-n, name] }.each { |name, n| puts \"#{name} #{n}\" }",
"deeper": "<p>The <code>[-n, name]</code> key is the Ruby version of Go's <code>cmp.Or</code> chain, Rust's <code>then_with</code>, PHP's spaceship arrays and bash's <code>sort -k2,2nr -k1,1</code>: same leaderboard, five idioms.</p>\n<p>Uppercase letters sort before lowercase in Ruby's default string comparison (it compares bytes), which is why the example's plain <code>sort</code> put \"Apple\" first; <code>sort_by(&amp;:downcase)</code> gives the dictionary order people expect.</p>",
"terms": [
[
"<=>",
"Comparison returning -1, 0 or 1."
],
[
"sort_by",
"Sorts by a key computed per element."
],
[
"multi-key sort",
"Sorting by an array key like [-units, sku]."
],
[
"max_by(n)",
"The n largest by a key."
]
],
"mistakes": [
"Negating strings for descending order (use a comparison block).",
"Forgetting tie-breakers.",
"Case-sensitive sorting of names."
],
"recap": [
"sort, sort.reverse, sort_by.",
"[-x, y] keys for mixed directions.",
"max_by / min_by.",
"sort.to_h for hashes."
],
"qs": [
{
"q": "What's printed?",
"w": "Negated key: descending.",
"p": 1,
"c": "p [3, 1, 2].sort_by { |x| -x }",
"a": "[3, 2, 1]"
},
{
"q": "What's printed?",
"w": "Uppercase sorts first.",
"p": 1,
"c": "p %w[b A c].sort",
"a": "[\"A\", \"b\", \"c\"]"
},
{
"q": "What's printed?",
"w": "5 is greater.",
"p": 1,
"c": "puts (5 <=> 3)",
"a": "1"
},
{
"q": "How do you sort by units descending then name ascending?",
"w": ".reverse would also reverse the names.",
"o": [
"sort_by { |name, units| [-units, name] }",
"sort_by { |name, units| [units, name] }.reverse",
"sort.reverse"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Arrays compare element by element.",
"p": 1,
"c": "p [[2, \"b\"], [1, \"z\"], [2, \"a\"]].sort",
"a": "[[1, \"z\"], [2, \"a\"], [2, \"b\"]]"
},
{
"q": "Is Ruby's sort guaranteed to be stable?",
"w": "Unspecified for equal keys.",
"o": [
"No, add a tie-breaker key when order matters",
"Yes"
],
"a": 0
}
],
"exOut": "[120, 349, 899]\n[899, 349, 120]\n[\"Apple\", \"banana\", \"cherry\"]\n[\"Apple\", \"banana\", \"cherry\"]\nMILK 8, OATS 8, TEA 4\n2\nMILK OATS TEA\n[\"banana\", \"kiwi\", \"fig\"]\n-1\n1\n0"
},
{
"t": "Methods",
"m": 14,
"b": "<p>Methods are defined with <code>def</code> and return their last expression:</p>\n<pre><code>def line_total(cents, qty = 1)             # default argument\n  cents * qty\nend\n\ndef tip_share(pool, hours:, total_hours:, round_up: false)   # keyword arguments\n  share, rem = (pool * hours).divmod(total_hours)\n  round_up &amp;&amp; rem.positive? ? share + 1 : share\nend\n\ndef pool_total(*tips) = tips.sum            # splat: any number of arguments; endless method (3.0+)\ndef stats(list) = [list.min, list.max]     # \"return\" several values as an array\nlow, high = stats([3, 9, 1])\n\ntip_share(4135, hours: 6, total_hours: 17)\npool_total(*[100, 200])                     # splat an array into arguments</code></pre>\n<ul><li>Keyword arguments make calls self-documenting and can be given in any order; required ones have no default (<code>hours:</code>).</li><li><code>**options</code> collects extra keyword arguments into a hash.</li><li>Predicate methods end in <code>?</code> and return booleans; dangerous or mutating ones end in <code>!</code>.</li><li><code>return</code> is only needed for early exits.</li><li>Calling a method with the wrong number of arguments raises <code>ArgumentError</code>.</li></ul>",
"ex": "def line_total(cents, qty = 1)\n  cents * qty\nend\n\ndef tip_share(pool, hours:, total_hours:, round_up: false)\n  share, rem = (pool * hours).divmod(total_hours)\n  round_up && rem.positive? ? share + 1 : share\nend\n\ndef pool_total(*tips) = tips.sum\ndef stats(list) = [list.min, list.max]\ndef describe(sku, **opts) = \"#{sku} #{opts.map { |k, v| \"#{k}=#{v}\" }.join(\" \")}\"\ndef big_order?(cents) = cents >= 5_000\n\nputs line_total(349), line_total(349, 3)\nputs tip_share(4135, hours: 6, total_hours: 17), tip_share(4135, total_hours: 17, hours: 6, round_up: true)\nputs pool_total(1250, 875, 2010), pool_total(*[100, 200]), pool_total\nlow, high = stats([3, 9, 1])\nputs \"#{low}..#{high}\"\nputs describe(\"OATS\", size: \"large\", organic: true)\nputs big_order?(6_000)\nbegin\n  line_total\nrescue ArgumentError => e\n  puts \"ArgumentError: #{e.message}\"\nend",
"task": "<p>Write <code>shift_pay(minutes, deliveries: 0, weekend: false)</code> returning base pay (1850 cents per hour, half up, 1.5× on weekends) plus 125 per delivery, and <code>summarize(*pays)</code> returning <code>[count, total, max]</code>. Print <code>shift_pay(240, deliveries: 7)</code> (<code>8275</code>), <code>shift_pay(420, weekend: true, deliveries: 9)</code> (<code>20550</code>) and the destructured summary of both plus a 150-minute, 4-delivery shift: <code>3 shifts, total 33950, best 20550</code>.</p>",
"st": "",
"ck": "assert(/def\\s+shift_pay\\s*\\(\\s*minutes\\s*,\\s*deliveries:\\s*0\\s*,\\s*weekend:\\s*false\\s*\\)/.test(code), \"Use keyword arguments deliveries: 0, weekend: false.\");\nassert(/def\\s+summarize\\s*\\(\\s*\\*/.test(code), \"Make summarize take *pays.\");\nassert(out.trim() === \"8275\\n20550\\n3 shifts, total 33950, best 20550\", \"Check the three lines.\");",
"h": "base = weekend ? (minutes * 1850 * 3 / 2 + 30) / 60 : (minutes * 1850 + 30) / 60",
"s": "def shift_pay(minutes, deliveries: 0, weekend: false)\n  base = weekend ? (minutes * 1850 * 3 / 2 + 30) / 60 : (minutes * 1850 + 30) / 60\n  base + deliveries * 125\nend\n\ndef summarize(*pays)\n  [pays.length, pays.sum, pays.max]\nend\n\nputs shift_pay(240, deliveries: 7)\nputs shift_pay(420, weekend: true, deliveries: 9)\ncount, total, best = summarize(shift_pay(240, deliveries: 7), shift_pay(420, weekend: true, deliveries: 9), shift_pay(150, deliveries: 4))\nputs \"#{count} shifts, total #{total}, best #{best}\"",
"deeper": "<p>Keyword arguments replace the \"boolean trap\": <code>shift_pay(420, true, 9)</code> forces readers to look up what <code>true</code> means; <code>shift_pay(420, weekend: true, deliveries: 9)</code> says it. Ruby checks them too: a misspelled <code>weeknd: true</code> raises <code>ArgumentError: unknown keyword: :weeknd</code>.</p>\n<p>The endless method syntax <code>def f(x) = expr</code> (Ruby 3.0) is handy for one-liners; use a full <code>def ... end</code> for anything longer.</p>",
"terms": [
[
"keyword argument",
"A named argument like hours: 6."
],
[
"default argument",
"A parameter value used when the caller omits it."
],
[
"splat parameter",
"*args, collecting extra arguments into an array."
],
[
"implicit return",
"A method returns its last expression."
],
[
"endless method",
"def name(args) = expression."
]
],
"mistakes": [
"Boolean positional arguments.",
"Unnecessary return statements.",
"Returning several values without destructuring."
],
"recap": [
"def name(a, b = 1, *rest, key:, opt: 2, **kw).",
"Implicit return.",
"? and ! naming.",
"Return arrays, destructure them."
],
"qs": [
{
"q": "What's printed?",
"w": "The default is used only when b is omitted.",
"p": 1,
"c": "def f(a, b = 10) = a + b\nputs \"#{f(1)} #{f(1, 2)}\"",
"a": "11 3"
},
{
"q": "What's printed?",
"w": "The splat can be empty.",
"p": 1,
"c": "def g(*xs) = xs.length\nputs \"#{g} #{g(1, 2, 3)}\"",
"a": "0 3"
},
{
"q": "What's printed?",
"w": "y defaults to 5.",
"p": 1,
"c": "def h(x:, y: 5) = x * y\nputs h(x: 2)",
"a": "10"
},
{
"q": "What happens when you misspell a keyword argument in a call?",
"w": "Ruby checks keywords.",
"o": [
"An ArgumentError for the unknown keyword",
"It's silently ignored",
"It becomes a positional argument"
],
"a": 0
},
{
"q": "What's printed?",
"w": "9 - 2.",
"p": 1,
"c": "def mm(list) = [list.min, list.max]\nlo, hi = mm([4, 2, 9])\nputs hi - lo",
"a": "7"
},
{
"q": "What does a method return without an explicit return?",
"w": "Implicit return.",
"o": [
"The value of its last expression",
"nil",
"self"
],
"a": 0
}
],
"exOut": "349\n1047\n1459\n1460\n4135\n300\n0\n1..9\nOATS size=large organic=true\ntrue\nArgumentError: wrong number of arguments (given 0, expected 1..2)"
},
{
"t": "Blocks, procs and lambdas",
"m": 14,
"b": "<p>Any method can take a <strong>block</strong> and call it with <code>yield</code>:</p>\n<pre><code>def with_receipt\n  puts \"--- receipt ---\"\n  yield                         # run the caller's block\n  puts \"---------------\"\nend\nwith_receipt { puts \"OATS x2\" }\n\ndef each_line_total(lines)\n  return enum_for(:each_line_total, lines) unless block_given?\n  lines.each { |sku, qty, cents| yield sku, qty * cents }\nend</code></pre>\n<p>Blocks can be captured as objects. <strong>Lambdas</strong> and <strong>procs</strong> are callable values that close over variables:</p>\n<pre><code>discount = -&gt;(cents, percent) { cents - (cents * percent + 50) / 100 }   # a lambda\ndiscount.(1999, 10)   # or discount.call(...) or discount[...]\ndef run(&amp;block) = block.call   # &amp;block turns the block into a Proc\ntaxed = method(:tax_on)        # a method as a callable object</code></pre>\n<ul><li>Closures capture variables by reference: a lambda sees later changes to captured variables, and can change them.</li><li>Lambdas check their argument count and <code>return</code> returns from the lambda; procs are lenient and <code>return</code> returns from the enclosing method.</li><li>A hash of lambdas is a dispatch table (this level's project).</li></ul>",
"ex": "def with_receipt\n  puts \"--- receipt ---\"\n  yield\n  puts \"---------------\"\nend\n\ndef each_line_total(lines)\n  return enum_for(:each_line_total, lines) unless block_given?\n  lines.each { |sku, qty, cents| yield sku, qty * cents }\nend\n\nwith_receipt { puts \"OATS x2\" }\nlines = [[\"OATS\", 2, 349], [\"TEA\", 1, 450]]\neach_line_total(lines) { |sku, total| puts \"#{sku} #{total}\" }\nputs each_line_total(lines).map { |_, t| t }.sum\ndiscount = ->(cents, percent) { cents - (cents * percent + 50) / 100 }\nputs discount.(1999, 10), discount.call(1999, 25)\nrate = 725\ntax = ->(c) { (c * rate + 5000) / 10_000 }\nrate = 1000\nputs \"lambda sees the new rate: #{tax.(2000)}\"\ncount = 0\ninc = -> { count += 1 }\n3.times { inc.() }\nputs \"count #{count}\"\ndef make_counter\n  n = 0\n  -> { n += 1 }\nend\nc = make_counter\nc.()\nputs \"counter #{c.()}\"\npr = proc { |a, b| \"#{a.inspect} #{b.inspect}\" }\nputs pr.call(1), pr.call(1, 2, 3)\nbegin\n  ->(a, b) { a }.call(1)\nrescue ArgumentError\n  puts \"lambdas check arity\"\nend\nhandlers = { \"add\" => ->(a, b) { a + b }, \"mul\" => ->(a, b) { a * b } }\nhandlers.each { |name, h| puts \"#{name} #{h.(6, 7)}\" }",
"task": "<p>Write <code>discounter(percent)</code> returning a lambda that takes cents and returns <code>cents - (cents * percent + 50) / 100</code>; create <code>ten_off</code> and <code>quarter_off</code> and print both applied to 1999 (<code>1799 1499</code>). Then write a method <code>timed_steps</code> that yields each of the steps <code>\"scan OATS\"</code> and <code>\"pay\"</code> to its block with a 1-based number, collecting the block's return values; print them joined with <code>, </code>: <code>1. SCAN OATS, 2. PAY</code>.</p>",
"st": "",
"ck": "assert(/->\\s*\\(|lambda/.test(code), \"Return a lambda.\");\nassert(/yield/.test(code), \"Use yield in timed_steps.\");\nassert(out.trim() === \"1799 1499\\n1. SCAN OATS, 2. PAY\", \"Check both lines.\");",
"h": "def timed_steps = [\"scan OATS\", \"pay\"].each_with_index.map { |s, i| yield s, i + 1 }",
"s": "def discounter(percent)\n  ->(cents) { cents - (cents * percent + 50) / 100 }\nend\n\ndef timed_steps\n  [\"scan OATS\", \"pay\"].each_with_index.map { |step, i| yield step, i + 1 }\nend\n\nten_off = discounter(10)\nquarter_off = discounter(25)\nputs \"#{ten_off.(1999)} #{quarter_off.(1999)}\"\nputs timed_steps { |step, n| \"#{n}. #{step.upcase}\" }.join(\", \")",
"deeper": "<p>Ruby closures capture variables, not values: the example's lambda saw <code>rate</code> change from 725 to 1000. That's the opposite of PHP's <code>use ($x)</code>, which copies, and the same as JavaScript. If you need a snapshot, copy the value into a local variable that nothing else changes.</p>\n<p><code>yield</code> returns whatever the block evaluates to, which is how <code>map</code>, <code>select</code> and <code>sort_by</code> work: they're ordinary Ruby methods that yield and use the block's answers.</p>",
"terms": [
[
"yield",
"Calls the block passed to the current method."
],
[
"block_given?",
"True if the caller passed a block."
],
[
"lambda",
"A strict callable object created with -> or lambda."
],
[
"proc",
"A lenient callable object created with proc or Proc.new."
],
[
"closure",
"A function that captures variables from its surroundings."
]
],
"mistakes": [
"Expecting closures to copy values.",
"Calling yield without a block (LocalJumpError).",
"Using procs where lambda strictness would catch bugs."
],
"recap": [
"def m; yield x; end and m { |x| ... }.",
">(a) { } and .call / .().",
"&block parameters.",
"Hashes of lambdas for dispatch."
],
"qs": [
{
"q": "What's printed?",
"w": "yield returns the block's value.",
"p": 1,
"c": "def twice = [yield(1), yield(2)]\np twice { |x| x * 10 }",
"a": "[10, 20]"
},
{
"q": "What's printed?",
"w": "Closures see later changes.",
"p": 1,
"c": "x = 1\nf = -> { x }\nx = 2\nputs f.()",
"a": "2"
},
{
"q": "What's printed?",
"w": "& turns the lambda into a block.",
"p": 1,
"c": "sq = ->(n) { n * n }\np [1, 2, 3].map(&sq)",
"a": "[1, 4, 9]"
},
{
"q": "What's the difference between a lambda and a proc on argument count?",
"w": "Lambdas are strict.",
"o": [
"A lambda raises on the wrong number of arguments; a proc ignores extras and fills missing ones with nil",
"There's no difference",
"Procs are stricter"
],
"a": 0
},
{
"q": "What's printed?",
"w": "No block passed.",
"p": 1,
"c": "def m = block_given? ? \"block\" : \"none\"\nputs m",
"a": "none"
},
{
"q": "Which keyword calls the block passed to a method?",
"w": "Or block.call with &block.",
"o": [
"yield",
"call",
"block"
],
"a": 0
}
],
"exOut": "--- receipt ---\nOATS x2\n---------------\nOATS 698\nTEA 450\n1148\n1799\n1499\nlambda sees the new rate: 200\ncount 3\ncounter 2\n1 nil\n1 2\nlambdas check arity\nadd 13\nmul 42"
},
{
"t": "Objects, references and freezing",
"m": 12,
"b": "<p>Every Ruby variable holds a <strong>reference</strong> to an object. Assignment and method arguments share the object; they never copy it:</p>\n<pre><code>a = [1, 2]\nb = a                 # same array\nb &lt;&lt; 3                # a is [1, 2, 3] too\nc = a.dup             # a shallow copy\na.equal?(b)           # true: same object (compare object_id)\na == c                # true: equal contents\n\ndef add_item(cart, sku) = cart &lt;&lt; sku     # mutates the caller's array!\ndef with_item(cart, sku) = cart + [sku]   # returns a new array\n\nSTATUSES = %w[open shipped].freeze        # can't be modified\nSTATUSES.frozen?                          # true</code></pre>\n<ul><li>Methods that mutate (<code>&lt;&lt;</code>, <code>push</code>, <code>!</code> methods, <code>[]=</code>) affect every reference; methods that return new objects (<code>+</code>, <code>map</code>, <code>sort</code>) don't.</li><li><code>dup</code> and <code>clone</code> are <strong>shallow</strong>: nested arrays are still shared. Deep copies need care (or <code>Marshal.load(Marshal.dump(x))</code>).</li><li><code>freeze</code> is also shallow: a frozen array's elements can still be mutated unless frozen themselves.</li><li>Integers, symbols, nil, true and false are immutable, so sharing them is always safe.</li></ul>",
"ex": "a = [1, 2]\nb = a\nb << 3\np a\nc = a.dup\nc << 4\np a, c\nputs a.equal?(b), a.equal?(c), a == [1, 2, 3]\ndef add_item(cart, sku) = cart << sku\ndef with_item(cart, sku) = cart + [sku]\ncart = [\"BAG\"]\nwith_item(cart, \"OATS\")\np cart\nadd_item(cart, \"OATS\")\np cart\nSTATUSES = %w[open shipped].freeze\nbegin\n  STATUSES << \"lost\"\nrescue FrozenError => e\n  puts \"FrozenError: can't modify frozen #{e.receiver.class}\"\nend\nSTATUSES.first << \"!\"\np STATUSES\nnested = [[1], [2]]\ncopy = nested.dup\ncopy[0] << 99\np nested",
"task": "<p>Write <code>restock(stock, sku, qty)</code> that returns an updated <strong>copy</strong> of a stock hash (<code>stock.merge(sku =&gt; ...)</code>), and <code>sell!(stock, sku, qty)</code> that changes the hash in place and returns true, or returns false without changing anything when short. Starting from <code>stock = { \"OATS\" =&gt; 4 }</code>: call <code>restock</code> without using its result and print OATS (<code>4</code>); assign the result and print (<code>10</code>); sell 7 (<code>ok 3</code>); sell 5 (<code>refused 3</code>). Finally freeze <code>REORDER = { \"OATS\" =&gt; 5 }.freeze</code> and show that assigning a key raises <code>FrozenError</code>: print <code>frozen</code>.</p>",
"st": "stock = { \"OATS\" => 4 }",
"ck": "assert(/def\\s+restock/.test(code) && /merge/.test(code), \"restock returns a copy with merge.\");\nassert(/def\\s+sell!/.test(code), \"Name the mutating method sell!.\");\nassert(/FrozenError/.test(code), \"Rescue FrozenError.\");\nassert(out.trim() === \"4\\n10\\nok 3\\nrefused 3\\nfrozen\", \"Check the five lines.\");",
"h": "def sell!(stock, sku, qty) = (stock.fetch(sku, 0) >= qty) && (stock[sku] -= qty; true)",
"s": "stock = { \"OATS\" => 4 }\n\ndef restock(stock, sku, qty)\n  stock.merge(sku => stock.fetch(sku, 0) + qty)\nend\n\ndef sell!(stock, sku, qty)\n  return false if stock.fetch(sku, 0) < qty\n  stock[sku] -= qty\n  true\nend\n\nrestock(stock, \"OATS\", 6)\nputs stock[\"OATS\"]\nstock = restock(stock, \"OATS\", 6)\nputs stock[\"OATS\"]\nputs \"#{sell!(stock, \"OATS\", 7) ? \"ok\" : \"refused\"} #{stock[\"OATS\"]}\"\nputs \"#{sell!(stock, \"OATS\", 5) ? \"ok\" : \"refused\"} #{stock[\"OATS\"]}\"\nREORDER = { \"OATS\" => 5 }.freeze\nbegin\n  REORDER[\"TEA\"] = 2\nrescue FrozenError\n  puts \"frozen\"\nend",
"deeper": "<p>Ruby shares objects like JavaScript, Python and Java (and unlike PHP's copy-on-assign arrays or Go's value structs). The <code>!</code> naming convention is how Ruby code signals \"this changes something you passed in\", which is why the mutating method is <code>sell!</code>.</p>\n<p>Freezing constants is a cheap safety net: <code>STATUSES = %w[...].freeze</code> means no code anywhere can accidentally add a status. The example also shows freeze's shallowness: the string inside the frozen array could still be changed.</p>",
"terms": [
[
"reference",
"A variable's pointer to an object."
],
[
"dup / clone",
"Shallow copies of an object."
],
[
"freeze",
"Makes an object immutable (shallowly)."
],
[
"equal?",
"True if two references point to the same object."
],
[
"FrozenError",
"Raised when modifying a frozen object."
]
],
"mistakes": [
"Mutating method arguments unexpectedly.",
"Assuming dup copies nested objects.",
"Assuming freeze is deep."
],
"recap": [
"Assignment shares objects.",
"Mutating vs new-object methods.",
"dup for shallow copies.",
"freeze constants."
],
"qs": [
{
"q": "What's printed?",
"w": "Shared array.",
"p": 1,
"c": "a = [1]\nb = a\nb << 2\nputs a.length",
"a": "2"
},
{
"q": "What's printed?",
"w": "dup made a copy.",
"p": 1,
"c": "a = [1]\nb = a.dup\nb << 2\nputs a.length",
"a": "1"
},
{
"q": "What's printed?",
"w": "+ returns a new array.",
"p": 1,
"c": "def f(list) = list + [9]\nx = [1]\nf(x)\nputs x.length",
"a": "1"
},
{
"q": "What's printed?",
"w": "upcase returns a new string, so freezing doesn't stop it.",
"p": 1,
"c": "s = \"hi\".freeze\nputs \"#{s.frozen?} #{s.upcase}\"",
"a": "true HI"
},
{
"q": "Is dup a deep copy?",
"w": "Shallow.",
"o": [
"No, nested objects are still shared",
"Yes"
],
"a": 0
},
{
"q": "Which error is raised when you modify a frozen object?",
"w": "e.g. appending to a frozen array.",
"o": [
"FrozenError",
"TypeError",
"RuntimeError only in old Rubies"
],
"a": 0
}
],
"exOut": "[1, 2, 3]\n[1, 2, 3]\n[1, 2, 3, 4]\ntrue\nfalse\ntrue\n[\"BAG\"]\n[\"BAG\", \"OATS\"]\nFrozenError: can't modify frozen Array\n[\"open!\", \"shipped\"]\n[[1, 99], [2]]"
},
{
"t": "Level project: an inventory tracker",
"m": 35,
"project": true,
"b": "<p>The stockroom tracker from the other courses, in Ruby. Each log line is <code>EVENT SKU QTY</code>: <code>recv</code>, <code>sell</code>, <code>adjust</code> (signed) or <code>count</code> (a recount). Requirements:</p>\n<ul><li>Stock and units sold in hashes with <code>Hash.new(0)</code>.</li><li>A dispatch table: a frozen hash of lambdas <code>\"recv\" =&gt; -&gt;(sku, qty) { ... }</code>, each returning an error message string or <code>nil</code>. Selling more than on hand is an error and changes nothing.</li><li>Validate quantities with <code>Integer(text, 10, exception: false)</code> (adjust may be negative). Errors print as <code>line N: message</code> and processing continues.</li><li>Report SKUs sorted with <code>LOW</code> under 5, the top 2 sellers with <code>sort_by { |sku, n| [-n, sku] }</code>, and the error count.</li></ul>\n<pre><code>line 4: sell RICE 9: only 6 on hand\nline 7: unknown event \"restock\"\nline 9: bad quantity \"two\"\nMILK 3 LOW\nOATS 14\nRICE 6\nTEA 2 LOW\ntop sellers: OATS 8, MILK 7\n3 errors</code></pre>",
"ex": "stock = Hash.new(0)\nhandlers = {\n  \"recv\" => ->(sku, qty) { stock[sku] += qty; nil },\n  \"sell\" => ->(sku, qty) {\n    have = stock[sku]\n    next \"only #{have} on hand\" if have < qty\n    stock[sku] -= qty\n    nil\n  },\n}.freeze\np handlers[\"recv\"].(\"OATS\", 5), handlers[\"sell\"].(\"OATS\", 9)\nputs stock[\"OATS\"]",
"task": "<p>Implement the tracker for the log in the starter so the report matches. (Inside a lambda, <code>next value</code> or <code>return value</code> leaves it early with that value.)</p>",
"st": "EVENTS = <<~LOG\n  recv OATS 20\n  recv RICE 6\n  recv MILK 10\n  sell RICE 9\n  sell OATS 8\n  sell MILK 7\n  restock TEA 4\n  recv TEA 6\n  sell TEA two\n  count TEA 2\n  adjust OATS 2\nLOG",
"ck": "assert(/->\\s*\\(/.test(code) && /\\.freeze/.test(code), \"Dispatch through a frozen hash of lambdas.\");\nassert(/sort_by\\s*\\{[^}]*\\[\\s*-/.test(code), \"Rank sellers with sort_by and [-n, sku].\");\nassert(out.trim() === \"line 4: sell RICE 9: only 6 on hand\\nline 7: unknown event \\\"restock\\\"\\nline 9: bad quantity \\\"two\\\"\\nMILK 3 LOW\\nOATS 14\\nRICE 6\\nTEA 2 LOW\\ntop sellers: OATS 8, MILK 7\\n3 errors\", \"Check the report line by line.\");",
"h": "EVENTS.each_line(chomp: true).with_index(1) do |line, n| event, sku, qty_text = line.split ... end",
"s": "EVENTS = <<~LOG\n  recv OATS 20\n  recv RICE 6\n  recv MILK 10\n  sell RICE 9\n  sell OATS 8\n  sell MILK 7\n  restock TEA 4\n  recv TEA 6\n  sell TEA two\n  count TEA 2\n  adjust OATS 2\nLOG\n\nREORDER_POINT = 5\nstock = Hash.new(0)\nsold = Hash.new(0)\n\nhandlers = {\n  \"recv\" => ->(sku, qty) { stock[sku] += qty; nil },\n  \"sell\" => ->(sku, qty) {\n    have = stock[sku]\n    next \"only #{have} on hand\" if have < qty\n    stock[sku] -= qty\n    sold[sku] += qty\n    nil\n  },\n  \"adjust\" => ->(sku, qty) { stock[sku] += qty; nil },\n  \"count\" => ->(sku, qty) { stock[sku] = qty; nil },\n}.freeze\n\nerrors = 0\nEVENTS.each_line(chomp: true).with_index(1) do |line, n|\n  event, sku, qty_text = line.split\n  handler = handlers[event]\n  unless handler\n    puts \"line #{n}: unknown event \\\"#{event}\\\"\"\n    errors += 1\n    next\n  end\n  qty = Integer(qty_text, 10, exception: false)\n  if qty.nil?\n    puts \"line #{n}: bad quantity \\\"#{qty_text}\\\"\"\n    errors += 1\n    next\n  end\n  if (err = handler.(sku, qty))\n    puts \"line #{n}: #{line}: #{err}\"\n    errors += 1\n  end\nend\n\nstock.sort.each do |sku, qty|\n  puts \"#{sku} #{qty}#{qty < REORDER_POINT ? \" LOW\" : \"\"}\"\nend\ntop = sold.sort_by { |sku, n| [-n, sku] }.first(2).map { |sku, n| \"#{sku} #{n}\" }\nputs \"top sellers: #{top.join(\", \")}\"\nputs \"#{errors} errors\"",
"deeper": "<p>Compare the dispatch tables across the courses: Go's map of funcs, Rust's boxed closures, PHP's closures with <code>use (&amp;$stock)</code>, bash's <code>declare -F</code>, and Ruby's hash of lambdas. Ruby needs no reference syntax: closures capture the <code>stock</code> variable itself, so all handlers share it automatically.</p>\n<p><code>each_line(...).with_index(1)</code> chains an enumerator: <code>with_index(1)</code> numbers lines from 1, which is exactly what error messages need.</p>",
"terms": [
[
"dispatch table",
"A hash mapping names to callables."
],
[
"with_index(offset)",
"Adds an index starting at offset to an enumerator."
],
[
"next (in a lambda)",
"Returns a value from the lambda early."
]
],
"mistakes": [
"to_i turning \"two\" into 0.",
"Unsorted hash output where order was required.",
"Lambdas returning the value of the last assignment by accident (end with nil)."
],
"recap": [
"Hash.new(0) for counts.",
"Hash of lambdas, frozen.",
"Integer(..., exception: false) to validate.",
"sort_by [-n, sku] and first(2)."
],
"mac": "<p>On your Mac, read events from a file with <code>File.foreach(\"events.txt\", chomp: true).with_index(1)</code> and add a <code>return</code> event (customer returns add stock back): one new lambda.</p>",
"qs": [
{
"q": "How much OATS stock is left after recv 20, sell 8 and adjust 2?",
"w": "20 - 8 + 2.",
"a": "14"
},
{
"q": "Why do the handlers share stock without any special syntax?",
"w": "Closures by reference.",
"o": [
"Ruby closures capture the variable itself",
"stock is a global",
"Hashes are always shared"
],
"a": 0
},
{
"q": "What's TEA's stock after recv 6 and count 2?",
"w": "count replaces.",
"a": "2"
},
{
"q": "Why does each handler end with nil?",
"w": "Errors are strings; success is nil.",
"o": [
"So the lambda returns nil (no error) rather than the last assignment's value",
"Lambdas must return nil",
"To free memory"
],
"a": 0
},
{
"q": "What does with_index(1) do?",
"w": "Offset for the index.",
"o": [
"Numbers the lines starting from 1",
"Skips the first line",
"Starts reading at line 1"
],
"a": 0
},
{
"q": "How is the tie between equal units broken in top sellers?",
"w": "[-n, sku].",
"o": [
"By SKU, the second element of the sort key",
"By insertion order",
"Randomly"
],
"a": 0
}
],
"exOut": "nil\n\"only 5 on hand\"\n5"
}
],
"predict": [
{
"c": "a = [3, 1, 2]\nb = a.sort\nputs \"#{a.join} #{b.join}\"",
"o": [
"312 123",
"123 123"
],
"a": "312 123",
"why": "sort returns a new array."
},
{
"c": "p [1, 2, 3, 4].select(&:even?).map { |x| x * 10 }",
"o": [
"[20, 40]",
"[10, 30]"
],
"a": "[20, 40]",
"why": "Filter, then transform."
},
{
"c": "x = 10\nf = -> { x + 1 }\nx = 20\nputs f.()",
"o": [
"21",
"11"
],
"a": "21",
"why": "Closures see the current value."
},
{
"c": "h = { \"b\" => 1, \"a\" => 2 }\nh[\"c\"] = 0\nputs h.keys.join(\",\")",
"o": [
"b,a,c",
"a,b,c"
],
"a": "b,a,c",
"why": "Insertion order."
},
{
"c": "def f(list) = list << \"X\"\norig = %w[a b]\nf(orig)\nputs orig.length",
"o": [
"3",
"2"
],
"a": "3",
"why": "<< mutates the shared array."
},
{
"c": "p %w[a b].zip([1, 2]).to_h.values",
"o": [
"[1, 2]",
"[\"a\", \"b\"]"
],
"a": "[1, 2]",
"why": "zip pairs, to_h builds a hash."
},
{
"c": "puts \"banana\".chars.tally.max_by { |_, n| n }.first",
"o": [
"a",
"n"
],
"a": "a",
"why": "a appears 3 times."
},
{
"c": "def g(n = 5, *rest) = n + rest.length\nputs \"#{g} #{g(1, 2, 3)}\"",
"o": [
"5 3",
"5 6"
],
"a": "5 3",
"why": "The default, then 1 plus two extras."
},
{
"c": "puts [5, 3, 8].minmax.join(\"-\")",
"o": [
"3-8",
"5-8"
],
"a": "3-8",
"why": "Minimum and maximum."
},
{
"c": "c = Hash.new(0)\nc[:x] += 1\nputs \"#{c.length} #{c[:y]}\"",
"o": [
"1 0",
"2 0"
],
"a": "1 0",
"why": "Reading a default doesn't add a key."
}
],
"bugs": [
{
"c": "prices = [349, 899, 120]\nsorted = prices.sort!.reverse!\nputs prices.first",
"o": "349",
"tip": "sort! and reverse! modify prices itself, so the original order is lost. Use the non-! versions for a sorted copy.",
"fix": "prices = [349, 899, 120]\nsorted = prices.sort.reverse\nputs prices.first"
},
{
"c": "lists = Hash.new([])\nlists[:east] << \"ord-1\"\nlists[:west] << \"ord-2\"\nputs lists[:east].length",
"o": "1",
"tip": "Hash.new([]) shares one default array between all keys (and never stores it). Use the block form.",
"fix": "lists = Hash.new { |h, k| h[k] = [] }\nlists[:east] << \"ord-1\"\nlists[:west] << \"ord-2\"\nputs lists[:east].length"
},
{
"c": "order = { \"id\" => \"ord-1\", \"total\" => 1250 }\nputs order[:total] || \"missing\"",
"o": "1250",
"tip": "The keys are strings, but the lookup uses a symbol. Use the same key type.",
"fix": "order = { \"id\" => \"ord-1\", \"total\" => 1250 }\nputs order[\"total\"] || \"missing\""
},
{
"c": "def add_fee(order)\n  order.merge(\"total\" => order[\"total\"] + 299)\nend\n\norder = { \"total\" => 1000 }\nadd_fee(order)\nputs order[\"total\"]",
"o": "1299",
"tip": "merge returns a new hash, which is discarded. Assign the result.",
"fix": "def add_fee(order)\n  order.merge(\"total\" => order[\"total\"] + 299)\nend\n\norder = { \"total\" => 1000 }\norder = add_fee(order)\nputs order[\"total\"]"
},
{
"c": "sold = { \"TEA\" => 4, \"OATS\" => 8, \"MILK\" => 8 }\nputs sold.sort_by { |sku, n| [n, sku] }.first.first",
"o": "MILK",
"tip": "The key sorts units ascending, so the lowest seller comes first. Negate the units.",
"fix": "sold = { \"TEA\" => 4, \"OATS\" => 8, \"MILK\" => 8 }\nputs sold.sort_by { |sku, n| [-n, sku] }.first.first"
},
{
"c": "total = [450, 875, 300].each { |t| t * 2 }\nputs total.sum",
"o": "3250",
"tip": "each returns the original array, not the block's results. Use map.",
"fix": "total = [450, 875, 300].map { |t| t * 2 }\nputs total.sum"
},
{
"c": "template = %w[BAG]\nmine = template\nmine << \"OATS\"\nputs template.length",
"o": "1",
"tip": "mine and template are the same array. Copy it with dup.",
"fix": "template = %w[BAG]\nmine = template.dup\nmine << \"OATS\"\nputs template.length"
},
{
"c": "a = \"two\".to_i\nb = \"0\".to_i\nputs \"#{a.zero? ? \"bad\" : a} / #{b.zero? ? \"bad\" : b}\"",
"o": "bad / 0",
"tip": "to_i can't tell \"two\" from a real \"0\". Use Integer(..., exception: false) and check for nil.",
"fix": "a = Integer(\"two\", 10, exception: false)\nb = Integer(\"0\", 10, exception: false)\nputs \"#{a.nil? ? \"bad\" : a} / #{b.nil? ? \"bad\" : b}\""
}
]
});
