# VelozeWeb Catalog Starter

MVP de catalogo editavel com Astro, Keystatic e publicacao como Web App Node.js.

## Arquitetura

Cliente acessa `/admin`, edita produtos no Keystatic, os dados ficam versionados no GitHub e a Hostinger gera uma nova versao da Web App automaticamente.

## Desenvolvimento local

Instale as dependencias:

```bash
npm install
```

Inicie o projeto:

```bash
npm run dev
```

Abra o site em `http://localhost:4321`.

## CMS

O painel do Keystatic fica disponivel durante o desenvolvimento local em:

```text
http://localhost:4321/keystatic
```

Tambem existe a rota:

```text
http://localhost:4321/admin
```

Ela redireciona para o Keystatic. Sem variaveis de ambiente, o desenvolvimento usa armazenamento local. Na Hostinger, configure o modo Cloud conforme `.env.example`.

## Produtos

Os produtos sao armazenados em:

```text
src/content/produtos/
```

As imagens enviadas pelo Keystatic ficam em:

```text
src/assets/images/produtos/
```

Para cadastrar um produto, abra o CMS, clique em `Produtos`, crie um novo item, preencha nome, preco, descricao, categoria, imagem, disponibilidade e destaque, depois salve.

## Configuracoes da empresa

Altere dados gerais em:

```text
src/config/site.ts
```

Ali ficam nome da empresa, WhatsApp, Instagram, endereco, URL, SEO basico e credito do footer.

## GitHub

Crie um repositorio no GitHub e conecte este projeto:

```bash
git remote add origin https://github.com/seu-usuario/seu-repositorio.git
git add .
git commit -m "Create VelozeWeb catalog starter"
git branch -M main
git push -u origin main
```

## Deploy Node.js na Hostinger

O projeto usa o adaptador Node oficial do Astro. Configure uma Web App no plano Business com:

```text
Node.js: 22
Build: npm run build
Start: npm run start
```

Conecte a Web App ao repositorio GitHub para obter deploy automatico a cada push.

Cadastre estas variaveis de ambiente na Web App:

```text
PUBLIC_SITE_URL=https://endereco-da-web-app
PUBLIC_KEYSTATIC_STORAGE=cloud
PUBLIC_KEYSTATIC_CLOUD_PROJECT=equipe/projeto
```

O workflow `.github/workflows/deploy.yml` e legado e permanece disponivel apenas para acionamento manual. Nao use FTP para publicar o build Node.js.

## Fluxo completo

Cliente altera produto no Keystatic Cloud -> Keystatic salva no GitHub -> Hostinger detecta o commit -> Astro gera a nova versao -> Web App publica o catalogo atualizado.

## Comandos uteis

```bash
npm run dev
npm run build
npm run preview
npm start
```
