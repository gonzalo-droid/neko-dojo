import type { Metadata } from "next";
import { defaultLocale, locales, localizePath, ogLocale, type Locale } from "@/i18n/config";
import { apps } from "@/content/apps";
import { tagline } from "@/content/site";
import { MTC_BASE } from "@/lib/mtc";

/**
 * Spanish pages whose original lives on another site (copied legal documents, e.g. MTCQuiz).
 * Their Spanish version points canonical there, so it stays out of the sitemap and hreflang.
 */
export function externalOriginal(path: string): string | undefined {
  const m = path.match(/^\/apps\/([^/]+)\/(privacy|terms)$/);
  const app = m ? apps.find((a) => a.slug === m[1]) : undefined;
  return m && app?.legal.mode === "live" ? app.legal.publishedAt?.[m[2] as "privacy" | "terms"] : undefined;
}

/**
 * The MTC question banks are in Spanish on the English pages too, so Google takes those for copies.
 * They stay open for visitors, but their canonical is the Spanish page, and only that one is in the sitemap.
 */
export const isSpanishOnly = (path: string) => path.startsWith(`${MTC_BASE}/balotario/`);

/** Static share image (scripts/og-images.mjs) of the app the page belongs to, or the studio's. */
function shareImage(locale: Locale, path: string) {
  // These have an opengraph-image file, which an image set here would override. The exam has none.
  if (path.startsWith("/apps/mtcquiz/simulador") && !path.endsWith("/examen")) return undefined;
  const app = apps.find((a) => path === `/apps/${a.slug}` || path.startsWith(`/apps/${a.slug}/`));
  const { slug, name, tagline: line } = app ?? { slug: "nekodojo", name: "Nekodojo", tagline };
  return { url: `/og/${slug}-${locale}-v1.jpg`, width: 1200, height: 630, alt: `${name} — ${line[locale]}`, type: "image/jpeg" };
}

type Options = {
  locale: Locale;
  /** Internal path, e.g. "/studio" or "/apps/goals/privacy" */
  path: string;
  title: string;
  description: string;
  siteName?: string;
  noindex?: boolean;
  /** Share image (path or URL). Without it: shareImage(). */
  image?: { url: string; alt: string };
};

export function pageMetadata({ locale, path, title, description, siteName, noindex, image }: Options): Metadata {
  const share = image ?? shareImage(locale, path);
  const original = externalOriginal(path);
  const spanishOnly = isSpanishOnly(path);
  // No hreflang when one of the two versions is not canonical here: it would point at a non-canonical page.
  const languages: Record<string, string> | undefined = original || spanishOnly
    ? undefined
    : { ...Object.fromEntries(locales.map((l) => [l, localizePath(l, path)])), "x-default": localizePath(defaultLocale, path) };

  return {
    title,
    description,
    alternates: { canonical: (locale === "es" && original) || localizePath(spanishOnly ? "es" : locale, path), languages },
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
