"use client";

import { useRef, useState } from "react";
import type { SiteContent } from "@/content/content";
import { tick } from "../app/haptics";

type Specs = SiteContent["specs"];

/**
 * Phone app version of the spec table: a scrollable segmented control of
 * modules (ARIA tabs) and one module card at a time; swipe the card to move
 * on. Hidden on desktop, where the full table shows.
 */
export default function SpecsPicker({ specs }: { specs: Specs }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const x0 = useRef<number | null>(null);
  const n = specs.groups.length;
  const g = specs.groups[i];

  const select = (k: number, focus = false) => {
    const next = (k + n) % n;
    setI(next);
    tick();
    const btn = tabs.current[next];
    btn?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    if (focus) btn?.focus();
  };

  return (
    <div className="spicker">
      <div className="spicker__tabs" role="tablist" aria-label={specs.columns.module}>
        {specs.groups.map((m, k) => (
          <button
            key={m.name}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            type="button"
            role="tab"
            id={`spk-tab-${k}`}
            aria-selected={k === i}
            aria-controls="spk-panel"
            tabIndex={k === i ? 0 : -1}
            onClick={() => select(k)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") select(i + 1, true);
              if (e.key === "ArrowLeft") select(i - 1, true);
            }}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div
        id="spk-panel"
        role="tabpanel"
        aria-labelledby={`spk-tab-${i}`}
        className="spicker__card"
        onPointerDown={(e) => (x0.current = e.clientX)}
        onPointerUp={(e) => {
          if (x0.current == null) return;
          const dx = e.clientX - x0.current;
          x0.current = null;
          if (Math.abs(dx) > 50) select(i + (dx < 0 ? 1 : -1));
        }}
      >
        <p className="spicker__idx">
          {specs.sheet}.{i + 1} <span>/ {specs.sheet}.{n}</span>
        </p>
        <h3 className="spicker__name">{g.name}</h3>
        {g.daily.length > 0 && (
          <>
            <p className="spicker__label">{specs.columns.daily}</p>
            <ul className="spicker__chips spicker__chips--daily">
              {g.daily.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}
        {g.kit.length > 0 && (
          <>
            <p className="spicker__label">{specs.columns.kit}</p>
            <ul className="spicker__chips">
              {g.kit.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
