"use client";

import { useState, useCallback } from "react";
import { transactionsService } from "@/services/transactions.service";
import type {
  TransactionDto,
  CreateTransactionCommand,
  PaginatedResult,
} from "@/types";

const DEFAULT_PAGE_SIZE = 10;

/**
 * Hook responsible for listing and creating transactions,
 * including pagination, user and category filtering.
 */
export function useTransactions() {
  const [result, setResult] = useState<PaginatedResult<TransactionDto>>({
    items: [],
    currentPage: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    totalItems: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(
    async (
      pageNumber = 1,
      pageSize = DEFAULT_PAGE_SIZE,
      userId?: string,
      categoryId?: string
    ) => {
      setLoading(true);
      setError(null);
      try {
        const data = await transactionsService.list({
          pageNumber,
          pageSize,
          userId,
          categoryId,
        });
        setResult(data);
      } catch {
        setError("Erro ao carregar transações.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const createTransaction = useCallback(
    async (body: CreateTransactionCommand): Promise<boolean> => {
      setLoading(true);
      setError(null);
      try {
        await transactionsService.create(body);
        await fetchTransactions(result.currentPage, result.pageSize);
        return true;
      } catch {
        setError("Erro ao registrar transação.");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [fetchTransactions, result.currentPage, result.pageSize]
  );

  return {
    transactions: result.items,
    pagination: {
      currentPage: result.currentPage,
      pageSize: result.pageSize,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
    },
    loading,
    error,
    fetchTransactions,
    createTransaction,
  };
}
