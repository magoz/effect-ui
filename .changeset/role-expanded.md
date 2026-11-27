---
"@effect/ui": patch
---

Add `expanded` to `HtmlLocator.RoleOptions`, so a test finds a disclosure, a menu trigger or a combobox by its `aria-expanded` state: `HtmlLocator.role("button", { name: "Details", expanded: false })`. An element without `aria-expanded` matches neither `true` nor `false`.
