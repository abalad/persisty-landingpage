import { Activity, BatteryFull, Check, ChevronRight, Gauge, Layers, ListFilter, Loader2, Signal, SquarePen, Wifi } from "lucide-react";
import { useTranslations } from "next-intl";
import s from "./phone.module.css";

/**
 * Persisty Remote on a phone, redrawn in HTML from the app's Live screen
 * (apps/mobile, tabs Ao vivo / Sessões / Contas / Perfil). The request on the card
 * is the one the home page's window shows as "Permissão pendente" in rota-app.
 */
export function PhoneMock() {
  const t = useTranslations("mock.phone");
  const ask = t.rich("ask", { cmd: (chunks) => <code className={s.code}>{chunks}</code> });
  return (
    <div className={s.frame}>
      <div className={s.phone} role="img" aria-label={t("label")}>
        <div className={s.screen} aria-hidden="true">
          <div className={s.status}>
            <span className={s.clock}>9:41</span>
            <span className={s.island} />
            <span className={s.signals}>
              <Signal />
              <Wifi />
              <BatteryFull />
            </span>
          </div>

          <div className={s.nav}>
            <span className={s.computer}>
              <span className={s.liveDot} />
              {t("computer")}
            </span>
            <span className={s.navIcons}>
              <ListFilter />
              <SquarePen />
            </span>
          </div>

          <div className={s.head}>
            <span className={s.title}>{t("title")}</span>
            <span className={s.filter}>{t("filter")}</span>
          </div>

          <div className={s.sectionHead}>
            <span>{t("needsYou")}</span>
            <span className={s.count}>2</span>
          </div>

          <div className={s.card}>
            <div className={s.cardTop}>
              <span className={s.mascot}>
                {/* eslint-disable-next-line @next/next/no-img-element -- a fixed 3D still, drawn at app pixels */}
                <img src="/art/mascot-asking.webp" alt="" width={200} height={200} draggable={false} />
              </span>
              <span className={s.cardText}>
                <span className={s.ask}>{ask}</span>
                <span className={s.context}>{t("context")}</span>
              </span>
            </div>
            <div className={s.actions}>
              <span className={s.deny}>{t("deny")}</span>
              <span className={s.allow}>
                <Check />
                {t("allow")}
              </span>
            </div>
          </div>

          <div className={s.reply}>
            <span className={s.replyText}>{t("reply")}</span>
            <span className={s.context}>{t("replyContext")}</span>
            <div className={s.replyActions}>
              <span>{t("dismiss")}</span>
              <span className={s.primary}>{t("answer")}</span>
            </div>
          </div>

          <div className={s.tiles}>
            {[
              { name: "api", minutes: 4 },
              { name: "dev", minutes: 12 },
            ].map((tile) => (
              <div key={tile.name} className={s.tile}>
                <span className={s.tileName}>{tile.name}</span>
                <span className={s.tileProject}>Rota</span>
                <span className={s.tileStatus}>
                  <Loader2 className={s.spin} />
                  {t("tileStatus", { minutes: tile.minutes })}
                </span>
              </div>
            ))}
          </div>

          <div className={s.done}>
            <span>{t("done")}</span>
            <ChevronRight />
          </div>

          <div className={s.tabbar}>
            <span className={`${s.tab} ${s.tabOn}`}>
              <span className={s.tabIcon}>
                <Activity />
                <span className={s.badge}>2</span>
              </span>
              {t("tabs.live")}
            </span>
            <span className={s.tab}>
              <Layers />
              {t("tabs.sessions")}
            </span>
            <span className={s.tab}>
              <Gauge />
              {t("tabs.accounts")}
            </span>
            <span className={s.tab}>
              <span className={s.avatar}>AN</span>
              {t("tabs.profile")}
            </span>
          </div>
          <span className={s.home} />
        </div>
      </div>
    </div>
  );
}
