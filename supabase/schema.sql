-- ============================================================
-- 高雄市三民區安宜里數位服務站 - Supabase 資料庫結構
-- 請在 Supabase Dashboard -> SQL Editor 中貼上並執行一次
-- ============================================================

-- 1. 最新公告（由爸爸 LINE 後台確認發佈，或管理員新增）
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  category text not null default '里政公告',
  image_url text,
  source text not null default 'line',
  is_pinned boolean not null default false,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 2. LINE 公告草稿暫存（防呆機制：爸爸傳訊息後先存草稿，按「確認發佈」才正式上架）
create table if not exists public.announcement_drafts (
  id uuid primary key default gen_random_uuid(),
  line_user_id text not null,
  title text not null,
  content text not null,
  category text not null default '里政公告',
  image_url text,
  gallery_urls text[],
  status text not null default 'pending' check (status in ('pending', 'published', 'cancelled')),
  created_at timestamptz not null default now()
);

-- 3. 透明政績進度牆（案件狀態：received -> in_progress -> completed）
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  location text not null,
  category text not null default '環境設施',
  status text not null default 'received' check (status in ('received', 'in_progress', 'completed')),
  summary text not null,
  before_image_url text,
  after_image_url text,
  gallery_urls text[],
  reported_date date not null default current_date,
  completed_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 開啟 Row Level Security (RLS)
alter table public.announcements enable row level security;
alter table public.announcement_drafts enable row level security;
alter table public.projects enable row level security;

-- 公開讀取政策（里民可以免費瀏覽公告與政績進度）
drop policy if exists "Public can read announcements" on public.announcements;
create policy "Public can read announcements"
  on public.announcements for select
  using (true);

drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects"
  on public.projects for select
  using (true);

-- announcement_drafts 僅供後端 service_role 存取，不開放公開讀取

-- 建立圖片儲存空間 Bucket（用於 LINE 傳的照片與政績對比照）
insert into storage.buckets (id, name, public)
values ('village-media', 'village-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read village-media" on storage.objects;
create policy "Public read village-media"
  on storage.objects for select
  using (bucket_id = 'village-media');

-- 初始範例資料（可在正式上線後從 /admin 或 Supabase 刪除或修改）
insert into public.announcements (title, content, category, image_url, is_pinned, published_at)
values
  (
    '屋後溝（防火巷）請勿堆放雜物提醒',
    '各位鄉親好友您好：屋後溝（防火巷）請勿堆放雜物，以免妨礙防火逃生。拜託，謝謝，感恩！',
    '公共安全',
    '/announcements/fire-lane-notice.jpg',
    true,
    now()
  ),
  (
    '安宜里數位服務站正式上線！',
    '各位安宜里的好鄰居大家好！為了讓年輕朋友與大家更快掌握里內大小事，我們推出了「安宜里數位服務站」。未來登革熱噴藥、免費健檢、活動與補助資訊都會第一時間同步更新在這裡，也歡迎大家把常見問題懶人包轉傳給家裡長輩！',
    '重要公告',
    null,
    false,
    now() - interval '1 day'
  ),
  (
    '登革熱防治提醒：雨後請落實「巡、倒、清、刷」',
    '近日午後容易有陣雨，請各位里民協助巡視陽台、花盆底盤、頂樓及騎樓容器，清除積水避免孳生病媒蚊。若發現公共區域水溝積水或髒亂，歡迎隨時聯絡里辦公室（07-3229596）。',
    '環境衛生',
    null,
    false,
    now() - interval '2 days'
  );

insert into public.projects (title, location, category, status, summary, before_image_url, after_image_url, gallery_urls, reported_date, completed_date)
values
  (
    '屋後溝污水用戶未接管現場會勘',
    '同盟二路 111 號、113 號暨哈爾濱街 399 巷 6 號、8 號',
    '污水接管',
    'in_progress',
    '針對屋後溝污水用戶尚未接管問題，里長周黃俊宇會同相關單位、議員服務團隊及周邊住戶完成現場會勘，持續協調後續接管與改善作業。',
    '/projects/sewer-inspection-2.jpg',
    null,
    array['/projects/sewer-inspection-2.jpg', '/projects/sewer-inspection-1.jpg', '/projects/sewer-inspection-3.jpg'],
    current_date,
    null
  ),
  (
    '盤花公園旁腳踏車步道鋪面破損修繕',
    '同盟二路上盤花公園旁腳踏車步道',
    '道路平整',
    'received',
    '已收到通報愛河畔腳踏車步道多處磚面破損碎裂、橋下引道銜接處鋪面龜裂下陷並出現高低差，容易影響騎乘與行人通行安全，已列入會勘改善項目。',
    '/projects/panhua-bikepath-1.jpg',
    null,
    array['/projects/panhua-bikepath-1.jpg', '/projects/panhua-bikepath-2.jpg'],
    current_date,
    null
  ),
  (
    '綏遠二街巷弄側溝清淤與蓋板更新',
    '綏遠二街 110 巷口周邊',
    '排水清淤',
    'completed',
    '接獲里民反映雨天積水與異味問題，會同三民區公所及環保局完成側溝高壓清淤並更換破損水溝蓋，大幅改善排水效率。',
    '/demo/drain-before.svg',
    '/demo/drain-after.svg',
    null,
    current_date - 25,
    current_date - 6
  ),
  (
    '十全二路周邊夜間照明路燈升級 LED',
    '十全二路與哈爾濱街周邊巷弄',
    '路燈照明',
    'completed',
    '針對通學與夜間通勤暗角，爭取將老舊鈉氣燈全面汰換為高亮度 LED 節能路燈，提升晚歸里民與學生通行安全。',
    '/demo/light-before.svg',
    '/demo/light-after.svg',
    null,
    current_date - 40,
    current_date - 14
  ),
  (
    '自立一路人行道鋪面平整改善工程',
    '自立一路 520 號至活動中心前',
    '道路平整',
    'in_progress',
    '已與養工處完成現場會勘，針對樹根隆起與不平整磚面排定重新鋪設，施工期間請行經里民注意安全。',
    '/demo/sidewalk-progress.svg',
    null,
    null,
    current_date - 10,
    null
  ),
  (
    '興安街轉角增設廣角反光鏡評估',
    '興安街 37 巷轉角處',
    '交通安全',
    'received',
    '已收到里民通報該巷口視線死角問題，預計本週與交通局及里幹事安排現場會勘評估設置點位。',
    '/demo/mirror-received.svg',
    null,
    null,
    current_date - 2,
    null
  );
