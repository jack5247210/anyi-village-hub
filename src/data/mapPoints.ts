export type MapCategory = "convenience" | "emergency" | "food_park";

export interface MapPoint {
  id: string;
  name: string;
  category: MapCategory;
  subLabel: string;
  address: string;
  lat: number;
  lng: number;
  schedule?: string;
  phone?: string;
  description: string;
}

export const MAP_CATEGORIES: {
  key: "all" | MapCategory;
  label: string;
  color: string;
}[] = [
  { key: "all", label: "全部點位", color: "#0f766e" },
  { key: "convenience", label: "垃圾車與便民", color: "#0284c7" },
  { key: "emergency", label: "AED 與防災", color: "#dc2626" },
  { key: "food_park", label: "在地美食與公園", color: "#d97706" },
];

export const MAP_POINTS: MapPoint[] = [
  // === 垃圾車與便民 ===
  {
    id: "office",
    name: "安宜里辦公處",
    category: "convenience",
    subLabel: "里辦公處",
    address: "高雄市三民區綏遠二街123號",
    lat: 22.65045,
    lng: 120.2962,
    schedule: "週一至週五 08:30–17:30",
    phone: "07-3229596",
    description: "里長周黃俊宇服務據點，提供里民諮詢、清寒證明協助、社區活動報名等服務。",
  },
  {
    id: "sanmin-district-office",
    name: "高雄市三民區公所",
    category: "convenience",
    subLabel: "行政機關",
    address: "高雄市三民區哈爾濱街215號4、5樓",
    lat: 22.647614,
    lng: 120.299832,
    schedule: "週一至週五 08:00–12:00、13:30–17:30",
    phone: "07-3228160",
    description: "辦理低收入戶、敬老禮金補發、育兒津貼、健保與各類社會福利申請窗口。",
  },
  {
    id: "garbage-zili",
    name: "垃圾車清運點（自立一路／綏遠二街口）",
    category: "convenience",
    subLabel: "垃圾車點位",
    address: "高雄市三民區自立一路與綏遠二街口",
    lat: 22.6499,
    lng: 120.2954,
    schedule: "週一、二、四、五、六 約 18:45–19:15（週三、日停收）",
    description: "安宜里主要晚間清運點之一。實際到點時間請搭配「高雄市垃圾車」App 即時查詢。",
  },
  {
    id: "garbage-shiquan",
    name: "垃圾車清運點（十全二路／哈爾濱街口）",
    category: "convenience",
    subLabel: "垃圾車點位",
    address: "高雄市三民區十全二路與哈爾濱街口",
    lat: 22.6469,
    lng: 120.2996,
    schedule: "週一、二、四、五、六 約 19:20–19:50（週三、日停收）",
    description: "鄰近十全國小與區公所之晚間清運點，含一般垃圾與資源回收車。",
  },
  {
    id: "youbike-houyi",
    name: "YouBike 2.0 捷運後驛站（1號出口南側）",
    category: "convenience",
    subLabel: "YouBike 2.0",
    address: "高雄市三民區博愛一路與察哈爾一街口西南側",
    lat: 22.6481,
    lng: 120.3032,
    schedule: "24 小時開放",
    description: "距離安宜里最近的捷運轉乘 YouBike 站點，方便通勤族往返後驛商圈與高雄車站。",
  },
  {
    id: "youbike-sanmin-park",
    name: "YouBike 2.0 三民公園站",
    category: "convenience",
    subLabel: "YouBike 2.0",
    address: "高雄市三民區同盟二路／十全一路周邊",
    lat: 22.6474,
    lng: 120.3029,
    schedule: "24 小時開放",
    description: "緊鄰愛河自行車道與三民公園，適合假日上午或傍晚沿愛河騎車散步。",
  },

  // === AED 與防災 ===
  {
    id: "shelter-activity-center",
    name: "安宜里活動中心（防災收容點）",
    category: "emergency",
    subLabel: "防災避難所",
    address: "高雄市三民區自立一路535號（高雄市客家文物館旁）",
    lat: 22.650359,
    lng: 120.296468,
    phone: "07-3229476",
    description: "安宜里主要里民活動中心與指定防災收容處所，平時亦舉辦社區課程與健檢活動。",
  },
  {
    id: "shelter-shiquan-school",
    name: "十全國民小學（大型防災避難所・AED）",
    category: "emergency",
    subLabel: "防災避難所 / AED",
    address: "高雄市三民區十全二路162號",
    lat: 22.646638,
    lng: 120.29867,
    schedule: "災害應變時開放收容；校園設有公共 AED",
    description: "安宜里指定大型地震與風水災避難收容學校，校內警衛室／穿堂附近配備公共 AED。",
  },
  {
    id: "aed-district-office",
    name: "三民區行政中心（公共 AED）",
    category: "emergency",
    subLabel: "公共 AED",
    address: "高雄市三民區哈爾濱街215號1樓大廳",
    lat: 22.64775,
    lng: 120.29995,
    schedule: "週一至週五 08:00–17:30",
    description: "行政中心一樓大廳設有公共 AED（自動體外心臟電擊去顫器），緊急時可撥打 119 同步指引。",
  },

  // === 在地美食與公園 ===
  {
    id: "food-boai-market",
    name: "博愛市場傳統米糕・麵線羹",
    category: "food_park",
    subLabel: "在地美食",
    address: "高雄市三民區興安街37巷口（博愛市場）",
    lat: 22.64865,
    lng: 120.29905,
    schedule: "早市時段（售完為止）",
    description: "在地飄香超過 30 年的古早味早點，檜木桶蒸煮米糕搭配肉燥肉鬆與赤肉麵線羹，是在地人的口袋名單。",
  },
  {
    id: "food-haerbin-snack",
    name: "哈爾濱街午後蔥油餅・臭豆腐",
    category: "food_park",
    subLabel: "在地美食",
    address: "高雄市三民區哈爾濱街一帶",
    lat: 22.6462,
    lng: 120.2997,
    schedule: "下午時段（約 14:30–18:30）",
    description: "安宜里東側哈爾濱街高人氣台式下午茶，現煎蔥肉餅外酥內 Q 搭配酥炸臭豆腐。",
  },
  {
    id: "park-sanmin",
    name: "三民公園（愛河自行車道）",
    category: "food_park",
    subLabel: "公園綠地",
    address: "高雄市三民區同盟二路／松江街一帶",
    lat: 22.647,
    lng: 120.3042,
    schedule: "24 小時開放",
    description: "大片綠地、涼亭、直排輪場地與愛河沿線自行車道，散步慢跑與遛小孩的首選空間。",
  },
  {
    id: "park-light-tower",
    name: "光之塔・高雄市客家文物館",
    category: "food_park",
    subLabel: "地標公園",
    address: "高雄市三民區同盟二路215號（三民親子公園內）",
    lat: 22.6512,
    lng: 120.2968,
    schedule: "戶外空間 24 小時開放（夜間點燈）",
    description: "緊鄰安宜里北側愛河畔與活動中心，由舊台電高壓電塔改造的夜間光雕地標，適合傍晚散步。",
  },
];
