"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import ProjectInfoColumn from "./ProjectInfoColumn";
import ProjectVisualCard from "./ProjectVisualCard";
import ProjectMobileCard from "./ProjectMobileCard";
import { projects } from "@/data/projects";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = projects.length;

  // Pure CSS `position: sticky` drives the pin below (not a JS scroll-jack),
  // so native wheel/touch scrolling is untouched — `scrollYProgress` just
  // observes it to know how far through the pinned range we are.
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Elastic/rubber-band overscroll (trackpads, iOS Safari) can momentarily
  // push the raw value a hair outside [0, 1] at either end of the pinned
  // range. Re-clamping here — once, at the source — guarantees every
  // consumer below (the index calculation and every card's own
  // useTransform) always sees a value inside [0, 1], so the last project
  // holds instead of the index transiently reading as out of range.
  const scrollYProgress = useTransform(rawScrollYProgress, [0, 1], [0, 1], {
    clamp: true,
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const clampedValue = Math.min(Math.max(value, 0), 1);
    const calculatedIndex = Math.floor(clampedValue * total);
    const index = Math.min(Math.max(calculatedIndex, 0), total - 1);
    setActiveIndex((prev) => (prev === index ? prev : index));
  });

  return (
    <section id="projects" className="relative">
      <div className="px-6 pb-10 pt-28 sm:px-10 lg:px-16 lg:pt-40">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          {"// SELECTED WORK"}
        </span>
        <h2 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          Selected Projects
        </h2>
      </div>

      {/* Desktop: pinned parallax showcase */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: `calc(100vh * ${total})` }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden px-16">
          <div className="grid h-[80%] w-full grid-cols-[38%_1fr] gap-12 xl:grid-cols-[35%_1fr]">
            <ProjectInfoColumn projects={projects} activeIndex={activeIndex} />

            <div className="relative h-full w-full">
              {projects.map((project, i) => (
                <ProjectVisualCard
                  key={project.id}
                  project={project}
                  index={i}
                  total={total}
                  scrollYProgress={scrollYProgress}
                  isActive={i === activeIndex}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: natural stacked flow, no pinning */}
      <div className="flex flex-col gap-16 px-6 pb-24 sm:px-10 lg:hidden">
        {projects.map((project, i) => (
          <ProjectMobileCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
