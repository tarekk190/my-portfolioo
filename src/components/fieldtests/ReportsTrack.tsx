"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { tick } from "../app/haptics";

/**
 * The list of field-test reports. On desktop it's a plain stack; in the phone
 * app (html[data-app]) CSS turns it into a horizontal snap carousel, and this
 * component adds the position indicator and a haptic tick per card.
 */
export default function ReportsTrack({ count, label, children }: { count: number; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = 0;
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
      const n = Math.max(0, Math.min(count - 1, Math.round(Math.abs(el.scrollLeft) / step)));
      if (n !== last) {
        last = n;
        setI(n);
        tick(6);
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  const go = (n: number) => {
    const el = ref.current;
    const card = el?.children[n] as HTMLElement | undefined;
    if (!el || !card) return;
    tick();
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: smooth ? "smooth" : "auto", inline: "center", block: "nearest" });
  };

  return (
    <>
      <div ref={ref} className="reports" role="region" aria-label={label} tabIndex={-1}>
        {children}
      </div>
      <div className="reports-pager" aria-hidden="true">
        <span className="reports-pager__count">
          {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <span className="reports-pager__dots">
          {Array.from({ length: count }, (_, k) => (
            <button key={k} type="button" tabIndex={-1} data-on={k === i ? "" : undefined} onClick={() => go(k)} />
          ))}
        </span>
      </div>
    </>
  );
}
