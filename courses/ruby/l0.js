/* generated from course-src/ruby/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Ruby basics",
"blurb": "Your first Ruby programs: puts and p, everything as an object, variables, numbers with exact integer division and unlimited size, strings with interpolation, formatted output, conditions where only nil and false are falsy, case with ranges, iterators like times and each, and safe parsing of text, ending with a shift-pay calculator.",
"lessons": [
{
"t": "What Ruby is",
"m": 10,
"b": "<p><strong>Ruby</strong> was created by Yukihiro \"Matz\" Matsumoto in Japan and released in 1995, designed to make programmers happy: code that reads almost like English. It powers Ruby on Rails, which built GitHub, Shopify, Airbnb and Basecamp, and it's a favourite for scripting and tooling (Homebrew itself is written in Ruby).</p>\n<pre><code>puts \"Hello, Nigel!\"          # print with a newline\nprint \"no newline\", \"\\n\"       # print as-is\np 42, \"text\"                   # p shows values the way Ruby sees them: \"text\" with quotes\nputs 6 * 7                     # 42</code></pre>\n<ul><li>No semicolons, no <code>main</code>, no braces around blocks of code: <code>end</code> closes things.</li><li><strong>Everything is an object</strong>, even numbers: <code>5.class</code> is <code>Integer</code>, <code>5.even?</code> is <code>false</code>, <code>3.times { ... }</code> runs a block three times.</li><li>Method calls can drop parentheses: <code>puts(\"hi\")</code> and <code>puts \"hi\"</code> are the same.</li><li>Methods ending in <code>?</code> return true/false; methods ending in <code>!</code> usually modify the object in place.</li><li>Ruby is interpreted: <code>ruby main.rb</code> runs the file directly, and <code>irb</code> lets you try expressions interactively.</li></ul>",
"ex": "puts \"Hello, Nigel!\"\nprint \"print adds \", \"no newline\", \"\\n\"\np 42\np \"text\"\nputs \"text\"\nputs 6 * 7\nputs 5.class, 5.even?, 3.14.class\nputs \"ruby\".upcase.reverse\n3.times { print \"hip \" }\nputs \"hooray!\"\nputs RUBY_VERSION >= \"3.0\"",
"task": "<p>Print exactly two lines: <code>I am learning Ruby</code> and <code>Version 3</code>, where 3 is the major version taken from the constant <code>RUBY_VERSION</code> with <code>RUBY_VERSION.split(\".\").first</code> (not typed as text).</p>",
"st": "",
"ck": "assert(/puts/.test(code), \"Use puts.\");\nassert(/RUBY_VERSION/.test(code), \"Use RUBY_VERSION.\");\nassert(out.trim() === \"I am learning Ruby\\nVersion 3\", \"Print exactly:\\nI am learning Ruby\\nVersion 3\\n(If you see Version 2, your Mac is running Apple's old system Ruby: see On your Mac.)\");",
"h": "puts \"Version #{RUBY_VERSION.split(\".\").first}\"",
"s": "puts \"I am learning Ruby\"\nputs \"Version #{RUBY_VERSION.split(\".\").first}\"",
"deeper": "<p>Matz has said he designed Ruby by blending his favourite parts of Perl (text handling), Smalltalk (everything is an object, blocks) and Lisp (expressions everywhere). The result optimises for readability: <code>5.times</code>, <code>list.each</code>, <code>name.empty?</code>.</p>\n<p>The task prints Version 3 because Ruby 3.0 (2020) introduced the current major line, with a goal of being three times faster than Ruby 2.0 (the \"Ruby 3x3\" project, achieved with the YJIT compiler).</p>",
"terms": [
[
"puts",
"Prints values, each followed by a newline."
],
[
"p",
"Prints values in their inspect form (strings in quotes)."
],
[
"object",
"A value with a class and methods; everything in Ruby."
],
[
"irb",
"Ruby's interactive console."
]
],
"mistakes": [
"Using Apple's old system Ruby.",
"Expecting print to add a newline.",
"Adding semicolons and braces from other languages."
],
"recap": [
"puts, print, p.",
"Everything is an object: 5.even?.",
"end closes blocks.",
"ruby main.rb, irb."
],
"qs": [
{
"q": "What's printed?",
"w": "Numbers are objects.",
"p": 1,
"c": "puts 10.class",
"a": "Integer"
},
{
"q": "What's printed?",
"w": "p shows the quotes.",
"p": 1,
"c": "p \"hi\"",
"a": "\"hi\""
},
{
"q": "What's printed?",
"w": "Methods chain.",
"p": 1,
"c": "puts \"abc\".upcase.length",
"a": "3"
},
{
"q": "Who created Ruby?",
"w": "Released in 1995.",
"o": [
"Yukihiro \"Matz\" Matsumoto",
"Rasmus Lerdorf",
"Guido van Rossum"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A block run twice.",
"p": 1,
"c": "2.times { print \"x\" }\nputs",
"a": "xx"
},
{
"q": "What do methods ending in ? conventionally return?",
"w": "even?, empty?, include?.",
"o": [
"true or false",
"nil",
"A copy of the object"
],
"a": 0
}
],
"exOut": "Hello, Nigel!\nprint adds no newline\n42\n\"text\"\ntext\n42\nInteger\nfalse\nFloat\nYBUR\nhip hip hip hooray!\ntrue"
},
{
"t": "Variables, types and nil",
"m": 12,
"b": "<p>Variables need no declaration; they're created by assignment and can hold any type:</p>\n<table><tr><th>Class</th><th>Examples</th></tr>\n<tr><td>Integer</td><td><code>42</code>, <code>1_000_000</code> (any size!)</td></tr><tr><td>Float</td><td><code>18.5</code>, <code>1.5e3</code></td></tr><tr><td>String</td><td><code>\"oats\"</code>, <code>'oats'</code></td></tr><tr><td>Symbol</td><td><code>:gold</code> (an immutable name, used as hash keys and labels)</td></tr><tr><td>TrueClass / FalseClass</td><td><code>true</code>, <code>false</code></td></tr><tr><td>NilClass</td><td><code>nil</code> (nothing)</td></tr><tr><td>Array, Hash, Range</td><td><code>[1, 2]</code>, <code>{sku: \"OATS\"}</code>, <code>1..5</code> (Level 1)</td></tr></table>\n<ul><li>Names: <code>snake_case</code> for variables and methods, <code>CamelCase</code> for classes, <code>UPPER_CASE</code> for constants (Ruby warns if you reassign one).</li><li><code>x.class</code>, <code>x.is_a?(Integer)</code>, <code>x.nil?</code> inspect types.</li><li>Conversions: <code>\"42\".to_i</code>, <code>42.to_s</code>, <code>\"4.5\".to_f</code>, <code>:gold.to_s</code>, <code>\"gold\".to_sym</code>.</li><li>Using a variable that was never assigned is an error (<code>NameError</code>), not a silent nil.</li><li><code>a, b = 1, 2</code> assigns several at once; <code>a, b = b, a</code> swaps.</li></ul>",
"ex": "tips = 1250\nrate = 18.50\nname = \"Nigel\"\ntier = :gold\non_shift = true\nmanager = nil\nputs tips.class, rate.class, name.class, tier.class, on_shift.class, manager.class\nputs manager.nil?, tips.is_a?(Numeric)\nbig = 2**100\nputs big, big.class\nputs \"42\".to_i + 1, 42.to_s + \"!\", \"4.5\".to_f * 2, :gold.to_s.upcase\na, b = 1, 2\na, b = b, a\nputs \"a=#{a} b=#{b}\"\nMAX_ORDERS = 40\nputs MAX_ORDERS\nbegin\n  puts never_assigned\nrescue NameError\n  puts \"NameError: never_assigned doesn't exist\"\nend",
"task": "<p>Create <code>store = \"Downtown\"</code>, <code>deliveries = 14</code>, <code>rating = 4.8</code>, <code>status = :open</code> and <code>late = nil</code>. Add 3 to deliveries with <code>+=</code>. Print <code>Downtown 17 4.8 open</code> using interpolation, then the classes of the five variables separated by spaces (<code>String Integer Float Symbol NilClass</code>), then <code>late: none</code> using <code>late || \"none\"</code>.</p>",
"st": "",
"ck": "assert(/\\+=\\s*3/.test(code), \"Add 3 with +=.\");\nassert(/class/.test(code), \"Use class.\");\nassert(/\\|\\|\\s*\"none\"/.test(code), \"Use || \\\"none\\\".\");\nassert(out.trim() === \"Downtown 17 4.8 open\\nString Integer Float Symbol NilClass\\nlate: none\", \"Check the three lines.\");",
"h": "puts [store, deliveries, rating, status, late].map(&:class).join(\" \")",
"s": "store = \"Downtown\"\ndeliveries = 14\nrating = 4.8\nstatus = :open\nlate = nil\ndeliveries += 3\nputs \"#{store} #{deliveries} #{rating} #{status}\"\nputs [store, deliveries, rating, status, late].map(&:class).join(\" \")\nputs \"late: #{late || \"none\"}\"",
"deeper": "<p>Integers in Ruby have no fixed size: <code>2**100</code> just works, which removes a whole class of overflow bugs that C, Java and Go programs must guard against. The cost is a little speed for very large numbers.</p>\n<p>Symbols (<code>:open</code>) look like strings but are unique, immutable names: every <code>:open</code> in a program is the same object. They're the idiomatic choice for fixed labels like statuses and hash keys.</p>",
"terms": [
[
"dynamic typing",
"Variables can hold values of any class."
],
[
"Symbol",
"An immutable, unique name like :gold."
],
[
"nil",
"The object meaning \"nothing\"."
],
[
"NameError",
"Raised when using an undefined name."
]
],
"mistakes": [
"Reassigning UPPER_CASE constants.",
"Expecting undefined variables to be nil.",
"Comparing symbols with strings (:a == \"a\" is false)."
],
"recap": [
"Integer, Float, String, Symbol, true/false, nil.",
".class, .is_a?, .nil?.",
"to_i, to_s, to_f, to_sym.",
"x || default."
],
"qs": [
{
"q": "What's printed?",
"w": "A decimal point makes a Float.",
"p": 1,
"c": "puts \"#{7.class} #{7.0.class}\"",
"a": "Integer Float"
},
{
"q": "What's printed?",
"w": "No overflow: integers grow as needed.",
"p": 1,
"c": "puts (2**64).class",
"a": "Integer"
},
{
"q": "What's printed?",
"w": "A symbol isn't a string.",
"p": 1,
"c": "puts :open == \"open\"",
"a": "false"
},
{
"q": "What's printed?",
"w": "nil is falsy.",
"p": 1,
"c": "x = nil\nputs x || \"default\"",
"a": "default"
},
{
"q": "Which naming style does Ruby use for variables and methods?",
"w": "Classes are CamelCase.",
"o": [
"snake_case",
"camelCase",
"PascalCase"
],
"a": 0
},
{
"q": "What happens when you use a variable that was never assigned?",
"w": "Unlike some languages, no silent default.",
"o": [
"A NameError is raised",
"It's nil",
"It's 0"
],
"a": 0
}
],
"exOut": "Integer\nFloat\nString\nSymbol\nTrueClass\nNilClass\ntrue\ntrue\n1267650600228229401496703205376\nInteger\n43\n42!\n9.0\nGOLD\na=2 b=1\n40\nNameError: never_assigned doesn't exist"
},
{
"t": "Numbers",
"m": 12,
"b": "<p>Ruby keeps integers and floats distinct, and integer arithmetic is exact:</p>\n<pre><code>7 / 2          # 3       Integer division (rounds toward negative infinity: -7 / 2 is -4)\n7 % 2          # 1       -7 % 2 is 1 (sign follows the divisor)\n7.0 / 2        # 3.5     a Float anywhere makes the result Float\n7.fdiv(2)      # 3.5\n17.divmod(5)   # [3, 2]\n2**10          # 1024\n4.29.round(1)  # 4.3     .round, .floor, .ceil, .truncate\n1205.digits    # [5, 0, 2, 1]\n0.1 + 0.2 == 0.3   # false: binary floating point</code></pre>\n<ul><li>Note Ruby's floor division: <code>-7 / 2</code> is <code>-4</code>, unlike C, Go and Rust (<code>-3</code>). For money that's always positive this doesn't matter, but know it.</li><li>Money: integer cents, or <code>BigDecimal</code> (<code>require \"bigdecimal\"</code>) for exact decimals.</li><li>Number methods read nicely: <code>5.between?(1, 10)</code>, <code>-3.abs</code>, <code>10.clamp(0, 5)</code>, <code>1234567.to_s.reverse.scan(/\\d{1,3}/).join(\",\").reverse</code> for thousands separators.</li><li><code>Integer.sqrt(17)</code>, <code>Math.sqrt</code>, <code>rand</code> (avoid in programs whose output must be checked).</li></ul>",
"ex": "puts 7 / 2, -7 / 2, 7 % 2, -7 % 2\nputs 7.0 / 2, 7.fdiv(2)\nq, r = 17.divmod(5)\nputs \"17 = 5 * #{q} + #{r}\"\nputs 2**10, 4.29.round(1), 4.5.floor, 4.1.ceil\nputs 0.1 + 0.2 == 0.3, (0.1 + 0.2 - 0.3).abs < 1e-9\nputs 5.between?(1, 10), -3.abs, 10.clamp(0, 5)\ncents = 1205\nputs \"$#{cents / 100}.#{format(\"%02d\", cents % 100)}\"\nputs 1234567.to_s.reverse.scan(/\\d{1,3}/).join(\",\").reverse\nrequire \"bigdecimal\"\nputs (BigDecimal(\"0.1\") + BigDecimal(\"0.2\") == BigDecimal(\"0.3\"))",
"task": "<p>A delivery pays 250 cents plus 62 cents per mile, with miles 8.4. Compute the pay in whole cents with <code>(250 + 62 * miles).round</code> and print <code>771</code>; split it into dollars and cents with <code>divmod(100)</code> and print <code>$7.71</code> (pad the cents with <code>format(\"%02d\", c)</code>); then print the tip pool share <code>4135 * 6 / 17</code> as an integer and as a float rounded to 2 places: <code>1459 1459.41</code>.</p>",
"st": "miles = 8.4",
"ck": "assert(/\\.round/.test(code), \"Round with .round.\");\nassert(/divmod\\(100\\)/.test(code), \"Split with divmod(100).\");\nassert(out.trim() === \"771\\n$7.71\\n1459 1459.41\", \"Check the three lines.\");",
"h": "dollars, c = pay.divmod(100)",
"s": "miles = 8.4\npay = (250 + 62 * miles).round\nputs pay\ndollars, c = pay.divmod(100)\nputs \"$#{dollars}.#{format(\"%02d\", c)}\"\nputs \"#{4135 * 6 / 17} #{(4135 * 6.0 / 17).round(2)}\"",
"deeper": "<p>62 × 8.4 is 520.8000000000001 in binary floating point, so the total is 770.8000000000001, and <code>.round</code> gives 771. Converting to integer cents immediately after any float calculation, as here, keeps money exact from then on.</p>\n<p>Ruby's floor division (<code>-7 / 2 == -4</code>) matches Python's and mathematical convention: <code>a == b * (a / b) + a % b</code> always holds with a remainder that has the divisor's sign.</p>",
"terms": [
[
"integer division",
"/ on two Integers, rounding toward negative infinity."
],
[
"divmod",
"Returns quotient and remainder together."
],
[
"BigDecimal",
"Exact decimal arithmetic from the standard library."
],
[
"fdiv",
"Float division of integers."
]
],
"mistakes": [
"Expecting 7 / 2 to be 3.5.",
"Assuming -7 / 2 is -3.",
"Floats for money."
],
"recap": [
"Integer / truncates toward -∞; Float / doesn't.",
"divmod, round, floor, ceil.",
"Integer cents or BigDecimal.",
"Unlimited integers."
],
"qs": [
{
"q": "What's printed?",
"w": "Integer division and remainder.",
"p": 1,
"c": "puts \"#{9 / 4} #{9 % 4}\"",
"a": "2 1"
},
{
"q": "What's printed?",
"w": "Rounds toward negative infinity.",
"p": 1,
"c": "puts -9 / 4",
"a": "-3"
},
{
"q": "What's printed?",
"w": "Float division.",
"p": 1,
"c": "puts 9.fdiv(4)",
"a": "2.25"
},
{
"q": "What does 17.divmod(5) return?",
"w": "Quotient and remainder.",
"o": [
"[3, 2]",
"[3.4]",
"3"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Ruby rounds this value half away from zero here.",
"p": 1,
"c": "puts 2.675.round(2)",
"a": "2.68"
},
{
"q": "Which standard library class gives exact decimal arithmetic?",
"w": "require \"bigdecimal\".",
"o": [
"BigDecimal",
"Float",
"Decimal64"
],
"a": 0
}
],
"exOut": "3\n-4\n1\n1\n3.5\n3.5\n17 = 5 * 3 + 2\n1024\n4.3\n4\n5\nfalse\ntrue\ntrue\n3\n5\n$12.05\n1,234,567\ntrue"
},
{
"t": "Strings",
"m": 14,
"b": "<p>Ruby's strings are rich objects:</p>\n<pre><code>name = \"Nigel\"\n\"Hello, #{name}!\"          # interpolation (double quotes only)\n'Hello, #{name}!'          # single quotes: literal\n\"oats\" + \" milk\"           # concatenation; \"ab\" * 3 repeats\n\"rolled oats\".upcase / .capitalize / .split / .strip / .length\n\"SKU-1042\"[4..]            # \"1042\"   slicing with ranges\n\"SKU-1042\".start_with?(\"SKU\") ; .include?(\"10\") ; .sub(\"-\", \"\") ; .gsub(\"0\", \"o\")\n\"café\".length              # 4 characters (bytesize is 5)\n&lt;&lt;~TEXT                     # squiggly heredoc: strips the common indentation\n  Order for #{name}\nTEXT</code></pre>\n<ul><li>Strings are mutable: <code>s &lt;&lt; \"more\"</code> appends in place. Add <code># frozen_string_literal: true</code> at the top of a file to make literals immutable (common in modern code; it catches accidental mutation).</li><li>Methods with <code>!</code> modify in place: <code>s.upcase!</code>.</li><li><code>length</code> counts characters (UTF-8 aware); <code>bytesize</code> counts bytes.</li><li><code>%w[oats tea rice]</code> builds an array of words.</li></ul>",
"ex": "name = \"Nigel\"\nputs \"Hello, #{name}!\", 'Hello, #{name}!'\nputs \"oats\" + \" milk\", \"ab\" * 3\nputs \"rolled oats\".upcase, \"rolled oats\".capitalize, \"  padded  \".strip + \"|\"\nputs \"SKU-1042\"[4..], \"SKU-1042\"[0, 3], \"SKU-1042\"[-2..]\nputs \"SKU-1042\".start_with?(\"SKU\"), \"SKU-1042\".include?(\"10\")\nputs \"SKU-1042\".sub(\"-\", \"\"), \"banana\".gsub(\"a\", \"o\"), \"banana\".count(\"a\")\nputs \"café\".length, \"café\".bytesize, \"café\".upcase\nwords = \"oat milk bar\".split\nputs words.length, words.join(\"-\")\nnote = <<~TEXT\n  Order for #{name}\n    deliver by 6pm\nTEXT\nputs note\ns = +\"open\"\ns << \"ing\"\nputs s\nputs %w[oats tea rice].last",
"task": "<p>Clean up a customer name and make a pickup code. Given <code>raw = \"  josé ramírez \"</code>: strip it, capitalise each word (<code>split.map(&amp;:capitalize).join(\" \")</code>) and print <code>José Ramírez</code>; print its byte size and character count (<code>14 12</code>); then build a pickup code from the first character of each word plus the character count: <code>JR12</code>.</p>",
"st": "raw = \"  josé ramírez \"",
"ck": "assert(/\\.strip/.test(code) && /capitalize/.test(code), \"Use strip and capitalize.\");\nassert(/bytesize/.test(code), \"Print the byte size with bytesize.\");\nassert(out.trim() === \"José Ramírez\\n14 12\\nJR12\", \"Check the three lines.\");",
"h": "code = name.split.map { |w| w[0] }.join + name.length.to_s",
"s": "raw = \"  josé ramírez \"\nname = raw.strip.split.map(&:capitalize).join(\" \")\nputs name\nputs \"#{name.bytesize} #{name.length}\"\nputs name.split.map { |w| w[0] }.join + name.length.to_s",
"deeper": "<p>Ruby's string methods are Unicode-aware by default: <code>\"josé\".capitalize</code> and <code>\"café\".upcase</code> handle accented letters correctly, and indexing works in characters. Compare PHP, where the same task needed the separate <code>mb_</code> functions.</p>\n<p><code>&amp;:capitalize</code> is shorthand for <code>{ |w| w.capitalize }</code>: the <code>&amp;</code> turns the symbol into a block that calls that method. You'll use it constantly from Level 1.</p>",
"terms": [
[
"interpolation",
"#{expr} inside double quotes."
],
[
"heredoc",
"A multi-line string literal; <<~ strips indentation."
],
[
"bytesize",
"The number of bytes in a string."
],
[
"frozen string literal",
"A magic comment making string literals immutable."
]
],
"mistakes": [
"Interpolation in single quotes.",
"Mutating a shared string with << unexpectedly.",
"bytesize where length is meant."
],
"recap": [
"\"#{x}\" vs '#{x}'.",
"Slicing with ranges and negative indexes.",
"sub/gsub, split/join, strip.",
"length vs bytesize."
],
"qs": [
{
"q": "What's printed?",
"w": "Single quotes don't interpolate.",
"p": 1,
"c": "x = 5\nputs '#{x}' + \"#{x}\"",
"a": "#{x}5"
},
{
"q": "What's printed?",
"w": "An inclusive range.",
"p": 1,
"c": "puts \"hello\"[1..3]",
"a": "ell"
},
{
"q": "What's printed?",
"w": "Three parts.",
"p": 1,
"c": "puts \"a-b-c\".split(\"-\").length",
"a": "3"
},
{
"q": "What does \"naïve\".length count?",
"w": "bytesize counts bytes.",
"o": [
"Characters (5)",
"Bytes (6)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "String repetition.",
"p": 1,
"c": "puts \"Ruby\" * 2",
"a": "RubyRuby"
},
{
"q": "What does a method ending in ! usually do?",
"w": "upcase vs upcase!.",
"o": [
"Modifies the object in place",
"Raises an error",
"Returns a boolean"
],
"a": 0
}
],
"exOut": "Hello, Nigel!\nHello, #{name}!\noats milk\nababab\nROLLED OATS\nRolled oats\npadded|\n1042\nSKU\n42\ntrue\ntrue\nSKU1042\nbonono\n3\n4\n5\nCAFÉ\n3\noat-milk-bar\nOrder for Nigel\n  deliver by 6pm\nopening\nrice"
},
{
"t": "Formatted output",
"m": 12,
"b": "<p><code>format</code> (also called <code>sprintf</code>, or the <code>%</code> operator on strings) uses the familiar format codes:</p>\n<pre><code>format(\"%-10s %3d %8.2f\", \"bananas\", 6, 1.5)   # \"bananas      6     1.50\"\n\"%05d\" % 42                                     # \"00042\"\n\"%s x%d\" % [\"oats\", 3]                          # several values: an array\nformat(\"$%d.%02d\", 12, 5)                       # \"$12.05\"\nformat(\"%<name>s owes %<amount>d\", name: \"Ana\", amount: 5)   # named references\n\n\"oats\".ljust(10, \".\")   # \"oats......\"\n\"7\".rjust(3, \"0\")       # \"007\"\n\"menu\".center(12, \"*\")  # \"****menu****\"</code></pre>\n<ul><li><code>%s</code> calls <code>to_s</code>; <code>%p</code> calls <code>inspect</code>.</li><li><code>%.2f</code> rounds for display. Keep calculations in integer cents and format at the end.</li><li>Thousands separators aren't built into format; use the digit-grouping trick from the Numbers lesson, or a helper.</li></ul>",
"ex": "puts format(\"%-10s %3d %8.2f\", \"bananas\", 6, 1.5)\nputs \"%05d\" % 42\nputs \"%s x%d\" % [\"oats\", 3]\nputs format(\"$%d.%02d\", 12, 5)\nputs format(\"%<name>s owes $%<amount>.2f\", name: \"Ana\", amount: 5.5)\nputs \"oats\".ljust(10, \".\") + \"|\"\nputs \"7\".rjust(3, \"0\"), \"menu\".center(12, \"*\")\nputs format(\"%x %o %b %e\", 255, 8, 5, 12345.678)\nputs format(\"%p vs %s\", \"quoted\", \"plain\")",
"task": "<p>Print an aligned receipt. Items are given in cents: bananas ×6 at 25, coffee ×1 at 1199, eggs ×2 at 349. For each line use <code>format(\"%-10s %3d %8s\", ...)</code> with the line total formatted from cents as <code>\"%d.%02d\"</code>, then print <code>TOTAL $20.47</code>.</p>\n<pre><code>bananas      6     1.50\ncoffee       1    11.99\neggs         2     6.98\nTOTAL $20.47</code></pre>",
"st": "items = [[\"bananas\", 6, 25], [\"coffee\", 1, 1199], [\"eggs\", 2, 349]]",
"ck": "assert(/format\\(\\s*\"%-10s %3d %8s\"/.test(code), \"Use format(\\\"%-10s %3d %8s\\\", ...).\");\nassert(out.replace(/\\s+$/, \"\") === \"bananas      6     1.50\\ncoffee       1    11.99\\neggs         2     6.98\\nTOTAL $20.47\", \"Check the alignment and totals.\");",
"h": "items.each { |name, qty, cents| line = qty * cents; puts format(\"%-10s %3d %8s\", name, qty, format(\"%d.%02d\", *line.divmod(100))) }",
"s": "items = [[\"bananas\", 6, 25], [\"coffee\", 1, 1199], [\"eggs\", 2, 349]]\ntotal = 0\nitems.each do |name, qty, cents|\n  line = qty * cents\n  total += line\n  puts format(\"%-10s %3d %8s\", name, qty, format(\"%d.%02d\", *line.divmod(100)))\nend\nputs format(\"TOTAL $%d.%02d\", *total.divmod(100))",
"deeper": "<p><code>*line.divmod(100)</code> uses the splat operator to spread the two-element array into two separate arguments for <code>format</code>. The block parameters <code>|name, qty, cents|</code> do the opposite: they destructure each inner array.</p>\n<p>The output matches the receipt from every other course: format strings are nearly a universal language.</p>",
"terms": [
[
"format / sprintf",
"Builds a string from a format and values."
],
[
"% (String)",
"\"fmt\" % values, shorthand for format."
],
[
"ljust / rjust / center",
"Pad a string to a width."
],
[
"splat (*)",
"Spreads an array into separate arguments."
]
],
"mistakes": [
"%d for floats (truncates).",
"Forgetting the array with % and several values.",
"Float maths for money."
],
"recap": [
"format(\"%-10s %3d %8.2f\", ...).",
"\"%05d\" % n, named %<x>s.",
"ljust, rjust, center.",
"Cents with %d.%02d."
],
"qs": [
{
"q": "What's printed?",
"w": "Right then left aligned.",
"p": 1,
"c": "puts format(\"[%5s][%-5s]\", \"ab\", \"ab\")",
"a": "[   ab][ab   ]"
},
{
"q": "What's printed?",
"w": "Two values in an array.",
"p": 1,
"c": "puts \"%03d-%s\" % [7, \"x\"]",
"a": "007-x"
},
{
"q": "What's printed?",
"w": "Padded on the left.",
"p": 1,
"c": "puts \"5\".rjust(3, \"0\")",
"a": "005"
},
{
"q": "How do you print a literal percent sign with format?",
"w": "% starts a directive.",
"o": [
"%%",
"\\%",
"%p"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2.25 is binary-exact; rounding goes to the even digit here.",
"p": 1,
"c": "puts format(\"%.1f\", 2.25)",
"a": "2.2"
},
{
"q": "Which method centers a string in a given width?",
"w": "\"x\".center(5).",
"o": [
"center",
"middle",
"pad"
],
"a": 0
}
],
"exOut": "bananas      6     1.50\n00042\noats x3\n$12.05\nAna owes $5.50\noats......|\n007\n****menu****\nff 10 101 1.234568e+04\n\"quoted\" vs plain"
},
{
"t": "Conditions",
"m": 12,
"b": "<p>Ruby's conditionals are expressions that return values:</p>\n<pre><code>tier = if cents &gt;= 100_000 then \"gold\"\n       elsif cents &gt;= 25_000 then \"silver\"\n       else \"standard\"\n       end\n\nfee = case miles                  # case/when with ranges\n      when 0...3 then 299\n      when 3...8 then 499\n      else 799\n      end\n\nrate = case day\n       when \"Sat\", \"Sun\" then 1.5\n       else 1.0\n       end\n\nputs \"rush\" if rush               # modifier form\nputs \"closed\" unless open         # unless = if not\nlabel = vip ? \"VIP\" : \"standard\"\ncity = customer&amp;.address&amp;.city    # safe navigation: nil if any link is nil</code></pre>\n<ul><li><strong>Only <code>nil</code> and <code>false</code> are falsy.</strong> <code>0</code>, <code>\"\"</code> and <code>[]</code> are all truthy, unlike PHP, JavaScript and Python. Test emptiness explicitly: <code>s.empty?</code>, <code>n.zero?</code>.</li><li><code>case</code> uses <code>===</code> under the hood, so <code>when</code> can be a value, a range, a class (<code>when Integer</code>) or a regex (<code>when /^SKU-/</code>).</li><li><code>&amp;&amp;</code>, <code>||</code>, <code>!</code> for logic (<code>and</code>/<code>or</code>/<code>not</code> exist but have low precedence; avoid them in conditions).</li><li><code>x ||= default</code> assigns only if x is nil or false.</li></ul>",
"ex": "def tier(cents)\n  if cents >= 100_000 then \"gold\"\n  elsif cents >= 25_000 then \"silver\"\n  else \"standard\"\n  end\nend\n\nputs tier(127_000), tier(25_000), tier(500)\n[1.5, 5, 12].each do |miles|\n  fee = case miles\n        when 0...3 then 299\n        when 3...8 then 499\n        else 799\n        end\n  print fee, \" \"\nend\nputs\n%w[Sat Tue].each { |d| puts \"#{d} #{case d when \"Sat\", \"Sun\" then 1.5 else 1.0 end}\" }\n[42, \"42\", :x, \"SKU-1\"].each do |v|\n  kind = case v\n         when Integer then \"integer\"\n         when /^SKU-/ then \"sku\"\n         when String then \"string\"\n         else \"other\"\n         end\n  print kind, \" \"\nend\nputs\nputs \"0 is truthy\" if 0\nputs \"empty string is truthy\" if \"\"\nname = nil\nname ||= \"guest\"\nputs name, nil&.length.inspect",
"task": "<p>Write <code>delivery_fee(miles, rush, member)</code> using <code>case miles</code> with ranges (under 3: 299, under 8: 499, otherwise 799), adding 200 for rush and halving with integer division for members; and <code>day_type(day)</code> using <code>case</code> with <code>when \"Sat\", \"Sun\"</code>. Print <code>299 699 499 weekend weekday</code> for (2.5, false, false), (5, true, false), (12, true, true), \"Sun\", \"Tue\".</p>",
"st": "",
"ck": "assert(/case\\s+miles/.test(code) && /when\\s+0\\.\\.\\.3/.test(code), \"Use case miles with ranges like 0...3.\");\nassert(/when\\s+\"Sat\",\\s*\"Sun\"/.test(code), \"Use when \\\"Sat\\\", \\\"Sun\\\".\");\nassert(out.trim() === \"299 699 499 weekend weekday\", \"Print 299 699 499 weekend weekday.\");",
"h": "fee += 200 if rush; member ? fee / 2 : fee",
"s": "def delivery_fee(miles, rush, member)\n  fee = case miles\n        when 0...3 then 299\n        when 3...8 then 499\n        else 799\n        end\n  fee += 200 if rush\n  member ? fee / 2 : fee\nend\n\ndef day_type(day)\n  case day\n  when \"Sat\", \"Sun\" then \"weekend\"\n  else \"weekday\"\n  end\nend\n\nputs [delivery_fee(2.5, false, false), delivery_fee(5, true, false), delivery_fee(12, true, true),\n      day_type(\"Sun\"), day_type(\"Tue\")].join(\" \")",
"deeper": "<p>Same rules and answers as the other courses. <code>case</code> with ranges reads like the business rule itself: \"when 0 up to 3, 299\". The three-dot range <code>0...3</code> excludes 3; two dots <code>0..3</code> would include it.</p>\n<p>The last expression in a method is its return value, so <code>member ? fee / 2 : fee</code> needs no <code>return</code>. Idiomatic Ruby uses explicit <code>return</code> mainly for early exits.</p>",
"terms": [
[
"truthy / falsy",
"Values treated as true / false; only nil and false are falsy in Ruby."
],
[
"case / when",
"Multi-way branching using ===."
],
[
"safe navigation (&.)",
"Calls a method only if the receiver isn't nil."
],
[
"||=",
"Assigns if the variable is nil or false."
]
],
"mistakes": [
"Treating 0 or \"\" as false.",
"0..3 when 0...3 was meant.",
"and/or in conditions (precedence surprises)."
],
"recap": [
"if/elsif/else/end as expressions.",
"case/when with values, ranges, classes, regexes.",
"Modifiers: x if cond, unless.",
"Only nil and false are falsy."
],
"qs": [
{
"q": "What's printed?",
"w": "0 is truthy in Ruby.",
"p": 1,
"c": "puts(0 ? \"truthy\" : \"falsy\")",
"a": "truthy"
},
{
"q": "What's printed?",
"w": "5 is in 5..9.",
"p": 1,
"c": "x = case 5\n    when 1..4 then \"low\"\n    when 5..9 then \"mid\"\n    end\nputs x",
"a": "mid"
},
{
"q": "What's printed?",
"w": "Three dots exclude the end.",
"p": 1,
"c": "puts (1...3).include?(3)",
"a": "false"
},
{
"q": "Which values are falsy in Ruby?",
"w": "Everything else is truthy.",
"o": [
"Only nil and false",
"nil, false, 0 and \"\"",
"false only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The second ||= does nothing.",
"p": 1,
"c": "v = nil\nv ||= 10\nv ||= 20\nputs v",
"a": "10"
},
{
"q": "What does a&.b return when a is nil?",
"w": "Safe navigation.",
"o": [
"nil",
"An error",
"false"
],
"a": 0
}
],
"exOut": "gold\nsilver\nstandard\n299 499 799 \nSat 1.5\nTue 1.0\ninteger string other sku \n0 is truthy\nempty string is truthy\nguest\nnil"
},
{
"t": "Loops and iterators",
"m": 12,
"b": "<p>Ruby programmers rarely write classic loops; they call iterator methods with <strong>blocks</strong>:</p>\n<pre><code>3.times { |i| puts i }                 # 0 1 2\n1.upto(5) { |n| ... }                  # 1..5; 10.downto(1)\n0.step(20, 5) { |n| ... }              # 0 5 10 15 20\n[450, 320].each { |tip| ... }\n[450, 320].each_with_index { |tip, i| ... }\n(1..10).each do |n|                    # do...end for multi-line blocks\n  next if n.odd?                       # skip\n  break if n &gt; 6                       # stop\n  puts n\nend\nwhile balance &lt; goal do ... end        # classic loops exist too\nuntil done do ... end\nloop do ... break if ... end</code></pre>\n<ul><li><code>{ }</code> for one-line blocks, <code>do ... end</code> for multi-line ones (a strong convention).</li><li>Block parameters go between pipes: <code>|tip, i|</code>.</li><li>Many iterators return useful values: <code>(1..4).sum</code>, <code>[3, 1].max</code>, <code>.count(&amp;:even?)</code>; Level 1 builds on this.</li><li><code>for x in list</code> exists but is rarely used (its variable leaks out of the loop).</li></ul>",
"ex": "3.times { |i| print i, \" \" }\nputs\n1.upto(4) { |n| print n, \" \" }\n10.downto(8) { |n| print n, \" \" }\n0.step(20, 5) { |n| print n, \" \" }\nputs\n[450, 320, 875].each_with_index { |tip, i| puts \"delivery #{i + 1}: #{tip}\" }\n(1..10).each do |n|\n  next if n.odd?\n  break if n > 6\n  print n, \" \"\nend\nputs\nbalance = 100\nweeks = 0\nwhile balance < 200\n  balance += 35\n  weeks += 1\nend\nputs \"#{weeks} weeks to reach #{balance}\"\nputs (1..4).sum, [3, 9, 1].max, (1..10).count(&:even?)",
"task": "<p>A courier's tips in cents: <code>tips = [450, 0, 320, 875, 0, 610, 200]</code>. Count the tipped deliveries with <code>each</code> and <code>next</code> on zeros (<code>5 tipped</code>); find the delivery number (1-based, with <code>each_with_index</code>) where the running total reaches 1500, using <code>break</code> (<code>1500 reached at delivery 4</code>); then with a <code>while</code> loop count how many more 300-cent tips reach 4000 in total (<code>need 6 more</code>).</p>",
"st": "tips = [450, 0, 320, 875, 0, 610, 200]",
"ck": "assert(/next/.test(code) && /break/.test(code), \"Use next and break.\");\nassert(/each_with_index/.test(code) && /while/.test(code), \"Use each_with_index and a while loop.\");\nassert(out.trim() === \"5 tipped\\n1500 reached at delivery 4\\nneed 6 more\", \"Check the three lines.\");",
"h": "tips.each_with_index { |t, i| running += t; if running >= 1500 then puts \"1500 reached at delivery #{i + 1}\"; break; end }",
"s": "tips = [450, 0, 320, 875, 0, 610, 200]\ntipped = 0\ntips.each do |t|\n  next if t.zero?\n  tipped += 1\nend\nputs \"#{tipped} tipped\"\nrunning = 0\ntips.each_with_index do |t, i|\n  running += t\n  if running >= 1500\n    puts \"1500 reached at delivery #{i + 1}\"\n    break\n  end\nend\ntotal = tips.sum\nmore = 0\nwhile total < 4000\n  total += 300\n  more += 1\nend\nputs \"need #{more} more\"",
"deeper": "<p>Same data and answers as the other courses' loop lessons. The idiomatic Ruby answer to the first part is a one-liner, <code>tips.count(&amp;:positive?)</code>, and Level 1 is largely about replacing loops with such methods.</p>\n<p>Blocks are the heart of Ruby: <code>times</code>, <code>each</code> and <code>upto</code> are ordinary methods that call your block, and Level 2 shows how to write methods that take blocks yourself (with <code>yield</code>).</p>",
"terms": [
[
"block",
"Code passed to a method with { } or do ... end."
],
[
"iterator",
"A method that calls a block for each element."
],
[
"next / break",
"Skip to the next iteration / leave the loop."
]
],
"mistakes": [
"for loops leaking their variable.",
"do...end vs { } precedence surprises with method arguments.",
"Classic loops where an iterator is clearer."
],
"recap": [
"times, upto, downto, step, each, each_with_index.",
"{ } one line, do...end multi-line.",
"next, break.",
"while / until / loop."
],
"qs": [
{
"q": "What's printed?",
"w": "1+2+3+4.",
"p": 1,
"c": "s = 0\n1.upto(4) { |n| s += n }\nputs s",
"a": "10"
},
{
"q": "What's printed?",
"w": "times starts at 0.",
"p": 1,
"c": "3.times { |i| print i }\nputs",
"a": "012"
},
{
"q": "What's printed?",
"w": "1, 3, 5, 7, 9.",
"p": 1,
"c": "puts (1..10).count(&:odd?)",
"a": "5"
},
{
"q": "What's printed?",
"w": "Step of 4 up to 10.",
"p": 1,
"c": "r = []\n0.step(10, 4) { |n| r << n }\nputs r.join(\",\")",
"a": "0,4,8"
},
{
"q": "Which block style is conventional for multi-line blocks?",
"w": "Braces for one-liners.",
"o": [
"do ... end",
"{ }",
"begin ... end"
],
"a": 0
},
{
"q": "What does next do inside a block?",
"w": "Like continue.",
"o": [
"Skips to the next iteration",
"Leaves the loop",
"Restarts the loop"
],
"a": 0
}
],
"exOut": "0 1 2 \n1 2 3 4 10 9 8 0 5 10 15 20 \ndelivery 1: 450\ndelivery 2: 320\ndelivery 3: 875\n2 4 6 \n3 weeks to reach 205\n10\n9\n5"
},
{
"t": "Parsing input safely",
"m": 12,
"b": "<p>Text from files, forms and users must be validated before use. Ruby offers lenient and strict conversions:</p>\n<pre><code>\"42abc\".to_i        # 42   lenient: takes the leading digits, never fails\n\"abc\".to_i          # 0    silently!\nInteger(\"42\")       # 42   strict: raises ArgumentError for bad input\nInteger(\"4a\", exception: false)   # nil instead of raising\nFloat(\"4.29\")       # 4.29\nInteger(\"08\", 10)   # 8    (Integer(\"08\") raises: leading 0 means octal)\n\"OATS,3\".split(\",\") # [\"OATS\", \"3\"]\nsku, qty = \"OATS,3\".split(\",\")\nif (m = \"3 x OATS\".match(/\\A(\\d+) x ([A-Z]+)\\z/))\n  qty, sku = m[1].to_i, m[2]\nend</code></pre>\n<ul><li>Use <code>to_i</code> only when garbage-becomes-zero is truly acceptable; otherwise use <code>Integer(...)</code>.</li><li>Anchor validation regexes with <code>\\A</code> and <code>\\z</code> (start and end of the string). <code>^</code> and <code>$</code> match at line boundaries in Ruby, so <code>\"OK\\nevil\"</code> would pass <code>/^OK$/</code>.</li><li>Money from text: parse the dollars and cents digits separately (no floats), or round immediately.</li></ul>",
"ex": "puts \"42abc\".to_i, \"abc\".to_i\nputs Integer(\"42\")\nbegin\n  Integer(\"4a\")\nrescue ArgumentError => e\n  puts \"ArgumentError: #{e.message}\"\nend\np Integer(\"4a\", exception: false)\nputs Integer(\"08\", 10), Float(\"4.29\")\nsku, qty = \"OATS,3\".split(\",\")\nputs \"#{sku} x#{qty}\"\nif (m = \"3 x OATS\".match(/\\A(\\d+) x ([A-Z]+)\\z/))\n  puts \"matched #{m[2]} #{m[1].to_i}\"\nend\nputs \"OK\\nevil\".match?(/^OK$/), \"OK\\nevil\".match?(/\\AOK\\z/)\nTAX_BP = 725\nputs (2000 * TAX_BP + 5000) / 10000",
"task": "<p>Parse the scanner line <code>\"SKU-1042,3,4.29,true\"</code>: split and destructure into <code>sku, qty_text, price_text, tax_text</code>; validate the quantity with <code>Integer(qty_text, exception: false)</code>, the price with an anchored regex <code>/\\A(\\d+)\\.(\\d{2})\\z/</code> (cents from the two groups, no floats) and taxable with <code>%w[true false].include?</code>. With <code>TAX_BP = 725</code> (half up), print <code>SKU-1042 3 x 429 = 1287 + tax 93</code>. Then check the quantity <code>\"three\"</code> and print <code>error: bad quantity</code>.</p>",
"st": "line = \"SKU-1042,3,4.29,true\"",
"ck": "assert(/TAX_BP\\s*=\\s*725/.test(code), \"Declare TAX_BP = 725.\");\nassert(/exception:\\s*false/.test(code), \"Use Integer(..., exception: false).\");\nassert(/\\\\A\\(\\\\d\\+\\)\\\\\\.\\(\\\\d\\{2\\}\\)\\\\z/.test(code), \"Validate the price with /\\\\A(\\\\d+)\\\\.(\\\\d{2})\\\\z/.\");\nassert(out.trim() === \"SKU-1042 3 x 429 = 1287 + tax 93\\nerror: bad quantity\", \"Check both lines.\");",
"h": "unit = m[1].to_i * 100 + m[2].to_i",
"s": "TAX_BP = 725\nline = \"SKU-1042,3,4.29,true\"\nsku, qty_text, price_text, tax_text = line.split(\",\")\nqty = Integer(qty_text, exception: false)\nm = price_text.match(/\\A(\\d+)\\.(\\d{2})\\z/)\nif qty.nil? || m.nil? || !%w[true false].include?(tax_text)\n  puts \"error: bad line\"\nelse\n  unit = m[1].to_i * 100 + m[2].to_i\n  sub = unit * qty\n  tax = tax_text == \"true\" ? (sub * TAX_BP + 5000) / 10_000 : 0\n  puts \"#{sku} #{qty} x #{unit} = #{sub} + tax #{tax}\"\nend\nputs \"error: bad quantity\" if Integer(\"three\", exception: false).nil?",
"deeper": "<p>Ruby's <code>^</code>/<code>$</code> versus <code>\\A</code>/<code>\\z</code> distinction has caused real security bugs in Rails apps: validating a URL or username with <code>/^...$/</code> lets a second line of malicious content through. Rails's own validators warn if you use <code>^</code> and <code>$</code> without the <code>multiline: true</code> option.</p>\n<p><code>if (m = ...)</code> assigns and tests in one step; the parentheses signal to readers (and silence Ruby's warning) that the assignment is intentional.</p>",
"terms": [
[
"Integer()",
"Strict conversion that raises on bad input."
],
[
"to_i",
"Lenient conversion that never fails."
],
[
"\\A / \\z",
"Start and end of the whole string in a regex."
],
[
"MatchData",
"The result of a successful match, indexable by group."
]
],
"mistakes": [
"to_i hiding bad data.",
"^ and $ for whole-string validation.",
"Floats when parsing prices."
],
"recap": [
"Integer(x, exception: false) to validate.",
"\\A...\\z anchors.",
"split + destructuring.",
"Parse cents from digits."
],
"qs": [
{
"q": "What's printed?",
"w": "Leading digits.",
"p": 1,
"c": "puts \"12 boxes\".to_i",
"a": "12"
},
{
"q": "What's printed?",
"w": "Strict conversion fails.",
"p": 1,
"c": "p Integer(\"12 boxes\", exception: false)",
"a": "nil"
},
{
"q": "Why use \\A and \\z instead of ^ and $ for validation in Ruby?",
"w": "Whole-string anchors.",
"o": [
"^ and $ match at line breaks, so multi-line input can sneak through",
"\\A is faster",
"^ doesn't work in Ruby"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Base 10 avoids the octal rule.",
"p": 1,
"c": "puts Integer(\"09\", 10) + 1",
"a": "10"
},
{
"q": "What's printed?",
"w": "Destructuring.",
"p": 1,
"c": "a, b = \"x:y\".split(\":\")\nputs b",
"a": "y"
},
{
"q": "Which conversion raises an error on invalid input?",
"w": "to_i returns 0.",
"o": [
"Integer(\"abc\")",
"\"abc\".to_i"
],
"a": 0
}
],
"exOut": "42\n0\n42\nArgumentError: invalid value for Integer(): \"4a\"\nnil\n8\n4.29\nOATS x3\nmatched OATS 3\ntrue\nfalse\n145"
},
{
"t": "Level project: a shift-pay calculator",
"m": 35,
"project": true,
"b": "<p>The shift-pay calculator from the other courses, in Ruby. Each record is <code>day,start,end,deliveries,tips</code> with times as <code>HH:MM</code> and tips in cents. Rules:</p>\n<ul><li>Base $18.50/hour per minute, half up: <code>(minutes * 1850 + 30) / 60</code>.</li><li>Weekend shifts (Sat, Sun) pay 1.5×: <code>(minutes * 1850 * 3 / 2 + 30) / 60</code>.</li><li>125 cents per delivery.</li><li>Minutes over 40 hours get an extra 0.5× base.</li><li>Lines that don't parse print <code>skip: &lt;line&gt;</code>.</li></ul>\n<pre><code>Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\nskip: Wed,9:00,17:xx,4,500\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\nweek 44:30, overtime 4:30, overtime pay $41.63\nTOTAL $1034.34</code></pre>",
"ex": "def to_minutes(text)\n  m = text.match(/\\A(\\d{1,2}):(\\d{2})\\z/) or return nil\n  h = Integer(m[1], 10)\n  min = Integer(m[2], 10)\n  h <= 23 && min <= 59 ? h * 60 + min : nil\nend\n\n%w[09:30 17:xx 25:00 08:05].each { |t| puts \"#{t} -> #{to_minutes(t) || \"invalid\"}\" }",
"task": "<p>Implement the calculator for the records in the starter, with helpers <code>to_minutes</code> (returns nil for bad times), <code>money(cents)</code> and <code>hm(minutes)</code>.</p>",
"st": "RECORDS = <<~CSV\n  Mon,08:00,16:30,4,1250\n  Tue,09:00,18:00,0,0\n  Wed,9:00,17:xx,4,500\n  Thu,07:45,18:00,6,2175\n  Sat,10:00,17:00,9,3620\n  Fri,08:15,18:00,2,800\nCSV",
"ck": "assert(/def\\s+money/.test(code) && /def\\s+hm/.test(code) && /def\\s+to_minutes/.test(code), \"Write to_minutes, money and hm.\");\nassert(/each_line|lines|split\\(\"\\\\n\"\\)/.test(code), \"Process the records line by line.\");\nassert(out.trim() === \"Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\\nskip: Wed,9:00,17:xx,4,500\\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\\nweek 44:30, overtime 4:30, overtime pay $41.63\\nTOTAL $1034.34\", \"Check the report line by line.\");",
"h": "base = %w[Sat Sun].include?(day) ? (minutes * BASE * 3 / 2 + 30) / 60 : (minutes * BASE + 30) / 60",
"s": "RECORDS = <<~CSV\n  Mon,08:00,16:30,4,1250\n  Tue,09:00,18:00,0,0\n  Wed,9:00,17:xx,4,500\n  Thu,07:45,18:00,6,2175\n  Sat,10:00,17:00,9,3620\n  Fri,08:15,18:00,2,800\nCSV\n\nBASE_CENTS_PER_HOUR = 1850\n\ndef to_minutes(text)\n  m = text.match(/\\A(\\d{1,2}):(\\d{2})\\z/) or return nil\n  h = Integer(m[1], 10)\n  min = Integer(m[2], 10)\n  h <= 23 && min <= 59 ? h * 60 + min : nil\nend\n\ndef money(cents)\n  format(\"$%d.%02d\", *cents.divmod(100))\nend\n\ndef hm(minutes)\n  format(\"%d:%02d\", *minutes.divmod(60))\nend\n\nweek_minutes = 0\ntotal = 0\nRECORDS.each_line(chomp: true) do |line|\n  day, start_text, end_text, del_text, tip_text = line.split(\",\")\n  start = to_minutes(start_text.to_s)\n  finish = to_minutes(end_text.to_s)\n  deliveries = Integer(del_text.to_s, 10, exception: false)\n  tips = Integer(tip_text.to_s, 10, exception: false)\n  if [start, finish, deliveries, tips].any?(&:nil?) || finish <= start\n    puts \"skip: #{line}\"\n    next\n  end\n  minutes = finish - start\n  base = if %w[Sat Sun].include?(day)\n           (minutes * BASE_CENTS_PER_HOUR * 3 / 2 + 30) / 60\n         else\n           (minutes * BASE_CENTS_PER_HOUR + 30) / 60\n         end\n  delivery_pay = deliveries * 125\n  puts format(\"%s %5s base %s deliveries %s tips %s\", day, hm(minutes), money(base), money(delivery_pay), money(tips))\n  week_minutes += minutes\n  total += base + delivery_pay + tips\nend\novertime = [week_minutes - 40 * 60, 0].max\not_pay = (overtime * BASE_CENTS_PER_HOUR / 2 + 30) / 60\ntotal += ot_pay\nputs \"week #{hm(week_minutes)}, overtime #{hm(overtime)}, overtime pay #{money(ot_pay)}\"\nputs \"TOTAL #{money(total)}\"",
"deeper": "<p>Same records, same $1034.34 as the Go, Rust, PHP and Bash versions. Ruby's integer division truncates (all values here are positive), so the formulas carry over unchanged; the Ruby-specific parts are the helpers: <code>divmod</code> with a splat for formatting, <code>any?(&amp;:nil?)</code> to check all parsed values at once, and <code>each_line(chomp: true)</code> to iterate lines without trailing newlines.</p>\n<p><code>m = ... or return nil</code> uses the low-precedence <code>or</code> deliberately: \"assign, or if that's nil, return\". It's one of the few idiomatic uses of <code>and</code>/<code>or</code>.</p>",
"terms": [
[
"each_line",
"Iterates over a string's lines."
],
[
"splat",
"*array spreading elements into arguments."
],
[
"any?",
"True if the block is true for any element."
]
],
"mistakes": [
"to_i accepting \"17:xx\" as 17.",
"Integer(\"08\") without base 10.",
"Float maths in pay formulas."
],
"recap": [
"Validate with regex and Integer(..., 10, exception: false).",
"Integer formulas for money.",
"format with divmod.",
"Skip bad lines and continue."
],
"mac": "<p>On your Mac, read the records from a file: <code>File.foreach(\"shifts.csv\", chomp: true) do |line| ... end</code>. Add a Sunday shift and check the weekend rate.</p>",
"qs": [
{
"q": "How many minutes is 07:45 to 18:00?",
"w": "10 h 15 min.",
"a": "615"
},
{
"q": "Why use Integer(m[1], 10) rather than Integer(m[1])?",
"w": "The leading-zero rule.",
"o": [
"Integer(\"08\") is treated as octal and raises",
"Base 10 is faster",
"Integer requires a base"
],
"a": 0
},
{
"q": "How many overtime minutes is a 44:30 week?",
"w": "2670 - 2400.",
"a": "270"
},
{
"q": "What does any?(&:nil?) check?",
"w": "One bad value skips the line.",
"o": [
"Whether any element is nil",
"Whether the array is empty",
"Whether all elements are nil"
],
"a": 0
},
{
"q": "Why is the Wed line skipped?",
"w": "to_minutes returns nil.",
"o": [
"17:xx doesn't match the time pattern",
"Wednesday isn't paid",
"It has too many fields"
],
"a": 0
},
{
"q": "What does format(\"%d:%02d\", *515.divmod(60)) print?",
"w": "515 = 8 × 60 + 35.",
"a": "8:35"
}
],
"exOut": "09:30 -> 570\n17:xx -> invalid\n25:00 -> invalid\n08:05 -> 485"
}
],
"predict": [
{
"c": "puts \"#{7 / 2} #{7 / 2.0}\"",
"o": [
"3 3.5",
"3.5 3.5"
],
"a": "3 3.5",
"why": "Integer division, then float division."
},
{
"c": "puts [0, \"\", nil, false].count { |v| v }",
"o": [
"2",
"0"
],
"a": "2",
"why": "0 and \"\" are truthy."
},
{
"c": "puts \"%.2f\" % 1.005",
"o": [
"1.00",
"1.01"
],
"a": "1.00",
"why": "1.005 is stored as slightly less than 1.005."
},
{
"c": "puts \"Total: \" + 5.to_s",
"o": [
"Total: 5",
"An error"
],
"a": "Total: 5",
"why": "to_s converts the number."
},
{
"c": "x = case 3 when 1..2 then \"a\" when 3..4 then \"b\" end\nputs x",
"o": [
"b",
"a"
],
"a": "b",
"why": "3 is in 3..4."
},
{
"c": "puts \"abc\"[5].inspect",
"o": [
"nil",
"An error"
],
"a": "nil",
"why": "Out-of-range indexes give nil."
},
{
"c": "puts (1..5).step(2).to_a.join(\" \")",
"o": [
"1 3 5",
"1 2 3 4 5"
],
"a": "1 3 5",
"why": "Every second value."
},
{
"c": "s = \"hi\"\nt = s\nt << \"!\"\nputs s",
"o": [
"hi!",
"hi"
],
"a": "hi!",
"why": "Both names refer to one string."
},
{
"c": "puts \"8\".to_i + \"8\".to_f",
"o": [
"16.0",
"16"
],
"a": "16.0",
"why": "Integer + Float is a Float."
},
{
"c": "puts 10.0 / 3 == 10.fdiv(3)",
"o": [
"true",
"false"
],
"a": "true",
"why": "Both are Float division."
}
],
"bugs": [
{
"c": "hours = 7\nrate = 1850\nputs hours / 2 * rate",
"o": "6475",
"tip": "hours / 2 is integer division (3), dropping the half hour. Multiply first.",
"fix": "hours = 7\nrate = 1850\nputs hours * rate / 2"
},
{
"c": "stock = 0\nputs stock ? \"in stock\" : \"sold out\"",
"o": "sold out",
"tip": "0 is truthy in Ruby, so the condition is always true. Test the number explicitly.",
"fix": "stock = 0\nputs stock.positive? ? \"in stock\" : \"sold out\""
},
{
"c": "name = \"Zoë\"\nputs 'Hello, #{name}!'",
"o": "Hello, Zoë!",
"tip": "Single quotes don't interpolate. Use double quotes.",
"fix": "name = \"Zoë\"\nputs \"Hello, #{name}!\""
},
{
"c": "miles = 3\nfee = case miles\n      when 0..3 then 299\n      when 3..8 then 499\n      end\nputs fee",
"o": "499",
"tip": "0..3 includes 3, so 3 miles gets the short fee. Use 0...3.",
"fix": "miles = 3\nfee = case miles\n      when 0...3 then 299\n      when 3...8 then 499\n      end\nputs fee"
},
{
"c": "start = \"08:30\"\nh, m = start.split(\":\")\nputs Integer(h) * 60 + Integer(m)",
"o": "510",
"tip": "Integer(\"08\") treats the leading 0 as octal and raises. Pass base 10.",
"fix": "start = \"08:30\"\nh, m = start.split(\":\")\nputs Integer(h, 10) * 60 + Integer(m, 10)"
},
{
"c": "price = 4.35\nputs (price * 100).to_i",
"o": "435",
"tip": "4.35 * 100 is 434.99999999999994, and to_i truncates. Round.",
"fix": "price = 4.35\nputs (price * 100).round"
},
{
"c": "qty = \"3x\".to_i\nputs qty > 0 ? \"ok #{qty}\" : \"bad\"",
"o": "bad",
"tip": "to_i silently accepts \"3x\" as 3. Use Integer(..., exception: false).",
"fix": "qty = Integer(\"3x\", exception: false)\nputs qty && qty > 0 ? \"ok #{qty}\" : \"bad\""
},
{
"c": "c = 1205\nputs \"$#{c / 100}.#{c % 100}\"",
"o": "$12.05",
"tip": "5 cents prints as .5. Pad with format.",
"fix": "c = 1205\nputs format(\"$%d.%02d\", c / 100, c % 100)"
}
]
});
