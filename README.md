# VelozeWeb Catalog Starter

MVP de catalogo editavel para validar sites Astro com Keystatic como CMS baseado em arquivos.

## Arquitetura

Cliente acessa `/admin`, edita produtos no Keystatic, os dados ficam em arquivos do projeto, o Git/GitHub versiona essas alteracoes, o Astro gera o site estatico e o deploy envia a pasta `dist` para a Hostinger.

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

Ela redireciona para o Keystatic no ambiente local. O build preparado para Hostinger e estatico, portanto publica o catalogo, mas nao executa o painel CMS no servidor.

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

## Deploy na Hostinger

O workflow esta em:

```text
.github/workflows/deploy.yml
```

Ele faz checkout, instala Node, roda `npm ci`, executa `npm run build` e envia a pasta `dist` por FTP.

Cadastre estes secrets no GitHub em `Settings > Secrets and variables > Actions`:

```text
HOSTINGER_FTP_SERVER
HOSTINGER_FTP_USERNAME
HOSTINGER_FTP_PASSWORD
HOSTINGER_FTP_PORT
HOSTINGER_FTP_SERVER_DIR
```

Normalmente `HOSTINGER_FTP_PORT` pode ser `21` e `HOSTINGER_FTP_SERVER_DIR` pode ser `/public_html/`, mas confirme esses dados no painel da Hostinger.

## Fluxo completo

Cliente altera produto no Keystatic local -> Keystatic salva conteudo nos arquivos -> alteracao vai para GitHub -> GitHub Actions executa o build -> Astro gera novo site estatico -> Hostinger recebe o novo build.

Para ter o painel Keystatic rodando tambem em uma URL publica, sera preciso trocar para uma hospedagem com runtime Node/SSR ou configurar Keystatic com GitHub/Cloud em um ambiente compativel. A configuracao atual prioriza a opcao mais simples e barata para publicar o catalogo estatico na Hostinger.

## Comandos uteis

```bash
npm run dev
npm run build
npm run preview
```
