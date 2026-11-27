import { apiRequest } from "@/lib/api";

// Keep in sync with NEWS_PAGE_SIZE in public/api/_bootstrap.php.
export const NEWS_PAGE_SIZE = 6;

export type PublicNews = {
  id: string;
  title: string;
  excerpt: string;
  image_url: string | null;
  target_url: string;
  link_type: string;
  published_at: string;
  sort_order: number;
};

export type NewsRow = PublicNews & {
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type NewsInput = {
  id?: string | undefined;
  title: string;
  excerpt: string;
  target_url: string;
  link_type: string;
  published_at: string;
  is_published: boolean;
  sort_order: number;
  image_base64?: string | undefined;
  image_type?: "image/webp" | "image/jpeg" | "image/png" | undefined;
  image_name?: string | undefined;
  existing_image_url?: string | null | undefined;
};

export const getPublishedNews = ({ data }: { data: { offset: number } }) =>
  apiRequest<{ items: PublicNews[]; hasMore: boolean }>(
    `news.php?offset=${encodeURIComponent(data.offset)}`,
  );

export const listNewsAdmin = ({ data }: { data: { password: string } }) =>
  apiRequest<NewsRow[]>("admin.php", { body: { ...data, action: "news" } });

export const saveNews = ({ data }: { data: { password: string; news: NewsInput } }) =>
  apiRequest<{ ok: true }>("admin.php", { body: { ...data, action: "saveNews" } });

export const deleteNews = ({ data }: { data: { password: string; id: string } }) =>
  apiRequest<{ ok: true }>("admin.php", { body: { ...data, action: "deleteNews" } });
