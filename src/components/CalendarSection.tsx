"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CALENDAR_EVENTS, type CalendarEvent } from "@/data/calendarEvents";

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"] as const;

function toDateKey(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function getTodayParts() {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth(), // 0-11
    day: now.getDate(),
    key: toDateKey(now.getFullYear(), now.getMonth(), now.getDate()),
  };
}

export default function CalendarSection() {
  const today = useMemo(() => getTodayParts(), []);
  const [viewYear, setViewYear] = useState(today.year);
  const [viewMonth, setViewMonth] = useState(today.month);
  const [selectedKey, setSelectedKey] = useState<string | null>(today.key);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const ev of CALENDAR_EVENTS) {
      const list = map.get(ev.date) ?? [];
      list.push(ev);
      map.set(ev.date, list);
    }
    return map;
  }, []);

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDayOfWeek }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Pad trailing cells so rows stay neat
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-`;
  const monthEvents = CALENDAR_EVENTS.filter((e) =>
    e.date.startsWith(monthPrefix)
  );

  const selectedEvents = selectedKey ? eventsByDate.get(selectedKey) ?? [] : [];

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setViewYear(today.year);
    setViewMonth(today.month);
    setSelectedKey(today.key);
  };

  const isViewingCurrentMonth =
    viewYear === today.year && viewMonth === today.month;

  return (
    <div className="space-y-8">
      <header className="border-b border-stone-200 pb-6">
        <p className="text-xs tracking-wider text-stone-400">CALENDAR</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
          放假與拜拜日曆
        </h1>
        <p className="mt-1.5 text-sm text-stone-500">
          整理今年國定假日、連假與重要傳統拜拜日，方便提前規劃行程。
        </p>
      </header>

      {/* Calendar Card */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-4 sm:p-6 space-y-5">
        {/* Month Navigation Bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100"
          >
            <ChevronLeft className="h-4 w-4" />
            上個月
          </button>

          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold tabular-nums text-stone-900 sm:text-lg">
              {viewYear} 年 {viewMonth + 1} 月
            </h2>
            {!isViewingCurrentMonth && (
              <button
                type="button"
                onClick={goToday}
                className="rounded-full border border-[#1E5245]/30 px-2.5 py-0.5 text-[11px] font-medium text-[#1E5245] transition hover:bg-[#1E5245] hover:text-white"
              >
                回本月
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={goNextMonth}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100"
          >
            下個月
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border-2 border-[#1E5245]" />
            今天
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-stone-200 shadow-inner" />
            已過去日期
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            放假／國定假日
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            傳統拜拜／節氣
          </span>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium text-stone-400">
          {WEEKDAYS.map((day, idx) => (
            <div
              key={day}
              className={`py-1 ${
                idx === 0 || idx === 6 ? "text-rose-500/80" : ""
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {cells.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="h-16 sm:h-20" />;
            }

            const dateKey = toDateKey(viewYear, viewMonth, day);
            const isToday = dateKey === today.key;
            const isPast = dateKey < today.key;
            const isSelected = dateKey === selectedKey;
            const dayOfWeek = index % 7;
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const dayEvents = eventsByDate.get(dateKey) ?? [];
            const hasHoliday = dayEvents.some((e) => e.isDayOff);
            const hasWorship = dayEvents.some((e) => e.type === "worship");

            return (
              <button
                key={dateKey}
                type="button"
                onClick={() => setSelectedKey(dateKey)}
                className={`relative flex h-16 flex-col items-start justify-between rounded-xl p-1.5 text-left transition sm:h-20 sm:p-2 ${
                  isToday
                    ? "border-2 border-[#1E5245] bg-[#1E5245]/[0.06] shadow-xs"
                    : isPast
                    ? "border border-stone-200/70 bg-stone-200/65 text-stone-400 shadow-[inset_0_2px_6px_rgba(28,25,23,0.08)]"
                    : "border border-stone-200/80 bg-white hover:border-stone-400"
                } ${
                  isSelected && !isToday
                    ? "ring-2 ring-stone-400/70 ring-offset-1"
                    : ""
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-xs font-semibold tabular-nums sm:text-sm ${
                      isToday
                        ? "text-[#1E5245]"
                        : isPast
                        ? "text-stone-400"
                        : hasHoliday || isWeekend
                        ? "text-rose-600"
                        : "text-stone-800"
                    }`}
                  >
                    {day}
                  </span>
                  {isToday && (
                    <span className="rounded bg-[#1E5245] px-1 py-0.5 text-[9px] font-bold leading-none text-white">
                      今天
                    </span>
                  )}
                </div>

                {/* Event chips / dots inside cell */}
                {dayEvents.length > 0 && (
                  <div className="w-full space-y-0.5 overflow-hidden">
                    <div className="flex items-center gap-1 sm:hidden">
                      {hasHoliday && (
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                      )}
                      {hasWorship && (
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      )}
                    </div>
                    <div className="hidden space-y-0.5 sm:block">
                      {dayEvents.slice(0, 2).map((ev, i) => (
                        <p
                          key={i}
                          className={`truncate rounded px-1 py-0.5 text-[10px] font-medium leading-tight ${
                            ev.type === "holiday"
                              ? isPast
                                ? "bg-rose-100/60 text-rose-400"
                                : "bg-rose-50 text-rose-700"
                              : isPast
                              ? "bg-amber-100/60 text-amber-500/80"
                              : "bg-amber-50 text-amber-800"
                          }`}
                        >
                          {ev.shortLabel}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Date Detail Box (when a date with events is clicked) */}
        {selectedKey && selectedEvents.length > 0 && (
          <div className="rounded-xl border border-stone-200 bg-[#F8F7F4] p-4 space-y-2.5">
            <p className="text-xs font-semibold text-stone-500">
              {selectedKey} 當日事項
            </p>
            {selectedEvents.map((ev, i) => (
              <div key={i} className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      ev.type === "holiday" ? "bg-rose-500" : "bg-amber-500"
                    }`}
                  />
                  <p className="text-sm font-bold text-stone-900">{ev.title}</p>
                </div>
                <p className="pl-4 text-xs leading-relaxed text-stone-600">
                  {ev.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Monthly Event Summary List */}
      <section className="space-y-3">
        <h3 className="text-xs font-semibold tracking-wider text-stone-400">
          {viewYear} 年 {viewMonth + 1} 月重要日期一覽
        </h3>

        {monthEvents.length === 0 ? (
          <p className="rounded-2xl border border-stone-200 bg-white px-5 py-6 text-center text-sm text-stone-400">
            這個月沒有登錄的國定假日或主要拜拜日。
          </p>
        ) : (
          <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200/90 bg-white">
            {monthEvents.map((ev, i) => {
              const isPast = ev.date < today.key;
              return (
                <button
                  key={`${ev.date}-${i}`}
                  type="button"
                  onClick={() => setSelectedKey(ev.date)}
                  className={`flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition hover:bg-stone-50 ${
                    isPast ? "opacity-60" : ""
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold tabular-nums text-stone-400">
                        {ev.date.slice(5).replace("-", "/")}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          ev.type === "holiday"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {ev.type === "holiday" ? "放假" : "拜拜"}
                      </span>
                      <span className="text-sm font-bold text-stone-900">
                        {ev.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-stone-500">
                      {ev.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
