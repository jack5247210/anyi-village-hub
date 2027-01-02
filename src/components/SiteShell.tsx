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
  ReceiptText,
  X,
} from "lucide-react";
import { VILLAGE_INFO } from "@/data/village";

const DESKTOP_NAV = [
  { href: "/", label: "首頁" },
  { href: "/announcements", label: "公告" },
  { href: "/projects", label: "里內改善" },
  { href: "/taipower", label: "台電協助金" },
  { href: "/map", label: "地圖" },
  { href: "/faq", label: "補助" },
  { href: "/calendar", label: "農民曆" },
  { href: "/info", label: "專線" },
] as const;

const MOBILE_PRIMARY_TABS = [
  { href: "/", label: "首頁", Icon: Home },
  { href: "/announcements", label: "公告", Icon: Megaphone },
  { href: "/faq", label: "補助", Icon: FileText },
  { href: "/map", label: "地圖", Icon: MapPin },
] as const;

const MOBILE_MORE_ITEMS = [
  {
    href: "/projects",
    label: "里內改善",
    desc: "查看修繕會勘與完工進度",
    Icon: CheckSquare,
  },
  {
    href: "/taipower",
    label: "台電協助金",
    desc: "歷年台電促協金與輸變電協助金支用明細",
    Icon: ReceiptText,
  },
  {
    href: "/calendar",
    label: "農民曆與課程",
    desc: "放假、拜拜與平安據點課程表",
    Icon: CalendarDays,
  },
  {
    href: "/info",
    label: "常用專線",
    desc: "110、119、1999 與在地電話",
    Icon: PhoneCall,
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
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)] pb-[88px] md:pb-0">
      {/* Single Clean Unified Header (No duplicate top strip) */}
      <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="mx-auto flex min-h-[64px] max-w-[1080px] items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <Link href="/" className="min-w-0 text-left">
            <p className="truncate text-[20px] font-bold leading-snug text-[var(--color-text)]">
              周黃線上服務處
            </p>
            <p className="truncate text-[15px] leading-snug text-[var(--color-text-muted)]">
              從里幹事開始・持續為民服務
            </p>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-4 lg:flex" aria-label="主導覽">
            {DESKTOP_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-[48px] items-center border-b-2 px-1 text-[16px] whitespace-nowrap ${
                    active
                      ? "border-[var(--color-primary)] font-bold text-[var(--color-primary)]"
                      : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary Call Button (>= 48px height) */}
          <a
            href={`tel:${VILLAGE_INFO.officePhone.replace(/[^0-9]/g, "")}`}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 text-[16px] font-bold text-white hover:opacity-90"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>打電話</span>
          </a>
        </div>

        {/* Tablet Nav Row (md to lg) */}
        <nav
          className="hidden border-t border-[var(--color-border)] bg-[var(--color-card)] md:flex lg:hidden"
          aria-label="平板導覽"
        >
          <div className="mx-auto flex max-w-[1080px] flex-wrap gap-4 px-6">
            {DESKTOP_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-[48px] items-center border-b-2 text-[16px] ${
                    active
                      ? "border-[var(--color-primary)] font-bold text-[var(--color-primary)]"
                      : "border-transparent text-[var(--color-text-muted)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1080px] flex-1 px-4 py-6 sm:px-6 sm:py-10">
        {children}
      </main>

      {/* Unified Footer (No public /admin link) */}
      <footer className="border-t border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="mx-auto max-w-[1080px] space-y-2 px-4 py-6 text-left text-[15px] text-[var(--color-text-muted)] sm:px-6">
          <p className="font-bold text-[var(--color-text)]">
            {VILLAGE_INFO.fullName}里辦公室 ・ {VILLAGE_INFO.chiefName}里長
          </p>
          <p>
            地址：{VILLAGE_INFO.officeAddress} ・ {VILLAGE_INFO.serviceHours}
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-2">
            <a
              href={`tel:${VILLAGE_INFO.officePhone.replace(/[^0-9]/g, "")}`}
              className="font-medium text-[var(--color-primary)] underline underline-offset-4"
            >
              里辦公室 {VILLAGE_INFO.officePhone}
            </a>
            <a
              href={`tel:${VILLAGE_INFO.chiefMobile.replace(/[^0-9]/g, "")}`}
              className="font-medium text-[var(--color-primary)] underline underline-offset-4"
            >
              里長手機 {VILLAGE_INFO.chiefMobile}
            </a>
            <a
              href={VILLAGE_INFO.officeMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--color-primary)] underline underline-offset-4"
            >
              辦公室地圖導航
            </a>
          </p>
        </div>
      </footer>

      {/* Mobile "More" Drawer Sheet (No /admin link) */}
      {moreOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="關閉選單"
            onClick={() => setMoreOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="absolute bottom-[68px] left-0 right-0 rounded-t-[8px] border-t border-[var(--color-border)] bg-[var(--color-card)] p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[20px] font-bold text-[var(--color-text)]">
                更多服務
              </p>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-[8px] border border-[var(--color-border)] text-[var(--color-text)]"
                aria-label="關閉選單"
              >
                <X className="h-5 w-5" />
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
                    className={`flex min-h-[56px] items-center gap-4 rounded-[8px] border p-4 text-left ${
                      active
                        ? "border-[var(--color-primary)] bg-[var(--color-bg)]"
                        : "border-[var(--color-border)] bg-[var(--color-card)]"
                    }`}
                  >
                    <Icon className="h-6 w-6 shrink-0 text-[var(--color-primary)]" />
                    <div className="min-w-0">
                      <p className="text-[18px] font-bold text-[var(--color-text)]">
                        {label}
                      </p>
                      <p className="text-[15px] text-[var(--color-text-muted)]">
                        {desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav: 首頁、公告、補助、地圖、更多 */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-card)] md:hidden"
        aria-label="手機底部導覽"
      >
        <div className="grid h-[68px] grid-cols-5">
          {MOBILE_PRIMARY_TABS.map(({ href, label, Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMoreOpen(false)}
                className={`flex flex-col items-center justify-center gap-1 text-[15px] leading-none ${
                  active
                    ? "font-bold text-[var(--color-primary)]"
                    : "text-[var(--color-text-muted)]"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
                <span>{label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            className={`flex flex-col items-center justify-center gap-1 text-[15px] leading-none ${
              moreOpen || isMoreActive
                ? "font-bold text-[var(--color-primary)]"
                : "text-[var(--color-text-muted)]"
            }`}
          >
            {moreOpen ? (
              <X className="h-5 w-5" strokeWidth={2.4} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={isMoreActive ? 2.4 : 1.8} />
            )}
            <span>更多</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
