import Link from "next/link";
import type { Metadata } from "next";
import { localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { apps } from "@/content/apps";
import { tagline } from "@/content/site";
import FeaturedAppCard from "@/components/studio/FeaturedAppCard";
import AppIcon from "@/components/shared/AppIcon";
import AppMorph from "@/components/shared/AppMorph";
import StatusBadge from "@/components/shared/StatusBadge";
import BlockLoop from "@/components/studio/BlockLoop";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  return pageMetadata({ locale, path: "/", title: t.meta.homeTitle, description: t.meta.homeDescription });
}

export default async function Home({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const [first, second] = tagline[locale].split(". ");
  const available = apps.filter((a) => a.status === "available");
  const upcoming = apps.filter((a) => a.status !== "available");

  return (
    <>
      <section className="tatami border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-4 px-4 pb-14 pt-6 sm:px-6 md:grid-cols-2 md:gap-12 md:pb-20 md:pt-20">
          {/* Phones: the art sits small above the headline. */}
          <div className="w-full max-w-[250px] md:order-2 md:max-w-[520px] md:justify-self-center">
            <BlockLoop label={t.home.heroArt} pauseLabel={t.home.pauseArt} playLabel={t.home.playArt} />
          </div>
          <div>
            <h1 className="rise font-display text-[clamp(2.75rem,9vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.035em] md:text-[clamp(3rem,5.4vw,4.75rem)]">
              <span className="block">{first}.</span>{" "}
              <span className="block text-muted">{second}</span>
            </h1>
            <div className="rise mt-8 flex flex-col gap-6" style={{ animationDelay: "120ms" }}>
              <p className="max-w-md text-lg leading-relaxed text-muted">{t.home.lead}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#apps"
                  className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent transition-opacity hover:opacity-90"
                >
                  {t.home.explore}
                </a>
                <Link
                  href={localizePath(locale, "/studio")}
                  className="inline-flex min-h-11 items-center rounded-lg border border-line px-5 py-3 font-semibold text-ink transition-colors hover:border-accent"
                >
                  {t.home.aboutLink}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="apps" className="scroll-mt-20 bg-band" aria-labelledby="available-title">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <h2 id="available-title" className="font-display text-3xl font-bold tracking-tight md:text-4xl">{t.home.available}</h2>
          {/* An odd last card takes the full row, so the grid has no hole. */}
          <ul className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {available.map((app) => (
              <li key={app.slug} id={app.slug} className="scroll-mt-32 md:scroll-mt-24 lg:last:odd:col-span-2">
                <FeaturedAppCard app={app} locale={locale} t={t} />
              </li>
            ))}
          </ul>

          <div className="mt-16 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{t.home.upcoming}</h2>
            <p className="max-w-md text-sm text-muted">{t.home.upcomingBody}</p>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {upcoming.map((app) => (
              <li key={app.slug} id={app.slug} className="scroll-mt-32 md:scroll-mt-24">
                <AppMorph slug={app.slug} part="card">
                  <Link
                    href={`${localizePath(locale, `/apps/${app.slug}`)}${app.status === "testing" ? "" : "#lista"}`}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-[color-mix(in_srgb,var(--app-surface)_60%,var(--app-band))] p-4 transition-colors hover:border-accent sm:p-5"
                  >
                    <AppMorph slug={app.slug} part="icon">
                      <AppIcon app={app} size={48} />
                    </AppMorph>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink">{app.name}</span>
                      <span className="block text-sm text-muted sm:truncate">{app.tagline[locale]}</span>
                      <StatusBadge status={app.status} label={t.status[app.status]} className="mt-1.5 text-muted" />
                    </span>
                    {/* Phones: the whole card is the link, so the button gives its room to the tagline. */}
                    <span className="shrink-0 rounded-lg border border-line px-3 py-2 text-sm font-semibold text-accent transition-colors group-hover:border-accent max-sm:hidden">
                      {/* Apps in testing have no waitlist yet, so the button does not promise a notice. */}
                      {app.status === "testing" ? t.home.viewApp : t.home.notify}
                    </span>
                  </Link>
                </AppMorph>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-24">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">{t.home.aboutTitle}</h2>
          <div>
            <p className="text-lg leading-relaxed text-muted">{t.home.aboutBody}</p>
            <Link href={localizePath(locale, "/studio")} className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
              {t.home.aboutLink}
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
