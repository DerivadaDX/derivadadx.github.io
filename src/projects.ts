import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "./i18n";

export type Project = CollectionEntry<"projects">;

/** Slug de un proyecto, independiente del idioma: `es/cake-cutting-cli` → `cake-cutting-cli`. */
export function projectSlug(project: Project): string {
  return project.id.split("/").slice(1).join("/");
}

/** Proyectos de un idioma, ordenados por `order`. */
export async function getProjects(locale: Locale): Promise<Project[]> {
  const projects = await getCollection("projects", (project) => project.id.startsWith(`${locale}/`));
  return projects.sort((a, b) => a.data.order - b.data.order);
}
