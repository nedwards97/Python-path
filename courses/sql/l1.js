/* generated from course-src/sql/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Summarising data: aggregation",
"blurb": "Counting, totalling and averaging; grouping rows with GROUP BY and filtering groups with HAVING; conditional aggregation; types, NULLs in aggregates, and how SQL actually evaluates a query.",
"lessons": [
{
"t": "Counting rows with COUNT",
"m": 12,
"db": "shop",
"b": "<p><strong>Aggregate functions</strong> turn many rows into one value. The simplest is <code>COUNT</code>:</p>\n<ul><li><code>COUNT(*)</code> counts rows.</li><li><code>COUNT(column)</code> counts rows where that column is <em>not NULL</em>.</li><li><code>COUNT(DISTINCT column)</code> counts different non-NULL values.</li></ul>\n<pre><code>SELECT COUNT(*) AS customers,\n       COUNT(email) AS with_email,\n       COUNT(DISTINCT city) AS cities\nFROM customers;</code></pre>\n<p>Aggregates work with <code>WHERE</code>: the filter runs first, then the counting. <code>SELECT COUNT(*) FROM orders WHERE status = 'delivered'</code> counts delivered orders.</p>\n<p>A query with an aggregate and no <code>GROUP BY</code> always returns exactly one row, even when no rows match (the count is then 0).</p>",
"ex": "SELECT COUNT(*) AS customers,\n       COUNT(email) AS with_email,\n       COUNT(city) AS with_city,\n       COUNT(DISTINCT city) AS cities\nFROM customers;\n\nSELECT COUNT(*) AS delivered FROM orders WHERE status = 'delivered';\n\nSELECT COUNT(*) AS none FROM orders WHERE status = 'lost';",
"task": "<p>In one row, show the number of orders (<code>orders</code>) and the number of different customers who placed them (<code>customers</code>), counting only orders that weren't cancelled.</p>",
"st": "SELECT COUNT(*) AS orders\nFROM orders;",
"h": "WHERE status <> 'cancelled', and COUNT(DISTINCT customer_id) AS customers",
"s": "SELECT COUNT(*) AS orders, COUNT(DISTINCT customer_id) AS customers\nFROM orders\nWHERE status <> 'cancelled';",
"deeper": "<p><code>COUNT(1)</code> and <code>COUNT(*)</code> are the same; both count rows, and modern databases optimise them identically. Prefer <code>COUNT(*)</code> because it says what you mean.</p>\n<p>On huge tables, an exact <code>COUNT(*)</code> can be slow, because the database must actually visit every row (PostgreSQL can't just read a stored total, since different transactions may see different rows). Dashboards often use estimates, such as PostgreSQL's planner statistics, or keep counters updated by triggers.</p>\n<p>The difference between <code>COUNT(*)</code> and <code>COUNT(column)</code> is a quick data-quality check: how many rows are missing a value?</p>",
"terms": [
[
"aggregate function",
"A function that summarises many rows into one value."
],
[
"COUNT(*)",
"Counts rows."
],
[
"COUNT(column)",
"Counts non-NULL values in a column."
],
[
"COUNT(DISTINCT column)",
"Counts different non-NULL values."
]
],
"mistakes": [
"Using COUNT(column) when you mean to count rows (NULLs are skipped).",
"Expecting no row when nothing matches (you get one row with 0).",
"Writing COUNT DISTINCT(city) instead of COUNT(DISTINCT city)."
],
"recap": [
"COUNT(*) counts rows; COUNT(col) skips NULLs.",
"COUNT(DISTINCT col) counts unique values.",
"WHERE filters before counting.",
"No GROUP BY means one result row."
],
"qs": [
{
"q": "What does this return?",
"w": "One customer has no email.",
"p": 1,
"c": "SELECT COUNT(email) FROM customers;",
"a": "9"
},
{
"q": "What does this return?",
"w": "Five different categories.",
"p": 1,
"c": "SELECT COUNT(DISTINCT category) FROM products;",
"a": "5"
},
{
"q": "What does this return?",
"w": "Orders 16 and 18.",
"p": 1,
"c": "SELECT COUNT(*) FROM orders WHERE status = 'pending';",
"a": "2"
},
{
"q": "How many rows does a query with COUNT(*) and no GROUP BY return when nothing matches?",
"w": "Aggregates without GROUP BY always produce one row.",
"o": [
"One row, with 0",
"No rows",
"One row, with NULL"
],
"a": 0
},
{
"q": "Which counts rows where a column has a value?",
"w": "NULLs aren't counted.",
"o": [
"COUNT(column)",
"COUNT(*)",
"COUNT(1)"
],
"a": 0
},
{
"q": "What does this return?",
"w": "One customer's city is missing.",
"p": 1,
"c": "SELECT COUNT(*) - COUNT(city) FROM customers;",
"a": "1"
}
]
},
{
"t": "SUM, AVG, MIN and MAX",
"m": 14,
"db": "shop",
"b": "<p>The other core aggregates:</p>\n<ul><li><code>SUM(x)</code>: the total.</li><li><code>AVG(x)</code>: the mean (always a decimal in SQLite).</li><li><code>MIN(x)</code> and <code>MAX(x)</code>: the smallest and largest. They work on text (alphabetical) and ISO dates (earliest and latest) too.</li></ul>\n<p>All of them <strong>ignore NULLs</strong>. That's usually what you want, but note that <code>AVG</code> of 10, 20 and NULL is 15 (two values), not 10. If NULL should count as zero, write <code>AVG(COALESCE(x, 0))</code>.</p>\n<p>You can aggregate expressions: <code>SUM(qty * unit_price)</code> is total revenue from order lines. And you can combine aggregates in calculations: <code>MAX(price) - MIN(price)</code>.</p>\n<pre><code>SELECT SUM(qty * unit_price) AS revenue,\n       ROUND(AVG(qty * unit_price), 2) AS avg_line\nFROM order_items;</code></pre>",
"ex": "SELECT MIN(price) AS cheapest,\n       MAX(price) AS dearest,\n       ROUND(AVG(price), 2) AS average,\n       MAX(price) - MIN(price) AS price_range\nFROM products;\n\nSELECT MIN(ordered_at) AS first_order, MAX(ordered_at) AS latest_order FROM orders;\n\nSELECT ROUND(SUM(qty * unit_price), 2) AS revenue FROM order_items;",
"task": "<p>Summarise the order lines in one row: <code>lines</code> (number of rows in <code>order_items</code>), <code>units</code> (total quantity), <code>avg_qty</code> rounded to 1 decimal, and <code>biggest</code> (the largest quantity on one line).</p>",
"st": "SELECT COUNT(*) AS lines\nFROM order_items;",
"h": "SUM(qty), ROUND(AVG(qty), 1), MAX(qty)",
"s": "SELECT COUNT(*) AS lines,\n       SUM(qty) AS units,\n       ROUND(AVG(qty), 1) AS avg_qty,\n       MAX(qty) AS biggest\nFROM order_items;",
"deeper": "<p>The average is sensitive to outliers; the <strong>median</strong> isn't. Standard SQL computes it with <code>PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)</code> (PostgreSQL, SQL Server, Oracle). SQLite lacks it by default; you'll compute medians with window functions in Level 5.</p>\n<p><code>SUM</code> of no rows is NULL, not 0 (there's nothing to add). <code>COALESCE(SUM(x), 0)</code> gives zero. <code>TOTAL(x)</code> in SQLite always returns a decimal 0.0 instead.</p>\n<p>Integer overflow: summing many large integers can exceed 64 bits, which raises an error in SQLite and PostgreSQL. Floating-point sums can also accumulate rounding error, which is why financial systems use exact decimal types.</p>",
"terms": [
[
"SUM",
"Adds up values."
],
[
"AVG",
"The arithmetic mean of values."
],
[
"MIN / MAX",
"The smallest / largest value."
],
[
"median",
"The middle value when sorted; robust to outliers."
],
[
"outlier",
"A value far from the others."
]
],
"mistakes": [
"Expecting AVG to treat NULL as 0.",
"Forgetting SUM of zero rows is NULL.",
"Averaging averages (each group weighted equally) instead of averaging the raw rows."
],
"recap": [
"SUM, AVG, MIN, MAX summarise columns or expressions.",
"All aggregates ignore NULL.",
"MIN and MAX work on text and dates.",
"Use COALESCE around SUM when you need 0."
],
"qs": [
{
"q": "What does this return?",
"w": "Espresso beans.",
"p": 1,
"c": "SELECT MAX(price) FROM products WHERE category = 'Drinks';",
"o": [
"14",
"4.5",
"3.25"
],
"a": 0
},
{
"q": "What does this return?",
"w": "6 + 12 + 4 protein bars.",
"p": 1,
"c": "SELECT SUM(qty) FROM order_items WHERE product_id = 4;",
"a": "22"
},
{
"q": "What does this return?",
"w": "NULL is ignored: (10 + 20) / 2.",
"p": 1,
"c": "SELECT AVG(x) FROM (SELECT 10 AS x UNION ALL SELECT 20 UNION ALL SELECT NULL);",
"a": "15"
},
{
"q": "What does this return?",
"w": "Summing nothing gives NULL.",
"p": 1,
"c": "SELECT SUM(price) FROM products WHERE price > 100;",
"a": "NULL"
},
{
"q": "What does MIN return for text values?",
"w": "MIN and MAX compare text too.",
"o": [
"The alphabetically first value",
"The shortest value",
"An error"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Alphabetically first.",
"p": 1,
"c": "SELECT MIN(name) FROM customers;",
"a": "Ada Lovelace"
}
]
},
{
"t": "Grouping with GROUP BY",
"m": 16,
"db": "shop",
"b": "<p><code>GROUP BY</code> splits rows into groups that share values, then aggregates <em>each group</em> separately. One output row per group:</p>\n<pre><code>SELECT category, COUNT(*) AS products, ROUND(AVG(price), 2) AS avg_price\nFROM products\nGROUP BY category;</code></pre>\n<p>Think of it as sorting the rows into piles by category, then counting and averaging each pile.</p>\n<p>The golden rule: every column in <code>SELECT</code> must either be in <code>GROUP BY</code> or be inside an aggregate. Selecting <code>name</code> in the query above makes no sense: which product's name should represent the whole category? PostgreSQL and most databases reject it with an error. SQLite and old MySQL allow it and pick a value from some row: a silent source of wrong answers.</p>\n<p>You can group by expressions: <code>GROUP BY STRFTIME('%Y-%m', ordered_at)</code> gives one row per month. Add <code>ORDER BY</code> to sort the groups.</p>",
"ex": "SELECT category, COUNT(*) AS products, ROUND(AVG(price), 2) AS avg_price, SUM(stock) AS units\nFROM products\nGROUP BY category\nORDER BY products DESC, category;\n\nSELECT STRFTIME('%Y-%m', ordered_at) AS month, COUNT(*) AS orders\nFROM orders\nGROUP BY month\nORDER BY month;",
"task": "<p>Show each order status and how many orders have it: columns <code>status</code> and <code>orders</code>, most common status first.</p>",
"st": "SELECT status\nFROM orders;",
"h": "SELECT status, COUNT(*) AS orders FROM orders GROUP BY status ORDER BY orders DESC",
"s": "SELECT status, COUNT(*) AS orders\nFROM orders\nGROUP BY status\nORDER BY orders DESC;",
"deeper": "<p>SQL's standard actually allows selecting a column not in GROUP BY when it's <strong>functionally dependent</strong> on the grouped columns: if you group by a primary key, every other column of that table is determined by it. PostgreSQL supports this, so <code>GROUP BY customers.id</code> lets you select <code>customers.name</code>.</p>\n<p>NULLs form their own group: grouping customers by city gives one row for NULL cities.</p>\n<p>Under the hood, databases group either by <strong>sorting</strong> (then scanning runs of equal values) or by <strong>hashing</strong> (a hash table keyed by the group values). The query planner chooses; you'll see this in <code>EXPLAIN</code> output in Level 6.</p>",
"terms": [
[
"GROUP BY",
"Splits rows into groups that share values."
],
[
"group",
"The set of rows with the same grouping values."
],
[
"grouping column",
"A column listed in GROUP BY."
],
[
"functional dependency",
"When one column's value determines another's."
]
],
"mistakes": [
"Selecting a non-grouped, non-aggregated column (SQLite allows it, but the value is arbitrary).",
"Forgetting that GROUP BY doesn't sort; add ORDER BY.",
"Grouping by too many columns and getting one row per row."
],
"recap": [
"GROUP BY makes one output row per group.",
"Aggregates are computed per group.",
"Every selected column must be grouped or aggregated.",
"NULL is its own group."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "One row per category.",
"p": 1,
"c": "SELECT category, COUNT(*) FROM products GROUP BY category;",
"a": "5"
},
{
"q": "What does this return?",
"w": "Water bottle, yoga mat, resistance bands, phone stand.",
"p": 1,
"c": "SELECT COUNT(*) FROM products WHERE category = 'Gear';",
"a": "4"
},
{
"q": "What does this return?",
"w": "Ada (customer 1) has 4 orders.",
"p": 1,
"c": "SELECT customer_id FROM orders GROUP BY customer_id ORDER BY COUNT(*) DESC, customer_id LIMIT 1;",
"a": "1"
},
{
"q": "What's wrong with SELECT category, name, COUNT(*) FROM products GROUP BY category?",
"w": "Which product's name would represent the group?",
"o": [
"name is neither grouped nor aggregated",
"COUNT(*) can't be used with GROUP BY",
"category must come last"
],
"a": 0
},
{
"q": "Does GROUP BY sort the result?",
"w": "It may look sorted, but that's not guaranteed.",
"o": [
"Yes, always",
"No, use ORDER BY for that"
],
"a": 1
},
{
"q": "How many rows does this return?",
"w": "Six cities plus one group for NULL.",
"p": 1,
"c": "SELECT city, COUNT(*) FROM customers GROUP BY city;",
"a": "7"
}
]
},
{
"t": "Filtering groups with HAVING",
"m": 14,
"db": "shop",
"b": "<p><code>WHERE</code> filters <em>rows</em> before grouping. <code>HAVING</code> filters <em>groups</em> after aggregating:</p>\n<pre><code>SELECT customer_id, COUNT(*) AS orders\nFROM orders\nWHERE status &lt;&gt; 'cancelled'    -- rows: ignore cancelled orders\nGROUP BY customer_id\nHAVING COUNT(*) &gt;= 3;           -- groups: only frequent customers</code></pre>\n<ul><li>Use WHERE for conditions on individual rows (it's also faster: fewer rows to group).</li><li>Use HAVING for conditions on aggregates. <code>WHERE COUNT(*) &gt; 3</code> is an error, because counts don't exist yet when WHERE runs.</li><li>Many databases (SQLite, PostgreSQL in ORDER BY but not HAVING) let you refer to SELECT aliases in HAVING; repeating the aggregate is the portable choice.</li></ul>",
"ex": "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nWHERE status <> 'cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 3;\n\nSELECT category, ROUND(AVG(price), 2) AS avg_price\nFROM products\nGROUP BY category\nHAVING AVG(price) > 10\nORDER BY avg_price DESC;",
"task": "<p>Which products have sold at least 4 units in total? Using <code>order_items</code>, show <code>product_id</code> and <code>units</code> (the total quantity), highest first, then by product id.</p>",
"st": "SELECT product_id, SUM(qty) AS units\nFROM order_items\nGROUP BY product_id;",
"h": "HAVING SUM(qty) >= 4 ORDER BY units DESC, product_id",
"s": "SELECT product_id, SUM(qty) AS units\nFROM order_items\nGROUP BY product_id\nHAVING SUM(qty) >= 4\nORDER BY units DESC, product_id;",
"deeper": "<p>You can use HAVING without GROUP BY: the whole table is one group. <code>SELECT COUNT(*) FROM orders HAVING COUNT(*) &gt; 100</code> returns a row only if there are more than 100 orders.</p>\n<p>Putting a row-level condition in HAVING (like <code>HAVING status = 'delivered'</code>) may work in permissive databases but is slower and confusing. Keep row conditions in WHERE.</p>\n<p>HAVING conditions can use aggregates that aren't in SELECT: <code>HAVING MAX(price) &gt; 30</code> keeps categories containing an expensive item without showing the max.</p>",
"terms": [
[
"HAVING",
"Filters groups after aggregation."
],
[
"WHERE vs HAVING",
"WHERE filters rows before grouping; HAVING filters groups after."
],
[
"group condition",
"A condition involving an aggregate."
]
],
"mistakes": [
"Using WHERE with an aggregate (error).",
"Using HAVING for row conditions that belong in WHERE.",
"Forgetting that HAVING sees groups, not individual rows."
],
"recap": [
"WHERE → GROUP BY → HAVING.",
"HAVING conditions usually involve aggregates.",
"Row filters go in WHERE (faster and clearer).",
"HAVING can use aggregates you don't select."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "Customers 1, 2, 3, 4, 6 and 7.",
"p": 1,
"c": "SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2;",
"a": "6"
},
{
"q": "Why is WHERE COUNT(*) > 2 an error?",
"w": "Use HAVING.",
"o": [
"WHERE runs before rows are grouped, so there are no counts yet",
"COUNT can only be used in SELECT",
"WHERE only accepts text conditions"
],
"a": 0
},
{
"q": "What does this return?",
"w": "In both categories, even the cheapest item costs more than 5.",
"c": "SELECT category FROM products GROUP BY category HAVING MIN(price) > 5;",
"o": [
"Gear and Home (two rows)",
"Home only",
"Gear only"
],
"a": 0
},
{
"q": "Which clause filters groups?",
"w": "WHERE filters rows.",
"a": "HAVING"
},
{
"q": "Which is faster for \"only delivered orders\": WHERE or HAVING?",
"w": "Filter rows early.",
"o": [
"WHERE, because fewer rows are grouped",
"HAVING",
"They're always identical"
],
"a": 0
},
{
"q": "What does this return?",
"w": "The yoga mat, resistance bands and desk lamp sold exactly 2 each.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT product_id FROM order_items GROUP BY product_id HAVING SUM(qty) = 2);",
"a": "3"
}
]
},
{
"t": "Grouping by several columns",
"m": 14,
"db": "gym",
"b": "<p>Group by more than one column to get one row per <em>combination</em>:</p>\n<pre><code>SELECT member_id, type, COUNT(*) AS sessions, SUM(minutes) AS minutes\nFROM workouts\nGROUP BY member_id, type\nORDER BY member_id, type;</code></pre>\n<p>This is the SQL version of a pivot table's rows. Common pairings: region and month, customer and product, member and workout type.</p>\n<p>Calculated grouping keys are common, like grouping by month <em>and</em> category, or by a CASE expression that creates buckets:</p>\n<pre><code>SELECT CASE WHEN minutes &lt; 30 THEN 'short' WHEN minutes &lt; 60 THEN 'medium' ELSE 'long' END AS length,\n       COUNT(*) AS sessions\nFROM workouts\nGROUP BY length;</code></pre>",
"ex": "SELECT member_id, type, COUNT(*) AS sessions, SUM(minutes) AS minutes\nFROM workouts\nGROUP BY member_id, type\nORDER BY member_id, type;\n\nSELECT CASE WHEN minutes < 30 THEN 'short' WHEN minutes < 60 THEN 'medium' ELSE 'long' END AS length,\n       COUNT(*) AS sessions\nFROM workouts\nGROUP BY length\nORDER BY sessions DESC;",
"task": "<p>For each workout <code>type</code>, show the number of <code>sessions</code> and the <code>avg_calories</code> rounded to the nearest whole number, but only for types with at least 3 sessions. Sort by average calories, highest first.</p>",
"st": "SELECT type, COUNT(*) AS sessions\nFROM workouts\nGROUP BY type;",
"h": "ROUND(AVG(calories)) AS avg_calories ... HAVING COUNT(*) >= 3 ORDER BY avg_calories DESC",
"s": "SELECT type, COUNT(*) AS sessions, ROUND(AVG(calories)) AS avg_calories\nFROM workouts\nGROUP BY type\nHAVING COUNT(*) >= 3\nORDER BY avg_calories DESC;",
"deeper": "<p>Standard SQL offers <code>GROUP BY ROLLUP(a, b)</code>, <code>CUBE</code> and <code>GROUPING SETS</code> to produce subtotals and grand totals in one query (PostgreSQL, SQL Server, Oracle, MySQL's <code>WITH ROLLUP</code>). SQLite lacks them; you can emulate subtotals with <code>UNION ALL</code> (Level 3).</p>\n<p>The number of output rows is at most the number of distinct combinations, so grouping by two columns with 10 and 12 values gives up to 120 rows, but only combinations that actually occur appear. To show zeros for missing combinations, you need a \"calendar\" or cross join of all combinations (Level 2).</p>\n<p>Notice ROUND(AVG(calories)) ignored the workout with no calorie reading: averages skip NULLs automatically.</p>",
"terms": [
[
"composite grouping",
"Grouping by more than one column."
],
[
"bucket",
"A range of values grouped together, often made with CASE."
],
[
"ROLLUP",
"Standard SQL extension producing subtotals."
],
[
"pivot",
"Turning grouped rows into a cross-tab layout."
]
],
"mistakes": [
"Forgetting a grouping column in SELECT, leaving rows unlabelled.",
"Expecting missing combinations to appear with zero.",
"Grouping by an alias inside a database that doesn't allow it (PostgreSQL does; SQL Server doesn't)."
],
"recap": [
"GROUP BY a, b gives one row per (a, b) combination.",
"CASE expressions create buckets to group by.",
"Only combinations that occur appear.",
"ROLLUP/CUBE add subtotals where supported."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "One per member-and-type combination that occurs.",
"p": 1,
"c": "SELECT member_id, type FROM workouts GROUP BY member_id, type;",
"a": "14"
},
{
"q": "What does this return?",
"w": "90 + 85 + 80.",
"p": 1,
"c": "SELECT SUM(minutes) FROM workouts WHERE member_id = 6 AND type = 'strength';",
"a": "255"
},
{
"q": "What does this return?",
"w": "Long sessions.",
"p": 1,
"c": "SELECT COUNT(*) FROM workouts WHERE minutes >= 60;",
"a": "10"
},
{
"q": "Do combinations with no rows appear in a GROUP BY result?",
"w": "You need a cross join to show zeros.",
"o": [
"Yes, with 0",
"No"
],
"a": 1
},
{
"q": "Which standard extension adds subtotals and a grand total?",
"w": "GROUP BY ROLLUP(a, b).",
"o": [
"ROLLUP",
"SUBTOTAL",
"TOTALS"
],
"a": 0
},
{
"q": "What does this return?",
"w": "Strength sessions add up to the most minutes.",
"p": 1,
"c": "SELECT type FROM workouts GROUP BY type ORDER BY SUM(minutes) DESC LIMIT 1;",
"a": "strength"
}
]
},
{
"t": "Conditional aggregation",
"m": 16,
"db": "shop",
"b": "<p>Put a <code>CASE</code> inside an aggregate to count or sum only some rows, several different ways in one pass. This is one of the most useful patterns in analytics:</p>\n<pre><code>SELECT COUNT(*) AS orders,\n       SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered,\n       SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled\nFROM orders;</code></pre>\n<p>Combined with GROUP BY it builds <strong>pivot tables</strong>: one row per customer, one column per status. It also gives rates directly: <code>AVG(CASE WHEN status = 'cancelled' THEN 1.0 ELSE 0 END)</code> is the cancellation rate.</p>\n<p>Shortcuts: in SQLite, PostgreSQL and MySQL, a comparison is 1 or 0 (true/false), so <code>SUM(status = 'delivered')</code> works. The SQL standard's <code>COUNT(*) FILTER (WHERE status = 'delivered')</code> (PostgreSQL, SQLite 3.30+) is the clearest form.</p>",
"ex": "SELECT COUNT(*) AS orders,\n       SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered,\n       COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled,\n       ROUND(AVG(CASE WHEN status = 'delivered' THEN 1.0 ELSE 0 END) * 100, 1) AS delivered_pct\nFROM orders;\n\nSELECT customer_id,\n       COUNT(*) AS orders,\n       SUM(status = 'delivered') AS delivered,\n       SUM(status IN ('pending', 'shipped')) AS open\nFROM orders\nGROUP BY customer_id\nORDER BY customer_id;",
"task": "<p>Build a monthly status report. For each month (<code>month</code> as <code>YYYY-MM</code> from <code>ordered_at</code>), show <code>orders</code>, <code>delivered</code> (count of delivered orders) and <code>open</code> (pending or shipped). Sort by month.</p>",
"st": "SELECT STRFTIME('%Y-%m', ordered_at) AS month, COUNT(*) AS orders\nFROM orders\nGROUP BY month;",
"h": "SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered, SUM(CASE WHEN status IN ('pending', 'shipped') THEN 1 ELSE 0 END) AS open",
"s": "SELECT STRFTIME('%Y-%m', ordered_at) AS month,\n       COUNT(*) AS orders,\n       SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered,\n       SUM(CASE WHEN status IN ('pending', 'shipped') THEN 1 ELSE 0 END) AS open\nFROM orders\nGROUP BY month\nORDER BY month;",
"deeper": "<p>Conditional aggregation computes many metrics in a single scan of the table, much faster than running one query per metric. Dashboards and reports are full of it.</p>\n<p>Use <code>ELSE 0</code> with SUM so empty groups show 0 rather than NULL. With COUNT, leave out the ELSE: <code>COUNT(CASE WHEN status = 'delivered' THEN 1 END)</code> counts only matches because the others are NULL.</p>\n<p>The result is a \"wide\" format (one column per status). Data tools often prefer \"long\" format (status as a column, count as another), which is plain GROUP BY. Converting between them is called pivoting and unpivoting.</p>",
"terms": [
[
"conditional aggregation",
"Aggregating only rows that meet a condition, via CASE or FILTER."
],
[
"FILTER clause",
"Standard syntax: COUNT(*) FILTER (WHERE condition)."
],
[
"rate",
"A proportion, like AVG of a 1/0 condition."
],
[
"wide vs long format",
"One column per category vs one row per category."
]
],
"mistakes": [
"Forgetting ELSE 0 and getting NULL instead of 0.",
"Using integer 1 and 0 in AVG and getting integer division in some databases.",
"Running separate queries for each metric."
],
"recap": [
"SUM(CASE WHEN ... THEN 1 ELSE 0 END) counts matching rows.",
"FILTER (WHERE ...) is the standard form.",
"AVG of a 1/0 condition is a rate.",
"Many metrics, one scan."
],
"qs": [
{
"q": "What does this return?",
"w": "Six products cost more than 10.",
"p": 1,
"c": "SELECT SUM(CASE WHEN price > 10 THEN 1 ELSE 0 END) FROM products;",
"a": "6"
},
{
"q": "What does this return?",
"w": "FILTER restricts what the aggregate sees.",
"p": 1,
"c": "SELECT COUNT(*) FILTER (WHERE category = 'Snacks') FROM products;",
"a": "3"
},
{
"q": "What does this return?",
"w": "Comparisons are 1 or 0 in SQLite.",
"p": 1,
"c": "SELECT SUM(status = 'shipped') FROM orders;",
"a": "2"
},
{
"q": "Why use ELSE 0 inside SUM(CASE ...)?",
"w": "SUM of only NULLs is NULL.",
"o": [
"So groups with no matches show 0 instead of NULL",
"It's required syntax",
"It makes the query faster"
],
"a": 0
},
{
"q": "What does this return?",
"w": "1 out of 13 products is out of stock.",
"p": 1,
"c": "SELECT ROUND(AVG(CASE WHEN stock = 0 THEN 1.0 ELSE 0 END), 3) FROM products;",
"a": "0.077"
},
{
"q": "What's the standard clause for limiting an aggregate to some rows?",
"w": "COUNT(*) FILTER (WHERE ...).",
"o": [
"FILTER (WHERE ...)",
"HAVING",
"LIMIT"
],
"a": 0
}
]
},
{
"t": "Types and casting",
"m": 14,
"db": "shop",
"b": "<p>Every value has a type. The main SQL types:</p>\n<table><tr><th>Kind</th><th>Standard / PostgreSQL</th><th>SQLite storage class</th></tr>\n<tr><td>Whole numbers</td><td><code>INTEGER</code>, <code>BIGINT</code></td><td>INTEGER</td></tr>\n<tr><td>Decimals</td><td><code>NUMERIC(10,2)</code> (exact), <code>REAL</code>/<code>DOUBLE PRECISION</code> (approximate)</td><td>REAL</td></tr>\n<tr><td>Text</td><td><code>TEXT</code>, <code>VARCHAR(n)</code></td><td>TEXT</td></tr>\n<tr><td>True/false</td><td><code>BOOLEAN</code></td><td>INTEGER 1/0</td></tr>\n<tr><td>Dates and times</td><td><code>DATE</code>, <code>TIMESTAMP</code>, <code>TIMESTAMPTZ</code></td><td>TEXT (ISO format)</td></tr>\n<tr><td>Binary</td><td><code>BYTEA</code></td><td>BLOB</td></tr></table>\n<p><code>TYPEOF(x)</code> (SQLite) shows a value's type. <code>CAST(x AS type)</code> converts: <code>CAST('42' AS INTEGER)</code> is 42, <code>CAST(3.99 AS INTEGER)</code> truncates to 3, <code>CAST(7 AS REAL)</code> is 7.0.</p>\n<p>SQLite is unusually flexible: a column's type is an \"affinity\" (a preference), so it will store text in an INTEGER column if it can't convert. PostgreSQL is strict and rejects it. Since SQLite 3.37, <code>STRICT</code> tables enforce types too.</p>",
"ex": "SELECT TYPEOF(42), TYPEOF(4.5), TYPEOF('hi'), TYPEOF(NULL), TYPEOF(x'FF');\n\nSELECT CAST('42' AS INTEGER) + 1 AS number,\n       '42' + 1 AS coerced,\n       CAST(3.99 AS INTEGER) AS truncated,\n       CAST(7 AS REAL) / 2 AS real_division,\n       CAST(19.99 AS TEXT) || ' USD' AS label;\n\nSELECT '10' < '9' AS text_compare, 10 < 9 AS number_compare;",
"task": "<p>Each order's id is a number, but reports want a zero-padded order code. Show <code>id</code> and <code>code</code>: the text <code>ORD-</code> followed by the id padded to 4 digits (<code>ORD-0001</code>). Hint: SQLite's <code>PRINTF('%04d', id)</code> pads, or use <code>SUBSTR('0000' || id, -4)</code>. Sort by id.</p>",
"st": "SELECT id\nFROM orders\nORDER BY id;",
"h": "'ORD-' || PRINTF('%04d', id) AS code",
"s": "SELECT id, 'ORD-' || PRINTF('%04d', id) AS code\nFROM orders\nORDER BY id;",
"deeper": "<p>Text that looks like a number sorts as text: <code>'10' &lt; '9'</code> is true because '1' comes before '9'. If numbers were stored as text (common in imported CSVs), cast them before sorting or comparing: <code>ORDER BY CAST(code AS INTEGER)</code>.</p>\n<p>Exact versus approximate: <code>NUMERIC</code> stores decimal digits exactly, ideal for money; <code>REAL</code>/<code>DOUBLE</code> use binary floating point, fast and fine for measurements. SQLite has no exact decimal type, so apps store cents as integers.</p>\n<p>PostgreSQL's <code>::</code> shorthand casts: <code>'42'::int</code>. It also has rich types like <code>UUID</code>, <code>JSONB</code>, arrays, ranges and <code>INTERVAL</code>, which is one reason it's so popular for applications.</p>",
"terms": [
[
"data type",
"The kind of value a column holds."
],
[
"CAST",
"Converts a value to another type."
],
[
"type affinity",
"SQLite's preferred type for a column."
],
[
"STRICT table",
"A SQLite table that enforces column types."
],
[
"NUMERIC",
"An exact decimal type."
]
],
"mistakes": [
"Sorting numbers stored as text.",
"Using floating point for money.",
"Assuming SQLite rejects wrong types the way PostgreSQL does."
],
"recap": [
"INTEGER, REAL/NUMERIC, TEXT, BOOLEAN, DATE/TIMESTAMP, BLOB.",
"CAST converts; TYPEOF inspects (SQLite).",
"Text comparison differs from number comparison.",
"Use exact types (or integer cents) for money."
],
"qs": [
{
"q": "What does this return?",
"w": "A decimal point makes it REAL.",
"p": 1,
"c": "SELECT TYPEOF(3.0);",
"a": "real"
},
{
"q": "What does this return?",
"w": "Text compares character by character.",
"p": 1,
"c": "SELECT '10' < '9';",
"a": "1"
},
{
"q": "What does this return?",
"w": "SQLite reads the leading number.",
"p": 1,
"c": "SELECT CAST('7 days' AS INTEGER);",
"a": "7"
},
{
"q": "What does this return?",
"w": "Width 5, one decimal, zero-padded.",
"p": 1,
"c": "SELECT PRINTF('%05.1f', 3.14159);",
"a": "003.1"
},
{
"q": "Which type stores money exactly in PostgreSQL?",
"w": "Floats approximate decimals.",
"o": [
"NUMERIC",
"REAL",
"FLOAT"
],
"a": 0
},
{
"q": "What does SQLite call a table that enforces column types?",
"w": "CREATE TABLE ... STRICT.",
"o": [
"A STRICT table",
"A TYPED table",
"A CHECKED table"
],
"a": 0
}
]
},
{
"t": "NULLs in aggregates and COALESCE",
"m": 14,
"db": "school",
"b": "<p>NULL handling is where aggregates surprise people. This lesson uses the <strong>school</strong> database, where an enrollment's <code>score</code> is NULL while the course is still in progress.</p>\n<ul><li>Aggregates skip NULLs: <code>AVG(score)</code> averages only graded enrollments.</li><li><code>COUNT(*)</code> counts every enrollment; <code>COUNT(score)</code> counts graded ones.</li><li>GROUP BY puts NULLs in their own group (Elif's NULL major).</li><li>SUM/AVG/MIN/MAX of a group that's all NULLs is NULL.</li></ul>\n<p>Decide deliberately how NULL should count. \"Average score so far\" should skip in-progress courses (the default). \"Average with missing work as zero\" needs <code>AVG(COALESCE(score, 0))</code>. These give different answers, and choosing wrongly is a classic reporting bug.</p>",
"ex": "SELECT COUNT(*) AS enrollments,\n       COUNT(score) AS graded,\n       COUNT(*) - COUNT(score) AS in_progress,\n       ROUND(AVG(score), 1) AS avg_graded,\n       ROUND(AVG(COALESCE(score, 0)), 1) AS avg_missing_as_zero\nFROM enrollments;\n\nSELECT COALESCE(major, 'Undeclared') AS major, COUNT(*) AS students\nFROM students\nGROUP BY major\nORDER BY students DESC, major;",
"task": "<p>For each <code>term</code>, show <code>enrollments</code>, <code>graded</code> (enrollments with a score) and <code>avg_score</code> (rounded to 1 decimal, averaging only graded ones). Sort by term.</p>",
"st": "SELECT term, COUNT(*) AS enrollments\nFROM enrollments\nGROUP BY term;",
"h": "COUNT(score) AS graded, ROUND(AVG(score), 1) AS avg_score ... ORDER BY term",
"s": "SELECT term,\n       COUNT(*) AS enrollments,\n       COUNT(score) AS graded,\n       ROUND(AVG(score), 1) AS avg_score\nFROM enrollments\nGROUP BY term\nORDER BY term;",
"deeper": "<p>The 2026-spring term shows <code>avg_score</code> NULL: every score is missing, so there's nothing to average. That's honest (there is no average yet); showing 0 would be misleading. In reports, label it clearly rather than replacing it with a number.</p>\n<p>NULLs also affect <code>DISTINCT</code> (one NULL), <code>ORDER BY</code> (first or last depending on the database), <code>UNIQUE</code> constraints (most databases allow many NULLs), and joins (NULL keys never match). The common thread: NULL is \"unknown\", and SQL refuses to guess.</p>\n<p><code>NULLIF</code> turns sentinel values back into NULL, which is useful with imported data where missing values were written as <code>''</code>, <code>'N/A'</code> or <code>-1</code>: <code>AVG(NULLIF(score, -1))</code>.</p>",
"terms": [
[
"in-progress value",
"A legitimate NULL meaning \"not known yet\"."
],
[
"sentinel value",
"A fake value standing in for missing data, like -1."
],
[
"NULLIF",
"Converts a sentinel to NULL."
],
[
"COALESCE",
"Replaces NULL with a default."
]
],
"mistakes": [
"Treating missing scores as zero without deciding to.",
"Replacing an undefined average with 0 in a report.",
"Using sentinel values like -1 instead of NULL."
],
"recap": [
"Aggregates skip NULLs; COUNT(*) doesn't.",
"COALESCE inside an aggregate changes the meaning.",
"All-NULL groups aggregate to NULL.",
"Clean sentinels with NULLIF."
],
"qs": [
{
"q": "What does this return?",
"w": "19 enrollments, 4 without a score.",
"p": 1,
"c": "SELECT COUNT(score) FROM enrollments;",
"a": "15"
},
{
"q": "What does this return?",
"w": "Elif hasn't declared a major.",
"p": 1,
"c": "SELECT COUNT(*) FROM students WHERE major IS NULL;",
"a": "1"
},
{
"q": "What does this return?",
"w": "No graded rows means no average.",
"p": 1,
"c": "SELECT AVG(score) FROM enrollments WHERE term = '2026-spring';",
"a": "NULL"
},
{
"q": "What does this return?",
"w": "Diego's Calculus score.",
"p": 1,
"c": "SELECT MAX(score) FROM enrollments;",
"a": "99"
},
{
"q": "What does AVG(COALESCE(score, 0)) do differently from AVG(score)?",
"w": "It changes the denominator and the total.",
"o": [
"Counts missing scores as zeros",
"Ignores zero scores",
"Nothing; they're the same"
],
"a": 0
},
{
"q": "Which function turns a sentinel like -1 into NULL?",
"w": "NULLIF(score, -1).",
"o": [
"NULLIF",
"COALESCE",
"IFNULL"
],
"a": 0
}
]
},
{
"t": "Combining text in groups",
"m": 12,
"db": "school",
"b": "<p>Sometimes the summary you want is a list: \"all courses each student takes\". <code>GROUP_CONCAT</code> (SQLite, MySQL) joins a group's values into one text value:</p>\n<pre><code>SELECT student_id, GROUP_CONCAT(course_id, ', ') AS courses\nFROM enrollments\nGROUP BY student_id;</code></pre>\n<ul><li>The second argument is the separator (default comma).</li><li>The order of items isn't guaranteed unless you specify it: SQLite 3.44+ and MySQL support <code>GROUP_CONCAT(x, ', ' ORDER BY x)</code>; a reliable trick in older SQLite is to aggregate from an ordered subquery.</li><li>The standard function is <code>STRING_AGG(x, ', ' ORDER BY x)</code> (PostgreSQL, SQL Server, and SQLite 3.44+ as an alias).</li><li><code>GROUP_CONCAT(DISTINCT x)</code> removes duplicates.</li></ul>",
"ex": "SELECT student_id, COUNT(*) AS courses, GROUP_CONCAT(course_id, ', ') AS course_ids\nFROM enrollments\nGROUP BY student_id\nORDER BY student_id;\n\nSELECT dept, GROUP_CONCAT(name, ' & ') AS teachers\nFROM teachers\nGROUP BY dept\nORDER BY dept;",
"task": "<p>For each <code>year</code> of study, show the year and a column <code>students</code> listing the student names in that year, separated by <code>, </code> and in alphabetical order. Sort by year.</p>",
"st": "SELECT year, COUNT(*) AS students\nFROM students\nGROUP BY year;",
"h": "Aggregate from a sorted subquery: SELECT year, GROUP_CONCAT(name, ', ') AS students FROM (SELECT * FROM students ORDER BY name) GROUP BY year ORDER BY year",
"s": "SELECT year, GROUP_CONCAT(name, ', ') AS students\nFROM (SELECT year, name FROM students ORDER BY name)\nGROUP BY year\nORDER BY year;",
"deeper": "<p>The subquery-ordering trick works in SQLite because it processes the sorted rows in order, but the SQL standard doesn't promise that; with PostgreSQL always write <code>STRING_AGG(name, ', ' ORDER BY name)</code>.</p>\n<p>Concatenated lists are great for display but awkward to query further. For more structure, aggregate to JSON: SQLite's <code>json_group_array(name)</code> or PostgreSQL's <code>json_agg</code> produce arrays an app can parse directly. PostgreSQL's <code>array_agg</code> builds real arrays.</p>\n<p>Very long lists can hit limits (MySQL's <code>group_concat_max_len</code> defaults to 1024 characters and silently truncates). Know your database's limits before relying on it.</p>",
"terms": [
[
"GROUP_CONCAT",
"Joins a group's values into one text value (SQLite, MySQL)."
],
[
"STRING_AGG",
"The standard equivalent with a separator and ORDER BY."
],
[
"separator",
"The text placed between items."
],
[
"json_group_array",
"SQLite's aggregate that builds a JSON array."
]
],
"mistakes": [
"Assuming the list comes out sorted.",
"Forgetting the separator includes a space: ', ' vs ','.",
"Trying to filter by an item inside the concatenated text."
],
"recap": [
"GROUP_CONCAT / STRING_AGG turn groups into lists.",
"Specify order explicitly.",
"JSON aggregates give structured lists.",
"Watch for length limits."
],
"qs": [
{
"q": "What does this return?",
"w": "The separator goes between items.",
"p": 1,
"c": "SELECT GROUP_CONCAT(x, '-') FROM (SELECT 'a' AS x UNION ALL SELECT 'b' UNION ALL SELECT 'c');",
"a": "a-b-c"
},
{
"q": "What does this return?",
"w": "The default separator is a comma.",
"p": 1,
"c": "SELECT GROUP_CONCAT(DISTINCT dept) FROM (SELECT dept FROM teachers ORDER BY dept);",
"a": "Chemistry,Computer Science,English,Mathematics"
},
{
"q": "What does this return?",
"w": "A JSON array of the codes.",
"p": 1,
"c": "SELECT json_group_array(code) FROM (SELECT code FROM courses WHERE credits = 3 ORDER BY code);",
"a": "[\"CS305\",\"ENG100\",\"MATH210\"]"
},
{
"q": "What's the standard SQL name for GROUP_CONCAT?",
"w": "Oracle calls it LISTAGG.",
"o": [
"STRING_AGG",
"LISTAGG_TEXT",
"CONCAT_ALL"
],
"a": 0
},
{
"q": "Is GROUP_CONCAT's item order guaranteed without ORDER BY?",
"w": "Specify the order.",
"o": [
"Yes",
"No"
],
"a": 1
},
{
"q": "What's the default separator for GROUP_CONCAT in SQLite?",
"w": "A comma without a space.",
"a": [
",",
"comma",
"a comma"
]
}
]
},
{
"t": "How a query is evaluated",
"m": 14,
"db": "shop",
"b": "<p>You write clauses in one order but the database evaluates them in another. The <strong>logical order of evaluation</strong>:</p>\n<ol><li><code>FROM</code> (and joins): which rows are available.</li><li><code>WHERE</code>: filter rows.</li><li><code>GROUP BY</code>: form groups.</li><li><code>HAVING</code>: filter groups.</li><li><code>SELECT</code>: compute output columns and aliases (and window functions).</li><li><code>DISTINCT</code>: remove duplicates.</li><li><code>ORDER BY</code>: sort.</li><li><code>LIMIT</code>/<code>OFFSET</code>: cut.</li></ol>\n<p>This explains most \"why doesn't this work?\" moments:</p>\n<ul><li>WHERE can't use SELECT aliases or aggregates (they don't exist yet).</li><li>ORDER BY can use aliases (SELECT already ran).</li><li>LIMIT applies after sorting, so ORDER BY + LIMIT gives the top N.</li></ul>\n<p>The <em>physical</em> plan can differ (the optimizer may filter during the scan or use an index), but the result is always as if this order were followed.</p>",
"ex": "SELECT category, COUNT(*) AS n, ROUND(AVG(price), 2) AS avg_price\nFROM products\nWHERE stock > 0\nGROUP BY category\nHAVING COUNT(*) >= 2\nORDER BY avg_price DESC\nLIMIT 3;",
"task": "<p>Write one query using every clause in order: from <code>order_items</code>, ignore lines with <code>qty</code> of 1, group by <code>product_id</code>, keep products whose total <code>revenue</code> (qty × unit_price) is at least 20, show <code>product_id</code>, <code>lines</code> (count) and <code>revenue</code> (rounded to 2 decimals), sort by revenue highest first, and return the top 3.</p>",
"st": "SELECT product_id\nFROM order_items;",
"h": "WHERE qty > 1 GROUP BY product_id HAVING SUM(qty * unit_price) >= 20 ORDER BY revenue DESC LIMIT 3",
"s": "SELECT product_id, COUNT(*) AS lines, ROUND(SUM(qty * unit_price), 2) AS revenue\nFROM order_items\nWHERE qty > 1\nGROUP BY product_id\nHAVING SUM(qty * unit_price) >= 20\nORDER BY revenue DESC\nLIMIT 3;",
"deeper": "<p>Knowing the order lets you debug big queries in stages: run just FROM + WHERE and look at the rows; add GROUP BY and look at the groups; then add HAVING; and so on. That's how experienced analysts approach a confusing result.</p>\n<p>The query optimizer rearranges work freely as long as the result is the same: it may push filters down, reorder joins, use indexes to avoid sorting, or stop early for LIMIT. You'll read its decisions with <code>EXPLAIN QUERY PLAN</code> in Level 6.</p>\n<p>Window functions (Level 5) are computed in the SELECT step, after WHERE, GROUP BY and HAVING, which is why you can't filter on them directly in WHERE and need a subquery or CTE.</p>",
"terms": [
[
"logical order of evaluation",
"FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT."
],
[
"query optimizer",
"The part of the database that chooses how to execute a query."
],
[
"execution plan",
"The physical steps the database actually takes."
]
],
"mistakes": [
"Using a SELECT alias in WHERE.",
"Expecting LIMIT to apply before ORDER BY.",
"Debugging a long query all at once instead of clause by clause."
],
"recap": [
"Written order ≠ evaluation order.",
"FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.",
"Aliases are usable in ORDER BY, not WHERE.",
"Debug queries one clause at a time."
],
"qs": [
{
"q": "Which runs first?",
"w": "FROM, then WHERE.",
"o": [
"WHERE",
"SELECT",
"HAVING"
],
"a": 0
},
{
"q": "Which runs last?",
"w": "The final cut after sorting.",
"o": [
"LIMIT",
"ORDER BY",
"SELECT"
],
"a": 0
},
{
"q": "How many rows does this return?",
"w": "Drinks and Gear have 3 or more in-stock products.",
"p": 1,
"c": "SELECT category FROM products WHERE stock > 0 GROUP BY category HAVING COUNT(*) >= 3;",
"a": "2"
},
{
"q": "Can ORDER BY use a SELECT alias?",
"w": "WHERE can't; ORDER BY can.",
"o": [
"Yes, it runs after SELECT",
"No"
],
"a": 0
},
{
"q": "What does this return?",
"w": "ORDER BY sees the alias.",
"p": 1,
"c": "SELECT price * 2 AS doubled FROM products ORDER BY doubled DESC LIMIT 1;",
"a": "79.98"
},
{
"q": "What's the part of the database that chooses how to run a query called?",
"w": "It picks indexes, join order and more.",
"a": [
"optimizer",
"query optimizer",
"the query optimizer",
"planner",
"query planner"
]
}
]
},
{
"t": "Level project: business report",
"m": 30,
"project": true,
"db": "shop",
"b": "<p>The shop owner wants a <strong>customer activity report</strong> built from the <code>orders</code> table.</p>\n<p>For each customer who has placed at least 2 orders, show:</p>\n<ul><li><code>customer_id</code></li><li><code>orders</code>: number of orders</li><li><code>delivered</code>: delivered orders</li><li><code>not_delivered</code>: all other orders</li><li><code>first_order</code> and <code>last_order</code> dates</li><li><code>days_active</code>: whole days between first and last order</li></ul>\n<p>Sort by number of orders (highest first), then by customer id.</p>",
"ex": "SELECT customer_id,\n       COUNT(*) AS orders,\n       MIN(ordered_at) AS first_order\nFROM orders\nGROUP BY customer_id\nORDER BY customer_id\nLIMIT 3;",
"task": "<p>Write the customer orders report.</p>",
"st": "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nGROUP BY customer_id;",
"h": "SUM(status = 'delivered') AS delivered, SUM(status <> 'delivered') AS not_delivered, CAST(JULIANDAY(MAX(ordered_at)) - JULIANDAY(MIN(ordered_at)) AS INTEGER) AS days_active, HAVING COUNT(*) >= 2",
"s": "SELECT customer_id,\n       COUNT(*) AS orders,\n       SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered,\n       SUM(CASE WHEN status <> 'delivered' THEN 1 ELSE 0 END) AS not_delivered,\n       MIN(ordered_at) AS first_order,\n       MAX(ordered_at) AS last_order,\n       CAST(JULIANDAY(MAX(ordered_at)) - JULIANDAY(MIN(ordered_at)) AS INTEGER) AS days_active\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 2\nORDER BY orders DESC, customer_id;",
"deeper": "<p>Reports like this are the bread and butter of analytics: counts, splits by condition, first and last dates, and spans. With customer names instead of ids it would be ready for a manager; that needs joining <code>orders</code> to <code>customers</code>, the subject of Level 2.</p>\n<p>Notice how much one query did: a filter on groups, five aggregates, conditional logic and date arithmetic, all in a single pass over the table. Doing the same in a spreadsheet takes several pivot tables and formulas.</p>\n<p>Production reports also pin the time window explicitly (<code>WHERE ordered_at &lt; '2026-01-01'</code>) so re-running next month gives the same numbers for the same period.</p>",
"terms": [
[
"report",
"A query summarising data for a decision-maker."
],
[
"metric",
"A measured quantity, like orders per customer."
],
[
"time window",
"The date range a report covers."
],
[
"reproducible",
"Giving the same answer when re-run."
]
],
"mistakes": [
"Filtering groups in WHERE instead of HAVING.",
"Forgetting to cast the day difference to an integer.",
"Leaving the report's time window implicit."
],
"recap": [
"Combine COUNT, conditional sums, MIN and MAX.",
"HAVING filters to customers with 2+ orders.",
"Date math with JULIANDAY.",
"Pin time windows for reproducible reports."
],
"qs": [
{
"q": "How many customers have at least 2 orders?",
"w": "A subquery in FROM, counted.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2);",
"a": "6"
},
{
"q": "What does this return?",
"w": "Ada's latest order.",
"p": 1,
"c": "SELECT MAX(ordered_at) FROM orders WHERE customer_id = 1;",
"a": "2025-11-30"
},
{
"q": "What does this return?",
"w": "Days between Ada's first and last order.",
"p": 1,
"c": "SELECT CAST(JULIANDAY('2025-11-30') - JULIANDAY('2025-03-02') AS INTEGER);",
"a": "273"
},
{
"q": "Which customer has the most orders?",
"w": "Ada, with 4.",
"p": 1,
"c": "SELECT customer_id FROM orders GROUP BY customer_id ORDER BY COUNT(*) DESC LIMIT 1;",
"a": "1"
},
{
"q": "Why pin a report's date range?",
"w": "Reproducibility.",
"o": [
"So re-running it later gives the same numbers for that period",
"It's required by SQL",
"It makes the query shorter"
],
"a": 0
},
{
"q": "Which clause keeps only customers with 2 or more orders?",
"w": "Group conditions go in HAVING.",
"o": [
"HAVING COUNT(*) >= 2",
"WHERE COUNT(*) >= 2",
"LIMIT 2"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "-- db: shop\nSELECT COUNT(*), COUNT(city) FROM customers;",
"o": [
"10 9",
"10 10",
"9 9"
],
"a": "10 9",
"why": "COUNT(city) skips the NULL."
},
{
"c": "SELECT AVG(x) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT NULL UNION ALL SELECT 3);",
"o": [
"2",
"1.5",
"NULL"
],
"a": "2",
"why": "NULL is skipped: (1 + 2 + 3) / 3."
},
{
"c": "SELECT SUM(x) FROM (SELECT NULL AS x);",
"o": [
"NULL",
"0",
"An error"
],
"a": "NULL",
"why": "Summing no values gives NULL."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM orders WHERE status = 'returned';",
"o": [
"0",
"NULL",
"No rows"
],
"a": "0",
"why": "One row, with zero."
},
{
"c": "-- db: shop\nSELECT MIN(joined) FROM customers;",
"o": [
"2025-01-14",
"2025-10-15",
"Ada Lovelace"
],
"a": "2025-01-14",
"why": "MIN works on ISO dates."
},
{
"c": "SELECT COUNT(DISTINCT x) FROM (SELECT 'a' AS x UNION ALL SELECT 'a' UNION ALL SELECT NULL);",
"o": [
"1",
"2",
"3"
],
"a": "1",
"why": "One distinct non-NULL value."
},
{
"c": "SELECT TOTAL(x) IS NULL, SUM(x) IS NULL FROM (SELECT NULL AS x);",
"o": [
"0 1",
"1 1",
"0 0"
],
"a": "0 1",
"why": "TOTAL returns 0.0 where SUM returns NULL."
},
{
"c": "SELECT TYPEOF(AVG(4));",
"o": [
"real",
"integer",
"text"
],
"a": "real",
"why": "AVG always returns a decimal in SQLite."
},
{
"c": "-- db: shop\nSELECT COUNT(*) FROM products GROUP BY category ORDER BY COUNT(*) DESC LIMIT 1;",
"o": [
"4",
"3",
"13"
],
"a": "4",
"why": "Gear has 4 products."
},
{
"c": "SELECT 3 = 3.0, '3' = 3;",
"o": [
"1 0",
"1 1",
"0 0"
],
"a": "1 0",
"why": "Numbers compare by value; text and numbers aren't equal."
}
],
"bugs": [
{
"c": "-- db: shop\nSELECT COUNT(email) FROM customers;",
"o": "10",
"tip": "Count rows, not non-NULL emails.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM customers;"
},
{
"c": "-- db: shop\nSELECT category, COUNT(*) FROM products WHERE COUNT(*) > 3 GROUP BY category;",
"o": "Gear 4",
"tip": "Conditions on aggregates belong after grouping.",
"fix": "-- db: shop\nSELECT category, COUNT(*) FROM products GROUP BY category HAVING COUNT(*) > 3;"
},
{
"c": "-- db: school\nSELECT ROUND(AVG(score), 1) FROM enrollments WHERE term = '2025-fall';",
"o": "76.9",
"tip": "Missing work should count as zero for this report.",
"fix": "-- db: school\nSELECT ROUND(AVG(COALESCE(score, 0)), 1) FROM enrollments WHERE term = '2025-fall';"
},
{
"c": "-- db: shop\nSELECT SUM(CASE WHEN status = 'cancelled' THEN 1 END) FROM orders WHERE customer_id = 1;",
"o": "0",
"tip": "No matches gives NULL without an ELSE.",
"fix": "-- db: shop\nSELECT SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) FROM orders WHERE customer_id = 1;"
},
{
"c": "-- db: shop\nSELECT ROUND(COUNT(*) * 100 / (SELECT COUNT(*) FROM orders), 1) FROM orders WHERE status = 'delivered';",
"o": "72.2",
"tip": "Integer division drops the decimals. Make one side a decimal.",
"fix": "-- db: shop\nSELECT ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM orders), 1) FROM orders WHERE status = 'delivered';"
},
{
"c": "-- db: shop\nSELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id ORDER BY n LIMIT 1;",
"o": "1 4",
"tip": "The task: the customer with the most orders.",
"fix": "-- db: shop\nSELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id ORDER BY n DESC LIMIT 1;"
},
{
"c": "-- db: gym\nSELECT type, COUNT(*) FROM workouts ORDER BY type;",
"o": "cardio 5\nhiit 4\nstrength 8\nyoga 3",
"tip": "The goal is one count per workout type.",
"fix": "-- db: gym\nSELECT type, COUNT(*) FROM workouts GROUP BY type ORDER BY type;"
},
{
"c": "-- db: shop\nSELECT COUNT(DISTINCT city) FROM customers;",
"o": "7",
"tip": "The task counts the unknown city as its own group.",
"fix": "-- db: shop\nSELECT COUNT(*) FROM (SELECT city FROM customers GROUP BY city);"
}
]
});
