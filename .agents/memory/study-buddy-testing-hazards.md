---
name: Study Buddy testing hazards
description: Recurring causes of false e2e test failures in this project
---

- The environment snapshot's "Today is ..." date lags the real system date. **Why:** two e2e runs failed only because the test used a stale "today" for date-sensitive features (today-only progress). **How to apply:** run `date` before writing any test plan that enters or compares dates.
- The user (Nicole) edits files live in her editor while tests run; Vite reloads the page mid-test, sometimes with transiently broken syntax, wiping in-page state and failing tests spuriously. **Why:** a passing feature failed e2e purely due to a mid-edit reload. **How to apply:** on unexpected test failure, check browser console logs for syntax errors and `node --check` the file before assuming the feature is broken; re-read files before editing.

**User edits can silently revert prior fixes.** The dark-mode localStorage key casing bug ("DarkMode" vs "darkMode") was fixed once and later reappeared after the user's own edits. When debugging, re-check previously fixed spots (localStorage key names, duplicate consts, unclosed HTML tags in Settings/profile markup) instead of assuming past fixes still hold.
- Vite's production build warns about the intentional classic `<script src="script.js">`; the build still succeeds and the browser runs the script normally.
- Static production builds need an explicit Vite asset emission for the root classic script; otherwise the rewrite serves `index.html` at `/script.js`, leaving the published UI visible but noninteractive.
