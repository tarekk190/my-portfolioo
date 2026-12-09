import type { CSSProperties } from "react";
import type { SiteContent } from "@/content/content";
import HeroStage from "./HeroStage";

const d = (s: number, extra?: Record<string, string | number>) =>
  ({ "--d": `${s}s`, ...extra }) as CSSProperties;

export default function Hero({ c }: { c: SiteContent }) {
  const { hero, identity } = c;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="hero__kicker i-up" style={d(0)}>
          <span aria-hidden="true">●</span> {hero.kicker}
        </p>
        <h1 id="hero-title" className="hero__title i-up" style={d(0.06)}>
          <span className="sr-only">
            {identity.name}, {identity.role} —{" "}
          </span>
          {identity.model}
        </h1>
        <p className="hero__serif i-up" style={d(0.12)}>
          {hero.serifLead} <em>{hero.serifItalic}</em>
        </p>
        <p className="hero__desc i-up" style={d(0.18)}>
          {hero.description}
        </p>

        <dl className="spec-table i-fade" style={d(0.25)}>
          {hero.specs.map((s, i) => (
            <div key={s.label} className="spec-table__row">
              <dt className="i-fade" style={d(0.3 + i * 0.12)}>
                {s.label}
              </dt>
              <dd
                className="i-type"
                data-accent={"accent" in s && s.accent ? "" : undefined}
                style={d(0.4 + i * 0.15, { "--n": s.value.length })}
              >
                {s.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="hero__ctas i-up" style={d(1)}>
          <a href="#reserve" className="btn btn--solid">
            {hero.primaryCta}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#specs" className="btn btn--ghost">
            {hero.secondaryCta}
          </a>
        </div>
      </div>

      <HeroStage c={c} />
    </section>
  );
}
