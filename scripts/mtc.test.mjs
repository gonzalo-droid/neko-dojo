// npm run test:mtc: a shared result opens as the same challenge, and a tampered link opens as none.
import assert from "node:assert/strict";
import { test } from "node:test";
import { challengeQuery, parseChallenge } from "../src/lib/mtc.ts";

const parse = (query) => parseChallenge(new URLSearchParams(query));

test("a shared result round-trips", () => {
  assert.deepEqual(parse(challengeQuery("b-iib", 36, 40, "whatsapp")), { cat: "b-iib", correct: 36, total: 40 });
});

test("invalid challenges are ignored", () => {
  for (const q of ["", "cat=a-i", "cat=zzz&reto=36-40", "cat=a-i&reto=41-40", "cat=a-i&reto=1-4", "cat=a-i&reto=1-101", "cat=a-i&reto=<b>-40"]) {
    assert.equal(parse(q), null, q);
  }
});
