import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const eintraege = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/eintraege' }),
  schema: z.object({
    name: z.string().min(1),
    branchen: z.array(z.string().min(1)).min(1),
    ort: z.string().min(1).optional(),
    adresse: z
      .object({
        strasse: z.string().min(1),
        zusatz: z.string().min(1).optional(),
        plz: z.string().min(1).optional(),
      })
      .optional(),
    lat: z.number().optional(),
    lng: z.number().optional(),
    telefon: z.string().min(1).optional(),
    email: z.string().email().optional(),
    website: z.string().url().optional(),
    netzwerk: z.string().min(1).optional(),
    logo: z.string().min(1).optional(),
    tags: z.array(z.string().min(1)).default([]),
    status: z.enum(['aktiv', 'entwurf', 'archiviert']).default('aktiv'),
    kurztext: z.string().min(1),
    stand: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }),
});

const branchen = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/branchen' }),
  schema: z.object({
    name: z.string().min(1),
    beschreibung: z.string().min(1).optional(),
    reihenfolge: z.number().default(100),
  }),
});

const orte = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/orte' }),
  schema: z.object({
    name: z.string().min(1),
    region: z.string().min(1).optional(),
    land: z.string().length(2),
  }),
});

export const collections = { eintraege, branchen, orte };
