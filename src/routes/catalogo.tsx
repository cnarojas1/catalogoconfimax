import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SiteLayout } from "@/components/catalog/SiteLayout";
import { CatalogView } from "@/components/catalog/CatalogView";

const searchSchema = z.object({
  marca: z.string().optional(),
  categoria: z.string().optional(),
});

export const Route = createFileRoute("/catalogo")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Catálogo de productos — Confimax & Surtimax" },
      {
        name: "description",
        content:
          "Explora el catálogo completo. Filtra por categoría, marca y agrega productos a tu cotización.",
      },
      { property: "og:title", content: "Catálogo — Confimax & Surtimax" },
      { property: "og:description", content: "Catálogo B2B mayorista, cotización por WhatsApp." },
    ],
  }),
  component: CatalogPage,
});

function CatalogPage() {
  const { marca, categoria } = Route.useSearch();
  return (
    <SiteLayout>
      <CatalogView initialBrandFilter={marca} initialCategoryFilter={categoria} />
    </SiteLayout>
  );
}
