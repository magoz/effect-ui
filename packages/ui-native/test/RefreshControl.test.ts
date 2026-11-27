import { RefreshControl } from "@effect/ui-native/kit"
import * as Native from "@effect/ui-native/Native"
import * as Renderer from "@effect/ui/Renderer"
import * as UiSchema from "@effect/ui/UiSchema"
import * as Schema from "effect/Schema"
import { assert, describe, it } from "vitest"
import * as FakeFabric from "./utils/FakeFabric.ts"

const Message = UiSchema.TaggedEnum({
  Pulled: {},
  Loaded: {},
  Toggled: {}
})

const Feed = Native.component({
  name: "Feed",
  model: Schema.Struct({
    pulls: Schema.Number,
    loading: Schema.Boolean,
    refreshable: Schema.Boolean
  }),
  message: Message
}).make({
  init: () => ({ pulls: 0, loading: false, refreshable: true }),
  update: {
    // Only the first pull starts loading.
    Pulled: ($) =>
      $.evolve({ pulls: (pulls) => pulls + 1, loading: $.model.pulls === 0 }),
    Loaded: ($) => $.evolve({ loading: false }),
    Toggled: ($) => $.evolve({ refreshable: (on) => !on })
  },
  view: (h, model) =>
    h.view.children(
      h.scroll.style({ flex: 1, margin: 4, backgroundColor: "white" }).children(
        model.refreshable &&
          RefreshControl(h)
            .refreshing(model.loading)
            .style({ colors: ["red"] })
            .on("refresh", Message.Pulled()),
        h.text.children("Row")
      )
    )
})

const setup = (os: string) =>
  FakeFabric.mount(
    (root) => Renderer.mount(Feed, {}, root),
    (color) => `processed ${String(color)}`,
    os
  )

describe("RefreshControl", () => {
  it("wraps the scroll view on Android, taking its outer layout, and keeps refreshing controlled", async () => {
    const { fabric, find, printed, root, settle } = await setup("android")
    assert.strictEqual(
      printed(),
      "<RCTView><AndroidSwipeRefreshLayout><RCTScrollView><RCTScrollContentView><RCTText>Row</></></></></>"
    )
    const control = () => find(FakeFabric.byName("AndroidSwipeRefreshLayout"))
    const scroll = find(FakeFabric.byName("RCTScrollView"))
    assert.deepStrictEqual(control().props, {
      flex: 1,
      margin: 4,
      refreshing: false,
      colors: ["processed red"],
      onRefresh: true
    })
    assert.deepStrictEqual(scroll.props, {
      overflow: "scroll",
      backgroundColor: "processed white",
      flexGrow: 1,
      flexShrink: 1,
      nestedScrollEnabled: true
    })

    // Native shows the indicator when the pull starts, so taking it sends
    // nothing; stopping it, or rejecting a pull, tells native.
    const tag = control().tag
    fabric.emit(control(), "topRefresh", {})
    await settle()
    root.send(Message.Loaded())
    await settle()
    fabric.emit(control(), "topRefresh", {})
    await new Promise((resolve) => setTimeout(resolve, 10))
    assert.deepStrictEqual(fabric.commands, [
      [tag, "setNativeRefreshing", [false]],
      [tag, "setNativeRefreshing", [false]]
    ])

    root.send(Message.Toggled())
    await settle()
    assert.strictEqual(
      printed(),
      "<RCTView><RCTScrollView><RCTScrollContentView><RCTText>Row</></></></>"
    )
    const unwrapped = find(FakeFabric.byName("RCTScrollView"))
    assert.notStrictEqual(unwrapped.tag, scroll.tag)
    assert.deepStrictEqual(unwrapped.props, {
      overflow: "scroll",
      backgroundColor: "processed white",
      flex: 1,
      margin: 4
    })
  })

  it("attaches a hidden view inside the scroll view on iOS", async () => {
    const { find, printed } = await setup("ios")
    assert.strictEqual(
      printed(),
      "<RCTView><RCTScrollView><RCTScrollContentView><PullToRefreshView></><RCTText>Row</></></></>"
    )
    assert.strictEqual(
      find(FakeFabric.byName("PullToRefreshView")).props.position,
      "absolute"
    )
    assert.strictEqual(find(FakeFabric.byName("RCTScrollView")).props.margin, 4)
  })
})
