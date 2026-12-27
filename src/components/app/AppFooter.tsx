import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { AppEntry, StoreLink } from "@/content/apps";
import { COBAYATECH_URL } from "@/content/site";
import AppIcon from "@/components/shared/AppIcon";
import CatMark from "@/components/shared/CatMark";
import StoreButtons from "./StoreButtons";

export type FooterLinks = {
  /** Heading of the page links. Defaults to "Explore". */
  title?: string;
  links: { href: string; label: string }[];
  /** The app's store links with campaign tags, when the page has its own. */
  stores?: StoreLink[];
};

const link = "inline-flex min-h-11 items-center text-muted hover:text-accent";

/**
 * Footer of every app page, in the app's own identity: download (or waitlist) first, then links.
 * short: only help links and credits, for pages where the visitor should not be distracted.
 */
export default function AppFooter({ app, locale, title, links, stores = app.stores, short = false }: FooterLinks & { app: AppEntry; locale: Locale; short?: boolean }) {
  const t = getDictionary(locale);
  const base = `/apps/${app.slug}`;
  const published = app.status === "available";
  const groups = [
    // The waitlist already has its own button above.
    { title: title ?? t.footer.explore, links: short ? [] : links.filter((l) => l.href !== "#lista") },
    {
      title: t.footer.help,
      links: [
        { href: localizePath(locale, `${base}/support`), label: t.common.support },
        { href: localizePath(locale, `${base}/privacy`), label: t.common.privacy },
        { href: localizePath(locale, `${base}/terms`), label: t.common.terms },
      ],
    },
  ].filter((g) => g.links.length > 0);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 pb-6 text-sm sm:px-6">
        {!short && (
          <div className="flex flex-col gap-5 border-b border-line py-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <AppIcon app={app} size={60} className="shrink-0" />
              <div>
                <p className="font-display text-xl font-bold text-ink">{app.name}</p>
                <p className="max-w-md text-muted">{app.tagline[locale]}</p>
                {!published && <p className="mt-1 font-semibold text-ink">{t.status[app.status]}</p>}
              </div>
            </div>
            <div className="shrink-0">
              {published ? (
                <StoreButtons stores={stores} t={t.common} size="sm" />
              ) : (
                <Link href={`${localizePath(locale, base)}#lista`} className="inline-flex min-h-12 items-center rounded-xl bg-accent px-5 font-semibold text-on-accent transition-opacity hover:opacity-90">
                  {t.forms.joinWaitlist}
                </Link>
              )}
            </div>
          </div>
        )}
        <nav aria-label={t.a11y.footerNav} className={short ? "py-3" : "grid grid-cols-2 gap-x-4 py-5 md:flex md:justify-between md:gap-x-10 md:py-3"}>
          {groups.map((g) => (
            <div key={g.title}>
              <p className={short ? "sr-only" : "font-semibold text-ink md:sr-only"}>{g.title}</p>
              <ul className={short ? "flex flex-wrap gap-x-6" : "md:flex md:flex-wrap md:gap-x-6"}>
                {g.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-x-6 border-t border-line pt-3 sm:justify-between">
          <Link href={localizePath(locale)} className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink">
            <CatMark className="h-4 w-4" />
            {t.common.madeBy}
          </Link>
          <span className="text-muted">
            {t.common.collab}{" "}
            <a href={COBAYATECH_URL} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4 hover:text-accent">CobayaTech</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
