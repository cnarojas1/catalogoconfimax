import { Link } from "@tanstack/react-router";
import { useBrand } from "@/lib/brand-context";
import { BRAND_CONFIG } from "@/lib/brand";

export function Footer() {
  const { brand } = useBrand();
  const cfg = BRAND_CONFIG[brand];

  return (
    <footer className="bg-nav text-nav mt-24">
      <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-display text-3xl font-extrabold tracking-tight">{cfg.name}</h3>
            <p className="mt-2 text-sm text-white/70">{cfg.tagline}</p>
            <div className="mt-6 space-y-1 text-sm text-white/80">
              <p>{cfg.email}</p>
              <p>+{cfg.whatsapp.slice(0, 2)} {cfg.whatsapp.slice(2, 3)} {cfg.whatsapp.slice(3, 7)} {cfg.whatsapp.slice(7)}</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">Navegación</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/catalogo" className="hover:text-nav-accent">Catálogo</Link></li>
              <li><Link to="/marcas" className="hover:text-nav-accent">Marcas</Link></li>
              <li><Link to="/contacto" className="hover:text-nav-accent">Contacto</Link></li>
              <li><a href="#" className="hover:text-nav-accent">Política de privacidad</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/50">Cotización B2B</p>
            <p className="mt-3 text-sm text-white/80">
              Plataforma exclusiva para clientes mayoristas. Solicita tu cotización personalizada.
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Desarrollado por DigitalizaPlus.cl</p>
          <p>© 2025 {cfg.name}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
