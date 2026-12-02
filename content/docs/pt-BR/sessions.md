---
title: Sessões e terminais
description: Abrir, nomear, fechar, retomar e trocar de sessão, o painel lateral com as ferramentas de cada uma, os links e a cópia no terminal.
group: start
order: 3
---

Uma sessão é um terminal do Persisty: um shell comum ou um agente, como o Claude Code ou o Codex CLI. Ela abre num workspace, ou avulsa no projeto, numa pasta qualquer. Trocar de aba, de workspace ou de projeto não interrompe a sessão.

## Nova sessão

Há três jeitos de abrir uma sessão no workspace selecionado. <kbd>⌘</kbd> <kbd>N</kbd>, ou um clique no **+** ao lado das abas, abre um terminal na hora; o mouse parado sobre o **+** abre o [menu com os outros jeitos](#mais-jeitos-de-abrir-uma-sessão). <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>N</kbd> abre direto o [agente padrão](/docs/agents#agente-padrão). <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>N</kbd> abre a janela **Nova sessão** com o agente padrão já escolhido, e o **+** com <kbd>⌥</kbd> ou <kbd>⇧</kbd> abre a mesma janela com **Terminal**. Sem workspace selecionado, ou com a pasta dele faltando, <kbd>⌘</kbd> <kbd>N</kbd> e <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>N</kbd> também abrem a janela. No Windows e no Linux, que estão em prévia, use <kbd>Ctrl</kbd> no lugar de <kbd>⌘</kbd> em todas as teclas desta página.

Na janela, **Onde** é um workspace do projeto ou **Sessão avulsa**, que pede a **Pasta** onde o terminal abre. **O quê** é **Terminal**, **Claude Code** ou **Codex CLI**; um agente que não está no computador aparece como **não encontrado** e não pode ser escolhido. O **Nome** vem com o agente e o workspace, como `Claude Code · api`, e é o que a aba mostra. **Criar e abrir**, ou <kbd>↵</kbd>, abre a sessão, e <kbd>Esc</kbd> fecha a janela.

Em **Mais opções** ficam o **Modelo**, só no Claude Code (**Padrão** usa o do Claude); o **Comando inicial**, digitado quando o terminal abre, como `pnpm dev`; e **Ao reabrir o Persisty**, a regra explicada em [Quando relançar](/docs/sessions-and-recovery#quando-relançar). Conforme o caso, a janela também mostra a **Conta do Claude** ([Contas de IA e rodízio](/docs/ai-accounts)), [**Começar de uma issue**](/docs/issues#começar-de-uma-issue) e a [**Pasta própria (worktree)**](/docs/worktrees), que é do [Pro](/docs/pro).

Num workspace sem sessões, a tela mostra o caminho da pasta e uma lista curta: `terminal`, `claude`, `codex` e `opções`. As teclas <kbd>1</kbd>, <kbd>2</kbd> e <kbd>3</kbd> abrem os três primeiros, e `opções` abre a janela **Nova sessão**. Abaixo vêm as sessões dos outros workspaces do projeto, para ir direto a uma delas.

## Mais jeitos de abrir uma sessão

Deixe o mouse parado sobre o **+** das abas por meio segundo, clique nele com o botão direito ou, com ele em foco, aperte <kbd>↓</kbd>. Abre o menu com os outros jeitos de abrir uma sessão: **Novo terminal**, cada agente instalado, com o [agente padrão](/docs/agents#agente-padrão) primeiro e marcado **padrão**, e **Nova sessão…**, que abre a janela com todas as opções. Cada item mostra a tecla dele. O clique no **+** continua abrindo um terminal na hora.

Logo abaixo de **Claude Code** fica **Claude Code sem pedir permissão**. Ele abre o Claude Code no modo que não pede confirmação antes de cada comando ou edição, o mesmo de `claude --dangerously-skip-permissions`: o agente roda comandos e muda arquivos sem perguntar. A aba continua nesse modo quando a conversa é retomada, até você trocar de modo no próprio Claude Code, com <kbd>⇧</kbd> <kbd>Tab</kbd>.

**Começar de uma issue** lista até cinco issues abertas atribuídas a você no serviço ligado ao projeto: GitHub, Linear, Jira, ClickUp ou Azure DevOps. Escolher uma abre a janela **Nova sessão** já preenchida, com o nome, o branch e o pedido ao agente. **Escolher outra issue…** abre a lista completa. Num projeto sem serviço ligado, **Ligar um serviço…** abre a seção **Tarefas** dos ajustes do projeto e, depois de ligar, a lista. Veja [Issues](/docs/issues#começar-de-uma-issue).

## Sessões e abas

As abas do topo são as sessões do workspace selecionado. Cada aba tem o ícone do agente, o nome e um ponto com o estado; passar o mouse mostra o estado em palavras (veja [Os estados](/docs/agents#os-estados)). Numa sessão do Claude Code, a aba mostra o nome da conversa enquanto a sessão tiver o nome que o Persisty deu. Um nome que você escolheu fica.

Para renomear, dê um clique duplo na aba ou use **Renomear** no botão direito. O mesmo menu tem **Mover para a esquerda** e **Mover para a direita**, quando a aba pode ir para aquele lado, **Abrir em** com o nome do IDE padrão, como **Abrir em Cursor**, quando há um, **Fechar** e **Fechar todas**. O **×** aparece sobre o ponto ao passar o mouse. Fechar pede confirmação, encerra o processo e remove a sessão; numa sessão com pasta própria, o Persisty pergunta antes o que fazer com a pasta. Não há um botão para parar o processo e manter a sessão: para encerrar o agente, saia dele no próprio terminal ou feche a aba. Depois que o Claude Code termina, a aba oferece **Retomar conversa**; veja [Retomar a conversa](#retomar-a-conversa).

Ao lado das abas ficam também o seletor de [comandos do workspace](/docs/commands), o botão **Quadro de sessões**, que abre o [Quadro](/docs/board) (<kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd>), e, quando o projeto tem sessões sem processo, **Restaurar N** ([Restaurar tudo](/docs/sessions-and-recovery#restaurar-tudo)).

<kbd>⌘</kbd> <kbd>←</kbd> e <kbd>⌘</kbd> <kbd>→</kbd> passam para a sessão anterior ou a próxima do workspace, fora do código; no editor, essas teclas andam na linha. <kbd>⌘</kbd> <kbd>K</kbd> encontra qualquer sessão dos projetos da barra pelo nome. Ao trocar de sessão, o que você digita vai para o terminal assim que ele aparece, mesmo antes de ele terminar de conectar, e nunca para o arquivo aberto no painel [**Código**](/docs/editor).

Cada sessão guarda o histórico do terminal, que volta quando o Persisty reanexa; veja [Histórico do terminal](/docs/sessions-and-recovery#histórico-do-terminal).

## Cabeçalho da sessão

Acima do terminal, o cabeçalho mostra só informações da sessão: o nome, o estado em palavras e o branch da pasta. O branch acompanha trocas feitas pelo terminal, e clicar nele abre um seletor com busca para trocar ou criar branches. Conforme a sessão, aparecem também o aviso de **Sem quota**, a marca `worktree` de uma pasta própria, o resultado da [verificação ao terminar](/docs/verify), a issue de origem e, numa sessão sem processo, o motivo.

Renomear e fechar ficam na [aba da sessão](#sessões-e-abas), e o histórico, na barra de ferramentas da borda direita. Uma sessão sem processo mostra, no lugar do terminal, **Sessão sem processo.**, o motivo e o botão **Tentar de novo**, que relança a sessão; uma sessão que ainda não iniciou mostra **Iniciar**. Veja [Voltar depois de travar](/docs/sessions-and-recovery#restaurar-tudo).

Na barra de baixo da janela ficam, da sessão em foco, o modelo, o gasto estimado, o contexto, as janelas de 5 h e 7 d, a pasta e o processo; veja [Uso, custo e quota](/docs/usage-and-quota).

## Retomar a conversa

Quando o Claude Code de uma aba termina, com `/exit` ou <kbd>⌃</kbd> <kbd>C</kbd>, o Persisty percebe na hora. No lugar do terminal, a aba diz **Claude Code terminou.**, e o botão **Retomar conversa** volta para a mesma conversa com um clique. Numa conversa em que você ainda não digitou nada, o botão abre uma conversa nova. Uma sessão que parou por outro motivo continua mostrando **Sessão sem processo.** e **Tentar de novo**.

## Ferramentas da sessão

Na borda direita de cada sessão fica uma barra fina com as ferramentas dela, em três grupos: [**Código**](/docs/editor), [**Busca**](/docs/search) e [**Notas**](/docs/notes); [**Alterações**](/docs/changes), [**Pontos de restauração**](/docs/restore-points) e [**Fila de pedidos**](/docs/queue); e **Histórico** e **Detalhes**. Um clique abre a ferramenta no painel lateral, e o mesmo clique fecha. O ícone de **Alterações** mostra quantos arquivos mudaram, e o da **Fila de pedidos**, nas sessões de agente, quantos pedidos esperam, também com o painel fechado. Passar o mouse mostra o nome, a contagem e o atalho.

**Histórico** mostra os 12 eventos mais recentes da sessão, do mais novo para o mais antigo, como as mudanças de estado e as trocas de conta. **Detalhes** resume a sessão, o workspace e o projeto: o agente, o modelo, o custo estimado, o contexto usado, as janelas de 5 h e 7 d, o processo e a regra **Ao reabrir**; a pasta, o branch e as alterações, com **Remover do projeto**; e o gasto com IA no mês e as sessões ativas, com **Uso detalhado** e **Ajustes do projeto**.

As sessões, o painel e os links são do plano grátis. Na **Fila de pedidos**, escrever pedidos é do Pro; nos **Pontos de restauração**, gravar um ponto a cada pedido também.

## Painel lateral

![Com Command e barra invertida, o painel lateral abre ao lado do terminal e a divisória o alarga; depois, Alterações mostra o diff de um arquivo, e Command, Shift e F abrem a Busca em todos os arquivos.](/docs-media/sessions/painel.mp4)

<kbd>⌘</kbd> <kbd>&#92;</kbd> mostra ou esconde o painel, na última ferramenta usada, e **Recolher painel**, no canto dele, também fecha. Algumas ferramentas têm tecla própria: <kbd>⌘</kbd> <kbd>P</kbd> abre **Código** com a busca de arquivo pelo nome, <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>F</kbd> abre a **Busca**, <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>G</kbd> abre e fecha **Alterações**, e <kbd>⌘</kbd> <kbd>I</kbd> abre e fecha **Detalhes**. Dentro do código, as teclas do mapa do editor vêm primeiro; veja [Atalhos](/docs/shortcuts).

A divisória entre o terminal e o painel se arrasta. Com ela em foco, <kbd>←</kbd> e <kbd>→</kbd> mudam a largura de 5% em 5%, e <kbd>←</kbd> alarga o painel. O painel começa com 45% da largura e vai de 20% a 80%. Cada sessão guarda se o painel estava aberto, em que ferramenta e com que largura, também depois de reabrir o app. **Redefinir**, em [**Configurações › Workspace › Tamanho dos painéis**](/docs/settings#workspace), volta todas as sessões à divisão padrão.

## Links no terminal

Endereços que começam com `http://`, `https://` ou `www.` viram links. Com <kbd>⌘</kbd> pressionado, um clique abre o endereço no navegador; sem a tecla, o clique continua selecionando texto ou indo para o programa que roda ali. Passar o mouse sobre um link diz qual tecla usar.

Caminhos completos que existem no disco também viram links: os que começam com `/`, com `~/` ou, no Windows, com a letra do disco, como `C:\`. <kbd>⌘</kbd> + clique mostra o caminho no Finder: uma pasta abre, e um arquivo aparece selecionado na pasta dele. Um `:12` ou `:12:5` no fim, como numa mensagem de erro, fica fora do link. Caminhos relativos, como `src/main.ts`, não viram link.

No Windows e no Linux, a tecla é <kbd>Ctrl</kbd>, e o caminho abre no Explorador de Arquivos ou no gerenciador de arquivos.

## Copiar do terminal

No Mac, selecione o texto e use <kbd>⌘</kbd> <kbd>C</kbd>. No Windows e no Linux, que estão em prévia, <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>C</kbd> copia o texto selecionado, e <kbd>Ctrl</kbd> <kbd>C</kbd> sozinho continua interrompendo o programa. Quando o programa do terminal captura o mouse, como o Claude Code, selecione com <kbd>Shift</kbd> + arrastar.

Os programas do terminal também podem escrever na área de transferência, pela sequência OSC 52, como faz o Claude Code ao copiar uma seleção. O Persisty aceita só com a janela dele em foco e aquele terminal na tela, e nunca deixa um programa ler a área de transferência por esse caminho. No Windows, a cópia ainda está sendo conferida numa máquina real.
