/* generated from course-src/sql/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Foundations: asking questions of data",
"blurb": "What databases are, and how to read data with SELECT: choosing columns, filtering with WHERE, handling NULL, pattern matching, sorting, limiting and calculating.",
"lessons": [
{
"t": "What databases and SQL are",
"m": 14,
"db": "shop",
"b": "<p>Almost every app you use keeps its data in a <strong>database</strong>: your orders, messages, workouts, grades and bank transactions. The most common kind is a <strong>relational database</strong>, which stores data in <strong>tables</strong>, like spreadsheets with strict rules:</p>\n<ul><li>A table holds one kind of thing: <code>customers</code>, <code>products</code>, <code>orders</code>.</li><li>Each <strong>row</strong> is one item (one customer). Each <strong>column</strong> is one fact about it (name, city), and every value in a column has the same type.</li><li>A <strong>primary key</strong> column (usually <code>id</code>) gives every row a unique identity.</li></ul>\n<p><strong>SQL</strong> (Structured Query Language, said \"S-Q-L\" or \"sequel\") is the language for talking to relational databases. It's <strong>declarative</strong>: you describe <em>what</em> you want, and the database works out <em>how</em> to get it. The same SQL works, with small differences, in SQLite, PostgreSQL, MySQL, SQL Server and Oracle.</p>\n<p>Your first query reads every column (<code>*</code>) of every row:</p>\n<pre><code>SELECT * FROM customers;</code></pre>\n<p>This course uses <strong>SQLite</strong>, a real database engine that runs right inside the app (and inside your iPhone, every browser and most apps on your Mac). Each run starts from a fresh copy of the practice data, so you can't break anything. This lesson's database is <strong>shop</strong>: tables <code>customers</code>, <code>products</code>, <code>orders</code> and <code>order_items</code>.</p>",
"ex": "SELECT * FROM products;",
"task": "<p>Show every column and every row of the <code>customers</code> table.</p>",
"st": "-- Write your query below",
"h": "SELECT * FROM customers;",
"s": "SELECT * FROM customers;",
"deeper": "<p>Edgar F. Codd invented the relational model at IBM in 1970: data as relations (tables) manipulated with mathematical set operations. IBM's System R project created SEQUEL in 1974, renamed SQL; Oracle shipped the first commercial SQL database in 1979. Fifty years on, SQL is still one of the most-used languages in the world, used by developers, analysts, scientists and product managers alike.</p>\n<p>SQLite (2000, D. Richard Hipp) is the most widely deployed database engine on Earth: it's in every iPhone and Android phone, every Mac, every major browser and countless apps. Unlike PostgreSQL or MySQL, it isn't a separate server: the whole database is one file, read directly by the program.</p>\n<p>Keywords like <code>SELECT</code> and <code>FROM</code> aren't case-sensitive, so <code>select * from products</code> works too. Writing keywords in capitals is a strong convention that makes queries easier to scan. Statements end with a semicolon.</p>",
"terms": [
[
"database",
"An organised store of data, managed by software."
],
[
"relational database",
"A database that stores data in related tables."
],
[
"table",
"A set of rows that all have the same columns."
],
[
"row",
"One record in a table."
],
[
"column",
"One named attribute, with the same type for every row."
],
[
"primary key",
"A column whose value uniquely identifies each row."
],
[
"SQL",
"Structured Query Language: the language of relational databases."
]
],
"mistakes": [
"Forgetting the semicolon between statements.",
"Misspelling a table name (customer instead of customers).",
"Thinking SQL is case-sensitive for keywords (it isn't), while text values like 'London' are."
],
"recap": [
"Relational databases store data in tables of rows and columns.",
"SQL describes what data you want; the database figures out how.",
"SELECT * FROM table shows everything in a table.",
"A primary key uniquely identifies each row."
],
"mac": "<p>Open Terminal and run <code>sqlite3 shop.db</code>. Type <code>.mode box</code>, then create a tiny table: <code>CREATE TABLE pets (id INTEGER PRIMARY KEY, name TEXT);</code>, <code>INSERT INTO pets (name) VALUES ('Rex'), ('Mochi');</code> and <code>SELECT * FROM pets;</code>. Quit with <code>.quit</code> and reopen: your data is still there.</p>",
"qs": [
{
"q": "How many products are there?",
"w": "COUNT(*) counts rows; you'll learn it properly in Level 1.",
"p": 1,
"c": "SELECT COUNT(*) FROM products;",
"a": "13"
},
{
"q": "What does SQL stand for?",
"w": "Pronounced \"S-Q-L\" or \"sequel\".",
"a": "Structured Query Language"
},
{
"q": "In a table, what is one record called?",
"w": "Columns are the attributes; rows are the records.",
"o": [
"A row",
"A column",
"A key"
],
"a": 0
},
{
"q": "What does * mean in SELECT * FROM customers?",
"w": "SELECT chooses columns; * means every one.",
"o": [
"All columns",
"All tables",
"All rows that match"
],
"a": 0
},
{
"q": "What's the column that uniquely identifies each row called?",
"w": "Usually an id column.",
"a": [
"primary key",
"the primary key",
"a primary key"
]
},
{
"q": "SQL is a declarative language. What does that mean?",
"w": "The database chooses how to execute the query.",
"o": [
"You describe what you want, not the steps to get it",
"You declare variables before using them",
"It only works with declared tables"
],
"a": 0
}
]
},
{
"t": "Choosing columns",
"m": 12,
"db": "shop",
"b": "<p>Usually you don't want every column. List the ones you need, separated by commas, in the order you want them:</p>\n<pre><code>SELECT name, price\nFROM products;</code></pre>\n<p>SQL doesn't care about line breaks, so put each clause on its own line for readability. A few more things you can put in the <code>SELECT</code> list:</p>\n<ul><li>The same column twice, or columns in any order: <code>SELECT price, name, price FROM products;</code></li><li>Calculations: <code>SELECT name, price * 2 FROM products;</code></li><li>Constant values: <code>SELECT name, 'in stock' FROM products;</code></li></ul>\n<p>Choosing only what you need is good practice: results are easier to read, faster to send over a network, and your query won't silently change if someone adds a column to the table later. In real code, avoid <code>SELECT *</code> except for quick exploration.</p>",
"ex": "SELECT name, category, price\nFROM products;\n\nSELECT category, name\nFROM products;",
"task": "<p>Show each customer's <code>name</code> and <code>city</code>, in that order.</p>",
"st": "SELECT\nFROM customers;",
"h": "SELECT name, city FROM customers;",
"s": "SELECT name, city\nFROM customers;",
"deeper": "<p>A query's result is itself a table (sometimes called a <strong>result set</strong>), with its own columns and rows. That idea, \"queries take tables and produce tables\", is what lets you nest queries inside other queries later on.</p>\n<p>Column names can be written <code>products.name</code> (table, dot, column). That's optional when only one table is involved, and essential when you combine tables that share column names, as you'll do in Level 2.</p>\n<p>If a column name is a reserved word or has spaces, wrap it in double quotes: <code>\"order\"</code>, <code>\"first name\"</code>. Better yet, name columns in lowercase <code>snake_case</code> so you never need quotes. Single quotes are for text values; double quotes are for names.</p>",
"terms": [
[
"column list",
"The comma-separated columns after SELECT."
],
[
"result set",
"The table a query returns."
],
[
"clause",
"A part of a statement, like SELECT ... or FROM ...."
],
[
"snake_case",
"Lowercase words joined by underscores: unit_price."
]
],
"mistakes": [
"Leaving a trailing comma before FROM: SELECT name, city, FROM ...",
"Forgetting commas between columns: SELECT name city (which renames name to city!).",
"Using single quotes around column names."
],
"recap": [
"List columns after SELECT, separated by commas.",
"Order in the list = order in the result.",
"Calculations and constants can be columns too.",
"Prefer named columns over SELECT * in real code."
],
"qs": [
{
"q": "How many columns does this return?",
"w": "Each listed item becomes a column, even repeats.",
"c": "SELECT name, price, name FROM products;",
"o": [
"3",
"2",
"5"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Oat milk costs 3.25.",
"p": 1,
"c": "SELECT price FROM products WHERE id = 3;",
"a": "3.25"
},
{
"q": "What does this return?",
"w": "One column, one row.",
"p": 1,
"c": "SELECT name FROM customers WHERE id = 7;",
"a": "Tim Berners-Lee"
},
{
"q": "What's wrong with SELECT name, city, FROM customers?",
"w": "The column list can't end with a comma.",
"o": [
"The comma before FROM",
"name and city must be in alphabetical order",
"FROM must come first"
],
"a": 0
},
{
"q": "Which quotes are used for text values in SQL?",
"w": "Double quotes are for names like \"order\".",
"a": [
"single quotes",
"single",
"'"
]
},
{
"q": "What is the table a query returns called?",
"w": "Queries produce tables.",
"a": [
"result set",
"a result set",
"result"
]
}
]
},
{
"t": "Calculated columns and aliases",
"m": 14,
"db": "shop",
"b": "<p>SQL can calculate as it reads. Arithmetic works as you'd expect: <code>+ - * /</code> and <code>%</code> (remainder), with parentheses for grouping.</p>\n<pre><code>SELECT name, price, stock, price * stock\nFROM products;</code></pre>\n<p>That last column gets an ugly name (<code>price * stock</code>). Give it a clear name with an <strong>alias</strong> using <code>AS</code>:</p>\n<pre><code>SELECT name, price * stock AS stock_value\nFROM products;</code></pre>\n<p>Text can be joined with <code>||</code> (the SQL standard's concatenation operator; MySQL uses <code>CONCAT()</code>):</p>\n<pre><code>SELECT name || ' (' || category || ')' AS label FROM products;</code></pre>\n<p>Watch out for <strong>integer division</strong>: in SQLite and PostgreSQL, dividing two whole numbers gives a whole number, so <code>7 / 2</code> is <code>3</code>. Make one side a decimal (<code>7.0 / 2</code> or <code>7 * 1.0 / 2</code>) to get <code>3.5</code>. Round with <code>ROUND(value, places)</code>.</p>",
"ex": "SELECT name,\n       price,\n       stock,\n       price * stock AS stock_value,\n       ROUND(price * 1.0825, 2) AS price_with_tax,\n       name || ' - ' || category AS label\nFROM products;\n\nSELECT 7 / 2 AS whole, 7.0 / 2 AS decimal, 7 % 2 AS remainder;",
"task": "<p>Show each product's <code>name</code>, its <code>price</code>, and a column named <code>sale_price</code> that is the price with 20% off, rounded to 2 decimal places.</p>",
"st": "SELECT name, price\nFROM products;",
"h": "ROUND(price * 0.8, 2) AS sale_price",
"s": "SELECT name, price, ROUND(price * 0.8, 2) AS sale_price\nFROM products;",
"deeper": "<p>You can run <code>SELECT</code> without <code>FROM</code> to use SQL as a calculator: <code>SELECT 2 + 3 * 4;</code>. That's handy for testing functions quickly.</p>\n<p>The <code>AS</code> keyword is optional (<code>price * 2 doubled</code> works), which is why a missing comma silently renames a column instead of causing an error. Always writing <code>AS</code> makes intent obvious.</p>\n<p>Money is often stored as integer cents (1999 rather than 19.99) because binary floating-point numbers can't represent most decimals exactly: <code>SELECT 0.1 + 0.2;</code> gives 0.30000000000000004 in SQLite. PostgreSQL's <code>NUMERIC</code> type stores exact decimals, the usual choice there for money.</p>",
"terms": [
[
"expression",
"A calculation that produces a value, like price * stock."
],
[
"alias",
"A name given to a column (or table) with AS."
],
[
"concatenation",
"Joining text together, with || in SQL."
],
[
"integer division",
"Division of whole numbers that drops the remainder."
],
[
"ROUND",
"A function rounding a number to a number of decimal places."
]
],
"mistakes": [
"Expecting 7 / 2 to be 3.5 (it's 3 with integers).",
"Using + to join text (that's arithmetic in SQL).",
"Forgetting the alias, leaving unreadable column names."
],
"recap": [
"Calculate in SELECT with + - * / %.",
"Name calculated columns with AS.",
"Join text with ||.",
"Multiply by 1.0 to avoid integer division; round with ROUND."
],
"qs": [
{
"q": "What does this return?",
"w": "Both sides are integers, so the result is an integer.",
"p": 1,
"c": "SELECT 7 / 2;",
"a": "3"
},
{
"q": "What does this return?",
"w": "One decimal makes it decimal division.",
"p": 1,
"c": "SELECT 7.0 / 2;",
"a": "3.5"
},
{
"q": "What does this return?",
"w": "|| joins text.",
"p": 1,
"c": "SELECT 'SQL' || ' ' || 'rocks';",
"a": "SQL rocks"
},
{
"q": "What does this return?",
"w": "39.99 × 12 = 479.88.",
"p": 1,
"c": "SELECT ROUND(price * stock, 2) FROM products WHERE id = 12;",
"a": "479.88"
},
{
"q": "Which keyword gives a column a name?",
"w": "price * 2 AS doubled.",
"o": [
"AS",
"NAME",
"RENAME"
],
"a": 0
},
{
"q": "What does SELECT name city FROM customers return?",
"w": "Without a comma, city becomes an alias for name.",
"o": [
"One column of names, titled city",
"Two columns",
"An error"
],
"a": 0
}
]
},
{
"t": "Filtering rows with WHERE",
"m": 14,
"db": "shop",
"b": "<p><code>WHERE</code> keeps only the rows where a condition is true:</p>\n<pre><code>SELECT name, price\nFROM products\nWHERE price &lt; 5;</code></pre>\n<p>Comparison operators: <code>=</code> (equal; SQL uses a single equals sign), <code>&lt;&gt;</code> or <code>!=</code> (not equal), <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>.</p>\n<ul><li>Text values go in <strong>single quotes</strong>: <code>WHERE city = 'London'</code>. Text comparison is case-sensitive with <code>=</code> in SQLite and PostgreSQL ('london' doesn't match).</li><li>Dates stored as <code>'YYYY-MM-DD'</code> text compare correctly as text: <code>WHERE ordered_at &gt;= '2025-07-01'</code>.</li><li><code>WHERE</code> can use columns you don't select, and calculations: <code>WHERE price * stock &gt; 1000</code>.</li></ul>\n<p>The clauses must come in order: <code>SELECT</code>, then <code>FROM</code>, then <code>WHERE</code>.</p>",
"ex": "SELECT name, price\nFROM products\nWHERE price < 5;\n\nSELECT id, ordered_at, status\nFROM orders\nWHERE status = 'pending';\n\nSELECT name, price * stock AS stock_value\nFROM products\nWHERE price * stock > 1000;",
"task": "<p>Show the <code>id</code> and <code>ordered_at</code> of every order placed on or after <code>2025-10-01</code>.</p>",
"st": "SELECT id, ordered_at\nFROM orders;",
"h": "WHERE ordered_at >= '2025-10-01'",
"s": "SELECT id, ordered_at\nFROM orders\nWHERE ordered_at >= '2025-10-01';",
"deeper": "<p>ISO 8601 dates (<code>YYYY-MM-DD</code>) sort and compare correctly as plain text because the most significant part comes first. That's why SQLite, which has no separate date type, stores dates this way, and why you should too in any text format (file names, logs). <code>'03/04/2025'</code> style dates break both sorting and comparison.</p>\n<p>Under the hood, the database evaluates the condition for each row: true keeps it, false or unknown drops it. \"Unknown\" comes from NULL, the subject of the next lessons but one.</p>\n<p>MySQL and SQL Server compare text case-insensitively by default (depending on \"collation\"); SQLite and PostgreSQL are case-sensitive. Portable code uses <code>LOWER(city) = 'london'</code> when case shouldn't matter.</p>",
"terms": [
[
"WHERE",
"The clause that filters rows by a condition."
],
[
"condition",
"An expression that is true, false or unknown for each row."
],
[
"comparison operator",
"=, <>, !=, <, <=, >, >=."
],
[
"ISO 8601",
"The YYYY-MM-DD date format that sorts correctly as text."
]
],
"mistakes": [
"Using == instead of = (SQLite tolerates it, most databases don't).",
"Forgetting quotes around text: WHERE city = London.",
"Putting WHERE before FROM."
],
"recap": [
"WHERE keeps rows where the condition is true.",
"Text in single quotes; comparisons are case-sensitive here.",
"ISO dates compare correctly as text.",
"Clause order: SELECT, FROM, WHERE."
],
"qs": [
{
"q": "How many products cost less than 5?",
"w": "Green tea, oat milk, protein bar and dark chocolate.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE price < 5;",
"a": "4"
},
{
"q": "What does this return?",
"w": "The only product that's out of stock.",
"p": 1,
"c": "SELECT name FROM products WHERE stock = 0;",
"a": "Dark chocolate"
},
{
"q": "What does this return?",
"w": "Text comparison is case-sensitive: 'london' isn't 'London'.",
"p": 1,
"c": "SELECT COUNT(*) FROM customers WHERE city = 'london';",
"a": "0"
},
{
"q": "Which is the SQL \"not equal\" operator in the standard?",
"w": "!= also works in most databases.",
"o": [
"<>",
"=!",
"><"
],
"a": 0
},
{
"q": "Which clause comes right after FROM?",
"w": "SELECT, FROM, WHERE.",
"a": "WHERE"
},
{
"q": "Why do dates like 2025-03-02 compare correctly as text?",
"w": "That's ISO 8601's design.",
"o": [
"The biggest unit (year) comes first, so text order matches date order",
"SQLite converts them automatically",
"They're stored as numbers"
],
"a": 0
}
]
},
{
"t": "Combining conditions: AND, OR, NOT",
"m": 14,
"db": "shop",
"b": "<p>Combine conditions with <strong>logical operators</strong>:</p>\n<ul><li><code>AND</code>: both must be true. <code>WHERE category = 'Gear' AND price &lt; 20</code></li><li><code>OR</code>: at least one must be true. <code>WHERE city = 'London' OR city = 'Boston'</code></li><li><code>NOT</code>: reverses a condition. <code>WHERE NOT status = 'delivered'</code></li></ul>\n<p><code>AND</code> binds tighter than <code>OR</code>, just like multiplication before addition. This trips everyone up:</p>\n<pre><code>-- Intended: cheap items in Drinks or Snacks\nWHERE category = 'Drinks' OR category = 'Snacks' AND price &lt; 4\n-- Actually means: Drinks (any price), OR (Snacks under 4)\nWHERE (category = 'Drinks' OR category = 'Snacks') AND price &lt; 4   -- correct</code></pre>\n<p>Rule: whenever you mix <code>AND</code> and <code>OR</code>, add parentheses.</p>",
"ex": "SELECT name, category, price\nFROM products\nWHERE category = 'Gear' AND price < 20;\n\nSELECT name, category, price\nFROM products\nWHERE category = 'Drinks' OR category = 'Snacks' AND price < 4;\n\nSELECT name, category, price\nFROM products\nWHERE (category = 'Drinks' OR category = 'Snacks') AND price < 4;",
"task": "<p>Find orders that still need attention: status <code>pending</code> or <code>shipped</code>, placed on or after <code>2025-12-01</code>. Show <code>id</code>, <code>ordered_at</code> and <code>status</code>.</p>",
"st": "SELECT id, ordered_at, status\nFROM orders\nWHERE status = 'pending' OR status = 'shipped' AND ordered_at >= '2025-12-01';",
"h": "Put parentheses around the two status conditions.",
"s": "SELECT id, ordered_at, status\nFROM orders\nWHERE (status = 'pending' OR status = 'shipped') AND ordered_at >= '2025-12-01';",
"deeper": "<p>Boolean logic follows De Morgan's laws: <code>NOT (a AND b)</code> equals <code>NOT a OR NOT b</code>, and <code>NOT (a OR b)</code> equals <code>NOT a AND NOT b</code>. They're useful when rewriting a condition to read more naturally.</p>\n<p>SQL actually uses <strong>three-valued logic</strong>: true, false and unknown (from NULL). <code>NULL AND false</code> is false, <code>NULL OR true</code> is true, and everything else involving NULL is unknown, which WHERE treats as \"not true\", so the row is dropped. More on that soon.</p>\n<p>The database is free to evaluate conditions in any order (there's no guaranteed short-circuiting like in programming languages), so don't rely on order to avoid errors in conditions.</p>",
"terms": [
[
"AND",
"True when both conditions are true."
],
[
"OR",
"True when at least one condition is true."
],
[
"NOT",
"Reverses a condition."
],
[
"precedence",
"Which operator is applied first; AND before OR."
],
[
"three-valued logic",
"SQL's true, false and unknown."
]
],
"mistakes": [
"Mixing AND and OR without parentheses.",
"Writing WHERE city = 'London' OR 'Boston' (the second part isn't a comparison).",
"Using AND when you meant OR: city = 'London' AND city = 'Boston' is never true."
],
"recap": [
"AND narrows, OR widens, NOT reverses.",
"AND is evaluated before OR.",
"Use parentheses whenever you mix them.",
"NULL brings a third value: unknown."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "All three drinks, plus the two snacks under 4.",
"p": 1,
"c": "SELECT * FROM products WHERE category = 'Drinks' OR category = 'Snacks' AND price < 4;",
"a": "5"
},
{
"q": "How many rows does this return?",
"w": "Oat milk, protein bar, dark chocolate.",
"p": 1,
"c": "SELECT * FROM products WHERE (category = 'Drinks' OR category = 'Snacks') AND price < 4;",
"a": "3"
},
{
"q": "How many rows does this return?",
"w": "A single value can't equal both.",
"p": 1,
"c": "SELECT * FROM customers WHERE city = 'London' AND city = 'Boston';",
"a": "0"
},
{
"q": "Which operator does SQL apply first?",
"w": "Like × before +.",
"o": [
"AND",
"OR",
"Whichever comes first"
],
"a": 0
},
{
"q": "NOT (a OR b) is the same as...?",
"w": "De Morgan's law.",
"o": [
"NOT a AND NOT b",
"NOT a OR NOT b",
"a AND b"
],
"a": 0
},
{
"q": "What does WHERE treat an \"unknown\" condition as?",
"w": "The row is filtered out.",
"a": [
"false",
"not true"
]
}
]
},
{
"t": "Ranges, lists and patterns",
"m": 14,
"db": "shop",
"b": "<p>Three shortcuts make common filters shorter and clearer:</p>\n<ul><li><code>BETWEEN low AND high</code>: an <strong>inclusive</strong> range. <code>WHERE price BETWEEN 5 AND 20</code> includes 5 and 20.</li><li><code>IN (list)</code>: matches any value in a list. <code>WHERE city IN ('London', 'Boston')</code> replaces a chain of ORs. <code>NOT IN</code> excludes them.</li><li><code>LIKE pattern</code>: text patterns. <code>%</code> matches any run of characters (including none) and <code>_</code> matches exactly one character.</li></ul>\n<pre><code>WHERE name LIKE 'D%'       -- starts with D\nWHERE name LIKE '%tea%'    -- contains \"tea\"\nWHERE email LIKE '%@example.com'\nWHERE code LIKE 'CS1__'    -- CS1 followed by exactly two characters</code></pre>\n<p>In SQLite, <code>LIKE</code> ignores case for English letters (<code>'%TEA%'</code> matches \"Green tea\"); in PostgreSQL it's case-sensitive and <code>ILIKE</code> ignores case. SQLite's <code>GLOB</code> is a case-sensitive alternative using <code>*</code> and <code>?</code>.</p>",
"ex": "SELECT name, price FROM products WHERE price BETWEEN 5 AND 20;\n\nSELECT name, city FROM customers WHERE city IN ('London', 'Boston');\n\nSELECT name FROM products WHERE name LIKE '%e%a%';\n\nSELECT name, email FROM customers WHERE email LIKE '_____@example.com';",
"task": "<p>Find products in the <code>Gear</code> or <code>Home</code> categories whose names contain the letter <code>a</code> (any case). Show <code>name</code> and <code>category</code>.</p>",
"st": "SELECT name, category\nFROM products;",
"h": "WHERE category IN ('Gear', 'Home') AND name LIKE '%a%'",
"s": "SELECT name, category\nFROM products\nWHERE category IN ('Gear', 'Home') AND name LIKE '%a%';",
"deeper": "<p>A pattern starting with <code>%</code> (like <code>'%tea'</code>) can't use an index, so on big tables it scans every row. For serious text search, databases offer full-text search (SQLite's FTS5, PostgreSQL's <code>tsvector</code>), which understands words, stemming and ranking.</p>\n<p>To match a literal <code>%</code> or <code>_</code>, use an escape character: <code>WHERE note LIKE '%50\\%%' ESCAPE '\\'</code>.</p>\n<p><code>NOT IN</code> has a famous trap: if the list contains NULL, <code>x NOT IN (1, NULL)</code> is never true, because \"x is not equal to NULL\" is unknown. You'll meet this again with subqueries in Level 3.</p>",
"terms": [
[
"BETWEEN",
"An inclusive range test."
],
[
"IN",
"Tests membership in a list of values."
],
[
"LIKE",
"Pattern matching for text."
],
[
"% wildcard",
"Matches any number of characters."
],
[
"_ wildcard",
"Matches exactly one character."
]
],
"mistakes": [
"Forgetting BETWEEN includes both ends.",
"Writing LIKE 'tea' and expecting \"contains\" (you need '%tea%').",
"Using * instead of % in LIKE patterns."
],
"recap": [
"BETWEEN a AND b is inclusive.",
"IN (...) replaces chains of OR.",
"LIKE: % any run, _ one character.",
"SQLite's LIKE ignores case; PostgreSQL uses ILIKE for that."
],
"qs": [
{
"q": "How many products cost between 5 and 20 (inclusive)?",
"w": "5, 6, 7.25, 12, 14 and 18: both ends count.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE price BETWEEN 5 AND 20;",
"a": "6"
},
{
"q": "What does this return?",
"w": "Starts with D.",
"c": "SELECT name FROM products WHERE name LIKE 'D%';",
"o": [
"Dark chocolate and Desk lamp (two rows)",
"Dark chocolate only",
"Nothing"
],
"a": 0
},
{
"q": "What does this return?",
"w": "SQLite's LIKE ignores case, so it matches \"Green tea\".",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE name LIKE '%TEA%';",
"a": "1"
},
{
"q": "Which wildcard matches exactly one character?",
"w": "% matches any number.",
"a": [
"_",
"underscore"
]
},
{
"q": "Which PostgreSQL operator is a case-insensitive LIKE?",
"w": "SQLite's LIKE already ignores case for A–Z.",
"o": [
"ILIKE",
"LIKEI",
"NOCASE"
],
"a": 0
},
{
"q": "How many customers are in London, Boston or Paris?",
"w": "Two in London, two in Boston, none in Paris.",
"p": 1,
"c": "SELECT COUNT(*) FROM customers WHERE city IN ('London', 'Boston', 'Paris');",
"a": "4"
}
]
},
{
"t": "NULL: missing values",
"m": 16,
"db": "shop",
"b": "<p><code>NULL</code> means \"no value\": unknown, missing or not applicable. Radia Perlman's city is NULL; Dennis Ritchie has no email. NULL is not zero and not an empty string: it's the absence of a value.</p>\n<p>NULL behaves differently from every other value:</p>\n<ul><li>Any comparison with NULL is <strong>unknown</strong>, not true or false. <code>city = NULL</code> is never true, even when city is NULL!</li><li>Test for it with <code>IS NULL</code> and <code>IS NOT NULL</code>.</li><li>Arithmetic and concatenation with NULL give NULL: <code>5 + NULL</code> is NULL, <code>'a' || NULL</code> is NULL.</li><li><code>COALESCE(a, b, ...)</code> returns the first non-NULL argument, perfect for defaults: <code>COALESCE(city, 'Unknown')</code>.</li></ul>\n<pre><code>SELECT name FROM customers WHERE city IS NULL;\nSELECT name, COALESCE(email, 'no email') AS contact FROM customers;</code></pre>\n<p>A condition like <code>city &lt;&gt; 'London'</code> also skips NULL cities, because \"NULL is not London\" is unknown. If you want them, say so: <code>city &lt;&gt; 'London' OR city IS NULL</code>.</p>",
"ex": "SELECT name, city FROM customers WHERE city = NULL;\n\nSELECT name, city FROM customers WHERE city IS NULL;\n\nSELECT name, COALESCE(city, 'Unknown') AS city, COALESCE(email, 'no email') AS email\nFROM customers;\n\nSELECT 5 + NULL AS sum, 'a' || NULL AS text, NULL = NULL AS equal, NULL IS NULL AS is_null;",
"task": "<p>List every customer who is <em>not</em> in London, including customers whose city is unknown. Show <code>name</code> and a column <code>city</code> that shows <code>Unknown</code> instead of NULL.</p>",
"st": "SELECT name, city\nFROM customers\nWHERE city <> 'London';",
"h": "WHERE city <> 'London' OR city IS NULL, and COALESCE(city, 'Unknown') AS city",
"s": "SELECT name, COALESCE(city, 'Unknown') AS city\nFROM customers\nWHERE city <> 'London' OR city IS NULL;",
"deeper": "<p>Codd introduced NULL in the relational model; Tony Hoare, who invented null references in programming languages, later called his version a \"billion-dollar mistake\". In SQL, NULL is useful but subtle: aggregates skip it, <code>NOT IN</code> breaks with it, and unique constraints usually allow many NULLs.</p>\n<p>The standard's <code>IS DISTINCT FROM</code> (SQLite: <code>IS NOT</code>) compares two values treating NULLs as equal to each other: <code>a IS NOT DISTINCT FROM b</code> is true when both are NULL. SQLite also lets you write <code>a IS b</code>.</p>\n<p>Design tip: use NOT NULL constraints wherever a value must exist. Fewer NULLs means fewer surprises. Allow NULL only when \"unknown\" is a real state.</p>",
"terms": [
[
"NULL",
"A marker for a missing or unknown value."
],
[
"IS NULL",
"The correct test for NULL."
],
[
"COALESCE",
"Returns the first non-NULL argument."
],
[
"unknown",
"The result of comparing with NULL."
],
[
"NOT NULL constraint",
"A rule that a column must always have a value."
]
],
"mistakes": [
"Writing = NULL instead of IS NULL.",
"Forgetting that <> also excludes NULL rows.",
"Treating NULL as 0 or '' (use COALESCE if you want that)."
],
"recap": [
"NULL means no value; comparisons with it are unknown.",
"Use IS NULL / IS NOT NULL.",
"NULL spreads through arithmetic and ||.",
"COALESCE supplies defaults."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "= NULL is never true. Use IS NULL.",
"p": 1,
"c": "SELECT * FROM customers WHERE email = NULL;",
"a": "0"
},
{
"q": "What does this return?",
"w": "IS NULL finds missing values.",
"p": 1,
"c": "SELECT name FROM customers WHERE email IS NULL;",
"a": "Dennis Ritchie"
},
{
"q": "What does this return?",
"w": "The first non-NULL argument.",
"p": 1,
"c": "SELECT COALESCE(NULL, NULL, 'third', 'fourth');",
"a": "third"
},
{
"q": "What does this return?",
"w": "NULL spreads through arithmetic.",
"p": 1,
"c": "SELECT 10 + NULL;",
"a": "NULL"
},
{
"q": "How many customers does WHERE city <> 'London' return?",
"w": "10 customers, 2 in London, and Radia's NULL city is excluded too.",
"c": "SELECT COUNT(*) FROM customers WHERE city <> 'London';",
"o": [
"7",
"8",
"10"
],
"a": 0
},
{
"q": "Is NULL the same as an empty string?",
"w": "'' is a value: text with zero characters.",
"o": [
"Yes",
"No, NULL means no value at all"
],
"a": 1
}
]
},
{
"t": "Sorting with ORDER BY",
"m": 12,
"db": "shop",
"b": "<p>Without <code>ORDER BY</code>, rows come back in no guaranteed order. (They often look sorted by id, but that's an accident of storage you must never rely on.) Sort explicitly:</p>\n<pre><code>SELECT name, price FROM products ORDER BY price;        -- cheapest first (ASC is the default)\nSELECT name, price FROM products ORDER BY price DESC;   -- most expensive first</code></pre>\n<ul><li>Sort by several columns: <code>ORDER BY category, price DESC</code> sorts by category, then by price (highest first) within each category.</li><li>You can sort by an alias or expression: <code>ORDER BY stock_value DESC</code>, or by a column you don't select.</li><li>Text sorts alphabetically (uppercase before lowercase in SQLite's default \"binary\" ordering); dates in ISO format sort chronologically.</li><li>NULLs: SQLite and MySQL put them first in ascending order; PostgreSQL puts them last. Say <code>NULLS FIRST</code> or <code>NULLS LAST</code> to be explicit.</li></ul>\n<p><code>ORDER BY</code> comes after <code>WHERE</code>.</p>",
"ex": "SELECT name, category, price\nFROM products\nORDER BY category, price DESC;\n\nSELECT name, city\nFROM customers\nORDER BY city NULLS LAST, name;",
"task": "<p>Show products' <code>name</code>, <code>category</code> and <code>stock</code>, sorted by category alphabetically, and within each category by stock from highest to lowest.</p>",
"st": "SELECT name, category, stock\nFROM products;",
"h": "ORDER BY category, stock DESC",
"s": "SELECT name, category, stock\nFROM products\nORDER BY category, stock DESC;",
"deeper": "<p>Sorting large results is expensive (it's O(n log n) and may spill to disk). Databases avoid it when an index already stores rows in the needed order, which you'll explore in Level 6.</p>\n<p>A sort is only <strong>deterministic</strong> if the sort keys are unique. Sorting customers by city alone leaves ties (two in London) in arbitrary order, which can change between runs and break pagination. Add a tiebreaker such as the primary key: <code>ORDER BY city, id</code>.</p>\n<p>How text sorts depends on the <strong>collation</strong>. Real-world names need locale-aware collation (é next to e, case-insensitive); SQLite offers <code>COLLATE NOCASE</code>, and PostgreSQL supports ICU collations for many languages.</p>",
"terms": [
[
"ORDER BY",
"Sorts the result rows."
],
[
"ASC / DESC",
"Ascending (default) or descending order."
],
[
"tiebreaker",
"An extra sort key that makes order deterministic."
],
[
"NULLS FIRST / LAST",
"Where NULLs appear in the sort."
],
[
"collation",
"The rules for comparing and sorting text."
]
],
"mistakes": [
"Relying on the order rows happen to come back without ORDER BY.",
"Writing DESC once and expecting it to apply to every column.",
"Sorting by a non-unique column and expecting stable results."
],
"recap": [
"ORDER BY sorts; ASC is default, DESC reverses.",
"Several keys sort in priority order.",
"Add a unique tiebreaker for deterministic results.",
"Control NULL placement with NULLS FIRST/LAST."
],
"qs": [
{
"q": "What does this return?",
"w": "The most expensive product.",
"p": 1,
"c": "SELECT name FROM products ORDER BY price DESC LIMIT 1;",
"a": "Desk lamp"
},
{
"q": "What does this return?",
"w": "The cheapest, at 2.75.",
"p": 1,
"c": "SELECT name FROM products ORDER BY price LIMIT 1;",
"a": "Protein bar"
},
{
"q": "In ORDER BY category, price DESC, what does DESC apply to?",
"w": "Each key has its own direction.",
"o": [
"Only price",
"Both columns",
"Only category"
],
"a": 0
},
{
"q": "What does this return?",
"w": "SQLite sorts NULLs first in ascending order.",
"p": 1,
"c": "SELECT name FROM customers ORDER BY city LIMIT 1;",
"a": "Radia Perlman"
},
{
"q": "Without ORDER BY, what order do rows come back in?",
"w": "It may look sorted, but it isn't promised.",
"o": [
"No guaranteed order",
"Primary key order",
"Insertion order"
],
"a": 0
},
{
"q": "What's an extra sort key that makes ordering deterministic called?",
"w": "Usually the primary key.",
"a": [
"tiebreaker",
"a tiebreaker",
"tie-breaker"
]
}
]
},
{
"t": "LIMIT, OFFSET and top-N queries",
"m": 12,
"db": "shop",
"b": "<p><code>LIMIT n</code> returns at most n rows. With <code>ORDER BY</code>, that answers \"top N\" questions:</p>\n<pre><code>SELECT name, price FROM products ORDER BY price DESC LIMIT 3;   -- 3 most expensive</code></pre>\n<p><code>OFFSET m</code> skips the first m rows, which gives you <strong>pagination</strong>: page 2 of 5-per-page is <code>LIMIT 5 OFFSET 5</code>; in general, <code>OFFSET (page - 1) * size</code>.</p>\n<ul><li>Always pair LIMIT with ORDER BY. Without it, \"the first 3 rows\" is meaningless.</li><li>The order is <code>... ORDER BY ... LIMIT ... OFFSET ...</code>.</li><li>Other databases spell it differently: SQL Server uses <code>TOP 3</code> or <code>OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY</code> (the SQL standard's form, also accepted by PostgreSQL).</li></ul>",
"ex": "SELECT name, price FROM products ORDER BY price DESC LIMIT 3;\n\nSELECT id, name FROM products ORDER BY id LIMIT 5 OFFSET 5;\n\nSELECT id, ordered_at FROM orders ORDER BY ordered_at DESC LIMIT 1;",
"task": "<p>An online store shows products alphabetically, 4 per page. Show page 3: <code>name</code> and <code>price</code>.</p>",
"st": "SELECT name, price\nFROM products\nORDER BY name;",
"h": "Page 3 skips the first 2 pages: LIMIT 4 OFFSET 8.",
"s": "SELECT name, price\nFROM products\nORDER BY name\nLIMIT 4 OFFSET 8;",
"deeper": "<p>OFFSET pagination gets slow on deep pages, because the database still reads and throws away every skipped row (page 10,000 reads 50,000 rows). It also shifts if rows are inserted while someone is paging. <strong>Keyset pagination</strong> (\"seek method\") fixes both: remember the last row seen and ask for rows after it: <code>WHERE (name, id) &gt; ('Notebook', 10) ORDER BY name, id LIMIT 4</code>. That's how APIs hand out \"cursors\".</p>\n<p>Top-N with ties: if two products tie for third place, <code>LIMIT 3</code> drops one arbitrarily. Window functions (Level 5) let you choose how ties behave. PostgreSQL's <code>FETCH FIRST 3 ROWS WITH TIES</code> includes them.</p>\n<p>LIMIT is applied last, after filtering and sorting, so it doesn't make a query faster unless the database can stop early (for example, using an index in the right order).</p>",
"terms": [
[
"LIMIT",
"The maximum number of rows to return."
],
[
"OFFSET",
"How many rows to skip first."
],
[
"pagination",
"Splitting results into pages."
],
[
"top-N query",
"ORDER BY plus LIMIT to find the highest or lowest N."
],
[
"keyset pagination",
"Paging by remembering the last row instead of counting rows."
]
],
"mistakes": [
"LIMIT without ORDER BY.",
"Off-by-one page math (page 1 is OFFSET 0).",
"Using huge OFFSETs on big tables."
],
"recap": [
"LIMIT n caps the rows; OFFSET m skips rows.",
"ORDER BY + LIMIT answers top-N questions.",
"Page p of size s: LIMIT s OFFSET (p − 1) × s.",
"Keyset pagination scales better."
],
"qs": [
{
"q": "What does this return?",
"w": "The second most expensive.",
"p": 1,
"c": "SELECT name FROM products ORDER BY price DESC LIMIT 1 OFFSET 1;",
"a": "Yoga mat"
},
{
"q": "For page 4 with 10 rows per page, what's the OFFSET?",
"w": "(4 − 1) × 10.",
"a": "30"
},
{
"q": "How many rows does this return?",
"w": "Only 13 products: rows 11, 12 and 13.",
"p": 1,
"c": "SELECT * FROM products ORDER BY id LIMIT 5 OFFSET 10;",
"a": "3"
},
{
"q": "Why pair LIMIT with ORDER BY?",
"w": "\"First\" needs an order.",
"o": [
"Otherwise which rows you get isn't defined",
"LIMIT requires it syntactically",
"It makes queries faster"
],
"a": 0
},
{
"q": "Which SQL Server keyword limits rows?",
"w": "SELECT TOP 3 ...",
"o": [
"TOP",
"FIRST",
"MAX"
],
"a": 0
},
{
"q": "What does this return?",
"w": "The earliest order.",
"p": 1,
"c": "SELECT ordered_at FROM orders ORDER BY ordered_at LIMIT 1;",
"a": "2025-03-02"
}
]
},
{
"t": "Removing duplicates with DISTINCT",
"m": 10,
"db": "shop",
"b": "<p><code>SELECT DISTINCT</code> removes duplicate rows from the result:</p>\n<pre><code>SELECT DISTINCT category FROM products;</code></pre>\n<p>With several columns, DISTINCT applies to the <em>combination</em>: <code>SELECT DISTINCT customer_id, status FROM orders</code> returns each customer/status pair once.</p>\n<ul><li>DISTINCT treats NULLs as equal to each other, so you get at most one NULL row.</li><li><code>COUNT(DISTINCT column)</code> counts unique values (Level 1).</li><li>DISTINCT has a cost (the database has to sort or hash the rows), and needing it can be a hint that a query is producing duplicates it shouldn't, especially after joins.</li></ul>",
"ex": "SELECT DISTINCT category FROM products ORDER BY category;\n\nSELECT DISTINCT city FROM customers;\n\nSELECT DISTINCT customer_id, status FROM orders ORDER BY customer_id;",
"task": "<p>Which customers have placed orders? Show each <code>customer_id</code> that appears in <code>orders</code> once, sorted ascending.</p>",
"st": "SELECT customer_id\nFROM orders;",
"h": "SELECT DISTINCT customer_id ... ORDER BY customer_id",
"s": "SELECT DISTINCT customer_id\nFROM orders\nORDER BY customer_id;",
"deeper": "<p>In relational theory, tables are <em>sets</em>, which by definition contain no duplicates. SQL instead uses <em>bags</em> (multisets), allowing duplicate rows unless you ask for DISTINCT, because removing duplicates costs time and duplicates are often meaningful (two identical purchases).</p>\n<p>PostgreSQL has <code>DISTINCT ON (columns)</code>, which keeps the first row for each distinct value according to ORDER BY: a compact way to get \"the latest order per customer\". Elsewhere you use window functions for that (Level 5).</p>\n<p>If you find yourself adding DISTINCT to \"fix\" a query that returns repeats, stop and work out <em>why</em> it repeats. It's usually a join multiplying rows, and DISTINCT may hide a real bug in your totals.</p>",
"terms": [
[
"DISTINCT",
"Removes duplicate rows from a result."
],
[
"duplicate",
"Rows with the same values in every selected column."
],
[
"multiset (bag)",
"A collection that allows duplicates, like SQL results."
],
[
"COUNT(DISTINCT)",
"Counts unique non-NULL values."
]
],
"mistakes": [
"Using DISTINCT to hide duplicates caused by a wrong join.",
"Thinking DISTINCT applies only to the first column.",
"Writing DISTINCT in front of the second column (it must come right after SELECT)."
],
"recap": [
"SELECT DISTINCT removes duplicate rows.",
"It applies to the whole combination of columns.",
"NULLs count as one value for DISTINCT.",
"Needing DISTINCT can signal a logic bug."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "Drinks, Snacks, Gear, Stationery, Home.",
"p": 1,
"c": "SELECT DISTINCT category FROM products;",
"a": "5"
},
{
"q": "How many rows does this return?",
"w": "6 real cities plus one NULL.",
"p": 1,
"c": "SELECT DISTINCT city FROM customers;",
"a": "7"
},
{
"q": "In SELECT DISTINCT a, b, what must be unique?",
"w": "DISTINCT applies to whole rows.",
"o": [
"The combination of a and b",
"a only",
"a and b separately"
],
"a": 0
},
{
"q": "How many different customers have ordered?",
"w": "Barbara (id 10) hasn't ordered.",
"p": 1,
"c": "SELECT COUNT(DISTINCT customer_id) FROM orders;",
"a": "9"
},
{
"q": "Where does DISTINCT go?",
"w": "SELECT DISTINCT col1, col2.",
"o": [
"Right after SELECT",
"At the end of the query",
"Before each column"
],
"a": 0
},
{
"q": "Which PostgreSQL feature keeps one row per value of chosen columns?",
"w": "Combined with ORDER BY to choose which row.",
"a": "DISTINCT ON"
}
]
},
{
"t": "Text functions",
"m": 14,
"db": "shop",
"b": "<p>SQL has functions for cleaning and reshaping text. The most useful (SQLite names; most databases have the same or similar):</p>\n<table><tr><th>Function</th><th>Example</th><th>Result</th></tr>\n<tr><td><code>UPPER</code>, <code>LOWER</code></td><td><code>UPPER('tea')</code></td><td>TEA</td></tr>\n<tr><td><code>LENGTH</code></td><td><code>LENGTH('Oat milk')</code></td><td>8</td></tr>\n<tr><td><code>TRIM</code>, <code>LTRIM</code>, <code>RTRIM</code></td><td><code>TRIM('  hi  ')</code></td><td>hi</td></tr>\n<tr><td><code>SUBSTR(text, start, length)</code></td><td><code>SUBSTR('2025-07-19', 1, 4)</code></td><td>2025</td></tr>\n<tr><td><code>REPLACE(text, find, with)</code></td><td><code>REPLACE('a-b-c', '-', '/')</code></td><td>a/b/c</td></tr>\n<tr><td><code>INSTR(text, find)</code></td><td><code>INSTR('ada@example.com', '@')</code></td><td>4</td></tr></table>\n<p>Positions start at <strong>1</strong> in SQL, not 0. Functions nest: <code>SUBSTR(email, INSTR(email, '@') + 1)</code> extracts the domain (with no length, SUBSTR goes to the end).</p>\n<p>PostgreSQL uses <code>POSITION('@' IN email)</code> or <code>STRPOS</code> instead of INSTR, and <code>SUBSTRING</code>; MySQL uses <code>LOCATE</code>. The ideas are identical.</p>",
"ex": "SELECT name,\n       UPPER(name) AS loud,\n       LENGTH(name) AS letters,\n       SUBSTR(name, 1, INSTR(name, ' ') - 1) AS first_name\nFROM customers;\n\nSELECT email, SUBSTR(email, INSTR(email, '@') + 1) AS domain\nFROM customers\nWHERE email IS NOT NULL;",
"task": "<p>Make short product codes: show each product's <code>name</code> and a column <code>code</code> made of the first 3 letters of its category in uppercase, a dash, and its id. For example, Green tea (id 1, Drinks) gets <code>DRI-1</code>. Sort by id.</p>",
"st": "SELECT name\nFROM products\nORDER BY id;",
"h": "UPPER(SUBSTR(category, 1, 3)) || '-' || id AS code",
"s": "SELECT name, UPPER(SUBSTR(category, 1, 3)) || '-' || id AS code\nFROM products\nORDER BY id;",
"deeper": "<p><code>LENGTH</code> counts characters in SQLite and PostgreSQL, but MySQL's <code>LENGTH</code> counts <em>bytes</em> (use <code>CHAR_LENGTH</code>). With accented letters and emoji, those differ: \"é\" is one character but two bytes in UTF-8.</p>\n<p>Regular expressions: PostgreSQL has <code>~</code>, <code>regexp_replace</code> and <code>regexp_matches</code>; MySQL 8 has <code>REGEXP_LIKE</code>; SQLite supports <code>REGEXP</code> only if the host app provides the function. For cleaning messy data at scale, regex in SQL is extremely handy.</p>\n<p>Cleaning on the way <em>in</em> (trimming and normalising case when data is inserted) is better than cleaning on every query. Store emails lowercased and trimmed, and searches become simple.</p>",
"terms": [
[
"UPPER / LOWER",
"Change text to uppercase or lowercase."
],
[
"LENGTH",
"The number of characters in text."
],
[
"SUBSTR",
"Extracts part of a text value."
],
[
"INSTR",
"The position of one text inside another (0 if absent)."
],
[
"TRIM",
"Removes leading and trailing spaces."
],
[
"REPLACE",
"Replaces every occurrence of a substring."
]
],
"mistakes": [
"Counting positions from 0 (SQL starts at 1).",
"Forgetting INSTR returns 0 when the text isn't found.",
"Assuming LENGTH counts characters in every database."
],
"recap": [
"UPPER, LOWER, TRIM, LENGTH, SUBSTR, REPLACE, INSTR.",
"Positions start at 1.",
"Functions nest for complex transformations.",
"Names differ slightly between databases."
],
"qs": [
{
"q": "What does this return?",
"w": "Starting at position 6, two characters.",
"p": 1,
"c": "SELECT SUBSTR('2025-07-19', 6, 2);",
"a": "07"
},
{
"q": "What does this return?",
"w": "Positions start at 1.",
"p": 1,
"c": "SELECT INSTR('Green tea', ' ');",
"a": "6"
},
{
"q": "What does this return?",
"w": "Replace, then uppercase.",
"p": 1,
"c": "SELECT UPPER(REPLACE('oat milk', ' ', '_'));",
"a": "OAT_MILK"
},
{
"q": "What does this return?",
"w": "TRIM removes the outer spaces.",
"p": 1,
"c": "SELECT LENGTH(TRIM('   Yoga mat  '));",
"a": "8"
},
{
"q": "What does INSTR return when the text isn't found?",
"w": "Because positions start at 1, 0 means \"absent\".",
"o": [
"0",
"-1",
"NULL"
],
"a": 0
},
{
"q": "In MySQL, which function counts characters rather than bytes?",
"w": "LENGTH counts bytes there.",
"o": [
"CHAR_LENGTH",
"LEN",
"SIZE"
],
"a": 0
}
]
},
{
"t": "Numbers and dates",
"m": 16,
"db": "shop",
"b": "<p>Useful number functions: <code>ROUND(x, n)</code>, <code>ABS(x)</code>, <code>MAX(a, b)</code> and <code>MIN(a, b)</code> with two or more arguments (in SQLite), and <code>CAST(x AS INTEGER)</code> to drop decimals.</p>\n<p>SQLite has no special date type; dates are ISO text (<code>'2025-07-19'</code>) and these functions understand them:</p>\n<ul><li><code>DATE('now')</code>: today; <code>DATE('2025-07-19', '+30 days')</code>, <code>'-1 month'</code>, <code>'start of month'</code>: date arithmetic with modifiers.</li><li><code>STRFTIME(format, date)</code>: extracts or formats parts. <code>'%Y'</code> year, <code>'%m'</code> month, <code>'%d'</code> day, <code>'%w'</code> weekday (0 = Sunday), <code>'%Y-%m'</code> year and month.</li><li><code>JULIANDAY(date)</code>: a day number, so <code>JULIANDAY(b) - JULIANDAY(a)</code> is the number of days between two dates.</li></ul>\n<pre><code>SELECT id, ordered_at, STRFTIME('%Y-%m', ordered_at) AS month FROM orders;</code></pre>\n<p>PostgreSQL has real <code>DATE</code> and <code>TIMESTAMP</code> types: <code>ordered_at + INTERVAL '30 days'</code>, <code>EXTRACT(MONTH FROM ordered_at)</code>, <code>date_trunc('month', ts)</code>, and subtracting two dates gives days. The ideas map one to one.</p>",
"ex": "SELECT id,\n       ordered_at,\n       STRFTIME('%Y-%m', ordered_at) AS month,\n       DATE(ordered_at, '+14 days') AS return_by,\n       CAST(JULIANDAY('2025-12-31') - JULIANDAY(ordered_at) AS INTEGER) AS days_before_year_end\nFROM orders\nORDER BY ordered_at\nLIMIT 5;\n\nSELECT ROUND(39.99 * 0.85, 2) AS discounted, ABS(-7) AS absolute, MAX(3, 9, 4) AS biggest;",
"task": "<p>For each customer, show <code>name</code>, <code>joined</code>, and <code>days_to_2026</code>: the whole number of days from their join date to <code>2026-01-01</code>. Sort so the longest-standing customer comes first.</p>",
"st": "SELECT name, joined\nFROM customers;",
"h": "CAST(JULIANDAY('2026-01-01') - JULIANDAY(joined) AS INTEGER) AS days_to_2026 ... ORDER BY joined",
"s": "SELECT name, joined, CAST(JULIANDAY('2026-01-01') - JULIANDAY(joined) AS INTEGER) AS days_to_2026\nFROM customers\nORDER BY joined;",
"deeper": "<p>Time zones are the hardest part of dates. Store timestamps in UTC (<code>'2025-07-19T14:30:00Z'</code>) and convert to local time only for display. PostgreSQL's <code>TIMESTAMPTZ</code> does this automatically; SQLite's <code>'localtime'</code> modifier converts using the machine's zone.</p>\n<p>Month arithmetic is ambiguous: what is January 31 plus one month? SQLite normalises to March 3 (or 2 in leap years); PostgreSQL clamps to February 28. Be explicit when it matters, for example billing on \"the last day of the month\".</p>\n<p><code>DATE('now')</code> changes every day, so queries using it aren't repeatable. In reports and tests, pass the reference date in as a value instead. That's why this course's tasks use fixed dates.</p>",
"terms": [
[
"STRFTIME",
"Formats or extracts parts of a date in SQLite."
],
[
"JULIANDAY",
"A continuous day number, for date differences."
],
[
"date modifier",
"SQLite text like '+7 days' or 'start of month'."
],
[
"CAST",
"Converts a value to another type."
],
[
"UTC",
"Coordinated Universal Time, the standard for storing timestamps."
]
],
"mistakes": [
"Storing dates as '7/19/2025' text, which sorts wrongly.",
"Using DATE('now') in reports that should be repeatable.",
"Ignoring time zones when storing timestamps."
],
"recap": [
"ISO dates + SQLite's date functions cover most needs.",
"STRFTIME extracts parts; modifiers do arithmetic.",
"JULIANDAY differences give days between dates.",
"Store timestamps in UTC."
],
"qs": [
{
"q": "What does this return?",
"w": "Date arithmetic handles month ends.",
"p": 1,
"c": "SELECT DATE('2025-01-31', '+1 day');",
"a": "2025-02-01"
},
{
"q": "What does this return?",
"w": "%m is the two-digit month.",
"p": 1,
"c": "SELECT STRFTIME('%m', '2025-07-19');",
"a": "07"
},
{
"q": "What does this return?",
"w": "Days between the two dates.",
"p": 1,
"c": "SELECT JULIANDAY('2025-03-15') - JULIANDAY('2025-03-02');",
"a": "13"
},
{
"q": "What does this return?",
"w": "CAST to INTEGER truncates.",
"p": 1,
"c": "SELECT CAST(9.99 AS INTEGER);",
"o": [
"9",
"10",
"9.99"
],
"a": 0
},
{
"q": "How should timestamps be stored?",
"w": "Avoids daylight-saving and travel bugs.",
"o": [
"In UTC, converted for display",
"In the user's local time",
"As text like \"3pm Tuesday\""
],
"a": 0
},
{
"q": "What does this return?",
"w": "The start of month modifier.",
"p": 1,
"c": "SELECT DATE('2025-12-20', 'start of month');",
"a": "2025-12-01"
}
]
},
{
"t": "Choosing values with CASE",
"m": 14,
"db": "shop",
"b": "<p><code>CASE</code> is SQL's if/else. It produces a value from conditions, checked in order:</p>\n<pre><code>SELECT name, price,\n       CASE\n         WHEN price &lt; 5 THEN 'budget'\n         WHEN price &lt; 20 THEN 'mid'\n         ELSE 'premium'\n       END AS tier\nFROM products;</code></pre>\n<ul><li>The first true <code>WHEN</code> wins; later ones aren't checked.</li><li>Without <code>ELSE</code>, unmatched rows get NULL.</li><li>The \"simple\" form compares one value: <code>CASE status WHEN 'delivered' THEN 'done' WHEN 'cancelled' THEN 'done' ELSE 'open' END</code>.</li><li>CASE works anywhere a value can go: in SELECT, WHERE, ORDER BY, and (very powerfully) inside aggregates in Level 1.</li></ul>\n<p>A neat trick is custom sort orders: <code>ORDER BY CASE status WHEN 'pending' THEN 1 WHEN 'shipped' THEN 2 ELSE 3 END</code>.</p>",
"ex": "SELECT name, price,\n       CASE\n         WHEN price < 5 THEN 'budget'\n         WHEN price < 20 THEN 'mid'\n         ELSE 'premium'\n       END AS tier\nFROM products\nORDER BY price;\n\nSELECT id, status\nFROM orders\nORDER BY CASE status WHEN 'pending' THEN 1 WHEN 'shipped' THEN 2 ELSE 3 END, id;",
"task": "<p>Label stock levels: show each product's <code>name</code>, <code>stock</code> and a column <code>stock_level</code>: <code>out</code> when stock is 0, <code>low</code> when under 30, <code>ok</code> when under 100, otherwise <code>plenty</code>. Sort by stock ascending.</p>",
"st": "SELECT name, stock\nFROM products\nORDER BY stock;",
"h": "CASE WHEN stock = 0 THEN 'out' WHEN stock < 30 THEN 'low' WHEN stock < 100 THEN 'ok' ELSE 'plenty' END AS stock_level",
"s": "SELECT name, stock,\n       CASE\n         WHEN stock = 0 THEN 'out'\n         WHEN stock < 30 THEN 'low'\n         WHEN stock < 100 THEN 'ok'\n         ELSE 'plenty'\n       END AS stock_level\nFROM products\nORDER BY stock;",
"deeper": "<p>Order the WHEN branches from most specific to least specific. If <code>WHEN stock &lt; 100</code> came first, out-of-stock items would be labelled \"ok\", because CASE stops at the first match.</p>\n<p>Many databases have shorthand functions built on CASE: <code>COALESCE</code> (first non-NULL), <code>NULLIF(a, b)</code> (NULL if a equals b, handy to avoid division by zero: <code>x / NULLIF(y, 0)</code>), and SQLite's and MySQL's <code>IIF(cond, a, b)</code> / <code>IF()</code>.</p>\n<p>If the same CASE logic appears in many queries (like price tiers), consider storing it: a lookup table or a generated column keeps business rules in one place instead of copied everywhere.</p>",
"terms": [
[
"CASE",
"An expression choosing a value by conditions."
],
[
"WHEN / THEN",
"A condition and the value to use when it's true."
],
[
"ELSE",
"The value when no WHEN matched."
],
[
"NULLIF",
"Returns NULL when two values are equal."
],
[
"searched CASE",
"The form with a full condition in each WHEN."
]
],
"mistakes": [
"Putting a broad condition before a narrow one.",
"Forgetting END.",
"Forgetting ELSE and getting unexpected NULLs."
],
"recap": [
"CASE WHEN ... THEN ... ELSE ... END is SQL's if/else.",
"First matching branch wins.",
"No ELSE means NULL for unmatched rows.",
"Use it in SELECT, WHERE, ORDER BY and aggregates."
],
"qs": [
{
"q": "What does this return?",
"w": "The first true WHEN wins.",
"p": 1,
"c": "SELECT CASE WHEN 15 < 10 THEN 'small' WHEN 15 < 20 THEN 'medium' ELSE 'large' END;",
"a": "medium"
},
{
"q": "What does this return?",
"w": "No match and no ELSE gives NULL.",
"p": 1,
"c": "SELECT CASE WHEN 1 = 2 THEN 'yes' END;",
"a": "NULL"
},
{
"q": "What does this return?",
"w": "NULLIF turns 0 into NULL, avoiding a division by zero.",
"p": 1,
"c": "SELECT 10 / NULLIF(0, 0);",
"a": "NULL"
},
{
"q": "How many products are labelled premium?",
"w": "Resistance bands, yoga mat and desk lamp cost 20 or more.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE CASE WHEN price < 5 THEN 'budget' WHEN price < 20 THEN 'mid' ELSE 'premium' END = 'premium';",
"a": "3"
},
{
"q": "Which keyword closes a CASE expression?",
"w": "CASE ... END.",
"o": [
"END",
"ENDCASE",
"DONE"
],
"a": 0
},
{
"q": "If two WHEN conditions are both true, which result is used?",
"w": "CASE stops at the first match.",
"o": [
"The first one",
"The last one",
"Both are combined"
],
"a": 0
}
]
},
{
"t": "Level project: exploring the shop",
"m": 30,
"project": true,
"db": "shop",
"b": "<p>Put Level 0 together. The shop's manager wants a \"restock and promote\" list. Write <strong>one query</strong> that shows products that are either low on stock (under 40) or expensive (price 20 or more), but <strong>not</strong> in the <code>Stationery</code> category. For each, show:</p>\n<ul><li><code>product</code>: the name in uppercase.</li><li><code>category</code>.</li><li><code>price</code>.</li><li><code>action</code>: <code>restock now</code> if stock is 0, <code>restock soon</code> if stock is under 40, otherwise <code>promote</code>.</li><li><code>stock_value</code>: price × stock, rounded to 2 decimals.</li></ul>\n<p>Sort by action alphabetically, then by stock value from highest to lowest.</p>",
"ex": "SELECT UPPER(name) AS product,\n       category,\n       price,\n       stock,\n       CASE WHEN stock = 0 THEN 'restock now' ELSE 'fine' END AS note\nFROM products\nWHERE category IN ('Drinks', 'Snacks')\nORDER BY note, price DESC;",
"task": "<p>Write the restock-and-promote query.</p>",
"st": "SELECT name, category, price, stock\nFROM products;",
"h": "WHERE (stock < 40 OR price >= 20) AND category <> 'Stationery' ... ORDER BY action, stock_value DESC",
"s": "SELECT UPPER(name) AS product,\n       category,\n       price,\n       CASE\n         WHEN stock = 0 THEN 'restock now'\n         WHEN stock < 40 THEN 'restock soon'\n         ELSE 'promote'\n       END AS action,\n       ROUND(price * stock, 2) AS stock_value\nFROM products\nWHERE (stock < 40 OR price >= 20) AND category <> 'Stationery'\nORDER BY action, stock_value DESC;",
"deeper": "<p>Professional SQL is formatted for reading: one clause per line, columns indented, keywords capitalised, aliases on everything calculated. Tools like sqlfluff (a SQL linter) and the formatter in most database IDEs enforce a style automatically.</p>\n<p>Notice the query's logic follows the order the database uses: first FROM (which table), then WHERE (which rows), then SELECT (which columns and calculations), then ORDER BY (which order). That's why ORDER BY can use the <code>action</code> alias but WHERE can't. You'll study this \"logical order of execution\" in Level 1.</p>\n<p>Questions like this one are what analysts and developers write every day. With only Level 0 you can already answer real business questions from any relational database.</p>",
"terms": [
[
"query",
"A request for data, written in SQL."
],
[
"business rule",
"A policy expressed in logic, like \"restock under 40\"."
],
[
"logical order",
"FROM, WHERE, SELECT, ORDER BY: how a query is evaluated."
],
[
"linter",
"A tool that checks code style and common mistakes."
]
],
"mistakes": [
"Missing parentheses around the OR inside the AND.",
"Using the action alias in WHERE (aliases aren't available there).",
"Sorting by stock_value ascending when the task asks for highest first."
],
"recap": [
"Filter with parenthesised AND/OR logic.",
"Label with CASE; calculate and alias.",
"Sort by several keys, including aliases.",
"Format queries one clause per line."
],
"qs": [
{
"q": "How many products does the project query list?",
"w": "Run the query to check your own result has the same count.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE (stock < 40 OR price >= 20) AND category <> 'Stationery';",
"a": "6"
},
{
"q": "Can WHERE use an alias defined in SELECT?",
"w": "ORDER BY can, because it runs after SELECT.",
"o": [
"Yes",
"No, WHERE is evaluated before SELECT"
],
"a": 1
},
{
"q": "What does this return?",
"w": "UPPER changes every letter.",
"p": 1,
"c": "SELECT UPPER('phone stand');",
"a": "PHONE STAND"
},
{
"q": "What does this return?",
"w": "360.0 is shown as 360.",
"p": 1,
"c": "SELECT ROUND(12.0 * 30, 2);",
"a": "360"
},
{
"q": "Which runs first in a query's logical order?",
"w": "FROM, WHERE, SELECT, ORDER BY.",
"o": [
"FROM",
"SELECT",
"ORDER BY"
],
"a": 0
},
{
"q": "Which tool checks SQL for style and common mistakes?",
"w": "Like ESLint for SQL.",
"a": [
"linter",
"a linter",
"sqlfluff"
]
}
]
}
],
"predict": [
{
"c": "-- db: shop\nSELECT COUNT(*) FROM products WHERE price > 10;",
"o": [
"6",
"5",
"7"
],
"a": "6",
"why": "12, 14, 18, 22.5, 32 and 39.99."
},
{
"c": "SELECT 5 / 2 * 2;",
"o": [
"4",
"5",
"5.0"
],
"a": "4",
"why": "5 / 2 is 2 with integers, times 2 is 4."
},
{
"c": "SELECT NULL = NULL;",
"o": [
"NULL",
"1",
"0"
],
"a": "NULL",
"why": "Comparing with NULL is unknown."
},
{
"c": "SELECT 'ab' || NULL || 'cd';",
"o": [
"NULL",
"abcd",
"ab"
],
"a": "NULL",
"why": "NULL spreads through concatenation."
},
{
"c": "SELECT COALESCE(NULL, 0) + 5;",
"o": [
"5",
"NULL",
"0"
],
"a": "5",
"why": "COALESCE replaces NULL with 0."
},
{
"c": "SELECT SUBSTR('database', 5);",
"o": [
"base",
"data",
"abase"
],
"a": "base",
"why": "From position 5 to the end."
},
{
"c": "SELECT 3 BETWEEN 1 AND 3;",
"o": [
"1",
"0",
"NULL"
],
"a": "1",
"why": "BETWEEN is inclusive; SQLite shows true as 1."
},
{
"c": "SELECT 'Tea' LIKE 't%';",
"o": [
"1",
"0"
],
"a": "1",
"why": "SQLite's LIKE ignores case for ASCII letters."
},
{
"c": "SELECT CASE WHEN NULL THEN 'yes' ELSE 'no' END;",
"o": [
"no",
"yes",
"NULL"
],
"a": "no",
"why": "An unknown condition isn't true."
},
{
"c": "SELECT DATE('2025-02-28', '+1 day');",
"o": [
"2025-03-01",
"2025-02-29",
"2025-02-30"
],
"a": "2025-03-01",
"why": "2025 isn't a leap year."
}
],
"bugs": [
{
"c": "-- db: shop\nSELECT name FROM customers WHERE email = NULL;",
"o": "Dennis Ritchie",
"tip": "Nothing equals NULL, not even NULL.",
"fix": "-- db: shop\nSELECT name FROM customers WHERE email IS NULL;"
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM products WHERE category = 'Drinks' OR category = 'Snacks' AND price < 4;",
"o": "3",
"tip": "AND runs before OR. Group the OR.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM products WHERE (category = 'Drinks' OR category = 'Snacks') AND price < 4;"
},
{
"c": "SELECT 7 / 2;",
"o": "3.5",
"tip": "Both numbers are integers.",
"fix": "SELECT 7.0 / 2;"
},
{
"c": "-- db: shop\nSELECT name FROM products WHERE name LIKE 'tea';",
"o": "Green tea",
"tip": "LIKE without wildcards matches the whole text exactly.",
"fix": "-- db: shop\nSELECT name FROM products WHERE name LIKE '%tea%';"
},
{
"c": "-- db: shop\nSELECT name FROM products ORDER BY price LIMIT 1;",
"o": "Desk lamp",
"tip": "The task wanted the most expensive product.",
"fix": "-- db: shop\nSELECT name FROM products ORDER BY price DESC LIMIT 1;"
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers WHERE city <> 'London';",
"o": "8",
"tip": "The customer with an unknown city should be counted too.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM customers WHERE city <> 'London' OR city IS NULL;"
},
{
"c": "SELECT CASE WHEN 50 < 100 THEN 'ok' WHEN 50 < 60 THEN 'low' ELSE 'high' END;",
"o": "low",
"tip": "The broader condition is checked first.",
"fix": "SELECT CASE WHEN 50 < 60 THEN 'low' WHEN 50 < 100 THEN 'ok' ELSE 'high' END;"
},
{
"c": "-- db: shop\nSELECT name FROM products ORDER BY id LIMIT 4 OFFSET 4;",
"o": "Dark chocolate\nWater bottle\nYoga mat\nResistance bands\nNotebook",
"tip": "Page 2 of 5-per-page.",
"fix": "-- db: shop\nSELECT name FROM products ORDER BY id LIMIT 5 OFFSET 5;"
}
]
});
