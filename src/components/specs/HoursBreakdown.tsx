"use client";

import { useId, useState, type CSSProperties } from "react";

/** Stacked bar of the 562 training hours; the legend opens on hover, focus or tap. */
export default function HoursBreakdown({
  label,
  parts,
}: {
  label: string;
  parts: [string, number][];
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const total = parts.reduce((sum, [, h]) => sum + h, 0);

  return (
    <div
      className="hours"
      data-open={open ? "" : undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        className="hours__toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="hours__bar r-item r-bar" aria-hidden="true">
          {parts.map(([name, h], i) => (
            <span key={name} data-seg={i} style={{ "--w": `${(h / total) * 100}%` } as CSSProperties} />
          ))}
        </span>
        <span className="hours__label">
          {label} <span aria-hidden="true">{open ? "−" : "+"}</span>
        </span>
      </button>
      <dl id={id} className="hours__legend" hidden={!open}>
        {parts.map(([name, h], i) => (
          <div key={name}>
            <dt>
              <i data-seg={i} aria-hidden="true" />
              {name}
            </dt>
            <dd>{h}h</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
