import { useState } from "react";

const categories = [
  "Todos los productos",
  "Confites",
  "Proteínas & Snacks",
  "Bebidas",
  "Galletas",
];

export function CategoryFilter() {
  const [active, setActive] = useState(0);
  return (
    <div className="border-b-2 border-foreground bg-secondary">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
        <div className="flex gap-2 overflow-x-auto py-4 scrollbar-none">
          {categories.map((c, i) => (
            <button
              key={c}
              onClick={() => setActive(i)}
              className={`shrink-0 border-brutal px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all ${
                active === i
                  ? "bg-foreground text-background shadow-brutal-sm"
                  : "bg-background text-foreground hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
