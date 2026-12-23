"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import type { ProjectItem, ProjectStatus } from "@/lib/types";
import BeforeAfterSlider from "./BeforeAfterSlider";

const STATUS_META: Record<ProjectStatus, { label: string; stepIndex: number }> =
  {
    received: { label: "已收到", stepIndex: 0 },
    in_progress: { label: "處理中", stepIndex: 1 },
    completed: { label: "已完成", stepIndex: 2 },
  };

const STEPS = ["已收到", "處理中", "已完成"] as const;

export default function ProjectsSection({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [filter, setFilter] = useState<"all" | ProjectStatus>("all");

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((item) => item.status === filter);

  const counts = {
    all: projects.length,
    completed: projects.filter((p) => p.status === "completed").length,
    in_progress: projects.filter((p) => p.status === "in_progress").length,
    received: projects.filter((p) => p.status === "received").length,
  };

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <div>
          <p className="text-xs tracking-wider text-stone-400">IMPROVEMENTS</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            里內改善
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">
            記錄里內修繕與環境改善案件的處理狀態。
          </p>
        </div>

        {/* Quiet underline filter tabs */}
        <div className="flex flex-wrap gap-5 pt-1 text-sm">
          {(
            [
              { key: "all", label: `全部 ${counts.all}` },
              { key: "completed", label: `已完成 ${counts.completed}` },
              { key: "in_progress", label: `處理中 ${counts.in_progress}` },
              { key: "received", label: `已收到 ${counts.received}` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`border-b-2 pb-1.5 transition ${
                  active
                    ? "border-[#1E5245] font-semibold text-stone-900"
                    : "border-transparent text-stone-400 hover:text-stone-700"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-stone-400">
          目前沒有此狀態的案件。
        </p>
      ) : (
        <div className="space-y-6">
          {filtered.map((project) => {
            const meta = STATUS_META[project.status];
            const hasSlider =
              project.status === "completed" &&
              project.before_image_url &&
              project.after_image_url;
            const photos = !hasSlider
              ? project.gallery_urls && project.gallery_urls.length > 0
                ? project.gallery_urls
                : [project.after_image_url || project.before_image_url].filter(
                    (url): url is string => Boolean(url)
                  )
              : [];
            const photoLabel =
              project.status === "received"
                ? "現場狀況"
                : project.status === "in_progress"
                ? "處理中現場"
                : "完工現場";

            return (
              <article
                key={project.id}
                className="rounded-2xl border border-stone-200/90 bg-white p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-400">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-semibold ${
                        project.status === "completed"
                          ? "text-[#1E5245]"
                          : "text-stone-700"
                      }`}
                    >
                      {meta.label}
                    </span>
                    <span>·</span>
                    <span>{project.category}</span>
                  </div>
                  <span>
                    {project.completed_date
                      ? `完工 ${project.completed_date}`
                      : `立案 ${project.reported_date}`}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-stone-900">
                    {project.title}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500">
                    <MapPin className="h-3.5 w-3.5 text-stone-400" />
                    {project.location}
                  </p>
                </div>

                {/* Minimal 3-step progress bar */}
                <div className="grid grid-cols-3 gap-2">
                  {STEPS.map((label, idx) => {
                    const active = idx <= meta.stepIndex;
                    return (
                      <div key={label} className="space-y-1.5">
                        <div
                          className={`h-1 rounded-full ${
                            active ? "bg-[#1E5245]" : "bg-stone-200"
                          }`}
                        />
                        <p
                          className={`text-[11px] ${
                            active
                              ? "font-medium text-stone-800"
                              : "text-stone-400"
                          }`}
                        >
                          {label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <p className="text-sm leading-7 text-stone-600">
                  {project.summary}
                </p>

                {hasSlider ? (
                  <BeforeAfterSlider
                    beforeUrl={project.before_image_url!}
                    afterUrl={project.after_image_url!}
                    title={project.title}
                  />
                ) : photos.length > 0 ? (
                  <div
                    className={`grid gap-2.5 ${
                      photos.length >= 3
                        ? "sm:grid-cols-3"
                        : photos.length === 2
                        ? "sm:grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {photos.map((url, idx) => (
                      <div
                        key={url}
                        className="relative overflow-hidden rounded-xl border border-stone-200 bg-stone-100"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt={`${project.title} ${photoLabel} ${idx + 1}`}
                          className={`w-full object-cover object-center ${
                            photos.length >= 3 ? "h-52 sm:h-48" : "h-64 sm:h-72"
                          }`}
                        />
                        {idx === 0 && (
                          <span className="absolute left-3 top-3 rounded-md bg-stone-900/75 px-2.5 py-1 text-[11px] font-medium text-stone-100 backdrop-blur-sm">
                            {photoLabel}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
