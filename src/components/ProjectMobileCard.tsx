"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import type { Project } from "@/data/projects";

export default function ProjectMobileCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-2xl text-accent">0{index + 1}</span>
        <span className="text-xs uppercase tracking-[0.3em] text-muted">
          {project.category}
        </span>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-bg-elevated">
        {project.images?.ready ? (
          <Image
            src={project.images.hero}
            alt={`${project.title} — main interface`}
            fill
            sizes="90vw"
            className="object-cover"
            priority={index === 0}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="select-none font-display text-4xl uppercase text-foreground/[0.08]">
              {project.title}
            </span>
          </div>
        )}
      </div>

      <h3 className="font-display text-3xl uppercase leading-none tracking-tight">
        {project.title}
      </h3>

      <p className="text-sm leading-relaxed text-muted">{project.description}</p>

      {project.tech.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line px-3 py-1.5 text-[0.65rem] uppercase tracking-wide text-muted-dim"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {(project.live || project.github) && (
        <div className="mt-1 flex gap-4">
          {project.live && (
            <MagneticButton>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.2em] text-background"
              >
                View Live
                <span aria-hidden="true">→</span>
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
    </motion.article>
  );
}
