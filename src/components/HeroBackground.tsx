"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useReady } from "@/lib/ready-context";
import { useIsMobile } from "@/lib/useIsMobile";

// Subtle mouse parallax cap, desktop-only — see MAX_SHIFT usage below.
const MAX_SHIFT = 12;

const GRAIN_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * Layered Hero backdrop built from the local /public/Hero_sec.jpg photo —
 * no external URL, no generated/placeholder image. Six stacked layers:
 * base image (subtle resting scale + pointer parallax) -> dark cinematic
 * overlay -> static neon-violet ambient lighting (additive blend, reads as
 * light hitting the scene rather than a color wash) -> vignette -> optional
 * hairline film grain -> a pointer-following ambient glow. Parallax/glow are
 * driven entirely by Framer Motion motion values (spring-smoothed), never
 * React state, so pointer movement causes zero re-renders. Disabled under
 * prefers-reduced-motion and on touch/mobile, where the layers still render
 * but hold their resting position.
 */
export default function HeroBackground() {
  const ready = useReady();
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const interactive = !isMobile && !prefersReducedMotion;

  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 55, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 55, damping: 18, mass: 0.4 });

  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glowOpacity = useMotionValue(0);
  const glowSpringX = useSpring(glowX, { stiffness: 40, damping: 22, mass: 0.6 });
  const glowSpringY = useSpring(glowY, { stiffness: 40, damping: 22, mass: 0.6 });
  const glowSpringOpacity = useSpring(glowOpacity, { stiffness: 30, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set((0.5 - px) * 2 * MAX_SHIFT);
    y.set((0.5 - py) * 2 * MAX_SHIFT);
    glowX.set(px * rect.width);
    glowY.set(py * rect.height);
    glowOpacity.set(1);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
    glowOpacity.set(0);
  };

  const fade = (delay: number, duration: number) => ({
    delay: prefersReducedMotion ? 0 : delay,
    duration: prefersReducedMotion ? 0 : duration,
    ease: [0.16, 1, 0.3, 1] as const,
  });

  return (
    <div
      ref={containerRef}
      onPointerMove={interactive ? handlePointerMove : undefined}
      onPointerLeave={interactive ? handlePointerLeave : undefined}
      className="absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Layer 1 — base local image: resting cinematic scale + pointer parallax */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={fade(0, 0.6)}
        style={{ x: springX, y: springY, scale: 1.04 }}
      >
        <Image
          src="/Hero_sec.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "50% 40%" }}
        />
      </motion.div>

      {/* Layer 2 — dark cinematic overlay, strong enough for typography contrast */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/50 to-black/78"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={fade(0.1, 0.5)}
      />

      {/* Layer 3 — static neon-violet ambient lighting, additive so it reads as
          light hitting the environment rather than a flat color wash */}
      <motion.div
        className="absolute inset-0"
        style={{ mixBlendMode: "screen" }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={fade(0.25, 0.7)}
      >
        <div className="absolute left-1/2 top-[42%] h-[55vh] w-[55vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.38)_0%,rgba(168,85,247,0)_70%)] blur-3xl" />
        <div className="absolute left-[15%] top-[28%] h-[35vh] w-[35vh] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28)_0%,rgba(139,92,246,0)_70%)] blur-3xl" />
        <div className="absolute right-[12%] top-[26%] h-[32vh] w-[32vh] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.18)_0%,rgba(217,70,239,0)_70%)] blur-3xl" />
      </motion.div>

      {/* Layer 4 — vignette, darkens edges/corners, keeps center readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,8,0)_35%,rgba(5,5,8,0.5)_75%,rgba(5,5,8,0.9)_100%)]" />

      {/* Optional — hairline film grain, kept extremely subtle */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: GRAIN_URL }}
      />

      {/* Layer 6 — pointer-following ambient glow, desktop + motion-safe only */}
      {interactive && (
        <motion.div
          className="pointer-events-none absolute h-[45vh] w-[45vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.26)_0%,rgba(168,85,247,0)_70%)] blur-3xl"
          style={{
            left: glowSpringX,
            top: glowSpringY,
            opacity: glowSpringOpacity,
            mixBlendMode: "screen",
          }}
        />
      )}
    </div>
  );
}
