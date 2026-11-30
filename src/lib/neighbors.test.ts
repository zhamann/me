import { describe, expect, it } from "bun:test"

import { withNeighbors } from "./neighbors"

describe("withNeighbors", () => {
  it("wraps around at both ends", () => {
    expect(withNeighbors(["a", "b", "c"])).toEqual([
      { item: "a", previous: "c", next: "b" },
      { item: "b", previous: "a", next: "c" },
      { item: "c", previous: "b", next: "a" },
    ])
  })

  it("makes a lone item its own neighbor", () => {
    expect(withNeighbors(["a"])).toEqual([
      { item: "a", previous: "a", next: "a" },
    ])
  })
})
