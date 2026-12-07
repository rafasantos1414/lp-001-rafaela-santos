# Especialista em Seguro de Vida

Landing page de venda do e-book "Especialista em Seguro de Vida", de Rafaela Santos. Para corretores que querem vender seguro de vida com segurança: coberturas explicadas, cálculo do capital segurado com exemplos resolvidos e abordagem consultiva. O objetivo da página é levar o visitante à compra do e-book (com 3 bônus) pelo checkout da Hubla.

![Captura de tela da landing page](guia/img/captura.jpg)

**Página no ar:** https://pontodevirada.live/

## Como usar este projeto

Você não precisa saber programar. Abra o **Claude Code** neste projeto e escreva, com suas palavras, o que deseja. O Claude lê as instruções deste projeto (`CLAUDE.md` e a pasta `guia/`), faz a alteração, mostra o resultado e, depois da sua aprovação, publica.

Primeira vez por aqui? Peça: **"Me explique como começar."**

### Exemplos de pedidos

- "Quero alterar o preço do meu produto para R$ ___."
- "Quero trocar a imagem do topo da página por esta."
- "Quero mudar o link do botão de compra para este novo."
- "Troque o texto da garantia por: ___."
- "Quero mudar a cor dos botões para ___."
- "Quero duplicar minha página para uma nova oferta."
- "Instale o pixel do Meta na minha página. Meu ID é ___."
- "Quero publicar minha página."
- "Quero configurar meu domínio ___ para esta página."
- "Quero voltar para a versão anterior."

### Editar e duplicar com segurança

- Cada pedido é feito em um **rascunho** e só vai ao ar depois da sua aprovação.
- O projeto guarda o **histórico de todas as versões**: é possível voltar atrás sempre que quiser.
- Para criar uma nova oferta, o Claude **copia** a página existente. A original não é alterada.
- Páginas publicadas não são renomeadas nem apagadas sem a sua confirmação.

## Tecnologias

HTML5, CSS3 e JavaScript puro. Sem frameworks, sem banco de dados, sem etapa de build. Funciona em qualquer hospedagem de sites estáticos.

Hospedagem: Hostinger (publicação automática a partir da versão principal do projeto).

## Estrutura de arquivos

```
README.md          apresentação do projeto
CLAUDE.md          instruções permanentes para o Claude Code
PROJETO.md         ficha do projeto (marca, páginas, checkout, rastreamento, hospedagem)
guia/              passo a passo de cada tarefa (base de conhecimento do Claude)
biblioteca/        esqueleto e recursos opcionais (animações, FAQ, carrossel, menu…)
site/              única pasta publicada na internet
  index.html …     página principal
  <nome-da-oferta>/  cada página adicional, em sua própria pasta
```

Cada página é autônoma: uma pasta com `index.html`, `style.css`, `script.js` e `img/`.
