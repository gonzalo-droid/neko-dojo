import type { Metadata } from "next";
import Link from "next/link";
import { localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getApp } from "@/content/apps";
import { IMG_BASE, MTC_BASE, SIGNS_PATH, practicePath } from "@/lib/mtc";
import { loadSigns, type SignKind } from "@/lib/mtc-server";
import { searchContent } from "@/apps/mtcquiz/search-content";
import { simulatorContent } from "@/apps/mtcquiz/simulator-content";
import { AppCta, SimulatorNotice, simulatorFooter, simulatorNav } from "@/apps/mtcquiz/simulator/parts";
import AppChrome from "@/components/app/AppChrome";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import FaqList from "@/components/shared/FaqList";
import JsonLd from "@/components/shared/JsonLd";

const app = getApp("mtcquiz");
const KINDS: SignKind[] = ["R", "P", "I"];

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  const c = searchContent[locale].signs;
  return pageMetadata({ locale, path: SIGNS_PATH, title: c.title, description: c.description(loadSigns().length), siteName: "MTCQuiz" });
}

export default async function SignsPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const c = searchContent[locale].signs;
  const signs = loadSigns();
  const h2 = "font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl";
  const start = (
    <Link href={`${localizePath(locale, `${MTC_BASE}/examen`)}?cat=a-i&modo=exam`} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-accent px-6 text-lg font-bold text-on-accent hover:opacity-90 sm:w-auto">
      {c.start}
    </Link>
  );

  return (
    <AppChrome app={app} locale={locale} nav={simulatorNav(locale)} footer={simulatorFooter(locale)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        <Breadcrumbs
          locale={locale}
          label={t.breadcrumbs.label}
          crumbs={[
            { name: app.name, path: "/apps/mtcquiz" },
            { name: simulatorContent[locale].breadcrumb.simulator, path: MTC_BASE },
            { name: c.crumb, path: SIGNS_PATH },
          ]}
        />
        <h1 className="mt-8 max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl">{c.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{c.lead(signs.length)}</p>
        <div className="mt-6">{start}</div>
        <nav aria-label={c.jump} className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {KINDS.map((k) => (
              <li key={k}>
                <a href={`#${k}`} className="inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-3 text-sm font-semibold text-ink hover:border-accent">
                  {c.kinds[k].tab}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {KINDS.map((k) => {
          const list = signs.filter((s) => s.kind === k);
          return (
            <section key={k} id={k} aria-labelledby={`${k}-title`} className="mt-14 scroll-mt-20">
              <h2 id={`${k}-title`} className={h2}>{c.kinds[k].title}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{c.kinds[k].body}</p>
              <p className="mt-1 text-sm text-muted">{c.count(list.length)}</p>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {list.map((s) => (
                  <li key={s.id} className="flex flex-col rounded-2xl bg-surface p-4 ring-1 ring-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${IMG_BASE}/${s.image}`} alt={c.alt(s.code, s.meaning)} loading="lazy" className="h-28 w-full object-contain sm:h-32" />
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{s.code}</h3>
                    <p lang="es" className="mt-1 text-sm leading-snug text-muted">{s.meaning}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <p className="mt-8 text-sm text-muted">{c.note}</p>
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          {start}
          <Link href={localizePath(locale, practicePath("b-iib"))} className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
            {searchContent[locale].practice.pages["b-iib"].crumb}
          </Link>
        </div>

        <div className="mt-12">
          <AppCta locale={locale} />
        </div>

        <section aria-labelledby="faq" className="mt-14 max-w-3xl">
          <h2 id="faq" className={h2}>{c.faqTitle}</h2>
          <div className="mt-6">
            <FaqList items={c.faq} />
          </div>
        </section>
        <div className="mt-12">
          <SimulatorNotice locale={locale} />
        </div>
      </div>
    </AppChrome>
  );
}
