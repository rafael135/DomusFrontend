"use client";

import { useState, useCallback } from "react";
import { reportsService } from "@/services/reports.service";
import type { GetTotalsByCategoryResult } from "@/types";

/**
 * Hook responsible for fetching report data by category.
 */
export function useReportByCategory() {
  const [categoryReport, setCategoryReport] = useState<GetTotalsByCategoryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTotalsByCategory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await reportsService.totalsByCategory();
      setCategoryReport(data);
    } catch {
      setError("Erro ao carregar relatório por categoria.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { categoryReport, loading, error, fetchTotalsByCategory };
}
