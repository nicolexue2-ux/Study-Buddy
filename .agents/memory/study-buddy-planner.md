---
name: Study Buddy planner
description: Study Planner behavior and persistence.
---

The Study Planner asks for the user's own subject, assignment or test name, test date, and desired total hours. It generates dated daily schedules, weights more focus toward the test date, supports multiple saved plans with compact expandable titles, and lets users mark each plan day complete.

**Why:** The app is a plain client-side study tracker, so a useful planner should work immediately without a backend, remain available after reloads, and support planning for multiple assignments or tests.

**How to apply:** Keep planner inputs compatible with the custom subject list, reset the form after successful plan creation, preserve all saved plans locally, persist each day's completion checkbox, use the class/assignment title as the expansion control when multiple plans exist, and give each saved plan its own clear action.