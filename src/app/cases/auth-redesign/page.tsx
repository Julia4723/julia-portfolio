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

const processSteps = [
  {
    step: "01",
    title: "Погружение в технологию SSO",
    text: "Глубоко изучила технологию SSO и сценарии её внедрения на стороне корпоративного клиента. Совместно с разработчиками выявила технические ограничения и требования к интеграции.",
  },
  {
    step: "02",
    title: "Интервью с корпоративными клиентами",
    text: "Через PO получила контакты корпоративных клиентов — провела интервью с реальными пользователями, которые сложно доступны в B2B-сегменте. Дополнительно собрала инсайты от клиентских менеджеров. Выяснила, что оба способа входа — через почту и через сервер — актуальны и должны быть сохранены.",
  },
  {
    step: "03",
    title: "Проектирование нового авторизационного флоу",
    text: "Спроектировала новый флоу с учётом: жизненного цикла токена SSO, сценариев с невалидным токеном, поддержки 2FA, автосейва данных при разлогине. Реализовала предупреждающие алерты и Empty State экраны для критических сценариев.",
  },
];

const problems = [
  {
    label: "«Логин» вместо email",
    before: "Поле для ввода email было подписано как «Логин». Пользователи не понимали, какие данные необходимо вводить.",
    after: "Поле переименовано в «Email» с понятным плейсхолдером — количество ошибок при вводе сократилось.",
    color: "#fce8e6",
  },
  {
    label: "Переключатель как обязательный шаг",
    before: "Переключатель подключения к серверу визуально воспринимался как обязательный шаг авторизации. Многие активировали его, даже если он не был нужен.",
    after: "Переключатель перестал выглядеть как часть основного флоу — ошибочных переходов в серверный сценарий стало в 3+ раза меньше.",
    color: "#e8f0fe",
  },
  {
    label: "Непонятное поле адреса сервера",
    before: "После включения переключателя появлялось обязательное поле адреса сервера. Большинство пользователей не знало, что туда вводить.",
    after: "Спроектировала понятный флоу с подсказками — поле стало понятным только тем корпоративным клиентам, которым оно действительно нужно.",
    color: "#e6f4ea",
  },
  {
    label: "Путаница между сценариями входа",
    before: "Пользователи путались между стандартным входом через почту и корпоративными сценариями. Росло число ошибок и обращений в поддержку.",
    after: "Чёткое разделение стандартного и корпоративного входа. SSO-сценарий реализован с нуля для организаций с требованиями ИБ.",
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

export default function AuthRedesignPage() {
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
                    {["UX Research", "Mobile", "B2B"].map((t) => (
                      <span key={t} className="text-[12px] text-[#555] bg-[#f2f2f2] px-3 py-1.5 rounded-full" style={{ fontFamily: "var(--font-inter-tight)" }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h1
                    className="text-[clamp(32px,5vw,64px)] font-semibold tracking-tighter leading-[1.05] text-[#111] mb-6"
                    style={{ fontFamily: "var(--font-inter-tight)" }}
                  >
                    Редизайн авторизации{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(36px,5.5vw,72px)" }}>
                      B2B
                    </span>
                  </h1>

                  <p className="text-[16px] text-[#555] leading-relaxed max-w-[52ch]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Мобильное приложение МойОфис Документы (iOS + Android) использовалось корпоративными клиентами с Частным Облаком. При внедрении в корпоративный ландшафт с существующим SSO отдельная авторизация блокировалась регламентами ИБ. Экран авторизации имел устаревший дизайн и сложную логику входа.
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
                    { label: "РОЛЬ", value: "Единственный дизайнер" },
                    { label: "ПЕРИОД", value: "2023 – 2026" },
                    { label: "КОМПАНИЯ", value: "МойОфис" },
                    { label: "ПЛАТФОРМА", value: "iOS · Android" },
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
                      { value: "−30%", label: "обращений в поддержку" },
                      { value: "×3+", label: "меньше ошибочных переходов" },
                      { value: "SSO", label: "реализована поддержка для корп. клиентов" },
                    ].map((r) => (
                      <div key={r.label}>
                        <p className="text-[32px] font-semibold tracking-tighter text-[#111] leading-none mb-2" style={{ fontFamily: "var(--font-inter-tight)" }}>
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
                    В чём была{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>проблема</span>
                  </h2>
                </AnimatedSection>

                <AnimatedItem delay={0.05}>
                  <div className="bg-white rounded-[20px] p-8 mb-4">
                    <p className="text-[15px] text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                      Мобильное приложение МойОфис Документы использовалось как обычными пользователями, так и корпоративными клиентами, которые подключались через собственные серверы и SSO.
                    </p>
                    <p className="text-[15px] text-[#444] leading-relaxed mt-4" style={{ fontFamily: "var(--font-inter-tight)" }}>
                      В ходе анализа обратной связи и обращений пользователей было выявлено несколько проблем в сценарии авторизации. При этом возможность подключения через адрес сервера была необходима части корпоративных клиентов — убрать её было нельзя.
                    </p>
                  </div>
                </AnimatedItem>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {problems.map((p, i) => (
                    <AnimatedItem key={p.label} delay={i * 0.07}>
                      <div className="h-full rounded-[20px] p-6 flex flex-col gap-4" style={{ backgroundColor: p.color }}>
                        <h3 className="text-[15px] font-semibold text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.label}</h3>
                        <div className="flex flex-col gap-2 flex-1">
                          <div className="bg-black/[0.06] rounded-[10px] p-4 flex-1">
                            <p className="text-[10px] text-[#888] uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>Было</p>
                            <p className="text-[13px] text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.before}</p>
                          </div>
                          <div className="bg-white/70 rounded-[10px] p-4 flex-1">
                            <p className="text-[10px] text-[#888] uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-inter-tight)" }}>Стало</p>
                            <p className="text-[13px] text-[#333] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>{p.after}</p>
                          </div>
                        </div>
                      </div>
                    </AnimatedItem>
                  ))}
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

              {/* mockups */}
              <div id="mockups" className="scroll-mt-24">
                <AnimatedSection className="mb-8">
                  <p className="text-[11px] text-[#777] uppercase tracking-widest mb-3" style={{ fontFamily: "var(--font-inter-tight)" }}>Макеты</p>
                  <h2 className="text-[clamp(24px,3vw,40px)] font-semibold tracking-tighter text-[#111]" style={{ fontFamily: "var(--font-inter-tight)" }}>
                    Визуальные{" "}
                    <span style={{ fontFamily: "var(--font-caveat)", fontWeight: 600, fontSize: "clamp(28px,3.5vw,46px)" }}>решения</span>
                  </h2>
                </AnimatedSection>

                {/* Логин по адресу электронной почты */}
                <AnimatedItem delay={0.05}>
                  <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col gap-4 mb-4">
                    <p className="text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                      Логин по адресу электронной почты
                    </p>
                    <div className="flex flex-col gap-6 max-w-[520px] mx-auto w-full">
                      <div className="flex flex-col gap-2">
                        <Image
                          src="/cases/Auth.Redesign - Логин по адресу электронной почты. iOS.png"
                          alt="Логин по почте — iOS"
                          width={400}
                          height={800}
                          className="w-full h-auto block"
                          style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                        />
                        <p className="text-[11px] text-[#888] text-center" style={{ fontFamily: "var(--font-inter-tight)" }}>iOS</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Image
                          src="/cases/Auth.Redesign - Логин по адресу электронной почты. Android.png"
                          alt="Логин по почте — Android"
                          width={400}
                          height={800}
                          className="w-full h-auto block"
                          style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                        />
                        <p className="text-[11px] text-[#888] text-center" style={{ fontFamily: "var(--font-inter-tight)" }}>Android</p>
                      </div>
                    </div>
                  </div>
                </AnimatedItem>

                {/* Логин по адресу сервера */}
                <AnimatedItem delay={0.1}>
                  <div className="w-full rounded-[24px] bg-[#ececec] px-10 pt-10 pb-6 flex flex-col gap-4">
                    <p className="text-[12px] text-[#777] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter-tight)" }}>
                      Логин по адресу сервера
                    </p>
                    <div className="flex flex-col gap-6 max-w-[520px] mx-auto w-full">
                      <div className="flex flex-col gap-2">
                        <Image
                          src="/cases/Auth.Redesign - Логин по адресу сервера. iOS.png"
                          alt="Логин по серверу — iOS"
                          width={400}
                          height={800}
                          className="w-full h-auto block"
                          style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                        />
                        <p className="text-[11px] text-[#888] text-center" style={{ fontFamily: "var(--font-inter-tight)" }}>iOS</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Image
                          src="/cases/Auth.Redesign - Логин по адресу сервера. Android.png"
                          alt="Логин по серверу — Android"
                          width={400}
                          height={800}
                          className="w-full h-auto block"
                          style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)" }}
                        />
                        <p className="text-[11px] text-[#888] text-center" style={{ fontFamily: "var(--font-inter-tight)" }}>Android</p>
                      </div>
                    </div>
                  </div>
                </AnimatedItem>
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {[
                    { value: "−30%", label: "обращений в поддержку по теме авторизации" },
                    { value: "×3+", label: "меньше ошибочных переходов в серверный сценарий" },
                    { value: "SSO", label: "реализована поддержка для организаций с требованиями ИБ" },
                  ].map((m, i) => (
                    <AnimatedItem key={m.value} delay={i * 0.08}>
                      <div className="h-full bg-white rounded-[20px] p-6 flex flex-col gap-2">
                        <p className="text-[36px] font-semibold tracking-tighter text-[#111] leading-none" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.value}</p>
                        <p className="text-[13px] text-[#555] leading-snug" style={{ fontFamily: "var(--font-inter-tight)" }}>{m.label}</p>
                      </div>
                    </AnimatedItem>
                  ))}
                </div>

                <AnimatedItem delay={0.1}>
                  <div className="bg-white rounded-[20px] p-8">
                    <p className="text-[15px] text-[#444] leading-relaxed" style={{ fontFamily: "var(--font-inter-tight)" }}>
                      После запуска нового сценария авторизации количество обращений пользователей, связанных со входом в приложение, снизилось на 30%. Количество пользователей, ошибочно переходивших в сценарий подключения через сервер, сократилось более чем в три раза. Для корпоративных клиентов была реализована поддержка SSO, что позволило использовать приложение в организациях с требованиями информационной безопасности и собственными провайдерами авторизации.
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
