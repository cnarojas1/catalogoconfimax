import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, Pencil, Trash2, Search, Image as ImageIcon, Loader2, Upload } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { supabase } from "@/integrations/supabase/client";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct,
  type DbProduct,
} from "@/lib/products-api";

type Distributor = "confimax" | "surtimax";

const EMPTY: Partial<DbProduct> = {
  sku: "",
  name: "",
  brand: "",
  distributor: "confimax",
  category: "Alimentos",
  description: "",
  unit: "",
  emoji: "📦",
  image_url: "",
  price: 0,
  stock: 100,
  featured: false,
  is_new: false,
  is_active: true,
};

export function AdminProductsPage() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [distFilter, setDistFilter] = useState<"all" | Distributor>("all");
  const [editing, setEditing] = useState<Partial<DbProduct> | null>(null);
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    setLoading(true);
    try {
      setProducts(await fetchProducts());
      setErr(null);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    reload();
  }, []);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return products.filter((p) => {
      if (distFilter !== "all" && p.distributor !== distFilter) return false;
      if (!s) return true;
      return (
        p.name.toLowerCase().includes(s) ||
        p.sku.toLowerCase().includes(s) ||
        p.brand.toLowerCase().includes(s)
      );
    });
  }, [products, search, distFilter]);

  const onSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        await updateProduct(editing.id, editing);
      } else {
        await createProduct(editing);
      }
      setEditing(null);
      await reload();
    } catch (e) {
      alert("Error: " + (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (p: DbProduct) => {
    if (!confirm(`¿Eliminar "${p.name}"?`)) return;
    try {
      await deleteProduct(p.id);
      await reload();
    } catch (e) {
      alert("Error: " + (e as Error).message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Productos</h1>
          <p className="text-sm text-muted-foreground">
            {filtered.length} de {products.length} en total
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, SKU, marca…"
              className="w-72 rounded-md border border-border bg-background py-2 pl-8 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>
          <select
            value={distFilter}
            onChange={(e) => setDistFilter(e.target.value as never)}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="all">Todas las distribuidoras</option>
            <option value="confimax">Confimax</option>
            <option value="surtimax">Surtimax</option>
          </select>
          <button
            onClick={() => setEditing({ ...EMPTY })}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-bold text-primary-foreground hover:bg-primary-dark"
          >
            <Plus className="h-4 w-4" /> Nuevo producto
          </button>
        </div>
      </div>

      {err && <div className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{err}</div>}

      <div className="overflow-hidden rounded-xl border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-3 py-2.5 w-12"></th>
                <th className="px-3 py-2.5">SKU</th>
                <th className="px-3 py-2.5">Producto</th>
                <th className="px-3 py-2.5">Marca</th>
                <th className="px-3 py-2.5">Distribuidor</th>
                <th className="px-3 py-2.5">Categoría</th>
                <th className="px-3 py-2.5">Unidad</th>
                <th className="px-3 py-2.5 text-right">Stock</th>
                <th className="px-3 py-2.5"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} className="p-8 text-center text-muted-foreground"><Loader2 className="mx-auto h-5 w-5 animate-spin" /></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={9} className="p-8 text-center text-muted-foreground">Sin productos.</td></tr>
              ) : filtered.map((p) => (
                <tr key={p.id} className="border-t border-border hover:bg-muted/40">
                  <td className="px-3 py-2">
                    {p.image_url ? (
                      <img src={p.image_url} alt="" className="h-10 w-10 rounded object-cover" />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded bg-muted text-xl">{p.emoji}</div>
                    )}
                  </td>
                  <td className="px-3 py-2 font-mono text-xs">{p.sku}</td>
                  <td className="px-3 py-2 font-semibold">{p.name}</td>
                  <td className="px-3 py-2">{p.brand}</td>
                  <td className="px-3 py-2 capitalize">{p.distributor}</td>
                  <td className="px-3 py-2">{p.category}</td>
                  <td className="px-3 py-2">{p.unit}</td>
                  <td className="px-3 py-2 text-right">{p.stock}</td>
                  <td className="px-3 py-2 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => setEditing(p)} className="rounded p-1.5 hover:bg-muted" title="Editar">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => onDelete(p)} className="rounded p-1.5 text-destructive hover:bg-destructive/10" title="Eliminar">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <ProductForm
          value={editing}
          onChange={setEditing}
          onCancel={() => setEditing(null)}
          onSave={onSave}
          saving={saving}
        />
      )}
    </div>
  );
}

function ProductForm({
  value,
  onChange,
  onCancel,
  onSave,
  saving,
}: {
  value: Partial<DbProduct>;
  onChange: (v: Partial<DbProduct>) => void;
  onCancel: () => void;
  onSave: () => void;
  saving: boolean;
}) {
  const set = <K extends keyof DbProduct>(k: K, v: DbProduct[K]) => onChange({ ...value, [k]: v });
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    setUploadErr(null);
    setUploading(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("product-images")
        .upload(path, file, { contentType: file.type, upsert: false });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from("product-images").getPublicUrl(path);
      set("image_url", data.publicUrl);
    } catch (e) {
      setUploadErr((e as Error).message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onCancel}>
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-background p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display text-2xl font-bold">{value.id ? "Editar producto" : "Nuevo producto"}</h2>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="SKU"><input className="inp" value={value.sku ?? ""} onChange={(e) => set("sku", e.target.value)} /></Field>
          <Field label="Nombre"><input className="inp" value={value.name ?? ""} onChange={(e) => set("name", e.target.value)} /></Field>
          <Field label="Marca"><input className="inp" value={value.brand ?? ""} onChange={(e) => set("brand", e.target.value)} /></Field>
          <Field label="Distribuidor">
            <select className="inp" value={value.distributor} onChange={(e) => set("distributor", e.target.value as never)}>
              <option value="confimax">Confimax</option>
              <option value="surtimax">Surtimax</option>
            </select>
          </Field>
          <Field label="Categoría">
            <select className="inp" value={value.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Unidad de venta"><input className="inp" placeholder="Caja x 12" value={value.unit ?? ""} onChange={(e) => set("unit", e.target.value)} /></Field>
          <Field label="Emoji"><input className="inp" value={value.emoji ?? ""} onChange={(e) => set("emoji", e.target.value)} /></Field>
          <Field label="Stock"><input type="number" className="inp" value={value.stock ?? 0} onChange={(e) => set("stock", Number(e.target.value))} /></Field>
          <Field label="Precio referencial"><input type="number" step="0.01" className="inp" value={value.price ?? 0} onChange={(e) => set("price", Number(e.target.value))} /></Field>
          <Field label="Imagen del producto" className="md:col-span-2">
            <div className="flex items-start gap-3">
              {value.image_url ? (
                <img src={value.image_url} alt="" className="h-20 w-20 rounded border border-border object-cover" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded border border-border bg-muted">
                  <ImageIcon className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
              <div className="flex-1 space-y-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleUpload(f);
                    e.target.value = "";
                  }}
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    disabled={uploading}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-3 py-2 text-xs font-bold uppercase tracking-wider hover:bg-muted/70 disabled:opacity-50"
                  >
                    {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                    {uploading ? "Subiendo…" : "Subir imagen"}
                  </button>
                  {value.image_url && (
                    <button
                      type="button"
                      onClick={() => set("image_url", "")}
                      className="rounded-md border border-border px-3 py-2 text-xs font-semibold hover:bg-muted"
                    >
                      Quitar
                    </button>
                  )}
                </div>
                <input
                  className="inp"
                  placeholder="O pega una URL https://..."
                  value={value.image_url ?? ""}
                  onChange={(e) => set("image_url", e.target.value)}
                />
                {uploadErr && <p className="text-xs text-destructive">{uploadErr}</p>}
              </div>
            </div>
          </Field>
          <Field label="Descripción" className="md:col-span-2">
            <textarea rows={2} className="inp" value={value.description ?? ""} onChange={(e) => set("description", e.target.value)} />
          </Field>
          <div className="flex items-center gap-4 md:col-span-2">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!value.featured} onChange={(e) => set("featured", e.target.checked)} /> Destacado
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!value.is_new} onChange={(e) => set("is_new", e.target.checked)} /> Nuevo
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!value.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Activo
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onCancel} className="rounded-md border border-border px-4 py-2 text-sm font-semibold">Cancelar</button>
          <button
            onClick={onSave}
            disabled={saving || !value.sku || !value.name}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground disabled:opacity-50"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Guardar
          </button>
        </div>
      </div>

      <style>{`.inp{width:100%;border:1px solid hsl(var(--border));background:hsl(var(--background));border-radius:6px;padding:8px 10px;font-size:14px;outline:none;}.inp:focus{border-color:var(--primary);}`}</style>
    </div>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
