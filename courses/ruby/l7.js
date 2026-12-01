/* generated from course-src/ruby/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional Ruby",
"blurb": "The tools and techniques of working Ruby developers: gems and Bundler, automated tests with Minitest, style and linting with RuboCop, metaprogramming with send and define_method, block-based DSLs like the ones Rails is built from, and concurrency with threads, queues and mutexes, ending with a point-of-sale engine capstone.",
"lessons": [
{
"t": "Gems and Bundler",
"m": 14,
"b": "<p>A <strong>gem</strong> is a packaged Ruby library; <a href=\"https://rubygems.org\">rubygems.org</a> hosts about 180,000 of them. <strong>Bundler</strong> pins exactly which versions an app uses:</p>\n<pre><code># Gemfile\nsource \"https://rubygems.org\"\nruby \"~&gt; 3.3\"\ngem \"csv\"                        # a bundled gem from Ruby 3.4: list it explicitly\ngem \"puma\", \"~&gt; 6.4\"             # pessimistic: &gt;= 6.4, &lt; 7.0\ngroup :development, :test do\n  gem \"minitest\"\n  gem \"rubocop\", require: false\nend\n\n$ bundle install                 # resolves versions, writes Gemfile.lock\n$ bundle exec ruby main.rb       # run with exactly the locked versions\n$ bundle outdated / bundle update puma</code></pre>\n<ul><li><strong>Commit <code>Gemfile.lock</code></strong> for applications, so every machine and the server run identical versions.</li><li>Versions follow semantic versioning: MAJOR.MINOR.PATCH, where a major bump may break your code. <code>~&gt; 6.4</code> allows minor updates; <code>~&gt; 6.4.1</code> allows only patches.</li><li><code>require \"puma\"</code> loads a gem; <code>require_relative \"lib/cart\"</code> loads your own file relative to the current one.</li><li>A gem's own layout: <code>lib/name.rb</code>, <code>lib/name/version.rb</code>, <code>name.gemspec</code>, <code>test/</code>. <code>bundle gem name</code> generates it.</li><li>Every dependency is code you trust: prefer popular, maintained gems and run <code>bundle audit</code> for known vulnerabilities.</li></ul>",
"ex": "req = Gem::Requirement.new(\"~> 6.4\")\n%w[6.4.0 6.9.2 7.0.0 6.3.9].each do |v|\n  puts \"#{v}: #{req.satisfied_by?(Gem::Version.new(v)) ? \"allowed\" : \"blocked\"}\"\nend\nputs Gem::Version.new(\"3.10.0\") > Gem::Version.new(\"3.9.9\")\nputs \"3.10.0\" > \"3.9.9\"\npatch_only = Gem::Requirement.new(\"~> 6.4.1\")\nputs patch_only.satisfied_by?(Gem::Version.new(\"6.4.7\")), patch_only.satisfied_by?(Gem::Version.new(\"6.5.0\"))\nputs RUBY_VERSION.split(\".\").first.to_i >= 3",
"task": "<p>The starter lists the gems a project wants to upgrade to, and its Gemfile constraints. For each, use <code>Gem::Requirement</code> and <code>Gem::Version</code> to print <code>name version: ok</code> or <code>name version: blocked by ~&gt; X</code>. Then print the highest allowed puma version from <code>PUMA_RELEASES</code> using <code>select</code> and <code>max_by</code>: <code>newest puma allowed: 6.10.1</code> (note that 6.10.1 is newer than 6.9.0, which string comparison would get wrong).</p>\n<pre><code>puma 6.6.0: ok\nrack 3.1.8: blocked by ~&gt; 2.2\nminitest 5.25.1: ok\nnewest puma allowed: 6.10.1</code></pre>",
"st": "CONSTRAINTS = { \"puma\" => \"~> 6.4\", \"rack\" => \"~> 2.2\", \"minitest\" => \"~> 5.20\" }\nUPGRADES = [[\"puma\", \"6.6.0\"], [\"rack\", \"3.1.8\"], [\"minitest\", \"5.25.1\"]]\nPUMA_RELEASES = %w[6.4.0 6.9.0 6.10.1 7.0.0]",
"ck": "assert(/Gem::Requirement/.test(code) && /Gem::Version/.test(code), \"Use Gem::Requirement and Gem::Version.\");\nassert(/max_by/.test(code), \"Find the newest with max_by.\");\nassert(out.trim() === \"puma 6.6.0: ok\\nrack 3.1.8: blocked by ~> 2.2\\nminitest 5.25.1: ok\\nnewest puma allowed: 6.10.1\", \"Check the four lines.\");",
"h": "PUMA_RELEASES.select { req.satisfied_by?(Gem::Version.new(_1)) }.max_by { Gem::Version.new(_1) }",
"s": "CONSTRAINTS = { \"puma\" => \"~> 6.4\", \"rack\" => \"~> 2.2\", \"minitest\" => \"~> 5.20\" }\nUPGRADES = [[\"puma\", \"6.6.0\"], [\"rack\", \"3.1.8\"], [\"minitest\", \"5.25.1\"]]\nPUMA_RELEASES = %w[6.4.0 6.9.0 6.10.1 7.0.0]\n\nUPGRADES.each do |name, version|\n  constraint = CONSTRAINTS.fetch(name)\n  ok = Gem::Requirement.new(constraint).satisfied_by?(Gem::Version.new(version))\n  puts \"#{name} #{version}: #{ok ? \"ok\" : \"blocked by #{constraint}\"}\"\nend\npuma = Gem::Requirement.new(CONSTRAINTS[\"puma\"])\nnewest = PUMA_RELEASES.select { puma.satisfied_by?(Gem::Version.new(_1)) }.max_by { Gem::Version.new(_1) }\nputs \"newest puma allowed: #{newest}\"",
"deeper": "<p>Bundler is Ruby's answer to Composer (PHP), Cargo (Rust) and Go modules: a manifest you edit and a lock file it writes. Bundler itself uses <code>Gem::Requirement</code> exactly as above to resolve versions.</p>\n<p>The Ruby 3.4 change from Level 5 matters here: <code>csv</code>, <code>base64</code>, <code>bigdecimal</code> and a few others became bundled gems, so <code>bundle exec</code> refuses to load them unless they're in the Gemfile. Upgrading Ruby is a good moment to run your tests.</p>",
"terms": [
[
"gem",
"A packaged Ruby library."
],
[
"Bundler",
"The tool that installs and locks an app's gems."
],
[
"Gemfile.lock",
"The exact resolved versions, committed for apps."
],
[
"~>",
"The pessimistic version operator."
],
[
"semantic versioning",
"MAJOR.MINOR.PATCH, where major changes may break code."
]
],
"mistakes": [
"Not committing Gemfile.lock in an application.",
"Running scripts without bundle exec.",
"Comparing version strings as text."
],
"recap": [
"Gemfile + bundle install + Gemfile.lock.",
"bundle exec.",
"~> constraints.",
"require vs require_relative."
],
"qs": [
{
"q": "Which versions does ~> 6.4 allow?",
"w": "Pessimistic constraint.",
"o": [
"At least 6.4 and below 7.0",
"Exactly 6.4",
"Anything above 6.4, including 7.x"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Version segments compare as numbers.",
"p": 1,
"c": "puts Gem::Version.new(\"2.10\") > Gem::Version.new(\"2.9\")",
"a": "true"
},
{
"q": "What's printed?",
"w": "Strings compare character by character.",
"p": 1,
"c": "puts \"2.10\" > \"2.9\"",
"a": "false"
},
{
"q": "What's printed?",
"w": "With three segments, only patch updates are allowed.",
"p": 1,
"c": "puts Gem::Requirement.new(\"~> 1.2.3\").satisfied_by?(Gem::Version.new(\"1.3.0\"))",
"a": "false"
},
{
"q": "Should an application commit Gemfile.lock?",
"w": "Reproducible installs.",
"o": [
"Yes, so every machine runs the same versions",
"No, it's generated",
"Only on Fridays"
],
"a": 0
},
{
"q": "Which command runs a script with the locked gem versions?",
"w": "e.g. bundle exec ruby main.rb.",
"a": "bundle exec"
}
],
"exOut": "6.4.0: allowed\n6.9.2: allowed\n7.0.0: blocked\n6.3.9: blocked\ntrue\nfalse\ntrue\nfalse\ntrue"
},
{
"t": "Testing with Minitest",
"m": 16,
"b": "<p>Ruby's culture is test-heavy. <strong>Minitest</strong> ships with Ruby (and Rails uses it by default); RSpec is the popular alternative with a <code>describe</code>/<code>it</code> style.</p>\n<pre><code>require \"minitest/autorun\"\nrequire_relative \"../lib/cart\"\n\nclass CartTest &lt; Minitest::Test\n  def setup                                   # runs before each test\n    @cart = Cart.new\n  end\n\n  def test_empty_cart_totals_zero\n    assert_equal 0, @cart.total\n  end\n\n  def test_rejects_zero_quantity\n    error = assert_raises(ArgumentError) { @cart.add(\"OATS\", 349, 0) }\n    assert_equal \"qty must be 1-99\", error.message\n  end\nend\n\n$ ruby -Itest test/cart_test.rb     # or: bundle exec rake test</code></pre>\n<ul><li>Each <code>test_</code> method is one test; Minitest runs them in <strong>random order</strong> to catch tests that depend on each other.</li><li>Common assertions: <code>assert</code>, <code>assert_equal expected, actual</code>, <code>assert_nil</code>, <code>assert_includes</code>, <code>assert_raises</code>, <code>assert_in_delta</code>, <code>refute_*</code>.</li><li>Test the edges: empty input, zero, the boundary (99 and 100), invalid values, and every error path.</li><li>Fakes and stubs: pass collaborators in (dependency injection), so a test can hand in a fake clock or payment gateway.</li></ul>\n<p>In this course, the starter's <code>run_tests</code> helper runs Minitest with a fixed seed and prints just the summary line, so outputs are predictable.</p>",
"ex": "require \"minitest\"\nrequire \"stringio\"\n\ndef run_tests\n  captured = StringIO.new\n  $stdout = captured\n  Minitest.run([\"--seed\", \"1\"])\nensure\n  $stdout = STDOUT\n  puts captured.string.lines.grep(/runs,/).first\n  puts captured.string.scan(/Expected: .*|  Actual: .*/).map(&:strip).join(\" | \")\nend\n\ndef half_up_percent(cents, pct) = (cents * pct + 50) / 100\n\nclass DiscountTest < Minitest::Test\n  def test_ten_percent = assert_equal(169, half_up_percent(1686, 10))\n  def test_rounds_half_up = assert_equal(1, half_up_percent(5, 10))\n  def test_zero = assert_equal(0, half_up_percent(0, 10))\n  def test_wrong_on_purpose = assert_equal(170, half_up_percent(1686, 10))\nend\n\nrun_tests",
"task": "<p>Write a <code>CartTest &lt; Minitest::Test</code> for the starter's <code>Cart</code>, with a <code>setup</code> creating a new cart and four tests: an empty cart totals 0; adding <code>(\"OATS\", 349, 2)</code> totals 698; adding the same SKU twice merges into one line (<code>@cart.lines</code> is 1); and quantity 0 raises <code>ArgumentError</code> with message <code>qty must be 1-99</code> (use <code>assert_raises</code>). Then call <code>run_tests</code>. All four must pass:</p>\n<pre><code>4 runs, 5 assertions, 0 failures, 0 errors, 0 skips\n</code></pre>",
"st": "require \"minitest\"\nrequire \"stringio\"\n\ndef run_tests\n  captured = StringIO.new\n  $stdout = captured\n  Minitest.run([\"--seed\", \"1\"])\nensure\n  $stdout = STDOUT\n  puts captured.string.lines.grep(/runs,/).first\n  puts captured.string.scan(/Expected: .*|  Actual: .*/).map(&:strip).join(\" | \")\nend\n\nclass Cart\n  def initialize = @items = Hash.new(0)\n  def add(sku, cents, qty)\n    raise ArgumentError, \"qty must be 1-99\" unless (1..99).cover?(qty)\n    @items[[sku, cents]] += qty\n  end\n  def lines = @items.size\n  def total = @items.sum { |(_, cents), qty| cents * qty }\nend",
"ck": "assert(/class\\s+CartTest\\s*<\\s*Minitest::Test/.test(code), \"Write CartTest < Minitest::Test.\");\nassert(/def\\s+setup/.test(code) && /assert_raises\\(ArgumentError\\)/.test(code), \"Use setup and assert_raises(ArgumentError).\");\nassert((code.match(/def\\s+test_/g) || []).length >= 4, \"Write at least four test methods.\");\nassert(out.trim() === \"4 runs, 5 assertions, 0 failures, 0 errors, 0 skips\", \"All four tests should pass (5 assertions).\");",
"h": "error = assert_raises(ArgumentError) { @cart.add(\"OATS\", 349, 0) }; assert_equal \"qty must be 1-99\", error.message",
"s": "require \"minitest\"\nrequire \"stringio\"\n\ndef run_tests\n  captured = StringIO.new\n  $stdout = captured\n  Minitest.run([\"--seed\", \"1\"])\nensure\n  $stdout = STDOUT\n  puts captured.string.lines.grep(/runs,/).first\n  puts captured.string.scan(/Expected: .*|  Actual: .*/).map(&:strip).join(\" | \")\nend\n\nclass Cart\n  def initialize = @items = Hash.new(0)\n  def add(sku, cents, qty)\n    raise ArgumentError, \"qty must be 1-99\" unless (1..99).cover?(qty)\n    @items[[sku, cents]] += qty\n  end\n  def lines = @items.size\n  def total = @items.sum { |(_, cents), qty| cents * qty }\nend\n\nclass CartTest < Minitest::Test\n  def setup\n    @cart = Cart.new\n  end\n\n  def test_empty_cart_totals_zero\n    assert_equal 0, @cart.total\n  end\n\n  def test_total_multiplies_quantity\n    @cart.add(\"OATS\", 349, 2)\n    assert_equal 698, @cart.total\n  end\n\n  def test_same_sku_merges\n    @cart.add(\"OATS\", 349, 1)\n    @cart.add(\"OATS\", 349, 2)\n    assert_equal 1, @cart.lines\n  end\n\n  def test_rejects_zero_quantity\n    error = assert_raises(ArgumentError) { @cart.add(\"OATS\", 349, 0) }\n    assert_equal \"qty must be 1-99\", error.message\n  end\nend\n\nrun_tests",
"deeper": "<p>In a real project you don't need the helper: <code>require \"minitest/autorun\"</code> at the top of a test file runs every test when the file finishes loading and prints a dot per test. <code>assert_raises</code> counts as an assertion and returns the exception, so checking its message is a second assertion: that's why four tests make five assertions.</p>\n<p>The same tests in RSpec read <code>expect(cart.total).to eq(698)</code>; the ideas (arrange, act, assert; one behaviour per test; edges and errors) are identical.</p>",
"terms": [
[
"Minitest",
"Ruby's built-in test framework."
],
[
"assertion",
"A check that fails the test if false."
],
[
"setup",
"A method run before each test."
],
[
"RSpec",
"A popular alternative test framework with a describe/it style."
],
[
"test seed",
"The number that fixes the random test order."
]
],
"mistakes": [
"Tests that depend on the order they run in.",
"assert_equal with the arguments swapped (expected comes first).",
"Testing only the happy path."
],
"recap": [
"class XTest < Minitest::Test, def test_...",
"setup for fresh objects.",
"assert_equal expected, actual; assert_raises.",
"Random order; independent tests."
],
"qs": [
{
"q": "In assert_equal, which argument comes first?",
"w": "assert_equal expected, actual.",
"o": [
"The expected value",
"The actual value",
"Either, it doesn't matter for messages"
],
"a": 0
},
{
"q": "Why does Minitest run tests in random order?",
"w": "Independence.",
"o": [
"To expose tests that depend on each other",
"To make tests faster",
"To save memory"
],
"a": 0
},
{
"q": "Which method runs before each test?",
"w": "teardown runs after.",
"a": "setup"
},
{
"q": "Which assertion checks that a block raises?",
"w": "It returns the exception.",
"a": "assert_raises"
},
{
"q": "What's printed?",
"w": "A failed assertion raises Minitest::Assertion.",
"p": 1,
"c": "require \"minitest\"\nclass Check\n  include Minitest::Assertions\n  attr_accessor :assertions\n  def initialize = @assertions = 0\nend\nbegin\n  Check.new.assert_equal 2, 1 + 2\nrescue Minitest::Assertion\n  puts \"failed\"\nend",
"a": "failed"
},
{
"q": "Which input is the most useful edge case for \"qty must be 1-99\"?",
"w": "The boundaries.",
"o": [
"0, 1, 99 and 100",
"50",
"42"
],
"a": 0
}
],
"exOut": "4 runs, 4 assertions, 1 failures, 0 errors, 0 skips\nExpected: 170 | Actual: 169"
},
{
"t": "Style, linting and debugging",
"m": 12,
"b": "<p>Ruby has a strong shared style, enforced by <strong>RuboCop</strong> (<code>bundle exec rubocop</code>, <code>rubocop -a</code> to auto-fix; Rails apps often use the <code>rubocop-rails-omakase</code> preset or <code>standard</code>):</p>\n<ul><li>Two-space indentation, <code>snake_case</code> methods and variables, <code>CamelCase</code> classes, <code>SCREAMING_CASE</code> constants.</li><li>Predicate methods end in <code>?</code> (<code>empty?</code>), dangerous or in-place ones in <code>!</code> (<code>sort!</code>).</li><li>Guard clauses instead of deep nesting: <code>return if lines.empty?</code>.</li><li>Short methods (RuboCop warns past 10 lines) and small classes.</li></ul>\n<p>The magic comment <code># frozen_string_literal: true</code> at the top of a file makes string literals immutable: faster, and it catches accidental mutation. Use <code>+\"\"</code> or <code>String.new</code> when you need a mutable buffer.</p>\n<p>Debugging tools: <code>p value</code> (prints <code>inspect</code>), <code>binding.irb</code> to open a console at that line, the <code>debug</code> gem (<code>require \"debug\"; binding.break</code>) with step/next/continue, and VS Code breakpoints via the Ruby LSP. Read error backtraces from the top: the first line is where it failed, then each caller.</p>",
"ex": "# frozen_string_literal: true\n\ngreeting = \"hello\"\nbegin\n  greeting << \" world\"\nrescue FrozenError\n  puts \"literals are frozen\"\nend\nbuffer = +\"\"\nbuffer << \"built\" << \" up\"\nputs buffer, greeting.frozen?, buffer.frozen?\n\ndef receipt_line(qty, price_cents)\n  return \"invalid\" unless qty.positive?\n  return \"free\" if price_cents.zero?\n\n  format(\"%d x $%d.%02d\", qty, *price_cents.divmod(100))\nend\nputs receipt_line(2, 349), receipt_line(0, 349), receipt_line(1, 0)\n\ndef risky = Integer(\"12x\", 10)\nbegin\n  risky\nrescue ArgumentError => e\n  puts e.backtrace.first[/in .*/].to_s.include?(\"risky\")\nend",
"task": "<p>Refactor the starter's deeply nested <code>shipping_label</code> into guard clauses with the same behaviour, in a file that starts with <code># frozen_string_literal: true</code>. Rename the badly named <code>isVIP</code> method to the Ruby predicate style <code>vip?</code>. Build the final label in a mutable buffer created with <code>+\"\"</code>. The output stays:</p>\n<pre><code>no items\naddress required\nVIP: 3 items to Ana (east)\n3 items to Ben (west)</code></pre>",
"st": "# frozen_string_literal: true\n\ndef isVIP(points)\n  points >= 1000\nend\n\ndef shipping_label(name, zone, items, points)\n  if items > 0\n    if zone\n      if isVIP(points)\n        \"VIP: #{items} items to #{name} (#{zone})\"\n      else\n        \"#{items} items to #{name} (#{zone})\"\n      end\n    else\n      \"address required\"\n    end\n  else\n    \"no items\"\n  end\nend\n\nputs shipping_label(\"Ana\", \"east\", 0, 0)\nputs shipping_label(\"Ana\", nil, 3, 0)\nputs shipping_label(\"Ana\", \"east\", 3, 1200)\nputs shipping_label(\"Ben\", \"west\", 3, 10)",
"ck": "assert(/^# frozen_string_literal: true/.test(code), \"Keep the frozen_string_literal comment.\");\nassert(/def\\s+vip\\?/.test(code) && !/isVIP/.test(code), \"Rename isVIP to vip?.\");\nassert(/return\\s+\"no items\"/.test(code) && /return\\s+\"address required\"/.test(code), \"Use guard clauses with return.\");\nassert(/\\+\"\"/.test(code), \"Build the label in a +\\\"\\\" buffer.\");\nassert(out.trim() === \"no items\\naddress required\\nVIP: 3 items to Ana (east)\\n3 items to Ben (west)\", \"Behaviour must not change.\");",
"h": "return \"no items\" unless items.positive?",
"s": "# frozen_string_literal: true\n\ndef vip?(points) = points >= 1000\n\ndef shipping_label(name, zone, items, points)\n  return \"no items\" unless items.positive?\n  return \"address required\" unless zone\n\n  label = +\"\"\n  label << \"VIP: \" if vip?(points)\n  label << \"#{items} items to #{name} (#{zone})\"\nend\n\nputs shipping_label(\"Ana\", \"east\", 0, 0)\nputs shipping_label(\"Ana\", nil, 3, 0)\nputs shipping_label(\"Ana\", \"east\", 3, 1200)\nputs shipping_label(\"Ben\", \"west\", 3, 10)",
"deeper": "<p>Refactoring means changing structure without changing behaviour, and the four printed lines act as a tiny test proving that. In a real project, the Minitest suite from the previous lesson is what makes refactoring safe.</p>\n<p>Ruby 3.4 warns when a literal string without the magic comment is mutated, and a future Ruby will make literals frozen by default, so the comment is good practice now.</p>",
"terms": [
[
"RuboCop",
"Ruby's linter and formatter."
],
[
"guard clause",
"An early return that handles a special case first."
],
[
"frozen_string_literal",
"A magic comment making string literals immutable."
],
[
"binding.irb",
"Opens an interactive console at that line."
],
[
"backtrace",
"The list of method calls leading to an error."
]
],
"mistakes": [
"camelCase method names.",
"Deeply nested ifs.",
"Mutating frozen literals.",
"Leaving binding.irb in committed code."
],
"recap": [
"RuboCop style: snake_case, ?, !.",
"Guard clauses.",
"# frozen_string_literal: true and +\"\".",
"p, binding.irb, debug gem."
],
"qs": [
{
"q": "What's the Ruby name for a method answering \"is this a VIP?\"",
"w": "Predicates end in ?.",
"a": "vip?"
},
{
"q": "What's printed?",
"w": "+\"\" makes a mutable copy.",
"p": 1,
"c": "# frozen_string_literal: true\ns = +\"a\"\ns << \"b\"\nputs s",
"a": "ab"
},
{
"q": "What's printed?",
"w": "The magic comment freezes literals.",
"p": 1,
"c": "# frozen_string_literal: true\nputs \"x\".frozen?",
"a": "true"
},
{
"q": "Which error does mutating a frozen string raise?",
"w": "FrozenError.",
"o": [
"FrozenError",
"TypeError",
"NoMethodError"
],
"a": 0
},
{
"q": "What does a method name ending in ! usually signal?",
"w": "e.g. sort!.",
"o": [
"It changes the receiver or is otherwise \"dangerous\"",
"It returns a boolean",
"It's private"
],
"a": 0
},
{
"q": "Which line of a backtrace shows where the error happened?",
"w": "Then each caller below it.",
"o": [
"The first",
"The last",
"The middle"
],
"a": 0
}
],
"exOut": "literals are frozen\nbuilt up\ntrue\nfalse\n2 x $3.49\ninvalid\nfree\nfalse"
},
{
"t": "Metaprogramming: send and define_method",
"m": 14,
"b": "<p>Ruby code can write and call code at run time. Used with care it removes repetition; Rails is built on it (<code>has_many</code>, <code>attr_accessor</code>, <code>before_action</code> are all methods that define methods).</p>\n<pre><code>obj.public_send(:total)                 # call a method by name (respects private)\nobj.respond_to?(:total)                 # does it have one?\n\"cmd_#{name}\"                           # build a method name from data\n\nclass Product\n  %i[name price].each do |field|\n    define_method(\"#{field}_label\") { \"#{field}: #{public_send(field)}\" }\n  end\nend\n\ndef method_missing(name, *args) = ...   # catch calls to methods that don't exist\ndef respond_to_missing?(name, include_private = false) = ...   # always pair it</code></pre>\n<ul><li>Prefer <code>public_send</code> to <code>send</code>: <code>send</code> can call private methods.</li><li><strong>Never</strong> pass raw user input to <code>send</code>: <code>obj.send(params[:action])</code> lets an attacker call any method, including <code>system</code>-style ones. Whitelist or prefix (<code>\"cmd_#{name}\"</code>) and check <code>respond_to?</code>.</li><li><code>method_missing</code> is powerful but slow and hard to read; <code>define_method</code> is usually clearer.</li><li>Introspection: <code>obj.class</code>, <code>Klass.instance_methods(false)</code>, <code>obj.instance_variables</code>, <code>method(:x).arity</code>.</li></ul>",
"ex": "class Product\n  attr_reader :name, :price\n  def initialize(name, price) = (@name, @price = name, price)\n  %i[name price].each do |field|\n    define_method(\"#{field}_label\") { \"#{field}: #{public_send(field)}\" }\n  end\nend\n\noats = Product.new(\"Oats\", 349)\nputs oats.name_label, oats.price_label\nputs Product.instance_methods(false).sort.join(\",\")\nputs oats.public_send(:price), oats.respond_to?(:price_label), oats.instance_variables.join(\",\")\n\nclass Settings\n  def initialize(values) = @values = values\n  def method_missing(name, *args)\n    key = name.to_s\n    @values.key?(key) ? @values[key] : super\n  end\n  def respond_to_missing?(name, include_private = false) = @values.key?(name.to_s) || super\nend\ns = Settings.new({ \"store\" => \"uptown\", \"tax_bp\" => 725 })\nputs s.store, s.tax_bp, s.respond_to?(:store), s.respond_to?(:colour)\nbegin\n  s.colour\nrescue NoMethodError\n  puts \"NoMethodError for unknown settings\"\nend",
"task": "<p>Write a <code>Shell</code> class that dispatches command lines like <code>\"add 2 3\"</code> to methods named <code>cmd_add</code>, <code>cmd_mul</code> and <code>cmd_echo</code> using <code>public_send(\"cmd_#{name}\", *args)</code>, after checking <code>respond_to?</code>; unknown commands print <code>unknown command: NAME</code>. Make <code>system_wipe</code> a private method to show it can't be reached even as <code>\"system_wipe\"</code>. Also generate <code>cmd_double</code> and <code>cmd_triple</code> with <code>define_method</code> from <code>{ double: 2, triple: 3 }</code>. Run the starter's lines:</p>\n<pre><code>5\n12\nhi there\nunknown command: system_wipe\n14\nunknown command: rm</code></pre>",
"st": "LINES = [\"add 2 3\", \"mul 3 4\", \"echo hi there\", \"system_wipe\", \"double 7\", \"rm -rf\"]",
"ck": "assert(/public_send\\(\\s*\"cmd_#\\{/.test(code), \"Dispatch with public_send(\\\"cmd_#{name}\\\", ...).\");\nassert(/respond_to\\?/.test(code) && /define_method/.test(code), \"Check respond_to? and generate methods with define_method.\");\nassert(/private/.test(code), \"Make system_wipe private.\");\nassert(out.trim() === \"5\\n12\\nhi there\\nunknown command: system_wipe\\n14\\nunknown command: rm\", \"Check the six lines.\");",
"h": "return puts(\"unknown command: #{name}\") unless respond_to?(\"cmd_#{name}\")",
"s": "LINES = [\"add 2 3\", \"mul 3 4\", \"echo hi there\", \"system_wipe\", \"double 7\", \"rm -rf\"]\n\nclass Shell\n  { double: 2, triple: 3 }.each do |name, factor|\n    define_method(\"cmd_#{name}\") { |n| Integer(n, 10) * factor }\n  end\n\n  def run(line)\n    name, *args = line.split\n    return puts(\"unknown command: #{name}\") unless respond_to?(\"cmd_#{name}\")\n    puts public_send(\"cmd_#{name}\", *args)\n  end\n\n  def cmd_add(a, b) = Integer(a, 10) + Integer(b, 10)\n  def cmd_mul(a, b) = Integer(a, 10) * Integer(b, 10)\n  def cmd_echo(*words) = words.join(\" \")\n\n  private\n\n  def system_wipe = \"should never run\"\nend\n\nshell = Shell.new\nLINES.each { shell.run(_1) }",
"deeper": "<p>The <code>cmd_</code> prefix is the safety mechanism: whatever a user types, only methods whose names start with <code>cmd_</code> can be reached, and <code>public_send</code> plus <code>respond_to?</code> both ignore private methods. The capstone dispatches its commands exactly this way.</p>\n<p>This is how Rails maps a URL to a controller action, and how Rake maps a task name to code: data chooses the method, but only from an allowed set.</p>",
"terms": [
[
"metaprogramming",
"Code that writes or inspects code at run time."
],
[
"public_send",
"Calls a public method by name."
],
[
"define_method",
"Defines a method from a block at run time."
],
[
"method_missing",
"A hook called when a method doesn't exist."
],
[
"introspection",
"Asking an object about its class, methods and state."
]
],
"mistakes": [
"obj.send(user_input).",
"method_missing without respond_to_missing?.",
"Metaprogramming where a plain method would do."
],
"recap": [
"public_send + respond_to?.",
"define_method to remove repetition.",
"method_missing sparingly, with respond_to_missing?.",
"Never dispatch raw user input."
],
"qs": [
{
"q": "What's printed?",
"w": "Calling max by name.",
"p": 1,
"c": "puts [4, 1, 3].public_send(:max)",
"a": "4"
},
{
"q": "What's printed?",
"w": "A generated method.",
"p": 1,
"c": "class A\n  %w[x y].each { |n| define_method(\"get_#{n}\") { n * 2 } }\nend\nputs A.new.get_y",
"a": "yy"
},
{
"q": "What's printed?",
"w": "respond_to? ignores private methods.",
"p": 1,
"c": "class B\n  private def secret = 1\nend\nputs B.new.respond_to?(:secret)",
"a": "false"
},
{
"q": "Why is obj.send(params[:action]) dangerous?",
"w": "Whitelist instead.",
"o": [
"An attacker can call any method, including private ones",
"send is deprecated",
"It's slower than public_send"
],
"a": 0
},
{
"q": "Which method should always accompany method_missing?",
"w": "So respond_to? tells the truth.",
"o": [
"respond_to_missing?",
"initialize",
"to_s"
],
"a": 0
},
{
"q": "What's printed?",
"w": "@a and @b.",
"p": 1,
"c": "class C\n  def initialize = (@a, @b = 1, 2)\nend\nputs C.new.instance_variables.size",
"a": "2"
}
],
"exOut": "name: Oats\nprice: 349\nname,name_label,price,price_label\n349\ntrue\n@name,@price\nuptown\n725\ntrue\nfalse\nNoMethodError for unknown settings"
},
{
"t": "Building DSLs with blocks",
"m": 14,
"b": "<p>A <strong>DSL</strong> (domain-specific language) is an API that reads like configuration. Ruby's blocks make them easy, and you've used many: <code>Gemfile</code>, <code>config/routes.rb</code>, RSpec's <code>describe</code>, Rake's <code>task</code>.</p>\n<pre><code>class Menu\n  def self.build(&amp;block)\n    menu = new\n    menu.instance_eval(&amp;block)          # run the block with self = menu\n    menu\n  end\n\n  def initialize = @items = []\n  def item(name, cents, taxable: false) = @items &lt;&lt; [name, cents, taxable]\nend\n\nmenu = Menu.build do\n  item \"Oats\", 349\n  item \"Soap\", 1349, taxable: true\nend</code></pre>\n<ul><li><code>instance_eval</code> changes <code>self</code> inside the block, so <code>item</code> calls the builder's method with no receiver. The cost: the block can't see the caller's instance variables or methods.</li><li>The alternative <code>yield(self)</code> style (<code>Menu.build { |m| m.item ... }</code>) is more explicit and keeps <code>self</code>; many gems support both.</li><li>Store blocks as rules: <code>coupon(\"SAVE10\") { |sub| sub / 10 }</code> saves the block with <code>&amp;rule</code> and calls it later with <code>rule.call(sub)</code>.</li><li>Validate in the builder and raise clear errors (an unknown option, a duplicate name).</li></ul>",
"ex": "class Menu\n  def self.build(&block) = new.tap { _1.instance_eval(&block) }\n  def initialize = @items = []\n  def item(name, cents, taxable: false)\n    raise ArgumentError, \"duplicate item #{name}\" if @items.any? { _1[0] == name }\n    @items << [name, cents, taxable]\n  end\n  def lines = @items.map { |n, c, t| format(\"%-5s $%d.%02d%s\", n, *c.divmod(100), t ? \" T\" : \"\") }\nend\n\nmenu = Menu.build do\n  item \"Oats\", 349\n  item \"Soap\", 1349, taxable: true\nend\nputs menu.lines\n\nclass Rules\n  def initialize = @rules = {}\n  def rule(name, &check) = @rules[name] = check\n  def failures(value) = @rules.reject { |_, check| check.call(value) }.keys\nend\nr = Rules.new\nr.rule(:positive) { _1.positive? }\nr.rule(:under_100) { _1 < 100 }\nputs r.failures(150).join(\",\"), r.failures(-1).join(\",\")\nbegin\n  Menu.build { item \"Oats\", 1; item \"Oats\", 2 }\nrescue ArgumentError => e\n  puts e.message\nend",
"task": "<p>Build a coupon DSL. <code>CouponBook.build { ... }</code> uses <code>instance_eval</code>; inside, <code>coupon(code, &amp;rule)</code> stores a block that takes the subtotal in cents and returns the discount. <code>discount(code, sub)</code> calls the rule, returning 0 for <code>nil</code> and raising <code>ArgumentError, \"unknown coupon CODE\"</code> for unknown codes. Define <code>SAVE10</code> (10% half up: <code>(sub * 10 + 50) / 100</code>) and <code>FIVEOFF</code> (500 if sub ≥ 2500, else 0), then print the starter's checks:</p>\n<pre><code>SAVE10 on 1686: 169\nFIVEOFF on 3396: 500\nFIVEOFF on 2000: 0\nnone on 1000: 0\nerror: unknown coupon HALF</code></pre>",
"st": "CHECKS = [[\"SAVE10\", 1686], [\"FIVEOFF\", 3396], [\"FIVEOFF\", 2000], [nil, 1000], [\"HALF\", 1000]]",
"ck": "assert(/instance_eval/.test(code), \"Build with instance_eval.\");\nassert(/def\\s+coupon\\s*\\(\\s*code\\s*,\\s*&/.test(code), \"coupon(code, &rule) should store a block.\");\nassert(out.trim() === \"SAVE10 on 1686: 169\\nFIVEOFF on 3396: 500\\nFIVEOFF on 2000: 0\\nnone on 1000: 0\\nerror: unknown coupon HALF\", \"Check the five lines.\");",
"h": "def discount(code, sub) = code.nil? ? 0 : @rules.fetch(code) { raise ArgumentError, \"unknown coupon #{code}\" }.call(sub)",
"s": "CHECKS = [[\"SAVE10\", 1686], [\"FIVEOFF\", 3396], [\"FIVEOFF\", 2000], [nil, 1000], [\"HALF\", 1000]]\n\nclass CouponBook\n  def self.build(&block)\n    book = new\n    book.instance_eval(&block)\n    book\n  end\n\n  def initialize = @rules = {}\n  def coupon(code, &rule) = @rules[code] = rule\n\n  def discount(code, sub)\n    return 0 if code.nil?\n    @rules.fetch(code) { raise ArgumentError, \"unknown coupon #{code}\" }.call(sub)\n  end\nend\n\nbook = CouponBook.build do\n  coupon(\"SAVE10\") { |sub| (sub * 10 + 50) / 100 }\n  coupon(\"FIVEOFF\") { |sub| sub >= 2500 ? 500 : 0 }\nend\n\nCHECKS.each do |code, sub|\n  puts \"#{code || \"none\"} on #{sub}: #{book.discount(code, sub)}\"\nrescue ArgumentError => e\n  puts \"error: #{e.message}\"\nend",
"deeper": "<p>Other courses modelled coupons as an interface with one class per coupon (PHP, Java) or as enums (Rust). In Ruby a block <em>is</em> a tiny object with one method, <code>call</code>, so a DSL of named blocks is the idiomatic equivalent. The capstone uses this exact <code>CouponBook</code>.</p>\n<p>Ruby makes DSLs easy enough that it's tempting to write too many. Reach for one when non-programmers (or future you) will read the configuration often; otherwise plain method calls are clearer.</p>",
"terms": [
[
"DSL",
"A domain-specific language, an API that reads like configuration."
],
[
"instance_eval",
"Runs a block with self set to a given object."
],
[
"&block",
"Captures a method's block as a Proc."
],
[
"builder",
"An object that collects configuration and produces a result."
]
],
"mistakes": [
"Expecting the caller's instance variables inside instance_eval blocks.",
"Silent acceptance of typos in DSL options.",
"DSLs where plain methods would do."
],
"recap": [
"self.build(&block) + instance_eval.",
"Store blocks with &rule, call later.",
"Validate inside the builder.",
"yield(self) as the explicit alternative."
],
"qs": [
{
"q": "What's printed?",
"w": "self inside the block is the new Box.",
"p": 1,
"c": "class Box\n  def initialize = @n = 0\n  def add(x) = @n += x\n  def self.build(&b) = new.tap { _1.instance_eval(&b) }\n  attr_reader :n\nend\nputs Box.build { add 2; add 5 }.n",
"a": "7"
},
{
"q": "What's printed?",
"w": "A stored block called later.",
"p": 1,
"c": "rules = {}\ndefine = ->(name, &b) { rules[name] = b }\ndefine.call(:double) { _1 * 2 }\nputs rules[:double].call(21)",
"a": "42"
},
{
"q": "What does instance_eval change inside the block?",
"w": "Method calls go to the builder.",
"o": [
"self",
"The block's local variables",
"The return value only"
],
"a": 0
},
{
"q": "Which of these is a Ruby DSL you've seen?",
"w": "gem \"puma\" is a method call.",
"o": [
"A Gemfile",
"A JSON file",
"A CSV file"
],
"a": 0
},
{
"q": "What's printed?",
"w": "yield passes 10 to the block.",
"p": 1,
"c": "def run = yield(10)\nputs run { |x| x + 1 }",
"a": "11"
},
{
"q": "How does a method capture its block as an object?",
"w": "In the parameter list.",
"a": "&block"
}
],
"exOut": "Oats  $3.49\nSoap  $13.49 T\nunder_100\npositive\nduplicate item Oats"
},
{
"t": "Concurrency: threads, queues and mutexes",
"m": 14,
"b": "<p>Ruby runs threads with a Global VM Lock (GVL): only one thread executes Ruby code at a time, but threads waiting on I/O (network, disk, database) let others run. So threads speed up I/O-bound work, like calling five APIs at once, but not CPU-bound number crunching.</p>\n<pre><code>threads = urls.map { |u| Thread.new { fetch(u) } }\nresults = threads.map(&amp;:value)              # value joins and returns the result\n\nqueue = Queue.new                            # thread-safe; pop waits for work\nworkers = 3.times.map { Thread.new { while (job = queue.pop); work(job); end } }\njobs.each { queue &lt;&lt; _1 }\nqueue.close                                  # pop returns nil once empty and closed\nworkers.each(&amp;:join)\n\nlock = Mutex.new\nlock.synchronize { counter += 1 }            # one thread at a time in here</code></pre>\n<ul><li>Shared mutable state needs a <code>Mutex</code>, or results depend on timing (a race condition).</li><li>For CPU-bound parallelism use processes (<code>Process.fork</code>, Puma's workers) or Ractors (experimental, Ruby 3.0+).</li><li>Puma serves web requests on a pool of threads, and Sidekiq runs background jobs on threads, which is why Rails code must be thread-safe.</li><li>Fibers and the <code>async</code> gem offer lightweight concurrency for very many I/O tasks.</li></ul>",
"ex": "times = { \"east\" => 0.03, \"west\" => 0.01, \"north\" => 0.02 }\nstart = Process.clock_gettime(Process::CLOCK_MONOTONIC)\nresults = times.map { |zone, secs| Thread.new { sleep secs; \"#{zone} ok\" } }.map(&:value)\nelapsed = Process.clock_gettime(Process::CLOCK_MONOTONIC) - start\nputs results.join(\", \"), elapsed < 0.055\n\nqueue = Queue.new\ndone = Queue.new\nworkers = 3.times.map do\n  Thread.new do\n    while (order = queue.pop)\n      done << [order, order * 10]\n    end\n  end\nend\n(1..6).each { queue << _1 }\nqueue.close\nworkers.each(&:join)\nputs Array.new(done.size) { done.pop }.sort.map { |o, c| \"#{o}:#{c}\" }.join(\" \")\n\ncount = 0\nlock = Mutex.new\n8.times.map { Thread.new { 1000.times { lock.synchronize { count += 1 } } } }.each(&:join)\nputs count",
"task": "<p>Simulate a dispatcher. Put the starter's six deliveries on a <code>Queue</code>, close it, and start three worker threads that pop deliveries until the queue is empty, adding each delivery's miles to a shared total and appending its id to a shared list, both inside one <code>Mutex#synchronize</code>. Join the workers and print <code>6 deliveries, 25 miles</code> and the ids sorted: <code>d1 d2 d3 d4 d5 d6</code>. Finally, use <code>Thread#value</code> to compute two zone totals concurrently and print <code>east 12, west 13</code>.</p>",
"st": "DELIVERIES = [[\"d1\", \"east\", 3], [\"d2\", \"west\", 5], [\"d3\", \"east\", 4], [\"d4\", \"west\", 6], [\"d5\", \"east\", 5], [\"d6\", \"west\", 2]]",
"ck": "assert(/Queue\\.new/.test(code) && /\\.close/.test(code), \"Use a Queue and close it.\");\nassert(/Mutex\\.new/.test(code) && /synchronize/.test(code), \"Protect shared state with Mutex#synchronize.\");\nassert(/value/.test(code), \"Use Thread#value.\");\nassert(out.trim() === \"6 deliveries, 25 miles\\nd1 d2 d3 d4 d5 d6\\neast 12, west 13\", \"Check the three lines.\");",
"h": "while (id, _zone, miles = queue.pop); lock.synchronize { total += miles; ids << id }; end",
"s": "DELIVERIES = [[\"d1\", \"east\", 3], [\"d2\", \"west\", 5], [\"d3\", \"east\", 4], [\"d4\", \"west\", 6], [\"d5\", \"east\", 5], [\"d6\", \"west\", 2]]\n\nqueue = Queue.new\nDELIVERIES.each { queue << _1 }\nqueue.close\nlock = Mutex.new\ntotal = 0\nids = []\nworkers = 3.times.map do\n  Thread.new do\n    while (delivery = queue.pop)\n      id, _zone, miles = delivery\n      lock.synchronize do\n        total += miles\n        ids << id\n      end\n    end\n  end\nend\nworkers.each(&:join)\nputs \"#{ids.size} deliveries, #{total} miles\"\nputs ids.sort.join(\" \")\neast, west = %w[east west].map do |zone|\n  Thread.new { DELIVERIES.select { _1[1] == zone }.sum { _1[2] } }\nend.map(&:value)\nputs \"east #{east}, west #{west}\"",
"deeper": "<p>Same work-queue pattern as Go's channels and worker goroutines, with <code>Queue</code> as the channel and <code>close</code> telling workers there's no more work. Note the loop is <code>while (delivery = queue.pop)</code>: after close, <code>pop</code> returns <code>nil</code> once the queue is drained.</p>\n<p>Under the GVL, <code>total += miles</code> is still not safe without the lock: it's a read, an add and a write, and a thread switch can happen between them.</p>",
"terms": [
[
"thread",
"A concurrent path of execution within one process."
],
[
"GVL",
"The Global VM Lock: one thread runs Ruby code at a time."
],
[
"Queue",
"A thread-safe FIFO; pop waits for items."
],
[
"Mutex",
"A lock allowing one thread at a time into a section."
],
[
"race condition",
"A result that depends on thread timing."
]
],
"mistakes": [
"Unlocked shared counters.",
"Expecting threads to speed up CPU-bound work.",
"Forgetting to join threads (the program exits first).",
"Never closing the queue (workers wait forever)."
],
"recap": [
"Thread.new + join / value.",
"Queue + close for work queues.",
"Mutex#synchronize around shared state.",
"Threads help I/O, not CPU."
],
"qs": [
{
"q": "What's printed?",
"w": "value waits and returns the result.",
"p": 1,
"c": "puts Thread.new { [1, 2, 3].sum }.value",
"a": "6"
},
{
"q": "What's printed?",
"w": "A closed, empty queue returns nil.",
"p": 1,
"c": "q = Queue.new\nq << :a\nq.close\nfirst = q.pop\nsecond = q.pop\nputs \"#{first} #{second.inspect}\"",
"a": "a nil"
},
{
"q": "What's printed?",
"w": "Two items waiting.",
"p": 1,
"c": "q = Queue.new\n[3, 4].each { q << _1 }\nputs q.size",
"a": "2"
},
{
"q": "What kind of work do Ruby threads speed up?",
"w": "Because of the GVL.",
"o": [
"I/O-bound work such as network calls",
"CPU-bound calculations",
"Neither"
],
"a": 0
},
{
"q": "What protects a shared counter updated by many threads?",
"w": "One thread at a time.",
"o": [
"A Mutex with synchronize",
"Making it a constant",
"Using a bigger integer"
],
"a": 0
},
{
"q": "What happens if the main program ends before joining its threads?",
"w": "Join them.",
"o": [
"The threads are killed",
"Ruby waits for them anyway",
"They keep running in the background forever"
],
"a": 0
}
],
"exOut": "east ok, west ok, north ok\ntrue\n1:10 2:20 3:30 4:40 5:50 6:60\n8000"
},
{
"t": "Capstone: a point-of-sale engine",
"m": 60,
"project": true,
"b": "<p>Bring the course together in the point-of-sale engine from the C++, Go, Rust and PHP courses, implementing the same rules so the designs can be compared. Requirements:</p>\n<ul><li>Namespacing with modules: <code>Pos::Domain</code> (<code>Money</code> as a <code>Data</code> class including <code>Comparable</code>, <code>Product</code>, <code>Catalog</code>), <code>Pos::Inventory</code> (<code>Stock</code> and an <code>OutOfStock</code> error carrying <code>sku</code> and <code>left</code>), <code>Pos::Checkout</code> (<code>Ticket</code>, and the <code>CouponBook</code> DSL from this level) and a <code>Pos::Register</code> that runs the script.</li><li><code>Ticket</code>: lines merge repeated SKUs; <code>subtotal</code>, <code>discount</code>, <code>tax</code>, <code>total</code>. Tax: apportion the discount across lines by value (half up), then charge 7.25% (half up) on what remains of the taxable lines.</li><li>Coupons in the DSL: <code>SAVE10</code> = 10% of subtotal half up; <code>FIVEOFF</code> = $5.00 off if subtotal ≥ $25.00.</li><li>Commands come from an <code>Enumerator</code> over the script and are dispatched with <code>public_send(\"cmd_#{name}\", *args)</code>: <code>scan SKU QTY</code>, <code>coupon CODE</code>, <code>pay</code>, <code>report</code>. Unknown SKUs, quantities outside 1–99 and out-of-stock scans print an error and the ticket continues; stock is reserved at scan time.</li><li>The report: tickets, gross, best seller by units (ties by SKU).</li></ul>\n<pre><code>error: unknown sku TEAX\nerror: only 2 left of MILK\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\nerror: quantity must be 1-99\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\ntickets 2, gross $46.19, best seller OATS (4)</code></pre>",
"ex": "lines = [[698, false], [389, false], [599, true]]\nsub = lines.sum(&:first)\ndiscount = (sub * 10 + 50) / 100\ntaxable = lines.select(&:last).sum(&:first)\nafter = taxable - (discount * taxable + sub / 2) / sub\nputs \"sub #{sub} discount #{discount} taxable #{taxable} after #{after} tax #{(after * 725 + 5000) / 10_000}\"",
"task": "<p>Implement the engine for the script and data in the starter so the output matches.</p>",
"st": "# Catalog (SKU, name, price in cents, taxable):\n#   OATS \"Rolled oats\" 349 no; MILK \"Whole milk\" 389 no; BREAD \"Sourdough\" 599 yes;\n#   SOAP \"Hand soap\" 1349 yes; TEA \"Green tea\" 450 no.\n# Opening stock: OATS 10, MILK 2, BREAD 5, SOAP 4, TEA 6.\n\nSCRIPT = <<~TXT\n  scan OATS 2\n  scan TEAX 1\n  scan MILK 3\n  scan MILK 1\n  scan BREAD 1\n  coupon SAVE10\n  pay\n  scan OATS 0\n  scan OATS 2\n  scan SOAP 2\n  coupon FIVEOFF\n  pay\n  report\nTXT",
"ck": "assert(/module\\s+Pos/.test(code) && /module\\s+Domain/.test(code) && /module\\s+Checkout/.test(code), \"Namespace with module Pos, Domain and Checkout.\");\nassert(/Data\\.define/.test(code) && /Comparable/.test(code), \"Make Money a Data class including Comparable.\");\nassert(/class\\s+OutOfStock\\s*<\\s*StandardError/.test(code), \"Use an OutOfStock error.\");\nassert(/instance_eval/.test(code) && /Enumerator\\.new/.test(code), \"Use the CouponBook DSL and an Enumerator for commands.\");\nassert(/public_send\\(\\s*\"cmd_#\\{/.test(code), \"Dispatch commands with public_send(\\\"cmd_#{name}\\\", ...).\");\nassert(out.trim() === \"error: unknown sku TEAX\\nerror: only 2 left of MILK\\nticket 1: 3 lines, subtotal $16.86, discount $1.69, tax $0.39, total $15.56\\nerror: quantity must be 1-99\\nticket 2: 2 lines, subtotal $33.96, discount $5.00, tax $1.67, total $30.63\\ntickets 2, gross $46.19, best seller OATS (4)\", \"Check the output line by line.\");",
"h": "def tax; sub = subtotal; return 0 if sub.zero?; taxable = lines.select { _1.product.taxable }.sum(&:cents); after = taxable - (discount * taxable + sub / 2) / sub; (after * 725 + 5000) / 10_000; end",
"s": "# Catalog (SKU, name, price in cents, taxable):\n#   OATS \"Rolled oats\" 349 no; MILK \"Whole milk\" 389 no; BREAD \"Sourdough\" 599 yes;\n#   SOAP \"Hand soap\" 1349 yes; TEA \"Green tea\" 450 no.\n# Opening stock: OATS 10, MILK 2, BREAD 5, SOAP 4, TEA 6.\n\nSCRIPT = <<~TXT\n  scan OATS 2\n  scan TEAX 1\n  scan MILK 3\n  scan MILK 1\n  scan BREAD 1\n  coupon SAVE10\n  pay\n  scan OATS 0\n  scan OATS 2\n  scan SOAP 2\n  coupon FIVEOFF\n  pay\n  report\nTXT\n\nmodule Pos\n  module Domain\n    Money = Data.define(:cents) do\n      include Comparable\n      def +(other) = Money.new(cents + other.cents)\n      def <=>(other) = cents <=> other.cents\n      def to_s = format(\"$%d.%02d\", *cents.divmod(100))\n    end\n    Product = Data.define(:sku, :name, :price, :taxable)\n\n    class Catalog\n      def initialize = @products = {}\n      def add(sku, name, cents, taxable: false)\n        @products[sku] = Product.new(sku, name, Money.new(cents), taxable)\n      end\n      def fetch(sku) = @products.fetch(sku) { raise ArgumentError, \"unknown sku #{sku}\" }\n    end\n  end\n\n  module Inventory\n    class OutOfStock < StandardError\n      attr_reader :sku, :left\n      def initialize(sku, left)\n        @sku, @left = sku, left\n        super(\"only #{left} left of #{sku}\")\n      end\n    end\n\n    class Stock\n      def initialize(levels) = @levels = levels.dup\n      def reserve(sku, qty)\n        left = @levels.fetch(sku, 0)\n        raise OutOfStock.new(sku, left) if qty > left\n        @levels[sku] = left - qty\n      end\n    end\n  end\n\n  module Checkout\n    class CouponBook\n      def self.build(&block) = new.tap { _1.instance_eval(&block) }\n      def initialize = @rules = {}\n      def coupon(code, &rule) = @rules[code] = rule\n      def discount(code, subtotal) = code ? @rules.fetch(code).call(subtotal) : 0\n    end\n\n    Line = Struct.new(:product, :qty) do\n      def cents = product.price.cents * qty\n    end\n\n    class Ticket\n      TAX_BP = 725\n      attr_accessor :coupon\n      def initialize(book) = (@book, @lines = book, {})\n      def add(product, qty)\n        (@lines[product.sku] ||= Line.new(product, 0)).qty += qty\n      end\n      def lines = @lines.values\n      def subtotal = lines.sum(&:cents)\n      def discount = @book.discount(coupon, subtotal)\n      def tax\n        sub = subtotal\n        return 0 if sub.zero?\n        taxable = lines.select { _1.product.taxable }.sum(&:cents)\n        after = taxable - (discount * taxable + sub / 2) / sub\n        (after * TAX_BP + 5000) / 10_000\n      end\n      def total = subtotal - discount + tax\n    end\n  end\n\n  class Register\n    def initialize(catalog, stock, book)\n      @catalog, @stock, @book = catalog, stock, book\n      @ticket = Checkout::Ticket.new(book)\n      @paid = []\n    end\n\n    def run(script)\n      commands(script).each do |name, args|\n        public_send(\"cmd_#{name}\", *args)\n      rescue ArgumentError, Inventory::OutOfStock => e\n        puts \"error: #{e.message}\"\n      end\n    end\n\n    def commands(script)\n      Enumerator.new do |y|\n        script.each_line(chomp: true) do |line|\n          name, *args = line.split\n          y << [name, args] if name\n        end\n      end\n    end\n\n    def cmd_scan(sku, qty)\n      qty = Integer(qty, 10)\n      raise ArgumentError, \"quantity must be 1-99\" unless (1..99).cover?(qty)\n      product = @catalog.fetch(sku)\n      @stock.reserve(sku, qty)\n      @ticket.add(product, qty)\n    end\n\n    def cmd_coupon(code) = @ticket.coupon = code\n\n    def cmd_pay\n      t = @ticket\n      m = ->(c) { Domain::Money.new(c) }\n      puts \"ticket #{@paid.size + 1}: #{t.lines.size} lines, subtotal #{m[t.subtotal]}, discount #{m[t.discount]}, tax #{m[t.tax]}, total #{m[t.total]}\"\n      @paid << t\n      @ticket = Checkout::Ticket.new(@book)\n    end\n\n    def cmd_report\n      gross = @paid.sum(&:total)\n      units = Hash.new(0)\n      @paid.flat_map(&:lines).each { units[_1.product.sku] += _1.qty }\n      sku, n = units.min_by { |s, q| [-q, s] }\n      puts \"tickets #{@paid.size}, gross #{Domain::Money.new(gross)}, best seller #{sku} (#{n})\"\n    end\n  end\nend\n\ncatalog = Pos::Domain::Catalog.new\ncatalog.add(\"OATS\", \"Rolled oats\", 349)\ncatalog.add(\"MILK\", \"Whole milk\", 389)\ncatalog.add(\"BREAD\", \"Sourdough\", 599, taxable: true)\ncatalog.add(\"SOAP\", \"Hand soap\", 1349, taxable: true)\ncatalog.add(\"TEA\", \"Green tea\", 450)\nstock = Pos::Inventory::Stock.new({ \"OATS\" => 10, \"MILK\" => 2, \"BREAD\" => 5, \"SOAP\" => 4, \"TEA\" => 6 })\nbook = Pos::Checkout::CouponBook.build do\n  coupon(\"SAVE10\") { |sub| (sub * 10 + 50) / 100 }\n  coupon(\"FIVEOFF\") { |sub| sub >= 2500 ? 500 : 0 }\nend\nPos::Register.new(catalog, stock, book).run(SCRIPT)",
"deeper": "<p>The same six lines as four other languages. Compare the designs: where Java and PHP used an interface per coupon and C++ used virtual classes, Ruby uses a DSL of named blocks; where Go switched on command names, Ruby dispatches with <code>public_send</code> behind a safe <code>cmd_</code> prefix; and <code>Data</code> gives an immutable <code>Money</code> in one line.</p>\n<p>Next steps for a real project: split the modules into <code>lib/pos/*.rb</code> with <code>require_relative</code>, add a Minitest suite for the tax rule's edges (zero subtotal, all-taxable tickets, a 100% discount), run RuboCop, and wrap the register in the Level 6 Rack app to make it a service.</p>",
"terms": [
[
"capstone",
"A final project combining a course's skills."
],
[
"apportioning",
"Splitting a discount across lines in proportion to their value."
],
[
"dispatch",
"Choosing which method handles a command."
]
],
"mistakes": [
"Applying the discount to the taxable amount without apportioning it.",
"Reserving stock at payment instead of at scan time.",
"Letting one bad command end the whole run."
],
"recap": [
"Modules for namespaces.",
"Data + Comparable for Money.",
"DSL for coupons.",
"Enumerator + public_send for commands."
],
"mac": "<p>On your Mac, split it into a small gem-shaped project: <code>lib/pos/domain.rb</code>, <code>lib/pos/inventory.rb</code>, <code>lib/pos/checkout.rb</code>, <code>lib/pos/register.rb</code>, a <code>bin/pos</code> that reads the script from a file or <code>$stdin</code>, and <code>test/ticket_test.rb</code> run with <code>ruby -Ilib -Itest test/ticket_test.rb</code>. Then run <code>gem install rubocop</code> and <code>rubocop -a</code>.</p>",
"qs": [
{
"q": "What's ticket 1's subtotal in cents?",
"w": "698 + 389 + 599.",
"a": "1686"
},
{
"q": "Why is MILK 3 rejected while MILK 1 succeeds?",
"w": "Reservation.",
"o": [
"Only 2 are in stock and stock is reserved at scan time",
"MILK is limited to 1 per ticket",
"3 is outside 1-99"
],
"a": 0
},
{
"q": "What's the FIVEOFF discount on ticket 2, in cents?",
"w": "The subtotal 3396 is at least 2500.",
"a": "500"
},
{
"q": "Why does OATS win best seller?",
"w": "2 + 2.",
"o": [
"It sold 4 units, more than any other SKU",
"It's first alphabetically",
"It was scanned first"
],
"a": 0
},
{
"q": "Why prefix command methods with cmd_?",
"w": "Safe dispatch.",
"o": [
"So script text can only reach methods meant to be commands",
"Ruby requires a prefix for public_send",
"For speed"
],
"a": 0
},
{
"q": "Which Ruby feature makes Money immutable in one line?",
"w": "Data objects have no setters.",
"o": [
"Data.define",
"Struct.new with keyword_init",
"attr_accessor"
],
"a": 0
}
],
"exOut": "sub 1686 discount 169 taxable 599 after 539 tax 39"
}
],
"predict": [
{
"c": "M = Data.define(:cents) do\n  include Comparable\n  def <=>(o) = cents <=> o.cents\nend\nputs [M.new(500), M.new(120)].max.cents",
"o": [
"500",
"120"
],
"a": "500",
"why": "Comparable uses <=>."
},
{
"c": "puts format(\"$%d.%02d\", *1556.divmod(100))",
"o": [
"$15.56",
"$15.5"
],
"a": "$15.56",
"why": "%02d pads the cents."
},
{
"c": "puts (1686 * 10 + 50) / 100",
"o": [
"169",
"168"
],
"a": "169",
"why": "Half up."
},
{
"c": "puts Gem::Version.new(\"6.10\") <=> Gem::Version.new(\"6.9\")",
"o": [
"1",
"-1"
],
"a": "1",
"why": "10 is bigger than 9 as a number."
},
{
"c": "name, *args = \"scan OATS 2\".split\nputs args.size",
"o": [
"2",
"3"
],
"a": "2",
"why": "The splat takes the rest."
},
{
"c": "units = Hash.new(0)\n[[\"OATS\", 2], [\"TEA\", 4], [\"OATS\", 2]].each { |s, q| units[s] += q }\nputs units.min_by { |s, q| [-q, s] }.first",
"o": [
"OATS",
"TEA"
],
"a": "OATS",
"why": "A tie at 4, broken by SKU."
},
{
"c": "class K\n  define_method(:greet) { |n = \"you\"| \"hi #{n}\" }\nend\nputs K.new.greet",
"o": [
"hi you",
"hi"
],
"a": "hi you",
"why": "Block parameters can have defaults."
},
{
"c": "e = Enumerator.new { |y| \"a b\\n\\nc\".each_line(chomp: true) { |l| y << l unless l.empty? } }\nputs e.count",
"o": [
"2",
"3"
],
"a": "2",
"why": "The empty line is skipped."
},
{
"c": "t = Thread.new { Thread.current[:n] = 5; 7 }\nputs t.value",
"o": [
"7",
"5"
],
"a": "7",
"why": "value is the block's result."
},
{
"c": "# frozen_string_literal: true\nputs \"a\".equal?(\"a\")",
"o": [
"true",
"false"
],
"a": "true",
"why": "Frozen literals with the same content are deduplicated."
}
],
"bugs": [
{
"c": "class Ticket\n  def initialize = @lines = []\n  def add(sku, qty) = @lines << [sku, qty]\n  def lines = @lines.size\nend\nt = Ticket.new\nt.add(\"OATS\", 1)\nt.add(\"OATS\", 2)\nputs t.lines",
"o": "1",
"tip": "Repeated SKUs should merge into one line. Store lines in a hash keyed by SKU.",
"fix": "class Ticket\n  def initialize = @lines = Hash.new(0)\n  def add(sku, qty) = @lines[sku] += qty\n  def lines = @lines.size\nend\nt = Ticket.new\nt.add(\"OATS\", 1)\nt.add(\"OATS\", 2)\nputs t.lines"
},
{
"c": "sub = 1686\ndiscount = sub * 10 / 100\nputs discount",
"o": "169",
"tip": "Integer division truncates 168.6 to 168. Add half the divisor first to round half up.",
"fix": "sub = 1686\ndiscount = (sub * 10 + 50) / 100\nputs discount"
},
{
"c": "class Register\n  def cmd_pay = \"paid\"\nend\ncmd = \"pay\"\nputs Register.new.respond_to?(cmd) ? Register.new.public_send(cmd) : \"unknown\"",
"o": "paid",
"tip": "The command name needs the cmd_ prefix before lookup and dispatch.",
"fix": "class Register\n  def cmd_pay = \"paid\"\nend\ncmd = \"cmd_pay\"\nputs Register.new.respond_to?(cmd) ? Register.new.public_send(cmd) : \"unknown\""
},
{
"c": "class Book\n  def initialize = @rules = {}\n  def coupon(code, &rule) = @rules[code] = rule\n  def self.build(&b) = new.tap { b.call }\n  def size = @rules.size\nend\nputs Book.build { coupon(\"SAVE10\") { 1 } }.size",
"o": "1",
"tip": "b.call runs the block with the caller's self, so coupon isn't found. Use instance_eval.",
"fix": "class Book\n  def initialize = @rules = {}\n  def coupon(code, &rule) = @rules[code] = rule\n  def self.build(&b) = new.tap { _1.instance_eval(&b) }\n  def size = @rules.size\nend\nputs Book.build { coupon(\"SAVE10\") { 1 } }.size"
},
{
"c": "q = Queue.new\n[1, 2, 3].each { q << _1 }\nsum = 0\nw = Thread.new { while (n = q.pop); sum += n; end }\nw.join(0.2)\nputs sum == 6 && !w.alive? ? \"done\" : \"stuck\"",
"o": "done",
"tip": "The queue is never closed, so the worker waits forever on pop. Close it before joining.",
"fix": "q = Queue.new\n[1, 2, 3].each { q << _1 }\nq.close\nsum = 0\nw = Thread.new { while (n = q.pop); sum += n; end }\nw.join(0.2)\nputs sum == 6 && !w.alive? ? \"done\" : \"stuck\""
},
{
"c": "stock = { \"MILK\" => 2 }\ndef reserve(stock, qty)\n  stock[\"MILK\"] -= qty\n  raise ArgumentError, \"only #{stock[\"MILK\"]} left of MILK\" if stock[\"MILK\"].negative?\nend\nreserve(stock, 3) rescue nil\nputs \"left #{stock[\"MILK\"]}\"",
"o": "left 2",
"tip": "Stock is lowered before the check, so a rejected scan still takes stock. Check first, then reserve.",
"fix": "stock = { \"MILK\" => 2 }\ndef reserve(stock, qty)\n  raise ArgumentError, \"only #{stock[\"MILK\"]} left of MILK\" if qty > stock[\"MILK\"]\n  stock[\"MILK\"] -= qty\nend\nreserve(stock, 3) rescue nil\nputs \"left #{stock[\"MILK\"]}\""
},
{
"c": "class Settings\n  def initialize(values) = @values = values\n  def method_missing(name, *args) = @values.fetch(name.to_s) { super }\nend\nputs Settings.new({ \"store\" => \"uptown\" }).respond_to?(:store)",
"o": "true",
"tip": "method_missing without respond_to_missing? makes respond_to? lie. Add respond_to_missing?.",
"fix": "class Settings\n  def initialize(values) = @values = values\n  def method_missing(name, *args) = @values.fetch(name.to_s) { super }\n  def respond_to_missing?(name, include_private = false) = @values.key?(name.to_s) || super\nend\nputs Settings.new({ \"store\" => \"uptown\" }).respond_to?(:store)"
},
{
"c": "count = 0\n8.times.map { Thread.new { 1000.times { c = count; Thread.pass; count = c + 1 } } }.each(&:join)\nputs count",
"o": "8000",
"tip": "The read-modify-write isn't protected, so increments are lost. Wrap it in a Mutex.",
"fix": "count = 0\nlock = Mutex.new\n8.times.map { Thread.new { 1000.times { lock.synchronize { c = count; Thread.pass; count = c + 1 } } } }.each(&:join)\nputs count"
}
]
});
