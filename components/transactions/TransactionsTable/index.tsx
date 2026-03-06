"use client";

import { AppBadge } from "@/components/ui/app/AppBadge";
import { EmptyState } from "@/components/ui/feedback/EmptyState";
import { PaginationControls } from "@/components/ui/layout/PaginationControls";
import { TransactionType, type TransactionDto, type PaginatedResult } from "@/types";

interface TransactionsTableProps {
  transactions: TransactionDto[];
  loading: boolean;
  pagination: Omit<PaginatedResult<unknown>, "items">;
  onPageChange: (page: number) => void;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

/**
 * Table listing transactions with type badge (income/expense) and pagination controls.
 */
export function TransactionsTable({ transactions, loading, pagination, onPageChange }: TransactionsTableProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <span className="text-sm text-muted-foreground">Carregando...</span>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <EmptyState
        title="Nenhuma transação registrada"
        description="Clique em 'Nova Transação' para começar."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm" aria-label="Lista de transações">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Descrição</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground w-32">Tipo</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Categoria</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Pessoa</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground w-36">Valor</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, idx) => {
              const isIncome = Number(tx.type) === TransactionType.Income;
              return (
                <tr key={tx.id} className={idx % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                  <td className="px-4 py-3 text-foreground">{tx.description}</td>
                  <td className="px-4 py-3">
                    <AppBadge variant={isIncome ? "income" : "expense"}>
                      {isIncome ? "Receita" : "Despesa"}
                    </AppBadge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{tx.categoryDescription}</td>
                  <td className="px-4 py-3 text-muted-foreground">{tx.userName}</td>
                  <td
                    className={`px-4 py-3 text-right font-medium ${
                      isIncome
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {isIncome ? "+" : "-"}
                    {formatCurrency(tx.value)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <PaginationControls
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
        pageSize={pagination.pageSize}
        onPageChange={onPageChange}
      />
    </div>
  );
}
