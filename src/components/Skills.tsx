"use client";

import { motion } from "framer-motion";
import Marquee from "./Marquee";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-28 sm:px-10 lg:px-16 lg:py-40"
    >
      <div className="mb-16 flex items-end justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl"
        >
          Skills &amp;
          <br />
          Toolkit
        </motion.h2>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden text-xs uppercase tracking-[0.3em] text-muted sm:block"
        >
          03 / Capabilities
        </motion.span>
      </div>

      <div className="flex flex-col gap-14">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className={i % 2 === 1 ? "lg:-rotate-1" : ""}
          >
            <h3 className="mb-4 pl-1 text-xs uppercase tracking-[0.3em] text-muted">
              {group.title}
            </h3>
            <Marquee items={group.skills} direction={group.direction} speed={group.speed} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
