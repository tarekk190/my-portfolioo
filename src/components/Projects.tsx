"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import ProjectPanel from "./ProjectPanel";
import { projects } from "@/data/projects";

export default function Projects() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const pinTarget = pinRef.current;
    const track = trackRef.current;
    if (!pinTarget || !track) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 1024px)": () => {
          const totalScroll = track.scrollWidth - window.innerWidth;
          // Stretches the scroll distance beyond the raw pixel width of the
          // track so each project lingers on screen longer (more "vertical
          // scroll space" per project) without changing the pinned panel's
          // own height or the horizontal travel distance.
          const SCROLL_STRETCH = 1.7;

          gsap.to(track, {
            x: -totalScroll,
            ease: "none",
            scrollTrigger: {
              trigger: pinTarget,
              start: "top top",
              end: () => `+=${totalScroll * SCROLL_STRETCH}`,
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                progressRef.current = self.progress;
              },
            },
          });
        },
      });
    }, pinTarget);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="relative overflow-hidden">
      <div className="px-6 pb-10 pt-28 sm:px-10 lg:px-16 lg:pt-40">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          {"// SELECTED WORK"}
        </span>
        <h2 className="mt-3 font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          Selected Projects
        </h2>
      </div>

      <div ref={pinRef} className="relative">
        <div
          ref={trackRef}
          className="flex flex-col lg:h-screen lg:w-[400vw] lg:flex-row"
        >
          {projects.map((project, i) => (
            <ProjectPanel
              key={project.id}
              project={project}
              index={i}
              progressRef={progressRef}
              totalPanels={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
