"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * Subtle technical grid layer for the Hero — low-contrast column/row lines
 * with two small coordinate-style labels, a brief opacity flash on entrance,
 * and a very small (max ~3px) cursor-reactive parallax. Pure CSS pattern,
 * no WebGL, no new dependency.
 */
export default function HeroGrid({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 30, stiffness: 120, mass: 0.6 });
  const springY = useSpring(y, { damping: 30, stiffness: 120, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      const relX = e.clientX / window.innerWidth - 0.5;
      const relY = e.clientY / window.innerHeight - 0.5;
      x.set(relX * 6);
      y.set(relY * 6);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [prefersReducedMotion, x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{ x: springX, y: springY }}
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? [0, 0.18, 0.05] : 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.9,
        times: [0, 0.2, 1],
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, var(--color-line) 0, var(--color-line) 1px, transparent 1px, transparent 8.33%), repeating-linear-gradient(0deg, var(--color-line) 0, var(--color-line) 1px, transparent 1px, transparent 20%)",
        }}
      />
      <span className="absolute left-2 top-2 font-mono text-[0.6rem] text-muted sm:left-4 sm:top-4">
        00
      </span>
      <span className="absolute bottom-2 right-2 font-mono text-[0.6rem] text-muted sm:bottom-4 sm:right-4">
        01
      </span>
    </motion.div>
  );
}
