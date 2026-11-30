import { UiSchema } from "@effect/ui"
import { Combobox, Dialog, Menu } from "@effect/ui-kit"
import { BrowserHost, Html, HtmlScheduler } from "@effect/ui/html"
import { Effect, Layer, Schema } from "effect"

const items = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" }
]

const Message = UiSchema.TaggedEnum({
  Toggled: {
    which: Schema.Literals(["menu", "combobox", "confirm", "named"]),
    open: Schema.Boolean
  }
})
const toggle = (which: "menu" | "combobox" | "confirm" | "named") => ({
  RequestedOpen: () => Message.Toggled({ which, open: true }),
  RequestedClose: () => Message.Toggled({ which, open: false })
})
const ignored = () => undefined

const Page = Html.component({
  name: "Page",
  props: Schema.Struct({ decline: Schema.Boolean }),
  model: Schema.Struct({
    menu: Schema.Boolean,
    combobox: Schema.Boolean,
    confirm: Schema.Boolean,
    named: Schema.Boolean
  }),
  message: Message
}).make({
  init: () => ({ menu: false, combobox: false, confirm: false, named: false }),
  update: {
    Toggled: ($, { open, which }) =>
      $.evolve({ [which]: open && !$.props.decline })
  },
  view: (h, model) =>
    h.div(
      Menu(h, {
        props: { open: model.menu, items },
        onEmit: {
          ...toggle("menu"),
          // A pick opens a dialog, as a delete asks to confirm.
          Picked: () => Message.Toggled({ which: "confirm", open: true }),
          Highlighted: ignored,
          RequestedQuery: ignored,
          Settled: ignored
        },
        view: (menu) =>
          h.div(
            menu.trigger({ element: h.button.attr("id", "menu") }).children(
              "Menu"
            ),
            menu.positioner(h.div).children(
              menu.popup(h.div.class("popup")).children(
                ...items.map(({ label, value }) =>
                  menu.item({ element: h.div, value }).children(label)
                )
              )
            )
          )
      }),
      Dialog(h, {
        key: "confirm",
        props: { open: model.confirm },
        onEmit: { ...toggle("confirm"), Settled: ignored },
        view: (dialog) =>
          h.div(
            dialog.portal(h.div)?.children(
              dialog.popup(h.div).children(
                dialog.initialFocus(dialog.close(h.button.attr("id", "cancel")))
                  .children("Cancel")
              )
            )
          )
      }),
      // A button that opens a dialog with a text field, which rings it.
      h.button.attr("id", "name").on(
        "click",
        Message.Toggled({ which: "named", open: true })
      ).children("Name"),
      Dialog(h, {
        key: "named",
        props: { open: model.named },
        onEmit: { ...toggle("named"), Settled: ignored },
        view: (dialog) =>
          h.div(
            dialog.portal(h.div)?.children(
              dialog.popup(h.div).children(h.input.attr("id", "named"))
            )
          )
      }),
      Combobox(h, {
        props: {
          open: model.combobox,
          inputValue: "",
          value: null,
          items,
          inputInPopup: true
        },
        onEmit: {
          ...toggle("combobox"),
          Picked: ignored,
          RequestedInputValue: ignored,
          Highlighted: ignored,
          Settled: ignored
        },
        view: (combobox) =>
          h.div(
            combobox.trigger(h.button.attr("id", "combobox")).children(
              combobox.value(h.span)
            ),
            combobox.positioner(h.div).children(
              combobox.popup(h.div.class("popup")).children(
                combobox.input(h.input),
                combobox.list(h.div).children(
                  ...combobox.items.map(({ label, value }) =>
                    combobox.item({ element: h.div, value }).children(label)
                  )
                )
              )
            )
          )
      })
    )
})

BrowserHost.mount(
  Page,
  { decline: new URLSearchParams(location.search).has("decline") },
  document.getElementById("root")!
).pipe(
  // Mount during mousedown, before the browser's default focus action.
  Layer.provide(HtmlScheduler.layer({ budget: "1 second" })),
  Layer.launch,
  Effect.runFork
)
