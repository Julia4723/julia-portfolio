"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const NAV_ITEMS = [
  { id: "context", label: "Контекст" },
  { id: "process", label: "Процесс" },
  { id: "mockups", label: "Макеты" },
  { id: "results", label: "Результат" },
];

const process = [
  {
    step: "01",
    title: "Механизм переключения",
    text: "Спроектировала сценарий перехода: баннер на главном экране → переход в новую версию → возможность вернуться через профиль. Принудительный переход был невозможен — пользователи должны были сами принять решение.",
  },
  {
    step: "02",
    title: "Раздельные флоу B2B и B2C",
    text: "Разработала отдельные пути для корпоративных и обычных пользователей. B2B-клиенты Частного Облака имели ограничения по новому функционалу — получали предупреждение о недоступности части возможностей.",
  },
  {
    step: "03",
    title: "In-app опросы",
    text: "Запустила два опроса через Анкетолог: «Нравится ли новая версия?» для пользователей нового FM и «Причина возвращения» для тех, кто вернулся в старый. Вопросы включали рейтинговые шкалы и открытые поля.",
  },
  {
    step: "04",
    title: "Анализ результатов",
    text: "После сбора данных проанализировала результаты, рассчитала SUS Score и сформулировала выводы для команды. Результаты опроса легли в основу гипотез для последующего юзабилити-тестирования.",
  },
];

const findings = [
  { pct: "50.67%", label: "внешний вид стал лучше" },
  { pct: "49.33%", label: "функция автосохранения" },
  { pct: "46.00%", label: "навигация стала удобнее" },
  { pct: "44.00%", label: "удобнее работать с локальными документами" },
  { pct: "42.67%", label: "редактирование документа стало удобнее" },
  { pct: "42.00%", label: "удобно находить и открывать документы" },
];

function StickyNav({ active }: { active: string }) {
  return (
    <nav className="flex flex-col gap-1 w-48">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="relative flex items-center gap-3 py-2"
          >
            <motion.span
              animate={{ width: isActive ? 24 : 8, backgroundColor: isActive ? "#111111" : "#d4d4d4" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="h-[2px] rounded-full flex-shrink-0"
              style={{ display: "block" }}
            />
            <motion.span
              animate={{ color: isActive ? "#111111" : "#aaaaaa", fontWeight: isActive ? 500 : 400 }}
              transition={{ duration: 0.2 }}
              className="text-[13px] whitespace-nowrap"
              style={{ fontFamily: "var(--font-inter-tight)" }}
            >
              {item.label}
            </motion.span>
          </a>
        );
      })}
    </nav>
  );
}

function MockupPlaceholder({ label }: { label?: string }) {
  return (
    <div className="w-full rounded-[20px] bg-[#f2f2f2] border-2 border-dashed border-[#d4d4d4] flex flex-col items-center justify-center gap-3 py-20">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="6" width="28" height="20" rx="3" stroke="#bbb" strokeWidth="1.5" />
        <path d="M2 11h28" stroke="#bbb" strokeWidth="1.5" />
        <circle cx="6" cy="8.5" r="1" fill="#bbb" />
        <circle cx="10" cy="8.5" r="1" fill="#bbb" />
      </svg>
      <p className="text-[13px] text-[#777]" style={{ fontFamily: "var(--font-inter-tight)" }}>
        {label ?? "Место под макет"}
      </p>
    </div>
  );
}

export default function RedesignMobilePage() {
  const [activeSection, setActiveSection] = useState("context");
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    for (const item of [...NAV_ITEMS].reverse()) {
      const el = document.getElementById(item.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) {
          setActiveSection(item.id);
          break;
        }
      }
    }
  });

  return (
    <>
      {/* navbar */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-black/[0.06]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-[14px] text-[#444] hover:text-[#111] transition-colors"
            style={{ fontFamily: "var(--font-inter-tight)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Назад
          </Link>
          <span className="text-[14px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
            Юлия Князева
          </span>
        </div>
      </motion.header>

      <main className="pt-16" ref={containerRef}>

        {/* ── HERO: two-column ── */}
        <section className="px-6 md:px-8 pt-16 pb-0 bg-[#f5f5f5]">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">

              {/* left: title + description */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white rounded-[24px] p-10 md:p-12 flex flex-col justify-between gap-10"
              >
                <div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {["Product Design", "Mobile", "B2B · B2C", "iOS · Android"].map((t) => (
                      <span key={t} className="text-[12px] text-[#555] bg-[#f2f2f2] px-3 py-1.5 rounded-full" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h1
                    className="text-[clamp(32px,5vw,64px)] font-semibold tracking-tighter leading-[1.05] text-[#111] mb-6"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    Редизайн мобилки{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(36px,5.5vw,72px)" }}>
                      МойОфис
                    </span>
                  </h1>

                  <p className="text-[16px] text-[#555] leading-relaxed max-w-[52ch]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    МойОфис Документы выпускал новую версию файлового менеджера с полным редизайном и новыми возможностями. Я спроектировала механизм миграции, раздельные флоу для B2B и B2C, запустила in-app опросы и проанализировала результаты.
                  </p>
                </div>
              </motion.div>

              {/* right: metadata + key results */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col gap-4 h-full"
              >
                {/* metadata */}
                <div className="bg-white rounded-[24px] p-8 grid grid-cols-2 gap-6 flex-1">
                  {[
                    { label: "РОЛЬ", value: "единственный дизайнер" },
                    { label: "ПЕРИОД", value: "2023–2026" },
                    { label: "КОМПАНИЯ", value: "МойОфис" },
                    { label: "ПЛАТФОРМЫ", value: "iOS · Android" },
                  ].map((m) => (
                    <div key={m.label}>
                      <p className="text-[10px] text-[#777] uppercase tracking-widest mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.label}</p>
                      <p className="text-[14px] text-[#111] font-medium" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.value}</p>
                    </div>
                  ))}
                </div>

                {/* key results */}
                <div className="bg-white rounded-[24px] p-8">
                  <p className="text-[10px] text-[#777] uppercase tracking-widest mb-6" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Ключевые результаты
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: "×2", label: "рост MAU — с 3.4M до 6M" },
                      { value: "75.3%", label: "SUS Score — выше «хорошо»" },
                      { value: "20K+", label: "пользователей прошли опрос" },
                    ].map((r) => (
                      <div key={r.label}>
                        <p className="text-[36px] font-semibold tracking-tighter text-[#111] leading-none mb-2" style={{ fontFamily: "var(--font-inter-tight)" }}>
                          {r.value}
                        </p>
                        <p className="text-[12px] text-[#555] leading-snug" style={{ fontFamily: "var(--font-inter-tight)" }}>
                          {r.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── MAIN CONTENT ── */}
        <section className="px-6 md:px-8 py-20 bg-[#f5f5f5]">
          <div className="max-w-[1400px] mx-auto flex gap-16 items-start">

            {/* sticky nav */}
            <div className="hidden lg:block sticky top-24 flex-shrink-0">
              <StickyNav active={activeSection} />
            </div>

            {/* content */}
            <div className="flex-1 flex flex-col gap-20 min-w-0">

              {/* context */}
              <div id="context" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Контекст</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Откуда{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>взялась задача</span>
                  </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatedItem delay={0.05}>
                    <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-3">
                      <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>Ситуация</p>
                      <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        МойОфис Документы выпускал новую версию файлового менеджера с полным редизайном и новым функционалом: автосейв, мультиоблако, черновики, расширенные операции с файлами.
                      </p>
                      <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Аудитория — пользователи iOS и Android приложений, разделены на B2B и B2C сегменты.
                      </p>
                    </div>
                  </AnimatedItem>

                  <AnimatedItem delay={0.1}>
                    <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-3">
                      <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>Задача</p>
                      <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Спроектировать механизм перехода на новую версию, предусмотреть разные флоу для B2B и B2C, запустить in-app опрос для сбора обратной связи и проанализировать результаты.
                      </p>
                      <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Принудительный переход был невозможен — требовался плавный механизм миграции с возможностью возврата.
                      </p>
                    </div>
                  </AnimatedItem>
                </div>
              </div>

              {/* process */}
              <div id="process" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Процесс</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Как я{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>решала задачу</span>
                  </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {process.map((p, i) => (
                    <AnimatedItem key={p.step} delay={i * 0.08}>
                      <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-3">
                        <span className="text-[11px] font-semibold text-[#888] tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.step}</span>
                        <h3 className="text-[16px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.title}</h3>
                        <p className="text-[13px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.text}</p>
                      </div>
                    </AnimatedItem>
                  ))}
                </div>
              </div>

              {/* mockups */}
              <div id="mockups" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Макеты</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Визуальные{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>решения</span>
                  </h2>
                </AnimatedSection>

                <div className="flex flex-col gap-4">
                  <AnimatedItem delay={0.05}>
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col gap-4">
                      <p className="text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Экран перехода на новую версию
                      </p>
                      <div className="max-w-[300px] mx-auto w-full">
                        <Image
                          src="/cases/Switch New - 1.png"
                          alt="Переход на новую версию"
                          width={1200}
                          height={900}
                          className="w-full h-auto block"
                          style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                        />
                      </div>
                    </div>
                  </AnimatedItem>
                  <AnimatedItem delay={0.1}>
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col gap-4">
                      <p className="text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Флоу перехода
                      </p>
                      <Image
                        src="/cases/Switch New-Flow.png"
                        alt="Флоу перехода на новую версию"
                        width={1200}
                        height={900}
                        className="w-full h-auto block"
                        style={{ borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                      />
                    </div>
                  </AnimatedItem>
                </div>
              </div>

              {/* results */}
              <div id="results" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Результат</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Что{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>получилось</span>
                  </h2>
                </AnimatedSection>

                {/* SUS + findings */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                  <AnimatedItem delay={0.05}>
                    <div className="bg-white rounded-[20px] p-7 h-full flex flex-col gap-6">
                      <div>
                        <p className="text-[12px] text-[#777] mb-2" style={{ fontFamily: "var(--font-inter-tight)" }}>SUS Score (System Usability Score)</p>
                        <p className="text-[72px] font-semibold tracking-tighter text-[#111] leading-none" style={{ fontFamily: "var(--font-inter-tight)" }}>75.3%</p>
                        <p className="text-[13px] text-[#555] mt-2" style={{ fontFamily: "var(--font-inter-tight)" }}>выше порога «хорошо» — шкала юзабилити системы</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-[#f5f5f5] rounded-[14px] p-4">
                          <p className="text-[28px] font-semibold text-[#111] leading-none mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>4.21</p>
                          <p className="text-[12px] text-[#555]" style={{ fontFamily: "var(--font-inter-tight)" }}>новая версия удовлетворяет требованиям</p>
                        </div>
                        <div className="bg-[#f5f5f5] rounded-[14px] p-4">
                          <p className="text-[28px] font-semibold text-[#111] leading-none mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>4.24</p>
                          <p className="text-[12px] text-[#555]" style={{ fontFamily: "var(--font-inter-tight)" }}>новой версией легко пользоваться</p>
                        </div>
                      </div>
                    </div>
                  </AnimatedItem>

                  <AnimatedItem delay={0.1}>
                    <div className="bg-white rounded-[20px] p-7 h-full flex flex-col gap-4">
                      <p className="text-[12px] text-[#777]" style={{ fontFamily: "var(--font-inter-tight)" }}>Что понравилось пользователям в новой версии</p>
                      {findings.map((f, i) => (
                        <div key={f.label} className="flex items-center gap-3">
                          <span className="text-[14px] font-semibold text-[#111] w-[68px] flex-shrink-0" style={{ fontFamily: "var(--font-inter-tight)" }}>{f.pct}</span>
                          <div className="flex-1 bg-[#f2f2f2] rounded-full h-1.5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: f.pct }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: i * 0.07, ease: "easeOut" }}
                              className="h-full bg-[#111] rounded-full"
                            />
                          </div>
                          <span className="text-[12px] text-[#555] w-[160px] flex-shrink-0 leading-snug" style={{ fontFamily: "var(--font-inter-tight)" }}>{f.label}</span>
                        </div>
                      ))}
                    </div>
                  </AnimatedItem>
                </div>

                {/* outcome summary */}
                <AnimatedItem delay={0.15}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { title: "Реализована миграция", text: "Пользователи могут перейти на новую версию и вернуться обратно в любой момент через профиль." },
                      { title: "Опросы на 20 382 чел.", text: "Запущены два in-app опроса: до и после перехода, с рейтинговыми шкалами и открытыми полями." },
                      { title: "База для следующего цикла", text: "Результаты опроса легли в основу гипотез для последующего юзабилити-тестирования." },
                    ].map((item) => (
                      <div key={item.title} className="bg-white rounded-[20px] p-6 flex flex-col gap-2">
                        <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.title}</p>
                        <p className="text-[13px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.text}</p>
                      </div>
                    ))}
                  </div>
                </AnimatedItem>
              </div>

            </div>
          </div>
        </section>

        {/* ── FOOTER CTA ── */}
        <section className="px-6 md:px-8 pt-8 pb-0 bg-[#f5f5f5]">
          <div className="max-w-[1400px] mx-auto">
            <AnimatedSection>
              <div className="bg-white rounded-t-[32px] px-10 md:px-16 pt-16 pb-12 text-center flex flex-col items-center gap-8">
                <h2
                  className="text-[clamp(36px,6vw,80px)] font-semibold tracking-tighter text-[#111] leading-[1.0] uppercase"
                  style={{ fontFamily: "var(--font-inter-tight)" }}
                >
                  Есть задача?
                  <br />
                  <span style={{ fontFamily: "var(--font-caveat)", textTransform: "none", fontWeight: 600, fontSize: "clamp(40px,6.5vw,88px)" }}>
                    Давайте обсудим
                  </span>
                </h2>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href="mailto:uk472363@yandex.ru"
                    className="flex items-center gap-2 bg-[#111] text-white text-[14px] font-medium px-6 py-3.5 rounded-full hover:bg-[#333] transition-colors"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2 4l6 5 6-5M2 4h12v8H2V4z" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    Написать на почту
                  </a>
                  <a
                    href="https://t.me/Uk472363"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#f2f2f2] text-[#111] text-[14px] font-medium px-6 py-3.5 rounded-full hover:bg-[#e8e8e8] transition-colors"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M21.5 4.5L2.5 11.5L10 13.5M21.5 4.5L10 13.5M21.5 4.5L16 20.5L10 13.5M10 13.5V19.5L13.5 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Telegram
                  </a>
                  <Link
                    href="/#cases"
                    className="flex items-center gap-2 bg-[#f2f2f2] text-[#111] text-[14px] font-medium px-6 py-3.5 rounded-full hover:bg-[#e8e8e8] transition-colors"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    ← Все кейсы
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── FOOTER BAR ── */}
        <footer style={{ backgroundColor: "rgb(31,31,31)" }} className="px-6 md:px-8 py-10">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-[15px] font-semibold text-white mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>Юлия Князева</p>
              <p className="text-[13px] text-white/50" style={{ fontFamily: "var(--font-inter-tight)" }}>Senior Product Designer</p>
            </div>
            <nav className="flex flex-wrap gap-x-10 gap-y-4">
              <div className="flex flex-col gap-2">
                <p className="text-[10px] text-white/30 uppercase tracking-wider" style={{ fontFamily: "var(--font-inter-tight)" }}>Навигация</p>
                <Link href="/" className="text-[13px] text-white/60 hover:text-white transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>Главная</Link>
                <Link href="/#cases" className="text-[13px] text-white/60 hover:text-white transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>Кейсы</Link>
                <Link href="/#about" className="text-[13px] text-white/60 hover:text-white transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>Обо мне</Link>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-[10px] text-white/30 uppercase tracking-wider" style={{ fontFamily: "var(--font-inter-tight)" }}>Контакты</p>
                <a href="mailto:uk472363@yandex.ru" className="text-[13px] text-white/60 hover:text-white transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>Почта</a>
                <a href="https://t.me/Uk472363" target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/60 hover:text-white transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>Telegram</a>
                <a href="#" className="text-[13px] text-white/60 hover:text-white transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>LinkedIn</a>
              </div>
            </nav>
            <p className="text-[12px] text-white/20" style={{ fontFamily: "var(--font-inter-tight)" }}>© 2026</p>
          </div>
        </footer>

      </main>
    </>
  );
}
