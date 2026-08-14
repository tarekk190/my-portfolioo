"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLenis } from "@/lib/lenis-context";
import MobileMenu from "./MobileMenu";

const NAV_LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);
    if (lenis) {
      lenis.scrollTo(href, { offset: -60, duration: 1.3 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/70 to-transparent" />

      <div className="relative flex items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-16">
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            onClick={(e) => handleNavigate(e, "#hero")}
            data-cursor="hover"
            className="font-display text-lg font-bold uppercase tracking-tight"
          >
            Tarek Helal
          </a>
          <div className="hidden h-8 w-px bg-line sm:block" />
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-muted">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Available for work
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-muted">
              &amp; Freelance
            </span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link, i) => (
              <span key={link.href} className="flex items-center">
                <a
                  href={link.href}
                  onClick={(e) => handleNavigate(e, link.href)}
                  data-cursor="hover"
                  className="text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
                {i < NAV_LINKS.length - 1 && (
                  <span className="text-muted">,&nbsp;</span>
                )}
              </span>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            data-cursor="hover"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line transition-colors hover:border-accent"
          >
            <span className="relative flex h-3 w-4 flex-col justify-between">
              <motion.span
                animate={{ rotate: open ? 45 : 0, y: open ? 5 : 0 }}
                transition={{ duration: 0.3 }}
                className="h-px w-full bg-foreground"
              />
              <motion.span
                animate={{ opacity: open ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                className="h-px w-full bg-foreground"
              />
              <motion.span
                animate={{ rotate: open ? -45 : 0, y: open ? -5 : 0 }}
                transition={{ duration: 0.3 }}
                className="h-px w-full bg-foreground"
              />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        links={NAV_LINKS}
        onNavigate={handleNavigate}
      />
    </header>
  );
}
