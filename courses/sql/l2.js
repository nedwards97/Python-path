/* generated from course-src/sql/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Combining tables: joins",
"blurb": "Why data is split across tables, and how to put it back together: keys, inner and outer joins, finding what's missing, self joins, many-to-many relationships, and the classic join bugs.",
"lessons": [
{
"t": "Why data lives in several tables",
"m": 14,
"db": "shop",
"b": "<p>Why not keep everything in one giant table? Imagine storing each order with the customer's name, email and city copied onto every row. When Ada changes her email, you'd have to update every order she ever placed, and if you miss one, the data contradicts itself. Copies also waste space and invite typos (\"Ada Lovelace\" vs \"Ada Lovelase\").</p>\n<p>Relational design stores each fact <strong>once</strong> and links tables with keys:</p>\n<ul><li>A <strong>primary key</strong> (PK) identifies each row: <code>customers.id</code>.</li><li>A <strong>foreign key</strong> (FK) is a column holding another table's primary key: <code>orders.customer_id</code> points to <code>customers.id</code>.</li></ul>\n<p>In the shop database: a customer has many orders (<strong>one-to-many</strong>); an order has many items, and a product appears in many orders (<strong>many-to-many</strong>, through <code>order_items</code>).</p>\n<p>A <strong>join</strong> follows those links to reassemble the information. Before joining, it helps to look at the keys yourself:</p>",
"ex": "SELECT id, customer_id, ordered_at FROM orders WHERE id <= 3;\n\nSELECT id, name FROM customers WHERE id IN (1, 2);",
"task": "<p>Without a join yet, find the name of the customer who placed order 13: write a query that selects <code>name</code> from <code>customers</code> where the id equals the <code>customer_id</code> of order 13, using a subquery: <code>WHERE id = (SELECT customer_id FROM orders WHERE id = 13)</code>.</p>",
"st": "SELECT name\nFROM customers;",
"h": "SELECT name FROM customers WHERE id = (SELECT customer_id FROM orders WHERE id = 13);",
"s": "SELECT name\nFROM customers\nWHERE id = (SELECT customer_id FROM orders WHERE id = 13);",
"deeper": "<p>Splitting data to avoid duplication is called <strong>normalisation</strong>; you'll design normalised schemas in Level 4. The anomalies it prevents have names: an <em>update anomaly</em> (changing one copy but not the others), an <em>insertion anomaly</em> (can't record a customer until they order) and a <em>deletion anomaly</em> (deleting their only order deletes the customer).</p>\n<p>Foreign keys can be enforced by the database: insert an order for customer 999 and it's rejected. SQLite enforces them only after <code>PRAGMA foreign_keys = ON</code>; PostgreSQL always does.</p>\n<p>Analytics databases sometimes deliberately <em>denormalise</em> (copy data into wide tables) because reads vastly outnumber writes and joins on billions of rows are expensive. It's a trade-off, not a rule.</p>",
"terms": [
[
"foreign key",
"A column that references another table's primary key."
],
[
"one-to-many",
"One row relates to many rows in another table."
],
[
"many-to-many",
"Rows on both sides relate to many on the other, via a linking table."
],
[
"join",
"Combining rows from tables using related columns."
],
[
"normalisation",
"Organising tables so each fact is stored once."
]
],
"mistakes": [
"Copying data into many tables instead of referencing it by key.",
"Assuming foreign keys are enforced in SQLite by default.",
"Treating ids as meaningful numbers (they're just labels)."
],
"recap": [
"Each fact lives in one place; keys link tables.",
"PKs identify rows; FKs point to PKs.",
"One-to-many and many-to-many relationships.",
"Joins reassemble related data."
],
"qs": [
{
"q": "In orders, what kind of key is customer_id?",
"w": "It references customers.id.",
"o": [
"A foreign key",
"A primary key",
"A composite key"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Order 17 belongs to customer 9.",
"p": 1,
"c": "SELECT customer_id FROM orders WHERE id = 17;",
"a": "9"
},
{
"q": "What does this return?",
"w": "Following the key by hand.",
"p": 1,
"c": "SELECT name FROM customers WHERE id = (SELECT customer_id FROM orders WHERE id = 17);",
"a": "Dennis Ritchie"
},
{
"q": "Customers and orders have which relationship?",
"w": "One customer, many orders.",
"o": [
"One-to-many",
"One-to-one",
"Many-to-many"
],
"a": 0
},
{
"q": "Which table links orders and products in a many-to-many relationship?",
"w": "Each row pairs one order with one product.",
"a": "order_items"
},
{
"q": "What's organising tables so each fact is stored once called?",
"w": "Level 4 covers it in depth.",
"a": [
"normalisation",
"normalization"
]
}
]
},
{
"t": "INNER JOIN",
"m": 16,
"db": "shop",
"b": "<p>A join combines rows from two tables where a condition matches:</p>\n<pre><code>SELECT orders.id, orders.ordered_at, customers.name\nFROM orders\nJOIN customers ON customers.id = orders.customer_id;</code></pre>\n<ul><li><code>JOIN</code> (short for <code>INNER JOIN</code>) pairs each order with the customer whose id matches.</li><li>The <code>ON</code> condition says how rows relate, almost always foreign key = primary key.</li><li>Rows with no match on the other side are <strong>left out</strong>: a customer with no orders doesn't appear.</li><li>When both tables have a column with the same name (<code>id</code>, <code>name</code>), you must say which: <code>orders.id</code>.</li></ul>\n<p>Mentally: for each order, find the matching customer row and glue the two side by side. All other clauses (WHERE, GROUP BY, ORDER BY) work on the joined rows.</p>",
"ex": "SELECT orders.id, orders.ordered_at, orders.status, customers.name, customers.city\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nORDER BY orders.id\nLIMIT 6;",
"task": "<p>List every order line with the product's name: show <code>order_id</code>, <code>name</code> (the product name), <code>qty</code> and <code>unit_price</code> for order 5 and order 8, sorted by order id then product name.</p>",
"st": "SELECT order_id, qty, unit_price\nFROM order_items\nWHERE order_id IN (5, 8);",
"h": "JOIN products ON products.id = order_items.product_id ... ORDER BY order_id, name",
"s": "SELECT order_items.order_id, products.name, order_items.qty, order_items.unit_price\nFROM order_items\nJOIN products ON products.id = order_items.product_id\nWHERE order_items.order_id IN (5, 8)\nORDER BY order_items.order_id, products.name;",
"deeper": "<p>Conceptually, a join is a filtered <strong>Cartesian product</strong>: every row of A paired with every row of B, keeping pairs that satisfy ON. Real databases never build that product; they use <strong>nested loops</strong> (with an index on the inner table), <strong>hash joins</strong> (build a hash table of one side) or <strong>merge joins</strong> (walk two sorted inputs), chosen by the optimizer.</p>\n<p>An older syntax lists tables with commas and puts the condition in WHERE: <code>FROM orders, customers WHERE customers.id = orders.customer_id</code>. It's equivalent for inner joins, but explicit <code>JOIN ... ON</code> keeps relationships separate from filters and is the modern standard.</p>\n<p><code>USING (column)</code> is a shorthand when both sides share a column name: <code>JOIN order_items USING (order_id)</code>.</p>",
"terms": [
[
"INNER JOIN",
"Combines rows that match in both tables."
],
[
"ON",
"The condition describing how rows relate."
],
[
"qualified column",
"A column written as table.column."
],
[
"Cartesian product",
"Every row of one table paired with every row of another."
],
[
"hash join",
"A join algorithm using a hash table of one input."
]
],
"mistakes": [
"Forgetting the ON condition (or joining on the wrong columns).",
"Ambiguous column names like id without a table prefix.",
"Expecting unmatched rows to appear in an inner join."
],
"recap": [
"JOIN ... ON pairs rows where the condition matches.",
"Usually ON foreign_key = primary_key.",
"Unmatched rows are dropped.",
"Qualify shared column names with the table."
],
"qs": [
{
"q": "What does this return?",
"w": "Order 10 belongs to customer 7.",
"p": 1,
"c": "SELECT customers.name FROM orders JOIN customers ON customers.id = orders.customer_id WHERE orders.id = 10;",
"a": "Tim Berners-Lee"
},
{
"q": "How many rows does this return?",
"w": "Every order has a customer.",
"p": 1,
"c": "SELECT * FROM orders JOIN customers ON customers.id = orders.customer_id;",
"a": "18"
},
{
"q": "What does this return?",
"w": "Barbara, with no orders, is left out by the inner join.",
"p": 1,
"c": "SELECT COUNT(DISTINCT customers.id) FROM customers JOIN orders ON orders.customer_id = customers.id;",
"a": "9"
},
{
"q": "Why write orders.id rather than just id?",
"w": "Qualify shared names.",
"o": [
"Both tables have an id column, so it's ambiguous",
"It's faster",
"SQL requires every column to be qualified"
],
"a": 0
},
{
"q": "What happens to a customer with no orders in customers JOIN orders?",
"w": "Inner joins keep only matches.",
"o": [
"They don't appear",
"They appear with NULLs",
"The query fails"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Order 17 contained one desk lamp.",
"p": 1,
"c": "SELECT products.name FROM order_items JOIN products ON products.id = order_items.product_id WHERE order_items.order_id = 17;",
"a": "Desk lamp"
}
]
},
{
"t": "Table aliases and readable joins",
"m": 12,
"db": "shop",
"b": "<p>Writing <code>order_items.product_id</code> everywhere gets long. Give tables short <strong>aliases</strong>:</p>\n<pre><code>SELECT o.id, o.ordered_at, c.name\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id;</code></pre>\n<p>Conventions that keep big queries readable:</p>\n<ul><li>Use short but meaningful aliases: <code>o</code> for orders, <code>oi</code> for order_items, <code>p</code> for products, <code>c</code> for customers.</li><li>Prefix <em>every</em> column with its alias once more than one table is involved, even when the name is unambiguous today; tomorrow someone adds a column with the same name.</li><li>Put each JOIN on its own line, with its ON condition.</li><li>Rename output columns that would clash: <code>c.name AS customer, p.name AS product</code>.</li></ul>\n<p><code>AS</code> is optional for table aliases (<code>FROM orders o</code>); Oracle doesn't allow it at all.</p>",
"ex": "SELECT o.id AS order_id,\n       c.name AS customer,\n       o.ordered_at,\n       o.status\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id\nWHERE c.city = 'London'\nORDER BY o.ordered_at;",
"task": "<p>Rewrite this query with aliases <code>oi</code> and <code>p</code> and better output names: show <code>product</code> (the product name), <code>qty</code> and <code>line_total</code> (qty × unit_price) for order 2, sorted by product.</p>",
"st": "SELECT products.name, order_items.qty, order_items.qty * order_items.unit_price\nFROM order_items\nJOIN products ON products.id = order_items.product_id\nWHERE order_items.order_id = 2;",
"ck": "result\nmust: \\boi\\. | Use the alias oi for order_items.\nmust: \\bp\\. | Use the alias p for products.",
"h": "FROM order_items AS oi JOIN products AS p ON p.id = oi.product_id",
"s": "SELECT p.name AS product, oi.qty, oi.qty * oi.unit_price AS line_total\nFROM order_items AS oi\nJOIN products AS p ON p.id = oi.product_id\nWHERE oi.order_id = 2\nORDER BY product;",
"deeper": "<p>Once a table has an alias, its full name can no longer be used in that query: after <code>FROM orders AS o</code>, writing <code>orders.id</code> is an error in most databases. That's actually helpful, because it forces consistency.</p>\n<p>Aliases are essential (not just convenient) when the same table appears twice, as in self joins and when joining to a table for two different roles (for example, a <code>flights</code> table joined to <code>airports</code> once as origin and once as destination).</p>\n<p>Style guides vary on short (<code>o</code>) versus descriptive (<code>ord</code>) aliases. The rule that matters is consistency within a codebase; tools like sqlfluff can enforce it.</p>",
"terms": [
[
"table alias",
"A short name for a table within a query."
],
[
"column alias",
"A new name for an output column."
],
[
"qualified reference",
"alias.column, naming the source table."
]
],
"mistakes": [
"Using the full table name after giving it an alias.",
"Cryptic aliases (a, b, c) in long queries.",
"Leaving two output columns both called name."
],
"recap": [
"FROM table AS t gives a table alias.",
"Prefix every column once there are joins.",
"Rename clashing output columns.",
"One JOIN per line, with its ON."
],
"qs": [
{
"q": "After FROM orders AS o, which reference works?",
"w": "The alias replaces the table name.",
"o": [
"o.id",
"orders.id",
"id.o"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Katherine Johnson's city.",
"p": 1,
"c": "SELECT c.city FROM customers AS c WHERE c.id = 4;",
"a": "Hampton"
},
{
"q": "What does this return?",
"w": "AS is optional for table aliases.",
"p": 1,
"c": "SELECT p.name FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE oi.order_id = 4;",
"a": "Yoga mat"
},
{
"q": "When are table aliases required rather than just convenient?",
"w": "Self joins need them.",
"o": [
"When the same table appears twice in a query",
"When there are more than three tables",
"Never"
],
"a": 0
},
{
"q": "Two output columns are both called name. What's the fix?",
"w": "c.name AS customer, p.name AS product.",
"o": [
"Rename them with column aliases",
"Remove one table",
"Use DISTINCT"
],
"a": 0
},
{
"q": "What's a short name for a table within a query called?",
"w": "FROM customers AS c.",
"a": [
"table alias",
"alias",
"an alias"
]
}
]
},
{
"t": "LEFT JOIN: keeping unmatched rows",
"m": 16,
"db": "shop",
"b": "<p>An inner join drops rows without a match. A <code>LEFT JOIN</code> keeps <strong>every row from the left table</strong>; where there's no match on the right, the right side's columns are NULL:</p>\n<pre><code>SELECT c.name, o.id AS order_id\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id;</code></pre>\n<p>Barbara Liskov has no orders, so she appears once with <code>order_id</code> NULL. This is how you answer questions like \"orders per customer, <em>including those with none</em>\":</p>\n<pre><code>SELECT c.name, COUNT(o.id) AS orders     -- COUNT(o.id), not COUNT(*)!\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nGROUP BY c.id, c.name;</code></pre>\n<p>Count a column from the right table: <code>COUNT(*)</code> would count Barbara's NULL-filled row as 1.</p>\n<p>\"Left\" means the table written before <code>LEFT JOIN</code>; it's the one whose rows are all kept.</p>",
"ex": "SELECT c.name, o.id AS order_id, o.status\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE c.city = 'Boston' OR c.city IS NULL\nORDER BY c.name, o.id;\n\nSELECT c.name, COUNT(o.id) AS orders, COUNT(*) AS wrong_count\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY orders, c.name;",
"task": "<p>Show every product with how many units have been sold: <code>name</code> and <code>units</code> (total qty, 0 for products never sold). Sort by units ascending, then name.</p>",
"st": "SELECT p.name, SUM(oi.qty) AS units\nFROM products AS p\nJOIN order_items AS oi ON oi.product_id = p.id\nGROUP BY p.id, p.name;",
"h": "LEFT JOIN, and COALESCE(SUM(oi.qty), 0) AS units",
"s": "SELECT p.name, COALESCE(SUM(oi.qty), 0) AS units\nFROM products AS p\nLEFT JOIN order_items AS oi ON oi.product_id = p.id\nGROUP BY p.id, p.name\nORDER BY units, p.name;",
"deeper": "<p>A crucial subtlety: conditions on the right table belong in <code>ON</code>, not <code>WHERE</code>. <code>LEFT JOIN orders o ON o.customer_id = c.id WHERE o.status = 'pending'</code> throws away the NULL rows (NULL isn't 'pending'), silently turning your left join into an inner join. Write <code>LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'pending'</code> to keep every customer and only attach pending orders.</p>\n<p><code>LEFT OUTER JOIN</code> is the same as <code>LEFT JOIN</code>; \"outer\" is optional.</p>\n<p>Left joins are the backbone of reporting: start from the complete list of things you're reporting on (all customers, all days, all products) and left-join the activity onto it, so nothing with zero activity disappears.</p>",
"terms": [
[
"LEFT JOIN",
"Keeps all rows of the left table, with NULLs where the right has no match."
],
[
"outer join",
"A join that keeps unmatched rows (LEFT, RIGHT, FULL)."
],
[
"preserved table",
"The table whose rows are all kept."
]
],
"mistakes": [
"COUNT(*) instead of COUNT(right_table.column) after a LEFT JOIN.",
"Filtering the right table in WHERE, which undoes the left join.",
"Getting left and right backwards."
],
"recap": [
"LEFT JOIN keeps every left-table row.",
"Missing matches become NULLs.",
"Count a right-table column to get zeros.",
"Right-table conditions go in ON."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "18 orders, plus one row for Barbara with no orders.",
"p": 1,
"c": "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id;",
"a": "19"
},
{
"q": "What does this return?",
"w": "COUNT of a NULL column is 0.",
"p": 1,
"c": "SELECT COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE c.id = 10;",
"a": "0"
},
{
"q": "What does this return?",
"w": "COUNT(*) counts the NULL-filled row.",
"p": 1,
"c": "SELECT COUNT(*) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE c.id = 10;",
"a": "1"
},
{
"q": "Where should a condition on the right table go in a LEFT JOIN?",
"w": "WHERE would remove the NULL rows.",
"o": [
"In the ON clause",
"In WHERE",
"In HAVING"
],
"a": 0
},
{
"q": "What does this return?",
"w": "The only product never ordered.",
"p": 1,
"c": "SELECT p.name FROM products p LEFT JOIN order_items oi ON oi.product_id = p.id WHERE oi.product_id IS NULL;",
"a": "Phone stand"
},
{
"q": "Which table is preserved in A LEFT JOIN B?",
"w": "The one written first.",
"o": [
"A",
"B",
"Both"
],
"a": 0
}
]
},
{
"t": "Finding what's missing",
"m": 14,
"db": "shop",
"b": "<p>\"Which customers have never ordered?\" \"Which products never sold?\" These are <strong>anti-joins</strong>: rows in A with no match in B. Two standard ways to write them:</p>\n<pre><code>-- 1. LEFT JOIN, then keep rows where the right side is missing\nSELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.id IS NULL;\n\n-- 2. NOT EXISTS (covered properly in Level 3)\nSELECT c.name\nFROM customers AS c\nWHERE NOT EXISTS (SELECT 1 FROM orders AS o WHERE o.customer_id = c.id);</code></pre>\n<p>In the LEFT JOIN version, test a column that can never be NULL in a real match (the right table's primary key), not one that might be NULL anyway.</p>\n<p>A third form, <code>WHERE id NOT IN (SELECT customer_id FROM orders)</code>, reads nicely but breaks if the subquery returns any NULL: then it returns nothing at all. Prefer the first two.</p>",
"ex": "SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.id IS NULL;\n\nSELECT p.name, p.stock\nFROM products AS p\nWHERE NOT EXISTS (SELECT 1 FROM order_items AS oi WHERE oi.product_id = p.id);",
"task": "<p>Find customers with no <em>open</em> orders (pending or shipped). They may have other orders, or none at all. Show <code>name</code>, sorted by name.</p>",
"st": "SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.id IS NULL\nORDER BY c.name;",
"h": "Move the status condition into ON: LEFT JOIN orders AS o ON o.customer_id = c.id AND o.status IN ('pending', 'shipped') WHERE o.id IS NULL",
"s": "SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id AND o.status IN ('pending', 'shipped')\nWHERE o.id IS NULL\nORDER BY c.name;",
"deeper": "<p>Semi-joins (\"rows in A that <em>have</em> a match in B\") are the mirror image: <code>WHERE EXISTS (...)</code> or <code>WHERE id IN (SELECT ...)</code>. Unlike an inner join, they never duplicate A's rows when B has several matches.</p>\n<p>Modern optimizers turn NOT EXISTS and LEFT JOIN ... IS NULL into the same efficient \"anti-join\" plan in most databases, so choose whichever reads best. NOT EXISTS is often clearest because it states the question directly.</p>\n<p>Anti-joins are everywhere in data quality checks: orders whose customer doesn't exist (orphans), users with no profile, invoices with no payments. Running them regularly catches bugs before customers do.</p>",
"terms": [
[
"anti-join",
"Rows in one table with no matching row in another."
],
[
"semi-join",
"Rows in one table that have at least one match in another."
],
[
"NOT EXISTS",
"True when a subquery returns no rows."
],
[
"orphan",
"A row whose foreign key points to nothing."
]
],
"mistakes": [
"Using NOT IN with a subquery that can return NULL.",
"Testing a nullable right-table column for IS NULL.",
"Putting the delivered-status filter in WHERE, which removes customers with no orders."
],
"recap": [
"LEFT JOIN + IS NULL finds missing matches.",
"NOT EXISTS states it directly.",
"Avoid NOT IN with nullable subqueries.",
"Filter the right side in ON."
],
"qs": [
{
"q": "What does this return?",
"w": "The only customer with no orders.",
"p": 1,
"c": "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;",
"a": "Barbara Liskov"
},
{
"q": "How many rows does this return?",
"w": "Only Ada, Katherine and Tim have open orders, so the other seven are listed.",
"p": 1,
"c": "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.status IN ('pending', 'shipped') WHERE o.id IS NULL;",
"a": "7"
},
{
"q": "What does this return?",
"w": "A NULL in the list makes NOT IN never true.",
"p": 1,
"c": "SELECT COUNT(*) FROM customers WHERE id NOT IN (SELECT 1 UNION SELECT NULL);",
"a": "0"
},
{
"q": "Which finds rows in A that have at least one match in B, without duplicating A's rows?",
"w": "Inner joins repeat A's row for each match.",
"o": [
"A semi-join (EXISTS)",
"An inner join",
"A cross join"
],
"a": 0
},
{
"q": "What's a row whose foreign key points to nothing called?",
"w": "Anti-joins find them.",
"a": [
"orphan",
"an orphan",
"orphan row"
]
},
{
"q": "Which column should you test with IS NULL after a LEFT JOIN?",
"w": "It's never NULL in a real match.",
"o": [
"The right table's primary key",
"Any right-table column",
"The left table's primary key"
],
"a": 0
}
]
},
{
"t": "Joining many tables",
"m": 16,
"db": "shop",
"b": "<p>Joins chain: each <code>JOIN</code> adds another table to the rows built so far.</p>\n<pre><code>SELECT c.name AS customer, o.id AS order_id, p.name AS product, oi.qty\nFROM orders AS o\nJOIN customers   AS c  ON c.id = o.customer_id\nJOIN order_items AS oi ON oi.order_id = o.id\nJOIN products    AS p  ON p.id = oi.product_id;</code></pre>\n<p>Read it as a path through the schema: orders → their customer, orders → their lines → each line's product. Each join needs its own ON condition. Missing one creates a Cartesian product and an explosion of rows.</p>\n<p>Once joined, you can filter, group and sort on any table's columns, which is where joins become powerful: \"revenue by category per city\" touches four tables in one query.</p>",
"ex": "SELECT c.name AS customer, o.id AS order_id, p.name AS product, oi.qty\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id\nJOIN order_items AS oi ON oi.order_id = o.id\nJOIN products AS p ON p.id = oi.product_id\nWHERE c.city = 'London'\nORDER BY o.id, product;",
"task": "<p>Show revenue by product category for delivered orders only: <code>category</code> and <code>revenue</code> (sum of qty × unit_price, rounded to 2 decimals), highest revenue first.</p>",
"st": "SELECT p.category, SUM(oi.qty * oi.unit_price) AS revenue\nFROM order_items AS oi\nJOIN products AS p ON p.id = oi.product_id\nGROUP BY p.category;",
"h": "Also JOIN orders AS o ON o.id = oi.order_id, filter WHERE o.status = 'delivered', round, and ORDER BY revenue DESC.",
"s": "SELECT p.category, ROUND(SUM(oi.qty * oi.unit_price), 2) AS revenue\nFROM order_items AS oi\nJOIN orders AS o ON o.id = oi.order_id\nJOIN products AS p ON p.id = oi.product_id\nWHERE o.status = 'delivered'\nGROUP BY p.category\nORDER BY revenue DESC;",
"deeper": "<p>Join order in your SQL doesn't decide execution order for inner joins; the optimizer reorders them to minimise work (with many tables the number of possible orders explodes, so it uses heuristics and statistics). For outer joins, order matters to the meaning, so the optimizer is more constrained.</p>\n<p>Drawing the schema helps: an <strong>entity-relationship diagram</strong> (boxes for tables, lines for foreign keys) shows the paths available. Many tools generate one from a database automatically (DBeaver, DataGrip, dbdiagram.io).</p>\n<p>Mixing inner and left joins needs care: a later inner join to a table that's on the \"optional\" side of an earlier left join can discard the rows the left join was preserving. Keep left joins going outward from the preserved table.</p>",
"terms": [
[
"join chain",
"Several joins, each adding a table."
],
[
"join path",
"The route through foreign keys connecting tables."
],
[
"ER diagram",
"A diagram of tables and their relationships."
],
[
"row explosion",
"Far more rows than expected, from a missing or wrong join condition."
]
],
"mistakes": [
"Forgetting an ON condition, creating a Cartesian product.",
"Joining through the wrong column (oi.order_id = p.id).",
"Following an inner join after a left join and losing the preserved rows."
],
"recap": [
"Each JOIN adds a table with its own ON.",
"Follow foreign-key paths through the schema.",
"Filter, group and sort across all joined tables.",
"Watch for row explosions."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "One row per order line.",
"p": 1,
"c": "SELECT * FROM orders o JOIN order_items oi ON oi.order_id = o.id;",
"a": "28"
},
{
"q": "What does this return?",
"w": "Dennis and Linus bought desk lamps.",
"p": 1,
"c": "SELECT c.name FROM orders o JOIN customers c ON c.id = o.customer_id JOIN order_items oi ON oi.order_id = o.id JOIN products p ON p.id = oi.product_id WHERE p.name = 'Desk lamp' ORDER BY c.name LIMIT 1;",
"a": "Dennis Ritchie"
},
{
"q": "What happens if one join in a chain has no ON condition (in SQLite)?",
"w": "A Cartesian product.",
"o": [
"Every row is paired with every row of that table",
"An error",
"That table is ignored"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Ada bought from three categories: Drinks, Snacks and Gear.",
"p": 1,
"c": "SELECT COUNT(DISTINCT p.category) FROM orders o JOIN order_items oi ON oi.order_id = o.id JOIN products p ON p.id = oi.product_id WHERE o.customer_id = 1;",
"a": "3"
},
{
"q": "Does the order you write inner joins in decide the execution order?",
"w": "For inner joins, the result is the same either way.",
"o": [
"Yes",
"No, the optimizer reorders them"
],
"a": 1
},
{
"q": "What's a diagram of tables and their relationships called?",
"w": "Boxes for tables, lines for keys.",
"a": [
"ER diagram",
"entity-relationship diagram",
"ERD"
]
}
]
},
{
"t": "Self joins",
"m": 14,
"db": "company",
"b": "<p>A table can join to <strong>itself</strong>. That's how you follow a relationship within one table, like an employee's manager, who is also an employee. This lesson uses the <strong>company</strong> database: <code>staff.manager_id</code> points to another row of <code>staff</code>.</p>\n<pre><code>SELECT e.name AS employee, m.name AS manager\nFROM staff AS e\nLEFT JOIN staff AS m ON m.id = e.manager_id;</code></pre>\n<p>The two aliases (<code>e</code> for employee, <code>m</code> for manager) are two different \"roles\" for the same table. A LEFT JOIN keeps the CEO, who has no manager.</p>\n<p>Self joins also compare rows with each other: pairs of employees in the same department, people hired before their manager, or consecutive events (when combined with dates).</p>",
"ex": "SELECT e.name AS employee, e.title, m.name AS manager\nFROM staff AS e\nLEFT JOIN staff AS m ON m.id = e.manager_id\nORDER BY e.id;\n\nSELECT e.name AS employee, e.hired, m.name AS manager, m.hired AS manager_hired\nFROM staff AS e\nJOIN staff AS m ON m.id = e.manager_id\nWHERE e.hired < m.hired;",
"task": "<p>Find employees who earn close to their manager: show <code>employee</code>, <code>salary</code>, <code>manager</code> and <code>manager_salary</code> for every employee whose salary is at least 75% of their manager's. Sort by employee name.</p>",
"st": "SELECT e.name AS employee, e.salary\nFROM staff AS e;",
"h": "JOIN staff AS m ON m.id = e.manager_id WHERE e.salary >= 0.75 * m.salary",
"s": "SELECT e.name AS employee, e.salary, m.name AS manager, m.salary AS manager_salary\nFROM staff AS e\nJOIN staff AS m ON m.id = e.manager_id\nWHERE e.salary >= 0.75 * m.salary\nORDER BY employee;",
"deeper": "<p>A self join goes one level deep. \"Everyone under Ken, at any depth\" requires following the chain repeatedly, which is what <strong>recursive CTEs</strong> do (Level 3). Self joins plus recursion handle any hierarchy: org charts, folder trees, comment threads, category trees.</p>\n<p>Pairing rows within a table with <code>a.id &lt; b.id</code> lists each pair once (not both A–B and B–A, and not A–A). That's how you find, for example, possible duplicate customers with similar names.</p>\n<p>The gym database has the same shape: <code>members.referred_by</code> points to the member who referred them.</p>",
"terms": [
[
"self join",
"Joining a table to itself."
],
[
"role alias",
"An alias naming the role a table plays, like e and m."
],
[
"hierarchy",
"Rows arranged in parent-child levels."
],
[
"adjacency list",
"Storing a hierarchy as a parent id in each row."
]
],
"mistakes": [
"Forgetting that the top of the hierarchy has a NULL parent (use LEFT JOIN).",
"Mixing up which alias is the employee and which the manager.",
"Listing each pair twice when comparing rows (use a.id < b.id)."
],
"recap": [
"Join a table to itself with two aliases.",
"Aliases name the roles (employee, manager).",
"LEFT JOIN keeps rows with no parent.",
"a.id < b.id lists each pair once."
],
"qs": [
{
"q": "What does this return?",
"w": "Hugo the intern reports to Ben.",
"p": 1,
"c": "SELECT m.name FROM staff e JOIN staff m ON m.id = e.manager_id WHERE e.name = 'Hugo';",
"a": "Ben"
},
{
"q": "How many staff have no manager?",
"w": "Only the CEO.",
"p": 1,
"c": "SELECT COUNT(*) FROM staff WHERE manager_id IS NULL;",
"a": "1"
},
{
"q": "How many rows does this return?",
"w": "The inner join drops Rosa, who has no manager.",
"p": 1,
"c": "SELECT e.name FROM staff e JOIN staff m ON m.id = e.manager_id;",
"a": "11"
},
{
"q": "How many rows does this return?",
"w": "Ines, Farid and Gina form three pairs.",
"p": 1,
"c": "SELECT a.name, b.name FROM staff a JOIN staff b ON a.dept = b.dept AND a.id < b.id WHERE a.dept = 'Finance';",
"a": "3"
},
{
"q": "What does this return?",
"w": "Aiko, Ben and Chloe report to Tomas.",
"p": 1,
"c": "SELECT COUNT(*) FROM staff e JOIN staff m ON m.id = e.manager_id WHERE m.name = 'Tomas';",
"o": [
"3",
"1",
"4"
],
"a": 0
},
{
"q": "Which join keeps the CEO in an employee-manager list?",
"w": "The CEO has no manager to match.",
"o": [
"LEFT JOIN",
"INNER JOIN",
"CROSS JOIN"
],
"a": 0
}
]
},
{
"t": "CROSS JOIN and generating combinations",
"m": 12,
"db": "gym",
"b": "<p><code>CROSS JOIN</code> pairs every row of one table with every row of another, with no condition: a Cartesian product. 8 members × 4 workout types = 32 rows.</p>\n<p>That sounds like a bug (and accidentally it usually is), but deliberately it's useful for <strong>building a complete grid</strong> of combinations, then left-joining real data onto it so missing combinations show as zero:</p>\n<pre><code>SELECT m.name, t.type, COUNT(w.id) AS sessions\nFROM members AS m\nCROSS JOIN (SELECT DISTINCT type FROM workouts) AS t\nLEFT JOIN workouts AS w ON w.member_id = m.id AND w.type = t.type\nGROUP BY m.id, m.name, t.type;</code></pre>\n<p>Other uses: generating test data, pairing every product with every store, or every date with every region in a report. Always estimate the size first: two tables of 10,000 rows give 100 million rows.</p>",
"ex": "SELECT m.name, t.type\nFROM members AS m\nCROSS JOIN (SELECT DISTINCT type FROM workouts) AS t\nWHERE m.id <= 2\nORDER BY m.name, t.type;\n\nSELECT m.name, t.type, COUNT(w.id) AS sessions\nFROM members AS m\nCROSS JOIN (SELECT DISTINCT type FROM workouts) AS t\nLEFT JOIN workouts AS w ON w.member_id = m.id AND w.type = t.type\nWHERE m.id IN (2, 8)\nGROUP BY m.id, m.name, t.type\nORDER BY m.name, t.type;",
"task": "<p>Build a full grid of <code>plan</code> × <code>type</code>: for every membership plan and every workout type, show <code>plan</code>, <code>type</code> and <code>minutes</code> (total workout minutes by members on that plan, 0 if none). Sort by plan, then type.</p>",
"st": "SELECT m.plan, w.type, SUM(w.minutes) AS minutes\nFROM members AS m\nJOIN workouts AS w ON w.member_id = m.id\nGROUP BY m.plan, w.type\nORDER BY m.plan, w.type;",
"h": "FROM (SELECT DISTINCT plan FROM members) AS pl CROSS JOIN (SELECT DISTINCT type FROM workouts) AS t LEFT JOIN members m ON m.plan = pl.plan LEFT JOIN workouts w ON w.member_id = m.id AND w.type = t.type, then COALESCE(SUM(w.minutes), 0).",
"s": "SELECT pl.plan, t.type, COALESCE(SUM(w.minutes), 0) AS minutes\nFROM (SELECT DISTINCT plan FROM members) AS pl\nCROSS JOIN (SELECT DISTINCT type FROM workouts) AS t\nLEFT JOIN members AS m ON m.plan = pl.plan\nLEFT JOIN workouts AS w ON w.member_id = m.id AND w.type = t.type\nGROUP BY pl.plan, t.type\nORDER BY pl.plan, t.type;",
"deeper": "<p>A <strong>calendar table</strong> (one row per date, often with columns for weekday, month and holiday flags) is the most common \"dimension\" built for cross and left joins: it guarantees every day appears in a time series, even days with no sales. You'll generate one with a recursive CTE in Level 3.</p>\n<p>SQLite lets you write a cross join as <code>FROM a, b</code> with no WHERE; it also treats the <code>CROSS JOIN</code> keyword as a hint to keep that table order (a historical quirk used to control the query planner).</p>\n<p>Sizes multiply: a cross join of three 1,000-row tables is a billion rows. Most \"my query never finishes\" stories start with an accidental Cartesian product.</p>",
"terms": [
[
"CROSS JOIN",
"Pairs every row of one table with every row of another."
],
[
"Cartesian product",
"All possible pairs from two sets."
],
[
"grid / scaffold",
"A complete set of combinations to left-join data onto."
],
[
"calendar table",
"A table with one row per date."
]
],
"mistakes": [
"Accidental cross joins from a missing ON condition.",
"Cross joining large tables without estimating the size.",
"Forgetting COALESCE, so empty cells show NULL instead of 0."
],
"recap": [
"CROSS JOIN = every combination.",
"Use it to build complete grids, then LEFT JOIN data.",
"Sizes multiply: estimate first.",
"Calendar tables are the classic scaffold."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "8 members × 4 types.",
"p": 1,
"c": "SELECT * FROM members CROSS JOIN (SELECT DISTINCT type FROM workouts);",
"a": "32"
},
{
"q": "What does this return?",
"w": "3 × 2.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) CROSS JOIN (SELECT 'a' AS y UNION ALL SELECT 'b');",
"a": "6"
},
{
"q": "Two tables of 10,000 rows each are cross joined. How many rows result?",
"w": "Sizes multiply.",
"o": [
"100,000,000",
"20,000",
"10,000"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Omar hasn't logged a workout.",
"p": 1,
"c": "SELECT COUNT(w.id) FROM members m LEFT JOIN workouts w ON w.member_id = m.id WHERE m.name = 'Omar';",
"a": "0"
},
{
"q": "What's a table with one row per date, used as a scaffold, called?",
"w": "It ensures every day appears.",
"a": [
"calendar table",
"a calendar table",
"date dimension"
]
},
{
"q": "Why build a grid with CROSS JOIN before a LEFT JOIN?",
"w": "Missing combinations would otherwise vanish.",
"o": [
"So combinations with no data still appear, as zeros",
"To make the query faster",
"To remove duplicates"
],
"a": 0
}
]
},
{
"t": "RIGHT and FULL joins",
"m": 12,
"db": "school",
"b": "<p>Two more outer joins complete the set:</p>\n<ul><li><code>RIGHT JOIN</code>: keeps every row of the <em>right</em> table. <code>A RIGHT JOIN B</code> equals <code>B LEFT JOIN A</code>, so most people just write left joins with the tables swapped.</li><li><code>FULL JOIN</code> (<code>FULL OUTER JOIN</code>): keeps unmatched rows from <strong>both</strong> sides. Great for reconciling two lists: what's only in A, only in B, and in both?</li></ul>\n<pre><code>SELECT t.name AS teacher, c.code\nFROM teachers AS t\nFULL JOIN courses AS c ON c.teacher_id = t.id;</code></pre>\n<p>In the school data, CS305 has no teacher yet, and every teacher teaches something, so the full join shows CS305 with a NULL teacher. SQLite supports RIGHT and FULL joins since version 3.39 (2022); MySQL still lacks FULL JOIN (emulate it with a LEFT JOIN plus UNION).</p>",
"ex": "SELECT t.name AS teacher, c.code\nFROM teachers AS t\nFULL JOIN courses AS c ON c.teacher_id = t.id\nORDER BY c.code;\n\nSELECT c.code, t.name AS teacher\nFROM teachers AS t\nRIGHT JOIN courses AS c ON c.teacher_id = t.id\nWHERE t.id IS NULL;",
"task": "<p>Reconcile students and enrollments: list every student with the codes of the courses they're enrolled in, keeping students with no enrollments and enrollments for unknown students. Show <code>student</code> (name) and <code>course_id</code>, using a FULL JOIN between <code>students</code> and <code>enrollments</code>. Sort by student name, then course id.</p>",
"st": "SELECT s.name AS student, e.course_id\nFROM students AS s\nJOIN enrollments AS e ON e.student_id = s.id\nORDER BY student, e.course_id;",
"ck": "result\nmust: full\\s+(outer\\s+)?join | Use a FULL JOIN.",
"h": "FROM students AS s FULL JOIN enrollments AS e ON e.student_id = s.id",
"s": "SELECT s.name AS student, e.course_id\nFROM students AS s\nFULL JOIN enrollments AS e ON e.student_id = s.id\nORDER BY student, e.course_id;",
"deeper": "<p>Here the FULL JOIN returns the same rows as the inner join, which is good news: every student is enrolled in something and every enrollment has a valid student. Reconciliation queries are valuable precisely because they usually return nothing surprising, and they catch the day something goes wrong.</p>\n<p>The classic reconciliation pattern: <code>FULL JOIN ... WHERE a.id IS NULL OR b.id IS NULL</code> lists everything that's on one side only, such as payments missing from the bank statement or bank transactions missing from your ledger.</p>\n<p>Natural joins (<code>NATURAL JOIN</code>) automatically join on every column with the same name. Avoid them: adding an unrelated column with a shared name (like <code>created_at</code>) silently changes the join.</p>",
"terms": [
[
"RIGHT JOIN",
"Keeps all rows of the right table."
],
[
"FULL JOIN",
"Keeps unmatched rows from both tables."
],
[
"reconciliation",
"Comparing two data sources to find differences."
],
[
"NATURAL JOIN",
"Joins on all same-named columns automatically (best avoided)."
]
],
"mistakes": [
"Using RIGHT JOIN where a LEFT JOIN with swapped tables reads more clearly.",
"Expecting FULL JOIN in MySQL.",
"Using NATURAL JOIN and being surprised when the schema changes."
],
"recap": [
"RIGHT JOIN = LEFT JOIN with tables swapped.",
"FULL JOIN keeps unmatched rows from both sides.",
"Use it to reconcile two lists.",
"Avoid NATURAL JOIN."
],
"qs": [
{
"q": "What does this return?",
"w": "The course with no teacher.",
"p": 1,
"c": "SELECT c.code FROM teachers t RIGHT JOIN courses c ON c.teacher_id = t.id WHERE t.id IS NULL;",
"a": "CS305"
},
{
"q": "How many rows does this return?",
"w": "Six matched courses plus CS305.",
"p": 1,
"c": "SELECT * FROM teachers t FULL JOIN courses c ON c.teacher_id = t.id;",
"a": "7"
},
{
"q": "A RIGHT JOIN B is the same as...?",
"w": "Swap the tables.",
"o": [
"B LEFT JOIN A",
"A LEFT JOIN B",
"A FULL JOIN B"
],
"a": 0
},
{
"q": "Which popular database lacks FULL JOIN?",
"w": "Emulate it with LEFT JOIN + UNION.",
"o": [
"MySQL",
"PostgreSQL",
"SQLite (since 3.39)"
],
"a": 0
},
{
"q": "What does this return?",
"w": "CS305 has no enrollments.",
"p": 1,
"c": "SELECT COUNT(*) FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id WHERE e.course_id IS NULL;",
"a": "1"
},
{
"q": "What's comparing two data sources to find differences called?",
"w": "FULL JOIN is the tool.",
"a": "reconciliation"
}
]
},
{
"t": "Many-to-many relationships",
"m": 14,
"db": "school",
"b": "<p>Students take many courses; courses have many students. Neither table can hold the other's id in a single column, so a <strong>junction table</strong> (also called a link, bridge or associative table) holds one row per pairing: <code>enrollments(student_id, course_id, term, score)</code>.</p>\n<p>To get from students to courses you join <em>through</em> the junction table:</p>\n<pre><code>SELECT s.name, c.code, e.score\nFROM students AS s\nJOIN enrollments AS e ON e.student_id = s.id\nJOIN courses AS c ON c.id = e.course_id;</code></pre>\n<p>Junction tables often carry facts about the relationship itself: the term and score belong to \"this student in this course\", not to either alone. In the shop, <code>order_items</code> is the junction between orders and products, carrying qty and the price paid.</p>",
"ex": "SELECT s.name, c.code, e.term, e.score\nFROM students AS s\nJOIN enrollments AS e ON e.student_id = s.id\nJOIN courses AS c ON c.id = e.course_id\nWHERE s.name IN ('Amara', 'Ben')\nORDER BY s.name, e.term, c.code;\n\nSELECT c.code, c.title, COUNT(e.student_id) AS students\nFROM courses AS c\nLEFT JOIN enrollments AS e ON e.course_id = c.id\nGROUP BY c.id, c.code, c.title\nORDER BY students DESC, c.code;",
"task": "<p>Show each teacher's student load in fall 2025: <code>teacher</code> (name) and <code>students</code> (number of fall-2025 enrollments in their courses), including teachers with none. Sort by students descending, then teacher.</p>",
"st": "SELECT t.name AS teacher\nFROM teachers AS t;",
"h": "teachers LEFT JOIN courses ON teacher_id, LEFT JOIN enrollments ON course_id AND term = '2025-fall', COUNT(e.student_id)",
"s": "SELECT t.name AS teacher, COUNT(e.student_id) AS students\nFROM teachers AS t\nLEFT JOIN courses AS c ON c.teacher_id = t.id\nLEFT JOIN enrollments AS e ON e.course_id = c.id AND e.term = '2025-fall'\nGROUP BY t.id, t.name\nORDER BY students DESC, teacher;",
"deeper": "<p>A junction table's primary key is usually the combination of its foreign keys (a <strong>composite key</strong>): <code>PRIMARY KEY (student_id, course_id, term)</code> stops the same student enrolling twice in the same course and term. Some teams add a surrogate <code>id</code> as well for convenience.</p>\n<p>Tags are the everyday many-to-many: posts and tags, products and labels, workouts and muscle groups. The pattern is always the same: two entity tables and a junction table.</p>\n<p>Finding items related through a junction (students who share a course, \"customers who bought this also bought\") is a self join on the junction table: <code>e1.course_id = e2.course_id AND e1.student_id &lt; e2.student_id</code>.</p>",
"terms": [
[
"junction table",
"A table linking two others in a many-to-many relationship."
],
[
"composite key",
"A primary key made of several columns."
],
[
"relationship attribute",
"A fact about the pairing itself, like a score."
]
],
"mistakes": [
"Trying to store a list of ids in one column (\"1,4,7\").",
"Joining students directly to courses without the junction table.",
"Forgetting the junction table's own columns (term, qty) when filtering."
],
"recap": [
"Many-to-many needs a junction table.",
"Join through it: A → junction → B.",
"It can hold facts about the relationship.",
"Its key is often composite."
],
"qs": [
{
"q": "What does this return?",
"w": "Amara has four enrollments across two terms.",
"p": 1,
"c": "SELECT COUNT(*) FROM enrollments WHERE student_id = 1;",
"a": "4"
},
{
"q": "What does this return?",
"w": "Diego's top score.",
"p": 1,
"c": "SELECT c.code FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE e.score = 99;",
"a": "MATH120"
},
{
"q": "Why not store a student's courses as \"1,3,5\" in one column?",
"w": "It violates first normal form.",
"o": [
"It can't be joined, indexed or constrained properly",
"Text columns can't hold commas",
"It uses too little space"
],
"a": 0
},
{
"q": "What's the primary key of enrollments made of?",
"w": "A composite key.",
"o": [
"student_id, course_id and term",
"An id column",
"student_id only"
],
"a": 0
},
{
"q": "How many students are in CS101 in fall 2025?",
"w": "Amara, Ben and Elif.",
"p": 1,
"c": "SELECT COUNT(*) FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE c.code = 'CS101' AND e.term = '2025-fall';",
"a": "3"
},
{
"q": "What's a table linking two others in a many-to-many relationship called?",
"w": "enrollments and order_items are examples.",
"a": [
"junction table",
"a junction table",
"link table",
"bridge table",
"associative table"
]
}
]
},
{
"t": "Join pitfalls: fan-out and double counting",
"m": 16,
"db": "shop",
"b": "<p>The most common serious bug in SQL reporting: joining a \"one\" table to <em>two different</em> \"many\" tables, then summing. Each row from one side is repeated for every match on the other, so totals are multiplied. This is called <strong>fan-out</strong>.</p>\n<p>Example: total order value per customer, plus number of orders. If you join customers → orders → order_items and then <code>COUNT(o.id)</code>, each order is counted once <em>per line item</em>:</p>\n<pre><code>SELECT c.name, COUNT(o.id) AS orders   -- wrong: counts lines, not orders\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nJOIN order_items oi ON oi.order_id = o.id\nGROUP BY c.id, c.name;</code></pre>\n<p>Fixes:</p>\n<ul><li>Count distinct ids: <code>COUNT(DISTINCT o.id)</code>. Works for counts, not for sums (a <code>SUM(DISTINCT x)</code> drops genuinely equal values).</li><li><strong>Aggregate first, then join</strong>: compute per-order totals in a subquery, then join that one-row-per-order result.</li></ul>\n<p>Rule of thumb: before summing after a join, ask \"what does one row represent now?\"</p>",
"ex": "SELECT c.name, COUNT(o.id) AS wrong_orders, COUNT(DISTINCT o.id) AS orders\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nJOIN order_items oi ON oi.order_id = o.id\nGROUP BY c.id, c.name\nORDER BY c.name\nLIMIT 4;\n\nSELECT c.name, COUNT(*) AS orders, ROUND(SUM(t.total), 2) AS spent\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nJOIN (SELECT order_id, SUM(qty * unit_price) AS total FROM order_items GROUP BY order_id) AS t ON t.order_id = o.id\nGROUP BY c.id, c.name\nORDER BY spent DESC\nLIMIT 4;",
"task": "<p>For each customer who has ordered, show <code>name</code>, <code>orders</code> (number of orders) and <code>units</code> (total items bought across all orders). Make sure <code>orders</code> counts each order once. Sort by units descending, then name.</p>",
"st": "SELECT c.name, COUNT(o.id) AS orders, SUM(oi.qty) AS units\nFROM customers AS c\nJOIN orders AS o ON o.customer_id = c.id\nJOIN order_items AS oi ON oi.order_id = o.id\nGROUP BY c.id, c.name\nORDER BY units DESC, c.name;",
"h": "COUNT(DISTINCT o.id) AS orders",
"s": "SELECT c.name, COUNT(DISTINCT o.id) AS orders, SUM(oi.qty) AS units\nFROM customers AS c\nJOIN orders AS o ON o.customer_id = c.id\nJOIN order_items AS oi ON oi.order_id = o.id\nGROUP BY c.id, c.name\nORDER BY units DESC, c.name;",
"deeper": "<p>Fan-out is dangerous because the query runs fine and the numbers look plausible, just inflated. Defences: check row counts at each step (<code>SELECT COUNT(*)</code> after each join), compare totals against a simple single-table query (<code>SELECT SUM(qty) FROM order_items</code>), and know the <strong>grain</strong> of every table and intermediate result: what one row means.</p>\n<p>BI tools like Looker and dbt metrics layers have \"symmetric aggregates\" that detect and correct fan-out automatically, which shows how common the bug is.</p>\n<p>The aggregate-then-join approach is also usually faster: grouping 28 order lines into 18 order totals first means the join handles fewer rows.</p>",
"terms": [
[
"fan-out",
"Rows multiplying when joining to a \"many\" side."
],
[
"double counting",
"Counting or summing the same thing more than once."
],
[
"grain",
"What one row of a table or result represents."
],
[
"pre-aggregation",
"Aggregating in a subquery before joining."
]
],
"mistakes": [
"Summing after joining two different \"many\" tables.",
"Using SUM(DISTINCT) to fix fan-out (it drops legitimately equal values).",
"Not checking totals against a simple query."
],
"recap": [
"Joins can multiply rows: fan-out.",
"COUNT(DISTINCT id) fixes counts.",
"Aggregate first, then join, for sums.",
"Always know the grain of your rows."
],
"qs": [
{
"q": "What does this return?",
"w": "Ada has 4 orders but 6 order lines.",
"p": 1,
"c": "SELECT COUNT(o.id) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.customer_id = 1;",
"a": "6"
},
{
"q": "What does this return?",
"w": "DISTINCT removes the repeats.",
"p": 1,
"c": "SELECT COUNT(DISTINCT o.id) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.customer_id = 1;",
"a": "4"
},
{
"q": "Why is SUM(DISTINCT qty) not a safe fix for fan-out?",
"w": "It removes real values.",
"o": [
"Two genuinely different lines with equal quantities would be counted once",
"SUM can't take DISTINCT",
"It's slower"
],
"a": 0
},
{
"q": "What's \"what one row represents\" called?",
"w": "Know it before you aggregate.",
"a": [
"grain",
"the grain"
]
},
{
"q": "What does this return?",
"w": "The true total of units sold: a useful check against joined totals.",
"p": 1,
"c": "SELECT SUM(qty) FROM order_items;",
"a": "64"
},
{
"q": "Which approach avoids fan-out when you need sums from two \"many\" tables?",
"w": "One row per key on each side.",
"o": [
"Aggregate each in a subquery, then join the results",
"Add more GROUP BY columns",
"Use LEFT JOIN instead of JOIN"
],
"a": 0
}
]
},
{
"t": "Level project: customer 360",
"m": 35,
"project": true,
"db": "shop",
"b": "<p>Build a <strong>customer overview</strong> for the shop's CRM, one row per customer (including those who never ordered), with:</p>\n<ul><li><code>customer</code>: name</li><li><code>city</code>: their city, or <code>Unknown</code></li><li><code>orders</code>: number of non-cancelled orders</li><li><code>spent</code>: total value of their non-cancelled orders (qty × unit_price), rounded to 2 decimals, 0 if none</li><li><code>favorite_category</code> is too ambitious for one query at this level, so instead: <code>last_order</code>: date of their most recent non-cancelled order (NULL if none)</li></ul>\n<p>Sort by spent (highest first), then customer name. Watch out for fan-out: count orders, not order lines.</p>",
"ex": "SELECT o.id, o.customer_id, SUM(oi.qty * oi.unit_price) AS total\nFROM orders AS o\nJOIN order_items AS oi ON oi.order_id = o.id\nGROUP BY o.id, o.customer_id\nORDER BY o.id\nLIMIT 5;",
"task": "<p>Write the customer overview.</p>",
"st": "SELECT c.name AS customer\nFROM customers AS c\nORDER BY customer;",
"h": "LEFT JOIN orders o ON o.customer_id = c.id AND o.status <> 'cancelled', LEFT JOIN a per-order totals subquery t ON t.order_id = o.id, then COUNT(o.id), COALESCE(ROUND(SUM(t.total), 2), 0), MAX(o.ordered_at).",
"s": "SELECT c.name AS customer,\n       COALESCE(c.city, 'Unknown') AS city,\n       COUNT(o.id) AS orders,\n       COALESCE(ROUND(SUM(t.total), 2), 0) AS spent,\n       MAX(o.ordered_at) AS last_order\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id AND o.status <> 'cancelled'\nLEFT JOIN (SELECT order_id, SUM(qty * unit_price) AS total\n           FROM order_items\n           GROUP BY order_id) AS t ON t.order_id = o.id\nGROUP BY c.id, c.name, c.city\nORDER BY spent DESC, customer;",
"deeper": "<p>This query combines everything in Level 2: a preserved table (all customers), a filtered left join (status in ON), pre-aggregation to avoid fan-out, and COALESCE for customers with nothing. \"Customer 360\" views like this power CRM screens, churn models and marketing segments.</p>\n<p>In production, a view like this is usually saved as a database <strong>view</strong> (Level 4) or a model in a tool like dbt, then refreshed and tested automatically.</p>\n<p>The \"favorite category\" column needs \"the top row per group\", which is awkward with GROUP BY alone. Window functions make it straightforward, so you'll add it in Level 5.</p>",
"terms": [
[
"customer 360",
"A single view summarising everything about each customer."
],
[
"preserved table",
"The table whose rows must all appear."
],
[
"pre-aggregated subquery",
"A subquery that reduces rows before a join."
],
[
"view",
"A saved query that behaves like a table."
]
],
"mistakes": [
"Filtering cancelled orders in WHERE (drops customers with only cancelled or no orders).",
"Joining order_items directly and counting lines as orders.",
"Leaving spent NULL instead of 0 for customers with no orders."
],
"recap": [
"Start from the full customer list.",
"Filter the optional side in ON.",
"Pre-aggregate lines to orders to avoid fan-out.",
"COALESCE for empty results."
],
"qs": [
{
"q": "What does this return?",
"w": "Margaret's two orders: 54.5 + 33.5.",
"p": 1,
"c": "SELECT ROUND(SUM(qty * unit_price), 2) FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE customer_id = 6);",
"a": "88"
},
{
"q": "How many customers have no non-cancelled orders?",
"w": "Only Barbara.",
"p": 1,
"c": "SELECT COUNT(*) FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status <> 'cancelled');",
"a": "1"
},
{
"q": "What does this return?",
"w": "One of Alan's two orders was cancelled.",
"p": 1,
"c": "SELECT COUNT(*) FROM orders WHERE customer_id = 3 AND status <> 'cancelled';",
"a": "1"
},
{
"q": "Why put status <> 'cancelled' in the ON clause rather than WHERE?",
"w": "WHERE would remove their NULL rows.",
"o": [
"So customers with no qualifying orders still appear",
"It runs faster",
"WHERE can't compare text"
],
"a": 0
},
{
"q": "What's a saved query that behaves like a table called?",
"w": "CREATE VIEW, in Level 4.",
"a": [
"view",
"a view"
]
},
{
"q": "Which technique prevents order lines from inflating order counts here?",
"w": "One row per order before joining.",
"o": [
"Pre-aggregating order_items per order in a subquery",
"Using DISTINCT on the customer name",
"Sorting by spent"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers c JOIN orders o ON o.customer_id = c.id WHERE c.city = 'London';",
"o": [
"6",
"2",
"7"
],
"a": "6",
"why": "Ada's 4 orders plus Tim's 2."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id;",
"o": [
"19",
"18",
"10"
],
"a": "19",
"why": "18 matches plus Barbara's unmatched row."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM products CROSS JOIN customers;",
"o": [
"130",
"23",
"13"
],
"a": "130",
"why": "13 × 10."
},
{
"c": "-- db: company\nSELECT m.name FROM staff e JOIN staff m ON m.id = e.manager_id WHERE e.name = 'Elena';",
"o": [
"Dev",
"Ken",
"Rosa"
],
"a": "Dev",
"why": "Elena reports to Dev."
},
{
"c": "-- db: shop\nSELECT COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE c.name = 'Barbara Liskov';",
"o": [
"0",
"1",
"NULL"
],
"a": "0",
"why": "COUNT of a NULL column is 0."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.status = 'pending';",
"o": [
"2",
"11",
"10"
],
"a": "2",
"why": "WHERE on the right table removes all the non-matching rows."
},
{
"c": "-- db: school\nSELECT COUNT(*) FROM teachers t JOIN courses c ON c.teacher_id = t.id;",
"o": [
"6",
"7",
"4"
],
"a": "6",
"why": "CS305 has no teacher, so it doesn't match."
},
{
"c": "SELECT COUNT(*) FROM (SELECT 1 AS k UNION ALL SELECT 1) a JOIN (SELECT 1 AS k UNION ALL SELECT 1 UNION ALL SELECT 1) b ON a.k = b.k;",
"o": [
"6",
"2",
"3"
],
"a": "6",
"why": "Every pair matches: 2 × 3."
},
{
"c": "-- db: gym\nSELECT r.name FROM members m JOIN members r ON r.id = m.referred_by WHERE m.name = 'Ava';",
"o": [
"Sam",
"Marcus",
"Maya"
],
"a": "Sam",
"why": "Ava was referred by Sam."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE p.category = 'Gear';",
"o": [
"6",
"4",
"9"
],
"a": "6",
"why": "Six order lines contain Gear products."
}
],
"bugs": [
{
"c": "-- db: shop\nSELECT c.name, COUNT(*) AS orders FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE c.id = 10 GROUP BY c.name;",
"o": "Barbara Liskov 0",
"tip": "COUNT(*) counts the row of NULLs.",
"fix": "-- db: shop\nSELECT c.name, COUNT(o.id) AS orders FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE c.id = 10 GROUP BY c.name;"
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.status = 'delivered';",
"o": "14",
"tip": "Keep every customer, attaching only delivered orders: the filter belongs in ON.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'delivered';"
},
{
"c": "-- db: shop\nSELECT COUNT(o.id) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.customer_id = 2;",
"o": "3",
"tip": "Count each order once.",
"fix": "-- db: shop\nSELECT COUNT(DISTINCT o.id) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.customer_id = 2;"
},
{
"c": "-- db: shop\nSELECT p.name FROM order_items oi JOIN products p ON p.id = oi.order_id WHERE oi.order_id = 17;",
"o": "Desk lamp",
"tip": "Join on the right column.",
"fix": "-- db: shop\nSELECT p.name FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE oi.order_id = 17;"
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers WHERE id NOT IN (SELECT customer_id FROM orders UNION SELECT NULL);",
"o": "1",
"tip": "NOT IN breaks when the list contains NULL.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);"
},
{
"c": "-- db: company\nSELECT COUNT(*) FROM staff e JOIN staff m ON m.id = e.manager_id;",
"o": "12",
"tip": "The CEO has no manager but should be listed.",
"fix": "-- db: company\nSELECT COUNT(*) FROM staff e LEFT JOIN staff m ON m.id = e.manager_id;"
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM orders, customers;",
"o": "18",
"tip": "Every order was paired with every customer.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM orders o JOIN customers c ON c.id = o.customer_id;"
},
{
"c": "-- db: company\nSELECT COUNT(*) FROM staff a JOIN staff b ON a.dept = b.dept WHERE a.dept = 'Finance';",
"o": "3",
"tip": "Each pair should appear once, without pairing anyone with themselves.",
"fix": "-- db: company\nSELECT COUNT(*) FROM staff a JOIN staff b ON a.dept = b.dept AND a.id < b.id WHERE a.dept = 'Finance';"
}
]
});
