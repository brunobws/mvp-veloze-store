import { defineCollection, z } from 'astro:content';

const produtos = defineCollection({
  type: 'content',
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
