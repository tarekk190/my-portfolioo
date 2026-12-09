import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import MediaFrame from "@/components/fieldtests/MediaFrame";
import Stamp, { testStamp } from "@/components/fieldtests/Stamp";
import CaseSheetBar from "@/components/fieldtests/CaseSheetBar";
import { enabledLocales, getContent, isEnabledLocale } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return enabledLocales.flatMap((lang) =>
    getContent(lang)
      .fieldTests.filter((t) => t.published)
      .map((t) => ({ lang, slug: t.slug })),
  );
}

const findTest = (lang: string, slug: string) => {
  if (!isEnabledLocale(lang)) return null;
  const c = getContent(lang);
  const published = c.fieldTests.filter((t) => t.published);
  const index = published.findIndex((t) => t.slug === slug);
  return index === -1 ? null : { c, published, index, test: published[index] };
};

export async function generateMetadata({ params }: PageProps<"/[lang]/field-tests/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const found = findTest(lang, slug);
  if (!found) return {};
  const { c, test } = found;
  const title = `${test.name} — Field test ${test.id} · ${c.identity.name}`;
  return {
    title,
    description: test.summary,
    alternates: { canonical: `/${lang}/field-tests/${slug}` },
    openGraph: {
      title,
      description: test.summary,
      url: `/${lang}/field-tests/${slug}`,
      ...(test.media.hero ? { images: [{ url: test.media.hero }] } : {}),
    },
  };
}

const isDev = process.env.NODE_ENV === "development";

export default async function FieldTestPage({ params }: PageProps<"/[lang]/field-tests/[slug]">) {
  const { lang, slug } = await params;
  const found = findTest(lang, slug);
  if (!found) notFound();
  const { c, published, index, test } = found;
  const L = c.fieldTestsSection.labels;
  const S = c.fieldTestsSection.caseSections;
  const sheet = c.fieldTestsSection.sheet;
  const cs = test.caseStudy;
  const pending = <p className="case-pending">{L.pending}</p>;

  // Each section renders only when it has real content (or as a "pending" marker in dev).
  const sections: { key: string; title: string; body: ReactNode | null }[] = [
    { key: "brief", title: S.brief, body: cs.problem ? <p className="case-lead">{cs.problem}</p> : null },
    {
      key: "role",
      title: S.role,
      body: test.role ? (
        <p className="case-text">
          <strong>{test.role}</strong>
          {test.client ? ` · ${L.client}: ${test.client}` : ""}
        </p>
      ) : null,
    },
    {
      key: "stack",
      title: S.stack,
      body: test.stack.length ? (
        <ul className="spec-list spec-list--daily">
          {test.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ) : null,
    },
    {
      key: "shipped",
      title: S.shipped,
      body: test.highlights.length ? (
        <ul className="case-list">
          {test.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      ) : null,
    },
    {
      key: "decisions",
      title: S.decisions,
      body: cs.decisions.length ? (
        <ol className="case-list case-list--numbered">
          {cs.decisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ol>
      ) : null,
    },
    {
      key: "incident",
      title: S.incident,
      body: cs.incident ? (
        <div className="incident">
          <p className="incident__id">
            {test.id} · {S.incident}
          </p>
          <ol className="incident__flow">
            <li>
              <span>{L.issue}</span>
              <b>{cs.incident.issue}</b>
            </li>
            <li>
              <span>{L.fix}</span>
              <b>{cs.incident.fix}</b>
            </li>
            <li data-resolved="">
              <span>{L.incidentStatus}</span>
              <b>{cs.incident.status}</b>
            </li>
          </ol>
        </div>
      ) : null,
      devOnly: true,
    },
    { key: "result", title: S.result, body: cs.result ? <p className="case-lead">{cs.result}</p> : null },
    {
      key: "screens",
      title: S.screens,
      // phone screens are all shown in the hero frame
      ...(test.media.device === "phone" ? { devOnly: true } : {}),
      body: test.media.gallery.length && test.media.device !== "phone" ? (
        <div className="case-gallery">
          {test.media.gallery.map((src, i) => (
            <MediaFrame
              key={src}
              frames={[src]}
              alt={`${test.name}: screen ${i + 2}`}
              caption={`${L.figure} ${sheet}.${index + 1}.${i + 2} — ${test.name}`}
              active
              pendingLabel={L.mediaPending}
              sizes="(min-width: 1360px) 960px, (min-width: 1024px) 70vw, 100vw"
            />
          ))}
        </div>
      ) : null,
    },
  ].filter((s) => s.body || (isDev && !("devOnly" in s)));

  const prev = published[index - 1];
  const next = published[index + 1];

  return (
    <main id="main" className="case">
      <CaseSheetBar title={`${test.id} · ${L.report}`} closeLabel={L.close} home={`/${lang}`} />
      <Link href={`/${lang}#field-tests`} className="case-back th-link">
        <span aria-hidden="true">←</span> {L.back}
      </Link>

      <header className="case-head">
        <div className="report__bar">
          <span>
            {test.id} · {L.report}
          </span>
          <span data-live={test.stamp === "PASSED" ? "" : undefined}>
            {L.status}: <b>{test.status}</b>
          </span>
        </div>
        <div className="case-head__grid">
          <div>
            <p className="report__cat">{test.category}</p>
            <h1 className="case-title">{test.name.replaceAll("-", "‑")}</h1>
            <p className="sheet-head__lead">{test.summary}</p>
          </div>
          <div className="case-head__side">
            <Stamp {...testStamp(test)} />
            <dl className="report__table">
              <div>
                <dt>{L.environment}</dt>
                <dd>{test.environment}</dd>
              </div>
              {test.client && (
                <div>
                  <dt>{L.client}</dt>
                  <dd>{test.client}</dd>
                </div>
              )}
              <div>
                <dt>{L.role}</dt>
                <dd>{test.role || "—"}</dd>
              </div>
              <div>
                <dt>{L.repo}</dt>
                <dd>
                  {test.repo ? (
                    <a href={test.repo} target="_blank" rel="noopener noreferrer" className="th-link">
                      GitHub ↗
                    </a>
                  ) : (
                    L.privateRepo
                  )}
                </dd>
              </div>
            </dl>
            {(test.stores?.appStore || test.stores?.googlePlay) && (
              <div className="case-stores">
                {test.stores?.appStore && (
                  <a href={test.stores.appStore} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
                    {L.appStore} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {test.stores?.googlePlay && (
                  <a href={test.stores.googlePlay} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                    {L.googlePlay} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}
            {test.live && (
              <a href={test.live} target="_blank" rel="noopener noreferrer" className="btn btn--solid case-live">
                {L.live} <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="case-hero">
        <MediaFrame
          frames={
            test.media.device === "phone"
              ? [test.media.hero, ...test.media.gallery].filter((f): f is string => !!f)
              : test.media.hero
                ? [test.media.hero]
                : []
          }
          device={test.media.device}
          alt={`${test.name}: main screen`}
          caption={`${L.figure} ${sheet}.${index + 1}.1 — ${test.name}`}
          active
          preload
          pendingLabel={L.mediaPending}
          pendingPath={`/public/projects/${test.id.toLowerCase()}/hero.webp`}
          sizes="(min-width: 1360px) 1360px, 100vw"
        />
      </div>

      <div className="case-sections">
        {sections.map((s, i) => (
          <section key={s.key} className="case-row" aria-labelledby={`case-${s.key}`}>
            <h2 id={`case-${s.key}`} className="case-row__label">
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </h2>
            <div className="case-row__body">{s.body ?? pending}</div>
          </section>
        ))}
      </div>

      {(cs.next.length > 0 || isDev) && (
        <aside className="case-next" aria-labelledby="case-next-title">
          <p className="case-next__tag">{L.nextTag}</p>
          <h2 id="case-next-title" className="case-next__title">
            {S.next}
          </h2>
          {cs.next.length ? (
            <ul className="case-list">
              {cs.next.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          ) : (
            pending
          )}
        </aside>
      )}

      <nav className="case-pager" aria-label="Field test reports">
        {prev ? (
          <Link href={`/${lang}/field-tests/${prev.slug}`} className="case-pager__link">
            <span>← {L.previous}</span>
            <b>
              {prev.id} · {prev.name}
            </b>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/${lang}/field-tests/${next.slug}`} className="case-pager__link case-pager__link--next">
            <span>{L.next} →</span>
            <b>
              {next.id} · {next.name}
            </b>
          </Link>
        )}
      </nav>
    </main>
  );
}
