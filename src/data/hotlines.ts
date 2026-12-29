export interface HotlineItem {
  number: string;
  name: string;
  description: string;
  hours?: string;
}

export interface HotlineGroup {
  id: string;
  title: string;
  items: HotlineItem[];
}

export const HOTLINE_GROUPS: HotlineGroup[] = [
  {
    id: "emergency",
    title: "緊急報案與救護",
    items: [
      {
        number: "110",
        name: "警察報案專線",
        description: "緊急治安事件、交通事故與報案協尋",
        hours: "24 小時",
      },
      {
        number: "119",
        name: "火警與緊急救護",
        description: "火災搶救、緊急傷病救護車與附近 AED 指引",
        hours: "24 小時",
      },
      {
        number: "112",
        name: "行動電話緊急救難",
        description: "手機無訊號或無 SIM 卡時可撥打轉接 110 / 119",
        hours: "24 小時",
      },
      {
        number: "113",
        name: "保護專線",
        description: "家庭暴力、兒少保護、性侵害通報與諮詢",
        hours: "24 小時",
      },
    ],
  },
  {
    id: "consultation",
    title: "反詐騙與申訴諮詢",
    items: [
      {
        number: "165",
        name: "反詐騙諮詢專線",
        description: "查證可疑電話、簡訊、網購與匯款帳號",
        hours: "24 小時",
      },
      {
        number: "1985",
        name: "國防部 1985 諮詢服務專線",
        description: "軍人權益諮詢、服役問題反映與申訴",
        hours: "24 小時",
      },
      {
        number: "1950",
        name: "消費者服務專線",
        description: "消費糾紛、網購退貨與定型化契約諮詢",
        hours: "週一至週五 08:30–17:30",
      },
      {
        number: "1955",
        name: "勞工諮詢申訴專線",
        description: "勞資爭議、職場權益與外籍移工多語諮詢",
        hours: "24 小時",
      },
      {
        number: "1925",
        name: "安心專線",
        description: "免費心理支持、情緒困擾與自殺防治諮詢",
        hours: "24 小時",
      },
    ],
  },
  {
    id: "municipal",
    title: "市政、民生與社福",
    items: [
      {
        number: "1999",
        name: "高雄市民服務專線",
        description: "路燈故障、道路坑洞、大型家具清運與市府業務查詢",
        hours: "24 小時",
      },
      {
        number: "1966",
        name: "長照服務專線",
        description: "長輩失能評估、居家照服、輔具與喘息服務",
        hours: "週一至週五 08:30–12:00、13:30–17:30",
      },
      {
        number: "1957",
        name: "福利諮詢專線",
        description: "低收入戶、急難救助、育兒津貼與社福補助諮詢",
        hours: "每日 08:00–22:00",
      },
      {
        number: "1911",
        name: "台電停電搶修專線",
        description: "住家停電查詢、電線脫落與配電設備報修",
        hours: "24 小時",
      },
      {
        number: "1910",
        name: "台水停水漏水專線",
        description: "自來水停水查詢、路面漏水通報與水費問題",
        hours: "24 小時",
      },
      {
        number: "123",
        name: "中華電信障礙台",
        description: "市話、寬頻網路與線路障礙報修",
        hours: "24 小時",
      },
      {
        number: "1922",
        name: "防疫專線",
        description: "登革熱、流感疫苗與各類傳染病防疫諮詢",
        hours: "24 小時",
      },
    ],
  },
  {
    id: "local",
    title: "安宜里與三民區在地窗口",
    items: [
      {
        number: "07-3229596",
        name: "安宜里辦公室（周黃俊宇里長）",
        description: "高雄市三民區綏遠二街123號",
        hours: "週一至週五 08:30–17:30",
      },
      {
        number: "0972-003776",
        name: "周黃俊宇里長手機",
        description: "里內緊急事件聯繫",
      },
      {
        number: "07-3229575",
        name: "三民區緊急應變中心",
        description: "颱風豪雨、地震等災害期間區級緊急應變窗口",
      },
      {
        number: "07-8136119",
        name: "高雄市災害應變中心",
        description: "高雄市政府防災與重大災害應變專線",
      },
      {
        number: "07-3228160",
        name: "高雄市三民區公所",
        description: "高雄市三民區哈爾濱街215號4、5樓（社會課、民政課）",
        hours: "週一至週五 08:00–12:00、13:30–17:30",
      },
      {
        number: "07-3164347",
        name: "三民西區清潔隊",
        description: "高雄市三民區察哈爾二街99號（垃圾清運與大型家具預約）",
      },
      {
        number: "07-3229476",
        name: "安宜里活動中心",
        description: "高雄市三民區自立一路535號",
      },
    ],
  },
];
