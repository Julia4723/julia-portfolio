"use client";

export function Footer() {
  return (
    <footer className="px-6 md:px-8 py-12 border-t border-black/[0.08]">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p
            className="text-[15px] font-semibold text-[#111] mb-1"
            style={{ fontFamily: "var(--font-inter-tight)" }}
          >
            Юлия Князева
          </p>
          <p
            className="text-[13px] text-[#555]"
            style={{ fontFamily: "var(--font-inter-tight)" }}
          >
            Senior Product Designer · Санкт-Петербург / Удалённо
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          <div>
            <p className="text-[11px] text-[#777] uppercase tracking-wider mb-2" style={{ fontFamily: "var(--font-inter-tight)" }}>
              Связаться
            </p>
            <div className="flex flex-col gap-1.5">
              <a href="mailto:uk472363@yandex.ru" className="text-[13px] text-[#555] hover:text-[#111] transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>
                Почта
              </a>
              <a href="https://t.me/Uk472363" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#555] hover:text-[#111] transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>
                Telegram @Uk472363
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] text-[#777] uppercase tracking-wider mb-2" style={{ fontFamily: "var(--font-inter-tight)" }}>
              Соцсети
            </p>
            <div className="flex flex-col gap-1.5">
              <a href="https://www.linkedin.com/in/%D1%8E%D0%BB%D0%B8%D1%8F-%D0%BA%D0%BD%D1%8F%D0%B7%D0%B5%D0%B2%D0%B0-a92323278/" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#555] hover:text-[#111] transition-colors" style={{ fontFamily: "var(--font-inter-tight)" }}>
                LinkedIn
              </a>
            </div>
          </div>
        </nav>

        <p className="text-[12px] text-[#ccc]" style={{ fontFamily: "var(--font-inter-tight)" }}>
          © 2026 Юлия Князева
        </p>
      </div>
    </footer>
  );
}
