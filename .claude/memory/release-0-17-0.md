---
name: release-0-17-0
description: Release 0.17.0 (the + menu, Claude Code without permission prompts, Resume conversation, terminal copy via OSC 52 and Control+Shift+C) published on the site 2026-12-01/02 with the user's OK given in the request; phone notifications left out (Remote preview, Planned)
metadata:
  type: project
---

App v0.17.0 (tag at app 5d81c94d) was published on GitHub 2026-12-02 00:17 UTC. The app session prepared the changelog in three languages and `src/data/releases.json` (from site main 8252aba) in its scratchpad; the user's pasted request carried the OK to launch, site included. Merge "Merge release/0.17.0: …" on site main (`git log --merges --grep=release/0.17.0`).

- Changelog correction: "(`/exit`, Control + C ou Parar)" became "(`/exit` ou Control + C)". The desktop app has no Stop button for a session in 0.17.0 (`stopSession` is only reached by archiving a project with "stop sessions"), and the docs say so.
- Left out on purpose: the phone notifications (app CHANGELOG "Avisos no celular"), behind the Remote preview, still Planned ([[remote-phone-app-plan]]).
- Docs (pt-BR written and checked against app v0.17.0; en and es mirrored from the pt-BR diff and reviewed):
  - sessions: new sections "Mais jeitos de abrir uma sessão" (the + menu: rest 500 ms, right-click or Arrow Down; New terminal, agents with the default first, Claude Code sem pedir permissão, Começar de uma issue with up to 5 of mine, Nova sessão…), "Retomar a conversa" (Claude Code terminou. + Retomar conversa) and "Copiar do terminal" (⌘C on the Mac; Ctrl+Shift+C off the Mac; Shift+drag when the program captures the mouse; OSC 52 writes only with the window focused and the terminal on screen, queries never answered);
  - issues, agents (skip-permissions and resume), sessions-and-recovery, privacy-and-network (the terminal can write the clipboard, never read it), shortcuts, troubleshooting (Windows copy still being checked), PRODUCT.md.
- No video changed: the + menu only shows on hover, and the "Sessão sem processo" scenes are interrupted sessions, not ended Claude Code tabs. A scene of the + menu would be a new video, not done.
- After the deploy the user asked to check Download, All versions, /download/latest/mac and the changelog in three languages.

Related: [[release-updates-docs]], [[publishing-the-site]], [[release-0-16-0]]
