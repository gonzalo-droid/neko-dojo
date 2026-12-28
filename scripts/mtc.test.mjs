// npm run test:mtc: shared results open as the same challenge, and the simulator pages say only what their question banks hold.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";

// The site's modules import each other as "@/lib/x" or "./x", without extension; Node alone can't resolve those.
const SRC = new URL("../src/", import.meta.url).href;
registerHooks({
  resolve(name, context, next) {
    const alias = name.startsWith("@/");
    if (!alias && !(name.startsWith(".") && context.parentURL?.startsWith(SRC))) return next(name, context);
    const base = alias ? new URL(name.slice(2), SRC) : new URL(name, context.parentURL);
    const file = ["", ".ts", "/index.ts"].map((end) => `${base}${end}`).find((url) => /\.\w+$/.test(url) && existsSync(new URL(url)));
    return next(file ?? name, context);
  },
});
const { MTC_CATEGORIES, challengeQuery, parseChallenge, shortCode } = await import("../src/lib/mtc.ts");
const { loadQuestions, topicsOf } = await import("../src/lib/mtc-server.ts");
const { simulatorContent } = await import("../src/apps/mtcquiz/simulator-content.ts");
const { campaignStores, getApp } = await import("../src/content/apps.ts");
const { pageMetadata } = await import("../src/lib/metadata.ts");
const { default: sitemap } = await import("../src/app/sitemap.ts");

const parse = (query) => parseChallenge(new URLSearchParams(query));

test("a shared result round-trips", () => {
  assert.deepEqual(parse(challengeQuery("b-iib", 36, 40, "whatsapp")), { cat: "b-iib", correct: 36, total: 40 });
});

test("invalid challenges are ignored", () => {
  for (const q of ["", "cat=a-i", "cat=zzz&reto=36-40", "cat=a-i&reto=41-40", "cat=a-i&reto=1-4", "cat=a-i&reto=1-101", "cat=a-i&reto=<b>-40"]) {
    assert.equal(parse(q), null, q);
  }
});

test("license codes also read the way people type them", () => {
  assert.deepEqual(MTC_CATEGORIES.map((k) => shortCode(k.code)), ["A1", "A2A", "A2B", "A3A", "A3B", "A3C", "B2A", "B2B", "B2C"]);
});

test("no bank offers the same topic twice in its filter", () => {
  for (const { slug } of MTC_CATEGORIES) {
    const topics = topicsOf(loadQuestions(slug)).map((name) => name.replace(/\s+/g, " "));
    assert.equal(new Set(topics).size, topics.length, slug);
  }
});

test("a bank promises the legal basis only if its questions carry it", () => {
  for (const cat of MTC_CATEGORIES) {
    const questions = loadQuestions(cat.slug);
    const carried = questions.filter((q) => q.basis).length / questions.length > 0.9;
    const { es, en } = simulatorContent;
    assert.equal(/fundamento/.test(es.meta.bankDescription(cat, questions.length)), carried, `es ${cat.slug}`);
    assert.equal(/legal basis/.test(en.meta.bankDescription(cat, questions.length)), carried, `en ${cat.slug}`);
  }
});

test("the motorcycle banks date from 2020, so their titles never claim to be this year's", () => {
  for (const cat of MTC_CATEGORIES) {
    assert.equal(/20\d\d/.test(simulatorContent.es.meta.bankTitle(cat, 200)), cat.licenseClass === "A", cat.slug);
  }
});

const BANKS = "/apps/mtcquiz/simulador/balotario";

test("an English bank names the Spanish page as its original", () => {
  const alternates = (locale, path) => pageMetadata({ locale, path, title: "t", description: "d" }).alternates;
  for (const locale of ["es", "en"]) {
    assert.deepEqual(alternates(locale, `${BANKS}/b-iib`), { canonical: `${BANKS}/b-iib`, languages: undefined }, locale);
  }
  // The list of banks is translated: each language keeps its own page.
  assert.equal(alternates("en", BANKS).canonical, `/en${BANKS}`);
  assert.equal(alternates("en", BANKS).languages.es, BANKS);
});

test("the sitemap lists each bank once, in Spanish, and the list of banks in both languages", () => {
  const paths = sitemap().map((entry) => new URL(entry.url).pathname).filter((path) => path.includes(BANKS));
  assert.deepEqual(paths.filter((path) => path.startsWith("/en/")), [`/en${BANKS}`]);
  assert.equal(paths.filter((path) => !path.startsWith("/en/")).length, 10);
});

test("only the Google Play link carries the campaign", () => {
  const [play, ios] = campaignStores(getApp("mtcquiz"), "landing_mtcquiz").map((store) => new URL(store.url));
  assert.equal(play.searchParams.get("id"), "com.gondroid.mtcquiz");
  assert.equal(play.searchParams.get("referrer"), "utm_source=nekodojo&utm_medium=web&utm_campaign=landing_mtcquiz");
  assert.equal(ios.hostname, "apps.apple.com");
  assert.equal(ios.search, "");
});
