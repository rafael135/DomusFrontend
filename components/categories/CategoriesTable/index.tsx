"use client";

import { AppBadge, type BadgeVariant } from "@/components/ui/app/AppBadge";
import { EmptyState } from "@/components/ui/feedback/EmptyState";
import { PaginationControls } from "@/components/ui/layout/PaginationControls";
import { TransactionCategoryType, type CategoryDto, type PaginatedResult } from "@/types";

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

interface CategoriesTableProps {
  categories: CategoryDto[];
  loading: boolean;
  pagination: Omit<PaginatedResult<unknown>, "items">;
  onPageChange: (page: number) => void;
}

/**
 * Table listing categories with finality badge and pagination controls.
 */
export function CategoriesTable({ categories, loading, pagination, onPageChange }: CategoriesTableProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <span className="text-sm text-muted-foreground">Carregando...</span>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <EmptyState
        title="Nenhuma categoria cadastrada"
        description="Clique em 'Nova Categoria' para começar."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm" aria-label="Lista de categorias">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Descrição</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground w-36">Finalidade</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, idx) => (
              <tr key={cat.id} className={idx % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                <td className="px-4 py-3 text-foreground">{cat.description}</td>
                <td className="px-4 py-3">
                  <AppBadge variant={finalityBadgeVariant[cat.finality]}>
                    {finalityLabel[cat.finality]}
                  </AppBadge>
                </td>
              </tr>
            ))}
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
