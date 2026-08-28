"use client";

import { useEffect, useId, useRef, type RefObject } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
import type { SocialLink } from "./SocialDock";

const EASE = [0.16, 1, 0.3, 1] as const;
const EASE_IN = [0.4, 0, 1, 1] as const;

function ContactItem({ link }: { link: SocialLink }) {
  const isMailto = link.href.startsWith("mailto:");

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.35, ease: EASE },
        },
        exit: { opacity: 0, y: 6, transition: { duration: 0.15 } },
      }}
    >
      <MagneticButton strength={0.12} className="group/item block">
        <a
          href={link.href}
          target={isMailto ? undefined : "_blank"}
          rel={isMailto ? undefined : "noopener noreferrer"}
          aria-label={link.label}
          data-cursor="hover"
          className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:border-accent/60 hover:bg-white/[0.04] hover:shadow-[0_0_20px_rgba(217,255,63,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover/item:-translate-y-0.5 group-hover/item:border-accent group-hover/item:text-accent group-hover/item:shadow-[0_0_12px_rgba(217,255,63,0.3)]">
            <link.icon size={15} />
          </span>
          <span className="flex flex-1 flex-col">
            <span className="text-sm text-foreground transition-colors duration-300 group-hover/item:text-accent">
              {link.label}
            </span>
            {link.description && (
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted-dim">
                {link.description}
              </span>
            )}
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 -translate-x-1 text-muted-dim opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-hover/item:text-accent" />
        </a>
      </MagneticButton>
    </motion.div>
  );
}

const desktopVariants: Variants = {
  hidden: { opacity: 0, scale: 0.82, y: 24, rotateX: -10, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: EASE,
      when: "beforeChildren",
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.88,
    y: 14,
    rotateX: -6,
    filter: "blur(8px)",
    transition: {
      duration: 0.35,
      ease: EASE_IN,
      when: "afterChildren",
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const sheetVariants: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE,
      when: "beforeChildren",
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    y: "100%",
    transition: { duration: 0.35, ease: EASE_IN, when: "afterChildren" },
  },
};

const reducedVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2, when: "beforeChildren", staggerChildren: 0.03 },
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export default function HeroContactPanel({
  open,
  onClose,
  socialLinks,
  variant,
  triggerRef,
}: {
  open: boolean;
  onClose: () => void;
  socialLinks: SocialLink[];
  variant: "desktop" | "sheet";
  triggerRef: RefObject<HTMLElement | null>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const titleId = useId();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 120, damping: 16, mass: 0.4 });
  const springRotateY = useSpring(rotateY, { stiffness: 120, damping: 16, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (variant !== "desktop" || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 6);
    rotateX.set(py * -6);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  // Escape closes from either variant.
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Desktop variant has no backdrop (it should feel like part of the Hero
  // scene, not a modal) — so a click anywhere outside the panel/trigger
  // closes it instead.
  useEffect(() => {
    if (!open || variant !== "desktop") return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      onClose();
    };
    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [open, variant, onClose, triggerRef]);

  // Move focus into the panel on open, and back to the trigger button when
  // it closes again — but only for an actual open->close transition, not
  // on initial mount (panel starts closed).
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      panelRef.current?.focus();
    } else if (wasOpen.current) {
      triggerRef.current?.focus();
    }
  }, [open, triggerRef]);

  const variants = prefersReducedMotion
    ? reducedVariants
    : variant === "desktop"
      ? desktopVariants
      : sheetVariants;

  return (
    <AnimatePresence>
      {open && (
        <>
          {variant === "sheet" && (
            <motion.div
              key="contact-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.4 }}
              onClick={onClose}
              className="fixed inset-0 z-[90] bg-background/70 backdrop-blur-sm"
            />
          )}

          <motion.div
            key="contact-panel"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-labelledby={titleId}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={
              variant === "desktop"
                ? { transformPerspective: 900, transformOrigin: "bottom right" }
                : undefined
            }
            className={
              variant === "desktop"
                ? "pointer-events-auto absolute bottom-[3%] right-[-22%] z-[45] w-[290px] will-change-transform sm:w-[310px] lg:w-[330px]"
                : "fixed inset-x-0 bottom-0 z-[91] mx-auto w-full max-w-md will-change-transform"
            }
          >
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={
                variant === "desktop"
                  ? { rotateX: springRotateX, rotateY: springRotateY }
                  : undefined
              }
              className={
                variant === "desktop"
                  ? "relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl"
                  : "relative flex max-h-[75vh] flex-col gap-4 overflow-y-auto rounded-t-3xl border-x border-t border-white/10 bg-zinc-900/85 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl shadow-black/60 backdrop-blur-xl"
              }
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] opacity-60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 right-0 h-32 w-32 rounded-full bg-accent/10 blur-3xl"
              />

              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <span
                    id={titleId}
                    className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-dim"
                  >
                    Connect
                  </span>
                  <p className="mt-1 text-sm text-foreground">
                    Let&apos;s build something.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close contact panel"
                  data-cursor="hover"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="relative border-t border-line" />

              <div className="relative flex flex-col gap-2">
                {socialLinks.map((link) => (
                  <ContactItem key={link.label} link={link} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
