---
name: Study Buddy design direction
description: The chosen visual style for the Study Buddy app and rules for keeping it consistent.
---

Nicole chose the **"Soft & Airy"** design (July 2026) from three Canvas mockups (mockup reference: `artifacts/mockup-sandbox/src/components/mockups/study-buddy/SoftStudio.tsx`).

Tokens applied in `style.css`: off-white `#FAFAF9` background with gentle `#F6F4FF` gradient, floating white cards (24px radius, soft purple shadow `rgba(124,92,255,0.05)`), Outfit font, slate text (`#1e293b`/`#64748b`), purple accents `#7C5CFF`/`#6546E8`, pastel stat chips (orange/blue/emerald `.stat-icon`), soft dark mode (`#121217` bg, `#1E1E2A` cards).

**Why:** user-approved direction after side-by-side comparison; new UI work should match this, not the old flat-lavender look.
**How to apply:** any new page/component gets floating white rounded cards, pastel accents, and matching `body.dark-mode` rules. Never rename ids/classes used by `script.js` — Nicole hand-edits everything.
