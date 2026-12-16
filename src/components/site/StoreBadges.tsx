import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { REMOTE_STORES } from "@/lib/stores";
import styles from "./StoreBadges.module.css";

/**
 * The stores' own badges, in the page's language, for Persisty Remote.
 * A store without a live page shows a plain "coming soon" line instead of its badge.
 */
export function StoreBadges({ className }: { className?: string }) {
  const t = useTranslations("download.stores");
  const locale = useLocale() as Locale;
  return (
    <div className={`${styles.badges} ${className ?? ""}`}>
      {REMOTE_STORES.appStore ? (
        <a className={styles.badge} href={REMOTE_STORES.appStore} aria-label={t("appStoreLink")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Apple's badge artwork, used as supplied */}
          <img src={`/stores/app-store-${locale}.svg`} alt={t("appStore")} width={120} height={40} className={styles.apple} />
        </a>
      ) : null}
      {REMOTE_STORES.googlePlay ? (
        <a className={styles.badge} href={REMOTE_STORES.googlePlay} aria-label={t("googlePlayLink")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Google's badge artwork, used as supplied */}
          <img src={`/stores/google-play-${locale}.png`} alt={t("googlePlay")} width={135} height={40} className={styles.google} />
        </a>
      ) : (
        <span className={styles.soon}>{t("googlePlaySoon")}</span>
      )}
    </div>
  );
}
