# Contexto do projeto - Veloze Store

## Objetivo

MVP de catalogo de produtos para a Veloze Store. O site publico mostra produtos e leva o cliente ao WhatsApp. O painel Keystatic permite cadastrar e editar produtos durante o desenvolvimento.

## Repositorio

- GitHub: `https://github.com/brunobws/mvp-veloze-store`
- Branch principal: `main`
- Branch de migracao: `codex/online-admin`
- Publicacao atual em `main`: GitHub Actions para Hostinger via FTP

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

- Framework: Astro 7
- CMS: Keystatic local em desenvolvimento e Cloud quando configurado por ambiente
- Conteudo: `src/content/produtos/*.mdoc`
- Imagens: `src/assets/images/produtos/`
- Dados da empresa: `src/config/site.ts`
- Runtime novo: Astro SSR com adaptador Node standalone
- Build: `npm run build`
- Start: `npm run start`

## Publicacao atual

O catalogo publico foi publicado com sucesso na Hostinger no endereco temporario:

`https://midnightblue-cat-180873.hostingersite.com`

O deploy FTP pertence a versao anterior em `main`. Na branch `codex/online-admin`, o workflow FTP foi alterado para execucao apenas manual.

Nunca copie nem adicione ao repositorio senhas FTP, chaves, tokens ou os valores dos GitHub Secrets.

## Migracao do admin online

O codigo foi convertido para uma Web App Node.js. `/admin` redireciona no servidor para `/keystatic`, e o painel faz parte do build de producao.

Sem variaveis, o ambiente local continua usando arquivos. Na Hostinger, devem ser configuradas:

```text
PUBLIC_SITE_URL
PUBLIC_KEYSTATIC_STORAGE=cloud
PUBLIC_KEYSTATIC_CLOUD_PROJECT=equipe/projeto
```

As etapas externas estao resumidas em `PASSOS-PARA-CONCLUIR.md`.

## Validacoes realizadas

- Build Node passou com zero erros de tipagem.
- `/` respondeu `200`.
- `/admin` respondeu `302` para `/keystatic`.
- `/keystatic` respondeu `200` no servidor Node compilado.
