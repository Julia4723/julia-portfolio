"use client";
import { motion } from "framer-motion";

const tags = [
  "6+ лет опыта",
  "Mobile (iOS/Android)",
  "B2B · B2C",
  "UX Research",
  "Design Systems",
];

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* full-bleed video */}
      <video
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* dark gradient overlay so text is readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

      {/* content */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-8 pb-20 pt-32">
        {/* eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[14px] text-white/60 mb-8"
          style={{ fontFamily: "var(--font-inter-tight)" }}
        >
          Senior Product Designer
        </motion.p>

        {/* main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(40px,7vw,96px)] font-semibold leading-[1.04] tracking-tighter text-white max-w-[16ch]"
          style={{ fontFamily: "var(--font-inter-tight)" }}
        >
          Привет! Я Юлия —
          <br />
          <span
            style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(44px,7.5vw,104px)" }}
          >
            Product Designer,
          </span>
          <br />
          который разбирается
          <br />в&nbsp;проблеме до&nbsp;того,
          <br />как&nbsp;начать её&nbsp;решать.
        </motion.h1>

        {/* tags row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-2 mt-12"
        >
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[13px] text-white/80 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full"
              style={{ fontFamily: "var(--font-inter-tight)" }}
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12 flex items-center gap-3"
        >
          <div className="w-8 h-[1px] bg-white/30" />
          <span className="text-[13px] text-white/40" style={{ fontFamily: "var(--font-inter-tight)" }}>
            прокрутите, чтобы увидеть кейсы
          </span>
        </motion.div>
      </div>
    </section>
  );
}
