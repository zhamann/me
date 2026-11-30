import { describe, expect, it } from "bun:test"

import { splitOutHyphenatedWords } from "./typography"

describe("splitOutHyphenatedWords", () => {
  it("puts each hyphenated word in an odd part", () => {
    expect(splitOutHyphenatedWords("A self-hosted, ad-free app")).toEqual([
      "A ",
      "self-hosted,",
      " ",
      "ad-free",
      " app",
    ])
  })
})
