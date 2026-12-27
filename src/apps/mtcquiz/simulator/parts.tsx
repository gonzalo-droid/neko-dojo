import Image from "next/image";
import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { campaignStores, formatDate, getApp } from "@/content/apps";
import { MTC_BASE, MTC_EXAM } from "@/lib/mtc";
import type { FooterLinks } from "@/components/app/AppFooter";
import StoreButtons from "@/components/app/StoreButtons";
import AppIcon from "@/components/shared/AppIcon";
import TrackView from "@/components/shared/TrackView";
import { simulatorContent } from "../simulator-content";
import { guideContent } from "../guide-content";
import { MOTO_BANK_2020, searchContent } from "../search-content";

const app = getApp("mtcquiz");
const stores = campaignStores(app, "simulador_mtc");

/** Small store buttons; iosFirst puts the App Store ahead for iPhone visitors. */
export function AppStores({ locale, iosFirst = false }: { locale: Locale; iosFirst?: boolean }) {
  return <StoreButtons stores={iosFirst ? stores.toReversed() : stores} t={getDictionary(locale).common} size="sm" />;
}

/** Keeps a license code in one piece: browsers may break a line after the hyphen of "B-IIb". */
export function WholeCodes({ text }: { text: string }) {
  return text.split(/(\(?[AB]-I+[abc]?\)?)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}

/** The pitch for the app, shown on every simulator page (the exam result has its own, in ExamRunner). */
export function AppCta({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = simulatorContent[locale].app;
  return (
    <TrackView event="app_promo_view">
      <aside aria-labelledby="app-cta-title" className="overflow-hidden rounded-3xl bg-accent text-on-accent">
        <div className="grid items-center gap-8 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
          <div>
            <div className="flex items-center gap-3">
              <AppIcon app={app} size={48} />
              <h2 id="app-cta-title" className="font-display text-2xl font-bold sm:text-3xl">{c.title}</h2>
            </div>
            <p className="mt-4 max-w-xl leading-relaxed opacity-90">{c.body}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
              {c.bullets.map((b) => (
                <li key={b} className="flex items-center gap-1.5">
                  <span aria-hidden="true">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            {/* The store links are tracked as store_click by components/shared/Consent. */}
            <div className="mt-6 [&_a]:bg-on-accent [&_a]:text-accent">
              <StoreButtons stores={stores} t={t.common} />
            </div>
            <Link href={localizePath(locale, "/apps/mtcquiz")} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
              {c.link}
            </Link>
          </div>
          <div className="mx-auto hidden w-44 overflow-hidden rounded-[1.8rem] border-[6px] border-ink bg-surface shadow-2xl md:block">
            <Image src="/apps/mtcquiz/exam.webp" alt="" width={920} height={2000} sizes="11rem" className="h-auto w-full" />
          </div>
        </div>
      </aside>
    </TrackView>
  );
}

/** The same pitch in one line, for inside the question banks: on a phone, AppCta sits more than 100 screens below. */
export function AppStrip({ locale }: { locale: Locale }) {
  const c = simulatorContent[locale].app;
  return (
    <TrackView event="app_promo_view">
      <div className="flex flex-col gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="flex items-center gap-3">
          <AppIcon app={app} size={44} className="shrink-0" />
          <div>
            <p className="font-semibold leading-snug text-ink">{c.strip}</p>
            <p className="text-sm text-muted">{c.stripNote}</p>
          </div>
        </div>
        {/* Narrower buttons, so both fit in one row on a 360 px phone. */}
        <div className="shrink-0 [&_a]:px-3">
          <AppStores locale={locale} />
        </div>
      </div>
    </TrackView>
  );
}

/** On the class B pages: their bank is the 2017 one, and most of the questions the MTC approved in 2020 are in the A-I bank. */
export function OldBankNotice({ locale }: { locale: Locale }) {
  const c = simulatorContent[locale].oldBank;
  const [before, approved, after] = c.body;
  return (
    <div role="note" className="rounded-2xl border border-accent2 bg-accent2/10 px-4 pb-1 pt-4 text-ink sm:px-5">
      <p className="font-semibold">{c.title}</p>
      <p className="mt-1 text-sm leading-relaxed">
        {before}
        <a href={MOTO_BANK_2020} target="_blank" rel="noopener" className="text-accent underline underline-offset-2">{approved}</a>
        {after}
      </p>
      <Link href={`${localizePath(locale, `${MTC_BASE}/examen`)}?cat=a-i&modo=exam`} className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
        {c.cta}
      </Link>
    </div>
  );
}

/** In-page links shared by the simulator pages (AppChrome nav). */
export function simulatorNav(locale: Locale) {
  const c = simulatorContent[locale];
  return [
    { href: localizePath(locale, MTC_BASE), label: c.breadcrumb.simulator },
    { href: localizePath(locale, `${MTC_BASE}/balotario`), label: c.breadcrumb.bank },
    { href: localizePath(locale, `${MTC_BASE}/guia`), label: guideContent[locale].breadcrumb },
    { href: localizePath(locale, "/apps/mtcquiz"), label: "App MTCQuiz" },
  ];
}

/** Footer of the simulator pages: the ways to practice, and the stores with the simulator's campaign. */
export function simulatorFooter(locale: Locale): FooterLinks {
  const c = simulatorContent[locale];
  const { hub } = searchContent[locale];
  return {
    title: c.footerTitle,
    stores,
    links: [
      { href: localizePath(locale, `${MTC_BASE}/simulacro/a-i`), label: hub.car },
      { href: localizePath(locale, `${MTC_BASE}/simulacro/b-iib`), label: hub.moto },
      { href: localizePath(locale, `${MTC_BASE}/senales-de-transito`), label: hub.signs },
      { href: localizePath(locale, `${MTC_BASE}/balotario`), label: c.breadcrumb.bank },
      { href: localizePath(locale, `${MTC_BASE}/guia`), label: guideContent[locale].breadcrumb },
    ],
  };
}

/** Disclaimer plus where the test rules come from. */
export function SimulatorNotice({ locale }: { locale: Locale }) {
  const c = simulatorContent[locale];
  return (
    <div className="space-y-2 border-l-4 border-accent2 pl-4 text-sm leading-relaxed text-ink">
      <p>{c.disclaimer}</p>
      <p className="text-muted">
        {c.verified(formatDate(MTC_EXAM.verified, locale))}{" "}
        <a href={MTC_EXAM.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">
          {c.officialLink}
        </a>
      </p>
    </div>
  );
}
