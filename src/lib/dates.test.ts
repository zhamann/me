import { describe, expect, it } from "bun:test"

import { calendarDateInUtc } from "./dates"

describe("calendarDateInUtc", () => {
  it("shows the day the date names, whatever the local zone", () => {
    expect(calendarDateInUtc(new Date("2026-03-01"))).toBe("March 1, 2026")
  })
})
