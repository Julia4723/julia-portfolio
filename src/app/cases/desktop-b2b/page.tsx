"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const NAV_ITEMS = [
  { id: "problem", label: "Проблема" },
  { id: "research", label: "Исследование" },
  { id: "solution", label: "Решение" },
  { id: "mockups", label: "Макеты" },
  { id: "results", label: "Результат" },
];

const problems = [
  {
    title: "Нестандартное название выхода",
    before: "«Остановить и закрыть» — пользователи не находили привычного «Выход»",
    after: "Пересобрала контекстное меню. Выход из аккаунта перенесён рядом с самим аккаунтом на главный экран",
    color: "#fce8e6",
  },
  {
    title: "Дублирующиеся кнопки без иерархии",
    before: "5 равнозначных кнопок на главном экране — пользователи терялись и не понимали, куда нажимать",
    after: "Убрала «Остановить синхронизацию» с главного экрана в контекстное меню. Сократила количество кнопок, уточнила формулировки",
    color: "#e8f0fe",
  },
  {
    title: "Неожиданное удаление локальных файлов",
    before: "При остановке синхронизации локальные файлы удалялись — пользователи не ожидали такого поведения",
    after: "Пересмотрела логику: реализовали отдельную локальную папку через совместное решение с разработкой",
    color: "#e6f4ea",
  },
  {
    title: "Непонятные статусы синхронизации",
    before: "Статусы не отражали реальное состояние процесса — непонятно, идёт ли синхронизация вообще",
    after: "Привела статусы к платформенным стандартам Windows, macOS и Linux — однозначные и предсказуемые",
    color: "#fef7e0",
  },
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
            className="relative flex items-center gap-3 py-2 group"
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


export default function DesktopB2BPage() {
  const [activeSection, setActiveSection] = useState("problem");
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
                    {["Product Design", "Desktop", "B2B", "Windows · Mac · Linux"].map((t) => (
                      <span key={t} className="text-[12px] text-[#555] bg-[#f2f2f2] px-3 py-1.5 rounded-full" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h1
                    className="text-[clamp(32px,5vw,64px)] font-semibold tracking-tighter leading-[1.05] text-[#111] mb-6"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    Десктоп приложение —{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(36px,5.5vw,72px)" }}>
                      Мой Синхронизатор
                    </span>
                  </h1>

                  <p className="text-[16px] text-[#555] leading-relaxed max-w-[52ch]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Продукт прошёл альфа-тестирование и был технически готов, но перед выпуском стабильной версии требовал редизайна и устранения UX-недочётов. Я выявила системные проблемы и устранила их в рамках сроков и бюджета разработки.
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
                    { label: "СТАТУС", value: "Выпущена стабильная версия" },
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
                      { value: "5", label: "системных UX-проблем устранено" },
                      { value: "3", label: "платформы — единый стандарт" },
                      { value: "↓30%", label: "обращений в поддержку" },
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

        {/* ── MAIN CONTENT: sticky nav + content ── */}
        <section className="px-6 md:px-8 py-20 bg-[#f5f5f5]">
          <div className="max-w-[1400px] mx-auto flex gap-16 items-start">

            {/* sticky nav */}
            <div className="hidden lg:block sticky top-24 flex-shrink-0">
              <StickyNav active={activeSection} />
            </div>

            {/* content */}
            <div className="flex-1 flex flex-col gap-20 min-w-0">

              {/* problem */}
              <div id="problem" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Проблема</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Что шло не так в{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>альфа-версии</span>
                  </h2>
                </AnimatedSection>

                <AnimatedItem delay={0.05}>
                  <p className="text-[16px] text-[#444] leading-relaxed mb-8" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Мой Синхронизатор — десктоп приложение (Windows/Mac/Linux) для двусторонней синхронизации файлов между облаком МойОфис и локальным хранилищем. После альфа-тестирования собрала обратную связь пользователей и выявила системные UX-проблемы, которые мешали нормальной работе.
                  </p>
                </AnimatedItem>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {problems.map((p, i) => (
                    <AnimatedItem key={p.title} delay={i * 0.07}>
                      <div className="h-full rounded-[20px] p-6 flex flex-col gap-4" style={{ backgroundColor: p.color }}>
                        <h3 className="text-[16px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.title}</h3>
                        <div className="flex flex-col gap-2.5 flex-1">
                          <div className="bg-black/[0.06] rounded-[10px] p-4 flex-1">
                            <p className="text-[10px] text-[#555] uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>Было</p>
                            <p className="text-[13px] text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.before}</p>
                          </div>
                          <div className="bg-white/70 rounded-[10px] p-4 flex-1">
                            <p className="text-[10px] text-[#555] uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>Стало</p>
                            <p className="text-[13px] text-[#333] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.after}</p>
                          </div>
                        </div>
                      </div>
                    </AnimatedItem>
                  ))}
                </div>
              </div>

              {/* research */}
              <div id="research" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Исследование</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Как я{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>искала причины</span>
                  </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { step: "01", title: "Анализ фидбека альфа", text: "Собрала и систематизировала обратную связь пользователей альфа-версии. Выделила паттерны — где стабильно ошибались и почему." },
                    { step: "02", title: "Собственные гипотезы", text: "Сформулировала и проверила гипотезы на пользователях. Дополнила картину ментальными моделями при работе с синхронизацией." },
                    { step: "03", title: "Согласование с разработкой", text: "По каждой проблеме согласовала техограничения и предложила решение в рамках реализуемого — не нарушив сроки." },
                  ].map((p, i) => (
                    <AnimatedItem key={p.step} delay={i * 0.08}>
                      <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-3">
                        <span className="text-[11px] font-semibold text-[#ccc] tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.step}</span>
                        <h3 className="text-[16px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.title}</h3>
                        <p className="text-[13px] text-[#666] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.text}</p>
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
                    Что изменила в{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>интерфейсе</span>
                  </h2>
                  <p className="text-[14px] text-[#888] mt-3" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Ниже — несколько ключевых изменений из общего списка
                  </p>
                </AnimatedSection>

                <AnimatedItem delay={0.05}>
                  <div className="bg-white rounded-[20px] p-8 flex flex-col gap-6">
                    {[
                      { title: "Контекстное меню", text: "Переработала логику выхода из приложения и аккаунта. Пункт «Выход» теперь называется понятно и находится там, где пользователи ожидают его видеть." },
                      { title: "Главный экран", text: "Убрала «Остановить синхронизацию» с главного экрана — оставила в контекстном меню как вторичную опцию. Сократила 5 равнозначных кнопок до чёткой иерархии." },
                      { title: "Локальная папка", text: "Вместе с разработчиками реализовали отдельную локальную папку для файлов — пользователи больше не теряют данные при остановке синхронизации." },
                      { title: "Статусы синхронизации", text: "Привела статусы к платформенным стандартам Windows, macOS и Linux. Каждый статус однозначен и предсказуем." },
                    ].map((item, i) => (
                      <div key={item.title} className={i !== 0 ? "pt-6 border-t border-black/[0.06]" : ""}>
                        <p className="text-[15px] font-semibold text-[#111] mb-1.5" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.title}</p>
                        <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.text}</p>
                      </div>
                    ))}
                  </div>
                </AnimatedItem>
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
                      <p className="text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>Главный экран</p>
                      <Image
                        src="/cases/Sync - 1.png"
                        alt="Синхронизатор — главный экран"
                        width={1200}
                        height={900}
                        className="w-full h-auto block"
                        style={{ borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                      />
                    </div>
                  </AnimatedItem>
                  <AnimatedItem delay={0.1}>
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col gap-4">
                      <p className="text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>Контекстное меню</p>
                      <Image
                        src="/cases/Sync - Context.png"
                        alt="Синхронизатор — контекст"
                        width={1200}
                        height={900}
                        className="w-full h-auto block"
                        style={{ borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                      />
                    </div>
                  </AnimatedItem>
                  <AnimatedItem delay={0.15}>
                    <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col gap-4">
                      <p className="text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>Прекращение синхронизации файлов</p>
                      <Image
                        src="/cases/Sync - Change.png"
                        alt="Синхронизатор — изменения"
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: "Стабильный релиз в срок", text: "Продукт вышел без увеличения стоимости разработки. Все решения согласовывались с техническими ограничениями заранее." },
                    { title: "Платформенные стандарты", text: "Логика выхода, синхронизации и статусов приведена к стандартам Windows, macOS и Linux." },
                    { title: "Данные под контролем", text: "Пользователи больше не теряют файлы при остановке синхронизации — реализована отдельная локальная папка." },
                  ].map((item, i) => (
                    <AnimatedItem key={item.title} delay={i * 0.08}>
                      <div className="h-full bg-white rounded-[20px] p-6 flex flex-col gap-3">
                        <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.title}</p>
                        <p className="text-[13px] text-[#666] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{item.text}</p>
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
                <p className="text-[16px] text-[#555] max-w-[44ch] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                  Открыта к гибридному формату (Санкт-Петербург) и удалённой работе.
                </p>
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
