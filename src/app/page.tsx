import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckSquare,
  Clock,
  FileText,
  MapPin,
  Megaphone,
  Navigation,
  Phone,
  PhoneCall,
  Smartphone,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { VILLAGE_INFO } from "@/data/village";
import { fetchAnnouncements, fetchProjects } from "@/lib/supabase";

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

const STATUS_LABEL: Record<string, string> = {
  received: "已收到",
  in_progress: "處理中",
  completed: "已完成",
};

const QUICK_SERVICES = [
  {
    href: "/announcements",
    label: "最新公告",
    description: "防災、衛教與里內通知",
    Icon: Megaphone,
    tint: "bg-amber-50 text-amber-800",
  },
  {
    href: "/projects",
    label: "里內改善",
    description: "會勘修繕與完工對比",
    Icon: CheckSquare,
    tint: "bg-emerald-50 text-[#1E5245]",
  },
  {
    href: "/map",
    label: "生活地圖",
    description: "垃圾車、AED、飲水機廁所",
    Icon: MapPin,
    tint: "bg-sky-50 text-sky-800",
  },
  {
    href: "/faq",
    label: "補助查詢",
    description: "116 年三民區補助與清單",
    Icon: FileText,
    tint: "bg-teal-50 text-teal-800",
  },
  {
    href: "/calendar",
    label: "線上農民曆",
    description: "放假、拜拜與據點課程",
    Icon: CalendarDays,
    tint: "bg-rose-50 text-[#9F2B2B]",
  },
  {
    href: "/info",
    label: "常用專線",
    description: "110、119、165 與在地電話",
    Icon: PhoneCall,
    tint: "bg-stone-100 text-stone-700",
  },
] as const;

export default async function HomePage() {
  const [announcementsRes, projectsRes] = await Promise.all([
    fetchAnnouncements(),
    fetchProjects(),
  ]);

  const latestAnnouncements = announcementsRes.items.slice(0, 3);
  const latestProjects = projectsRes.items.slice(0, 2);

  return (
    <SiteShell>
      <div className="space-y-10">
        {/* Warm, Dignified Official Village Chief Office Card */}
        <section className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs">
          <div className="p-5 sm:p-8 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
              {/* Official Chief Badge */}
              <div className="flex items-center gap-3.5 sm:flex-col sm:items-center sm:gap-2 sm:pt-1">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#1E5245]/20 bg-[#1E5245] text-xl font-bold text-white shadow-xs sm:h-16 sm:w-16 sm:text-2xl">
                  安宜
                </div>
                <div className="sm:text-center">
                  <p className="text-xs font-semibold text-[#1E5245]">
                    {VILLAGE_INFO.chiefTitle}
                  </p>
                  <p className="text-base font-bold text-stone-900">
                    {VILLAGE_INFO.chiefName}
                  </p>
                </div>
              </div>

              {/* Greeting & Office Details */}
              <div className="flex-1 space-y-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1E5245]/10 px-3 py-1 text-xs font-semibold text-[#1E5245]">
                  {VILLAGE_INFO.fullName}里辦公室
                </div>
                <h1 className="text-xl font-bold leading-snug tracking-tight text-stone-900 sm:text-2xl">
                  安宜里的好鄰居大家好，有事隨時找里長。
                </h1>
                <p className="text-sm leading-7 text-stone-600">
                  這裡整理安宜里最新的里內公告、環境改善會勘進度、每日垃圾車路線、116
                  年社福補助與平安據點課程。若對補助申請或里內大小事有任何疑問，歡迎直接來電或到里辦公室聊聊。
                </p>
                <p className="flex items-center gap-1.5 text-xs text-stone-500">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                  <span>
                    {VILLAGE_INFO.officeAddress} ・ {VILLAGE_INFO.serviceHours}
                  </span>
                </p>
              </div>
            </div>

            {/* Clear Tap-friendly Contact Actions */}
            <div className="grid gap-2.5 border-t border-stone-100 pt-5 sm:grid-cols-3">
              <a
                href={`tel:${VILLAGE_INFO.officePhone.replace(/[^0-9]/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#1E5245] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#173f35] sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0" />
                里辦公室 {VILLAGE_INFO.officePhone}
              </a>
              <a
                href={`tel:${VILLAGE_INFO.chiefMobile.replace(/[^0-9]/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-[#F7F6F2] px-4 py-3 text-xs font-semibold text-stone-800 transition hover:border-stone-400 sm:text-sm"
              >
                <Smartphone className="h-4 w-4 shrink-0 text-[#1E5245]" />
                里長手機 {VILLAGE_INFO.chiefMobile}
              </a>
              <a
                href={VILLAGE_INFO.officeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-[#F7F6F2] px-4 py-3 text-xs font-semibold text-stone-800 transition hover:border-stone-400 sm:text-sm"
              >
                <Navigation className="h-4 w-4 shrink-0 text-[#1E5245]" />
                導航至里辦公室
              </a>
            </div>
          </div>
        </section>

        {/* Quick Services Grid (2 cols on mobile, 3 cols on desktop) */}
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-stone-900">里民常用服務</h2>
            <span className="text-xs text-stone-400">點選進入各專區</span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {QUICK_SERVICES.map(({ href, label, description, Icon, tint }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white p-4 transition hover:border-[#1E5245]/50 hover:shadow-xs sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${tint}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-[#1E5245]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-stone-900 group-hover:text-[#1E5245] sm:text-base">
                    {label}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-500">
                    {description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Live Neighborhood Pulse: Latest Announcements + Latest Improvements */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Latest Announcements */}
          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h2 className="text-sm font-bold text-stone-900">最新公告</h2>
              <Link
                href="/announcements"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E5245] hover:underline"
              >
                全部公告
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-stone-100">
              {latestAnnouncements.map((ann) => (
                <Link
                  key={ann.id}
                  href="/announcements"
                  className="block py-3 first:pt-0 last:pb-0 transition hover:text-[#1E5245]"
                >
                  <div className="flex items-center gap-2 text-[11px] text-stone-400">
                    <time className="tabular-nums">
                      {formatShortDate(ann.published_at)}
                    </time>
                    <span>·</span>
                    <span className="text-stone-600">{ann.category}</span>
                    {ann.is_pinned && (
                      <span className="rounded bg-[#1E5245]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#1E5245]">
                        置頂
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-1 text-sm font-bold text-stone-800">
                    {ann.title}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-stone-500">
                    {ann.content}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Latest Improvements */}
          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h2 className="text-sm font-bold text-stone-900">
                近期里內改善進度
              </h2>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E5245] hover:underline"
              >
                查看全部
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {latestProjects.map((proj) => {
                const thumb =
                  proj.after_image_url ||
                  proj.before_image_url ||
                  proj.gallery_urls?.[0];
                return (
                  <Link
                    key={proj.id}
                    href="/projects"
                    className="flex items-center gap-3.5 rounded-xl border border-stone-100 bg-[#F7F6F2]/70 p-3 transition hover:border-stone-300"
                  >
                    {thumb && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={thumb}
                        alt={proj.title}
                        className="h-16 w-20 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="rounded bg-white px-2 py-0.5 font-semibold text-[#1E5245] border border-stone-200">
                          {STATUS_LABEL[proj.status] ?? proj.status}
                        </span>
                        <span className="truncate text-stone-400">
                          {proj.category}
                        </span>
                      </div>
                      <p className="truncate text-sm font-bold text-stone-900">
                        {proj.title}
                      </p>
                      <p className="truncate text-xs text-stone-500">
                        {proj.location}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Chief's Service Philosophy & 11 Key Commitments */}
        <section className="rounded-3xl border border-stone-200/90 bg-white p-5 sm:p-8 space-y-6">
          <div className="border-b border-stone-100 pb-5 space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#1E5245]">
              里長服務理念
            </p>
            <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
              {VILLAGE_INFO.servicePhilosophy}
            </h2>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {VILLAGE_INFO.serviceCommitments.map((item, idx) => (
              <li
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-stone-200/70 bg-[#F7F6F2]/70 p-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1E5245] text-[11px] font-bold tabular-nums text-white">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-600">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </SiteShell>
  );
}
