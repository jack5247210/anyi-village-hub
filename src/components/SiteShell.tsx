"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  CheckSquare,
  FileText,
  Home,
  MapPin,
  Megaphone,
  PhoneCall,
} from "lucide-react";
import { VILLAGE_INFO } from "@/data/village";

const NAV_ITEMS = [
  { href: "/", label: "首頁", shortLabel: "首頁", Icon: Home },
  { href: "/announcements", label: "公告", shortLabel: "公告", Icon: Megaphone },
  { href: "/projects", label: "里內改善", shortLabel: "改善", Icon: CheckSquare },
  { href: "/map", label: "地圖", shortLabel: "地圖", Icon: MapPin },
  { href: "/faq", label: "補助", shortLabel: "補助", Icon: FileText },
  { href: "/calendar", label: "日期", shortLabel: "日期", Icon: CalendarDays },
  { href: "/info", label: "常用資訊", shortLabel: "專線", Icon: PhoneCall },
] as const;

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F7F4] text-[#1C1917] pb-20 sm:pb-0">
      {/* Minimal Top Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#F8F7F4]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-6">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-stone-900">
              安宜里
            </span>
            <span className="text-xs text-stone-400">
              {VILLAGE_INFO.city}
              {VILLAGE_INFO.district}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 sm:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-4 text-sm transition ${
                    active
                      ? "font-semibold text-[#1E5245]"
                      : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1E5245]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-6 sm:py-14">
        {children}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-stone-200/80 bg-[#F8F7F4]">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 px-5 py-8 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <p className="font-medium text-stone-700">
              {VILLAGE_INFO.fullName}里辦公室 ・ {VILLAGE_INFO.chiefName}里長
            </p>
            <p>
              {VILLAGE_INFO.officeAddress} ・ 市話 {VILLAGE_INFO.officePhone} ・ 手機{" "}
              {VILLAGE_INFO.chiefMobile}
            </p>
          </div>
          <Link
            href="/admin"
            className="text-stone-400 underline-offset-4 transition hover:text-stone-700 hover:underline"
          >
            管理維護
          </Link>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-stone-200 bg-white/95 backdrop-blur-md sm:hidden">
        <div className="grid grid-cols-7 py-2">
          {NAV_ITEMS.map(({ href, shortLabel, Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-1 text-[10px] transition ${
                  active
                    ? "font-semibold text-[#1E5245]"
                    : "text-stone-400 hover:text-stone-700"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.2 : 1.7} />
                <span>{shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
