import AnnouncementsSection from "@/components/AnnouncementsSection";
import SiteShell from "@/components/SiteShell";
import { fetchAnnouncements } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AnnouncementsPage() {
  const { items, isLive } = await fetchAnnouncements();

  return (
    <SiteShell>
      <AnnouncementsSection announcements={items} isLive={isLive} />
    </SiteShell>
  );
}
