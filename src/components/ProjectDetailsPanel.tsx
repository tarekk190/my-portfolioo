import type { RefObject } from "react";
import MagneticButton from "./MagneticButton";
import type { Project } from "@/data/projects";

export default function ProjectDetailsPanel({
  project,
  hasCta,
  isOpen,
  panelRef,
  foldRef,
  contentRef,
}: {
  project: Project;
  hasCta: boolean;
  isOpen: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  foldRef: RefObject<HTMLDivElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={panelRef}
      data-reveal-panel
      aria-hidden={!isOpen}
      className="invisible absolute inset-0 z-10 flex flex-col justify-end overflow-hidden bg-gradient-to-t from-background via-background/92 to-background/25 p-5 opacity-0 sm:p-8 lg:p-10"
    >
      <div
        ref={foldRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 to-transparent"
      />

      <div
        ref={contentRef}
        className={`invisible flex flex-col gap-3 opacity-0 sm:gap-4 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <h3 className="font-display text-4xl uppercase leading-none tracking-tight sm:text-6xl lg:text-7xl">
          {project.title}
        </h3>

        {project.tech.length > 0 && (
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line px-3.5 py-1.5 text-xs uppercase tracking-wide text-muted transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-background sm:px-4 sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <p className="max-w-xl text-sm text-muted sm:max-w-2xl sm:text-base lg:text-lg">
          {project.description}
        </p>

        {hasCta && (
          <div className="mt-2 flex gap-4 sm:mt-3">
            {project.github && (
              <MagneticButton>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="rounded-full border border-line px-6 py-3 text-xs uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  GitHub
                </a>
              </MagneticButton>
            )}
            {project.live && (
              <MagneticButton>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-80 sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  Live Project
                </a>
              </MagneticButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
