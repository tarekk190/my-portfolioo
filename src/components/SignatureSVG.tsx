"use client";

import { motion } from "framer-motion";

const DASH = 1600;
const FONT_STACK =
  "'Segoe Script','Brush Script MT','Snell Roundhand',cursive";

export default function SignatureSVG({
  className = "",
  start = true,
}: {
  className?: string;
  start?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 560 160"
      className={className}
      role="img"
      aria-label="Tarek Helal signature"
    >
      <motion.text
        x="8"
        y="100"
        fontSize="68"
        fontFamily={FONT_STACK}
        fill="transparent"
        stroke="#f3f3ee"
        strokeWidth={1.5}
        strokeDasharray={DASH}
        aria-hidden="true"
        initial={{ strokeDashoffset: DASH }}
        animate={{ strokeDashoffset: start ? 0 : DASH }}
        transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
      >
        Tarek Helal
      </motion.text>
      <motion.text
        x="8"
        y="100"
        fontSize="68"
        fontFamily={FONT_STACK}
        fill="#f3f3ee"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: start ? 1 : 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
      >
        Tarek Helal
      </motion.text>
    </svg>
  );
}
