"use client";

import { motion } from "motion/react";
import CountUp from "@/components/common/CountUp";

const ease = [0.22, 1, 0.36, 1] as const;

type Impact = {
  name: string;
  nameEn: string;
  industry: string;
  beforeLabel: string;
  afterLabel: string;
  beforeMin: number;
  afterMin: number;
};

const MAX_MIN = 960;

const impacts: Impact[] = [
  {
    name: "勤怠集計システム",
    nameEn: "Attendance Aggregator",
    industry: "建設業",
    beforeLabel: "手作業 3時間/週",
    afterLabel: "自動 10秒",
    beforeMin: 180,
    afterMin: 0.17,
  },
  {
    name: "問い合わせログ分析",
    nameEn: "Inquiry Log Analyzer",
    industry: "保険業",
    beforeLabel: "手集計 約2日/月",
    afterLabel: "自動 5分",
    beforeMin: 960,
    afterMin: 5,
  },
  {
    name: "帳票自動生成",
    nameEn: "Report Auto-Gen",
    industry: "福祉",
    beforeLabel: "手作業 1.5時間/件",
    afterLabel: "自動 30秒",
    beforeMin: 90,
    afterMin: 0.5,
  },
  {
    name: "ブログ記事生成",
    nameEn: "AI Blog Writer",
    industry: "個人開発",
    beforeLabel: "手書き 4時間/本",
    afterLabel: "AI 5分",
    beforeMin: 240,
    afterMin: 5,
  },
];

export default function Impact() {
  return (
    <section
      id="impact"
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
          <span className="text-accent">Impact</span>
          <span>/ 時間の捻出</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease }}
          className="font-jp text-4xl font-black leading-[1.15] tracking-tight text-ink md:text-6xl lg:text-7xl"
        >
          <span className="block whitespace-nowrap">時間は、</span>
          <span className="block whitespace-nowrap">取り戻せる。</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-10 max-w-2xl font-jp text-base leading-[1.9] text-muted md:text-lg"
        >
          手作業でやっていた仕事が、コードで置き換わるとどれだけ時間が変わるか。
          実案件のビフォーアフターです。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="mt-20 flex flex-col gap-6 border-t border-subtle pt-12 md:flex-row md:items-end md:justify-between md:gap-12 md:pt-16"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
              Monthly time reclaimed (est.)
            </p>
            <p className="mt-4 flex items-baseline gap-3">
              <CountUp
                value={40}
                suffix="+"
                className="text-7xl font-black leading-none tracking-tight text-ink md:text-[140px]"
              />
              <span className="font-jp text-2xl font-bold text-ink md:text-4xl">
                時間 / 月
              </span>
            </p>
          </div>
          <p className="max-w-xs font-jp text-sm leading-[1.9] text-muted md:text-right md:text-base">
            6案件以上のライブ自動化の合計。
            <br />
            積み重なると、仕事終わりが変わります。
          </p>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          transition={{ staggerChildren: 0.18 }}
          className="mt-20 flex flex-col gap-14 md:mt-28 md:gap-16"
        >
          {impacts.map((impact) => (
            <motion.li
              key={impact.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease }}
              className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr] md:gap-12"
            >
              <div>
                <h3 className="font-jp text-xl font-bold text-ink md:text-2xl">
                  {impact.name}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {impact.nameEn}
                </p>
                <span className="mt-3 inline-flex rounded-full border border-subtle px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {impact.industry}
                </span>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Before
                  </span>
                  <div className="relative flex-1">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: impact.beforeMin / MAX_MIN }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1.2, delay: 0.2, ease }}
                      className="h-9 origin-left rounded-md bg-ink"
                    />
                  </div>
                  <span className="w-28 shrink-0 text-right font-jp text-xs leading-tight text-ink md:w-40 md:text-sm">
                    {impact.beforeLabel}
                  </span>
                </div>

                <div className="flex items-center gap-3 md:gap-4">
                  <span className="w-14 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    After
                  </span>
                  <div className="relative flex-1">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{
                        scaleX: Math.max(impact.afterMin / MAX_MIN, 0.004),
                      }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1, delay: 1, ease }}
                      className="h-9 origin-left rounded-md bg-accent"
                    />
                  </div>
                  <span className="w-28 shrink-0 text-right font-jp text-xs font-bold leading-tight text-accent md:w-40 md:text-sm">
                    {impact.afterLabel}
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 max-w-3xl font-jp text-base leading-[1.9] text-muted md:mx-auto md:text-center md:text-lg"
        >
          自動化は派手な仕事じゃない。
          <br />
          でも「毎週3時間やっていた作業」を10秒にする。
          <br />
          それが積み重なると、人の生活に時間が戻ります。
        </motion.p>
      </div>
    </section>
  );
}
