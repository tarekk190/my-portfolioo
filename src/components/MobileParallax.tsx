"use client";

import { useEffect, type ReactNode, type RefObject } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

// Tilts its children on X/Y in response to pointer position anywhere inside
// `containerRef`, via a damped spring rather than a direct 1:1 mapping —
// smooth settle, no aggressive snapping. No-ops (no listener attached at
// all) when the caller marks it disabled or the user prefers reduced motion.
interface SpringConfig {
  stiffness: number;
  damping: number;
  mass?: number;
}

const DEFAULT_SPRING: SpringConfig = { stiffness: 55, damping: 13, mass: 0.6 };

export default function MobileParallax({
  containerRef,
  strength = 8,
  disabled = false,
  className,
  springConfig = DEFAULT_SPRING,
  children,
}: {
  containerRef: RefObject<HTMLElement | null>;
  strength?: number;
  disabled?: boolean;
  className?: string;
  springConfig?: SpringConfig;
  children: ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, springConfig);
  const springY = useSpring(rotateY, springConfig);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || disabled || prefersReducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      rotateY.set(px * strength * 2);
      rotateX.set(-py * strength);
    };
    const handleLeave = () => {
      rotateX.set(0);
      rotateY.set(0);
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [containerRef, disabled, prefersReducedMotion, strength, rotateX, rotateY]);

  return (
    <motion.div
      className={className}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}
