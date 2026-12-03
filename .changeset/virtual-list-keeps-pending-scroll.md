---
"@effect/ui-kit": patch
---

`VirtualList` keeps a scroll whose event hasn't fired yet when a layout sync runs first, also outside a glide: a held `scrollTo` request is dropped and following stops, as the scroll's event would do, instead of the request or the follow scrolling back over it. A scroll the list clamped by shrinking is taken as where the list left it, so a growth after it doesn't read as a move, and a list shorter than its viewport no longer reads as moved.
