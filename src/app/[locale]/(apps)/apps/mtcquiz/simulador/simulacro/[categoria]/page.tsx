import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localizePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { getApp } from "@/content/apps";
import { CAT_IMAGE, IMG_BASE, MTC_BASE, SIGNS_PATH, catImage, practicePath, splitOption } from "@/lib/mtc";
import { loadQuestions, topicsOf } from "@/lib/mtc-server";
import { MOTO_SOURCE, PRACTICE_PAGES, isPracticeSlug, searchContent } from "@/apps/mtcquiz/search-content";
import { simulatorContent } from "@/apps/mtcquiz/simulator-content";
import { AppCta, OldBankNotice, SimulatorNotice, WholeCodes, simulatorFooter, simulatorNav } from "@/apps/mtcquiz/simulator/parts";
import AppChrome from "@/components/app/AppChrome";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import FaqList from "@/components/shared/FaqList";
import JsonLd from "@/components/shared/JsonLd";

const app = getApp("mtcquiz");
type Params = { params: Promise<{ locale: string; categoria: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => Object.keys(PRACTICE_PAGES).map((categoria) => ({ locale, categoria })));
}

async function load(params: Params["params"]) {
  const { locale, categoria } = await params;
  if (!isLocale(locale) || !isPracticeSlug(categoria)) notFound();
  return { locale, slug: categoria, page: searchContent[locale].practice.pages[categoria] };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug, page } = await load(params);
  return pageMetadata({ locale, path: practicePath(slug), title: page.title, description: page.description, siteName: "MTCQuiz" });
}

export default async function PracticePage({ params }: Params) {
  const { locale, slug, page } = await load(params);
  const t = getDictionary(locale);
  const c = searchContent[locale].practice;
  const sim = simulatorContent[locale];
  const questions = loadQuestions(slug);
  const topics = topicsOf(questions).map((name) => ({ name, count: questions.filter((q) => q.topic === name).length })).sort((a, b) => b.count - a.count);
  // A sample missing after sync:mtc fails the build on purpose.
  const samples = PRACTICE_PAGES[slug].map((id) => questions.find((q) => q.id === id)!);
  const exam = `${localizePath(locale, `${MTC_BASE}/examen`)}?cat=${slug}`;
  const h2 = "font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl";
  const link = "inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4";

  return (
    <AppChrome app={app} locale={locale} nav={simulatorNav(locale)} footer={simulatorFooter(locale)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
        <Breadcrumbs
          locale={locale}
          label={t.breadcrumbs.label}
          crumbs={[
            { name: app.name, path: "/apps/mtcquiz" },
            { name: sim.breadcrumb.simulator, path: MTC_BASE },
            { name: page.crumb, path: practicePath(slug) },
          ]}
        />
        <div className="mt-8 grid items-center gap-6 sm:grid-cols-[1fr_16rem]">
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl"><WholeCodes text={page.h1} /></h1>
          <Image src={catImage(slug)} alt="" {...CAT_IMAGE} sizes="(min-width: 640px) 16rem, 50vw" priority className="order-first h-auto w-1/2 sm:order-none sm:w-full" />
        </div>
        <p className="mt-4 text-lg leading-relaxed text-muted">{page.lead}</p>
        {slug === "b-iib" && (
          <div className="mt-6">
            <OldBankNotice locale={locale} />
          </div>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={`${exam}&modo=exam`} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-6 text-lg font-bold text-on-accent hover:opacity-90">
            {c.start}
          </Link>
          <Link href={`${exam}&modo=practice&n=20`} className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-line bg-surface px-6 font-semibold text-ink hover:border-accent">
            {c.train}
          </Link>
        </div>

        <section aria-labelledby="inside" className="mt-14">
          <h2 id="inside" className={h2}>{c.insideTitle}</h2>
          <p className="mt-4 leading-relaxed text-muted">{page.about}</p>
          <p className="mt-3 leading-relaxed text-muted">{c.inside(questions.length, questions.filter((q) => q.images.length > 0).length)}</p>
          {slug === "b-iib" && (
            <>
              <h3 className="mt-6 font-semibold text-ink">{c.topicsLabel}</h3>
              <dl className="mt-3 divide-y divide-line rounded-2xl bg-surface px-5 ring-1 ring-line">
                {topics.map((k) => (
                  <div key={k.name} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-ink">{k.name}</dt>
                    <dd className="font-display font-bold tabular-nums text-accent">{k.count}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </section>

        <section aria-labelledby="samples" className="mt-14">
          <h2 id="samples" className={h2}>{c.samplesTitle}</h2>
          <p className="mt-2 text-muted">{c.samplesLead}</p>
          <ol className="mt-6 space-y-4">
            {samples.map((q) => (
              <li key={q.id} className="rounded-2xl bg-surface p-5 ring-1 ring-line">
                <h3 className="text-lg font-semibold leading-snug text-ink">{q.q}</h3>
                {q.images.map((f, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={f} src={`${IMG_BASE}/${f}`} alt={sim.exam.imageAlt(i + 1)} loading="lazy" className="mt-3 h-40 w-auto max-w-full rounded-lg border border-line bg-white object-contain p-2" />
                ))}
                <ul className="mt-3 space-y-1.5 text-muted">
                  {q.options.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
                <details className="mt-3">
                  <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-accent underline underline-offset-4">{c.show}</summary>
                  <p className="rounded-lg bg-ok/10 px-3 py-2 font-semibold text-ink">
                    {splitOption(q.options[q.answer]).letter}) {splitOption(q.options[q.answer]).text}
                  </p>
                  {q.basis && (
                    <p className="mt-2 text-sm text-muted">
                      <span className="font-semibold text-ink">{sim.exam.basis}:</span> {q.basis}
                    </p>
                  )}
                </details>
              </li>
            ))}
          </ol>
          <ul className="mt-6 space-y-1">
            <li><Link href={localizePath(locale, `${MTC_BASE}/balotario/${slug}`)} className={link}>{c.bank(questions.length)}</Link></li>
            <li><Link href={localizePath(locale, SIGNS_PATH)} className={link}>{c.signs}</Link></li>
            {slug === "a-i" ? (
              <li><Link href={localizePath(locale, `${MTC_BASE}/guia`)} className={link}>{c.guide}</Link></li>
            ) : (
              <li><a href={MOTO_SOURCE} target="_blank" rel="noopener" className={link}>{c.moto}</a></li>
            )}
          </ul>
        </section>

        <div className="mt-12">
          <AppCta locale={locale} />
        </div>

        <section aria-labelledby="faq" className="mt-14">
          <h2 id="faq" className={h2}>{c.faqTitle}</h2>
          <div className="mt-6">
            <FaqList items={page.faq} />
          </div>
        </section>

        <nav aria-label={sim.bank.otherCategories} className="mt-12">
          <ul className="flex flex-wrap gap-2">
            {Object.keys(PRACTICE_PAGES).filter(isPracticeSlug).filter((k) => k !== slug).map((k) => (
              <li key={k}>
                <Link href={localizePath(locale, practicePath(k))} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3 font-semibold text-ink hover:border-accent">
                  <Image src={catImage(k)} alt="" {...CAT_IMAGE} sizes="3rem" className="h-auto w-12" />
                  {searchContent[locale].practice.pages[k].crumb}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`${localizePath(locale, MTC_BASE)}#simulacro`} className="inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-3 font-semibold text-ink hover:border-accent">
                {sim.bank.otherCategories}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="mt-12">
          <SimulatorNotice locale={locale} />
        </div>
      </div>
    </AppChrome>
  );
}
