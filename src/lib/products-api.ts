import { supabase } from "@/integrations/supabase/client";
import type { Brand } from "./brand";
import type { Product } from "./data";

export interface DbProduct {
  id: string;
  legacy_id: string | null;
  sku: string;
  name: string;
  brand: string;
  distributor: Brand;
  category: string;
  description: string;
  unit: string;
  emoji: string;
  image_url: string | null;
  price: number;
  stock: number;
  featured: boolean;
  is_new: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export function dbToProduct(p: DbProduct): Product {
  const imageUrl = p.image_url?.trim() || undefined;

  return {
    id: p.id,
    name: p.name,
    brand: p.brand,
    distributor: p.distributor,
    category: p.category,
    description: p.description,
    sku: p.sku,
    unit: p.unit,
    emoji: p.emoji,
    image: imageUrl,
    featured: p.featured,
    isNew: p.is_new,
  };
}

export async function fetchProducts(distributor?: Brand): Promise<DbProduct[]> {
  let q = supabase.from("products").select("*").order("name");
  if (distributor) q = q.eq("distributor", distributor);
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as DbProduct[];
}

export async function createProduct(p: Partial<DbProduct>) {
  const { data, error } = await supabase.from("products").insert(p as never).select().single();
  if (error) throw error;
  return data as DbProduct;
}

export async function updateProduct(id: string, p: Partial<DbProduct>) {
  const { data, error } = await supabase.from("products").update(p as never).eq("id", id).select().single();
  if (error) throw error;
  return data as DbProduct;
}

export async function deleteProduct(id: string) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}
