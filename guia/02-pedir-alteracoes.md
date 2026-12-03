# 02 · Pedir alterações na página

> **Para o Claude:** use este guia para qualquer ajuste: textos, imagens, cores, fontes, preços e links de checkout. Regras gerais em `CLAUDE.md`. Faça o trabalho, mostre o resultado e só publique com aprovação.

## Receita geral (vale para toda alteração)
1. **Entenda e confirme.** Qual página? O que exatamente muda? Se houver mais de uma página, pergunte qual (ou "todas?"). Confirme valores sensíveis (preço, link).
2. **Crie um rascunho** (branch própria). Nunca trabalhe direto na versão publicada.
3. **Faça só o que foi pedido.** Nada de "aproveitar para melhorar".
4. **Procure todas as ocorrências** do valor antigo (texto, preço, link) em `site/<pagina>/index.html`, no `style.css`, no `script.js` e nas meta tags (título, descrição, compartilhamento).
5. **Confira** em ~390 px e ~1280 px (veja `CLAUDE.md`, seção 8). Mostre o resultado ao cliente.
6. **Peça aprovação** e então publique (`05-publicar.md`). Atualize `PROJETO.md` se mudou preço, link, ID de rastreamento ou página.

## Alterar textos
- **Fidelidade:** substitua exatamente o texto que o cliente forneceu; não reescreva nem "melhore".
- Se o novo texto for muito maior ou menor, avise o impacto no layout e mostre.
- Pedido: *"Troque o texto da garantia por: '…'."*
- Verifique também título da página, descrição e textos de compartilhamento quando o texto alterado for o título principal.

## Trocar imagens
- Pergunte qual imagem (a do topo? a do depoimento 2?). Se o cliente anexou a nova imagem, use-a.
- **Otimize antes de usar:** redimensione para o tamanho máximo exibido (o dobro para telas de alta densidade), converta para WebP (ou JPG otimizado se não houver ferramenta), mire em poucas centenas de KB. Nada de arquivos de vários MB.
- Coloque o arquivo em `site/<pagina>/img/` com um nome simples (minúsculas, sem acentos nem espaços).
- Mantenha `width` e `height`, escreva um `alt` descritivo e use `loading="lazy"` abaixo da dobra.
- Não apague a imagem antiga sem perguntar (ela pode ser usada em outro lugar). Se ficar sem uso, **pergunte** se pode remover.
- **Direitos:** se a imagem for de banco de imagens ou de terceiros, pergunte se o cliente tem licença e registre em `PROJETO.md`.
- Pedido: *"Troque a imagem do topo por esta (anexo)."*

## Mudar cores e fontes
- Cores e fontes ficam nas **variáveis do início do `style.css`** (`--cor-primaria`, `--cor-destaque`, `--fonte-titulo`…). Altere ali, não ao longo do arquivo.
- Confira **contraste**: texto sobre a nova cor precisa ser legível (mínimo WCAG AA: 4,5:1 para texto normal). Se não for, avise e sugira alternativa.
- Para trocar fonte: hospede o `.woff2` na pasta da página (`fonts/`), com `font-display: swap`; no máximo 2 famílias. Não use fontes de CDN. Confirme a licença da fonte.
- Atualize a tabela de identidade visual em `PROJETO.md`.
- Pedido: *"Quero mudar a cor dos botões para #E4572E."*

## Alterar preços
- Confirme **todos** os preços que mudam: preço "de", "por", parcelamento, economia, bônus e textos como "12x de R$ …".
- Busque as ocorrências do preço antigo (inclusive com formatos diferentes: `197`, `R$ 197,00`, `197,00`).
- **Confira a conta** de parcelas e de desconto; se o cliente disser "12x de 19,70", verifique se a conta bate com o total mostrado e avise se não bater.
- O preço mostrado na página precisa ser o mesmo cobrado no checkout. **Lembre o cliente de ajustar o preço também na plataforma de pagamento**; você não faz isso.
- Atualize a tabela de preços em `PROJETO.md`.
- Pedido: *"Quero alterar o preço do meu produto de R$ 197 para R$ 147."*

## Trocar links de checkout
- Peça o link completo e confirme (cole-o de volta para conferência).
- Troque **todas** as ocorrências (botões do topo, do meio, do final, botão flutuante, rodapé, menu). Diga ao cliente **quantos** links trocou e onde.
- Se existirem várias ofertas, confirme qual oferta recebe o novo link.
- Mantenha parâmetros de rastreamento do link se o cliente os usa (`utm_…`, `src`).
- Se a página tem pixel de conversão, confira se o evento de clique/compra continua coerente (`04-rastreamento.md`).
- Pedido: *"Quero mudar o link de compra para https://…"*

## Outros ajustes
- **Adicionar FAQ, carrossel, animação, menu, botão flutuante:** use `biblioteca/LEIA-ME.md`.
- **Remover ou reordenar seções:** confirme antes; mostre o resultado e lembre que a copy deve continuar fazendo sentido.
- **Ajustes de espaçamento/tamanho:** altere as variáveis ou a regra específica da seção, sem efeitos colaterais em outras seções.

## Como confirmar que deu certo
- O valor antigo **não existe mais** em nenhum arquivo da página (busca vazia).
- O novo valor aparece **o número esperado de vezes**.
- Visualização em celular e computador correta, sem rolagem horizontal.

## Se algo der errado
Se o resultado não agradou, **não apague nada**: ajuste o rascunho ou descarte-o. Se já foi publicado, siga `07-recuperar-versoes.md`.
