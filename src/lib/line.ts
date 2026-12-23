import crypto from "crypto";

const LINE_API_BASE = "https://api.line.me/v2/bot";
const LINE_DATA_BASE = "https://api-data.line.me/v2/bot";

export function verifyLineSignature(
  rawBody: string,
  signature: string | null
): boolean {
  const channelSecret = process.env.LINE_CHANNEL_SECRET;
  if (!channelSecret || !signature) return false;

  const expected = crypto
    .createHmac("sha256", channelSecret)
    .update(rawBody)
    .digest("base64");

  const expectedBuf = Buffer.from(expected, "utf8");
  const signatureBuf = Buffer.from(signature, "utf8");
  if (expectedBuf.length !== signatureBuf.length) return false;

  return crypto.timingSafeEqual(expectedBuf, signatureBuf);
}

export function getAllowedLineUserIds(): string[] {
  const raw = process.env.LINE_ALLOWED_USER_IDS || "";
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

export function parseAnnouncementText(rawText: string): {
  title: string;
  content: string;
  category: string;
} {
  const cleaned = rawText.trim();
  const lines = cleaned
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let title = "安宜里最新公告";
  let content = cleaned;

  if (lines.length >= 2) {
    title = lines[0].slice(0, 40);
    content = lines.slice(1).join("\n");
  } else if (cleaned.length <= 28) {
    title = cleaned;
    content = cleaned;
  } else {
    title = cleaned.slice(0, 22) + "…";
    content = cleaned;
  }

  let category = "里政公告";
  if (/消毒|登革熱|噴藥|水溝|垃圾|清潔/.test(cleaned)) {
    category = "環境衛生";
  } else if (/停水|停電|施工|封路|颱風|防災/.test(cleaned)) {
    category = "民生提醒";
  } else if (/活動|健檢|疫苗|講座|課程|發放|禮金/.test(cleaned)) {
    category = "社區活動";
  } else if (/緊急|重要/.test(cleaned)) {
    category = "重要公告";
  }

  return { title, content, category };
}

export async function replyLineMessages(
  replyToken: string,
  messages: unknown[]
): Promise<void> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) {
    console.error("Missing LINE_CHANNEL_ACCESS_TOKEN");
    return;
  }

  const res = await fetch(`${LINE_API_BASE}/message/reply`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ replyToken, messages }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("LINE reply failed:", res.status, errText);
  }
}

export async function fetchLineImageBuffer(
  messageId: string
): Promise<{ buffer: Buffer; contentType: string } | null> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) return null;

  const res = await fetch(`${LINE_DATA_BASE}/message/${messageId}/content`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    console.error("Failed to download LINE image:", res.status);
    return null;
  }

  const contentType = res.headers.get("content-type") || "image/jpeg";
  const arrayBuffer = await res.arrayBuffer();
  return { buffer: Buffer.from(arrayBuffer), contentType };
}

export function buildDraftPreviewFlex(draft: {
  id: string;
  title: string;
  content: string;
  category: string;
  image_url: string | null;
}) {
  const bubble: Record<string, unknown> = {
    type: "bubble",
    size: "mega",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#0f766e",
      paddingAll: "14px",
      contents: [
        {
          type: "text",
          text: "📢 公告草稿預覽（尚未發佈）",
          color: "#ffffff",
          weight: "bold",
          size: "sm",
        },
        {
          type: "text",
          text: `分類：${draft.category}`,
          color: "#ccfbf1",
          size: "xs",
          margin: "xs",
        },
      ],
    },
    body: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: [
        {
          type: "text",
          text: draft.title,
          weight: "bold",
          size: "md",
          wrap: true,
          color: "#0f172a",
        },
        {
          type: "text",
          text: draft.content.slice(0, 300),
          size: "sm",
          color: "#475569",
          wrap: true,
        },
        {
          type: "text",
          text: "💡 若要附圖，請在確認前直接再傳一張照片即可自動合併。",
          size: "xs",
          color: "#64748b",
          wrap: true,
          margin: "md",
        },
      ],
    },
    footer: {
      type: "box",
      layout: "horizontal",
      spacing: "sm",
      contents: [
        {
          type: "button",
          style: "primary",
          color: "#0d9488",
          action: {
            type: "postback",
            label: "✅ 確認發佈",
            data: `action=publish&draftId=${draft.id}`,
            displayText: "確認發佈這則公告",
          },
        },
        {
          type: "button",
          style: "secondary",
          action: {
            type: "postback",
            label: "❌ 取消",
            data: `action=cancel&draftId=${draft.id}`,
            displayText: "取消公告草稿",
          },
        },
      ],
    },
  };

  if (draft.image_url) {
    bubble.hero = {
      type: "image",
      url: draft.image_url,
      size: "full",
      aspectRatio: "16:10",
      aspectMode: "cover",
    };
  }

  return {
    type: "flex",
    altText: `確定要發佈公告「${draft.title}」到安宜里官網嗎？`,
    contents: bubble,
  };
}
