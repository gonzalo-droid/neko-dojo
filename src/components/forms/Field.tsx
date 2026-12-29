import { localizePath, type Locale } from "@/i18n/config";

export const inputClass =
  "mt-1.5 block w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none aria-[invalid=true]:border-danger";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-danger" role="alert">
      {message}
    </p>
  );
}

/** Shown above a demo form: a way to reach the studio that works today. */
export function Fallback({ text, href, linkLabel, children }: { text: string; href: string; linkLabel: string; children?: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <p className="rounded-lg border border-line bg-surface px-3.5 py-3 text-sm text-ink">
      {text}{" "}
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="font-semibold text-accent underline underline-offset-4"
      >
        {linkLabel}
      </a>
      {children}
    </p>
  );
}

export function DemoNotice({ text }: { text: string }) {
  return (
    <p className="rounded-lg border border-dashed border-line bg-surface px-3.5 py-2.5 text-sm text-muted">
      {text}
    </p>
  );
}

/** Opens in a new tab so a half-filled form is not lost. */
export function PrivacyLink({ locale, label }: { locale: string; label: string }) {
  return (
    <a
      href={`${localizePath(locale as Locale, "/legal")}#forms`}
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-6 items-center text-sm text-muted underline underline-offset-4 hover:text-ink"
    >
      {label}
    </a>
  );
}

/** Replaces the form once it is saved. Takes focus so screen readers announce it and it stays in view. */
export function Sent({ title, detail, email, again, onAgain }: { title: string; detail: string; email?: string; again: string; onAgain: () => void }) {
  return (
    <div
      ref={(el) => el?.focus()}
      tabIndex={-1}
      role="status"
      className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 text-left outline-none sm:p-6"
    >
      <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <div className="min-w-0">
        <p className="font-display text-lg font-bold text-ink">{title}</p>
        <p className="mt-1 text-sm text-muted">
          {detail} {email && <strong className="wrap-anywhere font-semibold text-ink">{email}</strong>}
        </p>
        <button type="button" onClick={onAgain} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent">
          {again}
        </button>
      </div>
    </div>
  );
}
