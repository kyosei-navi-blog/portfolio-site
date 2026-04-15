"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  SiGooglesheets,
  SiGoogledrive,
  SiDiscord,
} from "react-icons/si";
import CountUp from "@/components/common/CountUp";

const ease = [0.22, 1, 0.36, 1] as const;

const rows = [
  { name: "佐藤", start: "08:00", end: "17:30", hours: 8.5 },
  { name: "田中", start: "08:15", end: "18:00", hours: 8.75 },
  { name: "鈴木", start: "07:45", end: "17:00", hours: 8.25 },
  { name: "山田", start: "08:30", end: "19:00", hours: 9.5 },
  { name: "高橋", start: "08:00", end: "18:30", hours: 9.5 },
];

export default function KintaiSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      id="spotlight-kintai"
      className="relative overflow-hidden bg-background px-6 py-32 md:py-48"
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
            <span>/ 02</span>
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease }}
            className="font-jp text-3xl font-black leading-[1.15] tracking-tight text-ink md:text-5xl lg:text-6xl"
          >
            <span className="block whitespace-nowrap">3時間の集計が、</span>
            <span className="block whitespace-nowrap">10秒になる。</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-8 max-w-md font-jp text-base leading-[1.9] text-foreground md:text-lg"
          >
            建設現場の勤怠データをGoogle Sheetsに集める。
            <br />
            集計ボタンを押すと、Driveにフォルダが自動生成され、Discordに完了通知が飛びます。
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="mt-4 max-w-md text-sm leading-[1.9] text-muted md:text-base"
          >
            Weekly attendance rollup. One button → folders created with ACLs,
            notifications fanned out to Discord and LINE.
          </motion.p>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-subtle pt-8">
            <Stat value={3} suffix="h" label="Before" sub="manual tally" />
            <Stat value={10} suffix="s" label="After" sub="one button" />
            <Stat value={1080} suffix="x" label="Faster" sub="weekly ritual" />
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
              "Pandas",
              "Google Sheets API",
              "Google Drive API",
              "Discord.py",
              "LINE Bot SDK",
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
          <div className="overflow-hidden rounded-2xl border border-subtle bg-background shadow-[0_40px_100px_-20px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between border-b border-subtle bg-surface px-4 py-3">
              <div className="flex items-center gap-2">
                <SiGooglesheets className="h-4 w-4" style={{ color: "#0F9D58" }} />
                <span className="font-mono text-[11px] text-foreground">
                  勤怠_2026_04.xlsx
                </span>
              </div>
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-yellow-400" />
                <span className="h-2 w-2 rounded-full bg-green-400" />
              </div>
            </div>

            <div className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-px bg-subtle">
              {["名前", "開始", "終了", "労働"].map((h) => (
                <div
                  key={h}
                  className="bg-surface px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-muted"
                >
                  {h}
                </div>
              ))}
            </div>

            {rows.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1, ease }}
                className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-px bg-subtle"
              >
                <div className="bg-background px-3 py-2 text-xs font-medium text-ink">
                  {r.name}
                </div>
                <div className="bg-background px-3 py-2 font-mono text-xs text-foreground">
                  {r.start}
                </div>
                <div className="bg-background px-3 py-2 font-mono text-xs text-foreground">
                  {r.end}
                </div>
                <motion.div
                  initial={{ backgroundColor: "#ffffff" }}
                  animate={
                    inView
                      ? { backgroundColor: ["#ffffff", "#dbeafe", "#ffffff"] }
                      : {}
                  }
                  transition={{ duration: 0.8, delay: 1.2 + i * 0.1 }}
                  className="bg-background px-3 py-2 font-mono text-xs text-accent"
                >
                  {r.hours}h
                </motion.div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 1.8 }}
              className="flex items-center justify-between border-t border-subtle bg-surface px-4 py-3"
            >
              <span className="font-mono text-[10px] text-muted">
                Total: 44.5h
              </span>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                animate={inView ? { scale: [1, 1.05, 1] } : {}}
                transition={{
                  duration: 0.5,
                  delay: 2.2,
                  times: [0, 0.5, 1],
                }}
                className="rounded-full bg-accent px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white"
              >
                集計実行
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 2.8, ease }}
            className="absolute -right-4 -top-8 flex items-center gap-2 rounded-xl border border-subtle bg-background px-3 py-2 shadow-lg md:-right-10 md:-top-6"
          >
            <SiGoogledrive className="h-4 w-4" style={{ color: "#1FA463" }} />
            <div className="flex flex-col">
              <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
                Drive
              </span>
              <span className="font-mono text-[10px] text-foreground">
                2026-04/ 作成
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={inView ? { opacity: 1, scale: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 3.2, ease }}
            className="absolute -left-4 -bottom-8 flex items-center gap-2 rounded-xl border border-subtle bg-background px-3 py-2 shadow-lg md:-left-10 md:-bottom-6"
          >
            <SiDiscord className="h-4 w-4" style={{ color: "#5865F2" }} />
            <div className="flex flex-col">
              <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
                Discord
              </span>
              <span className="font-mono text-[10px] text-foreground">
                集計完了 ✓
              </span>
            </div>
          </motion.div>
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
