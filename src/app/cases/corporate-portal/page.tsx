"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const NAV_ITEMS = [
  { id: "context", label: "Контекст" },
  { id: "process", label: "Процесс" },
  { id: "solution", label: "Решение" },
  { id: "mockups", label: "Макеты" },
  { id: "results", label: "Результат" },
];

const process = [
  {
    step: "01",
    title: "Конкурентный анализ",
    text: "Изучила корпоративные порталы и HR-системы конкурентов. Выявила типичные паттерны навигации, структуры разделов и подходы к организации контента для внутренних инструментов.",
  },
  {
    step: "02",
    title: "User Flow и архитектура",
    text: "Построила информационную архитектуру портала с нуля: определила ключевые разделы, пути пользователей и иерархию контента. Отдельно проработала флоу для сотрудников и администраторов.",
  },
  {
    step: "03",
    title: "Проектирование UI",
    text: "Спроектировала 100+ экранов: главная, профиль сотрудника, новости, база знаний, заявки HR, административная панель. Работала в одиночку без выделенного UX-ресёрчера.",
  },
  {
    step: "04",
    title: "Авторский надзор",
    text: "Сопровождала разработку на всех этапах: проверяла реализацию, отвечала на вопросы разработчиков, корректировала решения по ходу. Продукт запущен и используется по сей день.",
  },
];

const sections = [
  { title: "Главная и лента новостей", desc: "Персонализированная лента с корпоративными новостями, объявлениями и быстрым доступом к частым действиям" },
  { title: "Профиль сотрудника", desc: "Карточка с контактами, ролью, отделом, вложенными документами и историей заявок" },
  { title: "Магазин мерча", desc: "Внутренний магазин корпоративного мерча с каталогом, корзиной и оформлением заказа" },
  { title: "HR-заявки", desc: "Флоу подачи и отслеживания заявок на отпуск, командировки, справки и прочие HR-процессы" },
  { title: "Административная панель", desc: "Управление пользователями, ролями, контентом и настройками портала для администраторов" },
  { title: "Адаптивность", desc: "Портал работает на десктопе и планшете — сотрудники могут пользоваться им с любого устройства" },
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

export default function CorporatePortalPage() {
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

        {/* ── HERO ── */}
        <section className="px-6 md:px-8 pt-16 pb-0 bg-[#f5f5f5]">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">

              {/* left */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white rounded-[24px] p-10 md:p-12 flex flex-col justify-between gap-10"
              >
                <div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {["Product Design", "Web · Mobile", "Admin Panel", "0–1"].map((t) => (
                      <span key={t} className="text-[12px] text-[#555] bg-[#f2f2f2] px-3 py-1.5 rounded-full" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h1
                    className="text-[clamp(32px,5vw,64px)] font-semibold tracking-tighter leading-[1.05] text-[#111] mb-6"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    Корпоративный портал{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(36px,5.5vw,72px)" }}>
                      с нуля
                    </span>
                  </h1>

                  <p className="text-[16px] text-[#555] leading-relaxed max-w-[52ch]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Полный цикл в одиночку: конкурентный анализ, информационная архитектура, User Flow, проектирование 100+ экранов и авторский надзор за разработкой. Портал существует в трёх версиях — веб, мобильный адаптив и административная панель. Запущен и используется ~500 сотрудниками WaveAccess.
                  </p>
                </div>
              </motion.div>

              {/* right */}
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
                    { label: "ПЕРИОД", value: "2021–2023" },
                    { label: "КОМПАНИЯ", value: "WaveAccess" },
                    { label: "ПЛАТФОРМА", value: "Web + Mobile + Admin" },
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
                      { value: "100+", label: "экранов спроектировано" },
                      { value: "~500", label: "сотрудников используют портал" },
                      { value: "0→1", label: "полный цикл от идеи до запуска" },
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
                        WaveAccess — IT-компания с ~500 сотрудниками. Внутренние процессы вели в разрозненных инструментах: HR-заявки в почте, новости в мессенджерах, документы на разных дисках. Единой точки входа не было.
                      </p>
                    </div>
                  </AnimatedItem>

                  <AnimatedItem delay={0.1}>
                    <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-3">
                      <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>Задача</p>
                      <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Спроектировать корпоративный портал с нуля — объединить новости, профили сотрудников, базу знаний и HR-процессы в одном продукте. Полный цикл: от исследования до авторского надзора за разработкой.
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
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>строила продукт</span>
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

              {/* solution */}
              <div id="solution" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Решение</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Что вошло в{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>портал</span>
                  </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sections.map((s, i) => (
                    <AnimatedItem key={s.title} delay={i * 0.07}>
                      <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-2">
                        <h3 className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{s.title}</h3>
                        <p className="text-[13px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{s.desc}</p>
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
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col items-center gap-4">
                      <p className="self-start text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Главная — лента новостей
                      </p>
                      <Image
                        src="/cases/portal-home.png"
                        alt="Главная страница корпоративного портала WaveAccess"
                        width={2880}
                        height={2420}
                        className="w-full h-auto block"
                        style={{ borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                      />
                    </div>
                  </AnimatedItem>
                  <AnimatedItem delay={0.1}>
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col items-center gap-4">
                      <p className="self-start text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Профиль сотрудника
                      </p>
                      <Image
                        src="/cases/portal-profile.png.png"
                        alt="Профиль сотрудника"
                        width={2880}
                        height={2420}
                        className="w-full h-auto block"
                        style={{ borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                      />
                    </div>
                  </AnimatedItem>
                  <AnimatedItem delay={0.15}>
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col items-center gap-4">
                      <p className="self-start text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        HR-заявки
                      </p>
                      <Image
                        src="/cases/portal-HR.png"
                        alt="HR-заявки"
                        width={2880}
                        height={2420}
                        className="w-full h-auto block"
                        style={{ borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                      />
                    </div>
                  </AnimatedItem>
                  <AnimatedItem delay={0.2}>
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col items-center gap-4">
                      <p className="self-start text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Административная панель
                      </p>
                      <Image
                        src="/cases/🟢portal-admin.png"
                        alt="Административная панель"
                        width={2880}
                        height={2420}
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {[
                    { title: "Продукт запущен", text: "Портал прошёл разработку, запущен и используется сотрудниками WaveAccess по сей день." },
                    { title: "100+ экранов", text: "Спроектировала весь продукт самостоятельно — от главной до административной панели." },
                    { title: "Полный цикл 0→1", text: "Конкурентный анализ, архитектура, UI, авторский надзор — без выделенного ресёрчера и второго дизайнера." },
                  ].map((item, i) => (
                    <AnimatedItem key={item.title} delay={i * 0.08}>
                      <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-2">
                        <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.title}</p>
                        <p className="text-[13px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.text}</p>
                      </div>
                    </AnimatedItem>
                  ))}
                </div>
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
