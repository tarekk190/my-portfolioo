"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useReady } from "@/lib/ready-context";
import { useIsMobile } from "@/lib/useIsMobile";
import MagneticButton from "./MagneticButton";
import HeroBackground from "./HeroBackground";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tarek-helal1",
    icon: LinkedinIcon,
  },
  { label: "GitHub", href: "https://github.com/tarekk190", icon: GithubIcon },
  { label: "WhatsApp", href: "https://wa.me/201211188849", icon: WhatsappIcon },
];

// No verified CV asset exists in the project yet (see Phase 2/5 notes).
// Flip this to the real path (e.g. "/resume.pdf") once the file is added
// to public/ — the CTA below renders a clearly inert state until then,
// never a dead link.
const CV_PATH: string | null = null;

export default function Hero() {
  const ready = useReady();
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();

  const badgeRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const nameLine1Ref = useRef<HTMLSpanElement>(null);
  const nameLine2Ref = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);

  // Pre-reveal state, applied as soon as the Hero mounts — independent of
  // `ready` — so nothing is visible while the Preloader curtain is still up.
  useEffect(() => {
    const fadeTargets = [
      badgeRef.current,
      locationRef.current,
      subtitleRef.current,
      ctaRef.current,
      contactRef.current,
    ].filter(Boolean) as HTMLElement[];
    const nameTargets = [nameLine1Ref.current, nameLine2Ref.current].filter(
      Boolean
    ) as HTMLElement[];

    if (prefersReducedMotion) {
      gsap.set(fadeTargets, { opacity: 1, y: 0 });
      gsap.set(nameTargets, { yPercent: 0 });
      if (scrollRef.current) gsap.set(scrollRef.current, { opacity: 1 });
      return;
    }

    gsap.set(fadeTargets, { opacity: 0, y: 16 });
    gsap.set(nameTargets, { yPercent: 100 });
    if (scrollRef.current) gsap.set(scrollRef.current, { opacity: 0 });
  }, [prefersReducedMotion]);

  // Entrance choreography — fires once the Preloader hands off via `ready`.
  // Tight overlapping timeline (GSAP, not ScrollTrigger) mirroring the
  // reference's confirmed stagger/overlap/easing behavior: ~0.05s stagger,
  // later segments starting before earlier ones finish, power1/2/4 eases.
  useEffect(() => {
    if (!ready) return;

    const fadeTargets = [
      badgeRef.current,
      locationRef.current,
      subtitleRef.current,
      ctaRef.current,
      contactRef.current,
      scrollRef.current,
    ].filter(Boolean) as HTMLElement[];
    const nameTargets = [nameLine1Ref.current, nameLine2Ref.current].filter(
      Boolean
    ) as HTMLElement[];

    if (prefersReducedMotion) {
      gsap.set(fadeTargets, { opacity: 1, y: 0 });
      gsap.set(nameTargets, { yPercent: 0 });
      return;
    }

    // Shorter, less staggered entrance on mobile — same choreography, tuned
    // pacing, no pointer/parallax cost.
    const scale = isMobile ? 0.75 : 1;
    const d = (seconds: number) => Number((seconds * scale).toFixed(3));

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    tl.to(badgeRef.current, { opacity: 1, y: 0, duration: d(0.5) })
      .to(
        locationRef.current,
        { opacity: 1, y: 0, duration: d(0.5) },
        `<+=${d(0.05)}`
      )
      .to(
        nameTargets,
        {
          yPercent: 0,
          duration: d(0.8),
          ease: "power4.inOut",
          stagger: d(0.05),
        },
        `-=${d(0.3)}`
      )
      .to(
        subtitleRef.current,
        { opacity: 1, y: 0, duration: d(0.6), ease: "power2.inOut" },
        `-=${d(0.5)}`
      )
      .to(
        ctaRef.current,
        { opacity: 1, y: 0, duration: d(0.5), ease: "power2.inOut" },
        `-=${d(0.35)}`
      )
      .to(
        contactRef.current,
        { opacity: 1, y: 0, duration: d(0.5), ease: "power1.inOut" },
        `-=${d(0.3)}`
      )
      .to(
        scrollRef.current,
        { opacity: 1, duration: d(0.5), ease: "power1.inOut" },
        `-=${d(0.25)}`
      );

    // Continuous falling-arrow loop — reproduces the reference's confirmed
    // scrollArrowLoop keyframes (translateY -120% -> 0% (dwell) -> 120%,
    // 3s, infinite) via GSAP percentage keyframes instead of CSS.
    const loop = arrowRef.current
      ? gsap.to(arrowRef.current, {
          keyframes: {
            "0%": { yPercent: -120 },
            "30%": { yPercent: 0 },
            "70%": { yPercent: 0 },
            "100%": { yPercent: 120 },
          },
          duration: 3,
          repeat: -1,
          ease: "power1.inOut",
        })
      : undefined;

    return () => {
      tl.kill();
      loop?.kill();
    };
  }, [ready, prefersReducedMotion, isMobile]);

  return (
    <section
      id="hero"
      style={{ "--hero-violet": "#a78bfa" } as React.CSSProperties}
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 pb-10 pt-32 sm:px-10 sm:pt-36 lg:px-16"
    >
      <HeroBackground />

      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between">
          <div
            ref={badgeRef}
            className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted sm:text-xs"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--hero-violet)]" />
            Available for Work &amp; Freelance
          </div>

          <div
            ref={locationRef}
            className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted-dim sm:text-xs"
          >
            Alexandria, Egypt
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="inline-block">
            <h1 className="font-display uppercase leading-[0.85] tracking-tight text-foreground">
              <span className="block overflow-hidden">
                <span
                  ref={nameLine1Ref}
                  className="block text-[15vw] sm:text-[11vw] lg:text-[7vw]"
                >
                  Tarek
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  ref={nameLine2Ref}
                  className="block text-[15vw] sm:text-[11vw] lg:text-[7vw]"
                >
                  Helal
                </span>
              </span>
            </h1>
          </div>

          <div className="flex flex-col items-start gap-8 lg:items-end lg:pb-2 lg:text-right">
            <p ref={subtitleRef} className="text-sm text-muted sm:text-base">
              Frontend Developer | React.js Developer
            </p>

            <div
              ref={ctaRef}
              className="flex flex-col items-start gap-3 lg:items-end"
            >
              <MagneticButton className="inline-block">
                {CV_PATH ? (
                  <a
                    href={CV_PATH}
                    download
                    className="inline-flex items-center gap-3 rounded-full border border-line px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-[var(--hero-violet)] hover:text-[var(--hero-violet)] hover:shadow-[0_0_24px_rgba(167,139,250,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--hero-violet)] focus-visible:outline-offset-4"
                  >
                    Download CV
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="CV asset not yet available"
                    className="inline-flex cursor-not-allowed items-center gap-3 rounded-full border border-line px-8 py-4 text-xs uppercase tracking-[0.25em] text-muted opacity-60"
                  >
                    Download CV
                  </button>
                )}
              </MagneticButton>
              <span className="font-mono text-[0.6rem] text-muted-dim">
                {CV_PATH ? "cv.pdf" : "cv.pdf — pending"}
              </span>
            </div>

            <div ref={contactRef} className="flex flex-col items-start gap-3 lg:items-end">
              <a
                href="mailto:tatrkhelal@gmail.com"
                className="font-mono text-xs text-muted transition-colors duration-300 hover:text-[var(--hero-violet)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--hero-violet)] focus-visible:outline-offset-4"
              >
                <span className="text-muted-dim">email:</span>{" "}
                tatrkhelal@gmail.com
              </a>
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    data-cursor="hover"
                    className="text-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-[var(--hero-violet)] hover:drop-shadow-[0_0_6px_rgba(167,139,250,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--hero-violet)] focus-visible:outline-offset-4"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex flex-col items-center gap-3 self-center"
        >
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted">
            scroll
          </span>
          <span className="relative h-10 w-5 overflow-hidden">
            <ArrowDown
              ref={arrowRef}
              className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 text-[var(--hero-violet)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </section>
  );
}
