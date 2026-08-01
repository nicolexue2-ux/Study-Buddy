---
name: Study Buddy reminders
description: Notification and sound behavior for Study Buddy reminders.
---

Study Buddy reminders are intentionally client-side: browser notifications run while the app is open, and reminder state/settings use localStorage. Timer completion sounds use the browser Web Audio API.

**Why:** This is a plain static HTML/CSS/JavaScript app without a server-side notification worker or push subscription flow.

**How to apply:** Keep the Settings copy clear that reminders require the app to remain open; any future background notification feature would require a separate service worker/push architecture.