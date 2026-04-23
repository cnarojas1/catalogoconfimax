import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { useBrand } from "@/lib/brand-context";
import { useCartStore } from "@/lib/cart-store";
import { PRODUCT_IMAGES, type Product } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  const { brand } = useBrand();
  const add = useCartStore((s) => s.add);
  const [qty, setQty] = useState(1);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
      className="border-card-brand flex flex-col overflow-hidden rounded-xl border-2 bg-background shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-secondary">
        {(() => {
          const src = product.image ?? PRODUCT_IMAGES[product.sku] ?? PRODUCT_IMAGES[product.id];
          return src ? (
            <img
              src={src}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain p-3 transition-transform duration-500 hover:scale-105"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <span className="text-7xl transition-transform duration-500 hover:scale-110">
              {product.emoji}
            </span>
          );
        })()}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
              Nuevo
            </span>
          )}
          {product.featured && (
            <span className="bg-tag text-tag rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              Destacado
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
          {product.brand}
        </p>
        <h3 className="font-display text-base font-bold leading-tight">{product.name}</h3>
        <p className="line-clamp-2 text-xs text-muted-foreground">{product.description}</p>
        <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>SKU: {product.sku}</span>
          <span>{product.unit}</span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <div className="inline-flex items-center rounded-md border border-border">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-2 py-1.5 hover:bg-muted"
              aria-label="Disminuir"
            >
              <Minus className="h-3 w-3" />
            </button>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="w-10 bg-transparent text-center text-sm font-semibold outline-none"
            />
            <button
              onClick={() => setQty((q) => q + 1)}
              className="px-2 py-1.5 hover:bg-muted"
              aria-label="Aumentar"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <button
            onClick={() => {
              add(brand, product, qty);
              setQty(1);
            }}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary-dark"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Agregar
          </button>
        </div>
      </div>
    </motion.article>
  );
}
