# 06 · Domínio e DNS

> **Para o Claude:** use este guia quando o cliente quiser que a página apareça em um endereço próprio (`meusite.com.br`, `oferta.meusite.com.br`). DNS é o assunto mais técnico para esse cliente: explique com analogias e peça capturas de tela. Você **não** acessa o painel do domínio nem da hospedagem; o cliente é quem clica. Sua função é dizer **exatamente** o que preencher.

## Analogia para o cliente
O **domínio** é o nome da rua; a **hospedagem** é o terreno onde a página mora; o **DNS** é a placa que diz ao navegador "esse nome leva para aquele terreno". Configurar o domínio é trocar essa placa.

## O que o cliente costuma dizer
- "Quero usar meu domínio na página."
- "Comprei um domínio, e agora?"
- "Meu domínio não abre / aparece erro de segurança."

## Antes de começar, descubra
1. **O cliente já tem o domínio?** Onde foi registrado (Registro.br, GoDaddy, Hostinger, Cloudflare…)? Se não tem, ele precisa registrar um (o Claude não compra).
2. **Qual endereço quer usar?** Domínio raiz (`meusite.com.br`), com `www` ou um subdomínio (`oferta.meusite.com.br`)?
3. **Onde está o DNS hoje?** (No mesmo lugar do registro, ou em outro serviço como o Cloudflare?) Peça uma captura da tela de DNS/zona do domínio.
4. **Esse domínio já tem site, e-mail ou outros serviços?** **Atenção:** alterar registros de e-mail (MX, TXT) ou apagar registros existentes pode **derrubar o e-mail do cliente**. Só altere os registros indicados para o site; nunca apague os de e-mail.
5. **Qual hospedagem?** (`PROJETO.md`, `05-publicar.md`).

## Passo a passo geral
1. **Na hospedagem**, o cliente abre o projeto, vai em "Domínios personalizados" (Custom domains) e **adiciona** o domínio desejado. A hospedagem mostra **quais registros DNS criar**.
2. **No lugar onde o DNS do domínio é gerenciado**, o cliente cria esses registros. Os tipos mais comuns:
   - **Subdomínio ou `www`:** um registro **CNAME** apontando para o endereço que a hospedagem informar (algo como `projeto.pages.dev` ou `site.netlify.app`).
   - **Domínio raiz** (sem `www`): depende da hospedagem. Algumas pedem registros **A/AAAA** ou "ALIAS/ANAME", outras exigem que o DNS do domínio esteja nela (o Cloudflare costuma exigir isso para o domínio raiz; confira). Siga **exatamente** o que a tela da hospedagem mostrar e a documentação oficial.
3. **Aguarde a propagação:** de alguns minutos até 24 horas (às vezes 48), dependendo do serviço.
4. A hospedagem emite o certificado de segurança (cadeado/HTTPS) automaticamente quando o DNS estiver correto.
5. Defina qual versão é a principal (com ou sem `www`) e configure o redirecionamento da outra, conforme a hospedagem permitir.
6. **Atualize os endereços dentro da página** e o `PROJETO.md`: `canonical`, `og:url`, `og:image` (endereços completos com o novo domínio) de **cada** página. Faça isso em um rascunho e publique normalmente.
7. **Quando estiver tudo no ar**, remova o `noindex` das páginas que devem aparecer no Google (pergunte ao cliente quais).

> Confira a documentação oficial antes de orientar, pois as telas e exigências mudam:
> Cloudflare (Workers): https://developers.cloudflare.com/workers/ · Cloudflare Pages: https://developers.cloudflare.com/pages/ · Netlify: https://docs.netlify.com/

## Como confirmar que deu certo
- O novo endereço abre a página correta, com cadeado (HTTPS).
- A versão sem/com `www` redireciona para a escolhida.
- E-mails e outros serviços do domínio continuam funcionando.
- Você pode conferir se o endereço responde (por exemplo, abrindo-o em um navegador automatizado ou consultando o DNS), se tiver essa ferramenta; caso contrário, peça ao cliente que abra e relate.

## Exemplos de pedidos
- "Quero que minha página apareça em `oferta.meusite.com.br`. Meu domínio está no Registro.br."
- "Comprei `meusite.com.br`. O que eu faço para usá-lo?"
- "O domínio mostra 'conexão não segura'."
- "Mande exatamente o que eu devo preencher no DNS."

## Se algo der errado
- **"Site não encontrado" logo após configurar:** ainda propagando. Espere e teste de novo; limpe o cache ou use janela anônima.
- **Erro de certificado (não seguro):** o certificado ainda não foi emitido (espere) ou o DNS está incorreto; revise o registro com o cliente.
- **Domínio abre outro site:** havia um registro antigo apontando para outro lugar; peça a captura do DNS e identifique-o (sem apagar registros de e-mail).
- **Mexeu no que não devia:** peça que desfaça a última alteração de DNS no painel do domínio (a maioria dos serviços mostra o histórico).
