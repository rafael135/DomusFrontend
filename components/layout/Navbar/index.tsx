"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import { SideMenu } from "../SideMenu";

const pageTitles: Record<string, string> = {
  "/": "Início",
  "/pessoas": "Pessoas",
  "/categorias": "Categorias",
  "/transacoes": "Transações",
  "/relatorios/por-pessoa": "Relatório por Pessoa",
  "/relatorios/por-categoria": "Relatório por Categoria",
};

/**
 * Barra de navegação superior com título da página e toggle mobile.
 */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const title =
    Object.entries(pageTitles).find(([key]) =>
      key === "/" ? pathname === "/" : pathname.startsWith(key)
    )?.[1] ?? "Domus";

  return (
    <>
      <header className="flex h-14 items-center gap-4 border-b border-border bg-background px-4 md:px-6">
        {/* Toggle mobile */}
        <button
          className="md:hidden rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex-1">
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        </div>
      </header>

      {/* Drawer mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute left-0 top-0 h-full">
            <SideMenu />
          </div>
        </div>
      )}
    </>
  );
}
