"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
} from "lucide-react";
import {
  TAIPOWER_RECORDS,
  TAIPOWER_SOURCE,
  type TaipowerRecord,
} from "@/data/taipower";
import ImageLightbox, { type LightboxImage } from "./ImageLightbox";

function RecordCard({
  record,
  onOpenLightbox,
}: {
  record: TaipowerRecord;
  onOpenLightbox: (images: LightboxImage[], initialIndex: number) => void;
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const total = record.images.length;
  const safeIdx = Math.min(imgIdx, total - 1);
  const current = record.images[safeIdx];

  return (
    <section className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)]">
      {/* Header */}
      <div className="space-y-2 border-b border-[var(--color-border)] bg-[var(--color-bg)]/60 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] px-2.5 py-0.5 text-[15px] font-bold text-[var(--color-primary)]">
            {record.programType}
          </span>
          {total > 1 && (
            <span className="text-[15px] text-[var(--color-text-muted)]">
              共 {total} 張明細表
            </span>
          )}
        </div>
        <h2 className="text-[22px] font-bold leading-snug text-[var(--color-text)]">
          {record.yearTitle}
        </h2>
        <p className="text-[16px] leading-snug text-[var(--color-text-muted)]">
          {record.documentTitle}
        </p>
      </div>

      {/* Official Document Image Viewer (Click to Zoom + Prev/Next if multi-page) */}
      <div className="space-y-4 p-4 sm:p-6">
        {current && (
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-white">
              <button
                type="button"
                onClick={() => onOpenLightbox(record.images, safeIdx)}
                className="group block w-full cursor-zoom-in text-left"
                aria-label={`放大檢視「${current.caption}」`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.url}
                  alt={current.caption}
                  loading="lazy"
                  className="mx-auto max-h-[620px] w-full object-contain"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--color-text)]/85 px-3 py-1.5 text-[15px] font-bold text-white group-hover:bg-[var(--color-primary)]">
                  <Maximize2 className="h-4 w-4" />
                  <span>點圖放大</span>
                </span>
              </button>

              {total > 1 && (
                <>
                  <span className="pointer-events-none absolute left-2 top-2 rounded-[8px] bg-[var(--color-text)]/85 px-2.5 py-1 text-[15px] font-bold text-white">
                    第 {safeIdx + 1} / {total} 張
                  </span>
                  <button
                    type="button"
                    onClick={() => setImgIdx((safeIdx - 1 + total) % total)}
                    aria-label="上一張明細表"
                    className="absolute left-2 top-1/2 inline-flex min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-[8px] bg-[var(--color-text)]/80 text-white hover:bg-[var(--color-primary)]"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setImgIdx((safeIdx + 1) % total)}
                    aria-label="下一張明細表"
                    className="absolute right-2 top-1/2 inline-flex min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-[8px] bg-[var(--color-text)]/80 text-white hover:bg-[var(--color-primary)]"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {current.excerptNote && (
              <p className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[15px] text-[var(--color-text-muted)]">
                {current.excerptNote}
              </p>
            )}

            {total > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[15px] text-[var(--color-text-muted)]">
                  目前顯示：{current.caption}
                </p>
                <div className="flex gap-2">
                  {record.images.map((img, i) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setImgIdx(i)}
                      className={`min-h-[48px] rounded-[8px] border px-3 text-[15px] font-bold ${
                        i === safeIdx
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                          : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                      }`}
                    >
                      第 {i + 1} 張
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Download Original File(s) */}
        <div className="flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-4">
          {record.files.map((file) => (
            <a
              key={file.href}
              href={file.href}
              download={file.downloadName}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border border-[var(--color-primary)] bg-[var(--color-card)] px-4 py-2 text-[16px] font-bold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>{file.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function TaipowerSection() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const [lightbox, setLightbox] = useState<{
    images: LightboxImage[];
    initialIndex: number;
  } | null>(null);

  const visibleRecords =
    selectedId === "all"
      ? TAIPOWER_RECORDS
      : TAIPOWER_RECORDS.filter((r) => r.id === selectedId);

  return (
    <div className="space-y-6 text-left">
      <header className="space-y-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
            台電協助金支用明細
          </h1>
          <p className="mt-2 text-[16px] text-[var(--color-text-muted)]">
            依年度（民國 99 年至 114 年）提供高雄市三民區公所公開之原始表單圖片與原檔下載，點選圖片可放大檢視。
          </p>
        </div>

        {/* Official Source Attribution */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-[16px]">
          <p className="text-[var(--color-text)]">
            <span className="font-bold">檔案來源：</span>
            {TAIPOWER_SOURCE.name}
          </p>
          <a
            href={TAIPOWER_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-1.5 font-bold text-[var(--color-primary)] underline underline-offset-4"
          >
            <span>前往區公所網站查證</span>
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>
        </div>

        {/* Year Filter Buttons (>= 48px height, newest to oldest) */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedId("all")}
            className={`min-h-[48px] rounded-[8px] border px-4 text-[16px] font-bold ${
              selectedId === "all"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
            }`}
          >
            全部年度（{TAIPOWER_RECORDS.length}）
          </button>

          {TAIPOWER_RECORDS.map((rec) => {
            const active = selectedId === rec.id;
            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => setSelectedId(rec.id)}
                className={`min-h-[48px] rounded-[8px] border px-4 text-[16px] font-bold tabular-nums ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                }`}
              >
                {rec.filterLabel}
              </button>
            );
          })}
        </div>
      </header>

      {/* Year Cards */}
      <div className="space-y-6">
        {visibleRecords.map((record) => (
          <RecordCard
            key={record.id}
            record={record}
            onOpenLightbox={(images, initialIndex) =>
              setLightbox({ images, initialIndex })
            }
          />
        ))}
      </div>

      {/* Bottom Source Reminder */}
      <footer className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-[15px] text-[var(--color-text-muted)]">
        以上所有台電促協金與輸變電協助金明細原檔均取自{" "}
        <a
          href={TAIPOWER_SOURCE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[var(--color-primary)] underline underline-offset-4"
        >
          {TAIPOWER_SOURCE.name}
        </a>
        ，本站直接呈現原檔圖片並提供原始 PDF／ODS 檔案下載。
      </footer>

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
