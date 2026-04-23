import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
  const { brand } = useBrand();
  const brands = brandsByDistributor(brand).slice(0, 6);
  const [featured, setFeatured] = useState<Product[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchProducts(brand)
      .then((rows) => {
        if (cancelled) return;
        const list = rows
          .filter((r) => r.is_active && r.featured)
          .slice(0, 8)
          .map(dbToProduct);
        setFeatured(list);
      })
      .catch(() => !cancelled && setFeatured([]));
    return () => {
      cancelled = true;
    };
  }, [brand]);

  return (
    <>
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
          {featured.map((p) => (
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
    </>
  );
}
