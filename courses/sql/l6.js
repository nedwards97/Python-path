/* generated from course-src/sql/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Performance, integrity and advanced features",
"blurb": "How databases store and find data, indexes and query plans, writing fast queries, concurrency and isolation, triggers, JSON in SQL, generated columns, and a performance tuning project.",
"lessons": [
{
"t": "How a database stores and finds data",
"m": 16,
"db": "shop",
"b": "<p>To write fast SQL you need a mental model of what the database does. Tables are stored on disk in fixed-size <strong>pages</strong> (4 KB in SQLite by default, 8 KB in PostgreSQL). Reading a page from disk is slow compared with anything in memory, so <strong>performance is mostly about how many pages a query touches</strong>.</p>\n<ul><li>A <strong>full table scan</strong> reads every page of a table. Fine for small tables; slow for millions of rows.</li><li>An <strong>index</strong> is a separate sorted structure (a <strong>B-tree</strong>) mapping column values to row locations, like a book's index. Finding one customer by email takes a handful of page reads instead of thousands.</li><li>SQLite stores each table itself as a B-tree keyed by rowid (the <code>INTEGER PRIMARY KEY</code>), so lookups by id are always fast.</li></ul>\n<p>A B-tree's height grows with the <em>logarithm</em> of the row count: a billion rows might be only 4 or 5 levels deep. That's why an indexed lookup stays fast as data grows, while a scan grows linearly.</p>\n<p>SQLite exposes its catalog in <code>sqlite_schema</code> (also called <code>sqlite_master</code>): every table, index, view and trigger with its SQL.</p>",
"ex": "SELECT type, name, tbl_name FROM sqlite_schema ORDER BY type, name;\n\nSELECT name, sql FROM sqlite_schema WHERE type = 'index';\n\nPRAGMA page_size;",
"task": "<p>Explore the catalog: list every <code>table</code> name in the shop database together with its <code>columns</code> count (use <code>pragma_table_info(name)</code> in a correlated subquery). Show <code>name</code> and <code>columns</code>, sorted by name. Exclude SQLite's internal tables (names starting with <code>sqlite_</code>).</p>",
"st": "SELECT name\nFROM sqlite_schema\nWHERE type = 'table';",
"h": "SELECT name, (SELECT COUNT(*) FROM pragma_table_info(s.name)) AS columns FROM sqlite_schema AS s WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
"s": "SELECT s.name, (SELECT COUNT(*) FROM pragma_table_info(s.name)) AS columns\nFROM sqlite_schema AS s\nWHERE s.type = 'table' AND s.name NOT LIKE 'sqlite_%'\nORDER BY s.name;",
"deeper": "<p>Notice the automatic indexes named <code>sqlite_autoindex_...</code>: SQLite creates them to enforce UNIQUE and composite PRIMARY KEY constraints. Every database does the same, which is why unique columns are always fast to search.</p>\n<p>Memory hierarchy numbers worth knowing (roughly): L1 cache ~1 ns, RAM ~100 ns, SSD read ~100 µs, network round trip within a data centre ~500 µs, spinning disk seek ~10 ms. Databases keep hot pages in a memory <strong>buffer pool</strong> (PostgreSQL's shared_buffers) to avoid disk reads.</p>\n<p>Row stores (SQLite, PostgreSQL, MySQL) keep each row's columns together, ideal for fetching and updating individual records. <strong>Column stores</strong> (DuckDB, ClickHouse, Snowflake, BigQuery) keep each column together, ideal for scanning a few columns across billions of rows in analytics.</p>",
"terms": [
[
"page",
"The fixed-size block a database reads and writes."
],
[
"full table scan",
"Reading every row of a table."
],
[
"index",
"A separate sorted structure for finding rows by column values quickly."
],
[
"B-tree",
"The balanced tree structure used by most database indexes."
],
[
"catalog",
"The database's own tables describing its schema (sqlite_schema)."
],
[
"column store",
"A database layout storing each column separately, for analytics."
]
],
"mistakes": [
"Assuming every query is fast because it's fast on small test data.",
"Thinking an index changes query results (it only changes speed).",
"Ignoring the automatic indexes behind UNIQUE constraints."
],
"recap": [
"Performance ≈ pages touched.",
"Scans read everything; indexes jump to matching rows.",
"B-trees stay shallow as data grows.",
"sqlite_schema lists every object."
],
"qs": [
{
"q": "How many tables does the shop database have?",
"w": "customers, products, orders, order_items.",
"p": 1,
"c": "SELECT COUNT(*) FROM sqlite_schema WHERE type = 'table';",
"a": "4"
},
{
"q": "What does this return?",
"w": "Automatic indexes for UNIQUE email and order_items' composite key.",
"p": 1,
"c": "SELECT COUNT(*) FROM sqlite_schema WHERE type = 'index';",
"a": "2"
},
{
"q": "What structure do most database indexes use?",
"w": "Balanced and shallow.",
"o": [
"A B-tree",
"A linked list",
"A hash of the whole table"
],
"a": 0
},
{
"q": "Does adding an index change a query's results?",
"w": "Indexes are invisible to results.",
"o": [
"Yes",
"No, only how fast it runs"
],
"a": 1
},
{
"q": "Which kind of database stores each column separately, for analytics?",
"w": "DuckDB, ClickHouse, Snowflake.",
"o": [
"A column store",
"A row store",
"A key-value store"
],
"a": 0
},
{
"q": "What's the fixed-size block that databases read from disk called?",
"w": "4 KB in SQLite by default.",
"a": [
"page",
"a page"
]
}
]
},
{
"t": "Creating indexes",
"m": 16,
"db": "shop",
"b": "<p>Create an index on columns you frequently search, join or sort by:</p>\n<pre><code>CREATE INDEX idx_orders_customer ON orders (customer_id);\nCREATE UNIQUE INDEX idx_customers_email ON customers (email);</code></pre>\n<p>Good candidates:</p>\n<ul><li><strong>Foreign keys</strong> (<code>orders.customer_id</code>): joins and \"orders for this customer\" become lookups instead of scans.</li><li>Columns in frequent <code>WHERE</code> filters (<code>status</code>, <code>ordered_at</code>).</li><li>Columns used for <code>ORDER BY</code> with <code>LIMIT</code> (latest orders), so the database reads rows already in order.</li></ul>\n<p>Costs: every index takes space and must be updated on every INSERT, UPDATE and DELETE, so writes get slower. Don't index everything; index what your real queries need. Columns with very few distinct values (a boolean) rarely benefit, unless the value you search for is rare.</p>\n<p><code>DROP INDEX name</code> removes one. Indexes never change results, only speed.</p>",
"ex": "EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1;\n\nCREATE INDEX idx_orders_customer ON orders (customer_id);\n\nEXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1;\n\nSELECT name, tbl_name FROM sqlite_schema WHERE type = 'index' AND name LIKE 'idx%';",
"task": "<p>Add the indexes the shop needs for its most common queries: an index named <code>idx_order_items_product</code> on <code>order_items(product_id)</code>, one named <code>idx_orders_status_date</code> on <code>orders(status, ordered_at)</code>, and make product names unique with a unique index named <code>idx_products_name</code>.</p>",
"st": "CREATE INDEX idx_order_items_product ON order_items (product_id);",
"ck": "noresult\nquery: SELECT name, tbl_name FROM sqlite_schema WHERE type = 'index' AND name LIKE 'idx%' ORDER BY name\nquery: SELECT name FROM pragma_index_info('idx_orders_status_date') ORDER BY seqno\nquery: SELECT \"unique\" FROM pragma_index_list('products') WHERE name = 'idx_products_name'",
"h": "CREATE INDEX idx_orders_status_date ON orders (status, ordered_at); CREATE UNIQUE INDEX idx_products_name ON products (name);",
"s": "CREATE INDEX idx_order_items_product ON order_items (product_id);\nCREATE INDEX idx_orders_status_date ON orders (status, ordered_at);\nCREATE UNIQUE INDEX idx_products_name ON products (name);",
"deeper": "<p>Index naming conventions (<code>idx_table_columns</code>) make plans and migrations readable. Some teams prefix unique indexes with <code>uq_</code>.</p>\n<p>On a live PostgreSQL database, <code>CREATE INDEX</code> locks the table against writes while it builds; <code>CREATE INDEX CONCURRENTLY</code> avoids that at the cost of a slower build. On a table with hundreds of millions of rows, that difference is the difference between a non-event and an outage.</p>\n<p>Other index types: hash indexes (equality only), GIN (arrays, JSON, full-text in PostgreSQL), GiST and SP-GiST (geometry, ranges), BRIN (huge naturally ordered tables like logs), and vector indexes (HNSW, IVF) for AI similarity search in pgvector.</p>",
"terms": [
[
"CREATE INDEX",
"Builds an index on one or more columns."
],
[
"unique index",
"An index that also forbids duplicate values."
],
[
"write amplification",
"Extra work on writes caused by maintaining indexes."
],
[
"selectivity",
"How few rows a condition matches; high selectivity benefits most from indexes."
]
],
"mistakes": [
"Indexing every column \"just in case\".",
"Forgetting to index foreign keys.",
"Indexing low-selectivity columns that match most rows."
],
"recap": [
"Index foreign keys, frequent filters and sort columns.",
"Indexes speed reads and slow writes.",
"Unique indexes also enforce uniqueness.",
"Measure with real queries, not guesses."
],
"qs": [
{
"q": "What does this return?",
"w": "The new index is the only one on products.",
"p": 1,
"c": "CREATE INDEX idx_x ON products (category);\nSELECT COUNT(*) FROM sqlite_schema WHERE type = 'index' AND tbl_name = 'products';",
"a": "1"
},
{
"q": "What does this return?",
"w": "The unique index rejects the duplicate.",
"c": "CREATE UNIQUE INDEX u ON products (name);\nINSERT INTO products (name, category, price) VALUES ('Green tea', 'Drinks', 1);",
"o": [
"An error: UNIQUE constraint failed",
"1 row inserted",
"A warning"
],
"a": 0
},
{
"q": "What's the main cost of an index?",
"w": "Every write must update every index.",
"o": [
"Extra space, and slower inserts, updates and deletes",
"Slower SELECTs",
"Different query results"
],
"a": 0
},
{
"q": "Which column most needs an index in a typical shop?",
"w": "Foreign keys are prime candidates.",
"o": [
"orders.customer_id (a foreign key used in joins)",
"products.stock",
"orders.status when there are only 4 statuses and searches match most rows"
],
"a": 0
},
{
"q": "Which PostgreSQL option builds an index without blocking writes?",
"w": "Slower to build, but no write lock.",
"a": [
"CONCURRENTLY",
"CREATE INDEX CONCURRENTLY"
]
},
{
"q": "What's a condition that matches few rows called?",
"w": "Selective conditions benefit most from indexes.",
"o": [
"Highly selective",
"Highly dense",
"Low cardinality"
],
"a": 0
}
]
},
{
"t": "Reading query plans",
"m": 16,
"db": "shop",
"b": "<p>Prefix a query with <code>EXPLAIN QUERY PLAN</code> (SQLite) or <code>EXPLAIN</code>/<code>EXPLAIN ANALYZE</code> (PostgreSQL, MySQL) to see how the database will execute it:</p>\n<ul><li><code>SCAN orders</code>: reads the whole table.</li><li><code>SEARCH orders USING INDEX idx (customer_id=?)</code>: uses an index to jump to matching rows.</li><li><code>USING COVERING INDEX</code>: everything needed is in the index, so the table isn't touched at all.</li><li><code>USE TEMP B-TREE FOR ORDER BY</code>: the result must be sorted separately (an index in the right order could avoid it).</li><li>For joins, each table gets a line in the order it's processed: typically the outer table is scanned and the inner one searched.</li></ul>\n<p>PostgreSQL's <code>EXPLAIN ANALYZE</code> actually runs the query and shows real row counts and timings per step; comparing estimated and actual rows reveals stale statistics. Reading plans is the core skill of SQL performance work.</p>",
"ex": "EXPLAIN QUERY PLAN\nSELECT c.name, o.ordered_at\nFROM customers AS c\nJOIN orders AS o ON o.customer_id = c.id\nWHERE c.city = 'London'\nORDER BY o.ordered_at;\n\nCREATE INDEX idx_orders_customer ON orders (customer_id);\nCREATE INDEX idx_customers_city ON customers (city);\n\nEXPLAIN QUERY PLAN\nSELECT c.name, o.ordered_at\nFROM customers AS c\nJOIN orders AS o ON o.customer_id = c.id\nWHERE c.city = 'London'\nORDER BY o.ordered_at;",
"task": "<p>This query is slow on a big shop: <code>SELECT ordered_at, status FROM orders WHERE customer_id = 3 ORDER BY ordered_at DESC</code>. Create one index named <code>idx_orders_cust_date</code> that lets SQLite both find customer 3's orders and return them already sorted by date, then run the query.</p>",
"st": "SELECT ordered_at, status\nFROM orders\nWHERE customer_id = 3\nORDER BY ordered_at DESC;",
"ck": "result\nquery: SELECT name FROM pragma_index_info('idx_orders_cust_date') ORDER BY seqno",
"h": "CREATE INDEX idx_orders_cust_date ON orders (customer_id, ordered_at);",
"s": "CREATE INDEX idx_orders_cust_date ON orders (customer_id, ordered_at);\nSELECT ordered_at, status\nFROM orders\nWHERE customer_id = 3\nORDER BY ordered_at DESC;",
"deeper": "<p>The optimizer chooses plans using <strong>statistics</strong> about the data (row counts, distinct values, histograms). <code>ANALYZE</code> refreshes them (in SQLite and PostgreSQL alike); after big data changes, stale statistics can make it choose a terrible plan. Autovacuum does this automatically in PostgreSQL.</p>\n<p>On tiny tables, the optimizer may ignore your index and scan, because reading one page is cheaper than reading the index and then the table. Don't panic at a SCAN on a 13-row table; test performance with realistic data volumes.</p>\n<p>Tools like pgMustard, explain.dalibo.com and the visual plans in DataGrip or pgAdmin turn PostgreSQL's plan output into readable diagrams, highlighting the slowest nodes.</p>",
"terms": [
[
"query plan",
"The steps the database chooses to execute a query."
],
[
"EXPLAIN",
"Shows the plan without (or, with ANALYZE, while) running the query."
],
[
"SCAN",
"Reading a whole table or index."
],
[
"SEARCH",
"Using an index to find specific rows."
],
[
"statistics",
"Data summaries the optimizer uses to choose plans."
]
],
"mistakes": [
"Guessing at performance instead of reading the plan.",
"Judging plans on tiny test tables.",
"Forgetting to refresh statistics after large data changes."
],
"recap": [
"EXPLAIN QUERY PLAN shows SCAN vs SEARCH.",
"Covering indexes avoid touching the table.",
"Indexes can remove separate sort steps.",
"Read plans; test with realistic data."
],
"qs": [
{
"q": "What does SCAN in a SQLite plan mean?",
"w": "SEARCH means an index lookup.",
"o": [
"The whole table (or index) is read",
"An index is used to jump to rows",
"The query was cached"
],
"a": 0
},
{
"q": "What does USING COVERING INDEX mean?",
"w": "The fastest kind of lookup.",
"o": [
"All needed columns are in the index, so the table isn't read",
"Every column is indexed",
"The index covers the whole table"
],
"a": 0
},
{
"q": "What does USE TEMP B-TREE FOR ORDER BY indicate?",
"w": "An index in the right order can avoid it.",
"o": [
"A separate sort step is needed",
"An index is used for sorting",
"The table is a B-tree"
],
"a": 0
},
{
"q": "Which PostgreSQL command runs the query and shows actual timings?",
"w": "EXPLAIN alone only estimates.",
"a": "EXPLAIN ANALYZE"
},
{
"q": "Which command refreshes the statistics the optimizer uses?",
"w": "Run after big data changes.",
"a": "ANALYZE"
},
{
"q": "What does this return?",
"w": "A two-column index.",
"p": 1,
"c": "CREATE INDEX i ON orders (customer_id, ordered_at);\nSELECT COUNT(*) FROM pragma_index_info('i');",
"a": "2"
}
]
},
{
"t": "Composite and covering indexes",
"m": 16,
"db": "shop",
"b": "<p>A <strong>composite index</strong> covers several columns, sorted by the first, then the second within ties, like a phone book sorted by last name, then first name. Column order matters:</p>\n<ul><li>An index on <code>(status, ordered_at)</code> helps <code>WHERE status = 'pending'</code> and <code>WHERE status = 'pending' AND ordered_at &gt; '2025-10-01'</code>.</li><li>It does <strong>not</strong> help <code>WHERE ordered_at &gt; '2025-10-01'</code> alone, just as a phone book sorted by last name doesn't help you find everyone named \"Ada\". This is the <strong>leftmost prefix</strong> rule.</li><li>Put equality-filtered columns first, then the range or sort column.</li></ul>\n<p>A <strong>covering index</strong> contains every column a query needs, so the database answers from the index alone: <code>CREATE INDEX idx ON orders (customer_id, ordered_at, status)</code> covers <code>SELECT ordered_at, status FROM orders WHERE customer_id = ?</code>. PostgreSQL adds non-key columns with <code>INCLUDE (status)</code>.</p>",
"ex": "CREATE INDEX idx_status_date ON orders (status, ordered_at);\n\nEXPLAIN QUERY PLAN SELECT id FROM orders WHERE status = 'pending' AND ordered_at > '2025-10-01';\nEXPLAIN QUERY PLAN SELECT id FROM orders WHERE ordered_at > '2025-10-01';\n\nCREATE INDEX idx_cover ON orders (customer_id, ordered_at, status);\nEXPLAIN QUERY PLAN SELECT ordered_at, status FROM orders WHERE customer_id = 2;",
"task": "<p>Design one index, named <code>idx_items_cover</code>, that lets this query be answered entirely from the index: <code>SELECT qty, unit_price FROM order_items WHERE product_id = 4</code>. Then run the query.</p>",
"st": "SELECT qty, unit_price\nFROM order_items\nWHERE product_id = 4;",
"ck": "result\nquery: SELECT name FROM pragma_index_info('idx_items_cover') ORDER BY seqno",
"h": "CREATE INDEX idx_items_cover ON order_items (product_id, qty, unit_price);",
"s": "CREATE INDEX idx_items_cover ON order_items (product_id, qty, unit_price);\nSELECT qty, unit_price\nFROM order_items\nWHERE product_id = 4;",
"deeper": "<p>With a range condition on one column, columns after it in the index can't be used for further seeking. For <code>WHERE a = 1 AND b &gt; 5 AND c = 2</code>, an index on <code>(a, c, b)</code> beats <code>(a, b, c)</code>: equality columns first, the range column last.</p>\n<p>Too many overlapping indexes (<code>(a)</code>, <code>(a, b)</code>, <code>(a, b, c)</code>) waste space and write time: <code>(a, b, c)</code> already serves queries on <code>a</code> and <code>(a, b)</code>. Periodically look for unused and redundant indexes (PostgreSQL's <code>pg_stat_user_indexes</code> shows usage counts).</p>\n<p>Index-only scans in PostgreSQL also depend on the visibility map (recently changed pages still need a table visit), one of the reasons VACUUM matters there.</p>",
"terms": [
[
"composite index",
"An index on several columns, sorted by the first, then the next."
],
[
"leftmost prefix",
"A composite index helps only queries using its leading columns."
],
[
"covering index",
"An index containing every column a query needs."
],
[
"INCLUDE",
"PostgreSQL syntax for extra non-key columns in an index."
]
],
"mistakes": [
"Putting a range column before equality columns.",
"Expecting an index on (a, b) to help queries on b alone.",
"Keeping redundant prefix indexes."
],
"recap": [
"Composite indexes sort by first column, then the next.",
"Only leftmost prefixes are usable.",
"Equality columns first, range/sort column last.",
"Covering indexes skip the table entirely."
],
"qs": [
{
"q": "An index on (status, ordered_at) helps which query?",
"w": "It needs the leading column.",
"o": [
"WHERE status = 'pending' AND ordered_at > '2025-10-01'",
"WHERE ordered_at > '2025-10-01'",
"WHERE customer_id = 1"
],
"a": 0
},
{
"q": "Which index best serves WHERE a = 1 AND c = 2 AND b > 5?",
"w": "Equality columns first, range last.",
"o": [
"(a, c, b)",
"(a, b, c)",
"(b, a, c)"
],
"a": 0
},
{
"q": "Does an index on (a, b, c) make a separate index on (a) redundant?",
"w": "Leftmost prefix.",
"o": [
"Yes, (a, b, c) serves queries on a",
"No"
],
"a": 0
},
{
"q": "What does this return?",
"w": "The leading column.",
"p": 1,
"c": "CREATE INDEX i ON order_items (product_id, qty, unit_price);\nSELECT name FROM pragma_index_info('i') WHERE seqno = 0;",
"a": "product_id"
},
{
"q": "What's an index containing every column a query needs called?",
"w": "The table isn't read at all.",
"a": [
"covering index",
"a covering index"
]
},
{
"q": "Which PostgreSQL clause adds non-key columns to an index?",
"w": "CREATE INDEX ... (a) INCLUDE (b).",
"a": "INCLUDE"
}
]
},
{
"t": "Writing index-friendly queries",
"m": 16,
"db": "shop",
"b": "<p>An index only helps if the database can use it. A condition that can use an index is <strong>sargable</strong> (Search ARGument ABLE). Common ways to accidentally make conditions non-sargable:</p>\n<ul><li>Wrapping the column in a function: <code>WHERE UPPER(email) = 'ADA@EXAMPLE.COM'</code> or <code>WHERE STRFTIME('%Y', ordered_at) = '2025'</code>. Rewrite as a range on the raw column: <code>WHERE ordered_at &gt;= '2025-01-01' AND ordered_at &lt; '2026-01-01'</code>. Or create an <strong>expression index</strong>: <code>CREATE INDEX ON customers (LOWER(email))</code>.</li><li>Arithmetic on the column: <code>WHERE price * 1.2 &gt; 30</code> → <code>WHERE price &gt; 25</code>.</li><li>Leading wildcards: <code>LIKE '%tea'</code> can't use a normal index; <code>LIKE 'Green%'</code> can (with the right collation).</li><li>OR across different columns often prevents a single index from being used; <code>UNION</code> of two indexed queries can be faster.</li></ul>\n<p>Also: select only the columns you need (enables covering indexes), filter early, and avoid <code>SELECT DISTINCT</code> as a fix for join mistakes.</p>",
"ex": "CREATE INDEX idx_orders_date ON orders (ordered_at);\n\nEXPLAIN QUERY PLAN SELECT id FROM orders WHERE STRFTIME('%Y-%m', ordered_at) = '2025-07';\nEXPLAIN QUERY PLAN SELECT id FROM orders WHERE ordered_at >= '2025-07-01' AND ordered_at < '2025-08-01';\n\nSELECT id FROM orders WHERE ordered_at >= '2025-07-01' AND ordered_at < '2025-08-01';",
"task": "<p>Rewrite this query so it can use an index on <code>products(price)</code>, keeping the same results: <code>SELECT name, price FROM products WHERE ROUND(price * 1.1, 2) &gt;= 22 ORDER BY price</code>. (Hint: for these prices, price × 1.1 ≥ 22 is the same as price ≥ 20.) Create the index <code>idx_products_price</code> first.</p>",
"st": "CREATE INDEX idx_products_price ON products (price);\nSELECT name, price\nFROM products\nWHERE ROUND(price * 1.1, 2) >= 22\nORDER BY price;",
"ck": "result\nmustnot: round\\s*\\(|\\*\\s*1\\.1 | Don't wrap price in calculations in the WHERE clause.\nquery: SELECT name FROM pragma_index_info('idx_products_price')",
"h": "WHERE price >= 20",
"s": "CREATE INDEX idx_products_price ON products (price);\nSELECT name, price\nFROM products\nWHERE price >= 20\nORDER BY price;",
"deeper": "<p>Implicit type conversions also defeat indexes: comparing a text column to a number (<code>WHERE phone = 5551234</code>) may force a conversion on every row. Keep literal types matching column types.</p>\n<p>The <strong>N+1 query problem</strong> is the most common performance bug in applications (not in SQL itself): loading a list, then running one query per item from app code. Fifty orders → fifty-one queries. ORMs make it easy to write accidentally; the fix is a join or an <code>IN (...)</code> query that fetches everything at once.</p>\n<p>Performance work follows a loop: find the slow query (logs, <code>pg_stat_statements</code>), read its plan, change one thing (index, rewrite), measure again. Guessing without measuring wastes time and adds unneeded indexes.</p>",
"terms": [
[
"sargable",
"A condition the database can answer with an index."
],
[
"expression index",
"An index on a computed value, like LOWER(email)."
],
[
"N+1 problem",
"One query for a list plus one query per item."
],
[
"implicit conversion",
"Automatic type conversion that can block index use."
]
],
"mistakes": [
"Applying functions to indexed columns in WHERE.",
"Leading-wildcard LIKE on large tables.",
"Running one query per row from app code."
],
"recap": [
"Keep indexed columns bare in conditions.",
"Rewrite functions as ranges; or use expression indexes.",
"Avoid leading wildcards and mismatched types.",
"Find slow queries, read plans, measure."
],
"qs": [
{
"q": "Which condition is sargable on an index on ordered_at?",
"w": "The column must be bare.",
"o": [
"ordered_at >= '2025-01-01' AND ordered_at < '2026-01-01'",
"STRFTIME('%Y', ordered_at) = '2025'",
"SUBSTR(ordered_at, 1, 4) = '2025'"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Orders 8 and 9.",
"p": 1,
"c": "SELECT COUNT(*) FROM orders WHERE ordered_at >= '2025-07-01' AND ordered_at < '2025-08-01';",
"a": "2"
},
{
"q": "Which LIKE pattern can use a normal index?",
"w": "Only a fixed prefix.",
"o": [
"'Green%'",
"'%tea'",
"'%ree%'"
],
"a": 0
},
{
"q": "What's an index on LOWER(email) called?",
"w": "It indexes a computed value.",
"o": [
"An expression index",
"A covering index",
"A partial index"
],
"a": 0
},
{
"q": "Loading 50 orders and then running one query per order for its items is called...?",
"w": "Fetch everything with one join instead.",
"a": [
"N+1 problem",
"the N+1 problem",
"N+1",
"N plus 1"
]
},
{
"q": "What does this return?",
"w": "Resistance bands, yoga mat, desk lamp.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE price >= 20;",
"a": "3"
}
]
},
{
"t": "Concurrency and isolation",
"m": 16,
"db": "shop",
"b": "<p>Real databases serve many users at once. Without care, concurrent transactions interfere:</p>\n<ul><li><strong>Dirty read</strong>: seeing another transaction's uncommitted change (which might be rolled back).</li><li><strong>Non-repeatable read</strong>: reading the same row twice in one transaction and getting different values.</li><li><strong>Phantom read</strong>: re-running a query and getting new rows.</li><li><strong>Lost update</strong>: two transactions read a value, both modify it, one overwrites the other.</li></ul>\n<p>The <strong>isolation level</strong> chooses which of these are prevented: READ COMMITTED (PostgreSQL's default) prevents dirty reads; REPEATABLE READ also prevents non-repeatable reads; SERIALIZABLE behaves as if transactions ran one at a time. Stronger isolation means more blocking or retry errors.</p>\n<p>The everyday defence against lost updates is to make updates atomic in SQL rather than read-modify-write in app code:</p>\n<pre><code>UPDATE products SET stock = stock - 1 WHERE id = 4 AND stock &gt;= 1;   -- safe\n-- vs: SELECT stock ...; (app computes stock - 1) ...; UPDATE products SET stock = 199 ...   -- race</code></pre>\n<p>Checking the number of rows changed (0 means \"out of stock\") completes the pattern. SQLite allows one writer at a time, so it's serializable by design; it's still a good habit for when you move to PostgreSQL.</p>",
"ex": "UPDATE products SET stock = stock - 1 WHERE id = 6 AND stock >= 1;\nSELECT changes() AS rows_changed;\n\nUPDATE products SET stock = stock - 1 WHERE id = 4 AND stock >= 1;\nSELECT changes() AS rows_changed, (SELECT stock FROM products WHERE id = 4) AS stock_now;",
"task": "<p>Implement a safe \"reserve 3 units of product 5\" in one atomic statement: decrease <code>stock</code> by 3 only if at least 3 are available, then show <code>reserved</code>: 1 if the update changed a row, else 0 (use <code>changes()</code>). Then attempt the same reservation for product 6 (out of stock) the same way and show its result in a second query.</p>",
"st": "UPDATE products SET stock = stock - 3 WHERE id = 5;\nSELECT 1 AS reserved;",
"ck": "result\nquery: SELECT id, stock FROM products WHERE id IN (5, 6) ORDER BY id",
"h": "UPDATE products SET stock = stock - 3 WHERE id = 5 AND stock >= 3; SELECT changes() AS reserved; then the same for id 6.",
"s": "UPDATE products SET stock = stock - 3 WHERE id = 5 AND stock >= 3;\nSELECT changes() AS reserved;\nUPDATE products SET stock = stock - 3 WHERE id = 6 AND stock >= 3;\nSELECT changes() AS reserved;",
"deeper": "<p>Databases implement isolation with <strong>locks</strong> (blocking others) and/or <strong>MVCC</strong> (multi-version concurrency control, used by PostgreSQL, MySQL InnoDB, Oracle and SQLite's WAL mode): each transaction sees a consistent snapshot, and writers create new row versions instead of overwriting. Readers never block writers.</p>\n<p><code>SELECT ... FOR UPDATE</code> (PostgreSQL, MySQL) locks the rows read, for the read-check-write cases that can't be one UPDATE. <strong>Optimistic concurrency</strong> uses a version column: <code>UPDATE ... SET ..., version = version + 1 WHERE id = ? AND version = ?</code>; zero rows changed means someone else got there first.</p>\n<p>Deadlocks happen when two transactions each wait for a lock the other holds; the database kills one. Taking locks in a consistent order (always lower id first) prevents most of them.</p>",
"terms": [
[
"isolation level",
"How strongly concurrent transactions are separated."
],
[
"dirty read",
"Reading another transaction's uncommitted data."
],
[
"lost update",
"Two concurrent updates where one overwrites the other."
],
[
"MVCC",
"Multi-version concurrency control: snapshots instead of read locks."
],
[
"optimistic concurrency",
"Detecting conflicts with a version column at write time."
],
[
"deadlock",
"Two transactions waiting on each other forever."
]
],
"mistakes": [
"Read-modify-write in app code without locks or atomic updates.",
"Ignoring the rows-changed count after a conditional update.",
"Long transactions holding locks."
],
"recap": [
"Concurrent transactions can interfere in named ways.",
"Isolation levels trade safety for concurrency.",
"Atomic UPDATE ... WHERE condition prevents lost updates.",
"MVCC, row locks and version columns are the main tools."
],
"qs": [
{
"q": "What does this return?",
"w": "Dark chocolate is out of stock, so nothing changed.",
"p": 1,
"c": "UPDATE products SET stock = stock - 1 WHERE id = 6 AND stock >= 1;\nSELECT changes();",
"a": "0"
},
{
"q": "What does this return?",
"w": "Green tea, protein bars and notebooks.",
"p": 1,
"c": "UPDATE products SET stock = stock - 10 WHERE stock >= 100;\nSELECT changes();",
"a": "3"
},
{
"q": "Which anomaly is reading another transaction's uncommitted change?",
"w": "READ COMMITTED prevents it.",
"o": [
"Dirty read",
"Phantom read",
"Lost update"
],
"a": 0
},
{
"q": "Which isolation level behaves as if transactions ran one at a time?",
"w": "The strongest level.",
"o": [
"SERIALIZABLE",
"READ COMMITTED",
"REPEATABLE READ"
],
"a": 0
},
{
"q": "What lets PostgreSQL readers avoid blocking writers?",
"w": "Each transaction sees a snapshot.",
"a": [
"MVCC",
"multi-version concurrency control"
]
},
{
"q": "What's detecting conflicts with a version column at write time called?",
"w": "Zero rows changed means retry.",
"a": [
"optimistic concurrency",
"optimistic locking",
"optimistic concurrency control"
]
}
]
},
{
"t": "Triggers",
"m": 14,
"db": "shop",
"b": "<p>A <strong>trigger</strong> runs SQL automatically when rows are inserted, updated or deleted:</p>\n<pre><code>CREATE TRIGGER trg_order_item_stock\nAFTER INSERT ON order_items\nBEGIN\n  UPDATE products SET stock = stock - NEW.qty WHERE id = NEW.product_id;\nEND;</code></pre>\n<ul><li><code>BEFORE</code> / <code>AFTER</code> / <code>INSTEAD OF</code> (for views) and <code>INSERT</code> / <code>UPDATE [OF columns]</code> / <code>DELETE</code>.</li><li><code>NEW</code> is the new row (insert, update); <code>OLD</code> is the old row (update, delete).</li><li>An optional <code>WHEN condition</code> limits when it fires.</li><li><code>SELECT RAISE(ABORT, 'message')</code> inside a trigger rejects the change with an error.</li></ul>\n<p>Common uses: audit logs (record every change with a timestamp), maintaining summary columns, enforcing complex rules that CHECK can't express. Use them sparingly: logic hidden in triggers surprises developers who don't know it's there, and chains of triggers are hard to debug.</p>",
"ex": "CREATE TABLE price_history (product_id INTEGER, old_price REAL, new_price REAL, changed_at TEXT);\n\nCREATE TRIGGER trg_price_audit\nAFTER UPDATE OF price ON products\nWHEN OLD.price <> NEW.price\nBEGIN\n  INSERT INTO price_history VALUES (NEW.id, OLD.price, NEW.price, '2025-12-31');\nEND;\n\nUPDATE products SET price = 5.0 WHERE id = 1;\nUPDATE products SET price = 5.0 WHERE id = 1;\nUPDATE products SET stock = 99 WHERE id = 2;\nSELECT * FROM price_history;",
"task": "<p>Protect stock: create a trigger <code>trg_no_oversell</code> that runs BEFORE INSERT on <code>order_items</code> and aborts with the message <code>Not enough stock</code> when the product's stock is less than the new qty; and a second trigger <code>trg_take_stock</code> AFTER INSERT that subtracts the qty from the product's stock. Then insert a line of 5 trail mixes (product 5) for order 17 at 6.0, and show product 5's <code>stock</code>.</p>",
"st": "CREATE TRIGGER trg_take_stock\nAFTER INSERT ON order_items\nBEGIN\n  UPDATE products SET stock = stock - NEW.qty WHERE id = NEW.product_id;\nEND;",
"ck": "result\nquery: SELECT name FROM sqlite_schema WHERE type = 'trigger' ORDER BY name\nquery: SELECT stock FROM products WHERE id = 5",
"h": "CREATE TRIGGER trg_no_oversell BEFORE INSERT ON order_items WHEN (SELECT stock FROM products WHERE id = NEW.product_id) < NEW.qty BEGIN SELECT RAISE(ABORT, 'Not enough stock'); END;",
"s": "CREATE TRIGGER trg_no_oversell\nBEFORE INSERT ON order_items\nWHEN (SELECT stock FROM products WHERE id = NEW.product_id) < NEW.qty\nBEGIN\n  SELECT RAISE(ABORT, 'Not enough stock');\nEND;\n\nCREATE TRIGGER trg_take_stock\nAFTER INSERT ON order_items\nBEGIN\n  UPDATE products SET stock = stock - NEW.qty WHERE id = NEW.product_id;\nEND;\n\nINSERT INTO order_items (order_id, product_id, qty, unit_price) VALUES (17, 5, 5, 6.0);\nSELECT stock FROM products WHERE id = 5;",
"deeper": "<p>PostgreSQL triggers call a separate trigger <em>function</em> (written in PL/pgSQL or another language) and can fire per row or per statement. MySQL and SQL Server have their own syntax, so triggers are among the least portable parts of SQL.</p>\n<p>Many teams prefer explicit application code, or database features like generated columns and CHECK constraints, over triggers, keeping behaviour visible. Audit logging is the use case most teams accept, and change-data-capture tools (Debezium, logical replication) now often replace audit triggers.</p>\n<p>Watch for recursive triggers (a trigger's update firing the same trigger) and for bulk operations: a per-row trigger on a million-row update runs a million times.</p>",
"terms": [
[
"trigger",
"SQL that runs automatically on INSERT, UPDATE or DELETE."
],
[
"NEW / OLD",
"The row after / before the change."
],
[
"RAISE(ABORT)",
"Rejects the change with an error from a SQLite trigger."
],
[
"audit log",
"A record of who changed what, and when."
]
],
"mistakes": [
"Hiding important business logic in triggers nobody knows about.",
"Forgetting a trigger fires per row on bulk updates.",
"Triggers that update their own table, recursing."
],
"recap": [
"CREATE TRIGGER name BEFORE/AFTER event ON table BEGIN ... END.",
"NEW and OLD access the changed row.",
"Great for audits and invariants; use sparingly.",
"Triggers are not very portable."
],
"qs": [
{
"q": "What does this return?",
"w": "OLD holds the deleted row.",
"p": 1,
"c": "CREATE TABLE log (msg TEXT);\nCREATE TRIGGER t AFTER DELETE ON customers BEGIN INSERT INTO log VALUES (OLD.name); END;\nDELETE FROM customers WHERE id = 10;\nSELECT msg FROM log;",
"a": "Barbara Liskov"
},
{
"q": "What does this return?",
"w": "A positive price passes the trigger.",
"p": 1,
"c": "CREATE TRIGGER t BEFORE INSERT ON products WHEN NEW.price < 0 BEGIN SELECT RAISE(ABORT, 'negative'); END;\nINSERT INTO products (name, category, price) VALUES ('Gift card', 'Gear', 10);\nSELECT COUNT(*) FROM products;",
"a": "14"
},
{
"q": "In an UPDATE trigger, which row is OLD?",
"w": "NEW is after.",
"o": [
"The row before the update",
"The row after the update",
"The oldest row in the table"
],
"a": 0
},
{
"q": "How many times does a row-level trigger fire for an UPDATE changing 1,000 rows?",
"w": "Once per row.",
"o": [
"1,000",
"Once",
"Never"
],
"a": 0
},
{
"q": "Which SQLite function rejects a change from inside a trigger?",
"w": "SELECT RAISE(ABORT, 'message').",
"a": [
"RAISE",
"RAISE(ABORT, ...)",
"RAISE()"
]
},
{
"q": "What's the most widely accepted use of triggers?",
"w": "Recording changes automatically.",
"o": [
"Audit logging",
"Implementing all business logic",
"Replacing foreign keys"
],
"a": 0
}
]
},
{
"t": "JSON in SQL",
"m": 16,
"db": "shop",
"b": "<p>Modern databases store and query JSON. In SQLite (3.38+):</p>\n<ul><li><code>json_extract(doc, '$.path')</code> or the operators <code>doc -&gt; '$.path'</code> (returns JSON) and <code>doc -&gt;&gt; '$.path'</code> (returns a SQL value) read inside a JSON document.</li><li><code>json_each(doc)</code> turns a JSON array (or object) into rows you can join and filter.</li><li><code>json_object(...)</code>, <code>json_array(...)</code>, <code>json_group_array(...)</code> and <code>json_group_object(...)</code> build JSON from rows, handy for APIs.</li><li><code>json_valid(text)</code> checks whether text is valid JSON.</li></ul>\n<p>PostgreSQL's <code>JSONB</code> type is the gold standard: binary storage, rich operators (<code>-&gt;</code>, <code>-&gt;&gt;</code>, <code>@&gt;</code> containment) and GIN indexes on JSON. MySQL has a JSON type too.</p>\n<p>When to use JSON: data with a variable shape (settings, event payloads, API responses you store as-is). When not to: anything you filter, join, constrain or aggregate regularly, which belongs in real columns.</p>",
"ex": "CREATE TABLE events (id INTEGER PRIMARY KEY, payload TEXT);\nINSERT INTO events (payload) VALUES\n  ('{\"type\": \"view\", \"product\": 1, \"device\": {\"os\": \"iOS\"}}'),\n  ('{\"type\": \"add_to_cart\", \"product\": 7, \"qty\": 2, \"device\": {\"os\": \"macOS\"}}'),\n  ('{\"type\": \"view\", \"product\": 7, \"tags\": [\"sale\", \"gear\"], \"device\": {\"os\": \"iOS\"}}');\n\nSELECT id, payload ->> '$.type' AS type, payload ->> '$.device.os' AS os, json_extract(payload, '$.qty') AS qty\nFROM events;\n\nSELECT e.id, t.value AS tag\nFROM events AS e, json_each(e.payload, '$.tags') AS t;\n\nSELECT json_object('id', id, 'name', name, 'price', price) AS api_row FROM products WHERE id <= 2;",
"task": "<p>Build an API response: for each order of customer 1, output one row with a column <code>doc</code> containing a JSON object with keys <code>order_id</code>, <code>status</code> and <code>items</code>, where items is a JSON array of objects with <code>product</code> (name) and <code>qty</code>, ordered by product name. Sort rows by order id.</p>",
"st": "SELECT o.id AS order_id, o.status\nFROM orders AS o\nWHERE o.customer_id = 1\nORDER BY o.id;",
"h": "SELECT json_object('order_id', o.id, 'status', o.status, 'items', (SELECT json_group_array(json_object('product', p.name, 'qty', oi.qty)) FROM (SELECT * FROM order_items oi2 ...) ...)) AS doc",
"s": "SELECT json_object(\n         'order_id', o.id,\n         'status', o.status,\n         'items', (SELECT json_group_array(json_object('product', x.name, 'qty', x.qty))\n                   FROM (SELECT p.name, oi.qty\n                         FROM order_items AS oi\n                         JOIN products AS p ON p.id = oi.product_id\n                         WHERE oi.order_id = o.id\n                         ORDER BY p.name) AS x)\n       ) AS doc\nFROM orders AS o\nWHERE o.customer_id = 1\nORDER BY o.id;",
"deeper": "<p>SQLite stores JSON as text (or JSONB blobs since 3.45 with <code>jsonb()</code>), so filtering a JSON field scans and parses every row. An expression index fixes that: <code>CREATE INDEX idx_event_type ON events (payload -&gt;&gt; '$.type')</code>. Generated columns (next lesson) are another clean option.</p>\n<p>The SQL:2016 standard added JSON functions (<code>JSON_VALUE</code>, <code>JSON_QUERY</code>, <code>JSON_TABLE</code>) and SQL:2023 a native JSON type; PostgreSQL 17 implements JSON_TABLE, which turns JSON into rows with typed columns.</p>\n<p>\"Just use JSON for everything\" (the document-database approach) trades schema enforcement for flexibility. The hybrid of relational columns for core data plus a JSON column for extras is what most mature apps settle on.</p>",
"terms": [
[
"JSON",
"A text format for nested objects and arrays."
],
[
"json_extract / ->>",
"Read a value at a path inside JSON."
],
[
"json_each",
"Turns a JSON array or object into rows."
],
[
"JSONB",
"PostgreSQL's binary, indexable JSON type."
],
[
"JSON path",
"A string like '$.device.os' addressing part of a document."
]
],
"mistakes": [
"Putting core, frequently filtered data in JSON.",
"Confusing -> (returns JSON) with ->> (returns a SQL value).",
"Filtering on JSON fields in big tables without an expression index."
],
"recap": [
">> and json_extract read values; json_each makes rows.",
"json_object and json_group_array build JSON.",
"Index JSON paths you filter on.",
"Use real columns for core data."
],
"qs": [
{
"q": "What does this return?",
"w": "A path into nested objects.",
"p": 1,
"c": "SELECT '{\"a\": {\"b\": 42}}' ->> '$.a.b';",
"a": "42"
},
{
"q": "What does this return?",
"w": "One row per array element.",
"p": 1,
"c": "SELECT COUNT(*) FROM json_each('[10, 20, 30]');",
"a": "3"
},
{
"q": "What does this return?",
"w": "Builds a JSON object.",
"p": 1,
"c": "SELECT json_object('x', 1, 'y', 'two');",
"a": "{\"x\":1,\"y\":\"two\"}"
},
{
"q": "What does this return?",
"w": "Not valid JSON.",
"p": 1,
"c": "SELECT json_valid('{\"broken\": ');",
"o": [
"0",
"1",
"NULL"
],
"a": 0
},
{
"q": "Which operator returns a plain SQL value rather than JSON?",
"w": "-> returns JSON.",
"o": [
"->>",
"->",
"@>"
],
"a": 0
},
{
"q": "Which PostgreSQL type stores JSON in an indexable binary form?",
"w": "JSON stores text.",
"a": "JSONB"
}
]
},
{
"t": "Generated columns and partial indexes",
"m": 12,
"db": "shop",
"b": "<p>Two features that keep derived data correct and indexes small:</p>\n<p><strong>Generated columns</strong> compute their value from other columns automatically (SQLite 3.31+, PostgreSQL 12+, MySQL 5.7+):</p>\n<pre><code>CREATE TABLE lines (\n  qty INTEGER NOT NULL,\n  unit_price REAL NOT NULL,\n  line_total REAL GENERATED ALWAYS AS (qty * unit_price) STORED\n);</code></pre>\n<p><code>STORED</code> computes on write and saves it (indexable); <code>VIRTUAL</code> computes on read (SQLite's default). You can't write to them, so they can never be out of date, unlike a manually maintained total.</p>\n<p><strong>Partial indexes</strong> index only rows matching a condition: <code>CREATE INDEX idx_open_orders ON orders (ordered_at) WHERE status IN ('pending', 'shipped')</code>. If only 2% of orders are open, the index is 50 times smaller and faster, and queries for open orders use it. A partial unique index enforces rules like \"only one active subscription per member\": <code>CREATE UNIQUE INDEX ... ON subscriptions (member_id) WHERE active = 1</code>.</p>",
"ex": "CREATE TABLE lines (\n  qty INTEGER NOT NULL,\n  unit_price REAL NOT NULL,\n  line_total REAL GENERATED ALWAYS AS (qty * unit_price) STORED\n);\nINSERT INTO lines (qty, unit_price) SELECT qty, unit_price FROM order_items WHERE order_id = 1;\nSELECT * FROM lines;\n\nCREATE INDEX idx_open_orders ON orders (ordered_at) WHERE status IN ('pending', 'shipped');\nEXPLAIN QUERY PLAN SELECT id FROM orders WHERE status IN ('pending', 'shipped') AND ordered_at > '2025-10-01';",
"task": "<p>Add a generated column to <code>customers</code> named <code>email_domain</code> (VIRTUAL) holding the part of the email after the <code>@</code> (NULL when email is NULL). Then show <code>email_domain</code> and the number of <code>customers</code> per domain, excluding NULL, sorted by domain. (SQLite allows adding VIRTUAL generated columns with ALTER TABLE.)</p>",
"st": "ALTER TABLE customers ADD COLUMN email_domain TEXT;\nSELECT email_domain, COUNT(*) AS customers\nFROM customers\nGROUP BY email_domain;",
"ck": "result\nmust: generated\\s+always\\s+as | Make it a generated column.",
"h": "ALTER TABLE customers ADD COLUMN email_domain TEXT GENERATED ALWAYS AS (SUBSTR(email, INSTR(email, '@') + 1)) VIRTUAL;",
"s": "ALTER TABLE customers ADD COLUMN email_domain TEXT GENERATED ALWAYS AS (SUBSTR(email, INSTR(email, '@') + 1)) VIRTUAL;\nSELECT email_domain, COUNT(*) AS customers\nFROM customers\nWHERE email_domain IS NOT NULL\nGROUP BY email_domain\nORDER BY email_domain;",
"deeper": "<p>Generated columns are often the cleanest way to index a JSON field or a normalised form of a value: add <code>email_lower GENERATED ALWAYS AS (LOWER(email)) STORED</code> with a unique index, and case-insensitive uniqueness is enforced in one line.</p>\n<p>Partial indexes appear in almost every mature PostgreSQL schema: indexing only non-deleted rows (<code>WHERE deleted_at IS NULL</code>), only unprocessed jobs, only recent data. The query's WHERE must imply the index's WHERE for the planner to use it.</p>\n<p>Both features push correctness into the database: derived values can't drift, and rules like \"one active per member\" hold even when two app servers race.</p>",
"terms": [
[
"generated column",
"A column computed automatically from others."
],
[
"STORED / VIRTUAL",
"Saved on write / computed on read."
],
[
"partial index",
"An index covering only rows that match a condition."
],
[
"partial unique index",
"Uniqueness enforced only among matching rows."
]
],
"mistakes": [
"Maintaining totals by hand that a generated column could compute.",
"Indexing a whole table when queries only touch a small subset.",
"Expecting a partial index to be used when the query doesn't imply its condition."
],
"recap": [
"GENERATED ALWAYS AS (expr) STORED | VIRTUAL.",
"Derived values that can't go stale.",
"Partial indexes: smaller, faster, targeted.",
"Partial unique indexes enforce conditional rules."
],
"qs": [
{
"q": "What does this return?",
"w": "Computed automatically.",
"p": 1,
"c": "CREATE TABLE t (a INTEGER, b INTEGER GENERATED ALWAYS AS (a * 2) VIRTUAL);\nINSERT INTO t (a) VALUES (21);\nSELECT b FROM t;",
"a": "42"
},
{
"q": "What does this return?",
"w": "Only active rows must be unique.",
"p": 1,
"c": "CREATE TABLE s (member_id INTEGER, active INTEGER);\nCREATE UNIQUE INDEX one_active ON s (member_id) WHERE active = 1;\nINSERT INTO s VALUES (1, 0), (1, 0), (1, 1);\nSELECT COUNT(*) FROM s;",
"a": "3"
},
{
"q": "Can you insert a value directly into a generated column?",
"w": "That's what keeps it correct.",
"o": [
"Yes",
"No, it's always computed"
],
"a": 1
},
{
"q": "Which generated column type is saved on write and can be indexed in all databases?",
"w": "VIRTUAL computes on read.",
"o": [
"STORED",
"VIRTUAL"
],
"a": 0
},
{
"q": "What's an index covering only rows that match a condition called?",
"w": "CREATE INDEX ... WHERE condition.",
"a": [
"partial index",
"a partial index"
]
},
{
"q": "Why is a partial index on open orders useful when 2% of orders are open?",
"w": "Index only what you query.",
"o": [
"It's far smaller and faster than indexing every order",
"It makes closed orders read-only",
"It sorts the table"
],
"a": 0
}
]
},
{
"t": "Level project: performance tuning",
"m": 35,
"project": true,
"db": "shop",
"b": "<p>The shop has grown, and three dashboard queries are slow. Your job: make them index-friendly and add the right indexes. You can't change what they return.</p>\n<ol><li><code>SELECT id, ordered_at FROM orders WHERE STRFTIME('%Y-%m', ordered_at) = '2025-10'</code></li><li><code>SELECT name FROM customers WHERE LOWER(email) = 'grace@example.com'</code></li><li><code>SELECT o.id, SUM(oi.qty) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.customer_id = 2 GROUP BY o.id</code></li></ol>\n<p>Write: an index <code>idx_orders_date</code> on <code>orders(ordered_at)</code>; an expression index <code>idx_customers_email_lower</code> on <code>customers(LOWER(email))</code>; an index <code>idx_orders_customer</code> on <code>orders(customer_id)</code>; then the three queries, with query 1 rewritten as a date range (keep 2 and 3 as they are, since the new indexes serve them). The check compares the final query's result and inspects your indexes.</p>",
"ex": "EXPLAIN QUERY PLAN SELECT id, ordered_at FROM orders WHERE STRFTIME('%Y-%m', ordered_at) = '2025-10';\nEXPLAIN QUERY PLAN SELECT name FROM customers WHERE LOWER(email) = 'grace@example.com';",
"task": "<p>Create the three indexes and run the three tuned queries.</p>",
"st": "SELECT id, ordered_at FROM orders WHERE STRFTIME('%Y-%m', ordered_at) = '2025-10';\nSELECT name FROM customers WHERE LOWER(email) = 'grace@example.com';\nSELECT o.id, SUM(oi.qty) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.customer_id = 2 GROUP BY o.id;",
"ck": "result\nmustnot: strftime | Rewrite query 1 as a range on ordered_at instead of STRFTIME.\nquery: SELECT name FROM sqlite_schema WHERE type = 'index' AND name LIKE 'idx%' ORDER BY name\nquery: SELECT sql FROM sqlite_schema WHERE name = 'idx_customers_email_lower'",
"h": "CREATE INDEX idx_customers_email_lower ON customers (LOWER(email)); query 1: WHERE ordered_at >= '2025-10-01' AND ordered_at < '2025-11-01'",
"s": "CREATE INDEX idx_orders_date ON orders (ordered_at);\nCREATE INDEX idx_customers_email_lower ON customers (LOWER(email));\nCREATE INDEX idx_orders_customer ON orders (customer_id);\n\nSELECT id, ordered_at FROM orders WHERE ordered_at >= '2025-10-01' AND ordered_at < '2025-11-01';\nSELECT name FROM customers WHERE LOWER(email) = 'grace@example.com';\nSELECT o.id, SUM(oi.qty) FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.customer_id = 2 GROUP BY o.id;",
"deeper": "<p>Run the plans again after your changes: query 1 should SEARCH using the date index, query 2 should SEARCH using the expression index (the WHERE must use exactly the indexed expression, <code>LOWER(email)</code>), and query 3 should SEARCH orders by customer. Order items are found through the existing primary key index on <code>(order_id, product_id)</code>.</p>\n<p>In real tuning you'd also check the indexes don't slow writes unacceptably, and remove any that end up unused. PostgreSQL's <code>pg_stat_statements</code> finds the queries worth tuning by total time, not just per-call time: a 5 ms query run a million times a day matters more than a 2-second monthly report.</p>\n<p>You can now do the work database engineers call \"query tuning\": read plans, rewrite non-sargable conditions, and design composite, covering, expression and partial indexes.</p>",
"terms": [
[
"query tuning",
"Making queries faster without changing their results."
],
[
"expression index",
"An index on a computed expression like LOWER(email)."
],
[
"total time",
"Per-call time × number of calls: the right priority for tuning."
],
[
"regression check",
"Verifying results are unchanged after an optimisation."
]
],
"mistakes": [
"Changing query results while \"optimising\".",
"Using a different expression in WHERE than in the expression index.",
"Tuning rare queries while frequent ones dominate total time."
],
"recap": [
"Rewrite functions on columns as ranges.",
"Expression indexes for computed lookups.",
"Index foreign keys used in joins.",
"Verify plans and results after tuning."
],
"qs": [
{
"q": "What does this return?",
"w": "Orders 13 and 14.",
"p": 1,
"c": "SELECT COUNT(*) FROM orders WHERE ordered_at >= '2025-10-01' AND ordered_at < '2025-11-01';",
"a": "2"
},
{
"q": "What does this return?",
"w": "The expression index can serve this.",
"p": 1,
"c": "SELECT name FROM customers WHERE LOWER(email) = 'grace@example.com';",
"a": "Grace Hopper"
},
{
"q": "For an expression index on LOWER(email), which WHERE can use it?",
"w": "The expression must match exactly.",
"o": [
"WHERE LOWER(email) = 'grace@example.com'",
"WHERE email = 'grace@example.com'",
"WHERE UPPER(email) = 'GRACE@EXAMPLE.COM'"
],
"a": 0
},
{
"q": "Which queries deserve tuning first?",
"w": "Total impact matters.",
"o": [
"Those with the highest total time (time × frequency)",
"The slowest single query, whatever its frequency",
"Queries with the most joins"
],
"a": 0
},
{
"q": "Why rewrite STRFTIME('%Y-%m', ordered_at) = '2025-10' as a range?",
"w": "Keep the column bare.",
"o": [
"So an index on ordered_at can be used",
"STRFTIME is deprecated",
"Ranges return more rows"
],
"a": 0
},
{
"q": "What's making queries faster without changing their results called?",
"w": "Measure, change, measure.",
"a": [
"query tuning",
"tuning",
"query optimization",
"query optimisation"
]
}
]
}
],
"predict": [
{
"c": "-- db: shop\nCREATE INDEX i ON products (price);\nSELECT COUNT(*) FROM products WHERE price > 10;",
"o": [
"6",
"13",
"1"
],
"a": "6",
"why": "Indexes don't change results."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM sqlite_schema WHERE type = 'table';",
"o": [
"4",
"2",
"6"
],
"a": "4",
"why": "Four tables."
},
{
"c": "-- db: shop\nUPDATE products SET stock = stock - 5 WHERE id = 8 AND stock >= 5;\nSELECT changes();",
"o": [
"1",
"0",
"5"
],
"a": "1",
"why": "The yoga mat has 15 in stock."
},
{
"c": "SELECT '{\"a\": [1, 2, 3]}' ->> '$.a[1]';",
"o": [
"2",
"1",
"[1, 2, 3]"
],
"a": "2",
"why": "JSON arrays are zero-based."
},
{
"c": "SELECT '{\"a\": {\"b\": 1}}' -> '$.a';",
"o": [
"{\"b\":1}",
"1",
"NULL"
],
"a": "{\"b\":1}",
"why": "-> returns JSON."
},
{
"c": "CREATE TABLE t (x INTEGER, y INTEGER GENERATED ALWAYS AS (x + 1) VIRTUAL);\nINSERT INTO t (x) VALUES (1), (2);\nSELECT SUM(y) FROM t;",
"o": [
"5",
"3",
"NULL"
],
"a": "5",
"why": "2 + 3."
},
{
"c": "CREATE TABLE t (n INTEGER);\nCREATE TRIGGER tr AFTER INSERT ON t BEGIN UPDATE t SET n = n * 10 WHERE rowid = NEW.rowid; END;\nINSERT INTO t VALUES (4);\nSELECT n FROM t;",
"o": [
"40",
"4",
"400"
],
"a": "40",
"why": "The trigger multiplies the new row once."
},
{
"c": "SELECT COUNT(*) FROM json_each('{\"x\": 1, \"y\": 2}');",
"o": [
"2",
"1",
"0"
],
"a": "2",
"why": "json_each over an object gives one row per key."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM (SELECT city FROM customers WHERE city IS NOT NULL GROUP BY city HAVING COUNT(*) > 1);",
"o": [
"3",
"2",
"0"
],
"a": "3",
"why": "London, New York and Boston are shared, so a unique index on city would fail."
},
{
"c": "SELECT json_array_length('[1, [2, 3], 4]');",
"o": [
"3",
"4",
"2"
],
"a": "3",
"why": "The nested array counts as one element."
}
],
"bugs": [
{
"c": "-- db: shop\nSELECT COUNT(*) FROM orders WHERE STRFTIME('%Y', ordered_at) = 2025;",
"o": "18",
"tip": "STRFTIME returns text; comparing to the number 2025 never matches. Better still, use a range.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM orders WHERE ordered_at >= '2025-01-01' AND ordered_at < '2026-01-01';"
},
{
"c": "-- db: shop\nUPDATE products SET stock = stock - 1 WHERE id = 6;\nSELECT stock FROM products WHERE id = 6;",
"o": "0",
"tip": "Never sell what you don't have: guard the update.",
"fix": "-- db: shop\nUPDATE products SET stock = stock - 1 WHERE id = 6 AND stock >= 1;\nSELECT stock FROM products WHERE id = 6;"
},
{
"c": "SELECT '{\"name\": \"Ada\"}' -> '$.name';",
"o": "Ada",
"tip": "-> returns JSON (with the quotes); use the operator that returns a SQL value.",
"fix": "SELECT '{\"name\": \"Ada\"}' ->> '$.name';"
},
{
"c": "CREATE TABLE t (qty INTEGER, price REAL, total REAL);\nINSERT INTO t (qty, price, total) VALUES (2, 5.0, 10.0);\nUPDATE t SET qty = 3;\nSELECT total FROM t;",
"o": "15",
"tip": "The total went stale. Let the database compute it.",
"fix": "CREATE TABLE t (qty INTEGER, price REAL, total REAL GENERATED ALWAYS AS (qty * price) VIRTUAL);\nINSERT INTO t (qty, price) VALUES (2, 5.0);\nUPDATE t SET qty = 3;\nSELECT total FROM t;"
},
{
"c": "CREATE TABLE log (n INTEGER);\nCREATE TABLE t (n INTEGER);\nCREATE TRIGGER tr BEFORE INSERT ON t BEGIN INSERT INTO log VALUES (OLD.n); END;\nINSERT INTO t VALUES (7);\nSELECT n FROM log;",
"o": "7",
"tip": "In an INSERT trigger, the new row is NEW.",
"fix": "CREATE TABLE log (n INTEGER);\nCREATE TABLE t (n INTEGER);\nCREATE TRIGGER tr BEFORE INSERT ON t BEGIN INSERT INTO log VALUES (NEW.n); END;\nINSERT INTO t VALUES (7);\nSELECT n FROM log;"
},
{
"c": "SELECT COUNT(*) FROM json_each('{\"tags\": [\"a\", \"b\", \"c\"]}');",
"o": "3",
"tip": "Point json_each at the array inside the object.",
"fix": "SELECT COUNT(*) FROM json_each('{\"tags\": [\"a\", \"b\", \"c\"]}', '$.tags');"
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers WHERE email NOT LIKE '%@example.com';",
"o": "1",
"tip": "Customers with no email at all should be counted too.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM customers WHERE email NOT LIKE '%@example.com' OR email IS NULL;"
},
{
"c": "CREATE TABLE s (member_id INTEGER, active INTEGER);\nCREATE UNIQUE INDEX one ON s (member_id);\nINSERT INTO s VALUES (1, 0);\nINSERT INTO s VALUES (1, 1);\nSELECT COUNT(*) FROM s;",
"o": "2",
"tip": "Only active rows need to be unique.",
"fix": "CREATE TABLE s (member_id INTEGER, active INTEGER);\nCREATE UNIQUE INDEX one ON s (member_id) WHERE active = 1;\nINSERT INTO s VALUES (1, 0);\nINSERT INTO s VALUES (1, 1);\nSELECT COUNT(*) FROM s;"
}
]
});
