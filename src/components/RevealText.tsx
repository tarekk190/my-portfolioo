"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "@/lib/gsap";

type Tag = "p" | "h2" | "h3" | "span" | "div";

export default function RevealText({
  children,
  className = "",
  as = "p",
  by = "words",
}: {
  children: string;
  className?: string;
  as?: Tag;
  by?: "words" | "lines";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const split = new SplitType(el, {
      types: by === "lines" ? "lines,words" : "words",
      wordClass: "reveal-word",
      lineClass: "reveal-line",
    });

    const targets = by === "lines" ? split.lines : split.words;
    if (!targets) return;

    gsap.set(targets, { opacity: 0.1, y: by === "lines" ? 24 : 0 });

    const anim = gsap.to(targets, {
      opacity: 1,
      y: 0,
      stagger: 0.05,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        end: "bottom 60%",
        scrub: 0.6,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
      split.revert();
    };
  }, [by]);

  const Comp = as;

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- ref is shared across a union of intrinsic tags
    <Comp ref={ref as any} className={className}>
      {children}
    </Comp>
  );
}
