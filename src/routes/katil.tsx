import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { CONSENT_VERSION_LABEL, memberSchema, registerMember } from "@/lib/members";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/katil")({
  staticData: {
    sitemap: {
      changefreq: "monthly",
      priority: 0.9,
    },
  },
  head: () => ({
    meta: [
      { title: "Bize Katıl — Çapa Mezunu Mühendisler Topluluğu | Başvuru Formu" },
      {
        name: "description",
        content:
          "Çapa Fen Lisesi mezunu mühendisler, mühendislik öğrencileri ve mezun dayanışma ağına katılmak isteyen Çapalılara özel üyelik başvuru formu.",
      },
      {
        name: "keywords",
        content:
          "çapa mezunu mühendisler üyelik, çapa fen lisesi mezun ağı, çapa mühendisler kayıt, çapalı mühendisler katıl",
      },
      { property: "og:site_name", content: "Çapa Mezunu Mühendisler Topluluğu" },
      {
        property: "og:title",
        content: "Bize Katıl — Çapa Mezunu Mühendisler Topluluğu | Başvuru Formu",
      },
      {
        property: "og:description",
        content: "Çapa mezunu mühendisler topluluğuna katılarak mezun ağımızdaki yerinizi alın.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/katil` },
      { property: "og:image", content: `${SITE_URL}/favicon.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bize Katıl — Çapa Mezunu Mühendisler" },
      {
        name: "twitter:description",
        content: "Çapa mezunu mühendisler ağına katılmak için başvuru formunu doldurun.",
      },
      { name: "twitter:image", content: `${SITE_URL}/favicon.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/katil` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Bize Katıl",
              item: `${SITE_URL}/katil`,
            },
          ],
        }),
      },
    ],
  }),
  component: JoinPage,
});

const fields = [
  {
    name: "full_name",
    label: "Ad Soyad",
    type: "text",
    auto: "name",
    hint: "2–100 karakter, yalnızca harf",
    max: 100,
  },
  {
    name: "email",
    label: "E-posta",
    type: "email",
    auto: "email",
    hint: "Örn. ad@ornek.com",
    max: 255,
  },
  {
    name: "phone",
    label: "Telefon",
    type: "tel",
    auto: "tel",
    hint: "Örn. 0532 123 45 67 veya +90 532 123 45 67",
    max: 20,
  },
  {
    name: "profession",
    label: "Meslek/Sınıf",
    type: "text",
    auto: "organization-title",
    hint: "Örn. İnşaat Mühendisi veya Makine Müh. 3. sınıf",
    max: 130,
  },
  { name: "age", label: "Yaş", type: "number", auto: "off", hint: "Örn. 35", max: 3 },
  {
    name: "graduation_year",
    label: "Çapa'dan Mezun Olduğunuz Yıl",
    type: "number",
    auto: "off",
    hint: "Örn. 2021",
    max: 4,
  },
] as const;

const labels: Record<string, string> = {
  ...Object.fromEntries(fields.map((f) => [f.name, f.label])),
  privacy_accepted: "Açık rıza onayı",
};

function validate(form: HTMLFormElement) {
  const parsed = memberSchema.safeParse(Object.fromEntries(new FormData(form)));
  const errs: Record<string, string> = {};
  if (!parsed.success)
    for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
  return { parsed, errs };
}

function JoinPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function focusField(name: string) {
    formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  }

  function onChange() {
    if (!submitted || !formRef.current) return;
    setErrors(validate(formRef.current).errs);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const { parsed, errs } = validate(event.currentTarget);
    if (!parsed.success) {
      setErrors(errs);
      focusField(Object.keys(errs)[0] ?? "");
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const result = await registerMember({ data: parsed.data });
      if (result.ok) setStatus("done");
      else {
        setStatus("error");
        setMessage(result.error);
      }
    } catch {
      setStatus("error");
      setMessage("Kaydınız şu anda alınamadı. Bağlantınızı kontrol edip tekrar deneyin.");
    }
  }
  const errorKeys = Object.keys(errors);

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase text-accent">
              Çapa Mezunu Mühendisler Topluluğu
            </p>
            <h1 className="mt-3 text-4xl font-bold italic sm:text-5xl">Aramıza katılın</h1>
            <p className="mx-auto mt-4 max-w-md leading-7 text-muted-foreground">
              Topluluk çalışmalarımızdan haberdar olmak ve mezun dayanışmasına katılmak için
              bilgilerinizi bırakın.
            </p>
          </div>

          <div className="mt-10 min-w-0 border border-gold bg-card p-4 shadow-xl min-[360px]:p-6 sm:p-10">
            {status === "done" ? (
              <div className="py-10 text-center" role="status">
                <CheckCircle2 className="mx-auto h-12 w-12 text-accent" aria-hidden />
                <h2 className="mt-5 text-3xl font-bold">Hoş geldiniz!</h2>
                <p className="mt-3 text-muted-foreground">
                  Kaydınız alındı. Aramıza katıldığınız için teşekkür ederiz.
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={onSubmit}
                onChange={onChange}
                className="space-y-5"
                noValidate
              >
                <p className="text-sm text-muted-foreground">Tüm alanlar zorunludur.</p>
                {errorKeys.length > 0 && (
                  <div
                    role="alert"
                    className="border-2 border-destructive bg-destructive/5 p-4 text-sm"
                  >
                    <p className="flex items-center gap-2 font-bold text-destructive">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden /> Formda{" "}
                      {errorKeys.length} alan düzeltilmeli
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-6">
                      {errorKeys.map((k) => (
                        <li key={k}>
                          <button
                            type="button"
                            onClick={() => focusField(k)}
                            className="min-h-8 text-left font-semibold text-destructive underline underline-offset-2"
                          >
                            {labels[k] ?? k}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  {fields.map((field) => (
                    <div
                      key={field.name}
                      className={
                        field.name === "full_name" ||
                        field.name === "email" ||
                        field.name === "phone" ||
                        field.name === "profession"
                          ? "sm:col-span-2"
                          : undefined
                      }
                    >
                      <label htmlFor={field.name} className="mb-2 block text-sm font-bold">
                        {field.label}
                      </label>
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type === "number" ? "text" : field.type}
                        autoComplete={field.auto}
                        maxLength={field.max}
                        inputMode={field.type === "number" ? "numeric" : undefined}
                        aria-invalid={Boolean(errors[field.name])}
                        aria-describedby={`${field.name}-hint${errors[field.name] ? ` ${field.name}-error` : ""}`}
                        className={`min-h-12 w-full border bg-background px-3 text-base outline-none transition focus:ring-2 focus:ring-ring/30 ${errors[field.name] ? "border-destructive border-2" : "border-input focus:border-gold"}`}
                      />
                      {field.hint && (
                        <p id={`${field.name}-hint`} className="mt-1 text-xs text-muted-foreground">
                          {field.hint}
                        </p>
                      )}
                      {errors[field.name] && (
                        <p
                          id={`${field.name}-error`}
                          className="mt-1 flex items-start gap-1.5 text-sm font-medium text-destructive"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-5">
                  <p className="text-sm leading-6 text-muted-foreground">
                    Bilgileriniz; üyelik iletişimi, etkinlik ve eğitim duyuruları, mesleki ağ
                    çalışmaları ve topluluk tanıtım paylaşımları amacıyla işlenecektir. Ayrıntılar
                    için{" "}
                    <Link
                      to="/gizlilik"
                      className="font-bold text-foreground underline decoration-gold underline-offset-4"
                    >
                      Aydınlatma Metni ve Gizlilik
                    </Link>{" "}
                    sayfasını inceleyin (metin sürümü: {CONSENT_VERSION_LABEL}).
                  </p>
                  <label className="mt-4 flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6">
                    <input
                      type="checkbox"
                      name="privacy_accepted"
                      value="true"
                      className="mt-1 h-5 w-5 shrink-0 accent-primary"
                      aria-invalid={Boolean(errors["privacy_accepted"])}
                      aria-describedby={
                        errors["privacy_accepted"] ? "privacy_accepted-error" : undefined
                      }
                    />
                    <span>
                      Aydınlatma metnini okudum; kişisel verilerimin belirtilen amaçlarla
                      işlenmesine açık rıza veriyorum.
                    </span>
                  </label>
                  {errors["privacy_accepted"] && (
                    <p
                      id="privacy_accepted-error"
                      className="mt-1 flex items-start gap-1.5 text-sm font-medium text-destructive"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      {errors["privacy_accepted"]}
                    </p>
                  )}
                </div>
                {status === "error" && (
                  <p className="text-sm text-destructive" aria-live="polite">
                    {message}
                  </p>
                )}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-base"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Kaydı Tamamla — Gönderiliyor…" : "Kaydı Tamamla"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
