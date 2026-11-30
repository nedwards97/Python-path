ADD(4, "Git and GitHub",
{t:"Collaboration: branches, code review and CI",m:25,
b:`<p>Professional software is built by teams, and the process around the code matters as much as the code itself.</p>
<h3>Branching strategies</h3>
<ul><li><strong>Trunk-based development:</strong> everyone merges small changes into <code>main</code> at least daily, hidden behind <strong>feature flags</strong> (settings that switch unfinished features off) until they're ready. Fewer painful merges; needs good automated tests.</li><li><strong>Feature branching:</strong> each feature lives on its own branch and merges through a pull request when done. Simple and common, but long-lived branches drift and conflict.</li><li><strong>Release branches:</strong> a branch per version (<code>release/2.3</code>) that only receives fixes, used when several versions must be supported at once.</li></ul>
<h3>Merge, rebase and cherry-pick</h3>
<p><code>git merge</code> joins histories with a merge commit. <code>git rebase main</code> replays your branch's commits on top of the latest main, giving a straight, readable history. Never rebase commits others have already pulled; it rewrites history. <code>git cherry-pick &lt;commit&gt;</code> copies one specific commit to another branch, such as a bug fix needed on a release branch. <code>git revert</code> undoes a commit by adding a new one, which is safe on shared branches.</p>
<h3>Pull requests and code review</h3>
<ul><li>Keep PRs small and focused. Describe <em>what</em> changed and <em>why</em>, how you tested it, and link the issue it closes.</li><li>As a reviewer: check correctness, edge cases, tests, readability and security. Comment on the code, never the person; explain why; separate "must fix" from "suggestion".</li><li>As an author: respond to every comment, don't take it personally, and push fixes as new commits so reviewers can see what changed.</li><li>A PR is <strong>merge-ready</strong> when it's reviewed, CI passes, conflicts are resolved and docs are updated.</li></ul>
<h3>Continuous integration (CI)</h3>
<p>CI runs your linters and tests automatically on every push and PR, on a clean machine, so "works on my laptop" problems are caught before merging. On GitHub this is <strong>GitHub Actions</strong>: a YAML file in <code>.github/workflows/</code>. <strong>Continuous delivery/deployment (CD)</strong> goes further and ships passing code automatically.</p>
<h3>Issues, risks and decisions</h3>
<p>Track work in issues with clear acceptance criteria. Surface risks, assumptions, blockers and dependencies early, to the right audience: a manager needs impact and options; an engineer needs technical detail. Record significant choices in short <strong>decision records</strong>: the context, options considered, the decision, and its consequences, so future teammates understand why things are the way they are.</p>`,
mac:`<ol><li>In one of your GitHub repos, create <code>.github/workflows/tests.yml</code>:<pre>name: tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install pytest ruff
      - run: ruff check .
      - run: pytest</pre></li><li>Push it and watch the run under the repo's "Actions" tab. Break a test on a new branch, open a pull request, and see the red ✗ block it.</li><li>Practise <code>git rebase main</code> on a feature branch, and <code>git revert</code> on a bad commit.</li><li>Add a branch protection rule on <code>main</code> requiring the tests check to pass before merging.</li></ol>`}
);

ADD(4, "CSV: spreadsheets in code",
{t:"XML and configuration files",m:25,
b:`<h3>XML</h3>
<p>XML is an older, verbose data format still used for RSS feeds, Office files (a .docx is zipped XML), SVG images, Android layouts, banking and government systems. Data lives in nested <strong>elements</strong> with optional <strong>attributes</strong>:</p>
<pre>&lt;catalog&gt;
  &lt;product sku="A1" stock="40"&gt;
    &lt;name&gt;USB-C cable&lt;/name&gt;
    &lt;price currency="USD"&gt;9.99&lt;/price&gt;
  &lt;/product&gt;
&lt;/catalog&gt;</pre>
<p>Python's <code>xml.etree.ElementTree</code> (imported as <code>ET</code>) parses it into a tree:</p>
<ul><li><code>root = ET.fromstring(text)</code> (or <code>ET.parse(path).getroot()</code>)</li><li><code>el.tag</code>, <code>el.attrib</code> (a dict), <code>el.get("sku")</code>, <code>el.text</code></li><li><code>el.find("name")</code> (first child), <code>el.findall("product")</code> (all children), <code>root.iter("price")</code> (every descendant), and simple paths like <code>root.findall("./product/price")</code></li><li>Build or modify: <code>ET.Element</code>, <code>ET.SubElement(parent, "tag", attr="v")</code>, set <code>.text</code>, then <code>ET.tostring(root, encoding="unicode")</code>.</li></ul>
<p><strong>Namespaces</strong> (<code>xmlns="..."</code>) prefix tags to avoid name clashes; ElementTree shows them as <code>{uri}tag</code>. A <strong>schema</strong> (XSD) defines which elements are allowed. Security: for XML from untrusted sources, use the <code>defusedxml</code> package, which blocks attacks hidden in malicious XML.</p>
<h3>Choosing a format</h3>
<table><tr><td>CSV</td><td>flat tables; spreadsheets</td></tr><tr><td>JSON</td><td>nested data; web APIs; the default today</td></tr><tr><td>XML</td><td>documents, legacy and enterprise systems, mixed text and markup</td></tr><tr><td>INI / TOML</td><td>human-edited configuration</td></tr></table>
<h3>Configuration files</h3>
<p>Settings like ports, file paths and feature switches belong in config files rather than code. <code>configparser</code> reads INI files: <code>[sections]</code> of <code>key = value</code> lines. Values are strings, so use <code>getint</code>, <code>getfloat</code> and <code>getboolean</code> (which understands yes/no, true/false, on/off, 1/0), with <code>fallback=</code> for defaults. A <code>[DEFAULT]</code> section supplies values to every section.</p>
<p><strong>TOML</strong> is the modern format (it's what <code>pyproject.toml</code> uses) and has real types: numbers, booleans, dates, lists. Read it with the standard library's <code>tomllib.loads(text)</code> (Python 3.11+). Secrets still belong in environment variables, not config files in Git.</p>`,
ex:R`import xml.etree.ElementTree as ET
import configparser, tomllib

xml_text = """<catalog>
  <product sku="A1" stock="40"><name>USB-C cable</name><price currency="USD">9.99</price></product>
  <product sku="B2" stock="3"><name>Charger</name><price currency="USD">24.50</price></product>
</catalog>"""
root = ET.fromstring(xml_text)
for p in root.findall("product"):
    print(p.get("sku"), p.find("name").text, float(p.find("price").text), int(p.attrib["stock"]))
new = ET.SubElement(root, "product", sku="C3", stock="12")
ET.SubElement(new, "name").text = "Case"
print(len(root), [e.tag for e in root.iter()][:5])

ini = configparser.ConfigParser()
ini.read_string("""
[DEFAULT]
debug = no
[server]
port = 8080
debug = yes
[db]
path = store.db
""")
print(ini.getint("server", "port"), ini.getboolean("server", "debug"), ini.getboolean("db", "debug"), ini.get("db", "timeout", fallback="30"))

cfg = tomllib.loads('name = "tracker"\nversion = 2\nbeta = true\nlifts = ["squat", "bench"]')
print(cfg, type(cfg["version"]))`,
task:`<ol><li><code>parse_catalog(xml_text)</code>: return a list of dicts <code>{"sku": str, "name": str, "price": float, "stock": int}</code>, one per <code>&lt;product&gt;</code>, in document order.</li><li><code>low_stock_xml(xml_text, limit)</code>: return a new XML string <code>&lt;reorder&gt;</code> containing an <code>&lt;item sku="..."&gt;name&lt;/item&gt;</code> for each product with stock below limit, using <code>ET.Element</code>/<code>SubElement</code> and <code>ET.tostring(..., encoding="unicode")</code>.</li><li><code>server_settings(ini_text)</code>: read the <code>[server]</code> section and return <code>{"host": str (default "127.0.0.1"), "port": int, "debug": bool (default False), "workers": int (default 2)}</code>.</li></ol>`,
st:R`import xml.etree.ElementTree as ET
import configparser

def parse_catalog(xml_text):
    pass

def low_stock_xml(xml_text, limit):
    pass

def server_settings(ini_text):
    pass
`,
ck:R`pc = g["parse_catalog"]; ls = g["low_stock_xml"]; ss = g["server_settings"]
X = '<catalog><product sku="A1" stock="40"><name>USB-C cable</name><price>9.99</price></product><product sku="B2" stock="3"><name>Charger</name><price>24.50</price></product><product sku="C3" stock="0"><name>Case</name><price>15</price></product></catalog>'
assert pc(X) == [{"sku": "A1", "name": "USB-C cable", "price": 9.99, "stock": 40}, {"sku": "B2", "name": "Charger", "price": 24.5, "stock": 3}, {"sku": "C3", "name": "Case", "price": 15.0, "stock": 0}], f"parse_catalog gave {pc(X)}"
assert ls(X, 5) == '<reorder><item sku="B2">Charger</item><item sku="C3">Case</item></reorder>', f"low_stock_xml gave {ls(X, 5)!r}"
assert ls(X, 0) == '<reorder />', "With nothing to reorder, ET produces <reorder />"
assert ss("[server]\nport = 9000\ndebug = on\n") == {"host": "127.0.0.1", "port": 9000, "debug": True, "workers": 2}, "server_settings should apply defaults and types"
assert ss("[server]\nhost = 0.0.0.0\nport = 80\nworkers = 8\n") == {"host": "0.0.0.0", "port": 80, "debug": False, "workers": 8}, "server_settings is wrong"`,
h:`low_stock_xml: out = ET.Element("reorder"); for each product with int(p.get("stock")) < limit: item = ET.SubElement(out, "item", sku=p.get("sku")); item.text = p.find("name").text. server_settings: s = cp["server"]; s.getint("workers", fallback=2) etc.`,
s:R`import xml.etree.ElementTree as ET
import configparser

def parse_catalog(xml_text):
    root = ET.fromstring(xml_text)
    return [{"sku": p.get("sku"), "name": p.find("name").text,
             "price": float(p.find("price").text), "stock": int(p.get("stock"))}
            for p in root.findall("product")]

def low_stock_xml(xml_text, limit):
    out = ET.Element("reorder")
    for p in ET.fromstring(xml_text).findall("product"):
        if int(p.get("stock")) < limit:
            item = ET.SubElement(out, "item", sku=p.get("sku"))
            item.text = p.find("name").text
    return ET.tostring(out, encoding="unicode")

def server_settings(ini_text):
    cp = configparser.ConfigParser()
    cp.read_string(ini_text)
    s = cp["server"]
    return {"host": s.get("host", fallback="127.0.0.1"), "port": s.getint("port"),
            "debug": s.getboolean("debug", fallback=False), "workers": s.getint("workers", fallback=2)}`},
{t:"Saving Python objects: pickle and shelve",m:18,
b:`<p>JSON can only store basic types. To save <em>any</em> Python object (sets, tuples, datetimes, your own class instances) exactly as it is, Python offers <strong>serialization</strong> with <code>pickle</code>.</p>
<ul><li><code>pickle.dumps(obj)</code> → bytes; <code>pickle.loads(data)</code> → the object back.</li><li><code>pickle.dump(obj, f)</code> / <code>pickle.load(f)</code> work with files opened in <strong>binary</strong> mode (<code>"wb"</code> / <code>"rb"</code>).</li><li>Class instances need their class to be importable when loading. Functions and classes are saved by name, not by code. Open files, network connections and locks can't be pickled.</li></ul>
<h3>The big warning</h3>
<p><strong>Never unpickle data from a source you don't trust.</strong> A malicious pickle can run any code on your machine the moment it's loaded. Use pickle only for your own program's private data (caches, saved game state, machine-learning models you trained). For anything exchanged with other systems or users, use JSON.</p>
<p>Pickles are Python-only, and can break between versions of your code if classes change. They're for persistence, not long-term archives.</p>
<h3>shelve: a persistent dictionary</h3>
<p><code>shelve.open("data")</code> gives a dict-like object stored on disk: keys are strings, values are anything picklable. It's handy for simple local storage without a database. Use it with <code>with</code>, so it's closed and saved properly. The <code>flag</code> argument controls access: <code>"c"</code> (the default: read/write, creating if needed), <code>"r"</code> read-only, <code>"w"</code> read/write existing, <code>"n"</code> always start empty. One subtlety: changing a mutable value in place (<code>db["list"].append(x)</code>) isn't saved unless you reassign it (<code>db["list"] = lst</code>) or open with <code>writeback=True</code>.</p>`,
ex:R`import pickle, shelve
from datetime import date

state = {"user": "nigel", "tags": {"push", "legs"}, "since": date(2026, 1, 5), "last": ("squat", [(225, 5)])}
data = pickle.dumps(state)
print(type(data).__name__, len(data), "bytes")
print(pickle.loads(data))

with open("state.pkl", "wb") as f:
    pickle.dump(state, f)
with open("state.pkl", "rb") as f:
    print(pickle.load(f)["since"])

with shelve.open("scores") as db:
    db["nigel"] = [120, 135]
    lst = db["nigel"]; lst.append(150); db["nigel"] = lst     # reassign to save
with shelve.open("scores", flag="r") as db:
    print(dict(db))`,
task:`<ol><li><code>save(obj, path)</code> and <code>load(path)</code> using pickle with binary files.</li><li><code>class Leaderboard</code>, backed by a shelve file: <code>Leaderboard(path)</code>; <code>add(name, score)</code> appends to that name's score list (remember to reassign); <code>best(name)</code> returns the highest score or None; <code>top(n)</code> returns <code>[(name, best_score), ...]</code> highest first. Each method opens the shelf with <code>with shelve.open(...)</code> so data persists between Leaderboard objects.</li></ol>`,
st:R`import pickle, shelve

def save(obj, path):
    pass

def load(path):
    pass

class Leaderboard:
    pass
`,
ck:R`import os, glob, datetime
sv = g["save"]; ld = g["load"]; LB = g["Leaderboard"]
obj = {"set": {1, 2}, "tuple": (1, "a"), "when": datetime.date(2026, 11, 29), "nested": [{"x": None}]}
sv(obj, "check_obj.pkl")
assert ld("check_obj.pkl") == obj, "save then load should give back an equal object"
assert open("check_obj.pkl", "rb").read(1) == b"\x80", "Use pickle with binary mode"
for f in glob.glob("check_lb*"): os.remove(f)
a = LB("check_lb"); a.add("ana", 120); a.add("ben", 90); a.add("ana", 150)
b = LB("check_lb")
assert b.best("ana") == 150 and b.best("zed") is None, "best() should persist across Leaderboard objects"
b.add("ben", 160)
assert LB("check_lb").top(2) == [("ben", 160), ("ana", 150)], f"top(2) is wrong: {LB('check_lb').top(2)}"`,
h:`add: with shelve.open(self.path) as db: scores = db.get(name, []); scores.append(score); db[name] = scores. top: sorted(((k, max(v)) for k, v in db.items()), key=lambda kv: -kv[1])[:n].`,
s:R`import pickle, shelve

def save(obj, path):
    with open(path, "wb") as f:
        pickle.dump(obj, f)

def load(path):
    with open(path, "rb") as f:
        return pickle.load(f)

class Leaderboard:
    def __init__(self, path):
        self.path = path

    def add(self, name, score):
        with shelve.open(self.path) as db:
            scores = db.get(name, [])
            scores.append(score)
            db[name] = scores

    def best(self, name):
        with shelve.open(self.path) as db:
            return max(db[name]) if name in db else None

    def top(self, n):
        with shelve.open(self.path) as db:
            bests = [(k, max(v)) for k, v in db.items()]
        return sorted(bests, key=lambda kv: -kv[1])[:n]`}
);

ADD(4, "Web APIs and HTTP",
{t:"Networking: addresses, ports and sockets",m:28,
b:`<h3>How machines find each other</h3>
<ul><li><strong>IP address:</strong> a machine's number on a network. IPv4 looks like <code>192.168.1.20</code>; IPv6 like <code>2001:db8::1</code>. Addresses such as 10.x.x.x, 172.16–31.x.x and 192.168.x.x are <strong>private</strong> (home and office networks); <code>127.0.0.1</code> (<code>localhost</code>) always means "this machine".</li><li><strong>Domain names</strong> (<code>api.github.com</code>) are human-friendly names that <strong>DNS</strong> translates into IP addresses.</li><li><strong>Port:</strong> a number from 0 to 65535 identifying which program on the machine should receive the data. Common ones: 80 (HTTP), 443 (HTTPS), 22 (SSH), 5432 (PostgreSQL), 8000 (development servers).</li></ul>
<h3>Protocols</h3>
<p><strong>TCP</strong> is <em>connection-oriented</em>: it sets up a connection, delivers every byte in order, and resends anything lost. The web, email and databases use it. <strong>UDP</strong> is <em>connectionless</em>: individual packets with no delivery guarantee, but lower delay. Games, video calls and DNS use it. Higher-level protocols such as HTTP run on top. HTTP/1.1 sends requests one at a time per connection, HTTP/2 multiplexes many over one connection, and HTTP/3 runs over UDP (QUIC) for speed.</p>
<h3>URI vs URL</h3>
<p>A <strong>URI</strong> identifies a resource; a <strong>URL</strong> is a URI that also says how to reach it: <code>scheme://host:port/path?query#fragment</code>, as in <code>https://shop.example.com:8443/orders?id=7#top</code>. <code>urllib.parse</code> splits and builds them.</p>
<h3>Sockets</h3>
<p>A <strong>socket</strong> is one endpoint of a network connection, and everything (web browsers, servers, requests) is built on them. In the <strong>client-server model</strong>, a server binds to a port and listens; clients connect, send requests and read responses:</p>
<pre>import socket
# server (run first)
with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
    srv.bind(("127.0.0.1", 5050)); srv.listen()
    conn, addr = srv.accept()
    with conn:
        data = conn.recv(1024)          # bytes, not str
        conn.sendall(data.upper())

# client (in another terminal)
with socket.create_connection(("127.0.0.1", 5050)) as c:
    c.sendall("hello".encode())
    print(c.recv(1024).decode())</pre>
<p>Sockets send <strong>bytes</strong>, so you encode and decode text. You choose how messages are framed (where one ends): a newline, or a length prefix. That's why we usually use higher-level libraries (<code>requests</code>, <code>httpx</code>, web frameworks) built on top. The standard library also includes <code>urllib.request</code> (a basic HTTP client), <code>http.server</code> and <code>http.client</code>.</p>
<p>This page runs inside a browser, which doesn't allow raw sockets, so the socket code is a Mac mission. The address and URL tools below work here.</p>`,
ex:R`from urllib.parse import urlparse, parse_qs, urlunparse, quote
import ipaddress

u = urlparse("https://shop.example.com:8443/orders/list?id=7&sort=new#top")
print(u.scheme, u.hostname, u.port, u.path, parse_qs(u.query), u.fragment)
print(quote("protein bars & shakes"))
print(urlunparse(("https", "api.example.com", "/v1/items", "", "page=2", "")))

for ip in ["192.168.1.20", "8.8.8.8", "127.0.0.1", "10.0.0.5", "2001:db8::1"]:
    a = ipaddress.ip_address(ip)
    print(f"{ip:15} v{a.version} private={a.is_private} loopback={a.is_loopback}")
net = ipaddress.ip_network("192.168.1.0/24")
print(net.num_addresses, ipaddress.ip_address("192.168.1.77") in net)`,
task:`<ol><li><code>describe_url(url)</code>: return a dict with <code>scheme</code>, <code>host</code> (lowercase), <code>port</code> (the explicit port, or 443 for https and 80 for http if none is given), <code>path</code> (<code>"/"</code> if empty), and <code>params</code>: the query as a dict of single values (first value wins).</li><li><code>classify_ip(text)</code>: return <code>"loopback"</code>, <code>"private"</code> or <code>"public"</code> (check loopback first) for a valid IPv4 or IPv6 address, or <code>"invalid"</code> if it can't be parsed. Use <code>ipaddress</code>.</li><li><code>same_network(ip1, ip2, prefix)</code>: True if both IPv4 addresses are inside the same network of the given prefix length, e.g. <code>same_network("10.0.5.9", "10.0.7.1", 16)</code> → True.</li></ol>`,
st:R`from urllib.parse import urlparse, parse_qs
import ipaddress

def describe_url(url):
    pass

def classify_ip(text):
    pass

def same_network(ip1, ip2, prefix):
    pass
`,
ck:R`du = g["describe_url"]; ci = g["classify_ip"]; sn = g["same_network"]
assert du("https://Shop.Example.com/orders?id=7&id=8&sort=new") == {"scheme": "https", "host": "shop.example.com", "port": 443, "path": "/orders", "params": {"id": "7", "sort": "new"}}, f"Got {du('https://Shop.Example.com/orders?id=7&id=8&sort=new')}"
assert du("http://localhost:8000") == {"scheme": "http", "host": "localhost", "port": 8000, "path": "/", "params": {}}, f"Got {du('http://localhost:8000')}"
assert du("http://example.com")["port"] == 80, "http defaults to port 80"
assert [ci(x) for x in ("127.0.0.1", "192.168.0.3", "8.8.8.8", "::1", "fd00::5", "999.1.1.1", "hello")] == ["loopback", "private", "public", "loopback", "private", "invalid", "invalid"], "classify_ip is wrong"
assert sn("10.0.5.9", "10.0.7.1", 16) and not sn("10.0.5.9", "10.0.7.1", 24) and sn("192.168.1.2", "192.168.1.250", 24), "same_network is wrong"`,
h:`port = u.port or {"https": 443, "http": 80}.get(u.scheme). params = {k: v[0] for k, v in parse_qs(u.query).items()}. same_network: ipaddress.ip_network(f"{ip1}/{prefix}", strict=False) contains ipaddress.ip_address(ip2).`,
s:R`from urllib.parse import urlparse, parse_qs
import ipaddress

def describe_url(url):
    u = urlparse(url)
    return {
        "scheme": u.scheme,
        "host": (u.hostname or "").lower(),
        "port": u.port or {"https": 443, "http": 80}.get(u.scheme),
        "path": u.path or "/",
        "params": {k: v[0] for k, v in parse_qs(u.query).items()},
    }

def classify_ip(text):
    try:
        a = ipaddress.ip_address(text)
    except ValueError:
        return "invalid"
    if a.is_loopback:
        return "loopback"
    return "private" if a.is_private else "public"

def same_network(ip1, ip2, prefix):
    net = ipaddress.ip_network(f"{ip1}/{prefix}", strict=False)
    return ipaddress.ip_address(ip2) in net`,
mac:`<ol><li>Save the socket server above as <code>server.py</code> and the client as <code>client.py</code>. Run the server in one Terminal tab, then the client in another.</li><li>Upgrade the server to loop forever, handling each client, and to reply with a line count and the reversed text.</li><li>Run <code>python3 -m http.server 8000</code> in any folder and open <code>http://localhost:8000</code> in your browser: a one-line web server.</li><li>Fetch a page with only the standard library: <code>urllib.request.urlopen("https://example.com", timeout=10).read()[:200]</code>.</li></ol>`}
);

ADD(4, "Automating files and folders",
{t:"Streams, binary files and file modes",m:22,
b:`<h3>Streams</h3>
<p>A <strong>stream</strong> is a flow of data you read from or write to in order. Every program starts with three: <code>sys.stdin</code> (input, the keyboard by default), <code>sys.stdout</code> (normal output, where print goes) and <code>sys.stderr</code> (error messages). Keeping errors on stderr means that when output is redirected to a file (<code>python3 report.py &gt; out.txt</code>), errors still show on screen. <code>print("oops", file=sys.stderr)</code> writes there. An open file is also a stream, with a current <strong>position</strong>.</p>
<h3>All the modes</h3>
<table>
<tr><td><code>r</code> / <code>w</code> / <code>a</code></td><td>read / write (truncates) / append</td></tr>
<tr><td><code>x</code></td><td>create a new file; <code>FileExistsError</code> if it exists. Safe "don't overwrite" writing.</td></tr>
<tr><td><code>t</code> / <code>b</code></td><td>text (the default: str, with encoding) / binary (bytes, no encoding)</td></tr>
<tr><td><code>+</code></td><td>read <em>and</em> write: <code>r+</code> (file must exist), <code>w+</code> (truncates), <code>a+</code></td></tr>
</table>
<h3>Reading tools</h3>
<p><code>f.read()</code> (everything, or <code>f.read(n)</code> for n characters/bytes), <code>f.readline()</code> (one line, <code>""</code> at the end of the file), <code>f.readlines()</code> (a list of all lines), iterating <code>for line in f</code>. <code>f.tell()</code> gives the current position and <code>f.seek(0)</code> jumps back to the start.</p>
<h3>Binary data</h3>
<p>Images, audio, PDFs and zip files are <strong>binary</strong>: open them with <code>"rb"</code> / <code>"wb"</code>, and you get <code>bytes</code>. <code>bytes</code> is immutable; <code>bytearray</code> is the mutable version, useful for building or editing data in place, and <code>f.readinto(buffer)</code> fills an existing bytearray. Many formats begin with a fixed signature, a "magic number": PNG files start with <code>89 50 4E 47</code>, PDFs with <code>%PDF</code>. That's how programs identify a file regardless of its extension. <code>pathlib</code> has shortcuts: <code>p.read_bytes()</code>, <code>p.write_bytes()</code>.</p>
<h3>Common file errors</h3>
<p><code>FileNotFoundError</code>, <code>FileExistsError</code>, <code>IsADirectoryError</code>, <code>PermissionError</code> (all subclasses of <code>OSError</code>, which carries an <code>errno</code> code), and <code>UnicodeDecodeError</code> when a binary file is opened in text mode.</p>`,
ex:R`import sys
from pathlib import Path

print("normal output")
print("a warning", file=sys.stderr)

with open("notes.txt", "w") as f:
    f.write("line one\nline two\nline three\n")
with open("notes.txt") as f:
    print(repr(f.readline()), f.tell())
    print(f.readlines())
    f.seek(0)
    print(f.read(4))

try:
    with open("notes.txt", "x") as f:
        f.write("never")
except FileExistsError as e:
    print("refused:", e.errno, type(e).__mro__[1].__name__)

data = bytearray(b"\x89PNG\r\n\x1a\n")
data += bytes([0, 0, 0, 13])
Path("tiny.png").write_bytes(data)
raw = Path("tiny.png").read_bytes()
print(raw[:4], raw[:4].hex(" "), len(raw))
buf = bytearray(4)
with open("tiny.png", "rb") as f:
    f.readinto(buf)
print(buf)`,
task:`<ol><li><code>detect_type(path)</code>: read only the first 8 bytes in binary mode and return <code>"png"</code> (starts with <code>b"\\x89PNG"</code>), <code>"jpeg"</code> (<code>b"\\xff\\xd8\\xff"</code>), <code>"pdf"</code> (<code>b"%PDF"</code>), <code>"zip"</code> (<code>b"PK\\x03\\x04"</code>) or <code>"unknown"</code>.</li><li><code>create_once(path, text)</code>: write the text using mode <code>"x"</code>; return True if it was created, False if the file already existed (don't overwrite it).</li><li><code>tail(path, n)</code>: return the last n lines of a text file as a list without their newline characters.</li><li><code>xor_bytes(data, key)</code>: return a new <code>bytes</code> where each byte is XORed (<code>^</code>) with the key byte (an int 0–255), built with a <code>bytearray</code>. Applying it twice gives back the original.</li></ol>`,
st:R`def detect_type(path):
    pass

def create_once(path, text):
    pass

def tail(path, n):
    pass

def xor_bytes(data, key):
    pass
`,
ck:R`import os
dt = g["detect_type"]; co = g["create_once"]; tl = g["tail"]; xb = g["xor_bytes"]
for name, head, want in (("c.png", b"\x89PNG\r\n\x1a\n", "png"), ("c.jpg", b"\xff\xd8\xff\xe0abcd", "jpeg"), ("c.pdf", b"%PDF-1.7", "pdf"), ("c.docx", b"PK\x03\x04xx", "zip"), ("c.bin", b"hello", "unknown")):
    open(name, "wb").write(head + b"\x00" * 50)
    assert dt(name) == want, f"detect_type should say {want} for a file starting {head[:4]!r}"
if os.path.exists("c_once.txt"): os.remove("c_once.txt")
assert co("c_once.txt", "first") is True and co("c_once.txt", "second") is False, "create_once should create once, then return False"
assert open("c_once.txt").read() == "first", "The existing file must not be overwritten"
assert '"x"' in src.replace("'", '"'), "Use mode x"
open("c_lines.txt", "w").write("a\nb\nc\nd\n")
assert tl("c_lines.txt", 2) == ["c", "d"] and tl("c_lines.txt", 10) == ["a", "b", "c", "d"], "tail is wrong"
enc = xb(b"Squat 225", 42)
assert isinstance(enc, bytes) and enc != b"Squat 225" and xb(enc, 42) == b"Squat 225", "xor_bytes should return bytes and undo itself"
assert "bytearray" in src, "Build the result with a bytearray"`,
h:`detect_type: with open(path, "rb") as f: head = f.read(8); then head.startswith(...). create_once: try: with open(path, "x") ... return True; except FileExistsError: return False. xor: out = bytearray(len(data)); for i, b in enumerate(data): out[i] = b ^ key; return bytes(out).`,
s:R`SIGNATURES = [(b"\x89PNG", "png"), (b"\xff\xd8\xff", "jpeg"), (b"%PDF", "pdf"), (b"PK\x03\x04", "zip")]

def detect_type(path):
    with open(path, "rb") as f:
        head = f.read(8)
    for sig, name in SIGNATURES:
        if head.startswith(sig):
            return name
    return "unknown"

def create_once(path, text):
    try:
        with open(path, "x", encoding="utf-8") as f:
            f.write(text)
        return True
    except FileExistsError:
        return False

def tail(path, n):
    with open(path, encoding="utf-8") as f:
        lines = f.read().splitlines()
    return lines[-n:]

def xor_bytes(data, key):
    out = bytearray(len(data))
    for i, b in enumerate(data):
        out[i] = b ^ key
    return bytes(out)`},
{t:"Logging like a professional",m:22,
b:`<p>In production, nobody watches your program's printed output. <strong>Logs</strong> are the permanent record of what it did, and they're how you diagnose problems after the fact.</p>
<h3>The pieces of the logging module</h3>
<ul><li><strong>Loggers</strong> are what your code calls: <code>log = logging.getLogger(__name__)</code>, then <code>log.info(...)</code>. Using <code>__name__</code> names each logger after its module.</li><li><strong>Levels</strong> rank importance: DEBUG (10) &lt; INFO (20) &lt; WARNING (30) &lt; ERROR (40) &lt; CRITICAL (50). A logger set to WARNING ignores DEBUG and INFO.</li><li><strong>Handlers</strong> decide where records go: <code>StreamHandler</code> (the console), <code>FileHandler</code>, <code>RotatingFileHandler</code> (starts a new file at a size limit), email, network and more. Handlers have their own levels too.</li><li><strong>Formatters</strong> decide how a record looks: <code>"%(asctime)s %(levelname)s %(name)s: %(message)s"</code>. Each <strong>LogRecord</strong> carries attributes like <code>levelname</code>, <code>name</code>, <code>lineno</code>, <code>funcName</code> and <code>created</code>.</li></ul>
<h3>The logger hierarchy</h3>
<p>Logger names form a tree by dots: <code>"shop.payments"</code> is a child of <code>"shop"</code>, which is a child of the <strong>root</strong> logger. Records <strong>propagate</strong> up to their ancestors' handlers, so you configure handlers once near the top and every module's logger uses them. Set <code>propagate = False</code> to stop that.</p>
<h3>Good practice</h3>
<ul><li>Libraries should only create loggers; the application decides where logs go (configure once, at startup).</li><li>Pass values as arguments, <code>log.info("sold %s units", n)</code>, rather than f-strings: formatting only happens if the message is actually emitted.</li><li>Use <code>log.exception("charge failed")</code> inside an except block to include the full traceback.</li><li>Never log passwords, tokens or full card numbers.</li><li><strong>Structured logging</strong> writes each event as JSON with consistent fields (request ID, user ID), so log tools can search and graph them. The <code>structlog</code> library is the popular choice; the exercise builds a JSON formatter by hand.</li></ul>`,
ex:R`import logging, io, json

stream = io.StringIO()
handler = logging.StreamHandler(stream)
handler.setFormatter(logging.Formatter("%(levelname)-8s %(name)s:%(lineno)d %(message)s"))

app = logging.getLogger("shop")
app.setLevel(logging.DEBUG)
app.handlers[:] = [handler]
app.propagate = False

payments = logging.getLogger("shop.payments")      # child: no handler of its own
payments.debug("connecting to %s", "card network")
payments.info("charged $%.2f", 49.99)
app.warning("stock low for %s", "A1")
try:
    1 / 0
except ZeroDivisionError:
    payments.exception("refund calculation failed")
handler.setLevel(logging.WARNING)
app.info("this INFO is now filtered by the handler")
print(stream.getvalue())`,
task:`<ol><li>Write a class <code>JsonFormatter(logging.Formatter)</code> whose <code>format(self, record)</code> returns a JSON string with keys <code>level</code> (levelname), <code>logger</code> (name), <code>message</code> (<code>record.getMessage()</code>), plus every key from a <code>context</code> dict if the record has one (pass it with <code>extra={"context": {...}}</code>). Use <code>json.dumps(..., sort_keys=True)</code>.</li><li>Write <code>setup_logger(name, stream, level)</code> that returns a logger with exactly one StreamHandler writing to <code>stream</code>, using JsonFormatter, set to <code>level</code>, with <code>propagate = False</code>. Calling it twice for the same name must not add a second handler.</li></ol>`,
st:R`import logging, json, io

class JsonFormatter(logging.Formatter):
    pass

def setup_logger(name, stream, level):
    pass

buf = io.StringIO()
log = setup_logger("tracker", buf, logging.INFO)
log.info("workout saved", extra={"context": {"user": "nigel", "sets": 5}})
log.debug("hidden")
print(buf.getvalue())
`,
ck:R`import logging, io, json
JF = g["JsonFormatter"]; su = g["setup_logger"]
assert issubclass(JF, logging.Formatter), "JsonFormatter should inherit from logging.Formatter"
buf = io.StringIO()
log = su("check.app", buf, logging.INFO)
log = su("check.app", buf, logging.INFO)
assert len(log.handlers) == 1 and log.propagate is False, "Exactly one handler, and propagate = False"
log.info("saved %d sets", 5, extra={"context": {"user": "nigel", "rid": "r1"}})
log.debug("should not appear")
child = logging.getLogger("check.app.db"); child.warning("slow query")
lines = [json.loads(l) for l in buf.getvalue().strip().splitlines()]
assert lines[0] == {"level": "INFO", "logger": "check.app", "message": "saved 5 sets", "user": "nigel", "rid": "r1"}, f"First record is wrong: {lines[0]}"
assert len(lines) == 2 and lines[1] == {"level": "WARNING", "logger": "check.app.db", "message": "slow query"}, "Child loggers should propagate to the parent's handler; DEBUG should be filtered"
assert buf.getvalue().splitlines()[0] == json.dumps(lines[0], sort_keys=True), "Use json.dumps with sort_keys=True"`,
h:`format: data = {"level": record.levelname, "logger": record.name, "message": record.getMessage()}; data.update(getattr(record, "context", {})). setup: log = logging.getLogger(name); if not log.handlers: add the handler.`,
s:R`import logging, json, io

class JsonFormatter(logging.Formatter):
    def format(self, record):
        data = {"level": record.levelname, "logger": record.name, "message": record.getMessage()}
        data.update(getattr(record, "context", {}))
        return json.dumps(data, sort_keys=True)

def setup_logger(name, stream, level):
    log = logging.getLogger(name)
    if not log.handlers:
        handler = logging.StreamHandler(stream)
        handler.setFormatter(JsonFormatter())
        log.addHandler(handler)
    log.setLevel(level)
    log.propagate = False
    return log

buf = io.StringIO()
log = setup_logger("tracker", buf, logging.INFO)
log.info("workout saved", extra={"context": {"user": "nigel", "sets": 5}})
log.debug("hidden")
print(buf.getvalue())`},
{t:"Talking to the system: os, sys and subprocess",m:22,
b:`<h3>sys: the interpreter</h3>
<p><code>sys.argv</code> (command-line words), <code>sys.exit(code)</code> (stop with an exit code: 0 = success), <code>sys.platform</code> (<code>"darwin"</code> on a Mac), <code>sys.version</code>, <code>sys.path</code>, and the three standard streams.</p>
<h3>os: the operating system</h3>
<ul><li><code>os.environ</code>: environment variables, a dict-like mapping. <code>os.environ.get("PORT", "8000")</code> reads one with a default; values are always strings.</li><li><code>os.getcwd()</code>, <code>os.chdir()</code>, <code>os.listdir()</code>, <code>os.makedirs(p, exist_ok=True)</code>, <code>os.remove()</code>, <code>os.rename()</code>, <code>os.walk(top)</code> (every folder below top, with its files).</li><li><code>os.path.join</code>, <code>exists</code>, <code>getsize</code>, <code>splitext</code>... (older equivalents of pathlib).</li><li><code>os.cpu_count()</code>, <code>os.getpid()</code>. The <code>platform</code> module describes the machine, and <code>time</code> offers <code>time.time()</code>, <code>time.sleep()</code> and <code>time.perf_counter()</code>.</li></ul>
<h3>The twelve-factor config pattern</h3>
<p>Professional apps read configuration from the environment: the same code runs on your laptop, in tests and in production, each with different variables. Convert and validate them once at startup, and fail fast with a clear message if a required one is missing.</p>
<h3>subprocess: running other programs</h3>
<p>Python can run any command-line program and capture its output:</p>
<pre>import subprocess
result = subprocess.run(["git", "status", "--short"], capture_output=True, text=True, check=True, timeout=30)
print(result.returncode, result.stdout)</pre>
<ul><li>Pass the command as a <strong>list</strong> of arguments. Each item goes to the program exactly as is, so filenames with spaces just work.</li><li><strong>Avoid <code>shell=True</code></strong> with any outside input: the text then goes through the shell, so a "filename" like <code>x; rm -rf ~</code> becomes a second command. This is command injection, the sibling of SQL injection. If you truly need shell features, quote values with <code>shlex.quote</code>.</li><li><code>check=True</code> raises <code>CalledProcessError</code> when the program fails; <code>timeout=</code> stops hung programs.</li></ul>
<p>Browsers can't start programs, so subprocess is a Mac mission; the os and sys parts work here.</p>`,
ex:R`import os, sys, platform, time

print(sys.platform, sys.version.split()[0], platform.system())
print(os.getcwd(), os.cpu_count() or "?", "CPUs")
os.environ["TRACKER_PORT"] = "9000"
print(os.environ.get("TRACKER_PORT"), os.environ.get("NOT_SET", "default"))
os.makedirs("demo/sub", exist_ok=True)
open("demo/sub/a.txt", "w").write("x")
for folder, subfolders, files in os.walk("demo"):
    print(folder, subfolders, files)
print(os.path.join("demo", "sub", "a.txt"), os.path.splitext("photo.jpeg"))
start = time.perf_counter(); time.sleep(0.01)
print(f"slept {time.perf_counter() - start:.3f}s")`,
task:`<ol><li><code>load_settings(environ)</code>: given a dict of environment variables, return <code>{"port": int (default 8000), "debug": bool, "database_url": str}</code>. <code>debug</code> is True only for <code>"1"</code>, <code>"true"</code>, <code>"yes"</code> or <code>"on"</code> (any case), default False. If <code>DATABASE_URL</code> is missing or blank, raise <code>RuntimeError</code> with a message mentioning <code>DATABASE_URL</code>. Read the keys <code>PORT</code>, <code>DEBUG</code>, <code>DATABASE_URL</code>.</li><li><code>convert_command(src, dst, quality)</code>: return the argument <strong>list</strong> you'd pass to <code>subprocess.run</code> to run <code>ffmpeg -i SRC -q:v QUALITY DST</code>. quality must be an int from 1 to 31, otherwise raise ValueError. File names with spaces or shell characters must stay single list items.</li><li><code>folder_size(path)</code>: total bytes of every file below path, using <code>os.walk</code> and <code>os.path.getsize</code>.</li></ol>`,
st:R`import os

def load_settings(environ):
    pass

def convert_command(src, dst, quality):
    pass

def folder_size(path):
    pass
`,
ck:R`import os
ls = g["load_settings"]; cc = g["convert_command"]; fs = g["folder_size"]
assert ls({"DATABASE_URL": "sqlite:///t.db"}) == {"port": 8000, "debug": False, "database_url": "sqlite:///t.db"}, "Defaults are wrong"
assert ls({"DATABASE_URL": "pg://x", "PORT": "5000", "DEBUG": "TRUE"}) == {"port": 5000, "debug": True, "database_url": "pg://x"}, "PORT and DEBUG should be converted"
assert ls({"DATABASE_URL": "x", "DEBUG": "nope"})["debug"] is False, "Unknown DEBUG values mean False"
for env in ({}, {"DATABASE_URL": "  "}):
    try:
        ls(env); raise AssertionError("A missing DATABASE_URL should raise RuntimeError")
    except RuntimeError as e:
        assert "DATABASE_URL" in str(e), "Mention DATABASE_URL in the error message"
assert cc("my clip.mov", "out; rm -rf ~.mp4", 5) == ["ffmpeg", "-i", "my clip.mov", "-q:v", "5", "out; rm -rf ~.mp4"], "convert_command should build a safe argument list"
for bad in (0, 32, "5", 2.5):
    try:
        cc("a", "b", bad); raise AssertionError(f"quality {bad!r} should raise ValueError")
    except ValueError: pass
os.makedirs("c_size/a/b", exist_ok=True)
open("c_size/x.bin", "wb").write(b"1" * 100); open("c_size/a/y.bin", "wb").write(b"1" * 50); open("c_size/a/b/z.bin", "wb").write(b"1" * 7)
assert fs("c_size") == 157, "folder_size should add up files at every depth"`,
h:`debug = environ.get("DEBUG", "").strip().lower() in {"1", "true", "yes", "on"}. quality check: type(quality) is int and 1 <= quality <= 31. folder_size: sum(os.path.getsize(os.path.join(folder, f)) for folder, _, files in os.walk(path) for f in files).`,
s:R`import os

TRUTHY = {"1", "true", "yes", "on"}

def load_settings(environ):
    url = environ.get("DATABASE_URL", "").strip()
    if not url:
        raise RuntimeError("DATABASE_URL must be set")
    return {
        "port": int(environ.get("PORT", "8000")),
        "debug": environ.get("DEBUG", "").strip().lower() in TRUTHY,
        "database_url": url,
    }

def convert_command(src, dst, quality):
    if type(quality) is not int or not 1 <= quality <= 31:
        raise ValueError("quality must be an int from 1 to 31")
    return ["ffmpeg", "-i", src, "-q:v", str(quality), dst]

def folder_size(path):
    return sum(os.path.getsize(os.path.join(folder, f)) for folder, _, files in os.walk(path) for f in files)`,
mac:`<ol><li>In python3 on your Mac: <code>import subprocess; r = subprocess.run(["ls", "-la"], capture_output=True, text=True); print(r.stdout)</code>.</li><li>Run <code>["git", "log", "--oneline", "-5"]</code> inside one of your repos and print the result.</li><li>Try <code>subprocess.run(["false"], check=True)</code> and catch the <code>CalledProcessError</code>.</li><li>Set a variable in Terminal (<code>export TRACKER_PORT=7000</code>), then read it from Python with <code>os.environ</code>.</li></ol>`},
{t:"Working with images",m:20,
b:`<p><strong>Pillow</strong> (imported as <code>PIL</code>) is the standard Python library for images: resizing photos, making thumbnails, cropping, rotating, converting formats, adding text, or building animated GIFs. It's one of the most popular third-party packages, and CS50's Python course uses it for its file I/O week.</p>
<h3>How images are stored</h3>
<p>A digital image is a grid of <strong>pixels</strong>. In <strong>RGB</strong> mode each pixel is three numbers from 0 to 255: red, green, blue. <code>(255, 0, 0)</code> is red, <code>(255, 255, 255)</code> white, <code>(0, 0, 0)</code> black. <strong>RGBA</strong> adds alpha (transparency); <strong>L</strong> is grayscale (one number per pixel). Coordinates start at (0, 0) in the <em>top-left</em> corner, with y increasing downward.</p>
<h3>Essentials</h3>
<table>
<tr><td><code>Image.open("p.jpg")</code>, <code>Image.new("RGB", (w, h), color)</code></td><td>load or create</td></tr>
<tr><td><code>img.size</code>, <code>img.mode</code>, <code>img.format</code></td><td>information</td></tr>
<tr><td><code>img.getpixel((x, y))</code>, <code>img.putpixel((x, y), c)</code></td><td>single pixels (slow for big jobs)</td></tr>
<tr><td><code>img.resize((w, h))</code>, <code>img.thumbnail((max_w, max_h))</code></td><td>resize; thumbnail keeps the aspect ratio and modifies in place</td></tr>
<tr><td><code>img.crop((left, top, right, bottom))</code>, <code>img.rotate(90, expand=True)</code>, <code>ImageOps.mirror(img)</code></td><td>edit</td></tr>
<tr><td><code>img.convert("L")</code></td><td>to grayscale (or other modes)</td></tr>
<tr><td><code>ImageDraw.Draw(img)</code> → <code>.rectangle</code>, <code>.ellipse</code>, <code>.line</code>, <code>.text</code></td><td>draw on it</td></tr>
<tr><td><code>img.save("out.png")</code>; <code>save(..., quality=85)</code> for JPEG</td><td>the extension picks the format</td></tr>
</table>
<p>For heavy numeric work, <code>numpy.array(img)</code> turns an image into an array of shape (height, width, 3), so whole-image maths becomes one operation (Level 6). This page can't display images, so the exercises check pixel values instead.</p>`,
ex:R`from PIL import Image, ImageDraw, ImageOps

img = Image.new("RGB", (200, 100), (255, 255, 255))
draw = ImageDraw.Draw(img)
draw.rectangle((10, 10, 90, 90), fill=(255, 212, 59))
draw.ellipse((110, 10, 190, 90), fill=(47, 106, 163))
print(img.size, img.mode, img.getpixel((50, 50)), img.getpixel((150, 50)), img.getpixel((5, 5)))

gray = img.convert("L")
print(gray.mode, gray.getpixel((50, 50)), gray.getpixel((150, 50)))
small = img.copy(); small.thumbnail((50, 50))
print("thumbnail:", small.size)
print("cropped:", img.crop((100, 0, 200, 100)).size, "mirrored left pixel:", ImageOps.mirror(img).getpixel((150, 50)))
img.save("badge.png")
print(Image.open("badge.png").format)`,
task:`<ol><li><code>checkerboard(size, cell)</code>: a new RGB image <code>size</code>×<code>size</code> pixels of black and white squares <code>cell</code> pixels wide, with the top-left square black.</li><li><code>brightness(img)</code>: the average grayscale value (0–255) of all pixels, rounded to 1 decimal. Convert to <code>"L"</code> and use <code>img.histogram()</code>, which returns 256 counts: how many pixels have value 0, 1, 2... 255.</li><li><code>fit_within(img, max_side)</code>: return a <strong>new</strong> image scaled so its longer side equals max_side, keeping the aspect ratio (round the other side to the nearest pixel). Don't modify the original.</li></ol>`,
st:R`from PIL import Image, ImageDraw

def checkerboard(size, cell):
    pass

def brightness(img):
    pass

def fit_within(img, max_side):
    pass
`,
ck:R`from PIL import Image
cb = g["checkerboard"]; br = g["brightness"]; fw = g["fit_within"]
b = cb(80, 20)
assert b.size == (80, 80) and b.mode == "RGB", "checkerboard(80, 20) should be an 80x80 RGB image"
assert b.getpixel((0, 0)) == (0, 0, 0) and b.getpixel((25, 5)) == (255, 255, 255) and b.getpixel((25, 25)) == (0, 0, 0) and b.getpixel((79, 0)) == (255, 255, 255), "Squares are in the wrong places"
assert br(b) == 127.5, f"An even checkerboard has brightness 127.5, got {br(b)}"
assert br(Image.new("RGB", (10, 10), (255, 255, 255))) == 255.0, "A white image has brightness 255.0"
orig = Image.new("RGB", (400, 300)); out = fw(orig, 100)
assert out.size == (100, 75) and orig.size == (400, 300), "fit_within(400x300, 100) should give 100x75 and leave the original alone"
assert fw(Image.new("RGB", (120, 200)), 50).size == (30, 50), "Portrait images scale by their height: 120x200 -> 30x50"`,
h:`checkerboard: for each square (row, col), black when (row + col) % 2 == 0; draw with ImageDraw rectangle((x, y, x + cell - 1, y + cell - 1)). brightness: hist = img.convert("L").histogram(); total = sum(v * count for v, count in enumerate(hist)); divide by sum(hist). fit_within: scale = max_side / max(w, h).`,
s:R`from PIL import Image, ImageDraw

def checkerboard(size, cell):
    img = Image.new("RGB", (size, size), (255, 255, 255))
    draw = ImageDraw.Draw(img)
    for row in range(0, size, cell):
        for col in range(0, size, cell):
            if (row // cell + col // cell) % 2 == 0:
                draw.rectangle((col, row, col + cell - 1, row + cell - 1), fill=(0, 0, 0))
    return img

def brightness(img):
    hist = img.convert("L").histogram()
    return round(sum(v * count for v, count in enumerate(hist)) / sum(hist), 1)

def fit_within(img, max_side):
    w, h = img.size
    scale = max_side / max(w, h)
    return img.resize((round(w * scale), round(h * scale)))`,
mac:`<p><code>pip install pillow</code>. Write <code>thumbs.py</code> that takes a folder of photos (copies!), and for each JPEG saves a 400-pixel thumbnail into a <code>thumbs/</code> subfolder, plus a grayscale version. Then build an animated GIF from a few images: <code>frames[0].save("anim.gif", save_all=True, append_images=frames[1:], duration=300, loop=0)</code>.</p>`}
);

ADD(4, "Command-line tools",
{t:"Desktop apps with tkinter",m:30,
b:`<p>Python ships with <strong>tkinter</strong>, a toolkit for desktop apps with windows, buttons and text boxes (a <strong>GUI</strong>, graphical user interface). It's included with the python.org installer for macOS, so it needs no install. Other toolkits include PyQt/PySide (professional desktop apps), Kivy and BeeWare (mobile), and Textual (rich terminal UIs).</p>
<h3>Event-driven programming</h3>
<p>Command-line programs run top to bottom. GUI programs are <strong>event-driven</strong>: you build the window, then call <code>root.mainloop()</code>, which waits for <strong>events</strong> (clicks, key presses, timers) and calls the functions, <strong>callbacks</strong>, that you connected to them. Never put long-running work in a callback: the window freezes until it finishes. Use <code>root.after(ms, func)</code> for timers.</p>
<h3>Widgets</h3>
<p>Every visible element is a <strong>widget</strong>: <code>Label</code> (text or image, not clickable), <code>Button</code> (clickable, with <code>command=callback</code>), <code>Entry</code> (one line of input), <code>Text</code> (multi-line), <code>Checkbutton</code>, <code>Radiobutton</code>, <code>Listbox</code>, <code>Scale</code> (slider), <code>Frame</code> (a container), <code>Canvas</code> (drawing), and themed versions in <code>tkinter.ttk</code>. Each widget has <strong>properties</strong> (<code>text</code>, <code>width</code>, <code>bg</code>, <code>state</code>) that you set when creating it or later with <code>widget.config(text="...")</code>.</p>
<h3>Layout managers</h3>
<p>Widgets appear only after you place them, with one geometry manager per container: <code>pack()</code> (stack them in order), <code>grid(row=, column=)</code> (a table, the most useful), or <code>place(x=, y=)</code> (exact positions, rarely a good idea).</p>
<h3>Observable variables and events</h3>
<p><code>StringVar</code>, <code>IntVar</code>, <code>DoubleVar</code> and <code>BooleanVar</code> hold values that widgets display and update automatically. <code>var.trace_add("write", callback)</code> adds an <strong>observer</strong> that runs whenever the value changes, like a live total that updates as you type. <code>widget.bind("&lt;Return&gt;", handler)</code> connects any event (keys, mouse buttons, focus) to a handler, which receives an event object with details such as <code>event.x</code>.</p>
<h3>A complete small app</h3>
<pre>import tkinter as tk
from tkinter import ttk, messagebox

root = tk.Tk()
root.title("Plate calculator")

target = tk.StringVar(value="225")
result = tk.StringVar()

def calculate(*_):
    try:
        per_side = (float(target.get()) - 45) / 2
    except ValueError:
        result.set("Enter a number")
        return
    plates, left = [], per_side
    for p in (45, 35, 25, 10, 5, 2.5):
        while left &gt;= p:
            plates.append(p); left -= p
    result.set(f"Each side: {plates}" if left == 0 else "Can't make that exactly")

ttk.Label(root, text="Target weight (lb):").grid(row=0, column=0, padx=8, pady=8)
entry = ttk.Entry(root, textvariable=target, width=8)
entry.grid(row=0, column=1)
ttk.Button(root, text="Calculate", command=calculate).grid(row=0, column=2, padx=8)
ttk.Label(root, textvariable=result).grid(row=1, column=0, columnspan=3, pady=8)
target.trace_add("write", calculate)      # observer: recalculates as you type
entry.bind("&lt;Escape&gt;", lambda e: target.set(""))
ttk.Button(root, text="About", command=lambda: messagebox.showinfo("About", "Python Path")).grid(row=2, column=2)
calculate()
root.mainloop()</pre>
<p>Browsers can't open desktop windows, so this lesson is done entirely on your Mac.</p>`,
mac:`<ol><li>Save the plate calculator above as <code>plates.py</code> and run <code>python3 plates.py</code>. (If you see an error about Tk, use the python.org installer, which includes it.)</li><li>Add a <code>Checkbutton</code> with a <code>BooleanVar</code> for "35 lb plates available" that changes which plates are used.</li><li>Rebuild your tip calculator from Level 4 as a GUI, with a live total using <code>trace_add</code>.</li><li>Add a <code>Listbox</code> history of the last five calculations and a "Clear" button.</li></ol>`},
{t:"Programming with AI assistants",m:22,
b:`<p>AI coding assistants (chat assistants like Claude, editor tools like GitHub Copilot, and agents that can run commands and edit files) are now part of everyday software work. Certification syllabi include them because using them well is a real skill, and using them badly causes real damage.</p>
<h3>What they're good at</h3>
<p>Explaining unfamiliar code and error messages; drafting boilerplate, tests and documentation; suggesting refactors; translating between languages; exploring a large codebase quickly; brainstorming approaches and edge cases.</p>
<h3>How they fail</h3>
<ul><li><strong>Confident mistakes:</strong> code that looks right but has logic bugs or misses edge cases.</li><li><strong>Hallucinated APIs:</strong> functions, parameters or whole packages that don't exist, or existed in an older version. Attackers even register packages under commonly hallucinated names, so verify every import before installing.</li><li><strong>Insecure patterns:</strong> SQL built with f-strings, <code>shell=True</code>, <code>eval</code>, disabled certificate checks, hard-coded secrets.</li><li><strong>Missing context:</strong> they don't know your project's conventions, constraints or data unless you tell them.</li></ul>
<h3>Using them well</h3>
<ol><li><strong>Give requirements and context:</strong> the goal, inputs and outputs, constraints, the relevant code, error messages, and what you've already tried.</li><li><strong>Ask for small pieces</strong> you can understand, rather than whole programs.</li><li><strong>Read every line</strong> before running it. If you can't explain it, you can't own it. Ask the assistant to explain it, then check that explanation against the official docs.</li><li><strong>Test it:</strong> run the code, write tests (or ask for them, and then check the tests actually test something), and try the edge cases yourself.</li><li><strong>Refine:</strong> give specific feedback ("this fails for an empty list") instead of starting over.</li></ol>
<h3>Responsibility</h3>
<ul><li><strong>You are accountable</strong> for code you commit, no matter who or what wrote it. Review AI code with at least the care you'd give a stranger's pull request, and more for anything security-related.</li><li><strong>Protect data:</strong> don't paste passwords, API keys, customer data or confidential code into tools your employer hasn't approved.</li><li><strong>Licensing and provenance:</strong> generated code can resemble licensed code; follow your organization's policy.</li><li><strong>Agents</strong> that run commands or change files should require your approval for anything destructive or irreversible.</li><li><strong>Learning:</strong> while you're learning, write it yourself first, then compare with the AI's version. Letting the assistant do the thinking skips the part that makes you a programmer.</li></ul>`,
task:`<p>The three functions below were written by an AI assistant for a store app. They run, and look plausible, but each has a real bug, and one is a security hole. Review them as you would a pull request and fix all three:</p><ol><li><code>average_rating(ratings)</code> should return the mean rounded to 1 decimal, or <code>None</code> for no ratings.</li><li><code>is_admin(user)</code> should be True only when the user's role is exactly <code>"admin"</code>.</li><li><code>find_orders(con, customer)</code> should return that customer's order ids, safely, for <em>any</em> customer name.</li></ol>`,
st:R`import sqlite3

# --- AI-generated code: review and fix ---
def average_rating(ratings):
    return round(sum(ratings) / len(ratings), 1)

def is_admin(user):
    return "admin" in user["role"]

def find_orders(con, customer):
    rows = con.execute(f"SELECT id FROM orders WHERE customer = '{customer}' ORDER BY id").fetchall()
    return [r[0] for r in rows]
`,
ck:R`import sqlite3
ar = g["average_rating"]; ia = g["is_admin"]; fo = g["find_orders"]
assert ar([5, 4, 4]) == 4.3 and ar([]) is None, "average_rating should handle an empty list"
assert ia({"role": "admin"}) is True and ia({"role": "nonadmin"}) is False and ia({"role": "administrator-trainee"}) is False and ia({"role": "Admin"}) is False, "is_admin should require the exact role 'admin'"
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE orders (id INTEGER, customer TEXT)")
con.executemany("INSERT INTO orders VALUES (?, ?)", [(1, "Ana"), (2, "O'Brien"), (3, "Ana"), (4, "Ben")])
assert fo(con, "Ana") == [1, 3], "find_orders('Ana') should be [1, 3]"
assert fo(con, "O'Brien") == [2], "Names with apostrophes must work"
assert fo(con, "x' OR '1'='1") == [], "SQL injection must not return other customers' orders"
assert "f\"SELECT" not in src and "f'SELECT" not in src, "Use a ? placeholder instead of an f-string"`,
h:`Return None when not ratings. Compare user["role"] == "admin". Use con.execute("SELECT id FROM orders WHERE customer = ? ORDER BY id", (customer,)).`,
s:R`import sqlite3

def average_rating(ratings):
    if not ratings:
        return None
    return round(sum(ratings) / len(ratings), 1)

def is_admin(user):
    return user.get("role") == "admin"

def find_orders(con, customer):
    rows = con.execute("SELECT id FROM orders WHERE customer = ? ORDER BY id", (customer,)).fetchall()
    return [r[0] for r in rows]`,
mac:`<p>Pick a small feature for one of your projects (for example, "export the workout summary to CSV"). Write it yourself first. Then ask an AI assistant for its version, giving it your requirements and existing code. Compare the two line by line, ask it to explain anything you don't understand, look up any function you haven't used in the official docs, and write tests that both versions must pass. Keep the better ideas, and note any mistakes the assistant made.</p>`}
);

MORE(4, {
predict:[
{c:'import xml.etree.ElementTree as ET\nr = ET.fromstring(\'<a><b x="1"/><b x="2"/></a>\')\nprint(len(r.findall("b")), r.find("b").get("x"))',a:"2 1",o:["2 1","1 2","2 2"],why:"findall gets both b elements; find gets the first."},
{c:'import configparser\nc = configparser.ConfigParser()\nc.read_string("[s]\\nflag = yes")\nprint(c.getboolean("s", "flag"))',a:"True",o:["True","yes","Error"],why:"getboolean understands yes/no, on/off, true/false and 1/0."},
{c:'print(b"AB"[0])',a:"65",o:["A","65","b'A'"],why:"Indexing bytes gives an int."},
{c:'from urllib.parse import urlparse\nprint(urlparse("https://x.com:8080/a?b=1").port)',a:"8080",o:["8080","443","None"],why:"The explicit port wins."},
{c:'import ipaddress\nprint(ipaddress.ip_address("10.1.2.3").is_private)',a:"True",o:["True","False","Error"],why:"10.x.x.x is a private range."}
],
bugs:[
{c:'import pickle\nwith open("d.pkl", "w") as f:\n    pickle.dump([1, 2], f)\nwith open("d.pkl", "rb") as f:\n    print(pickle.load(f))',o:"[1, 2]",tip:"Pickles are bytes. Open the file in binary write mode."},
{c:'import logging, sys\nlog = logging.getLogger("demo")\nlog.handlers[:] = [logging.StreamHandler(sys.stdout)]\nlog.setLevel(logging.WARNING)\nlog.info("hello")',o:"hello",tip:"The logger's level filters out INFO messages."}
]});
