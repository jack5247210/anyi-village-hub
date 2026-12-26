import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { VILLAGE_INFO } from "@/data/village";
import { fetchAnnouncements } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("zh-TW", {
      timeZone: "Asia/Taipei",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso.slice(5, 10);
  }
}

const SECTIONS = [
  {
    href: "/announcements",
    label: "最新公告",
    description: "登革熱防治、健檢活動與里內即時通知",
  },
  {
    href: "/projects",
    label: "里內改善",
    description: "修繕案件處理狀態與完工前後對比",
  },
  {
    href: "/map",
    label: "生活地圖",
    description: "垃圾車路線、AED、緊急避難點、飲水機與廁所",
  },
  {
    href: "/faq",
    label: "常見補助",
    description: "低收入戶、敬老禮金、長照與文件清單",
  },
  {
    href: "/calendar",
    label: "線上農民曆與課程",
    description: "國農曆對照、放假拜拜與平安據點課程表",
  },
  {
    href: "/info",
    label: "常用資訊",
    description: "110、119、165、1985、1999 與在地專線",
  },
] as const;

export default async function HomePage() {
  const { items: announcements } = await fetchAnnouncements();
  const latestTwo = announcements.slice(0, 2);

  return (
    <SiteShell>
      <div className="space-y-14">
        {/* Quiet, spacious opening */}
        <section className="space-y-4 pt-2 sm:pt-6">
          <p className="text-xs tracking-widest text-stone-400">
            {VILLAGE_INFO.city} {VILLAGE_INFO.district}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            安宜里生活服務
          </h1>
          <p className="max-w-lg text-sm leading-7 text-stone-500">
            {VILLAGE_INFO.chiefName}里長辦公室（{VILLAGE_INFO.officeAddress}）。
            這裡整理安宜里的最新公告、工程進度、生活地圖與常用補助資訊。
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[#1E5245]">
            <a
              href={`tel:${VILLAGE_INFO.officePhone.replace(/[^0-9]/g, "")}`}
              className="underline-offset-4 hover:underline"
            >
              里辦公室電話 {VILLAGE_INFO.officePhone}
            </a>
            <span className="text-stone-300">|</span>
            <a
              href={VILLAGE_INFO.officeMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Google Maps 導航至里辦公室
            </a>
          </div>
        </section>

        {/* 4 Clean Directory Entries */}
        <section className="grid gap-3.5 sm:grid-cols-2">
          {SECTIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white p-5 transition hover:border-stone-400"
            >
              <div className="space-y-1">
                <h2 className="text-base font-bold text-stone-900 group-hover:text-[#1E5245]">
                  {item.label}
                </h2>
                <p className="text-xs leading-relaxed text-stone-500">
                  {item.description}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-[#1E5245]" />
            </Link>
          ))}
        </section>

        {/* Minimal Latest Bulletin Preview */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold tracking-wider text-stone-400">
              近期公告
            </h2>
            <Link
              href="/announcements"
              className="text-xs font-medium text-[#1E5245] underline-offset-4 hover:underline"
            >
              查看全部
            </Link>
          </div>
          <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
            {latestTwo.map((ann) => (
              <Link
                key={ann.id}
                href="/announcements"
                className="flex items-baseline justify-between gap-4 py-3.5 transition hover:text-[#1E5245]"
              >
                <div className="flex min-w-0 items-baseline gap-3">
                  <time className="shrink-0 text-xs tabular-nums text-stone-400">
                    {formatShortDate(ann.published_at)}
                  </time>
                  <span className="truncate text-sm font-medium text-stone-800">
                    {ann.title}
                  </span>
                </div>
                <span className="shrink-0 text-xs text-stone-400">
                  {ann.category}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
