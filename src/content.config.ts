import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Escritos e reflexões da Aline: um arquivo .md por texto em src/content/conteudos/
const conteudos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/conteudos' }),
  schema: z.object({
    titulo: z.string(),
    data: z.coerce.date(),
    resumo: z.string().nullish().transform((v) => v ?? ''),
    tipo: z.enum(['Escrito', 'Reflexão']).nullish().transform((v) => v ?? 'Escrito'),
    rascunho: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

export const collections = { conteudos };
