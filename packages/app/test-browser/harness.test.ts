import { describe, expect, test } from "bun:test"

describe("browser test harness", () => {
  test("happy-dom globals are registered by the preload", () => {
    expect(typeof window).toBe("object")
    expect(typeof document).toBe("object")
    expect(document.createElement("div").tagName).toBe("DIV")
  })

  test("solid-js resolves to its browser entry under --conditions=browser", async () => {
    const solid = await import("solid-js")
    expect(typeof solid.createSignal).toBe("function")
    const [get, set] = solid.createSignal(1)
    set(get() + 1)
    expect(get()).toBe(2)
  })
})
