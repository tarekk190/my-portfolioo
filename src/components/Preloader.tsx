"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const NAME = "TAREK HELAL";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = prefersReducedMotion ? 400 : 2200;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), prefersReducedMotion ? 100 : 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(onComplete, 900);
    return () => clearTimeout(t);
  }, [done, onComplete]);

  const letters = NAME.split("");

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-6 [perspective:800px] sm:gap-x-4"
            aria-hidden="true"
          >
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                className="font-display text-[13vw] font-medium uppercase leading-none text-foreground sm:text-[8vw] lg:text-[6.5vw]"
                initial={{ y: 50, opacity: 0, rotateX: -50 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{
                  delay: 0.25 + i * 0.045,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {letter === " " ? " " : letter}
              </motion.span>
            ))}
          </div>

          <p className="sr-only">Tarek Helal — Frontend Developer</p>

          <div className="absolute bottom-8 left-6 text-[0.65rem] uppercase tracking-[0.35em] text-muted sm:bottom-10 sm:left-10">
            Loading Experience
          </div>

          <div className="absolute bottom-8 right-6 font-display text-sm text-muted sm:bottom-10 sm:right-10">
            <span className="tabular-nums text-accent">{progress}</span>
            <span>%</span>
          </div>

          <div className="absolute bottom-0 left-0 h-px w-full bg-line">
            <motion.div
              className="h-full bg-accent"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
