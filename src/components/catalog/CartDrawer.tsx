import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, MessageCircle } from "lucide-react";
import { useBrand } from "@/lib/brand-context";
import { BRAND_CONFIG } from "@/lib/brand";
import { useCartStore } from "@/lib/cart-store";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { brand } = useBrand();
  const cfg = BRAND_CONFIG[brand];
  const items = useCartStore((s) => s.carts[brand]);
  const setQty = useCartStore((s) => s.setQty);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const buildWhatsappLink = () => {
    const lines = items.map(
      (i) => `• ${i.quantity} x ${i.product.name} (${i.product.brand}) — SKU ${i.product.sku}`
    );
    const body = `Hola ${cfg.name}, quiero cotizar los siguientes productos:%0A%0A${lines.join("%0A")}`;
    return `https://wa.me/${cfg.whatsapp}?text=${body}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div className="flex items-center gap-2">
                <button onClick={onClose} aria-label="Cerrar" className="rounded p-1 hover:bg-muted">
                  <X className="h-5 w-5" />
                </button>
                <h2 className="font-display text-lg font-bold">🛒 Carrito de Cotización</h2>
              </div>
              {items.length > 0 && (
                <button
                  onClick={() => clear(brand)}
                  className="text-xs font-semibold text-muted-foreground hover:text-primary"
                >
                  Vaciar todo
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
                  <div className="text-6xl">🛒</div>
                  <p className="mt-4 text-sm">Tu carrito está vacío.</p>
                  <p className="mt-1 text-xs">Agrega productos desde el catálogo.</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex gap-3 rounded-lg border border-border bg-secondary/30 p-3"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-background text-3xl">
                        {item.product.emoji}
                      </div>
                      <div className="flex flex-1 flex-col gap-1">
                        <p className="text-sm font-semibold leading-tight">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">{item.product.brand} · {item.product.unit}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-border">
                            <button
                              onClick={() => setQty(brand, item.product.id, item.quantity - 1)}
                              className="px-2 py-1 hover:bg-muted"
                              aria-label="Disminuir"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => setQty(brand, item.product.id, item.quantity + 1)}
                              className="px-2 py-1 hover:bg-muted"
                              aria-label="Aumentar"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => remove(brand, item.product.id)}
                            className="text-muted-foreground hover:text-destructive"
                            aria-label="Eliminar"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t bg-secondary/20 px-5 py-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total de productos</span>
                <span className="font-bold">{totalItems} ítems</span>
              </div>
              <a
                href={items.length > 0 ? buildWhatsappLink() : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={items.length === 0}
                className={`flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary-dark ${
                  items.length === 0 ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                Enviar por WhatsApp
              </a>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                Te conectaremos con un ejecutivo de {cfg.name}.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
