// npm run test:forms: the site must never confirm a signup that the sheet did not save.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { deliver } from "../src/lib/forms/provider.ts";

const signup = { kind: "waitlist", email: "ana@example.com", app: "bestid", locale: "es" };

test("deliver only succeeds when the webhook confirms the save", async (t) => {
  process.env.FORMS_PROVIDER = "webhook";
  process.env.FORMS_WEBHOOK_URL = "https://example.test/exec";
  const answer = (body, status = 200) => t.mock.method(globalThis, "fetch", async () => new Response(body, { status }));

  answer('{"ok":true}');
  await deliver(signup);
  for (const [body, status] of [["<html>Error</html>", 200], ['{"ok":false}', 200], ["null", 200], ['{"ok":true}', 500]]) {
    answer(body, status);
    await assert.rejects(deliver(signup), `${status} ${body}`);
  }
});

test("Code.gs adds one row per app and email, never a formula, and emails contact messages", () => {
  const tabs = {};
  const mails = [];
  let mailFails = false;
  const sheet = (rows) => ({
    getLastRow: () => rows.length,
    // Like Sheets: a leading apostrophe marks text and is not part of the value.
    appendRow: (r) => rows.push(r.map((v) => (typeof v === "string" ? v.replace(/^'/, "") : v))),
    getDataRange: () => ({ getValues: () => rows }),
  });
  const ctx = vm.createContext({
    console: { error() {} },
    MailApp: {
      sendEmail(mail) {
        if (mailFails) throw new Error("quota");
        mails.push(mail);
      },
    },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    SpreadsheetApp: {
      flush() {},
      getActive: () => ({
        getSheetByName: (n) => tabs[n] && sheet(tabs[n]),
        insertSheet: (n) => {
          tabs[n] = [];
          return sheet(tabs[n]);
        },
      }),
    },
    ContentService: { MimeType: {}, createTextOutput: (s) => ({ setMimeType: () => s }) },
  });
  vm.runInContext(readFileSync(new URL("../docs/forms-sheet/Code.gs", import.meta.url), "utf8") + ";globalThis.cell = cell;", ctx);
  const post = (data) => {
    const out = JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(data) } }));
    return out.ok;
  };

  assert.equal(post(signup), true);
  assert.equal(post({ ...signup, email: "ANA@example.com" }), true); // repeated: confirmed, not duplicated
  assert.equal(post({ ...signup, app: "goals" }), true);
  assert.equal(post({ ...signup, email: "=x@example.com" }), true);
  assert.equal(post({ ...signup, email: "=x@example.com" }), true);
  assert.deepEqual(tabs["Lista de espera"].map((r) => `${r[1]} ${r[2]}`), [
    "App Correo",
    "bestid ana@example.com",
    "goals ana@example.com",
    "bestid =x@example.com",
  ]);
  assert.equal(ctx.cell('=IMPORTXML("x")'), `'=IMPORTXML("x")`);

  assert.equal(mails.length, 0); // the waitlist does not notify
  const message = { kind: "contact", name: "Ana", email: "a@b.co", app: "goals", message: "Hola, equipo", locale: "es" };
  assert.equal(post(message), true);
  assert.equal(tabs["Mensajes"].length, 2);
  assert.deepEqual([mails[0].to, mails[0].replyTo], ["nekodojo.apps@gmail.com", "a@b.co"]);
  mailFails = true;
  assert.equal(post(message), true); // saved, so it is confirmed even if the notice fails
  assert.equal(tabs["Mensajes"].length, 3);
  assert.equal(post({ kind: "constructor", email: "a@b.co" }), false);
});
