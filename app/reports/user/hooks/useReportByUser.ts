"use client";

import { useState, useCallback } from "react";
import { reportsService } from "@/services/reports.service";
import type {
  GetTotalsByPersonResult,
  GetTotalsByCategoryResult,
} from "@/types";

/**
 * Hook responsible for fetching report data by person.
 */
export function useReportByUser() {
  const [userReport, setUserReport] = useState<GetTotalsByPersonResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTotalsByUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await reportsService.totalsByPerson();
      setUserReport(data);
    } catch {
      setError("Erro ao carregar relatório por pessoa.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { userReport, loading, error, fetchTotalsByUser };
}
