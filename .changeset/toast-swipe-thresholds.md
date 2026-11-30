---
"@effect/ui-kit": minor
---

`ToastProvider` takes `swipeThresholds` (`ToastSwipeThresholds`): the px a drag moves before it locks its axis, the dismiss distance, how a shorter release still dismisses (`ToastSwipeVelocity`: `Release`, still moving fast enough as it's let go, the default; or `Average`, the whole drag's average speed, at any distance) and how a drag against the allowed directions resists (`ToastSwipeResistance`: `Power`, the default square root, or `Falloff`). Left out, each keeps today's value, so a toast can swipe as another library's does (sonner's: a 1px lock, 45px, an average over 0.11px/ms, a falloff of 1.5 and 20).
