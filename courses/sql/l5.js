/* generated from course-src/sql/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Analytics with window functions",
"blurb": "Calculations across related rows without collapsing them: OVER and PARTITION BY, ranking and top-N per group, running totals and moving averages, LAG and LEAD for change over time, percentiles, gaps and islands, pivots and cohort analysis.",
"lessons": [
{
"t": "Window functions: the idea",
"m": 16,
"db": "company",
"b": "<p>GROUP BY collapses rows: one row per group. <strong>Window functions</strong> compute across a set of rows <em>but keep every row</em>. You add <code>OVER (...)</code> to an aggregate:</p>\n<pre><code>SELECT name, dept, salary,\n       AVG(salary) OVER (PARTITION BY dept) AS dept_avg\nFROM staff;</code></pre>\n<p>Each employee keeps their own row, with their department's average alongside. That makes comparisons easy: <code>salary - dept_avg</code>, or each salary's share of the total.</p>\n<ul><li><code>OVER ()</code> (empty) means the window is <em>all</em> rows in the result.</li><li><code>PARTITION BY col</code> splits rows into independent windows, like GROUP BY without collapsing.</li><li><code>ORDER BY</code> inside OVER (next lessons) orders rows within each window, for rankings and running totals.</li></ul>\n<p>Window functions run after WHERE, GROUP BY and HAVING (in the SELECT step), so they see the filtered rows. SQLite supports them since 3.25 (2018); every major database does.</p>",
"ex": "SELECT name, dept, salary,\n       ROUND(AVG(salary) OVER (PARTITION BY dept)) AS dept_avg,\n       salary - ROUND(AVG(salary) OVER (PARTITION BY dept)) AS vs_dept,\n       ROUND(100.0 * salary / SUM(salary) OVER (), 1) AS pct_of_payroll\nFROM staff\nORDER BY dept, salary DESC;",
"task": "<p>For each employee show <code>name</code>, <code>dept</code>, <code>salary</code>, <code>dept_max</code> (highest salary in their department) and <code>dept_count</code> (number of people in their department). Sort by dept, then name.</p>",
"st": "SELECT name, dept, salary\nFROM staff\nORDER BY dept, name;",
"ck": "result\nmust: \\bover\\s*\\( | Use window functions with OVER.",
"h": "MAX(salary) OVER (PARTITION BY dept) AS dept_max, COUNT(*) OVER (PARTITION BY dept) AS dept_count",
"s": "SELECT name, dept, salary,\n       MAX(salary) OVER (PARTITION BY dept) AS dept_max,\n       COUNT(*) OVER (PARTITION BY dept) AS dept_count\nFROM staff\nORDER BY dept, name;",
"deeper": "<p>Before window functions, the same report needed a join to a grouped subquery (<code>JOIN (SELECT dept, AVG(salary) ... GROUP BY dept)</code>) or correlated subqueries. Window functions express it directly and usually run faster: one sort per partition instead of repeated lookups.</p>\n<p>A query can contain many window functions with different partitions; the database sorts as needed for each. A <code>WINDOW</code> clause lets you name a definition once: <code>... OVER w FROM staff WINDOW w AS (PARTITION BY dept)</code>.</p>\n<p>Window functions are at the heart of analytics SQL: rankings, running totals, period-over-period change, retention and sessionisation all use them. Interviewers for data roles love them for the same reason.</p>",
"terms": [
[
"window function",
"A calculation across related rows that keeps every row."
],
[
"OVER",
"Turns a function into a window function and defines its window."
],
[
"PARTITION BY",
"Splits rows into independent windows."
],
[
"window",
"The set of rows a window function looks at for the current row."
]
],
"mistakes": [
"Using GROUP BY when you need each row kept.",
"Forgetting OVER, which turns the query into a single aggregate row.",
"Trying to filter on a window function in WHERE (use a subquery or CTE)."
],
"recap": [
"func(...) OVER (...) computes across rows but keeps them all.",
"PARTITION BY = per-group, without collapsing.",
"OVER () = the whole result.",
"Runs after WHERE/GROUP BY/HAVING."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "Window functions keep every row.",
"p": 1,
"c": "SELECT name, AVG(salary) OVER () FROM staff;",
"a": "12"
},
{
"q": "How many rows does this return?",
"w": "A plain aggregate collapses to one row.",
"p": 1,
"c": "SELECT AVG(salary) FROM staff;",
"a": "1"
},
{
"q": "What does this return?",
"w": "WHERE runs first, so the window only sees Gina's row.",
"p": 1,
"c": "SELECT COUNT(*) OVER (PARTITION BY dept) FROM staff WHERE name = 'Gina';",
"a": "1"
},
{
"q": "What does PARTITION BY do?",
"w": "Each partition is computed independently.",
"o": [
"Splits rows into separate windows, like GROUP BY without collapsing",
"Sorts the output",
"Removes duplicates"
],
"a": 0
},
{
"q": "Can you use a window function in WHERE?",
"w": "Window functions run in the SELECT step.",
"o": [
"Yes",
"No, compute it in a subquery or CTE first"
],
"a": 1
},
{
"q": "What does this return?",
"w": "The window only sees rows that survived WHERE.",
"p": 1,
"c": "SELECT MAX(salary) OVER (PARTITION BY dept) FROM staff WHERE name = 'Ben';",
"a": "120000"
}
]
},
{
"t": "Ranking: ROW_NUMBER, RANK, DENSE_RANK",
"m": 16,
"db": "company",
"b": "<p>Ranking functions number rows within each window according to <code>ORDER BY</code>:</p>\n<table><tr><th>Function</th><th>Ties</th><th>Example for 100, 90, 90, 80</th></tr>\n<tr><td><code>ROW_NUMBER()</code></td><td>arbitrary but unique numbers</td><td>1, 2, 3, 4</td></tr>\n<tr><td><code>RANK()</code></td><td>ties share a rank, then skip</td><td>1, 2, 2, 4</td></tr>\n<tr><td><code>DENSE_RANK()</code></td><td>ties share a rank, no gaps</td><td>1, 2, 2, 3</td></tr></table>\n<pre><code>SELECT name, dept, salary,\n       RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rank_in_dept\nFROM staff;</code></pre>\n<p>Choose by what the question means: \"the top 3 rows\" (ROW_NUMBER), \"everyone who placed in the top 3, ties included\" (RANK or DENSE_RANK). Add a tiebreaker to ROW_NUMBER's ORDER BY (like <code>id</code>) to make it deterministic.</p>",
"ex": "WITH scores(name, points) AS (\n  VALUES ('Ana', 100), ('Bo', 90), ('Cy', 90), ('Di', 80)\n)\nSELECT name, points,\n       ROW_NUMBER() OVER (ORDER BY points DESC, name) AS row_num,\n       RANK() OVER (ORDER BY points DESC) AS rnk,\n       DENSE_RANK() OVER (ORDER BY points DESC) AS dense\nFROM scores;\n\nSELECT name, dept, salary,\n       RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rank_in_dept\nFROM staff\nORDER BY dept, rank_in_dept;",
"task": "<p>Rank employees by hire date within each department: show <code>name</code>, <code>dept</code>, <code>hired</code> and <code>seniority</code> (1 for the earliest hire in the department). Sort by dept, then seniority.</p>",
"st": "SELECT name, dept, hired\nFROM staff\nORDER BY dept, hired;",
"ck": "result\nmust: \\bover\\s*\\( | Use a window function.",
"h": "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY hired) AS seniority",
"s": "SELECT name, dept, hired,\n       ROW_NUMBER() OVER (PARTITION BY dept ORDER BY hired) AS seniority\nFROM staff\nORDER BY dept, seniority;",
"deeper": "<p>Ranking functions require ORDER BY inside OVER (otherwise \"first\" is meaningless). The ORDER BY inside OVER controls ranking; the query's final ORDER BY controls output order. They're independent, and you usually want both.</p>\n<p><code>PERCENT_RANK()</code> gives relative standing from 0 to 1, and <code>CUME_DIST()</code> the fraction of rows at or below the current one; both are handy for \"top 10%\" questions. <code>NTILE(n)</code> splits rows into n buckets (lesson 9).</p>\n<p>ROW_NUMBER is also the standard tool for deduplication: number duplicates within each key ordered by \"best first\", then keep row 1.</p>",
"terms": [
[
"ROW_NUMBER",
"Unique sequential numbers within a window."
],
[
"RANK",
"Ties share a rank; later ranks skip."
],
[
"DENSE_RANK",
"Ties share a rank; no gaps."
],
[
"tiebreaker",
"An extra ORDER BY key making results deterministic."
]
],
"mistakes": [
"Using ROW_NUMBER when ties should share a place.",
"Forgetting a tiebreaker, so ROW_NUMBER changes between runs.",
"Confusing the OVER ORDER BY with the query's ORDER BY."
],
"recap": [
"ROW_NUMBER: unique; RANK: gaps after ties; DENSE_RANK: no gaps.",
"ORDER BY inside OVER defines the ranking.",
"PARTITION BY ranks within groups.",
"Add tiebreakers for determinism."
],
"qs": [
{
"q": "What does this return?",
"w": "1, 1, then 3 (RANK skips).",
"p": 1,
"c": "SELECT RANK() OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 1 UNION ALL SELECT 2) ORDER BY 1 DESC LIMIT 1;",
"a": "3"
},
{
"q": "What does this return?",
"w": "1, 1, then 2 (no gaps).",
"p": 1,
"c": "SELECT DENSE_RANK() OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 1 UNION ALL SELECT 2) ORDER BY 1 DESC LIMIT 1;",
"a": "2"
},
{
"q": "What does this return?",
"w": "Rosa, Ken, then Ines.",
"p": 1,
"c": "SELECT name FROM (SELECT name, RANK() OVER (ORDER BY salary DESC) AS r FROM staff) WHERE r = 3;",
"a": "Ines"
},
{
"q": "For \"everyone who finished in the top 3, including ties\", which function fits?",
"w": "ROW_NUMBER would cut ties arbitrarily.",
"o": [
"RANK or DENSE_RANK",
"ROW_NUMBER",
"COUNT"
],
"a": 0
},
{
"q": "For scores 100, 90, 90, 80, what does DENSE_RANK give the 80?",
"w": "No gaps.",
"o": [
"3",
"4",
"2"
],
"a": 0
},
{
"q": "Which ranking function always gives unique numbers?",
"w": "Ties get different numbers.",
"a": [
"ROW_NUMBER",
"ROW_NUMBER()"
]
}
]
},
{
"t": "Top N per group",
"m": 14,
"db": "shop",
"b": "<p>\"The 2 most expensive products in each category\", \"each customer's latest order\", \"the best lift per exercise\": the top-N-per-group pattern. Number the rows in each group, then filter:</p>\n<pre><code>WITH ranked AS (\n  SELECT name, category, price,\n         ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn\n  FROM products\n)\nSELECT name, category, price\nFROM ranked\nWHERE rn &lt;= 2;</code></pre>\n<p>You need the CTE (or a subquery) because window functions can't appear in WHERE. Use RANK instead of ROW_NUMBER if ties at the cutoff should all be kept.</p>",
"ex": "WITH ranked AS (\n  SELECT name, category, price,\n         ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn\n  FROM products\n)\nSELECT category, rn, name, price\nFROM ranked\nWHERE rn <= 2\nORDER BY category, rn;",
"task": "<p>Show each customer's most recent order: <code>customer</code> (name), <code>order_id</code> and <code>ordered_at</code>, using ROW_NUMBER. Only customers with orders. Sort by customer name.</p>",
"st": "SELECT c.name AS customer, o.id AS order_id, o.ordered_at\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id\nORDER BY customer;",
"ck": "result\nmust: row_number|rank | Use ROW_NUMBER (or RANK).",
"h": "WITH ranked AS (SELECT o.*, ROW_NUMBER() OVER (PARTITION BY o.customer_id ORDER BY o.ordered_at DESC) AS rn FROM orders o) SELECT c.name AS customer, r.id AS order_id, r.ordered_at FROM ranked r JOIN customers c ON c.id = r.customer_id WHERE r.rn = 1",
"s": "WITH ranked AS (\n  SELECT o.id, o.customer_id, o.ordered_at,\n         ROW_NUMBER() OVER (PARTITION BY o.customer_id ORDER BY o.ordered_at DESC, o.id DESC) AS rn\n  FROM orders AS o\n)\nSELECT c.name AS customer, r.id AS order_id, r.ordered_at\nFROM ranked AS r\nJOIN customers AS c ON c.id = r.customer_id\nWHERE r.rn = 1\nORDER BY customer;",
"deeper": "<p>You've now seen four ways to get the latest row per group: NOT EXISTS, a join to MAX per group, correlated subqueries, and ROW_NUMBER. ROW_NUMBER is the most flexible (top 3, not just top 1; arbitrary tiebreakers) and usually performs well with an index on (partition column, order column).</p>\n<p>Some databases add a <code>QUALIFY</code> clause (Snowflake, BigQuery, DuckDB, Teradata) that filters on window functions directly: <code>... QUALIFY ROW_NUMBER() OVER (...) = 1</code>, saving the CTE.</p>\n<p>This also completes the Level 2 customer 360: a \"favorite category\" is the top-1-per-customer of category revenue.</p>",
"terms": [
[
"top-N per group",
"The N best rows within each group."
],
[
"QUALIFY",
"A clause filtering on window functions (some databases)."
],
[
"deduplication",
"Keeping one row per key, typically ROW_NUMBER = 1."
]
],
"mistakes": [
"Filtering on the window function in WHERE of the same query.",
"Using LIMIT, which applies to the whole result, not each group.",
"No tiebreaker, so \"latest\" is arbitrary when dates tie."
],
"recap": [
"Rank within PARTITION BY, filter rn ≤ N in an outer query.",
"ROW_NUMBER for exactly N; RANK to keep ties.",
"CTE or subquery is required (or QUALIFY).",
"Index the partition and order columns."
],
"qs": [
{
"q": "How many rows does this return?",
"w": "One per category.",
"p": 1,
"c": "WITH r AS (SELECT category, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn FROM products) SELECT * FROM r WHERE rn = 1;",
"a": "5"
},
{
"q": "What does this return?",
"w": "The cheapest drink.",
"p": 1,
"c": "WITH r AS (SELECT name, category, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price) AS rn FROM products) SELECT name FROM r WHERE rn = 1 AND category = 'Drinks';",
"a": "Oat milk"
},
{
"q": "Why doesn't LIMIT 2 give the top 2 per category?",
"w": "Use ROW_NUMBER per partition.",
"o": [
"LIMIT applies to the whole result, not each group",
"LIMIT can't be used with ORDER BY",
"It would, with GROUP BY"
],
"a": 0
},
{
"q": "How many rows does this return?",
"w": "Customers with 2+ orders contribute 2 rows, others 1.",
"p": 1,
"c": "WITH r AS (SELECT ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY ordered_at) AS rn FROM orders) SELECT * FROM r WHERE rn <= 2;",
"a": "15"
},
{
"q": "Which clause in some databases filters directly on window functions?",
"w": "Snowflake, BigQuery, DuckDB.",
"o": [
"QUALIFY",
"HAVING",
"FILTER"
],
"a": 0
},
{
"q": "To keep all products tied at the price cutoff, use...?",
"w": "RANK gives ties the same number.",
"o": [
"RANK",
"ROW_NUMBER"
],
"a": 0
}
]
},
{
"t": "Running totals and cumulative sums",
"m": 14,
"db": "company",
"b": "<p>Add <code>ORDER BY</code> inside OVER to an aggregate and it becomes <strong>cumulative</strong>: each row's value covers the rows from the start of the window up to the current row.</p>\n<pre><code>SELECT month, region, amount,\n       SUM(amount) OVER (PARTITION BY region ORDER BY month) AS running_total\nFROM revenue;</code></pre>\n<p>Uses: year-to-date revenue, cumulative signups, account balances from transactions, progress toward a goal. Combine with a total for \"percent of year so far\": <code>SUM(amount) OVER (ORDER BY month) * 100.0 / SUM(amount) OVER ()</code>.</p>\n<p>One subtlety: with ORDER BY, the default frame includes all rows <em>tied</em> with the current one (RANGE mode). If two rows share a month, both get the same running total. Use <code>ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code> to go strictly row by row (next lesson).</p>",
"ex": "SELECT month, region, amount,\n       SUM(amount) OVER (PARTITION BY region ORDER BY month) AS running_total\nFROM revenue\nWHERE month <= '2025-04'\nORDER BY region, month;\n\nSELECT month,\n       SUM(amount) AS month_total,\n       SUM(SUM(amount)) OVER (ORDER BY month) AS ytd,\n       ROUND(100.0 * SUM(SUM(amount)) OVER (ORDER BY month) / SUM(SUM(amount)) OVER (), 1) AS pct_of_year\nFROM revenue\nGROUP BY month\nORDER BY month;",
"task": "<p>Using the <code>visits</code> table, show each <code>day</code>, <code>signups</code> and <code>cumulative_signups</code> (total signups up to and including that day). Sort by day.</p>",
"st": "SELECT day, signups\nFROM visits\nORDER BY day;",
"h": "SUM(signups) OVER (ORDER BY day) AS cumulative_signups",
"s": "SELECT day, signups,\n       SUM(signups) OVER (ORDER BY day) AS cumulative_signups\nFROM visits\nORDER BY day;",
"deeper": "<p>Notice <code>SUM(SUM(amount)) OVER (...)</code>: the inner SUM is the GROUP BY aggregate (per month), the outer is a window over those grouped rows. Window functions run after grouping, so they can aggregate aggregates. It looks odd at first and is extremely useful.</p>\n<p>Before window functions, running totals needed a self join (<code>JOIN revenue r2 ON r2.month &lt;= r1.month</code>), which is O(n²). Window functions do it in one ordered pass.</p>\n<p>In finance, running balances computed this way are typically verified against stored balances: a mismatch reveals a missing or duplicated transaction.</p>",
"terms": [
[
"running total",
"A cumulative sum up to each row."
],
[
"cumulative",
"Accumulating from the start to the current row."
],
[
"year-to-date (YTD)",
"Accumulated from the start of the year."
],
[
"window frame",
"Which rows around the current one a window function uses."
]
],
"mistakes": [
"Forgetting ORDER BY inside OVER (you get the grand total on every row).",
"Not partitioning when totals should restart per group.",
"Ties in the ORDER BY giving equal running totals unexpectedly."
],
"recap": [
"SUM(x) OVER (ORDER BY t) = running total.",
"PARTITION BY restarts it per group.",
"SUM(SUM(x)) OVER (...) windows over grouped rows.",
"Watch ties (RANGE vs ROWS)."
],
"qs": [
{
"q": "What does this return?",
"w": "42000 + 39000 + 47000.",
"p": 1,
"c": "SELECT SUM(amount) OVER (ORDER BY month) FROM revenue WHERE region = 'East' AND month <= '2025-03' ORDER BY month DESC LIMIT 1;",
"a": "128000"
},
{
"q": "What does this return?",
"w": "With no ORDER BY, every row sees the whole total.",
"p": 1,
"c": "SELECT SUM(x) OVER () FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) LIMIT 1;",
"a": "6"
},
{
"q": "What does this return?",
"w": "The final cumulative total equals the overall sum.",
"p": 1,
"c": "SELECT MAX(running) FROM (SELECT SUM(signups) OVER (ORDER BY day) AS running FROM visits);",
"a": "493"
},
{
"q": "What resets a running total for each region?",
"w": "Each partition starts from zero.",
"o": [
"PARTITION BY region",
"GROUP BY region",
"ORDER BY region"
],
"a": 0
},
{
"q": "What does SUM(x) OVER () give on every row?",
"w": "No ORDER BY: the whole window.",
"o": [
"The grand total",
"A running total",
"x itself"
],
"a": 0
},
{
"q": "What's a cumulative sum from the start of the year called?",
"w": "A running total partitioned by year.",
"a": [
"year-to-date",
"YTD",
"year to date"
]
}
]
},
{
"t": "Window frames and moving averages",
"m": 16,
"db": "company",
"b": "<p>The <strong>frame</strong> says exactly which rows, relative to the current one, the function uses:</p>\n<pre><code>AVG(visitors) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)   -- 7-day moving average</code></pre>\n<ul><li><code>ROWS BETWEEN n PRECEDING AND m FOLLOWING</code>: counts physical rows.</li><li><code>UNBOUNDED PRECEDING</code> / <code>UNBOUNDED FOLLOWING</code>: from the start / to the end.</li><li><code>RANGE BETWEEN ...</code>: by value instead of row count (rows with equal ORDER BY values are treated together); <code>GROUPS</code> counts groups of ties.</li><li>The default with ORDER BY is <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>.</li></ul>\n<p>Moving averages smooth noisy daily numbers to show trends. Near the start, the frame has fewer rows (a 3-day average on day 1 averages just one day); decide whether to show those or start from the first full window.</p>",
"ex": "SELECT day, visitors,\n       ROUND(AVG(visitors) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS avg_3day,\n       MAX(visitors) OVER (ORDER BY day ROWS BETWEEN 3 PRECEDING AND 3 FOLLOWING) AS max_nearby,\n       COUNT(*) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS days_in_window\nFROM visits\nORDER BY day;",
"task": "<p>Smooth the monthly revenue: for each <code>region</code> and <code>month</code>, show <code>amount</code> and <code>avg_3m</code>, the average of the current and two previous months <em>in that region</em>, rounded to whole numbers. Sort by region, then month.</p>",
"st": "SELECT region, month, amount\nFROM revenue\nORDER BY region, month;",
"h": "ROUND(AVG(amount) OVER (PARTITION BY region ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS avg_3m",
"s": "SELECT region, month, amount,\n       ROUND(AVG(amount) OVER (PARTITION BY region ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS avg_3m\nFROM revenue\nORDER BY region, month;",
"deeper": "<p>ROWS frames assume one row per period. If days are missing from the data, \"6 PRECEDING\" reaches further back in time than a week. Either fill gaps with a calendar table first (Level 3) or use a RANGE frame on a numeric date: <code>RANGE BETWEEN 6 PRECEDING AND CURRENT ROW</code> over <code>JULIANDAY(day)</code>.</p>\n<p>The zero-traffic days in <code>visits</code> (an outage) drag the moving average down. Analysts decide whether outliers like that should be excluded or flagged before smoothing; the SQL should make that decision visible.</p>\n<p><code>FIRST_VALUE</code>, <code>LAST_VALUE</code> and <code>NTH_VALUE</code> also depend on frames. <code>LAST_VALUE(x) OVER (ORDER BY t)</code> surprises people by returning the current row, because the default frame ends at the current row; use <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code>.</p>",
"terms": [
[
"frame",
"The rows relative to the current row that a window function uses."
],
[
"ROWS",
"A frame measured in physical rows."
],
[
"RANGE",
"A frame measured by ORDER BY values; ties move together."
],
[
"moving average",
"An average over a sliding window of recent rows."
],
[
"PRECEDING / FOLLOWING",
"Rows before / after the current row."
]
],
"mistakes": [
"Assuming one row per day when days are missing.",
"Forgetting PARTITION BY, so a region's window includes another region's months.",
"LAST_VALUE with the default frame."
],
"recap": [
"ROWS BETWEEN n PRECEDING AND CURRENT ROW = sliding window.",
"Default frame: from the start to the current row (RANGE).",
"Partition so windows don't cross groups.",
"Fill gaps before row-based moving averages."
],
"qs": [
{
"q": "What does this return?",
"w": "For x = 3, the frame is 2 and 3.",
"p": 1,
"c": "SELECT SUM(x) OVER (ORDER BY x ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) ORDER BY x DESC LIMIT 1;",
"a": "5"
},
{
"q": "What does this return?",
"w": "The first day has no preceding rows.",
"p": 1,
"c": "SELECT COUNT(*) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) FROM visits ORDER BY day LIMIT 1;",
"a": "1"
},
{
"q": "What does this return?",
"w": "With a full frame, LAST_VALUE sees the end.",
"p": 1,
"c": "SELECT LAST_VALUE(x) OVER (ORDER BY x ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) LIMIT 1;",
"a": "3"
},
{
"q": "Which frame unit counts physical rows?",
"w": "RANGE uses values.",
"o": [
"ROWS",
"RANGE",
"GROUPS"
],
"a": 0
},
{
"q": "What's the default frame when OVER has ORDER BY?",
"w": "Start to the current row, ties included.",
"o": [
"RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
"ROWS BETWEEN 1 PRECEDING AND CURRENT ROW",
"The whole partition"
],
"a": 0
},
{
"q": "What's an average over a sliding window of recent rows called?",
"w": "It smooths noisy series.",
"a": [
"moving average",
"a moving average",
"rolling average"
]
}
]
},
{
"t": "LAG and LEAD: comparing with neighbours",
"m": 16,
"db": "company",
"b": "<p><code>LAG(x)</code> reads x from the <strong>previous</strong> row in the window; <code>LEAD(x)</code> from the <strong>next</strong>. They make period-over-period change easy:</p>\n<pre><code>SELECT month, region, amount,\n       LAG(amount) OVER (PARTITION BY region ORDER BY month) AS prev_month,\n       amount - LAG(amount) OVER (PARTITION BY region ORDER BY month) AS change\nFROM revenue;</code></pre>\n<ul><li>The first row has no previous one, so LAG returns NULL (or a default: <code>LAG(amount, 1, 0)</code>).</li><li><code>LAG(x, n)</code> looks n rows back: <code>LAG(amount, 12)</code> is the same month last year for monthly data.</li><li>Growth rate: <code>(amount - prev) * 100.0 / prev</code>.</li></ul>\n<p>LEAD is handy for durations: \"time until the next event\" is <code>LEAD(event_time) - event_time</code>.</p>",
"ex": "SELECT month, region, amount,\n       LAG(amount) OVER (PARTITION BY region ORDER BY month) AS prev_month,\n       amount - LAG(amount) OVER (PARTITION BY region ORDER BY month) AS change,\n       ROUND((amount - LAG(amount) OVER (PARTITION BY region ORDER BY month)) * 100.0\n             / LAG(amount) OVER (PARTITION BY region ORDER BY month), 1) AS growth_pct\nFROM revenue\nWHERE region = 'East'\nORDER BY month;",
"task": "<p>Using <code>visits</code>, show each <code>day</code>, <code>visitors</code>, <code>change</code> (visitors minus the previous day's) and <code>next_day_signups</code> (the following day's signups, using LEAD). Sort by day.</p>",
"st": "SELECT day, visitors\nFROM visits\nORDER BY day;",
"h": "visitors - LAG(visitors) OVER (ORDER BY day) AS change, LEAD(signups) OVER (ORDER BY day) AS next_day_signups",
"s": "SELECT day, visitors,\n       visitors - LAG(visitors) OVER (ORDER BY day) AS change,\n       LEAD(signups) OVER (ORDER BY day) AS next_day_signups\nFROM visits\nORDER BY day;",
"deeper": "<p>Comparing to the previous row is the basis of <strong>sessionisation</strong>: in clickstream data, start a new session whenever the gap since the previous event exceeds 30 minutes. That's LAG for the gap, a CASE flag for \"new session\", and a running SUM of the flags as the session number.</p>\n<p>LAG with an offset assumes regular data. If some months are missing, <code>LAG(amount, 12)</code> isn't \"same month last year\". A calendar table, or a self join on the date shifted by a year, is safer for irregular data.</p>\n<p>Percentage growth from a tiny base exaggerates (from 1 to 3 is +200%); dashboards often show absolute change alongside.</p>",
"terms": [
[
"LAG",
"The value from a previous row in the window."
],
[
"LEAD",
"The value from a following row in the window."
],
[
"period-over-period",
"Comparing a period to the one before it."
],
[
"growth rate",
"Change as a percentage of the earlier value."
],
[
"sessionisation",
"Grouping events into sessions based on gaps."
]
],
"mistakes": [
"Forgetting PARTITION BY, so one member's first workout compares to another member's last.",
"Dividing by a previous value that can be 0 (use NULLIF).",
"Assuming LAG(x, 12) is last year when months are missing."
],
"recap": [
"LAG looks back; LEAD looks ahead.",
"First/last rows get NULL (or a default).",
"Partition by entity, order by time.",
"Growth = (now − before) / before."
],
"qs": [
{
"q": "What does this return?",
"w": "The first row has nothing before it.",
"p": 1,
"c": "SELECT LAG(x) OVER (ORDER BY x) FROM (SELECT 10 AS x UNION ALL SELECT 20) ORDER BY x LIMIT 1;",
"a": "NULL"
},
{
"q": "What does this return?",
"w": "The last row uses the default.",
"p": 1,
"c": "SELECT LEAD(x, 1, 0) OVER (ORDER BY x) FROM (SELECT 10 AS x UNION ALL SELECT 20) ORDER BY x DESC LIMIT 1;",
"a": "0"
},
{
"q": "What does this return?",
"w": "41000 − 38000.",
"p": 1,
"c": "SELECT amount - LAG(amount) OVER (ORDER BY month) FROM revenue WHERE region = 'West' AND month IN ('2025-01', '2025-02') ORDER BY month DESC LIMIT 1;",
"a": "3000"
},
{
"q": "Which function reads the next row's value?",
"w": "LAG reads the previous row.",
"o": [
"LEAD",
"LAG",
"NEXT"
],
"a": 0
},
{
"q": "What does this return?",
"w": "The jump from an outage day (0) to 1,320 visitors on Nov 13.",
"p": 1,
"c": "SELECT MAX(visitors - prev) FROM (SELECT visitors, LAG(visitors) OVER (ORDER BY day) AS prev FROM visits);",
"a": "1320"
},
{
"q": "What's grouping events into sessions based on time gaps called?",
"w": "LAG + CASE + running SUM.",
"o": [
"Sessionisation",
"Partitioning",
"Pivoting"
],
"a": 0
}
]
},
{
"t": "Percentiles, NTILE and medians",
"m": 14,
"db": "company",
"b": "<p>Averages hide distributions. Window functions describe them:</p>\n<ul><li><code>NTILE(n) OVER (ORDER BY x)</code>: splits rows into n nearly equal buckets numbered 1..n: quartiles (4), deciles (10).</li><li><code>PERCENT_RANK()</code>: relative rank from 0 (lowest) to 1 (highest).</li><li><code>CUME_DIST()</code>: the fraction of rows with a value ≤ the current row's.</li></ul>\n<p>The <strong>median</strong> (50th percentile) is robust to outliers: one huge salary moves the average a lot and the median hardly at all. PostgreSQL computes it directly with <code>PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary)</code>. In SQLite you compute it with window functions: number the rows, count them, and average the middle one or two.</p>\n<pre><code>WITH ordered AS (\n  SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS n\n  FROM staff\n)\nSELECT AVG(salary) AS median\nFROM ordered\nWHERE rn IN ((n + 1) / 2, (n + 2) / 2);</code></pre>",
"ex": "SELECT name, salary,\n       NTILE(4) OVER (ORDER BY salary) AS quartile,\n       ROUND(PERCENT_RANK() OVER (ORDER BY salary), 2) AS pct_rank,\n       ROUND(CUME_DIST() OVER (ORDER BY salary), 2) AS cume\nFROM staff\nORDER BY salary;\n\nWITH ordered AS (\n  SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS n\n  FROM staff\n)\nSELECT AVG(salary) AS median, (SELECT ROUND(AVG(salary)) FROM staff) AS mean\nFROM ordered\nWHERE rn IN ((n + 1) / 2, (n + 2) / 2);",
"task": "<p>Compute the median salary <em>per department</em>: show <code>dept</code> and <code>median_salary</code>, sorted by dept. Partition the ROW_NUMBER and COUNT by dept.</p>",
"st": "SELECT dept, AVG(salary) AS median_salary\nFROM staff\nGROUP BY dept\nORDER BY dept;",
"h": "WITH ordered AS (SELECT dept, salary, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary) AS rn, COUNT(*) OVER (PARTITION BY dept) AS n FROM staff) SELECT dept, AVG(salary) AS median_salary FROM ordered WHERE rn IN ((n + 1) / 2, (n + 2) / 2) GROUP BY dept",
"s": "WITH ordered AS (\n  SELECT dept, salary,\n         ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary) AS rn,\n         COUNT(*) OVER (PARTITION BY dept) AS n\n  FROM staff\n)\nSELECT dept, AVG(salary) AS median_salary\nFROM ordered\nWHERE rn IN ((n + 1) / 2, (n + 2) / 2)\nGROUP BY dept\nORDER BY dept;",
"deeper": "<p>The trick <code>rn IN ((n + 1) / 2, (n + 2) / 2)</code> uses integer division: for odd n both expressions give the middle position; for even n they give the two middle positions, which AVG then averages.</p>\n<p><code>PERCENTILE_CONT</code> interpolates between values (the median of 1, 2, 3, 4 is 2.5); <code>PERCENTILE_DISC</code> returns an actual value from the data (2). Approximate versions (<code>APPROX_PERCENTILE</code>, t-digest) handle billions of rows in analytics engines.</p>\n<p>NTILE puts leftover rows in the first buckets: 12 rows into 5 tiles gives sizes 3, 3, 2, 2, 2. For exact value-based bands (top 25% by value, not by count), use CUME_DIST or PERCENT_RANK thresholds.</p>",
"terms": [
[
"median",
"The middle value; the 50th percentile."
],
[
"percentile",
"The value below which a given percentage of data falls."
],
[
"NTILE",
"Splits ordered rows into n numbered buckets."
],
[
"quartile",
"One of four equal-sized buckets."
],
[
"CUME_DIST",
"The fraction of rows at or below the current value."
]
],
"mistakes": [
"Reporting only the mean for skewed data like salaries.",
"Off-by-one median logic for even counts.",
"Assuming NTILE buckets are equal-width in value (they're equal in count)."
],
"recap": [
"NTILE(n) for quartiles/deciles; PERCENT_RANK/CUME_DIST for standing.",
"Median = middle row(s), via ROW_NUMBER and COUNT.",
"PostgreSQL: PERCENTILE_CONT(0.5) WITHIN GROUP.",
"Medians resist outliers."
],
"qs": [
{
"q": "What does this return?",
"w": "Sizes 2 and 1: the top value is in bucket 2.",
"p": 1,
"c": "SELECT NTILE(2) OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) ORDER BY x DESC LIMIT 1;",
"a": "2"
},
{
"q": "What does this return?",
"w": "The two middle values, 2 and 3.",
"p": 1,
"c": "WITH o AS (SELECT x, ROW_NUMBER() OVER (ORDER BY x) AS rn, COUNT(*) OVER () AS n FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 10)) SELECT AVG(x) FROM o WHERE rn IN ((n + 1) / 2, (n + 2) / 2);",
"a": "2.5"
},
{
"q": "What does this return?",
"w": "One of four rows is at or below 1.",
"p": 1,
"c": "SELECT ROUND(CUME_DIST() OVER (ORDER BY x), 2) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4) ORDER BY x LIMIT 1;",
"a": "0.25"
},
{
"q": "Why prefer the median for salaries?",
"w": "Robust to outliers.",
"o": [
"It isn't pulled up by a few very high values",
"It's faster to compute",
"It's always a whole number"
],
"a": 0
},
{
"q": "How many buckets does NTILE(4) create?",
"w": "Quartiles.",
"a": "4"
},
{
"q": "Which PostgreSQL function computes an interpolated median?",
"w": "PERCENTILE_DISC returns a real data value instead.",
"o": [
"PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)",
"MEDIAN(x)",
"NTILE(2)"
],
"a": 0
}
]
},
{
"t": "Gaps and islands",
"m": 16,
"db": "company",
"b": "<p>\"Find streaks\": consecutive days with activity, runs of successful deliveries, periods when a server was down. These are <strong>islands</strong> (runs of consecutive rows) separated by <strong>gaps</strong>. The classic trick:</p>\n<ol><li>Number the rows of interest in order with ROW_NUMBER.</li><li>Subtract that number from the date (or sequence). Within a run of consecutive days, both increase by 1 each step, so the difference is <strong>constant</strong>; it changes at every gap.</li><li>Group by the difference: each group is one island.</li></ol>\n<pre><code>WITH active AS (\n  SELECT day, JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS grp\n  FROM visits WHERE visitors &gt; 0\n)\nSELECT MIN(day) AS start, MAX(day) AS finish, COUNT(*) AS days\nFROM active\nGROUP BY grp;</code></pre>\n<p>Apply it to habit streaks (consecutive workout days), uptime reports or consecutive months of growth.</p>",
"ex": "WITH active AS (\n  SELECT day, JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS grp\n  FROM visits\n  WHERE visitors > 0\n)\nSELECT MIN(day) AS start, MAX(day) AS finish, COUNT(*) AS days\nFROM active\nGROUP BY grp\nORDER BY start;",
"task": "<p>Find the outages instead: runs of consecutive days with <strong>zero</strong> visitors. Show <code>start</code>, <code>finish</code> and <code>days</code> for each run, sorted by start.</p>",
"st": "SELECT day\nFROM visits\nWHERE visitors = 0;",
"h": "Same pattern with WHERE visitors = 0: JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS grp, then GROUP BY grp.",
"s": "WITH down AS (\n  SELECT day, JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS grp\n  FROM visits\n  WHERE visitors = 0\n)\nSELECT MIN(day) AS start, MAX(day) AS finish, COUNT(*) AS days\nFROM down\nGROUP BY grp\nORDER BY start;",
"deeper": "<p>The same trick works per entity by partitioning: <code>ROW_NUMBER() OVER (PARTITION BY member_id ORDER BY day)</code> finds each member's streaks. Add <code>MAX(days)</code> per member for \"longest streak\", a staple of habit and fitness apps.</p>\n<p>For streaks of a <em>condition</em> rather than presence (consecutive months of growth), compute the condition with LAG first, then apply gaps-and-islands to the rows where it's true. Alternatively, mark changes with LAG and number groups with a running SUM of the change flags; both techniques are worth knowing.</p>\n<p>Gaps-and-islands problems appear constantly in interviews and in real work (billing periods, sensor downtime, attendance), and they're notoriously hard without this trick.</p>",
"terms": [
[
"island",
"A run of consecutive rows meeting a condition."
],
[
"gap",
"A break between islands."
],
[
"streak",
"An island of consecutive days with activity."
],
[
"group key",
"The constant value (date minus row number) identifying an island."
]
],
"mistakes": [
"Forgetting to filter to the rows of interest before numbering.",
"Subtracting row numbers from text dates instead of day numbers.",
"Not partitioning by entity when finding per-user streaks."
],
"recap": [
"Number the qualifying rows in order.",
"Date − row number is constant within a run.",
"GROUP BY that difference: MIN, MAX, COUNT per island.",
"Partition for per-entity streaks."
],
"qs": [
{
"q": "How many islands of active days are there?",
"w": "The outages split the active days into three runs.",
"p": 1,
"c": "WITH a AS (SELECT JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS g FROM visits WHERE visitors > 0) SELECT COUNT(DISTINCT g) FROM a;",
"a": "3"
},
{
"q": "What does this return?",
"w": "The longest streak: Nov 7 to Nov 11.",
"p": 1,
"c": "WITH a AS (SELECT JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS g FROM visits WHERE visitors > 0) SELECT MAX(c) FROM (SELECT COUNT(*) AS c FROM a GROUP BY g);",
"a": "5"
},
{
"q": "Why is (date − row number) constant within a run?",
"w": "A gap makes the date jump but not the row number.",
"o": [
"Both increase by 1 on each consecutive day",
"Row numbers restart each run",
"Dates are stored as numbers"
],
"a": 0
},
{
"q": "How do you find streaks per member?",
"w": "Each member gets their own numbering.",
"o": [
"Add PARTITION BY member_id to ROW_NUMBER",
"Add GROUP BY member_id to the CTE",
"Use LAG instead"
],
"a": 0
},
{
"q": "What's a run of consecutive qualifying rows called?",
"w": "Separated by gaps.",
"a": [
"island",
"an island",
"streak"
]
},
{
"q": "How many days were in the first outage?",
"w": "Nov 5 and 6.",
"p": 1,
"c": "SELECT COUNT(*) FROM visits WHERE visitors = 0 AND day < '2025-11-10';",
"a": "2"
}
]
},
{
"t": "Pivoting rows into columns",
"m": 14,
"db": "company",
"b": "<p>A <strong>pivot</strong> turns values into columns, like a spreadsheet pivot table. In standard SQL it's conditional aggregation (Level 1) grouped by the row label:</p>\n<pre><code>SELECT month,\n       SUM(CASE WHEN region = 'East' THEN amount END) AS east,\n       SUM(CASE WHEN region = 'West' THEN amount END) AS west\nFROM revenue\nGROUP BY month;</code></pre>\n<p>Add totals and comparisons as more columns: <code>east - west AS gap</code> (in an outer query) or <code>SUM(amount) AS total</code>.</p>\n<p><strong>Unpivoting</strong> goes the other way (columns into rows), done with <code>UNION ALL</code>: <code>SELECT month, 'East' AS region, east AS amount FROM wide UNION ALL SELECT month, 'West', west FROM wide</code>.</p>\n<p>SQL Server and Oracle have <code>PIVOT</code>/<code>UNPIVOT</code> keywords; DuckDB and Snowflake have flexible PIVOT syntax; PostgreSQL has the <code>crosstab</code> extension. The CASE pattern works everywhere.</p>",
"ex": "SELECT month,\n       SUM(CASE WHEN region = 'East' THEN amount END) AS east,\n       SUM(CASE WHEN region = 'West' THEN amount END) AS west,\n       SUM(amount) AS total\nFROM revenue\nGROUP BY month\nORDER BY month\nLIMIT 6;",
"task": "<p>Make a quarterly pivot: one row per region with columns <code>q1</code>, <code>q2</code>, <code>q3</code>, <code>q4</code> (revenue in each quarter of 2025) and <code>year</code> (total). Quarter from the month: Jan–Mar is Q1, and so on. Sort by region.</p>",
"st": "SELECT region, SUM(amount) AS year\nFROM revenue\nGROUP BY region;",
"h": "SUM(CASE WHEN month BETWEEN '2025-01' AND '2025-03' THEN amount ELSE 0 END) AS q1, ... or use (CAST(SUBSTR(month, 6, 2) AS INTEGER) + 2) / 3 for the quarter number.",
"s": "SELECT region,\n       SUM(CASE WHEN (CAST(SUBSTR(month, 6, 2) AS INTEGER) + 2) / 3 = 1 THEN amount ELSE 0 END) AS q1,\n       SUM(CASE WHEN (CAST(SUBSTR(month, 6, 2) AS INTEGER) + 2) / 3 = 2 THEN amount ELSE 0 END) AS q2,\n       SUM(CASE WHEN (CAST(SUBSTR(month, 6, 2) AS INTEGER) + 2) / 3 = 3 THEN amount ELSE 0 END) AS q3,\n       SUM(CASE WHEN (CAST(SUBSTR(month, 6, 2) AS INTEGER) + 2) / 3 = 4 THEN amount ELSE 0 END) AS q4,\n       SUM(amount) AS year\nFROM revenue\nGROUP BY region\nORDER BY region;",
"deeper": "<p>Pivot columns must be known when you write the query: a new region won't appear by itself. Dynamic pivots generate the SQL in application code (or with dynamic SQL in stored procedures). This is why many analysts keep data \"long\" in SQL and pivot in the presentation layer (spreadsheets, BI tools, pandas).</p>\n<p>The quarter formula <code>(month + 2) / 3</code> uses integer division: months 1–3 give 1, 4–6 give 2, and so on. PostgreSQL has <code>EXTRACT(QUARTER FROM d)</code>; SQLite doesn't.</p>\n<p>Wide tables are great for humans to read and terrible for further querying: \"which quarter was best?\" is easy in long format (ORDER BY) and awkward in wide format (compare four columns with CASE).</p>",
"terms": [
[
"pivot",
"Turning row values into columns."
],
[
"unpivot",
"Turning columns into rows."
],
[
"long format",
"One row per observation."
],
[
"wide format",
"One column per category."
],
[
"crosstab",
"Another name for a pivot table."
]
],
"mistakes": [
"Expecting new categories to appear automatically as columns.",
"Forgetting ELSE 0 and getting NULL for empty cells.",
"Pivoting in SQL when the next step needs long-format data."
],
"recap": [
"Pivot = GROUP BY row label + SUM(CASE ...) per column.",
"Unpivot = UNION ALL per column.",
"Pivot columns are fixed in the query.",
"Keep data long; pivot for presentation."
],
"qs": [
{
"q": "What does this return?",
"w": "December East revenue.",
"p": 1,
"c": "SELECT SUM(CASE WHEN region = 'East' THEN amount END) FROM revenue WHERE month = '2025-12';",
"a": "70000"
},
{
"q": "What does this return?",
"w": "November is in Q4.",
"p": 1,
"c": "SELECT (11 + 2) / 3;",
"a": "4"
},
{
"q": "What does this return?",
"w": "February and August: West beat East.",
"p": 1,
"c": "SELECT COUNT(*) FROM (SELECT month, SUM(CASE WHEN region = 'West' THEN amount END) - SUM(CASE WHEN region = 'East' THEN amount END) AS diff FROM revenue GROUP BY month) WHERE diff > 0;",
"a": "2"
},
{
"q": "How do you unpivot columns into rows in standard SQL?",
"w": "Each column becomes its own set of rows.",
"o": [
"UNION ALL, one SELECT per column",
"GROUP BY with CASE",
"CROSS JOIN"
],
"a": 0
},
{
"q": "Why keep data in long format for analysis?",
"w": "Pivot only for presentation.",
"o": [
"It's easy to filter, sort and aggregate; wide format hard-codes categories",
"It uses less storage",
"SQL can't read wide tables"
],
"a": 0
},
{
"q": "Which format has one column per category?",
"w": "Long format has one row per observation.",
"a": [
"wide format",
"wide"
]
}
]
},
{
"t": "Level project: cohort retention",
"m": 40,
"project": true,
"db": "gym",
"b": "<p>A <strong>cohort analysis</strong> groups members by when they joined and tracks their activity. You'll build a simplified version for the gym, combining CTEs, joins, window functions and pivoting.</p>\n<p>For each member who has worked out, compute:</p>\n<ul><li><code>member</code>: name</li><li><code>cohort</code>: their join quarter as <code>YYYY-Qn</code> (e.g. <code>2025-Q1</code>)</li><li><code>sessions</code>: number of workouts</li><li><code>minutes</code>: total minutes</li><li><code>rank_in_cohort</code>: rank by minutes within their cohort (1 = most; ties share a rank)</li><li><code>share_of_cohort</code>: their minutes as a percentage of their cohort's total minutes, rounded to 1 decimal</li></ul>\n<p>Sort by cohort, then rank.</p>",
"ex": "SELECT name, joined,\n       STRFTIME('%Y', joined) || '-Q' || ((CAST(STRFTIME('%m', joined) AS INTEGER) + 2) / 3) AS cohort\nFROM members\nORDER BY joined;",
"task": "<p>Write the cohort report.</p>",
"st": "SELECT m.name AS member, COUNT(*) AS sessions\nFROM members AS m\nJOIN workouts AS w ON w.member_id = m.id\nGROUP BY m.id, m.name;",
"ck": "result\nmust: \\bover\\s*\\( | Use window functions for the rank and share.",
"h": "WITH per_member AS (SELECT m.name, cohort expression, COUNT(*) AS sessions, SUM(w.minutes) AS minutes FROM members m JOIN workouts w ... GROUP BY m.id) SELECT ..., RANK() OVER (PARTITION BY cohort ORDER BY minutes DESC), ROUND(100.0 * minutes / SUM(minutes) OVER (PARTITION BY cohort), 1) ...",
"s": "WITH per_member AS (\n  SELECT m.name AS member,\n         STRFTIME('%Y', m.joined) || '-Q' || ((CAST(STRFTIME('%m', m.joined) AS INTEGER) + 2) / 3) AS cohort,\n         COUNT(*) AS sessions,\n         SUM(w.minutes) AS minutes\n  FROM members AS m\n  JOIN workouts AS w ON w.member_id = m.id\n  GROUP BY m.id, m.name, m.joined\n)\nSELECT member, cohort, sessions, minutes,\n       RANK() OVER (PARTITION BY cohort ORDER BY minutes DESC) AS rank_in_cohort,\n       ROUND(100.0 * minutes / SUM(minutes) OVER (PARTITION BY cohort), 1) AS share_of_cohort\nFROM per_member\nORDER BY cohort, rank_in_cohort;",
"deeper": "<p>Real retention analysis asks \"of the members who joined in Q1, what percentage were still active in month 1, 2, 3...?\" That's a grid of cohort × months-since-joining, built with date arithmetic, conditional aggregation and a pivot. Product and growth teams at every subscription company live in these tables.</p>\n<p>Cohorts separate \"are newer members less engaged?\" from \"is everyone less engaged this month?\", questions that blended averages can't answer. They're a defence against <strong>Simpson's paradox</strong>, where trends in subgroups reverse when combined.</p>\n<p>With Level 5 done, you can write the window-function queries that analytics and data science interviews test, and that most production dashboards are built from.</p>",
"terms": [
[
"cohort",
"A group of users who share a starting period."
],
[
"retention",
"The share of a cohort still active over time."
],
[
"Simpson's paradox",
"A trend in groups reversing when the groups are combined."
],
[
"share of total",
"A value as a percentage of its group's total."
]
],
"mistakes": [
"Computing shares over all members instead of within the cohort.",
"Using ROW_NUMBER when ties should share a rank.",
"Forgetting members without workouts would be dropped by an inner join (fine here, since the task says \"who have worked out\")."
],
"recap": [
"Aggregate per member in a CTE.",
"Rank and share with window functions partitioned by cohort.",
"Cohorts reveal trends averages hide.",
"Window functions run after GROUP BY."
],
"qs": [
{
"q": "What does this return?",
"w": "April is in Q2.",
"p": 1,
"c": "SELECT STRFTIME('%Y', '2025-04-21') || '-Q' || ((CAST(STRFTIME('%m', '2025-04-21') AS INTEGER) + 2) / 3);",
"a": "2025-Q2"
},
{
"q": "How many members have worked out?",
"w": "Omar hasn't.",
"p": 1,
"c": "SELECT COUNT(DISTINCT member_id) FROM workouts;",
"a": "7"
},
{
"q": "What does this return?",
"w": "Leo's total minutes.",
"p": 1,
"c": "SELECT SUM(minutes) FROM workouts WHERE member_id = 6;",
"a": "285"
},
{
"q": "Which window partition gives each member's share of their cohort?",
"w": "The denominator is the cohort's total.",
"o": [
"PARTITION BY cohort",
"PARTITION BY member",
"No partition"
],
"a": 0
},
{
"q": "What's a group of users who share a starting period called?",
"w": "Like \"joined in Q1\".",
"a": [
"cohort",
"a cohort"
]
},
{
"q": "Why do window functions work on per_member's grouped rows here?",
"w": "They see whatever rows their query produces.",
"o": [
"Window functions run after GROUP BY in the query that defines them, and here they run in the outer query over the CTE",
"Window functions ignore GROUP BY",
"CTEs disable grouping"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "SELECT ROW_NUMBER() OVER (ORDER BY x DESC) FROM (SELECT 5 AS x UNION ALL SELECT 9) ORDER BY x LIMIT 1;",
"o": [
"2",
"1",
"5"
],
"a": "2",
"why": "5 is second when sorted descending."
},
{
"c": "SELECT SUM(x) OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) ORDER BY x LIMIT 1 OFFSET 1;",
"o": [
"3",
"2",
"6"
],
"a": "3",
"why": "1 + 2."
},
{
"c": "SELECT RANK() OVER (ORDER BY x) FROM (SELECT 7 AS x UNION ALL SELECT 7 UNION ALL SELECT 8) ORDER BY x DESC LIMIT 1;",
"o": [
"3",
"2",
"1"
],
"a": "3",
"why": "RANK skips after the tie."
},
{
"c": "SELECT LAG(x, 2) OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) ORDER BY x DESC LIMIT 1;",
"o": [
"1",
"2",
"NULL"
],
"a": "1",
"why": "Two rows back from 3."
},
{
"c": "SELECT COUNT(*) OVER () FROM (SELECT 1 UNION ALL SELECT 2) LIMIT 1;",
"o": [
"2",
"1",
"3"
],
"a": "2",
"why": "The window is the whole result."
},
{
"c": "-- db: company\nSELECT COUNT(*) FROM (SELECT DISTINCT AVG(salary) OVER (PARTITION BY dept) FROM staff);",
"o": [
"3",
"12",
"1"
],
"a": "3",
"why": "One average per department."
},
{
"c": "SELECT AVG(x) OVER (ORDER BY x ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING) FROM (SELECT 3 AS x UNION ALL SELECT 6 UNION ALL SELECT 9) ORDER BY x LIMIT 1 OFFSET 1;",
"o": [
"6",
"4.5",
"7.5"
],
"a": "6",
"why": "(3 + 6 + 9) / 3."
},
{
"c": "SELECT NTILE(3) OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4) ORDER BY x DESC LIMIT 1;",
"o": [
"3",
"4",
"2"
],
"a": "3",
"why": "Bucket sizes 2, 1, 1."
},
{
"c": "SELECT FIRST_VALUE(x) OVER (ORDER BY x DESC) FROM (SELECT 4 AS x UNION ALL SELECT 8) LIMIT 1;",
"o": [
"8",
"4",
"NULL"
],
"a": "8",
"why": "The first row in descending order."
},
{
"c": "SELECT DENSE_RANK() OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 1 UNION ALL SELECT 5 UNION ALL SELECT 9) ORDER BY x DESC LIMIT 1;",
"o": [
"3",
"4",
"2"
],
"a": "3",
"why": "1, 1, 2, 3."
}
],
"bugs": [
{
"c": "-- db: company\nSELECT name FROM staff WHERE ROW_NUMBER() OVER (ORDER BY salary DESC) = 1;",
"o": "Rosa",
"tip": "Window functions can't be used in WHERE. Filter in an outer query.",
"fix": "-- db: company\nSELECT name FROM (SELECT name, ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn FROM staff) WHERE rn = 1;"
},
{
"c": "-- db: company\nSELECT month, SUM(amount) OVER () FROM revenue WHERE region = 'East' ORDER BY month LIMIT 2;",
"o": "2025-01 42000\n2025-02 81000",
"tip": "A running total needs ORDER BY inside OVER.",
"fix": "-- db: company\nSELECT month, SUM(amount) OVER (ORDER BY month) FROM revenue WHERE region = 'East' ORDER BY month LIMIT 2;"
},
{
"c": "-- db: company\nSELECT month, region, amount - LAG(amount) OVER (ORDER BY month) FROM revenue WHERE month = '2025-02' ORDER BY region;",
"o": "2025-02 East -3000\n2025-02 West 3000",
"tip": "Compare each region with its own previous month: partition by region, and filter after computing.",
"fix": "-- db: company\nSELECT month, region, change FROM (SELECT month, region, amount - LAG(amount) OVER (PARTITION BY region ORDER BY month) AS change FROM revenue) WHERE month = '2025-02' ORDER BY region;"
},
{
"c": "SELECT ROW_NUMBER() OVER (ORDER BY x) FROM (SELECT 50 AS x UNION ALL SELECT 50 UNION ALL SELECT 40) ORDER BY 1 DESC LIMIT 1;",
"o": "2",
"tip": "Tied scores should share a place.",
"fix": "SELECT RANK() OVER (ORDER BY x) FROM (SELECT 50 AS x UNION ALL SELECT 50 UNION ALL SELECT 40) ORDER BY 1 DESC LIMIT 1;"
},
{
"c": "SELECT LAST_VALUE(x) OVER (ORDER BY x) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) ORDER BY x LIMIT 1;",
"o": "3",
"tip": "The default frame stops at the current row.",
"fix": "SELECT LAST_VALUE(x) OVER (ORDER BY x ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) FROM (SELECT 1 AS x UNION ALL SELECT 2 UNION ALL SELECT 3) ORDER BY x LIMIT 1;"
},
{
"c": "-- db: company\nSELECT name, salary * 100 / SUM(salary) OVER () FROM staff WHERE name = 'Hugo';",
"o": "Hugo 2",
"tip": "WHERE runs before the window, so the total only includes Hugo. Compute the share before filtering.",
"fix": "-- db: company\nSELECT name, pct FROM (SELECT name, salary * 100 / SUM(salary) OVER () AS pct FROM staff) WHERE name = 'Hugo';"
},
{
"c": "-- db: company\nSELECT COUNT(*) FROM (SELECT day, JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS g FROM visits) GROUP BY g;",
"o": "4\n5\n2",
"tip": "Only days with visitors form active streaks; filter first.",
"fix": "-- db: company\nSELECT COUNT(*) FROM (SELECT day, JULIANDAY(day) - ROW_NUMBER() OVER (ORDER BY day) AS g FROM visits WHERE visitors > 0) GROUP BY g ORDER BY MIN(day);"
},
{
"c": "-- db: company\nSELECT region, SUM(CASE WHEN month = '2025-01' THEN amount END) AS jan FROM revenue;",
"o": "East 42000\nWest 38000",
"tip": "One row per region needs grouping.",
"fix": "-- db: company\nSELECT region, SUM(CASE WHEN month = '2025-01' THEN amount END) AS jan FROM revenue GROUP BY region ORDER BY region;"
}
]
});
