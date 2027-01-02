export interface TaipowerExpenseItem {
  /** 核銷月日（例如 "08/26"），若原表未列月日則為 null */
  date: string | null;
  /** 業務科目（例如 "業務費"、"獎補助費"），若原表為核銷日期制則為 null */
  category: string | null;
  /** 支用項目名稱／支用摘要（照原表文字） */
  description: string;
  /** 金額（新台幣元） */
  amount: number;
}

export interface TaipowerYearGroup {
  /** 民國年（數字，用於排序與篩選） */
  rocYear: number;
  /** 西元年 */
  adYear: number;
  /** 顯示標題 */
  yearLabel: string;
  /** 官方表單名稱 */
  documentTitle: string;
  /** 類型標記 */
  programType: "台電促協金" | "輸變電協助金";
  /** 明細項目 */
  items: TaipowerExpenseItem[];
}

/**
 * 依日期（民國年度由新到舊，同年度依核銷日期由先到後）整理安宜里台電協助金支用明細。
 * 金額與項目文字均依據原表實錄。
 */
export const TAIPOWER_GROUPS: TaipowerYearGroup[] = [
  {
    rocYear: 114,
    adYear: 2025,
    yearLabel: "民國 114 年（2025）",
    documentTitle: "安宜里 114 年台電促協金支用明細一覽表",
    programType: "台電促協金",
    items: [
      { category: "業務費", date: null, description: "影印紙(A4 粉紅)", amount: 1000 },
      { category: "業務費", date: null, description: "志工工作服", amount: 71200 },
      { category: "業務費", date: null, description: "里辦公處文具", amount: 557 },
      { category: "獎補助費", date: null, description: "發放家戶生活扶助金", amount: 274400 },
      { category: "獎補助費", date: null, description: "電協金會議飲料及便當", amount: 1440 },
      { category: "獎補助費", date: null, description: "戶長名冊(發放生活扶助金)", amount: 462 },
      { category: "獎補助費", date: null, description: "空白紅包袋(發放促協金用)", amount: 900 },
      { category: "獎補助費", date: null, description: "巡守隊志工鄰長登革熱宣導餐會", amount: 13828 },
    ],
  },
  {
    rocYear: 113,
    adYear: 2024,
    yearLabel: "民國 113 年（2024）",
    documentTitle: "安宜里 113 年台電促協金支用明細一覽表",
    programType: "台電促協金",
    items: [
      { category: "業務費", date: null, description: "購志工長褲", amount: 72000 },
      { category: "業務費", date: null, description: "文具", amount: 757 },
      { category: "獎補助費", date: null, description: "戶長名冊", amount: 469 },
      { category: "獎補助費", date: null, description: "發放家戶生活扶助金", amount: 272600 },
      { category: "獎補助費", date: null, description: "台電促協金小組會議用便當飲料", amount: 1120 },
      { category: "獎補助費", date: null, description: "登革熱宣導志工餐會", amount: 16000 },
      { category: "獎補助費", date: null, description: "文具", amount: 841 },
    ],
  },
  {
    rocYear: 104,
    adYear: 2015,
    yearLabel: "民國 104 年（2015）",
    documentTitle:
      "台電公司協助本所辦理「102 年度輸變電協助金（施工中）-新建工程工程（完工）第二期-安宜里支用明細一覽表",
    programType: "輸變電協助金",
    items: [
      { category: null, date: "104/12/14", description: "生活扶助金", amount: 521200 },
      { category: null, date: "104/12/23", description: "發放文具誤餐等", amount: 12637 },
      { category: null, date: "104/12/28", description: "監視系統", amount: 95000 },
      { category: null, date: "104/12/29", description: "廣播系統", amount: 93000 },
      { category: null, date: "104/12/31", description: "巷道美綠化", amount: 51922 },
    ],
  },
  {
    rocYear: 102,
    adYear: 2013,
    yearLabel: "民國 102 年（2013）",
    documentTitle:
      "台電公司協助本所辦理「96 年度輸變電協助金-新建工程工程（施工中）」第一期-安宜里支用明細一覽表",
    programType: "輸變電協助金",
    items: [
      { category: null, date: "102/03/13", description: "支屋後溝清疏", amount: 80000 },
    ],
  },
  {
    rocYear: 101,
    adYear: 2012,
    yearLabel: "民國 101 年（2012）",
    documentTitle:
      "台電公司協助本所辦理「96 年度輸變電協助金-新建工程工程（施工中）」第一期-安宜里支用明細一覽表",
    programType: "輸變電協助金",
    items: [
      { category: null, date: "101/08/01", description: "補助參觀環台公路賽用便當", amount: 3600 },
      { category: null, date: "101/08/21", description: "睦鄰文康活動", amount: 27300 },
    ],
  },
  {
    rocYear: 100,
    adYear: 2011,
    yearLabel: "民國 100 年（2011）",
    documentTitle:
      "台電公司協助本所辦理「96 年度輸變電協助金-新建工程工程（施工中）」第一期-安宜里支用明細一覽表",
    programType: "輸變電協助金",
    items: [
      { category: null, date: "100/03/21", description: "滅火器 50 組", amount: 80000 },
      { category: null, date: "100/10/17", description: "秋節活動舞台及音響租用", amount: 10000 },
      { category: null, date: "100/10/18", description: "秋節活動筍湯炒米粉及桌椅租用", amount: 85500 },
      { category: null, date: "100/10/18", description: "分送里民日用品禮盒", amount: 93790 },
      { category: null, date: "100/10/19", description: "秋節活動摸彩金", amount: 75000 },
      { category: null, date: "100/10/20", description: "原住民燒烤", amount: 60000 },
      { category: null, date: "100/11/01", description: "秋節活動紅布條", amount: 1000 },
      { category: null, date: "100/11/01", description: "秋節活動用文宣影印", amount: 4500 },
      { category: null, date: "100/11/01", description: "秋節聯歡活動雜支", amount: 6470 },
    ],
  },
  {
    rocYear: 99,
    adYear: 2010,
    yearLabel: "民國 99 年（2010）",
    documentTitle:
      "台電公司協助本所辦理「96 年度輸變電協助金-新建工程工程（施工中）」第一期-安宜里支用明細一覽表",
    programType: "輸變電協助金",
    items: [
      { category: null, date: "99/08/26", description: "說明會大型舞台車", amount: 10000 },
      { category: null, date: "99/08/26", description: "說明會場地佈置費棚架", amount: 17000 },
      { category: null, date: "99/08/26", description: "說明會點心", amount: 50000 },
      { category: null, date: "99/08/27", description: "說明會紅布條", amount: 3000 },
      { category: null, date: "99/09/02", description: "說明會用茶水", amount: 5000 },
      { category: null, date: "99/09/02", description: "說明會用座椅租用", amount: 5000 },
      { category: null, date: "99/12/20", description: "禮券用印製通知單", amount: 1400 },
      { category: null, date: "99/12/20", description: "禮券用印製兌領信封袋", amount: 4200 },
      { category: null, date: "99/12/20", description: "購禮券", amount: 363216 },
    ],
  },
];
