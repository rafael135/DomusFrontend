import api from "@/lib/api";
import type {
  UserDto,
  CreateUserCommand,
  UpdateUserBody,
  CreateUserResult,
  DeleteUserResult,
  UsersParams,
  PaginatedResult,
} from "@/types";

export const usersService = {
  list: async (params?: UsersParams): Promise<PaginatedResult<UserDto>> => {
    const { data } = await api.get<PaginatedResult<UserDto>>("/api/users", { params });
    return data;
  },

  create: async (body: CreateUserCommand): Promise<CreateUserResult> => {
    const { data } = await api.post<CreateUserResult>("/api/users", body);
    return data;
  },

  update: async (userId: string, body: UpdateUserBody): Promise<UserDto> => {
    const { data } = await api.put<UserDto>(`/api/users/${userId}`, body);
    return data;
  },

  delete: async (userId: string): Promise<DeleteUserResult> => {
    const { data } = await api.delete<DeleteUserResult>(`/api/users/${userId}`);
    return data;
  },
};
