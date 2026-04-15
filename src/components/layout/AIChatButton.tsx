"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function AIChatButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-28 right-6 z-40 w-[min(320px,calc(100vw-48px))] rounded-2xl border border-subtle bg-background p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                にゃにゃちゃん
              </span>
            </div>
            <p className="font-jp text-sm leading-relaxed text-foreground">
              こんにちは！
              <br />
              まだ準備中にゃ。Phase 5(RAG実装)で麻生さんのことを何でも答えられるようになる予定です。
            </p>
            <p className="mt-3 font-mono text-[10px] text-muted">
              Coming soon — Claude API × Supabase Vector
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open chat with AI"
        className="fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center rounded-full border border-subtle bg-background shadow-[0_12px_40px_-10px_rgba(0,0,0,0.2)]"
      >
        <Image
          src="/character/nyanya-joy.png"
          alt="にゃにゃちゃん"
          width={56}
          height={56}
          className="h-14 w-14 object-contain"
          unoptimized
        />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-4 w-4 rounded-full bg-accent" />
        </span>
      </motion.button>
    </>
  );
}
