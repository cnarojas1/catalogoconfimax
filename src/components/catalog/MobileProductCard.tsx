import { memo } from "react";
import { useNavigate } from "@tanstack/react-router";
import { PRODUCT_IMAGES, type Product } from "@/lib/data";

function MobileProductCardBase({ product }: { product: Product }) {
  const navigate = useNavigate();
  const src = product.image ?? PRODUCT_IMAGES[product.sku] ?? PRODUCT_IMAGES[product.id];

  return (
    <button
      type="button"
      onClick={() =>
        navigate({ to: "/catalogo", search: { marca: product.brand } })
      }
      className="flex flex-col overflow-hidden rounded-lg border border-border bg-background text-left shadow-sm transition active:scale-[0.98]"
      style={{ padding: 6 }}
    >
      <div
        className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-md"
        style={{ background: "#F9FAFB" }}
      >
        {src ? (
          <img
            src={src}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="text-4xl">{product.emoji}</span>
        )}
      </div>
      <div className="mt-1.5 flex flex-1 flex-col gap-0.5">
        <h3
          className="line-clamp-2 font-semibold leading-tight"
          style={{ fontSize: 10 }}
        >
          {product.name}
        </h3>
        <p
          className="truncate text-muted-foreground"
          style={{ fontSize: 9 }}
        >
          {product.brand}
        </p>
      </div>
    </button>
  );
}

export const MobileProductCard = memo(MobileProductCardBase);
