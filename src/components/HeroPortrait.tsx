"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { gsap } from "@/lib/gsap";
import MobileParallax from "./MobileParallax";
import HeroEnergyStream from "./HeroEnergyStream";

// Cursor-tilt spring — kept snappy (settles faster than the project cards'
// own MobileParallax tuning) since the portrait is the hero's focal
// subject and the tilt needs to read as immediate, physical response.
const PORTRAIT_SPRING = { stiffness: 120, damping: 25 };

// Energy-reveal boundary, in percent down the portrait box. Starts as a
// bare sliver (the figure is "barely visible inside the field"), ends past
// 100 so the soft-edged mask fully clears the image. See the reveal mask /
// energy band below for how this value is used.
const REVEAL_START = 6;
const REVEAL_END = 112;

export default function HeroPortrait({
  containerRef,
  ready,
  isMobile,
  pointerX,
  pointerY,
}: {
  containerRef: RefObject<HTMLElement | null>;
  ready: boolean;
  isMobile: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);
  const recedeRef = useRef<HTMLDivElement>(null);
  const lightGroupRef = useRef<HTMLDivElement>(null);

  // Subtle pointer-driven translate — separate from MobileParallax's own
  // rotateX/rotateY tilt below, layered on top of it so the figure both
  // tilts AND drifts a few pixels toward the cursor, like a floating object
  // rather than a card pinned to a hinge.
  const translateX = useTransform(pointerX, [-0.5, 0.5], [-9, 9]);
  const translateY = useTransform(pointerY, [-0.5, 0.5], [-6, 6]);

  // Rim light reads as light physically hitting the figure from the uplight
  // source below: the gradient is anchored near-vertical (0deg = light
  // from directly underneath, per CSS's "to top" direction) so only the
  // lower silhouette catches it and it fades out by mid-body, with only a
  // small cursor-driven skew (not a full angle sweep) so it still feels
  // alive without reading as a generic rotating rim.
  const rimAngle = useTransform(pointerX, [-0.5, 0.5], [-9, 9]);
  const rimBackground = useMotionTemplate`linear-gradient(${rimAngle}deg, rgba(217,255,63,0.65) 0%, rgba(217,255,63,0.22) 30%, transparent 58%)`;

  // Energy-reveal: the figure emerges top-to-bottom out of a green
  // atmospheric field rather than simply fading/scaling in. `revealY` is
  // the boundary's position (percent down the box); everything above it is
  // visible, everything below stays hidden inside the field until the
  // boundary passes it. Driven imperatively (not a JSX `animate` prop)
  // since it feeds a mask template rather than a transform.
  const revealY = useMotionValue(REVEAL_START);
  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion) {
      revealY.set(REVEAL_END);
      return;
    }
    const controls = animate(revealY, REVEAL_END, {
      duration: 0.9,
      delay: 0.45,
      ease: [0.65, 0, 0.35, 1],
    });
    return () => controls.stop();
  }, [ready, prefersReducedMotion, revealY]);

  // Scroll recede — as the Hero scrolls out of view, the portrait eases
  // back/right and fades rather than disappearing abruptly. Scrubbed off
  // the same Lenis-driven ScrollTrigger timeline the rest of the site uses
  // (see SmoothScrollWrapper), so it stays in lockstep with actual scroll.
  useEffect(() => {
    const el = recedeRef.current;
    const hero = containerRef.current;
    if (!el || !hero || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        x: isMobile ? 0 : 36,
        scale: 0.94,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Light reacts to the *onset* of scrolling only — a brief rise in
      // intensity over the first ~200px, then eased back to resting.
      // Deliberately a short, separate scroll range (not the full hero
      // recede above) so the light stays present for the rest of the
      // scroll rather than fading out with the figure.
      if (lightGroupRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "+=200",
              scrub: 0.4,
            },
          })
          .to(lightGroupRef.current, { opacity: 1.15, y: -8, ease: "power1.out" })
          .to(lightGroupRef.current, { opacity: 1, y: 0, ease: "power1.in" });
      }
    });

    return () => ctx.revert();
  }, [containerRef, isMobile, prefersReducedMotion]);

  // Soft ~20%-tall organic falloff at the boundary (gradient blur, not a
  // hard clip) — reused on both the portrait image+rim-light group and the
  // energy band below, so the two stay perfectly registered.
  const revealMask = useMotionTemplate`linear-gradient(to bottom, black 0%, black ${revealY}%, transparent calc(${revealY}% + 20%), transparent 100%)`;

  // The bright moving band sits centered on the boundary and dissolves
  // over the reveal's final stretch — by the time it fully fades, the
  // figure is clear and only the existing ambient/floor glow remains,
  // reading as the energy having "settled" into the lower body.
  const energyBandTop = useMotionTemplate`calc(${revealY}% - 11%)`;
  const energyBandOpacity = useTransform(revealY, [REVEAL_START, 78, REVEAL_END], [0.9, 0.7, 0]);

  // Crisp scan line riding the same boundary as the (blurred) energy band —
  // the band alone reads as glow; this thin line is what makes the effect
  // read as a "scan" rather than a generic soft reveal.
  const scanLineTop = useMotionTemplate`${revealY}%`;
  const scanLineOpacity = useTransform(revealY, [REVEAL_START, 90, REVEAL_END], [1, 0.65, 0]);

  // Uplight intro — a powerful neon-green light source underneath the
  // figure, staged in explicitly (low → stronger → brighter → settle)
  // rather than a plain fade, then handed off to the slow CSS breathing
  // loop on each layer (see `uplight-breathe` in globals.css). Starts
  // slightly after the reveal begins so the light reads as arriving under
  // an already-materializing figure, not the other way around.
  const lightIntensity = useMotionValue(prefersReducedMotion ? 1 : 0);
  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion) {
      lightIntensity.set(1);
      return;
    }
    const controls = animate(lightIntensity, [0, 0.55, 0.8, 1], {
      duration: 1.8,
      delay: 0.5,
      times: [0, 0.4, 0.7, 1],
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [ready, prefersReducedMotion, lightIntensity]);

  const lightOpacity = useTransform(lightIntensity, [0, 1], [0, 1]);
  const lightScale = useTransform(lightIntensity, [0, 1], [0.85, 1]);
  const lightY = useTransform(lightIntensity, [0, 1], [14, 0]);

  const bobAnimate = prefersReducedMotion
    ? { y: 0 }
    : settled
      ? { y: [0, -6, 0] }
      : { y: ready ? 0 : 36 };
  const bobTransition = prefersReducedMotion
    ? { duration: 0 }
    : settled
      ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" as const }
      : {
          type: "spring" as const,
          stiffness: 90,
          damping: 20,
          mass: 0.9,
          delay: ready ? 0.45 : 0,
        };

  return (
    <div
      ref={recedeRef}
      className="absolute inset-x-0 bottom-0 z-10 flex justify-center will-change-transform lg:inset-x-auto lg:right-[8%] lg:justify-end xl:right-[10%]"
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, scale: 0.96, filter: "blur(10px)" }
        }
        animate={
          ready || prefersReducedMotion
            ? { opacity: 1, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, scale: 0.96, filter: "blur(10px)" }
        }
        transition={{
          opacity: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: ready ? 0.35 : 0 },
          filter: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: ready ? 0.35 : 0 },
          scale: {
            type: "spring",
            stiffness: 140,
            damping: 16,
            mass: 0.9,
            delay: ready ? 0.35 : 0,
          },
        }}
        className="pointer-events-none relative h-[52vh] w-[68vw] max-w-[300px] will-change-transform sm:h-[62vh] sm:max-w-[360px] lg:h-[80vh] lg:max-w-[440px] xl:h-[84vh]"
      >
        <motion.div
          initial={prefersReducedMotion ? { y: 0 } : { y: 36 }}
          animate={bobAnimate}
          transition={bobTransition}
          onAnimationComplete={() => {
            if (!prefersReducedMotion && ready && !settled) setSettled(true);
          }}
          className="relative h-full w-full"
        >
          {/* Grounding contact shadow — a dark, tight ellipse under the feet
              so the figure reads as standing ON the scene rather than
              floating over it. Independent of the uplight below (dark, not
              green) since it's doing a different job: ground contact. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[24%] bottom-[3%] -z-10 h-6 rounded-[50%] bg-black/50 blur-xl"
          />

          {/* Origin glow — a small, subtle mark of where the energy stream
              (see HeroEnergyStream below) originates, not a light source in
              its own right. Deliberately just one small soft layer now:
              the old three-layer vertical uplight read as a flame/pillar
              underneath the figure, which is exactly what this redesign
              moves away from — the canvas stream now carries the visual
              weight, this only grounds its starting point. `lightGroupRef`
              still gets the brief scroll-onset reactivity (see the scroll
              effect above) and the one-time intro rise. */}
          <div
            ref={lightGroupRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
          >
            <motion.div
              style={{ opacity: lightOpacity, scale: lightScale, y: lightY }}
              className="relative h-full w-full"
            >
              <div
                className="absolute left-1/2 bottom-[-2%] h-[16%] w-[34%] -translate-x-1/2 rounded-full blur-lg motion-safe:animate-[uplight-breathe_6s_ease-in-out_infinite] sm:blur-xl"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(217,255,63,0.55), transparent 75%)",
                }}
              />
            </motion.div>
          </div>

          {/* Procedural spark/stream particle system — the "living energy"
              layer riding on top of the soft ambient uplight above. See
              HeroEnergyStream for the canvas + rAF implementation; it
              renders nothing under prefers-reduced-motion, leaving just the
              static uplight glow. */}
          <HeroEnergyStream ready={ready} />

          {/* Energy band — a bright, heavily blurred bar riding the reveal
              boundary, dissolving into the uplight above as it clears the
              bottom of the frame. */}
          <motion.div
            aria-hidden="true"
            style={{ top: energyBandTop, opacity: energyBandOpacity }}
            className="pointer-events-none absolute inset-x-[6%] -z-10 h-[22%] rounded-[50%] bg-accent blur-3xl"
          />

          {/* Thin scan line — the crisp element riding the reveal boundary;
              the blurred energy band above it reads as glow, this is what
              reads as an actual scan. */}
          <motion.div
            aria-hidden="true"
            style={{ top: scanLineTop, opacity: scanLineOpacity }}
            className="pointer-events-none absolute inset-x-[4%] -z-10 h-px bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_10px_1.5px_rgba(217,255,63,0.55)]"
          />

          <motion.div style={{ x: translateX, y: translateY }} className="relative h-full w-full">
            <MobileParallax
              containerRef={containerRef}
              strength={5}
              disabled={isMobile}
              springConfig={PORTRAIT_SPRING}
              className="relative h-full w-full will-change-transform"
            >
              <motion.div
                aria-hidden="true"
                style={{
                  WebkitMaskImage: revealMask,
                  maskImage: revealMask,
                }}
                className="relative h-full w-full"
              >
                {/* Permanent bottom fade — independent of the reveal mask
                    above (which only matters during entrance): blends the
                    figure's feet into the background instead of ending in a
                    hard cutout edge. */}
                <div
                  className="relative h-full w-full"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 80%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, black 80%, transparent 100%)",
                  }}
                >
                  <Image
                    src="/projects/me/me.png"
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 360px, 68vw"
                    className="object-contain object-bottom"
                    style={{
                      filter: "drop-shadow(0 8px 30px rgba(0,0,0,0.5))",
                    }}
                  />

                  {/* Rim light — a color-shifted, slightly offset copy of the
                      same image used purely as an alpha mask, so the green
                      glow hugs the figure's actual silhouette edge instead of
                      sitting on top of it as a flat overlay. Angle tracks the
                      cursor via `rimBackground` above. */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      WebkitMaskImage: "url(/projects/me/me.png)",
                      maskImage: "url(/projects/me/me.png)",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "bottom center",
                      maskPosition: "bottom center",
                      transform: "translateX(4px)",
                      background: rimBackground,
                      mixBlendMode: "screen",
                      filter: "blur(1.5px)",
                    }}
                  />
                </div>
              </motion.div>
            </MobileParallax>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
