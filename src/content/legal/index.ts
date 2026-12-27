import type { Locale } from "@/i18n/config";
import type { AppSlug } from "@/content/apps";
import { animequoteLegal } from "./animequote";
import { apruebasucamecLegal } from "./apruebasucamec";
import { bestidLegal } from "./bestid";
import { cozygiftdropLegal } from "./cozygiftdrop";
import { draftDoc } from "./drafts";
import { goalsLegal } from "./goals";
import { mtcquizLegal } from "./mtcquiz";
import { peruxhunterLegal } from "./peruxhunter";
import { rendiLegal } from "./rendi";
import { subtrackLegal } from "./subtrack";
import type { LegalDoc } from "./types";

export type { LegalDoc, Block } from "./types";

export function getLegalDoc(slug: AppSlug, kind: "privacy" | "terms", locale: Locale): LegalDoc {
  if (slug === "animequote") return animequoteLegal[kind][locale];
  if (slug === "mtcquiz") return mtcquizLegal[kind][locale];
  if (slug === "apruebasucamec") return apruebasucamecLegal[kind][locale];
  if (slug === "peruxhunter") return peruxhunterLegal[kind][locale];
  if (slug === "subtrack") return subtrackLegal[kind][locale];
  if (slug === "cozygiftdrop") return cozygiftdropLegal[kind][locale];
  if (slug === "bestid") return bestidLegal[kind][locale];
  if (slug === "rendi") return rendiLegal[kind][locale];
  if (slug === "goals") return goalsLegal[kind][locale];
  return draftDoc(slug, kind, locale);
}
