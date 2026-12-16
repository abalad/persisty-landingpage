import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { StoreBadges } from "@/components/site/StoreBadges";
import { Link } from "@/i18n/navigation";
import styles from "./pair.module.css";

export async function generateMetadata({ params }: PageProps<"/[locale]/r/pair">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "download.pair" });
  return { title: t("title"), robots: { index: false } };
}

/**
 * Where the computer's QR lands when the phone has no Persisty Remote: the QR is
 * https://persisty.app/r/pair#<pairing>, and with the app installed the phone opens
 * the app instead (the files under /.well-known). The part after # never reaches
 * the server, and this page does not read it.
 */
export default function PairPage({ params }: PageProps<"/[locale]/r/pair">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <Pair />;
}

function Pair() {
  const t = useTranslations("download.pair");
  const steps = t.raw("steps") as string[];
  return (
    <section className={`container ${styles.page}`} aria-labelledby="pair-title">
      {/* eslint-disable-next-line @next/next/no-img-element -- a fixed 3D still */}
      <img className={styles.mascot} src="/art/mascot-asking.webp" alt="" width={200} height={200} draggable={false} />
      <h1 id="pair-title" className={styles.title}>
        {t("title")}
      </h1>
      <p className={styles.body}>{t("body")}</p>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <StoreBadges className={styles.stores} />
      <p className={styles.fine}>{t("fine")}</p>
      <Link className={styles.link} href="/docs/remote">
        {t("link")}
        <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
