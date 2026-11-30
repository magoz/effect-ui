---
"@effect/ui-kit": minor
---

`ToastProvider` takes `expandOnTap`: a finger's tap on the viewport expands the stack, as hovering does, while two toasts or more show, until a tap outside it or until one toast or none shows. A tap on an action that closes its toast leaves one toast collapsed, whichever of the tap and the close the provider hears first. A finger doesn't hover, so without it a phone's stack only expands with keyboard focus. Libraries that expand on `mouseenter`, such as sonner, expand on a tap through the mouse events a browser sends after it. `false` when left out.
