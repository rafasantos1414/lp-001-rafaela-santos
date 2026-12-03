# 07 · Recuperar versões anteriores

> **Para o Claude:** use este guia quando o cliente quiser desfazer uma alteração, voltar a como a página estava em certa data, ou disser que "estragou". O projeto guarda o **histórico de todas as versões**; nada se perde. **Nunca** reescreva o histórico: voltar atrás é criar uma **nova versão** que desfaz a anterior.

## Como explicar ao cliente
"Cada alteração fica salva como uma versão, como um 'desfazer' que guarda tudo. Posso voltar a página para como ela estava em qualquer momento, sem perder o que fizemos depois."

## O que o cliente costuma dizer
- "Quero voltar para a versão anterior."
- "A página estava melhor ontem, volta como estava."
- "Mudei o preço sem querer, desfaz."
- "Apaguei uma imagem, recupera."

## O que perguntar
1. **O que voltar?** Tudo, ou só uma coisa (um preço, uma imagem, uma seção)?
2. **De quando?** Uma data, "antes da última mudança", "a versão da entrega".
3. **Qual página?**

## O que o Claude faz
1. **Procure a versão certa** no histórico (mensagens de cada versão em português descrevem o que mudou; a entrega do projeto foi marcada com a etiqueta `entrega-v1`). **Mostre ao cliente** as opções, em linguagem simples, com data e descrição: *"Encontrei estas versões: (1) 12/03 — Altera o preço…; (2) 10/03 — Troca a imagem do topo…"*
2. **Confirme** qual será restaurada e o que será desfeito.
3. **Trabalhe em um rascunho** e restaure por uma **nova versão**:
   - Para desfazer **uma alteração específica**: desfaça somente aquela versão (revert).
   - Para voltar **uma página a como estava em uma data**: traga de volta os arquivos daquela página naquele ponto do histórico e salve uma nova versão. Não toque em outras páginas.
   - Para voltar **um arquivo ou uma imagem apagada**: recupere-o do histórico.
4. **Nunca use** `git reset --hard`, `git push --force`, nem apague versões. Isso destruiria o histórico.
5. **Mostre o resultado** (captura de tela, prévia ou descrição) e peça aprovação.
6. **Publique** (`05-publicar.md`).
7. Atualize `PROJETO.md` se o preço, o link ou o rastreamento voltaram a valores antigos.

## Alternativa imediata: voltar a publicação na hospedagem
A maioria das hospedagens permite **republicar uma publicação anterior em um clique** (Cloudflare: histórico de implantações do projeto; Netlify: "Deploys" → escolher → publicar). Isso é útil quando algo quebrou no ar e o cliente precisa de alívio imediato.
- Oriente o cliente a abrir o painel, escolher a última publicação que estava boa e usar a opção de voltar/republicar (confira os nomes na documentação oficial).
- **Atenção:** isso não altera o projeto, só o que está no ar. Em seguida, **desfaça também no projeto** (passos acima), senão a próxima publicação trará a alteração problemática de volta.

## Como confirmar que deu certo
- A página (ou o item específico) está como na versão escolhida.
- As alterações **posteriores** que o cliente quer manter continuam lá (se for o caso).
- A página abre sem erros e o histórico continua intacto (a restauração aparece como uma nova versão).

## Exemplos de pedidos
- "Desfaça a última alteração que você fez."
- "Volte a página `oferta-a` para como estava em 10 de março."
- "Recupere a imagem do topo que eu apaguei."
- "Quero voltar ao projeto como foi entregue."

## Se algo der errado
- **Não achei a versão que o cliente descreve:** mostre as mais próximas e pergunte; se ele não se lembra, ofereça visualizar versões antigas para escolher.
- **A restauração trouxe de volta algo indesejado:** como tudo fica no histórico, é possível ajustar novamente; não se preocupe em "perder" nada.
- **O histórico parece ter sido apagado** (algo foi feito fora do Claude): interrompa, não tente consertar com comandos destrutivos e peça ao cliente para contar o que foi feito; o GitHub também mantém registros que podem ajudar.
