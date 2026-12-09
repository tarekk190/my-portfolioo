"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { tick } from "../app/haptics";

/**
 * Phones: the case study behaves like a full-screen sheet over the Work tab.
 * A grab bar with a close button sits on top; pulling down from the top of the
 * page dismisses it. Opened from the app it goes back (restoring the tab);
 * opened from a shared link it goes to the Work tab.
 */
export default function CaseSheetBar({ title, closeLabel, home }: { title: string; closeLabel: string; home: string }) {
  const router = useRouter();
  const closing = useRef(false);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    tick();
    let fromApp = false;
    try {
      fromApp = sessionStorage.getItem("th01:from-app") === "1";
      sessionStorage.removeItem("th01:from-app");
    } catch {}
    if (fromApp && history.length > 1) router.back();
    else router.push(`${home}#work`);
  };

  // Pull down from the very top to dismiss.
  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const main = document.querySelector<HTMLElement>("main.case");
    if (!main) return;
    let y0: number | null = null;
    let dy = 0;
    const onStart = (e: TouchEvent) => {
      y0 = window.scrollY <= 0 ? e.touches[0].clientY : null;
      dy = 0;
    };
    const onMove = (e: TouchEvent) => {
      if (y0 == null) return;
      dy = e.touches[0].clientY - y0;
      if (dy <= 0 || window.scrollY > 0) {
        main.style.translate = "";
        return;
      }
      main.style.transition = "none";
      main.style.translate = `0 ${Math.min(dy * 0.5, 160)}px`;
    };
    const onEnd = () => {
      if (y0 == null) return;
      y0 = null;
      main.style.transition = "";
      if (dy > 140) {
        main.style.translate = "0 100vh";
        window.setTimeout(close, 180);
      } else main.style.translate = "";
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onEnd);
    window.addEventListener("touchcancel", onEnd);
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
    };
    // close is stable enough for this listener's lifetime
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="case-sheetbar">
      <span className="case-sheetbar__handle" aria-hidden="true" />
      <p className="case-sheetbar__title">{title}</p>
      <button type="button" className="case-sheetbar__close" onClick={close} aria-label={closeLabel}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}
