import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckSquare,
  FileText,
  MapPin,
  Megaphone,
  Navigation,
  Phone,
  PhoneCall,
  ReceiptText,
  Smartphone,
} from "lucide-react";
import ServicePhilosophyCard from "@/components/ServicePhilosophyCard";
import SiteShell from "@/components/SiteShell";
import { VILLAGE_INFO } from "@/data/village";
import { fetchAnnouncements, fetchProjects } from "@/lib/supabase";
import type { ProjectStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("zh-TW", {
      timeZone: "Asia/Taipei",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

const STATUS_STYLE: Record<ProjectStatus, { label: string; className: string }> =
  {
    completed: {
      label: "已完成",
      className: "bg-[#E6F4EC] text-[var(--color-done)] border-[#B7DFC8]",
    },
    in_progress: {
      label: "處理中",
      className:
        "bg-[var(--color-progress-bg)] text-[var(--color-progress-text)] border-[#E9D196]",
    },
    received: {
      label: "已收到",
      className:
        "bg-[var(--color-received-bg)] text-[var(--color-received-text)] border-[#C9D4DF]",
    },
  };

const QUICK_SERVICES = [
  {
    href: "/announcements",
    label: "最新公告",
    description: "查看里內重要通知",
    Icon: Megaphone,
  },
  {
    href: "/projects",
    label: "里內改善",
    description: "修繕會勘與進度",
    Icon: CheckSquare,
  },
  {
    href: "/map",
    label: "生活地圖",
    description: "垃圾車、避難點、飲水機",
    Icon: MapPin,
  },
  {
    href: "/faq",
    label: "補助查詢",
    description: "116 年補助標準與文件",
    Icon: FileText,
  },
  {
    href: "/calendar",
    label: "農民曆與課程",
    description: "放假、拜拜與據點課程",
    Icon: CalendarDays,
  },
  {
    href: "/info",
    label: "常用專線",
    description: "110、119、1999 與電話",
    Icon: PhoneCall,
  },
] as const;

export default async function HomePage() {
  const [announcementsRes, projectsRes] = await Promise.all([
    fetchAnnouncements(),
    fetchProjects(),
  ]);

  const pinnedAnnouncement =
    announcementsRes.items.find((a) => a.is_pinned) ??
    announcementsRes.items[0] ??
    null;

  const latestThreeAnnouncements = announcementsRes.items.slice(0, 3);
  const latestThreeProjects = projectsRes.items.slice(0, 3);

  return (
    <SiteShell>
      <div className="space-y-10 text-left">
        {/* 2. Pinned Announcement (1 item, #F2B63D background with dark text) */}
        {pinnedAnnouncement && (
          <Link
            href="/announcements"
            className="block rounded-[8px] border border-[#D49B27] bg-[var(--color-pinned-bg)] p-4 text-[var(--color-text)] hover:opacity-95 sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-[15px] font-bold">
              <span className="rounded-[8px] bg-[var(--color-text)] px-2 py-0.5 text-white">
                置頂公告
              </span>
              <span>{formatShortDate(pinnedAnnouncement.published_at)}</span>
              <span>·</span>
              <span>{pinnedAnnouncement.category}</span>
            </div>
            <h1 className="mt-2 text-[22px] font-bold leading-snug sm:text-[24px]">
              {pinnedAnnouncement.title}
            </h1>
            <p className="mt-2 line-clamp-2 text-[18px] leading-[1.7]">
              {pinnedAnnouncement.content}
            </p>
          </Link>
        )}

        {/* 3. Two Big Contact Buttons + Address / Hours / Navigation */}
        <section className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={`tel:${VILLAGE_INFO.officePhone.replace(/[^0-9]/g, "")}`}
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 py-3 text-[18px] font-bold text-white hover:opacity-90"
            >
              <Phone className="h-5 w-5 shrink-0" />
              <span>里辦公室 {VILLAGE_INFO.officePhone}</span>
            </a>

            <a
              href={`tel:${VILLAGE_INFO.chiefMobile.replace(/[^0-9]/g, "")}`}
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-done)] px-4 py-3 text-[18px] font-bold text-white hover:opacity-90"
            >
              <Smartphone className="h-5 w-5 shrink-0" />
              <span>里長手機 {VILLAGE_INFO.chiefMobile}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-4 text-[16px] text-[var(--color-text-muted)]">
            <p>
              {VILLAGE_INFO.officeAddress} ・ {VILLAGE_INFO.serviceHours}
            </p>
            <a
              href={VILLAGE_INFO.officeMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 font-bold text-[var(--color-primary)] underline underline-offset-4"
            >
              <Navigation className="h-4 w-4 shrink-0" />
              <span>地圖導航</span>
            </a>
          </div>
        </section>

        {/* 4. Six Quick Services (Mobile 2 cols, Desktop 3 cols, consistent icons) */}
        <section className="space-y-4">
          <h2 className="text-[24px] font-bold text-[var(--color-text)]">
            常用服務
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {QUICK_SERVICES.map(({ href, label, description, Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-[120px] flex-col justify-between gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 hover:border-[var(--color-primary)]"
              >
                <Icon className="h-6 w-6 text-[var(--color-primary)]" />
                <div className="space-y-1">
                  <h3 className="text-[20px] font-bold leading-snug text-[var(--color-text)]">
                    {label}
                  </h3>
                  <p className="text-[15px] leading-snug text-[var(--color-text-muted)]">
                    {description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <Link
            href="/taipower"
            className="flex min-h-[72px] items-center justify-between gap-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 hover:border-[var(--color-primary)]"
          >
            <div className="flex items-center gap-3">
              <ReceiptText className="h-6 w-6 shrink-0 text-[var(--color-primary)]" />
              <div>
                <h3 className="text-[20px] font-bold leading-snug text-[var(--color-text)]">
                  台電協助金支用明細
                </h3>
                <p className="text-[15px] leading-snug text-[var(--color-text-muted)]">
                  公開歷年台電促協金與輸變電協助金支用一覽（民國 99–114 年）
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
          </Link>
        </section>

        {/* 5. Latest Announcements (3 items) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[24px] font-bold text-[var(--color-text)]">
              最新公告
            </h2>
            <Link
              href="/announcements"
              className="inline-flex min-h-[48px] items-center gap-1 text-[16px] font-bold text-[var(--color-primary)] underline underline-offset-4"
            >
              <span>全部公告</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {latestThreeAnnouncements.map((ann) => (
              <Link
                key={ann.id}
                href="/announcements"
                className="flex flex-col justify-between gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 hover:border-[var(--color-primary)]"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-[15px] text-[var(--color-text-muted)]">
                    <time>{formatShortDate(ann.published_at)}</time>
                    <span>·</span>
                    <span>{ann.category}</span>
                  </div>
                  <h3 className="text-[20px] font-bold leading-snug text-[var(--color-text)]">
                    {ann.title}
                  </h3>
                  <p className="line-clamp-2 text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
                    {ann.content}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Improvement Progress (3 items) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[24px] font-bold text-[var(--color-text)]">
              里內改善進度
            </h2>
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center gap-1 text-[16px] font-bold text-[var(--color-primary)] underline underline-offset-4"
            >
              <span>查看全部</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {latestThreeProjects.map((proj) => {
              const status = STATUS_STYLE[proj.status] ?? STATUS_STYLE.received;
              const thumb =
                proj.after_image_url ||
                proj.before_image_url ||
                proj.gallery_urls?.[0] ||
                null;
              return (
                <Link
                  key={proj.id}
                  href="/projects"
                  className="flex flex-col overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[var(--color-primary)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg)]">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={thumb}
                        alt={proj.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[15px] text-[var(--color-text-muted)]">
                        尚無現場照片
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                    <div className="space-y-2">
                      <span
                        className={`inline-block rounded-[8px] border px-2 py-0.5 text-[15px] font-bold ${status.className}`}
                      >
                        {status.label}
                      </span>
                      <h3 className="text-[20px] font-bold leading-snug text-[var(--color-text)]">
                        {proj.title}
                      </h3>
                      <p className="text-[15px] text-[var(--color-text-muted)]">
                        {proj.location}
                      </p>
                    </div>
                    <p className="text-[15px] text-[var(--color-text-muted)]">
                      {proj.completed_date
                        ? `完工：${proj.completed_date}`
                        : `立案：${proj.reported_date}`}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 7. Chief Intro & Service Philosophy (Expandable 4-group layout) */}
        <ServicePhilosophyCard />
      </div>
    </SiteShell>
  );
}
