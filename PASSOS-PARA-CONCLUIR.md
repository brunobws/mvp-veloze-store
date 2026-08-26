# Passos para concluir o admin online

O codigo Node.js ja esta preparado. As etapas abaixo exigem login nas suas contas e nao podem ser concluidas apenas pelo codigo.

## 1. Keystatic Cloud

1. Acesse `https://keystatic.cloud`.
2. Entre ou crie uma conta.
3. Crie uma equipe para a loja.
4. Crie um projeto dentro da equipe.
5. Conecte o repositorio `brunobws/mvp-veloze-store`.
6. Autorize o acesso somente a esse repositorio.
7. Anote o identificador no formato `equipe/projeto`.

Nao envie senhas ou tokens pela conversa. O identificador `equipe/projeto` nao e secreto.

## 2. Enviar a branch de teste

A branch preparada e `codex/online-admin`. Ela precisa estar disponivel no GitHub antes da configuracao da Web App.

## 3. Criar a Web App na Hostinger

No hPanel:

1. Abra `Sites`.
2. Escolha `Adicionar site`.
3. Escolha `Deploy Web App`.
4. Conecte sua conta GitHub.
5. Selecione `brunobws/mvp-veloze-store`.
6. Selecione inicialmente a branch `codex/online-admin`.
7. Use Node.js `22`.
8. Use build `npm run build`.
9. Use start `npm run start`.

## 4. Variaveis da Hostinger

Cadastre na Web App:

```text
PUBLIC_SITE_URL=https://URL-TEMPORARIA-DA-WEB-APP
PUBLIC_KEYSTATIC_STORAGE=cloud
PUBLIC_KEYSTATIC_CLOUD_PROJECT=equipe/projeto
```

Substitua os valores pela URL fornecida pela Hostinger e pelo identificador fornecido pelo Keystatic Cloud.

## 5. Informacoes para continuar

Depois do primeiro deploy, informe apenas:

- A URL temporaria da nova Web App.
- O identificador publico `equipe/projeto` do Keystatic Cloud.
- Uma captura do resultado do deploy, sem senhas nem tokens.

## 6. Teste final

1. Abra `https://URL-TEMPORARIA/admin`.
2. Entre pelo Keystatic Cloud.
3. Edite um produto e clique em `Save`.
4. Confirme que foi criado um commit no GitHub.
5. Confirme que a Hostinger iniciou outro deploy.
6. Atualize a loja e confira a alteracao.

Somente depois desse teste a branch deve ser incorporada em `main` e o dominio deve ser apontado para a Web App Node.js.
