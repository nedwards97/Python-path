/* SQL course settings: error explanations, editor keys, playground, Mac setup and exam descriptions. */
window.COURSE = {
  file: "query.sql",
  inputRe: "$^",
  noInput: true,
  inputLabel: "",
  keys: ["⇥", "⇤", "(", ")", ",", ";", "'", "*", "=", "<", ">", "!", ".", "%", "_", "|", "-", "+", "/"],
  playground: "-- db: shop\n-- Try anything. Change the first line to -- db: gym, school or company for another database.\nSELECT name, category, price\nFROM products\nORDER BY price DESC\nLIMIT 5;",
  playNote: "A scratchpad connected to a fresh copy of a practice database every time you press Run. The first line picks the database: shop, gym, school or company. Your SQL is saved on this device.",
  playFoot: "Tables: shop has customers, products, orders, order_items · gym has members, workouts, lifts · school has students, courses, teachers, enrollments · company has staff, revenue, visits. Run SELECT name, sql FROM sqlite_schema; to see any database's design.",
  schemas: {
    shop: "customers (id, name, email, city, joined)\nproducts (id, name, category, price, stock)\norders (id, customer_id → customers, ordered_at, status)\norder_items (order_id → orders, product_id → products, qty, unit_price)",
    gym: "members (id, name, plan, joined, referred_by → members)\nworkouts (id, member_id → members, day, type, minutes, calories)\nlifts (workout_id → workouts, exercise, weight, reps)",
    school: "teachers (id, name, dept)\ncourses (id, code, title, credits, teacher_id → teachers)\nstudents (id, name, year, major)\nenrollments (student_id → students, course_id → courses, term, score)",
    company: "staff (id, name, title, dept, manager_id → staff, salary, hired)\nrevenue (month, region, amount)\nvisits (day, visitors, signups)",
  },
  exams: {mid: "Levels 0–3: querying, aggregation, joins, subqueries and CTEs."},
  friendly: {
    SQLError: "SQLite couldn't run that statement. Read the message: \"no such column\" usually means a typo or a missing table alias; \"no such table\" means the table name is wrong; \"syntax error\" points at the word just after the mistake (often a missing comma, quote or parenthesis).",
    Error: "Something went wrong running your SQL. The message below explains it.",
  },
  mac: `<h1>SQL on your MacBook</h1>
<p class="lede">Lessons run on a real SQLite database inside the app. On your Mac you'll use the same SQLite (it comes with macOS) and, for server-style work, <strong>PostgreSQL</strong>, the most popular database for new applications. Set this up once; every Mac mission builds on it.</p>
<div class="prose"><ol>
 <li><strong>Open Terminal.</strong> Press <code>⌘ Space</code>, type <code>Terminal</code>, press Enter.</li>
 <li><strong>Try SQLite.</strong> Type <code>sqlite3 practice.db</code> and press Enter. You're now in the SQLite shell. Type <code>.mode box</code> and <code>.headers on</code> for readable tables, then <code>SELECT 1 + 1;</code>. Type <code>.quit</code> to leave. The file <code>practice.db</code> keeps everything you create.</li>
 <li><strong>Get a visual tool.</strong> Download <strong>DB Browser for SQLite</strong> (free, sqlitebrowser.org) to open <code>.db</code> files, browse tables and run queries with a friendly interface.</li>
 <li><strong>Install PostgreSQL.</strong> Download <strong>Postgres.app</strong> (postgresapp.com), drag it to Applications, open it and click Initialize. Then in Terminal run <code>psql</code>. The SQL you learn here works there too; the course notes where PostgreSQL differs.</li>
 <li><strong>Optional: a database IDE.</strong> TablePlus or DBeaver connect to SQLite and PostgreSQL with autocomplete and schema diagrams. VS Code's SQLite and PostgreSQL extensions work too.</li>
 <li><strong>Load the practice data.</strong> Each Mac mission gives you a few lines to paste. To rebuild a course database on your Mac, open it in the Playground here, run <code>SELECT sql FROM sqlite_schema;</code> to see its design, and copy the statements.</li>
</ol></div>`,
};
