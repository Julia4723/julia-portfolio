"use client";
import Image from "next/image";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const stats = [
  { value: "6+", label: "лет опыта" },
  { value: "20+", label: "продуктовых флоу" },
  { value: "MAU ×2", label: "рост аудитории МойОфис" },
  { value: "75.3%", label: "SUS Score" },
];

const skills = [
  "UX Research", "Usability Testing", "Product Design",
  "iOS · Android", "Design Systems", "Figma",
  "3D (Spline)", "AI-инструменты", "Swift (базовый)",
];

export function About() {
  return (
    <section id="about" className="px-6 md:px-8 py-24 md:py-32 bg-[#f5f5f5]">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection className="mb-16">
          <p className="text-[13px] text-[#444] mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>
            Обо мне
          </p>
          <h2
            className="text-[clamp(28px,4vw,52px)] font-semibold tracking-tighter text-[#111] leading-tight max-w-[20ch]"
            style={{ fontFamily: "var(--font-inter-tight)" }}
          >
            Каждый опыт важен и многому{" "}
            <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(32px,4.5vw,58px)" }}>
              научил меня
            </span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* photo */}
          <AnimatedItem delay={0.1}>
            <div className="rounded-[24px] overflow-hidden aspect-[3/4] bg-[#e8e8e8] relative">
              <Image
                src="/cases/Me.jpeg"
                alt="Юлия Князева"
                fill
                className="object-cover object-center"
                onError={() => {}}
              />
              {/* fallback overlay shown when no image */}
              <div className="absolute inset-0 flex items-end p-7 bg-gradient-to-t from-black/20 to-transparent">
                <p
                  className="text-white text-[15px] font-medium"
                  style={{ fontFamily: "var(--font-inter-tight)" }}
                >
                  Юлия Князева
                </p>
              </div>
            </div>
          </AnimatedItem>

          {/* text block */}
          <div className="flex flex-col gap-4">
            <AnimatedItem delay={0.15}>
              <p
                className="text-[17px] text-[#222] leading-relaxed"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Продуктовый дизайнер с{" "}
                <strong className="font-semibold">6+ годами в B2B/B2C</strong> (mobile, desktop, web).
              </p>
            </AnimatedItem>

            <AnimatedItem delay={0.2}>
              <p
                className="text-[16px] text-[#444] leading-relaxed"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Последние 2,5 года проектировала мобильное приложение с аудиторией 10 млн пользователей — за время работы месячная аудитория выросла с 3,4 до 6 млн.
              </p>
            </AnimatedItem>

            <AnimatedItem delay={0.22}>
              <p
                className="text-[16px] text-[#444] leading-relaxed"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Также на последнем проекте: снизила обращения в поддержку на 30%, провела usability-тестирование, выявившее 12+ UX-проблем, вела Android Design System на уровне Lead.
              </p>
            </AnimatedItem>

            <AnimatedItem delay={0.25}>
              <p
                className="text-[16px] text-[#444] leading-relaxed"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Веду полный цикл: от исследования и проверки гипотез до проектирования интерфейсов и авторского надзора. Опираюсь на пользовательские исследования и продуктовые метрики, а не только на вкус.
              </p>
            </AnimatedItem>

            <AnimatedItem delay={0.28}>
              <p
                className="text-[16px] text-[#444] leading-relaxed"
                style={{ fontFamily: "var(--font-inter-tight)" }}
              >
                Использую AI-инструменты для ускорения исследований и анализа.
              </p>
            </AnimatedItem>

            {/* stats */}
            <AnimatedItem delay={0.3}>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {stats.map((s) => (
                  <div key={s.label} className="bg-white rounded-[16px] p-5">
                    <p
                      className="text-[28px] font-semibold tracking-tight text-[#111] leading-none mb-1"
                      style={{ fontFamily: "var(--font-inter-tight)" }}
                    >
                      {s.value}
                    </p>
                    <p
                      className="text-[13px] text-[#555]"
                      style={{ fontFamily: "var(--font-inter-tight)" }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedItem>

            {/* skills */}
            <AnimatedItem delay={0.35}>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="text-[13px] text-[#555] bg-white px-3 py-1.5 rounded-full border border-black/[0.08]"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </AnimatedItem>
          </div>
        </div>
      </div>
    </section>
  );
}
