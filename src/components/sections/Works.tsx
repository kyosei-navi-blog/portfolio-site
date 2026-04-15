"use client";

import { motion } from "motion/react";
import { projects } from "@/data/projects";
import { getTechIcon } from "@/lib/techIcons";

const ease = [0.22, 1, 0.36, 1] as const;

const categoryAccent: Record<string, string> = {
  automation: "text-neutral-500",
  ai: "text-accent",
  web: "text-blue-500",
  scraping: "text-emerald-500",
  meta: "text-rose-500",
};

export default function Works() {
  return (
    <section
      id="works"
      className="relative bg-surface px-6 py-32 md:py-48"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
          className="mb-16 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
        >
          <span className="text-accent">02</span>
          <span>/ Works</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease }}
          className="font-jp text-4xl font-black leading-[1.15] tracking-tight text-ink md:text-6xl lg:text-7xl"
        >
          <span className="block whitespace-nowrap">作ったもの、</span>
          <span className="block whitespace-nowrap">消した手間。</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-10 max-w-2xl text-base leading-[1.9] text-muted md:text-lg"
        >
          Selected projects across six industries. Each one started with
          someone saying{" "}
          <span className="text-foreground">&ldquo;これ、毎回やってる&rdquo;</span>
          .
        </motion.p>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.08 }}
          className="mt-20 grid grid-cols-1 gap-5 md:mt-28 md:grid-cols-2"
        >
          {projects.map((p) => (
            <motion.li
              key={p.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease }}
              className="group relative flex flex-col rounded-2xl border border-subtle bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)] md:p-10"
            >
              <div className="mb-6 flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.3em] ${
                    categoryAccent[p.category] ?? "text-muted"
                  }`}
                >
                  {p.categoryLabel}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {p.year}
                </span>
              </div>

              <div className="mb-8 flex flex-wrap gap-2">
                {p.tech.slice(0, 4).map((t) => {
                  const { Icon, color } = getTechIcon(t);
                  return (
                    <motion.span
                      key={t}
                      whileHover={{ scale: 1.1, rotate: -4 }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-subtle bg-surface transition-colors group-hover:bg-background"
                      title={t}
                    >
                      <Icon
                        className="h-5 w-5 transition-transform group-hover:scale-110"
                        style={{ color }}
                      />
                    </motion.span>
                  );
                })}
                {p.tech.length > 4 ? (
                  <span className="flex h-10 items-center rounded-xl border border-subtle px-3 font-mono text-[10px] text-muted">
                    +{p.tech.length - 4}
                  </span>
                ) : null}
              </div>

              <h3 className="font-jp text-xl font-bold leading-snug text-ink md:text-2xl">
                {p.title.ja}
              </h3>
              <p className="mt-2 text-[13px] text-muted md:text-sm">
                {p.title.en}
                {p.industry ? ` — ${p.industry}` : ""}
              </p>

              {p.highlight ? (
                <span className="mt-5 inline-flex self-start rounded-full bg-ink px-3 py-1 text-[11px] font-medium text-background">
                  {p.highlight}
                </span>
              ) : null}

              <p className="mt-6 font-jp text-sm leading-[1.9] text-foreground md:text-[15px]">
                {p.summary.ja}
              </p>

              <ul className="mt-auto flex flex-wrap gap-1.5 pt-8">
                {p.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-subtle px-2.5 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:border-muted group-hover:text-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
        >
          — {projects.length} of 26+ projects —
        </motion.p>
      </div>
    </section>
  );
}
