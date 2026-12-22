"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { localizePath, type Locale } from "@/i18n/config";
import { MTC_BASE, MTC_EXAM, getCategory, parseChallenge } from "@/lib/mtc";
import { simulatorContent } from "../simulator-content";

/** Shown only when the visitor arrives from a shared result (?cat=&reto=). */
export default function ChallengeBanner({ locale }: { locale: Locale }) {
  const challenge = parseChallenge(useSearchParams());
  if (!challenge) return null;
  const { cat, correct, total } = challenge;
  const c = simulatorContent[locale].challenge;
  const mode = total === MTC_EXAM.questions ? "modo=exam" : `modo=custom&n=${total}`;
  return (
    <section aria-labelledby="challenge-title" className="border-b border-line bg-accent/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 id="challenge-title" className="font-display text-xl font-bold text-ink sm:text-2xl">{c.title(correct, total, getCategory(cat)!.code)}</h2>
          <p className="mt-1 text-sm text-ink">{correct === total ? c.match : c.beat}</p>
        </div>
        <Link href={`${localizePath(locale, `${MTC_BASE}/examen`)}?cat=${cat}&${mode}`} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-accent px-6 font-bold text-on-accent hover:opacity-90">
          {c.start}
        </Link>
      </div>
    </section>
  );
}
