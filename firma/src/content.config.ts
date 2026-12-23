import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Zmiana pól wymaga też zmiany w .cms/site.yml.
const pliki = (typ: string) => glob({ base: `./src/content/${typ}`, pattern: '*.md' });

export const collections = {
  oferta: defineCollection({
    loader: pliki('oferta'),
    schema: ({ image }) =>
      z.object({ title: z.string(), description: z.string(), kategoria: z.string().default(''), cena: z.string().default(''), kolejnosc: z.string().default('50'), cover: image().optional() }),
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
