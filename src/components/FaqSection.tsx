"use client";

import { useMemo, useState } from "react";
import {
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Phone,
  Share2,
  Square,
} from "lucide-react";
import { FAQ_ITEMS, type FaqItem } from "@/data/faqs";

const SHORT_TITLES: Record<string, string> = {
  "low-income": "低收入戶／中低收入戶（116 年標準與補助）",
  "emergency-relief": "急難救助／急難紓困",
  "national-pension": "國民年金保費減免",
  "elderly-allowance": "65 歲以上中低收入老人生活津貼",
  "senior-card": "高雄市敬老卡／博愛卡辦理",
  "elderly-gift": "重陽節敬老禮金",
  "long-term-care": "長照 2.0 居家照服與喘息服務",
  "disability-card": "身心障礙證明申請、補換發與到宅鑑定",
  "disability-allowance": "身心障礙者生活補助（116 年標準）",
  "assistive-device": "身障輔具補助（先申請再購買）",
  "single-parent": "弱勢單親家庭子女生活補助",
  "special-hardship-family": "特殊境遇家庭扶助",
  "childcare-subsidy": "生育津貼與未滿 2 歲育兒津貼",
  "bulky-waste": "大型家具與廢家電免費清運",
  "street-repair": "路燈、路面坑洞與水溝通報",
};

function buildLineShareUrl(item: FaqItem): string {
  const checklistText = item.checklist.map((c) => `☐ ${c}`).join("\n");
  const text = [
    `【安宜里補助懶人包】${item.question}`,
    "",
    item.summary,
    "",
    "要帶什麼：",
    checklistText,
    "",
    `承辦窗口：${item.contactName} ${item.contactPhone}`,
    "— 高雄市三民區安宜里",
  ].join("\n");

  return `https://line.me/R/msg/text/?${encodeURIComponent(text)}`;
}

export default function FaqSection() {
  const categories = useMemo(
    () => Array.from(new Set(FAQ_ITEMS.map((item) => item.tag))),
    []
  );

  // Pick category FIRST, then display questions in that category
  const [activeTag, setActiveTag] = useState<string>(categories[0]);
  const [openId, setOpenId] = useState<string | null>(
    FAQ_ITEMS.find((i) => i.tag === categories[0])?.id ?? null
  );
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const visibleItems = FAQ_ITEMS.filter((item) => item.tag === activeTag);

  const handleCategorySelect = (tag: string) => {
    setActiveTag(tag);
    const first = FAQ_ITEMS.find((i) => i.tag === tag);
    setOpenId(first?.id ?? null);
  };

  const toggleItem = (key: string) => {
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 text-left">
      <header className="space-y-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
            補助查詢
          </h1>
          <p className="mt-2 text-[16px] leading-[1.7] text-[var(--color-text-muted)]">
            ※ 整理這些資訊僅提供里民初步確認，實際資格仍以區公所審核為準；若有需要或不清楚的地方，也歡迎隨時來找里長詢問（07-3229596）。
          </p>
        </div>

        {/* Step 1: Pick Category First */}
        <div className="space-y-2">
          <p className="text-[16px] font-bold text-[var(--color-text)]">
            第一步：選擇分類
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((tag) => {
              const active = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleCategorySelect(tag)}
                  className={`min-h-[48px] rounded-[8px] border px-4 text-[16px] font-bold ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                      : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Step 2: Questions in Selected Category */}
      <section className="space-y-4">
        <p className="text-[16px] font-bold text-[var(--color-text)]">
          第二步：點選問題查看（{activeTag}・共 {visibleItems.length} 項）
        </p>

        <div className="space-y-4">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            const checkedCount = item.checklist.filter(
              (_, idx) => checkedMap[`${item.id}-${idx}`]
            ).length;

            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 p-4 text-left hover:bg-[var(--color-bg)] sm:p-6"
                >
                  <h2 className="text-[20px] font-bold leading-snug text-[var(--color-text)]">
                    {SHORT_TITLES[item.id] ?? item.question}
                  </h2>
                  {isOpen ? (
                    <ChevronUp className="h-6 w-6 shrink-0 text-[var(--color-primary)]" />
                  ) : (
                    <ChevronDown className="h-6 w-6 shrink-0 text-[var(--color-text-muted)]" />
                  )}
                </button>

                {/* Strict order: 可領多少 -> 資格 -> 要帶什麼 -> 去哪辦 -> 撥打電話 */}
                {isOpen && (
                  <div className="space-y-6 border-t border-[var(--color-border)] p-4 sm:p-6">
                    {/* 1. 可領多少 / 重點說明 */}
                    <div className="space-y-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
                      <h3 className="text-[18px] font-bold text-[var(--color-primary)]">
                        可領多少與重點說明
                      </h3>
                      <p className="text-[18px] leading-[1.7] text-[var(--color-text)]">
                        {item.summary}
                      </p>
                    </div>

                    {/* 2. 資格 */}
                    <div className="space-y-2">
                      <h3 className="text-[18px] font-bold text-[var(--color-text)]">
                        資格條件
                      </h3>
                      <ul className="list-disc space-y-2 pl-5 text-[18px] leading-[1.7] text-[var(--color-text)]">
                        {item.eligibility.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>

                    {/* 3. 要帶什麼 (Checklist) */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[18px] font-bold text-[var(--color-text)]">
                          要帶什麼（點選可打勾確認）
                        </h3>
                        <span className="text-[15px] font-medium text-[var(--color-primary)]">
                          已備妥 {checkedCount} / {item.checklist.length}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {item.checklist.map((doc, idx) => {
                          const key = `${item.id}-${idx}`;
                          const checked = Boolean(checkedMap[key]);
                          return (
                            <li key={key}>
                              <button
                                type="button"
                                onClick={() => toggleItem(key)}
                                className={`flex min-h-[48px] w-full items-start gap-3 rounded-[8px] border p-3 text-left text-[18px] leading-[1.6] ${
                                  checked
                                    ? "border-[var(--color-done)] bg-[#E6F4EC] text-[var(--color-done)] line-through"
                                    : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:bg-[var(--color-bg)]"
                                }`}
                              >
                                {checked ? (
                                  <CheckSquare className="mt-1 h-5 w-5 shrink-0 text-[var(--color-done)]" />
                                ) : (
                                  <Square className="mt-1 h-5 w-5 shrink-0 text-[var(--color-text-muted)]" />
                                )}
                                <span>{doc}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* 4. 去哪辦 */}
                    <div className="space-y-2">
                      <h3 className="text-[18px] font-bold text-[var(--color-text)]">
                        去哪辦與步驟
                      </h3>
                      <ol className="list-decimal space-y-2 pl-5 text-[18px] leading-[1.7] text-[var(--color-text)]">
                        {item.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {/* 5. 撥打電話 + 分享到 LINE */}
                    <div className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
                      <div className="space-y-1">
                        <p className="text-[15px] text-[var(--color-text-muted)]">
                          承辦窗口
                        </p>
                        <p className="text-[18px] font-bold text-[var(--color-text)]">
                          {item.contactName}
                        </p>
                        {item.contactNote && (
                          <p className="text-[15px] text-[var(--color-text-muted)]">
                            {item.contactNote}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={`tel:${item.contactPhone.replace(/[^0-9]/g, "")}`}
                          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-4 text-[16px] font-bold text-white hover:opacity-90 sm:flex-none"
                        >
                          <Phone className="h-4 w-4 shrink-0" />
                          <span>撥打 {item.contactPhone}</span>
                        </a>
                        <a
                          href={buildLineShareUrl(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[8px] border border-[var(--color-primary)] bg-[var(--color-card)] px-4 text-[16px] font-bold text-[var(--color-primary)] hover:bg-[var(--color-bg)] sm:flex-none"
                        >
                          <Share2 className="h-4 w-4 shrink-0" />
                          <span>分享到 LINE</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
