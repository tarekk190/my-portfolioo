const pad = (n: number) => String(n).padStart(2, "0");

/** The shared "sheet" header that makes every section read as a page of the same spec document. */
export default function SectionHead({
  id,
  sheet,
  sheets,
  kicker,
  title,
  lead,
  leadItalic,
}: {
  id: string;
  sheet: number;
  sheets: number;
  kicker: string;
  title: string;
  lead?: string;
  leadItalic?: string;
}) {
  return (
    <header className="sheet-head">
      <div className="sheet-head__bar">
        <span>
          {pad(sheet)} — {kicker}
        </span>
        <span aria-hidden="true">
          Sheet {pad(sheet)} / {pad(sheets)}
        </span>
      </div>
      <h2 id={id} className="sheet-head__title">
        {title}
      </h2>
      {lead && (
        <p className="sheet-head__lead">
          {lead} {leadItalic && <em>{leadItalic}</em>}
        </p>
      )}
    </header>
  );
}
