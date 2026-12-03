# 03 · Duplicar páginas, copiar o projeto e criar páginas novas

> **Para o Claude:** use este guia quando o cliente quiser outra versão de uma página (nova oferta, novo preço, outro público, teste A/B), um projeto separado para outro domínio ou hospedagem, ou uma página realmente nova. Há **três caminhos**. Em todos eles, **as páginas existentes são preservadas integralmente** e **nada é sobrescrito**.

## O que o cliente costuma dizer
- "Quero duplicar minha página para uma nova oferta."
- "Quero uma versão dessa página para o Black Friday."
- "Preciso de outra página igual, mas com outro produto, preço ou link."
- "Quero usar isso em outro domínio / outra hospedagem."
- "Quero uma página nova, diferente das que já tenho."

## Qual caminho usar?

| Situação | Caminho |
|---|---|
| Nova oferta ou variação **no mesmo projeto**, com o **mesmo domínio** e a mesma hospedagem | **A.** Duplicar uma página dentro do mesmo projeto |
| Usar o projeto em **outro domínio** ou **outra hospedagem** (marca-filha, outro negócio, separação de contas) | **B.** Cópia independente em outro repositório |
| Página **nova**, com estrutura diferente das existentes | **C.** Criar uma página nova com o esqueleto e os módulos da biblioteca |

Se não ficar claro, pergunte: *"A nova página vai ficar no mesmo endereço do site de hoje (por exemplo, `seusite.com.br/oferta-nova`) ou em outro site/domínio?"*

## Regras para os três caminhos
1. **A original nunca é alterada.** Nem editada, nem renomeada, nem movida, nem apagada.
2. **Nunca sobrescreva.** Antes de criar qualquer coisa, **verifique se o destino já existe**:
   - **A e C** — confira que **não existe** em `site/` nenhuma pasta **nem arquivo** com o nome escolhido. Isso inclui as pastas e arquivos da página principal, que fica na raiz de `site/` (por exemplo `img`, `fonts`, `style.css`, `script.js`, `index.html`). Compare **sem diferenciar maiúsculas de minúsculas**. Confira também a tabela de páginas em `PROJETO.md`. Pergunte se o endereço **já foi usado em anúncios** ou links, mesmo que a pasta já não exista.
   - **B** — confira que **não existe** um repositório com o nome desejado na conta do cliente.
   - **Se já existir:** **pare**, avise e proponha outro nome. Substituir uma página existente é "alterar a página" (`02-pedir-alteracoes.md`), exige **confirmação explícita** do cliente e uma versão salva antes. Nunca faça isso como parte de uma duplicação.
3. **Trabalhe em um rascunho** (branch própria), nunca na versão publicada.
4. **O nome do endereço** (slug) deve ser curto, em minúsculas, sem acentos nem espaços (ex.: `oferta-black-friday`). Ficará em `seudominio.com/oferta-black-friday/`. **Não mude depois que os anúncios estiverem no ar.**
5. **Perguntas antes de começar:** qual página é a base (A)? Qual é a nova oferta (nome, preço, link de compra, o que muda em texto e imagens)? Os **textos novos** já existem? (A copy é do cliente: não invente.) O rastreamento muda?
6. Ao terminar, **atualize `PROJETO.md`** e **faça a conferência final** (no fim deste guia).

---

## A. Duplicar uma página dentro do mesmo projeto (mesmo domínio)

1. **Verifique o destino** (regra 2).
2. **Copie a pasta** `site/<origem>/` para `site/<novo-slug>/` (inclui `index.html`, `style.css`, `script.js`, `img/`, `fonts/`). Se a origem for a **página principal** (`site/index.html`), copie **somente os arquivos dela** (`index.html`, `style.css`, `script.js`, `img/`, `fonts/`), **sem** as subpastas que são outras páginas.
3. **Não toque na original.**
4. **Troque o que é específico da nova oferta** no `index.html` da cópia:
   - `<title>`, `meta description`, `canonical` (novo endereço), `og:title`, `og:description`, `og:url`, `og:image`;
   - textos, preços e imagens que mudam;
   - **todos** os links de checkout;
   - nome do evento/ID de conversão, se mudar.
5. **Garanta que a cópia é autônoma:** os caminhos são **relativos** (`style.css`, `img/foto.webp`). Se achar um caminho começando por `/` ou apontando para fora da pasta, corrija.
6. **Enquanto não for aprovada**, mantenha `<meta name="robots" content="noindex, nofollow">`. Lembre: isso só orienta os buscadores; **não impede** que alguém com o endereço abra a página. Se houver sigilo, use a proteção de acesso da hospedagem (`05-publicar.md`). Remova o `noindex` só quando o cliente mandar publicar. Páginas de anúncio costumam permanecer `noindex`; pergunte o que o cliente prefere.
7. **Procure sobras da original** na cópia: nome do produto antigo, link de compra antigo, preço antigo, endereço antigo, imagem de compartilhamento antiga. A busca deve voltar **vazia** (ou só com o que o cliente quer manter de propósito).
8. **Rastreamento:** se a página original tem pixel, confira a seção de privacidade e consentimento de `04-rastreamento.md`; a cópia herda a mesma lógica (inclusive o carregamento só após consentimento, se houver).
9. **Atualize `PROJETO.md`:** nova linha na tabela de páginas (pasta, endereço, objetivo, "criada a partir de", situação), nova oferta, preço e link na tabela de checkout.
10. **Mostre o resultado**, peça aprovação e publique (`05-publicar.md`).

---

## B. Cópia independente do projeto em outro repositório (outro domínio ou outra hospedagem)

Use quando a nova versão **não deve** ficar ligada ao projeto atual: outro domínio, outra hospedagem, outra conta. O projeto original **não é alterado nem apagado**.

**Antes de começar**, pergunte: qual será o novo domínio e a nova hospedagem? O que deve ir para o novo projeto (todas as páginas ou só algumas)? É outra marca (muda identidade visual, checkout, rastreamento)? Confira a regra 2 (o nome do novo repositório não pode existir).

### Caminho 1 — Usar o próprio projeto como modelo (template), quando disponível
O projeto pode ser usado como **modelo** se estiver marcado como **Template repository** (no GitHub: **Settings → General → Template repository**; é uma configuração do dono do projeto, o cliente, e você o guia).
1. O cliente abre o projeto no GitHub e clica em **Use this template → Create a new repository**.
2. Escolhe o dono, dá um **nome novo** (que não exista) e marca **privado**.
3. O GitHub cria um repositório **novo e independente**, com **histórico próprio** (a cópia começa do zero). Conforme a documentação do GitHub, o novo repositório recebe os arquivos da branch padrão; confira em https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template

### Caminho 2 — Cópia independente sem usar o modelo (método seguro alternativo)
1. O cliente cria um **repositório novo, privado e vazio** no GitHub (botão **New repository**, sem arquivo inicial).
2. **Leve os arquivos para o novo repositório sem o histórico do antigo e sem tocar nele:**
   - Se você tiver acesso aos dois projetos na mesma sessão, copie os arquivos (**sem** a pasta de controle de versões `.git`) e salve como primeira versão do novo projeto;
   - caso contrário, o cliente baixa o projeto como arquivo ZIP (no GitHub: **Code → Download ZIP**) e o envia ao novo repositório pela página (**Add file → Upload files**). Confira os limites de envio do GitHub e, se forem muitos arquivos, envie em partes.
3. Garanta que o aplicativo do Claude no GitHub tenha acesso ao **novo** repositório (`01-acesso-e-claude-code.md`) e abra a sessão **nele**.

### Depois de criar o novo repositório (nos dois caminhos)
Trabalhe **somente no novo projeto**; nunca publique alterações no original.
1. **Limpe o que não se aplica:** remova páginas que não serão usadas **da cópia** (com confirmação do cliente), e **procure sobras** do projeto de origem: domínio, nome do produto, links de compra, IDs de rastreamento, imagens, endereços `canonical`/`og:`.
2. **Atualize `PROJETO.md`** (cliente/marca, páginas, checkout, rastreamento, privacidade, hospedagem e domínio) e o **`README.md`** (nome do produto, descrição, link real, captura de tela real; nada fictício).
3. **Rastreamento:** use os IDs do novo contexto e revise a privacidade e o consentimento (`04-rastreamento.md`).
4. **Hospedagem e domínio novos:** conecte o novo repositório (`05-publicar.md`) e o novo domínio (`06-dominio-e-dns.md`). Mantenha `noindex` até o go-live.
5. **Verifique** que a hospedagem do projeto original **não** foi alterada e que o histórico novo não traz informações indevidas.
6. **Direitos de uso:** imagens e fontes precisam ter licença para o novo uso; registre em `PROJETO.md`.

---

## C. Criar uma página nova com o esqueleto e os módulos da biblioteca

Use quando a página nova **não é uma variação** das existentes.

1. **Entenda o objetivo e o conteúdo:** público, oferta, **copy do cliente** (literal, sem inventar), imagens e links. Se o cliente tem uma **referência visual**, peça capturas de tela (desktop e celular) e, para animações, um vídeo curto. **Não copie** código, textos, imagens ou marcas de terceiros; use a referência apenas como inspiração de estrutura e ritmo.
2. **Apresente um plano curto** (seções, ordem, módulos que serão usados) e **aguarde a aprovação do cliente** antes de construir.
3. **Verifique o destino** (regra 2).
4. **Copie** `biblioteca/esqueleto/` (`index.html`, `style.css`, `script.js`, `img/`) para `site/<novo-slug>/`.
5. **Preencha o `<head>`** (título, descrição, `canonical`, `og:*`) e mantenha o `noindex` até a aprovação final (com o mesmo cuidado de sigilo da regra A.6).
6. **Identidade visual:** copie os valores do `:root` de uma página existente da mesma marca (ou de `PROJETO.md`) para o `style.css` da nova página. **Não edite a página existente.**
7. **Construa as seções** a partir da copy literal. Use **apenas** os módulos de `biblioteca/LEIA-ME.md` que a página realmente precisa, copiando cada um para o `style.css`/`script.js` **da nova página**. **Não crie CSS ou JS compartilhado** entre páginas.
8. **Rastreamento:** só após a avaliação de privacidade e consentimento (`04-rastreamento.md`).
9. **Atualize `PROJETO.md`**, mostre o resultado, peça aprovação e publique (`05-publicar.md`).

Se existir a pasta `desenvolvimento/` (fase de produção pela desenvolvedora), siga `desenvolvimento/REFERENCIAS.md` e `desenvolvimento/PROCESSO.md`.

---

## Conferência final (A, B e C)
- A página (ou o projeto) **de origem continua exatamente como estava**: nenhuma diferença nos arquivos dela.
- A nova página abre sem erros e com todos os links, imagens e estilos carregando, em celular e computador, sem rolagem horizontal.
- Busca por sobras da origem: vazia.
- Nada foi sobrescrito: o destino não existia antes.
- `PROJETO.md` está atualizado.

## Exemplos de pedidos
- "Duplique minha página principal para uma oferta de lançamento. O link de compra é https://… e o preço é R$ 97."
- "Crie uma cópia da página `oferta-a` chamada `oferta-b`, trocando o preço para R$ 127 e a garantia para 15 dias."
- "Quero testar um título diferente: duplique a página e use este título: '…'."
- "Quero usar esta página em outro domínio, com outra hospedagem. Crie uma cópia separada do projeto."
- "Crie uma página nova para meu segundo produto, com a mesma identidade visual."

## Se algo der errado
- **Você alterou a original sem querer:** **pare**, diga ao cliente e restaure a original a partir do histórico (`07-recuperar-versoes.md`).
- **A nova página ficou sem estilo ou imagens:** quase sempre é um caminho absoluto ou um arquivo que não foi copiado.
- **O destino já existia:** não sobrescreva. Proponha outro nome ou trate como alteração da página existente, com confirmação.
- **A cópia do projeto (B) mostra dados do projeto antigo:** procure sobras (domínio, IDs, links) e corrija antes de publicar.
