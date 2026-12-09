import type { CSSProperties } from "react";
import { digiliansHours, type SiteContent } from "@/content/content";
import { findCert } from "@/lib/certs";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import Stamp from "../fieldtests/Stamp";
import HoursBreakdown from "../specs/HoursBreakdown";
import CertToggle from "./CertToggle";

export default function Education({ c }: { c: SiteContent }) {
  const e = c.education;
  const L = e.labels;

  return (
    <section id="education" className="sheet" aria-labelledby="education-title">
      <SectionHead
        id="education-title"
        sheet={e.sheet}
        sheets={c.sheets}
        kicker={e.kicker}
        title={e.title}
        lead={e.lead}
        leadItalic={e.leadItalic}
      />

      <ol className="certlog">
        {e.entries.map((entry, i) => {
          const cert = findCert(entry.cert);
          return (
            <li key={entry.id}>
              <Reveal className="cert" threshold={0.2}>
                <div className="report__bar">
                  <span>
                    {entry.id} · {L.entry}
                  </span>
                  <span>{entry.dates}</span>
                </div>

                <div className="cert__grid r-item" style={{ "--d": `${i * 0.05}s` } as CSSProperties}>
                  <div className="cert__main">
                    <div className="cert__head">
                      <h3 className="cert__inst">{entry.institution}</h3>
                      <CertToggle
                        controls={`${entry.id}-note ${entry.id}-side`}
                        label={`${L.details}: ${entry.institution}`}
                        defaultOpen={i === 0}
                      />
                    </div>
                    <p className="cert__chip" data-verified={cert ? "" : undefined}>
                      {cert ? L.verified : entry.dates}
                    </p>
                    {(entry.institutionAlt || entry.institutionAr) && (
                      <p className="cert__alt">
                        {entry.institutionAlt}
                        {entry.institutionAlt && entry.institutionAr && <span aria-hidden="true"> · </span>}
                        {entry.institutionAr && (
                          <span lang="ar" dir="rtl" className="cert__ar">
                            {entry.institutionAr}
                          </span>
                        )}
                      </p>
                    )}
                    <p id={`${entry.id}-note`} className="cert__note">
                      {entry.note}
                    </p>
                  </div>

                  <div id={`${entry.id}-side`} className="cert__side">
                    <dl className="report__table">
                      <div>
                        <dt>{L.credential}</dt>
                        <dd>{entry.credential}</dd>
                      </div>
                      <div>
                        <dt>{L.dates}</dt>
                        <dd>{entry.dates}</dd>
                      </div>
                      {entry.hours && (
                        <div>
                          <dt>{L.hours}</dt>
                          <dd>{entry.hours}h</dd>
                        </div>
                      )}
                      <div>
                        <dt>{L.status}</dt>
                        <dd>{cert ? L.onFile : L.onRequest}</dd>
                      </div>
                    </dl>

                    {entry.hoursBreakdown && (
                      <div className="cert__hours">
                        <HoursBreakdown label={L.hoursBreakdown} parts={digiliansHours} />
                      </div>
                    )}

                    {cert && (
                      <div className="cert__proof">
                        <Stamp main={L.verified} sub={`${entry.id} · TH-01 QA`} className="r-stamp" />
                        <a href={cert} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                          {L.viewCredential} <span aria-hidden="true">↗</span>
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
