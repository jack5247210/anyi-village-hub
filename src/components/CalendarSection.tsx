"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
  yearName: string;
  monthName: string;
  dayNum: number;
  dayLabel: string;
  shortCellLabel: string;
  routineWorship: string | null;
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
    routineWorship = `農曆${dayLabel}：適合拜神明、祖先`;
  } else if (dayNum === 2 || dayNum === 16) {
    routineWorship = `農曆${dayLabel}：做牙日，適合拜土地公`;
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

  const [selY, selM, selD] = selectedKey.split("-").map(Number);
  const selDateObj = new Date(selY, selM - 1, selD, 12, 0, 0);
  const selWeekday = selDateObj.getDay();
  const selLunar = getLunarInfo(selY, selM - 1, selD);
  const selEvents = eventsByDate.get(selectedKey) ?? [];
  const selIsDayOff = selEvents.some((e) => e.isDayOff);
  const selCourses = getCoursesForDate(selectedKey, selWeekday, selIsDayOff);
  const rocYear = selY - 1911;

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
    <div className="space-y-6 text-left">
      <header className="border-b border-[var(--color-border)] pb-6">
        <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
          農民曆與課程
        </h1>
        <p className="mt-2 text-[16px] text-[var(--color-text-muted)]">
          點選月曆上的日期，下方會顯示當日農曆、放假、拜拜與安宜里平安據點課程。
        </p>
      </header>

      {/* Monthly Calendar Grid (Mobile cells show ONLY date + dots; details right below!) */}
      <section className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            className="inline-flex min-h-[48px] items-center gap-1 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-[16px] font-bold text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>上個月</span>
          </button>

          <div className="flex items-center gap-2">
            <h2 className="text-[20px] font-bold tabular-nums text-[var(--color-text)]">
              {viewYear} 年 {viewMonth + 1} 月（民國 {viewYear - 1911} 年）
            </h2>
            {!isViewingCurrentMonth && (
              <button
                type="button"
                onClick={goToday}
                className="min-h-[48px] rounded-[8px] border border-[var(--color-primary)] px-3 text-[15px] font-bold text-[var(--color-primary)]"
              >
                回本月
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={goNextMonth}
            className="inline-flex min-h-[48px] items-center gap-1 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-[16px] font-bold text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            <span>下個月</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[15px] text-[var(--color-text-muted)]">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-[4px] border-2 border-[var(--color-primary)]" />
            今天
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-[4px] bg-[var(--color-received-bg)]" />
            已過去日期
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-emergency)]" />
            放假
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-pinned-bg)]" />
            拜拜／初一十五
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-done)]" />
            據點課程
          </span>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 text-center text-[15px] font-bold text-[var(--color-text-muted)] sm:gap-2">
          {WEEKDAYS.map((day, idx) => (
            <div
              key={day}
              className={`py-2 ${
                idx === 0 || idx === 6 ? "text-[var(--color-emergency)]" : ""
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {cells.map((day, index) => {
            if (day === null) {
              return (
                <div
                  key={`empty-${index}`}
                  className="min-h-[52px] sm:min-h-[96px]"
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
                aria-label={`${viewYear}年${viewMonth + 1}月${day}日`}
                className={`flex min-h-[52px] flex-col items-center justify-between rounded-[8px] p-1 sm:min-h-[96px] sm:items-start sm:p-2 ${
                  isToday
                    ? "border-2 border-[var(--color-primary)] bg-[var(--color-card)]"
                    : isPast
                    ? "border border-[var(--color-border)] bg-[var(--color-received-bg)] text-[var(--color-received-text)]"
                    : "border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[var(--color-primary)]"
                } ${
                  isSelected && !isToday
                    ? "outline-2 outline-[var(--color-primary)] outline-offset-1"
                    : ""
                }`}
              >
                <div className="flex w-full items-center justify-center sm:justify-between">
                  <span
                    className={`text-[16px] font-bold leading-none tabular-nums ${
                      isToday
                        ? "text-[var(--color-primary)]"
                        : isPast
                        ? "text-[var(--color-received-text)]"
                        : hasHoliday || isWeekend
                        ? "text-[var(--color-emergency)]"
                        : "text-[var(--color-text)]"
                    }`}
                  >
                    {day}
                  </span>
                  <span className="hidden text-[15px] text-[var(--color-text-muted)] sm:inline">
                    {lunar.shortCellLabel}
                  </span>
                </div>

                {/* Mobile: ONLY clean colored dots (no cramped text) */}
                <div className="mt-1 flex items-center justify-center gap-1 sm:hidden">
                  {hasHoliday && (
                    <span className="h-2 w-2 rounded-full bg-[var(--color-emergency)]" />
                  )}
                  {hasWorship && (
                    <span className="h-2 w-2 rounded-full bg-[var(--color-pinned-bg)]" />
                  )}
                  {dayCourses.length > 0 && (
                    <span className="h-2 w-2 rounded-full bg-[var(--color-done)]" />
                  )}
                </div>

                {/* Desktop: concise event & course labels */}
                <div className="hidden w-full space-y-1 sm:block">
                  {dayEvents.slice(0, 1).map((ev, i) => (
                    <p
                      key={i}
                      className={`truncate rounded-[4px] px-1 text-[15px] leading-tight ${
                        ev.type === "holiday"
                          ? "bg-[#FDECEC] text-[var(--color-emergency)]"
                          : "bg-[var(--color-progress-bg)] text-[var(--color-progress-text)]"
                      }`}
                    >
                      {ev.shortLabel}
                    </p>
                  ))}
                  {dayCourses.length > 0 && (
                    <p className="truncate rounded-[4px] bg-[#E6F4EC] px-1 text-[15px] leading-tight text-[var(--color-done)]">
                      課（{dayCourses.length}）
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Date Detail Card (Below Calendar) */}
      <section className="space-y-4 rounded-[8px] border-2 border-[var(--color-primary)] bg-[var(--color-card)] p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-4">
          <div>
            <p className="text-[15px] font-bold text-[var(--color-primary)]">
              {selectedKey === today.key ? "今天" : "已選擇日期"} ・ 民國{" "}
              {rocYear} 年
            </p>
            <h2 className="mt-1 text-[22px] font-bold text-[var(--color-text)]">
              {selY} 年 {selM} 月 {selD} 日（星期{WEEKDAYS[selWeekday]}）
            </h2>
          </div>
          <p className="text-[18px] font-bold text-[var(--color-progress-text)]">
            農曆 {selLunar.yearName} {selLunar.monthName}
            {selLunar.dayLabel}
          </p>
        </div>

        <div className="space-y-4">
          {selLunar.routineWorship && (
            <p className="rounded-[8px] bg-[var(--color-progress-bg)] px-4 py-3 text-[16px] font-bold text-[var(--color-progress-text)]">
              {selLunar.routineWorship}
            </p>
          )}

          {selEvents.map((ev, i) => (
            <div
              key={i}
              className="space-y-1 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-[8px] px-2 py-0.5 text-[15px] font-bold ${
                    ev.type === "holiday"
                      ? "bg-[#FDECEC] text-[var(--color-emergency)]"
                      : "bg-[var(--color-progress-bg)] text-[var(--color-progress-text)]"
                  }`}
                >
                  {ev.type === "holiday" ? "放假" : "拜拜"}
                </span>
                <p className="text-[18px] font-bold text-[var(--color-text)]">
                  {ev.title}
                </p>
              </div>
              <p className="text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
                {ev.description}
              </p>
            </div>
          ))}

          {selCourses.length > 0 && (
            <div className="space-y-2 rounded-[8px] border border-[#B7DFC8] bg-[#E6F4EC] p-4">
              <p className="text-[16px] font-bold text-[var(--color-done)]">
                當日安宜里平安據點課程（共 {selCourses.length} 堂）
              </p>
              <ul className="space-y-2">
                {selCourses.map((c) => (
                  <li
                    key={c.code}
                    className="text-[18px] text-[var(--color-text)]"
                  >
                    <span className="font-bold">{c.time}</span> ・ {c.name}（
                    {c.fee}）
                  </li>
                ))}
              </ul>
            </div>
          )}

          {selEvents.length === 0 &&
            selCourses.length === 0 &&
            !selLunar.routineWorship && (
              <p className="text-[18px] text-[var(--color-text-muted)]">
                本日無國定假日、拜拜或據點課程。
              </p>
            )}
        </div>
      </section>

      {/* Clean Card Grid for Ping-An Community Hub Courses (116 年 01-03 月) */}
      <section className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div>
            <p className="text-[15px] font-bold text-[var(--color-primary)]">
              {COURSE_TERM_INFO.organizer}
            </p>
            <h2 className="mt-1 text-[22px] font-bold text-[var(--color-text)]">
              {COURSE_TERM_INFO.termLabel} 課程表
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setViewYear(2027);
              setViewMonth(0);
              setSelectedKey("2027-01-04");
            }}
            className="min-h-[48px] rounded-[8px] bg-[var(--color-primary)] px-4 text-[16px] font-bold text-white hover:opacity-90"
          >
            在月曆查看 116 年 1 月
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {COMMUNITY_COURSES.map((course) => (
            <div
              key={course.code}
              className="flex flex-col justify-between gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4"
            >
              <div className="space-y-1">
                <p className="text-[15px] font-bold text-[var(--color-primary)]">
                  課程 {course.code} ・ 每{course.dayLabel} {course.time}
                </p>
                <h3 className="text-[20px] font-bold text-[var(--color-text)]">
                  {course.name}
                </h3>
              </div>
              <p className="text-[16px] text-[var(--color-text-muted)]">
                名額 {course.quota} 人 ・ 共 {course.sessions} 堂課 ・{" "}
                <span className="font-bold text-[var(--color-text)]">
                  {course.fee}
                </span>
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2 border-t border-[var(--color-border)] pt-4">
          <h3 className="text-[18px] font-bold text-[var(--color-text)]">
            報名與上課須知
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
            {COURSE_TERM_INFO.notes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
