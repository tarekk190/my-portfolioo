"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { whatIDoSections } from "@/data/services";

export default function WhatIDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const openIndex = (index: number, animate = true) => {
    if (animate && activeRef.current === index) return;
    const prevIndex = activeRef.current;
    activeRef.current = index;
    setActiveIndex(index);

    if (!animate) {
      bodyRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, i === index ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 });
      });
      return;
    }

    const prevEl = bodyRefs.current[prevIndex];
    const nextEl = bodyRefs.current[index];
    if (prevEl) {
      gsap.to(prevEl, { height: 0, opacity: 0, duration: 0.5, ease: "signature" });
    }
    if (nextEl) {
      gsap.to(nextEl, { height: "auto", opacity: 1, duration: 0.6, ease: "signature", delay: 0.08 });
    }
  };

  useEffect(() => {
    openIndex(0, false);
  }, []);

  // Scroll-driven storytelling interaction: on desktop the section pins
  // just clear of the fixed Navbar and the scroll position itself scrubs
  // through the three services in sequence before releasing back into
  // normal page flow. On mobile/tablet, pinning the viewport is a bad
  // pattern (address-bar jank, no room to breathe) — instead each item
  // auto-opens as it scrolls into a comfortable reading band, using the
  // exact same `openIndex` transition, no scroll-jacking involved.
  // `prefers-reduced-motion` skips all of this and falls back to the
  // plain click-to-open accordion above.
  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      { isDesktop: "(min-width: 1024px)", isMobile: "(max-width: 1023px)" },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };

        if (isDesktop) {
          const trigger = ScrollTrigger.create({
            trigger: section,
            start: "top 96",
            end: () => `+=${window.innerHeight * 2.4}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.6,
            onUpdate: (self) => {
              const next = Math.min(
                whatIDoSections.length - 1,
                Math.floor(self.progress * whatIDoSections.length)
              );
              if (next !== activeRef.current) openIndex(next);
            },
          });
          return () => trigger.kill();
        }

        // Mobile/tablet gets a lighter touch: no pin, just the scroll
        // position itself mapped to a stage, via a plain native scroll
        // listener rather than a second pinned ScrollTrigger. Anchored to
        // the always-stable first item (nothing above it in the list can
        // ever change size) with a fixed viewport-multiple distance, so
        // opening/closing accordion bodies below it never perturbs the
        // range.
        const anchor = itemRefs.current[0];
        if (!anchor) return;

        const anchorTop = anchor.getBoundingClientRect().top + window.scrollY;
        const start = anchorTop - window.innerHeight * 0.75;
        const end = start + window.innerHeight * 1.6;

        const handleScroll = () => {
          const progress = gsap.utils.clamp(0, 1, (window.scrollY - start) / (end - start));
          const next = Math.min(
            whatIDoSections.length - 1,
            Math.floor(progress * whatIDoSections.length)
          );
          if (next !== activeRef.current) openIndex(next);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
      }
    );

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const activeSection = whatIDoSections[activeIndex];

  return (
    <section
      id="what-i-do"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-background px-6 py-24 sm:px-10 sm:py-28 lg:px-16 lg:py-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        <div className="lg:col-span-7">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            {"// SERVICES"}
          </span>
          <h2 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
            What I do
          </h2>
          <p className="mt-5 max-w-2xl text-sm text-muted sm:text-base">
            Three core disciplines, one shipped standard — open each one to
            see how it works in practice.
          </p>

          <div className="mt-10 w-full border-t border-line lg:mt-14">
            {whatIDoSections.map((section, i) => {
              const isActive = activeIndex === i;

              return (
                <div
                  key={section.id}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="border-b border-line"
                >
                  <button
                    type="button"
                    onClick={() => openIndex(i)}
                    aria-expanded={isActive}
                    aria-controls={`${section.id}-body`}
                    className="group flex w-full cursor-pointer items-baseline gap-4 py-4 text-left sm:gap-6 lg:py-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-500 ease-out ${
                        isActive
                          ? "scale-100 bg-accent shadow-[0_0_10px_2px_rgba(217,255,63,0.55)]"
                          : "scale-75 bg-muted-dim"
                      }`}
                    />
                    <span
                      className={`shrink-0 font-mono text-xl transition-colors duration-500 sm:text-2xl lg:text-3xl ${
                        isActive ? "text-accent" : "text-muted-dim"
                      }`}
                    >
                      {section.number}
                    </span>
                    <h3
                      className={`font-display uppercase leading-none tracking-tight transition-all duration-500 ease-out ${
                        isActive
                          ? "text-3xl text-foreground sm:text-4xl lg:text-5xl"
                          : "text-xl text-muted sm:text-2xl lg:text-3xl"
                      } group-hover:text-foreground`}
                    >
                      {section.title}
                    </h3>
                  </button>

                  <div
                    id={`${section.id}-body`}
                    ref={(el) => {
                      bodyRefs.current[i] = el;
                    }}
                    className="overflow-hidden"
                    style={{ height: 0, opacity: 0 }}
                  >
                    <div className="max-w-2xl pb-5 pl-[1.65rem] sm:pl-[2.1rem] lg:pb-6 lg:pl-[2.6rem]">
                      <p className="text-sm text-muted sm:text-base lg:text-lg">
                        {section.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.65rem] uppercase tracking-wide text-muted-dim">
                        {section.tech.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Decorative right column — a ghosted echo of the active service's
            number plus a hairline divider and a faint technical grid, all
            drawn from tokens already used elsewhere (border-line, the
            giant-faded-numeral motif, the accent dot). Not a new visual
            language, just filling the column intentionally. */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="absolute inset-y-0 left-0 w-px bg-line" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-fg) 1px, transparent 1px), linear-gradient(90deg, var(--color-fg) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              opacity: 0.05,
              maskImage: "linear-gradient(to left, black 55%, transparent)",
              WebkitMaskImage: "linear-gradient(to left, black 55%, transparent)",
            }}
          />

          <div className="relative flex h-full min-h-[22rem] items-center justify-end overflow-hidden pl-12 xl:pl-16">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSection.id}
                initial={{ opacity: 0, scale: 0.94, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.97, y: -8, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="select-none font-mono text-[9rem] font-medium leading-none text-foreground/[0.06] xl:text-[12rem]"
              >
                {activeSection.number}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="absolute bottom-0 right-0 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSection.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeSection.title}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
