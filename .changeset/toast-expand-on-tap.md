---
"@effect/ui-kit": minor
---

`ToastProvider` takes `expandOnTap`: a finger's or pen's tap on the viewport (lifted within 10px of its press) expands the stack, as hovering does, until a tap outside it or until closing toasts leaves one or none. The tap counts at its `pointerup`, before the click that follows, so a tap on an action that closes its toast expands first and the close then collapses the stack with one toast left. A drag, a press held 500ms or more (a browser sends a context menu then, not a click), a cancelled press and a pen that hovered before touching never count; a hovering pen expands the stack as a mouse does. A finger doesn't hover, so without it a phone's stack only expands with keyboard focus. Libraries that expand on `mouseenter`, such as sonner, expand on a tap through the mouse events a browser sends after it. `false` when left out.
