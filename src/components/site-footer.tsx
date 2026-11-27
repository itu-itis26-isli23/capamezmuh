import { Link } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import logo from "@/assets/capalogo-512.webp";

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/60 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img src={logo} alt="" className="h-16 w-16 object-contain" />
          <p className="mt-4 max-w-sm font-bold">Çapa Mezunu Mühendisler Topluluğu</p>
          <p className="mt-2 text-sm leading-6 text-primary-foreground/75">
            Veri sorumlusu: Tufan Kaan İsli
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase text-gold-soft">Resmî bilgiler</h2>
          <p className="mt-4 flex gap-3 text-sm leading-6 text-primary-foreground/75">
            <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden />
            Molla Gürani, Turgut Özal Millet Cd. No:114, 34093 Fatih/İstanbul
          </p>
          <a
            className="mt-3 flex min-h-11 min-w-0 items-center gap-3 break-all text-sm text-primary-foreground/90 underline decoration-gold underline-offset-4"
            href="mailto:capamezunumuhendisler@gmail.com"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden /> capamezunumuhendisler@gmail.com
          </a>
        </div>
        <nav aria-label="Yasal ve kurumsal bağlantılar">
          <h2 className="text-sm font-bold uppercase text-gold-soft">Kurumsal</h2>
          <div className="mt-3 flex flex-col items-start">
            <Link
              className="flex min-h-11 items-center text-sm underline decoration-gold underline-offset-4"
              to="/gizlilik"
            >
              Gizlilik ve Aydınlatma
            </Link>
            <Link
              className="flex min-h-11 items-center text-sm underline decoration-gold underline-offset-4"
              to="/iletisim"
            >
              Sponsorluk ve İletişim
            </Link>
          </div>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/15 px-6 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Çapa Mezunu Mühendisler Topluluğu
      </div>
    </footer>
  );
}
