/* generated from course-src/ruby/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Object-oriented Ruby",
"blurb": "Modelling with objects the Ruby way: classes with instance variables and attr accessors, encapsulation with private methods and validated constructors, inheritance with super, modules as mixins (Comparable and Enumerable), duck typing, Struct and immutable Data value objects, and equality and hashing, ending with a loyalty-points account.",
"lessons": [
{
"t": "Classes and objects",
"m": 14,
"b": "<p>A class defines what its objects know (instance variables, starting with <code>@</code>) and do (methods):</p>\n<pre><code>class Order\n  attr_reader :id, :customer        # generates id and customer getter methods\n  attr_accessor :note               # getter and setter\n\n  def initialize(id, customer)      # called by Order.new\n    @id = id\n    @customer = customer\n    @lines = []\n  end\n\n  def add(sku, qty, unit_cents)\n    @lines &lt;&lt; [sku, qty, unit_cents]\n    self                            # return self to allow chaining\n  end\n\n  def total = @lines.sum { |_, qty, unit| qty * unit }\n  def to_s = \"#{id} for #{customer}: #{total} cents\"\nend\n\norder = Order.new(\"ord-1\", \"Nigel\").add(\"OATS\", 2, 349).add(\"TEA\", 1, 450)\nputs order                           # puts calls to_s</code></pre>\n<ul><li>Instance variables are always private to the object; <code>attr_reader</code> and friends expose them through methods.</li><li><code>self</code> is the current object. Inside methods you can call other methods without <code>self.</code> (except setters: <code>self.note = \"x\"</code>).</li><li>Variables hold references: two variables can point to the same object (Level 1).</li><li>Classes are open: you can add methods to a class later, even built-in ones (use sparingly).</li></ul>",
"ex": "class Order\n  attr_reader :id, :customer\n  attr_accessor :note\n\n  def initialize(id, customer)\n    @id = id\n    @customer = customer\n    @lines = []\n  end\n\n  def add(sku, qty, unit_cents)\n    @lines << [sku, qty, unit_cents]\n    self\n  end\n\n  def line_count = @lines.length\n  def total = @lines.sum { |_, qty, unit| qty * unit }\n  def to_s = \"#{id} for #{customer}: #{line_count} lines, #{total} cents\"\nend\n\norder = Order.new(\"ord-1\", \"Nigel\").add(\"OATS\", 2, 349).add(\"TEA\", 1, 450)\nputs order\norder.note = \"leave at door\"\nputs order.note\nsame = order\nsame.add(\"RICE\", 1, 899)\nputs order.line_count\nputs order.class, order.is_a?(Order), order.respond_to?(:total), order.respond_to?(:lines)\nbegin\n  order.id = \"x\"\nrescue NoMethodError\n  puts \"no setter for id\"\nend",
"task": "<p>Write a class <code>Shift</code> with <code>attr_reader :driver, :minutes, :deliveries</code>, an <code>initialize</code> taking the three values, a <code>pay</code> method (1850 cents per hour per minute, half up: <code>(minutes * 1850 + 30) / 60</code>, plus 125 per delivery) and a <code>to_s</code> printing <code>Ana 240 min 7 deliveries $82.75</code>. Create shifts for Ana (240, 7) and Ben (150, 4) and <code>puts</code> them.</p>",
"st": "",
"ck": "assert(/class\\s+Shift/.test(code) && /attr_reader/.test(code) && /def\\s+initialize/.test(code), \"Write class Shift with attr_reader and initialize.\");\nassert(/def\\s+to_s/.test(code), \"Define to_s.\");\nassert(out.trim() === \"Ana 240 min 7 deliveries $82.75\\nBen 150 min 4 deliveries $51.25\", \"Check both lines.\");",
"h": "def to_s = format(\"%s %d min %d deliveries $%d.%02d\", driver, minutes, deliveries, *pay.divmod(100))",
"s": "class Shift\n  attr_reader :driver, :minutes, :deliveries\n\n  def initialize(driver, minutes, deliveries)\n    @driver = driver\n    @minutes = minutes\n    @deliveries = deliveries\n  end\n\n  def pay = (minutes * 1850 + 30) / 60 + deliveries * 125\n\n  def to_s = format(\"%s %d min %d deliveries $%d.%02d\", driver, minutes, deliveries, *pay.divmod(100))\nend\n\n[Shift.new(\"Ana\", 240, 7), Shift.new(\"Ben\", 150, 4)].each { |s| puts s }",
"deeper": "<p>Same task and output as the PHP and Go class lessons. In Ruby, <code>attr_reader :minutes</code> literally writes a method <code>def minutes = @minutes</code> for you: it's metaprogramming (Level 7), and it's why Ruby classes stay short.</p>\n<p><code>puts</code> calls <code>to_s</code>, string interpolation calls <code>to_s</code>, and <code>p</code> calls <code>inspect</code>. Defining <code>to_s</code> is the conventional way to make objects print nicely.</p>",
"terms": [
[
"class",
"A blueprint for objects."
],
[
"instance variable",
"An object's own data, written @name."
],
[
"attr_reader / attr_writer / attr_accessor",
"Generate getter and setter methods."
],
[
"initialize",
"The constructor called by new."
],
[
"self",
"The current object."
]
],
"mistakes": [
"Forgetting the @ (creating a local variable).",
"note = \"x\" inside a method instead of self.note = \"x\".",
"Expecting instance variables to be visible from outside."
],
"recap": [
"class, initialize, @ivars.",
"attr_reader / attr_accessor.",
"to_s for printing.",
"Objects are references."
],
"qs": [
{
"q": "What's printed?",
"w": "attr_reader exposes @n.",
"p": 1,
"c": "class C\n  def initialize = @n = 5\n  attr_reader :n\nend\nputs C.new.n",
"a": "5"
},
{
"q": "What's printed?",
"w": "puts uses to_s.",
"p": 1,
"c": "class P\n  def initialize(name) = @name = name\n  def to_s = \"P(#{@name})\"\nend\nputs P.new(\"Ana\")",
"a": "P(Ana)"
},
{
"q": "What's printed?",
"w": "Same object.",
"p": 1,
"c": "class C; attr_accessor :x; end\na = C.new\nb = a\nb.x = 9\nputs a.x",
"a": "9"
},
{
"q": "Which method does Ruby call when you write Order.new(...)?",
"w": "new allocates, then calls initialize.",
"o": [
"initialize",
"new_instance",
"constructor"
],
"a": 0
},
{
"q": "What does attr_accessor :note create?",
"w": "Two methods.",
"o": [
"A note getter and a note= setter",
"A public instance variable",
"A constant"
],
"a": 0
},
{
"q": "How do you call a setter from inside another method of the same object?",
"w": "Without self, Ruby creates a local variable.",
"o": [
"self.note = value",
"note = value",
"@note() = value"
],
"a": 0
}
],
"exOut": "ord-1 for Nigel: 2 lines, 1148 cents\nleave at door\n3\nOrder\ntrue\ntrue\nfalse\nno setter for id"
},
{
"t": "Encapsulation and invariants",
"m": 14,
"b": "<p>An object should protect its rules (invariants) so outside code can't break them:</p>\n<pre><code>class Stock\n  attr_reader :sku\n\n  def self.from_line(line)            # class method: a named constructor\n    sku, qty = line.split(\",\")\n    new(sku).tap { |s| s.receive(Integer(qty, 10)) }\n  end\n\n  def initialize(sku)\n    raise ArgumentError, \"bad sku #{sku.inspect}\" unless sku.match?(/\\A[A-Z]{2,8}\\z/)\n    @sku = sku.freeze\n    @on_hand = 0\n  end\n\n  def receive(n) = @on_hand += n\n  def sell(n)\n    raise ArgumentError, \"only #{@on_hand} on hand\" if n &gt; @on_hand\n    @on_hand -= n\n  end\n  def on_hand = @on_hand\n\n  private                             # everything below is private\n\n  def audit_log = ...\nend</code></pre>\n<ul><li><code>public</code> (default), <code>private</code> (callable only from inside, without an explicit receiver) and <code>protected</code> (callable from other instances of the same class, for comparisons).</li><li>Raising in <code>initialize</code> means an invalid object never exists. <code>raise ArgumentError, \"msg\"</code> is the convention for bad arguments (Level 4 covers exceptions fully).</li><li>Class methods are defined with <code>def self.name</code>; class-level constants hold shared configuration.</li><li><code>tap</code> yields the object to a block and returns it, handy in constructors.</li></ul>",
"ex": "class Wallet\n  attr_reader :owner\n\n  def self.with_balance(owner, cents) = new(owner).tap { |w| w.deposit(cents) }\n\n  def initialize(owner)\n    raise ArgumentError, \"owner required\" if owner.to_s.strip.empty?\n    @owner = owner.freeze\n    @cents = 0\n  end\n\n  def deposit(cents)\n    raise ArgumentError, \"deposit must be positive, got #{cents}\" unless cents.positive?\n    @cents += cents\n    log(\"deposit #{cents}\")\n  end\n\n  def balance = @cents\n\n  private\n\n  def log(event) = (@log ||= []) << event\nend\n\nw = Wallet.with_balance(\"Nigel\", 2500)\nputs \"#{w.owner} #{w.balance}\"\n[-> { w.deposit(-5) }, -> { Wallet.new(\" \") }, -> { w.log(\"hack\") }, -> { w.owner << \"!\" }].each do |attempt|\n  attempt.call\nrescue ArgumentError => e\n  puts \"invalid: #{e.message}\"\nrescue NoMethodError\n  puts \"private method can't be called from outside\"\nrescue FrozenError\n  puts \"owner is frozen\"\nend",
"task": "<p>Write class <code>Stock</code> with <code>attr_reader :sku</code> and a private <code>@on_hand</code> starting at 0. <code>initialize</code> rejects SKUs not matching <code>/\\A[A-Z]{2,8}\\z/</code> with <code>ArgumentError, \"bad sku \\\"#{sku}\\\"\"</code>. Methods: <code>receive(n)</code>, <code>sell(n)</code> (raises <code>ArgumentError, \"only N on hand\"</code> when short, changing nothing) and <code>on_hand</code>. Print <code>OATS 12</code> after receiving 20 and selling 8, then <code>error: only 12 on hand</code> for selling 15, then <code>error: bad sku \"oats\"</code>.</p>",
"st": "",
"ck": "assert(/raise\\s+ArgumentError/.test(code), \"Raise ArgumentError.\");\nassert(/rescue\\s+ArgumentError/.test(code), \"Rescue ArgumentError.\");\nassert(out.trim() === \"OATS 12\\nerror: only 12 on hand\\nerror: bad sku \\\"oats\\\"\", \"Check the three lines.\");",
"h": "raise ArgumentError, \"only #{@on_hand} on hand\" if n > @on_hand",
"s": "class Stock\n  attr_reader :sku\n\n  def initialize(sku)\n    raise ArgumentError, \"bad sku \\\"#{sku}\\\"\" unless sku.match?(/\\A[A-Z]{2,8}\\z/)\n    @sku = sku\n    @on_hand = 0\n  end\n\n  def receive(n) = @on_hand += n\n\n  def sell(n)\n    raise ArgumentError, \"only #{@on_hand} on hand\" if n > @on_hand\n    @on_hand -= n\n  end\n\n  def on_hand = @on_hand\nend\n\noats = Stock.new(\"OATS\")\noats.receive(20)\noats.sell(8)\nputs \"#{oats.sku} #{oats.on_hand}\"\nbegin\n  oats.sell(15)\nrescue ArgumentError => e\n  puts \"error: #{e.message}\"\nend\nbegin\n  Stock.new(\"oats\")\nrescue ArgumentError => e\n  puts \"error: #{e.message}\"\nend",
"deeper": "<p>Ruby's <code>private</code> is about how a method is called (no explicit receiver), not about which class you're in; and with <code>send</code> (Level 7) anything can be called. Ruby trusts programmers more than Java or C#: encapsulation is a design discipline rather than a wall.</p>\n<p>Freezing the stored strings (<code>@owner = owner.freeze</code>) stops callers mutating the object's state through a shared reference, which the example demonstrates with <code>w.owner &lt;&lt; \"!\"</code>.</p>",
"terms": [
[
"encapsulation",
"Hiding state behind methods that enforce rules."
],
[
"invariant",
"A condition always true for valid objects."
],
[
"private",
"Methods callable only without an explicit receiver."
],
[
"class method",
"def self.name, called on the class."
],
[
"named constructor",
"A class method building a validated object."
]
],
"mistakes": [
"attr_accessor on everything (anyone can break the invariants).",
"Validation outside the class.",
"Returning internal mutable arrays directly."
],
"recap": [
"private section for helpers.",
"Raise ArgumentError in initialize.",
"def self.from_x for named constructors.",
"freeze stored strings."
],
"qs": [
{
"q": "What's printed?",
"w": "Private methods work from inside.",
"p": 1,
"c": "class A\n  def hi = \"hi #{secret}\"\n  private\n  def secret = 42\nend\nputs A.new.hi",
"a": "hi 42"
},
{
"q": "What happens when outside code calls a private method?",
"w": "private method called.",
"o": [
"NoMethodError",
"It returns nil",
"It works with a warning"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A class method building an instance.",
"p": 1,
"c": "class C\n  def self.make = new.tap { |c| c.instance_variable_set(:@n, 3) }\n  attr_reader :n\nend\nputs C.make.n",
"a": "3"
},
{
"q": "How do you define a class method?",
"w": "Called as ClassName.name.",
"o": [
"def self.name",
"def class.name",
"static def name"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The message passed to raise.",
"p": 1,
"c": "begin\n  raise ArgumentError, \"bad qty\"\nrescue ArgumentError => e\n  puts e.message\nend",
"a": "bad qty"
},
{
"q": "What does raising in initialize achieve?",
"w": "Invariants from birth.",
"o": [
"No invalid object can ever be created",
"The object is created but marked invalid",
"Ruby retries the constructor"
],
"a": 0
}
],
"exOut": "Nigel 2500\ninvalid: deposit must be positive, got -5\ninvalid: owner required\nprivate method can't be called from outside\nowner is frozen"
},
{
"t": "Inheritance",
"m": 14,
"b": "<p>A class can inherit from one superclass, override methods, and call the parent's version with <code>super</code>:</p>\n<pre><code>class Discount\n  def initialize(code) = @code = code\n  def apply(cents) = raise(NotImplementedError, \"#{self.class} must implement apply\")\n  def describe(cents) = \"#{@code} saves #{cents - apply(cents)}\"   # template method\nend\n\nclass PercentOff &lt; Discount\n  def initialize(code, percent)\n    super(code)                      # call Discount#initialize\n    @percent = percent\n  end\n  def apply(cents) = cents - (cents * @percent + 50) / 100\nend\n\nclass AmountOff &lt; Discount\n  def describe(cents) = \"#{super} (min #{@minimum})\"   # bare super passes the same arguments\nend</code></pre>\n<ul><li>Ruby has single inheritance; modules (next lesson) share behaviour across unrelated classes.</li><li>Ruby has no <code>abstract</code> keyword; raise <code>NotImplementedError</code> in methods subclasses must provide.</li><li><code>super</code> with no parentheses passes the current method's arguments; <code>super()</code> passes none.</li><li><code>Class.ancestors</code> shows the lookup chain; <code>is_a?</code> respects inheritance.</li><li>Prefer shallow hierarchies and composition.</li></ul>",
"ex": "class Discount\n  def initialize(code) = @code = code\n  def apply(cents) = raise(NotImplementedError, \"#{self.class} must implement apply\")\n  def describe(cents) = \"#{@code} saves #{cents - apply(cents)}\"\nend\n\nclass PercentOff < Discount\n  def initialize(code, percent)\n    super(code)\n    @percent = percent\n  end\n\n  def apply(cents) = cents - (cents * @percent + 50) / 100\nend\n\nclass AmountOff < Discount\n  def initialize(code, off, minimum)\n    super(code)\n    @off = off\n    @minimum = minimum\n  end\n\n  def apply(cents) = cents >= @minimum ? [cents - @off, 0].max : cents\n  def describe(cents) = \"#{super} (min #{@minimum})\"\nend\n\n[PercentOff.new(\"SAVE10\", 10), AmountOff.new(\"FIVEOFF\", 500, 2500)].each do |d|\n  puts \"#{d.describe(3396)} | #{d.describe(1686)}\"\nend\nbegin\n  Discount.new(\"X\").apply(100)\nrescue NotImplementedError => e\n  puts e.message\nend\nputs PercentOff.ancestors.first(3).join(\" < \"), PercentOff.new(\"A\", 1).is_a?(Discount)",
"task": "<p>Write <code>Vehicle</code> with <code>initialize(id)</code>, an abstract <code>cost_per_mile</code> (raising <code>NotImplementedError</code>), <code>trip_cost(miles)</code> returning <code>(miles * cost_per_mile).round</code> and <code>label</code> returning <code>\"#{id}: N cents/mile\"</code>. Subclasses <code>Bike</code> (12) and <code>Van</code> (58, whose <code>trip_cost</code> adds 300 using <code>super</code>). Print <code>bike-1: 12 cents/mile, 4.5 miles = 54</code> and <code>van-2: 58 cents/mile, 4.5 miles = 561</code>.</p>",
"st": "",
"ck": "assert(/class\\s+Bike\\s*<\\s*Vehicle/.test(code) && /class\\s+Van\\s*<\\s*Vehicle/.test(code), \"Subclass Vehicle.\");\nassert(/NotImplementedError/.test(code), \"Raise NotImplementedError in the abstract method.\");\nassert(/super/.test(code), \"Van must call super.\");\nassert(out.trim() === \"bike-1: 12 cents/mile, 4.5 miles = 54\\nvan-2: 58 cents/mile, 4.5 miles = 561\", \"Check both lines.\");",
"h": "class Van < Vehicle; def cost_per_mile = 58; def trip_cost(miles) = super + 300; end",
"s": "class Vehicle\n  attr_reader :id\n\n  def initialize(id) = @id = id\n  def cost_per_mile = raise(NotImplementedError, \"#{self.class} must implement cost_per_mile\")\n  def trip_cost(miles) = (miles * cost_per_mile).round\n  def label = \"#{id}: #{cost_per_mile} cents/mile\"\nend\n\nclass Bike < Vehicle\n  def cost_per_mile = 12\nend\n\nclass Van < Vehicle\n  def cost_per_mile = 58\n  def trip_cost(miles) = super + 300\nend\n\n[Bike.new(\"bike-1\"), Van.new(\"van-2\")].each do |v|\n  puts \"#{v.label}, 4.5 miles = #{v.trip_cost(4.5)}\"\nend",
"deeper": "<p>Same vehicles and costs as the PHP lesson. <code>def trip_cost(miles) = super + 300</code> uses bare <code>super</code>, which forwards <code>miles</code> automatically: the most common form in Ruby code.</p>\n<p>4.5 × 58 = 261.0 exactly, but 4.5 × 12 = 54.0; <code>.round</code> turns the Float back into an Integer either way, keeping money in whole cents.</p>",
"terms": [
[
"inheritance",
"A subclass reusing and extending a superclass (class A < B)."
],
[
"super",
"Calls the superclass's version of the current method."
],
[
"NotImplementedError",
"Conventionally raised by abstract methods."
],
[
"ancestors",
"The method lookup chain of a class."
]
],
"mistakes": [
"Forgetting super in initialize (parent state never set).",
"super() vs super confusion.",
"Deep inheritance for code reuse."
],
"recap": [
"class Sub < Base.",
"super, super(), super(args).",
"Abstract methods raise NotImplementedError.",
"Template methods in the base class."
],
"qs": [
{
"q": "What's printed?",
"w": "super calls A#hi.",
"p": 1,
"c": "class A; def hi = \"A\"; end\nclass B < A; def hi = \"B\" + super; end\nputs B.new.hi",
"a": "BA"
},
{
"q": "How many superclasses can a Ruby class have?",
"w": "Single inheritance; modules add more.",
"a": "1"
},
{
"q": "What's printed?",
"w": "B#initialize never called super.",
"p": 1,
"c": "class A; def initialize = @x = 1; attr_reader :x; end\nclass B < A; def initialize = @y = 2; end\np B.new.x",
"a": "nil"
},
{
"q": "What does bare super (no parentheses) pass to the parent method?",
"w": "super() passes none.",
"o": [
"The same arguments the current method received",
"No arguments",
"self"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The template method calls the subclass's area.",
"p": 1,
"c": "class S; def area = raise(NotImplementedError); def twice = 2 * area; end\nclass Sq < S; def area = 9; end\nputs Sq.new.twice",
"a": "18"
},
{
"q": "Does Ruby have an abstract keyword?",
"w": "Convention, not syntax.",
"o": [
"No, abstract methods conventionally raise NotImplementedError",
"Yes"
],
"a": 0
}
],
"exOut": "SAVE10 saves 340 | SAVE10 saves 169\nFIVEOFF saves 500 (min 2500) | FIVEOFF saves 0 (min 2500)\nDiscount must implement apply\nPercentOff < Discount < Object\ntrue"
},
{
"t": "Modules and mixins",
"m": 14,
"b": "<p>A <strong>module</strong> is a bundle of methods (and constants) that can be mixed into any class with <code>include</code>. Ruby's two most famous mixins:</p>\n<pre><code>class Money\n  include Comparable                  # define &lt;=&gt;, get &lt; &lt;= == &gt; &gt;= between? clamp for free\n  attr_reader :cents\n  def initialize(cents) = @cents = cents\n  def &lt;=&gt;(other) = cents &lt;=&gt; other.cents\nend\n\nclass Route\n  include Enumerable                  # define each, get map, select, sort_by, sum, min_by... for free\n  def initialize(*stops) = @stops = stops\n  def each(&amp;) = @stops.each(&amp;)\nend\n\nmodule HasHistory                     # your own mixin\n  def history = (@history ||= [])\n  def record(event) = history &lt;&lt; event\nend</code></pre>\n<ul><li>Modules also act as <strong>namespaces</strong>: <code>module Pos; class Ticket; end; end</code> gives <code>Pos::Ticket</code>.</li><li>Module methods callable without including: <code>module Fmt; def self.money(c) = ...; end</code> → <code>Fmt.money(1250)</code>.</li><li><code>extend</code> adds a module's methods to one object (or to a class as class methods); <code>prepend</code> puts the module before the class in the lookup chain (for wrapping methods).</li><li>A mixin can rely on methods the class provides (Comparable needs <code>&lt;=&gt;</code>, Enumerable needs <code>each</code>).</li></ul>",
"ex": "class Money\n  include Comparable\n  attr_reader :cents\n\n  def initialize(cents) = @cents = cents\n  def <=>(other) = cents <=> other.cents\n  def to_s = format(\"$%d.%02d\", *cents.divmod(100))\nend\n\nclass Route\n  include Enumerable\n\n  def initialize(*stops) = @stops = stops\n  def each(&) = @stops.each(&)\nend\n\nmodule HasHistory\n  def history = (@history ||= [])\n  def record(event) = history << event\nend\n\nclass GiftCard\n  include HasHistory\n\n  def initialize(cents)\n    @cents = cents\n    record(\"issued #{Money.new(cents)}\")\n  end\n\n  def spend(c)\n    @cents -= c\n    record(\"spent #{Money.new(c)}\")\n  end\nend\n\na, b = Money.new(1250), Money.new(875)\nputs a > b, [a, b].min, Money.new(500).between?(b, a), [a, b, Money.new(300)].sort.join(\" \")\nr = Route.new(3.2, 7.5, 1.1)\nputs r.sum, r.max, r.sort.join(\",\"), r.map { |m| (m * 10).round }.join(\",\")\ncard = GiftCard.new(2500)\ncard.spend(1250)\nputs card.history.join(\", \")\nputs GiftCard.include?(HasHistory), GiftCard.ancestors.take(2).join(\" < \")",
"task": "<p>Write a class <code>Delivery</code> with <code>attr_reader :id, :minutes</code> that includes <code>Comparable</code> (ordering by minutes, then id) and a class <code>Shift</code> that includes <code>Enumerable</code> and wraps an array of deliveries with an <code>each</code>. For the deliveries in the starter, print the fastest and slowest ids with <code>min</code>/<code>max</code> (<code>fastest d3, slowest d2</code>), the ids sorted (<code>d3,d4,d1,d2</code>) and the total minutes with <code>sum(&amp;:minutes)</code> (<code>total 96</code>).</p>",
"st": "data = [[\"d1\", 22], [\"d2\", 35], [\"d3\", 18], [\"d4\", 21]]",
"ck": "assert(/include\\s+Comparable/.test(code) && /include\\s+Enumerable/.test(code), \"Include Comparable and Enumerable.\");\nassert(/def\\s+<=>/.test(code) && /def\\s+each/.test(code), \"Define <=> and each.\");\nassert(out.trim() === \"fastest d3, slowest d2\\nd3,d4,d1,d2\\ntotal 96\", \"Check the three lines.\");",
"h": "def <=>(other) = [minutes, id] <=> [other.minutes, other.id]",
"s": "data = [[\"d1\", 22], [\"d2\", 35], [\"d3\", 18], [\"d4\", 21]]\n\nclass Delivery\n  include Comparable\n  attr_reader :id, :minutes\n\n  def initialize(id, minutes)\n    @id = id\n    @minutes = minutes\n  end\n\n  def <=>(other) = [minutes, id] <=> [other.minutes, other.id]\nend\n\nclass Shift\n  include Enumerable\n\n  def initialize(deliveries) = @deliveries = deliveries\n  def each(&block) = @deliveries.each(&block)\nend\n\nshift = Shift.new(data.map { |id, m| Delivery.new(id, m) })\nputs \"fastest #{shift.min.id}, slowest #{shift.max.id}\"\nputs shift.sort.map(&:id).join(\",\")\nputs \"total #{shift.sum(&:minutes)}\"",
"deeper": "<p>Two methods (<code>&lt;=&gt;</code> and <code>each</code>) bought dozens: <code>min</code>, <code>max</code>, <code>sort</code>, <code>sum</code>, <code>between?</code>, <code>select</code>, <code>group_by</code>. This \"implement one method, get a rich interface\" design is Ruby's answer to interfaces, and it's how the standard library itself is built.</p>\n<p><code>def each(&amp;) = @stops.each(&amp;)</code> (Ruby 3.1+) forwards an anonymous block; <code>&amp;block</code> is the older, named form used in the solution.</p>",
"terms": [
[
"module",
"A container of methods and constants; can't be instantiated."
],
[
"mixin",
"A module included into a class to add behaviour."
],
[
"Comparable",
"Mixin giving comparison operators from <=>."
],
[
"Enumerable",
"Mixin giving collection methods from each."
],
[
"namespace",
"A module grouping names, as in Pos::Ticket."
]
],
"mistakes": [
"Including Comparable without defining <=>.",
"Defining each without yielding to the block.",
"Using inheritance where a mixin fits."
],
"recap": [
"module M; def m; end; end and include M.",
"Comparable + <=>.",
"Enumerable + each.",
"Modules as namespaces."
],
"qs": [
{
"q": "What's printed?",
"w": "The mixin calls the class's method.",
"p": 1,
"c": "module Hi; def hi = \"hi from #{name}\"; end\nclass P; include Hi; def name = \"P\"; end\nputs P.new.hi",
"a": "hi from P"
},
{
"q": "What's printed?",
"w": "< comes from Comparable.",
"p": 1,
"c": "class V\n  include Comparable\n  attr_reader :n\n  def initialize(n) = @n = n\n  def <=>(o) = n <=> o.n\nend\nputs V.new(3) < V.new(5)",
"a": "true"
},
{
"q": "What must a class define to include Enumerable usefully?",
"w": "Everything else is built on each.",
"o": [
"each",
"map",
"<=>"
],
"a": 0
},
{
"q": "What's printed?",
"w": "sort from Enumerable.",
"p": 1,
"c": "class Bag\n  include Enumerable\n  def each = [3, 1, 2].each { |x| yield x }\nend\nputs Bag.new.sort.join",
"a": "123"
},
{
"q": "Can a class include several modules?",
"w": "Unlike superclasses.",
"o": [
"Yes",
"No, only one"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A module method.",
"p": 1,
"c": "module Fmt\n  def self.money(c) = format(\"$%d.%02d\", *c.divmod(100))\nend\nputs Fmt.money(1205)",
"a": "$12.05"
}
],
"exOut": "true\n$8.75\nfalse\n$3.00 $8.75 $12.50\n11.8\n7.5\n1.1,3.2,7.5\n32,75,11\nissued $25.00, spent $12.50\ntrue\nGiftCard < HasHistory"
},
{
"t": "Duck typing",
"m": 12,
"b": "<p>\"If it walks like a duck and quacks like a duck, it's a duck.\" Ruby code usually cares what an object <strong>can do</strong>, not what class it is:</p>\n<pre><code>def checkout(cents, payment)              # any object with name and charge works\n  ref = payment.charge(cents)\n  \"#{payment.name} -&gt; #{ref}\"\nend\n\nclass Cash\n  def name = \"cash\"\n  def charge(cents) = \"cash-#{cents}\"\nend\n\nclass Card\n  def initialize(last4) = @last4 = last4\n  def name = \"card #{@last4}\"\n  def charge(cents) = \"ch-#{@last4}-#{cents}\"\n  def refund(ref) = \"refunded #{ref}\"       # an optional capability\nend\n\npayment.respond_to?(:refund)                 # check for optional capabilities</code></pre>\n<ul><li>There's no <code>interface</code> keyword; the \"interface\" is the set of methods your code calls. Document it, and test every implementation against it.</li><li>Conversions are duck typing too: anything with <code>to_s</code> can be interpolated; <code>to_proc</code> makes <code>&amp;obj</code> work; <code>each</code> + Enumerable makes a collection.</li><li>Check with <code>respond_to?</code> only for genuinely optional behaviour; otherwise just call the method and let a <code>NoMethodError</code> reveal the bug.</li><li>Test doubles (Level 7) are easy because anything with the right methods can stand in.</li></ul>",
"ex": "def checkout(cents, payment)\n  ref = payment.charge(cents)\n  note = payment.respond_to?(:refund) ? \" (refundable)\" : \"\"\n  \"#{payment.name} -> #{ref}#{note}\"\nend\n\nclass Cash\n  def name = \"cash\"\n  def charge(cents) = \"cash-#{cents}\"\nend\n\nclass Card\n  def initialize(last4) = @last4 = last4\n  def name = \"card #{@last4}\"\n  def charge(cents) = \"ch-#{@last4}-#{cents}\"\n  def refund(ref) = \"refunded #{ref}\"\nend\n\nfake = Object.new\ndef fake.name = \"test double\"\ndef fake.charge(cents) = \"fake-#{cents}\"\n\n[Cash.new, Card.new(\"4417\"), fake].each { |p| puts checkout(4250, p) }\nclass Price\n  def initialize(c) = @c = c\n  def to_s = format(\"$%d.%02d\", *@c.divmod(100))\nend\nputs \"price #{Price.new(1250)}\"\nbegin\n  checkout(100, \"a string\")\nrescue NoMethodError\n  puts \"a String can't charge: NoMethodError\"\nend",
"task": "<p>Write two notifier classes with the same \"interface\", <code>deliver(to, msg)</code> returning a string: <code>SmsNotifier</code> (<code>\"SMS to #{to}: #{msg[0, 16]}\"</code>) and <code>EmailNotifier</code> (<code>\"Email to #{to}: #{msg}\"</code>); only <code>EmailNotifier</code> also has <code>attachments?</code> returning true. Write <code>notify_all(pairs, msg)</code> that prints each delivery, adding <code>\" [+files]\"</code> when the notifier <code>respond_to?(:attachments?)</code>. Send <code>\"Your order ord-7 is out for delivery\"</code> to <code>555-0101</code> by SMS and <code>nigel@example.com</code> by email.</p>\n<pre><code>SMS to 555-0101: Your order ord-7\nEmail to nigel@example.com: Your order ord-7 is out for delivery [+files]</code></pre>",
"st": "",
"ck": "assert(/class\\s+SmsNotifier/.test(code) && /class\\s+EmailNotifier/.test(code), \"Write both notifier classes.\");\nassert(/respond_to\\?\\(\\s*:attachments\\?\\s*\\)/.test(code), \"Check the optional capability with respond_to?.\");\nassert(out.trim() === \"SMS to 555-0101: Your order ord-7\\nEmail to nigel@example.com: Your order ord-7 is out for delivery [+files]\", \"Check both lines.\");",
"h": "pairs.each { |to, n| puts n.deliver(to, msg) + (n.respond_to?(:attachments?) ? \" [+files]\" : \"\") }",
"s": "class SmsNotifier\n  def deliver(to, msg) = \"SMS to #{to}: #{msg[0, 16]}\"\nend\n\nclass EmailNotifier\n  def deliver(to, msg) = \"Email to #{to}: #{msg}\"\n  def attachments? = true\nend\n\ndef notify_all(pairs, msg)\n  pairs.each do |to, notifier|\n    extra = notifier.respond_to?(:attachments?) ? \" [+files]\" : \"\"\n    puts notifier.deliver(to, msg) + extra\n  end\nend\n\nnotify_all([[\"555-0101\", SmsNotifier.new], [\"nigel@example.com\", EmailNotifier.new]], \"Your order ord-7 is out for delivery\")",
"deeper": "<p>Compare PHP's <code>interface Notifier</code> and Go's implicit interfaces: Go also matches by method set, but checks it at compile time. Ruby checks at run time, when the method is called, which is why Ruby projects lean on tests (and, increasingly, optional type checkers like RBS and Sorbet) to catch a misspelled method.</p>\n<p>The example's <code>fake</code> is a single object given methods directly (singleton methods): the quickest possible test double.</p>",
"terms": [
[
"duck typing",
"Treating objects by the methods they respond to, not their class."
],
[
"respond_to?",
"True if an object has a given method."
],
[
"singleton method",
"A method defined on one object."
],
[
"RBS / Sorbet",
"Optional static type systems for Ruby."
]
],
"mistakes": [
"is_a? checks that reject valid duck-typed objects.",
"respond_to? everywhere instead of trusting the interface.",
"Undocumented interfaces."
],
"recap": [
"Call methods; don't check classes.",
"respond_to? for optional capabilities.",
"to_s, each, to_proc as protocols.",
"Test every implementation."
],
"qs": [
{
"q": "What's printed?",
"w": "Same method, different classes.",
"p": 1,
"c": "class D; def quack = \"quack\"; end\nclass R; def quack = \"QUACK\"; end\nputs [D.new, R.new].map(&:quack).join(\" \")",
"a": "quack QUACK"
},
{
"q": "What's printed?",
"w": "Integers don't have upcase.",
"p": 1,
"c": "puts 5.respond_to?(:upcase)",
"a": "false"
},
{
"q": "When should code check respond_to? before calling a method?",
"w": "Otherwise trust the interface.",
"o": [
"When the behaviour is genuinely optional",
"Before every method call",
"Never"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Interpolation calls to_s.",
"p": 1,
"c": "o = Object.new\ndef o.to_s = \"custom\"\nputs \"value: #{o}\"",
"a": "value: custom"
},
{
"q": "How does Ruby find out an object lacks a method you call?",
"w": "Checked when called.",
"o": [
"A NoMethodError is raised at run time",
"The program fails to load",
"The call returns nil"
],
"a": 0
},
{
"q": "What's printed?",
"w": "& calls to_proc.",
"p": 1,
"c": "class Twice; def to_proc = ->(x) { x * 2 }; end\np [1, 2].map(&Twice.new)",
"a": "[2, 4]"
}
],
"exOut": "cash -> cash-4250\ncard 4417 -> ch-4417-4250 (refundable)\ntest double -> fake-4250\nprice $12.50\na String can't charge: NoMethodError"
},
{
"t": "Struct and Data",
"m": 14,
"b": "<p>For simple records, Ruby generates the class for you:</p>\n<pre><code>LineItem = Struct.new(:sku, :qty, :unit) do       # mutable, with accessors\n  def total = qty * unit\nend\nli = LineItem.new(\"OATS\", 2, 349)\nli.qty = 3                                         # Structs have setters\n\nMoney = Data.define(:cents) do                     # Ruby 3.2+: IMMUTABLE value object\n  def initialize(cents:)\n    raise ArgumentError, \"negative money\" if cents.negative?\n    super\n  end\n  def +(other) = with(cents: cents + other.cents)  # with returns a modified copy\n  def to_s = format(\"$%d.%02d\", *cents.divmod(100))\nend\nMoney.new(cents: 1250) == Money.new(1250)          # true: value equality</code></pre>\n<ul><li><code>Struct</code> gives accessors, setters, <code>==</code> by value, <code>to_a</code>, destructuring and <code>keyword_init:</code>; it's mutable.</li><li><code>Data</code> objects are frozen: no setters, and <code>with(...)</code> returns a copy. Prefer Data for values like Money, coordinates and IDs.</li><li>Both are real classes: add methods in the block, and validation in <code>initialize</code> (Data passes keywords to it).</li><li>Both define <code>hash</code> and <code>eql?</code>, so equal values work as hash keys.</li></ul>",
"ex": "LineItem = Struct.new(:sku, :qty, :unit) do\n  def total = qty * unit\nend\n\nMoney = Data.define(:cents) do\n  def initialize(cents:)\n    raise ArgumentError, \"negative money\" if cents.negative?\n    super\n  end\n\n  def +(other) = with(cents: cents + other.cents)\n  def to_s = format(\"$%d.%02d\", *cents.divmod(100))\nend\n\nli = LineItem.new(\"OATS\", 2, 349)\nli.qty = 3\nputs \"#{li.sku} #{li.qty} #{li.total}\"\nsku, qty, unit = *li\nputs \"#{sku}/#{qty}/#{unit}\", li == LineItem.new(\"OATS\", 3, 349)\ntotal = Money.new(cents: 1250) + Money.new(875)\nputs total, Money.new(cents: 1250) == Money.new(1250), total.frozen?\nbegin\n  Money.new(cents: -1)\nrescue ArgumentError => e\n  puts e.message\nend\nputs total.respond_to?(:cents=)\nprices = { Money.new(349) => \"OATS\" }\nputs prices[Money.new(349)]",
"task": "<p>Define <code>LineItem = Data.define(:sku, :qty, :unit_cents)</code> with validation in <code>initialize</code> (qty 1–99, else <code>ArgumentError, \"quantity must be 1-99\"</code>), a <code>total</code> method and a <code>with_qty(qty)</code> method returning <code>with(qty: qty)</code>. Create OATS ×2 at 349, <code>more = line.with_qty(5)</code>, and print <code>2 698 | 5 1745</code>; print whether <code>line == LineItem.new(sku: \"OATS\", qty: 2, unit_cents: 349)</code> (<code>equal: yes</code>); then rescue <code>line.with_qty(0)</code>: <code>quantity must be 1-99</code>.</p>",
"st": "",
"ck": "assert(/Data\\.define/.test(code), \"Use Data.define.\");\nassert(/with\\(\\s*qty:/.test(code), \"Build the copy with with(qty: ...).\");\nassert(out.trim() === \"2 698 | 5 1745\\nequal: yes\\nquantity must be 1-99\", \"Check the three lines.\");",
"h": "def initialize(sku:, qty:, unit_cents:); raise ArgumentError, \"quantity must be 1-99\" unless (1..99).cover?(qty); super; end",
"s": "LineItem = Data.define(:sku, :qty, :unit_cents) do\n  def initialize(sku:, qty:, unit_cents:)\n    raise ArgumentError, \"quantity must be 1-99\" unless (1..99).cover?(qty)\n    super\n  end\n\n  def total = qty * unit_cents\n  def with_qty(qty) = with(qty: qty)\nend\n\nline = LineItem.new(sku: \"OATS\", qty: 2, unit_cents: 349)\nmore = line.with_qty(5)\nputs \"#{line.qty} #{line.total} | #{more.qty} #{more.total}\"\nputs \"equal: #{line == LineItem.new(sku: \"OATS\", qty: 2, unit_cents: 349) ? \"yes\" : \"no\"}\"\nbegin\n  line.with_qty(0)\nrescue ArgumentError => e\n  puts e.message\nend",
"deeper": "<p>Same task as the PHP readonly-class lesson. <code>with</code> goes through <code>initialize</code>, so the 1–99 rule can't be bypassed: there's one way to make a LineItem, and it validates. <code>Data</code> (Ruby 3.2, 2022) was added precisely because Struct's mutability made it a poor fit for value objects.</p>\n<p>Value equality plus a matching <code>hash</code> is what lets <code>Money.new(349)</code> work as a hash key in the example: two separately created but equal values find the same entry.</p>",
"terms": [
[
"Struct",
"A generated, mutable record class."
],
[
"Data",
"A generated, immutable value class (Ruby 3.2+)."
],
[
"with",
"Returns a copy of a Data object with some fields changed."
],
[
"value equality",
"== comparing contents rather than identity."
]
],
"mistakes": [
"Struct for values that should never change.",
"Validation that with can skip (keep it in initialize).",
"Mutable objects as hash keys."
],
"recap": [
"Struct.new(:a, :b) { methods }.",
"Data.define(:a) { initialize ...; super }.",
"with for modified copies.",
"== and hash by value."
],
"qs": [
{
"q": "What's printed?",
"w": "Value equality.",
"p": 1,
"c": "P = Struct.new(:x, :y)\nputs P.new(1, 2) == P.new(1, 2)",
"a": "true"
},
{
"q": "What's printed?",
"w": "with copies; the original keeps 1.",
"p": 1,
"c": "D = Data.define(:n)\nd = D.new(n: 1)\nputs d.with(n: 2).n + d.n",
"a": "3"
},
{
"q": "What's printed?",
"w": "Data objects are frozen.",
"p": 1,
"c": "D = Data.define(:n)\nputs D.new(5).frozen?",
"a": "true"
},
{
"q": "Which should you use for an immutable Money value in Ruby 3.2+?",
"w": "Frozen, with value equality.",
"o": [
"Data.define",
"Struct.new",
"A Hash"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Structs have setters.",
"p": 1,
"c": "S = Struct.new(:a)\ns = S.new(1)\ns.a = 7\nputs s.a",
"a": "7"
},
{
"q": "Why can equal Data objects be used to look up hash entries?",
"w": "Value semantics.",
"o": [
"They define hash and eql? by value",
"Hashes compare by inspect",
"Ruby converts them to strings"
],
"a": 0
}
],
"exOut": "OATS 3 1047\nOATS/3/349\ntrue\n$21.25\ntrue\ntrue\nnegative money\nfalse\nOATS"
},
{
"t": "Equality and comparison",
"m": 12,
"b": "<p>Ruby has several notions of \"same\":</p>\n<table><tr><th>Method</th><th>Meaning</th><th>Example</th></tr>\n<tr><td><code>equal?</code></td><td>same object</td><td>never override</td></tr><tr><td><code>==</code></td><td>same value</td><td><code>1 == 1.0</code> is true</td></tr><tr><td><code>eql?</code> + <code>hash</code></td><td>same value and type, for hash keys</td><td><code>1.eql?(1.0)</code> is false</td></tr><tr><td><code>===</code></td><td>\"case equality\" used by <code>case/when</code></td><td><code>(1..5) === 3</code>, <code>Integer === 3</code></td></tr><tr><td><code>&lt;=&gt;</code></td><td>ordering</td><td>with Comparable</td></tr></table>\n<p>For your own value classes, define <code>==</code>, and make <code>eql?</code> and <code>hash</code> agree so instances work in hashes and <code>uniq</code>:</p>\n<pre><code>class Sku\n  attr_reader :code\n  def initialize(code) = @code = code.upcase.freeze\n  def ==(other) = other.is_a?(Sku) &amp;&amp; code == other.code\n  alias eql? ==\n  def hash = code.hash\nend</code></pre>\n<ul><li>Default <code>==</code> on your classes is identity; that's rarely what a value type wants.</li><li>If two objects are <code>eql?</code>, their <code>hash</code> must be equal, or hash lookups silently fail.</li><li><code>Struct</code> and <code>Data</code> do all of this for you.</li></ul>",
"ex": "class Sku\n  attr_reader :code\n\n  def initialize(code) = @code = code.upcase.freeze\n  def ==(other) = other.is_a?(Sku) && code == other.code\n  alias eql? ==\n  def hash = code.hash\nend\n\nclass Plain\n  def initialize(code) = @code = code\nend\n\nputs Sku.new(\"oats\") == Sku.new(\"OATS\"), Plain.new(\"x\") == Plain.new(\"x\")\nprices = { Sku.new(\"OATS\") => 349 }\nputs prices[Sku.new(\"oats\")]\nputs [Sku.new(\"a\"), Sku.new(\"A\"), Sku.new(\"b\")].uniq.length\nputs 1 == 1.0, 1.eql?(1.0), 1.equal?(1)\nputs (1..5) === 3, Integer === 3, /\\d/ === \"a1\"\na = \"x\"\nputs a.equal?(\"x\"), a == \"x\"",
"task": "<p>Write a class <code>OrderId</code> wrapping strings like <code>\"ord-0042\"</code>, normalising on creation so <code>\"ORD-42\"</code>, <code>\"ord-42\"</code> and <code>\"ord-0042\"</code> are all equal (store the number as an Integer from the digits). Define <code>==</code>, <code>alias eql? ==</code>, <code>hash</code> and <code>to_s</code> (<code>ord-0042</code>). Print <code>to_s</code> of <code>OrderId.new(\"ORD-42\")</code>, whether it <code>==</code> <code>OrderId.new(\"ord-0042\")</code>, the <code>uniq</code> count of the four ids in the starter (<code>2</code>), and a hash lookup <code>{ OrderId.new(\"ord-7\") =&gt; \"Nigel\" }[OrderId.new(\"ORD-0007\")]</code>.</p>\n<pre><code>ord-0042\ntrue\n2\nNigel</code></pre>",
"st": "raw = [\"ORD-42\", \"ord-0042\", \"ord-7\", \"ord-42\"]",
"ck": "assert(/def\\s+==/.test(code) && /alias\\s+eql\\?\\s+==/.test(code) && /def\\s+hash/.test(code), \"Define ==, alias eql? and hash.\");\nassert(out.trim() === \"ord-0042\\ntrue\\n2\\nNigel\", \"Check the four lines.\");",
"h": "def initialize(text) = @number = Integer(text[/\\d+\\z/], 10)",
"s": "raw = [\"ORD-42\", \"ord-0042\", \"ord-7\", \"ord-42\"]\n\nclass OrderId\n  attr_reader :number\n\n  def initialize(text) = @number = Integer(text[/\\d+\\z/], 10)\n  def ==(other) = other.is_a?(OrderId) && number == other.number\n  alias eql? ==\n  def hash = number.hash\n  def to_s = format(\"ord-%04d\", number)\nend\n\nputs OrderId.new(\"ORD-42\")\nputs OrderId.new(\"ORD-42\") == OrderId.new(\"ord-0042\")\nputs raw.map { |r| OrderId.new(r) }.uniq.length\nputs({ OrderId.new(\"ord-7\") => \"Nigel\" }[OrderId.new(\"ORD-0007\")])",
"deeper": "<p>Normalising in the constructor (parsing the digits once into an Integer) means equality, hashing and printing all work from one canonical value; comparing raw strings would make \"ORD-42\" and \"ord-0042\" different orders, a real source of duplicate records in imported data.</p>\n<p><code>Integer(text[/\\d+\\z/], 10)</code> takes the trailing digits and parses them in base 10, so \"0042\" doesn't trip the octal rule.</p>",
"terms": [
[
"equal?",
"Identity: the very same object."
],
[
"==",
"Value equality, overridable."
],
[
"eql? / hash",
"The pair used by hashes and uniq."
],
[
"===",
"Case equality, used by case/when."
],
[
"canonical form",
"One normalised representation of equivalent values."
]
],
"mistakes": [
"Overriding == without eql? and hash.",
"Comparing un-normalised strings as identifiers.",
"Mutable objects as hash keys."
],
"recap": [
"equal?, ==, eql?/hash, ===, <=>.",
"alias eql? == and def hash.",
"Normalise in initialize.",
"Struct/Data do it for you."
],
"qs": [
{
"q": "What's printed?",
"w": "== compares values; eql? also compares types.",
"p": 1,
"c": "puts \"#{1 == 1.0} #{1.eql?(1.0)}\"",
"a": "true false"
},
{
"q": "What's printed?",
"w": "Default == is identity.",
"p": 1,
"c": "class C; end\nputs C.new == C.new",
"a": "false"
},
{
"q": "What's printed?",
"w": "Range#=== tests inclusion.",
"p": 1,
"c": "puts (1..10) === 5",
"a": "true"
},
{
"q": "If you override == for objects used as hash keys, what else must you define?",
"w": "Otherwise lookups fail.",
"o": [
"eql? and hash, consistently",
"to_s",
"<=>"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Class#=== tests membership.",
"p": 1,
"c": "puts \"#{String === \"x\"} #{Integer === \"x\"}\"",
"a": "true false"
},
{
"q": "Which method tests whether two references are the same object?",
"w": "Never override it.",
"o": [
"equal?",
"==",
"eql?"
],
"a": 0
}
],
"exOut": "true\nfalse\n349\n2\ntrue\nfalse\ntrue\ntrue\ntrue\ntrue\nfalse\ntrue"
},
{
"t": "Level project: a loyalty-points account",
"m": 35,
"project": true,
"b": "<p>The loyalty program from the other courses, modelled with Ruby objects. Requirements:</p>\n<ul><li><code>Money = Data.define(:cents)</code> with <code>+</code>, <code>to_s</code> (<code>$12.50</code>) and <code>Comparable</code> by cents.</li><li>A <code>Tier</code> module with constants <code>STANDARD</code>, <code>SILVER</code>, <code>GOLD</code> (frozen strings <code>\"Standard\"</code> …) and module methods <code>for_spend(money)</code> (Silver at $250, Gold at $1000) and <code>multiplier(tier)</code> (2 at Gold).</li><li><code>Member = Data.define(:name, :email)</code> validated in <code>initialize</code> (name required; exactly one <code>@</code>, else <code>ArgumentError, \"invalid email \\\"...\\\"\"</code>) with <code>greeting</code>.</li><li>A <code>HasHistory</code> mixin.</li><li><code>Account</code>: <code>purchase(money)</code> (1 point per whole dollar × multiplier at the current tier; record <code>purchase $X</code> and <code>tier -&gt; Silver</code>), <code>redeem(points)</code> returning Money (multiples of 100, not more than the balance; 100 points = $5.00; raises a custom <code>RedeemError &lt; StandardError</code>), <code>summary</code>.</li></ul>\n<pre><code>Welcome back, Nigel!\ninvalid email \"nigel.example.com\"\nredeemed $15.00\nredeem 250: points must be a multiple of 100\nredeem 5000: only 1170 points available\nhistory: purchase $120.00, purchase $150.00, tier -&gt; Silver, purchase $800.00, tier -&gt; Gold, redeem 300, purchase $200.00\nNigel: Gold, spent $1270.00, 1170 points</code></pre>",
"ex": "module Tier\n  STANDARD = \"Standard\"\n  GOLD = \"Gold\"\n  def self.multiplier(tier) = tier == GOLD ? 2 : 1\nend\npoints = [[12_000, Tier::STANDARD], [20_000, Tier::GOLD]].sum { |cents, tier| cents / 100 * Tier.multiplier(tier) }\nputs points",
"task": "<p>Implement the classes and the demo so the output matches.</p>",
"st": "",
"ck": "assert(/Data\\.define\\(:cents\\)/.test(code) && /Data\\.define\\(:name,\\s*:email\\)/.test(code), \"Use Data for Money and Member.\");\nassert(/module\\s+Tier/.test(code) && /module\\s+HasHistory/.test(code), \"Write the Tier and HasHistory modules.\");\nassert(/class\\s+RedeemError\\s*<\\s*StandardError/.test(code), \"Define RedeemError < StandardError.\");\nassert(out.trim() === \"Welcome back, Nigel!\\ninvalid email \\\"nigel.example.com\\\"\\nredeemed $15.00\\nredeem 250: points must be a multiple of 100\\nredeem 5000: only 1170 points available\\nhistory: purchase $120.00, purchase $150.00, tier -> Silver, purchase $800.00, tier -> Gold, redeem 300, purchase $200.00\\nNigel: Gold, spent $1270.00, 1170 points\", \"Check the output line by line.\");",
"h": "def purchase(money); @points += money.cents / 100 * Tier.multiplier(@tier); @spend += money; record(\"purchase #{money}\"); new_tier = Tier.for_spend(@spend); ... end",
"s": "Money = Data.define(:cents) do\n  include Comparable\n\n  def +(other) = with(cents: cents + other.cents)\n  def <=>(other) = cents <=> other.cents\n  def to_s = format(\"$%d.%02d\", *cents.divmod(100))\nend\n\nmodule Tier\n  STANDARD = \"Standard\"\n  SILVER = \"Silver\"\n  GOLD = \"Gold\"\n\n  def self.for_spend(money)\n    if money >= Money.new(100_000) then GOLD\n    elsif money >= Money.new(25_000) then SILVER\n    else STANDARD\n    end\n  end\n\n  def self.multiplier(tier) = tier == GOLD ? 2 : 1\nend\n\nMember = Data.define(:name, :email) do\n  def initialize(name:, email:)\n    raise ArgumentError, \"name required\" if name.strip.empty?\n    raise ArgumentError, \"invalid email \\\"#{email}\\\"\" unless email.count(\"@\") == 1\n    super\n  end\n\n  def greeting = \"Welcome back, #{name}!\"\nend\n\nmodule HasHistory\n  def history = (@history ||= [])\n  def record(event) = history << event\nend\n\nclass RedeemError < StandardError; end\n\nclass Account\n  include HasHistory\n  attr_reader :member\n\n  def initialize(member)\n    @member = member\n    @points = 0\n    @tier = Tier::STANDARD\n    @spend = Money.new(0)\n  end\n\n  def purchase(money)\n    @points += money.cents / 100 * Tier.multiplier(@tier)\n    @spend += money\n    record(\"purchase #{money}\")\n    new_tier = Tier.for_spend(@spend)\n    return if new_tier == @tier\n    @tier = new_tier\n    record(\"tier -> #{@tier}\")\n  end\n\n  def redeem(points)\n    raise RedeemError, \"points must be a multiple of 100\" unless points.positive? && (points % 100).zero?\n    raise RedeemError, \"only #{@points} points available\" if points > @points\n    @points -= points\n    record(\"redeem #{points}\")\n    Money.new(points / 100 * 500)\n  end\n\n  def summary = \"#{member.name}: #{@tier}, spent #{@spend}, #{@points} points\"\nend\n\naccount = Account.new(Member.new(name: \"Nigel\", email: \"nigel@example.com\"))\nputs account.member.greeting\nbegin\n  Member.new(name: \"Nigel\", email: \"nigel.example.com\")\nrescue ArgumentError => e\n  puts e.message\nend\n[12_000, 15_000, 80_000].each { |c| account.purchase(Money.new(c)) }\nputs \"redeemed #{account.redeem(300)}\"\naccount.purchase(Money.new(20_000))\n[250, 5000].each do |p|\n  account.redeem(p)\nrescue RedeemError => e\n  puts \"redeem #{p}: #{e.message}\"\nend\nputs \"history: #{account.history.join(\", \")}\"\nputs account.summary",
"deeper": "<p>Points: $120 → 120, $150 → 150 (now Silver), $800 → 800 (earned at Silver, then Gold), −300, $200 at Gold → 400: 1170, as in every other course. Earning at the tier <em>before</em> the purchase is encoded by the order of two lines in <code>purchase</code>.</p>\n<p>Ruby has no enum type; a module of frozen constants plus module methods is the lightweight idiom (Rails adds <code>enum</code> for database columns). Symbols (<code>:gold</code>) are the other common choice.</p>",
"terms": [
[
"value object",
"An immutable object defined by its values (Money, Member)."
],
[
"custom exception",
"A StandardError subclass for a domain error."
],
[
"module constants",
"Named values grouped in a module, like Tier::GOLD."
]
],
"mistakes": [
"Updating the tier before awarding points.",
"Mutable Money.",
"Rescuing Exception instead of the specific error."
],
"recap": [
"Data + Comparable for Money.",
"Module constants and methods for Tier.",
"Validation in Data#initialize.",
"Mixin for history; class for the account."
],
"mac": "<p>On your Mac, add a Platinum tier at $5000 with a 3× multiplier: one constant, one branch in <code>for_spend</code>, one change in <code>multiplier</code>. Then try it in <code>irb</code> with <code>require_relative \"main\"</code>.</p>",
"qs": [
{
"q": "How many points did the $800 purchase earn?",
"w": "At Silver (1×) before the upgrade.",
"a": "800"
},
{
"q": "Why is Money a Data object?",
"w": "Value semantics.",
"o": [
"It's immutable, so sharing it is safe, and equal amounts compare equal",
"Data is faster than classes",
"Structs can't have methods"
],
"a": 0
},
{
"q": "What does redeem(300) return, formatted?",
"w": "3 × $5.00.",
"a": "$15.00"
},
{
"q": "Why define RedeemError instead of raising RuntimeError?",
"w": "Precise rescue.",
"o": [
"Callers can rescue redemption problems specifically",
"RuntimeError can't have messages",
"Ruby requires custom errors"
],
"a": 0
},
{
"q": "Why validate the email in Member's initialize?",
"w": "Invariants live with the data.",
"o": [
"Every Member anywhere is guaranteed valid",
"Accounts can't raise errors",
"To make it faster"
],
"a": 0
},
{
"q": "What's the Gold threshold in cents?",
"w": "$1000.00.",
"a": "100000"
}
],
"exOut": "520"
}
],
"predict": [
{
"c": "class C; attr_accessor :v; end\na = C.new\na.v = [1]\nb = a\nb.v << 2\nputs a.v.length",
"o": [
"2",
"1"
],
"a": "2",
"why": "Same object, same array."
},
{
"c": "P = Struct.new(:x)\np1 = P.new(1)\np2 = p1.dup\np2.x = 5\nputs p1.x",
"o": [
"1",
"5"
],
"a": "1",
"why": "dup copied the struct."
},
{
"c": "class A; def who = self.class.name; end\nclass B < A; end\nputs B.new.who",
"o": [
"B",
"A"
],
"a": "B",
"why": "self is the B instance."
},
{
"c": "module M; def hi = \"M\"; end\nclass K; include M; def hi = \"K\" + super; end\nputs K.new.hi",
"o": [
"KM",
"K"
],
"a": "KM",
"why": "super reaches the module's method."
},
{
"c": "D = Data.define(:a)\nx = D.new(1)\ny = x.with(a: 2)\nputs \"#{x.a}#{y.a}\"",
"o": [
"12",
"22"
],
"a": "12",
"why": "with returns a copy."
},
{
"c": "puts [3, 1, 2].max == [3, 1, 2].sort.last",
"o": [
"true",
"false"
],
"a": "true",
"why": "Same element."
},
{
"c": "class V\n  include Comparable\n  attr_reader :n\n  def initialize(n) = @n = n\n  def <=>(o) = n <=> o.n\nend\nputs V.new(4).clamp(V.new(1), V.new(3)).n",
"o": [
"3",
"4"
],
"a": "3",
"why": "clamp comes from Comparable."
},
{
"c": "class Counter\n  @count = 0\n  class << self; attr_accessor :count; end\n  def initialize = self.class.count += 1\nend\n3.times { Counter.new }\nputs Counter.count",
"o": [
"3",
"0"
],
"a": "3",
"why": "A class-level instance variable shared by the class."
},
{
"c": "o = Object.new\nputs \"#{o.respond_to?(:to_s)} #{o.respond_to?(:fly)}\"",
"o": [
"true false",
"false false"
],
"a": "true false",
"why": "Every object has to_s."
},
{
"c": "puts \"#{2.eql?(2)} #{2.eql?(2.0)}\"",
"o": [
"true false",
"true true"
],
"a": "true false",
"why": "eql? also compares types."
}
],
"bugs": [
{
"c": "class Account\n  attr_reader :points\n  def initialize = @points = 0\n  def add(p)\n    points = @points + p\n  end\nend\n\na = Account.new\na.add(120)\nputs a.points",
"o": "120",
"tip": "points = ... creates a local variable; the instance variable never changes. Assign @points.",
"fix": "class Account\n  attr_reader :points\n  def initialize = @points = 0\n  def add(p)\n    @points = @points + p\n  end\nend\n\na = Account.new\na.add(120)\nputs a.points"
},
{
"c": "class Discount\n  attr_reader :code\n  def initialize(code) = @code = code\nend\n\nclass PercentOff < Discount\n  def initialize(code, percent) = @percent = percent\n  def label = \"#{code} #{@percent}%\"\nend\n\nputs PercentOff.new(\"SAVE10\", 10).label",
"o": "SAVE10 10%",
"tip": "PercentOff#initialize never calls super, so @code is never set. Call super(code).",
"fix": "class Discount\n  attr_reader :code\n  def initialize(code) = @code = code\nend\n\nclass PercentOff < Discount\n  def initialize(code, percent)\n    super(code)\n    @percent = percent\n  end\n\n  def label = \"#{code} #{@percent}%\"\nend\n\nputs PercentOff.new(\"SAVE10\", 10).label"
},
{
"c": "Money = Data.define(:cents) do\n  def +(other) = with(cents: cents + other.cents)\nend\n\ntotal = Money.new(0)\n[349, 450].each { |c| total + Money.new(c) }\nputs total.cents",
"o": "799",
"tip": "+ returns a new Money, which is discarded. Reassign total.",
"fix": "Money = Data.define(:cents) do\n  def +(other) = with(cents: cents + other.cents)\nend\n\ntotal = Money.new(0)\n[349, 450].each { |c| total += Money.new(c) }\nputs total.cents"
},
{
"c": "class Sku\n  attr_reader :code\n  def initialize(code) = @code = code\n  def ==(other) = code == other.code\nend\n\nprices = { Sku.new(\"OATS\") => 349 }\nputs prices[Sku.new(\"OATS\")] || \"not found\"",
"o": "349",
"tip": "== was overridden but eql? and hash weren't, so hash lookups still compare identity. Define both.",
"fix": "class Sku\n  attr_reader :code\n  def initialize(code) = @code = code\n  def ==(other) = code == other.code\n  alias eql? ==\n  def hash = code.hash\nend\n\nprices = { Sku.new(\"OATS\") => 349 }\nputs prices[Sku.new(\"OATS\")] || \"not found\""
},
{
"c": "module Tier\n  def self.for(cents)\n    if cents >= 25_000 then \"Silver\"\n    elsif cents >= 100_000 then \"Gold\"\n    else \"Standard\"\n    end\n  end\nend\n\nputs Tier.for(127_000)",
"o": "Gold",
"tip": "The Silver branch is checked first and matches 127000. Check the higher threshold first.",
"fix": "module Tier\n  def self.for(cents)\n    if cents >= 100_000 then \"Gold\"\n    elsif cents >= 25_000 then \"Silver\"\n    else \"Standard\"\n    end\n  end\nend\n\nputs Tier.for(127_000)"
},
{
"c": "class Route\n  include Enumerable\n  def initialize(*stops) = @stops = stops\n  def each = @stops\nend\n\nputs Route.new(3, 1, 2).sort.join(\",\")",
"o": "1,2,3",
"tip": "each must yield each element to the block; returning the array yields nothing, so Enumerable sees an empty collection.",
"fix": "class Route\n  include Enumerable\n  def initialize(*stops) = @stops = stops\n  def each(&block) = @stops.each(&block)\nend\n\nputs Route.new(3, 1, 2).sort.join(\",\")"
},
{
"c": "class Order\n  attr_reader :lines\n  def initialize = @lines = []\nend\n\no = Order.new\no.lines << \"OATS\"\no.lines.clear\no.lines << \"TEA\"\nputs o.lines.length == 1 && o.lines.first == \"TEA\" ? \"callers can rewrite the order\" : \"protected\"",
"o": "protected",
"tip": "attr_reader returns the internal array itself, so callers can change it. Return a frozen copy and add methods for changes.",
"fix": "class Order\n  def initialize = @lines = []\n  def add(sku) = @lines << sku\n  def lines = @lines.dup.freeze\nend\n\no = Order.new\no.add(\"OATS\")\nbegin\n  o.lines.clear\nrescue FrozenError\nend\nputs o.lines.length == 1 && o.lines.first == \"TEA\" ? \"callers can rewrite the order\" : \"protected\""
},
{
"c": "class Wallet\n  attr_reader :cents\n  def initialize = @cents = 0\n  def spend(c)\n    @cents -= c\n    raise ArgumentError, \"insufficient funds\" if @cents.negative?\n  end\nend\n\nw = Wallet.new\nbegin\n  w.spend(500)\nrescue ArgumentError\nend\nputs w.cents",
"o": "0",
"tip": "The balance changes before the check, so a failed spend leaves it at -500. Check first.",
"fix": "class Wallet\n  attr_reader :cents\n  def initialize = @cents = 0\n  def spend(c)\n    raise ArgumentError, \"insufficient funds\" if c > @cents\n    @cents -= c\n  end\nend\n\nw = Wallet.new\nbegin\n  w.spend(500)\nrescue ArgumentError\nend\nputs w.cents"
}
]
});
