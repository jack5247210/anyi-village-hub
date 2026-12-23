import { Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { HOTLINE_GROUPS } from "@/data/hotlines";

export default function InfoPage() {
  return (
    <SiteShell>
      <div className="space-y-10">
        <header className="border-b border-stone-200 pb-6">
          <p className="text-xs tracking-wider text-stone-400">USEFUL INFO</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            常用資訊與專線
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">
            緊急報案、反詐騙、水電搶修與安宜里在地聯絡電話，手機點選即可直接撥號。
          </p>
        </header>

        <div className="space-y-10">
          {HOTLINE_GROUPS.map((group) => (
            <section key={group.id} className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider text-stone-400">
                {group.title}
              </h2>

              <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200/90 bg-white">
                {group.items.map((item) => (
                  <div
                    key={`${group.id}-${item.number}`}
                    className="flex items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="text-base font-bold tabular-nums text-[#1E5245]">
                          {item.number}
                        </span>
                        <span className="text-sm font-semibold text-stone-900">
                          {item.name}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-stone-500">
                        {item.description}
                        {item.hours ? ` ・ ${item.hours}` : ""}
                      </p>
                    </div>

                    <a
                      href={`tel:${item.number.replace(/[^0-9]/g, "")}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#1E5245] hover:text-[#1E5245]"
                      aria-label={`撥打 ${item.name} ${item.number}`}
                    >
                      <Phone className="h-3.5 w-3.5" />
                      撥打
                    </a>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
