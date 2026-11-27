---
"@effect/ui-kit": patch
---

Fix picks from a `Menu` or `Select` inside a `Drawer`. A mouse or pen press on a menu item or an option started a swipe, so the pick never landed and a drag from it could dismiss the drawer. A swipe no longer starts from `[role="menuitem"]`, `"menuitemcheckbox"`, `"menuitemradio"` or `"option"`, as from a button.
