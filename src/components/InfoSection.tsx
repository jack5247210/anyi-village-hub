"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Phone } from "lucide-react";
import { HOTLINE_GROUPS } from "@/data/hotlines";
import { VILLAGE_INFO } from "@/data/village";

export default function InfoSection() {
  const [openGroupIds, setOpenGroupIds] = useState<Record<string, boolean>>({
    emergency: true,
    municipal: false,
    consultation: false,
    local: true,
  });

  const toggleGroup = (id: string) => {
    setOpenGroupIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 text-left">
      <header className="border-b border-[var(--color-border)] pb-6">
        <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
          常用專線
        </h1>
        <p className="mt-2 text-[16px] text-[var(--color-text-muted)]">
          點選任何一組按鈕或電話列，手機即可直接撥打。
        </p>
      </header>

      {/* Top 4 Large Priority Buttons: 110, 119, 里辦公室, 里長手機 */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href="tel:110"
          className="flex min-h-[60px] items-center justify-between rounded-[8px] bg-[var(--color-emergency)] px-5 py-3 text-white hover:opacity-90"
        >
          <span className="text-[20px] font-bold">110 報案專線</span>
          <Phone className="h-5 w-5 shrink-0" />
        </a>

        <a
          href="tel:119"
          className="flex min-h-[60px] items-center justify-between rounded-[8px] bg-[var(--color-emergency)] px-5 py-3 text-white hover:opacity-90"
        >
          <span className="text-[20px] font-bold">119 火警救護</span>
          <Phone className="h-5 w-5 shrink-0" />
        </a>

        <a
          href={`tel:${VILLAGE_INFO.officePhone.replace(/[^0-9]/g, "")}`}
          className="flex min-h-[60px] items-center justify-between rounded-[8px] bg-[var(--color-primary)] px-5 py-3 text-white hover:opacity-90"
        >
          <span className="text-[20px] font-bold">
            里辦公室 {VILLAGE_INFO.officePhone}
          </span>
          <Phone className="h-5 w-5 shrink-0" />
        </a>

        <a
          href={`tel:${VILLAGE_INFO.chiefMobile.replace(/[^0-9]/g, "")}`}
          className="flex min-h-[60px] items-center justify-between rounded-[8px] bg-[var(--color-emergency)] px-5 py-3 text-white hover:opacity-90"
        >
          <span className="text-[20px] font-bold">
            里長手機 {VILLAGE_INFO.chiefMobile}
          </span>
          <Phone className="h-5 w-5 shrink-0" />
        </a>
      </section>

      {/* Collapsible Groups (Whole row clickable to dial) */}
      <div className="space-y-4">
        {HOTLINE_GROUPS.map((group) => {
          const isOpen = Boolean(openGroupIds[group.id]);
          return (
            <section
              key={group.id}
              className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)]"
            >
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                aria-expanded={isOpen}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-[var(--color-bg)] sm:px-6"
              >
                <h2 className="text-[20px] font-bold text-[var(--color-text)]">
                  {group.title}（{group.items.length}）
                </h2>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0 text-[var(--color-text-muted)]" />
                )}
              </button>

              {isOpen && (
                <div className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
                  {group.items.map((item) => (
                    <a
                      key={`${group.id}-${item.number}`}
                      href={`tel:${item.number.replace(/[^0-9]/g, "")}`}
                      className="flex min-h-[64px] items-center justify-between gap-4 px-4 py-4 hover:bg-[var(--color-bg)] sm:px-6"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="text-[20px] font-bold tabular-nums text-[var(--color-primary)]">
                            {item.number}
                          </span>
                          <span className="text-[18px] font-bold text-[var(--color-text)]">
                            {item.name}
                          </span>
                        </div>
                        <p className="text-[15px] leading-snug text-[var(--color-text-muted)]">
                          {item.description}
                          {item.hours ? ` ・ ${item.hours}` : ""}
                        </p>
                      </div>

                      <span className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--color-primary)] px-3 text-[16px] font-bold text-[var(--color-primary)]">
                        <Phone className="h-4 w-4 shrink-0" />
                        <span>撥打</span>
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
