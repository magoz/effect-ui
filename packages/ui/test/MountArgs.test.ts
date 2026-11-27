import * as mountArgs from "@effect/ui/internal/mountArgs"
import { assert, describe, it } from "@effect/vitest"
import { Effect, Fiber, References, Stream } from "effect"

describe("mountArgs", () => {
  it.effect("a reader gets args published while it yields before it waits", () =>
    Effect.gen(function*() {
      // The reader yields after every step, and new args come after a growing number of the test's
      // yields, so one of them lands between the reader finding nothing unread and starting to wait.
      const missed: Array<number> = []
      for (let yields = 0; yields < 40; yields++) {
        const args = mountArgs.make(0)
        const seen: Array<unknown> = []
        const reader = yield* Effect.forkChild(
          Stream.runForEach(
            mountArgs.changes(args),
            (n) => Effect.sync(() => seen.push(n))
          ).pipe(
            Effect.provideService(References.MaxOpsBeforeYield, 1)
          ),
          { startImmediately: true }
        )
        for (let i = 0; i < yields; i++) yield* Effect.yieldNow
        mountArgs.publish(args, 1)
        for (let i = 0; i < 100; i++) yield* Effect.yieldNow
        if (seen.at(-1) !== 1) missed.push(yields)
        yield* Fiber.interrupt(reader)
      }
      assert.deepStrictEqual(missed, [])
    }))
})
