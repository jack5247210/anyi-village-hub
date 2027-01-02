import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import TaipowerSection from "@/components/TaipowerSection";

export const metadata: Metadata = {
  title: "台電協助金支用明細｜周黃線上服務處",
  description:
    "高雄市三民區安宜里歷年台電促協金與輸變電協助金支用明細一覽表，依日期年度分類公開查閱。",
};

export default function TaipowerPage() {
  return (
    <SiteShell>
      <TaipowerSection />
    </SiteShell>
  );
}
