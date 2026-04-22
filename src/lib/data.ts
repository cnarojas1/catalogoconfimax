import type { Brand } from "./brand";

export interface BrandInfo {
  id: string;
  name: string;
  slogan?: string;
  category: string;
  description: string;
  emoji: string;
  distributor: Brand;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  distributor: Brand;
  category: string;
  description: string;
  sku: string;
  unit: string;
  emoji: string;
  featured: boolean;
  isNew: boolean;
}

export const CATEGORIES = [
  "Alimentos",
  "Bebidas",
  "Snacks",
  "Confites",
  "Galletas",
  "Cuidado Personal",
  "Infantil",
  "Librería",
] as const;

export const BRANDS: BrandInfo[] = [
  // CONFIMAX
  { id: "wild-foods", name: "WILD FOODS", category: "Alimentos", description: "Alimentos naturales y saludables", emoji: "🌿", distributor: "confimax" },
  { id: "enerwin", name: "ENERWIN", category: "Bebidas", description: "Bebidas energéticas", emoji: "⚡", distributor: "confimax" },
  { id: "dulcedia", name: "dulcedia", slogan: "El Sabor es Tradición", category: "Confites", description: "Confites y dulces", emoji: "🍬", distributor: "confimax" },
  { id: "hamelin", name: "Hamelin", category: "Librería", description: "Librería y artículos escolares", emoji: "📚", distributor: "confimax" },
  { id: "tamy", name: "TAMY Brands", category: "Cuidado Personal", description: "Higiene y cuidado personal", emoji: "🧴", distributor: "confimax" },
  { id: "little-toys", name: "LITTLE TOYS", category: "Infantil", description: "Juguetes infantiles", emoji: "🧸", distributor: "confimax" },
  { id: "gumys", name: "GUMY'S", category: "Snacks", description: "Gomitas y snacks dulces", emoji: "🍭", distributor: "confimax" },
  { id: "aloe-win", name: "ALOE Win", category: "Bebidas", description: "Productos de aloe vera", emoji: "🌵", distributor: "confimax" },
  { id: "bebetc", name: "BEBETC", category: "Infantil", description: "Artículos para bebés", emoji: "👶", distributor: "confimax" },
  { id: "vitelli", name: "Vitelli", category: "Alimentos", description: "Alimentos italianos / pastas", emoji: "🍝", distributor: "confimax" },

  // SURTIMAX
  { id: "malloco", name: "Malloco®", category: "Alimentos", description: "Conservas y alimentos regionales", emoji: "🥫", distributor: "surtimax" },
  { id: "bigtime", name: "BiGTiME®", category: "Snacks", description: "Snacks y alimentos rápidos", emoji: "🍿", distributor: "surtimax" },
  { id: "verdeflor", name: "verdeflor®", slogan: "Conservas Seleccionadas", category: "Alimentos", description: "Conservas vegetales", emoji: "🌽", distributor: "surtimax" },
  { id: "el-buho", name: "El Buho®", category: "Alimentos", description: "Productos gourmet y delicatessen", emoji: "🦉", distributor: "surtimax" },
  { id: "pipeore", name: "Pipeore.", category: "Alimentos", description: "Salsas y condimentos", emoji: "🌶️", distributor: "surtimax" },
  { id: "yerbamate", name: "YERBAMATE", category: "Bebidas", description: "Bebidas de yerba mate", emoji: "🧉", distributor: "surtimax" },
  { id: "gullon", name: "gullón", category: "Galletas", description: "Galletas y bollería", emoji: "🍪", distributor: "surtimax" },
  { id: "mrpro", name: "MRPRO", category: "Alimentos", description: "Proteínas y suplementos deportivos", emoji: "💪", distributor: "surtimax" },
  { id: "sonrieyahora", name: "sonrieyahora", category: "Cuidado Personal", description: "Higiene bucal y cuidado oral", emoji: "🦷", distributor: "surtimax" },
  { id: "twentys", name: "Twenty's", category: "Snacks", description: "Snacks y conveniencia", emoji: "🥨", distributor: "surtimax" },
  { id: "sabros", name: "SABRO'S", category: "Alimentos", description: "Saborizantes y aderezos", emoji: "🧂", distributor: "surtimax" },
];

export const PRODUCTS: Product[] = [
  // CONFIMAX
  { id: "c1", name: "Granola Premium 500g", brand: "WILD FOODS", distributor: "confimax", category: "Alimentos", description: "Mezcla artesanal de avena, frutos secos y miel.", sku: "WF-GR500", unit: "Caja x 12", emoji: "🥣", featured: true, isNew: false },
  { id: "c2", name: "Bebida Energética Tropical 500ml", brand: "ENERWIN", distributor: "confimax", category: "Bebidas", description: "Energía instantánea con sabor tropical.", sku: "EW-TR500", unit: "Caja x 24", emoji: "⚡", featured: false, isNew: true },
  { id: "c3", name: "Caramelos Surtidos 1kg", brand: "dulcedia", distributor: "confimax", category: "Confites", description: "Surtido clásico de caramelos duros.", sku: "DD-CS1K", unit: "Caja x 6", emoji: "🍬", featured: true, isNew: false },
  { id: "c4", name: "Cuaderno Universitario 100 hjs", brand: "Hamelin", distributor: "confimax", category: "Librería", description: "Cuaderno cosido tapa dura.", sku: "HM-CU100", unit: "Pack x 10", emoji: "📓", featured: false, isNew: false },
  { id: "c5", name: "Shampoo Familiar 1L", brand: "TAMY Brands", distributor: "confimax", category: "Cuidado Personal", description: "Fórmula suave para uso diario.", sku: "TM-SH1L", unit: "Caja x 12", emoji: "🧴", featured: false, isNew: true },
  { id: "c6", name: "Auto de Carrera Mini", brand: "LITTLE TOYS", distributor: "confimax", category: "Infantil", description: "Autitos coleccionables a escala.", sku: "LT-AC01", unit: "Display x 24", emoji: "🏎️", featured: true, isNew: false },
  { id: "c7", name: "Gomitas Frutales 500g", brand: "GUMY'S", distributor: "confimax", category: "Snacks", description: "Gomitas suaves de frutas reales.", sku: "GM-GF500", unit: "Caja x 12", emoji: "🍭", featured: false, isNew: false },
  { id: "c8", name: "Bebida de Aloe Vera 500ml", brand: "ALOE Win", distributor: "confimax", category: "Bebidas", description: "Hidratación natural con pulpa de aloe.", sku: "AW-AV500", unit: "Caja x 20", emoji: "🌵", featured: false, isNew: true },
  { id: "c9", name: "Pañales Premium Talla M", brand: "BEBETC", distributor: "confimax", category: "Infantil", description: "Ultra absorbentes 24h.", sku: "BB-PMM", unit: "Pack x 4", emoji: "👶", featured: true, isNew: false },
  { id: "c10", name: "Pasta Penne 500g", brand: "Vitelli", distributor: "confimax", category: "Alimentos", description: "Pasta italiana de sémola de trigo durum.", sku: "VT-PE500", unit: "Caja x 20", emoji: "🍝", featured: false, isNew: false },
  { id: "c11", name: "Galletas Wafer Mix 200g", brand: "dulcedia", distributor: "confimax", category: "Galletas", description: "Wafer multisabor crujiente.", sku: "DD-WF200", unit: "Caja x 24", emoji: "🍪", featured: false, isNew: false },
  { id: "c12", name: "Maní Salado Premium 500g", brand: "WILD FOODS", distributor: "confimax", category: "Snacks", description: "Maní seleccionado, tostado y salado.", sku: "WF-MS500", unit: "Caja x 10", emoji: "🥜", featured: true, isNew: false },

  // SURTIMAX
  { id: "s1", name: "Atún en Aceite 170g", brand: "Malloco®", distributor: "surtimax", category: "Alimentos", description: "Atún lomito en aceite vegetal.", sku: "ML-AT170", unit: "Caja x 24", emoji: "🐟", featured: true, isNew: false },
  { id: "s2", name: "Papas Fritas Mega 250g", brand: "BiGTiME®", distributor: "surtimax", category: "Snacks", description: "Snack crocante sabor original.", sku: "BT-PF250", unit: "Caja x 18", emoji: "🍟", featured: false, isNew: true },
  { id: "s3", name: "Choclo en Conserva 300g", brand: "verdeflor®", distributor: "surtimax", category: "Alimentos", description: "Granos dulces seleccionados.", sku: "VF-CH300", unit: "Caja x 12", emoji: "🌽", featured: true, isNew: false },
  { id: "s4", name: "Aceite de Oliva Extra Virgen 500ml", brand: "El Buho®", distributor: "surtimax", category: "Alimentos", description: "Prensado en frío, gourmet.", sku: "EB-AO500", unit: "Caja x 12", emoji: "🫒", featured: true, isNew: false },
  { id: "s5", name: "Salsa BBQ Ahumada 350g", brand: "Pipeore.", distributor: "surtimax", category: "Alimentos", description: "Salsa parrillera con humo natural.", sku: "PP-BBQ350", unit: "Caja x 12", emoji: "🌶️", featured: false, isNew: true },
  { id: "s6", name: "Yerba Mate Tradicional 1kg", brand: "YERBAMATE", distributor: "surtimax", category: "Bebidas", description: "Mezcla clásica con palo.", sku: "YM-TR1K", unit: "Caja x 10", emoji: "🧉", featured: false, isNew: false },
  { id: "s7", name: "Galletas María 200g", brand: "gullón", distributor: "surtimax", category: "Galletas", description: "Galleta dorada clásica.", sku: "GL-MA200", unit: "Caja x 24", emoji: "🍪", featured: true, isNew: false },
  { id: "s8", name: "Proteína Whey Vainilla 1kg", brand: "MRPRO", distributor: "surtimax", category: "Alimentos", description: "Concentrado de suero, alta pureza.", sku: "MR-WV1K", unit: "Pack x 6", emoji: "💪", featured: false, isNew: true },
  { id: "s9", name: "Pasta Dental Menta 90g", brand: "sonrieyahora", distributor: "surtimax", category: "Cuidado Personal", description: "Protección anticaries diaria.", sku: "SY-PM90", unit: "Caja x 24", emoji: "🦷", featured: false, isNew: false },
  { id: "s10", name: "Pretzels Salados 300g", brand: "Twenty's", distributor: "surtimax", category: "Snacks", description: "Pretzels horneados clásicos.", sku: "TW-PS300", unit: "Caja x 18", emoji: "🥨", featured: false, isNew: false },
  { id: "s11", name: "Sazonador Universal 500g", brand: "SABRO'S", distributor: "surtimax", category: "Alimentos", description: "Mezcla de especias para todo uso.", sku: "SB-SU500", unit: "Caja x 12", emoji: "🧂", featured: false, isNew: false },
  { id: "s12", name: "Duraznos en Conserva 820g", brand: "verdeflor®", distributor: "surtimax", category: "Alimentos", description: "Mitades en almíbar.", sku: "VF-DC820", unit: "Caja x 12", emoji: "🍑", featured: true, isNew: false },
];

export function productsByDistributor(brand: Brand): Product[] {
  return PRODUCTS.filter((p) => p.distributor === brand);
}

export function brandsByDistributor(brand: Brand): BrandInfo[] {
  return BRANDS.filter((b) => b.distributor === brand);
}
