ADD(6, "Data visualization",
{t:"Statistics and simulation",m:28,
b:`<p>Data work rests on a little statistics, and simulation lets a computer answer probability questions that are hard to work out by hand. MIT's intro course ends with exactly this.</p>
<h3>Describing data</h3>
<ul><li><strong>Mean</strong> (average) is pulled by outliers; the <strong>median</strong> (middle value) isn't. One giant DoorDash tip skews the mean tip but barely moves the median.</li><li><strong>Mode:</strong> the most common value.</li><li><strong>Variance</strong> and <strong>standard deviation</strong> measure spread: how far values typically sit from the mean. Use <code>statistics.stdev</code> for a sample, <code>pstdev</code> for a whole population.</li><li><strong>Percentiles / quantiles:</strong> the 90th percentile delivery time means 90% of deliveries were faster. <code>statistics.quantiles(data, n=4)</code> gives quartiles.</li><li><strong>Correlation</strong> (−1 to 1) measures how strongly two variables move together: <code>statistics.correlation(x, y)</code>. <strong>Correlation isn't causation</strong>: ice-cream sales and sunburns rise together because of summer, not because of each other.</li></ul>
<h3>Randomness and simulation</h3>
<p>A <strong>Monte Carlo simulation</strong> estimates an answer by running a random experiment many times and counting outcomes. What's the chance of rolling at least one six in four dice throws? Simulate 100,000 rounds and count. Thanks to the <strong>law of large numbers</strong>, the estimate gets closer to the truth as trials increase, but slowly: 100× more trials gives only about 10× more precision.</p>
<ul><li>Always seed your generator (<code>random.Random(42)</code> or <code>numpy.random.default_rng(42)</code>) so results are <strong>reproducible</strong>.</li><li>Distributions: <code>random.uniform</code>, <code>random.gauss(mean, sd)</code> (the normal "bell curve"), <code>random.choices(items, weights=...)</code>, and many more in NumPy.</li><li><strong>The bootstrap:</strong> to estimate how uncertain a statistic is, resample your own data with replacement thousands of times and look at how the statistic varies. The middle 95% of those values is a 95% <strong>confidence interval</strong>.</li></ul>
<h3>Notebooks</h3>
<p>Data scientists usually work in <strong>Jupyter notebooks</strong>: documents mixing code cells, output, charts and notes, run a cell at a time. VS Code opens <code>.ipynb</code> files directly. They're ideal for exploration; move finished code into normal .py modules with tests.</p>`,
ex:R`import random, statistics as st

tips = [3, 4, 5, 4, 6, 5, 4, 40]
print("mean", st.mean(tips), "median", st.median(tips), "mode", st.mode(tips))
print("stdev", round(st.stdev(tips), 2), "quartiles", st.quantiles(tips, n=4))
hours = [2, 3, 5, 6, 8]; deliveries = [4, 7, 9, 13, 16]
print("correlation", round(st.correlation(hours, deliveries), 3))

rng = random.Random(42)
for trials in (100, 10_000, 100_000):
    hits = sum(any(rng.randint(1, 6) == 6 for _ in range(4)) for _ in range(trials))
    print(f"{trials:>7} trials: P(at least one six in 4 rolls) = {hits / trials:.4f}")
print("exact:", round(1 - (5 / 6) ** 4, 4))`,
task:`<ol><li><code>estimate_pi(trials, seed)</code>: throw random points into the unit square with <code>random.Random(seed)</code> (call <code>rng.random()</code> twice per point, x then y), count how many land inside the quarter circle (<code>x*x + y*y &lt;= 1</code>), and return 4 × hits / trials.</li><li><code>birthday_probability(people, trials, seed)</code>: estimate the chance that at least two of <code>people</code> share a birthday (365 equally likely days, <code>rng.randint(1, 365)</code>), rounded to 2 decimals.</li><li><code>bootstrap_ci(data, trials, seed)</code>: resample <code>data</code> with replacement (<code>rng.choices(data, k=len(data))</code>) <code>trials</code> times, compute each sample's mean, sort them, and return the 2.5th and 97.5th percentile values as a tuple <code>(means[int(0.025 * trials)], means[int(0.975 * trials)])</code>, each rounded to 2.</li></ol>`,
st:R`import random

def estimate_pi(trials, seed):
    pass

def birthday_probability(people, trials, seed):
    pass

def bootstrap_ci(data, trials, seed):
    pass
`,
ck:R`import random, math
ep = g["estimate_pi"]; bp = g["birthday_probability"]; bc = g["bootstrap_ci"]
rng = random.Random(1); hits = 0
for _ in range(20000):
    x, y = rng.random(), rng.random()
    hits += x * x + y * y <= 1
assert ep(20000, 1) == 4 * hits / 20000, "estimate_pi should follow the exact recipe (x then y from rng.random())"
assert abs(ep(20000, 1) - math.pi) < 0.05, "The estimate should be close to pi"
p23 = bp(23, 5000, 7)
assert 0.47 <= p23 <= 0.54 and isinstance(p23, float), f"With 23 people the chance is about 0.51, got {p23}"
assert bp(1, 100, 7) == 0.0 and bp(366, 50, 7) == 1.0, "1 person -> 0.0; 366 people -> 1.0"
lo, hi = bc([22, 25, 31, 28, 35, 24, 30, 27], 4000, 3)
assert 24.0 <= lo < 27.75 < hi <= 31.0, f"The interval should surround the mean 27.75, got {(lo, hi)}"
assert bc([5, 5, 5], 100, 1) == (5.0, 5.0), "Identical data has a zero-width interval"`,
h:`Birthday: for each trial draw a list of birthdays and check len(set(days)) < people. Count those and divide by trials. Bootstrap: means = sorted(statistics.mean(rng.choices(data, k=len(data))) for _ in range(trials)).`,
s:R`import random, statistics

def estimate_pi(trials, seed):
    rng = random.Random(seed)
    hits = 0
    for _ in range(trials):
        x, y = rng.random(), rng.random()
        if x * x + y * y <= 1:
            hits += 1
    return 4 * hits / trials

def birthday_probability(people, trials, seed):
    rng = random.Random(seed)
    shared = 0
    for _ in range(trials):
        days = [rng.randint(1, 365) for _ in range(people)]
        if len(set(days)) < people:
            shared += 1
    return round(shared / trials, 2)

def bootstrap_ci(data, trials, seed):
    rng = random.Random(seed)
    means = sorted(statistics.mean(rng.choices(data, k=len(data))) for _ in range(trials))
    return round(means[int(0.025 * trials)], 2), round(means[int(0.975 * trials)], 2)`,
mac:`<p><code>pip install jupyterlab pandas matplotlib</code>, then run <code>jupyter lab</code> (or open a new <code>.ipynb</code> file in VS Code). Recreate the dice simulation in a notebook and plot how the estimate settles toward the exact answer as trials increase: x = number of trials, y = estimate, with a horizontal line at the true value.</p>`}
);

ADD(6, "Django and the full-stack picture",
{t:"Shipping it: Docker and deployment",m:28,
b:`<p>Code on your laptop helps nobody else. <strong>Deployment</strong> means running your app on a server that's always on, reachable at a URL, safely.</p>
<h3>Docker</h3>
<p>"It works on my machine" happens because machines differ: Python versions, libraries, operating systems. <strong>Docker</strong> packages your app with everything it needs into an <strong>image</strong>, which runs identically anywhere as a <strong>container</strong>. A <code>Dockerfile</code> is the recipe:</p>
<pre>FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
ENV PORT=8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]</pre>
<p>Copying requirements.txt and installing <em>before</em> copying your code lets Docker cache the slow install step between builds. <code>docker build -t tracker .</code> builds the image; <code>docker run -p 8000:8000 tracker</code> runs it. <strong>Docker Compose</strong> runs several containers together (your app plus PostgreSQL plus Redis) from one <code>compose.yaml</code>.</p>
<h3>Where to run it</h3>
<table><tr><td>Platform-as-a-service (Render, Railway, Fly.io, Heroku)</td><td>push code or an image; they handle servers, HTTPS and scaling. The easiest start.</td></tr><tr><td>Serverless (AWS Lambda, Google Cloud Run)</td><td>runs on demand, scales to zero, pay per use</td></tr><tr><td>Virtual machines (AWS EC2, DigitalOcean)</td><td>full control, full responsibility</td></tr></table>
<h3>Production essentials</h3>
<ul><li><strong>Configuration and secrets</strong> come from environment variables set on the platform, never from code or Git.</li><li><strong>HTTPS</strong> everywhere (platforms provide certificates automatically).</li><li>A real <strong>database</strong> (managed PostgreSQL) with backups and <strong>migrations</strong> (Alembic for SQLAlchemy; Django has its own).</li><li>A production server: <code>uvicorn</code> or <code>gunicorn</code> with several workers, never a framework's debug server, and debug mode <strong>off</strong>.</li><li><strong>Health checks</strong> (a <code>/health</code> endpoint), logging, error tracking (such as Sentry) and monitoring, so you learn about problems before users do.</li><li><strong>CI/CD:</strong> the GitHub Actions workflow from Level 4 runs tests, then deploys automatically when main passes.</li><li>For a mobile app like Recomp Tracker, the backend API is deployed this way, while the app itself is published through the App Store and Google Play.</li></ul>`,
mac:`<ol><li>Install Docker Desktop for Mac from docker.com.</li><li>In your FastAPI project, add the Dockerfile above and a <code>.dockerignore</code> containing <code>.venv</code>, <code>__pycache__</code> and <code>.git</code>.</li><li><code>docker build -t tracker .</code> then <code>docker run -p 8000:8000 tracker</code>, and open <code>http://localhost:8000/docs</code>.</li><li>Add a <code>/health</code> endpoint that returns <code>{"status": "ok"}</code>.</li><li>Deploy it on a platform with a free or low-cost tier (Render and Railway both deploy straight from a GitHub repo), set an environment variable there, and visit your app's public URL.</li></ol>`}
);

MORE(6, {
predict:[
{c:'import statistics as st\nprint(st.median([1, 2, 100]))',a:"2",o:["2","34.33","1"],why:"The median is the middle value; the outlier doesn't move it."},
{c:'import random\na = random.Random(5).random()\nb = random.Random(5).random()\nprint(a == b)',a:"True",o:["True","False","Error"],why:"The same seed produces the same sequence."}
],
bugs:[]});
