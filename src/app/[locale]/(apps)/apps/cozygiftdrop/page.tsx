import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getApp, readyFaq } from "@/content/apps";
import { INSTAGRAM_URL } from "@/content/site";
import { cozyContent } from "@/apps/cozygiftdrop/content";
import { isFormsConnected } from "@/lib/forms/provider";
import AppChrome from "@/components/app/AppChrome";
import StoreButtons from "@/components/app/StoreButtons";
import FaqList from "@/components/shared/FaqList";
import StatusBadge from "@/components/shared/StatusBadge";
import WaitlistForm from "@/components/forms/WaitlistForm";

const app = getApp("cozygiftdrop");
const IMG = "/apps/cozygiftdrop";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata({
    locale,
    path: "/apps/cozygiftdrop",
    title: `${app.name} — ${app.tagline[locale]}`,
    description: `${app.summary[locale]} ${cozyContent[locale].soon}`,
    siteName: app.name,
  });
}

function Phone({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-64 overflow-hidden rounded-[2.25rem] border-[6px] border-[var(--cg-plum)] bg-[var(--cg-plum)]">
      <Image src={src} alt={alt} width={780} height={1688} sizes="16rem" priority={priority} className="h-auto w-full rounded-[1.8rem]" />
    </div>
  );
}

export default async function CozyGiftDropPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const c = cozyContent[locale];
  return (
    <AppChrome app={app} locale={locale} nav={c.nav}>
      <section className="bg-gradient-to-b from-canvas to-[var(--cg-dusk)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-[1.3fr_1fr] md:pb-20 md:pt-16">
          <div>
            <StatusBadge status={app.status} label={t.status[app.status]} className="text-ink" />
            <h1 className="mt-5 text-balance font-display text-5xl font-extrabold leading-none tracking-tight text-ink lg:text-7xl">{app.tagline[locale]}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/90">{app.summary[locale]}</p>
            <a href="#lista" className="mt-8 inline-flex min-h-12 items-center rounded-2xl border-b-4 border-[var(--cg-plum)] bg-[var(--cg-pink)] px-7 py-3 text-lg font-bold text-[var(--cg-plum)] hover:opacity-90">
              {t.forms.joinWaitlist}
            </a>
            <div className="mt-6"><StoreButtons stores={app.stores} t={t.common} size="sm" showPending /></div>
          </div>
          <Phone src={`${IMG}/play-${locale}.webp`} alt={c.playAlt} priority />
        </div>
      </section>

      <section id="dulces" className="scroll-mt-20 bg-band">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-balance font-display text-4xl font-extrabold text-ink md:text-5xl">{c.chainTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{c.chainLead}</p>
          <ol className="mt-12 flex flex-wrap items-end justify-center gap-x-4 gap-y-8">
            {c.items.map((name, i) => (
              <li key={name} className="flex w-24 flex-col items-center gap-2 text-center text-sm font-semibold text-ink sm:w-36">
                <Image src={`${IMG}/items/${i}.webp`} alt="" width={320} height={320} sizes="9rem" className="h-auto" style={{ width: `${50 + i * 5}%` }} />
                {name}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="como-se-juega" className="scroll-mt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.3fr]">
          <Phone src={`${IMG}/combo-${locale}.webp`} alt={c.comboAlt} />
          <div>
            <h2 className="font-display text-4xl font-extrabold text-ink md:text-5xl">{c.howTitle}</h2>
            <ol className="mt-8 space-y-8">
              {c.how.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span aria-hidden="true" className="font-display text-4xl font-extrabold leading-none text-accent">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold leading-tight text-ink">{s.title}</h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="font-display text-4xl font-extrabold text-ink md:text-5xl">{c.extrasTitle}</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {c.extras.map((e) => (
              <div key={e.title}>
                <dt className="font-display text-2xl font-extrabold text-accent2">{e.title}</dt>
                <dd className="mt-2 max-w-md leading-relaxed text-muted">{e.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-3xl gap-16 px-4 py-20 sm:px-6">
          <div id="lista" className="scroll-mt-20">
            <h2 className="font-display text-4xl font-extrabold text-ink">{c.waitTitle}</h2>
            <p className="mt-3 text-muted">{c.waitBody}</p>
            <div className="mt-8"><WaitlistForm t={t.forms} locale={locale} connected={isFormsConnected()} app={app.slug} fallbackUrl={INSTAGRAM_URL} compact /></div>
          </div>
          <div id="faq" className="scroll-mt-20">
            <h2 className="font-display text-4xl font-extrabold text-ink">{t.common.faq}</h2>
            <div className="mt-5"><FaqList items={readyFaq(app.support.faq[locale])} /></div>
          </div>
        </div>
      </section>
    </AppChrome>
  );
}
