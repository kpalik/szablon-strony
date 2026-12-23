import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Zmiana pól wymaga też zmiany w .cms/site.yml.
const pliki = (typ: string) => glob({ base: `./src/content/${typ}`, pattern: '*.md' });

export const collections = {
  cechy: defineCollection({
    loader: pliki('cechy'),
    schema: z.object({ title: z.string(), kolejnosc: z.string().default('50') }),
  }),
  pytania: defineCollection({
    loader: pliki('pytania'),
    schema: z.object({ title: z.string(), kolejnosc: z.string().default('50') }),
  }),
  aktualnosci: defineCollection({
    loader: pliki('aktualnosci'),
    schema: ({ image }) => z.object({ title: z.string(), description: z.string(), date: z.coerce.date(), cover: image().optional() }),
  }),
  strony: defineCollection({
    loader: pliki('strony'),
    schema: z.object({ title: z.string(), description: z.string(), menu: z.string().optional() }),
  }),
};
