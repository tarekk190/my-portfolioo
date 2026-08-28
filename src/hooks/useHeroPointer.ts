"use client";

import { useEffect, type RefObject } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface HeroPointerOptions {
  disabled?: boolean;
}

// Tracks pointer position within `containerRef`, mouse-only, via a single
// shared passive listener pair. Exposes two spring-smoothed projections of
// the same raw position: a normalized -0.5..0.5 pair (for tilt/translate
// parallax offsets) and a 0..100 percentage pair (for absolute positioning,
// e.g. a mouse-following glow) — every consumer derives from these via
// useTransform instead of attaching its own listener, so the whole Hero's
// multi-layer parallax costs exactly one pointermove/pointerleave pair.
export function useHeroPointer(
  containerRef: RefObject<HTMLElement | null>,
  { disabled = false }: HeroPointerOptions = {}
) {
  const prefersReducedMotion = useReducedMotion();

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const percentX = useMotionValue(50);
  const percentY = useMotionValue(50);

  const x = useSpring(normX, { stiffness: 40, damping: 16, mass: 0.6 });
  const y = useSpring(normY, { stiffness: 40, damping: 16, mass: 0.6 });
  const glowX = useSpring(percentX, { stiffness: 26, damping: 14, mass: 0.8 });
  const glowY = useSpring(percentY, { stiffness: 26, damping: 14, mass: 0.8 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || disabled || prefersReducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      normX.set(px - 0.5);
      normY.set(py - 0.5);
      percentX.set(px * 100);
      percentY.set(py * 100);
    };
    const handleLeave = () => {
      normX.set(0);
      normY.set(0);
      percentX.set(50);
      percentY.set(50);
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef, disabled, prefersReducedMotion, normX, normY, percentX, percentY]);

  return { x, y, glowX, glowY };
}
