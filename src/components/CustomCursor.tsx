"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Variant = "default" | "hover" | "text" | "inspect";

function subscribePointerFine(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getServerSnapshot() {
  return false;
}

export default function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerFine,
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    getServerSnapshot
  );
  const [variant, setVariant] = useState<Variant>("default");
  const [label, setLabel] = useState<string | null>(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { damping: 28, stiffness: 260, mass: 0.5 });
  const ringY = useSpring(cursorY, { damping: 28, stiffness: 260, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor="text"]')) {
        setVariant("text");
        setLabel(null);
      } else if (target.closest('[data-cursor="inspect"]')) {
        setVariant("inspect");
        const inspectEl = target.closest('[data-cursor="inspect"]') as HTMLElement;
        setLabel(inspectEl.getAttribute("data-cursor-label"));
      } else if (target.closest('a, button, [data-cursor="hover"]')) {
        setVariant("hover");
        setLabel(null);
      } else {
        setVariant("default");
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  // "inspect" temporarily maps to the same size as "hover" until its own
  // bracket-style cursor treatment is designed in a later phase.
  const size =
    variant === "hover" || variant === "inspect"
      ? 64
      : variant === "text"
        ? 88
        : 28;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border border-accent mix-blend-difference"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          opacity: variant === "text" ? 0.5 : 1,
        }}
        transition={{ type: "spring", damping: 22, stiffness: 260 }}
      />
      {variant === "inspect" && label && (
        <motion.span
          className="pointer-events-none fixed left-0 top-0 z-[100] whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.15em] text-accent"
          style={{
            x: ringX,
            y: ringY,
            translateX: "-50%",
            translateY: "180%",
          }}
        >
          {label}
        </motion.span>
      )}
    </>
  );
}
