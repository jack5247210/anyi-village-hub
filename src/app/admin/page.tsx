"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Lock, Plus, Trash2, Upload } from "lucide-react";
import type { Announcement, ProjectItem, ProjectStatus } from "@/lib/types";

interface SystemStatus {
  supabaseConfigured: boolean;
  lineConfigured: boolean;
  lineWhitelistCount: number;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [statusInfo, setStatusInfo] = useState<SystemStatus | null>(null);

  // New project form
  const [projTitle, setProjTitle] = useState("");
  const [projLocation, setProjLocation] = useState("");
  const [projCategory, setProjCategory] = useState("道路平整");
  const [projStatus, setProjStatus] = useState<ProjectStatus>("received");
  const [projSummary, setProjSummary] = useState("");
  const [projGallery, setProjGallery] = useState<string[]>([]);
  const [projAfter, setProjAfter] = useState("");

  // New announcement form
  const [annTitle, setAnnTitle] = useState("");
  const [annCategory, setAnnCategory] = useState("里政公告");
  const [annContent, setAnnContent] = useState("");
  const [annImage, setAnnImage] = useState("");
  const [annPinned, setAnnPinned] = useState(false);

  const loadData = async (pwd: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/data", {
        headers: { "x-admin-password": pwd },
      });
      const json = await res.json();
      if (json.systemStatus) setStatusInfo(json.systemStatus);
      if (!res.ok) {
        setError(json.error || "登入失敗");
        setAuthed(false);
      } else {
        setAnnouncements(json.announcements);
        setProjects(json.projects);
        setAuthed(true);
      }
    } catch {
      setError("連線發生錯誤");
    } finally {
      setLoading(false);
    }
  };

  const uploadPhoto = async (
    file: File,
    folder: "projects" | "announcements"
  ): Promise<string | null> => {
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: { "x-admin-password": password },
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "照片上傳失敗");
        return null;
      }
      return json.url as string;
    } catch {
      setError("照片上傳連線錯誤");
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleProjectFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const url = await uploadPhoto(file, "projects");
      if (url) urls.push(url);
    }
    if (urls.length > 0) {
      setProjGallery((prev) => [...prev, ...urls]);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({
        type: "project",
        title: projTitle,
        location: projLocation,
        category: projCategory,
        status: projStatus,
        summary: projSummary,
        before_image_url: projGallery[0] || null,
        after_image_url: projAfter || null,
        gallery_urls: projGallery.length > 0 ? projGallery : null,
      }),
    });
    if (res.ok) {
      setProjTitle("");
      setProjLocation("");
      setProjSummary("");
      setProjGallery([]);
      setProjAfter("");
      await loadData(password);
    }
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({
        type: "announcement",
        title: annTitle,
        category: annCategory,
        content: annContent,
        image_url: annImage || null,
        is_pinned: annPinned,
      }),
    });
    if (res.ok) {
      setAnnTitle("");
      setAnnContent("");
      setAnnImage("");
      setAnnPinned(false);
      await loadData(password);
    }
  };

  const handleStatusChange = async (id: string, status: ProjectStatus) => {
    await fetch("/api/admin/data", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ type: "project", id, status }),
    });
    await loadData(password);
  };

  const handleUploadAfterForExisting = async (id: string, file: File | null) => {
    if (!file) return;
    const url = await uploadPhoto(file, "projects");
    if (!url) return;
    await fetch("/api/admin/data", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({
        type: "project",
        id,
        status: "completed",
        after_image_url: url,
      }),
    });
    await loadData(password);
  };

  const handleDelete = async (type: "announcement" | "project", id: string) => {
    if (!confirm("確定要刪除這筆資料嗎？")) return;
    await fetch(`/api/admin/data?type=${type}&id=${id}`, {
      method: "DELETE",
      headers: { "x-admin-password": password },
    });
    await loadData(password);
  };

  const webhookUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/line/webhook`
      : "/api/line/webhook";

  return (
    <div className="min-h-screen bg-[#F8F7F4] px-5 py-8 text-[#1C1917] sm:px-6">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5245] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            返回安宜里生活服務
          </Link>
          <span className="text-xs text-stone-400">管理員維護後台</span>
        </div>

        {!authed ? (
          <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-stone-900">
              <Lock className="h-5 w-5 text-[#1E5245]" />
              <h1 className="text-lg font-bold">輸入管理員密碼</h1>
            </div>
            <p className="text-xs leading-relaxed text-stone-500">
              密碼對應環境變數 <code>ADMIN_PASSWORD</code>。爸爸平時直接用 LINE
              發公告，這裡方便你上傳里內改善照片、更新完工狀態或刪除誤發公告。
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loadData(password);
              }}
              className="space-y-3"
            >
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="請輸入 ADMIN_PASSWORD"
                required
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E5245]"
              />
              {error && (
                <p className="text-xs font-medium text-rose-600">{error}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#1E5245] py-2.5 text-sm font-medium text-white transition hover:bg-[#173f35] disabled:opacity-50"
              >
                {loading ? "驗證中…" : "進入管理後台"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* System Status Panel */}
            {statusInfo && (
              <section className="rounded-2xl border border-stone-200 bg-white p-5 space-y-3">
                <h2 className="text-sm font-bold text-stone-900">系統連線狀態</h2>
                <div className="grid gap-3 text-xs sm:grid-cols-3">
                  <div className="rounded-xl bg-[#F8F7F4] p-3">
                    <p className="text-stone-400">Supabase 資料庫</p>
                    <p className="mt-1 flex items-center gap-1.5 font-semibold text-stone-800">
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          statusInfo.supabaseConfigured
                            ? "text-[#1E5245]"
                            : "text-stone-300"
                        }`}
                      />
                      {statusInfo.supabaseConfigured ? "已連線" : "未設定"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8F7F4] p-3">
                    <p className="text-stone-400">爸爸專屬 LINE 後台</p>
                    <p className="mt-1 flex items-center gap-1.5 font-semibold text-stone-800">
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          statusInfo.lineConfigured
                            ? "text-[#1E5245]"
                            : "text-stone-300"
                        }`}
                      />
                      {statusInfo.lineConfigured
                        ? `已設定（白名單 ${statusInfo.lineWhitelistCount} 人）`
                        : "尚未填入 LINE 金鑰"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8F7F4] p-3">
                    <p className="text-stone-400">LINE Webhook 網址</p>
                    <p className="mt-1 truncate font-mono text-[11px] text-stone-700">
                      {webhookUrl}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {error && (
              <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </p>
            )}

            {/* 1. Projects Management */}
            <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
              <h2 className="text-base font-bold text-stone-900">
                1. 里內改善進度管理
              </h2>

              <form
                onSubmit={handleAddProject}
                className="grid gap-3 rounded-xl bg-[#F8F7F4] p-4 sm:grid-cols-2"
              >
                <input
                  required
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="案件標題（例：盤花公園旁步道破損修繕）"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  required
                  value={projLocation}
                  onChange={(e) => setProjLocation(e.target.value)}
                  placeholder="地點（例：同盟二路上盤花公園旁）"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  value={projCategory}
                  onChange={(e) => setProjCategory(e.target.value)}
                  placeholder="分類（道路平整／污水接管／排水清淤／路燈照明）"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
                />
                <select
                  value={projStatus}
                  onChange={(e) =>
                    setProjStatus(e.target.value as ProjectStatus)
                  }
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="received">已收到</option>
                  <option value="in_progress">處理中</option>
                  <option value="completed">已完成</option>
                </select>

                {/* Direct multi-photo uploader for site / before photos */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:border-[#1E5245]">
                    <Upload className="h-3.5 w-3.5" />
                    {uploading
                      ? "照片上傳中…"
                      : "上傳現場照片／改善前照片（可多選）"}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploading}
                      onChange={(e) => handleProjectFiles(e.target.files)}
                      className="hidden"
                    />
                  </label>
                  {projGallery.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {projGallery.map((url, idx) => (
                        <div key={url} className="relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={url}
                            alt={`已上傳 ${idx + 1}`}
                            className="h-16 w-16 rounded-lg border border-stone-200 object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setProjGallery((prev) =>
                                prev.filter((u) => u !== url)
                              )
                            }
                            className="absolute -right-1.5 -top-1.5 rounded-full bg-stone-900 px-1.5 text-[10px] text-white"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Optional After photo uploader for completed cases */}
                {projStatus === "completed" && (
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:border-[#1E5245]">
                      <Upload className="h-3.5 w-3.5" />
                      {projAfter ? "已上傳改善後照片（點此更換）" : "上傳改善後照片（用於左右對比滑桿）"}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploading}
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await uploadPhoto(f, "projects");
                          if (url) setProjAfter(url);
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}

                <textarea
                  required
                  rows={2}
                  value={projSummary}
                  onChange={(e) => setProjSummary(e.target.value)}
                  placeholder="進度說明…"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm sm:col-span-2"
                />
                <button
                  type="submit"
                  disabled={uploading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E5245] py-2 text-sm font-medium text-white hover:bg-[#173f35] disabled:opacity-50 sm:col-span-2"
                >
                  <Plus className="h-4 w-4" />
                  新增里內改善案件
                </button>
              </form>

              <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-bold text-stone-900">
                        {p.title}
                      </p>
                      <p className="text-xs text-stone-500">{p.location}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={p.status}
                        onChange={(e) =>
                          handleStatusChange(
                            p.id,
                            e.target.value as ProjectStatus
                          )
                        }
                        className="rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium"
                      >
                        <option value="received">已收到</option>
                        <option value="in_progress">處理中</option>
                        <option value="completed">已完成</option>
                      </select>

                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1 text-xs text-stone-600 hover:border-[#1E5245] hover:text-[#1E5245]">
                        <Upload className="h-3 w-3" />
                        補完工照
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleUploadAfterForExisting(
                              p.id,
                              e.target.files?.[0] ?? null
                            )
                          }
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => handleDelete("project", p.id)}
                        className="rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600"
                        aria-label="刪除案件"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 2. Announcements Management */}
            <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
              <h2 className="text-base font-bold text-stone-900">
                2. 最新公告管理（爸爸用 LINE 發的也會同步顯示）
              </h2>

              <form
                onSubmit={handleAddAnnouncement}
                className="grid gap-3 rounded-xl bg-[#F8F7F4] p-4 sm:grid-cols-2"
              >
                <input
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="公告標題"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value)}
                  placeholder="分類（公共安全／環境衛生／社區活動）"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  placeholder="公告內文…"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm sm:col-span-2"
                />
                <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-[#1E5245]">
                    <Upload className="h-3.5 w-3.5" />
                    {annImage ? "已附加照片（點此更換）" : "附加公告照片（選填）"}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadPhoto(f, "announcements");
                        if (url) setAnnImage(url);
                      }}
                      className="hidden"
                    />
                  </label>
                  <label className="flex items-center gap-2 text-xs text-stone-600">
                    <input
                      type="checkbox"
                      checked={annPinned}
                      onChange={(e) => setAnnPinned(e.target.checked)}
                    />
                    置頂此公告
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={uploading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-stone-900 py-2 text-sm font-medium text-white hover:bg-stone-800 disabled:opacity-50 sm:col-span-2"
                >
                  <Plus className="h-4 w-4" />
                  手動新增公告
                </button>
              </form>

              <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
                {announcements.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-stone-900">
                        {a.title}
                      </p>
                      <p className="text-xs text-stone-500">
                        {a.category} ・ 來源：
                        {a.source === "line" ? "爸爸 LINE 後台" : "網頁管理"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete("announcement", a.id)}
                      className="rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="刪除公告"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
