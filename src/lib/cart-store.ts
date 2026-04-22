import { create } from "zustand";
import type { Brand } from "./brand";
import type { Product } from "./data";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  carts: Record<Brand, CartItem[]>;
  bumpVersion: number;
  hydrate: () => void;
  add: (brand: Brand, product: Product, qty?: number) => void;
  setQty: (brand: Brand, productId: string, qty: number) => void;
  remove: (brand: Brand, productId: string) => void;
  clear: (brand: Brand) => void;
}

const cartKey = (b: Brand) => `cart_${b}`;

function loadCart(b: Brand): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(cartKey(b));
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(b: Brand, items: CartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(cartKey(b), JSON.stringify(items));
}

export const useCartStore = create<CartState>((set, get) => ({
  carts: { confimax: [], surtimax: [] },
  bumpVersion: 0,
  hydrate: () => {
    set({ carts: { confimax: loadCart("confimax"), surtimax: loadCart("surtimax") } });
  },
  add: (brand, product, qty = 1) => {
    const items = [...get().carts[brand]];
    const existing = items.find((i) => i.product.id === product.id);
    if (existing) existing.quantity += qty;
    else items.push({ product, quantity: qty });
    saveCart(brand, items);
    set({
      carts: { ...get().carts, [brand]: items },
      bumpVersion: get().bumpVersion + 1,
    });
  },
  setQty: (brand, productId, qty) => {
    const items = get()
      .carts[brand].map((i) => (i.product.id === productId ? { ...i, quantity: Math.max(1, qty) } : i));
    saveCart(brand, items);
    set({ carts: { ...get().carts, [brand]: items } });
  },
  remove: (brand, productId) => {
    const items = get().carts[brand].filter((i) => i.product.id !== productId);
    saveCart(brand, items);
    set({ carts: { ...get().carts, [brand]: items } });
  },
  clear: (brand) => {
    saveCart(brand, []);
    set({ carts: { ...get().carts, [brand]: [] } });
  },
}));
