DETAIL("Git and GitHub", {
deeper:`<p>Git stores <strong>snapshots</strong>, not differences: each commit records the full state of every tracked file (efficiently, by reusing unchanged files), plus its parent commit, author, date and message. Each commit is identified by a hash like <code>a1b2c3d</code>. A <strong>branch</strong> is just a movable label pointing at a commit, which is why branches are cheap to create, and <code>HEAD</code> means "the commit you're on now".</p>
<p>The three areas: the <strong>working directory</strong> (your files), the <strong>staging area</strong> (what goes into the next commit) and the <strong>repository</strong> (committed history). <code>git add</code> moves changes to staging; <code>git commit</code> saves staging as a snapshot. <code>git restore file</code> discards working changes; <code>git restore --staged file</code> unstages.</p>
<p>Write commit messages as a short summary line (under about 50 characters, imperative: "Add receipt export"), then optionally a blank line and a paragraph explaining why. Future you, reading <code>git log</code> while hunting a bug, will be grateful. Run <code>git status</code> constantly; it's the command that tells you what Git thinks is happening.</p>`,
terms:[["repository","A project folder tracked by Git, with its full history."],["commit","A saved snapshot with a message."],["staging area","Where you choose what goes into the next commit."],["branch","A movable pointer to a line of commits."],["remote","A copy of the repository elsewhere, such as GitHub (often named origin)."],["merge conflict","When two branches change the same lines differently."]],
mistakes:["Committing secrets like API keys or passwords.","Giant commits mixing unrelated changes with messages like 'stuff'.","Working directly on main for every change instead of using branches."],
recap:["git add stages; git commit saves; git push uploads.","Branch for each feature, then merge.","git status and git log tell you where you are.","Never commit secrets; keep .gitignore up to date."],
qs:[
{q:"Which command shows what has changed and what's staged?",o:["git log","git status","git push"],a:1,w:"git status is the command to run constantly."},
{q:"Which command creates a new branch called fix and switches to it?",o:["git branch fix -go","git switch -c fix","git checkout fix --new"],a:1,w:"git switch -c creates and switches."},
{q:"What does git add do?",o:["Saves a snapshot","Stages changes for the next commit","Uploads to GitHub"],a:1,w:"Staging chooses what the next commit contains."},
{q:"Which file lists paths Git should ignore? Type its name.",a:[".gitignore"],w:"Put .venv/, __pycache__/ and secrets there."},
{q:"Which command uploads your commits to the remote? Type it (two words).",a:["git push"],w:"git pull downloads; git push uploads."}
]});

DETAIL("Collaboration: branches, code review and CI", {
deeper:`<p>Research on software teams (notably the DORA "State of DevOps" studies) has repeatedly found that high-performing teams make small, frequent changes, integrate them quickly, and rely on automated testing. Small pull requests get reviewed faster and more thoroughly; a 1,000-line PR tends to get a rubber stamp.</p>
<p>A good code review comment is specific and kind: "This loop calls <code>x in list</code> for every order, which is O(n²); a set would make it O(n). Want to switch?" beats "this is slow". Prefix optional suggestions with "nit:" so the author knows what's blocking. Reviewers also learn: reading teammates' code is one of the fastest ways to improve.</p>
<p>Feature flags let unfinished work merge safely, but they're technical debt: every flag doubles the paths through the code. Remove them once a feature is fully launched. The same discipline applies to long-lived branches: the longer a branch lives, the more painful its merge.</p>`,
terms:[["pull request (PR)","A request to merge a branch, with review and discussion."],["code review","Teammates examining changes before they merge."],["continuous integration (CI)","Automatically running checks on every change."],["rebase","Replaying your commits on top of another branch."],["cherry-pick","Copying one commit onto another branch."],["feature flag","A switch that turns a feature on or off without redeploying."]],
mistakes:["Rebasing commits that others have already pulled.","Huge pull requests that mix many changes.","Merging with failing CI checks."],
recap:["Small, focused pull requests merge faster and safer.","Review code, not people; explain why.","CI runs tests on every push.","Record important decisions and surface risks early."],
qs:[
{q:"What does continuous integration do?",o:["Deploys code by hand","Automatically runs tests and checks on every change","Merges every branch nightly"],a:1,w:"CI catches problems before merging."},
{q:"When is rebasing dangerous?",o:["On your private branch","On commits others have already pulled","Never"],a:1,w:"Rebasing rewrites history that others depend on."},
{q:"Which command copies one specific commit onto the current branch?",o:["git merge","git cherry-pick","git revert"],a:1,w:"cherry-pick applies a single commit."},
{q:"What safely undoes a commit on a shared branch by adding a new commit? Type the git command (two words).",a:["git revert"],w:"revert adds an opposite commit instead of rewriting history."},
{q:"What is the GitHub feature for running CI workflows called? (two words)",a:["GitHub Actions","github actions","Actions"],w:"Workflows live in .github/workflows/."}
]});

DETAIL("JSON: the language of data exchange", {
deeper:`<p>JSON became the web's default format because it's simple, human-readable and maps directly onto the data structures of almost every language. Its strict rules catch people out: double quotes only, no trailing commas, no comments, and <code>true</code>/<code>false</code>/<code>null</code> in lowercase.</p>
<p>To save your own objects as JSON, convert them to dicts first: a <code>to_dict()</code> method, <code>dataclasses.asdict()</code>, or <code>json.dumps(obj, default=...)</code> with a function that handles unknown types (dates → ISO strings). Loading them back is the reverse: a <code>from_dict()</code> classmethod. Libraries like Pydantic automate both directions with validation.</p>
<p>JSON numbers have no separate int/float distinction and no decimal type, so money is usually sent as strings ("19.99") or integer cents. <strong>JSON Lines</strong> (one JSON object per line) is popular for logs and large datasets because you can process it line by line.</p>`,
terms:[["JSON","JavaScript Object Notation: a text format for structured data."],["serialization","Converting objects to a storable or sendable format."],["deserialization","Rebuilding objects from that format."],["json.dumps / json.loads","Convert to and from JSON strings."],["json.dump / json.load","Convert to and from files."]],
mistakes:["Using single quotes or trailing commas in hand-written JSON.","Expecting integer dict keys to survive a round trip; JSON keys are always strings.","Trying to dump sets, dates or custom objects without converting them."],
recap:["JSON objects ↔ dicts, arrays ↔ lists, null ↔ None.","dumps/loads for strings; dump/load for files.","indent=2 for readable output; sort_keys=True for stable output.","Validate JSON from outside and handle JSONDecodeError."],
qs:[
{q:"What does this print?",c:"import json\nprint(json.dumps({\"ok\": False, \"v\": None}))",a:"{\"ok\": false, \"v\": null}",p:1,w:"Python False and None become JSON false and null."},
{q:"What does this print?",c:"import json\nd = json.loads('{\"a\": [1, 2, {\"b\": 3}]}')\nprint(d[\"a\"][2][\"b\"])",a:"3",p:1,w:"Nested JSON becomes nested dicts and lists."},
{q:"What does this print?",c:"import json\nprint(json.loads(json.dumps((1, 2))))",o:["(1, 2)","[1, 2]","Error"],a:1,p:1,w:"JSON has no tuples; they come back as lists."},
{q:"Which is valid JSON?",o:["{'name': 'Ana'}","{\"name\": \"Ana\",}","{\"name\": \"Ana\"}"],a:2,w:"Double quotes and no trailing comma."},
{q:"Which exception does json.loads raise on invalid text? Type its full name as json.<Name>.",a:["json.JSONDecodeError","JSONDecodeError"],w:"It's a subclass of ValueError."}
]});

DETAIL("CSV: spreadsheets in code", {
deeper:`<p>"CSV" isn't one strict standard. Files differ in delimiter (commas, semicolons in many European locales, tabs), quoting, line endings and encoding. The <code>csv</code> module handles these with parameters like <code>delimiter=";"</code>, and <code>csv.Sniffer</code> can guess a file's dialect. Excel often saves UTF-8 CSVs with an invisible "byte order mark" at the start; <code>encoding="utf-8-sig"</code> removes it.</p>
<p>Always convert types explicitly and validate: a "price" column might contain <code>$19.99</code>, <code>19,99</code> or be blank. Clean-up code typically strips symbols, handles blanks, and reports bad rows rather than crashing on them.</p>
<p>A security note: spreadsheet programs execute cells that start with <code>=</code>, <code>+</code>, <code>-</code> or <code>@</code> as formulas. If you export user-entered text to CSV that people will open in Excel, prefix such values with a single quote to prevent "CSV injection".</p>`,
terms:[["CSV","Comma-separated values: rows of text fields."],["delimiter","The character separating fields, usually a comma."],["header row","The first row naming the columns."],["DictReader","Reads each row as a dict keyed by the header."],["quoting","Wrapping fields in quotes so they can contain commas."]],
mistakes:["Splitting lines with split(\",\"), which breaks on quoted commas.","Forgetting that every value is a string.","Opening files for writing without newline=\"\", causing blank lines on Windows."],
recap:["Use csv.reader/DictReader, not split.","DictReader gives rows as dicts.","Convert numbers yourself.","DictWriter with fieldnames writes rows from dicts."],
qs:[
{q:"What does this print?",c:"import csv, io\nrows = list(csv.reader(io.StringIO('a,\"b,c\",d')))\nprint(rows[0])",a:"['a', 'b,c', 'd']",p:1,w:"The quoted comma stays inside one field."},
{q:"What does this print?",c:"import csv, io\nr = csv.DictReader(io.StringIO(\"name,qty\\ncable,3\\n\"))\nrow = next(r)\nprint(row[\"qty\"] * 2)",a:"33",p:1,w:"CSV values are strings, so * 2 repeats the text."},
{q:"Why not parse CSV with line.split(\",\")?",o:["It's slower","Quoted values can contain commas","split doesn't work on strings"],a:1,w:"The csv module understands quoting."},
{q:"Which csv class reads rows as dictionaries keyed by the header?",o:["csv.reader","csv.DictReader","csv.Sniffer"],a:1,w:"DictReader uses the header row as keys."},
{q:"Which encoding name strips Excel's byte order mark when reading? Type it.",a:["utf-8-sig","utf_8_sig"],w:"utf-8-sig removes the invisible BOM."}
]});

DETAIL("XML and configuration files", {
deeper:`<p>XML represents a <strong>tree</strong>: each element has a tag, attributes, text, and child elements. ElementTree mirrors that: elements behave like lists of their children (<code>len(el)</code>, <code>el[0]</code>, <code>for child in el</code>). Text <em>after</em> a child element is stored in that child's <code>.tail</code>, which surprises everyone the first time.</p>
<p>ElementTree supports a subset of <strong>XPath</strong> for finding elements: <code>.//price</code> (any depth), <code>product[@sku='A1']</code> (by attribute), <code>product[name]</code> (has a child). For full XPath, XSLT and schema validation, the third-party <code>lxml</code> library is the standard.</p>
<p>For configuration, think in layers: built-in defaults in code → a config file → environment variables → command-line flags, with later layers overriding earlier ones. Validate everything at startup and fail with a clear message, so a typo in a config file is caught immediately rather than at 3 a.m. when that code path finally runs.</p>`,
terms:[["XML","Extensible Markup Language: data as nested tagged elements."],["element","An XML node with a tag, attributes, text and children."],["attribute","A name=\"value\" pair on an element's opening tag."],["ElementTree","Python's built-in XML parsing and building library."],["INI file","A config format of [sections] with key = value lines."],["TOML","A modern typed config format, used by pyproject.toml."]],
mistakes:["Parsing XML from untrusted sources without defusedxml.","Forgetting that configparser returns strings unless you use getint/getboolean.","Hard-coding settings that differ between machines."],
recap:["ET.fromstring parses; find/findall/iter navigate.","Attributes via .get() or .attrib; text via .text.","configparser reads INI; getint/getboolean convert.","tomllib reads TOML with real types."],
qs:[
{q:"What does this print?",c:"import xml.etree.ElementTree as ET\nr = ET.fromstring('<a><b n=\"1\">x</b><b n=\"2\">y</b></a>')\nprint([b.text for b in r.findall(\"b\")], r.find(\"b\").get(\"n\"))",a:"['x', 'y'] 1",p:1,w:"findall gets every b; find gets the first."},
{q:"What does this print?",c:"import configparser\nc = configparser.ConfigParser()\nc.read_string(\"[app]\\nport = 80\\ndebug = off\")\nprint(c.getint(\"app\", \"port\") + 1, c.getboolean(\"app\", \"debug\"))",a:"81 False",p:1,w:"getint and getboolean convert the strings."},
{q:"What does this print?",c:"import tomllib\nprint(tomllib.loads(\"n = 3\\nok = true\"))",a:"{'n': 3, 'ok': True}",p:1,w:"TOML values have real types."},
{q:"Which format does pyproject.toml use?",o:["INI","TOML","XML"],a:1,w:"TOML, read with tomllib."},
{q:"Which package should you use to parse XML from untrusted sources?",o:["xmltodict","defusedxml","lxml.unsafe"],a:1,w:"It blocks malicious XML attacks."}
]});

DETAIL("Saving Python objects: pickle and shelve", {
deeper:`<p>Pickle works by recording instructions for rebuilding an object, and loading runs those instructions. That's exactly why malicious pickles are dangerous: the instructions can call any function, including ones that delete files or open network connections. The danger is in <em>loading</em> untrusted data; saving your own data is fine.</p>
<p>Pickle has <strong>protocols</strong> (versions); newer ones are faster and smaller, and <code>pickle.HIGHEST_PROTOCOL</code> picks the best your Python supports. Classes can control pickling with <code>__getstate__</code> and <code>__setstate__</code>, for example to skip an open file handle and reopen it on load.</p>
<p>Alternatives for persistence: JSON (safe, portable, limited types), SQLite (queries, safe concurrent access), and for data science <code>joblib</code> or Parquet files. Machine-learning models are often pickled, which is why sharing model files from unknown sources carries real risk; safer formats like <code>safetensors</code> exist for that reason.</p>`,
terms:[["serialization","Turning an object into bytes or text to store or send."],["pickle","Python's module for serializing almost any object."],["unpickling","Rebuilding an object from pickled bytes."],["shelve","A dict-like object stored on disk, built on pickle."],["writeback","A shelve option that saves in-place changes to mutable values."]],
mistakes:["Unpickling data from an untrusted source, which can run any code.","Opening pickle files in text mode instead of binary.","Mutating a shelved list in place and expecting it to be saved."],
recap:["pickle saves nearly any Python object as bytes.","Use binary mode: wb and rb.","Never unpickle untrusted data; use JSON for exchange.","shelve is a persistent dict; reassign values to save changes."],
qs:[
{q:"What does this print?",c:"import pickle\ndata = {\"tags\": {\"a\"}, \"t\": (1, 2)}\nprint(pickle.loads(pickle.dumps(data)) == data)",a:"True",p:1,w:"Pickle round-trips sets and tuples exactly."},
{q:"What does this print?",c:"import pickle\nprint(type(pickle.dumps([1])).__name__)",a:"bytes",p:1,w:"Pickled data is bytes."},
{q:"Why must you never unpickle data from an untrusted source?",o:["It may be slow","Loading a pickle can run arbitrary code","It may use too much memory"],a:1,w:"Malicious pickles can execute any code when loaded."},
{q:"Which file mode is correct for writing a pickle?",o:["\"w\"","\"wb\"","\"wt\""],a:1,w:"Pickles are binary."},
{q:"Which module gives you a dictionary-like object that's saved to disk? Type its name.",a:["shelve"],w:"shelve.open(\"name\") returns a persistent dict."}
]});

DETAIL("Regular expressions", {
deeper:`<p>Regex engines try to match at each position, and greedy quantifiers grab as much as possible before backing off. Poorly designed patterns with nested quantifiers like <code>(a+)+$</code> can take exponential time on certain inputs; this "catastrophic backtracking" has taken down real websites. Keep patterns specific, and test them against long non-matching input.</p>
<p>Flags change matching: <code>re.IGNORECASE</code>, <code>re.MULTILINE</code> (^ and $ match at each line), <code>re.DOTALL</code> (. matches newlines too) and <code>re.VERBOSE</code>, which lets you spread a pattern over several lines with comments, making complex patterns readable.</p>
<p>Lookarounds check context without consuming it: <code>(?=...)</code> lookahead, <code>(?!...)</code> negative lookahead (used in the SKU exercise), <code>(?&lt;=...)</code> lookbehind. <code>re.sub</code> can take a function as the replacement, computing each replacement from the match object, e.g. converting all prices in a text to another currency.</p>`,
terms:[["regular expression","A pattern describing text to match."],["character class","[...]: one character from a set, like [a-z] or \\d."],["quantifier","How many: *, +, ?, {n}, {m,n}."],["group","(...): captures part of a match."],["greedy / lazy","Greedy quantifiers match as much as possible; adding ? makes them lazy."],["anchor","^ and $ match the start and end, not characters."]],
mistakes:["Forgetting the r prefix, so backslashes are processed twice.","Using search when you meant fullmatch for validation.","Using regex for nested structures like HTML or JSON; use real parsers."],
recap:["Write patterns as raw strings.","search finds anywhere; fullmatch validates the whole string.","findall returns all matches (or groups).","sub replaces; split splits on a pattern."],
qs:[
{q:"What does this print?",c:"import re\nprint(re.findall(r\"\\d+\", \"Order 12 of 345\"))",a:"['12', '345']",p:1,w:"\\d+ matches runs of digits."},
{q:"What does this print?",c:"import re\nprint(re.sub(r\"\\s+\", \"-\", \"a  b   c\"))",a:"a-b-c",p:1,w:"Every run of whitespace becomes one dash."},
{q:"What does this print?",c:"import re\nm = re.search(r\"(\\w+)@(\\w+)\\.com\", \"mail ana@shop.com now\")\nprint(m.group(2))",a:"shop",p:1,w:"Group 2 is the domain name."},
{q:"What does this print?",c:"import re\nprint(bool(re.fullmatch(r\"\\d{3}\", \"1234\")))",o:["True","False"],a:1,p:1,w:"fullmatch requires the entire string to be exactly 3 digits."},
{q:"What does this print?",c:"import re\nprint(re.findall(r\"<.+?>\", \"<b>hi</b>\"))",a:"['<b>', '</b>']",p:1,w:"The lazy +? stops at the first >."},
{q:"Which flag makes a pattern ignore case?",o:["re.MULTILINE","re.IGNORECASE","re.DOTALL"],a:1,w:"re.IGNORECASE (or re.I)."}
]});

DETAIL("Dates and times", {
deeper:`<p>Time zones are genuinely hard: offsets change with daylight saving, governments change their rules, and some zones are offset by 30 or 45 minutes. That's why you store times in <strong>UTC</strong> and convert to the user's zone (by name, like <code>America/Los_Angeles</code>, never a fixed offset) only for display. <code>zoneinfo</code> uses the IANA time zone database to get these rules right.</p>
<p>"Naive" datetimes (no time zone) and "aware" ones (with a time zone) can't be compared or subtracted; mixing them raises <code>TypeError</code>. Pick one style per program, and for anything involving users or servers, choose aware.</p>
<p>Other traps: adding "one month" isn't a fixed timedelta (January 31 + 1 month?), so use the <code>dateutil</code> library's <code>relativedelta</code> or explicit calendar logic. Daylight saving makes some local times occur twice and others not at all. <code>time.time()</code> gives a Unix timestamp (seconds since 1970-01-01 UTC), and <code>time.perf_counter()</code> is the right clock for measuring durations.</p>`,
terms:[["date / datetime","A calendar day / a day plus a time of day."],["timedelta","A duration that can be added to or subtracted from dates."],["strftime / strptime","Format a date as text / parse text into a date."],["ISO 8601","The standard format: 2026-11-29T14:30:00."],["UTC","Coordinated Universal Time, the reference time zone."],["naive vs aware","Without vs with time zone information."]],
mistakes:["Doing date maths by hand instead of with timedelta.","Storing local times without a time zone.","Mixing naive and aware datetimes, which raises TypeError."],
recap:["date, datetime and timedelta handle calendar maths.","strftime formats; strptime parses; formats must match exactly.","Store and send ISO 8601; it also sorts correctly as text.","Store UTC; convert to local time for display."],
qs:[
{q:"What does this print?",c:"from datetime import date, timedelta\nprint(date(2026, 12, 30) + timedelta(days=3))",a:"2027-01-02",p:1,w:"timedelta handles month and year rollover."},
{q:"What does this print?",c:"from datetime import date\nprint((date(2026, 3, 1) - date(2026, 1, 1)).days)",a:"59",p:1,w:"31 days in January + 28 in February 2026."},
{q:"What does this print?",c:"from datetime import datetime\nd = datetime.strptime(\"11/29/2026\", \"%m/%d/%Y\")\nprint(d.strftime(\"%b %d\"))",a:"Nov 29",p:1,w:"Parse with one format, display with another."},
{q:"What does this print?",c:"from datetime import date\nprint(date(2026, 11, 29).weekday())",o:["0","6","7"],a:1,p:1,w:"weekday() is 0 for Monday; Nov 29, 2026 is a Sunday."},
{q:"How should servers store timestamps?",o:["In each user's local time","In UTC","As text like 'yesterday'"],a:1,w:"Store UTC; convert only for display."},
{q:"Which format code means a four-digit year in strftime? Type it.",a:["%Y"],w:"%y is the two-digit year."}
]});

DETAIL("Web APIs and HTTP", {
deeper:`<p>HTTP is <strong>stateless</strong>: each request stands alone, and the server doesn't remember the previous one. Logins work by sending a token or cookie with every request. Requests and responses are plain text underneath: a request line (<code>GET /orders?id=7 HTTP/1.1</code>), headers, a blank line and an optional body.</p>
<p>Idempotence matters for retries: GET, PUT and DELETE are <strong>idempotent</strong> (doing them twice has the same effect as once), so retrying them is safe. POST usually isn't: retrying "charge card" might charge twice. Payment APIs solve this with <em>idempotency keys</em> sent as a header.</p>
<p>Production API clients reuse connections with a <code>requests.Session()</code>, set timeouts, retry with exponential backoff plus random "jitter" (so thousands of clients don't retry in sync), log request IDs, and respect a <code>Retry-After</code> header on 429 responses. Authentication usually uses API keys or OAuth tokens in headers, never in URLs (which end up in logs).</p>`,
terms:[["API","An interface that lets programs talk to each other."],["HTTP method","GET, POST, PUT, PATCH or DELETE: what the request does."],["status code","A number summarizing the response: 2xx success, 4xx client error, 5xx server error."],["endpoint","A specific URL that an API responds to."],["exponential backoff","Waiting longer after each failed retry: 1s, 2s, 4s..."],["idempotent","Safe to repeat: doing it twice has the same effect as once."]],
mistakes:["Making requests without a timeout.","Assuming success without checking the status code.","Putting API keys in code or in URLs."],
recap:["Requests have a method, URL, headers and body; responses have a status, headers and body.","2xx success, 4xx your error, 5xx their error.","Always set timeouts and check status codes.","Retry 5xx and 429 with backoff; don't retry other 4xx errors."],
qs:[
{q:"What does status code 404 mean?",o:["Server crashed","Not found","Unauthorized"],a:1,w:"The resource doesn't exist at that URL."},
{q:"Which method is normally used to create a new resource?",o:["GET","POST","DELETE"],a:1,w:"POST creates; GET reads."},
{q:"What does this print?",c:"from urllib.parse import urlencode\nprint(urlencode({\"q\": \"protein bar\", \"page\": 2}))",a:"q=protein+bar&page=2",p:1,w:"urlencode builds a query string, encoding the space."},
{q:"Which of these errors should a client usually retry?",o:["400 Bad Request","404 Not Found","503 Service Unavailable"],a:2,w:"5xx errors are often temporary."},
{q:"Which status code means 'Too Many Requests'? Type the number.",a:"429",w:"Slow down and retry later."},
{q:"What's the name for the retry strategy of waiting 1, 2, 4, 8 seconds? (two words)",a:["exponential backoff"],w:"The wait doubles after each failure."}
]});

DETAIL("Networking: addresses, ports and sockets", {
deeper:`<p>The internet is organized in <strong>layers</strong>, each relying on the one below: physical links (Wi-Fi, fibre) → IP (addressing and routing packets between networks) → TCP or UDP (delivering data between programs) → application protocols (HTTP, DNS, SMTP). Each layer can be swapped without the others noticing, which is why the same web page loads over Wi-Fi or 5G.</p>
<p>TCP starts with a three-way handshake (SYN, SYN-ACK, ACK), numbers every byte, and resends anything lost. <strong>TLS</strong> (the S in HTTPS) adds encryption on top, so data can't be read or altered in transit. A home router uses <strong>NAT</strong> to share one public IP address among all your devices, which is why your laptop's 192.168.x.x address isn't reachable directly from the internet.</p>
<p>A socket server handling one client at a time is simple but blocks everyone else. Real servers use threads, processes or async I/O (Level 5) to serve many clients at once. For most applications you'll use higher-level libraries; knowing sockets helps you understand what they do, and debug them when they don't.</p>`,
terms:[["IP address","A machine's numeric address on a network."],["DNS","The system translating domain names into IP addresses."],["port","A number identifying which program on a machine receives data."],["TCP / UDP","Reliable ordered connections / fast connectionless packets."],["socket","One endpoint of a network connection."],["client-server model","Clients send requests; servers listen and respond."]],
mistakes:["Sending str over a socket instead of bytes.","Assuming one recv() returns a whole message; data can arrive in pieces.","Binding a server to 0.0.0.0 without realizing it accepts connections from the whole network."],
recap:["Machines have IP addresses; programs have ports.","DNS maps names to addresses.","TCP is reliable and ordered; UDP is fast and unreliable.","Sockets send bytes; libraries build on them."],
qs:[
{q:"What does this print?",c:"from urllib.parse import urlparse\nu = urlparse(\"https://api.shop.com/v1/items?id=3\")\nprint(u.hostname, u.path, u.query)",a:"api.shop.com /v1/items id=3",p:1,w:"urlparse splits a URL into its parts."},
{q:"What does this print?",c:"import ipaddress\nprint(ipaddress.ip_address(\"192.168.0.10\").is_private)",a:"True",p:1,w:"192.168.x.x is a private range."},
{q:"Which protocol guarantees ordered, reliable delivery?",o:["UDP","TCP","DNS"],a:1,w:"TCP resends lost data and keeps order."},
{q:"What is the default port for HTTPS?",o:["80","443","22"],a:1,w:"HTTP uses 80, HTTPS 443, SSH 22."},
{q:"What address always means 'this machine'? Type the IPv4 address.",a:["127.0.0.1"],w:"Also known as localhost."},
{q:"What system translates domain names into IP addresses? Type its abbreviation.",a:["DNS"],w:"The Domain Name System."}
]});

DETAIL("Databases and SQL", {
deeper:`<p>Relational databases follow <strong>normalization</strong>: store each fact once. Customer names live in a customers table, and orders refer to customers by ID. That avoids contradictions (two different spellings of one name) and makes updates safe. JOINs reassemble the data when you query.</p>
<p><strong>Indexes</strong> make lookups fast, just as a book's index does: <code>CREATE INDEX idx_orders_customer ON orders(customer_id)</code>. Without one, finding a customer's orders scans every row (O(n)); with one, it's roughly O(log n). They cost extra space and slightly slower writes, so index the columns you search and join on.</p>
<p><strong>Transactions</strong> make groups of changes all-or-nothing, guaranteed by the ACID properties (Atomicity, Consistency, Isolation, Durability). Transferring money between two accounts must update both rows or neither. In sqlite3, <code>with con:</code> commits on success and rolls back on an exception. Other essentials: <code>LEFT JOIN</code> (keep rows with no match), <code>HAVING</code> (filter groups), <code>UNIQUE</code> and <code>FOREIGN KEY</code> constraints, and <code>EXPLAIN QUERY PLAN</code> to see whether an index is used.</p>`,
terms:[["table","Rows and columns of data with defined types."],["primary key","A column that uniquely identifies each row."],["foreign key","A column referring to another table's primary key."],["JOIN","Combining rows from tables using related columns."],["transaction","A group of changes that succeed or fail together."],["SQL injection","An attack where input is executed as SQL; prevented with placeholders."]],
mistakes:["Building SQL with f-strings from user input.","Forgetting to commit, so changes vanish.","Selecting everything into Python and filtering there instead of using WHERE."],
recap:["CREATE, INSERT, SELECT, UPDATE, DELETE are the core statements.","Always use ? placeholders.","JOIN combines tables; GROUP BY aggregates.","with con: commits or rolls back automatically."],
qs:[
{q:"What does this print?",c:"import sqlite3\nc = sqlite3.connect(\":memory:\")\nc.execute(\"CREATE TABLE t (n INTEGER)\")\nc.executemany(\"INSERT INTO t VALUES (?)\", [(5,), (2,), (9,)])\nprint(c.execute(\"SELECT MAX(n), COUNT(*) FROM t\").fetchone())",a:"(9, 3)",p:1,w:"Aggregates return one row as a tuple."},
{q:"What does this print?",c:"import sqlite3\nc = sqlite3.connect(\":memory:\")\nc.execute(\"CREATE TABLE s (store TEXT, amt REAL)\")\nc.executemany(\"INSERT INTO s VALUES (?, ?)\", [(\"A\", 10), (\"B\", 5), (\"A\", 7)])\nprint(c.execute(\"SELECT store, SUM(amt) FROM s GROUP BY store ORDER BY store\").fetchall())",a:"[('A', 17.0), ('B', 5.0)]",p:1,w:"GROUP BY totals per store."},
{q:"How do you prevent SQL injection in sqlite3?",o:["Escape quotes by hand","Use ? placeholders with parameters","Use f-strings carefully"],a:1,w:"Parameters are never treated as SQL code."},
{q:"Which clause filters rows before grouping?",o:["WHERE","HAVING","ORDER BY"],a:0,w:"WHERE filters rows; HAVING filters groups."},
{q:"What is a column that uniquely identifies each row called? (two words)",a:["primary key"],w:"Often an INTEGER PRIMARY KEY id."},
{q:"What does the A in ACID stand for?",a:["atomicity"],w:"Atomicity: all of a transaction's changes happen, or none do."}
]});

DETAIL("Automating files and folders", {
deeper:`<p><code>pathlib</code> paths are objects with methods, which makes code read naturally and work the same on macOS, Linux and Windows. Useful extras: <code>p.with_suffix(".txt")</code>, <code>p.with_stem("new")</code>, <code>p.relative_to(base)</code>, <code>p.stat().st_size</code> and <code>.st_mtime</code> (modified time), <code>Path.home() / "Downloads"</code>, and <code>p.exists()</code> checks.</p>
<p>Automation scripts should be <strong>idempotent</strong> where possible: running them twice is harmless (folders created with <code>exist_ok=True</code>, files skipped if already moved). They should handle name collisions (two files called receipt.pdf), log what they do, and offer a dry run. For deleting, consider moving to a trash folder rather than unlinking.</p>
<p>To run scripts on a schedule on macOS, use <code>cron</code> (<code>crontab -e</code>) or launchd; Level 4's CLI lesson makes scripts easy to call. For watching folders and reacting to new files, the <code>watchdog</code> library is popular.</p>`,
terms:[["pathlib.Path","An object representing a file system path."],["glob","Matching file names with patterns like *.csv."],["dry run","Showing what would happen without doing it."],["logging","Recording program events with levels and timestamps."],["environment variable","A setting provided by the operating system to a program."]],
mistakes:["Running a destructive script on real files without a dry run.","Building paths with string + and / instead of pathlib.","Hard-coding secrets instead of reading environment variables."],
recap:["Path objects join with / and have name, stem, suffix and parent.","iterdir, glob and rglob find files.","Always dry-run destructive automation first.","Use logging for real scripts and environment variables for secrets."],
qs:[
{q:"What does this print?",c:"from pathlib import Path\np = Path(\"reports\") / \"2026\" / \"nov.csv\"\nprint(p.name, p.stem, p.suffix, p.parent.name)",a:"nov.csv nov .csv 2026",p:1,w:"Path objects expose each part."},
{q:"What does this print?",c:"from pathlib import Path\nprint(Path(\"photo.JPG\").with_suffix(\".png\"))",a:"photo.png",p:1,w:"with_suffix replaces the extension."},
{q:"Which method searches for files in all subfolders?",o:["glob","rglob","iterdir"],a:1,w:"rglob is recursive glob."},
{q:"Which logging level is more serious than WARNING?",o:["INFO","DEBUG","ERROR"],a:2,w:"DEBUG < INFO < WARNING < ERROR < CRITICAL."},
{q:"What's the term for showing what a script would do without doing it? (two words)",a:["dry run","dry-run"],w:"Always dry-run destructive automation."}
]});

DETAIL("Streams, binary files and file modes", {
deeper:`<p>Text mode does two things on top of binary: it <strong>decodes</strong> bytes into characters using an encoding, and it <strong>translates newlines</strong> (Windows files use <code>\\r\\n</code>; Python converts them to <code>\\n</code> when reading in text mode). Binary mode does neither, which is why images and archives must use it.</p>
<p>Shell redirection uses the standard streams: <code>python3 script.py &lt; input.txt</code> feeds a file to stdin, <code>&gt; out.txt</code> sends stdout to a file, <code>2&gt; errors.txt</code> sends stderr, and <code>|</code> pipes one program's stdout into another's stdin. Writing programs that read stdin and write stdout lets them combine with Unix tools like grep, sort and wc.</p>
<p>For large binary files, read in chunks: <code>while chunk := f.read(65536):</code>. The <code>struct</code> module decodes binary formats (packed integers and floats, as in image headers and network packets), and <code>io.BytesIO</code> is an in-memory binary file, the bytes equivalent of <code>StringIO</code>.</p>`,
terms:[["stream","A sequence of data read or written in order."],["stdin / stdout / stderr","The standard input, output and error streams."],["binary mode","Opening files as raw bytes, with \"b\" in the mode."],["bytearray","A mutable sequence of bytes."],["file position","Where the next read or write happens; see tell() and seek()."],["magic number","Bytes at the start of a file identifying its format."]],
mistakes:["Opening images or zip files in text mode.","Using mode \"w\" when \"x\" would protect an existing file.","Printing error messages to stdout, where they mix with real output."],
recap:["Every program has stdin, stdout and stderr.","Modes combine: r/w/a/x, t/b, and + for read-write.","Binary mode gives bytes; bytearray is mutable.","seek and tell move around a file."],
qs:[
{q:"What does this print?",c:"with open(\"m.txt\", \"w\") as f:\n    f.write(\"hello\")\nwith open(\"m.txt\") as f:\n    f.read(2)\n    print(f.tell(), f.read())",a:"2 llo",p:1,w:"After reading 2 characters the position is 2."},
{q:"What does this print?",c:"b = bytearray(b\"cat\")\nb[0] = ord(\"b\")\nprint(bytes(b))",a:"b'bat'",p:1,w:"bytearray is mutable; bytes is not."},
{q:"What does this print?",c:"import io\nbuf = io.BytesIO(b\"\\x89PNG\\r\\n\")\nprint(buf.read(4))",a:"b'\\x89PNG'",p:1,w:"BytesIO is an in-memory binary file."},
{q:"Which mode creates a file but fails if it already exists?",o:["\"w\"","\"a\"","\"x\""],a:2,w:"x raises FileExistsError for existing files."},
{q:"Where should error messages go?",o:["stdout","stderr","stdin"],a:1,w:"stderr keeps errors separate from normal output."},
{q:"Which method moves the file position back to the start? Type the call.",a:["seek(0)","f.seek(0)",".seek(0)"],w:"seek(0) rewinds."}
]});

DETAIL("Logging like a professional", {
deeper:`<p>Logging configuration usually lives in one place: <code>logging.basicConfig(...)</code> for simple apps, or <code>logging.config.dictConfig({...})</code> for real ones, often loaded from a file so operators can change levels without touching code. Frameworks like Django and FastAPI (via uvicorn) expose logging settings the same way.</p>
<p>Choose levels thoughtfully. DEBUG: detailed diagnostics, off in production. INFO: normal milestones ("order 1042 paid"). WARNING: something unexpected that the program handled ("retrying after timeout"). ERROR: an operation failed. CRITICAL: the program may not be able to continue. If everything is logged at ERROR, real errors get lost.</p>
<p>Context is what makes logs useful at scale: request IDs, user IDs and job IDs on every line let you follow one request across many services. Structured JSON logs, collected by tools like Datadog, Grafana Loki or the ELK stack, can be searched ("all errors for user 381 in the last hour") and turned into alerts.</p>`,
terms:[["logger","The named object your code calls to emit log records."],["handler","Decides where log records go: console, file, network."],["formatter","Decides how a log record looks."],["log level","The severity: DEBUG, INFO, WARNING, ERROR, CRITICAL."],["propagation","Records passing up to ancestor loggers' handlers."],["structured logging","Logging events as machine-readable data such as JSON."]],
mistakes:["Configuring logging inside libraries instead of the application.","Adding a new handler every time setup runs, duplicating every line.","Logging secrets or personal data."],
recap:["getLogger(__name__) in each module.","Handlers choose where; formatters choose how; levels choose what.","Names with dots form a hierarchy; records propagate upward.","log.exception() records the traceback."],
qs:[
{q:"What does this print?",c:"import logging, io\nbuf = io.StringIO()\nlog = logging.getLogger(\"q1\")\nlog.handlers[:] = [logging.StreamHandler(buf)]\nlog.propagate = False\nlog.setLevel(logging.WARNING)\nlog.info(\"a\"); log.warning(\"b\"); log.error(\"c\")\nprint(buf.getvalue().split())",a:"['b', 'c']",p:1,w:"INFO is below WARNING, so it's filtered out."},
{q:"What does this print?",c:"import logging\nlogging.getLogger(\"shop\")\nprint(logging.getLogger(\"shop.payments\").parent.name)",o:["root","shop","payments"],a:1,p:1,w:"Dots create a hierarchy: once a shop logger exists, shop.payments is its child."},
{q:"Which is the correct ascending order of log levels?",o:["INFO, DEBUG, WARNING, ERROR","DEBUG, INFO, WARNING, ERROR","WARNING, INFO, ERROR, DEBUG"],a:1,w:"DEBUG is least severe; CRITICAL most."},
{q:"Which logging method records the current exception's traceback? Type its name.",a:["exception","log.exception","logger.exception"],w:"Call it inside an except block."},
{q:"What type of logging writes each event as JSON with consistent fields? (one word)",a:["structured"],w:"Structured logs can be searched and graphed by tools."}
]});

DETAIL("Talking to the system: os, sys and subprocess", {
deeper:`<p><code>subprocess.run</code> waits for the program to finish. For long-running programs whose output you want to process as it arrives, <code>subprocess.Popen</code> gives you streams to read from while it runs. Exit codes are the contract between programs: 0 means success, anything else means failure, and scripts that call other scripts depend on that.</p>
<p>Signals are how the system talks to running programs: Ctrl+C sends SIGINT, which Python turns into <code>KeyboardInterrupt</code>; <code>kill</code> sends SIGTERM by default. Well-behaved long-running programs catch these to shut down cleanly (finish writing files, close connections).</p>
<p>Portability tip: avoid hard-coding <code>/</code> or assuming Unix commands exist; use pathlib, <code>shutil.which("git")</code> to find programs, and <code>sys.platform</code> checks where behaviour truly differs. <code>shlex.split("cmd 'with quotes'")</code> safely turns a command string into an argument list.</p>`,
terms:[["sys.argv","The list of command-line words; argv[0] is the script name."],["exit code","A number a program returns: 0 means success."],["os.environ","The environment variables, as a mapping."],["subprocess.run","Runs another program and waits for it."],["command injection","An attack where input becomes part of a shell command."],["shell=True","Runs a command through the shell; dangerous with outside input."]],
mistakes:["Using shell=True with user input.","Passing a command as one string instead of a list of arguments.","Treating os.environ values as numbers or booleans without converting them."],
recap:["sys covers the interpreter; os covers the operating system.","Read config from the environment, validate it, and fail fast.","subprocess.run([...], capture_output=True, text=True, check=True).","Never mix untrusted input with shell=True."],
qs:[
{q:"What does this print?",c:"import os\nos.environ[\"APP_PORT\"] = \"8080\"\nport = os.environ.get(\"APP_PORT\")\nprint(type(port).__name__, int(port) + 1)",a:"str 8081",p:1,w:"Environment variable values are always strings."},
{q:"What does this print?",c:"import shlex\nprint(shlex.split(\"convert 'my photo.jpg' out.png\"))",a:"['convert', 'my photo.jpg', 'out.png']",p:1,w:"shlex respects quotes when splitting."},
{q:"What does exit code 0 conventionally mean?",o:["Failure","Success","No output"],a:1,w:"0 means success; anything else signals an error."},
{q:"Why is subprocess.run(f\"rm {name}\", shell=True) dangerous?",o:["It's slow","A crafted name can inject extra shell commands","rm isn't allowed in Python"],a:1,w:"Command injection: the shell interprets the text."},
{q:"Which sys attribute holds the command-line arguments? Type it as sys.<name>.",a:["sys.argv","argv"],w:"argv[0] is the script name."}
]});

DETAIL("Working with images", {
deeper:`<p>Image formats differ in how they compress. <strong>JPEG</strong> is lossy (it discards detail you're unlikely to notice), great for photos and bad for text or sharp edges. <strong>PNG</strong> is lossless and supports transparency, good for screenshots and graphics. <strong>WebP</strong> and <strong>AVIF</strong> are modern formats offering smaller files. Re-saving a JPEG repeatedly loses quality each time.</p>
<p>Photos from phones store orientation in <strong>EXIF</strong> metadata rather than rotating the pixels, so images can appear sideways after processing; <code>ImageOps.exif_transpose(img)</code> fixes that. EXIF can also contain GPS location: strip metadata before sharing images publicly.</p>
<p>For per-pixel maths, convert to a NumPy array: <code>arr = numpy.array(img)</code> gives shape (height, width, 3), and whole-image operations like brightening (<code>arr * 1.2</code>) run thousands of times faster than putpixel loops. Libraries like OpenCV and scikit-image build on the same array idea for computer vision.</p>`,
terms:[["pixel","One dot of an image, with colour values."],["RGB","Red, green, blue channels, each 0–255."],["mode","How pixels are stored in Pillow: RGB, RGBA, L (grayscale)."],["aspect ratio","Width divided by height; keeping it avoids stretching."],["lossy / lossless","Compression that discards detail / keeps everything."],["EXIF","Metadata stored in photos, such as orientation, camera and GPS."]],
mistakes:["Resizing without keeping the aspect ratio, which stretches images.","Saving RGBA images as JPEG, which has no transparency (convert to RGB first).","Forgetting that thumbnail() modifies the image in place."],
recap:["Image.open, Image.new, save; the extension picks the format.","Pixels are (R, G, B); (0, 0) is the top-left.","resize, thumbnail, crop, rotate, convert and ImageDraw cover most edits.","Use NumPy arrays for whole-image maths."],
qs:[
{q:"What does this print?",c:"from PIL import Image\nimg = Image.new(\"RGB\", (4, 2), (255, 0, 0))\nprint(img.size, img.getpixel((3, 1)))",a:"(4, 2) (255, 0, 0)",p:1,w:"size is (width, height); every pixel is red."},
{q:"What does this print?",c:"from PIL import Image\nimg = Image.new(\"RGB\", (400, 200))\nimg.thumbnail((100, 100))\nprint(img.size)",a:"(100, 50)",p:1,w:"thumbnail keeps the aspect ratio and modifies in place."},
{q:"What does this print?",c:"from PIL import Image\nprint(Image.new(\"RGB\", (1, 1), (255, 255, 255)).convert(\"L\").getpixel((0, 0)))",a:"255",p:1,w:"White is 255 in grayscale."},
{q:"Which format is lossless and supports transparency?",o:["JPEG","PNG","Both"],a:1,w:"PNG is lossless with an alpha channel; JPEG is lossy and has none."},
{q:"Where is the coordinate (0, 0) in a Pillow image?",o:["Bottom-left","Top-left","Center"],a:1,w:"y increases downward."},
{q:"What is the metadata in photos that stores orientation and sometimes GPS location called?",a:["EXIF","exif"],w:"Strip it before sharing images publicly."}
]});

DETAIL("Command-line tools", {
deeper:`<p>Good command-line tools follow conventions users already know: <code>-h</code>/<code>--help</code>, short flags with one dash and long ones with two, sensible defaults, quiet success (print results, not chatter), errors on stderr, and a non-zero exit code on failure. argparse provides most of these automatically.</p>
<p>Subcommands (like <code>git commit</code> and <code>git push</code>) come from <code>parser.add_subparsers()</code>; each subcommand gets its own parser. <code>nargs="+"</code> accepts one or more values (several file names), <code>type=pathlib.Path</code> converts arguments to paths, and <code>parser.error("message")</code> prints a usage error and exits with code 2.</p>
<p>Designing <code>main(argv=None)</code> and returning an exit code makes your CLI testable: tests call <code>main(["--top", "3"])</code> directly and check the result, without spawning a process. Once installed as a package with an entry point (Level 5), your tool becomes a real command anywhere in Terminal.</p>`,
terms:[["command-line interface (CLI)","A program controlled by typed commands and arguments."],["argument parser","Code that reads and validates command-line arguments."],["positional argument","A required argument identified by its position."],["option / flag","An optional argument starting with - or --."],["exit code","A number returned to the shell: 0 means success."],["subcommand","A command within a command, like git commit."]],
mistakes:["Hard-coding values that should be arguments.","Forgetting type=int, so numbers arrive as strings.","Printing errors to stdout and exiting with code 0 anyway."],
recap:["sys.argv is the raw list; argparse builds real interfaces.","add_argument: positional, --options, type, default, choices, action=\"store_true\".","--help is generated automatically.","main(argv) + raise SystemExit(main()) is the standard structure."],
qs:[
{q:"What does this print?",c:"import argparse\np = argparse.ArgumentParser()\np.add_argument(\"name\")\np.add_argument(\"--times\", type=int, default=1)\na = p.parse_args([\"Ana\", \"--times\", \"3\"])\nprint(a.name * a.times)",a:"AnaAnaAna",p:1,w:"type=int converts the option to a number."},
{q:"What does this print?",c:"import argparse\np = argparse.ArgumentParser()\np.add_argument(\"-v\", \"--verbose\", action=\"store_true\")\nprint(p.parse_args([]).verbose, p.parse_args([\"-v\"]).verbose)",a:"False True",p:1,w:"store_true makes an on/off switch."},
{q:"What does this print?",c:"import argparse\np = argparse.ArgumentParser()\np.add_argument(\"--max-items\", type=int, default=5)\nprint(p.parse_args([]).max_items)",a:"5",p:1,w:"Dashes in option names become underscores in attribute names."},
{q:"Which argparse setting restricts an option to specific values?",o:["choices=","limit=","only="],a:0,w:"choices=[...] rejects anything else."},
{q:"Which flag shows help for a well-behaved CLI?",o:["-?","--help","/help"],a:1,w:"argparse adds -h and --help automatically."},
{q:"What exit code means success? Type the number.",a:"0",w:"Non-zero exit codes signal errors."}
]});

DETAIL("Desktop apps with tkinter", {
deeper:`<p>The <strong>main loop</strong> is the heart of every GUI: it waits for events, dispatches them to callbacks, then redraws. Because there's one loop on one thread, any slow callback freezes the whole window. Long work belongs in a background thread (updating the GUI only via <code>root.after</code>) or should be split into small steps scheduled with <code>after</code>.</p>
<p>A clean GUI design separates the <strong>model</strong> (your data and rules, like the plate calculation), the <strong>view</strong> (widgets) and the <strong>controller</strong> (callbacks connecting them). That way the logic can be tested without opening a window, and the interface can change without touching the logic.</p>
<p>Use <code>ttk</code> widgets for a native look, <code>grid</code> with <code>sticky="ew"</code> and <code>columnconfigure(weight=1)</code> for layouts that resize well, and dialogs from <code>tkinter.messagebox</code> and <code>tkinter.filedialog</code>. For a polished modern look, libraries like CustomTkinter build on tkinter, while PySide6 (Qt) is the professional choice for complex desktop apps.</p>`,
terms:[["GUI","Graphical user interface: windows, buttons, menus."],["widget","A GUI element such as Button, Label or Entry."],["event-driven programming","Code that reacts to events like clicks and key presses."],["callback","A function called when an event happens."],["main loop","The loop that waits for events and dispatches them."],["geometry manager","pack, grid or place: positions widgets."]],
mistakes:["Running slow work inside a callback, freezing the window.","Mixing pack and grid in the same container.","Writing command=calculate() instead of command=calculate, which calls it immediately."],
recap:["GUIs are event-driven: build widgets, then call mainloop().","Buttons call callbacks with command=; bind connects other events.","grid is the most flexible layout manager.","StringVar and friends with trace_add react to changes."],
qs:[
{q:"What does mainloop() do?",o:["Runs your code once","Waits for events and calls callbacks until the window closes","Draws the window and exits"],a:1,w:"It's the event loop."},
{q:"What's wrong with Button(root, text=\"Go\", command=start())?",o:["Nothing","start is called immediately and its result is used as the command","Buttons can't have commands"],a:1,w:"Pass the function itself: command=start."},
{q:"Which geometry manager places widgets in rows and columns?",o:["pack","grid","place"],a:1,w:"grid(row=, column=)."},
{q:"What is a function that runs when an event happens called?",a:["callback","a callback","event handler","handler"],w:"Callbacks connect events to your code."},
{q:"Which tkinter variable type holds text that widgets display and update automatically?",a:["StringVar","tk.StringVar","tkinter.StringVar"],w:"Others include IntVar, DoubleVar and BooleanVar."}
]});

DETAIL("Programming with AI assistants", {
deeper:`<p>Large language models generate code by predicting likely text, based on patterns in the code and writing they learned from. That's why their output is usually plausible and often right, but not verified: a model can produce a function call that "looks like" a real API but doesn't exist, or code that handles the common case and misses an edge case. Verification is your job.</p>
<p>Context is the biggest lever. Compare "write a function to parse dates" with "write <code>parse_shift(text: str) -&gt; datetime</code> for strings like '11/29 9:30 PM'; assume the current year; raise ValueError on bad input; here are three examples and our project's error-handling style". The second gets far better results. Asking the assistant to write tests first, or to list edge cases before coding, also improves quality.</p>
<p>For learning, assistants work best as tutors: ask them to explain an error, to give a hint rather than the answer, to quiz you, or to review <em>your</em> code. The skills this course builds (reading code, testing, debugging, judging design) are exactly what makes someone effective with AI tools, rather than dependent on them.</p>`,
terms:[["large language model (LLM)","An AI model that generates text, including code, from patterns it learned."],["hallucination","Confident output that is false, like a nonexistent function."],["prompt","The instructions and context you give an AI model."],["agent","An AI tool that can take actions such as running commands or editing files."],["human-in-the-loop","A person reviewing and approving the AI's work before it takes effect."]],
mistakes:["Running AI-generated code you haven't read.","Installing packages an assistant mentions without checking they exist and are legitimate.","Pasting secrets or private customer data into AI tools."],
recap:["Give clear requirements and context.","Read, test and verify every suggestion against official docs.","You're accountable for code you commit.","While learning, try it yourself first, then compare."],
qs:[
{q:"An assistant suggests import fastjsonvalidatorpro. What should you do first?",o:["pip install it right away","Verify the package exists and is reputable on PyPI and in docs","Ask the assistant if it's sure"],a:1,w:"Hallucinated or malicious look-alike packages are a real risk."},
{q:"Who is accountable for AI-generated code you commit?",o:["The AI provider","You (and your reviewers)","Nobody"],a:1,w:"Human accountability is retained."},
{q:"Which prompt is likely to give better code?",o:["\"Write a date parser\"","\"Write parse_shift(text) for strings like '11/29 9:30 PM', raising ValueError on bad input, with tests\""],a:1,w:"Specific requirements and examples improve results."},
{q:"What's the term for an AI confidently producing something false, like a nonexistent function?",a:["hallucination","a hallucination","hallucinating"],w:"Always verify against documentation."},
{q:"What is the general term for the text instructions and context you give an AI model?",a:["prompt","a prompt","the prompt"],w:"Better prompts carry clearer requirements and context."}
]});

DETAIL("Level project: sales report tool", {
deeper:`<p>This project is an <strong>ETL pipeline</strong>: Extract (read the CSV), Transform (validate, clean, aggregate) and Load (store in SQLite, then output a report). Data engineers build these at huge scale with tools like Airflow, dbt and Spark, but the shape is the same as your 60 lines.</p>
<p>Notice the validation strategy: bad rows are skipped, not fatal. A production version would also <strong>count and report</strong> rejected rows ("2 rows skipped: line 7 invalid date, line 8 invalid qty"), because silently dropping data hides problems in upstream systems.</p>
<p>Making the CSV text a parameter of <code>main</code> (instead of reading a file inside it) is a testability choice called <strong>dependency injection</strong>: the function receives its inputs rather than fetching them, so tests can pass sample data. You'll see this idea again in the architecture lesson in Level 7.</p>`,
terms:[["ETL","Extract, Transform, Load: the standard data pipeline shape."],["data validation","Rejecting or fixing bad records before using them."],["aggregation","Summarizing many rows into totals, counts or averages."],["dependency injection","Passing a function its inputs rather than having it fetch them."]],
mistakes:["Crashing on one invalid row instead of skipping and reporting it.","Filtering the month with string tricks that break on bad dates.","Formatting money with str() instead of :.2f."],
recap:["Extract, transform, load, report.","Validate each row; skip and report bad ones.","Let SQL do grouping and totals.","Inject inputs to make the tool testable."],
qs:[
{q:"What does this print?",c:"from datetime import date\nok = []\nfor d in [\"2026-11-02\", \"2026-11-31\", \"nope\"]:\n    try:\n        ok.append(date.fromisoformat(d).day)\n    except ValueError:\n        pass\nprint(ok)",a:"[2]",p:1,w:"November 31 and 'nope' aren't valid dates."},
{q:"What does this print?",c:"print(\"2026-11-15\"[:7])",a:"2026-11",p:1,w:"ISO dates make month filtering a simple prefix."},
{q:"What does ETL stand for?",o:["Extract, Transform, Load","Edit, Test, Launch","Encode, Transfer, Log"],a:0,w:"The standard data pipeline shape."},
{q:"Why pass the CSV text into main() instead of reading a file inside it?",o:["It's faster","So tests can supply sample data","CSV files can't be read in functions"],a:1,w:"Injecting inputs makes code testable."},
{q:"What does this print?",c:"total = 133.4699\nprint(f\"TOTAL: ${total:.2f}\")",a:"TOTAL: $133.47",p:1,w:".2f rounds to cents for display."}
]});
