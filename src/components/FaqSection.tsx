"use client";

import { useMemo, useState } from "react";
import { CheckSquare, Phone, Share2, Square } from "lucide-react";
import { FAQ_ITEMS, type FaqItem } from "@/data/faqs";

function buildLineShareUrl(item: FaqItem): string {
  const checklistText = item.checklist.map((c) => `☐ ${c}`).join("\n");
  const text = [
    `【安宜里生活懶人包】${item.question}`,
    "",
    item.summary,
    "",
    "必備文件：",
    checklistText,
    "",
    `承辦窗口：${item.contactName} ${item.contactPhone}`,
    "— 高雄市三民區安宜里",
  ].join("\n");

  return `https://line.me/R/msg/text/?${encodeURIComponent(text)}`;
}

export default function FaqSection() {
  const [activeTag, setActiveTag] = useState<string>("全部");
  const [selectedId, setSelectedId] = useState<string>(FAQ_ITEMS[0].id);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const tags = useMemo(() => {
    const unique = Array.from(new Set(FAQ_ITEMS.map((item) => item.tag)));
    return ["全部", ...unique];
  }, []);

  const visibleItems =
    activeTag === "全部"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.tag === activeTag);

  const activeFaq =
    visibleItems.find((item) => item.id === selectedId) ?? visibleItems[0];

  const handleTagChange = (tag: string) => {
    setActiveTag(tag);
    const nextList =
      tag === "全部" ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.tag === tag);
    if (!nextList.some((item) => item.id === selectedId) && nextList[0]) {
      setSelectedId(nextList[0].id);
    }
  };

  const toggleItem = (key: string) => {
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checkedCount = activeFaq.checklist.filter(
    (_, idx) => checkedMap[`${activeFaq.id}-${idx}`]
  ).length;

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <div>
          <p className="text-xs tracking-wider text-stone-400">GUIDE & FAQ</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            常見補助與問題
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">
            整理高雄市常見補助申請條件、應備文件清單，方便直接分享到 LINE。
          </p>
          <p className="mt-1 text-xs text-stone-500">
            ※ 整理這些資訊僅提供里民初步確認，實際資格仍以區公所審核為準；若有需要或不清楚的地方，也歡迎隨時來找里長詢問（07-3229596）。
          </p>
        </div>

        {/* Category Filter Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagChange(tag)}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                  active
                    ? "border-[#1E5245] bg-[#1E5245] font-medium text-white"
                    : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        {/* Left topic list */}
        <aside className="space-y-1">
          {visibleItems.map((item) => {
            const isSelected = item.id === activeFaq.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full rounded-xl px-3.5 py-2.5 text-left transition ${
                  isSelected
                    ? "bg-white font-semibold text-[#1E5245] shadow-xs ring-1 ring-stone-200"
                    : "text-stone-600 hover:bg-stone-100/80 hover:text-stone-900"
                }`}
              >
                <span className="block text-[11px] text-stone-400">
                  {item.tag}
                </span>
                <span className="mt-0.5 block text-sm leading-snug">
                  {item.question}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Right reading panel */}
        <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-7">
          <div className="space-y-3 border-b border-stone-100 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-stone-400">{activeFaq.tag}</span>
              <a
                href={buildLineShareUrl(activeFaq)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#06C755] hover:text-[#06C755]"
              >
                <Share2 className="h-3.5 w-3.5" />
                分享到 LINE
              </a>
            </div>
            <h2 className="text-xl font-bold text-stone-900">
              {activeFaq.question}
            </h2>
            <p className="text-sm leading-7 text-stone-600">
              {activeFaq.summary}
            </p>
          </div>

          {/* Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-stone-900">
                必備文件（可點選打勾確認）
              </h3>
              <span className="text-xs text-stone-400">
                已備妥 {checkedCount} / {activeFaq.checklist.length}
              </span>
            </div>
            <ul className="space-y-1.5">
              {activeFaq.checklist.map((doc, idx) => {
                const key = `${activeFaq.id}-${idx}`;
                const checked = Boolean(checkedMap[key]);
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => toggleItem(key)}
                      className={`flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition ${
                        checked
                          ? "text-stone-400 line-through"
                          : "text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5245]" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-stone-300" />
                      )}
                      <span>{doc}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Eligibility & Steps */}
          <div className="grid gap-6 border-t border-stone-100 pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-stone-900">適用資格</h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-stone-600 list-disc pl-4">
                {activeFaq.eligibility.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900">辦理步驟</h3>
              <ol className="mt-2.5 space-y-2 text-sm leading-relaxed text-stone-600 list-decimal pl-4">
                {activeFaq.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3 rounded-xl bg-[#F8F7F4] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-stone-400">承辦窗口</p>
              <p className="text-sm font-semibold text-stone-900">
                {activeFaq.contactName}
              </p>
              {activeFaq.contactNote && (
                <p className="mt-0.5 text-xs text-stone-500">
                  {activeFaq.contactNote}
                </p>
              )}
            </div>
            <a
              href={`tel:${activeFaq.contactPhone.replace(/[^0-9]/g, "")}`}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#1E5245] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#173f35]"
            >
              <Phone className="h-3.5 w-3.5" />
              撥打 {activeFaq.contactPhone}
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
