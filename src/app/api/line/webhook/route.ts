import { NextRequest, NextResponse } from "next/server";
import {
  buildDraftPreviewFlex,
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

    // 3. Handle Postback buttons: [✅ 確認發佈] or [❌ 取消]
    if (event.type === "postback" && event.postback?.data) {
      const params = new URLSearchParams(event.postback.data);
      const action = params.get("action");
      const draftId = params.get("draftId");

      if (!draftId || (action !== "publish" && action !== "cancel")) {
        continue;
      }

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
                ? "這則公告已經發佈過囉！"
                : "這則草稿先前已經取消了。",
          },
        ]);
        continue;
      }

      if (action === "cancel") {
        await supabase
          .from("announcement_drafts")
          .update({ status: "cancelled" })
          .eq("id", draftId);

        await replyLineMessages(replyToken, [
          { type: "text", text: "👌 已取消這則草稿，不會發佈到安宜里官網。" },
        ]);
        continue;
      }

      if (action === "publish") {
        const { error: insertErr } = await supabase
          .from("announcements")
          .insert({
            title: draft.title,
            content: draft.content,
            category: draft.category,
            image_url: draft.image_url,
            source: "line",
            published_at: new Date().toISOString(),
          });

        if (insertErr) {
          console.error("Failed to publish announcement:", insertErr.message);
          await replyLineMessages(replyToken, [
            { type: "text", text: "❌ 發佈失敗，請稍後再試或通知管理員檢查資料庫。" },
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
            text: `✅ 已成功發佈到「安宜里數位服務站」官網！\n\n標題：${draft.title}`,
          },
        ]);
      }
      continue;
    }

    // 4. Handle Text Message -> Save draft & reply Flex Message preview
    if (event.type === "message" && event.message?.type === "text" && event.message.text) {
      const parsed = parseAnnouncementText(event.message.text);

      const { data: draft, error } = await supabase
        .from("announcement_drafts")
        .insert({
          line_user_id: userId,
          title: parsed.title,
          content: parsed.content,
          category: parsed.category,
          image_url: null,
          status: "pending",
        })
        .select("*")
        .single();

      if (error || !draft) {
        console.error("Failed to create text draft:", error?.message);
        await replyLineMessages(replyToken, [
          { type: "text", text: "建立公告草稿時發生錯誤，請稍後再試。" },
        ]);
        continue;
      }

      await replyLineMessages(replyToken, [buildDraftPreviewFlex(draft)]);
      continue;
    }

    // 5. Handle Image Message -> Upload to Supabase Storage & attach/create draft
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
          { type: "text", text: "照片上傳失敗，請確認 Supabase village-media 儲存空間已建立。" },
        ]);
        continue;
      }

      const { data: publicUrlData } = supabase.storage
        .from("village-media")
        .getPublicUrl(filePath);
      const imageUrl = publicUrlData.publicUrl;

      // If there's a pending draft from the last 5 minutes without an image, attach to it
      const fiveMinsAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      const { data: recentDraft } = await supabase
        .from("announcement_drafts")
        .select("*")
        .eq("line_user_id", userId)
        .eq("status", "pending")
        .is("image_url", null)
        .gte("created_at", fiveMinsAgo)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (recentDraft) {
        const { data: updatedDraft } = await supabase
          .from("announcement_drafts")
          .update({ image_url: imageUrl })
          .eq("id", recentDraft.id)
          .select("*")
          .single();

        if (updatedDraft) {
          await replyLineMessages(replyToken, [buildDraftPreviewFlex(updatedDraft)]);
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
        text: "目前支援「傳送文字」或「傳送照片」來建立公告草稿喔！（貼圖與語音不會觸發發佈）",
      },
    ]);
  }

  return NextResponse.json({ ok: true });
}
