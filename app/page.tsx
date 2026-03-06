"use client";

import Link from "next/link";
import {
  Users,
  Tag,
  ArrowLeftRight,
  BarChart2,
  PieChart,
  ArrowRight,
} from "lucide-react";

const modules = [
  {
    title: "Pessoas",
    description: "Cadastre e gerencie as pessoas do domicílio.",
    href: "/users",
    icon: Users,
  },
  {
    title: "Categorias",
    description: "Organize os tipos de receitas e despesas.",
    href: "/categories",
    icon: Tag,
  },
  {
    title: "Transações",
    description: "Registre todas as movimentações financeiras.",
    href: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    title: "Relatório por Pessoa",
    description: "Consulte totais de cada membro da casa.",
    href: "/reports/user",
    icon: BarChart2,
  },
  {
    title: "Relatório por Categoria",
    description: "Analise gastos e receitas por categoria.",
    href: "/reports/category",
    icon: PieChart,
  },
];

/**
 * Página inicial com cartões de navegação rápida para cada módulo.
 */
export default function HomePage() {
  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground text-balance">
          Bem-vindo ao Domus
        </h1>
        <p className="mt-2 text-sm text-muted-foreground text-pretty">
          Gerencie as finanças do seu lar de forma simples e organizada.
          Selecione um módulo para começar.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(({ title, description, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col gap-4 rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">{title}</h2>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                {description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
