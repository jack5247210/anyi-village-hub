import ProjectsSection from "@/components/ProjectsSection";
import SiteShell from "@/components/SiteShell";
import { fetchProjects } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const { items } = await fetchProjects();

  return (
    <SiteShell>
      <ProjectsSection projects={items} />
    </SiteShell>
  );
}
