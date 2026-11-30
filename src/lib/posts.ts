import { getCollection, type CollectionEntry } from "astro:content"

export type Post = CollectionEntry<"posts">

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("posts")
  return posts.toSorted(
    (a, b) => b.data.published.getTime() - a.data.published.getTime()
  )
}

export function postPath(post: Post) {
  return `/blog/${post.id}/`
}
