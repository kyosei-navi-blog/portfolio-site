"use client";

import { motion } from "motion/react";
import {
  SiGooglesheets,
  SiGoogleforms,
  SiGooglechrome,
  SiPython,
  SiOpenai,
  SiDiscord,
  SiSlack,
  SiGmail,
  SiGoogledrive,
  SiNotion,
} from "react-icons/si";
import { HiArrowRight } from "react-icons/hi";

const ease = [0.22, 1, 0.36, 1] as const;

const inputs = [
  { Icon: SiGooglesheets, label: "Sheets", color: "#0F9D58" },
  { Icon: SiGoogleforms, label: "Forms", color: "#7248B9" },
  { Icon: SiGooglechrome, label: "Web Scrape", color: "#4285F4" },
];

const outputs = [
  { Icon: SiGoogledrive, label: "Drive Folder", color: "#1FA463" },
  { Icon: SiDiscord, label: "Discord", color: "#5865F2" },
  { Icon: SiSlack, label: "Slack", color: "#4A154B" },
  { Icon: SiGmail, label: "Email", color: "#EA4335" },
  { Icon: SiNotion, label: "Notion", color: "#000000" },
];

const orbiters = [
  { Icon: SiPython, color: "#3776AB", angle: 0 },
  { Icon: SiOpenai, color: "#D97757", angle: 90 },
  { Icon: SiPython, color: "#3776AB", angle: 180 },
  { Icon: SiOpenai, color: "#D97757", angle: 270 },
];

export default function AutomationFlow() {
  return (
    <section
      id="automation"
      className="relative overflow-hidden bg-surface px-6 py-32 md:py-48"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease }}
          className="mb-16 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
        >
          <span className="text-accent">How</span>
          <span>/ 自動化のしくみ</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease }}
          className="font-jp text-4xl font-black leading-[1.15] tracking-tight text-ink md:text-6xl lg:text-7xl"
        >
          <span className="block whitespace-nowrap">入って、</span>
          <span className="block whitespace-nowrap">流れて、</span>
          <span className="block whitespace-nowrap">届く。</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-10 max-w-2xl font-jp text-base leading-[1.9] text-muted md:text-lg"
        >
          自動化と聞くと難しそうに見えますが、やっていることはシンプル。
          データを「拾う」→「加工する」→「届ける」の3ステップを、人の代わりにコードがやり続けるだけです。
        </motion.p>

        <div className="mt-20 grid grid-cols-1 items-center gap-8 md:mt-28 md:grid-cols-[1fr_auto_1.2fr_auto_1fr] md:gap-4">
          <FlowColumn
            label="01 / Input"
            heading="拾う"
            sub="Sheets / Forms / Web"
            items={inputs}
            delay={0}
          />

          <FlowArrow direction="right" delay={0.3} />

          <FlowEngine />

          <FlowArrow direction="right" delay={0.6} />

          <FlowColumn
            label="03 / Output"
            heading="届く"
            sub="Discord / Mail / Drive"
            items={outputs}
            delay={0.9}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 max-w-3xl font-jp text-base leading-[1.9] text-muted md:mx-auto md:text-center md:text-lg"
        >
          一度作ってしまえば、あとは勝手に動き続けます。
          <br />
          人がやっていた毎週・毎日の作業が、「気がついたら終わっている」状態に変わります。
        </motion.p>
      </div>
    </section>
  );
}

function FlowColumn({
  label,
  heading,
  sub,
  items,
  delay,
}: {
  label: string;
  heading: string;
  sub: string;
  items: { Icon: React.ComponentType<{ className?: string }>; label: string; color: string }[];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay, ease }}
      className="flex flex-col"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
        {label}
      </span>
      <h3 className="mt-3 font-jp text-2xl font-bold text-ink md:text-3xl">
        {heading}
      </h3>
      <p className="mt-1 text-xs text-muted md:text-sm">{sub}</p>

      <ul className="mt-6 flex flex-col gap-3">
        {items.map((item, i) => (
          <motion.li
            key={item.label}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: delay + 0.1 + i * 0.1, ease }}
            className="group relative flex items-center gap-3 rounded-xl border border-subtle bg-background px-4 py-3 transition-all hover:-translate-x-1 hover:border-foreground"
          >
            <item.Icon className="h-5 w-5 shrink-0 text-foreground" />
            <span className="font-mono text-xs text-foreground md:text-sm">
              {item.label}
            </span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="ml-auto h-1.5 w-1.5 rounded-full bg-accent"
            />
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

function FlowArrow({ direction, delay }: { direction: "right"; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="hidden flex-col items-center justify-center md:flex"
      aria-hidden
    >
      <div className="relative h-10 w-24">
        <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-subtle" />
        {[0, 0.5, 1].map((d) => (
          <motion.span
            key={d}
            animate={{ x: ["-10%", "110%"], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.6,
              delay: d,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
          />
        ))}
        <HiArrowRight className="absolute -right-1 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
      </div>
    </motion.div>
  );
}

function FlowEngine() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay: 0.4, ease }}
      className="relative mx-auto flex h-72 w-72 items-center justify-center md:h-80 md:w-80"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,102,255,0.18),transparent_70%)]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        {orbiters.map((o, i) => {
          const rad = (o.angle * Math.PI) / 180;
          const r = 130;
          const x = Math.cos(rad) * r;
          const y = Math.sin(rad) * r;
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 -ml-6 -mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-subtle bg-background shadow-lg"
              style={{ transform: `translate(${x}px, ${y}px)` }}
            >
              <o.Icon className="h-5 w-5" style={{ color: o.color }} />
            </div>
          );
        })}
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-12 rounded-full border border-dashed border-accent/40"
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute inset-20 rounded-full border border-subtle"
      />

      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-ink shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)]"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-glow">
          02 / Engine
        </span>
        <span className="mt-1 font-jp text-xl font-bold text-background">
          流れる
        </span>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="mt-2 flex gap-1"
        >
          <span className="h-1 w-1 rounded-full bg-accent-glow" />
          <span className="h-1 w-1 rounded-full bg-accent-glow" />
          <span className="h-1 w-1 rounded-full bg-accent-glow" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
