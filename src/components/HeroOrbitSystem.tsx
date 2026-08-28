"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { gsap } from "@/lib/gsap";

// Matches the portrait's own responsive box exactly (see HeroPortrait.tsx)
// so the rings sit centered behind the figure. Positioned at a lower
// z-index than the (opaque) portrait image, which occludes them wherever
// the figure itself is — the rings can only ever read as a halo in the
// surrounding negative space, never a line crossing the face or body.
const BOX =
  "h-[52vh] w-[68vw] max-w-[300px] sm:h-[62vh] sm:max-w-[360px] lg:h-[80vh] lg:max-w-[440px] xl:h-[84vh]";

// Three rings, deliberately mismatched in size/tilt/speed/opacity/direction
// so they never read as one synchronized shape — closer to loosely nested
// orbital planes than a single "orbit graphic". Ring 3 is the faintest and
// carries no orbiting dot — it's pure atmosphere.
const RINGS = [
  { cx: 50, cy: 68, rx: 33, ry: 27, tilt: 0, opacity: 0.12, strokeWidth: 0.28 },
  { cx: 50, cy: 63, rx: 24, ry: 19, tilt: 8, opacity: 0.09, strokeWidth: 0.22 },
  { cx: 50, cy: 72, rx: 41, ry: 33, tilt: -6, opacity: 0.055, strokeWidth: 0.18 },
] as const;

// Literal Tailwind arbitrary-value classes (not template-built, so the
// compiler's static content scan can actually see them) — one per ring,
// each a different duration/direction so rotation never looks synced.
const RING_SPIN_CLASS = [
  "motion-safe:animate-[spin_75s_linear_infinite]",
  "motion-safe:animate-[spin_100s_linear_infinite_reverse]",
  "motion-safe:animate-[spin_135s_linear_infinite]",
];

// GSAP's MotionPathPlugin needs an actual <path> with a `d` attribute (an
// <ellipse> element throws inside its internal alignment step) — this
// expresses the same ellipse as a two-arc closed path.
function ellipsePath(cx: number, cy: number, rx: number, ry: number) {
  return `M ${cx - rx},${cy} a ${rx},${ry} 0 1 0 ${2 * rx},0 a ${rx},${ry} 0 1 0 ${-2 * rx},0`;
}

export default function HeroOrbitSystem({
  ready,
  pointerX,
  pointerY,
}: {
  ready: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ring0Ref = useRef<SVGPathElement>(null);
  const ring1Ref = useRef<SVGPathElement>(null);
  const dot0Ref = useRef<SVGCircleElement>(null);
  const dot1Ref = useRef<SVGCircleElement>(null);

  const parallaxX = useTransform(pointerX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(pointerY, [-0.5, 0.5], [-8, 8]);

  // Two small dots ride rings 1 and 2 along the ellipse path itself —
  // cheap, rAF-driven, and independent of the rings' own CSS rotation.
  useEffect(() => {
    if (prefersReducedMotion) return;

    const tweens = [
      { path: ring0Ref.current, dot: dot0Ref.current, duration: 26 },
      { path: ring1Ref.current, dot: dot1Ref.current, duration: 34 },
    ]
      .filter((t) => t.path && t.dot)
      .map((t) =>
        gsap.to(t.dot, {
          motionPath: { path: t.path!, align: t.path!, alignOrigin: [0.5, 0.5] },
          duration: t.duration,
          repeat: -1,
          ease: "none",
        })
      );

    return () => tweens.forEach((tw) => tw.kill());
  }, [prefersReducedMotion]);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready || prefersReducedMotion ? 1 : 0 }}
      transition={{ duration: 0.7, delay: prefersReducedMotion ? 0 : 0.05, ease: "easeOut" }}
      style={{ x: parallaxX, y: parallaxY }}
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center lg:inset-x-auto lg:right-[8%] lg:justify-end xl:right-[10%]`}
    >
      {RINGS.map((ring, i) => (
        <svg
          key={i}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`absolute inset-0 overflow-visible ${BOX} ${RING_SPIN_CLASS[i]}`}
          style={{ transformOrigin: "50% 50%" }}
        >
          <path
            ref={i === 0 ? ring0Ref : i === 1 ? ring1Ref : undefined}
            d={ellipsePath(ring.cx, ring.cy, ring.rx, ring.ry)}
            transform={ring.tilt ? `rotate(${ring.tilt} ${ring.cx} ${ring.cy})` : undefined}
            fill="none"
            stroke="#4ade80"
            strokeOpacity={ring.opacity}
            strokeWidth={ring.strokeWidth}
          />
        </svg>
      ))}

      {/* Orbital dots — rendered once, on a static overlay svg, driven by
          the GSAP motion-path tweens above rather than the rings' own CSS
          rotation. */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 overflow-visible ${BOX}`}>
        <circle ref={dot0Ref} r="0.55" fill="#86efac" opacity={prefersReducedMotion ? 0 : 0.55} />
        <circle ref={dot1Ref} r="0.45" fill="#4ade80" opacity={prefersReducedMotion ? 0 : 0.4} />
      </svg>
    </motion.div>
  );
}
