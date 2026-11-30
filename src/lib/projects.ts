import { getCollection, type CollectionEntry } from "astro:content"

export type Project = CollectionEntry<"projects">

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection("projects")
  return projects.toSorted((a, b) => a.data.order - b.data.order)
}

export function projectPath(project: Project) {
  return `/projects/${project.id}/`
}

export function projectsByStatus(projects: Project[]) {
  return {
    current: projects.filter((project) => project.data.status === "current"),
    retired: projects.filter((project) => project.data.status === "retired"),
  }
}

export function projectCard(project: Project) {
  return {
    id: project.id,
    href: projectPath(project),
    name: project.data.name,
    summary: project.data.summary,
    tags: project.data.tags,
  }
}
