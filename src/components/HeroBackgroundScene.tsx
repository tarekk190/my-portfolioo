"use client";

import { useMemo } from "react";

const ACCENT = "#d9ff3f";

// Deterministic pseudo-random helpers so server and client render identical
// positions (no Math.random here — that would cause a hydration mismatch).
function useStars(count: number) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 37 + 13) % 100,
        top: (i * 53 + 7) % 90,
        size: 1 + ((i * 17) % 3),
        delay: (i % 10) * 0.3,
        duration: 2.4 + (i % 5) * 0.5,
      })),
    [count]
  );
}

function useStringLights(count: number) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        return {
          left: 4 + t * 92,
          top: 6 + Math.sin(t * Math.PI) * 6,
          delay: (i % 6) * 0.35,
        };
      }),
    [count]
  );
}

export default function HeroBackgroundScene() {
  const stars = useStars(55);
  const stringLights = useStringLights(14);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_45%,#141428_0%,#0a0a14_55%,#050507_100%)]" />

      {/* stars / dust */}
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}

      {/* string lights along the top edge */}
      <svg
        className="absolute inset-x-0 top-0 h-24 w-full opacity-40"
        preserveAspectRatio="none"
        viewBox="0 0 100 20"
      >
        <path d="M2,4 Q50,20 98,4" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={0.3} />
      </svg>
      {stringLights.map((l, i) => (
        <span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            left: `${l.left}%`,
            top: `${l.top}%`,
            background: "#ffdca0",
            boxShadow: "0 0 6px 2px rgba(255,180,71,0.8)",
            animation: `neon-pulse 2.6s ease-in-out ${l.delay}s infinite`,
          }}
        />
      ))}

      {/* wall posters, abstract */}
      <div className="absolute left-[7%] top-[16%] h-24 w-16 -rotate-6 rounded-sm border border-white/10 bg-white/[0.03] sm:h-36 sm:w-24">
        <div className="absolute inset-3 border border-white/10" />
        <div className="absolute left-3 top-3 h-1 w-6 bg-accent/40 sm:w-8" />
      </div>
      <div className="absolute right-[9%] top-[12%] h-20 w-14 rotate-3 rounded-sm border border-white/10 bg-white/[0.03] sm:h-32 sm:w-20">
        <div className="absolute inset-3 border border-white/10" />
        <div className="absolute bottom-3 left-3 h-1 w-5 bg-[#4dd0e1]/40 sm:w-6" />
      </div>

      {/* standalone neon squiggle accent */}
      <svg
        className="absolute right-[6%] top-[24%] h-14 w-14 sm:h-16 sm:w-16"
        style={{
          filter: `drop-shadow(0 0 8px ${ACCENT})`,
          animation: "neon-pulse 3.4s ease-in-out infinite",
        }}
        viewBox="0 0 60 60"
        fill="none"
      >
        <path
          d="M15 10 Q30 5 30 20 Q30 35 45 30"
          stroke={ACCENT}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </svg>

      {/* dominant neon glow, accent-colored */}
      <div
        className="absolute left-1/2 top-[28%] h-56 w-56 -translate-x-1/2 rounded-full blur-[90px] sm:h-72 sm:w-72"
        style={{ background: ACCENT, opacity: 0.22, animation: "neon-pulse 4s ease-in-out infinite" }}
      />

      {/* warm lamp glow, secondary light */}
      <div
        className="absolute bottom-[24%] left-[14%] h-40 w-40 rounded-full blur-[70px] sm:h-48 sm:w-48"
        style={{ background: "#ffb347", opacity: 0.28 }}
      />

      {/* desk */}
      <div className="absolute bottom-[9%] left-1/2 h-4 w-[74%] -translate-x-1/2 rounded-sm bg-[#1c1712] sm:h-5" />
      <div className="absolute bottom-0 left-[16%] h-[9%] w-2 bg-[#141210]" />
      <div className="absolute bottom-0 right-[16%] h-[9%] w-2 bg-[#141210]" />

      {/* CRT monitor */}
      <div className="absolute bottom-[12%] left-1/2 w-[46%] max-w-[280px] -translate-x-1/2">
        <div className="relative rounded-xl border border-white/10 bg-[#17171c] p-3 shadow-[0_0_50px_10px_rgba(217,255,63,0.12)]">
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-md"
            style={{
              background: "radial-gradient(ellipse at center, #1c2b12 0%, #0a0a14 70%)",
              animation: "crt-flicker 6s infinite",
            }}
          >
            <div
              className="absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 4px)",
                animation: "scanline-move 3s linear infinite",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center font-display text-[10px] uppercase tracking-[0.3em] text-accent/70 sm:text-xs">
              {"</>"}
            </div>
          </div>
          <div className="absolute -bottom-3 left-1/2 h-3 w-10 -translate-x-1/2 rounded-b-sm bg-[#17171c]" />
        </div>
      </div>

      {/* backpack + books on the floor */}
      <div className="absolute bottom-[4%] left-[6%] h-14 w-11 rounded-t-2xl rounded-b-md bg-[#22262c] sm:h-20 sm:w-16">
        <div className="absolute -top-2 left-1/2 h-4 w-2 -translate-x-1/2 rounded-full bg-[#22262c] sm:h-6" />
      </div>
      <div className="absolute bottom-[4%] left-[16%] h-2 w-10 rounded-sm bg-[#3a2f28] sm:h-3 sm:w-14" />
      <div className="absolute bottom-[6.5%] left-[17%] h-2 w-8 rounded-sm bg-[#2c3a4a] sm:h-3 sm:w-12" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#05050a_100%)]" />
    </div>
  );
}
