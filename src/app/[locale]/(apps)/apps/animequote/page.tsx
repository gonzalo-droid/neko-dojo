import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getApp } from "@/content/apps";
import { ANIMEQUOTE_INSTAGRAM_URL, CONTACT_EMAIL, SITE_URL } from "@/content/site";
import { localizePath } from "@/i18n/config";
import { AppScreen } from "@/components/shared/AppMorph";
import { aqContent } from "@/apps/animequote/content";
import Header from "@/apps/animequote/components/Header";
import Hero from "@/apps/animequote/components/Hero";
import AppShowcase from "@/apps/animequote/components/AppShowcase";
import FAQ from "@/apps/animequote/components/FAQ";
import Download from "@/apps/animequote/components/Download";
import AppFooter from "@/components/app/AppFooter";
import StickyDownloadBar from "@/apps/animequote/components/StickyDownloadBar";

const app = getApp("animequote");
const playUrl = app.stores.find((s) => s.store === "google-play")!.url!;
const appStoreUrl = app.stores.find((s) => s.store === "app-store")!.url!;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  const c = aqContent[locale];
  return pageMetadata({
    locale,
    path: "/apps/animequote",
    title: c.meta.title,
    description: c.meta.description,
    siteName: "AnimeQuote",
  });
}

export default async function AnimeQuotePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const c = aqContent[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "AnimeQuote",
    alternateName: ["Quote Anime", "QuoteAnime"],
    operatingSystem: "ANDROID, IOS",
    applicationCategory: "LifestyleApplication",
    url: `${SITE_URL}${localizePath(locale, "/apps/animequote")}`,
    downloadUrl: playUrl,
    sameAs: [appStoreUrl, ANIMEQUOTE_INSTAGRAM_URL],
    publisher: { "@type": "Organization", name: "Nekodojo" },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: c.meta.description,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <AppScreen slug={app.slug} bg="bg-canvas" />
      <Header c={c} locale={locale} studioLabel={t.common.backToStudio} allAppsLabel={t.common.allApps} mainNavLabel={t.a11y.mainNav} lang={t.languageSwitch} />
      <main id="main">
        <Hero c={c} playUrl={playUrl} appStoreUrl={appStoreUrl} />
        <AppShowcase c={c.showcase} />
        <FAQ c={c.faq} email={CONTACT_EMAIL} />
        <Download c={c} playUrl={playUrl} appStoreUrl={appStoreUrl} instagramUrl={ANIMEQUOTE_INSTAGRAM_URL} />
      </main>
      {/* Room for StickyDownloadBar, which covers the end of the page on phones. */}
      <div className="max-sm:pb-20">
        <AppFooter app={app} locale={locale} links={c.nav.filter((l) => l.href !== "#download")} />
      </div>
      <StickyDownloadBar c={c.sticky} playUrl={playUrl} appStoreUrl={appStoreUrl} labels={c.badges} />
    </>
  );
}
