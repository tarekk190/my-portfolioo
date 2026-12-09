"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Barcode from "../Barcode";
import CalloutSheet from "./CalloutSheet";
import { tick } from "../app/haptics";
import type { SiteContent } from "@/content/content";

// Geometry in the reference's 880×800 drawing space.
const W = 880;
const H = 800;
const px = (v: number) => `${(v / W) * 100}%`;
const py = (v: number) => `${(v / H) * 100}%`;
const PORTRAIT = { x: 207, y: 60, w: 467, h: 700 };

const GEOMETRY: Record<
  string,
  { label: [number, number, number]; leader: string; dot: [number, number]; ring: [number, number, number] }
> = {
  // label: [x, y, width]; ring: [cx, cy, r] = the highlighted body area
  "01": { label: [0, 160, 170], leader: "M178 196 H430", dot: [430, 196], ring: [440, 205, 96] }, // head
  "02": { label: [740, 268, 140], leader: "M473 304 H740", dot: [473, 304], ring: [473, 304, 24] }, // eye
  "03": { label: [0, 580, 170], leader: "M178 616 H300", dot: [300, 616], ring: [300, 600, 56] }, // shoulder
  "04": { label: [740, 653, 140], leader: "M441 646 L560 690 H740", dot: [441, 646], ring: [441, 646, 30] }, // </> on the t-shirt
};

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function HeroStage({ c }: { c: SiteContent }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [sheet, setSheet] = useState<string | null>(null);
  const [tilt, setTilt] = useState<"off" | "ask" | "on" | "drag">("off");
  const lastHotspot = useRef<HTMLButtonElement | null>(null);

  // Remember that the intro ran, so later page views in this session skip it.
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        sessionStorage.setItem("th01:booted", "1");
      } catch {}
    }, 1600);
    return () => window.clearTimeout(t);
  }, []);

  // Cursor parallax: only fine pointers, only without reduced motion.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
        const y = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
        el.style.setProperty("--px", Math.max(-1, Math.min(1, x)).toFixed(3));
        el.style.setProperty("--py", Math.max(-1, Math.min(1, y)).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Phones: gyroscope tilt (iOS asks first), with a drag fallback.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!coarse || reduced) return;

    const set = (x: number, y: number) => {
      el.style.setProperty("--px", Math.max(-1, Math.min(1, x)).toFixed(3));
      el.style.setProperty("--py", Math.max(-1, Math.min(1, y)).toFixed(3));
    };
    let frame = 0;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const { gamma, beta } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => set(gamma / 25, (beta - 45) / 25));
      setTilt("on");
    };
    // Drag fallback: horizontal drags on the portrait tilt it; vertical scrolling still works.
    let start: { x: number; y: number } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") start = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e: PointerEvent) => {
      if (!start || el.dataset.tilt === "on") return;
      set((e.clientX - start.x) / 120, (e.clientY - start.y) / 160);
    };
    const onUp = () => {
      start = null;
      if (el.dataset.tilt !== "on") set(0, 0);
    };
    const stage = el.querySelector<HTMLElement>(".stage");
    stage?.addEventListener("pointerdown", onDown);
    stage?.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
    const listen = () => window.addEventListener("deviceorientation", onOrient);
    let granted = false;
    try {
      granted = sessionStorage.getItem("th01:motion") === "granted";
    } catch {}
    const needsAsk = typeof DOE?.requestPermission === "function" && !granted;
    if (!needsAsk && DOE) listen();
    const init = requestAnimationFrame(() => setTilt(needsAsk ? "ask" : "drag"));
    const onGranted = () => {
      setTilt("drag");
      listen();
    };
    window.addEventListener("th01:motion-granted", onGranted);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(init);
      window.removeEventListener("deviceorientation", onOrient);
      window.removeEventListener("th01:motion-granted", onGranted);
      stage?.removeEventListener("pointerdown", onDown);
      stage?.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  /** iOS: motion access needs a tap. Also unlocks shake-to-toggle X-Ray. */
  async function askMotion() {
    tick();
    type Req = { requestPermission?: () => Promise<string> };
    try {
      const [o] = await Promise.all([
        (window.DeviceOrientationEvent as unknown as Req).requestPermission?.(),
        (window.DeviceMotionEvent as unknown as Req | undefined)?.requestPermission?.().catch(() => "denied"),
      ]);
      if (o === "granted") {
        try {
          sessionStorage.setItem("th01:motion", "granted");
        } catch {}
        window.dispatchEvent(new Event("th01:motion-granted"));
        return;
      }
    } catch {}
    setTilt("drag");
  }

  const { hero, identity } = c;
  const M = hero.mobile;
  const current = active ?? pinned ?? sheet;

  return (
    <div ref={wrapRef} className="stage-wrap" data-active={current ?? undefined} data-tilt={tilt} dir="ltr">
      <div className="stage">
        <div className="stage__inner">
          {/* Drafting layer: spotlight, dimension lines, serial plate */}
          <div className="stage__layer stage__layer--frame">
            <div
              className="stage__spot i-fade"
              style={{ left: px(PORTRAIT.x), top: py(PORTRAIT.y), width: px(PORTRAIT.w), height: py(PORTRAIT.h), ...d(0.05) }}
            />
            <svg className="stage__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              <g stroke="#111" strokeWidth="1" fill="none">
                <path className="i-draw" pathLength={1} style={d(0.1)} d="M207 30 H674 M207 22 V38 M674 22 V38" />
                <path className="i-draw" pathLength={1} style={d(0.22)} d="M720 60 V760 M712 60 H728 M712 760 H728" />
              </g>
            </svg>
            <p
              className="stage__dim i-fade"
              style={{ left: px(440.5), top: 0, transform: "translateX(-50%)", ...d(0.45) }}
            >
              {hero.dimensions.width}
            </p>
            <p
              className="stage__dim stage__dim--v i-fade"
              style={{ left: px(734), top: py(480), transform: "translateY(-50%)", ...d(0.5) }}
            >
              {hero.dimensions.height}
            </p>
            <div className="stage__serial i-fade" style={{ left: px(PORTRAIT.x), top: py(770), width: px(PORTRAIT.w), ...d(1.1) }}>
              <span>{identity.serial}</span>
              <Barcode value={identity.model + "-2026"} className="stage__barcode" />
              <span>{identity.madeIn}</span>
            </div>
          </div>

          {/* Product layer: portrait + callout graphics */}
          <div className="stage__layer stage__layer--product">
            <div
              className="i-up"
              style={{ left: px(PORTRAIT.x), top: py(PORTRAIT.y), width: px(PORTRAIT.w), height: py(PORTRAIT.h), ...d(0.2) }}
            >
              <Image
                src="/portrait.webp"
                alt={hero.portraitAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1360px) 467px, (min-width: 1200px) 36vw, (min-width: 700px) 53vw, 82vw"
                className="stage__portrait"
              />
            </div>
            <svg className="stage__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              {hero.callouts.map((co) => {
                const g = GEOMETRY[co.id];
                return <circle key={`r${co.id}`} className="ring" data-callout={co.id} cx={g.ring[0]} cy={g.ring[1]} r={g.ring[2]} />;
              })}
              <g className="wide-only">
                {hero.callouts.map((co, i) => (
                  <path
                    key={`l${co.id}`}
                    className="leader i-draw"
                    data-callout={co.id}
                    pathLength={1}
                    style={d(0.6 + i * 0.08)}
                    d={GEOMETRY[co.id].leader}
                  />
                ))}
              </g>
              {hero.callouts.map((co, i) => {
                const [cx, cy] = GEOMETRY[co.id].dot;
                return (
                  <g key={`d${co.id}`}>
                    <circle className="dot i-pop" style={d(1.05 + i * 0.06)} cx={cx} cy={cy} r={4} />
                    <circle className="ping" style={{ "--i": i } as CSSProperties} cx={cx} cy={cy} r={4} />
                    <text className="dot-num narrow-only i-fade" style={d(1.1)} x={cx + 10} y={cy - 9}>
                      {co.id}
                    </text>
                  </g>
                );
              })}
            </svg>
            {/* Phones: tappable hotspots on the dots (≥ 44px) */}
            {hero.callouts.map((co) => {
              const [cx, cy] = GEOMETRY[co.id].dot;
              return (
                <button
                  key={`h${co.id}`}
                  type="button"
                  className="hotspot"
                  style={{ left: px(cx), top: py(cy) }}
                  aria-label={`${M.hotspot} ${co.id}: ${co.name}`}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    tick();
                    lastHotspot.current = e.currentTarget;
                    setSheet(co.id);
                  }}
                >
                  <span>{co.id}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {tilt === "ask" && (
        <button type="button" className="tilt-chip" onClick={askMotion}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="7" y="3" width="10" height="18" rx="2" transform="rotate(-12 12 12)" />
          </svg>
          {M.tilt}
        </button>
      )}

      <CalloutSheet
        callouts={hero.callouts}
        open={sheet}
        onChange={setSheet}
        onClose={() => {
          setSheet(null);
          lastHotspot.current?.focus();
        }}
        labels={{ close: M.close, prev: M.prev, next: M.next, of: M.of }}
      />

      <ol className="callouts" aria-label="Feature callouts">
        {hero.callouts.map((co, i) => {
          const [x, y, w] = GEOMETRY[co.id].label;
          return (
            <li key={co.id} className="i-fade" style={{ "--x": px(x), "--y": py(y), "--w": px(w), ...d(1 + i * 0.08) } as CSSProperties}>
              <button
                type="button"
                className="callout"
                aria-pressed={pinned === co.id}
                onPointerEnter={() => setActive(co.id)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(co.id)}
                onBlur={() => setActive(null)}
                onClick={() => setPinned((p) => (p === co.id ? null : co.id))}
              >
                <span className="callout__name">
                  {co.id} / {co.name}
                </span>
                <span className="callout__text">{co.text}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
