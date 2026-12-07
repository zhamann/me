import { describe, expect, it } from "bun:test"

import { isWideCard } from "./wide-cards"

function widths(count: number) {
  return Array.from({ length: count }, (_, index) => isWideCard(index, count))
}

describe("isWideCard", () => {
  it("widens only the first card when the rest pair up", () => {
    expect(widths(5)).toEqual([true, false, false, false, false])
  })

  it("also widens the last card when it would sit alone", () => {
    expect(widths(6)).toEqual([true, false, false, false, false, true])
  })

  it("widens a lone card", () => {
    expect(widths(1)).toEqual([true])
  })

  it("stacks two cards at full width", () => {
    expect(widths(2)).toEqual([true, true])
  })
})
