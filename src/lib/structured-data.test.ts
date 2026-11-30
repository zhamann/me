import { describe, expect, it } from "bun:test"

import { site } from "./site"
import { pageStructuredData } from "./structured-data"

const page = {
  title: "A post",
  description: "What it says.",
  url: new URL("https://zhamann.com/blog/a-post/"),
  image: new URL("https://zhamann.com/blog/a-post.png"),
}

describe("pageStructuredData", () => {
  it("describes the person on pages that aren't articles", () => {
    expect(pageStructuredData(page)).toMatchObject({
      "@type": "Person",
      name: site.name,
    })
  })

  it("describes a post by that person when it has a date", () => {
    const published = new Date("2026-03-01")
    expect(pageStructuredData({ ...page, published })).toMatchObject({
      "@type": "BlogPosting",
      headline: "A post",
      datePublished: published,
      author: { name: site.name },
    })
  })
})
