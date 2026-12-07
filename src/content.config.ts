import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const link = z.object({
  label: z.string(),
  url: z.url(),
});

/** Proyectos, un archivo por idioma: `src/content/projects/<idioma>/<slug>.md`. */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().int(),
    links: z.array(link).min(1),
  }),
});

/** Texto de la página "Sobre mí", un archivo por idioma: `src/content/about/<idioma>.md`. */
const about = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/about" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { projects, about };
