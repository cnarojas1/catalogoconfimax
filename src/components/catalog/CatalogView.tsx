import { memo, useEffect, useMemo, useState } from "react";
import { useBrand } from "@/lib/brand-context";
import { brandsByDistributor } from "@/lib/data";
import { dbToProduct, fetchProducts, type DbProduct } from "@/lib/products-api";
import type { Product } from "@/lib/data";
import { ProductCard } from "./ProductCard";
import { Loader2, X, Search, SlidersHorizontal, ChevronDown } from "lucide-react";

interface CatalogViewProps {
  initialBrandFilter?: string;
  initialCategoryFilter?: string;
}

export function CatalogView({ initialBrandFilter, initialCategoryFilter }: CatalogViewProps) {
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

  const [selectedCats, setSelectedCats] = useState<string[]>(
    initialCategoryFilter ? [initialCategoryFilter] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    initialBrandFilter ? [initialBrandFilter] : []
  );
  const [search, setSearch] = useState("");

  // Mobile drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(true);
  const [brandsOpen, setBrandsOpen] = useState(false);

  // Lock body scroll when drawer open
  useEffect(() => {
    if (drawerOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [drawerOpen]);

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

  const activeFilterCount = selectedCats.length + selectedBrands.length;

  return (
    <>
      {/* ==================== MOBILE LAYOUT (< md) ==================== */}
      <div className="md:hidden">
        {/* Sticky search */}
        <div className="sticky top-[64px] z-40 bg-background px-4 pb-2 pt-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full rounded-[10px] border border-border bg-background pl-9 pr-9 text-sm outline-none focus:border-primary"
              style={{ height: 40 }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Limpiar"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sticky filter trigger */}
        <div
          className="sticky z-[39] flex items-center border-b border-border bg-background px-4"
          style={{ top: 116, height: 44 }}
        >
          <button
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtros{activeFilterCount > 0 ? ` · ${activeFilterCount}` : ""}
          </button>
          <span className="ml-auto text-xs text-muted-foreground">
            {loading ? "Cargando…" : `${filtered.length} productos`}
          </span>
        </div>

        {/* Active chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-1.5 px-4 pt-2">
            {selectedCats.map((c) => (
              <FilterChip key={`c-${c}`} label={c} onRemove={() => toggle(selectedCats, c, setSelectedCats)} />
            ))}
            {selectedBrands.map((b) => (
              <FilterChip key={`b-${b}`} label={b} onRemove={() => toggle(selectedBrands, b, setSelectedBrands)} />
            ))}
          </div>
        )}

        {/* Grid */}
        <div className="px-4 pb-10 pt-3">
          {err && (
            <div className="mb-3 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {err}
            </div>
          )}
          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
              <p className="text-sm">No se encontraron productos.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2" style={{ gap: 8 }}>
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>

        {/* Drawer */}
        {drawerOpen && (
          <>
            <button
              aria-label="Cerrar"
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[60] bg-black/50 animate-in fade-in"
              style={{ animationDuration: "200ms" }}
            />
            <div
              className="fixed inset-x-0 bottom-0 z-[61] flex flex-col bg-background shadow-2xl"
              style={{
                maxHeight: "80vh",
                borderRadius: "16px 16px 0 0",
                animation: "slideUp 300ms ease-out",
              }}
            >
              <style>{`@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}`}</style>
              {/* Handle */}
              <div className="flex justify-center pt-2">
                <div style={{ width: 32, height: 4, background: "#D1D5DB", borderRadius: 999 }} />
              </div>
              {/* Header */}
              <div className="flex items-center justify-between px-4 pb-2 pt-2">
                <h3 className="font-bold">Filtros</h3>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full p-1 text-muted-foreground hover:bg-muted"
                  aria-label="Cerrar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-4 pb-2">
                <Accordion
                  title="Categorías"
                  open={catsOpen}
                  onToggle={() => setCatsOpen((v) => !v)}
                >
                  <PillRow
                    selected={selectedCats.length === 0}
                    onClick={() => setSelectedCats([])}
                    label="Todas"
                  />
                  {categories.map((c) => (
                    <PillRow
                      key={c}
                      selected={selectedCats.includes(c)}
                      onClick={() => toggle(selectedCats, c, setSelectedCats)}
                      label={c}
                    />
                  ))}
                </Accordion>

                <Accordion
                  title="Marcas"
                  open={brandsOpen}
                  onToggle={() => setBrandsOpen((v) => !v)}
                >
                  <PillRow
                    selected={selectedBrands.length === 0}
                    onClick={() => setSelectedBrands([])}
                    label="Todas"
                  />
                  {brands.map((b) => (
                    <PillRow
                      key={b.id}
                      selected={selectedBrands.includes(b.name)}
                      onClick={() => toggle(selectedBrands, b.name, setSelectedBrands)}
                      label={b.name}
                    />
                  ))}
                </Accordion>
              </div>

              {/* Footer */}
              <div className="flex gap-2 border-t border-border bg-background px-4 py-3">
                <button
                  onClick={clearAll}
                  className="flex-1 rounded-lg border border-border bg-background font-semibold text-foreground"
                  style={{ height: 44, fontSize: 14 }}
                >
                  Limpiar filtros
                </button>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="flex-1 rounded-lg bg-primary font-semibold text-primary-foreground"
                  style={{ height: 44, fontSize: 14 }}
                >
                  Ver productos
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ==================== DESKTOP LAYOUT (>= md) — unchanged ==================== */}
      <div className="mx-auto hidden max-w-[1400px] px-5 py-10 md:block lg:px-8 lg:py-14">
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
    </>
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

const FilterChip = memo(function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border animate-in fade-in"
      style={{
        background: "color-mix(in oklab, var(--primary) 10%, transparent)",
        borderColor: "color-mix(in oklab, var(--primary) 30%, transparent)",
        color: "var(--primary)",
        fontSize: 11,
        padding: "4px 10px",
        animationDuration: "150ms",
      }}
    >
      {label}
      <button onClick={onRemove} aria-label={`Quitar ${label}`}>
        <X className="h-3 w-3" />
      </button>
    </span>
  );
});

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border py-2">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-2 text-left font-semibold"
      >
        <span>{title}</span>
        <ChevronDown
          className="h-4 w-4 transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transitionDuration: "200ms" }}
        />
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-200 ease-out"
        style={{ maxHeight: open ? 9999 : 0 }}
      >
        <div className="space-y-1 pb-2">{children}</div>
      </div>
    </div>
  );
}

function PillRow({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center rounded-md px-3 text-left transition-colors"
      style={{
        height: 40,
        fontSize: 14,
        background: selected ? "var(--primary)" : "#F3F4F6",
        color: selected ? "var(--primary-foreground)" : "#374151",
      }}
    >
      {label}
    </button>
  );
}
