"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { tick } from "../app/haptics";
import { gsap } from "@/lib/gsap";
import type { SiteContent } from "@/content/content";

type Teardown = SiteContent["teardown"];

/**
 * Scroll-driven exploded view. The stack starts face-on (a screen), turns to an
 * isometric view, then separates into labelled layers; the last part of the
 * scroll steps through each layer. Without JS or with reduced motion the final
 * exploded state is shown statically.
 */
export default function TeardownStage({ t, href, hero }: { t: Teardown; href: string; hero: string | null }) {
  const root = useRef<HTMLDivElement>(null);
  /** Phones: no scroll-jacking. A static exploded stack you step through. */
  const [steps, setSteps] = useState(false);
  const [step, setStep] = useState(0);
  const swipe = useRef<number | null>(null);
  const n = t.layers.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setSteps(mq.matches);
    const id = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const goTo = (k: number) => {
    setStep((k + n) % n);
    tick();
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    delete el.dataset.static;
    if (steps || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.static = "";
      return;
    }

    const stack = el.querySelector<HTMLElement>(".td__stack")!;
    const layers = gsap.utils.toArray<HTMLElement>(".td__layer", el);
    const n = layers.length;
    const gap = () => parseFloat(getComputedStyle(stack).getPropertyValue("--gap")) || 100;
    let current = "";

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const i = p < 0.58 ? -1 : Math.min(n - 1, Math.floor(((p - 0.58) / 0.42) * n));
              const id = i < 0 ? "" : (layers[i].dataset.id ?? "");
              if (id !== current) {
                current = id;
                el.dataset.active = id;
              }
            },
          },
        })
        .fromTo(
          stack,
          { rotationX: 0, rotationZ: 0, scale: 1.12 },
          { rotationX: 58, rotationZ: -38, scale: 1, duration: 0.28, ease: "power2.inOut" },
        )
        .fromTo(
          layers,
          // a 2px stagger keeps the Interface layer on top while they're stacked flat
          { z: (i: number) => (n - 1 - i) * 2 },
          { z: (i: number) => (n - 1 - i) * gap(), duration: 0.28, ease: "power2.out" },
          "-=0.04",
        )
        .to({}, { duration: 0.46 });
    }, el);

    return () => ctx.revert();
  }, [steps]);

  return (
    <div
      ref={root}
      className="td"
      data-steps={steps ? "" : undefined}
      data-active={steps ? t.layers[step].id : undefined}
    >
      <div className="td__sticky">
        <div
          className="td__scene"
          aria-hidden="true"
          onPointerDown={(e) => {
            if (steps) swipe.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (!steps || swipe.current == null) return;
            const dx = e.clientX - swipe.current;
            swipe.current = null;
            if (Math.abs(dx) > 40) goTo(step + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="td__stack">
            {t.layers.map((layer, i) => (
              <div
                key={layer.id}
                className="td__layer"
                data-id={layer.id}
                data-above={steps && i < step ? "" : undefined}
                style={{ "--i": i } as CSSProperties}
              >
                <span className="td__tag">
                  {t.sheet}.{i + 1} {layer.name}
                </span>
                {layer.id === "interface" && hero && (
                  <Image src={hero} alt="" fill sizes="(min-width: 1024px) 620px, 80vw" className="td__shot" />
                )}
                {"parts" in layer && layer.parts && (
                  <div className="td__parts">
                    {layer.parts.map((part) => (
                      <span key={part}>{part}</span>
                    ))}
                  </div>
                )}
                {layer.id === "api" && (
                  <div className="td__api">
                    <span>REQ →</span>
                    <b>{layer.stack}</b>
                    <span>← JSON</span>
                  </div>
                )}
                {layer.id === "data" && (
                  <div className="td__data">
                    {Array.from({ length: 6 }, (_, k) => (
                      <span key={k}>{"{ }"}</span>
                    ))}
                    <b>{layer.stack}</b>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="td__side">
          <p className="td__hint mono">{t.scrollHint}</p>
          {steps && (
            <div className="td__stepper">
              <button type="button" onClick={() => goTo(step - 1)} aria-label={t.prevLayer}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M19 12H5M10.5 6.5 5 12l5.5 5.5" />
                </svg>
              </button>
              <p aria-live="polite">
                {t.sheet}.{step + 1} <span>/ {t.sheet}.{n}</span>
              </p>
              <button type="button" onClick={() => goTo(step + 1)} aria-label={t.nextLayer}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />
                </svg>
              </button>
            </div>
          )}
          <ol className="td__labels">
            {t.layers.map((layer, i) => (
              <li key={layer.id} className="td__label" data-id={layer.id}>
                <p className="td__label-name">
                  {t.sheet}.{i + 1} / {layer.name}
                </p>
                <p className="td__label-stack">{layer.stack}</p>
                <p className="td__label-text">{layer.text}</p>
              </li>
            ))}
          </ol>
          <p className="td__caption">{t.caption}</p>
          <Link href={href} className="btn btn--ghost td__cta">
            {t.readReport}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
