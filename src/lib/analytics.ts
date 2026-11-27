import { apiRequest } from "@/lib/api";

export type DailyViews = { date: string; views: number };

export const recordPageView = ({ data }: { data: { path: string } }) =>
  apiRequest<{ ok: true }>("pageview.php", { body: data });

export const getViewStats = ({ data }: { data: { password: string } }) =>
  apiRequest<{ daily: DailyViews[]; total: number }>("admin.php", {
    body: { ...data, action: "stats" },
  });
