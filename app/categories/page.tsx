"use client";

import { useEffect, useCallback, useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/layout/PageHeader";
import { AppButton } from "@/components/ui/app/AppButton";
import { CategoriesTable } from "@/components/categories/CategoriesTable";
import { CategoryFormModal } from "@/components/categories/CategoryFormModal";
import { useCategories } from "./hooks/useCategories";

/**
 * Categories management page.
 * Delegates all listing, creation and pagination logic to the co-located useCategories hook.
 */
export default function CategoriesPage() {
  const { categories, pagination, loading, fetchCategories, createCategory } = useCategories();

  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchCategories(1);
  }, [fetchCategories]);

  const handlePageChange = useCallback(
    (page: number) => fetchCategories(page, pagination.pageSize),
    [fetchCategories, pagination.pageSize]
  );

  return (
    <>
      <PageHeader
        title="Categorias"
        description="Gerencie as categorias de transações do sistema."
        action={
          <AppButton leftIcon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>
            Nova Categoria
          </AppButton>
        }
      />
      <CategoriesTable
        categories={categories}
        loading={loading}
        pagination={pagination}
        onPageChange={handlePageChange}
      />
      <CategoryFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={createCategory}
      />
    </>
  );
}
