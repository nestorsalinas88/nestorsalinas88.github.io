import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(), // omitted = present
    location: z.string().optional(),
    track: z.enum(['product', 'engineering', 'consulting', 'earlier']),
    highlights: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    category: z.enum(['Product', 'Consulting', 'Volunteer']),
    summary: z.string(),
    role: z.string(),
    stack: z.array(z.string()).default([]),
    url: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    // false = drafted copy that still needs Nestor's review (see README).
    confirmed: z.boolean().default(false),
  }),
});

export const collections = { experience, projects };
