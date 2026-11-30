DETAIL("NumPy: fast numbers", {
deeper:`<p>NumPy is fast because an array is one block of memory holding numbers of a single type (its <code>dtype</code>, such as <code>int64</code> or <code>float64</code>), and its operations are loops written in C. A Python list holds pointers to separate objects scattered around memory, so every step of a Python loop pays for type checks and lookups. Vectorized NumPy code is routinely 10–100× faster.</p>
<p><strong>Broadcasting</strong> lets arrays of different shapes combine: NumPy lines up shapes from the right, and a dimension of size 1 stretches to match. So a <code>(3, 4)</code> array minus a <code>(4,)</code> array subtracts the row from every row, which is how you centre each column with <code>X - X.mean(axis=0)</code>.</p>
<p>Two traps: slicing returns a <strong>view</strong> that shares memory (changing it changes the original; use <code>.copy()</code> when you need independence), and integer dtypes can silently overflow, unlike Python ints. <code>axis=0</code> means "down the rows" (one result per column); <code>axis=1</code> means "across" (one result per row).</p>`,
terms:[["ndarray","NumPy's n-dimensional array of one data type."],["dtype","The element type of an array, like int64 or float64."],["vectorization","Applying an operation to whole arrays instead of looping."],["broadcasting","Rules for combining arrays of different shapes."],["shape","A tuple giving the size of each dimension."],["boolean mask","An array of True/False used to select elements."]],
mistakes:["Looping over array elements in Python, which throws away the speed.","Forgetting that slices are views and modifying the original by accident.","Mixing up axis=0 and axis=1."],
recap:["Arrays hold one dtype in contiguous memory.","Operations apply element-wise and are vectorized.","Boolean masks filter: a[a > 0].","axis=0 collapses rows (per column); axis=1 per row."],
qs:[
{q:"What does this print?",c:"import numpy as np\na = np.array([1, 2, 3])\nprint((a * 2 + 1).tolist())",a:"[3, 5, 7]",p:1,w:"Operations apply to every element."},
{q:"What does this print?",c:"import numpy as np\nm = np.arange(6).reshape(2, 3)\nprint(m.shape, m.sum(axis=0).tolist())",a:"(2, 3) [3, 5, 7]",p:1,w:"axis=0 sums down each column."},
{q:"What does this print?",c:"import numpy as np\na = np.array([5, -2, 8, -1])\nprint(a[a > 0].tolist())",a:"[5, 8]",p:1,w:"A boolean mask keeps the True positions."},
{q:"What does this print?",c:"import numpy as np\na = np.arange(5)\nb = a[1:3]\nb[0] = 99\nprint(a.tolist())",o:["[0, 1, 2, 3, 4]","[0, 99, 2, 3, 4]","Error"],a:1,p:1,w:"Slices are views that share memory with the original."},
{q:"Why is NumPy much faster than Python lists for arithmetic?",o:["It uses more threads by default","Arrays store one type contiguously and loop in C","It caches results"],a:1,w:"Vectorized C loops skip per-element Python overhead."},
{q:"What does this print?",c:"import numpy as np\nm = np.ones((2, 3))\nprint((m + np.array([1, 2, 3])).tolist())",a:"[[2.0, 3.0, 4.0], [2.0, 3.0, 4.0]]",p:1,w:"Broadcasting adds the row to each row."}
]});

DETAIL("pandas: data analysis", {
deeper:`<p>A <strong>DataFrame</strong> is a table of named columns, each a Series sharing an <strong>index</strong> (row labels). Most of pandas follows a "split–apply–combine" pattern: <code>df.groupby("day")["kcal"].sum()</code> splits rows by day, applies sum to each group, and combines the results into a new Series.</p>
<p>Select carefully: <code>df["col"]</code> gets a column, <code>df.loc[rows, cols]</code> selects by <em>label</em>, and <code>df.iloc[rows, cols]</code> by <em>position</em>. Filtering uses boolean masks just like NumPy, combined with <code>&amp;</code> and <code>|</code> and parentheses: <code>df[(df.kcal &gt; 500) &amp; (df.meal == "lunch")]</code>.</p>
<p>Real data is messy: <code>df.isna().sum()</code> counts missing values per column, <code>fillna</code> and <code>dropna</code> handle them, <code>pd.to_datetime</code> parses dates, and <code>astype</code> fixes types. Always check <code>df.info()</code> and <code>df.describe()</code> first. Avoid row-by-row loops (<code>iterrows</code>); vectorized column operations are far faster.</p>`,
terms:[["DataFrame","A 2-D table with labeled rows and columns."],["Series","A single labeled column of data."],["index","The row labels of a Series or DataFrame."],["groupby","Split rows into groups, apply a function, combine results."],["loc / iloc","Selection by label / by integer position."],["NaN","Not a Number: pandas' marker for missing values."]],
mistakes:["Using and/or instead of &/| in filters (and forgetting the parentheses).","Looping with iterrows instead of using vectorized column operations.","Ignoring missing values, which silently skews averages."],
recap:["read_csv loads data; head, info and describe explore it.","Filter with boolean masks; select with loc/iloc.","groupby + agg summarizes.","Handle NaN deliberately with fillna or dropna."],
qs:[
{q:"What does this print?",c:"import pandas as pd\ndf = pd.DataFrame({\"meal\": [\"a\", \"b\", \"a\"], \"kcal\": [300, 500, 200]})\nprint(int(df.groupby(\"meal\")[\"kcal\"].sum()[\"a\"]))",a:"500",p:1,w:"Group a's rows sum to 300 + 200."},
{q:"What does this print?",c:"import pandas as pd\ndf = pd.DataFrame({\"kcal\": [300, 700, 650]})\nprint(len(df[df[\"kcal\"] > 500]))",a:"2",p:1,w:"The boolean mask keeps two rows."},
{q:"What does this print?",c:"import pandas as pd\ns = pd.Series([1.0, None, 3.0])\nprint(int(s.isna().sum()), float(s.mean()))",a:"1 2.0",p:1,w:"mean skips missing values by default."},
{q:"Which selects rows and columns by integer position?",o:["df.loc","df.iloc","df.at"],a:1,w:"iloc = integer location; loc = labels."},
{q:"Which operator combines two conditions in a pandas filter?",o:["and","&","&&"],a:1,w:"Use & with parentheses around each condition."},
{q:"Which method shows column types and non-null counts? Type it as df.<name>().",a:["df.info()","info","info()","df.info"],w:"info() is the first thing to run on new data."}
]});

DETAIL("Data visualization", {
deeper:`<p>Choose the chart by the question: <strong>change over time</strong> → line chart; <strong>comparing categories</strong> → bar chart (start the axis at zero); <strong>distribution</strong> → histogram or box plot; <strong>relationship between two numbers</strong> → scatter plot. Pie charts are hard to read beyond two or three slices.</p>
<p>Matplotlib has two interfaces: the quick <code>plt.plot()</code> state machine and the explicit object-oriented one, <code>fig, ax = plt.subplots()</code> then <code>ax.plot()</code>. Prefer the explicit style for anything beyond a quick look; it's clearer with multiple subplots. Seaborn builds statistical plots on top of Matplotlib, and Plotly makes interactive charts for the web.</p>
<p>Honest charts: label axes with units, title what the reader should learn, avoid 3-D effects, use colour sparingly and consistently, and be wary of truncated y-axes that exaggerate differences. Save with <code>fig.savefig("chart.png", dpi=200, bbox_inches="tight")</code>.</p>`,
terms:[["Figure","The whole image in Matplotlib."],["Axes","One plot area within a figure."],["histogram","A chart showing how values are distributed across bins."],["scatter plot","Points showing the relationship between two variables."],["subplots","Several axes arranged in one figure."]],
mistakes:["Unlabeled axes and missing units.","Truncated bar-chart axes that exaggerate differences.","Using a pie chart for many categories."],
recap:["Line for time, bar for categories, histogram for distributions, scatter for relationships.","Use fig, ax = plt.subplots() for clarity.","Label everything; title the insight.","savefig exports images."],
qs:[
{q:"Which chart best shows weight change over 12 weeks?",o:["Pie chart","Line chart","Histogram"],a:1,w:"Line charts show change over time."},
{q:"Which chart shows how a single variable's values are distributed?",o:["Histogram","Scatter plot","Line chart"],a:0,w:"Histograms bin values to show the distribution."},
{q:"What does fig, ax = plt.subplots() return?",o:["Two figures","A Figure and an Axes","A list of colours"],a:1,w:"The figure is the canvas; the axes is the plot area."},
{q:"Which chart compares two numeric variables, like calories against weight change?",a:["scatter","scatter plot","scatterplot"],w:"Each point is one observation."},
{q:"Which Matplotlib method saves a figure to a file? Type it as fig.<name>.",a:["fig.savefig","savefig","savefig()","fig.savefig()"],w:"fig.savefig(\"chart.png\", dpi=200)."},
{q:"Why can a bar chart with a y-axis starting at 95 mislead?",o:["It exaggerates small differences","Bars can't start above zero","It hides the labels"],a:0,w:"Bar length should be proportional to value."}
]});

DETAIL("Statistics and simulation", {
deeper:`<p>The <strong>mean</strong> is pulled by outliers; the <strong>median</strong> isn't. Income, house prices and response times are skewed, so report the median (and often percentiles like p95). <strong>Standard deviation</strong> measures typical distance from the mean; for roughly normal data, about 68% of values fall within one standard deviation and 95% within two.</p>
<p><strong>Monte Carlo simulation</strong> estimates probabilities by running a random experiment many times. The error shrinks with the square root of the number of trials, so 100× more trials gives about 10× more accuracy. Always seed the generator (<code>random.seed(42)</code> or <code>np.random.default_rng(42)</code>) so results are reproducible.</p>
<p>Correlation measures linear association from −1 to 1, but <strong>correlation is not causation</strong>: a hidden third factor (a confounder) can drive both. Small samples are noisy, so be careful drawing conclusions from a week of data; that's the same reason single studies deserve less weight than multiple consistent ones.</p>`,
terms:[["mean / median","The average / the middle value."],["standard deviation","Typical distance of values from the mean."],["Monte Carlo","Estimating results by repeated random simulation."],["seed","A starting value that makes random results reproducible."],["correlation","How strongly two variables move together, from −1 to 1."],["confounder","A hidden factor that affects both variables."]],
mistakes:["Reporting the mean of skewed data instead of the median.","Not seeding random simulations, so results can't be reproduced.","Treating correlation as proof of causation."],
recap:["statistics module: mean, median, stdev.","Median resists outliers.","Simulate many trials; accuracy grows with √n.","Correlation ≠ causation."],
qs:[
{q:"What does this print?",c:"import statistics as st\nd = [2, 3, 3, 4, 100]\nprint(st.mean(d), st.median(d))",a:"22.4 3",p:1,w:"One outlier drags the mean; the median stays put."},
{q:"What does this print?",c:"import random\nrandom.seed(1)\na = random.random()\nrandom.seed(1)\nprint(a == random.random())",a:"True",p:1,w:"The same seed gives the same sequence."},
{q:"What does this print?",c:"print(round(1 - (5 / 6) ** 2, 4))",a:"0.3056",p:1,w:"Chance of at least one six in two rolls."},
{q:"To make a Monte Carlo estimate about 10× more accurate, roughly how many more trials do you need?",o:["10×","100×","2×"],a:1,w:"Error shrinks with the square root of the trial count."},
{q:"Ice-cream sales and sunburns are correlated. What's the likely explanation?",o:["Ice cream causes sunburn","A confounder: hot sunny weather","Pure coincidence"],a:1,w:"Correlation isn't causation."},
{q:"Which statistic is better for skewed data like house prices: mean or median?",a:["median","the median"],w:"The median resists outliers."}
]});

DETAIL("Machine learning foundations", {
deeper:`<p>The core workflow: split data into <strong>training</strong> and <strong>test</strong> sets, fit a model on training data only, and judge it on test data it has never seen. Scoring on training data rewards memorization. <strong>Cross-validation</strong> repeats the split several times for a more reliable estimate.</p>
<p><strong>Overfitting</strong> means the model learned noise: great training scores, poor test scores. Fixes include more data, simpler models, regularization and fewer features. <strong>Underfitting</strong> is the opposite: too simple to capture the pattern. <strong>Data leakage</strong> (information from the test set or the future sneaking into training, like scaling before splitting) produces impressive scores that collapse in real use.</p>
<p>Pick metrics that match the cost of errors. Accuracy misleads on imbalanced data: if 99% of transactions are legitimate, "always legit" is 99% accurate and useless. Use <strong>precision</strong> (of flagged items, how many were right) and <strong>recall</strong> (of real positives, how many were caught). Always compare against a simple <strong>baseline</strong> first.</p>`,
terms:[["supervised learning","Learning from labeled examples to predict labels."],["features / target","The inputs / the value to predict."],["train/test split","Holding out data to evaluate on unseen examples."],["overfitting","Memorizing training data instead of learning the pattern."],["data leakage","Test or future information leaking into training."],["precision / recall","Correctness of positive predictions / share of positives found."]],
mistakes:["Evaluating on the training data.","Preprocessing (like scaling) before splitting, which leaks information.","Using accuracy on heavily imbalanced data."],
recap:["Split, fit on train, evaluate on test.","Overfitting: train good, test bad.","Beat a simple baseline first.","Choose metrics by the cost of each error."],
qs:[
{q:"A model scores 99% on training data and 60% on test data. What's happening?",o:["Underfitting","Overfitting","Perfect generalization"],a:1,w:"It memorized the training data."},
{q:"What does this print?",c:"tp, fp, fn = 8, 2, 4\nprint(tp / (tp + fp), round(tp / (tp + fn), 3))",a:"0.8 0.667",p:1,w:"Precision = 8/10; recall = 8/12."},
{q:"Why is accuracy misleading for fraud detection where 1% of cases are fraud?",o:["Fraud is hard to define","Predicting 'never fraud' scores 99% while catching nothing","Accuracy can't be computed for fraud"],a:1,w:"Use precision and recall on imbalanced data."},
{q:"What does this print?",c:"xs = [1, 2, 3, 4]\nys = [3, 5, 7, 9]\nmx, my = sum(xs) / 4, sum(ys) / 4\nslope = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)\nprint(slope, my - slope * mx)",a:"2.0 1.0",p:1,w:"Least squares finds y = 2x + 1."},
{q:"What do you call information from the test set sneaking into training? (two words)",a:["data leakage","leakage"],w:"It inflates scores that collapse in real use."},
{q:"In supervised learning, what's the name for the column you want to predict?",a:["target","label","the target","y"],w:"Features are the inputs; the target is the output."}
]});

DETAIL("How web backends work", {
deeper:`<p>Every web request follows the same path: DNS turns a domain into an IP address, the browser opens a TCP connection (with TLS for HTTPS), sends an HTTP request (method, path, headers, optional body), and the server replies with a status code, headers and a body. Backends are programs that turn requests into responses, usually by reading or writing a database.</p>
<p>HTTP is <strong>stateless</strong>: each request stands alone, so sessions are carried in cookies or tokens. Methods have meaning: GET reads (safe and idempotent), POST creates, PUT replaces, PATCH updates partially, DELETE removes. <strong>Idempotent</strong> means repeating the request has the same effect as doing it once, which matters when networks retry.</p>
<p>Status codes in families: 2xx success (200 OK, 201 Created, 204 No Content), 3xx redirects, 4xx client errors (400 bad request, 401 not authenticated, 403 forbidden, 404 not found, 422 validation failed, 429 too many requests), 5xx server errors (500, 503). Python web apps speak WSGI (sync, Flask/Django) or ASGI (async, FastAPI) to the server that runs them.</p>`,
terms:[["HTTP method","The verb of a request: GET, POST, PUT, PATCH, DELETE."],["status code","A 3-digit result code like 200 or 404."],["endpoint","A URL path plus method that the API handles."],["stateless","Each request carries everything needed; the server keeps no memory between them."],["idempotent","Repeating the request has the same effect as doing it once."],["JSON","The usual text format for API data."]],
mistakes:["Using GET for actions that change data.","Returning 200 with an error message instead of a proper 4xx code.","Confusing 401 (not logged in) with 403 (logged in but not allowed)."],
recap:["Request: method, path, headers, body. Response: status, headers, body.","GET reads; POST creates; PUT/PATCH update; DELETE removes.","2xx ok, 4xx client error, 5xx server error.","HTTP is stateless; sessions use cookies or tokens."],
qs:[
{q:"Which status code means a new resource was created?",o:["200","201","204"],a:1,w:"201 Created, usually after POST."},
{q:"A logged-in user tries to view someone else's private data. Which code fits?",o:["401","403","404"],a:1,w:"403: authenticated but not allowed."},
{q:"What does this print?",c:"import json\nbody = json.dumps({\"id\": 7, \"ok\": True})\nprint(body, json.loads(body)[\"ok\"])",a:"{\"id\": 7, \"ok\": true} True",p:1,w:"JSON uses lowercase true; Python gets True back."},
{q:"Which HTTP method should only read data and never change it?",o:["GET","POST","DELETE"],a:0,w:"GET is safe and idempotent."},
{q:"What's the term for a request that has the same effect whether sent once or many times?",a:["idempotent","idempotence"],w:"PUT and DELETE are idempotent; POST usually isn't."},
{q:"What does this print?",c:"from urllib.parse import urlparse, parse_qs\nu = urlparse(\"https://api.example.com/meals?day=mon&limit=5\")\nprint(u.path, parse_qs(u.query)[\"limit\"])",a:"/meals ['5']",p:1,w:"Query parameters arrive as strings in lists."}
]});

DETAIL("FastAPI", {
deeper:`<p>FastAPI builds on two libraries: <strong>Starlette</strong> (the async web toolkit) and <strong>Pydantic</strong> (validation). Your type hints do triple duty: they validate incoming data, convert it (a path parameter <code>"7"</code> becomes the int <code>7</code>), and generate interactive OpenAPI docs at <code>/docs</code>, all from one function signature.</p>
<p>Parameters come from different places: names in the path (<code>/meals/{meal_id}</code>) are path parameters, simple typed arguments not in the path are query parameters, and a Pydantic model argument is the JSON body. Invalid input returns a detailed 422 automatically. <code>response_model</code> filters what you send back, so you never leak fields like password hashes.</p>
<p><strong>Dependency injection</strong> with <code>Depends()</code> shares setup across endpoints: a database session, the current user from a token, pagination parameters. Dependencies can be swapped in tests with <code>app.dependency_overrides</code>, and <code>TestClient</code> calls your API without a running server.</p>`,
terms:[["path operation","A function decorated with @app.get, @app.post and so on."],["path parameter","A variable part of the URL, like {meal_id}."],["query parameter","A ?key=value part of the URL."],["Pydantic model","A class that validates and converts data from type hints."],["Depends","FastAPI's dependency-injection marker."],["OpenAPI","A standard description of an API, used for the /docs page."]],
mistakes:["Returning ORM objects with secret fields instead of using response_model.","Calling blocking code (like time.sleep or requests) inside async def endpoints.","Forgetting that invalid input gets a 422, not a 400, by default."],
recap:["Type hints validate, convert and document.","Path, query and body parameters are inferred from the signature.","response_model controls output; HTTPException signals errors.","Depends shares setup; TestClient tests without a server."],
qs:[
{q:"In @app.get(\"/meals/{meal_id}\") with def get(meal_id: int), what happens to /meals/abc?",o:["meal_id is 'abc'","FastAPI returns a 422 validation error","The server crashes"],a:1,w:"The int hint is enforced automatically."},
{q:"Where does FastAPI serve interactive API docs by default?",o:["/help","/docs","/api"],a:1,w:"Generated from your OpenAPI schema."},
{q:"Which library does FastAPI use for data validation?",o:["Marshmallow","Pydantic","attrs"],a:1,w:"Pydantic models define request and response shapes."},
{q:"What does this print?",c:"from pydantic import BaseModel, ValidationError\nclass Meal(BaseModel):\n    name: str\n    kcal: int\nprint(Meal(name=\"oats\", kcal=\"350\").kcal + 1)",a:"351",p:1,w:"Pydantic converts the string \"350\" to an int."},
{q:"Which FastAPI function marks a parameter as a shared dependency? Type its name.",a:["Depends","Depends()"],w:"def endpoint(db = Depends(get_db))."},
{q:"Which exception do you raise to return a 404 from an endpoint? Type its name.",a:["HTTPException"],w:"raise HTTPException(status_code=404, detail=\"Not found\")."}
]});

DETAIL("Django and the full-stack picture", {
deeper:`<p>Django is "batteries included": an ORM, migrations, an admin site, authentication, forms, templates and security protections out of the box. It follows <strong>MTV</strong>: Models (data), Templates (HTML), Views (logic). A project contains apps; <code>python manage.py startapp</code>, <code>makemigrations</code>, <code>migrate</code> and <code>runserver</code> are the everyday commands.</p>
<p>The ORM turns Python into SQL: <code>Meal.objects.filter(kcal__gt=500).order_by("-date")</code>. QuerySets are <strong>lazy</strong>: no SQL runs until you iterate, slice or count. The classic performance bug is <strong>N+1 queries</strong> (one query for a list, then one per item for its related object); fix it with <code>select_related</code> (joins) or <code>prefetch_related</code>.</p>
<p>The full-stack picture: a frontend (HTML templates, or a JavaScript app in React or similar, or a mobile app) talks to a backend API, which talks to a database, often with a cache (Redis), a task queue (Celery) for slow jobs, and object storage for files. Django REST Framework or Django Ninja add API tooling when Django serves a separate frontend.</p>`,
terms:[["ORM","Object-relational mapper: works with database rows as Python objects."],["migration","A versioned change to the database schema."],["QuerySet","A lazy, chainable database query in Django."],["MTV","Model–Template–View, Django's architecture."],["N+1 query problem","One query for a list plus one per item."],["admin","Django's auto-generated management interface."]],
mistakes:["Editing the database by hand instead of using migrations.","Triggering N+1 queries in loops over related objects.","Putting business logic in templates."],
recap:["Django: batteries-included framework with ORM, admin and auth.","makemigrations then migrate to change the schema.","QuerySets are lazy and chainable.","Fix N+1 with select_related / prefetch_related."],
qs:[
{q:"Which Django command generates migration files from model changes?",o:["python manage.py migrate","python manage.py makemigrations","python manage.py runserver"],a:1,w:"makemigrations writes them; migrate applies them."},
{q:"What does MTV stand for in Django?",o:["Model–Template–View","Main–Test–Verify","Module–Type–Value"],a:0,w:"Django's take on MVC."},
{q:"Showing 50 orders each runs one extra query for its customer. What's this called?",o:["The N+1 query problem","A deadlock","A race condition"],a:1,w:"Fix it with select_related."},
{q:"When does a Django QuerySet actually run its SQL?",o:["As soon as it's created","When it's evaluated, e.g. iterated or counted","Never"],a:1,w:"QuerySets are lazy."},
{q:"What does ORM stand for?",a:["object-relational mapper","object relational mapper","object-relational mapping","object relational mapping"],w:"It maps rows to objects."},
{q:"Which QuerySet method performs a SQL join to fetch a related object in the same query? Type its name.",a:["select_related","select_related()"],w:"prefetch_related handles many-to-many and reverse relations."}
]});

DETAIL("Shipping it: Docker and deployment", {
deeper:`<p>A <strong>container image</strong> bundles your code, Python, and every dependency into one artifact that runs the same on your Mac, CI and the server, which ends "works on my machine". Images are built in <strong>layers</strong>, one per Dockerfile instruction, and cached: copy <code>requirements.txt</code> and install dependencies <em>before</em> copying your code, so code edits don't reinstall everything.</p>
<p>Configuration belongs in <strong>environment variables</strong>, not in code (the Twelve-Factor App principles): database URLs, secret keys and debug flags change between environments while the image stays the same. Never bake secrets into images; anyone with the image can read them.</p>
<p>Deployment options range from platforms (Render, Railway, Fly.io) that run a container from a Git push, to managed cloud services, to Kubernetes for large fleets. Production essentials: a real server (uvicorn or gunicorn, not a dev server), HTTPS, health-check endpoints, logs collected centrally, and a CI pipeline that runs tests before every deploy.</p>`,
terms:[["container","An isolated running instance of an image."],["image","A packaged filesystem and config built from a Dockerfile."],["Dockerfile","Instructions for building an image."],["layer","One cached step of an image build."],["environment variable","Configuration passed to a program by its environment."],["CI/CD","Automatically testing and deploying code on every change."]],
mistakes:["Copying all code before installing dependencies, breaking layer caching.","Baking secrets into images or committing them to Git.","Running the development server in production."],
recap:["Images package code and dependencies; containers run them.","Order Dockerfile steps for caching.","Config and secrets via environment variables.","CI runs tests before each deploy."],
qs:[
{q:"What does this print?",c:"import os\nos.environ[\"APP_ENV\"] = \"prod\"\nprint(os.environ.get(\"APP_ENV\"), os.environ.get(\"MISSING\", \"default\"))",a:"prod default",p:1,w:"get returns a fallback for unset variables."},
{q:"Why copy requirements.txt and pip install before copying the rest of the code?",o:["Docker requires that order","Dependency layers stay cached when only code changes","It makes the image smaller"],a:1,w:"Code edits then skip the slow install step."},
{q:"Where should a production secret key live?",o:["In settings.py","In an environment variable or secret store","In the Docker image"],a:1,w:"Keep secrets out of code and images."},
{q:"What's the difference between an image and a container?",o:["They're the same","An image is the package; a container is a running instance","A container builds images"],a:1,w:"Like a class and an instance."},
{q:"Which file contains the instructions for building a Docker image? Type its name.",a:["Dockerfile"],w:"Each instruction becomes a layer."},
{q:"Which Docker command starts a container from an image? Type it as docker <word>.",a:["docker run","run"],w:"docker build makes images; docker run starts containers."}
]});

DETAIL("Authentication and security", {
deeper:`<p><strong>Authentication</strong> answers "who are you?"; <strong>authorization</strong> answers "what may you do?". Passwords must be stored with a slow, salted hash (bcrypt, scrypt or Argon2, or PBKDF2 from hashlib) so a stolen database doesn't reveal them. A <strong>salt</strong> is random data per user, so identical passwords produce different hashes and precomputed tables are useless.</p>
<p>Sessions versus tokens: session cookies store an ID the server looks up; <strong>JWTs</strong> are signed tokens carrying claims (user ID, expiry) that the server verifies without a lookup. JWTs are signed, not encrypted, so never put secrets in them, and keep their lifetimes short.</p>
<p>The OWASP Top 10 lists the most common web vulnerabilities: broken access control, injection (SQL, command), cryptographic failures, insecure design and more. Defences: parameterized queries, validating all input, escaping output (to prevent XSS), CSRF tokens for cookie-based forms, rate limiting logins, HTTPS everywhere, and least privilege for every account and key. Compare secrets with <code>hmac.compare_digest</code> to avoid timing attacks.</p>`,
terms:[["authentication","Verifying who a user is."],["authorization","Deciding what an authenticated user may do."],["salt","Random data added to each password before hashing."],["JWT","JSON Web Token: a signed token carrying claims."],["SQL injection","Attacker input changing the meaning of a query."],["OWASP Top 10","A list of the most critical web security risks."]],
mistakes:["Storing passwords in plain text or with a fast hash like plain SHA-256.","Building SQL with f-strings from user input.","Putting sensitive data in a JWT, which anyone can decode."],
recap:["Hash passwords with a slow, salted algorithm.","Authentication ≠ authorization.","Parameterize queries; escape output; validate input.","Least privilege, HTTPS and short-lived tokens."],
qs:[
{q:"What does this print?",c:"import hashlib, os\nsalt = os.urandom(16)\nh1 = hashlib.pbkdf2_hmac(\"sha256\", b\"pw\", salt, 1000)\nh2 = hashlib.pbkdf2_hmac(\"sha256\", b\"pw\", os.urandom(16), 1000)\nprint(len(h1), h1 == h2)",a:"32 False",p:1,w:"Different salts make the same password hash differently."},
{q:"What does this print?",c:"import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE u (name TEXT)\")\ndb.execute(\"INSERT INTO u VALUES ('ann')\")\nevil = \"x' OR '1'='1\"\nprint(len(db.execute(\"SELECT * FROM u WHERE name = ?\", (evil,)).fetchall()))",a:"0",p:1,w:"Parameters are treated as data, so the injection fails."},
{q:"Which is the safest way to store user passwords?",o:["Plain text in a protected table","SHA-256 hash","A slow salted hash like bcrypt or Argon2"],a:2,w:"Slow, salted hashes resist cracking."},
{q:"Is the payload of a standard JWT encrypted?",o:["Yes, always","No, it's signed but readable by anyone","Only on HTTPS"],a:1,w:"Never put secrets in a JWT."},
{q:"Checking who a user is: authentication or authorization?",a:["authentication","authn"],w:"Authorization decides what they may do."},
{q:"Which hmac function compares secrets in constant time? Type it as hmac.<name>.",a:["hmac.compare_digest","compare_digest"],w:"It prevents timing attacks."}
]});

DETAIL("Web scraping and parsing HTML", {
deeper:`<p>Before scraping, look for an <strong>API</strong>: it's faster, more reliable and explicitly allowed. If you scrape, check the site's terms and <code>robots.txt</code>, identify yourself with a User-Agent, rate-limit requests (a polite delay between them), and cache pages so you don't refetch while developing.</p>
<p>HTML is a tree. BeautifulSoup parses it and lets you navigate with <code>find</code>, <code>find_all</code> and CSS selectors via <code>select</code> (<code>soup.select("table.prices tr td")</code>). Selectors break when sites redesign, so keep them in one place and write tests against saved sample pages. Many modern sites render with JavaScript; check the browser's network tab for the JSON endpoint the page itself calls, or use a browser automation tool like Playwright.</p>
<p>Regular expressions are fine for pulling a pattern out of plain text, but not for parsing HTML structure. The standard library's <code>html.parser.HTMLParser</code> works without installing anything, which is handy in restricted environments like this app.</p>`,
terms:[["web scraping","Extracting data from web pages programmatically."],["robots.txt","A file telling crawlers which paths they may visit."],["DOM","The tree structure of an HTML document."],["CSS selector","A pattern for selecting HTML elements, like div.price."],["rate limiting","Spacing out requests to avoid overloading a server."],["User-Agent","A header identifying the client making a request."]],
mistakes:["Scraping when an official API exists.","Hammering a site with rapid requests.","Parsing HTML structure with regular expressions."],
recap:["Prefer APIs; respect robots.txt and terms.","Parse HTML as a tree with BeautifulSoup or HTMLParser.","select() takes CSS selectors.","Rate-limit, cache and test against saved pages."],
qs:[
{q:"What does this print?",c:"from html.parser import HTMLParser\nclass P(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.links = []\n    def handle_starttag(self, tag, attrs):\n        if tag == \"a\":\n            self.links.append(dict(attrs)[\"href\"])\np = P()\np.feed('<p><a href=\"/x\">X</a> <a href=\"/y\">Y</a></p>')\nprint(p.links)",a:"['/x', '/y']",p:1,w:"handle_starttag sees each tag and its attributes."},
{q:"Which file tells crawlers which paths they may visit?",o:["sitemap.xml","robots.txt","crawl.json"],a:1,w:"Respect it when scraping."},
{q:"What should you check for before scraping a website?",o:["An official API","Its colour scheme","Its font"],a:0,w:"APIs are faster, more stable and permitted."},
{q:"Which CSS selector matches <td> elements inside a table with class prices?",o:["table#prices td","table.prices td","td > prices"],a:1,w:". means class; # means id."},
{q:"Which BeautifulSoup method takes a CSS selector and returns all matches? Type it as soup.<name>.",a:["soup.select","select","select()","soup.select()"],w:"select_one returns the first match."},
{q:"What does this print?",c:"import re\ntext = \"Total: $12.50, tax $1.25\"\nprint(re.findall(r\"\\$(\\d+\\.\\d{2})\", text))",a:"['12.50', '1.25']",p:1,w:"Regex suits plain-text patterns."}
]});

DETAIL("Level project: Recomp Tracker analytics", {
deeper:`<p>This project mirrors a real analytics workflow: <strong>load</strong> raw logs, <strong>clean</strong> them (types, missing days, duplicates), <strong>derive</strong> metrics (daily totals, rolling averages, weekly change), and <strong>report</strong>. Data engineers call the first steps ETL: extract, transform, load.</p>
<p>Rolling averages smooth daily noise. Scale weight swings by a kilogram or more from water and food alone, so a 7-day rolling mean shows the real trend far better than any single reading. Comparing weekly averages, rather than day-to-day numbers, is the honest way to judge progress, in software dashboards and in training logs alike.</p>
<p>Keep the pipeline as small, pure, tested functions: <code>load → clean → summarize → report</code>. Each can be tested with a tiny hand-made dataset whose answers you know, which is exactly how professional data code avoids silent mistakes.</p>`,
terms:[["ETL","Extract, transform, load: the classic data pipeline."],["rolling average","The mean of the last n values, recomputed at each step."],["aggregation","Combining many rows into summary values."],["data cleaning","Fixing types, missing values and duplicates before analysis."]],
mistakes:["Judging progress from single daily readings instead of trends.","Analysing before cleaning duplicates and missing days.","Writing one giant function instead of small testable steps."],
recap:["Load → clean → derive → report.","Rolling averages reveal trends in noisy data.","Compare weekly averages, not single days.","Test each step with a tiny known dataset."],
qs:[
{q:"What does this print?",c:"w = [80.0, 81.0, 79.0, 80.0, 82.0]\nr = [round(sum(w[i - 2:i + 1]) / 3, 2) for i in range(2, len(w))]\nprint(r)",a:"[80.0, 80.0, 80.33]",p:1,w:"A 3-day rolling mean smooths the swings."},
{q:"What does this print?",c:"import pandas as pd\ns = pd.Series([1, 2, 3, 4])\nprint(s.rolling(2).mean().tolist()[1:])",a:"[1.5, 2.5, 3.5]",p:1,w:"The first window is incomplete, so it's NaN."},
{q:"Why use a 7-day rolling average for body weight?",o:["It makes the numbers smaller","It smooths daily water and food swings to show the trend","Scales are only accurate weekly"],a:1,w:"Trends beat single readings."},
{q:"What does ETL stand for?",o:["Extract, transform, load","Edit, test, launch","Evaluate, train, learn"],a:0,w:"The classic data-pipeline pattern."},
{q:"What does this print?",c:"rows = [(\"mon\", 500), (\"mon\", 700), (\"tue\", 900)]\ntot = {}\nfor d, k in rows:\n    tot[d] = tot.get(d, 0) + k\nprint(tot)",a:"{'mon': 1200, 'tue': 900}",p:1,w:"Aggregating rows into daily totals."}
]});
