---
name: release-0-20-0
description: Release 0.20.0 (2026-12-16): Persisty Remote launched free on every plan (App Store and Google Play), amber only for permission or question (#489), agent sessions with the login shell's PATH (#486); the site work, its rules and what waits for the user
metadata:
  type: project
---

The user asked the app session on 2026-12-16 to release a new version and have the site session write the changelogs and show the phone app in the stores, "inclusive precisamos destacar isso na home". The app session does merge, prepare, build and Release; the site session writes changelog, docs, the home section, plans.ts, and pushes after releases.json, with the user's OK.

- Changelog in three languages, reviewed: the draft said "da App Store e do Google Play" while Play still answered 404, then Play went live the same day (store page with Install, publisher MW Tecnologia), so the line reads "O app está na App Store e no Google Play."
- Home: a `Remote` section right after the hero and the agents strip, with the phone's Live screen drawn in HTML (`PhoneMock`, phone points `--u`, the checkout permission of the hero's rota-app), four points, the stores' own badges (`StoreBadges`, files in `public/stores/`, Apple's from toolbox.marketingtools.apple.com, Google's trimmed with sharp), "Grátis em todos os planos… O Persisty precisa estar aberto no computador". The same section opens `/free`.
- `/r/pair`: where the desktop QR lands on a phone without the app.
- Docs: new `remote` page (order 4.5 in agents), plus projects-and-workspaces (dot), troubleshooting (`node: command not found`), privacy-and-network, notifications, settings; inventory section 0.20.0, page list 38, `remote` in Páginas sem vídeo.
- The promise "code, terminal output and prompts never leave" now says "except end to end encrypted to a phone you connect to Persisty Remote" on the home, the Team page and the docs; PRODUCT.md principle 2 too. The legal pages (privacy policy, security) were not touched: their wording about the phone is the user's decision.

- The published phone builds (iPhone build 3 from app 1131fb3b, Android build 1 from 0af56498) have every feature the docs page lists; the app session checked them item by item on 2026-12-16, Free accounts included. One difference: Android build 1's Excluir conta opens persisty.app/account/delete, the iPhone deletes in the app. When Android versionCode 3 ships (in-app deletion), update `remote#desconectar` in three languages (the privacy policy already fits both builds since 2026-12-16).

Related: [[remote-phone-app-plan]], [[release-0-19-0]], [[publishing-the-site]]
