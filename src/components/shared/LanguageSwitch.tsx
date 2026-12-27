"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, localizePath, parsePath, type Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  /** Visible text of the link to the other language (e.g. "EN" or "English"). */
  label: string;
  /** What the link does, read after the visible text ("Ver esta página en inglés"). */
  hint: string;
  className?: string;
};

const codes: Record<Locale, string> = { es: "ES", en: "EN" };

/**
 * Segmented "ES EN", always in that order: the current language is filled, the other one
 * is a link to the same page in that language. With a longer label, only the link is shown.
 * Only a click here saves the language (proxy.ts otherwise follows the browser's).
 * A plain <a> on purpose: a full load updates <html lang> and avoids a cached redirect.
 */
export default function LanguageSwitch({ locale, label, hint, className = "" }: Props) {
  const pathname = usePathname();
  const target: Locale = locale === "es" ? "en" : "es";
  const { internal } = parsePath(pathname ?? "/");
  const short = label.length <= 3;
  const segment = "inline-flex h-9 min-w-7 items-center justify-center rounded sm:min-w-9";
  const link = (
    <a
      key={target}
      href={localizePath(target, internal)}
      hrefLang={target}
      lang={target}
      aria-label={`${label}: ${hint}`}
      title={hint}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
      }}
      className={short ? `${segment} text-muted transition-colors hover:text-ink hover:underline underline-offset-4` : className}
    >
      {label}
    </a>
  );
  if (!short) return link;
  return (
    <span className={`inline-flex shrink-0 items-center rounded-md border border-line p-0.5 text-xs font-semibold tracking-wide ${className}`}>
      {locales.map((l) =>
        l === target ? link : (
          <span key={l} aria-current="true" className={`${segment} bg-ink text-canvas`}>
            {codes[l]}
          </span>
        ),
      )}
    </span>
  );
}
