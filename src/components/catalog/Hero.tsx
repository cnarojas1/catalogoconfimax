import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Package, Truck } from "lucide-react";
import { useBrand } from "@/lib/brand-context";
import { BRAND_CONFIG } from "@/lib/brand";
import { brandsByDistributor, productsByDistributor } from "@/lib/data";

export function Hero() {
  const { brand, openSelector } = useBrand();
  const cfg = BRAND_CONFIG[brand];
  const productCount = productsByDistributor(brand).length;
  const brandCount = brandsByDistributor(brand).length;

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            brand === "confimax"
              ? "linear-gradient(135deg, #000000 0%, #1a0000 100%)"
              : "linear-gradient(135deg, #003DA5 0%, #001F5C 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            brand === "confimax"
              ? "radial-gradient(circle at 20% 50%, #CC0000 0%, transparent 50%)"
              : "radial-gradient(circle at 80% 50%, #FFFFFF22 0%, transparent 50%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 py-20 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-28">
        <div className="text-white">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur"
          >
            <Sparkles className="h-3 w-3" />
            Cotización mayorista
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tighter md:text-7xl"
          >
            Catálogo
            <br />
            <span style={{ color: brand === "confimax" ? cfg.primary : "#FFFFFF" }}>{cfg.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-lg text-base text-white/80 md:text-lg"
          >
            Explora {productCount}+ productos de {brandCount} marcas exclusivas. Arma tu cotización
            y recíbela directo en WhatsApp.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link
              to="/catalogo"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary-dark"
            >
              Ver catálogo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              onClick={openSelector}
              className="rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white/15"
            >
              Cambiar distribuidor
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4 self-end">
          {[
            { icon: Package, n: productCount, l: "Productos" },
            { icon: Sparkles, n: brandCount, l: "Marcas propias" },
            { icon: Truck, n: "B2B", l: "Mayorista" },
            { icon: Package, n: "8", l: "Categorías" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur"
            >
              <s.icon className="h-5 w-5 text-white/70" />
              <p className="mt-3 font-display text-3xl font-extrabold text-white">{s.n}</p>
              <p className="text-xs uppercase tracking-widest text-white/60">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
