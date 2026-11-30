/* generated from course-src/java/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Inheritance, interfaces and exceptions",
"blurb": "Extending classes, polymorphism and dynamic dispatch, abstract classes, interfaces with default methods, sealed hierarchies with pattern-matching switch, composition over inheritance, and exceptions: try/catch/finally, checked versus unchecked, custom exceptions and try-with-resources, ending with a payment-processing pipeline.",
"lessons": [
{
"t": "Inheritance and super",
"m": 14,
"b": "<p>A class can <code>extend</code> another, inheriting its fields and methods and adding or changing behaviour:</p>\n<pre><code>class Employee {\n    protected final String name;\n    Employee(String name) { this.name = name; }\n    double weeklyPay() { return 0; }\n}\nclass Hourly extends Employee {\n    private final double rate, hours;\n    Hourly(String name, double rate, double hours) {\n        super(name);                 // run the parent constructor first\n        this.rate = rate; this.hours = hours;\n    }\n    @Override\n    double weeklyPay() { return rate * hours; }\n}</code></pre>\n<ul><li><code>super(...)</code> calls the parent constructor (must be first); <code>super.method()</code> calls the parent's version of a method.</li><li><code>protected</code> members are visible to subclasses.</li><li>Java has <strong>single inheritance</strong> of classes: one parent each. Every class ultimately extends <code>Object</code>.</li><li><code>final class</code> can't be extended; <code>final</code> methods can't be overridden.</li></ul>",
"ex": "public class Main {\n    static class Vehicle {\n        protected final String plate;\n        Vehicle(String plate) { this.plate = plate; }\n        int wheels() { return 4; }\n        String describe() { return plate + \" with \" + wheels() + \" wheels\"; }\n    }\n    static class Motorbike extends Vehicle {\n        Motorbike(String plate) { super(plate); }\n        @Override int wheels() { return 2; }\n    }\n    static class Truck extends Vehicle {\n        private final int axles;\n        Truck(String plate, int axles) { super(plate); this.axles = axles; }\n        @Override int wheels() { return axles * 4; }\n        @Override String describe() { return \"Truck \" + super.describe(); }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Vehicle(\"ABC-123\").describe());\n        System.out.println(new Motorbike(\"MOTO-7\").describe());\n        System.out.println(new Truck(\"BIG-1\", 3).describe());\n    }\n}",
"task": "<p>Write <code>static class Account</code> (protected <code>balance</code>, <code>deposit</code>, <code>withdraw</code> that refuses overdrafts and returns a boolean, <code>monthEnd()</code> doing nothing) and <code>static class Savings extends Account</code> whose <code>monthEnd()</code> adds 1% interest (call <code>super.monthEnd()</code> first), and <code>static class Checking extends Account</code> whose <code>withdraw</code> allows going down to -100 (an overdraft limit). Run the demo.</p>",
"st": "public class Main {\n    // Account, Savings, Checking\n\n    public static void main(String[] args) {\n        Account s = new Savings();\n        s.deposit(1000);\n        s.monthEnd();\n        Account c = new Checking();\n        c.deposit(50);\n        System.out.println(s.balance + \" \" + c.withdraw(120) + \" \" + c.balance + \" \" + c.withdraw(100));\n    }\n}",
"ck": "assert(/class\\s+Savings\\s+extends\\s+Account/.test(code) && /class\\s+Checking\\s+extends\\s+Account/.test(code), \"Declare Savings and Checking extending Account.\");\nassert(/super\\.monthEnd\\s*\\(\\s*\\)/.test(code), \"Call super.monthEnd() in Savings.\");\nassert((code.match(/@Override/g) || []).length >= 2, \"Mark the overrides with @Override.\");\nassert(out.trim() === \"1010.0 true -70.0 false\", \"Print 1010.0 true -70.0 false.\");",
"h": "Checking: @Override boolean withdraw(double amt) { if (balance - amt < -100) return false; balance -= amt; return true; }",
"s": "public class Main {\n    static class Account {\n        protected double balance;\n        void deposit(double amt) { balance += amt; }\n        boolean withdraw(double amt) {\n            if (amt > balance) return false;\n            balance -= amt;\n            return true;\n        }\n        void monthEnd() { }\n    }\n    static class Savings extends Account {\n        @Override\n        void monthEnd() {\n            super.monthEnd();\n            balance *= 1.01;\n        }\n    }\n    static class Checking extends Account {\n        @Override\n        boolean withdraw(double amt) {\n            if (balance - amt < -100) return false;\n            balance -= amt;\n            return true;\n        }\n    }\n\n    public static void main(String[] args) {\n        Account s = new Savings();\n        s.deposit(1000);\n        s.monthEnd();\n        Account c = new Checking();\n        c.deposit(50);\n        System.out.println(s.balance + \" \" + c.withdraw(120) + \" \" + c.balance + \" \" + c.withdraw(100));\n    }\n}",
"deeper": "<p>Inheritance is an \"is-a\" relationship: a Savings account <em>is an</em> Account and can be used anywhere an Account is expected (the Liskov substitution principle). If a subclass would break the parent's promises (a \"Checking\" that can't withdraw), inheritance is the wrong tool.</p>\n<p>Deep inheritance hierarchies become fragile: a change in a base class ripples through every subclass (\"fragile base class problem\"). Modern Java design favours interfaces and composition, covered later this level.</p>\n<p>Constructors aren't inherited; every subclass constructor calls a parent constructor, implicitly <code>super()</code> if you don't write one, which fails to compile if the parent has no no-argument constructor.</p>",
"terms": [
[
"inheritance",
"A class acquiring fields and methods from a parent class."
],
[
"extends",
"Declares the parent class."
],
[
"super",
"Refers to the parent's constructor or methods."
],
[
"protected",
"Visible to subclasses (and the package)."
],
[
"single inheritance",
"Each class has exactly one parent class."
]
],
"mistakes": [
"Forgetting super(...) when the parent needs arguments.",
"Inheritance for code reuse where \"is-a\" doesn't hold.",
"Overriding without @Override and misspelling the method."
],
"recap": [
"class B extends A.",
"super(...) first; super.m() for the parent version.",
"@Override every override.",
"Prefer shallow hierarchies."
],
"qs": [
{
"q": "What's printed?",
"w": "super.hi() calls A's version.",
"p": 1,
"c": "public class Main {\n    static class A { String hi() { return \"A\"; } }\n    static class B extends A { @Override String hi() { return \"B\" + super.hi(); } }\n    public static void main(String[] args) {\n        System.out.println(new B().hi());\n    }\n}",
"a": "BA"
},
{
"q": "How many classes can a Java class extend directly?",
"w": "Single inheritance.",
"o": [
"One",
"Any number",
"Two"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The parent constructor runs first.",
"p": 1,
"c": "public class Main {\n    static class A { A() { System.out.print(\"A\"); } }\n    static class B extends A { B() { System.out.print(\"B\"); } }\n    public static void main(String[] args) {\n        new B();\n        System.out.println();\n    }\n}",
"a": "AB"
},
{
"q": "Which class does every class ultimately extend?",
"w": "The root of the hierarchy.",
"a": [
"Object",
"java.lang.Object"
]
},
{
"q": "What does final on a class mean?",
"w": "String is final.",
"o": [
"It can't be extended",
"Its fields can't change",
"It can't be instantiated"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The object's actual class decides.",
"p": 1,
"c": "public class Main {\n    static class Shape { double area() { return 0; } }\n    static class Sq extends Shape { double s = 3; @Override double area() { return s * s; } }\n    public static void main(String[] args) {\n        Shape sh = new Sq();\n        System.out.println(sh.area());\n    }\n}",
"a": "9.0"
}
],
"exOut": "ABC-123 with 4 wheels\nMOTO-7 with 2 wheels\nTruck BIG-1 with 12 wheels"
},
{
"t": "Polymorphism and dynamic dispatch",
"m": 14,
"b": "<p><strong>Polymorphism</strong>: a variable of a parent type can hold any subclass object, and calling an overridden method runs the <em>object's</em> version, decided at run time (<strong>dynamic dispatch</strong>):</p>\n<pre><code>Employee[] staff = { new Hourly(\"Nigel\", 22, 44), new Salaried(\"Dana\", 62400) };\nfor (Employee e : staff) total += e.weeklyPay();   // each object's own weeklyPay</code></pre>\n<p>Code written against the parent type works for subclasses that don't exist yet: add a <code>Contractor</code> class and the payroll loop handles it unchanged. That's the \"open for extension, closed for modification\" idea.</p>\n<p>Two rules decide what you can call: the <strong>declared</strong> type (compile time) decides which methods exist; the <strong>actual</strong> object (run time) decides which version runs. To use subclass-only methods, test and cast with pattern matching: <code>if (e instanceof Hourly h) h.hours()</code>, but frequent casting is a design smell.</p>",
"ex": "public class Main {\n    static abstract class Shape {\n        abstract double area();\n        String describe() { return getClass().getSimpleName() + \" \" + String.format(\"%.2f\", area()); }\n    }\n    static class Circle extends Shape {\n        final double r; Circle(double r) { this.r = r; }\n        @Override double area() { return Math.PI * r * r; }\n    }\n    static class Rect extends Shape {\n        final double w, h; Rect(double w, double h) { this.w = w; this.h = h; }\n        @Override double area() { return w * h; }\n    }\n    public static void main(String[] args) {\n        Shape[] shapes = { new Circle(1), new Rect(2, 3), new Circle(0.5) };\n        double total = 0;\n        for (Shape s : shapes) {\n            System.out.println(s.describe());\n            total += s.area();\n        }\n        System.out.printf(\"Total %.2f%n\", total);\n    }\n}",
"task": "<p>Model notification channels: <code>static class Notifier</code> with <code>String send(String to, String msg)</code> returning <code>\"generic: \" + msg</code>; subclasses <code>Email</code> (<code>EMAIL to=... | msg</code>), <code>Sms</code> (<code>SMS to=... | </code> first 20 characters of msg) and <code>Push</code> (<code>PUSH to=... | msg</code> uppercased). Put one of each in a <code>Notifier[]</code> and loop, calling <code>send(\"nigel\", \"Your order is out for delivery\")</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/Notifier\\[\\]/.test(code), \"Loop over a Notifier[] array.\");\nassert(/class\\s+Email\\s+extends\\s+Notifier/.test(code) && /class\\s+Sms\\s+extends\\s+Notifier/.test(code) && /class\\s+Push\\s+extends\\s+Notifier/.test(code), \"Write Email, Sms and Push extending Notifier.\");\nassert(out.trim() === \"EMAIL to=nigel | Your order is out for delivery\\nSMS to=nigel | Your order is out fo\\nPUSH to=nigel | YOUR ORDER IS OUT FOR DELIVERY\", \"Check the three lines.\");",
"h": "for (Notifier n : new Notifier[]{new Email(), new Sms(), new Push()}) System.out.println(n.send(\"nigel\", \"Your order is out for delivery\"));",
"s": "public class Main {\n    static class Notifier {\n        String send(String to, String msg) { return \"generic: \" + msg; }\n    }\n    static class Email extends Notifier {\n        @Override String send(String to, String msg) { return \"EMAIL to=\" + to + \" | \" + msg; }\n    }\n    static class Sms extends Notifier {\n        @Override String send(String to, String msg) { return \"SMS to=\" + to + \" | \" + msg.substring(0, Math.min(20, msg.length())); }\n    }\n    static class Push extends Notifier {\n        @Override String send(String to, String msg) { return \"PUSH to=\" + to + \" | \" + msg.toUpperCase(); }\n    }\n    public static void main(String[] args) {\n        Notifier[] channels = { new Email(), new Sms(), new Push() };\n        for (Notifier n : channels) {\n            System.out.println(n.send(\"nigel\", \"Your order is out for delivery\"));\n        }\n    }\n}",
"deeper": "<p>The JVM implements dynamic dispatch with per-class method tables (vtables), and the JIT compiler often inlines calls when only one implementation is actually used, so polymorphism is nearly free at run time.</p>\n<p><strong>Overloading</strong> (same name, different parameters) is resolved at compile time by declared types; <strong>overriding</strong> is resolved at run time by the object. Mixing them leads to famous puzzles; keep them distinct.</p>\n<p><code>getClass().getSimpleName()</code> in the example uses reflection-lite to print the runtime class; handy for debugging output.</p>",
"terms": [
[
"polymorphism",
"One interface, many implementations, chosen per object."
],
[
"dynamic dispatch",
"Choosing an overridden method at run time by the object's class."
],
[
"declared type",
"The variable's type, which decides what can be called."
],
[
"actual type",
"The object's class, which decides which version runs."
]
],
"mistakes": [
"Using instanceof chains instead of overriding.",
"Expecting the declared type to choose the overridden version.",
"Casting without checking (ClassCastException)."
],
"recap": [
"Parent-typed variables hold subclass objects.",
"Overridden methods dispatch on the actual object.",
"Declared type limits what you can call.",
"New subclasses work in old code."
],
"qs": [
{
"q": "What's printed?",
"w": "Dispatch uses the actual object.",
"p": 1,
"c": "public class Main {\n    static class A { String who() { return \"A\"; } }\n    static class B extends A { @Override String who() { return \"B\"; } }\n    public static void main(String[] args) {\n        A x = new B();\n        System.out.println(x.who());\n    }\n}",
"a": "B"
},
{
"q": "What's printed?",
"w": "Pattern matching instanceof casts safely.",
"p": 1,
"c": "public class Main {\n    static class A { }\n    static class B extends A { String only() { return \"only B\"; } }\n    public static void main(String[] args) {\n        A x = new B();\n        if (x instanceof B b) System.out.println(b.only());\n    }\n}",
"a": "only B"
},
{
"q": "Which decides which overridden method runs?",
"w": "Dynamic dispatch.",
"o": [
"The object's actual class at run time",
"The variable's declared type",
"The order of methods in the file"
],
"a": 0
},
{
"q": "Which decides which overload is called?",
"w": "Overloads are static.",
"o": [
"The argument's declared types at compile time",
"The object's class at run time"
],
"a": 0
},
{
"q": "What's thrown by an invalid cast like (String) someInteger at run time?",
"w": "Check with instanceof first.",
"o": [
"ClassCastException",
"NullPointerException",
"IllegalArgumentException"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Each object's own version.",
"p": 1,
"c": "public class Main {\n    static class Animal { String sound() { return \"...\"; } }\n    static class Cat extends Animal { @Override String sound() { return \"meow\"; } }\n    static class Dog extends Animal { @Override String sound() { return \"woof\"; } }\n    public static void main(String[] args) {\n        Animal[] zoo = { new Cat(), new Dog(), new Animal() };\n        StringBuilder sb = new StringBuilder();\n        for (Animal a : zoo) sb.append(a.sound()).append(\" \");\n        System.out.println(sb.toString().trim());\n    }\n}",
"a": "meow woof ..."
}
],
"exOut": "Circle 3.14\nRect 6.00\nCircle 0.79\nTotal 9.93"
},
{
"t": "Abstract classes",
"m": 12,
"b": "<p>An <strong>abstract class</strong> is a partial blueprint: it can't be instantiated, and it can declare <strong>abstract methods</strong> (no body) that every concrete subclass must implement:</p>\n<pre><code>abstract class Report {\n    abstract String title();\n    abstract String body();\n    final String render() {            // a \"template method\"\n        return \"# \" + title() + \"\\n\" + body();\n    }\n}</code></pre>\n<p>Abstract classes combine shared state and code with required customisation points. The pattern above, where a final method defines the steps and subclasses fill them in, is the <strong>template method</strong> pattern, used throughout frameworks (JUnit test lifecycles, servlet handling).</p>\n<p>If a subclass doesn't implement every abstract method, it must itself be declared abstract.</p>",
"ex": "public class Main {\n    static abstract class Discount {\n        private final String code;\n        Discount(String code) { this.code = code; }\n        abstract long amountOff(long subtotalCents);\n        final String apply(long subtotalCents) {\n            long off = Math.min(amountOff(subtotalCents), subtotalCents);\n            return code + \": -\" + off + \" cents, pay \" + (subtotalCents - off);\n        }\n    }\n    static class PercentOff extends Discount {\n        private final int percent;\n        PercentOff(String code, int percent) { super(code); this.percent = percent; }\n        @Override long amountOff(long s) { return s * percent / 100; }\n    }\n    static class FixedOff extends Discount {\n        private final long cents;\n        FixedOff(String code, long cents) { super(code); this.cents = cents; }\n        @Override long amountOff(long s) { return cents; }\n    }\n    public static void main(String[] args) {\n        Discount[] ds = { new PercentOff(\"TEN\", 10), new FixedOff(\"FIVE\", 500), new FixedOff(\"HUGE\", 99999) };\n        for (Discount d : ds) System.out.println(d.apply(2500));\n    }\n}",
"task": "<p>Write <code>abstract static class Employee</code> with a private final name, an abstract <code>long weeklyPayCents()</code> and a final <code>payLine()</code> returning <code>NAME: $X.XX</code>. Implement <code>Hourly</code> (rate cents per hour and hours; time-and-a-half over 40) and <code>Salaried</code> (annual cents / 52, rounded). Print the payroll for <code>new Hourly(\"Nigel\", 2200, 44)</code> and <code>new Salaried(\"Dana\", 6240000)</code>, then the total: <code>Nigel: $1012.00</code>, <code>Dana: $1200.00</code>, <code>Total: $2212.00</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/abstract\\s+static\\s+class\\s+Employee|static\\s+abstract\\s+class\\s+Employee|abstract\\s+class\\s+Employee/.test(code), \"Make Employee abstract.\");\nassert(/abstract\\s+long\\s+weeklyPayCents\\s*\\(\\s*\\)/.test(code), \"Declare abstract long weeklyPayCents().\");\nassert(/final\\s+String\\s+payLine\\s*\\(\\s*\\)/.test(code), \"Make payLine() final.\");\nassert(out.trim() === \"Nigel: $1012.00\\nDana: $1200.00\\nTotal: $2212.00\", \"Check the payroll lines.\");",
"h": "Hourly: long regular = Math.min(hours, 40) * rate; long overtime = Math.max(0, hours - 40) * rate * 3 / 2;",
"s": "public class Main {\n    abstract static class Employee {\n        private final String name;\n        Employee(String name) { this.name = name; }\n        abstract long weeklyPayCents();\n        final String payLine() {\n            long c = weeklyPayCents();\n            return name + \": $\" + c / 100 + \".\" + String.format(\"%02d\", c % 100);\n        }\n    }\n    static class Hourly extends Employee {\n        private final long rateCents;\n        private final int hours;\n        Hourly(String name, long rateCents, int hours) { super(name); this.rateCents = rateCents; this.hours = hours; }\n        @Override\n        long weeklyPayCents() {\n            long regular = Math.min(hours, 40) * rateCents;\n            long overtime = Math.max(0, hours - 40) * rateCents * 3 / 2;\n            return regular + overtime;\n        }\n    }\n    static class Salaried extends Employee {\n        private final long annualCents;\n        Salaried(String name, long annualCents) { super(name); this.annualCents = annualCents; }\n        @Override\n        long weeklyPayCents() { return Math.round(annualCents / 52.0); }\n    }\n    public static void main(String[] args) {\n        Employee[] staff = { new Hourly(\"Nigel\", 2200, 44), new Salaried(\"Dana\", 6240000) };\n        long total = 0;\n        for (Employee e : staff) {\n            System.out.println(e.payLine());\n            total += e.weeklyPayCents();\n        }\n        System.out.println(\"Total: $\" + total / 100 + \".\" + String.format(\"%02d\", total % 100));\n    }\n}",
"deeper": "<p>Working in integer cents (as here) makes payroll exact; <code>rateCents * 3 / 2</code> stays integral because the multiplication happens first. Real payroll uses <code>BigDecimal</code> with explicit rounding modes and legally specified rules.</p>\n<p>Abstract class vs interface: an abstract class can hold state and constructors but you can extend only one; interfaces (next lesson) can't hold instance state but a class can implement many. Start with an interface; reach for an abstract class when subclasses genuinely share state and code.</p>\n<p>Marking <code>payLine</code> final prevents subclasses from breaking the shared format, the template method's guarantee.</p>",
"terms": [
[
"abstract class",
"A class that can't be instantiated and may have abstract methods."
],
[
"abstract method",
"A method without a body that subclasses must implement."
],
[
"concrete class",
"A class that can be instantiated."
],
[
"template method",
"A final method defining steps that subclasses customise."
]
],
"mistakes": [
"Trying to instantiate an abstract class.",
"Forgetting to implement an abstract method (compile error).",
"Abstract classes where an interface would be more flexible."
],
"recap": [
"abstract class: shared code + required methods.",
"Subclasses implement every abstract method.",
"Template method: final skeleton, abstract steps.",
"Interfaces first; abstract classes for shared state."
],
"qs": [
{
"q": "Can you write new Shape() if Shape is abstract?",
"w": "Only concrete subclasses.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The abstract method's implementation is used.",
"p": 1,
"c": "public class Main {\n    static abstract class A { abstract int n(); int twice() { return 2 * n(); } }\n    static class B extends A { @Override int n() { return 21; } }\n    public static void main(String[] args) {\n        System.out.println(new B().twice());\n    }\n}",
"a": "42"
},
{
"q": "What must a subclass that doesn't implement all abstract methods be?",
"w": "Otherwise it won't compile.",
"a": "abstract"
},
{
"q": "Can an abstract class have a constructor?",
"w": "It initialises shared state.",
"o": [
"Yes, called by subclasses via super",
"No"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Multiply first to stay exact.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        long rate = 2200, hours = 4;\n        System.out.println(hours * rate * 3 / 2);\n    }\n}",
"a": "13200"
},
{
"q": "What's the name of a final method that calls abstract steps?",
"w": "A classic pattern.",
"o": [
"Template method",
"Factory method",
"Static method"
],
"a": 0
}
],
"exOut": "TEN: -250 cents, pay 2250\nFIVE: -500 cents, pay 2000\nHUGE: -2500 cents, pay 0"
},
{
"t": "Interfaces",
"m": 14,
"b": "<p>An <strong>interface</strong> is a contract: a set of methods a class promises to provide. A class can implement many interfaces:</p>\n<pre><code>interface Payable { long amountDueCents(); }\ninterface Describable { String describe(); }\n\nclass Invoice implements Payable, Describable { ... }</code></pre>\n<ul><li>Code that depends on the interface (<code>void pay(Payable p)</code>) accepts any implementation: real or fake, current or future.</li><li><strong>default methods</strong> provide shared behaviour: <code>default boolean isOverdue() { return amountDueCents() &gt; 0; }</code>.</li><li><strong>static methods</strong> on interfaces hold factories and helpers (<code>Comparator.comparing</code>, <code>List.of</code>).</li><li>Interfaces can't have instance fields (constants are allowed).</li></ul>\n<p>The Java library is built on interfaces: <code>List</code>, <code>Map</code>, <code>Comparable</code>, <code>Runnable</code>, <code>AutoCloseable</code>. \"Program to an interface, not an implementation\" is one of the most quoted design principles.</p>",
"ex": "public class Main {\n    interface Shape {\n        double area();\n        default String label() { return getClass().getSimpleName() + \" \" + String.format(\"%.1f\", area()); }\n        static Shape square(double side) { return new Rect(side, side); }\n    }\n    record Circle(double r) implements Shape {\n        public double area() { return Math.PI * r * r; }\n    }\n    record Rect(double w, double h) implements Shape {\n        public double area() { return w * h; }\n    }\n    public static void main(String[] args) {\n        Shape[] shapes = { new Circle(2), new Rect(3, 4), Shape.square(5) };\n        for (Shape s : shapes) System.out.println(s.label());\n    }\n}",
"task": "<p>Declare <code>interface Discount { long apply(long cents); default String describe() { return \"discount\"; } }</code>. Implement it with records <code>Percent(int pct)</code> (describe: <code>PCT% off</code>) and <code>Fixed(long off)</code> (describe: <code>$X off</code>, never below 0 after applying). Write <code>static long applyAll(long cents, Discount... ds)</code> applying them in order. Print <code>applyAll(10000, new Percent(10), new Fixed(1500))</code> and the descriptions: <code>7500</code> then <code>10% off, $15 off</code>.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n\n    }\n}",
"ck": "assert(/interface\\s+Discount/.test(code) && /default\\s+String\\s+describe\\s*\\(\\s*\\)/.test(code), \"Declare interface Discount with a default describe().\");\nassert(/record\\s+Percent\\s*\\(\\s*int\\s+pct\\s*\\)\\s*implements\\s+Discount/.test(code) && /record\\s+Fixed\\s*\\(\\s*long\\s+off\\s*\\)\\s*implements\\s+Discount/.test(code), \"Implement it with records Percent and Fixed.\");\nassert(/Discount\\.\\.\\.\\s*ds/.test(code), \"Use a varargs parameter Discount... ds.\");\nassert(out.trim() === \"7500\\n10% off, $15 off\", \"Print 7500 then 10% off, $15 off.\");",
"h": "record Fixed(long off) implements Discount { public long apply(long c) { return Math.max(0, c - off); } public String describe() { return \"$\" + off / 100 + \" off\"; } }",
"s": "public class Main {\n    interface Discount {\n        long apply(long cents);\n        default String describe() { return \"discount\"; }\n    }\n    record Percent(int pct) implements Discount {\n        public long apply(long cents) { return cents - cents * pct / 100; }\n        public String describe() { return pct + \"% off\"; }\n    }\n    record Fixed(long off) implements Discount {\n        public long apply(long cents) { return Math.max(0, cents - off); }\n        public String describe() { return \"$\" + off / 100 + \" off\"; }\n    }\n    static long applyAll(long cents, Discount... ds) {\n        for (Discount d : ds) cents = d.apply(cents);\n        return cents;\n    }\n    public static void main(String[] args) {\n        Discount[] ds = { new Percent(10), new Fixed(1500) };\n        System.out.println(applyAll(10000, ds));\n        System.out.println(ds[0].describe() + \", \" + ds[1].describe());\n    }\n}",
"deeper": "<p><code>Discount...</code> is a <strong>varargs</strong> parameter: callers pass any number of Discounts (or an array), and the method receives an array.</p>\n<p>Interface methods are implicitly <code>public</code>, so implementations must be declared <code>public</code> too (as in the records above): narrowing visibility in an override is a compile error.</p>\n<p>An interface with a single abstract method is a <strong>functional interface</strong>: it can be implemented with a lambda (<code>Discount half = c -&gt; c / 2;</code>), the bridge to Level 6's functional style.</p>",
"terms": [
[
"interface",
"A contract of methods a class promises to implement."
],
[
"implements",
"Declares that a class fulfils an interface."
],
[
"default method",
"An interface method with a body."
],
[
"varargs",
"A parameter accepting any number of arguments (Type... name)."
],
[
"functional interface",
"An interface with exactly one abstract method."
]
],
"mistakes": [
"Forgetting public on interface method implementations.",
"Depending on concrete classes instead of interfaces.",
"Putting state in interfaces (only constants are allowed)."
],
"recap": [
"interface = contract; implements = promise.",
"Many interfaces per class.",
"default and static methods.",
"Program to interfaces."
],
"qs": [
{
"q": "How many interfaces can a class implement?",
"w": "Unlike extends.",
"o": [
"Any number",
"One",
"Two"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The record's accessor satisfies name().",
"p": 1,
"c": "public class Main {\n    interface Greeter { String name(); default String greet() { return \"Hi \" + name(); } }\n    record Person(String name) implements Greeter {}\n    public static void main(String[] args) {\n        System.out.println(new Person(\"Ada\").greet());\n    }\n}",
"a": "Hi Ada"
},
{
"q": "Can interfaces hold instance fields?",
"w": "State belongs in classes.",
"o": [
"No, only constants",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Varargs: zero or more arguments.",
"p": 1,
"c": "public class Main {\n    static int sum(int... xs) { int t = 0; for (int x : xs) t += x; return t; }\n    public static void main(String[] args) {\n        System.out.println(sum() + sum(1, 2, 3));\n    }\n}",
"a": "6"
},
{
"q": "What visibility must an implementation of an interface method have?",
"w": "Interface methods are public.",
"a": "public"
},
{
"q": "What's printed?",
"w": "A functional interface implemented with a lambda.",
"p": 1,
"c": "public class Main {\n    interface Op { int apply(int x); }\n    public static void main(String[] args) {\n        Op twice = x -> x * 2;\n        System.out.println(twice.apply(21));\n    }\n}",
"a": "42"
}
],
"exOut": "Circle 12.6\nRect 12.0\nRect 25.0"
},
{
"t": "Sealed types and pattern matching",
"m": 14,
"b": "<p>A <strong>sealed</strong> interface or class lists exactly which types may implement or extend it. Combined with records and pattern-matching <code>switch</code> (Java 21), this is Java's version of discriminated unions:</p>\n<pre><code>sealed interface Payment permits Cash, Card, GiftCard {}\nrecord Cash(long tenderedCents) implements Payment {}\nrecord Card(String last4) implements Payment {}\nrecord GiftCard(String code, long balanceCents) implements Payment {}\n\nString describe(Payment p) {\n    return switch (p) {\n        case Cash c -&gt; \"cash \" + c.tenderedCents();\n        case Card(String last4) -&gt; \"card ****\" + last4;          // record pattern\n        case GiftCard g when g.balanceCents() == 0 -&gt; \"empty gift card\";   // guard\n        case GiftCard g -&gt; \"gift card \" + g.code();\n    };\n}</code></pre>\n<p>Because the compiler knows every subtype, the switch is checked for <strong>exhaustiveness</strong>: no default needed, and adding a new payment type turns every switch that doesn't handle it into a compile error. This is data-oriented programming: model data as sealed hierarchies of records, and write behaviour as exhaustive switches.</p>",
"ex": "public class Main {\n    sealed interface Shape permits Circle, Square, Rect {}\n    record Circle(double r) implements Shape {}\n    record Square(double side) implements Shape {}\n    record Rect(double w, double h) implements Shape {}\n\n    static double area(Shape s) {\n        return switch (s) {\n            case Circle c -> Math.PI * c.r() * c.r();\n            case Square(double side) -> side * side;\n            case Rect(double w, double h) when w == h -> w * w;\n            case Rect(double w, double h) -> w * h;\n        };\n    }\n    public static void main(String[] args) {\n        Shape[] shapes = { new Circle(1), new Square(2), new Rect(2, 3) };\n        for (Shape s : shapes) System.out.printf(\"%s -> %.2f%n\", s, area(s));\n    }\n}",
"task": "<p>Model delivery orders: <code>sealed interface OrderStatus permits Placed, OutForDelivery, Delivered, Cancelled</code> with records <code>Placed(String time)</code>, <code>OutForDelivery(String driver)</code>, <code>Delivered(String time)</code>, <code>Cancelled(String reason)</code>. Write <code>static String summary(OrderStatus s)</code> with a pattern-matching switch (no default) using at least one record pattern and one <code>when</code> guard: cancelled with reason <code>\"out of stock\"</code> → <code>Cancelled: we'll refund you</code>; other cancellations → <code>Cancelled (REASON)</code>. Print the summaries for the five statuses in the starter.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        // OrderStatus[] statuses = { new Placed(\"10:02\"), new OutForDelivery(\"Ana\"), new Delivered(\"11:40\"), new Cancelled(\"out of stock\"), new Cancelled(\"customer request\") };\n    }\n}",
"ck": "assert(/sealed\\s+interface\\s+OrderStatus\\s+permits/.test(code), \"Declare sealed interface OrderStatus permits ...\");\nassert(/case\\s+\\w+\\s*\\(\\s*String\\s+\\w+\\s*\\)/.test(code), \"Use at least one record pattern, like case OutForDelivery(String driver).\");\nassert(/\\bwhen\\b/.test(code), \"Use a when guard.\");\nassert(!/default\\s*->/.test(code), \"No default: let the compiler check exhaustiveness.\");\nassert(out.trim() === \"Placed at 10:02\\nWith Ana\\nDelivered at 11:40\\nCancelled: we'll refund you\\nCancelled (customer request)\", \"Expected:\\nPlaced at 10:02\\nWith Ana\\nDelivered at 11:40\\nCancelled: we'll refund you\\nCancelled (customer request)\");",
"h": "case Cancelled c when c.reason().equals(\"out of stock\") -> \"Cancelled: we'll refund you\";",
"s": "public class Main {\n    sealed interface OrderStatus permits Placed, OutForDelivery, Delivered, Cancelled {}\n    record Placed(String time) implements OrderStatus {}\n    record OutForDelivery(String driver) implements OrderStatus {}\n    record Delivered(String time) implements OrderStatus {}\n    record Cancelled(String reason) implements OrderStatus {}\n\n    static String summary(OrderStatus s) {\n        return switch (s) {\n            case Placed p -> \"Placed at \" + p.time();\n            case OutForDelivery(String driver) -> \"With \" + driver;\n            case Delivered d -> \"Delivered at \" + d.time();\n            case Cancelled c when c.reason().equals(\"out of stock\") -> \"Cancelled: we'll refund you\";\n            case Cancelled c -> \"Cancelled (\" + c.reason() + \")\";\n        };\n    }\n\n    public static void main(String[] args) {\n        OrderStatus[] statuses = { new Placed(\"10:02\"), new OutForDelivery(\"Ana\"), new Delivered(\"11:40\"), new Cancelled(\"out of stock\"), new Cancelled(\"customer request\") };\n        for (OrderStatus s : statuses) System.out.println(summary(s));\n    }\n}",
"deeper": "<p>Guarded cases must come before the unguarded case for the same type, or the guarded one would be unreachable (a compile error). The compiler also orders the analysis so that dominated patterns are rejected.</p>\n<p>This is the same idea as TypeScript's discriminated unions and Rust's enums, arriving in Java over several releases (records 16, sealed 17, pattern switch 21, unnamed patterns <code>_</code> 22). Brian Goetz's article \"Data-Oriented Programming in Java\" explains the design.</p>\n<p>Before Java 21 you'd write the visitor pattern for this: more code, same goal.</p>",
"terms": [
[
"sealed",
"Restricts which classes may extend or implement a type."
],
[
"permits",
"Lists the allowed subtypes."
],
[
"record pattern",
"case Point(int x, int y) destructuring a record."
],
[
"guard",
"A when condition on a switch case."
],
[
"exhaustiveness",
"The compiler's check that every subtype is handled."
]
],
"mistakes": [
"Adding default to a sealed switch (loses exhaustiveness checking).",
"Putting an unguarded case before its guarded version.",
"Using instanceof chains instead of a pattern switch."
],
"recap": [
"sealed + permits = a closed set of types.",
"Records as the variants.",
"Pattern switch with record patterns and guards.",
"No default: new variants become compile errors."
],
"qs": [
{
"q": "What's printed?",
"w": "Record patterns destructure.",
"p": 1,
"c": "public class Main {\n    sealed interface T permits A, B {}\n    record A(int n) implements T {}\n    record B(String s) implements T {}\n    static String f(T t) { return switch (t) { case A(int n) -> \"A\" + n; case B(String s) -> \"B\" + s; }; }\n    public static void main(String[] args) {\n        System.out.println(f(new A(1)) + f(new B(\"x\")));\n    }\n}",
"a": "A1Bx"
},
{
"q": "What does permits do?",
"w": "A closed hierarchy.",
"o": [
"Lists the only types allowed to extend or implement",
"Grants access to private fields",
"Imports classes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The guard matches first.",
"p": 1,
"c": "public class Main {\n    sealed interface N permits Pos, Neg {}\n    record Pos(int v) implements N {}\n    record Neg(int v) implements N {}\n    static String sign(N n) { return switch (n) { case Pos p when p.v() == 0 -> \"zero\"; case Pos p -> \"+\"; case Neg x -> \"-\"; }; }\n    public static void main(String[] args) {\n        System.out.println(sign(new Pos(0)) + sign(new Pos(3)) + sign(new Neg(2)));\n    }\n}",
"a": "zero+-"
},
{
"q": "Why avoid default in a switch over a sealed type?",
"w": "Exhaustiveness is your safety net.",
"o": [
"So adding a new subtype causes compile errors where it's unhandled",
"default is slower",
"default is not allowed"
],
"a": 0
},
{
"q": "Which keyword adds a condition to a case pattern?",
"w": "case X x when cond ->.",
"a": "when"
},
{
"q": "Which Java version finalised pattern matching for switch?",
"w": "Along with record patterns.",
"o": [
"Java 21",
"Java 8",
"Java 11"
],
"a": 0
}
],
"exOut": "Circle[r=1.0] -> 3.14\nSquare[side=2.0] -> 4.00\nRect[w=2.0, h=3.0] -> 6.00"
},
{
"t": "Composition over inheritance",
"m": 12,
"b": "<p><strong>Composition</strong> means building objects out of other objects (\"has-a\") rather than inheriting (\"is-a\"). Instead of <code>class LoggingList extends ArrayList</code>, a class <em>holds</em> a list and adds behaviour around it.</p>\n<p>Why the Gang of Four's <em>Design Patterns</em> (1994) advised \"favour composition over inheritance\":</p>\n<ul><li>You can combine behaviours freely (a delivery order with a pricing strategy and a notifier), and swap them at run time.</li><li>Changes inside a component don't ripple into users the way base-class changes ripple into subclasses.</li><li>You expose only the methods you choose, not everything a parent has.</li></ul>\n<p>The <strong>strategy pattern</strong> is composition in action: an object holds an interface-typed field (<code>PricingStrategy</code>) and delegates to it. Inheritance still fits genuine \"is-a\" hierarchies, especially sealed ones.</p>",
"ex": "public class Main {\n    interface PricingStrategy { long price(long baseCents); }\n    interface Notifier { void notify(String msg); }\n\n    static class Order {\n        private final long baseCents;\n        private final PricingStrategy pricing;\n        private final Notifier notifier;\n        Order(long baseCents, PricingStrategy pricing, Notifier notifier) {\n            this.baseCents = baseCents; this.pricing = pricing; this.notifier = notifier;\n        }\n        long checkout() {\n            long total = pricing.price(baseCents);\n            notifier.notify(\"Charged \" + total + \" cents\");\n            return total;\n        }\n    }\n    public static void main(String[] args) {\n        PricingStrategy regular = c -> c;\n        PricingStrategy happyHour = c -> c * 80 / 100;\n        Notifier console = msg -> System.out.println(\"[sms] \" + msg);\n        new Order(1000, regular, console).checkout();\n        new Order(1000, happyHour, console).checkout();\n    }\n}",
"task": "<p>The class <code>CountingList</code> below extends an array-based list just to count additions, and its behaviour depends on parent internals. Rewrite it with composition: <code>CountingList</code> holds a private <code>java.util.ArrayList&lt;String&gt;</code>, exposes only <code>add(String)</code>, <code>addAll(String... items)</code> (which calls its own add), <code>size()</code> and <code>addCount()</code>. The demo should print <code>3 3</code>.</p>",
"st": "import java.util.ArrayList;\nimport java.util.Collection;\nimport java.util.List;\n\npublic class Main {\n    static class CountingList extends ArrayList<String> {\n        int adds = 0;\n        @Override public boolean add(String s) { adds++; return super.add(s); }\n        @Override public boolean addAll(Collection<? extends String> c) { adds += c.size(); return super.addAll(c); }\n    }\n    public static void main(String[] args) {\n        CountingList list = new CountingList();\n        list.add(\"oats\");\n        list.addAll(List.of(\"rice\", \"beans\"));\n        System.out.println(list.size() + \" \" + list.adds);\n    }\n}",
"ck": "assert(!/extends\\s+ArrayList/.test(code), \"Don't extend ArrayList: hold one in a field.\");\nassert(/private\\s+final\\s+(java\\.util\\.)?(ArrayList|List)\\s*<\\s*String\\s*>\\s+\\w+\\s*=\\s*new\\s+(java\\.util\\.)?ArrayList/.test(code), \"Hold a private final ArrayList<String> field.\");\nassert(/addAll\\s*\\(\\s*String\\.\\.\\.\\s*items\\s*\\)/.test(code) && /addCount\\s*\\(\\s*\\)/.test(code), \"Expose addAll(String... items) and addCount().\");\nassert(out.trim() === \"3 3\", \"Print 3 3.\");",
"h": "class CountingList { private final ArrayList<String> items = new ArrayList<>(); private int adds; void add(String s) { adds++; items.add(s); } void addAll(String... xs) { for (String x : xs) add(x); } ... }",
"s": "import java.util.ArrayList;\n\npublic class Main {\n    static class CountingList {\n        private final ArrayList<String> list = new ArrayList<>();\n        private int adds = 0;\n        void add(String s) {\n            adds++;\n            list.add(s);\n        }\n        void addAll(String... items) {\n            for (String s : items) add(s);\n        }\n        int size() { return list.size(); }\n        int addCount() { return adds; }\n    }\n    public static void main(String[] args) {\n        CountingList list = new CountingList();\n        list.add(\"oats\");\n        list.addAll(\"rice\", \"beans\");\n        System.out.println(list.size() + \" \" + list.addCount());\n    }\n}",
"deeper": "<p>The starter is the classic example from Joshua Bloch's <em>Effective Java</em> (Item 18). With some list implementations, the parent's <code>addAll</code> calls <code>add</code> internally, so the subclass double-counts: its correctness depends on undocumented parent internals. The composed version can't break that way. (With Java's ArrayList the starter happens to work, which makes this kind of bug even more insidious when the parent changes.)</p>\n<p>Wait: the starter prints <code>3 3</code> as well, so why does it fail the check? Because the task is a refactor: the check verifies the structure (no inheritance, a private field), the way a code reviewer would.</p>\n<p>Kotlin made composition easier with built-in delegation (<code>class CountingList(val inner: MutableList&lt;String&gt;) : MutableList&lt;String&gt; by inner</code>); in Java you write the forwarding methods you need.</p>",
"terms": [
[
"composition",
"Building objects from other objects (has-a)."
],
[
"delegation",
"Forwarding work to a contained object."
],
[
"strategy pattern",
"Swappable behaviour held in an interface-typed field."
],
[
"fragile base class",
"Subclasses breaking when a parent's internals change."
]
],
"mistakes": [
"Extending library classes to add a little behaviour.",
"Exposing every inherited method when you need three.",
"Inheritance purely for code reuse."
],
"recap": [
"Prefer has-a over is-a.",
"Hold interfaces; delegate.",
"Strategies swap behaviour at run time.",
"Inherit only for true is-a relationships."
],
"qs": [
{
"q": "Which relationship does composition model?",
"w": "An order has a pricing strategy.",
"o": [
"has-a",
"is-a",
"uses-static"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two strategies, one class.",
"p": 1,
"c": "public class Main {\n    interface Fmt { String f(String s); }\n    static class Printer { private final Fmt fmt; Printer(Fmt fmt) { this.fmt = fmt; } String print(String s) { return fmt.f(s); } }\n    public static void main(String[] args) {\n        System.out.println(new Printer(s -> s.toUpperCase()).print(\"hi\") + new Printer(s -> \"<\" + s + \">\").print(\"hi\"));\n    }\n}",
"a": "HI<hi>"
},
{
"q": "Which book popularised \"favour composition over inheritance\"?",
"w": "1994.",
"o": [
"Design Patterns (Gang of Four)",
"The Pragmatic Programmer",
"Clean Code"
],
"a": 0
},
{
"q": "What's the name for forwarding a call to a contained object?",
"w": "The core of composition.",
"a": "delegation"
},
{
"q": "Which problem does composition avoid?",
"w": "Fewer hidden dependencies.",
"o": [
"The fragile base class problem",
"NullPointerExceptions",
"Integer overflow"
],
"a": 0
},
{
"q": "What's printed?",
"w": "500 + 50.",
"p": 1,
"c": "public class Main {\n    interface Pricing { long price(long c); }\n    public static void main(String[] args) {\n        Pricing half = c -> c / 2, plusTax = c -> c + c / 10;\n        System.out.println(plusTax.price(half.price(1000)));\n    }\n}",
"a": "550"
}
],
"exOut": "[sms] Charged 1000 cents\n[sms] Charged 800 cents"
},
{
"t": "Exceptions: try, catch and finally",
"m": 14,
"b": "<p>An <strong>exception</strong> signals that something went wrong. It travels up the call stack until a matching <code>catch</code> handles it; uncaught, it ends the program with a stack trace.</p>\n<pre><code>try {\n    int qty = Integer.parseInt(input);\n    reserve(sku, qty);\n} catch (NumberFormatException e) {\n    System.out.println(\"Not a number: \" + input);\n} catch (IllegalStateException | IllegalArgumentException e) {   // multi-catch\n    System.out.println(\"Can't reserve: \" + e.getMessage());\n} finally {\n    System.out.println(\"done\");      // always runs\n}</code></pre>\n<ul><li>Catch blocks are tried in order; put specific exceptions before general ones (<code>Exception</code> last, if at all).</li><li><code>finally</code> runs whether or not an exception happened (cleanup).</li><li><code>throw new SomeException(\"message\")</code> raises one; methods document them with <code>@throws</code> in Javadoc.</li><li>Don't catch and ignore (\"swallow\") exceptions: at minimum log them.</li></ul>",
"ex": "public class Main {\n    static int parseQty(String s) {\n        int q = Integer.parseInt(s.trim());\n        if (q < 1) throw new IllegalArgumentException(\"qty must be positive, got \" + q);\n        return q;\n    }\n    public static void main(String[] args) {\n        String[] inputs = {\"3\", \"abc\", \"-2\", \" 7 \"};\n        for (String in : inputs) {\n            try {\n                System.out.println(\"ok \" + parseQty(in));\n            } catch (NumberFormatException e) {\n                System.out.println(\"not a number: '\" + in + \"'\");\n            } catch (IllegalArgumentException e) {\n                System.out.println(\"invalid: \" + e.getMessage());\n            } finally {\n                System.out.println(\"  checked '\" + in + \"'\");\n            }\n        }\n    }\n}",
"task": "<p>Write <code>static double safeDivide(String a, String b)</code> that parses both numbers and divides; it should throw <code>ArithmeticException(\"division by zero\")</code> if b is zero. In main, call it for the pairs in the starter, printing the result with <code>%.2f</code>, or <code>bad number</code> (NumberFormatException) or <code>can't divide by zero</code> (ArithmeticException), and print <code>attempts: 4</code> at the end, counting attempts in a <code>finally</code> block.</p>",
"st": "public class Main {\n\n    public static void main(String[] args) {\n        String[][] pairs = {{\"10\", \"4\"}, {\"x\", \"2\"}, {\"5\", \"0\"}, {\"9\", \"3\"}};\n        int attempts = 0;\n\n    }\n}",
"ck": "assert(/throw\\s+new\\s+ArithmeticException\\s*\\(\\s*\"division by zero\"\\s*\\)/.test(code), \"Throw new ArithmeticException(\\\"division by zero\\\").\");\nassert(/catch\\s*\\(\\s*NumberFormatException/.test(code) && /catch\\s*\\(\\s*ArithmeticException/.test(code), \"Catch NumberFormatException and ArithmeticException.\");\nassert(/finally\\s*\\{[^}]*attempts\\s*\\+\\+/.test(code), \"Count attempts in a finally block.\");\nassert(out.trim() === \"2.50\\nbad number\\ncan't divide by zero\\n3.00\\nattempts: 4\", \"Check the five lines.\");",
"h": "double y = Double.parseDouble(b); if (y == 0) throw new ArithmeticException(\"division by zero\"); return Double.parseDouble(a) / y;",
"s": "public class Main {\n    static double safeDivide(String a, String b) {\n        double x = Double.parseDouble(a);\n        double y = Double.parseDouble(b);\n        if (y == 0) throw new ArithmeticException(\"division by zero\");\n        return x / y;\n    }\n    public static void main(String[] args) {\n        String[][] pairs = {{\"10\", \"4\"}, {\"x\", \"2\"}, {\"5\", \"0\"}, {\"9\", \"3\"}};\n        int attempts = 0;\n        for (String[] p : pairs) {\n            try {\n                System.out.printf(\"%.2f%n\", safeDivide(p[0], p[1]));\n            } catch (NumberFormatException e) {\n                System.out.println(\"bad number\");\n            } catch (ArithmeticException e) {\n                System.out.println(\"can't divide by zero\");\n            } finally {\n                attempts++;\n            }\n        }\n        System.out.println(\"attempts: \" + attempts);\n    }\n}",
"deeper": "<p>Double division by zero doesn't throw (it gives Infinity or NaN); only integer division by zero throws <code>ArithmeticException</code>. That's why the method checks explicitly.</p>\n<p>Exceptions are for exceptional situations. Using them for normal control flow (like ending a loop) is slow and confusing; validating input first (<code>hasNextInt</code>) or returning an <code>Optional</code> is often cleaner.</p>\n<p>A stack trace lists the call chain, most recent first, with file names and line numbers: read from the top until you hit your own code.</p>",
"terms": [
[
"exception",
"An object representing an error, thrown and caught."
],
[
"try / catch / finally",
"Run code, handle exceptions, always clean up."
],
[
"multi-catch",
"catch (A | B e) handling several types alike."
],
[
"stack trace",
"The list of method calls when an exception was thrown."
],
[
"swallowing",
"Catching an exception and ignoring it."
]
],
"mistakes": [
"Catching Exception everywhere and hiding real bugs.",
"Empty catch blocks.",
"General catch blocks before specific ones (compile error)."
],
"recap": [
"try/catch handles; finally always runs.",
"Specific catches first.",
"throw new X(\"message\").",
"Never swallow exceptions."
],
"qs": [
{
"q": "What's printed?",
"w": "Caught, then finally, then continue.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.print(\"a\");\n            throw new RuntimeException();\n        } catch (RuntimeException e) {\n            System.out.print(\"b\");\n        } finally {\n            System.out.print(\"c\");\n        }\n        System.out.println(\"d\");\n    }\n}",
"a": "abcd"
},
{
"q": "What's printed?",
"w": "Floating-point division by zero.",
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(5.0 / 0);\n    }\n}",
"o": [
"Infinity",
"ArithmeticException",
"0"
],
"a": 0
},
{
"q": "What's printed?",
"w": "finally runs before the method returns.",
"p": 1,
"c": "public class Main {\n    static int f() {\n        try { return 1; } finally { System.out.print(\"finally \"); }\n    }\n    public static void main(String[] args) {\n        System.out.println(f());\n    }\n}",
"a": "finally 1"
},
{
"q": "Which keyword raises an exception?",
"w": "throws (with s) declares them.",
"a": "throw"
},
{
"q": "What's printed?",
"w": "An out-of-bounds index.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        try {\n            int[] a = new int[2];\n            a[5] = 1;\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"caught\");\n        }\n    }\n}",
"a": "caught"
},
{
"q": "What's wrong with catch (Exception e) {}?",
"w": "Never swallow.",
"o": [
"It silently hides every error, including bugs",
"It doesn't compile",
"It's slower"
],
"a": 0
}
],
"exOut": "ok 3\n  checked '3'\nnot a number: 'abc'\n  checked 'abc'\ninvalid: qty must be positive, got -2\n  checked '-2'\nok 7\n  checked ' 7 '"
},
{
"t": "Checked exceptions, custom exceptions and try-with-resources",
"m": 14,
"b": "<p>Java splits exceptions into two kinds:</p>\n<ul><li><strong>Unchecked</strong> (subclasses of <code>RuntimeException</code>): programming errors and invalid arguments (NullPointerException, IllegalArgumentException). Not required to be declared.</li><li><strong>Checked</strong> (other subclasses of <code>Exception</code>): conditions a caller should plan for, like I/O failures (<code>IOException</code>). The compiler forces you to either catch them or declare them with <code>throws</code>.</li></ul>\n<pre><code>static String readConfig(Path p) throws IOException {\n    return Files.readString(p);\n}</code></pre>\n<p><strong>Custom exceptions</strong> carry domain information: <code>class OutOfStockException extends RuntimeException { final String sku; ... }</code>. Chain the original cause when wrapping: <code>throw new ConfigException(\"Bad config\", e);</code>.</p>\n<p><strong>try-with-resources</strong> closes anything <code>AutoCloseable</code> (files, network connections, database handles) automatically, even when exceptions happen:</p>\n<pre><code>try (var reader = Files.newBufferedReader(path)) { ... }   // reader.close() is guaranteed</code></pre>",
"ex": "public class Main {\n    static class OutOfStockException extends RuntimeException {\n        final String sku;\n        OutOfStockException(String sku, int wanted, int left) {\n            super(sku + \": wanted \" + wanted + \", only \" + left + \" left\");\n            this.sku = sku;\n        }\n    }\n    static class Resource implements AutoCloseable {\n        private final String name;\n        Resource(String name) { this.name = name; System.out.println(\"open \" + name); }\n        @Override public void close() { System.out.println(\"close \" + name); }\n    }\n    public static void main(String[] args) {\n        try (Resource a = new Resource(\"db\"); Resource b = new Resource(\"log\")) {\n            throw new OutOfStockException(\"PB-12\", 5, 2);\n        } catch (OutOfStockException e) {\n            System.out.println(\"Handled \" + e.sku + \" -> \" + e.getMessage());\n        }\n    }\n}",
"task": "<p>Write a checked exception <code>static class InvalidSkuException extends Exception</code> with a constructor taking the bad SKU (message <code>Invalid SKU: X</code>). Write <code>static String normalize(String sku) throws InvalidSkuException</code> (uppercase, must match <code>[A-Z]{2,4}-\\d{2,5}</code>). In main, normalise the three inputs, printing the result or the message, using try-with-resources on the provided <code>AuditLog</code> so it closes once at the end. Output: <code>PB-12</code>, <code>Invalid SKU: 12-PB</code>, <code>WTR-024</code>, <code>audit log closed after 3 entries</code>.</p>",
"st": "public class Main {\n    static class AuditLog implements AutoCloseable {\n        private int entries = 0;\n        void record(String s) { entries++; }\n        @Override public void close() { System.out.println(\"audit log closed after \" + entries + \" entries\"); }\n    }\n\n    public static void main(String[] args) {\n        String[] inputs = {\"pb-12\", \"12-PB\", \"wtr-024\"};\n\n    }\n}",
"ck": "assert(/class\\s+InvalidSkuException\\s+extends\\s+Exception/.test(code), \"InvalidSkuException should extend Exception (checked).\");\nassert(/normalize\\s*\\(\\s*String\\s+sku\\s*\\)\\s*throws\\s+InvalidSkuException/.test(code), \"Declare normalize(String sku) throws InvalidSkuException.\");\nassert(/try\\s*\\(\\s*(var|AuditLog)\\s+\\w+\\s*=\\s*new\\s+AuditLog\\s*\\(\\s*\\)\\s*\\)/.test(code), \"Use try-with-resources on the AuditLog.\");\nassert(out.trim() === \"PB-12\\nInvalid SKU: 12-PB\\nWTR-024\\naudit log closed after 3 entries\", \"Check the four lines.\");",
"h": "try (AuditLog log = new AuditLog()) { for (String in : inputs) { log.record(in); try { System.out.println(normalize(in)); } catch (InvalidSkuException e) { System.out.println(e.getMessage()); } } }",
"s": "public class Main {\n    static class AuditLog implements AutoCloseable {\n        private int entries = 0;\n        void record(String s) { entries++; }\n        @Override public void close() { System.out.println(\"audit log closed after \" + entries + \" entries\"); }\n    }\n    static class InvalidSkuException extends Exception {\n        InvalidSkuException(String sku) { super(\"Invalid SKU: \" + sku); }\n    }\n    static String normalize(String sku) throws InvalidSkuException {\n        String s = sku.trim().toUpperCase();\n        if (!s.matches(\"[A-Z]{2,4}-\\\\d{2,5}\")) throw new InvalidSkuException(sku);\n        return s;\n    }\n    public static void main(String[] args) {\n        String[] inputs = {\"pb-12\", \"12-PB\", \"wtr-024\"};\n        try (AuditLog log = new AuditLog()) {\n            for (String in : inputs) {\n                log.record(in);\n                try {\n                    System.out.println(normalize(in));\n                } catch (InvalidSkuException e) {\n                    System.out.println(e.getMessage());\n                }\n            }\n        }\n    }\n}",
"deeper": "<p>Checked exceptions are controversial: they make failure modes explicit, but they clutter code and don't work well with lambdas (a <code>Function</code> can't throw a checked exception). C#, Kotlin and most newer languages dropped them. Common modern practice: checked for recoverable external failures (I/O), unchecked for everything else.</p>\n<p>Resources close in reverse order of opening (as the example shows: log, then db), and if both the body and close() throw, the close exception is attached as a \"suppressed\" exception rather than lost.</p>\n<p>In regex strings, backslashes are doubled in Java source: <code>\"\\\\d\"</code> means the regex <code>\\d</code> (a digit). Text blocks don't change that.</p>",
"terms": [
[
"checked exception",
"Must be caught or declared with throws."
],
[
"unchecked exception",
"A RuntimeException subclass, not required to be declared."
],
[
"throws",
"Declares exceptions a method may throw."
],
[
"try-with-resources",
"Automatically closes AutoCloseable resources."
],
[
"exception chaining",
"Wrapping an exception while keeping its cause."
]
],
"mistakes": [
"Declaring throws Exception everywhere.",
"Closing resources manually and missing the exception path.",
"Wrapping exceptions without passing the cause."
],
"recap": [
"Checked: catch or declare. Unchecked: optional.",
"Custom exceptions carry domain data.",
"try (resource) { } closes automatically.",
"Keep causes when wrapping."
],
"qs": [
{
"q": "Is IllegalArgumentException checked or unchecked?",
"w": "It extends RuntimeException.",
"o": [
"Unchecked",
"Checked"
],
"a": 0
},
{
"q": "Is IOException checked or unchecked?",
"w": "Callers must handle or declare it.",
"o": [
"Checked",
"Unchecked"
],
"a": 0
},
{
"q": "What's printed?",
"w": "close runs when the block ends.",
"p": 1,
"c": "public class Main {\n    static class R implements AutoCloseable { public void close() { System.out.print(\"closed \"); } }\n    public static void main(String[] args) {\n        try (R r = new R()) { System.out.print(\"using \"); }\n        System.out.println(\"after\");\n    }\n}",
"a": "using closed after"
},
{
"q": "Which interface must a resource implement for try-with-resources?",
"w": "Closeable extends it.",
"a": "AutoCloseable"
},
{
"q": "What's printed?",
"w": "The chained cause.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        Exception e = new RuntimeException(\"outer\", new IllegalStateException(\"inner\"));\n        System.out.println(e.getCause().getMessage());\n    }\n}",
"a": "inner"
},
{
"q": "What's printed?",
"w": "Case and digit count matter.",
"p": 1,
"c": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"AB-123\".matches(\"[A-Z]{2,4}-\\\\d{2,5}\") + \" \" + \"ab-1\".matches(\"[A-Z]{2,4}-\\\\d{2,5}\"));\n    }\n}",
"a": "true false"
}
],
"exOut": "open db\nopen log\nclose log\nclose db\nHandled PB-12 -> PB-12: wanted 5, only 2 left"
},
{
"t": "Level project: a payment-processing register",
"m": 40,
"project": true,
"b": "<p>Build the payment step of a point-of-sale register using everything from this level. Requirements:</p>\n<ul><li><code>sealed interface Payment permits Cash, Card, GiftCard</code> with records <code>Cash(long tenderedCents)</code>, <code>Card(String last4, boolean contactless)</code> (compact constructor rejecting anything but exactly 4 digits with <code>IllegalArgumentException(\"last4 must be 4 digits\")</code>) and <code>GiftCard(String code, long balanceCents)</code>.</li><li>A checked <code>PaymentDeclinedException</code> with a <code>shortByCents</code> field.</li><li>A functional interface <code>FeePolicy</code> with <code>long fee(Payment p, long amountCents)</code>; the demo passes a lambda (cards pay 30¢ + 2.9%, others nothing).</li><li><code>class Register implements AutoCloseable</code> holding a FeePolicy (composition). <code>String charge(long amountCents, Payment p) throws PaymentDeclinedException</code> uses one pattern-matching switch with guards: cash that doesn't cover the amount, contactless cards over $100.00 and gift cards with too little balance are declined; successes return lines like those below and add to running totals. <code>close()</code> prints the summary.</li><li><code>static String money(long cents)</code> formats <code>$X.XX</code>.</li></ul>\n<p>The demo must print:</p>\n<pre><code>OK $12.50 Cash, change $7.50\nDECLINED Cash short (short $2.50)\nDECLINED Contactless limit is $100.00\nDECLINED Gift card GC-77 balance too low (short $10.00)\nOK $25.99 Card ****0042\nClosed: 2 ok, 3 declined, collected $38.49, fees $1.05\nRejected card: last4 must be 4 digits</code></pre>",
"ex": "public class Main {\n    sealed interface Shape permits Sq, Circ {}\n    record Sq(double s) implements Shape {}\n    record Circ(double r) implements Shape {}\n    static String check(Shape sh) throws Exception {\n        return switch (sh) {\n            case Sq(double s) when s <= 0 -> throw new Exception(\"bad square\");\n            case Sq(double s) -> \"square \" + s * s;\n            case Circ c -> \"circle\";\n        };\n    }\n    public static void main(String[] args) {\n        try {\n            System.out.println(check(new Sq(3)));\n            System.out.println(check(new Sq(0)));\n        } catch (Exception e) {\n            System.out.println(\"caught: \" + e.getMessage());\n        }\n    }\n}",
"task": "<p>Build the register above the demo in the starter.</p>",
"st": "import java.util.Objects;\n\npublic class Main {\n    // sealed interface Payment + records, PaymentDeclinedException, FeePolicy, Register, money\n\n    public static void main(String[] args) {\n        FeePolicy fees = (p, amt) -> switch (p) {\n            case Card c -> 30 + amt * 29 / 1000;\n            case Cash c -> 0;\n            case GiftCard g -> 0;\n        };\n        long[] amounts = { 1250, 1250, 15000, 4000, 2599 };\n        Payment[] payments = { new Cash(2000), new Cash(1000), new Card(\"4417\", true), new GiftCard(\"GC-77\", 3000), new Card(\"0042\", false) };\n        try (Register reg = new Register(fees)) {\n            for (int i = 0; i < amounts.length; i++) {\n                try {\n                    System.out.println(reg.charge(amounts[i], payments[i]));\n                } catch (PaymentDeclinedException e) {\n                    reg.recordDecline();\n                    System.out.println(\"DECLINED \" + e.getMessage() + (e.shortByCents > 0 ? \" (short \" + money(e.shortByCents) + \")\" : \"\"));\n                }\n            }\n        }\n        try {\n            new Card(\"12\", false);\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Rejected card: \" + e.getMessage());\n        }\n    }\n}",
"ck": "assert(/sealed\\s+interface\\s+Payment\\s+permits/.test(code), \"Declare sealed interface Payment permits Cash, Card, GiftCard.\");\nassert(/record\\s+Card\\s*\\(\\s*String\\s+last4\\s*,\\s*boolean\\s+contactless\\s*\\)/.test(code), \"Declare record Card(String last4, boolean contactless).\");\nassert(/class\\s+PaymentDeclinedException\\s+extends\\s+Exception/.test(code), \"PaymentDeclinedException should be checked (extends Exception).\");\nassert(/interface\\s+FeePolicy/.test(code), \"Declare interface FeePolicy.\");\nassert(/class\\s+Register\\s+implements\\s+AutoCloseable/.test(code), \"Register should implement AutoCloseable.\");\nassert(/throws\\s+PaymentDeclinedException/.test(code), \"charge must declare throws PaymentDeclinedException.\");\nassert(/\\bwhen\\b/.test(code), \"Use guarded cases (when) in the switch.\");\nassert(out.trim() === \"OK $12.50 Cash, change $7.50\\nDECLINED Cash short (short $2.50)\\nDECLINED Contactless limit is $100.00\\nDECLINED Gift card GC-77 balance too low (short $10.00)\\nOK $25.99 Card ****0042\\nClosed: 2 ok, 3 declined, collected $38.49, fees $1.05\\nRejected card: last4 must be 4 digits\", \"Check the demo output line by line.\");",
"h": "Throwing from a switch arm works: case Cash(long t) when t < amountCents -> throw new PaymentDeclinedException(\"Cash short\", amountCents - t);",
"s": "import java.util.Objects;\n\npublic class Main {\n    sealed interface Payment permits Cash, Card, GiftCard {}\n    record Cash(long tenderedCents) implements Payment {}\n    record Card(String last4, boolean contactless) implements Payment {\n        Card {\n            if (last4 == null || !last4.matches(\"\\\\d{4}\")) throw new IllegalArgumentException(\"last4 must be 4 digits\");\n        }\n    }\n    record GiftCard(String code, long balanceCents) implements Payment {}\n\n    static class PaymentDeclinedException extends Exception {\n        final long shortByCents;\n        PaymentDeclinedException(String msg, long shortByCents) { super(msg); this.shortByCents = shortByCents; }\n    }\n\n    interface FeePolicy { long fee(Payment p, long amountCents); }\n\n    static class Register implements AutoCloseable {\n        private final FeePolicy fees;\n        private long collectedCents = 0, feesCents = 0;\n        private int ok = 0, declined = 0;\n        Register(FeePolicy fees) { this.fees = Objects.requireNonNull(fees); }\n\n        String charge(long amountCents, Payment p) throws PaymentDeclinedException {\n            String line = switch (p) {\n                case Cash(long tendered) when tendered < amountCents ->\n                    throw new PaymentDeclinedException(\"Cash short\", amountCents - tendered);\n                case Cash(long tendered) -> \"Cash, change \" + money(tendered - amountCents);\n                case Card c when c.contactless() && amountCents > 10000 ->\n                    throw new PaymentDeclinedException(\"Contactless limit is $100.00\", 0);\n                case Card c -> \"Card ****\" + c.last4();\n                case GiftCard g when g.balanceCents() < amountCents ->\n                    throw new PaymentDeclinedException(\"Gift card \" + g.code() + \" balance too low\", amountCents - g.balanceCents());\n                case GiftCard g -> \"Gift card \" + g.code() + \", left \" + money(g.balanceCents() - amountCents);\n            };\n            long fee = fees.fee(p, amountCents);\n            collectedCents += amountCents;\n            feesCents += fee;\n            ok++;\n            return \"OK \" + money(amountCents) + \" \" + line;\n        }\n        void recordDecline() { declined++; }\n\n        @Override\n        public void close() {\n            System.out.println(\"Closed: \" + ok + \" ok, \" + declined + \" declined, collected \" + money(collectedCents) + \", fees \" + money(feesCents));\n        }\n    }\n\n    static String money(long cents) {\n        return \"$\" + cents / 100 + \".\" + String.format(\"%02d\", cents % 100);\n    }\n\n    public static void main(String[] args) {\n        FeePolicy fees = (p, amt) -> switch (p) {\n            case Card c -> 30 + amt * 29 / 1000;\n            case Cash c -> 0;\n            case GiftCard g -> 0;\n        };\n        long[] amounts = { 1250, 1250, 15000, 4000, 2599 };\n        Payment[] payments = { new Cash(2000), new Cash(1000), new Card(\"4417\", true), new GiftCard(\"GC-77\", 3000), new Card(\"0042\", false) };\n        try (Register reg = new Register(fees)) {\n            for (int i = 0; i < amounts.length; i++) {\n                try {\n                    System.out.println(reg.charge(amounts[i], payments[i]));\n                } catch (PaymentDeclinedException e) {\n                    reg.recordDecline();\n                    System.out.println(\"DECLINED \" + e.getMessage() + (e.shortByCents > 0 ? \" (short \" + money(e.shortByCents) + \")\" : \"\"));\n                }\n            }\n        }\n        try {\n            new Card(\"12\", false);\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Rejected card: \" + e.getMessage());\n        }\n    }\n}",
"deeper": "<p>Throwing from a switch arm keeps the decline rules next to the success rules, and the compiler still checks exhaustiveness. A real payments system would return a result type (approved or declined) for expected outcomes and reserve exceptions for failures like a network outage; we use a checked exception here to practise the mechanics.</p>\n<p>The register owns a <code>FeePolicy</code> rather than subclassing per fee scheme: swapping processors means passing a different lambda. That's composition and the strategy pattern together.</p>\n<p>try-with-resources guarantees the end-of-shift summary even if an unexpected exception escapes the loop, the same guarantee you'd want for closing a cash drawer session or a database transaction.</p>",
"terms": [
[
"payment processor",
"The service that authorises card payments and charges fees."
],
[
"interchange fee",
"The percentage-plus-fixed fee charged per card transaction."
],
[
"result type",
"A value representing success or failure instead of throwing."
]
],
"mistakes": [
"Declines handled by if-chains outside the switch, duplicating type checks.",
"Forgetting that the fee only applies to successful charges.",
"Catching Exception in main and hiding the real error types."
],
"recap": [
"Sealed records model the payment kinds.",
"Guards express the business rules.",
"Checked exceptions for declines; AutoCloseable for the shift summary.",
"Composition for the fee policy."
],
"mac": "<p>On your Mac, split this into <code>Payment.java</code> (the sealed interface and records can live in one file only if nested; otherwise one file each), <code>Register.java</code> and <code>Main.java</code>, compile with <code>javac *.java</code> and run <code>java Main</code>. Then add a fourth payment type and watch every non-exhaustive switch fail to compile.</p>",
"qs": [
{
"q": "What's printed?",
"w": "Object isn't sealed, so default is required.",
"p": 1,
"c": "public class Main {\n    static String f(Object o) {\n        return switch (o) {\n            case Integer i when i > 10 -> \"big\";\n            case Integer i -> \"small\";\n            default -> \"other\";\n        };\n    }\n    public static void main(String[] args) {\n        System.out.println(f(42) + \" \" + f(3) + \" \" + f(\"x\"));\n    }\n}",
"a": "big small other"
},
{
"q": "What's 30 + 2599 * 29 / 1000 in Java long arithmetic?",
"w": "Integer division truncates 75.371 to 75.",
"a": "105"
},
{
"q": "Why is PaymentDeclinedException checked in this design?",
"w": "The compiler enforces handling.",
"o": [
"Callers are forced to plan for declines",
"Checked exceptions are faster",
"Unchecked exceptions can't have fields"
],
"a": 0
},
{
"q": "Which principle does passing a FeePolicy lambda to Register follow?",
"w": "Behaviour is plugged in.",
"o": [
"Composition / strategy",
"Inheritance",
"Encapsulation only"
],
"a": 0
},
{
"q": "What happens if you add a fourth record to Payment's permits list?",
"w": "Exhaustiveness checking.",
"o": [
"Switches without a case for it fail to compile",
"It's silently ignored",
"A runtime exception occurs immediately"
],
"a": 0
},
{
"q": "When does Register.close() run in the demo?",
"w": "Always, on the way out.",
"o": [
"When the try-with-resources block ends",
"Only if an exception occurs",
"Never; you must call it"
],
"a": 0
}
],
"exOut": "square 9.0\ncaught: bad square"
}
],
"predict": [
{
"c": "public class Main {\n    static class A { String name() { return \"A\"; } String hello() { return \"I am \" + name(); } }\n    static class B extends A { @Override String name() { return \"B\"; } }\n    public static void main(String[] args) {\n        System.out.println(new B().hello());\n    }\n}",
"o": [
"I am B",
"I am A"
],
"a": "I am B",
"why": "Calls inside the parent still dispatch to the override."
},
{
"c": "public class Main {\n    static class A { static String id() { return \"A\"; } }\n    static class B extends A { static String id() { return \"B\"; } }\n    public static void main(String[] args) {\n        A x = new B();\n        System.out.println(x.id());\n    }\n}",
"o": [
"A",
"B"
],
"a": "A",
"why": "Static methods are hidden, not overridden: the declared type decides."
},
{
"c": "public class Main {\n    static class A { String f = \"A\"; }\n    static class B extends A { String f = \"B\"; }\n    public static void main(String[] args) {\n        A x = new B();\n        System.out.println(x.f);\n    }\n}",
"o": [
"A",
"B"
],
"a": "A",
"why": "Fields aren't polymorphic; only methods dispatch."
},
{
"c": "public class Main {\n    static int f() {\n        try { throw new RuntimeException(); }\n        catch (RuntimeException e) { return 1; }\n        finally { System.out.print(\"F \"); }\n    }\n    public static void main(String[] args) {\n        System.out.println(f());\n    }\n}",
"o": [
"F 1",
"1",
"1 F"
],
"a": "F 1",
"why": "finally runs before the return completes."
},
{
"c": "public class Main {\n    interface I { default String hi() { return \"I\"; } }\n    static class C implements I { public String hi() { return \"C+\" + I.super.hi(); } }\n    public static void main(String[] args) {\n        System.out.println(new C().hi());\n    }\n}",
"o": [
"C+I",
"C",
"I"
],
"a": "C+I",
"why": "Interface.super.method() calls the default."
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        try {\n            Object o = \"hello\";\n            Integer i = (Integer) o;\n            System.out.println(i);\n        } catch (ClassCastException e) {\n            System.out.println(\"CCE\");\n        }\n    }\n}",
"o": [
"CCE",
"hello",
"0"
],
"a": "CCE",
"why": "A String isn't an Integer."
},
{
"c": "public class Main {\n    static class R implements AutoCloseable {\n        final String n; R(String n) { this.n = n; }\n        public void close() { System.out.print(n); }\n    }\n    public static void main(String[] args) {\n        try (R a = new R(\"1\"); R b = new R(\"2\")) { System.out.print(\"body \"); }\n        System.out.println();\n    }\n}",
"o": [
"body 21",
"body 12"
],
"a": "body 21",
"why": "Closed in reverse order."
},
{
"c": "public class Main {\n    sealed interface S permits X, Y {}\n    record X() implements S {}\n    record Y() implements S {}\n    public static void main(String[] args) {\n        S s = new Y();\n        System.out.println(switch (s) { case X x -> 1; case Y y -> 2; });\n    }\n}",
"o": [
"2",
"1"
],
"a": "2",
"why": "The Y case matches."
},
{
"c": "public class Main {\n    static void f() throws Exception { throw new Exception(\"deep\"); }\n    public static void main(String[] args) {\n        try { f(); } catch (Exception e) { System.out.println(e.getMessage().toUpperCase()); }\n    }\n}",
"o": [
"DEEP",
"deep"
],
"a": "DEEP",
"why": "The message, uppercased."
},
{
"c": "public class Main {\n    static abstract class A { A() { System.out.print(describe()); } abstract String describe(); }\n    static class B extends A { String s = \"ready\"; String describe() { return \"B:\" + s; } }\n    public static void main(String[] args) {\n        new B();\n        System.out.println();\n    }\n}",
"o": [
"B:null",
"B:ready"
],
"a": "B:null",
"why": "The parent constructor runs before B's fields are initialised: never call overridable methods from constructors."
}
],
"bugs": [
{
"c": "public class Main {\n    static class Animal {\n        String sound() { return \"...\"; }\n    }\n    static class Dog extends Animal {\n        String Sound() { return \"woof\"; }\n    }\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.sound());\n    }\n}",
"o": "woof",
"tip": "Sound with a capital S is a new method, not an override. @Override would have caught it.",
"fix": "public class Main {\n    static class Animal {\n        String sound() { return \"...\"; }\n    }\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"woof\"; }\n    }\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.sound());\n    }\n}"
},
{
"c": "public class Main {\n    public static void main(String[] args) {\n        String[] inputs = {\"4\", \"x\", \"6\"};\n        int total = 0;\n        for (String s : inputs) {\n            try {\n                total += Integer.parseInt(s);\n            } catch (NumberFormatException e) {\n                total = 0;\n            }\n        }\n        System.out.println(total);\n    }\n}",
"o": "10",
"tip": "The catch resets the total. Skip bad input instead (an empty catch is still a smell: report it).",
"fix": "public class Main {\n    public static void main(String[] args) {\n        String[] inputs = {\"4\", \"x\", \"6\"};\n        int total = 0;\n        int skipped = 0;\n        for (String s : inputs) {\n            try {\n                total += Integer.parseInt(s);\n            } catch (NumberFormatException e) {\n                skipped++;\n            }\n        }\n        System.out.println(total);\n    }\n}"
},
{
"c": "public class Main {\n    static class OutOfStockException extends RuntimeException {\n        final String sku;\n        OutOfStockException(String sku) { this.sku = sku; }\n    }\n    public static void main(String[] args) {\n        try {\n            throw new OutOfStockException(\"PB-12\");\n        } catch (OutOfStockException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}",
"o": "Out of stock: PB-12",
"tip": "The constructor never passes a message to super, so getMessage() returns null.",
"fix": "public class Main {\n    static class OutOfStockException extends RuntimeException {\n        final String sku;\n        OutOfStockException(String sku) {\n            super(\"Out of stock: \" + sku);\n            this.sku = sku;\n        }\n    }\n    public static void main(String[] args) {\n        try {\n            throw new OutOfStockException(\"PB-12\");\n        } catch (OutOfStockException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}"
},
{
"c": "public class Main {\n    interface Shape { double area(); }\n    record Square(double s) implements Shape {\n        double area() { return s * s; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Square(3).area());\n    }\n}",
"o": "9.0",
"tip": "Interface methods are public; the implementation can't be package-private (compile error).",
"fix": "public class Main {\n    interface Shape { double area(); }\n    record Square(double s) implements Shape {\n        public double area() { return s * s; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Square(3).area());\n    }\n}"
},
{
"c": "public class Main {\n    static String classify(Object o) {\n        try {\n            int n = (Integer) o;\n            return n % 2 == 0 ? \"even\" : \"odd\";\n        } catch (Exception e) {\n            return \"not a number\";\n        } catch (ClassCastException e) {\n            return \"wrong type\";\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(classify(4) + \" \" + classify(\"4\"));\n    }\n}",
"o": "even wrong type",
"tip": "The general catch comes first, making the specific one unreachable (compile error). Specific first.",
"fix": "public class Main {\n    static String classify(Object o) {\n        try {\n            int n = (Integer) o;\n            return n % 2 == 0 ? \"even\" : \"odd\";\n        } catch (ClassCastException e) {\n            return \"wrong type\";\n        } catch (Exception e) {\n            return \"not a number\";\n        }\n    }\n    public static void main(String[] args) {\n        System.out.println(classify(4) + \" \" + classify(\"4\"));\n    }\n}"
},
{
"c": "public class Main {\n    sealed interface Fee permits Flat, Pct {}\n    record Flat(long cents) implements Fee {}\n    record Pct(int pct) implements Fee {}\n    static long apply(Fee f, long amt) {\n        return switch (f) {\n            case Pct p -> amt * p.pct() / 100;\n            case Pct p when p.pct() == 0 -> 0;\n            case Flat fl -> fl.cents();\n        };\n    }\n    public static void main(String[] args) {\n        System.out.println(apply(new Pct(10), 1000) + apply(new Flat(50), 1000));\n    }\n}",
"o": "150",
"tip": "The guarded case comes after the unguarded one, so it's dominated (compile error). Put guards first, or drop the redundant case.",
"fix": "public class Main {\n    sealed interface Fee permits Flat, Pct {}\n    record Flat(long cents) implements Fee {}\n    record Pct(int pct) implements Fee {}\n    static long apply(Fee f, long amt) {\n        return switch (f) {\n            case Pct p when p.pct() == 0 -> 0;\n            case Pct p -> amt * p.pct() / 100;\n            case Flat fl -> fl.cents();\n        };\n    }\n    public static void main(String[] args) {\n        System.out.println(apply(new Pct(10), 1000) + apply(new Flat(50), 1000));\n    }\n}"
},
{
"c": "public class Main {\n    static class Base {\n        protected final String name;\n        Base(String name) { this.name = name; }\n    }\n    static class Child extends Base {\n        Child(String name) { this.name = name.toUpperCase(); }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Child(\"ada\").name);\n    }\n}",
"o": "ADA",
"tip": "Base has no no-arg constructor, so Child must call super(...) explicitly (and can't assign the final field itself).",
"fix": "public class Main {\n    static class Base {\n        protected final String name;\n        Base(String name) { this.name = name; }\n    }\n    static class Child extends Base {\n        Child(String name) { super(name.toUpperCase()); }\n    }\n    public static void main(String[] args) {\n        System.out.println(new Child(\"ada\").name);\n    }\n}"
},
{
"c": "public class Main {\n    static String kind(Object o) {\n        if (o instanceof Number) return \"number\";\n        if (o instanceof Integer) return \"integer\";\n        return \"other\";\n    }\n    public static void main(String[] args) {\n        System.out.println(kind(5) + \" \" + kind(2.5) + \" \" + kind(\"x\"));\n    }\n}",
"o": "integer number other",
"tip": "Integer is a Number, so the general test wins first. Test the most specific type first.",
"fix": "public class Main {\n    static String kind(Object o) {\n        if (o instanceof Integer) return \"integer\";\n        if (o instanceof Number) return \"number\";\n        return \"other\";\n    }\n    public static void main(String[] args) {\n        System.out.println(kind(5) + \" \" + kind(2.5) + \" \" + kind(\"x\"));\n    }\n}"
}
]
});
