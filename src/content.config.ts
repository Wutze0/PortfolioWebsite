// 1. Import utilities from `astro:content`
import { defineCollection } from 'astro:content';

// 2. Import loader(s)
import { glob, file } from 'astro/loaders';

// 3. Import Zod
import { z } from 'astro/zod';

// 4. Define a `loader` and `schema` for each collection
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      state: z.string(),
      updatedDate: z.coerce.date().optional(),
      image: image().optional(),
    }),
});

const badges_and_certificates = defineCollection({
  loader: file('./src/content/badges_and_certificates.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issuer: z.string(),
      date: z.coerce.date(),
      image: image(),
    }),
});


// 5. Export a single `collections` object to register your collection(s)
export const collections = { projects, badges_and_certificates };