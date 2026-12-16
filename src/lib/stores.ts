/**
 * Persisty Remote, the phone app, in the stores (bundle and package `app.persisty.remote`).
 * A store stays `null` until its page is live: the site never links a store page that answers 404.
 * App Store live since 2026-12-14; Google Play's page answered with Install on 2026-12-16.
 */
export const REMOTE_STORES: { appStore: string | null; googlePlay: string | null } = {
  appStore: "https://apps.apple.com/app/persisty-remote/id6841747136",
  googlePlay: "https://play.google.com/store/apps/details?id=app.persisty.remote",
};
