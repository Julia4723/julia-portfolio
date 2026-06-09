"use client";
import Link from "next/link";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const cases = [
  {
    title: "Редизайн мобилки МойОфис",
    tags: ["Product Design", "Mobile", "B2B · B2C"],
    company: "МойОфис",
    period: "2023–2026",
    metric: "MAU: 3.4M → 6M",
    href: "/cases/redesign-mobile",
    description:
      "Спроектировала 20+ продуктовых флоу. Запустила опрос на 20 382 пользователей. SUS Score 75.3%.",
    color: "#e8f0fe",
  },
  {
    title: "Редизайн авторизации (B2B)",
    tags: ["UX Research", "Mobile", "SSO"],
    company: "МойОфис",
    period: "2023–2026",
    metric: "−30% обращений в поддержку",
    href: "/cases/auth-redesign",
    description:
      "Интервью с корпоративными клиентами, проектирование SSO-флоу, поддержка 2FA. Ошибочных переходов стало в 3 раза меньше.",
    color: "#fce8e6",
  },
  {
    title: "Черновики при потере соединения",
    tags: ["Product Design", "Mobile", "Edge Case"],
    company: "МойОфис",
    period: "2023–2026",
    metric: "70–80% открывают черновик",
    href: "/cases/drafts-offline",
    description:
      "Спроектировала механизм восстановления несохранённых изменений. 50–60% пользователей завершают восстановление.",
    color: "#e6f4ea",
  },
  {
    title: "Юзабилити-тестирование",
    tags: ["UX Research", "Moderated UT", "Android"],
    company: "МойОфис",
    period: "2023–2026",
    metric: "12+ системных проблем",
    href: "/cases/usability-testing",
    description:
      "8 модерируемых сессий, расчёт критичности проблем, UX-бэклог. Успешность ряда сценариев — 0–42%.",
    color: "#fef7e0",
  },
  {
    title: "Десктоп приложение (B2B)",
    tags: ["Product Design", "Desktop", "Windows · Mac · Linux"],
    company: "МойОфис",
    period: "2023–2026",
    metric: "Стабильный релиз",
    href: "/cases/desktop-b2b",
    description:
      "Редизайн синхронизатора файлов: обнаружила критичные UX-проблемы, согласовала ограничения с разработкой.",
    color: "#f3e8fd",
  },
  {
    title: "Корпоративный портал с нуля",
    tags: ["Product Design", "Web", "Admin Panel"],
    company: "WaveAccess",
    period: "2021–2023",
    metric: "100+ экранов · ~500 сотрудников",
    href: "/cases/corporate-portal",
    description:
      "Полный цикл в одиночку: конкурентный анализ, User Flow, UI, авторский надзор. Продукт запущен и используется.",
    color: "#fff3e0",
  },
];

function CardInner({ c }: { c: (typeof cases)[0] }) {
  return (
    <div
      className="group h-full rounded-[24px] p-7 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-1"
      style={{ backgroundColor: c.color, cursor: c.href ? "pointer" : "default" }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] text-[#444] mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>
            {c.company} · {c.period}
          </p>
          <h3
            className="text-[20px] font-semibold leading-tight tracking-tight text-[#111]"
            style={{ fontFamily: "var(--font-inter-tight)" }}
          >
            {c.title}
          </h3>
        </div>
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-black/[0.06] flex items-center justify-center mt-1 group-hover:bg-black/10 transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 11.5L11.5 2.5M11.5 2.5H4.5M11.5 2.5V9.5" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <p className="text-[14px] text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
        {c.description}
      </p>

      <div className="mt-auto pt-4 border-t border-black/[0.07]">
        <p className="text-[13px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
          {c.metric}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {c.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] text-[#666] bg-black/[0.06] px-3 py-1 rounded-full"
            style={{ fontFamily: "var(--font-inter-tight)" }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function CaseCard({ c, index }: { c: (typeof cases)[0]; index: number }) {
  return (
    <AnimatedItem delay={index * 0.08} className="h-full">
      {c.href ? (
        <Link href={c.href} className="block h-full">
          <CardInner c={c} />
        </Link>
      ) : (
        <CardInner c={c} />
      )}
    </AnimatedItem>
  );
}

export function Cases() {
  return (
    <section id="cases" className="px-6 md:px-8 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection className="mb-14">
          <p className="text-[13px] text-[#444] mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>
            Мои последние кейсы
          </p>
          <h2
            className="text-[clamp(28px,4vw,52px)] font-semibold tracking-tighter text-[#111] leading-tight"
            style={{ fontFamily: "var(--font-inter-tight)" }}
          >
            Проекты, которые{" "}
            <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(32px,4.5vw,58px)" }}>
              изменили продукт
            </span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
          {cases.map((c, i) => (
            <CaseCard key={c.title} c={c} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
