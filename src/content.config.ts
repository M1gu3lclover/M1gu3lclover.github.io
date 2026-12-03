import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    sector: z.string(),
    role: z.string(),
    year: z.string(),
    order: z.number().default(99),
    stack: z.array(z.string()),
    highlights: z.array(z.string()).default([]),
    confidential: z.boolean().default(false),
    liveUrl: z.string().url().optional(),
    repoLink: z.string().url().optional(),
    diagram: z.enum(["health-architecture", "cacao-trade", "cacao-brand"]).optional(),
  }),
});

export const collections = { projects };
