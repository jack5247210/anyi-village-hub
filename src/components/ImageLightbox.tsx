"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  url: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  initialIndex?: number;
  onClose: () => void;
}

export default function ImageLightbox({
  images,
  initialIndex = 0,
  onClose,
}: ImageLightboxProps) {
  const [index, setIndex] = useState(
    Math.max(0, Math.min(initialIndex, images.length - 1))
  );

  const total = images.length;
  const hasMultiple = total > 1;
  const current = images[index];

  const goPrev = () => setIndex((i) => (i - 1 + total) % total);
  const goNext = () => setIndex((i) => (i + 1) % total);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        setIndex((i) => (i - 1 + total) % total);
      } else if (e.key === "ArrowRight" && hasMultiple) {
        setIndex((i) => (i + 1) % total);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [hasMultiple, onClose, total]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-black/90 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="放大檢視照片"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0 text-[16px] font-bold">
          {hasMultiple ? (
            <span>
              第 {index + 1} / {total} 張
              {current.caption ? ` ・ ${current.caption}` : ""}
            </span>
          ) : (
            <span>{current.caption || "照片檢視"}</span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-[8px] border border-white/30 bg-white/15 px-4 text-[16px] font-bold text-white hover:bg-white/25"
          aria-label="關閉照片"
        >
          <X className="h-5 w-5" />
          <span>關閉</span>
        </button>
      </div>

      {/* Main Image Area */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-2 sm:px-16">
        {/* Backdrop click closes */}
        <button
          type="button"
          aria-label="關閉照片背景"
          onClick={onClose}
          className="absolute inset-0 cursor-default"
        />

        {/* Desktop Left Button */}
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="上一張照片"
            className="absolute left-3 z-20 hidden min-h-[56px] min-w-[56px] items-center justify-center rounded-[8px] border border-white/30 bg-black/65 text-white hover:bg-black/85 sm:inline-flex"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
        )}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.url}
          alt={current.caption || `照片 ${index + 1}`}
          className="relative z-10 max-h-[75vh] max-w-full rounded-[8px] object-contain select-none"
        />

        {/* Desktop Right Button */}
        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label="下一張照片"
            className="absolute right-3 z-20 hidden min-h-[56px] min-w-[56px] items-center justify-center rounded-[8px] border border-white/30 bg-black/65 text-white hover:bg-black/85 sm:inline-flex"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        )}
      </div>

      {/* Bottom Controls (especially friendly on mobile) */}
      {hasMultiple && (
        <div className="flex items-center justify-center gap-4 px-4 pb-6 pt-2">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex min-h-[48px] flex-1 max-w-[180px] items-center justify-center gap-1 rounded-[8px] border border-white/30 bg-white/15 px-4 text-[16px] font-bold text-white hover:bg-white/25"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>上一張</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex min-h-[48px] flex-1 max-w-[180px] items-center justify-center gap-1 rounded-[8px] border border-white/30 bg-white/15 px-4 text-[16px] font-bold text-white hover:bg-white/25"
          >
            <span>下一張</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
