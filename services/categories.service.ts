import api from "@/lib/api";
import type {
  CategoryDto,
  CreateCategoryCommand,
  CategoriesParams,
  PaginatedResult,
} from "@/types";

export const categoriesService = {
  list: async (params?: CategoriesParams): Promise<PaginatedResult<CategoryDto>> => {
    const { data } = await api.get<PaginatedResult<CategoryDto>>("/api/categories", {
      params,
    });
    return data;
  },

  create: async (body: CreateCategoryCommand): Promise<CategoryDto> => {
    const { data } = await api.post<CategoryDto>("/api/categories", body);
    return data;
  },
};
