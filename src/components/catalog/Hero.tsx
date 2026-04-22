import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-foreground bg-background">
      <div className="bg-grid absolute inset-0 opacity-60" />

      <div className="relative mx-auto grid max-w-[1400px] gap-8 px-5 py-12 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:py-20">
        {/* Left — title block */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border-brutal bg-secondary px-3 py-1 mb-6"
          >
            <Star className="h-3.5 w-3.5 fill-foreground" strokeWidth={2.5} />
            <span className="font-display text-xs font-bold uppercase tracking-widest">
              Edición Especial · 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-[14vw] leading-[0.85] font-bold tracking-tighter sm:text-[88px] lg:text-[136px]"
          >
            CONFI<span className="text-primary">MAX</span>
            <br />
            <span className="inline-flex items-center gap-3">
              2026
              <span className="inline-block h-[0.6em] w-[0.6em] translate-y-[0.05em] bg-foreground" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl font-body text-base text-muted-foreground lg:text-lg"
          >
            Un catálogo digital que reúne lo mejor en confitería, snacks,
            galletas y bebidas. 65 páginas. 12+ marcas. Una sola colección.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button className="group border-brutal-thick shadow-brutal hover:shadow-brutal-sm bg-primary text-primary-foreground px-5 py-3 font-display text-sm font-bold uppercase tracking-wider transition-all hover:translate-x-[3px] hover:translate-y-[3px] inline-flex items-center gap-2">
              Explorar catálogo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="border-brutal shadow-brutal-sm bg-background text-foreground px-5 py-3 font-display text-sm font-bold uppercase tracking-wider transition-all hover:bg-secondary">
              Descargar PDF
            </button>
          </motion.div>
        </div>

        {/* Right — stats stack */}
        <div className="lg:col-span-4">
          <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
            {[
              { n: "65", l: "Páginas", bg: "bg-foreground", fg: "text-background" },
              { n: "12+", l: "Marcas", bg: "bg-secondary", fg: "text-foreground" },
              { n: "04", l: "Categorías", bg: "bg-primary", fg: "text-primary-foreground" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                className={`border-brutal-thick shadow-brutal ${s.bg} ${s.fg} p-4 lg:p-6 flex flex-col justify-between min-h-[110px] lg:min-h-[140px]`}
              >
                <span className="font-display text-[44px] lg:text-[72px] font-bold leading-none tracking-tighter">
                  {s.n}
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-widest mt-2">
                  {s.l}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="border-t-2 border-foreground bg-foreground text-background overflow-hidden">
        <div className="marquee flex whitespace-nowrap py-3">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8 px-8 font-display text-sm font-bold uppercase tracking-widest">
              {[
                "Confites", "★", "Proteínas & Snacks", "★",
                "Bebidas", "★", "Galletas", "★",
                "Edición 2026", "★", "Hamelin", "★",
                "Surtimax", "★", "Snacky", "★",
              ].map((t, i) => (
                <span key={`${dup}-${i}`} className={t === "★" ? "text-primary" : ""}>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
