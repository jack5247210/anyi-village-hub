"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Search,
} from "lucide-react";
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
    <div className="flex h-[360px] w-full items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] text-[16px] text-[var(--color-text-muted)] sm:h-[420px]">
      載入地圖中…
    </div>
  ),
});

const SINGLE_CATEGORIES = MAP_CATEGORIES.filter((c) => c.key !== "all") as {
  key: MapCategory;
  label: string;
  color: string;
}[];

export default function MapSection() {
  // Default to ONE category only (垃圾車路線), never open all at once
  const [activeCategory, setActiveCategory] = useState<MapCategory>("garbage");
  const [activeTrip, setActiveTrip] = useState<GarbageTripId>(2);
  const [openTripId, setOpenTripId] = useState<GarbageTripId | null>(2);
  const [streetQuery, setStreetQuery] = useState("");
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(
    MAP_POINTS.find(
      (p) => p.categories.includes("garbage") && p.garbageTrip === 2
    ) ?? MAP_POINTS[0]
  );

  const normalizedQuery = streetQuery.trim();

  const visiblePoints = useMemo(() => {
    if (activeCategory === "garbage") {
      const allGarbage = MAP_POINTS.filter((p) =>
        p.categories.includes("garbage")
      );
      if (normalizedQuery) {
        return allGarbage.filter(
          (p) =>
            p.name.includes(normalizedQuery) ||
            p.address.includes(normalizedQuery)
        );
      }
      return allGarbage.filter((p) => p.garbageTrip === activeTrip);
    }
    return MAP_POINTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory, activeTrip, normalizedQuery]);

  const handleCategoryChange = (cat: MapCategory) => {
    setActiveCategory(cat);
    setStreetQuery("");
    const nextList =
      cat === "garbage"
        ? MAP_POINTS.filter(
            (p) =>
              p.categories.includes("garbage") && p.garbageTrip === activeTrip
          )
        : MAP_POINTS.filter((p) => p.categories.includes(cat));
    setSelectedPoint(nextList[0] ?? null);
  };

  const handleToggleTrip = (tripId: GarbageTripId) => {
    setActiveTrip(tripId);
    setOpenTripId((prev) => (prev === tripId ? null : tripId));
    const first = MAP_POINTS.find(
      (p) => p.categories.includes("garbage") && p.garbageTrip === tripId
    );
    if (first) setSelectedPoint(first);
  };

  return (
    <div className="space-y-6 text-left">
      <header className="space-y-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
            生活地圖
          </h1>
          <p className="mt-2 text-[16px] text-[var(--color-text-muted)]">
            先選擇下方一種分類查看位置，點選站點後可直接開啟 Google Maps 導航。
          </p>
        </div>

        {/* Category Buttons (>= 48px height, single-category mode) */}
        <div className="flex flex-wrap gap-2">
          {SINGLE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryChange(cat.key)}
                className={`min-h-[48px] rounded-[8px] border px-4 text-[16px] font-bold ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Emergency Shelter Banner */}
      {activeCategory === "shelter" && (
        <div className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6">
          <div className="space-y-2">
            <h2 className="text-[20px] font-bold text-[var(--color-text)]">
              安宜里緊急避難資訊（防空避難室 5 處・防災收容處所 2 處）
            </h2>
            <p className="text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
              {SHELTER_SOURCE_INFO.note}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {SHELTER_SOURCE_INFO.guides.map((g) => (
              <div
                key={g.type}
                className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-[15px]"
              >
                <span className="font-bold text-[var(--color-emergency)]">
                  {g.type}：
                </span>
                <span className="text-[var(--color-text)]">{g.rule}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 border-t border-[var(--color-border)] pt-4 text-[15px]">
            <a
              href={SHELTER_SOURCE_INFO.npaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1 font-bold text-[var(--color-primary)] underline underline-offset-4"
            >
              <span>來源：{SHELTER_SOURCE_INFO.npaTitle}</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
            <a
              href={SHELTER_SOURCE_INFO.kcgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1 font-bold text-[var(--color-primary)] underline underline-offset-4"
            >
              <span>來源：{SHELTER_SOURCE_INFO.kcgTitle}</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      )}

      {/* Garbage Truck Search + Info */}
      {activeCategory === "garbage" && (
        <div className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6">
          <div className="space-y-2">
            <h2 className="text-[20px] font-bold text-[var(--color-text)]">
              安宜里垃圾車路線（共 3 個車次・33 站）
            </h2>
            <p className="text-[16px] text-[var(--color-text)]">
              一般垃圾與廚餘：{GARBAGE_ROUTE_INFO.generalDays}
            </p>
            <p className="text-[16px] text-[var(--color-text-muted)]">
              {GARBAGE_ROUTE_INFO.recycleDays} ｜ {GARBAGE_ROUTE_INFO.teamName}{" "}
              <a
                href={`tel:${GARBAGE_ROUTE_INFO.teamPhone.replace(/[^0-9]/g, "")}`}
                className="font-bold text-[var(--color-primary)] underline underline-offset-4"
              >
                {GARBAGE_ROUTE_INFO.teamPhone}
              </a>
            </p>
          </div>

          {/* Street Name Search Box */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              type="search"
              value={streetQuery}
              onChange={(e) => setStreetQuery(e.target.value)}
              placeholder="輸入路名搜尋，例如：興安街、漢口街、綏遠二街、自立一路"
              aria-label="搜尋垃圾車停靠路名"
              className="min-h-[48px] w-full rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] pl-11 pr-4 text-[16px] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-card)]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[15px] text-[var(--color-text-muted)]">
            <span>來源：{GARBAGE_ROUTE_INFO.dataSource}</span>
            <a
              href={GARBAGE_ROUTE_INFO.liveTrackerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1 font-bold text-[var(--color-primary)] underline underline-offset-4"
            >
              <span>高雄市垃圾車即時 GPS 查詢</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      )}

      {/* Map + Active Point Info Card */}
      <div className="space-y-4">
        <InteractiveMapClient
          points={visiblePoints}
          activeCategory={activeCategory}
          selectedId={selectedPoint?.id ?? null}
          onSelect={(pt) => setSelectedPoint(pt)}
        />

        {selectedPoint && (
          <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-[15px] font-bold text-[var(--color-primary)]">
                {selectedPoint.subLabel}
              </p>
              <h2 className="text-[20px] font-bold text-[var(--color-text)]">
                {selectedPoint.name}
              </h2>
              <p className="flex items-start gap-2 text-[16px] text-[var(--color-text)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <span>{selectedPoint.address}</span>
              </p>
              {selectedPoint.schedule && (
                <p className="flex items-start gap-2 text-[16px] text-[var(--color-text-muted)]">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <span>{selectedPoint.schedule}</span>
                </p>
              )}
              <p className="text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
                {selectedPoint.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  selectedPoint.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 text-[16px] font-bold text-white hover:opacity-90"
              >
                <Navigation className="h-4 w-4 shrink-0" />
                <span>Google Maps 導航</span>
              </a>
              {selectedPoint.phone && (
                <a
                  href={`tel:${selectedPoint.phone.replace(/[^0-9]/g, "")}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] border border-[var(--color-primary)] bg-[var(--color-card)] px-4 text-[16px] font-bold text-[var(--color-primary)] hover:bg-[var(--color-bg)]"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>撥打 {selectedPoint.phone}</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Point List: Collapsible by Trip for Garbage, Flat List for Others */}
      {activeCategory === "garbage" ? (
        <div className="space-y-4">
          {GARBAGE_TRIPS.map((trip) => {
            const tripStops = MAP_POINTS.filter(
              (p) =>
                p.categories.includes("garbage") &&
                p.garbageTrip === trip.id &&
                (!normalizedQuery ||
                  p.name.includes(normalizedQuery) ||
                  p.address.includes(normalizedQuery))
            );

            if (normalizedQuery && tripStops.length === 0) return null;
            const isOpen = normalizedQuery ? true : openTripId === trip.id;

            return (
              <div
                key={trip.id}
                className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)]"
              >
                <button
                  type="button"
                  onClick={() => handleToggleTrip(trip.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 p-4 text-left hover:bg-[var(--color-bg)]"
                >
                  <div className="space-y-1">
                    <p className="text-[20px] font-bold text-[var(--color-text)]">
                      {trip.label}（{trip.timeRange}）
                    </p>
                    <p className="text-[15px] text-[var(--color-text-muted)]">
                      共 {tripStops.length} 站 ・ {trip.summary}
                    </p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[var(--color-text-muted)]" />
                  )}
                </button>

                {isOpen && (
                  <div className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
                    {tripStops.map((pt) => {
                      const isSelected = selectedPoint?.id === pt.id;
                      return (
                        <button
                          key={pt.id}
                          type="button"
                          onClick={() => {
                            setActiveTrip(trip.id);
                            setSelectedPoint(pt);
                          }}
                          className={`flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-3 text-left ${
                            isSelected
                              ? "bg-[var(--color-received-bg)] font-bold"
                              : "hover:bg-[var(--color-bg)]"
                          }`}
                        >
                          <span className="text-[18px] text-[var(--color-text)]">
                            {pt.name}
                          </span>
                          <span className="shrink-0 text-[15px] font-bold text-[var(--color-primary)]">
                            {pt.routeTime}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {normalizedQuery && visiblePoints.length === 0 && (
            <p className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-[18px] text-[var(--color-text-muted)]">
              找不到包含「{normalizedQuery}」的清運點，請試試輸入路名（如：興安街、綏遠二街、漢口街）。
            </p>
          )}
        </div>
      ) : (
        <div className="divide-y divide-[var(--color-border)] overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)]">
          {visiblePoints.map((pt) => {
            const isSelected = selectedPoint?.id === pt.id;
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => setSelectedPoint(pt)}
                className={`flex min-h-[56px] w-full flex-col gap-1 px-4 py-3 text-left sm:flex-row sm:items-center sm:justify-between ${
                  isSelected
                    ? "bg-[var(--color-received-bg)]"
                    : "hover:bg-[var(--color-bg)]"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[18px] font-bold text-[var(--color-text)]">
                    {pt.name}
                  </p>
                  <p className="text-[15px] text-[var(--color-text-muted)]">
                    {pt.address}
                  </p>
                </div>
                <span className="shrink-0 text-[15px] font-medium text-[var(--color-primary)]">
                  {pt.subLabel}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Detailed Air-Raid Guide & Disaster Prevention Contacts (when 緊急避難點 selected) */}
      {activeCategory === "shelter" && (
        <div className="space-y-6">
          <section className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6">
            <div className="border-b border-[var(--color-border)] pb-4">
              <p className="text-[15px] font-bold text-[var(--color-emergency)]">
                當防空警報響起，若無法及時進入地下室
              </p>
              <h2 className="mt-1 text-[22px] font-bold text-[var(--color-text)]">
                防空避難行動指引
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {SHELTER_SOURCE_INFO.airRaidSituations.map((s) => (
                <div
                  key={s.place}
                  className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 space-y-2"
                >
                  <h3 className="text-[20px] font-bold text-[var(--color-text)]">
                    {s.place}
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-[16px] leading-[1.7] text-[var(--color-text)]">
                    {s.items.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 space-y-2">
                <h3 className="text-[20px] font-bold text-[var(--color-text)]">
                  避難位置 4 原則
                </h3>
                <ul className="space-y-1 text-[16px] leading-[1.7] text-[var(--color-text)]">
                  {SHELTER_SOURCE_INFO.airRaidPrinciples.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 space-y-2">
                <h3 className="text-[20px] font-bold text-[var(--color-text)]">
                  防護姿勢 4 步驟
                </h3>
                <ul className="space-y-1 text-[16px] leading-[1.7] text-[var(--color-text)]">
                  {SHELTER_SOURCE_INFO.airRaidPosture.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-4">
              <h2 className="text-[22px] font-bold text-[var(--color-text)]">
                安宜里里民防災卡・緊急聯絡組織
              </h2>
              <a
                href={SHELTER_SOURCE_INFO.kcgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-1 text-[15px] font-bold text-[var(--color-primary)] underline underline-offset-4"
              >
                <span>來源：{SHELTER_SOURCE_INFO.kcgTitle}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {SHELTER_SOURCE_INFO.emergencyCenters.map((org) => (
                <a
                  key={`${org.name}-${org.phone}`}
                  href={`tel:${org.phone.replace(/[^0-9]/g, "")}`}
                  className="flex min-h-[56px] items-center justify-between gap-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 hover:border-[var(--color-primary)]"
                >
                  <span className="text-[16px] font-bold text-[var(--color-text)]">
                    {org.name}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[18px] font-bold tabular-nums text-[var(--color-primary)]">
                    <Phone className="h-4 w-4 shrink-0" />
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
