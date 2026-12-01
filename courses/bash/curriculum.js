CURRICULA.push(
{name:"MIT \"The Missing Semester of Your CS Education\"",
about:"MIT's course on the tools university curricula usually skip. Its shell, scripting, data-wrangling, command-line environment and debugging lectures map onto this course; this course goes further on robust scripting, awk, parallelism and testing, with checked exercises and projects.",
url:"https://missing.csail.mit.edu/",
sections:[
{title:"Lectures",items:[
{obj:"Course overview + the shell",lessons:["What the shell is","Variables and quoting","Paths and directories","Creating, copying, moving and deleting","Redirection","Pipes and filters"]},
{obj:"Shell tools and scripting",lessons:["Functions","Conditions: if, [[ ]] and case","Loops","Globbing","find and xargs","Command substitution and exit status"]},
{obj:"Data wrangling",lessons:["grep and regular expressions","sed: stream editing","awk basics","awk for aggregation","cut, tr, paste and uniq","Level project: a sales-analytics pipeline"]},
{obj:"Command-line environment (jobs, signals, dotfiles)",lessons:["Processes","Background jobs and wait","Signals, timeouts and cleaning up children","Configuration and the environment"]},
{obj:"Debugging and profiling",lessons:["Debugging and logging","ShellCheck and code review"]},
{obj:"Metaprogramming and automation",lessons:["Scheduling: cron and launchd","Testing shell scripts"]}]}]},

{name:"GNU Bash Reference Manual",
about:"The official reference for bash. This course covers its core chapters with runnable, verified examples, and flags where macOS's bash 3.2 and BSD tools differ.",
url:"https://www.gnu.org/software/bash/manual/bash.html",
sections:[
{title:"Reference chapters",items:[
{obj:"3.1-3.2 Shell syntax and commands (pipelines, lists, compound commands)",lessons:["What the shell is","Pipes and filters","Conditions: if, [[ ]] and case","Loops","Subshells, grouping and process substitution"]},
{obj:"3.3 Shell functions",lessons:["Functions","Returning values without subshells","Libraries and sourcing"]},
{obj:"3.4-3.5 Parameters and expansions",lessons:["Variables and quoting","Strings and parameter expansion","Arithmetic","Command substitution and exit status","Globbing"]},
{obj:"3.6 Redirections and 3.7 command execution",lessons:["Redirection","Processes","Configuration and the environment"]},
{obj:"4 Builtins (read, printf, declare, getopts, trap, mapfile)",lessons:["printf formatting","Reading input: read, here-docs and mapfile","Arguments and options","Temporary files and trap"]},
{obj:"6.7 Arrays and 6.5 arithmetic",lessons:["Indexed arrays","Associative arrays","Arithmetic"]},
{obj:"7 Job control",lessons:["Background jobs and wait","Bounded parallelism","Signals, timeouts and cleaning up children"]}]}]},

{name:"The AWK Programming Language (Aho, Kernighan, Weinberger, 2nd ed. 2023)",
about:"The book by awk's creators. Levels 2 and 4 cover its core: patterns and actions, fields, arrays, functions, reports, joins and data validation, using only POSIX awk that runs the same on macOS and Linux.",
url:"https://awk.dev/",
sections:[
{title:"Chapters",items:[
{obj:"1-2 An awk tutorial and the language",lessons:["awk basics","awk programs and functions","String functions and regex in awk"]},
{obj:"3 Exploratory data analysis and 4 data processing",lessons:["awk for aggregation","Validating records and reporting errors","Joining files and lookup tables","Real-world CSV"]},
{obj:"5 Reports and databases",lessons:["Formatted reports","Level project: a CSV sales report"]}]}]},

{name:"Professional practice (Google Shell Style Guide, ShellCheck, Bats, industry DevOps)",
about:"How shell is written on engineering teams: strict mode, defensive input handling, consistent structure, linting, tests in CI, portability, safe concurrency, scheduling, and knowing when to switch languages.",
url:"https://google.github.io/styleguide/shellguide.html",
sections:[
{title:"Engineering",items:[
{obj:"Robustness",lessons:["Strict mode","Exit codes, die and the ERR trap","Defensive input handling","Temporary files and trap","Locks and safe concurrent writes"]},
{obj:"Structure, review and tooling",lessons:["Script structure and style","Libraries and sourcing","Testing shell scripts","ShellCheck and code review","Portability: bash, zsh, sh, macOS and Linux","When to use another language"]},
{obj:"Projects",lessons:["Level project: a shift-pay calculator","Level project: an inventory tracker","Level project: a sales-analytics pipeline","Level project: a downloads organizer","Level project: a CSV sales report","Level project: a loyalty-points command","Level project: a parallel order-batch processor","Capstone: a point-of-sale engine"]}]}]}
);
