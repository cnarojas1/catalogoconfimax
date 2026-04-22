import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/catalog/Header";
import { Hero } from "@/components/catalog/Hero";
import { CategoryFilter } from "@/components/catalog/CategoryFilter";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { Footer } from "@/components/catalog/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CONFIMAX — Catálogo Digital 2026" },
      {
        name: "description",
        content:
          "Catálogo digital CONFIMAX & SURTIMAX 2026. 65 páginas, 12+ marcas en confites, snacks, bebidas y galletas.",
      },
      { property: "og:title", content: "CONFIMAX — Catálogo Digital 2026" },
      {
        property: "og:description",
        content: "Edición especial 2026 — confites, snacks, bebidas y galletas.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Header />
      <Hero />
      <CategoryFilter />
      <ProductGrid />
      <Footer />
    </div>
  );
}
