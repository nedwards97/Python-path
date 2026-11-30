/* generated from course-src/sql/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Changing data and designing databases",
"blurb": "Creating tables with the right types and constraints, inserting, updating and deleting safely, foreign keys and cascades, migrations, transactions, upserts, RETURNING, normalisation, entity-relationship design and views.",
"lessons": [
{
"t": "Creating tables",
"m": 16,
"db": "gym",
"b": "<p><code>CREATE TABLE</code> defines a table's name, columns and their types:</p>\n<pre><code>CREATE TABLE goals (\n  id INTEGER PRIMARY KEY,\n  member_id INTEGER NOT NULL,\n  title TEXT NOT NULL,\n  target INTEGER,\n  due TEXT\n);</code></pre>\n<ul><li>Every table should have a <strong>primary key</strong>. In SQLite, <code>INTEGER PRIMARY KEY</code> becomes an auto-numbered row id: insert without an id and SQLite assigns the next number. PostgreSQL uses <code>id BIGINT GENERATED ALWAYS AS IDENTITY</code> (or the older <code>SERIAL</code>).</li><li>Choose types for meaning: whole numbers <code>INTEGER</code>, text <code>TEXT</code>, decimals <code>REAL</code> (or <code>NUMERIC</code>), dates as ISO <code>TEXT</code> in SQLite.</li><li>Name tables as plural nouns (<code>goals</code>) and columns in snake_case. Foreign keys conventionally end in <code>_id</code>.</li></ul>\n<p><code>CREATE TABLE IF NOT EXISTS</code> doesn't fail when the table already exists. You can see a table's structure with <code>SELECT * FROM pragma_table_info('goals')</code> in SQLite (PostgreSQL: <code>\\d goals</code> in psql).</p>",
"ex": "CREATE TABLE goals (\n  id INTEGER PRIMARY KEY,\n  member_id INTEGER NOT NULL,\n  title TEXT NOT NULL,\n  target INTEGER,\n  due TEXT\n);\nINSERT INTO goals (member_id, title, target, due) VALUES (1, 'Squat 315', 315, '2026-03-01');\nINSERT INTO goals (member_id, title) VALUES (2, 'Yoga 3x a week');\nSELECT * FROM goals;\nSELECT name, type, \"notnull\", pk FROM pragma_table_info('goals');",
"task": "<p>Create a table <code>body_stats</code> with columns: <code>id</code> (integer primary key), <code>member_id</code> (integer, required), <code>measured_on</code> (text, required), <code>weight_lb</code> (real) and <code>body_fat_pct</code> (real), in that order.</p>",
"st": "CREATE TABLE body_stats (\n  id INTEGER PRIMARY KEY\n);",
"ck": "noresult\nquery: SELECT name, type, \"notnull\", pk FROM pragma_table_info('body_stats') ORDER BY cid",
"h": "member_id INTEGER NOT NULL, measured_on TEXT NOT NULL, weight_lb REAL, body_fat_pct REAL",
"s": "CREATE TABLE body_stats (\n  id INTEGER PRIMARY KEY,\n  member_id INTEGER NOT NULL,\n  measured_on TEXT NOT NULL,\n  weight_lb REAL,\n  body_fat_pct REAL\n);",
"deeper": "<p><strong>Surrogate keys</strong> (meaningless auto-numbers like <code>id</code>) versus <strong>natural keys</strong> (meaningful values like an email or ISBN): surrogates never change and keep joins simple, while natural keys can change (people change emails) and leak meaning. Most teams use surrogate primary keys plus UNIQUE constraints on natural identifiers. Public-facing ids are often UUIDs so they can't be guessed or counted.</p>\n<p>Schema design is the most long-lived decision in an application. Code gets rewritten; data and its tables often outlive several generations of apps. Spend time on names and types.</p>\n<p>SQLite's <code>INTEGER PRIMARY KEY</code> is an alias for the internal <code>rowid</code>, which is why it auto-increments and why lookups by it are extremely fast.</p>",
"terms": [
[
"CREATE TABLE",
"Defines a new table and its columns."
],
[
"surrogate key",
"An artificial identifier with no business meaning."
],
[
"natural key",
"A real-world identifier, like an email."
],
[
"schema",
"The structure of a database: tables, columns, types and constraints."
],
[
"identity column",
"An auto-numbering column (PostgreSQL's GENERATED AS IDENTITY)."
]
],
"mistakes": [
"Tables without a primary key.",
"Vague names like data, info or value.",
"Storing dates in non-ISO text formats."
],
"recap": [
"CREATE TABLE name (column type constraints, ...).",
"INTEGER PRIMARY KEY auto-numbers in SQLite.",
"Choose meaningful names and types.",
"Inspect structure with pragma_table_info."
],
"qs": [
{
"q": "What does this return?",
"w": "INTEGER PRIMARY KEY numbers rows automatically.",
"p": 1,
"c": "CREATE TABLE t (id INTEGER PRIMARY KEY, note TEXT);\nINSERT INTO t (note) VALUES ('a'), ('b');\nSELECT MAX(id) FROM t;",
"a": "2"
},
{
"q": "What does this return?",
"w": "The workouts table has six columns.",
"p": 1,
"c": "SELECT COUNT(*) FROM pragma_table_info('workouts');",
"a": "6"
},
{
"q": "Which is a surrogate key?",
"w": "It has no real-world meaning.",
"o": [
"An auto-numbered id",
"An email address",
"A passport number"
],
"a": 0
},
{
"q": "Which clause avoids an error if the table already exists?",
"w": "CREATE TABLE IF NOT EXISTS ...",
"o": [
"IF NOT EXISTS",
"OR REPLACE",
"IF EXISTS"
],
"a": 0
},
{
"q": "What's the structure of a database (tables, columns, types, constraints) called?",
"w": "Designing it well matters for years.",
"a": [
"schema",
"the schema",
"database schema"
]
},
{
"q": "What does PostgreSQL use for auto-numbering ids in modern versions?",
"w": "SERIAL is the older shorthand.",
"o": [
"GENERATED ALWAYS AS IDENTITY",
"AUTO_INCREMENT",
"ROWID"
],
"a": 0
}
]
},
{
"t": "Constraints: protecting your data",
"m": 16,
"db": "gym",
"b": "<p><strong>Constraints</strong> are rules the database enforces on every insert and update, so bad data can't get in, no matter which app or person writes it:</p>\n<ul><li><code>NOT NULL</code>: a value is required.</li><li><code>UNIQUE</code>: no two rows share the value (like an email).</li><li><code>CHECK (condition)</code>: the condition must be true: <code>CHECK (reps &gt; 0)</code>, <code>CHECK (plan IN ('basic', 'premium', 'student'))</code>.</li><li><code>DEFAULT value</code>: used when an insert doesn't give one: <code>DEFAULT 'basic'</code>, <code>DEFAULT CURRENT_TIMESTAMP</code>.</li><li><code>PRIMARY KEY</code> (unique + not null) and <code>REFERENCES</code> (foreign key, next lessons).</li></ul>\n<p>A violation makes the statement fail with an error, such as <code>CHECK constraint failed</code>, and nothing is written. Constraints can also span columns: <code>UNIQUE (member_id, day)</code> or <code>CHECK (end_date &gt;= start_date)</code>.</p>\n<p>Validation in the app is for friendly messages; constraints in the database are the guarantee.</p>",
"ex": "CREATE TABLE classes (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE,\n  capacity INTEGER NOT NULL CHECK (capacity BETWEEN 1 AND 40),\n  level TEXT NOT NULL DEFAULT 'all' CHECK (level IN ('beginner', 'all', 'advanced'))\n);\nINSERT INTO classes (name, capacity) VALUES ('Spin', 20);\nINSERT INTO classes (name, capacity, level) VALUES ('Power yoga', 15, 'advanced');\nSELECT * FROM classes;\n-- This last statement fails on purpose (capacity is too big):\nINSERT INTO classes (name, capacity) VALUES ('Mega bootcamp', 100);",
"task": "<p>Create a table <code>bookings</code> with: <code>id</code> integer primary key; <code>member_id</code> integer not null; <code>class_day</code> text not null; <code>seats</code> integer not null with default 1, which must be between 1 and 4; and <code>status</code> text not null defaulting to <code>'booked'</code>, which must be <code>'booked'</code>, <code>'attended'</code> or <code>'no-show'</code>. A member can't book the same day twice: add <code>UNIQUE (member_id, class_day)</code>. Then insert a booking for member 1 on <code>2025-12-01</code> using the defaults.</p>",
"st": "CREATE TABLE bookings (\n  id INTEGER PRIMARY KEY,\n  member_id INTEGER NOT NULL,\n  class_day TEXT NOT NULL\n);",
"ck": "noresult\nquery: SELECT member_id, class_day, seats, status FROM bookings\nquery: SELECT name, \"notnull\", dflt_value FROM pragma_table_info('bookings') ORDER BY cid\nquery: SELECT COUNT(*) FROM pragma_index_list('bookings') WHERE \"unique\" = 1",
"h": "seats INTEGER NOT NULL DEFAULT 1 CHECK (seats BETWEEN 1 AND 4), status TEXT NOT NULL DEFAULT 'booked' CHECK (status IN ('booked', 'attended', 'no-show')), UNIQUE (member_id, class_day)",
"s": "CREATE TABLE bookings (\n  id INTEGER PRIMARY KEY,\n  member_id INTEGER NOT NULL,\n  class_day TEXT NOT NULL,\n  seats INTEGER NOT NULL DEFAULT 1 CHECK (seats BETWEEN 1 AND 4),\n  status TEXT NOT NULL DEFAULT 'booked' CHECK (status IN ('booked', 'attended', 'no-show')),\n  UNIQUE (member_id, class_day)\n);\nINSERT INTO bookings (member_id, class_day) VALUES (1, '2025-12-01');",
"deeper": "<p>UNIQUE constraints usually allow many NULLs (NULL isn't equal to NULL). PostgreSQL 15 added <code>UNIQUE NULLS NOT DISTINCT</code> to treat them as equal. If a value must be unique <em>and</em> present, combine <code>NOT NULL UNIQUE</code>.</p>\n<p>Name your constraints in production schemas (<code>CONSTRAINT seats_range CHECK (...)</code>) so error messages and later migrations can refer to them clearly.</p>\n<p>Constraints are also documentation: reading <code>CHECK (status IN (...))</code> tells every future developer the allowed values. Some teams use a lookup table with a foreign key instead, so values can be added without a schema change.</p>",
"terms": [
[
"constraint",
"A rule the database enforces on data."
],
[
"NOT NULL",
"Requires a value."
],
[
"UNIQUE",
"Forbids duplicate values."
],
[
"CHECK",
"Requires a condition to be true."
],
[
"DEFAULT",
"The value used when none is given."
]
],
"mistakes": [
"Relying only on app validation.",
"Forgetting NOT NULL on required columns.",
"UNIQUE on a column that must also be required, without NOT NULL."
],
"recap": [
"NOT NULL, UNIQUE, CHECK, DEFAULT, PRIMARY KEY, REFERENCES.",
"Violations reject the whole statement.",
"Multi-column UNIQUE and CHECK express business rules.",
"The database is the last line of defence."
],
"qs": [
{
"q": "What does this return?",
"w": "5 passes the CHECK.",
"p": 1,
"c": "CREATE TABLE t (n INTEGER CHECK (n > 0));\nINSERT INTO t VALUES (5);\nSELECT COUNT(*) FROM t;",
"a": "1"
},
{
"q": "What does this return?",
"w": "UNIQUE allows multiple NULLs.",
"p": 1,
"c": "CREATE TABLE t (code TEXT UNIQUE);\nINSERT INTO t VALUES (NULL), (NULL);\nSELECT COUNT(*) FROM t;",
"a": "2"
},
{
"q": "What does this return?",
"w": "The default fills in.",
"p": 1,
"c": "CREATE TABLE t (id INTEGER PRIMARY KEY, plan TEXT DEFAULT 'basic');\nINSERT INTO t (id) VALUES (1);\nSELECT plan FROM t;",
"a": "basic"
},
{
"q": "What happens when an INSERT violates a CHECK constraint?",
"w": "Constraints are enforced strictly.",
"o": [
"The statement fails and nothing is inserted",
"The row is inserted with NULL",
"The value is clamped to fit"
],
"a": 0
},
{
"q": "Which constraint forbids duplicate emails?",
"w": "UNIQUE (email).",
"o": [
"UNIQUE",
"CHECK",
"DEFAULT"
],
"a": 0
},
{
"q": "Which constraint requires a condition like qty > 0?",
"w": "CHECK (qty > 0).",
"a": "CHECK"
}
]
},
{
"t": "Inserting rows",
"m": 14,
"db": "shop",
"b": "<p><code>INSERT</code> adds rows:</p>\n<pre><code>INSERT INTO products (name, category, price, stock)\nVALUES ('Kettlebell', 'Gear', 45.0, 10);</code></pre>\n<ul><li>Always list the columns. It documents intent and keeps working if the table gains columns. Columns you leave out get their DEFAULT (or NULL).</li><li>Insert several rows at once: <code>VALUES (...), (...), (...)</code>. That's much faster than one statement per row.</li><li><code>INSERT INTO ... SELECT ...</code> copies the results of a query into a table, useful for archiving and building summary tables.</li><li>Text in single quotes; escape a quote by doubling it: <code>'Kenny''s gym'</code>.</li></ul>",
"ex": "INSERT INTO products (name, category, price, stock)\nVALUES ('Kettlebell', 'Gear', 45.0, 10),\n       ('Matcha', 'Drinks', 9.5, 40);\n\nINSERT INTO customers (name, email, city, joined)\nVALUES ('Mary O''Brien', 'mary@example.com', 'Dublin', '2025-12-28');\n\nSELECT id, name, price FROM products WHERE id > 12;\nSELECT id, name, city FROM customers WHERE id > 10;",
"task": "<p>Add a new order 19 for customer 10 (Barbara Liskov) dated <code>2025-12-28</code> with status <code>pending</code>, containing 2 notebooks (product 10) and 1 desk lamp (product 12) at their current catalog prices. Hint: insert the order, then insert the items with <code>INSERT ... SELECT</code> from <code>products</code> to copy the prices.</p>",
"st": "INSERT INTO orders (id, customer_id, ordered_at, status)\nVALUES (19, 10, '2025-12-28', 'pending');",
"ck": "noresult\nquery: SELECT * FROM orders WHERE id = 19\nquery: SELECT order_id, product_id, qty, unit_price FROM order_items WHERE order_id = 19 ORDER BY product_id",
"h": "INSERT INTO order_items (order_id, product_id, qty, unit_price) SELECT 19, id, CASE id WHEN 10 THEN 2 ELSE 1 END, price FROM products WHERE id IN (10, 12);",
"s": "INSERT INTO orders (id, customer_id, ordered_at, status)\nVALUES (19, 10, '2025-12-28', 'pending');\nINSERT INTO order_items (order_id, product_id, qty, unit_price)\nSELECT 19, id, CASE id WHEN 10 THEN 2 ELSE 1 END, price\nFROM products\nWHERE id IN (10, 12);",
"deeper": "<p>Copying the price into <code>order_items.unit_price</code> (rather than always reading <code>products.price</code>) is deliberate: the price paid is a historical fact that must not change when the catalog price changes later. Not every duplication is bad; this one records history.</p>\n<p>Bulk loading: for thousands of rows, multi-row VALUES inside one transaction is fast; for millions, use the database's bulk loader (PostgreSQL <code>COPY</code>, SQLite's <code>.import</code> in the shell, MySQL <code>LOAD DATA</code>), which can be orders of magnitude faster.</p>\n<p>Never build INSERT statements by pasting user input into SQL text. Applications pass values separately as <strong>parameters</strong> (<code>VALUES (?, ?)</code>), which prevents SQL injection, covered in Level 7.</p>",
"terms": [
[
"INSERT",
"Adds rows to a table."
],
[
"VALUES",
"The list of row values to insert."
],
[
"INSERT ... SELECT",
"Inserts the results of a query."
],
[
"escaping",
"Doubling a quote ('') to include it in text."
],
[
"bulk load",
"Fast loading of many rows."
]
],
"mistakes": [
"Leaving out the column list.",
"Inserting rows one by one in a loop.",
"Forgetting to double quotes inside text."
],
"recap": [
"INSERT INTO table (columns) VALUES (...), (...).",
"Omitted columns get defaults.",
"INSERT ... SELECT copies query results.",
"Use parameters in apps, never pasted text."
],
"qs": [
{
"q": "What does this return?",
"w": "stock has DEFAULT 0.",
"p": 1,
"c": "INSERT INTO products (name, category, price) VALUES ('Towel', 'Gear', 9.0);\nSELECT stock FROM products WHERE name = 'Towel';",
"a": "0"
},
{
"q": "What does this return?",
"w": "Two single quotes make one.",
"p": 1,
"c": "SELECT 'It''s here';",
"a": "It's here"
},
{
"q": "What does this return?",
"w": "13 + 2 new rows.",
"p": 1,
"c": "INSERT INTO products (name, category, price) VALUES ('A', 'X', 1), ('B', 'X', 2);\nSELECT COUNT(*) FROM products;",
"a": "15"
},
{
"q": "Why copy the price into order_items instead of reading products.price later?",
"w": "It records history.",
"o": [
"The price paid must not change when the catalog price changes",
"To save disk space",
"Because joins are slow"
],
"a": 0
},
{
"q": "Why list columns in an INSERT?",
"w": "Robust and readable.",
"o": [
"It documents intent and survives new columns being added",
"It's faster",
"SQL requires it"
],
"a": 0
},
{
"q": "Which statement inserts the results of a query?",
"w": "INSERT INTO archive SELECT * FROM orders WHERE ...",
"a": [
"INSERT INTO ... SELECT",
"INSERT SELECT",
"INSERT ... SELECT"
]
}
]
},
{
"t": "Updating rows",
"m": 14,
"db": "shop",
"b": "<p><code>UPDATE</code> changes existing rows:</p>\n<pre><code>UPDATE products\nSET price = 15.0, stock = stock + 20\nWHERE id = 2;</code></pre>\n<ul><li><code>SET</code> lists columns and their new values; expressions can use the old values (<code>stock + 20</code>).</li><li><strong>WHERE decides which rows change.</strong> Forget it and every row in the table is updated. That's one of the most common and painful mistakes in SQL.</li><li>A safe habit: write the WHERE as a <code>SELECT</code> first, check the rows it finds, then turn it into the UPDATE.</li><li>Updates can use subqueries: <code>SET stock = stock - (SELECT ...)</code> or <code>WHERE id IN (SELECT ...)</code>.</li></ul>",
"ex": "SELECT id, name, price FROM products WHERE category = 'Snacks';\n\nUPDATE products\nSET price = ROUND(price * 1.10, 2)\nWHERE category = 'Snacks';\n\nSELECT id, name, price FROM products WHERE category = 'Snacks';",
"task": "<p>Two updates: mark every <code>shipped</code> order placed before <code>2025-11-01</code> as <code>delivered</code>; and reduce each product's <code>stock</code> by the quantity in pending orders (orders with status <code>pending</code>), using a subquery.</p>",
"st": "UPDATE orders\nSET status = 'delivered';",
"ck": "noresult\nquery: SELECT id, status FROM orders ORDER BY id\nquery: SELECT id, stock FROM products ORDER BY id",
"h": "UPDATE orders SET status = 'delivered' WHERE status = 'shipped' AND ordered_at < '2025-11-01'; UPDATE products SET stock = stock - COALESCE((SELECT SUM(oi.qty) FROM order_items oi JOIN orders o ON o.id = oi.order_id WHERE o.status = 'pending' AND oi.product_id = products.id), 0);",
"s": "UPDATE orders\nSET status = 'delivered'\nWHERE status = 'shipped' AND ordered_at < '2025-11-01';\n\nUPDATE products\nSET stock = stock - COALESCE((SELECT SUM(oi.qty)\n                              FROM order_items AS oi\n                              JOIN orders AS o ON o.id = oi.order_id\n                              WHERE o.status = 'pending' AND oi.product_id = products.id), 0);",
"deeper": "<p>Without the COALESCE, products with no pending orders would get <code>stock - NULL</code>, which is NULL, wiping their stock (or failing the NOT NULL constraint). NULL arithmetic in UPDATEs is a classic data-destroying bug.</p>\n<p>PostgreSQL and SQLite (3.33+) also support <code>UPDATE ... FROM</code> to join other tables in an update: <code>UPDATE products SET stock = stock - t.qty FROM (SELECT ...) AS t WHERE t.product_id = products.id</code>, often clearer and faster than correlated subqueries.</p>\n<p>Many teams forbid running UPDATE or DELETE without WHERE in production consoles (MySQL has a <code>--safe-updates</code> mode). Running changes inside a transaction you can roll back (lesson 8) is the other safety net.</p>",
"terms": [
[
"UPDATE",
"Changes values in existing rows."
],
[
"SET",
"Lists columns and their new values."
],
[
"correlated update",
"An update whose new value comes from a subquery per row."
],
[
"UPDATE ... FROM",
"Updating using a join to another table."
]
],
"mistakes": [
"Forgetting WHERE and updating every row.",
"NULL from a subquery wiping out values (use COALESCE).",
"Not checking the affected rows with a SELECT first."
],
"recap": [
"UPDATE table SET col = value WHERE condition.",
"No WHERE = every row.",
"SELECT first, then UPDATE.",
"COALESCE subquery results that might be NULL."
],
"qs": [
{
"q": "What does this return?",
"w": "Dark chocolate had 0.",
"p": 1,
"c": "UPDATE products SET stock = stock + 5 WHERE id = 6;\nSELECT stock FROM products WHERE id = 6;",
"a": "5"
},
{
"q": "What does this return?",
"w": "No WHERE: every row changed.",
"p": 1,
"c": "UPDATE products SET price = 1;\nSELECT COUNT(*) FROM products WHERE price = 1;",
"a": "13"
},
{
"q": "What does this return?",
"w": "stock is NOT NULL, so the update is rejected.",
"c": "UPDATE products SET stock = stock - NULL WHERE id = 1;\nSELECT stock IS NULL FROM products WHERE id = 1;",
"o": [
"1",
"An error: NOT NULL constraint failed",
"0"
],
"a": 1
},
{
"q": "What's a safe habit before running an UPDATE?",
"w": "Check which rows will change.",
"o": [
"Run the WHERE clause as a SELECT first",
"Run it twice",
"Drop the table's constraints"
],
"a": 0
},
{
"q": "Can SET use a column's old value?",
"w": "The right side sees the row before the change.",
"o": [
"Yes, like stock = stock + 20",
"No"
],
"a": 0
},
{
"q": "What happens when UPDATE has no WHERE clause?",
"w": "Usually a disaster.",
"a": [
"every row is updated",
"all rows are updated",
"all rows change",
"every row changes"
]
}
]
},
{
"t": "Deleting rows",
"m": 12,
"db": "shop",
"b": "<p><code>DELETE FROM table WHERE condition</code> removes rows. Like UPDATE, <strong>no WHERE means every row</strong>.</p>\n<pre><code>DELETE FROM orders WHERE status = 'cancelled';</code></pre>\n<ul><li>Check first with <code>SELECT * ... WHERE</code> the same condition.</li><li>Related rows don't disappear by themselves: deleting an order leaves its <code>order_items</code> behind (orphans) unless a foreign key cascades (next lesson). Delete children first, or use cascades.</li><li><code>DELETE FROM t</code> empties a table; <code>DROP TABLE t</code> removes the table itself. PostgreSQL's <code>TRUNCATE</code> empties large tables instantly.</li></ul>\n<p>Many applications avoid real deletes for important data and use a <strong>soft delete</strong> instead: a <code>deleted_at</code> column set to a timestamp, filtered out of normal queries. That keeps history, allows undo and satisfies audits (Level 7).</p>",
"ex": "SELECT id, status FROM orders WHERE status = 'cancelled';\n\nDELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE status = 'cancelled');\nDELETE FROM orders WHERE status = 'cancelled';\n\nSELECT COUNT(*) AS orders FROM orders;\nSELECT COUNT(*) AS orphan_items FROM order_items WHERE order_id NOT IN (SELECT id FROM orders);",
"task": "<p>Clean up: delete all pending orders placed before <code>2025-12-01</code>, along with their order items (delete the items first). Leave everything else alone.</p>",
"st": "DELETE FROM orders\nWHERE status = 'pending';",
"ck": "noresult\nquery: SELECT id FROM orders ORDER BY id\nquery: SELECT order_id, product_id FROM order_items ORDER BY order_id, product_id",
"h": "DELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE status = 'pending' AND ordered_at < '2025-12-01'); then the same condition on orders.",
"s": "DELETE FROM order_items\nWHERE order_id IN (SELECT id FROM orders WHERE status = 'pending' AND ordered_at < '2025-12-01');\n\nDELETE FROM orders\nWHERE status = 'pending' AND ordered_at < '2025-12-01';",
"deeper": "<p>Deleting in the wrong order (parents first) leaves orphans if foreign keys aren't enforced, or fails with an error if they are. The safe order is children first, or let <code>ON DELETE CASCADE</code> handle it.</p>\n<p>Deleting many rows at once can lock tables and bloat logs. Large cleanups are usually done in batches (<code>DELETE ... WHERE id IN (SELECT id ... LIMIT 1000)</code> repeated) during quiet hours.</p>\n<p>Data protection laws like GDPR give people the right to have their data erased, so \"soft delete everything forever\" isn't always allowed either. Real systems combine soft deletes, retention periods and true erasure of personal data.</p>",
"terms": [
[
"DELETE",
"Removes rows from a table."
],
[
"orphan",
"A child row whose parent was deleted."
],
[
"soft delete",
"Marking rows as deleted instead of removing them."
],
[
"TRUNCATE",
"Instantly empties a table (PostgreSQL, MySQL)."
],
[
"DROP TABLE",
"Removes a table and all its data."
]
],
"mistakes": [
"DELETE without WHERE.",
"Deleting parents before children.",
"Hard-deleting data you'll need for history or audits."
],
"recap": [
"DELETE FROM table WHERE condition.",
"SELECT first; no WHERE deletes everything.",
"Children first (or cascades).",
"Consider soft deletes for important data."
],
"qs": [
{
"q": "What does this return?",
"w": "Dark chocolate is removed.",
"p": 1,
"c": "DELETE FROM products WHERE stock = 0;\nSELECT COUNT(*) FROM products;",
"a": "12"
},
{
"q": "What does this return?",
"w": "The item is left behind: an orphan.",
"p": 1,
"c": "DELETE FROM orders WHERE id = 4;\nSELECT COUNT(*) FROM order_items WHERE order_id = 4;",
"a": "1"
},
{
"q": "What does this return?",
"w": "No WHERE deletes every row.",
"p": 1,
"c": "DELETE FROM customers;\nSELECT COUNT(*) FROM customers;",
"a": "0"
},
{
"q": "Which removes a table entirely, structure and all?",
"w": "DELETE and TRUNCATE keep the empty table.",
"o": [
"DROP TABLE",
"DELETE FROM",
"TRUNCATE"
],
"a": 0
},
{
"q": "What's marking rows as deleted instead of removing them called?",
"w": "Usually a deleted_at timestamp.",
"a": [
"soft delete",
"a soft delete",
"soft deletion"
]
},
{
"q": "Which should you delete first?",
"w": "Otherwise you get orphans or errors.",
"o": [
"The child rows (order_items)",
"The parent rows (orders)"
],
"a": 0
}
]
},
{
"t": "Foreign keys and cascades",
"m": 16,
"db": "school",
"b": "<p>A <strong>foreign key constraint</strong> makes the database enforce relationships:</p>\n<pre><code>CREATE TABLE assignments (\n  id INTEGER PRIMARY KEY,\n  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,\n  title TEXT NOT NULL\n);</code></pre>\n<ul><li>Inserting an assignment for a course that doesn't exist fails: no orphans can be created.</li><li><code>ON DELETE</code> decides what happens to children when a parent is deleted: <code>CASCADE</code> (delete them too), <code>SET NULL</code> (clear the reference), <code>RESTRICT</code>/<code>NO ACTION</code> (refuse the delete; the default).</li><li><code>ON UPDATE CASCADE</code> follows primary key changes (rarely needed with surrogate ids).</li></ul>\n<p>SQLite only enforces foreign keys after <code>PRAGMA foreign_keys = ON;</code> (once per connection, for backwards compatibility). PostgreSQL and MySQL's InnoDB always enforce them.</p>\n<p>Choose deliberately: cascading deletes are convenient for owned data (an order's items), dangerous for shared data (deleting a customer shouldn't silently delete their invoices; restrict instead).</p>",
"ex": "PRAGMA foreign_keys = ON;\nCREATE TABLE assignments (\n  id INTEGER PRIMARY KEY,\n  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,\n  title TEXT NOT NULL\n);\nINSERT INTO assignments (course_id, title) VALUES (1, 'Lab 1'), (1, 'Lab 2'), (3, 'Problem set 1');\nSELECT * FROM assignments;\nDELETE FROM courses WHERE id = 7;\n-- This last statement fails on purpose (there's no course 99):\nINSERT INTO assignments (course_id, title) VALUES (99, 'Ghost');",
"task": "<p>With foreign keys on, create <code>office_hours</code>: <code>id</code> integer primary key; <code>teacher_id</code> integer, referencing <code>teachers(id)</code> with <code>ON DELETE SET NULL</code>; <code>day</code> text not null. Insert office hours for teacher 4 on <code>Mon</code> and <code>Wed</code>. Then Ms. Patel (teacher 4) leaves: first set <code>teacher_id</code> to NULL on her courses, then delete her from <code>teachers</code>. Her office hours should remain, with <code>teacher_id</code> NULL.</p>",
"st": "PRAGMA foreign_keys = ON;\nCREATE TABLE office_hours (\n  id INTEGER PRIMARY KEY,\n  teacher_id INTEGER,\n  day TEXT NOT NULL\n);",
"ck": "noresult\nquery: SELECT teacher_id, day FROM office_hours ORDER BY day\nquery: SELECT COUNT(*) FROM teachers",
"h": "teacher_id INTEGER REFERENCES teachers(id) ON DELETE SET NULL; INSERT the two rows; UPDATE courses SET teacher_id = NULL WHERE teacher_id = 4; DELETE FROM teachers WHERE id = 4;",
"s": "PRAGMA foreign_keys = ON;\nCREATE TABLE office_hours (\n  id INTEGER PRIMARY KEY,\n  teacher_id INTEGER REFERENCES teachers(id) ON DELETE SET NULL,\n  day TEXT NOT NULL\n);\nINSERT INTO office_hours (teacher_id, day) VALUES (4, 'Mon'), (4, 'Wed');\nUPDATE courses SET teacher_id = NULL WHERE teacher_id = 4;\nDELETE FROM teachers WHERE id = 4;",
"deeper": "<p>Why did you have to update <code>courses</code> first? Because <code>courses.teacher_id</code> also references teachers, with the default <code>NO ACTION</code>: with foreign keys enforced, deleting a teacher who still teaches a course is refused. Every relationship needs its own decision.</p>\n<p>Foreign keys need indexes on the child column (<code>office_hours(teacher_id)</code>) to stay fast: each parent delete or update must look up its children. PostgreSQL doesn't create these automatically, and missing FK indexes are a common cause of slow deletes.</p>\n<p>Some large-scale systems (and many microservice architectures) skip database foreign keys and enforce relationships in application code, trading safety for flexibility in sharding and deployment. For most apps, database-enforced keys are the right default.</p>",
"terms": [
[
"foreign key constraint",
"Enforces that a reference points to an existing row."
],
[
"ON DELETE CASCADE",
"Deletes child rows with the parent."
],
[
"ON DELETE SET NULL",
"Clears the child's reference when the parent is deleted."
],
[
"RESTRICT / NO ACTION",
"Refuses to delete a parent that still has children."
],
[
"referential integrity",
"Every reference points to a real row."
]
],
"mistakes": [
"Forgetting PRAGMA foreign_keys = ON in SQLite.",
"Cascading deletes on shared or financial data.",
"No index on the foreign key column."
],
"recap": [
"REFERENCES parent(id) enforces relationships.",
"ON DELETE: CASCADE, SET NULL or RESTRICT.",
"SQLite needs PRAGMA foreign_keys = ON.",
"Decide each relationship's delete behaviour deliberately."
],
"qs": [
{
"q": "What does this return?",
"w": "The cascade removed both children.",
"p": 1,
"c": "PRAGMA foreign_keys = ON;\nCREATE TABLE a (id INTEGER PRIMARY KEY);\nCREATE TABLE b (a_id INTEGER REFERENCES a(id) ON DELETE CASCADE);\nINSERT INTO a VALUES (1);\nINSERT INTO b VALUES (1), (1);\nDELETE FROM a;\nSELECT COUNT(*) FROM b;",
"a": "0"
},
{
"q": "What does this return?",
"w": "Without the PRAGMA, SQLite doesn't enforce the key.",
"p": 1,
"c": "CREATE TABLE a (id INTEGER PRIMARY KEY);\nCREATE TABLE b (a_id INTEGER REFERENCES a(id));\nINSERT INTO b VALUES (42);\nSELECT COUNT(*) FROM b;",
"a": "1"
},
{
"q": "Which ON DELETE option keeps the child but clears its reference?",
"w": "The child stays, pointing at nothing.",
"o": [
"SET NULL",
"CASCADE",
"RESTRICT"
],
"a": 0
},
{
"q": "What is the default ON DELETE behaviour?",
"w": "Deletes are refused when enforced.",
"o": [
"NO ACTION (refuse while children exist)",
"CASCADE",
"SET NULL"
],
"a": 0
},
{
"q": "What does SQLite need before it enforces foreign keys?",
"w": "Once per connection.",
"a": [
"PRAGMA foreign_keys = ON",
"PRAGMA foreign_keys = ON;",
"PRAGMA foreign_keys=ON"
]
},
{
"q": "What's the property that every reference points to a real row called?",
"w": "Foreign keys guarantee it.",
"a": "referential integrity"
}
]
},
{
"t": "Changing tables: ALTER and migrations",
"m": 14,
"db": "gym",
"b": "<p>Schemas evolve. <code>ALTER TABLE</code> changes an existing table:</p>\n<pre><code>ALTER TABLE members ADD COLUMN email TEXT;\nALTER TABLE members RENAME COLUMN plan TO membership;\nALTER TABLE members RENAME TO gym_members;\nALTER TABLE members DROP COLUMN email;     -- SQLite 3.35+</code></pre>\n<p>SQLite's ALTER is limited (no changing a column's type or adding constraints to existing columns); the standard workaround is the \"12-step\" rebuild: create a new table with the right design, copy the data, drop the old table, rename the new one. PostgreSQL can do almost anything with ALTER (<code>ALTER COLUMN ... TYPE</code>, <code>ADD CONSTRAINT</code>, <code>SET NOT NULL</code>).</p>\n<p>Real projects record every schema change as a numbered <strong>migration</strong> file (<code>0007_add_member_email.sql</code>) kept in Git and applied in order by a tool (Prisma, Rails, Django, Flyway, sqitch). That way every developer's database and production all reach the same schema reproducibly.</p>",
"ex": "ALTER TABLE members ADD COLUMN email TEXT;\nUPDATE members SET email = LOWER(name) || '@gym.example';\nALTER TABLE members RENAME COLUMN plan TO membership;\nSELECT id, name, membership, email FROM members LIMIT 3;\n\nCREATE TABLE workout_types (name TEXT PRIMARY KEY, intensity INTEGER NOT NULL);\nINSERT INTO workout_types SELECT DISTINCT type, CASE type WHEN 'hiit' THEN 3 WHEN 'strength' THEN 2 ELSE 1 END FROM workouts;\nSELECT * FROM workout_types ORDER BY intensity DESC, name;",
"task": "<p>Write a migration for the gym: add a column <code>rpe</code> (integer, rate of perceived exertion) to <code>workouts</code>; set it to 8 for strength and hiit workouts and 5 for all others; then rename the column <code>minutes</code> to <code>duration_min</code>.</p>",
"st": "ALTER TABLE workouts ADD COLUMN rpe INTEGER;",
"ck": "noresult\nquery: SELECT id, type, duration_min, rpe FROM workouts ORDER BY id",
"h": "UPDATE workouts SET rpe = CASE WHEN type IN ('strength', 'hiit') THEN 8 ELSE 5 END; ALTER TABLE workouts RENAME COLUMN minutes TO duration_min;",
"s": "ALTER TABLE workouts ADD COLUMN rpe INTEGER;\nUPDATE workouts SET rpe = CASE WHEN type IN ('strength', 'hiit') THEN 8 ELSE 5 END;\nALTER TABLE workouts RENAME COLUMN minutes TO duration_min;",
"deeper": "<p>Changing a busy production database safely is a craft. Renaming a column breaks every running copy of the old app code at once, so teams use <strong>expand and contract</strong>: add the new column, write to both, backfill, switch reads, and only later drop the old one. Each step is backward compatible.</p>\n<p>Some ALTERs rewrite or lock the whole table (adding a column with a volatile default in old PostgreSQL versions, changing types). On large tables that can mean minutes of downtime; tools like gh-ost and pg-online-schema-change exist for this.</p>\n<p>Migrations should be reviewed like code, tested on a copy of production data, and paired with a plan to roll back. \"Dropping a column is forever\" is a good rule to remember.</p>",
"terms": [
[
"ALTER TABLE",
"Changes an existing table's structure."
],
[
"migration",
"A versioned, ordered schema change script."
],
[
"backfill",
"Filling a new column with values for existing rows."
],
[
"expand and contract",
"Changing schemas in backward-compatible steps."
]
],
"mistakes": [
"Editing production schemas by hand without a migration file.",
"Renaming columns that running code still uses.",
"Adding a NOT NULL column without a default on a table with rows."
],
"recap": [
"ALTER TABLE ADD / RENAME / DROP COLUMN, RENAME TO.",
"SQLite rebuilds tables for bigger changes.",
"Track every change as a migration in Git.",
"Change live schemas in backward-compatible steps."
],
"qs": [
{
"q": "What does this return?",
"w": "New columns start as NULL.",
"p": 1,
"c": "ALTER TABLE members ADD COLUMN phone TEXT;\nSELECT COUNT(phone) FROM members;",
"a": "0"
},
{
"q": "What does this return?",
"w": "Existing rows get the default.",
"p": 1,
"c": "ALTER TABLE members ADD COLUMN active INTEGER NOT NULL DEFAULT 1;\nSELECT SUM(active) FROM members;",
"a": "8"
},
{
"q": "What does this return?",
"w": "The data moves with the table.",
"p": 1,
"c": "ALTER TABLE lifts RENAME TO sets_log;\nSELECT COUNT(*) FROM sets_log;",
"a": "19"
},
{
"q": "What's a versioned, ordered schema change script called?",
"w": "Kept in Git and applied in order.",
"a": [
"migration",
"a migration",
"schema migration"
]
},
{
"q": "Why not simply rename a column on a busy production database?",
"w": "Use expand and contract.",
"o": [
"Running code using the old name breaks immediately",
"SQL doesn't allow renames",
"It deletes the data"
],
"a": 0
},
{
"q": "Which can SQLite NOT do with ALTER TABLE?",
"w": "Rebuild the table instead.",
"o": [
"Change a column's type",
"Add a column",
"Rename a table"
],
"a": 0
}
]
},
{
"t": "Transactions",
"m": 16,
"db": "shop",
"b": "<p>A <strong>transaction</strong> groups statements into one all-or-nothing unit. The classic example: moving stock between warehouses, or money between accounts. If anything fails halfway, nothing should be applied.</p>\n<pre><code>BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;      -- make it permanent\n-- or ROLLBACK;  -- undo everything since BEGIN</code></pre>\n<p>Transactions guarantee <strong>ACID</strong> properties:</p>\n<ul><li><strong>Atomicity</strong>: all or nothing.</li><li><strong>Consistency</strong>: constraints hold before and after.</li><li><strong>Isolation</strong>: concurrent transactions don't see each other's half-done work.</li><li><strong>Durability</strong>: once committed, it survives crashes.</li></ul>\n<p>Every statement runs in a transaction anyway (autocommit); explicit BEGIN/COMMIT groups several. Transactions also make bulk inserts much faster, since the database commits to disk once instead of per row.</p>",
"ex": "BEGIN;\nUPDATE products SET stock = stock - 5 WHERE id = 1;\nINSERT INTO orders (id, customer_id, ordered_at, status) VALUES (20, 2, '2025-12-29', 'pending');\nSELECT stock FROM products WHERE id = 1;\nROLLBACK;\nSELECT stock FROM products WHERE id = 1;\nSELECT COUNT(*) AS order_20 FROM orders WHERE id = 20;",
"task": "<p>Inside one transaction, record a sale: create order 21 for customer 5 on <code>2025-12-30</code> (status <code>pending</code>), add an order item for 3 trail mixes (product 5) at its catalog price, and reduce product 5's stock by 3. Commit it.</p>",
"st": "INSERT INTO orders (id, customer_id, ordered_at, status) VALUES (21, 5, '2025-12-30', 'pending');",
"ck": "noresult\nmust: \\bbegin\\b | Wrap the statements in BEGIN ... COMMIT.\nmust: \\bcommit\\b | Finish with COMMIT.\nquery: SELECT * FROM orders WHERE id = 21\nquery: SELECT order_id, product_id, qty, unit_price FROM order_items WHERE order_id = 21\nquery: SELECT stock FROM products WHERE id = 5",
"h": "BEGIN; INSERT INTO orders ...; INSERT INTO order_items (order_id, product_id, qty, unit_price) SELECT 21, id, 3, price FROM products WHERE id = 5; UPDATE products SET stock = stock - 3 WHERE id = 5; COMMIT;",
"s": "BEGIN;\nINSERT INTO orders (id, customer_id, ordered_at, status) VALUES (21, 5, '2025-12-30', 'pending');\nINSERT INTO order_items (order_id, product_id, qty, unit_price)\nSELECT 21, id, 3, price FROM products WHERE id = 5;\nUPDATE products SET stock = stock - 3 WHERE id = 5;\nCOMMIT;",
"deeper": "<p><strong>Isolation levels</strong> trade correctness for concurrency: READ UNCOMMITTED, READ COMMITTED (PostgreSQL's default), REPEATABLE READ (MySQL's default) and SERIALIZABLE (SQLite's behaviour, since it allows one writer at a time). Lower levels permit anomalies like non-repeatable reads and lost updates; Level 6 explores them.</p>\n<p><strong>Savepoints</strong> roll back part of a transaction: <code>SAVEPOINT s1; ... ROLLBACK TO s1;</code>. Applications use them for nested operations.</p>\n<p>Keep transactions short. A transaction left open (say, while waiting for a user to click) holds locks and blocks other writers. Do slow work first, then open the transaction, write, and commit.</p>",
"terms": [
[
"transaction",
"A group of statements applied all together or not at all."
],
[
"COMMIT",
"Makes a transaction's changes permanent."
],
[
"ROLLBACK",
"Undoes all changes since BEGIN."
],
[
"ACID",
"Atomicity, Consistency, Isolation, Durability."
],
[
"autocommit",
"Each statement committed on its own."
],
[
"savepoint",
"A point inside a transaction you can roll back to."
]
],
"mistakes": [
"Running related changes without a transaction.",
"Leaving transactions open for a long time.",
"Forgetting COMMIT, so the changes are lost when the connection closes."
],
"recap": [
"BEGIN ... COMMIT groups changes; ROLLBACK undoes them.",
"ACID: all-or-nothing, consistent, isolated, durable.",
"Transactions speed up bulk writes.",
"Keep them short."
],
"qs": [
{
"q": "What does this return?",
"w": "ROLLBACK undid the delete.",
"p": 1,
"c": "BEGIN;\nDELETE FROM products;\nROLLBACK;\nSELECT COUNT(*) FROM products;",
"a": "13"
},
{
"q": "What does this return?",
"w": "COMMIT made it permanent.",
"p": 1,
"c": "BEGIN;\nUPDATE products SET stock = 1 WHERE id = 1;\nCOMMIT;\nSELECT stock FROM products WHERE id = 1;",
"a": "1"
},
{
"q": "What does the A in ACID stand for?",
"w": "All or nothing.",
"o": [
"Atomicity",
"Accuracy",
"Availability"
],
"a": 0
},
{
"q": "Which statement undoes everything since BEGIN?",
"w": "COMMIT keeps it.",
"a": "ROLLBACK"
},
{
"q": "What does this return?",
"w": "The savepoint undid only the delete.",
"p": 1,
"c": "BEGIN;\nINSERT INTO customers (name, joined) VALUES ('Temp', '2025-12-31');\nSAVEPOINT s1;\nDELETE FROM customers;\nROLLBACK TO s1;\nCOMMIT;\nSELECT COUNT(*) FROM customers;",
"a": "11"
},
{
"q": "Why keep transactions short?",
"w": "Write, then commit promptly.",
"o": [
"Open transactions hold locks and block others",
"Long transactions are rejected",
"They use more disk"
],
"a": 0
}
]
},
{
"t": "Upserts and RETURNING",
"m": 14,
"db": "gym",
"b": "<p>An <strong>upsert</strong> inserts a row, or updates it if it already exists, in one atomic statement. In SQLite and PostgreSQL:</p>\n<pre><code>INSERT INTO personal_bests (member_id, exercise, weight)\nVALUES (1, 'squat', 245)\nON CONFLICT (member_id, exercise)\nDO UPDATE SET weight = MAX(weight, excluded.weight);</code></pre>\n<ul><li><code>ON CONFLICT (columns)</code> names the unique constraint that might be violated.</li><li><code>excluded</code> refers to the row you tried to insert.</li><li><code>DO NOTHING</code> simply skips duplicates.</li></ul>\n<p>MySQL writes <code>ON DUPLICATE KEY UPDATE</code>; SQL Server and the standard use <code>MERGE</code>.</p>\n<p><code>RETURNING</code> (SQLite 3.35+, PostgreSQL, not MySQL) makes INSERT, UPDATE and DELETE return the affected rows, so an app gets new ids or changed values without a second query:</p>\n<pre><code>INSERT INTO members (name, plan, joined) VALUES ('Zoe', 'basic', '2025-12-01') RETURNING id;</code></pre>",
"ex": "CREATE TABLE personal_bests (\n  member_id INTEGER NOT NULL,\n  exercise TEXT NOT NULL,\n  weight INTEGER NOT NULL,\n  PRIMARY KEY (member_id, exercise)\n);\nINSERT INTO personal_bests VALUES (1, 'squat', 235);\nINSERT INTO personal_bests VALUES (1, 'squat', 245)\nON CONFLICT (member_id, exercise) DO UPDATE SET weight = MAX(weight, excluded.weight);\nINSERT INTO personal_bests VALUES (1, 'squat', 200)\nON CONFLICT (member_id, exercise) DO UPDATE SET weight = MAX(weight, excluded.weight);\nSELECT * FROM personal_bests;\n\nINSERT INTO members (name, plan, joined) VALUES ('Zoe', 'basic', '2025-12-01') RETURNING id, name;",
"task": "<p>Create <code>personal_bests</code> (member_id, exercise, weight, primary key on member_id and exercise), then fill it from <code>lifts</code> with one upsert-based statement: <code>INSERT ... SELECT</code> every lift's member (via <code>workouts</code>), exercise and weight, keeping the <strong>highest</strong> weight on conflict. Hint: SQLite requires a <code>WHERE true</code> after the SELECT's FROM/JOIN before <code>ON CONFLICT</code>.</p>",
"st": "CREATE TABLE personal_bests (\n  member_id INTEGER NOT NULL,\n  exercise TEXT NOT NULL,\n  weight INTEGER NOT NULL,\n  PRIMARY KEY (member_id, exercise)\n);",
"ck": "noresult\nmust: on\\s+conflict | Use ON CONFLICT.\nquery: SELECT member_id, exercise, weight FROM personal_bests ORDER BY member_id, exercise",
"h": "INSERT INTO personal_bests (member_id, exercise, weight) SELECT w.member_id, l.exercise, l.weight FROM lifts l JOIN workouts w ON w.id = l.workout_id WHERE true ON CONFLICT (member_id, exercise) DO UPDATE SET weight = MAX(weight, excluded.weight);",
"s": "CREATE TABLE personal_bests (\n  member_id INTEGER NOT NULL,\n  exercise TEXT NOT NULL,\n  weight INTEGER NOT NULL,\n  PRIMARY KEY (member_id, exercise)\n);\nINSERT INTO personal_bests (member_id, exercise, weight)\nSELECT w.member_id, l.exercise, l.weight\nFROM lifts AS l\nJOIN workouts AS w ON w.id = l.workout_id\nWHERE true\nON CONFLICT (member_id, exercise) DO UPDATE SET weight = MAX(weight, excluded.weight);",
"deeper": "<p>Without upsert, apps do \"SELECT, then INSERT or UPDATE\", which has a <strong>race condition</strong>: two requests can both see \"not there\" and both insert (one then fails or, worse, creates a duplicate if there's no constraint). Upsert is atomic: the database resolves the conflict safely.</p>\n<p>The <code>WHERE true</code> oddity exists because SQLite's parser can't tell whether <code>ON</code> after a join belongs to the join or to <code>ON CONFLICT</code>. PostgreSQL doesn't need it.</p>\n<p>The older SQLite syntax <code>INSERT OR REPLACE</code> deletes the old row and inserts a new one, which fires delete triggers and cascades and resets columns you didn't mention. Prefer <code>ON CONFLICT DO UPDATE</code>.</p>",
"terms": [
[
"upsert",
"Insert, or update if the row already exists."
],
[
"ON CONFLICT",
"The clause handling unique-constraint conflicts."
],
[
"excluded",
"The row that was proposed for insertion."
],
[
"RETURNING",
"Returns rows affected by INSERT, UPDATE or DELETE."
],
[
"race condition",
"A bug where the outcome depends on timing between concurrent requests."
]
],
"mistakes": [
"Check-then-insert in app code instead of an upsert.",
"ON CONFLICT on columns without a unique constraint (error).",
"Using INSERT OR REPLACE and losing unmentioned column values."
],
"recap": [
"INSERT ... ON CONFLICT (...) DO UPDATE / DO NOTHING.",
"excluded.col is the attempted value.",
"Upserts are atomic: no race conditions.",
"RETURNING hands back new ids and values."
],
"qs": [
{
"q": "What does this return?",
"w": "1 + 5.",
"p": 1,
"c": "CREATE TABLE t (k TEXT PRIMARY KEY, n INTEGER);\nINSERT INTO t VALUES ('a', 1);\nINSERT INTO t VALUES ('a', 5) ON CONFLICT (k) DO UPDATE SET n = n + excluded.n;\nSELECT n FROM t;",
"a": "6"
},
{
"q": "What does this return?",
"w": "The duplicate is skipped; 'b' is inserted.",
"p": 1,
"c": "CREATE TABLE t (k TEXT PRIMARY KEY);\nINSERT INTO t VALUES ('a');\nINSERT INTO t VALUES ('a'), ('b') ON CONFLICT DO NOTHING;\nSELECT COUNT(*) FROM t;",
"a": "2"
},
{
"q": "What does this return?",
"w": "RETURNING shows the deleted rows.",
"c": "DELETE FROM lifts WHERE weight > 300 RETURNING weight;",
"o": [
"315 and 325 (two rows)",
"2",
"Nothing"
],
"a": 0
},
{
"q": "In ON CONFLICT DO UPDATE, what does excluded refer to?",
"w": "excluded.weight is the new value.",
"o": [
"The row you tried to insert",
"The existing row",
"Rows excluded by WHERE"
],
"a": 0
},
{
"q": "Which database lacks RETURNING?",
"w": "MySQL has no RETURNING clause (MariaDB does).",
"o": [
"MySQL",
"PostgreSQL",
"SQLite"
],
"a": 0
},
{
"q": "What's the problem with \"SELECT, then INSERT if missing\" in app code?",
"w": "Two requests can both insert.",
"a": [
"race condition",
"a race condition"
]
}
]
},
{
"t": "Normalisation",
"m": 18,
"db": "shop",
"b": "<p><strong>Normalisation</strong> is a set of rules for designing tables so each fact is stored once. The first three normal forms cover almost everything you need:</p>\n<ul><li><strong>1NF</strong>: every column holds a single value. No lists in a column (<code>tags = 'red,blue'</code>), no repeating columns (<code>phone1, phone2, phone3</code>). Use a separate table instead.</li><li><strong>2NF</strong>: every non-key column depends on the <em>whole</em> key. In <code>order_items(order_id, product_id, qty, product_name)</code>, product_name depends only on product_id, so it belongs in <code>products</code>.</li><li><strong>3NF</strong>: non-key columns depend <em>only</em> on the key, not on other non-key columns. In <code>customers(id, zip, city)</code>, city depends on zip; strictly, it belongs in a zip table.</li></ul>\n<p>The mnemonic: every column depends on \"the key, the whole key, and nothing but the key\".</p>\n<p>Normalising removes update anomalies and duplication. Practical designs sometimes stop short of strict 3NF (keeping city with the address is normal) or denormalise on purpose for speed or history (like <code>unit_price</code> on order lines). Know the rules so you break them deliberately.</p>",
"ex": "CREATE TABLE messy_orders (\n  order_id INTEGER, customer_name TEXT, customer_email TEXT, products TEXT\n);\nINSERT INTO messy_orders VALUES\n  (1, 'Ada Lovelace', 'ada@example.com', 'Green tea, Protein bar'),\n  (3, 'Ada Lovelace', 'ada@old-email.com', 'Water bottle, Green tea');\nSELECT * FROM messy_orders;\nSELECT customer_name, COUNT(DISTINCT customer_email) AS emails_for_one_person FROM messy_orders GROUP BY customer_name;",
"task": "<p>Normalise this tags design. The table <code>product_tags_raw(product_id, tags)</code> stores comma-separated tags. Create <code>tags(id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL)</code> and <code>product_tags(product_id, tag_id, PRIMARY KEY (product_id, tag_id))</code>, then fill both from the raw data (the starter shows how to split the text with a recursive CTE).</p>",
"st": "CREATE TABLE product_tags_raw (product_id INTEGER, tags TEXT);\nINSERT INTO product_tags_raw VALUES (1, 'organic,vegan'), (3, 'vegan'), (4, 'protein,vegan'), (5, 'protein');\n\n-- This CTE splits the tags into one row per (product_id, tag):\nWITH RECURSIVE split(product_id, tag, rest) AS (\n  SELECT product_id, '', tags || ',' FROM product_tags_raw\n  UNION ALL\n  SELECT product_id, SUBSTR(rest, 1, INSTR(rest, ',') - 1), SUBSTR(rest, INSTR(rest, ',') + 1)\n  FROM split WHERE rest <> ''\n)\nSELECT product_id, tag FROM split WHERE tag <> '';",
"ck": "noresult\nquery: SELECT name FROM tags ORDER BY name\nquery: SELECT pt.product_id, t.name FROM product_tags pt JOIN tags t ON t.id = pt.tag_id ORDER BY pt.product_id, t.name",
"h": "CREATE TABLE tags (...); CREATE TABLE product_tags (...); then INSERT INTO tags (name) SELECT DISTINCT tag FROM split ...; INSERT INTO product_tags SELECT s.product_id, t.id FROM split s JOIN tags t ON t.name = s.tag. Each INSERT needs the WITH clause in front of its SELECT.",
"s": "CREATE TABLE product_tags_raw (product_id INTEGER, tags TEXT);\nINSERT INTO product_tags_raw VALUES (1, 'organic,vegan'), (3, 'vegan'), (4, 'protein,vegan'), (5, 'protein');\nCREATE TABLE tags (id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL);\nCREATE TABLE product_tags (product_id INTEGER, tag_id INTEGER, PRIMARY KEY (product_id, tag_id));\n\nINSERT INTO tags (name)\nWITH RECURSIVE split(product_id, tag, rest) AS (\n  SELECT product_id, '', tags || ',' FROM product_tags_raw\n  UNION ALL\n  SELECT product_id, SUBSTR(rest, 1, INSTR(rest, ',') - 1), SUBSTR(rest, INSTR(rest, ',') + 1)\n  FROM split WHERE rest <> ''\n)\nSELECT DISTINCT tag FROM split WHERE tag <> '';\n\nINSERT INTO product_tags (product_id, tag_id)\nWITH RECURSIVE split(product_id, tag, rest) AS (\n  SELECT product_id, '', tags || ',' FROM product_tags_raw\n  UNION ALL\n  SELECT product_id, SUBSTR(rest, 1, INSTR(rest, ',') - 1), SUBSTR(rest, INSTR(rest, ',') + 1)\n  FROM split WHERE rest <> ''\n)\nSELECT s.product_id, t.id FROM split AS s JOIN tags AS t ON t.name = s.tag WHERE s.tag <> '';",
"deeper": "<p>Beyond 3NF there's Boyce-Codd normal form (BCNF), 4NF and 5NF, dealing with rarer multi-valued and join dependencies. In practice, a 3NF design that you understand is the goal for transactional (OLTP) databases.</p>\n<p>Analytical (OLAP) databases deliberately denormalise into <strong>star schemas</strong>: a central fact table (sales) with denormalised dimension tables (product, date, store), optimised for fast aggregation rather than updates. You'll see them in Level 7.</p>\n<p>PostgreSQL arrays and JSON columns blur 1NF: <code>tags TEXT[]</code> can be queried and indexed well. They're fine for data you read as a unit; for data you filter, join and constrain, separate tables still win.</p>",
"terms": [
[
"1NF",
"One value per column; no repeating groups."
],
[
"2NF",
"Non-key columns depend on the whole key."
],
[
"3NF",
"Non-key columns depend only on the key."
],
[
"update anomaly",
"Inconsistency from updating one copy of duplicated data."
],
[
"denormalisation",
"Deliberately duplicating data for speed or history."
]
],
"mistakes": [
"Comma-separated lists in a column.",
"Repeating columns like phone1, phone2, phone3.",
"Copying descriptive data (product names) into transaction tables."
],
"recap": [
"\"The key, the whole key, and nothing but the key.\"",
"1NF: atomic values; 2NF: whole key; 3NF: only the key.",
"Normalise for correctness; denormalise deliberately.",
"Many-to-many data goes in a junction table."
],
"qs": [
{
"q": "Which normal form forbids comma-separated lists in a column?",
"w": "One value per column.",
"o": [
"1NF",
"2NF",
"3NF"
],
"a": 0
},
{
"q": "order_items(order_id, product_id, qty, product_name): which normal form does product_name break?",
"w": "It depends on only part of the key.",
"o": [
"2NF",
"1NF",
"3NF"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Categories could become their own table.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT DISTINCT category FROM products);",
"a": "5"
},
{
"q": "What's the mnemonic for normalisation?",
"w": "Each part matches a normal form.",
"o": [
"The key, the whole key, and nothing but the key",
"One table per entity, one entity per table",
"Keys first, values later"
],
"a": 0
},
{
"q": "What's deliberately duplicating data for speed or history called?",
"w": "Done knowingly, it's a valid trade-off.",
"a": [
"denormalisation",
"denormalization"
]
},
{
"q": "What's an inconsistency caused by changing one copy of duplicated data called?",
"w": "Normalisation prevents it.",
"a": [
"update anomaly",
"an update anomaly"
]
}
]
},
{
"t": "Views",
"m": 12,
"db": "shop",
"b": "<p>A <strong>view</strong> is a saved query that behaves like a table:</p>\n<pre><code>CREATE VIEW order_totals AS\nSELECT o.id AS order_id, o.customer_id, o.ordered_at, o.status,\n       SUM(oi.qty * oi.unit_price) AS total\nFROM orders AS o\nJOIN order_items AS oi ON oi.order_id = o.id\nGROUP BY o.id;</code></pre>\n<p>Now <code>SELECT * FROM order_totals WHERE total &gt; 50</code> works like any table. A view stores no data; the query runs each time, so it's always current.</p>\n<ul><li>Views give complex logic a name and a single definition: change the definition once and every query using it follows.</li><li>They can hide columns or rows for security (a view without salaries for most staff).</li><li><strong>Materialised views</strong> (PostgreSQL) store the result and refresh on demand, trading freshness for speed.</li></ul>",
"ex": "CREATE VIEW order_totals AS\nSELECT o.id AS order_id, o.customer_id, o.ordered_at, o.status,\n       SUM(oi.qty * oi.unit_price) AS total\nFROM orders AS o\nJOIN order_items AS oi ON oi.order_id = o.id\nGROUP BY o.id;\n\nSELECT order_id, ROUND(total, 2) AS total FROM order_totals WHERE total > 50 ORDER BY total DESC;\n\nSELECT c.name, ROUND(SUM(t.total), 2) AS spent\nFROM order_totals AS t JOIN customers AS c ON c.id = t.customer_id\nGROUP BY c.id ORDER BY spent DESC LIMIT 3;",
"task": "<p>Create a view <code>product_sales</code> with one row per product (including never-sold ones): <code>product_id</code>, <code>name</code>, <code>category</code>, <code>units</code> (total sold, 0 if none) and <code>revenue</code> (rounded to 2 decimals, 0 if none), counting only non-cancelled orders. Then select everything from it, highest revenue first, then name.</p>",
"st": "CREATE VIEW product_sales AS\nSELECT p.id AS product_id, p.name\nFROM products AS p;\n\nSELECT * FROM product_sales;",
"ck": "result\nquery: SELECT product_id, units, revenue FROM product_sales ORDER BY product_id",
"h": "LEFT JOIN order_items oi ON oi.product_id = p.id LEFT JOIN orders o ON o.id = oi.order_id AND o.status <> 'cancelled', and only count lines whose order matched: SUM(CASE WHEN o.id IS NOT NULL THEN oi.qty ELSE 0 END).",
"s": "CREATE VIEW product_sales AS\nSELECT p.id AS product_id,\n       p.name,\n       p.category,\n       SUM(CASE WHEN o.id IS NOT NULL THEN oi.qty ELSE 0 END) AS units,\n       ROUND(SUM(CASE WHEN o.id IS NOT NULL THEN oi.qty * oi.unit_price ELSE 0 END), 2) AS revenue\nFROM products AS p\nLEFT JOIN order_items AS oi ON oi.product_id = p.id\nLEFT JOIN orders AS o ON o.id = oi.order_id AND o.status <> 'cancelled'\nGROUP BY p.id, p.name, p.category;\n\nSELECT * FROM product_sales ORDER BY revenue DESC, name;",
"deeper": "<p>In SQLite, views are read-only unless you add <code>INSTEAD OF</code> triggers. PostgreSQL makes simple single-table views automatically updatable.</p>\n<p>Layering views on views is convenient but can hide expensive queries: the database expands each view into the final query, and a \"simple\" SELECT may join a dozen tables underneath. When performance matters, inspect the plan of the expanded query.</p>\n<p>Views are an interface: renaming a column in a table can be absorbed by updating the view, so consumers (reports, other services) keep working. That's why analytics teams often expose views, not raw tables, to BI tools.</p>",
"terms": [
[
"view",
"A named, saved query that acts like a table."
],
[
"materialised view",
"A view whose results are stored and refreshed."
],
[
"virtual table",
"A table computed on demand, like a view."
],
[
"interface",
"A stable shape others depend on, hiding internals."
]
],
"mistakes": [
"Expecting a view to store data or be faster than its query.",
"Deep stacks of views hiding expensive joins.",
"Using SELECT * in a view definition, which may not pick up later columns."
],
"recap": [
"CREATE VIEW name AS SELECT ...",
"Always current; no stored data.",
"Name complex logic once; reuse everywhere.",
"Materialised views trade freshness for speed."
],
"qs": [
{
"q": "What does this return?",
"w": "Ada and Grace have 3+ orders.",
"p": 1,
"c": "CREATE VIEW big_spenders AS SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) >= 3;\nSELECT COUNT(*) FROM big_spenders;",
"a": "2"
},
{
"q": "What does this return?",
"w": "Views run their query each time, so they're always current.",
"p": 1,
"c": "CREATE VIEW v AS SELECT COUNT(*) AS n FROM products;\nINSERT INTO products (name, category, price) VALUES ('New', 'Gear', 1);\nSELECT n FROM v;",
"a": "14"
},
{
"q": "Does a regular view store its rows?",
"w": "Materialised views do store them.",
"o": [
"Yes",
"No, the query runs each time"
],
"a": 1
},
{
"q": "Which PostgreSQL feature stores a view's results for speed?",
"w": "REFRESH MATERIALIZED VIEW updates it.",
"o": [
"MATERIALIZED VIEW",
"CACHED VIEW",
"STORED VIEW"
],
"a": 0
},
{
"q": "What's a named, saved query that acts like a table called?",
"w": "CREATE VIEW.",
"a": [
"view",
"a view"
]
},
{
"q": "Why expose views rather than raw tables to reports?",
"w": "Consumers keep working when internals change.",
"o": [
"Views form a stable interface that hides table changes",
"Views are always faster",
"Tables can't be queried by BI tools"
],
"a": 0
}
]
},
{
"t": "Level project: design a fitness tracker database",
"m": 40,
"project": true,
"db": "gym",
"b": "<p>Design the core schema for a workout tracker (the kind of app you might build), then load it with data from the gym database.</p>\n<p>Create these tables with proper keys and constraints:</p>\n<ul><li><code>exercises</code>: <code>id</code> integer primary key; <code>name</code> text, unique, not null; <code>muscle_group</code> text not null, one of <code>'legs'</code>, <code>'push'</code>, <code>'pull'</code>, <code>'full'</code>.</li><li><code>sets</code>: <code>id</code> integer primary key; <code>workout_id</code> integer not null referencing <code>workouts(id)</code> with ON DELETE CASCADE; <code>exercise_id</code> integer not null referencing <code>exercises(id)</code>; <code>weight</code> integer not null, at least 0; <code>reps</code> integer not null, greater than 0.</li></ul>\n<p>Then, in a transaction: insert the four exercises from <code>lifts</code> with muscle groups squat → legs, bench → push, row → pull, deadlift → full; copy every row of <code>lifts</code> into <code>sets</code> (looking up exercise ids by name); and finally create a view <code>exercise_bests</code> with <code>exercise</code> (name) and <code>best</code> (heaviest weight lifted).</p>",
"ex": "SELECT exercise, COUNT(*) AS sets, MAX(weight) AS best\nFROM lifts\nGROUP BY exercise\nORDER BY best DESC;",
"task": "<p>Build the schema, load the data, and create the view.</p>",
"st": "PRAGMA foreign_keys = ON;\nCREATE TABLE exercises (\n  id INTEGER PRIMARY KEY,\n  name TEXT\n);",
"ck": "noresult\nmust: \\bbegin\\b | Load the data inside a transaction (BEGIN ... COMMIT).\nquery: SELECT name, muscle_group FROM exercises ORDER BY name\nquery: SELECT s.workout_id, e.name, s.weight, s.reps FROM sets s JOIN exercises e ON e.id = s.exercise_id ORDER BY s.workout_id, e.name, s.weight\nquery: SELECT exercise, best FROM exercise_bests ORDER BY exercise\nquery: SELECT name, \"notnull\" FROM pragma_table_info('sets') ORDER BY cid\nquery: SELECT \"table\", \"from\", \"to\", on_delete FROM pragma_foreign_key_list('sets') ORDER BY \"from\"",
"h": "After both CREATE TABLEs: BEGIN; INSERT INTO exercises (name, muscle_group) VALUES ('squat', 'legs'), ...; INSERT INTO sets (workout_id, exercise_id, weight, reps) SELECT l.workout_id, e.id, l.weight, l.reps FROM lifts l JOIN exercises e ON e.name = l.exercise; COMMIT; CREATE VIEW exercise_bests AS SELECT e.name AS exercise, MAX(s.weight) AS best FROM sets s JOIN exercises e ON e.id = s.exercise_id GROUP BY e.id;",
"s": "PRAGMA foreign_keys = ON;\nCREATE TABLE exercises (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE,\n  muscle_group TEXT NOT NULL CHECK (muscle_group IN ('legs', 'push', 'pull', 'full'))\n);\nCREATE TABLE sets (\n  id INTEGER PRIMARY KEY,\n  workout_id INTEGER NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,\n  exercise_id INTEGER NOT NULL REFERENCES exercises(id),\n  weight INTEGER NOT NULL CHECK (weight >= 0),\n  reps INTEGER NOT NULL CHECK (reps > 0)\n);\n\nBEGIN;\nINSERT INTO exercises (name, muscle_group)\nVALUES ('squat', 'legs'), ('bench', 'push'), ('row', 'pull'), ('deadlift', 'full');\nINSERT INTO sets (workout_id, exercise_id, weight, reps)\nSELECT l.workout_id, e.id, l.weight, l.reps\nFROM lifts AS l\nJOIN exercises AS e ON e.name = l.exercise;\nCOMMIT;\n\nCREATE VIEW exercise_bests AS\nSELECT e.name AS exercise, MAX(s.weight) AS best\nFROM sets AS s\nJOIN exercises AS e ON e.id = s.exercise_id\nGROUP BY e.id, e.name;",
"deeper": "<p>You've just done what an app's first migration does: lookup tables with constraints, a fact table with foreign keys and checks, a data load in a transaction, and a view for a common question. Real trackers add users, units (kg/lb), set types (warm-up, working, drop set), RPE and timestamps; the patterns stay the same.</p>\n<p>Moving from <code>lifts.exercise</code> (repeated text) to <code>sets.exercise_id</code> (a key into <code>exercises</code>) is normalisation in action: rename \"bench\" to \"bench press\" once, and every set follows.</p>\n<p>On your Mac, the same SQL runs in SQLite, and with tiny changes in PostgreSQL (identity columns instead of INTEGER PRIMARY KEY). Mobile apps commonly bundle SQLite directly, which makes this design ready for an offline-first tracker.</p>",
"terms": [
[
"lookup table",
"A small table of allowed values, like exercises."
],
[
"fact table",
"A table of events or measurements, like sets."
],
[
"data load",
"Moving data into new tables, often during a migration."
],
[
"schema design",
"Choosing tables, columns, keys and constraints."
]
],
"mistakes": [
"Forgetting constraints on the new tables.",
"Loading data outside a transaction (a failure leaves half the data).",
"Storing exercise names in every set row instead of a key."
],
"recap": [
"Lookup tables + fact tables with keys and checks.",
"Load data in a transaction.",
"Views answer common questions.",
"Normalised designs make renames trivial."
],
"mac": "<p>Run your solution on your Mac in <code>sqlite3 tracker.db</code> (paste the gym data from the Playground first: run <code>SELECT sql FROM sqlite_schema</code> there to see it). Then open <code>tracker.db</code> in DB Browser for SQLite and look at the Database Structure tab: you'll see your tables, constraints and view.</p>",
"qs": [
{
"q": "What does this return?",
"w": "squat, bench, deadlift, row.",
"p": 1,
"c": "SELECT COUNT(DISTINCT exercise) FROM lifts;",
"a": "4"
},
{
"q": "What does this return?",
"w": "Leo's best deadlift.",
"p": 1,
"c": "SELECT MAX(weight) FROM lifts WHERE exercise = 'deadlift';",
"a": "325"
},
{
"q": "Why give sets an exercise_id instead of an exercise name?",
"w": "Normalisation.",
"o": [
"Renaming an exercise then changes one row, not every set",
"Integers are always faster than text",
"SQLite can't store text in sets"
],
"a": 0
},
{
"q": "What happens to a workout's sets when the workout is deleted (with foreign keys on)?",
"w": "The project chose CASCADE for owned data.",
"o": [
"They're deleted too, by ON DELETE CASCADE",
"They remain as orphans",
"The delete is refused"
],
"a": 0
},
{
"q": "Why load the data inside a transaction?",
"w": "All or nothing.",
"o": [
"If any step fails, nothing is half-loaded",
"Transactions are required for INSERT ... SELECT",
"It makes the view work"
],
"a": 0
},
{
"q": "What's a small table of allowed values, like exercises, called?",
"w": "Other tables refer to it by key.",
"a": [
"lookup table",
"a lookup table",
"reference table"
]
}
]
}
],
"predict": [
{
"c": "CREATE TABLE t (x INTEGER NOT NULL DEFAULT 7);\nINSERT INTO t DEFAULT VALUES;\nSELECT x FROM t;",
"o": [
"7",
"NULL",
"An error"
],
"a": "7",
"why": "The default fills in."
},
{
"c": "-- db: shop\nUPDATE products SET stock = stock * 2 WHERE category = 'Gear';\nSELECT SUM(stock) FROM products WHERE category = 'Gear';",
"o": [
"220",
"110",
"200"
],
"a": "220",
"why": "40 + 15 + 25 + 30, doubled."
},
{
"c": "-- db: shop\nBEGIN;\nDELETE FROM orders;\nROLLBACK;\nSELECT COUNT(*) FROM orders;",
"o": [
"18",
"0",
"An error"
],
"a": "18",
"why": "ROLLBACK restores everything."
},
{
"c": "CREATE TABLE t (k INTEGER PRIMARY KEY, v TEXT);\nINSERT INTO t VALUES (1, 'a');\nINSERT INTO t VALUES (1, 'b') ON CONFLICT (k) DO UPDATE SET v = excluded.v;\nSELECT v FROM t;",
"o": [
"b",
"a",
"An error"
],
"a": "b",
"why": "The conflict updates v."
},
{
"c": "CREATE TABLE t (id INTEGER PRIMARY KEY);\nINSERT INTO t VALUES (5);\nINSERT INTO t DEFAULT VALUES;\nSELECT MAX(id) FROM t;",
"o": [
"6",
"1",
"5"
],
"a": "6",
"why": "Auto ids continue from the largest."
},
{
"c": "-- db: shop\nDELETE FROM order_items WHERE qty > 3;\nSELECT COUNT(*) FROM order_items;",
"o": [
"23",
"22",
"24"
],
"a": "23",
"why": "Five lines had more than 3 items."
},
{
"c": "CREATE TABLE t (a INTEGER CHECK (a > 0));\nINSERT INTO t VALUES (NULL);\nSELECT COUNT(*) FROM t;",
"o": [
"1",
"0",
"An error"
],
"a": "1",
"why": "NULL > 0 is unknown, and CHECK only rejects false."
},
{
"c": "-- db: gym\nCREATE VIEW v AS SELECT name FROM members WHERE plan = 'premium';\nSELECT COUNT(*) FROM v;",
"o": [
"3",
"2",
"8"
],
"a": "3",
"why": "Marcus, Jordan and Leo."
},
{
"c": "CREATE TABLE t (id INTEGER PRIMARY KEY, n INTEGER);\nINSERT INTO t (n) VALUES (7) RETURNING id;",
"o": [
"1",
"7",
"Nothing"
],
"a": "1",
"why": "RETURNING hands back the new row's id."
},
{
"c": "-- db: school\nALTER TABLE students ADD COLUMN gpa REAL;\nSELECT COUNT(gpa) FROM students;",
"o": [
"0",
"7",
"NULL"
],
"a": "0",
"why": "The new column is NULL everywhere."
}
],
"bugs": [
{
"c": "-- db: shop\nUPDATE products SET price = 0;\nSELECT COUNT(*) FROM products WHERE price = 0;",
"o": "1",
"tip": "Only the out-of-stock product should be marked free.",
"fix": "-- db: shop\nUPDATE products SET price = 0 WHERE stock = 0;\nSELECT COUNT(*) FROM products WHERE price = 0;"
},
{
"c": "-- db: shop\nUPDATE products SET stock = stock - (SELECT SUM(qty) FROM order_items WHERE order_id = 16 AND product_id = products.id);\nSELECT COUNT(*) FROM products WHERE stock IS NULL;",
"o": "0",
"tip": "When the subquery finds nothing, stock - NULL is NULL, which the NOT NULL constraint rejects. Default it to 0.",
"fix": "-- db: shop\nUPDATE products SET stock = stock - COALESCE((SELECT SUM(qty) FROM order_items WHERE order_id = 16 AND product_id = products.id), 0);\nSELECT COUNT(*) FROM products WHERE stock IS NULL;"
},
{
"c": "-- db: shop\nDELETE FROM orders WHERE id = 1;\nSELECT COUNT(*) FROM order_items WHERE order_id NOT IN (SELECT id FROM orders);",
"o": "0",
"tip": "Delete the order's items first.",
"fix": "-- db: shop\nDELETE FROM order_items WHERE order_id = 1;\nDELETE FROM orders WHERE id = 1;\nSELECT COUNT(*) FROM order_items WHERE order_id NOT IN (SELECT id FROM orders);"
},
{
"c": "CREATE TABLE a (id INTEGER PRIMARY KEY);\nCREATE TABLE b (a_id INTEGER REFERENCES a(id) ON DELETE CASCADE);\nINSERT INTO a VALUES (1);\nINSERT INTO b VALUES (1);\nDELETE FROM a;\nSELECT COUNT(*) FROM b;",
"o": "0",
"tip": "SQLite enforces foreign keys only when asked.",
"fix": "PRAGMA foreign_keys = ON;\nCREATE TABLE a (id INTEGER PRIMARY KEY);\nCREATE TABLE b (a_id INTEGER REFERENCES a(id) ON DELETE CASCADE);\nINSERT INTO a VALUES (1);\nINSERT INTO b VALUES (1);\nDELETE FROM a;\nSELECT COUNT(*) FROM b;"
},
{
"c": "CREATE TABLE t (k TEXT PRIMARY KEY, n INTEGER);\nINSERT INTO t VALUES ('a', 5);\nINSERT INTO t VALUES ('a', 3) ON CONFLICT (k) DO UPDATE SET n = excluded.n;\nSELECT n FROM t;",
"o": "5",
"tip": "Keep the larger value.",
"fix": "CREATE TABLE t (k TEXT PRIMARY KEY, n INTEGER);\nINSERT INTO t VALUES ('a', 5);\nINSERT INTO t VALUES ('a', 3) ON CONFLICT (k) DO UPDATE SET n = MAX(n, excluded.n);\nSELECT n FROM t;"
},
{
"c": "-- db: shop\nBEGIN;\nUPDATE products SET stock = stock - 1 WHERE id = 1;\nROLLBACK;\nSELECT stock FROM products WHERE id = 1;",
"o": "119",
"tip": "The change should be kept.",
"fix": "-- db: shop\nBEGIN;\nUPDATE products SET stock = stock - 1 WHERE id = 1;\nCOMMIT;\nSELECT stock FROM products WHERE id = 1;"
},
{
"c": "SELECT 'O'Brien';",
"o": "O'Brien",
"tip": "A quote inside text must be doubled.",
"fix": "SELECT 'O''Brien';"
},
{
"c": "CREATE TABLE t (email TEXT UNIQUE);\nINSERT INTO t VALUES (NULL), (NULL);\nSELECT COUNT(*) FROM t WHERE email IS NULL;",
"o": "0",
"tip": "Every row should need an email.",
"fix": "CREATE TABLE t (email TEXT NOT NULL UNIQUE);\nINSERT INTO t VALUES ('a@x.com'), ('b@x.com');\nSELECT COUNT(*) FROM t WHERE email IS NULL;"
}
]
});
