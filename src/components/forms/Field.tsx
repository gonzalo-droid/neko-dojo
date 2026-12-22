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
export function Fallback({ text, href, linkLabel }: { text: string; href: string; linkLabel: string }) {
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
