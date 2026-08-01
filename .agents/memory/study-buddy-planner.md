---
name: Study Buddy planner
description: Study Planner behavior and persistence.
---

The Study Planner asks for the user's own subject, assignment or test name, test date, and desired total hours. It generates a dated daily schedule, weights more focus toward the test date, and saves the latest plan locally.

**Why:** The app is a plain client-side study tracker, so a useful planner should work immediately without a backend and remain available after reloads.

**How to apply:** Keep planner inputs compatible with the custom subject list and preserve the local saved-plan behavior when extending the planner.