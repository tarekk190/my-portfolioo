"use client";

import { motion, useMotionTemplate, type MotionValue } from "framer-motion";

// A soft, low-opacity radial wash that drifts toward the cursor — meant to
// read as ambient lighting shifting in the room, not a spotlight. Desktop
// only; the caller skips rendering this entirely on touch/mobile, where
// `glowX`/`glowY` would otherwise just sit pinned at the center.
export default function HeroMouseGlow({
  ready,
  glowX,
  glowY,
}: {
  ready: boolean;
  glowX: MotionValue<number>;
  glowY: MotionValue<number>;
}) {
  const left = useMotionTemplate`${glowX}%`;
  const top = useMotionTemplate`${glowY}%`;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
      className="pointer-events-none absolute z-[6] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left,
        top,
        background:
          "radial-gradient(circle, rgba(74,222,128,0.10) 0%, rgba(74,222,128,0.04) 45%, transparent 72%)",
        filter: "blur(40px)",
      }}
    />
  );
}
