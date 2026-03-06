import api from "@/lib/api";
import type {
  TransactionDto,
  CreateTransactionCommand,
  TransactionsParams,
  PaginatedResult,
} from "@/types";

export const transactionsService = {
  list: async (params?: TransactionsParams): Promise<PaginatedResult<TransactionDto>> => {
    const { data } = await api.get<PaginatedResult<TransactionDto>>("/api/transactions", {
      params,
    });
    return data;
  },

  create: async (body: CreateTransactionCommand): Promise<TransactionDto> => {
    const { data } = await api.post<TransactionDto>("/api/transactions", body);
    return data;
  },
};
