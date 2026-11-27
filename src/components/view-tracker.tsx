import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { recordPageView } from "@/lib/analytics";

export function ViewTracker() {
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (path.startsWith("/admin")) return;
    void recordPageView({ data: { path } }).catch(() => undefined);
  }, [path]);

  return null;
}
