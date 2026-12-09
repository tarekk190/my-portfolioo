"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/content/content";
import { tick } from "./haptics";

const THRESHOLD = 90;

/**
 * Easter egg for the phone app: pull down at the top of Home to "reboot"
 * TH-01. A one-second boot log, then the hero intro replays. Replaces the
 * browser's own pull-to-refresh on Home (overscroll-behavior in CSS).
 */
export default function PullToReboot({ L }: { L: SiteContent["app"]["reboot"] }) {
  const [pull, setPull] = useState(0);
  const [booting, setBooting] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    let y0: number | null = null;
    let d = 0;
    const active = () => {
      const root = document.documentElement;
      return root.hasAttribute("data-app") && root.dataset.tab === "home" && !document.querySelector("dialog[open]");
    };
    const onStart = (e: TouchEvent) => {
      y0 = active() && window.scrollY <= 0 && !busy.current ? e.touches[0].clientY : null;
      d = 0;
    };
    const onMove = (e: TouchEvent) => {
      if (y0 == null) return;
      const next = Math.max(0, e.touches[0].clientY - y0) * 0.55;
      if (window.scrollY > 0) return;
      if (d < THRESHOLD && next >= THRESHOLD) tick(10);
      d = next;
      setPull(Math.min(d, THRESHOLD * 1.4));
    };
    const onEnd = () => {
      if (y0 == null) return;
      y0 = null;
      setPull(0);
      if (d >= THRESHOLD) reboot();
    };
    const reboot = () => {
      busy.current = true;
      setBooting(true);
      tick(20);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(
        () => {
          setBooting(false);
          // replay the hero's CSS intro
          document.documentElement.removeAttribute("data-booted");
          document.querySelectorAll<HTMLElement>(".hero :is(.i-up,.i-fade,.i-draw,.i-pop,.i-type)").forEach((el) =>
            el.getAnimations().forEach((a) => {
              a.cancel();
              a.play();
            }),
          );
          busy.current = false;
        },
        reduced ? 400 : 1300,
      );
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
  }, []);

  const ready = pull >= THRESHOLD;
  return (
    <>
      <div className="ptr" aria-hidden="true" style={{ translate: `0 ${pull}px`, opacity: pull ? 1 : 0 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ rotate: `${(pull / THRESHOLD) * 300}deg` }}>
          <path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5" />
        </svg>
        {ready ? L.release : L.pull}
      </div>
      {booting && (
        <div className="reboot" role="status" aria-live="assertive">
          <p className="reboot__title">{L.title}</p>
          <ol className="reboot__log">
            {L.log.map((line, i) => (
              <li key={line} style={{ animationDelay: `${0.12 + i * 0.22}s` }}>
                <span>▸ {line}</span>
                <b>OK</b>
              </li>
            ))}
          </ol>
          <span className="reboot__bar" aria-hidden="true" />
        </div>
      )}
    </>
  );
}
