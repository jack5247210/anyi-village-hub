"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Images, MapPin, MoveHorizontal, X } from "lucide-react";
import type { ProjectItem, ProjectStatus } from "@/lib/types";
import BeforeAfterSlider from "./BeforeAfterSlider";

const STATUS_META: Record<
  ProjectStatus,
  { label: string; badgeClass: string; stepIndex: number }
> = {
  received: {
    label: "已收到",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    stepIndex: 0,
  },
  in_progress: {
    label: "處理中",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    stepIndex: 1,
  },
  completed: {
    label: "已完成",
    badgeClass: "bg-emerald-50 text-[#1E5245] border-emerald-200",
    stepIndex: 2,
  },
};

const STEPS = ["已收到", "處理中", "已完成"] as const;

function getProjectPhotos(project: ProjectItem): string[] {
  if (project.gallery_urls && project.gallery_urls.length > 0) {
    return project.gallery_urls;
  }
  return [project.after_image_url || project.before_image_url].filter(
    (url): url is string => Boolean(url)
  );
}

export default function ProjectsSection({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [filter, setFilter] = useState<"all" | ProjectStatus>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Close modal with Escape key & lock body scroll while open
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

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
            點選任一案件卡片，即可查看詳細進度、現場照片或完工前後對比。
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
        /* 3-column compact card grid */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const meta = STATUS_META[project.status];
            const hasSlider =
              project.status === "completed" &&
              Boolean(project.before_image_url && project.after_image_url);
            const photos = getProjectPhotos(project);
            const coverUrl =
              project.after_image_url ||
              project.before_image_url ||
              photos[0] ||
              null;

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white text-left transition hover:border-[#1E5245]/50 hover:shadow-md"
              >
                {/* Cover thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                  {coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-stone-400">
                      尚無現場照片
                    </div>
                  )}

                  {/* Status pill */}
                  <span
                    className={`absolute left-2.5 top-2.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm ${meta.badgeClass}`}
                  >
                    {meta.label}
                  </span>

                  {/* Photo/Slider badge */}
                  {hasSlider ? (
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-stone-900/75 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                      <MoveHorizontal className="h-3 w-3" />
                      前後對比
                    </span>
                  ) : photos.length > 1 ? (
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-stone-900/75 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                      <Images className="h-3 w-3" />
                      {photos.length} 張照片
                    </span>
                  ) : null}
                </div>

                {/* Compact card body */}
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-stone-400">
                      <span>{project.category}</span>
                      <span className="tabular-nums">
                        {project.completed_date
                          ? `完工 ${project.completed_date}`
                          : project.reported_date}
                      </span>
                    </div>
                    <h2 className="line-clamp-2 text-sm font-bold leading-snug text-stone-900 group-hover:text-[#1E5245]">
                      {project.title}
                    </h2>
                    <p className="flex items-center gap-1 truncate text-xs text-stone-500">
                      <MapPin className="h-3 w-3 shrink-0 text-stone-400" />
                      <span className="truncate">{project.location}</span>
                    </p>
                  </div>

                  {/* Mini 3-step progress bar + cue */}
                  <div className="space-y-2 border-t border-stone-100 pt-3">
                    <div className="grid grid-cols-3 gap-1.5">
                      {STEPS.map((label, idx) => (
                        <div
                          key={label}
                          className={`h-1 rounded-full ${
                            idx <= meta.stepIndex
                              ? "bg-[#1E5245]"
                              : "bg-stone-200"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-stone-400">{meta.label}</span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-[#1E5245]">
                        查看詳情
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Detail Modal when a card is clicked */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <button
            type="button"
            aria-label="關閉視窗"
            onClick={() => setSelectedProject(null)}
            className="absolute inset-0 bg-stone-900/50 backdrop-blur-[2px]"
          />

          <div className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-white p-5 shadow-2xl sm:p-7 space-y-5">
            {(() => {
              const meta = STATUS_META[selectedProject.status];
              const hasSlider =
                selectedProject.status === "completed" &&
                Boolean(
                  selectedProject.before_image_url &&
                    selectedProject.after_image_url
                );
              const photos = !hasSlider
                ? getProjectPhotos(selectedProject)
                : [];
              const photoLabel =
                selectedProject.status === "received"
                  ? "現場狀況"
                  : selectedProject.status === "in_progress"
                  ? "處理中現場"
                  : "完工現場";

              return (
                <>
                  {/* Modal Header */}
                  <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-bold ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <span className="text-stone-500">
                          {selectedProject.category}
                        </span>
                        <span className="text-stone-300">·</span>
                        <span className="text-stone-400">
                          {selectedProject.completed_date
                            ? `完工 ${selectedProject.completed_date}`
                            : `立案 ${selectedProject.reported_date}`}
                        </span>
                      </div>
                      <h2
                        id="project-modal-title"
                        className="text-lg font-bold text-stone-900 sm:text-xl"
                      >
                        {selectedProject.title}
                      </h2>
                      <p className="flex items-center gap-1.5 text-xs text-stone-500">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                        {selectedProject.location}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
                      aria-label="關閉詳情"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* 3-step Progress Bar */}
                  <div className="grid grid-cols-3 gap-2">
                    {STEPS.map((label, idx) => {
                      const active = idx <= meta.stepIndex;
                      return (
                        <div key={label} className="space-y-1.5">
                          <div
                            className={`h-1.5 rounded-full ${
                              active ? "bg-[#1E5245]" : "bg-stone-200"
                            }`}
                          />
                          <p
                            className={`text-xs ${
                              active
                                ? "font-semibold text-stone-800"
                                : "text-stone-400"
                            }`}
                          >
                            {label}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Full Summary */}
                  <p className="text-sm leading-7 text-stone-600">
                    {selectedProject.summary}
                  </p>

                  {/* Photos or Before/After Slider */}
                  {hasSlider ? (
                    <BeforeAfterSlider
                      beforeUrl={selectedProject.before_image_url!}
                      afterUrl={selectedProject.after_image_url!}
                      title={selectedProject.title}
                    />
                  ) : photos.length > 0 ? (
                    <div
                      className={`grid gap-2.5 ${
                        photos.length >= 2 ? "sm:grid-cols-2" : "grid-cols-1"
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
                            alt={`${selectedProject.title} ${photoLabel} ${idx + 1}`}
                            className="h-60 w-full object-cover object-center sm:h-64"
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
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
