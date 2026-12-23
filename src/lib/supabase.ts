import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { FALLBACK_ANNOUNCEMENTS, FALLBACK_PROJECTS } from "./fallbackData";
import type { Announcement, ProjectItem } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

export function getPublicSupabase(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });
}

export function getAdminSupabase(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseServiceRoleKey) return null;
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false },
  });
}

export async function fetchAnnouncements(): Promise<{
  items: Announcement[];
  isLive: boolean;
}> {
  const client = getPublicSupabase();
  if (!client) {
    return { items: FALLBACK_ANNOUNCEMENTS, isLive: false };
  }

  const { data, error } = await client
    .from("announcements")
    .select("*")
    .order("is_pinned", { ascending: false })
    .order("published_at", { ascending: false })
    .limit(30);

  if (error || !data) {
    console.error("Failed to fetch announcements:", error?.message);
    return { items: FALLBACK_ANNOUNCEMENTS, isLive: false };
  }

  return { items: data as Announcement[], isLive: true };
}

export async function fetchProjects(): Promise<{
  items: ProjectItem[];
  isLive: boolean;
}> {
  const client = getPublicSupabase();
  if (!client) {
    return { items: FALLBACK_PROJECTS, isLive: false };
  }

  const { data, error } = await client
    .from("projects")
    .select("*")
    .order("reported_date", { ascending: false })
    .limit(50);

  if (error || !data) {
    console.error("Failed to fetch projects:", error?.message);
    return { items: FALLBACK_PROJECTS, isLive: false };
  }

  return { items: data as ProjectItem[], isLive: true };
}
