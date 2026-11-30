CURRICULA.push(
{name:"Stanford Databases (Jennifer Widom's open course): relational design and SQL",
about:"The classic university databases course, available free online: relational model, SQL, design theory, constraints, triggers, views, transactions and OLAP.",
url:"https://www.edx.org/learn/databases",
sections:[
{title:"Relational databases and SQL",items:[
{obj:"Relational model, keys and the relational algebra",lessons:["What databases and SQL are","Why data lives in several tables","INTERSECT and EXCEPT"]},
{obj:"SELECT, WHERE, ORDER BY, NULLs",lessons:["Choosing columns","Filtering rows with WHERE","NULL: missing values","Sorting with ORDER BY"]},
{obj:"Joins, including outer joins",lessons:["INNER JOIN","LEFT JOIN: keeping unmatched rows","RIGHT and FULL joins","Self joins"]},
{obj:"Aggregation and grouping",lessons:["SUM, AVG, MIN and MAX","Grouping with GROUP BY","Filtering groups with HAVING"]},
{obj:"Subqueries in WHERE, FROM and SELECT; set operators",lessons:["Scalar subqueries","Subqueries with IN","Correlated subqueries and EXISTS","Derived tables: subqueries in FROM","Combining results: UNION"]},
{obj:"Data modification statements",lessons:["Inserting rows","Updating rows","Deleting rows"]}]},
{title:"Design, constraints and advanced SQL",items:[
{obj:"Relational design theory: functional dependencies and normal forms",lessons:["Normalisation","Grouping with GROUP BY"]},
{obj:"Constraints and referential integrity",lessons:["Constraints: protecting your data","Foreign keys and cascades"]},
{obj:"Triggers",lessons:["Triggers"]},
{obj:"Views and materialised views",lessons:["Views"]},
{obj:"Transactions and isolation levels",lessons:["Transactions","Concurrency and isolation"]},
{obj:"Indexes",lessons:["Creating indexes","Composite and covering indexes"]},
{obj:"Recursion in SQL",lessons:["Recursive CTEs: generating sequences","Recursive CTEs: hierarchies"]},
{obj:"OLAP: star schemas, data cubes",lessons:["Data warehouses and star schemas","Grouping by several columns","Pivoting rows into columns"]}]}]},

{name:"CMU 15-445/645 Database Systems (intro units)",
about:"Carnegie Mellon's database systems course. Its first units (relational model, SQL, storage, indexes, query execution, concurrency) are covered here at the SQL-user level; building a database engine is beyond this course.",
url:"https://15445.courses.cs.cmu.edu/",
sections:[
{title:"Relational model and modern SQL",items:[
{obj:"Relational model and algebra",lessons:["Why data lives in several tables","INTERSECT and EXCEPT","Relational division and advanced puzzles"]},
{obj:"Modern SQL: aggregates, window functions, CTEs, lateral joins",lessons:["Grouping with GROUP BY","Window functions: the idea","Common table expressions (WITH)","Derived tables: subqueries in FROM"]}]},
{title:"Storage, indexes and execution",items:[
{obj:"Database storage: pages and row vs column stores",lessons:["How a database stores and finds data"]},
{obj:"B+ tree indexes",lessons:["Creating indexes","Composite and covering indexes"]},
{obj:"Query execution and optimisation; join algorithms",lessons:["Reading query plans","Writing index-friendly queries","INNER JOIN"]},
{obj:"Concurrency control: isolation, MVCC, locking",lessons:["Concurrency and isolation","Transactions"]}]}]},

{name:"Mode / SQLBolt / Khan Academy style practical SQL for analysis",
about:"The practical analytics curriculum taught by the most popular free SQL tutorials: from basic queries to window functions and performance.",
url:"https://mode.com/sql-tutorial",
sections:[
{title:"Basic SQL",items:[
{obj:"SELECT, LIMIT, comparison and logical operators, LIKE, IN, BETWEEN, IS NULL, ORDER BY",lessons:["Choosing columns","LIMIT, OFFSET and top-N queries","Filtering rows with WHERE","Combining conditions: AND, OR, NOT","Ranges, lists and patterns","NULL: missing values","Sorting with ORDER BY"]}]},
{title:"Intermediate SQL",items:[
{obj:"Aggregate functions, GROUP BY, HAVING, CASE, DISTINCT",lessons:["Counting rows with COUNT","SUM, AVG, MIN and MAX","Grouping with GROUP BY","Filtering groups with HAVING","Choosing values with CASE","Removing duplicates with DISTINCT","Conditional aggregation"]},
{obj:"Joins of all kinds, UNION",lessons:["INNER JOIN","LEFT JOIN: keeping unmatched rows","Joining many tables","Combining results: UNION"]},
{obj:"Data types, dates, string functions",lessons:["Types and casting","Numbers and dates","Text functions"]}]},
{title:"Advanced SQL",items:[
{obj:"Subqueries and window functions",lessons:["Scalar subqueries","Window functions: the idea","Ranking: ROW_NUMBER, RANK, DENSE_RANK","Running totals and cumulative sums","LAG and LEAD: comparing with neighbours"]},
{obj:"Performance tuning and pivoting",lessons:["Writing index-friendly queries","Pivoting rows into columns","Level project: performance tuning"]}]}]},

{name:"PostgreSQL / Microsoft Data Analyst skill areas (PL-300 & DP-900 SQL topics)",
about:"The SQL knowledge assessed in common data certifications: core data concepts, relational data, transactional vs analytical workloads, and querying and modelling data.",
url:"https://learn.microsoft.com/credentials/certifications/azure-data-fundamentals/",
sections:[
{title:"Core data concepts",items:[
{obj:"Relational vs non-relational data; transactional vs analytical workloads",lessons:["Choosing a database","Data warehouses and star schemas"]},
{obj:"Roles, security and access",lessons:["Access control and data privacy","SQL in applications and injection"]}]},
{title:"Relational data",items:[
{obj:"Normalisation, keys, constraints and indexes",lessons:["Normalisation","Constraints: protecting your data","Creating indexes"]},
{obj:"DDL and DML",lessons:["Creating tables","Changing tables: ALTER and migrations","Inserting rows","Updating rows","Deleting rows","Upserts and RETURNING"]},
{obj:"Views, stored logic and JSON",lessons:["Views","Triggers","JSON in SQL"]}]},
{title:"Analysing data",items:[
{obj:"Dimensional models, time intelligence, KPIs",lessons:["Data warehouses and star schemas","Running totals and cumulative sums","Level project: cohort retention","Final project: analytics case study"]},
{obj:"Data cleaning and quality",lessons:["Data cleaning and quality checks","Modelling history and change"]}]}]}
);
