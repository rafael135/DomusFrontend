"use client";

import { useEffect, useState, useCallback } from "react";
import { UserPlus } from "lucide-react";
import { PageHeader } from "@/components/ui/layout/PageHeader";
import { AppButton } from "@/components/ui/app/AppButton";
import { UsersTable } from "@/components/users/UsersTable";
import { UserFormModal } from "@/components/users/UserFormModal";
import { useUsers } from "./hooks/useUsers";
import type { UserDto, CreateUserCommand } from "@/types";

/**
 * Users management page.
 * Delegates all CRUD and pagination logic to the co-located useUsers hook.
 */
export default function UsersPage() {
  const { users, pagination, loading, fetchUsers, createUser, updateUser, deleteUser } = useUsers();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserDto | null>(null);

  useEffect(() => {
    fetchUsers(1);
  }, [fetchUsers]);

  const handlePageChange = useCallback(
    (page: number) => fetchUsers(page, pagination.pageSize),
    [fetchUsers, pagination.pageSize]
  );

  const handleOpenCreate = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (user: UserDto) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = async (data: CreateUserCommand): Promise<boolean> => {
    if (editingUser) return updateUser(editingUser.id, data);
    return createUser(data);
  };

  return (
    <>
      <PageHeader
        title="Pessoas"
        description="Gerencie as pessoas cadastradas no sistema."
        action={
          <AppButton leftIcon={<UserPlus className="h-4 w-4" />} onClick={handleOpenCreate}>
            Nova Pessoa
          </AppButton>
        }
      />
      <UsersTable
        users={users}
        loading={loading}
        pagination={pagination}
        onPageChange={handlePageChange}
        onEdit={handleOpenEdit}
        onDelete={deleteUser}
      />
      <UserFormModal
        open={modalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        editingUser={editingUser}
      />
    </>
  );
}
