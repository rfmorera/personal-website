import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const library = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/library' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tldr: z.string().trim().optional(),
    category: z.enum(['case-studies', 'technical-notes', 'reading-notes']),
    topic: z.string(),
    date: z.coerce.date().optional(),
    order: z.number().default(0),
  }),
})

export const collections = { library }
