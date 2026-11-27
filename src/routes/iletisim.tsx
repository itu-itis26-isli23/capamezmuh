import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/iletisim")({
  staticData: {
    sitemap: {
      changefreq: "monthly",
      priority: 0.7,
    },
  },
  head: () => ({
    meta: [
      { title: "Sponsorluk ve İletişim — Çapa Mezunu Mühendisler Topluluğu" },
      {
        name: "description",
        content:
          "Çapa Fen Lisesi Mezun Mühendisleri Topluluğu kurumsal iş birlikleri, sponsorluk görüşmeleri ve iletişim kanalları.",
      },
      {
        name: "keywords",
        content:
          "çapa mezunu mühendisler iletişim, çapa fen lisesi sponsorluk, çapa mezunları iş birliği, çapa mezun iletişim",
      },
      { property: "og:site_name", content: "Çapa Mezunu Mühendisler Topluluğu" },
      {
        property: "og:title",
        content: "Sponsorluk ve İletişim — Çapa Mezunu Mühendisler Topluluğu",
      },
      {
        property: "og:description",
        content:
          "Topluluk çalışmaları, kurumsal projeler ve sponsorluk görüşmeleri için bizimle iletişime geçin.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/iletisim` },
      { property: "og:image", content: `${SITE_URL}/favicon.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "İletişim — Çapa Mezunu Mühendisler" },
      {
        name: "twitter:description",
        content: "Çapa Mezunu Mühendisler Topluluğu ile iletişim ve sponsorluk.",
      },
      { name: "twitter:image", content: `${SITE_URL}/favicon.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/iletisim` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE_URL}/` },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "İletişim",
                  item: `${SITE_URL}/iletisim`,
                },
              ],
            },
            {
              "@type": "ContactPage",
              name: "Sponsorluk ve İletişim — Çapa Mezunu Mühendisler Topluluğu",
              url: `${SITE_URL}/iletisim`,
              description: "Çapa Mezunu Mühendisler Topluluğu iletişim ve sponsorluk bilgileri.",
              mainEntity: {
                "@type": "Organization",
                name: "Çapa Mezunu Mühendisler Topluluğu",
                email: "capamezunumuhendisler@gmail.com",
                telephone: "+90-532-680-45-77",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Molla Gürani, Turgut Özal Millet Cd. No:114",
                  postalCode: "34093",
                  addressLocality: "Fatih",
                  addressRegion: "İstanbul",
                  addressCountry: "TR",
                },
              },
            },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <header className="border-b border-gold bg-primary px-4 py-16 text-primary-foreground sm:px-6 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase text-gold-soft">Kurumsal iş birlikleri</p>
          <h1 className="mt-4 text-3xl font-bold italic min-[360px]:text-4xl sm:text-6xl">
            Sponsorluk ve İletişim
          </h1>
          <p className="mt-5 max-w-4xl text-base leading-8 text-primary-foreground/80 sm:text-lg">
            Köklü geçmişimizden aldığımız güçle geleceği inşa eden mühendislik projelerimize destek
            olmak, genç meslektaşlarımızın potansiyelini birlikte açığa çıkarmak ve teknoloji
            dünyasında kalıcı iş birliklerine imza atmak için sponsorluk yoluyla gücümüze güç
            katabilirsiniz. Çapa ruhunu sanayi ve inovasyonla buluşturan ortak adımlar atmak, yeni
            fikirleri hayata geçirmek ya da topluluğumuzla bağ kurmak adına bizimle dilediğiniz an
            iletişime geçebilirsiniz.
          </p>
        </div>
      </header>
      <section className="mx-auto grid max-w-5xl gap-px bg-border px-4 py-16 sm:px-6 md:grid-cols-3">
        <article className="bg-card p-7">
          <Mail className="h-7 w-7 text-accent" aria-hidden />
          <h2 className="mt-5 text-xl font-bold">E-posta</h2>
          <a
            href="mailto:capamezunumuhendisler@gmail.com"
            className="mt-3 block break-all text-sm leading-6 text-muted-foreground underline decoration-gold underline-offset-4"
          >
            capamezunumuhendisler@gmail.com
          </a>
        </article>
        <article className="bg-card p-7">
          <Phone className="h-7 w-7 text-accent" aria-hidden />
          <h2 className="mt-5 text-xl font-bold">Telefon</h2>
          <p className="mt-3 text-muted-foreground">—</p>
        </article>
        <article className="bg-card p-7">
          <MapPin className="h-7 w-7 text-accent" aria-hidden />
          <h2 className="mt-5 text-xl font-bold">Adres</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Molla Gürani, Turgut Özal Millet Cd. No:114, 34093 Fatih/İstanbul
          </p>
        </article>
      </section>
    </main>
  );
}
