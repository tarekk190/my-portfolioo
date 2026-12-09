import type { SiteContent } from "@/content/content";
import SectionHead from "../SectionHead";
import Reveal from "../Reveal";
import ReportCard from "./ReportCard";
import ReportsTrack from "./ReportsTrack";

export default function FieldTests({ c, lang }: { c: SiteContent; lang: string }) {
  const s = c.fieldTestsSection;
  const tests = c.fieldTests.filter((t) => t.published);

  return (
    <section id="field-tests" className="sheet" aria-labelledby="field-tests-title">
      <SectionHead
        id="field-tests-title"
        sheet={s.sheet}
        sheets={c.sheets}
        kicker={s.kicker}
        title={s.title}
        lead={s.lead}
        leadItalic={s.leadItalic}
      />
      <ReportsTrack count={tests.length} label={s.title}>
        {tests.map((t, i) => (
          <Reveal key={t.id} className="report-wrap" threshold={0.15}>
            <ReportCard
              test={t}
              labels={s.labels}
              href={`/${lang}/field-tests/${t.slug}`}
              figure={`${s.sheet}.${i + 1}`}
            />
          </Reveal>
        ))}
      </ReportsTrack>
    </section>
  );
}
