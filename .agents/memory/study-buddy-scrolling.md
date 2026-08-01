---
name: Study Buddy scrolling
description: Document and mobile navigation overflow behavior for Study Buddy.
---

The Study Buddy document must remain vertically scrollable on both the app shell and authentication/profile screens. The mobile navigation drawer may temporarily lock document scrolling while open, but closing it must remove the lock from both the body and document element.

**Why:** a stale global overflow lock can make the whole app appear frozen, especially after auth transitions or responsive navigation state changes.

**How to apply:** preserve `overflow-y: auto` on the document, keep auth overlays independently scrollable, and make mobile navigation open/close state explicit rather than relying on a persistent global class.