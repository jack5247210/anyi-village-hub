"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Clock, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import {
  GARBAGE_ROUTE_INFO,
  MAP_CATEGORIES,
  MAP_POINTS,
  type MapCategory,
  type MapPoint,
} from "@/data/mapPoints";

const InteractiveMapClient = dynamic(() => import("./InteractiveMapClient"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] w-full items-center justify-center rounded-2xl border border-stone-200 bg-stone-100 text-sm text-stone-400 sm:h-[440px]">
      載入地圖中…
    </div>
  ),
});

export default function MapSection() {
  const [activeCategory, setActiveCategory] = useState<"all" | MapCategory>(
    "all"
  );
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(
    MAP_POINTS[0]
  );

  const visiblePoints =
    activeCategory === "all"
      ? MAP_POINTS
      : MAP_POINTS.filter((p) => p.categories.includes(activeCategory));

  const handleCategoryChange = (cat: "all" | MapCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === "all"
        ? MAP_POINTS
        : MAP_POINTS.filter((p) => p.categories.includes(cat));
    if (selectedPoint && !nextList.some((p) => p.id === selectedPoint.id)) {
      setSelectedPoint(nextList[0] ?? null);
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <div>
          <p className="text-xs tracking-wider text-stone-400">MAP</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            安宜里生活地圖
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">
            垃圾車每日行駛路線、AED 急救設備、緊急避難點、免費飲水機與免費廁所。
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {MAP_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryChange(cat.key)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs transition ${
                  active
                    ? "border-[#1E5245] bg-[#1E5245] font-medium text-white"
                    : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: active ? "#ffffff" : cat.color }}
                />
                {cat.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Daily Garbage Truck Schedule Banner (shown when garbage route is selected) */}
      {activeCategory === "garbage" && (
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-5 space-y-2.5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold text-stone-900">
              每日垃圾車行駛方向（依地圖編號 1 → 5 依序停靠）
            </p>
            <a
              href={GARBAGE_ROUTE_INFO.liveTrackerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1E5245] underline-offset-4 hover:underline"
            >
              高雄市垃圾車即時 GPS 查詢
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-stone-700">
            <span>一般垃圾與廚餘：{GARBAGE_ROUTE_INFO.generalDays}</span>
            <span>{GARBAGE_ROUTE_INFO.recycleDays}</span>
            <span>
              {GARBAGE_ROUTE_INFO.teamName}：{GARBAGE_ROUTE_INFO.teamPhone}
            </span>
          </div>
          <p className="text-xs text-stone-500">{GARBAGE_ROUTE_INFO.note}</p>
        </div>
      )}

      <div className="space-y-4">
        <InteractiveMapClient
          points={visiblePoints}
          activeCategory={activeCategory}
          selectedId={selectedPoint?.id ?? null}
          onSelect={(pt) => setSelectedPoint(pt)}
        />

        {selectedPoint && (
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <p className="text-xs text-stone-400">
                  {selectedPoint.subLabel}
                </p>
                <h2 className="text-lg font-bold text-stone-900">
                  {selectedPoint.name}
                </h2>
                <div className="space-y-1 text-sm text-stone-600">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                    <span>{selectedPoint.address}</span>
                  </p>
                  {selectedPoint.schedule && (
                    <p className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                      <span>{selectedPoint.schedule}</span>
                    </p>
                  )}
                </div>
                <p className="pt-1 text-sm leading-relaxed text-stone-500">
                  {selectedPoint.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPoint.lat},${selectedPoint.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E5245] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#173f35]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Google Maps 導航
                </a>
                {selectedPoint.phone && (
                  <a
                    href={`tel:${selectedPoint.phone.replace(/[^0-9]/g, "")}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {selectedPoint.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Clean directory list below map */}
      <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
        {visiblePoints.map((pt) => {
          const isSelected = selectedPoint?.id === pt.id;
          return (
            <button
              key={pt.id}
              type="button"
              onClick={() => setSelectedPoint(pt)}
              className={`flex w-full items-center justify-between gap-4 py-3.5 px-2 text-left transition ${
                isSelected ? "bg-stone-100/80" : "hover:bg-stone-100/40"
              }`}
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-stone-900">{pt.name}</p>
                <p className="mt-0.5 truncate text-xs text-stone-500">
                  {pt.schedule ?? pt.address}
                </p>
              </div>
              <span className="shrink-0 text-xs text-stone-400">
                {pt.subLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
