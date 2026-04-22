export type Brand = "confimax" | "surtimax";

export const BRAND_CONFIG: Record<
  Brand,
  {
    id: Brand;
    name: string;
    tagline: string;
    primary: string;
    primaryDark: string;
    bgDark: string;
    email: string;
    whatsapp: string; // E.164 digits only, no +
    favicon: string;
    title: string;
  }
> = {
  confimax: {
    id: "confimax",
    name: "CONFIMAX",
    tagline: "Distribuidora Confimax",
    primary: "#CC0000",
    primaryDark: "#990000",
    bgDark: "#000000",
    email: "contacto@confimax.cl",
    whatsapp: "56900000000",
    favicon: "🔴",
    title: "🔴 Catálogo Confimax",
  },
  surtimax: {
    id: "surtimax",
    name: "SURTIMAX",
    tagline: "Distribuidora Surtimax",
    primary: "#003DA5",
    primaryDark: "#002880",
    bgDark: "#001F5C",
    email: "contacto@surtimax.cl",
    whatsapp: "56900000000",
    favicon: "🔵",
    title: "🔵 Catálogo Surtimax",
  },
};

export const STORAGE_KEY = "selected_brand";
