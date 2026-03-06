"use client";

import { useState, useCallback } from "react";
import { categoriesService } from "@/services/categories.service";
import type {
  CategoryDto,
  CreateCategoryCommand,
  TransactionCategoryType,
  PaginatedResult,
} from "@/types";

const DEFAULT_PAGE_SIZE = 10;

/**
 * Hook responsible for listing and creating categories,
 * including pagination state and loading control.
 * Used by the transactions page to populate select inputs (with a large pageSize).
 */
export function useCategories() {
  const [result, setResult] = useState<PaginatedResult<CategoryDto>>({
    items: [],
    currentPage: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    totalItems: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(
    async (pageNumber = 1, pageSize = DEFAULT_PAGE_SIZE, finality?: TransactionCategoryType) => {
      setLoading(true);
      setError(null);
      try {
        const data = await categoriesService.list({ pageNumber, pageSize, finality });
        setResult(data);
      } catch {
        setError("Erro ao carregar categorias.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const createCategory = useCallback(
    async (body: CreateCategoryCommand): Promise<boolean> => {
      setLoading(true);
      setError(null);
      try {
        await categoriesService.create(body);
        await fetchCategories(result.currentPage, result.pageSize);
        return true;
      } catch {
        setError("Erro ao criar categoria.");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [fetchCategories, result.currentPage, result.pageSize]
  );

  return {
    categories: result.items,
    pagination: {
      currentPage: result.currentPage,
      pageSize: result.pageSize,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
    },
    loading,
    error,
    fetchCategories,
    createCategory,
  };
}
