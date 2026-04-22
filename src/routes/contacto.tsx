import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/catalog/SiteLayout";
import { useBrand } from "@/lib/brand-context";
import { BRAND_CONFIG } from "@/lib/brand";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Confimax & Surtimax" },
      { name: "description", content: "Conversa con un ejecutivo de ventas mayoristas." },
      { property: "og:title", content: "Contacto — Confimax & Surtimax" },
      { property: "og:description", content: "Solicita tu cotización personalizada." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <ContactContent />
    </SiteLayout>
  ),
});

function ContactContent() {
  const { brand } = useBrand();
  const cfg = BRAND_CONFIG[brand];

  return (
    <div className="mx-auto max-w-[1000px] px-5 py-16 lg:px-8">
      <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
        Hablemos de tu próxima cotización
      </h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Nuestro equipo de {cfg.name} te responde en horario hábil. Estamos para asesorarte.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { icon: MessageCircle, label: "WhatsApp", value: `+${cfg.whatsapp}`, href: `https://wa.me/${cfg.whatsapp}` },
          { icon: Mail, label: "Email", value: cfg.email, href: `mailto:${cfg.email}` },
          { icon: MapPin, label: "Ubicación", value: "Santiago, Chile" },
        ].map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href?.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="border-card-brand block rounded-xl border-2 bg-background p-6 transition hover:shadow-md"
          >
            <c.icon className="h-6 w-6 text-primary" />
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {c.label}
            </p>
            <p className="mt-1 font-semibold">{c.value}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
