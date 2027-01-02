"use client";

import { useState } from "react";
import { TAIPOWER_GROUPS } from "@/data/taipower";

function formatMoney(n: number): string {
  return `NT$ ${n.toLocaleString("zh-TW")}`;
}

export default function TaipowerSection() {
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");

  const visibleGroups =
    selectedYear === "all"
      ? TAIPOWER_GROUPS
      : TAIPOWER_GROUPS.filter((g) => g.rocYear === selectedYear);

  return (
    <div className="space-y-6 text-left">
      <header className="space-y-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
            台電協助金支用明細
          </h1>
          <p className="mt-2 text-[16px] text-[var(--color-text-muted)]">
            公開安宜里歷年台電促協金與輸變電協助金支用明細，依日期（年度）分類查閱。
          </p>
        </div>

        {/* Year Filter Buttons (>= 48px height, newest to oldest) */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedYear("all")}
            className={`min-h-[48px] rounded-[8px] border px-4 text-[16px] font-bold ${
              selectedYear === "all"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
            }`}
          >
            全部年度（{TAIPOWER_GROUPS.length}）
          </button>

          {TAIPOWER_GROUPS.map((group) => {
            const active = selectedYear === group.rocYear;
            return (
              <button
                key={group.rocYear}
                type="button"
                onClick={() => setSelectedYear(group.rocYear)}
                className={`min-h-[48px] rounded-[8px] border px-4 text-[16px] font-bold tabular-nums ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                }`}
              >
                {group.rocYear} 年
              </button>
            );
          })}
        </div>
      </header>

      {/* Year Sections */}
      <div className="space-y-6">
        {visibleGroups.map((group) => {
          const yearTotal = group.items.reduce((sum, item) => sum + item.amount, 0);
          const hasDates = group.items.some((item) => item.date !== null);

          return (
            <section
              key={group.rocYear}
              className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)]"
            >
              {/* Section Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-bg)]/60 p-4 sm:p-6">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] px-2.5 py-0.5 text-[15px] font-bold text-[var(--color-primary)]">
                      {group.programType}
                    </span>
                    <span className="text-[15px] text-[var(--color-text-muted)]">
                      共 {group.items.length} 筆
                    </span>
                  </div>
                  <h2 className="text-[22px] font-bold leading-snug text-[var(--color-text)]">
                    {group.yearLabel}
                  </h2>
                  <p className="text-[15px] leading-snug text-[var(--color-text-muted)]">
                    {group.documentTitle}
                  </p>
                </div>

                <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-2 text-left sm:text-right">
                  <p className="text-[15px] text-[var(--color-text-muted)]">
                    本年度合計
                  </p>
                  <p className="text-[20px] font-bold tabular-nums text-[var(--color-primary)]">
                    {formatMoney(yearTotal)}
                  </p>
                </div>
              </div>

              {/* Mobile List View (< 640px, zero horizontal scroll) */}
              <div className="divide-y divide-[var(--color-border)] sm:hidden">
                {group.items.map((item, idx) => (
                  <div key={idx} className="space-y-1.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-[8px] bg-[var(--color-received-bg)] px-2 py-0.5 text-[15px] font-medium tabular-nums text-[var(--color-received-text)]">
                        {item.date ?? item.category ?? `${group.rocYear} 年`}
                      </span>
                      <span className="text-[18px] font-bold tabular-nums text-[var(--color-text)]">
                        {formatMoney(item.amount)}
                      </span>
                    </div>
                    <p className="text-[18px] leading-snug text-[var(--color-text)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Desktop Table View (>= 640px) */}
              <div className="hidden sm:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg)]/40 text-[16px] text-[var(--color-text-muted)]">
                      <th className="w-[160px] px-6 py-3 font-bold">
                        {hasDates ? "核銷日期" : "業務科目"}
                      </th>
                      <th className="px-6 py-3 font-bold">支用項目／摘要</th>
                      <th className="w-[180px] px-6 py-3 text-right font-bold">
                        實支金額
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)] text-[18px]">
                    {group.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[var(--color-bg)]/40">
                        <td className="px-6 py-3.5 tabular-nums text-[var(--color-text-muted)]">
                          {item.date ?? item.category ?? "—"}
                        </td>
                        <td className="px-6 py-3.5 text-[var(--color-text)]">
                          {item.description}
                        </td>
                        <td className="px-6 py-3.5 text-right font-bold tabular-nums text-[var(--color-text)]">
                          {formatMoney(item.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[var(--color-border)] bg-[var(--color-bg)]/50 text-[18px] font-bold">
                      <td className="px-6 py-4 text-[var(--color-text)]" colSpan={2}>
                        {group.yearLabel} 合計
                      </td>
                      <td className="px-6 py-4 text-right tabular-nums text-[var(--color-primary)]">
                        {formatMoney(yearTotal)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
