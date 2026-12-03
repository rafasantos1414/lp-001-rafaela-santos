# Processo de produção, revisão e entrega

> **Uso interno. Esta pasta é removida antes da entrega** (veja o item 9 do checklist). Mantenha-a estritamente técnica e sem dados comerciais ou de clientes: o histórico do Git acompanha o repositório na transferência.

Fluxo: **1** repositório → **2** insumos → **3** desenvolvimento → **4** revisão → **5** aprovação → **6** ajustes → **7** transferência → **8** hospedagem e domínio → **9** entrega.

## 1. Criar o repositório do cliente
- Em GitHub: **Use this template** a partir de `lp-template` e crie um repositório **privado**, com um nome neutro (ex.: `lp-<produto>`), sem dados de outros clientes.
- Configure o e-mail de commit para o endereço `noreply` do GitHub (não use e-mail pessoal) e, de preferência, uma conta de trabalho.
- Todo o desenvolvimento acontece em branches; `main` guarda o que foi aprovado.

## 2. Insumos: receber e analisar
Roteiro do briefing (peça tudo antes de começar):

| Item | Pergunta |
|---|---|
| Copy | Texto **final e completo**, com títulos, bullets, FAQ, garantia, rodapé. Quem aprova alterações? |
| Produto | Nome, oferta(s), preço(s), parcelamento, bônus, garantias, prazos |
| Checkout | Plataforma e link(s) de cada oferta |
| Imagens | Materiais do produto, fotos, mockups, logos (arquivos originais); direitos de uso |
| Identidade visual | Manual/arquivos? Cores, fontes, tom. Sem identidade: definir com o cliente |
| Referências | 1 ou mais landing pages de referência e o papel de cada uma (veja `REFERENCIAS.md`) |
| Rastreamento | Quais ferramentas e IDs **da conta do cliente** |
| Legais | Política de Privacidade, Termos, razão social, CNPJ, avisos exigidos. Quais ferramentas de rastreamento serão usadas e **qual base legal/consentimento o cliente adota** (ou orientação da assessoria jurídica dele) |
| Domínio | Já existe? Onde está o DNS? Endereço desejado |
| Aprovação | Quem aprova? Prazo? |

Analise os insumos antes de codar: lacunas, contradições, promessas arriscadas, imagens sem direito de uso. Registre pendências e **cobre antes de começar**. Preencha o que já se sabe em `PROJETO.md`.

## 3. Planejar, aprovar e desenvolver

**3.1 Analisar e planejar (sem construir).**
1. **Analisar briefing, copy, materiais e referências** (`REFERENCIAS.md`). Se a referência não for acessível, **peça capturas**; não presuma.
2. **Apresentar à desenvolvedora um plano visual e de implementação objetivo**, com o relatório de análise (modelo em `REFERENCIAS.md`): seções e mapeamento da copy, tokens da marca, módulos da biblioteca, desvios em relação à referência, perguntas e pendências.
3. **Parar e aguardar a aprovação explícita da desenvolvedora.** Não prosseguir automaticamente: nenhum arquivo é criado em `site/` antes dela.

**3.2 Desenvolver (somente após a aprovação do plano).**
4. Copiar `biblioteca/esqueleto/` para `site/` (primeira página, na raiz de `site/`) ou para `site/<slug>/`, **depois de verificar que o destino não existe** (nunca sobrescrever).
5. Preencher `<head>` (título, descrição, canonical, Open Graph, favicon) e **manter `noindex`** (veja a seção 5: `noindex` não é proteção de acesso).
6. Definir as variáveis do `:root` com a **marca do cliente**.
7. Montar as seções a partir da **copy literal** e da estrutura da referência.
8. Incorporar **apenas** os módulos necessários (`biblioteca/LEIA-ME.md`).
9. Otimizar imagens e fontes. Inserir rastreamento do cliente somente após a avaliação de privacidade e consentimento (`PADROES.md`, seção 4, e `guia/04-rastreamento.md`).
10. Cumprir `PADROES.md`.

## 4. Revisão visual e técnica (checklist)
**Planejamento**
- [ ] Plano visual e de implementação apresentado e **aprovado pela desenvolvedora antes da construção**; desvios posteriores aprovados e registrados.

**Visual**
- [ ] Comparada lado a lado com a referência em 390, 768 e 1280 px.
- [ ] Hierarquia tipográfica, espaçamentos e ritmo fiéis à referência; marca do cliente aplicada.
- [ ] Imagens nítidas, com recorte e proporção corretos.
- [ ] Páginas de clientes diferentes **não** se parecem por causa de módulos iguais.

**Copy**
- [ ] Diferença copy × página: zero alterações não aprovadas. Nenhum texto inventado.
- [ ] Ortografia conferida; preços e parcelas **conferem** com o checkout.

**Conversão**
- [ ] CTA principal acima da dobra em celular e computador; todos os CTAs com o mesmo destino correto.
- [ ] Todos os links testados (checkout, âncoras, política, termos, WhatsApp, etc.).

**Técnica**
- [ ] Sem erros no console; sem rolagem horizontal de 320 a 1920 px.
- [ ] Lighthouse mobile: Desempenho ≥ 90; Acessibilidade ≥ 95; Boas práticas ≥ 95; SEO ≥ 90.
- [ ] Imagens com `width`/`height`, `alt`, WebP/AVIF, `lazy` abaixo da dobra; peso dentro das metas.
- [ ] Teste **sem JavaScript**: todo o conteúdo visível. Teste com `prefers-reduced-motion`.
- [ ] Teclado: foco visível, ordem lógica, Esc/Enter/Espaço onde aplicável.
- [ ] Auditoria de acessibilidade (axe ou equivalente) sem violações sérias.
- [ ] `grep -ri PREENCHER site/` retorna vazio.
- [ ] Privacidade avaliada e decisão registrada em `PROJETO.md`: rastreadores não essenciais **só após consentimento** quando exigido (nada dispara antes, conferido em Network); **sem banner** onde não houver rastreadores não essenciais.
- [ ] Rastreamento disparando (extensões oficiais) com **IDs do cliente**.
- [ ] Cabeçalho: título, descrição, canonical, Open Graph corretos; `noindex` presente.
- [ ] Licenças de imagens e fontes registradas em `PROJETO.md`.

Ferramentas **sob demanda e fora do repositório** (sem dependências no projeto): Chromium/Playwright para capturas e testes, Lighthouse, axe-core.

## 5. Publicar para aprovação
- Hospedagem de aprovação **da desenvolvedora**, apontando para a pasta `site`, com branch/prévia. Opções: **Cloudflare** ou **Netlify**. O Cloudflare **atualmente recomenda Workers Builds para novos projetos conectados ao Git**, e o **Cloudflare Pages** continua como opção: **consulte a documentação oficial durante a configuração**, pois o caminho muda.
- A página **permanece com `noindex, nofollow`**. Atenção: `noindex` apenas **orienta os mecanismos de busca a não indexar** a página; **não impede o acesso público**: qualquer pessoa que tenha o endereço consegue abri-la.
- Se houver necessidade de **confidencialidade** (lançamento não anunciado, preços ainda não divulgados, material sob sigilo), use **proteção de acesso compatível com a hospedagem** (senha ou controle de acesso do próprio serviço, conforme o plano; consulte a documentação). Não improvise proteção no código da página.
- Envie ao cliente apenas o endereço temporário e peça que não o divulgue.
- Não conecte pixels de teste. Se o cliente fornecer IDs, use os dele.

## 6. Ajustes
- Cada rodada de ajustes em branch; versões pequenas, com mensagens em português.
- Registre o que foi pedido e o que mudou. Reaplique o checklist de revisão ao concluir.
- Alterações de copy pelo cliente: **somente por escrito**.

## 7. Transferir o repositório
Checklist **antes** de transferir:
- [ ] `main` contém a versão aprovada. Tag de entrega criada: `entrega-v1`.
- [ ] README final preenchido (seção "README final", abaixo) e `PROJETO.md` completo.
- [ ] **Remover `desenvolvimento/`** da árvore (`git rm -r desenvolvimento`) e salvar a versão. Atenção: o histórico preserva essas pastas; por isso elas só contêm material técnico e nada comercial ou de outros clientes.
- [ ] Nenhum segredo, token, ID de teste ou URL da desenvolvedora no repositório (`grep` por endereços e IDs).
- [ ] Autores dos commits com e-mail `noreply`.
- [ ] `grep -ri PREENCHER .` retorna vazio (exceto o que for deliberado).
- [ ] **Revisar e remover o que pertence à desenvolvedora** antes de transferir: colaboradores, webhooks, aplicativos instalados, segredos e deploy keys. Segundo a documentação oficial do GitHub, esses itens **podem permanecer associados ao repositório depois da transferência**.
- [ ] Repositório ainda **privado**.
- [ ] Cliente tem conta no GitHub e **sabe que receberá um convite para aceitar** (e que o convite expira). Orientá-lo a aceitar e a seguir `guia/01-acesso-e-claude-code.md` (o Claude o guiará).

Transferência: **Settings → General → Danger Zone → Transfer ownership** no GitHub, indicando o usuário (ou a organização) do cliente.

**Não presuma que a transferência desativa acessos ou integrações anteriores.** Segundo a documentação oficial do GitHub, colaboradores, webhooks, serviços, segredos e chaves de implantação podem permanecer associados ao repositório depois da transferência. Confirme os prazos, restrições e o que é preservado em https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository antes de transferir.

**Depois de transferir (checklist):**
- [ ] **Verificar colaboradores e permissões** do repositório; só devem ter acesso quem o cliente quer.
- [ ] **Revisar webhooks, aplicativos instalados (GitHub Apps e OAuth), segredos e deploy keys**; remover o que for da desenvolvedora ou desnecessário.
- [ ] **Remover acessos desnecessários**, inclusive o da própria desenvolvedora, salvo acordo explícito com o cliente.
- [ ] **Reconectar a hospedagem na conta do cliente** (a hospedagem de aprovação, ligada à conta da desenvolvedora, não é reaproveitada).
- [ ] **Validar o acesso do cliente ao Claude Code** (`guia/01-acesso-e-claude-code.md`): conecta o GitHub, vê o projeto e consegue fazer um pedido de teste.

Se você não tiver mais acesso para verificar algum item, peça ao cliente que confira em **Settings** do repositório (colaboradores, webhooks, aplicativos, segredos, deploy keys) e oriente-o; os nomes exatos das telas podem mudar.

## 8. Hospedagem definitiva e domínio
- O cliente cria a conta de hospedagem **dele** e **reconecta a hospedagem** ao repositório, já na conta dele. Siga `guia/05-publicar.md` e `guia/06-dominio-e-dns.md`; acompanhe a sessão se for combinado.
- **Go-live:**
  - [ ] Hospedagem reconectada na conta do cliente. Pasta de publicação `site`, branch `main`, sem comando de build.
  - [ ] Domínio apontado, HTTPS ativo, versão com/sem `www` definida.
  - [ ] `canonical`, `og:url`, `og:image` com o domínio final; **`noindex` removido** nas páginas que devem ser indexadas (decisão do cliente).
  - [ ] Rastreamento conferido na conta dele, em produção.
  - [ ] Hospedagem de aprovação da desenvolvedora **desligada**; prévias antigas removidas.
- Registre hospedagem e domínio em `PROJETO.md`.

## 9. Entrega
- [ ] Acesso do cliente ao Claude Code **validado**: ele abre o projeto e faz um pedido de teste ao Claude (ex.: "Quais páginas eu tenho?").
- [ ] Checklist "Depois de transferir" (seção 7) concluído.
- [ ] Cliente tem o link do manual em PDF (produzido fora deste repositório).
- [ ] Combinado: o que fica sob responsabilidade do cliente (hospedagem, domínio, plataforma de pagamento, planos).
- [ ] Nenhum acesso da desenvolvedora a contas do cliente permanece sem acordo.

## README final
Preencha o `README.md` do repositório do cliente:

| Campo | Como preencher |
|---|---|
| Nome do produto (`#` do topo) | Nome do produto/oferta como o cliente o apresenta |
| Descrição | 2–3 frases: para quem é, o que oferece, objetivo da página. Sem promessas que não estejam na copy |
| Captura de tela | Capture a **página final publicada**, largura 1440 px, página inteira ou a primeira dobra, formato WebP/PNG otimizado (< 500 KB). Salve em `guia/img/captura.png` e troque a linha de placeholder pelo Markdown da imagem (indicado no comentário) |
| Página no ar | Endereço **real e final** (https). Se ainda não existe, **não coloque link** |
| Tecnologias | Mantenha o texto padrão; preencha só a hospedagem **real** |
| Estrutura de arquivos | Já correta; ajuste se o projeto tiver mais pastas |
| Instruções, exemplos e orientações | Texto padrão; remova exemplos que não se apliquem (ex.: se não houver rastreamento) |

Regras: **nada fictício** (links, capturas, selos, métricas). Apague os comentários HTML de instruções ao concluir. Se um campo ainda não puder ser preenchido de verdade, deixe-o fora do README em vez de inventar.

## Manutenção do template
- O `lp-template` deve **permanecer marcado como modelo** no GitHub (**Settings → General → Template repository**), já ativado, para que **Use this template** apareça.
- **A cada 6 meses** (ou ao notar mudança de interface), reconfira contra a documentação oficial os passos de terceiros dos guias: GitHub (transferência, conexão com o Claude), Claude Code, Cloudflare (Workers Builds e Pages), Netlify e DNS. Os guias `01`, `05` e `06` indicam as páginas oficiais.
- Teste todos os módulos da biblioteca em navegadores atuais após qualquer alteração (abra cada `exemplo.html`; sem JS; com movimento reduzido; teclado).
- Registre melhorias reutilizáveis na `biblioteca/` apenas se forem **independentes, leves e opcionais**.
