import { motion } from "framer-motion";

type Product = {
  emoji: string;
  brand: string;
  family: string;
  name: string;
  pack: string;
  tone: "flame" | "volt" | "ink" | "paper";
};

const products: Product[] = [
  { emoji: "🍫", brand: "HAMELIN", family: "Confimax", name: "HAMELIN PRALINE 140 GRS", pack: "1CJ = 12 UND", tone: "flame" },
  { emoji: "🍪", brand: "HAMELIN", family: "Confimax", name: "GALLETA WAFER MIX 200G", pack: "1CJ = 24 UND", tone: "paper" },
  { emoji: "🍭", brand: "SURTIMAX", family: "Confimax", name: "PALETAS FRUTALES 50 UND", pack: "1CJ = 8 UND", tone: "volt" },
  { emoji: "🥜", brand: "SNACKY", family: "Confimax", name: "MANÍ SALADO PREMIUM 500G", pack: "1CJ = 10 UND", tone: "ink" },
  { emoji: "🥤", brand: "FRESHO", family: "Confimax", name: "BEBIDA CÍTRICA 500ML", pack: "1CJ = 24 UND", tone: "paper" },
  { emoji: "🍬", brand: "DULZURA", family: "Confimax", name: "CARAMELOS SURTIDOS 1KG", pack: "1CJ = 6 UND", tone: "flame" },
  { emoji: "🍩", brand: "HAMELIN", family: "Confimax", name: "DONAS GLASEADAS 6PK", pack: "1CJ = 12 UND", tone: "volt" },
  { emoji: "🥨", brand: "SNACKY", family: "Confimax", name: "PRETZEL CRUNCH 250G", pack: "1CJ = 18 UND", tone: "paper" },
];

const toneMap = {
  flame: { card: "bg-primary text-primary-foreground", chip: "bg-foreground text-background" },
  volt: { card: "bg-secondary text-foreground", chip: "bg-foreground text-background" },
  ink: { card: "bg-foreground text-background", chip: "bg-primary text-primary-foreground" },
  paper: { card: "bg-background text-foreground", chip: "bg-foreground text-background" },
};

export function ProductGrid() {
  return (
    <section className="bg-background py-14 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4 border-b-2 border-foreground pb-6">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
              / 04 — Selección destacada
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tighter lg:text-6xl">
              El catálogo<span className="text-primary">.</span>
            </h2>
          </div>
          <span className="hidden md:inline-flex border-brutal bg-secondary px-3 py-1 font-display text-xs font-bold uppercase tracking-widest">
            {products.length} productos
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => {
            const tone = toneMap[p.tone];
            return (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group border-brutal-thick shadow-brutal hover:shadow-brutal-lg transition-shadow ${tone.card} flex flex-col`}
              >
                <div className="flex items-center justify-between border-b-2 border-foreground px-4 py-2">
                  <span className={`${tone.chip} px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest`}>
                    {p.family}
                  </span>
                  <span className="font-display text-[10px] font-bold uppercase tracking-widest opacity-70">
                    /0{i + 1}
                  </span>
                </div>

                <div className="relative flex aspect-square items-center justify-center overflow-hidden border-b-2 border-foreground bg-background/10">
                  <span className="text-[110px] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    {p.emoji}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <p className="font-display text-[10px] font-bold uppercase tracking-widest opacity-80">
                      {p.brand}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold leading-tight tracking-tight">
                      {p.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between border-t-2 border-foreground pt-3">
                    <span className="font-body text-xs font-medium">{p.pack}</span>
                    <span className="font-display text-xs font-bold uppercase tracking-wider underline-offset-4 group-hover:underline">
                      Ver →
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
