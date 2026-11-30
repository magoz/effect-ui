---
"@effect/ui": minor
"@effect/ui-kit": minor
---

`VirtualList`'s `scrollTo` takes `behavior: "smooth"`: on the web, a request for the end glides there once the list is placed, as a smooth `followEnd` does, for a chat's send or "Scroll to bottom". Placing the list, a `dataset` change and reduced motion still jump, and requests for an item or an offset are unchanged.
