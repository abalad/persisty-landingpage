# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) on Vercel, chosen by the user over Astro (2026-10-21) because a logged-in web area will grow here later (account, subscriptions with Stripe). Static rendering for marketing, docs and changelog; the account area runs in the browser against Persisty Cloud (Supabase). Three locales: pt-BR (default, no prefix), en, es.

Docs (since 2026-11-17): one page per feature, 37 pages in six groups (start, agents, code, integrations, account, reference), each checked against the app's released tag. `docs/docs-coverage.md` maps every changelog item and every Settings option to its page; a test fails when a released version has no inventory section, so every release updates the inventory and the pages it touches. The old `/docs/editor-and-git` redirects to `/docs/editor`. Since 2026-11-23, 21 pages carry videos of the current interface (`public/docs-media/<page>/`), recorded with the app's recorder from the scenes in `scripts/docs-media/`, and board and mascot keep the 0.10.0 changelog clips; the inventory's `## Mídia` table lists the recordings and `## Páginas sem vídeo` gives the reason for the other 14 pages. A release that changes a screen with a video re-records its scene.

## Users

From solo developers to companies. The core user keeps several software products at once and works with more than one AI coding agent in terminals (Claude Code first, Codex second), often across several Claude accounts (a personal Max plan and a company Team plan on the same machine). Companies are the buyer for Team (Enterprise is hidden for now): they pay for the AI accounts and want to know what the agents cost, what they did, and that the code never leaves the developer's machine.

## Product Purpose

Persisty is a local-first desktop workspace (macOS first; Windows and Linux builds ship as previews, not verified on real machines) that keeps AI coding sessions alive and organised. The site must explain what it does, sell the paid plans, collect accounts, offer the download, and keep visitors coming back through Docs and Changelog.

The three pains that made the founder build it, in his words (2026-10-21):

1. When the computer freezes or crashes, the sessions come back.
2. One app to separate work by project and workspace and run the AI sessions in a clean, easy interface.
3. Add N accounts and have them rotated without having to sit in front of the computer to switch.

## Positioning

After a computer freeze or restart, Persisty relaunches each session it can, resumes the Claude Code conversation and says plainly what it could not bring back. On top of that it is organised by business project, not by folder, shows what every agent is doing and which one needs you, and knows each Claude account's live 5-hour and 7-day windows, so new sessions go to the account with the most room. The account-aware, project-first combination is what Persisty can claim.

Copy rule (the founder, 2026-10-22, for the app and this site): never promise that agents or sessions keep working while Persisty is closed, and never name the mechanism underneath (tmux, the supervisor, a background server). Sell what is visible with the app open. `tests/copy.test.ts` guards the wording in all three languages.

## Operating Context

Developers run Claude Code and Codex in terminals for hours, switch between windows, and find agents blocked on a permission prompt or a session lost to a crash. They juggle `/login` between accounts when the 5-hour window fills up. Companies evaluate tools by privacy (where does the code go), cost control and auditability.

## Capabilities and Constraints

Available today (in the app; public download since 0.8.0):

- Public download at `/download`, newest build per system from `src/data/releases.json` (written by the app's publish step), every version with sizes and SHA-256 at `/download/versions`, and `/download/latest/<mac|windows|linux>` for links. The Mac build is universal, signed and notarised by Apple; Windows (NSIS installer) and Linux (AppImage and .deb) ship as previews: unsigned, not tested on real machines. Files are hosted as GitHub Releases of the public repository `abalad/persisty-releases`.
- Updates from inside the app: it checks GitHub on open, every 6 h and on demand (Settings › About, where the automatic check can be turned off), shows a notice and installs and restarts in one click; on Windows and Linux it warns first when sessions are open. Every check appears in the network log.
- Business projects with several workspaces (folders, with or without git); sessions as tabs; workspaces as cards.
- Persistent sessions; reconciliation on open; "Restore all" (idempotent, journaled); clear report of what could not be recovered after a reboot.
- Agent detection and states for Claude Code (hooks: working, waiting for you, permission pending, idle) and Codex (resume not verified). Any CLI runs in a persistent terminal.
- Built-in editor (CodeMirror 6), git changes and commit, branch picker, project notes, search, command drawer.
- Usage: spend per session, context, model per session, live 5h/7d windows from the same endpoint `/usage` uses.
- Persisty Cloud account by e-mail code; license signed with Ed25519, works 14 days offline, 5 devices; network log listing every outbound call.
- Since 0.8.0 and 0.9.0, also free: GitHub, GitLab and Bitbucket in Settings › Integrations (several accounts, add a workspace from a remote repository, a full Git panel); notifications in the app and from the system; voice dictation on the computer (Settings › Voice, ⌘⇧D); tasks and issues from Linear, Jira, ClickUp and GitHub (start a session from an issue, finish on it); agents that read Persisty (Settings › Agents, Claude Code); Markdown preview, sticky context and a minimap in the editor.
- Pro (gated by license): own folder per session (git worktree), restore points per request, check on finish, request queue (waits for the agent, the 5-hour window renewal, or a time), several Claude Code accounts side by side with rotation for new sessions and a switch limit you choose (an account at that point sits out; with rotation on, a session moves when its turn ends at the limit and picks up the same conversation).
- Since 0.10.0 (2026-11-10), free:
  - The Board (Quadro, ⌘⇧O): every project's agent sessions in four columns (Needs you, Working, Answered, Error), with the oldest wait first.
  - The mascot outside the app, macOS only on the site, off by default: it stands on your windows and rises when a session needs you. Quitting Persisty closes it.
  - Editor keymaps (WebStorm, WebStorm (macOS), VS Code) and code intelligence in TypeScript, JavaScript and Rust through language servers (suggestions, hover docs, errors, go to definition).
  - MCP servers in Settings › MCP servers.
  - The session's tool bar on its right edge, the resizable Files list, images and SVG preview in the editor, and terminal path and www links.
- Since 0.10.0, Pro:
  - Switching a session's account from its footer.
  - A project pinned to a Claude account, and an account reserved for its pinned projects.
  - The queue holding at the quota limit, and the cut conversation resuming when the window renews (with the app open).
  - The chat-like request queue, with reorder, edit, send next and images. On Free, requests already queued can be paused, reordered, sent next or taken out.
- Since 0.11.0 and 0.12.0 (2026-11-12), free: the editor's file tree works like an IDE's. New (with templates), Rename, Move to and Copy to, drag to move, cut/copy/paste (also with the Finder), Delete to the Trash with Undo, one question on name conflicts, Open in (Finder, terminal, default app, browser, IDE, forge page), Copy Path and Reference, Reload from Disk, Change File Type, multi-select, Shift+F10, and every way to close on the tab menu. The file keys (Shift+F6, F6, F5, ⌘⇧C, ⌥⌘Y) are the WebStorm keymaps'; the VS Code keymap uses the menu. Pasting with the system and undoing a delete are still being checked on Windows and Linux.
- Since 0.13.0 (2026-11-16), free: Git per file in the editor (the line's author, date and message at the end of the cursor's line with a commit card; Annotate with Git Blame in the gutter; a Git submenu on the tree and the tab with diff, history, history of the selection, compare with a branch or commit, stage, unstage, discard and annotate; diffs and history in read-only tabs). Discard, from the editor or the Changes panel, takes a restore point first, listed in Restore points on Free too. The editor splits into up to four groups, with drag and drop of tabs, pinned tabs, Settings › Editor › Tabs and Maximize the editor (⌘⇧F12 in the WebStorm keymaps). A session with background work (subagents) stays Working until that work ends.
- Since 0.14.0 (2026-11-17), free: through the language server (TypeScript, JavaScript and Rust), find usages, go to implementation and type, highlight usages, rename across files, quick fixes, extract and inline, Refactor This…, reformat and optimise imports, with a bottom panel (Usages, Problems). WebStorm navigation: recent files and locations, last edit, file structure, go to symbol and class, next and previous method, show in tree, quick definition, bookmarks, Search Everywhere (Shift twice), column selection and clone caret. Replace in files in the Search panel. Local history of every text file, on this computer only (versions, revert a chunk, recover a deleted file; Settings › Editor › Local history). The session header lost Stop, Start, Rename and Remove; rename and close are on the session tab, history is in the tool bar. ⌘E, ⌘⇧E, ⌘N and ⌘⇧I change meaning only in the code; in WebStorm (macOS), F3 toggles a bookmark and Find Next is ⌘G. Docs: `code-navigation`, `usages-and-refactoring` and `local-history`.
- Since 0.15.0 (2026-11-24), free: through the language server (TypeScript, JavaScript and Rust), renaming and moving files and folders updates the imports (Shift+F6, F6, drag, cut and paste; a preview with a checkbox per file; the file still moves when the server does not answer in 3 s, names collide or a move stops halfway); Find Usages of a file (⌥F7 in the tree and on the tab, text search as a fallback); deleting a file others import lists up to 10 places and the button becomes "Excluir mesmo assim"; Move to a new file (TypeScript) and code actions that create, rename or delete files; Inspect Code on a file, folder or selection (up to 2,000 files per project) into an "Inspeção" section of the Problems panel, with no key. "Move to a file…" (pick a destination) does not exist; Shift+F6 on a Rust `mod` in the code does not rename the module file yet. Docs: `files`, `usages-and-refactoring`.
- Since 0.16.0 (2026-11-26), free: Paste from History in the code (⌘⇧V with the WebStorm keymaps, Ctrl+Shift+V on Windows and Linux; the last 30 copies and cuts made in the editor, several pasted at once as one undo, in memory only); scratch files outside the project (New › Scratch file, ⌃⇧N in WebStorm, ⌘⇧N in WebStorm macOS in the code, Ctrl+Alt+Shift+Insert on Windows and Linux; a folded Scratches section at the end of the tree for every project, delete to the Trash); Create Gist… from the tree, the tab and the palette (up to 20 files, a scratch or the selection; secret by default; a secret check asks "Send anyway"; the gist permission is asked the first time); Azure DevOps in Integrations and project Tasks (dev.azure.com, visualstudio.com or the company's server, with a personal access token; still being checked against a real organization); AI accounts say why a quota is missing and offer "Sign in again" on any plan. Fixes: on Windows the floating mascot walks on windows (not yet checked on a real Windows); the app no longer holds the git index while reading; Settings › Voice warns when the dictation key clashes with a keymap or app action; the Board card of a question shows its end.
- Since 0.17.0 (2026-12-01), free: the + menu at the end of the session tabs (rest the mouse half a second, right-click, or Arrow Down): New terminal, every installed agent (default first), Claude Code without permission prompts (`--dangerously-skip-permissions`, kept on resume until Shift+Tab), Start from an issue (up to five of my open issues from the linked service, or Link a service…) and New session…; a click on + still opens a terminal. When Claude Code in a tab ends (`/exit`, Control+C), the tab offers Resume conversation. Fixes: the Mac notices a session's process ending right away; terminal programs can write the clipboard through OSC 52 (only with the window focused and the terminal on screen; reading is never allowed), which makes copying work on Windows (still being checked on a real machine); Control+Shift+C copies the terminal selection on Windows and Linux. Phone notifications exist only behind the Remote preview and stay Planned.
- Since 0.18.0 (2026-12-03), free: with the mascot outside the app the screen stays on and doesn't lock on its own, and the computer doesn't sleep when idle (a request to the system, never a change to the power settings; on by default; the cup in the mascot's balloon or Settings › Appearance › Keep the screen on). 0.18.1 (2026-12-03): on Linux with KDE and other desktops with a power manager (XFCE), the computer doesn't suspend either (not yet checked on a real KDE).
- Since 0.19.0 (2026-12-13), free: an X on each workspace card (on hover) and a right-click menu (Open in the default IDE, Reveal in Finder, Remove from project). Fixes: removing a workspace closes its sessions after a confirmation that counts them (files and worktrees stay on disk; a session that won't close keeps the workspace); the footer's account switch no longer stays stuck on background work (it says so, choosing the same account again switches at once, and that work stops holding it after 10 minutes for commands and monitors, 2 hours for subagents); a Claude Code that worked in one of its own worktrees resumes where its conversation is kept, after a restore, an account switch or rotation.
- 0.19.1 (2026-12-13): an idle Claude Code session no longer shows as Working because something outside the conversation used a connector (a plugin looking up the issue in focus on Jira every 10 minutes); sessions stuck that way come back right when Persisty opens.
- Since 0.20.0 (2026-12-16), free on every plan, with a Persisty account: Persisty Remote, the phone app (App Store since 2026-12-14, Google Play since 2026-12-16; links in `src/lib/stores.ts`). Connected in Settings › Account › Phone by QR or by e-mail code (the computer asks Permitir/Recusar); up to 3 phones per account; it needs Persisty open on the computer. From the phone: Live (permission cards with Allow/Deny, multi-step questions, the Reply card, 4 s Undo), Sessions with the conversation and a new request, Restart, End, Open on the computer, the AI accounts' 5 h and 7 d windows, notifications (permission, question, finished, failed; Allow and Deny on the notice). End to end encrypted; Persisty Cloud relays, Apple and Google deliver the notices. On iPhone, by the App Store's 3.1.1 and 3.1.3, the phone does not pause the queue, switch accounts or schedule a request; the site never says the phone controls a paid feature. The home page shows it right after the hero (`Remote`), `/free#remote`, `/docs/remote`, and `/r/pair` is where the computer's QR lands without the app. Fixes: amber only for a permission or a question (#489); agent sessions get the login shell's PATH on Mac and Linux (#486).- The Changes panel (for a long time, not new in 0.13.0): diff per file, stage and unstage, Commit all, amend and undo the last commit, discard with a restore point, ignore a file, folder or name, sync with the remote (pull, push, publish branch, fetch, pull with rebase or merge, force push only if nobody pushed since the last fetch), and merge, rebase, cherry-pick or revert in progress with conflicts resolved per file (accept current or incoming, mark as resolved, continue, abort).
- Growth is a preview tab in the app with nothing connected; the site does not list it as a feature.

Not true today, must not be claimed: moving a running session to another account in the middle of a turn (since 0.8.0, with rotation on, a session moves when its turn ends at the limit); signed Windows builds; Windows or Linux tested on real machines; Team features beyond billing (live team board, budgets, management observability, team memory, policies with audit); Enterprise features (SSO, SCIM, model gateway, self-host); Growth integrations; the iPhone app pausing the queue, switching accounts or scheduling a request; remote runner; the mascot outside the app on Windows or Linux (it ships there unverified); the Board answering a permission or a question (it only opens the session).

Roadmap by plan, decided with the user on 2026-11-02 (`persist-application/docs/superpowers/specs/2026-11-02-plans-roadmap.md`): Free gets issue-to-session, best of N and cross-review on finish (Persisty Remote, first planned for Pro, moved to every plan on 2026-12-04 after the App Store's 3.1.1 and shipped with 0.20.0); Pro (and Team) gets autopilot with rules, night shift and session X-ray; Team gets the live team board, budgets and model rules, management observability, team memory and policies with audit. The site shows these with the "Planned" badge on the plan pages, in the menu and in the comparison (user, 2026-11-02). The Persisty Runner stays off the site: it promises sessions running without the person at the computer, which the copy rule forbids. The site keeps the promise "no individual productivity metric": management observability is described per project and per PR, never per person (user, 2026-11-02).

Prices (`src/lib/pricing.ts`, the same Stripe prices): Free; Pro R$ 9,90 or US$ 4.90 per month; Team R$ 19,90 or US$ 9.90 per seat per month; reais in Portuguese, dollars elsewhere. No annual price. Billing is live through Stripe: Checkout, a portal per subscription in My account, Team seats and invites by e-mail (no invite e-mail is sent: the owner copies the link), seven days to change one's mind on a first purchase.

Cancelling (user, 2026-11-02; spec `docs/superpowers/specs/2026-11-02-cancel-flow-design.md`): whoever manages a Stripe subscription cancels in My account › Plan and billing, in a dialog with the mascot. It asks an optional reason (six choices and free text), then offers 25% off for 60 days, then 30 free days (each once per paying organisation, never while another discount runs), then confirms: the plan ends at the period's end and can be undone until then. Inside 7 days of a first purchase, cancelling refunds what was paid and ends the plan at once. Reasons and outcomes go to `retention_events` (service role only); the `retention` function lives in the app repo. The Stripe portal still allows cancelling.

Enterprise is hidden from the site by the user's decision (2026-11-02, "vamos em outro momento nele"): it stays defined in `src/lib/plans.ts` but is left out of `SHOWN_PLAN_IDS`; bringing it back is adding it there. The 0.7.0 changelog entry that mentions it stays as history. No contact e-mail exists yet: it lives in an environment variable.

Site structure for the plans (user, 2026-11-02): the nav's "Features" opens a menu split by plan (Free, Pro, Team), each plan has its page (`/free`, `/pro`, `/team`) with one section per feature, and the comparison table shows on the home page, on Pricing and on each plan page with that plan's column marked. When the app blocks a Pro feature it links to `/pro?tried=<accounts|queue|restore-points|verify|worktree>#<the same>`; those anchors are a contract with the app and stay put. My account is a panel with a menu beside it (overview, plan and billing, team, devices, release e-mails), each part at its own address under `/account`; usage reports will be another part when they exist.

Persisty Cloud: Supabase project `ytmpopebhdtnucdznfsz` (São Paulo). Sign-in by e-mail code (`signInWithOtp` with user creation, `verifyOtp` type `email`). E-mail goes through Resend from "Persisty <oi@persisty.app>" (custom SMTP since 2026-10-22; Resend free plan: 100 a day; Supabase: 25 an hour).

## Brand Commitments

- Name "Persisty" (decided 2026-10-22; "Persist" had no domain). Domain `persisty.app`, registered by the user. A formal trademark search (INPI, USPTO) is still pending; the site makes no trademark claims.
- Visual system shared with the desktop app: `packages/design-tokens/tokens.css` in the app repo (graphite neutrals, lime accent `#C6F24E` since the Persisty identity of 2026-10-22, status colours always paired with icon and text). Brand files and rules: `/brand` page, `brand/` folder, `docs/superpowers/specs/2026-10-22-persisty-brand-design.md`. Icons: Lucide.
- Reference the user pinned: verne.build (dark, large light headline, product mockups built in HTML, two-column section heads), with every trace of an AI-made site removed.
- Voice: plain, specific, honest. The app's own copy says "Parado", never "Falhou", for a stopped command; it says what it could not do.

## Evidence on Hand

- The app itself: real UI captured from the dev build with mock data; real feature list in the app's CHANGELOG.md and LIMITATIONS.md.
- App icon: `apps/desktop/src-tauri/icons/source-1024.png` in the app repo.
- No customers, testimonials, logos, benchmarks, download counts or press. None may be invented.

## Product Principles

1. Say what works today, what is in development and what is planned, and label each.
2. Code, terminal output and prompts never leave the machine, except end to end encrypted to a phone the person connects to Persisty Remote; the site repeats only what the app enforces.
3. Every paid feature must help the developer and give the company something it can count.
4. The free core works without an account and without internet.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard focus, reduced motion respected for every animated mockup, real text (not images of text) so every locale is readable and translatable.
