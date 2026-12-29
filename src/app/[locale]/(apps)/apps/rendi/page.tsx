import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getApp, readyFaq } from "@/content/apps";
import { INSTAGRAM_URL, TIKTOK_URL } from "@/content/site";
import { rendiContent, type PlanRow } from "@/apps/rendi/content";
import { isFormsConnected } from "@/lib/forms/provider";
import AppChrome from "@/components/app/AppChrome";
import StoreButtons from "@/components/app/StoreButtons";
import FaqList from "@/components/shared/FaqList";
import StatusBadge from "@/components/shared/StatusBadge";
import WaitlistForm from "@/components/forms/WaitlistForm";
import ThemeToggle from "@/components/studio/ThemeToggle";

const app = getApp("rendi");
const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const h2 = "text-balance font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl";
const h3 = "font-display text-xl font-semibold text-ink";
const lead = "text-lg leading-relaxed text-muted";
const secondary = "inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-surface px-6 py-3 font-semibold whitespace-nowrap text-ink transition hover:border-accent active:scale-[0.98] motion-reduce:transition-none";
const primary = "inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--rd-primary)] px-6 py-3 font-semibold whitespace-nowrap text-[var(--rd-on-primary)] transition hover:opacity-90 active:scale-[0.98] motion-reduce:transition-none";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({
    locale,
    path: "/apps/rendi",
    title: `${app.name} — ${app.tagline[locale]}`,
    description: `${app.summary[locale]} ${rendiContent[locale].soon}`,
    siteName: app.name,
  });
}

/** Real screenshot in a phone body cut by the section's bottom edge. dark: the same screen for the dark theme, loaded only there. */
function Phone({ src, dark, alt, aspect, priority = false }: { src: string; dark?: string; alt: string; aspect: string; priority?: boolean }) {
  const shot = { width: 780, height: 1696, sizes: "20rem" };
  const fit = `${aspect} w-full object-cover object-top`;
  return (
    <div className="mx-auto w-full max-w-80 overflow-hidden rounded-t-[2.75rem] border-[8px] border-b-0 border-[var(--rd-bezel)]">
      <Image {...shot} src={src} alt={alt} priority={priority} className={`${fit} ${dark ? "studio-dark:hidden" : ""}`} />
      {dark && <Image {...shot} src={dark} alt={alt} className={`${fit} hidden studio-dark:block`} />}
    </div>
  );
}

type PieceProps = { title: string; body: string; alt: string; src: string; width: number; height: number; wide?: boolean };

/** Title and text with a readable piece of a real screen: beside them on tablets and when wide, under them otherwise. */
function Piece({ title, body, alt, src, width, height, wide = false }: PieceProps) {
  return (
    <div className={`grid gap-6 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-[1fr_1.2fr] sm:p-7 ${wide ? "items-center lg:col-span-2" : "lg:grid-cols-1 lg:grid-rows-[auto_1fr]"}`}>
      <div>
        <h3 className={h3}>{title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{body}</p>
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 640px) 32rem, 88vw" className={`w-full rounded-xl ${wide ? "" : "self-end"}`} />
    </div>
  );
}

function PlanCell({ value, yes, no }: { value: PlanRow["free"]; yes: string; no: string }) {
  if (typeof value === "string") return value;
  const Icon = value ? Check : Minus;
  return (
    <>
      <Icon aria-hidden="true" className={`h-5 w-5 ${value ? "text-accent" : "text-muted"}`} />
      <span className="sr-only">{value ? yes : no}</span>
    </>
  );
}

export default async function RendiPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const c = rendiContent[locale];
  const img = (name: string) => `/apps/rendi/${name}-${locale}.webp`;
  const waitlist = isFormsConnected();
  return (
    <AppChrome app={app} locale={locale} screen="bg-canvas" nav={c.nav} actions={<ThemeToggle toLight={t.theme.toLight} toDark={t.theme.toDark} />}>
      <section className={`${wrap} grid items-end gap-10 pt-8 md:grid-cols-[1.3fr_1fr] md:gap-12 md:pt-14`}>
        <div className="md:self-center md:pb-14">
          <StatusBadge status={app.status} label={t.status[app.status]} className="text-ink" />
          <h1 className="mt-4 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">{app.tagline[locale]}</h1>
          <p className={`mt-5 max-w-xl ${lead}`}>{c.lead}</p>
          <p className="mt-4 font-semibold text-ink">{c.trialShort}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={waitlist ? "#lista" : INSTAGRAM_URL} {...(waitlist ? {} : { target: "_blank", rel: "noopener noreferrer" })} className={primary}>
              {waitlist ? t.forms.joinWaitlist : c.follow}
            </a>
            <a href="#planes" className={secondary}>{c.seePlans}</a>
          </div>
          <div className="mt-7"><StoreButtons stores={app.stores} t={t.common} size="sm" showPending /></div>
          <p className="mt-5 text-sm text-muted">{c.sample}</p>
        </div>
        <Phone src={img("home")} dark={img("home-dark")} alt={c.homeAlt} aspect="aspect-[780/1470]" priority />
      </section>

      <section id="analisis" className="scroll-mt-16 border-t border-line bg-band">
        <div className={`${wrap} py-16 md:py-24`}>
          <h2 className={h2}>{c.analysisTitle}</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Piece {...c.trend} src={img("trend")} width={1086} height={843} />
            <Piece {...c.countries} src={img("countries")} width={1086} height={855} />
            <Piece {...c.apps} src={img("apps")} width={1206} height={440} wide />
          </div>
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {c.more.map((f) => (
              <div key={f.title}>
                <dt className={h3}>{f.title}</dt>
                <dd className="mt-2 max-w-md leading-relaxed text-muted">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="alertas" className="rd-night scroll-mt-16 border-t border-line bg-canvas">
        <div className={`${wrap} grid items-center gap-12 py-16 md:grid-cols-2 md:py-24`}>
          <div>
            <h2 className={h2}>{c.alertsTitle}</h2>
            <p className={`mt-5 ${lead}`}>{c.alertsLead}</p>
            <p className="mt-4 leading-relaxed text-ink">{c.alertsNote}</p>
          </div>
          <div>
            <Image src={img("alert")} alt={c.alertsAlt} width={1106} height={201} sizes="(min-width: 768px) 34rem, 92vw" className="w-full rounded-[4.4%/24%]" />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {c.alerts.map((a) => <li key={a} className="py-3.5 text-lg font-medium text-ink">{a}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} grid items-end gap-12 pt-16 md:grid-cols-[1.2fr_1fr] md:pt-24`}>
          <div className="md:self-center md:pb-24">
            <p className="font-semibold text-accent">{c.premiumTag}</p>
            <h2 className={`mt-2 ${h2}`}>{c.compareTitle}</h2>
            <p className={`mt-5 max-w-lg ${lead}`}>{c.compareLead}</p>
            <Image src={img("why")} alt={c.whyAlt} width={1086} height={locale === "es" ? 693 : 621} sizes="(min-width: 768px) 28rem, 92vw" className="mt-8 w-full max-w-md rounded-2xl border border-line" />
          </div>
          <Phone src={img("compare")} alt={c.compareAlt} aspect="aspect-[780/1480]" />
        </div>
      </section>

      <section className="border-t border-line bg-band">
        <div className={`${wrap} grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <h2 className={h2}>{c.widgetsTitle}</h2>
            <p className={`mt-5 ${lead}`}>{c.widgetsLead}</p>
          </div>
          {/* The test renders keep a square backdrop: these radii match the widget's own corners (72 px of 1014 and of 480). */}
          <div className="grid grid-cols-[480fr_1014fr] gap-3 sm:gap-5">
            <Image src={img("widget-small")} alt={c.widgetSmallAlt} width={480} height={480} sizes="(min-width: 768px) 15rem, 32vw" className="w-full rounded-[15%]" />
            <Image src={img("widget-month")} alt={c.widgetMonthAlt} width={780} height={369} sizes="(min-width: 768px) 32rem, 65vw" className="w-full rounded-[7.1%/15%]" />
          </div>
        </div>
      </section>

      <section id="planes" className="scroll-mt-16 border-t border-line">
        <div className={`${wrap} py-16 md:py-24`}>
          <h2 className={h2}>{c.plansTitle}</h2>
          <p className={`mt-5 max-w-2xl ${lead}`}>{c.trial}</p>
          <table className="mt-10 w-full table-fixed border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">{c.plansTitle}</caption>
            <thead>
              <tr className="border-b border-line align-bottom">
                <th scope="col" className="w-[38%] py-4 pr-3 font-medium text-muted md:w-1/2">{c.featureHead}</th>
                <th scope="col" className="px-2 py-4 font-display text-lg font-semibold text-ink sm:px-5 sm:text-2xl">{c.freeTitle}</th>
                <th scope="col" className="rounded-t-2xl bg-band px-3 py-4 font-display text-lg font-semibold text-ink sm:px-5 sm:text-2xl">{c.premiumTitle}</th>
              </tr>
            </thead>
            <tbody>
              {c.plans.map((row) => (
                <tr key={row.feature} className="border-b border-line align-top">
                  <th scope="row" className="py-3.5 pr-3 font-medium text-ink">{row.feature}</th>
                  <td className="px-2 py-3.5 text-muted sm:px-5"><PlanCell value={row.free} yes={c.included} no={c.notIncluded} /></td>
                  <td className="bg-band px-3 py-3.5 text-ink sm:px-5"><PlanCell value={row.premium} yes={c.included} no={c.notIncluded} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">{c.premiumNote}</p>
        </div>
      </section>

      <section id="privacidad" className="scroll-mt-16 border-t border-line bg-band">
        <div className={`${wrap} py-16 md:py-24`}>
          <h2 className={h2}>{c.privacyTitle}</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {c.privacy.map((f) => (
              <div key={f.title}>
                <dt className={h3}>{f.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{f.body}</dd>
              </div>
            ))}
          </dl>
          <Link href={localizePath(locale, "/apps/rendi/privacy")} className="mt-8 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">{c.privacyLink}</Link>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} grid gap-14 py-16 md:grid-cols-2 md:py-24`}>
          <div id="lista" className="scroll-mt-20">
            <h2 className={h2}>{c.waitTitle}</h2>
            <p className={`mt-5 max-w-md ${lead}`}>{waitlist ? c.waitBodyForm : c.waitBody}</p>
            <div className="mt-8">
              {waitlist
                ? <WaitlistForm t={t.forms} locale={locale} connected app={app.slug} compact />
                : (
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={primary}>{t.forms.instagram}</a>
                    <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className={secondary}>{t.forms.tiktok}</a>
                  </div>
                )}
            </div>
          </div>
          <div id="faq" className="scroll-mt-20">
            <h2 className="font-display text-2xl font-semibold text-ink">{t.common.faq}</h2>
            <div className="mt-5"><FaqList items={readyFaq(app.support.faq[locale])} /></div>
          </div>
          <p className="text-sm text-muted md:col-span-2">{c.disclaimer}</p>
        </div>
      </section>
    </AppChrome>
  );
}
