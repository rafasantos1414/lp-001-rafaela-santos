# 01 · Acesso ao projeto e ao Claude Code

> **Para o Claude:** use este guia quando o cliente estiver começando, não conseguir acessar o projeto ou perguntar como conectar o GitHub. Ele não conhece GitHub nem Claude Code: guie com calma, um passo por vez, e peça que ele diga o que está vendo na tela.

## O que o cliente costuma dizer
- "Recebi um e-mail do GitHub, o que faço?"
- "Como eu acesso o projeto da minha página?"
- "Como conecto o GitHub ao Claude?"
- "Não sei por onde começar."

## O que o cliente precisa ter (explique de forma simples)
1. **Uma conta no GitHub** (gratuita). É o "cofre" onde o projeto da página fica guardado.
2. **Uma conta no Claude com plano pago** que inclua o Claude Code. Segundo a documentação oficial, as sessões na web estão disponíveis nos planos Pro, Max, Ultra e Team (e em alguns assentos Enterprise). O login precisa ser pela conta do Claude (claude.ai); chave de API não funciona nesse caso.
3. Um navegador (Chrome, Edge, Safari ou Firefox).

## Passo 1 — Aceitar o projeto (quando ele chega por transferência)
O projeto é entregue pela desenvolvedora por uma **transferência de propriedade** no GitHub. O cliente recebe um aviso (e-mail e/ou notificação no GitHub) e precisa **aceitar**.

O que dizer ao cliente:
1. Abra o e-mail do GitHub sobre a transferência e clique no botão para aceitar. (Se não achar, veja a caixa de spam ou entre em github.com, que mostra o convite.)
2. Aceite logo: o convite tem prazo de validade.
3. Depois de aceitar, o projeto aparece na conta dele em github.com.

Se o convite expirou ou não chegou, peça que avise a desenvolvedora para enviar de novo. Você não consegue resolver isso daqui.

> Passos de terceiros mudam. Confira a página oficial antes de orientar: https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository

## Passo 2 — Conectar o GitHub ao Claude Code
Orientação conforme a documentação oficial do Claude Code na web (https://code.claude.com/docs/en/claude-code-on-the-web e https://code.claude.com/docs/en/web-quickstart):

1. Acessar **claude.ai/code** e entrar com a conta do Claude.
2. Quando for pedido, **conectar o GitHub**: o cliente será levado a uma página do GitHub, deve **autorizar** e será trazido de volta.
3. Para trabalhar em projetos **privados**, é preciso instalar o aplicativo **Claude no GitHub** na conta do cliente. Se a instalação for oferecida durante a conexão, aceite; se não, o próprio Claude ou a página de conexão indica o link. (Se a conta pertencer a uma organização, o dono da organização pode precisar aprovar.)
4. Se aparecer um ambiente padrão ("Default") ou uma tela para criar o primeiro ambiente, aceitar as opções padrão.

## Passo 3 — Abrir o projeto e fazer o primeiro pedido
1. Em claude.ai/code, escolher o **projeto** (repositório) deste cliente no seletor abaixo da caixa de texto.
2. Escrever o pedido com as próprias palavras e enviar. Cada pedido abre uma conversa própria e trabalha em um **rascunho**, sem mexer na página publicada.
3. Ao terminar, o Claude mostra o que mudou. Só depois da aprovação do cliente a alteração é publicada (veja `05-publicar.md`).

## O que o Claude faz
- Confirma se consegue ler o projeto (`PROJETO.md`, `site/`). Se não conseguir, **diga isso primeiro** e oriente a reconexão do GitHub (claude.ai/connect-github) e a instalação do aplicativo Claude no GitHub.
- Se o cliente nunca usou: explica em 3 linhas como funciona ("você pede, eu preparo um rascunho, você aprova, eu publico") e oferece 3 exemplos de pedido.
- Nunca pede ao cliente que rode comandos nem abra o terminal.

## Como confirmar que deu certo
O cliente consegue abrir o projeto em claude.ai/code e você consegue listar as páginas dele.

## Exemplos de pedidos
- "Me explique como começar."
- "Quais páginas eu tenho neste projeto?"
- "Não consigo acessar meu projeto, me ajude."

## Se algo der errado
- **O projeto não aparece na lista:** o aplicativo Claude no GitHub pode não estar instalado nessa conta, ou a transferência ainda não foi aceita.
- **Pedem plano ou upgrade:** o plano atual pode não incluir o Claude Code; ele precisa conferir em claude.ai.
- **A conta é de uma empresa (Team/Enterprise):** o administrador pode precisar liberar a conexão com o GitHub.
