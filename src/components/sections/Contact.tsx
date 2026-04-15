"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const links = [
  {
    label: "Email",
    value: "noriyoshi.aso@example.com",
    href: "mailto:noriyoshi.aso@example.com",
  },
  {
    label: "GitHub",
    value: "github.com/nyanyacyan",
    href: "https://github.com/nyanyacyan",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/noriyoshi-aso",
    href: "https://www.linkedin.com/",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-ink px-6 py-32 text-background md:py-48"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
          className="mb-16 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-neutral-500"
        >
          <span className="text-accent-glow">04</span>
          <span>/ Contact</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease }}
          className="font-jp text-5xl font-black leading-[1.08] tracking-tight text-background md:text-7xl lg:text-8xl"
        >
          <span className="block whitespace-nowrap">話を、</span>
          <span className="block whitespace-nowrap">聞かせてください。</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-10 max-w-2xl text-base leading-[1.9] text-neutral-400 md:text-lg"
        >
          Open to full-time, contract, and project work — especially around
          automation engineering and applied LLM systems. Feel free to reach
          out in Japanese or English.
        </motion.p>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
          className="mt-20 divide-y divide-neutral-800 border-y border-neutral-800"
        >
          {links.map((link) => (
            <motion.li
              key={link.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease }}
            >
              <a
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="group flex items-center justify-between py-8 transition-colors hover:text-accent-glow md:py-10"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-neutral-500 transition-colors group-hover:text-accent-glow">
                  {link.label}
                </span>
                <span className="flex items-center gap-4 text-xl md:text-3xl lg:text-4xl">
                  <span className="transition-transform group-hover:-translate-x-2">
                    {link.value}
                  </span>
                  <span className="transition-transform group-hover:translate-x-2">
                    →
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-24 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-neutral-600"
        >
          Noriyoshi Aso © 2026 — Built with Next.js, Tailwind, motion & Claude
        </motion.p>
      </div>
    </section>
  );
}
