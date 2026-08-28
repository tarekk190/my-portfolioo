"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

const SPRING = { stiffness: 150, damping: 20, mass: 0.5 };

/**
 * Subtle 3D tilt driven by pointer position within the target element.
 * Mouse-only (touch pointers are ignored) and disabled under
 * prefers-reduced-motion — attach the returned ref/handlers to a
 * `motion.div` and apply `rotateX`/`rotateY` via its `style` prop.
 */
export function useTilt(strength = 8) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [strength, -strength]), SPRING);
  const rotateY = useSpring(useTransform(x, [0, 1], [-strength, strength]), SPRING);

  // rAF-batched: raw pointermove can fire far faster than the display's
  // refresh rate (high-poll-rate mice), and each handler call previously
  // forced a synchronous `getBoundingClientRect()` layout read. Collapsing
  // every pointermove within a frame down to at most one read+write keeps
  // this from competing with the pinned section's own scroll-driven
  // transform updates on the same frame budget.
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      x.set((clientX - rect.left) / rect.width);
      y.set((clientY - rect.top) / rect.height);
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    x.set(0.5);
    y.set(0.5);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { ref, rotateX, rotateY, handlePointerMove, handlePointerLeave };
}
