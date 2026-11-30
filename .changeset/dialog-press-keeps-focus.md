---
"@effect/ui-kit": patch
---

A modal `Dialog`, `AlertDialog`, `Drawer` or `Popover` keeps focus inside when a press lands in its portal outside the popup (its backdrop or viewport). The press's `mousedown` used to move focus to the nearest focusable element around the portal, out of the open modal, when the portal is drawn inside such an element.
