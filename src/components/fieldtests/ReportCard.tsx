"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FieldTest, SiteContent } from "@/content/content";
import MediaFrame from "./MediaFrame";
import Stamp, { testStamp } from "./Stamp";

type Labels = SiteContent["fieldTestsSection"]["labels"];

export default function ReportCard({
  test,
  labels,
  href,
  figure,
}: {
  test: FieldTest;
  labels: Labels;
  href: string;
  figure: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [armed, setArmed] = useState(false);
  const [index, setIndex] = useState(0);
  const frames = [test.media.hero, ...test.media.gallery].filter((f): f is string => !!f);

  const activate = (on: boolean) => {
    setActive(on);
    if (on) setArmed(true);
    else setIndex(0);
  };

  // Touch screens have no hover: the card in the middle of the viewport is "live".
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setArmed(true);
        else setIndex(0);
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Cycle through the screenshots while active.
  useEffect(() => {
    if (!active || frames.length < 2 || test.media.device === "phone") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % frames.length), 1400);
    return () => window.clearInterval(t);
  }, [active, frames.length, test.media.device]);

  const isLive = test.stamp === "PASSED";

  return (
    <article
      ref={ref}
      className="report"
      aria-labelledby={`${test.slug}-title`}
      onPointerEnter={(e) => e.pointerType === "mouse" && activate(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && activate(false)}
      onFocus={() => activate(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && activate(false)}
    >
      <div className="report__bar">
        <span>
          {test.id} · {labels.report}
        </span>
        <span data-live={isLive ? "" : undefined}>
          {labels.status}: <b>{test.status}</b>
        </span>
      </div>

      <div className="report__grid">
        <MediaFrame
          frames={frames}
          alt={`${test.name}: screenshot`}
          caption={`${labels.figure} ${figure} — ${test.name}`}
          active={active}
          armed={armed}
          index={index}
          device={test.media.device}
          pendingLabel={labels.mediaPending}
          pendingPath={`/public/projects/${test.id.toLowerCase()}/hero.webp`}
          sizes="(min-width: 1360px) 760px, (min-width: 1024px) 56vw, 100vw"
        />

        <div className="report__body">
          <p className="report__cat">{test.category}</p>
          <h3 id={`${test.slug}-title`} className="report__name">
            {test.name.replaceAll("-", "‑")}
          </h3>
          <p className="report__summary">{test.summary}</p>

          <dl className="report__table">
            <div>
              <dt>{labels.environment}</dt>
              <dd>{test.environment}</dd>
            </div>
            {test.client && (
              <div>
                <dt>{labels.client}</dt>
                <dd>{test.client}</dd>
              </div>
            )}
            <div>
              <dt>{labels.role}</dt>
              <dd>{test.role}</dd>
            </div>
            {test.stack.length > 0 && (
              <div>
                <dt>{labels.stack}</dt>
                <dd>{test.stack.join(" · ")}</dd>
              </div>
            )}
          </dl>

          <Stamp {...testStamp(test)} className="r-stamp" />

          <div className="report__links">
            <Link href={href} className="btn btn--solid">
              {labels.readReport}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            {test.stores?.appStore && (
              <a href={test.stores.appStore} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                {labels.appStore} <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {test.stores?.googlePlay && (
              <a href={test.stores.googlePlay} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                {labels.googlePlay} <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {test.live && (
              <a href={test.live} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                {labels.live} <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
