/* generated from course-src/ruby/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Files, formats and streams",
"blurb": "Working with data on disk: reading and writing files with blocks, paths and temporary directories, CSV with headers, JSON in and out with validation, YAML configuration loaded safely, enumerators and lazy streams for big inputs, and atomic, locked writes for safe persistence, ending with a CSV sales report.",
"lessons": [
{
"t": "Reading and writing files",
"m": 14,
"b": "<p>Ruby's file API favours blocks, which close files automatically:</p>\n<pre><code>File.write(path, \"scan OATS\\n\")                  # write (replace)\nFile.write(path, \"pay\\n\", mode: \"a\")              # append\nFile.read(path)                                   # whole file as a String\nFile.readlines(path, chomp: true)                 # array of lines\nFile.foreach(path, chomp: true) { |line| ... }    # one line at a time (big files)\nFile.open(path, \"w\") { |f| f.puts \"a\"; f.print \"b\" }   # handle closed after the block\n\nFile.exist?(path) ; File.size(path) ; File.basename(path, \".csv\") ; File.extname(path)\nFile.join(__dir__, \"data\", \"orders.csv\")          # build paths; __dir__ = this file's folder\nrequire \"tmpdir\" ; Dir.mktmpdir { |dir| ... }     # temp directory, removed after the block\nDir.glob(File.join(dir, \"*.csv\")).sort            # files matching a pattern</code></pre>\n<ul><li>Modes: <code>\"r\"</code> read, <code>\"w\"</code> write/truncate, <code>\"a\"</code> append, <code>\"r+\"</code> read and write.</li><li>Missing files raise <code>Errno::ENOENT</code>; rescue it where a missing file is expected.</li><li><code>Pathname</code> (<code>require \"pathname\"</code>) gives an object-oriented API: <code>Pathname(dir) / \"data\" / \"x.csv\"</code>.</li><li>Build paths from <code>__dir__</code>, not the current directory.</li></ul>",
"ex": "require \"tmpdir\"\nrequire \"pathname\"\n\nDir.mktmpdir do |dir|\n  path = File.join(dir, \"notes.txt\")\n  File.write(path, \"scan OATS\\n\")\n  File.write(path, \"scan TEA\\npay\\n\", mode: \"a\")\n  puts File.size(path), File.readlines(path, chomp: true).join(\"|\")\n  File.foreach(path, chomp: true).with_index(1) { |line, n| puts \"#{n}: #{line}\" }\n  File.open(File.join(dir, \"report.txt\"), \"w\") do |f|\n    f.puts \"header\"\n    f.print \"no newline\"\n  end\n  puts File.read(File.join(dir, \"report.txt\")).lines.length\n  puts Dir.glob(File.join(dir, \"*.txt\")).map { File.basename(_1) }.sort.join(\" \")\n  puts File.basename(\"/var/data/report-2026-11.json\", \".json\"), File.extname(\"a.tar.gz\")\n  puts (Pathname(dir) / \"sub\" / \"x.csv\").basename\n  begin\n    File.read(File.join(dir, \"missing.txt\"))\n  rescue Errno::ENOENT\n    puts \"missing file: Errno::ENOENT\"\n  end\nend",
"task": "<p>In a <code>Dir.mktmpdir</code> block, write a shift log by appending three lines (<code>Mon 510</code>, <code>Tue 540</code>, <code>Thu 615</code>) with <code>mode: \"a\"</code>, then read it back with <code>File.foreach</code>, summing the minutes. Print <code>3 shifts, 1665 minutes</code>, then delete the file with <code>File.delete</code> and print <code>deleted: yes</code> using <code>File.exist?</code>.</p>",
"st": "require \"tmpdir\"",
"ck": "assert(/Dir\\.mktmpdir/.test(code) && /mode:\\s*\"a\"/.test(code), \"Append inside Dir.mktmpdir.\");\nassert(/File\\.foreach/.test(code), \"Read with File.foreach.\");\nassert(/File\\.delete/.test(code), \"Delete with File.delete.\");\nassert(out.trim() === \"3 shifts, 1665 minutes\\ndeleted: yes\", \"Check both lines.\");",
"h": "File.foreach(path, chomp: true) { |line| count += 1; total += line.split.last.to_i }",
"s": "require \"tmpdir\"\n\nDir.mktmpdir do |dir|\n  path = File.join(dir, \"shifts.log\")\n  [\"Mon 510\", \"Tue 540\", \"Thu 615\"].each { |entry| File.write(path, \"#{entry}\\n\", mode: \"a\") }\n  count = 0\n  total = 0\n  File.foreach(path, chomp: true) do |line|\n    count += 1\n    total += Integer(line.split.last, 10)\n  end\n  puts \"#{count} shifts, #{total} minutes\"\n  File.delete(path)\n  puts \"deleted: #{File.exist?(path) ? \"no\" : \"yes\"}\"\nend",
"deeper": "<p>The block forms (<code>File.open { }</code>, <code>Dir.mktmpdir { }</code>) are Ruby's version of Level 4's \"yield, then clean up in ensure\": the file is closed and the temp directory removed even if the block raises.</p>\n<p><code>File.foreach</code> reads lazily, one line at a time, so it handles multi-gigabyte logs; <code>File.read</code> and <code>readlines</code> load everything into memory.</p>",
"terms": [
[
"File.write / File.read",
"Write or read a whole file in one call."
],
[
"File.foreach",
"Iterates a file line by line."
],
[
"Dir.mktmpdir",
"Creates a temporary directory, removed after the block."
],
[
"__dir__",
"The directory of the current source file."
],
[
"Errno",
"ENOENT :: The error for a missing file."
]
],
"mistakes": [
"Opening files without a block and forgetting to close them.",
"Paths relative to the current directory.",
"readlines on huge files."
],
"recap": [
"File.write/read, readlines(chomp:), foreach.",
"File.open with a block.",
"File.join, __dir__, Dir.mktmpdir.",
"Rescue Errno::ENOENT when appropriate."
],
"qs": [
{
"q": "Which mode appends to a file?",
"w": "\"w\" truncates.",
"o": [
"\"a\"",
"\"w\"",
"\"r+\""
],
"a": 0
},
{
"q": "What's printed?",
"w": "Without mode: \"a\" the file is replaced.",
"p": 1,
"c": "require \"tmpdir\"\nDir.mktmpdir do |d|\n  f = File.join(d, \"x\")\n  File.write(f, \"ab\")\n  File.write(f, \"cd\")\n  puts File.read(f)\nend",
"a": "cd"
},
{
"q": "What's printed?",
"w": "The last extension, with the dot.",
"p": 1,
"c": "puts File.extname(\"orders.2026.csv\")",
"a": ".csv"
},
{
"q": "What's printed?",
"w": "The suffix is removed.",
"p": 1,
"c": "puts File.basename(\"/a/b/report.json\", \".json\")",
"a": "report"
},
{
"q": "Which method reads a file one line at a time?",
"w": "Lazy and memory-friendly.",
"a": "File.foreach"
},
{
"q": "What happens to a Dir.mktmpdir directory after its block?",
"w": "Automatic cleanup.",
"o": [
"It's deleted with everything in it",
"It's kept for later",
"It's moved to the Trash"
],
"a": 0
}
],
"exOut": "23\nscan OATS|scan TEA|pay\n1: scan OATS\n2: scan TEA\n3: pay\n2\nnotes.txt report.txt\nreport-2026-11\n.gz\nx.csv\nmissing file: Errno::ENOENT"
},
{
"t": "CSV",
"m": 14,
"b": "<p>Ruby's <code>csv</code> library handles quoting, headers and conversion (it's a default gem in Ruby 3.3 and a bundled gem from 3.4, installed with Homebrew's Ruby either way):</p>\n<pre><code>require \"csv\"\ntable = CSV.parse(text, headers: true)            # rows as CSV::Row, accessed by header name\ntable.each { |row| row[\"sku\"] ; row[\"qty\"] }      # values are Strings\nCSV.foreach(path, headers: true) { |row| ... }   # stream from a file\nCSV.parse_line('a,\"b,c\",d')                        # [\"a\", \"b,c\", \"d\"]\n\nout = CSV.generate do |csv|                       # writing: quoting handled for you\n  csv &lt;&lt; %w[driver deliveries note]\n  csv &lt;&lt; [\"Ana\", 14, \"top, 12+\"]\nend</code></pre>\n<ul><li>Never <code>split(\",\")</code> a CSV line: quoted fields can contain commas, quotes and newlines.</li><li><code>headers: true</code> maps columns by name, so reordered columns don't break the program.</li><li>Fields are strings: validate and convert (<code>Integer(row[\"qty\"], 10, exception: false)</code>). <code>converters: :numeric</code> converts automatically but silently leaves bad values as strings.</li><li>Row numbers for error messages: <code>with_index(2)</code> (line 1 is the header).</li><li>Excel exports may start with a byte order mark: <code>CSV.read(path, headers: true, encoding: \"bom|utf-8\")</code>.</li></ul>",
"ex": "require \"csv\"\n\ntext = <<~CSV\n  sku,name,cents\n  OATS,\"Oats, rolled \"\"large\"\"\",349\n  TEA,Green tea,450\nCSV\nCSV.parse(text, headers: true).each do |row|\n  puts \"#{row[\"sku\"]} | #{row[\"name\"]} | #{Integer(row[\"cents\"], 10)}\"\nend\np CSV.parse_line('a,\"b,c\",d')\nout = CSV.generate do |csv|\n  csv << %w[driver deliveries note]\n  csv << [\"Ana\", 14, \"top, 12+\"]\n  csv << [\"Ben\", 9, nil]\nend\nputs out\ntable = CSV.parse(\"qty,sku\\n2,OATS\\n\", headers: true)\nputs table.headers.join(\",\"), table.first[\"sku\"]",
"task": "<p>Parse the driver CSV in the starter with <code>CSV.parse(..., headers: true)</code>. Skip rows whose deliveries isn't a whole number (print <code>line 4: bad deliveries \"n/a\"</code>, numbering data rows from 2 with <code>each.with_index(2)</code>). Then print a summary CSV with <code>CSV.generate</code>: header <code>driver,deliveries,note</code> and one row per valid driver, with note <code>\"top, 12+\"</code> for 12 or more deliveries (quoted automatically) and empty otherwise.</p>\n<pre><code>line 4: bad deliveries \"n/a\"\ndriver,deliveries,note\nAna,14,\"top, 12+\"\nBen,9,\nCy,12,\"top, 12+\"</code></pre>",
"st": "require \"csv\"\nTEXT = \"driver,zone,deliveries\\nAna,east,14\\nBen,west,9\\nDee,east,n/a\\nCy,north,12\\n\"",
"ck": "assert(/CSV\\.parse\\([^)]*headers:\\s*true/.test(code), \"Parse with headers: true.\");\nassert(/CSV\\.generate/.test(code), \"Write with CSV.generate.\");\nassert(out.trim() === \"line 4: bad deliveries \\\"n/a\\\"\\ndriver,deliveries,note\\nAna,14,\\\"top, 12+\\\"\\nBen,9,\\nCy,12,\\\"top, 12+\\\"\", \"Check the output.\");",
"h": "n = Integer(row[\"deliveries\"], 10, exception: false); next puts(\"line #{i}: bad deliveries \\\"#{row[\"deliveries\"]}\\\"\") if n.nil?",
"s": "require \"csv\"\nTEXT = \"driver,zone,deliveries\\nAna,east,14\\nBen,west,9\\nDee,east,n/a\\nCy,north,12\\n\"\n\nvalid = []\nCSV.parse(TEXT, headers: true).each.with_index(2) do |row, line|\n  n = Integer(row[\"deliveries\"], 10, exception: false)\n  if n.nil?\n    puts \"line #{line}: bad deliveries \\\"#{row[\"deliveries\"]}\\\"\"\n    next\n  end\n  valid << [row[\"driver\"], n]\nend\nputs(CSV.generate do |csv|\n  csv << %w[driver deliveries note]\n  valid.each { |driver, n| csv << [driver, n, n >= 12 ? \"top, 12+\" : nil] }\nend)",
"deeper": "<p>Same data and output as the PHP CSV lesson. The <code>csv</code> library is one of the gems being moved out of Ruby's default set (to \"bundled gems\") starting with Ruby 3.4: it's still installed, but applications using Bundler must list it in their Gemfile (<code>gem \"csv\"</code>). Level 7 covers Gemfiles.</p>\n<p><code>puts(CSV.generate do ... end)</code> needs the parentheses: without them, <code>do ... end</code> would bind to <code>puts</code>, not to <code>generate</code>.</p>",
"terms": [
[
"CSV",
"Ruby's library for comma-separated values."
],
[
"headers: true",
"Treat the first row as column names."
],
[
"CSV",
"Row :: A row accessible by header name."
],
[
"bundled gem",
"A gem shipped with Ruby but not loaded by default under Bundler."
]
],
"mistakes": [
"split(\",\") on CSV.",
"Fixed column numbers instead of headers.",
"converters: :numeric hiding bad values."
],
"recap": [
"CSV.parse(text, headers: true), CSV.foreach.",
"row[\"name\"].",
"CSV.generate for writing.",
"Validate every field."
],
"qs": [
{
"q": "What's printed?",
"w": "The quoted comma doesn't split.",
"p": 1,
"c": "require \"csv\"\nputs CSV.parse_line('x,\"y,z\",w').length",
"a": "3"
},
{
"q": "What's printed?",
"w": "By header name.",
"p": 1,
"c": "require \"csv\"\nrow = CSV.parse(\"b,a\\n2,1\\n\", headers: true).first\nputs row[\"a\"]",
"a": "1"
},
{
"q": "What's printed?",
"w": "CSV fields are strings.",
"p": 1,
"c": "require \"csv\"\nputs CSV.parse_line(\"7,OATS\").first.class",
"a": "String"
},
{
"q": "Why not split CSV lines on commas?",
"w": "Use the csv library.",
"o": [
"Quoted fields can contain commas and quotes",
"split is too slow",
"split can't handle numbers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Quoting is automatic.",
"p": 1,
"c": "require \"csv\"\nputs CSV.generate_line([\"a\", \"b,c\"])",
"a": "a,\"b,c\""
},
{
"q": "From Ruby 3.4, what must Bundler-managed apps do to use csv?",
"w": "It became a bundled gem.",
"o": [
"List gem \"csv\" in their Gemfile",
"Nothing",
"Install a C extension"
],
"a": 0
}
],
"exOut": "OATS | Oats, rolled \"large\" | 349\nTEA | Green tea | 450\n[\"a\", \"b,c\", \"d\"]\ndriver,deliveries,note\nAna,14,\"top, 12+\"\nBen,9,\nqty,sku\nOATS"
},
{
"t": "JSON",
"m": 14,
"b": "<p>JSON is how Ruby talks to APIs and JavaScript front ends:</p>\n<pre><code>require \"json\"\nJSON.generate({ id: \"ord-1\", total: 1250 })            # compact\nJSON.pretty_generate(data)                             # indented\n{ a: 1 }.to_json ; [1, 2].to_json\ndata = JSON.parse(text)                                # string keys\ndata = JSON.parse(text, symbolize_names: true)         # symbol keys\nJSON.parse(\"{bad\") rescue JSON::ParserError</code></pre>\n<table><tr><th>Ruby</th><th>JSON</th></tr>\n<tr><td>Hash</td><td>object</td></tr><tr><td>Array</td><td>array</td></tr><tr><td>String, Symbol</td><td>string</td></tr><tr><td>Integer, Float</td><td>number</td></tr><tr><td>true/false/nil</td><td>true/false/null</td></tr></table>\n<ul><li>Parsed data is <strong>untrusted</strong>: check types before use. Pattern matching is perfect: <code>case data in { sku: String =&gt; sku, qty: Integer =&gt; qty } then ...</code>.</li><li>Money as integer cents, never floats.</li><li>Your objects can define <code>to_h</code> and <code>to_json(*args) = to_h.to_json(*args)</code> to serialise themselves.</li><li>JSON keys are always strings; symbol keys become strings when generated.</li></ul>",
"ex": "require \"json\"\n\norder = { id: \"ord-1\", customer: \"José\", lines: [{ sku: \"OATS\", qty: 2, cents: 349 }], notes: [] }\nputs JSON.generate(order)\nputs JSON.pretty_generate({ lines: [1, 2] })\ntext = '{\"sku\": \"TEA\", \"qty\": 3, \"tags\": [\"hot\", \"drink\"]}'\na = JSON.parse(text)\ns = JSON.parse(text, symbolize_names: true)\nputs a[\"sku\"], s[:qty], s[:tags].last\ndef line_from(data)\n  case data\n  in { sku: String => sku, qty: Integer => qty } if qty.positive? then [sku, qty]\n  else raise ArgumentError, \"line needs a sku string and a positive int qty\"\n  end\nend\n['{\"sku\":\"OATS\",\"qty\":2}', '{\"sku\":\"OATS\",\"qty\":\"2\"}', '{\"qty\":2}'].each do |input|\n  sku, qty = line_from(JSON.parse(input, symbolize_names: true))\n  puts \"ok #{sku} x#{qty}\"\nrescue ArgumentError\n  puts \"rejected #{input}\"\nend\nbegin\n  JSON.parse('{\"qty\": ')\nrescue JSON::ParserError\n  puts \"JSON::ParserError\"\nend\nPoint = Data.define(:x, :y) do\n  def to_json(*args) = to_h.to_json(*args)\nend\nputs [Point.new(1, 2)].to_json",
"task": "<p>Decode the JSON payload in the starter with <code>symbolize_names: true</code>, validate each stop with pattern matching (<code>id</code> a String and <code>miles</code> a positive Integer or Float; print <code>skip stop 2: bad miles</code> otherwise), and print a summary with <code>JSON.pretty_generate</code>: <code>{ \"stops\": 2, \"miles\": 7.7, \"ids\": [\"s1\", \"s3\"] }</code> with miles from <code>.round(1)</code>.</p>\n<pre><code>skip stop 2: bad miles\n{\n  \"stops\": 2,\n  \"miles\": 7.7,\n  \"ids\": [\n    \"s1\",\n    \"s3\"\n  ]\n}</code></pre>",
"st": "require \"json\"\nPAYLOAD = '{\"route\": \"east\", \"stops\": [{\"id\": \"s1\", \"miles\": 3.2}, {\"id\": \"s2\", \"miles\": \"far\"}, {\"id\": \"s3\", \"miles\": 4.5}]}'",
"ck": "assert(/symbolize_names:\\s*true/.test(code) && /pretty_generate/.test(code), \"Parse with symbolize_names and print with pretty_generate.\");\nassert(/\\bin\\s*\\{/.test(code), \"Validate with pattern matching.\");\nassert(out.trim() === \"skip stop 2: bad miles\\n{\\n  \\\"stops\\\": 2,\\n  \\\"miles\\\": 7.7,\\n  \\\"ids\\\": [\\n    \\\"s1\\\",\\n    \\\"s3\\\"\\n  ]\\n}\", \"Check the output.\");",
"h": "case stop in { id: String => id, miles: Integer | Float => miles } if miles.positive? then ...",
"s": "require \"json\"\nPAYLOAD = '{\"route\": \"east\", \"stops\": [{\"id\": \"s1\", \"miles\": 3.2}, {\"id\": \"s2\", \"miles\": \"far\"}, {\"id\": \"s3\", \"miles\": 4.5}]}'\n\ndata = JSON.parse(PAYLOAD, symbolize_names: true)\nids = []\nmiles = 0.0\ndata[:stops].each.with_index(1) do |stop, n|\n  case stop\n  in { id: String => id, miles: Integer | Float => m } if m.positive?\n    ids << id\n    miles += m\n  else\n    puts \"skip stop #{n}: bad miles\"\n  end\nend\nputs JSON.pretty_generate({ stops: ids.size, miles: miles.round(1), ids: ids })",
"deeper": "<p>Same payload and output as the PHP JSON lesson (Ruby's pretty printer indents by two spaces where PHP uses four). <code>Integer | Float =&gt; m</code> in a pattern means \"either type, bound to m\": pattern matching turns validation of untrusted JSON into a readable shape description.</p>\n<p>The <code>json</code> library is a default gem and very fast (a C extension); for even more speed, the <code>oj</code> gem is popular in large Rails apps.</p>",
"terms": [
[
"JSON.parse / JSON.generate",
"Convert between JSON text and Ruby values."
],
[
"symbolize_names",
"Parse object keys as symbols."
],
[
"pretty_generate",
"Indented JSON output."
],
[
"JSON",
"ParserError :: Raised on invalid JSON."
]
],
"mistakes": [
"Trusting parsed data's shape.",
"Mixing \"key\" and :key after parsing.",
"Floats for money."
],
"recap": [
"JSON.parse(text, symbolize_names: true).",
"Pattern match to validate.",
"JSON.generate / pretty_generate / to_json.",
"Rescue JSON::ParserError."
],
"qs": [
{
"q": "What's printed?",
"w": "nil becomes null.",
"p": 1,
"c": "require \"json\"\nputs JSON.generate({ a: [1, nil, true] })",
"a": "{\"a\":[1,null,true]}"
},
{
"q": "What's printed?",
"w": "Keys are strings unless symbolize_names is set.",
"p": 1,
"c": "require \"json\"\nh = JSON.parse('{\"n\": 5}')\np h[:n]",
"a": "nil"
},
{
"q": "What's printed?",
"w": "Nested access with dig.",
"p": 1,
"c": "require \"json\"\nputs JSON.parse('{\"a\":{\"b\":[10,20]}}', symbolize_names: true).dig(:a, :b, 1)",
"a": "20"
},
{
"q": "Which error does JSON.parse raise for invalid input?",
"w": "Rescue it.",
"o": [
"JSON::ParserError",
"ArgumentError",
"SyntaxError"
],
"a": 0
},
{
"q": "What's printed?",
"w": "to_json on an array.",
"p": 1,
"c": "require \"json\"\nputs [1, \"two\", 3.5].to_json",
"a": "[1,\"two\",3.5]"
},
{
"q": "Why validate decoded JSON?",
"w": "Untrusted input.",
"o": [
"Its keys and types come from outside and may be wrong",
"JSON.parse doesn't detect syntax errors",
"Validation makes parsing faster"
],
"a": 0
}
],
"exOut": "{\"id\":\"ord-1\",\"customer\":\"José\",\"lines\":[{\"sku\":\"OATS\",\"qty\":2,\"cents\":349}],\"notes\":[]}\n{\n  \"lines\": [\n    1,\n    2\n  ]\n}\nTEA\n3\ndrink\nok OATS x2\nrejected {\"sku\":\"OATS\",\"qty\":\"2\"}\nrejected {\"qty\":2}\nJSON::ParserError\n[{\"x\":1,\"y\":2}]"
},
{
"t": "YAML configuration",
"m": 12,
"b": "<p>YAML is Ruby's favourite configuration format (Rails's <code>config/*.yml</code>, CI files, Docker Compose):</p>\n<pre><code># settings.yml\nstore: uptown\ntax_bp: 725\nzones:\n  - east\n  - west\nfees:\n  east: 299\n  west: 499\n\nrequire \"yaml\"\nconfig = YAML.safe_load(File.read(\"settings.yml\"), symbolize_names: true)\nconfig[:zones]          # [\"east\", \"west\"]\nconfig.dig(:fees, :west) # 499</code></pre>\n<ul><li><strong>Use <code>safe_load</code></strong> (or <code>YAML.load_file</code> in Psych 4+, which is safe by default) for any file you didn't write: full <code>YAML.unsafe_load</code> can instantiate arbitrary Ruby objects, a well-known remote-code-execution vector.</li><li>YAML types are inferred: <code>no</code>/<code>yes</code> are strings in YAML 1.2 but booleans in some parsers, <code>0755</code> may be octal, <code>1.10</code> becomes a float. Quote values that must stay strings (<code>version: \"1.10\"</code>).</li><li>Validate config at startup and fail with a clear message; don't discover a missing key mid-run.</li></ul>",
"ex": "require \"yaml\"\n\ntext = <<~YAML\n  store: uptown\n  tax_bp: 725\n  open: true\n  version: \"1.10\"\n  unquoted_version: 1.10\n  zones:\n    - east\n    - west\n  fees:\n    east: 299\n    west: 499\nYAML\nconfig = YAML.safe_load(text, symbolize_names: true)\nputs config[:store], config[:tax_bp] + 1, config[:zones].join(\",\"), config.dig(:fees, :west)\nputs config[:version], config[:unquoted_version], config[:open].class\nbegin\n  YAML.safe_load(\"when: 2026-11-30\")\nrescue Psych::DisallowedClass => e\n  puts \"safe_load refused a Date: #{e.class}\"\nend\nputs YAML.safe_load(\"when: 2026-11-30\", permitted_classes: [Date])[\"when\"].year",
"task": "<p>Load the starter's YAML settings with <code>YAML.safe_load(..., symbolize_names: true)</code> and validate them at startup: <code>store</code> must be a String, <code>tax_bp</code> an Integer from 0 to 2000, and <code>fees</code> a Hash of zone =&gt; Integer. Collect problems into an array and print each as <code>config error: ...</code>; with the starter's file the only problem is <code>config error: tax_bp must be 0-2000</code>. Then print the fee table sorted by zone: <code>east=299 north=399 west=499</code>.</p>",
"st": "require \"yaml\"\nSETTINGS = <<~YAML\n  store: uptown\n  tax_bp: 7250\n  fees:\n    west: 499\n    east: 299\n    north: 399\nYAML",
"ck": "assert(/safe_load/.test(code) && /symbolize_names:\\s*true/.test(code), \"Load with safe_load and symbolize_names.\");\nassert(out.trim() === \"config error: tax_bp must be 0-2000\\neast=299 north=399 west=499\", \"Check both lines.\");",
"h": "problems << \"tax_bp must be 0-2000\" unless config[:tax_bp].is_a?(Integer) && (0..2000).cover?(config[:tax_bp])",
"s": "require \"yaml\"\nSETTINGS = <<~YAML\n  store: uptown\n  tax_bp: 7250\n  fees:\n    west: 499\n    east: 299\n    north: 399\nYAML\n\nconfig = YAML.safe_load(SETTINGS, symbolize_names: true)\nproblems = []\nproblems << \"store must be text\" unless config[:store].is_a?(String)\nproblems << \"tax_bp must be 0-2000\" unless config[:tax_bp].is_a?(Integer) && (0..2000).cover?(config[:tax_bp])\nfees = config[:fees]\nproblems << \"fees must map zones to cents\" unless fees.is_a?(Hash) && fees.values.all?(Integer)\nproblems.each { |p| puts \"config error: #{p}\" }\nputs fees.sort.map { |zone, cents| \"#{zone}=#{cents}\" }.join(\" \")",
"deeper": "<p>Collecting every configuration problem before stopping (rather than failing at the first) saves round trips when someone edits a config file: they see the whole list at once. A typo like <code>tax_bp: 7250</code> (meant 725) is caught by a range check that a type check alone would miss.</p>\n<p>The example shows two YAML traps: <code>1.10</code> unquoted becomes the float 1.1, and a date becomes a <code>Date</code> object that <code>safe_load</code> refuses unless you permit it.</p>",
"terms": [
[
"YAML",
"A human-friendly data format used for configuration."
],
[
"safe_load",
"Loads only basic types, refusing arbitrary objects."
],
[
"permitted_classes",
"Extra classes safe_load may create."
],
[
"startup validation",
"Checking configuration before doing any work."
]
],
"mistakes": [
"YAML.unsafe_load on untrusted files.",
"Unquoted values that change type.",
"Discovering missing config keys mid-run."
],
"recap": [
"YAML.safe_load(text, symbolize_names: true).",
"Quote strings that look like numbers.",
"Validate all settings at startup.",
"Report every problem."
],
"qs": [
{
"q": "What's printed?",
"w": "Unquoted, it's a float.",
"p": 1,
"c": "require \"yaml\"\nputs YAML.safe_load(\"v: 1.10\")[\"v\"]",
"a": "1.1"
},
{
"q": "What's printed?",
"w": "Quoted, it stays a string.",
"p": 1,
"c": "require \"yaml\"\nputs YAML.safe_load('v: \"1.10\"')[\"v\"]",
"a": "1.10"
},
{
"q": "Why use safe_load instead of unsafe_load?",
"w": "Security.",
"o": [
"unsafe_load can create arbitrary objects, which attackers can exploit",
"safe_load is faster",
"unsafe_load can't read lists"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A YAML list.",
"p": 1,
"c": "require \"yaml\"\np YAML.safe_load(\"zones:\\n  - east\\n  - west\\n\")[\"zones\"]",
"a": "[\"east\", \"west\"]"
},
{
"q": "Which option makes YAML keys symbols?",
"w": "Like JSON.parse.",
"o": [
"symbolize_names: true",
"symbols: true",
"keys: :sym"
],
"a": 0
},
{
"q": "When should configuration be validated?",
"w": "Fail fast and clearly.",
"o": [
"At startup, before doing any work",
"Each time a value is used",
"Never"
],
"a": 0
}
],
"exOut": "uptown\n726\neast,west\n499\n1.10\n1.1\nTrueClass\nsafe_load refused a Date: Psych::DisallowedClass\n2026"
},
{
"t": "Enumerators and lazy streams",
"m": 14,
"b": "<p>An <strong>Enumerator</strong> is a sequence produced on demand. Every iterator without a block returns one, and you can write your own:</p>\n<pre><code>order_ids = Enumerator.new do |y|          # y is the \"yielder\"\n  n = 1000\n  loop { y &lt;&lt; \"ord-#{n += 1}\" }            # infinite: values are produced only when asked\nend\norder_ids.next ; order_ids.first(3) ; order_ids.take(2)\n\nFile.foreach(\"huge.log\").lazy               # lazy: each element flows through the whole chain\n    .select { |l| l.include?(\"ERROR\") }\n    .map { |l| l[/ord-\\d+/] }\n    .first(10)                              # stops reading after 10 matches</code></pre>\n<ul><li>Without <code>lazy</code>, <code>select</code> on an infinite enumerator never finishes; with it, work happens one element at a time.</li><li><code>each_slice(n)</code>, <code>each_cons(n)</code>, <code>with_index</code>, <code>zip</code> and <code>chunk_while</code> work on any enumerator.</li><li><code>enum_for(:method)</code> turns your own block-taking method into an enumerator (Level 1).</li><li><code>.next</code> raises <code>StopIteration</code> at the end; <code>loop</code> rescues it for you.</li></ul>",
"ex": "order_ids = Enumerator.new do |y|\n  n = 1000\n  loop { y << \"ord-#{n += 1}\" }\nend\nputs order_ids.next, order_ids.next, order_ids.first(3).join(\",\")\nmade = []\nsquares = (1..Float::INFINITY).lazy.map { |i| made << i; i * i }\nputs squares.select(&:even?).first(3).join(\",\"), \"computed #{made.size} values\"\nlines = [\"INFO a\", \"ERROR ord-1\", \"INFO b\", \"ERROR ord-2\", \"ERROR ord-3\"]\nputs lines.lazy.select { _1.start_with?(\"ERROR\") }.map { _1[/ord-\\d+/] }.first(2).join(\" \")\np (1..7).each_slice(3).to_a, [1, 2, 3, 4].each_cons(2).map { |a, b| b - a }\np [1, 2, 4, 5, 7].chunk_while { |a, b| b == a + 1 }.to_a\ne = [1, 2].each\ne.next\ne.next\nbegin\n  e.next\nrescue StopIteration\n  puts \"StopIteration at the end\"\nend",
"task": "<p>Write three lazy stages over the order text in the starter: <code>order_lines(text)</code> returning <code>text.each_line(chomp: true).lazy.map { ... }</code> that yields <code>[sku, qty, cents]</code> arrays; then in the main code chain <code>.reject { |_, qty, _| qty &lt; 1 }</code> and <code>.map { |sku, qty, cents| [sku, qty * cents] }</code>. Print each <code>SKU total</code> (<code>OATS 698</code>, <code>RICE 899</code>, <code>MILK 1556</code>) and then <code>sum 3153</code>. Also show laziness: an infinite <code>Enumerator</code> of ticket numbers starting at 1 with <code>first(3)</code>: <code>tickets 1,2,3</code>.</p>",
"st": "TEXT = \"OATS 2 349\\nTEA 0 450\\nRICE 1 899\\nMILK 4 389\"",
"ck": "assert(/\\.lazy/.test(code), \"Use lazy.\");\nassert(/Enumerator\\.new/.test(code), \"Build an infinite Enumerator.\");\nassert(out.trim() === \"OATS 698\\nRICE 899\\nMILK 1556\\nsum 3153\\ntickets 1,2,3\", \"Check the five lines.\");",
"h": "tickets = Enumerator.new { |y| n = 0; loop { y << (n += 1) } }",
"s": "TEXT = \"OATS 2 349\\nTEA 0 450\\nRICE 1 899\\nMILK 4 389\"\n\ndef order_lines(text)\n  text.each_line(chomp: true).lazy.map do |line|\n    sku, qty, cents = line.split\n    [sku, Integer(qty, 10), Integer(cents, 10)]\n  end\nend\n\ntotals = order_lines(TEXT).reject { |_, qty, _| qty < 1 }.map { |sku, qty, cents| [sku, qty * cents] }\nsum = 0\ntotals.each do |sku, total|\n  puts \"#{sku} #{total}\"\n  sum += total\nend\nputs \"sum #{sum}\"\ntickets = Enumerator.new do |y|\n  n = 0\n  loop { y << (n += 1) }\nend\nputs \"tickets #{tickets.first(3).join(\",\")}\"",
"deeper": "<p>The example proves laziness: finding the first three even squares computed only six values from an infinite range. Ruby's lazy enumerators are the same idea as Rust iterators, PHP generators and Unix pipelines: elements flow through every stage one at a time, so memory stays flat no matter how big the input.</p>\n<p>Same data and answers as the PHP generators lesson.</p>",
"terms": [
[
"Enumerator",
"An object producing a sequence on demand."
],
[
"yielder",
"The y in Enumerator.new { |y| y << value }."
],
[
"lazy",
"Makes a chain process one element at a time."
],
[
"StopIteration",
"Raised by next at the end of a sequence."
]
],
"mistakes": [
"Calling select on an infinite enumerator without lazy.",
"Forgetting first(n) or force at the end of a lazy chain.",
"Loading huge files with readlines."
],
"recap": [
"Enumerator.new { |y| y << x }.",
".lazy chains + first(n).",
"each_slice, each_cons, chunk_while.",
"next / StopIteration."
],
"qs": [
{
"q": "What's printed?",
"w": "10 + 20 + 30.",
"p": 1,
"c": "e = Enumerator.new { |y| y << 1; y << 2; y << 3 }\nputs e.map { _1 * 10 }.sum",
"a": "60"
},
{
"q": "What's printed?",
"w": "Only enough values are computed.",
"p": 1,
"c": "p (1..Float::INFINITY).lazy.map { _1 * 3 }.select(&:even?).first(2)",
"a": "[6, 12]"
},
{
"q": "What's printed?",
"w": "Pairs, then the leftover.",
"p": 1,
"c": "p (1..5).each_slice(2).map(&:sum)",
"a": "[3, 7, 5]"
},
{
"q": "What happens without lazy in (1..Float::INFINITY).select(&:even?).first(2)?",
"w": "lazy is required.",
"o": [
"It never finishes: select tries to process the whole infinite range",
"It returns [2, 4]",
"It raises StopIteration"
],
"a": 0
},
{
"q": "What's printed?",
"w": "External iteration.",
"p": 1,
"c": "e = [7, 8].each\nputs e.next + e.next",
"a": "15"
},
{
"q": "Which method makes an Enumerator chain process one element at a time?",
"w": "Then first(n) or force.",
"o": [
"lazy",
"force",
"each_entry"
],
"a": 0
}
],
"exOut": "ord-1001\nord-1002\nord-1001,ord-1002,ord-1003\n4,16,36\ncomputed 6 values\nord-1 ord-2\n[[1, 2, 3], [4, 5, 6], [7]]\n[1, 1, 1]\n[[1, 2], [4, 5], [7]]\nStopIteration at the end"
},
{
"t": "Persisting data safely",
"m": 12,
"b": "<p>When a program keeps data in files, two problems appear: crashes mid-write, and two processes writing at once. Ruby gives you the tools for both:</p>\n<pre><code># atomic write: readers see the old file or the new one, never half\nrequire \"tempfile\"\ndef atomic_write(path, content)\n  Tempfile.create([\"save\", \".tmp\"], File.dirname(path)) do |tmp|\n    tmp.write(content)\n    tmp.flush\n    tmp.fsync                        # make sure it's on disk\n    File.rename(tmp.path, path)      # atomic on the same filesystem\n  end\nend\n\n# locking: one writer at a time\nFile.open(\"counter.txt\", File::RDWR | File::CREAT) do |f|\n  f.flock(File::LOCK_EX)             # wait for an exclusive lock (works on macOS and Linux)\n  n = f.read.to_i\n  f.rewind ; f.write((n + 1).to_s) ; f.truncate(f.pos)\nend                                  # lock released when the file closes</code></pre>\n<ul><li>Keep the temp file in the same directory as the target so <code>rename</code> doesn't cross filesystems.</li><li>JSON or YAML files are fine for small amounts of data; for anything with concurrent users or queries, use a database (SQLite via the <code>sqlite3</code> gem, or PostgreSQL), as Rails apps do.</li><li>Locks protect read-modify-write sequences, the race condition from the Go and Bash courses.</li></ul>",
"ex": "require \"tempfile\"\nrequire \"tmpdir\"\nrequire \"json\"\n\ndef atomic_write(path, content)\n  Tempfile.create([\"save\", \".tmp\"], File.dirname(path)) do |tmp|\n    tmp.write(content)\n    tmp.flush\n    tmp.fsync\n    File.rename(tmp.path, path)\n  end\nend\n\ndef locked_increment(path, by)\n  File.open(path, File::RDWR | File::CREAT) do |f|\n    f.flock(File::LOCK_EX)\n    n = f.read.to_i\n    f.rewind\n    f.write((n + by).to_s)\n    f.truncate(f.pos)\n  end\nend\n\nDir.mktmpdir do |dir|\n  state = File.join(dir, \"state.json\")\n  atomic_write(state, JSON.generate({ points: 120 }))\n  atomic_write(state, JSON.generate({ points: 270 }))\n  puts JSON.parse(File.read(state))[\"points\"], Dir.children(dir).size\n  counter = File.join(dir, \"counter\")\n  threads = 10.times.map { |i| Thread.new { locked_increment(counter, i + 1) } }\n  threads.each(&:join)\n  puts \"counter #{File.read(counter)}\"\nend",
"task": "<p>Write <code>save_account(path, account)</code> writing JSON atomically (Tempfile in the same directory + <code>File.rename</code>) and <code>load_account(path)</code> returning the parsed hash with symbol keys, or <code>{ points: 0, history: [] }</code> if the file doesn't exist. In a temp dir: load (empty), add 120 points and a history entry, save, reload and add 150, save, reload, then print <code>points 270, 2 entries: purchase $120.00, purchase $150.00</code> and the directory's file count (<code>files 1</code>, proving no temp files were left behind).</p>",
"st": "require \"json\"\nrequire \"tempfile\"\nrequire \"tmpdir\"",
"ck": "assert(/Tempfile\\.create/.test(code) && /File\\.rename/.test(code), \"Write atomically with Tempfile.create and File.rename.\");\nassert(/symbolize_names:\\s*true/.test(code), \"Load with symbol keys.\");\nassert(out.trim() === \"points 270, 2 entries: purchase $120.00, purchase $150.00\\nfiles 1\", \"Check both lines.\");",
"h": "def load_account(path) = File.exist?(path) ? JSON.parse(File.read(path), symbolize_names: true) : { points: 0, history: [] }",
"s": "require \"json\"\nrequire \"tempfile\"\nrequire \"tmpdir\"\n\ndef save_account(path, account)\n  Tempfile.create([\"account\", \".tmp\"], File.dirname(path)) do |tmp|\n    tmp.write(JSON.generate(account))\n    tmp.flush\n    File.rename(tmp.path, path)\n  end\nend\n\ndef load_account(path)\n  return { points: 0, history: [] } unless File.exist?(path)\n  JSON.parse(File.read(path), symbolize_names: true)\nend\n\nDir.mktmpdir do |dir|\n  path = File.join(dir, \"account.json\")\n  [12_000, 15_000].each do |cents|\n    account = load_account(path)\n    account[:points] += cents / 100\n    account[:history] << format(\"purchase $%d.%02d\", *cents.divmod(100))\n    save_account(path, account)\n  end\n  account = load_account(path)\n  puts \"points #{account[:points]}, #{account[:history].size} entries: #{account[:history].join(\", \")}\"\n  puts \"files #{Dir.children(dir).size}\"\nend",
"deeper": "<p>This is the Bash course's loyalty CLI pattern (state file, load, change, save atomically) in Ruby. <code>Tempfile.create</code> with a block deletes the temp file when the block ends if it still exists; after the rename it doesn't (it has become <code>account.json</code>), which is why the directory holds exactly one file.</p>\n<p>The example's ten threads incrementing a locked counter always end at 55 (1 + 2 + … + 10). Without <code>flock</code> some increments could be lost.</p>",
"terms": [
[
"atomic write",
"Writing a temp file and renaming it into place."
],
[
"fsync",
"Forcing written data to disk."
],
[
"flock",
"An advisory file lock (LOCK_EX for exclusive)."
],
[
"race condition",
"Results depending on the timing of concurrent operations."
]
],
"mistakes": [
"Writing state files in place.",
"Temp files in a different directory from the target.",
"Unlocked read-modify-write from several processes."
],
"recap": [
"Tempfile.create in the target dir + File.rename.",
"flock(File::LOCK_EX) around read-modify-write.",
"Load with defaults when the file is missing.",
"Databases for real concurrency."
],
"qs": [
{
"q": "Why rename a temp file over the target instead of writing the target directly?",
"w": "Atomic replacement.",
"o": [
"A crash mid-write can't leave a half-written target",
"Rename is faster than write",
"Ruby can't overwrite files"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Renamed.",
"p": 1,
"c": "require \"tmpdir\"\nDir.mktmpdir do |d|\n  File.write(File.join(d, \"a\"), \"1\")\n  File.rename(File.join(d, \"a\"), File.join(d, \"b\"))\n  puts Dir.children(d).join\nend",
"a": "b"
},
{
"q": "What does flock(File::LOCK_EX) do?",
"w": "One writer at a time.",
"o": [
"Waits for and takes an exclusive lock on the file",
"Deletes the file",
"Makes the file read-only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Read, add, write three times.",
"p": 1,
"c": "require \"tmpdir\"\nDir.mktmpdir do |d|\n  f = File.join(d, \"n\")\n  3.times { File.write(f, (File.exist?(f) ? File.read(f).to_i + 1 : 1).to_s) }\n  puts File.read(f)\nend",
"a": "3"
},
{
"q": "When should you move from JSON files to a database?",
"w": "SQLite or PostgreSQL.",
"o": [
"When several users or processes write concurrently, or you need queries",
"When the file is over 1 KB",
"Never"
],
"a": 0
},
{
"q": "Why must the temp file be in the same directory as the target?",
"w": "Same filesystem.",
"o": [
"rename is only atomic within one filesystem",
"Tempfile requires it",
"For permissions"
],
"a": 0
}
],
"exOut": "270\n1\ncounter 55"
},
{
"t": "Level project: a CSV sales report",
"m": 40,
"project": true,
"b": "<p>The day's-orders report from the Rust, Go, PHP and Bash courses, in Ruby. Requirements:</p>\n<ul><li>Parse the CSV with <code>CSV.parse(..., headers: true)</code>, numbering rows from 2.</li><li>Validate each row into an <code>OrderLine = Data.define(:id, :hour, :store, :total)</code>, raising <code>ArgumentError</code> for: id not matching <code>/\\AORD-\\d{4}\\z/</code> (<code>bad id \"ORD-77\"</code>), non-digit numbers (<code>bad number \"x\"</code>), qty below 1 (<code>quantity must be at least 1</code>). Total is qty × cents minus 10% (half up) for coupon <code>SAVE10</code>. Collect rejections as <code>line N: message</code>.</li><li>Report with Enumerable: revenue and distinct orders (<code>map(&amp;:id).uniq.size</code>), revenue by store (sorted), busiest hour by distinct orders (ties to the earliest).</li><li>Write the report hash to a temp file as pretty JSON (atomically), read it back, print it, and let <code>Dir.mktmpdir</code> clean up.</li></ul>\n<pre><code>revenue $60.20 across 4 orders\nstore east $27.04\nstore west $33.16\nbusiest hour 12:00\nrejected 2\nline 4: bad id \"ORD-77\"\nline 7: quantity must be at least 1</code></pre>",
"ex": "lines = [[\"ORD-1\", 9], [\"ORD-1\", 9], [\"ORD-2\", 12], [\"ORD-3\", 12], [\"ORD-4\", 17]]\nby_hour = lines.uniq.group_by { |_, h| h }.transform_values(&:size)\nhour, n = by_hour.min_by { |h, count| [-count, h] }\nputs \"#{hour} (#{n} orders)\"",
"task": "<p>Implement the report for the CSV in the starter.</p>",
"st": "require \"csv\"\nrequire \"json\"\nrequire \"tempfile\"\nrequire \"tmpdir\"\n\nCSV_TEXT = <<~CSV\n  id,hour,store,sku,qty,cents,coupon\n  ORD-1001,9,east,OATS,2,349,\n  ORD-1001,9,east,TEA,1,450,\n  ORD-77,12,west,TEA,1,450,\n  ORD-1002,12,west,RICE,2,899,SAVE10\n  ORD-1004,12,east,MILK,4,389,\n  ORD-1006,18,east,TEA,0,450,\n  ORD-1005,17,west,SOAP,1,1349,\n  ORD-1005,17,west,OATS,1,349,\nCSV",
"ck": "assert(/CSV\\.parse\\([^)]*headers:\\s*true/.test(code), \"Parse with headers: true.\");\nassert(/Data\\.define/.test(code), \"Use a Data class for order lines.\");\nassert(/pretty_generate/.test(code) && /File\\.rename/.test(code), \"Write pretty JSON atomically.\");\nassert(out.trim() === \"revenue $60.20 across 4 orders\\nstore east $27.04\\nstore west $33.16\\nbusiest hour 12:00\\nrejected 2\\nline 4: bad id \\\"ORD-77\\\"\\nline 7: quantity must be at least 1\", \"Check the report line by line.\");",
"h": "total -= (total + 5) / 10 if row[\"coupon\"] == \"SAVE10\"",
"s": "require \"csv\"\nrequire \"json\"\nrequire \"tempfile\"\nrequire \"tmpdir\"\n\nCSV_TEXT = <<~CSV\n  id,hour,store,sku,qty,cents,coupon\n  ORD-1001,9,east,OATS,2,349,\n  ORD-1001,9,east,TEA,1,450,\n  ORD-77,12,west,TEA,1,450,\n  ORD-1002,12,west,RICE,2,899,SAVE10\n  ORD-1004,12,east,MILK,4,389,\n  ORD-1006,18,east,TEA,0,450,\n  ORD-1005,17,west,SOAP,1,1349,\n  ORD-1005,17,west,OATS,1,349,\nCSV\n\nOrderLine = Data.define(:id, :hour, :store, :total)\n\ndef money(c) = format(\"$%d.%02d\", *c.divmod(100))\n\ndef number(text)\n  Integer(text.to_s, 10, exception: false) || raise(ArgumentError, \"bad number \\\"#{text}\\\"\")\nend\n\ndef to_line(row)\n  id = row[\"id\"].to_s\n  raise ArgumentError, \"bad id \\\"#{id}\\\"\" unless id.match?(/\\AORD-\\d{4}\\z/)\n  hour, qty, cents = number(row[\"hour\"]), number(row[\"qty\"]), number(row[\"cents\"])\n  raise ArgumentError, \"quantity must be at least 1\" if qty < 1\n  total = qty * cents\n  total -= (total + 5) / 10 if row[\"coupon\"] == \"SAVE10\"\n  OrderLine.new(id:, hour:, store: row[\"store\"], total:)\nend\n\ndef atomic_write(path, content)\n  Tempfile.create([\"report\", \".tmp\"], File.dirname(path)) do |tmp|\n    tmp.write(content)\n    tmp.flush\n    File.rename(tmp.path, path)\n  end\nend\n\nlines = []\nrejected = []\nCSV.parse(CSV_TEXT, headers: true).each.with_index(2) do |row, n|\n  lines << to_line(row)\nrescue ArgumentError => e\n  rejected << \"line #{n}: #{e.message}\"\nend\n\nby_hour = lines.map { [_1.id, _1.hour] }.uniq.group_by(&:last).transform_values(&:size)\nbusiest, = by_hour.min_by { |hour, count| [-count, hour] }\nreport = {\n  revenue: lines.sum(&:total),\n  orders: lines.map(&:id).uniq.size,\n  stores: lines.group_by(&:store).transform_values { |l| l.sum(&:total) }.sort.to_h,\n  busiest_hour: busiest,\n  rejected: rejected,\n}\n\nDir.mktmpdir do |dir|\n  path = File.join(dir, \"report.json\")\n  atomic_write(path, JSON.pretty_generate(report))\n  r = JSON.parse(File.read(path), symbolize_names: true)\n  puts \"revenue #{money(r[:revenue])} across #{r[:orders]} orders\"\n  r[:stores].each { |store, cents| puts \"store #{store} #{money(cents)}\" }\n  puts format(\"busiest hour %d:00\", r[:busiest_hour])\n  puts \"rejected #{r[:rejected].size}\"\n  r[:rejected].each { puts _1 }\nend",
"deeper": "<p>Same input and the same seven lines as four other languages. In Ruby the aggregation is all Enumerable: <code>group_by</code> + <code>transform_values</code> for stores, <code>uniq</code> on <code>[id, hour]</code> pairs then <code>group_by</code> for distinct orders per hour, and <code>min_by</code> with <code>[-count, hour]</code> for \"most orders, earliest hour\".</p>\n<p>The <code>OrderLine.new(id:, hour:, ...)</code> shorthand (Ruby 3.1) means <code>id: id, hour: hour</code>; it keeps constructors short when variables are named like the fields.</p>",
"terms": [
[
"ETL",
"Extract, transform, load: reading, validating and storing data."
],
[
"distinct count",
"uniq.size."
],
[
"tie-break",
"A secondary sort key deciding equal values."
]
],
"mistakes": [
"Counting lines instead of orders.",
"Applying the coupon to the unit price.",
"Leaving temp files behind (use the block forms)."
],
"recap": [
"CSV with headers, rows numbered from 2.",
"Data objects from validated rows.",
"Enumerable for the report.",
"Pretty JSON written atomically."
],
"mac": "<p>On your Mac, save the CSV as <code>orders.csv</code> and read it with <code>CSV.read(\"orders.csv\", headers: true, encoding: \"bom|utf-8\")</code> (that encoding handles Excel exports). Write the report next to the script with <code>File.join(__dir__, \"report.json\")</code>.</p>",
"qs": [
{
"q": "How many distinct valid orders are there?",
"w": "ORD-1001, 1002, 1004 and 1005.",
"a": "4"
},
{
"q": "What's ORD-1002's total after SAVE10, in cents?",
"w": "1798 minus 180.",
"a": "1618"
},
{
"q": "Why does busiest-hour use uniq on [id, hour] pairs before grouping?",
"w": "Distinct orders.",
"o": [
"So each order counts once per hour, not once per line",
"To sort the hours",
"To remove rejected rows"
],
"a": 0
},
{
"q": "Why number rows starting at 2?",
"w": "Matches the file's line numbers.",
"o": [
"Line 1 of the file is the header",
"Ruby arrays start at 2",
"To skip the first order"
],
"a": 0
},
{
"q": "What does min_by { |hour, count| [-count, hour] } pick?",
"w": "Negated count, then hour.",
"o": [
"The hour with the most orders, earliest on ties",
"The quietest hour",
"The latest hour"
],
"a": 0
},
{
"q": "What's the east store's revenue in cents?",
"w": "1148 + 1556.",
"a": "2704"
}
],
"exOut": "12 (2 orders)"
}
],
"predict": [
{
"c": "require \"json\"\nputs JSON.generate({ a: 1.0, b: [] })",
"o": [
"{\"a\":1.0,\"b\":[]}",
"{\"a\":1,\"b\":{}}"
],
"a": "{\"a\":1.0,\"b\":[]}",
"why": "Ruby keeps 1.0 as a float in JSON."
},
{
"c": "require \"csv\"\nputs CSV.parse_line('\"a \"\"b\"\"\",c').first",
"o": [
"a \"b\"",
"a \"\"b\"\""
],
"a": "a \"b\"",
"why": "Doubled quotes become one."
},
{
"c": "e = Enumerator.new { |y| 3.times { |i| y << i * 10 } }\nputs e.to_a.sum",
"o": [
"30",
"3"
],
"a": "30",
"why": "0 + 10 + 20."
},
{
"c": "puts File.basename(\"/tmp/day.json\", \".*\")",
"o": [
"day",
"day.json"
],
"a": "day",
"why": "\".*\" strips any extension."
},
{
"c": "require \"json\"\np JSON.parse(\"[1, 2.5]\").map(&:class)",
"o": [
"[Integer, Float]",
"[Float, Float]"
],
"a": "[Integer, Float]",
"why": "JSON numbers keep their kind."
},
{
"c": "p (1..4).each_cons(2).count",
"o": [
"3",
"2"
],
"a": "3",
"why": "[1,2], [2,3], [3,4]."
},
{
"c": "require \"yaml\"\nputs YAML.safe_load(\"n: 0x1F\")[\"n\"]",
"o": [
"31",
"0x1F"
],
"a": "31",
"why": "YAML reads hex numbers."
},
{
"c": "p [3, 1, 2].lazy.map { _1 * 2 }.to_a",
"o": [
"[6, 2, 4]",
"[2, 4, 6]"
],
"a": "[6, 2, 4]",
"why": "Order is kept."
},
{
"c": "require \"csv\"\nputs CSV.generate_line([\"x\", nil, \"y\"])",
"o": [
"x,,y",
"x,nil,y"
],
"a": "x,,y",
"why": "nil becomes an empty field."
},
{
"c": "p \"a\\nb\\n\".each_line.map(&:chomp)",
"o": [
"[\"a\", \"b\"]",
"[\"a\\n\", \"b\\n\"]"
],
"a": "[\"a\", \"b\"]",
"why": "chomp removes the newlines."
}
],
"bugs": [
{
"c": "require \"csv\"\ntext = \"sku,qty\\nOATS,2\\nTEA,1\\n\"\nskus = CSV.parse(text).map(&:first)\nputs skus.join(\",\")",
"o": "OATS,TEA",
"tip": "Without headers: true, the header row is treated as data, so \"sku\" appears in the list.",
"fix": "require \"csv\"\ntext = \"sku,qty\\nOATS,2\\nTEA,1\\n\"\nskus = CSV.parse(text, headers: true).map { _1[\"sku\"] }\nputs skus.join(\",\")"
},
{
"c": "line = 'OATS,\"Oats, rolled\",349'\nputs line.split(\",\").length",
"o": "3",
"tip": "split breaks the quoted field at its comma. Use the CSV parser.",
"fix": "require \"csv\"\nline = 'OATS,\"Oats, rolled\",349'\nputs CSV.parse_line(line).length"
},
{
"c": "require \"json\"\ndata = JSON.parse('{\"sku\": \"OATS\", \"qty\": 2}')\nputs \"#{data[:sku]} x#{data[:qty]}\"",
"o": "OATS x2",
"tip": "JSON.parse gives string keys, so the symbol lookups return nil. Parse with symbolize_names: true.",
"fix": "require \"json\"\ndata = JSON.parse('{\"sku\": \"OATS\", \"qty\": 2}', symbolize_names: true)\nputs \"#{data[:sku]} x#{data[:qty]}\""
},
{
"c": "require \"tmpdir\"\nDir.mktmpdir do |d|\n  f = File.join(d, \"log\")\n  File.write(f, \"first\\n\")\n  File.write(f, \"second\\n\")\n  puts File.readlines(f).size\nend",
"o": "2",
"tip": "The second write replaces the file. Append with mode: \"a\".",
"fix": "require \"tmpdir\"\nDir.mktmpdir do |d|\n  f = File.join(d, \"log\")\n  File.write(f, \"first\\n\")\n  File.write(f, \"second\\n\", mode: \"a\")\n  puts File.readlines(f).size\nend"
},
{
"c": "evens = (1..Float::INFINITY).select(&:even?)\nputs evens.first(3).join(\",\")",
"o": "2,4,6",
"tip": "select on an infinite range never finishes. Make the chain lazy.",
"fix": "evens = (1..Float::INFINITY).lazy.select(&:even?)\nputs evens.first(3).join(\",\")"
},
{
"c": "lines = [[\"A\", 500], [\"A\", 300], [\"B\", 400]]\nputs \"orders #{lines.size}\"",
"o": "orders 2",
"tip": "size counts lines, not orders. Count distinct ids.",
"fix": "lines = [[\"A\", 500], [\"A\", 300], [\"B\", 400]]\nputs \"orders #{lines.map(&:first).uniq.size}\""
},
{
"c": "require \"yaml\"\nconfig = YAML.safe_load(\"version: 1.10\")\nputs \"version #{config[\"version\"]}\"",
"o": "version 1.10",
"tip": "Unquoted 1.10 is the float 1.1. Quote it in the YAML.",
"fix": "require \"yaml\"\nconfig = YAML.safe_load('version: \"1.10\"')\nputs \"version #{config[\"version\"]}\""
},
{
"c": "totals = { \"east\" => 2704, \"west\" => 3316 }\nrequire \"json\"\nputs JSON.generate({ revenue: totals.values.sum / 100.0 })",
"o": "{\"revenue\":6020}",
"tip": "Dividing by 100.0 turns cents into a float (60.2) in the data. Keep integer cents; format only for display.",
"fix": "totals = { \"east\" => 2704, \"west\" => 3316 }\nrequire \"json\"\nputs JSON.generate({ revenue: totals.values.sum })"
}
]
});
