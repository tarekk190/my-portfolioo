"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { timeline } from "@/data/timeline";

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    gsap.set(line, { scaleY: 0 });

    const ctx = gsap.context(() => {
      gsap.to(line, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          end: "bottom 60%",
          scrub: 0.6,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      className="relative px-6 py-28 sm:px-10 lg:px-16 lg:py-40"
    >
      <div className="mb-16 sm:mb-24">
        <span className="text-xs uppercase tracking-[0.3em] text-muted">
          05 / Education
        </span>
        <h2 className="mt-4 font-display text-3xl uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          Education &amp; Professional Development
        </h2>
      </div>

      <div ref={containerRef} className="relative mx-auto max-w-3xl pl-10 sm:pl-14">
        <div className="absolute left-0 top-0 h-full w-px bg-line" />
        <div
          ref={lineRef}
          className="absolute left-0 top-0 h-full w-px origin-top bg-accent"
        />

        <div className="flex flex-col gap-20 sm:gap-28">
          {timeline.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                animate={{
                  boxShadow: prefersReducedMotion
                    ? "0 0 10px 3px rgba(217,255,63,0.5)"
                    : [
                        "0 0 4px 1px rgba(217,255,63,0.4)",
                        "0 0 14px 4px rgba(217,255,63,0.55)",
                        "0 0 4px 1px rgba(217,255,63,0.4)",
                      ],
                }}
                transition={{
                  scale: { duration: 0.5, delay: 0.15 },
                  boxShadow: prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -left-[2.65rem] top-1.5 h-3 w-3 rounded-full bg-accent sm:-left-[3.65rem]"
              />

              <span className="font-mono text-6xl text-foreground/10 sm:text-8xl">
                {entry.index}
              </span>

              <h3 className="mt-2 font-display text-2xl uppercase tracking-tight sm:text-3xl">
                {entry.title}
              </h3>

              {entry.subtitle && (
                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-1 font-display text-lg tracking-tight text-foreground/80 sm:text-xl"
                >
                  {entry.subtitle}
                </p>
              )}

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-sm uppercase tracking-[0.2em] text-accent">
                  {entry.meta}
                </p>
                {entry.period && (
                  <span className="font-mono text-xs text-muted-dim">
                    {entry.period}
                  </span>
                )}
              </div>

              {entry.breakdown && (
                <div className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:max-w-lg sm:grid-cols-3 sm:gap-x-10">
                  {entry.breakdown.map((item) => (
                    <div key={item.label} className="flex flex-col gap-1.5">
                      <span className="font-mono text-2xl text-accent sm:text-3xl">
                        {item.hours}
                      </span>
                      <span className="text-[0.65rem] uppercase tracking-[0.15em] text-muted">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
