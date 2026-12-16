---
title: Persisty Remote
description: O app do celular que mostra as sessões do Persisty do seu computador e deixa permitir, negar e responder o que espera por você. Grátis em todos os planos.
group: agents
order: 4.5
---

O Persisty Remote é o app do celular do Persisty. Ele mostra as sessões que rodam no Persisty do seu computador e deixa você responder o que espera por você: um pedido de permissão, uma pergunta ou uma resposta que o agente aguarda. É grátis em todos os planos, com uma conta do Persisty.

O Persisty precisa estar aberto no computador. É ele que manda as sessões e os avisos para o celular; com ele fechado, o celular não recebe nada.

## Baixar

No iPhone, baixe o Persisty Remote na [App Store](https://apps.apple.com/app/persisty-remote/id6841747136); no Android, no [Google Play](https://play.google.com/store/apps/details?id=app.persisty.remote).

## Conectar o celular

No computador, entre na sua conta do Persisty e abra **Configurações › Conta**. O grupo **Celular** só aparece com a conta conectada.

### Pelo QR

1. Em **Celular**, clique em **Conectar celular**. O Persisty mostra um código QR.
2. No celular, abra o Persisty Remote e toque em **Escanear o QR do computador**. A câmera do sistema também serve: ela abre o app direto na conexão.

O código vale por 2 minutos, e o Persisty troca por outro sozinho enquanto a tela está aberta; depois de alguns, aparece **Mostrar outro código**. Pelo QR, o celular entra na sua conta e se conecta sem pedir nada no computador. É o jeito mais seguro de conectar.

Se o celular ainda não tem o app, ler o QR com a câmera abre uma [página do site](/r/pair) que diz onde baixar.

### Pelo e-mail

1. No celular, toque em **Entrar com e-mail**, escreva o e-mail da sua conta do Persisty e toque em **Enviar código**.
2. Digite o código de 8 dígitos que chegou por e-mail. Ele vale por 10 minutos.
3. Em **Escolha o computador**, toque num dos seus computadores. Só dá para escolher os que estão com o Persisty aberto.
4. No computador, a janela **“iPhone” quer se conectar** pede **Permitir** ou **Recusar**. No Android, ela mostra o modelo do celular. Fechar a janela conta como recusar.

O celular não cria conta: entre com o e-mail de uma conta que já existe. Uma conta tem até 3 celulares conectados.

## O que dá para fazer pelo celular

Embaixo ficam quatro abas: **Ao vivo**, **Sessões**, **Contas** e **Perfil**.

**Ao vivo** mostra um computador por vez; com mais de um, troque no topo. **Filtrar por projeto** escolhe o projeto. Em **Precisa de você** ficam:

- os pedidos de permissão, como **Pode rodar `pnpm test`?**, com **Permitir** e **Negar**. Também dá para deslizar o cartão: para a direita permite, para a esquerda nega. **Ver tudo** mostra o pedido completo antes de você decidir, e **Outra resposta…** manda um texto no lugar;
- as perguntas do Claude Code, inclusive as de várias etapas, respondidas passo a passo com **Avançar**, **Voltar** e **Revisar**, e enviadas no fim;
- o cartão **Responder**, quando o agente termina a resposta com uma pergunta no texto. **Responder** abre a conversa com a caixa de texto pronta, e **Dispensar** tira o cartão.

Cada resposta espera 4 segundos antes de sair, com **Desfazer**. Um pedido respondido no computador sai do celular em alguns segundos. Embaixo de **Precisa de você** ficam as sessões trabalhando e quantas terminaram hoje.

**Sessões** lista as sessões de cada projeto com o estado delas. Numa sessão, a conversa aparece com o Markdown formatado, e você escreve um pedido novo na caixa embaixo. O menu da sessão tem **Novo pedido**, **Abrir no computador**, **Reiniciar sessão** e **Encerrar**. O celular não abre sessões novas, não manda anexos e não abre links da conversa.

**Contas** mostra, para cada conta de IA, quanto das janelas de 5 horas e de 7 dias já foi usado e quando cada uma renova.

## Avisos

O celular recebe um aviso quando uma sessão pede permissão, faz uma pergunta, termina ou falha. Em **Perfil › Avisos**, escolha quais tipos chegam: **Pedidos de permissão**, **Perguntas**, **Sessão que terminou** e **Sessão que falhou**. Todos vêm ligados.

O aviso de um pedido de permissão traz **Permitir** e **Negar**. No iPhone, permitir pelo aviso exige o aparelho desbloqueado. No Android, **Permitir** abre o app para conferir. Tocar num pedido ou numa pergunta abre a conversa da sessão. Quando o pedido é respondido, o aviso some no Android e, no iPhone, passa a dizer **Respondido pelo celular** ou **Respondido no computador**.

Em **Perfil**, **Face ID ao permitir** vem ligado: antes de um **Permitir** no app, o celular pede Face ID, Touch ID ou o código do aparelho. No Android, a linha se chama **Desbloqueio ao permitir**.

Os avisos saem do Persisty do computador. Um aviso espera até 10 minutos por um celular sem rede.

## Privacidade

O que vai entre o computador e o celular, avisos incluídos, sai cifrado de ponta a ponta: só os seus aparelhos conseguem ler. A nuvem do Persisty passa o conteúdo adiante, e a Apple ou o Google entregam os avisos, sem ler o que está escrito. Cada chamada do computador para o Persisty Remote aparece no [registro de rede](/docs/privacy-and-network#registro-de-rede). O que fica guardado sobre o celular está na [Política de privacidade](/privacy).

## Desconectar

No computador, em **Configurações › Conta › Celular**, **Desconectar** tira o celular da sua conta: ele para de ver as sessões de todos os seus computadores.

No celular, em **Perfil › Computadores**, **Desconectar este celular** tira só aquele computador. **Sair da conta** desconecta o celular e apaga as chaves dele. **Perfil › Sua conta › Excluir conta** exclui a sua conta do Persisty, com um código por e-mail. No iPhone, isso acontece no próprio app; no Android, o app abre a mesma exclusão no site, em [Minha conta](/account/delete).

## Plano e limites

O Persisty Remote é grátis em todos os planos e precisa de uma conta do Persisty, que é grátis. O resto do Persisty funciona sem conta.

- O Persisty precisa estar aberto no computador.
- Até 3 celulares por conta.
