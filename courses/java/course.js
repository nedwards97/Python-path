/* Java course settings: runs on the Mac (outputs verified with OpenJDK 21), error explanations, keys, Mac setup. */
window.COURSE = {
  file: "Main.java",
  fixedFile: "Main.java",
  runCmd: "java Main.java",
  noInput: true,
  keys: ["⇥", "⇤", "{", "}", "(", ")", "[", "]", ";", "=", "<", ">", '"', "'", ".", ",", "+", "-", "*", "/", "!", "&", "|", "?", ":", "%"],
  playground: "public class Main {\n    public static void main(String[] args) {\n        String[] names = {\"Ada\", \"Grace\", \"Linus\"};\n        for (String name : names) {\n            System.out.println(\"Hello, \" + name + \"!\");\n        }\n    }\n}",
  playNote: "A scratchpad for Java you'll run on your Mac. Your code is saved on this device and synced. Copy it into Main.java and run java Main.java in Terminal.",
  playFoot: "Java runs on your Mac (with the JDK from On your Mac). Every example's output in the lessons was produced by the real Java compiler (OpenJDK 21), and your exercises are checked against what your Mac prints.",
  exams: {mid: "Levels 0–3: Java syntax and types, control flow, methods, arrays, strings, classes and objects, and core collections."},
  friendly: {
    "Paste your output": " ",
    "Runs on your Mac": " ",
    "Output needed": " ",
    Error: "Something went wrong. The message below explains what to do.",
  },
  mac: `<h1>Java on your MacBook</h1>
<p class="lede">Java code compiles to bytecode and runs on the Java Virtual Machine (JVM). You'll install a JDK (Java Development Kit) once; then every lesson's code runs with one command.</p>
<div class="prose"><ol>
 <li><strong>Install a JDK.</strong> Download the latest LTS JDK (Java 25) for macOS from <a href="https://adoptium.net/">adoptium.net</a> (Eclipse Temurin, choose the <em>.pkg</em> for your Mac's chip: Apple Silicon is aarch64) and run the installer. Or with Homebrew: <code>brew install openjdk@25</code>.</li>
 <li><strong>Check it.</strong> In Terminal: <code>java -version</code> and <code>javac -version</code> should both print 25 (anything 21 or newer works for this course).</li>
 <li><strong>Make a folder.</strong> <code>mkdir -p ~/code/java &amp;&amp; cd ~/code/java</code>.</li>
 <li><strong>Run a lesson.</strong> Copy the code (the copy button above each editor), paste it into a file named <code>Main.java</code> in VS Code, save, and run <code>java Main.java</code>. Java compiles and runs single files directly, no separate step needed.</li>
 <li><strong>Check your work.</strong> Copy everything the program printed in Terminal, paste it into <em>Output from your Mac</em> under the exercise, and press <em>Check output</em>.</li>
 <li><strong>Editor.</strong> In VS Code, install Microsoft's <em>Extension Pack for Java</em> for autocomplete and error highlighting. IntelliJ IDEA Community Edition is the most popular full Java IDE and is free.</li>
</ol>
<h2>Commands you'll use</h2>
<table><tr><td><code>java Main.java</code></td><td>compile and run a single-file program</td></tr><tr><td><code>javac Main.java</code> then <code>java Main</code></td><td>the classic two steps: compile to Main.class, then run it</td></tr><tr><td><code>jshell</code></td><td>Java's interactive console: try expressions instantly (<code>/exit</code> to leave)</td></tr></table>
<div class="callout blue"><strong>On iPad and iPhone</strong>You can read every lesson, see every example's verified output, answer the questions, play the predict and bug games and take the exams anywhere. Writing and running Java needs your Mac.</div></div>`,
};
