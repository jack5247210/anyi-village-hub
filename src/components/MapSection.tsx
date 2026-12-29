"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Clock, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import {
  GARBAGE_ROUTE_INFO,
  GARBAGE_TRIPS,
  MAP_CATEGORIES,
  MAP_POINTS,
  SHELTER_SOURCE_INFO,
  type GarbageTripId,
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
  const [activeTrip, setActiveTrip] = useState<GarbageTripId>(2);
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(
    MAP_POINTS.find((p) => p.showInAll) ?? MAP_POINTS[0]
  );

  const visiblePoints =
    activeCategory === "all"
      ? MAP_POINTS.filter((p) => p.showInAll)
      : activeCategory === "garbage"
      ? MAP_POINTS.filter(
          (p) => p.categories.includes("garbage") && p.garbageTrip === activeTrip
        )
      : MAP_POINTS.filter((p) => p.categories.includes(activeCategory));

  const handleCategoryChange = (cat: "all" | MapCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === "all"
        ? MAP_POINTS.filter((p) => p.showInAll)
        : cat === "garbage"
        ? MAP_POINTS.filter(
            (p) =>
              p.categories.includes("garbage") && p.garbageTrip === activeTrip
          )
        : MAP_POINTS.filter((p) => p.categories.includes(cat));
    if (selectedPoint && !nextList.some((p) => p.id === selectedPoint.id)) {
      setSelectedPoint(nextList[0] ?? null);
    }
  };

  const handleTripChange = (tripId: GarbageTripId) => {
    setActiveTrip(tripId);
    const nextList = MAP_POINTS.filter(
      (p) => p.categories.includes("garbage") && p.garbageTrip === tripId
    );
    setSelectedPoint(nextList[0] ?? null);
  };

  const currentTripMeta =
    GARBAGE_TRIPS.find((t) => t.id === activeTrip) ?? GARBAGE_TRIPS[1];

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <div>
          <p className="text-xs tracking-wider text-stone-400">MAP</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            安宜里生活地圖
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">
            垃圾車官方清運路線（3 車次共 33 站）、AED 急救設備、緊急避難點、免費飲水機、免費廁所與
            YouBike。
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

      {/* Official Air-Raid & Disaster Shelter Source Banner */}
      {activeCategory === "shelter" && (
        <div className="rounded-2xl border border-orange-200/80 bg-orange-50/50 p-5 space-y-3.5 text-sm">
          <div className="space-y-1">
            <p className="font-bold text-stone-900">
              安宜里緊急避難資訊（防空避難室 5 處・防災收容處所 2 處）
            </p>
            <p className="text-xs leading-relaxed text-stone-600">
              {SHELTER_SOURCE_INFO.note}
            </p>
          </div>

          {/* Evacuation guidelines from Kaohsiung Prevention Card */}
          <div className="grid gap-2 sm:grid-cols-3">
            {SHELTER_SOURCE_INFO.guides.map((g) => (
              <div
                key={g.type}
                className="rounded-xl border border-orange-200/70 bg-white/80 px-3 py-2 text-xs"
              >
                <span className="font-bold text-orange-800">{g.type}：</span>
                <span className="text-stone-700">{g.rule}</span>
              </div>
            ))}
          </div>

          {/* Emergency centers + official source links */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-orange-200/60 pt-3 text-xs">
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-stone-700">
              {SHELTER_SOURCE_INFO.emergencyCenters.slice(0, 2).map((c) => (
                <a
                  key={c.phone}
                  href={`tel:${c.phone.replace(/[^0-9]/g, "")}`}
                  className="font-medium underline-offset-4 hover:text-[#1E5245] hover:underline"
                >
                  {c.name}：{c.phone}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SHELTER_SOURCE_INFO.npaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1E5245] underline-offset-4 hover:underline"
              >
                {SHELTER_SOURCE_INFO.npaTitle}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SHELTER_SOURCE_INFO.kcgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1E5245] underline-offset-4 hover:underline"
              >
                {SHELTER_SOURCE_INFO.kcgTitle}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Official Garbage Truck Trip Switcher & Schedule */}
      {activeCategory === "garbage" && (
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-5 space-y-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold text-amber-800">
                {GARBAGE_ROUTE_INFO.dataSource}
              </p>
              <p className="mt-0.5 font-bold text-stone-900">
                安宜里每日垃圾車清運路線（共 3 個車次・33 個停靠點）
              </p>
            </div>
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

          {/* Trip selector buttons */}
          <div className="grid gap-2 sm:grid-cols-3">
            {GARBAGE_TRIPS.map((trip) => {
              const selected = trip.id === activeTrip;
              return (
                <button
                  key={trip.id}
                  type="button"
                  onClick={() => handleTripChange(trip.id)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                    selected
                      ? "border-amber-600 bg-white shadow-xs"
                      : "border-amber-200/70 bg-white/50 hover:bg-white"
                  }`}
                >
                  <p className="text-xs font-bold text-stone-900">
                    {trip.label}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-amber-700">
                    {trip.timeRange} ・ {trip.count} 站
                  </p>
                </button>
              );
            })}
          </div>

          <div className="space-y-1 text-xs text-stone-700">
            <p>
              <span className="font-semibold text-stone-900">本車次路線：</span>
              {currentTripMeta.summary}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-stone-600">
              <span>一般垃圾與廚餘：{GARBAGE_ROUTE_INFO.generalDays}</span>
              <span>{GARBAGE_ROUTE_INFO.recycleDays}</span>
              <span>
                {GARBAGE_ROUTE_INFO.teamName}：{GARBAGE_ROUTE_INFO.teamPhone}
              </span>
            </div>
            <p className="pt-1 text-[11px] text-stone-500">
              {GARBAGE_ROUTE_INFO.note}
            </p>
          </div>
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
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                    selectedPoint.address
                  )}`}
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

      {/* Detailed Air-Raid Shelter Guide & Official Emergency Organization Contacts */}
      {activeCategory === "shelter" && (
        <div className="space-y-6 pt-2">
          {/* 1. Air-Raid Action Guide */}
          <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-orange-800">
                  防空警報響起・若無法及時進入地下室
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-stone-900">
                  防空避難行動指引
                </h2>
              </div>
              <a
                href={SHELTER_SOURCE_INFO.npaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1E5245] hover:underline"
              >
                來源：{SHELTER_SOURCE_INFO.npaTitle}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
              <div className="space-y-4">
                <div className="space-y-3">
                  {SHELTER_SOURCE_INFO.airRaidSituations.map((s) => (
                    <div
                      key={s.place}
                      className="rounded-xl border border-stone-200/80 bg-[#F7F6F2] p-3.5"
                    >
                      <p className="text-sm font-bold text-stone-900">
                        {s.place}
                      </p>
                      <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-stone-600 list-disc pl-4">
                        {s.items.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-orange-200/70 bg-orange-50/40 p-3.5">
                    <p className="text-xs font-bold text-orange-900">
                      避難位置 4 原則
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-stone-700">
                      {SHELTER_SOURCE_INFO.airRaidPrinciples.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-orange-200/70 bg-orange-50/40 p-3.5">
                    <p className="text-xs font-bold text-orange-900">
                      防護姿勢 4 步驟
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-stone-700">
                      {SHELTER_SOURCE_INFO.airRaidPosture.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Official infographic poster */}
              <div className="overflow-hidden rounded-xl border border-stone-200 bg-[#FAF3E0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SHELTER_SOURCE_INFO.airRaidGuidePoster}
                  alt="防空避難行動指引圖卡"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </section>

          {/* 2. Kaohsiung Village Disaster Prevention Card - Emergency Contacts */}
          <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#1E5245]">
                  安宜里里民防災卡
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-stone-900">
                  緊急聯絡組織資訊
                </h2>
              </div>
              <a
                href={SHELTER_SOURCE_INFO.kcgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1E5245] hover:underline"
              >
                來源：{SHELTER_SOURCE_INFO.kcgTitle}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {SHELTER_SOURCE_INFO.emergencyCenters.map((org) => (
                <a
                  key={`${org.name}-${org.phone}`}
                  href={`tel:${org.phone.replace(/[^0-9]/g, "")}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-200/80 bg-[#F7F6F2]/70 px-4 py-3 transition hover:border-[#1E5245] hover:bg-white"
                >
                  <span className="text-sm font-medium text-stone-800">
                    {org.name}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-[#1E5245]">
                    <Phone className="h-3.5 w-3.5" />
                    {org.phone}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
