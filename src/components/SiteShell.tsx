"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  CheckSquare,
  FileText,
  Home,
  MapPin,
  Megaphone,
  Menu,
  Phone,
  PhoneCall,
  ShieldCheck,
  X,
} from "lucide-react";
import { VILLAGE_INFO } from "@/data/village";

const DESKTOP_NAV = [
  { href: "/", label: "首頁" },
  { href: "/announcements", label: "最新公告" },
  { href: "/projects", label: "里內改善" },
  { href: "/map", label: "生活地圖" },
  { href: "/faq", label: "補助查詢" },
  { href: "/calendar", label: "農民曆與課程" },
  { href: "/info", label: "常用專線" },
] as const;

const MOBILE_PRIMARY_TABS = [
  { href: "/", label: "首頁", Icon: Home },
  { href: "/announcements", label: "公告", Icon: Megaphone },
  { href: "/projects", label: "改善", Icon: CheckSquare },
  { href: "/map", label: "地圖", Icon: MapPin },
] as const;

const MOBILE_MORE_ITEMS = [
  {
    href: "/faq",
    label: "補助與常見問題",
    desc: "116 年三民區補助標準、文件清單",
    Icon: FileText,
  },
  {
    href: "/calendar",
    label: "安宜里線上農民曆",
    desc: "放假、拜拜與平安據點課程表",
    Icon: CalendarDays,
  },
  {
    href: "/info",
    label: "常用資訊與專線",
    desc: "110、119、165、1999 與在地電話",
    Icon: PhoneCall,
  },
  {
    href: "/admin",
    label: "管理員維護入口",
    desc: "更新里內改善與公告",
    Icon: ShieldCheck,
  },
] as const;

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isMoreActive = MOBILE_MORE_ITEMS.some((item) => isActive(item.href));

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#1C1917] pb-20 sm:pb-0">
      {/* Official Civic Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-white/95 backdrop-blur-md">
        {/* Top subtle official bar */}
        <div className="bg-[#1E5245] text-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6">
            <span>
              {VILLAGE_INFO.fullName}辦公室 ・ 里長 {VILLAGE_INFO.chiefName}
            </span>
            <span className="hidden text-emerald-100 sm:inline">
              {VILLAGE_INFO.officeAddress} ｜ 電話 {VILLAGE_INFO.officePhone}
            </span>
          </div>
        </div>

        {/* Main nav bar */}
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1E5245]/20 bg-[#1E5245]/10 text-sm font-bold text-[#1E5245]">
              安宜
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-stone-900 sm:text-base">
                安宜里服務網
              </p>
              <p className="text-[11px] text-stone-500">
                高雄市三民區・在地為民服務
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 md:flex">
            {DESKTOP_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-4 text-sm transition ${
                    active
                      ? "font-bold text-[#1E5245]"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#1E5245]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Quick Call Button */}
          <a
            href={`tel:${VILLAGE_INFO.officePhone.replace(/[^0-9]/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E5245]/25 bg-[#1E5245]/5 px-3 py-1.5 text-xs font-semibold text-[#1E5245] transition hover:bg-[#1E5245] hover:text-white md:hidden"
          >
            <Phone className="h-3.5 w-3.5" />
            聯絡里辦公室
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        {children}
      </main>

      {/* Civic Footer */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1.5">
            <p className="text-sm font-bold text-stone-800">
              {VILLAGE_INFO.fullName}里辦公室 ・ {VILLAGE_INFO.chiefName}里長
            </p>
            <p>地址：{VILLAGE_INFO.officeAddress}</p>
            <p>
              電話：{VILLAGE_INFO.officePhone} ｜ 緊急手機：
              {VILLAGE_INFO.chiefMobile}
            </p>
            <p className="text-stone-400">
              服務時間：{VILLAGE_INFO.serviceHours}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={VILLAGE_INFO.officeMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1E5245] underline-offset-4 hover:underline"
            >
              辦公室地圖導航
            </a>
            <span className="text-stone-300">|</span>
            <Link
              href="/admin"
              className="text-stone-400 underline-offset-4 transition hover:text-stone-700 hover:underline"
            >
              管理維護
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile "More" Drawer Sheet */}
      {moreOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="關閉選單"
            onClick={() => setMoreOpen(false)}
            className="absolute inset-0 bg-stone-900/40 backdrop-blur-[1px]"
          />
          <div className="absolute bottom-16 left-0 right-0 rounded-t-3xl border-t border-stone-200 bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold text-stone-900">更多里民服務</p>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                aria-label="關閉"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2">
              {MOBILE_MORE_ITEMS.map(({ href, label, desc, Icon }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMoreOpen(false)}
                    className={`flex items-center gap-3.5 rounded-2xl border p-3.5 transition ${
                      active
                        ? "border-[#1E5245] bg-[#1E5245]/5"
                        : "border-stone-200/80 bg-[#F7F6F2]/60 hover:bg-stone-100"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        active
                          ? "bg-[#1E5245] text-white"
                          : "bg-white text-stone-700 border border-stone-200"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-stone-900">{label}</p>
                      <p className="truncate text-xs text-stone-500">{desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Clean Standard 5-Tab Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-5 h-16">
          {MOBILE_PRIMARY_TABS.map(({ href, label, Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMoreOpen(false)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] transition ${
                  active
                    ? "font-bold text-[#1E5245]"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.7} />
                <span>{label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] transition ${
              moreOpen || isMoreActive
                ? "font-bold text-[#1E5245]"
                : "text-stone-500 hover:text-stone-800"
            }`}
          >
            {moreOpen ? (
              <X className="h-5 w-5" strokeWidth={2.2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={isMoreActive ? 2.2 : 1.7} />
            )}
            <span>更多</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
