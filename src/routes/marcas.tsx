import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/catalog/SiteLayout";
import { BrandsGrid } from "@/components/catalog/BrandsGrid";

export const Route = createFileRoute("/marcas")({
  head: () => ({
    meta: [
      { title: "Marcas — Confimax & Surtimax" },
      {
        name: "description",
        content: "Conoce las marcas exclusivas que distribuimos.",
      },
      { property: "og:title", content: "Marcas — Confimax & Surtimax" },
      { property: "og:description", content: "Marcas propias y exclusivas de nuestra distribuidora." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <BrandsGrid />
    </SiteLayout>
  ),
});
