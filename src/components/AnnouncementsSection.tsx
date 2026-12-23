import type { Announcement } from "@/lib/types";

function formatDate(iso: string): string {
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

export default function AnnouncementsSection({
  announcements,
  isLive,
}: {
  announcements: Announcement[];
  isLive: boolean;
}) {
  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs tracking-wider text-stone-400">ANNOUNCEMENTS</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            最新公告
          </h1>
        </div>
        <p className="text-xs text-stone-400">
          {isLive ? "與里長 LINE 即時同步" : "目前顯示預設資料"}
        </p>
      </header>

      <div className="divide-y divide-stone-200 border-b border-stone-200">
        {announcements.map((item) => (
          <article key={item.id} className="py-7 first:pt-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-400">
              <time>{formatDate(item.published_at)}</time>
              <span>·</span>
              <span className="text-stone-600">{item.category}</span>
              {item.is_pinned && (
                <>
                  <span>·</span>
                  <span className="font-semibold text-[#1E5245]">置頂</span>
                </>
              )}
            </div>

            <h2 className="mt-2.5 text-lg font-bold text-stone-900">
              {item.title}
            </h2>

            <p className="mt-2.5 max-w-2xl whitespace-pre-line text-sm leading-7 text-stone-600">
              {item.content}
            </p>

            {item.image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image_url}
                alt={item.title}
                className="mt-4 max-h-[440px] w-auto max-w-full rounded-xl border border-stone-200 bg-stone-100 object-contain"
              />
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
