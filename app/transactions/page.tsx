"use client";

import { useEffect, useCallback, useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/layout/PageHeader";
import { AppButton } from "@/components/ui/app/AppButton";
import { TransactionsTable } from "@/components/transactions/TransactionsTable";
import { TransactionFormModal } from "@/components/transactions/TransactionFormModal";
import { useTransactions } from "./hooks/useTransactions";
import { useUsers } from "@/app/users/hooks/useUsers";
import { useCategories } from "@/app/categories/hooks/useCategories";

/**
 * Transactions management page.
 * Loads users and categories (with a large pageSize) to populate the form selects.
 */
export default function TransactionsPage() {
  const { transactions, pagination, loading, fetchTransactions, createTransaction } = useTransactions();
  const { users, fetchUsers } = useUsers();
  const { categories, fetchCategories } = useCategories();

  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchTransactions(1);
    fetchUsers(1, 100);
    fetchCategories(1, 100);
  }, [fetchTransactions, fetchUsers, fetchCategories]);

  const handlePageChange = useCallback(
    (page: number) => fetchTransactions(page, pagination.pageSize),
    [fetchTransactions, pagination.pageSize]
  );

  return (
    <>
      <PageHeader
        title="Transações"
        description="Registre e consulte as movimentações financeiras do lar."
        action={
          <AppButton leftIcon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
            Nova Transação
          </AppButton>
        }
      />
      <TransactionsTable
        transactions={transactions}
        loading={loading}
        pagination={pagination}
        onPageChange={handlePageChange}
      />
      <TransactionFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={createTransaction}
        users={users}
        categories={categories}
      />
    </>
  );
}
