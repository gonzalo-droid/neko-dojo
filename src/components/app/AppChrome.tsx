import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { AppEntry } from "@/content/apps";
import AppIcon from "@/components/shared/AppIcon";
import LanguageSwitch from "@/components/shared/LanguageSwitch";
import BackToStudio from "@/components/shared/BackToStudio";
import AppFooter, { type FooterLinks } from "./AppFooter";

type Props = {
  app: AppEntry;
  locale: Locale;
  children: React.ReactNode;
  /** In-page links for the landing (e.g. #features). */
  nav?: { href: string; label: string }[];
  /** Extra element on the right of the bar (theme toggle, CTA). */
  actions?: React.ReactNode;
  /** Footer links when they differ from nav, or "short" to leave out the download and page links. */
  footer?: FooterLinks | "short";
};

/** Minimal bar and footer in the app's own identity, with a quiet link back to the studio. */
export default function AppChrome({ app, locale, children, nav = [], actions, footer }: Props) {
  const t = getDictionary(locale);
  const base = `/apps/${app.slug}`;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
          <BackToStudio href={localizePath(locale)} label={t.common.backToStudio} hint={t.common.allApps} />
          <Link href={localizePath(locale, base)} className="flex min-w-0 items-center gap-2.5 font-display text-lg font-bold text-ink">
            <AppIcon app={app} size={32} />
            {app.name}
          </Link>
          {nav.length > 0 && (
            <nav aria-label={t.a11y.mainNav} className="ml-4 hidden md:block">
              <ul className="flex gap-6 text-sm">
                {nav.map((n) => (
                  <li key={n.href}><a href={n.href} className="text-muted hover:text-accent">{n.label}</a></li>
                ))}
              </ul>
            </nav>
          )}
          <div className="ml-auto flex items-center gap-2">
            {actions}
            <LanguageSwitch
              locale={locale}
              label={t.languageSwitch.short}
              hint={t.languageSwitch.hint}
              className="rounded-md border border-line px-1 py-0.5 text-xs font-semibold text-muted hover:border-accent"
            />
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <AppFooter app={app} locale={locale} links={nav} {...(footer === "short" ? { short: true } : footer)} />
    </>
  );
}
