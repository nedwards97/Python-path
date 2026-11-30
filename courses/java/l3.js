/* generated from course-src/java/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Classes and objects",
"blurb": "Object-oriented Java: defining classes with fields and methods, constructors and this, encapsulation with private fields and validation, static versus instance members, toString, equals and hashCode, records, enums, and references and null, ending with a gym-membership system.",
"lessons": [
{
"t": "Classes and objects",
"m": 14,
"b": "<p>A <strong>class</strong> is a blueprint; an <strong>object</strong> is a thing built from it. A class bundles <strong>fields</strong> (data) with <strong>methods</strong> (behaviour):</p>\n<pre><code>class Workout {\n    String name;\n    int minutes;\n\n    int calories() {              // an instance method: no static\n        return minutes * 8;\n    }\n}\n\nWorkout w = new Workout();       // create an object\nw.name = \"Spin\";\nw.minutes = 45;\nSystem.out.println(w.calories());</code></pre>\n<p><code>new</code> creates an object on the heap; the variable holds a <strong>reference</strong> to it. Each object has its own copy of the fields. Instance methods (no <code>static</code>) run \"on\" an object and can use its fields directly.</p>\n<p>In a single-file program, put <code>public class Main</code> (with <code>main</code>) first, and your other classes below it without <code>public</code>. In real projects each class gets its own file named after it.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        Workout a = new Workout();\n        a.name = \"Spin\";\n        a.minutes = 45;\n        Workout b = new Workout();\n        b.name = \"Walk\";\n        b.minutes = 30;\n        System.out.println(a.name + \": \" + a.calories() + \" kcal\");\n        System.out.println(b.name + \": \" + b.calories() + \" kcal\");\n    }\n}\n\nclass Workout {\n    String name;\n    int minutes;\n\n    int calories() {\n        return minutes * 8;\n    }\n}",
"task": "<p>Write a class <code>Rectangle</code> with <code>double</code> fields <code>width</code> and <code>height</code> and instance methods <code>area()</code>, <code>perimeter()</code> and <code>isSquare()</code>. In main, create a 4 × 2.5 rectangle and a 3 × 3 one, and print <code>10.0 13.0 false</code> and <code>9.0 12.0 true</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/class\\s+Rectangle/.test(code) && /double\\s+width/.test(code) && /double\\s+height/.test(code), \"Declare class Rectangle with double width and height.\");\nassert(/double\\s+area\\s*\\(\\s*\\)/.test(code) && /double\\s+perimeter\\s*\\(\\s*\\)/.test(code) && /boolean\\s+isSquare\\s*\\(\\s*\\)/.test(code), \"Add area(), perimeter() and isSquare() instance methods.\");\nassert(!/static\\s+double\\s+area/.test(code), \"area should be an instance method (no static).\");\nassert(out.trim() === \"10.0 13.0 false\\n9.0 12.0 true\", \"Print 10.0 13.0 false then 9.0 12.0 true.\");",
"h": "Rectangle r = new Rectangle(); r.width = 4; r.height = 2.5; System.out.println(r.area() + \" \" + r.perimeter() + \" \" + r.isSquare());",
"s": "public class Main {\n    public static void main(String[] args) {\n        Rectangle a = new Rectangle();\n        a.width = 4;\n        a.height = 2.5;\n        Rectangle b = new Rectangle();\n        b.width = 3;\n        b.height = 3;\n        System.out.println(a.area() + \" \" + a.perimeter() + \" \" + a.isSquare());\n        System.out.println(b.area() + \" \" + b.perimeter() + \" \" + b.isSquare());\n    }\n}\n\nclass Rectangle {\n    double width;\n    double height;\n\n    double area() {\n        return width * height;\n    }\n    double perimeter() {\n        return 2 * (width + height);\n    }\n    boolean isSquare() {\n        return width == height;\n    }\n}",
"deeper": "<p>Setting fields directly from outside (<code>a.width = 4</code>) works but lets anyone put an object into an invalid state (a negative width). The next two lessons fix that with constructors and private fields.</p>\n<p>Objects live on the <strong>heap</strong>; the JVM's garbage collector frees them automatically once nothing references them. You never free memory by hand in Java (unlike C and C++, Levels later in those courses).</p>\n<p>Object-oriented programming models a system as interacting objects. It's one of several paradigms; modern Java blends it with functional style (Level 6).</p>",
"terms": [
[
"class",
"A blueprint defining fields and methods."
],
[
"object (instance)",
"A value created from a class with new."
],
[
"field",
"A variable belonging to each object."
],
[
"instance method",
"A method that runs on a particular object."
],
[
"heap",
"The memory area where objects live."
]
],
"mistakes": [
"Marking instance methods static.",
"Forgetting new, leaving the variable null.",
"Putting the Main class after others in a single-file program."
],
"recap": [
"class = fields + methods.",
"new creates objects; variables hold references.",
"Each object has its own fields.",
"Instance methods use the object's fields."
],
"qs": [
{
"q": "What's printed?",
"w": "Each object has its own n.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Counter c1 = new Counter(), c2 = new Counter();\n        c1.n += 2; c2.n += 5;\n        System.out.println(c1.n + \" \" + c2.n);\n    }\n}\nclass Counter { int n; }",
"a": "2 5"
},
{
"q": "What's printed?",
"w": "Two references, one object.",
"c": "public class Main {\n    public static void main(String[] args) {\n        Counter c1 = new Counter();\n        Counter c2 = c1;\n        c2.n = 9;\n        System.out.println(c1.n);\n    }\n}\nclass Counter { int n; }",
"o": [
"9",
"0"
],
"a": 0
},
{
"q": "Which keyword creates an object?",
"w": "new Workout().",
"a": "new"
},
{
"q": "What's printed?",
"w": "Fields get default values.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Box b = new Box();\n        System.out.println(b.label + \" \" + b.weight);\n    }\n}\nclass Box { String label; double weight; }",
"a": "null 0.0"
},
{
"q": "Who frees objects no longer used?",
"w": "Automatic memory management.",
"o": [
"The garbage collector",
"You, with delete",
"The operating system at exit only"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Three toggles from false.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Light l = new Light();\n        l.toggle(); l.toggle(); l.toggle();\n        System.out.println(l.on);\n    }\n}\nclass Light { boolean on; void toggle() { on = !on; } }",
"a": "true"
}
],
"exOut": "Spin: 360 kcal\nWalk: 240 kcal"
},
{
"t": "Constructors and this",
"m": 14,
"b": "<p>A <strong>constructor</strong> initialises a new object. It has the class's name and no return type:</p>\n<pre><code>class Member {\n    String name;\n    String plan;\n\n    Member(String name, String plan) {\n        this.name = name;      // this.name is the field; name is the parameter\n        this.plan = plan;\n    }\n    Member(String name) {\n        this(name, \"basic\");   // call the other constructor\n    }\n}\nMember m = new Member(\"Nigel\", \"pro\");</code></pre>\n<ul><li><code>this</code> refers to the current object; <code>this.name = name</code> resolves the clash between field and parameter names.</li><li>Constructors can be overloaded; <code>this(...)</code> delegates to another constructor (it must be the first statement).</li><li>If you write no constructor, Java provides an empty one. Once you write any constructor, that default disappears.</li></ul>\n<p>Constructors are where an object is made valid from the start: required data goes in as parameters.</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        Lift a = new Lift(\"Squat\", 185, 5);\n        Lift b = new Lift(\"Plank\");\n        System.out.println(a.describe());\n        System.out.println(b.describe());\n    }\n}\n\nclass Lift {\n    String name;\n    double weight;\n    int reps;\n\n    Lift(String name, double weight, int reps) {\n        this.name = name;\n        this.weight = weight;\n        this.reps = reps;\n    }\n    Lift(String name) {\n        this(name, 0, 1);\n    }\n    String describe() {\n        return weight > 0 ? name + \" \" + weight + \" x \" + reps : name + \" (bodyweight)\";\n    }\n}",
"task": "<p>Write a class <code>Product</code> with fields <code>sku</code>, <code>name</code>, <code>price</code> (double) and <code>qty</code> (int). Give it a constructor taking all four, and a second constructor taking sku, name and price that delegates with <code>this(...)</code> using qty 0. Add <code>double stockValue()</code>. Print <code>PB-12 Protein bar 25.0</code> for <code>new Product(\"PB-12\", \"Protein bar\", 2.5, 10)</code> and <code>0.0</code> for <code>new Product(\"W-1\", \"Water\", 1.25).stockValue()</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/Product\\s*\\(\\s*String\\s+sku\\s*,\\s*String\\s+name\\s*,\\s*double\\s+price\\s*,\\s*int\\s+qty\\s*\\)/.test(code), \"Write the four-parameter constructor.\");\nassert(/this\\s*\\(\\s*sku\\s*,\\s*name\\s*,\\s*price\\s*,\\s*0\\s*\\)/.test(code), \"The three-parameter constructor should delegate with this(sku, name, price, 0).\");\nassert(/this\\.sku\\s*=\\s*sku/.test(code), \"Use this.field = parameter.\");\nassert(out.trim() === \"PB-12 Protein bar 25.0\\n0.0\", \"Print PB-12 Protein bar 25.0 then 0.0.\");",
"h": "Product(String sku, String name, double price) { this(sku, name, price, 0); }",
"s": "public class Main {\n    public static void main(String[] args) {\n        Product bar = new Product(\"PB-12\", \"Protein bar\", 2.5, 10);\n        System.out.println(bar.sku + \" \" + bar.name + \" \" + bar.stockValue());\n        System.out.println(new Product(\"W-1\", \"Water\", 1.25).stockValue());\n    }\n}\n\nclass Product {\n    String sku;\n    String name;\n    double price;\n    int qty;\n\n    Product(String sku, String name, double price, int qty) {\n        this.sku = sku;\n        this.name = name;\n        this.price = price;\n        this.qty = qty;\n    }\n    Product(String sku, String name, double price) {\n        this(sku, name, price, 0);\n    }\n    double stockValue() {\n        return price * qty;\n    }\n}",
"deeper": "<p>Forgetting <code>this.</code> in <code>name = name;</code> assigns the parameter to itself and leaves the field null: a silent bug (IDEs warn about it). Some teams prefix fields or use different parameter names; most use <code>this.</code> consistently.</p>\n<p>Fields can also have initialisers (<code>int qty = 0;</code>) and <code>final</code> fields must be assigned exactly once, in the declaration or every constructor; that's how you make an object's identity data immutable.</p>\n<p>When objects need many optional parameters, constructor overloads multiply; the <strong>builder pattern</strong> (as in the TypeScript course) or records with static factory methods scale better.</p>",
"terms": [
[
"constructor",
"Special method that initialises a new object."
],
[
"this",
"A reference to the current object."
],
[
"this(...)",
"Calls another constructor of the same class."
],
[
"default constructor",
"The no-argument constructor Java adds if you write none."
]
],
"mistakes": [
"Writing a return type on a constructor (it becomes a method).",
"name = name; instead of this.name = name;.",
"Expecting the default constructor after writing your own."
],
"recap": [
"ClassName(params) { ... } initialises.",
"this.field = param.",
"Overload and delegate with this(...).",
"Make objects valid from creation."
],
"qs": [
{
"q": "What's printed?",
"w": "The parameter was assigned to itself.",
"c": "public class Main {\n    public static void main(String[] args) {\n        P p = new P(\"Ada\");\n        System.out.println(p.name);\n    }\n}\nclass P {\n    String name;\n    P(String name) { name = name; }\n}",
"o": [
"null",
"Ada"
],
"a": 0
},
{
"q": "What's printed?",
"w": "3 + 10.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(new T(3).v + new T().v);\n    }\n}\nclass T {\n    int v;\n    T(int v) { this.v = v; }\n    T() { this(10); }\n}",
"a": "13"
},
{
"q": "Does a constructor have a return type?",
"w": "It's not a method.",
"o": [
"No",
"Yes, void",
"Yes, the class"
],
"a": 0
},
{
"q": "Where must this(...) appear in a constructor?",
"w": "It must come first.",
"o": [
"As the first statement",
"Anywhere",
"At the end"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Field initialisers.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Acct a = new Acct();\n        System.out.println(a.balance + \" \" + a.owner);\n    }\n}\nclass Acct { double balance = 100; String owner = \"unknown\"; }",
"a": "100.0 unknown"
},
{
"q": "If a class declares only Member(String name), does new Member() compile?",
"w": "The default constructor disappears.",
"o": [
"No",
"Yes"
],
"a": 0
}
],
"exOut": "Squat 185.0 x 5\nPlank (bodyweight)"
},
{
"t": "Encapsulation and invariants",
"m": 14,
"b": "<p><strong>Encapsulation</strong> means an object controls its own data. Make fields <code>private</code>, and expose behaviour through methods that keep the object valid:</p>\n<pre><code>class Account {\n    private final String owner;\n    private long balanceCents;\n\n    Account(String owner) { this.owner = owner; }\n\n    void deposit(long cents) {\n        if (cents &lt;= 0) throw new IllegalArgumentException(\"Deposit must be positive\");\n        balanceCents += cents;\n    }\n    long getBalanceCents() { return balanceCents; }   // a getter\n}</code></pre>\n<p>An <strong>invariant</strong> is a rule that must always hold (balance never negative, quantity 1–99). If fields are private and every method preserves the rule, no outside code can break it. Throwing <code>IllegalArgumentException</code> for bad input fails fast with a clear message.</p>\n<p>Don't add getters and setters for everything by reflex: a setter for every field is just a public field with extra steps. Expose what callers need, as meaningful operations (<code>deposit</code>, not <code>setBalance</code>).</p>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        Account a = new Account(\"Nigel\");\n        a.deposit(5000);\n        a.withdraw(1250);\n        System.out.println(a.getOwner() + \": $\" + a.getBalanceCents() / 100.0);\n        try {\n            a.withdraw(10000);\n        } catch (IllegalStateException e) {\n            System.out.println(\"Refused: \" + e.getMessage());\n        }\n    }\n}\n\nclass Account {\n    private final String owner;\n    private long balanceCents;\n\n    Account(String owner) { this.owner = owner; }\n\n    void deposit(long cents) {\n        if (cents <= 0) throw new IllegalArgumentException(\"Deposit must be positive\");\n        balanceCents += cents;\n    }\n    void withdraw(long cents) {\n        if (cents > balanceCents) throw new IllegalStateException(\"Insufficient funds\");\n        balanceCents -= cents;\n    }\n    String getOwner() { return owner; }\n    long getBalanceCents() { return balanceCents; }\n}",
"task": "<p>Write a class <code>CartLine</code> with private fields <code>name</code> (final) and <code>qty</code>, a constructor that validates qty, <code>getQty()</code>, <code>setQty(int qty)</code> that throws <code>IllegalArgumentException(\"qty must be 1-99\")</code> outside 1–99, and <code>increment()</code> (which must respect the limit too, reusing setQty). Run the demo in the starter.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n        CartLine line = new CartLine(\"Oat milk\", 98);\n        line.increment();\n        System.out.println(line.getQty());\n        try {\n            line.increment();\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n        try {\n            new CartLine(\"Bagel\", 0);\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Rejected: \" + e.getMessage());\n        }\n    }\n}",
"ck": "assert(/private\\s+final\\s+String\\s+name/.test(code) && /private\\s+int\\s+qty/.test(code), \"Make name private final and qty private.\");\nassert(/void\\s+setQty\\s*\\(\\s*int\\s+qty\\s*\\)/.test(code) && /int\\s+getQty\\s*\\(\\s*\\)/.test(code), \"Add getQty() and setQty(int qty).\");\nassert(/increment\\s*\\(\\s*\\)\\s*\\{[^}]*setQty\\s*\\(/.test(code), \"increment() should reuse setQty.\");\nassert(out.trim() === \"99\\nqty must be 1-99\\nRejected: qty must be 1-99\", \"Check the demo output.\");",
"h": "CartLine(String name, int qty) { this.name = name; setQty(qty); } void increment() { setQty(qty + 1); }",
"s": "public class Main {\n    public static void main(String[] args) {\n        CartLine line = new CartLine(\"Oat milk\", 98);\n        line.increment();\n        System.out.println(line.getQty());\n        try {\n            line.increment();\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n        try {\n            new CartLine(\"Bagel\", 0);\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Rejected: \" + e.getMessage());\n        }\n    }\n}\n\nclass CartLine {\n    private final String name;\n    private int qty;\n\n    CartLine(String name, int qty) {\n        this.name = name;\n        setQty(qty);\n    }\n    int getQty() { return qty; }\n    String getName() { return name; }\n    void setQty(int qty) {\n        if (qty < 1 || qty > 99) throw new IllegalArgumentException(\"qty must be 1-99\");\n        this.qty = qty;\n    }\n    void increment() {\n        setQty(qty + 1);\n    }\n}",
"deeper": "<p>Java's four access levels: <code>private</code> (this class only), package-private (no keyword: same package), <code>protected</code> (package plus subclasses), <code>public</code> (everyone). Start private and widen only when needed.</p>\n<p>A getter returning a mutable internal object (like an array or list) leaks control: callers can change it. Return a copy or an unmodifiable view (<code>List.copyOf</code>, Level 5).</p>\n<p>Calling an overridable method from a constructor (like setQty here) is risky once subclasses exist (Level 4); marking the class or method <code>final</code> avoids that.</p>",
"terms": [
[
"encapsulation",
"Hiding data behind methods that control access."
],
[
"private",
"Accessible only inside the class."
],
[
"invariant",
"A rule an object's state must always satisfy."
],
[
"getter / setter",
"Methods that read / change a field."
],
[
"IllegalArgumentException",
"Thrown for invalid method arguments."
]
],
"mistakes": [
"Public fields that let callers break invariants.",
"Setters for every field by reflex.",
"Validation in some methods but not others."
],
"recap": [
"Private fields, public behaviour.",
"Validate in one place; reuse it.",
"Fail fast with exceptions.",
"Expose meaningful operations."
],
"qs": [
{
"q": "Does this compile?",
"w": "code is private to Secret.",
"c": "public class Main {\n    public static void main(String[] args) {\n        Secret s = new Secret();\n        System.out.println(s.code);\n    }\n}\nclass Secret { private int code = 42; }",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The setter enforces the invariant.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Temp t = new Temp();\n        t.set(-500);\n        System.out.println(t.get());\n    }\n}\nclass Temp {\n    private double c;\n    void set(double v) { c = Math.max(v, -273.15); }\n    double get() { return c; }\n}",
"a": "-273.15"
},
{
"q": "Which exception signals an invalid argument?",
"w": "IllegalStateException is for invalid object states.",
"a": "IllegalArgumentException"
},
{
"q": "What's the most restrictive access modifier?",
"w": "Class only.",
"o": [
"private",
"protected",
"public"
],
"a": 0
},
{
"q": "What's printed?",
"w": "getMessage returns the text.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        try {\n            throw new IllegalArgumentException(\"bad qty\");\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}",
"a": "bad qty"
},
{
"q": "What's a rule that must always hold for an object called?",
"w": "Encapsulation protects it.",
"a": [
"invariant",
"an invariant"
]
}
],
"exOut": "Nigel: $37.5\nRefused: Insufficient funds"
},
{
"t": "Static versus instance members",
"m": 12,
"b": "<p>Instance members belong to each object; <strong>static</strong> members belong to the class itself and are shared:</p>\n<pre><code>class Ticket {\n    private static int nextNumber = 1;   // one counter for all tickets\n    private final int number;            // each ticket's own number\n\n    Ticket() { number = nextNumber++; }\n    static int issued() { return nextNumber - 1; }\n}</code></pre>\n<ul><li>Call static methods on the class: <code>Ticket.issued()</code>, <code>Math.max</code>, <code>Integer.parseInt</code>.</li><li>Static methods have no <code>this</code>, so they can't use instance fields directly. That's why <code>main</code> (static) must create objects to call instance methods.</li><li><code>static final</code> fields are constants: <code>public static final double TAX_RATE = 0.0875;</code></li><li><strong>Static factory methods</strong> (<code>Temperature.fromFahrenheit(98.6)</code>, <code>List.of(...)</code>) are a popular alternative to constructors: they have names and can validate or cache.</li></ul>",
"ex": "public class Main {\n    public static void main(String[] args) {\n        Ticket a = new Ticket(), b = new Ticket(), c = new Ticket();\n        System.out.println(a.getNumber() + \" \" + b.getNumber() + \" \" + c.getNumber());\n        System.out.println(\"Issued: \" + Ticket.issued());\n        System.out.println(Money.format(Money.cents(4.5)));\n    }\n}\n\nclass Ticket {\n    private static int nextNumber = 1;\n    private final int number;\n    Ticket() { number = nextNumber++; }\n    int getNumber() { return number; }\n    static int issued() { return nextNumber - 1; }\n}\n\nclass Money {\n    static long cents(double dollars) { return Math.round(dollars * 100); }\n    static String format(long cents) { return String.format(\"$%d.%02d\", cents / 100, cents % 100); }\n}",
"task": "<p>Write a class <code>Temperature</code> with a private final <code>celsius</code> field and a <strong>private</strong> constructor, plus static factory methods <code>ofCelsius(double c)</code> and <code>ofFahrenheit(double f)</code>, a static constant <code>ABSOLUTE_ZERO = -273.15</code> (reject anything colder with <code>IllegalArgumentException</code>), and instance methods <code>celsius()</code> and <code>fahrenheit()</code>. Print <code>Temperature.ofFahrenheit(98.6).celsius()</code> rounded to 1 decimal (<code>37.0</code>) and <code>Temperature.ofCelsius(20).fahrenheit()</code> (<code>68.0</code>).</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/private\\s+Temperature\\s*\\(/.test(code), \"Make the constructor private.\");\nassert(/static\\s+Temperature\\s+ofCelsius\\s*\\(\\s*double/.test(code) && /static\\s+Temperature\\s+ofFahrenheit\\s*\\(\\s*double/.test(code), \"Add static factories ofCelsius and ofFahrenheit.\");\nassert(/static\\s+final\\s+double\\s+ABSOLUTE_ZERO\\s*=\\s*-273\\.15/.test(code), \"Add static final double ABSOLUTE_ZERO = -273.15.\");\nassert(out.trim() === \"37.0\\n68.0\", \"Print 37.0 then 68.0.\");",
"h": "static Temperature ofFahrenheit(double f) { return ofCelsius((f - 32) * 5 / 9); }",
"s": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%.1f%n\", Temperature.ofFahrenheit(98.6).celsius());\n        System.out.println(Temperature.ofCelsius(20).fahrenheit());\n    }\n}\n\nclass Temperature {\n    static final double ABSOLUTE_ZERO = -273.15;\n    private final double celsius;\n\n    private Temperature(double celsius) {\n        this.celsius = celsius;\n    }\n    static Temperature ofCelsius(double c) {\n        if (c < ABSOLUTE_ZERO) throw new IllegalArgumentException(\"Below absolute zero\");\n        return new Temperature(c);\n    }\n    static Temperature ofFahrenheit(double f) {\n        return ofCelsius((f - 32) * 5 / 9);\n    }\n    double celsius() { return celsius; }\n    double fahrenheit() { return celsius * 9 / 5 + 32; }\n}",
"deeper": "<p>Mutable static state (like the ticket counter) is effectively a global variable: convenient, but it makes testing harder (tests share it) and isn't thread-safe without care. Prefer passing objects explicitly; keep static for constants, pure helper methods and factories.</p>\n<p>\"Utility classes\" with only static methods (<code>Math</code>, <code>Arrays</code>, <code>Collections</code>) usually have a private constructor so nobody can instantiate them.</p>\n<p>Static methods can't be overridden (Level 4); they're resolved at compile time by the declared type.</p>",
"terms": [
[
"static field",
"One variable shared by all instances of a class."
],
[
"static method",
"A method called on the class, with no this."
],
[
"static factory method",
"A named static method that creates instances."
],
[
"utility class",
"A class with only static members."
]
],
"mistakes": [
"Using instance fields inside static methods.",
"Shared mutable static state that tests trip over.",
"Calling static methods through an instance (works, but misleading)."
],
"recap": [
"static = belongs to the class.",
"Instance = belongs to each object.",
"static final for constants.",
"Static factories have names and can validate."
],
"qs": [
{
"q": "What's printed?",
"w": "One shared counter.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        new C(); new C();\n        System.out.println(C.count);\n    }\n}\nclass C { static int count; C() { count++; } }",
"a": "2"
},
{
"q": "Can a static method use this?",
"w": "There's no current object.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Called on the class.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Util.twice(21));\n    }\n}\nclass Util { static int twice(int x) { return 2 * x; } }",
"a": "42"
},
{
"q": "Why give a class a private constructor and static factories?",
"w": "List.of, Integer.valueOf.",
"o": [
"Named creation methods that can validate or reuse objects",
"Private constructors are faster",
"Java requires it for static methods"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Instance methods can read static fields.",
"p": 1,
"c": "public class Main {\n    static int x = 5;\n    public static void main(String[] args) {\n        x++;\n        new Main().show();\n    }\n    void show() { System.out.println(x); }\n}",
"a": "6"
},
{
"q": "Which modifier pair declares a constant?",
"w": "public static final double RATE = ...",
"a": "static final"
}
],
"exOut": "1 2 3\nIssued: 3\n$4.50"
},
{
"t": "toString, equals and hashCode",
"m": 14,
"b": "<p>Every class inherits three important methods from <code>Object</code>, and their defaults are rarely what you want:</p>\n<ul><li><code>toString()</code>: used by printing and string concatenation. The default prints <code>Point@1b6d3586</code>; override it to show the fields.</li><li><code>equals(Object o)</code>: the default is identity (<code>==</code>). Override it for <em>value</em> equality (two points with the same x and y are equal).</li><li><code>hashCode()</code>: <strong>must</strong> be overridden whenever equals is, so equal objects have equal hash codes; otherwise <code>HashSet</code> and <code>HashMap</code> (Level 5) silently break.</li></ul>\n<pre><code>@Override\npublic boolean equals(Object o) {\n    if (this == o) return true;\n    if (!(o instanceof Point p)) return false;   // pattern matching instanceof\n    return x == p.x &amp;&amp; y == p.y;\n}",
"ex": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        Point a = new Point(1, 2), b = new Point(1, 2);\n        System.out.println(a);\n        System.out.println((a == b) + \" \" + a.equals(b) + \" \" + (a.hashCode() == b.hashCode()));\n    }\n}\n\nclass Point {\n    private final int x, y;\n    Point(int x, int y) { this.x = x; this.y = y; }\n    @Override\n    public String toString() { return \"(\" + x + \", \" + y + \")\"; }\n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Point p)) return false;\n        return x == p.x && y == p.y;\n    }\n    @Override\n    public int hashCode() { return Objects.hash(x, y); }\n}",
"task": "<p>Give the class <code>Money</code> (long cents, String currency) a <code>toString</code> returning e.g. <code>USD 12.50</code>, an <code>equals</code> comparing both fields (use <code>instanceof</code> with a pattern and <code>currency.equals</code>), and a matching <code>hashCode</code> with <code>Objects.hash</code>. Use <code>@Override</code> on all three. Run the demo.</p>",
"st": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        Money a = new Money(1250, \"USD\"), b = new Money(1250, \"USD\"), c = new Money(1250, \"EUR\");\n        System.out.println(a);\n        System.out.println(a.equals(b) + \" \" + a.equals(c) + \" \" + (a.hashCode() == b.hashCode()));\n    }\n}\n\nclass Money {\n    private final long cents;\n    private final String currency;\n    Money(long cents, String currency) { this.cents = cents; this.currency = currency; }\n}",
"ck": "assert((code.match(/@Override/g) || []).length >= 3, \"Use @Override on toString, equals and hashCode.\");\nassert(/instanceof\\s+Money\\s+\\w+/.test(code), \"Use pattern matching: o instanceof Money m.\");\nassert(/Objects\\.hash\\s*\\(/.test(code), \"Implement hashCode with Objects.hash.\");\nassert(out.trim() === \"USD 12.50\\ntrue false true\", \"Print USD 12.50 then true false true.\");",
"h": "public String toString() { return currency + \" \" + String.format(\"%d.%02d\", cents / 100, cents % 100); }",
"s": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        Money a = new Money(1250, \"USD\"), b = new Money(1250, \"USD\"), c = new Money(1250, \"EUR\");\n        System.out.println(a);\n        System.out.println(a.equals(b) + \" \" + a.equals(c) + \" \" + (a.hashCode() == b.hashCode()));\n    }\n}\n\nclass Money {\n    private final long cents;\n    private final String currency;\n    Money(long cents, String currency) { this.cents = cents; this.currency = currency; }\n\n    @Override\n    public String toString() {\n        return currency + \" \" + String.format(\"%d.%02d\", cents / 100, cents % 100);\n    }\n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Money m)) return false;\n        return cents == m.cents && currency.equals(m.currency);\n    }\n    @Override\n    public int hashCode() {\n        return Objects.hash(cents, currency);\n    }\n}",
"deeper": "<p>The equals contract: reflexive (a.equals(a)), symmetric, transitive, consistent, and <code>a.equals(null)</code> is false. The <code>instanceof</code> check handles null automatically (null is never an instance of anything).</p>\n<p>Why hashCode? Hash-based collections first jump to a bucket by hash code, then call equals within the bucket. If equal objects had different hashes, they'd land in different buckets and a set would hold \"duplicates\".</p>\n<p><code>o instanceof Point p</code> (Java 16+) tests and casts in one step; before, you wrote <code>if (!(o instanceof Point)) return false; Point p = (Point) o;</code>.</p>",
"terms": [
[
"toString",
"Returns a text representation of an object."
],
[
"equals",
"Tests logical (value) equality."
],
[
"hashCode",
"An int consistent with equals, used by hash collections."
],
[
"@Override",
"Annotation asking the compiler to verify an override."
],
[
"pattern matching instanceof",
"o instanceof Type t, testing and binding at once."
]
],
"mistakes": [
"Overriding equals but not hashCode.",
"Writing equals(Point p) instead of equals(Object o) (an overload, not an override).",
"Comparing String fields with == inside equals."
],
"recap": [
"Override toString for readable output.",
"equals for value equality; hashCode to match.",
"@Override catches signature mistakes.",
"Records generate all three."
],
"qs": [
{
"q": "What's printed?",
"w": "The default toString: class name @ hash.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(new Plain().toString().startsWith(\"Plain@\"));\n    }\n}\nclass Plain {}",
"a": "true"
},
{
"q": "What's printed?",
"w": "Without overriding, equals is identity.",
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(new P(1).equals(new P(1)));\n    }\n}\nclass P { int v; P(int v) { this.v = v; } }",
"o": [
"false",
"true"
],
"a": 0
},
{
"q": "What must you override whenever you override equals?",
"w": "Equal objects need equal hashes.",
"a": [
"hashCode",
"hashCode()"
]
},
{
"q": "What's printed?",
"w": "Same inputs, same hash.",
"p": 1,
"c": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Objects.hash(1, \"a\") == Objects.hash(1, \"a\"));\n    }\n}",
"a": "true"
},
{
"q": "What does @Override do?",
"w": "Catches typos.",
"o": [
"Makes the compiler check the method really overrides one",
"Makes the method faster",
"Makes it public"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Tested and cast in one step.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Object o = \"hello\";\n        if (o instanceof String s) System.out.println(s.length());\n    }\n}",
"a": "5"
}
],
"exOut": "(1, 2)\nfalse true true"
},
{
"t": "Records",
"m": 12,
"b": "<p>Many classes just carry data: a point, a money amount, an API response. Writing fields, a constructor, getters, equals, hashCode and toString for each is tedious. A <strong>record</strong> (Java 16+) declares it in one line:</p>\n<pre><code>record Point(int x, int y) {}</code></pre>\n<p>That generates private final fields, a constructor, accessor methods <code>x()</code> and <code>y()</code> (no \"get\" prefix), and value-based <code>equals</code>, <code>hashCode</code> and <code>toString</code> (<code>Point[x=1, y=2]</code>).</p>\n<ul><li>Records are <strong>immutable</strong>: \"changing\" one means creating a new one (<code>withX</code>-style methods return copies).</li><li>Add validation in a <strong>compact constructor</strong>: <code>record Range(int lo, int hi) { Range { if (lo &gt; hi) throw new IllegalArgumentException(); } }</code></li><li>Records can have methods and static factories, and implement interfaces.</li></ul>\n<p>Records are the modern default for data carriers: DTOs, map keys, return values with several parts, and events.</p>",
"ex": "public class Main {\n    record Set(String exercise, double weight, int reps) {\n        Set {\n            if (reps < 1) throw new IllegalArgumentException(\"reps must be positive\");\n        }\n        double volume() { return weight * reps; }\n        Set withWeight(double w) { return new Set(exercise, w, reps); }\n    }\n    public static void main(String[] args) {\n        Set s = new Set(\"Squat\", 185, 5);\n        System.out.println(s);\n        System.out.println(s.exercise() + \" volume: \" + s.volume());\n        Set heavier = s.withWeight(195);\n        System.out.println(heavier + \" | original still \" + s.weight());\n        System.out.println(s.equals(new Set(\"Squat\", 185, 5)));\n    }\n}",
"task": "<p>Declare <code>record LineItem(String sku, int qty, long unitCents)</code> with a compact constructor rejecting <code>qty &lt; 1</code> or <code>unitCents &lt; 0</code> (<code>IllegalArgumentException</code>), a method <code>long totalCents()</code>, and a method <code>LineItem withQty(int newQty)</code>. Print the record for <code>new LineItem(\"PB-12\", 3, 250)</code>, its total, and the total after <code>withQty(5)</code>: <code>LineItem[sku=PB-12, qty=3, unitCents=250]</code>, <code>750</code>, <code>1250</code>.</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/record\\s+LineItem\\s*\\(\\s*String\\s+sku\\s*,\\s*int\\s+qty\\s*,\\s*long\\s+unitCents\\s*\\)/.test(code), \"Declare record LineItem(String sku, int qty, long unitCents).\");\nassert(/LineItem\\s*\\{\\s*if/.test(code) || /LineItem\\s*\\{[^}]*throw/.test(code), \"Validate in a compact constructor: LineItem { if (...) throw ...; }\");\nassert(/withQty\\s*\\(\\s*int\\s+newQty\\s*\\)/.test(code), \"Add LineItem withQty(int newQty).\");\nassert(out.trim() === \"LineItem[sku=PB-12, qty=3, unitCents=250]\\n750\\n1250\", \"Check the three lines.\");",
"h": "record LineItem(String sku, int qty, long unitCents) { LineItem { if (qty < 1 || unitCents < 0) throw new IllegalArgumentException(\"invalid line\"); } long totalCents() { return qty * unitCents; } LineItem withQty(int newQty) { return new LineItem(sku, newQty, unitCents); } }",
"s": "public class Main {\n    record LineItem(String sku, int qty, long unitCents) {\n        LineItem {\n            if (qty < 1 || unitCents < 0) throw new IllegalArgumentException(\"invalid line\");\n        }\n        long totalCents() { return qty * unitCents; }\n        LineItem withQty(int newQty) { return new LineItem(sku, newQty, unitCents); }\n    }\n    public static void main(String[] args) {\n        LineItem item = new LineItem(\"PB-12\", 3, 250);\n        System.out.println(item);\n        System.out.println(item.totalCents());\n        System.out.println(item.withQty(5).totalCents());\n    }\n}",
"deeper": "<p>Records are \"shallowly\" immutable: a record holding a <code>List</code> can't swap the list, but the list's contents can change. Copy mutable inputs in the compact constructor (<code>items = List.copyOf(items);</code>) for true immutability.</p>\n<p>Records can't extend other classes (they implicitly extend <code>java.lang.Record</code>) and can't declare extra instance fields, which keeps them honest data carriers.</p>\n<p>Record patterns (Java 21) destructure records in switch and instanceof: <code>if (obj instanceof Point(int x, int y)) ...</code>, which you'll use with sealed types in Level 4.</p>",
"terms": [
[
"record",
"A concise, immutable data class with generated methods."
],
[
"component",
"A field declared in the record header."
],
[
"accessor",
"The generated method named after a component, like x()."
],
[
"compact constructor",
"Validation code in a record without repeating parameters."
]
],
"mistakes": [
"Calling getX() instead of x() on records.",
"Trying to set a record's field (they're final).",
"Using records for objects with changing state."
],
"recap": [
"record Name(Type a, Type b) {}.",
"Generated constructor, accessors, equals, hashCode, toString.",
"Immutable: return new copies.",
"Compact constructors validate."
],
"qs": [
{
"q": "What's printed?",
"w": "The generated toString.",
"p": 1,
"c": "public class Main {\n    record P(int x, int y) {}\n    public static void main(String[] args) {\n        System.out.println(new P(1, 2));\n    }\n}",
"a": "P[x=1, y=2]"
},
{
"q": "What's printed?",
"w": "Value-based equals.",
"p": 1,
"c": "public class Main {\n    record P(int x, int y) {}\n    public static void main(String[] args) {\n        System.out.println(new P(1, 2).equals(new P(1, 2)));\n    }\n}",
"a": "true"
},
{
"q": "How do you read component x of a record p?",
"w": "Accessors are named after the component.",
"o": [
"p.x()",
"p.getX()",
"p.x"
],
"a": 0
},
{
"q": "Can a record's fields be reassigned?",
"w": "Create a new record instead.",
"o": [
"No, they're final",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The compact constructor validated.",
"p": 1,
"c": "public class Main {\n    record Range(int lo, int hi) {\n        Range { if (lo > hi) throw new IllegalArgumentException(\"lo > hi\"); }\n    }\n    public static void main(String[] args) {\n        try { new Range(5, 1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n    }\n}",
"a": "lo > hi"
},
{
"q": "Which Java version made records standard?",
"w": "Previewed in 14 and 15.",
"o": [
"Java 16",
"Java 8",
"Java 21"
],
"a": 0
}
],
"exOut": "Set[exercise=Squat, weight=185.0, reps=5]\nSquat volume: 925.0\nSet[exercise=Squat, weight=195.0, reps=5] | original still 185.0\ntrue"
},
{
"t": "Enums",
"m": 12,
"b": "<p>An <strong>enum</strong> is a type with a fixed set of named values:</p>\n<pre><code>enum Plan { BASIC, PLUS, PRO }\nPlan p = Plan.PLUS;</code></pre>\n<p>Java enums are full classes: they can have fields, constructors and methods, which makes them far more powerful than constants:</p>\n<pre><code>enum Plan {\n    BASIC(999), PLUS(1999), PRO(3499);\n    private final int monthlyCents;\n    Plan(int monthlyCents) { this.monthlyCents = monthlyCents; }\n    int monthlyCents() { return monthlyCents; }\n}</code></pre>\n<ul><li>Compare with <code>==</code> (each constant is a single object).</li><li><code>values()</code> lists all constants in order; <code>valueOf(\"PRO\")</code> parses a name; <code>name()</code> and <code>ordinal()</code>.</li><li>Switch expressions over enums are checked for exhaustiveness: cover every constant and no default is needed.</li></ul>",
"ex": "public class Main {\n    enum Day {\n        MON, TUE, WED, THU, FRI, SAT, SUN;\n        boolean isWeekend() { return this == SAT || this == SUN; }\n    }\n    public static void main(String[] args) {\n        for (Day d : Day.values()) {\n            if (d.isWeekend()) System.out.print(d + \"(\" + d.ordinal() + \") \");\n        }\n        System.out.println();\n        Day today = Day.valueOf(\"WED\");\n        String plan = switch (today) {\n            case MON, WED, FRI -> \"strength\";\n            case TUE, THU -> \"cardio\";\n            case SAT, SUN -> \"rest\";\n        };\n        System.out.println(today + \": \" + plan);\n    }\n}",
"task": "<p>Declare <code>enum Size</code> with constants <code>SMALL(\"S\", 12)</code>, <code>MEDIUM(\"M\", 16)</code>, <code>LARGE(\"L\", 20)</code>, each storing a code and ounces, with accessors <code>code()</code> and <code>ounces()</code> and a static method <code>fromCode(String c)</code> that loops over <code>values()</code> and throws <code>IllegalArgumentException</code> for unknown codes. Print <code>Size.fromCode(\"M\").ounces()</code> (<code>16</code>), the total ounces of all sizes (<code>48</code>), and the message for <code>fromCode(\"XL\")</code> (<code>Unknown size: XL</code>).</p>",
"st": "public class Main {\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/enum\\s+Size/.test(code) && /SMALL\\s*\\(\\s*\"S\"\\s*,\\s*12\\s*\\)/.test(code), \"Declare enum Size with SMALL(\\\"S\\\", 12), MEDIUM and LARGE.\");\nassert(/static\\s+Size\\s+fromCode\\s*\\(\\s*String\\s+c\\s*\\)/.test(code) && /values\\(\\)/.test(code), \"Write static Size fromCode(String c) using values().\");\nassert(out.trim() === \"16\\n48\\nUnknown size: XL\", \"Print 16, 48 and Unknown size: XL.\");",
"h": "for (Size s : values()) if (s.code.equals(c)) return s; throw new IllegalArgumentException(\"Unknown size: \" + c);",
"s": "public class Main {\n    enum Size {\n        SMALL(\"S\", 12), MEDIUM(\"M\", 16), LARGE(\"L\", 20);\n        private final String code;\n        private final int ounces;\n        Size(String code, int ounces) { this.code = code; this.ounces = ounces; }\n        String code() { return code; }\n        int ounces() { return ounces; }\n        static Size fromCode(String c) {\n            for (Size s : values()) if (s.code.equals(c)) return s;\n            throw new IllegalArgumentException(\"Unknown size: \" + c);\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(Size.fromCode(\"M\").ounces());\n        int total = 0;\n        for (Size s : Size.values()) total += s.ounces();\n        System.out.println(total);\n        try {\n            Size.fromCode(\"XL\");\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}",
"deeper": "<p>Unlike TypeScript enums, Java enums are type-safe objects: you can't pass an arbitrary int where a <code>Plan</code> is expected, and they serialise by name. They're the idiomatic choice in Java.</p>\n<p><code>EnumMap</code> and <code>EnumSet</code> are extremely fast collections specialised for enum keys (internally arrays and bit sets).</p>\n<p>Avoid persisting <code>ordinal()</code> (the position): reordering constants changes it. Store <code>name()</code> or an explicit code, as in this task.</p>",
"terms": [
[
"enum",
"A type with a fixed set of named constant objects."
],
[
"values()",
"Returns all constants in declaration order."
],
[
"valueOf",
"Converts a constant's name to the constant."
],
[
"ordinal",
"A constant's position, starting at 0."
],
[
"EnumMap / EnumSet",
"Fast collections for enum keys."
]
],
"mistakes": [
"Storing ordinal() in files or databases.",
"Comparing enums with equals when == is clearer (both work).",
"Using strings where an enum would prevent typos."
],
"recap": [
"enum Name { A, B, C }.",
"Constants can have fields and methods.",
"values(), valueOf(), name(), ordinal().",
"Exhaustive switch without default."
],
"qs": [
{
"q": "What's printed?",
"w": "Zero-based position; three constants.",
"p": 1,
"c": "public class Main {\n    enum C { RED, GREEN, BLUE }\n    public static void main(String[] args) {\n        System.out.println(C.BLUE.ordinal() + \" \" + C.values().length);\n    }\n}",
"a": "2 3"
},
{
"q": "What's printed?",
"w": "One object per constant.",
"p": 1,
"c": "public class Main {\n    enum C { RED, GREEN }\n    public static void main(String[] args) {\n        System.out.println(C.valueOf(\"GREEN\") == C.GREEN);\n    }\n}",
"a": "true"
},
{
"q": "What does valueOf(\"PURPLE\") do if no such constant exists?",
"w": "Validate or catch.",
"o": [
"Throws IllegalArgumentException",
"Returns null",
"Returns the first constant"
],
"a": 0
},
{
"q": "Why not store ordinal() in a database?",
"w": "Store name() or a code.",
"o": [
"Reordering constants changes the numbers",
"It's too slow",
"ordinal can be negative"
],
"a": 0
},
{
"q": "What's printed?",
"w": "30 + 1.",
"p": 1,
"c": "public class Main {\n    enum Coin {\n        PENNY(1), DIME(10);\n        final int cents;\n        Coin(int c) { cents = c; }\n    }\n    public static void main(String[] args) {\n        System.out.println(Coin.DIME.cents * 3 + Coin.PENNY.cents);\n    }\n}",
"a": "31"
},
{
"q": "Which collection is optimised for enum keys?",
"w": "Array-backed.",
"o": [
"EnumMap",
"TreeMap",
"ArrayList"
],
"a": 0
}
],
"exOut": "SAT(5) SUN(6) \nWED: strength"
},
{
"t": "References, null and NullPointerException",
"m": 12,
"b": "<p>A variable of a class type holds a <strong>reference</strong> (an arrow to an object), or <code>null</code> (no object). Calling a method on null throws <code>NullPointerException</code> (NPE), the most common Java runtime error. Modern Java's \"helpful NullPointerExceptions\" say exactly which expression was null.</p>\n<p>Defences, from best to worst:</p>\n<ul><li><strong>Don't create nulls</strong>: initialise fields, return empty collections instead of null, use records with validated components.</li><li><strong>Validate at boundaries</strong>: <code>this.name = Objects.requireNonNull(name, \"name\");</code> fails fast in the constructor, close to the cause.</li><li><strong>Model absence explicitly</strong>: <code>Optional&lt;T&gt;</code> as a return type (Level 6).</li><li><strong>Check</strong>: <code>if (x != null)</code>, or <code>Objects.requireNonNullElse(x, fallback)</code>.</li></ul>\n<p>Also remember aliasing: two variables can reference the same object, so a change through one is visible through the other. Passing an object to a method passes a copy of the reference, not a copy of the object.</p>",
"ex": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        String nickname = null;\n        System.out.println(Objects.requireNonNullElse(nickname, \"friend\"));\n        try {\n            new Member(null);\n        } catch (NullPointerException e) {\n            System.out.println(\"Caught: \" + e.getMessage());\n        }\n        StringBuilder a = new StringBuilder(\"hi\");\n        StringBuilder b = a;\n        b.append(\"!\");\n        System.out.println(a);\n    }\n}\n\nclass Member {\n    private final String name;\n    Member(String name) { this.name = Objects.requireNonNull(name, \"name must not be null\"); }\n}",
"task": "<p>Make <code>Order</code> null-safe: in the constructor, reject a null customer with <code>Objects.requireNonNull(customer, \"customer\")</code>, and treat a null notes argument as <code>\"\"</code> using <code>Objects.requireNonNullElse</code>. Make <code>getItems()</code> return a copy (<code>items.clone()</code>) so callers can't change the order's array. Run the demo.</p>",
"st": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        Order o = new Order(\"Ana\", null, new String[]{\"latte\", \"bagel\"});\n        System.out.println(\"[\" + o.getNotes() + \"]\");\n        o.getItems()[0] = \"HACKED\";\n        System.out.println(o.getItems()[0]);\n        try {\n            new Order(null, \"x\", new String[0]);\n        } catch (NullPointerException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n\nclass Order {\n    private final String customer;\n    private final String notes;\n    private final String[] items;\n    Order(String customer, String notes, String[] items) {\n        this.customer = customer;\n        this.notes = notes;\n        this.items = items;\n    }\n    String getNotes() { return notes; }\n    String[] getItems() { return items; }\n}",
"ck": "assert(/requireNonNull\\s*\\(\\s*customer\\s*,\\s*\"customer\"\\s*\\)/.test(code), \"Use Objects.requireNonNull(customer, \\\"customer\\\").\");\nassert(/requireNonNullElse\\s*\\(\\s*notes\\s*,\\s*\"\"\\s*\\)/.test(code), \"Use Objects.requireNonNullElse(notes, \\\"\\\").\");\nassert(/\\.clone\\(\\)/.test(code), \"Return a copy from getItems().\");\nassert(out.trim() === \"[]\\nlatte\\ncustomer\", \"Print [], latte, customer.\");",
"h": "this.customer = Objects.requireNonNull(customer, \"customer\"); ... String[] getItems() { return items.clone(); }",
"s": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        Order o = new Order(\"Ana\", null, new String[]{\"latte\", \"bagel\"});\n        System.out.println(\"[\" + o.getNotes() + \"]\");\n        o.getItems()[0] = \"HACKED\";\n        System.out.println(o.getItems()[0]);\n        try {\n            new Order(null, \"x\", new String[0]);\n        } catch (NullPointerException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n\nclass Order {\n    private final String customer;\n    private final String notes;\n    private final String[] items;\n    Order(String customer, String notes, String[] items) {\n        this.customer = Objects.requireNonNull(customer, \"customer\");\n        this.notes = Objects.requireNonNullElse(notes, \"\");\n        this.items = items.clone();\n    }\n    String getNotes() { return notes; }\n    String[] getItems() { return items.clone(); }\n}",
"deeper": "<p>The solution also clones the array in the constructor (\"defensive copy in\"), so the caller can't change the order by modifying their original array later. Copy in, copy out: the two halves of protecting mutable internals.</p>\n<p>Tony Hoare called null references his \"billion-dollar mistake\". Kotlin (Level-wise, a later course) builds null safety into the type system (<code>String?</code>), much like TypeScript's strictNullChecks; Java relies on discipline, annotations (<code>@Nullable</code>) and tools like NullAway.</p>\n<p>\"Helpful NullPointerExceptions\" (Java 14+) produce messages like <em>Cannot invoke \"String.length()\" because \"name\" is null</em>, which makes NPEs much faster to fix.</p>",
"terms": [
[
"reference",
"A variable's pointer to an object."
],
[
"null",
"A reference to no object."
],
[
"NullPointerException",
"Thrown when using a null reference."
],
[
"defensive copy",
"Copying mutable data in or out to protect an object."
],
[
"Objects.requireNonNull",
"Throws immediately if a value is null."
]
],
"mistakes": [
"Returning null instead of an empty array or collection.",
"Exposing internal arrays through getters.",
"Checking for null far from where it was introduced."
],
"recap": [
"Avoid creating nulls.",
"requireNonNull at boundaries.",
"Defensive copies in and out.",
"Aliasing: one object, many references."
],
"qs": [
{
"q": "What happens when you call a method on null?",
"w": "The most common Java runtime error.",
"o": [
"NullPointerException",
"It returns null",
"Nothing"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The fallback's length.",
"p": 1,
"c": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        String s = null;\n        System.out.println(Objects.requireNonNullElse(s, \"default\").length());\n    }\n}",
"a": "7"
},
{
"q": "What's printed?",
"w": "The method changed the shared object.",
"p": 1,
"c": "public class Main {\n    static void rename(StringBuilder sb) { sb.append(\"2\"); }\n    public static void main(String[] args) {\n        StringBuilder x = new StringBuilder(\"v\");\n        rename(x);\n        System.out.println(x);\n    }\n}",
"a": "v2"
},
{
"q": "What's printed?",
"w": "Reassigning the parameter doesn't affect the caller.",
"c": "public class Main {\n    static void reset(StringBuilder sb) { sb = new StringBuilder(\"new\"); }\n    public static void main(String[] args) {\n        StringBuilder x = new StringBuilder(\"old\");\n        reset(x);\n        System.out.println(x);\n    }\n}",
"o": [
"old",
"new"
],
"a": 0
},
{
"q": "What should a method return instead of a null array when there are no results?",
"w": "Callers can loop without checks.",
"o": [
"An empty array",
"null",
"-1"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Concatenation prints \"null\" without throwing.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        String s = null;\n        System.out.println(\"value: \" + s);\n    }\n}",
"a": "value: null"
}
],
"exOut": "friend\nCaught: name must not be null\nhi!"
},
{
"t": "Level project: a gym-membership system",
"m": 35,
"project": true,
"b": "<p>Model a small gym's memberships with everything from this level. Requirements:</p>\n<ul><li><code>enum Plan</code>: <code>BASIC(2999, 8)</code>, <code>PLUS(4499, 20)</code>, <code>UNLIMITED(6999, Integer.MAX_VALUE)</code> with monthly price in cents and visits allowed per month; accessors.</li><li><code>record Visit(String date, String area)</code> with a compact constructor rejecting blank dates.</li><li><code>class Member</code>: private final <code>id</code> (assigned from a static counter starting at 1), private final <code>name</code> (requireNonNull), private <code>plan</code> and a private <code>Visit[]</code> with a count (capacity 31). Methods: <code>checkIn(Visit v)</code> throwing <code>IllegalStateException(\"Visit limit reached for PLAN\")</code> when the plan's limit is hit; <code>upgrade(Plan p)</code> rejecting downgrades (compare ordinals) with <code>IllegalArgumentException</code>; <code>visitsThisMonth()</code>; and <code>toString()</code> like <code>#1 Nigel (BASIC, 2 visits)</code>.</li><li><code>static long monthlyRevenue(Member[] members)</code>.</li></ul>\n<p>The demo must print:</p>\n<pre><code>#1 Nigel (BASIC, 8 visits)\nVisit limit reached for BASIC\n#1 Nigel (PLUS, 9 visits)\nCannot downgrade from PLUS to BASIC\n#2 Ana (UNLIMITED, 0 visits)\nRevenue: $114.98</code></pre>",
"ex": "public class Main {\n    enum Level { LOW, MID, HIGH }\n    public static void main(String[] args) {\n        Level a = Level.MID, b = Level.LOW;\n        System.out.println(b.ordinal() < a.ordinal() ? \"downgrade\" : \"ok\");\n    }\n}",
"task": "<p>Build the membership system above the demo in the starter.</p>",
"st": "import java.util.Objects;\n\npublic class Main {\n    // enum Plan, record Visit, class Member, monthlyRevenue\n\n    public static void main(String[] args) {\n        Member nigel = new Member(\"Nigel\", Plan.BASIC);\n        for (int day = 1; day <= 8; day++) nigel.checkIn(new Visit(\"2026-11-\" + day, \"weights\"));\n        System.out.println(nigel);\n        try { nigel.checkIn(new Visit(\"2026-11-9\", \"cardio\")); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }\n        nigel.upgrade(Plan.PLUS);\n        nigel.checkIn(new Visit(\"2026-11-9\", \"cardio\"));\n        System.out.println(nigel);\n        try { nigel.upgrade(Plan.BASIC); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n        Member ana = new Member(\"Ana\", Plan.UNLIMITED);\n        System.out.println(ana);\n        System.out.printf(\"Revenue: $%.2f%n\", monthlyRevenue(new Member[]{nigel, ana}) / 100.0);\n    }\n}",
"ck": "assert(/enum\\s+Plan/.test(code) && /BASIC\\s*\\(\\s*2999\\s*,\\s*8\\s*\\)/.test(code), \"Declare enum Plan with BASIC(2999, 8), PLUS and UNLIMITED.\");\nassert(/record\\s+Visit\\s*\\(\\s*String\\s+date\\s*,\\s*String\\s+area\\s*\\)/.test(code), \"Declare record Visit(String date, String area).\");\nassert(/class\\s+Member/.test(code) && /private\\s+static\\s+int\\s+\\w+\\s*=\\s*1/.test(code), \"Member needs a private static counter starting at 1 for ids.\");\nassert(/private\\s+final\\s+String\\s+name/.test(code) && /requireNonNull/.test(code), \"name should be private final and checked with requireNonNull.\");\nassert(/@Override/.test(code) && /public\\s+String\\s+toString/.test(code), \"Override toString.\");\nassert(/static\\s+long\\s+monthlyRevenue\\s*\\(\\s*Member\\[\\]\\s+members\\s*\\)/.test(code), \"Write static long monthlyRevenue(Member[] members).\");\nassert(out.trim() === \"#1 Nigel (BASIC, 8 visits)\\nVisit limit reached for BASIC\\n#1 Nigel (PLUS, 9 visits)\\nCannot downgrade from PLUS to BASIC\\n#2 Ana (UNLIMITED, 0 visits)\\nRevenue: $114.98\", \"Check the demo output line by line.\");",
"h": "In upgrade: if (p.ordinal() < plan.ordinal()) throw new IllegalArgumentException(\"Cannot downgrade from \" + plan + \" to \" + p);",
"s": "import java.util.Objects;\n\npublic class Main {\n    enum Plan {\n        BASIC(2999, 8), PLUS(4499, 20), UNLIMITED(6999, Integer.MAX_VALUE);\n        private final long monthlyCents;\n        private final int visitLimit;\n        Plan(long monthlyCents, int visitLimit) { this.monthlyCents = monthlyCents; this.visitLimit = visitLimit; }\n        long monthlyCents() { return monthlyCents; }\n        int visitLimit() { return visitLimit; }\n    }\n\n    record Visit(String date, String area) {\n        Visit {\n            if (date == null || date.isBlank()) throw new IllegalArgumentException(\"date is required\");\n        }\n    }\n\n    static class Member {\n        private static int nextId = 1;\n        private final int id;\n        private final String name;\n        private Plan plan;\n        private final Visit[] visits = new Visit[31];\n        private int visitCount = 0;\n\n        Member(String name, Plan plan) {\n            this.id = nextId++;\n            this.name = Objects.requireNonNull(name, \"name\");\n            this.plan = Objects.requireNonNull(plan, \"plan\");\n        }\n        void checkIn(Visit v) {\n            if (visitCount >= plan.visitLimit()) throw new IllegalStateException(\"Visit limit reached for \" + plan);\n            if (visitCount >= visits.length) throw new IllegalStateException(\"Visit log is full\");\n            visits[visitCount++] = v;\n        }\n        void upgrade(Plan p) {\n            if (p.ordinal() < plan.ordinal()) throw new IllegalArgumentException(\"Cannot downgrade from \" + plan + \" to \" + p);\n            plan = p;\n        }\n        int visitsThisMonth() { return visitCount; }\n        Plan plan() { return plan; }\n        @Override\n        public String toString() {\n            return \"#\" + id + \" \" + name + \" (\" + plan + \", \" + visitCount + \" visits)\";\n        }\n    }\n\n    static long monthlyRevenue(Member[] members) {\n        long total = 0;\n        for (Member m : members) total += m.plan().monthlyCents();\n        return total;\n    }\n\n    public static void main(String[] args) {\n        Member nigel = new Member(\"Nigel\", Plan.BASIC);\n        for (int day = 1; day <= 8; day++) nigel.checkIn(new Visit(\"2026-11-\" + day, \"weights\"));\n        System.out.println(nigel);\n        try { nigel.checkIn(new Visit(\"2026-11-9\", \"cardio\")); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }\n        nigel.upgrade(Plan.PLUS);\n        nigel.checkIn(new Visit(\"2026-11-9\", \"cardio\"));\n        System.out.println(nigel);\n        try { nigel.upgrade(Plan.BASIC); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n        Member ana = new Member(\"Ana\", Plan.UNLIMITED);\n        System.out.println(ana);\n        System.out.printf(\"Revenue: $%.2f%n\", monthlyRevenue(new Member[]{nigel, ana}) / 100.0);\n    }\n}",
"deeper": "<p>The solution nests the types inside Main (<code>static class Member</code>, nested enum and record). Nested types are a neat way to keep a single-file program organised; in a real project each would be its own file in a package.</p>\n<p>Comparing ordinals for \"upgrade\" ties business rules to declaration order. That's acceptable when the order <em>is</em> the rule (and documented); otherwise add an explicit <code>tier</code> field.</p>\n<p>A fixed-size <code>Visit[31]</code> with a count is how collections work internally; in Level 5 you'll replace it with an <code>ArrayList&lt;Visit&gt;</code> that grows automatically.</p>",
"terms": [
[
"domain model",
"Classes representing a business's concepts and rules."
],
[
"nested class",
"A class declared inside another class."
],
[
"business rule",
"A requirement of the domain, like visit limits."
]
],
"mistakes": [
"Public mutable fields bypassing the rules.",
"Rules scattered across main instead of inside the classes.",
"Using strings for plans instead of an enum."
],
"recap": [
"Enums for fixed choices with data.",
"Records for immutable values.",
"Classes protect state and rules.",
"Static counters for ids (carefully)."
],
"mac": "<p>Split the project into files on your Mac: <code>Plan.java</code>, <code>Visit.java</code>, <code>Member.java</code> and <code>Main.java</code> in one folder, then compile everything with <code>javac *.java</code> and run <code>java Main</code>. That's the normal multi-file workflow before build tools (Level 7).</p>",
"qs": [
{
"q": "What's printed?",
"w": "Enums compare by declaration order.",
"p": 1,
"c": "public class Main {\n    enum P { BASIC, PLUS, PRO }\n    public static void main(String[] args) {\n        System.out.println(P.PRO.compareTo(P.BASIC) > 0);\n    }\n}",
"a": "true"
},
{
"q": "Which type suits a Visit (date, area) that never changes?",
"w": "Immutable data.",
"o": [
"A record",
"An enum",
"A mutable class with setters"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The third id.",
"p": 1,
"c": "public class Main {\n    static class Id { static int next = 1; final int id = next++; }\n    public static void main(String[] args) {\n        new Id(); new Id();\n        System.out.println(new Id().id);\n    }\n}",
"a": "3"
},
{
"q": "Why does Member validate visits inside checkIn rather than in main?",
"w": "Encapsulation.",
"o": [
"So no caller can bypass the rule",
"main can't throw exceptions",
"It's faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Cents to dollars.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"%.2f%n\", (2999 + 6999) / 100.0);\n    }\n}",
"a": "99.98"
},
{
"q": "Which collection will replace the Visit[31] array in Level 5?",
"w": "It grows automatically.",
"o": [
"ArrayList<Visit>",
"Visit[][]",
"HashMap<Visit>"
],
"a": 0
}
],
"exOut": "downgrade"
}
],
"predict": [
{
"c": "public class Main {\n    record R(int a) {}\n    public static void main(String[] args) {\n        System.out.println(new R(1) == new R(1));\n    }\n}",
"o": [
"false",
"true"
],
"a": "false",
"why": "== compares references, even for records."
},
{
"c": "public class Main {\n    static class C { int n; C(int n) { this.n = n; } }\n    public static void main(String[] args) {\n        C a = new C(1);\n        C b = a;\n        b = new C(2);\n        System.out.println(a.n);\n    }\n}",
"o": [
"1",
"2"
],
"a": "1",
"why": "b was re-pointed; a is unchanged."
},
{
"c": "public class Main {\n    enum E { X, Y, Z }\n    public static void main(String[] args) {\n        System.out.println(E.values()[1]);\n    }\n}",
"o": [
"Y",
"1",
"X"
],
"a": "Y",
"why": "Index 1."
},
{
"c": "public class Main {\n    static class T { static int s; int i; T() { s++; i++; } }\n    public static void main(String[] args) {\n        new T(); T t = new T();\n        System.out.println(T.s + \" \" + t.i);\n    }\n}",
"o": [
"2 1",
"2 2",
"1 1"
],
"a": "2 1",
"why": "s is shared; i is per object."
},
{
"c": "public class Main {\n    record P(String name) {}\n    public static void main(String[] args) {\n        System.out.println(new P(\"Ada\").name().length());\n    }\n}",
"o": [
"3",
"4"
],
"a": "3",
"why": "The accessor returns \"Ada\"."
},
{
"c": "public class Main {\n    static class A { public String toString() { return \"A!\"; } }\n    public static void main(String[] args) {\n        System.out.println(\"Got \" + new A());\n    }\n}",
"o": [
"Got A!",
"Got A@..."
],
"a": "Got A!",
"why": "Concatenation calls toString."
},
{
"c": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Objects.equals(null, null) + \" \" + Objects.equals(\"a\", null));\n    }\n}",
"o": [
"true false",
"false false",
"NullPointerException"
],
"a": "true false",
"why": "Objects.equals is null-safe."
},
{
"c": "public class Main {\n    static class W { private int v = 1; int get() { return v; } }\n    public static void main(String[] args) {\n        W w = new W();\n        System.out.println(w.get() + w.get());\n    }\n}",
"o": [
"2",
"11"
],
"a": "2",
"why": "Integer addition."
},
{
"c": "public class Main {\n    enum S { A, B }\n    public static void main(String[] args) {\n        S s = S.B;\n        String r = switch (s) { case A -> \"first\"; case B -> \"second\"; };\n        System.out.println(r);\n    }\n}",
"o": [
"second",
"first"
],
"a": "second",
"why": "Exhaustive enum switch."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        String a = \"hi\", b = null;\n        System.out.println(a.equals(b));\n    }\n}",
"o": [
"false",
"NullPointerException"
],
"a": "false",
"why": "equals(null) is false."
}
],
"bugs": [
{
"c": "public class Main {\n    static class Item {\n        String name;\n        Item(String name) { name = name; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Item(\"Bagel\").name);\n    }\n}",
"o": "Bagel",
"tip": "The parameter shadows the field: use this.name.",
"fix": "public class Main {\n    static class Item {\n        String name;\n        Item(String name) { this.name = name; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Item(\"Bagel\").name);\n    }\n}"
},
{
"c": "public class Main {\n    static class P {\n        int x;\n        P(int x) { this.x = x; }\n        public boolean equals(P other) { return x == other.x; }\n    }\n    public static void main(String[] args) {\n        Object a = new P(1);\n        System.out.println(a.equals(new P(1)));\n    }\n}",
"o": "true",
"tip": "equals must take Object to override (add @Override to catch this).",
"fix": "public class Main {\n    static class P {\n        int x;\n        P(int x) { this.x = x; }\n        @Override\n        public boolean equals(Object o) { return o instanceof P p && x == p.x; }\n        @Override\n        public int hashCode() { return Integer.hashCode(x); }\n    }\n    public static void main(String[] args) {\n        Object a = new P(1);\n        System.out.println(a.equals(new P(1)));\n    }\n}"
},
{
"c": "public class Main {\n    record Point(int x, int y) {}\n    public static void main(String[] args) {\n        Point p = new Point(1, 2);\n        System.out.println(p.getX());\n    }\n}",
"o": "1",
"tip": "Record accessors are named after the component: x().",
"fix": "public class Main {\n    record Point(int x, int y) {}\n    public static void main(String[] args) {\n        Point p = new Point(1, 2);\n        System.out.println(p.x());\n    }\n}"
},
{
"c": "public class Main {\n    static class Counter {\n        int count;\n        static void inc() { count++; }\n    }\n    public static void main(String[] args) {\n        Counter c = new Counter();\n        c.inc();\n        System.out.println(c.count);\n    }\n}",
"o": "1",
"tip": "A static method can't use an instance field: make inc an instance method.",
"fix": "public class Main {\n    static class Counter {\n        int count;\n        void inc() { count++; }\n    }\n    public static void main(String[] args) {\n        Counter c = new Counter();\n        c.inc();\n        System.out.println(c.count);\n    }\n}"
},
{
"c": "public class Main {\n    enum Plan { BASIC, PRO }\n    public static void main(String[] args) {\n        Plan p = Plan.valueOf(\"pro\");\n        System.out.println(p);\n    }\n}",
"o": "PRO",
"tip": "valueOf is case-sensitive: uppercase the input.",
"fix": "public class Main {\n    enum Plan { BASIC, PRO }\n    public static void main(String[] args) {\n        Plan p = Plan.valueOf(\"pro\".toUpperCase());\n        System.out.println(p);\n    }\n}"
},
{
"c": "public class Main {\n    static class Account {\n        private double balance;\n        void withdraw(double amt) { balance -= amt; }\n        double getBalance() { return balance; }\n    }\n    public static void main(String[] args) {\n        Account a = new Account();\n        a.withdraw(50);\n        System.out.println(a.getBalance());\n    }\n}",
"o": "0.0",
"tip": "Protect the invariant: ignore (or reject) withdrawals larger than the balance.",
"fix": "public class Main {\n    static class Account {\n        private double balance;\n        void withdraw(double amt) { if (amt <= balance) balance -= amt; }\n        double getBalance() { return balance; }\n    }\n    public static void main(String[] args) {\n        Account a = new Account();\n        a.withdraw(50);\n        System.out.println(a.getBalance());\n    }\n}"
},
{
"c": "public class Main {\n    static class Box { String label; }\n    public static void main(String[] args) {\n        Box b = new Box();\n        System.out.println(b.label.toUpperCase());\n    }\n}",
"o": "UNLABELLED",
"tip": "label is null: give the field a default value \"unlabelled\".",
"fix": "public class Main {\n    static class Box { String label = \"unlabelled\"; }\n    public static void main(String[] args) {\n        Box b = new Box();\n        System.out.println(b.label.toUpperCase());\n    }\n}"
},
{
"c": "public class Main {\n    static class Shelf {\n        private final String[] items;\n        Shelf(String[] items) { this.items = items; }\n        String first() { return items[0]; }\n    }\n    public static void main(String[] args) {\n        String[] stock = {\"oats\", \"rice\"};\n        Shelf s = new Shelf(stock);\n        stock[0] = \"GONE\";\n        System.out.println(s.first());\n    }\n}",
"o": "oats",
"tip": "Make a defensive copy in the constructor.",
"fix": "public class Main {\n    static class Shelf {\n        private final String[] items;\n        Shelf(String[] items) { this.items = items.clone(); }\n        String first() { return items[0]; }\n    }\n    public static void main(String[] args) {\n        String[] stock = {\"oats\", \"rice\"};\n        Shelf s = new Shelf(stock);\n        stock[0] = \"GONE\";\n        System.out.println(s.first());\n    }\n}"
}
]
});
