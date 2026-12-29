export type MapCategory =
  | "garbage"
  | "aed"
  | "shelter"
  | "water"
  | "restroom"
  | "youbike";

export type GarbageTripId = 1 | 2 | 3;

export interface MapPoint {
  id: string;
  name: string;
  categories: MapCategory[];
  subLabel: string;
  address: string;
  lat: number;
  lng: number;
  schedule?: string;
  phone?: string;
  description: string;
  /** Official Kaohsiung EPA trip number (1=下午, 2=傍晚主力, 3=夜間) */
  garbageTrip?: GarbageTripId;
  routeOrder?: number;
  routeTime?: string;
  /** Whether to also show in the "全部點位" overview (keeps overview uncluttered) */
  showInAll?: boolean;
}

export const MAP_CATEGORIES: {
  key: "all" | MapCategory;
  label: string;
  color: string;
}[] = [
  { key: "all", label: "全部點位", color: "#1E5245" },
  { key: "garbage", label: "垃圾車路線", color: "#d97706" },
  { key: "aed", label: "AED 急救設備", color: "#dc2626" },
  { key: "shelter", label: "緊急避難點", color: "#ea580c" },
  { key: "water", label: "免費飲水機", color: "#0891b2" },
  { key: "restroom", label: "免費廁所", color: "#65a30d" },
  { key: "youbike", label: "YouBike", color: "#475569" },
];

export const GARBAGE_TRIPS: {
  id: GarbageTripId;
  label: string;
  timeRange: string;
  count: number;
  summary: string;
}[] = [
  {
    id: 1,
    label: "第 1 車次（下午）",
    timeRange: "16:05–16:13",
    count: 3,
    summary: "同盟二路沿線（客家文物館 → 公賣局配銷所 → 興安街口）",
  },
  {
    id: 2,
    label: "第 2 車次（傍晚主力）",
    timeRange: "18:32–19:34",
    count: 26,
    summary: "北平二街 → 興安街 → 漢口街 → 哈爾濱街 → 察哈爾二街 → 自立一路 → 唐山街",
  },
  {
    id: 3,
    label: "第 3 車次（夜間）",
    timeRange: "21:12–21:19",
    count: 4,
    summary: "綏遠二街 180、196 號 → 宣化街 142、109 號",
  },
];

export const SHELTER_SOURCE_INFO = {
  npaTitle: "內政部警政署「防空疏散避難專區」",
  npaUrl: "https://adr.npa.gov.tw/adr-web/Map_Shelter.html?ll=22.6490,120.2982&z=16",
  kcgTitle: "高雄市里政資訊網「里民防災卡」",
  kcgUrl: "https://mvillagesvc.kcg.gov.tw/KcgVillage/Prevention/Detail?area=05&division=60",
  precinct: "高雄市政府警察局三民第一分局",
  note: "防空避難室（5 處，合計容納 1,788 人）資料來源為內政部警政署；防災收容點（2 處）與疏散指引來源為高雄市政府民政局「里民防災卡」。防空避難室平時多屬大樓地下室，僅於防空警報發布或演習管制期間開放。",
  guides: [
    { type: "地震", rule: "前往空曠或公園疏散為主" },
    { type: "風水災", rule: "就地或前往高處避難為主" },
    { type: "海嘯", rule: "向東往內陸高處避難" },
  ],
  emergencyCenters: [
    { name: "三民區緊急應變中心", phone: "07-3229575" },
    { name: "高雄市災害應變中心", phone: "07-8136119" },
    { name: "里長 周黃俊宇（市話）", phone: "07-3229596" },
    { name: "里長 周黃俊宇（手機）", phone: "0972-003776" },
    { name: "警察局", phone: "110" },
    { name: "消防局", phone: "119" },
    { name: "市民服務電話", phone: "1999" },
    { name: "台電障礙台", phone: "1911" },
    { name: "自來水公司", phone: "1910" },
    { name: "中華電信", phone: "123" },
  ],
  airRaidGuidePoster: "/guides/air-raid-guide.jpg",
  airRaidSituations: [
    {
      place: "室內",
      items: [
        "遠離外牆與門窗，並就地保護頭部。",
        "位於高樓層之民眾，立即下移至較低樓層避難。",
      ],
    },
    {
      place: "戶外",
      items: [
        "市區戶外：儘速進入最近建築物避難。",
        "空曠地區：立即就地掩蔽並採取防護姿勢（橋墩、地下道、涵洞等）。",
      ],
    },
    {
      place: "車上",
      items: [
        "能安全下車時：儘速下車進入最近建築物避難；若附近無建築物，立即下車找尋掩蔽物並採取防護姿勢。",
        "無法下車時：將身體壓低至車窗以下，並就地保護頭部。",
      ],
    },
  ],
  airRaidPrinciples: [
    "1. 地下優於地上",
    "2. 室內優於室外",
    "3. 遠離外牆門窗",
    "4. 避開危險物品",
  ],
  airRaidPosture: [
    "1. 趴下降低高度",
    "2. 保護頭部",
    "3. 背對爆炸",
    "4. 穩定靜止，等待機會移動",
  ],
};

export const GARBAGE_ROUTE_INFO = {
  dataSource: "高雄市政府環境保護局開放資料（三民西區・第七責任區・安宜里）",
  teamName: "高雄市環保局三民西區清潔隊",
  teamPhone: "07-3164347",
  teamAddress: "高雄市三民區察哈爾二街99號",
  generalDays: "週一、二、四、五、六（週三、週日固定停收）",
  recycleDays: "資源回收日：週一、週四",
  liveTrackerUrl: "https://ksepb.kcg.gov.tw/",
  note: "資料來源為高雄市政府環保局「高雄市三民西區垃圾清運路線及時間」官方開放資料（安宜里共 33 個清運點、分 3 個車次）。實際到達時間可能因路況略有誤差，建議提前 5 分鐘等候。",
};

function makeGarbageStop(
  trip: GarbageTripId,
  order: number,
  time: string,
  place: string,
  lat: number,
  lng: number,
  showInAll = false
): MapPoint {
  return {
    id: `garbage-t${trip}-s${order}`,
    name: `${order}. ${place}`,
    categories: ["garbage"],
    subLabel: `第${trip}車次 ${time}`,
    address: `高雄市三民區${place.replace(/\(.*?\)/g, "")}`,
    lat,
    lng,
    garbageTrip: trip,
    routeOrder: order,
    routeTime: time,
    schedule: `一般垃圾：週一、二、四、五、六 ${time}（週三、日停收）｜資源回收：週一、四`,
    description: `高雄市政府環保局三民西區第七責任區（第 ${trip} 車次）第 ${order} 站，表定停留時間 ${time}。`,
    showInAll,
  };
}

export const MAP_POINTS: MapPoint[] = [
  // =========================================================================
  // 垃圾車官方路線：第 1 車次（下午 16:05–16:13，共 3 站）
  // =========================================================================
  makeGarbageStop(1, 1, "16:05-16:07", "同盟二路215號(客家文物館)", 22.6512, 120.2968, true),
  makeGarbageStop(1, 2, "16:08-16:09", "同盟二路147號(公賣局配銷所)", 22.65105, 120.2979),
  makeGarbageStop(1, 3, "16:10-16:13", "同盟二路與興安街口", 22.65095, 120.29848),

  // =========================================================================
  // 垃圾車官方路線：第 2 車次（傍晚主力 18:32–19:34，共 26 站）
  // =========================================================================
  makeGarbageStop(2, 1, "18:32-18:35", "北平二街122號", 22.65055, 120.29865, true),
  makeGarbageStop(2, 2, "18:35-18:38", "興安街89巷口", 22.65025, 120.29843),
  makeGarbageStop(2, 3, "18:38-18:41", "興安街65巷口", 22.64961, 120.29837),
  makeGarbageStop(2, 4, "18:41-18:43", "興安街37巷口", 22.64896, 120.29832),
  makeGarbageStop(2, 5, "18:43-18:46", "興安街13巷口", 22.64832, 120.29827),
  makeGarbageStop(2, 6, "18:46-18:48", "興安街13巷與漢口街口", 22.64838, 120.29742),
  makeGarbageStop(2, 7, "18:48-18:50", "漢口街與宣化街口", 22.64872, 120.29745),
  makeGarbageStop(2, 8, "18:50-18:53", "漢口街與綏遠二街口", 22.64932, 120.29748),
  makeGarbageStop(2, 9, "18:53-18:55", "漢口街與興安街65巷口", 22.64965, 120.29751),
  makeGarbageStop(2, 10, "18:55-18:57", "漢口街與唐山街口", 22.64995, 120.29754),
  makeGarbageStop(2, 11, "18:57-18:59", "漢口街與興安街89巷口", 22.65028, 120.29757),
  makeGarbageStop(2, 12, "19:00-19:02", "北平二街155號", 22.6505, 120.2976),
  makeGarbageStop(2, 13, "19:03-19:05", "同盟路109號", 22.65085, 120.2992),
  makeGarbageStop(2, 14, "19:06-19:09", "哈爾濱街385巷口", 22.65015, 120.29958),
  makeGarbageStop(2, 15, "19:09-19:11", "哈爾濱街367巷口", 22.64951, 120.29953),
  makeGarbageStop(2, 16, "19:11-19:14", "哈爾濱街345巷口", 22.64887, 120.29948),
  makeGarbageStop(2, 17, "19:14-19:16", "哈爾濱街225巷口", 22.64823, 120.29943),
  makeGarbageStop(2, 18, "19:17-19:18", "察哈爾二街196號", 22.64758, 120.29845),
  makeGarbageStop(2, 19, "19:18-19:21", "察哈爾二街289巷口", 22.64755, 120.29715),
  makeGarbageStop(2, 20, "19:21-19:23", "自立一路484號", 22.6484, 120.29635),
  makeGarbageStop(2, 21, "19:23-19:25", "自立一路與綏遠二街口", 22.64935, 120.29642),
  makeGarbageStop(2, 22, "19:25-19:27", "自立一路542號", 22.65045, 120.29648),
  makeGarbageStop(2, 23, "19:27-19:29", "北平二街195號", 22.65042, 120.2967),
  makeGarbageStop(2, 24, "19:30-19:32", "唐山街62號", 22.64995, 120.29695),
  makeGarbageStop(2, 25, "19:32-19:33", "唐山街36號", 22.64993, 120.29795),
  makeGarbageStop(2, 26, "19:33-19:34", "唐山街1號", 22.6499, 120.29915),

  // =========================================================================
  // 垃圾車官方路線：第 3 車次（夜間 21:12–21:19，共 4 站）
  // =========================================================================
  makeGarbageStop(3, 1, "21:12-21:13", "綏遠二街180號", 22.64932, 120.2972, true),
  makeGarbageStop(3, 2, "21:13-21:15", "綏遠二街196號", 22.64933, 120.29675),
  makeGarbageStop(3, 3, "21:16-21:18", "宣化街142號", 22.64872, 120.29705),
  makeGarbageStop(3, 4, "21:18-21:19", "宣化街109號", 22.6487, 120.2979),

  // === 緊急避難點（含內政部警政署列管防空避難室 5 處 + 防災收容所 2 處） ===
  {
    id: "npa-shelter-xing-an-85",
    name: "防空避難室｜興安街 85 號大樓",
    categories: ["shelter"],
    subLabel: "防空避難室・容納 1,046 人",
    address: "高雄市三民區興安街85號",
    lat: 22.650124,
    lng: 120.29885,
    schedule: "地下 1、2 樓（防空警報發布或演習管制時開放）",
    description:
      "安宜里容納人數最多之列管防空避難處所（編號 P05A11511622，轄管：三民第一分局）。資料來源：內政部警政署防空疏散避難專區。",
    showInAll: true,
  },
  {
    id: "npa-shelter-chahaer-132",
    name: "防空避難室｜察哈爾二街 132 號公寓",
    categories: ["shelter"],
    subLabel: "防空避難室・容納 399 人",
    address: "高雄市三民區察哈爾二街132號",
    lat: 22.64805,
    lng: 120.299645,
    schedule: "地下 1 樓（防空警報發布或演習管制時開放）",
    description:
      "列管防空避難處所（編號 P05A11511572，轄管：三民第一分局）。資料來源：內政部警政署防空疏散避難專區。",
    showInAll: true,
  },
  {
    id: "npa-shelter-zili-542-1",
    name: "防空避難室｜上京正居（自立一路 542-1 號）",
    categories: ["shelter"],
    subLabel: "防空避難室・容納 220 人",
    address: "高雄市三民區自立一路542-1號",
    lat: 22.650252,
    lng: 120.297091,
    schedule: "地下 1 樓（防空警報發布或演習管制時開放）",
    description:
      "列管防空避難處所（編號 P05A11511563，轄管：三民第一分局）。資料來源：內政部警政署防空疏散避難專區。",
    showInAll: true,
  },
  {
    id: "npa-shelter-hankou-342",
    name: "防空避難室｜宿善大廈（漢口街 342 號）",
    categories: ["shelter"],
    subLabel: "防空避難室・容納 80 人",
    address: "高雄市三民區漢口街342號",
    lat: 22.650328,
    lng: 120.297965,
    schedule: "地下 1 樓（防空警報發布或演習管制時開放）",
    description:
      "列管防空避難處所（編號 P05A11511590，轄管：三民第一分局）。資料來源：內政部警政署防空疏散避難專區。",
    showInAll: true,
  },
  {
    id: "npa-shelter-xing-an-20",
    name: "防空避難室｜興安街 20 號公寓",
    categories: ["shelter"],
    subLabel: "防空避難室・容納 43 人",
    address: "高雄市三民區興安街20號",
    lat: 22.648671,
    lng: 120.29899,
    schedule: "地下 1 樓（防空警報發布或演習管制時開放）",
    description:
      "列管防空避難處所（編號 P05A11511576，轄管：三民第一分局）。資料來源：內政部警政署防空疏散避難專區。",
    showInAll: true,
  },
  {
    id: "shelter-activity-center",
    name: "安宜里活動中心（防災收容處所）",
    categories: ["shelter"],
    subLabel: "防災收容・地震／風水災／海嘯",
    address: "高雄市三民區自立一路535號",
    lat: 22.650353,
    lng: 120.296483,
    phone: "07-3229476",
    schedule: "適用災害：地震、風水災、海嘯",
    description:
      "安宜里指定防災避難收容處所。資料來源：高雄市政府民政局「高雄市里政資訊網・里民防災卡」。",
    showInAll: true,
  },
  {
    id: "shelter-shiquan-school",
    name: "高雄市三民區十全國民小學（防災收容處所）",
    categories: ["shelter", "aed"],
    subLabel: "防災收容・地震／風水災／海嘯・AED",
    address: "高雄市三民區十全二路162號",
    lat: 22.646713,
    lng: 120.298714,
    schedule: "適用災害：地震、風水災、海嘯；校內警衛室周邊設有 AED",
    description:
      "安宜里指定大型防災避難收容處所，校內同步配備公共 AED 急救設備。資料來源：高雄市政府民政局「高雄市里政資訊網・里民防災卡」。",
    showInAll: true,
  },

  // === AED 急救設備 ===
  {
    id: "aed-district-office",
    name: "三民區行政中心（1樓大廳 AED）",
    categories: ["aed"],
    subLabel: "AED 急救設備",
    address: "高雄市三民區哈爾濱街215號1樓大廳",
    lat: 22.64775,
    lng: 120.29995,
    schedule: "週一至週五 08:00–17:30",
    description:
      "行政中心一樓大廳設有公共 AED（自動體外心臟電擊去顫器），緊急時可撥打 119 同步指引。",
    showInAll: true,
  },

  // === 免費飲水機 & 免費廁所 ===
  {
    id: "water-restroom-district-office",
    name: "三民區行政中心（飲水機・公廁）",
    categories: ["water", "restroom"],
    subLabel: "飲水機 / 無障礙公廁",
    address: "高雄市三民區哈爾濱街215號",
    lat: 22.64755,
    lng: 120.2997,
    schedule: "週一至週五 08:00–17:30",
    description:
      "政府機關大樓各洽公樓層均設有定期檢驗的免費飲水機，並配備無障礙與特優級公廁。",
    showInAll: true,
  },
  {
    id: "water-restroom-houyi-mrt",
    name: "捷運後驛站 R12（飲水機・公廁）",
    categories: ["water", "restroom"],
    subLabel: "飲水機 / 非付費區公廁",
    address: "高雄市三民區博愛一路與察哈爾一街口（地下1樓非付費區）",
    lat: 22.6484,
    lng: 120.30335,
    schedule: "捷運營運時間 05:55–24:00（免刷卡進站即可使用）",
    description:
      "地下一樓大廳非付費區（近 2 號出口方向）設有公廁與無障礙廁所，穿堂層詢問處旁亦提供免費飲水機。",
    showInAll: true,
  },
  {
    id: "water-restroom-hakka-museum",
    name: "高雄市客家文物館・光之塔園區",
    categories: ["water", "restroom"],
    subLabel: "飲水機 / 園區公廁",
    address: "高雄市三民區同盟二路215號",
    lat: 22.6512,
    lng: 120.2968,
    schedule: "園區戶外公廁全天開放；館內飲水機依開館時間開放",
    phone: "07-3165666",
    description:
      "緊鄰安宜里北側愛河畔與活動中心，園區設有免費公廁（含無障礙設施），館舍開放時內部備有飲水機。",
    showInAll: true,
  },
  {
    id: "restroom-sanmin-park",
    name: "三民公園（免費公廁）",
    categories: ["restroom"],
    subLabel: "免費公廁",
    address: "高雄市三民區同盟二路／松江街一帶",
    lat: 22.647,
    lng: 120.3042,
    schedule: "24 小時開放",
    description:
      "園區內設有市府列管之免費公共廁所，緊鄰愛河自行車道，方便散步、慢跑與遛小孩民眾就近使用。",
    showInAll: true,
  },

  // === YouBike ===
  {
    id: "youbike-houyi",
    name: "YouBike 2.0 捷運後驛站（1號出口南側）",
    categories: ["youbike"],
    subLabel: "YouBike 2.0",
    address: "高雄市三民區博愛一路與察哈爾一街口西南側",
    lat: 22.6481,
    lng: 120.3032,
    schedule: "24 小時開放",
    description:
      "距離安宜里最近的捷運轉乘 YouBike 站點，方便通勤族往返後驛商圈與高雄車站。",
    showInAll: true,
  },
  {
    id: "youbike-sanmin-park",
    name: "YouBike 2.0 三民公園站",
    categories: ["youbike"],
    subLabel: "YouBike 2.0",
    address: "高雄市三民區同盟二路／十全一路周邊",
    lat: 22.6474,
    lng: 120.3029,
    schedule: "24 小時開放",
    description:
      "緊鄰愛河自行車道與三民公園，適合沿愛河騎車通勤或運動散步。",
    showInAll: true,
  },
  {
    id: "youbike-ziyou-chahaer",
    name: "YouBike 2.0 自由察哈爾一街口站",
    categories: ["youbike"],
    subLabel: "YouBike 2.0",
    address: "高雄市三民區自由一路與察哈爾一街口",
    lat: 22.6491,
    lng: 120.3065,
    schedule: "24 小時開放",
    description: "鄰近自由一路與後驛生活圈之 YouBike 2.0 租賃站點。",
    showInAll: true,
  },
];
