"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import CountUp from "@/components/common/CountUp";

const ease = [0.22, 1, 0.36, 1] as const;

const logLines = [
  '契約内容について教えてください',
  '解約手続きの方法',
  '保険料の変更は可能？',
  '家族を追加したい',
  '引き落とし日を教えて',
  '住所変更したいです',
  '契約者の変更について',
  '事故時の連絡先',
  '証券がなくした',
  '保険料控除証明書',
];

const categories = [
  { label: "契約内容", value: 28, color: "#0066FF" },
  { label: "手続き", value: 22, color: "#6366F1" },
  { label: "支払い", value: 16, color: "#8B5CF6" },
  { label: "変更依頼", value: 14, color: "#EC4899" },
  { label: "事故対応", value: 11, color: "#F59E0B" },
  { label: "その他", value: 9, color: "#10B981" },
];

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const large = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y}`;
}

export default function LogAnalysisSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  let cumulative = 0;

  return (
    <section
      ref={ref}
      id="spotlight-log"
      className="relative overflow-hidden bg-surface px-6 py-32 md:py-48"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_auto] lg:gap-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease }}
            className="mb-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
          >
            <span className="text-accent">Spotlight</span>
            <span>/ 03</span>
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease }}
            className="font-jp text-3xl font-black leading-[1.15] tracking-tight text-ink md:text-5xl lg:text-6xl"
          >
            <span className="block whitespace-nowrap">60万件の声を、</span>
            <span className="block whitespace-nowrap">数字にする。</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-8 max-w-md font-jp text-base leading-[1.9] text-foreground md:text-lg"
          >
            保険業の顧客問い合わせログを、形態素解析でカテゴリ別に自動分類。
            <br />
            年間60万件の「声」を、月次レビュー用のレポートに変換します。
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="mt-4 max-w-md text-sm leading-[1.9] text-muted md:text-base"
          >
            Morphological analysis + k-means clustering over 600k yearly customer
            logs. Surfaces category distributions for exec review.
          </motion.p>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-subtle pt-8">
            <Stat value={60} suffix="万" label="件 / 年" sub="inquiry volume" />
            <Stat value={6} suffix="" label="Categories" sub="auto-clustered" />
            <Stat value={73} suffix="%" label="Top 6" sub="covered" />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {[
              "Python",
              "SudachiPy",
              "scikit-learn",
              "Pandas",
              "NumPy",
              "openpyxl",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border border-subtle bg-background px-3 py-1 font-mono text-[11px] text-muted"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="mb-4 overflow-hidden rounded-xl border border-subtle bg-ink p-4 shadow-lg">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent-glow">
                inquiry_log.stream
              </span>
            </div>
            <div className="relative h-32 overflow-hidden">
              <motion.div
                initial={{ y: 0 }}
                animate={inView ? { y: -240 } : {}}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="flex flex-col gap-2"
              >
                {[...logLines, ...logLines, ...logLines].map((line, i) => (
                  <div
                    key={i}
                    className="font-mono text-[11px] text-neutral-400"
                  >
                    <span className="text-accent-glow">→</span>{" "}
                    <span className="text-neutral-500">
                      2026-04-{String((i % 30) + 1).padStart(2, "0")}
                    </span>{" "}
                    <span className="text-neutral-300">{line}</span>
                  </div>
                ))}
              </motion.div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-ink to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-ink to-transparent" />
            </div>
          </div>

          <div className="rounded-2xl border border-subtle bg-background p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.2)]">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                Categorized
              </span>
              <span className="font-mono text-[10px] text-accent">
                k-means · 0.8s
              </span>
            </div>

            <div className="flex items-center justify-center">
              <svg width="200" height="200" viewBox="0 0 200 200">
                {categories.map((c, i) => {
                  const start = (cumulative / 100) * 360;
                  const end = ((cumulative + c.value) / 100) * 360;
                  cumulative += c.value;
                  return (
                    <motion.path
                      key={c.label}
                      d={arcPath(100, 100, 75, start, end)}
                      fill="none"
                      stroke={c.color}
                      strokeWidth="18"
                      strokeLinecap="butt"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{
                        duration: 0.8,
                        delay: 0.5 + i * 0.15,
                        ease,
                      }}
                    />
                  );
                })}
                <motion.text
                  x="100"
                  y="95"
                  textAnchor="middle"
                  className="fill-ink"
                  style={{ fontSize: "28px", fontWeight: 900 }}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.8 }}
                >
                  6
                </motion.text>
                <motion.text
                  x="100"
                  y="115"
                  textAnchor="middle"
                  className="fill-muted font-mono"
                  style={{ fontSize: "9px", letterSpacing: "0.15em" }}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 2 }}
                >
                  CLUSTERS
                </motion.text>
              </svg>
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {categories.map((c, i) => (
                <motion.li
                  key={c.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.5 + i * 0.08 }}
                  className="flex items-center gap-2"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: c.color }}
                  />
                  <span className="font-jp text-[11px] text-foreground">
                    {c.label}
                  </span>
                  <span className="ml-auto font-mono text-[10px] text-muted">
                    {c.value}%
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  value,
  suffix,
  label,
  sub,
}: {
  value: number;
  suffix: string;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex flex-col">
      <CountUp
        value={value}
        suffix={suffix}
        className="text-3xl font-black tracking-tight text-ink md:text-5xl"
      />
      <span className="mt-2 text-[11px] text-foreground md:text-xs">
        {label}
      </span>
      <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        {sub}
      </span>
    </div>
  );
}
