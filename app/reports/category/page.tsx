"use client";

import { useEffect } from "react";
import { TrendingUp, TrendingDown, Scale } from "lucide-react";
import { PageHeader } from "@/components/ui/layout/PageHeader";
import { AppButton } from "@/components/ui/app/AppButton";
import { StatCard } from "@/components/ui/data/StatCard";
import { AppBadge, type BadgeVariant } from "@/components/ui/app/AppBadge";
import { EmptyState } from "@/components/ui/feedback/EmptyState";
import { TotalsRow } from "@/components/reports/TotalsRow";
import { useReportByCategory } from "./hooks/useReportByCategory";
import { TransactionCategoryType } from "@/types";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const finalityLabel: Record<TransactionCategoryType, string> = {
  [TransactionCategoryType.Expense]: "Despesa",
  [TransactionCategoryType.Income]: "Receita",
  [TransactionCategoryType.Both]: "Ambas",
};

const finalityBadgeVariant: Record<TransactionCategoryType, BadgeVariant> = {
  [TransactionCategoryType.Expense]: "expense",
  [TransactionCategoryType.Income]: "income",
  [TransactionCategoryType.Both]: "both",
};

/**
 * Report page: totals by category.
 * Displays summary cards and a detailed table per category.
 */
export default function ReportByCategoryPage() {
  const { categoryReport, loading, fetchTotalsByCategory } = useReportByCategory();

  useEffect(() => {
    fetchTotalsByCategory();
  }, [fetchTotalsByCategory]);

  return (
    <>
      <PageHeader
        title="Relatório por Categoria"
        description="Total de receitas, despesas e saldo por categoria cadastrada."
        action={
          <AppButton variant="outline" onClick={fetchTotalsByCategory} loading={loading}>
            Atualizar
          </AppButton>
        }
      />

      {categoryReport && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
          <StatCard
            title="Total de Receitas"
            value={formatCurrency(categoryReport.totalIncome)}
            variant="income"
            icon={<TrendingUp className="h-4 w-4" />}
          />
          <StatCard
            title="Total de Despesas"
            value={formatCurrency(categoryReport.totalExpense)}
            variant="expense"
            icon={<TrendingDown className="h-4 w-4" />}
          />
          <StatCard
            title="Saldo Líquido"
            value={formatCurrency(categoryReport.netBalance)}
            variant={categoryReport.netBalance >= 0 ? "income" : "expense"}
            icon={<Scale className="h-4 w-4" />}
          />
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <span className="text-sm text-muted-foreground">Carregando...</span>
        </div>
      ) : !categoryReport || categoryReport.categories.length === 0 ? (
        <EmptyState
          title="Sem dados para exibir"
          description="Cadastre categorias e registre transações para ver o relatório."
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm" aria-label="Relatório de totais por categoria">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Categoria</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground w-32">Finalidade</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Receitas</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Despesas</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Saldo</th>
              </tr>
            </thead>
            <tbody>
              {categoryReport.categories.map((cat, idx) => (
                <tr
                  key={cat.categoryId}
                  className={`border-b border-border last:border-0 ${idx % 2 === 0 ? "bg-card" : "bg-muted/20"}`}
                >
                  <td className="px-4 py-3 text-foreground">{cat.description}</td>
                  <td className="px-4 py-3">
                    <AppBadge variant={finalityBadgeVariant[cat.finality]}>
                      {finalityLabel[cat.finality]}
                    </AppBadge>
                  </td>
                  <td className="px-4 py-3 text-right text-emerald-600 dark:text-emerald-400 font-medium">
                    {formatCurrency(cat.totalIncome)}
                  </td>
                  <td className="px-4 py-3 text-right text-rose-600 dark:text-rose-400 font-medium">
                    {formatCurrency(cat.totalExpense)}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      cat.balance >= 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {formatCurrency(cat.balance)}
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-border bg-muted/60 font-semibold">
                <td className="px-4 py-3 text-foreground font-bold" colSpan={2}>
                  Total Geral
                </td>
                <td className="px-4 py-3 text-right text-emerald-600 dark:text-emerald-400 font-bold">
                  {formatCurrency(categoryReport.totalIncome)}
                </td>
                <td className="px-4 py-3 text-right text-rose-600 dark:text-rose-400 font-bold">
                  {formatCurrency(categoryReport.totalExpense)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-bold ${
                    categoryReport.netBalance >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {formatCurrency(categoryReport.netBalance)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
