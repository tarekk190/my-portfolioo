"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/content/content";
import { tick } from "./haptics";

type Mode = "none" | "prompt" | "ios";

/**
 * "Install TH-01". Android/Chromium: triggers the browser's install prompt.
 * iOS Safari (no prompt API): opens a sheet with the Share → Add to Home
 * Screen steps. Hidden once installed or where neither applies.
 */
export default function InstallButton({ L }: { L: SiteContent["app"]["install"] }) {
  const [mode, setMode] = useState<Mode>("none");
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const sync = () => setMode(standalone ? "none" : window.__th01Install ? "prompt" : ios ? "ios" : "none");
    const id = requestAnimationFrame(sync);
    window.addEventListener("th01:installable", sync);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("th01:installable", sync);
    };
  }, []);

  if (mode === "none") return null;

  const onClick = async () => {
    tick();
    if (mode === "prompt" && window.__th01Install) {
      await window.__th01Install.prompt();
      await window.__th01Install.userChoice.catch(() => null);
      window.__th01Install = null;
      setMode("none");
    } else dlg.current?.showModal();
  };

  return (
    <>
      <button type="button" className="install-btn" onClick={onClick}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="2" />
          <path d="M12 7v7M9 11l3 3 3-3M10 18.5h4" />
        </svg>
        <span>
          <b>{L.title}</b>
          <small>{L.note}</small>
        </span>
      </button>

      {mode === "ios" && (
        <dialog
          ref={dlg}
          className="csheet"
          aria-labelledby="install-title"
          onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        >
          <div className="csheet__panel">
            <span className="csheet__handle" aria-hidden="true" />
            <div className="csheet__top">
              <p className="csheet__count">{L.title}</p>
              <button type="button" className="csheet__close" onClick={() => dlg.current?.close()} aria-label={L.close}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <p id="install-title" className="csheet__text">
              {L.iosTitle}
            </p>
            <ol className="install-steps">
              {L.iosSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </dialog>
      )}
    </>
  );
}
