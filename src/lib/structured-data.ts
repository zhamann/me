import { site } from "@/lib/site"

export function pageStructuredData(page: {
  title: string
  description: string
  url: URL
  image: URL
  published?: Date
}) {
  const person = {
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
  }
  const article = page.published && {
    "@type": "BlogPosting",
    headline: page.title,
    description: page.description,
    url: page.url,
    image: page.image,
    datePublished: page.published,
    author: person,
  }
  return { "@context": "https://schema.org", ...(article || person) }
}
