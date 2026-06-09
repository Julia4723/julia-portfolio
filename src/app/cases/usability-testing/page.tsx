"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";

const NAV_ITEMS = [
  { id: "context", label: "Контекст" },
  { id: "process", label: "Процесс" },
  { id: "findings", label: "Находки" },
  { id: "mockups", label: "Макеты" },
  { id: "results", label: "Результат" },
];

const processSteps = [
  {
    step: "01",
    title: "Подготовка и рекрутинг",
    text: "Сформулировала критерии отбора респондентов и направила бриф в агентство. Составила гайд для модерируемых сессий.",
  },
  {
    step: "02",
    title: "Проведение 8 сессий",
    text: "Провела 8 модерируемых сессий — каждая включала интервью и практическое тестирование интерфейса на реальном Android-устройстве.",
  },
  {
    step: "03",
    title: "Анализ и приоритизация",
    text: "Проанализировала результаты, рассчитала критичность каждой проблемы с помощью калькулятора доверительного интервала. Сформулировала выводы, создала UXT по каждой проблеме.",
  },
  {
    step: "04",
    title: "Передача в бэклог",
    text: "Передала задачи в бэклог, презентовала результаты команде, провалидировала задачи с PO.",
  },
];

const findings = [
  {
    title: "Диалог с файл-пикером — сложно понять",
    items: [
      "Сложно навигироваться во «Все хранилища»",
      "5 из 8 пользователей не смогли переименовать файл, хотя искали эту функцию",
      "В «Создать копию» смущает кнопка с формулировкой «Копировать»",
    ],
    color: "#fce8e6",
  },
  {
    title: "Повторное отображение диалога — неожиданно",
    items: [
      "Пользователи не ожидают повторного отображения диалога автосохранения, считают это лишней информацией",
      "Ожидают, что смогут сразу перейти к редактированию копии",
    ],
    color: "#e8f0fe",
  },
  {
    title: "Иконка «Рефлоу мод» — непонятна",
    items: [
      "Большинство пользователей не понимают смысл иконки",
      "Путают её с кнопкой сохранения или возврата к списку файлов",
    ],
    color: "#e6f4ea",
  },
  {
    title: "Навигация через «хлебные крошки» — неочевидна",
    items: [
      "Пользователи не сразу замечают иконку и не понимают, что делать с меню",
      "Ожидают увидеть стрелку «назад» для возврата в папку выше",
    ],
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

export default function UsabilityTestingPage() {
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

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white rounded-[24px] p-10 md:p-12 flex flex-col justify-between gap-10"
              >
                <div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {["UX Research", "Moderated UT", "Android"].map((t) => (
                      <span key={t} className="text-[12px] text-[#555] bg-[#f2f2f2] px-3 py-1.5 rounded-full" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h1
                    className="text-[clamp(32px,5vw,64px)] font-semibold tracking-tighter leading-[1.05] text-[#111] mb-6"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    Юзабилити-{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(36px,5.5vw,72px)" }}>
                      тестирование
                    </span>
                  </h1>

                  <p className="text-[16px] text-[#555] leading-relaxed max-w-[52ch]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    После релиза нового файлового менеджера количественный опрос показал области неудовлетворённости, но не объяснял их причин. Провела 8 модерируемых сессий, чтобы найти системные UX-проблемы и сформировать приоритетный бэклог.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col gap-4 h-full"
              >
                <div className="bg-white rounded-[24px] p-8 grid grid-cols-2 gap-6 flex-1">
                  {[
                    { label: "РОЛЬ", value: "Единственный исследователь" },
                    { label: "ПЕРИОД", value: "2023 – 2026" },
                    { label: "КОМПАНИЯ", value: "МойОфис" },
                    { label: "ПЛАТФОРМА", value: "Android" },
                  ].map((m) => (
                    <div key={m.label}>
                      <p className="text-[10px] text-[#777] uppercase tracking-widest mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.label}</p>
                      <p className="text-[14px] text-[#111] font-medium" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-[24px] p-8">
                  <p className="text-[10px] text-[#777] uppercase tracking-widest mb-6" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Ключевые результаты
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: "12+", label: "системных UX-проблем" },
                      { value: "0 – 42%", label: "успешность отдельных задач" },
                      { value: "33%", label: "понимали автосохранение" },
                    ].map((r) => (
                      <div key={r.label}>
                        <p className="text-[28px] font-semibold tracking-tighter text-[#111] leading-none mb-2" style={{ fontFamily: "var(--font-inter-tight)" }}>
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

            <div className="hidden lg:block sticky top-24 flex-shrink-0">
              <StickyNav active={activeSection} />
            </div>

            <div className="flex-1 flex flex-col gap-20 min-w-0">

              {/* context */}
              <div id="context" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Контекст</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Зачем было{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>нужно</span>
                  </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatedItem delay={0.05}>
                    <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-3">
                      <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>Ситуация</p>
                      <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        После релиза нового файлового менеджера количественный опрос показал области неудовлетворённости, но не объяснял их причин. Для развития продукта требовались качественные инсайты: где именно пользователи испытывают трудности и почему.
                      </p>
                    </div>
                  </AnimatedItem>
                  <AnimatedItem delay={0.1}>
                    <div className="bg-white rounded-[20px] p-6 h-full flex flex-col gap-3">
                      <p className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>Задача</p>
                      <p className="text-[14px] text-[#555] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        Провести модерируемое юзабилити-тестирование продовой версии приложения на Android, выявить системные UX-проблемы, приоритизировать их и передать в бэклог. Бизнес-цели — повысить удержание и удовлетворённость.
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
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>работала</span>
                  </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {processSteps.map((p, i) => (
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

              {/* findings */}
              <div id="findings" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Находки</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Что{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>обнаружила</span>
                  </h2>
                  <p className="text-[14px] text-[#888] mt-3" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Ниже — несколько примеров из 12+ выявленных проблем
                  </p>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {findings.map((f, i) => (
                    <AnimatedItem key={f.title} delay={i * 0.07}>
                      <div className="h-full rounded-[20px] p-6 flex flex-col gap-4" style={{ backgroundColor: f.color }}>
                        <h3 className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{f.title}</h3>
                        <ul className="flex flex-col gap-2">
                          {f.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-[#555] shrink-0 mt-2" />
                              <p className="text-[13px] text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{item}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </AnimatedItem>
                  ))}
                </div>
              </div>

              {/* mockups */}
              <div id="mockups" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Макеты</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>Визуальные решения</h2>
                </AnimatedSection>
                <AnimatedSection>
                  <div className="flex flex-col gap-8 max-w-[720px] mx-auto w-full">
                    {[
                      { src: "/cases/Usability-testing - 1.png", alt: "Usability testing — экран 1" },
                      { src: "/cases/Usability-testing - 2.png", alt: "Usability testing — экран 2" },
                      { src: "/cases/Usability-testing - 3.png", alt: "Usability testing — экран 3" },
                      { src: "/cases/Usability-testing - 4.png", alt: "Usability testing — экран 4" },
                    ].map((img) => (
                      <Image
                        key={img.src}
                        src={img.src}
                        alt={img.alt}
                        width={1440}
                        height={810}
                        quality={100}
                        sizes="(max-width: 768px) 100vw, 720px"
                        className="w-full h-auto block"
                        style={{
                          borderRadius: 16,
                          boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)",
                        }}
                      />
                    ))}
                  </div>
                </AnimatedSection>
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {[
                    { value: "12+", label: "UX-проблем, влияющих на ключевые сценарии" },
                    { value: "0%", label: "пользователей прошли сценарий повторного диалога автосохранения" },
                    { value: "33%", label: "понимали механизм автосохранения документа" },
                  ].map((m, i) => (
                    <AnimatedItem key={m.value + i} delay={i * 0.08}>
                      <div className="h-full bg-white rounded-[20px] p-6 flex flex-col gap-2">
                        <p className="text-[36px] font-semibold tracking-tighter text-[#111] leading-none" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.value}</p>
                        <p className="text-[13px] text-[#555] leading-snug" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.label}</p>
                      </div>
                    </AnimatedItem>
                  ))}
                </div>

                <AnimatedItem delay={0.1}>
                  <div className="bg-white rounded-[20px] p-8">
                    <p className="text-[15px] text-[#444] leading-relaxed mb-4" style={{ fontFamily: "var(--font-inter-tight)" }}>
                      В ходе исследования обнаружила, что успешность выполнения отдельных пользовательских задач составляла всего 0 – 42%, а для части сценариев менее трети пользователей могли выполнить задачу без затруднений.
                    </p>
                    <p className="text-[15px] text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                      По итогам исследования сформировала и приоритизировала UX-бэклог. Результаты легли в основу редизайна навигации, автосохранения и работы с файлами.
                    </p>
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
