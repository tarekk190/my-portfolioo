import type { CSSProperties } from "react";
import type { SiteContent } from "@/content/content";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import CountUp from "./CountUp";
import HoursBreakdown from "./HoursBreakdown";
import SpecsPicker from "./SpecsPicker";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Specs({ c }: { c: SiteContent }) {
  const { specs } = c;
  const published = c.fieldTests.filter((t) => t.published).length;
  const valueOf = (s: (typeof specs.stats)[number]) =>
    "countOf" in s && s.countOf === "publishedFieldTests" ? published : s.value;

  return (
    <section id="specs" className="sheet" aria-labelledby="specs-title">
      <SectionHead
        id="specs-title"
        sheet={specs.sheet}
        sheets={c.sheets}
        kicker={specs.kicker}
        title={specs.title}
        lead={specs.lead}
        leadItalic={specs.leadItalic}
      />

      <Reveal className="stats">
        <h3 className="sr-only">{specs.statsLabel}</h3>
        {specs.stats.map((s, i) => (
          <div key={s.label} className="stat r-item" style={d(i * 0.1)}>
            <p className="stat__index">
              {specs.statsLabel} · {String(i + 1).padStart(2, "0")}
            </p>
            <p className="stat__value">
              <CountUp value={valueOf(s)} />
              {s.suffix && <span className="stat__suffix">{s.suffix}</span>}
            </p>
            {"breakdown" in s && s.breakdown ? (
              <HoursBreakdown label={s.label} parts={s.breakdown} />
            ) : (
              <p className="stat__label">{s.label}</p>
            )}
          </div>
        ))}
      </Reveal>

      <SpecsPicker specs={specs} />

      <Reveal className="spec-sheet" threshold={0.1}>
        <span className="spec-sheet__scan" aria-hidden="true" />
        <table>
          <thead>
            <tr>
              <th scope="col">{specs.columns.module}</th>
              <th scope="col">{specs.columns.daily}</th>
              <th scope="col">{specs.columns.kit}</th>
            </tr>
          </thead>
          <tbody>
            {specs.groups.map((g, i) => (
              <tr key={g.name} className="r-item" style={d(0.15 + i * 0.07)}>
                <th scope="row">
                  <span className="spec-sheet__idx">
                    {specs.sheet}.{i + 1}
                  </span>
                  {g.name}
                </th>
                <td data-label={g.daily.length ? specs.columns.daily : undefined}>
                  {g.daily.length > 0 ? (
                    <ul className="spec-list spec-list--daily">
                      {g.daily.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <span className="spec-sheet__na">
                      <span aria-hidden="true">—</span>
                      <span className="sr-only">None</span>
                    </span>
                  )}
                </td>
                <td data-label={g.kit.length ? specs.columns.kit : undefined}>
                  {g.kit.length > 0 ? (
                    <ul className="spec-list spec-list--kit">
                      {g.kit.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <span className="spec-sheet__na">
                      <span aria-hidden="true">—</span>
                      <span className="sr-only">None</span>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  );
}
