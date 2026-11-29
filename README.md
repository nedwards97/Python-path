# Python Path

A complete Python course, from your first line of code to expert level, that runs real Python in the browser. It installs as an app on iPad, iPhone and Mac and works offline after the first load.

## Deploy (GitHub + Netlify)

1. Create a new GitHub repository called `python-path`.
2. **Add file → Upload files**, drag in everything inside this folder (including the `levels` and `icons` folders), and commit.
3. In Netlify, choose **Add new site → Import an existing project → GitHub**, then pick `python-path`.
4. Leave the build command empty and set the publish directory to `.` (already set in `netlify.toml`). Deploy.

Every later update is the same: upload the changed files to GitHub, and Netlify redeploys automatically. Open copies of the app show "A new version is ready. Tap to update."

## Install on your devices

| Device | How |
|---|---|
| iPad / iPhone | Open the site in **Safari** → Share → **Add to Home Screen** |
| Mac (Safari 17+) | **File → Add to Dock** |
| Mac (Chrome) | The install icon at the right end of the address bar |

Open the app once while online so Python (about 10 MB) can download. After that, lessons, code and quizzes work offline.

## Good to know

- Progress is saved on each device separately. Use **Settings → Export / Import** to move it between devices.
- On iPhone and iPad, the home-screen app keeps its own storage, separate from Safari.

## Files

- `index.html` — the app
- `levels/` — lessons (`l*`, `x*`), details and questions (`d*`), and syllabus mapping (`curriculum.js`)
- `sw.js` — offline support (generated; its version changes whenever content changes)
- `manifest.webmanifest`, `icons/` — app name, icons and install settings
- `netlify.toml` — hosting settings
