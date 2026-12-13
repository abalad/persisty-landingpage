---
name: release-0-19-0
description: Releases 0.18.0, 0.18.1 and 0.19.0 reached the site together on 2026-12-13 (the 0.18.x site work had never been pasted); the app session wrote changelogs, docs and releases.json in a worktree of its own, with the user's OK in the request
metadata:
  type: project
---

On 2026-12-13 the user asked the app session to "enviar uma versão nova inclusive atualize o site". The site was still on 0.17.0: the 0.18.0 and 0.18.1 texts prepared on 2026-12-03 had waited for a paste that never came, and their scratchpad was gone. The app session did the site work itself in the worktree `persist-landingpage-release-0.19.0` (branch `release/0.19.0`, from origin/main 0dfaaae).

- `releases.json`: 0.18.0 and 0.18.1 rebuilt with the app's `manifestEntry` from `dist/release/<v>/` (checksums checked against each SHA256SUMS.txt, sizes against the GitHub Releases); 0.19.0 written by `publish.mjs`.
- Changelogs in three languages: 0.18.0 (the screen kept on with the mascot outside the app), 0.18.1 (no suspend on KDE/XFCE, unverified on a real KDE), 0.19.0 (the workspace card's X and right-click menu; removing a workspace closes its sessions; the footer switch no longer stuck on background work; a Claude Code in its own worktree resumes where its conversation is kept).
- Docs: mascot (new section "Manter a tela acesa"), settings (Aparência row), projects-and-workspaces (new section "Remover um workspace"), ai-accounts (switch held by background work, choose again to switch now, 10 min / 2 h), sessions-and-recovery (the folder where the conversation is kept), troubleshooting (queue waits on the background switch; KDE unverified), PRODUCT.md, the inventory sections 0.18.0, 0.18.1 and 0.19.0.
- No video changed: the X only shows on hover, and the keep-awake cup is a small icon in the balloon.

- 0.19.1, same day (user's "sim" to installing and releasing): a connector's tool called outside any answer (a Jira lookup every 10 minutes by a plugin's panel) no longer leaves idle sessions on Working. Changelog in three languages, a paragraph in agents#trabalho-em-segundo-plano, inventory section 0.19.1; worktree `persist-landingpage-release-0.19.1`.

- Copy review by the site session, 2026-12-13 (branch `copy/0.18-0.19-review`, pushed only on the user's OK): shorter bold lines in 0.18.1 and 0.19.1, "de verdade" replaced by "numa máquina real", the pt-BR sentence ending in "para" (stops) rewritten, "Claude Code" instead of "Claude" in the switch paragraph, the resume rule in sessions-and-recovery said once, the missing Spanish labels added. Facts unchanged; labels checked against the app at v0.19.1.

Related: [[release-0-17-0]], [[publishing-the-site]]
