export type CalendarEventType = "holiday" | "worship";

export interface CalendarEvent {
  date: string; // YYYY-MM-DD
  title: string;
  shortLabel: string;
  type: CalendarEventType;
  isDayOff?: boolean;
  description: string;
}

export interface CommunityCourse {
  code: string;
  name: string;
  shortName: string;
  dayOfWeek: number; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  dayLabel: string;
  time: string;
  quota: number;
  fee: string;
  sessions: number;
}

export const COURSE_TERM_INFO = {
  organizer: "高雄市立聯合醫院・安宜里平安據點",
  termLabel: "116 年 01–03 月（期）",
  startDate: "2027-01-01",
  endDate: "2027-03-31",
  notes: [
    "名額有限，依年滿 65 歲以上長輩、安宜里里民及能配合長者功能評估者優先；繳交報名表後請等候工作人員通知錄取。",
    "每堂課酌收物品使用維護費（瑜伽墊、桌椅等）50 元，每 3 個月為一期繳交；手作或花藝材料費另計。",
    "逢國定假日及颱風、地震、豪雨等天災，依高雄市政府停課公告為主，不另行通知亦不補課及供餐。",
    "請假請於上課前於群組或電話告知，當日不退費、不補課；未請假或請假超過半數堂數將延後下期錄取順位。",
  ],
};

export const COMMUNITY_COURSES: CommunityCourse[] = [
  {
    code: "A",
    name: "聯合夯社區 快樂學習號",
    shortName: "快樂學習",
    dayOfWeek: 1,
    dayLabel: "週一",
    time: "上午 09:30–11:30",
    quota: 25,
    fee: "550 元／期",
    sessions: 11,
  },
  {
    code: "B",
    name: "舒活伸展",
    shortName: "舒活伸展",
    dayOfWeek: 1,
    dayLabel: "週一",
    time: "下午 14:30–16:30",
    quota: 25,
    fee: "550 元／期",
    sessions: 11,
  },
  {
    code: "C",
    name: "舞動魅力青春不老",
    shortName: "舞動魅力",
    dayOfWeek: 2,
    dayLabel: "週二",
    time: "上午 09:30–11:30",
    quota: 25,
    fee: "600 元／期",
    sessions: 12,
  },
  {
    code: "D",
    name: "大家來唱歌",
    shortName: "大家唱歌",
    dayOfWeek: 2,
    dayLabel: "週二",
    time: "下午 14:30–16:30",
    quota: 25,
    fee: "免費",
    sessions: 12,
  },
  {
    code: "E",
    name: "肌力強化運動",
    shortName: "肌力運動",
    dayOfWeek: 4,
    dayLabel: "週四",
    time: "上午 09:30–11:30",
    quota: 25,
    fee: "550 元／期",
    sessions: 11,
  },
  {
    code: "F",
    name: "樂活日語班",
    shortName: "樂活日語",
    dayOfWeek: 5,
    dayLabel: "週五",
    time: "下午 14:30–16:30",
    quota: 25,
    fee: "免費",
    sessions: 12,
  },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  // === 2026 年 1 月 ===
  {
    date: "2026-01-01",
    title: "中華民國開國紀念日（元旦）",
    shortLabel: "元旦",
    type: "holiday",
    isDayOff: true,
    description: "國定假日放假一天。",
  },

  // === 2026 年 2 月 ===
  {
    date: "2026-02-02",
    title: "尾牙（農曆十二月十六）",
    shortLabel: "尾牙",
    type: "worship",
    description:
      "一年最後一次做牙，傳統會祭拜土地公感謝整年庇佑，習俗上會吃刈包、潤餅。",
  },
  {
    date: "2026-02-11",
    title: "送神日（農曆十二月廿四）",
    shortLabel: "送神",
    type: "worship",
    description:
      "傳統送灶神與眾神明回天庭述職，送神後即可開始家裡大掃除與清屯。",
  },
  {
    date: "2026-02-14",
    title: "春節連假開始",
    shortLabel: "春節休",
    type: "holiday",
    isDayOff: true,
    description: "2026 年農曆春節 9 天連假（2/14–2/22）第一天。",
  },
  {
    date: "2026-02-15",
    title: "小年夜（春節連假）",
    shortLabel: "小年夜",
    type: "holiday",
    isDayOff: true,
    description: "農曆十二月廿八，春節連假期間。",
  },
  {
    date: "2026-02-16",
    title: "除夕（辭歲拜拜・圍爐）",
    shortLabel: "除夕",
    type: "holiday",
    isDayOff: true,
    description:
      "國定假日。上午拜神明與地基主，下午拜祖先辭歲，晚上全家吃年夜飯圍爐。",
  },
  {
    date: "2026-02-16",
    title: "除夕拜神明・祖先・地基主",
    shortLabel: "除夕拜拜",
    type: "worship",
    description: "準備三牲、年糕、發糕與水果辭歲祭祖，感謝整年平安。",
  },
  {
    date: "2026-02-17",
    title: "農曆大年初一（新春走春）",
    shortLabel: "初一",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。傳統早起拜神明、祖先，並到廟宇走春祈福。",
  },
  {
    date: "2026-02-18",
    title: "農曆大年初二（回娘家）",
    shortLabel: "初二",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。出嫁女兒回娘家團聚的日子。",
  },
  {
    date: "2026-02-19",
    title: "農曆大年初三",
    shortLabel: "初三",
    type: "holiday",
    isDayOff: true,
    description: "國定假日，俗稱「初三睏甲飽」。",
  },
  {
    date: "2026-02-20",
    title: "農曆大年初四（迎神日）",
    shortLabel: "初四迎神",
    type: "worship",
    isDayOff: true,
    description: "春節連假。傳統於下午祭拜迎接灶神與眾神明重返人間。",
  },
  {
    date: "2026-02-21",
    title: "農曆大年初五（迎財神・開工）",
    shortLabel: "初五開工",
    type: "worship",
    isDayOff: true,
    description: "春節連假。商家與公司行號多選在這天拜五路財神、開市大吉。",
  },
  {
    date: "2026-02-22",
    title: "春節連假最後一天",
    shortLabel: "春節休",
    type: "holiday",
    isDayOff: true,
    description: "農曆春節 9 天連假最後一天。",
  },
  {
    date: "2026-02-25",
    title: "天公生（農曆正月初九）",
    shortLabel: "天公生",
    type: "worship",
    description:
      "玉皇大帝聖誕，傳統會在初八深夜子時或初九清晨準備鮮花素果、甜食拜天公。",
  },
  {
    date: "2026-02-27",
    title: "和平紀念日補假（228 連假）",
    shortLabel: "228補假",
    type: "holiday",
    isDayOff: true,
    description: "228 連假（2/27–3/1）共 3 天。",
  },
  {
    date: "2026-02-28",
    title: "和平紀念日",
    shortLabel: "228紀念日",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。",
  },

  // === 2026 年 3 月 ===
  {
    date: "2026-03-03",
    title: "元宵節（上元節・天官大帝聖誕）",
    shortLabel: "元宵拜拜",
    type: "worship",
    description:
      "農曆正月十五，傳統祭拜天官大帝、祖先與地基主，晚上賞花燈、吃湯圓。",
  },
  {
    date: "2026-03-20",
    title: "頭牙・土地公聖誕（農曆二月初二）",
    shortLabel: "頭牙",
    type: "worship",
    description:
      "福德正神聖誕與一年第一次做牙，適合到土地公廟拜拜求財運與平安。",
  },

  // === 2026 年 4 月 ===
  {
    date: "2026-04-03",
    title: "兒童節補假（清明連假開始）",
    shortLabel: "兒童補假",
    type: "holiday",
    isDayOff: true,
    description: "兒童節與清明節 4 天連假（4/3–4/6）。",
  },
  {
    date: "2026-04-04",
    title: "兒童節",
    shortLabel: "兒童節",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。",
  },
  {
    date: "2026-04-05",
    title: "清明節（掃墓祭祖）",
    shortLabel: "清明節",
    type: "holiday",
    isDayOff: true,
    description: "國定假日，同時為傳統掃墓、祭祖與吃潤餅的重要日子。",
  },
  {
    date: "2026-04-05",
    title: "清明節祭祖掃墓",
    shortLabel: "清明拜拜",
    type: "worship",
    description: "傳統準備三牲、潤餅、草仔粿與鮮花素果掃墓祭祖及拜土地公。",
  },
  {
    date: "2026-04-06",
    title: "清明節補假",
    shortLabel: "清明補假",
    type: "holiday",
    isDayOff: true,
    description: "清明連假最後一天。",
  },

  // === 2026 年 5 月 ===
  {
    date: "2026-05-01",
    title: "勞動節（3 天連假）",
    shortLabel: "勞動節",
    type: "holiday",
    isDayOff: true,
    description: "國定假日，連假期間 5/1–5/3。",
  },

  // === 2026 年 6 月 ===
  {
    date: "2026-06-19",
    title: "端午節（3 天連假）",
    shortLabel: "端午節",
    type: "holiday",
    isDayOff: true,
    description:
      "國定假日（6/19–6/21 連假）。傳統祭拜神明、祖先與地基主，吃粽子、掛艾草。",
  },
  {
    date: "2026-06-19",
    title: "端午節拜拜（神明・祖先・地基主）",
    shortLabel: "端午拜拜",
    type: "worship",
    description: "農曆五月初五，準備粽子與當季水果祭拜，中午可立蛋、取午時水。",
  },

  // === 2026 年 8 月 ===
  {
    date: "2026-08-13",
    title: "鬼門開（農曆七月初一）",
    shortLabel: "鬼門開",
    type: "worship",
    description:
      "傳統於午後在門外擺設供品祭拜好兄弟，祈求農曆七月闔家平安。",
  },
  {
    date: "2026-08-19",
    title: "七夕（拜床母・七娘媽）",
    shortLabel: "七夕拜拜",
    type: "worship",
    description:
      "農曆七月初七，家中有 16 歲以下孩童者傳統會祭拜七娘媽與床母保佑平安長大。",
  },
  {
    date: "2026-08-27",
    title: "中元節（中元普渡）",
    shortLabel: "中元普渡",
    type: "worship",
    description:
      "農曆七月十五，上午拜神明與祖先，下午於門口或社區普渡祭拜好兄弟。",
  },

  // === 2026 年 9 月 ===
  {
    date: "2026-09-25",
    title: "中秋節（4 天連假開始）",
    shortLabel: "中秋節",
    type: "holiday",
    isDayOff: true,
    description: "國定假日（9/25–9/28 連假）。農曆八月十五，團圓賞月吃月餅。",
  },
  {
    date: "2026-09-25",
    title: "中秋節拜拜（土地公・祖先・月娘）",
    shortLabel: "中秋拜拜",
    type: "worship",
    description:
      "傳統祭拜神明、土地公、祖先與地基主，準備月餅、柚子祈求圓滿平安。",
  },
  {
    date: "2026-09-28",
    title: "教師節（孔子誕辰紀念日）",
    shortLabel: "教師節",
    type: "holiday",
    isDayOff: true,
    description: "國定假日，與中秋節形成 4 天連假。",
  },

  // === 2026 年 10 月 ===
  {
    date: "2026-10-09",
    title: "國慶日補假（3 天連假）",
    shortLabel: "國慶補假",
    type: "holiday",
    isDayOff: true,
    description: "國慶連假（10/9–10/11）。",
  },
  {
    date: "2026-10-10",
    title: "國慶日",
    shortLabel: "國慶日",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。",
  },
  {
    date: "2026-10-19",
    title: "重陽節（敬老・祭祖）",
    shortLabel: "重陽節",
    type: "worship",
    description:
      "農曆九月初九，傳統祭祖敬老，高雄市亦於重陽節前後發放重陽敬老禮金。",
  },
  {
    date: "2026-10-25",
    title: "台灣光復節",
    shortLabel: "光復節",
    type: "holiday",
    isDayOff: true,
    description: "國定假日（10/24–10/26 連假）。",
  },
  {
    date: "2026-10-26",
    title: "台灣光復節補假",
    shortLabel: "光復補假",
    type: "holiday",
    isDayOff: true,
    description: "光復節連假最後一天。",
  },

  // === 2026 年 12 月 ===
  {
    date: "2026-12-22",
    title: "冬至（吃湯圓・祭祖）",
    shortLabel: "冬至拜拜",
    type: "worship",
    description:
      "重要節氣，傳統上午準備紅白湯圓祭拜神明與祖先，晚上全家吃湯圓添歲。",
  },
  {
    date: "2026-12-25",
    title: "行憲紀念日（3 天連假）",
    shortLabel: "行憲紀念",
    type: "holiday",
    isDayOff: true,
    description: "國定假日（12/25–12/27 連假），亦為聖誕節。",
  },

  // === 2027 年（民國 116 年）1–3 月（配合安宜里平安據點 116 年 1–3 月課程） ===
  {
    date: "2027-01-01",
    title: "中華民國開國紀念日（元旦・據點停課）",
    shortLabel: "元旦",
    type: "holiday",
    isDayOff: true,
    description: "國定假日，安宜里平安據點課程依規定停課。",
  },
  {
    date: "2027-01-23",
    title: "尾牙（農曆十二月十六）",
    shortLabel: "尾牙",
    type: "worship",
    description: "農曆 115 年最後一次做牙，祭拜土地公感謝整年平安順遂。",
  },
  {
    date: "2027-02-05",
    title: "農曆除夕（春節連假・據點停課）",
    shortLabel: "除夕",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。辭歲拜神明、祖先與地基主，安宜里平安據點停課。",
  },
  {
    date: "2027-02-06",
    title: "農曆大年初一（新春）",
    shortLabel: "初一",
    type: "holiday",
    isDayOff: true,
    description: "國定假日，走春祈福。",
  },
  {
    date: "2027-02-07",
    title: "農曆大年初二（回娘家）",
    shortLabel: "初二",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。",
  },
  {
    date: "2027-02-08",
    title: "農曆大年初三（據點停課）",
    shortLabel: "初三",
    type: "holiday",
    isDayOff: true,
    description: "國定假日，安宜里平安據點停課。",
  },
  {
    date: "2027-02-09",
    title: "農曆大年初四（迎神・據點停課）",
    shortLabel: "初四迎神",
    type: "worship",
    isDayOff: true,
    description: "春節連假，下午迎神，安宜里平安據點停課。",
  },
  {
    date: "2027-02-10",
    title: "農曆大年初五（迎財神開工）",
    shortLabel: "初五開工",
    type: "worship",
    isDayOff: true,
    description: "春節連假，商家多於本日拜財神開工。",
  },
  {
    date: "2027-02-14",
    title: "天公生（農曆正月初九）",
    shortLabel: "天公生",
    type: "worship",
    description: "玉皇大帝聖誕，傳統準備鮮花素果與甜食拜天公。",
  },
  {
    date: "2027-02-20",
    title: "元宵節（農曆正月十五）",
    shortLabel: "元宵拜拜",
    type: "worship",
    description: "上元節祭拜天官大帝與祖先，吃湯圓賞花燈。",
  },
  {
    date: "2027-02-28",
    title: "和平紀念日",
    shortLabel: "228紀念日",
    type: "holiday",
    isDayOff: true,
    description: "國定假日。",
  },
  {
    date: "2027-03-01",
    title: "和平紀念日補假（據點停課）",
    shortLabel: "228補假",
    type: "holiday",
    isDayOff: true,
    description: "國定假日補假，安宜里平安據點課程依規定停課。",
  },
  {
    date: "2027-03-09",
    title: "頭牙・土地公聖誕（農曆二月初二）",
    shortLabel: "頭牙",
    type: "worship",
    description: "福德正神聖誕，適合祭拜土地公祈求平安順利。",
  },
];
