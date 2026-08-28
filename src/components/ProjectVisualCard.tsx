"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useTilt } from "@/hooks/useTilt";
import type { Project } from "@/data/projects";

const IphoneMockupScene = dynamic(() => import("./IphoneMockupScene"), {
  ssr: false,
});

interface ProjectVisualCardProps {
  project: Project;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  isActive: boolean;
}

export default function ProjectVisualCard({
  project,
  index,
  total,
  scrollYProgress,
  isActive,
}: ProjectVisualCardProps) {
  const segment = 1 / total;
  // Entrance ties to the PREVIOUS card's active window (this card slides up
  // while it's yielding); exit ties to the NEXT card's active window (this
  // card recedes/dims while the next one takes over). The first card has no
  // entrance leg and the last has no exit leg — each `useTransform` below is
  // still called unconditionally (same hook, every render for this
  // instance), only the length/content of the range arrays varies, which is
  // fine since that's plain data, not a hook call.
  const points: number[] = [];
  const yValues: string[] = [];
  const scaleValues: number[] = [];
  const opacityValues: number[] = [];

  if (index > 0) {
    points.push((index - 1) * segment);
    yValues.push("14%");
    scaleValues.push(0.94);
    opacityValues.push(0);
  }

  points.push(index * segment);
  yValues.push("0%");
  scaleValues.push(1);
  opacityValues.push(1);

  if (index < total - 1) {
    points.push((index + 1) * segment);
    yValues.push("-6%");
    scaleValues.push(0.95);
    opacityValues.push(0.35);
  }

  // Guard against a degenerate single-point range (only possible if `total`
  // were 1) — useTransform needs at least two breakpoints.
  if (points.length < 2) {
    points.push(points[0] + 1);
    yValues.push(yValues[0]);
    scaleValues.push(scaleValues[0]);
    opacityValues.push(opacityValues[0]);
  }

  // `clamp: true` (Framer's default, made explicit here) means progress
  // outside this card's own [points[0], points[last]] window holds at the
  // nearest edge value rather than extrapolating — e.g. the last card's
  // range ends at settlePoint, so anything from there through 1 (including
  // any overscroll) stays pinned at its fully-settled y/scale/opacity.
  const y = useTransform(scrollYProgress, points, yValues, { clamp: true });
  const scale = useTransform(scrollYProgress, points, scaleValues, {
    clamp: true,
  });
  const opacity = useTransform(scrollYProgress, points, opacityValues, {
    clamp: true,
  });

  const {
    ref: tiltRef,
    rotateX,
    rotateY,
    handlePointerMove,
    handlePointerLeave,
  } = useTilt(6);

  return (
    <motion.div
      style={{ y, scale, opacity, zIndex: index }}
      className="absolute inset-0 flex items-center justify-center will-change-transform"
    >
      <div className="relative h-[80%] w-[92%]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 -z-10 rounded-[2.5rem] opacity-40 blur-3xl"
          style={{ background: project.accentColor ?? "var(--color-accent)" }}
        />

        {project.featured ? (
          <div className="relative h-full w-full overflow-hidden rounded-3xl border border-line bg-bg-elevated">
            {/* WebGL scene runs a continuous useFrame render loop — every
                card in the pin is always mounted, so without this guard an
                inactive/off-screen featured card would keep rendering
                forever, burning GPU/CPU for nothing the user can see. */}
            {isActive && <IphoneMockupScene />}
          </div>
        ) : project.images ? (
          <motion.div
            ref={tiltRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            className="group/card relative h-full w-full overflow-hidden rounded-3xl border border-line bg-bg-elevated/90 shadow-2xl shadow-black/40 backdrop-blur-sm"
          >
            {project.images.ready ? (
              <Image
                src={project.images.hero}
                alt={`${project.title} — main interface`}
                fill
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-cover grayscale transition-all duration-700 group-hover/card:scale-105 group-hover/card:grayscale-0"
                priority={index === 0}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-dim">
                  Screenshot pending
                </span>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-line bg-bg-elevated">
            <span className="select-none font-display text-6xl uppercase text-foreground/[0.08] sm:text-8xl">
              {project.title}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
