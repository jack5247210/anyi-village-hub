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
  title: "安宜里｜高雄市三民區",
  description:
    "高雄市三民區安宜里生活服務網站：最新公告、政績進度、生活地圖與常見補助查詢。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className={`${notoSansTC.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F8F7F4] font-sans text-[#1C1917] antialiased">
        {children}
      </body>
    </html>
  );
}
