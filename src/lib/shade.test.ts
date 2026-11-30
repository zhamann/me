import { describe, expect, it } from "bun:test"

import { shade } from "./shade"

describe("shade", () => {
  it("splits where the ink changes, and not at spaces", () => {
    expect(shade(". :@@ #\n=-")).toEqual([
      { shade: 0, text: ". :", start: 0 },
      { shade: -1, text: "@@ #\n", start: 3 },
      { shade: 1, text: "=-", start: 8 },
    ])
  })

  it("keeps every character, in order", () => {
    const text = "  .:-=\n +xoX#%@ \n\n *"
    const runs = shade(text)
    expect(runs.map((run) => run.text).join("")).toBe(text)
  })
})
