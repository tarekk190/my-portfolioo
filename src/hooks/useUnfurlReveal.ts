"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

/**
 * Drives the "unfurling paper" reveal used on project cards: a panel rolled
 * up against the top of its container, unrolling into view on hover.
 *
 * Desktop-only. Touch devices don't get this interaction at all — the
 * details panel renders statically instead (see ProjectPanel.tsx), so this
 * hook's listeners are only ever wired when capability === "hover".
 *
 * Device detection: matchMedia("(hover: hover) and (pointer: fine)") — NOT
 * a width breakpoint. This is the same check CustomCursor.tsx already uses
 * elsewhere in the app, so a hover-capable tablet and a touch laptop both
 * get classified correctly regardless of viewport width.
 *
 * `capability` starts as `null` ("not yet determined") and no listeners
 * attach until it resolves on mount. This avoids a hydration race: if the
 * hook defaulted to "hover-capable" for the first render (the usual
 * SSR-safe trick), a touch device would briefly have mouseenter/mouseleave
 * wired up before the correction landed.
 */
export function useUnfurlReveal() {
  const [capability, setCapability] = useState<"hover" | "touch" | null>(
    null
  );

  useEffect(() => {
    const mq = window.matchMedia(HOVER_QUERY);
    const sync = () => setCapability(mq.matches ? "hover" : "touch");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const foldRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isOpenRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);

  // Builds the timeline. The overlay panel this targets only mounts when
  // capability === "hover" (ProjectPanel renders the static details block
  // instead on touch), so this re-attempts whenever capability changes —
  // the refs won't be populated yet on the first "touch"/null pass.
  useEffect(() => {
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    const fold = foldRef.current;
    const content = contentRef.current;
    if (!trigger || !panel || !content) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.set(panel, {
        transformPerspective: 1000,
        transformOrigin: "50% 0%",
      });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: reduceMotion ? "power1.out" : "signature" },
        onStart: () =>
          gsap.set([panel, content], { willChange: "transform, opacity" }),
        onReverseComplete: () =>
          gsap.set([panel, content], { willChange: "auto" }),
      });

      if (reduceMotion) {
        tl.fromTo(panel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 0);
        tl.fromTo(
          content,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.25 },
          0
        );
      } else {
        tl.fromTo(
          panel,
          { autoAlpha: 0, rotateX: -100, scaleY: 0.06, y: -8 },
          { autoAlpha: 1, rotateX: 0, scaleY: 1, y: 0, duration: 0.95 },
          0
        );

        if (fold) {
          tl.fromTo(
            fold,
            { autoAlpha: 0.95 },
            { autoAlpha: 0, duration: 0.7, ease: "power2.out" },
            0.12
          );
        }

        tl.fromTo(
          content,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
          0.4
        );
      }

      timelineRef.current = tl;
    }, trigger);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
  }, [capability]);

  // Hover-only. On touch, capability !== "hover" so this never wires
  // anything — no click/tap listeners, no toggle state, nothing.
  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger || capability !== "hover") return;

    const open = () => {
      if (isOpenRef.current) return;
      isOpenRef.current = true;
      setIsOpen(true);
      timelineRef.current?.play();
    };
    const close = () => {
      if (!isOpenRef.current) return;
      isOpenRef.current = false;
      setIsOpen(false);
      timelineRef.current?.reverse();
    };
    const handleFocusOut = (e: FocusEvent) => {
      if (!trigger.contains(e.relatedTarget as Node)) close();
    };

    trigger.addEventListener("mouseenter", open);
    trigger.addEventListener("mouseleave", close);
    trigger.addEventListener("focusin", open);
    trigger.addEventListener("focusout", handleFocusOut);
    return () => {
      trigger.removeEventListener("mouseenter", open);
      trigger.removeEventListener("mouseleave", close);
      trigger.removeEventListener("focusin", open);
      trigger.removeEventListener("focusout", handleFocusOut);
    };
  }, [capability]);

  return {
    triggerRef,
    panelRef,
    foldRef,
    contentRef,
    isOpen,
    capability,
  };
}
