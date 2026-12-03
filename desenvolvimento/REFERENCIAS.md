# Desenvolvimento a partir de referências visuais

> **Uso interno (fase de produção). Esta pasta é removida antes da entrega.** Não inclua aqui nenhum dado comercial ou de clientes.

A desenvolvedora sempre fornece **uma ou mais landing pages de referência** para orientar a modelagem visual. O processo **não** é criar um conceito visual do zero: é **analisar a referência e reconstruí-la** com o conteúdo, a marca e as necessidades comerciais do cliente.

## Insumos de cada projeto
1. Briefing do cliente.
2. Copy completa (fiel, sem reescrever).
3. Materiais e imagens do produto.
4. Identidade visual do cliente, quando existir.
5. Uma ou mais referências de landing pages.

## Regra de ouro: não presumir
- **Só afirme que analisou o que realmente conseguiu ver.** Se não conseguir abrir ou inspecionar a referência (site bloqueado, exige login, é um vídeo, a URL falhou), **diga isso e peça capturas ou materiais complementares**: capturas de tela de página inteira em desktop **e** celular, e, para animações, um vídeo curto de rolagem e interação.
- Capturas estáticas **não mostram** animação, hover, foco nem comportamento responsivo. Nesses itens, **não invente**: peça vídeo ou descrição, ou registre como "não verificado".
- Se houver várias referências, **pergunte o papel de cada uma** ("estrutura da A, estética da B") e registre.
- Para cada ponto do relatório, indique a **fonte da observação**: *inspecionado no navegador*, *medido*, *visto em captura*, *informado pela desenvolvedora* ou *não verificado*.

## O que analisar (checklist)

| # | Aspecto | O que registrar | Como obter |
|---|---|---|---|
| 1 | **Estrutura e composição** | ordem das seções, função de cada uma, largura de container, grade, alinhamentos | rolagem completa; abrir no navegador e medir |
| 2 | **Hierarquia tipográfica** | família (categoria: serifada, geométrica…), tamanhos relativos (H1/H2/corpo), pesos, entrelinha, caixa-alta, tracking | inspecionar estilos computados ou estimar em captura |
| 3 | **Distribuição das seções** | alternância de fundos, densidade, o que abre e o que fecha a página | mapa de seções |
| 4 | **Proporções e espaçamentos** | respiros verticais entre seções, padding de cards, razão imagem/texto, raios | medir (estilos computados) |
| 5 | **Paleta e linguagem estética** | cores dominantes e de apoio, contraste, bordas, sombras, texturas, fotografia vs ilustração, tom (premium, popular, técnico…) | amostrar cores; descrever |
| 6 | **Posicionamento dos CTAs** | onde aparecem, quantas vezes, rótulo, estilo, se há barra fixa | contar e localizar |
| 7 | **Comportamento responsivo** | o que empilha, some, reordena, muda de tamanho em ~390, ~768 e ~1280 px; menu mobile | redimensionar a janela |
| 8 | **Animações e microinterações** | tipo, gatilho (carga, rolagem, hover), duração, easing, escalonamento | inspecionar/assistir; vídeo |
| 9 | **Tratamento de imagens** | recortes, máscaras, proporções, sobreposições, cantos, fundo removido, mockups | observar |
| 10 | **Ritmo visual** | pontos de respiro, de alta densidade, alternância texto/imagem, sensação de progressão até o CTA | síntese dos itens anteriores |

## Limites: orientar, não copiar
- **Não copie** código (HTML/CSS/JS), textos, imagens, ilustrações, ícones, logotipos, marcas, fontes licenciadas ou vídeos de terceiros sem autorização.
- Extraia **princípios** (estrutura, proporções, ritmo, comportamento) e **reimplemente do zero**, com a copy e as imagens do cliente.
- Fonte proprietária da referência: use a fonte da marca do cliente ou uma alternativa livre/licenciada de personalidade semelhante.
- Em conflito, vale nesta ordem: **identidade visual do cliente > copy > referência**. A referência nunca justifica alterar o texto do cliente.
- Não versione no repositório do cliente capturas ou notas sobre a referência: podem ser material de terceiros.

## Como transformar a análise em página

### Etapa 1 — Analisar e planejar (sem construir nada)
1. **Analise** briefing, copy, materiais e referências, seguindo o checklist acima. Se a referência não for acessível, peça capturas e materiais complementares (veja "Regra de ouro").
2. **Mapa copy → seções:** associe cada bloco da copy a uma seção da referência. Se a copy tiver blocos sem equivalente (ou vice-versa), registre a decisão. Seção da referência sem conteúdo no briefing **não é inventada**.
3. **Tokens da marca:** defina as variáveis do `:root` com a paleta e as fontes do cliente (não as da referência), mantendo a escala e os contrastes sugeridos.
4. **Escolha de módulos** da `biblioteca/` apenas para o que a referência mostra (ex.: revelação ao rolar, FAQ, carrossel, barra de CTA, menu). **Nada por garantia.**
5. **Apresente à desenvolvedora o relatório de análise e um plano visual e de implementação objetivo** (modelo abaixo).

### Portão de aprovação (obrigatório)
**Não prossiga automaticamente.** Depois de apresentar o relatório e o plano, **pare e aguarde a aprovação explícita da desenvolvedora** antes de copiar o esqueleto, criar qualquer arquivo em `site/` ou iniciar a construção da página. Isso vale mesmo quando a referência é acessível e o plano parece óbvio. Se a desenvolvedora pedir ajustes, atualize o plano e aguarde nova aprovação. Perguntas e pendências entram no relatório; não as resolva por conta própria presumindo respostas.

### Etapa 2 — Construir (somente após a aprovação)
6. **Construa** a página (esqueleto → seções → módulos) e **compare lado a lado** com a referência em 390, 768 e 1280 px: estrutura, hierarquia, espaçamentos, ritmo. Itere até a fidelidade desejada.
7. **Adapte** onde a marca ou o conteúdo exigirem; registre os desvios intencionais. Mudanças relevantes em relação ao plano aprovado voltam à desenvolvedora antes de seguir.

## Modelo de relatório de análise

```markdown
### Referência(s) e como foram analisadas
- [URL/arquivo] — papel: [estrutura | estética | tudo] — acesso: [inspecionada | só capturas | não acessível → capturas pedidas]

### Resumo por aspecto (fonte entre parênteses)
1. Estrutura: …
2. Tipografia: …
…
10. Ritmo: …

### Não verificado / pendente
- …

### Plano
- Seções e mapeamento da copy: …
- Tokens da marca: …
- Módulos da biblioteca: …
- Desvios intencionais em relação à referência: …
- Perguntas e pendências para a desenvolvedora: …

### Aprovação
**Aguardando aprovação da desenvolvedora. Nada será construído antes dela.**
```

## Erros comuns
- Reproduzir a referência "por cima" (copiar o código) em vez de reconstruí-la.
- Deixar a referência decidir cores e fontes, no lugar da marca do cliente.
- Presumir animações a partir de captura estática.
- Preencher seções da referência com texto inventado.
- Aplicar todos os módulos só porque existem (páginas pesadas e parecidas).
- **Começar a construir sem a aprovação do plano visual e de implementação.**
