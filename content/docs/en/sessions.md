---
title: Sessions and terminals
description: Opening, naming, closing, resuming and switching sessions, the side panel with each session's tools, and links and copying in the terminal.
group: start
order: 3
---

A session is a Persisty terminal: a plain shell or an agent, such as Claude Code or Codex CLI. It opens in a workspace, or standalone in the project, in any folder. Switching tab, workspace or project does not interrupt it.

## New session

There are three ways to open a session in the selected workspace. <kbd>⌘</kbd> <kbd>N</kbd>, or a click on the **+** beside the tabs, opens a terminal straight away; resting the mouse on the **+** opens the [menu with the other ways](#more-ways-to-open-a-session). <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>N</kbd> opens the [default agent](/docs/agents#default-agent) directly. <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>N</kbd> opens the **New session** window with the default agent already chosen, and the **+** with <kbd>⌥</kbd> or <kbd>⇧</kbd> opens the same window with **Terminal**. With no workspace selected, or with its folder missing, <kbd>⌘</kbd> <kbd>N</kbd> and <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>N</kbd> open the window too. On Windows and Linux, which are in preview, use <kbd>Ctrl</kbd> instead of <kbd>⌘</kbd> for every key on this page.

In the window, **Where** is one of the project's workspaces or **Standalone session**, which asks for the **Folder** the terminal opens in. **What** is **Terminal**, **Claude Code** or **Codex CLI**; an agent that is not on your computer shows as **not found** and cannot be chosen. The **Name** comes with the agent and the workspace, such as `Claude Code · api`, and is what the tab shows. **Create and open**, or <kbd>↵</kbd>, opens the session, and <kbd>Esc</kbd> closes the window.

**More options** holds the **Model**, for Claude Code only (**Default** uses Claude's); the **Startup command**, typed when the terminal opens, such as `pnpm dev`; and **When Persisty reopens**, the rule explained in [When to relaunch](/docs/sessions-and-recovery#when-to-relaunch). Depending on the case, the window also shows the **Claude account** ([AI accounts and rotation](/docs/ai-accounts)), [**Start from an issue**](/docs/issues#start-from-an-issue) and [**Own folder (worktree)**](/docs/worktrees), which is a [Pro](/docs/pro) feature.

In a workspace with no sessions, the screen shows the folder's path and a short list: `terminal`, `claude`, `codex` and `options`. The keys <kbd>1</kbd>, <kbd>2</kbd> and <kbd>3</kbd> open the first three, and `options` opens the **New session** window. Below come the sessions in the project's other workspaces, to go straight to one of them.

## More ways to open a session

Rest the mouse on the tabs' **+** for half a second, right-click it or, with it in focus, press <kbd>↓</kbd>. This opens the menu with the other ways to open a session: **New terminal**, each installed agent, with the [default agent](/docs/agents#default-agent) first and marked **default**, and **New session…**, which opens the window with every option. Each item shows its key. A click on the **+** still opens a terminal straight away.

Just below **Claude Code** is **Claude Code without permission prompts**. It opens Claude Code in the mode that does not ask for confirmation before each command or edit, the same as `claude --dangerously-skip-permissions`: the agent runs commands and changes files without asking. The tab stays in that mode when the conversation is resumed, until you switch mode in Claude Code itself, with <kbd>⇧</kbd> <kbd>Tab</kbd>.

**Start from an issue** lists up to five open issues assigned to you on the service linked to the project: GitHub, Linear, Jira, ClickUp or Azure DevOps. Choosing one opens the **New session** window already filled in, with the name, the branch and the request to the agent. **Pick another issue…** opens the full list. In a project with no linked service, **Link a service…** opens the **Tasks** section of the project settings and, once it is linked, the list. See [Issues](/docs/issues#start-from-an-issue).

## Sessions and tabs

The tabs at the top are the sessions of the selected workspace. Each tab has the agent's icon, the name and a dot with the state; hovering shows the state in words (see [The states](/docs/agents#the-states)). In a Claude Code session, the tab shows the conversation's name for as long as the session keeps the name Persisty gave it. A name you chose stays.

To rename, double-click the tab or use **Rename** on its right-click menu. The same menu has **Move left** and **Move right**, when the tab can go that way, **Open in** with your default IDE's name, such as **Open in Cursor**, when there is one, **Close** and **Close all**. The **×** shows over the dot when you hover. Closing asks for confirmation, ends the process and removes the session; for a session with its own folder, Persisty first asks what to do with the folder. There is no button to stop the process and keep the session: to end the agent, exit it in the terminal itself or close the tab. After Claude Code ends, the tab offers **Resume conversation**; see [Resume the conversation](#resume-the-conversation).

Beside the tabs are also the [workspace commands](/docs/commands) picker, the **Session board** button, which opens the [Board](/docs/board) (<kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd>), and, when the project has sessions with no process, **Restore N** ([Restore all](/docs/sessions-and-recovery#restore-all)).

<kbd>⌘</kbd> <kbd>←</kbd> and <kbd>⌘</kbd> <kbd>→</kbd> move to the workspace's previous or next session, outside the code; in the editor, those keys move along the line. <kbd>⌘</kbd> <kbd>K</kbd> finds any session in the projects in the bar by its name. When you switch sessions, what you type goes to the terminal as soon as it shows, even before it has finished connecting, and never to the file open in the [**Code**](/docs/editor) panel.

Each session keeps its terminal history, which comes back when Persisty reattaches; see [Terminal history](/docs/sessions-and-recovery#terminal-history).

## Session header

Above the terminal, the header shows only the session's information: the name, the state in words and the folder's branch. The branch follows switches made in the terminal, and clicking it opens a picker with search to switch or create branches. Depending on the session, it also shows the **Out of quota** notice, the `worktree` mark of a session with its own folder, the result of the [check on finish](/docs/verify), the issue it started from and, for a session with no process, the reason.

Renaming and closing are on the [session's tab](#sessions-and-tabs), and the history is in the tool bar on the right edge. A session with no process shows, in place of the terminal, **Session has no process.**, the reason and a **Try again** button that relaunches it; a session that has not started yet shows **Start**. See [Coming back after a crash](/docs/sessions-and-recovery#restore-all).

The bar at the bottom of the window shows, for the focused session, the model, the estimated spend, the context, the 5 h and 7 d windows, the folder and the process; see [Usage, cost and quota](/docs/usage-and-quota).

## Resume the conversation

When a tab's Claude Code ends, with `/exit` or <kbd>⌃</kbd> <kbd>C</kbd>, Persisty notices straight away. In place of the terminal, the tab says **Claude Code ended.**, and the **Resume conversation** button goes back to the same conversation in one click. In a conversation where you have not typed anything yet, the button opens a new conversation. A session that stopped for another reason still shows **Session has no process.** and **Try again**.

## Session tools

Down the right edge of every session runs a thin bar with its tools, in three groups: [**Code**](/docs/editor), [**Search**](/docs/search) and [**Notes**](/docs/notes); [**Changes**](/docs/changes), [**Restore points**](/docs/restore-points) and [**Request queue**](/docs/queue); and **History** and **Details**. One click opens the tool in the side panel, and the same click closes it. The **Changes** icon shows how many files changed and, in agent sessions, the **Request queue** icon shows how many requests are waiting, even with the panel closed. Hovering shows the name, the count and the shortcut.

**History** shows the session's 12 most recent events, newest first, such as state changes and account switches. **Details** sums up the session, the workspace and the project: the agent, the model, the estimated cost, the context used, the 5 h and 7 d windows, the process and the **On reopen** rule; the folder, the branch and the changes, with **Remove from project**; and this month's AI spend and the active sessions, with **Usage details** and **Project settings**.

Sessions, the panel and links are on the free plan. In the **Request queue**, writing requests is a Pro feature; in **Restore points**, so is recording a point on every request.

## Side panel

![Command and backslash open the side panel beside the terminal and the divider widens it; then Changes shows a file's diff, and Command, Shift and F run Search all files.](/docs-media/sessions/painel.mp4)

<kbd>⌘</kbd> <kbd>&#92;</kbd> shows or hides the panel, on the last tool you used, and **Collapse panel**, in its corner, closes it too. Some tools have a key of their own: <kbd>⌘</kbd> <kbd>P</kbd> opens **Code** with the search for a file by name, <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>F</kbd> opens **Search**, <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>G</kbd> opens and closes **Changes**, and <kbd>⌘</kbd> <kbd>I</kbd> opens and closes **Details**. Inside the code, the editor keymap's keys come first; see [Keyboard shortcuts](/docs/shortcuts).

The divider between the terminal and the panel can be dragged. With it in focus, <kbd>←</kbd> and <kbd>→</kbd> change the width 5% at a time, and <kbd>←</kbd> widens the panel. The panel starts at 45% of the width and goes from 20% to 80%. Each session remembers whether its panel was open, on which tool and how wide, even after you reopen the app. **Reset**, in [**Settings › Workspace › Panel size**](/docs/settings#workspace), puts every session back to the default split.

## Links in the terminal

Addresses that start with `http://`, `https://` or `www.` become links. With <kbd>⌘</kbd> held, a click opens the address in your browser; without the key, a click still selects text or reaches the program running there. Hovering over a link tells you which key to use.

Full paths that exist on disk become links too: those that start with `/`, with `~/` or, on Windows, with the drive letter, such as `C:\`. <kbd>⌘</kbd>-click shows the path in Finder: a folder opens, and a file shows selected in its folder. A `:12` or `:12:5` at the end, as in an error message, stays out of the link. Relative paths, such as `src/main.ts`, do not become links.

On Windows and Linux, the key is <kbd>Ctrl</kbd>, and the path opens in File Explorer or in the file manager.

## Copying from the terminal

On a Mac, select the text and use <kbd>⌘</kbd> <kbd>C</kbd>. On Windows and Linux, which are in preview, <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>C</kbd> copies the selected text, and <kbd>Ctrl</kbd> <kbd>C</kbd> on its own still interrupts the program. When the program in the terminal captures the mouse, as Claude Code does, select with <kbd>Shift</kbd>-drag.

Programs in the terminal can also write to the clipboard, through the OSC 52 sequence, as Claude Code does when it copies a selection. Persisty only accepts this with its window in focus and that terminal on screen, and never lets a program read the clipboard this way. On Windows, copying is still being checked on a real machine.
