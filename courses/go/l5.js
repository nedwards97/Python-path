/* generated from course-src/go/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Concurrency",
"blurb": "Go's signature feature: goroutines and WaitGroups, channels (unbuffered, buffered, closing and ranging), select with timeouts, mutexes and atomics for shared state, context for cancellation and deadlines, and the classic patterns (worker pools, pipelines, fan-out/fan-in), ending with a concurrent order-batch processor.",
"lessons": [
{
"t": "Goroutines and WaitGroups",
"m": 14,
"b": "<p>A <strong>goroutine</strong> is a function running concurrently, started with the <code>go</code> keyword. Goroutines are very cheap (a few KB of stack each), so programs routinely run thousands.</p>\n<pre><code>var wg sync.WaitGroup\nresults := make([]int, len(stores))\nfor i, s := range stores {\n\twg.Add(1)\n\tgo func() {\n\t\tdefer wg.Done()\n\t\tresults[i] = countOrders(s)     // each goroutine writes its own index\n\t}()\n}\nwg.Wait()                               // block until every Done</code></pre>\n<ul><li>When <code>main</code> returns, the program exits, even if goroutines are still running. Something must wait for them.</li><li><code>sync.WaitGroup</code>: <code>Add</code> before starting, <code>Done</code> (deferred) when finished, <code>Wait</code> to block. Go 1.25 adds <code>wg.Go(func(){...})</code>, which does Add and Done for you.</li><li>Since Go 1.22 each loop iteration has its own <code>i</code> and <code>s</code>, so closures capture the right values.</li><li>The runtime schedules goroutines onto OS threads (GOMAXPROCS, by default one per CPU core).</li><li>Output order from concurrent goroutines is unpredictable: collect results, then print from one place.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc countOrders(store string) int {\n\tn := 0\n\tfor _, c := range store {\n\t\tn += int(c) % 7\n\t}\n\treturn n\n}\n\nfunc main() {\n\tstores := []string{\"downtown\", \"airport\", \"harbor\", \"uptown\"}\n\tresults := make([]int, len(stores))\n\tvar wg sync.WaitGroup\n\tfor i, s := range stores {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tresults[i] = countOrders(s)\n\t\t}()\n\t}\n\twg.Wait()\n\tfor i, s := range stores {\n\t\tfmt.Println(s, results[i])\n\t}\n\ttotal := 0\n\tfor _, r := range results {\n\t\ttotal += r\n\t}\n\tfmt.Println(\"total\", total)\n}",
"task": "<p>Price 6 delivery routes concurrently. <code>func routeCost(stops int, miles float64) int</code> returns <code>300 + 75*stops + int(math.Round(miles*55))</code> cents. Start one goroutine per route with a <code>sync.WaitGroup</code>, each writing to its own index of a <code>costs</code> slice. After <code>Wait</code>, print the costs on one line, then the cheapest route number (1-based) and its cost: <code>cheapest route 4 (788)</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n\t\"sync\"\n)\n\ntype Route struct {\n\tStops int\n\tMiles float64\n}\n\nfunc main() {\n\troutes := []Route{{4, 12.5}, {6, 8.0}, {3, 20.2}, {2, 6.5}, {8, 15.0}, {5, 9.4}}\n\n}",
"ck": "assert(/sync\\.WaitGroup/.test(code) && /wg\\.Wait\\(\\)/.test(code), \"Use a sync.WaitGroup and wait for it.\");\nassert(/go\\s+func/.test(code), \"Start a goroutine per route.\");\nassert(out.trim() === \"1288 1190 1636 808 1725 1192\\ncheapest route 4 (808)\", \"Check both lines.\");",
"h": "wg.Add(1); go func() { defer wg.Done(); costs[i] = routeCost(r.Stops, r.Miles) }()",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n\t\"sync\"\n)\n\ntype Route struct {\n\tStops int\n\tMiles float64\n}\n\nfunc routeCost(stops int, miles float64) int {\n\treturn 300 + 75*stops + int(math.Round(miles*55))\n}\n\nfunc main() {\n\troutes := []Route{{4, 12.5}, {6, 8.0}, {3, 20.2}, {2, 6.5}, {8, 15.0}, {5, 9.4}}\n\tcosts := make([]int, len(routes))\n\tvar wg sync.WaitGroup\n\tfor i, r := range routes {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tcosts[i] = routeCost(r.Stops, r.Miles)\n\t\t}()\n\t}\n\twg.Wait()\n\tfor i, c := range costs {\n\t\tif i > 0 {\n\t\t\tfmt.Print(\" \")\n\t\t}\n\t\tfmt.Print(c)\n\t}\n\tfmt.Println()\n\tbest := 0\n\tfor i := range costs {\n\t\tif costs[i] < costs[best] {\n\t\t\tbest = i\n\t\t}\n\t}\n\tfmt.Printf(\"cheapest route %d (%d)\\n\", best+1, costs[best])\n}",
"deeper": "<p>Route 4: 300 + 150 + round(6.5 × 55 = 357.5) = 300 + 150 + 358 = 808. The goroutines finish in any order, but each owns one slot, so there's no race and the printed result is deterministic.</p>\n<p>A goroutine starts with a small stack (around 2–8 KB) that grows as needed, and the scheduler multiplexes them onto a few OS threads. That's why \"one goroutine per request\" is the normal design for Go servers, where one thread per request would be too heavy.</p>",
"terms": [
[
"goroutine",
"A lightweight concurrent function started with go."
],
[
"sync.WaitGroup",
"A counter used to wait for a group of goroutines."
],
[
"GOMAXPROCS",
"The number of OS threads running Go code at once."
],
[
"scheduler",
"The runtime component that runs goroutines on threads."
]
],
"mistakes": [
"Returning from main before goroutines finish.",
"Calling wg.Add inside the goroutine (Wait may run first).",
"Printing from goroutines and expecting order."
],
"recap": [
"go f() starts a goroutine.",
"WaitGroup: Add, defer Done, Wait.",
"Each goroutine owns its output slot.",
"main exiting ends everything."
],
"qs": [
{
"q": "What happens to running goroutines when main returns?",
"w": "Wait explicitly.",
"o": [
"The program exits and they stop",
"main waits for them automatically",
"They keep running in the background"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Each goroutine writes its own slot.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tout := make([]int, 3)\n\tfor i := range 3 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tout[i] = i * i\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println(out)\n}",
"a": "[0 1 4]"
},
{
"q": "Why call wg.Add before the go statement rather than inside the goroutine?",
"w": "Ordering matters.",
"o": [
"Otherwise Wait might run before the goroutine has added to the counter",
"Add can't be called in goroutines",
"It's faster"
],
"a": 0
},
{
"q": "Which keyword starts a goroutine?",
"w": "go f(x).",
"a": "go"
},
{
"q": "Roughly how much memory does a new goroutine's stack start with?",
"w": "Stacks grow as needed.",
"o": [
"A few kilobytes",
"About 1 MB like an OS thread",
"1 GB"
],
"a": 0
},
{
"q": "Since Go 1.22, does each loop iteration get its own loop variable?",
"w": "Closures capture the right value.",
"o": [
"Yes",
"No, they share one"
],
"a": 0
}
],
"exOut": "downtown 28\nairport 20\nharbor 22\nuptown 20\ntotal 90"
},
{
"t": "Channels",
"m": 14,
"b": "<p>A <strong>channel</strong> passes values between goroutines safely: \"don't communicate by sharing memory; share memory by communicating.\"</p>\n<pre><code>ch := make(chan int)        // unbuffered: send waits for a receiver\nbuf := make(chan int, 10)   // buffered: send waits only when full\n\ngo func() { ch &lt;- 42 }()     // send\nv := &lt;-ch                    // receive (blocks until a value arrives)\n\nclose(jobs)                 // no more values\nfor j := range jobs { }     // receives until closed and drained\nv, ok := &lt;-ch               // ok is false once closed and empty</code></pre>\n<ul><li>An unbuffered send and receive synchronise: both sides meet.</li><li>Only the <strong>sender</strong> closes a channel, and only when receivers need to know no more values are coming. Sending on a closed channel panics.</li><li>Directional types document intent: <code>func producer(out chan&lt;- int)</code>, <code>func consumer(in &lt;-chan int)</code>.</li><li>A goroutine blocked forever on a channel is a <strong>goroutine leak</strong>; if every goroutine is blocked, the runtime reports \"all goroutines are asleep - deadlock!\".</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc produce(n int, out chan<- int) {\n\tfor i := 1; i <= n; i++ {\n\t\tout <- i * 100\n\t}\n\tclose(out)\n}\n\nfunc main() {\n\tch := make(chan int)\n\tgo produce(4, ch)\n\ttotal := 0\n\tfor v := range ch {\n\t\ttotal += v\n\t}\n\tfmt.Println(\"total\", total)\n\n\tbuf := make(chan string, 2)\n\tbuf <- \"oats\"\n\tbuf <- \"tea\"\n\tfmt.Println(len(buf), cap(buf))\n\tfmt.Println(<-buf, <-buf)\n\n\tdone := make(chan struct{})\n\tgo func() {\n\t\tfmt.Println(\"working\")\n\t\tclose(done)\n\t}()\n\t<-done\n\tv, ok := <-done\n\tfmt.Println(v, ok)\n}",
"task": "<p>Build a two-stage pipeline with channels. Stage 1 (<code>func scan(skus []string, out chan&lt;- string)</code>) sends each SKU and closes <code>out</code>. Stage 2 (<code>func price(in &lt;-chan string, out chan&lt;- int)</code>) looks up each SKU's price in a map (unknown SKUs are skipped), sends it, and closes its output when the input is exhausted. Main ranges over the final channel to total the prices. Print <code>4 priced, total 2047</code> for SKUs OATS, TEA, XXX, RICE, OATS with prices OATS 349, TEA 450, RICE 899.</p>",
"st": "package main\n\nimport \"fmt\"\n\nvar prices = map[string]int{\"OATS\": 349, \"TEA\": 450, \"RICE\": 899}\n\nfunc main() {\n\tskus := []string{\"OATS\", \"TEA\", \"XXX\", \"RICE\", \"OATS\"}\n\n}",
"ck": "assert(/out\\s+chan<-\\s*string/.test(code) && /in\\s+<-chan\\s+string/.test(code), \"Use directional channel types.\");\nassert((code.match(/close\\(/g) || []).length >= 2, \"Each stage closes its output.\");\nassert(/for\\s+\\w+\\s*:=\\s*range\\s+\\w+/.test(code), \"Range over the channels.\");\nassert(out.trim() === \"4 priced, total 2047\", \"Print 4 priced, total 2047.\");",
"h": "func price(in <-chan string, out chan<- int) { for s := range in { if p, ok := prices[s]; ok { out <- p } }; close(out) }",
"s": "package main\n\nimport \"fmt\"\n\nvar prices = map[string]int{\"OATS\": 349, \"TEA\": 450, \"RICE\": 899}\n\nfunc scan(skus []string, out chan<- string) {\n\tfor _, s := range skus {\n\t\tout <- s\n\t}\n\tclose(out)\n}\n\nfunc price(in <-chan string, out chan<- int) {\n\tfor s := range in {\n\t\tif p, ok := prices[s]; ok {\n\t\t\tout <- p\n\t\t}\n\t}\n\tclose(out)\n}\n\nfunc main() {\n\tskus := []string{\"OATS\", \"TEA\", \"XXX\", \"RICE\", \"OATS\"}\n\tscanned := make(chan string)\n\tpriced := make(chan int)\n\tgo scan(skus, scanned)\n\tgo price(scanned, priced)\n\tn, total := 0, 0\n\tfor p := range priced {\n\t\tn++\n\t\ttotal += p\n\t}\n\tfmt.Printf(\"%d priced, total %d\\n\", n, total)\n}",
"deeper": "<p>Each stage runs in its own goroutine and they overlap: while stage 2 prices one SKU, stage 1 is already sending the next. Closing propagates downstream: when scan closes, price's range loop ends, it closes its output, and main's loop ends.</p>\n<p>Channels are a synchronisation tool, not a data structure: a buffered channel is not a general queue you inspect. Use them to transfer ownership of values between goroutines, signal events, and limit concurrency.</p>",
"terms": [
[
"channel",
"A typed conduit for sending values between goroutines."
],
[
"unbuffered channel",
"A channel where each send waits for a matching receive."
],
[
"buffered channel",
"A channel with capacity; sends block only when full."
],
[
"close",
"Signals that no more values will be sent."
],
[
"goroutine leak",
"A goroutine blocked forever, never finishing."
]
],
"mistakes": [
"Closing a channel from the receiver side.",
"Sending on a closed channel (panic).",
"Forgetting to close, so range never ends."
],
"recap": [
"make(chan T) and make(chan T, n).",
"ch <- v, v := <-ch.",
"Sender closes; receivers range.",
"Directional types chan<- and <-chan."
],
"qs": [
{
"q": "What's printed?",
"w": "Range drains then stops.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int, 3)\n\tch <- 1\n\tch <- 2\n\tclose(ch)\n\tsum := 0\n\tfor v := range ch {\n\t\tsum += v\n\t}\n\tfmt.Println(sum)\n}",
"a": "3"
},
{
"q": "Who should close a channel?",
"w": "Receivers can't know.",
"o": [
"The sender, when no more values will be sent",
"The receiver, when done reading",
"Nobody; channels close automatically"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Closed and drained gives the zero value and false.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan string, 1)\n\tch <- \"a\"\n\tclose(ch)\n\tv1, ok1 := <-ch\n\tv2, ok2 := <-ch\n\tfmt.Printf(\"%q %v %q %v\\n\", v1, ok1, v2, ok2)\n}",
"a": "\"a\" true \"\" false"
},
{
"q": "What happens when you send on a closed channel?",
"w": "Never send after close.",
"o": [
"A panic",
"The value is dropped",
"It blocks forever"
],
"a": 0
},
{
"q": "What does the runtime print when every goroutine is blocked?",
"w": "Detected deadlock.",
"o": [
"fatal error: all goroutines are asleep - deadlock!",
"Nothing; the program hangs silently"
],
"a": 0
},
{
"q": "What's the type of a receive-only channel of ints?",
"w": "Directional.",
"a": "<-chan int"
}
],
"exOut": "total 1000\n2 2\noats tea\nworking\n{} false"
},
{
"t": "select and timeouts",
"m": 12,
"b": "<p><code>select</code> waits on several channel operations and runs whichever is ready first:</p>\n<pre><code>select {\ncase r := &lt;-results:\n\tfmt.Println(\"got\", r)\ncase &lt;-time.After(2 * time.Second):\n\tfmt.Println(\"timed out\")\ncase &lt;-done:\n\treturn\ndefault:                    // optional: makes select non-blocking\n\tfmt.Println(\"nothing ready\")\n}</code></pre>\n<ul><li>If several cases are ready, one is chosen at random (fairness).</li><li><code>time.After(d)</code> returns a channel that receives after d: a simple timeout. <code>time.NewTicker</code> sends repeatedly.</li><li>A receive from a <code>nil</code> channel blocks forever, which lets you disable a case by setting its channel to nil.</li><li>A <code>for { select { ... } }</code> loop is the standard shape of a long-running goroutine that handles several event sources.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc lookup(delay time.Duration, value string) <-chan string {\n\tch := make(chan string, 1)\n\tgo func() {\n\t\ttime.Sleep(delay)\n\t\tch <- value\n\t}()\n\treturn ch\n}\n\nfunc main() {\n\tselect {\n\tcase v := <-lookup(5*time.Millisecond, \"fast result\"):\n\t\tfmt.Println(v)\n\tcase <-time.After(200 * time.Millisecond):\n\t\tfmt.Println(\"timed out\")\n\t}\n\tselect {\n\tcase v := <-lookup(300*time.Millisecond, \"slow result\"):\n\t\tfmt.Println(v)\n\tcase <-time.After(20 * time.Millisecond):\n\t\tfmt.Println(\"timed out waiting for the slow service\")\n\t}\n\tch := make(chan int)\n\tselect {\n\tcase v := <-ch:\n\t\tfmt.Println(v)\n\tdefault:\n\t\tfmt.Println(\"nothing ready, not blocking\")\n\t}\n}",
"task": "<p>Query two price services and take whichever answers first, with a deadline. Write <code>func service(name string, delay time.Duration, cents int) &lt;-chan Quote</code> (a buffered channel of size 1 filled after the delay). For three scenarios use <code>select</code> over both services plus <code>time.After(100 * time.Millisecond)</code>: (A 10ms 1299, B 50ms 1249) → <code>A 1299</code>; (A 80ms 1299, B 20ms 1249) → <code>B 1249</code>; (A 400ms, B 500ms) → <code>timeout: using cached price 1300</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\ntype Quote struct {\n\tSource string\n\tCents  int\n}\n\nfunc main() {\n\n}",
"ck": "assert(/select\\s*\\{/.test(code) && /time\\.After\\(/.test(code), \"Use select with time.After.\");\nassert(/make\\(chan\\s+Quote,\\s*1\\)/.test(code), \"Use a buffered channel of size 1 so late senders don't leak.\");\nassert(out.trim() === \"A 1299\\nB 1249\\ntimeout: using cached price 1300\", \"Check the three lines.\");",
"h": "select { case q := <-a: fmt.Println(q.Source, q.Cents); case q := <-b: ...; case <-time.After(100 * time.Millisecond): ... }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\ntype Quote struct {\n\tSource string\n\tCents  int\n}\n\nfunc service(name string, delay time.Duration, cents int) <-chan Quote {\n\tch := make(chan Quote, 1)\n\tgo func() {\n\t\ttime.Sleep(delay)\n\t\tch <- Quote{name, cents}\n\t}()\n\treturn ch\n}\n\nfunc fastest(a, b <-chan Quote) {\n\tselect {\n\tcase q := <-a:\n\t\tfmt.Println(q.Source, q.Cents)\n\tcase q := <-b:\n\t\tfmt.Println(q.Source, q.Cents)\n\tcase <-time.After(100 * time.Millisecond):\n\t\tfmt.Println(\"timeout: using cached price 1300\")\n\t}\n}\n\nfunc main() {\n\tfastest(service(\"A\", 10*time.Millisecond, 1299), service(\"B\", 50*time.Millisecond, 1249))\n\tfastest(service(\"A\", 80*time.Millisecond, 1299), service(\"B\", 20*time.Millisecond, 1249))\n\tfastest(service(\"A\", 400*time.Millisecond, 1299), service(\"B\", 500*time.Millisecond, 1249))\n}",
"deeper": "<p>The buffer of 1 matters: the losing service's goroutine can still send its late answer into the buffer and exit. With an unbuffered channel nobody would ever receive it, and the goroutine would leak, blocked forever.</p>\n<p>Timing-based examples use wide margins (10 ms versus 100 ms) so results are reliable on a busy machine. Tests that depend on tight timings are flaky; production code uses context deadlines (later this level) and tests inject fake clocks.</p>",
"terms": [
[
"select",
"Waits on multiple channel operations and runs a ready one."
],
[
"time.After",
"A channel that receives once after a duration."
],
[
"default case",
"Makes select non-blocking."
],
[
"ticker",
"A channel that receives at regular intervals."
]
],
"mistakes": [
"Unbuffered result channels that leak losing goroutines.",
"time.After in a hot loop (allocates a timer each time).",
"Tight timing margins in tests."
],
"recap": [
"select { case ...: }.",
"time.After for timeouts.",
"default for non-blocking.",
"Buffered results prevent leaks."
],
"qs": [
{
"q": "What does select do when several cases are ready?",
"w": "Fairness.",
"o": [
"Picks one at random",
"Picks the first listed",
"Runs all of them"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The buffer holds one, so the second non-blocking send hits default.",
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int, 1)\n\tselect {\n\tcase ch <- 7:\n\t\tfmt.Println(\"sent\")\n\tdefault:\n\t\tfmt.Println(\"full\")\n\t}\n\tselect {\n\tcase ch <- 8:\n\t\tfmt.Println(\"sent\")\n\tdefault:\n\t\tfmt.Println(\"full\")\n\t}\n}",
"o": [
"sent, then full",
"sent, then sent"
],
"a": 0
},
{
"q": "What does receiving from a nil channel do?",
"w": "Used to disable select cases.",
"o": [
"Blocks forever",
"Returns the zero value",
"Panics"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Fires after 10 ms.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tselect {\n\tcase <-time.After(10 * time.Millisecond):\n\t\tfmt.Println(\"tick\")\n\t}\n}",
"a": "tick"
},
{
"q": "Which case makes a select non-blocking?",
"w": "Runs when nothing else is ready.",
"a": "default"
},
{
"q": "Why give a result channel a buffer of 1 when racing services?",
"w": "Avoid goroutine leaks.",
"o": [
"So the losing goroutine can send and exit instead of leaking",
"Buffered channels are faster",
"select requires buffers"
],
"a": 0
}
],
"exOut": "fast result\ntimed out waiting for the slow service\nnothing ready, not blocking"
},
{
"t": "Mutexes and atomics",
"m": 14,
"b": "<p>When goroutines share memory, access must be synchronised or you have a <strong>data race</strong> (undefined results, and Go may crash with \"concurrent map writes\").</p>\n<pre><code>type Counter struct {\n\tmu sync.Mutex\n\tn  map[string]int\n}\nfunc (c *Counter) Inc(k string) {\n\tc.mu.Lock()\n\tdefer c.mu.Unlock()\n\tc.n[k]++\n}\n\nvar processed atomic.Int64      // sync/atomic: lock-free counters\nprocessed.Add(1)\nprocessed.Load()</code></pre>\n<ul><li><code>sync.Mutex</code> lets one goroutine at a time into a critical section; <code>sync.RWMutex</code> allows many readers or one writer.</li><li>Lock, then <code>defer Unlock()</code> on the next line. Never copy a struct containing a mutex (pass pointers); <code>go vet</code> warns.</li><li><code>atomic.Int64</code>, <code>atomic.Bool</code> and friends are best for simple counters and flags.</li><li>Run with <code>go run -race</code> (or <code>go test -race</code>) to detect races; use it whenever you write concurrent code.</li><li>Rule of thumb: channels to pass ownership and coordinate; mutexes to protect a shared structure's internals.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\ntype Tally struct {\n\tmu     sync.Mutex\n\tcounts map[string]int\n}\n\nfunc (t *Tally) Add(k string) {\n\tt.mu.Lock()\n\tdefer t.mu.Unlock()\n\tt.counts[k]++\n}\n\nfunc (t *Tally) Get(k string) int {\n\tt.mu.Lock()\n\tdefer t.mu.Unlock()\n\treturn t.counts[k]\n}\n\nfunc main() {\n\tt := &Tally{counts: map[string]int{}}\n\tvar processed atomic.Int64\n\tvar wg sync.WaitGroup\n\tfor w := range 4 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor i := 0; i < 1000; i++ {\n\t\t\t\tif (w+i)%2 == 0 {\n\t\t\t\t\tt.Add(\"even\")\n\t\t\t\t} else {\n\t\t\t\t\tt.Add(\"odd\")\n\t\t\t\t}\n\t\t\t\tprocessed.Add(1)\n\t\t\t}\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println(t.Get(\"even\"), t.Get(\"odd\"), processed.Load())\n}",
"task": "<p>Make a thread-safe <code>Inventory</code> with a <code>sync.Mutex</code>: <code>Receive(sku string, qty int)</code>, <code>Take(sku string, qty int) bool</code> (check and subtract under one lock), and <code>OnHand(sku string) int</code>. Also keep an <code>atomic.Int64</code> named <code>takes</code> counting successful takes. Start 2 goroutines each receiving 500 units of \"oats\" one at a time, and 4 goroutines each trying to take 1 unit 200 times, retrying (with <code>runtime.Gosched()</code>) until each take succeeds. After waiting, print <code>oats 200, takes 800</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\n}",
"ck": "assert(/sync\\.Mutex/.test(code) && /\\.Lock\\(\\)/.test(code) && /defer\\s+\\w+\\.mu\\.Unlock\\(\\)/.test(code), \"Protect the map with a mutex and defer Unlock.\");\nassert(/atomic\\.Int64/.test(code), \"Count takes with an atomic.Int64.\");\nassert(out.trim() === \"oats 200, takes 800\", \"Print oats 200, takes 800.\");",
"h": "func (inv *Inventory) Take(sku string, qty int) bool { inv.mu.Lock(); defer inv.mu.Unlock(); if inv.stock[sku] < qty { return false }; inv.stock[sku] -= qty; return true }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\ntype Inventory struct {\n\tmu    sync.Mutex\n\tstock map[string]int\n\ttakes atomic.Int64\n}\n\nfunc (inv *Inventory) Receive(sku string, qty int) {\n\tinv.mu.Lock()\n\tdefer inv.mu.Unlock()\n\tinv.stock[sku] += qty\n}\n\nfunc (inv *Inventory) Take(sku string, qty int) bool {\n\tinv.mu.Lock()\n\tdefer inv.mu.Unlock()\n\tif inv.stock[sku] < qty {\n\t\treturn false\n\t}\n\tinv.stock[sku] -= qty\n\tinv.takes.Add(1)\n\treturn true\n}\n\nfunc (inv *Inventory) OnHand(sku string) int {\n\tinv.mu.Lock()\n\tdefer inv.mu.Unlock()\n\treturn inv.stock[sku]\n}\n\nfunc main() {\n\tinv := &Inventory{stock: map[string]int{}}\n\tvar wg sync.WaitGroup\n\tfor range 2 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor i := 0; i < 500; i++ {\n\t\t\t\tinv.Receive(\"oats\", 1)\n\t\t\t}\n\t\t}()\n\t}\n\tfor range 4 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor i := 0; i < 200; i++ {\n\t\t\t\tfor !inv.Take(\"oats\", 1) {\n\t\t\t\t\truntime.Gosched()\n\t\t\t\t}\n\t\t\t}\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Printf(\"oats %d, takes %d\\n\", inv.OnHand(\"oats\"), inv.takes.Load())\n}",
"deeper": "<p>Takers that find no stock yield (<code>runtime.Gosched</code>) and retry, so every take eventually succeeds: 1000 received − 800 taken = 200, regardless of scheduling. A <code>sync.Cond</code> or a channel would let takers sleep instead of spinning; spinning is fine for a demo, wasteful in production.</p>\n<p>Without the mutex, concurrent map writes trigger a fatal runtime error in Go; races on plain ints just silently lose updates. The race detector finds both, at the cost of slower runs, so it's for tests and development builds.</p>",
"terms": [
[
"data race",
"Unsynchronised concurrent access with at least one write."
],
[
"sync.Mutex",
"A mutual-exclusion lock."
],
[
"sync.RWMutex",
"A lock allowing many readers or one writer."
],
[
"sync/atomic",
"Lock-free operations on single values."
],
[
"race detector",
"The -race flag that finds data races at run time."
]
],
"mistakes": [
"Forgetting to unlock on an early return (use defer).",
"Copying structs that contain mutexes.",
"Check-then-act split across separate locks."
],
"recap": [
"mu.Lock(); defer mu.Unlock().",
"atomic types for counters.",
"go run -race while developing.",
"Channels for ownership, mutexes for shared state."
],
"qs": [
{
"q": "What's printed?",
"w": "Locked updates aren't lost.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tn := 0\n\tfor range 50 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tmu.Lock()\n\t\t\tn += 2\n\t\t\tmu.Unlock()\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println(n)\n}",
"a": "100"
},
{
"q": "What happens when two goroutines write to the same Go map without locking?",
"w": "Maps aren't safe for concurrent writes.",
"o": [
"The runtime may crash with \"concurrent map writes\"",
"Writes are queued safely",
"Nothing; maps are thread-safe"
],
"a": 0
},
{
"q": "Which flag enables Go's race detector?",
"w": "go run -race, go test -race.",
"a": "-race"
},
{
"q": "What's printed?",
"w": "Atomic adds.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar c atomic.Int32\n\tvar wg sync.WaitGroup\n\tfor range 10 {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); c.Add(3) }()\n\t}\n\twg.Wait()\n\tfmt.Println(c.Load())\n}",
"a": "30"
},
{
"q": "Why must you not copy a struct containing a sync.Mutex?",
"w": "go vet flags it.",
"o": [
"The copy has its own lock state, so the two halves aren't protected together",
"Mutexes can't be copied at all (compile error)",
"It leaks memory"
],
"a": 0
},
{
"q": "Which lock allows many simultaneous readers?",
"w": "RLock for readers.",
"o": [
"sync.RWMutex",
"sync.Mutex",
"sync.Once"
],
"a": 0
}
],
"exOut": "2000 2000 4000"
},
{
"t": "context: cancellation and deadlines",
"m": 14,
"b": "<p>A <code>context.Context</code> carries a cancellation signal and deadline across function calls and goroutines. Every request-scoped operation in Go servers takes one as its first parameter.</p>\n<pre><code>ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)\ndefer cancel()                              // always release resources\n\nfunc fetchPrice(ctx context.Context, sku string) (int, error) {\n\tselect {\n\tcase p := &lt;-lookup(sku):\n\t\treturn p, nil\n\tcase &lt;-ctx.Done():                      // cancelled or deadline passed\n\t\treturn 0, ctx.Err()                 // context.Canceled or context.DeadlineExceeded\n\t}\n}</code></pre>\n<ul><li><code>context.Background()</code> is the root; derive children with <code>WithCancel</code>, <code>WithTimeout</code>, <code>WithDeadline</code>. Cancelling a parent cancels all its children.</li><li>Pass <code>ctx</code> explicitly as the first argument (<code>ctx context.Context</code>); don't store it in structs.</li><li>Functions doing long or blocking work should watch <code>ctx.Done()</code> and return promptly with <code>ctx.Err()</code>.</li><li><code>context.WithValue</code> carries request-scoped data like a request ID; don't use it for optional parameters.</li><li>The standard library honours contexts: <code>http.NewRequestWithContext</code>, <code>db.QueryContext</code>, <code>exec.CommandContext</code>.</li></ul>",
"ex": "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc slowCount(ctx context.Context, n int, step time.Duration) (int, error) {\n\tcount := 0\n\tfor i := 0; i < n; i++ {\n\t\tselect {\n\t\tcase <-ctx.Done():\n\t\t\treturn count, ctx.Err()\n\t\tcase <-time.After(step):\n\t\t\tcount++\n\t\t}\n\t}\n\treturn count, nil\n}\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 200*time.Millisecond)\n\tdefer cancel()\n\tn, err := slowCount(ctx, 3, 5*time.Millisecond)\n\tfmt.Println(n, err)\n\n\tctx2, cancel2 := context.WithTimeout(context.Background(), 30*time.Millisecond)\n\tdefer cancel2()\n\t_, err = slowCount(ctx2, 100, 20*time.Millisecond)\n\tfmt.Println(errors.Is(err, context.DeadlineExceeded))\n\n\tctx3, cancel3 := context.WithCancel(context.Background())\n\tcancel3()\n\t_, err = slowCount(ctx3, 5, time.Millisecond)\n\tfmt.Println(err)\n}",
"task": "<p>Write <code>func checkStores(ctx context.Context, delays map[string]time.Duration) (map[string]string, error)</code> that queries every store concurrently (each simulated by sleeping its delay inside a <code>select</code> that also watches <code>ctx.Done()</code>), collects results through a channel, and returns <code>\"ok\"</code> for stores that answered and <code>\"timeout\"</code> for those that didn't before the context ended, plus <code>ctx.Err()</code> if any timed out. Call it with a 100 ms timeout for stores downtown 10ms, airport 300ms, harbor 40ms, and print the stores alphabetically as <code>airport timeout</code> etc., then <code>err: context deadline exceeded</code>.</p>",
"st": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"slices\"\n\t\"time\"\n)\n\nfunc main() {\n\tdelays := map[string]time.Duration{\"downtown\": 10 * time.Millisecond, \"airport\": 300 * time.Millisecond, \"harbor\": 40 * time.Millisecond}\n\n}",
"ck": "assert(/context\\.WithTimeout/.test(code) && /defer\\s+cancel\\(\\)/.test(code), \"Create a timeout context and defer cancel().\");\nassert(/ctx\\.Done\\(\\)/.test(code) && /ctx\\.Err\\(\\)/.test(code), \"Watch ctx.Done() and return ctx.Err().\");\nassert(out.trim() === \"airport timeout\\ndowntown ok\\nharbor ok\\nerr: context deadline exceeded\", \"Check the four lines.\");",
"h": "go func() { select { case <-time.After(d): results <- result{name, \"ok\"}; case <-ctx.Done(): results <- result{name, \"timeout\"} } }()",
"s": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"slices\"\n\t\"time\"\n)\n\ntype result struct {\n\tstore  string\n\tstatus string\n}\n\nfunc checkStores(ctx context.Context, delays map[string]time.Duration) (map[string]string, error) {\n\tresults := make(chan result, len(delays))\n\tfor name, d := range delays {\n\t\tgo func() {\n\t\t\tselect {\n\t\t\tcase <-time.After(d):\n\t\t\t\tresults <- result{name, \"ok\"}\n\t\t\tcase <-ctx.Done():\n\t\t\t\tresults <- result{name, \"timeout\"}\n\t\t\t}\n\t\t}()\n\t}\n\tout := map[string]string{}\n\tvar err error\n\tfor range delays {\n\t\tr := <-results\n\t\tout[r.store] = r.status\n\t\tif r.status == \"timeout\" {\n\t\t\terr = ctx.Err()\n\t\t}\n\t}\n\treturn out, err\n}\n\nfunc main() {\n\tdelays := map[string]time.Duration{\"downtown\": 10 * time.Millisecond, \"airport\": 300 * time.Millisecond, \"harbor\": 40 * time.Millisecond}\n\tctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)\n\tdefer cancel()\n\tstatus, err := checkStores(ctx, delays)\n\tnames := make([]string, 0, len(status))\n\tfor n := range status {\n\t\tnames = append(names, n)\n\t}\n\tslices.Sort(names)\n\tfor _, n := range names {\n\t\tfmt.Println(n, status[n])\n\t}\n\tfmt.Println(\"err:\", err)\n}",
"deeper": "<p>The results channel is buffered to the number of stores, so every goroutine can deliver its result without waiting, and none leak. checkStores returns after about 100 ms instead of 300 ms: the whole point of a deadline is bounding how long a caller waits on its slowest dependency.</p>\n<p>In an HTTP server, <code>r.Context()</code> is cancelled when the client disconnects, so passing it down lets database queries and outbound calls stop work nobody will read.</p>",
"terms": [
[
"context.Context",
"Carries deadlines, cancellation and request-scoped values."
],
[
"WithTimeout",
"Derives a context cancelled after a duration."
],
[
"ctx.Done()",
"A channel closed when the context is cancelled or expires."
],
[
"ctx.Err()",
"Why the context ended: Canceled or DeadlineExceeded."
]
],
"mistakes": [
"Forgetting defer cancel() (leaks timers).",
"Ignoring ctx.Done() in long-running loops.",
"Storing contexts in structs."
],
"recap": [
"ctx first parameter, everywhere.",
"WithTimeout/WithCancel + defer cancel().",
"select on ctx.Done().",
"Return ctx.Err()."
],
"qs": [
{
"q": "What error does ctx.Err() return after a WithTimeout context expires?",
"w": "Canceled is for explicit cancel().",
"o": [
"context.DeadlineExceeded",
"context.Canceled",
"nil"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Done is closed after cancel.",
"p": 1,
"c": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tcancel()\n\t<-ctx.Done()\n\tfmt.Println(ctx.Err())\n}",
"a": "context canceled"
},
{
"q": "Where does a context parameter go by convention?",
"w": "func F(ctx context.Context, ...).",
"o": [
"First, named ctx",
"Last",
"In a struct field"
],
"a": 0
},
{
"q": "What happens to child contexts when their parent is cancelled?",
"w": "Cancellation flows down.",
"o": [
"They're cancelled too",
"Nothing",
"They become the new root"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A deadline exists but hasn't passed.",
"p": 1,
"c": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), time.Hour)\n\tdefer cancel()\n\t_, has := ctx.Deadline()\n\tfmt.Println(has, ctx.Err() == nil)\n}",
"a": "true true"
},
{
"q": "Why always defer cancel()?",
"w": "go vet warns if you don't.",
"o": [
"To release the context's resources (timers) even when it finishes early",
"cancel() starts the timer",
"Contexts can't be garbage collected otherwise"
],
"a": 0
}
],
"exOut": "3 <nil>\ntrue\ncontext canceled"
},
{
"t": "Worker pools and pipelines",
"m": 14,
"b": "<p>Common concurrency shapes in Go:</p>\n<ul><li><strong>Worker pool</strong>: N goroutines pull jobs from a shared channel and push results to another. It bounds concurrency (don't open 10,000 connections at once).</li><li><strong>Pipeline</strong>: stages connected by channels, each a goroutine (or a pool).</li><li><strong>Fan-out/fan-in</strong>: several workers read one channel (fan-out); their outputs merge into one channel (fan-in).</li><li><strong>Semaphore</strong>: a buffered channel of size N used to limit how many goroutines run a section at once.</li><li><strong>errgroup</strong> (<code>golang.org/x/sync/errgroup</code>): run goroutines, cancel the rest on the first error, return that error.</li></ul>\n<pre><code>jobs := make(chan Order)\nresults := make(chan Result)\nvar wg sync.WaitGroup\nfor w := 0; w &lt; 4; w++ {\n\twg.Add(1)\n\tgo func() { defer wg.Done(); for o := range jobs { results &lt;- process(o) } }()\n}\ngo func() { wg.Wait(); close(results) }()       // close results when all workers finish\ngo func() { for _, o := range orders { jobs &lt;- o }; close(jobs) }()\nfor r := range results { ... }</code></pre>\n<p>Results arrive in completion order. If order matters, carry an index with each job and place results by index, or sort afterwards.</p>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"sync\"\n)\n\ntype Job struct {\n\tIndex int\n\tSKU   string\n}\n\ntype Result struct {\n\tIndex int\n\tLine  string\n}\n\nfunc main() {\n\tskus := []string{\"OATS\", \"TEA\", \"RICE\", \"MILK\", \"SOAP\", \"BREAD\"}\n\tjobs := make(chan Job)\n\tresults := make(chan Result)\n\tvar wg sync.WaitGroup\n\tfor w := 1; w <= 3; w++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor j := range jobs {\n\t\t\t\tresults <- Result{j.Index, fmt.Sprintf(\"%s:%d\", j.SKU, len(j.SKU)*100)}\n\t\t\t}\n\t\t}()\n\t}\n\tgo func() {\n\t\twg.Wait()\n\t\tclose(results)\n\t}()\n\tgo func() {\n\t\tfor i, s := range skus {\n\t\t\tjobs <- Job{i, s}\n\t\t}\n\t\tclose(jobs)\n\t}()\n\tvar all []Result\n\tfor r := range results {\n\t\tall = append(all, r)\n\t}\n\tslices.SortFunc(all, func(a, b Result) int { return a.Index - b.Index })\n\tfor _, r := range all {\n\t\tfmt.Print(r.Line, \" \")\n\t}\n\tfmt.Println()\n\n\tsem := make(chan struct{}, 2)\n\tvar mu sync.Mutex\n\tmaxActive, active := 0, 0\n\tvar wg2 sync.WaitGroup\n\tfor range 8 {\n\t\twg2.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg2.Done()\n\t\t\tsem <- struct{}{}\n\t\t\tmu.Lock()\n\t\t\tactive++\n\t\t\tmaxActive = max(maxActive, active)\n\t\t\tmu.Unlock()\n\t\t\tmu.Lock()\n\t\t\tactive--\n\t\t\tmu.Unlock()\n\t\t\t<-sem\n\t\t}()\n\t}\n\twg2.Wait()\n\tfmt.Println(\"never more than\", 2, \"at once:\", maxActive <= 2)\n}",
"task": "<p>Process 20 orders with a pool of 4 workers. Each job carries its index and amount (<code>amount = 500 + i*137</code> cents for i in 0..19). A worker computes the fee as 3% half up (<code>(amount*3 + 50) / 100</code>) and sends a <code>Result{Index, Fee}</code>. Close the results channel when all workers finish (a goroutine that waits on the WaitGroup), collect into a slice indexed by job index, then print the first five fees, the total of all fees, and the largest: <code>15 19 23 27 31</code>, <code>total 1081</code>, <code>max 93</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Job struct{ Index, Amount int }\ntype Result struct{ Index, Fee int }\n\nfunc main() {\n\n}",
"ck": "assert(/for\\s+\\w+\\s*:=\\s*range\\s+jobs/.test(code), \"Workers range over the jobs channel.\");\nassert(/wg\\.Wait\\(\\)\\s*\\n?\\s*close\\(results\\)/.test(code), \"Close results after wg.Wait() in a separate goroutine.\");\nassert(out.trim() === \"15 19 23 27 31\\ntotal 1081\\nmax 93\", \"Check the three lines.\");",
"h": "go func() { wg.Wait(); close(results) }()",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Job struct{ Index, Amount int }\ntype Result struct{ Index, Fee int }\n\nfunc main() {\n\tconst n = 20\n\tjobs := make(chan Job)\n\tresults := make(chan Result)\n\tvar wg sync.WaitGroup\n\tfor range 4 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor j := range jobs {\n\t\t\t\tresults <- Result{j.Index, (j.Amount*3 + 50) / 100}\n\t\t\t}\n\t\t}()\n\t}\n\tgo func() {\n\t\twg.Wait()\n\t\tclose(results)\n\t}()\n\tgo func() {\n\t\tfor i := 0; i < n; i++ {\n\t\t\tjobs <- Job{i, 500 + i*137}\n\t\t}\n\t\tclose(jobs)\n\t}()\n\tfees := make([]int, n)\n\tfor r := range results {\n\t\tfees[r.Index] = r.Fee\n\t}\n\tfmt.Println(fees[0], fees[1], fees[2], fees[3], fees[4])\n\ttotal, biggest := 0, 0\n\tfor _, f := range fees {\n\t\ttotal += f\n\t\tbiggest = max(biggest, f)\n\t}\n\tfmt.Println(\"total\", total)\n\tfmt.Println(\"max\", biggest)\n}",
"deeper": "<p>Three goroutines coordinate the shutdown: the feeder closes <code>jobs</code> when done; each worker's range ends when jobs is drained; the closer goroutine waits for all workers, then closes <code>results</code>, which ends main's loop. Getting this order wrong produces either a deadlock or a \"send on closed channel\" panic.</p>\n<p>Placing each fee at <code>fees[r.Index]</code> makes the output deterministic regardless of which worker finished first. For the task's numbers, check the total against your own run: the arithmetic of rounding each fee separately differs slightly from rounding the sum.</p>",
"terms": [
[
"worker pool",
"A fixed set of goroutines processing jobs from a channel."
],
[
"fan-out / fan-in",
"Distributing work to many goroutines and merging their outputs."
],
[
"semaphore",
"A buffered channel limiting concurrent access."
],
[
"errgroup",
"A helper that runs goroutines and returns the first error."
]
],
"mistakes": [
"Closing results while workers might still send.",
"Unbounded goroutines for unbounded input.",
"Expecting results in submission order."
],
"recap": [
"jobs channel → N workers → results channel.",
"Close results after wg.Wait().",
"Carry indexes to restore order.",
"Buffered channels as semaphores."
],
"qs": [
{
"q": "Why use a worker pool instead of one goroutine per job?",
"w": "Limit pressure on resources.",
"o": [
"To bound concurrency (connections, memory, CPU)",
"Goroutines can't run more than 4 at once",
"Pools are required by channels"
],
"a": 0
},
{
"q": "Who should close the results channel in a worker pool?",
"w": "Only after every sender is done.",
"o": [
"A goroutine that waits for all workers, then closes it",
"Each worker when it finishes",
"The main loop that reads it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2 + 4 + 6 + 8 in any order.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tin := make(chan int)\n\tout := make(chan int)\n\tvar wg sync.WaitGroup\n\tfor range 3 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor v := range in {\n\t\t\t\tout <- v * 2\n\t\t\t}\n\t\t}()\n\t}\n\tgo func() { wg.Wait(); close(out) }()\n\tgo func() {\n\t\tfor i := 1; i <= 4; i++ {\n\t\t\tin <- i\n\t\t}\n\t\tclose(in)\n\t}()\n\tsum := 0\n\tfor v := range out {\n\t\tsum += v\n\t}\n\tfmt.Println(sum)\n}",
"a": "20"
},
{
"q": "How can a buffered channel act as a semaphore?",
"w": "make(chan struct{}, N).",
"o": [
"Sending acquires a slot, receiving releases it; capacity is the limit",
"Closing it limits goroutines",
"It can't"
],
"a": 0
},
{
"q": "Which package provides errgroup?",
"w": "Cancels siblings on first error.",
"a": [
"golang.org/x/sync/errgroup",
"errgroup"
]
},
{
"q": "How do you get results back in input order from a pool?",
"w": "Order is otherwise completion order.",
"o": [
"Carry an index with each job and place results by it",
"Use more workers",
"Use an unbuffered results channel"
],
"a": 0
}
],
"exOut": "OATS:400 TEA:300 RICE:400 MILK:400 SOAP:400 BREAD:500 \nnever more than 2 at once: true"
},
{
"t": "Level project: a concurrent order-batch processor",
"m": 40,
"project": true,
"b": "<p>A store's end-of-day job prices 10,000 orders using an external tax service that's slow and sometimes fails. Build a processor that uses a worker pool, respects a deadline, and produces deterministic totals. Requirements:</p>\n<ul><li>Generate orders deterministically: order i has <code>items = 1 + i%5</code>, <code>unit = 199 + (i*73)%1800</code> cents, <code>zone = i%4</code>.</li><li><code>price(o Order) int</code>: subtotal, 10% off (half up) if ≥ $50.00, 7.25% tax (half up), plus <code>zone*150</code> delivery.</li><li>A pool of 8 workers reading batches of 500 order indexes from a jobs channel; each worker accumulates its own <code>Stats</code> (count, revenue, per-zone revenue, max) and sends it once at the end (no shared writes, no locks in the hot loop).</li><li>A context with a generous timeout (2 seconds); workers check <code>ctx.Done()</code> between batches.</li><li>Merge the per-worker stats, compare with a sequential computation, and print totals.</li></ul>\n<p>The demo must print:</p>\n<pre><code>orders 10000\nrevenue $358982.40\nzone 0 $84018.47\nzone 1 $87997.47\nzone 2 $91461.22\nzone 3 $95505.24\nlargest order $100.35\nconcurrent matches sequential: yes</code></pre>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Stats struct{ Count, Revenue int }\n\nfunc main() {\n\tjobs := make(chan [2]int)\n\tout := make(chan Stats)\n\tvar wg sync.WaitGroup\n\tfor range 3 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tvar s Stats\n\t\t\tfor b := range jobs {\n\t\t\t\tfor i := b[0]; i < b[1]; i++ {\n\t\t\t\t\ts.Count++\n\t\t\t\t\ts.Revenue += i\n\t\t\t\t}\n\t\t\t}\n\t\t\tout <- s\n\t\t}()\n\t}\n\tgo func() { wg.Wait(); close(out) }()\n\tgo func() {\n\t\tfor start := 0; start < 23; start += 5 {\n\t\t\tjobs <- [2]int{start, min(start+5, 23)}\n\t\t}\n\t\tclose(jobs)\n\t}()\n\tvar total Stats\n\tfor s := range out {\n\t\ttotal.Count += s.Count\n\t\ttotal.Revenue += s.Revenue\n\t}\n\tfmt.Println(total)\n}",
"task": "<p>Implement the processor in the starter so the output matches exactly.</p>",
"st": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"sync\"\n\t\"time\"\n)\n\ntype Order struct{ Items, Unit, Zone int }\n\ntype Stats struct {\n\tCount   int\n\tRevenue int\n\tByZone  [4]int\n\tMax     int\n}\n\nfunc main() {\n\n}",
"ck": "assert(/context\\.WithTimeout/.test(code) && /ctx\\.Done\\(\\)/.test(code), \"Use a timeout context and check ctx.Done() in workers.\");\nassert(/sync\\.WaitGroup/.test(code) && /for\\s+\\w+\\s*:=\\s*range\\s+jobs/.test(code), \"Use a WaitGroup and workers ranging over jobs.\");\nassert(!/sync\\.Mutex/.test(code), \"Avoid locks: each worker owns its Stats.\");\nassert(out.trim() === \"orders 10000\\nrevenue $358982.40\\nzone 0 $84018.47\\nzone 1 $87997.47\\nzone 2 $91461.22\\nzone 3 $95505.24\\nlargest order $100.35\\nconcurrent matches sequential: yes\", \"Check the report line by line.\");",
"h": "func (s *Stats) Merge(o Stats) { s.Count += o.Count; s.Revenue += o.Revenue; for z := range s.ByZone { s.ByZone[z] += o.ByZone[z] }; s.Max = max(s.Max, o.Max) }",
"s": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"sync\"\n\t\"time\"\n)\n\ntype Order struct{ Items, Unit, Zone int }\n\ntype Stats struct {\n\tCount   int\n\tRevenue int\n\tByZone  [4]int\n\tMax     int\n}\n\nfunc (s *Stats) Add(cents, zone int) {\n\ts.Count++\n\ts.Revenue += cents\n\ts.ByZone[zone] += cents\n\ts.Max = max(s.Max, cents)\n}\n\nfunc (s *Stats) Merge(o Stats) {\n\ts.Count += o.Count\n\ts.Revenue += o.Revenue\n\tfor z := range s.ByZone {\n\t\ts.ByZone[z] += o.ByZone[z]\n\t}\n\ts.Max = max(s.Max, o.Max)\n}\n\nfunc price(o Order) int {\n\tsub := o.Items * o.Unit\n\tif sub >= 5000 {\n\t\tsub -= (sub*10 + 50) / 100\n\t}\n\ttax := (sub*725 + 5000) / 10000\n\treturn sub + tax + o.Zone*150\n}\n\nfunc money(c int) string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\nfunc main() {\n\torders := make([]Order, 10000)\n\tfor i := range orders {\n\t\torders[i] = Order{1 + i%5, 199 + (i*73)%1800, i % 4}\n\t}\n\n\tvar seq Stats\n\tfor _, o := range orders {\n\t\tseq.Add(price(o), o.Zone)\n\t}\n\n\tctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)\n\tdefer cancel()\n\tconst batch = 500\n\tjobs := make(chan [2]int)\n\tpartials := make(chan Stats)\n\tvar wg sync.WaitGroup\n\tfor range 8 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tvar s Stats\n\t\t\tfor b := range jobs {\n\t\t\t\tselect {\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\tcontinue\n\t\t\t\tdefault:\n\t\t\t\t}\n\t\t\t\tfor i := b[0]; i < b[1]; i++ {\n\t\t\t\t\ts.Add(price(orders[i]), orders[i].Zone)\n\t\t\t\t}\n\t\t\t}\n\t\t\tpartials <- s\n\t\t}()\n\t}\n\tgo func() {\n\t\twg.Wait()\n\t\tclose(partials)\n\t}()\n\tgo func() {\n\t\tdefer close(jobs)\n\t\tfor start := 0; start < len(orders); start += batch {\n\t\t\tselect {\n\t\t\tcase jobs <- [2]int{start, min(start+batch, len(orders))}:\n\t\t\tcase <-ctx.Done():\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}()\n\tvar total Stats\n\tfor p := range partials {\n\t\ttotal.Merge(p)\n\t}\n\tif err := ctx.Err(); err != nil {\n\t\tfmt.Println(\"stopped early:\", err)\n\t}\n\tfmt.Println(\"orders\", total.Count)\n\tfmt.Println(\"revenue\", money(total.Revenue))\n\tfor z, r := range total.ByZone {\n\t\tfmt.Printf(\"zone %d %s\\n\", z, money(r))\n\t}\n\tfmt.Println(\"largest order\", money(total.Max))\n\tmatch := \"no\"\n\tif total == seq {\n\t\tmatch = \"yes\"\n\t}\n\tfmt.Println(\"concurrent matches sequential:\", match)\n}",
"deeper": "<p>These are the same numbers as the C++ course's parallel processor, computed by a completely different language and runtime: a nice cross-check that the pricing rules are implemented identically.</p>\n<p>Each worker sends exactly one Stats value when the jobs channel closes, so there are 8 channel sends in total instead of 10,000. Sums, counts and maxima don't depend on which worker processed which batch, so the merged result equals the sequential one: the property (an associative, commutative merge) that makes a computation easy to parallelise.</p>\n<p>Stats is comparable (ints and an array of ints), so <code>total == seq</code> compares every field. On your Mac, time both versions with <code>time.Since</code> and try 1, 2, 4 and 8 workers.</p>",
"terms": [
[
"batching",
"Handing out work in chunks to reduce coordination."
],
[
"map-reduce",
"Process parts independently, then combine results."
],
[
"deadline",
"A time after which work should stop."
]
],
"mistakes": [
"Locking shared totals for every order.",
"Workers that ignore cancellation.",
"Comparing outputs that depend on scheduling."
],
"recap": [
"Pool of workers ranging over batched jobs.",
"Per-worker stats, merged after.",
"Context checks between batches.",
"Verify against a sequential run."
],
"mac": "<p>On your Mac, run with <code>go run -race main.go</code> to confirm there are no races, then shorten the timeout to 1 millisecond and watch the \"stopped early\" path. Add <code>time.Since(start)</code> timings for the sequential and concurrent versions.</p>",
"qs": [
{
"q": "How many batches of 500 cover 10,000 orders?",
"w": "10000 / 500.",
"a": "20"
},
{
"q": "Why does each worker keep its own Stats?",
"w": "Merge once at the end.",
"o": [
"No shared writes in the hot loop, so no locks or contention",
"Stats can't be sent on channels otherwise",
"Workers can't see each other's variables"
],
"a": 0
},
{
"q": "Why is the merged total the same however batches are distributed?",
"w": "Associative, commutative merge.",
"o": [
"Sums, counts and maximums don't depend on order",
"The workers run in a fixed order",
"The channel sorts the batches"
],
"a": 0
},
{
"q": "What's the price of 5 items at $10.00 in zone 2?",
"w": "4500 + 326 tax + 300.",
"a": "5126"
},
{
"q": "Why does the feeder goroutine select on ctx.Done() while sending?",
"w": "Cancellation.",
"o": [
"So it stops handing out work once the deadline passes instead of blocking",
"Sends always need select",
"To speed up sending"
],
"a": 0
},
{
"q": "How many Stats values do the workers send in total?",
"w": "One per worker.",
"a": "8"
}
],
"exOut": "{23 253}"
}
],
"predict": [
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int, 2)\n\tch <- 1\n\tch <- 2\n\tfmt.Println(<-ch + <-ch*10)\n}",
"o": [
"21",
"12"
],
"a": "21",
"why": "1 + 2*10."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\ts := make([]int, 4)\n\tfor i := range 4 {\n\t\twg.Add(1)\n\t\tgo func() { defer wg.Done(); s[i] = i + 1 }()\n\t}\n\twg.Wait()\n\tfmt.Println(s)\n}",
"o": [
"[1 2 3 4]",
"[4 4 4 4]"
],
"a": "[1 2 3 4]",
"why": "Per-iteration variables."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdone := make(chan bool)\n\tgo func() {\n\t\tfmt.Print(\"work \")\n\t\tdone <- true\n\t}()\n\t<-done\n\tfmt.Println(\"done\")\n}",
"o": [
"work done",
"done work"
],
"a": "work done",
"why": "main waits for the signal."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int)\n\tclose(ch)\n\tv, ok := <-ch\n\tfmt.Println(v, ok)\n}",
"o": [
"0 false",
"panic"
],
"a": "0 false",
"why": "Receiving from a closed channel is fine."
},
{
"c": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tparent, cancel := context.WithCancel(context.Background())\n\tchild, cancelChild := context.WithCancel(parent)\n\tdefer cancelChild()\n\tcancel()\n\t<-child.Done()\n\tfmt.Println(child.Err())\n}",
"o": [
"context canceled",
"<nil>"
],
"a": "context canceled",
"why": "Cancellation propagates to children."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar n atomic.Int64\n\tn.Store(10)\n\told := n.Swap(3)\n\tfmt.Println(old, n.Load())\n}",
"o": [
"10 3",
"3 3"
],
"a": "10 3",
"why": "Swap returns the old value."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc gen(n int) <-chan int {\n\tch := make(chan int)\n\tgo func() {\n\t\tfor i := 0; i < n; i++ {\n\t\t\tch <- i\n\t\t}\n\t\tclose(ch)\n\t}()\n\treturn ch\n}\n\nfunc main() {\n\tsum := 0\n\tfor v := range gen(5) {\n\t\tsum += v\n\t}\n\tfmt.Println(sum)\n}",
"o": [
"10",
"15"
],
"a": "10",
"why": "0 + 1 + 2 + 3 + 4."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int, 1)\n\tselect {\n\tcase v := <-ch:\n\t\tfmt.Println(\"got\", v)\n\tdefault:\n\t\tfmt.Println(\"empty\")\n\t}\n}",
"o": [
"empty",
"got 0"
],
"a": "empty",
"why": "Nothing to receive."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar once sync.Once\n\tn := 0\n\tfor range 3 {\n\t\tonce.Do(func() { n++ })\n\t}\n\tfmt.Println(n)\n}",
"o": [
"1",
"3"
],
"a": "1",
"why": "Once runs a function exactly once."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tstart := time.Now()\n\ttime.Sleep(20 * time.Millisecond)\n\tfmt.Println(time.Since(start) >= 20*time.Millisecond)\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "Sleep waits at least that long."
}
],
"bugs": [
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Tally struct{ n int }\n\nfunc main() {\n\tvar t Tally\n\tvar wg sync.WaitGroup\n\tfor range 3 {\n\t\twg.Add(1)\n\t\tgo func(c Tally) {\n\t\t\tdefer wg.Done()\n\t\t\tc.n++\n\t\t}(t)\n\t}\n\twg.Wait()\n\tfmt.Println(t.n, \"deliveries counted\")\n}",
"o": "3 deliveries counted",
"tip": "Each goroutine receives a copy of t, so the increments never reach it. Count through shared, synchronised state (an atomic counter here).",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar n atomic.Int64\n\tvar wg sync.WaitGroup\n\tfor range 3 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tn.Add(1)\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println(n.Load(), \"deliveries counted\")\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int, 3)\n\tgo func() {\n\t\tfor i := 1; i <= 3; i++ {\n\t\t\tch <- i\n\t\t}\n\t\tclose(ch)\n\t}()\n\tsum := 0\n\tfor i := 0; i < 2; i++ {\n\t\tsum += <-ch\n\t}\n\tfmt.Println(sum)\n}",
"o": "6",
"tip": "The loop receives only two values. Range over the channel to receive everything until it's closed.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int, 3)\n\tgo func() {\n\t\tfor i := 1; i <= 3; i++ {\n\t\t\tch <- i\n\t\t}\n\t\tclose(ch)\n\t}()\n\tsum := 0\n\tfor v := range ch {\n\t\tsum += v\n\t}\n\tfmt.Println(sum)\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Counter struct {\n\tmu sync.Mutex\n\tn  int\n}\n\nfunc (c Counter) Inc() {\n\tc.mu.Lock()\n\tdefer c.mu.Unlock()\n\tc.n++\n}\n\nfunc main() {\n\tvar c Counter\n\tc.Inc()\n\tc.Inc()\n\tfmt.Println(c.n)\n}",
"o": "2",
"tip": "The value receiver copies the Counter (and its mutex), so increments are lost. Use a pointer receiver.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\ntype Counter struct {\n\tmu sync.Mutex\n\tn  int\n}\n\nfunc (c *Counter) Inc() {\n\tc.mu.Lock()\n\tdefer c.mu.Unlock()\n\tc.n++\n}\n\nfunc main() {\n\tvar c Counter\n\tc.Inc()\n\tc.Inc()\n\tfmt.Println(c.n)\n}"
},
{
"c": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc work(ctx context.Context) string {\n\ttime.Sleep(50 * time.Millisecond)\n\treturn \"finished\"\n}\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 10*time.Millisecond)\n\tdefer cancel()\n\tfmt.Println(work(ctx))\n}",
"o": "context deadline exceeded",
"tip": "work ignores ctx, so it runs past the deadline. Select on ctx.Done() and return ctx.Err().",
"fix": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc work(ctx context.Context) string {\n\tselect {\n\tcase <-time.After(50 * time.Millisecond):\n\t\treturn \"finished\"\n\tcase <-ctx.Done():\n\t\treturn ctx.Err().Error()\n\t}\n}\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 10*time.Millisecond)\n\tdefer cancel()\n\tfmt.Println(work(ctx))\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tresult := make(chan string, 1)\n\tgo func() {\n\t\ttime.Sleep(10 * time.Millisecond)\n\t\tresult <- \"price 1299\"\n\t}()\n\tselect {\n\tcase r := <-result:\n\t\tfmt.Println(r)\n\tcase <-time.After(1 * time.Millisecond):\n\t\tfmt.Println(\"timeout\")\n\t}\n}",
"o": "price 1299",
"tip": "The 1 ms timeout fires before the 10 ms lookup. Give the service a realistic deadline.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tresult := make(chan string, 1)\n\tgo func() {\n\t\ttime.Sleep(10 * time.Millisecond)\n\t\tresult <- \"price 1299\"\n\t}()\n\tselect {\n\tcase r := <-result:\n\t\tfmt.Println(r)\n\tcase <-time.After(500 * time.Millisecond):\n\t\tfmt.Println(\"timeout\")\n\t}\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tjobs := make(chan int)\n\tresults := make(chan int, 10)\n\tvar wg sync.WaitGroup\n\tfor range 2 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor j := range jobs {\n\t\t\t\tresults <- j * j\n\t\t\t}\n\t\t}()\n\t}\n\tfor i := 1; i <= 3; i++ {\n\t\tjobs <- i\n\t}\n\tclose(jobs)\n\twg.Wait()\n\tsum := 0\n\tfor range 2 {\n\t\tsum += <-results\n\t}\n\tfmt.Println(sum)\n}",
"o": "14",
"tip": "Only two results are read though three jobs ran. Close results after Wait and range over it.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tjobs := make(chan int)\n\tresults := make(chan int, 10)\n\tvar wg sync.WaitGroup\n\tfor range 2 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor j := range jobs {\n\t\t\t\tresults <- j * j\n\t\t\t}\n\t\t}()\n\t}\n\tfor i := 1; i <= 3; i++ {\n\t\tjobs <- i\n\t}\n\tclose(jobs)\n\twg.Wait()\n\tclose(results)\n\tsum := 0\n\tfor r := range results {\n\t\tsum += r\n\t}\n\tfmt.Println(sum)\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar processed atomic.Int64\n\tvar wg sync.WaitGroup\n\tfor range 4 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor range 250 {\n\t\t\t\tprocessed.Add(1)\n\t\t\t}\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println(processed.Load() * 4)\n}",
"o": "1000",
"tip": "Each goroutine's work is already counted in the shared total; multiplying by the worker count quadruples it. Print the total itself.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar processed atomic.Int64\n\tvar wg sync.WaitGroup\n\tfor range 4 {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor range 250 {\n\t\t\t\tprocessed.Add(1)\n\t\t\t}\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Println(processed.Load())\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsem := make(chan struct{}, 2)\n\tdone := 0\n\tfor i := 0; i < 3; i++ {\n\t\tsem <- struct{}{}\n\t\tdone++\n\t}\n\tfmt.Println(done, \"jobs done\")\n}",
"o": "3 jobs done",
"tip": "Nothing ever releases a slot, so the third send blocks forever on the full semaphore (deadlock). Receive from sem when each job finishes.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsem := make(chan struct{}, 2)\n\tdone := 0\n\tfor i := 0; i < 3; i++ {\n\t\tsem <- struct{}{}\n\t\tdone++\n\t\t<-sem\n\t}\n\tfmt.Println(done, \"jobs done\")\n}"
}
]
});
