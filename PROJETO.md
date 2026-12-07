# Ficha do projeto

> **Para a desenvolvedora:** preencha todos os campos antes da entrega e apague as instruções entre `<!-- -->`. Nenhum campo deve conter dados de outros clientes, valores do serviço prestado ou informações internas da operação. Depois de preenchido, não deve restar nenhum `PREENCHER` nem `PENDENTE` neste arquivo.
>
> **Para o Claude:** este arquivo é a fonte de verdade sobre a marca e o projeto. Leia-o no início de toda conversa. Se algo aqui contradisser uma suposição sua, vale o que está aqui. Itens marcados como `PENDENTE` ainda aguardam confirmação da cliente: não os trate como definitivos.

## 1. Cliente e produto

- **Cliente / marca:** Rafaela Santos. Marca própria ainda não definida; a página usa o nome do produto como identificação.
- **Produto(s) ou oferta(s):** e-book "Especialista em Seguro de Vida" (PDF digital, 56 páginas, organizado em 4 blocos).
- **Público:** corretores de seguros habilitados pela SUSEP que querem entrar, crescer ou se especializar no ramo vida.
- **Tom de voz:** direto e profissional; trata o leitor por "você".

## 2. Identidade visual

<!-- Estes valores devem coincidir com as variáveis do :root do style.css de cada página. -->

| Item | Valor |
|---|---|
| Cor dos botões | Verde `#22c55e`, em degradê de `#4ade80` a `#16a34a`; texto do botão em `#04210f`. Dourado `#c9a227` (`--ouro`) fica como cor de apoio (detalhes, números, selo) |
| Cor de destaque | Azul-marinho `#0d2746` (`--azul-800`) e `#071a31` (`--azul-900`) |
| Fundo / superfícies | Off-white `#faf8f4` (`--papel`), areia `#f3eee4` (`--papel-2`), branco nos cartões |
| Texto | `#16202e` (texto), `#4b5565` (texto suave); sobre azul, `#f4f1ea` e `#b9c4d3`. Dourado para texto sobre fundo claro: `#85660f` (`--ouro-escuro`) |
| Fonte dos títulos | Manrope 800 (hospedada em `fonts/`), sem serifa |
| Fonte do texto | Manrope 400 e 700 (hospedadas em `fonts/`) |
| Logo | Não há. Identificação tipográfica com o nome do produto e um losango dourado (CSS) |
| Estilo de imagens | Somente o próprio e-book: capa original e páginas internas reais em mockups montados em HTML/CSS. Sem foto da especialista, sem banco de imagens |

**Regras da marca (o que nunca fazer):** não redesenhar a capa do e-book; não usar foto que não seja real da especialista; não usar imagens geradas por IA ou de banco como elemento principal; não usar a marca ou o logotipo da MAG Seguros sem autorização; não exibir conteúdo do e-book suficiente para substituir a compra; nunca versionar o PDF completo (`*.pdf` está no `.gitignore`).

## 3. Páginas

<!-- Uma linha por página. Atualize sempre que uma página for criada, duplicada ou publicada. -->

| Pasta em `site/` | Endereço | Objetivo | Criada a partir de | Situação |
|---|---|---|---|---|
| `site/politica-de-privacidade/` e `site/termos-de-uso/` | PENDENTE (domínio a definir) + `/politica-de-privacidade/` e `/termos-de-uso/` | Documentos legais (páginas simples, estilo próprio) | criadas do zero | Rascunho, em aprovação |
| `site/` (raiz) | PENDENTE (domínio a definir) | Venda do e-book "Especialista em Seguro de Vida" | `biblioteca/esqueleto` | 3ª versão: segue o template validado da cliente (estrutura, ordem das seções e copy), adaptado ao e-book; as versões anteriores estão no histórico do Git; rascunho, em aprovação |

## 4. Checkout e preços

- **Plataforma de pagamento:** Hubla.
- **Ofertas, preços exibidos e links de compra:**

| Oferta | Preço exibido | Link de compra | Páginas onde aparece |
|---|---|---|---|
| E-book "Especialista em Seguro de Vida" + 3 bônus | R$ 67,00 | https://pay.hub.la/ia0Bxcjhum05fozqPjJJ (1 ocorrência: botão "Quero o e-book" do cartão do plano). Os demais botões levam à seção `#planos`, como no template | `site/` |

- **Pendências comerciais:** "De R$197 por R$67" exibido conforme o formulário da cliente (confirmar que R$197 é um preço praticado de verdade); plano único (o template tem 2 planos e pop-up de downsell, não usados por falta de oferta real); parcelamento não exibido (não confirmado); order bumps do checkout (Carteira Lucrativa R$ 27, Ficha de Análise das Necessidades R$ 21, Máquina de Aquisição R$ 19) não aparecem na página. A Ficha agora é bônus: conferir se ela saiu dos order bumps do checkout.
- **Bônus (pasta "BÔNUS" do Drive da cliente):** 1) A Ficha de Análise de Necessidades (guia em PDF); 2) Ficha de Análise de Necessidades Editável (planilha); 3) Agenda Cheia: o Método de Prospecção (e-book). Exibidos como "GRÁTIS", sem valor riscado (valores não informados). As capas da página são montagens em CSS, não as capas originais (os PDFs não puderam ser baixados).
- **Faixa de topo:** sem data automática (a do template renovava a data todo dia, o que é prazo falso; risco de propaganda enganosa e de reprovação em anúncios). Selo "Valor promocional" no lugar de "Oferta por tempo limitado" pelo mesmo motivo.

## 5. Rastreamento

<!-- Somente IDs da conta do cliente. Nunca IDs de teste ou de outras contas. -->

| Ferramenta | ID | Observações |
|---|---|---|
| Meta Pixel | 3643293399162894 | Só na página principal (`site/index.html`): PageView ao abrir e InitiateCheckout ao clicar no botão de compra (`data-evento="checkout"`, em `script.js`). Código oficial enviado pela cliente |
| Google Analytics 4 | não usa | |
| Google Ads | não usa | |
| TikTok Pixel | não usa | |
| Outros | não usa | |

**Privacidade e consentimento:** a cliente decidiu instalar o Meta Pixel **sem aviso de cookies** (carrega para todo visitante assim que a página abre), mesmo após ser informada de que o caminho mais seguro pela LGPD e pelo guia da ANPD seria carregar só após o consentimento (5/12/2026). A Política de Privacidade (`site/politica-de-privacidade/`) descreve o pixel, cita legítimo interesse como base e explica como bloquear cookies. Os textos da Política e dos Termos (`site/termos-de-uso/`) são um modelo redigido no projeto: recomenda-se revisão por advogado.

## 6. Hospedagem e domínio

- **Serviço de hospedagem:** Hostinger, na conta da cliente (decisão da cliente). Publicação pela integração Git da Hostinger (painel → Websites → Manage site → Advanced → Git; doc oficial: https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/): repositório deste projeto, branch `main`, diretório `public_html`, publicação automática a cada alteração na `main`.
- **Atenção (diferente de `guia/05-publicar.md`):** a Hostinger copia o projeto **inteiro** para `public_html`, não só a pasta `site`. O arquivo `.htaccess` na raiz do projeto faz o domínio mostrar só o conteúdo de `site/` e esconde o resto (testado em Apache; conferir no ar após a primeira publicação: `/PROJETO.md` e `/CLAUDE.md` devem dar erro 404). **Não apague nem mova o `.htaccess`.**
- **Pasta publicada:** `site`
- **Branch publicada:** `main`
- **Domínio:** PENDENTE.
- **Onde o domínio foi registrado e onde está o DNS:** PENDENTE.
- **Quem acessa essas contas:** PENDENTE.

## 7. Direitos de uso de imagens, fontes e ícones

| Ativo | Origem / licença | Em nome de quem |
|---|---|---|
| Capa e páginas internas do e-book (`site/img/capa*.webp`, `pag-09/25/32/44/46/47/51.webp`; as páginas foram escolhidas por terem conteúdo real, e são só 7 das 56) | Extraídas do PDF do produto da cliente | Rafaela Santos. PENDENTE: confirmar que a cliente tem licença da imagem usada na capa |
| Imagem de compartilhamento (`site/img/compartilhar.jpg`) | Composição feita para o projeto com a capa original | Rafaela Santos |
| Manrope (`site/fonts/manrope-400/700/800.woff2`) | SIL Open Font License 1.1 (`site/fonts/licenca-manrope-ofl.txt`) | Livre |
| Ícones e favicon | Desenhados para este projeto (SVG no próprio código) | Rafaela Santos |

## 8. Observações e restrições

- **Promessa principal (validar com a cliente):** o título "altas comissões, mesmo começando do zero" é promessa de ganho e pode ser barrado ou restringido em plataformas de anúncio; o público declarado são corretores já habilitados. Mantido conforme a copy até a cliente decidir.
- **Seções do template não usadas (a pedido da cliente):** comparação de preço e depoimentos foram removidas. Marcados na página com a etiqueta "Prévia · espaço reservado".
- **Seção "O problema" da copy:** não entrou, porque o template não tem essa seção.
- **Seção sobre a especialista:** omitida até haver biografia e foto reais confirmadas. Não citar a MAG Seguros sem autorização.
- **Entrega do material:** a página diz "no e-mail cadastrado", conforme o FAQ da copy. PENDENTE confirmar com a cliente.
- **Correções de copy aplicadas (autorizadas):** FAQ "vitalício" virou "Vitalício." e foram removidos caracteres invisíveis; os dois pontos depois de "organizado em 4 blocos" viraram ponto, porque os blocos aparecem na seção seguinte.
- **Títulos de seção adaptados (autorizado):** "Para quem é o e-book", "O que você recebe", "O que você aprende", "Perguntas frequentes".
- **Rodapé:** links para Política de Privacidade e Termos de Uso; identificação da responsável (Aline Rafaela de Oliveira Santos, CPF, e-mail alinerafaela2318@gmail.com), exigida no comércio eletrônico (Decreto 7.962/2013). PENDENTE: endereço físico para contato, se a cliente quiser informar.
- **Indexação:** a página está com `noindex, nofollow` (etapa de aprovação). `canonical`, `og:url` e `og:image` com endereço completo serão preenchidos quando houver domínio.
