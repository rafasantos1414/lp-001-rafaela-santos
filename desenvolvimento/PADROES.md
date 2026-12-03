# Padrões técnicos e de qualidade

> **Uso interno (fase de produção). Esta pasta é removida antes da entrega.** Mantenha-a estritamente técnica: sem preços, sem dados de clientes ou da operação. O histórico do Git é transferido junto com o repositório.

## Prioridades (em ordem de importância)
1. **Qualidade visual** das landing pages.
2. **Fidelidade** à referência e à copy.
3. **Estrutura orientada à conversão.**
4. **Facilidade e velocidade de produção em volume.**
5. **Autonomia do cliente final.**
6. **Responsividade e performance.**
7. **Portabilidade e organização técnica.**
8. **Apresentação profissional do repositório.**

Em caso de conflito, decida pela ordem acima. Exemplo: um efeito que melhora a fidelidade à referência vale um pequeno custo de performance, desde que ele respeite os limites mínimos abaixo.

## 1. Tecnologia e organização
- HTML5, CSS3 e JavaScript puros. **Sem** frameworks, bibliotecas, CDN, build, npm, backend ou banco de dados.
- Uma página = uma pasta em `site/` (`index.html`, `style.css`, `script.js`, `img/`, `fonts/`), **autônoma**, com **caminhos relativos**. Sem CSS/JS compartilhado entre páginas.
- Ponto de partida: `biblioteca/esqueleto/`. Recursos opcionais: `biblioteca/modulos/` (veja `biblioteca/LEIA-ME.md`). Não transforme isso em framework ou em sistema de componentes.
- Variáveis CSS no `:root` para toda cor, fonte, espaço e tempo. Nada de valores soltos de marca.
- Comentários de seção no HTML (`<!-- SEÇÃO: Nome -->`) e blocos `/* ===== módulo: nome ===== */` no CSS/JS.
- Nomes de arquivos: minúsculas, sem acentos nem espaços. Textos de interface e comentários em português.

## 2. Qualidade visual
- Siga a **referência** (`REFERENCIAS.md`) em estrutura, hierarquia, proporções, ritmo e linguagem; use a **marca do cliente** em cores, fontes e imagens.
- Hierarquia clara: um `h1` por página; escala tipográfica consistente; no máximo 2 famílias de fonte.
- Espaçamento por escala (`--espaco-*`), não por números aleatórios. Alinhamentos precisos; nada "quase alinhado".
- Imagens de qualidade, com recorte e tratamento coerentes; sem esticar nem pixelar.
- Cada página deve parecer **projetada para aquele cliente**. Módulos iguais não podem resultar em páginas iguais: adapte formas, tempos, espaçamentos e efeitos à referência.
- **Compare lado a lado com a referência** (390, 768 e 1280 px) antes de aprovar.

## 3. Fidelidade à copy
- **Texto do cliente é literal.** Sem reescrever, resumir, "melhorar" ou traduzir. Correções ortográficas só com sinalização à desenvolvedora.
- Não inventar prova social, números, garantias, prazos, bônus ou depoimentos. Se o layout pedir algo que a copy não traz, **pergunte** ou deixe de fora.
- Preserve a ordem lógica da copy; reorganize apenas o que a referência exigir e registre.
- Faça uma **conferência de diferença** (copy original × texto da página) antes da revisão final.

## 4. Conversão
- **CTA principal** claro e acima da dobra no celular e no computador; repetido ao longo da página (após prova, após benefícios, no final), sempre com o mesmo destino.
- Rótulo de CTA específico e orientado à ação, **conforme a copy**.
- Uma única meta por página. Evite links que tirem o visitante da página, exceto o checkout, política de privacidade e termos.
- Prova social, garantia, oferta e FAQ posicionados onde reduzem fricção (próximos ao CTA), conforme a referência e a copy.
- Barra de CTA flutuante no celular quando a página for longa (módulo `cta-flutuante`).
- Checkout externo. Parâmetros de rastreamento (UTM etc.) preservados nos links quando o cliente usar.
- Link visível para **Política de Privacidade** e **Termos** (textos fornecidos pelo cliente).
- **Privacidade e consentimento:** antes de instalar qualquer ferramenta de rastreamento, avalie os requisitos aplicáveis (veja `guia/04-rastreamento.md`; referência: guia orientativo de cookies da ANPD, https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais). Quando o **consentimento prévio** for necessário, **não ative rastreadores não essenciais antes da autorização do visitante**. **Não adicione banner indiscriminadamente**: página sem rastreadores não essenciais não precisa dele. Você não dá parecer jurídico: apresente a avaliação ao cliente e registre a decisão em `PROJETO.md`.
- **Cuidado com promessas** que possam infringir políticas de anúncios ou leis (resultados garantidos, saúde, antes/depois): **avise** o cliente; a decisão é dele.

## 5. Responsividade
- **Mobile-first.** A página é projetada em ~360–390 px e depois enriquecida para telas maiores (breakpoints por conteúdo, p. ex. `40em`, `48em`, `64em`).
- Sem rolagem horizontal em nenhuma largura de 320 a 1920 px.
- Tipografia fluida (`clamp`). Containers com margem lateral fluida. Alvos de toque ≥ 44 px.
- `viewport` correto; `100vh` com cuidado (use `100svh`/`dvh` quando necessário); `env(safe-area-inset-*)` em elementos fixos.

## 6. Performance (metas)
- LCP < 2,5 s em 4G simulado; CLS < 0,1; INP < 200 ms. Lighthouse mobile ≥ 90 em Desempenho, ≥ 95 em Acessibilidade e Boas práticas, ≥ 90 em SEO.
- Peso total alvo: **< 1 MB** acima da dobra e **< 2,5 MB** na página (idealmente menos).
- **Imagens:** WebP/AVIF (JPG/PNG como alternativa), redimensionadas ao tamanho máximo exibido ×2; `width` e `height` sempre; `srcset`/`sizes` quando o tamanho variar; `loading="lazy"` abaixo da dobra; imagem principal com `fetchpriority="high"` (e preload quando fizer diferença). Nada de GIF animado pesado: prefira vídeo curto (MP4/WebM) sem som, ou animação CSS.
- **Fontes:** `.woff2` hospedadas, subconjunto latino, no máximo 2 famílias e 3 pesos, `font-display: swap`, preload da principal.
- **JS:** `defer`, pequeno, sem bloqueio de renderização. Scripts de rastreamento no `<head>` conforme exigência do fornecedor; avalie `async`.
- CSS sem sobras: remova variantes de módulos não usadas.
- Vídeo (se houver): `preload="none"` ou `metadata`, `poster`, nunca com autoplay com som.

## 7. Acessibilidade
- HTML semântico: `header`, `main`, `section` (com título), `footer`, `nav`, listas reais, botões `<button>`, links `<a>`.
- **Contraste** AA (4,5:1 para texto normal; 3:1 para texto grande e componentes de interface). Verifique texto sobre imagem.
- **Foco visível** em tudo que é interativo, ordem de tabulação lógica, link "pular para o conteúdo".
- `alt` descritivo (vazio apenas para decorativas); rótulos em campos; `aria-*` só quando necessário e correto.
- `prefers-reduced-motion` respeitado; sem animações que pisquem; sem autoplay de carrossel.
- Texto da copy como **texto**, nunca como imagem.
- Teste por teclado (Tab, Enter, Espaço, Esc) e ao menos uma auditoria automatizada (axe/Lighthouse) por página.

## 8. SEO básico e compartilhamento
- `title` e `meta description` próprios; `lang="pt-BR"`; `canonical` com o endereço final.
- Open Graph e Twitter Card com imagem 1200×630.
- **`noindex, nofollow` na etapa de aprovação**; decisão de indexação no go-live é do cliente (páginas de anúncio muitas vezes permanecem `noindex`).
- **`noindex` não é proteção de acesso:** apenas orienta os buscadores a não indexar; quem tem o endereço consegue abrir a página. Para confidencialidade, use a proteção de acesso da hospedagem (conforme o plano).
- Favicon e `theme-color`.

## 9. Rastreamento
- Use somente o código **oficial** fornecido para o cliente e **IDs da conta dele**. Nunca IDs de teste ou próprios.
- Espaço no `<head>` marcado `RASTREAMENTO`; um bloco comentado por ferramenta (quando o consentimento for exigido, o código é carregado por script apenas após a autorização, e não fixo no `<head>`).
- Evento de clique no checkout via atributo (`data-evento="checkout"`) e `script.js`, disparado apenas se a função da ferramenta existir.
- **Antes de instalar:** avalie privacidade e consentimento (seção 4). Se o consentimento prévio for exigido, as ferramentas não essenciais são carregadas **somente depois** da autorização do visitante.
- Conferir com as extensões oficiais (Meta Pixel Helper, Tag Assistant, etc.) antes da entrega, **inclusive que nada dispara antes do consentimento quando ele for exigido**; registrar no `PROJETO.md`.

## 10. Segurança e portabilidade
- Sem segredos, tokens ou chaves no repositório. Nenhum serviço ou conta da desenvolvedora como dependência (hospedagem, domínio, analytics, fontes, imagens, scripts).
- Nenhuma URL absoluta que aponte para ambientes da desenvolvedora.
- Todos os ativos com **licença transferível** ao cliente (própria, livre ou licenciada em nome dele); registre em `PROJETO.md`.
- Links externos para o checkout com `rel="noopener"` quando abrirem em nova aba.

## 11. Definição de pronto
Uma página só está pronta quando atende ao checklist de revisão de `PROCESSO.md` (seção "Revisão visual e técnica").
