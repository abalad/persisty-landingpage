import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { loadMessages } from "../src/i18n/messages";
import { routing } from "../src/i18n/routing";

/**
 * The site sells what you see with the app open. It never promises that
 * agents keep working once Persisty is closed, and never names what runs
 * underneath (tmux, the supervisor).
 */

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const pages = [...files("messages"), ...files("content")].map((path) => ({ path, text: readFileSync(path, "utf8") }));

const hits = (pattern: RegExp) =>
  pages.flatMap(({ path, text }) => text.split("\n").filter((line) => pattern.test(line)).map((line) => `${path}: ${line.trim()}`));

describe("site copy", () => {
  it("does not name the mechanism behind the sessions", () => {
    expect(hits(/tmux|supervis/i)).toEqual([]);
  });

  it("does not promise work going on with the app closed", () => {
    const promises = [
      // pt-BR
      /fica viv|continua(m)? rodando|nada para\.|não mata nada|os processos, não|saia, e o trabalho|trabalhar sem você/i,
      // en
      /stays alive|keeps? running|nothing stops|kills nothing|processes did not|walk away|work without you/i,
      // es
      /sigue viv|siguen? corriendo|nada se detiene|no mata nada|los procesos, no|vete, y el trabajo|trabajar sin ti/i,
    ];
    expect(promises.flatMap(hits)).toEqual([]);
  });

  it("has no quit-the-app scenario in the recovery demo", async () => {
    for (const locale of routing.locales) {
      const crash = ((await loadMessages(locale)) as { mock: { crash: Record<string, unknown> } }).mock.crash;
      expect(Object.keys(crash), locale).not.toContain("closeApp");
      expect(Object.keys(crash), locale).not.toContain("closed");
    }
  });

  it("promises Team only that code never leaves the machine, not a fixed list of what the server gets", async () => {
    const never = { "pt-BR": /nunca saem/, en: /never leave/, es: /nunca salen/ } as const;
    const tooMuch = /tudo que vier no Team|everything coming to Team|todo lo que venga en Team/;
    for (const locale of routing.locales) {
      const body = ((await loadMessages(locale)) as { plans: { team: { privacy: { body: string } } } }).plans.team.privacy.body;
      expect(body, locale).toMatch(never[locale]);
      expect(body, locale).not.toMatch(new RegExp(`(conta, plano, assentos e computadores|account, plan, seats and computers|cuenta, plan, asientos y computadoras)[^.]*\\.[^.]*(${tooMuch.source})`));
    }
  });

  it("says the planned Remote needs Persisty open on the computer, and puts the phone first", async () => {
    const open = { "pt-BR": /Persisty aberto/, en: /Persisty open/, es: /Persisty abierto/ } as const;
    for (const locale of routing.locales) {
      const m = (await loadMessages(locale)) as { pricing: { features: Record<string, string> }; features: Record<string, { line: string }> };
      expect(m.features.remote.line, locale).toMatch(open[locale]);
      expect(m.pricing.features.remote, locale).toMatch(/iPhone/);
    }
  });

  it("the privacy policy says Google Analytics runs only after Accept, and how to change it", () => {
    const consent = { "pt-BR": /só se você aceitar/, en: /only if you accept/, es: /solo si aceptas/ } as const;
    for (const locale of routing.locales) {
      const text = readFileSync(`content/legal/${locale}/privacy.md`, "utf8");
      expect(text, locale).toMatch(/Google Analytics/);
      expect(text, locale).toMatch(consent[locale]);
      expect(text, locale).toMatch(/persisty_consent/);
      expect(text, locale).toMatch(/_ga/);
      expect(text, locale).not.toMatch(/não usa analytics|uses no analytics|no usa analítica/);
    }
  });

  it("the privacy policy lists everything Google Analytics measures: signing in, and scrolls, outbound clicks and forms", () => {
    const lists = {
      "pt-BR": [/entrar na conta/, /rolagem/, /links para outros sites/, /formulários/],
      en: [/signing in/, /scrolling/, /links to other sites/, /forms/],
      es: [/iniciar sesión/, /desplazamiento/, /enlaces a otros sitios/, /formularios/],
    } as const;
    for (const locale of routing.locales) {
      const text = readFileSync(`content/legal/${locale}/privacy.md`, "utf8");
      for (const item of lists[locale]) expect(text, locale).toMatch(item);
    }
  });

  it("the privacy policy covers the Persisty Remote phone app, without announcing it", () => {
    const section = { "pt-BR": /^## No app de celular Persisty Remote$/m, en: /^## In the Persisty Remote phone app$/m, es: /^## En la app de celular Persisty Remote$/m } as const;
    const lists = {
      "pt-BR": [/identificador do celular/, /modelo/, /chave pública/, /token de aviso/, /tipos de aviso/, /não é coletado/, /câmera/, /Face ID/],
      en: [/phone's identifier/, /model/, /public key/, /notification token/, /kinds of notification/, /is not collected/, /camera/, /Face ID/],
      es: [/identificador del celular/, /modelo/, /clave pública/, /token de aviso/, /tipos de aviso/, /no se recopila/, /cámara/, /Face ID/],
    } as const;
    for (const locale of routing.locales) {
      const text = readFileSync(`content/legal/${locale}/privacy.md`, "utf8");
      expect(text, locale).toMatch(section[locale]);
      for (const item of lists[locale]) expect(text, locale).toMatch(item);
      expect(text, locale).toMatch(/\]\(\/account\/delete\)/);
      // The phone deletes the account in the app (iPhone build 3, Android
      // versionCode 3); the page stays the other way to do it.
      const inApp = { "pt-BR": /Perfil › Sua conta › Excluir conta/, en: /Profile › Your account › Delete account/, es: /Perfil › Tu cuenta › Eliminar cuenta/ } as const;
      expect(text, locale).toMatch(inApp[locale]);
      expect(text, locale).not.toMatch(/abre essa mesma página|opens that same page|abre esa misma página/);
      // Remote is still planned: no store, no download, no pairing page.
      expect(text, locale).not.toMatch(/App Store|Google Play|Play Store|TestFlight|apps\.apple\.com|play\.google\.com|\/r\/pair/i);
    }
  });

  it("cancelling never blames the person, and the 7-day refund is no longer asked by e-mail", async () => {
    const blame = /perder tudo|vai se arrepender|tem certeza que quer desistir|lose everything|regret|perderlo todo|arrepent/i;
    for (const locale of routing.locales) {
      const cancel = ((await loadMessages(locale)) as { auth: { account: { cancel?: unknown } } }).auth.account.cancel;
      expect(cancel, `${locale} auth.account.cancel`).toBeTruthy();
      const words = JSON.stringify(cancel);
      expect(words, locale).not.toMatch(blame);
      const terms = readFileSync(`content/legal/${locale}/terms.md`, "utf8");
      expect(terms, `${locale} terms`).not.toMatch(/suporte@persisty\.app[^\n]*(reembols|refund)|(reembols|refund)[^\n]*suporte@persisty\.app/i);
    }
  });

  it("Persisty Remote says the computer needs Persisty open, in every language, and is free on every plan", async () => {
    const open = { "pt-BR": /precisa estar aberto no computador/, en: /needs to be open on (the|your) computer/, es: /necesita estar abierto en la computadora/ } as const;
    const free = { "pt-BR": /Grátis em todos os planos/, en: /Free on every plan/, es: /Gratis en todos los planes/ } as const;
    for (const locale of routing.locales) {
      const m = (await loadMessages(locale)) as { home: { remote: { fine: string } }; download: { pair: { fine: string } } };
      for (const text of [m.home.remote.fine, m.download.pair.fine]) {
        expect(text, locale).toMatch(open[locale]);
        expect(text, locale).toMatch(free[locale]);
      }
      const page = readFileSync(`content/docs/${locale}/remote.md`, "utf8");
      expect(page, `${locale} docs`).toMatch(open[locale]);
      // Planned ≠ available: the phone never runs a paid feature on the site's word.
      expect(page, `${locale} docs`).not.toMatch(/\bPro\b/);
    }
  });

  it("the pairing page never reads the part of the QR after #", () => {
    const page = readFileSync("src/app/[locale]/r/pair/page.tsx", "utf8");
    expect(page).not.toMatch(/location\.hash|useHash|"use client"/);
  });
});
