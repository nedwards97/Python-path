/* generated from course-src/php/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Building for the web",
"blurb": "How PHP serves web pages and APIs: the request lifecycle and superglobals, URLs and query strings, form validation, escaping output against XSS and rendering templates, passwords, CSRF tokens and sessions, request and response objects with a pattern-matching router, and middleware for JSON APIs, ending with an order-management API.",
"lessons": [
{
"t": "How PHP handles a request",
"m": 14,
"b": "<p>On a web server, PHP runs your script <strong>once per request</strong>: the server (Apache, nginx + PHP-FPM, or the built-in <code>php -S</code> server) fills in request data, your script prints the response, and everything is thrown away. No state survives between requests except what you store (sessions, databases, files).</p>\n<pre><code>$_SERVER['REQUEST_METHOD']   // \"GET\", \"POST\" ...\n$_SERVER['REQUEST_URI']      // \"/orders?status=open\"\n$_GET['status']              // query string parameters\n$_POST['email']              // form fields (application/x-www-form-urlencoded or multipart)\nfile_get_contents('php://input')   // the raw body (JSON APIs)\n$_COOKIE, $_FILES, $_SERVER['HTTP_X_API_KEY']   // cookies, uploads, headers\n\nhttp_response_code(404);\nheader('Content-Type: application/json');   // headers before any output!\necho json_encode(['error' =&gt; 'not found']);</code></pre>\n<ul><li>URL helpers: <code>parse_url</code>, <code>parse_str</code> (query string to array), <code>http_build_query</code>, <code>urlencode</code>/<code>rawurlencode</code>.</li><li>Every superglobal value is a string (or array) supplied by the client: untrusted, always validated.</li><li>Headers must be sent before any output, or you get \"headers already sent\".</li><li>On your Mac, <code>php -S localhost:8000</code> serves the current folder; a <strong>front controller</strong> <code>index.php</code> receiving every request is how frameworks work (<code>php -S localhost:8000 index.php</code>).</li><li>In these lessons, the command-line runner can't receive real HTTP requests, so the code builds request data itself; the <code>@mac</code> sections run it for real.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$uri = '/orders/search?status=open&zone=east&tags%5B%5D=cold&tags%5B%5D=fragile&q=oat+milk';\n$parts = parse_url($uri);\necho $parts['path'], \"\\n\";\nparse_str($parts['query'], $query);\necho json_encode($query), \"\\n\";\necho http_build_query(['status' => 'open', 'q' => 'oat milk & honey']), \"\\n\";\necho urlencode('a b/c'), \" \", rawurlencode('a b/c'), \"\\n\";\n\n$_SERVER['REQUEST_METHOD'] = 'GET';\n$_GET = $query;\n$status = $_GET['status'] ?? 'all';\n$zone = in_array($_GET['zone'] ?? '', ['north', 'east', 'south', 'west'], true) ? $_GET['zone'] : 'any';\necho \"{$_SERVER['REQUEST_METHOD']} status=$status zone=$zone tags=\", count($_GET['tags'] ?? []), \"\\n\";\nvar_dump(headers_sent());",
"task": "<p>Write <code>function describeRequest(string $method, string $uri): string</code> that splits the URI with <code>parse_url</code>, parses the query with <code>parse_str</code>, and returns <code>\"GET /drivers page=2 per=25 sort=name\"</code>, where <code>page</code> defaults to 1 and must be a positive int (otherwise 1), <code>per</code> defaults to 10 and is capped at 50, and <code>sort</code> must be one of <code>name</code> or <code>deliveries</code> (default <code>name</code>). Print it for <code>/drivers?page=2&amp;per=25&amp;sort=name</code>, <code>/drivers?page=-3&amp;per=500&amp;sort=password</code> and <code>/drivers</code>, then the query string for page 3, per 25 built with <code>http_build_query</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/parse_url/.test(code) && /parse_str/.test(code) && /http_build_query/.test(code), \"Use parse_url, parse_str and http_build_query.\");\nassert(out.trim() === \"GET /drivers page=2 per=25 sort=name\\nGET /drivers page=1 per=50 sort=name\\nGET /drivers page=1 per=10 sort=name\\npage=3&per=25\", \"Check the four lines.\");",
"h": "$page = filter_var($q['page'] ?? 1, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) ?: 1;",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfunction describeRequest(string $method, string $uri): string\n{\n    $parts = parse_url($uri);\n    parse_str($parts['query'] ?? '', $q);\n    $page = filter_var($q['page'] ?? 1, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) ?: 1;\n    $per = filter_var($q['per'] ?? 10, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) ?: 10;\n    $per = min($per, 50);\n    $sort = in_array($q['sort'] ?? '', ['name', 'deliveries'], true) ? $q['sort'] : 'name';\n    return \"$method {$parts['path']} page=$page per=$per sort=$sort\";\n}\n\nforeach (['/drivers?page=2&per=25&sort=name', '/drivers?page=-3&per=500&sort=password', '/drivers'] as $uri) {\n    echo describeRequest('GET', $uri), \"\\n\";\n}\necho http_build_query(['page' => 3, 'per' => 25]), \"\\n\";",
"deeper": "<p>The \"shared-nothing\" model, where every request starts from scratch, is why PHP scales so simply: any server can handle any request, and a crash affects one request only. The cost is re-loading code each time, which OPcache (keeping compiled code in memory) makes cheap.</p>\n<p>The sort whitelist matters beyond tidiness: a sort parameter often ends up in an SQL <code>ORDER BY</code>, where placeholders can't be used (Level 5). Whitelisting is the defence.</p>",
"terms": [
[
"superglobals",
"Built-in arrays like $_GET, $_POST and $_SERVER, available everywhere."
],
[
"front controller",
"One entry script that handles every request and routes it."
],
[
"query string",
"The ?key=value part of a URL."
],
[
"shared-nothing",
"Each request runs independently with fresh state."
]
],
"mistakes": [
"Output before header() calls.",
"Trusting $_GET values without validation.",
"Expecting variables to persist between requests."
],
"recap": [
"One script run per request.",
"$_GET, $_POST, $_SERVER, php://input.",
"parse_url, parse_str, http_build_query.",
"Validate and whitelist everything."
],
"qs": [
{
"q": "What's printed?",
"w": "b[] builds an array.",
"p": 1,
"c": "<?php\nparse_str(\"a=1&b[]=x&b[]=y\", $q);\necho count($q['b']), \"\\n\";",
"a": "2"
},
{
"q": "What's printed?",
"w": "Just the path.",
"p": 1,
"c": "<?php\necho parse_url(\"https://shop.test/cart?id=7\", PHP_URL_PATH), \"\\n\";",
"a": "/cart"
},
{
"q": "Why must header() be called before any output?",
"w": "\"Headers already sent\".",
"o": [
"Headers are sent with the first byte of the body",
"header() is slow after output",
"PHP buffers headers only at the start"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Encoded for URLs.",
"p": 1,
"c": "<?php\necho http_build_query(['q' => 'tea & milk']), \"\\n\";",
"a": "q=tea+%26+milk"
},
{
"q": "Which stream gives a request's raw body, as used by JSON APIs?",
"w": "$_POST is only filled for form encodings.",
"a": "php://input"
},
{
"q": "Does a PHP variable keep its value between two web requests?",
"w": "Store state in sessions or a database.",
"o": [
"No, each request starts fresh",
"Yes, globals persist"
],
"a": 0
}
],
"exOut": "/orders/search\n{\"status\":\"open\",\"zone\":\"east\",\"tags\":[\"cold\",\"fragile\"],\"q\":\"oat milk\"}\nstatus=open&q=oat+milk+%26+honey\na+b%2Fc a%20b%2Fc\nGET status=open zone=east tags=2\nbool(true)"
},
{
"t": "Forms and validation",
"m": 14,
"b": "<p>A form submission arrives in <code>$_POST</code> as strings. Validation turns it into clean, typed data or a list of errors to show next to the fields:</p>\n<pre><code>function validateSignup(array $input): array      // returns [data, errors]\n{\n    $errors = [];\n    $name = trim($input['name'] ?? '');\n    if ($name === '' || mb_strlen($name) &gt; 50) $errors['name'] = 'Name is required (max 50 characters).';\n    $email = filter_var(trim($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);\n    if ($email === false) $errors['email'] = 'Enter a valid email address.';\n    $age = filter_var($input['age'] ?? '', FILTER_VALIDATE_INT, ['options' =&gt; ['min_range' =&gt; 18, 'max_range' =&gt; 120]]);\n    if ($age === false) $errors['age'] = 'You must be 18 or older.';\n    return [compact('name', 'email', 'age'), $errors];\n}</code></pre>\n<ul><li>Validate on the server even if the browser validates too: anyone can send any request.</li><li>Collect <strong>all</strong> errors (not just the first) so users can fix everything at once, keyed by field name.</li><li>Re-display the form with the user's input (\"old input\"), escaped (next lesson).</li><li>After a successful POST, <strong>redirect</strong> (<code>header('Location: /thanks', true, 303)</code>): the Post/Redirect/Get pattern stops a refresh from resubmitting.</li><li>Useful filters: <code>FILTER_VALIDATE_EMAIL</code>, <code>_INT</code>, <code>_FLOAT</code>, <code>_BOOL</code>, <code>_URL</code>, <code>_REGEXP</code>, with <code>min_range</code>/<code>max_range</code> options.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction validateSignup(array $input): array\n{\n    $errors = [];\n    $name = trim($input['name'] ?? '');\n    if ($name === '' || mb_strlen($name) > 50) {\n        $errors['name'] = 'Name is required (max 50 characters).';\n    }\n    $email = filter_var(trim($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);\n    if ($email === false) {\n        $errors['email'] = 'Enter a valid email address.';\n    }\n    $age = filter_var($input['age'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 18, 'max_range' => 120]]);\n    if ($age === false) {\n        $errors['age'] = 'You must be 18 or older.';\n    }\n    return [compact('name', 'email', 'age'), $errors];\n}\n\n$_POST = ['name' => '  Nigel ', 'email' => 'nigel@example.com', 'age' => '29'];\n[$data, $errors] = validateSignup($_POST);\necho json_encode($data), \" errors: \", count($errors), \"\\n\";\n\n[$data, $errors] = validateSignup(['name' => '', 'email' => 'nigel@', 'age' => '16']);\nforeach ($errors as $field => $msg) {\n    echo \"$field: $msg\\n\";\n}\nvar_dump(filter_var('https://shop.test/a?b=1', FILTER_VALIDATE_URL) !== false, filter_var('javascript:alert(1)', FILTER_VALIDATE_URL, FILTER_FLAG_PATH_REQUIRED));",
"task": "<p>Write <code>function validateDelivery(array $in): array</code> returning <code>[$data, $errors]</code> for a delivery request form: <code>address</code> required (trimmed, 5–100 characters); <code>zip</code> exactly 5 digits (<code>FILTER_VALIDATE_REGEXP</code> with <code>/^\\d{5}$/</code>); <code>tip</code> optional, default 0, an int from 0 to 5000 cents; <code>contactless</code> a boolean from a checkbox (present and <code>\"on\"</code> means true; use <code>FILTER_VALIDATE_BOOL</code> with default false). Print the data for the valid submission as JSON, then the errors for the invalid one as <code>field: message</code> lines (messages in the expected output).</p>\n<pre><code>{\"address\":\"12 Elm St\",\"zip\":\"93701\",\"tip\":300,\"contactless\":true}\naddress: Address must be 5-100 characters.\nzip: ZIP must be 5 digits.\ntip: Tip must be 0-5000 cents.</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$good = ['address' => ' 12 Elm St ', 'zip' => '93701', 'tip' => '300', 'contactless' => 'on'];\n$bad = ['address' => 'Elm', 'zip' => '9370', 'tip' => '-5'];",
"ck": "assert(/FILTER_VALIDATE_REGEXP/.test(code) && /FILTER_VALIDATE_BOOL/.test(code) && /FILTER_VALIDATE_INT/.test(code), \"Use the REGEXP, BOOL and INT filters.\");\nassert(out.trim() === \"{\\\"address\\\":\\\"12 Elm St\\\",\\\"zip\\\":\\\"93701\\\",\\\"tip\\\":300,\\\"contactless\\\":true}\\naddress: Address must be 5-100 characters.\\nzip: ZIP must be 5 digits.\\ntip: Tip must be 0-5000 cents.\", \"Check the output.\");",
"h": "$zip = filter_var($in['zip'] ?? '', FILTER_VALIDATE_REGEXP, ['options' => ['regexp' => '/^\\d{5}$/']]);",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$good = ['address' => ' 12 Elm St ', 'zip' => '93701', 'tip' => '300', 'contactless' => 'on'];\n$bad = ['address' => 'Elm', 'zip' => '9370', 'tip' => '-5'];\n\nfunction validateDelivery(array $in): array\n{\n    $errors = [];\n    $address = trim($in['address'] ?? '');\n    $len = mb_strlen($address);\n    if ($len < 5 || $len > 100) {\n        $errors['address'] = 'Address must be 5-100 characters.';\n    }\n    $zip = filter_var($in['zip'] ?? '', FILTER_VALIDATE_REGEXP, ['options' => ['regexp' => '/^\\d{5}$/']]);\n    if ($zip === false) {\n        $errors['zip'] = 'ZIP must be 5 digits.';\n    }\n    $tip = filter_var($in['tip'] ?? 0, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => 5000]]);\n    if ($tip === false) {\n        $errors['tip'] = 'Tip must be 0-5000 cents.';\n    }\n    $contactless = filter_var($in['contactless'] ?? false, FILTER_VALIDATE_BOOL);\n    return [compact('address', 'zip', 'tip', 'contactless'), $errors];\n}\n\n[$data, $errors] = validateDelivery($good);\necho json_encode($data), \"\\n\";\n[$data, $errors] = validateDelivery($bad);\nforeach ($errors as $field => $msg) {\n    echo \"$field: $msg\\n\";\n}",
"deeper": "<p>Unchecked checkboxes aren't sent at all, which is why <code>contactless</code> needs a default rather than an error. HTML forms have many such quirks (multiple selects arrive as arrays, file inputs go to <code>$_FILES</code>), and frameworks' form/validation components exist largely to smooth them over: Laravel's <code>$request-&gt;validate([...])</code> and Symfony Forms.</p>\n<p><code>compact('name', 'email')</code> builds <code>['name' =&gt; $name, 'email' =&gt; $email]</code> from variable names; its inverse is <code>extract</code>, which you should avoid on user input (it can overwrite any variable).</p>",
"terms": [
[
"server-side validation",
"Checking input on the server regardless of browser checks."
],
[
"Post/Redirect/Get",
"Redirecting after a successful POST to prevent resubmission."
],
[
"old input",
"The user's previous values redisplayed in a failed form."
],
[
"compact",
"Builds an array from variable names."
]
],
"mistakes": [
"Relying on HTML required attributes or JavaScript validation alone.",
"Stopping at the first error.",
"extract($_POST)."
],
"recap": [
"filter_var with options for each field.",
"Errors keyed by field.",
"Defaults for optional fields and checkboxes.",
"Redirect after success."
],
"qs": [
{
"q": "What's printed?",
"w": "A minimal valid address.",
"p": 1,
"c": "<?php\nvar_dump(filter_var(\"a@b.co\", FILTER_VALIDATE_EMAIL) !== false);",
"a": "bool(true)"
},
{
"q": "What's printed?",
"w": "Out of range fails.",
"p": 1,
"c": "<?php\nvar_dump(filter_var(\"150\", FILTER_VALIDATE_INT, ['options' => ['max_range' => 100]]));",
"a": "bool(false)"
},
{
"q": "Why validate on the server when the form already has HTML validation?",
"w": "The browser is a convenience, not a defence.",
"o": [
"Anyone can send a request directly, bypassing the browser",
"Browsers don't support validation",
"Server validation is faster"
],
"a": 0
},
{
"q": "What does the Post/Redirect/Get pattern prevent?",
"w": "Redirect after POST.",
"o": [
"Resubmitting a form when the user refreshes",
"SQL injection",
"XSS"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Variables to an array.",
"p": 1,
"c": "<?php\n$a = 1; $b = 2;\necho json_encode(compact('a', 'b')), \"\\n\";",
"a": "{\"a\":1,\"b\":2}"
},
{
"q": "How does an unchecked HTML checkbox appear in $_POST?",
"w": "Default it to false.",
"o": [
"It isn't sent at all",
"As \"off\"",
"As an empty string"
],
"a": 0
}
],
"exOut": "{\"name\":\"Nigel\",\"email\":\"nigel@example.com\",\"age\":29} errors: 0\nname: Name is required (max 50 characters).\nemail: Enter a valid email address.\nage: You must be 18 or older.\nbool(true)\nbool(false)"
},
{
"t": "Escaping output and templates",
"m": 14,
"b": "<p><strong>Cross-site scripting (XSS)</strong>: if user data is printed into HTML unescaped, a \"name\" like <code>&lt;script&gt;steal()&lt;/script&gt;</code> runs in every visitor's browser. The rule: <strong>escape on output</strong>, for the context you're printing into:</p>\n<pre><code>function e(?string $s): string\n{\n    return htmlspecialchars($s ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');\n}\n\n&lt;p&gt;Hello, &lt;?= e($name) ?&gt;&lt;/p&gt;\n&lt;input name=\"email\" value=\"&lt;?= e($old['email'] ?? '') ?&gt;\"&gt;\n&lt;a href=\"/orders?&lt;?= e(http_build_query(['q' =&gt; $q])) ?&gt;\"&gt;</code></pre>\n<ul><li><code>&lt;?= $x ?&gt;</code> is short for <code>&lt;?php echo $x; ?&gt;</code>. PHP files are templates: text outside the tags is output as-is.</li><li>Alternative syntax reads well in templates: <code>&lt;?php foreach ($items as $i): ?&gt; ... &lt;?php endforeach; ?&gt;</code>, <code>if: ... endif;</code>.</li><li>Output buffering (<code>ob_start()</code> ... <code>ob_get_clean()</code>) captures a template's output as a string, the basis of a <code>render()</code> function.</li><li>Template engines (Twig, Laravel's Blade) escape by default; in plain PHP you must remember every time.</li><li>JSON inside a <code>&lt;script&gt;</code> tag needs <code>json_encode($x, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT)</code>.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfunction e(?string $s): string\n{\n    return htmlspecialchars($s ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');\n}\n\nfunction render(string $template, array $vars): string\n{\n    extract($vars, EXTR_SKIP);\n    ob_start();\n    eval('?>' . $template);\n    return ob_get_clean();\n}\n\n$name = '<script>alert(\"hi\")</script>';\necho \"unsafe: <p>Hello, $name</p>\\n\";\necho \"safe:   <p>Hello, \", e($name), \"</p>\\n\";\necho e(\"O'Brien & Sons\"), \"\\n\";\n\n$template = <<<'TPL'\n<ul>\n<?php foreach ($items as $item): ?>\n  <li><?= e($item['name']) ?> x<?= (int) $item['qty'] ?></li>\n<?php endforeach; ?>\n</ul>\n<?php if ($note !== ''): ?>\n<p class=\"note\"><?= e($note) ?></p>\n<?php endif; ?>\nTPL;\n\necho render($template, [\n    'items' => [['name' => 'Oats <large>', 'qty' => 2], ['name' => 'Tea & honey', 'qty' => '1']],\n    'note' => 'Leave at \"back\" door',\n]);",
"task": "<p>Write <code>function e(?string $s): string</code> (htmlspecialchars with ENT_QUOTES, ENT_SUBSTITUTE, UTF-8) and <code>function orderRow(array $o): string</code> that returns one HTML table row: <code>&lt;tr&gt;&lt;td&gt;ID&lt;/td&gt;&lt;td&gt;CUSTOMER&lt;/td&gt;&lt;td&gt;$TOTAL&lt;/td&gt;&lt;/tr&gt;</code> with the id and customer escaped and the total formatted from cents with <code>sprintf</code>. Print rows for the two orders in the starter; the second customer's name contains HTML that must come out escaped.</p>\n<pre><code>&lt;tr&gt;&lt;td&gt;ord-1&lt;/td&gt;&lt;td&gt;Nigel&lt;/td&gt;&lt;td&gt;$11.48&lt;/td&gt;&lt;/tr&gt;\n&lt;tr&gt;&lt;td&gt;ord-2&lt;/td&gt;&lt;td&gt;&amp;lt;b&amp;gt;Ana&amp;lt;/b&amp;gt; &amp;amp; &amp;quot;Co&amp;quot;&lt;/td&gt;&lt;td&gt;$8.99&lt;/td&gt;&lt;/tr&gt;</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$orders = [\n    ['id' => 'ord-1', 'customer' => 'Nigel', 'cents' => 1148],\n    ['id' => 'ord-2', 'customer' => '<b>Ana</b> & \"Co\"', 'cents' => 899],\n];",
"ck": "assert(/htmlspecialchars\\([^)]*ENT_QUOTES/.test(code), \"Escape with htmlspecialchars and ENT_QUOTES.\");\nassert(out.trim() === \"<tr><td>ord-1</td><td>Nigel</td><td>$11.48</td></tr>\\n<tr><td>ord-2</td><td>&lt;b&gt;Ana&lt;/b&gt; &amp; &quot;Co&quot;</td><td>$8.99</td></tr>\", \"Check both rows.\");",
"h": "return sprintf('<tr><td>%s</td><td>%s</td><td>$%d.%02d</td></tr>', e($o['id']), e($o['customer']), intdiv($o['cents'], 100), $o['cents'] % 100);",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$orders = [\n    ['id' => 'ord-1', 'customer' => 'Nigel', 'cents' => 1148],\n    ['id' => 'ord-2', 'customer' => '<b>Ana</b> & \"Co\"', 'cents' => 899],\n];\n\nfunction e(?string $s): string\n{\n    return htmlspecialchars($s ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');\n}\n\nfunction orderRow(array $o): string\n{\n    return sprintf('<tr><td>%s</td><td>%s</td><td>$%d.%02d</td></tr>', e($o['id']), e($o['customer']), intdiv($o['cents'], 100), $o['cents'] % 100);\n}\n\nforeach ($orders as $o) {\n    echo orderRow($o), \"\\n\";\n}",
"deeper": "<p>Escape on <em>output</em>, not input: the same name may be printed into HTML, a CSV, an email subject and a JSON response, and each needs different handling. Store the raw text; escape at the moment of printing, for that destination.</p>\n<p>The example's <code>render</code> uses <code>eval</code> only because the template is a string in this lesson. Real code keeps templates in files and uses <code>include $path;</code> inside the output buffer, and never evals anything derived from user input.</p>",
"terms": [
[
"XSS",
"Cross-site scripting: injecting script into pages other users view."
],
[
"htmlspecialchars",
"Converts &, <, >, \" and ' into HTML entities."
],
[
"output buffering",
"Capturing printed output into a string with ob_start."
],
[
"alternative syntax",
"foreach (...): ... endforeach; style for templates."
]
],
"mistakes": [
"Printing user data without escaping.",
"Escaping on input (and double-escaping later).",
"Forgetting ENT_QUOTES for attribute values."
],
"recap": [
"e() = htmlspecialchars(..., ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8').",
"Escape at output time, per context.",
"<?= ?> and alternative syntax.",
"ob_start / ob_get_clean."
],
"qs": [
{
"q": "What's printed?",
"w": "Single quotes need ENT_QUOTES.",
"p": 1,
"c": "<?php\necho htmlspecialchars(\"<a href='x'>\", ENT_QUOTES), \"\\n\";",
"a": "&lt;a href=&#039;x&#039;&gt;"
},
{
"q": "What's printed?",
"w": "Output captured as a string.",
"p": 1,
"c": "<?php\nob_start();\necho \"captured\";\n$s = ob_get_clean();\necho strtoupper($s), \"\\n\";",
"a": "CAPTURED"
},
{
"q": "When should data be escaped for HTML?",
"w": "Context-specific, at output.",
"o": [
"When it's printed into HTML, at output time",
"When it's received from the form",
"Before saving to the database"
],
"a": 0
},
{
"q": "What's printed?",
"w": "& becomes &amp;.",
"p": 1,
"c": "<?php\necho htmlspecialchars(\"Tom & Jerry\"), \"\\n\";",
"a": "Tom &amp; Jerry"
},
{
"q": "What does <?= $x ?> mean?",
"w": "The short echo tag.",
"o": [
"Shorthand for <?php echo $x; ?>",
"A comment",
"A variable declaration"
],
"a": 0
},
{
"q": "What attack does escaping output prevent?",
"w": "Cross-site scripting.",
"a": "XSS"
}
],
"exOut": "unsafe: <p>Hello, <script>alert(\"hi\")</script></p>\nsafe:   <p>Hello, &lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt;</p>\nO&#039;Brien &amp; Sons\n<ul>\n  <li>Oats &lt;large&gt; x2</li>\n  <li>Tea &amp; honey x1</li>\n</ul>\n<p class=\"note\">Leave at &quot;back&quot; door</p>"
},
{
"t": "Passwords, tokens and sessions",
"m": 14,
"b": "<p>Security basics every PHP developer needs:</p>\n<pre><code>$hash = password_hash($password, PASSWORD_DEFAULT);   // bcrypt (or argon2), salted, slow on purpose\npassword_verify($attempt, $hash);                      // true/false, timing-safe\npassword_needs_rehash($hash, PASSWORD_DEFAULT);        // upgrade old hashes at login\n\n$token = bin2hex(random_bytes(32));                    // cryptographically secure random\nhash_equals($expected, $given);                        // timing-safe string comparison\nhash('sha256', $data); hash_hmac('sha256', $data, $secret);   // digests and signatures</code></pre>\n<ul><li><strong>Never</strong> store plain passwords or use <code>md5</code>/<code>sha1</code> for them; never write your own scheme.</li><li><strong>Sessions</strong>: <code>session_start()</code> gives each browser a random ID in a cookie and a server-side <code>$_SESSION</code> array that persists across requests. Call <code>session_regenerate_id(true)</code> after login to prevent session fixation.</li><li><strong>CSRF</strong>: another site can make a logged-in user's browser submit your form. Defend with a random token stored in the session and included as a hidden field; reject POSTs whose token doesn't match (<code>hash_equals</code>). Also set cookies <code>SameSite=Lax</code>.</li><li>Cookies: <code>HttpOnly</code> (JavaScript can't read them), <code>Secure</code> (HTTPS only).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$hash = password_hash('correct horse battery', PASSWORD_DEFAULT);\necho strlen($hash), \" chars, starts \", substr($hash, 0, 4), \"\\n\";\nvar_dump(password_verify('correct horse battery', $hash), password_verify('Correct horse battery', $hash));\n$again = password_hash('correct horse battery', PASSWORD_DEFAULT);\necho $hash === $again ? \"same hash\" : \"different hash (random salt)\", \"\\n\";\n\n$token = bin2hex(random_bytes(32));\necho \"token length \", strlen($token), \"\\n\";\n\n$session = [];\nfunction csrfToken(array &$session): string\n{\n    return $session['csrf'] ??= bin2hex(random_bytes(32));\n}\n\nfunction checkCsrf(array $session, ?string $given): bool\n{\n    return isset($session['csrf']) && is_string($given) && hash_equals($session['csrf'], $given);\n}\n\n$t = csrfToken($session);\necho \"same token on second call: \", var_export(csrfToken($session) === $t, true), \"\\n\";\nvar_dump(checkCsrf($session, $t), checkCsrf($session, 'forged'), checkCsrf($session, null));\necho hash('sha256', 'abc'), \"\\n\";\necho hash_hmac('sha256', 'order=ord-1&total=1148', 'server-secret') === hash_hmac('sha256', 'order=ord-1&total=1', 'server-secret') ? \"tamper undetected\" : \"tamper detected\", \"\\n\";",
"task": "<p>Build a tiny login check with a simulated user table. Hash Nigel's password <code>\"tips4days!\"</code> with <code>password_hash</code> when building <code>$users</code>. Write <code>function login(array $users, array &amp;$session, string $email, string $password): string</code>: unknown email or wrong password returns <code>\"invalid email or password\"</code> (the same message for both, so attackers can't probe which emails exist); success stores the email in <code>$session['user']</code>, sets a fresh 64-character hex <code>$session['csrf']</code>, and returns <code>\"welcome nigel@example.com\"</code>. Print the result for the wrong password, an unknown email, and the right password, then <code>csrf 64</code> using <code>strlen</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$session = [];",
"ck": "assert(/password_hash/.test(code) && /password_verify/.test(code), \"Use password_hash and password_verify.\");\nassert(/random_bytes/.test(code), \"Make the CSRF token with random_bytes.\");\nassert(out.trim() === \"invalid email or password\\ninvalid email or password\\nwelcome nigel@example.com\\ncsrf 64\", \"Check the four lines.\");",
"h": "if (!isset($users[$email]) || !password_verify($password, $users[$email])) { return \"invalid email or password\"; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\n$session = [];\n$users = ['nigel@example.com' => password_hash('tips4days!', PASSWORD_DEFAULT)];\n\nfunction login(array $users, array &$session, string $email, string $password): string\n{\n    if (!isset($users[$email]) || !password_verify($password, $users[$email])) {\n        return \"invalid email or password\";\n    }\n    $session['user'] = $email;\n    $session['csrf'] = bin2hex(random_bytes(32));\n    return \"welcome $email\";\n}\n\necho login($users, $session, 'nigel@example.com', 'tips4days'), \"\\n\";\necho login($users, $session, 'ana@example.com', 'tips4days!'), \"\\n\";\necho login($users, $session, 'nigel@example.com', 'tips4days!'), \"\\n\";\necho \"csrf \", strlen($session['csrf']), \"\\n\";",
"deeper": "<p>Password hashing is deliberately slow (tens of milliseconds) so that an attacker who steals the database can only try a few guesses per second per hash, instead of billions with a fast hash like SHA-256. The salt (random per hash) means identical passwords get different hashes, so precomputed tables are useless.</p>\n<p>In a real app the session array is <code>$_SESSION</code> after <code>session_start()</code>, and the login handler also calls <code>session_regenerate_id(true)</code>. This course's runner simulates it with an array because command-line PHP has no browser to hold the cookie.</p>",
"terms": [
[
"password_hash",
"Creates a salted, slow hash for storing passwords."
],
[
"CSRF",
"Cross-site request forgery: tricking a browser into submitting a request."
],
[
"session",
"Server-side data linked to a browser by a cookie ID."
],
[
"hash_equals",
"Compares strings in constant time."
]
],
"mistakes": [
"md5/sha1 for passwords.",
"== for comparing secrets (timing leaks, type juggling).",
"Different error messages for unknown user vs wrong password."
],
"recap": [
"password_hash / password_verify.",
"random_bytes for tokens.",
"hash_equals for secrets.",
"CSRF tokens in forms; regenerate session IDs at login."
],
"qs": [
{
"q": "Why does password_hash give a different result each time for the same password?",
"w": "password_verify still works.",
"o": [
"It adds a random salt",
"It includes the current time",
"It's broken"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Two hex characters per byte.",
"p": 1,
"c": "<?php\necho strlen(bin2hex(random_bytes(16))), \"\\n\";",
"a": "32"
},
{
"q": "What's printed?",
"w": "Timing-safe comparison.",
"p": 1,
"c": "<?php\necho hash_equals(\"abc\", \"abc\") ? \"yes\" : \"no\", \" \", hash_equals(\"abc\", \"abd\") ? \"yes\" : \"no\", \"\\n\";",
"a": "yes no"
},
{
"q": "Which function checks a password against a stored hash?",
"w": "Never compare hashes with ==.",
"a": "password_verify"
},
{
"q": "What does a CSRF token defend against?",
"w": "Forged requests.",
"o": [
"Another site making a logged-in user's browser submit your forms",
"Passwords being guessed",
"Scripts injected into pages"
],
"a": 0
},
{
"q": "Why is a slow password hash a good thing?",
"w": "Deliberate cost.",
"o": [
"Attackers with a stolen database can test far fewer guesses per second",
"It reduces server load",
"It makes hashes shorter"
],
"a": 0
}
],
"exOut": "60 chars, starts $2y$\nbool(true)\nbool(false)\ndifferent hash (random salt)\ntoken length 64\nsame token on second call: true\nbool(true)\nbool(false)\nbool(false)\nba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\ntamper detected"
},
{
"t": "Requests, responses and routing",
"m": 14,
"b": "<p>Frameworks wrap the superglobals in objects, which makes code testable without a web server (this is what the PSR-7 and Symfony HttpFoundation standards do):</p>\n<pre><code>final readonly class Request\n{\n    public function __construct(\n        public string $method,\n        public string $path,\n        public array $query = [],\n        public array $headers = [],\n        public string $body = '',\n        public array $params = [],             // filled by the router: {id}\n    ) {}\n\n    public static function fromGlobals(): self { ... $_SERVER, $_GET, php://input ... }\n    public function withParams(array $p): self { return new self(..., params: $p); }\n}\n\nfinal readonly class Response\n{\n    public function __construct(public int $status, public array $headers, public string $body) {}\n    public static function json(mixed $data, int $status = 200): self { ... }\n    public function send(): void { http_response_code($this-&gt;status); foreach headers ...; echo $this-&gt;body; }\n}</code></pre>\n<p>A <strong>router</strong> maps method + path patterns to handlers. Converting <code>/orders/{id}</code> into a regex with named groups makes parameters available:</p>\n<pre><code>$regex = '#^' . preg_replace('#\\{(\\w+)\\}#', '(?&lt;$1&gt;[^/]+)', $pattern) . '$#';</code></pre>\n<ul><li>No route for the path: 404. Path matches but method doesn't: 405 Method Not Allowed with an <code>Allow</code> header.</li><li>Handlers are <code>callable(Request): Response</code>, so each one can be tested by calling it directly.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfinal readonly class Request\n{\n    public function __construct(\n        public string $method,\n        public string $path,\n        public array $query = [],\n        public array $headers = [],\n        public string $body = '',\n        public array $params = [],\n    ) {\n    }\n\n    public function withParams(array $params): self\n    {\n        return new self($this->method, $this->path, $this->query, $this->headers, $this->body, $params);\n    }\n}\n\nfinal readonly class Response\n{\n    public function __construct(public int $status, public array $headers = [], public string $body = '')\n    {\n    }\n\n    public static function json(mixed $data, int $status = 200): self\n    {\n        return new self($status, ['Content-Type' => 'application/json'], json_encode($data, JSON_THROW_ON_ERROR));\n    }\n}\n\nfinal class Router\n{\n    private array $routes = [];\n\n    public function add(string $method, string $pattern, callable $handler): void\n    {\n        $regex = '#^' . preg_replace('#\\{(\\w+)\\}#', '(?<$1>[^/]+)', $pattern) . '$#';\n        $this->routes[] = [$method, $regex, $handler];\n    }\n\n    public function dispatch(Request $req): Response\n    {\n        $allowed = [];\n        foreach ($this->routes as [$method, $regex, $handler]) {\n            if (!preg_match($regex, $req->path, $m)) {\n                continue;\n            }\n            if ($method !== $req->method) {\n                $allowed[] = $method;\n                continue;\n            }\n            $params = array_filter($m, 'is_string', ARRAY_FILTER_USE_KEY);\n            return $handler($req->withParams($params));\n        }\n        if ($allowed !== []) {\n            return new Response(405, ['Allow' => implode(', ', $allowed)]);\n        }\n        return Response::json(['error' => 'not found'], 404);\n    }\n}\n\n$router = new Router();\n$router->add('GET', '/drivers/{id}', fn(Request $r) => Response::json(['driver' => $r->params['id']]));\n$router->add('GET', '/drivers/{id}/shifts/{day}', fn(Request $r) => Response::json($r->params));\nforeach ([['GET', '/drivers/d7'], ['GET', '/drivers/d7/shifts/mon'], ['DELETE', '/drivers/d7'], ['GET', '/nope']] as [$m, $p]) {\n    $res = $router->dispatch(new Request($m, $p));\n    echo \"$m $p -> {$res->status} \", $res->body, isset($res->headers['Allow']) ? \"Allow: {$res->headers['Allow']}\" : \"\", \"\\n\";\n}",
"task": "<p>Using Request, Response and Router classes like the example's (copy them in), register <code>GET /zones/{zone}/fee</code> returning <code>{\"zone\":\"east\",\"fee\":299}</code> from the fee table <code>['north' =&gt; 399, 'east' =&gt; 299, 'south' =&gt; 399, 'west' =&gt; 499]</code>, or a 404 <code>{\"error\":\"unknown zone \\\"mars\\\"\"}</code>; and <code>GET /zones</code> returning the list of zone names. Dispatch the four requests in the starter and print <code>METHOD PATH -&gt; STATUS BODY</code> for each.</p>\n<pre><code>GET /zones -&gt; 200 [\"north\",\"east\",\"south\",\"west\"]\nGET /zones/east/fee -&gt; 200 {\"zone\":\"east\",\"fee\":299}\nGET /zones/mars/fee -&gt; 404 {\"error\":\"unknown zone \\\"mars\\\"\"}\nPOST /zones -&gt; 405 </code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\nconst FEES = ['north' => 399, 'east' => 299, 'south' => 399, 'west' => 499];\n$requests = [['GET', '/zones'], ['GET', '/zones/east/fee'], ['GET', '/zones/mars/fee'], ['POST', '/zones']];",
"ck": "assert(/class\\s+Router/.test(code) && /\\{zone\\}/.test(code), \"Register a route with a {zone} parameter.\");\nassert(/params\\[\\s*'zone'\\s*\\]/.test(code), \"Read the zone from $r->params['zone'].\");\nassert(out.trim() === \"GET /zones -> 200 [\\\"north\\\",\\\"east\\\",\\\"south\\\",\\\"west\\\"]\\nGET /zones/east/fee -> 200 {\\\"zone\\\":\\\"east\\\",\\\"fee\\\":299}\\nGET /zones/mars/fee -> 404 {\\\"error\\\":\\\"unknown zone \\\\\\\"mars\\\\\\\"\\\"}\\nPOST /zones -> 405\", \"Check the four lines.\");",
"h": "$router->add('GET', '/zones/{zone}/fee', function (Request $r): Response { $z = $r->params['zone']; return isset(FEES[$z]) ? Response::json(['zone' => $z, 'fee' => FEES[$z]]) : Response::json(['error' => \"unknown zone \\\"$z\\\"\"], 404); });",
"s": "<?php\n\ndeclare(strict_types=1);\n\nconst FEES = ['north' => 399, 'east' => 299, 'south' => 399, 'west' => 499];\n$requests = [['GET', '/zones'], ['GET', '/zones/east/fee'], ['GET', '/zones/mars/fee'], ['POST', '/zones']];\n\nfinal readonly class Request\n{\n    public function __construct(\n        public string $method,\n        public string $path,\n        public array $query = [],\n        public array $headers = [],\n        public string $body = '',\n        public array $params = [],\n    ) {\n    }\n\n    public function withParams(array $params): self\n    {\n        return new self($this->method, $this->path, $this->query, $this->headers, $this->body, $params);\n    }\n}\n\nfinal readonly class Response\n{\n    public function __construct(public int $status, public array $headers = [], public string $body = '')\n    {\n    }\n\n    public static function json(mixed $data, int $status = 200): self\n    {\n        return new self($status, ['Content-Type' => 'application/json'], json_encode($data, JSON_THROW_ON_ERROR));\n    }\n}\n\nfinal class Router\n{\n    private array $routes = [];\n\n    public function add(string $method, string $pattern, callable $handler): void\n    {\n        $regex = '#^' . preg_replace('#\\{(\\w+)\\}#', '(?<$1>[^/]+)', $pattern) . '$#';\n        $this->routes[] = [$method, $regex, $handler];\n    }\n\n    public function dispatch(Request $req): Response\n    {\n        $allowed = [];\n        foreach ($this->routes as [$method, $regex, $handler]) {\n            if (!preg_match($regex, $req->path, $m)) {\n                continue;\n            }\n            if ($method !== $req->method) {\n                $allowed[] = $method;\n                continue;\n            }\n            return $handler($req->withParams(array_filter($m, 'is_string', ARRAY_FILTER_USE_KEY)));\n        }\n        if ($allowed !== []) {\n            return new Response(405, ['Allow' => implode(', ', $allowed)]);\n        }\n        return Response::json(['error' => 'not found'], 404);\n    }\n}\n\n$router = new Router();\n$router->add('GET', '/zones', fn(Request $r): Response => Response::json(array_keys(FEES)));\n$router->add('GET', '/zones/{zone}/fee', function (Request $r): Response {\n    $zone = $r->params['zone'];\n    if (!isset(FEES[$zone])) {\n        return Response::json(['error' => \"unknown zone \\\"$zone\\\"\"], 404);\n    }\n    return Response::json(['zone' => $zone, 'fee' => FEES[$zone]]);\n});\n\nforeach ($requests as [$method, $path]) {\n    $res = $router->dispatch(new Request($method, $path));\n    echo \"$method $path -> {$res->status} {$res->body}\\n\";\n}",
"deeper": "<p>The regex trick: <code>/zones/{zone}/fee</code> becomes <code>#^/zones/(?&lt;zone&gt;[^/]+)/fee$#</code>. <code>preg_match</code> fills both numbered and named groups; <code>array_filter(..., 'is_string', ARRAY_FILTER_USE_KEY)</code> keeps only the named ones. Fast routers (FastRoute, Symfony's compiled router) combine all routes into one big regex, but the idea is the same.</p>\n<p>Because handlers take a Request and return a Response, they're pure functions of their input, which makes them trivial to unit test (Level 7).</p>",
"terms": [
[
"router",
"Maps HTTP method and path patterns to handlers."
],
[
"route parameter",
"A {name} placeholder in a path pattern."
],
[
"405 Method Not Allowed",
"The path exists but not for this method."
],
[
"PSR-7",
"The PHP standard interfaces for HTTP request and response objects."
]
],
"mistakes": [
"404 where 405 is correct.",
"Handlers reading superglobals directly (untestable).",
"Unanchored route regexes."
],
"recap": [
"Request / Response value objects.",
"Pattern → regex with named groups.",
"404 vs 405 with Allow.",
"Handlers: Request in, Response out."
],
"qs": [
{
"q": "What's printed?",
"w": "The placeholder becomes a named group.",
"p": 1,
"c": "<?php\n$p = '/orders/{id}';\necho preg_replace('#\\{(\\w+)\\}#', '(?<$1>[^/]+)', $p), \"\\n\";",
"a": "/orders/(?<id>[^/]+)"
},
{
"q": "Which status means the path exists but the method isn't supported?",
"w": "With an Allow header.",
"o": [
"405",
"404",
"400"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The named group.",
"p": 1,
"c": "<?php\npreg_match('#^/orders/(?<id>[^/]+)$#', '/orders/ord-7', $m);\necho $m['id'], \"\\n\";",
"a": "ord-7"
},
{
"q": "Why do handlers take a Request object instead of reading $_GET directly?",
"w": "Testability.",
"o": [
"They can be tested by passing in any Request, with no web server",
"Objects are faster than arrays",
"$_GET is deprecated"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Anchored: no match.",
"p": 1,
"c": "<?php\nvar_dump(preg_match('#^/orders$#', '/orders/7'));",
"a": "int(0)"
},
{
"q": "Which status code means \"created\"?",
"w": "Usually with a Location header.",
"a": "201"
}
],
"exOut": "GET /drivers/d7 -> 200 {\"driver\":\"d7\"}\nGET /drivers/d7/shifts/mon -> 200 {\"id\":\"d7\",\"day\":\"mon\"}\nDELETE /drivers/d7 -> 405 Allow: GET\nGET /nope -> 404 {\"error\":\"not found\"}"
},
{
"t": "Middleware and JSON APIs",
"m": 14,
"b": "<p><strong>Middleware</strong> wraps a handler with behaviour that applies to many routes: authentication, error recovery, logging, CORS. Each middleware takes the next handler and returns a new one:</p>\n<pre><code>// type Handler = callable(Request): Response\n// type Middleware = callable(Handler): Handler\n\n$requireKey = fn(callable $next) =&gt; function (Request $r) use ($next): Response {\n    if (($r-&gt;headers['X-API-Key'] ?? '') !== 'k1') {\n        return Response::json(['error' =&gt; 'missing or bad API key'], 401);\n    }\n    return $next($r);\n};\n\n$recover = fn(callable $next) =&gt; function (Request $r) use ($next): Response {\n    try {\n        return $next($r);\n    } catch (Throwable $e) {\n        error_log($e);                                   // log details privately\n        return Response::json(['error' =&gt; 'internal error'], 500);   // never leak internals\n    }\n};\n\n$app = $recover($requireKey([$router, 'dispatch']));   // outermost runs first</code></pre>\n<ul><li>JSON API conventions: correct status codes (200, 201 + <code>Location</code>, 400 bad JSON, 401, 404, 409 conflict, 422 validation), errors as <code>{\"error\": \"...\"}</code>, one helper for all responses.</li><li>Decode bodies with <code>JSON_THROW_ON_ERROR</code> and turn <code>JsonException</code> into 400.</li><li><code>[$router, 'dispatch']</code> is a callable for a method on an object.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfinal readonly class Request\n{\n    public function __construct(public string $method, public string $path, public array $headers = [], public string $body = '')\n    {\n    }\n}\n\nfinal readonly class Response\n{\n    public function __construct(public int $status, public string $body)\n    {\n    }\n\n    public static function json(mixed $data, int $status = 200): self\n    {\n        return new self($status, json_encode($data, JSON_THROW_ON_ERROR));\n    }\n}\n\n$handler = function (Request $r): Response {\n    if ($r->path === '/boom') {\n        throw new RuntimeException('database password is hunter2');\n    }\n    $data = json_decode($r->body ?: '{}', true, flags: JSON_THROW_ON_ERROR);\n    return Response::json(['echo' => $data]);\n};\n\n$requireKey = fn(callable $next): Closure => function (Request $r) use ($next): Response {\n    if (($r->headers['X-API-Key'] ?? '') !== 'k1') {\n        return Response::json(['error' => 'missing or bad API key'], 401);\n    }\n    return $next($r);\n};\n\n$badJson = fn(callable $next): Closure => function (Request $r) use ($next): Response {\n    try {\n        return $next($r);\n    } catch (JsonException) {\n        return Response::json(['error' => 'invalid JSON'], 400);\n    }\n};\n\n$recover = fn(callable $next): Closure => function (Request $r) use ($next): Response {\n    try {\n        return $next($r);\n    } catch (Throwable $e) {\n        return Response::json(['error' => 'internal error'], 500);\n    }\n};\n\n$app = $recover($requireKey($badJson($handler)));\n$key = ['X-API-Key' => 'k1'];\nforeach ([\n    new Request('POST', '/echo', $key, '{\"a\":1}'),\n    new Request('POST', '/echo', [], '{\"a\":1}'),\n    new Request('POST', '/echo', $key, '{\"a\":'),\n    new Request('GET', '/boom', $key),\n] as $req) {\n    $res = $app($req);\n    echo \"{$req->method} {$req->path} -> {$res->status} {$res->body}\\n\";\n}",
"task": "<p>Write a <code>$timing</code>-free logging middleware: <code>function logRequests(callable $next, array &amp;$log): Closure</code> that calls the next handler and appends <code>\"METHOD PATH STATUS\"</code> to <code>$log</code>; and a <code>function onlyJson(callable $next): Closure</code> that returns 415 <code>{\"error\":\"expected a JSON body\"}</code> for POST requests whose <code>Content-Type</code> header isn't <code>application/json</code>. Wrap the starter's handler as <code>logRequests(onlyJson($handler), $log)</code>, run the three requests, and print each response as <code>STATUS BODY</code>, then the log joined with <code> | </code>.</p>\n<pre><code>201 {\"created\":\"OATS\"}\n415 {\"error\":\"expected a JSON body\"}\n200 {\"ok\":true}\nPOST /items 201 | POST /items 415 | GET /health 200</code></pre>",
"st": "<?php\n\ndeclare(strict_types=1);\n\nfinal readonly class Request\n{\n    public function __construct(public string $method, public string $path, public array $headers = [], public string $body = '')\n    {\n    }\n}\n\nfinal readonly class Response\n{\n    public function __construct(public int $status, public string $body)\n    {\n    }\n\n    public static function json(mixed $data, int $status = 200): self\n    {\n        return new self($status, json_encode($data, JSON_THROW_ON_ERROR));\n    }\n}\n\n$handler = function (Request $r): Response {\n    if ($r->method === 'POST') {\n        $data = json_decode($r->body, true, flags: JSON_THROW_ON_ERROR);\n        return Response::json(['created' => $data['sku']], 201);\n    }\n    return Response::json(['ok' => true]);\n};\n\n$requests = [\n    new Request('POST', '/items', ['Content-Type' => 'application/json'], '{\"sku\":\"OATS\"}'),\n    new Request('POST', '/items', ['Content-Type' => 'text/plain'], 'sku=OATS'),\n    new Request('GET', '/health'),\n];",
"ck": "assert(/function\\s+logRequests\\s*\\(\\s*callable\\s+\\$next\\s*,\\s*array\\s+&\\s*\\$log\\s*\\)/.test(code), \"logRequests takes the log by reference.\");\nassert(/function\\s+onlyJson\\s*\\(/.test(code), \"Write onlyJson.\");\nassert(out.trim() === \"201 {\\\"created\\\":\\\"OATS\\\"}\\n415 {\\\"error\\\":\\\"expected a JSON body\\\"}\\n200 {\\\"ok\\\":true}\\nPOST /items 201 | POST /items 415 | GET /health 200\", \"Check the four lines.\");",
"h": "return function (Request $r) use ($next, &$log): Response { $res = $next($r); $log[] = \"{$r->method} {$r->path} {$res->status}\"; return $res; };",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfinal readonly class Request\n{\n    public function __construct(public string $method, public string $path, public array $headers = [], public string $body = '')\n    {\n    }\n}\n\nfinal readonly class Response\n{\n    public function __construct(public int $status, public string $body)\n    {\n    }\n\n    public static function json(mixed $data, int $status = 200): self\n    {\n        return new self($status, json_encode($data, JSON_THROW_ON_ERROR));\n    }\n}\n\n$handler = function (Request $r): Response {\n    if ($r->method === 'POST') {\n        $data = json_decode($r->body, true, flags: JSON_THROW_ON_ERROR);\n        return Response::json(['created' => $data['sku']], 201);\n    }\n    return Response::json(['ok' => true]);\n};\n\n$requests = [\n    new Request('POST', '/items', ['Content-Type' => 'application/json'], '{\"sku\":\"OATS\"}'),\n    new Request('POST', '/items', ['Content-Type' => 'text/plain'], 'sku=OATS'),\n    new Request('GET', '/health'),\n];\n\nfunction logRequests(callable $next, array &$log): Closure\n{\n    return function (Request $r) use ($next, &$log): Response {\n        $res = $next($r);\n        $log[] = \"{$r->method} {$r->path} {$res->status}\";\n        return $res;\n    };\n}\n\nfunction onlyJson(callable $next): Closure\n{\n    return function (Request $r) use ($next): Response {\n        if ($r->method === 'POST' && ($r->headers['Content-Type'] ?? '') !== 'application/json') {\n            return Response::json(['error' => 'expected a JSON body'], 415);\n        }\n        return $next($r);\n    };\n}\n\n$log = [];\n$app = logRequests(onlyJson($handler), $log);\nforeach ($requests as $req) {\n    $res = $app($req);\n    echo \"{$res->status} {$res->body}\\n\";\n}\necho implode(\" | \", $log), \"\\n\";",
"deeper": "<p>Middleware composes like function wrapping: <code>$recover($requireKey($badJson($handler)))</code> means recover runs first and last, around everything. This \"onion\" model is PSR-15 (<code>MiddlewareInterface::process($request, $handler)</code>), used by Slim, Mezzio and Laravel's HTTP kernel.</p>\n<p>The example's recovery middleware returns a generic message: the exception text mentions a password, and leaking internals in API errors is a real-world vulnerability. Log the details; show the user nothing useful to an attacker.</p>",
"terms": [
[
"middleware",
"A wrapper adding behaviour around a request handler."
],
[
"PSR-15",
"The PHP standard for HTTP middleware."
],
[
"415 Unsupported Media Type",
"The request body format isn't accepted."
],
[
"422 Unprocessable Content",
"Well-formed but invalid data."
]
],
"mistakes": [
"Returning exception messages to clients.",
"Middleware order bugs (auth after the handler ran).",
"200 responses for errors."
],
"recap": [
"Middleware: callable(Handler): Handler.",
"Outermost wrapper runs first.",
"Map exceptions to 400/500 centrally.",
"Consistent JSON errors."
],
"qs": [
{
"q": "In $a($b($handler)), which middleware sees the request first?",
"w": "Outermost first.",
"o": [
"$a",
"$b",
"The handler"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Wrapped twice.",
"p": 1,
"c": "<?php\n$wrap = fn(callable $f) => fn($x) => \"[\" . $f($x) . \"]\";\n$h = fn($x) => strtoupper($x);\necho $wrap($wrap($h))(\"ok\"), \"\\n\";",
"a": "[[OK]]"
},
{
"q": "Which status code fits invalid JSON in a request body?",
"w": "Bad Request.",
"a": "400"
},
{
"q": "Why shouldn't an API return the exception message on a 500 error?",
"w": "Log privately instead.",
"o": [
"It can leak internal details useful to attackers",
"Messages are too long for JSON",
"Clients can't parse them"
],
"a": 0
},
{
"q": "What's printed?",
"w": "An [object, method] callable.",
"p": 1,
"c": "<?php\nclass R { public function go(int $n): int { return $n * 2; } }\n$c = [new R(), 'go'];\necho $c(21), \"\\n\";",
"a": "42"
},
{
"q": "Which status fits \"order already cancelled\" when cancelling again?",
"w": "The request conflicts with the current state.",
"o": [
"409 Conflict",
"404 Not Found",
"500 Internal Server Error"
],
"a": 0
}
],
"exOut": "POST /echo -> 200 {\"echo\":{\"a\":1}}\nPOST /echo -> 401 {\"error\":\"missing or bad API key\"}\nPOST /echo -> 400 {\"error\":\"invalid JSON\"}\nGET /boom -> 500 {\"error\":\"internal error\"}"
},
{
"t": "Level project: an order-management API",
"m": 45,
"project": true,
"b": "<p>The order API from the Go course, in framework-free PHP, tested by dispatching Request objects in memory. Requirements:</p>\n<ul><li>An <code>OrderStore</code> class with an array of orders and a sequential ID counter (<code>ord-1</code>, …). Prices from the catalog <code>OATS 349, TEA 450, RICE 899</code>. Orders as arrays or readonly objects encoded in key order <code>id, sku, qty, cents, status</code>.</li><li>Routes: <code>POST /orders</code> (201 + <code>Location</code> header; 422 for unknown SKU or qty outside 1–99; 400 for invalid JSON), <code>GET /orders/{id}</code> (200/404), <code>POST /orders/{id}/cancel</code> (200; 409 if already cancelled), <code>GET /orders?status=open</code> (list sorted by ID).</li><li>Middleware: <code>requireKey</code> (<code>X-API-Key: k1</code>, else 401), invalid-JSON mapping, recovery.</li><li>A <code>do(method, path, body, label, key)</code> helper prints <code>METHOD LABEL -&gt; STATUS BODY</code>.</li></ul>\n<pre><code>POST /orders -&gt; 201 {\"id\":\"ord-1\",\"sku\":\"OATS\",\"qty\":2,\"cents\":698,\"status\":\"open\"}\nPOST /orders -&gt; 201 {\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}\nPOST /orders -&gt; 422 {\"error\":\"unknown sku \\\"COFFEE\\\"\"}\nPOST /orders -&gt; 400 {\"error\":\"invalid JSON\"}\nGET /orders/ord-2 -&gt; 200 {\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}\nGET /orders/ord-9 -&gt; 404 {\"error\":\"order not found\"}\nPOST /orders/ord-1/cancel -&gt; 200 {\"id\":\"ord-1\",\"sku\":\"OATS\",\"qty\":2,\"cents\":698,\"status\":\"cancelled\"}\nPOST /orders/ord-1/cancel -&gt; 409 {\"error\":\"order already cancelled\"}\nGET /orders?status=open -&gt; 200 [{\"id\":\"ord-2\",\"sku\":\"RICE\",\"qty\":1,\"cents\":899,\"status\":\"open\"}]\nGET /orders (no key) -&gt; 401 {\"error\":\"missing or bad API key\"}</code></pre>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\n$uri = '/orders?status=open';\n$parts = parse_url($uri);\nparse_str($parts['query'] ?? '', $query);\necho $parts['path'], \" \", json_encode($query), \"\\n\";\n$ids = ['ord-10', 'ord-2', 'ord-1'];\nusort($ids, fn($a, $b) => (int) substr($a, 4) <=> (int) substr($b, 4));\necho implode(\",\", $ids), \"\\n\";",
"task": "<p>Implement the API and the demo requests so the output matches. (Sort IDs numerically, so ord-10 would follow ord-9.)</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\nconst CATALOG = ['OATS' => 349, 'TEA' => 450, 'RICE' => 899];",
"ck": "assert(/class\\s+OrderStore/.test(code) && /class\\s+Router/.test(code), \"Write OrderStore and Router classes.\");\nassert(/requireKey/.test(code) && /Location/.test(code), \"Add requireKey middleware and a Location header.\");\nassert(out.trim() === \"POST /orders -> 201 {\\\"id\\\":\\\"ord-1\\\",\\\"sku\\\":\\\"OATS\\\",\\\"qty\\\":2,\\\"cents\\\":698,\\\"status\\\":\\\"open\\\"}\\nPOST /orders -> 201 {\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}\\nPOST /orders -> 422 {\\\"error\\\":\\\"unknown sku \\\\\\\"COFFEE\\\\\\\"\\\"}\\nPOST /orders -> 400 {\\\"error\\\":\\\"invalid JSON\\\"}\\nGET /orders/ord-2 -> 200 {\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}\\nGET /orders/ord-9 -> 404 {\\\"error\\\":\\\"order not found\\\"}\\nPOST /orders/ord-1/cancel -> 200 {\\\"id\\\":\\\"ord-1\\\",\\\"sku\\\":\\\"OATS\\\",\\\"qty\\\":2,\\\"cents\\\":698,\\\"status\\\":\\\"cancelled\\\"}\\nPOST /orders/ord-1/cancel -> 409 {\\\"error\\\":\\\"order already cancelled\\\"}\\nGET /orders?status=open -> 200 [{\\\"id\\\":\\\"ord-2\\\",\\\"sku\\\":\\\"RICE\\\",\\\"qty\\\":1,\\\"cents\\\":899,\\\"status\\\":\\\"open\\\"}]\\nGET /orders (no key) -> 401 {\\\"error\\\":\\\"missing or bad API key\\\"}\", \"Check the output line by line.\");",
"h": "$router->add('POST', '/orders/{id}/cancel', function (Request $r) use ($store): Response { ... return $order['status'] === 'cancelled' ? Response::json(['error' => 'order already cancelled'], 409) : ...; });",
"s": "<?php\n\ndeclare(strict_types=1);\n\nconst CATALOG = ['OATS' => 349, 'TEA' => 450, 'RICE' => 899];\n\nfinal readonly class Request\n{\n    public function __construct(\n        public string $method,\n        public string $path,\n        public array $query = [],\n        public array $headers = [],\n        public string $body = '',\n        public array $params = [],\n    ) {\n    }\n\n    public static function make(string $method, string $uri, string $body = '', array $headers = []): self\n    {\n        $parts = parse_url($uri);\n        parse_str($parts['query'] ?? '', $query);\n        return new self($method, $parts['path'], $query, $headers, $body);\n    }\n\n    public function withParams(array $params): self\n    {\n        return new self($this->method, $this->path, $this->query, $this->headers, $this->body, $params);\n    }\n}\n\nfinal readonly class Response\n{\n    public function __construct(public int $status, public array $headers = [], public string $body = '')\n    {\n    }\n\n    public static function json(mixed $data, int $status = 200, array $headers = []): self\n    {\n        return new self($status, ['Content-Type' => 'application/json'] + $headers, json_encode($data, JSON_THROW_ON_ERROR));\n    }\n\n    public static function error(string $message, int $status): self\n    {\n        return self::json(['error' => $message], $status);\n    }\n}\n\nfinal class Router\n{\n    private array $routes = [];\n\n    public function add(string $method, string $pattern, callable $handler): void\n    {\n        $regex = '#^' . preg_replace('#\\{(\\w+)\\}#', '(?<$1>[^/]+)', $pattern) . '$#';\n        $this->routes[] = [$method, $regex, $handler];\n    }\n\n    public function dispatch(Request $req): Response\n    {\n        $allowed = [];\n        foreach ($this->routes as [$method, $regex, $handler]) {\n            if (!preg_match($regex, $req->path, $m)) {\n                continue;\n            }\n            if ($method !== $req->method) {\n                $allowed[] = $method;\n                continue;\n            }\n            return $handler($req->withParams(array_filter($m, 'is_string', ARRAY_FILTER_USE_KEY)));\n        }\n        return $allowed !== []\n            ? new Response(405, ['Allow' => implode(', ', $allowed)])\n            : Response::error('not found', 404);\n    }\n}\n\nfinal class ValidationException extends DomainException\n{\n}\n\nfinal class OrderStore\n{\n    private array $orders = [];\n    private int $nextId = 1;\n\n    public function create(string $sku, int $qty): array\n    {\n        if (!isset(CATALOG[$sku])) {\n            throw new ValidationException(\"unknown sku \\\"$sku\\\"\");\n        }\n        if ($qty < 1 || $qty > 99) {\n            throw new ValidationException('qty must be 1-99');\n        }\n        $id = 'ord-' . $this->nextId++;\n        return $this->orders[$id] = ['id' => $id, 'sku' => $sku, 'qty' => $qty, 'cents' => $qty * CATALOG[$sku], 'status' => 'open'];\n    }\n\n    public function find(string $id): ?array\n    {\n        return $this->orders[$id] ?? null;\n    }\n\n    public function cancel(string $id): ?array\n    {\n        if (!isset($this->orders[$id])) {\n            return null;\n        }\n        $this->orders[$id]['status'] = 'cancelled';\n        return $this->orders[$id];\n    }\n\n    public function list(?string $status): array\n    {\n        $out = array_values(array_filter($this->orders, fn(array $o) => $status === null || $o['status'] === $status));\n        usort($out, fn($a, $b) => (int) substr($a['id'], 4) <=> (int) substr($b['id'], 4));\n        return $out;\n    }\n}\n\nfunction requireKey(callable $next): Closure\n{\n    return function (Request $r) use ($next): Response {\n        if (($r->headers['X-API-Key'] ?? '') !== 'k1') {\n            return Response::error('missing or bad API key', 401);\n        }\n        return $next($r);\n    };\n}\n\nfunction mapErrors(callable $next): Closure\n{\n    return function (Request $r) use ($next): Response {\n        try {\n            return $next($r);\n        } catch (JsonException) {\n            return Response::error('invalid JSON', 400);\n        } catch (ValidationException $e) {\n            return Response::error($e->getMessage(), 422);\n        }\n    };\n}\n\nfunction recover(callable $next): Closure\n{\n    return function (Request $r) use ($next): Response {\n        try {\n            return $next($r);\n        } catch (Throwable) {\n            return Response::error('internal error', 500);\n        }\n    };\n}\n\n$store = new OrderStore();\n$router = new Router();\n$router->add('POST', '/orders', function (Request $r) use ($store): Response {\n    $in = json_decode($r->body, true, flags: JSON_THROW_ON_ERROR);\n    if (!is_array($in) || !is_string($in['sku'] ?? null) || !is_int($in['qty'] ?? null)) {\n        throw new ValidationException('expected {\"sku\": string, \"qty\": int}');\n    }\n    $order = $store->create($in['sku'], $in['qty']);\n    return Response::json($order, 201, ['Location' => \"/orders/{$order['id']}\"]);\n});\n$router->add('GET', '/orders', fn(Request $r): Response => Response::json($store->list($r->query['status'] ?? null)));\n$router->add('GET', '/orders/{id}', function (Request $r) use ($store): Response {\n    $order = $store->find($r->params['id']);\n    return $order === null ? Response::error('order not found', 404) : Response::json($order);\n});\n$router->add('POST', '/orders/{id}/cancel', function (Request $r) use ($store): Response {\n    $order = $store->find($r->params['id']);\n    if ($order === null) {\n        return Response::error('order not found', 404);\n    }\n    if ($order['status'] === 'cancelled') {\n        return Response::error('order already cancelled', 409);\n    }\n    return Response::json($store->cancel($order['id']));\n});\n\n$app = recover(requireKey(mapErrors([$router, 'dispatch'])));\n\nfunction do_(callable $app, string $method, string $uri, string $body = '', string $label = '', bool $key = true): void\n{\n    $headers = $key ? ['X-API-Key' => 'k1'] : [];\n    $res = $app(Request::make($method, $uri, $body, $headers));\n    echo $method, \" \", $label === '' ? $uri : $label, \" -> \", $res->status, \" \", $res->body, \"\\n\";\n}\n\ndo_($app, 'POST', '/orders', '{\"sku\":\"OATS\",\"qty\":2}');\ndo_($app, 'POST', '/orders', '{\"sku\":\"RICE\",\"qty\":1}');\ndo_($app, 'POST', '/orders', '{\"sku\":\"COFFEE\",\"qty\":1}');\ndo_($app, 'POST', '/orders', '{\"sku\":');\ndo_($app, 'GET', '/orders/ord-2');\ndo_($app, 'GET', '/orders/ord-9');\ndo_($app, 'POST', '/orders/ord-1/cancel');\ndo_($app, 'POST', '/orders/ord-1/cancel');\ndo_($app, 'GET', '/orders?status=open');\ndo_($app, 'GET', '/orders', '', '/orders (no key)', false);",
"deeper": "<p>Same API, same responses as the Go version, ten lines of identical output. Go needed a mutex because its server handles requests concurrently in one process; PHP's shared-nothing model means each request gets its own memory, so the in-memory store here only lives for one script run. A real PHP version stores orders in a database (Level 5) and gets concurrency safety from transactions and conditional updates.</p>\n<p><code>do</code> is a reserved word in PHP (do-while), hence <code>do_</code>.</p>",
"terms": [
[
"REST",
"An API style using HTTP methods on resource URLs."
],
[
"Location header",
"Points to a newly created resource."
],
[
"idempotent",
"Safe to repeat with the same effect (GET, PUT, DELETE)."
],
[
"in-memory testing",
"Dispatching requests to the app without a network."
]
],
"mistakes": [
"Status 200 for created resources.",
"Sorting IDs as strings (ord-10 before ord-2).",
"Validation errors as 400 or 500 instead of 422."
],
"recap": [
"Router + handlers + middleware chain.",
"Map exceptions to status codes in one place.",
"Consistent JSON bodies.",
"Test by dispatching Request objects."
],
"mac": "<p>On your Mac, make it real: create <code>public/index.php</code> that builds a Request from <code>$_SERVER</code>, <code>$_GET</code>, <code>getallheaders()</code> and <code>file_get_contents('php://input')</code>, runs <code>$app</code>, and sends the Response (<code>http_response_code</code>, <code>header</code>, <code>echo</code>). Run <code>php -S localhost:8000 public/index.php</code> and test with <code>curl -i -H 'X-API-Key: k1' -d '{\"sku\":\"OATS\",\"qty\":2}' localhost:8000/orders</code>. Then store orders in SQLite so they survive between requests.</p>",
"qs": [
{
"q": "Which status does creating an order return?",
"w": "Created, with a Location header.",
"a": "201"
},
{
"q": "Why is COFFEE rejected with 422 rather than 400?",
"w": "Unprocessable content.",
"o": [
"The JSON is well-formed but the data is invalid",
"COFFEE isn't valid JSON",
"422 means not found"
],
"a": 0
},
{
"q": "What does the second cancel of ord-1 return?",
"w": "Already cancelled.",
"o": [
"409 Conflict",
"200 OK",
"404 Not Found"
],
"a": 0
},
{
"q": "Why does the PHP store not need a mutex like the Go version?",
"w": "Shared-nothing.",
"o": [
"Each PHP request runs in its own memory, so nothing is shared in-process",
"PHP arrays are thread-safe",
"PHP has no concurrency at all anywhere"
],
"a": 0
},
{
"q": "Which middleware runs first for every request in recover(requireKey(mapErrors(...)))?",
"w": "Outermost first.",
"o": [
"recover",
"requireKey",
"mapErrors"
],
"a": 0
},
{
"q": "How many cents is order ord-1?",
"w": "2 × 349.",
"a": "698"
}
],
"exOut": "/orders {\"status\":\"open\"}\nord-1,ord-2,ord-10"
}
],
"predict": [
{
"c": "<?php\necho json_encode(['error' => 'unknown sku \"X\"']), \"\\n\";",
"o": [
"{\"error\":\"unknown sku \\\"X\\\"\"}",
"{\"error\":\"unknown sku \"X\"\"}"
],
"a": "{\"error\":\"unknown sku \\\"X\\\"\"}",
"why": "Quotes are escaped."
},
{
"c": "<?php\necho htmlspecialchars('<b>\"hi\"</b>'), \"\\n\";",
"o": [
"&lt;b&gt;&quot;hi&quot;&lt;/b&gt;",
"<b>\"hi\"</b>"
],
"a": "&lt;b&gt;&quot;hi&quot;&lt;/b&gt;",
"why": "Escaped for HTML."
},
{
"c": "<?php\nparse_str(\"x=1&x=2\", $q);\necho $q['x'], \"\\n\";",
"o": [
"2",
"1"
],
"a": "2",
"why": "The last value wins without []."
},
{
"c": "<?php\n$ids = ['ord-10', 'ord-9'];\nsort($ids);\necho $ids[0], \"\\n\";",
"o": [
"ord-10",
"ord-9"
],
"a": "ord-10",
"why": "String sort: \"1\" < \"9\"."
},
{
"c": "<?php\n$a = fn(callable $n) => fn($x) => $n($x) . \"a\";\n$b = fn(callable $n) => fn($x) => $n($x) . \"b\";\necho $a($b(fn($x) => $x))(\"-\"), \"\\n\";",
"o": [
"-ba",
"-ab"
],
"a": "-ba",
"why": "The inner wrapper appends first."
},
{
"c": "<?php\nvar_dump(password_verify(\"x\", password_hash(\"x\", PASSWORD_DEFAULT)));",
"o": [
"bool(true)",
"bool(false)"
],
"a": "bool(true)",
"why": "Verify handles the salt."
},
{
"c": "<?php\npreg_match('#^/a/(?<id>[^/]+)$#', '/a/7', $m);\necho count($m), \"\\n\";",
"o": [
"3",
"2"
],
"a": "3",
"why": "Whole match, named group, and its numbered copy."
},
{
"c": "<?php\necho urlencode(\"a&b=c\"), \"\\n\";",
"o": [
"a%26b%3Dc",
"a&b=c"
],
"a": "a%26b%3Dc",
"why": "Reserved characters are encoded."
},
{
"c": "<?php\n$h = ['Content-Type' => 'application/json'] + ['Content-Type' => 'text/html', 'Location' => '/x'];\necho count($h), \" \", $h['Content-Type'], \"\\n\";",
"o": [
"2 application/json",
"2 text/html"
],
"a": "2 application/json",
"why": "Union keeps the left value."
},
{
"c": "<?php\necho filter_var(\"0\", FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) === false ? \"rejected\" : \"ok\", \"\\n\";",
"o": [
"rejected",
"ok"
],
"a": "rejected",
"why": "Below the minimum."
}
],
"bugs": [
{
"c": "<?php\n$name = '<img src=x onerror=alert(1)>';\necho \"<p>Hello, $name</p>\\n\";",
"o": "<p>Hello, &lt;img src=x onerror=alert(1)&gt;</p>",
"tip": "User data printed into HTML unescaped is an XSS hole. Escape with htmlspecialchars.",
"fix": "<?php\n$name = '<img src=x onerror=alert(1)>';\necho \"<p>Hello, \", htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'), \"</p>\\n\";"
},
{
"c": "<?php\n$users = ['nigel@example.com' => md5('tips4days!')];\necho strlen($users['nigel@example.com']) === 60 ? \"bcrypt hash stored\" : \"weak hash stored\", \"\\n\";",
"o": "bcrypt hash stored",
"tip": "md5 is fast and unsalted, unsuitable for passwords. Use password_hash.",
"fix": "<?php\n$users = ['nigel@example.com' => password_hash('tips4days!', PASSWORD_DEFAULT)];\necho strlen($users['nigel@example.com']) === 60 ? \"bcrypt hash stored\" : \"weak hash stored\", \"\\n\";"
},
{
"c": "<?php\n$routes = ['/orders' => 'list', '/orders/(?<id>[^/]+)' => 'show'];\n$path = '/orders/ord-7';\nforeach ($routes as $pattern => $name) {\n    if (preg_match(\"#$pattern#\", $path)) {\n        echo $name, \"\\n\";\n        break;\n    }\n}",
"o": "show",
"tip": "The patterns aren't anchored, so '/orders' matches inside '/orders/ord-7'. Anchor with ^ and $.",
"fix": "<?php\n$routes = ['/orders' => 'list', '/orders/(?<id>[^/]+)' => 'show'];\n$path = '/orders/ord-7';\nforeach ($routes as $pattern => $name) {\n    if (preg_match(\"#^$pattern$#\", $path)) {\n        echo $name, \"\\n\";\n        break;\n    }\n}"
},
{
"c": "<?php\n$session = ['csrf' => 'a1b2c3'];\n$given = true;\necho $session['csrf'] == $given ? \"accepted\" : \"rejected\", \"\\n\";",
"o": "rejected",
"tip": "A JSON body can send true instead of a string, and any non-empty string == true. Check the type and compare with hash_equals.",
"fix": "<?php\n$session = ['csrf' => 'a1b2c3'];\n$given = true;\necho is_string($given) && hash_equals($session['csrf'], $given) ? \"accepted\" : \"rejected\", \"\\n\";"
},
{
"c": "<?php\nfunction requireKey(callable $next): Closure\n{\n    return function (array $r) use ($next): string {\n        $res = $next($r);\n        if (($r['key'] ?? '') !== 'k1') {\n            return \"401\";\n        }\n        return $res;\n    };\n}\n\n$deleted = [];\n$handler = function (array $r) use (&$deleted): string {\n    $deleted[] = $r['id'];\n    return \"200\";\n};\necho requireKey($handler)(['id' => 'ord-1']), \" deleted \", count($deleted), \"\\n\";",
"o": "401 deleted 0",
"tip": "The middleware runs the handler before checking the key, so the unauthorised delete already happened. Check first.",
"fix": "<?php\nfunction requireKey(callable $next): Closure\n{\n    return function (array $r) use ($next): string {\n        if (($r['key'] ?? '') !== 'k1') {\n            return \"401\";\n        }\n        return $next($r);\n    };\n}\n\n$deleted = [];\n$handler = function (array $r) use (&$deleted): string {\n    $deleted[] = $r['id'];\n    return \"200\";\n};\necho requireKey($handler)(['id' => 'ord-1']), \" deleted \", count($deleted), \"\\n\";"
},
{
"c": "<?php\n$ids = ['ord-2', 'ord-10', 'ord-1'];\nsort($ids);\necho implode(\",\", $ids), \"\\n\";",
"o": "ord-1,ord-2,ord-10",
"tip": "String sorting puts ord-10 before ord-2. Compare the numeric part.",
"fix": "<?php\n$ids = ['ord-2', 'ord-10', 'ord-1'];\nusort($ids, fn($a, $b) => (int) substr($a, 4) <=> (int) substr($b, 4));\necho implode(\",\", $ids), \"\\n\";"
},
{
"c": "<?php\nfunction handle(string $body): string\n{\n    try {\n        $data = json_decode($body, true, flags: JSON_THROW_ON_ERROR);\n        return \"200\";\n    } catch (Throwable $e) {\n        return \"500 \" . $e->getMessage();\n    }\n}\n\necho handle('{\"sku\":'), \"\\n\";",
"o": "400 invalid JSON",
"tip": "Bad client input is reported as a server error (500) with internal details. Catch JsonException as a 400.",
"fix": "<?php\nfunction handle(string $body): string\n{\n    try {\n        $data = json_decode($body, true, flags: JSON_THROW_ON_ERROR);\n        return \"200\";\n    } catch (JsonException) {\n        return \"400 invalid JSON\";\n    }\n}\n\necho handle('{\"sku\":'), \"\\n\";"
},
{
"c": "<?php\n$tip = filter_var(\"-500\", FILTER_VALIDATE_INT);\necho $tip === false ? \"invalid tip\" : \"tip $tip\", \"\\n\";",
"o": "invalid tip",
"tip": "Without a range, -500 is a valid int and gets accepted. Add min_range and max_range.",
"fix": "<?php\n$tip = filter_var(\"-500\", FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => 5000]]);\necho $tip === false ? \"invalid tip\" : \"tip $tip\", \"\\n\";"
}
]
});
