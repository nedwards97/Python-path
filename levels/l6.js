LEVELS.push({n:6,title:"Specialize: data, ML and the web",
blurb:"NumPy, pandas and charts for data work, machine-learning foundations, how web backends work, FastAPI and Django, authentication and security, and web scraping. Pick a direction, but learn the basics of all three.",
lessons:[
{t:"NumPy: fast numbers",m:25,
b:`<p><strong>NumPy</strong> is the foundation of scientific Python: pandas, scikit-learn, PyTorch and most of data science are built on it. Its core is the <strong>ndarray</strong>, a grid of numbers of one type, stored compactly and processed in C. Operations on whole arrays run 10 to 100× faster than Python loops.</p>
<h3>Vectorization</h3>
<p>Instead of looping, you write maths on entire arrays: <code>prices * 1.0925</code> multiplies every element at once. This style is called <strong>vectorization</strong>, and it's the main skill in numeric Python. If you're writing a for loop over a NumPy array, there's usually a faster way.</p>
<h3>Essentials</h3>
<ul><li>Create: <code>np.array([1, 2, 3])</code>, <code>np.arange(0, 10, 2)</code>, <code>np.linspace(0, 1, 5)</code>, <code>np.zeros((3, 4))</code>, <code>np.ones</code>, <code>rng = np.random.default_rng(42)</code>.</li><li>Shape: <code>a.shape</code>, <code>a.ndim</code>, <code>a.dtype</code>, <code>a.reshape(2, 3)</code>, <code>a.T</code> (transpose).</li><li>Index: <code>a[0, 2]</code>, slices <code>a[:, 1]</code> (a whole column), and <strong>boolean masks</strong>: <code>a[a &gt; 100]</code> keeps only matching elements.</li><li>Aggregate: <code>a.sum()</code>, <code>a.mean()</code>, <code>a.std()</code>, <code>a.max()</code>, <code>a.argmax()</code> (position of the max), with <code>axis=0</code> for down columns or <code>axis=1</code> across rows.</li><li><code>np.where(cond, x, y)</code>: a vectorized if/else.</li><li>Matrix maths: <code>a @ b</code> is matrix multiplication.</li></ul>
<h3>Broadcasting</h3>
<p>NumPy stretches smaller arrays to match bigger ones when the shapes are compatible: a (3, 4) array minus a (4,) array subtracts the row from every row. It's how you normalize columns in one line.</p>
<p>On this page, NumPy downloads the first time you use it, which takes a few seconds.</p>`,
ex:R`import numpy as np

prices = np.array([9.99, 15.0, 24.5, 49.0])
qty = np.array([40, 8, 20, 3])
print(prices * qty, (prices * qty).sum())
print(prices[prices > 12])
print(np.where(qty < 10, "reorder", "ok"))

week = np.array([[120, 95, 140], [160, 90, 110]])   # 2 stores x 3 days
print(week.shape, week.sum(axis=1), week.mean(axis=0))
print(week - week.mean(axis=1, keepdims=True))     # broadcasting
rng = np.random.default_rng(42)
print(rng.integers(1, 7, size=10))
a = np.arange(6).reshape(2, 3)
print(a, a.T, a @ a.T, sep="\n")`,
task:`<p>Given daily step counts for 4 weeks as a NumPy array of shape (4, 7) (rows are weeks, columns Mon–Sun), write these <strong>without Python loops</strong>:</p><ol><li><code>weekly_totals(steps)</code>: an array of each week's total.</li><li><code>best_day_index(steps)</code>: the column index (0 = Mon) with the highest average across weeks.</li><li><code>days_over(steps, goal)</code>: how many days met or beat the goal (an int).</li><li><code>normalize(steps)</code>: each value divided by its week's maximum, rounded to 2 decimals.</li></ol>`,
st:R`import numpy as np

rng = np.random.default_rng(7)
steps = rng.integers(3000, 15000, size=(4, 7))

def weekly_totals(steps):
    pass

def best_day_index(steps):
    pass

def days_over(steps, goal):
    pass

def normalize(steps):
    pass

print(steps)
print(weekly_totals(steps), best_day_index(steps), days_over(steps, 10000))
`,
ck:R`import numpy as np
wt = g["weekly_totals"]; bd = g["best_day_index"]; do = g["days_over"]; nz = g["normalize"]
s = np.array([[1, 2, 3, 4, 5, 6, 7], [7, 6, 5, 4, 3, 2, 1], [2, 2, 2, 9, 2, 2, 2], [1, 1, 1, 1, 1, 1, 10]])
assert list(wt(s)) == [28, 28, 21, 16], "weekly_totals is wrong"
assert int(bd(s)) == 6, "best_day_index should be 6 here (Sunday averages 5.0)"
assert do(s, 5) == 8 and isinstance(do(s, 5), (int, np.integer)), "days_over(s, 5) should be 8"
n = nz(s)
assert n.shape == (4, 7) and n[0, 6] == 1.0 and n[0, 0] == 0.14 and n[3, 0] == 0.1, "normalize should divide each week by its own max, rounded to 2"
body = src.split("def weekly_totals", 1)[1]
assert "for " not in body, "Use NumPy operations instead of Python loops"`,
h:`weekly_totals: steps.sum(axis=1). best_day_index: steps.mean(axis=0).argmax(). days_over: int((steps >= goal).sum()). normalize: np.round(steps / steps.max(axis=1, keepdims=True), 2).`,
s:R`import numpy as np

rng = np.random.default_rng(7)
steps = rng.integers(3000, 15000, size=(4, 7))

def weekly_totals(steps):
    return steps.sum(axis=1)

def best_day_index(steps):
    return steps.mean(axis=0).argmax()

def days_over(steps, goal):
    return int((steps >= goal).sum())

def normalize(steps):
    return np.round(steps / steps.max(axis=1, keepdims=True), 2)

print(weekly_totals(steps), best_day_index(steps), days_over(steps, 10000))`},

{t:"pandas: data analysis",m:30,
b:`<p><strong>pandas</strong> is the standard tool for working with tables in Python: a spreadsheet you control with code. It's used everywhere from finance to sports analytics to running the numbers on your own training.</p>
<h3>The two structures</h3>
<ul><li><strong>Series:</strong> one column, with an index (labels).</li><li><strong>DataFrame:</strong> a table: several Series sharing an index. Each column has its own type.</li></ul>
<h3>Essentials</h3>
<table>
<tr><td>Load</td><td><code>pd.read_csv("f.csv")</code>, <code>read_excel</code>, <code>read_json</code>, <code>read_sql</code>, or <code>pd.DataFrame(dict_of_lists)</code></td></tr>
<tr><td>Look</td><td><code>df.head()</code>, <code>df.info()</code>, <code>df.describe()</code>, <code>df.shape</code>, <code>df.columns</code></td></tr>
<tr><td>Select</td><td><code>df["col"]</code>, <code>df[["a", "b"]]</code>, <code>df.loc[row_label, "col"]</code>, <code>df.iloc[0]</code> (by position)</td></tr>
<tr><td>Filter</td><td><code>df[df["qty"] &lt; 10]</code>; combine with <code>&amp;</code> and <code>|</code> and brackets: <code>df[(df.a &gt; 1) &amp; (df.b == "x")]</code></td></tr>
<tr><td>New columns</td><td><code>df["revenue"] = df["qty"] * df["price"]</code> (vectorized, like NumPy)</td></tr>
<tr><td>Group</td><td><code>df.groupby("store")["revenue"].sum()</code>; <code>.agg(["sum", "mean", "count"])</code></td></tr>
<tr><td>Sort</td><td><code>df.sort_values("revenue", ascending=False)</code></td></tr>
<tr><td>Clean</td><td><code>df.isna()</code>, <code>dropna()</code>, <code>fillna(0)</code>, <code>drop_duplicates()</code>, <code>astype(int)</code>, <code>pd.to_numeric(col, errors="coerce")</code></td></tr>
<tr><td>Dates</td><td><code>pd.to_datetime(col)</code>, then <code>.dt.month</code>, <code>.dt.day_name()</code>, and <code>resample("W")</code> for weekly totals</td></tr>
<tr><td>Combine</td><td><code>pd.merge(a, b, on="id")</code> (like SQL JOIN), <code>pd.concat([a, b])</code></td></tr>
<tr><td>Reshape</td><td><code>pivot_table(index=, columns=, values=, aggfunc=)</code></td></tr>
</table>
<p>Avoid looping over rows (<code>iterrows</code>) whenever possible. Use column operations; they're vastly faster.</p>`,
ex:R`import pandas as pd, io

csv = """date,store,item,qty,price
2026-11-02,Downtown,cable,3,9.99
2026-11-02,Mall,case,2,15.00
2026-11-03,Downtown,charger,1,24.50
2026-11-09,Mall,cable,10,9.99
2026-11-10,Mall,earbuds,1,49.00
2026-11-10,Downtown,case,oops,15.00
"""
df = pd.read_csv(io.StringIO(csv), parse_dates=["date"])
df["qty"] = pd.to_numeric(df["qty"], errors="coerce")
df = df.dropna(subset=["qty"])
df["revenue"] = df["qty"] * df["price"]
print(df)
print(df.groupby("store")["revenue"].agg(["sum", "count"]))
print(df[df["revenue"] > 40][["item", "revenue"]])
print(df.set_index("date").resample("W")["revenue"].sum())
print(df.pivot_table(index="store", columns="item", values="qty", aggfunc="sum", fill_value=0))`,
task:`<p>Write <code>analyze(csv_text)</code> that returns a dict with:</p><ul><li><code>"rows"</code>: number of valid rows after cleaning (drop rows where qty or price isn't numeric, and exact duplicate rows)</li><li><code>"top_item"</code>: the item with the highest total revenue</li><li><code>"store_revenue"</code>: a dict of store → total revenue rounded to 2</li><li><code>"best_weekday"</code>: the day name (like <code>"Monday"</code>) with the highest total revenue</li></ul><p>Use pandas operations, not loops.</p>`,
st:R`import pandas as pd, io

DATA = """date,store,item,qty,price
2026-11-02,Downtown,cable,3,9.99
2026-11-02,Downtown,cable,3,9.99
2026-11-02,Mall,case,2,15.00
2026-11-03,Downtown,charger,1,24.50
2026-11-09,Mall,cable,10,9.99
2026-11-10,Mall,earbuds,1,49.00
2026-11-10,Downtown,case,oops,15.00
2026-11-11,Downtown,charger,2,24.50
"""

def analyze(csv_text):
    pass

print(analyze(DATA))
`,
ck:R`a = g["analyze"]
r = a(g["DATA"])
assert r["rows"] == 6, f"rows should be 6 (one duplicate and one bad row removed), got {r.get('rows')}"
assert r["top_item"] == "cable", f"top_item should be cable, got {r.get('top_item')}"
assert {k: float(v) for k, v in r["store_revenue"].items()} == {"Downtown": 103.47, "Mall": 178.9}, f"store_revenue is wrong: {r.get('store_revenue')}"
assert r["best_weekday"] == "Monday", f"best_weekday should be Monday, got {r.get('best_weekday')}"
assert "for " not in src.split("def analyze", 1)[1], "Use pandas operations instead of loops"`,
h:`df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"]).drop_duplicates(); convert qty and price with pd.to_numeric(..., errors="coerce"); dropna. best_weekday: df.groupby(df["date"].dt.day_name())["revenue"].sum().idxmax().`,
s:R`import pandas as pd, io

DATA = """date,store,item,qty,price
2026-11-02,Downtown,cable,3,9.99
2026-11-02,Downtown,cable,3,9.99
2026-11-02,Mall,case,2,15.00
2026-11-03,Downtown,charger,1,24.50
2026-11-09,Mall,cable,10,9.99
2026-11-10,Mall,earbuds,1,49.00
2026-11-10,Downtown,case,oops,15.00
2026-11-11,Downtown,charger,2,24.50
"""

def analyze(csv_text):
    df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"]).drop_duplicates()
    df["qty"] = pd.to_numeric(df["qty"], errors="coerce")
    df["price"] = pd.to_numeric(df["price"], errors="coerce")
    df = df.dropna(subset=["qty", "price"])
    df["revenue"] = df["qty"] * df["price"]
    return {
        "rows": len(df),
        "top_item": df.groupby("item")["revenue"].sum().idxmax(),
        "store_revenue": df.groupby("store")["revenue"].sum().round(2).to_dict(),
        "best_weekday": df.groupby(df["date"].dt.day_name())["revenue"].sum().idxmax(),
    }

print(analyze(DATA))`},

{t:"Data visualization",m:22,
b:`<p>A good chart shows in two seconds what a table hides. Python's main plotting libraries:</p>
<ul><li><strong>Matplotlib:</strong> the foundation. Total control, more code.</li><li><strong>Seaborn:</strong> beautiful statistical charts on top of Matplotlib, in one line.</li><li><strong>Plotly:</strong> interactive charts for the web and dashboards.</li><li>pandas has <code>df.plot()</code> built in, which uses Matplotlib.</li></ul>
<h3>The Matplotlib pattern</h3>
<pre>import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(dates, weight, label="Bodyweight")
ax.plot(dates, rolling, label="7-day average")
ax.set_title("Weight trend")
ax.set_xlabel("Date"); ax.set_ylabel("lb")
ax.legend()
fig.savefig("trend.png", dpi=150, bbox_inches="tight")
plt.show()</pre>
<h3>Choosing the right chart</h3>
<table><tr><td>Change over time</td><td>line chart</td></tr><tr><td>Compare categories</td><td>bar chart (horizontal if the labels are long)</td></tr><tr><td>Distribution</td><td>histogram or box plot</td></tr><tr><td>Relationship between two numbers</td><td>scatter plot</td></tr><tr><td>Part of a whole</td><td>stacked bar (pie charts are hard to read accurately)</td></tr></table>
<h3>Honest, readable charts</h3>
<ul><li>Bar charts start at zero; truncating the axis exaggerates differences.</li><li>Label axes with units, and give the chart a title that states the finding ("Sales doubled after the redesign").</li><li>Use few colours and make them mean something. Remove gridlines and borders that add nothing.</li><li>Raw daily data is noisy; a <strong>rolling average</strong> reveals the trend. That's the preparation step in this task.</li></ul>
<p>This page can't open chart windows, so you'll prepare the data here and draw the chart on your Mac.</p>`,
ex:R`import pandas as pd
import numpy as np

rng = np.random.default_rng(1)
days = pd.date_range("2026-10-01", periods=21, freq="D")
weight = pd.Series(185 - np.arange(21) * 0.12 + rng.normal(0, 0.8, 21), index=days).round(1)
rolling = weight.rolling(7).mean().round(1)

# A text "chart" so you can see the idea here:
for day, w, r in zip(days[::3], weight[::3], rolling[::3]):
    bar = "#" * int((w - 180) * 4)
    print(f"{day:%b %d}  {w:6.1f} {bar:<24} avg {r}")`,
task:`<p>Write <code>chart_data(weights, window=7)</code>. <code>weights</code> is a list of daily bodyweights starting on <code>2026-11-01</code>; some days are <code>None</code> (missed weigh-ins). Return a pandas DataFrame indexed by date with columns:</p><ul><li><code>weight</code>: the raw values, with missing days filled by <strong>linear interpolation</strong> (<code>.interpolate()</code>)</li><li><code>avg</code>: the rolling mean over <code>window</code> days with <code>min_periods=1</code>, rounded to 2</li><li><code>change</code>: the day-to-day change in <code>avg</code> (<code>.diff()</code>), rounded to 2, with the first value 0</li></ul>`,
st:R`import pandas as pd

def chart_data(weights, window=7):
    pass

w = [185.0, None, 184.4, 184.8, None, None, 183.9, 184.1, 183.6]
print(chart_data(w, window=3))
`,
ck:R`import pandas as pd
cd = g["chart_data"]
df = cd([185.0, None, 184.4, 184.8, None, None, 183.9, 184.1, 183.6], window=3)
assert isinstance(df, pd.DataFrame) and list(df.columns) == ["weight", "avg", "change"], "Return a DataFrame with columns weight, avg, change"
assert str(df.index[0].date()) == "2026-11-01" and len(df) == 9, "Index should be 9 daily dates starting 2026-11-01"
assert df["weight"].round(2).tolist() == [185.0, 184.7, 184.4, 184.8, 184.5, 184.2, 183.9, 184.1, 183.6], f"weight should be interpolated: {df['weight'].round(2).tolist()}"
assert df["avg"].tolist() == [185.0, 184.85, 184.7, 184.63, 184.57, 184.5, 184.2, 184.07, 183.87], f"avg is wrong: {df['avg'].tolist()}"
assert df["change"].tolist()[:3] == [0.0, -0.15, -0.15], f"change is wrong: {df['change'].tolist()}"`,
h:`s = pd.Series(weights, index=pd.date_range("2026-11-01", periods=len(weights)), dtype="float").interpolate(). avg = s.rolling(window, min_periods=1).mean().round(2). change = avg.diff().fillna(0).round(2).`,
s:R`import pandas as pd

def chart_data(weights, window=7):
    idx = pd.date_range("2026-11-01", periods=len(weights), freq="D")
    s = pd.Series(weights, index=idx, dtype="float").interpolate()
    avg = s.rolling(window, min_periods=1).mean().round(2)
    change = avg.diff().fillna(0).round(2)
    return pd.DataFrame({"weight": s, "avg": avg, "change": change})

w = [185.0, None, 184.4, 184.8, None, None, 183.9, 184.1, 183.6]
print(chart_data(w, window=3))`,
mac:`<p>In a venv: <code>pip install pandas matplotlib</code>. Use your <code>chart_data</code> on a month of real (or made-up) weigh-ins, then plot <code>weight</code> as thin grey dots and <code>avg</code> as a bold line, with a title, axis labels and a legend. Save it as a PNG with <code>fig.savefig</code>. Then try <code>pip install seaborn</code> and a histogram of daily step counts.</p>`},

{t:"Machine learning foundations",m:35,
b:`<p><strong>Machine learning</strong> means getting a computer to learn patterns from examples instead of being given rules. It sounds magical, but at its core it's optimization: adjust some numbers until predictions match the data.</p>
<h3>The vocabulary</h3>
<ul><li><strong>Features (X):</strong> the inputs, like a house's size and number of bedrooms.</li><li><strong>Target (y):</strong> what you want to predict, like the price.</li><li><strong>Model:</strong> a function with adjustable <strong>parameters</strong>. The simplest is a line: <code>y = w·x + b</code>.</li><li><strong>Loss:</strong> a single number measuring how wrong the predictions are. For numbers, the <strong>mean squared error</strong> (MSE): the average of (prediction − actual)².</li><li><strong>Training:</strong> finding the parameters that minimize the loss.</li></ul>
<h3>Gradient descent</h3>
<p>The algorithm behind almost all modern ML, including the neural networks behind AI models. Imagine standing on a hill in fog, wanting to reach the bottom: feel which way is downhill (the <strong>gradient</strong>), take a small step that way, and repeat. The step size is the <strong>learning rate</strong>: too big and you overshoot, too small and it takes forever.</p>
<p>For a line, the gradients of MSE are: <code>dw = 2/n · Σ(pred − y)·x</code> and <code>db = 2/n · Σ(pred − y)</code>. Each step: <code>w -= lr · dw</code>, <code>b -= lr · db</code>.</p>
<h3>Doing it properly</h3>
<ul><li><strong>Train/test split:</strong> hold back some data the model never sees during training, and judge it on that. Otherwise you're grading it on questions it memorized.</li><li><strong>Overfitting:</strong> a model that's great on training data and bad on new data. <strong>Underfitting:</strong> too simple to capture the pattern.</li><li><strong>Feature scaling:</strong> put features on similar scales so gradient descent behaves.</li><li><strong>Kinds of problem:</strong> regression (predict a number), classification (predict a category), clustering (find groups without labels).</li></ul>
<p>In practice you'd use <strong>scikit-learn</strong> (classic ML), and <strong>PyTorch</strong> for deep learning. Building gradient descent once by hand is what makes those libraries make sense.</p>`,
ex:R`import numpy as np

rng = np.random.default_rng(0)
x = rng.uniform(0, 10, 50)                  # e.g. weekly training hours
y = 3.0 * x + 7 + rng.normal(0, 2, 50)      # true pattern: y = 3x + 7, plus noise

w, b, lr = 0.0, 0.0, 0.01
for step in range(2001):
    pred = w * x + b
    error = pred - y
    loss = (error ** 2).mean()
    dw = 2 * (error * x).mean()
    db = 2 * error.mean()
    w -= lr * dw
    b -= lr * db
    if step % 400 == 0:
        print(f"step {step:4}: loss={loss:8.3f}  w={w:.3f}  b={b:.3f}")

print("learned:", round(w, 2), round(b, 2), "| true: 3, 7")
print("numpy's exact answer:", np.round(np.polyfit(x, y, 1), 2))`,
task:`<p>Write these with NumPy:</p><ol><li><code>train_test_split(X, y, test_ratio, seed)</code>: shuffle indexes with <code>np.random.default_rng(seed).permutation(len(X))</code>, put the first <code>int(len(X) * test_ratio)</code> shuffled indexes in the test set and the rest in training. Return <code>X_train, X_test, y_train, y_test</code>.</li><li><code>mse(pred, actual)</code>: mean squared error as a float.</li><li><code>fit_line(x, y, lr=0.01, steps=3000)</code>: gradient descent from w = b = 0, returning <code>(w, b)</code> as floats.</li><li><code>r2(pred, actual)</code>: the R² score, 1 − Σ(actual − pred)² / Σ(actual − mean)². 1.0 is perfect; 0 means no better than guessing the average.</li></ol>`,
st:R`import numpy as np

def train_test_split(X, y, test_ratio, seed):
    pass

def mse(pred, actual):
    pass

def fit_line(x, y, lr=0.01, steps=3000):
    pass

def r2(pred, actual):
    pass
`,
ck:R`import numpy as np
tts = g["train_test_split"]; m = g["mse"]; fl = g["fit_line"]; r = g["r2"]
X = np.arange(10); y = X * 10
a, b_, c, d = tts(X, y, 0.3, 1)
perm = np.random.default_rng(1).permutation(10)
assert list(b_) == list(X[perm[:3]]) and list(a) == list(X[perm[3:]]) and list(d) == list(y[perm[:3]]), "Split should use the first int(n * ratio) shuffled indexes as the test set"
assert m(np.array([1, 2, 3]), np.array([1, 2, 5])) == 4 / 3, "mse([1,2,3], [1,2,5]) should be 4/3"
rng = np.random.default_rng(5); x = rng.uniform(0, 10, 80); yy = 2.5 * x - 4 + rng.normal(0, 0.5, 80)
w, b = fl(x, yy)
assert isinstance(w, float) and abs(w - 2.5) < 0.1 and abs(b + 4) < 0.4, f"fit_line should learn about w=2.5, b=-4; got {w:.3f}, {b:.3f}"
assert r(np.array([1., 2, 3]), np.array([1., 2, 3])) == 1.0, "Perfect predictions should give r2 = 1.0"
assert abs(r(np.full(3, 2.0), np.array([1., 2, 3]))) < 1e-12, "Predicting the mean should give r2 = 0"`,
h:`fit_line: copy the loop from the example and return float(w), float(b). r2: 1 - ((actual - pred) ** 2).sum() / ((actual - actual.mean()) ** 2).sum().`,
s:R`import numpy as np

def train_test_split(X, y, test_ratio, seed):
    idx = np.random.default_rng(seed).permutation(len(X))
    n_test = int(len(X) * test_ratio)
    test, train = idx[:n_test], idx[n_test:]
    return X[train], X[test], y[train], y[test]

def mse(pred, actual):
    return float(((pred - actual) ** 2).mean())

def fit_line(x, y, lr=0.01, steps=3000):
    w = b = 0.0
    for _ in range(steps):
        error = w * x + b - y
        w -= lr * 2 * (error * x).mean()
        b -= lr * 2 * error.mean()
    return float(w), float(b)

def r2(pred, actual):
    return float(1 - ((actual - pred) ** 2).sum() / ((actual - actual.mean()) ** 2).sum())`,
mac:`<p><code>pip install scikit-learn pandas</code>. Load a built-in dataset (<code>from sklearn.datasets import load_diabetes</code>), split it with <code>sklearn.model_selection.train_test_split</code>, fit a <code>LinearRegression</code> and a <code>RandomForestRegressor</code>, and compare their R² on the test set. Then read the scikit-learn "Getting Started" guide. For deep learning later, the free fast.ai course is an excellent next step.</p>`},

{t:"How web backends work",m:28,
b:`<p>Every app you use (DoorDash, Instagram, your Recomp Tracker) has a <strong>backend</strong>: a program on a server that receives requests, applies business rules, talks to a database, and sends responses. The app on your phone is the <strong>frontend</strong>, or client.</p>
<h3>Request → response</h3>
<ol><li>The client sends an HTTP request: a method and a path (<code>GET /orders/42</code>), headers, and maybe a JSON body.</li><li>The server's <strong>router</strong> matches the method and path to a <strong>handler function</strong>.</li><li>The handler validates input, does the work (often database queries), and returns data.</li><li>The server sends back a status code and a JSON body.</li></ol>
<h3>REST: the common API design</h3>
<table><tr><td><code>GET /products</code></td><td>list products</td></tr><tr><td><code>GET /products/7</code></td><td>get one</td></tr><tr><td><code>POST /products</code></td><td>create (returns 201)</td></tr><tr><td><code>PATCH /products/7</code></td><td>update part of one</td></tr><tr><td><code>DELETE /products/7</code></td><td>delete (returns 204)</td></tr></table>
<p>REST (Representational State Transfer) is an architectural style with a few constraints: <strong>client-server</strong> separation; <strong>statelessness</strong> (each request carries everything needed, such as the auth token, so any server can handle it); <strong>cacheable</strong> responses; a <strong>uniform interface</strong> (resources named by URLs, manipulated through standard methods and representations like JSON); and a <strong>layered system</strong> (proxies, load balancers and caches can sit in between invisibly). The methods map onto <strong>CRUD</strong>: Create = POST, Read = GET, Update = PUT/PATCH, Delete = DELETE.</p>
<p>URLs name <em>things</em> (nouns, plural); the method says what to do with them. Query strings handle filtering and paging: <code>/products?category=audio&amp;page=2</code>.</p>
<h3>Under the frameworks</h3>
<p>Python web servers speak a standard interface: <strong>WSGI</strong> (traditional, used by Flask and Django) or <strong>ASGI</strong> (async, used by FastAPI). A server program like <strong>uvicorn</strong> or <strong>gunicorn</strong> handles the network and calls your app. Frameworks give you routing, validation, and much more, but underneath it's this lesson's idea: a function from request to response.</p>
<p>In the task you'll build a working router with path parameters, from scratch.</p>`,
ex:R`import json, re

PRODUCTS = {1: {"id": 1, "name": "cable", "price": 9.99}, 2: {"id": 2, "name": "case", "price": 15.0}}

def list_products(req):
    return 200, list(PRODUCTS.values())

def get_product(req, pid):
    p = PRODUCTS.get(int(pid))
    return (200, p) if p else (404, {"error": "not found"})

ROUTES = [
    ("GET", r"^/products$", list_products),
    ("GET", r"^/products/(\d+)$", get_product),
]

def handle(method, path):
    for m, pattern, handler in ROUTES:
        match = re.match(pattern, path)
        if match and m == method:
            status, body = handler({"method": method, "path": path}, *match.groups())
            return status, json.dumps(body)
    return 404, json.dumps({"error": "no route"})

for req in [("GET", "/products"), ("GET", "/products/2"), ("GET", "/products/9"), ("GET", "/nope")]:
    print(req, "->", *handle(*req))`,
task:`<p>Build a tiny in-memory REST API for a to-do list. Write <code>handle(method, path, body=None)</code> returning <code>(status, data)</code> (data is a Python object; no JSON needed):</p>
<table>
<tr><td><code>GET /todos</code></td><td>200, list of all todos (in creation order)</td></tr>
<tr><td><code>POST /todos</code> with <code>{"title": ...}</code></td><td>201, the new todo <code>{"id": n, "title": ..., "done": False}</code> (ids start at 1); 400 <code>{"error": "title required"}</code> if the title is missing or blank</td></tr>
<tr><td><code>GET /todos/&lt;id&gt;</code></td><td>200 the todo, or 404 <code>{"error": "not found"}</code></td></tr>
<tr><td><code>PATCH /todos/&lt;id&gt;</code> with any of title/done</td><td>200, the updated todo (404 if missing)</td></tr>
<tr><td><code>DELETE /todos/&lt;id&gt;</code></td><td>204 with <code>None</code> (404 if missing)</td></tr>
<tr><td>anything else</td><td>404 <code>{"error": "no route"}</code>, or 405 <code>{"error": "method not allowed"}</code> if the path exists but the method doesn't</td></tr>
</table>
<p>Also write <code>reset()</code> that clears all todos and restarts ids at 1.</p>`,
st:R`import re

TODOS = {}
NEXT_ID = 1

def reset():
    pass

def handle(method, path, body=None):
    pass
`,
ck:R`h = g["handle"]; rs = g["reset"]
rs()
assert h("GET", "/todos") == (200, []), "Empty list at first"
assert h("POST", "/todos", {"title": "restock cables"}) == (201, {"id": 1, "title": "restock cables", "done": False}), "POST should create todo 1"
h("POST", "/todos", {"title": "count drawer"})
assert h("POST", "/todos", {"title": "  "}) == (400, {"error": "title required"}) and h("POST", "/todos", {}) == (400, {"error": "title required"}), "Blank or missing title -> 400"
assert h("GET", "/todos/2") == (200, {"id": 2, "title": "count drawer", "done": False}), "GET /todos/2"
assert h("PATCH", "/todos/1", {"done": True}) == (200, {"id": 1, "title": "restock cables", "done": True}), "PATCH should update fields"
assert h("DELETE", "/todos/2") == (204, None) and h("GET", "/todos/2") == (404, {"error": "not found"}), "DELETE then GET should 404"
assert h("GET", "/todos") == (200, [{"id": 1, "title": "restock cables", "done": True}]), "List after delete"
assert h("PATCH", "/todos/99", {"done": True}) == (404, {"error": "not found"}), "PATCH missing -> 404"
assert h("GET", "/users") == (404, {"error": "no route"}), "Unknown path -> 404 no route"
assert h("PUT", "/todos/1", {}) == (405, {"error": "method not allowed"}) and h("DELETE", "/todos") == (405, {"error": "method not allowed"}), "Wrong method on a real path -> 405"
rs(); assert h("POST", "/todos", {"title": "x"})[1]["id"] == 1, "reset() should restart ids at 1"`,
h:R`Match paths with re.fullmatch(r"/todos", path) and re.fullmatch(r"/todos/(\d+)", path). Inside each, branch on the method, and fall through to 405. Use global NEXT_ID in POST and reset.`,
s:R`import re

TODOS = {}
NEXT_ID = 1

def reset():
    global NEXT_ID
    TODOS.clear()
    NEXT_ID = 1

def handle(method, path, body=None):
    global NEXT_ID
    body = body or {}
    if re.fullmatch(r"/todos", path):
        if method == "GET":
            return 200, list(TODOS.values())
        if method == "POST":
            title = str(body.get("title", "")).strip()
            if not title:
                return 400, {"error": "title required"}
            todo = {"id": NEXT_ID, "title": title, "done": False}
            TODOS[NEXT_ID] = todo
            NEXT_ID += 1
            return 201, todo
        return 405, {"error": "method not allowed"}
    m = re.fullmatch(r"/todos/(\d+)", path)
    if m:
        tid = int(m.group(1))
        if method not in ("GET", "PATCH", "DELETE"):
            return 405, {"error": "method not allowed"}
        if tid not in TODOS:
            return 404, {"error": "not found"}
        if method == "GET":
            return 200, TODOS[tid]
        if method == "PATCH":
            for key in ("title", "done"):
                if key in body:
                    TODOS[tid][key] = body[key]
            return 200, TODOS[tid]
        del TODOS[tid]
        return 204, None
    return 404, {"error": "no route"}`},

{t:"FastAPI",m:30,
b:`<p><strong>FastAPI</strong> is the most popular modern Python framework for building APIs. It's fast, async-native, and uses type hints to validate requests and generate interactive documentation automatically. It's an excellent choice for your Recomp Tracker's backend.</p>
<pre>from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class WorkoutIn(BaseModel):
    lift: str
    weight: float
    reps: int

WORKOUTS: list[dict] = []

@app.get("/workouts")
def list_workouts(limit: int = 10):          # ?limit=5 becomes an int automatically
    return WORKOUTS[:limit]

@app.get("/workouts/{wid}")
def get_workout(wid: int):                   # path parameter, validated as int
    if wid &gt;= len(WORKOUTS):
        raise HTTPException(status_code=404, detail="Not found")
    return WORKOUTS[wid]

@app.post("/workouts", status_code=201)
def add_workout(w: WorkoutIn):               # JSON body validated by Pydantic
    WORKOUTS.append(w.model_dump())
    return w</pre>
<h3>What's happening</h3>
<ul><li><code>@app.get("/path")</code> is a <strong>decorator</strong> that registers the function as the handler for that route: exactly what you learned in Level 3.</li><li>Type hints drive everything: <code>wid: int</code> means a non-number in the URL gets an automatic 422 error with a clear message.</li><li><strong>Pydantic</strong> models describe the shape of request and response bodies, and validate them.</li><li>Run it with <code>uvicorn main:app --reload</code>, then visit <code>/docs</code> for interactive documentation you can test from the browser.</li><li>Real apps add a database (SQLModel or SQLAlchemy), authentication, and <strong>dependency injection</strong> (<code>Depends</code>) for shared things like the database session or the current user.</li></ul>
<p>The task has you build the core trick yourself: a decorator-based router with typed path parameters.</p>`,
ex:R`import re

class MiniApp:
    def __init__(self):
        self.routes = []
    def get(self, path):
        def register(func):
            pattern = re.sub(r"\{(\w+)\}", r"(?P<\1>[^/]+)", path)
            self.routes.append((re.compile(pattern + "$"), func))
            return func
        return register
    def request(self, path):
        for pattern, func in self.routes:
            m = pattern.match(path)
            if m:
                return 200, func(**m.groupdict())
        return 404, {"detail": "Not Found"}

app = MiniApp()

@app.get("/hello/{name}")
def hello(name):
    return {"message": f"Hello {name}"}

print(app.request("/hello/Nigel"), app.request("/bye"))`,
task:`<p>Extend the idea into <code>class App</code> with:</p><ul><li>Decorators <code>get(path)</code> and <code>post(path)</code> that register handlers (store the method too).</li><li><code>request(method, path, body=None)</code> that finds the matching route and calls the handler with path parameters as keyword arguments, <strong>converted using the handler's type hints</strong> (read them with <code>typing.get_type_hints(func)</code>). If the handler has a parameter named <code>body</code>, pass the body.</li><li>If conversion fails (say, <code>"abc"</code> for an <code>int</code>), return <code>(422, {"detail": "invalid id"})</code>, using the parameter's name in place of <code>id</code>.</li><li>No match: <code>(404, {"detail": "Not Found"})</code>. Otherwise <code>(200, result)</code>.</li></ul>`,
st:R`import re
from typing import get_type_hints

class App:
    pass

app = App()

@app.get("/items/{item_id}")
def read_item(item_id: int):
    return {"item_id": item_id, "type": type(item_id).__name__}

print(app.request("GET", "/items/42"))
print(app.request("GET", "/items/abc"))
`,
ck:R`A = g["App"]
app = A()
@app.get("/items/{item_id}")
def read_item(item_id: int):
    return {"item_id": item_id}
@app.get("/users/{name}/score/{pts}")
def score(name: str, pts: float):
    return [name, pts]
@app.post("/items")
def create(body):
    return {"created": body["name"]}
assert app.request("GET", "/items/42") == (200, {"item_id": 42}), "Path params should be converted with type hints (42 as an int)"
assert app.request("GET", "/users/ana/score/9.5") == (200, ["ana", 9.5]), "Multiple params with different types"
assert app.request("GET", "/items/abc") == (422, {"detail": "invalid item_id"}), "Bad conversion -> 422 with the param name"
assert app.request("POST", "/items", {"name": "cable"}) == (200, {"created": "cable"}), "POST should pass the body"
assert app.request("POST", "/items/42") == (404, {"detail": "Not Found"}), "Method must match too"
assert app.request("GET", "/items/42/extra") == (404, {"detail": "Not Found"}), "The whole path must match"`,
h:R`Store (method, compiled_pattern, func). Pattern: re.sub(r"\{(\w+)\}", r"(?P<\1>[^/]+)", path), and match with fullmatch. For each name, value in m.groupdict().items(): convert with hints.get(name, str)(value) inside try/except ValueError.`,
s:R`import re
from typing import get_type_hints

class App:
    def __init__(self):
        self.routes = []

    def _register(self, method, path):
        pattern = re.compile(re.sub(r"\{(\w+)\}", r"(?P<\1>[^/]+)", path))
        def decorator(func):
            self.routes.append((method, pattern, func))
            return func
        return decorator

    def get(self, path):
        return self._register("GET", path)

    def post(self, path):
        return self._register("POST", path)

    def request(self, method, path, body=None):
        for m, pattern, func in self.routes:
            match = pattern.fullmatch(path)
            if m != method or not match:
                continue
            hints = get_type_hints(func)
            kwargs = {}
            for name, raw in match.groupdict().items():
                try:
                    kwargs[name] = hints.get(name, str)(raw)
                except ValueError:
                    return 422, {"detail": f"invalid {name}"}
            if "body" in func.__code__.co_varnames[:func.__code__.co_argcount]:
                kwargs["body"] = body
            return 200, func(**kwargs)
        return 404, {"detail": "Not Found"}

app = App()

@app.get("/items/{item_id}")
def read_item(item_id: int):
    return {"item_id": item_id, "type": type(item_id).__name__}

print(app.request("GET", "/items/42"))
print(app.request("GET", "/items/abc"))`,
mac:`<ol><li>New project and venv: <code>pip install "fastapi[standard]"</code>.</li><li>Save the workouts example from above as <code>main.py</code> and run <code>fastapi dev main.py</code> (or <code>uvicorn main:app --reload</code>).</li><li>Open <code>http://127.0.0.1:8000/docs</code> in your browser. Use "Try it out" to POST a workout, then GET the list.</li><li>Replace the list with SQLite (from Level 4) so data survives restarts. This is the start of a real Recomp Tracker backend.</li></ol>`},

{t:"Django and the full-stack picture",m:25,
b:`<p><strong>Django</strong> is Python's "batteries-included" web framework, used by Instagram, Pinterest and countless companies. Where FastAPI focuses on APIs, Django gives you a complete system for full websites out of the box.</p>
<h3>What Django includes</h3>
<ul><li><strong>ORM:</strong> define tables as Python classes (<code>class Workout(models.Model): lift = models.CharField(max_length=50)</code>) and query with Python (<code>Workout.objects.filter(lift="squat").order_by("-date")</code>). No SQL needed for most work.</li><li><strong>Migrations:</strong> change a model and Django generates the database changes (<code>makemigrations</code>, <code>migrate</code>).</li><li><strong>Admin site:</strong> a full data-management interface generated from your models, in a few lines.</li><li><strong>Authentication:</strong> users, passwords (hashed properly), logins, permissions.</li><li><strong>Templates:</strong> HTML pages filled with data. Forms with validation, and security protections (CSRF, XSS, SQL injection) on by default.</li><li><strong>Django REST Framework</strong> adds API building on top.</li></ul>
<h3>Django's structure (MTV)</h3>
<p>A <strong>Model</strong> is the data; a <strong>Template</strong> is the presentation; a <strong>View</strong> is the logic connecting them, chosen by URL patterns in <code>urls.py</code>. A project is made of reusable "apps".</p>
<h3>Which framework when?</h3>
<table><tr><td><strong>FastAPI</strong></td><td>APIs for mobile apps and separate frontends; async; lightweight. A great fit for Recomp Tracker's backend.</td></tr><tr><td><strong>Django</strong></td><td>full websites with an admin, user accounts and lots of data models; huge ecosystem.</td></tr><tr><td><strong>Flask</strong></td><td>minimal and flexible; great for small apps and learning.</td></tr></table>
<h3>The rest of the stack</h3>
<p>A complete app also has a <strong>frontend</strong> (Swift/SwiftUI or Kotlin for native mobile, React Native or Flutter for cross-platform, or React for the web), a <strong>database</strong> (PostgreSQL), and <strong>deployment</strong>: packaging the app in a <strong>Docker</strong> container and running it on a host like Fly.io, Render, Railway or AWS, with environment variables for secrets and HTTPS in front.</p>`,
mac:`<ol><li>New folder and venv: <code>pip install django</code>.</li><li><code>django-admin startproject tracker .</code> then <code>python manage.py startapp workouts</code>, and add <code>"workouts"</code> to <code>INSTALLED_APPS</code> in settings.py.</li><li>In <code>workouts/models.py</code> define <code>Workout</code> with <code>lift</code>, <code>weight</code> (FloatField), <code>reps</code> (IntegerField) and <code>date</code> (DateField).</li><li><code>python manage.py makemigrations</code>, <code>migrate</code>, <code>createsuperuser</code>.</li><li>Register the model in <code>workouts/admin.py</code> (<code>admin.site.register(Workout)</code>), run <code>python manage.py runserver</code>, and log in at <code>/admin</code>. You have a working data-entry app in about 15 lines.</li><li>Follow the official Django tutorial (docs.djangoproject.com) to finish a full site.</li></ol>`},

{t:"Authentication and security",m:30,
b:`<p>The moment your app has user accounts, security becomes your responsibility. These rules are not optional.</p>
<h3>Passwords: never store them</h3>
<p>Store a <strong>hash</strong>: a one-way fingerprint. At login, hash what the user typed and compare. If your database leaks, attackers get hashes, not passwords.</p>
<ul><li>Use a <strong>slow, salted</strong> algorithm designed for passwords: PBKDF2 (in the standard library), bcrypt, scrypt, or Argon2 (the current recommendation, via <code>argon2-cffi</code>). Plain SHA-256 is far too fast; attackers can try billions of guesses per second.</li><li>A <strong>salt</strong> is a random value stored next to each hash, so two users with the same password get different hashes and precomputed tables don't work.</li><li>Compare with <code>hmac.compare_digest</code>, which takes the same time whether the values match early or late, preventing <strong>timing attacks</strong>.</li></ul>
<h3>Tokens and sessions</h3>
<p>After login, the server gives the client a token (a random session ID, or a signed <strong>JWT</strong>) to send with each request, usually in an <code>Authorization: Bearer ...</code> header. Generate secrets with the <code>secrets</code> module, never <code>random</code>, which is predictable.</p>
<h3>The most common vulnerabilities (OWASP Top 10, simplified)</h3>
<ul><li><strong>Injection:</strong> use parameterized SQL (Level 4), always.</li><li><strong>Broken access control:</strong> check that the logged-in user owns the data they ask for. <code>GET /workouts/57</code> must not return someone else's workout. This is the #1 real-world bug.</li><li><strong>Cross-site scripting (XSS):</strong> escape user content before putting it in HTML.</li><li><strong>Secrets in code:</strong> use environment variables; never commit keys.</li><li><strong>Outdated dependencies:</strong> update regularly; <code>pip-audit</code> scans for known holes.</li><li><strong>Trusting input:</strong> validate everything from outside (Pydantic does this in FastAPI).</li></ul>
<p>Rule zero: don't invent your own cryptography. Use well-tested libraries and framework features.</p>`,
ex:R`import hashlib, hmac, secrets

def hash_password(password: str, salt: bytes | None = None) -> str:
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000)
    return f"{salt.hex()}${"$"}{digest.hex()}"

def verify(password: str, stored: str) -> bool:
    salt_hex, digest_hex = stored.split("$")
    candidate = hash_password(password, bytes.fromhex(salt_hex)).split("$")[1]
    return hmac.compare_digest(candidate, digest_hex)

h1, h2 = hash_password("Squat225!"), hash_password("Squat225!")
print(h1[:40] + "...")
print("same password, different hashes:", h1 != h2)
print(verify("Squat225!", h1), verify("squat225!", h1))
print("session token:", secrets.token_urlsafe(24))`,
task:`<p>Build a minimal, secure auth system:</p><ol><li><code>register(users, username, password)</code>: <code>users</code> is a dict. Raise <code>ValueError</code> if the username exists or the password is shorter than 10 characters. Store <strong>only</strong> a salted PBKDF2 hash (sha256, 100,000 iterations, 16-byte salt from <code>secrets</code>), as <code>"salt_hex$hash_hex"</code>.</li><li><code>login(users, sessions, username, password)</code>: on success, create a token with <code>secrets.token_urlsafe(32)</code>, store <code>sessions[token] = username</code>, and return the token. On failure, return <code>None</code>, the same for a wrong user or a wrong password. Compare with <code>hmac.compare_digest</code>.</li><li><code>get_workout(workouts, sessions, token, workout_id)</code>: <code>workouts</code> maps id → <code>{"owner": ..., ...}</code>. Return <code>(401, None)</code> for an invalid token, <code>(404, None)</code> if the workout doesn't exist <strong>or belongs to someone else</strong> (don't reveal that it exists), else <code>(200, workout)</code>.</li></ol>`,
st:R`import hashlib, hmac, secrets

def register(users, username, password):
    pass

def login(users, sessions, username, password):
    pass

def get_workout(workouts, sessions, token, workout_id):
    pass
`,
ck:R`reg = g["register"]; lg = g["login"]; gw = g["get_workout"]
users, sessions = {}, {}
reg(users, "nigel", "Recomp2026!")
stored = users["nigel"]
assert isinstance(stored, str) and "Recomp2026!" not in stored and stored.count("$") == 1, "Store 'salt$hash', never the password"
salt, digest = stored.split("$")
assert len(bytes.fromhex(salt)) == 16, "Use a 16-byte salt"
import hashlib
assert hashlib.pbkdf2_hmac("sha256", b"Recomp2026!", bytes.fromhex(salt), 100_000).hex() == digest, "Use pbkdf2_hmac with sha256 and 100,000 iterations"
reg(users, "ana", "Recomp2026!")
assert users["ana"] != users["nigel"], "The same password should give different stored values (random salt)"
for bad in (("nigel", "AnotherPass123"), ("ben", "short")):
    try:
        reg(users, *bad); raise AssertionError(f"register{bad} should raise ValueError")
    except ValueError: pass
t = lg(users, sessions, "nigel", "Recomp2026!")
assert isinstance(t, str) and len(t) >= 40 and sessions.get(t) == "nigel", "login should return a token and record the session"
assert lg(users, sessions, "nigel", "recomp2026!") is None and lg(users, sessions, "zed", "Recomp2026!") is None, "Failed logins return None"
W = {1: {"owner": "nigel", "lift": "squat"}, 2: {"owner": "ana", "lift": "bench"}}
assert gw(W, sessions, t, 1) == (200, W[1]), "The owner can read their workout"
assert gw(W, sessions, t, 2) == (404, None), "Someone else's workout -> 404 (don't reveal it exists)"
assert gw(W, sessions, t, 9) == (404, None) and gw(W, sessions, "fake", 1) == (401, None), "Missing -> 404, bad token -> 401"
assert "compare_digest" in src and "secrets." in src and "random" not in src, "Use secrets and hmac.compare_digest (not random)"`,
h:`register: salt = secrets.token_bytes(16); digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000); users[username] = f"{salt.hex()}${"$"}{digest.hex()}". login: recompute with the stored salt and compare_digest the hex strings.`,
s:R`import hashlib, hmac, secrets

ITERATIONS = 100_000

def _hash(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS).hex()

def register(users, username, password):
    if username in users:
        raise ValueError("username taken")
    if len(password) < 10:
        raise ValueError("password too short")
    salt = secrets.token_bytes(16)
    users[username] = f"{salt.hex()}${"$"}{_hash(password, salt)}"

def login(users, sessions, username, password):
    stored = users.get(username)
    if stored is None:
        return None
    salt_hex, digest = stored.split("$")
    if not hmac.compare_digest(_hash(password, bytes.fromhex(salt_hex)), digest):
        return None
    token = secrets.token_urlsafe(32)
    sessions[token] = username
    return token

def get_workout(workouts, sessions, token, workout_id):
    user = sessions.get(token)
    if user is None:
        return 401, None
    w = workouts.get(workout_id)
    if w is None or w["owner"] != user:
        return 404, None
    return 200, w`},

{t:"Web scraping and parsing HTML",m:25,
b:`<p><strong>Web scraping</strong> means extracting data from web pages automatically: price tracking, collecting public data for analysis, monitoring for changes. It's powerful, so it comes with responsibilities.</p>
<h3>Rules first</h3>
<ul><li>If the site offers an <strong>API</strong>, use that instead.</li><li>Read the site's <strong>terms of service</strong> and its <code>robots.txt</code> file (at <code>site.com/robots.txt</code>), which says what automated tools may access.</li><li>Go slowly: pause between requests (1+ seconds) and identify your script with a <code>User-Agent</code> header. Hammering a server can take it down and get you blocked.</li><li>Never scrape private or personal data, or anything behind a login you aren't authorized for.</li></ul>
<h3>How it works</h3>
<ol><li><strong>Fetch</strong> the HTML: <code>requests.get(url, headers=..., timeout=10)</code>.</li><li><strong>Parse</strong> it into a tree of elements. HTML is nested tags: <code>&lt;div class="product"&gt;&lt;span class="price"&gt;$9.99&lt;/span&gt;&lt;/div&gt;</code>.</li><li><strong>Select</strong> the parts you want by tag, class or id.</li><li><strong>Clean</strong> and store the results (CSV, SQLite).</li></ol>
<h3>Tools</h3>
<ul><li><strong>BeautifulSoup</strong> (<code>pip install beautifulsoup4</code>): the friendly standard. <code>soup.select(".product .price")</code> uses CSS selectors.</li><li><code>html.parser</code> (standard library): lower level; you handle start tags, data and end tags yourself. That's what the task uses, because it shows how parsing really works.</li><li><strong>Playwright</strong>: drives a real browser, for sites that build their content with JavaScript.</li></ul>
<p>Don't parse HTML with regular expressions; nesting and attribute variations break them. Use a real parser.</p>`,
ex:R`from html.parser import HTMLParser

PAGE = """
<html><body>
  <h1>Deals</h1>
  <a href="/p/cable">USB-C cable</a>
  <a href="https://example.com/p/case" class="ext">Clear case</a>
  <p>Visit our <a href="/about">about page</a>.</p>
</body></html>
"""

class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self._href = [], None
    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self._href = dict(attrs).get("href")
    def handle_data(self, data):
        if self._href and data.strip():
            self.links.append((data.strip(), self._href))
    def handle_endtag(self, tag):
        if tag == "a":
            self._href = None

p = LinkParser()
p.feed(PAGE)
for text, href in p.links:
    print(f"{text:15} -> {href}")`,
task:`<p>Write <code>parse_products(html)</code> using <code>html.parser.HTMLParser</code> (no regex for the HTML structure). Each product looks like:</p><pre>&lt;div class="product" data-sku="A1"&gt;
  &lt;span class="name"&gt;USB-C cable&lt;/span&gt;
  &lt;span class="price"&gt;$9.99&lt;/span&gt;
  &lt;span class="stock"&gt;In stock&lt;/span&gt;
&lt;/div&gt;</pre><p>Return a list of dicts <code>{"sku", "name", "price", "in_stock"}</code>, where price is a float (strip <code>$</code> and commas) and in_stock is <code>True</code> unless the stock text is <code>"Sold out"</code>. Elements can have several classes (<code>class="price sale"</code>), and a product may be missing its stock span (treat that as in stock). Ignore everything outside product divs.</p>`,
st:R`from html.parser import HTMLParser

PAGE = """
<div class="banner"><span class="price">$0.00</span></div>
<div class="product" data-sku="A1">
  <span class="name">USB-C cable</span>
  <span class="price">$9.99</span>
  <span class="stock">In stock</span>
</div>
<div class="product featured" data-sku="B2">
  <span class="name">MagSafe charger</span>
  <span class="price sale">$1,024.50</span>
  <span class="stock">Sold out</span>
</div>
<div class="product" data-sku="C3"><span class="name">Case</span><span class="price">$15</span></div>
"""

def parse_products(html):
    pass

print(parse_products(PAGE))
`,
ck:R`pp = g["parse_products"]
r = pp(g["PAGE"])
assert r == [
    {"sku": "A1", "name": "USB-C cable", "price": 9.99, "in_stock": True},
    {"sku": "B2", "name": "MagSafe charger", "price": 1024.5, "in_stock": False},
    {"sku": "C3", "name": "Case", "price": 15.0, "in_stock": True},
], f"Got {r}"
assert pp("<p>nothing</p>") == [], "No products -> []"
assert "HTMLParser" in src, "Use html.parser.HTMLParser"`,
h:`In handle_starttag: classes = (dict(attrs).get("class") or "").split(). A div with "product" in classes starts a new dict; a span inside a product sets self.field to "name", "price" or "stock". handle_data fills the field; handle_endtag("div") closes the product.`,
s:R`from html.parser import HTMLParser

PAGE = """
<div class="banner"><span class="price">$0.00</span></div>
<div class="product" data-sku="A1">
  <span class="name">USB-C cable</span>
  <span class="price">$9.99</span>
  <span class="stock">In stock</span>
</div>
<div class="product featured" data-sku="B2">
  <span class="name">MagSafe charger</span>
  <span class="price sale">$1,024.50</span>
  <span class="stock">Sold out</span>
</div>
<div class="product" data-sku="C3"><span class="name">Case</span><span class="price">$15</span></div>
"""

class ProductParser(HTMLParser):
    FIELDS = ("name", "price", "stock")

    def __init__(self):
        super().__init__()
        self.products, self.current, self.field = [], None, None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = (a.get("class") or "").split()
        if tag == "div" and "product" in classes:
            self.current = {"sku": a.get("data-sku"), "name": "", "price": 0.0, "in_stock": True}
        elif tag == "span" and self.current is not None:
            self.field = next((f for f in self.FIELDS if f in classes), None)

    def handle_data(self, data):
        text = data.strip()
        if not (self.current and self.field and text):
            return
        if self.field == "name":
            self.current["name"] = text
        elif self.field == "price":
            self.current["price"] = float(text.replace("$", "").replace(",", ""))
        else:
            self.current["in_stock"] = text != "Sold out"

    def handle_endtag(self, tag):
        if tag == "span":
            self.field = None
        elif tag == "div" and self.current is not None:
            self.products.append(self.current)
            self.current = None

def parse_products(html):
    p = ProductParser()
    p.feed(html)
    return p.products

print(parse_products(PAGE))`,
mac:`<p><code>pip install requests beautifulsoup4</code>. The site <a href="https://books.toscrape.com">books.toscrape.com</a> exists specifically for scraping practice. Fetch its first page, use <code>soup.select("article.product_pod")</code> to get each book's title (<code>h3 a["title"]</code>) and price (<code>.price_color</code>), save them to CSV, then follow the "next" link through all the pages with a 1-second pause between requests.</p>`},

{t:"Level project: Recomp Tracker analytics",m:55,project:true,
b:`<p>This project is the data engine of a fitness tracking app, like the one you're building. It combines pandas, NumPy, clean functions and careful handling of messy real-world data, and it produces exactly the kind of insights an app would show users.</p>
<p>A key modelling point: daily bodyweight is noisy (water, salt, carbs), so trends should use a rolling average, and the rate of change should come from a <strong>regression slope</strong> over time rather than comparing two single days.</p>`,
task:`<p>Write <code>weekly_report(csv_text, protein_target)</code>. The CSV has columns <code>date,weight,calories,protein,trained</code>, one row per day, with blanks for missing values and <code>trained</code> as <code>yes</code>/<code>no</code>. Return a dict:</p>
<ul>
<li><code>"days"</code>: number of rows</li>
<li><code>"avg_weight"</code>: mean weight over the days that have one, rounded to 1</li>
<li><code>"weekly_rate"</code>: pounds per week from a straight-line fit (<code>np.polyfit</code>) of weight against day number (days since the first date), using only days with a weight; slope × 7, rounded to 2</li>
<li><code>"avg_calories"</code>: mean calories (ignoring blanks), rounded to a whole number (int)</li>
<li><code>"protein_hit_rate"</code>: the fraction of days with a protein value that met the target, rounded to 2</li>
<li><code>"sessions"</code>: number of days with <code>trained == "yes"</code></li>
<li><code>"verdict"</code>: <code>"cutting"</code> if weekly_rate &lt; −0.25, <code>"gaining"</code> if &gt; 0.25, else <code>"recomp/maintenance"</code></li>
</ul>`,
st:R`import io
import numpy as np
import pandas as pd

LOG = """date,weight,calories,protein,trained
2026-11-01,186.2,2450,175,yes
2026-11-02,185.8,2300,182,no
2026-11-03,,2380,168,yes
2026-11-04,185.9,2410,190,yes
2026-11-05,185.1,,185,no
2026-11-06,185.3,2350,150,yes
2026-11-07,184.8,2600,,no
2026-11-08,184.9,2290,181,yes
2026-11-09,184.4,2330,178,no
2026-11-10,184.6,2400,183,yes
"""

def weekly_report(csv_text, protein_target):
    pass

print(weekly_report(LOG, 175))
`,
ck:R`wr = g["weekly_report"]
r = wr(g["LOG"], 175)
want = {"days": 10, "avg_weight": 185.2, "weekly_rate": -1.34, "avg_calories": 2390, "protein_hit_rate": 0.78, "sessions": 6, "verdict": "cutting"}
for k, v in want.items():
    assert k in r, f"Missing key {k}"
    assert r[k] == v, f"{k} should be {v}, got {r[k]}"
assert isinstance(r["avg_calories"], int), "avg_calories should be an int"
flat = "date,weight,calories,protein,trained\n2026-11-01,180,2000,150,no\n2026-11-02,180.1,2000,150,yes\n2026-11-03,180.0,2000,150,no\n"
r2 = wr(flat, 140)
assert r2["verdict"] == "recomp/maintenance" and r2["protein_hit_rate"] == 1.0 and r2["sessions"] == 1, f"Flat-weight case is wrong: {r2}"`,
h:`df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"]). day = (df["date"] - df["date"].min()).dt.days. w = df.dropna(subset=["weight"]); slope = np.polyfit(day[w.index], w["weight"], 1)[0]. protein: p = df["protein"].dropna(); (p >= target).mean().`,
s:R`import io
import numpy as np
import pandas as pd

LOG = """date,weight,calories,protein,trained
2026-11-01,186.2,2450,175,yes
2026-11-02,185.8,2300,182,no
2026-11-03,,2380,168,yes
2026-11-04,185.9,2410,190,yes
2026-11-05,185.1,,185,no
2026-11-06,185.3,2350,150,yes
2026-11-07,184.8,2600,,no
2026-11-08,184.9,2290,181,yes
2026-11-09,184.4,2330,178,no
2026-11-10,184.6,2400,183,yes
"""

def weekly_report(csv_text, protein_target):
    df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"])
    day = (df["date"] - df["date"].min()).dt.days
    weighed = df["weight"].notna()
    slope = np.polyfit(day[weighed], df.loc[weighed, "weight"], 1)[0]
    rate = round(float(slope) * 7, 2)
    protein = df["protein"].dropna()
    if rate < -0.25:
        verdict = "cutting"
    elif rate > 0.25:
        verdict = "gaining"
    else:
        verdict = "recomp/maintenance"
    return {
        "days": len(df),
        "avg_weight": round(float(df["weight"].mean()), 1),
        "weekly_rate": rate,
        "avg_calories": int(round(df["calories"].mean())),
        "protein_hit_rate": round(float((protein >= protein_target).mean()), 2),
        "sessions": int((df["trained"] == "yes").sum()),
        "verdict": verdict,
    }

print(weekly_report(LOG, 175))`,
mac:`<p>Wire this into the FastAPI project from lesson 6: a <code>POST /logs</code> endpoint that stores daily entries in SQLite, and a <code>GET /report?days=14</code> endpoint that loads them with <code>pd.read_sql</code> and returns <code>weekly_report</code>'s output as JSON. Add a Matplotlib chart endpoint that returns a PNG. That's a real backend feature for Recomp Tracker.</p>`}
],
predict:[
{c:'import numpy as np\na = np.array([1, 2, 3])\nprint(a * 2)',a:"[2 4 6]",o:["[1, 2, 3, 1, 2, 3]","[2 4 6]","[2, 4, 6]"],why:"NumPy multiplies element by element, and prints without commas."},
{c:'import numpy as np\na = np.array([5, 1, 9, 3])\nprint(a[a > 2])',a:"[5 9 3]",o:["[5 9 3]","[False  True  True  True]","[9]"],why:"A boolean mask keeps matching elements."},
{c:'import numpy as np\nprint(np.arange(6).reshape(2, 3).sum(axis=0))',a:"[3 5 7]",o:["[3 12]","[3 5 7]","15"],why:"axis=0 sums down each column: 0+3, 1+4, 2+5."},
{c:'import pandas as pd\ns = pd.Series([3, 1, 2], index=["a", "b", "c"])\nprint(s.idxmax())',a:"a",o:["3","a","0"],why:"idxmax returns the label of the biggest value."},
{c:'import pandas as pd\ndf = pd.DataFrame({"x": [1, 2, 3, 4]})\nprint(len(df[df["x"] % 2 == 0]))',a:"2",o:["2","4","[2, 4]"],why:"The filter keeps the two even rows."},
{c:'import hashlib\nprint(len(hashlib.sha256(b"hi").hexdigest()))',a:"64",o:["32","64","256"],why:"256 bits = 32 bytes = 64 hex characters."}
],
bugs:[
{c:'import numpy as np\na = np.array([1, 2, 3])\nprint(a.mean)',o:"2.0",tip:"mean is a method. Call it."},
{c:'import pandas as pd\ndf = pd.DataFrame({"a": [1, 5, 10]})\nprint(len(df[df["a"] > 2 and df["a"] < 8]))',o:"1",tip:"pandas needs & (with brackets around each condition), not and."},
{c:'import pandas as pd\ndf = pd.DataFrame({"s": ["A", "B", "A"], "v": [1, 2, 3]})\nprint(df.groupby("s").sum()["v"]["A"] + "")',o:"4",tip:"Look at the last part of the print: you can't add a number and a string."}
]});
