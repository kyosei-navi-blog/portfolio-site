"use client";

import { motion } from "motion/react";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiFastapi,
  SiNestjs,
  SiOpenai,
  SiGooglecloud,
  SiPostgresql,
  SiDocker,
  SiSelenium,
  SiPandas,
  SiScikitlearn,
  SiVercel,
  SiLine,
  SiDiscord,
  SiGoogle,
  SiNumpy,
  SiPrisma,
  SiSupabase,
  SiFirebase,
  SiNotion,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa";

const row1 = [
  { Icon: SiPython, label: "Python", color: "#3776AB" },
  { Icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { Icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  { Icon: SiNextdotjs, label: "Next.js", color: "#000000" },
  { Icon: SiReact, label: "React", color: "#61DAFB" },
  { Icon: SiTailwindcss, label: "Tailwind", color: "#06B6D4" },
  { Icon: SiOpenai, label: "Claude", color: "#D97757" },
  { Icon: SiOpenai, label: "OpenAI", color: "#412991" },
  { Icon: SiGoogle, label: "Apps Script", color: "#4285F4" },
  { Icon: SiFastapi, label: "FastAPI", color: "#009688" },
  { Icon: SiNestjs, label: "NestJS", color: "#E0234E" },
  { Icon: SiPandas, label: "Pandas", color: "#150458" },
];

const row2 = [
  { Icon: SiSelenium, label: "Selenium", color: "#43B02A" },
  { Icon: SiGooglecloud, label: "GCP", color: "#4285F4" },
  { Icon: FaAws, label: "AWS", color: "#FF9900" },
  { Icon: SiVercel, label: "Vercel", color: "#000000" },
  { Icon: SiSupabase, label: "Supabase", color: "#3FCF8E" },
  { Icon: SiPostgresql, label: "PostgreSQL", color: "#4169E1" },
  { Icon: SiPrisma, label: "Prisma", color: "#2D3748" },
  { Icon: SiDocker, label: "Docker", color: "#2496ED" },
  { Icon: SiScikitlearn, label: "scikit-learn", color: "#F7931E" },
  { Icon: SiNumpy, label: "NumPy", color: "#013243" },
  { Icon: SiLine, label: "LINE", color: "#06C755" },
  { Icon: SiDiscord, label: "Discord", color: "#5865F2" },
  { Icon: SiFirebase, label: "Firebase", color: "#FFCA28" },
  { Icon: SiNotion, label: "Notion", color: "#000000" },
  { Icon: FaJava, label: "Java", color: "#ED8B00" },
];

type Item = { Icon: React.ComponentType<{ className?: string }>; label: string; color: string };

function MarqueeRow({
  items,
  duration,
  reverse = false,
}: {
  items: Item[];
  duration: number;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <motion.ul
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-12 px-4 md:gap-16"
      >
        {doubled.map((item, i) => (
          <li
            key={`${item.label}-${i}`}
            className="group flex shrink-0 items-center gap-3"
          >
            <item.Icon
              className="h-8 w-8 text-foreground transition-colors duration-300 group-hover:text-accent md:h-10 md:w-10"
            />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-foreground md:text-sm">
              {item.label}
            </span>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-subtle bg-background py-12 md:py-16">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent md:w-40" />

      <div className="flex flex-col gap-8">
        <MarqueeRow items={row1} duration={40} />
        <MarqueeRow items={row2} duration={50} reverse />
      </div>
    </section>
  );
}
