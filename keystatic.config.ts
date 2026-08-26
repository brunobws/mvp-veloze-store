import { collection, config, fields } from '@keystatic/core';

const useCloud = import.meta.env.PUBLIC_KEYSTATIC_STORAGE === 'cloud';
const cloudProject = import.meta.env.PUBLIC_KEYSTATIC_CLOUD_PROJECT as `${string}/${string}` | undefined;

if (useCloud && !cloudProject) {
  throw new Error('PUBLIC_KEYSTATIC_CLOUD_PROJECT deve usar o formato equipe/projeto.');
}

export default config({
  storage: useCloud ? { kind: 'cloud' } : { kind: 'local' },
  ...(useCloud && cloudProject ? { cloud: { project: cloudProject } } : {}),
  ui: {
    brand: {
      name: 'VelozeWeb Catalog Starter',
    },
    navigation: {
      Conteudo: ['produtos'],
    },
  },
  collections: {
    produtos: collection({
      label: 'Produtos',
      slugField: 'nome',
      path: 'src/content/produtos/*',
      columns: ['nome', 'preco', 'categoria', 'disponivel', 'destaque'],
      format: {
        contentField: 'content',
      },
      schema: {
        nome: fields.slug({
          name: {
            label: 'Nome',
            validation: { isRequired: true },
          },
        }),
        preco: fields.number({
          label: 'Preco',
          validation: { isRequired: true, min: 0 },
        }),
        descricao: fields.text({
          label: 'Descricao',
          multiline: true,
          validation: { isRequired: true },
        }),
        categoria: fields.text({
          label: 'Categoria',
          validation: { isRequired: true },
        }),
        imagem: fields.image({
          label: 'Imagem',
          directory: 'src/assets/images/produtos',
          publicPath: '@assets/images/produtos/',
          validation: { isRequired: true },
        }),
        disponivel: fields.checkbox({
          label: 'Disponivel',
          defaultValue: true,
        }),
        destaque: fields.checkbox({
          label: 'Destaque',
          defaultValue: false,
        }),
        content: fields.emptyContent({ extension: 'mdoc' }),
      },
    }),
  },
});
