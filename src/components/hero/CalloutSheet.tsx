"use client";

import { useEffect, useRef } from "react";
import { tick } from "../app/haptics";

type Callout = { id: string; name: string; text: string };

/**
 * Bottom sheet for a hero callout (phones). A native modal <dialog> gives the
 * focus trap, Esc and inert background; swipe sideways for the next callout,
 * drag down (or tap outside) to close.
 */
export default function CalloutSheet({
  callouts,
  open,
  onChange,
  onClose,
  labels,
}: {
  callouts: Callout[];
  open: string | null;
  onChange: (id: string) => void;
  onClose: () => void;
  labels: { close: string; prev: string; next: string; of: string };
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const i = callouts.findIndex((c) => c.id === open);
  const co = callouts[i];

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.removeAttribute("data-closing");
      dlg.showModal();
    } else if (!open && dlg.open) dlg.close();
  }, [open]);

  const close = () => {
    const dlg = ref.current;
    if (!dlg) return onClose();
    tick();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    dlg.setAttribute("data-closing", "");
    window.setTimeout(onClose, 200);
  };
  const step = (dir: 1 | -1) => {
    const n = callouts[(i + dir + callouts.length) % callouts.length];
    tick();
    onChange(n.id);
  };

  const panel = () => ref.current?.querySelector<HTMLElement>(".csheet__panel");
  const onDown = (e: React.PointerEvent) => {
    if ((e.target as Element).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    // keep receiving moves when the finger leaves the panel
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const p = panel();
    if (!d || !p || d.id !== e.pointerId) return;
    const dy = Math.max(0, e.clientY - d.y);
    p.style.translate = `0 ${dy}px`;
    p.style.transition = "none";
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    const p = panel();
    drag.current = null;
    if (!d || !p) return;
    p.style.translate = "";
    p.style.transition = "";
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (dy > 80 && dy > Math.abs(dx)) close();
    else if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className="csheet"
      aria-labelledby="csheet-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close(); // backdrop
      }}
    >
      {co && (
        <div
          className="csheet__panel"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <span className="csheet__handle" aria-hidden="true" />
          <div className="csheet__top">
            <p className="csheet__count">
              {co.id} {labels.of} {String(callouts.length).padStart(2, "0")}
            </p>
            <button type="button" className="csheet__close" onClick={close} aria-label={labels.close}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <p id="csheet-title" className="csheet__name">
            {co.name}
          </p>
          <p className="csheet__text" aria-live="polite">
            {co.text}
          </p>
          <div className="csheet__nav">
            <button type="button" onClick={() => step(-1)} aria-label={labels.prev}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M19 12H5M10.5 6.5 5 12l5.5 5.5" />
              </svg>
            </button>
            <span className="csheet__dots" aria-hidden="true">
              {callouts.map((c) => (
                <i key={c.id} data-on={c.id === co.id ? "" : undefined} />
              ))}
            </span>
            <button type="button" onClick={() => step(1)} aria-label={labels.next}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
