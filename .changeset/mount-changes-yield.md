---
"@effect/ui": patch
---

Fix a mount's `changes` Stream missing args published while its reader yields. The reader checked for unread args, then started to wait in a later step; when its fiber yielded between the two and a render published new args, those args stayed unread until the next publish, which might never come. The check and the wait now happen in one step.
