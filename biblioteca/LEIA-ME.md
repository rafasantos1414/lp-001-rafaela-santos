# Biblioteca técnica

Recursos opcionais, independentes e leves para as landing pages. **Não é um framework nem um modelo visual:** nenhum módulo define a identidade da página. Cores, fontes, raios e tempos vêm das variáveis do `:root` de cada página, e todo módulo funciona (ou degrada com elegância) sem JavaScript.

Quem usa: o Claude, ao montar ou alterar uma página. Escolha **somente** o que a página precisa, copie para dentro da pasta da página e ajuste ao visual da marca.

## Conteúdo

```
biblioteca/
├── esqueleto/               ponto de partida de uma página nova (sem design, sem conteúdo)
│   ├── index.html           <head> completo, marcadores PREENCHER, espaços de rastreamento
│   ├── style.css            reset, variáveis, tipografia fluida, containers, grid/flex, acessibilidade
│   ├── script.js            vazio, pronto para receber módulos
│   └── img/
└── modulos/
    └── <módulo>/            <módulo>.css, <módulo>.js (se precisar) e exemplo.html funcional
```

## Fundamentos (já incluídos no `esqueleto/style.css`)
Todo projeto novo começa com isto; não é preciso copiar nada à parte.

| Recurso | Onde | Como usar |
|---|---|---|
| Reset enxuto | seção 2 do `style.css` | já aplicado |
| Variáveis (cores, fontes, espaços, tempos) | `:root` | edite os valores da marca; **nunca** coloque cor/fonte solta pelo arquivo |
| Tipografia fluida | `--texto-sm` … `--texto-3xl` | cresce entre 360 e 1280 px sem media queries |
| Containers responsivos | `.container`, `.container--texto`, `.secao` | largura, margens laterais e respiro vertical fluidos |
| Grid e flex | `.grid` (auto-fit, `--min`), `.flex`, `.pilha` | reorganizam sozinhos; ajuste com `--min`, `--gap` |
| Imagens | `.img-cobre` e `modulos/imagens/exemplo.html` | proporção fixa; `<picture>`, `srcset`, `fetchpriority` |
| Acessibilidade | `:focus-visible`, `.sr-only`, `.pular-conteudo` | foco visível, texto só para leitores de tela, link de pular |
| `prefers-reduced-motion` | seção 4 do `style.css` | desliga movimento para quem pede menos animação |
| Conteúdo visível sem JS | `<html class="js">` + regras `.js …` | só esconde algo quando o JS está ativo, com falha segura |

Demonstração: `modulos/fundamentos/exemplo.html`.

## Módulos opcionais

| Módulo | O que faz | Arquivos | JS? | Sem JS |
|---|---|---|---|---|
| `revelar` | Fade, subir, descer, esquerda, direita, zoom ao rolar; entradas escalonadas; Intersection Observer | `revelar.css`, `revelar.js` | sim | conteúdo visível; falha segura em 3 s se o JS não iniciar |
| `botoes` | Hover, foco, ativo/pressionado, transições; efeitos `brilho`, `preencher`, `pulsar`; `.link-animado`, `.elevar` | `botoes.css` | não | funciona igual |
| `faq` | Perguntas expansíveis com `<details>`, abre um por vez | `faq.css` | não | funciona igual |
| `carrossel` | Carrossel responsivo por rolagem nativa + botões e pontos | `carrossel.css`, `carrossel.js` | opcional (controles) | rola por toque/teclado; sem botões mortos |
| `ancoras` | Rolagem suave, compensação do cabeçalho fixo, item ativo do menu | `ancoras.css`, `ancoras.js` (opcional) | opcional | âncoras nativas funcionam |
| `cta-flutuante` | Barra de CTA fixa que aparece após a primeira seção e some junto do CTA final | `cta-flutuante.css`, `cta-flutuante.js` | sim | barra sempre visível |
| `menu-mobile` | Menu "hambúrguer" no celular (teclado, Esc, clique fora) | `menu-mobile.css`, `menu-mobile.js` | sim | links sempre visíveis |
| `imagens` | Padrões de `<picture>`, `srcset`, `loading`, `fetchpriority` | `exemplo.html` | não | — |

Cada módulo tem um **`exemplo.html` funcional**: abra no navegador para ver e testar. O comentário no topo de cada `.css`/`.js` documenta as classes, os atributos e as variáveis de ajuste.

## Como incorporar um módulo a uma página
1. Escolha o módulo pelo que a **referência visual e o briefing** pedem. Não adicione "por garantia".
2. **CSS:** cole o conteúdo de `<módulo>.css` no fim do `style.css` da página, dentro de um bloco  
   `/* ===== módulo: nome ===== */` (o cabeçalho do arquivo já traz essa linha).
3. **JS** (se houver): cole o conteúdo de `<módulo>.js` no `script.js` da página, também em bloco próprio. Cada módulo é uma função isolada e não cria variáveis globais.
4. **HTML:** copie a estrutura do `exemplo.html` do módulo para a seção desejada e troque os textos.
5. **Adapte ao visual:** os módulos usam as variáveis da página (`--cor-primaria`, `--raio`, `--duracao`…). Ajuste espaçamentos, tamanhos e efeitos para seguir a referência e a marca. **Duas páginas com o mesmo módulo não devem ficar iguais.**
6. **Pronto para JS que não carrega:** se o módulo esconde conteúdo com JS ativo (`revelar`), mantenha o `<script>…classList.add('js')…</script>` do `<head>` (já presente no esqueleto).
7. Teste: sem JS (desative nas ferramentas do navegador), com `prefers-reduced-motion` ativo, em 360 px e 1280 px, e por teclado (Tab, Enter, Espaço, Esc).
8. **Remova** da página qualquer parte do módulo que não for usada (variantes, efeitos).

## Regras
- Sem bibliotecas externas de animação, sem CDN, sem frameworks. Tudo aqui é HTML, CSS e JS puros.
- **Animação aprimora, não esconde:** nada importante pode depender de JS ou de animação para ser lido.
- Efeitos de atenção (`pulsar`, animações longas) com moderação: no máximo um por tela.
- `revelar` + `carrossel`: aplique `data-revelar` no carrossel inteiro, nunca em cada item.
- `revelar` + `elevar`/hover próprio: use `data-revelar` em um elemento-pai, ou deixe como está (o módulo devolve o elemento ao estado normal ao fim da animação).
- Se a página precisar de um recurso que não está aqui, escreva-o seguindo os mesmos padrões (isolado, leve, acessível, com falha segura) e, se for reutilizável, proponha-o à biblioteca.

## O que a biblioteca **não** tem de propósito
Autoplay de carrossel, parallax, bibliotecas de partículas, animações baseadas em scroll contínuo, temas prontos e qualquer layout de seção. Cada um pesa, atrapalha a acessibilidade ou tende a deixar as páginas parecidas. Peça-os à desenvolvedora se uma referência realmente exigir.
