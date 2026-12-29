"use client";

import { useMemo, useState } from "react";
import {
  CheckSquare,
  ChevronDown,
  Phone,
  Share2,
  Square,
} from "lucide-react";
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

function FaqDetailBody({
  item,
  checkedMap,
  onToggle,
}: {
  item: FaqItem;
  checkedMap: Record<string, boolean>;
  onToggle: (key: string) => void;
}) {
  const checkedCount = item.checklist.filter(
    (_, idx) => checkedMap[`${item.id}-${idx}`]
  ).length;

  return (
    <div className="space-y-6">
      <div className="space-y-3 border-b border-stone-100 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
            {item.tag}
          </span>
          <a
            href={buildLineShareUrl(item)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#06C755] hover:text-[#06C755]"
          >
            <Share2 className="h-3.5 w-3.5" />
            分享到 LINE
          </a>
        </div>
        <h2 className="hidden text-xl font-bold text-stone-900 md:block">
          {item.question}
        </h2>
        <p className="text-sm leading-7 text-stone-600">{item.summary}</p>
      </div>

      {/* Checklist */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-stone-900">
            必備文件（可點選打勾）
          </h3>
          <span className="text-xs text-stone-400">
            已備妥 {checkedCount} / {item.checklist.length}
          </span>
        </div>
        <ul className="space-y-1.5">
          {item.checklist.map((doc, idx) => {
            const key = `${item.id}-${idx}`;
            const checked = Boolean(checkedMap[key]);
            return (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => onToggle(key)}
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
      <div className="grid gap-5 border-t border-stone-100 pt-5 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-bold text-stone-900">適用資格</h3>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-stone-600 list-disc pl-4">
            {item.eligibility.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-stone-900">辦理步驟</h3>
          <ol className="mt-2 space-y-1.5 text-sm leading-relaxed text-stone-600 list-decimal pl-4">
            {item.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Contact */}
      <div className="flex flex-col gap-3 rounded-xl bg-[#F7F6F2] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-stone-400">承辦窗口</p>
          <p className="text-sm font-semibold text-stone-900">
            {item.contactName}
          </p>
          {item.contactNote && (
            <p className="mt-0.5 text-xs text-stone-500">{item.contactNote}</p>
          )}
        </div>
        <a
          href={`tel:${item.contactPhone.replace(/[^0-9]/g, "")}`}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#1E5245] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#173f35]"
        >
          <Phone className="h-3.5 w-3.5" />
          撥打 {item.contactPhone}
        </a>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [activeTag, setActiveTag] = useState<string>("全部");
  const [selectedId, setSelectedId] = useState<string>(FAQ_ITEMS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(
    FAQ_ITEMS[0].id
  );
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
      setMobileOpenId(nextList[0].id);
    }
  };

  const toggleItem = (key: string) => {
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <div>
          <p className="text-xs tracking-wider text-stone-400">GUIDE & FAQ</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            常見補助與問題
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-500">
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

      {/* Mobile View: In-place Accordion (no scrolling past 15 buttons!) */}
      <div className="space-y-3 md:hidden">
        {visibleItems.map((item) => {
          const isOpen = mobileOpenId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white"
            >
              <button
                type="button"
                onClick={() => setMobileOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-[#1E5245]">
                    {item.tag}
                  </span>
                  <p className="mt-0.5 text-sm font-bold leading-snug text-stone-900">
                    {item.question}
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-stone-400 transition-transform ${
                    isOpen ? "rotate-180 text-[#1E5245]" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-stone-100 p-4 pt-4">
                  <FaqDetailBody
                    item={item}
                    checkedMap={checkedMap}
                    onToggle={toggleItem}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop View: Two-Column Sidebar + Reading Panel */}
      <div className="hidden gap-8 md:grid md:grid-cols-[260px_1fr]">
        <aside className="space-y-1.5">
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

        <article className="rounded-2xl border border-stone-200 bg-white p-8">
          <FaqDetailBody
            item={activeFaq}
            checkedMap={checkedMap}
            onToggle={toggleItem}
          />
        </article>
      </div>
    </div>
  );
}
