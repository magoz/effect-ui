---
"@effect/ui": patch
---

Name a `<button>` from the `<label>` that wraps it or points at it with `for`, before its content, as browsers do. `HtmlLocator.role("switch", { name: "Notifications" })` now finds `<label>Notifications <button role="switch"></button></label>`, which `HtmlLocator.label` already found.
