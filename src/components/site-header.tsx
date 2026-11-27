import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/capalogo-512.webp";

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-30 border-b border-primary-foreground/20 bg-primary/45 text-primary-foreground backdrop-blur-md"
          : "sticky top-0 z-30 border-b border-border bg-background/95 text-foreground backdrop-blur-md"
      }
    >
      <div className="relative mx-auto grid min-h-20 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Ana sayfa">
          <img src={logo} alt="" className="h-12 w-12 shrink-0 object-contain" />
          <span className="min-w-0 text-sm font-bold leading-tight sm:text-base">
            Çapa Mezunu Mühendisler Topluluğu
          </span>
        </Link>
        <Button
          type="button"
          size="icon"
          variant="outline"
          className={`shrink-0 xl:hidden ${overlay ? "border-primary-foreground/40 bg-primary/40 text-primary-foreground hover:bg-primary hover:text-primary-foreground" : ""}`}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          aria-controls="mobil-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </Button>
        <nav aria-label="Ana menü" className="hidden items-center gap-1 xl:flex xl:shrink-0">
          <Link
            to="/"
            className="px-3 py-2 text-sm font-semibold transition-opacity hover:opacity-70"
            activeProps={{ className: "underline decoration-gold decoration-2 underline-offset-8" }}
          >
            Ana Sayfa
          </Link>
          <Link
            to="/tarihcemiz"
            className="px-3 py-2 text-sm font-semibold transition-opacity hover:opacity-70"
            activeProps={{ className: "underline decoration-gold decoration-2 underline-offset-8" }}
          >
            Tarihçemiz
          </Link>
          <Link
            to="/iletisim"
            className="px-3 py-2 text-sm font-semibold transition-opacity hover:opacity-70"
            activeProps={{ className: "underline decoration-gold decoration-2 underline-offset-8" }}
          >
            İletişim
          </Link>
          <Button
            asChild
            size="sm"
            className={`shrink-0 ${overlay ? "bg-gold text-accent-foreground hover:bg-gold-soft" : ""}`}
          >
            <Link to="/katil">Bize Katıl</Link>
          </Button>
        </nav>
        {open && (
          <nav
            id="mobil-menu"
            aria-label="Mobil menü"
            className="absolute inset-x-4 top-[calc(100%+0.5rem)] z-50 border border-gold bg-background p-2 text-foreground shadow-xl sm:inset-x-6 xl:hidden"
          >
            <Link
              to="/tarihcemiz"
              className="flex min-h-12 items-center px-4 text-base font-bold"
              activeProps={{ className: "bg-secondary text-accent" }}
            >
              Tarihçemiz
            </Link>
            <Link
              to="/katil"
              className="flex min-h-12 items-center px-4 text-base font-bold"
              activeProps={{ className: "bg-secondary text-accent" }}
            >
              Bize Katıl
            </Link>
            <Link
              to="/iletisim"
              className="flex min-h-12 items-center px-4 text-base font-bold"
              activeProps={{ className: "bg-secondary text-accent" }}
            >
              Sponsorluk ve İletişim
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
