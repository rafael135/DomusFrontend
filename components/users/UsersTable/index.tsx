"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AppModal } from "@/components/ui/app/AppModal";
import { AppButton } from "@/components/ui/app/AppButton";
import { EmptyState } from "@/components/ui/feedback/EmptyState";
import { PaginationControls } from "@/components/ui/layout/PaginationControls";
import type { UserDto, PaginatedResult } from "@/types";

interface UsersTableProps {
  users: UserDto[];
  loading: boolean;
  pagination: Omit<PaginatedResult<unknown>, "items">;
  onPageChange: (page: number) => void;
  onEdit: (user: UserDto) => void;
  onDelete: (userId: string) => Promise<boolean>;
}

/**
 * Table listing users with edit/delete actions and pagination controls.
 */
export function UsersTable({ users, loading, pagination, onPageChange, onEdit, onDelete }: UsersTableProps) {
  const [deleteTarget, setDeleteTarget] = useState<UserDto | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const success = await onDelete(deleteTarget.id);
    setDeleting(false);
    if (success) {
      toast.success("Pessoa excluída. Todas as transações associadas foram removidas.");
      setDeleteTarget(null);
    } else {
      toast.error("Erro ao excluir pessoa.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <span className="text-sm text-muted-foreground">Carregando...</span>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <EmptyState
        title="Nenhuma pessoa cadastrada"
        description="Clique em 'Nova Pessoa' para começar."
      />
    );
  }

  return (
    <>
      <div className="space-y-4">
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm" aria-label="Lista de pessoas">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Nome</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground w-28">Idade</th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground w-28">Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <tr key={user.id} className={idx % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                  <td className="px-4 py-3 font-medium text-foreground">{user.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {user.age}{" "}
                    {user.age < 18 ? (
                      <span className="ml-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                        Menor
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(user)}
                        className="rounded p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Editar ${user.name}`}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(user)}
                        className="rounded p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Excluir ${user.name}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <PaginationControls
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          pageSize={pagination.pageSize}
          onPageChange={onPageChange}
        />
      </div>

      <AppModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Confirmar exclusão"
        description={`Tem certeza que deseja excluir "${deleteTarget?.name}"? Todas as transações desta pessoa também serão removidas. Esta ação não pode ser desfeita.`}
      >
        <div className="flex justify-end gap-2 pt-2">
          <AppButton variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
            Cancelar
          </AppButton>
          <AppButton variant="destructive" onClick={handleConfirmDelete} loading={deleting}>
            Excluir
          </AppButton>
        </div>
      </AppModal>
    </>
  );
}
