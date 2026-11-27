---
"@effect/ui-kit": patch
---

Fix `Select` staying open when Escape is pressed right after it opens. The popup takes focus a frame after opening, and until then keys go to the trigger, which ignored Escape: the popup and its modal blocker stayed, and the next press outside only closed them. The trigger now closes an open `Select` on Escape with reason `"escape-key"`, and prevents the key's default so a dialog around it stays open.
