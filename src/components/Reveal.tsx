"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks itself `data-inview` the first time it scrolls into view. CSS does the
 * actual animation on `.r-item` children, so nothing here touches layout.
 * Without JS (no `html[data-js]`) everything is simply visible.
 */
export default function Reveal({
  children,
  className,
  threshold = 0.2,
}: {
  children: ReactNode;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.inview = "";
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={className} data-reveal="">
      {children}
    </div>
  );
}
