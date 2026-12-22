import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog yazıları: src/content/blog/<slug>.md
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    services: z.array(z.string()).default([]), // ilgili hizmet sayfaları (src/data/services.ts slug'ları), en ilgilisi başta
    related: z.array(z.string()).default([]), // yazının altındaki "Diğer yazılar" için seçilen yazılar (blog slug'ları)
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
