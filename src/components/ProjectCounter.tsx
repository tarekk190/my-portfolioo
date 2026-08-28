"use client";

import { AnimatePresence, motion } from "framer-motion";

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectCounter({
  active,
  total,
}: {
  active: number;
  total: number;
}) {
  return (
    <div className="flex items-baseline gap-1.5 font-mono text-xs tracking-[0.2em] text-muted">
      <span className="relative inline-block h-[1.1em] w-[1.7em] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={active}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 text-accent"
          >
            {pad(active + 1)}
          </motion.span>
        </AnimatePresence>
      </span>
      <span aria-hidden="true">/</span>
      <span>{pad(total)}</span>
    </div>
  );
}
