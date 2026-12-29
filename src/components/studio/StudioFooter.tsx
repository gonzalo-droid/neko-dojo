import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { apps } from "@/content/apps";
import { COBAYATECH_URL, CONTACT_EMAIL, INSTAGRAM_URL, TIKTOK_URL } from "@/content/site";
import AppIcon from "@/components/shared/AppIcon";
import LanguageSwitch from "@/components/shared/LanguageSwitch";

const link = "inline-flex min-h-11 items-center gap-2.5 hover:text-ink hover:underline underline-offset-4";
const heading = "font-semibold text-ink";

/** The studio's sign-off: its own indigo block (.studio-footer) in both themes, closed by the name in large type. */
export default function StudioFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const available = apps.filter((a) => a.status === "available");
  const upcoming = apps.filter((a) => a.status !== "available");
  const tools = apps.flatMap((a) => (a.webTool ? [a.webTool] : []));
  const to = (path: string) => localizePath(locale, path);
  return (
    <footer className="studio-footer bg-canvas text-sm text-muted">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6">
        <nav aria-label={t.a11y.footerNav} className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-[1.3fr_1.5fr_1fr_1fr] md:gap-x-8">
          <div className="max-md:col-span-2">
            <p className={heading}>{t.home.available}</p>
            <ul className="mt-1 max-md:grid max-md:grid-cols-2 max-md:gap-x-4">
              {available.map((app) => (
                <li key={app.slug}>
                  <Link href={to(`/apps/${app.slug}`)} className={`${link} font-medium text-ink`}>
                    <AppIcon app={app} size={26} />
                    {app.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={`mt-4 ${heading}`}>{t.footer.freeTool}</p>
            <ul>
              {tools.map((tool) => (
                <li key={tool.path}><Link href={to(tool.path)} className={link}>{tool.label[locale]}</Link></li>
              ))}
            </ul>
          </div>
          <div className="max-md:col-span-2">
            <p className={heading}>{t.home.upcoming}</p>
            <ul className="mt-1 grid grid-cols-2 gap-x-4">
              {upcoming.map((app) => (
                <li key={app.slug}><Link href={to(`/apps/${app.slug}`)} className={link}>{app.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={heading}>{t.nav.studio}</p>
            <ul className="mt-1">
              <li><Link href={to("/studio")} className={link}>{t.footer.theStudio}</Link></li>
              <li><Link href={to("/about")} className={link}>{t.nav.about}</Link></li>
              <li><Link href={to("/blog")} className={link}>{t.nav.blog}</Link></li>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a></li>
              <li><a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className={link}>TikTok</a></li>
            </ul>
          </div>
          <div>
            <p className={heading}>{t.footer.help}</p>
            <ul className="mt-1">
              <li><Link href={to("/support")} className={link}>{t.nav.support}</Link></li>
              <li><Link href={to("/legal")} className={link}>{t.legal.title}</Link></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`} className={link}>{t.footer.email}</a></li>
              <li><Link href={`${to("/legal")}#cookies`} className={link}>{t.footer.cookies}</Link></li>
            </ul>
          </div>
        </nav>
        {/* Sized by its own width, so the name always spans the footer. */}
        <div aria-hidden="true" className="mt-8 select-none text-ink md:mt-12 [container-type:inline-size]">
          <p className="-ml-[0.04em] pb-[0.2em] font-display text-[23cqw] font-bold leading-[0.85] tracking-[-0.04em]">Nekodojo</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 border-t border-line pt-3 text-xs text-muted">
          <p className="mr-auto py-2">© {new Date().getFullYear()} Nekodojo. {t.footer.rights}</p>
          <LanguageSwitch
            locale={locale}
            label={t.languageSwitch.label}
            hint={t.languageSwitch.hint}
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink"
          />
          <p>
            {t.footer.builtBy}{" "}
            <a href={COBAYATECH_URL} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4">CobayaTech</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
