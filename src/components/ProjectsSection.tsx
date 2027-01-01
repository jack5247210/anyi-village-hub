"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Maximize2,
  MoveHorizontal,
  X,
} from "lucide-react";
import type { ProjectItem, ProjectStatus } from "@/lib/types";
import BeforeAfterSlider from "./BeforeAfterSlider";
import ImageLightbox, { type LightboxImage } from "./ImageLightbox";

const STATUS_META: Record<
  ProjectStatus,
  { label: string; badgeClass: string; stepIndex: number }
> = {
  received: {
    label: "已收到",
    badgeClass:
      "bg-[var(--color-received-bg)] text-[var(--color-received-text)] border-[#C9D4DF]",
    stepIndex: 0,
  },
  in_progress: {
    label: "處理中",
    badgeClass:
      "bg-[var(--color-progress-bg)] text-[var(--color-progress-text)] border-[#E9D196]",
    stepIndex: 1,
  },
  completed: {
    label: "已完成",
    badgeClass: "bg-[#E6F4EC] text-[var(--color-done)] border-[#B7DFC8]",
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
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightbox, setLightbox] = useState<{
    images: LightboxImage[];
    initialIndex: number;
  } | null>(null);

  const openProject = (project: ProjectItem) => {
    setActivePhotoIndex(0);
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lightbox) setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject, lightbox]);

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
    <div className="space-y-6 text-left">
      <header className="space-y-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <h1 className="text-[28px] font-bold leading-snug text-[var(--color-text)]">
            里內改善
          </h1>
          <p className="mt-2 text-[16px] text-[var(--color-text-muted)]">
            點選任一案件卡片，即可查看詳細進度與現場照片。
          </p>
        </div>

        {/* Status Filter Buttons (>= 48px height) */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: "all", label: `全部（${counts.all}）` },
              { key: "completed", label: `已完成（${counts.completed}）` },
              { key: "in_progress", label: `處理中（${counts.in_progress}）` },
              { key: "received", label: `已收到（${counts.received}）` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`min-h-[48px] rounded-[8px] border px-4 text-[16px] font-bold ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {filtered.length === 0 ? (
        <p className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-[18px] text-[var(--color-text-muted)]">
          目前沒有此狀態的案件。
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                onClick={() => openProject(project)}
                className="flex flex-col overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] text-left hover:border-[var(--color-primary)]"
              >
                {/* Fixed 4:3 Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg)]">
                  {coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverUrl}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[15px] text-[var(--color-text-muted)]">
                      尚無現場照片
                    </div>
                  )}

                  {hasSlider ? (
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-[8px] bg-[var(--color-text)]/85 px-2 py-1 text-[15px] font-medium text-white">
                      <MoveHorizontal className="h-4 w-4" />
                      前後對比
                    </span>
                  ) : photos.length > 1 ? (
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-[8px] bg-[var(--color-text)]/85 px-2 py-1 text-[15px] font-medium text-white">
                      <Images className="h-4 w-4" />
                      {photos.length} 張
                    </span>
                  ) : null}
                </div>

                {/* Unified Card Body: Status -> Title -> Location -> Date */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <div className="space-y-2">
                    <div>
                      <span
                        className={`inline-block rounded-[8px] border px-2.5 py-0.5 text-[15px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <h2 className="text-[20px] font-bold leading-snug text-[var(--color-text)]">
                      {project.title}
                    </h2>

                    <p className="flex items-start gap-1.5 text-[15px] leading-snug text-[var(--color-text-muted)]">
                      <MapPin className="mt-1 h-4 w-4 shrink-0" />
                      <span>{project.location}</span>
                    </p>
                  </div>

                  <p className="border-t border-[var(--color-border)] pt-2 text-[15px] text-[var(--color-text-muted)]">
                    {project.completed_date
                      ? `完工日期：${project.completed_date}`
                      : `立案日期：${project.reported_date}`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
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
            className="absolute inset-0 bg-black/50"
          />

          <div className="relative z-10 max-h-[88vh] w-full max-w-[720px] overflow-y-auto rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6 space-y-6">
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
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-block rounded-[8px] border px-2.5 py-0.5 text-[15px] font-bold ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <span className="text-[15px] text-[var(--color-text-muted)]">
                          分類：{selectedProject.category}
                        </span>
                      </div>

                      <h2
                        id="project-modal-title"
                        className="text-[22px] font-bold leading-snug text-[var(--color-text)]"
                      >
                        {selectedProject.title}
                      </h2>

                      <p className="flex items-start gap-1.5 text-[16px] text-[var(--color-text-muted)]">
                        <MapPin className="mt-1 h-4 w-4 shrink-0" />
                        <span>{selectedProject.location}</span>
                      </p>

                      <p className="text-[15px] text-[var(--color-text-muted)]">
                        {selectedProject.completed_date
                          ? `完工日期：${selectedProject.completed_date}`
                          : `立案日期：${selectedProject.reported_date}`}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-[8px] border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-bg)]"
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
                        <div key={label} className="space-y-1">
                          <div
                            className={`h-2 rounded-[8px] ${
                              active
                                ? "bg-[var(--color-primary)]"
                                : "bg-[var(--color-received-bg)]"
                            }`}
                          />
                          <p
                            className={`text-[15px] ${
                              active
                                ? "font-bold text-[var(--color-text)]"
                                : "text-[var(--color-text-muted)]"
                            }`}
                          >
                            {label}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <p className="whitespace-pre-line text-[18px] leading-[1.7] text-[var(--color-text)]">
                    {selectedProject.summary}
                  </p>

                  {hasSlider ? (
                    <div className="space-y-3">
                      <BeforeAfterSlider
                        beforeUrl={selectedProject.before_image_url!}
                        afterUrl={selectedProject.after_image_url!}
                        title={selectedProject.title}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            images: [
                              {
                                url: selectedProject.before_image_url!,
                                caption: `${selectedProject.title}（改善前）`,
                              },
                              {
                                url: selectedProject.after_image_url!,
                                caption: `${selectedProject.title}（改善後）`,
                              },
                            ],
                            initialIndex: 0,
                          })
                        }
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border border-[var(--color-primary)] bg-[var(--color-card)] px-4 text-[16px] font-bold text-[var(--color-primary)] hover:bg-[var(--color-bg)]"
                      >
                        <Maximize2 className="h-4 w-4 shrink-0" />
                        <span>點開放大看原圖（改善前／改善後）</span>
                      </button>
                    </div>
                  ) : photos.length > 0 ? (
                    (() => {
                      const safeIndex = Math.min(
                        activePhotoIndex,
                        photos.length - 1
                      );
                      const currentUrl = photos[safeIndex];
                      const lightboxImages: LightboxImage[] = photos.map(
                        (url, i) => ({
                          url,
                          caption: `${selectedProject.title}（${photoLabel} ${i + 1}）`,
                        })
                      );

                      return (
                        <div className="space-y-3">
                          {/* Main Photo Frame with Left/Right Arrows & Click-to-Zoom */}
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)]">
                            <button
                              type="button"
                              onClick={() =>
                                setLightbox({
                                  images: lightboxImages,
                                  initialIndex: safeIndex,
                                })
                              }
                              className="group block h-full w-full cursor-zoom-in"
                              aria-label={`放大檢視第 ${safeIndex + 1} 張照片`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={currentUrl}
                                alt={`${selectedProject.title} ${photoLabel} ${safeIndex + 1}`}
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--color-text)]/85 px-3 py-1.5 text-[15px] font-bold text-white group-hover:bg-[var(--color-primary)]">
                                <Maximize2 className="h-4 w-4" />
                                <span>點圖放大</span>
                              </span>
                            </button>

                            <span className="pointer-events-none absolute left-2 top-2 rounded-[8px] bg-[var(--color-text)]/85 px-2.5 py-1 text-[15px] font-medium text-white">
                              {photoLabel}
                              {photos.length > 1
                                ? ` ${safeIndex + 1} / ${photos.length}`
                                : ""}
                            </span>

                            {photos.length > 1 && (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActivePhotoIndex(
                                      (safeIndex - 1 + photos.length) %
                                        photos.length
                                    )
                                  }
                                  aria-label="上一張照片"
                                  className="absolute left-2 top-1/2 inline-flex min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-[8px] bg-[var(--color-text)]/80 text-white hover:bg-[var(--color-primary)]"
                                >
                                  <ChevronLeft className="h-6 w-6" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActivePhotoIndex(
                                      (safeIndex + 1) % photos.length
                                    )
                                  }
                                  aria-label="下一張照片"
                                  className="absolute right-2 top-1/2 inline-flex min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-[8px] bg-[var(--color-text)]/80 text-white hover:bg-[var(--color-primary)]"
                                >
                                  <ChevronRight className="h-6 w-6" />
                                </button>
                              </>
                            )}
                          </div>

                          {/* Thumbnail Strip when Multiple Photos */}
                          {photos.length > 1 && (
                            <div className="flex flex-wrap gap-2">
                              {photos.map((url, idx) => (
                                <button
                                  key={url}
                                  type="button"
                                  onClick={() => setActivePhotoIndex(idx)}
                                  aria-label={`切換到第 ${idx + 1} 張照片`}
                                  className={`h-16 w-20 overflow-hidden rounded-[8px] border-2 ${
                                    idx === safeIndex
                                      ? "border-[var(--color-primary)]"
                                      : "border-[var(--color-border)] opacity-75 hover:opacity-100"
                                  }`}
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={url}
                                    alt={`${selectedProject.title} 縮圖 ${idx + 1}`}
                                    className="h-full w-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })()
                  ) : null}
                </>
              );
            })()}
          </div>
        </div>
      )}

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          initialIndex={lightbox.initialIndex}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
