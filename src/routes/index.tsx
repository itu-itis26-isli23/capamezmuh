import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SiteHeader } from "@/components/site-header";
import { getPublishedNews, type PublicNews } from "@/lib/news";
import { SITE_URL } from "@/lib/site";
import video from "@/assets/capaclip.mp4";
import videoPoster from "@/assets/capaclip-poster.jpg";
import logo from "@/assets/capalogo-512.webp";

export const Route = createFileRoute("/")({
  staticData: {
    sitemap: {
      changefreq: "weekly",
      priority: 1.0,
    },
  },
  head: () => ({
    meta: [
      { title: "Çapa Mezunu Mühendisler Topluluğu | Çapa Fen Lisesi Mezunları" },
      {
        name: "description",
        content:
          "Çapa Fen Lisesi mezunu mühendisleri mesleki dayanışma, eğitim ve kariyer paylaşımı etrafında buluşturan bağımsız mezun topluluğu. 1848'den günümüze gelenekten geleceğe.",
      },
      {
        name: "keywords",
        content:
          "çapa mezunu mühendisler, çapa fen lisesi mezunları, çapa mezunları, çapalı mühendisler, çapa mühendislik, çapa fen lisesi mezunlar derneği, çapa lisesi mezunları, darülmuallimin",
      },
      { property: "og:site_name", content: "Çapa Mezunu Mühendisler Topluluğu" },
      {
        property: "og:title",
        content: "Çapa Mezunu Mühendisler Topluluğu | Çapa Fen Lisesi Mezunları",
      },
      {
        property: "og:description",
        content:
          "1848’den gelen eğitim mirasını geleceğin mühendisliğiyle buluşturan mezun topluluğu.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/favicon.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Çapa Mezunu Mühendisler Topluluğu" },
      {
        name: "twitter:description",
        content:
          "Çapa Fen Lisesi mezunu mühendisleri dayanışma, eğitim ve mesleki paylaşım etrafında buluşturan topluluk.",
      },
      { name: "twitter:image", content: `${SITE_URL}/favicon.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: "Çapa Mezunu Mühendisler Topluluğu",
              description:
                "Çapa Fen Lisesi mezunu mühendisleri mesleki dayanışma ve paylaşım etrafında buluşturan topluluk.",
              inLanguage: "tr-TR",
            },
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Çapa Mezunu Mühendisler Topluluğu",
              alternateName: [
                "Çapa Fen Lisesi Mezun Mühendisleri Topluluğu",
                "Çapalı Mühendisler",
                "Çapa Mezunları",
              ],
              slogan: "Gelenekten Geleceğe",
              url: `${SITE_URL}/`,
              logo: `${SITE_URL}/favicon.png`,
              email: "capamezunumuhendisler@gmail.com",
              description:
                "Çapa Fen Lisesi mezunu mühendisleri mesleki dayanışma ve paylaşım etrafında buluşturan mezun topluluğu.",
              areaServed: "İstanbul, Türkiye",
              knowsAbout: ["Mühendislik", "Çapa Fen Lisesi", "Mezun ağı", "Yazılım", "Sanayi"],
              parentOrganization: {
                "@type": "HighSchool",
                name: "Çapa Fen Lisesi",
                foundingDate: "1848",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Fatih",
                  addressRegion: "İstanbul",
                  addressCountry: "TR",
                },
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Molla Gürani, Turgut Özal Millet Cd. No:114",
                postalCode: "34093",
                addressLocality: "Fatih",
                addressRegion: "İstanbul",
                addressCountry: "TR",
              },
              contactPoint: {
                "@type": "ContactPoint",
                email: "capamezunumuhendisler@gmail.com",
                contactType: "sponsorluk ve iletişim",
                availableLanguage: "tr",
              },
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Topluluğa kimler katılabilir?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Çapa mezunu mühendisler, mühendislik öğrencileri ve aktif Çapa Fen Lisesi öğrencileri Bize Katıl formunu doldurarak başvurabilir.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Nasıl katılırım?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Bize Katıl sayfasındaki formu doldurup aydınlatma metnini onaylamanız yeterlidir.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Katılım ücretsiz mi?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Evet, topluluğa katılım tamamen ücretsizdir.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Sponsorluk veya iş birliği için kime ulaşırım?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "capamezunumuhendisler@gmail.com adresine yazabilir, ayrıntılar için Sponsorluk ve İletişim sayfasını inceleyebilirsiniz.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Kişisel verilerim nasıl korunur?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Verileriniz yalnızca aydınlatma metninde belirtilen amaçlarla ve açık rızanızla işlenir. Ayrıntılar Gizlilik ve Aydınlatma sayfasındadır.",
                  },
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

type News = PublicNews;

function NewsSkeleton() {
  return (
    <div className="border border-border bg-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-6">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-7 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}

function NewsImage({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
      {!loaded && <Skeleton className="absolute inset-0 rounded-none" />}
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Topluluğa kimler katılabilir?",
    a: "Çapa mezunu mühendisler, mühendislik öğrencileri ve aktif Çapa Fen Lisesi öğrencileri Bize Katıl formunu doldurarak başvurabilir.",
  },
  {
    q: "Nasıl katılırım?",
    a: "Bize Katıl sayfasındaki formu doldurup aydınlatma metnini onaylamanız yeterlidir.",
  },
  { q: "Katılım ücretsiz mi?", a: "Evet, topluluğa katılım tamamen ücretsizdir." },
  {
    q: "Sponsorluk veya iş birliği için kime ulaşırım?",
    a: (
      <>
        <em>“capamezunumuhendisler@gmail.com”</em> adresine yazabilir, ayrıntılar için{" "}
        <em>Sponsorluk ve İletişim</em> sayfasını inceleyebilirsiniz.
      </>
    ),
  },
  {
    q: "Kişisel verilerim nasıl korunur?",
    a: "Verileriniz yalnızca aydınlatma metninde belirtilen amaçlarla ve açık rızanızla işlenir. Ayrıntılar Gizlilik ve Aydınlatma sayfasındadır.",
  },
];

function Index() {
  const [news, setNews] = useState<News[] | null>(null);
  const [newsError, setNewsError] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);

  const loadPage = useCallback(async (offset: number) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    if (offset > 0) setLoadingMore(true);
    try {
      const res = await getPublishedNews({ data: { offset } });
      setNews((prev) => (offset === 0 ? res.items : [...(prev ?? []), ...res.items]));
      setHasMore(res.hasMore);
    } catch {
      if (offset === 0) setNewsError(true);
      else setHasMore(false);
    } finally {
      loadingRef.current = false;
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    void loadPage(0);
  }, [loadPage]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) void loadPage(news?.length ?? 0);
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, news, loadPage]);

  return (
    <main>
      <section className="relative flex min-h-[92svh] items-center justify-center overflow-hidden">
        <SiteHeader overlay />
        <img
          src={videoPoster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover motion-safe:hidden"
          aria-hidden
        />
        <video
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden [transform:translateZ(0)]"
          style={{ willChange: "transform" }}
          src={video}
          poster={videoPoster}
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
        <div className="absolute inset-0 bg-primary/65" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-4 pb-12 pt-48 text-center text-primary-foreground sm:px-5 sm:pt-28">
          <img
            src={logo}
            alt="Çapa Mezunu Mühendisler Topluluğu arması"
            width="208"
            height="208"
            className="h-36 w-36 object-contain drop-shadow-2xl sm:h-48 sm:w-48"
          />
          <p className="mt-5 text-xs font-bold uppercase text-gold-soft sm:text-sm">
            Çapa Mezunu Mühendisler Topluluğu
          </p>
          <h1 className="heritage-title mt-4 max-w-full px-2 text-3xl font-semibold min-[360px]:text-4xl sm:text-5xl lg:text-6xl">
            Gelenekten Geleceğe
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-7 text-primary-foreground/90 sm:mt-10 sm:text-lg">
            Köklü bir eğitim mirasından aldığımız güçle, mühendisliğin tüm alanlarında birbirimize
            güç katıyoruz.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-7 bg-gold text-base text-accent-foreground hover:bg-gold-soft"
          >
            <Link to="/katil">
              Bize Katıl <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold italic leading-tight sm:text-5xl">
            Aynı sıralardan, ortak bir geleceğe
          </h2>
          <p className="mt-7 text-lg leading-8 text-muted-foreground">
            1848 yılında Darülmuallimin ile atılan ilk adımlardan Mimar Kemalettin imzasını taşıyan
            tarihi yapımıza uzanan köklü mirasımız, nesiller boyu aklın ve bilimin rehberliğinde
            şekillendi. Eğitim tarihimizde çağdaş laboratuvar kültürünün ve modern fen öğretiminin
            öncüsü olan bu ulu çatı, dün ülkenin münevver zihinlerini yetiştirirken bugün geleceğin
            teknolojisini kuran mühendislerine güç veriyor.
          </p>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Çapa Fen Lisesi Mezun Mühendisleri Topluluğu olarak, asırlık mektebimizin bize aşıladığı
            sorgulayan bakışı, araştırma tutkusunu ve köklü dayanışma ruhunu yarınlara taşıyoruz.
            Geçmişten aldığımız ilham ve geleceğe duyduğumuz inançla; mühendisliğin tüm alanlarında
            değer üretmek, birbirimize güç katmak ve dünyayı dönüştüren projelerde omuz omuza vermek
            adına bir aradayız.
          </p>
        </div>
      </section>

      <section
        className="border-y border-border bg-secondary/55 px-4 py-16 sm:px-6 sm:py-24"
        aria-labelledby="haberler-baslik"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase text-accent">Güncel</p>
              <h2 id="haberler-baslik" className="mt-3 text-3xl font-bold italic sm:text-5xl">
                Topluluktan Haberler
              </h2>
            </div>
          </div>
          {news === null && !newsError && (
            <div className="mt-10 grid gap-6 md:grid-cols-3" aria-label="Haberler yükleniyor">
              <span className="sr-only">Haberler yükleniyor…</span>
              {[0, 1, 2].map((item) => (
                <NewsSkeleton key={item} />
              ))}
            </div>
          )}
          {newsError && (
            <p
              className="mt-10 border border-border bg-card p-6 text-muted-foreground"
              role="status"
            >
              Haberler şu anda yüklenemedi. Lütfen daha sonra yeniden deneyin.
            </p>
          )}
          {news?.length === 0 && (
            <p className="mt-10 border border-border bg-card p-8 text-muted-foreground">
              Yeni haberler yakında burada paylaşılacak.
            </p>
          )}
          {news && news.length > 0 && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {news.map((item) => (
                <article
                  key={item.id}
                  className="group flex min-w-0 flex-col overflow-hidden border border-border bg-card shadow-sm transition-transform duration-200 hover:-translate-y-1 motion-reduce:transform-none"
                >
                  {item.image_url && <NewsImage src={item.image_url} />}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase text-accent">
                      {new Intl.DateTimeFormat("tr-TR", { dateStyle: "long" }).format(
                        new Date(item.published_at),
                      )}
                    </p>
                    <h3 className="mt-3 break-words text-xl font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {item.excerpt}
                    </p>
                    <a
                      href={item.target_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-bold text-accent underline decoration-gold underline-offset-4"
                    >
                      Haberi aç <ExternalLink className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                </article>
              ))}
              {loadingMore && [0, 1, 2].map((i) => <NewsSkeleton key={`more-${i}`} />)}
            </div>
          )}
          {hasMore && <div ref={sentinel} className="h-1" aria-hidden />}
        </div>
      </section>

      <section
        className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
        aria-labelledby="sss-baslik"
      >
        <h2 id="sss-baslik" className="text-3xl font-bold italic sm:text-4xl">
          Sık Sorulan Sorular
        </h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                {f.q}
                <span
                  className="shrink-0 text-accent transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-7 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-b border-gold bg-primary px-4 py-16 text-primary-foreground sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
            Çapa mezunu mühendisler ağına katılın.
          </h2>
          <Button
            asChild
            size="lg"
            className="shrink-0 bg-gold text-accent-foreground hover:bg-gold-soft"
          >
            <Link to="/katil">
              Bize Katıl <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
