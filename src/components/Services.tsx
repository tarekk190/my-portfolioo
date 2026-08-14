"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { services, type Service } from "@/data/services";

const EASE = [0.16, 1, 0.3, 1] as const;

function ServicePanel({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  // Wide band around viewport center — treats a panel as "handed off to"
  // once it settles into its sticky resting position, in either scroll
  // direction, without re-firing continuously while it stays pinned there.
  const isActive = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const [flash, setFlash] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isActive) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFlash(true);
    const t = setTimeout(() => setFlash(false), prefersReducedMotion ? 10 : 300);
    return () => clearTimeout(t);
  }, [isActive, prefersReducedMotion]);

  return (
    <div
      className="group relative border-t border-line bg-background py-20 md:sticky md:top-0 md:flex md:min-h-screen md:items-center md:py-0"
      style={{ zIndex: index + 1 }}
    >
      <div
        ref={ref}
        className="relative w-full overflow-hidden px-6 sm:px-10 lg:px-16"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none font-mono font-medium leading-none text-foreground/[0.035]"
          style={{ fontSize: "min(32vw, 22rem)" }}
        >
          {service.number}
        </span>

        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.4, ease: EASE }}
          className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10"
        >
          <div className="flex items-center gap-3 lg:col-span-2 lg:flex-col lg:items-start lg:gap-4">
            <span className="font-mono text-sm text-accent transition-opacity duration-300 group-hover:opacity-70">
              {service.number}
            </span>
            <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.65rem] uppercase tracking-wide text-muted-dim lg:flex-col lg:gap-1">
              {service.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div
            className="bracket-frame inline-block lg:col-span-6"
            data-bracket={flash ? "flash" : undefined}
          >
            <h3 className="font-display text-3xl uppercase leading-[0.95] tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-5xl lg:text-6xl">
              {service.title}
            </h3>
          </div>

          <p className="text-sm text-muted sm:text-base lg:col-span-4">
            {service.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative">
      <div className="px-6 pb-10 pt-28 sm:px-10 lg:px-16 lg:pt-40">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          {"// SERVICES"}
        </span>
        <h2 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          What I do
        </h2>
      </div>

      <div className="relative">
        {services.map((service, index) => (
          <ServicePanel key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
