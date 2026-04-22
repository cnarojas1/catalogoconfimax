import { Menu, Search } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-foreground bg-background">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            aria-label="Menu"
            className="border-brutal flex h-10 w-10 items-center justify-center bg-background hover:bg-secondary transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display text-xs font-bold uppercase tracking-widest">
            Catálogos / 2026
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1 border-brutal bg-background px-1 py-1">
          {["Confimax", "Surtimax", "Todos"].map((b, i) => (
            <button
              key={b}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                i === 0
                  ? "bg-foreground text-background"
                  : "text-foreground hover:bg-secondary"
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <button
          aria-label="Search"
          className="border-brutal flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground hover:bg-foreground transition-colors"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
