import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { deleteMember, listMembers, type Member } from "@/lib/members";
import { deleteNews, listNewsAdmin, saveNews, type NewsRow } from "@/lib/news";
import { getViewStats } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Yönetici — Çapa Mezunu Mühendisler Topluluğu" },
      { name: "description", content: "Topluluk üyeleri ve haberleri için yönetici ekranı." },
      { property: "og:title", content: "Yönetici — Çapa Mezunu Mühendisler Topluluğu" },
      { property: "og:description", content: "Topluluk yönetim ekranı." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Admin,
});

type Stats = Awaited<ReturnType<typeof getViewStats>>;
const emptyNews = {
  id: "",
  title: "",
  excerpt: "",
  target_url: "",
  link_type: "website",
  published_at: new Date().toISOString().slice(0, 10),
  is_published: true,
  sort_order: 0,
  existing_image_url: null as string | null,
};
const shortDate = (value: string) =>
  new Date(`${value}T12:00:00Z`).toLocaleDateString("tr-TR", { day: "2-digit", month: "short" });

function Admin() {
  const [password, setPassword] = useState("");
  const [members, setMembers] = useState<Member[] | null>(null);
  const [news, setNews] = useState<NewsRow[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [draft, setDraft] = useState(emptyNews);
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load(e?: React.FormEvent) {
    e?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const [memberRows, newsRows, statRows] = await Promise.all([
        listMembers({ data: { password } }),
        listNewsAdmin({ data: { password } }),
        getViewStats({ data: { password } }),
      ]);
      setMembers(memberRows);
      setNews(newsRows);
      setStats(statRows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Hata");
    } finally {
      setLoading(false);
    }
  }

  async function download() {
    if (!members) return;
    const XLSX = await import("xlsx");
    const data = members.map((r) => ({
      "Ad Soyad": r.full_name,
      "E-posta": r.email,
      Telefon: r.phone,
      "Meslek/Sınıf": [r.profession, r.class_name].filter(Boolean).join(" / "),
      Yaş: r.age,
      "Mezuniyet Yılı": r.graduation_year,
      "Açık Rıza": r.privacy_accepted ? "Evet" : "Hayır",
      "Rıza Tarihi": r.consent_at ? new Date(r.consent_at).toLocaleString("tr-TR") : "—",
      "Metin Sürümü": r.consent_version ?? "—",
      "Kayıt Tarihi": new Date(r.created_at).toLocaleString("tr-TR"),
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    ws["!cols"] = [
      { wch: 25 },
      { wch: 30 },
      { wch: 18 },
      { wch: 30 },
      { wch: 6 },
      { wch: 14 },
      { wch: 12 },
      { wch: 20 },
      { wch: 14 },
      { wch: 20 },
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Üyeler");
    XLSX.writeFile(wb, `capa-uyeler-${new Date().toISOString().slice(0, 10)}.xlsx`);
  }

  async function blobToBase64(file: Blob) {
    const buffer = await file.arrayBuffer();
    let binary = "";
    for (const byte of new Uint8Array(buffer)) binary += String.fromCharCode(byte);
    return btoa(binary);
  }
  // Resize to max 1200px and re-encode as WebP so news photos stay light on mobile.
  async function optimizeImage(file: File): Promise<Blob> {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.8),
    );
    if (!blob || blob.type !== "image/webp")
      throw new Error("Görsel işlenemedi, lütfen başka bir görsel deneyin");
    return blob;
  }

  async function submitNews(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (image && image.size > 25_000_000) throw new Error("Görsel 25 MB'den küçük olmalıdır");
      if (image && !["image/jpeg", "image/png", "image/webp"].includes(image.type))
        throw new Error("Görsel JPG, PNG veya WebP olmalıdır");
      const optimized = image ? await optimizeImage(image) : null;
      await saveNews({
        data: {
          password,
          news: {
            ...draft,
            id: draft.id || undefined,
            link_type: /instagram\.com/i.test(draft.target_url) ? "instagram" : "website",
            published_at: new Date(`${draft.published_at}T12:00:00.000Z`).toISOString(),
            image_base64: optimized ? await blobToBase64(optimized) : undefined,
            image_type: optimized ? "image/webp" : undefined,
            image_name: image?.name.replace(/\.[^.]+$/, ""),
          },
        },
      });
      setDraft(emptyNews);
      setImage(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Haber kaydedilemedi");
    } finally {
      setSaving(false);
    }
  }

  function edit(item: NewsRow) {
    setDraft({
      id: item.id,
      title: item.title,
      excerpt: item.excerpt,
      target_url: item.target_url,
      link_type: item.link_type,
      published_at: item.published_at.slice(0, 10),
      is_published: item.is_published,
      sort_order: item.sort_order,
      existing_image_url: item.image_url,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function remove(id: string) {
    if (!window.confirm("Bu haberi silmek istediğinize emin misiniz?")) return;
    try {
      await deleteNews({ data: { password, id } });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Haber silinemedi");
    }
  }

  async function removeMember(m: Member) {
    if (!window.confirm(`${m.full_name} kaydını kalıcı olarak silmek istediğinize emin misiniz?`))
      return;
    setError("");
    try {
      await deleteMember({ data: { password, id: m.id } });
      setMembers((rows) => rows?.filter((r) => r.id !== m.id) ?? rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Üye silinemedi");
    }
  }

  if (!members)
    return (
      <main className="min-h-screen">
        <SiteHeader />
        <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-4">
          <form
            onSubmit={load}
            className="w-full max-w-sm border-2 border-gold bg-card p-5 shadow-xl min-[360px]:p-8"
          >
            <h1 className="text-center text-3xl font-semibold">Yönetici Girişi</h1>
            <label htmlFor="password" className="mt-6 block text-sm font-bold">
              Yönetici şifresi
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 min-h-12 w-full border border-input bg-background px-3 text-base outline-none focus:border-gold"
            />
            {error && (
              <p className="mt-2 text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
            <Button disabled={loading || !password} className="mt-4 w-full">
              {loading ? "Giriş — Kontrol ediliyor…" : "Giriş"}
            </Button>
          </form>
        </div>
      </main>
    );

  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-4xl font-semibold">Yönetim</h1>
        {error && (
          <p className="mt-4 text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <Tabs defaultValue="members" className="mt-8 min-w-0">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-1 sm:h-11 sm:w-auto sm:grid-cols-3">
            <TabsTrigger value="members" className="min-h-9 min-w-0">
              Üyeler ({members.length})
            </TabsTrigger>
            <TabsTrigger value="news" className="min-h-9 min-w-0">
              Haberler ({news.length})
            </TabsTrigger>
            <TabsTrigger value="stats" className="min-h-9 min-w-0">
              Ziyaretler
            </TabsTrigger>
          </TabsList>
          <TabsContent value="members" className="mt-6 min-w-0">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:justify-end">
              <Button onClick={() => load()} variant="outline">
                Yenile
              </Button>
              <Button onClick={download}>Excel olarak indir</Button>
            </div>
            <div className="mt-4 max-w-full overflow-x-auto border border-gold bg-card">
              <table className="min-w-[1080px] text-left text-sm">
                <thead className="bg-secondary">
                  <tr>
                    {[
                      "Ad Soyad",
                      "E-posta",
                      "Telefon",
                      "Meslek/Sınıf",
                      "Yaş",
                      "Mezuniyet",
                      "Rıza",
                      "Rıza Tarihi",
                      "Metin Sürümü",
                      "Kayıt",
                      "",
                    ].map((h, i) => (
                      <th key={i} className="px-3 py-3 font-semibold">
                        {h ? h : <span className="sr-only">İşlem</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {members.map((r) => (
                    <tr key={r.id} className="border-t border-border">
                      <td className="px-3 py-3">{r.full_name}</td>
                      <td className="px-3 py-3">{r.email}</td>
                      <td className="px-3 py-3">{r.phone}</td>
                      <td className="px-3 py-3">
                        {[r.profession, r.class_name].filter(Boolean).join(" / ")}
                      </td>
                      <td className="px-3 py-3">{r.age}</td>
                      <td className="px-3 py-3">{r.graduation_year}</td>
                      <td className="px-3 py-3">{r.privacy_accepted ? "Evet" : "Hayır"}</td>
                      <td className="whitespace-nowrap px-3 py-3">
                        {r.consent_at
                          ? new Date(r.consent_at).toLocaleString("tr-TR", {
                              dateStyle: "short",
                              timeStyle: "short",
                            })
                          : "—"}
                      </td>
                      <td className="px-3 py-3">{r.consent_version ?? "—"}</td>
                      <td className="px-3 py-3">
                        {new Date(r.created_at).toLocaleDateString("tr-TR")}
                      </td>
                      <td className="px-2 py-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 text-destructive"
                          onClick={() => void removeMember(r)}
                          title="Üyeyi sil"
                        >
                          <Trash2 aria-hidden />
                          <span className="sr-only">{r.full_name} kaydını sil</span>
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {members.length === 0 && (
                    <tr>
                      <td colSpan={11} className="px-3 py-8 text-center text-muted-foreground">
                        Henüz kayıt yok.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </TabsContent>
          <TabsContent value="news" className="mt-6 min-w-0">
            <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <form
                onSubmit={submitNews}
                className="min-w-0 border border-gold bg-card p-4 min-[360px]:p-6"
              >
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <h2 className="min-w-0 text-2xl font-bold">
                    {draft.id ? "Haberi düzenle" : "Yeni haber"}
                  </h2>
                  {draft.id && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="shrink-0"
                      onClick={() => setDraft(emptyNews)}
                    >
                      <Plus aria-hidden /> Yeni
                    </Button>
                  )}
                </div>
                <div className="mt-6 space-y-4">
                  <label className="block min-w-0 text-sm font-bold">
                    Başlık
                    <input
                      required
                      type="text"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className="mt-2 min-h-12 w-full border border-input bg-background px-3 text-base font-normal outline-none focus:border-gold"
                    />
                  </label>
                  <label className="block min-w-0 text-sm font-bold">
                    Haber / Instagram bağlantısı
                    <input
                      required
                      type="url"
                      value={draft.target_url}
                      onChange={(e) => setDraft({ ...draft, target_url: e.target.value })}
                      className="mt-2 min-h-12 w-full border border-input bg-background px-3 text-base font-normal outline-none focus:border-gold"
                    />
                  </label>
                  <label className="block min-w-0 text-sm font-bold">
                    Kısa açıklama
                    <textarea
                      required
                      maxLength={500}
                      value={draft.excerpt}
                      onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                      rows={4}
                      className="mt-2 w-full border border-input bg-background p-3 text-base font-normal outline-none focus:border-gold"
                    />
                  </label>
                  <label className="block min-w-0 overflow-hidden text-sm font-bold">
                    Görsel (JPG, PNG veya WebP; en fazla 5 MB)
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                      className="mt-2 block min-h-12 w-full min-w-0 text-xs file:mr-2 file:min-h-11 file:border-0 file:bg-secondary file:px-3 file:text-xs file:font-bold min-[360px]:text-sm min-[360px]:file:mr-3 min-[360px]:file:px-4 min-[360px]:file:text-sm"
                    />
                  </label>
                  <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                    <label className="block min-w-0 text-sm font-bold">
                      Yayın tarihi
                      <input
                        required
                        type="date"
                        value={draft.published_at}
                        onChange={(e) => setDraft({ ...draft, published_at: e.target.value })}
                        className="mt-2 min-h-12 w-full min-w-0 border border-input bg-background px-3 text-base"
                      />
                    </label>
                    <label className="block min-w-0 text-sm font-bold">
                      Sıra
                      <input
                        type="number"
                        min="0"
                        value={draft.sort_order}
                        onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })}
                        className="mt-2 min-h-12 w-full border border-input bg-background px-3 text-base"
                      />
                    </label>
                  </div>
                  <label className="flex min-h-11 items-center gap-3 text-sm font-bold">
                    <input
                      type="checkbox"
                      checked={draft.is_published}
                      onChange={(e) => setDraft({ ...draft, is_published: e.target.checked })}
                      className="h-5 w-5 shrink-0 accent-primary"
                    />{" "}
                    Yayında göster
                  </label>
                  <Button disabled={saving} className="w-full">
                    {saving ? "Haberi Kaydet — Kaydediliyor…" : "Haberi Kaydet"}
                  </Button>
                </div>
              </form>
              <div className="min-w-0">
                <h2 className="text-2xl font-bold">Kayıtlı haberler</h2>
                <div className="mt-4 space-y-3">
                  {news.map((item) => (
                    <article
                      key={item.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border border-border bg-card p-4 min-[360px]:gap-4 min-[360px]:p-5"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase text-accent">
                          {item.is_published ? "Yayında" : "Taslak"}
                        </p>
                        <h3 className="mt-1 break-words font-bold">{item.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {new Date(item.published_at).toLocaleDateString("tr-TR")}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => edit(item)}
                          title="Düzenle"
                        >
                          <Pencil aria-hidden />
                          <span className="sr-only">Düzenle</span>
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => void remove(item.id)}
                          title="Sil"
                        >
                          <Trash2 aria-hidden />
                          <span className="sr-only">Sil</span>
                        </Button>
                      </div>
                    </article>
                  ))}
                  {news.length === 0 && (
                    <p className="border border-border bg-card p-6 text-muted-foreground">
                      Henüz haber yok.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="stats" className="mt-6 min-w-0">
            <div className="min-w-0 border border-gold bg-card p-4 min-[360px]:p-6">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold">Son 3 ayda site ziyaretleri</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Toplam {stats?.total ?? 0} sayfa görüntülenmesi (günlük dağılım).
                  </p>
                </div>
                <Button variant="outline" onClick={() => load()} className="shrink-0">
                  Yenile
                </Button>
              </div>
              <div className="mt-6 h-64 w-full min-w-0 sm:h-80">
                {stats ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={stats.daily}
                      margin={{ top: 5, right: 8, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--gold)" stopOpacity={0.55} />
                          <stop offset="100%" stopColor="var(--gold)" stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="var(--border)" vertical={false} />
                      <XAxis
                        dataKey="date"
                        tickFormatter={shortDate}
                        tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                        interval={13}
                        tickLine={false}
                        axisLine={{ stroke: "var(--border)" }}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                        tickLine={false}
                        axisLine={false}
                        width={44}
                      />
                      <Tooltip
                        labelFormatter={(v) =>
                          new Date(`${String(v)}T12:00:00Z`).toLocaleDateString("tr-TR", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                          })
                        }
                        formatter={(v) => [`${v as number}`, "Ziyaret"]}
                        contentStyle={{
                          background: "var(--card)",
                          border: "1px solid var(--border)",
                          borderRadius: 0,
                          fontSize: 13,
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="views"
                        stroke="var(--gold)"
                        strokeWidth={2}
                        fill="url(#viewsFill)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-muted-foreground">Veri yükleniyor…</p>
                )}
              </div>
              {stats && stats.total === 0 && (
                <p className="mt-4 text-sm text-muted-foreground">
                  Henüz ziyaret kaydı yok; site ziyaret edildikçe grafik dolacaktır.
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
