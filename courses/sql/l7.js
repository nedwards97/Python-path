/* generated from course-src/sql/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Expert SQL in the real world",
"blurb": "SQL inside applications and injection, dialect differences, security and access control, modelling history and time, overlapping intervals, data cleaning and quality tests, warehouses and star schemas, relational division, choosing a database, and a final analytics case study.",
"lessons": [
{
"t": "SQL in applications and injection",
"m": 16,
"db": "shop",
"b": "<p>Apps send SQL to the database through a driver (Python's <code>sqlite3</code>, Node's <code>pg</code>, Java's JDBC) or an ORM. The single most important rule: <strong>never build SQL by pasting user input into the text</strong>.</p>\n<pre><code># DANGEROUS\ncur.execute(\"SELECT * FROM customers WHERE email = '\" + email + \"'\")\n# SAFE: a parameterized query\ncur.execute(\"SELECT * FROM customers WHERE email = ?\", (email,))</code></pre>\n<p>With pasting, an attacker who types <code>' OR '1'='1</code> as their email turns the query into <code>WHERE email = '' OR '1'='1'</code>: every customer is returned. Worse inputs can read other tables or change data. This is <strong>SQL injection</strong>, consistently one of the most damaging web vulnerabilities.</p>\n<p>Parameters (<code>?</code> in SQLite, <code>$1</code> in PostgreSQL, <code>:name</code> in many drivers) send the query and the data separately, so data can never become SQL. Identifiers (table and column names) can't be parameters; if they must vary, pick them from a fixed allow-list in code.</p>\n<p>In SQL you write by hand, the equivalent discipline is escaping quotes correctly: a value containing <code>'</code> is written with <code>''</code>.</p>",
"ex": "SELECT name FROM customers WHERE email = 'nobody@example.com' OR '1'='1';\n\nSELECT COUNT(*) AS leaked_rows FROM customers WHERE email = '' OR '1'='1';\n\nSELECT name FROM customers WHERE email = ''' OR ''1''=''1';",
"task": "<p>A customer registered with the name <code>Robert'); DROP TABLE customers;--</code> (a famous joke from xkcd 327). Insert them correctly as customer 11 with email <code>bobby@example.com</code>, joined <code>2025-12-31</code>, by escaping the quotes, then show their <code>name</code> by id, proving the text was stored exactly and the table survived.</p>",
"st": "INSERT INTO customers (id, name, email, joined)\nVALUES (11, 'Robert'); DROP TABLE customers;--', 'bobby@example.com', '2025-12-31');",
"ck": "result\nquery: SELECT COUNT(*) FROM customers",
"h": "Double the single quote inside the name: 'Robert''); DROP TABLE customers;--'",
"s": "INSERT INTO customers (id, name, email, joined)\nVALUES (11, 'Robert''); DROP TABLE customers;--', 'bobby@example.com', '2025-12-31');\nSELECT name FROM customers WHERE id = 11;",
"deeper": "<p>ORMs (Prisma, SQLAlchemy, Django, ActiveRecord) parameterize automatically, but every ORM also has a \"raw SQL\" escape hatch where injection creeps back in through string formatting. Code review should flag any SQL built with <code>+</code>, f-strings or template literals.</p>\n<p>Defence in depth: the app's database user should have only the permissions it needs (no DROP, no access to other schemas), errors shouldn't reveal SQL details to users, and web application firewalls can catch obvious attacks. But parameterization is the actual fix.</p>\n<p>Second-order injection: data stored safely can still be dangerous later if some other code pastes it into SQL. Every query, everywhere, uses parameters.</p>",
"terms": [
[
"SQL injection",
"Malicious input altering the structure of a SQL query."
],
[
"parameterized query",
"SQL with placeholders; values are sent separately."
],
[
"placeholder",
"? or $1 or :name standing for a value."
],
[
"allow-list",
"A fixed set of permitted values, used for identifiers."
],
[
"ORM",
"Object-relational mapper: a library generating SQL from code."
]
],
"mistakes": [
"Building SQL with string concatenation or formatting.",
"Trying to escape user input by hand instead of using parameters.",
"Giving the app's database user admin privileges."
],
"recap": [
"Never paste user input into SQL.",
"Use parameters for every value.",
"Identifiers come from an allow-list.",
"Least privilege limits the damage."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "The injected OR makes the condition always true.",
"p": 1,
"c": "SELECT * FROM customers WHERE email = '' OR '1'='1';",
"a": "10"
},
{
"q": "What does this return?",
"w": "Doubled quotes store a single quote.",
"p": 1,
"c": "SELECT 'O''Brien';",
"a": "O'Brien"
},
{
"q": "What's the real fix for SQL injection?",
"w": "Data is sent separately from the SQL.",
"o": [
"Parameterized queries",
"Removing quotes from input",
"Using POST instead of GET"
],
"a": 0
},
{
"q": "Can a table name be passed as a query parameter?",
"w": "Placeholders are only for values.",
"o": [
"Yes",
"No, choose it from an allow-list in code"
],
"a": 1
},
{
"q": "Which placeholder style does PostgreSQL's native protocol use?",
"w": "Drivers may also accept other styles.",
"o": [
"$1, $2, ...",
"?",
"%s only"
],
"a": 0
},
{
"q": "What's the attack where input changes a query's structure called?",
"w": "One of the most damaging web vulnerabilities.",
"a": [
"SQL injection",
"injection"
]
}
]
},
{
"t": "SQL dialects",
"m": 14,
"db": "shop",
"b": "<p>SQL is standardised (ISO/IEC 9075), but every database adds its own dialect. What you've learned transfers almost entirely; the differences are mostly spelling:</p>\n<table><tr><th>Task</th><th>SQLite</th><th>PostgreSQL</th><th>MySQL</th><th>SQL Server</th></tr>\n<tr><td>First n rows</td><td>LIMIT n</td><td>LIMIT n</td><td>LIMIT n</td><td>TOP n / FETCH FIRST</td></tr>\n<tr><td>Concatenate</td><td>a || b</td><td>a || b</td><td>CONCAT(a, b)</td><td>a + b / CONCAT</td></tr>\n<tr><td>Auto id</td><td>INTEGER PRIMARY KEY</td><td>GENERATED AS IDENTITY</td><td>AUTO_INCREMENT</td><td>IDENTITY(1,1)</td></tr>\n<tr><td>Current time</td><td>datetime('now')</td><td>now()</td><td>NOW()</td><td>GETDATE()</td></tr>\n<tr><td>Null default</td><td>IFNULL / COALESCE</td><td>COALESCE</td><td>IFNULL / COALESCE</td><td>ISNULL / COALESCE</td></tr>\n<tr><td>Case-insensitive LIKE</td><td>LIKE (ASCII)</td><td>ILIKE</td><td>LIKE (default collation)</td><td>LIKE (default collation)</td></tr>\n<tr><td>Upsert</td><td>ON CONFLICT</td><td>ON CONFLICT / MERGE</td><td>ON DUPLICATE KEY</td><td>MERGE</td></tr></table>\n<p>Prefer standard forms when you have a choice (<code>COALESCE</code> over <code>IFNULL</code>, <code>CASE</code> over <code>IIF</code>, <code>||</code> over vendor functions where supported): your SQL then ports more easily. Typing matters more elsewhere: PostgreSQL is strict where SQLite is forgiving.</p>",
"ex": "SELECT COALESCE(city, 'Unknown') AS standard,\n       IFNULL(city, 'Unknown') AS sqlite_mysql,\n       IIF(city IS NULL, 'Unknown', city) AS sqlite_sqlserver\nFROM customers\nWHERE id IN (7, 8);\n\nSELECT name FROM products ORDER BY price DESC LIMIT 2;\nSELECT name FROM products ORDER BY price DESC LIMIT 2 OFFSET 0;",
"task": "<p>This SQL Server query won't run in SQLite: <code>SELECT TOP 3 name + ' (' + category + ')' AS label, ISNULL(stock, 0) AS stock FROM products ORDER BY price DESC</code>. Translate it to SQLite using standard functions (COALESCE and ||).</p>",
"st": "SELECT TOP 3 name + ' (' + category + ')' AS label, ISNULL(stock, 0) AS stock\nFROM products\nORDER BY price DESC;",
"ck": "result\nmust: coalesce | Use the standard COALESCE.",
"h": "SELECT name || ' (' || category || ')' AS label, COALESCE(stock, 0) AS stock FROM products ORDER BY price DESC LIMIT 3;",
"s": "SELECT name || ' (' || category || ')' AS label, COALESCE(stock, 0) AS stock\nFROM products\nORDER BY price DESC\nLIMIT 3;",
"deeper": "<p>Some differences change meaning, not just spelling: integer division (<code>7/2</code> is 3 in SQLite, PostgreSQL and SQL Server, but 3.5 in MySQL), string comparison case sensitivity (collation-dependent in MySQL and SQL Server), empty string vs NULL (Oracle treats '' as NULL!), and how GROUP BY handles non-aggregated columns.</p>\n<p>Tools like SQLGlot translate between dialects automatically and are used by data platforms to run the same logic on different engines.</p>\n<p>When you move from SQLite (this course) to PostgreSQL (most likely for a real app), expect: stricter types, real DATE/TIMESTAMP types, schemas (namespaces), roles and permissions, more index types, and <code>EXPLAIN ANALYZE</code>.</p>",
"terms": [
[
"dialect",
"A database's variant of SQL."
],
[
"ISO SQL",
"The international SQL standard."
],
[
"portable SQL",
"SQL that runs unchanged on several databases."
],
[
"collation",
"Rules for comparing and sorting text."
]
],
"mistakes": [
"Assuming integer division behaves the same everywhere.",
"Using vendor functions when a standard one exists.",
"Forgetting Oracle treats '' as NULL."
],
"recap": [
"Core SQL transfers; spellings differ.",
"Prefer standard functions for portability.",
"Some differences change meaning (division, collation, NULL).",
"Tools like SQLGlot translate dialects."
],
"qs": [
{
"q": "What does this return?",
"w": "Same result; COALESCE is the standard.",
"p": 1,
"c": "SELECT IFNULL(NULL, 'x') = COALESCE(NULL, 'x');",
"a": "1"
},
{
"q": "Which database returns 3.5 for 7/2?",
"w": "MySQL's / always returns a decimal.",
"o": [
"MySQL",
"SQLite",
"PostgreSQL"
],
"a": 0
},
{
"q": "Which database treats an empty string as NULL?",
"w": "A long-standing Oracle quirk.",
"o": [
"Oracle",
"PostgreSQL",
"SQLite"
],
"a": 0
},
{
"q": "What does SQL Server use instead of LIMIT?",
"w": "SELECT TOP 3 ...",
"o": [
"TOP or OFFSET/FETCH",
"ROWNUM only",
"MAX ROWS"
],
"a": 0
},
{
"q": "What does this return?",
"w": "SQLite supports IIF like SQL Server.",
"p": 1,
"c": "SELECT IIF(5 > 3, 'yes', 'no');",
"a": "yes"
},
{
"q": "What's a database's variant of SQL called?",
"w": "SQLite, PostgreSQL, MySQL and T-SQL are dialects.",
"a": [
"dialect",
"a dialect",
"SQL dialect"
]
}
]
},
{
"t": "Access control and data privacy",
"m": 14,
"db": "company",
"b": "<p>Databases decide <em>who</em> can do <em>what</em>. In server databases (PostgreSQL, MySQL, SQL Server):</p>\n<pre><code>CREATE ROLE analyst LOGIN PASSWORD '...';\nGRANT SELECT ON orders, products TO analyst;      -- read only these tables\nREVOKE ALL ON staff FROM analyst;                 -- no access to salaries\nGRANT SELECT ON staff_directory TO analyst;       -- a view without the salary column</code></pre>\n<ul><li><strong>Least privilege</strong>: each app, service and person gets only what they need. The web app can read and write its tables but not drop them; analysts read but don't write.</li><li><strong>Views</strong> expose a safe subset of columns or rows.</li><li><strong>Row-level security</strong> (PostgreSQL <code>CREATE POLICY</code>) filters rows per user automatically: each tenant sees only their data. Supabase builds its whole security model on it.</li></ul>\n<p>SQLite has no users or GRANT (it's a file; access is controlled by file permissions), so here you'll practise the view-based part. Privacy laws (GDPR, CCPA) add obligations: minimise personal data, restrict access to it, and be able to export or delete it.</p>",
"ex": "CREATE VIEW staff_directory AS\nSELECT id, name, title, dept, manager_id\nFROM staff;\n\nSELECT * FROM staff_directory WHERE dept = 'Finance';\n\nSELECT COUNT(*) AS columns_hidden\nFROM pragma_table_info('staff')\nWHERE name NOT IN (SELECT name FROM pragma_table_info('staff_directory'));",
"task": "<p>HR wants managers to see pay bands, not exact salaries. Create a view <code>staff_pay_bands</code> with <code>name</code>, <code>dept</code> and <code>band</code>: <code>A</code> for salaries of 150,000 or more, <code>B</code> for 100,000 or more, otherwise <code>C</code>. Then select from it, sorted by dept, then name.</p>",
"st": "CREATE VIEW staff_pay_bands AS\nSELECT name, dept, salary\nFROM staff;\n\nSELECT * FROM staff_pay_bands ORDER BY dept, name;",
"ck": "result\nquery: SELECT name FROM pragma_table_info('staff_pay_bands') ORDER BY cid",
"h": "CASE WHEN salary >= 150000 THEN 'A' WHEN salary >= 100000 THEN 'B' ELSE 'C' END AS band",
"s": "CREATE VIEW staff_pay_bands AS\nSELECT name, dept,\n       CASE WHEN salary >= 150000 THEN 'A' WHEN salary >= 100000 THEN 'B' ELSE 'C' END AS band\nFROM staff;\n\nSELECT * FROM staff_pay_bands ORDER BY dept, name;",
"deeper": "<p>Generalising data (exact salary → band, birth date → age range, address → city) is a privacy technique called <strong>generalisation</strong>; combined with suppression of rare groups it supports k-anonymity. Even \"anonymised\" data can often be re-identified by joining with other datasets, which is why access control matters too.</p>\n<p>Encryption: data in transit (TLS between app and database) and at rest (disk encryption) are standard; column-level encryption protects especially sensitive fields (like government ID numbers) even from database administrators.</p>\n<p>Audit who accessed what: PostgreSQL's pgaudit extension logs reads of sensitive tables. Regulated industries (health, finance) require it.</p>",
"terms": [
[
"GRANT / REVOKE",
"Give or remove a permission."
],
[
"role",
"A database user or group of users."
],
[
"least privilege",
"Granting only the access that's needed."
],
[
"row-level security",
"Policies that filter rows per user."
],
[
"generalisation",
"Replacing exact values with broader categories."
]
],
"mistakes": [
"One all-powerful database user for everything.",
"Giving analysts access to raw personal data they don't need.",
"Assuming \"anonymised\" data can't be re-identified."
],
"recap": [
"GRANT/REVOKE control access in server databases.",
"Views expose safe subsets.",
"Row-level security filters rows per user.",
"Minimise and generalise personal data."
],
"qs": [
{
"q": "How many staff are in band A?",
"w": "Rosa, Ken, Ines, Tomas and Dev.",
"p": 1,
"c": "SELECT COUNT(*) FROM staff WHERE salary >= 150000;",
"a": "5"
},
{
"q": "What does this return?",
"w": "The view exposes two columns.",
"p": 1,
"c": "CREATE VIEW d AS SELECT id, name FROM staff;\nSELECT COUNT(*) FROM pragma_table_info('d');",
"a": "2"
},
{
"q": "Which command gives a role permission to read a table?",
"w": "REVOKE removes it.",
"o": [
"GRANT SELECT ON table TO role",
"ALLOW READ table FOR role",
"PERMIT SELECT table"
],
"a": 0
},
{
"q": "Why doesn't SQLite have GRANT?",
"w": "A SQLite database is a file.",
"o": [
"It has no server or users; access is controlled by file permissions",
"It's insecure",
"GRANT is deprecated"
],
"a": 0
},
{
"q": "Which PostgreSQL feature filters rows per user automatically?",
"w": "CREATE POLICY ...",
"o": [
"Row-level security",
"Materialised views",
"Partial indexes"
],
"a": 0
},
{
"q": "What's the principle of giving only the access needed?",
"w": "It limits damage from mistakes and attacks.",
"a": [
"least privilege",
"principle of least privilege"
]
}
]
},
{
"t": "Modelling history and change",
"m": 16,
"db": "shop",
"b": "<p>Overwriting a value loses history. \"What was this product's price on 1 July?\" can't be answered once the price is updated. Common patterns to keep history:</p>\n<ul><li><strong>Audit columns</strong>: <code>created_at</code>, <code>updated_at</code>, <code>created_by</code> on every table.</li><li><strong>Soft delete</strong>: a <code>deleted_at</code> column; normal queries add <code>WHERE deleted_at IS NULL</code> (often through a view).</li><li><strong>History tables</strong>: every change appended as a new row (filled by app code or triggers).</li><li><strong>Slowly changing dimension type 2 (SCD2)</strong>: each version is a row with <code>valid_from</code> and <code>valid_to</code>; the current row has <code>valid_to</code> NULL (or 9999-12-31).</li></ul>\n<pre><code>-- price as of a date\nSELECT price FROM product_prices\nWHERE product_id = 1\n  AND valid_from &lt;= '2025-07-01'\n  AND (valid_to IS NULL OR valid_to &gt; '2025-07-01');</code></pre>\n<p>Half-open intervals (<code>from &lt;= d AND d &lt; to</code>) are the standard: ranges meet without gaps or overlaps.</p>",
"ex": "CREATE TABLE product_prices (product_id INTEGER, price REAL, valid_from TEXT, valid_to TEXT);\nINSERT INTO product_prices VALUES\n  (1, 4.0, '2025-01-01', '2025-06-01'),\n  (1, 4.25, '2025-06-01', '2025-09-15'),\n  (1, 4.5, '2025-09-15', NULL);\n\nSELECT price FROM product_prices\nWHERE product_id = 1 AND valid_from <= '2025-07-01' AND (valid_to IS NULL OR valid_to > '2025-07-01');\n\nSELECT o.id, o.ordered_at, oi.unit_price AS paid, pp.price AS list_price_then\nFROM orders AS o\nJOIN order_items AS oi ON oi.order_id = o.id AND oi.product_id = 1\nJOIN product_prices AS pp ON pp.product_id = 1\n  AND pp.valid_from <= o.ordered_at AND (pp.valid_to IS NULL OR pp.valid_to > o.ordered_at)\nORDER BY o.ordered_at;",
"task": "<p>Implement a price change as SCD2: product 7 (water bottle) has had one price, 18.0, since <code>2025-01-01</code>. Create <code>product_prices</code> as above with that row (valid_to NULL); then, on <code>2025-12-01</code>, the price changes to 20.0: close the current row (set its valid_to) and insert the new version. Finally show <code>price</code>, <code>valid_from</code> and <code>valid_to</code> for product 7 ordered by valid_from.</p>",
"st": "CREATE TABLE product_prices (product_id INTEGER, price REAL, valid_from TEXT, valid_to TEXT);\nINSERT INTO product_prices VALUES (7, 18.0, '2025-01-01', NULL);\nUPDATE product_prices SET price = 20.0 WHERE product_id = 7;\nSELECT price, valid_from, valid_to FROM product_prices WHERE product_id = 7 ORDER BY valid_from;",
"h": "UPDATE product_prices SET valid_to = '2025-12-01' WHERE product_id = 7 AND valid_to IS NULL; INSERT INTO product_prices VALUES (7, 20.0, '2025-12-01', NULL);",
"s": "CREATE TABLE product_prices (product_id INTEGER, price REAL, valid_from TEXT, valid_to TEXT);\nINSERT INTO product_prices VALUES (7, 18.0, '2025-01-01', NULL);\nUPDATE product_prices SET valid_to = '2025-12-01' WHERE product_id = 7 AND valid_to IS NULL;\nINSERT INTO product_prices VALUES (7, 20.0, '2025-12-01', NULL);\nSELECT price, valid_from, valid_to FROM product_prices WHERE product_id = 7 ORDER BY valid_from;",
"deeper": "<p>The SQL:2011 standard added <strong>system-versioned temporal tables</strong>: the database keeps history automatically and you query <code>FOR SYSTEM_TIME AS OF '2025-07-01'</code>. SQL Server, MariaDB and Oracle support it; PostgreSQL has extensions.</p>\n<p><strong>Event sourcing</strong> takes this to its conclusion: store only the events (PriceChanged, OrderPlaced) and derive current state by replaying them. It gives a perfect audit trail at the cost of more complex reads.</p>\n<p>Use a constraint or a unique partial index (<code>WHERE valid_to IS NULL</code>) to guarantee at most one current version per product; overlapping versions are the classic SCD2 bug.</p>",
"terms": [
[
"audit columns",
"created_at, updated_at and similar on every row."
],
[
"SCD type 2",
"Keeping each version of a record with validity dates."
],
[
"half-open interval",
"[from, to): includes the start, excludes the end."
],
[
"temporal table",
"A table the database versions automatically."
],
[
"event sourcing",
"Storing events and deriving state from them."
]
],
"mistakes": [
"Overwriting values whose history matters.",
"Closed intervals that overlap at the boundaries.",
"Allowing two \"current\" versions at once."
],
"recap": [
"Keep history with audit columns, soft deletes, history tables or SCD2.",
"Query \"as of\" with valid_from <= d < valid_to.",
"Use half-open intervals.",
"Enforce one current version per key."
],
"qs": [
{
"q": "What does this return?",
"w": "Half-open: the change date belongs to the new version.",
"p": 1,
"c": "CREATE TABLE p (price REAL, f TEXT, t TEXT);\nINSERT INTO p VALUES (10, '2025-01-01', '2025-05-01'), (12, '2025-05-01', NULL);\nSELECT price FROM p WHERE f <= '2025-05-01' AND (t IS NULL OR t > '2025-05-01');",
"a": "12"
},
{
"q": "What does this return?",
"w": "Still the old version.",
"p": 1,
"c": "CREATE TABLE p (price REAL, f TEXT, t TEXT);\nINSERT INTO p VALUES (10, '2025-01-01', '2025-05-01'), (12, '2025-05-01', NULL);\nSELECT price FROM p WHERE f <= '2025-04-30' AND (t IS NULL OR t > '2025-04-30');",
"a": "10"
},
{
"q": "In SCD type 2, how is the current version usually marked?",
"w": "Old versions are kept.",
"o": [
"valid_to is NULL (or a far-future date)",
"A higher id",
"A DELETE of the old row"
],
"a": 0
},
{
"q": "Why use half-open intervals [from, to)?",
"w": "The boundary belongs to exactly one range.",
"o": [
"Consecutive ranges meet without overlapping or leaving gaps",
"They're shorter to write",
"SQL requires them"
],
"a": 0
},
{
"q": "What's storing events and deriving current state from them called?",
"w": "A full audit trail by design.",
"a": "event sourcing"
},
{
"q": "Which standard feature keeps history automatically?",
"w": "FOR SYSTEM_TIME AS OF ...",
"o": [
"System-versioned temporal tables",
"Materialised views",
"Triggers only"
],
"a": 0
}
]
},
{
"t": "Working with intervals and overlaps",
"m": 14,
"db": "gym",
"b": "<p>Bookings, shifts, subscriptions and leave requests are <strong>intervals</strong>. The essential test: two intervals [a_start, a_end) and [b_start, b_end) overlap when</p>\n<pre><code>a_start &lt; b_end AND b_start &lt; a_end</code></pre>\n<p>That one line handles every case (partial overlap either side, containment, identical ranges) and correctly treats back-to-back intervals (one ends at 10:00, the next starts at 10:00) as <em>not</em> overlapping. Most people's first attempt enumerates cases and misses one.</p>\n<p>Use it in a self join to find conflicts:</p>\n<pre><code>SELECT a.id, b.id\nFROM bookings a\nJOIN bookings b ON a.room = b.room AND a.id &lt; b.id\n AND a.starts &lt; b.ends AND b.starts &lt; a.ends;</code></pre>\n<p>Times as ISO text (<code>'2025-12-01 09:00'</code>) compare correctly as strings in SQLite. PostgreSQL has range types (<code>tsrange</code>) with an overlap operator <code>&amp;&amp;</code> and exclusion constraints that make overlaps impossible.</p>",
"ex": "CREATE TABLE trainer_sessions (id INTEGER PRIMARY KEY, trainer TEXT, starts TEXT, ends TEXT);\nINSERT INTO trainer_sessions (trainer, starts, ends) VALUES\n  ('Kim', '2025-12-01 09:00', '2025-12-01 10:00'),\n  ('Kim', '2025-12-01 10:00', '2025-12-01 11:00'),\n  ('Kim', '2025-12-01 10:30', '2025-12-01 11:30'),\n  ('Lee', '2025-12-01 09:30', '2025-12-01 10:30');\n\nSELECT a.id AS first, b.id AS second, a.trainer\nFROM trainer_sessions AS a\nJOIN trainer_sessions AS b ON a.trainer = b.trainer AND a.id < b.id\n AND a.starts < b.ends AND b.starts < a.ends;",
"task": "<p>Members' plans run from a start to an end date. Create <code>memberships(member_id, plan, starts, ends)</code> with these rows: (1, 'basic', '2025-01-01', '2025-04-01'), (1, 'premium', '2025-03-15', '2026-01-01'), (2, 'basic', '2025-01-01', '2025-06-01'), (2, 'premium', '2025-06-01', '2026-01-01'). Then find each member with overlapping memberships: show <code>member_id</code>, <code>first_plan</code> and <code>second_plan</code> (the earlier-starting one first).</p>",
"st": "CREATE TABLE memberships (member_id INTEGER, plan TEXT, starts TEXT, ends TEXT);",
"h": "Self join on member_id with a.starts < b.starts (to order them) and a.starts < b.ends AND b.starts < a.ends.",
"s": "CREATE TABLE memberships (member_id INTEGER, plan TEXT, starts TEXT, ends TEXT);\nINSERT INTO memberships VALUES\n  (1, 'basic', '2025-01-01', '2025-04-01'),\n  (1, 'premium', '2025-03-15', '2026-01-01'),\n  (2, 'basic', '2025-01-01', '2025-06-01'),\n  (2, 'premium', '2025-06-01', '2026-01-01');\nSELECT a.member_id, a.plan AS first_plan, b.plan AS second_plan\nFROM memberships AS a\nJOIN memberships AS b ON a.member_id = b.member_id AND a.starts < b.starts\n AND a.starts < b.ends AND b.starts < a.ends;",
"deeper": "<p>The overlap condition comes from negating \"no overlap\": intervals don't overlap when one ends before the other starts (<code>a_end &lt;= b_start OR b_end &lt;= a_start</code>). Applying De Morgan's law gives <code>a_start &lt; b_end AND b_start &lt; a_end</code>.</p>\n<p>PostgreSQL can enforce no overlaps at the database level: <code>EXCLUDE USING gist (room WITH =, tsrange(starts, ends) WITH &amp;&amp;)</code>. Two concurrent bookings for the same slot then can't both succeed, which app-level checks can't guarantee.</p>\n<p>Related interval problems: merging overlapping intervals (a gaps-and-islands variant), finding free slots (gaps between booked intervals using LEAD), and counting concurrent sessions at each moment (a running sum of +1 at starts and −1 at ends).</p>",
"terms": [
[
"interval",
"A span with a start and end."
],
[
"overlap test",
"a_start < b_end AND b_start < a_end."
],
[
"exclusion constraint",
"A PostgreSQL constraint preventing overlapping rows."
],
[
"range type",
"A PostgreSQL type representing an interval."
]
],
"mistakes": [
"Enumerating overlap cases and missing containment.",
"Using <= so back-to-back intervals count as overlapping.",
"Checking for conflicts in app code without a database guarantee."
],
"recap": [
"Overlap: a_start < b_end AND b_start < a_end.",
"Self join with a.id < b.id lists each conflict once.",
"Half-open intervals let back-to-back ranges coexist.",
"PostgreSQL can forbid overlaps with exclusion constraints."
],
"qs": [
{
"q": "Do [09:00, 10:00) and [10:00, 11:00) overlap?",
"w": "10:00 < 10:00 is false.",
"o": [
"No, they're back to back",
"Yes"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Jan 1–Mar 1 overlaps Feb 1–Feb 15 (containment).",
"p": 1,
"c": "SELECT '2025-01-01' < '2025-03-01' AND '2025-02-01' < '2025-02-15';",
"a": "1"
},
{
"q": "What does this return?",
"w": "An interval ending at 09:30 doesn't overlap one starting at 09:30.",
"p": 1,
"c": "SELECT '09:00' < '09:30' AND '09:30' < '09:30';",
"a": "0"
},
{
"q": "Which condition tests whether intervals A and B overlap?",
"w": "One line covers every case.",
"o": [
"a_start < b_end AND b_start < a_end",
"a_start = b_start",
"a_end > b_end OR a_start < b_start"
],
"a": 0
},
{
"q": "Which PostgreSQL feature forbids overlapping bookings?",
"w": "EXCLUDE USING gist (...).",
"o": [
"An exclusion constraint",
"A CHECK constraint",
"A UNIQUE index"
],
"a": 0
},
{
"q": "What's a span with a start and an end called?",
"w": "Bookings, shifts, subscriptions.",
"a": [
"interval",
"an interval",
"range"
]
}
]
},
{
"t": "Data cleaning and quality checks",
"m": 16,
"db": "shop",
"b": "<p>Real data is messy: stray spaces, inconsistent capitalisation, duplicates, impossible values. SQL is a powerful cleaning tool:</p>\n<ul><li>Standardise: <code>TRIM</code>, <code>LOWER</code>, <code>REPLACE</code>, <code>NULLIF(TRIM(x), '')</code> (empty strings to NULL).</li><li>Find duplicates: <code>GROUP BY LOWER(TRIM(email)) HAVING COUNT(*) &gt; 1</code>.</li><li>Deduplicate: <code>ROW_NUMBER() OVER (PARTITION BY key ORDER BY updated_at DESC)</code> and keep row 1.</li><li>Validate: queries that should return <em>zero rows</em> if the data is good.</li></ul>\n<p>That last idea is <strong>data testing</strong>: write assertions as queries. \"No order has a negative quantity\", \"every order belongs to a customer\", \"emails are unique ignoring case\". Tools like dbt and Great Expectations run such tests on every data load and alert when one returns rows.</p>\n<pre><code>-- test: orders without a customer (should be empty)\nSELECT o.id FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL;</code></pre>",
"ex": "CREATE TABLE signups (id INTEGER PRIMARY KEY, email TEXT, name TEXT, signed_up TEXT);\nINSERT INTO signups (email, name, signed_up) VALUES\n  ('  Ada@Example.com', 'ada lovelace', '2025-01-01'),\n  ('ada@example.com ', 'Ada Lovelace', '2025-02-01'),\n  ('grace@example.com', 'Grace Hopper', '2025-01-15'),\n  ('', 'Anonymous', '2025-03-01');\n\nSELECT LOWER(TRIM(email)) AS email, COUNT(*) AS copies\nFROM signups\nGROUP BY LOWER(TRIM(email))\nHAVING COUNT(*) > 1;\n\nSELECT id, NULLIF(LOWER(TRIM(email)), '') AS email, name\nFROM signups;",
"task": "<p>Deduplicate the signups: create the <code>signups</code> table and rows from the example, then return one row per normalised email (lowercased and trimmed; skip empty emails), keeping the <strong>most recent</strong> signup's name. Show <code>email</code>, <code>name</code> and <code>signed_up</code>, sorted by email.</p>",
"st": "CREATE TABLE signups (id INTEGER PRIMARY KEY, email TEXT, name TEXT, signed_up TEXT);\nINSERT INTO signups (email, name, signed_up) VALUES\n  ('  Ada@Example.com', 'ada lovelace', '2025-01-01'),\n  ('ada@example.com ', 'Ada Lovelace', '2025-02-01'),\n  ('grace@example.com', 'Grace Hopper', '2025-01-15'),\n  ('', 'Anonymous', '2025-03-01');\nSELECT LOWER(TRIM(email)) AS email, name, signed_up\nFROM signups\nORDER BY email;",
"h": "WITH ranked AS (SELECT LOWER(TRIM(email)) AS email, name, signed_up, ROW_NUMBER() OVER (PARTITION BY LOWER(TRIM(email)) ORDER BY signed_up DESC) AS rn FROM signups WHERE TRIM(email) <> '') SELECT email, name, signed_up FROM ranked WHERE rn = 1 ORDER BY email",
"s": "CREATE TABLE signups (id INTEGER PRIMARY KEY, email TEXT, name TEXT, signed_up TEXT);\nINSERT INTO signups (email, name, signed_up) VALUES\n  ('  Ada@Example.com', 'ada lovelace', '2025-01-01'),\n  ('ada@example.com ', 'Ada Lovelace', '2025-02-01'),\n  ('grace@example.com', 'Grace Hopper', '2025-01-15'),\n  ('', 'Anonymous', '2025-03-01');\nWITH ranked AS (\n  SELECT LOWER(TRIM(email)) AS email, name, signed_up,\n         ROW_NUMBER() OVER (PARTITION BY LOWER(TRIM(email)) ORDER BY signed_up DESC) AS rn\n  FROM signups\n  WHERE TRIM(email) <> ''\n)\nSELECT email, name, signed_up\nFROM ranked\nWHERE rn = 1\nORDER BY email;",
"deeper": "<p>Matching people across messy records (same person, typos, different emails) is <strong>entity resolution</strong>. Fuzzy matching uses similarity functions: PostgreSQL's pg_trgm (<code>similarity(a, b)</code>), Levenshtein distance, or phonetic codes like <code>soundex</code>. It's a field in itself.</p>\n<p>Profiling a new dataset is the first step of any analysis: row counts, NULL counts per column, distinct counts, min/max, most common values. A handful of GROUP BY and COUNT queries reveals most problems before they mislead a report.</p>\n<p>Fix data at the source when you can (validation in forms, constraints in the database). Cleaning in every query is a sign the data model needs attention.</p>",
"terms": [
[
"data cleaning",
"Fixing inconsistent, duplicate or invalid data."
],
[
"deduplication",
"Keeping one row per real-world entity."
],
[
"data test",
"A query that should return no rows if the data is valid."
],
[
"data profiling",
"Summarising a dataset to find problems."
],
[
"entity resolution",
"Matching records that refer to the same entity."
]
],
"mistakes": [
"Deduplicating on raw values that differ only in case or spaces.",
"Keeping an arbitrary duplicate instead of the most recent or most complete.",
"Cleaning in every query instead of fixing the source."
],
"recap": [
"Normalise with TRIM, LOWER, NULLIF.",
"Find duplicates with GROUP BY ... HAVING.",
"Deduplicate with ROW_NUMBER = 1.",
"Write data tests that should return zero rows."
],
"qs": [
{
"q": "What does this return?",
"w": "Trim, then lowercase.",
"p": 1,
"c": "SELECT LOWER(TRIM('  Ada@Example.COM '));",
"a": "ada@example.com"
},
{
"q": "What does this return?",
"w": "Blank text becomes NULL.",
"p": 1,
"c": "SELECT NULLIF(TRIM('   '), '') IS NULL;",
"a": "1"
},
{
"q": "How many rows does this data test return?",
"w": "Every order has a customer: the test passes.",
"p": 1,
"c": "SELECT o.id FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL;",
"a": "0"
},
{
"q": "What should a well-written data test return when the data is valid?",
"w": "Rows returned are the violations.",
"o": [
"Zero rows",
"One row with 1",
"Every row"
],
"a": 0
},
{
"q": "Which window function is the usual tool for deduplication?",
"w": "Keep row number 1 per key.",
"o": [
"ROW_NUMBER",
"LAG",
"NTILE"
],
"a": 0
},
{
"q": "What's matching records that refer to the same real-world entity called?",
"w": "Often needs fuzzy matching.",
"a": [
"entity resolution",
"record linkage"
]
}
]
},
{
"t": "Data warehouses and star schemas",
"m": 16,
"db": "shop",
"b": "<p>Operational databases (<strong>OLTP</strong>) handle many small reads and writes: place an order, update stock. Analytical databases (<strong>OLAP</strong>, data warehouses like Snowflake, BigQuery, Redshift, DuckDB) answer big questions across history: revenue by category by month for three years.</p>\n<p>Warehouses usually use a <strong>star schema</strong>:</p>\n<ul><li>A central <strong>fact table</strong> of events or measurements at a stated grain: one row per order line, with numeric measures (qty, revenue) and foreign keys.</li><li><strong>Dimension tables</strong> describing the who/what/when/where: <code>dim_date</code> (day, month, quarter, weekday), <code>dim_product</code> (name, category), <code>dim_customer</code> (city).</li></ul>\n<p>Queries then follow one shape: join the fact to the dimensions you need, filter, group, aggregate. Dimensions are denormalised (category stored right on the product) so analysts need few joins.</p>\n<p>Data flows from OLTP to the warehouse through <strong>ETL/ELT</strong> pipelines (Extract, Load, Transform), typically nightly or continuously.</p>",
"ex": "CREATE TABLE dim_date AS\nWITH RECURSIVE d(day) AS (SELECT '2025-01-01' UNION ALL SELECT DATE(day, '+1 day') FROM d WHERE day < '2025-12-31')\nSELECT day, STRFTIME('%Y-%m', day) AS month, (CAST(STRFTIME('%m', day) AS INTEGER) + 2) / 3 AS quarter,\n       CASE STRFTIME('%w', day) WHEN '0' THEN 'Sun' WHEN '6' THEN 'Sat' ELSE 'Weekday' END AS day_type\nFROM d;\n\nCREATE TABLE fact_sales AS\nSELECT oi.order_id, o.ordered_at AS day, o.customer_id, oi.product_id, oi.qty, oi.qty * oi.unit_price AS revenue\nFROM order_items AS oi JOIN orders AS o ON o.id = oi.order_id\nWHERE o.status <> 'cancelled';\n\nSELECT d.quarter, ROUND(SUM(f.revenue), 2) AS revenue, SUM(f.qty) AS units\nFROM fact_sales AS f JOIN dim_date AS d ON d.day = f.day\nGROUP BY d.quarter ORDER BY d.quarter;",
"task": "<p>Using the star built in the example (copy its two CREATE statements), report revenue by <code>day_type</code> (Weekday, Sat or Sun) and product <code>category</code>: show <code>day_type</code>, <code>category</code> and <code>revenue</code> (rounded to 2 decimals), sorted by day_type, then revenue descending.</p>",
"st": "CREATE TABLE dim_date AS\nWITH RECURSIVE d(day) AS (SELECT '2025-01-01' UNION ALL SELECT DATE(day, '+1 day') FROM d WHERE day < '2025-12-31')\nSELECT day, STRFTIME('%Y-%m', day) AS month, (CAST(STRFTIME('%m', day) AS INTEGER) + 2) / 3 AS quarter,\n       CASE STRFTIME('%w', day) WHEN '0' THEN 'Sun' WHEN '6' THEN 'Sat' ELSE 'Weekday' END AS day_type\nFROM d;\n\nCREATE TABLE fact_sales AS\nSELECT oi.order_id, o.ordered_at AS day, o.customer_id, oi.product_id, oi.qty, oi.qty * oi.unit_price AS revenue\nFROM order_items AS oi JOIN orders AS o ON o.id = oi.order_id\nWHERE o.status <> 'cancelled';",
"h": "SELECT d.day_type, p.category, ROUND(SUM(f.revenue), 2) AS revenue FROM fact_sales f JOIN dim_date d ON d.day = f.day JOIN products p ON p.id = f.product_id GROUP BY d.day_type, p.category ORDER BY d.day_type, revenue DESC",
"s": "CREATE TABLE dim_date AS\nWITH RECURSIVE d(day) AS (SELECT '2025-01-01' UNION ALL SELECT DATE(day, '+1 day') FROM d WHERE day < '2025-12-31')\nSELECT day, STRFTIME('%Y-%m', day) AS month, (CAST(STRFTIME('%m', day) AS INTEGER) + 2) / 3 AS quarter,\n       CASE STRFTIME('%w', day) WHEN '0' THEN 'Sun' WHEN '6' THEN 'Sat' ELSE 'Weekday' END AS day_type\nFROM d;\n\nCREATE TABLE fact_sales AS\nSELECT oi.order_id, o.ordered_at AS day, o.customer_id, oi.product_id, oi.qty, oi.qty * oi.unit_price AS revenue\nFROM order_items AS oi JOIN orders AS o ON o.id = oi.order_id\nWHERE o.status <> 'cancelled';\n\nSELECT d.day_type, p.category, ROUND(SUM(f.revenue), 2) AS revenue\nFROM fact_sales AS f\nJOIN dim_date AS d ON d.day = f.day\nJOIN products AS p ON p.id = f.product_id\nGROUP BY d.day_type, p.category\nORDER BY d.day_type, revenue DESC;",
"deeper": "<p>Ralph Kimball's <em>The Data Warehouse Toolkit</em> defined dimensional modelling and is still the standard reference. Key ideas: declare the grain first, conformed dimensions shared across fact tables, and slowly changing dimensions for history (the previous lesson's SCD2).</p>\n<p>Modern \"lakehouse\" stacks store data as Parquet files in cloud storage and query them with engines like DuckDB, Spark, Trino or Databricks SQL, all using the SQL you know. DuckDB is worth trying on your Mac: it queries CSV and Parquet files directly with <code>SELECT * FROM 'sales.csv'</code>.</p>\n<p>CREATE TABLE ... AS SELECT (CTAS) is the workhorse of warehouse transformations: each step materialises a cleaned or aggregated table for the next.</p>",
"terms": [
[
"OLTP",
"Online transaction processing: many small reads and writes."
],
[
"OLAP",
"Online analytical processing: large aggregate queries."
],
[
"star schema",
"A fact table surrounded by dimension tables."
],
[
"fact table",
"Events or measurements at a declared grain."
],
[
"dimension table",
"Descriptive attributes used to filter and group facts."
],
[
"ETL / ELT",
"Pipelines moving data into the warehouse."
]
],
"mistakes": [
"Not declaring the fact table's grain.",
"Mixing grains in one fact table (orders and order lines).",
"Running heavy analytics on the production OLTP database."
],
"recap": [
"OLTP runs the business; OLAP analyses it.",
"Star schema: facts in the middle, dimensions around.",
"Queries: join facts to dimensions, group, aggregate.",
"CTAS builds warehouse tables."
],
"qs": [
{
"q": "What does this return?",
"w": "December 6, 2025 is a Saturday.",
"p": 1,
"c": "SELECT STRFTIME('%w', '2025-12-06');",
"a": "6"
},
{
"q": "How many days does a full 2025 dim_date contain?",
"w": "One row per day.",
"p": 1,
"c": "WITH RECURSIVE d(day) AS (SELECT '2025-01-01' UNION ALL SELECT DATE(day, '+1 day') FROM d WHERE day < '2025-12-31') SELECT COUNT(*) FROM d;",
"a": "365"
},
{
"q": "What does a fact table's \"grain\" describe?",
"w": "E.g. one row per order line.",
"o": [
"What one row represents",
"How fine its data types are",
"Its storage format"
],
"a": 0
},
{
"q": "Which kind of system is a data warehouse?",
"w": "Analytical, not transactional.",
"o": [
"OLAP",
"OLTP"
],
"a": 0
},
{
"q": "What's CREATE TABLE ... AS SELECT often called?",
"w": "The workhorse of warehouse transformations.",
"a": "CTAS"
},
{
"q": "Which table describes the who, what, when and where of facts?",
"w": "Like dim_date and dim_product.",
"o": [
"A dimension table",
"A fact table",
"A junction table"
],
"a": 0
}
]
},
{
"t": "Relational division and advanced puzzles",
"m": 16,
"db": "shop",
"b": "<p>Some questions sound simple but stump even experienced developers. The classic is <strong>relational division</strong>: \"which customers bought <em>every</em> product in the Gear category?\" Joins naturally answer \"some\"; \"all\" needs a trick. Two standard solutions:</p>\n<pre><code>-- 1. Counting: customers whose number of distinct Gear products equals the total Gear count\nSELECT o.customer_id\nFROM orders o JOIN order_items oi ON oi.order_id = o.id\nJOIN products p ON p.id = oi.product_id\nWHERE p.category = 'Gear'\nGROUP BY o.customer_id\nHAVING COUNT(DISTINCT p.id) = (SELECT COUNT(*) FROM products WHERE category = 'Gear');\n\n-- 2. Double negation: customers for whom there is NO Gear product they did NOT buy\nSELECT c.id FROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM products p WHERE p.category = 'Gear'\n  AND NOT EXISTS (SELECT 1 FROM orders o JOIN order_items oi ON oi.order_id = o.id\n                  WHERE o.customer_id = c.id AND oi.product_id = p.id));</code></pre>\n<p>The double negation mirrors logic: \"for all x, P(x)\" equals \"there is no x for which not P(x)\".</p>",
"ex": "SELECT o.customer_id, COUNT(DISTINCT p.id) AS snack_products\nFROM orders AS o\nJOIN order_items AS oi ON oi.order_id = o.id\nJOIN products AS p ON p.id = oi.product_id\nWHERE p.category = 'Snacks'\nGROUP BY o.customer_id\nORDER BY snack_products DESC, o.customer_id;\n\nSELECT COUNT(*) AS snack_products_total FROM products WHERE category = 'Snacks';",
"task": "<p>Apply division to a small required set: find customers who bought <strong>both</strong> product 1 (green tea) and product 4 (protein bar), using the counting method with <code>HAVING COUNT(DISTINCT ...) = 2</code>. Show <code>name</code>, sorted.</p>",
"st": "SELECT c.name\nFROM customers AS c\nORDER BY c.name;",
"h": "JOIN orders and order_items, WHERE oi.product_id IN (1, 4), GROUP BY c.id, c.name HAVING COUNT(DISTINCT oi.product_id) = 2",
"s": "SELECT c.name\nFROM customers AS c\nJOIN orders AS o ON o.customer_id = c.id\nJOIN order_items AS oi ON oi.order_id = o.id\nWHERE oi.product_id IN (1, 4)\nGROUP BY c.id, c.name\nHAVING COUNT(DISTINCT oi.product_id) = 2\nORDER BY c.name;",
"deeper": "<p>Other famous SQL puzzles: finding the second-highest salary (watch ties and NULLs), detecting consecutive streaks (gaps and islands), \"top N per group\", running medians, bill-of-materials explosions (recursive CTEs), and the \"Hogwarts sorting\" of matching problems. Many interview questions are variations of the patterns you now know.</p>\n<p>Joe Celko's <em>SQL for Smarties</em> and <em>SQL Puzzles and Answers</em> collect decades of these. Sites like LeetCode (Database), DataLemur and StrataScratch provide practice in interview style.</p>\n<p>When a question contains \"all\", \"every\" or \"only\", think division or NOT EXISTS; when it contains \"at least one\", think EXISTS or a join; \"none\" means an anti-join.</p>",
"terms": [
[
"relational division",
"Finding rows related to all members of another set."
],
[
"double negation",
"\"No x without y\", expressing \"for all\" with NOT EXISTS."
],
[
"counting method",
"Comparing a distinct count with the size of the required set."
]
],
"mistakes": [
"Answering \"all\" with a simple join (that gives \"some\").",
"Counting without DISTINCT, so repeats inflate the count.",
"Forgetting the required set might be empty (then everyone qualifies)."
],
"recap": [
"\"All\" questions are relational division.",
"Count distinct matches = size of the set.",
"Or: NOT EXISTS ... NOT EXISTS.",
"\"Some\" = EXISTS; \"none\" = NOT EXISTS."
],
"qs": [
{
"q": "How many customers bought every Snacks product?",
"w": "Nobody bought all three snacks.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT o.customer_id FROM orders o JOIN order_items oi ON oi.order_id = o.id JOIN products p ON p.id = oi.product_id WHERE p.category = 'Snacks' GROUP BY o.customer_id HAVING COUNT(DISTINCT p.id) = 3);",
"a": "0"
},
{
"q": "What does this return?",
"w": "The size of the set for a \"bought all Gear\" question.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE category = 'Gear';",
"a": "4"
},
{
"q": "Which question is relational division?",
"w": "\"Every\" needs division.",
"o": [
"Which customers bought every Gear product?",
"Which customers bought any Gear product?",
"Which customers bought no Gear product?"
],
"a": 0
},
{
"q": "\"For all x, P(x)\" is equivalent to...?",
"w": "The double-negation pattern.",
"o": [
"There is no x for which not P(x)",
"There is some x for which P(x)",
"There is no x for which P(x)"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Ada (three times) and Tim bought green tea.",
"p": 1,
"c": "SELECT COUNT(DISTINCT o.customer_id) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE oi.product_id = 1;",
"a": "2"
},
{
"q": "Which keyword pattern answers \"customers who bought no gear\"?",
"w": "\"None\" means an anti-join.",
"a": [
"NOT EXISTS",
"anti-join"
]
}
]
},
{
"t": "Choosing a database",
"m": 14,
"db": "shop",
"b": "<p>SQL databases aren't the only kind. Knowing the landscape helps you choose well:</p>\n<ul><li><strong>Relational</strong> (PostgreSQL, MySQL, SQLite, SQL Server, Oracle): structured data, joins, transactions, constraints. The default for most applications. PostgreSQL is the most common choice for new apps; SQLite for embedded, mobile and single-server apps.</li><li><strong>Document</strong> (MongoDB, Firestore, Couchbase): JSON documents, flexible schemas, data that's read as a unit.</li><li><strong>Key-value</strong> (Redis, DynamoDB): extremely fast lookups by key; caching, sessions, counters.</li><li><strong>Wide-column</strong> (Cassandra, ScyllaDB): massive write throughput across many machines.</li><li><strong>Graph</strong> (Neo4j): relationship-heavy queries (social networks, recommendations).</li><li><strong>Analytical/columnar</strong> (DuckDB, ClickHouse, Snowflake, BigQuery): fast aggregation over huge datasets.</li><li><strong>Vector</strong> (pgvector, Pinecone): similarity search for AI embeddings.</li></ul>\n<p>\"NoSQL\" databases trade some of SQL's guarantees (joins, transactions, schema) for scale or flexibility, and many have since added SQL-like languages back. The pragmatic default: start with PostgreSQL (or SQLite), add specialised stores only when a real need appears.</p>",
"ex": "SELECT json_object(\n         'customer', c.name,\n         'orders', (SELECT json_group_array(json_object('id', o.id, 'status', o.status))\n                    FROM orders AS o WHERE o.customer_id = c.id)\n       ) AS document\nFROM customers AS c\nWHERE c.id IN (2, 10);",
"task": "<p>Model the shop as a document store would: for each product category, output one JSON document <code>doc</code> with keys <code>category</code> and <code>products</code>, where products is an array of objects with <code>name</code> and <code>price</code>, sorted by price. Sort documents by category.</p>",
"st": "SELECT category\nFROM products\nGROUP BY category\nORDER BY category;",
"h": "SELECT json_object('category', category, 'products', json_group_array(json_object('name', name, 'price', price))) AS doc FROM (SELECT * FROM products ORDER BY price) GROUP BY category ORDER BY category",
"s": "SELECT json_object('category', category,\n                   'products', json_group_array(json_object('name', name, 'price', price))) AS doc\nFROM (SELECT category, name, price FROM products ORDER BY price)\nGROUP BY category\nORDER BY category;",
"deeper": "<p>The <strong>CAP theorem</strong> says a distributed system facing a network partition must choose between consistency and availability. Relational databases traditionally choose consistency; many NoSQL systems choose availability with \"eventual consistency\". NewSQL systems (CockroachDB, Google Spanner, YugabyteDB) offer SQL and strong consistency across regions using careful engineering (and, in Spanner's case, atomic clocks).</p>\n<p>PostgreSQL's extensions blur the categories: JSONB (documents), pgvector (vectors), PostGIS (geospatial), TimescaleDB (time series), Apache AGE (graphs). \"Just use Postgres\" is popular advice for good reasons.</p>\n<p>The skills in this course transfer everywhere: even non-relational systems are increasingly queried with SQL (DynamoDB PartiQL, Cassandra CQL, Spark SQL, MongoDB's SQL interfaces).</p>",
"terms": [
[
"NoSQL",
"Non-relational databases (document, key-value, wide-column, graph)."
],
[
"document database",
"Stores JSON-like documents."
],
[
"key-value store",
"Looks values up by key, very fast."
],
[
"CAP theorem",
"Consistency, availability, partition tolerance: pick two under partition."
],
[
"eventual consistency",
"Replicas converge over time rather than instantly."
]
],
"mistakes": [
"Choosing NoSQL for scale you don't have.",
"Using a document store for highly relational data.",
"Ignoring transactions when correctness matters (money, inventory)."
],
"recap": [
"Relational is the default; specialised stores for specific needs.",
"Document, key-value, wide-column, graph, columnar, vector.",
"CAP: trade-offs under network partitions.",
"SQL skills transfer to most systems."
],
"qs": [
{
"q": "What does this return?",
"w": "Four Gear products in the array.",
"p": 1,
"c": "SELECT json_array_length(json_group_array(name)) FROM products WHERE category = 'Gear';",
"a": "4"
},
{
"q": "Which kind of database is Redis?",
"w": "Also used as a cache.",
"o": [
"Key-value",
"Relational",
"Graph"
],
"a": 0
},
{
"q": "Which database type suits \"friends of friends who like X\" queries?",
"w": "Relationship traversal.",
"o": [
"Graph",
"Key-value",
"Columnar"
],
"a": 0
},
{
"q": "What's the sensible default database for a new web app?",
"w": "Add specialised stores when needed.",
"o": [
"A relational database like PostgreSQL",
"A graph database",
"A key-value store"
],
"a": 0
},
{
"q": "Replicas converging over time rather than instantly is called...?",
"w": "Common in distributed NoSQL systems.",
"a": "eventual consistency"
},
{
"q": "Which theorem says a partitioned distributed system must trade consistency against availability?",
"w": "Consistency, Availability, Partition tolerance.",
"a": [
"CAP",
"CAP theorem",
"the CAP theorem"
]
}
]
},
{
"t": "Final project: analytics case study",
"m": 50,
"project": true,
"db": "shop",
"b": "<p>The shop's founder asks for a single <strong>monthly KPI report</strong> for 2025 to present to investors. Write one query (CTEs encouraged) producing one row per month from <code>2025-03</code> to <code>2025-12</code>, including months with no orders if any, with:</p>\n<ul><li><code>month</code> (YYYY-MM)</li><li><code>orders</code>: non-cancelled orders placed that month</li><li><code>revenue</code>: their total value (qty × unit_price), rounded to 2 decimals, 0 if none</li><li><code>new_customers</code>: customers whose <em>first</em> non-cancelled order was that month</li><li><code>cumulative_revenue</code>: running total of revenue, rounded to 2 decimals</li><li><code>mom_growth_pct</code>: revenue change versus the previous month as a percentage, rounded to 1 decimal (NULL for the first month or when the previous month had no revenue)</li></ul>\n<p>Sort by month. This combines a calendar (recursive CTE), pre-aggregation, first-event logic, window functions and careful NULL handling: everything you've learned.</p>",
"ex": "WITH RECURSIVE months(m) AS (\n  SELECT '2025-03-01' UNION ALL SELECT DATE(m, '+1 month') FROM months WHERE m < '2025-12-01'\n)\nSELECT STRFTIME('%Y-%m', m) AS month FROM months;",
"task": "<p>Write the KPI report.</p>",
"st": "WITH RECURSIVE months(m) AS (\n  SELECT '2025-03-01' UNION ALL SELECT DATE(m, '+1 month') FROM months WHERE m < '2025-12-01'\n)\nSELECT STRFTIME('%Y-%m', m) AS month\nFROM months;",
"ck": "result\nmust: \\bover\\s*\\( | Use window functions for the running total and growth.",
"h": "CTEs: months (calendar), order_totals (per order: month, customer, total, non-cancelled), first_orders (MIN month per customer), monthly (per month: COUNT, SUM), then LEFT JOIN monthly and a new-customer count onto months; SUM(...) OVER (ORDER BY month) and LAG(...) OVER (ORDER BY month) for the last two columns.",
"s": "WITH RECURSIVE months(m) AS (\n  SELECT '2025-03-01'\n  UNION ALL\n  SELECT DATE(m, '+1 month') FROM months WHERE m < '2025-12-01'\n),\norder_totals AS (\n  SELECT o.id, o.customer_id, STRFTIME('%Y-%m', o.ordered_at) AS month, SUM(oi.qty * oi.unit_price) AS total\n  FROM orders AS o\n  JOIN order_items AS oi ON oi.order_id = o.id\n  WHERE o.status <> 'cancelled'\n  GROUP BY o.id, o.customer_id, o.ordered_at\n),\nmonthly AS (\n  SELECT month, COUNT(*) AS orders, SUM(total) AS revenue\n  FROM order_totals\n  GROUP BY month\n),\nfirst_orders AS (\n  SELECT customer_id, MIN(month) AS first_month\n  FROM order_totals\n  GROUP BY customer_id\n),\nnew_by_month AS (\n  SELECT first_month AS month, COUNT(*) AS new_customers\n  FROM first_orders\n  GROUP BY first_month\n),\nreport AS (\n  SELECT STRFTIME('%Y-%m', mo.m) AS month,\n         COALESCE(ml.orders, 0) AS orders,\n         COALESCE(ml.revenue, 0) AS revenue,\n         COALESCE(nb.new_customers, 0) AS new_customers\n  FROM months AS mo\n  LEFT JOIN monthly AS ml ON ml.month = STRFTIME('%Y-%m', mo.m)\n  LEFT JOIN new_by_month AS nb ON nb.month = STRFTIME('%Y-%m', mo.m)\n)\nSELECT month,\n       orders,\n       ROUND(revenue, 2) AS revenue,\n       new_customers,\n       ROUND(SUM(revenue) OVER (ORDER BY month), 2) AS cumulative_revenue,\n       ROUND((revenue - LAG(revenue) OVER (ORDER BY month)) * 100.0\n             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 1) AS mom_growth_pct\nFROM report\nORDER BY month;",
"deeper": "<p>This is genuinely professional analytics SQL: the kind of query behind investor updates and company dashboards. In production it would live in a dbt model or a scheduled job, with data tests on its inputs (no orphan orders, no negative quantities) and on its output (one row per month, revenue never negative).</p>\n<p>Notice how the CTE names document the logic: calendar → order totals → monthly → first orders → new customers → report → final metrics. Anyone reading it can verify each step independently. That readability is what separates maintainable SQL from clever SQL.</p>\n<p>Congratulations: you've completed the SQL course. You can query, aggregate, join, nest, model, change, secure, tune and analyse data in SQL at a level comparable to a strong university databases course plus professional analytics engineering. The Mac missions and PostgreSQL are your next step.</p>",
"terms": [
[
"KPI",
"Key performance indicator: a metric that matters to the business."
],
[
"month-over-month (MoM)",
"Change compared with the previous month."
],
[
"first-event logic",
"Finding each entity's first occurrence, for \"new\" metrics."
],
[
"calendar spine",
"The complete list of periods a report must show."
]
],
"mistakes": [
"Counting a returning customer as new each month.",
"Dividing by a previous month of zero (use NULLIF).",
"Dropping months with no orders from the report."
],
"recap": [
"Calendar spine + LEFT JOINs keep every month.",
"Pre-aggregate orders before monthly totals.",
"MIN(month) per customer finds new customers.",
"Window functions add running totals and growth."
],
"mac": "<p>Install DuckDB on your Mac (<code>brew install duckdb</code>, or download from duckdb.org), export the shop tables to CSV from DB Browser for SQLite, and run your KPI query in DuckDB with <code>CREATE TABLE orders AS SELECT * FROM 'orders.csv'</code>. Then try it in PostgreSQL with Postgres.app, swapping <code>STRFTIME('%Y-%m', d)</code> for <code>to_char(d, 'YYYY-MM')</code> and <code>DATE(m, '+1 month')</code> for <code>m + INTERVAL '1 month'</code>.</p>",
"qs": [
{
"q": "What does this return?",
"w": "Orders 17 and 18.",
"p": 1,
"c": "SELECT COUNT(*) FROM orders WHERE status <> 'cancelled' AND ordered_at LIKE '2025-12%';",
"a": "2"
},
{
"q": "What does this return?",
"w": "Grace's first order: she's a new customer in March.",
"p": 1,
"c": "SELECT MIN(ordered_at) FROM orders WHERE customer_id = 2 AND status <> 'cancelled';",
"a": "2025-03-15"
},
{
"q": "What does this return?",
"w": "10% month-over-month growth.",
"p": 1,
"c": "SELECT ROUND((110 - 100) * 100.0 / NULLIF(100, 0), 1);",
"a": "10"
},
{
"q": "Why use a calendar spine in a monthly report?",
"w": "Missing months would silently vanish.",
"o": [
"So months with no orders still appear",
"To make the query faster",
"Because GROUP BY can't group by month"
],
"a": 0
},
{
"q": "What does KPI stand for?",
"w": "A metric that matters to the business.",
"a": "key performance indicator"
},
{
"q": "How do you avoid dividing by a zero previous month?",
"w": "Division by NULL gives NULL instead of an error.",
"o": [
"NULLIF(previous, 0)",
"COALESCE(previous, 0)",
"ABS(previous)"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "SELECT 'O''Neil' = 'O' || '''' || 'Neil';",
"o": [
"1",
"0",
"An error"
],
"a": "1",
"why": "Both spell O'Neil."
},
{
"c": "SELECT COALESCE(NULL, '') IS NULL;",
"o": [
"0",
"1"
],
"a": "0",
"why": "An empty string isn't NULL in SQLite (unlike Oracle)."
},
{
"c": "SELECT '10:00' < '11:00' AND '10:30' < '10:00';",
"o": [
"0",
"1"
],
"a": "0",
"why": "'10:30' < '10:00' is false, so the whole AND is false."
},
{
"c": "SELECT LOWER(TRIM(' X ')) || '|';",
"o": [
"x|",
"x |",
"X|"
],
"a": "x|",
"why": "Trimmed and lowercased."
},
{
"c": "SELECT json_array_length('[]');",
"o": [
"0",
"NULL",
"1"
],
"a": "0",
"why": "An empty array."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM (SELECT customer_id FROM orders GROUP BY customer_id HAVING MIN(ordered_at) >= '2025-06-01');",
"o": [
"5",
"4",
"6"
],
"a": "5",
"why": "Customers whose first order came in June or later."
},
{
"c": "SELECT 7 / 2, 7 / 2.0;",
"o": [
"3 3.5",
"3.5 3.5",
"3 3"
],
"a": "3 3.5",
"why": "SQLite keeps integer division for integers."
},
{
"c": "SELECT NULLIF(5, 5) IS NULL, NULLIF(5, 6);",
"o": [
"1 5",
"0 5",
"1 NULL"
],
"a": "1 5",
"why": "NULLIF returns NULL only when equal."
},
{
"c": "WITH RECURSIVE m(d) AS (SELECT '2025-01-31' UNION ALL SELECT DATE(d, '+1 month') FROM m WHERE d < '2025-03-01') SELECT COUNT(*) FROM m;",
"o": [
"2",
"3",
"4"
],
"a": "2",
"why": "Jan 31, then \"Feb 31\" normalises to Mar 3, which stops the recursion."
},
{
"c": "SELECT SUM(x) OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) ORDER BY x DESC LIMIT 1;",
"o": [
"6",
"3",
"5"
],
"a": "6",
"why": "The running total reaches 6."
}
],
"bugs": [
{
"c": "SELECT 'It's working';",
"o": "It's working",
"tip": "Escape the apostrophe by doubling it.",
"fix": "SELECT 'It''s working';"
},
{
"c": "CREATE TABLE p (price REAL, f TEXT, t TEXT);\nINSERT INTO p VALUES (10, '2025-01-01', '2025-05-01'), (12, '2025-05-01', NULL);\nSELECT COUNT(*) FROM p WHERE f <= '2025-05-01' AND (t IS NULL OR t >= '2025-05-01');",
"o": "1",
"tip": "Closed intervals overlap on the change date. Use a half-open end.",
"fix": "CREATE TABLE p (price REAL, f TEXT, t TEXT);\nINSERT INTO p VALUES (10, '2025-01-01', '2025-05-01'), (12, '2025-05-01', NULL);\nSELECT COUNT(*) FROM p WHERE f <= '2025-05-01' AND (t IS NULL OR t > '2025-05-01');"
},
{
"c": "SELECT '09:00' < '10:00' AND '10:00' <= '10:00';",
"o": "0",
"tip": "Back-to-back sessions shouldn't count as overlapping.",
"fix": "SELECT '09:00' < '10:00' AND '10:00' < '10:00';"
},
{
"c": "CREATE TABLE s (email TEXT);\nINSERT INTO s VALUES ('A@x.com'), ('a@x.com '), ('b@x.com');\nSELECT COUNT(DISTINCT email) FROM s;",
"o": "2",
"tip": "Normalise before deduplicating.",
"fix": "CREATE TABLE s (email TEXT);\nINSERT INTO s VALUES ('A@x.com'), ('a@x.com '), ('b@x.com');\nSELECT COUNT(DISTINCT LOWER(TRIM(email))) FROM s;"
},
{
"c": "-- db: shop\nSELECT COUNT(DISTINCT o.customer_id) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE oi.product_id IN (1, 4);",
"o": "1",
"tip": "\"Bought both\" needs each customer to match both products.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM (SELECT o.customer_id FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE oi.product_id IN (1, 4) GROUP BY o.customer_id HAVING COUNT(DISTINCT oi.product_id) = 2);"
},
{
"c": "SELECT ROUND((103 - 99) * 100 / 99, 2);",
"o": "4.04",
"tip": "Integer division drops the decimals of the growth rate.",
"fix": "SELECT ROUND((103 - 99) * 100.0 / 99, 2);"
},
{
"c": "-- db: company\nSELECT name, title FROM staff WHERE salary > 100000;",
"o": "8",
"tip": "Analysts should only see how many people earn over 100,000, never their names. Aggregate.",
"fix": "-- db: company\nSELECT COUNT(*) FROM staff WHERE salary > 100000;"
},
{
"c": "-- db: shop\nSELECT STRFTIME('%Y-%m', ordered_at) AS month, COUNT(*) FROM orders WHERE ordered_at >= '2025-03-01' GROUP BY month ORDER BY month LIMIT 2;",
"o": "2025-03 2\n2025-04 1",
"tip": "Cancelled orders shouldn't count.",
"fix": "-- db: shop\nSELECT STRFTIME('%Y-%m', ordered_at) AS month, COUNT(*) FROM orders WHERE ordered_at >= '2025-03-01' AND status <> 'cancelled' GROUP BY month ORDER BY month LIMIT 2;"
}
]
});
