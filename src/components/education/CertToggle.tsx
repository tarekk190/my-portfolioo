"use client";

import { useEffect, useRef, useState } from "react";
import { tick } from "../app/haptics";

/**
 * Phone app: turns a certification log entry into an accordion row. Toggles
 * data-open on the entry; CSS collapses the details only in the app, so the
 * desktop log is unchanged and the content is always in the page.
 */
export default function CertToggle({ controls, label, defaultOpen = false }: { controls: string; label: string; defaultOpen?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    ref.current?.closest(".cert")?.toggleAttribute("data-open", open);
  }, [open]);

  return (
    <button
      ref={ref}
      type="button"
      className="cert__toggle"
      aria-expanded={open}
      aria-controls={controls}
      onClick={() => {
        tick();
        setOpen((o) => !o);
      }}
    >
      <span className="sr-only">{label}</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    </button>
  );
}
