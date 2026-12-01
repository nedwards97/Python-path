/* generated from course-src/ruby/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Text, patterns, dates and data pipelines",
"blurb": "Ruby's text superpowers: string transformation with gsub, tr and scan, regular expressions with named captures, replacement with blocks and splitting, dates and times with Time and Date, reusable grouping methods that take blocks, and recursion over nested data with dig, ending with a sales-analytics pipeline that parses a raw log.",
"lessons": [
{
"t": "Transforming strings",
"m": 12,
"b": "<p>Beyond the basics, Ruby strings have methods for nearly every clean-up job:</p>\n<pre><code>\"SKU-10-42\".delete(\"-\")                     # \"SKU1042\"\n\"a\\r\\nb\".gsub(\"\\r\\n\", \"\\n\")                  # replace every occurrence\n\"{name} owes {n}\".gsub(/\\{(\\w+)\\}/, \"name\" =&gt; \"Ana\")   # no: see below\n\"cat\".tr(\"act\", \"ACT\")                       # character translation: \"CAT\"\n\"too    many\".squeeze(\" \")                   # collapse repeats\n\"banana\".scan(/an/)                          # [\"an\", \"an\"]\n\"Order {id} for {name}\".gsub(/\\{(\\w+)\\}/) { vars[$1.to_sym] }   # computed replacements\n\"rolled oats\".split.map(&amp;:capitalize).join(\" \")\n\"report\".ljust(10, \".\") ; \"x\".center(5, \"*\")\n\"ab\".each_char.to_a ; \"ab\".bytes ; \"héllo\".unicode_normalize</code></pre>\n<ul><li><code>sub</code> replaces the first match, <code>gsub</code> all of them; both accept a string, a regex, a hash of replacements, or a block.</li><li>Template filling with a block (<code>gsub(/\\{(\\w+)\\}/) { ... }</code>) is one pass, so inserted text is never re-replaced.</li><li><code>casecmp?(\"OATS\")</code> compares case-insensitively (Unicode-aware).</li><li><code>start_with?</code>, <code>end_with?</code>, <code>delete_prefix</code>, <code>delete_suffix</code> handle common edits clearly.</li></ul>",
"ex": "puts \"SKU-10-42\".delete(\"-\")\nputs \"a\\r\\nb\\rc\".gsub(/\\r\\n?/, \"\\n\").lines.length\nputs \"cat\".tr(\"act\", \"ACT\"), \"too    many   spaces\".squeeze(\" \")\nputs \"banana\".scan(/an/).length, \"banana\".count(\"a\")\nvars = { id: \"ord-7\", name: \"Nigel\" }\nputs \"Order {id} for {name}\".gsub(/\\{(\\w+)\\}/) { vars[$1.to_sym] }\nputs \"rolled oats\".split.map(&:capitalize).join(\" \")\nputs \"OATS\".casecmp?(\"oats\"), \"IMG_2041.JPG\".delete_prefix(\"IMG_\").delete_suffix(\".JPG\")\nputs \"Leave the order with the front desk\".scan(/\\S.{0,14}(?=\\s|\\z)/).join(\"|\")\nputs \"x\".center(5, \"*\"), \"12\".rjust(5, \"0\")",
"task": "<p>Normalise a product label and fill a receipt template. Given <code>label = \"  Rolled--OATS (Large) \"</code>: strip, downcase, replace <code>\"--\"</code> with a space, delete the parentheses with <code>delete(\"()\")</code>, and capitalise each word: print <code>Rolled Oats Large</code>. Then fill <code>\"{qty} x {item} = {total}\"</code> using <code>gsub</code> with a block and the hash <code>{ \"qty\" =&gt; 2, \"item\" =&gt; name, \"total\" =&gt; \"$6.98\" }</code>: <code>2 x Rolled Oats Large = $6.98</code>.</p>",
"st": "label = \"  Rolled--OATS (Large) \"",
"ck": "assert(/delete\\(\\s*\"\\(\\)\"\\s*\\)/.test(code), \"Remove parentheses with delete(\\\"()\\\").\");\nassert(/\\.gsub\\(\\/.*\\/\\)\\s*\\{/.test(code), \"Fill the template with gsub(/regex/) and a block.\");\nassert(out.trim() === \"Rolled Oats Large\\n2 x Rolled Oats Large = $6.98\", \"Check both lines.\");",
"h": "puts \"{qty} x {item} = {total}\".gsub(/\\{(\\w+)\\}/) { values[$1].to_s }",
"s": "label = \"  Rolled--OATS (Large) \"\nname = label.strip.downcase.gsub(\"--\", \" \").delete(\"()\").split.map(&:capitalize).join(\" \")\nputs name\nvalues = { \"qty\" => 2, \"item\" => name, \"total\" => \"$6.98\" }\nputs \"{qty} x {item} = {total}\".gsub(/\\{(\\w+)\\}/) { values[$1].to_s }",
"deeper": "<p>Inside a <code>gsub</code> block, <code>$1</code> is the first capture group of the current match (Ruby sets these \"last match\" globals for you). For anything bigger than a line, the block's single pass is what makes templating safe: a customer named <code>{total}</code> won't be replaced again.</p>\n<p>The example's <code>scan(/\\S.{0,14}(?=\\s|\\z)/)</code> is a one-line word wrapper: up to 15 characters ending before a space or the end, using a lookahead.</p>",
"terms": [
[
"gsub / sub",
"Replace all / the first match."
],
[
"tr",
"Translates characters."
],
[
"scan",
"Returns every match of a pattern."
],
[
"$1",
"The first capture group of the last match."
]
],
"mistakes": [
"Chained sub calls that re-replace inserted text.",
"Forgetting gsub returns a new string (gsub! changes in place).",
"Case-insensitive comparisons with downcase on both sides (casecmp? is clearer)."
],
"recap": [
"delete, tr, squeeze, scan.",
"gsub with string, regex, hash or block.",
"casecmp?, delete_prefix/suffix.",
"One-pass templates with blocks."
],
"qs": [
{
"q": "What's printed?",
"w": "e→i, l→p.",
"p": 1,
"c": "puts \"hello\".tr(\"el\", \"ip\")",
"a": "hippo"
},
{
"q": "What's printed?",
"w": "sub: first match only.",
"p": 1,
"c": "puts \"a-b-c\".sub(\"-\", \"+\")",
"a": "a+b-c"
},
{
"q": "What's printed?",
"w": "Repeated characters collapsed.",
"p": 1,
"c": "puts \"aaa\".squeeze",
"a": "a"
},
{
"q": "What does \"banana\".scan(/a/) return?",
"w": "Every match.",
"o": [
"[\"a\", \"a\", \"a\"]",
"3",
"true"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A block computes each replacement.",
"p": 1,
"c": "puts \"x1y22\".gsub(/\\d+/) { |m| \"<#{m}>\" }",
"a": "x<1>y<22>"
},
{
"q": "Which method compares two strings ignoring case?",
"w": "Unicode-aware.",
"o": [
"casecmp?",
"equal?",
"eql?"
],
"a": 0
}
],
"exOut": "SKU1042\n3\nCAT\ntoo many spaces\n2\n3\nOrder ord-7 for Nigel\nRolled Oats\ntrue\n2041\nLeave the order|with the front|desk\n**x**\n00012"
},
{
"t": "Regular expressions",
"m": 14,
"b": "<p>Regexes are built into Ruby's syntax: <code>/pattern/flags</code>.</p>\n<pre><code>\"SKU-1042\" =~ /\\d+/           # 4 (position of the match) or nil\n\"SKU-1042\".match?(/\\ASKU-\\d{4}\\z/)   # true/false, fastest\nm = \"SKU-1042\".match(/\\ASKU-(\\d{4})\\z/)\nm[1]                           # \"1042\"\nm = \"6:45 PM\".match(/(?&lt;h&gt;\\d{1,2}):(?&lt;m&gt;\\d{2})\\s*(?&lt;ap&gt;am|pm)/i)\nm[:h] ; m[:ap]                 # named captures\nif /(?&lt;sku&gt;[A-Z]+) x(?&lt;qty&gt;\\d+)/ =~ \"OATS x3\"   # named captures become local variables!\n  puts sku, qty\nend</code></pre>\n<table><tr><th>Syntax</th><th>Matches</th></tr>\n<tr><td><code>\\d \\w \\s</code></td><td>digit, word character, whitespace</td></tr><tr><td><code>[abc] [^0-9]</code></td><td>sets</td></tr><tr><td><code>* + ? {2,4}</code></td><td>repetition; add <code>?</code> for lazy</td></tr><tr><td><code>\\A \\z</code></td><td>start and end of the string (use for validation)</td></tr><tr><td><code>^ $</code></td><td>start and end of a <em>line</em></td></tr><tr><td><code>(?&lt;name&gt;...)</code></td><td>named group</td></tr><tr><td>flags <code>i m x</code></td><td>ignore case; <code>.</code> matches newlines; whitespace and comments</td></tr></table>\n<ul><li>Interpolate into regexes with <code>#{}</code>, escaping user text with <code>Regexp.escape</code>.</li><li>A regex <code>case</code> branch (<code>when /\\A\\d+\\z/</code>) is a neat way to classify input.</li></ul>",
"ex": "puts \"SKU-1042\" =~ /\\d+/\n%w[SKU-1042 sku-1042 SKU-10423 XSKU-1042].each do |code|\n  m = code.match(/\\ASKU-(\\d{4})\\z/)\n  puts \"#{code.ljust(10)}#{m ? \"number #{m[1]}\" : \"no match\"}\"\nend\nputs \"sku-1042\".match?(/\\Asku-\\d{4}\\z/i)\nt = \"Deliver at 6:45 PM please\".match(/(?<h>\\d{1,2}):(?<m>\\d{2})\\s*(?<ap>am|pm)/i)\nputs \"#{t[:h]} #{t[:m]} #{t[:ap].downcase}\"\nif /(?<sku>[A-Z]+) x(?<qty>\\d+)/ =~ \"OATS x3\"\n  puts \"#{sku} #{qty}\"\nend\nputs \"GREEN TEA\".match?(/\\bTEA\\b/), \"TEAPOT\".match?(/\\bTEA\\b/)\nputs \"<b>bold</b>\"[/<(.+)>/, 1], \"<b>bold</b>\"[/<(.+?)>/, 1]\nuser = \"3.49 (sale)\"\nputs \"now 3.49 (sale)!\".match?(/#{Regexp.escape(user)}/), Regexp.escape(user)",
"task": "<p>Validate and parse order lines like <code>\"3 x OATS @ 3.49\"</code> with one anchored regex using named groups <code>qty</code> (1–2 digits), <code>sku</code> (2–8 capital letters), <code>dollars</code> and <code>cents</code> (exactly two digits), allowing any spaces around <code>x</code> and <code>@</code>. For each line in the starter print <code>OATS 3 @ 349</code> (cents from the two groups) or <code>bad: &lt;line&gt;</code>.</p>",
"st": "lines = [\"3 x OATS @ 3.49\", \"12x TEA@4.50\", \"3 x oats @ 3.49\", \"100 x RICE @ 8.99\", \"2 x MILK @ 3.9\"]",
"ck": "assert(/\\(\\?<qty>/.test(code) && /\\(\\?<sku>/.test(code) && /\\(\\?<cents>/.test(code), \"Use named groups qty, sku and cents.\");\nassert(/\\\\A/.test(code) && /\\\\z/.test(code), \"Anchor with \\\\A and \\\\z.\");\nassert(out.trim() === \"OATS 3 @ 349\\nTEA 12 @ 450\\nbad: 3 x oats @ 3.49\\nbad: 100 x RICE @ 8.99\\nbad: 2 x MILK @ 3.9\", \"Check the five lines.\");",
"h": "LINE = /\\A(?<qty>\\d{1,2})\\s*x\\s*(?<sku>[A-Z]{2,8})\\s*@\\s*(?<dollars>\\d+)\\.(?<cents>\\d{2})\\z/",
"s": "lines = [\"3 x OATS @ 3.49\", \"12x TEA@4.50\", \"3 x oats @ 3.49\", \"100 x RICE @ 8.99\", \"2 x MILK @ 3.9\"]\nLINE = /\\A(?<qty>\\d{1,2})\\s*x\\s*(?<sku>[A-Z]{2,8})\\s*@\\s*(?<dollars>\\d+)\\.(?<cents>\\d{2})\\z/\nlines.each do |line|\n  m = line.match(LINE)\n  if m\n    puts \"#{m[:sku]} #{m[:qty]} @ #{m[:dollars].to_i * 100 + m[:cents].to_i}\"\n  else\n    puts \"bad: #{line}\"\n  end\nend",
"deeper": "<p>The <code>=~</code> form with named groups on the left (<code>/(?&lt;sku&gt;...)/ =~ str</code>) creates local variables <code>sku</code> and <code>qty</code>, which is concise but only works when the regex literal is on the left. With <code>match</code> and a MatchData object (as in the solution) the code is explicit and works with regexes stored in constants.</p>\n<p>Same lines and answers as the PHP regex lesson; Ruby's regex engine (Onigmo) is Perl-compatible in syntax for everything used here.</p>",
"terms": [
[
"MatchData",
"The object returned by match, indexable by group number or name."
],
[
"=~",
"Returns the match position or nil."
],
[
"match?",
"Tests for a match without creating MatchData."
],
[
"named capture",
"(?<name>...), readable as m[:name]."
]
],
"mistakes": [
"^ and $ for whole-string validation.",
"User text interpolated into a regex without Regexp.escape.",
"Greedy .+ where .+? was meant."
],
"recap": [
"/pattern/flags, match, match?, =~.",
"Groups: m[1], m[:name].",
"\\A \\z for validation.",
"Regexp.escape."
],
"qs": [
{
"q": "What's printed?",
"w": "The second group.",
"p": 1,
"c": "m = \"order 12-345\".match(/(\\d+)-(\\d+)/)\nputs m[2]",
"a": "345"
},
{
"q": "What's printed?",
"w": "Position of the first digit.",
"p": 1,
"c": "p(\"ab12\" =~ /\\d/)",
"a": "2"
},
{
"q": "What's printed?",
"w": "String#[] with a regex and group number.",
"p": 1,
"c": "puts \"abc\"[/b(.)/, 1]",
"a": "c"
},
{
"q": "What's printed?",
"w": "No match.",
"p": 1,
"c": "p \"x\" =~ /\\d/",
"a": "nil"
},
{
"q": "Which anchors mean the start and end of the whole string?",
"w": "^ and $ are per line.",
"o": [
"\\A and \\z",
"^ and $",
"\\b and \\B"
],
"a": 0
},
{
"q": "Which method tests for a match most efficiently, without capturing?",
"w": "Returns true/false.",
"o": [
"match?",
"match",
"scan"
],
"a": 0
}
],
"exOut": "4\nSKU-1042  number 1042\nsku-1042  no match\nSKU-10423 no match\nXSKU-1042 no match\ntrue\n6 45 pm\nOATS 3\ntrue\nfalse\nb>bold</b\nb\ntrue\n3\\.49\\ \\(sale\\)"
},
{
"t": "Splitting and replacing with patterns",
"m": 12,
"b": "<p>Regexes power splitting, scanning and replacement:</p>\n<pre><code>\"oats, tea; rice  milk\".split(/[\\s,;]+/)        # [\"oats\", \"tea\", \"rice\", \"milk\"]\n\"a,b,c\".split(\",\", 2)                            # [\"a\", \"b,c\"]   limit\n\"3 oats, 12 tea\".scan(/\\d+/)                     # [\"3\", \"12\"]\n\"oats=3 tea=12\".scan(/(\\w+)=(\\d+)/)              # [[\"oats\", \"3\"], [\"tea\", \"12\"]]\n\"5551234567\".sub(/(\\d{3})(\\d{3})(\\d{4})/, '(\\1) \\2-\\3')\n\"5551234567\".sub(/(?&lt;a&gt;\\d{3})(?&lt;b&gt;\\d{3})(?&lt;c&gt;\\d{4})/, '\\k&lt;a&gt;-\\k&lt;b&gt;-\\k&lt;c&gt;')\n\"soap $13.49\".gsub(/\\$(\\d+)\\.(\\d{2})/) { \"$#{...}\" }   # computed replacement\n\"too   many\".split                                # no argument: split on runs of whitespace</code></pre>\n<ul><li>In replacement strings, use single quotes for <code>\\1</code> (in double quotes write <code>\"\\\\1\"</code>).</li><li><code>scan</code> with groups returns an array of arrays, perfect for destructuring: <code>.each { |sku, qty| }</code>.</li><li><code>split</code> drops trailing empty strings unless you pass <code>-1</code> as the limit.</li></ul>",
"ex": "p \"oats, tea; rice  milk\".split(/[\\s,;]+/)\np \"a,b,c\".split(\",\", 2), \"a,,b,,\".split(\",\"), \"a,,b,,\".split(\",\", -1)\np \"3 oats, 12 tea\".scan(/\\d+/)\n\"oats=3 tea=12\".scan(/(\\w+)=(\\d+)/).each { |sku, qty| print \"#{sku}:#{qty} \" }\nputs\nputs \"5551234567\".sub(/(\\d{3})(\\d{3})(\\d{4})/, '(\\1) \\2-\\3')\nputs \"5551234567\".sub(/(?<a>\\d{3})(?<b>\\d{3})(?<c>\\d{4})/, '\\k<a>-\\k<b>-\\k<c>')\ntaxed = \"soap $13.49, bread $5.99\".gsub(/\\$(\\d+)\\.(\\d{2})/) do\n  cents = $1.to_i * 100 + $2.to_i\n  cents += (cents * 725 + 5000) / 10_000\n  format(\"$%d.%02d\", *cents.divmod(100))\nend\nputs taxed\np \"too   many  spaces\".split",
"task": "<p>A courier's notes contain amounts like <code>$12.50</code> and ten-digit phone numbers. From the note in the starter print all amounts in cents using <code>scan</code> with two groups (<code>1250 875 300</code>), their total (<code>total 2425</code>), and the note with phone numbers masked to their last four digits using <code>gsub</code> and a group (<code>***-***-4567</code>).</p>",
"st": "note = \"Tip $12.50 from 5551234567, then $8.75 and a $3.00 tip; call 5559876543 if late.\"",
"ck": "assert(/scan\\(/.test(code) && /gsub\\(/.test(code), \"Use scan and gsub.\");\nassert(out.trim() === \"1250 875 300\\ntotal 2425\\nTip $12.50 from ***-***-4567, then $8.75 and a $3.00 tip; call ***-***-6543 if late.\", \"Check the three lines.\");",
"h": "note.gsub(/\\b\\d{6}(\\d{4})\\b/, '***-***-\\1')",
"s": "note = \"Tip $12.50 from 5551234567, then $8.75 and a $3.00 tip; call 5559876543 if late.\"\ncents = note.scan(/\\$(\\d+)\\.(\\d{2})/).map { |d, c| d.to_i * 100 + c.to_i }\nputs cents.join(\" \")\nputs \"total #{cents.sum}\"\nputs note.gsub(/\\b\\d{6}(\\d{4})\\b/, '***-***-\\1')",
"deeper": "<p>Same note and answers as the PHP lesson. Masking personal data before it reaches logs is a legal requirement in many places (GDPR, PCI DSS for card numbers); one tested helper with a regex is far safer than ad-hoc slicing.</p>\n<p>The example's <code>split(\",\")</code> versus <code>split(\",\", -1)</code> shows a classic CSV pitfall: without <code>-1</code>, trailing empty fields vanish, so a row's field count changes.</p>",
"terms": [
[
"split with regex",
"Splits on any match of a pattern."
],
[
"scan with groups",
"Returns an array of group arrays."
],
[
"\\1 / \\k<name>",
"Backreferences in replacement strings."
],
[
"limit (split)",
"Caps the number of pieces; -1 keeps trailing empties."
]
],
"mistakes": [
"\"\\1\" in double quotes (it's a control character).",
"Losing trailing empty fields with split.",
"Splitting CSV with quotes by hand."
],
"recap": [
"split(/re/), split(sep, limit).",
"scan with and without groups.",
"sub/gsub with \\1 or a block.",
"'\\1' in single quotes."
],
"qs": [
{
"q": "What's printed?",
"w": "Split on digits.",
"p": 1,
"c": "p \"a1b2\".split(/\\d/)",
"a": "[\"a\", \"b\"]"
},
{
"q": "What's printed?",
"w": "Groups swapped.",
"p": 1,
"c": "puts \"hello world\".sub(/(\\w+) (\\w+)/, '\\2 \\1')",
"a": "world hello"
},
{
"q": "What's printed?",
"w": "Trailing empties dropped.",
"p": 1,
"c": "puts \"a,b,,\".split(\",\").length",
"a": "2"
},
{
"q": "What does \"a=1 b=2\".scan(/(\\w)=(\\d)/) return?",
"w": "One array per match.",
"o": [
"[[\"a\", \"1\"], [\"b\", \"2\"]]",
"[\"a=1\", \"b=2\"]",
"[\"a\", \"1\", \"b\", \"2\"]"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Every digit.",
"p": 1,
"c": "puts \"a1b22\".gsub(/\\d/, \"#\")",
"a": "a#b##"
},
{
"q": "How do you keep trailing empty fields when splitting?",
"w": "split(\",\", -1).",
"o": [
"Pass -1 as the limit",
"Pass 0 as the limit",
"Use split!"
],
"a": 0
}
],
"exOut": "[\"oats\", \"tea\", \"rice\", \"milk\"]\n[\"a\", \"b,c\"]\n[\"a\", \"\", \"b\"]\n[\"a\", \"\", \"b\", \"\", \"\"]\n[\"3\", \"12\"]\noats:3 tea:12 \n(555) 123-4567\n555-123-4567\nsoap $14.47, bread $6.42\n[\"too\", \"many\", \"spaces\"]"
},
{
"t": "Dates and times",
"m": 14,
"b": "<p>Ruby has <code>Time</code> (a moment, with a time zone offset) built in, and <code>Date</code>/<code>DateTime</code> in the standard library:</p>\n<pre><code>require \"date\"\nt = Time.utc(2026, 11, 30, 9, 15)            # or Time.new(2026, 11, 30, 9, 15, 0, \"-08:00\")\nt.strftime(\"%a %Y-%m-%d %H:%M\")               # \"Mon 2026-11-30 09:15\"\nt.strftime(\"%A, %B %-d, %-l:%M %P\")           # \"Monday, November 30, 9:15 am\"\nlater = t + 90 * 60                           # Time + seconds\n(later - t) / 60                              # difference in seconds (Float) → 90.0\nd = Date.new(2026, 12, 25)\n(d - Date.new(2026, 12, 1)).to_i              # 24 days (Rational, so to_i)\nDate.strptime(\"12/24/2026\", \"%m/%d/%Y\")\nd.saturday? ; d.wday ; d.cwday ; d &gt;&gt; 1 (next month) ; d.next_day(7)</code></pre>\n<ul><li>Always be explicit about time zones: <code>Time.utc</code>, or an offset like <code>\"-08:00\"</code>. <code>Time.now</code> uses the machine's zone. Named zones with daylight saving (America/Los_Angeles) need the <code>tzinfo</code> gem (Rails includes it) or the <code>TZ</code> environment variable.</li><li>Use <code>Date</code> for calendar days (no time), <code>Time</code> for moments.</li><li>Store UTC; convert for display (<code>t.getlocal(\"-08:00\")</code>).</li><li><code>strftime</code> codes: <code>%Y %m %d %H %M %S %a %A %b %B %j %u</code>; <code>%-d</code> removes padding.</li></ul>",
"ex": "require \"date\"\nt = Time.utc(2026, 11, 30, 9, 15)\nputs t.strftime(\"%a %Y-%m-%d %H:%M\"), t.strftime(\"%A, %B %-d, %-l:%M %P\")\nlater = t + 90 * 60\nputs later.strftime(\"%H:%M\"), ((later - t) / 60).to_i\npacific = Time.new(2026, 11, 30, 9, 15, 0, \"-08:00\")\nputs pacific.utc.strftime(\"%H:%M UTC\")\nd = Date.new(2026, 12, 25)\nputs (d - Date.new(2026, 12, 1)).to_i, d.strftime(\"%A\"), d.saturday?\nputs Date.strptime(\"12/24/2026\", \"%m/%d/%Y\").iso8601\nputs (Date.new(2026, 1, 31) >> 1).iso8601, Date.new(2026, 11, 28).cwday\nputs Date.new(2024, 2, 28).next_day.iso8601, Date.leap?(2026)",
"task": "<p>An order was placed at <code>2026-11-28 17:40</code> Pacific time (<code>\"-08:00\"</code>) with a 45-minute promise. Print the deadline as <code>Sat 6:25 pm</code> (<code>\"%a %-l:%M %P\"</code>); parse the drop-off <code>\"2026-11-28 18:31\"</code> with <code>Time.strptime</code> (<code>require \"time\"</code>) in the same offset by appending <code>\" -08:00\"</code> and the format <code>\"%Y-%m-%d %H:%M %z\"</code>; print how late it was in whole minutes (<code>late by 6 min</code>); and whether the order day is a weekend using <code>Date</code>'s <code>saturday? || sunday?</code> (<code>weekend: yes</code>).</p>",
"st": "require \"time\"\nrequire \"date\"",
"ck": "assert(/Time\\.new\\(/.test(code) && /\"-08:00\"/.test(code), \"Create the order time with an explicit -08:00 offset.\");\nassert(/strptime/.test(code), \"Parse the drop-off with strptime.\");\nassert(out.trim() === \"Sat 6:25 pm\\nlate by 6 min\\nweekend: yes\", \"Check the three lines.\");",
"h": "late = ((dropped - deadline) / 60).to_i",
"s": "require \"time\"\nrequire \"date\"\nplaced = Time.new(2026, 11, 28, 17, 40, 0, \"-08:00\")\ndeadline = placed + 45 * 60\nputs deadline.strftime(\"%a %-l:%M %P\")\ndropped = Time.strptime(\"2026-11-28 18:31 -08:00\", \"%Y-%m-%d %H:%M %z\")\nif dropped > deadline\n  puts \"late by #{((dropped - deadline) / 60).to_i} min\"\nelse\n  puts \"on time\"\nend\nday = placed.to_date\nputs \"weekend: #{day.saturday? || day.sunday? ? \"yes\" : \"no\"}\"",
"deeper": "<p>Same scenario and answers as the PHP course's dates lesson. PHP's <code>DateTimeZone('America/Los_Angeles')</code> knows daylight saving; Ruby's built-in <code>Time</code> only knows fixed offsets (or the process's <code>TZ</code>), which is why Rails apps add the <code>tzinfo</code> gem and <code>ActiveSupport::TimeZone</code>. Fixed offsets are fine within one season, as here.</p>\n<p><code>Date</code> subtraction returns a <code>Rational</code> (an exact fraction like <code>24/1</code>), hence <code>.to_i</code>.</p>",
"terms": [
[
"Time",
"A moment in time with an offset from UTC."
],
[
"Date",
"A calendar day without a time."
],
[
"strftime / strptime",
"Format / parse with % codes."
],
[
"UTC offset",
"Hours from UTC, like -08:00."
]
],
"mistakes": [
"Time.now in output that must be reproducible.",
"Implicit local time zones.",
"Adding 86400 seconds to mean \"one day\" across DST."
],
"recap": [
"Time.utc / Time.new(..., \"-08:00\").",
"Time + seconds, Time - Time.",
"Date for calendar days; >> for months.",
"strftime and strptime."
],
"qs": [
{
"q": "What's printed?",
"w": "31 January 2026 is a Saturday.",
"p": 1,
"c": "puts Time.utc(2026, 1, 31).strftime(\"%a %-d %b\")",
"a": "Sat 31 Jan"
},
{
"q": "What's printed?",
"w": "It rolls over to the next day.",
"p": 1,
"c": "t = Time.utc(2026, 5, 1, 23, 30)\nputs (t + 45 * 60).strftime(\"%Y-%m-%d %H:%M\")",
"a": "2026-05-02 00:15"
},
{
"q": "What's printed?",
"w": "Days between.",
"p": 1,
"c": "require \"date\"\nputs (Date.new(2026, 12, 25) - Date.new(2026, 12, 1)).to_i",
"a": "24"
},
{
"q": "Which should you use for a calendar day with no time of day?",
"w": "require \"date\".",
"o": [
"Date",
"Time",
"Integer"
],
"a": 0
},
{
"q": "What's printed?",
"w": "February 2026 has 28 days.",
"p": 1,
"c": "require \"date\"\nputs (Date.new(2026, 1, 31) >> 1).day",
"a": "28"
},
{
"q": "Where should timestamps be stored?",
"w": "Unambiguous.",
"o": [
"In UTC, converted for display",
"In the server's local time",
"As formatted strings"
],
"a": 0
}
],
"exOut": "Mon 2026-11-30 09:15\nMonday, November 30, 9:15 am\n10:45\n90\n17:15 UTC\n24\nFriday\nfalse\n2026-12-24\n2026-02-28\n6\n2024-02-29\nfalse"
},
{
"t": "Reusable grouping with blocks",
"m": 14,
"b": "<p>Reports keep asking \"total X grouped by Y\". Write that once, taking the key and the value as blocks or lambdas:</p>\n<pre><code>def group_sum(rows, key, value)\n  rows.each_with_object(Hash.new(0)) { |row, acc| acc[key.(row)] += value.(row) }.sort.to_h\nend\n\ndef top_n(totals, n) = totals.sort_by { |k, v| [-v, k] }.first(n)\n\ngroup_sum(orders, -&gt;(o) { o[:driver] }, -&gt;(o) { o[:tip] })\ngroup_sum(orders, -&gt;(o) { o[:zone] }, -&gt;(_) { 1 })   # count per zone</code></pre>\n<ul><li>Lambdas and <code>Symbol#to_proc</code> are interchangeable callables: for objects with methods (Structs, classes), <code>:total.to_proc</code> calls <code>.total</code>; for hashes you need a lambda like <code>-&gt;(o) { o[:zone] }</code>.</li><li>Most of this is built in: <code>group_by</code>, <code>sum</code>, <code>tally</code>, <code>transform_values</code>. <code>orders.group_by { _1[:zone] }.transform_values { |l| l.sum { _1[:tip] } }</code> does the same job.</li><li><code>_1</code> (and Ruby 3.4's <code>it</code>) name a block's first parameter without declaring it; handy in one-liners.</li><li>Small composable helpers beat a giant reporting method.</li></ul>",
"ex": "def group_sum(rows, key, value)\n  rows.each_with_object(Hash.new(0)) { |row, acc| acc[key.(row)] += value.(row) }.sort.to_h\nend\n\ndef top_n(totals, n) = totals.sort_by { |k, v| [-v, k] }.first(n)\ndef show(h) = h.map { |k, v| \"#{k}=#{v}\" }.join(\" \")\n\norders = [\n  { driver: \"Ana\", zone: \"east\", tip: 450 },\n  { driver: \"Ben\", zone: \"west\", tip: 300 },\n  { driver: \"Ana\", zone: \"west\", tip: 875 },\n  { driver: \"Cy\", zone: \"east\", tip: 300 },\n]\nputs show(group_sum(orders, ->(o) { o[:driver] }, ->(o) { o[:tip] }))\nputs show(group_sum(orders, ->(o) { o[:zone] }, ->(_) { 1 }))\nputs top_n(group_sum(orders, ->(o) { o[:driver] }, ->(o) { o[:tip] }), 2).map { |d, t| \"#{d} #{t}\" }.join(\", \")\nputs show(orders.group_by { _1[:zone] }.transform_values { |list| list.sum { _1[:tip] } })",
"task": "<p>Using a <code>group_sum</code> helper like the example's, print from the shifts in the starter: minutes per driver (<code>Ana=480 Ben=390 Cy=270</code>); deliveries per weekday name, where the key lambda formats the date with <code>Date.parse(s[:date]).strftime(\"%a\")</code> (<code>Fri=11 Sat=21</code>); and the driver with the most deliveries via <code>top_n(..., 1)</code>: <code>top: Ana 18</code>.</p>",
"st": "require \"date\"\nshifts = [\n  { driver: \"Ana\", date: \"2026-11-27\", minutes: 240, deliveries: 7 },\n  { driver: \"Ben\", date: \"2026-11-27\", minutes: 150, deliveries: 4 },\n  { driver: \"Ana\", date: \"2026-11-28\", minutes: 240, deliveries: 11 },\n  { driver: \"Ben\", date: \"2026-11-28\", minutes: 240, deliveries: 6 },\n  { driver: \"Cy\", date: \"2026-11-28\", minutes: 270, deliveries: 4 },\n]",
"ck": "assert(/def\\s+group_sum/.test(code), \"Write group_sum.\");\nassert(/strftime\\(\\s*\"%a\"\\s*\\)/.test(code), \"Key by the %a weekday.\");\nassert(out.trim() === \"Ana=480 Ben=390 Cy=270\\nFri=11 Sat=21\\ntop: Ana 18\", \"Check the three lines.\");",
"h": "group_sum(shifts, ->(s) { Date.parse(s[:date]).strftime(\"%a\") }, ->(s) { s[:deliveries] })",
"s": "require \"date\"\nshifts = [\n  { driver: \"Ana\", date: \"2026-11-27\", minutes: 240, deliveries: 7 },\n  { driver: \"Ben\", date: \"2026-11-27\", minutes: 150, deliveries: 4 },\n  { driver: \"Ana\", date: \"2026-11-28\", minutes: 240, deliveries: 11 },\n  { driver: \"Ben\", date: \"2026-11-28\", minutes: 240, deliveries: 6 },\n  { driver: \"Cy\", date: \"2026-11-28\", minutes: 270, deliveries: 4 },\n]\n\ndef group_sum(rows, key, value)\n  rows.each_with_object(Hash.new(0)) { |row, acc| acc[key.(row)] += value.(row) }.sort.to_h\nend\n\ndef top_n(totals, n) = totals.sort_by { |k, v| [-v, k] }.first(n)\ndef show(h) = h.map { |k, v| \"#{k}=#{v}\" }.join(\" \")\n\nputs show(group_sum(shifts, ->(s) { s[:driver] }, ->(s) { s[:minutes] }))\nputs show(group_sum(shifts, ->(s) { Date.parse(s[:date]).strftime(\"%a\") }, ->(s) { s[:deliveries] }))\ndriver, n = top_n(group_sum(shifts, ->(s) { s[:driver] }, ->(s) { s[:deliveries] }), 1).first\nputs \"top: #{driver} #{n}\"",
"deeper": "<p>Same data and answers as the PHP course's grouping lesson. Note the weekday keys sort alphabetically (Fri before Sat), not in week order; for calendar order, key by <code>cwday</code> (1–7) and map to names when printing.</p>\n<p>Passing behaviour as values (higher-order functions) is natural in Ruby because blocks and lambdas are everywhere; most of Enumerable is higher-order methods.</p>",
"terms": [
[
"higher-order method",
"A method that takes callables or blocks."
],
[
"Symbol#to_proc",
"Turns :name into a callable that calls .name."
],
[
"_1 / it",
"Implicit names for a block's first parameter."
],
[
"transform_values",
"Maps a hash's values, keeping keys."
]
],
"mistakes": [
"Copy-pasted grouping loops.",
"Expecting alphabetical keys in week order.",
"Overusing _1 in long blocks (name parameters)."
],
"recap": [
"group_sum(rows, key, value) with lambdas.",
"top_n with sort_by [-v, k].",
"group_by + transform_values.",
"Symbol#to_proc."
],
"qs": [
{
"q": "What's printed?",
"w": "1 + 3 + 3.",
"p": 1,
"c": "def apply(f, x) = f.(f.(x))\nputs apply(->(n) { n + 3 }, 1)",
"a": "7"
},
{
"q": "What's printed?",
"w": "Grouped by length.",
"p": 1,
"c": "g = %w[ab c de f].group_by(&:length)\nputs g[2].join(\",\")",
"a": "ab,de"
},
{
"q": "What's printed?",
"w": "_1 is the block's first parameter.",
"p": 1,
"c": "puts [1, 2, 3].sum { _1 * 10 }",
"a": "60"
},
{
"q": "What is a higher-order method?",
"w": "group_sum takes two lambdas.",
"o": [
"One that takes or returns functions or blocks",
"A method defined in a superclass",
"A recursive method"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2 + 4.",
"p": 1,
"c": "puts({ a: 1, b: 2 }.transform_values { _1 * 2 }.values.sum)",
"a": "6"
},
{
"q": "What does :zone.to_proc.call(order) do?",
"w": "It sends the method name; for a hash you need a lambda.",
"o": [
"Calls order.zone",
"Returns the symbol :zone",
"Looks up order[:zone]"
],
"a": 0
}
],
"exOut": "Ana=1325 Ben=300 Cy=300\neast=2 west=2\nAna 1325, Ben 300\neast=750 west=1175"
},
{
"t": "Recursion and nested data",
"m": 12,
"b": "<p>JSON documents, category trees and menus are nested hashes and arrays. Ruby has tools for walking them:</p>\n<pre><code>catalog = {\n  \"Grocery\" =&gt; { \"Pantry\" =&gt; { \"OATS\" =&gt; 349 }, \"Drinks\" =&gt; { \"Coffee\" =&gt; { \"BEANS\" =&gt; 1199 } } },\n  \"Household\" =&gt; { \"SOAP\" =&gt; 1349 },\n}\ncatalog.dig(\"Grocery\", \"Drinks\", \"Coffee\", \"BEANS\")   # 1199, or nil if any level is missing\n\ndef count_items(node)\n  node.sum { |_, child| child.is_a?(Hash) ? count_items(child) : 1 }   # base case: a leaf\nend</code></pre>\n<ul><li>Every recursive method needs a <strong>base case</strong> and a step towards it.</li><li>Pass context down as extra parameters (a path, a depth).</li><li><code>dig</code> avoids chains of <code>&amp;.</code> and <code>[]</code> on nested data.</li><li>Ruby's stack is deep enough for data trees; very deep recursion (tens of thousands of levels) raises <code>SystemStackError</code>.</li><li><code>flat_map</code> flattens one level while mapping: useful for collecting results from children.</li></ul>",
"ex": "catalog = {\n  \"Grocery\" => {\n    \"Pantry\" => { \"OATS\" => 349, \"RICE\" => 899 },\n    \"Drinks\" => { \"TEA\" => 450, \"Coffee\" => { \"BEANS\" => 1199 } },\n  },\n  \"Household\" => { \"SOAP\" => 1349 },\n}\ndef count_items(node)\n  node.sum { |_, child| child.is_a?(Hash) ? count_items(child) : 1 }\nend\n\ndef print_tree(node, depth = 0)\n  node.each do |name, child|\n    puts \"#{\"  \" * depth}#{name}#{child.is_a?(Hash) ? \"\" : \" #{child}\"}\"\n    print_tree(child, depth + 1) if child.is_a?(Hash)\n  end\nend\n\nputs count_items(catalog)\nprint_tree(catalog)\nputs catalog.dig(\"Grocery\", \"Drinks\", \"Coffee\", \"BEANS\"), catalog.dig(\"Grocery\", \"Bakery\", \"BREAD\").inspect\ndef factorial(n) = n <= 1 ? 1 : n * factorial(n - 1)\nputs factorial(25)",
"task": "<p>Write <code>paths(node, prefix = nil)</code> returning an array of <code>[path, price]</code> pairs for every leaf (<code>\"Grocery/Pantry/OATS\"</code>), using <code>flat_map</code> and recursion. Print each pair as <code>Grocery/Pantry/OATS 349</code> in tree order, then the most expensive with <code>max_by</code>: <code>max: Household/SOAP 1349</code>.</p>",
"st": "catalog = {\n  \"Grocery\" => {\n    \"Pantry\" => { \"OATS\" => 349, \"RICE\" => 899 },\n    \"Drinks\" => { \"TEA\" => 450, \"Coffee\" => { \"BEANS\" => 1199 } },\n  },\n  \"Household\" => { \"SOAP\" => 1349 },\n}",
"ck": "assert(/def\\s+paths[\\s\\S]*paths\\(/.test(code), \"paths must call itself.\");\nassert(/flat_map/.test(code) && /max_by/.test(code), \"Use flat_map and max_by.\");\nassert(out.trim() === \"Grocery/Pantry/OATS 349\\nGrocery/Pantry/RICE 899\\nGrocery/Drinks/TEA 450\\nGrocery/Drinks/Coffee/BEANS 1199\\nHousehold/SOAP 1349\\nmax: Household/SOAP 1349\", \"Check the six lines.\");",
"h": "node.flat_map { |name, child| path = [prefix, name].compact.join(\"/\"); child.is_a?(Hash) ? paths(child, path) : [[path, child]] }",
"s": "catalog = {\n  \"Grocery\" => {\n    \"Pantry\" => { \"OATS\" => 349, \"RICE\" => 899 },\n    \"Drinks\" => { \"TEA\" => 450, \"Coffee\" => { \"BEANS\" => 1199 } },\n  },\n  \"Household\" => { \"SOAP\" => 1349 },\n}\n\ndef paths(node, prefix = nil)\n  node.flat_map do |name, child|\n    path = [prefix, name].compact.join(\"/\")\n    child.is_a?(Hash) ? paths(child, path) : [[path, child]]\n  end\nend\n\nall = paths(catalog)\nall.each { |path, price| puts \"#{path} #{price}\" }\npath, price = all.max_by { |_, p| p }\nputs \"max: #{path} #{price}\"",
"deeper": "<p>Same catalog and answers as the PHP lesson. <code>flat_map</code> is what makes the recursion tidy: each call returns a flat list of pairs, and the parent splices its children's lists together, so there's no shared accumulator to pass around.</p>\n<p><code>factorial(25)</code> in the example prints a 26-digit number exactly, thanks to Ruby's unlimited integers.</p>",
"terms": [
[
"recursion",
"A method calling itself on a smaller problem."
],
[
"base case",
"The input handled without recursing."
],
[
"dig",
"Safe nested access through hashes and arrays."
],
[
"flat_map",
"map followed by a one-level flatten."
]
],
"mistakes": [
"Missing base case (SystemStackError).",
"Long chains of [] that crash on a missing level (use dig).",
"Mutating a shared accumulator in recursive calls."
],
"recap": [
"Base case + recursive step.",
"Pass context as parameters.",
"flat_map to collect results.",
"dig for nested lookups."
],
"qs": [
{
"q": "What's printed?",
"w": "Head plus the sum of the rest.",
"p": 1,
"c": "def sum(a) = a.empty? ? 0 : a[0] + sum(a[1..])\nputs sum([4, 5, 6])",
"a": "15"
},
{
"q": "What's printed?",
"w": "Three levels down.",
"p": 1,
"c": "h = { a: { b: { c: 7 } } }\nputs h.dig(:a, :b, :c)",
"a": "7"
},
{
"q": "What's printed?",
"w": "A missing level gives nil.",
"p": 1,
"c": "p({ a: { b: 1 } }.dig(:a, :x, :y))",
"a": "nil"
},
{
"q": "What happens with infinitely deep recursion?",
"w": "The stack overflows.",
"o": [
"SystemStackError",
"An infinite loop that never ends",
"nil is returned"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Mapped and flattened.",
"p": 1,
"c": "p [[1, 2], [3]].flat_map { |a| a.map { _1 * 10 } }",
"a": "[10, 20, 30]"
},
{
"q": "What does every recursive method need?",
"w": "Otherwise it never stops.",
"o": [
"A base case",
"A block",
"A return statement"
],
"a": 0
}
],
"exOut": "5\nGrocery\n  Pantry\n    OATS 349\n    RICE 899\n  Drinks\n    TEA 450\n    Coffee\n      BEANS 1199\nHousehold\n  SOAP 1349\n1199\nnil\n15511210043330985984000000"
},
{
"t": "Level project: a sales-analytics pipeline",
"m": 40,
"project": true,
"b": "<p>The analytics pipeline from the C++, Rust, PHP and Bash courses, in Ruby, starting from the raw log. Requirements:</p>\n<ul><li>Parse each line with one anchored regex using named groups, building a <code>Sale</code> (use <code>Struct.new(:receipt, :category, :item, :qty, :unit, keyword_init: true)</code>), with cents from the dollar and cent groups; non-matching lines are skipped.</li><li>Drop refunds (qty ≤ 0) with <code>reject</code>.</li><li>Use <code>group_sum</code> (rows, key lambda, value lambda) for revenue by category and units by item, and <code>top_n</code> for the top 3 items.</li><li>Average receipt over distinct receipts (<code>map(&amp;:receipt).uniq.size</code>), rounded half up; categories over $20 or <code>none</code>.</li></ul>\n<pre><code>bakery $17.97\ndairy $19.41\nproduce $15.30\ntop items: apples 8, yogurt 6, milk 3\naverage receipt $8.78\nover $20: none</code></pre>",
"ex": "LINE = %r{\\A(?<date>\\d{4}-\\d{2}-\\d{2}) (?<time>\\d{2}:\\d{2}) #(?<receipt>\\d+) (?<cat>[a-z]+)/(?<item>[a-z]+) (?<qty>-?\\d+) @ (?<dollars>\\d+)\\.(?<cents>\\d{2})\\z}\nm = \"2026-11-27 09:14 #1 produce/apples 3 @ 1.29\".match(LINE)\nputs \"#{m[:cat]} #{m[:item]} #{m[:qty].to_i} #{m[:dollars].to_i * 100 + m[:cents].to_i}\"\np \"2026-11-27 #1 apples\".match?(LINE)",
"task": "<p>Implement the pipeline for the log in the starter.</p>",
"st": "LOG = <<~TEXT\n  2026-11-27 09:14 #1 produce/apples 3 @ 1.29\n  2026-11-27 09:14 #1 dairy/milk 1 @ 3.89\n  2026-11-27 10:02 #2 bakery/bagels 2 @ 5.99\n  2026-11-27 11:30 #3 produce/kale 2 @ 2.49\n  2026-11-27 12:05 #4 dairy/yogurt -1 @ 1.29\n  2026-11-27 12:40 #5 dairy/yogurt 6 @ 1.29\n  2026-11-28 08:55 #6 bakery/bread 1 @ 5.99\n  2026-11-28 08:55 #6 produce/apples 5 @ 1.29\n  2026-11-28 09:20 #7 dairy/milk 2 @ 3.89\nTEXT",
"ck": "assert(/\\(\\?<\\w+>/.test(code) && /match/.test(code), \"Parse with a named-group regex.\");\nassert(/Struct\\.new/.test(code), \"Use a Struct for sales.\");\nassert(/def\\s+group_sum/.test(code), \"Write group_sum.\");\nassert(out.trim() === \"bakery $17.97\\ndairy $19.41\\nproduce $15.30\\ntop items: apples 8, yogurt 6, milk 3\\naverage receipt $8.78\\nover $20: none\", \"Check the report line by line.\");",
"h": "receipts = sales.map(&:receipt).uniq.size; avg = (revenue + receipts / 2) / receipts",
"s": "LOG = <<~TEXT\n  2026-11-27 09:14 #1 produce/apples 3 @ 1.29\n  2026-11-27 09:14 #1 dairy/milk 1 @ 3.89\n  2026-11-27 10:02 #2 bakery/bagels 2 @ 5.99\n  2026-11-27 11:30 #3 produce/kale 2 @ 2.49\n  2026-11-27 12:05 #4 dairy/yogurt -1 @ 1.29\n  2026-11-27 12:40 #5 dairy/yogurt 6 @ 1.29\n  2026-11-28 08:55 #6 bakery/bread 1 @ 5.99\n  2026-11-28 08:55 #6 produce/apples 5 @ 1.29\n  2026-11-28 09:20 #7 dairy/milk 2 @ 3.89\nTEXT\n\nLINE = %r{\\A(?<date>\\d{4}-\\d{2}-\\d{2}) (?<time>\\d{2}:\\d{2}) #(?<receipt>\\d+) (?<cat>[a-z]+)/(?<item>[a-z]+) (?<qty>-?\\d+) @ (?<dollars>\\d+)\\.(?<cents>\\d{2})\\z}\nSale = Struct.new(:receipt, :category, :item, :qty, :unit, keyword_init: true) do\n  def total = qty * unit\nend\n\ndef money(c) = format(\"$%d.%02d\", *c.divmod(100))\n\ndef group_sum(rows, key, value)\n  rows.each_with_object(Hash.new(0)) { |row, acc| acc[key.(row)] += value.(row) }.sort.to_h\nend\n\ndef top_n(totals, n) = totals.sort_by { |k, v| [-v, k] }.first(n)\n\ndef parse(log)\n  log.each_line(chomp: true).filter_map do |line|\n    m = line.match(LINE) or next\n    Sale.new(receipt: m[:receipt].to_i, category: m[:cat], item: m[:item], qty: m[:qty].to_i,\n             unit: m[:dollars].to_i * 100 + m[:cents].to_i)\n  end\nend\n\nsales = parse(LOG).reject { |s| s.qty <= 0 }\nby_category = group_sum(sales, :category.to_proc, :total.to_proc)\nby_category.each { |cat, cents| puts \"#{cat} #{money(cents)}\" }\ntop = top_n(group_sum(sales, :item.to_proc, :qty.to_proc), 3)\nputs \"top items: #{top.map { |item, units| \"#{item} #{units}\" }.join(\", \")}\"\nrevenue = sales.sum(&:total)\nreceipts = sales.map(&:receipt).uniq.size\nputs \"average receipt #{money((revenue + receipts / 2) / receipts)}\"\nover = by_category.select { |_, cents| cents > 2000 }.keys\nputs \"over $20: #{over.empty? ? \"none\" : over.join(\", \")}\"",
"deeper": "<p>Same log, same report as four other languages. Because <code>Sale</code> is a Struct, <code>:category.to_proc</code> works as the key callable (it calls <code>sale.category</code>), and a method defined in the Struct's block (<code>total</code>) works as the value callable. <code>filter_map</code> parses and skips non-matching lines in one pass (the block's <code>next</code> returns nil, which is dropped).</p>\n<p><code>%r{...}</code> is an alternative regex literal that lets the pattern contain <code>/</code> without escaping, perfect for <code>category/item</code>.</p>",
"terms": [
[
"Struct",
"A quick class with named fields."
],
[
"keyword_init",
"Lets a Struct be built with keyword arguments."
],
[
"filter_map",
"map and compact in one: drops nil results."
],
[
"%r{}",
"A regex literal with custom delimiters."
]
],
"mistakes": [
"Counting the refunded receipt in the average.",
"Parsing prices with to_f.",
"Unanchored line regexes."
],
"recap": [
"Regex with named groups → Struct.",
"reject refunds.",
"group_sum and top_n with callables.",
"uniq.size for distinct receipts."
],
"mac": "<p>On your Mac, save the log as <code>sales.log</code> and parse <code>File.read(\"sales.log\")</code>. Add revenue by weekday using the date group and <code>Date.parse(m[:date]).strftime(\"%a\")</code>.</p>",
"qs": [
{
"q": "How many units of apples were sold?",
"w": "3 + 5.",
"a": "8"
},
{
"q": "Why use %r{...} for this regex?",
"w": "Custom delimiters.",
"o": [
"The pattern contains / and %r avoids escaping it",
"%r is faster",
"/.../ can't have named groups"
],
"a": 0
},
{
"q": "How many distinct receipts are in the average?",
"w": "Receipt 4 was a refund.",
"a": "6"
},
{
"q": "What does filter_map do here?",
"w": "map + compact.",
"o": [
"Maps lines to Sales and drops lines that returned nil",
"Filters then sorts",
"Maps in parallel"
],
"a": 0
},
{
"q": "Why can :category.to_proc be passed as the key callable?",
"w": "to_proc sends the method.",
"o": [
"Sale is a Struct with a category method, and the proc calls it",
"Symbols are lambdas",
"Structs are hashes"
],
"a": 0
},
{
"q": "What's the produce revenue in cents?",
"w": "387 + 498 + 645.",
"a": "1530"
}
],
"exOut": "produce apples 3 129\nfalse"
}
],
"predict": [
{
"c": "puts \"a-b_c\".tr(\"-_\", \"  \")",
"o": [
"a b c",
"a-b_c"
],
"a": "a b c",
"why": "Both characters become spaces."
},
{
"c": "p \"x=1;y=2\".split(\";\").map { _1.split(\"=\").last.to_i }.sum",
"o": [
"3",
"\"12\""
],
"a": "3",
"why": "1 + 2."
},
{
"c": "puts \"aaaa\".gsub(\"aa\", \"a\")",
"o": [
"aa",
"a"
],
"a": "aa",
"why": "One pass, non-overlapping."
},
{
"c": "puts \"2026-11-30\"[/\\d{4}/]",
"o": [
"2026",
"11"
],
"a": "2026",
"why": "The first match."
},
{
"c": "puts \"hello\"[1..-2]",
"o": [
"ell",
"ello"
],
"a": "ell",
"why": "-2 is the second-to-last."
},
{
"c": "t = Time.utc(2026, 11, 30, 22)\nputs (t + 3 * 3600).strftime(\"%a %H:%M\")",
"o": [
"Tue 01:00",
"Mon 25:00"
],
"a": "Tue 01:00",
"why": "Rolls into Tuesday."
},
{
"c": "def f(n) = n < 2 ? n.to_s : f(n / 2) + (n % 2).to_s\nputs f(6)",
"o": [
"110",
"011"
],
"a": "110",
"why": "Binary of 6."
},
{
"c": "p \"a1 b2\".scan(/(\\w)(\\d)/).map(&:last).join",
"o": [
"\"12\"",
"\"ab\""
],
"a": "\"12\"",
"why": "The second group of each match."
},
{
"c": "puts \"cat\".sub(/(a)/) { $1.upcase }",
"o": [
"cAt",
"cat"
],
"a": "cAt",
"why": "The block uppercases the captured letter."
},
{
"c": "require \"date\"\nputs Date.strptime(\"03/04/2026\", \"%d/%m/%Y\").strftime(\"%b %-d\")",
"o": [
"Apr 3",
"Mar 4"
],
"a": "Apr 3",
"why": "%d/%m puts the day first."
}
],
"bugs": [
{
"c": "puts \"order 42\".sub(/(\\d+)/, \"#\\1\")",
"o": "order #42",
"tip": "In double quotes \"\\1\" is a control character, not a backreference. Use single quotes (or \"\\\\1\").",
"fix": "puts \"order 42\".sub(/(\\d+)/, '#\\1')"
},
{
"c": "code = \"OK\\nevil payload\"\nputs code.match?(/^OK$/) ? \"valid\" : \"invalid\"",
"o": "invalid",
"tip": "^ and $ match at line breaks, so the first line alone passes. Anchor the whole string with \\A and \\z.",
"fix": "code = \"OK\\nevil payload\"\nputs code.match?(/\\AOK\\z/) ? \"valid\" : \"invalid\""
},
{
"c": "item = \"3.49\"\nputs \"3249\".match?(/\\A#{item}\\z/) ? \"match\" : \"no match\"",
"o": "no match",
"tip": "The . in the interpolated text means \"any character\", so 3249 matches. Escape user text with Regexp.escape.",
"fix": "item = \"3.49\"\nputs \"3249\".match?(/\\A#{Regexp.escape(item)}\\z/) ? \"match\" : \"no match\""
},
{
"c": "tpl = \"{a} and {b}\"\nout = tpl.gsub(\"{a}\", \"{b}\").gsub(\"{b}\", \"tea\")\nputs out",
"o": "{b} and tea",
"tip": "The first replacement inserted text that the second then changed. Replace in one pass with a block.",
"fix": "tpl = \"{a} and {b}\"\nvals = { \"a\" => \"{b}\", \"b\" => \"tea\" }\nputs tpl.gsub(/\\{(\\w+)\\}/) { vals[$1] }"
},
{
"c": "def count_leaves(node)\n  node.sum { |_, child| child.is_a?(Hash) ? 1 : 1 }\nend\nputs count_leaves({ a: 1, b: { c: 2, d: 3 } })",
"o": "3",
"tip": "Branches count as 1 instead of recursing.",
"fix": "def count_leaves(node)\n  node.sum { |_, child| child.is_a?(Hash) ? count_leaves(child) : 1 }\nend\nputs count_leaves({ a: 1, b: { c: 2, d: 3 } })"
},
{
"c": "sales = [{ r: 1, t: 500 }, { r: 1, t: 300 }, { r: 2, t: 400 }]\nputs sales.sum { _1[:t] } / sales.size",
"o": "600",
"tip": "The average is per receipt, but size counts lines. Count distinct receipts.",
"fix": "sales = [{ r: 1, t: 500 }, { r: 1, t: 300 }, { r: 2, t: 400 }]\nputs sales.sum { _1[:t] } / sales.map { _1[:r] }.uniq.size"
},
{
"c": "p \"a,b,,\".split(\",\").length",
"o": "4",
"tip": "split drops trailing empty fields. Pass -1 to keep them.",
"fix": "p \"a,b,,\".split(\",\", -1).length"
},
{
"c": "require \"date\"\ndays = (Date.new(2026, 12, 25) - Date.new(2026, 12, 1))\nputs \"#{days} days\"",
"o": "24 days",
"tip": "Date subtraction gives a Rational (24/1). Convert with to_i.",
"fix": "require \"date\"\ndays = (Date.new(2026, 12, 25) - Date.new(2026, 12, 1)).to_i\nputs \"#{days} days\""
}
]
});
