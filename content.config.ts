import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        sector: z.string(),
        stack: z.array(z.string()),
        confidential: z.boolean().default(false),
        repoLink: z.string().optional(),
    }),
});

export const collections = { projects };   