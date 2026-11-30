import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"
import type { APIRoute } from "astro"
import { createElement as h } from "react"
import satori from "satori"
import sharp from "sharp"

import { getPosts, type Post } from "@/lib/posts"
import { site } from "@/lib/site"

const require = createRequire(import.meta.url)

function plexSansWoffForSatori(weight: 400 | 600) {
  return readFile(
    require.resolve(
      `@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-${weight}-normal.woff`
    )
  )
}

const titleWord = (text?: string) =>
  h("span", { style: { marginRight: 24 } }, text)

export async function getStaticPaths() {
  const posts = await getPosts()
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))
}

export const GET: APIRoute<{ post: Post }> = async ({ props }) => {
  const [regular, semibold] = await Promise.all([
    plexSansWoffForSatori(400),
    plexSansWoffForSatori(600),
  ])
  const words = props.post.data.title.split(" ")
  const last = words.pop()
  const lastWordWithCursor = h(
    "div",
    { style: { display: "flex", alignItems: "center" } },
    titleWord(last),
    h("div", { style: { width: 44, height: 84, background: "#ffb86b" } })
  )

  const svg = await satori(
    h(
      "div",
      {
        style: {
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: 80,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#f4f4f3",
          fontFamily: "IBM Plex Sans",
        },
      },
      h(
        "div",
        {
          style: {
            display: "flex",
            flexWrap: "wrap",
            fontSize: 92,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: "-0.035em",
          },
        },
        ...words.map((text) => titleWord(text)),
        lastWordWithCursor
      ),
      h("div", { style: { fontSize: 36, color: "#a3a3a8" } }, site.name)
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "IBM Plex Sans", data: regular, weight: 400 },
        { name: "IBM Plex Sans", data: semibold, weight: 600 },
      ],
    }
  )

  const png = await sharp(Buffer.from(svg)).png().toBuffer()
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  })
}
