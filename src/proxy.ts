import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, localizePath, parsePath, type Locale } from "@/i18n/config";

function browserLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) {
    if (lang === "es" || lang === "en") return lang;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { locale, internal } = parsePath(pathname);
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;

  // "/es/..." is never shown: Spanish lives without a prefix.
  if (locale === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = localizePath(defaultLocale, internal);
    return NextResponse.redirect(url, 308);
  }

  // Pages that can't read params (not-found) get the language from this header.
  const headers = new Headers(request.headers);

  if (locale) {
    headers.set("x-locale", locale);
    // Opening an /en link is not a choice: only the language switch saves the cookie.
    return NextResponse.next({ request: { headers } });
  }

  // No prefix: Spanish, unless this visitor chose English or has an English browser.
  const preferred = isLocale(saved) ? saved : browserLocale(request);
  if (preferred !== defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = localizePath(preferred, internal);
    return NextResponse.redirect(url);
  }

  headers.set("x-locale", defaultLocale);
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${internal === "/" ? "" : internal}`;
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  // Skip Next internals, metadata images and any file with an extension.
  matcher: ["/((?!_next|api|.*opengraph-image|.*\\..*).*)"],
};
