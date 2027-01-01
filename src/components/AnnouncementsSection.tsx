"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Maximize2 } from "lucide-react";
import type { Announcement } from "@/lib/types";
import ImageLightbox, { type LightboxImage } from "./ImageLightbox";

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
}: {
  announcements: Announcement[];
  isLive?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(
    announcements[0]?.id ?? null
  );
  const [lightbox, setLightbox] = useState<{
    images: LightboxImage[];
    initialIndex: number;
  } | null>(null);

  // Pinned announcements always first
  const sorted = [...announcements].sort(
    (a, b) => Number(b.is_pinned) - Number(a.is_pinned)
  );

  return (
    <div className="space-y-6 text-left">
      <header className="border-b border-[var(--color-border)] pb-4">
        <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
          最新公告
        </h1>
        <p className="mt-2 text-[16px] text-[var(--color-text-muted)]">
          點選任一公告即可展開查看完整內容與照片。
        </p>
      </header>

      {sorted.length === 0 ? (
        <p className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-[18px] text-[var(--color-text-muted)]">
          目前沒有公告資料。
        </p>
      ) : (
        <div className="space-y-4">
          {sorted.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className={`overflow-hidden rounded-[8px] border ${
                  item.is_pinned
                    ? "border-[#D49B27] bg-[var(--color-pinned-bg)]"
                    : "border-[var(--color-border)] bg-[var(--color-card)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-6"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-[15px]">
                      {item.is_pinned && (
                        <span className="rounded-[8px] bg-[var(--color-text)] px-2 py-0.5 font-bold text-white">
                          置頂
                        </span>
                      )}
                      <time className="font-medium text-[var(--color-text)]">
                        {formatDate(item.published_at)}
                      </time>
                      <span className="text-[var(--color-text-muted)]">·</span>
                      <span className="font-medium text-[var(--color-text)]">
                        {item.category}
                      </span>
                    </div>

                    <h2 className="text-[20px] font-bold leading-snug text-[var(--color-text)]">
                      {item.title}
                    </h2>

                    {!isOpen && (
                      <p className="line-clamp-2 text-[18px] leading-[1.7] text-[var(--color-text)] opacity-85">
                        {item.content}
                      </p>
                    )}
                  </div>

                  <span className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-[8px] border border-black/15 bg-[var(--color-card)]/90 text-[var(--color-text)]">
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-black/10 bg-[var(--color-card)] p-4 sm:p-6">
                    <p className="whitespace-pre-line text-[18px] leading-[1.7] text-[var(--color-text)]">
                      {item.content}
                    </p>

                    {item.image_url && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            images: [
                              { url: item.image_url!, caption: item.title },
                            ],
                            initialIndex: 0,
                          })
                        }
                        className="group relative block aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] text-left"
                        aria-label={`放大檢視「${item.title}」照片`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--color-text)]/85 px-3 py-1.5 text-[15px] font-bold text-white group-hover:bg-[var(--color-primary)]">
                          <Maximize2 className="h-4 w-4" />
                          <span>點圖放大</span>
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          initialIndex={lightbox.initialIndex}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
