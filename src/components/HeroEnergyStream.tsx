"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useIsMobile } from "@/lib/useIsMobile";

// Site accent (#d9ff3f) as RGB — every particle is this color at varying
// alpha, never a different green. The lightning core mixes toward white for
// the hottest point of the bolt only (see drawBolt), still accent-derived.
const ACCENT = "217,255,63";

// Reference points in the *canvas's own* normalized 0..1 space. The canvas
// element itself is sized larger than the portrait box and anchored to its
// bottom-right corner (see the className below), so these coordinates land
// roughly on the actual feet/face regardless of breakpoint.
//
// boxX/boxY are ABSOLUTE portrait-box-normalized coordinates (0.5 = the
// box's horizontal center, 1 = its bottom edge) — not offsets. Derived from
// the same object-contain + object-bottom geometry the portrait itself
// uses, so they stay correct if the portrait box's responsive sizing ever
// changes.
const BOX_TO_CANVAS_X = (boxX: number) => (boxX + 0.5) / 1.5; // canvas is 150% width, right-aligned
const BOX_TO_CANVAS_Y = (boxY: number) => (boxY + 0.22) / 1.22; // canvas is 122% height, bottom-aligned
const BOX_CENTER_X = 0.5;

const ORIGIN = { x: BOX_TO_CANVAS_X(BOX_CENTER_X), y: BOX_TO_CANVAS_Y(0.99) };
const LEFT_FOOT = { x: BOX_TO_CANVAS_X(BOX_CENTER_X - 0.08), y: BOX_TO_CANVAS_Y(0.99) };
const RIGHT_FOOT = { x: BOX_TO_CANVAS_X(BOX_CENTER_X + 0.08), y: BOX_TO_CANVAS_Y(0.99) };
// Ember orbit center — roughly mid-torso, so the "wraps around the body"
// motion (see spawnEmber) stays anchored to the figure rather than the
// screen.
const BODY_CENTER = { x: BOX_TO_CANVAS_X(BOX_CENTER_X), y: BOX_TO_CANVAS_Y(0.5) };
const FACE_POINT = { x: BOX_TO_CANVAS_X(BOX_CENTER_X), y: BOX_TO_CANVAS_Y(0.1) };
// Individual eyes, either side of FACE_POINT — the lightning intro's real
// payoff happens at these two points specifically, not just "the face".
const LEFT_EYE = { x: BOX_TO_CANVAS_X(BOX_CENTER_X - 0.036), y: BOX_TO_CANVAS_Y(0.093) };
const RIGHT_EYE = { x: BOX_TO_CANVAS_X(BOX_CENTER_X + 0.036), y: BOX_TO_CANVAS_Y(0.093) };
// Soft exclusion radius around the face — ember alpha is faded toward 0 as
// a particle's path nears this zone, so ambient particles never visibly
// cross the eyes/nose/mouth even though the canvas itself sits behind the
// portrait image.
const FACE_EXCLUSION_RADIUS = 0.075;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}
function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

// Only ever plays once per page load (module-level, not per-mount) — if the
// component remounts (e.g. crossing the mobile/desktop breakpoint) the
// particle system restarts, but the lightning strike must not replay.
let lightningPlayed = false;

// ---------------------------------------------------------------------
// Ambient embers — the calm, continuous "energy near the feet" layer.
// Independent particles (no shared path to follow — the earlier fix for
// the "beam of lines" look still applies, this only changes what each
// particle's own independent path looks like). Each ember spawns around
// either foot (or the gap between them), rises gently, then gradually
// blends from a straight rise into a loose partial orbit around
// `BODY_CENTER` — never a full circle, since `angleSpeed * maxLife` is
// kept well under a full turn for most particles — before fading out.
// The rise (y) and the orbit (x, via angle/radius) are both pure
// functions of age (see emberPosition), so the path is smooth and
// continuous with no teleporting between "phases".
// ---------------------------------------------------------------------
type EmberSize = "tiny" | "small" | "medium";
type EmberDepth = "back" | "front";

interface Ember {
  spawnX: number;
  spawnY: number;
  topY: number; // how high (canvas y, smaller = higher) this particle eases toward
  centerX: number; // this particle's own orbit center (near BODY_CENTER, slightly varied)
  angleStart: number;
  angleSpeed: number; // signed — direction of drift, radians/sec
  maxRadius: number; // how far the orbit swings out from centerX at full blend
  wobblePhase: number;
  wobbleFreq: number;
  wobbleAmp: number;
  life: number;
  maxLife: number;
  size: number;
  baseAlpha: number;
  depth: EmberDepth;
}

function pickEmberSize(): EmberSize {
  const r = Math.random();
  if (r < 0.6) return "tiny";
  if (r < 0.9) return "small";
  return "medium";
}

const EMBER_SIZE_CONFIG: Record<EmberSize, { r: [number, number]; alpha: [number, number] }> = {
  tiny: { r: [0.5, 0.9], alpha: [0.32, 0.5] },
  small: { r: [0.9, 1.6], alpha: [0.28, 0.42] },
  medium: { r: [1.6, 2.3], alpha: [0.22, 0.34] },
};

function spawnEmber(): Ember {
  const roll = Math.random();
  const base = roll < 0.42 ? LEFT_FOOT : roll < 0.84 ? RIGHT_FOOT : ORIGIN;
  const sizeTier = pickEmberSize();
  const cfg = EMBER_SIZE_CONFIG[sizeTier];
  // A minority rise further — up past the torso toward the shoulders/
  // behind the head; most stay lower, drifting around the legs/hips.
  const isHighRiser = Math.random() < 0.22;
  const depth: EmberDepth = Math.random() < 0.5 ? "back" : "front";
  return {
    spawnX: base.x + rand(-0.02, 0.02),
    spawnY: base.y + rand(-0.008, 0.014),
    topY: isHighRiser ? BOX_TO_CANVAS_Y(rand(0.06, 0.24)) : BOX_TO_CANVAS_Y(rand(0.4, 0.66)),
    centerX: BODY_CENTER.x + rand(-0.014, 0.014),
    angleStart: rand(0, Math.PI * 2),
    // Kept slow and bounded so most particles complete well under a full
    // turn over their lifetime — arcs and partial sweeps, never an
    // obvious closed circle.
    angleSpeed: (Math.random() < 0.5 ? 1 : -1) * rand(0.09, 0.24),
    maxRadius: isHighRiser ? rand(0.06, 0.13) : rand(0.035, 0.085),
    wobblePhase: rand(0, Math.PI * 2),
    wobbleFreq: rand(0.4, 0.9),
    wobbleAmp: rand(0.003, 0.007),
    life: 0,
    maxLife: isHighRiser ? rand(6, 8) : rand(4, 6.5),
    size: rand(cfg.r[0], cfg.r[1]) * (depth === "back" ? 0.85 : 1),
    baseAlpha: (isHighRiser ? 0.65 : 1) * rand(cfg.alpha[0], cfg.alpha[1]) * (depth === "back" ? 0.65 : 1),
    depth,
  };
}

// Position as a pure function of age: eases vertically toward this
// particle's own topY, while horizontally blending from its spawn point
// into an orbit around `centerX` that only "switches on" gradually
// (stage 1 rise -> stage 2 sideways drift -> stage 3 loose orbit),
// so there's no visible hand-off between phases.
function emberPosition(e: Ember, ageFrac: number, ageSeconds: number, time: number) {
  const riseEase = 1 - (1 - ageFrac) * (1 - ageFrac);
  const y = lerp(e.spawnY, e.topY, riseEase);

  const orbitBlend = clamp01((ageFrac - 0.18) / 0.55);
  const angle = e.angleStart + e.angleSpeed * ageSeconds;
  const radius = e.maxRadius * orbitBlend;
  const orbitX = e.centerX + Math.cos(angle) * radius;
  const x = lerp(e.spawnX, orbitX, orbitBlend) + Math.sin(e.wobblePhase + time * e.wobbleFreq) * e.wobbleAmp;

  return { x, y };
}

// Explicit opacity/scale lifecycle: fade+grow in, hold, fade+shrink out —
// organic rather than a linear fade.
function emberEnvelope(age: number) {
  if (age < 0.1) {
    const f = age / 0.1;
    return { alpha: 0.6 * f, scale: lerp(0.4, 1, f) };
  }
  if (age < 0.75) {
    const f = (age - 0.1) / 0.65;
    return { alpha: lerp(0.6, 0.4, f), scale: 1 };
  }
  const f = (age - 0.75) / 0.25;
  return { alpha: lerp(0.4, 0, f), scale: lerp(1, 0.6, f) };
}

// Soft multiplier that fades a particle toward invisible as it nears the
// face, rather than a hard cutoff — used only for "front" embers, since
// "back" ones are already naturally masked wherever the opaque portrait
// image covers them (this canvas sits behind the image), matching the
// brief's "can pass behind the head" allowance.
function faceExclusionFactor(x: number, y: number, depth: EmberDepth) {
  if (depth === "back") return 1;
  const d = Math.hypot(x - FACE_POINT.x, y - FACE_POINT.y);
  if (d >= FACE_EXCLUSION_RADIUS) return 1;
  return clamp01(d / FACE_EXCLUSION_RADIUS);
}

// A handful of very soft, slightly elongated wisps near the feet — the
// closest thing to "light made of smoke" this system does, kept extremely
// subtle (low alpha, slow drift) rather than literal cloud rendering.
interface Wisp {
  x: number;
  y: number;
  vy: number;
  phase: number;
  freq: number;
  amp: number;
  life: number;
  maxLife: number;
  size: number;
}

function spawnWisp(): Wisp {
  const base = Math.random() < 0.5 ? LEFT_FOOT : RIGHT_FOOT;
  return {
    x: base.x + rand(-0.018, 0.018),
    y: base.y - rand(0, 0.02),
    vy: -rand(0.006, 0.013),
    phase: rand(0, Math.PI * 2),
    freq: rand(0.08, 0.16),
    amp: rand(0.012, 0.02),
    life: 0,
    maxLife: rand(5, 8),
    size: rand(2.2, 3.4),
  };
}

// ---------------------------------------------------------------------
// Foot-hugging orbit particles — small, tight, slow loops around each
// shoe, distinct from (and closer/denser than) the embers above.
// ---------------------------------------------------------------------
interface FootParticle {
  footX: number;
  footY: number;
  angle: number;
  angleSpeed: number;
  radiusX: number;
  radiusY: number;
  radiusPhase: number;
  size: number;
  flickerPhase: number;
  flickerFreq: number;
}

function spawnFootParticle(foot: { x: number; y: number }): FootParticle {
  return {
    footX: foot.x,
    footY: foot.y,
    angle: rand(0, Math.PI * 2),
    angleSpeed: rand(0.3, 0.8) * (Math.random() < 0.5 ? 1 : -1),
    radiusX: rand(0.012, 0.04),
    radiusY: rand(0.008, 0.026),
    radiusPhase: rand(0, Math.PI * 2),
    size: rand(0.6, 1.3),
    flickerPhase: rand(0, Math.PI * 2),
    flickerFreq: rand(2, 5),
  };
}

// ---------------------------------------------------------------------
// Lightning intro — unchanged system (spatially-distributed strikes +
// eye payoff), see buildStrikeSpecs below.
// ---------------------------------------------------------------------
function generateBolt(x0: number, y0: number, x1: number, y1: number, segments: number, maxOffset: number) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const pts: { x: number; y: number }[] = [{ x: x0, y: y0 }];
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const taper = Math.sin(t * Math.PI);
    const offset = (Math.random() - 0.5) * 2 * maxOffset * taper;
    pts.push({ x: lerp(x0, x1, t) + nx * offset, y: lerp(y0, y1, t) + ny * offset });
  }
  pts.push({ x: x1, y: y1 });
  return pts;
}

function sampleKeyframes(t: number, kf: [number, number][]) {
  if (t <= kf[0][0]) return kf[0][1];
  const last = kf[kf.length - 1];
  if (t >= last[0]) return last[1];
  for (let i = 0; i < kf.length - 1; i++) {
    const [t0, v0] = kf[i];
    const [t1, v1] = kf[i + 1];
    if (t >= t0 && t <= t1) return v0 + (v1 - v0) * ((t - t0) / (t1 - t0 || 1));
  }
  return 0;
}

// Irregular multi-peak "electrical" alpha curve, sampled over a strike's
// own local 0..1 progress — appear, bright flash, wobble, secondary
// flash, fade — instead of a single smooth pulse, so each bolt reads as
// flickering rather than fading in/out like a UI element.
const FLICKER_KEYFRAMES: [number, number][] = [
  [0, 0],
  [0.04, 1],
  [0.12, 0.5],
  [0.22, 0.95],
  [0.35, 0.28],
  [0.5, 0.8],
  [0.66, 0.35],
  [0.82, 0.55],
  [1, 0],
];
function flickerEnvelope(localT: number) {
  return sampleKeyframes(localT, FLICKER_KEYFRAMES);
}

// Overall "energy" level across the whole ~3s lightning sequence — builds
// from a low idle, peaks partway through, settles back down. Drives both
// the brief environment glow boost and the feet-particle reaction, so
// they rise and fall together with the strikes rather than as one sharp
// spike.
const BODY_GLOW_KEYFRAMES: [number, number][] = [
  [0, 0.08],
  [500, 0.35],
  [1200, 0.6],
  [2000, 0.35],
  [2700, 0.08],
  [3000, 0],
];
function bodyGlowEnvelope(elapsedMs: number) {
  return sampleKeyframes(elapsedMs, BODY_GLOW_KEYFRAMES);
}

// Anchor points spread around the actual silhouette (shoulders, torso
// sides, legs, above the head) rather than everything funneling through
// one origin->face line — this is what lets separate strikes read as
// separate events instead of one overlapping flash. Derived from the same
// portrait-box geometry as ORIGIN/FACE_POINT, so they stay correct at
// every breakpoint.
const BODY_ANCHORS = {
  leftShoulder: { x: BOX_TO_CANVAS_X(0.3), y: BOX_TO_CANVAS_Y(0.2) },
  rightShoulder: { x: BOX_TO_CANVAS_X(0.7), y: BOX_TO_CANVAS_Y(0.2) },
  leftTorso: { x: BOX_TO_CANVAS_X(0.26), y: BOX_TO_CANVAS_Y(0.42) },
  rightTorso: { x: BOX_TO_CANVAS_X(0.74), y: BOX_TO_CANVAS_Y(0.42) },
  behind: { x: BOX_TO_CANVAS_X(0.5), y: BOX_TO_CANVAS_Y(0.3) },
  leftLeg: { x: BOX_TO_CANVAS_X(0.38), y: BOX_TO_CANVAS_Y(0.7) },
  rightLeg: { x: BOX_TO_CANVAS_X(0.62), y: BOX_TO_CANVAS_Y(0.7) },
  aboveHead: { x: BOX_TO_CANVAS_X(0.5), y: BOX_TO_CANVAS_Y(-0.03) },
};

type StrikeTier = "major" | "medium" | "small";
const TIER_CONFIG: Record<StrikeTier, { coreWidth: number; alphaMul: number; segments: number; jitter: number }> = {
  major: { coreWidth: 2.4, alphaMul: 1, segments: 8, jitter: 0.042 },
  medium: { coreWidth: 1.4, alphaMul: 0.75, segments: 6, jitter: 0.026 },
  small: { coreWidth: 0.8, alphaMul: 0.55, segments: 4, jitter: 0.015 },
};

interface StrikeSpec {
  startMs: number;
  durationMs: number;
  tier: StrikeTier;
  p0: { x: number; y: number };
  p1: { x: number; y: number };
  lastGen: number;
  shape: { x: number; y: number }[];
}

function offsetPoint(p: { x: number; y: number }, len: number) {
  const angle = rand(0, Math.PI * 2);
  return { x: p.x + Math.cos(angle) * len, y: p.y + Math.sin(angle) * len * 0.7 };
}

// The staged sequence itself — 3 major strikes, 5 medium arcs, 3 small
// branches, spread across ~1.8s of body-relative positions before the
// eyes take over as the payoff. Each entry gets its own short local arc
// (anchor -> a nearby offset point) rather than a long line across the
// whole figure, so strikes stay "close to the silhouette" per the brief.
function buildStrikeSpecs(): StrikeSpec[] {
  const a = BODY_ANCHORS;
  const defs: { startMs: number; durationMs: number; tier: StrikeTier; anchor: { x: number; y: number } }[] = [
    { startMs: 150, durationMs: 480, tier: "major", anchor: a.leftTorso },
    { startMs: 350, durationMs: 460, tier: "major", anchor: a.rightShoulder },
    { startMs: 550, durationMs: 320, tier: "medium", anchor: a.leftLeg },
    { startMs: 750, durationMs: 550, tier: "major", anchor: a.behind },
    { startMs: 1250, durationMs: 340, tier: "medium", anchor: a.leftShoulder },
    { startMs: 1450, durationMs: 300, tier: "medium", anchor: a.rightLeg },
    { startMs: 1550, durationMs: 260, tier: "small", anchor: a.rightTorso },
    { startMs: 1650, durationMs: 260, tier: "small", anchor: a.leftTorso },
    { startMs: 1750, durationMs: 260, tier: "small", anchor: a.aboveHead },
    { startMs: 1800, durationMs: 600, tier: "major", anchor: a.behind },
  ];
  return defs.map((d) => {
    const len = d.tier === "major" ? rand(0.1, 0.16) : d.tier === "medium" ? rand(0.06, 0.1) : rand(0.03, 0.06);
    return { startMs: d.startMs, durationMs: d.durationMs, tier: d.tier, p0: d.anchor, p1: offsetPoint(d.anchor, len), lastGen: -1000, shape: [] };
  });
}

// Calm, continuous neon-green ember/wisp effect around the portrait's
// feet, plus (once, on first load only) a brief cinematic lightning
// strike up through the figure to the face — a canvas + rAF particle
// system (no per-frame React state, no DOM particle elements). Renders
// nothing under prefers-reduced-motion — HeroPortrait's static origin glow
// covers that case, and the lightning is skipped entirely (it's the most
// "aggressive" motion here).
export default function HeroEnergyStream({ ready }: { ready: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isCompact = useIsMobile(1023);

  useEffect(() => {
    if (prefersReducedMotion || !ready) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Deliberately few — "the effect should breathe" — roughly 8-15
    // visible at once on desktop once fade-in/out edges are accounted
    // for, fewer still on mobile.
    const density = isCompact ? 0.5 : 1;
    const emberCount = Math.round(16 * density);
    const embers: Ember[] = Array.from({ length: emberCount }, () => {
      const e = spawnEmber();
      e.life = rand(0, e.maxLife); // desync initial spawns
      return e;
    });
    const wispCount = isCompact ? 1 : 3;
    const wisps: Wisp[] = Array.from({ length: wispCount }, () => {
      const w = spawnWisp();
      w.life = rand(0, w.maxLife);
      return w;
    });

    const footCount = Math.round(8 * density);
    const footParticles: FootParticle[] = Array.from({ length: footCount }, (_, i) =>
      spawnFootParticle(i % 2 === 0 ? LEFT_FOOT : RIGHT_FOOT)
    );

    // The one-time lightning sequence's spatially-distributed strikes —
    // built once per mount so each strike's shape stays stable between
    // its own regeneration ticks (see the draw loop).
    const strikeSpecs = buildStrikeSpecs();

    // Pre-rendered sprites (halo + bright core) — drawing scaled
    // `drawImage` calls is far cheaper than allocating a new
    // radialGradient (or using shadowBlur) for every particle on every
    // frame, needed to hold 60fps alongside everything else already
    // running (Lenis, other GSAP timelines).
    function makeSprite(inner: number) {
      const size = 128;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d")!;
      const grad = octx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, `rgba(${ACCENT},1)`);
      grad.addColorStop(inner, `rgba(${ACCENT},0.45)`);
      grad.addColorStop(1, `rgba(${ACCENT},0)`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
      return off;
    }
    const haloSprite = makeSprite(0.35);
    const coreSprite = makeSprite(0.6);

    function drawDot(px: number, py: number, r: number, alpha: number) {
      if (alpha <= 0.01) return;
      const haloSize = r * 6;
      ctx!.globalAlpha = alpha;
      ctx!.drawImage(haloSprite, px - haloSize / 2, py - haloSize / 2, haloSize, haloSize);
      const coreSize = r * 2.2;
      ctx!.globalAlpha = Math.min(alpha * 1.4, 1);
      ctx!.drawImage(coreSprite, px - coreSize / 2, py - coreSize / 2, coreSize, coreSize);
      ctx!.globalAlpha = 1;
    }

    function drawEmber(px: number, py: number, r: number, alpha: number, depth: EmberDepth) {
      if (alpha <= 0.01) return;
      // "back" reads as hazier/softer (bigger, dimmer halo; smaller, dimmer
      // core); "front" reads as sharper/brighter (tighter halo; bigger,
      // brighter core) — the depth cue the brief asks for, done with the
      // same cheap sprite technique rather than a per-particle blur filter.
      const haloSize = r * (depth === "back" ? 8 : 5);
      ctx!.globalAlpha = alpha * (depth === "back" ? 0.8 : 1);
      ctx!.drawImage(haloSprite, px - haloSize / 2, py - haloSize / 2, haloSize, haloSize);
      const coreSize = r * (depth === "back" ? 1.6 : 2.4);
      ctx!.globalAlpha = Math.min(alpha * (depth === "back" ? 0.9 : 1.5), 1);
      ctx!.drawImage(coreSprite, px - coreSize / 2, py - coreSize / 2, coreSize, coreSize);
      ctx!.globalAlpha = 1;
    }

    function drawBloom(cx: number, cy: number, sprite: HTMLCanvasElement, sizePx: number, alpha: number) {
      if (alpha <= 0.01) return;
      ctx!.globalAlpha = alpha;
      ctx!.drawImage(sprite, cx - sizePx / 2, cy - sizePx / 2, sizePx, sizePx);
      ctx!.globalAlpha = 1;
    }

    function drawBolt(points: { x: number; y: number }[], alpha: number, coreWidth: number) {
      if (alpha <= 0.01 || points.length < 2) return;
      ctx!.save();
      ctx!.lineCap = "round";
      ctx!.lineJoin = "round";
      ctx!.beginPath();
      ctx!.moveTo(points[0].x * width, points[0].y * height);
      for (let i = 1; i < points.length; i++) ctx!.lineTo(points[i].x * width, points[i].y * height);
      // Three strokes of the same path — soft outer glow, a strong neon-
      // green inner glow, then a near-white-green bright core on top —
      // cheap and reads as a hot electrical arc with real depth rather
      // than a flat line.
      ctx!.strokeStyle = `rgba(${ACCENT},${Math.min(alpha * 0.55, 1)})`;
      ctx!.lineWidth = coreWidth * 8;
      ctx!.stroke();
      ctx!.strokeStyle = `rgba(${ACCENT},${Math.min(alpha * 0.9, 1)})`;
      ctx!.lineWidth = coreWidth * 3;
      ctx!.stroke();
      ctx!.strokeStyle = `rgba(240,255,210,${Math.min(alpha * 1.4, 1)})`;
      ctx!.lineWidth = coreWidth;
      ctx!.stroke();
      ctx!.restore();
    }

    let raf = 0;
    let startTime: number | null = null;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let energyBoost = 0;

    // Lightning intro state — see the staged timings drawn from inside the
    // main loop below. Each entry in `strikeSpecs` re-rolls its own shape
    // every ~45ms while active (see the draw loop) rather than a smoothly
    // interpolated line. `lastEyeArcGen` does the same for the eye arcs.
    // `feetBurstSpawned`/`eyeDebrisSpawned` fire their one-shot particle
    // bursts exactly once.
    let eyeArcs: { x: number; y: number }[][] = [];
    let lastEyeArcGen = -1000;
    let feetBurstSpawned = false;
    let eyeDebrisSpawned = false;
    const debris: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number }[] = [];

    const draw = (now: number) => {
      if (startTime === null) startTime = now;
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      const time = (now - startTime) / 1000;
      const elapsedMs = now - startTime;

      // Gentle overall entrance ramp for the ambient layer only (the
      // lightning sequence has its own independent timing below).
      const introRaw = Math.min(elapsedMs / 1600, 1);
      const intro = introRaw * introRaw * (3 - 2 * introRaw);

      const curScrollY = window.scrollY;
      const scrollDelta = Math.abs(curScrollY - lastScrollY);
      lastScrollY = curScrollY;
      // Kept deliberately subtle — this is meant to feel calm, not reactive.
      energyBoost = Math.max(energyBoost * 0.9, Math.min(scrollDelta * 0.008, 1));
      const boost = 1 + energyBoost * 0.12;

      // The feet rise and fall in brightness across the whole lightning
      // sequence (not just one sharp pulse) — same overall build/settle
      // curve as the environment glow, so the body reads as one connected
      // reaction rather than isolated effects. Normalized so the curve's
      // own ~0.6 peak maps to a boost multiplier of ~1.
      const feetStrikeBoost = lightningPlayed ? 0 : bodyGlowEnvelope(elapsedMs) / 0.6;

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.15)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";

      // Foot-hugging orbit particles.
      for (const fp of footParticles) {
        fp.angle += fp.angleSpeed * dt * boost * (1 + feetStrikeBoost * 1.5);
        const wobble = (1 + Math.sin(time * 1.3 + fp.radiusPhase) * 0.3) * (1 + feetStrikeBoost * 0.4);
        const px = (fp.footX + Math.cos(fp.angle) * fp.radiusX * wobble) * width;
        const py = (fp.footY + Math.sin(fp.angle) * fp.radiusY * wobble) * height;
        const flicker = 0.55 + 0.45 * Math.sin(time * fp.flickerFreq + fp.flickerPhase);
        const size = fp.size * (1 + feetStrikeBoost * 0.6);
        drawDot(px, py, size, Math.min(flicker * 0.42 * intro * (1 + feetStrikeBoost * 1.4), 1));
      }

      // Ambient embers — slow rise that gradually blends into a loose,
      // bounded partial-orbit drift around the body (see emberPosition),
      // never a full circle, fading toward invisible near the face for
      // "front"-depth particles.
      for (const e of embers) {
        e.life += dt * boost;
        if (e.life >= e.maxLife) {
          Object.assign(e, spawnEmber());
          continue;
        }
        const age = e.life / e.maxLife;
        const pos = emberPosition(e, age, e.life, time);
        const { alpha, scale } = emberEnvelope(age);
        const faceFactor = faceExclusionFactor(pos.x, pos.y, e.depth);
        drawEmber(pos.x * width, pos.y * height, e.size * scale, alpha * e.baseAlpha * intro * faceFactor, e.depth);
      }

      // Wisps — a few extremely soft, slightly elongated glows drifting
      // upward, the faintest layer in the whole system.
      for (const w of wisps) {
        w.life += dt * boost;
        if (w.life >= w.maxLife) {
          Object.assign(w, spawnWisp());
          continue;
        }
        w.y += w.vy * dt * boost;
        w.x += Math.sin(w.phase + time * w.freq) * w.amp * dt * boost * 2;
        const age = w.life / w.maxLife;
        const { alpha, scale } = emberEnvelope(age);
        const sizePx = w.size * scale * Math.min(width, height) * 0.06;
        if (alpha > 0.01) {
          ctx.globalAlpha = alpha * 0.16 * intro;
          ctx.drawImage(haloSprite, w.x * width - sizePx * 0.5, w.y * height - sizePx * 0.9, sizePx, sizePx * 1.8);
          ctx.globalAlpha = 1;
        }
      }

      // One-time cinematic lightning sequence (~2.9s total, see
      // `strikeSpecs`/`BODY_GLOW_KEYFRAMES`): a low buildup, then 10
      // spatially-distributed strikes around the shoulders/torso/legs/
      // above the head — each with its own start time, its own visible
      // duration (260-600ms) and its own irregular flicker — followed by
      // the eyes as the extended payoff, then a settle back to nothing.
      // Gone for good after ~2.9s (see `lightningPlayed`).
      if (!lightningPlayed) {
        const bodyGlow = bodyGlowEnvelope(elapsedMs);

        // Ambient environment response — a big, soft, low-opacity breath
        // behind the whole scene that rises and falls with the sequence,
        // layered under (and independent of) the individual strikes.
        if (bodyGlow > 0.02) {
          drawBloom(
            FACE_POINT.x * width,
            (FACE_POINT.y + 0.25) * height,
            haloSprite,
            0.85 * Math.min(width, height),
            bodyGlow * 0.22
          );
        }

        // Faint pre-buildup, before the first real strike lands.
        if (elapsedMs < 150) {
          const buildProg = clamp01(elapsedMs / 150);
          if (Math.random() < buildProg * 0.3) {
            const anchor = [BODY_ANCHORS.leftTorso, BODY_ANCHORS.rightShoulder, ORIGIN][Math.floor(Math.random() * 3)];
            const a = rand(0, Math.PI * 2);
            const r = rand(0.01, 0.03);
            drawDot(
              (anchor.x + Math.cos(a) * r) * width,
              (anchor.y + Math.sin(a) * r) * height,
              rand(0.5, 1),
              rand(0.2, 0.5) * buildProg
            );
          }
        }

        // The strikes themselves — spatially distributed, individually
        // timed, individually flickering. Regenerating each one's shape
        // only while it's active (not globally) is what keeps them
        // reading as distinct events instead of one overlapping flash.
        for (const s of strikeSpecs) {
          if (elapsedMs < s.startMs || elapsedMs > s.startMs + s.durationMs) continue;
          if (elapsedMs - s.lastGen > 45) {
            s.lastGen = elapsedMs;
            const cfg = TIER_CONFIG[s.tier];
            s.shape = generateBolt(s.p0.x, s.p0.y, s.p1.x, s.p1.y, cfg.segments, cfg.jitter);
          }
          const local = clamp01((elapsedMs - s.startMs) / s.durationMs);
          const alpha = flickerEnvelope(local) * TIER_CONFIG[s.tier].alphaMul;
          drawBolt(s.shape, alpha, TIER_CONFIG[s.tier].coreWidth);
        }

        // THE PAYOFF (850-1550ms, ~700ms visible): both eyes flash + glow
        // + crackle with tiny arcs, plus a softer reflected flash across
        // the face — on its own extended window, distinct from the body
        // strikes above, so it reads as the sequence's climax rather than
        // one more overlapping bolt.
        if (elapsedMs >= 850 && elapsedMs <= 1550) {
          const local = clamp01((elapsedMs - 850) / 700);
          const eyeAlpha = flickerEnvelope(local);

          drawBloom(
            FACE_POINT.x * width,
            FACE_POINT.y * height,
            haloSprite,
            0.3 * Math.min(width, height),
            eyeAlpha * 0.28
          );

          for (const eye of [LEFT_EYE, RIGHT_EYE]) {
            drawBloom(eye.x * width, eye.y * height, haloSprite, 0.15 * Math.min(width, height), eyeAlpha * 0.85);
            drawBloom(
              eye.x * width,
              eye.y * height,
              coreSprite,
              0.1 * Math.min(width, height),
              Math.min(eyeAlpha * 1.3, 1)
            );
          }

          if (elapsedMs - lastEyeArcGen > 55) {
            lastEyeArcGen = elapsedMs;
            eyeArcs = [];
            for (const eye of [LEFT_EYE, RIGHT_EYE]) {
              const archCount = 2 + Math.round(Math.random());
              for (let a = 0; a < archCount; a++) {
                const angle = rand(0, Math.PI * 2);
                const len = rand(0.014, 0.03);
                eyeArcs.push(
                  generateBolt(eye.x, eye.y, eye.x + Math.cos(angle) * len, eye.y + Math.sin(angle) * len, 3, 0.007)
                );
              }
            }
          }
          eyeArcs.forEach((pts) => drawBolt(pts, eyeAlpha * 0.95, 0.8));
        }

        // One-shot reactions: a spark burst at the feet the moment the
        // first strike lands, and the eye arcs breaking into a handful of
        // fading fragments once their window ends — both share the same
        // lightweight `debris` update/draw below.
        if (!feetBurstSpawned && elapsedMs >= 150) {
          feetBurstSpawned = true;
          for (const foot of [LEFT_FOOT, RIGHT_FOOT]) {
            for (let i = 0; i < 5; i++) {
              const angle = rand(-Math.PI + 0.5, -0.5);
              const speed = rand(0.1, 0.22);
              debris.push({
                x: foot.x,
                y: foot.y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 0,
                maxLife: rand(0.35, 0.55),
                size: rand(1, 1.8),
              });
            }
          }
        }
        if (!eyeDebrisSpawned && elapsedMs >= 1500) {
          eyeDebrisSpawned = true;
          for (const eye of [LEFT_EYE, RIGHT_EYE]) {
            for (let i = 0; i < 4; i++) {
              const angle = rand(0, Math.PI * 2);
              const speed = rand(0.02, 0.06);
              debris.push({
                x: eye.x,
                y: eye.y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 0,
                maxLife: rand(0.15, 0.3),
                size: rand(0.6, 1.2),
              });
            }
          }
        }
        for (let i = debris.length - 1; i >= 0; i--) {
          const d = debris[i];
          d.life += dt;
          if (d.life >= d.maxLife) {
            debris.splice(i, 1);
            continue;
          }
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          const fade = 1 - d.life / d.maxLife;
          drawDot(d.x * width, d.y * height, d.size, fade * 0.8);
        }

        if (elapsedMs > 2900) lightningPlayed = true;
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [ready, prefersReducedMotion, isCompact]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -z-10 bottom-0 right-0 h-[122%] w-[150%]"
    />
  );
}
