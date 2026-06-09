"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-black/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
        <span
          className="text-[15px] font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-inter-tight)" }}
        >
          Юлия Князева
        </span>

        <nav className="flex items-center gap-6">
          <a
            href="mailto:uk472363@yandex.ru"
            className="text-[14px] text-[#444] hover:text-[#111] transition-colors duration-200"
          >
            Почта
          </a>
          <a
            href="https://t.me/Uk472363"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] text-[#444] hover:text-[#111] transition-colors duration-200"
          >
            Telegram
          </a>
          <a
            href="#cases"
            className="text-[14px] bg-[#111] text-white px-4 py-2 rounded-full hover:bg-[#333] transition-colors duration-200"
          >
            Кейсы
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
