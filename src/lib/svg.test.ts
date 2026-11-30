import { describe, expect, it } from "bun:test"

import { silhouetteInCurrentColor } from "./svg"

describe("silhouetteInCurrentColor", () => {
  it("keeps the shapes and drops their own colors, titles and styles", () => {
    const source =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>Logo</title><style>.a{fill:red}</style><path class="a" fill="#f00" d="M0 0h24v24H0z"/></svg>'
    expect(silhouetteInCurrentColor(source)).toEqual({
      viewBox: "0 0 24 24",
      body: '<path d="M0 0h24v24H0z"/>',
    })
  })

  it("leaves no style element behind when one is hidden inside another", () => {
    const source =
      '<svg viewBox="0 0 1 1"><sty<style>x</style>le>y</style><path d="M0 0"/></svg>'
    expect(silhouetteInCurrentColor(source).body).toBe('<path d="M0 0"/>')
  })
})
