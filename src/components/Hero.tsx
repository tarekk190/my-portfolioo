"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useReady } from "@/lib/ready-context";
import { useIsMobile } from "@/lib/useIsMobile";
import { useLenis } from "@/lib/lenis-context";
import { useHeroPointer } from "@/hooks/useHeroPointer";
import MagneticButton from "./MagneticButton";
import HeroPortrait from "./HeroPortrait";
import HeroOrbitSystem from "./HeroOrbitSystem";
import HeroParticles from "./HeroParticles";
import HeroMouseGlow from "./HeroMouseGlow";
import HeroFloatingCards from "./HeroFloatingCards";
import { type SocialLink } from "./SocialDock";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons";

const HERO_STATS = [
  { value: 4, prefix: "+", suffix: "", label: "Years Experience" },
  { value: 15, prefix: "+", suffix: "", label: "Projects Built" },
  { value: 100, prefix: "", suffix: "%", label: "Client Satisfaction" },
];

// Standard GSAP number-counter recipe — tween a plain object and write the
// rounded value into the DOM node directly via onUpdate, rather than
// tweening `textContent` itself (not natively interpolable).
function animateCounter(el: HTMLElement | null, target: number, duration: number) {
  if (!el) return;
  const counter = { value: 0 };
  gsap.to(counter, {
    value: target,
    duration,
    ease: "power1.out",
    onUpdate: () => {
      el.textContent = Math.round(counter.value).toString();
    },
  });
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tarek-helal1",
    icon: LinkedinIcon,
    description: "Professional network",
  },
  {
    label: "GitHub",
    href: "https://github.com/tarekk190",
    icon: GithubIcon,
    description: "Code & projects",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/201211188849",
    icon: WhatsappIcon,
    description: "Quick chat",
  },
  {
    label: "Email",
    href: "mailto:tatrkhelal@gmail.com",
    icon: Mail,
    description: "Direct message",
  },
];

export default function Hero() {
  const ready = useReady();
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  const [contactOpen, setContactOpen] = useState(false);
  const talkButtonRef = useRef<HTMLButtonElement>(null);

  const statusRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const nameLine1Ref = useRef<HTMLSpanElement>(null);
  const nameLine2Ref = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Single shared pointer tracker for the whole Hero's parallax layers
  // (grid, orbit rings, particles, mouse glow, portrait tilt/translate) —
  // one listener pair, not one per layer. Off entirely on mobile/touch.
  const pointer = useHeroPointer(heroRef, { disabled: isMobile });
  const gridX = useTransform(pointer.x, [-0.5, 0.5], [-4, 4]);
  const gridY = useTransform(pointer.y, [-0.5, 0.5], [-3, 3]);

  // Pre-reveal state, applied as soon as the Hero mounts — independent of
  // `ready` — so nothing is visible while the Preloader curtain is still up.
  useEffect(() => {
    const fadeTargets = [
      statusRef.current,
      eyebrowRef.current,
      subtitleRef.current,
      ctaRef.current,
      statsRef.current,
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
  // Header badge and title lead; the portrait (see HeroPortrait, which
  // animates independently off the same `ready` flag with its own internal
  // delay) begins its slide-in/scan shortly after the title starts
  // revealing, then the floating badges follow, then the stats roll up.
  useEffect(() => {
    if (!ready) return;

    const fadeTargets = [
      statusRef.current,
      eyebrowRef.current,
      subtitleRef.current,
      ctaRef.current,
      statsRef.current,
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

    const tl = gsap.timeline({ defaults: { ease: "power2.out" }, delay: d(0.3) });

    tl.to(statusRef.current, { opacity: 1, y: 0, duration: d(0.5) })
      .to(
        eyebrowRef.current,
        { opacity: 1, y: 0, duration: d(0.45) },
        `-=${d(0.3)}`
      )
      .to(
        nameTargets,
        {
          yPercent: 0,
          duration: d(0.8),
          ease: "power4.inOut",
          stagger: d(0.05),
        },
        `-=${d(0.25)}`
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
        statsRef.current,
        {
          opacity: 1,
          y: 0,
          duration: d(0.5),
          ease: "power2.inOut",
          onStart: () => {
            counterRefs.current.forEach((el, i) => {
              animateCounter(el, HERO_STATS[i].value, d(1.1));
            });
          },
        },
        `-=${d(0.3)}`
      )
      .to(
        scrollRef.current,
        { opacity: 1, duration: d(0.5), ease: "power1.inOut" },
        `-=${d(0.25)}`
      );

    // Continuous falling-arrow loop.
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

  const handleNavigate =
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(href, { offset: -60, duration: 1.3 });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 pb-10 pt-32 sm:px-10 sm:pt-36 lg:px-16"
    >
      {/* Perspective grid backdrop — radial mask so it radiates smoothly
          from the center out rather than reading as a flat, uniform tile.
          Barely-there opacity breathing + a hair of pointer parallax keep
          it from reading as a static, printed texture. */}
      <motion.div
        aria-hidden="true"
        style={{
          x: gridX,
          y: gridY,
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
        }}
        className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#16a34a12_1px,transparent_1px),linear-gradient(to_bottom,#16a34a12_1px,transparent_1px)] bg-[size:4rem_4rem] motion-safe:animate-[grid-breathe_9s_ease-in-out_infinite]"
      />

      {!isMobile && !prefersReducedMotion && (
        <HeroMouseGlow ready={ready} glowX={pointer.glowX} glowY={pointer.glowY} />
      )}

      <div className="relative z-30 flex flex-1 flex-col justify-between">
        <div
          ref={statusRef}
          className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted sm:text-xs"
        >
          <span className="flex items-center gap-2">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available for Projects
          </span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
          <span className="text-muted-dim">Based in Alexandria, Egypt</span>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-6 lg:max-w-xl">
          <p
            ref={eyebrowRef}
            className="font-mono text-xs uppercase tracking-[0.3em] text-accent"
          >
            Frontend Developer | React.js Developer
          </p>

          <div className="inline-block">
            <h1 className="font-display uppercase leading-[0.85] tracking-tight">
              <span className="block overflow-hidden">
                <span
                  ref={nameLine1Ref}
                  className="text-shimmer block bg-clip-text text-[15vw] text-transparent drop-shadow-[0_0_25px_rgba(34,197,94,0.25)] sm:text-[11vw] lg:text-[7vw]"
                >
                  Tarek
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  ref={nameLine2Ref}
                  className="text-shimmer block bg-clip-text text-[15vw] text-transparent drop-shadow-[0_0_25px_rgba(34,197,94,0.25)] sm:text-[11vw] lg:text-[7vw]"
                >
                  Helal
                </span>
              </span>
            </h1>
          </div>

          <p ref={subtitleRef} className="max-w-md text-sm text-muted sm:text-base">
            Building modern digital experiences with code, design, and purpose.
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href="#projects"
                onClick={handleNavigate("#projects")}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-background transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(217,255,63,0.35)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
              >
                View Projects
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <button
                ref={talkButtonRef}
                type="button"
                onClick={() => setContactOpen((v) => !v)}
                aria-expanded={contactOpen}
                aria-label={contactOpen ? "Close contact panel" : "Open contact panel"}
                data-cursor="hover"
                className="inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.02] px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(217,255,63,0.12)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
              >
                Let&apos;s Talk
              </button>
            </MagneticButton>
          </div>

          <div
            ref={statsRef}
            className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-6"
          >
            {HERO_STATS.map((stat, i) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-2xl text-foreground sm:text-3xl">
                  {stat.prefix}
                  <span
                    ref={(el) => {
                      counterRefs.current[i] = el;
                    }}
                  >
                    {stat.value}
                  </span>
                  {stat.suffix}
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-dim">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div ref={scrollRef} className="flex flex-col items-center gap-3 self-center">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted">
            scroll
          </span>
          <span className="relative h-10 w-5 overflow-hidden">
            <ArrowDown
              ref={arrowRef}
              className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 text-accent"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>
        </div>
      </div>

      {/* Portrait stage — on mobile/tablet this is a real, correctly-sized
          block in normal document flow (so it always lands safely below the
          text/CTA/stats/scroll column, never overlapping it), giving the
          orbit rings/particles/portrait a shared containing block sized just
          for them instead of the ever-growing section. At `lg:` it collapses
          to `display: contents`, so it contributes no box of its own and
          every child's existing `lg:absolute` positioning resolves against
          the section exactly as before — desktop is untouched. */}
      <div className="relative mt-10 h-[52vh] sm:h-[62vh] lg:contents">
        <HeroOrbitSystem ready={ready} pointerX={pointer.x} pointerY={pointer.y} />
        <HeroParticles variant="back" ready={ready} pointerX={pointer.x} pointerY={pointer.y} />
        <HeroPortrait
          containerRef={heroRef}
          ready={ready}
          isMobile={isMobile}
          pointerX={pointer.x}
          pointerY={pointer.y}
        />
        <HeroParticles variant="front" ready={ready} pointerX={pointer.x} pointerY={pointer.y} />
      </div>

      <HeroFloatingCards
        ready={ready}
        pointerX={pointer.x}
        pointerY={pointer.y}
        socialLinks={SOCIAL_LINKS}
        contactOpen={contactOpen}
        onContactClose={() => setContactOpen(false)}
        talkButtonRef={talkButtonRef}
      />
    </section>
  );
}
