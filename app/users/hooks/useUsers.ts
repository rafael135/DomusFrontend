"use client";

import { useState, useCallback } from "react";
import { usersService } from "@/services/users.service";
import type { UserDto, CreateUserCommand, UpdateUserBody, PaginatedResult } from "@/types";

const DEFAULT_PAGE_SIZE = 10;

/**
 * Hook responsible for all CRUD logic and pagination of users.
 * Separates state and operations from the rendering layer.
 */
export function useUsers() {
  const [result, setResult] = useState<PaginatedResult<UserDto>>({
    items: [],
    currentPage: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    totalItems: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(
    async (pageNumber = 1, pageSize = DEFAULT_PAGE_SIZE, searchTerm?: string) => {
      setLoading(true);
      setError(null);
      try {
        const data = await usersService.list({ pageNumber, pageSize, searchTerm });
        setResult(data);
      } catch {
        setError("Erro ao carregar pessoas.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const createUser = useCallback(
    async (body: CreateUserCommand): Promise<boolean> => {
      setLoading(true);
      setError(null);
      try {
        await usersService.create(body);
        await fetchUsers(result.currentPage, result.pageSize);
        return true;
      } catch {
        setError("Erro ao criar pessoa.");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [fetchUsers, result.currentPage, result.pageSize]
  );

  const updateUser = useCallback(
    async (userId: string, body: UpdateUserBody): Promise<boolean> => {
      setLoading(true);
      setError(null);
      try {
        const updated = await usersService.update(userId, body);
        setResult((prev) => ({
          ...prev,
          items: prev.items.map((u) => (u.id === userId ? updated : u)),
        }));
        return true;
      } catch {
        setError("Erro ao atualizar pessoa.");
        return false;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const deleteUser = useCallback(
    async (userId: string): Promise<boolean> => {
      setLoading(true);
      setError(null);
      try {
        await usersService.delete(userId);
        await fetchUsers(1, result.pageSize);
        return true;
      } catch {
        setError("Erro ao excluir pessoa.");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [fetchUsers, result.pageSize]
  );

  return {
    users: result.items,
    pagination: {
      currentPage: result.currentPage,
      pageSize: result.pageSize,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
    },
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}
