"use client";

import { motion } from "motion/react";
import CountUp from "@/components/common/CountUp";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: 4, suffix: "+", label: "Years with Python", sub: "2021 →" },
  { value: 20, suffix: "+", label: "Projects shipped", sub: "6 industries" },
  { value: 2, suffix: "", label: "Core languages", sub: "Python / TypeScript" },
];

export default function About() {
  return (
    <section
      id="about"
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
          <span className="text-accent">01</span>
          <span>/ About</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease }}
          className="font-jp text-4xl font-black leading-[1.15] tracking-tight text-ink md:text-6xl lg:text-7xl"
        >
          <span className="block whitespace-nowrap">仕組みで、</span>
          <span className="block whitespace-nowrap">人の手間を、</span>
          <span className="block whitespace-nowrap">静かに消す。</span>
        </motion.h2>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="font-jp text-base leading-[1.9] text-foreground md:text-lg"
          >
            麻生則義、東京在住。Python歴4年。建設・法務・保険・教育・福祉など、業界を問わず「手作業で回っている仕事」をコードで静かに消してきました。
            <br />
            <br />
            現在はTypeScript / Next.js / Claude APIによるAI領域へ軸足を広げつつ、興味があるのは「技術そのもの」ではなく「誰かの時間を返す」ことです。
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="text-base leading-[1.9] text-muted md:text-lg"
          >
            Noriyoshi Aso — an automation engineer based in Tokyo. Four years
            into Python, shipping tools across six industries. Now moving into
            AI / RAG work with Claude, Next.js, and modern TypeScript stacks.
            <br />
            <br />
            Less interested in tech for its own sake, more interested in giving
            people back their time.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.15 }}
          className="mt-24 grid grid-cols-3 gap-6 border-t border-subtle pt-12 md:mt-32"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease }}
              className="flex flex-col"
            >
              <CountUp
                value={stat.value}
                suffix={stat.suffix}
                className="text-5xl font-black tracking-tight text-ink md:text-7xl lg:text-8xl"
              />
              <span className="mt-3 text-sm text-foreground md:text-base">
                {stat.label}
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:text-[11px]">
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
