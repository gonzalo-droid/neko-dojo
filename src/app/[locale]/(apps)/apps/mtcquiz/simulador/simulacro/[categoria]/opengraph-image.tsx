import { isLocale, locales } from "@/i18n/config";
import { getApp } from "@/content/apps";
import { MTC_EXAM } from "@/lib/mtc";
import { ogImage, ogSize } from "@/lib/og";
import { PRACTICE_PAGES, isPracticeSlug, searchContent } from "@/apps/mtcquiz/search-content";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Simulacro de examen MTC";

export function generateStaticParams() {
  return locales.flatMap((locale) => Object.keys(PRACTICE_PAGES).map((categoria) => ({ locale, categoria })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; categoria: string }> }) {
  const { locale, categoria } = await params;
  const p = getApp("mtcquiz").preview;
  const es = !isLocale(locale) || locale === "es";
  const { questions: n, minutes: m, pass } = MTC_EXAM;
  return ogImage({
    title: searchContent[es ? "es" : "en"].practice.pages[isPracticeSlug(categoria) ? categoria : "a-i"].h1,
    subtitle: es ? `${n} preguntas · ${m} minutos · ${pass} para aprobar. Gratis y sin registro.` : `${n} questions · ${m} minutes · ${pass} to pass. Free, no sign-up.`,
    canvas: p.canvas,
    ink: p.ink,
    accent: p.accent,
    label: "MTCQuiz · Nekodojo",
  });
}
