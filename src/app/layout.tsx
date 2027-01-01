import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-tc",
});

export const metadata: Metadata = {
  title: "周黃線上服務處｜高雄市三民區安宜里",
  description:
    "高雄市三民區安宜里・周黃線上服務處：從里幹事開始、持續為民服務。提供最新公告、里內改善、生活地圖、補助查詢與線上農民曆。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className={`${notoSansTC.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[var(--color-bg)] font-sans text-[18px] leading-[1.7] text-[var(--color-text)] antialiased">
        {children}
      </body>
    </html>
  );
}
