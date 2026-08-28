"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";

interface ParticleConfig {
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  dx: number;
  dy: number;
}

// Deterministic (no Math.random, so server/client markup matches). Confined
// to the lower-right quadrant near the portrait's own screen position —
// clear of the text column. `variant="back"` sits below the portrait
// (occluded by its opaque pixels); `variant="front"` sits above it, kept to
// leg/torso height so nothing crosses the face. `dy` is always negative —
// stardust rises and fades rather than round-tripping in place.
const BACK_PARTICLES: ParticleConfig[] = [
  { x: 60, y: 76, size: 3, duration: 7, delay: 0, dx: 4, dy: -32 },
  { x: 73, y: 58, size: 2, duration: 9, delay: 1.2, dx: -3, dy: -28 },
  { x: 88, y: 82, size: 2.5, duration: 8, delay: 2.4, dx: 5, dy: -36 },
  { x: 80, y: 38, size: 2, duration: 10, delay: 0.6, dx: -4, dy: -30 },
  { x: 94, y: 66, size: 3, duration: 6.5, delay: 1.8, dx: 3, dy: -34 },
];

const FRONT_PARTICLES: ParticleConfig[] = [
  { x: 66, y: 56, size: 2, duration: 8.5, delay: 0.4, dx: -4, dy: -30 },
  { x: 90, y: 70, size: 2.5, duration: 7.5, delay: 1.6, dx: 4, dy: -34 },
  { x: 78, y: 89, size: 2, duration: 9.5, delay: 0.9, dx: -3, dy: -26 },
];

export default function HeroParticles({
  variant,
  ready,
  pointerX,
  pointerY,
}: {
  variant: "back" | "front";
  ready: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const particles = variant === "back" ? BACK_PARTICLES : FRONT_PARTICLES;
  const range = variant === "back" ? 12 : 18;

  const parallaxX = useTransform(pointerX, [-0.5, 0.5], [-range, range]);
  const parallaxY = useTransform(pointerY, [-0.5, 0.5], [-range * 0.75, range * 0.75]);
  const zClass = variant === "back" ? "z-[5]" : "z-[15]";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready || prefersReducedMotion ? 1 : 0 }}
      transition={{ duration: 0.8, delay: prefersReducedMotion ? 0 : 0.15, ease: "easeOut" }}
      style={{ x: parallaxX, y: parallaxY }}
      className={`pointer-events-none absolute inset-0 will-change-transform ${zClass}`}
    >
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-emerald-300"
          style={
            {
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: prefersReducedMotion ? 0.32 : undefined,
              willChange: "transform, opacity",
              "--drift-x": `${p.dx}px`,
              "--drift-y": `${p.dy}px`,
              "--particle-peak-opacity": 0.6,
              animation: prefersReducedMotion
                ? undefined
                : `particle-drift ${p.duration}s ease-in-out ${p.delay}s infinite`,
            } as React.CSSProperties
          }
        />
      ))}
    </motion.div>
  );
}
