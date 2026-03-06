"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Tag,
  ArrowLeftRight,
  BarChart2,
  Home,
  PieChart,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Início",
    href: "/",
    icon: Home,
  },
  {
    label: "Pessoas",
    href: "/users",
    icon: Users,
  },
  {
    label: "Categorias",
    href: "/categories",
    icon: Tag,
  },
  {
    label: "Transações",
    href: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    label: "Relatório por Pessoa",
    href: "/reports/user",
    icon: BarChart2,
  },
  {
    label: "Relatório por Categoria",
    href: "/reports/category",
    icon: PieChart,
  },
];

/**
 * Menu lateral de navegação principal usando ShadCN styling e Lucide icons.
 */
export function SideMenu() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-60 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Marca */}
      <div className="flex h-14 items-center gap-2.5 border-b border-sidebar-border px-5">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
          <Home className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
        </div>
        <span className="text-sm font-semibold text-sidebar-foreground">
          Domus
        </span>
      </div>

      {/* Navegação */}
      <nav className="flex-1 overflow-y-auto py-4 px-3" aria-label="Navegação principal">
        <ul className="flex flex-col gap-0.5">
          {navItems.map(({ label, href, icon: Icon }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Rodapé */}
      <div className="border-t border-sidebar-border px-5 py-3">
        <p className="text-xs text-muted-foreground">
          Gerenciamento Residencial
        </p>
      </div>
    </aside>
  );
}
