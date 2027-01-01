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

  let title = "安宜里最新訊息";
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
  if (/水溝|污水|清淤|排水|接管/.test(cleaned)) {
    category = "排水清淤";
  } else if (/路燈|照明|燈/.test(cleaned)) {
    category = "路燈照明";
  } else if (/路面|步道|人行道|坑洞|柏油|鋪面/.test(cleaned)) {
    category = "道路平整";
  } else if (/消毒|登革熱|噴藥|垃圾|清潔/.test(cleaned)) {
    category = "環境衛生";
  } else if (/防火巷|安全|反光鏡|交通/.test(cleaned)) {
    category = "公共安全";
  } else if (/停水|停電|施工|封路|颱風|防災/.test(cleaned)) {
    category = "民生提醒";
  } else if (/活動|健檢|疫苗|講座|課程|發放|禮金/.test(cleaned)) {
    category = "社區活動";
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

/**
 * Step 1 Menu: Draft Preview + Choose destination (最新公告 vs 里內改善 vs 取消)
 */
export function buildDraftPreviewFlex(draft: {
  id: string;
  title: string;
  content: string;
  category: string;
  image_url: string | null;
  gallery_urls?: string[] | null;
}) {
  const photoCount =
    draft.gallery_urls && draft.gallery_urls.length > 0
      ? draft.gallery_urls.length
      : draft.image_url
      ? 1
      : 0;

  const bubble: Record<string, unknown> = {
    type: "bubble",
    size: "mega",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#1E5245",
      paddingAll: "14px",
      contents: [
        {
          type: "text",
          text: "📝 草稿預覽（尚未發佈）",
          color: "#ffffff",
          weight: "bold",
          size: "sm",
        },
        {
          type: "text",
          text: `分類：${draft.category}${photoCount > 0 ? ` ｜ 已附 ${photoCount} 張照片` : ""}`,
          color: "#d1fae5",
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
          color: "#1c1917",
        },
        {
          type: "text",
          text: draft.content.slice(0, 260),
          size: "sm",
          color: "#57534e",
          wrap: true,
        },
        {
          type: "text",
          text: "💡 若還要補照片或文字，確認前直接再傳即可自動合併；準備好後請選擇要發佈到哪裡：",
          size: "xs",
          color: "#78716c",
          wrap: true,
          margin: "md",
        },
      ],
    },
    footer: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: [
        {
          type: "button",
          style: "primary",
          color: "#1E5245",
          action: {
            type: "postback",
            label: "📢 發佈到「最新公告」",
            data: `action=publish&draftId=${draft.id}`,
            displayText: "發佈到最新公告",
          },
        },
        {
          type: "button",
          style: "primary",
          color: "#0284c7",
          action: {
            type: "postback",
            label: "🛠️ 發佈到「里內改善」",
            data: `action=choose_imp&draftId=${draft.id}`,
            displayText: "發佈到里內改善",
          },
        },
        {
          type: "button",
          style: "secondary",
          action: {
            type: "postback",
            label: "❌ 取消草稿",
            data: `action=cancel&draftId=${draft.id}`,
            displayText: "取消草稿",
          },
        },
      ],
    },
  };

  const heroUrl = draft.gallery_urls?.[0] || draft.image_url;
  if (heroUrl) {
    bubble.hero = {
      type: "image",
      url: heroUrl,
      size: "full",
      aspectRatio: "16:10",
      aspectMode: "cover",
    };
  }

  return {
    type: "flex",
    altText: `草稿「${draft.title}」已暫存，請選擇發佈到最新公告或里內改善`,
    contents: bubble,
  };
}

/**
 * Step 2 Menu (for 里內改善): New case (已收到 / 處理中) vs Update existing case
 */
export function buildImprovementModeFlex(draftId: string, title: string) {
  return {
    type: "flex",
    altText: "請選擇要新開里內改善案件，或更新現有案件",
    contents: {
      type: "bubble",
      size: "mega",
      header: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#0284c7",
        paddingAll: "14px",
        contents: [
          {
            type: "text",
            text: "🛠️ 發佈到「里內改善」",
            color: "#ffffff",
            weight: "bold",
            size: "sm",
          },
          {
            type: "text",
            text: `草稿：${title.slice(0, 28)}`,
            color: "#e0f2fe",
            size: "xs",
            margin: "xs",
          },
        ],
      },
      body: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "text",
            text: "請問這是要「新開一個案件」，還是要「更新現有案件的進度／完工照」？",
            size: "sm",
            color: "#44403c",
            wrap: true,
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "primary",
            color: "#d97706",
            action: {
              type: "postback",
              label: "🆕 新開案件（狀態：已收到）",
              data: `action=imp_new_received&draftId=${draftId}`,
              displayText: "新開案件（已收到）",
            },
          },
          {
            type: "button",
            style: "primary",
            color: "#0284c7",
            action: {
              type: "postback",
              label: "🔧 新開案件（狀態：處理中）",
              data: `action=imp_new_progress&draftId=${draftId}`,
              displayText: "新開案件（處理中）",
            },
          },
          {
            type: "button",
            style: "primary",
            color: "#1E5245",
            action: {
              type: "postback",
              label: "🔄 更新現有案件進度／完工照",
              data: `action=imp_pick_list&draftId=${draftId}`,
              displayText: "更新現有案件",
            },
          },
          {
            type: "button",
            style: "secondary",
            action: {
              type: "postback",
              label: "❌ 取消",
              data: `action=cancel&draftId=${draftId}`,
              displayText: "取消",
            },
          },
        ],
      },
    },
  };
}

/**
 * Step 3 Menu: Pick which existing project to update
 */
export function buildSelectProjectFlex(
  draftId: string,
  projects: { id: string; title: string; status: string }[]
) {
  const statusMap: Record<string, string> = {
    received: "已收到",
    in_progress: "處理中",
    completed: "已完成",
  };

  const buttons = projects.slice(0, 6).map((p) => {
    const tag = statusMap[p.status] ?? p.status;
    const shortTitle = p.title.length > 14 ? p.title.slice(0, 14) + "…" : p.title;
    return {
      type: "button",
      style: "secondary",
      height: "sm",
      action: {
        type: "postback",
        label: `[${tag}] ${shortTitle}`,
        data: `action=imp_pick_one&draftId=${draftId}&projectId=${p.id}`,
        displayText: `選擇更新：${p.title}`,
      },
    };
  });

  return {
    type: "flex",
    altText: "請選擇要更新的里內改善案件",
    contents: {
      type: "bubble",
      size: "mega",
      header: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#1E5245",
        paddingAll: "14px",
        contents: [
          {
            type: "text",
            text: "🔄 請選擇要更新的案件",
            color: "#ffffff",
            weight: "bold",
            size: "sm",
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
            text: "點選下方要更新進度或補上完工照的案件：",
            size: "xs",
            color: "#57534e",
            wrap: true,
          },
          ...buttons,
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "button",
            style: "secondary",
            height: "sm",
            action: {
              type: "postback",
              label: "❌ 取消",
              data: `action=cancel&draftId=${draftId}`,
              displayText: "取消",
            },
          },
        ],
      },
    },
  };
}

/**
 * Step 4 Menu: Pick target status when updating an existing project
 */
export function buildUpdateStatusFlex(
  draftId: string,
  project: { id: string; title: string }
) {
  return {
    type: "flex",
    altText: `請選擇「${project.title}」要更新的狀態`,
    contents: {
      type: "bubble",
      size: "mega",
      header: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#1E5245",
        paddingAll: "14px",
        contents: [
          {
            type: "text",
            text: "請選擇更新後的狀態",
            color: "#ffffff",
            weight: "bold",
            size: "sm",
          },
          {
            type: "text",
            text: project.title,
            color: "#d1fae5",
            size: "xs",
            wrap: true,
            margin: "xs",
          },
        ],
      },
      body: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "text",
            text: "若選「已完成」且草稿有附照片，系統會自動設為完工後照片並開啟前後對比滑桿！",
            size: "xs",
            color: "#57534e",
            wrap: true,
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "primary",
            color: "#0284c7",
            action: {
              type: "postback",
              label: "🔧 更新為「處理中」",
              data: `action=imp_update_progress&draftId=${draftId}&projectId=${project.id}`,
              displayText: "更新為處理中",
            },
          },
          {
            type: "button",
            style: "primary",
            color: "#1E5245",
            action: {
              type: "postback",
              label: "✅ 更新為「已完成」（設為完工照）",
              data: `action=imp_update_done&draftId=${draftId}&projectId=${project.id}`,
              displayText: "更新為已完成",
            },
          },
          {
            type: "button",
            style: "secondary",
            action: {
              type: "postback",
              label: "❌ 取消",
              data: `action=cancel&draftId=${draftId}`,
              displayText: "取消",
            },
          },
        ],
      },
    },
  };
}
