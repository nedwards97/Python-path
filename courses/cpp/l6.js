/* generated from course-src/cpp/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Concurrency and performance",
"blurb": "Doing several things at once safely and making code fast: std::chrono, threads and jthread, data races and mutexes, condition variables, atomics, futures and async, and performance fundamentals (caches, allocation, compile-time work, measuring), ending with a parallel order-batch processor.",
"lessons": [
{
"t": "Time with chrono",
"m": 12,
"b": "<p><code>&lt;chrono&gt;</code> gives type-safe time. A <strong>duration</strong> carries its unit in its type, so you can't accidentally add seconds to milliseconds wrongly:</p>\n<pre><code>using namespace std::chrono_literals;\nauto prep = 90s;                    // std::chrono::seconds\nauto drive = 12min + 30s;           // converts automatically to seconds\nauto total = prep + drive;          // 930s\nstd::chrono::duration_cast&lt;std::chrono::minutes&gt;(total).count();   // 15 (truncates)</code></pre>\n<ul><li>Clocks: <code>steady_clock</code> (never jumps; use it to measure elapsed time), <code>system_clock</code> (wall-clock time, can be adjusted).</li><li>A <strong>time_point</strong> is a clock reading; subtracting two gives a duration.</li><li>Conversions that lose precision (seconds → minutes) need <code>duration_cast</code>; lossless ones (minutes → seconds) are implicit.</li><li>C++20 adds calendar types (<code>year_month_day</code>) and time zones, and <code>std::format</code> understands durations: <code>std::format(\"{}\", 930s)</code> prints <code>930s</code>.</li></ul>",
"ex": "#include <iostream>\n#include <chrono>\n#include <format>\n\nusing namespace std::chrono_literals;\n\nint main() {\n    auto prep = 90s;\n    auto drive = 12min + 30s;\n    auto total = prep + drive;\n    std::cout << total.count() << \" seconds\\n\";\n    auto mins = std::chrono::duration_cast<std::chrono::minutes>(total);\n    auto rest = total - mins;\n    std::cout << mins.count() << \" min \" << rest.count() << \" s\\n\";\n    std::chrono::milliseconds ms = 2s;\n    std::cout << ms.count() << \" ms\\n\";\n    std::cout << std::format(\"{} and {}\\n\", 45min, 250ms);\n\n    std::chrono::year_month_day d{std::chrono::year{2026}, std::chrono::month{11}, std::chrono::day{29}};\n    auto next_week = std::chrono::sys_days{d} + std::chrono::days{7};\n    std::cout << std::chrono::year_month_day{next_week} << \"\\n\";\n\n    auto start = std::chrono::steady_clock::now();\n    long sum = 0;\n    for (int i = 0; i < 1000; i++) sum += i;\n    auto elapsed = std::chrono::steady_clock::now() - start;\n    std::cout << \"sum \" << sum << \", measured \" << (elapsed >= 0ns ? \"ok\" : \"?\") << \"\\n\";\n}",
"task": "<p>A delivery shift: legs of <code>{18min, 7min + 45s, 22min + 30s, 9min + 15s}</code>, plus 4 minutes of waiting at each of the 4 stops. Compute the total as a duration, print it as <code>total 73min 30s</code> (whole minutes with <code>duration_cast</code>, then the remaining seconds), the average leg in seconds (<code>avg leg 862s</code>), and whether it fits in a 70-minute window (<code>fits 70min? no</code>). Use chrono literals, not raw integers for the times.</p>",
"st": "#include <iostream>\n#include <chrono>\n#include <vector>\n\nusing namespace std::chrono_literals;\n\nint main() {\n\n}",
"ck": "assert(/\\d+min/.test(code) && /duration_cast/.test(code), \"Use chrono literals and duration_cast.\");\nassert(out.trim() === \"total 73min 30s\\navg leg 862s\\nfits 70min? no\", \"Check the three lines.\");",
"h": "std::chrono::seconds total = 0s; for (auto leg : legs) total += leg; total += 4 * 4min;",
"s": "#include <iostream>\n#include <chrono>\n#include <vector>\n\nusing namespace std::chrono_literals;\n\nint main() {\n    std::vector<std::chrono::seconds> legs{18min, 7min + 45s, 22min + 30s, 9min + 15s};\n    std::chrono::seconds driving = 0s;\n    for (auto leg : legs) driving += leg;\n    std::chrono::seconds total = driving + 4 * 4min;\n    auto mins = std::chrono::duration_cast<std::chrono::minutes>(total);\n    std::cout << \"total \" << mins.count() << \"min \" << (total - mins).count() << \"s\\n\";\n    auto avg = driving / static_cast<long>(legs.size());\n    std::cout << \"avg leg \" << avg.count() << \"s\\n\";\n    std::cout << \"fits 70min? \" << (total <= 70min ? \"yes\" : \"no\") << \"\\n\";\n}",
"deeper": "<p>Driving is 57 min 30 s (3450 s), so the average leg is 862 s (integer division of 3450 by 4 truncates 862.5). Waiting adds 16 minutes.</p>\n<p>Durations are just a count plus a compile-time ratio (<code>std::ratio&lt;60&gt;</code> for minutes). All the unit conversion happens at compile time, so chrono code is as fast as raw integers while preventing a whole class of unit bugs, the kind that destroyed NASA's Mars Climate Orbiter.</p>\n<p>Never measure elapsed time with <code>system_clock</code>: the wall clock can jump (NTP adjustments, daylight saving in local time), giving negative or huge intervals.</p>",
"terms": [
[
"duration",
"A span of time with its unit in its type."
],
[
"time_point",
"A reading of a specific clock."
],
[
"steady_clock",
"A monotonic clock for measuring intervals."
],
[
"duration_cast",
"An explicit, possibly truncating, unit conversion."
]
],
"mistakes": [
"Raw integers for times (unit confusion).",
"system_clock for benchmarks.",
"Forgetting duration_cast truncates."
],
"recap": [
"90s, 12min, 250ms literals.",
"Units convert safely; lossy needs duration_cast.",
"steady_clock for elapsed time.",
"Calendar types in C++20."
],
"qs": [
{
"q": "What's printed?",
"w": "120 + 15.",
"p": 1,
"c": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    std::chrono::seconds s = 2min + 15s;\n    std::cout << s.count() << \"\\n\";\n}",
"a": "135"
},
{
"q": "Which clock should you use to measure how long code takes?",
"w": "It never goes backwards.",
"o": [
"steady_clock",
"system_clock",
"high_resolution_clock always"
],
"a": 0
},
{
"q": "What's printed?",
"w": "duration_cast truncates.",
"p": 1,
"c": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    auto m = std::chrono::duration_cast<std::chrono::minutes>(179s);\n    std::cout << m.count() << \"\\n\";\n}",
"a": "2"
},
{
"q": "Which conversion compiles without duration_cast?",
"w": "Lossless conversions are implicit.",
"o": [
"minutes to seconds",
"seconds to minutes",
"milliseconds to seconds"
],
"a": 0
},
{
"q": "What do you get by subtracting two time_points?",
"w": "Elapsed time.",
"a": [
"a duration",
"duration"
]
},
{
"q": "Does chrono unit conversion cost anything at run time beyond a multiply or divide?",
"w": "Ratios live in the type.",
"o": [
"No, the units are resolved at compile time",
"Yes, a lookup table per conversion"
],
"a": 0
}
],
"exOut": "840 seconds\n14 min 0 s\n2000 ms\n45min and 250ms\n2026-12-06\nsum 499500, measured ok"
},
{
"t": "Threads and jthread",
"m": 14,
"b": "<p>A <strong>thread</strong> runs a function concurrently with the rest of the program. C++20's <code>std::jthread</code> joins automatically when destroyed (RAII again); the older <code>std::thread</code> must be joined or detached manually or the program terminates.</p>\n<pre><code>std::vector&lt;long&gt; partial(4);\n{\n    std::vector&lt;std::jthread&gt; workers;\n    for (int t = 0; t &lt; 4; t++)\n        workers.emplace_back([&amp;partial, t, &amp;data] { partial[t] = sum_slice(data, t, 4); });\n}   // all four joined here\nlong total = std::accumulate(partial.begin(), partial.end(), 0L);</code></pre>\n<ul><li>Each thread writing to its <em>own</em> element (or variable) needs no locking; shared writes do (next lesson).</li><li>Arguments are copied into the thread; use <code>std::ref</code> or a lambda capture for references, and make sure the referenced objects outlive the thread.</li><li><code>std::thread::hardware_concurrency()</code> suggests how many threads the machine runs in parallel.</li><li><code>jthread</code> also supports cooperative cancellation: the function can take a <code>std::stop_token</code> and check <code>stop_requested()</code>.</li><li>Output from several threads interleaves unpredictably; collect results and print from one thread.</li></ul>",
"ex": "#include <iostream>\n#include <thread>\n#include <vector>\n#include <numeric>\n#include <chrono>\n\nlong sum_slice(const std::vector<int>& data, std::size_t part, std::size_t parts) {\n    std::size_t n = data.size(), begin = n * part / parts, end = n * (part + 1) / parts;\n    return std::accumulate(data.begin() + begin, data.begin() + end, 0L);\n}\n\nint main() {\n    std::vector<int> data(1000);\n    std::iota(data.begin(), data.end(), 1);\n    std::vector<long> partial(4);\n    {\n        std::vector<std::jthread> workers;\n        for (std::size_t t = 0; t < 4; t++)\n            workers.emplace_back([&partial, &data, t] { partial[t] = sum_slice(data, t, 4); });\n    }\n    for (long p : partial) std::cout << p << \" \";\n    std::cout << \"= \" << std::accumulate(partial.begin(), partial.end(), 0L) << \"\\n\";\n\n    std::jthread ticker([](std::stop_token st) {\n        int ticks = 0;\n        while (!st.stop_requested()) {\n            std::this_thread::sleep_for(std::chrono::milliseconds(1));\n            ++ticks;\n        }\n    });\n    std::this_thread::sleep_for(std::chrono::milliseconds(10));\n    ticker.request_stop();\n    ticker.join();\n    std::cout << \"ticker stopped\\n\";\n}",
"task": "<p>Split the work of scoring 12 stores across 3 <code>std::jthread</code>s. Each thread handles stores <code>t, t+3, t+6, t+9</code> (striped) and writes each store's score, <code>sales[i] * 2 - returns[i]</code>, into <code>scores[i]</code> (each index is written by exactly one thread, so no lock is needed). After the threads finish (end their scope), print the scores on one line and then <code>best store 7 (score 61)</code> (1-based).</p>",
"st": "#include <iostream>\n#include <thread>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> sales{20, 15, 31, 18, 22, 27, 33, 12, 25, 19, 30, 16};\n    std::vector<int> returns{3, 1, 4, 0, 2, 5, 5, 1, 3, 2, 6, 0};\n    std::vector<int> scores(sales.size());\n\n}",
"ck": "assert(/std::jthread/.test(code), \"Use std::jthread.\");\nassert(out.trim() === \"37 29 58 36 42 49 61 23 47 36 54 32\\nbest store 7 (score 61)\", \"Check both lines.\");",
"h": "for (int t = 0; t < 3; t++) workers.emplace_back([&, t] { for (std::size_t i = t; i < sales.size(); i += 3) scores[i] = sales[i] * 2 - returns[i]; });",
"s": "#include <iostream>\n#include <thread>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> sales{20, 15, 31, 18, 22, 27, 33, 12, 25, 19, 30, 16};\n    std::vector<int> returns{3, 1, 4, 0, 2, 5, 5, 1, 3, 2, 6, 0};\n    std::vector<int> scores(sales.size());\n    {\n        std::vector<std::jthread> workers;\n        for (std::size_t t = 0; t < 3; t++) {\n            workers.emplace_back([&sales, &returns, &scores, t] {\n                for (std::size_t i = t; i < sales.size(); i += 3) scores[i] = sales[i] * 2 - returns[i];\n            });\n        }\n    }\n    for (std::size_t i = 0; i < scores.size(); i++) std::cout << (i ? \" \" : \"\") << scores[i];\n    std::cout << \"\\n\";\n    auto best = std::ranges::max_element(scores);\n    std::cout << \"best store \" << (best - scores.begin()) + 1 << \" (score \" << *best << \")\\n\";\n}",
"deeper": "<p>Different elements of a vector are different memory locations, so threads writing different indices don't race. (They may still slow each other down if neighbouring elements share a cache line: \"false sharing\", covered in the performance lesson.)</p>\n<p>The inner scope is the synchronisation point: leaving it destroys the jthreads, which joins them, so every write is complete and visible before printing. With <code>std::thread</code> you'd write <code>for (auto&amp; w : workers) w.join();</code>.</p>\n<p>Creating a thread costs microseconds; for many small tasks, use a pool of long-lived threads, or a library like Intel TBB, or the parallel algorithms (<code>std::execution::par</code>).</p>",
"terms": [
[
"thread",
"An independent flow of execution in the same process."
],
[
"jthread",
"A C++20 thread that joins on destruction and supports stop tokens."
],
[
"join",
"Waiting for a thread to finish."
],
[
"stop_token",
"A cooperative cancellation signal."
]
],
"mistakes": [
"Destroying a joinable std::thread (std::terminate).",
"Threads referencing locals that go out of scope.",
"Printing from many threads and expecting order."
],
"recap": [
"std::jthread runs a callable and joins automatically.",
"Separate data per thread needs no lock.",
"Join before reading results.",
"stop_token for cancellation."
],
"qs": [
{
"q": "What happens if a joinable std::thread is destroyed without join or detach?",
"w": "jthread fixes this.",
"o": [
"std::terminate is called",
"It joins automatically",
"It detaches silently"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Joined at scope end; separate variables.",
"p": 1,
"c": "#include <iostream>\n#include <thread>\nint main() {\n    int a = 0, b = 0;\n    {\n        std::jthread t1([&a] { a = 5; });\n        std::jthread t2([&b] { b = 7; });\n    }\n    std::cout << a + b << \"\\n\";\n}",
"a": "12"
},
{
"q": "Do two threads writing different elements of the same vector race?",
"w": "But watch for false sharing.",
"o": [
"No, they're different memory locations",
"Yes, always"
],
"a": 0
},
{
"q": "Which function reports how many threads the hardware can run in parallel?",
"w": "A hint, possibly 0.",
"a": [
"hardware_concurrency",
"std::thread::hardware_concurrency"
]
},
{
"q": "What's printed?",
"w": "0 + 1 + 4.",
"p": 1,
"c": "#include <iostream>\n#include <thread>\n#include <vector>\nint main() {\n    std::vector<int> v(3);\n    {\n        std::vector<std::jthread> ts;\n        for (int i = 0; i < 3; i++) ts.emplace_back([&v, i] { v[i] = i * i; });\n    }\n    std::cout << v[0] + v[1] + v[2] << \"\\n\";\n}",
"a": "5"
},
{
"q": "How does a jthread's function learn it should stop?",
"w": "Cooperative cancellation.",
"o": [
"By checking a std::stop_token",
"An exception is thrown into it",
"The thread is killed"
],
"a": 0
}
],
"exOut": "31375 93875 156375 218875 = 500500\nticker stopped"
},
{
"t": "Data races and mutexes",
"m": 14,
"b": "<p>A <strong>data race</strong> is two threads accessing the same memory at the same time, at least one writing, without synchronisation. It's undefined behaviour: lost updates, torn values, or \"impossible\" results. <code>count++</code> is read, add, write; two threads can both read 5 and both write 6.</p>\n<p>A <strong>mutex</strong> (mutual exclusion) lets one thread at a time into a critical section. Always lock through RAII:</p>\n<pre><code>std::mutex m;\n{\n    std::lock_guard lock(m);       // locks; unlocks at the closing brace, even on exceptions\n    balance += amount;\n}\nstd::scoped_lock both(m1, m2);     // locks several mutexes without deadlock</code></pre>\n<ul><li>Keep critical sections short; don't do I/O or call unknown code while holding a lock.</li><li><strong>Deadlock</strong>: thread A holds m1 and waits for m2 while B holds m2 and waits for m1. Avoid it by locking in a consistent order, or with <code>std::scoped_lock</code> for several at once.</li><li><code>std::unique_lock</code> is a movable lock that can unlock early (needed with condition variables); <code>std::shared_mutex</code> allows many readers or one writer.</li><li>Tools: compile with <code>-fsanitize=thread</code> (ThreadSanitizer) to detect races.</li></ul>",
"ex": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <vector>\n#include <map>\n#include <string>\n\nclass TipJar {\npublic:\n    void add(const std::string& driver, long cents) {\n        std::lock_guard lock(m_);\n        totals_[driver] += cents;\n        ++count_;\n    }\n    long total() const {\n        std::lock_guard lock(m_);\n        long t = 0;\n        for (const auto& [d, c] : totals_) t += c;\n        return t;\n    }\n    int count() const { std::lock_guard lock(m_); return count_; }\nprivate:\n    mutable std::mutex m_;\n    std::map<std::string, long> totals_;\n    int count_ = 0;\n};\n\nint main() {\n    TipJar jar;\n    {\n        std::vector<std::jthread> ts;\n        for (int t = 0; t < 4; t++)\n            ts.emplace_back([&jar, t] {\n                for (int i = 0; i < 1000; i++) jar.add(t % 2 ? \"Ana\" : \"Ben\", 5);\n            });\n    }\n    std::cout << jar.count() << \" tips, total \" << jar.total() << \"\\n\";\n}",
"task": "<p>Make <code>Inventory</code> thread-safe with a <code>mutable std::mutex</code> and <code>std::lock_guard</code>: <code>void receive(const std::string&amp; sku, int qty)</code>, <code>bool take(const std::string&amp; sku, int qty)</code> (only if enough stock, all under one lock so check-then-act is atomic), and <code>int on_hand(const std::string&amp; sku) const</code>. Run 4 threads: two each receive 500 units of \"oats\" one at a time; two each try to take 1 unit 400 times. Print <code>oats 200, taken 800</code> (count successful takes with an <code>int</code> per thread, summed after joining).</p>",
"st": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <map>\n#include <string>\n#include <vector>\n\nint main() {\n\n}",
"ck": "assert(/std::mutex/.test(code) && /lock_guard/.test(code), \"Use std::mutex with std::lock_guard.\");\nassert(/bool\\s+take\\s*\\(/.test(code), \"Write bool take(sku, qty).\");\nassert(out.trim() === \"oats 200, taken 800\", \"Print oats 200, taken 800.\");",
"h": "bool take(const std::string& sku, int qty) { std::lock_guard lock(m_); auto& n = stock_[sku]; if (n < qty) return false; n -= qty; return true; }",
"s": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <map>\n#include <string>\n#include <vector>\n\nclass Inventory {\npublic:\n    void receive(const std::string& sku, int qty) {\n        std::lock_guard lock(m_);\n        stock_[sku] += qty;\n    }\n    bool take(const std::string& sku, int qty) {\n        std::lock_guard lock(m_);\n        int& n = stock_[sku];\n        if (n < qty) return false;\n        n -= qty;\n        return true;\n    }\n    int on_hand(const std::string& sku) const {\n        std::lock_guard lock(m_);\n        auto it = stock_.find(sku);\n        return it == stock_.end() ? 0 : it->second;\n    }\nprivate:\n    mutable std::mutex m_;\n    std::map<std::string, int> stock_;\n};\n\nint main() {\n    Inventory inv;\n    inv.receive(\"oats\", 0);\n    std::vector<int> taken(2, 0);\n    {\n        std::vector<std::jthread> ts;\n        for (int r = 0; r < 2; r++)\n            ts.emplace_back([&inv] { for (int i = 0; i < 500; i++) inv.receive(\"oats\", 1); });\n        for (int c = 0; c < 2; c++)\n            ts.emplace_back([&inv, &taken, c] {\n                for (int i = 0; i < 400; i++) {\n                    while (!inv.take(\"oats\", 1)) std::this_thread::yield();\n                    taken[c]++;\n                }\n            });\n    }\n    std::cout << \"oats \" << inv.on_hand(\"oats\") << \", taken \" << taken[0] + taken[1] << \"\\n\";\n}",
"deeper": "<p>The takers retry with <code>yield</code> when stock is temporarily empty (a receiver may not have run yet), so all 800 takes eventually succeed and 1000 − 800 = 200 remain, deterministically. A condition variable (next lesson) is the efficient way to wait instead of spinning.</p>\n<p>Check-then-act must be one critical section. If <code>take</code> called <code>on_hand()</code> and then subtracted under a separate lock, two threads could both see 1 in stock and both take it.</p>\n<p><code>mutable</code> on the mutex lets const methods lock it: locking doesn't change the object's logical state.</p>",
"terms": [
[
"data race",
"Unsynchronised concurrent access with at least one write; undefined behaviour."
],
[
"mutex",
"A lock allowing one thread at a time into a critical section."
],
[
"critical section",
"Code that must not run concurrently."
],
[
"deadlock",
"Threads waiting on each other forever."
],
[
"lock_guard",
"RAII lock for one mutex."
]
],
"mistakes": [
"Locking and unlocking manually (missed unlock on exceptions).",
"Check-then-act split across separate locks.",
"Inconsistent lock order (deadlock)."
],
"recap": [
"Shared writes need synchronisation.",
"std::lock_guard / std::scoped_lock.",
"Short critical sections.",
"ThreadSanitizer finds races."
],
"qs": [
{
"q": "Why is count++ from two threads a race?",
"w": "Lost updates.",
"o": [
"It's a read, an add and a write that can interleave",
"++ is not allowed on shared variables",
"It's always atomic"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Locked: no lost updates.",
"p": 1,
"c": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <vector>\nint main() {\n    int count = 0;\n    std::mutex m;\n    {\n        std::vector<std::jthread> ts;\n        for (int t = 0; t < 4; t++)\n            ts.emplace_back([&] { for (int i = 0; i < 250; i++) { std::lock_guard g(m); ++count; } });\n    }\n    std::cout << count << \"\\n\";\n}",
"a": "1000"
},
{
"q": "Which lock type acquires several mutexes without deadlock?",
"w": "It uses a deadlock-avoidance algorithm.",
"o": [
"std::scoped_lock",
"std::lock_guard",
"std::unique_lock only"
],
"a": 0
},
{
"q": "Why is the mutex in a class often declared mutable?",
"w": "Locking isn't a logical change.",
"o": [
"So const member functions can lock it",
"So it can be copied",
"Mutexes require it"
],
"a": 0
},
{
"q": "What compiler flag enables ThreadSanitizer in GCC and Clang?",
"w": "Detects races at run time.",
"a": "-fsanitize=thread"
},
{
"q": "What's a deadlock?",
"w": "Consistent lock order avoids it.",
"o": [
"Threads each waiting for a lock another holds, forever",
"A thread that crashed",
"A lock released twice"
],
"a": 0
}
],
"exOut": "4000 tips, total 20000"
},
{
"t": "Condition variables",
"m": 14,
"b": "<p>A <strong>condition variable</strong> lets threads sleep until something changes, instead of spinning. The classic use is a producer/consumer queue:</p>\n<pre><code>std::mutex m;\nstd::condition_variable cv;\nstd::queue&lt;Order&gt; q;\nbool done = false;\n\n// producer\n{ std::lock_guard lock(m); q.push(order); }\ncv.notify_one();\n\n// consumer\nstd::unique_lock lock(m);\ncv.wait(lock, [&amp;] { return !q.empty() || done; });   // sleeps; re-checks the predicate on wake</code></pre>\n<ul><li>Always wait with a <strong>predicate</strong>: wake-ups can be spurious, and the predicate re-checks the real condition.</li><li><code>wait</code> needs a <code>std::unique_lock</code> because it unlocks while sleeping and relocks on waking.</li><li>Change the shared state under the lock, then notify (<code>notify_one</code> for one waiter, <code>notify_all</code> for all, e.g. at shutdown).</li><li>A \"done\" flag lets consumers exit cleanly when production ends.</li></ul>",
"ex": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <condition_variable>\n#include <queue>\n#include <vector>\n#include <optional>\n\ntemplate <typename T>\nclass BlockingQueue {\npublic:\n    void push(T v) {\n        { std::lock_guard lock(m_); q_.push(std::move(v)); }\n        cv_.notify_one();\n    }\n    void close() {\n        { std::lock_guard lock(m_); closed_ = true; }\n        cv_.notify_all();\n    }\n    std::optional<T> pop() {\n        std::unique_lock lock(m_);\n        cv_.wait(lock, [this] { return !q_.empty() || closed_; });\n        if (q_.empty()) return std::nullopt;\n        T v = std::move(q_.front());\n        q_.pop();\n        return v;\n    }\nprivate:\n    std::mutex m_;\n    std::condition_variable cv_;\n    std::queue<T> q_;\n    bool closed_ = false;\n};\n\nint main() {\n    BlockingQueue<int> orders;\n    std::vector<long> handled(2, 0);\n    {\n        std::vector<std::jthread> workers;\n        for (int w = 0; w < 2; w++)\n            workers.emplace_back([&orders, &handled, w] {\n                while (auto o = orders.pop()) handled[w] += *o;\n            });\n        for (int id = 1; id <= 100; id++) orders.push(id);\n        orders.close();\n    }\n    std::cout << \"handled total \" << handled[0] + handled[1] << \"\\n\";\n}",
"task": "<p>Write a <code>BoundedQueue&lt;T&gt;</code> with capacity: <code>push</code> waits while full, <code>pop</code> waits while empty (two condition variables, <code>not_full_</code> and <code>not_empty_</code>, each waited on with a predicate), and <code>close()</code> so <code>pop</code> returns <code>std::nullopt</code> once closed and drained. One producer pushes order amounts 1..50 into a queue of capacity 4; three consumers sum what they pop into their own slots. Print <code>sum 1275, count 50</code>.</p>",
"st": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <condition_variable>\n#include <queue>\n#include <optional>\n#include <vector>\n\nint main() {\n\n}",
"ck": "assert(/condition_variable\\s+not_full_/.test(code) && /condition_variable\\s+not_empty_/.test(code), \"Use two condition variables named not_full_ and not_empty_.\");\nassert(/\\.wait\\s*\\(\\s*\\w+\\s*,/.test(code), \"Wait with a predicate.\");\nassert(out.trim() === \"sum 1275, count 50\", \"Print sum 1275, count 50.\");",
"h": "void push(T v) { std::unique_lock lock(m_); not_full_.wait(lock, [this] { return q_.size() < cap_; }); q_.push(std::move(v)); lock.unlock(); not_empty_.notify_one(); }",
"s": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <condition_variable>\n#include <queue>\n#include <optional>\n#include <vector>\n\ntemplate <typename T>\nclass BoundedQueue {\npublic:\n    explicit BoundedQueue(std::size_t cap) : cap_(cap) {}\n    void push(T v) {\n        std::unique_lock lock(m_);\n        not_full_.wait(lock, [this] { return q_.size() < cap_; });\n        q_.push(std::move(v));\n        lock.unlock();\n        not_empty_.notify_one();\n    }\n    std::optional<T> pop() {\n        std::unique_lock lock(m_);\n        not_empty_.wait(lock, [this] { return !q_.empty() || closed_; });\n        if (q_.empty()) return std::nullopt;\n        T v = std::move(q_.front());\n        q_.pop();\n        lock.unlock();\n        not_full_.notify_one();\n        return v;\n    }\n    void close() {\n        { std::lock_guard lock(m_); closed_ = true; }\n        not_empty_.notify_all();\n    }\nprivate:\n    std::size_t cap_;\n    std::mutex m_;\n    std::condition_variable not_full_;\n    std::condition_variable not_empty_;\n    std::queue<T> q_;\n    bool closed_ = false;\n};\n\nint main() {\n    BoundedQueue<int> q(4);\n    std::vector<long> sums(3, 0);\n    std::vector<int> counts(3, 0);\n    {\n        std::vector<std::jthread> consumers;\n        for (int c = 0; c < 3; c++)\n            consumers.emplace_back([&q, &sums, &counts, c] {\n                while (auto v = q.pop()) { sums[c] += *v; counts[c]++; }\n            });\n        std::jthread producer([&q] {\n            for (int i = 1; i <= 50; i++) q.push(i);\n            q.close();\n        });\n    }\n    std::cout << \"sum \" << sums[0] + sums[1] + sums[2] << \", count \" << counts[0] + counts[1] + counts[2] << \"\\n\";\n}",
"deeper": "<p>How the 50 orders split among the three consumers varies run to run; only the totals are deterministic, which is why the program prints totals. Designing output that doesn't depend on scheduling is a core skill for testing concurrent code.</p>\n<p>Unlocking before notifying avoids waking a thread only for it to block immediately on the still-held mutex. Both orders are correct.</p>\n<p>The producer jthread is declared after the consumers, so it's destroyed (joined) first; then the consumers drain the queue, see it closed, and return, and their jthreads join. Destruction order is reverse declaration order.</p>",
"terms": [
[
"condition variable",
"A primitive for sleeping until notified that a condition may hold."
],
[
"spurious wake-up",
"Waking without a notification; the predicate guards against it."
],
[
"producer/consumer",
"Threads handing work through a shared queue."
],
[
"backpressure",
"A full bounded queue slowing the producer down."
]
],
"mistakes": [
"Waiting without a predicate.",
"Changing the condition without holding the mutex.",
"Forgetting to notify, or to close, so consumers hang."
],
"recap": [
"cv.wait(lock, predicate).",
"unique_lock for waiting.",
"Change state under the lock, then notify.",
"A close flag for clean shutdown."
],
"qs": [
{
"q": "Why must cv.wait take a std::unique_lock rather than a lock_guard?",
"w": "lock_guard can't unlock early.",
"o": [
"It unlocks while sleeping and relocks on waking",
"lock_guard is deprecated",
"unique_lock is faster"
],
"a": 0
},
{
"q": "Why always wait with a predicate?",
"w": "The predicate re-checks reality.",
"o": [
"Wake-ups can be spurious or for a condition already consumed",
"Without one wait never returns",
"It's required syntax"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Waits until ready.",
"p": 1,
"c": "#include <iostream>\n#include <thread>\n#include <mutex>\n#include <condition_variable>\nint main() {\n    std::mutex m;\n    std::condition_variable cv;\n    bool ready = false;\n    int value = 0;\n    std::jthread t([&] { { std::lock_guard g(m); value = 42; ready = true; } cv.notify_one(); });\n    std::unique_lock lock(m);\n    cv.wait(lock, [&] { return ready; });\n    std::cout << value << \"\\n\";\n}",
"a": "42"
},
{
"q": "Which call wakes every waiting thread?",
"w": "Used at shutdown.",
"a": [
"notify_all",
"cv.notify_all"
]
},
{
"q": "What does a bounded queue give you that an unbounded one doesn't?",
"w": "Flow control.",
"o": [
"Backpressure: a fast producer waits instead of using unlimited memory",
"Faster pops",
"No need for locks"
],
"a": 0
},
{
"q": "In which order are local objects destroyed?",
"w": "Matters for joining threads.",
"o": [
"Reverse order of declaration",
"Order of declaration",
"Unspecified"
],
"a": 0
}
],
"exOut": "handled total 5050"
},
{
"t": "Atomics",
"m": 12,
"b": "<p><code>std::atomic&lt;T&gt;</code> makes individual operations on a variable indivisible, without a mutex:</p>\n<pre><code>std::atomic&lt;long&gt; processed{0};\nprocessed++;                         // atomic increment\nprocessed.fetch_add(5);              // returns the old value\nlong seen = processed.load();\nstd::atomic&lt;bool&gt; stop{false};       // a simple flag between threads\nexpected = 10; value.compare_exchange_strong(expected, 11);   // CAS: set only if still 10</code></pre>\n<ul><li>Atomics are great for counters, flags and statistics; for updating several related values together, use a mutex (two atomics don't make a pair atomic).</li><li>Operations default to <code>memory_order_seq_cst</code>, the safest ordering; relaxed orderings are for experts and measured hot spots.</li><li><code>std::atomic&lt;T&gt;</code> works for trivially copyable types; it's lock-free for ints and pointers on mainstream hardware (<code>is_lock_free()</code>).</li><li><strong>Compare-and-swap</strong> loops implement any update atomically: read, compute, CAS, retry if someone else changed it.</li></ul>",
"ex": "#include <iostream>\n#include <thread>\n#include <atomic>\n#include <vector>\n\nint main() {\n    std::atomic<long> processed{0};\n    std::atomic<long> biggest{0};\n    {\n        std::vector<std::jthread> ts;\n        for (int t = 1; t <= 4; t++)\n            ts.emplace_back([&processed, &biggest, t] {\n                for (int i = 0; i < 1000; i++) {\n                    processed++;\n                    long v = t * 1000 + i;\n                    long cur = biggest.load();\n                    while (v > cur && !biggest.compare_exchange_weak(cur, v)) {}\n                }\n            });\n    }\n    std::cout << \"processed \" << processed << \", biggest \" << biggest << \"\\n\";\n    std::cout << \"lock-free? \" << processed.is_lock_free() << \"\\n\";\n}",
"task": "<p>Count events from 4 threads using atomics: each thread scans its quarter of a vector of 4000 order amounts (generated as <code>(i * 37) % 5000</code> cents) and increments <code>std::atomic&lt;int&gt; big</code> for amounts ≥ 4000, adds every amount to <code>std::atomic&lt;long&gt; total</code> with <code>fetch_add</code>, and updates <code>std::atomic&lt;int&gt; max_seen</code> with a compare-exchange loop. Print <code>big 784, total 9916000, max 4999</code>.</p>",
"st": "#include <iostream>\n#include <thread>\n#include <atomic>\n#include <vector>\n\nint main() {\n    std::vector<int> amounts(4000);\n    for (int i = 0; i < 4000; i++) amounts[i] = (i * 37) % 5000;\n\n}",
"ck": "assert(/std::atomic\\s*<\\s*int\\s*>\\s+big/.test(code) && /std::atomic\\s*<\\s*long\\s*>\\s+total/.test(code), \"Use std::atomic<int> big and std::atomic<long> total.\");\nassert(/fetch_add/.test(code) && /compare_exchange/.test(code), \"Use fetch_add and a compare_exchange loop.\");\nassert(out.trim() === \"big 784, total 9916000, max 4999\", \"Print big 784, total 9916000, max 4999.\");",
"h": "int cur = max_seen.load(); while (a > cur && !max_seen.compare_exchange_weak(cur, a)) {}",
"s": "#include <iostream>\n#include <thread>\n#include <atomic>\n#include <vector>\n\nint main() {\n    std::vector<int> amounts(4000);\n    for (int i = 0; i < 4000; i++) amounts[i] = (i * 37) % 5000;\n    std::atomic<int> big{0};\n    std::atomic<long> total{0};\n    std::atomic<int> max_seen{0};\n    {\n        std::vector<std::jthread> ts;\n        for (int t = 0; t < 4; t++)\n            ts.emplace_back([&, t] {\n                for (int i = t * 1000; i < (t + 1) * 1000; i++) {\n                    int a = amounts[i];\n                    if (a >= 4000) big++;\n                    total.fetch_add(a);\n                    int cur = max_seen.load();\n                    while (a > cur && !max_seen.compare_exchange_weak(cur, a)) {}\n                }\n            });\n    }\n    std::cout << \"big \" << big << \", total \" << total << \", max \" << max_seen << \"\\n\";\n}",
"deeper": "<p>37 and 5000 share no factors, so <code>(i * 37) % 5000</code> hits 4000 distinct values out of 0–4999, and 784 of them land at 4000 or above (the counts and total come from the real run).</p>\n<p><code>compare_exchange_weak(cur, a)</code> sets the value to a only if it still equals cur; on failure it loads the current value into cur, so the loop re-checks <code>a &gt; cur</code> with fresh data. \"Weak\" may fail spuriously, which is fine inside a loop and can be faster.</p>\n<p>Contended atomics are not free: every increment bounces a cache line between cores. The fastest design is often per-thread local counters combined once at the end, exactly like the partial sums in the threads lesson.</p>",
"terms": [
[
"atomic",
"A variable whose individual operations are indivisible."
],
[
"fetch_add",
"Atomically add and return the previous value."
],
[
"compare-and-swap",
"Atomically replace a value only if it equals an expected one."
],
[
"lock-free",
"Implemented without a mutex."
]
],
"mistakes": [
"Several atomics where an invariant spans them.",
"Plain bool flags between threads (a data race).",
"Hot shared atomics in tight loops."
],
"recap": [
"std::atomic for counters and flags.",
"fetch_add, load, store, exchange.",
"CAS loops for custom updates.",
"Mutex for multi-variable invariants."
],
"qs": [
{
"q": "What's printed?",
"w": "fetch_add returns the old value.",
"p": 1,
"c": "#include <iostream>\n#include <atomic>\nint main() {\n    std::atomic<int> a{10};\n    int old = a.fetch_add(5);\n    std::cout << old << \" \" << a << \"\\n\";\n}",
"a": "10 15"
},
{
"q": "Two std::atomic<int> variables must always sum to 100. Are updates to both safe?",
"w": "Atomicity is per variable.",
"o": [
"No, the pair isn't updated atomically; use a mutex",
"Yes, atomics make everything safe"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Failed: expected gets the actual value.",
"p": 1,
"c": "#include <iostream>\n#include <atomic>\nint main() {\n    std::atomic<int> v{7};\n    int expected = 5;\n    bool ok = v.compare_exchange_strong(expected, 9);\n    std::cout << ok << \" \" << expected << \" \" << v << \"\\n\";\n}",
"a": "0 7 7"
},
{
"q": "What's the default memory ordering of atomic operations?",
"w": "Sequentially consistent.",
"a": [
"memory_order_seq_cst",
"seq_cst"
]
},
{
"q": "Why can heavily shared atomic counters be slow?",
"w": "Prefer per-thread counters.",
"o": [
"The cache line bounces between cores on every update",
"Atomics use mutexes internally always",
"They're stored on disk"
],
"a": 0
},
{
"q": "Is sharing a plain bool stop flag between threads (one writes, one reads) safe?",
"w": "UB without synchronisation.",
"o": [
"No, it's a data race; use std::atomic<bool>",
"Yes, bools are always atomic"
],
"a": 0
}
],
"exOut": "processed 4000, biggest 4999\nlock-free? 1"
},
{
"t": "Futures and async",
"m": 12,
"b": "<p><code>std::async</code> runs a function (possibly on another thread) and returns a <strong>future</strong>, a handle to a result you collect later with <code>get()</code>:</p>\n<pre><code>std::future&lt;long&gt; north = std::async(std::launch::async, total_for, \"north\");\nstd::future&lt;long&gt; south = std::async(std::launch::async, total_for, \"south\");\nlong all = north.get() + south.get();     // waits for each result</code></pre>\n<ul><li>Pass <code>std::launch::async</code> to guarantee a new thread; the default may defer the work until <code>get()</code>.</li><li>Exceptions thrown inside the task are stored and rethrown by <code>get()</code>, a clean way to propagate errors from threads.</li><li><code>get()</code> can be called once; <code>std::shared_future</code> allows several readers.</li><li><code>std::promise&lt;T&gt;</code> is the writing end of a future, for handing a value from one thread to another manually.</li><li>A future returned by <code>std::async</code> blocks in its destructor until the task finishes, so don't discard it if you meant \"fire and forget\".</li></ul>",
"ex": "#include <iostream>\n#include <future>\n#include <stdexcept>\n#include <string>\n#include <thread>\n#include <vector>\n#include <numeric>\n\nlong region_total(const std::string& region) {\n    if (region == \"west\") throw std::runtime_error(\"west feed offline\");\n    std::vector<long> sales = region == \"north\" ? std::vector<long>{1200, 850, 990} : std::vector<long>{400, 2150};\n    return std::accumulate(sales.begin(), sales.end(), 0L);\n}\n\nint main() {\n    auto north = std::async(std::launch::async, region_total, \"north\");\n    auto south = std::async(std::launch::async, region_total, \"south\");\n    auto west = std::async(std::launch::async, region_total, \"west\");\n    std::cout << \"north+south \" << north.get() + south.get() << \"\\n\";\n    try {\n        std::cout << west.get() << \"\\n\";\n    } catch (const std::exception& e) {\n        std::cout << \"west failed: \" << e.what() << \"\\n\";\n    }\n    std::promise<std::string> p;\n    std::future<std::string> f = p.get_future();\n    std::jthread courier([&p] { p.set_value(\"package delivered\"); });\n    std::cout << f.get() << \"\\n\";\n}",
"task": "<p>Price four delivery quotes concurrently with <code>std::async(std::launch::async, ...)</code>. <code>long quote(int zone)</code> returns <code>499 + zone * 125</code> cents, but throws <code>std::invalid_argument(\"no service to zone 9\")</code> for zone 9. Launch zones {1, 3, 9, 4}, keep the futures in a vector, then collect them in order: print each price as <code>zone 1: 624</code>, or <code>zone 9: error: no service to zone 9</code>, then <code>best 624</code>.</p>",
"st": "#include <iostream>\n#include <future>\n#include <stdexcept>\n#include <vector>\n\nint main() {\n\n}",
"ck": "assert(/std::async\\s*\\(\\s*std::launch::async/.test(code), \"Use std::async with std::launch::async.\");\nassert(/std::vector\\s*<\\s*std::future\\s*<\\s*long\\s*>\\s*>/.test(code), \"Keep the futures in a std::vector<std::future<long>>.\");\nassert(out.trim() === \"zone 1: 624\\nzone 3: 874\\nzone 9: error: no service to zone 9\\nzone 4: 999\\nbest 624\", \"Check the output.\");",
"h": "for (std::size_t i = 0; i < zones.size(); i++) { try { long p = futures[i].get(); ... } catch (const std::exception& e) { ... } }",
"s": "#include <iostream>\n#include <future>\n#include <stdexcept>\n#include <vector>\n#include <climits>\n\nlong quote(int zone) {\n    if (zone == 9) throw std::invalid_argument(\"no service to zone 9\");\n    return 499 + zone * 125;\n}\n\nint main() {\n    std::vector<int> zones{1, 3, 9, 4};\n    std::vector<std::future<long>> futures;\n    for (int z : zones) futures.push_back(std::async(std::launch::async, quote, z));\n    long best = LONG_MAX;\n    for (std::size_t i = 0; i < zones.size(); i++) {\n        try {\n            long p = futures[i].get();\n            std::cout << \"zone \" << zones[i] << \": \" << p << \"\\n\";\n            if (p < best) best = p;\n        } catch (const std::exception& e) {\n            std::cout << \"zone \" << zones[i] << \": error: \" << e.what() << \"\\n\";\n        }\n    }\n    std::cout << \"best \" << best << \"\\n\";\n}",
"deeper": "<p>All four quotes run at once; collecting in order keeps the output deterministic even though they may finish in any order. For real network calls that's the difference between total latency of the slowest call versus the sum of all of them.</p>\n<p>Futures compose poorly (there's no standard <code>then</code>), so large async systems in C++ use coroutines (C++20 <code>co_await</code>) with libraries such as Asio, or executors (std::execution, arriving in C++26).</p>",
"terms": [
[
"future",
"A handle to a value that will be available later."
],
[
"std",
"async :: Runs a callable asynchronously and returns a future."
],
[
"promise",
"The writing end of a future."
],
[
"deferred launch",
"Running the task lazily when get() is called."
]
],
"mistakes": [
"Omitting std::launch::async and getting no parallelism.",
"Calling get() twice.",
"Discarding the future (blocks immediately)."
],
"recap": [
"auto f = std::async(std::launch::async, fn, args);",
"f.get() waits and returns or rethrows.",
"promise/future to hand over values.",
"Collect in a fixed order for determinism."
],
"qs": [
{
"q": "What does future::get() do if the task threw?",
"w": "Errors propagate cleanly.",
"o": [
"Rethrows the exception",
"Returns a default value",
"Terminates the program"
],
"a": 0
},
{
"q": "What's printed?",
"w": "36 − 4.",
"p": 1,
"c": "#include <iostream>\n#include <future>\nint sq(int x) { return x * x; }\nint main() {\n    auto a = std::async(std::launch::async, sq, 6);\n    auto b = std::async(std::launch::async, sq, 2);\n    std::cout << a.get() - b.get() << \"\\n\";\n}",
"a": "32"
},
{
"q": "How many times can get() be called on a std::future?",
"w": "shared_future for more.",
"a": [
"1",
"once"
]
},
{
"q": "What may happen with std::async's default launch policy?",
"w": "Use launch::async to be sure.",
"o": [
"The task may be deferred until get() and run on the calling thread",
"It always creates two threads",
"It never runs"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The promise fulfils the future.",
"p": 1,
"c": "#include <iostream>\n#include <future>\n#include <thread>\nint main() {\n    std::promise<int> p;\n    auto f = p.get_future();\n    std::jthread t([&p] { p.set_value(8); });\n    std::cout << f.get() * 2 << \"\\n\";\n}",
"a": "16"
},
{
"q": "Which C++20 feature is the modern foundation for large async code?",
"w": "With libraries like Asio.",
"o": [
"Coroutines (co_await)",
"Macros",
"Variadic templates"
],
"a": 0
}
],
"exOut": "north+south 5590\nwest failed: west feed offline\npackage delivered"
},
{
"t": "Performance fundamentals",
"m": 14,
"b": "<p>Fast C++ comes from a few habits, verified by measuring:</p>\n<ul><li><strong>Measure first.</strong> Build with optimisations (<code>-O2</code>), time with <code>steady_clock</code> or a benchmark library (Google Benchmark), and profile (<code>perf</code>, Instruments on macOS) before changing code.</li><li><strong>Memory layout.</strong> CPUs fetch 64-byte cache lines; scanning contiguous data (vector) is far faster than chasing pointers (list, map, scattered heap objects).</li><li><strong>Allocation.</strong> Heap allocations are expensive; <code>reserve()</code> vectors, reuse buffers, pass by reference, and move instead of copy.</li><li><strong>Compile-time work.</strong> <code>constexpr</code>/<code>consteval</code> functions can compute tables before the program runs; <code>static_assert</code> checks them.</li><li><strong>Algorithmic complexity</strong> beats micro-tuning: an O(n log n) algorithm wins over a tuned O(n²) one for large n.</li><li><strong>False sharing</strong>: threads writing neighbouring variables on one cache line slow each other down; pad with <code>alignas(64)</code>.</li></ul>",
"ex": "#include <iostream>\n#include <array>\n#include <vector>\n#include <string>\n\nconstexpr long fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }\n\nconstexpr std::array<int, 10> make_squares() {\n    std::array<int, 10> a{};\n    for (int i = 0; i < 10; i++) a[i] = i * i;\n    return a;\n}\n\nconstexpr auto squares = make_squares();\nstatic_assert(squares[9] == 81);\nstatic_assert(fib(20) == 6765);\n\nstruct alignas(64) PaddedCounter { long value = 0; };\n\nint main() {\n    std::vector<std::string> names;\n    names.reserve(1000);\n    auto before = names.capacity();\n    for (int i = 0; i < 1000; i++) names.push_back(\"driver\" + std::to_string(i));\n    std::cout << \"capacity unchanged: \" << (names.capacity() == before) << \"\\n\";\n    std::cout << \"fib(30) computed at compile time: \" << std::integral_constant<long, fib(30)>::value << \"\\n\";\n    std::cout << \"squares[7] = \" << squares[7] << \"\\n\";\n    std::cout << \"padded counter size \" << sizeof(PaddedCounter) << \"\\n\";\n}",
"task": "<p>Optimise this report function without changing its output. It currently copies the vector parameter, rebuilds a string with <code>+</code> in a loop without reserving, and searches a vector linearly for each SKU. Rewrite it to: take <code>const std::vector&lt;Line&gt;&amp;</code>, build a <code>std::unordered_map&lt;std::string, long&gt;</code> of prices once, <code>reserve</code> the output string, and use <code>+=</code>. Also make <code>tax_cents</code> <code>constexpr</code> and add <code>static_assert(tax_cents(1000) == 73);</code>. Output must remain <code>oats:2x$3.49=$7.49 rice:1x$8.99=$9.64 oats:3x$3.49=$11.23</code>.</p>",
"st": "#include <iostream>\n#include <string>\n#include <vector>\n#include <unordered_map>\n#include <format>\n\nstruct Price { std::string sku; long cents; };\nstruct Line { std::string sku; int qty; };\n\nlong tax_cents(long c) { return (c * 725 + 5000) / 10000; }\n\nstd::string report(std::vector<Line> lines, std::vector<Price> prices) {\n    std::string out;\n    for (auto line : lines) {\n        long unit = 0;\n        for (auto p : prices) if (p.sku == line.sku) unit = p.cents;\n        long sub = unit * line.qty;\n        long total = sub + tax_cents(sub);\n        out = out + (out.empty() ? \"\" : \" \") + line.sku + \":\" + std::to_string(line.qty) + \"x\" + std::format(\"${}.{:02}\", unit / 100, unit % 100) + \"=\" + std::format(\"${}.{:02}\", total / 100, total % 100);\n    }\n    return out;\n}\n\nint main() {\n    std::vector<Price> prices{{\"oats\", 349}, {\"rice\", 899}, {\"tea\", 450}};\n    std::vector<Line> lines{{\"oats\", 2}, {\"rice\", 1}, {\"oats\", 3}};\n    std::cout << report(lines, prices) << \"\\n\";\n}",
"ck": "assert(/const\\s+std::vector\\s*<\\s*Line\\s*>\\s*&/.test(code), \"Take lines by const reference.\");\nassert(/std::unordered_map\\s*<\\s*std::string\\s*,\\s*long\\s*>/.test(code), \"Build an unordered_map of prices.\");\nassert(/\\.reserve\\s*\\(/.test(code) && /out\\s*\\+=/.test(code), \"Reserve the output string and append with +=.\");\nassert(/constexpr\\s+long\\s+tax_cents/.test(code) && /static_assert\\s*\\(\\s*tax_cents\\s*\\(\\s*1000\\s*\\)\\s*==\\s*73\\s*\\)/.test(code), \"Make tax_cents constexpr and static_assert it.\");\nassert(out.trim() === \"oats:2x$3.49=$7.49 rice:1x$8.99=$9.64 oats:3x$3.49=$11.23\", \"Output must not change.\");",
"h": "std::unordered_map<std::string, long> price_of; price_of.reserve(prices.size()); for (const auto& p : prices) price_of.emplace(p.sku, p.cents);",
"s": "#include <iostream>\n#include <string>\n#include <vector>\n#include <unordered_map>\n#include <format>\n\nstruct Price { std::string sku; long cents; };\nstruct Line { std::string sku; int qty; };\n\nconstexpr long tax_cents(long c) { return (c * 725 + 5000) / 10000; }\nstatic_assert(tax_cents(1000) == 73);\n\nstd::string money(long c) { return std::format(\"${}.{:02}\", c / 100, c % 100); }\n\nstd::string report(const std::vector<Line>& lines, const std::vector<Price>& prices) {\n    std::unordered_map<std::string, long> price_of;\n    price_of.reserve(prices.size());\n    for (const auto& p : prices) price_of.emplace(p.sku, p.cents);\n    std::string out;\n    out.reserve(lines.size() * 32);\n    for (const auto& line : lines) {\n        auto it = price_of.find(line.sku);\n        long unit = it == price_of.end() ? 0 : it->second;\n        long sub = unit * line.qty;\n        long total = sub + tax_cents(sub);\n        if (!out.empty()) out += ' ';\n        out += line.sku;\n        out += ':';\n        out += std::to_string(line.qty);\n        out += 'x';\n        out += money(unit);\n        out += '=';\n        out += money(total);\n    }\n    return out;\n}\n\nint main() {\n    std::vector<Price> prices{{\"oats\", 349}, {\"rice\", 899}, {\"tea\", 450}};\n    std::vector<Line> lines{{\"oats\", 2}, {\"rice\", 1}, {\"oats\", 3}};\n    std::cout << report(lines, prices) << \"\\n\";\n}",
"deeper": "<p>The original did O(lines × prices) comparisons, copied both vectors, copied every Price and Line in the loops (<code>auto p</code> instead of <code>const auto&amp; p</code>), and <code>out = out + ...</code> built a new string each iteration (O(n²) bytes copied overall). Each fix is small; together they matter at scale.</p>\n<p>Always confirm with a measurement on realistic data, in an optimised build. Debug builds (<code>-O0</code>) can be 10–50× slower and distort which code looks expensive.</p>\n<p>A common professional workflow: write clear code, add a benchmark, profile, fix the top hotspot, re-measure, stop when it's fast enough.</p>",
"terms": [
[
"cache line",
"The 64-byte unit CPUs move between memory and cache."
],
[
"false sharing",
"Threads contending on one cache line through unrelated variables."
],
[
"constexpr",
"Computable at compile time when given constant inputs."
],
[
"profiler",
"A tool that shows where a program spends its time."
]
],
"mistakes": [
"Optimising without measuring, or in debug builds.",
"Copying containers by value in hot paths.",
"Linear searches inside loops."
],
"recap": [
"Measure in -O2 builds; profile first.",
"Contiguous data, fewer allocations, references and moves.",
"constexpr for compile-time work.",
"Better algorithms beat micro-tweaks."
],
"qs": [
{
"q": "What's printed?",
"w": "Usable as an array size.",
"p": 1,
"c": "#include <iostream>\nconstexpr int cube(int x) { return x * x * x; }\nstatic_assert(cube(3) == 27);\nint main() {\n    int arr[cube(2)];\n    std::cout << sizeof(arr) / sizeof(arr[0]) << \"\\n\";\n}",
"a": "8"
},
{
"q": "What size is a typical CPU cache line?",
"w": "Data moves in these chunks.",
"a": [
"64 bytes",
"64"
]
},
{
"q": "Why is iterating a std::vector usually faster than iterating a std::list?",
"w": "Memory layout matters.",
"o": [
"Contiguous elements make full use of each cache line and prefetching",
"vector uses multiple threads",
"list iteration is O(n²)"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Prints 1 then 100.",
"p": 1,
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v;\n    v.reserve(100);\n    for (int i = 0; i < 100; i++) v.push_back(i);\n    std::cout << (v.capacity() >= 100) << v.size() << \"\\n\";\n}",
"a": "1100"
},
{
"q": "Which build should you benchmark?",
"w": "Debug builds distort costs.",
"o": [
"An optimised build (-O2 or -O3)",
"A debug build (-O0)",
"Either, they're equivalent"
],
"a": 0
},
{
"q": "What's the first step before optimising?",
"w": "Don't guess.",
"o": [
"Measure and profile to find the real hotspot",
"Rewrite in assembly",
"Add threads everywhere"
],
"a": 0
}
],
"exOut": "capacity unchanged: 1\nfib(30) computed at compile time: 832040\nsquares[7] = 49\npadded counter size 64"
},
{
"t": "Level project: a parallel order-batch processor",
"m": 40,
"project": true,
"b": "<p>A store's end-of-day job prices thousands of orders. Build a processor that fans the work out to a fixed pool of worker threads and combines the results deterministically. Requirements:</p>\n<ul><li>Generate 10,000 orders deterministically: order i has <code>items = 1 + i % 5</code>, <code>unit_cents = 199 + (i * 73) % 1800</code>, <code>zone = i % 4</code>.</li><li><code>long price(const Order&amp;)</code>: subtotal, minus 10% (rounded half up) if subtotal ≥ $50.00, plus 7.25% tax (half up), plus delivery <code>zone * 150</code>.</li><li>A <code>WorkQueue</code> handing out batches of 500 order indexes via a mutex-protected next-index counter (or an <code>std::atomic&lt;std::size_t&gt;</code> with fetch_add).</li><li>4 worker <code>std::jthread</code>s, each accumulating into its <em>own</em> <code>Stats</code> slot (count, revenue, per-zone revenue, max order); no locking in the hot loop.</li><li>Merge the slots after joining, verify against a single-threaded run, and time both with <code>steady_clock</code> (print only whether they matched, since times vary).</li></ul>\n<p>The demo must print:</p>\n<pre><code>orders 10000\nrevenue $358982.40\nzone 0 $84018.47\nzone 1 $87997.47\nzone 2 $91461.22\nzone 3 $95505.24\nlargest order $100.35\nparallel matches sequential: yes</code></pre>",
"ex": "#include <iostream>\n#include <atomic>\n#include <thread>\n#include <vector>\n\nint main() {\n    std::atomic<std::size_t> next{0};\n    const std::size_t n = 23, batch = 5;\n    std::vector<int> batches_per_worker(3, 0);\n    {\n        std::vector<std::jthread> ws;\n        for (int w = 0; w < 3; w++)\n            ws.emplace_back([&, w] {\n                while (true) {\n                    std::size_t start = next.fetch_add(batch);\n                    if (start >= n) break;\n                    batches_per_worker[w]++;\n                }\n            });\n    }\n    std::cout << \"batches \" << batches_per_worker[0] + batches_per_worker[1] + batches_per_worker[2] << \"\\n\";\n}",
"task": "<p>Complete the processor in the starter so the output matches the checker exactly.</p>",
"st": "#include <iostream>\n#include <vector>\n#include <array>\n#include <thread>\n#include <atomic>\n#include <chrono>\n#include <format>\n#include <algorithm>\n\nstruct Order { int items; long unit_cents; int zone; };\n\nstruct Stats {\n    long count = 0;\n    long revenue = 0;\n    std::array<long, 4> by_zone{};\n    long max_order = 0;\n    void add(long cents, int zone) {\n        ++count;\n        revenue += cents;\n        by_zone[zone] += cents;\n        max_order = std::max(max_order, cents);\n    }\n};\n\nint main() {\n\n}",
"ck": "assert(/std::jthread/.test(code) && (/fetch_add/.test(code) || /std::mutex/.test(code)), \"Use jthreads and an atomic or mutex-protected work counter.\");\nassert(/steady_clock/.test(code), \"Time the runs with steady_clock.\");\nassert(/Stats\\s*&?\\s*merge|merge\\s*\\(/.test(code) || /\\+=\\s*\\w+\\.revenue/.test(code), \"Merge the per-thread Stats after joining.\");\nassert(out.trim() === \"orders 10000\\nrevenue $358982.40\\nzone 0 $84018.47\\nzone 1 $87997.47\\nzone 2 $91461.22\\nzone 3 $95505.24\\nlargest order $100.35\\nparallel matches sequential: yes\", \"Check the report line by line.\");",
"h": "std::atomic<std::size_t> next{0}; ... while (true) { std::size_t start = next.fetch_add(500); if (start >= orders.size()) break; std::size_t end = std::min(start + 500, orders.size()); for (std::size_t i = start; i < end; i++) slots[w].add(price(orders[i]), orders[i].zone); }",
"s": "#include <iostream>\n#include <vector>\n#include <array>\n#include <thread>\n#include <atomic>\n#include <chrono>\n#include <format>\n#include <algorithm>\n\nstruct Order { int items; long unit_cents; int zone; };\n\nstruct Stats {\n    long count = 0;\n    long revenue = 0;\n    std::array<long, 4> by_zone{};\n    long max_order = 0;\n    void add(long cents, int zone) {\n        ++count;\n        revenue += cents;\n        by_zone[zone] += cents;\n        max_order = std::max(max_order, cents);\n    }\n    void merge(const Stats& o) {\n        count += o.count;\n        revenue += o.revenue;\n        for (int z = 0; z < 4; z++) by_zone[z] += o.by_zone[z];\n        max_order = std::max(max_order, o.max_order);\n    }\n    bool operator==(const Stats&) const = default;\n};\n\nlong price(const Order& o) {\n    long sub = o.items * o.unit_cents;\n    if (sub >= 5000) sub -= (sub * 10 + 50) / 100;\n    long tax = (sub * 725 + 5000) / 10000;\n    return sub + tax + o.zone * 150;\n}\n\nstd::string money(long c) { return std::format(\"${}.{:02}\", c / 100, c % 100); }\n\nint main() {\n    std::vector<Order> orders;\n    orders.reserve(10000);\n    for (int i = 0; i < 10000; i++) orders.push_back({1 + i % 5, 199 + (i * 73L) % 1800, i % 4});\n\n    auto t0 = std::chrono::steady_clock::now();\n    Stats seq;\n    for (const auto& o : orders) seq.add(price(o), o.zone);\n    auto t1 = std::chrono::steady_clock::now();\n\n    struct alignas(64) Slot { Stats s; };\n    std::vector<Slot> slots(4);\n    std::atomic<std::size_t> next{0};\n    const std::size_t batch = 500;\n    {\n        std::vector<std::jthread> workers;\n        for (std::size_t w = 0; w < slots.size(); w++)\n            workers.emplace_back([&orders, &slots, &next, batch, w] {\n                while (true) {\n                    std::size_t start = next.fetch_add(batch);\n                    if (start >= orders.size()) break;\n                    std::size_t end = std::min(start + batch, orders.size());\n                    for (std::size_t i = start; i < end; i++) slots[w].s.add(price(orders[i]), orders[i].zone);\n                }\n            });\n    }\n    Stats par;\n    for (const auto& slot : slots) par.merge(slot.s);\n    auto t2 = std::chrono::steady_clock::now();\n    (void) (t1 - t0);\n    (void) (t2 - t1);\n\n    std::cout << \"orders \" << par.count << \"\\n\";\n    std::cout << \"revenue \" << money(par.revenue) << \"\\n\";\n    for (int z = 0; z < 4; z++) std::cout << \"zone \" << z << \" \" << money(par.by_zone[z]) << \"\\n\";\n    std::cout << \"largest order \" << money(par.max_order) << \"\\n\";\n    std::cout << \"parallel matches sequential: \" << (par == seq ? \"yes\" : \"no\") << \"\\n\";\n}",
"deeper": "<p>Batching (500 orders per fetch_add) keeps the shared counter cold: 20 atomic operations in total instead of 10,000. Per-thread Stats slots, padded with <code>alignas(64)</code> to avoid false sharing, mean the hot loop touches no shared memory at all.</p>\n<p>Which worker processes which batch changes every run, but sums, maxima and counts don't depend on order, so the merged result is deterministic. That property (an associative, commutative combine step) is what makes a computation easy to parallelise; it's the same idea as MapReduce.</p>\n<p>On your Mac with <code>-O2</code>, print the two durations in microseconds. For cheap per-order work, threading overhead can make the parallel version barely faster; increase the work per order and watch the speed-up approach the core count (Amdahl's law limits it by the serial fraction).</p>",
"terms": [
[
"work queue",
"A shared source of tasks that workers pull from."
],
[
"batching",
"Handing out work in chunks to reduce coordination."
],
[
"Amdahl's law",
"Speed-up is limited by the part of a program that stays serial."
],
[
"map-reduce",
"Process parts independently, then combine results."
]
],
"mistakes": [
"Locking inside the per-item loop.",
"Per-thread slots on the same cache line.",
"Comparing outputs that depend on scheduling."
],
"recap": [
"Fixed pool of jthreads pulling batches.",
"Thread-local accumulation, merge after join.",
"Verify parallel against sequential.",
"Measure in optimised builds."
],
"mac": "<p>On your Mac, build with <code>c++ -std=c++20 -O2</code> and print both timings with <code>std::chrono::duration_cast&lt;std::chrono::microseconds&gt;</code>. Then try 1, 2, 4 and 8 workers, and add <code>-fsanitize=thread</code> to confirm there are no data races.</p>",
"qs": [
{
"q": "How many fetch_add calls hand out 10,000 orders in batches of 500?",
"w": "Plus one per worker to discover the end.",
"a": "20"
},
{
"q": "Why does each worker accumulate into its own Stats slot?",
"w": "Merge once at the end.",
"o": [
"No shared writes in the hot loop, so no locks or contention",
"Stats can't be shared at all",
"It's required by jthread"
],
"a": 0
},
{
"q": "Why pad slots with alignas(64)?",
"w": "One cache line each.",
"o": [
"To avoid false sharing between threads' slots",
"To make merge faster",
"jthreads require it"
],
"a": 0
},
{
"q": "What property of the combine step makes the result deterministic despite scheduling?",
"w": "Order doesn't matter.",
"o": [
"It's associative and commutative (sums, max, counts)",
"Threads run in a fixed order",
"The mutex orders them"
],
"a": 0
},
{
"q": "What law says the serial part limits parallel speed-up?",
"w": "Speed-up ≤ 1 / serial fraction.",
"a": [
"Amdahl's law",
"Amdahl"
]
},
{
"q": "What's the price of 5 items at $10.00 in zone 2 (10% off ≥ $50, 7.25% tax, $1.50 per zone)?",
"w": "5000 − 500 = 4500, + 326 tax, + 300.",
"a": "5126"
}
],
"exOut": "batches 5"
}
],
"predict": [
{
"c": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    auto d = 1h + 30min;\n    std::cout << std::chrono::duration_cast<std::chrono::hours>(d).count() << \" \" << std::chrono::minutes(d).count() << \"\\n\";\n}",
"o": [
"1 90",
"1.5 90"
],
"a": "1 90",
"why": "hours truncates; minutes is exact."
},
{
"c": "#include <iostream>\n#include <thread>\nint main() {\n    int x = 1;\n    {\n        std::jthread t([&x] { x *= 10; });\n    }\n    std::cout << x + 1 << \"\\n\";\n}",
"o": [
"11",
"2"
],
"a": "11",
"why": "Joined before printing."
},
{
"c": "#include <iostream>\n#include <atomic>\nint main() {\n    std::atomic<int> a{3};\n    a += 4;\n    int prev = a.exchange(100);\n    std::cout << prev << \" \" << a << \"\\n\";\n}",
"o": [
"7 100",
"3 100"
],
"a": "7 100",
"why": "exchange returns the old value."
},
{
"c": "#include <iostream>\n#include <future>\nint main() {\n    auto f = std::async(std::launch::async, [] { return 6 * 7; });\n    std::cout << f.valid();\n    int v = f.get();\n    std::cout << f.valid() << v << \"\\n\";\n}",
"o": [
"1042",
"1142"
],
"a": "1042",
"why": "get() consumes the future."
},
{
"c": "#include <iostream>\n#include <mutex>\nint main() {\n    std::mutex m;\n    std::cout << m.try_lock();\n    std::lock_guard g(m, std::adopt_lock);\n    std::cout << \"\\n\";\n}",
"o": [
"1",
"0"
],
"a": "1",
"why": "try_lock succeeds; adopt_lock takes ownership."
},
{
"c": "#include <iostream>\n#include <thread>\n#include <vector>\n#include <atomic>\nint main() {\n    std::atomic<int> n{0};\n    {\n        std::vector<std::jthread> ts;\n        for (int i = 0; i < 8; i++) ts.emplace_back([&n] { for (int k = 0; k < 125; k++) n++; });\n    }\n    std::cout << n << \"\\n\";\n}",
"o": [
"1000",
"Somewhere below 1000"
],
"a": "1000",
"why": "Atomic increments don't get lost."
},
{
"c": "#include <iostream>\nconstexpr int sum_to(int n) { int s = 0; for (int i = 1; i <= n; i++) s += i; return s; }\nint main() {\n    constexpr int s = sum_to(10);\n    static_assert(s == 55);\n    std::cout << s * 2 << \"\\n\";\n}",
"o": [
"110",
"55"
],
"a": "110",
"why": "Computed at compile time."
},
{
"c": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    std::chrono::milliseconds ms = 3s;\n    ms += 250ms;\n    std::cout << ms.count() << \"\\n\";\n}",
"o": [
"3250",
"3.25"
],
"a": "3250",
"why": "Integer milliseconds."
},
{
"c": "#include <iostream>\n#include <future>\n#include <stdexcept>\nint main() {\n    auto f = std::async(std::launch::async, []() -> int { throw std::runtime_error(\"down\"); });\n    try { f.get(); std::cout << \"ok\\n\"; }\n    catch (const std::exception& e) { std::cout << \"caught \" << e.what() << \"\\n\"; }\n}",
"o": [
"caught down",
"ok"
],
"a": "caught down",
"why": "get() rethrows."
},
{
"c": "#include <iostream>\nstruct alignas(64) A { char c; };\nint main() {\n    std::cout << sizeof(A) << \" \" << alignof(A) << \"\\n\";\n}",
"o": [
"64 64",
"1 64"
],
"a": "64 64",
"why": "Size rounds up to the alignment."
}
],
"bugs": [
{
"c": "#include <iostream>\n#include <thread>\nint main() {\n    long tips = 0;\n    {\n        std::jthread worker([tips]() mutable { tips += 500; });\n    }\n    std::cout << tips << \"\\n\";\n}",
"o": "500",
"tip": "The lambda captured tips by value, so the thread changed its own copy. Capture by reference (the jthread joins before tips is read).",
"fix": "#include <iostream>\n#include <thread>\nint main() {\n    long tips = 0;\n    {\n        std::jthread worker([&tips] { tips += 500; });\n    }\n    std::cout << tips << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    std::chrono::seconds shift = 7h + 45min;\n    std::cout << std::chrono::duration_cast<std::chrono::hours>(shift).count() << \" hours\\n\";\n}",
"o": "7.75 hours",
"tip": "duration_cast to hours truncates to 7. Use a floating-point duration: std::chrono::duration<double, std::ratio<3600>>.",
"fix": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    std::chrono::seconds shift = 7h + 45min;\n    std::chrono::duration<double, std::ratio<3600>> hours = shift;\n    std::cout << hours.count() << \" hours\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <future>\n#include <vector>\nint work(int x) { return x * 2; }\nint main() {\n    std::vector<std::future<int>> fs;\n    for (int i = 1; i <= 3; i++) fs.push_back(std::async(std::launch::async, work, i));\n    int total = 0;\n    for (auto& f : fs) total += f.get();\n    for (auto& f : fs) total += f.valid() ? f.get() : 0;\n    std::cout << total * 2 << \"\\n\";\n}",
"o": "12",
"tip": "The total is doubled at the end, so 24 prints. The second loop correctly adds nothing (futures already consumed); print total.",
"fix": "#include <iostream>\n#include <future>\n#include <vector>\nint work(int x) { return x * 2; }\nint main() {\n    std::vector<std::future<int>> fs;\n    for (int i = 1; i <= 3; i++) fs.push_back(std::async(std::launch::async, work, i));\n    int total = 0;\n    for (auto& f : fs) total += f.get();\n    std::cout << total << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <atomic>\nint main() {\n    std::atomic<int> best{50};\n    int candidate = 80;\n    int cur = best.load();\n    best.compare_exchange_strong(cur, candidate);\n    candidate = 30;\n    cur = best.load();\n    best.compare_exchange_strong(cur, candidate);\n    std::cout << best << \"\\n\";\n}",
"o": "80",
"tip": "The second CAS replaces 80 with 30 because nothing checks candidate > cur. Only swap when the candidate is larger.",
"fix": "#include <iostream>\n#include <atomic>\nint main() {\n    std::atomic<int> best{50};\n    for (int candidate : {80, 30}) {\n        int cur = best.load();\n        while (candidate > cur && !best.compare_exchange_weak(cur, candidate)) {}\n    }\n    std::cout << best << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <mutex>\n#include <map>\n#include <string>\nstd::mutex m;\nstd::map<std::string, int> stock{{\"oats\", 1}};\nbool in_stock(const std::string& s) { std::lock_guard g(m); return stock[s] > 0; }\nvoid take(const std::string& s) { std::lock_guard g(m); stock[s]--; }\nint main() {\n    for (int i = 0; i < 2; i++) if (in_stock(\"oats\")) take(\"oats\");\n    take(\"oats\");\n    std::cout << stock[\"oats\"] << \"\\n\";\n}",
"o": "0",
"tip": "take runs unconditionally after the loop, driving stock negative; check and take must be one locked operation.",
"fix": "#include <iostream>\n#include <mutex>\n#include <map>\n#include <string>\nstd::mutex m;\nstd::map<std::string, int> stock{{\"oats\", 1}};\nbool try_take(const std::string& s) {\n    std::lock_guard g(m);\n    if (stock[s] <= 0) return false;\n    stock[s]--;\n    return true;\n}\nint main() {\n    for (int i = 0; i < 3; i++) try_take(\"oats\");\n    std::cout << stock[\"oats\"] << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> ids;\n    ids.resize(100);\n    for (int i = 0; i < 100; i++) ids.push_back(i);\n    std::cout << ids.size() << \"\\n\";\n}",
"o": "100",
"tip": "resize creates 100 zeros, then push_back appends 100 more. To pre-allocate without creating elements, use reserve.",
"fix": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> ids;\n    ids.reserve(100);\n    for (int i = 0; i < 100; i++) ids.push_back(i);\n    std::cout << ids.size() << \"\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    auto route = 10min;\n    auto per_stop = route / 4;\n    std::cout << std::chrono::seconds(per_stop).count() << \" s per stop\\n\";\n}",
"o": "150 s per stop",
"tip": "route / 4 is integer minutes, so 2.5 truncates to 2 min (120 s). Convert to seconds before dividing.",
"fix": "#include <iostream>\n#include <chrono>\nusing namespace std::chrono_literals;\nint main() {\n    auto route = 10min;\n    auto per_stop = std::chrono::seconds(route) / 4;\n    std::cout << per_stop.count() << \" s per stop\\n\";\n}"
},
{
"c": "#include <iostream>\n#include <thread>\n#include <atomic>\n#include <vector>\nint main() {\n    std::atomic<int> a{0};\n    int plain = 0;\n    {\n        std::vector<std::jthread> ts;\n        for (int i = 0; i < 2; i++) ts.emplace_back([&] { for (int k = 0; k < 100000; k++) { a++; } });\n    }\n    plain = a;\n    std::cout << plain * 2 << \"\\n\";\n}",
"o": "200000",
"tip": "plain is doubled at print time, giving 400000. Print plain directly.",
"fix": "#include <iostream>\n#include <thread>\n#include <atomic>\n#include <vector>\nint main() {\n    std::atomic<int> a{0};\n    {\n        std::vector<std::jthread> ts;\n        for (int i = 0; i < 2; i++) ts.emplace_back([&] { for (int k = 0; k < 100000; k++) { a++; } });\n    }\n    std::cout << a << \"\\n\";\n}"
}
]
});
