import type { Metadata } from "next";
import { defaultLocale, locales, localizePath, ogLocale, type Locale } from "@/i18n/config";
import { apps } from "@/content/apps";
import { tagline } from "@/content/site";

/**
 * Spanish pages whose original lives on another site (copied legal documents, e.g. MTCQuiz).
 * Their Spanish version points canonical there, so it stays out of the sitemap and hreflang.
 */
export function externalOriginal(path: string): string | undefined {
  const m = path.match(/^\/apps\/([^/]+)\/(privacy|terms)$/);
  const app = m ? apps.find((a) => a.slug === m[1]) : undefined;
  return m && app?.legal.mode === "live" ? app.legal.publishedAt?.[m[2] as "privacy" | "terms"] : undefined;
}

/** Studio pages share a static file (scripts/og-studio.mjs); apps keep the opengraph-image file next to each page. */
const studioImage = (locale: Locale) => ({ url: `/og/nekodojo-${locale}-v1.jpg`, width: 1200, height: 630, alt: `Nekodojo — ${tagline[locale]}`, type: "image/jpeg" });

type Options = {
  locale: Locale;
  /** Internal path, e.g. "/studio" or "/apps/goals/privacy" */
  path: string;
  title: string;
  description: string;
  siteName?: string;
  noindex?: boolean;
  /** Share image (path or URL). Without it: the studio image, or the opengraph-image file next to the page in apps. */
  image?: { url: string; alt: string };
};

export function pageMetadata({ locale, path, title, description, siteName, noindex, image }: Options): Metadata {
  const share = image ?? (path.startsWith("/apps/") ? undefined : studioImage(locale));
  const original = externalOriginal(path);
  // No hreflang when the Spanish version is not canonical here: it would point at a non-canonical page.
  const languages: Record<string, string> | undefined = original
    ? undefined
    : { ...Object.fromEntries(locales.map((l) => [l, localizePath(l, path)])), "x-default": localizePath(defaultLocale, path) };

  return {
    title,
    description,
    alternates: { canonical: (locale === "es" && original) || localizePath(locale, path), languages },
    openGraph: {
      title,
      description,
      url: localizePath(locale, path),
      siteName: siteName ?? "Nekodojo",
      locale: ogLocale[locale],
      type: "website",
      ...(share ? { images: [share] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(share ? { images: [share] } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
