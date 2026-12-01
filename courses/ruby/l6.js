/* generated from course-src/ruby/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Web services with Rack",
"blurb": "How Ruby web applications really work: the Rack contract every Ruby framework (Rails, Sinatra, Hanami) is built on, routing with pattern matching, reading query strings, headers and JSON bodies, middleware, JSON APIs with proper status codes, and escaping and secrets, ending with an order-management API tested entirely in memory.",
"lessons": [
{
"t": "How Ruby web apps work: Rack",
"m": 14,
"b": "<p>Every Ruby web framework (Rails, Sinatra, Hanami, Roda) sits on one tiny contract called <strong>Rack</strong>. A Rack app is any object with a <code>call(env)</code> method that returns a three-element array:</p>\n<pre><code>class HelloApp\n  def call(env)\n    [200, { \"content-type\" =&gt; \"text/plain\" }, [\"Hello, #{env[\"PATH_INFO\"]}\"]]\n  end\nend\n#   status    headers (lowercase names in Rack 3)   body: something that responds to each</code></pre>\n<ul><li><code>env</code> is a Hash describing the request: <code>\"REQUEST_METHOD\"</code> (<code>\"GET\"</code>), <code>\"PATH_INFO\"</code> (<code>\"/orders/7\"</code>), <code>\"QUERY_STRING\"</code> (<code>\"status=open\"</code>), headers as <code>\"HTTP_X_API_KEY\"</code>, and the body as an IO in <code>\"rack.input\"</code>.</li><li>A web server (Puma, the Rails default) turns real HTTP into <code>env</code>, calls your app, and writes the array back as HTTP. Your app never touches sockets.</li><li>Because an app is just an object with <code>call</code>, a lambda works too: <code>app = -&gt;(env) { [200, {}, [\"ok\"]] }</code>.</li><li>That also makes apps trivially testable: build an <code>env</code> hash, call the app, look at the array. This level does exactly that, with no gems or network.</li></ul>",
"ex": "require \"stringio\"\n\nclass HelloApp\n  def call(env)\n    name = env[\"PATH_INFO\"].delete_prefix(\"/\")\n    name = \"world\" if name.empty?\n    [200, { \"content-type\" => \"text/plain\" }, [\"Hello, #{name}!\"]]\n  end\nend\n\ndef env_for(method, path, body = \"\")\n  route, query = path.split(\"?\", 2)\n  { \"REQUEST_METHOD\" => method, \"PATH_INFO\" => route, \"QUERY_STRING\" => query.to_s,\n    \"rack.input\" => StringIO.new(body) }\nend\n\napp = HelloApp.new\nstatus, headers, body = app.call(env_for(\"GET\", \"/Nigel\"))\nputs status, headers[\"content-type\"], body.join\nputs app.call(env_for(\"GET\", \"/\")).last.join\nping = ->(env) { [204, {}, []] }\nputs ping.call(env_for(\"HEAD\", \"/ping\")).first",
"task": "<p>Write a Rack app class <code>StatusApp</code> whose <code>call(env)</code> returns <code>200</code>, a <code>content-type</code> of <code>text/plain</code>, and the body <code>\"#{method} #{path} ok\"</code>. Using the starter's <code>env_for</code>, call it for <code>GET /health</code> and <code>POST /orders</code>, printing <code>status body</code> for each: <code>200 GET /health ok</code> and <code>200 POST /orders ok</code>. Then print the content type: <code>text/plain</code>.</p>",
"st": "require \"stringio\"\n\ndef env_for(method, path, body = \"\")\n  route, query = path.split(\"?\", 2)\n  { \"REQUEST_METHOD\" => method, \"PATH_INFO\" => route, \"QUERY_STRING\" => query.to_s,\n    \"rack.input\" => StringIO.new(body) }\nend",
"ck": "assert(/def\\s+call\\s*\\(\\s*env\\s*\\)/.test(code), \"Define call(env).\");\nassert(/REQUEST_METHOD/.test(code) && /PATH_INFO/.test(code), \"Read REQUEST_METHOD and PATH_INFO from env.\");\nassert(out.trim() === \"200 GET /health ok\\n200 POST /orders ok\\ntext/plain\", \"Check the three lines.\");",
"h": "[200, { \"content-type\" => \"text/plain\" }, [\"#{env[\"REQUEST_METHOD\"]} #{env[\"PATH_INFO\"]} ok\"]]",
"s": "require \"stringio\"\n\ndef env_for(method, path, body = \"\")\n  route, query = path.split(\"?\", 2)\n  { \"REQUEST_METHOD\" => method, \"PATH_INFO\" => route, \"QUERY_STRING\" => query.to_s,\n    \"rack.input\" => StringIO.new(body) }\nend\n\nclass StatusApp\n  def call(env)\n    [200, { \"content-type\" => \"text/plain\" }, [\"#{env[\"REQUEST_METHOD\"]} #{env[\"PATH_INFO\"]} ok\"]]\n  end\nend\n\napp = StatusApp.new\nheaders = nil\n[[\"GET\", \"/health\"], [\"POST\", \"/orders\"]].each do |method, path|\n  status, headers, body = app.call(env_for(method, path))\n  puts \"#{status} #{body.join}\"\nend\nputs headers[\"content-type\"]",
"deeper": "<p>This is the same idea as Go's <code>http.Handler</code> and PHP's request/response objects: the framework is a function from request to response. Rails's router, controllers and middleware stack are all Rack apps calling Rack apps; <code>Rails.application.call(env)</code> literally exists.</p>\n<p>The body is anything that responds to <code>each</code> and yields strings, so a server can stream a large response chunk by chunk instead of building one giant string.</p>",
"terms": [
[
"Rack",
"The interface between Ruby web servers and applications."
],
[
"env",
"The Hash describing one request."
],
[
"Rack response",
"[status, headers, body]."
],
[
"Puma",
"The default Ruby web server for Rails."
]
],
"mistakes": [
"Returning a String body instead of something with each (an Array of strings).",
"Uppercase header names (Rack 3 wants lowercase).",
"Treating env as anything other than plain data."
],
"recap": [
"App = object with call(env).",
"Return [status, headers, body].",
"env[\"REQUEST_METHOD\"], env[\"PATH_INFO\"].",
"Servers translate HTTP to env and back."
],
"qs": [
{
"q": "What must a Rack app's call method return?",
"w": "The Rack contract.",
"o": [
"[status, headers, body]",
"A String of HTML",
"An HTTP socket"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The body is an array of strings.",
"p": 1,
"c": "app = ->(env) { [201, {}, [\"made \", env[\"PATH_INFO\"]]] }\nputs app.call({ \"PATH_INFO\" => \"/x\" }).last.join",
"a": "made /x"
},
{
"q": "What's printed?",
"w": "Destructuring the response.",
"p": 1,
"c": "app = ->(env) { [404, {}, []] }\nstatus, _headers, body = app.call({})\nputs \"#{status} #{body.size}\"",
"a": "404 0"
},
{
"q": "Which env key holds the URL path?",
"w": "QUERY_STRING holds what follows \"?\".",
"a": "PATH_INFO"
},
{
"q": "Which env key holds the HTTP method?",
"w": "GET, POST, ...",
"a": "REQUEST_METHOD"
},
{
"q": "Why can a lambda be a Rack app?",
"w": "Duck typing.",
"o": [
"It responds to call, which is all Rack requires",
"Rack converts lambdas to classes",
"Only in Sinatra"
],
"a": 0
}
],
"exOut": "200\ntext/plain\nHello, Nigel!\nHello, world!\n204"
},
{
"t": "Routing requests",
"m": 14,
"b": "<p>A router maps method + path to code. Ruby's pattern matching (Level 4) makes a small one very readable:</p>\n<pre><code>def call(env)\n  segments = env[\"PATH_INFO\"].delete_prefix(\"/\").split(\"/\")\n  case [env[\"REQUEST_METHOD\"], segments]\n  in [\"GET\", [\"zones\"]]                then list_zones\n  in [\"GET\", [\"zones\", zone, \"fee\"]]   then fee(zone)          # zone binds the segment\n  in [_, [\"zones\", *]]                 then [405, {}, [\"method not allowed\"]]\n  else                                      [404, {}, [\"not found\"]]\n  end\nend</code></pre>\n<ul><li>Order matters: the first matching pattern wins, so put specific routes before catch-alls.</li><li>404 means \"no such resource\"; 405 means \"the path exists but not with this method\".</li><li>Bigger apps register routes in a table (<code>get \"/zones/:zone/fee\" do ... end</code> in Sinatra, <code>config/routes.rb</code> in Rails). The idea is the same.</li><li>Validate path parameters: a segment is just a string from the URL.</li></ul>",
"ex": "require \"json\"\n\nFEES = { \"east\" => 299, \"west\" => 499 }\n\nclass ZoneApp\n  def call(env)\n    segments = env[\"PATH_INFO\"].delete_prefix(\"/\").split(\"/\")\n    case [env[\"REQUEST_METHOD\"], segments]\n    in [\"GET\", [\"zones\"]] then json(200, FEES.keys)\n    in [\"GET\", [\"zones\", zone, \"fee\"]] if FEES.key?(zone) then json(200, { zone:, fee: FEES[zone] })\n    in [\"GET\", [\"zones\", zone, \"fee\"]] then json(404, { error: \"unknown zone \\\"#{zone}\\\"\" })\n    in [_, [\"zones\", *]] then json(405, { error: \"method not allowed\" })\n    else json(404, { error: \"not found\" })\n    end\n  end\n\n  private\n\n  def json(status, data) = [status, { \"content-type\" => \"application/json\" }, [JSON.generate(data)]]\nend\n\napp = ZoneApp.new\n[[\"GET\", \"/zones\"], [\"GET\", \"/zones/west/fee\"], [\"GET\", \"/zones/mars/fee\"], [\"DELETE\", \"/zones\"], [\"GET\", \"/nope\"]].each do |method, path|\n  status, _, body = app.call({ \"REQUEST_METHOD\" => method, \"PATH_INFO\" => path })\n  puts \"#{method} #{path} -> #{status} #{body.join}\"\nend",
"task": "<p>Write <code>ZoneRouter</code> for the four zones <code>north, east, south, west</code> with fees <code>399, 299, 0, 499</code>. Use <code>case [method, segments]</code> with <code>in</code> patterns. <code>GET /zones</code> returns the zone names as JSON, <code>GET /zones/:zone/fee</code> returns <code>{\"zone\":..,\"fee\":..}</code> or 404 <code>{\"error\":\"unknown zone \\\"mars\\\"\"}</code>, and any other method on <code>/zones</code> is 405 with an empty body. Print <code>METHOD PATH -&gt; STATUS BODY</code> (trimming the trailing space when the body is empty):</p>\n<pre><code>GET /zones -&gt; 200 [\"north\",\"east\",\"south\",\"west\"]\nGET /zones/east/fee -&gt; 200 {\"zone\":\"east\",\"fee\":299}\nGET /zones/mars/fee -&gt; 404 {\"error\":\"unknown zone \\\"mars\\\"\"}\nPOST /zones -&gt; 405</code></pre>",
"st": "require \"json\"\n\nFEES = { \"north\" => 399, \"east\" => 299, \"south\" => 0, \"west\" => 499 }",
"ck": "assert(/case\\s*\\[/.test(code) && /\\bin\\s*\\[/.test(code), \"Route with case [...] and in patterns.\");\nassert(out.trim() === \"GET /zones -> 200 [\\\"north\\\",\\\"east\\\",\\\"south\\\",\\\"west\\\"]\\nGET /zones/east/fee -> 200 {\\\"zone\\\":\\\"east\\\",\\\"fee\\\":299}\\nGET /zones/mars/fee -> 404 {\\\"error\\\":\\\"unknown zone \\\\\\\"mars\\\\\\\"\\\"}\\nPOST /zones -> 405\", \"Check the four lines.\");",
"h": "in [\"GET\", [\"zones\", zone, \"fee\"]] if FEES.key?(zone) then json(200, { zone:, fee: FEES[zone] })",
"s": "require \"json\"\n\nFEES = { \"north\" => 399, \"east\" => 299, \"south\" => 0, \"west\" => 499 }\n\nclass ZoneRouter\n  def call(env)\n    segments = env[\"PATH_INFO\"].delete_prefix(\"/\").split(\"/\")\n    case [env[\"REQUEST_METHOD\"], segments]\n    in [\"GET\", [\"zones\"]] then json(200, FEES.keys)\n    in [\"GET\", [\"zones\", zone, \"fee\"]] if FEES.key?(zone) then json(200, { zone:, fee: FEES[zone] })\n    in [\"GET\", [\"zones\", zone, \"fee\"]] then json(404, { error: \"unknown zone \\\"#{zone}\\\"\" })\n    in [_, [\"zones\", *]] then [405, {}, []]\n    else json(404, { error: \"not found\" })\n    end\n  end\n\n  private\n\n  def json(status, data) = [status, { \"content-type\" => \"application/json\" }, [JSON.generate(data)]]\nend\n\nrouter = ZoneRouter.new\n[[\"GET\", \"/zones\"], [\"GET\", \"/zones/east/fee\"], [\"GET\", \"/zones/mars/fee\"], [\"POST\", \"/zones\"]].each do |method, path|\n  status, _, body = router.call({ \"REQUEST_METHOD\" => method, \"PATH_INFO\" => path })\n  puts \"#{method} #{path} -> #{status} #{body.join}\".rstrip\nend",
"deeper": "<p>Same routes and output as the PHP routing lesson. Array patterns match the path segment by segment, binding variables as they go, and a guard (<code>if FEES.key?(zone)</code>) lets two patterns share a shape. That's exactly what Sinatra's <code>\"/zones/:zone/fee\"</code> strings compile to under the hood.</p>",
"terms": [
[
"router",
"Code mapping method and path to a handler."
],
[
"path parameter",
"A variable segment of a URL, like :zone."
],
[
"404",
"Not Found."
],
[
"405",
"Method Not Allowed."
]
],
"mistakes": [
"Catch-all patterns before specific ones.",
"404 where 405 is meant.",
"Trusting path segments without validation."
],
"recap": [
"Split the path into segments.",
"case [method, segments] / in patterns.",
"Guards for validation.",
"Specific routes first."
],
"qs": [
{
"q": "What's printed?",
"w": "Segments without the leading empty string.",
"p": 1,
"c": "p \"/orders/ord-2/cancel\".delete_prefix(\"/\").split(\"/\")",
"a": "[\"orders\", \"ord-2\", \"cancel\"]"
},
{
"q": "What's printed?",
"w": "id binds the second segment.",
"p": 1,
"c": "r = case [\"GET\", [\"orders\", \"ord-5\"]]\n    in [\"GET\", [\"orders\", id]] then \"show #{id}\"\n    in [\"GET\", [\"orders\"]] then \"list\"\n    end\nputs r",
"a": "show ord-5"
},
{
"q": "What's printed?",
"w": "Any method, path starting with zones.",
"p": 1,
"c": "r = case [\"PUT\", [\"zones\"]]\n    in [\"GET\", [\"zones\"]] then 200\n    in [_, [\"zones\", *]] then 405\n    end\nputs r",
"a": "405"
},
{
"q": "Which status means the path exists but not for this method?",
"w": "Method Not Allowed.",
"o": [
"405",
"404",
"400"
],
"a": 0
},
{
"q": "Why put specific routes before catch-alls?",
"w": "Order matters.",
"o": [
"The first matching pattern wins",
"Ruby sorts patterns automatically",
"Catch-alls are slower"
],
"a": 0
},
{
"q": "In Ruby 3.1+, what does { zone:, fee: FEES[zone] } use for the zone value?",
"w": "Hash shorthand.",
"a": "the local variable zone"
}
],
"exOut": "GET /zones -> 200 [\"east\",\"west\"]\nGET /zones/west/fee -> 200 {\"zone\":\"west\",\"fee\":499}\nGET /zones/mars/fee -> 404 {\"error\":\"unknown zone \\\"mars\\\"\"}\nDELETE /zones -> 405 {\"error\":\"method not allowed\"}\nGET /nope -> 404 {\"error\":\"not found\"}"
},
{
"t": "Reading requests: queries, headers and bodies",
"m": 14,
"b": "<p>Everything a client sends arrives in <code>env</code>, and all of it is untrusted text:</p>\n<pre><code>require \"uri\"\nquery  = URI.decode_www_form(env[\"QUERY_STRING\"].to_s).to_h   # \"status=open&amp;q=a+b\" =&gt; {\"status\"=&gt;\"open\", \"q\"=&gt;\"a b\"}\nkey    = env[\"HTTP_X_API_KEY\"]            # header X-Api-Key: uppercase, dashes to underscores, HTTP_ prefix\ntype   = env[\"CONTENT_TYPE\"]              # (CONTENT_TYPE and CONTENT_LENGTH have no HTTP_ prefix)\nraw    = env[\"rack.input\"].read           # the body\ndata   = JSON.parse(raw, symbolize_names: true)</code></pre>\n<ul><li>A wrapper object keeps handlers clean: <code>Request = Struct.new(:env) do def query = ...; def json = ... end</code> (Rack ships <code>Rack::Request</code>, Rails <code>ActionDispatch::Request</code>).</li><li>Check the content type before parsing a body; reply 415 if it isn't JSON.</li><li>Invalid JSON is the client's fault: 400, not a crash (500).</li><li>Validate shapes with pattern matching, as in Level 5.</li></ul>",
"ex": "require \"json\"\nrequire \"stringio\"\nrequire \"uri\"\n\nclass Request\n  def initialize(env) = @env = env\n  def method = @env[\"REQUEST_METHOD\"]\n  def path = @env[\"PATH_INFO\"]\n  def query = URI.decode_www_form(@env[\"QUERY_STRING\"].to_s).to_h\n  def header(name) = @env[\"HTTP_#{name.upcase.tr(\"-\", \"_\")}\"]\n  def json? = @env[\"CONTENT_TYPE\"].to_s.start_with?(\"application/json\")\n  def json = JSON.parse(@env[\"rack.input\"].read, symbolize_names: true)\nend\n\nenv = { \"REQUEST_METHOD\" => \"POST\", \"PATH_INFO\" => \"/items\", \"QUERY_STRING\" => \"store=uptown&note=fresh+bread%21\",\n        \"HTTP_X_API_KEY\" => \"k1\", \"CONTENT_TYPE\" => \"application/json; charset=utf-8\",\n        \"rack.input\" => StringIO.new('{\"sku\": \"OATS\", \"qty\": 2}') }\nreq = Request.new(env)\nputs req.method, req.query[\"note\"], req.header(\"X-Api-Key\"), req.json?\nbody = req.json\nputs \"#{body[:sku]} x#{body[:qty]}\"\nputs URI.encode_www_form(q: \"milk & eggs\", page: 2)\nbegin\n  JSON.parse(\"{oops\")\nrescue JSON::ParserError\n  puts \"400 invalid JSON\"\nend",
"task": "<p>Write <code>handle(env)</code> for <code>POST /items</code>: reply <code>415 {\"error\":\"expected a JSON body\"}</code> if the content type isn't JSON, <code>400 {\"error\":\"invalid JSON\"}</code> if parsing fails, <code>422 {\"error\":\"sku and qty required\"}</code> unless the body matches <code>{ sku: String, qty: Integer }</code>, and otherwise <code>201 {\"created\":\"OATS\"}</code>. Return <code>[status, body_string]</code> and print <code>status body</code> for the four starter requests:</p>\n<pre><code>201 {\"created\":\"OATS\"}\n415 {\"error\":\"expected a JSON body\"}\n400 {\"error\":\"invalid JSON\"}\n422 {\"error\":\"sku and qty required\"}</code></pre>",
"st": "require \"json\"\nrequire \"stringio\"\n\ndef env_for(body, type = \"application/json\")\n  { \"REQUEST_METHOD\" => \"POST\", \"PATH_INFO\" => \"/items\", \"CONTENT_TYPE\" => type, \"rack.input\" => StringIO.new(body) }\nend\n\nREQUESTS = [\n  env_for('{\"sku\":\"OATS\",\"qty\":2}'),\n  env_for(\"sku=OATS\", \"application/x-www-form-urlencoded\"),\n  env_for('{\"sku\":'),\n  env_for('{\"sku\":\"OATS\",\"qty\":\"2\"}'),\n]",
"ck": "assert(/rack\\.input/.test(code) && /CONTENT_TYPE/.test(code), \"Read CONTENT_TYPE and rack.input.\");\nassert(/JSON::ParserError/.test(code), \"Rescue JSON::ParserError.\");\nassert(out.trim() === \"201 {\\\"created\\\":\\\"OATS\\\"}\\n415 {\\\"error\\\":\\\"expected a JSON body\\\"}\\n400 {\\\"error\\\":\\\"invalid JSON\\\"}\\n422 {\\\"error\\\":\\\"sku and qty required\\\"}\", \"Check the four lines.\");",
"h": "case data in { sku: String => sku, qty: Integer } then [201, JSON.generate({ created: sku })] else ... end",
"s": "require \"json\"\nrequire \"stringio\"\n\ndef env_for(body, type = \"application/json\")\n  { \"REQUEST_METHOD\" => \"POST\", \"PATH_INFO\" => \"/items\", \"CONTENT_TYPE\" => type, \"rack.input\" => StringIO.new(body) }\nend\n\nREQUESTS = [\n  env_for('{\"sku\":\"OATS\",\"qty\":2}'),\n  env_for(\"sku=OATS\", \"application/x-www-form-urlencoded\"),\n  env_for('{\"sku\":'),\n  env_for('{\"sku\":\"OATS\",\"qty\":\"2\"}'),\n]\n\ndef error(status, message) = [status, JSON.generate({ error: message })]\n\ndef handle(env)\n  return error(415, \"expected a JSON body\") unless env[\"CONTENT_TYPE\"].to_s.start_with?(\"application/json\")\n  data = JSON.parse(env[\"rack.input\"].read, symbolize_names: true)\n  case data\n  in { sku: String => sku, qty: Integer } then [201, JSON.generate({ created: sku })]\n  else error(422, \"sku and qty required\")\n  end\nrescue JSON::ParserError\n  error(400, \"invalid JSON\")\nend\n\nREQUESTS.each { |env| puts handle(env).join(\" \") }",
"deeper": "<p>Same statuses as the PHP and Go lessons: 415 Unsupported Media Type (wrong format), 400 Bad Request (unreadable), 422 Unprocessable Content (readable but invalid). Distinguishing them tells API clients exactly what to fix.</p>\n<p>The method-level <code>rescue</code> (no <code>begin</code> needed in a <code>def</code>) keeps the happy path at the top and the failure mapping at the bottom.</p>",
"terms": [
[
"query string",
"The key=value pairs after \"?\" in a URL."
],
[
"HTTP_ prefix",
"How Rack stores request headers in env."
],
[
"rack.input",
"The request body as an IO."
],
[
"415 / 400 / 422",
"Wrong format / unreadable / invalid content."
]
],
"mistakes": [
"Reading headers by their HTTP spelling instead of HTTP_X_API_KEY.",
"Letting JSON::ParserError become a 500.",
"Trusting body types without checking."
],
"recap": [
"URI.decode_www_form(query).to_h.",
"env[\"HTTP_...\"] for headers.",
"rack.input.read + JSON.parse.",
"415 / 400 / 422."
],
"qs": [
{
"q": "Which env key holds the X-Api-Key header?",
"w": "Uppercase, dashes to underscores, HTTP_ prefix.",
"a": "HTTP_X_API_KEY"
},
{
"q": "What's printed?",
"w": "+ is a space, %26 is &.",
"p": 1,
"c": "require \"uri\"\nputs URI.decode_www_form(\"q=milk+%26+eggs\").to_h[\"q\"]",
"a": "milk & eggs"
},
{
"q": "What's printed?",
"w": "An empty query is an empty hash.",
"p": 1,
"c": "require \"uri\"\nputs URI.decode_www_form(\"\").to_h.size",
"a": "0"
},
{
"q": "Which status fits a body that isn't valid JSON?",
"w": "Unreadable request.",
"o": [
"400",
"422",
"500"
],
"a": 0
},
{
"q": "Which status fits valid JSON that fails validation?",
"w": "Readable but invalid.",
"o": [
"422",
"400",
"415"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A body can be read once; the second read is empty.",
"p": 1,
"c": "require \"stringio\"\nio = StringIO.new(\"abc\")\nio.read\nputs io.read.empty?",
"a": "true"
}
],
"exOut": "POST\nfresh bread!\nk1\ntrue\nOATS x2\nq=milk+%26+eggs&page=2\n400 invalid JSON"
},
{
"t": "Middleware",
"m": 14,
"b": "<p><strong>Middleware</strong> is a Rack app that wraps another Rack app. It can inspect or change the request, short-circuit it, or change the response:</p>\n<pre><code>class RequireKey\n  def initialize(app, key) = (@app, @key = app, key)\n  def call(env)\n    return [401, {}, ['{\"error\":\"missing or bad API key\"}']] unless env[\"HTTP_X_API_KEY\"] == @key\n    @app.call(env)                    # pass the request on\n  end\nend\n\napp = Logger.new(RequireKey.new(OrderApp.new, \"k1\"))   # outermost runs first</code></pre>\n<ul><li>Typical middleware: logging and timing, authentication, error recovery (turn exceptions into 500 responses), CORS headers, compression, sessions.</li><li>A real Rails app has twenty-odd middlewares (<code>bin/rails middleware</code> lists them); Rack's <code>config.ru</code> adds them with <code>use</code>.</li><li>Order matters: recovery should be outermost so it catches errors from everything inside it.</li></ul>",
"ex": "require \"json\"\n\nclass Recover\n  def initialize(app) = @app = app\n  def call(env)\n    @app.call(env)\n  rescue StandardError\n    [500, { \"content-type\" => \"application/json\" }, [JSON.generate({ error: \"internal error\" })]]\n  end\nend\n\nclass AccessLog\n  attr_reader :lines\n  def initialize(app) = (@app, @lines = app, [])\n  def call(env)\n    status, headers, body = @app.call(env)\n    @lines << \"#{env[\"REQUEST_METHOD\"]} #{env[\"PATH_INFO\"]} #{status}\"\n    [status, headers, body]\n  end\nend\n\ninner = ->(env) do\n  raise \"database down\" if env[\"PATH_INFO\"] == \"/boom\"\n  [200, {}, [\"ok\"]]\nend\nlog = AccessLog.new(Recover.new(inner))\n[[\"GET\", \"/health\"], [\"GET\", \"/boom\"]].each do |method, path|\n  status, _, body = log.call({ \"REQUEST_METHOD\" => method, \"PATH_INFO\" => path })\n  puts \"#{status} #{body.join}\"\nend\nputs log.lines.join(\" | \")",
"task": "<p>Write two middleware classes: <code>RequireKey</code> (401 <code>{\"error\":\"missing or bad API key\"}</code> unless <code>HTTP_X_API_KEY</code> equals the key it was built with) and <code>AccessLog</code> (records <code>METHOD PATH STATUS</code>). Stack them as <code>AccessLog.new(RequireKey.new(app, \"k1\"))</code> around the starter's <code>app</code> and send three requests: <code>GET /health</code> with key k1, <code>GET /health</code> without a key, <code>POST /items</code> with key k1. Print each <code>status body</code>, then the log joined by <code> | </code>:</p>\n<pre><code>200 ok\n401 {\"error\":\"missing or bad API key\"}\n201 created\nGET /health 200 | GET /health 401 | POST /items 201</code></pre>",
"st": "app = ->(env) { env[\"REQUEST_METHOD\"] == \"POST\" ? [201, {}, [\"created\"]] : [200, {}, [\"ok\"]] }",
"ck": "assert(/class\\s+RequireKey/.test(code) && /class\\s+AccessLog/.test(code), \"Write RequireKey and AccessLog classes.\");\nassert(/@app\\.call\\(env\\)/.test(code), \"Pass requests on with @app.call(env).\");\nassert(out.trim() === \"200 ok\\n401 {\\\"error\\\":\\\"missing or bad API key\\\"}\\n201 created\\nGET /health 200 | GET /health 401 | POST /items 201\", \"Check the four lines.\");",
"h": "return [401, {}, ['{\"error\":\"missing or bad API key\"}']] unless env[\"HTTP_X_API_KEY\"] == @key",
"s": "app = ->(env) { env[\"REQUEST_METHOD\"] == \"POST\" ? [201, {}, [\"created\"]] : [200, {}, [\"ok\"]] }\n\nclass RequireKey\n  def initialize(app, key)\n    @app = app\n    @key = key\n  end\n\n  def call(env)\n    return [401, {}, ['{\"error\":\"missing or bad API key\"}']] unless env[\"HTTP_X_API_KEY\"] == @key\n    @app.call(env)\n  end\nend\n\nclass AccessLog\n  attr_reader :lines\n\n  def initialize(app)\n    @app = app\n    @lines = []\n  end\n\n  def call(env)\n    status, headers, body = @app.call(env)\n    @lines << \"#{env[\"REQUEST_METHOD\"]} #{env[\"PATH_INFO\"]} #{status}\"\n    [status, headers, body]\n  end\nend\n\nstack = AccessLog.new(RequireKey.new(app, \"k1\"))\n[[\"GET\", \"/health\", \"k1\"], [\"GET\", \"/health\", nil], [\"POST\", \"/items\", \"k1\"]].each do |method, path, key|\n  env = { \"REQUEST_METHOD\" => method, \"PATH_INFO\" => path }\n  env[\"HTTP_X_API_KEY\"] = key if key\n  status, _, body = stack.call(env)\n  puts \"#{status} #{body.join}\"\nend\nputs stack.lines.join(\" | \")",
"deeper": "<p>Middleware is the decorator pattern, and the same shape as Go's <code>func(http.Handler) http.Handler</code> and PHP's middleware closures. Because AccessLog wraps RequireKey, it also logs rejected requests, which is what you want for spotting attacks.</p>\n<p>For comparing secrets, real code uses a constant-time comparison (next lesson) instead of <code>==</code>.</p>",
"terms": [
[
"middleware",
"An app wrapping another app to add behaviour."
],
[
"short-circuit",
"Responding without calling the inner app."
],
[
"config.ru",
"Rack's startup file, where middleware is added with use."
],
[
"decorator",
"An object adding behaviour to another with the same interface."
]
],
"mistakes": [
"Forgetting to call @app.call(env) (every request stops there).",
"Recovery middleware placed inside the code it should protect.",
"Changing env in ways inner apps don't expect."
],
"recap": [
"initialize(app), call(env).",
"Short-circuit or pass on.",
"Outermost runs first.",
"Recovery outermost."
],
"qs": [
{
"q": "What's printed?",
"w": "Middleware changed the response body.",
"p": 1,
"c": "class Upcase\n  def initialize(app) = @app = app\n  def call(env)\n    s, h, b = @app.call(env)\n    [s, h, b.map(&:upcase)]\n  end\nend\nputs Upcase.new(->(e) { [200, {}, [\"hi\"]] }).call({}).last.join",
"a": "HI"
},
{
"q": "What's printed?",
"w": "The outermost runs first.",
"p": 1,
"c": "order = []\na = ->(env) { order << \"app\"; [200, {}, []] }\nwrap = ->(name, inner) { ->(env) { order << name; inner.call(env) } }\nwrap.call(\"outer\", wrap.call(\"inner\", a)).call({})\nputs order.join(\",\")",
"a": "outer,inner,app"
},
{
"q": "Where should error-recovery middleware go?",
"w": "Order matters.",
"o": [
"Outermost, so it catches errors from everything inside",
"Innermost",
"It doesn't matter"
],
"a": 0
},
{
"q": "What happens if middleware never calls @app.call(env)?",
"w": "It short-circuits every request.",
"o": [
"The request never reaches the app",
"Rack calls the app anyway",
"Ruby raises an error"
],
"a": 0
},
{
"q": "Which pattern is middleware an example of?",
"w": "Same interface, added behaviour.",
"a": "decorator"
},
{
"q": "Which Rack file adds middleware with use?",
"w": "Rack's startup file.",
"a": "config.ru"
}
],
"exOut": "200 ok\n500 {\"error\":\"internal error\"}\nGET /health 200 | GET /boom 500"
},
{
"t": "Templates, escaping and secrets",
"m": 14,
"b": "<p>When a Ruby app sends HTML, every value that came from a user must be <strong>escaped</strong>, or someone can inject <code>&lt;script&gt;</code> (cross-site scripting, XSS):</p>\n<pre><code>require \"erb\"\ninclude ERB::Util                      # gives h(), short for html_escape\ntemplate = ERB.new(&lt;&lt;~HTML)\n  &lt;h1&gt;Orders for &lt;%= h store %&gt;&lt;/h1&gt;\n  &lt;% items.each do |item| %&gt;&lt;li&gt;&lt;%= h item %&gt;&lt;/li&gt;&lt;% end %&gt;\nHTML\ntemplate.result(binding)               # binding = the local variables it can see</code></pre>\n<ul><li><code>&lt;%= %&gt;</code> outputs, <code>&lt;% %&gt;</code> runs code. Rails's ERB escapes <code>&lt;%= %&gt;</code> automatically; plain ERB does <strong>not</strong>, so you call <code>h</code>.</li><li>Secrets (API keys, session secrets) come from the environment: <code>ENV.fetch(\"API_KEY\")</code>, never the source code or git.</li><li>Generate tokens with <code>SecureRandom.hex(16)</code> or <code>SecureRandom.urlsafe_base64</code>, never <code>rand</code>.</li><li>Compare secrets with <code>OpenSSL.secure_compare(a, b)</code> (constant time), so attackers can't learn a key from how long a comparison takes.</li><li>Passwords are stored hashed with bcrypt (the <code>bcrypt</code> gem, Rails's <code>has_secure_password</code>), never as text.</li></ul>",
"ex": "require \"erb\"\nrequire \"openssl\"\nrequire \"securerandom\"\ninclude ERB::Util\n\nstore = \"Uptown <b>Deli</b>\"\nitems = [\"Oats\", \"<script>alert(1)</script>\"]\npage = ERB.new(<<~HTML, trim_mode: \"-\").result(binding)\n  <h1>Orders for <%= h store %></h1>\n  <%- items.each do |item| -%>\n  <li><%= h item %></li>\n  <%- end -%>\nHTML\nputs page\ntoken = SecureRandom.hex(16)\nputs token.length, token.match?(/\\A\\h{32}\\z/)\nexpected = \"k1-secret\"\nputs OpenSSL.secure_compare(\"k1-secret\", expected), OpenSSL.secure_compare(\"guess\", expected)\nputs ENV.fetch(\"STORE_API_KEY\", \"dev-key-only\")",
"task": "<p>Render the starter's receipt template with ERB for the order in the starter, escaping the customer name and each item name with <code>h</code>, using <code>trim_mode: \"-\"</code>. Then check two keys against <code>API_KEY</code> with <code>OpenSSL.secure_compare</code>, printing <code>key ok</code> or <code>key rejected</code>. Expected output:</p>\n<pre><code>&lt;p&gt;Receipt for Ana &amp;lt;3&lt;/p&gt;\n&lt;li&gt;2 x Oats&lt;/li&gt;\n&lt;li&gt;1 x &amp;lt;img src=x&amp;gt;&lt;/li&gt;\nkey ok\nkey rejected</code></pre>",
"st": "require \"erb\"\nrequire \"openssl\"\ninclude ERB::Util\n\nAPI_KEY = \"k1-7f3a\"\ncustomer = \"Ana <3\"\nlines = [[\"Oats\", 2], [\"<img src=x>\", 1]]\nTEMPLATE = <<~HTML\n  <p>Receipt for <%= h customer %></p>\n  <%- lines.each do |name, qty| -%>\n  <li><%= qty %> x <%= h name %></li>\n  <%- end -%>\nHTML",
"ck": "assert(/ERB\\.new/.test(code) && /trim_mode/.test(code), \"Render with ERB.new(..., trim_mode: \\\"-\\\").\");\nassert(/secure_compare/.test(code), \"Compare keys with OpenSSL.secure_compare.\");\nassert(out.trim() === \"<p>Receipt for Ana &lt;3</p>\\n<li>2 x Oats</li>\\n<li>1 x &lt;img src=x&gt;</li>\\nkey ok\\nkey rejected\", \"Check the five lines.\");",
"h": "puts ERB.new(TEMPLATE, trim_mode: \"-\").result(binding)",
"s": "require \"erb\"\nrequire \"openssl\"\ninclude ERB::Util\n\nAPI_KEY = \"k1-7f3a\"\ncustomer = \"Ana <3\"\nlines = [[\"Oats\", 2], [\"<img src=x>\", 1]]\nTEMPLATE = <<~HTML\n  <p>Receipt for <%= h customer %></p>\n  <%- lines.each do |name, qty| -%>\n  <li><%= qty %> x <%= h name %></li>\n  <%- end -%>\nHTML\n\nputs ERB.new(TEMPLATE, trim_mode: \"-\").result(binding)\n[\"k1-7f3a\", \"k1-0000\"].each do |key|\n  puts OpenSSL.secure_compare(key, API_KEY) ? \"key ok\" : \"key rejected\"\nend",
"deeper": "<p>The PHP course's escaping lesson in Ruby. Rails escapes by default and marks trusted HTML with <code>html_safe</code>; the danger in Rails is calling <code>html_safe</code> or <code>raw</code> on user input.</p>\n<p><code>OpenSSL.secure_compare</code> hashes both strings first, so it works for strings of different lengths and takes the same time whatever they contain.</p>",
"terms": [
[
"XSS",
"Cross-site scripting: injecting scripts through unescaped output."
],
[
"ERB",
"Embedded Ruby, Ruby's built-in template language."
],
[
"h / html_escape",
"Escapes <, >, &, \" and '."
],
[
"secure_compare",
"A constant-time string comparison for secrets."
],
[
"SecureRandom",
"Cryptographically secure random values."
]
],
"mistakes": [
"Unescaped user input in HTML.",
"Secrets committed to source code.",
"rand for tokens.",
"== for comparing secrets."
],
"recap": [
"h() every user value in plain ERB.",
"ENV.fetch for secrets.",
"SecureRandom for tokens.",
"OpenSSL.secure_compare for keys."
],
"qs": [
{
"q": "What's printed?",
"w": "Escaped for HTML.",
"p": 1,
"c": "require \"erb\"\nputs ERB::Util.h(\"a<b & c\")",
"a": "a&lt;b &amp; c"
},
{
"q": "What's printed?",
"w": "Two hex characters per byte.",
"p": 1,
"c": "require \"securerandom\"\nputs SecureRandom.hex(8).length",
"a": "16"
},
{
"q": "What's printed?",
"w": "<%= %> outputs the value.",
"p": 1,
"c": "require \"erb\"\nx = 4\nputs ERB.new(\"<%= x * 2 %> items\").result(binding)",
"a": "8 items"
},
{
"q": "Why compare API keys with secure_compare instead of ==?",
"w": "Timing attacks.",
"o": [
"Its timing doesn't reveal how much of the key matched",
"It's faster",
"== can't compare strings"
],
"a": 0
},
{
"q": "Where should an API key live?",
"w": "Out of git.",
"o": [
"In an environment variable, read with ENV.fetch",
"In a constant in the source code",
"In a comment"
],
"a": 0
},
{
"q": "Does plain ERB escape <%= %> output automatically?",
"w": "Plain ERB doesn't.",
"o": [
"No, you call h(); Rails's ERB does escape automatically",
"Yes, always",
"Only for numbers"
],
"a": 0
}
],
"exOut": "<h1>Orders for Uptown &lt;b&gt;Deli&lt;/b&gt;</h1>\n<li>Oats</li>\n<li>&lt;script&gt;alert(1)&lt;/script&gt;</li>\n32\ntrue\ntrue\nfalse\ndev-key-only"
},
{
"t": "JSON APIs and status codes",
"m": 14,
"b": "<p>A JSON API is a set of routes that speak JSON and use status codes precisely:</p>\n<table><tr><th>Status</th><th>Meaning</th><th>Typical use</th></tr>\n<tr><td>200</td><td>OK</td><td>a successful read or update</td></tr>\n<tr><td>201</td><td>Created</td><td>POST created something (send a <code>location</code> header)</td></tr>\n<tr><td>204</td><td>No Content</td><td>success with nothing to return</td></tr>\n<tr><td>400 / 401 / 404</td><td>Bad request / unauthenticated / not found</td><td>client errors</td></tr>\n<tr><td>409</td><td>Conflict</td><td>the resource's state forbids it (already cancelled)</td></tr>\n<tr><td>422</td><td>Unprocessable</td><td>valid JSON that fails validation</td></tr>\n<tr><td>500</td><td>Server error</td><td>a bug (never on purpose)</td></tr></table>\n<ul><li>Keep domain logic in plain objects that raise domain errors (<code>NotFound</code>, <code>Conflict</code>, <code>Invalid</code>) and map them to statuses in one place. Handlers stay short and the store is testable without HTTP.</li><li>Errors always have the same shape: <code>{\"error\": \"message\"}</code>.</li><li>Serialize explicitly (<code>to_h</code>) so internal fields never leak.</li></ul>",
"ex": "require \"json\"\n\nclass NotFound < StandardError; end\nclass Conflict < StandardError; end\nSTATUS_FOR = { NotFound => 404, Conflict => 409, ArgumentError => 422 }\n\nTicket = Struct.new(:id, :status) do\n  def to_json(*args) = to_h.to_json(*args)\nend\n\nTICKETS = { \"t1\" => Ticket.new(\"t1\", \"open\") }\n\ndef close(id)\n  ticket = TICKETS.fetch(id) { raise NotFound, \"ticket not found\" }\n  raise Conflict, \"ticket already closed\" if ticket.status == \"closed\"\n  ticket.status = \"closed\"\n  ticket\nend\n\ndef respond\n  [200, JSON.generate(yield)]\nrescue *STATUS_FOR.keys => e\n  [STATUS_FOR.fetch(e.class), JSON.generate({ error: e.message })]\nend\n\n%w[t1 t1 t9].each { |id| puts respond { close(id) }.join(\" \") }",
"task": "<p>Build a tiny stock API core. <code>StockStore#reserve(sku, qty)</code> raises <code>NotFound</code> (<code>unknown sku \"X\"</code>), <code>ArgumentError</code> (<code>qty must be 1-99</code>) or <code>Conflict</code> (<code>only N left</code>), and otherwise lowers the stock and returns <code>{ sku:, left: }</code>. A <code>respond</code> helper maps those errors with a <code>STATUS_FOR</code> table and returns <code>[status, json]</code>. Run the starter's calls, printing <code>status json</code>:</p>\n<pre><code>200 {\"sku\":\"MILK\",\"left\":1}\n409 {\"error\":\"only 1 left\"}\n404 {\"error\":\"unknown sku \\\"SOAPX\\\"\"}\n422 {\"error\":\"qty must be 1-99\"}</code></pre>",
"st": "require \"json\"\n\nclass NotFound < StandardError; end\nclass Conflict < StandardError; end\n\nCALLS = [[\"MILK\", 1], [\"MILK\", 2], [\"SOAPX\", 1], [\"MILK\", 0]]",
"ck": "assert(/STATUS_FOR/.test(code) && /rescue\\s+\\*STATUS_FOR/.test(code), \"Map errors to statuses with rescue *STATUS_FOR.keys.\");\nassert(/class\\s+StockStore/.test(code), \"Write a StockStore class.\");\nassert(out.trim() === \"200 {\\\"sku\\\":\\\"MILK\\\",\\\"left\\\":1}\\n409 {\\\"error\\\":\\\"only 1 left\\\"}\\n404 {\\\"error\\\":\\\"unknown sku \\\\\\\"SOAPX\\\\\\\"\\\"}\\n422 {\\\"error\\\":\\\"qty must be 1-99\\\"}\", \"Check the four lines.\");",
"h": "raise Conflict, \"only #{left} left\" if qty > left",
"s": "require \"json\"\n\nclass NotFound < StandardError; end\nclass Conflict < StandardError; end\n\nCALLS = [[\"MILK\", 1], [\"MILK\", 2], [\"SOAPX\", 1], [\"MILK\", 0]]\nSTATUS_FOR = { NotFound => 404, Conflict => 409, ArgumentError => 422 }\n\nclass StockStore\n  def initialize(stock) = @stock = stock\n\n  def reserve(sku, qty)\n    left = @stock.fetch(sku) { raise NotFound, \"unknown sku \\\"#{sku}\\\"\" }\n    raise ArgumentError, \"qty must be 1-99\" unless (1..99).cover?(qty)\n    raise Conflict, \"only #{left} left\" if qty > left\n    @stock[sku] = left - qty\n    { sku:, left: @stock[sku] }\n  end\nend\n\ndef respond\n  [200, JSON.generate(yield)]\nrescue *STATUS_FOR.keys => e\n  [STATUS_FOR.fetch(e.class), JSON.generate({ error: e.message })]\nend\n\nstore = StockStore.new({ \"MILK\" => 2, \"OATS\" => 10 })\nCALLS.each { |sku, qty| puts respond { store.reserve(sku, qty) }.join(\" \") }",
"deeper": "<p><code>rescue *STATUS_FOR.keys</code> splats the hash's keys into the rescue list, so adding a new domain error is one table entry. Rails does the same with <code>rescue_from NotFound, with: :not_found</code> in controllers.</p>\n<p>Note the order of checks: unknown SKU first (404), then input (422), then state (409). Each answers a different question for the client.</p>",
"terms": [
[
"domain error",
"An exception describing a business rule, not an HTTP detail."
],
[
"409 Conflict",
"The request clashes with the resource's current state."
],
[
"201 Created",
"A POST created a resource."
],
[
"serialization",
"Turning objects into JSON (or another format)."
]
],
"mistakes": [
"Returning 200 with an error message inside.",
"Status codes chosen deep inside domain objects.",
"Different error shapes per endpoint."
],
"recap": [
"Domain errors in the store.",
"One table maps errors to statuses.",
"{\"error\": \"...\"} everywhere.",
"Serialize explicitly."
],
"qs": [
{
"q": "Which status fits cancelling an already-cancelled order?",
"w": "Conflict with current state.",
"o": [
"409",
"404",
"400"
],
"a": 0
},
{
"q": "Which status should a successful POST that created something return?",
"w": "Created.",
"a": "201"
},
{
"q": "What's printed?",
"w": "The splat rescues every listed class.",
"p": 1,
"c": "E = { KeyError => 404, ArgumentError => 422 }\nr = begin\n  raise ArgumentError\nrescue *E.keys => e\n  E[e.class]\nend\nputs r",
"a": "422"
},
{
"q": "What's printed?",
"w": "The block handles the missing key.",
"p": 1,
"c": "h = { \"a\" => 1 }\nputs h.fetch(\"b\") { |k| \"no #{k}\" }",
"a": "no b"
},
{
"q": "Why keep status codes out of the store class?",
"w": "Separation of concerns.",
"o": [
"The store stays usable and testable without HTTP",
"Status codes are slow",
"Ruby forbids it"
],
"a": 0
},
{
"q": "Which status means the client isn't authenticated?",
"w": "403 means authenticated but not allowed.",
"a": "401"
}
],
"exOut": "200 {\"id\":\"t1\",\"status\":\"closed\"}\n409 {\"error\":\"ticket already closed\"}\n404 {\"error\":\"ticket not found\"}"
},
{
"t": "Level project: an order-management API",
"m": 45,
"project": true,
"b": "<p>The order API from the Go and PHP courses, as a framework-free Rack app tested by calling it in memory. Requirements:</p>\n<ul><li>An <code>OrderStore</code> with a hash of orders and a sequential ID counter (<code>ord-1</code>, …), prices from the catalog <code>OATS 349, TEA 450, RICE 899</code>, and orders as a <code>Struct</code> (<code>:id, :sku, :qty, :cents, :status</code>) serialized in that key order. It raises <code>Invalid</code> (unknown SKU, qty outside 1–99), <code>NotFound</code> and <code>Conflict</code>.</li><li>An <code>OrderApp</code> Rack app routing with <code>case [method, segments]</code>: <code>POST /orders</code> (201 + <code>location</code> header; 422; 400 for invalid JSON), <code>GET /orders/:id</code> (200/404), <code>POST /orders/:id/cancel</code> (200; 409 if already cancelled), <code>GET /orders?status=open</code> (sorted by numeric ID).</li><li>Middleware: <code>RequireKey</code> (<code>X-API-Key: k1</code>, else 401) and <code>Recover</code> (500 on unexpected errors).</li><li>A <code>request(method, path, body:, label:, key:)</code> helper prints <code>METHOD LABEL -&gt; STATUS BODY</code>.</li></ul>\n<pre><code>POST /orders -&gt; 201 {\"id\":\"ord-1\",\"sku\":\"OATS\",\"qty\":2,\"cents\":698,\"status\":\"open\"}\nPOST /orders -&gt; 201 {\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}\nPOST /orders -&gt; 422 {\"error\":\"unknown sku \\\"COFFEE\\\"\"}\nPOST /orders -&gt; 400 {\"error\":\"invalid JSON\"}\nGET /orders/ord-2 -&gt; 200 {\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}\nGET /orders/ord-9 -&gt; 404 {\"error\":\"order not found\"}\nPOST /orders/ord-1/cancel -&gt; 200 {\"id\":\"ord-1\",\"sku\":\"OATS\",\"qty\":2,\"cents\":698,\"status\":\"cancelled\"}\nPOST /orders/ord-1/cancel -&gt; 409 {\"error\":\"order already cancelled\"}\nGET /orders?status=open -&gt; 200 [{\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}]\nGET /orders (no key) -&gt; 401 {\"error\":\"missing or bad API key\"}</code></pre>",
"ex": "ids = %w[ord-10 ord-2 ord-1]\nputs ids.sort.join(\",\"), ids.sort_by { _1.delete_prefix(\"ord-\").to_i }.join(\",\")",
"task": "<p>Implement the store, app, middleware and demo requests so the output matches. (Sort IDs numerically, so ord-10 would follow ord-9.)</p>",
"st": "require \"json\"\nrequire \"stringio\"\nrequire \"uri\"\n\nCATALOG = { \"OATS\" => 349, \"TEA\" => 450, \"RICE\" => 899 }",
"ck": "assert(/class\\s+OrderStore/.test(code) && /class\\s+OrderApp/.test(code), \"Write OrderStore and OrderApp classes.\");\nassert(/class\\s+RequireKey/.test(code) && /location/.test(code), \"Add RequireKey middleware and a location header.\");\nassert(/def\\s+call\\s*\\(\\s*env\\s*\\)/.test(code), \"OrderApp is a Rack app with call(env).\");\nassert(out.trim() === \"POST /orders -> 201 {\\\"id\\\":\\\"ord-1\\\",\\\"sku\\\":\\\"OATS\\\",\\\"qty\\\":2,\\\"cents\\\":698,\\\"status\\\":\\\"open\\\"}\\nPOST /orders -> 201 {\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}\\nPOST /orders -> 422 {\\\"error\\\":\\\"unknown sku \\\\\\\"COFFEE\\\\\\\"\\\"}\\nPOST /orders -> 400 {\\\"error\\\":\\\"invalid JSON\\\"}\\nGET /orders/ord-2 -> 200 {\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}\\nGET /orders/ord-9 -> 404 {\\\"error\\\":\\\"order not found\\\"}\\nPOST /orders/ord-1/cancel -> 200 {\\\"id\\\":\\\"ord-1\\\",\\\"sku\\\":\\\"OATS\\\",\\\"qty\\\":2,\\\"cents\\\":698,\\\"status\\\":\\\"cancelled\\\"}\\nPOST /orders/ord-1/cancel -> 409 {\\\"error\\\":\\\"order already cancelled\\\"}\\nGET /orders?status=open -> 200 [{\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}]\\nGET /orders (no key) -> 401 {\\\"error\\\":\\\"missing or bad API key\\\"}\", \"Check the output line by line.\");",
"h": "in [\"POST\", [\"orders\", id, \"cancel\"]] then [200, @store.cancel(id)]",
"s": "require \"json\"\nrequire \"stringio\"\nrequire \"uri\"\n\nCATALOG = { \"OATS\" => 349, \"TEA\" => 450, \"RICE\" => 899 }\n\nclass Invalid < StandardError; end\nclass NotFound < StandardError; end\nclass Conflict < StandardError; end\n\nOrder = Struct.new(:id, :sku, :qty, :cents, :status) do\n  def to_json(*args) = to_h.to_json(*args)\nend\n\nclass OrderStore\n  def initialize\n    @orders = {}\n    @next_id = 1\n  end\n\n  def create(sku, qty)\n    raise Invalid, \"unknown sku \\\"#{sku}\\\"\" unless CATALOG.key?(sku)\n    raise Invalid, \"qty must be 1-99\" unless (1..99).cover?(qty)\n    id = \"ord-#{@next_id}\"\n    @next_id += 1\n    @orders[id] = Order.new(id, sku, qty, qty * CATALOG[sku], \"open\")\n  end\n\n  def find(id) = @orders.fetch(id) { raise NotFound, \"order not found\" }\n\n  def cancel(id)\n    order = find(id)\n    raise Conflict, \"order already cancelled\" if order.status == \"cancelled\"\n    order.status = \"cancelled\"\n    order\n  end\n\n  def list(status = nil)\n    @orders.values.select { status.nil? || _1.status == status }.sort_by { _1.id.delete_prefix(\"ord-\").to_i }\n  end\nend\n\nclass OrderApp\n  STATUS_FOR = { Invalid => 422, NotFound => 404, Conflict => 409, JSON::ParserError => 400 }\n\n  def initialize(store) = @store = store\n\n  def call(env)\n    segments = env[\"PATH_INFO\"].delete_prefix(\"/\").split(\"/\")\n    status, data, headers = route(env, segments)\n    json(status, data, headers || {})\n  rescue *STATUS_FOR.keys => e\n    message = e.is_a?(JSON::ParserError) ? \"invalid JSON\" : e.message\n    json(STATUS_FOR.fetch(e.class), { error: message })\n  end\n\n  private\n\n  def route(env, segments)\n    case [env[\"REQUEST_METHOD\"], segments]\n    in [\"POST\", [\"orders\"]]\n      body = JSON.parse(env[\"rack.input\"].read, symbolize_names: true)\n      raise Invalid, \"sku and qty required\" unless body in { sku: String, qty: Integer }\n      order = @store.create(body[:sku], body[:qty])\n      [201, order, { \"location\" => \"/orders/#{order.id}\" }]\n    in [\"GET\", [\"orders\"]]\n      [200, @store.list(URI.decode_www_form(env[\"QUERY_STRING\"].to_s).to_h[\"status\"])]\n    in [\"GET\", [\"orders\", id]] then [200, @store.find(id)]\n    in [\"POST\", [\"orders\", id, \"cancel\"]] then [200, @store.cancel(id)]\n    else [404, { error: \"not found\" }]\n    end\n  end\n\n  def json(status, data, headers = {})\n    [status, { \"content-type\" => \"application/json\" }.merge(headers), [JSON.generate(data)]]\n  end\nend\n\nclass RequireKey\n  def initialize(app, key)\n    @app = app\n    @key = key\n  end\n\n  def call(env)\n    return [401, {}, ['{\"error\":\"missing or bad API key\"}']] unless env[\"HTTP_X_API_KEY\"] == @key\n    @app.call(env)\n  end\nend\n\nclass Recover\n  def initialize(app) = @app = app\n\n  def call(env)\n    @app.call(env)\n  rescue StandardError\n    [500, {}, ['{\"error\":\"internal error\"}']]\n  end\nend\n\nAPP = Recover.new(RequireKey.new(OrderApp.new(OrderStore.new), \"k1\"))\n\ndef request(method, path, body: \"\", label: path, key: \"k1\")\n  route, query = path.split(\"?\", 2)\n  env = { \"REQUEST_METHOD\" => method, \"PATH_INFO\" => route, \"QUERY_STRING\" => query.to_s,\n          \"CONTENT_TYPE\" => \"application/json\", \"rack.input\" => StringIO.new(body) }\n  env[\"HTTP_X_API_KEY\"] = key if key\n  status, _headers, out = APP.call(env)\n  puts \"#{method} #{label} -> #{status} #{out.join}\"\nend\n\nrequest(\"POST\", \"/orders\", body: '{\"sku\":\"OATS\",\"qty\":2}')\nrequest(\"POST\", \"/orders\", body: '{\"sku\":\"RICE\",\"qty\":1}')\nrequest(\"POST\", \"/orders\", body: '{\"sku\":\"COFFEE\",\"qty\":1}')\nrequest(\"POST\", \"/orders\", body: '{\"sku\":')\nrequest(\"GET\", \"/orders/ord-2\")\nrequest(\"GET\", \"/orders/ord-9\")\nrequest(\"POST\", \"/orders/ord-1/cancel\")\nrequest(\"POST\", \"/orders/ord-1/cancel\")\nrequest(\"GET\", \"/orders?status=open\")\nrequest(\"GET\", \"/orders\", label: \"/orders (no key)\", key: nil)",
"deeper": "<p>The same ten lines as the Go and PHP versions, from about 120 lines of Ruby with no gems. Ruby's strengths show: <code>case [method, segments]</code> is the whole router, <code>rescue *STATUS_FOR.keys</code> is the whole error mapper, and <code>body in { sku: String, qty: Integer }</code> is the whole validator.</p>\n<p>To serve it for real, put <code>run Recover.new(RequireKey.new(OrderApp.new(OrderStore.new), ENV.fetch(\"API_KEY\")))</code> in a <code>config.ru</code> and start it with <code>rackup</code> (gems <code>rack</code>, <code>rackup</code> and <code>puma</code>). In Sinatra the router becomes <code>post \"/orders/:id/cancel\" do ... end</code>; in Rails, <code>resources :orders</code> plus a controller. The store is unchanged.</p>",
"terms": [
[
"in-memory testing",
"Calling a Rack app with a built env, no server or network."
],
[
"location header",
"Where a newly created resource lives."
],
[
"numeric ID sort",
"Sorting by the number inside an ID, not the string."
]
],
"mistakes": [
"Sorting IDs as strings (ord-10 before ord-2).",
"Mutating orders the caller can see without meaning to.",
"Forgetting 400 for invalid JSON."
],
"recap": [
"Store with domain errors.",
"case [method, segments] router.",
"STATUS_FOR table.",
"Middleware for keys and recovery."
],
"mac": "<p>On your Mac: <code>gem install rack rackup puma</code>, move the classes into <code>app.rb</code>, write a <code>config.ru</code> with <code>require_relative \"app\"</code> and <code>run Recover.new(RequireKey.new(OrderApp.new(OrderStore.new), \"k1\"))</code>, start <code>rackup -p 9292</code>, then try <code>curl -i -H \"X-API-Key: k1\" -H \"Content-Type: application/json\" -d '{\"sku\":\"OATS\",\"qty\":2}' localhost:9292/orders</code>.</p>",
"qs": [
{
"q": "Which status does cancelling ord-1 a second time return?",
"w": "Conflict.",
"a": "409"
},
{
"q": "What's the cents value of ord-1?",
"w": "2 × 349.",
"a": "698"
},
{
"q": "Why sort by delete_prefix(\"ord-\").to_i instead of the ID string?",
"w": "Numeric order.",
"o": [
"String order puts ord-10 before ord-2",
"Strings can't be sorted",
"It's required by JSON"
],
"a": 0
},
{
"q": "Which middleware returns the 401?",
"w": "Before the app is reached.",
"o": [
"RequireKey",
"Recover",
"OrderApp"
],
"a": 0
},
{
"q": "Which status does invalid JSON produce?",
"w": "Mapped from JSON::ParserError.",
"a": "400"
},
{
"q": "Why does the store raise NotFound instead of returning a 404?",
"w": "Separation of concerns.",
"o": [
"Status codes belong to the HTTP layer; the store stays reusable",
"Stores can't return numbers",
"Ruby requires exceptions"
],
"a": 0
}
],
"exOut": "ord-1,ord-10,ord-2\nord-1,ord-2,ord-10"
}
],
"predict": [
{
"c": "require \"json\"\nS = Struct.new(:a, :b) do\n  def to_json(*x) = to_h.to_json(*x)\nend\nputs JSON.generate([S.new(1, \"x\")])",
"o": [
"[{\"a\":1,\"b\":\"x\"}]",
"[\"#<struct S a=1, b=\\\"x\\\">\"]"
],
"a": "[{\"a\":1,\"b\":\"x\"}]",
"why": "to_json serializes as an object."
},
{
"c": "p \"/orders\".delete_prefix(\"/\").split(\"/\")",
"o": [
"[\"orders\"]",
"[\"\", \"orders\"]"
],
"a": "[\"orders\"]",
"why": "The prefix is removed first."
},
{
"c": "p \"\".split(\"/\")",
"o": [
"[]",
"[\"\"]"
],
"a": "[]",
"why": "Splitting an empty string gives an empty array."
},
{
"c": "ok = ({ sku: \"OATS\", qty: 2 } in { sku: String })\nputs ok",
"o": [
"true",
"false"
],
"a": "true",
"why": "Hash patterns allow extra keys."
},
{
"c": "ok = ([1, 2] in [Integer])\nputs ok",
"o": [
"false",
"true"
],
"a": "false",
"why": "Array patterns must match the length."
},
{
"c": "require \"uri\"\nputs URI.decode_www_form(\"a=1&a=2\").to_h[\"a\"]",
"o": [
"2",
"1"
],
"a": "2",
"why": "to_h keeps the last duplicate."
},
{
"c": "require \"erb\"\nputs ERB::Util.h(%q(say \"hi\"))",
"o": [
"say &quot;hi&quot;",
"say \"hi\""
],
"a": "say &quot;hi&quot;",
"why": "Quotes are escaped too."
},
{
"c": "app = ->(env) { [200, {}, [\"a\", \"b\"]] }\nputs app.call({})[2].join(\"-\")",
"o": [
"a-b",
"ab"
],
"a": "a-b",
"why": "join with a separator."
},
{
"c": "h = { \"content-type\" => \"text/plain\" }.merge({ \"location\" => \"/x\" })\nputs h.size",
"o": [
"2",
"1"
],
"a": "2",
"why": "merge adds the new key."
},
{
"c": "puts %w[ord-10 ord-9 ord-2].max_by { _1.delete_prefix(\"ord-\").to_i }",
"o": [
"ord-10",
"ord-9"
],
"a": "ord-10",
"why": "Numeric comparison."
}
],
"bugs": [
{
"c": "app = ->(env) { [200, {}, \"ok\"] }\n_, _, body = app.call({})\nbody.each { |chunk| puts chunk }",
"o": "ok",
"tip": "A Rack body must respond to each; a String doesn't. Return an array of strings.",
"fix": "app = ->(env) { [200, {}, [\"ok\"]] }\n_, _, body = app.call({})\nbody.each { |chunk| puts chunk }"
},
{
"c": "env = { \"HTTP_X_API_KEY\" => \"k1\" }\nkey = env[\"X-Api-Key\"]\nputs key == \"k1\" ? \"200\" : \"401\"",
"o": "200",
"tip": "Rack stores headers as HTTP_X_API_KEY; the HTTP spelling finds nothing.",
"fix": "env = { \"HTTP_X_API_KEY\" => \"k1\" }\nkey = env[\"HTTP_X_API_KEY\"]\nputs key == \"k1\" ? \"200\" : \"401\""
},
{
"c": "r = case [\"GET\", [\"orders\", \"ord-1\"]]\n    in [\"GET\", [\"orders\", *]] then \"list\"\n    in [\"GET\", [\"orders\", id]] then \"show #{id}\"\n    end\nputs r",
"o": "show ord-1",
"tip": "The catch-all route comes first and wins. Put the specific route first.",
"fix": "r = case [\"GET\", [\"orders\", \"ord-1\"]]\n    in [\"GET\", [\"orders\", id]] then \"show #{id}\"\n    in [\"GET\", [\"orders\", *]] then \"list\"\n    end\nputs r"
},
{
"c": "class Logs\n  def initialize(app) = @app = app\n  def call(env)\n    [200, {}, [\"logged\"]]\n  end\nend\nputs Logs.new(->(e) { [201, {}, [\"created\"]] }).call({})[0]",
"o": "201",
"tip": "The middleware never calls the inner app. Pass the request on.",
"fix": "class Logs\n  def initialize(app) = @app = app\n  def call(env)\n    @app.call(env)\n  end\nend\nputs Logs.new(->(e) { [201, {}, [\"created\"]] }).call({})[0]"
},
{
"c": "require \"erb\"\nname = \"<b>Ana</b>\"\nputs ERB.new(\"Hi <%= name %>\").result(binding)",
"o": "Hi &lt;b&gt;Ana&lt;/b&gt;",
"tip": "Plain ERB doesn't escape. Call ERB::Util.h on the value.",
"fix": "require \"erb\"\nname = \"<b>Ana</b>\"\nputs ERB.new(\"Hi <%= ERB::Util.h(name) %>\").result(binding)"
},
{
"c": "ids = %w[ord-10 ord-2 ord-1]\nputs ids.sort.join(\",\")",
"o": "ord-1,ord-2,ord-10",
"tip": "String sort puts ord-10 before ord-2. Sort by the number.",
"fix": "ids = %w[ord-10 ord-2 ord-1]\nputs ids.sort_by { _1.delete_prefix(\"ord-\").to_i }.join(\",\")"
},
{
"c": "require \"json\"\ndef handle(body)\n  [201, JSON.parse(body)[\"sku\"]]\nend\nputs handle('{\"sku\":').join(\" \")",
"o": "400 invalid JSON",
"tip": "Invalid JSON crashes the handler. Rescue JSON::ParserError and return 400.",
"fix": "require \"json\"\ndef handle(body)\n  [201, JSON.parse(body)[\"sku\"]]\nrescue JSON::ParserError\n  [400, \"invalid JSON\"]\nend\nputs handle('{\"sku\":').join(\" \")"
},
{
"c": "STATUS = { KeyError => 404 }\ndef run\n  yield\nrescue STATUS => e\n  STATUS[e.class]\nend\nputs run { {}.fetch(\"x\") }",
"o": "404",
"tip": "rescue needs exception classes, not a hash. Splat the keys.",
"fix": "STATUS = { KeyError => 404 }\ndef run\n  yield\nrescue *STATUS.keys => e\n  STATUS[e.class]\nend\nputs run { {}.fetch(\"x\") }"
}
]
});
