import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import historyText from "@/content/tarihce.txt?raw";
import historyVideo from "@/assets/capasinif.mp4";
import historyVideoPoster from "@/assets/capasinif-poster.jpg";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/tarihcemiz")({
  staticData: {
    sitemap: {
      changefreq: "monthly",
      priority: 0.8,
    },
  },
  head: () => ({
    meta: [
      { title: "Tarihçemiz — Darülmuallimîn'den Çapa Fen Lisesi'ne | Çapa Mezunları" },
      {
        name: "description",
        content:
          "1848'de Darülmuallimîn ile başlayan, Mimar Kemalettin imzalı tarihi binasıyla Türkiye’nin eğitim ve fen mirasını şekillendiren Çapa Fen Lisesi'nin köklü tarihçesi.",
      },
      {
        name: "keywords",
        content:
          "çapa fen lisesi tarihçesi, darülmuallimin, mimar kemalettin çapa, çapa öğretmen okulu, çapa lisesi tarihi, çapa fen lisesi, çapa mezunu mühendisler",
      },
      { property: "og:site_name", content: "Çapa Mezunu Mühendisler Topluluğu" },
      {
        property: "og:title",
        content: "Tarihçemiz — Darülmuallimîn'den Çapa Fen Lisesi'ne | Çapa Mezunları",
      },
      {
        property: "og:description",
        content:
          "1848'de Darülmuallimîn ile başlayan ve Çapa Fen Lisesi ile süregelen ulu eğitim çınarının tarihi.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `${SITE_URL}/tarihcemiz` },
      { property: "og:image", content: `${SITE_URL}/favicon.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Tarihçemiz — Çapa Fen Lisesi Mirası" },
      {
        name: "twitter:description",
        content: "1848'de Darülmuallimîn ile başlayan Çapa Fen Lisesi'nin köklü tarihçesi.",
      },
      { name: "twitter:image", content: `${SITE_URL}/favicon.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/tarihcemiz` }],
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
                  name: "Tarihçemiz",
                  item: `${SITE_URL}/tarihcemiz`,
                },
              ],
            },
            {
              "@type": "Article",
              headline: "Darülmuallimîn'den Çapa Fen Lisesi'ne Uzanan Eğitim Mirası",
              description:
                "1848'de Darülmuallimîn ile başlayan Çapa Fen Lisesi'nin köklü tarihçesi.",
              url: `${SITE_URL}/tarihcemiz`,
              mainEntityOfPage: `${SITE_URL}/tarihcemiz`,
              inLanguage: "tr-TR",
              publisher: {
                "@type": "Organization",
                name: "Çapa Mezunu Mühendisler Topluluğu",
                url: `${SITE_URL}/`,
                logo: `${SITE_URL}/favicon.png`,
              },
            },
          ],
        }),
      },
    ],
  }),
  component: HistoryPage,
});

const paragraphs = historyText
  .split(/\r?\n\s*\r?\n/)
  .map((paragraph) => paragraph.trim())
  .filter(Boolean);
const milestones = [
  { year: "1848", paragraph: 0 },
  { year: "1869", paragraph: 8 },
  { year: "1870", paragraph: 9 },
  { year: "1891", paragraph: 14 },
  { year: "1922", paragraph: 13 },
  { year: "1924", paragraph: 13 },
  { year: "1951", paragraph: 21 },
  { year: "1972", paragraph: 21 },
  { year: "1991", paragraph: 21 },
  { year: "2014", paragraph: 22 },
] as const;

function HistoryPage() {
  return (
    <main>
      <SiteHeader />
      <header className="relative overflow-hidden border-b border-gold bg-primary px-4 py-16 text-primary-foreground sm:px-6 sm:py-24">
        <img
          src={historyVideoPoster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30 saturate-50 sepia-[.18] motion-safe:hidden"
          aria-hidden
        />
        <video
          src={historyVideo}
          poster={historyVideoPoster}
          className="absolute inset-0 h-full w-full object-cover opacity-30 saturate-50 sepia-[.18] motion-reduce:hidden [transform:translateZ(0)]"
          style={{ willChange: "transform" }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          ref={(element) => {
            if (!element) return;
            element.defaultMuted = true;
            element.muted = true;
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-primary/55" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase text-gold-soft">16 Mart 1848’den bugüne</p>
          <h1 className="mt-4 text-4xl font-bold italic sm:text-7xl">Tarihçemiz</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/85">
            Darülmuallimîn ile başlayan, Türkiye’nin eğitim tarihinde derin izler bırakan köklü bir
            miras.
          </p>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:py-20">
        <aside className="hidden lg:block">
          <div className="sticky top-28 border-l border-gold pl-5">
            <p className="text-xs font-bold uppercase text-muted-foreground">Dönüm noktaları</p>
            <ol className="mt-4 space-y-1 text-lg font-bold text-accent">
              {milestones.map(({ year }) => (
                <li key={year}>
                  <a
                    href={`#yil-${year}`}
                    className="flex min-h-9 items-center underline-offset-4 hover:underline focus-visible:underline"
                  >
                    {year}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>
        <article className="min-w-0">
          <nav aria-label="Dönüm noktaları" className="mb-10 flex flex-wrap gap-2 lg:hidden">
            {milestones.map(({ year }) => (
              <a
                key={year}
                href={`#yil-${year}`}
                className="inline-flex min-h-11 items-center border border-gold bg-card px-3 text-sm font-bold text-accent"
              >
                {year}
              </a>
            ))}
          </nav>
          {paragraphs.map((paragraph, index) => {
            const quoted = paragraph.startsWith('"') || paragraph.startsWith("“");
            const years = milestones
              .filter((item) => item.paragraph === index)
              .map((item) => item.year);
            const content = quoted ? (
              <blockquote className="my-4 text-sm italic leading-7 text-muted-foreground sm:text-base">
                {paragraph}
              </blockquote>
            ) : (
              <p className="mb-6 text-base leading-8 text-foreground/85 sm:text-lg sm:leading-9">
                {paragraph}
              </p>
            );
            return (
              <div key={index} className="scroll-mt-28">
                {years.map((year) => (
                  <span key={year} id={`yil-${year}`} className="block scroll-mt-28" aria-hidden />
                ))}
                {content}
              </div>
            );
          })}
        </article>
      </div>
    </main>
  );
}
