export type ProjectStatus = "received" | "in_progress" | "completed";

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: string;
  image_url: string | null;
  source: string;
  is_pinned: boolean;
  published_at: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  before_image_url: string | null;
  after_image_url: string | null;
  gallery_urls?: string[] | null;
  reported_date: string;
  completed_date: string | null;
}

export interface AnnouncementDraft {
  id: string;
  line_user_id: string;
  title: string;
  content: string;
  category: string;
  image_url: string | null;
  status: "pending" | "published" | "cancelled";
  created_at: string;
}
