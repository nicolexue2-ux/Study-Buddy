---
name: Study Buddy onboarding
description: First-login profile completion and logout behavior for Study Buddy.
---

The first authenticated visit shows a required profile setup form for name, role, and bio. The study app shell is not loaded until the profile is saved. Logout is available from the sidebar and Settings, saves pending progress first, clears browser-local user state, and preserves the cloud record for the next sign-in.

**Why:** users asked to establish their profile before using the study pages, while their progress must remain available across devices and future sessions.

**How to apply:** keep profile completion before importing the legacy Study Buddy script. Treat the presence of the saved username in the authenticated cloud/local progress state as the completion marker; do not delete the server record during logout.