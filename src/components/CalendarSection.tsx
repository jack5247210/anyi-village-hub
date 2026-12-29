"use client";

import { useMemo, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import {
  CALENDAR_EVENTS,
  COMMUNITY_COURSES,
  COURSE_TERM_INFO,
  type CalendarEvent,
  type CommunityCourse,
} from "@/data/calendarEvents";

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"] as const;

const LUNAR_DAYS = [
  "",
  "初一",
  "初二",
  "初三",
  "初四",
  "初五",
  "初六",
  "初七",
  "初八",
  "初九",
  "初十",
  "十一",
  "十二",
  "十三",
  "十四",
  "十五",
  "十六",
  "十七",
  "十八",
  "十九",
  "二十",
  "廿一",
  "廿二",
  "廿三",
  "廿四",
  "廿五",
  "廿六",
  "廿七",
  "廿八",
  "廿九",
  "三十",
];

const lunarFormatter = new Intl.DateTimeFormat("zh-TW-u-ca-chinese", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

interface LunarInfo {
  yearName: string; // e.g. 丙午年
  monthName: string; // e.g. 十一月
  dayNum: number; // 1..30
  dayLabel: string; // e.g. 初一 / 十八
  shortCellLabel: string; // 初一 shows monthName, otherwise dayLabel
  routineWorship: string | null; // 初一十五拜神明 / 初二十六拜土地公
}

function getLunarInfo(year: number, monthIndex: number, day: number): LunarInfo {
  const date = new Date(year, monthIndex, day, 12, 0, 0);
  const parts = lunarFormatter.formatToParts(date);
  const yearPart =
    parts.find((p) => (p.type as string) === "yearName")?.value ?? "";
  const monthPart = parts.find((p) => p.type === "month")?.value ?? "";
  const dayRaw = parts.find((p) => p.type === "day")?.value ?? "1";
  const dayNum = parseInt(dayRaw.replace(/[^0-9]/g, ""), 10) || 1;
  const dayLabel = LUNAR_DAYS[dayNum] ?? dayRaw;

  let routineWorship: string | null = null;
  if (dayNum === 1 || dayNum === 15) {
    routineWorship = `農曆${dayLabel}｜適合拜神明、祖先`;
  } else if (dayNum === 2 || dayNum === 16) {
    routineWorship = `農曆${dayLabel}｜做牙日，適合拜土地公`;
  }

  return {
    yearName: yearPart ? `${yearPart}年` : "",
    monthName: monthPart,
    dayNum,
    dayLabel,
    shortCellLabel: dayNum === 1 ? monthPart : dayLabel,
    routineWorship,
  };
}

function toDateKey(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function getTodayParts() {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth(),
    day: now.getDate(),
    key: toDateKey(now.getFullYear(), now.getMonth(), now.getDate()),
  };
}

function getCoursesForDate(
  dateKey: string,
  dayOfWeek: number,
  isDayOff: boolean
): CommunityCourse[] {
  if (
    isDayOff ||
    dateKey < COURSE_TERM_INFO.startDate ||
    dateKey > COURSE_TERM_INFO.endDate
  ) {
    return [];
  }
  return COMMUNITY_COURSES.filter((c) => c.dayOfWeek === dayOfWeek);
}

export default function CalendarSection() {
  const today = useMemo(() => getTodayParts(), []);
  const [viewYear, setViewYear] = useState(today.year);
  const [viewMonth, setViewMonth] = useState(today.month);
  const [selectedKey, setSelectedKey] = useState<string>(today.key);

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
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  // Parse selected date for the top Farmer's Almanac tear-off card
  const [selY, selM, selD] = selectedKey.split("-").map(Number);
  const selDateObj = new Date(selY, selM - 1, selD, 12, 0, 0);
  const selWeekday = selDateObj.getDay();
  const selLunar = getLunarInfo(selY, selM - 1, selD);
  const selEvents = eventsByDate.get(selectedKey) ?? [];
  const selIsDayOff = selEvents.some((e) => e.isDayOff);
  const selCourses = getCoursesForDate(selectedKey, selWeekday, selIsDayOff);
  const rocYear = selY - 1911;

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-`;
  const monthEvents = CALENDAR_EVENTS.filter((e) =>
    e.date.startsWith(monthPrefix)
  );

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
        <p className="text-xs tracking-wider text-[#9F2B2B]">ALMANAC</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
          安宜里線上農民曆
        </h1>
        <p className="mt-1.5 text-sm text-stone-500">
          國農曆對照、放假連假、初一十五拜拜提醒，以及安宜里平安據點課程日期。
        </p>
      </header>

      {/* Modern Farmer's Almanac Daily Card (Selected Day / Today) */}
      <section className="overflow-hidden rounded-2xl border border-[#D8CBB8] bg-[#FCF9F2] shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E7DEC8] bg-[#9F2B2B] px-5 py-2.5 text-white">
          <span className="text-xs font-semibold tracking-wider">
            民國 {rocYear} 年 ・ {selY} 年 {selM} 月
          </span>
          <span className="text-xs text-rose-100">
            {selectedKey === today.key ? "今日日曆" : "已選取日期"}
          </span>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-[160px_1fr] sm:items-center sm:p-6">
          {/* Big Almanac Day Number */}
          <div className="flex items-center gap-4 border-b border-[#E7DEC8] pb-4 sm:flex-col sm:items-center sm:justify-center sm:gap-1 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5">
            <span className="text-5xl font-bold leading-none tabular-nums text-[#9F2B2B] sm:text-6xl">
              {selD}
            </span>
            <div className="space-y-0.5 sm:text-center">
              <p className="text-sm font-bold text-stone-800">
                星期{WEEKDAYS[selWeekday]}
              </p>
              <p className="text-xs font-medium text-[#7C4A2D]">
                農曆 {selLunar.yearName} {selLunar.monthName}
                {selLunar.dayLabel}
              </p>
            </div>
          </div>

          {/* Daily Reminders: Worship / Holiday / Community Courses */}
          <div className="space-y-3">
            {selLunar.routineWorship && (
              <div className="inline-flex items-center gap-2 rounded-lg bg-amber-100/80 px-3 py-1.5 text-xs font-semibold text-amber-900">
                <span>🙏</span>
                <span>{selLunar.routineWorship}</span>
              </div>
            )}

            {selEvents.length > 0 && (
              <div className="space-y-2">
                {selEvents.map((ev, i) => (
                  <div key={i} className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          ev.type === "holiday"
                            ? "bg-rose-100 text-[#9F2B2B]"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {ev.type === "holiday" ? "放假" : "拜拜"}
                      </span>
                      <p className="text-sm font-bold text-stone-900">
                        {ev.title}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed text-stone-600">
                      {ev.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {selCourses.length > 0 && (
              <div className="space-y-1.5 rounded-xl border border-[#1E5245]/20 bg-white/80 p-3">
                <p className="text-[11px] font-bold text-[#1E5245]">
                  當日安宜里平安據點課程
                </p>
                {selCourses.map((c) => (
                  <p key={c.code} className="text-xs text-stone-700">
                    <span className="font-semibold text-stone-900">
                      {c.time}
                    </span>{" "}
                    ・ {c.name}（{c.fee}）
                  </p>
                ))}
              </div>
            )}

            {selEvents.length === 0 &&
              selCourses.length === 0 &&
              !selLunar.routineWorship && (
                <p className="text-sm text-stone-500">
                  本日無國定假日或特別拜拜祭祀，祝安宜里好鄰居平安順心。
                </p>
              )}
          </div>
        </div>
      </section>

      {/* Monthly Almanac Calendar Grid */}
      <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4 sm:p-6 space-y-5">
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
              <span className="ml-2 text-xs font-normal text-stone-400">
                民國 {viewYear - 1911} 年
              </span>
            </h2>
            {!isViewingCurrentMonth && (
              <button
                type="button"
                onClick={goToday}
                className="rounded-full border border-[#9F2B2B]/40 px-2.5 py-0.5 text-[11px] font-medium text-[#9F2B2B] transition hover:bg-[#9F2B2B] hover:text-white"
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
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border-2 border-[#9F2B2B]" />
            今天
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-stone-200 shadow-inner" />
            已過去日期
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#9F2B2B]" />
            放假
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            拜拜／初一十五
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#1E5245]" />
            據點課程（116/1–3月）
          </span>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-stone-500">
          {WEEKDAYS.map((day, idx) => (
            <div
              key={day}
              className={`py-1 ${
                idx === 0 || idx === 6 ? "text-[#9F2B2B]" : ""
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {cells.map((day, index) => {
            if (day === null) {
              return (
                <div
                  key={`empty-${index}`}
                  className="min-h-[64px] sm:min-h-[108px]"
                />
              );
            }

            const dateKey = toDateKey(viewYear, viewMonth, day);
            const isToday = dateKey === today.key;
            const isPast = dateKey < today.key;
            const isSelected = dateKey === selectedKey;
            const dayOfWeek = index % 7;
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

            const lunar = getLunarInfo(viewYear, viewMonth, day);
            const dayEvents = eventsByDate.get(dateKey) ?? [];
            const hasHoliday = dayEvents.some((e) => e.isDayOff);
            const hasWorship =
              dayEvents.some((e) => e.type === "worship") ||
              Boolean(lunar.routineWorship);
            const dayCourses = getCoursesForDate(dateKey, dayOfWeek, hasHoliday);

            return (
              <button
                key={dateKey}
                type="button"
                onClick={() => setSelectedKey(dateKey)}
                className={`relative flex min-h-[64px] flex-col items-center justify-between rounded-xl p-1 text-center transition sm:min-h-[108px] sm:items-stretch sm:p-2 sm:text-left ${
                  isToday
                    ? "border-2 border-[#9F2B2B] bg-[#FCF5F2] shadow-xs"
                    : isPast
                    ? "border border-stone-200/70 bg-stone-200/65 text-stone-400 shadow-[inset_0_2px_6px_rgba(28,25,23,0.08)]"
                    : "border border-stone-200/80 bg-white hover:border-[#9F2B2B]/50"
                } ${
                  isSelected && !isToday
                    ? "ring-2 ring-[#9F2B2B]/50 ring-offset-1"
                    : ""
                }`}
              >
                <div className="flex w-full items-start justify-center sm:justify-between">
                  <div>
                    <span
                      className={`block text-xs font-bold leading-none tabular-nums sm:text-sm ${
                        isToday
                          ? "text-[#9F2B2B]"
                          : isPast
                          ? "text-stone-400"
                          : hasHoliday || isWeekend
                          ? "text-[#9F2B2B]"
                          : "text-stone-800"
                      }`}
                    >
                      {day}
                    </span>
                    <span
                      className={`mt-0.5 block text-[9px] leading-tight sm:text-[10px] ${
                        isPast
                          ? "text-stone-400/80"
                          : lunar.dayNum === 1 || lunar.dayNum === 15
                          ? "font-semibold text-amber-700"
                          : "text-stone-400"
                      }`}
                    >
                      {lunar.shortCellLabel}
                    </span>
                  </div>

                  {isToday && (
                    <span className="hidden rounded bg-[#9F2B2B] px-1 py-0.5 text-[9px] font-bold leading-none text-white sm:inline">
                      今
                    </span>
                  )}
                </div>

                {/* Bottom markers */}
                <div className="w-full space-y-0.5 overflow-hidden">
                  <div className="flex items-center justify-center gap-1 sm:hidden">
                    {hasHoliday && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9F2B2B]" />
                    )}
                    {hasWorship && (
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    )}
                    {dayCourses.length > 0 && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1E5245]" />
                    )}
                  </div>

                  <div className="hidden space-y-0.5 sm:block">
                    {dayEvents.slice(0, 1).map((ev, i) => (
                      <p
                        key={i}
                        className={`truncate rounded px-1 py-0.5 text-[10px] font-medium leading-tight ${
                          ev.type === "holiday"
                            ? isPast
                              ? "bg-rose-100/60 text-rose-400"
                              : "bg-rose-50 text-[#9F2B2B]"
                            : isPast
                            ? "bg-amber-100/60 text-amber-500/80"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {ev.shortLabel}
                      </p>
                    ))}
                    {dayCourses.map((course) => (
                      <p
                        key={course.code}
                        className={`truncate rounded px-1 py-0.5 text-[10px] font-medium leading-tight ${
                          isPast
                            ? "bg-emerald-50/50 text-emerald-700/50"
                            : "bg-emerald-50 text-[#1E5245]"
                        }`}
                      >
                        課・{course.shortName}
                      </p>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ping-An Community Hub Course Schedule (116 年 1–3 月) */}
      <section className="rounded-2xl border border-stone-200/90 bg-white p-6 space-y-5">
        <div className="flex flex-col gap-2 border-b border-stone-100 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E5245]">
              <BookOpen className="h-3.5 w-3.5" />
              {COURSE_TERM_INFO.organizer}
            </p>
            <h3 className="mt-1 text-lg font-bold text-stone-900">
              {COURSE_TERM_INFO.termLabel} 據點課程表
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setViewYear(2027);
              setViewMonth(0);
              setSelectedKey("2027-01-04");
            }}
            className="self-start rounded-lg border border-[#1E5245]/30 px-3 py-1.5 text-xs font-medium text-[#1E5245] transition hover:bg-[#1E5245] hover:text-white sm:self-auto"
          >
            跳至 116 年 1 月看課表
          </button>
        </div>

        <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
          {COMMUNITY_COURSES.map((course) => (
            <div
              key={course.code}
              className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-baseline gap-3">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-stone-100 text-xs font-bold text-stone-700">
                  {course.code}
                </span>
                <div>
                  <p className="text-sm font-bold text-stone-900">
                    {course.name}
                  </p>
                  <p className="text-xs text-stone-500">
                    每{course.dayLabel} {course.time} ・ 名額 {course.quota} 人
                  </p>
                </div>
              </div>
              <div className="pl-9 text-xs sm:pl-0 sm:text-right">
                <span
                  className={`font-semibold ${
                    course.fee === "免費"
                      ? "text-[#1E5245]"
                      : "text-stone-800"
                  }`}
                >
                  {course.fee}
                </span>
                <span className="ml-1.5 text-stone-400">
                  （共 {course.sessions} 堂課）
                </span>
              </div>
            </div>
          ))}
        </div>

        <ul className="space-y-1.5 text-xs leading-relaxed text-stone-500 list-disc pl-4">
          {COURSE_TERM_INFO.notes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </section>

      {/* Monthly Holiday & Worship List */}
      {monthEvents.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-xs font-semibold tracking-wider text-stone-400">
            {viewYear} 年 {viewMonth + 1} 月放假與拜拜一覽
          </h3>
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
                            ? "bg-rose-50 text-[#9F2B2B]"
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
        </section>
      )}
    </div>
  );
}
