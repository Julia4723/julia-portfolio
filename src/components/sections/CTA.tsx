"use client";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function CTA() {
  return (
    <section className="px-6 md:px-8 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection>
          <div
            className="rounded-[32px] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-10"
            style={{ backgroundColor: "rgb(31,31,31)" }}
          >
            <div>
              <p
                className="text-[13px] text-white/50 mb-4"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Готова к новым проектам
              </p>
              <h2
                className="text-[clamp(28px,4vw,52px)] font-semibold tracking-tighter text-white leading-tight max-w-[20ch]"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Есть задача? Давайте{" "}
                <span
                  style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(32px,4.5vw,58px)" }}
                >
                  обсудим
                </span>
              </h2>
              <p
                className="text-[15px] text-white/60 mt-4 max-w-[48ch] leading-relaxed"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Открыта к гибридному формату (Санкт-Петербург) и удалённой работе.
              </p>
            </div>

            <div className="flex flex-col gap-3 flex-shrink-0">
              <a
                href="mailto:uk472363@yandex.ru"
                className="flex items-center gap-2 bg-white text-[#111] text-[15px] font-medium px-7 py-4 rounded-full hover:bg-white/90 transition-colors duration-200"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 4l6 5 6-5M2 4h12v8H2V4z" stroke="#111" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Почта
              </a>
              <a
                href="https://t.me/Uk472363"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/10 text-white text-[15px] font-medium px-7 py-4 rounded-full hover:bg-white/20 transition-colors duration-200"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M14 2L1 6.5l4.5 2L11 5l-4 5 5.5 2L14 2z" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                @Uk472363
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
