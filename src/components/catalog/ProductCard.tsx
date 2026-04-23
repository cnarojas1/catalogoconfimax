import { memo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { useBrand } from "@/lib/brand-context";
import { useCartStore } from "@/lib/cart-store";
import { PRODUCT_IMAGES, type Product } from "@/lib/data";

function ProductCardBase({ product }: { product: Product }) {
  const { brand } = useBrand();
  const add = useCartStore((s) => s.add);
  const [qty, setQty] = useState(1);
  const src = product.image ?? PRODUCT_IMAGES[product.sku] ?? PRODUCT_IMAGES[product.id];

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
      className="border-card-brand relative flex flex-col overflow-hidden rounded-xl border-2 bg-background shadow-sm transition-shadow hover:shadow-lg"
    >
      <div
        className="relative flex aspect-square items-center justify-center overflow-hidden"
        style={{ background: "#F9FAFB" }}
      >
        {src ? (
          <img
            src={src}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-2 transition-transform duration-500 hover:scale-105 md:p-3"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <span className="text-5xl transition-transform duration-500 hover:scale-110 md:text-7xl">
            {product.emoji}
          </span>
        )}

        {/* Badges */}
        <div className="absolute left-1.5 top-1.5 flex flex-col gap-1 md:left-2 md:top-2">
          {product.isNew && (
            <span
              className="rounded-full bg-primary px-2 py-0.5 font-bold uppercase tracking-wider text-primary-foreground"
              style={{ fontSize: 9 }}
            >
              Nuevo
            </span>
          )}
          {product.featured && (
            <span
              className="bg-tag text-tag rounded-full px-2 py-0.5 font-bold uppercase tracking-wider"
              style={{ fontSize: 9 }}
            >
              Destacado
            </span>
          )}
        </div>
      </div>

      {/* Mobile body */}
      <div className="flex flex-1 flex-col md:hidden" style={{ padding: 8, gap: 4 }}>
        <p
          className="truncate font-bold uppercase tracking-widest text-muted-foreground"
          style={{ fontSize: 9 }}
        >
          {product.brand}
        </p>
        <h3
          className="line-clamp-2 font-semibold leading-tight"
          style={{ fontSize: 12 }}
        >
          {product.name}
        </h3>
        <p
          className="line-clamp-1 text-gray-500"
          style={{ fontSize: 10 }}
        >
          {product.unit}
        </p>
        <button
          onClick={() => {
            add(brand, product, qty);
          }}
          className="mt-1 inline-flex w-full items-center justify-center gap-1 rounded-md bg-primary font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary-dark"
          style={{ height: 32, fontSize: 11, borderRadius: 6 }}
        >
          <ShoppingCart className="h-3 w-3" />
          Agregar
        </button>
      </div>

      {/* Desktop body — unchanged */}
      <div className="hidden flex-1 flex-col gap-2 p-4 md:flex">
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

export const ProductCard = memo(ProductCardBase);
