import { NextRequest, NextResponse } from "next/server";
import {
  buildDraftPreviewFlex,
  buildImprovementModeFlex,
  buildSelectProjectFlex,
  buildUpdateStatusFlex,
  fetchLineImageBuffer,
  getAllowedLineUserIds,
  parseAnnouncementText,
  replyLineMessages,
  verifyLineSignature,
} from "@/lib/line";
import { getAdminSupabase } from "@/lib/supabase";

interface LineEvent {
  type: string;
  replyToken?: string;
  source?: {
    type?: string;
    userId?: string;
  };
  message?: {
    id: string;
    type: string;
    text?: string;
  };
  postback?: {
    data: string;
  };
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "An-Yi Village LINE Announcement Webhook",
  });
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-line-signature");

  if (!verifyLineSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid LINE signature" }, { status: 401 });
  }

  let payload: { events?: LineEvent[] };
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const events = payload.events ?? [];
  const allowedUsers = getAllowedLineUserIds();
  const supabase = getAdminSupabase();

  for (const event of events) {
    const userId = event.source?.userId;
    const replyToken = event.replyToken;

    if (!userId || !replyToken) continue;

    // 1. Setup helper: if whitelist is not configured yet, return the sender's userId
    if (allowedUsers.length === 0) {
      await replyLineMessages(replyToken, [
        {
          type: "text",
          text: `尚未設定白名單！\n您的 LINE User ID 為：\n${userId}\n\n請將此 ID 填入環境變數 LINE_ALLOWED_USER_IDS 後重新部署即可開始發佈公告。`,
        },
      ]);
      continue;
    }

    // 2. Whitelist protection: reject anyone not in LINE_ALLOWED_USER_IDS
    if (!allowedUsers.includes(userId)) {
      await replyLineMessages(replyToken, [
        {
          type: "text",
          text: "您好！此帳號為「高雄市三民區安宜里」里長專用公告發佈後台。\n若需里民服務或反映事項，請致電安宜里辦公室：07-3229596。",
        },
      ]);
      continue;
    }

    if (!supabase) {
      await replyLineMessages(replyToken, [
        {
          type: "text",
          text: "⚠️ 系統尚未設定 Supabase 環境變數（SUPABASE_SERVICE_ROLE_KEY），請通知管理員完成設定。",
        },
      ]);
      continue;
    }

    // 3. Handle Postback buttons (Announcements & Improvements menu state machine)
    if (event.type === "postback" && event.postback?.data) {
      const params = new URLSearchParams(event.postback.data);
      const action = params.get("action");
      const draftId = params.get("draftId");
      const projectId = params.get("projectId");

      if (!draftId || !action) continue;

      const { data: draft, error: draftErr } = await supabase
        .from("announcement_drafts")
        .select("*")
        .eq("id", draftId)
        .eq("line_user_id", userId)
        .single();

      if (draftErr || !draft) {
        await replyLineMessages(replyToken, [
          { type: "text", text: "找不到這則草稿，可能已過期或已處理。" },
        ]);
        continue;
      }

      if (draft.status !== "pending") {
        await replyLineMessages(replyToken, [
          {
            type: "text",
            text:
              draft.status === "published"
                ? "這則草稿已經發佈過囉！"
                : "這則草稿先前已經取消了。",
          },
        ]);
        continue;
      }

      const draftPhotos: string[] =
        Array.isArray(draft.gallery_urls) && draft.gallery_urls.length > 0
          ? draft.gallery_urls
          : draft.image_url
          ? [draft.image_url]
          : [];

      // Cancel
      if (action === "cancel") {
        await supabase
          .from("announcement_drafts")
          .update({ status: "cancelled" })
          .eq("id", draftId);

        await replyLineMessages(replyToken, [
          { type: "text", text: "👌 已取消這則草稿，不會發佈到安宜里網站。" },
        ]);
        continue;
      }

      // Publish to 最新公告
      if (action === "publish") {
        const { error: insertErr } = await supabase
          .from("announcements")
          .insert({
            title: draft.title,
            content: draft.content,
            category: draft.category,
            image_url: draftPhotos[0] || null,
            source: "line",
            published_at: new Date().toISOString(),
          });

        if (insertErr) {
          console.error("Failed to publish announcement:", insertErr.message);
          await replyLineMessages(replyToken, [
            { type: "text", text: "❌ 發佈公告失敗，請稍後再試。" },
          ]);
          continue;
        }

        await supabase
          .from("announcement_drafts")
          .update({ status: "published" })
          .eq("id", draftId);

        await replyLineMessages(replyToken, [
          {
            type: "text",
            text: `✅ 已成功發佈到「最新公告」！\n\n標題：${draft.title}\n查看網站：https://anyi-village-hub.vercel.app/announcements`,
          },
        ]);
        continue;
      }

      // Choose 里內改善 -> ask New vs Update existing
      if (action === "choose_imp") {
        await replyLineMessages(replyToken, [
          buildImprovementModeFlex(draft.id, draft.title),
        ]);
        continue;
      }

      // Create new improvement case (received or in_progress)
      if (action === "imp_new_received" || action === "imp_new_progress") {
        const targetStatus =
          action === "imp_new_received" ? "received" : "in_progress";
        const statusLabel = targetStatus === "received" ? "已收到" : "處理中";

        const { error: projErr } = await supabase.from("projects").insert({
          title: draft.title,
          location: "高雄市三民區安宜里",
          category: draft.category || "環境設施",
          status: targetStatus,
          summary: draft.content,
          before_image_url: draftPhotos[0] || null,
          after_image_url: null,
          gallery_urls: draftPhotos.length > 0 ? draftPhotos : null,
          reported_date: new Date().toISOString().slice(0, 10),
          completed_date: null,
        });

        if (projErr) {
          console.error("Failed to create project:", projErr.message);
          await replyLineMessages(replyToken, [
            { type: "text", text: "❌ 新增里內改善案件失敗，請稍後再試。" },
          ]);
          continue;
        }

        await supabase
          .from("announcement_drafts")
          .update({ status: "published" })
          .eq("id", draftId);

        await replyLineMessages(replyToken, [
          {
            type: "text",
            text: `✅ 已新增到「里內改善（${statusLabel}）」！\n\n案件：${draft.title}\n照片：${draftPhotos.length} 張\n查看網站：https://anyi-village-hub.vercel.app/projects`,
          },
        ]);
        continue;
      }

      // List existing projects to pick from
      if (action === "imp_pick_list") {
        const { data: openProjects } = await supabase
          .from("projects")
          .select("id, title, status")
          .neq("status", "completed")
          .order("reported_date", { ascending: false })
          .limit(6);

        let list = openProjects ?? [];
        if (list.length === 0) {
          const { data: allRecent } = await supabase
            .from("projects")
            .select("id, title, status")
            .order("reported_date", { ascending: false })
            .limit(6);
          list = allRecent ?? [];
        }

        if (list.length === 0) {
          await replyLineMessages(replyToken, [
            {
              type: "text",
              text: "目前還沒有任何現有的里內改善案件，請改選「新開案件」喔！",
            },
          ]);
          continue;
        }

        await replyLineMessages(replyToken, [
          buildSelectProjectFlex(draft.id, list),
        ]);
        continue;
      }

      // Picked one existing project -> ask target status (處理中 / 已完成)
      if (action === "imp_pick_one" && projectId) {
        const { data: proj } = await supabase
          .from("projects")
          .select("id, title")
          .eq("id", projectId)
          .single();

        if (!proj) {
          await replyLineMessages(replyToken, [
            { type: "text", text: "找不到該案件，可能已被刪除。" },
          ]);
          continue;
        }

        await replyLineMessages(replyToken, [
          buildUpdateStatusFlex(draft.id, proj),
        ]);
        continue;
      }

      // Apply update to existing project
      if (
        (action === "imp_update_progress" || action === "imp_update_done") &&
        projectId
      ) {
        const { data: existing } = await supabase
          .from("projects")
          .select("*")
          .eq("id", projectId)
          .single();

        if (!existing) {
          await replyLineMessages(replyToken, [
            { type: "text", text: "找不到該案件，無法更新。" },
          ]);
          continue;
        }

        const isDone = action === "imp_update_done";
        const todayStr = new Date().toISOString().slice(0, 10);

        // Append note if the user typed meaningful text (not the default photo placeholder)
        const isDefaultPhotoText =
          draft.content === "里長分享最新現場照片通知，請里民留意。";
        const updatedSummary = isDefaultPhotoText
          ? existing.summary
          : `${existing.summary}\n\n【${todayStr} 更新】${draft.content}`;

        const existingGallery: string[] = Array.isArray(existing.gallery_urls)
          ? existing.gallery_urls
          : existing.before_image_url
          ? [existing.before_image_url]
          : [];
        const mergedGallery = Array.from(
          new Set([...existingGallery, ...draftPhotos])
        );

        const updatePayload: Record<string, unknown> = {
          status: isDone ? "completed" : "in_progress",
          summary: updatedSummary,
          gallery_urls: mergedGallery.length > 0 ? mergedGallery : null,
          updated_at: new Date().toISOString(),
        };

        if (isDone) {
          updatePayload.completed_date = todayStr;
          if (draftPhotos.length > 0) {
            updatePayload.after_image_url = draftPhotos[0];
          }
        } else if (!existing.before_image_url && draftPhotos.length > 0) {
          updatePayload.before_image_url = draftPhotos[0];
        }

        const { error: updErr } = await supabase
          .from("projects")
          .update(updatePayload)
          .eq("id", projectId);

        if (updErr) {
          console.error("Failed to update project:", updErr.message);
          await replyLineMessages(replyToken, [
            { type: "text", text: "❌ 更新案件失敗，請稍後再試。" },
          ]);
          continue;
        }

        await supabase
          .from("announcement_drafts")
          .update({ status: "published" })
          .eq("id", draftId);

        const statusText = isDone ? "已完成" : "處理中";
        await replyLineMessages(replyToken, [
          {
            type: "text",
            text: `✅ 已更新「${existing.title}」為「${statusText}」！${
              isDone && draftPhotos.length > 0
                ? "\n✨ 已自動套用完工照，網站將顯示前後對比滑桿！"
                : ""
            }\n查看網站：https://anyi-village-hub.vercel.app/projects`,
          },
        ]);
      }
      continue;
    }

    // 4. Handle Text Message -> Merge into recent photo-only draft OR create new draft
    if (
      event.type === "message" &&
      event.message?.type === "text" &&
      event.message.text
    ) {
      const parsed = parseAnnouncementText(event.message.text);
      const fiveMinsAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();

      // If user sent photo(s) first and text second within 5 mins, merge text into that draft!
      const { data: recentPhotoDraft } = await supabase
        .from("announcement_drafts")
        .select("*")
        .eq("line_user_id", userId)
        .eq("status", "pending")
        .eq("title", "安宜里現場公告")
        .gte("created_at", fiveMinsAgo)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (recentPhotoDraft) {
        const { data: merged } = await supabase
          .from("announcement_drafts")
          .update({
            title: parsed.title,
            content: parsed.content,
            category: parsed.category,
          })
          .eq("id", recentPhotoDraft.id)
          .select("*")
          .single();

        if (merged) {
          await replyLineMessages(replyToken, [buildDraftPreviewFlex(merged)]);
          continue;
        }
      }

      const { data: draft, error } = await supabase
        .from("announcement_drafts")
        .insert({
          line_user_id: userId,
          title: parsed.title,
          content: parsed.content,
          category: parsed.category,
          image_url: null,
          gallery_urls: null,
          status: "pending",
        })
        .select("*")
        .single();

      if (error || !draft) {
        console.error("Failed to create text draft:", error?.message);
        await replyLineMessages(replyToken, [
          { type: "text", text: "建立草稿時發生錯誤，請稍後再試。" },
        ]);
        continue;
      }

      await replyLineMessages(replyToken, [buildDraftPreviewFlex(draft)]);
      continue;
    }

    // 5. Handle Image Message -> Upload to Supabase Storage & attach (supports multiple photos!)
    if (event.type === "message" && event.message?.type === "image") {
      const img = await fetchLineImageBuffer(event.message.id);
      if (!img) {
        await replyLineMessages(replyToken, [
          { type: "text", text: "讀取照片失敗，請重新傳送一次。" },
        ]);
        continue;
      }

      const ext = img.contentType.includes("png") ? "png" : "jpg";
      const filePath = `line/${Date.now()}-${event.message.id}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("village-media")
        .upload(filePath, img.buffer, {
          contentType: img.contentType,
          upsert: false,
        });

      if (uploadErr) {
        console.error("Supabase Storage upload failed:", uploadErr.message);
        await replyLineMessages(replyToken, [
          {
            type: "text",
            text: "照片上傳失敗，請確認 Supabase village-media 儲存空間已建立。",
          },
        ]);
        continue;
      }

      const { data: publicUrlData } = supabase.storage
        .from("village-media")
        .getPublicUrl(filePath);
      const imageUrl = publicUrlData.publicUrl;

      // Merge into any pending draft from the last 5 minutes (supports multi-photo!)
      const fiveMinsAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      const { data: recentDraft } = await supabase
        .from("announcement_drafts")
        .select("*")
        .eq("line_user_id", userId)
        .eq("status", "pending")
        .gte("created_at", fiveMinsAgo)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (recentDraft) {
        const existingGallery: string[] = Array.isArray(recentDraft.gallery_urls)
          ? recentDraft.gallery_urls
          : recentDraft.image_url
          ? [recentDraft.image_url]
          : [];
        const nextGallery = [...existingGallery, imageUrl];

        const { data: updatedDraft } = await supabase
          .from("announcement_drafts")
          .update({
            image_url: recentDraft.image_url || imageUrl,
            gallery_urls: nextGallery,
          })
          .eq("id", recentDraft.id)
          .select("*")
          .single();

        if (updatedDraft) {
          await replyLineMessages(replyToken, [
            buildDraftPreviewFlex(updatedDraft),
          ]);
          continue;
        }
      }

      // Otherwise create a standalone photo draft
      const { data: photoDraft } = await supabase
        .from("announcement_drafts")
        .insert({
          line_user_id: userId,
          title: "安宜里現場公告",
          content: "里長分享最新現場照片通知，請里民留意。",
          category: "里政公告",
          image_url: imageUrl,
          gallery_urls: [imageUrl],
          status: "pending",
        })
        .select("*")
        .single();

      if (photoDraft) {
        await replyLineMessages(replyToken, [buildDraftPreviewFlex(photoDraft)]);
      }
      continue;
    }

    // Ignore other unsupported message types (stickers, audio, etc.)
    await replyLineMessages(replyToken, [
      {
        type: "text",
        text: "目前支援「傳送文字」或「傳送照片」來建立草稿喔！（貼圖與語音不會觸發發佈）",
      },
    ]);
  }

  return NextResponse.json({ ok: true });
}
