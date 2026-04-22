import { useState, type ReactNode } from "react";
import { BrandProvider, useBrand } from "@/lib/brand-context";
import { useCartStore } from "@/lib/cart-store";
import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { BrandSelectorModal } from "./BrandSelectorModal";
import { CartDrawer } from "./CartDrawer";

function LayoutInner({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const hydrate = useCartStore((s) => s.hydrate);
  const { hasChosen, openSelector } = useBrand();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Auto-open selector first time user lands on the site
  useEffect(() => {
    if (!hasChosen) {
      const t = setTimeout(() => openSelector(), 400);
      return () => clearTimeout(t);
    }
  }, [hasChosen, openSelector]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <BrandSelectorModal />
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <BrandProvider>
      <LayoutInner>{children}</LayoutInner>
    </BrandProvider>
  );
}
