import Link from "next/link";
import type { Metadata } from "next";
import { localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { apps, formatDate, legalUpdated } from "@/content/apps";
import AppIcon from "@/components/shared/AppIcon";
import { ConsentReopen } from "@/components/shared/Consent";
import { CONTACT_EMAIL } from "@/content/site";
import { isFormsConnected } from "@/lib/forms/provider";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  return pageMetadata({ locale, path: "/legal", title: t.meta.legalTitle, description: t.legal.description });
}

function State({ live, label }: { live: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${live ? "bg-ok" : "bg-warn"}`} />
      <span className={live ? "text-ok" : "text-warn"}>{label}</span>
    </span>
  );
}

export default async function LegalCenter({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const cell = "inline-flex min-h-11 items-center rounded-md border border-line px-3 text-sm hover:border-accent";

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
      <h1 className="font-display text-5xl font-bold tracking-tight md:text-6xl">{t.legal.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.legal.lead}</p>

      <section aria-labelledby="states" className="mt-10 rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
        <h2 id="states" className="font-display text-lg font-bold">{t.legal.statesTitle}</h2>
        <dl className="mt-3 space-y-2 text-sm text-muted">
          <div className="flex flex-wrap gap-2"><dt><State live label={t.legal.live} /></dt><dd>{t.legal.liveExplain}</dd></div>
          <div className="flex flex-wrap gap-2"><dt><State live={false} label={t.legal.draft} /></dt><dd>{t.legal.draftExplain}</dd></div>
        </dl>
      </section>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
              <th scope="col" className="py-3 pr-4 font-semibold">{t.legal.colApp}</th>
              <th scope="col" className="py-3 pr-4 font-semibold">{t.common.privacy}</th>
              <th scope="col" className="py-3 pr-4 font-semibold">{t.common.terms}</th>
              <th scope="col" className="py-3 font-semibold">{t.legal.colData}</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((app) => {
              const live = app.legal.mode === "live";
              const label = live ? t.legal.live : t.legal.draft;
              return (
                <tr key={app.slug} className="border-b border-line align-middle">
                  <th scope="row" className="py-5 pr-4 font-normal">
                    <Link href={localizePath(locale, `/apps/${app.slug}`)} className="flex items-center gap-3 font-semibold hover:text-accent">
                      <AppIcon app={app} size={36} />
                      {app.name}
                    </Link>
                    {app.legal.mode === "live" && (
                      <p className="mt-1 pl-12 text-xs text-muted">{t.common.updated}: {formatDate(legalUpdated(app.legal), locale)}</p>
                    )}
                  </th>
                  <td className="py-5 pr-4">
                    <Link href={localizePath(locale, `/apps/${app.slug}/privacy`)} className={`${cell} gap-2`}>
                      {t.common.privacy} <State live={live} label={label} />
                    </Link>
                  </td>
                  <td className="py-5 pr-4">
                    <Link href={localizePath(locale, `/apps/${app.slug}/terms`)} className={`${cell} gap-2`}>
                      {t.common.terms} <State live={live} label={label} />
                    </Link>
                  </td>
                  <td className="py-5">
                    <Link href={`${localizePath(locale, `/apps/${app.slug}/support`)}#delete-data`} className={cell}>
                      {t.legal.deleteData}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <section id="cookies" aria-labelledby="cookies-title" className="mt-16 scroll-mt-24 max-w-3xl">
        <h2 id="cookies-title" className="font-display text-2xl font-bold tracking-tight">{t.legal.cookiesTitle}</h2>
        <p className="mt-3 leading-relaxed text-muted">{t.legal.cookiesBody}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ConsentReopen label={t.legal.cookiesChange} className={`${cell} font-semibold`} />
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:text-accent">
            {t.legal.cookiesPolicy}
          </a>
        </div>
      </section>

      {isFormsConnected() && (
        <section id="forms" aria-labelledby="forms-title" className="mt-16 scroll-mt-24 max-w-3xl">
          <h2 id="forms-title" className="font-display text-2xl font-bold tracking-tight">{t.legal.formsTitle}</h2>
          <p className="mt-3 leading-relaxed text-muted">{t.legal.formsBody}</p>
          <p className="mt-3 leading-relaxed text-muted">
            {t.legal.formsDelete}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4 hover:text-accent">{CONTACT_EMAIL}</a>.
          </p>
        </section>
      )}
    </div>
  );
}
