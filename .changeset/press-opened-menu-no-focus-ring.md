---
"@effect/ui-kit": patch
---

A `Menu` opened by a mouse, finger or pen press focuses its popup, the items the pointer highlights and, on a close by a press, its trigger with `focusVisible: false`. The press keeps focus off the trigger, so the browser never saw the pointer move focus and drew a focus ring on each of them. A `Dialog` (and `AlertDialog`, `Drawer`) opening while focus sits on an element that shows no focus ring moves focus in without one, so a confirm opened from such a menu's item no longer rings its first button. An item a key highlights and a dialog opened by a key keep their ring.
