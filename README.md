# 高雄市三民區安宜里｜數位服務站

專為**高雄市三民區安宜里**打造的現代化里政數位服務站（手機優先 Web App + 爸爸專用 LINE 公告後台）。

## 功能一覽

1. **最新公告（爸爸專屬 LINE 後台同步）**
   - 爸爸用手機傳文字或照片到專屬 LINE 聊天室，系統會先驗證 **身分白名單**（僅限爸爸與管理員的 LINE User ID）。
   - 傳送後不會直接上架，而是回傳 **草稿預覽卡片**，附上 `[✅ 確認發佈]` 與 `[❌ 取消]` 防呆按鈕，點確認才正式發佈到官網。
   - 若傳完文字想補一張照片，5 分鐘內直接傳照片會自動合併到同一則草稿。
2. **透明政績進度牆**
   - 清楚標示案件狀態：`已收到` → `處理中` → `已完成`。
   - 完工案件支援 **Before / After 手指左右拖曳滑桿對比**。
3. **安宜里互動生活地圖（Leaflet + OpenStreetMap）**
   - 內建高雄市三民區安宜里真實地點（里辦公處、安宜里活動中心、十全國小避難所、三民區公所、垃圾車清運點、YouBike、AED、免費飲水機與公共廁所）。
   - 支援分類篩選與 **一鍵開啟 Google Maps 導航**。
   - 點位資料集中於 `src/data/mapPoints.ts`，維護輕鬆。
4. **常見問題與補助懶人包**
   - 內建高雄市低收入戶、重陽節敬老禮金、長照 2.0、育兒津貼、大型家具清運、路燈／水溝通報等白話整理（集中於 `src/data/faqs.ts`）。
   - 每個問題附帶 **可勾選的必備文件 CheckList**、**承辦單位一鍵撥號** 與 **「分享到 LINE 給家人」** 按鈕。
5. **管理員快速維護頁 (`/admin`)**
   - 透過密碼保護，方便你隨時新增／更新政績進度、替換完工對比照，或刪除誤發公告。

---

## 本地啟動預覽

```bash
npm install
npm run dev
```

開啟瀏覽器前往 `http://localhost:3000` 即可操作完整網站（未設定 Supabase 前會自動顯示安宜里預設真實資料）。

---

## 免費上線設定步驟（Vercel + Supabase + LINE）

### 步驟 1：建立 Supabase 資料庫（免費）
1. 前往 [Supabase](https://supabase.com/) 建立一個新專案。
2. 左側點選 **SQL Editor**，把本專案的 `supabase/schema.sql` 內容全部貼上並點擊 **Run**。
3. 到 **Project Settings → API** 記下：
   - `Project URL` → 填入 `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → 填入 `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret key` → 填入 `SUPABASE_SERVICE_ROLE_KEY`

### 步驟 2：部署到 Vercel（免費）
1. 將專案推送到 GitHub。
2. 到 [Vercel](https://vercel.com/) 匯入該 GitHub 專案，將 `.env.example` 中的環境變數填入 Vercel Settings → Environment Variables（`ADMIN_PASSWORD` 可自訂一組管理密碼）。
3. 部署完成後，你會得到一個專屬網址（例如 `https://anyi-village.vercel.app`）。

### 步驟 3：串接爸爸專屬 LINE 後台（免費）
1. 到 [LINE Developers Console](https://developers.line.biz/) 建立一個 **Messaging API Channel**。
2. 記下 **Channel secret**（填入 `LINE_CHANNEL_SECRET`）與 **Channel access token**（填入 `LINE_CHANNEL_ACCESS_TOKEN`）。
3. 在 LINE Messaging API 設定頁中：
   - 將 **Webhook URL** 設為：`https://你的Vercel網址/api/line/webhook`
   - 開啟 **Use webhook**
   - 到 LINE Official Account Manager 關閉「自動回應訊息（Auto-reply messages）」，避免干擾。
4. **取得爸爸跟你的 LINE User ID（免寫程式技巧）**：
   - 先把 `LINE_ALLOWED_USER_IDS` 留空，用爸爸跟你自己的手機加這個機器人好友並各傳一句「你好」。
   - 機器人會自動回覆你們各自的 `LINE User ID`（例如 `U1234...`）。
   - 把這兩個 ID 用逗號隔開填入 Vercel 的 `LINE_ALLOWED_USER_IDS` 並重新部署，白名單防呆即生效！
