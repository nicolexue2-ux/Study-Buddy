---
name: Study Buddy cloud sync
description: Authentication and cross-device progress-sync constraints for Study Buddy.
---

Study Buddy uses Replit-managed Clerk for browser-cookie authentication and a single PostgreSQL progress record keyed by the Clerk user ID. The existing localStorage state is restored only after the authenticated cloud record is loaded, then debounced localStorage writes sync back to that record.

**Why:** the app is intentionally plain HTML/JavaScript, so loading the legacy script before auth restoration could overwrite cloud state; the user also needs the same progress on multiple devices.

**How to apply:** preserve cookie-based browser requests without bearer tokens. When changing Clerk’s prebuilt UI, register its constructor through the `clerkUICtor` option passed to `clerk.load`, not only the `Clerk` constructor options. Keep the mounted sign-in/sign-up component stable while Clerk changes its verification hash; remount only when switching between sign-in and sign-up.