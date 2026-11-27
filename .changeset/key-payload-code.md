---
"@effect/ui": patch
---

Add `code` to `Html.KeyPayload`: the key's physical place on the keyboard, such as `"KeyW"` or `"Digit1"`, from `KeyboardEvent.code`. `key` depends on the layout and the modifiers (Option+W on a Mac gives `"∑"`, and the digit row on AZERTY gives `"&"`), so a shortcut that stays put across layouts can match `code` instead. Events without a code, and Scene and Play key steps that don't set one, report `""`.
