---
name: Study Buddy planner
description: Study Planner behavior and persistence.
---

The Study Planner asks for the user's own subject, assignment or test name, test date, and desired total hours. It generates dated daily schedules, weights more focus toward the test date, supports multiple saved plans, and lets users mark each plan day complete.

**Why:** The app is a plain client-side study tracker, so a useful planner should work immediately without a backend, remain available after reloads, and support planning for multiple assignments or tests.

**How to apply:** Keep planner inputs compatible with the custom subject list, reset the form after successful plan creation, preserve all saved plans locally, and persist each day's completion checkbox.