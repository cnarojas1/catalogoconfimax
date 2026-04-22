import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useBrand } from "@/lib/brand-context";
import { BRAND_CONFIG, type Brand } from "@/lib/brand";

export function BrandSelectorModal() {
  const { selectorOpen, closeSelector, setBrand, hasChosen } = useBrand();

  return (
    <AnimatePresence>
      {selectorOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
          onClick={closeSelector}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl shadow-2xl">
              {hasChosen && (
                <button
                  onClick={closeSelector}
                  aria-label="Cerrar"
                  className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/30"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
              <div className="grid min-h-[480px] grid-cols-1 md:grid-cols-2">
                <BrandHalf id="confimax" onSelect={setBrand} />
                <BrandHalf id="surtimax" onSelect={setBrand} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BrandHalf({ id, onSelect }: { id: Brand; onSelect: (b: Brand) => void }) {
  const cfg = BRAND_CONFIG[id];
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelect(id)}
      className="group relative flex flex-col items-center justify-center gap-6 overflow-hidden p-12 text-center"
      style={{ backgroundColor: id === "confimax" ? "#000000" : "#003DA5" }}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at center, ${cfg.primary}33 0%, transparent 70%)`,
        }}
      />
      <div className="relative z-10">
        <h2
          className="text-6xl font-extrabold tracking-tighter md:text-7xl"
          style={{
            color: id === "confimax" ? cfg.primary : "#FFFFFF",
            fontFamily: id === "confimax" ? "Montserrat, sans-serif" : "Nunito Sans, sans-serif",
          }}
        >
          {cfg.name}
        </h2>
        <p className="mt-3 text-sm font-medium uppercase tracking-[0.3em] text-white/80">
          {cfg.tagline}
        </p>
        <div className="mt-10 inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all group-hover:border-white group-hover:bg-white/10">
          Ingresar al catálogo
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </motion.button>
  );
}
