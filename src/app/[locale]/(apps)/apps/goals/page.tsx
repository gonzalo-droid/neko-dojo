import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChartColumn, Check, CircleDashed, TrendingUp } from "lucide-react";
import { localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getApp, readyFaq } from "@/content/apps";
import { INSTAGRAM_URL } from "@/content/site";
import { isFormsConnected } from "@/lib/forms/provider";
import { goalsContent } from "@/apps/goals/content";
import AppChrome from "@/components/app/AppChrome";
import StoreButtons from "@/components/app/StoreButtons";
import FaqList from "@/components/shared/FaqList";
import StatusBadge from "@/components/shared/StatusBadge";
import WaitlistForm from "@/components/forms/WaitlistForm";

const app = getApp("goals");
const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const h2 = "text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink lg:text-5xl";
const h3 = "font-display text-xl font-bold text-ink";
const lead = "text-lg leading-relaxed text-muted";
const art = (name: string) => `/apps/goals/${name}.svg`;
/** The app's three measures, in its own colours and icons. */
const measureLooks = [
  { Icon: CircleDashed, tint: "bg-[#d8f3ef]", tone: "text-[#0b6b65]" },
  { Icon: ChartColumn, tint: "bg-[#ece6ff]", tone: "text-[#5b3fc4]" },
  { Icon: TrendingUp, tint: "bg-[#ffe9cf]", tone: "text-[#914500]" },
];

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  const c = goalsContent[locale];
  return pageMetadata({ locale, path: "/apps/goals", title: c.meta.title, description: c.meta.description, siteName: "Goals" });
}

/** Full-width scene standing on the section's bottom edge: a taller drawing on phones, behind the text on desktop. */
function Scene({ name, alt }: { name: string; alt: string }) {
  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={art(`${name}-wide`)} />
      <img src={art(name)} alt={alt} width={390} height={330} className="block h-auto w-full lg:absolute lg:inset-x-0 lg:bottom-0" />
    </picture>
  );
}

/** Real screenshot in a phone body cut by the section's bottom edge. */
function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-full max-w-80 overflow-hidden rounded-t-[2.75rem] border-8 border-b-0 border-[#221046]">
      <Image src={src} alt={alt} width={780} height={1696} sizes="20rem" className="aspect-[780/1400] w-full object-cover object-top" />
    </div>
  );
}

function Plan({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8">
      <h3 className="font-display text-2xl font-extrabold text-ink">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-snug text-ink">
            <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function GoalsPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const c = goalsContent[locale];
  return (
    <AppChrome app={app} locale={locale} screen="bg-[var(--gl-sky)]" nav={c.nav}>
      {/* The app's main scene at full width. Its ground runs into the next section. */}
      <section className="relative overflow-hidden bg-[var(--gl-sky)] lg:min-h-[max(40rem,45vw)]">
        <div className={`${wrap} relative z-1 pt-10 lg:pt-16`}>
          <div className="lg:max-w-[33rem]">
            <StatusBadge status={app.status} label={t.status[app.status]} className="text-ink" />
            <h1 className="mt-4 text-balance font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-ink sm:text-6xl xl:text-7xl">{c.title}</h1>
            <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-ink">{c.lead}</p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#lista" className="gl-button">{t.forms.joinWaitlist}</a>
              <a href="#dinosaurios" className="inline-flex min-h-11 items-center justify-center font-semibold text-ink underline decoration-2 underline-offset-4 hover:no-underline">{c.herdLink}</a>
            </div>
            <div className="mt-7 text-ink"><StoreButtons stores={app.stores} t={t.common} size="sm" showPending /></div>
          </div>
        </div>
        <Scene name="scene" alt={c.sceneAlt} />
      </section>

      <section id="dinosaurios" className="gl-dark scroll-mt-14 bg-canvas">
        <div className={`${wrap} pb-20 pt-14 md:pb-28 md:pt-20`}>
          <div className="flex items-center justify-between gap-6">
            <div>
              <h2 className={h2}>{c.herdTitle}</h2>
              <p className={`mt-4 max-w-xl ${lead}`}>{c.herdLead}</p>
            </div>
            <Image src={art("egg")} alt="" width={80} height={90} className="h-24 w-auto shrink-0 max-sm:hidden md:h-36" />
          </div>
          {/* Four skies over one ground, the section's own colour. */}
          <ul className="mt-10 grid gap-8 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-4 lg:gap-0">
            {c.herd.map((d) => (
              <li key={d.img} className="group">
                <Image src={art(d.img)} alt={d.alt} width={328} height={264} className="w-full rounded-t-[1.75rem] lg:rounded-none lg:group-first:rounded-tl-[1.75rem] lg:group-last:rounded-tr-[1.75rem]" />
                <h3 className={`mt-3 lg:pr-6 ${h3}`}>{d.title}</h3>
                <p className="mt-2 leading-relaxed text-muted lg:pr-6">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="progreso" className="scroll-mt-14">
        <div className={`${wrap} grid items-end gap-12 pt-16 md:grid-cols-[1fr_1.25fr] md:gap-16 md:pt-24`}>
          <div className="md:order-last md:self-center md:pb-24">
            <h2 className={h2}>{c.resultsTitle}</h2>
            <p className={`mt-5 max-w-xl ${lead}`}>{c.resultsLead}</p>
            <dl className="mt-8 grid gap-3">
              {c.measures.map((m, i) => {
                const { Icon, tint, tone } = measureLooks[i];
                return (
                  <div key={m.title} className={`grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-[1.25rem] px-5 py-4 ${tint}`}>
                    <Icon aria-hidden="true" className={`row-span-2 h-7 w-7 ${tone}`} strokeWidth={2.5} />
                    <dt className={h3}>{m.title}</dt>
                    <dd className="text-ink">{m.body}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-6 text-ink">{c.resultsNote}</p>
          </div>
          <Phone src={`/apps/goals/results-${locale}.webp`} alt={c.resultsAlt} />
        </div>
      </section>

      <section className="bg-band">
        <div className={`${wrap} grid items-end gap-12 pt-16 md:grid-cols-[1.25fr_1fr] md:gap-16 md:pt-24`}>
          <div className="md:self-center md:pb-24">
            <h2 className={h2}>{c.weekTitle}</h2>
            <p className={`mt-5 max-w-xl ${lead}`}>{c.weekLead}</p>
            <Image src={art("week")} alt="" width={560} height={250} className="mt-10 w-full max-w-lg" />
          </div>
          <Phone src={`/apps/goals/answer-${locale}.webp`} alt={c.weekAlt} />
        </div>
      </section>

      {/* The first scene again, at night: same dinosaur, same height. */}
      <section className="gl-dark relative overflow-hidden bg-[var(--gl-night)] lg:min-h-[max(40rem,45vw)]">
        <div className={`${wrap} relative z-1 pt-16 lg:pt-20`}>
          <div className="lg:max-w-[31rem]">
            <h2 className={h2}>{c.hardTitle}</h2>
            <dl className="mt-8 space-y-6">
              {c.hard.map((f) => (
                <div key={f.title}>
                  <dt className={h3}>{f.title}</dt>
                  <dd className="mt-1 max-w-md leading-relaxed text-muted">{f.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <Scene name="night" alt="" />
      </section>

      <section id="planes" className="scroll-mt-14">
        <div className={`${wrap} py-16 md:py-24`}>
          <h2 className={h2}>{c.plansTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Plan title={c.freeTitle} items={c.free} />
            <Plan title={c.proTitle} items={c.pro} />
          </div>
          <p className="mt-6 text-muted">{c.plansNote}</p>
          <div className="mt-16 grid gap-5 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
            <h2 className="text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">{c.privacyTitle}</h2>
            <div>
              <p className={lead}>{c.privacy}</p>
              <Link href={localizePath(locale, "/apps/goals/privacy")} className="mt-3 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">{c.privacyLink}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-band">
        <div className={`${wrap} grid gap-14 py-16 md:grid-cols-2 md:gap-16 md:py-24`}>
          <div id="lista" className="scroll-mt-20">
            <h2 className={h2}>{c.waitTitle}</h2>
            <p className={`mt-5 max-w-md ${lead}`}>{c.waitBody}</p>
            <div className="mt-8"><WaitlistForm t={t.forms} locale={locale} connected={isFormsConnected()} app={app.slug} fallbackUrl={INSTAGRAM_URL} compact /></div>
            <Image src={art("tyrannosaurus")} alt="" width={250} height={200} className="mt-10 h-40 w-auto max-md:hidden" />
          </div>
          <div id="faq" className="scroll-mt-20">
            <h2 className="font-display text-2xl font-bold text-ink">{t.common.faq}</h2>
            <div className="mt-5"><FaqList items={readyFaq(app.support.faq[locale])} /></div>
            <p className="mt-6 text-sm text-muted">{c.sample}</p>
          </div>
        </div>
      </section>
    </AppChrome>
  );
}
