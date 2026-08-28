"use client";

import { useState, type ReactNode, type RefObject } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useIsMobile } from "@/lib/useIsMobile";
import MagneticButton from "./MagneticButton";
import SocialDock, { type SocialLink } from "./SocialDock";
import HeroContactPanel from "./HeroContactPanel";

const CARD_BASE =
  "relative min-w-[128px] overflow-hidden rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2.5 backdrop-blur-md shadow-2xl shadow-black/40";
const CARD_HOVER =
  "transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-accent/50 hover:shadow-[0_0_20px_rgba(217,255,63,0.15)]";

// Glossy diagonal sweep, clipped by CARD_BASE's `overflow-hidden` — parked
// off-screen left at rest, glides across on hover via the card's own
// `group-hover`. Pure CSS transform/opacity, no JS cost.
function CardShine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
    />
  );
}

function TechCard({ label, sub }: { label: string; sub: string }) {
  return (
    <MagneticButton strength={0.15} className={`group ${CARD_BASE} ${CARD_HOVER}`}>
      <CardShine />
      <span className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-wide text-foreground/85 transition-colors duration-300 group-hover:text-foreground">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-accent transition-shadow duration-300 group-hover:shadow-[0_0_6px_rgba(217,255,63,0.7)]"
        />
        {label}
      </span>
      <span className="mt-1 block pl-3.5 font-mono text-[0.55rem] uppercase tracking-[0.15em] text-muted-dim">
        {sub}
      </span>
    </MagneticButton>
  );
}

function ConnectCard({
  socialLinks,
  active = false,
}: {
  socialLinks: SocialLink[];
  active?: boolean;
}) {
  return (
    <MagneticButton
      strength={0.15}
      className={`group flex flex-col gap-2 ${CARD_BASE} ${CARD_HOVER} ${
        active ? "border-accent/50! shadow-[0_0_22px_rgba(217,255,63,0.2)]!" : ""
      }`}
    >
      <CardShine />
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-dim">Connect</span>
      <div className="-my-1 origin-left scale-90">
        <SocialDock links={socialLinks} orientation="horizontal" />
      </div>
      <span className="text-[0.65rem] text-muted">Let&apos;s build something.</span>
    </MagneticButton>
  );
}

function AvailabilityCard() {
  return (
    <div className={CARD_BASE}>
      <span className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-wide text-foreground/85">
        <span aria-hidden="true" className="relative inline-flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        Available
      </span>
      <span className="mt-1 block pl-3.5 font-mono text-[0.55rem] uppercase tracking-[0.15em] text-muted-dim">
        Alexandria, Egypt
      </span>
    </div>
  );
}

// Entrance (opacity/scale/blur, staggered by `delay`) nested inside a
// separate y-only layer so the same value can drive the entrance's initial
// drop AND, once settled, an independent infinite idle float — the same
// two-layer trick HeroPortrait uses for its own bob, needed because a
// single `animate` prop can't both settle to 0 and loop forever on the
// same property.
function FloatingCard({
  ready,
  prefersReducedMotion,
  delay,
  depth,
  floatX = 0,
  floatY = 6,
  floatRotate = 2,
  floatDuration = 6,
  positionClassName,
  pointerX,
  pointerY,
  children,
}: {
  ready: boolean;
  prefersReducedMotion: boolean | null;
  delay: number;
  depth: number;
  floatX?: number;
  floatY?: number;
  floatRotate?: number;
  floatDuration?: number;
  positionClassName: string;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  children: ReactNode;
}) {
  const [settled, setSettled] = useState(false);

  // Parallax depth — deliberately larger than the portrait's own pointer
  // response (±9px/±6px, see HeroPortrait) so the badges read as the
  // nearest layer in the depth stack, scaled per-card via `depth` so cards
  // don't all move in lockstep.
  const parallaxX = useTransform(pointerX, [-0.5, 0.5], [-16 * depth, 16 * depth]);
  const parallaxY = useTransform(pointerY, [-0.5, 0.5], [-12 * depth, 12 * depth]);
  const parallaxRotate = useTransform(pointerX, [-0.5, 0.5], [-2 * depth, 2 * depth]);

  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY, rotate: parallaxRotate }}
      className={`pointer-events-auto absolute will-change-transform ${positionClassName}`}
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, scale: 0.9, filter: "blur(6px)" }
        }
        animate={
          ready || prefersReducedMotion
            ? { opacity: 1, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, scale: 0.9, filter: "blur(6px)" }
        }
        transition={{
          duration: 0.5,
          delay: prefersReducedMotion ? 0 : delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <motion.div
          initial={prefersReducedMotion ? { y: 0 } : { y: 10 }}
          animate={
            prefersReducedMotion
              ? { y: 0 }
              : settled
                ? { x: [0, floatX, 0], y: [0, floatY, 0], rotate: [0, floatRotate, 0] }
                : { y: ready ? 0 : 10 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : settled
                ? { duration: floatDuration, repeat: Infinity, ease: "easeInOut" as const }
                : { type: "spring" as const, stiffness: 130, damping: 16, delay: ready ? delay + 0.05 : 0 }
          }
          onAnimationComplete={() => {
            if (!prefersReducedMotion && ready && !settled) setSettled(true);
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Matches HeroPortrait's own responsive box exactly, so card positions
// (expressed as percentages relative to this box) track the portrait at
// every breakpoint.
const BOX =
  "h-[52vh] w-[68vw] max-w-[300px] sm:h-[62vh] sm:max-w-[360px] lg:h-[80vh] lg:max-w-[440px] xl:h-[84vh]";

export default function HeroFloatingCards({
  ready,
  pointerX,
  pointerY,
  socialLinks,
  contactOpen,
  onContactClose,
  talkButtonRef,
}: {
  ready: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  socialLinks: SocialLink[];
  contactOpen: boolean;
  onContactClose: () => void;
  talkButtonRef: RefObject<HTMLElement | null>;
}) {
  const prefersReducedMotion = useReducedMotion();
  // Same threshold the portrait's own card system used pre-simplification —
  // below it, the desktop scattered composition gives way to a plain
  // vertical stack (see brief: no floating cards on tablet/mobile).
  const isCompact = useIsMobile(1023);

  if (isCompact) {
    const stackDelay = prefersReducedMotion ? 0 : 0.05;
    return (
      <div className="mt-2 flex flex-col gap-2.5">
        {[
          <TechCard key="next" label="Next.js" sub="Frontend" />,
          <TechCard key="mern" label="MERN Stack" sub="Full-Stack" />,
          <TechCard key="react" label="React.js" sub="UI / Frontend" />,
          <ConnectCard key="connect" socialLinks={socialLinks} active={contactOpen} />,
          <AvailabilityCard key="availability" />,
        ].map((card, i) => (
          <motion.div
            key={card.key}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={
              ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
            }
            transition={{ duration: 0.4, delay: stackDelay * i, ease: [0.16, 1, 0.3, 1] }}
          >
            {card}
          </motion.div>
        ))}

        <HeroContactPanel
          open={contactOpen}
          onClose={onContactClose}
          socialLinks={socialLinks}
          variant="sheet"
          triggerRef={talkButtonRef}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] flex justify-center lg:inset-x-auto lg:right-[8%] lg:justify-end xl:right-[10%]">
      <div className={`relative ${BOX}`}>
        <FloatingCard
          ready={ready}
          prefersReducedMotion={prefersReducedMotion}
          delay={0.95}
          depth={0.7}
          floatY={6}
          floatRotate={2.5}
          floatDuration={5.5}
          positionClassName="left-[-18%] top-[6%]"
          pointerX={pointerX}
          pointerY={pointerY}
        >
          <TechCard label="Next.js" sub="Frontend" />
        </FloatingCard>

        <FloatingCard
          ready={ready}
          prefersReducedMotion={prefersReducedMotion}
          delay={1.08}
          depth={1}
          floatX={5}
          floatY={0}
          floatRotate={-3}
          floatDuration={6.5}
          positionClassName="left-[-30%] top-[36%]"
          pointerX={pointerX}
          pointerY={pointerY}
        >
          <TechCard label="MERN Stack" sub="Full-Stack" />
        </FloatingCard>

        <FloatingCard
          ready={ready}
          prefersReducedMotion={prefersReducedMotion}
          delay={1.21}
          depth={0.85}
          floatX={4}
          floatY={5}
          floatRotate={3.5}
          floatDuration={7}
          positionClassName="-top-10 right-[-24%]"
          pointerX={pointerX}
          pointerY={pointerY}
        >
          <TechCard label="React.js" sub="UI / Frontend" />
        </FloatingCard>

        <FloatingCard
          ready={ready}
          prefersReducedMotion={prefersReducedMotion}
          delay={1.34}
          depth={0.6}
          floatX={2}
          floatY={2}
          floatRotate={-2}
          floatDuration={8}
          positionClassName="right-[-28%] top-[58%]"
          pointerX={pointerX}
          pointerY={pointerY}
        >
          <motion.div
            animate={{ opacity: contactOpen ? 0 : 1, scale: contactOpen ? 0.94 : 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={contactOpen ? "pointer-events-none" : ""}
          >
            <ConnectCard socialLinks={socialLinks} active={contactOpen} />
          </motion.div>
        </FloatingCard>

        <FloatingCard
          ready={ready}
          prefersReducedMotion={prefersReducedMotion}
          delay={1.47}
          depth={0.5}
          floatY={3}
          floatRotate={1.5}
          floatDuration={6}
          positionClassName="left-[-12%] bottom-[6%]"
          pointerX={pointerX}
          pointerY={pointerY}
        >
          <AvailabilityCard />
        </FloatingCard>

        <HeroContactPanel
          open={contactOpen}
          onClose={onContactClose}
          socialLinks={socialLinks}
          variant="desktop"
          triggerRef={talkButtonRef}
        />
      </div>
    </div>
  );
}
