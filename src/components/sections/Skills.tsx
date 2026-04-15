"use client";

import { motion } from "motion/react";
import { skillGroups } from "@/data/skills";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-background px-6 py-32 md:py-48"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
          className="mb-16 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
        >
          <span className="text-accent">03</span>
          <span>/ Skills</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease }}
          className="font-jp text-4xl font-black leading-[1.15] tracking-tight text-ink md:text-6xl lg:text-7xl"
        >
          <span className="block whitespace-nowrap">道具は、</span>
          <span className="block whitespace-nowrap">目的のために選ぶ。</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-10 max-w-2xl text-base leading-[1.9] text-muted md:text-lg"
        >
          A toolkit shaped by six industries of hands-on work. Pick what fits,
          keep what ships, drop what doesn&rsquo;t serve the user.
        </motion.p>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.08 }}
          className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-subtle bg-subtle md:mt-28 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.li
              key={group.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease }}
              className="flex flex-col gap-6 bg-background p-8 md:p-10"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.3em] ${
                  group.accent === "accent"
                    ? "text-accent"
                    : group.accent === "neutral"
                      ? "text-neutral-400"
                      : "text-muted"
                }`}
              >
                {group.label}
              </span>
              <h3 className="font-jp text-xl font-bold leading-snug text-ink md:text-2xl">
                {group.heading}
              </h3>
              <ul className="mt-auto flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-subtle px-3 py-1 font-mono text-[11px] text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
