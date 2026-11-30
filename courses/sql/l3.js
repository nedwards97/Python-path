/* generated from course-src/sql/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Subqueries, CTEs and set operations",
"blurb": "Queries inside queries: scalar, list and correlated subqueries, EXISTS, derived tables, WITH clauses (CTEs), UNION/INTERSECT/EXCEPT, and recursive queries for sequences and hierarchies.",
"lessons": [
{
"t": "Scalar subqueries",
"m": 14,
"db": "shop",
"b": "<p>A <strong>subquery</strong> is a query in parentheses inside another query. The simplest returns a single value (one row, one column), a <strong>scalar subquery</strong>, usable anywhere a value can go:</p>\n<pre><code>SELECT name, price\nFROM products\nWHERE price &gt; (SELECT AVG(price) FROM products);</code></pre>\n<p>The inner query runs first (conceptually), producing the average; the outer query compares each product to it. You can't write <code>WHERE price &gt; AVG(price)</code> directly, because WHERE works row by row while AVG needs all the rows.</p>\n<p>Scalar subqueries can also be columns: <code>SELECT name, price, price - (SELECT AVG(price) FROM products) AS vs_avg</code>. If a scalar subquery returns no rows, its value is NULL; if it returns several rows, PostgreSQL raises an error (SQLite quietly uses the first).</p>",
"ex": "SELECT name, price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products)\nORDER BY price;\n\nSELECT name, price, ROUND(price - (SELECT AVG(price) FROM products), 2) AS vs_avg\nFROM products\nORDER BY vs_avg DESC\nLIMIT 3;",
"task": "<p>Find the most recent order(s): show <code>id</code>, <code>customer_id</code> and <code>ordered_at</code> for orders placed on the latest date in the table. Use a scalar subquery (don't use LIMIT).</p>",
"st": "SELECT id, customer_id, ordered_at\nFROM orders\nORDER BY ordered_at DESC\nLIMIT 1;",
"ck": "result\nmustnot: \\blimit\\b | Use a subquery instead of LIMIT, so ties would all be included.",
"h": "WHERE ordered_at = (SELECT MAX(ordered_at) FROM orders)",
"s": "SELECT id, customer_id, ordered_at\nFROM orders\nWHERE ordered_at = (SELECT MAX(ordered_at) FROM orders);",
"deeper": "<p>Using <code>= (SELECT MAX(...))</code> instead of <code>ORDER BY ... LIMIT 1</code> returns <em>all</em> rows that tie for the top, which is often what a question really means (\"the latest orders\" if two came in on the same day).</p>\n<p>A non-correlated subquery (one that doesn't mention the outer query) is evaluated once. The optimizer treats it like a constant, so it's cheap.</p>\n<p>Scalar subqueries in SELECT run per output row if they reference the outer row (correlated, two lessons on). For large results, a join or window function is usually faster; for small ones, the subquery is often clearest.</p>",
"terms": [
[
"subquery",
"A query nested inside another query."
],
[
"scalar subquery",
"A subquery returning exactly one value."
],
[
"outer query",
"The query containing a subquery."
],
[
"non-correlated subquery",
"A subquery that doesn't reference the outer query."
]
],
"mistakes": [
"Writing WHERE price > AVG(price) (aggregates aren't allowed in WHERE).",
"A \"scalar\" subquery that can return several rows.",
"Using LIMIT 1 when ties matter."
],
"recap": [
"Subqueries go in parentheses.",
"Scalar subqueries return one value, usable anywhere.",
"They let rows be compared with whole-table aggregates.",
"= (SELECT MAX(...)) keeps ties."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "Five products are above the average price.",
"p": 1,
"c": "SELECT name FROM products WHERE price > (SELECT AVG(price) FROM products);",
"a": "5"
},
{
"q": "What does this return?",
"w": "The average product price.",
"p": 1,
"c": "SELECT ROUND((SELECT AVG(price) FROM products), 2);",
"a": "13.13"
},
{
"q": "What does this return?",
"w": "The earliest customer.",
"p": 1,
"c": "SELECT name FROM customers WHERE joined = (SELECT MIN(joined) FROM customers);",
"a": "Ada Lovelace"
},
{
"q": "What value does a scalar subquery that finds no rows produce?",
"w": "No row means no value.",
"o": [
"NULL",
"0",
"An error"
],
"a": 0
},
{
"q": "Why can't you write WHERE price > AVG(price)?",
"w": "Use a subquery.",
"o": [
"WHERE works row by row; AVG needs all rows",
"AVG only works on integers",
"price must be in GROUP BY"
],
"a": 0
},
{
"q": "What does this return?",
"w": "18 orders minus 10 customers.",
"p": 1,
"c": "SELECT (SELECT COUNT(*) FROM orders) - (SELECT COUNT(*) FROM customers);",
"a": "8"
}
]
},
{
"t": "Subqueries with IN",
"m": 12,
"db": "shop",
"b": "<p>A subquery returning one column of many rows can feed <code>IN</code>:</p>\n<pre><code>SELECT name\nFROM products\nWHERE id IN (SELECT product_id FROM order_items WHERE qty &gt;= 4);</code></pre>\n<p>Read it as \"products whose id is in the list of products ordered 4 or more at a time\". It's often the most readable way to express \"rows related to rows matching a condition\", and unlike a join it never duplicates the outer rows.</p>\n<ul><li><code>NOT IN (subquery)</code> excludes, but returns <strong>nothing</strong> if the subquery yields any NULL. Use <code>NOT EXISTS</code> when NULLs are possible.</li><li>Subqueries nest: products bought by customers in London = <code>WHERE id IN (SELECT product_id FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE customer_id IN (SELECT id FROM customers WHERE city = 'London')))</code>. Joins or CTEs read better beyond two levels.</li></ul>",
"ex": "SELECT name\nFROM products\nWHERE id IN (SELECT product_id FROM order_items WHERE qty >= 4)\nORDER BY name;\n\nSELECT name, city\nFROM customers\nWHERE id IN (SELECT customer_id FROM orders WHERE status = 'shipped');",
"task": "<p>List the names of customers who have bought anything from the <code>Gear</code> category, sorted by name. Use <code>IN</code> subqueries rather than joins.</p>",
"st": "SELECT name\nFROM customers\nORDER BY name;",
"ck": "result\nmust: \\bin\\s*\\( | Use IN with a subquery.",
"h": "WHERE id IN (SELECT customer_id FROM orders WHERE id IN (SELECT order_id FROM order_items WHERE product_id IN (SELECT id FROM products WHERE category = 'Gear')))",
"s": "SELECT name\nFROM customers\nWHERE id IN (SELECT customer_id FROM orders\n             WHERE id IN (SELECT order_id FROM order_items\n                          WHERE product_id IN (SELECT id FROM products WHERE category = 'Gear')))\nORDER BY name;",
"deeper": "<p>Optimizers usually convert <code>IN (subquery)</code> into a semi-join, so it performs like a join without duplicates. Old MySQL versions were notoriously slow with IN subqueries, which is why you'll see advice to rewrite them as joins in older articles; modern versions handle them well.</p>\n<p>Row-value IN works too in SQLite and PostgreSQL: <code>WHERE (customer_id, status) IN (SELECT customer_id, 'pending' FROM ...)</code>.</p>\n<p>For a fixed handful of values, a literal list <code>IN ('a', 'b')</code> is clearest. For long or changing lists, a subquery (or a join to a table holding the list) is better than pasting hundreds of values into SQL.</p>",
"terms": [
[
"IN subquery",
"Tests membership in a subquery's result column."
],
[
"semi-join",
"Keeping rows that have a match, without duplicating them."
],
[
"nested subquery",
"A subquery inside another subquery."
]
],
"mistakes": [
"NOT IN with a subquery that can return NULL.",
"A subquery returning more than one column inside IN.",
"Deeply nested subqueries where a join or CTE would read better."
],
"recap": [
"IN (subquery) tests membership in a list.",
"It never duplicates outer rows.",
"Avoid NOT IN when NULLs are possible.",
"Prefer CTEs or joins for deep nesting."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "Green tea, oat milk and protein bars were ordered 4 or more at a time.",
"p": 1,
"c": "SELECT name FROM products WHERE id IN (SELECT product_id FROM order_items WHERE qty >= 4);",
"a": "3"
},
{
"q": "What does this return?",
"w": "The only cancelled order was Alan's.",
"p": 1,
"c": "SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders WHERE status = 'cancelled');",
"a": "Alan Turing"
},
{
"q": "What does this return?",
"w": "The phone stand.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE id NOT IN (SELECT product_id FROM order_items);",
"a": "1"
},
{
"q": "How many columns may an IN subquery return (in standard usage)?",
"w": "One column of values.",
"o": [
"One",
"Any number",
"Exactly two"
],
"a": 0
},
{
"q": "Does WHERE id IN (subquery) ever duplicate outer rows?",
"w": "It's a semi-join.",
"o": [
"Yes, once per match",
"No"
],
"a": 1
},
{
"q": "What does this return?",
"w": "Duplicates in the list don't matter.",
"p": 1,
"c": "SELECT COUNT(*) FROM customers WHERE id IN (1, 1, 2);",
"a": "2"
}
]
},
{
"t": "Correlated subqueries and EXISTS",
"m": 16,
"db": "shop",
"b": "<p>A <strong>correlated subquery</strong> refers to the outer query's current row, so it's (conceptually) re-run for each row:</p>\n<pre><code>SELECT p.name, p.category, p.price\nFROM products AS p\nWHERE p.price &gt; (SELECT AVG(p2.price) FROM products AS p2 WHERE p2.category = p.category);</code></pre>\n<p>\"Products priced above their <em>own category's</em> average.\" The inner query uses <code>p.category</code> from the outer row.</p>\n<p><code>EXISTS (subquery)</code> is true if the subquery returns at least one row. It's the clearest way to ask \"is there a related row?\", and it stops at the first match:</p>\n<pre><code>SELECT c.name\nFROM customers AS c\nWHERE EXISTS (SELECT 1 FROM orders AS o WHERE o.customer_id = c.id AND o.status = 'pending');</code></pre>\n<p>What the subquery selects doesn't matter for EXISTS (<code>SELECT 1</code> is the convention). <code>NOT EXISTS</code> is the safest anti-join, unaffected by NULLs.</p>",
"ex": "SELECT p.name, p.category, p.price\nFROM products AS p\nWHERE p.price > (SELECT AVG(p2.price) FROM products AS p2 WHERE p2.category = p.category)\nORDER BY p.category;\n\nSELECT c.name\nFROM customers AS c\nWHERE EXISTS (SELECT 1 FROM orders AS o WHERE o.customer_id = c.id AND o.status = 'pending');\n\nSELECT c.name,\n       (SELECT COUNT(*) FROM orders AS o WHERE o.customer_id = c.id) AS orders\nFROM customers AS c\nORDER BY orders DESC, c.name\nLIMIT 4;",
"task": "<p>Find each customer's most recent order: show <code>customer_id</code>, <code>id</code> and <code>ordered_at</code> for orders where no later order exists for the same customer. Sort by customer_id.</p>",
"st": "SELECT o.customer_id, o.id, o.ordered_at\nFROM orders AS o\nORDER BY o.customer_id;",
"h": "WHERE NOT EXISTS (SELECT 1 FROM orders AS later WHERE later.customer_id = o.customer_id AND later.ordered_at > o.ordered_at)",
"s": "SELECT o.customer_id, o.id, o.ordered_at\nFROM orders AS o\nWHERE NOT EXISTS (SELECT 1 FROM orders AS later\n                  WHERE later.customer_id = o.customer_id\n                    AND later.ordered_at > o.ordered_at)\nORDER BY o.customer_id;",
"deeper": "<p>\"The latest row per group\" (also \"greatest-n-per-group\") is one of the most-asked SQL questions. You've now seen it with NOT EXISTS; it also works with a join to a grouped subquery (<code>MAX(ordered_at)</code> per customer), and most cleanly with window functions (<code>ROW_NUMBER()</code>, Level 5).</p>\n<p>Correlated subqueries <em>sound</em> slow (once per row), but optimizers often decorrelate them into joins. When they can't, an index on the subquery's lookup column (<code>orders(customer_id)</code>) makes each execution fast.</p>\n<p>EXISTS is about existence, not values, so <code>EXISTS (SELECT NULL ...)</code> is still true when a row exists. Some style guides prefer <code>SELECT 1</code> or <code>SELECT *</code>; all are equivalent.</p>",
"terms": [
[
"correlated subquery",
"A subquery that references the outer query's row."
],
[
"EXISTS",
"True if the subquery returns any rows."
],
[
"NOT EXISTS",
"True if the subquery returns no rows."
],
[
"greatest-n-per-group",
"Finding the top row(s) within each group."
],
[
"decorrelation",
"An optimizer rewriting a correlated subquery as a join."
]
],
"mistakes": [
"Forgetting to correlate (the subquery then answers for the whole table).",
"Using the same alias inside and outside so the reference is ambiguous.",
"Using NOT IN where NOT EXISTS is safer."
],
"recap": [
"Correlated subqueries use the outer row's values.",
"EXISTS tests for related rows; stops at the first.",
"NOT EXISTS is the NULL-safe anti-join.",
"Latest-per-group via NOT EXISTS (later)."
],
"qs": [
{
"q": "What does this return?",
"w": "Everyone but Barbara.",
"p": 1,
"c": "SELECT COUNT(*) FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
"a": "9"
},
{
"q": "What does this return?",
"w": "The priciest snack.",
"p": 1,
"c": "SELECT p.name FROM products p WHERE p.price = (SELECT MAX(p2.price) FROM products p2 WHERE p2.category = p.category) AND p.category = 'Snacks';",
"a": "Trail mix"
},
{
"q": "What does this return?",
"w": "A row exists, even if it contains NULL.",
"p": 1,
"c": "SELECT EXISTS (SELECT NULL);",
"a": "1"
},
{
"q": "What makes a subquery correlated?",
"w": "It depends on the current outer row.",
"o": [
"It references a column from the outer query",
"It returns several rows",
"It uses GROUP BY"
],
"a": 0
},
{
"q": "How many rows does the \"latest order per customer\" query return?",
"w": "One per customer who has ordered.",
"p": 1,
"c": "SELECT o.id FROM orders o WHERE NOT EXISTS (SELECT 1 FROM orders l WHERE l.customer_id = o.customer_id AND l.ordered_at > o.ordered_at);",
"a": "9"
},
{
"q": "Which is the NULL-safe way to find rows without a match?",
"w": "NOT IN fails when the list has NULL.",
"o": [
"NOT EXISTS",
"NOT IN",
"<> ALL"
],
"a": 0
}
]
},
{
"t": "Derived tables: subqueries in FROM",
"m": 14,
"db": "shop",
"b": "<p>A subquery in <code>FROM</code> acts as a temporary table, called a <strong>derived table</strong>. It must have an alias:</p>\n<pre><code>SELECT ROUND(AVG(order_total), 2) AS avg_order_value\nFROM (SELECT order_id, SUM(qty * unit_price) AS order_total\n      FROM order_items\n      GROUP BY order_id) AS t;</code></pre>\n<p>Derived tables let you aggregate <strong>in stages</strong>: first per order, then across orders. \"Average order value\" can't be computed in one GROUP BY, because the average must be over order totals, not over order lines.</p>\n<p>They're also how you filter on something computed in SELECT (an alias or, later, a window function): compute it in the inner query, filter in the outer.</p>",
"ex": "SELECT ROUND(AVG(order_total), 2) AS avg_order_value,\n       ROUND(MAX(order_total), 2) AS biggest_order\nFROM (SELECT order_id, SUM(qty * unit_price) AS order_total\n      FROM order_items\n      GROUP BY order_id) AS t;\n\nSELECT size, COUNT(*) AS orders\nFROM (SELECT order_id,\n             CASE WHEN SUM(qty) >= 5 THEN 'large' WHEN SUM(qty) >= 2 THEN 'medium' ELSE 'small' END AS size\n      FROM order_items\n      GROUP BY order_id) AS t\nGROUP BY size\nORDER BY orders DESC;",
"task": "<p>How many customers fall into each spending band? Compute each customer's total spend (all orders, qty × unit_price), label it <code>band</code>: <code>100+</code> if at least 100, <code>50-99</code> if at least 50, otherwise <code>under 50</code>; then count customers per band (<code>customers</code>). Only customers who have ordered count. Sort by customers descending, then band.</p>",
"st": "SELECT o.customer_id, SUM(oi.qty * oi.unit_price) AS spent\nFROM orders AS o\nJOIN order_items AS oi ON oi.order_id = o.id\nGROUP BY o.customer_id;",
"h": "SELECT band, COUNT(*) AS customers FROM (SELECT o.customer_id, CASE WHEN SUM(...) >= 100 THEN '100+' WHEN SUM(...) >= 50 THEN '50-99' ELSE 'under 50' END AS band FROM ... GROUP BY o.customer_id) AS t GROUP BY band",
"s": "SELECT band, COUNT(*) AS customers\nFROM (SELECT o.customer_id,\n             CASE\n               WHEN SUM(oi.qty * oi.unit_price) >= 100 THEN '100+'\n               WHEN SUM(oi.qty * oi.unit_price) >= 50 THEN '50-99'\n               ELSE 'under 50'\n             END AS band\n      FROM orders AS o\n      JOIN order_items AS oi ON oi.order_id = o.id\n      GROUP BY o.customer_id) AS t\nGROUP BY band\nORDER BY customers DESC, band;",
"deeper": "<p>Stacking aggregations is common: daily totals → weekly averages; per-student averages → per-major distribution. Each stage is a derived table. When the nesting gets deep, CTEs (next lesson) present the same stages top to bottom instead of inside out.</p>\n<p>PostgreSQL and SQLite require the alias on a derived table (<code>AS t</code>); SQLite is lenient, PostgreSQL before version 16 wasn't. Always add one.</p>\n<p><code>LATERAL</code> (PostgreSQL, MySQL 8) lets a derived table reference earlier tables in FROM, like a correlated subquery that returns rows: \"for each customer, their three latest orders\".</p>",
"terms": [
[
"derived table",
"A subquery in FROM used as a table."
],
[
"staged aggregation",
"Aggregating the result of an earlier aggregation."
],
[
"average order value",
"Total revenue divided by number of orders."
],
[
"LATERAL",
"Lets a FROM subquery reference earlier tables."
]
],
"mistakes": [
"Averaging order lines when you mean to average orders.",
"Forgetting the derived table's alias.",
"Repeating complex expressions instead of naming them in an inner query."
],
"recap": [
"Subqueries in FROM act as temporary tables.",
"Aggregate in stages: inner per group, outer across groups.",
"Filter on computed columns from the outer query.",
"CTEs express the same thing more readably."
],
"qs": [
{
"q": "What does this return?",
"w": "One row per order.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT order_id FROM order_items GROUP BY order_id);",
"a": "18"
},
{
"q": "What does this return?",
"w": "28 lines over 18 orders.",
"p": 1,
"c": "SELECT ROUND(AVG(n), 2) FROM (SELECT COUNT(*) AS n FROM order_items GROUP BY order_id);",
"a": "1.56"
},
{
"q": "What does this return?",
"w": "Protein bars, the best seller.",
"p": 1,
"c": "SELECT MAX(units) FROM (SELECT product_id, SUM(qty) AS units FROM order_items GROUP BY product_id);",
"a": "22"
},
{
"q": "Why can't one GROUP BY compute average order value from order_items?",
"w": "Aggregate in stages.",
"o": [
"The average must be over order totals, which need their own grouping first",
"AVG doesn't work with SUM",
"order_items has no prices"
],
"a": 0
},
{
"q": "What must every derived table have (for portability)?",
"w": "FROM (...) AS t.",
"o": [
"An alias",
"An ORDER BY",
"A GROUP BY"
],
"a": 0
},
{
"q": "Which keyword lets a FROM subquery reference earlier tables in PostgreSQL?",
"w": "JOIN LATERAL (...).",
"a": "LATERAL"
}
]
},
{
"t": "Common table expressions (WITH)",
"m": 16,
"db": "shop",
"b": "<p>A <strong>CTE</strong> (common table expression) names a subquery up front with <code>WITH</code>, then uses it like a table:</p>\n<pre><code>WITH order_totals AS (\n  SELECT order_id, SUM(qty * unit_price) AS total\n  FROM order_items\n  GROUP BY order_id\n)\nSELECT ROUND(AVG(total), 2) AS avg_order_value\nFROM order_totals;</code></pre>\n<p>Several CTEs can be chained, each using the ones before, separated by commas:</p>\n<pre><code>WITH order_totals AS (...),\n     customer_totals AS (\n       SELECT o.customer_id, SUM(t.total) AS spent\n       FROM orders o JOIN order_totals t ON t.order_id = o.id\n       GROUP BY o.customer_id\n     )\nSELECT ... FROM customer_totals ...;</code></pre>\n<p>CTEs read top to bottom like a recipe: each step has a name that explains it. They're the main tool for keeping complex analytics queries understandable, testable (you can SELECT from any step while debugging) and reusable within the query (a CTE can be referenced several times).</p>",
"ex": "WITH order_totals AS (\n  SELECT order_id, SUM(qty * unit_price) AS total\n  FROM order_items\n  GROUP BY order_id\n),\ncustomer_totals AS (\n  SELECT o.customer_id, COUNT(*) AS orders, SUM(t.total) AS spent\n  FROM orders AS o\n  JOIN order_totals AS t ON t.order_id = o.id\n  GROUP BY o.customer_id\n)\nSELECT c.name, ct.orders, ROUND(ct.spent, 2) AS spent\nFROM customer_totals AS ct\nJOIN customers AS c ON c.id = ct.customer_id\nWHERE ct.spent > (SELECT AVG(spent) FROM customer_totals)\nORDER BY spent DESC;",
"task": "<p>Using CTEs, find the best-selling product in each category by units sold. Step 1: <code>units</code> per product (product_id, units). Step 2: the max units per category. Final: show <code>category</code>, <code>product</code> (name) and <code>units</code> for products whose units equal their category's max. Sort by category.</p>",
"st": "WITH product_units AS (\n  SELECT product_id, SUM(qty) AS units\n  FROM order_items\n  GROUP BY product_id\n)\nSELECT * FROM product_units;",
"ck": "result\nmust: \\bwith\\b | Use a WITH clause.",
"h": "Add category_max AS (SELECT p.category, MAX(pu.units) AS max_units FROM product_units pu JOIN products p ON p.id = pu.product_id GROUP BY p.category), then join products, product_units and category_max on category and units = max_units.",
"s": "WITH product_units AS (\n  SELECT product_id, SUM(qty) AS units\n  FROM order_items\n  GROUP BY product_id\n),\ncategory_max AS (\n  SELECT p.category, MAX(pu.units) AS max_units\n  FROM product_units AS pu\n  JOIN products AS p ON p.id = pu.product_id\n  GROUP BY p.category\n)\nSELECT p.category, p.name AS product, pu.units\nFROM product_units AS pu\nJOIN products AS p ON p.id = pu.product_id\nJOIN category_max AS cm ON cm.category = p.category AND cm.max_units = pu.units\nORDER BY p.category;",
"deeper": "<p>CTEs were added in SQL:1999; SQLite got them in 2014, MySQL in 8.0 (2018). Some databases materialise a CTE (compute it once and store it), which can help or hurt; PostgreSQL 12+ inlines simple CTEs unless you write <code>AS MATERIALIZED</code>.</p>\n<p>Analytics engineering tools like dbt are built around the same idea at a larger scale: each model is a named SELECT, models reference each other, and the tool runs them in dependency order. Learning to think in CTE steps transfers directly.</p>\n<p>A good CTE name describes the grain and content: <code>order_totals</code> (one row per order), <code>customer_totals</code> (one row per customer). Then the final SELECT almost explains itself.</p>",
"terms": [
[
"CTE",
"Common table expression: a named subquery defined with WITH."
],
[
"WITH",
"The keyword introducing one or more CTEs."
],
[
"materialise",
"Compute and store a result for reuse."
],
[
"pipeline",
"A sequence of named transformation steps."
]
],
"mistakes": [
"Forgetting the comma between CTEs, or adding one before the final SELECT.",
"Giving CTEs vague names like t1, t2.",
"Referencing a CTE defined later in the list."
],
"recap": [
"WITH name AS (query) defines a reusable step.",
"Chain steps with commas; later steps use earlier ones.",
"Read and debug top to bottom.",
"Name CTEs after their grain and content."
],
"qs": [
{
"q": "What does this return?",
"w": "A CTE used like a table.",
"p": 1,
"c": "WITH t AS (SELECT 2 AS x UNION ALL SELECT 3) SELECT SUM(x) FROM t;",
"a": "5"
},
{
"q": "What does this return?",
"w": "b builds on a.",
"p": 1,
"c": "WITH a AS (SELECT 10 AS n), b AS (SELECT n * 2 AS n FROM a) SELECT n FROM b;",
"a": "20"
},
{
"q": "What does this return?",
"w": "Orders with at least 5 items.",
"p": 1,
"c": "WITH totals AS (SELECT order_id, SUM(qty) AS q FROM order_items GROUP BY order_id) SELECT COUNT(*) FROM totals WHERE q >= 5;",
"a": "6"
},
{
"q": "Can a CTE be referenced more than once in the main query?",
"w": "That's one advantage over repeating a subquery.",
"o": [
"Yes",
"No"
],
"a": 0
},
{
"q": "What separates two CTEs?",
"w": "WITH a AS (...), b AS (...)",
"o": [
"A comma",
"A semicolon",
"The word AND"
],
"a": 0
},
{
"q": "What does CTE stand for?",
"w": "Defined with WITH.",
"a": "common table expression"
}
]
},
{
"t": "Combining results: UNION",
"m": 14,
"db": "school",
"b": "<p><code>UNION</code> stacks the results of two queries <em>vertically</em> (joins combine horizontally):</p>\n<pre><code>SELECT name, 'student' AS role FROM students\nUNION ALL\nSELECT name, 'teacher' FROM teachers;</code></pre>\n<ul><li>Both queries must return the same number of columns, with compatible types. Column names come from the first query.</li><li><code>UNION ALL</code> keeps every row. Plain <code>UNION</code> removes duplicates (and is slower, because it must check).</li><li>ORDER BY and LIMIT go at the very end and apply to the combined result.</li></ul>\n<p>Uses: combining similar data from different tables (current and archived orders), building lists (everyone in the school), and emulating features like subtotals or FULL JOIN.</p>",
"ex": "SELECT name, 'student' AS role FROM students\nUNION ALL\nSELECT name, 'teacher' FROM teachers\nORDER BY role, name;\n\nSELECT major AS label FROM students WHERE major IS NOT NULL\nUNION\nSELECT dept FROM teachers\nORDER BY label;",
"task": "<p>Build an enrollment summary with a total row: one row per course <code>code</code> with <code>students</code> (fall 2025 enrollments), followed by a final row with code <code>TOTAL</code> and the total enrollments. Show courses with at least one enrollment, in code order, with TOTAL last.</p>",
"st": "SELECT c.code, COUNT(*) AS students\nFROM enrollments AS e\nJOIN courses AS c ON c.id = e.course_id\nWHERE e.term = '2025-fall'\nGROUP BY c.code;",
"h": "Add UNION ALL SELECT 'TOTAL', COUNT(*) FROM enrollments WHERE term = '2025-fall'. To sort by an expression, wrap the union: SELECT code, students FROM (...) ORDER BY code = 'TOTAL', code.",
"s": "SELECT code, students\nFROM (SELECT c.code, COUNT(*) AS students\n      FROM enrollments AS e\n      JOIN courses AS c ON c.id = e.course_id\n      WHERE e.term = '2025-fall'\n      GROUP BY c.code\n      UNION ALL\n      SELECT 'TOTAL', COUNT(*)\n      FROM enrollments\n      WHERE term = '2025-fall')\nORDER BY code = 'TOTAL', code;",
"deeper": "<p>Prefer <code>UNION ALL</code> unless you specifically need duplicates removed: it's faster and doesn't silently merge rows that happen to be identical (two students named Sam).</p>\n<p>An ORDER BY on a compound query (a UNION) can only name result columns in SQLite, so to sort by an expression like <code>code = 'TOTAL'</code> you wrap the union in a subquery. False (0) sorts before true (1), which puts TOTAL last. Another common approach is an explicit sort column in each branch.</p>\n<p>Union-based subtotals are how you emulate <code>ROLLUP</code> in databases that lack it. Each branch can group at a different level: detail rows, then category subtotals, then the grand total.</p>",
"terms": [
[
"UNION",
"Stacks two results and removes duplicates."
],
[
"UNION ALL",
"Stacks two results, keeping all rows."
],
[
"set operation",
"Combining whole results: UNION, INTERSECT, EXCEPT."
],
[
"union-compatible",
"Same number of columns with compatible types."
]
],
"mistakes": [
"Different numbers of columns in each branch.",
"Using UNION when duplicates are meaningful.",
"Putting ORDER BY in the first branch instead of at the end."
],
"recap": [
"UNION stacks results vertically.",
"UNION ALL keeps duplicates and is faster.",
"Branches need matching column counts.",
"ORDER BY applies to the whole union."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "7 students + 4 teachers.",
"p": 1,
"c": "SELECT name FROM students UNION ALL SELECT name FROM teachers;",
"a": "11"
},
{
"q": "What does this return?",
"w": "UNION removes the duplicate 1.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT 1 UNION SELECT 1 UNION SELECT 2);",
"a": "2"
},
{
"q": "What does this return?",
"w": "UNION ALL keeps everything.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT 1 UNION ALL SELECT 1 UNION ALL SELECT 2);",
"a": "3"
},
{
"q": "Where do the column names of a union come from?",
"w": "Name columns in the first branch.",
"o": [
"The first query",
"The last query",
"Whichever is longest"
],
"a": 0
},
{
"q": "Which is faster when duplicates don't matter?",
"w": "No duplicate checking.",
"o": [
"UNION ALL",
"UNION"
],
"a": 0
},
{
"q": "How many rows does this return?",
"w": "Computer Science, Mathematics, Chemistry, English and Kinesiology.",
"p": 1,
"c": "SELECT dept FROM teachers UNION SELECT major FROM students WHERE major IS NOT NULL;",
"a": "5"
}
]
},
{
"t": "INTERSECT and EXCEPT",
"m": 12,
"db": "school",
"b": "<p>The other two set operations compare whole rows between two results:</p>\n<ul><li><code>INTERSECT</code>: rows that appear in <strong>both</strong>.</li><li><code>EXCEPT</code> (Oracle: <code>MINUS</code>): rows in the first that are <strong>not</strong> in the second.</li></ul>\n<pre><code>-- students taking both CS101 and MATH120\nSELECT student_id FROM enrollments WHERE course_id = 1\nINTERSECT\nSELECT student_id FROM enrollments WHERE course_id = 3;</code></pre>\n<p>Both remove duplicates. They compare entire rows, so they're a quick way to check whether two queries give the same result: <code>(A EXCEPT B)</code> and <code>(B EXCEPT A)</code> should both be empty.</p>\n<p>They often read more naturally than the equivalent EXISTS / NOT EXISTS, and unlike <code>NOT IN</code>, they treat NULLs as equal to each other.</p>",
"ex": "SELECT student_id FROM enrollments WHERE course_id = 1\nINTERSECT\nSELECT student_id FROM enrollments WHERE course_id = 3;\n\nSELECT id FROM courses\nEXCEPT\nSELECT course_id FROM enrollments;",
"task": "<p>Which students took a Mathematics course (MATH120 or MATH210) in fall 2025 but no Computer Science course (CS101 or CS201) that term? Show their <code>name</code>, sorted. Use EXCEPT on student ids, then look up the names.</p>",
"st": "SELECT name\nFROM students\nORDER BY name;",
"ck": "result\nmust: \\bexcept\\b | Use EXCEPT.",
"h": "WHERE id IN (SELECT e.student_id FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE c.code LIKE 'MATH%' AND e.term = '2025-fall' EXCEPT SELECT ... c.code LIKE 'CS%' ...)",
"s": "SELECT name\nFROM students\nWHERE id IN (\n  SELECT e.student_id FROM enrollments AS e JOIN courses AS c ON c.id = e.course_id\n  WHERE c.code LIKE 'MATH%' AND e.term = '2025-fall'\n  EXCEPT\n  SELECT e.student_id FROM enrollments AS e JOIN courses AS c ON c.id = e.course_id\n  WHERE c.code LIKE 'CS%' AND e.term = '2025-fall'\n)\nORDER BY name;",
"deeper": "<p>The SQL standard also defines <code>INTERSECT ALL</code> and <code>EXCEPT ALL</code>, which respect duplicate counts (PostgreSQL supports them; SQLite doesn't).</p>\n<p>Testing query rewrites with EXCEPT is a professional habit: when you optimise or refactor a query, run <code>old EXCEPT new</code> and <code>new EXCEPT old</code> on real data. Two empty results give strong confidence nothing changed.</p>\n<p>Set operations come straight from the relational algebra Codd defined in 1970: union, intersection, difference, plus selection (WHERE), projection (SELECT columns) and join. SQL is a practical dressing of that algebra.</p>",
"terms": [
[
"INTERSECT",
"Rows present in both results."
],
[
"EXCEPT",
"Rows in the first result but not the second."
],
[
"MINUS",
"Oracle's name for EXCEPT."
],
[
"relational algebra",
"The mathematical operations underlying SQL."
]
],
"mistakes": [
"Mismatched column counts between the two queries.",
"Expecting EXCEPT to compare only one column of multi-column rows.",
"Forgetting both remove duplicates."
],
"recap": [
"INTERSECT: in both. EXCEPT: in the first only.",
"They compare whole rows and remove duplicates.",
"Use EXCEPT both ways to compare two queries.",
"NULLs compare as equal in set operations."
],
"qs": [
{
"q": "What does this return?",
"w": "Amara and Ben took both.",
"c": "SELECT student_id FROM enrollments WHERE course_id = 1 INTERSECT SELECT student_id FROM enrollments WHERE course_id = 3;",
"o": [
"1 and 2 (two rows)",
"1 only",
"1, 2 and 5"
],
"a": 0
},
{
"q": "What does this return?",
"w": "CS305 has no enrollments.",
"p": 1,
"c": "SELECT id FROM courses EXCEPT SELECT course_id FROM enrollments;",
"a": "7"
},
{
"q": "What does this return?",
"w": "Set operations treat NULLs as equal.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT NULL INTERSECT SELECT NULL);",
"a": "1"
},
{
"q": "What is Oracle's name for EXCEPT?",
"w": "Same meaning.",
"a": "MINUS"
},
{
"q": "How do you check two queries return identical results?",
"w": "Row counts alone can hide differences.",
"o": [
"Run A EXCEPT B and B EXCEPT A; both should be empty",
"Compare their row counts",
"Run A UNION B"
],
"a": 0
},
{
"q": "What does this return?",
"w": "1 isn't in the second result.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT 1 EXCEPT SELECT 2);",
"a": "1"
}
]
},
{
"t": "Recursive CTEs: generating sequences",
"m": 16,
"db": "company",
"b": "<p>A <strong>recursive CTE</strong> refers to itself, building rows step by step. The structure is always:</p>\n<pre><code>WITH RECURSIVE numbers(n) AS (\n  SELECT 1                              -- anchor: the starting row(s)\n  UNION ALL\n  SELECT n + 1 FROM numbers WHERE n &lt; 10   -- recursive step: builds on the last rows\n)\nSELECT n FROM numbers;</code></pre>\n<p>The database runs the anchor, then repeatedly runs the recursive part on the rows produced in the previous round, until a round produces nothing. The <code>WHERE</code> is the stopping condition; forget it and the query runs forever (or until a limit stops it).</p>\n<p>The classic practical use is a <strong>calendar</strong>: generate every date in a range, then left-join data onto it so days with no activity still appear.</p>\n<pre><code>WITH RECURSIVE days(day) AS (\n  SELECT '2025-11-01'\n  UNION ALL\n  SELECT DATE(day, '+1 day') FROM days WHERE day &lt; '2025-11-07'\n)\nSELECT day FROM days;</code></pre>",
"ex": "WITH RECURSIVE numbers(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM numbers WHERE n < 5\n)\nSELECT n, n * n AS square FROM numbers;\n\nWITH RECURSIVE months(m) AS (\n  SELECT '2025-01-01'\n  UNION ALL\n  SELECT DATE(m, '+1 month') FROM months WHERE m < '2025-06-01'\n)\nSELECT STRFTIME('%Y-%m', m) AS month FROM months;",
"task": "<p>The <code>visits</code> table has a row per day for 2025-11-01 to 2025-11-14. Generate all dates from <code>2025-10-30</code> to <code>2025-11-16</code> and show each <code>day</code> with its <code>visitors</code> (0 when there's no row). Sort by day.</p>",
"st": "SELECT day, visitors\nFROM visits\nORDER BY day;",
"h": "WITH RECURSIVE days(day) AS (SELECT '2025-10-30' UNION ALL SELECT DATE(day, '+1 day') FROM days WHERE day < '2025-11-16') SELECT d.day, COALESCE(v.visitors, 0) AS visitors FROM days d LEFT JOIN visits v ON v.day = d.day",
"s": "WITH RECURSIVE days(day) AS (\n  SELECT '2025-10-30'\n  UNION ALL\n  SELECT DATE(day, '+1 day') FROM days WHERE day < '2025-11-16'\n)\nSELECT d.day, COALESCE(v.visitors, 0) AS visitors\nFROM days AS d\nLEFT JOIN visits AS v ON v.day = d.day\nORDER BY d.day;",
"deeper": "<p>Recursive CTEs make SQL Turing-complete: people have written Sudoku solvers, Mandelbrot renderers and graph searches in them. That power has a cost: a missing stopping condition loops forever. PostgreSQL and SQLite keep going until memory or a limit stops them; SQL Server stops at 100 levels by default (<code>OPTION (MAXRECURSION n)</code>). Adding <code>LIMIT</code> to the outer query is a cheap safety net in SQLite.</p>\n<p>PostgreSQL has <code>generate_series(1, 10)</code> and <code>generate_series('2025-11-01'::date, '2025-11-14', '1 day')</code> built in, so recursion isn't needed for simple sequences there.</p>\n<p>In the recursive step, use <code>UNION ALL</code>. Plain <code>UNION</code> removes duplicates each round, which can be used to stop cycles in graphs but costs time.</p>",
"terms": [
[
"recursive CTE",
"A CTE that references itself to build rows iteratively."
],
[
"anchor member",
"The non-recursive starting query."
],
[
"recursive member",
"The part that builds new rows from the previous round."
],
[
"termination condition",
"The WHERE that eventually stops recursion."
],
[
"generate_series",
"PostgreSQL's built-in sequence generator."
]
],
"mistakes": [
"Forgetting the stopping condition.",
"Using UNION instead of UNION ALL by accident.",
"Generating dates as text in the wrong format, so the comparison never stops."
],
"recap": [
"WITH RECURSIVE: anchor UNION ALL recursive step.",
"Repeats until a round returns no rows.",
"Always include a stopping condition.",
"Calendars + LEFT JOIN show days with no data."
],
"qs": [
{
"q": "What does this return?",
"w": "1 + 2 + ... + 10.",
"p": 1,
"c": "WITH RECURSIVE t(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM t WHERE n < 10) SELECT SUM(n) FROM t;",
"a": "55"
},
{
"q": "What does this return?",
"w": "64 < 100, so one more doubling happens.",
"p": 1,
"c": "WITH RECURSIVE t(n) AS (SELECT 1 UNION ALL SELECT n * 2 FROM t WHERE n < 100) SELECT MAX(n) FROM t;",
"a": "128"
},
{
"q": "What does this return?",
"w": "Feb 26, 27, 28, Mar 1, Mar 2.",
"p": 1,
"c": "WITH RECURSIVE d(day) AS (SELECT '2025-02-26' UNION ALL SELECT DATE(day, '+1 day') FROM d WHERE day < '2025-03-02') SELECT COUNT(*) FROM d;",
"a": "5"
},
{
"q": "What are the two parts of a recursive CTE called?",
"w": "Joined by UNION ALL.",
"o": [
"The anchor member and the recursive member",
"The base table and the view",
"The head and the tail"
],
"a": 0
},
{
"q": "What happens if the recursive step has no stopping condition?",
"w": "Always include the WHERE.",
"o": [
"It keeps producing rows until a limit or error stops it",
"It runs exactly once",
"The database adds one automatically"
],
"a": 0
},
{
"q": "Which PostgreSQL function generates sequences without recursion?",
"w": "generate_series(1, 10).",
"a": [
"generate_series",
"generate_series()"
]
}
]
},
{
"t": "Recursive CTEs: hierarchies",
"m": 16,
"db": "company",
"b": "<p>Recursive CTEs shine on hierarchies stored as <code>parent_id</code> columns. \"Everyone in Ken's organisation, at any depth\":</p>\n<pre><code>WITH RECURSIVE org(id, name, manager_id, depth) AS (\n  SELECT id, name, manager_id, 0 FROM staff WHERE name = 'Ken'    -- anchor: the root\n  UNION ALL\n  SELECT s.id, s.name, s.manager_id, org.depth + 1\n  FROM staff AS s\n  JOIN org ON s.manager_id = org.id                              -- children of the previous level\n)\nSELECT name, depth FROM org;</code></pre>\n<p>Each round finds the direct reports of the people found in the previous round. It stops when a round finds nobody new. Tracking <code>depth</code> (and often a <code>path</code> string like <code>'Rosa > Ken > Tomas'</code>) makes the structure visible.</p>\n<p>Walking <em>up</em> works the same way: start from one employee and join to their manager each round, giving the chain of command.</p>",
"ex": "WITH RECURSIVE org(id, name, depth, path) AS (\n  SELECT id, name, 0, name FROM staff WHERE manager_id IS NULL\n  UNION ALL\n  SELECT s.id, s.name, org.depth + 1, org.path || ' > ' || s.name\n  FROM staff AS s\n  JOIN org ON s.manager_id = org.id\n)\nSELECT SUBSTR('            ', 1, depth * 2) || name AS chart, path\nFROM org\nORDER BY path;",
"task": "<p>Show Hugo's chain of command, from Hugo up to the CEO: <code>name</code> and <code>level</code> (0 for Hugo, 1 for his manager, and so on). Sort by level.</p>",
"st": "SELECT name\nFROM staff\nWHERE name = 'Hugo';",
"h": "WITH RECURSIVE chain(id, name, manager_id, level) AS (SELECT id, name, manager_id, 0 FROM staff WHERE name = 'Hugo' UNION ALL SELECT s.id, s.name, s.manager_id, chain.level + 1 FROM staff s JOIN chain ON s.id = chain.manager_id)",
"s": "WITH RECURSIVE chain(id, name, manager_id, level) AS (\n  SELECT id, name, manager_id, 0 FROM staff WHERE name = 'Hugo'\n  UNION ALL\n  SELECT s.id, s.name, s.manager_id, chain.level + 1\n  FROM staff AS s\n  JOIN chain ON s.id = chain.manager_id\n)\nSELECT name, level\nFROM chain\nORDER BY level;",
"deeper": "<p>Hierarchical data can contain cycles by mistake (A manages B, B manages A), which makes naive recursion loop forever. Defend by tracking the path and stopping when an id reappears (<code>WHERE path NOT LIKE '%/' || s.id || '/%'</code>), or with PostgreSQL 14's <code>CYCLE</code> clause.</p>\n<p>Other ways to store trees: <strong>materialised path</strong> (store <code>'/1/2/4/'</code> in each row, so subtrees are a LIKE prefix query), <strong>nested sets</strong> (left/right numbers; fast reads, slow writes) and <strong>closure tables</strong> (a table of every ancestor-descendant pair). PostgreSQL's <code>ltree</code> extension specialises in paths. The adjacency list plus recursive CTEs is the simplest and usually good enough.</p>\n<p>Graph questions in general (shortest routes, friends of friends) can be written as recursive CTEs, though dedicated graph databases and extensions exist for heavy use.</p>",
"terms": [
[
"hierarchy",
"Data arranged as parents and children."
],
[
"adjacency list",
"Each row stores its parent's id."
],
[
"depth",
"How many levels below the root a row is."
],
[
"path",
"The chain of ancestors leading to a row."
],
[
"cycle",
"A loop in supposedly hierarchical data."
]
],
"mistakes": [
"Joining in the wrong direction (manager_id = org.id goes down; id = chain.manager_id goes up).",
"Not tracking depth, making results hard to read.",
"Ignoring the possibility of cycles in user-edited data."
],
"recap": [
"Anchor at the root (or leaf), recurse through parent ids.",
"Track depth and path for readability.",
"Join one way to go down, the other to go up.",
"Guard against cycles."
],
"qs": [
{
"q": "How many people are in Ken's organisation, including Ken?",
"w": "Ken plus seven people below him.",
"p": 1,
"c": "WITH RECURSIVE org(id) AS (SELECT id FROM staff WHERE name = 'Ken' UNION ALL SELECT s.id FROM staff s JOIN org ON s.manager_id = org.id) SELECT COUNT(*) FROM org;",
"a": "8"
},
{
"q": "What does this return?",
"w": "Elena → Dev → Ken → Rosa.",
"p": 1,
"c": "WITH RECURSIVE up(id, manager_id, lvl) AS (SELECT id, manager_id, 0 FROM staff WHERE name = 'Elena' UNION ALL SELECT s.id, s.manager_id, lvl + 1 FROM staff s JOIN up ON s.id = up.manager_id) SELECT MAX(lvl) FROM up;",
"a": "3"
},
{
"q": "What does this return?",
"w": "Rosa → Ken → Tomas → Ben → Hugo.",
"p": 1,
"c": "WITH RECURSIVE org(id, depth) AS (SELECT id, 0 FROM staff WHERE manager_id IS NULL UNION ALL SELECT s.id, depth + 1 FROM staff s JOIN org ON s.manager_id = org.id) SELECT MAX(depth) FROM org;",
"a": "4"
},
{
"q": "To walk DOWN a hierarchy, the recursive join is...?",
"w": "Find rows whose parent was found last round.",
"o": [
"child.manager_id = previous.id",
"child.id = previous.manager_id",
"child.id = previous.id"
],
"a": 0
},
{
"q": "Which tree storage stores the full ancestor chain in each row as text?",
"w": "Like '/1/2/4/'.",
"o": [
"Materialised path",
"Nested sets",
"Closure table"
],
"a": 0
},
{
"q": "What's a loop in supposedly hierarchical data called?",
"w": "It makes naive recursion run forever.",
"a": [
"cycle",
"a cycle"
]
}
]
},
{
"t": "Level project: company analytics",
"m": 35,
"project": true,
"db": "company",
"b": "<p>HR wants a <strong>department summary</strong> that includes every manager's full team size. Using CTEs (recursive where needed), produce one row per <em>manager</em> (anyone with at least one direct report):</p>\n<ul><li><code>manager</code>: name</li><li><code>direct_reports</code>: number of people reporting directly to them</li><li><code>team_size</code>: number of people below them at any depth</li><li><code>team_payroll</code>: total salary of everyone below them (not including the manager)</li></ul>\n<p>Sort by team size descending, then manager name.</p>\n<p>Hint: a recursive CTE that pairs every manager with every descendant (<code>ancestor_id</code>, <code>descendant_id</code>) answers all three columns.</p>",
"ex": "WITH RECURSIVE pairs(ancestor_id, descendant_id) AS (\n  SELECT manager_id, id FROM staff WHERE manager_id IS NOT NULL\n  UNION ALL\n  SELECT p.ancestor_id, s.id\n  FROM pairs AS p\n  JOIN staff AS s ON s.manager_id = p.descendant_id\n)\nSELECT ancestor_id, COUNT(*) AS below\nFROM pairs\nGROUP BY ancestor_id\nORDER BY ancestor_id;",
"task": "<p>Write the manager summary.</p>",
"st": "WITH RECURSIVE pairs(ancestor_id, descendant_id) AS (\n  SELECT manager_id, id FROM staff WHERE manager_id IS NOT NULL\n  UNION ALL\n  SELECT p.ancestor_id, s.id\n  FROM pairs AS p\n  JOIN staff AS s ON s.manager_id = p.descendant_id\n)\nSELECT * FROM pairs;",
"h": "Join pairs to staff twice (m for the ancestor, d for the descendant); team_size = COUNT(*), team_payroll = SUM(d.salary), direct_reports = SUM(d.manager_id = m.id).",
"s": "WITH RECURSIVE pairs(ancestor_id, descendant_id) AS (\n  SELECT manager_id, id FROM staff WHERE manager_id IS NOT NULL\n  UNION ALL\n  SELECT p.ancestor_id, s.id\n  FROM pairs AS p\n  JOIN staff AS s ON s.manager_id = p.descendant_id\n)\nSELECT m.name AS manager,\n       SUM(CASE WHEN d.manager_id = m.id THEN 1 ELSE 0 END) AS direct_reports,\n       COUNT(*) AS team_size,\n       SUM(d.salary) AS team_payroll\nFROM pairs AS p\nJOIN staff AS m ON m.id = p.ancestor_id\nJOIN staff AS d ON d.id = p.descendant_id\nGROUP BY m.id, m.name\nORDER BY team_size DESC, manager;",
"deeper": "<p>The <code>pairs</code> CTE is a <strong>closure table</strong> computed on the fly: every ancestor-descendant pair. Some systems store it permanently and update it on changes, so subtree queries become simple joins with no recursion.</p>\n<p>You combined recursion, self joins, conditional aggregation and grouping in one readable query. That's genuinely advanced SQL; many working analysts never get this far.</p>\n<p>On a big org (100,000 employees), the closure has many pairs (each person × their depth), so recursion depth and indexes on <code>manager_id</code> matter. Real HR systems also have date-effective histories (\"who reported to whom on 1 March\"), adding a time dimension to every join.</p>",
"terms": [
[
"closure table",
"A table of every ancestor-descendant pair."
],
[
"transitive",
"Following relationships through any number of steps."
],
[
"direct report",
"Someone whose manager_id is you."
]
],
"mistakes": [
"Counting only direct reports as team size.",
"Including the manager's own salary in their team payroll.",
"Forgetting UNION ALL between anchor and recursive step."
],
"recap": [
"Recursive CTE → all ancestor-descendant pairs.",
"Join back to staff for names and salaries.",
"Conditional sums separate direct reports.",
"Group per manager."
],
"qs": [
{
"q": "How many ancestor-descendant pairs are there?",
"w": "Each person is paired with every boss above them.",
"p": 1,
"c": "WITH RECURSIVE pairs(a, d) AS (SELECT manager_id, id FROM staff WHERE manager_id IS NOT NULL UNION ALL SELECT p.a, s.id FROM pairs p JOIN staff s ON s.manager_id = p.d) SELECT COUNT(*) FROM pairs;",
"a": "26"
},
{
"q": "What does this return?",
"w": "Tomas's direct reports' salaries.",
"p": 1,
"c": "SELECT SUM(salary) FROM staff WHERE manager_id = 4;",
"a": "383000"
},
{
"q": "What does this return?",
"w": "Rosa, Ken, Ines, Tomas, Dev and Ben manage someone.",
"p": 1,
"c": "SELECT COUNT(*) FROM staff WHERE id IN (SELECT DISTINCT manager_id FROM staff WHERE manager_id IS NOT NULL);",
"a": "6"
},
{
"q": "Who has the largest team?",
"w": "Everyone is below her.",
"o": [
"Rosa, the CEO",
"Ken",
"Tomas"
],
"a": 0
},
{
"q": "What's a stored table of every ancestor-descendant pair called?",
"w": "It makes subtree queries simple joins.",
"a": [
"closure table",
"a closure table"
]
},
{
"q": "Is the manager included in their own team_payroll here?",
"w": "The pairs never pair someone with themselves.",
"o": [
"Yes",
"No, only people below them"
],
"a": 1
}
]
}
],
"predict": [
{
"c": "SELECT COUNT(*) FROM (SELECT 1 UNION SELECT 1);",
"o": [
"1",
"2",
"0"
],
"a": "1",
"why": "UNION removes the duplicate."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM products WHERE price > (SELECT AVG(price) FROM products);",
"o": [
"5",
"6",
"7"
],
"a": "5",
"why": "Five products are above average."
},
{
"c": "WITH RECURSIVE t(n) AS (SELECT 3 UNION ALL SELECT n - 1 FROM t WHERE n > 0) SELECT COUNT(*) FROM t;",
"o": [
"4",
"3",
"5"
],
"a": "4",
"why": "3, 2, 1, 0."
},
{
"c": "SELECT 1 EXCEPT SELECT 1;",
"o": [
"No rows",
"1",
"0"
],
"a": "No rows",
"why": "Nothing remains after removing 1."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers WHERE id NOT IN (SELECT customer_id FROM orders);",
"o": [
"1",
"0",
"10"
],
"a": "1",
"why": "No NULLs in customer_id, so NOT IN is safe here."
},
{
"c": "SELECT (SELECT 5 WHERE 1 = 0) IS NULL;",
"o": [
"1",
"0",
"An error"
],
"a": "1",
"why": "A scalar subquery with no rows is NULL."
},
{
"c": "WITH a AS (SELECT 1 AS x), b AS (SELECT x + 1 AS x FROM a) SELECT GROUP_CONCAT(x) FROM (SELECT x FROM a UNION ALL SELECT x FROM b);",
"o": [
"1,2",
"2",
"1"
],
"a": "1,2",
"why": "Both CTEs contribute a row."
},
{
"c": "-- db: company\nSELECT COUNT(*) FROM staff s WHERE EXISTS (SELECT 1 FROM staff r WHERE r.manager_id = s.id);",
"o": [
"6",
"11",
"12"
],
"a": "6",
"why": "Six people have someone reporting to them."
},
{
"c": "SELECT COUNT(*) FROM (SELECT 1 INTERSECT SELECT 2);",
"o": [
"0",
"1",
"2"
],
"a": "0",
"why": "Nothing appears in both."
},
{
"c": "WITH RECURSIVE f(n, fact) AS (SELECT 1, 1 UNION ALL SELECT n + 1, fact * (n + 1) FROM f WHERE n < 5) SELECT MAX(fact) FROM f;",
"o": [
"120",
"24",
"720"
],
"a": "120",
"why": "5 factorial."
}
],
"bugs": [
{
"c": "-- db: shop\nSELECT name FROM products WHERE price > AVG(price);",
"o": "Desk lamp\nYoga mat\nResistance bands\nWater bottle\nEspresso beans",
"tip": "Aggregates can't be used directly in WHERE; compute the average in a subquery.",
"fix": "-- db: shop\nSELECT name FROM products WHERE price > (SELECT AVG(price) FROM products) ORDER BY price DESC;"
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM customers WHERE id NOT IN (SELECT NULL UNION SELECT customer_id FROM orders);",
"o": "1",
"tip": "A NULL in the list makes NOT IN never true.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);"
},
{
"c": "WITH RECURSIVE t(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM t WHERE n < 5) SELECT COUNT(*) FROM t WHERE n < 5;",
"o": "5",
"tip": "The filter belongs in the recursive step only.",
"fix": "WITH RECURSIVE t(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM t WHERE n < 5) SELECT COUNT(*) FROM t;"
},
{
"c": "SELECT COUNT(*) FROM (SELECT 'a' UNION SELECT 'a' UNION SELECT 'b');",
"o": "3",
"tip": "Duplicates matter here: keep every row.",
"fix": "SELECT COUNT(*) FROM (SELECT 'a' UNION ALL SELECT 'a' UNION ALL SELECT 'b');"
},
{
"c": "-- db: shop\nSELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.status = 'cancelled');",
"o": "Alan Turing",
"tip": "The subquery isn't connected to the outer customer.",
"fix": "-- db: shop\nSELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'cancelled');"
},
{
"c": "-- db: company\nWITH RECURSIVE org(id) AS (SELECT id FROM staff WHERE manager_id = 4 UNION ALL SELECT s.id FROM staff s JOIN org ON s.manager_id = org.id) SELECT COUNT(*) FROM org;",
"o": "5",
"tip": "Tomas's team should include Tomas himself: anchor on him, not his reports.",
"fix": "-- db: company\nWITH RECURSIVE org(id) AS (SELECT id FROM staff WHERE name = 'Tomas' UNION ALL SELECT s.id FROM staff s JOIN org ON s.manager_id = org.id) SELECT COUNT(*) FROM org;"
},
{
"c": "-- db: shop\nSELECT ROUND(AVG(qty * unit_price), 2) FROM order_items;",
"o": "27.51",
"tip": "Average order value is per order, not per line.",
"fix": "-- db: shop\nSELECT ROUND(AVG(total), 2) FROM (SELECT order_id, SUM(qty * unit_price) AS total FROM order_items GROUP BY order_id);"
},
{
"c": "SELECT 1, 2 UNION ALL SELECT 3;",
"o": "1 2\n3 4",
"tip": "Both branches need the same number of columns.",
"fix": "SELECT 1, 2 UNION ALL SELECT 3, 4;"
}
]
});
