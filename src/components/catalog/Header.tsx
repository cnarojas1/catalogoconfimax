import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ShoppingCart, Repeat, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useBrand } from "@/lib/brand-context";
import { BRAND_CONFIG } from "@/lib/brand";
import { useCartStore } from "@/lib/cart-store";
import logoConfimax from "@/assets/logo-confimax.png";
import logoSurtimax from "@/assets/logo-surtimax.png";

const NAV = [
  { label: "Inicio", to: "/" },
  { label: "Catálogo", to: "/catalogo" },
  { label: "Marcas", to: "/marcas" },
  { label: "Contacto", to: "/contacto" },
];

export function Header({ onCartClick }: { onCartClick: () => void }) {
  const { brand, openSelector } = useBrand();
  const cfg = BRAND_CONFIG[brand];
  const items = useCartStore((s) => s.carts[brand]);
  const bumpVersion = useCartStore((s) => s.bumpVersion);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const [bump, setBump] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (bumpVersion === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [bumpVersion]);

  return (
    <header className="bg-nav text-nav sticky top-0 z-40 shadow-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link to="/" className="font-display text-2xl font-extrabold tracking-tight" aria-label={cfg.name}>
          {brand === "confimax" ? (
            <img
              src={logoConfimax}
              alt="CONFIMAX - Distribuidora Mayorista"
              className="h-10 w-auto md:h-12"
            />
          ) : (
            <img
              src={logoSurtimax}
              alt="SURTIMAX - Distribuidora Mayorista"
              className="h-10 w-auto md:h-12 object-contain"
            />
          )}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:text-nav-accent"
              activeProps={{ className: "text-nav-accent" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onCartClick}
            className="relative inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold transition hover:bg-white/20"
            aria-label="Abrir carrito de cotización"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">Cotización</span>
            <motion.span
              animate={bump ? { scale: [1, 1.4, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-nav-accent inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold"
              style={{ color: cfg.primary }}
            >
              {count}
            </motion.span>
          </button>

          <button
            onClick={openSelector}
            className="hidden items-center gap-1.5 rounded-md border border-white/30 px-3 py-2 text-xs font-semibold uppercase tracking-wider transition hover:bg-white/10 lg:inline-flex"
            title="Cambiar distribuidor"
          >
            <Repeat className="h-3.5 w-3.5" />
            Cambiar
          </button>

          <button
            className="rounded-md bg-white/10 p-2 md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menú"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 px-5 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-white/10"
                activeProps={{ className: "text-nav-accent" }}
              >
                {n.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                openSelector();
              }}
              className="mt-2 inline-flex items-center gap-2 rounded-md border border-white/30 px-3 py-2 text-xs font-semibold uppercase"
            >
              <Repeat className="h-3.5 w-3.5" /> Cambiar distribuidor
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
