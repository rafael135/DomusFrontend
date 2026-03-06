"use client";

import { useEffect } from "react";
import { TrendingUp, TrendingDown, Scale } from "lucide-react";
import { PageHeader } from "@/components/ui/layout/PageHeader";
import { AppButton } from "@/components/ui/app/AppButton";
import { StatCard } from "@/components/ui/data/StatCard";
import { EmptyState } from "@/components/ui/feedback/EmptyState";
import { TotalsRow } from "@/components/reports/TotalsRow";
import { useReportByUser } from "./hooks/useReportByUser";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

/**
 * Report page: totals by person.
 * Displays summary cards and a detailed table per person.
 */
export default function ReportByUserPage() {
  const { userReport, loading, fetchTotalsByUser } = useReportByUser();

  useEffect(() => {
    fetchTotalsByUser();
  }, [fetchTotalsByUser]);

  return (
    <>
      <PageHeader
        title="Relatório por Pessoa"
        description="Total de receitas, despesas e saldo por pessoa cadastrada."
        action={
          <AppButton variant="outline" onClick={fetchTotalsByUser} loading={loading}>
            Atualizar
          </AppButton>
        }
      />

      {userReport && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
          <StatCard
            title="Total de Receitas"
            value={formatCurrency(userReport.totalIncome)}
            variant="income"
            icon={<TrendingUp className="h-4 w-4" />}
          />
          <StatCard
            title="Total de Despesas"
            value={formatCurrency(userReport.totalExpense)}
            variant="expense"
            icon={<TrendingDown className="h-4 w-4" />}
          />
          <StatCard
            title="Saldo Líquido"
            value={formatCurrency(userReport.netBalance)}
            variant={userReport.netBalance >= 0 ? "income" : "expense"}
            icon={<Scale className="h-4 w-4" />}
          />
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <span className="text-sm text-muted-foreground">Carregando...</span>
        </div>
      ) : !userReport || userReport.persons.length === 0 ? (
        <EmptyState
          title="Sem dados para exibir"
          description="Cadastre pessoas e registre transações para ver o relatório."
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm" aria-label="Relatório de totais por pessoa">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Pessoa</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Receitas</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Despesas</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">Saldo</th>
              </tr>
            </thead>
            <tbody>
              {userReport.persons.map((p) => (
                <TotalsRow
                  key={p.personId}
                  label={p.personName}
                  totalIncome={p.totalIncome}
                  totalExpense={p.totalExpense}
                  balance={p.balance}
                />
              ))}
              <TotalsRow
                label="Total Geral"
                totalIncome={userReport.totalIncome}
                totalExpense={userReport.totalExpense}
                balance={userReport.netBalance}
                isTotal
              />
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
