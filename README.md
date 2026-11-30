# Code Path

Complete programming courses, from your first line of code to expert level. Python is ready; more languages are added as each full course is finished. Courses that can run in a browser (Python, JavaScript, TypeScript, SQL, HTML & CSS) run real code inside the app. It installs as an app on iPad, iPhone and Mac and works offline after the first load.

## Deploy (GitHub + Netlify)

1. Use your existing `python-path` repository (or create one).
2. **Add file → Upload files**, drag in everything inside this folder (including the `courses`, `netlify` and `icons` folders), and commit. If you uploaded an earlier version, delete the old `levels` folder.
3. In Netlify, choose **Add new site → Import an existing project → GitHub**, then pick `python-path`.
4. Leave the build command empty and set the publish directory to `.` (already set in `netlify.toml`). Deploy.

Accounts and sync need no extra setup: Netlify installs the one dependency from `package.json`, runs the server code in `netlify/functions/api.mjs`, and stores accounts and progress in Netlify Blobs (built into every Netlify site). The sign-in key is created automatically the first time someone signs up.

Every later update is the same: upload the changed files to GitHub, and Netlify redeploys automatically. Open copies of the app show "A new version is ready. Tap to update."

## Install on your devices

| Device | How |
|---|---|
| iPad / iPhone | Open the site in **Safari** → Share → **Add to Home Screen** |
| Mac (Safari 17+) | **File → Add to Dock** |
| Mac (Chrome) | The install icon at the right end of the address bar |

Open the app once while online so Python (about 10 MB) can download. After that, lessons, code and quizzes work offline.

## Accounts and sync

Create an account in **Settings → Sync across your devices**, then sign in with the same email on every device.

- Everything saves on the device first, so the app works fully offline. Changes sync a few seconds after you make them, every minute while the app is open, when you leave the app, and as soon as the device reconnects.
- Work done offline on two devices is merged, not overwritten. Completed lessons, answered questions and streak days from both devices are kept. XP from both is added together. Best scores keep the highest. Notes and code drafts keep the most recent edit.
- When you create the account you get a **recovery code**. Save it: it's how you reset a forgotten password.
- Reset or Import while signed in applies to every device on the account.
- Passwords are stored as salted scrypt hashes. After 10 wrong attempts, sign-in locks for 15 minutes.

## Files

- `index.html` — the app
- `catalog.js` — every language, its status and where its code runs
- `launcher.js` — the app home screen
- `courses/<language>/` — each course: lessons (`l*`, `x*`), details and questions (`d*`), syllabus mapping (`curriculum.js`)
- `sw.js` — offline support (generated; its version changes whenever content changes)
- `manifest.webmanifest`, `icons/` — app name, icons and install settings
- `netlify/functions/api.mjs` — accounts and sync server; `netlify/lib/merge.mjs` and `sync-merge.js` hold the shared merge rules
- `package.json` — server dependency (Netlify Blobs)
- `netlify.toml` — hosting settings
