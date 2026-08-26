import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const produtos = defineCollection({
  loader: glob({
    base: './src/content/produtos',
    pattern: '**/*.mdoc',
  }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      preco: z.number().nonnegative(),
      descricao: z.string(),
      categoria: z.string(),
      imagem: image(),
      disponivel: z.boolean().default(true),
      destaque: z.boolean().default(false),
    }),
});

export const collections = { produtos };
