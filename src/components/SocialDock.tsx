"use client";

import type { ComponentType } from "react";
import MagneticButton from "./MagneticButton";

export interface SocialLink {
  label: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
  description?: string;
}

// Shared social-links dock — real, focusable links (no decorative-only
// icons). `orientation` controls both the flex direction and which side the
// hover/focus tooltip appears on, so the tooltip never gets clipped by the
// viewport edge the dock sits against (left edge for vertical, above for
// horizontal).
export default function SocialDock({
  links,
  orientation = "vertical",
  className = "",
}: {
  links: SocialLink[];
  orientation?: "vertical" | "horizontal";
  className?: string;
}) {
  const isVertical = orientation === "vertical";

  return (
    <div
      className={`flex ${isVertical ? "flex-col items-center gap-4" : "flex-row items-center gap-3"} ${className}`}
    >
      {links.map((link) => (
        <MagneticButton key={link.label} strength={0.4} className="group/dock relative">
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            data-cursor="hover"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:border-accent hover:text-accent hover:shadow-[0_0_16px_rgba(217,255,63,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          >
            <link.icon size={16} />
          </a>
          <span
            role="tooltip"
            className={`pointer-events-none absolute z-40 whitespace-nowrap rounded-full border border-line bg-bg-elevated px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted opacity-0 transition-opacity duration-200 group-hover/dock:opacity-100 group-focus-within/dock:opacity-100 ${
              isVertical
                ? "left-full top-1/2 ml-3 -translate-y-1/2"
                : "bottom-full left-1/2 mb-3 -translate-x-1/2"
            }`}
          >
            {link.label}
          </span>
        </MagneticButton>
      ))}
    </div>
  );
}
