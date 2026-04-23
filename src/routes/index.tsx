import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Repeat } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/catalog/SiteLayout";
import { Hero } from "@/components/catalog/Hero";
import { useBrand } from "@/lib/brand-context";
import { BRAND_CONFIG } from "@/lib/brand";
import { brandsByDistributor, CATEGORIES } from "@/lib/data";
import type { Product } from "@/lib/data";
import { dbToProduct, fetchProducts } from "@/lib/products-api";
import { ProductCard } from "@/components/catalog/ProductCard";
import { MobileProductCard } from "@/components/catalog/MobileProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Confimax & Surtimax — Catálogo B2B mayorista" },
      {
        name: "description",
        content:
          "Catálogo digital B2B de Confimax y Surtimax. Confites, snacks, bebidas, conservas y más. Cotización directa por WhatsApp.",
      },
      { property: "og:title", content: "Confimax & Surtimax — Catálogo B2B" },
      { property: "og:description", content: "Cotización mayorista digital. Confimax & Surtimax." },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <SiteLayout>
      <HomeContent />
    </SiteLayout>
  );
}

function HomeContent() {
  const { brand, openSelector } = useBrand();
  const cfg = BRAND_CONFIG[brand];
  const navigate = useNavigate();
  const brands = brandsByDistributor(brand).slice(0, 6);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [allCategories, setAllCategories] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchProducts(brand)
      .then((rows) => {
        if (cancelled) return;
        const active = rows.filter((r) => r.is_active);
        const list = active.filter((r) => r.featured === true).slice(0, 12).map(dbToProduct);
        console.log("[Home] featured found:", list.length, "of", active.length, "active for", brand);
        setFeatured(list);
        const cats = Array.from(new Set(active.map((r) => r.category))).sort();
        setAllCategories(cats);
      })
      .catch((e) => {
        console.error("[Home] fetchProducts failed:", e);
        if (cancelled) return;
        setFeatured([]);
        setAllCategories([]);
      });
    return () => {
      cancelled = true;
    };
  }, [brand]);

  const categoriesForQuick =
    allCategories.length > 0 ? allCategories : (CATEGORIES as readonly string[]);

  return (
    <>
      {/* MOBILE HOME (< md) */}
      <div className="md:hidden">
        <section
          className="relative flex flex-col justify-center px-4"
          style={{
            height: 160,
            background:
              brand === "confimax"
                ? "linear-gradient(135deg, #000000 0%, #CC0000 100%)"
                : `linear-gradient(135deg, ${cfg.primary} 0%, #001F5C 100%)`,
          }}
        >
          <button
            onClick={openSelector}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/10 px-3 py-1 font-semibold text-white backdrop-blur transition active:scale-95"
            style={{ fontSize: 11 }}
            aria-label="Cambiar catálogo"
          >
            <Repeat className="h-3 w-3" />
            Cambiar catálogo
          </button>

          <h1 className="font-bold text-white" style={{ fontSize: 20, lineHeight: 1.15 }}>
            Catálogo Mayorista 2026
          </h1>
          <p className="mt-1 text-white/85" style={{ fontSize: 12 }}>
            Encuentra todo en un solo lugar — {cfg.name}
          </p>
          <Link
            to="/catalogo"
            className="mt-3 inline-flex items-center justify-center self-start rounded-lg bg-white px-4 font-semibold"
            style={{ height: 36, fontSize: 13, color: cfg.primary }}
          >
            Ver catálogo completo →
          </Link>
        </section>

        <section className="px-4 pt-4">
          <h2 className="mb-1.5 font-semibold" style={{ fontSize: 13 }}>
            Categorías
          </h2>
          <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none;}`}</style>
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2">
            {categoriesForQuick.map((c) => (
              <button
                key={c}
                onClick={() => navigate({ to: "/catalogo", search: { categoria: c } })}
                className="flex shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-border bg-background py-2"
                style={{ width: 64 }}
              >
                <span className="text-xl leading-none">{emojiForCategory(c)}</span>
                <span
                  className="line-clamp-1 px-1 text-center text-gray-600 dark:text-gray-300"
                  style={{ fontSize: 10 }}
                >
                  {c}
                </span>
              </button>
            ))}

          </div>
        </section>

        <section className="px-4 pt-3">
          <div className="mb-2 flex items-end justify-between">
            <h2 className="font-bold" style={{ fontSize: 14 }}>
              Productos destacados
            </h2>
            <Link
              to="/catalogo"
              className="font-semibold text-primary"
              style={{ fontSize: 12 }}
            >
              Ver todos →
            </Link>
          </div>
          <div className="grid grid-cols-3" style={{ gap: 6 }}>
            {featured.map((p) => (
              <MobileProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <footer
          className="mt-6 flex flex-col items-center justify-center text-center text-gray-400"
          style={{ height: 48, fontSize: 12 }}
        >
          <p className="font-semibold">{cfg.name}</p>
          <p style={{ fontSize: 10 }}>© 2026 — Todos los derechos reservados</p>
        </footer>
      </div>

      {/* DESKTOP HOME (>= md) */}
      <div className="hidden md:block">
        <Hero />

        <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Selección destacada
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Productos del mes
              </h2>
            </div>
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
            >
              Ver todos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section className="bg-secondary/40 py-16">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Nuestras marcas
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                  Marcas exclusivas
                </h2>
              </div>
              <Link
                to="/marcas"
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                Ver todas <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {brands.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 6) * 0.05 }}
                  className="border-card-brand flex items-center gap-4 rounded-xl border-2 bg-background p-5"
                >
                  <div className="text-4xl">{b.emoji}</div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-extrabold">{b.name}</h3>
                    <p className="text-xs text-muted-foreground">{b.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function emojiForCategory(c: string): string {
  const map: Record<string, string> = {
    Alimentos: "🥫",
    Bebidas: "🥤",
    Snacks: "🍿",
    Confites: "🍬",
    Galletas: "🍪",
    "Cuidado Personal": "🧴",
    Infantil: "🧸",
    Librería: "📚",
  };
  return map[c] ?? "🛒";
}
