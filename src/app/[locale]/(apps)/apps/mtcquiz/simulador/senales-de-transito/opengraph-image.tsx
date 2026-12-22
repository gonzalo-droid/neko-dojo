import { isLocale, locales } from "@/i18n/config";
import { getApp } from "@/content/apps";
import { loadSigns } from "@/lib/mtc-server";
import { ogImage, ogSize } from "@/lib/og";
import { searchContent } from "@/apps/mtcquiz/search-content";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Señales de tránsito del Perú";

/** Built ahead of time: the question bank is read from disk, which a server function may not have. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const p = getApp("mtcquiz").preview;
  const es = !isLocale(locale) || locale === "es";
  const n = loadSigns().length;
  return ogImage({
    title: searchContent[es ? "es" : "en"].signs.h1,
    subtitle: es ? `${n} señales del balotario del MTC, con su código.` : `${n} signs from the MTC question bank, with their codes.`,
    canvas: p.canvas,
    ink: p.ink,
    accent: p.accent,
    label: "MTCQuiz · Nekodojo",
  });
}
