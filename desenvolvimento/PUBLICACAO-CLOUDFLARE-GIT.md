# Publicação no Cloudflare Pages com integração Git (pela API, sem Wrangler)

> Uso interno (fase de produção). Pasta removida antes da entrega. Sem segredos aqui.

## Por que este caminho
Wrangler e o Direct Upload falham em ambientes onde um proxy troca o cabeçalho `Authorization` pelo token da conta: o envio de arquivos usa um token temporário próprio (erro `8000013`). Um deploy criado por API só com o manifesto fica "concluído", mas serve erro 500 (os arquivos não são gravados). Com a integração Git, a Cloudflare clona o GitHub sozinha e o proxy não atrapalha.

## Pré-requisitos
- Integração Cloudflare ↔ organização do GitHub já autorizada (feita uma vez, no painel da Cloudflare).
- Segredo de rede para `api.cloudflare.com` e `CLOUDFLARE_ACCOUNT_ID` no ambiente. Nunca pedir nem mostrar o token.
- Versão aprovada salva e enviada ao GitHub (branch de rascunho, sem merge).
- Liberar na rede do ambiente o endereço `NOME.pages.dev` (host exato, sem curinga) só para conseguir conferir a página.

## Passos
1. **Validar a autenticação:** `GET /client/v4/user/tokens/verify` e `GET /client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects`.
2. **Criar o projeto** (`POST /client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects`), JSON:
   - `name`: `<slug-do-repositorio>-preview`
   - `production_branch`: branch que contém a versão aprovada
   - `build_config`: `{"build_command": "", "destination_dir": "site", "root_dir": ""}`
   - `source`: `{"type": "github", "config": {"owner": "<org>", "repo_name": "<repo>", "production_branch": "<branch>", "production_deployments_enabled": false, "preview_deployment_setting": "none", "pr_comments_enabled": false}}`
   - `production_deployments_enabled: false` + `preview_deployment_setting: "none"` = nenhum deploy automático a cada push; só publica quando disparado.
3. **Disparar o deploy:** `POST .../pages/projects/<nome>/deployments` com `-F branch=<branch>` (multipart). Funciona mesmo com o deploy automático desligado. O resultado traz o `commit_hash` que será publicado: conferir que é o commit aprovado.
4. **Acompanhar:** `GET .../deployments/<id>` até `build` e `deploy` com `success` (leva cerca de 1 minuto).
5. **Conferir o endereço** `https://<nome>.pages.dev/`: HTTP 200, `noindex` presente, CSS/JS/imagens/fontes com 200 e idênticos aos arquivos de `site/`, sem erro no console, sem imagem quebrada, sem rolagem lateral em 390 e 1440 px. O endereço do deploy (`<id>.<nome>.pages.dev`) é outro host: precisa estar liberado na rede para ser testado.
6. **Atualizações aprovadas depois:** enviar a mudança ao GitHub e repetir o passo 3 (não precisa recriar o projeto). Se a branch publicada mudar, atualizar `production_branch` por `PATCH` no projeto.

## Observações
- Não usar `--force` do Wrangler nem recriar o projeto; não apagar projetos anteriores sem pedido.
- Manter `noindex` na prévia. Não configurar domínio personalizado nesta etapa.
- Antes do lançamento definitivo: trocar `production_branch` para `main` (após o merge aprovado) e só então ligar `production_deployments_enabled`, se o cliente quiser publicação automática.
