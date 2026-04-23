import { useEffect, useMemo, useState } from "react";
import { useBrand } from "@/lib/brand-context";
import { brandsByDistributor } from "@/lib/data";
import { dbToProduct, fetchProducts, type DbProduct } from "@/lib/products-api";
import type { Product } from "@/lib/data";
import { ProductCard } from "./ProductCard";
import { Loader2, X } from "lucide-react";

export function CatalogView({ initialBrandFilter }: { initialBrandFilter?: string }) {
  const { brand } = useBrand();
  const brands = brandsByDistributor(brand);

  const [dbProducts, setDbProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchProducts(brand)
      .then((p) => {
        if (!cancelled) {
          setDbProducts(p.filter((x) => x.is_active));
          setErr(null);
        }
      })
      .catch((e) => !cancelled && setErr((e as Error).message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [brand]);

  const products: Product[] = useMemo(() => dbProducts.map(dbToProduct), [dbProducts]);
  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products]
  );

  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    initialBrandFilter ? [initialBrandFilter] : []
  );
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) => {
    if (selectedCats.length && !selectedCats.includes(p.category)) return false;
    if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
    if (search && !`${p.name} ${p.brand}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) => {
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };

  const clearAll = () => {
    setSelectedCats([]);
    setSelectedBrands([]);
    setSearch("");
  };

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 lg:px-8 lg:py-14">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
          <div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>

          <FilterGroup title="Categorías">
            {categories.map((c) => (
              <CheckboxRow
                key={c}
                label={c}
                checked={selectedCats.includes(c)}
                onChange={() => toggle(selectedCats, c, setSelectedCats)}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Marcas">
            {brands.map((b) => (
              <CheckboxRow
                key={b.id}
                label={b.name}
                checked={selectedBrands.includes(b.name)}
                onChange={() => toggle(selectedBrands, b.name, setSelectedBrands)}
              />
            ))}
          </FilterGroup>

          {(selectedCats.length > 0 || selectedBrands.length > 0 || search) && (
            <button
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <X className="h-3 w-3" /> Limpiar filtros
            </button>
          )}
        </aside>

        <div>
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight">Productos</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {loading ? "Cargando…" : `${filtered.length} de ${products.length} productos`}
              </p>
            </div>
          </div>

          {err && (
            <div className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {err}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
              <p>No se encontraron productos con esos filtros.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {title}
      </p>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm hover:text-primary">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-border accent-[var(--primary)]"
      />
      <span>{label}</span>
    </label>
  );
}
