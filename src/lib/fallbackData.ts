import type { Announcement, ProjectItem } from "./types";

export const FALLBACK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-fire-lane-notice",
    title: "屋後溝（防火巷）請勿堆放雜物提醒",
    content:
      "各位鄉親好友您好：屋後溝（防火巷）請勿堆放雜物，以免妨礙防火逃生。拜託，謝謝，感恩！",
    category: "公共安全",
    image_url: "/announcements/fire-lane-notice.jpg",
    source: "line",
    is_pinned: true,
    published_at: "2026-12-23T15:20:00+08:00",
  },
  {
    id: "demo-ann-1",
    title: "安宜里數位服務站正式上線！",
    content:
      "各位安宜里的好鄰居大家好！為了讓年輕朋友與大家更快掌握里內大小事，我們推出了「安宜里數位服務站」。未來登革熱噴藥、免費健檢、活動與補助資訊都會第一時間由里長透過 LINE 同步發佈在這裡，也歡迎大家把常見問題懶人包轉傳給家裡長輩！",
    category: "重要公告",
    image_url: null,
    source: "line",
    is_pinned: false,
    published_at: new Date().toISOString(),
  },
  {
    id: "demo-ann-2",
    title: "登革熱防治提醒：雨後請落實「巡、倒、清、刷」",
    content:
      "近期午後容易有陣雨，請各位里民協助巡視陽台、花盆底盤、頂樓及騎樓容器，清除積水避免孳生病媒蚊。若發現公共區域水溝積水或髒亂，歡迎隨時致電安宜里辦公室（07-3229596）。",
    category: "環境衛生",
    image_url: null,
    source: "line",
    is_pinned: false,
    published_at: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: "demo-ann-3",
    title: "安宜里活動中心社區長輩免費血壓量測與健康諮詢",
    content:
      "每週三上午 09:00–11:00 於安宜里活動中心（自立一路535號）提供免費血壓量測與衛生宣導，歡迎各位長輩相揪來坐坐聊天、顧健康！",
    category: "社區活動",
    image_url: null,
    source: "line",
    is_pinned: false,
    published_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
];

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: "proj-sewer-inspection",
    title: "屋後溝污水用戶未接管現場會勘",
    location: "同盟二路 111 號、113 號暨哈爾濱街 399 巷 6 號、8 號",
    category: "污水接管",
    status: "in_progress",
    summary:
      "針對屋後溝污水用戶尚未接管問題，里長周黃俊宇會同相關單位、議員服務團隊及周邊住戶完成現場會勘，持續協調後續接管與改善作業。",
    before_image_url: "/projects/sewer-inspection-2.jpg",
    after_image_url: null,
    gallery_urls: [
      "/projects/sewer-inspection-2.jpg",
      "/projects/sewer-inspection-1.jpg",
      "/projects/sewer-inspection-3.jpg",
    ],
    reported_date: "2026-12-23",
    completed_date: null,
  },
  {
    id: "proj-panhua-bikepath",
    title: "盤花公園旁腳踏車步道鋪面破損修繕",
    location: "同盟二路上盤花公園旁腳踏車步道",
    category: "道路平整",
    status: "received",
    summary:
      "已收到通報愛河畔腳踏車步道多處磚面破損碎裂、橋下引道銜接處鋪面龜裂下陷並出現高低差，容易影響騎乘與行人通行安全，已列入會勘改善項目。",
    before_image_url: "/projects/panhua-bikepath-1.jpg",
    after_image_url: null,
    gallery_urls: [
      "/projects/panhua-bikepath-1.jpg",
      "/projects/panhua-bikepath-2.jpg",
    ],
    reported_date: "2026-12-23",
    completed_date: null,
  },
  {
    id: "demo-proj-1",
    title: "綏遠二街巷弄側溝清淤與蓋板更新",
    location: "綏遠二街 110 巷口周邊",
    category: "排水清淤",
    status: "completed",
    summary:
      "接獲里民反映雨天積水與異味問題，會同三民區公所及環保局完成側溝高壓清淤並更換破損水溝蓋，大幅改善排水效率。",
    before_image_url: "/demo/drain-before.svg",
    after_image_url: "/demo/drain-after.svg",
    reported_date: "2026-11-28",
    completed_date: "2026-12-16",
  },
  {
    id: "demo-proj-2",
    title: "十全二路周邊夜間照明路燈升級 LED",
    location: "十全二路與哈爾濱街周邊巷弄",
    category: "路燈照明",
    status: "completed",
    summary:
      "針對通學與夜間通勤暗角，爭取將老舊鈉氣燈全面汰換為高亮度 LED 節能路燈，提升晚歸里民與學生通行安全。",
    before_image_url: "/demo/light-before.svg",
    after_image_url: "/demo/light-after.svg",
    reported_date: "2026-11-12",
    completed_date: "2026-12-08",
  },
  {
    id: "demo-proj-3",
    title: "自立一路人行道鋪面平整改善工程",
    location: "自立一路 520 號至活動中心前",
    category: "道路平整",
    status: "in_progress",
    summary:
      "已與養工處完成現場會勘，針對樹根隆起與不平整磚面排定重新鋪設，施工期間請行經里民注意安全。",
    before_image_url: "/demo/sidewalk-progress.svg",
    after_image_url: null,
    reported_date: "2026-12-12",
    completed_date: null,
  },
  {
    id: "demo-proj-4",
    title: "興安街轉角增設廣角反光鏡評估",
    location: "興安街 37 巷轉角處",
    category: "交通安全",
    status: "received",
    summary:
      "已收到里民通報該巷口視線死角問題，預計本週與交通局及里幹事安排現場會勘評估設置點位。",
    before_image_url: "/demo/mirror-received.svg",
    after_image_url: null,
    reported_date: "2026-12-20",
    completed_date: null,
  },
];
