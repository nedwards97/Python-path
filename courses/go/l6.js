/* generated from course-src/go/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Building web services",
"blurb": "What Go is most used for: HTTP handlers and the ResponseWriter/Request pair, routing with ServeMux method and path patterns, JSON APIs with validation and proper status codes, middleware, HTTP clients with timeouts, and production concerns (server timeouts, request contexts, structured logging with slog), ending with an order-management API.",
"lessons": [
{
"t": "HTTP handlers",
"m": 14,
"b": "<p>Go's standard library includes a production-grade HTTP server. A <strong>handler</strong> is anything with <code>ServeHTTP(http.ResponseWriter, *http.Request)</code>; usually you write a function and adapt it with <code>http.HandlerFunc</code>:</p>\n<pre><code>func hello(w http.ResponseWriter, r *http.Request) {\n\tname := r.URL.Query().Get(\"name\")\n\tw.Header().Set(\"Content-Type\", \"text/plain\")\n\tw.WriteHeader(http.StatusOK)               // optional: 200 is the default\n\tfmt.Fprintf(w, \"Hello, %s!\\n\", name)\n}\n\nhttp.HandleFunc(\"/hello\", hello)\nlog.Fatal(http.ListenAndServe(\":8080\", nil))   // on your Mac</code></pre>\n<ul><li><code>ResponseWriter</code> is an <code>io.Writer</code>: anything you write becomes the body. Set headers <em>before</em> writing the body or calling WriteHeader.</li><li><code>*http.Request</code> has the method, URL, headers, body (an io.Reader) and a context.</li><li>Each request runs in its own goroutine, so handlers must be safe for concurrent use.</li><li><code>httptest.NewRecorder()</code> captures a handler's response in memory, which is how handlers are unit-tested (and how this lesson runs without opening a port).</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc hello(w http.ResponseWriter, r *http.Request) {\n\tname := r.URL.Query().Get(\"name\")\n\tif name == \"\" {\n\t\thttp.Error(w, \"name is required\", http.StatusBadRequest)\n\t\treturn\n\t}\n\tw.Header().Set(\"Content-Type\", \"text/plain; charset=utf-8\")\n\tfmt.Fprintf(w, \"Hello, %s! You sent a %s request.\\n\", name, r.Method)\n}\n\nfunc main() {\n\tfor _, target := range []string{\"/hello?name=Nigel\", \"/hello\"} {\n\t\treq := httptest.NewRequest(http.MethodGet, target, nil)\n\t\trec := httptest.NewRecorder()\n\t\thello(rec, req)\n\t\tfmt.Printf(\"%d %q %q\\n\", rec.Code, rec.Header().Get(\"Content-Type\"), rec.Body.String())\n\t}\n}",
"task": "<p>Write a handler <code>func storeHours(w http.ResponseWriter, r *http.Request)</code> that reads a <code>hour</code> query parameter (0–23, parsed with strconv), responds 400 with <code>http.Error(w, \"hour must be 0-23\", http.StatusBadRequest)</code> when missing or invalid, and otherwise writes <code>open</code> or <code>closed</code> (open 8 ≤ hour &lt; 21) with a <code>Content-Type</code> of <code>text/plain</code> and a custom header <code>X-Store: downtown</code>. Exercise it with httptest for hours 9, 22 and \"abc\", printing <code>status|X-Store|body</code> (body trimmed):</p>\n<pre><code>200|downtown|open\n200|downtown|closed\n400||hour must be 0-23</code></pre>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/func\\s+storeHours\\s*\\(\\s*w\\s+http\\.ResponseWriter\\s*,\\s*r\\s+\\*http\\.Request\\s*\\)/.test(code), \"Write storeHours(w http.ResponseWriter, r *http.Request).\");\nassert(/httptest\\.NewRecorder\\(\\)/.test(code) && /httptest\\.NewRequest\\(/.test(code), \"Test with httptest.NewRequest and NewRecorder.\");\nassert(out.trim() === \"200|downtown|open\\n200|downtown|closed\\n400||hour must be 0-23\", \"Check the three lines.\");",
"h": "h, err := strconv.Atoi(r.URL.Query().Get(\"hour\")); if err != nil || h < 0 || h > 23 { http.Error(w, \"hour must be 0-23\", http.StatusBadRequest); return }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc storeHours(w http.ResponseWriter, r *http.Request) {\n\th, err := strconv.Atoi(r.URL.Query().Get(\"hour\"))\n\tif err != nil || h < 0 || h > 23 {\n\t\thttp.Error(w, \"hour must be 0-23\", http.StatusBadRequest)\n\t\treturn\n\t}\n\tw.Header().Set(\"Content-Type\", \"text/plain\")\n\tw.Header().Set(\"X-Store\", \"downtown\")\n\tif h >= 8 && h < 21 {\n\t\tfmt.Fprintln(w, \"open\")\n\t} else {\n\t\tfmt.Fprintln(w, \"closed\")\n\t}\n}\n\nfunc main() {\n\tfor _, hour := range []string{\"9\", \"22\", \"abc\"} {\n\t\treq := httptest.NewRequest(http.MethodGet, \"/hours?hour=\"+hour, nil)\n\t\trec := httptest.NewRecorder()\n\t\tstoreHours(rec, req)\n\t\tfmt.Printf(\"%d|%s|%s\\n\", rec.Code, rec.Header().Get(\"X-Store\"), strings.TrimSpace(rec.Body.String()))\n\t}\n}",
"deeper": "<p>Headers set after the first body write are silently ignored, because the status line and headers have already been sent. Always set headers first, then write.</p>\n<p>On your Mac, register the handler with <code>http.HandleFunc(\"/hours\", storeHours)</code>, run <code>http.ListenAndServe(\":8080\", nil)</code>, and visit <code>http://localhost:8080/hours?hour=9</code>, or use <code>curl -i</code> to see the headers.</p>",
"terms": [
[
"handler",
"A value with ServeHTTP, or a function adapted by http.HandlerFunc."
],
[
"http.ResponseWriter",
"Writes the response headers, status and body."
],
[
"http.Request",
"The incoming request: method, URL, headers, body, context."
],
[
"httptest",
"Utilities for testing HTTP handlers and clients."
]
],
"mistakes": [
"Setting headers after writing the body.",
"Forgetting return after http.Error.",
"Sharing unsynchronised state between concurrent requests."
],
"recap": [
"func(w http.ResponseWriter, r *http.Request).",
"Headers, then status, then body.",
"http.Error for error responses.",
"httptest for tests."
],
"qs": [
{
"q": "What's the default status code if a handler writes a body without calling WriteHeader?",
"w": "http.StatusOK.",
"a": "200"
},
{
"q": "What happens to headers set after the body is written?",
"w": "Set headers first.",
"o": [
"They're ignored; headers were already sent",
"They're appended at the end",
"The server panics"
],
"a": 0
},
{
"q": "What's printed?",
"w": "StatusCreated is 201.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\th := func(w http.ResponseWriter, r *http.Request) {\n\t\tw.WriteHeader(http.StatusCreated)\n\t\tfmt.Fprint(w, r.URL.Query().Get(\"sku\"))\n\t}\n\trec := httptest.NewRecorder()\n\th(rec, httptest.NewRequest(\"POST\", \"/items?sku=OATS\", nil))\n\tfmt.Println(rec.Code, rec.Body.String())\n}",
"a": "201 OATS"
},
{
"q": "How are concurrent requests handled by net/http?",
"w": "Handlers must be concurrency-safe.",
"o": [
"Each request runs in its own goroutine",
"One at a time on the main goroutine",
"In a fixed pool of 4 threads"
],
"a": 0
},
{
"q": "Which helper writes a plain-text error response with a status code?",
"w": "http.Error(w, msg, code).",
"a": "http.Error"
},
{
"q": "Why use httptest.NewRecorder in tests?",
"w": "Fast, deterministic tests.",
"o": [
"It captures the response in memory without starting a server",
"It's required to compile handlers",
"It records network traffic"
],
"a": 0
}
],
"exOut": "200 \"text/plain; charset=utf-8\" \"Hello, Nigel! You sent a GET request.\\n\"\n400 \"text/plain; charset=utf-8\" \"name is required\\n\""
},
{
"t": "Routing with ServeMux",
"m": 12,
"b": "<p>Since Go 1.22, the standard <code>http.ServeMux</code> supports methods and path parameters in patterns, covering what used to need third-party routers:</p>\n<pre><code>mux := http.NewServeMux()\nmux.HandleFunc(\"GET /orders\", listOrders)\nmux.HandleFunc(\"POST /orders\", createOrder)\nmux.HandleFunc(\"GET /orders/{id}\", getOrder)       // r.PathValue(\"id\")\nmux.HandleFunc(\"DELETE /orders/{id}\", cancelOrder)\nmux.HandleFunc(\"GET /files/{path...}\", serveFile)  // wildcard to the end\nmux.HandleFunc(\"GET /{$}\", home)                   // exactly \"/\"\nhttp.ListenAndServe(\":8080\", mux)</code></pre>\n<ul><li>The most specific pattern wins: <code>/orders/{id}</code> beats <code>/orders/</code>.</li><li>A request to a known path with the wrong method gets <code>405 Method Not Allowed</code> automatically, with an <code>Allow</code> header; unknown paths get 404.</li><li>A pattern ending in <code>/</code> matches everything below it; use <code>{$}</code> to match only the exact path.</li><li>The mux is itself a handler, so it can be wrapped in middleware or tested with httptest.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /orders\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, \"list\") })\n\tmux.HandleFunc(\"GET /orders/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprint(w, \"order \", r.PathValue(\"id\"))\n\t})\n\tmux.HandleFunc(\"DELETE /orders/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tw.WriteHeader(http.StatusNoContent)\n\t})\n\tmux.HandleFunc(\"GET /{$}\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, \"home\") })\n\tfor _, tc := range [][2]string{{\"GET\", \"/\"}, {\"GET\", \"/orders\"}, {\"GET\", \"/orders/42\"}, {\"DELETE\", \"/orders/42\"}, {\"POST\", \"/orders/42\"}, {\"GET\", \"/nope\"}} {\n\t\trec := httptest.NewRecorder()\n\t\tmux.ServeHTTP(rec, httptest.NewRequest(tc[0], tc[1], nil))\n\t\tfmt.Printf(\"%s %s -> %d %q\\n\", tc[0], tc[1], rec.Code, rec.Body.String())\n\t}\n}",
"task": "<p>Build a mux for a store-locator API: <code>GET /stores</code> writes <code>3 stores</code>; <code>GET /stores/{id}</code> writes <code>store ID</code> or 404 via <code>http.NotFound</code> if the id isn't one of downtown, airport, harbor; <code>GET /stores/{id}/hours</code> writes <code>ID: 8-21</code> (same 404 rule); <code>GET /{$}</code> writes <code>store locator</code>. Send the requests in the starter through <code>mux.ServeHTTP</code> with httptest and print <code>METHOD PATH STATUS BODY</code> (body trimmed). Expected:</p>\n<pre><code>GET / 200 store locator\nGET /stores 200 3 stores\nGET /stores/airport 200 store airport\nGET /stores/mall 404 404 page not found\nGET /stores/harbor/hours 200 harbor: 8-21\nPOST /stores 405 Method Not Allowed</code></pre>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nvar stores = map[string]bool{\"downtown\": true, \"airport\": true, \"harbor\": true}\n\nfunc main() {\n\trequests := [][2]string{{\"GET\", \"/\"}, {\"GET\", \"/stores\"}, {\"GET\", \"/stores/airport\"}, {\"GET\", \"/stores/mall\"}, {\"GET\", \"/stores/harbor/hours\"}, {\"POST\", \"/stores\"}}\n\n}",
"ck": "assert(/HandleFunc\\(\\s*\"GET \\/stores\\/\\{id\\}\"/.test(code) && /HandleFunc\\(\\s*\"GET \\/stores\\/\\{id\\}\\/hours\"/.test(code), \"Register GET /stores/{id} and GET /stores/{id}/hours.\");\nassert(/r\\.PathValue\\(\\s*\"id\"\\s*\\)/.test(code), \"Read the id with r.PathValue(\\\"id\\\").\");\nassert(/\"GET \\/\\{\\$\\}\"/.test(code), \"Match exactly / with GET /{$}.\");\nassert(out.trim() === \"GET / 200 store locator\\nGET /stores 200 3 stores\\nGET /stores/airport 200 store airport\\nGET /stores/mall 404 404 page not found\\nGET /stores/harbor/hours 200 harbor: 8-21\\nPOST /stores 405 Method Not Allowed\", \"Check the six lines.\");",
"h": "id := r.PathValue(\"id\"); if !stores[id] { http.NotFound(w, r); return }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nvar stores = map[string]bool{\"downtown\": true, \"airport\": true, \"harbor\": true}\n\nfunc main() {\n\trequests := [][2]string{{\"GET\", \"/\"}, {\"GET\", \"/stores\"}, {\"GET\", \"/stores/airport\"}, {\"GET\", \"/stores/mall\"}, {\"GET\", \"/stores/harbor/hours\"}, {\"POST\", \"/stores\"}}\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /{$}\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprintln(w, \"store locator\") })\n\tmux.HandleFunc(\"GET /stores\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprintf(w, \"%d stores\\n\", len(stores)) })\n\tmux.HandleFunc(\"GET /stores/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tid := r.PathValue(\"id\")\n\t\tif !stores[id] {\n\t\t\thttp.NotFound(w, r)\n\t\t\treturn\n\t\t}\n\t\tfmt.Fprintln(w, \"store\", id)\n\t})\n\tmux.HandleFunc(\"GET /stores/{id}/hours\", func(w http.ResponseWriter, r *http.Request) {\n\t\tid := r.PathValue(\"id\")\n\t\tif !stores[id] {\n\t\t\thttp.NotFound(w, r)\n\t\t\treturn\n\t\t}\n\t\tfmt.Fprintf(w, \"%s: 8-21\\n\", id)\n\t})\n\tfor _, rq := range requests {\n\t\trec := httptest.NewRecorder()\n\t\tmux.ServeHTTP(rec, httptest.NewRequest(rq[0], rq[1], nil))\n\t\tfmt.Println(rq[0], rq[1], rec.Code, strings.TrimSpace(rec.Body.String()))\n\t}\n}",
"deeper": "<p>The 405 response comes from the mux itself: <code>/stores</code> exists for GET, so a POST to it is \"known path, wrong method\" rather than \"not found\". APIs that return 404 for wrong methods make debugging harder for their clients.</p>\n<p>Before Go 1.22, path parameters needed routers like gorilla/mux or chi. chi is still popular for its middleware ecosystem and route groups, but for most services the standard mux is now enough.</p>",
"terms": [
[
"ServeMux",
"The standard request router."
],
[
"route pattern",
"A method and path template like \"GET /orders/{id}\"."
],
[
"path value",
"A segment captured by {name}, read with r.PathValue."
],
[
"405 Method Not Allowed",
"The status for a known path with an unsupported method."
]
],
"mistakes": [
"Patterns ending in / that unintentionally match everything below.",
"Forgetting to validate path values.",
"Returning 404 instead of 405 for wrong methods."
],
"recap": [
"mux.HandleFunc(\"METHOD /path/{param}\", h).",
"r.PathValue(\"param\").",
"{$} exact match, {rest...} wildcard.",
"Automatic 404 and 405."
],
"qs": [
{
"q": "Which call reads {id} from the pattern \"GET /orders/{id}\"?",
"w": "Go 1.22+.",
"a": "r.PathValue(\"id\")"
},
{
"q": "What does the mux return for POST to a path registered only for GET?",
"w": "With an Allow header.",
"o": [
"405 Method Not Allowed",
"404 Not Found",
"200 OK"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The wildcard captures the rest.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /files/{path...}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprint(w, r.PathValue(\"path\"))\n\t})\n\trec := httptest.NewRecorder()\n\tmux.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/files/2026/nov/sales.csv\", nil))\n\tfmt.Println(rec.Body.String())\n}",
"a": "2026/nov/sales.csv"
},
{
"q": "Which pattern matches only the root path \"/\"?",
"w": "\"/\" alone matches everything.",
"o": [
"\"GET /{$}\"",
"\"GET /\"",
"\"GET *\""
],
"a": 0
},
{
"q": "When two patterns match, which wins?",
"w": "Precedence by specificity.",
"o": [
"The more specific one",
"The first registered",
"The last registered"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Unknown path.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /a\", func(w http.ResponseWriter, r *http.Request) {})\n\trec := httptest.NewRecorder()\n\tmux.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/b\", nil))\n\tfmt.Println(rec.Code)\n}",
"a": "404"
}
],
"exOut": "GET / -> 200 \"home\"\nGET /orders -> 200 \"list\"\nGET /orders/42 -> 200 \"order 42\"\nDELETE /orders/42 -> 204 \"\"\nPOST /orders/42 -> 405 \"Method Not Allowed\\n\"\nGET /nope -> 404 \"404 page not found\\n\""
},
{
"t": "JSON APIs",
"m": 16,
"b": "<p>A typical JSON endpoint decodes the request body into a struct, validates it, does the work, and encodes a response with the right status code:</p>\n<pre><code>func createOrder(w http.ResponseWriter, r *http.Request) {\n\tvar in CreateOrder\n\tdec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1&lt;&lt;20))   // limit body size\n\tdec.DisallowUnknownFields()\n\tif err := dec.Decode(&amp;in); err != nil {\n\t\twriteJSON(w, http.StatusBadRequest, ErrorBody{\"invalid JSON\"})\n\t\treturn\n\t}\n\tif msg := in.Validate(); msg != \"\" {\n\t\twriteJSON(w, http.StatusUnprocessableEntity, ErrorBody{msg})\n\t\treturn\n\t}\n\torder := store.Create(in)\n\tw.Header().Set(\"Location\", \"/orders/\"+order.ID)\n\twriteJSON(w, http.StatusCreated, order)\n}</code></pre>\n<ul><li>Status codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request (malformed), 404 Not Found, 409 Conflict, 422 Unprocessable Entity (valid JSON, invalid data), 500 Internal Server Error.</li><li>Use one helper (<code>writeJSON</code>) to set <code>Content-Type: application/json</code>, write the status and encode, so every response is consistent.</li><li>Return errors as JSON too (<code>{\"error\": \"...\"}</code>), never Go error strings that leak internals.</li><li>Limit request sizes with <code>http.MaxBytesReader</code>.</li></ul>",
"ex": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\ntype CreateOrder struct {\n\tSKU string `json:\"sku\"`\n\tQty int    `json:\"qty\"`\n}\n\ntype Order struct {\n\tID  string `json:\"id\"`\n\tSKU string `json:\"sku\"`\n\tQty int    `json:\"qty\"`\n}\n\ntype ErrorBody struct {\n\tError string `json:\"error\"`\n}\n\nfunc writeJSON(w http.ResponseWriter, status int, v any) {\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tw.WriteHeader(status)\n\tjson.NewEncoder(w).Encode(v)\n}\n\nfunc createOrder(w http.ResponseWriter, r *http.Request) {\n\tvar in CreateOrder\n\tdec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))\n\tdec.DisallowUnknownFields()\n\tif err := dec.Decode(&in); err != nil {\n\t\twriteJSON(w, http.StatusBadRequest, ErrorBody{\"invalid JSON\"})\n\t\treturn\n\t}\n\tif in.SKU == \"\" || in.Qty < 1 {\n\t\twriteJSON(w, http.StatusUnprocessableEntity, ErrorBody{\"sku and qty >= 1 required\"})\n\t\treturn\n\t}\n\to := Order{ID: \"ord-1\", SKU: in.SKU, Qty: in.Qty}\n\tw.Header().Set(\"Location\", \"/orders/\"+o.ID)\n\twriteJSON(w, http.StatusCreated, o)\n}\n\nfunc main() {\n\tfor _, body := range []string{`{\"sku\":\"OATS\",\"qty\":2}`, `{\"sku\":\"OATS\",\"qty\":0}`, `{\"sku\":`, `{\"sku\":\"TEA\",\"qty\":1,\"x\":1}`} {\n\t\trec := httptest.NewRecorder()\n\t\tcreateOrder(rec, httptest.NewRequest(\"POST\", \"/orders\", strings.NewReader(body)))\n\t\tfmt.Printf(\"%d %s %s\", rec.Code, rec.Header().Get(\"Location\"), rec.Body.String())\n\t}\n}",
"task": "<p>Write a <code>POST /quotes</code> handler for delivery quotes. Request JSON: <code>{\"miles\": number, \"items\": int, \"rush\": bool}</code>. Responses (all via a <code>writeJSON</code> helper): 400 <code>{\"error\":\"invalid JSON\"}</code> for undecodable bodies; 422 <code>{\"error\":\"miles must be 0-50\"}</code> or <code>{\"error\":\"items must be 1-20\"}</code>; otherwise 200 with <code>{\"cents\": C, \"eta_minutes\": M}</code> where cents = 299 + 60 per started mile (<code>math.Ceil</code>) + 50 per item beyond 3, +200 if rush; eta = 15 + 3 per started mile, halved (integer) if rush. Run the four bodies in the starter and print status and body for each:</p>\n<pre><code>200 {\"cents\":779,\"eta_minutes\":39}\n200 {\"cents\":779,\"eta_minutes\":12}\n422 {\"error\":\"miles must be 0-50\"}\n400 {\"error\":\"invalid JSON\"}</code></pre>",
"st": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"math\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc main() {\n\tbodies := []string{`{\"miles\": 7.5, \"items\": 3}`, `{\"miles\": 2.1, \"items\": 5, \"rush\": true}`, `{\"miles\": 80, \"items\": 1}`, `miles=3`}\n\n}",
"ck": "assert(/func\\s+writeJSON\\s*\\(/.test(code), \"Write a writeJSON helper.\");\nassert(/json\\.NewDecoder\\(/.test(code) && /\\.Decode\\(&/.test(code), \"Decode the body with json.NewDecoder(...).Decode(&in).\");\nassert(/StatusUnprocessableEntity/.test(code), \"Use 422 (http.StatusUnprocessableEntity) for invalid values.\");\nassert(out.trim() === \"200 {\\\"cents\\\":779,\\\"eta_minutes\\\":39}\\n200 {\\\"cents\\\":779,\\\"eta_minutes\\\":12}\\n422 {\\\"error\\\":\\\"miles must be 0-50\\\"}\\n400 {\\\"error\\\":\\\"invalid JSON\\\"}\", \"Check the four responses.\");",
"h": "m := int(math.Ceil(in.Miles)); cents := 299 + 60*m + 50*max(0, in.Items-3)",
"s": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"math\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\ntype QuoteRequest struct {\n\tMiles float64 `json:\"miles\"`\n\tItems int     `json:\"items\"`\n\tRush  bool    `json:\"rush\"`\n}\n\ntype Quote struct {\n\tCents      int `json:\"cents\"`\n\tETAMinutes int `json:\"eta_minutes\"`\n}\n\ntype ErrorBody struct {\n\tError string `json:\"error\"`\n}\n\nfunc writeJSON(w http.ResponseWriter, status int, v any) {\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tw.WriteHeader(status)\n\tjson.NewEncoder(w).Encode(v)\n}\n\nfunc quotes(w http.ResponseWriter, r *http.Request) {\n\tvar in QuoteRequest\n\tif err := json.NewDecoder(r.Body).Decode(&in); err != nil {\n\t\twriteJSON(w, http.StatusBadRequest, ErrorBody{\"invalid JSON\"})\n\t\treturn\n\t}\n\tif in.Miles < 0 || in.Miles > 50 {\n\t\twriteJSON(w, http.StatusUnprocessableEntity, ErrorBody{\"miles must be 0-50\"})\n\t\treturn\n\t}\n\tif in.Items < 1 || in.Items > 20 {\n\t\twriteJSON(w, http.StatusUnprocessableEntity, ErrorBody{\"items must be 1-20\"})\n\t\treturn\n\t}\n\tm := int(math.Ceil(in.Miles))\n\tq := Quote{Cents: 299 + 60*m + 50*max(0, in.Items-3), ETAMinutes: 15 + 3*m}\n\tif in.Rush {\n\t\tq.Cents += 200\n\t\tq.ETAMinutes /= 2\n\t}\n\twriteJSON(w, http.StatusOK, q)\n}\n\nfunc main() {\n\tbodies := []string{`{\"miles\": 7.5, \"items\": 3}`, `{\"miles\": 2.1, \"items\": 5, \"rush\": true}`, `{\"miles\": 80, \"items\": 1}`, `miles=3`}\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"POST /quotes\", quotes)\n\tfor _, b := range bodies {\n\t\trec := httptest.NewRecorder()\n\t\tmux.ServeHTTP(rec, httptest.NewRequest(\"POST\", \"/quotes\", strings.NewReader(b)))\n\t\tfmt.Println(rec.Code, strings.TrimSpace(rec.Body.String()))\n\t}\n}",
"deeper": "<p>7.5 miles is 8 started miles: 299 + 480 = 779, ETA 15 + 24 = 39. The rush quote: 2.1 miles is 3 started miles, so 299 + 180 + 100 (two items beyond 3) + 200 rush = 779, and the ETA of 24 minutes is halved to 12. Two different requests landing on the same price is a good reminder to test each rule separately; boundary rules like \"started mile\" and \"beyond 3\" are exactly where API bugs hide.</p>\n<p>400 versus 422 is a useful distinction for clients: 400 means \"I couldn't parse what you sent\", 422 means \"I understood it, but the values break the rules\", so a form can highlight the specific field.</p>",
"terms": [
[
"request body",
"The data sent with POST/PUT, read from r.Body."
],
[
"status code",
"The three-digit result of an HTTP request."
],
[
"422 Unprocessable Entity",
"Valid syntax but invalid values."
],
[
"MaxBytesReader",
"Limits how much of a request body can be read."
]
],
"mistakes": [
"Returning 200 with an error message in the body.",
"Unbounded request bodies.",
"Leaking internal error text to clients."
],
"recap": [
"Decode, validate, act, encode.",
"Consistent writeJSON helper.",
"Meaningful status codes.",
"JSON error bodies."
],
"qs": [
{
"q": "Which status code means a resource was created?",
"w": "Often with a Location header.",
"a": [
"201",
"201 Created"
]
},
{
"q": "What's the difference between 400 and 422?",
"w": "Helps clients react correctly.",
"o": [
"400: the request couldn't be parsed; 422: it parsed but the values are invalid",
"They're identical",
"422 is for server errors"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Encode adds a newline.",
"p": 1,
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\trec.Header().Set(\"Content-Type\", \"application/json\")\n\trec.WriteHeader(404)\n\tjson.NewEncoder(rec).Encode(map[string]string{\"error\": \"no such order\"})\n\tfmt.Print(rec.Code, \" \", rec.Body.String())\n}",
"a": "404 {\"error\":\"no such order\"}"
},
{
"q": "Why wrap r.Body with http.MaxBytesReader?",
"w": "Defence against abuse.",
"o": [
"To stop clients from sending huge bodies that exhaust memory",
"To decompress it",
"To make it faster"
],
"a": 0
},
{
"q": "Which status code should a successful DELETE with no body return?",
"w": "No body.",
"a": [
"204",
"204 No Content"
]
},
{
"q": "What Content-Type should JSON responses set?",
"w": "Clients rely on it.",
"o": [
"application/json",
"text/json",
"text/plain"
],
"a": 0
}
],
"exOut": "201 /orders/ord-1 {\"id\":\"ord-1\",\"sku\":\"OATS\",\"qty\":2}\n422  {\"error\":\"sku and qty \\u003e= 1 required\"}\n400  {\"error\":\"invalid JSON\"}\n400  {\"error\":\"invalid JSON\"}"
},
{
"t": "Middleware",
"m": 14,
"b": "<p><strong>Middleware</strong> wraps a handler to add behaviour before and after it: logging, authentication, panic recovery, request IDs, CORS, rate limiting. In Go it's just a function from handler to handler:</p>\n<pre><code>func logging(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tstart := time.Now()\n\t\tnext.ServeHTTP(w, r)                    // call the wrapped handler\n\t\tlog.Printf(\"%s %s %v\", r.Method, r.URL.Path, time.Since(start))\n\t})\n}\n\nhandler := recovery(logging(requireKey(mux)))   // outermost runs first</code></pre>\n<ul><li>To record the status code, wrap the ResponseWriter in a small struct that remembers what <code>WriteHeader</code> was called with.</li><li>Middleware can stop the chain by writing a response and not calling <code>next</code> (e.g. 401 Unauthorized).</li><li>Pass request-scoped values (like a request ID or authenticated user) through <code>r.WithContext(context.WithValue(...))</code> using an unexported key type.</li><li>Order matters: recovery outermost so it catches panics anywhere inside; auth before the handlers it protects.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\ntype statusRecorder struct {\n\thttp.ResponseWriter\n\tstatus int\n}\n\nfunc (s *statusRecorder) WriteHeader(code int) {\n\ts.status = code\n\ts.ResponseWriter.WriteHeader(code)\n}\n\nfunc logging(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\trec := &statusRecorder{ResponseWriter: w, status: 200}\n\t\tnext.ServeHTTP(rec, r)\n\t\tfmt.Printf(\"log: %s %s -> %d\\n\", r.Method, r.URL.Path, rec.status)\n\t})\n}\n\nfunc recovery(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tdefer func() {\n\t\t\tif err := recover(); err != nil {\n\t\t\t\thttp.Error(w, \"internal error\", http.StatusInternalServerError)\n\t\t\t}\n\t\t}()\n\t\tnext.ServeHTTP(w, r)\n\t})\n}\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /ok\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, \"fine\") })\n\tmux.HandleFunc(\"GET /boom\", func(w http.ResponseWriter, r *http.Request) { panic(\"bug\") })\n\th := logging(recovery(mux))\n\tfor _, p := range []string{\"/ok\", \"/boom\", \"/missing\"} {\n\t\trec := httptest.NewRecorder()\n\t\th.ServeHTTP(rec, httptest.NewRequest(\"GET\", p, nil))\n\t}\n}",
"task": "<p>Write two middlewares: <code>requireKey(next http.Handler) http.Handler</code> that responds 401 with <code>http.Error(w, \"missing or bad API key\", http.StatusUnauthorized)</code> unless the <code>X-API-Key</code> header equals <code>\"secret-123\"</code>, and <code>requestID(next http.Handler) http.Handler</code> that assigns sequential IDs (<code>req-1</code>, <code>req-2</code>… using an <code>atomic.Int64</code>), sets the response header <code>X-Request-ID</code>, and stores the ID in the request context under an unexported key type so the handler can read it. The handler writes <code>hello from req-N</code>. Chain them as <code>requestID(requireKey(mux))</code> and print status, the X-Request-ID header and the trimmed body for: a request with the key, one without, and another with the key:</p>\n<pre><code>200 req-1 hello from req-1\n401 req-2 missing or bad API key\n200 req-3 hello from req-3</code></pre>",
"st": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/func\\s+requireKey\\s*\\(\\s*next\\s+http\\.Handler\\s*\\)\\s*http\\.Handler/.test(code) && /func\\s+requestID\\s*\\(\\s*next\\s+http\\.Handler\\s*\\)\\s*http\\.Handler/.test(code), \"Write both middlewares as func(next http.Handler) http.Handler.\");\nassert(/context\\.WithValue/.test(code) && /type\\s+\\w+\\s+(struct\\{\\}|int|string)/.test(code), \"Store the ID with context.WithValue and an unexported key type.\");\nassert(out.trim() === \"200 req-1 hello from req-1\\n401 req-2 missing or bad API key\\n200 req-3 hello from req-3\", \"Check the three lines.\");",
"h": "id := fmt.Sprintf(\"req-%d\", counter.Add(1)); w.Header().Set(\"X-Request-ID\", id); next.ServeHTTP(w, r.WithContext(context.WithValue(r.Context(), idKey{}, id)))",
"s": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"sync/atomic\"\n)\n\ntype idKey struct{}\n\nvar counter atomic.Int64\n\nfunc requestID(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tid := fmt.Sprintf(\"req-%d\", counter.Add(1))\n\t\tw.Header().Set(\"X-Request-ID\", id)\n\t\tnext.ServeHTTP(w, r.WithContext(context.WithValue(r.Context(), idKey{}, id)))\n\t})\n}\n\nfunc requireKey(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tif r.Header.Get(\"X-API-Key\") != \"secret-123\" {\n\t\t\thttp.Error(w, \"missing or bad API key\", http.StatusUnauthorized)\n\t\t\treturn\n\t\t}\n\t\tnext.ServeHTTP(w, r)\n\t})\n}\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /hello\", func(w http.ResponseWriter, r *http.Request) {\n\t\tid, _ := r.Context().Value(idKey{}).(string)\n\t\tfmt.Fprintln(w, \"hello from\", id)\n\t})\n\th := requestID(requireKey(mux))\n\tfor _, key := range []string{\"secret-123\", \"\", \"secret-123\"} {\n\t\treq := httptest.NewRequest(\"GET\", \"/hello\", nil)\n\t\tif key != \"\" {\n\t\t\treq.Header.Set(\"X-API-Key\", key)\n\t\t}\n\t\trec := httptest.NewRecorder()\n\t\th.ServeHTTP(rec, req)\n\t\tfmt.Println(rec.Code, rec.Header().Get(\"X-Request-ID\"), strings.TrimSpace(rec.Body.String()))\n\t}\n}",
"deeper": "<p>Because requestID runs first, even rejected requests get an ID, which is what you want for tracing failures in logs. A context key of an unexported struct type can't collide with keys from other packages, unlike a plain string key.</p>\n<p>Real API-key checks compare in constant time (<code>subtle.ConstantTimeCompare</code>) so attackers can't learn the key byte by byte from response timing, and keys come from configuration or a secrets manager, never from source code.</p>",
"terms": [
[
"middleware",
"A function wrapping a handler to add behaviour around it."
],
[
"handler chain",
"Middlewares composed around a final handler."
],
[
"context value",
"Request-scoped data carried in the request's context."
],
[
"401 Unauthorized",
"The status for missing or invalid credentials."
]
],
"mistakes": [
"Forgetting to call next (or return after rejecting).",
"String context keys that can collide.",
"Recovery middleware placed inside others it should protect."
],
"recap": [
"func(next http.Handler) http.Handler.",
"Wrap ResponseWriter to capture status.",
"r.WithContext(context.WithValue(...)).",
"Order: recovery, logging, auth, handlers."
],
"qs": [
{
"q": "What's printed?",
"w": "Outermost runs first and finishes last.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc tag(name string, next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Print(name, \">\")\n\t\tnext.ServeHTTP(w, r)\n\t\tfmt.Print(\"<\", name)\n\t})\n}\n\nfunc main() {\n\tfinal := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { fmt.Print(\"H\") })\n\th := tag(\"A\", tag(\"B\", final))\n\th.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Println()\n}",
"a": "A>B>H<B<A"
},
{
"q": "How does middleware stop a request from reaching the handler?",
"w": "Short-circuit.",
"o": [
"It writes a response and doesn't call next.ServeHTTP",
"It panics",
"It returns an error value"
],
"a": 0
},
{
"q": "Why use an unexported struct type as a context key?",
"w": "Type identity.",
"o": [
"It can't collide with keys defined by other packages",
"Strings aren't allowed as keys",
"It's faster"
],
"a": 0
},
{
"q": "Where should panic-recovery middleware go in the chain?",
"w": "Wrap everything.",
"o": [
"Outermost, so it catches panics from everything inside",
"Innermost",
"It doesn't matter"
],
"a": 0
},
{
"q": "Which status code means missing or invalid credentials?",
"w": "403 means authenticated but forbidden.",
"a": [
"401",
"401 Unauthorized"
]
},
{
"q": "How can middleware learn the status code a handler wrote?",
"w": "ResponseWriter has no getter.",
"o": [
"Wrap the ResponseWriter in a type that records WriteHeader calls",
"Read it from the request",
"Call w.Status()"
],
"a": 0
}
],
"exOut": "log: GET /ok -> 200\nlog: GET /boom -> 500\nlog: GET /missing -> 404"
},
{
"t": "HTTP clients and timeouts",
"m": 14,
"b": "<p>Calling other services is the other half of web work. Always use an <code>http.Client</code> with a timeout; the default client has none and can hang forever.</p>\n<pre><code>client := &amp;http.Client{Timeout: 5 * time.Second}\n\nreq, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)\nreq.Header.Set(\"Accept\", \"application/json\")\nresp, err := client.Do(req)\nif err != nil { return err }               // network errors, timeouts\ndefer resp.Body.Close()                     // always close the body\nif resp.StatusCode != http.StatusOK {       // HTTP errors are NOT err\n\treturn fmt.Errorf(\"price service: %s\", resp.Status)\n}\nvar p Price\nerr = json.NewDecoder(resp.Body).Decode(&amp;p)</code></pre>\n<ul><li>A 404 or 500 response is not a Go error: <code>err</code> is nil and you must check <code>resp.StatusCode</code>.</li><li>Close the body (even if you don't read it) so the connection can be reused.</li><li>Reuse one client (it pools connections); don't create a client per request.</li><li><code>httptest.NewServer</code> starts a real local server for testing clients against controlled responses.</li><li>Retries: only for idempotent requests and transient failures (timeouts, 502/503/504), with backoff.</li></ul>",
"ex": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"time\"\n)\n\ntype Price struct {\n\tSKU   string `json:\"sku\"`\n\tCents int    `json:\"cents\"`\n}\n\nfunc main() {\n\tsrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tswitch r.URL.Path {\n\t\tcase \"/prices/OATS\":\n\t\t\tjson.NewEncoder(w).Encode(Price{\"OATS\", 349})\n\t\tcase \"/slow\":\n\t\t\ttime.Sleep(300 * time.Millisecond)\n\t\tdefault:\n\t\t\thttp.Error(w, \"no such sku\", http.StatusNotFound)\n\t\t}\n\t}))\n\tdefer srv.Close()\n\tclient := &http.Client{Timeout: 100 * time.Millisecond}\n\n\tresp, err := client.Get(srv.URL + \"/prices/OATS\")\n\tif err == nil {\n\t\tvar p Price\n\t\tjson.NewDecoder(resp.Body).Decode(&p)\n\t\tresp.Body.Close()\n\t\tfmt.Println(resp.StatusCode, p.SKU, p.Cents)\n\t}\n\tresp, err = client.Get(srv.URL + \"/prices/XXX\")\n\tfmt.Println(err, resp.StatusCode, resp.Status)\n\tresp.Body.Close()\n\t_, err = client.Get(srv.URL + \"/slow\")\n\tfmt.Println(err != nil)\n}",
"task": "<p>Write <code>func fetchStock(client *http.Client, base, sku string) (int, error)</code> that GETs <code>base + \"/stock/\" + sku</code>, closes the body, returns <code>fmt.Errorf(\"stock %s: %s\", sku, resp.Status)</code> for any non-200 status, decodes <code>{\"qty\": N}</code> otherwise, and wraps network errors as <code>fmt.Errorf(\"stock %s: %w\", sku, err)</code>. Test it against an <code>httptest.NewServer</code> that returns OATS 12, TEA 0, 404 for unknown SKUs, and sleeps 300 ms for SLOW, using a client with a 100 ms timeout. Print <code>OATS 12</code>, <code>TEA 0</code>, <code>error: stock XXX: 404 Not Found</code>, <code>SLOW timed out: true</code> (check the error with <code>errors.As</code> into a <code>net.Error</code> and its <code>Timeout()</code> method).</p>",
"st": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"net\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"time\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/&http\\.Client\\{\\s*Timeout:/.test(code), \"Create an http.Client with a Timeout.\");\nassert(/defer\\s+resp\\.Body\\.Close\\(\\)/.test(code), \"Close the response body.\");\nassert(/resp\\.StatusCode\\s*!=\\s*http\\.StatusOK/.test(code), \"Check resp.StatusCode.\");\nassert(out.trim() === \"OATS 12\\nTEA 0\\nerror: stock XXX: 404 Not Found\\nSLOW timed out: true\", \"Check the four lines.\");",
"h": "var ne net.Error; timedOut := errors.As(err, &ne) && ne.Timeout()",
"s": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"net\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"time\"\n)\n\nfunc fetchStock(client *http.Client, base, sku string) (int, error) {\n\tresp, err := client.Get(base + \"/stock/\" + sku)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf(\"stock %s: %w\", sku, err)\n\t}\n\tdefer resp.Body.Close()\n\tif resp.StatusCode != http.StatusOK {\n\t\treturn 0, fmt.Errorf(\"stock %s: %s\", sku, resp.Status)\n\t}\n\tvar body struct {\n\t\tQty int `json:\"qty\"`\n\t}\n\tif err := json.NewDecoder(resp.Body).Decode(&body); err != nil {\n\t\treturn 0, fmt.Errorf(\"stock %s: decoding: %w\", sku, err)\n\t}\n\treturn body.Qty, nil\n}\n\nfunc main() {\n\tstock := map[string]int{\"OATS\": 12, \"TEA\": 0}\n\tsrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tsku := r.URL.Path[len(\"/stock/\"):]\n\t\tif sku == \"SLOW\" {\n\t\t\ttime.Sleep(300 * time.Millisecond)\n\t\t\treturn\n\t\t}\n\t\tqty, ok := stock[sku]\n\t\tif !ok {\n\t\t\thttp.NotFound(w, r)\n\t\t\treturn\n\t\t}\n\t\tjson.NewEncoder(w).Encode(map[string]int{\"qty\": qty})\n\t}))\n\tdefer srv.Close()\n\tclient := &http.Client{Timeout: 100 * time.Millisecond}\n\tfor _, sku := range []string{\"OATS\", \"TEA\", \"XXX\"} {\n\t\tqty, err := fetchStock(client, srv.URL, sku)\n\t\tif err != nil {\n\t\t\tfmt.Println(\"error:\", err)\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Println(sku, qty)\n\t}\n\t_, err := fetchStock(client, srv.URL, \"SLOW\")\n\tvar ne net.Error\n\tfmt.Println(\"SLOW timed out:\", errors.As(err, &ne) && ne.Timeout())\n}",
"deeper": "<p>The 404 case returns a nil <code>err</code> from <code>client.Get</code>: the request succeeded at the network level, and the server answered \"not found\". Treating any response as success is one of the most common client bugs.</p>\n<p><code>%w</code> on the network error preserves the <code>net.Error</code> inside, so callers can still ask <code>Timeout()</code> after the error has been wrapped with context, which a retry policy would use to decide whether to try again.</p>",
"terms": [
[
"http.Client",
"Makes HTTP requests; holds timeout and connection pool settings."
],
[
"resp.Body",
"The response body stream; must be closed."
],
[
"net.Error",
"An interface for network errors, with Timeout()."
],
[
"idempotent",
"Safe to repeat without changing the result (GET, PUT, DELETE)."
]
],
"mistakes": [
"Using the default client with no timeout.",
"Not closing resp.Body (leaks connections).",
"Treating 4xx/5xx as success because err is nil."
],
"recap": [
"&http.Client{Timeout: ...}, reused.",
"defer resp.Body.Close().",
"Check StatusCode separately from err.",
"httptest.NewServer for client tests."
],
"qs": [
{
"q": "Does a 500 response make client.Get return a non-nil error?",
"w": "HTTP errors aren't Go errors.",
"o": [
"No, err is nil; check resp.StatusCode",
"Yes"
],
"a": 0
},
{
"q": "What timeout does http.DefaultClient have?",
"w": "Always set one.",
"o": [
"None",
"30 seconds",
"5 seconds"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A real local server.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"io\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tsrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tw.WriteHeader(http.StatusTeapot)\n\t\tfmt.Fprint(w, \"short and stout\")\n\t}))\n\tdefer srv.Close()\n\tresp, err := http.Get(srv.URL)\n\tif err != nil {\n\t\treturn\n\t}\n\tdefer resp.Body.Close()\n\tb, _ := io.ReadAll(resp.Body)\n\tfmt.Println(resp.StatusCode, string(b))\n}",
"a": "418 short and stout"
},
{
"q": "Why close resp.Body even if you don't read it?",
"w": "Connection pooling.",
"o": [
"So the underlying connection can be reused or released",
"Go won't compile otherwise",
"To get the status code"
],
"a": 0
},
{
"q": "Which requests are safe to retry automatically?",
"w": "Avoid double charges.",
"o": [
"Idempotent ones like GET, after transient failures",
"All POSTs",
"None"
],
"a": 0
},
{
"q": "Which function creates a request carrying a context (for cancellation)?",
"w": "Then client.Do(req).",
"a": "http.NewRequestWithContext"
}
],
"exOut": "200 OATS 349\n<nil> 404 404 Not Found\ntrue"
},
{
"t": "Production concerns: timeouts, shutdown and slog",
"m": 14,
"b": "<p>A server that works on your laptop needs a few more things in production:</p>\n<pre><code>srv := &amp;http.Server{\n\tAddr:              \":8080\",\n\tHandler:           handler,\n\tReadHeaderTimeout: 5 * time.Second,     // defends against slow clients\n\tReadTimeout:       10 * time.Second,\n\tWriteTimeout:      15 * time.Second,\n\tIdleTimeout:       60 * time.Second,\n}\ngo srv.ListenAndServe()\n&lt;-ctx.Done()                                // e.g. on SIGTERM via signal.NotifyContext\nsrv.Shutdown(context.WithTimeout(...))      // graceful: finish in-flight requests\n\nlogger := slog.New(slog.NewJSONHandler(os.Stdout, nil))\nlogger.Info(\"order created\", \"id\", id, \"cents\", total)</code></pre>\n<ul><li>Never deploy with bare <code>http.ListenAndServe</code>: it has no timeouts.</li><li>Graceful shutdown lets in-flight requests finish before the process exits (important behind load balancers and in Kubernetes).</li><li><code>log/slog</code> (Go 1.21+) writes structured logs (key-value pairs, JSON in production) that log systems can search and aggregate.</li><li>Configuration from environment variables (<code>os.Getenv(\"PORT\")</code>), health-check endpoints (<code>GET /healthz</code>), and metrics are standard extras.</li><li>Handlers should respect <code>r.Context()</code>: it's cancelled when the client goes away or the server shuts down.</li></ul>",
"ex": "package main\n\nimport (\n\t\"log/slog\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"os\"\n\t\"time\"\n)\n\nfunc main() {\n\tlogger := slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{\n\t\tReplaceAttr: func(groups []string, a slog.Attr) slog.Attr {\n\t\t\tif a.Key == slog.TimeKey {\n\t\t\t\treturn slog.Attr{}\n\t\t\t}\n\t\t\treturn a\n\t\t},\n\t}))\n\tlogger.Info(\"server starting\", \"port\", 8080, \"env\", \"dev\")\n\tlogger.Warn(\"low stock\", \"sku\", \"OATS\", \"qty\", 2)\n\n\tsrv := &http.Server{\n\t\tHandler:           http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { w.Write([]byte(\"ok\")) }),\n\t\tReadHeaderTimeout: 5 * time.Second,\n\t\tWriteTimeout:      15 * time.Second,\n\t}\n\trec := httptest.NewRecorder()\n\tsrv.Handler.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/healthz\", nil))\n\tlogger.Info(\"health check\", \"status\", rec.Code, \"body\", rec.Body.String())\n}",
"task": "<p>Add structured logging to a handler. Create a <code>slog.Logger</code> with <code>slog.NewTextHandler(os.Stdout, opts)</code> where <code>opts.ReplaceAttr</code> drops the time key (so output is deterministic). Write middleware <code>func logRequests(logger *slog.Logger, next http.Handler) http.Handler</code> that logs at Info for status &lt; 400 and Warn for ≥ 400, with keys <code>method</code>, <code>path</code> and <code>status</code> (use a status-recording ResponseWriter wrapper). Serve <code>GET /healthz</code> (200 <code>ok</code>) and let other paths 404. Send GET /healthz and GET /admin. Expected:</p>\n<pre><code>level=INFO msg=request method=GET path=/healthz status=200\nlevel=WARN msg=request method=GET path=/admin status=404</code></pre>",
"st": "package main\n\nimport (\n\t\"log/slog\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"os\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/slog\\.NewTextHandler/.test(code) && /ReplaceAttr/.test(code), \"Use slog.NewTextHandler with ReplaceAttr to drop the time.\");\nassert(/func\\s+logRequests\\s*\\(\\s*logger\\s+\\*slog\\.Logger\\s*,\\s*next\\s+http\\.Handler\\s*\\)\\s*http\\.Handler/.test(code), \"Write logRequests(logger *slog.Logger, next http.Handler) http.Handler.\");\nassert(out.trim() === \"level=INFO msg=request method=GET path=/healthz status=200\\nlevel=WARN msg=request method=GET path=/admin status=404\", \"Check the two log lines.\");",
"h": "level := slog.LevelInfo; if rec.status >= 400 { level = slog.LevelWarn }; logger.Log(r.Context(), level, \"request\", \"method\", r.Method, \"path\", r.URL.Path, \"status\", rec.status)",
"s": "package main\n\nimport (\n\t\"log/slog\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"os\"\n)\n\ntype statusRecorder struct {\n\thttp.ResponseWriter\n\tstatus int\n}\n\nfunc (s *statusRecorder) WriteHeader(code int) {\n\ts.status = code\n\ts.ResponseWriter.WriteHeader(code)\n}\n\nfunc logRequests(logger *slog.Logger, next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\trec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}\n\t\tnext.ServeHTTP(rec, r)\n\t\tlevel := slog.LevelInfo\n\t\tif rec.status >= 400 {\n\t\t\tlevel = slog.LevelWarn\n\t\t}\n\t\tlogger.Log(r.Context(), level, \"request\", \"method\", r.Method, \"path\", r.URL.Path, \"status\", rec.status)\n\t})\n}\n\nfunc main() {\n\tlogger := slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{\n\t\tReplaceAttr: func(groups []string, a slog.Attr) slog.Attr {\n\t\t\tif a.Key == slog.TimeKey {\n\t\t\t\treturn slog.Attr{}\n\t\t\t}\n\t\t\treturn a\n\t\t},\n\t}))\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /healthz\", func(w http.ResponseWriter, r *http.Request) { w.Write([]byte(\"ok\")) })\n\th := logRequests(logger, mux)\n\tfor _, p := range []string{\"/healthz\", \"/admin\"} {\n\t\th.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest(\"GET\", p, nil))\n\t}\n}",
"deeper": "<p>In production, swap <code>NewTextHandler</code> for <code>NewJSONHandler</code> and keep the time: log pipelines (Datadog, Loki, CloudWatch) parse each line's keys, so you can query \"all WARN requests for path=/admin in the last hour\".</p>\n<p>Logging every request at Info can be expensive at high volume; services often sample successful requests and always log failures. Never log secrets, API keys or full card numbers.</p>",
"terms": [
[
"graceful shutdown",
"Stopping a server after in-flight requests finish."
],
[
"structured logging",
"Logs as key-value pairs rather than free text."
],
[
"log/slog",
"Go's standard structured logging package."
],
[
"health check",
"An endpoint load balancers poll to see if an instance is up."
]
],
"mistakes": [
"Servers with no timeouts.",
"Killing the process without Shutdown.",
"Unstructured printf logs that can't be queried."
],
"recap": [
"http.Server with timeouts.",
"Shutdown on signal.",
"slog key-value logs.",
"Health checks and env configuration."
],
"qs": [
{
"q": "Why set ReadHeaderTimeout on an http.Server?",
"w": "Slowloris defence.",
"o": [
"To stop slow or malicious clients from holding connections open forever",
"To speed up handlers",
"It's required to start the server"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Key-value text output.",
"p": 1,
"c": "package main\n\nimport (\n\t\"log/slog\"\n\t\"os\"\n)\n\nfunc main() {\n\topts := &slog.HandlerOptions{ReplaceAttr: func(g []string, a slog.Attr) slog.Attr {\n\t\tif a.Key == slog.TimeKey {\n\t\t\treturn slog.Attr{}\n\t\t}\n\t\treturn a\n\t}}\n\tslog.New(slog.NewTextHandler(os.Stdout, opts)).Info(\"sale\", \"sku\", \"OATS\", \"qty\", 2)\n}",
"a": "level=INFO msg=sale sku=OATS qty=2"
},
{
"q": "Which method stops an http.Server gracefully?",
"w": "Finishes in-flight requests.",
"a": [
"Shutdown",
"srv.Shutdown"
]
},
{
"q": "Which slog handler should production services typically use?",
"w": "Machine-parseable.",
"o": [
"NewJSONHandler",
"NewTextHandler always",
"fmt.Println"
],
"a": 0
},
{
"q": "What is a health-check endpoint for?",
"w": "GET /healthz.",
"o": [
"Letting load balancers and orchestrators know an instance can serve traffic",
"Collecting user health data",
"Logging errors"
],
"a": 0
},
{
"q": "Why shouldn't you deploy with bare http.ListenAndServe?",
"w": "Use an http.Server.",
"o": [
"It has no timeouts",
"It doesn't support HTTPS ever",
"It can't use a mux"
],
"a": 0
}
],
"exOut": "level=INFO msg=\"server starting\" port=8080 env=dev\nlevel=WARN msg=\"low stock\" sku=OATS qty=2\nlevel=INFO msg=\"health check\" status=200 body=ok"
},
{
"t": "Level project: an order-management API",
"m": 45,
"project": true,
"b": "<p>Build a small but realistic JSON API for store orders, tested entirely in memory with httptest. Requirements:</p>\n<ul><li>An <code>OrderStore</code> with a <code>sync.Mutex</code>, a map of orders and a sequential ID counter (<code>ord-1</code>, …). Prices come from a fixed catalog (OATS 349, TEA 450, RICE 899).</li><li>Routes (Go 1.22 mux): <code>POST /orders</code> (create; 201 with Location header; 422 for unknown SKU or qty outside 1–99; 400 for bad JSON), <code>GET /orders/{id}</code> (200 or 404), <code>POST /orders/{id}/cancel</code> (200; 409 Conflict if already cancelled), <code>GET /orders?status=open</code> (list, sorted by ID).</li><li>Middleware: requireKey (<code>X-API-Key: k1</code>, else 401) and recovery.</li><li>All responses JSON via one writeJSON helper; errors as <code>{\"error\": \"...\"}</code>.</li><li>A <code>do(method, path, body)</code> test helper prints <code>METHOD PATH -&gt; STATUS BODY</code>.</li></ul>\n<p>The demo must print:</p>\n<pre><code>POST /orders -> 201 {\"id\":\"ord-1\",\"sku\":\"OATS\",\"qty\":2,\"cents\":698,\"status\":\"open\"}\nPOST /orders -> 201 {\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}\nPOST /orders -> 422 {\"error\":\"unknown sku \\\"COFFEE\\\"\"}\nPOST /orders -> 400 {\"error\":\"invalid JSON\"}\nGET /orders/ord-2 -> 200 {\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}\nGET /orders/ord-9 -> 404 {\"error\":\"order not found\"}\nPOST /orders/ord-1/cancel -> 200 {\"id\":\"ord-1\",\"sku\":\"OATS\",\"qty\":2,\"cents\":698,\"status\":\"cancelled\"}\nPOST /orders/ord-1/cancel -> 409 {\"error\":\"order already cancelled\"}\nGET /orders?status=open -> 200 [{\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}]\nGET /orders (no key) -> 401 {\"error\":\"missing or bad API key\"}</code></pre>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"POST /orders/{id}/cancel\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprint(w, \"cancel \", r.PathValue(\"id\"))\n\t})\n\trec := httptest.NewRecorder()\n\tmux.ServeHTTP(rec, httptest.NewRequest(\"POST\", \"/orders/ord-7/cancel\", strings.NewReader(\"\")))\n\tfmt.Println(rec.Code, rec.Body.String())\n}",
"task": "<p>Implement the API so the demo output matches exactly. Keep handlers thin: decode and validate in the handler, keep state changes in OrderStore methods.</p>",
"st": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"slices\"\n\t\"strings\"\n\t\"sync\"\n)\n\nvar catalog = map[string]int{\"OATS\": 349, \"TEA\": 450, \"RICE\": 899}\n\nfunc main() {\n\n}",
"ck": "assert(/sync\\.Mutex/.test(code), \"Protect the store with a sync.Mutex.\");\nassert(/\"POST \\/orders\\/\\{id\\}\\/cancel\"/.test(code) && /\"GET \\/orders\\/\\{id\\}\"/.test(code), \"Register the routes with Go 1.22 patterns.\");\nassert(/StatusConflict/.test(code), \"Return 409 Conflict for double cancellation.\");\nassert(/func\\s+writeJSON\\s*\\(/.test(code), \"Use a single writeJSON helper.\");\nconst want = \"POST /orders -> 201 {\\\"id\\\":\\\"ord-1\\\",\\\"sku\\\":\\\"OATS\\\",\\\"qty\\\":2,\\\"cents\\\":698,\\\"status\\\":\\\"open\\\"}\\nPOST /orders -> 201 {\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}\\nPOST /orders -> 422 {\\\"error\\\":\\\"unknown sku \\\\\\\"COFFEE\\\\\\\"\\\"}\\nPOST /orders -> 400 {\\\"error\\\":\\\"invalid JSON\\\"}\\nGET /orders/ord-2 -> 200 {\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}\\nGET /orders/ord-9 -> 404 {\\\"error\\\":\\\"order not found\\\"}\\nPOST /orders/ord-1/cancel -> 200 {\\\"id\\\":\\\"ord-1\\\",\\\"sku\\\":\\\"OATS\\\",\\\"qty\\\":2,\\\"cents\\\":698,\\\"status\\\":\\\"cancelled\\\"}\\nPOST /orders/ord-1/cancel -> 409 {\\\"error\\\":\\\"order already cancelled\\\"}\\nGET /orders?status=open -> 200 [{\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}]\\nGET /orders (no key) -> 401 {\\\"error\\\":\\\"missing or bad API key\\\"}\";\nassert(out.trim() === want, \"Check every response line.\");",
"h": "func (s *OrderStore) Cancel(id string) (Order, error) { s.mu.Lock(); defer s.mu.Unlock(); o, ok := s.orders[id]; if !ok { return Order{}, errNotFound }; if o.Status == \"cancelled\" { return o, errCancelled }; o.Status = \"cancelled\"; s.orders[id] = o; return o, nil }",
"s": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"slices\"\n\t\"strings\"\n\t\"sync\"\n)\n\nvar catalog = map[string]int{\"OATS\": 349, \"TEA\": 450, \"RICE\": 899}\n\nvar (\n\terrNotFound  = errors.New(\"order not found\")\n\terrCancelled = errors.New(\"order already cancelled\")\n)\n\ntype Order struct {\n\tID     string `json:\"id\"`\n\tSKU    string `json:\"sku\"`\n\tQty    int    `json:\"qty\"`\n\tCents  int    `json:\"cents\"`\n\tStatus string `json:\"status\"`\n}\n\ntype OrderStore struct {\n\tmu     sync.Mutex\n\torders map[string]Order\n\tnext   int\n}\n\nfunc NewOrderStore() *OrderStore { return &OrderStore{orders: map[string]Order{}} }\n\nfunc (s *OrderStore) Create(sku string, qty int) Order {\n\ts.mu.Lock()\n\tdefer s.mu.Unlock()\n\ts.next++\n\to := Order{ID: fmt.Sprintf(\"ord-%d\", s.next), SKU: sku, Qty: qty, Cents: catalog[sku] * qty, Status: \"open\"}\n\ts.orders[o.ID] = o\n\treturn o\n}\n\nfunc (s *OrderStore) Get(id string) (Order, error) {\n\ts.mu.Lock()\n\tdefer s.mu.Unlock()\n\to, ok := s.orders[id]\n\tif !ok {\n\t\treturn Order{}, errNotFound\n\t}\n\treturn o, nil\n}\n\nfunc (s *OrderStore) Cancel(id string) (Order, error) {\n\ts.mu.Lock()\n\tdefer s.mu.Unlock()\n\to, ok := s.orders[id]\n\tif !ok {\n\t\treturn Order{}, errNotFound\n\t}\n\tif o.Status == \"cancelled\" {\n\t\treturn o, errCancelled\n\t}\n\to.Status = \"cancelled\"\n\ts.orders[id] = o\n\treturn o, nil\n}\n\nfunc (s *OrderStore) List(status string) []Order {\n\ts.mu.Lock()\n\tdefer s.mu.Unlock()\n\tout := []Order{}\n\tfor _, o := range s.orders {\n\t\tif status == \"\" || o.Status == status {\n\t\t\tout = append(out, o)\n\t\t}\n\t}\n\tslices.SortFunc(out, func(a, b Order) int { return strings.Compare(a.ID, b.ID) })\n\treturn out\n}\n\ntype errorBody struct {\n\tError string `json:\"error\"`\n}\n\nfunc writeJSON(w http.ResponseWriter, status int, v any) {\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tw.WriteHeader(status)\n\tjson.NewEncoder(w).Encode(v)\n}\n\nfunc requireKey(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tif r.Header.Get(\"X-API-Key\") != \"k1\" {\n\t\t\twriteJSON(w, http.StatusUnauthorized, errorBody{\"missing or bad API key\"})\n\t\t\treturn\n\t\t}\n\t\tnext.ServeHTTP(w, r)\n\t})\n}\n\nfunc recovery(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tdefer func() {\n\t\t\tif recover() != nil {\n\t\t\t\twriteJSON(w, http.StatusInternalServerError, errorBody{\"internal error\"})\n\t\t\t}\n\t\t}()\n\t\tnext.ServeHTTP(w, r)\n\t})\n}\n\nfunc routes(store *OrderStore) http.Handler {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"POST /orders\", func(w http.ResponseWriter, r *http.Request) {\n\t\tvar in struct {\n\t\t\tSKU string `json:\"sku\"`\n\t\t\tQty int    `json:\"qty\"`\n\t\t}\n\t\tif err := json.NewDecoder(r.Body).Decode(&in); err != nil {\n\t\t\twriteJSON(w, http.StatusBadRequest, errorBody{\"invalid JSON\"})\n\t\t\treturn\n\t\t}\n\t\tif _, ok := catalog[in.SKU]; !ok {\n\t\t\twriteJSON(w, http.StatusUnprocessableEntity, errorBody{fmt.Sprintf(\"unknown sku %q\", in.SKU)})\n\t\t\treturn\n\t\t}\n\t\tif in.Qty < 1 || in.Qty > 99 {\n\t\t\twriteJSON(w, http.StatusUnprocessableEntity, errorBody{\"qty must be 1-99\"})\n\t\t\treturn\n\t\t}\n\t\to := store.Create(in.SKU, in.Qty)\n\t\tw.Header().Set(\"Location\", \"/orders/\"+o.ID)\n\t\twriteJSON(w, http.StatusCreated, o)\n\t})\n\tmux.HandleFunc(\"GET /orders/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\to, err := store.Get(r.PathValue(\"id\"))\n\t\tif err != nil {\n\t\t\twriteJSON(w, http.StatusNotFound, errorBody{err.Error()})\n\t\t\treturn\n\t\t}\n\t\twriteJSON(w, http.StatusOK, o)\n\t})\n\tmux.HandleFunc(\"POST /orders/{id}/cancel\", func(w http.ResponseWriter, r *http.Request) {\n\t\to, err := store.Cancel(r.PathValue(\"id\"))\n\t\tswitch {\n\t\tcase errors.Is(err, errNotFound):\n\t\t\twriteJSON(w, http.StatusNotFound, errorBody{err.Error()})\n\t\tcase errors.Is(err, errCancelled):\n\t\t\twriteJSON(w, http.StatusConflict, errorBody{err.Error()})\n\t\tdefault:\n\t\t\twriteJSON(w, http.StatusOK, o)\n\t\t}\n\t})\n\tmux.HandleFunc(\"GET /orders\", func(w http.ResponseWriter, r *http.Request) {\n\t\twriteJSON(w, http.StatusOK, store.List(r.URL.Query().Get(\"status\")))\n\t})\n\treturn recovery(requireKey(mux))\n}\n\nfunc main() {\n\th := routes(NewOrderStore())\n\tdo := func(method, path, body, label string, key bool) {\n\t\treq := httptest.NewRequest(method, path, strings.NewReader(body))\n\t\tif key {\n\t\t\treq.Header.Set(\"X-API-Key\", \"k1\")\n\t\t}\n\t\trec := httptest.NewRecorder()\n\t\th.ServeHTTP(rec, req)\n\t\tif label == \"\" {\n\t\t\tlabel = path\n\t\t}\n\t\tfmt.Printf(\"%s %s -> %d %s\\n\", method, label, rec.Code, strings.TrimSpace(rec.Body.String()))\n\t}\n\tdo(\"POST\", \"/orders\", `{\"sku\":\"OATS\",\"qty\":2}`, \"\", true)\n\tdo(\"POST\", \"/orders\", `{\"sku\":\"RICE\",\"qty\":1}`, \"\", true)\n\tdo(\"POST\", \"/orders\", `{\"sku\":\"COFFEE\",\"qty\":1}`, \"\", true)\n\tdo(\"POST\", \"/orders\", `{\"sku\":`, \"\", true)\n\tdo(\"GET\", \"/orders/ord-2\", \"\", \"\", true)\n\tdo(\"GET\", \"/orders/ord-9\", \"\", \"\", true)\n\tdo(\"POST\", \"/orders/ord-1/cancel\", \"\", \"\", true)\n\tdo(\"POST\", \"/orders/ord-1/cancel\", \"\", \"\", true)\n\tdo(\"GET\", \"/orders?status=open\", \"\", \"\", true)\n\tdo(\"GET\", \"/orders\", \"\", \"/orders (no key)\", false)\n}",
"deeper": "<p>The handlers translate domain errors into HTTP: <code>errNotFound</code> → 404, <code>errCancelled</code> → 409. Keeping that mapping at the edge means OrderStore knows nothing about HTTP and could be reused by a CLI or a gRPC service.</p>\n<p>json.Encoder escapes the inner quotes in <code>unknown sku \"COFFEE\"</code> as <code>\\\"</code>. Note that it also escapes &lt;, &gt; and &amp; by default (as <code><</code> etc.) for safe embedding in HTML; <code>enc.SetEscapeHTML(false)</code> turns that off.</p>\n<p>On your Mac, put <code>routes(store)</code> in an <code>http.Server</code> with timeouts, run it, and exercise it with curl: <code>curl -i -H 'X-API-Key: k1' -d '{\"sku\":\"OATS\",\"qty\":2}' localhost:8080/orders</code>.</p>",
"terms": [
[
"REST-style API",
"Resources addressed by URL and manipulated with HTTP methods."
],
[
"409 Conflict",
"The request conflicts with the resource's current state."
],
[
"domain error",
"An error in business terms, mapped to HTTP at the edge."
]
],
"mistakes": [
"Business logic tangled into handlers.",
"Unprotected shared maps across concurrent requests.",
"Inconsistent error formats between endpoints."
],
"recap": [
"Store with a mutex; handlers decode/validate/respond.",
"Go 1.22 routes with path values.",
"Middleware for auth and recovery.",
"httptest to exercise every path."
],
"mac": "<p>On your Mac, move the store and routes into a package, write <code>api_test.go</code> with a table of requests and expected statuses, and run <code>go test -race ./...</code>.</p>",
"qs": [
{
"q": "What status does cancelling an already-cancelled order return?",
"w": "State conflict.",
"a": [
"409",
"409 Conflict"
]
},
{
"q": "Why does OrderStore return errNotFound rather than writing a 404 itself?",
"w": "Separation of concerns.",
"o": [
"It keeps the store independent of HTTP; handlers map errors to statuses",
"Stores can't import net/http",
"404 isn't a valid error"
],
"a": 0
},
{
"q": "What's ord-1's total for 2 × OATS at 349?",
"w": "Cents from the catalog.",
"a": "698"
},
{
"q": "Why does List sort the orders by ID?",
"w": "Stable API output.",
"o": [
"Map iteration order is random; sorting makes responses deterministic",
"JSON requires sorted arrays",
"To find duplicates"
],
"a": 0
},
{
"q": "What header points a client at a newly created resource?",
"w": "Sent with 201.",
"o": [
"Location",
"Content-Location",
"Link"
],
"a": 0
},
{
"q": "Why protect OrderStore with a mutex?",
"w": "Shared map writes.",
"o": [
"Handlers run concurrently, one goroutine per request",
"JSON encoding requires it",
"To make IDs random"
],
"a": 0
}
],
"exOut": "200 cancel ord-7"
}
],
"predict": [
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thttp.Error(rec, \"nope\", http.StatusForbidden)\n\tfmt.Print(rec.Code, \" \", rec.Body.String())\n}",
"o": [
"403 nope",
"401 nope"
],
"a": "403 nope",
"why": "Forbidden is 403."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n)\n\nfunc main() {\n\tfmt.Println(http.StatusText(404), http.StatusText(422))\n}",
"o": [
"Not Found Unprocessable Entity",
"NotFound UnprocessableEntity"
],
"a": "Not Found Unprocessable Entity",
"why": "Standard reason phrases."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\treq := httptest.NewRequest(\"GET\", \"/search?q=oat+milk&page=2\", nil)\n\tq := req.URL.Query()\n\tfmt.Println(q.Get(\"q\"), q.Get(\"page\"), q.Get(\"missing\") == \"\")\n}",
"o": [
"oat milk 2 true",
"oat+milk 2 true"
],
"a": "oat milk 2 true",
"why": "+ decodes to a space."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\tfmt.Fprint(rec, \"body first\")\n\trec.WriteHeader(500)\n\tfmt.Println(rec.Code)\n}",
"o": [
"200",
"500"
],
"a": "200",
"why": "Writing the body sent 200 already."
},
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tvar v struct{ Qty int }\n\terr := json.NewDecoder(strings.NewReader(`{\"qty\": 3}`)).Decode(&v)\n\tfmt.Println(v.Qty, err)\n}",
"o": [
"3 <nil>",
"0 <nil>"
],
"a": "3 <nil>",
"why": "Field matching is case-insensitive."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /items/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprint(w, len(r.PathValue(\"id\")))\n\t})\n\trec := httptest.NewRecorder()\n\tmux.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/items/OATS\", nil))\n\tfmt.Println(rec.Body.String())\n}",
"o": [
"4",
"OATS"
],
"a": "4",
"why": "Length of the path value."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\trec.Header().Set(\"X-A\", \"1\")\n\trec.Header().Add(\"X-A\", \"2\")\n\tfmt.Println(rec.Header().Get(\"X-A\"), len(rec.Header()[\"X-A\"]))\n\t_ = http.StatusOK\n}",
"o": [
"1 2",
"2 2"
],
"a": "1 2",
"why": "Get returns the first value."
},
{
"c": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"net/http/httptest\"\n)\n\ntype key struct{}\n\nfunc main() {\n\tr := httptest.NewRequest(\"GET\", \"/\", nil)\n\tr = r.WithContext(context.WithValue(r.Context(), key{}, \"req-7\"))\n\tid, ok := r.Context().Value(key{}).(string)\n\tfmt.Println(id, ok)\n}",
"o": [
"req-7 true",
"\"\" false"
],
"a": "req-7 true",
"why": "The value travels with the request."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tsrv := httptest.NewServer(http.NotFoundHandler())\n\tdefer srv.Close()\n\tresp, err := http.Get(srv.URL)\n\tif err != nil {\n\t\treturn\n\t}\n\tresp.Body.Close()\n\tfmt.Println(err == nil, resp.StatusCode)\n}",
"o": [
"true 404",
"false 404"
],
"a": "true 404",
"why": "404 isn't a Go error."
},
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tdec := json.NewDecoder(strings.NewReader(`{\"sku\":\"OATS\",\"x\":1}`))\n\tdec.DisallowUnknownFields()\n\tvar v struct {\n\t\tSKU string `json:\"sku\"`\n\t}\n\tfmt.Println(dec.Decode(&v) != nil, v.SKU)\n}",
"o": [
"true OATS",
"false OATS"
],
"a": "true OATS",
"why": "The unknown field errors after sku is set."
}
],
"bugs": [
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tif r.URL.Query().Get(\"sku\") == \"\" {\n\t\thttp.Error(w, \"sku required\", http.StatusBadRequest)\n\t}\n\tfmt.Fprint(w, \"price 349\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"GET\", \"/price\", nil))\n\tfmt.Printf(\"%d %q\\n\", rec.Code, rec.Body.String())\n}",
"o": "400 \"sku required\\n\"",
"tip": "Without return after http.Error, the handler keeps going and appends \"price 349\". Return after writing an error.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tif r.URL.Query().Get(\"sku\") == \"\" {\n\t\thttp.Error(w, \"sku required\", http.StatusBadRequest)\n\t\treturn\n\t}\n\tfmt.Fprint(w, \"price 349\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"GET\", \"/price\", nil))\n\tfmt.Printf(\"%d %q\\n\", rec.Code, rec.Body.String())\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tfmt.Fprint(w, `{\"ok\":true}`)\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Println(rec.Result().Header.Get(\"Content-Type\"))\n}",
"o": "application/json",
"tip": "Headers set after writing the body are ignored: the response went out as text/plain (the snapshot in rec.Result() shows what a client would see). Set headers first.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tfmt.Fprint(w, `{\"ok\":true}`)\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\thandler(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Println(rec.Result().Header.Get(\"Content-Type\"))\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc auth(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tif r.Header.Get(\"X-API-Key\") != \"k1\" {\n\t\t\thttp.Error(w, \"unauthorized\", http.StatusUnauthorized)\n\t\t}\n\t\tnext.ServeHTTP(w, r)\n\t})\n}\n\nfunc main() {\n\tsecret := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, \"secret data\") })\n\trec := httptest.NewRecorder()\n\tauth(secret).ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Printf(\"%d %q\\n\", rec.Code, rec.Body.String())\n}",
"o": "401 \"unauthorized\\n\"",
"tip": "The middleware calls next even after rejecting, leaking the secret. Return after the error.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc auth(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tif r.Header.Get(\"X-API-Key\") != \"k1\" {\n\t\t\thttp.Error(w, \"unauthorized\", http.StatusUnauthorized)\n\t\t\treturn\n\t\t}\n\t\tnext.ServeHTTP(w, r)\n\t})\n}\n\nfunc main() {\n\tsecret := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, \"secret data\") })\n\trec := httptest.NewRecorder()\n\tauth(secret).ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Printf(\"%d %q\\n\", rec.Code, rec.Body.String())\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tsrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\thttp.Error(w, \"down\", http.StatusServiceUnavailable)\n\t}))\n\tdefer srv.Close()\n\tresp, err := http.Get(srv.URL)\n\tif err != nil {\n\t\tfmt.Println(\"failed:\", err)\n\t\treturn\n\t}\n\tdefer resp.Body.Close()\n\tfmt.Println(\"price service OK\")\n}",
"o": "failed: 503 Service Unavailable",
"tip": "A 503 response isn't a Go error. Check resp.StatusCode.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tsrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\thttp.Error(w, \"down\", http.StatusServiceUnavailable)\n\t}))\n\tdefer srv.Close()\n\tresp, err := http.Get(srv.URL)\n\tif err != nil {\n\t\tfmt.Println(\"failed:\", err)\n\t\treturn\n\t}\n\tdefer resp.Body.Close()\n\tif resp.StatusCode != http.StatusOK {\n\t\tfmt.Println(\"failed:\", resp.Status)\n\t\treturn\n\t}\n\tfmt.Println(\"price service OK\")\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /orders/\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, \"list\") })\n\trec := httptest.NewRecorder()\n\tmux.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/orders/anything/else\", nil))\n\tfmt.Println(rec.Code, rec.Body.String())\n}",
"o": "404 404 page not found",
"tip": "A pattern ending in / matches every path below it. Match only /orders/ exactly with {$}.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /orders/{$}\", func(w http.ResponseWriter, r *http.Request) { fmt.Fprint(w, \"list\") })\n\trec := httptest.NewRecorder()\n\tmux.ServeHTTP(rec, httptest.NewRequest(\"GET\", \"/orders/anything/else\", nil))\n\tfmt.Println(rec.Code, strings.TrimSpace(rec.Body.String()))\n}"
},
{
"c": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc create(w http.ResponseWriter, r *http.Request) {\n\tvar in struct {\n\t\tQty int `json:\"qty\"`\n\t}\n\tjson.NewDecoder(r.Body).Decode(&in)\n\tif in.Qty < 1 {\n\t\thttp.Error(w, \"qty must be at least 1\", http.StatusUnprocessableEntity)\n\t\treturn\n\t}\n\tw.WriteHeader(http.StatusCreated)\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\tcreate(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"qty\":`)))\n\tfmt.Println(rec.Code)\n}",
"o": "400",
"tip": "The decode error is ignored, so broken JSON is reported as a 422 validation failure. Check the error and return 400.",
"fix": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n)\n\nfunc create(w http.ResponseWriter, r *http.Request) {\n\tvar in struct {\n\t\tQty int `json:\"qty\"`\n\t}\n\tif err := json.NewDecoder(r.Body).Decode(&in); err != nil {\n\t\thttp.Error(w, \"invalid JSON\", http.StatusBadRequest)\n\t\treturn\n\t}\n\tif in.Qty < 1 {\n\t\thttp.Error(w, \"qty must be at least 1\", http.StatusUnprocessableEntity)\n\t\treturn\n\t}\n\tw.WriteHeader(http.StatusCreated)\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\tcreate(rec, httptest.NewRequest(\"POST\", \"/\", strings.NewReader(`{\"qty\":`)))\n\tfmt.Println(rec.Code)\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\ntype recorder struct {\n\thttp.ResponseWriter\n\tstatus int\n}\n\nfunc (r recorder) WriteHeader(code int) {\n\tr.status = code\n\tr.ResponseWriter.WriteHeader(code)\n}\n\nfunc main() {\n\trec := recorder{ResponseWriter: httptest.NewRecorder(), status: 200}\n\thttp.NotFound(&rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Println(\"logged status\", rec.status)\n}",
"o": "logged status 404",
"tip": "WriteHeader has a value receiver, so it sets status on a copy. Use a pointer receiver.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\ntype recorder struct {\n\thttp.ResponseWriter\n\tstatus int\n}\n\nfunc (r *recorder) WriteHeader(code int) {\n\tr.status = code\n\tr.ResponseWriter.WriteHeader(code)\n}\n\nfunc main() {\n\trec := &recorder{ResponseWriter: httptest.NewRecorder(), status: 200}\n\thttp.NotFound(rec, httptest.NewRequest(\"GET\", \"/\", nil))\n\tfmt.Println(\"logged status\", rec.status)\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"time\"\n)\n\nfunc main() {\n\tsrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\ttime.Sleep(200 * time.Millisecond)\n\t\tfmt.Fprint(w, \"late\")\n\t}))\n\tdefer srv.Close()\n\tclient := &http.Client{}\n\tstart := time.Now()\n\t_, err := client.Get(srv.URL)\n\tfmt.Println(err != nil, time.Since(start) < 100*time.Millisecond)\n}",
"o": "true true",
"tip": "The client has no timeout, so it waits the full 200 ms and succeeds. Set Timeout.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"time\"\n)\n\nfunc main() {\n\tsrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\ttime.Sleep(200 * time.Millisecond)\n\t\tfmt.Fprint(w, \"late\")\n\t}))\n\tdefer srv.Close()\n\tclient := &http.Client{Timeout: 50 * time.Millisecond}\n\tstart := time.Now()\n\t_, err := client.Get(srv.URL)\n\tfmt.Println(err != nil, time.Since(start) < 100*time.Millisecond)\n}"
}
]
});
