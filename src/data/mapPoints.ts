export type MapCategory =
  | "garbage"
  | "aed"
  | "shelter"
  | "water"
  | "restroom"
  | "youbike";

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
  /** Used to draw the daily garbage truck route order on the map */
  routeOrder?: number;
  routeTime?: string;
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

export const GARBAGE_ROUTE_INFO = {
  teamName: "高雄市環保局三民西區清潔隊",
  teamPhone: "07-3164347",
  teamAddress: "高雄市三民區察哈爾二街99號",
  generalDays: "週一、二、四、五、六（週三、週日固定停收）",
  recycleDays: "資源回收：週一、週四",
  liveTrackerUrl: "https://ksepb.kcg.gov.tw/",
  note: "以下為安宜里周邊主要行駛順序與表定時間（實際到達時間可能因路況略有加減 5 分鐘，可在 data/mapPoints.ts 依里內巷口微調）。",
};

export const MAP_POINTS: MapPoint[] = [
  // === 垃圾車每日清運路線（依行駛順序 1 → 5 連線顯示） ===
  {
    id: "garbage-stop-1",
    name: "第 1 站｜博愛一路／綏遠二街口",
    categories: ["garbage"],
    subLabel: "垃圾車 16:25",
    address: "高雄市三民區博愛一路與綏遠二街口",
    lat: 22.6502,
    lng: 120.3022,
    routeOrder: 1,
    routeTime: "16:25",
    schedule: "週一、二、四、五、六 約 16:25（週三、日停收）",
    description:
      "三民西區清運路線進入綏遠二街的第一站，提供一般垃圾與廚餘收運，週一、週四同步收運資源回收。",
  },
  {
    id: "garbage-stop-2",
    name: "第 2 站｜綏遠二街／北平二街5巷口",
    categories: ["garbage"],
    subLabel: "垃圾車 16:28",
    address: "高雄市三民區綏遠二街與北平二街5巷口",
    lat: 22.65035,
    lng: 120.2995,
    routeOrder: 2,
    routeTime: "16:28",
    schedule: "週一、二、四、五、六 約 16:28（週三、日停收）",
    description:
      "沿綏遠二街往西行駛之停靠點，鄰近安宜里東側住宅區。",
  },
  {
    id: "garbage-stop-3",
    name: "第 3 站｜綏遠二街／自立一路口（近里辦公室）",
    categories: ["garbage"],
    subLabel: "垃圾車 16:35",
    address: "高雄市三民區綏遠二街與自立一路口",
    lat: 22.6501,
    lng: 120.2957,
    routeOrder: 3,
    routeTime: "16:35",
    schedule: "週一、二、四、五、六 約 16:35（週三、日停收）",
    description:
      "安宜里西側與里辦公室周邊主要清運點，含一般垃圾、廚餘與資源回收（週一、四）。",
  },
  {
    id: "garbage-stop-4",
    name: "第 4 站｜十全二路 96 號周邊（近十全國小）",
    categories: ["garbage"],
    subLabel: "垃圾車 16:42",
    address: "高雄市三民區十全二路 96 號周邊",
    lat: 22.6468,
    lng: 120.2974,
    routeOrder: 4,
    routeTime: "16:42",
    schedule: "週一、二、四、五、六 約 16:42（週三、日停收）",
    description:
      "轉入十全二路路段之定點收運站，方便十全國小與南側住戶倒垃圾。",
  },
  {
    id: "garbage-stop-5",
    name: "第 5 站｜十全二路／哈爾濱街口（近區公所）",
    categories: ["garbage"],
    subLabel: "垃圾車 16:47",
    address: "高雄市三民區十全二路與哈爾濱街口",
    lat: 22.6469,
    lng: 120.2999,
    routeOrder: 5,
    routeTime: "16:47",
    schedule: "週一、二、四、五、六 約 16:47（週三、日停收）",
    description:
      "鄰近三民區公所與哈爾濱街口之收運點，完成本區段清運後接續往博愛一路方向行駛。",
  },

  // === 緊急避難點 ===
  {
    id: "shelter-activity-center",
    name: "安宜里活動中心",
    categories: ["shelter"],
    subLabel: "緊急避難點",
    address: "高雄市三民區自立一路535號（高雄市客家文物館旁）",
    lat: 22.650359,
    lng: 120.296468,
    phone: "07-3229476",
    description:
      "安宜里主要里民活動中心與指定緊急避難收容處所，地震或風水災應變時開放收容。",
  },
  {
    id: "shelter-shiquan-school",
    name: "十全國民小學",
    categories: ["shelter", "aed"],
    subLabel: "緊急避難點 / AED",
    address: "高雄市三民區十全二路162號",
    lat: 22.646638,
    lng: 120.29867,
    schedule: "災害應變時開放收容；校內警衛室周邊設有 AED",
    description:
      "安宜里指定大型地震與風水災緊急避難收容學校，校內同步配備公共 AED 急救設備。",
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
    description:
      "鄰近自由一路與後驛生活圈之 YouBike 2.0 租賃站點。",
  },
];
