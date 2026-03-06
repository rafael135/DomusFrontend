import api from "@/lib/api";
import type {
  GetTotalsByPersonResult,
  GetTotalsByCategoryResult,
} from "@/types";

export const reportsService = {
  totalsByPerson: async (): Promise<GetTotalsByPersonResult> => {
    const { data } = await api.get<GetTotalsByPersonResult>(
      "/api/reports/totals-by-person"
    );
    return data;
  },

  totalsByCategory: async (): Promise<GetTotalsByCategoryResult> => {
    const { data } = await api.get<GetTotalsByCategoryResult>(
      "/api/reports/totals-by-category"
    );
    return data;
  },
};
