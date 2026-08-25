# Contexto do projeto - Veloze Store

## Objetivo

MVP de catalogo de produtos para a Veloze Store. O site publico mostra produtos e leva o cliente ao WhatsApp. O painel Keystatic permite cadastrar e editar produtos durante o desenvolvimento.

## Repositorio

- GitHub: `https://github.com/brunobws/mvp-veloze-store`
- Branch principal: `main`
- Ultima publicacao configurada: GitHub Actions para Hostinger via FTP

## Como abrir em outro computador

```bash
git clone https://github.com/brunobws/mvp-veloze-store.git
cd mvp-veloze-store
npm install
npm run dev
```

Abra:

- Site local: `http://127.0.0.1:4321/`
- Painel local: `http://127.0.0.1:4321/admin`

O Keystatic local nao pede login e grava as alteracoes nos arquivos do projeto.

## Arquitetura atual

- Framework: Astro 5
- CMS: Keystatic, em modo `local`
- Conteudo: `src/content/produtos/*.mdoc`
- Imagens: `src/assets/images/produtos/`
- Dados da empresa: `src/config/site.ts`
- Deploy: `.github/workflows/deploy.yml`
- Build publico: `npm run build`, gerando a pasta `dist/`

## Publicacao atual

O catalogo publico foi publicado com sucesso na Hostinger no endereco temporario:

`https://midnightblue-cat-180873.hostingersite.com`

O GitHub Actions `Deploy Astro site to Hostinger` esta configurado para executar a cada push na branch `main`. Os segredos FTP foram cadastrados pelo proprietario diretamente no GitHub.

Nunca copie nem adicione ao repositorio senhas FTP, chaves, tokens ou os valores dos GitHub Secrets.

## Limite conhecido

`/admin` e `/keystatic` nao funcionam na Hostinger atual. Ela recebe apenas o build estatico; o Keystatic publicado precisa de um servidor Node.js para as rotas de API.

No momento, a edicao acontece localmente. Depois de editar produtos, publique assim:

```bash
git add .
git commit -m "Atualiza produtos"
git push
```

O GitHub Actions recompila e envia o catalogo para a Hostinger.

## Proximo passo recomendado

Para ter o painel `/admin` online, migrar o projeto para Vercel com:

1. Astro em modo SSR com um adaptador Vercel.
2. Keystatic em modo `github` apontando para `brunobws/mvp-veloze-store`.
3. Variaveis de ambiente do Keystatic cadastradas na Vercel.
4. Login GitHub para quem vai editar o catalogo.

Essa migracao ainda NAO foi implementada. O projeto atual continua funcionando localmente e como catalogo estatico na Hostinger.

## Validacoes realizadas

- `npm run build` passou sem erros, avisos ou hints do Astro.
- Painel Keystatic local testado com sucesso em `http://127.0.0.1:4321/keystatic`.
- GitHub Actions de deploy para Hostinger executado com sucesso.

