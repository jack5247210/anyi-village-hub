export interface TaipowerFileLink {
  label: string;
  href: string;
  fileType: "PDF" | "ODS";
  downloadName: string;
}

export interface TaipowerImageItem {
  url: string;
  caption: string;
  /** 若為從多里試算表節錄之安宜里部分，顯示官方節錄來源註記 */
  excerptNote?: string;
}

export interface TaipowerRecord {
  id: string;
  /** 用於分類篩選按鈕的短標籤（依日期由新到舊） */
  filterLabel: string;
  /** 標題 */
  yearTitle: string;
  /** 官方檔案名稱說明 */
  documentTitle: string;
  /** 計畫類型 */
  programType: "台電促協金" | "輸變電協助金" | "促協金＋輸變電協助金";
  /** 原始表單圖片（可點擊放大與左右切換） */
  images: TaipowerImageItem[];
  /** 原始檔案下載連結 */
  files: TaipowerFileLink[];
}

export const TAIPOWER_SOURCE = {
  name: "高雄市三民區公所網站 — 收支概況",
  url: "https://smd.kcg.gov.tw/News.aspx?n=191BB99CABB1BF42&sms=1ECC6B2FB8BF6859",
} as const;

export const TAIPOWER_RECORDS: TaipowerRecord[] = [
  {
    id: "114",
    filterLabel: "114 年",
    yearTitle: "民國 114 年（2025）",
    documentTitle: "安宜里 114 年台電促協金支用明細一覽表",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/114-taipower-anyi-p1.png",
        caption: "安宜里 114 年台電促協金支用明細一覽表",
      },
    ],
    files: [
      {
        label: "下載 114 年明細原始檔（PDF）",
        href: "/taipower/files/114-taipower-anyi.pdf",
        fileType: "PDF",
        downloadName: "安宜里114年台電促協金支用明細一覽表.pdf",
      },
    ],
  },
  {
    id: "113",
    filterLabel: "113 年",
    yearTitle: "民國 113 年（2024）",
    documentTitle: "安宜里 113 年台電促協金支用明細一覽表",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/113-taipower-anyi-p1.png",
        caption: "安宜里 113 年台電促協金支用明細一覽表",
      },
    ],
    files: [
      {
        label: "下載 113 年明細原始檔（PDF）",
        href: "/taipower/files/113-taipower-anyi.pdf",
        fileType: "PDF",
        downloadName: "安宜里113年台電促協金支用明細一覽表.pdf",
      },
    ],
  },
  {
    id: "112",
    filterLabel: "112 年",
    yearTitle: "民國 112 年（2023）",
    documentTitle: "安宜里 112 年台電促協金支用明細一覽表",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/112-taipower-anyi-p1.png",
        caption: "安宜里 112 年台電促協金支用明細一覽表",
      },
    ],
    files: [
      {
        label: "下載 112 年明細原始檔（PDF）",
        href: "/taipower/files/112-taipower-anyi.pdf",
        fileType: "PDF",
        downloadName: "安宜里112年台電促協金支用明細一覽表.pdf",
      },
    ],
  },
  {
    id: "111",
    filterLabel: "111 年",
    yearTitle: "民國 111 年（2022）",
    documentTitle: "安宜里 111 年台電促協金支用明細一覽表",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/111-taipower-anyi-p1.png",
        caption: "安宜里 111 年台電促協金支用明細一覽表",
      },
    ],
    files: [
      {
        label: "下載 111 年明細原始檔（PDF）",
        href: "/taipower/files/111-taipower-anyi.pdf",
        fileType: "PDF",
        downloadName: "安宜里111年台電促協金支用明細一覽表.pdf",
      },
    ],
  },
  {
    id: "110",
    filterLabel: "110 年",
    yearTitle: "民國 110 年（2021）",
    documentTitle: "安宜里 110 年度台電促協金支用明細一覽表",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/110-taipower-anyi-p1.png",
        caption: "安宜里 110 年度台電促協金支用明細一覽表",
      },
    ],
    files: [
      {
        label: "下載 110 年明細原始檔（PDF）",
        href: "/taipower/files/110-taipower-anyi.pdf",
        fileType: "PDF",
        downloadName: "安宜里110年度台電促協金支用明細一覽表.pdf",
      },
    ],
  },
  {
    id: "109",
    filterLabel: "109 年",
    yearTitle: "民國 109 年（2020）",
    documentTitle: "109 年台電促協金安宜里支用情形明細表",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/109-taipower-anyi-p1.png",
        caption: "109 年台電促協金安宜里支用情形明細表",
      },
    ],
    files: [
      {
        label: "下載 109 年明細原始檔（PDF）",
        href: "/taipower/files/109-taipower-anyi.pdf",
        fileType: "PDF",
        downloadName: "109年台電促協金安宜里支用情形明細表.pdf",
      },
    ],
  },
  {
    id: "108",
    filterLabel: "108 年",
    yearTitle: "民國 108 年（2019）",
    documentTitle: "108 年度台電輸變電促協金結算明細表（含結算明細 PDF 與完整 ODS）",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/108-taipower-anyi-ods.png",
        caption: "108 年度台電輸變電促協金結算明細表（安宜里）",
        excerptNote:
          "資料節錄自：高雄市三民區公所〈108年度台電輸變電促協金結算明細表〉（僅摘錄安宜里部分）",
      },
      {
        url: "/taipower/images/108-taipower-settlement-p1.png",
        caption: "108 年台電公司促協金結算明細表（PDF 原件）",
      },
    ],
    files: [
      {
        label: "下載 108 年結算明細原檔（ODS）",
        href: "/taipower/files/108-taipower-sanmin.ods",
        fileType: "ODS",
        downloadName: "108年度台電輸變電促協金結算明細表.ods",
      },
      {
        label: "下載 108 年結算明細原檔（PDF）",
        href: "/taipower/files/108-taipower-settlement.pdf",
        fileType: "PDF",
        downloadName: "108年台電公司促協金結算明細表.pdf",
      },
    ],
  },
  {
    id: "107",
    filterLabel: "107 年",
    yearTitle: "民國 107 年（2018）",
    documentTitle: "107 年台電公司促協金結算明細表（安宜里）",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/107-taipower-anyi-ods.png",
        caption: "107 年台電公司促協金結算明細表（安宜里）",
        excerptNote:
          "資料節錄自：高雄市三民區公所〈107年台電公司促協金結算明細表〉（僅摘錄安宜里部分）",
      },
    ],
    files: [
      {
        label: "下載 104–107 年區公所原始試算表（ODS）",
        href: "/taipower/files/104-107-taipower-sanmin.ods",
        fileType: "ODS",
        downloadName: "104至107年台電公司促協金結算明細表.ods",
      },
    ],
  },
  {
    id: "106",
    filterLabel: "106 年",
    yearTitle: "民國 106 年（2017）",
    documentTitle: "106 年台電公司促協金結算明細表（第一期款、第二期款）",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/106-taipower-anyi-p1-ods.png",
        caption: "106 年台電公司促協金結算明細表・第一期款（安宜里）",
        excerptNote:
          "資料節錄自：高雄市三民區公所〈106年台電公司促協金結算明細表(第一期款)〉（僅摘錄安宜里部分）",
      },
      {
        url: "/taipower/images/106-taipower-anyi-p2-ods.png",
        caption: "106 年台電公司促協金結算明細表・第二期款（安宜里）",
        excerptNote:
          "資料節錄自：高雄市三民區公所〈106年台電公司促協金結算明細表(第二期款)〉（僅摘錄安宜里部分）",
      },
    ],
    files: [
      {
        label: "下載 104–107 年區公所原始試算表（ODS）",
        href: "/taipower/files/104-107-taipower-sanmin.ods",
        fileType: "ODS",
        downloadName: "104至107年台電公司促協金結算明細表.ods",
      },
    ],
  },
  {
    id: "105",
    filterLabel: "105 年",
    yearTitle: "民國 105 年（2016）",
    documentTitle: "105 年台電公司促協金結算明細表（列入 106 年度預算）",
    programType: "台電促協金",
    images: [
      {
        url: "/taipower/images/105-taipower-anyi-ods.png",
        caption: "105 年台電公司促協金結算明細表（安宜里）",
        excerptNote:
          "資料節錄自：高雄市三民區公所〈105年台電公司促協金結算明細表(本所列入106年度預算)〉（僅摘錄安宜里部分）",
      },
    ],
    files: [
      {
        label: "下載 104–107 年區公所原始試算表（ODS）",
        href: "/taipower/files/104-107-taipower-sanmin.ods",
        fileType: "ODS",
        downloadName: "104至107年台電公司促協金結算明細表.ods",
      },
    ],
  },
  {
    id: "104",
    filterLabel: "104 年",
    yearTitle: "民國 104 年（2015）",
    documentTitle:
      "104 年台電公司促協金結算明細表 暨 102 年度輸變電協助金（完工）第二期（104 年核銷）",
    programType: "促協金＋輸變電協助金",
    images: [
      {
        url: "/taipower/images/104-taipower-anyi-ods.png",
        caption: "104 年台電公司促協金結算明細表（安宜里）",
        excerptNote:
          "資料節錄自：高雄市三民區公所〈104年台電公司促協金結算明細表(本所列入105年度預算)〉（僅摘錄安宜里部分）",
      },
      {
        url: "/taipower/images/104-transmission-phase2-anyi-p1.png",
        caption: "102 年度輸變電協助金（完工）第二期・104 年核銷（安宜里）",
      },
    ],
    files: [
      {
        label: "下載 104–107 年促協金原始試算表（ODS）",
        href: "/taipower/files/104-107-taipower-sanmin.ods",
        fileType: "ODS",
        downloadName: "104至107年台電公司促協金結算明細表.ods",
      },
      {
        label: "下載 102 年度輸變電協助金第二期原檔（PDF）",
        href: "/taipower/files/104-transmission-phase2-anyi.pdf",
        fileType: "PDF",
        downloadName: "102年度輸變電協助金第二期-安宜里支用明細一覽表.pdf",
      },
    ],
  },
  {
    id: "99-102",
    filterLabel: "99–102 年",
    yearTitle: "民國 99–102 年（2010–2013）",
    documentTitle:
      "台電公司協助本所辦理「96 年度輸變電協助金-新建工程（施工中）」第一期－安宜里支用明細一覽表",
    programType: "輸變電協助金",
    images: [
      {
        url: "/taipower/images/99-102-transmission-phase1-anyi-p1.png",
        caption: "96 年度輸變電協助金第一期（第 1 頁：99–100 年）",
      },
      {
        url: "/taipower/images/99-102-transmission-phase1-anyi-p2.png",
        caption: "96 年度輸變電協助金第一期（第 2 頁：100–102 年）",
      },
    ],
    files: [
      {
        label: "下載 99–102 年第一期明細原始檔（PDF）",
        href: "/taipower/files/99-102-transmission-phase1-anyi.pdf",
        fileType: "PDF",
        downloadName: "96年度輸變電協助金第一期-安宜里支用明細一覽表.pdf",
      },
    ],
  },
];
