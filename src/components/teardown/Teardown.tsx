import type { SiteContent } from "@/content/content";
import SectionHead from "../SectionHead";
import TeardownStage from "./TeardownStage";

export default function Teardown({ c, lang }: { c: SiteContent; lang: string }) {
  const t = c.teardown;
  const subject = c.fieldTests.find((f) => f.id === t.subject && f.published);
  if (!subject) return null;

  return (
    <section id="teardown" className="sheet" aria-labelledby="teardown-title">
      <SectionHead
        id="teardown-title"
        sheet={t.sheet}
        sheets={c.sheets}
        kicker={t.kicker}
        title={t.title}
        lead={t.lead}
        leadItalic={t.leadItalic}
      />
      <TeardownStage t={t} href={`/${lang}/field-tests/${subject.slug}`} hero={subject.media.hero} />
    </section>
  );
}
