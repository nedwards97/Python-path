LEVELS.push({n:4,title:"Real-world Python",
blurb:"Git and GitHub, JSON and CSV data, regular expressions, dates, web APIs, SQL databases, automating files, and building command-line tools: the skills you'll use in every real job.",
lessons:[
{t:"Git and GitHub",m:30,
b:`<p><strong>Git</strong> is version control: it records snapshots of your project over time, so you can see what changed, undo mistakes, try ideas on separate branches, and work with other people without overwriting each other. <strong>GitHub</strong> is a website that hosts Git projects online, and it doubles as your public portfolio. Every software job expects Git.</p>
<h3>The core ideas</h3>
<ul><li><strong>Repository (repo):</strong> a project folder Git is tracking.</li><li><strong>Commit:</strong> a saved snapshot with a message describing what changed and why.</li><li><strong>Staging area:</strong> where you choose which changes go into the next commit (<code>git add</code>).</li><li><strong>Branch:</strong> a separate line of work. <code>main</code> is the stable line; you make a branch for each feature, then <strong>merge</strong> it back.</li><li><strong>Remote:</strong> the copy on GitHub. You <code>push</code> commits up and <code>pull</code> others' commits down.</li><li><strong>Pull request (PR):</strong> on GitHub, a request to merge a branch, where others review the changes first.</li></ul>
<h3>The daily commands</h3>
<pre>git status                  # what's changed? (run this constantly)
git add file.py             # stage one file   (git add . = everything)
git commit -m "Add discount calculator"
git log --oneline           # history
git diff                    # unstaged changes, line by line
git switch -c new-feature   # create and switch to a branch
git switch main             # go back
git merge new-feature       # bring a branch's work into the current one
git push / git pull         # sync with GitHub</pre>
<h3>Good habits</h3>
<ul><li>Commit small, logical chunks, often. Each commit should do one thing.</li><li>Write messages in the imperative: "Fix tax rounding", not "fixed stuff".</li><li>Keep a <code>.gitignore</code> for <code>.venv/</code>, <code>__pycache__/</code>, <code>.DS_Store</code>, and anything secret.</li><li><strong>Never commit passwords or API keys.</strong> Bots scan GitHub for them within minutes. Use environment variables (lesson 8).</li><li>A <strong>merge conflict</strong> means two branches changed the same lines. Git marks both versions in the file with <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> and <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>; you edit to keep the right version, then add and commit.</li></ul>`,
mac:`<ol><li>Run <code>git --version</code> (macOS installs Git with the developer tools). Then set your identity: <code>git config --global user.name "Nigel ..."</code> and <code>git config --global user.email "you@example.com"</code>.</li><li>Create a free account at <a href="https://github.com">github.com</a>.</li><li>In your inventory project folder: <code>git init</code>, create <code>.gitignore</code>, then <code>git add .</code> and <code>git commit -m "Initial inventory system"</code>.</li><li>Make a branch: <code>git switch -c add-json</code>, add the save/load feature, commit, switch back to main, and merge.</li><li>On GitHub, create a new empty repo, then follow its "push an existing repository" instructions (<code>git remote add origin ...</code>, <code>git push -u origin main</code>). Signing in from Terminal is easiest with GitHub's official <code>gh</code> tool (<code>brew install gh</code>, then <code>gh auth login</code>) or GitHub Desktop.</li><li>Commit and push at least once per project from now on. Your GitHub becomes your coding résumé.</li></ol>`},

{t:"JSON: the language of data exchange",m:18,
b:`<p><strong>JSON</strong> (JavaScript Object Notation) is the most common format for sending data between programs. Web APIs, config files and app data almost all use it. It looks almost exactly like Python dicts and lists:</p>
<pre>{"name": "Nigel", "lifts": ["squat", "bench"], "active": true, "coach": null}</pre>
<h3>JSON ↔ Python</h3>
<table><tr><th>JSON</th><th>Python</th></tr><tr><td>object <code>{}</code></td><td>dict</td></tr><tr><td>array <code>[]</code></td><td>list</td></tr><tr><td>string (double quotes only)</td><td>str</td></tr><tr><td>number</td><td>int / float</td></tr><tr><td><code>true</code> / <code>false</code></td><td><code>True</code> / <code>False</code></td></tr><tr><td><code>null</code></td><td><code>None</code></td></tr></table>
<h3>The four functions</h3>
<ul><li><code>json.dumps(obj)</code>: Python → JSON <strong>string</strong> (the s means "string"). Add <code>indent=2</code> for readable output and <code>sort_keys=True</code> for stable output.</li><li><code>json.loads(text)</code>: JSON string → Python.</li><li><code>json.dump(obj, f)</code> and <code>json.load(f)</code>: the same, straight to and from a file.</li></ul>
<h3>Gotchas</h3>
<ul><li>JSON object keys are always strings: <code>{1: "a"}</code> round-trips as <code>{"1": "a"}</code>.</li><li>Tuples become lists, and sets, dates and your own classes can't be dumped directly. Convert them first (a date to <code>.isoformat()</code>, an object to a dict), or pass <code>default=str</code>.</li><li>Invalid JSON raises <code>json.JSONDecodeError</code>. Data from outside should always be validated.</li></ul>`,
ex:R`import json

user = {"name": "Nigel", "lifts": ["squat", "bench"], "active": True, "coach": None}
text = json.dumps(user, indent=2)
print(text)

back = json.loads(text)
print(back["lifts"][1], back == user)

with open("user.json", "w") as f:
    json.dump(user, f)
with open("user.json") as f:
    print(json.load(f)["name"])

print(json.loads(json.dumps({1: (2, 3)})))   # keys become strings, tuple becomes list
try:
    json.loads("{'single': 'quotes'}")
except json.JSONDecodeError as e:
    print("invalid JSON:", e)`,
task:`<p>An app sends orders as JSON. Write <code>summarize_orders(text)</code> that:</p><ul><li>Parses the JSON string (a list of orders, each with <code>"id"</code>, <code>"items"</code> (a list of <code>{"name", "price", "qty"}</code>) and <code>"status"</code>).</li><li>Ignores orders whose status is <code>"cancelled"</code>.</li><li>Returns a <strong>JSON string</strong> with keys <code>"orders"</code> (count of non-cancelled orders), <code>"revenue"</code> (total price × qty, rounded to 2) and <code>"best_seller"</code> (item name with the highest total qty), dumped with <code>sort_keys=True</code>.</li><li>Returns <code>json.dumps({"error": "invalid"})</code> if the input isn't valid JSON.</li></ul>`,
st:R`import json

data = '''[
 {"id": 1, "status": "paid", "items": [{"name": "cable", "price": 9.99, "qty": 2}]},
 {"id": 2, "status": "cancelled", "items": [{"name": "case", "price": 15, "qty": 9}]},
 {"id": 3, "status": "paid", "items": [{"name": "case", "price": 15, "qty": 1}, {"name": "cable", "price": 9.99, "qty": 1}]}
]'''

def summarize_orders(text):
    pass

print(summarize_orders(data))
`,
ck:R`import json
f = g["summarize_orders"]
r = f(g["data"])
assert isinstance(r, str), "Return a JSON string (use json.dumps)"
assert json.loads(r) == {"orders": 2, "revenue": 44.97, "best_seller": "cable"}, f"Expected orders 2, revenue 44.97, best_seller cable; got {r}"
assert r == json.dumps({"best_seller": "cable", "orders": 2, "revenue": 44.97}), "Use sort_keys=True"
assert json.loads(f("not json")) == {"error": "invalid"}, "Invalid JSON should give {\"error\": \"invalid\"}"`,
h:`try: orders = json.loads(text) except json.JSONDecodeError: return json.dumps({"error": "invalid"}). Count quantities per name in a dict, then max(counts, key=counts.get).`,
s:R`import json

data = '''[
 {"id": 1, "status": "paid", "items": [{"name": "cable", "price": 9.99, "qty": 2}]},
 {"id": 2, "status": "cancelled", "items": [{"name": "case", "price": 15, "qty": 9}]},
 {"id": 3, "status": "paid", "items": [{"name": "case", "price": 15, "qty": 1}, {"name": "cable", "price": 9.99, "qty": 1}]}
]'''

def summarize_orders(text):
    try:
        orders = json.loads(text)
    except json.JSONDecodeError:
        return json.dumps({"error": "invalid"})
    live = [o for o in orders if o["status"] != "cancelled"]
    revenue, qty = 0, {}
    for o in live:
        for item in o["items"]:
            revenue += item["price"] * item["qty"]
            qty[item["name"]] = qty.get(item["name"], 0) + item["qty"]
    best = max(qty, key=qty.get) if qty else None
    return json.dumps({"orders": len(live), "revenue": round(revenue, 2), "best_seller": best}, sort_keys=True)

print(summarize_orders(data))`},

{t:"CSV: spreadsheets in code",m:18,
b:`<p><strong>CSV</strong> (comma-separated values) is how spreadsheets, point-of-sale systems and banks export tables. Each line is a row; commas separate the columns; the first row is usually the header.</p>
<p>Don't parse CSV with <code>split(",")</code>: a value like <code>"Smith, Jr."</code> contains a comma inside quotes, and split would break it. The <code>csv</code> module handles quoting correctly.</p>
<h3>Reading</h3>
<ul><li><code>csv.reader(f)</code> gives each row as a list of strings.</li><li><code>csv.DictReader(f)</code> uses the header row and gives each row as a dict: <code>row["price"]</code>. Much clearer; use it by default.</li><li>Every value arrives as a <strong>string</strong>. Convert numbers yourself with <code>int()</code> / <code>float()</code>.</li></ul>
<h3>Writing</h3>
<p><code>csv.DictWriter(f, fieldnames=[...])</code>, then <code>writeheader()</code> and <code>writerow(dict)</code> or <code>writerows(list)</code>. When opening a CSV file to write, pass <code>newline=""</code> to avoid blank lines on some systems.</p>
<h3>Strings as files</h3>
<p><code>io.StringIO(text)</code> wraps a string so it behaves like an open file. It's handy for testing, and it's how this lesson feeds CSV data to the csv module without a real file.</p>
<p>For heavy analysis of big tables, <strong>pandas</strong> (Level 6) reads CSV into a DataFrame in one line. The csv module is still the right tool for simple scripts with no dependencies.</p>`,
ex:R`import csv, io

text = """date,item,qty,price
2026-11-01,cable,3,9.99
2026-11-01,"case, clear",1,15.00
2026-11-02,cable,2,9.99
"""
for row in csv.DictReader(io.StringIO(text)):
    print(row["item"], int(row["qty"]) * float(row["price"]))

out = io.StringIO()
w = csv.DictWriter(out, fieldnames=["item", "total"])
w.writeheader()
w.writerow({"item": "case, clear", "total": 15.0})
print(out.getvalue())`,
task:`<p>Write <code>sales_by_item(csv_text)</code> that reads CSV text with columns <code>date,item,qty,price</code> and returns a dict mapping each item to its total revenue (qty × price), rounded to 2. Skip rows where qty or price isn't a valid number.</p><p>Then write <code>to_csv(totals)</code> that returns CSV text with header <code>item,revenue</code> and one row per item, <strong>sorted by revenue, highest first</strong>. Use <code>csv.DictWriter</code> with <code>lineterminator="\\n"</code>.</p>`,
st:R`import csv, io

text = """date,item,qty,price
2026-11-01,cable,3,9.99
2026-11-01,"case, clear",1,15.00
2026-11-02,cable,2,9.99
2026-11-02,charger,x,24.50
2026-11-03,charger,2,24.50
"""

def sales_by_item(csv_text):
    pass

def to_csv(totals):
    pass

print(sales_by_item(text))
print(to_csv(sales_by_item(text)))
`,
ck:R`s = g["sales_by_item"]; t = g["to_csv"]
r = s(g["text"])
assert r == {"cable": 49.95, "case, clear": 15.0, "charger": 49.0}, f"Expected cable 49.95, 'case, clear' 15.0, charger 49.0; got {r}"
c = t(r)
assert c == 'item,revenue\ncable,49.95\ncharger,49.0\n"case, clear",15.0\n', "to_csv output should be sorted by revenue, highest first, with the header item,revenue"
assert "DictReader" in src or "reader" in src, "Use the csv module to read"`,
h:`for row in csv.DictReader(io.StringIO(csv_text)): try converting qty and price; except ValueError: continue. to_csv: out = io.StringIO(); w = csv.DictWriter(out, fieldnames=["item", "revenue"], lineterminator="\\n").`,
s:R`import csv, io

text = """date,item,qty,price
2026-11-01,cable,3,9.99
2026-11-01,"case, clear",1,15.00
2026-11-02,cable,2,9.99
2026-11-02,charger,x,24.50
2026-11-03,charger,2,24.50
"""

def sales_by_item(csv_text):
    totals = {}
    for row in csv.DictReader(io.StringIO(csv_text)):
        try:
            amount = int(row["qty"]) * float(row["price"])
        except ValueError:
            continue
        totals[row["item"]] = totals.get(row["item"], 0) + amount
    return {k: round(v, 2) for k, v in totals.items()}

def to_csv(totals):
    out = io.StringIO()
    w = csv.DictWriter(out, fieldnames=["item", "revenue"], lineterminator="\n")
    w.writeheader()
    for item, rev in sorted(totals.items(), key=lambda kv: -kv[1]):
        w.writerow({"item": item, "revenue": rev})
    return out.getvalue()

print(to_csv(sales_by_item(text)))`},

{t:"Regular expressions",m:25,
b:`<p>A <strong>regular expression</strong> (regex) is a tiny pattern language for finding and extracting text: phone numbers, emails, order IDs, dates in messy logs. Python's module is <code>re</code>. Always write patterns as <strong>raw strings</strong>, <code>r"..."</code>, so backslashes aren't treated as escape characters.</p>
<h3>Building blocks</h3>
<table>
<tr><td><code>\\d</code> <code>\\w</code> <code>\\s</code></td><td>a digit, a word character (letter, digit, _), whitespace</td></tr>
<tr><td><code>.</code></td><td>any character except newline</td></tr>
<tr><td><code>[abc]</code> <code>[a-z]</code> <code>[^0-9]</code></td><td>one of these; a range; NOT these</td></tr>
<tr><td><code>*</code> <code>+</code> <code>?</code></td><td>0 or more; 1 or more; 0 or 1 (optional)</td></tr>
<tr><td><code>{3}</code> <code>{2,4}</code></td><td>exactly 3; between 2 and 4</td></tr>
<tr><td><code>^</code> <code>$</code></td><td>start / end of the text (or line)</td></tr>
<tr><td><code>\\b</code></td><td>a word boundary</td></tr>
<tr><td><code>( )</code></td><td>a group: captures that part so you can extract it</td></tr>
<tr><td><code>(?P&lt;name&gt;...)</code></td><td>a named group</td></tr>
<tr><td><code>a|b</code></td><td>a or b</td></tr>
<tr><td><code>\\.</code></td><td>a literal dot (escape special characters)</td></tr>
</table>
<h3>Functions</h3>
<ul><li><code>re.search(p, text)</code>: first match anywhere, or None. <code>m.group()</code> is the whole match, <code>m.group(1)</code> or <code>m["name"]</code> a group.</li><li><code>re.fullmatch(p, text)</code>: the <em>whole</em> text must match. Use it for validation.</li><li><code>re.findall(p, text)</code>: all matches as a list (or tuples of groups).</li><li><code>re.sub(p, replacement, text)</code>: find and replace. <code>re.split(p, text)</code>: split on a pattern, like any run of commas or spaces.</li><li><code>re.match(p, text)</code>: match only at the <em>start</em> of the text (search looks anywhere; fullmatch needs the whole text).</li><li><code>(?:...)</code> is a <strong>non-capturing group</strong>: it groups for <code>|</code> or a quantifier without creating a group in the results. When a pattern has groups, <code>findall</code> returns the groups instead of whole matches, so non-capturing groups often fix confusing findall output.</li><li><code>re.compile(p)</code> pre-builds a pattern you'll reuse. Flags like <code>re.IGNORECASE</code> change matching.</li></ul>
<p><code>*</code> and <code>+</code> are <strong>greedy</strong> (they grab as much as possible); add <code>?</code> (<code>.*?</code>) to make them grab as little as possible. Test patterns on regex101.com. And don't over-use regex: for simple jobs, string methods are clearer.</p>`,
ex:R`import re

log = "Order #A1042 paid $59.99 on 2026-11-28; order #B77 refunded $12.00 on 2026-11-29"
print(re.findall(r"#([A-Z]\d+)", log))
print(re.findall(r"\$(\d+\.\d{2})", log))
for m in re.finditer(r"(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})", log):
    print(m["month"], m["day"])

phone = re.compile(r"\(?(\d{3})\)?[ -.]?(\d{3})[ -.]?(\d{4})")
for p in ["(555) 123-4567", "555.123.4567", "5551234567"]:
    print(phone.sub(r"\1-\2-\3", p))

print(bool(re.fullmatch(r"[\w.+-]+@[\w-]+\.[\w.]+", "nigel@example.com")))
print(re.sub(r"\s+", " ", "too    many     spaces"))`,
task:`<ol><li><code>extract_skus(text)</code>: return all SKUs in the text. A SKU is <code>SKU-</code> followed by exactly 4 digits, and must not be followed by another digit (<code>SKU-12345</code> doesn't count). Return just the 4 digits as strings.</li><li><code>is_valid_zip(s)</code>: True for a US ZIP: 5 digits, optionally followed by a dash and 4 digits. The whole string must match.</li><li><code>mask_cards(text)</code>: replace every 16-digit card number (digits optionally in groups of 4 separated by spaces or dashes) with <code>****-****-****-</code> plus the last 4 digits.</li></ol>`,
st:R`import re

def extract_skus(text):
    pass

def is_valid_zip(s):
    pass

def mask_cards(text):
    pass
`,
ck:R`e = g["extract_skus"]; z = g["is_valid_zip"]; m = g["mask_cards"]
assert e("Restock SKU-0042 and SKU-1999, not SKU-12345 or sku-1111.") == ["0042", "1999"], "extract_skus should give ['0042', '1999']"
assert e("none here") == [], "No SKUs should return []"
for good in ("90210", "90210-1234"):
    assert z(good) is True, f"{good} is a valid ZIP"
for bad in ("9021", "902101", "90210-12", "abcde", " 90210"):
    assert z(bad) is False, f"{bad!r} is not a valid ZIP"
assert m("Card 4111 1111 1111 1234 declined") == "Card ****-****-****-1234 declined", "Spaced card numbers should be masked"
assert m("a 4111-1111-1111-9876 b 5500000000005555") == "a ****-****-****-9876 b ****-****-****-5555", "Dashed and unbroken numbers should be masked"
assert m("order 12345") == "order 12345", "Short numbers should be left alone"`,
h:R`SKU: r"SKU-(\d{4})(?!\d)" — (?!\d) means "not followed by a digit". ZIP: re.fullmatch(r"\d{5}(-\d{4})?", s) is not None. Cards: r"\b(?:\d{4}[ -]?){3}(\d{4})\b" with replacement r"****-****-****-\1".`,
s:R`import re

def extract_skus(text):
    return re.findall(r"SKU-(\d{4})(?!\d)", text)

def is_valid_zip(s):
    return re.fullmatch(r"\d{5}(-\d{4})?", s) is not None

def mask_cards(text):
    return re.sub(r"\b(?:\d{4}[ -]?){3}(\d{4})\b", r"****-****-****-\1", text)`},

{t:"Dates and times",m:20,
b:`<p>Dates are deceptively tricky: months have different lengths, there are leap years, time zones and daylight saving. Never do date math by hand. Use the <code>datetime</code> module.</p>
<h3>The main types</h3>
<ul><li><code>date(2026, 11, 29)</code>: a calendar day. <code>date.today()</code> is today.</li><li><code>datetime(2026, 11, 29, 14, 30)</code>: a day and a time. <code>datetime.now()</code> is now.</li><li><code>timedelta(days=7, hours=3)</code>: a duration. Add or subtract it from dates; subtracting two dates gives a timedelta.</li></ul>
<h3>Formatting and parsing</h3>
<ul><li><code>d.strftime("%b %d, %Y")</code> formats a date as text: "Nov 29, 2026".</li><li><code>datetime.strptime("11/29/2026", "%m/%d/%Y")</code> parses text into a datetime.</li><li>Common codes: <code>%Y</code> year, <code>%m</code> month number, <code>%d</code> day, <code>%H</code> 24-hour, <code>%I</code> 12-hour, <code>%M</code> minute, <code>%p</code> AM/PM, <code>%A</code> weekday name, <code>%b</code> short month name.</li><li><strong>ISO 8601</strong> (<code>2026-11-29T14:30:00</code>) is the standard format for storing and sending dates: <code>d.isoformat()</code> and <code>date.fromisoformat(s)</code>. It sorts correctly as plain text, too.</li></ul>
<h3>Time zones</h3>
<p>A datetime without a time zone is "naive" and ambiguous. For anything involving real users, store times in <strong>UTC</strong> and convert to local time only for display: <code>datetime.now(timezone.utc)</code>, and <code>zoneinfo.ZoneInfo("America/Los_Angeles")</code> for named zones (this works on your Mac; this page doesn't include time zone data).</p>
<p><code>d.weekday()</code> gives 0 for Monday through 6 for Sunday. <code>calendar.monthrange(year, month)</code> gives the number of days in a month.</p>`,
ex:R`from datetime import date, datetime, timedelta

start = date(2026, 11, 29)
print(start, start.strftime("%A, %b %d %Y"))
print(start + timedelta(weeks=12))
print((date(2027, 1, 1) - start).days, "days until New Year")
shift = datetime.strptime("11/29/2026 09:30 PM", "%m/%d/%Y %I:%M %p")
print(shift, shift.isoformat())
print(shift + timedelta(hours=8, minutes=30))
print(start.weekday(), date(2028, 2, 29))   # 2028 is a leap year
print(sorted(["2026-12-01", "2026-02-15", "2025-07-04"]))`,
task:`<ol><li><code>days_until(target_iso, today_iso)</code>: days from today to a target date, both given as ISO strings ("2026-12-25"). Negative if it's past.</li><li><code>hours_worked(start, end)</code>: given clock times like <code>"9:30 PM"</code> and <code>"6:00 AM"</code>, return the hours worked as a float, handling shifts that cross midnight.</li><li><code>next_weekday(iso, weekday)</code>: the next date (strictly after the given one) that falls on <code>weekday</code> (0 = Monday), returned as an ISO string.</li></ol>`,
st:R`from datetime import date, datetime, timedelta

def days_until(target_iso, today_iso):
    pass

def hours_worked(start, end):
    pass

def next_weekday(iso, weekday):
    pass
`,
ck:R`du = g["days_until"]; hw = g["hours_worked"]; nw = g["next_weekday"]
assert du("2026-12-25", "2026-11-29") == 26, "days_until('2026-12-25', '2026-11-29') should be 26"
assert du("2026-11-01", "2026-11-29") == -28, "Past dates should be negative"
assert du("2029-03-01", "2028-02-28") == 367, "Leap years must be handled"
assert hw("9:00 AM", "5:30 PM") == 8.5, "hours_worked('9:00 AM', '5:30 PM') should be 8.5"
assert hw("9:30 PM", "6:00 AM") == 8.5, "Overnight shifts should cross midnight: 8.5"
assert hw("12:00 AM", "12:15 AM") == 0.25, "hours_worked('12:00 AM', '12:15 AM') should be 0.25"
assert nw("2026-11-29", 0) == "2026-11-30", "The Monday after Sun 2026-11-29 is 2026-11-30"
assert nw("2026-11-30", 0) == "2026-12-07", "Strictly after: from a Monday, the next Monday is a week later"
assert nw("2026-12-31", 4) == "2027-01-01", "Should roll into the next year"`,
h:`Parse with datetime.strptime(start, "%I:%M %p"). If end <= start, add timedelta(days=1) to end. (end - start).total_seconds() / 3600. next_weekday: ahead = (weekday - d.weekday()) % 7 or 7.`,
s:R`from datetime import date, datetime, timedelta

def days_until(target_iso, today_iso):
    return (date.fromisoformat(target_iso) - date.fromisoformat(today_iso)).days

def hours_worked(start, end):
    s = datetime.strptime(start, "%I:%M %p")
    e = datetime.strptime(end, "%I:%M %p")
    if e <= s:
        e += timedelta(days=1)
    return (e - s).total_seconds() / 3600

def next_weekday(iso, weekday):
    d = date.fromisoformat(iso)
    ahead = (weekday - d.weekday()) % 7 or 7
    return (d + timedelta(days=ahead)).isoformat()`},

{t:"Web APIs and HTTP",m:25,
b:`<p>An <strong>API</strong> (Application Programming Interface) lets programs talk to each other. A <strong>web API</strong> does it over HTTP, the same protocol your browser uses. Weather, payments, maps, AI, and your own app's backend all work this way.</p>
<h3>How a request works</h3>
<ul><li><strong>URL:</strong> where to send it: <code>https://api.example.com/v1/products?category=audio&amp;limit=10</code>. Everything after <code>?</code> is the <strong>query string</strong> of key=value parameters.</li><li><strong>Method:</strong> what you want to do. <code>GET</code> reads, <code>POST</code> creates, <code>PUT</code>/<code>PATCH</code> update, <code>DELETE</code> deletes.</li><li><strong>Headers:</strong> extra information, like <code>Authorization: Bearer &lt;your key&gt;</code> and <code>Content-Type: application/json</code>.</li><li><strong>Body:</strong> data you send, usually JSON (for POST and PUT).</li></ul>
<h3>The response</h3>
<p>A <strong>status code</strong>, headers, and a body (usually JSON). Status codes come in families:</p>
<table><tr><td>2xx success</td><td>200 OK, 201 Created, 204 No Content</td></tr><tr><td>3xx redirect</td><td>301 Moved</td></tr><tr><td>4xx <em>your</em> mistake</td><td>400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests</td></tr><tr><td>5xx <em>their</em> problem</td><td>500 Server Error, 503 Unavailable</td></tr></table>
<h3>In Python: requests</h3>
<pre>import requests
r = requests.get("https://api.example.com/items", params={"limit": 5}, timeout=10)
r.raise_for_status()     # raise an exception on 4xx/5xx
data = r.json()</pre>
<h3>Rules for real API code</h3>
<ul><li>Always set a <code>timeout</code>, or a slow server can hang your program forever.</li><li>Check the status before trusting the data.</li><li>Keep API keys in environment variables, never in code.</li><li>Respect rate limits (429), and <strong>retry with backoff</strong> on 5xx errors: wait 1 second, then 2, then 4.</li><li>Many APIs return results in <strong>pages</strong>; loop until there's no "next" page.</li></ul>
<p>This page can't reach the internet, so the exercise uses a simulated API. The Mac mission calls a real one.</p>`,
ex:R`# A fake API so we can practise the logic without the internet
PAGES = {
    1: {"status": 200, "body": {"items": [{"id": 1, "name": "cable"}, {"id": 2, "name": "case"}], "next": 2}},
    2: {"status": 200, "body": {"items": [{"id": 3, "name": "charger"}], "next": None}},
}
def fake_get(page):
    return PAGES.get(page, {"status": 404, "body": {"error": "not found"}})

page, everything = 1, []
while page:
    resp = fake_get(page)
    if resp["status"] != 200:
        raise RuntimeError(f"HTTP {resp['status']}")
    everything += resp["body"]["items"]
    page = resp["body"]["next"]
print([i["name"] for i in everything])

from urllib.parse import urlencode, urlparse, parse_qs
url = "https://api.example.com/v1/products?" + urlencode({"category": "audio", "limit": 10})
print(url)
print(parse_qs(urlparse(url).query))`,
task:`<p>Write <code>fetch_with_retry(get, url, retries=3)</code>. <code>get</code> is a function you're given that returns a dict <code>{"status": int, "body": ...}</code>.</p><ul><li>On a 2xx status, return the body.</li><li>On a 5xx status or 429, try again, up to <code>retries</code> <strong>extra</strong> attempts. Before each retry, the wait doubles: 1, 2, 4... seconds. If a list is passed as <code>waits</code>, append each wait to it so it can be checked.</li><li>On any other 4xx, don't retry: raise <code>ValueError</code> with the status code in the message.</li><li>If all attempts fail, raise <code>RuntimeError</code>.</li></ul><p>Don't actually sleep.</p>`,
st:R`def fetch_with_retry(get, url, retries=3, waits=None):
    pass
`,
ck:R`f = g["fetch_with_retry"]
def make(statuses):
    calls = []
    def get(url):
        calls.append(url)
        s = statuses[min(len(calls) - 1, len(statuses) - 1)]
        return {"status": s, "body": {"ok": True} if 200 <= s < 300 else {"error": s}}
    return get, calls
get, calls = make([200])
assert f(get, "u") == {"ok": True} and len(calls) == 1, "A 200 should return the body after one call"
get, calls = make([503, 500, 200]); w = []
assert f(get, "u", waits=w) == {"ok": True}, "Should retry 5xx errors and return the body"
assert len(calls) == 3 and w == [1, 2], f"Two retries should wait [1, 2]; got {w}"
get, calls = make([429, 429, 429, 429, 429]); w = []
try:
    f(get, "u", retries=3, waits=w); raise AssertionError("Should raise RuntimeError after all retries fail")
except RuntimeError: pass
assert len(calls) == 4 and w == [1, 2, 4], f"1 try + 3 retries, waits [1, 2, 4]; got calls={len(calls)} waits={w}"
get, calls = make([404])
try:
    f(get, "u"); raise AssertionError("A 404 should raise ValueError")
except ValueError as e:
    assert "404" in str(e) and len(calls) == 1, "Don't retry 4xx; include the status in the message"`,
h:`wait = 1; for attempt in range(retries + 1): resp = get(url); s = resp["status"]; 2xx → return; 429 or 5xx → if attempt < retries: record wait, wait *= 2, continue; other → raise ValueError. After the loop: raise RuntimeError.`,
s:R`def fetch_with_retry(get, url, retries=3, waits=None):
    wait = 1
    for attempt in range(retries + 1):
        resp = get(url)
        status = resp["status"]
        if 200 <= status < 300:
            return resp["body"]
        if status == 429 or status >= 500:
            if attempt < retries:
                if waits is not None:
                    waits.append(wait)
                # time.sleep(wait) in real code
                wait *= 2
            continue
        raise ValueError(f"request failed with status {status}")
    raise RuntimeError(f"gave up after {retries + 1} attempts")`,
mac:`<ol><li>In a venv: <code>python -m pip install requests</code>.</li><li>Call a free public API that needs no key, such as the US National Weather Service: <code>requests.get("https://api.weather.gov/points/34.05,-118.24", headers={"User-Agent": "python-path-learning"}, timeout=10)</code>. Print <code>r.status_code</code>, then explore <code>r.json()</code> and follow the <code>forecast</code> URL inside it to print the next few forecast periods.</li><li>Wrap the calls in your <code>fetch_with_retry</code> with a real <code>time.sleep</code>.</li></ol>`},

{t:"Databases and SQL",m:30,
b:`<p>Files are fine for small data, but real apps use a <strong>database</strong>: fast searching, safe updates from many users at once, and relationships between data. Most use <strong>SQL</strong> (Structured Query Language). Python includes <strong>SQLite</strong>, a complete SQL database stored in a single file, through the <code>sqlite3</code> module. It runs inside your phone's apps, browsers, and this page.</p>
<h3>Tables</h3>
<p>Data lives in <strong>tables</strong> of rows and columns, like spreadsheets with strict types. Each row usually has a unique <strong>primary key</strong> (an <code>id</code>). A <strong>foreign key</strong> is a column that refers to another table's id; that's how tables relate.</p>
<h3>The core SQL statements</h3>
<pre>CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price REAL, qty INTEGER DEFAULT 0);
INSERT INTO products (name, price, qty) VALUES ('cable', 9.99, 40);
SELECT name, price FROM products WHERE qty &lt; 10 ORDER BY price DESC LIMIT 5;
UPDATE products SET qty = qty - 1 WHERE id = 3;
DELETE FROM products WHERE qty = 0;
SELECT category, COUNT(*), SUM(price * qty) FROM products GROUP BY category;
SELECT o.id, p.name FROM orders o JOIN products p ON o.product_id = p.id;</pre>
<h3>From Python</h3>
<ul><li><code>con = sqlite3.connect("store.db")</code> (or <code>":memory:"</code> for a temporary database).</li><li><code>con.execute(sql, params)</code> runs a statement; <code>.fetchall()</code> and <code>.fetchone()</code> get results as tuples.</li><li><code>con.commit()</code> saves changes. <code>with con:</code> commits automatically, or rolls back on an error.</li></ul>
<h3>SQL injection: the most important rule</h3>
<p><strong>Never build SQL with f-strings or + from user input.</strong> If a user types <code>'; DROP TABLE products; --</code> as their name, that text becomes part of your command. Always use <strong>placeholders</strong>: <code>con.execute("SELECT * FROM users WHERE name = ?", (name,))</code>. The database treats the value as data, never as code. SQL injection is one of the most exploited security holes in history.</p>
<p>Bigger apps use PostgreSQL (same SQL ideas, a separate server) and often an <strong>ORM</strong> like SQLAlchemy or Django's, which maps tables to Python classes.</p>`,
ex:R`import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT, price REAL, qty INTEGER)")
rows = [("cable", "accessory", 9.99, 40), ("case", "accessory", 15.0, 8),
        ("earbuds", "audio", 49.0, 3), ("speaker", "audio", 89.0, 12)]
with con:
    con.executemany("INSERT INTO products (name, category, price, qty) VALUES (?, ?, ?, ?)", rows)

print(con.execute("SELECT name, qty FROM products WHERE qty < ? ORDER BY qty", (10,)).fetchall())
for cat, n, value in con.execute("SELECT category, COUNT(*), ROUND(SUM(price * qty), 2) FROM products GROUP BY category"):
    print(cat, n, value)

evil = "x' OR '1'='1"
print("safe:", con.execute("SELECT * FROM products WHERE name = ?", (evil,)).fetchall())
print("UNSAFE:", len(con.execute(f"SELECT * FROM products WHERE name = '{evil}'").fetchall()), "rows leaked!")`,
task:`<p>Build a tiny order database:</p><ol><li><code>setup(con)</code>: create tables <code>customers(id INTEGER PRIMARY KEY, name TEXT)</code> and <code>orders(id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL)</code>.</li><li><code>add_order(con, name, total)</code>: find the customer by name (insert them if new) and insert the order. <strong>Use ? placeholders</strong>. Return the new order's id (<code>cursor.lastrowid</code>).</li><li><code>top_customers(con, n)</code>: return a list of <code>(name, order_count, total_spent)</code> tuples using a single SQL query with <code>JOIN</code> and <code>GROUP BY</code>, highest total first, totals rounded to 2 in SQL with <code>ROUND</code>.</li></ol>`,
st:R`import sqlite3

def setup(con):
    pass

def add_order(con, name, total):
    pass

def top_customers(con, n):
    pass

con = sqlite3.connect(":memory:")
setup(con)
for name, total in [("Ana", 20.5), ("Ben", 99.99), ("Ana", 30), ("Dee", 5)]:
    add_order(con, name, total)
print(top_customers(con, 2))
`,
ck:R`import sqlite3
s = g["setup"]; a = g["add_order"]; t = g["top_customers"]
con = sqlite3.connect(":memory:"); s(con)
ids = [a(con, n, x) for n, x in [("Ana", 20.5), ("Ben", 99.99), ("Ana", 30), ("Dee", 5), ("O'Brien", 12.25)]]
assert ids == [1, 2, 3, 4, 5], "add_order should return the new order ids 1..5"
assert con.execute("SELECT COUNT(*) FROM customers").fetchone()[0] == 4, "Ana should only be inserted once (4 customers)"
assert t(con, 2) == [("Ben", 1, 99.99), ("Ana", 2, 50.5)], f"top_customers(con, 2) should be [('Ben', 1, 99.99), ('Ana', 2, 50.5)], got {t(con, 2)}"
assert "JOIN" in src.upper() and "GROUP BY" in src.upper(), "Use JOIN and GROUP BY in top_customers"
assert "?" in src and "f\"INSERT" not in src and "f'INSERT" not in src, "Use ? placeholders"`,
h:`row = con.execute("SELECT id FROM customers WHERE name = ?", (name,)).fetchone(). If None, insert and use cursor.lastrowid. Query: SELECT c.name, COUNT(o.id), ROUND(SUM(o.total), 2) FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.id ORDER BY SUM(o.total) DESC LIMIT ?`,
s:R`import sqlite3

def setup(con):
    con.execute("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT)")
    con.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL)")

def add_order(con, name, total):
    with con:
        row = con.execute("SELECT id FROM customers WHERE name = ?", (name,)).fetchone()
        if row is None:
            cid = con.execute("INSERT INTO customers (name) VALUES (?)", (name,)).lastrowid
        else:
            cid = row[0]
        return con.execute("INSERT INTO orders (customer_id, total) VALUES (?, ?)", (cid, total)).lastrowid

def top_customers(con, n):
    return con.execute("""
        SELECT c.name, COUNT(o.id), ROUND(SUM(o.total), 2)
        FROM customers c JOIN orders o ON o.customer_id = c.id
        GROUP BY c.id
        ORDER BY SUM(o.total) DESC
        LIMIT ?""", (n,)).fetchall()

con = sqlite3.connect(":memory:")
setup(con)
for name, total in [("Ana", 20.5), ("Ben", 99.99), ("Ana", 30), ("Dee", 5)]:
    add_order(con, name, total)
print(top_customers(con, 2))`,
mac:`<p>Install <a href="https://sqlitebrowser.org">DB Browser for SQLite</a> (free). Change <code>":memory:"</code> to <code>"store.db"</code>, run your script, then open store.db in the browser app and look at your tables. Try writing queries in its "Execute SQL" tab.</p>`},

{t:"Automating files and folders",m:22,
b:`<p>One of Python's best everyday uses is automating boring computer work: renaming hundreds of photos, sorting downloads into folders, cleaning up reports. The modern tool is <code>pathlib</code>.</p>
<h3>pathlib.Path</h3>
<ul><li><code>Path("reports") / "2026" / "nov.csv"</code>: build paths with <code>/</code>, and it works on every operating system.</li><li><code>Path.home()</code>, <code>Path.cwd()</code>: your home folder and the current folder.</li><li><code>p.name</code>, <code>p.stem</code> (name without extension), <code>p.suffix</code> (".csv"), <code>p.parent</code>.</li><li><code>p.exists()</code>, <code>p.is_file()</code>, <code>p.is_dir()</code>.</li><li><code>p.mkdir(parents=True, exist_ok=True)</code>: create folders.</li><li><code>p.iterdir()</code> lists a folder; <code>p.glob("*.csv")</code> matches a pattern; <code>p.rglob("*.jpg")</code> searches all subfolders.</li><li><code>p.read_text()</code> / <code>p.write_text(s)</code>: one-line file reading and writing.</li><li><code>p.rename(new)</code> moves or renames; <code>p.unlink()</code> deletes a file.</li><li><code>shutil.copy</code>, <code>shutil.move</code>, <code>shutil.rmtree</code> for copying, moving and deleting whole folders.</li></ul>
<h3>Safety first</h3>
<p>Automation scripts can destroy files fast. Always do a <strong>dry run</strong> first, printing what <em>would</em> happen, before actually moving or deleting anything. Work on a copy of the folder while developing.</p>
<h3>Logging instead of print</h3>
<p>Real scripts use the <code>logging</code> module: messages have levels (<code>DEBUG</code>, <code>INFO</code>, <code>WARNING</code>, <code>ERROR</code>, <code>CRITICAL</code>), timestamps, and can go to a file. Set it up once with <code>logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")</code>.</p>
<h3>Environment variables</h3>
<p>Settings and secrets (API keys, passwords) belong in environment variables, not code: <code>os.environ.get("API_KEY")</code>. On your Mac, set one for a session with <code>export API_KEY=abc123</code>; projects often use a <code>.env</code> file (kept out of Git) with the <code>python-dotenv</code> package.</p>`,
ex:R`from pathlib import Path
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s", force=True)
log = logging.getLogger("organizer")

root = Path("downloads")
root.mkdir(exist_ok=True)
for name in ["receipt.pdf", "shift-schedule.xlsx", "IMG_0042.JPG", "notes.txt", "song.mp3"]:
    (root / name).write_text("demo")

for p in sorted(root.iterdir()):
    print(f"{p.name:22} stem={p.stem:16} suffix={p.suffix.lower()}")

print([p.name for p in root.glob("*.txt")])
log.info("found %d files", len(list(root.iterdir())))
log.warning("this is what a warning looks like")`,
task:`<p>Write <code>organize(folder, dry_run=True)</code> that sorts the files in <code>folder</code> into subfolders by type:</p><ul><li><code>images</code>: .jpg .jpeg .png .gif .heic</li><li><code>documents</code>: .pdf .docx .txt .xlsx .csv</li><li><code>audio</code>: .mp3 .wav .m4a</li><li><code>other</code>: anything else</li></ul><p>Extensions are case-insensitive. It returns a list of <code>(filename, subfolder)</code> moves, sorted by filename. When <code>dry_run</code> is True it moves nothing; when False it creates the subfolders and moves the files. Ignore anything that's already a folder.</p>`,
st:R`from pathlib import Path

CATEGORIES = {
    "images": {".jpg", ".jpeg", ".png", ".gif", ".heic"},
    "documents": {".pdf", ".docx", ".txt", ".xlsx", ".csv"},
    "audio": {".mp3", ".wav", ".m4a"},
}

def organize(folder, dry_run=True):
    pass

demo = Path("demo_downloads")
demo.mkdir(exist_ok=True)
for n in ["a.JPG", "b.pdf", "c.mp3", "d.zip"]:
    (demo / n).write_text("x")
print(organize(demo))
`,
ck:R`from pathlib import Path
import shutil
f = g["organize"]
d = Path("check_dl")
if d.exists(): shutil.rmtree(d)
d.mkdir()
for n in ["photo.HEIC", "report.pdf", "beat.wav", "setup.dmg", "Scan.JPG", "data.csv"]:
    (d / n).write_text("x")
(d / "already_folder").mkdir()
want = [("Scan.JPG", "images"), ("beat.wav", "audio"), ("data.csv", "documents"), ("photo.HEIC", "images"), ("report.pdf", "documents"), ("setup.dmg", "other")]
assert f(d) == want, f"Dry run should return {want}"
assert (d / "report.pdf").exists() and not (d / "images").exists(), "A dry run must not move anything"
assert f(d, dry_run=False) == want, "Real run should return the same moves"
assert (d / "images" / "Scan.JPG").exists() and (d / "other" / "setup.dmg").exists() and not (d / "report.pdf").exists(), "Files should be moved into subfolders"
assert (d / "already_folder").is_dir(), "Folders should be left alone"`,
h:`For each p in folder.iterdir() that is_file(): find the category whose set contains p.suffix.lower(), else "other". If not dry_run: (folder / cat).mkdir(exist_ok=True); p.rename(folder / cat / p.name).`,
s:R`from pathlib import Path

CATEGORIES = {
    "images": {".jpg", ".jpeg", ".png", ".gif", ".heic"},
    "documents": {".pdf", ".docx", ".txt", ".xlsx", ".csv"},
    "audio": {".mp3", ".wav", ".m4a"},
}

def category_for(path):
    ext = path.suffix.lower()
    for cat, exts in CATEGORIES.items():
        if ext in exts:
            return cat
    return "other"

def organize(folder, dry_run=True):
    folder = Path(folder)
    moves = sorted((p.name, category_for(p)) for p in folder.iterdir() if p.is_file())
    if not dry_run:
        for name, cat in moves:
            (folder / cat).mkdir(exist_ok=True)
            (folder / name).rename(folder / cat / name)
    return moves

demo = Path("demo_downloads")
demo.mkdir(exist_ok=True)
for n in ["a.JPG", "b.pdf", "c.mp3", "d.zip"]:
    (demo / n).write_text("x")
print(organize(demo))`,
mac:`<p>Copy a handful of files into a test folder (never practise on your real Downloads first). Point <code>organize</code> at it with <code>dry_run=True</code>, check the output, then run it for real. Next, add a step that renames photos to their date, like <code>2026-11-29_001.jpg</code>, using <code>p.stat().st_mtime</code> and <code>datetime.fromtimestamp</code>.</p>`},

{t:"Command-line tools",m:20,
b:`<p>Professional scripts take their inputs from the command line instead of having values hard-coded: <code>python3 report.py sales.csv --top 5 --format json</code>. That makes them reusable, scriptable and automatable.</p>
<h3>sys.argv</h3>
<p>The raw list of words typed after <code>python3</code>: <code>sys.argv[0]</code> is the script name, and the rest are arguments, all strings. It's fine for very simple scripts, but you end up writing your own parsing and help text.</p>
<h3>argparse</h3>
<p>The standard library's tool for proper command-line interfaces. You describe your arguments, and it parses them, converts types, validates choices, and generates <code>--help</code> automatically.</p>
<ul><li><strong>Positional</strong> arguments are required and identified by position: <code>parser.add_argument("file")</code>.</li><li><strong>Optional</strong> flags start with dashes: <code>parser.add_argument("--top", type=int, default=10)</code>.</li><li><code>action="store_true"</code> makes an on/off switch: <code>--verbose</code>.</li><li><code>choices=["csv", "json"]</code> restricts values; <code>-t</code> as well as <code>--top</code> gives a short form.</li><li><code>parser.parse_args()</code> reads the real command line. Passing a list, <code>parse_args(["sales.csv", "--top", "3"])</code>, is perfect for testing.</li></ul>
<h3>Structure of a good script</h3>
<pre>def main(argv=None):
    args = build_parser().parse_args(argv)
    ...
    return 0          # exit code: 0 = success

if __name__ == "__main__":
    raise SystemExit(main())</pre>
<p>Exit codes matter: other programs check them to know whether your script succeeded. For bigger tools, the <strong>Typer</strong> and <strong>Click</strong> libraries build CLIs from function signatures, and <strong>Rich</strong> adds colour and tables.</p>`,
ex:R`import argparse

def build_parser():
    p = argparse.ArgumentParser(prog="report", description="Summarize a sales file.")
    p.add_argument("file", help="CSV file to read")
    p.add_argument("-t", "--top", type=int, default=5, help="how many items to show")
    p.add_argument("--format", choices=["table", "json"], default="table")
    p.add_argument("-v", "--verbose", action="store_true")
    return p

args = build_parser().parse_args(["sales.csv", "--top", "3", "-v"])
print(args)
print(args.file, args.top, args.format, args.verbose)
build_parser().print_help()`,
task:`<p>Write <code>build_parser()</code> for a tip calculator CLI, and <code>main(argv)</code> that uses it and returns the output string.</p><ul><li>Positional <code>bill</code> (float).</li><li><code>--tip</code> / <code>-t</code>: percent as an int, default 18, only allowed to be one of 15, 18, 20, 25.</li><li><code>--split</code> / <code>-s</code>: number of people, int, default 1.</li><li><code>--round-up</code>: a switch; when set, each person's share is rounded <strong>up</strong> to the next whole dollar (<code>math.ceil</code>).</li></ul><p><code>main</code> returns <code>"Each pays $X.XX"</code> with 2 decimals. Example: <code>main(["84.50", "-t", "20", "-s", "3"])</code> → <code>"Each pays $33.80"</code>.</p>`,
st:R`import argparse, math

def build_parser():
    pass

def main(argv=None):
    pass

print(main(["84.50", "-t", "20", "-s", "3"]))
`,
ck:R`m = g["main"]; bp = g["build_parser"]
assert m(["84.50", "-t", "20", "-s", "3"]) == "Each pays $33.80", "main(['84.50','-t','20','-s','3']) should be 'Each pays $33.80'"
assert m(["50"]) == "Each pays $59.00", "Defaults (18%, 1 person): 'Each pays $59.00'"
assert m(["84.50", "--tip", "20", "--split", "3", "--round-up"]) == "Each pays $34.00", "--round-up should ceil each share: $34.00"
a = bp().parse_args(["10"])
assert a.tip == 18 and a.split == 1 and a.round_up is False, "Check your defaults (dest for --round-up is round_up)"
import io, contextlib
try:
    with contextlib.redirect_stderr(io.StringIO()):
        bp().parse_args(["10", "--tip", "17"])
    raise AssertionError("--tip 17 should be rejected (choices)")
except SystemExit: pass`,
h:`p.add_argument("--tip", "-t", type=int, default=18, choices=[15, 18, 20, 25]). share = args.bill * (1 + args.tip / 100) / args.split; if args.round_up: share = math.ceil(share). return f"Each pays ${"$"}{share:.2f}".`,
s:R`import argparse, math

def build_parser():
    p = argparse.ArgumentParser(prog="tip", description="Split a bill with tip.")
    p.add_argument("bill", type=float)
    p.add_argument("-t", "--tip", type=int, default=18, choices=[15, 18, 20, 25])
    p.add_argument("-s", "--split", type=int, default=1)
    p.add_argument("--round-up", action="store_true")
    return p

def main(argv=None):
    args = build_parser().parse_args(argv)
    share = args.bill * (1 + args.tip / 100) / args.split
    if args.round_up:
        share = math.ceil(share)
    return f"Each pays ${"$"}{share:.2f}"

print(main(["84.50", "-t", "20", "-s", "3"]))`,
mac:`<p>Save it as <code>tip.py</code> with <code>if __name__ == "__main__": print(main())</code> at the bottom, then run <code>python3 tip.py --help</code> and <code>python3 tip.py 120 -t 20 -s 4 --round-up</code>. Bonus: add an alias in <code>~/.zshrc</code> (<code>alias tip="python3 ~/python-path/tip.py"</code>) so <code>tip 120 -s 4</code> works from anywhere.</p>`},

{t:"Level project: sales report tool",m:45,project:true,
b:`<p>This is the kind of tool companies actually pay people to write: read raw data, clean it, store it, analyse it, and produce a report in the format someone asked for. It uses CSV, SQL, dates, JSON and argparse together.</p>
<p>Notice the architecture: small functions that each do one job (parse, load, query, format), wired together by <code>main</code>. Each piece can be tested alone.</p>`,
task:`<p>Write <code>main(argv, csv_text)</code> (the CSV text is passed in so it can be tested here; on your Mac you'd read a file) that:</p>
<ol>
<li>Parses arguments: <code>--month</code> (required, format <code>YYYY-MM</code>), <code>--format</code> (<code>text</code> or <code>json</code>, default <code>text</code>).</li>
<li>Loads rows (<code>date,store,item,qty,price</code>) into an in-memory SQLite table, skipping rows with bad numbers or dates that don't parse as ISO dates.</li>
<li>Queries, for that month only, each store's revenue (qty × price), rounded to 2, highest first.</li>
<li>Returns either JSON, <code>{"month": "2026-11", "stores": [{"store": "...", "revenue": ...}, ...], "total": ...}</code> dumped with no extra options, or text lines like <code>Downtown: $123.45</code> followed by <code>TOTAL: $...</code>, joined with newlines.</li>
</ol>`,
st:R`import argparse, csv, io, json, sqlite3
from datetime import date

DATA = """date,store,item,qty,price
2026-11-02,Downtown,cable,3,9.99
2026-11-02,Mall,case,2,15.00
2026-11-15,Downtown,charger,1,24.50
2026-10-30,Mall,cable,10,9.99
2026-11-20,Mall,earbuds,1,49.00
2026-11-31,Mall,cable,1,9.99
2026-11-21,Downtown,case,x,15.00
"""

def main(argv, csv_text):
    pass

print(main(["--month", "2026-11"], DATA))
print(main(["--month", "2026-11", "--format", "json"], DATA))
`,
ck:R`import json
m = g["main"]; D = g["DATA"]
t = m(["--month", "2026-11"], D)
assert t == "Mall: $79.00\nDowntown: $54.47\nTOTAL: $133.47", f"Text report is wrong. Got:\n{t}"
j = json.loads(m(["--month", "2026-11", "--format", "json"], D))
assert j == {"month": "2026-11", "stores": [{"store": "Mall", "revenue": 79.0}, {"store": "Downtown", "revenue": 54.47}], "total": 133.47}, f"JSON report is wrong: {j}"
assert json.loads(m(["--month", "2026-10", "--format", "json"], D))["total"] == 99.9, "October should only include the 2026-10-30 row"
assert "sqlite3.connect" in src and "GROUP BY" in src.upper(), "Load into SQLite and aggregate with GROUP BY"`,
h:`Validate each date with date.fromisoformat inside try/except ValueError (2026-11-31 fails). Store the date as text; filter with WHERE substr(date, 1, 7) = ?. Total = round(sum of store revenues, 2).`,
s:R`import argparse, csv, io, json, sqlite3
from datetime import date

DATA = """date,store,item,qty,price
2026-11-02,Downtown,cable,3,9.99
2026-11-02,Mall,case,2,15.00
2026-11-15,Downtown,charger,1,24.50
2026-10-30,Mall,cable,10,9.99
2026-11-20,Mall,earbuds,1,49.00
2026-11-31,Mall,cable,1,9.99
2026-11-21,Downtown,case,x,15.00
"""

def parse_args(argv):
    p = argparse.ArgumentParser(prog="sales")
    p.add_argument("--month", required=True)
    p.add_argument("--format", choices=["text", "json"], default="text")
    return p.parse_args(argv)

def clean_rows(csv_text):
    for row in csv.DictReader(io.StringIO(csv_text)):
        try:
            d = date.fromisoformat(row["date"])
            yield d.isoformat(), row["store"], int(row["qty"]), float(row["price"])
        except ValueError:
            continue

def load(rows):
    con = sqlite3.connect(":memory:")
    con.execute("CREATE TABLE sales (date TEXT, store TEXT, qty INTEGER, price REAL)")
    con.executemany("INSERT INTO sales VALUES (?, ?, ?, ?)", rows)
    return con

def store_revenue(con, month):
    return con.execute("""
        SELECT store, ROUND(SUM(qty * price), 2) AS revenue
        FROM sales WHERE substr(date, 1, 7) = ?
        GROUP BY store ORDER BY revenue DESC""", (month,)).fetchall()

def main(argv, csv_text):
    args = parse_args(argv)
    con = load(clean_rows(csv_text))
    stores = store_revenue(con, args.month)
    total = round(sum(r for _, r in stores), 2)
    if args.format == "json":
        return json.dumps({"month": args.month, "stores": [{"store": s, "revenue": r} for s, r in stores], "total": total})
    lines = [f"{s}: ${"$"}{r:.2f}" for s, r in stores]
    lines.append(f"TOTAL: ${"$"}{total:.2f}")
    return "\n".join(lines)

print(main(["--month", "2026-11"], DATA))
print(main(["--month", "2026-11", "--format", "json"], DATA))`,
mac:`<p>Make this a real project in its own Git repo: read the CSV from a <code>file</code> positional argument, store sales in a persistent <code>sales.db</code>, add <code>--store</code> to filter, write pytest tests for <code>clean_rows</code> and <code>store_revenue</code>, and push it to GitHub with a README showing example commands.</p>`}
],
predict:[
{c:'import json\nprint(json.dumps({"ok": True, "n": None}))',a:'{"ok": true, "n": null}',o:['{"ok": true, "n": null}',"{'ok': True, 'n': None}",'{"ok": True, "n": None}'],why:"JSON uses lowercase true and null."},
{c:'import json\nprint(json.loads(json.dumps({1: "a"})))',a:"{'1': 'a'}",o:["{1: 'a'}","{'1': 'a'}","Error"],why:"JSON keys are always strings."},
{c:'import re\nprint(re.findall(r"\\d+", "a12b3c456"))',a:"['12', '3', '456']",o:["['1', '2', '3', '4', '5', '6']","['12', '3', '456']","[12, 3, 456]"],why:"\\d+ grabs runs of digits, as strings."},
{c:'import re\nprint(re.sub(r"<.*>", "", "<b>hi</b>!"))',a:"!",o:["hi!","!","<b>hi</b>!"],why:".* is greedy: it matched from the first < to the last >."},
{c:'from datetime import date\nprint((date(2026, 3, 1) - date(2026, 2, 1)).days)',a:"28",o:["28","29","30"],why:"February 2026 has 28 days."},
{c:'from pathlib import Path\np = Path("photos/IMG_01.JPG")\nprint(p.stem, p.suffix)',a:"IMG_01 .JPG",o:["IMG_01 .JPG","IMG_01.JPG JPG","photos .JPG"],why:"stem is the name without the extension; suffix keeps the dot."},
{c:'import sqlite3\ncon = sqlite3.connect(":memory:")\nprint(con.execute("SELECT 2 * 21").fetchone())',a:"(42,)",o:["42","(42,)","[42]"],why:"Each row comes back as a tuple."}
],
bugs:[
{c:'import json\ndata = json.loads("{\'a\': 1}")\nprint(data["a"])',o:"1",tip:"JSON strings must use double quotes."},
{c:'from datetime import datetime\nd = datetime.strptime("2026-11-29", "%Y/%m/%d")\nprint(d.year)',o:"2026",tip:"The format must match the text exactly, separators included."},
{c:'import re\nm = re.search(r"(\\d+) items", "Sold 12 items")\nprint(m.group(0))',o:"12",tip:"group(0) is the whole match. Which group is just the number?"},
{c:'import csv, io\nrows = list(csv.DictReader(io.StringIO("qty\\n3\\n4")))\nprint(sum(r["qty"] for r in rows))',o:"7",tip:"CSV values are strings."}
]});
