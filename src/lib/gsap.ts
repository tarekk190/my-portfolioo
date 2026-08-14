"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

// Mirrors --ease-signature in globals.css (cubic-bezier(0.16, 1, 0.3, 1)) —
// the site-wide expo-out easing, now usable from GSAP as ease: "signature".
const SIGNATURE_EASE = "0.16, 1, 0.3, 1";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create("signature", SIGNATURE_EASE);
}

export { gsap, ScrollTrigger, CustomEase };
