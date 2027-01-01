"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { VILLAGE_INFO } from "@/data/village";

const PHILOSOPHY_GROUPS = [
  {
    groupTitle: "安全",
    titles: ["保護社區安全", "監視系統建置"],
  },
  {
    groupTitle: "環境",
    titles: ["環境衛生維護", "提昇社區生活品質"],
  },
  {
    groupTitle: "活動中心與生活",
    titles: [
      "完善安宜里活動中心功能",
      "定期製發社區報",
      "豐富社區生活品質",
      "熱心真誠專業服務",
    ],
  },
  {
    groupTitle: "福利與教育",
    titles: [
      "台電促協金支用全里",
      "關懷弱勢福利",
      "本里國小與國中績優獎學金",
    ],
  },
] as const;

export default function ServicePhilosophyCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-left space-y-4">
      <div className="space-y-2">
        <p className="text-[15px] font-bold text-[var(--color-primary)]">
          {VILLAGE_INFO.fullName} ・ {VILLAGE_INFO.chiefName}里長
        </p>
        <h2 className="text-[20px] font-bold text-[var(--color-text)]">
          服務理念：{VILLAGE_INFO.servicePhilosophy}
        </h2>
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border border-[var(--color-primary)] bg-[var(--color-card)] px-4 text-[16px] font-bold text-[var(--color-primary)] hover:bg-[var(--color-bg)]"
      >
        <span>{expanded ? "收合全部理念" : "看全部理念"}</span>
        {expanded ? (
          <ChevronUp className="h-5 w-5" />
        ) : (
          <ChevronDown className="h-5 w-5" />
        )}
      </button>

      {expanded && (
        <div className="grid gap-6 border-t border-[var(--color-border)] pt-6 md:grid-cols-2">
          {PHILOSOPHY_GROUPS.map((group) => {
            const items = group.titles
              .map((t) =>
                VILLAGE_INFO.serviceCommitments.find((c) => c.title === t)
              )
              .filter(
                (
                  c
                ): c is (typeof VILLAGE_INFO.serviceCommitments)[number] =>
                  Boolean(c)
              );

            return (
              <div
                key={group.groupTitle}
                className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4"
              >
                <h3 className="text-[20px] font-bold text-[var(--color-primary)]">
                  {group.groupTitle}
                </h3>
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li key={item.title} className="space-y-1">
                      <p className="text-[18px] font-bold text-[var(--color-text)]">
                        {item.title}
                      </p>
                      <p className="text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
