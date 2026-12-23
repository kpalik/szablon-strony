import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Zmiana pól wymaga też zmiany w .cms/site.yml.
const pliki = (typ: string) => glob({ base: `./src/content/${typ}`, pattern: '*.md' });

export const collections = {
  blog: defineCollection({
    loader: pliki('blog'),
    schema: ({ image }) => z.object({ title: z.string(), description: z.string(), date: z.coerce.date(), tags: z.array(z.string()).default([]), cover: image().optional() }),
  }),
  strony: defineCollection({
    loader: pliki('strony'),
    schema: z.object({ title: z.string(), description: z.string(), menu: z.string().optional() }),
  }),
};
