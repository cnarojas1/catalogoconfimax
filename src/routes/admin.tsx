import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { LogOut, Package, ShoppingBag } from "lucide-react";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { BrandProvider } from "@/lib/brand-context";
import { AdminProductsPage } from "@/components/admin/AdminProductsPage";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Panel Admin" }] }),
  component: () => (
    <BrandProvider>
      <AuthProvider>
        <AdminGate />
      </AuthProvider>
    </BrandProvider>
  ),
});

function AdminGate() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Cargando…
      </div>
    );
  }
  if (!user) return null;

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg-alt px-4">
        <div className="max-w-md rounded-xl border border-border bg-background p-8 text-center shadow-md">
          <h1 className="font-display text-2xl font-extrabold">Acceso restringido</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tu cuenta <strong>{user.email}</strong> no tiene rol de administrador.
            Pide al equipo asignarte el rol <code>admin</code>.
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <Link to="/" className="rounded-md border border-border px-4 py-2 text-sm">Volver al sitio</Link>
            <button onClick={signOut} className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-alt">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 lg:px-8">
          <div className="flex items-center gap-6">
            <Link to="/admin" className="font-display text-lg font-extrabold tracking-tight">
              ⚙️ Panel Admin
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              <Link to="/admin" className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground">
                <Package className="h-4 w-4" /> Productos
              </Link>
              <Link to="/" className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground">
                <ShoppingBag className="h-4 w-4" /> Ver catálogo
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-muted-foreground md:inline">{user.email}</span>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold hover:bg-muted"
            >
              <LogOut className="h-3.5 w-3.5" /> Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-5 py-8 lg:px-8">
        <AdminProductsPage />
      </main>
    </div>
  );
}
