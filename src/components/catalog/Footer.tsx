export function Footer() {
  return (
    <footer className="border-t-2 border-foreground bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-5xl font-bold leading-[0.9] tracking-tighter lg:text-7xl">
              CONFIMAX
              <br />
              <span className="text-primary">|</span> SURTIMAX
            </h3>
            <p className="mt-6 max-w-md font-body text-sm text-background/70">
              Distribución mayorista de confites, snacks, bebidas y galletas en
              todo el país. Edición digital 2026.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-5">
            <div>
              <p className="font-display text-[10px] font-bold uppercase tracking-widest text-background/50">
                Recursos
              </p>
              <ul className="mt-3 space-y-2 font-body text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Catálogo PDF</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Lista de precios</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Términos legales</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Localizador de tiendas</a></li>
              </ul>
            </div>
            <div>
              <p className="font-display text-[10px] font-bold uppercase tracking-widest text-background/50">
                Contacto
              </p>
              <ul className="mt-3 space-y-2 font-body text-sm">
                <li>ventas@confimax.co</li>
                <li>+57 300 000 0000</li>
                <li>Mon–Fri · 8:00–18:00</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-background/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[10px] font-bold uppercase tracking-widest text-background/60">
            © 2026 Confimax | Surtimax. Todos los derechos reservados.
          </p>
          <p className="font-display text-[10px] font-bold uppercase tracking-widest text-background/60">
            Edición digital · v2026.1
          </p>
        </div>
      </div>
    </footer>
  );
}
