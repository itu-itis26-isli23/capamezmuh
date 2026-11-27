import { createFileRoute, Link } from "@tanstack/react-router";
import { CONSENT_VERSION_LABEL } from "@/lib/members";
import { SiteHeader } from "@/components/site-header";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/gizlilik")({
  staticData: {
    sitemap: {
      changefreq: "yearly",
      priority: 0.5,
    },
  },
  head: () => ({
    meta: [
      { title: "Gizlilik ve Aydınlatma Metni — Çapa Mezunu Mühendisler Topluluğu" },
      {
        name: "description",
        content:
          "Çapa Mezunu Mühendisler Topluluğu kişisel verilerin korunması, işlenmesi ve KVKK kapsamındaki haklara ilişkin aydınlatma metni.",
      },
      {
        name: "keywords",
        content:
          "çapa mezunu mühendisler gizlilik, aydınlatma metni, kvkk, kişisel verilerin korunması",
      },
      { property: "og:site_name", content: "Çapa Mezunu Mühendisler Topluluğu" },
      {
        property: "og:title",
        content: "Gizlilik ve Aydınlatma — Çapa Mezunu Mühendisler Topluluğu",
      },
      {
        property: "og:description",
        content: "Üyelik formunda toplanan kişisel verilerin amaçları ve KVKK kapsamındaki haklar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/gizlilik` },
      { property: "og:image", content: `${SITE_URL}/favicon.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Gizlilik ve Aydınlatma — Çapa Mezunu Mühendisler" },
      {
        name: "twitter:description",
        content: "Kişisel verilerin işlenmesine ilişkin aydınlatma metni.",
      },
      { name: "twitter:image", content: `${SITE_URL}/favicon.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/gizlilik` }],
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
              name: "Gizlilik ve Aydınlatma",
              item: `${SITE_URL}/gizlilik`,
            },
          ],
        }),
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main>
      <SiteHeader />
      <article className="mx-auto min-w-0 max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-sm font-bold uppercase text-accent">Kişisel verilerin korunması</p>
        <h1 className="mt-3 text-3xl font-bold min-[360px]:text-4xl sm:text-5xl">
          Aydınlatma Metni ve Gizlilik
        </h1>
        <p className="mt-6 leading-8 text-muted-foreground">
          Son güncelleme (metin sürümü): {CONSENT_VERSION_LABEL}
        </p>
        <div className="mt-10 space-y-9 leading-8 text-foreground/85">
          <section>
            <h2 className="text-2xl font-bold">Veri sorumlusu</h2>
            <p className="mt-3">
              Tufan Kaan İsli — Molla Gürani, Turgut Özal Millet Cd. No:114, 34093 Fatih/İstanbul.
              İletişim:{" "}
              <a
                className="underline decoration-gold underline-offset-4"
                href="mailto:capamezunumuhendisler@gmail.com"
              >
                capamezunumuhendisler@gmail.com
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Toplanan veriler ve amaçlar</h2>
            <p className="mt-3">
              Ad soyad, e-posta, telefon, meslek/sınıf, yaş ve mezuniyet yılı bilgileri; üyelik
              iletişimi, etkinlik ve eğitim duyuruları, mezunlar arası mesleki ağ çalışmaları ile
              ayrı açık rızanız kapsamında topluluk tanıtım paylaşımları için işlenir.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Hukuki sebep ve aktarım</h2>
            <p className="mt-3">
              Veriler açık rızanıza dayanılarak elektronik form aracılığıyla toplanır. Yasal
              zorunluluklar dışında üçüncü kişilere satılmaz; yalnızca belirtilen amaçların
              yürütülmesi için gerekli hizmet sağlayıcılarla, uygun güvenlik önlemleri altında
              paylaşılabilir.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Saklama ve güvenlik</h2>
            <p className="mt-3">
              Veriler, amaçların gerektirdiği süre ve ilgili mevzuattaki zorunlu süreler boyunca
              saklanır; süre sonunda silinir, yok edilir veya anonimleştirilir. Yetkisiz erişime
              karşı makul teknik ve idari önlemler uygulanır.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Haklarınız</h2>
            <p className="mt-3">
              6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi uyarınca verilerinizin
              işlenip işlenmediğini öğrenme, bilgi isteme, düzeltme, silme veya yok etme talep etme,
              aktarılan kişileri öğrenme, otomatik analiz sonucuna itiraz etme ve zararın
              giderilmesini isteme haklarına sahipsiniz.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Başvuru ve rızayı geri çekme</h2>
            <p className="mt-3">
              Taleplerinizi kimliğinizi doğrulamaya yeterli bilgilerle yukarıdaki e-posta adresine
              iletebilirsiniz. Açık rızanızı aynı kanal üzerinden dilediğiniz zaman geri
              çekebilirsiniz; geri çekme öncesindeki işlemlerin hukuka uygunluğu etkilenmez.
            </p>
          </section>
        </div>
        <Link
          to="/katil"
          className="mt-12 inline-flex min-h-11 items-center font-bold text-accent underline underline-offset-4"
        >
          Katılım formuna dön
        </Link>
      </article>
    </main>
  );
}
