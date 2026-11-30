---
"@effect/ui-kit": patch
---

A `VirtualList` with a smooth `followEnd` turns off the browser's scroll anchoring on its viewport. The list keeps its anchor itself, and the browser's anchoring on an element around the list, such as a column that wraps it, held a growing end in place, so the end was jumped to before the glide could start.
