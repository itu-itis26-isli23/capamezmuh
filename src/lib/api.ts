// Thin client for the PHP endpoints in public/api/. Every endpoint answers
// with JSON; non-2xx responses carry a user-facing Turkish `error` message.

type ApiOptions = { method?: "GET" | "POST"; body?: unknown };

export async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const hasBody = options.body !== undefined;
  const init: RequestInit = {
    method: options.method ?? (hasBody ? "POST" : "GET"),
    credentials: "same-origin",
    headers: hasBody
      ? { Accept: "application/json", "Content-Type": "application/json" }
      : { Accept: "application/json" },
  };
  if (hasBody) init.body = JSON.stringify(options.body);

  let response: Response;
  try {
    response = await fetch(`/api/${path}`, init);
  } catch {
    throw new Error("Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.");
  }

  const payload = (await response.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!response.ok || payload === null) {
    throw new Error(payload?.error ?? "İstek tamamlanamadı. Lütfen tekrar deneyin.");
  }
  return payload;
}
