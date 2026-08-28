"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import ProjectCounter from "./ProjectCounter";
import type { Project } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProjectInfoColumn({
  projects,
  activeIndex,
}: {
  projects: Project[];
  activeIndex: number;
}) {
  const project = projects[activeIndex];
  const prefersReducedMotion = useReducedMotion();
  const offset = prefersReducedMotion ? 0 : 22;

  return (
    <div className="flex h-full flex-col justify-center gap-6">
      <ProjectCounter active={activeIndex} total={projects.length} />

      <div className="flex flex-col gap-2.5">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          {project.category}
        </span>

        {/* `popLayout` (not `wait`) — with `wait`, a fast scroll that advances
            the index again before the previous 0.55s exit/enter cycle
            finishes queues the transitions serially, so the text visibly
            lags behind the actual scroll position. `popLayout` lets the
            outgoing and incoming card animate concurrently (same pattern
            ProjectCounter already uses below), so the column always tracks
            the live index instead of catching up after the fact. */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: offset }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -offset }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex flex-col gap-4"
          >
            <h3 className="font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl xl:text-6xl">
              {project.title}
            </h3>

            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {project.description}
            </p>

            {project.tech.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                className="flex flex-wrap gap-2"
              >
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-3 py-1.5 text-[0.65rem] uppercase tracking-wide text-muted-dim"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            )}

            {(project.live || project.github) && (
              <div className="mt-2 flex gap-4">
                {project.live && (
                  <MagneticButton>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.2em] text-background shadow-[0_0_24px_-6px_var(--color-accent)] transition-transform hover:scale-[1.03]"
                    >
                      View Live
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </a>
                  </MagneticButton>
                )}
                {project.github && (
                  <MagneticButton>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-xs uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
                    >
                      GitHub
                    </a>
                  </MagneticButton>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
