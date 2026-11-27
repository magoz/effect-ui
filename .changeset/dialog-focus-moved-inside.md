---
"@effect/ui-kit": patch
---

Fix `Dialog` (and `Drawer`, `AlertDialog`) taking focus away from a field the user focused right after it opened. A frame after opening, the dialog moved focus to its first tabbable element even when focus had already moved inside since it showed, so a quick click or a test's `fill` right after opening could type into the first field instead. Focus moved inside before that frame, by anything but the kit, now stays.
