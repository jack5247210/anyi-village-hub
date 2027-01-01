"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  title: string;
}

export default function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  };

  return (
    <div className="space-y-2">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-text)] select-none touch-none cursor-ew-resize"
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={(e) => {
          draggingRef.current = false;
          e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        role="slider"
        aria-label={`${title} 完工前後對比滑桿`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 5));
          if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 5));
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterUrl}
          alt={`${title} 改善後`}
          draggable={false}
          className="h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeUrl}
            alt={`${title} 改善前`}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute left-2 top-2 rounded-[8px] bg-[var(--color-text)]/85 px-2.5 py-1 text-[15px] font-bold text-white">
          改善前
        </span>
        <span className="pointer-events-none absolute right-2 top-2 rounded-[8px] bg-[var(--color-done)] px-2.5 py-1 text-[15px] font-bold text-white">
          改善後
        </span>

        <div
          className="pointer-events-none absolute bottom-0 top-0 w-[2px] bg-white"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-white text-[var(--color-primary)]">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>
      <p className="text-[15px] text-[var(--color-text-muted)]">
        左右拖曳中間按鈕，可對比完工前後變化。
      </p>
    </div>
  );
}
