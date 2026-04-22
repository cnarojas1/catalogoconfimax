import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { BRAND_CONFIG, STORAGE_KEY, type Brand } from "./brand";

interface BrandContextValue {
  brand: Brand;
  setBrand: (b: Brand) => void;
  hasChosen: boolean;
  openSelector: () => void;
  closeSelector: () => void;
  selectorOpen: boolean;
}

const BrandContext = createContext<BrandContextValue | null>(null);

export function BrandProvider({ children }: { children: ReactNode }) {
  const [brand, setBrandState] = useState<Brand>("confimax");
  const [hasChosen, setHasChosen] = useState(false);
  const [selectorOpen, setSelectorOpen] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY) as Brand | null) : null;
    if (stored === "confimax" || stored === "surtimax") {
      setBrandState(stored);
      setHasChosen(true);
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-brand", brand);
    const cfg = BRAND_CONFIG[brand];
    document.title = cfg.title;
    // dynamic favicon (emoji)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="0.9em" font-size="90">${cfg.favicon}</text></svg>`;
    const url = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [brand]);

  const setBrand = useCallback((b: Brand) => {
    setBrandState(b);
    setHasChosen(true);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, b);
    setSelectorOpen(false);
  }, []);

  return (
    <BrandContext.Provider
      value={{
        brand,
        setBrand,
        hasChosen,
        selectorOpen,
        openSelector: () => setSelectorOpen(true),
        closeSelector: () => setSelectorOpen(false),
      }}
    >
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error("useBrand must be used within BrandProvider");
  return ctx;
}
