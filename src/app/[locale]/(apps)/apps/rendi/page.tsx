import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getApp, readyFaq } from "@/content/apps";
import { INSTAGRAM_URL } from "@/content/site";
import { rendiContent } from "@/apps/rendi/content";
import { isFormsConnected } from "@/lib/forms/provider";
import AppChrome from "@/components/app/AppChrome";
import StoreButtons from "@/components/app/StoreButtons";
import FaqList from "@/components/shared/FaqList";
import StatusBadge from "@/components/shared/StatusBadge";
import WaitlistForm from "@/components/forms/WaitlistForm";
import ThemeToggle from "@/components/studio/ThemeToggle";

const app = getApp("rendi");
const h2 = "text-balance font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl";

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

/** Real screenshot in a phone body cut by the section's bottom edge. */
function Phone({ src, alt, aspect, priority = false }: { src: string; alt: string; aspect: string; priority?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-80 overflow-hidden rounded-t-[2.5rem] border-[7px] border-b-0 border-line">
      <Image src={src} alt={alt} width={780} height={1691} sizes="20rem" priority={priority} className={`${aspect} w-full object-cover object-top`} />
    </div>
  );
}

/** A Premium screen, whole phone, with what it shows underneath. */
function Shot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <div className="mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] border-[6px] border-line">
        <Image src={src} alt={alt} width={780} height={1691} sizes="18rem" className="aspect-[780/1500] w-full object-cover object-top" />
      </div>
      <figcaption className="mx-auto mt-4 max-w-72 leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

function Plan({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <h3 className="font-display text-2xl font-semibold text-ink">{title}</h3>
      <ul className="mt-5 list-disc space-y-3 pl-5 text-muted marker:text-accent2">
        {items.map((item) => <li key={item} className="leading-relaxed">{item}</li>)}
      </ul>
    </div>
  );
}

export default async function RendiPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const c = rendiContent[locale];
  return (
    <AppChrome app={app} locale={locale} nav={c.nav} actions={<ThemeToggle toLight={t.theme.toLight} toDark={t.theme.toDark} />}>
      <section className="mx-auto grid max-w-6xl items-end gap-12 px-4 pt-10 sm:px-6 md:grid-cols-[1.3fr_1fr] md:pt-16">
        <div className="md:self-center md:pb-16">
          <StatusBadge status={app.status} label={t.status[app.status]} className="text-ink" />
          <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">{app.tagline[locale]}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{app.summary[locale]}</p>
          <a href="#lista" className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-[var(--rd-primary)] px-6 py-3 font-semibold text-[var(--rd-on-primary)] hover:opacity-90">
            {t.forms.joinWaitlist}
          </a>
          <div className="mt-6"><StoreButtons stores={app.stores} t={t.common} size="sm" showPending /></div>
          <p className="mt-6 text-sm text-muted">{c.sample}</p>
        </div>
        <Phone src={`/apps/rendi/home-${locale}.webp`} alt={c.homeAlt} aspect="aspect-[780/1280]" priority />
      </section>

      <section id="analisis" className="scroll-mt-20 border-t border-line bg-band">
        <div className="mx-auto grid max-w-6xl items-end gap-14 px-4 pt-20 sm:px-6 md:grid-cols-[1fr_1.3fr]">
          <div className="order-last md:order-first"><Phone src={`/apps/rendi/analysis-${locale}.webp`} alt={c.analysisAlt} aspect="aspect-[780/1570]" /></div>
          <div className="md:self-center md:pb-20">
            <h2 className={h2}>{c.analysisTitle}</h2>
            <dl className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-2">
              {c.analysis.map((f) => (
                <div key={f.title}>
                  <dt className="font-display text-xl font-semibold text-ink">{f.title}</dt>
                  <dd className="mt-2 leading-relaxed text-muted">{f.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="alertas" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className={h2}>{c.alertsTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{c.alertsLead}</p>
            <p className="mt-4 leading-relaxed text-muted">{c.alertsNote}</p>
          </div>
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {c.alerts.map((a) => <li key={a} className="py-4 text-lg font-medium text-ink">{a}</li>)}
            </ul>
            <h3 className="mt-8 font-display text-xl font-semibold text-ink">{c.delayTitle}</h3>
            <p className="mt-2 leading-relaxed text-muted">{c.delay}</p>
          </div>
        </div>
      </section>

      <section id="planes" className="scroll-mt-20 border-t border-line bg-band">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className={h2}>{c.plansTitle}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{c.trial}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Plan title={c.freeTitle} items={c.free} />
            <Plan title={c.premiumTitle} items={c.premium} />
          </div>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">{c.premiumNote}</p>

          <h3 className="mt-20 font-display text-2xl font-semibold text-ink md:text-3xl">{c.galleryTitle}</h3>
          <div className="mx-auto mt-10 grid max-w-3xl gap-12 sm:grid-cols-2">
            {c.gallery.map((g) => <Shot key={g.src} src={`/apps/rendi/${g.src}-${locale}.webp`} alt={g.alt} caption={g.caption} />)}
          </div>
          <figure className="mt-14">
            {/* The test renders keep a square backdrop: these radii match the widget's own corners (72 px of 1014). */}
            <div className="grid items-start gap-6 md:grid-cols-2">
              <Image src={`/apps/rendi/widget-month-${locale}.webp`} alt={c.widgetMonthAlt} width={780} height={369} sizes="(min-width: 768px) 36rem, 100vw" className="w-full rounded-[7.1%/15%]" />
              <Image src={`/apps/rendi/widget-large-${locale}.webp`} alt={c.widgetLargeAlt} width={780} height={817} sizes="(min-width: 768px) 36rem, 100vw" className="w-full max-w-md rounded-[7.1%/6.8%]" />
            </div>
            <figcaption className="mt-4 leading-relaxed text-muted">{c.widgetsCaption}</figcaption>
          </figure>
          <p className="mt-8 text-sm text-muted">{c.sample}</p>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-3xl gap-16 px-4 py-20 sm:px-6">
          <div>
            <h2 className={h2}>{c.privacyTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{c.privacy}</p>
            <Link href={localizePath(locale, "/apps/rendi/privacy")} className="mt-3 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">{c.privacyLink}</Link>
          </div>
          <div id="lista" className="scroll-mt-20">
            <h2 className="font-display text-3xl font-semibold text-ink">{c.waitTitle}</h2>
            <p className="mt-3 text-muted">{c.waitBody}</p>
            <div className="mt-8"><WaitlistForm t={t.forms} locale={locale} connected={isFormsConnected()} app={app.slug} fallbackUrl={INSTAGRAM_URL} compact /></div>
          </div>
          <div id="faq" className="scroll-mt-20">
            <h2 className="font-display text-3xl font-semibold text-ink">{t.common.faq}</h2>
            <div className="mt-5"><FaqList items={readyFaq(app.support.faq[locale])} /></div>
          </div>
          <p className="text-sm text-muted">{c.disclaimer}</p>
        </div>
      </section>
    </AppChrome>
  );
}
