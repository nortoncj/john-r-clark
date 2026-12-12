import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string(),
      type: z.string(),
      order: z.number().default(0),
      image: image().optional(),
      imageAlt: z.string().optional(),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      caption: z.string(),
      image: image(),
      alt: z.string(),
      order: z.number().default(0),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      date: z.coerce.date(),
      draft: z.boolean().default(false),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

export const collections = { services, gallery, blog };
