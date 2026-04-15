"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const bgX = useTransform(springX, [-1, 1], ["-15px", "15px"]);
  const bgY = useTransform(springY, [-1, 1], ["-15px", "15px"]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mouseX.set((e.clientX / w) * 2 - 1);
      mouseY.set((e.clientY / h) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6">
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute -right-[10%] top-1/4 select-none font-jp text-[40rem] font-black leading-none text-neutral-100 md:text-[55rem]"
        aria-hidden
      >
        時
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,102,255,0.06),transparent_60%)]"
        aria-hidden
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease }}
        className="relative z-10 mb-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
      >
        <span className="h-px w-6 bg-muted" />
        Portfolio / 2026
        <span className="h-px w-6 bg-muted" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease }}
        className="relative z-10 font-jp text-center text-5xl font-black leading-[1.08] tracking-tight text-ink md:text-7xl lg:text-[112px]"
      >
        <span className="block whitespace-nowrap">自動化で、</span>
        <span className="block whitespace-nowrap">人に時間を返す。</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease }}
        className="relative z-10 mt-10 max-w-xl text-center text-base leading-relaxed text-muted md:text-lg"
      >
        Engineering time back, one workflow at a time.
        <br />
        <span className="text-sm">
          Python × TypeScript × AI — Noriyoshi Aso
        </span>
      </motion.p>

<motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2, ease }}
        className="absolute right-8 top-28 z-10 hidden flex-col items-end gap-3 md:flex"
      >
        <div className="flex items-center gap-2 rounded-full border border-subtle bg-background/70 px-3 py-1.5 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-500">
            <span className="block h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground">
            Available for hire
          </span>
        </div>
        <div className="rounded-full border border-subtle bg-background/70 px-3 py-1.5 backdrop-blur-sm">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Tokyo / JST
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4, ease }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block h-10 w-px bg-foreground"
        />
      </motion.div>
    </section>
  );
}
