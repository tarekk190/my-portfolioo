"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import RevealText from "./RevealText";

export default function About() {
  const numeralRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const numeral = numeralRef.current;
    const section = sectionRef.current;
    if (!numeral || !section) return;

    const ctx = gsap.context(() => {
      gsap.to(numeral, {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-28 sm:px-10 lg:px-16 lg:py-40"
    >
      <div
        ref={numeralRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-0 select-none font-display text-[38vw] font-medium leading-none text-foreground/[0.03] sm:text-[26vw]"
      >
        02
      </div>

      <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <span className="text-xs uppercase tracking-[0.3em] text-muted">
            02 / About
          </span>
        </div>

        <div className="lg:col-span-9">
          <RevealText
            as="h2"
            by="lines"
            className="font-display text-3xl leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl"
          >
            From a Commerce degree at Tanta University to a Front-end Diploma
            at Route Academy — my path into code wasn&apos;t conventional,
            but it sharpened the way I see products.
          </RevealText>

          <RevealText
            as="p"
            by="words"
            className="mt-10 max-w-2xl text-base text-muted sm:text-lg"
          >
            Today I build responsive, user-friendly web apps with clean
            design, strong performance, and seamless API integration —
            shipping real products, not just prototypes.
          </RevealText>
        </div>
      </div>
    </section>
  );
}
