# 04 · Pixels e ferramentas de rastreamento

> **Para o Claude:** use este guia para instalar, trocar ou conferir Meta Pixel, Google Analytics 4, Google Ads, TikTok Pixel e similares. **Nunca use um código de memória:** os códigos mudam. Use o trecho oficial que o cliente colar, ou peça que ele o copie da própria ferramenta. Nunca coloque IDs de teste ou de outras contas.

## O que o cliente costuma dizer
- "Instale o pixel do Meta na minha página."
- "Quero medir as vendas no Google Analytics."
- "Meu pixel parou de funcionar."
- "Troquei de conta de anúncios, mude o ID do pixel."

## O que perguntar
1. **Qual ferramenta?** Meta Pixel, GA4, Google Ads, TikTok, outra.
2. **Em quais páginas?** (todas ou só uma). Cada página tem seu próprio `index.html`.
3. **O código ou ID:** peça que o cliente cole o **código completo** que a ferramenta fornece ou, no mínimo, o ID. Onde ele encontra:
   - **Meta (Facebook/Instagram):** no Gerenciador de Eventos, em "Fontes de dados" → o Pixel; o ID é o número do pixel.
   - **Google Analytics 4:** em Administrador → Fluxos de dados → o fluxo da web; o ID de medição começa com `G-`.
   - **Google Ads:** em Metas → Conversões → a conversão; o ID e o rótulo da conversão.
   - **TikTok:** no Gerenciador de Eventos do TikTok Ads, em "Gerenciar" → o Pixel.
   (Menus mudam; se não achar, peça uma captura de tela e oriente a partir dela.)
4. **O que medir?** Normalmente: visualização da página e **clique no botão de compra** (início de checkout). A compra em si geralmente é medida na plataforma de pagamento, que tem seu próprio campo para pixel.

## Antes de instalar: privacidade e consentimento
**Não instale rastreadores antes de avaliar este ponto.** Cookies e rastreadores **não essenciais** (publicidade, remarketing, medição de audiência, mapas de calor etc.) têm requisitos de privacidade (LGPD no Brasil; outras regras para o público de outros países). Referência: guia orientativo de cookies e proteção de dados pessoais da ANPD, https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais

Você **não dá parecer jurídico**: ajude o cliente a decidir e a documentar.
1. **Liste o que será instalado e classifique:** *essencial* (necessário ao funcionamento da página) ou *não essencial* (anúncios, remarketing, analytics, mapas de calor…). Pixels de anúncios e de analytics são, em geral, não essenciais.
2. **Se não houver nenhum rastreador não essencial, não adicione banner.** Não coloque avisos em páginas que não precisam deles. Mantenha a Política de Privacidade acessível se houver qualquer coleta de dados.
3. **Se houver rastreador não essencial**, pergunte ao cliente qual **base legal** ele adota ou o que a assessoria jurídica dele orienta. Quando o caminho for o **consentimento prévio**:
   - **nenhum rastreador não essencial é ativado antes da autorização do visitante**; o código das ferramentas **não** fica fixo no `<head>`: é carregado por script **somente depois** do "aceitar";
   - o aviso explica o uso em linguagem simples, oferece **aceitar e recusar com o mesmo destaque**, tem link para a Política de Privacidade/Cookies e permite **rever a escolha** depois;
   - a escolha do visitante é guardada no navegador dele; recusar significa que nada não essencial é carregado;
   - implemente em HTML, CSS e JS puros, **sem biblioteca externa nem serviço de terceiros** (a menos que o cliente peça), de forma enxuta e acessível (foco, teclado, leitor de tela).
4. **Teste:** sem aceitar, abra a página com as ferramentas de desenvolvedor (aba Rede/Network) e confirme que **nenhuma requisição das ferramentas** acontece; depois de aceitar, confirme que dispara. Se não puder testar, diga isso ao cliente.
5. Se o cliente decidir de outro modo, **explique o risco de forma simples**, registre a decisão dele em `PROJETO.md` e siga o que ele decidir dentro da lei; você não impede, mas também não minimiza.
6. **Registre em `PROJETO.md`** (Privacidade e consentimento): o que foi decidido e como foi implementado.

## O que o Claude faz
1. **Rascunho** (branch). Não trabalhe na versão publicada.
2. Instale o código oficial conforme a avaliação acima. **Sem exigência de consentimento prévio:** cole-o no `<head>` de `site/<pagina>/index.html`, no espaço indicado pelo comentário `RASTREAMENTO`. **Com consentimento prévio:** carregue-o por script apenas após a autorização. Um bloco por ferramenta, cada um com um comentário identificando-o. Não duplique um mesmo pixel.
3. **Evento de clique no checkout:** nos botões de compra (links de checkout), registre o evento da ferramenta usada. Use um atributo para localizá-los sem alterar o visual (por exemplo, `data-evento="checkout"`) e um pequeno trecho em `script.js` que, ao clicar, chama a função da ferramenta **somente se ela existir** (por exemplo, `if (window.fbq) …`). O nome exato do evento deve vir da documentação oficial da ferramenta.
4. **Troca de ID:** busque o ID antigo em **todos** os arquivos da página e troque em todos os lugares; a busca pelo antigo deve voltar vazia. Nunca deixe dois pixels de contas diferentes na mesma página sem o cliente pedir.
5. **Privacidade:** páginas com pixel precisam de **Política de Privacidade** acessível (link no rodapé); se não houver, avise. O consentimento segue a avaliação da seção "Antes de instalar" acima.
6. **Atualize `PROJETO.md`**, seção Rastreamento (ferramenta, ID, em quais páginas).

## Como conferir que está funcionando
Você não consegue ver as contas do cliente. Oriente-o a conferir:
- **Meta:** extensão de navegador "Meta Pixel Helper" (Chrome) mostra se o pixel disparou; no Gerenciador de Eventos, a aba "Testar eventos".
- **GA4:** relatório "Tempo real" (abrir a página e ver a visita aparecer) ou o DebugView.
- **Google Ads:** extensão "Tag Assistant" do Google.
- **TikTok:** extensão "TikTok Pixel Helper".
Peça que abra a página **publicada** (não só a prévia) e clique no botão de compra para ver o evento. Quando houver consentimento prévio, o teste deve ser feito **depois de aceitar** (e, para conferir o contrário, também **sem aceitar**: nada deve disparar).

Se você puder abrir a página em um navegador automatizado, confirme ao menos que o script da ferramenta é carregado e que não há erro no console, e **diga ao cliente que isso não substitui** a conferência dentro da conta dele.

## Exemplos de pedidos
- "Instale o pixel do Meta em todas as minhas páginas. O código é este: …"
- "Meu ID do Google Analytics é G-XXXXXXXX. Instale na página `oferta-b`."
- "Troquei de conta de anúncios; o novo ID do pixel é ___. Atualize em todas as páginas."
- "Registre um evento quando alguém clicar em 'Quero comprar'."

## Se algo der errado
- **O pixel não aparece nos testes:** bloqueadores de anúncios e navegadores com privacidade reforçada impedem o disparo; peça que teste em uma janela anônima sem extensões.
- **Evento dobrado:** o código foi colado duas vezes ou há outra ferramenta (gerenciador de tags) instalando o mesmo pixel.
- **Código antigo ainda dispara:** procure por outras páginas copiadas (`03-duplicar-e-novas-ofertas.md`) que herdaram o ID antigo.
