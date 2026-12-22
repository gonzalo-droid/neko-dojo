// Server only: reads files from disk at build time.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DATA_BASE, splitOption, type CategorySlug, type MtcQuestion } from "./mtc";

const cache = new Map<CategorySlug, MtcQuestion[]>();

/** A category's question bank, read from the synced JSON at build time. */
export function loadQuestions(slug: CategorySlug): MtcQuestion[] {
  if (!cache.has(slug)) {
    const file = join(process.cwd(), "public", DATA_BASE, `${slug}.json`);
    cache.set(slug, (JSON.parse(readFileSync(file, "utf8")) as { questions: MtcQuestion[] }).questions);
  }
  return cache.get(slug)!;
}

/** Topics in the order they first appear in the bank. */
export function topicsOf(questions: MtcQuestion[]): string[] {
  return [...new Set(questions.map((q) => q.topic).filter((t): t is string => !!t))];
}

export type SignKind = "R" | "P" | "I";
export type RoadSign = { id: number; code: string; kind: SignKind; image: string; meaning: string };

/** Ids of bank questions (check them after sync:mtc) about a sign whose answer isn't its meaning (a comparison, "a warning sign") or repeats another. */
const NOT_A_MEANING = new Set([32, 114, 117, 119]);

/** Signs the A-I bank asks about, with the answer it marks as right as their meaning. In code order. */
export function loadSigns(): RoadSign[] {
  return loadQuestions("a-i")
    .flatMap((q) => {
      const m = /\b([RPI])\s*-\s*(\d+(?:-?\w+)*)/.exec(q.q);
      if (!m || q.images.length !== 1 || NOT_A_MEANING.has(q.id)) return [];
      const text = splitOption(q.options[q.answer]).text.replace(/^Que /, "").replace(/\.$/, "").replace("- ", "-");
      // The bank writes P-46-a, P-46b and P-17A; the signs themselves say P-46A.
      const code = `${m[1]}-${m[2].toUpperCase().replace(/-(?=[A-Z])/, "")}`;
      return [{ id: q.id, code, kind: m[1] as SignKind, image: q.images[0], meaning: text[0].toUpperCase() + text.slice(1) }];
    })
    .sort((a, b) => a.code.localeCompare(b.code, "es", { numeric: true }));
}
