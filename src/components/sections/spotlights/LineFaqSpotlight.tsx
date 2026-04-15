"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import CountUp from "@/components/common/CountUp";

const ease = [0.22, 1, 0.36, 1] as const;

type Message = {
  side: "user" | "bot";
  lang: string;
  flag: string;
  text: string;
  delay: number;
};

const messages: Message[] = [
  {
    side: "user",
    lang: "JP",
    flag: "🇯🇵",
    text: "入学試験の日程を教えてください",
    delay: 0.3,
  },
  {
    side: "bot",
    lang: "JP",
    flag: "🇯🇵",
    text: "2026年度の入学試験は、一般入試が 2/10、推薦入試が 11/20 です。詳細は公式サイトをご確認ください。",
    delay: 1.2,
  },
  {
    side: "user",
    lang: "EN",
    flag: "🇬🇧",
    text: "What are the tuition fees?",
    delay: 2.3,
  },
  {
    side: "bot",
    lang: "EN",
    flag: "🇬🇧",
    text: "Annual tuition is JPY 1,200,000. Scholarships are available — shall I share details?",
    delay: 3.3,
  },
];

export default function LineFaqSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      id="spotlight-line-faq"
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
            <span>/ 01</span>
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease }}
            className="font-jp text-3xl font-black leading-[1.15] tracking-tight text-ink md:text-5xl lg:text-6xl"
          >
            <span className="block whitespace-nowrap">質問を、</span>
            <span className="block whitespace-nowrap">4言語で受ける。</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-8 max-w-md font-jp text-base leading-[1.9] text-foreground md:text-lg"
          >
            教育機関向けの LINE 公式アカウントに常駐するAIチャットボット。
            <br />
            日本語・英語・中国語・韓国語で来る質問を、スタッフが答える前に自動で処理します。
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="mt-4 max-w-md text-sm leading-[1.9] text-muted md:text-base"
          >
            FAQ in → vector search → LLM-refined reply out. Runs on GCP Cloud Run,
            plugged into the school&rsquo;s existing LINE account.
          </motion.p>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-subtle pt-8">
            <Stat value={4} suffix="" label="Languages" sub="JP / EN / ZH / KR" />
            <Stat value={24} suffix="h" label="Uptime" sub="Cloud Run" />
            <Stat value={0} suffix="s" label="Staff wait" sub="instant reply" />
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
              "FastAPI",
              "FAISS",
              "sentence-transformers",
              "GCP Cloud Run",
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
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="rounded-[2rem] bg-ink p-3 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)]">
            <div className="overflow-hidden rounded-[1.5rem] bg-[#8CABD9]">
              <div className="flex items-center gap-3 bg-[#7A9BCA] px-4 py-3 text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm">
                  🎓
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] font-bold leading-tight">
                    入試サポート Bot
                  </span>
                  <span className="text-[10px] opacity-80">Online</span>
                </div>
              </div>

              <div className="flex h-[420px] flex-col gap-3 overflow-hidden px-4 py-5">
                {messages.map((m, i) => (
                  <ChatBubble key={i} message={m} active={inView} />
                ))}
                {inView ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4.2, duration: 0.4 }}
                    className="flex items-center gap-1 self-start rounded-2xl rounded-bl-sm bg-white px-3 py-2"
                  >
                    {[0, 0.15, 0.3].map((d, idx) => (
                      <motion.span
                        key={idx}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1,
                          delay: d,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="block h-1.5 w-1.5 rounded-full bg-neutral-400"
                      />
                    ))}
                  </motion.div>
                ) : null}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8, ease }}
            className="absolute -top-6 -right-6 rounded-2xl border border-subtle bg-background px-4 py-3 shadow-lg"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Vector Search
            </div>
            <div className="mt-1 font-mono text-[11px] text-foreground">
              FAISS · 0.12s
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

function ChatBubble({
  message,
  active,
}: {
  message: Message;
  active: boolean;
}) {
  const isUser = message.side === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: message.delay, ease }}
      className={`flex max-w-[80%] flex-col gap-1 ${
        isUser ? "self-end items-end" : "self-start items-start"
      }`}
    >
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/60">
        {message.flag} {message.lang}
      </span>
      <div
        className={`rounded-2xl px-3 py-2 text-[13px] leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-[#8DE055] text-neutral-900"
            : "rounded-bl-sm bg-white text-neutral-900"
        }`}
      >
        {message.text}
      </div>
    </motion.div>
  );
}
