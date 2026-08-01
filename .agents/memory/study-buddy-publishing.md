---
name: Study Buddy publishing
description: Deployment build and readiness checks for the Study Buddy artifact workspace.
---

Study Buddy publishes as separate static web and API artifacts. A failed publish may show successful API/frontend builds and an image push, then fail during promotion/readiness without a useful terminal error. The API production health endpoint must respond with HTTP 200 before treating source code as the cause.

**Why:** the latest failed publish completed compilation, generated the static output, pushed the image, and the API health route passed locally; the failure was after image creation while the previous successful build remained live.

**How to apply:** inspect deployment build history and the failed build tail first. Verify the API startup command and health path locally, then retry publishing before making unrelated source changes. 