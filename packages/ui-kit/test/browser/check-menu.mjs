import { run } from "../../../ui-devtools/test/browser/run.mts"

await run("menu", async ({ browser, expect, failures, url }) => {
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } })
  page.on("pageerror", (error) => failures.push("page error " + String(error)))

  for (const trigger of ["menu", "combobox"]) {
    await page.goto(url + "menu.html")
    // Record focus loss even if a next-frame repair moves focus back.
    await page.evaluate(() =>
      addEventListener("focusout", (event) => {
        const to = event.relatedTarget ?? document.body
        if (!to.closest(".popup")) globalThis.left ??= to.localName
      })
    )
    // A real mouse click runs the browser's default mousedown focus, which a
    // dispatched event skips.
    await page.locator("#" + trigger).click()
    const left = await page.evaluate(() =>
      globalThis.left ??
        (document.activeElement.closest(".popup") ? null : "outside")
    )
    expect(
      left === null,
      trigger + ": a mouse open keeps focus in the popup",
      left
    )
  }

  // The press kept focus off the trigger, so the browser would ring the popup
  // and the trigger focus goes back to unless the menu asks it not to.
  await page.goto(url + "menu.html")
  await page.locator("#menu").click()
  const ringed = () =>
    page.evaluate(() => [
      document.activeElement.closest(".popup") === document.activeElement
        ? "popup"
        : document.activeElement.id,
      document.activeElement.matches(":focus-visible")
    ])
  const opened = await ringed()
  expect(
    opened[0] === "popup" && !opened[1],
    "menu: a mouse open focuses the popup without a focus ring",
    opened
  )
  await page.locator("[data-menu-item]", { hasText: "Apple" }).hover()
  const hovered = await ringed()
  expect(
    hovered[0].endsWith("-item-apple") && !hovered[1],
    "menu: the item the mouse highlights takes focus without a ring",
    hovered
  )
  // The pick opens a dialog, which takes focus from the trigger.
  await page.evaluate(() =>
    addEventListener("focusin", (event) => {
      if (event.target.id === "menu") {
        globalThis.returned = event.target.matches(":focus-visible")
      }
    })
  )
  await page.locator("[data-menu-item]", { hasText: "Apple" }).click()
  const returned = await page.evaluate(() => globalThis.returned)
  expect(
    returned === false,
    "menu: a pick by mouse gives focus back to the trigger without a ring",
    returned
  )
  await page.locator("#cancel").waitFor()
  await page.waitForFunction(() => document.activeElement.id === "cancel")
  // Past the frame the dialog moves focus in, before the next paint.
  await page.evaluate(() =>
    new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve))
    )
  )
  const confirmed = await ringed()
  expect(
    !confirmed[1],
    "menu: the dialog a pick by mouse opens takes focus without a ring",
    confirmed
  )

  // A click on a button leaves it without a ring, and the dialog it opens
  // focuses its text field, which a browser always rings.
  await page.goto(url + "menu.html")
  await page.locator("#name").click()
  await page.waitForFunction(() => document.activeElement.id === "named")
  await page.evaluate(() =>
    new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve))
    )
  )
  const named = await ringed()
  expect(
    named[1],
    "a dialog a click opens rings its text field all the same",
    named
  )

  await page.goto(url + "menu.html?decline")
  for (const trigger of ["menu", "combobox"]) {
    await page.locator("#" + trigger).click()
    const focused = await page.evaluate(() => document.activeElement.id)
    expect(
      focused === trigger,
      trigger + ": a declined mouse open focuses the trigger",
      focused
    )
  }
}, { root: import.meta.dirname })
