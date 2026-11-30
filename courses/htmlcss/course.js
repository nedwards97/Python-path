/* HTML & CSS course settings: editor keys, playground, Mac setup and exam descriptions. */
window.COURSE = {
  file: "index.html",
  wholePage: true,
  noInput: true,
  inputRe: "$^",
  inputLabel: "",
  keys: ["⇥", "⇤", "<", ">", "/", "=", '"', "{", "}", ":", ";", "#", ".", "-", "(", ")", "%", "!", "*", ",", "'"],
  playground: "<!doctype html>\n<html lang=\"en\">\n<head>\n  <style>\n    body { font-family: system-ui, sans-serif; padding: 24px; }\n    .card { max-width: 320px; padding: 20px; border-radius: 16px; background: #f4f1ea; }\n    h1 { margin-top: 0; color: tomato; }\n  </style>\n</head>\n<body>\n  <div class=\"card\">\n    <h1>Hello!</h1>\n    <p>Edit this page and press Run to see it in the preview.</p>\n  </div>\n</body>\n</html>",
  playNote: "A scratchpad for whole web pages. Write HTML (with CSS in a <style> element) and press Run to see it in the preview below. Your page is saved on this device.",
  playFoot: "The preview is a real browser page. Images from the web may not load inside the app; use the Mac missions for full sites with files.",
  exams: {mid: "Levels 0–3: HTML structure and semantics, forms, CSS fundamentals, the cascade and selectors."},
  friendly: {
    Error: "The page couldn't be checked. Look for an unclosed tag or quote, then run it again.",
    TimeoutError: "The page didn't finish loading. Look for an unclosed <script> or a very large image.",
  },
  mac: `<h1>HTML &amp; CSS on your MacBook</h1>
<p class="lede">Lessons run in the app's live preview. On your Mac you'll build real sites as folders of files, edit them in <strong>VS Code</strong>, and view them in <strong>Safari</strong> or <strong>Chrome</strong>. Set this up once; every Mac mission builds on it.</p>
<div class="prose"><ol>
 <li><strong>Install VS Code</strong> from code.visualstudio.com and drag it to Applications.</li>
 <li><strong>Make a project folder.</strong> In Finder, create <code>Sites/first-site</code> in your home folder and open it in VS Code (File → Open Folder).</li>
 <li><strong>Create index.html.</strong> Type <code>!</code> and press Tab: VS Code writes a complete HTML skeleton for you (that's Emmet).</li>
 <li><strong>Live preview.</strong> Install the "Live Server" extension (or Microsoft's "Live Preview"), right-click index.html and choose "Open with Live Server". The browser refreshes every time you save.</li>
 <li><strong>Open DevTools.</strong> In Chrome press <code>⌥ ⌘ I</code>; in Safari turn on Settings → Advanced → "Show features for web developers", then <code>⌥ ⌘ I</code>. The Elements panel shows the live HTML and every CSS rule applied; you can edit styles there and see the result instantly.</li>
 <li><strong>Publish for free.</strong> Drag the folder onto Netlify Drop (app.netlify.com/drop), or push it to GitHub and connect it to Netlify as you did for your other apps.</li>
</ol></div>`,
};
