import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    order: z.number().optional(),
    image: image().optional(),
    authors: z.array(z.string()).default(['rin']),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    year: z.string(),
    role: z.string(),
    status: z.string(),
    tags: z.array(z.string()).default([]),
    live: z.string().url().optional(),
    source: z.string().url().optional(),
    cover: image().optional(),
    coverAlt: z.string().default(''),
    accent: z.enum(['green', 'yellow', 'aqua', 'purple', 'orange']).default('yellow'),
    art: z.enum(['skill', 'generic']).default('generic'),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
