---
"@effect/ui": minor
"@effect/ui-kit": minor
---

`VirtualList`'s `scrollTo` takes `behavior: "smooth"`: on the web, a request for the end glides there once the list is placed, as a smooth `followEnd` does, for a chat's send or "Scroll to bottom". `"instant"` jumps even with a smooth `followEnd`; a request that names no behavior moves as `followEnd` does. Placing the list, a `dataset` change and reduced motion still jump, and requests for an item or an offset are unchanged. A scroll made just before a request, whose event fires after it, is where the request starts from and no longer drops it.
