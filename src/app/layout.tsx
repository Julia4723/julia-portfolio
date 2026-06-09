import type { Metadata } from "next";
import { Inter_Tight, Caveat } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Юлия Князева — Product Designer",
  description: "Senior Product Designer с 6+ лет опыта в B2B и B2C продуктах. Mobile (iOS/Android), desktop и web. Research-driven подход.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${interTight.variable} ${caveat.variable} h-full`}
      style={{ fontFamily: "var(--font-inter-tight), system-ui, sans-serif" }}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
