"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

const links = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
  });

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-subtle/80 bg-background/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-mono text-[11px] uppercase tracking-[0.3em] text-foreground transition-colors hover:text-accent"
        >
          N. Aso
        </a>
        <nav className="flex items-center gap-6 md:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-foreground md:inline-flex"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-ink px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-background transition-transform hover:-translate-y-0.5"
          >
            Contact
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
