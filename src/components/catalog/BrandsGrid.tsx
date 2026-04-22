import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useBrand } from "@/lib/brand-context";
import { brandsByDistributor } from "@/lib/data";

export function BrandsGrid() {
  const { brand } = useBrand();
  const brands = brandsByDistributor(brand);

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 lg:px-8 lg:py-14">
      <div className="mb-8 border-b border-border pb-6">
        <h2 className="font-display text-4xl font-extrabold tracking-tight">Nuestras marcas</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {brands.length} marcas exclusivas distribuidas por nosotros.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {brands.map((b, i) => (
          <motion.article
            key={b.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: (i % 4) * 0.05 }}
            whileHover={{ y: -4 }}
            className="border-card-brand flex flex-col rounded-xl border-2 bg-background p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="text-5xl">{b.emoji}</div>
            <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight">
              {b.name}
            </h3>
            {b.slogan && <p className="mt-1 text-xs italic text-muted-foreground">"{b.slogan}"</p>}
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{b.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="bg-tag text-tag rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                {b.category}
              </span>
              <Link
                to="/catalogo"
                search={{ marca: b.name }}
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
              >
                Ver productos <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
