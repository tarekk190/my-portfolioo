"use client";

import type { RefObject } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import MagneticButton from "./MagneticButton";
import ProjectDetailsPanel from "./ProjectDetailsPanel";
import { useUnfurlReveal } from "@/hooks/useUnfurlReveal";
import type { Project } from "@/data/projects";

const IphoneMockupScene = dynamic(() => import("./IphoneMockupScene"), {
  ssr: false,
});

function ProjectVisual({
  project,
  progressRef,
  index,
  totalPanels,
  hasCta,
  showOverlay,
  triggerRef,
  panelRef,
  foldRef,
  contentRef,
  isOpen,
}: {
  project: Project;
  progressRef?: { current: number };
  index: number;
  totalPanels: number;
  hasCta: boolean;
  showOverlay: boolean;
  triggerRef: RefObject<HTMLDivElement | null>;
  panelRef: RefObject<HTMLDivElement | null>;
  foldRef: RefObject<HTMLDivElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
  isOpen: boolean;
}) {
  if (project.featured) {
    return (
      <div
        ref={triggerRef}
        className="relative mx-auto min-h-0 w-full max-w-3xl flex-1 overflow-hidden rounded-2xl border border-line bg-bg-elevated sm:max-w-4xl lg:max-w-6xl xl:max-w-7xl"
      >
        <IphoneMockupScene
          progressRef={progressRef}
          index={index}
          total={totalPanels}
        />
        {showOverlay && (
          <ProjectDetailsPanel
            project={project}
            hasCta={hasCta}
            isOpen={isOpen}
            panelRef={panelRef}
            foldRef={foldRef}
            contentRef={contentRef}
          />
        )}
      </div>
    );
  }

  if (project.images) {
    const { hero, gallery, ready } = project.images;
    return (
      <div
        ref={triggerRef}
        className="group/visual mx-auto flex w-full min-h-0 max-w-3xl flex-1 flex-col gap-3 sm:max-w-4xl sm:gap-4 lg:max-w-6xl lg:gap-5 xl:max-w-7xl"
      >
        <div
          className="relative min-h-0 w-full flex-1 overflow-hidden rounded-2xl border border-line bg-bg-elevated"
          data-cursor="inspect"
          data-cursor-label={project.cursorLabel}
        >
          {ready ? (
            <Image
              src={hero}
              alt={`${project.title} — main interface`}
              fill
              sizes="(min-width: 1280px) 1280px, (min-width: 1024px) 1152px, (min-width: 640px) 896px, 90vw"
              className="object-cover grayscale transition-all duration-500 group-hover/visual:scale-105 group-hover/visual:grayscale-0 group-active/visual:grayscale-0"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-dim">
                Screenshot pending
              </span>
              <span className="font-mono text-[0.6rem] text-muted-dim/70">
                {hero}
              </span>
            </div>
          )}

          {showOverlay && (
            <ProjectDetailsPanel
              project={project}
              hasCta={hasCta}
              isOpen={isOpen}
              panelRef={panelRef}
              foldRef={foldRef}
              contentRef={contentRef}
            />
          )}
        </div>

        {gallery && gallery.length > 0 && (
          <div className="grid shrink-0 grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {gallery.map((src) => (
              <div
                key={src}
                className="group/thumb relative h-20 overflow-hidden rounded-lg border border-line bg-bg-elevated sm:h-24 lg:h-24 xl:h-28"
              >
                {ready ? (
                  <Image
                    src={src}
                    alt={`${project.title} — interface detail`}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 280px, 30vw"
                    className="object-cover grayscale transition-all duration-500 group-hover/thumb:grayscale-0"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-1">
                    <span className="font-mono text-[0.5rem] text-muted-dim/60">
                      {src.split("/").pop()}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={triggerRef}
      className="relative mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-hidden rounded-2xl border border-line bg-bg-elevated sm:max-w-4xl lg:max-w-6xl xl:max-w-7xl"
      data-cursor="inspect"
      data-cursor-label={project.cursorLabel}
    >
      <span className="select-none font-display text-5xl uppercase text-foreground/[0.08] sm:text-7xl lg:text-8xl">
        {project.title}
      </span>
      {showOverlay && (
        <ProjectDetailsPanel
          project={project}
          hasCta={hasCta}
          isOpen={isOpen}
          panelRef={panelRef}
          foldRef={foldRef}
          contentRef={contentRef}
        />
      )}
    </div>
  );
}

export default function ProjectPanel({
  project,
  index,
  progressRef,
  totalPanels,
}: {
  project: Project;
  index: number;
  progressRef?: { current: number };
  totalPanels: number;
}) {
  const hasCta = Boolean(project.live || project.github);
  const { triggerRef, panelRef, foldRef, contentRef, isOpen, capability } =
    useUnfurlReveal();
  const showOverlay = capability === "hover";
  // Default to the static block until capability resolves (safe, content
  // is never hidden), and keep it on touch devices permanently.
  const showStatic = !showOverlay;

  return (
    <article className="project-panel group relative flex h-screen w-full shrink-0 flex-col gap-3 overflow-hidden border-t border-line px-6 py-12 sm:gap-4 sm:px-10 sm:py-14 lg:w-screen lg:gap-4 lg:px-16 lg:py-10 xl:py-12">
      <div className="flex shrink-0 items-start justify-between">
        <span className="font-mono text-3xl text-accent sm:text-4xl lg:text-5xl">
          0{index + 1}
        </span>
        <span className="text-right text-xs uppercase tracking-[0.3em] text-muted sm:text-sm lg:text-base">
          {project.category}
        </span>
      </div>

      <ProjectVisual
        project={project}
        progressRef={progressRef}
        index={index}
        totalPanels={totalPanels}
        hasCta={hasCta}
        showOverlay={showOverlay}
        triggerRef={triggerRef}
        panelRef={panelRef}
        foldRef={foldRef}
        contentRef={contentRef}
        isOpen={isOpen}
      />

      {showStatic && (
        <div className="flex shrink-0 flex-col gap-3 sm:gap-4 lg:gap-4">
          <h3 className="font-display text-5xl uppercase leading-none tracking-tight sm:text-7xl lg:text-8xl">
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

          <div>
            <p className="max-w-xl pt-1 text-sm text-muted line-clamp-2 sm:max-w-2xl sm:text-base sm:line-clamp-3">
              {project.description}
            </p>
            {hasCta && (
              <div className="mt-4 flex gap-4 sm:mt-5">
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
      )}
    </article>
  );
}
