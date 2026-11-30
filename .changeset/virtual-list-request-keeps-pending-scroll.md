---
"@effect/ui-kit": patch
---

A `VirtualList` request that glides takes a scroll made just before it, whose event hasn't fired yet: it starts from there, and the late event no longer reads as a move that drops the request.
