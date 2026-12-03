# 05 · Publicar páginas

> **Para o Claude:** use este guia quando o cliente quiser "colocar no ar" uma página ou uma alteração, ou quando uma página publicada não aparecer. Há dois momentos diferentes: (A) **publicar uma alteração** em um projeto que já está no ar e (B) **colocar o projeto no ar pela primeira vez** em uma hospedagem.

## Como funciona (explique assim ao cliente)
- O projeto fica no GitHub. Uma **hospedagem** (um serviço que mantém sites no ar) fica "ligada" ao projeto e **publica automaticamente** o que estiver na versão principal (`main`).
- Só a pasta `site/` vai para a internet. O resto (instruções, guias, biblioteca) não é publicado.
- Cada alteração começa em um **rascunho**. Quando o cliente aprova, o rascunho vira a versão principal e a hospedagem atualiza o site em alguns minutos.

## Páginas em aprovação: `noindex` não é privacidade
Páginas novas ou de teste costumam levar `<meta name="robots" content="noindex, nofollow">`. Isso apenas **orienta os buscadores (Google e similares) a não listar a página**. **Não impede** que qualquer pessoa com o endereço a abra, nem que alguém compartilhe o link.
- Se o cliente precisar de **sigilo** (lançamento não anunciado, preços ainda não divulgados), use **proteção de acesso da hospedagem** (senha ou controle de acesso do próprio serviço, conforme o plano; consulte a documentação). Não improvise proteção dentro da página.
- Não divulgue endereços de prévia nem de páginas em aprovação.

## A. Publicar uma alteração (projeto já está no ar)
1. Confirme que o cliente **aprovou** o resultado.
2. Antes de publicar, confira: nada de `noindex` sobrando em páginas que devem aparecer no Google (o `noindex` pode ser proposital em páginas de anúncio; pergunte); links de compra corretos; nenhum texto de exemplo (`PREENCHER`).
3. **Integre o rascunho à versão principal.**
   - Se você tiver permissão para isso, faça-o e avise.
   - Se não tiver, abra o **pedido de integração** (pull request) com uma descrição simples e guie o cliente: *"Abra o link que enviei. Na página do GitHub, clique no botão verde 'Merge pull request' e depois em 'Confirm merge'."* (confira os nomes dos botões na tela do cliente.)
4. Diga: *"Em alguns minutos a página atualiza. Se não mudar, espere mais um pouco e atualize com Ctrl+F5 (computador) ou feche e abra o navegador (celular)."*
5. Se o projeto tem **prévia por rascunho** (a maioria das hospedagens gera um endereço de teste para cada rascunho), envie esse endereço **antes** de publicar, para o cliente ver a alteração no ar.

## B. Primeira publicação (conectar a hospedagem)
Opções: **Cloudflare** ou **Netlify**. Ambos leem o GitHub e publicam a pasta `site/`. O Cloudflare **atualmente recomenda Workers Builds para novos projetos conectados ao Git**; o **Cloudflare Pages** continua como opção. Antes de guiar o cliente, **consulte a documentação oficial**: as telas mudam e o caminho recomendado pode ser diferente do descrito aqui. Em qualquer caso, a pasta publicada é `site` e não há etapa de build.
- Cloudflare (Workers): https://developers.cloudflare.com/workers/ · Cloudflare Pages: https://developers.cloudflare.com/pages/
- Netlify: https://docs.netlify.com/

Passos (resumo; ajuste ao que o cliente enxergar):
1. O cliente cria uma conta na hospedagem (grátis) e **conecta o GitHub** quando solicitado, permitindo acesso ao projeto.
2. Cria um novo projeto/site **a partir do repositório** deste projeto.
3. Configurações de construção:
   - **Branch de produção:** `main`
   - **Comando de build:** nenhum (deixar vazio)
   - **Pasta de publicação (output/publish directory):** `site`
   - Se a tela pedir também um comando de implantação (deploy), siga a documentação oficial do serviço para publicar **apenas os arquivos estáticos** da pasta `site`.
4. Salva e aguarda o primeiro envio (alguns minutos). A hospedagem informa um **endereço temporário** (algo como `nome.pages.dev` ou `nome.netlify.app`).
5. Cliente abre o endereço, confere a página principal e as demais em `endereco/<pasta>/`.
6. Registre em `PROJETO.md` (seção Hospedagem e domínio): serviço, nome do projeto e endereço temporário.
7. **Prévias de rascunho:** confirme, na documentação do serviço escolhido, se a hospedagem gera endereço de prévia para rascunhos e anote em `PROJETO.md`.
8. Próximo passo: domínio próprio (`06-dominio-e-dns.md`).

> A hospedagem **da desenvolvedora** (usada na etapa de aprovação) é desativada por ela na entrega; o cliente usa a **dele**. O endereço temporário da desenvolvedora deixará de funcionar. Isso é esperado.

## O que só o cliente pode fazer
Criar a conta na hospedagem, autorizar o acesso ao GitHub, clicar nos botões de confirmação e, se desejar, escolher um plano pago. Guie com calma e peça que descreva ou envie captura da tela se algo for diferente.

## Como confirmar que deu certo
- O endereço abre a página correta, com estilos e imagens.
- A página principal está na raiz e cada oferta em `endereco/<pasta>/`.
- Depois de uma alteração, o conteúdo novo aparece em alguns minutos.

## Exemplos de pedidos
- "Quero publicar minha página."
- "Já aprovei, pode colocar no ar."
- "Publiquei, mas o site continua igual."
- "Como eu coloco meu projeto na internet pela primeira vez?"

## Se algo der errado
- **Site em branco ou 404:** a pasta de publicação está errada (deve ser `site`), ou a página principal não é `site/index.html`.
- **Imagens ou estilos quebrados:** caminho absoluto em vez de relativo (veja `CLAUDE.md`).
- **Mudança não aparece:** a alteração ainda não foi integrada à versão principal, ou a hospedagem ainda está atualizando; peça que veja o painel da hospedagem (lista de publicações) e relate o status.
- **Publicou algo errado:** `07-recuperar-versoes.md` (inclusive o botão de "voltar para a publicação anterior" que a hospedagem oferece).
