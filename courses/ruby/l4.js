/* generated from course-src/ruby/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Errors, robustness and types",
"blurb": "Making failure explicit: raise and rescue with else and ensure, the exception hierarchy and why to rescue StandardError, custom exception classes with data and automatic causes, retry with limits and block-based cleanup, conversion protocols and type checks, and nil-safe code with result objects, ending with a payment processor.",
"lessons": [
{
"t": "Raising and rescuing",
"m": 14,
"b": "<p>When a method can't do its job, it <strong>raises</strong> an exception; the nearest matching <code>rescue</code> handles it, anywhere up the call stack:</p>\n<pre><code>def parse_qty(text)\n  q = Integer(text, 10, exception: false)\n  raise ArgumentError, \"bad quantity #{text.inspect}\" unless q&amp;.between?(1, 99)\n  q\nend\n\nbegin\n  qty = parse_qty(input)\n  puts \"ok #{qty}\"\nrescue ArgumentError =&gt; e\n  puts \"error: #{e.message}\"\nelse\n  puts \"runs only if nothing was raised\"\nensure\n  puts \"always runs (cleanup)\"\nend\n\ndef safe_total(text)            # a method body can rescue directly, without begin\n  parse_qty(text) * 349\nrescue ArgumentError\n  0\nend</code></pre>\n<ul><li>Uncaught exceptions stop the program and print a message with a backtrace.</li><li><code>raise</code> alone inside <code>rescue</code> re-raises the current exception.</li><li>Blocks (<code>do ... end</code>) can have <code>rescue</code> clauses too (Ruby 2.6+).</li><li>Rescue where you can do something useful; don't wrap everything.</li></ul>",
"ex": "def parse_qty(text)\n  q = Integer(text, 10, exception: false)\n  raise ArgumentError, \"bad quantity #{text.inspect}\" unless q&.between?(1, 99)\n  q\nend\n\ndef line_total(text, unit) = parse_qty(text) * unit\n\n%w[3 0 two 12].each do |input|\n  begin\n    total = line_total(input, 349)\n  rescue ArgumentError => e\n    puts \"error: #{e.message}\"\n  else\n    puts \"ok #{total}\"\n  ensure\n    print \"\"\n  end\nend\n\ndef safe_total(text)\n  parse_qty(text) * 349\nrescue ArgumentError\n  0\nend\nputs safe_total(\"2\"), safe_total(\"x\")\n[1, 0].each do |d|\n  puts 10 / d\nrescue ZeroDivisionError => e\n  puts \"rescued in a block: #{e.message}\"\nend",
"task": "<p>Write <code>parse_price(text)</code> accepting <code>\"4.29\"</code> or <code>\"$4.29\"</code> (regex <code>/\\A\\$?(\\d+)\\.(\\d{2})\\z/</code>), returning cents or raising <code>ArgumentError, \"bad price \\\"#{text}\\\"\"</code>; and <code>parse_line(line)</code> splitting <code>\"SKU,price\"</code> and raising <code>ArgumentError, \"expected 2 fields, got N\"</code>. For the lines in the starter print <code>OATS 349</code>, <code>TEA 450</code>, <code>error: bad price \"4.5\"</code>, <code>error: expected 2 fields, got 1</code>.</p>",
"st": "lines = [\"OATS,3.49\", \"TEA,$4.50\", \"RICE,4.5\", \"MILK\"]",
"ck": "assert((code.match(/raise\\s+ArgumentError/g) || []).length >= 2, \"Raise ArgumentError in both methods.\");\nassert(/rescue\\s+ArgumentError\\s*=>\\s*e/.test(code), \"Rescue ArgumentError => e.\");\nassert(out.trim() === \"OATS 349\\nTEA 450\\nerror: bad price \\\"4.5\\\"\\nerror: expected 2 fields, got 1\", \"Check the four lines.\");",
"h": "parts = line.split(\",\"); raise ArgumentError, \"expected 2 fields, got #{parts.size}\" unless parts.size == 2",
"s": "lines = [\"OATS,3.49\", \"TEA,$4.50\", \"RICE,4.5\", \"MILK\"]\n\ndef parse_price(text)\n  m = text.match(/\\A\\$?(\\d+)\\.(\\d{2})\\z/) or raise ArgumentError, \"bad price \\\"#{text}\\\"\"\n  m[1].to_i * 100 + m[2].to_i\nend\n\ndef parse_line(line)\n  parts = line.split(\",\")\n  raise ArgumentError, \"expected 2 fields, got #{parts.size}\" unless parts.size == 2\n  [parts[0], parse_price(parts[1])]\nend\n\nlines.each do |line|\n  sku, cents = parse_line(line)\n  puts \"#{sku} #{cents}\"\nrescue ArgumentError => e\n  puts \"error: #{e.message}\"\nend",
"deeper": "<p>Same lines and answers as the PHP lesson. <code>m = ... or raise ...</code> reads naturally: \"match, or raise\". The low-precedence <code>or</code> is what makes it work.</p>\n<p>Ruby's <code>ensure</code> is PHP's <code>finally</code> and Go's <code>defer</code>: it runs whether the block finished normally, raised, or returned early.</p>",
"terms": [
[
"raise",
"Signals an error by creating and throwing an exception."
],
[
"rescue",
"Handles matching exceptions."
],
[
"else (rescue)",
"Runs only when no exception was raised."
],
[
"ensure",
"Always runs, for cleanup."
]
],
"mistakes": [
"Rescuing everything and hiding bugs.",
"Empty rescue clauses.",
"Validating after using the value."
],
"recap": [
"raise Class, \"message\".",
"begin/rescue/else/ensure/end.",
"Method- and block-level rescue.",
"Bare raise to re-raise."
],
"qs": [
{
"q": "What's printed?",
"w": "The rest of begin is skipped.",
"p": 1,
"c": "begin\n  print \"a\"\n  raise \"x\"\n  print \"b\"\nrescue\n  print \"c\"\nend\nputs",
"a": "ac"
},
{
"q": "What's printed?",
"w": "It propagates through g.",
"p": 1,
"c": "def f = raise(ArgumentError, \"deep\")\ndef g = f + 1\nbegin\n  g\nrescue ArgumentError => e\n  puts e.message\nend",
"a": "deep"
},
{
"q": "What's printed?",
"w": "No exception: else, then ensure.",
"p": 1,
"c": "r = []\nbegin\n  x = 1\nrescue\n  r << \"rescued\"\nelse\n  r << \"else\"\nensure\n  r << \"ensure\"\nend\nputs r.join(\" \")",
"a": "else ensure"
},
{
"q": "Which clause runs whether or not an exception was raised?",
"w": "Cleanup.",
"o": [
"ensure",
"else",
"rescue"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A method-level rescue.",
"p": 1,
"c": "def h\n  Integer(\"x\")\nrescue ArgumentError\n  -1\nend\nputs h",
"a": "-1"
},
{
"q": "Where should exceptions usually be rescued?",
"w": "Handle, don't hide.",
"o": [
"Where the code can actually do something about them",
"Immediately in every method",
"Only at the very top of the program"
],
"a": 0
}
],
"exOut": "ok 1047\nerror: bad quantity \"0\"\nerror: bad quantity \"two\"\nok 4188\n698\n0\n10\nrescued in a block: divided by 0"
},
{
"t": "The exception hierarchy",
"m": 14,
"b": "<p>Ruby's exceptions form a class tree:</p>\n<pre><code>Exception\n├── NoMemoryError, ScriptError (SyntaxError, LoadError), SignalException (Interrupt), SystemExit\n└── StandardError                  ← what a bare rescue catches; what YOUR errors should extend\n    ├── ArgumentError, TypeError, NameError → NoMethodError\n    ├── ZeroDivisionError (via ArithmeticError... it's under StandardError)\n    ├── IndexError → KeyError, StopIteration\n    ├── RuntimeError                (raise \"message\" with no class)\n    ├── FrozenError, RangeError, IOError → EOFError, SystemCallError → Errno::ENOENT ...\n    └── JSON::ParserError, ...</code></pre>\n<ul><li>A bare <code>rescue</code> (or <code>rescue =&gt; e</code>) catches <code>StandardError</code> and its subclasses.</li><li><strong>Never <code>rescue Exception</code></strong>: it also catches Ctrl-C (<code>Interrupt</code>), <code>exit</code> (<code>SystemExit</code>) and syntax errors in required files, making programs impossible to stop.</li><li>List several classes in one clause: <code>rescue KeyError, IndexError =&gt; e</code>. Order clauses from specific to general.</li><li><code>e.class</code>, <code>e.message</code>, <code>e.backtrace</code>, <code>e.full_message</code>.</li></ul>",
"ex": "def risky(kind)\n  case kind\n  when 1 then 10 / 0\n  when 2 then { a: 1 }.fetch(:b)\n  when 3 then nil.upcase\n  when 4 then Integer(\"x\")\n  when 5 then raise \"plain message\"\n  else 42\n  end\nend\n\n(0..5).each do |k|\n  puts \"result #{risky(k)}\"\nrescue KeyError, IndexError => e\n  puts \"lookup error (#{e.class})\"\nrescue ZeroDivisionError, ArgumentError => e\n  puts \"bad input (#{e.class})\"\nrescue => e\n  puts \"other StandardError (#{e.class})\"\nend\nputs KeyError.ancestors.take_while { |c| c != Object }.join(\" < \")\nputs Interrupt.ancestors.include?(StandardError), SystemExit.ancestors.include?(StandardError)",
"task": "<p>Write <code>percent_of(part, whole)</code> returning <code>part * 100 / whole</code> (which raises <code>ZeroDivisionError</code> when whole is 0) and raising <code>RangeError, \"part exceeds whole\"</code> when part &gt; whole (and whole isn't 0). For the pairs in the starter, rescue <code>RangeError</code> and <code>ZeroDivisionError</code> in one clause printing <code>error: ClassName</code>, and count attempts in <code>ensure</code>. Print <code>40</code>, <code>error: RangeError</code>, <code>error: ZeroDivisionError</code>, <code>100</code>, <code>4 attempts</code>.</p>",
"st": "pairs = [[4, 10], [12, 10], [3, 0], [7, 7]]",
"ck": "assert(/rescue\\s+\\w+\\s*,\\s*\\w+\\s*=>/.test(code), \"Rescue two classes in one clause.\");\nassert(/ensure/.test(code), \"Count attempts in ensure.\");\nassert(out.trim() === \"40\\nerror: RangeError\\nerror: ZeroDivisionError\\n100\\n4 attempts\", \"Check the five lines.\");",
"h": "pairs.each do |part, whole| puts percent_of(part, whole) rescue RangeError, ZeroDivisionError => e ... ensure attempts += 1 end",
"s": "pairs = [[4, 10], [12, 10], [3, 0], [7, 7]]\n\ndef percent_of(part, whole)\n  raise RangeError, \"part exceeds whole\" if !whole.zero? && part > whole\n  part * 100 / whole\nend\n\nattempts = 0\npairs.each do |part, whole|\n  puts percent_of(part, whole)\nrescue RangeError, ZeroDivisionError => e\n  puts \"error: #{e.class}\"\nensure\n  attempts += 1\nend\nputs \"#{attempts} attempts\"",
"deeper": "<p>The <code>StandardError</code> boundary is Ruby's version of the Java/PHP split between exceptions and errors: things a program might reasonably handle are under StandardError; signals, exits and broken code are not. Defining your errors as <code>class MyError &lt; StandardError</code> (never <code>&lt; Exception</code>) keeps them catchable by a plain <code>rescue</code>.</p>\n<p>Integer division by zero raises; float division by zero doesn't (<code>1.0 / 0</code> is <code>Infinity</code>), one more reason to keep money in integers.</p>",
"terms": [
[
"StandardError",
"The base class for errors programs should handle."
],
[
"bare rescue",
"Catches StandardError and subclasses."
],
[
"Exception",
"The root class, including signals and exits."
],
[
"multi-class rescue",
"rescue A, B => e."
]
],
"mistakes": [
"rescue Exception.",
"Custom errors inheriting from Exception.",
"General rescue clauses before specific ones."
],
"recap": [
"Exception > StandardError > your errors.",
"rescue A, B => e.",
"Specific first.",
"Never rescue Exception."
],
"qs": [
{
"q": "What's printed?",
"w": "Array#fetch raises IndexError.",
"p": 1,
"c": "begin\n  [].fetch(5)\nrescue IndexError => e\n  puts e.class\nend",
"a": "IndexError"
},
{
"q": "What's printed?",
"w": "KeyError is a subclass of IndexError.",
"p": 1,
"c": "begin\n  {}.fetch(:k)\nrescue IndexError => e\n  puts e.class\nend",
"a": "KeyError"
},
{
"q": "Does a bare rescue catch Interrupt (Ctrl-C)?",
"w": "That's why you shouldn't rescue Exception.",
"o": [
"No, Interrupt isn't a StandardError",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "raise with only a message.",
"p": 1,
"c": "begin\n  raise \"oops\"\nrescue => e\n  puts e.class\nend",
"a": "RuntimeError"
},
{
"q": "What's printed?",
"w": "Float division doesn't raise.",
"p": 1,
"c": "puts 1.0 / 0",
"a": "Infinity"
},
{
"q": "Which class should your own exceptions inherit from?",
"w": "Catchable by plain rescue.",
"o": [
"StandardError (or a subclass)",
"Exception",
"Object"
],
"a": 0
}
],
"exOut": "result 42\nbad input (ZeroDivisionError)\nlookup error (KeyError)\nother StandardError (NoMethodError)\nbad input (ArgumentError)\nother StandardError (RuntimeError)\nDidYouMean::Correctable < KeyError < IndexError < StandardError < Exception\nfalse\nfalse"
},
{
"t": "Custom exceptions",
"m": 14,
"b": "<p>Domain-specific errors carry meaning and data:</p>\n<pre><code>class CheckoutError &lt; StandardError; end              # a family\n\nclass InsufficientStockError &lt; CheckoutError\n  attr_reader :sku, :requested, :available\n  def initialize(sku, requested, available)\n    @sku, @requested, @available = sku, requested, available\n    super(\"only #{available} of #{sku} available\")       # the message\n  end\nend\n\nclass UnknownSkuError &lt; CheckoutError\n  def initialize(sku) = super(\"unknown sku #{sku}\")\nend\n\nbegin\n  inventory.sell(\"MILK\", 3)\nrescue InsufficientStockError =&gt; e\n  offer(e.available)                   # structured data, not message parsing\nrescue CheckoutError =&gt; e              # anything else from checkout\n  ...\nend</code></pre>\n<ul><li><strong>Causes are automatic</strong>: raising inside a <code>rescue</code> sets the new exception's <code>cause</code> to the one being handled, so logs keep the root problem.</li><li>Put errors inside your module's namespace: <code>Pos::InsufficientStockError</code>.</li><li>Callers should never parse <code>message</code>; give errors attributes.</li></ul>",
"ex": "class CheckoutError < StandardError; end\n\nclass InsufficientStockError < CheckoutError\n  attr_reader :sku, :requested, :available\n\n  def initialize(sku, requested, available)\n    @sku = sku\n    @requested = requested\n    @available = available\n    super(\"only #{available} of #{sku} available\")\n  end\nend\n\nclass UnknownSkuError < CheckoutError\n  def initialize(sku) = super(\"unknown sku #{sku}\")\nend\n\nSTOCK = { \"MILK\" => 2, \"OATS\" => 10 }.freeze\n\ndef sell(sku, qty)\n  have = begin\n    STOCK.fetch(sku)\n  rescue KeyError\n    raise UnknownSkuError, sku\n  end\n  raise InsufficientStockError.new(sku, qty, have) if have < qty\n  have - qty\nend\n\n[[\"OATS\", 2], [\"MILK\", 3], [\"TEAX\", 1]].each do |sku, qty|\n  puts \"#{sku} left: #{sell(sku, qty)}\"\nrescue InsufficientStockError => e\n  puts \"#{e.message}; offer #{e.available} instead of #{e.requested}\"\nrescue CheckoutError => e\n  puts \"#{e.message} (cause: #{e.cause.class})\"\nend",
"task": "<p>Create <code>class DeliveryError &lt; StandardError</code> with two subclasses: <code>OutOfRangeError</code> (reader <code>miles</code>, message <code>format(\"address %.1f miles away, max 10\", miles)</code>) and <code>StoreClosedError</code> (reader <code>opens_at</code>, message <code>\"store closed until #{opens_at}\"</code>). Write <code>quote(miles, hour)</code> (closed before 8 or from 22; over 10 miles out of range; otherwise <code>299 + (miles * 62).round</code>). For the requests in the starter print <code>quote 609</code>, <code>closed: reopens 08:00</code> (rescuing <code>StoreClosedError</code> and using its reader) and <code>failed: address 12.5 miles away, max 10</code> (rescuing the base class).</p>",
"st": "requests = [[5.0, 14], [3.0, 6], [12.5, 12]]",
"ck": "assert(/class\\s+DeliveryError\\s*<\\s*StandardError/.test(code), \"Define DeliveryError < StandardError.\");\nassert((code.match(/<\\s*DeliveryError/g) || []).length === 2, \"Two subclasses of DeliveryError.\");\nassert(/\\.opens_at/.test(code), \"Use the opens_at reader.\");\nassert(out.trim() === \"quote 609\\nclosed: reopens 08:00\\nfailed: address 12.5 miles away, max 10\", \"Check the three lines.\");",
"h": "rescue StoreClosedError => e then puts \"closed: reopens #{e.opens_at}\"; rescue DeliveryError => e then puts \"failed: #{e.message}\"",
"s": "requests = [[5.0, 14], [3.0, 6], [12.5, 12]]\n\nclass DeliveryError < StandardError; end\n\nclass OutOfRangeError < DeliveryError\n  attr_reader :miles\n\n  def initialize(miles)\n    @miles = miles\n    super(format(\"address %.1f miles away, max 10\", miles))\n  end\nend\n\nclass StoreClosedError < DeliveryError\n  attr_reader :opens_at\n\n  def initialize(opens_at)\n    @opens_at = opens_at\n    super(\"store closed until #{opens_at}\")\n  end\nend\n\ndef quote(miles, hour)\n  raise StoreClosedError, \"08:00\" if hour < 8 || hour >= 22\n  raise OutOfRangeError, miles if miles > 10\n  299 + (miles * 62).round\nend\n\nrequests.each do |miles, hour|\n  q = quote(miles, hour)\n  puts \"quote #{q}\"\nrescue StoreClosedError => e\n  puts \"closed: reopens #{e.opens_at}\"\nrescue DeliveryError => e\n  puts \"failed: #{e.message}\"\nend",
"deeper": "<p>Same scenario and answers as the PHP lesson. <code>raise StoreClosedError, \"08:00\"</code> passes <code>\"08:00\"</code> to the class's <code>initialize</code> (Ruby calls <code>StoreClosedError.new(\"08:00\")</code>), so the custom constructor receives its data directly.</p>\n<p>The example's <code>e.cause.class</code> prints <code>KeyError</code>: <code>UnknownSkuError</code> was raised while the <code>KeyError</code> was being handled, so Ruby linked them automatically. PHP and Java need the cause passed explicitly.</p>",
"terms": [
[
"custom exception",
"A StandardError subclass for a specific failure."
],
[
"cause",
"The exception being handled when a new one was raised."
],
[
"exception family",
"A base error class callers can rescue as a group."
]
],
"mistakes": [
"Parsing e.message for data.",
"Inheriting from Exception.",
"One generic error class for everything."
],
"recap": [
"class MyError < StandardError.",
"initialize with data, super(message).",
"Families with a common base.",
"cause is automatic."
],
"qs": [
{
"q": "What's printed?",
"w": "Rescued by its parent class.",
"p": 1,
"c": "class MyErr < StandardError; end\nbegin\n  raise MyErr, \"boom\"\nrescue StandardError => e\n  puts \"#{e.class} #{e.message}\"\nend",
"a": "MyErr boom"
},
{
"q": "What's printed?",
"w": "The cause is linked automatically.",
"p": 1,
"c": "begin\n  begin\n    raise KeyError, \"low\"\n  rescue KeyError\n    raise ArgumentError, \"high\"\n  end\nrescue ArgumentError => e\n  puts e.cause.message\nend",
"a": "low"
},
{
"q": "Why give custom exceptions attr_readers?",
"w": "e.available.",
"o": [
"Callers read structured data instead of parsing the message",
"Messages can't contain numbers",
"Ruby requires them"
],
"a": 0
},
{
"q": "What does raise StoreClosedError, \"08:00\" do with \"08:00\"?",
"w": "raise Class, arg calls new(arg).",
"o": [
"Passes it to StoreClosedError.new",
"Sets it as the backtrace",
"Ignores it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A default message.",
"p": 1,
"c": "class E < StandardError\n  def initialize(msg = \"default problem\") = super\nend\nbegin\n  raise E\nrescue E => e\n  puts e.message\nend",
"a": "default problem"
},
{
"q": "What's the benefit of a base error class for a module?",
"w": "Families of errors.",
"o": [
"Callers can rescue every error from that module in one clause",
"Errors become faster",
"It prevents raising"
],
"a": 0
}
],
"exOut": "OATS left: 8\nonly 2 of MILK available; offer 2 instead of 3\nunknown sku TEAX (cause: KeyError)"
},
{
"t": "Retry, cleanup and resources",
"m": 14,
"b": "<p>Some failures are temporary (a network blip, a locked file). <code>retry</code> re-runs the <code>begin</code> block; always limit it:</p>\n<pre><code>attempts = 0\nbegin\n  attempts += 1\n  fetch_prices\nrescue TimeoutError\n  retry if attempts &lt; 3          # try again, at most 3 times\n  raise                          # give up: re-raise\nend</code></pre>\n<p>Resources (files, connections, locks) must be released even when errors happen. Ruby's idiom is a method that takes a block and uses <code>ensure</code>:</p>\n<pre><code>File.open(\"log.txt\", \"w\") { |f| f.puts \"line\" }   # closed automatically, even on errors\n\ndef with_lock(name)\n  acquire(name)\n  yield\nensure\n  release(name)                   # always, even if the block raised\nend</code></pre>\n<ul><li>Add a delay between retries (often growing: exponential backoff) in real code.</li><li>Only retry errors that might succeed next time; retrying a validation error never helps.</li><li><code>ensure</code> doesn't swallow exceptions; avoid <code>return</code> inside <code>ensure</code> (it does).</li></ul>",
"ex": "class FlakyError < StandardError; end\n\ndef flaky_fetch(log)\n  log << \"call\"\n  raise FlakyError, \"temporary\" if log.size < 3\n  \"prices loaded\"\nend\n\nlog = []\nattempts = 0\nbegin\n  attempts += 1\n  puts flaky_fetch(log)\nrescue FlakyError\n  retry if attempts < 5\n  raise\nend\nputs \"succeeded after #{attempts} attempts\"\n\ndef with_lock(name, events)\n  events << \"lock #{name}\"\n  yield\nensure\n  events << \"unlock #{name}\"\nend\n\nevents = []\nbegin\n  with_lock(\"stock\", events) { raise ArgumentError, \"bad scan\" }\nrescue ArgumentError => e\n  events << \"handled #{e.message}\"\nend\nputs events.join(\" | \")\ndef sneaky\n  raise \"lost\"\nensure\n  return \"ensure's return swallowed the error\"\nend\nputs sneaky",
"task": "<p>Write <code>fetch_with_retry(max_attempts) { ... }</code> that yields the attempt number (1, 2, ...) to the block, rescues <code>Timeout::Error</code> (built in; <code>require \"timeout\"</code>), retries up to <code>max_attempts</code>, and re-raises after the last. Test it with a block that raises <code>Timeout::Error</code> on attempts 1 and 2 and returns <code>\"ok on attempt 3\"</code> on the third: print that result. Then call it with <code>max_attempts = 2</code> and the same block, rescue the final error and print <code>gave up after 2 attempts</code>. Also write <code>with_receipt(log) { }</code> that appends <code>open</code>, yields, and appends <code>close</code> in <code>ensure</code>; call it with a block that raises, rescue, and print <code>open, close</code>.</p>",
"st": "require \"timeout\"",
"ck": "assert(/retry/.test(code), \"Use retry.\");\nassert(/ensure/.test(code), \"Close in ensure.\");\nassert(/Timeout::Error/.test(code), \"Rescue Timeout::Error.\");\nassert(out.trim() === \"ok on attempt 3\\ngave up after 2 attempts\\nopen, close\", \"Check the three lines.\");",
"h": "def fetch_with_retry(max) attempt = 0; begin attempt += 1; yield attempt; rescue Timeout::Error; retry if attempt < max; raise; end; end",
"s": "require \"timeout\"\n\ndef fetch_with_retry(max_attempts)\n  attempt = 0\n  begin\n    attempt += 1\n    yield attempt\n  rescue Timeout::Error\n    retry if attempt < max_attempts\n    raise\n  end\nend\n\nflaky = ->(n) { n < 3 ? raise(Timeout::Error, \"slow\") : \"ok on attempt #{n}\" }\nputs fetch_with_retry(5, &flaky)\nbegin\n  fetch_with_retry(2, &flaky)\nrescue Timeout::Error\n  puts \"gave up after 2 attempts\"\nend\n\ndef with_receipt(log)\n  log << \"open\"\n  yield\nensure\n  log << \"close\"\nend\n\nlog = []\nbegin\n  with_receipt(log) { raise \"printer jam\" }\nrescue RuntimeError\nend\nputs log.join(\", \")",
"deeper": "<p><code>File.open</code> with a block, <code>Mutex#synchronize</code>, <code>Dir.chdir</code> with a block and database transactions in Rails all use the same \"yield, then clean up in ensure\" pattern. It's Ruby's equivalent of C++ RAII, Go's <code>defer</code> and Python's <code>with</code>.</p>\n<p>The example's <code>sneaky</code> method shows why <code>return</code> in <code>ensure</code> is a bug: the error disappears without a trace.</p>",
"terms": [
[
"retry",
"Re-runs the begin block from a rescue clause."
],
[
"exponential backoff",
"Waiting longer between each retry."
],
[
"ensure-based cleanup",
"Releasing resources in ensure."
],
[
"block-scoped resource",
"A resource opened and closed around a yield."
]
],
"mistakes": [
"Unlimited retry loops.",
"Retrying non-temporary errors.",
"return inside ensure."
],
"recap": [
"retry if attempts < max; raise.",
"yield ... ensure cleanup.",
"File.open with a block.",
"No return in ensure."
],
"qs": [
{
"q": "What's printed?",
"w": "Two retries, then success.",
"p": 1,
"c": "n = 0\nbegin\n  n += 1\n  raise \"x\" if n < 3\n  puts n\nrescue\n  retry\nend",
"a": "3"
},
{
"q": "What's printed?",
"w": "ensure runs after the block.",
"p": 1,
"c": "def m\n  yield\nensure\n  print \"E\"\nend\nm { print \"B\" }\nputs",
"a": "BE"
},
{
"q": "What's printed?",
"w": "ensure runs before the value is used.",
"p": 1,
"c": "def f\n  return \"body\"\nensure\n  print \"cleanup \"\nend\nputs f",
"a": "cleanup body"
},
{
"q": "Why limit retries?",
"w": "Always cap attempts.",
"o": [
"An error that never clears would loop forever",
"retry is slow",
"Ruby allows only three"
],
"a": 0
},
{
"q": "What does File.open with a block guarantee?",
"w": "Block-scoped resource.",
"o": [
"The file is closed when the block ends, even if it raised",
"The file is created",
"The file is read-only"
],
"a": 0
},
{
"q": "Which errors are worth retrying?",
"w": "Retrying a bug never helps.",
"o": [
"Temporary ones like timeouts",
"Validation errors",
"NoMethodError"
],
"a": 0
}
],
"exOut": "prices loaded\nsucceeded after 3 attempts\nlock stock | unlock stock | handled bad scan\nensure's return swallowed the error"
},
{
"t": "Conversions and type checks",
"m": 12,
"b": "<p>Ruby is dynamically typed, but it has firm conventions for converting and checking values:</p>\n<table><tr><th>Form</th><th>Meaning</th></tr>\n<tr><td><code>Integer(x)</code>, <code>Float(x)</code>, <code>String(x)</code>, <code>Array(x)</code></td><td>conversion functions: strict for numbers; <code>Array(nil)</code> is <code>[]</code>, <code>Array([1])</code> is <code>[1]</code></td></tr><tr><td><code>to_s</code>, <code>to_i</code>, <code>to_a</code>, <code>to_h</code></td><td>explicit, lenient conversions (\"give me a string version\")</td></tr><tr><td><code>to_str</code>, <code>to_int</code>, <code>to_ary</code></td><td>implicit conversions: \"I really am a string\", used by <code>+</code> and friends</td></tr><tr><td><code>is_a?</code>, <code>===</code>, <code>case/when Class</code></td><td>class checks (use sparingly)</td></tr></table>\n<pre><code>def money(value)\n  case value\n  in Integer then value                      # pattern matching (Ruby 3.0+)\n  in Float then (value * 100).round\n  in /\\A\\d+\\.\\d{2}\\z/ then value.delete(\".\").to_i\n  else raise TypeError, \"can't convert #{value.class} to money\"\n  end\nend</code></pre>\n<ul><li>Raise <code>TypeError</code> for wrong types and <code>ArgumentError</code> for wrong values of the right type.</li><li><code>case ... in</code> pattern matching can destructure arrays and hashes: <code>in {sku: String =&gt; sku, qty: Integer =&gt; qty}</code>.</li><li>For checked types, Ruby has optional tools: RBS signatures (bundled with Ruby) with Steep, or Sorbet (used at Stripe and Shopify).</li></ul>",
"ex": "def money(value)\n  case value\n  in Integer then value\n  in Float then (value * 100).round\n  in /\\A\\d+\\.\\d{2}\\z/ then value.delete(\".\").to_i\n  else raise TypeError, \"can't convert #{value.class} to money\"\n  end\nend\n\n[349, 4.5, \"12.99\", \"abc\", nil].each do |v|\n  puts money(v)\nrescue TypeError => e\n  puts \"TypeError: #{e.message}\"\nend\np Array(nil), Array([1, 2]), Array(\"x\"), String(42)\norder = { sku: \"OATS\", qty: 2, note: \"door\" }\ncase order\nin { sku: String => sku, qty: Integer => qty } if qty.positive?\n  puts \"#{qty} x #{sku}\"\nend\ncase [3, \"TEA\"]\nin [Integer => n, String => s]\n  puts \"#{n} of #{s}\"\nend\nbegin\n  \"total: \" + 5\nrescue TypeError => e\n  puts \"TypeError: no implicit conversion\"\nend",
"task": "<p>Write <code>parse_quantity(q)</code> using <code>case q ... in</code>: an Integer is used as is; a String of digits (<code>/\\A\\d+\\z/</code>) is converted with <code>Integer(q, 10)</code>; anything else raises <code>TypeError, \"can't use #{q.class} as a quantity\"</code>. Then values outside 1–99 raise <code>ArgumentError, \"quantity N out of range\"</code>. For <code>[3, \"12\", 0, \"3x\", 4.5]</code> print <code>3</code>, <code>12</code>, <code>ArgumentError: quantity 0 out of range</code>, <code>TypeError: can't use String as a quantity</code>, <code>TypeError: can't use Float as a quantity</code>.</p>",
"st": "",
"ck": "assert(/case\\s+q/.test(code) && /\\bin\\s+Integer/.test(code), \"Use case q ... in Integer.\");\nassert(/raise\\s+TypeError/.test(code) && /raise\\s+ArgumentError/.test(code), \"Raise TypeError and ArgumentError.\");\nassert(out.trim() === \"3\\n12\\nArgumentError: quantity 0 out of range\\nTypeError: can't use String as a quantity\\nTypeError: can't use Float as a quantity\", \"Check the five lines.\");",
"h": "rescue TypeError, ArgumentError => e then puts \"#{e.class}: #{e.message}\"",
"s": "def parse_quantity(q)\n  n = case q\n      in Integer then q\n      in /\\A\\d+\\z/ then Integer(q, 10)\n      else raise TypeError, \"can't use #{q.class} as a quantity\"\n      end\n  raise ArgumentError, \"quantity #{n} out of range\" unless (1..99).cover?(n)\n  n\nend\n\n[3, \"12\", 0, \"3x\", 4.5].each do |q|\n  puts parse_quantity(q)\nrescue TypeError, ArgumentError => e\n  puts \"#{e.class}: #{e.message}\"\nend",
"deeper": "<p>The <code>/\\A\\d+\\z/</code> pattern in a <code>case ... in</code> uses <code>===</code>, which for a regex only matches Strings, so a String like <code>\"3x\"</code> falls to <code>else</code> and the error names its class. The TypeError/ArgumentError split tells callers whether they passed the wrong kind of thing or a bad value.</p>\n<p><code>\"total: \" + 5</code> fails because <code>+</code> asks for an implicit conversion (<code>to_str</code>), which Integer doesn't have; Ruby refuses to guess, unlike PHP and JavaScript.</p>",
"terms": [
[
"conversion function",
"Integer(), Float(), Array() and friends."
],
[
"implicit conversion",
"to_str, to_ary: \"this object really is a String/Array\"."
],
[
"pattern matching",
"case/in with types, arrays and hashes."
],
[
"TypeError",
"Raised for a value of the wrong type."
]
],
"mistakes": [
"to_i on input that must be valid.",
"is_a? checks everywhere instead of duck typing.",
"ArgumentError and TypeError used interchangeably."
],
"recap": [
"Integer(), Array(), String().",
"to_s explicit, to_str implicit.",
"case/in with types and patterns.",
"TypeError vs ArgumentError."
],
"qs": [
{
"q": "What's printed?",
"w": "Array(nil) is [], Array(5) is [5].",
"p": 1,
"c": "p Array(nil) + Array(5)",
"a": "[5]"
},
{
"q": "What's printed?",
"w": "The pattern binds n.",
"p": 1,
"c": "case [1, \"a\"]\nin [Integer => n, String]\n  puts n * 10\nend",
"a": "10"
},
{
"q": "What's printed?",
"w": "Ruby won't convert 1 to a String implicitly.",
"p": 1,
"c": "begin\n  \"a\" + 1\nrescue TypeError\n  puts \"no implicit conversion\"\nend",
"a": "no implicit conversion"
},
{
"q": "Which error suits \"the right type but an invalid value\"?",
"w": "TypeError is for the wrong type.",
"o": [
"ArgumentError",
"TypeError",
"NameError"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Hash pattern.",
"p": 1,
"c": "v = { qty: 3 }\ncase v\nin { qty: Integer => q } then puts q + 1\nend",
"a": "4"
},
{
"q": "Which optional type checkers exist for Ruby?",
"w": "Both widely used.",
"o": [
"RBS with Steep, and Sorbet",
"TypeScript",
"mypy"
],
"a": 0
}
],
"exOut": "349\n450\n1299\nTypeError: can't convert String to money\nTypeError: can't convert NilClass to money\n[]\n[1, 2]\n[\"x\"]\n\"42\"\n2 x OATS\n3 of TEA\nTypeError: no implicit conversion"
},
{
"t": "nil safety and result objects",
"m": 12,
"b": "<p>\"undefined method for nil\" is Ruby's most common error. Make nil deliberate:</p>\n<pre><code>order&amp;.customer&amp;.address&amp;.city           # safe navigation: nil if any link is nil\norder.dig(:customer, :address, :city)        # for hashes and arrays\nconfig.fetch(:tax_bp)                       # raises KeyError if missing: fail fast\nconfig.fetch(:zone, \"east\")                 # explicit default\nname = input&amp;.strip.then { |s| s.empty? ? nil : s }   # then: chain a transformation\ndrivers.find { ... } or raise ...           # nil means not found</code></pre>\n<p>For outcomes that fail <em>normally</em>, return a <strong>result object</strong> instead of raising:</p>\n<pre><code>CouponResult = Data.define(:ok, :discount, :reason) do\n  def self.applied(discount) = new(ok: true, discount:, reason: nil)   # shorthand: discount: means discount: discount\n  def self.rejected(reason) = new(ok: false, discount: 0, reason:)\nend</code></pre>\n<ul><li>Exceptions for situations that shouldn't happen in a correct flow; result objects or nil for expected outcomes the caller must branch on.</li><li>Guard clauses (<code>return \"...\" unless driver</code>) keep the main path flat.</li><li><code>key:</code> with no value (Ruby 3.1) means <code>key: key</code>.</li></ul>",
"ex": "Address = Struct.new(:city)\nCustomer = Struct.new(:name, :address)\nCouponResult = Data.define(:ok, :discount, :reason) do\n  def self.applied(discount) = new(ok: true, discount:, reason: nil)\n  def self.rejected(reason) = new(ok: false, discount: 0, reason:)\nend\n\ndef apply_coupon(code, subtotal)\n  case code\n  when \"FIVEOFF\" then subtotal >= 2500 ? CouponResult.applied(500) : CouponResult.rejected(\"minimum $25.00\")\n  when \"SAVE10\" then CouponResult.applied((subtotal + 5) / 10)\n  else CouponResult.rejected(\"unknown code #{code}\")\n  end\nend\n\n[Customer.new(\"Nigel\", Address.new(\"Fresno\")), Customer.new(\"Ana\", nil), nil].each do |c|\n  puts \"#{c&.address&.city || \"no city\"} / #{c&.name || \"guest\"}\"\nend\n[[\"FIVEOFF\", 3396], [\"FIVEOFF\", 1686], [\"SAVE10\", 1686], [\"BOGUS\", 100]].each do |code, sub|\n  r = apply_coupon(code, sub)\n  puts \"#{code}: #{r.ok ? \"-#{r.discount}\" : \"rejected (#{r.reason})\"}\"\nend\nconfig = { tax_bp: 725 }\nputs config.fetch(:zone, \"east\"), \" padded \".then { _1.strip.upcase }",
"task": "<p>Write <code>find_driver(drivers, id)</code> returning the driver hash or nil, and <code>assign(drivers, id, order)</code> with guard clauses: unknown driver → <code>\"no driver #{id}\"</code>; <code>active: false</code> → <code>\"#{name} is off shift\"</code>; already 3 orders → <code>\"#{name} is full\"</code>; otherwise <code>\"#{order} -&gt; #{name}\"</code>. Then print the vehicle of driver d2 with <code>vehicle_of(\"d2\")&amp;.kind || \"on foot\"</code> using the starter's <code>vehicle_of</code>. Expected: <code>ord-7 -&gt; Ana</code>, <code>Ben is off shift</code>, <code>Cy is full</code>, <code>no driver d9</code>, <code>on foot</code>.</p>",
"st": "Vehicle = Data.define(:kind)\ndef vehicle_of(id) = id == \"d1\" ? Vehicle.new(kind: \"van\") : nil\n\nDRIVERS = {\n  \"d1\" => { name: \"Ana\", active: true, orders: 1 },\n  \"d2\" => { name: \"Ben\", active: false, orders: 0 },\n  \"d3\" => { name: \"Cy\", active: true, orders: 3 },\n}.freeze",
"ck": "assert(/&\\./.test(code), \"Use safe navigation &.\");\nassert(/return\\s+\"no driver/.test(code), \"Use a guard clause for the unknown driver.\");\nassert(out.trim() === \"ord-7 -> Ana\\nBen is off shift\\nCy is full\\nno driver d9\\non foot\", \"Check the five lines.\");",
"h": "return \"no driver #{id}\" unless (d = find_driver(drivers, id))",
"s": "Vehicle = Data.define(:kind)\ndef vehicle_of(id) = id == \"d1\" ? Vehicle.new(kind: \"van\") : nil\n\nDRIVERS = {\n  \"d1\" => { name: \"Ana\", active: true, orders: 1 },\n  \"d2\" => { name: \"Ben\", active: false, orders: 0 },\n  \"d3\" => { name: \"Cy\", active: true, orders: 3 },\n}.freeze\n\ndef find_driver(drivers, id) = drivers[id]\n\ndef assign(drivers, id, order)\n  d = find_driver(drivers, id)\n  return \"no driver #{id}\" unless d\n  return \"#{d[:name]} is off shift\" unless d[:active]\n  return \"#{d[:name]} is full\" if d[:orders] >= 3\n  \"#{order} -> #{d[:name]}\"\nend\n\n[[\"d1\", \"ord-7\"], [\"d2\", \"ord-8\"], [\"d3\", \"ord-9\"], [\"d9\", \"ord-10\"]].each do |id, order|\n  puts assign(DRIVERS, id, order)\nend\nputs vehicle_of(\"d2\")&.kind || \"on foot\"",
"deeper": "<p>Same rules and answers as the PHP lesson. Ruby's safe navigation <code>&amp;.</code> is PHP's <code>?-&gt;</code> and Kotlin's <code>?.</code>; Ruby's version only skips the call when the receiver is <code>nil</code> (not <code>false</code>).</p>\n<p>The result object's private-looking shape (only the two class methods create it) guarantees each result is either applied with a discount or rejected with a reason, never a confusing mix.</p>",
"terms": [
[
"safe navigation (&.)",
"Calls a method only when the receiver isn't nil."
],
[
"guard clause",
"An early return for an edge case."
],
[
"result object",
"A return value describing success or a reason for failure."
],
[
"then",
"Passes a value to a block and returns the block's result."
]
],
"mistakes": [
"Calling methods on possibly-nil values.",
"Exceptions for routine outcomes.",
"Deeply nested ifs instead of guard clauses."
],
"recap": [
"&., dig, fetch.",
"nil for \"not found\"; result objects for expected failures.",
"Guard clauses.",
"Data for results."
],
"qs": [
{
"q": "What's printed?",
"w": "The call is skipped.",
"p": 1,
"c": "x = nil\nputs x&.length.inspect",
"a": "nil"
},
{
"q": "What's printed?",
"w": "dig stops at nil.",
"p": 1,
"c": "h = { a: { b: nil } }\np h.dig(:a, :b, :c)",
"a": "nil"
},
{
"q": "When is a result object usually better than raising?",
"w": "Exceptions for the exceptional.",
"o": [
"For expected outcomes the caller must handle, like a rejected coupon",
"For database outages",
"For bugs"
],
"a": 0
},
{
"q": "What's printed?",
"w": "then passes 5 to the block.",
"p": 1,
"c": "puts 5.then { _1 * 2 }",
"a": "10"
},
{
"q": "What's printed?",
"w": "0 isn't nil.",
"p": 1,
"c": "def f(x)\n  return \"missing\" if x.nil?\n  \"got #{x}\"\nend\nputs \"#{f(nil)} / #{f(0)}\"",
"a": "missing / got 0"
},
{
"q": "What does Hash#fetch(:k) do when :k is missing?",
"w": "Fail fast.",
"o": [
"Raises KeyError",
"Returns nil",
"Returns false"
],
"a": 0
}
],
"exOut": "Fresno / Nigel\nno city / Ana\nno city / guest\nFIVEOFF: -500\nFIVEOFF: rejected (minimum $25.00)\nSAVE10: -169\nBOGUS: rejected (unknown code BOGUS)\neast\nPADDED"
},
{
"t": "Level project: a payment processor",
"m": 40,
"project": true,
"b": "<p>The checkout payment processor from the Go and PHP courses, in Ruby. Payment methods share a duck-typed interface: <code>name</code> and <code>charge(cents)</code> returning a reference. Requirements:</p>\n<ul><li><code>GiftCard</code> (a balance; charges what it can and raises <code>InsufficientFundsError</code> with readers <code>charged</code>, <code>remaining</code>, <code>ref</code>), <code>Card</code> (raises <code>CardDeclinedError</code> with readers <code>reason</code> and <code>retryable?</code>: numbers ending 0000 are \"stolen\", charges over $500 a retryable \"limit\"; also has <code>refund(ref)</code>) and <code>Cash</code>.</li><li>Errors extend <code>PaymentError &lt; StandardError</code>; <code>PaymentFailedError</code> is raised when methods run out (raise it inside a <code>rescue</code> or pass <code>cause:</code> so it links the last decline).</li><li><code>pay(total, methods)</code> returns a <code>Receipt</code> (payments and notes, <code>to_s</code>): partial gift card charges continue with the next method; a non-retryable decline skips remaining cards but not other methods.</li><li>Void order 1 by refunding payments whose method <code>respond_to?(:refund)</code>.</li></ul>\n<pre><code>order 1: gift card $20.00, card 4417 $42.50\norder 2: cash $35.00 (card 0000 declined: stolen)\norder 3: failed: pay: card 4417 declined: limit (retryable): no payment methods left, $700.00 owed\nvoid order 1: refunded ch-4417-4250</code></pre>",
"ex": "class InsufficientFundsError < StandardError\n  attr_reader :charged, :remaining\n\n  def initialize(charged, remaining)\n    @charged = charged\n    @remaining = remaining\n    super(\"charged #{charged}, #{remaining} remaining\")\n  end\nend\n\nbegin\n  raise InsufficientFundsError.new(2000, 4250)\nrescue InsufficientFundsError => e\n  puts \"#{e.charged} #{e.remaining} | #{e.message}\"\nend",
"task": "<p>Implement the processor and the demo: order 1 pays 6250 with a $20 gift card then card 4111111111114417; order 2 pays 3500 with card 4000000000000000 then cash; order 3 pays 70000 with card 4417 only; then void order 1.</p>",
"st": "",
"ck": "assert(/class\\s+PaymentError\\s*<\\s*StandardError/.test(code), \"Define PaymentError < StandardError.\");\nassert(/respond_to\\?\\(\\s*:refund\\s*\\)/.test(code), \"Find refundable methods with respond_to?(:refund).\");\nassert(out.trim() === \"order 1: gift card $20.00, card 4417 $42.50\\norder 2: cash $35.00 (card 0000 declined: stolen)\\norder 3: failed: pay: card 4417 declined: limit (retryable): no payment methods left, $700.00 owed\\nvoid order 1: refunded ch-4417-4250\", \"Check the four lines.\");",
"h": "rescue CardDeclinedError => e then last = e; receipt.notes << \"#{m.name} #{e.message}\"; cards_blocked = true unless e.retryable?",
"s": "def money(c) = format(\"$%d.%02d\", *c.divmod(100))\n\nclass PaymentError < StandardError; end\n\nclass InsufficientFundsError < PaymentError\n  attr_reader :charged, :remaining, :ref\n\n  def initialize(charged, remaining, ref)\n    @charged = charged\n    @remaining = remaining\n    @ref = ref\n    super(\"charged #{money(charged)}, #{money(remaining)} remaining\")\n  end\nend\n\nclass CardDeclinedError < PaymentError\n  attr_reader :reason\n\n  def initialize(reason, retryable: false)\n    @reason = reason\n    @retryable = retryable\n    super(\"declined: #{reason}#{retryable ? \" (retryable)\" : \"\"}\")\n  end\n\n  def retryable? = @retryable\nend\n\nclass PaymentFailedError < PaymentError; end\n\nclass GiftCard\n  def initialize(balance) = @balance = balance\n  def name = \"gift card\"\n\n  def charge(cents)\n    if @balance >= cents\n      @balance -= cents\n      return \"gc\"\n    end\n    charged = @balance\n    @balance = 0\n    raise InsufficientFundsError.new(charged, cents - charged, \"gc\")\n  end\nend\n\nclass Card\n  def initialize(number) = @number = number\n  def last4 = @number[-4..]\n  def name = \"card #{last4}\"\n\n  def charge(cents)\n    raise CardDeclinedError.new(\"stolen\") if @number.end_with?(\"0000\")\n    raise CardDeclinedError.new(\"limit\", retryable: true) if cents > 50_000\n    \"ch-#{last4}-#{cents}\"\n  end\n\n  def refund(ref) = \"refunded #{ref}\"\nend\n\nclass Cash\n  def name = \"cash\"\n  def charge(_cents) = \"cash\"\nend\n\nPayment = Data.define(:method, :cents, :ref)\n\nclass Receipt\n  attr_reader :payments, :notes\n\n  def initialize\n    @payments = []\n    @notes = []\n  end\n\n  def to_s\n    s = payments.map { |p| \"#{p.method.name} #{money(p.cents)}\" }.join(\", \")\n    notes.empty? ? s : \"#{s} (#{notes.join(\"; \")})\"\n  end\nend\n\ndef pay(total, methods)\n  receipt = Receipt.new\n  remaining = total\n  cards_blocked = false\n  last = nil\n  methods.each do |m|\n    break if remaining.zero?\n    next if m.is_a?(Card) && cards_blocked\n    begin\n      ref = m.charge(remaining)\n      receipt.payments << Payment.new(m, remaining, ref)\n      remaining = 0\n    rescue InsufficientFundsError => e\n      receipt.payments << Payment.new(m, e.charged, e.ref)\n      remaining = e.remaining\n    rescue CardDeclinedError => e\n      last = e\n      receipt.notes << \"#{m.name} #{e.message}\"\n      cards_blocked = true unless e.retryable?\n    end\n  end\n  if remaining.positive?\n    prefix = last ? \"pay: #{receipt.notes.last}: \" : \"pay: \"\n    raise PaymentFailedError.new(\"#{prefix}no payment methods left, #{money(remaining)} owed\"), cause: last\n  end\n  receipt\nend\n\ncard = Card.new(\"4111111111114417\")\nr1 = pay(6250, [GiftCard.new(2000), card])\nputs \"order 1: #{r1}\"\nr2 = pay(3500, [Card.new(\"4000000000000000\"), Cash.new])\nputs \"order 2: #{r2}\"\nbegin\n  pay(70_000, [card])\nrescue PaymentFailedError => e\n  puts \"order 3: failed: #{e.message}\"\nend\nr1.payments.each do |p|\n  puts \"void order 1: #{p.method.refund(p.ref)}\" if p.method.respond_to?(:refund)\nend",
"deeper": "<p>Same orders, same four lines as the Go and PHP versions. Ruby's version needs no interface declarations at all: <code>pay</code> calls <code>name</code> and <code>charge</code>, and voiding asks <code>respond_to?(:refund)</code>. The one class check (<code>m.is_a?(Card)</code>) encodes a business rule (\"block cards after a stolen-card decline\"), which is the legitimate use of class checks.</p>\n<p><code>raise ..., cause: last</code> sets the cause explicitly, because the failure is raised after the <code>rescue</code> blocks have finished.</p>",
"terms": [
[
"duck-typed interface",
"The methods code calls, shared by unrelated classes."
],
[
"cause:",
"Explicitly links an exception to an earlier one."
],
[
"exception carrying data",
"An error with readers for its details."
]
],
"mistakes": [
"Rescuing PaymentError before its subclasses.",
"Forgetting to skip cards after a stolen-card decline.",
"Losing the decline when raising PaymentFailedError."
],
"recap": [
"Duck typing for payment methods.",
"Custom errors with readers.",
"cause: for links.",
"respond_to? for optional refunds."
],
"mac": "<p>On your Mac, add a <code>StoreCredit</code> method (with <code>refund</code>), and retry a retryable decline once for half the amount using <code>retry</code> with an attempt counter.</p>",
"qs": [
{
"q": "How much does the gift card cover in order 1?",
"w": "Its whole balance.",
"a": "$20.00"
},
{
"q": "Why does order 2 succeed with cash?",
"w": "Cards blocked; cash continues.",
"o": [
"A non-retryable decline only blocks further cards",
"Cash is always tried first",
"The stolen card is retried"
],
"a": 0
},
{
"q": "How does the void step find refundable payments?",
"w": "Duck typing.",
"o": [
"respond_to?(:refund)",
"is_a?(Refundable)",
"By rescuing NoMethodError"
],
"a": 0
},
{
"q": "What would e.cause.class be for order 3's error?",
"w": "Linked with cause:.",
"o": [
"CardDeclinedError",
"NilClass",
"InsufficientFundsError"
],
"a": 0
},
{
"q": "Which exception's message starts with \"pay:\"?",
"w": "Raised when methods run out.",
"o": [
"PaymentFailedError",
"CardDeclinedError",
"InsufficientFundsError"
],
"a": 0
},
{
"q": "How many cents does order 3 still owe?",
"w": "Nothing was charged.",
"a": "70000"
}
],
"exOut": "2000 4250 | charged 2000, 4250 remaining"
}
],
"predict": [
{
"c": "begin\n  raise KeyError, \"k\"\nrescue IndexError => e\n  puts e.class\nend",
"o": [
"KeyError",
"IndexError"
],
"a": "KeyError",
"why": "The real class is KeyError."
},
{
"c": "def f\n  yield\nrescue ArgumentError\n  \"rescued\"\nend\nputs f { raise ArgumentError }",
"o": [
"rescued",
"An error"
],
"a": "rescued",
"why": "The method's rescue catches the block's error."
},
{
"c": "x = begin\n  Integer(\"9\")\nrescue\n  0\nend\nputs x + 1",
"o": [
"10",
"1"
],
"a": "10",
"why": "begin/end returns a value."
},
{
"c": "n = 0\nbegin\n  n += 1\n  raise if n < 2\nrescue\n  retry\nensure\n  print \"E\"\nend\nputs n",
"o": [
"E2",
"EE2"
],
"a": "E2",
"why": "ensure runs once, after the final attempt."
},
{
"c": "puts [1, nil, 3].sum { _1.to_i }",
"o": [
"4",
"An error"
],
"a": "4",
"why": "nil.to_i is 0."
},
{
"c": "r = nil\nputs r&.total.to_i",
"o": [
"0",
"An error"
],
"a": "0",
"why": "nil&.total is nil, and nil.to_i is 0."
},
{
"c": "case 5.0\nin Integer then puts \"int\"\nin Float then puts \"float\"\nend",
"o": [
"float",
"int"
],
"a": "float",
"why": "5.0 is a Float."
},
{
"c": "puts (Integer(\"x\") rescue \"fallback\")",
"o": [
"fallback",
"An error"
],
"a": "fallback",
"why": "A rescue modifier."
},
{
"c": "class E < StandardError; end\nputs E.new.message",
"o": [
"E",
"(empty)"
],
"a": "E",
"why": "The default message is the class name."
},
{
"c": "puts({ a: 1 }.fetch(:b) { |k| \"no #{k}\" })",
"o": [
"no b",
"An error"
],
"a": "no b",
"why": "fetch with a block computes a default."
}
],
"bugs": [
{
"c": "def parse_qty(text)\n  q = Integer(text, 10, exception: false)\n  ArgumentError.new(\"bad quantity\") if q.nil?\n  q\nend\n\nbegin\n  puts parse_qty(\"two\") * 2\nrescue ArgumentError => e\n  puts e.message\nend",
"o": "bad quantity",
"tip": "The exception is created but never raised, so nil reaches * (NoMethodError). Use raise.",
"fix": "def parse_qty(text)\n  q = Integer(text, 10, exception: false)\n  raise ArgumentError, \"bad quantity\" if q.nil?\n  q\nend\n\nbegin\n  puts parse_qty(\"two\") * 2\nrescue ArgumentError => e\n  puts e.message\nend"
},
{
"c": "begin\n  raise ArgumentError, \"bad sku\"\nrescue StandardError => e\n  puts \"general: #{e.message}\"\nrescue ArgumentError => e\n  puts \"invalid: #{e.message}\"\nend",
"o": "invalid: bad sku",
"tip": "The general clause comes first and matches everything. Put the specific class first.",
"fix": "begin\n  raise ArgumentError, \"bad sku\"\nrescue ArgumentError => e\n  puts \"invalid: #{e.message}\"\nrescue StandardError => e\n  puts \"general: #{e.message}\"\nend"
},
{
"c": "attempts = 0\nbegin\n  attempts += 1\n  Integer(\"two\")\nrescue ArgumentError\n  retry if attempts < 3\n  puts \"gave up after #{attempts} attempts\"\nend",
"o": "invalid quantity after 1 attempt",
"tip": "A bad value will never parse, so retrying just wastes attempts. Only retry temporary errors; report invalid input at once.",
"fix": "attempts = 0\nbegin\n  attempts += 1\n  Integer(\"two\")\nrescue ArgumentError\n  puts \"invalid quantity after #{attempts} attempt\"\nend"
},
{
"c": "class StockError < StandardError\n  attr_reader :available\n  def initialize(available)\n    @available = available\n  end\nend\n\nbegin\n  raise StockError.new(2)\nrescue StockError => e\n  puts \"only #{e.available}: #{e.message}\"\nend",
"o": "only 2: insufficient stock",
"tip": "initialize never calls super with a message, so the message is the class name. Pass it to super.",
"fix": "class StockError < StandardError\n  attr_reader :available\n  def initialize(available)\n    @available = available\n    super(\"insufficient stock\")\n  end\nend\n\nbegin\n  raise StockError.new(2)\nrescue StockError => e\n  puts \"only #{e.available}: #{e.message}\"\nend"
},
{
"c": "def total\n  1250 + 875\nensure\n  return 0\nend\nputs total",
"o": "2125",
"tip": "return inside ensure overrides the method's value (and would swallow errors). Remove it.",
"fix": "def total\n  1250 + 875\nend\nputs total"
},
{
"c": "Customer = Struct.new(:city)\ndef city_of(c) = c.city || \"unknown\"\nputs city_of(nil)",
"o": "unknown",
"tip": "c itself can be nil, so .city raises NoMethodError. Use safe navigation.",
"fix": "Customer = Struct.new(:city)\ndef city_of(c) = c&.city || \"unknown\"\nputs city_of(nil)"
},
{
"c": "config = { tax_bp: 725 }\nrate = config[:tax_rate] || 0\nputs \"tax on 2000: #{(2000 * rate + 5000) / 10_000}\"",
"o": "tax on 2000: 145",
"tip": "A typo in the key silently gives 0 tax. Use fetch so a missing key fails loudly, with the right key.",
"fix": "config = { tax_bp: 725 }\nrate = config.fetch(:tax_bp)\nputs \"tax on 2000: #{(2000 * rate + 5000) / 10_000}\""
},
{
"c": "puts \"total: \" + 1250",
"o": "total: 1250",
"tip": "String + Integer raises TypeError (no implicit conversion). Interpolate.",
"fix": "puts \"total: #{1250}\""
}
]
});
