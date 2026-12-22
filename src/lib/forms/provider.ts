/**
 * Where form submissions go. Server-only: never import this from a client component.
 *
 * Without FORMS_PROVIDER every form runs in demo mode and nothing is sent or stored.
 * FORMS_PROVIDER=webhook + FORMS_WEBHOOK_URL posts to the Google Sheet script in
 * docs/forms-sheet. Any other webhook works if it answers {"ok":true} once it has saved.
 * Never put secrets in the code.
 */
export type Submission =
  | { kind: "waitlist"; email: string; app: string; locale: string }
  | { kind: "contact"; name: string; email: string; app: string; message: string; locale: string };

export function isFormsConnected(): boolean {
  return Boolean(process.env.FORMS_PROVIDER);
}

export async function deliver(submission: Submission): Promise<void> {
  switch (process.env.FORMS_PROVIDER) {
    case "webhook": {
      const url = process.env.FORMS_WEBHOOK_URL;
      if (!url) throw new Error("FORMS_WEBHOOK_URL is missing");
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...submission, receivedAt: new Date().toISOString() }),
      });
      // Apps Script answers 200 with an HTML page when it fails, so the status alone proves nothing.
      const saved = res.ok && (await res.json().catch(() => null))?.ok === true;
      if (!saved) throw new Error(`Webhook did not confirm the save (${res.status})`);
      return;
    }
    default:
      throw new Error(`Unknown FORMS_PROVIDER: ${process.env.FORMS_PROVIDER}`);
  }
}
