import { NextRequest, NextResponse } from "next/server";
import { getAllowedLineUserIds } from "@/lib/line";
import { getAdminSupabase } from "@/lib/supabase";

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const provided = req.headers.get("x-admin-password");
  return provided === expected;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: "密碼錯誤或尚未設定環境變數 ADMIN_PASSWORD" },
      { status: 401 }
    );
  }

  const systemStatus = {
    supabaseConfigured: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
        process.env.SUPABASE_SERVICE_ROLE_KEY
    ),
    lineConfigured: Boolean(
      process.env.LINE_CHANNEL_SECRET && process.env.LINE_CHANNEL_ACCESS_TOKEN
    ),
    lineWhitelistCount: getAllowedLineUserIds().length,
  };

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json(
      {
        error: "尚未設定 Supabase 環境變數（SUPABASE_SERVICE_ROLE_KEY）",
        systemStatus,
      },
      { status: 503 }
    );
  }

  const [annRes, projRes] = await Promise.all([
    supabase
      .from("announcements")
      .select("*")
      .order("is_pinned", { ascending: false })
      .order("published_at", { ascending: false })
      .limit(50),
    supabase
      .from("projects")
      .select("*")
      .order("reported_date", { ascending: false })
      .limit(50),
  ]);

  return NextResponse.json({
    announcements: annRes.data ?? [],
    projects: projRes.data ?? [],
    systemStatus,
  });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "未授權存取" }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "尚未設定 Supabase" }, { status: 503 });
  }

  const body = await req.json();

  if (body.type === "announcement") {
    const { data, error } = await supabase
      .from("announcements")
      .insert({
        title: body.title,
        content: body.content,
        category: body.category || "里政公告",
        image_url: body.image_url || null,
        is_pinned: Boolean(body.is_pinned),
        source: "admin",
        published_at: new Date().toISOString(),
      })
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ data });
  }

  if (body.type === "project") {
    const galleryUrls: string[] | null =
      Array.isArray(body.gallery_urls) && body.gallery_urls.length > 0
        ? body.gallery_urls
        : null;

    const { data, error } = await supabase
      .from("projects")
      .insert({
        title: body.title,
        location: body.location,
        category: body.category || "環境設施",
        status: body.status || "received",
        summary: body.summary,
        before_image_url: body.before_image_url || galleryUrls?.[0] || null,
        after_image_url: body.after_image_url || null,
        gallery_urls: galleryUrls,
        reported_date:
          body.reported_date || new Date().toISOString().slice(0, 10),
        completed_date:
          body.status === "completed"
            ? body.completed_date || new Date().toISOString().slice(0, 10)
            : null,
      })
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ data });
  }

  return NextResponse.json({ error: "無效的資料類型" }, { status: 400 });
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "未授權存取" }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "尚未設定 Supabase" }, { status: 503 });
  }

  const body = await req.json();

  if (body.type === "project" && body.id) {
    const updatePayload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (body.status) {
      updatePayload.status = body.status;
      updatePayload.completed_date =
        body.status === "completed"
          ? new Date().toISOString().slice(0, 10)
          : null;
    }
    if (typeof body.before_image_url === "string") {
      updatePayload.before_image_url = body.before_image_url || null;
    }
    if (typeof body.after_image_url === "string") {
      updatePayload.after_image_url = body.after_image_url || null;
    }
    if (Array.isArray(body.gallery_urls)) {
      updatePayload.gallery_urls =
        body.gallery_urls.length > 0 ? body.gallery_urls : null;
    }

    const { data, error } = await supabase
      .from("projects")
      .update(updatePayload)
      .eq("id", body.id)
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ data });
  }

  return NextResponse.json({ error: "無效的更新請求" }, { status: 400 });
}

export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "未授權存取" }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "尚未設定 Supabase" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");

  if (!id || (type !== "announcement" && type !== "project")) {
    return NextResponse.json({ error: "參數不完整" }, { status: 400 });
  }

  const table = type === "announcement" ? "announcements" : "projects";
  const { error } = await supabase.from(table).delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
