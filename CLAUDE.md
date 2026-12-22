# Elísio, landing

- **`main` é a produção.** Um merge nela publica elisioapp.com.br na hora, por isso toda mudança entra por pull request.
- **Não há build: a Vercel publica os arquivos da raiz como estão.** O que não é do site vai no `.vercelignore`, senão fica aberto em elisioapp.com.br.
- **Mudou um `elisio-*.js`: aumente o `?v=` dele no `index.html`,** ou quem já visitou continua com a versão antiga em cache.
- **O botão do diagnóstico manda `uf`, `dt`, `val`, `imo`, `vei`, `men` e `tes` para app.elisioapp.com.br/diagnostico.** O app lê esses nomes; mude nos dois repositórios juntos.
- **Prazo, multa e preço precisam bater com o app** (`src/lib/prazos.ts` no elisio-app), porque a pessoa vê um e depois o outro.
- Antes de abrir o PR, rode `bash scripts/check.sh` e abra a página em 390 px de largura e no computador.
