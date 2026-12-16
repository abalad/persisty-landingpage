import { ArrowRight, Bell, Hand, MessageCircleQuestion, Radio } from "lucide-react";
import { useTranslations } from "next-intl";
import { PhoneMock } from "@/components/mockups/PhoneMock";
import { StoreBadges } from "@/components/site/StoreBadges";
import { Link } from "@/i18n/navigation";
import styles from "./Remote.module.css";

const POINT_ICONS = [Hand, MessageCircleQuestion, Radio, Bell];

/** Persisty Remote: the claim, what the phone does, the stores, and the phone itself. */
export function Remote({ id = "remote" }: { id?: string }) {
  const t = useTranslations("home.remote");
  const points = t.raw("points") as string[];
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={`container ${styles.split}`}>
        <div className={styles.copy}>
          <h2 id={id} className={styles.title}>
            {t("title")}
          </h2>
          <p className={styles.body}>{t("body")}</p>
          <ul className={styles.points}>
            {points.map((point, i) => {
              const Icon = POINT_ICONS[i] ?? Hand;
              return (
                <li key={point}>
                  <Icon aria-hidden="true" />
                  {point}
                </li>
              );
            })}
          </ul>
          <StoreBadges className={styles.stores} />
          <p className={styles.fine}>{t("fine")}</p>
          <Link className={styles.link} href="/docs/remote">
            {t("link")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.stage}>
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}
